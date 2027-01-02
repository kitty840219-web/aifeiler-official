const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {createServer}=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
const root=path.resolve('out');
const outDir=path.resolve('global-rounded-screens');
const STATUS='https://raw.githubusercontent.com/kitty840219-web/aifeiler-official/site-maintenance-status/maintenance-status.json';
const http=createServer(async(req,res)=>{try{const u=new URL(req.url,'http://localhost');let f=path.resolve(root,'.'+decodeURIComponent(u.pathname));if(!f.startsWith(root+path.sep)&&f!==root)throw Error('invalid');if((await fs.stat(f)).isDirectory())f=path.join(f,'index.html');res.setHeader('content-type',({'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json','.woff2':'font/woff2','.otf':'font/otf'})[path.extname(f)]||'application/octet-stream');res.end(await fs.readFile(f))}catch{res.statusCode=404;res.end('not found')}});
const iso=t=>new Date(t).toISOString();
const active=(id='verified-window')=>({schemaVersion:1,active:true,windowId:id,startsAt:iso(Date.now()-60000),endsAt:iso(Date.now()+3600000)});
(async()=>{
 await fs.mkdir(outDir,{recursive:true});
 await new Promise(r=>http.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+http.address().port;
 const browser=await chromium.launch({headless:true});
 try{
  async function open(width,theme,initial){
   const ctx=await browser.newContext({viewport:{width,height:900},deviceScaleFactor:1,reducedMotion:'reduce'});
   let state=initial;let requests=0;
   await ctx.addInitScript(({theme,width})=>{localStorage.setItem('aifeiler.theme.v2',theme);sessionStorage.setItem('aifeiler-view-mode-v2',width>700?'desktop':'mobile')},{theme,width});
   await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.origin+u.pathname===STATUS){requests++;if(state==='fail')return r.abort();return r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(state)})}if(u.origin!==base||r.request().resourceType()==='media'||/\.(mp3|wav|ogg|m4a|mp4|webm)$/i.test(u.pathname)||u.pathname.endsWith('/analytics.js'))return r.abort();return r.continue()});
   const page=await ctx.newPage();
   return {ctx,page,set:s=>state=s,requests:()=>requests};
  }
  async function visit(o,route='/works/catalog/'){
   const before=o.requests();
   await o.page.goto(base+route,{waitUntil:'domcontentloaded'});
   await o.page.locator('[data-maintenance-notice]').waitFor({state:'attached'});
   await o.page.waitForFunction(()=>document.readyState==='complete');
   for(let i=0;i<80&&o.requests()===before;i++)await o.page.waitForTimeout(50);
   assert.ok(o.requests()>before,'mock status not requested');
  }
  for(const width of [320,390,1280])for(const theme of ['light','dark']){
   const windowState=active('window-'+width+'-'+theme);
   const o=await open(width,theme,windowState);await visit(o);
   const modal=o.page.getByRole('dialog',{name:'官網維護中'});
   await modal.waitFor({state:'visible'});
   assert.equal(await modal.evaluate(el=>el.matches(':modal')),true);
   assert.equal(await o.page.getByRole('button',{name:'我知道了'}).evaluate(el=>document.activeElement===el),true);
   const bounds=await modal.boundingBox();assert.ok(bounds.x>=0&&bounds.x+bounds.width<=width&&bounds.y>=0&&bounds.y+bounds.height<=900);
   assert.ok(await modal.getByText('目前網站正在進行更新，可能有部分功能暫時無法使用。請稍後再試。').isVisible());
   await o.page.screenshot({path:path.join(outDir,'maintenance-notice-'+width+'-'+theme+'.png')});
   if(theme==='light')await o.page.keyboard.press('Escape');else await o.page.getByRole('button',{name:'我知道了'}).click();
   await modal.waitFor({state:'hidden'});
   assert.equal(await o.page.locator('.site-bottom-nav').isVisible(),width<768);assert.ok(await o.page.getByRole('button',{name:'開啟選單'}).isVisible());
   await visit(o,'/contact/');await o.page.waitForTimeout(200);assert.equal(await modal.count(),0,'same window must not open again');
   o.set(active('second-window-'+width+'-'+theme));await visit(o,'/story/');await modal.waitFor({state:'visible'});
   await o.ctx.close();console.log('MAINTENANCE MODAL active '+width+' '+theme+' visibility, focus, close, one per session window, next window PASS');
  }
  const inactive={schemaVersion:1,active:false,windowId:null,startsAt:null,endsAt:null};
  const expired={...active(),startsAt:iso(Date.now()-120000),endsAt:iso(Date.now()-1000)};
  const future={...active(),startsAt:iso(Date.now()+60000)};
  const invalid={...active(),endsAt:'invalid'};
  const unbounded={...active(),endsAt:iso(Date.now()+8*24*60*60*1000)};
  const values=[inactive,expired,future,invalid,unbounded,'fail'];
  for(const value of values){const o=await open(390,'dark',value);await visit(o,'/story/');await o.page.waitForTimeout(250);assert.equal(await o.page.locator('[data-maintenance-notice][open]').count(),0);assert.ok(await o.page.locator('nav[aria-label="主要導覽"]').isVisible());await o.ctx.close();}
  console.log('MAINTENANCE MODAL inactive, expired, future, invalid, unbounded, inaccessible fail closed PASS');
  const auto=await open(390,'dark',{...active('auto-expiry'),endsAt:iso(Date.now()+10000)});
  await visit(auto);const autoModal=auto.page.getByRole('dialog',{name:'官網維護中'});
  await autoModal.waitFor({state:'visible'});await autoModal.waitFor({state:'hidden',timeout:15000});await auto.ctx.close();
  const ended=await open(390,'light',active('closed-remotely'));await visit(ended);const endModal=ended.page.getByRole('dialog',{name:'官網維護中'});
  await endModal.waitFor({state:'visible'});ended.set(inactive);
  await ended.page.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));await endModal.waitFor({state:'hidden'});await ended.ctx.close();
  console.log('MAINTENANCE MODAL automatic local expiry and remote off PASS');
 }finally{await browser.close();http.close()}
})().catch(e=>{console.error(e);process.exitCode=1;http.close()});
