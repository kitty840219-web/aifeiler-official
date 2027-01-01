const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {createServer}=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
const root=path.resolve('out');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.json':'application/json','.txt':'text/plain; charset=utf-8'};
const server=createServer(async(req,res)=>{try{let f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(!f.startsWith(root+path.sep)&&f!==root)throw Error('outside root');if((await fs.stat(f)).isDirectory())f=path.join(f,'index.html');res.setHeader('content-type',types[path.extname(f)]||'application/octet-stream');res.end(await fs.readFile(f))}catch{res.statusCode=404;res.end('not found')}});
async function fixture(browser,width,height){
 const p=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,isMobile:width<768,hasTouch:width<768,reducedMotion:'reduce'});
 // Do not download or render any existing music: native media methods and YT
 // events are simulated solely to verify timing, policy fallback and UI state.
 await p.route('**/images/home/fireworks.mp4',r=>r.abort());
 await p.route('**/*.m4a',r=>r.abort());
 await p.route('https://www.youtube.com/**',r=>r.fulfill({status:200,contentType:'text/html',body:'<html></html>'}));
 await p.route('https://www.youtube-nocookie.com/**',r=>r.fulfill({status:200,contentType:'text/html',body:'<html></html>'}));
 await p.route('https://noembed.com/**',r=>r.fulfill({status:200,contentType:'application/json',body:'{"title":"測試曲目","author_name":"模擬事件"}'}));
 await p.route('https://img.youtube.com/**',r=>r.abort());
 await p.route('https://i.ytimg.com/**',r=>r.abort());
 await p.addInitScript(()=>{
  const t=window.__musicTest={events:[],allowIntro:false,allowYT:false,index:0,players:0,activeIntro:false,activeYT:false,overlaps:0};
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
   constructor(el,opts){this.opts=opts;this.index=0;t.players++;log('yt-create');queueMicrotask(()=>opts.events.onReady({target:this}));}
   setVolume(v){log('yt-volume',{v})} setShuffle(v){log('yt-shuffle',{v})} setLoop(v){log('yt-loop',{v})}
   getPlaylistIndex(){return this.index}
   playVideoAt(index){this.index=index;t.index=index;log('yt-track',{index});this.playVideo()}
   playVideo(){log('yt-play');if(t.allowYT){t.activeYT=true;check();this.opts.events.onStateChange({target:this,data:1})}else{t.activeYT=false;this.opts.events.onAutoplayBlocked()}}
   pauseVideo(){log('yt-pause');t.activeYT=false;this.opts.events.onStateChange({target:this,data:2})}
   destroy(){log('yt-destroy');t.activeYT=false;}
  }};
 });
 return p;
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
  const playCount=await p.evaluate(()=>window.__musicTest.events.filter(e=>e.name==='yt-play').length);
  await p.locator('nav[aria-label="主要導覽"]').getByRole('link',{name:/最新文章/}).click();await p.waitForURL(/\/works\/?$/);
  await p.getByRole('heading',{name:'最新文章',exact:true}).waitFor();
  assert.deepEqual(await p.evaluate(()=>[window.__musicTest.players,window.__musicTest.index,window.__musicTest.events.filter(e=>e.name==='yt-play').length]),[1,1,playCount]);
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
  await p.locator('nav[aria-label="主要導覽"]').getByRole('link',{name:/每日一句/}).click();await p.waitForURL(/\/shop\/?$/);
  assert.equal(await p.evaluate(()=>window.__musicTest.activeYT),false);
  await p.reload({waitUntil:'domcontentloaded'});await p.getByRole('button',{name:'播放背景音樂',exact:true}).waitFor();
  assert.equal(await p.evaluate(()=>window.__musicTest.players),0);
  await p.evaluate(()=>window.__musicTest.allowYT=true);
  await p.getByRole('button',{name:'播放背景音樂',exact:true}).click();await p.getByRole('button',{name:'關閉背景音樂',exact:true}).waitFor();
  await p.locator('nav[aria-label="主要導覽"]').getByRole('link',{name:/森林冒險/}).click();await p.waitForURL(/\/forest-adventure\/?$/);
  await p.locator('#forest-adventure-music').waitFor({state:'attached'});
  assert.equal(await p.locator('[data-background-music]').count(),0);
  await p.waitForFunction(()=>window.__musicTest.events.some(e=>e.name==='yt-destroy')&&!window.__musicTest.activeYT);
  assert.equal(await p.evaluate(()=>window.__musicTest.overlaps),0);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
  if(width===390)await p.screenshot({path:'webdesign-demo-screens/music-forest-mobile.png'});
  assert.deepEqual(errors,[]);
  await p.close();console.log('Music exclusive homepage, blocked retry, actual state, continuity, controls, modal, manual stop, forest',width,'PASS');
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
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
