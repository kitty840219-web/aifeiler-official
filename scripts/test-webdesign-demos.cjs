const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const dest='webdesign-demo-screens';
const {createServer}=require('node:http'); const fs=require('node:fs/promises'); const path=require('node:path');
const root=path.resolve('out');
const http=createServer(async(req,res)=>{try{let f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(!f.startsWith(root))throw Error('invalid');if((await fs.stat(f)).isDirectory())f=path.join(f,'index.html');res.setHeader('content-type',({'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp'})[path.extname(f)]||'application/octet-stream');res.end(await fs.readFile(f))}catch{res.statusCode=404;res.end('not found')}});
const list=['architecture','coffee','shop','wellness','portfolio','travel'];
(async()=>{await fs.mkdir(dest,{recursive:true});await new Promise(r=>http.listen(0,'127.0.0.1',r));const b=await chromium.launch({headless:true});try{
for(const [i,s] of list.entries()){
 for(const [k,size] of Object.entries({desktop:{width:1280,height:900},tablet:{width:768,height:1024},mobile:{width:390,height:844}})){
  const p=await b.newPage({viewport:size,deviceScaleFactor:1,hasTouch:k==='mobile',isMobile:k==='mobile',reducedMotion:'reduce'});const errors=[];p.on('pageerror',e=>errors.push(e.message));let res=await p.goto('http://127.0.0.1:'+http.address().port+'/demo/web-design/'+s+'/',{waitUntil:'networkidle'});assert.equal(res.status(),200);await p.locator('h1').waitFor();
  await p.evaluate(async()=>{await Promise.all([...document.images].filter(x=>x.getAttribute("src")).map(x=>{x.loading="eager";return x.decode().catch(()=>{throw Error("Cannot decode "+x.src)})}));});
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,s+' '+k+' overflow');
  if(k==='desktop'||k==='mobile')await p.screenshot({path:dest+'/'+s+'-'+k+'.png',fullPage:true});
  if(k==='mobile'){await p.getByRole('button',{name:'展開選單'}).click();assert.equal(await p.locator('nav').isVisible(),true);await p.getByRole('button',{name:'展開選單'}).click();}
  const second=p.locator('[data-filter]').nth(1);await second.click();assert.equal(await p.locator('.card:not([hidden])').count()>=1,true);await p.locator('[data-filter]').first().click();assert.equal(await p.locator('.card[hidden]').count(),0);
  if(s==='shop'){await p.locator('[data-cart]').first().click();assert.match(await p.locator('.cartlist').textContent(),/× 1/);await p.locator('[data-clear]').click();assert.match(await p.locator('.cartlist').textContent(),/尚未/);}
  else if(s==='wellness'){await p.locator('input[type=date]').fill(new Date(Date.now()+864e5).toISOString().slice(0,10));await p.getByRole('button',{name:'確認示範預約'}).click();assert.match(await p.locator('.status').textContent(),/未傳送任何資料/);}
  else if(s==='travel'){await p.locator('[data-route]').nth(1).click();assert.equal(await p.locator('.route-panel h3').textContent(),'老街人文線');}
  else{await p.locator('[data-detail]').first().click();assert.equal(await p.locator('dialog').isVisible(),true);await p.locator('dialog .close').click();}
  assert.deepEqual(errors,[]);await p.close();console.log(s,k,'PASS')}
}
}finally{await b.close();http.close()}})().catch(e=>{console.error(e);process.exit(1)});
