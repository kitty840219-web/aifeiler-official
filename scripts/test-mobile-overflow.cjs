const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const {createServer}=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
const root=path.resolve('out'),dest='webdesign-demo-screens';
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.json':'application/json','.txt':'text/plain; charset=utf-8'};
const server=createServer(async(req,res)=>{try{let f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(!f.startsWith(root+path.sep)&&f!==root)throw Error('outside root');if((await fs.stat(f)).isDirectory())f=path.join(f,'index.html');res.setHeader('content-type',types[path.extname(f)]||'application/octet-stream');res.end(await fs.readFile(f))}catch{res.statusCode=404;res.end('not found')}});
const pages=['/','/story/','/works/','/works/catalog/','/works/catalog/custom-web-design/','/pricing/','/line-guide/','/ask/','/videos/','/website-collaboration/','/shop/','/horoscope/','/tarot/','/contact/','/forest-adventure/'];
const exclusive=new Set(['/','/forest-adventure/']);
async function fixture(browser,width,base){
 const p=await browser.newPage({viewport:{width,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 // No soundtrack, videos, analytics or third-party tracking are retrieved.
 await p.route('**/*',r=>{const u=new URL(r.request().url());if(u.origin===base&&!/\.(?:mp4|m4a|mp3|wav|ogg|aac)(?:$|\?)/i.test(u.pathname)&&!u.pathname.endsWith('/analytics.js'))return r.continue();if(u.hostname==='noembed.com')return r.fulfill({status:200,contentType:'application/json',body:'{"title":"測試曲目"}'});return r.abort()});
 await p.addInitScript(()=>{
  HTMLMediaElement.prototype.play=function(){return Promise.resolve()};HTMLMediaElement.prototype.pause=function(){};HTMLMediaElement.prototype.load=function(){};
  window.YT={Player:class{
   constructor(el,opts){this.opts=opts;this.index=0;window.__layoutPlayerOpts={width:opts.width,height:opts.height};
    // Model the real provider's observed default iframe even if it ignores size options.
    // about:blank contains no audio; the DOM alone tests containment.
    const i=document.createElement('iframe');i.width='640';i.height='360';i.title='Synthetic overflow regression fixture';i.dataset.testYtLayout='true';i.src='about:blank';el.replaceWith(i);this.frame=i;queueMicrotask(()=>opts.events.onReady({target:this}));}
   setVolume(){}setShuffle(){}setLoop(){}getPlaylistIndex(){return this.index}
   playVideoAt(i){this.index=i;this.playVideo()}playVideo(){this.opts.events.onAutoplayBlocked?.()}
   pauseVideo(){}destroy(){this.frame.remove()}
  }};
 });
 return p;
}
async function measure(p){
 return p.evaluate(()=>{
  const round=x=>Math.round(x*100)/100,rect=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {l:round(r.left),r:round(r.right),w:round(r.width),t:round(r.top),b:round(r.bottom)}};
  const host=document.querySelector('[data-background-music]'),frame=host?.querySelector('iframe'),w=document.documentElement.clientWidth;
  const offenders=[...document.querySelectorAll('body *')].map(e=>({e,r:e.getBoundingClientRect()})).filter(({e,r})=>r.width>0&&r.height>0&&(r.right>w+1||r.left<-1)).filter(({e})=>{let a=e.parentElement;while(a&&a!==document.body){if(/^(hidden|clip|auto|scroll)$/.test(getComputedStyle(a).overflowX))return false;a=a.parentElement}return true}).sort((a,b)=>b.r.right-a.r.right).slice(0,8).map(({e,r})=>({tag:e.tagName,id:e.id,cls:typeof e.className==='string'?e.className.slice(0,100):'',left:round(r.left),right:round(r.right),w:round(r.width)}));
  return{inner:innerWidth,client:w,root:document.documentElement.scrollWidth,body:document.body.scrollWidth,bodyClient:document.body.clientWidth,bodyRect:rect(document.body),header:rect(document.querySelector('header.site-navbar-row')||document.querySelector('header')),row:rect(document.querySelector('.site-navbar-row')),controls:rect(document.querySelector('.site-navbar-controls')),bottom:rect(document.querySelector('.site-bottom-nav')),social:rect(document.querySelector('nav[aria-label="浮動快捷連結"]')),host:host?{...rect(host),sw:host.scrollWidth,clip:getComputedStyle(host).overflowX,iframe:rect(frame),opts:window.__layoutPlayerOpts}:null,offenders}
 });
}
async function go(p,url,route){
 const retiredRoutes={'/pricing/':{path:'/works/catalog/',ready:'[aria-label="商品一覽"]'},'/line-guide/':{path:'/contact/',ready:'[data-contact-editorial]'}};
 const retired=retiredRoutes[route];
 const res=await p.goto(url+route,{waitUntil:retired?'commit':'domcontentloaded',timeout:45000});assert.equal(res.status(),200,route);
 // Exported Next redirects can finish after the legacy document mounts its
 // navbar. Wait for the expected real destination before measuring or issuing
 // the next navigation, especially in WebKit. All original width checks follow.
 if(retired){await p.waitForURL(u=>u.origin===new URL(url).origin&&u.pathname.replace(/\/$/,'')===retired.path.replace(/\/$/,''),{waitUntil:'domcontentloaded',timeout:45000});await p.locator(retired.ready).waitFor({state:'visible',timeout:15000});console.log('Retired-route destination verified',route,p.url());}
 await p.locator('.site-navbar-row').waitFor({state:'visible',timeout:15000});
 if(!exclusive.has(route))await p.locator('[data-test-yt-layout]').waitFor({state:'attached',timeout:12000});
 // Wait for two layout frames, not network/audio.
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
}
async function check(p,label,width){
 let m=await measure(p);console.log(label,JSON.stringify(m));
 assert.ok(m.root<=m.client+1,label+' document overscroll '+JSON.stringify(m));
 assert.ok(m.body<=m.bodyClient+1,label+' body overflow '+JSON.stringify(m));
 assert.ok(m.inner<=width+1,label+' mobile viewport widened');
 assert.ok(m.row&&m.row.l>=-1&&m.row.r<=width+1,label+' header bounds');
 if(m.controls&&m.controls.w>0)assert.ok(m.controls.l>=-1&&m.controls.r<=width+1,label+' controls bounds');
 for(const a of [m.bottom,m.social])if(a&&a.w>0)assert.ok(a.l>=-1&&a.r<=width+1,label+' fixed navigation bounds');
 if(m.host){assert.equal(m.host.clip,'hidden');assert.ok(m.host.sw<=2,label+' player host leaked');assert.ok(m.host.iframe.w<=1.1,label+' player iframe not bounded');assert.equal(m.host.opts.width,1);assert.equal(m.host.opts.height,1)}
 await p.evaluate(()=>{window.scrollTo({left:9999,top:window.scrollY,behavior:'instant'});});
 assert.ok(await p.evaluate(()=>Math.abs(window.scrollX)<=1),label+' root horizontally scrolls');
 return m;
}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
 await fs.mkdir(dest,{recursive:true});
 try{for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){
  const b=await type.launch({headless:true});
  try{
   // Record the real public site using the same size-only mock; no audio/third-party file fetch.
   // Live is a diagnostic (publication may change while PR runs). Candidate assertions are mandatory.
   const live='https://www.aifeiler-design.com';
   for(const width of [320,375,390,430]){
    const p=await fixture(b,width,live);
    try{await go(p,live,'/works/');const m=await measure(p);console.log('PUBLIC BASELINE',name,width,JSON.stringify(m));}
    catch(e){console.log('PUBLIC BASELINE UNAVAILABLE',name,width,String(e.message).slice(0,180))}
    finally{await p.close()}
   }
   for(const width of [320,375,390,430]){
    const p=await fixture(b,width,base);
    try{
     for(const route of pages){await go(p,base,route);await check(p,name+' '+width+' '+route,width);}
     await go(p,base,'/works/');await check(p,name+' '+width+' articles baseline',width);
     await p.getByRole('button',{name:'開啟選單',exact:true}).click();await p.locator('#site-main-menu').waitFor({state:'visible'});await check(p,name+' '+width+' menu open',width);
     await p.getByRole('button',{name:'關閉選單',exact:true}).click();assert.equal(await p.locator('#site-main-menu').count(),0);await check(p,name+' '+width+' menu closed',width);
     await p.getByRole('button',{name:'選擇歌曲',exact:true}).click();const pop=p.locator('.site-music-playlist');await pop.waitFor({state:'visible'});const box=await pop.boundingBox();assert.ok(box.x>=-1&&box.x+box.width<=width+1,name+' '+width+' playlist clipped '+JSON.stringify(box));await check(p,name+' '+width+' playlist open',width);
     if(width===390)await p.screenshot({path:dest+'/overflow-'+name+'-playlist-390.png'});
     await pop.getByRole('button',{name:'關閉播放清單',exact:true}).click();await pop.waitFor({state:'hidden'});
     await p.getByRole('button',{name:'調整音量',exact:true}).click();await p.getByRole('slider',{name:'調整音量'}).waitFor();await check(p,name+' '+width+' volume open',width);
     await p.getByRole('button',{name:'關閉音量調整',exact:true}).click();
     // Root x-clipping must not disable intentional nested x-scroll, sticky header or normal vertical scrolling.
     const nested=await p.evaluate(()=>{let s=document.createElement('div'),child=document.createElement('div');s.style.cssText='width:100px;overflow-x:auto;';child.style.cssText='width:400px;height:10px;';s.append(child);document.querySelector('main').prepend(s);s.scrollLeft=150;const ok=s.scrollLeft;s.remove();return ok});
     assert.ok(nested>100,name+' '+width+' internal scroll blocked');
     await p.evaluate(()=>window.scrollTo({top:300,left:0,behavior:'instant'}));const vertical=await p.evaluate(()=>({y:scrollY,top:document.querySelector('.site-navbar-row').getBoundingClientRect().top}));
     assert.ok(vertical.y>100,name+' '+width+' vertical scroll broken');assert.ok(vertical.top>=-1&&vertical.top<=2,name+' '+width+' sticky header regression '+JSON.stringify(vertical));
     await p.evaluate(()=>window.scrollTo({top:0,left:0,behavior:'instant'}));
     if(width===320||width===390)await p.screenshot({path:dest+'/overflow-'+name+'-articles-'+width+'.png'});
     console.log('MOBILE ROOT OVERFLOW',name,width,'PASS');
    }finally{await p.close()}
   }
  }finally{await b.close()}
 }}finally{server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
