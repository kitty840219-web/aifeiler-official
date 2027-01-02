const { chromium }=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs/promises');
const {createServer}=require('node:http');
const root=path.resolve('out');
const http=createServer(async(req,res)=>{try{const u=new URL(req.url,'http://localhost');let f=path.resolve(root,'.'+decodeURIComponent(u.pathname));if(!f.startsWith(root+path.sep)&&f!==root)throw Error('invalid');if((await fs.stat(f)).isDirectory())f=path.join(f,'index.html');res.setHeader('content-type',({'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json','.otf':'font/otf','.woff2':'font/woff2'})[path.extname(f)]||'application/octet-stream');res.end(await fs.readFile(f))}catch{res.statusCode=404;res.end('not found')}});
(async()=>{
 await fs.mkdir('webdesign-demo-screens',{recursive:true});
 await new Promise(r=>http.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+http.address().port;
 const b=await chromium.launch({headless:true});
 try{
  for(const width of [320,390,430,1280])for(const theme of ['light','dark']){
   const p=await b.newPage({viewport:{width,height:900},reducedMotion:'reduce',acceptDownloads:true});
   await p.addInitScript(({theme,width})=>{localStorage.setItem('aifeiler.theme.v2',theme);localStorage.setItem('aifeiler.viewMode',width>700?'desktop':'mobile');if(!localStorage.getItem('aifeiler-quote-favorites')){localStorage.setItem('aifeiler-quote-favorites',JSON.stringify(['w1']));localStorage.setItem('aifeiler-quote-favorite-dates',JSON.stringify({w1:'2026-12-26'}));}if(!localStorage.getItem('aifeiler.tarot.history.v1'))localStorage.setItem('aifeiler.tarot.history.v1',JSON.stringify([{id:'fixture-existing-reading',date:'2026-12-26',createdAt:'2026-12-26T00:00:00Z',question:'本機舊紀錄測試',spreadSize:1,positions:['核心訊息'],styles:['intuitive'],birthInfo:{self:{date:''}},coupleMode:false,results:[{id:0,reversed:false}],reading:{title:'本機測試',paragraphs:['測試內容'],summary:'測試摘要'},followUps:[]}]));window.__opened=false;},{theme,width});
   await p.route('**/*',r=>{
    const req=r.request(),u=new URL(req.url()); if(u.origin===base)return r.continue();
    return r.abort(); // No external audio, analytics or AI requests during UI regression.
   });
   await p.goto(base+'/soul-companion/',{waitUntil:'domcontentloaded'});
   const tabs=p.getByRole('tablist',{name:'心靈陪伴功能'});
   await tabs.waitFor();assert.equal(await tabs.getByRole('tab').count(),3);
   await p.locator('.site-bottom-nav a').first().waitFor({state:'attached'});assert.equal(await p.locator('.site-bottom-nav').isVisible(),width<768); await p.locator('nav[aria-label="浮動快捷連結"] a').first().waitFor();
   assert.deepEqual(await p.locator('nav[aria-label="主要導覽"] a').evaluateAll(a=>a.map(x=>x.lastElementChild.textContent)),['品牌故事','最新文章','商品型錄','網站作品集','森林冒險','心靈陪伴','聯絡我們']);
   assert.equal(await p.locator('nav[aria-label="浮動快捷連結"] a').count(),4);
   const websiteLink=p.locator('nav[aria-label="主要導覽"] a[href="/website-collaboration/"]');assert.equal(await websiteLink.count(),1);await websiteLink.locator('img').evaluate(im=>{im.loading='eager';return im.decode()});assert.ok(await websiteLink.locator('img').evaluate(im=>im.naturalWidth>0&&im.naturalHeight>0));
   assert.ok(await p.evaluate(()=>document.querySelector('.soul-tabs button:last-child').getBoundingClientRect().right <= document.querySelector('nav[aria-label="浮動快捷連結"]').getBoundingClientRect().left+1),'social rail interactive overlap '+width+' '+theme);
   if(width<701)assert.ok(await p.evaluate(()=>document.querySelector('.soul-tabs').getBoundingClientRect().right>=innerWidth-20),'outer card not wide enough '+width);
   assert.equal(await p.locator('.soul-companion h1').first().textContent(),'心靈陪伴');
   const centering=await p.evaluate(()=>{const center=e=>{const b=e.getBoundingClientRect();return (b.left+b.right)/2};const intro=document.querySelector('.soul-intro'),copy=document.querySelector('.soul-intro-copy'),tabs=document.querySelector('.soul-tabs'),buttons=[...tabs.querySelectorAll('button')],panel=document.querySelector('#panel-quote');const first=buttons[0].getBoundingClientRect(),last=buttons.at(-1).getBoundingClientRect();return{viewport:document.documentElement.clientWidth/2,hero:center(intro),heroGroup:center(document.querySelector('.soul-intro-content')),heroCopy:center(copy),tabs:center(tabs),tabControls:(first.left+last.right)/2,panel:center(panel),heading:getComputedStyle(copy).textAlign,tabFits:buttons.every(b=>b.scrollWidth<=b.clientWidth+1&&b.scrollHeight<=b.clientHeight+1)}});
   assert.ok(['hero','heroGroup','tabs','tabControls','panel'].every(k=>Math.abs(centering[k]-centering.viewport)<=3),'Heart UI not centered '+JSON.stringify(centering));assert.equal(centering.heading,'left');assert.equal(centering.tabFits,true);
   const heroArt=p.locator('.soul-intro-art img');await heroArt.evaluate(async im=>{await im.decode()});assert.match(await heroArt.getAttribute('src'),/horoscope-guide-cutout\.webp$/);const heroGeometry=await p.evaluate(()=>{const img=document.querySelector('.soul-intro-art img'),a=img.getBoundingClientRect(),c=document.querySelector('.soul-intro-copy').getBoundingClientRect(),hero=document.querySelector('.soul-intro').getBoundingClientRect();return{natural:[img.naturalWidth,img.naturalHeight],fit:getComputedStyle(img).objectFit,ratio:a.width/a.height,artLeft:a.left,copyRight:c.right,border:getComputedStyle(document.querySelector('.soul-intro')).borderWidth,radius:getComputedStyle(document.querySelector('.soul-intro')).borderRadius,artTop:a.top,artBottom:a.bottom,heroTop:hero.top,heroBottom:hero.bottom,height:hero.height}});assert.deepEqual(heroGeometry.natural,[667,1000]);assert.equal(heroGeometry.fit,'contain');assert.ok(Math.abs(heroGeometry.ratio-667/1000)<.02&&heroGeometry.copyRight<=heroGeometry.artLeft+2&&heroGeometry.border==='0px'&&heroGeometry.radius==='0px'&&heroGeometry.artTop>=heroGeometry.heroTop-1&&heroGeometry.artBottom<=heroGeometry.heroBottom+1&&heroGeometry.height<=(width<701?180:220),'Hero is clipped/tall or not parallel '+JSON.stringify(heroGeometry));

   assert.match(await p.locator('.soul-companion').evaluate(el=>getComputedStyle(el).fontFamily),/Aifeiler Round/);
   const q=p.locator('#panel-quote');await q.waitFor();
   const quoteGeometry=await q.evaluate(panel=>{
    const info=panel.querySelector('[class*="quoteInfo"]'),world=panel.querySelector('[class*="world"]'),rect=e=>e.getBoundingClientRect(),mid=e=>{const b=rect(e);return (b.left+b.right)/2};
    const rows=[...info.querySelectorAll(':scope > [class*="caption"],:scope > [class*="readable"],:scope > [class*="actions"],:scope > [class*="downloads"]'),world.querySelector(':scope > [class*="actions"]')];
    const rail=rect(document.querySelector('nav[aria-label="浮動快捷連結"]'));
    return {frame:getComputedStyle(info).borderWidth,background:getComputedStyle(info).backgroundColor,viewport:document.documentElement.clientWidth/2,infoCenter:mid(info),rows:rows.map((row,i)=>({i,center:mid(row),buttons:[...row.querySelectorAll('button')].map(b=>({right:rect(b).right,height:rect(b).height}))})),railLeft:rail.left};
   });
   assert.equal(quoteGeometry.frame,'0px','Daily quote frame should be removed');
   assert.equal(quoteGeometry.background,'rgba(0, 0, 0, 0)');
   if(width<701){for(const row of quoteGeometry.rows){assert.ok(Math.abs(row.center-quoteGeometry.viewport)<=3,'Daily quote row not centered '+JSON.stringify(row));for(const btn of row.buttons){assert.ok(btn.right<=quoteGeometry.railLeft+1,'Daily quote control overlaps social rail');assert.ok(btn.height>=44,'Daily quote touch target too short');}}}

   assert.match(await q.locator('h1').evaluate(el=>getComputedStyle(el).fontFamily),/Aifeiler Round/);
   await q.getByRole('button',{name:'放大預覽',exact:true}).waitFor();
   await p.waitForFunction(()=>!document.querySelector('#panel-quote button[class*="zoomButton"]').disabled,{},{timeout:30000});
   assert.equal(await q.getByRole('button',{name:'我的收藏（1）'}).count(),1);
   if(width<701){const center=await q.locator('canvas').first().evaluate(c=>{const r=c.getBoundingClientRect();return {center:(r.left+r.right)/2,viewport:document.documentElement.clientWidth/2}});assert.ok(Math.abs(center.center-center.viewport)<=3,'Quote artwork not centered '+JSON.stringify(center));}
   if(width===390||width===1280){await p.evaluate(()=>window.scrollTo(0,0));await p.screenshot({path:'webdesign-demo-screens/soul-centered-quote-'+theme+'-'+width+'.png'});}
   await q.getByRole('button',{name:'放大預覽',exact:true}).click();assert.equal(await p.getByRole('dialog',{name:'今日字卡放大預覽'}).isVisible(),true);await p.getByRole('button',{name:'關閉字卡放大預覽'}).click();
   const labelBefore=await q.locator('canvas').first().getAttribute('aria-label');await q.getByRole('button',{name:'隨機抽卡'}).click();await p.waitForFunction(before=>document.querySelector('#panel-quote canvas').getAttribute('aria-label')!==before,labelBefore);
   assert.equal(await q.getByRole('button',{name:'下載橫式字卡',exact:true}).count(),1);assert.equal(await q.getByRole('button',{name:'下載手機桌布',exact:true}).count(),1);assert.equal(await q.getByRole('button',{name:'下載電腦桌布',exact:true}).count(),1);
   await p.waitForFunction(()=>!document.querySelector('#panel-quote button[class*="zoomButton"]').disabled,{},{timeout:30000});
   if(width===390&&theme==='light'){const evt=p.waitForEvent('download');await q.getByRole('button',{name:'下載橫式字卡',exact:true}).click();const d=await evt;assert.match(d.suggestedFilename(),/\.png$/);}
   await tabs.getByRole('tab',{name:'星座運勢'}).click();await p.waitForURL(/tab=zodiac/);
   const z=p.locator('#panel-zodiac');await z.waitFor();assert.equal(await z.locator('.grid-cols-3 button').count(),12);
   const zodiacGrid=z.locator('.grid-cols-3').first();const zodiacGeometry=await zodiacGrid.evaluate(grid=>{const r=grid.getBoundingClientRect(),rail=document.querySelector('nav[aria-label="浮動快捷連結"]').getBoundingClientRect();return{center:(r.left+r.right)/2,viewport:document.documentElement.clientWidth/2,width:r.width,right:r.right,railLeft:rail.left,columns:getComputedStyle(grid).gridTemplateColumns.split(' ').length,buttonCount:grid.querySelectorAll('button').length}});
   assert.ok(Math.abs(zodiacGeometry.center-zodiacGeometry.viewport)<=3,'Zodiac grid not centered '+JSON.stringify(zodiacGeometry));assert.equal(zodiacGeometry.buttonCount,12);if(width<701){assert.ok(zodiacGeometry.right>zodiacGeometry.railLeft,'Zodiac card frames should be permitted beneath rail '+JSON.stringify(zodiacGeometry));assert.equal(zodiacGeometry.columns,width<360?2:3);}
   for(const button of await zodiacGrid.locator('button').all())await button.click({trial:true,timeout:6000});
   if(width===390||width===1280){await p.evaluate(()=>window.scrollTo(0,0));await p.screenshot({path:'webdesign-demo-screens/soul-centered-zodiac-'+theme+'-'+width+'.png'});await zodiacGrid.screenshot({path:'webdesign-demo-screens/soul-centered-zodiac-grid-'+theme+'-'+width+'.png'});}
   console.log('SOUL HEART CENTER',width,theme,JSON.stringify({centering,zodiacGeometry}));

   await z.locator('.grid-cols-3 button').first().click();await z.getByRole('button',{name:'今日運勢',exact:true}).waitFor();await z.getByRole('button',{name:'個性特質',exact:true}).click();await z.getByText('星座特徵',{exact:true}).waitFor();await z.getByRole('button',{name:'星座配對',exact:true}).click();await z.getByRole('button',{name:'關閉星座運勢視窗'}).click();
   await tabs.getByRole('tab',{name:'塔羅占卜'}).click();await p.waitForURL(/tab=tarot/);
   const t=p.locator('#panel-tarot');await t.waitFor();
   const tc=await t.getByRole('button',{name:'點擊卡牌開始'}).evaluate(el=>{const r=el.getBoundingClientRect();return {center:(r.left+r.right)/2,viewport:document.documentElement.clientWidth/2}});assert.ok(Math.abs(tc.center-tc.viewport)<=3,'Tarot card not centered '+JSON.stringify(tc));
   if(width===390||width===1280){await p.evaluate(()=>window.scrollTo(0,0));await p.screenshot({path:'webdesign-demo-screens/soul-centered-tarot-'+theme+'-'+width+'.png'});}
   for(const label of ['單題','三題','五題']){await t.getByRole('button',{name:label,exact:true}).waitFor();}
   await t.getByRole('button',{name:'開啟塔羅牌介紹'}).click();await t.getByText('完整 78 張塔羅牌｜點擊牌卡查看正位與逆位含義').waitFor();assert.equal(await t.locator('.grid-cols-3 button').count(),78);await t.getByRole('button',{name:'關閉塔羅牌介紹'}).click();
   await t.getByRole('button',{name:'三題',exact:true}).click();await t.getByRole('button',{name:'點擊卡牌開始'}).click();await t.locator('#tarot-topic').waitFor();await t.getByRole('button',{name:'關閉塔羅占卜視窗'}).click();
   await t.getByRole('button',{name:'我的占卜紀錄'}).click();await t.getByRole('heading',{name:'我的占卜紀錄'}).waitFor();await t.getByText('本機舊紀錄測試',{exact:true}).waitFor();await t.getByRole('button',{name:'關閉塔羅占卜視窗'}).click();
   await tabs.getByRole('tab',{name:'每日一句'}).click();await p.waitForURL(/tab=quote/);assert.equal(await q.getByRole('button',{name:'我的收藏（1）'}).count(),1);
   assert.ok(await p.evaluate(()=>JSON.parse(localStorage.getItem('aifeiler-quote-favorites')).includes('w1')));assert.ok(await p.evaluate(()=>JSON.parse(localStorage.getItem('aifeiler.tarot.history.v1')).some(row=>row.id==='fixture-existing-reading')));
   const overflow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1); assert.equal(overflow,false,'horizontal overflow '+width+' '+theme);
   await p.close();console.log('soul companion UI',width,theme,'PASS');
  }
  const p=await b.newPage();await p.route('**/*',r=>new URL(r.request().url()).origin===base?r.continue():r.abort());
  for(const [from,to] of [['/shop/','quote'],['/daily-quote/','quote'],['/horoscope/','zodiac'],['/tarot/','tarot']]){
   await p.goto(base+from,{waitUntil:'domcontentloaded'});await p.waitForURL('**/soul-companion/?tab='+to);await p.locator('#panel-'+to+':not([hidden])').waitFor();
  }
  await p.goto(base+'/shop/#collaboration',{waitUntil:'domcontentloaded'});await p.waitForURL('**/website-collaboration/');
  await p.close();console.log('legacy routes PASS');
 }finally{await b.close();http.close()}
})().catch(e=>{console.error(e);process.exitCode=1;http.close()});
