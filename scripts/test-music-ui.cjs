const {chromium}=require('playwright');
require('./test-music-queue.cjs');
const assert=require('node:assert/strict');
const {createServer}=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
const root=path.resolve('out');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.json':'application/json','.txt':'text/plain; charset=utf-8'};
const server=createServer(async(req,res)=>{try{let f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(!f.startsWith(root+path.sep)&&f!==root)throw Error('outside root');if((await fs.stat(f)).isDirectory())f=path.join(f,'index.html');res.setHeader('content-type',types[path.extname(f)]||'application/octet-stream');res.end(await fs.readFile(f))}catch{res.statusCode=404;res.end('not found')}});
async function fixture(browser,width,height,network){
 const p=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,isMobile:width<768,hasTouch:width<768,reducedMotion:network?'no-preference':'reduce'});
 // Do not download or render any existing music: native media methods and YT
 // events are simulated solely to verify timing, policy fallback and UI state.
 await p.route('**/images/home/fireworks.mp4',r=>r.abort());
 await p.route('**/*.m4a',r=>r.abort());
 await p.route('https://www.youtube.com/**',r=>r.fulfill({status:200,contentType:'text/html',body:'<html></html>'}));
 await p.route('https://www.youtube-nocookie.com/**',r=>r.fulfill({status:200,contentType:'text/html',body:'<html></html>'}));
 await p.route('https://noembed.com/**',r=>r.fulfill({status:200,contentType:'application/json',body:'{"title":"測試曲目","author_name":"模擬事件"}'}));
 await p.route('https://img.youtube.com/**',r=>r.abort());
 await p.route('https://i.ytimg.com/**',r=>r.abort());
 // No media streams from any origin (including forest or newly added media).
 // Continue the individual mocked metadata/API rules for non-media requests.
 await p.route('**/*',r=>r.request().resourceType()==='media'?r.abort():r.fallback());
 await p.addInitScript(()=>{
  const t=window.__musicTest={events:[],allowIntro:false,allowYT:false,index:0,players:0,activeIntro:false,activeYT:false,overlaps:0,videoId:null,seconds:0,player:null};
  const log=(name,info={})=>t.events.push({name,...info});
  const check=()=>{if(t.activeIntro&&t.activeYT)t.overlaps++};
  HTMLMediaElement.prototype.play=function(){
   if(this.hasAttribute('data-intro-video')){
    log('intro-play',{muted:this.muted});
    if(!this.muted&&!t.allowIntro)return Promise.reject(new DOMException('mock autoplay blocked','NotAllowedError'));
    t.activeIntro=!this.muted;check();return Promise.resolve();
   }
   return Promise.resolve();
  };
  HTMLMediaElement.prototype.pause=function(){if(this.hasAttribute('data-intro-video')){log('intro-pause');t.activeIntro=false;}};
  HTMLMediaElement.prototype.load=function(){};
  window.YT={Player:class {
   constructor(el,opts){this.opts=opts;t.players++;t.player=this;t.videoId=opts.videoId;t.seconds=Number(opts.playerVars.start)||0;log('yt-create',{videoId:t.videoId,start:t.seconds,playlist:opts.playerVars.playlist||null,loop:opts.playerVars.loop});queueMicrotask(()=>opts.events.onReady({target:this}));}
   setVolume(v){log('yt-volume',{v})}
   getVideoData(){return {video_id:t.videoId}}
   getCurrentTime(){return t.seconds}
   seekTo(seconds){t.seconds=seconds;log('yt-seek',{seconds})}
   loadVideoById({videoId,startSeconds}){t.videoId=videoId;t.seconds=startSeconds||0;t.index++;log('yt-track',{videoId,startSeconds});this.playVideo()}
   playVideo(){log('yt-play',{videoId:t.videoId,seconds:t.seconds});if(t.allowYT){t.activeYT=true;check();this.opts.events.onStateChange({target:this,data:1})}else{t.activeYT=false;this.opts.events.onAutoplayBlocked()}}
   pauseVideo(){log('yt-pause');t.activeYT=false;this.opts.events.onStateChange({target:this,data:2})}
   end(){log('yt-ended',{videoId:t.videoId});t.activeYT=false;this.opts.events.onStateChange({target:this,data:0})}
   destroy(){log('yt-destroy');t.activeYT=false;}
  }};
 });
 if(network){await p.addInitScript(conn=>{Object.defineProperty(navigator,'connection',{configurable:true,value:conn})},network)}
 return p;
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function measureEntry(b,base,saveData,index){
 const latency=450;
 const p=await fixture(b,390,844,{saveData,effectiveType:'4g',downlink:10});
 const requests=[];
 await p.route(url=>url.origin===new URL(base).origin&&url.pathname.startsWith('/story')&&(url.pathname.endsWith('.txt')||url.searchParams.has('_rsc')),async route=>{
  const r={request:route.request(),at:performance.now(),done:0};requests.push(r);
  await sleep(latency);
  await route.continue();
 });
 p.on('requestfinished',request=>{const record=requests.find(r=>r.request===request);if(record)record.done=performance.now()});
 try{
  await p.goto(base+'/',{waitUntil:'domcontentloaded'});
  const link=p.getByRole('link',{name:'瞭解更多',exact:true});await link.waitFor();
  await p.waitForFunction(()=>window.__musicTest.events.some(e=>e.name==='intro-play'));
  // Let the single ordinary-network idle prefetch finish. In Save-Data
  // mode, wait past its timeout to prove the route wasn't prefetched.
  if(saveData){await sleep(1550);assert.equal(requests.length,0,'Save-Data route must not prefetch')}
  else{
   const deadline=performance.now()+7000;
   while(performance.now()<deadline){
    if(requests.length>0&&requests.every(r=>r.done)&&performance.now()-Math.max(...requests.map(r=>r.done))>700)break;
    await sleep(100);
   }
   assert.ok(requests.length>0&&requests.every(r=>r.done),'normal network must request and finish the route before click');
  }
  assert.equal(await p.evaluate(()=>window.__musicTest.players),0,'prefetch must not start common audio');
  const prefetchRequests=requests.length,start=performance.now();
  await link.click({noWaitAfter:true});
  let feedbackMs=null;
  if(saveData){
    await p.waitForFunction(()=>{const a=document.querySelector('[data-enter-site]');return a?.getAttribute('aria-busy')==='true'&&a.textContent.includes('正在前往')});
    feedbackMs=Math.round(performance.now()-start);
    assert.equal(await p.locator('[data-intro-video]').getAttribute('src'),null,'navigation stops intro network source while retaining poster');
    assert.equal(await p.evaluate(()=>window.__musicTest.activeIntro),false);
    if(index===0)await p.screenshot({path:'webdesign-demo-screens/entry-loading-mobile.png'});
  }
  const heading=p.locator('main .brand-story-v6 h1.hero-thought');await heading.waitFor({state:'visible'});
  assert.equal((await heading.textContent()).replace(/\s/g,''),'從一張畫、一句話，到一間寫下共鳴的工作室。','approved redesigned brand heading');
  assert.equal((await p.locator('main .brand-story-v6 .hero-copy > .eyebrow').innerText()).replace(/\s/g,''),'艾飛樂的故事AIFEILERJOURNEY','approved brand identity');
  await p.waitForFunction(()=>{const h=document.querySelector('main .brand-story-v6 h1.hero-thought');const wrapper=document.querySelector('[data-page-transition]');return h&&wrapper&&!document.querySelector('[data-enter-site]')&&h.getBoundingClientRect().height>0&&h.getBoundingClientRect().top>=0&&h.getBoundingClientRect().top<innerHeight&&getComputedStyle(wrapper).animationName==='none'});
  const elapsed=Math.round(performance.now()-start);
  if(saveData)assert.ok(requests.length>prefetchRequests,'cold navigation must make actual route request');
  assert.equal(await p.evaluate(()=>window.__musicTest.overlaps),0);
  if(!saveData&&index===0)await p.screenshot({path:'webdesign-demo-screens/entry-story-mobile.png'});
  return {elapsed,feedbackMs,prefetchRequests,afterClickRequests:requests.length-prefetchRequests};
 }finally{await p.close()}
}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;const b=await chromium.launch({headless:true});
 await fs.mkdir('webdesign-demo-screens',{recursive:true});
 try{
 for(const [width,height] of [[320,740],[390,844],[1280,900]]){
  const p=await fixture(b,width,height),errors=[];p.on('pageerror',e=>errors.push(e.message));
  assert.equal((await p.goto(base+'/',{waitUntil:'domcontentloaded'})).status(),200);
  await p.locator('[data-intro-video]').waitFor({state:'attached'});
  await p.waitForFunction(()=>window.__musicTest.events.some(e=>e.name==='intro-play'&&!e.muted)&&window.__musicTest.events.some(e=>e.name==='intro-play'&&e.muted));
  assert.equal(await p.locator('[data-background-music]').count(),0);assert.equal(await p.getByText('點一下開啟原聲',{exact:true}).count(),0);
  assert.equal(await p.getByRole('button',{name:/影片原聲/}).count(),0);
  // A scripted (untrusted) click must never bypass the browser's policy.
  await p.evaluate(()=>{window.__musicTest.allowIntro=true;document.body.dispatchEvent(new MouseEvent('click',{bubbles:true}));});
  assert.equal(await p.evaluate(()=>window.__musicTest.activeIntro),false);
  await p.getByRole('button',{name:'顯示第 2 張首頁背景'}).click();
  await p.waitForFunction(()=>window.__musicTest.activeIntro);
  if(width===390)await p.screenshot({path:'webdesign-demo-screens/music-intro-mobile.png'});
  await p.getByRole('link',{name:'瞭解更多',exact:true}).click();
  await p.waitForURL(/\/story\/?$/);await p.waitForFunction(()=>window.__musicTest.events.some(e=>e.name==='yt-play'));
  assert.equal(await p.locator('[data-intro-video]').count(),0);
  assert.equal(await p.evaluate(()=>window.__musicTest.activeIntro),false);
  assert.equal(await p.evaluate(()=>window.__musicTest.overlaps),0);
  assert.equal(await p.evaluate(()=>window.__musicTest.players),1);
  assert.equal(await p.getByRole('button',{name:'播放背景音樂',exact:true}).getAttribute('aria-pressed'),'false');
  // True first user gesture after the simulated blocked YT request.
  await p.evaluate(()=>{window.__musicTest.allowYT=true;document.body.dispatchEvent(new MouseEvent('click',{bubbles:true}));});
  assert.equal(await p.evaluate(()=>window.__musicTest.activeYT),false);
  const title=p.locator('main h1').first();await title.waitFor();await title.click();
  await p.getByRole('button',{name:'關閉背景音樂',exact:true}).waitFor();
  assert.equal(await p.evaluate(()=>window.__musicTest.activeYT),true);
  await p.getByRole('button',{name:'調整音量',exact:true}).click();
  await p.getByRole('slider',{name:'調整音量'}).fill('25');
  await p.waitForFunction(()=>window.__musicTest.events.some(e=>e.name==='yt-volume'&&e.v===25));
  await p.getByRole('button',{name:'關閉音量調整'}).click();
  await p.getByRole('button',{name:'選擇歌曲'}).click();
  await p.getByRole('button',{name:'♫ 只聽歌曲'}).nth(1).click();
  await p.waitForFunction(()=>window.__musicTest.index===1&&window.__musicTest.activeYT);
  let selectedVideo=await p.evaluate(()=>window.__musicTest.videoId);
  assert.notEqual(selectedVideo,await p.evaluate(()=>window.__musicTest.events.find(e=>e.name==='yt-create').videoId),'explicit song selection changes video');
  assert.equal(await p.evaluate(()=>window.__musicTest.events.find(e=>e.name==='yt-create').playlist),null,'single video, no advancing playlist');
  await p.evaluate(()=>{window.__musicTest.seconds=27.5});
  const playCount=await p.evaluate(()=>window.__musicTest.events.filter(e=>e.name==='yt-play').length);
  if(width>=768){await p.getByRole('button',{name:'開啟選單'}).click();const menu=p.getByRole('navigation',{name:'主要選單'});await menu.getByRole('link',{name:/最新文章/}).click();}else await p.locator('nav[aria-label="主要導覽"]').getByRole('link',{name:/最新文章/}).click();await p.waitForURL(/\/works\/?$/);
  await p.getByRole('heading',{name:'最新文章',exact:true}).waitFor();
  assert.deepEqual(await p.evaluate(()=>[window.__musicTest.players,window.__musicTest.videoId,window.__musicTest.seconds,window.__musicTest.events.filter(e=>e.name==='yt-play').length]),[1,selectedVideo,27.5,playCount]);
  // Natural completion must advance through the persisted shuffled cycle;
  // the mocked provider emits only synthetic state transitions, no music.
  const checkpoint=()=>p.evaluate(()=>JSON.parse(sessionStorage.getItem('aifeiler.music.checkpoint.v1')));
  let before=await checkpoint();assert.equal(before.videoId,selectedVideo);assert.ok(before.remaining.length>0);const initialRoundCount=before.played.length+before.remaining.length;
  const visited=new Set(before.played);
  while(before.remaining.length){
    const expected=before.remaining[0];
    await p.evaluate(()=>window.__musicTest.player.end());
    await p.waitForFunction(expected=>window.__musicTest.activeYT&&window.__musicTest.seconds===0&&window.__musicTest.videoId===expected,expected);
    const next=await checkpoint();assert.notEqual(next.videoId,before.videoId);assert.ok(!visited.has(next.videoId));visited.add(next.videoId);assert.deepEqual(next.remaining,before.remaining.slice(1));assert.equal(next.seconds,0);before=next;
  }
  assert.equal(visited.size,initialRoundCount);
  const previous=before.videoId;await p.evaluate(()=>window.__musicTest.player.end());
  await p.waitForFunction(previous=>window.__musicTest.activeYT&&window.__musicTest.seconds===0&&window.__musicTest.videoId!==previous,previous);
  const nextCycle=await checkpoint();assert.equal(nextCycle.played.length,1);assert.equal(nextCycle.remaining.length,initialRoundCount-1);selectedVideo=nextCycle.videoId;
  assert.equal(await p.evaluate(()=>window.__musicTest.events.filter(e=>e.name==='yt-track').length),initialRoundCount);
  const savedCycle={played:nextCycle.played,remaining:nextCycle.remaining};
  // Full document reload rehydrates only the actual same song's checkpoint.
  await p.evaluate(()=>{window.__musicTest.seconds=42.25});
  await p.reload({waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.__musicTest.players===1&&window.__musicTest.events.some(e=>e.name==='yt-play'));
  assert.deepEqual(await p.evaluate(()=>[window.__musicTest.videoId,window.__musicTest.seconds]),[selectedVideo,42.25]);const restoredCycle=await checkpoint();assert.deepEqual({played:restoredCycle.played,remaining:restoredCycle.remaining},savedCycle);
  await p.evaluate(()=>{window.__musicTest.allowYT=true});
  await p.locator('main h1').first().click();
  await p.getByRole('button',{name:'關閉背景音樂',exact:true}).waitFor();
  // Real article MV modal is independent. Stop the existing shared player,
  // then resume it only if the previous play intent remained enabled.
  await p.locator('.site-article-filters button').filter({hasText:'最新MV'}).click();
  await p.locator('[data-article-id="mv-dance-together"]').click();
  await p.locator('[data-aifeiler-article-media]').waitFor();
  await p.waitForFunction(()=>!window.__musicTest.activeYT);
  await p.getByRole('button',{name:'關閉文章'}).click();
  await p.waitForFunction(()=>window.__musicTest.activeYT);
  if(width===390)await p.screenshot({path:'webdesign-demo-screens/music-inner-mobile.png'});
  await p.getByRole('button',{name:'關閉背景音樂',exact:true}).click();
  await p.getByRole('button',{name:'播放背景音樂',exact:true}).waitFor();
  if(width>=768){await p.getByRole('button',{name:'開啟選單'}).click();const menu=p.getByRole('navigation',{name:'主要選單'});await menu.getByRole('button',{name:/心靈探索館/}).click();await menu.getByRole('link',{name:/心靈陪伴/}).click();}else await p.locator('nav[aria-label="主要導覽"]').getByRole('link',{name:/心靈陪伴/}).click();await p.waitForURL(/\/soul-companion\/?$/);
  assert.equal(await p.evaluate(()=>window.__musicTest.activeYT),false);
  await p.reload({waitUntil:'domcontentloaded'});await p.getByRole('button',{name:'播放背景音樂',exact:true}).waitFor();
  assert.equal(await p.evaluate(()=>window.__musicTest.players),0);
  await p.evaluate(()=>window.__musicTest.allowYT=true);
  await p.getByRole('button',{name:'播放背景音樂',exact:true}).click();await p.getByRole('button',{name:'關閉背景音樂',exact:true}).waitFor();
  assert.deepEqual(await p.evaluate(()=>[window.__musicTest.videoId,window.__musicTest.seconds]),[selectedVideo,42.25]);
  await p.evaluate(()=>{window.__musicTest.seconds=15.75});
  if(width>=768){await p.getByRole('button',{name:'開啟選單'}).click();const menu=p.getByRole('navigation',{name:'主要選單'});await menu.getByRole('button',{name:/心靈探索館/}).click();await menu.getByRole('link',{name:/森林探索冒險/}).click();}else await p.locator('nav[aria-label="主要導覽"]').getByRole('link',{name:/森林冒險/}).click();await p.waitForURL(/\/forest-adventure\/?$/);
  await p.locator('#forest-adventure-music').waitFor({state:'attached'});
  assert.equal(await p.locator('[data-background-music]').count(),0);
  await p.waitForFunction(()=>window.__musicTest.events.some(e=>e.name==='yt-destroy')&&!window.__musicTest.activeYT);
  assert.equal(await p.evaluate(()=>window.__musicTest.overlaps),0);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
  if(width===390)await p.screenshot({path:'webdesign-demo-screens/music-forest-mobile.png'});
  // Returning from the exclusive forest page creates a player for the exact
  // previous song and position, not the starting song or a different track.
  await p.goto(base+'/story/',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.__musicTest.players===1&&window.__musicTest.events.some(e=>e.name==='yt-play'));
  assert.deepEqual(await p.evaluate(()=>[window.__musicTest.videoId,window.__musicTest.seconds]),[selectedVideo,15.75]);const forestRestored=await checkpoint();assert.deepEqual({played:forestRestored.played,remaining:forestRestored.remaining},savedCycle);
  assert.deepEqual(errors,[]);
  await p.close();console.log('Music shuffled full cycles, SPA continuity, persisted round, forest return, blocked retry, manual stop',width,'PASS');
 }
 // Direct paths and embedded rendering must exclude the common player as well.
 const p=await fixture(b,390,844);
 for(const route of ['/forest-adventure','/forest-adventure/?game=1&share=2','/story/?embed=1']){
  await p.goto(base+route,{waitUntil:'domcontentloaded'});
  assert.equal(await p.locator('[data-background-music]').count(),0);
  assert.equal(await p.evaluate(()=>window.__musicTest.players),0);
 }
 await p.close();
 console.log('Direct forest/share and embedded routes exclude shared music PASS');
 const cold=[],warm=[];
 for(let i=0;i<3;i++){cold.push(await measureEntry(b,base,true,i));warm.push(await measureEntry(b,base,false,i))}
 const median=xs=>xs.map(x=>x.elapsed).sort((a,b)=>a-b)[1];
 console.log('Entry speed: controlled 450ms per story-route request; cold/Save-Data '+JSON.stringify(cold)+'; warm/prefetch '+JSON.stringify(warm)+'; median cold '+median(cold)+'ms / warm '+median(warm)+'ms');
 assert.ok(median(warm)<median(cold),'prefetch must improve median visual arrival under the controlled network');
 // Also exercise a reported slow connection independently from Save-Data.
 const slow=await fixture(b,390,844,{saveData:false,effectiveType:'2g',downlink:0.3});let slowRequests=0;
 await slow.route(url=>url.origin===new URL(base).origin&&url.pathname.startsWith('/story')&&(url.pathname.endsWith('.txt')||url.searchParams.has('_rsc')),async r=>{slowRequests++;await r.continue()});
 await slow.goto(base+'/',{waitUntil:'domcontentloaded'});await slow.waitForFunction(()=>window.__musicTest.events.some(e=>e.name==='intro-play'));await sleep(1550);assert.equal(slowRequests,0);await slow.close();
 console.log('Slow 2G route prefetch suppression PASS');
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
