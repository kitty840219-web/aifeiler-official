const {chromium}=require('playwright');
require('node:child_process').execFileSync(process.execPath, ['scripts/test-soul-companion.cjs'], {stdio:'inherit'});
const assert=require('node:assert/strict');
const dest='webdesign-demo-screens';
const {createServer}=require('node:http'); const fs=require('node:fs/promises'); const path=require('node:path');
const root=path.resolve('out');
const http=createServer(async(req,res)=>{try{let f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(!f.startsWith(root))throw Error('invalid');if((await fs.stat(f)).isDirectory())f=path.join(f,'index.html');res.setHeader('content-type',({'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json'})[path.extname(f)]||'application/octet-stream');res.end(await fs.readFile(f))}catch{res.statusCode=404;res.end('not found')}});
// Existing UI tests do not need external media or the actual player.
async function safePage(browser, options){const p=await browser.newPage(options);await p.route('https://www.youtube.com/iframe_api',r=>r.fulfill({status:200,contentType:'application/javascript',body:'/* music playback tested separately with mock events */'}));return p;}
const list=['architecture','coffee','shop','wellness','portfolio','travel'];
(async()=>{await fs.mkdir(dest,{recursive:true});await new Promise(r=>http.listen(0,'127.0.0.1',r));const b=await chromium.launch({headless:true});try{
for(const [i,s] of list.entries()){
 for(const [k,size] of Object.entries({desktop:{width:1280,height:900},tablet:{width:768,height:1024},mobile:{width:390,height:844}})){
  const p=await safePage(b,{viewport:size,deviceScaleFactor:1,hasTouch:k==='mobile',isMobile:k==='mobile',reducedMotion:'reduce'});const errors=[];p.on('pageerror',e=>errors.push(e.message));let res=await p.goto('http://127.0.0.1:'+http.address().port+'/demo/web-design/'+s+'/',{waitUntil:'networkidle'});assert.equal(res.status(),200);
  if(['architecture','coffee','shop','wellness'].includes(s)){const banner=p.locator('.has-approved-banner .hero-photo img');await banner.evaluate(im=>im.decode());assert.ok((await banner.getAttribute('src')).endsWith('-banner.svg'));assert.ok(await banner.evaluate(im=>im.naturalWidth>0));}
  // Travel has been redesigned as a separate original template; exercise its current controls.
  if(s==='travel'){
    await p.locator('.demo').waitFor();assert.match(await p.locator('.demo').innerText(),/作品網站示意圖/);
    const skip=p.locator('#intro-skip');if(await skip.isVisible())await skip.click();
    await p.locator('#intro').waitFor({state:'hidden'});
    const hero=p.locator('#hero-img');await hero.evaluate(im=>im.decode());assert.ok(await hero.evaluate(im=>im.naturalWidth>0));
    assert.match(await hero.getAttribute('src'),/campaign-01\.webp\?v=20270101$/);assert.deepEqual(await hero.evaluate(im=>[im.naturalWidth,im.naturalHeight,getComputedStyle(im).objectFit]),[1080,1440,'contain']);assert.match(await hero.getAttribute('alt'),/冰島・巴黎/);
    if(k==='desktop'||k==='mobile')await hero.screenshot({path:dest+'/travel-first-poster-'+k+'.png'});
    const counter=p.locator('#counter');const before=await counter.innerText();await p.locator('#next').click();await p.waitForFunction(old=>document.querySelector('#counter').textContent!==old,before);assert.match(await hero.getAttribute('src'),/campaign-02\.webp$/);
    await p.locator('[data-campaign="1"]').click();assert.equal(await p.locator('[data-campaign="1"]').getAttribute('aria-selected'),'true');
    await p.locator('#trip-grid .trip-card').first().waitFor();
    await p.locator('#trip-grid .trip-card [data-trip]').first().click();await p.locator('#detail').waitFor({state:'visible'});await p.locator('#detail .close').click();
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
    if(k==='desktop'||k==='mobile')await p.screenshot({path:dest+'/'+s+'-'+k+'.png'});
    await p.close();console.log(s,k,'PASS (new travel template)');continue;
  }
  await p.locator('h1').waitFor();assert.match(await p.locator('.demo-note').textContent(),/網站參考模板作品｜示範網站/);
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
for(const [size,viewport] of Object.entries({desktop:{width:1280,height:900},mobile:{width:390,height:844}})){
 const p=await safePage(b,{viewport,deviceScaleFactor:1,hasTouch:size==='mobile',isMobile:size==='mobile',reducedMotion:'reduce'});
 const url='http://127.0.0.1:'+http.address().port+'/website-collaboration/';
 const res=await p.goto(url,{waitUntil:'networkidle'});assert.equal(res.status(),200);
 await p.getByRole('heading',{name:'網站作品集',exact:true}).waitFor();await p.locator('.site-bottom-nav a').first().waitFor({state:'attached'});assert.equal(await p.locator('.site-bottom-nav').isVisible(),size!=='desktop');const tabs=await p.locator('nav[aria-label="主要導覽"] a').evaluateAll(links=>links.map(a=>[a.getAttribute('href').replace(/\/$/,''),a.lastElementChild.textContent]));assert.deepEqual(tabs,[['/story','品牌故事'],['/works','最新文章'],['/works/catalog','商品型錄'],['/website-collaboration','網站作品集'],['/forest-adventure','森林冒險'],['/soul-companion','心靈陪伴'],['/contact','聯絡我們']]);
 await p.getByRole('heading',{name:'美淑琳設計顧問有限公司'}).waitFor();
 const interactiveHeading=p.getByRole('heading',{name:'互動式網站',exact:true});await interactiveHeading.waitFor();assert.equal(await interactiveHeading.evaluate(e=>getComputedStyle(e).textAlign),'center');
 const topDescription=p.locator('.site-page-heading').getByText('從互動式網站、物流報關系統、企業財會與人資管理系統，到品牌官網、商品型錄、預約服務與個人作品集，依照不同需求，打造合適的網站體驗。',{exact:true});await topDescription.waitFor();assert.equal(await topDescription.evaluate(e=>getComputedStyle(e).textAlign),'center');
 assert.equal(await p.getByText('合作案例・網站設計作品集',{exact:true}).count(),0);assert.equal(await p.getByRole('heading',{name:'作品集示範網站',exact:true}).count(),0);assert.equal(await p.getByRole('heading',{name:'網站設計作品集',exact:true}).count(),0);assert.equal(await p.getByText('PORTFOLIO WEBSITE DEMOS',{exact:true}).count(),0);assert.equal(await p.locator('#demo-websites-heading').count(),0);
 assert.deepEqual(await p.locator('[data-interactive-heading],[data-new-year-card],[data-forest-card],#demo-websites').evaluateAll(es=>es.map(e=>e.hasAttribute('data-interactive-heading')?'heading':e.hasAttribute('data-new-year-card')?'new-year':e.hasAttribute('data-forest-card')?'forest':'templates')),['heading','new-year','forest','templates']);
 assert.equal(await p.locator('[data-demo-card]').count(),8);assert.deepEqual(await p.locator('#demo-websites [data-demo-card]').evaluateAll(cards=>cards.map(x=>x.dataset.demoCard)),['travel','freight','finance-hr','architecture','coffee','shop','wellness','portfolio']);assert.equal(await p.locator('#demo-websites [data-new-year-card],#demo-websites [data-forest-card]').count(),0);
 const cardSequence=await p.locator('[data-new-year-card], [data-forest-card], [data-demo-card], [data-enterprise-case]').evaluateAll(els=>els.map(el=>el.hasAttribute('data-new-year-card')?'new-year':el.hasAttribute('data-forest-card')?'forest':el.dataset.demoCard||'enterprise'));
 assert.deepEqual(cardSequence,['new-year','forest','travel','freight','finance-hr','architecture','coffee','shop','wellness','portfolio','enterprise']);
 const newyearImg=p.locator('[data-new-year-card] img');await newyearImg.evaluate(im=>im.decode());assert.deepEqual(await newyearImg.evaluate(im=>[im.naturalWidth,im.naturalHeight]),[1200,630]);assert.match(await newyearImg.getAttribute('src'),/new-year-2027-portfolio-banner\.webp$/);if(size==='mobile')await p.locator('[data-new-year-card]').screenshot({path:dest+'/new-year-landscape-card-mobile.png'});
 const forestCard=p.locator('[data-forest-card]');assert.equal(await forestCard.count(),1);
 assert.match(await forestCard.innerText(),/原創互動遊戲作品/);assert.match(await forestCard.innerText(),/第 0 至 7 關測試/);
 assert.equal(await forestCard.locator('[data-portfolio-trigger]').count(),2);
 const forestImg=forestCard.locator('img');await forestImg.evaluate(im=>im.decode());assert.match(await forestImg.getAttribute('src'),/share-banner-v2\.jpg$/);assert.equal(await forestImg.evaluate(im=>im.naturalWidth),1200);assert.equal(await forestImg.evaluate(im=>im.naturalHeight),630);
 if(size==='mobile')await forestCard.screenshot({path:dest+'/forest-case-mobile.png'});
 
 const travelCard=p.locator('[data-demo-card="travel"]');
 assert.match(await travelCard.innerText(),/互動式網站設計/);
 const financeCard=p.locator('[data-demo-card="finance-hr"]');assert.equal(await financeCard.count(),1);assert.match(await financeCard.innerText(),/企業財會與人資管理系統網站設計/);const financeImg=financeCard.locator('img');await financeImg.evaluate(im=>im.decode());assert.deepEqual(await financeImg.evaluate(im=>[im.naturalWidth,im.naturalHeight]),[1600,900]);if(size==='mobile')await financeCard.screenshot({path:dest+'/finance-hr-card-mobile.png'});
 const freightCard=p.locator('[data-demo-card="freight"]');assert.equal(await freightCard.count(),1);assert.match(await freightCard.innerText(),/艾飛樂物流/);assert.equal(await freightCard.locator('[data-portfolio-trigger]').count(),2);await freightCard.locator('img').evaluate(async im=>{im.loading='eager';await im.decode()});assert.ok(await freightCard.locator('img').evaluate(im=>im.naturalWidth>0));
 assert.match(await travelCard.innerText(),/AIFEILER TRAVEL｜艾飛樂旅行社/);assert.match(await travelCard.innerText(),/網站參考模板作品/);
 const travelImg=travelCard.locator('img');await travelImg.evaluate(im=>im.decode());assert.match(await travelImg.getAttribute('src'),/demo-travel-cover-20270101\.webp$/);assert.equal(await travelImg.evaluate(im=>im.naturalWidth),960);assert.equal(await travelImg.evaluate(im=>im.naturalHeight),640);assert.match(await travelImg.getAttribute('alt'),/精品旅行網站封面/);
 await p.getByRole('heading',{name:'歷年企業合作網站作品集',exact:true}).waitFor();const enterpriseDescription=p.locator('section[aria-labelledby="enterprise-cases-heading"]').getByText('這裡收錄歷年為企業與公司設計的網站作品，依照公司的實際需求進行討論，規劃網站架構與功能，完成符合需求的網站。',{exact:true});await enterpriseDescription.waitFor();assert.equal(await enterpriseDescription.evaluate(e=>getComputedStyle(e).textAlign),'center');const enterpriseCard=p.locator('[data-enterprise-case]');assert.equal(await enterpriseCard.count(),1);assert.equal(await enterpriseCard.locator('[data-portfolio-trigger]').count(),2);assert.equal(await enterpriseCard.locator('a').count(),0);
 const clientPreview=p.locator('dialog[data-portfolio-preview="meishulin"]');
 await enterpriseCard.locator('[data-portfolio-trigger]').first().click();await clientPreview.waitFor({state:'visible'});await clientPreview.locator('[data-preview-screen]').first().waitFor();
 await clientPreview.getByRole('heading',{name:'美淑琳設計顧問有限公司｜企業形象網站建置',exact:true}).waitFor();await clientPreview.getByRole('heading',{name:'製作背景',exact:true}).waitFor();await clientPreview.getByRole('heading',{name:'設計與建置過程',exact:true}).waitFor();
 const clientText=await clientPreview.innerText();for(const phrase of ['為台灣新成立的設計顧問公司打造專屬企業網站','依照公司提供的素材與實際需求','網站內容整理','網站架構規劃','視覺版面設計','公司介紹','服務項目','工程與專案管理資訊','案例分享'])assert.ok(clientText.includes(phrase),phrase);
 assert.equal(await clientPreview.locator('[data-preview-screen]').count(),1);const clientImg=clientPreview.locator('[data-preview-screen] img');await clientImg.evaluate(async im=>{im.loading='eager';await im.decode()});assert.match(await clientImg.getAttribute('src'),/meishulin-home\.webp$/);assert.ok(await clientImg.evaluate(im=>im.naturalWidth>0&&getComputedStyle(im).objectFit==='contain'));
 const clientLink=clientPreview.locator('[data-preview-visit]');assert.equal(await clientLink.getAttribute('href'),'https://kitty840219-web.github.io/meishulin-website/');assert.equal(await clientLink.getAttribute('target'),'_blank');assert.match(await clientLink.getAttribute('rel'),/noopener/);assert.ok(await clientPreview.evaluate(el=>el.scrollWidth<=el.clientWidth+1));assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 await clientPreview.screenshot({path:dest+'/portfolio-meishulin-'+size+'.png'});await clientLink.scrollIntoViewIfNeeded();await clientPreview.screenshot({path:dest+'/portfolio-meishulin-process-'+size+'.png'});await clientPreview.getByRole('button',{name:'關閉作品介紹'}).click();await clientPreview.waitFor({state:'hidden'});assert.equal(await p.evaluate(()=>document.body.style.overflow),'');
 await enterpriseCard.locator('[data-portfolio-trigger]').last().click();await clientPreview.waitFor({state:'visible'});await p.keyboard.press('Escape');await clientPreview.waitFor({state:'hidden'});assert.equal(await p.evaluate(()=>document.body.style.overflow),'');
 console.log('Real enterprise case modal',size,'PASS');
 if(size==='mobile'){await travelCard.screenshot({path:dest+'/travel-card-mobile.png'});await p.locator('[aria-labelledby="enterprise-cases-heading"]').screenshot({path:dest+'/enterprise-last-mobile.png'});}

 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
 for(const slug of list){
  const card=p.locator('[data-demo-card="'+slug+'"]');
  const btn=card.getByRole('button',{name:/開啟.*作品介紹/});assert.equal(await btn.count(),1);assert.match(await btn.innerText(),/開啟作品介紹/);
  const img=card.locator('img');await img.evaluate(async x=>{x.loading='eager';await x.decode();});assert.ok(await img.evaluate(x=>x.naturalWidth>0));
 }
 await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:dest+'/collaboration-'+size+'.png',fullPage:true});
 for(const slug of ['new-year','forest','travel','freight','finance-hr','architecture','coffee','shop','wellness','portfolio']){
  const selector=slug==='new-year'?'[data-new-year-card]':slug==='forest'?'[data-forest-card]':'[data-demo-card="'+slug+'"]';
  const card=p.locator(selector), trigger=card.locator('[data-portfolio-trigger]').last();
  assert.equal(await trigger.count(),1);
  await trigger.click();
  const dialog=p.locator('dialog[data-portfolio-preview="'+slug+'"]');
  await dialog.waitFor({state:'visible'});await dialog.locator('[data-preview-screen]').first().waitFor();
  assert.ok(await dialog.locator('[data-preview-screen]').count()>=3);
  const firstImage=dialog.locator('[data-preview-screen] img').first();await firstImage.evaluate(im=>im.decode());assert.ok(await firstImage.evaluate(im=>im.naturalWidth>0));
  assert.match(await dialog.innerText(),/如何操作/);
  const link=dialog.locator('[data-preview-visit]');
  const expected=slug==='new-year'?'/new-year-2027/':slug==='forest'?'https://www.aifeiler-design.com/forest-adventure/?game=1&share=2':'/demo/web-design/'+slug+'/';
  assert.equal(await link.getAttribute('href'),expected);
  if(slug==='travel'){
    await dialog.getByRole('heading',{name:'AIFEILER TRAVEL｜艾飛樂旅行社 & 艾飛樂自由行旅遊規劃',exact:true}).waitFor();
    const switcher=dialog.locator('[data-related-switch]');await switcher.waitFor();const agencyTab=switcher.getByRole('button',{name:'艾飛樂旅行社網站',exact:true}),plannerTab=switcher.getByRole('button',{name:'艾飛樂自由行旅遊規劃',exact:true});
    assert.equal(await agencyTab.getAttribute('aria-pressed'),'true');assert.equal(await plannerTab.getAttribute('aria-pressed'),'false');assert.equal(await dialog.locator('[data-related-portfolio-intro]').count(),0);assert.ok(await dialog.locator('[data-preview-screen]').count()>=3);
    const tabsOrder=await dialog.evaluate(d=>!!(d.querySelector('[data-related-switch]').compareDocumentPosition(d.querySelector('[data-preview-screen]'))&Node.DOCUMENT_POSITION_FOLLOWING));assert.equal(tabsOrder,true);
    await switcher.scrollIntoViewIfNeeded();await dialog.screenshot({path:dest+'/portfolio-travel-switch-'+size+'.png'});
    assert.equal(await dialog.locator('[data-preview-visit],[data-related-preview-visit]').count(),1);assert.equal(await link.getAttribute('href'),'/demo/web-design/travel/');assert.equal(await dialog.locator('[data-related-preview-visit]').count(),0);
    await link.scrollIntoViewIfNeeded();await dialog.screenshot({path:dest+'/portfolio-travel-agency-cta-'+size+'.png'});
    if(size==='desktop'){await p.context().route(/^https:\/\//,r=>r.abort());const agencyPopupPromise=p.waitForEvent('popup');await link.click();const agencyPopup=await agencyPopupPromise;await agencyPopup.waitForLoadState('domcontentloaded');assert.match(agencyPopup.url(),/\/demo\/web-design\/travel\//);assert.match(await agencyPopup.title(),/艾飛樂旅行社/);await agencyPopup.close();}
    await switcher.scrollIntoViewIfNeeded();
    await plannerTab.click();assert.equal(await plannerTab.getAttribute('aria-pressed'),'true');assert.equal(await agencyTab.getAttribute('aria-pressed'),'false');assert.equal(await dialog.locator('[data-preview-screen]').count(),0);
    const related=dialog.locator('[data-related-portfolio-intro]');await related.waitFor();
    await related.getByRole('heading',{name:'艾飛樂自由行旅遊規劃',exact:true}).waitFor();
    await related.locator('[data-related-preview-screen]').first().waitFor();
    assert.equal(await related.locator('[data-related-preview-screen]').count(),5);
    for(const screen of await related.locator('[data-related-preview-screen] img').all()){
      await screen.evaluate(async im=>{im.loading='eager';await im.decode()});assert.ok(await screen.evaluate(im=>im.naturalWidth>0&&getComputedStyle(im).objectFit==='contain'));
    }
    const text=await related.innerText();for(const phrase of ['日期與天數設定','外幣匯率比較','公開班表與航空官網','景點和住宿區域地圖','每日行程自行編輯','收藏與行程下載','自由行如何操作'])assert.ok(text.includes(phrase),phrase);
    const second=dialog.locator('[data-related-preview-visit]');assert.equal(await second.getAttribute('href'),'/travel-planner/');assert.equal(await second.getAttribute('target'),'_blank');assert.match(await second.innerText(),/前往作品網站/);assert.equal(await link.count(),0);assert.equal(await dialog.locator('[data-preview-visit],[data-related-preview-visit]').count(),1);
    const order=await dialog.evaluate(d=>{const section=d.querySelector('[data-related-portfolio-intro]'),first=d.querySelector('[data-related-preview-visit]');return !!(section.compareDocumentPosition(first)&Node.DOCUMENT_POSITION_FOLLOWING)});
    assert.equal(order,true);
    await related.getByRole('heading',{name:'艾飛樂自由行旅遊規劃',exact:true}).scrollIntoViewIfNeeded();
    await dialog.screenshot({path:dest+'/portfolio-travel-planner-intro-'+size+'.png'});
    await second.scrollIntoViewIfNeeded();assert.ok(await second.isVisible());
    assert.ok(await dialog.evaluate(d=>d.scrollWidth<=d.clientWidth+1));await dialog.screenshot({path:dest+'/portfolio-travel-planner-cta-'+size+'.png'});
    if(size==='desktop'){const popupPromise=p.waitForEvent('popup');await second.click();const popup=await popupPromise;await popup.waitForLoadState('domcontentloaded');assert.match(popup.url(),/\/travel-planner\//);assert.match(await popup.title(),/自由行旅遊規劃/);await popup.close();}
    await agencyTab.scrollIntoViewIfNeeded();await agencyTab.click();assert.equal(await agencyTab.getAttribute('aria-pressed'),'true');assert.ok(await dialog.locator('[data-preview-screen]').count()>=3);assert.equal(await related.count(),0);assert.equal(await second.count(),0);assert.equal(await link.getAttribute('href'),'/demo/web-design/travel/');
  }else{assert.equal(await dialog.locator('[data-related-portfolio-intro],[data-related-preview-visit],[data-related-switch]').count(),0)}
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
  if(slug==='travel'||slug==='freight'||slug==='finance-hr')await dialog.screenshot({path:dest+'/portfolio-intro-'+slug+'-'+size+'.png'});
  if(size==='desktop'&&slug==='architecture'){const popupPromise=p.waitForEvent('popup');await link.click();const popup=await popupPromise;await popup.waitForLoadState('domcontentloaded');assert.match(popup.url(),/\/demo\/web-design\/architecture\//);assert.match(await popup.locator('.demo-note').textContent(),/網站參考模板作品/);await popup.close();}
  await dialog.getByRole('button',{name:'關閉作品介紹'}).click();await dialog.waitFor({state:'hidden'});
  assert.equal(await p.evaluate(()=>document.body.style.overflow),'' );
 }
 await p.close();console.log('collaboration',size,'PASS');
}
{const p=await safePage(b,{viewport:{width:320,height:568},deviceScaleFactor:1,hasTouch:true,isMobile:true,reducedMotion:'reduce'});
 await p.goto('http://127.0.0.1:'+http.address().port+'/website-collaboration/',{waitUntil:'networkidle'});
 await p.locator('[data-demo-card="travel"] [data-portfolio-trigger]').last().click();const d=p.locator('dialog[data-portfolio-preview="travel"]');await d.waitFor();await d.getByRole('heading',{name:'AIFEILER TRAVEL｜艾飛樂旅行社 & 艾飛樂自由行旅遊規劃',exact:true}).waitFor();
 const close=d.getByRole('button',{name:'關閉作品介紹'});await close.waitFor();assert.ok(await close.evaluate(x=>{let b=x.getBoundingClientRect();return b.width>=40&&b.right<=innerWidth&&b.left>=0}));
 assert.ok(await d.evaluate(x=>x.scrollWidth<=x.clientWidth+1));await d.locator('[data-planner-tab]').click();await d.locator('[data-related-preview-screen]').first().waitFor();assert.ok(await d.evaluate(x=>x.scrollWidth<=x.clientWidth+1));await d.screenshot({path:dest+'/portfolio-travel-planner-320.png'});await close.click();await d.waitFor({state:'hidden'});await p.close();console.log('Travel work-intro 320px title, switch, and close PASS');}
for(const [size,viewport] of Object.entries({desktop:{width:1280,height:900},mobile:{width:390,height:844}})){
 const p=await safePage(b,{viewport,deviceScaleFactor:1,hasTouch:size==='mobile',isMobile:size==='mobile',reducedMotion:'reduce'});
 const url='http://127.0.0.1:'+http.address().port+'/works/';
 await p.goto(url,{waitUntil:'networkidle'});await p.locator('.site-bottom-nav a').first().waitFor({state:'attached'});assert.equal(await p.locator('.site-bottom-nav').isVisible(),size!=='desktop');const tabs=await p.locator('nav[aria-label="主要導覽"] a').evaluateAll(links=>links.map(a=>[a.getAttribute('href').replace(/\/$/,''),a.lastElementChild.textContent]));assert.deepEqual(tabs,[['/story','品牌故事'],['/works','最新文章'],['/works/catalog','商品型錄'],['/website-collaboration','網站作品集'],['/forest-adventure','森林冒險'],['/soul-companion','心靈陪伴'],['/contact','聯絡我們']]);
 const filter=p.locator('.site-article-filters button').filter({hasText:'服務資訊'});await filter.evaluate(x=>x.scrollIntoView({block:'center'}));await filter.click();
 const card=p.locator('[data-article-id="service-custom-web-design-20261231"]');await card.waitFor();assert.equal(await p.locator('.article-case-card').nth(3).getAttribute('data-article-id'),'service-custom-web-design-20261231');
 await card.locator('img').evaluate(async x=>{x.loading='eager';await x.decode()});await card.evaluate(x=>x.scrollIntoView({block:'center'}));
 await p.screenshot({path:dest+'/article-list-'+size+'.png'});
 await card.click();const dialog=p.getByRole('dialog');await dialog.waitFor();assert.match(p.url(),/article=service-custom-web-design-20261231/);
 assert.equal(await dialog.locator('img').count(),6);for(const img of await dialog.locator('img').all())await img.evaluate(async x=>{x.loading='eager';await x.decode()});
 assert.match(await dialog.textContent(),/NT\$6,500 起跳/);assert.match(await dialog.textContent(),/RWD 響應式網頁設計/);assert.match(await dialog.textContent(),/@153yhemn/);
 for(const href of ['https://lin.ee/uOHsP7k','https://www.aifeiler-design.com/works/catalog/custom-web-design/','https://s.shopee.tw/5VY5ivbMpd','https://www.aifeiler-design.com/website-collaboration/'])assert.ok(await dialog.locator('a[href="'+href+'"]').count());
 await p.screenshot({path:dest+'/article-detail-'+size+'.png'});await dialog.evaluate(x=>x.scrollTop=x.scrollHeight);await p.screenshot({path:dest+'/article-cta-'+size+'.png'});
 await p.getByRole('button',{name:'關閉文章'}).click();assert.equal(await dialog.count(),0);assert.ok(!p.url().includes('article='));
 await p.goto(url+'?category='+encodeURIComponent('服務資訊')+'&article=service-custom-web-design-20261231',{waitUntil:'networkidle'});await p.getByRole('dialog').waitFor();await p.getByRole('button',{name:'關閉文章'}).click();assert.equal(await dialog.count(),0);
 await p.close();console.log('service article',size,'PASS');
}
for(const [size,viewport] of Object.entries({desktop:{width:1280,height:900},mobile:{width:390,height:844}})){
 const p=await safePage(b,{viewport,deviceScaleFactor:1,hasTouch:size==='mobile',isMobile:size==='mobile',reducedMotion:'reduce'});
 const url='http://127.0.0.1:'+http.address().port+'/works/catalog/';
 await p.goto(url,{waitUntil:'networkidle'});const group=p.getByRole('group',{name:'商品一覽'});await group.waitFor();const cards=group.locator(':scope > a');
 assert.match(await cards.nth(0).getAttribute('href'),/\/custom-web-design\/$/);
 assert.match(await cards.nth(1).getAttribute('href'),/\/line-official-account-design\/$/);
 assert.match(await cards.nth(1).textContent(),/NT\$1,000 起跳/);assert.match(await cards.nth(0).textContent(),/NT\$6,500 起跳/);
 for(let i=0;i<2;i++)await cards.nth(i).locator('img').evaluate(async x=>{x.loading='eager';await x.decode()});
 await cards.nth(1).evaluate(x=>x.scrollIntoView({block:'center'}));await p.screenshot({path:dest+'/line-catalog-'+size+'.png'});
 await cards.nth(1).click();await p.waitForURL('**/works/catalog/line-official-account-design/');await p.getByRole('heading',{name:/圖文選單設計｜官方帳號選單按鈕/}).waitFor();
 const heading=p.getByRole('heading',{name:'LINE 官方帳號設計方案｜起跳價格'});await heading.waitFor();
 const price=heading.locator('..').locator('[data-service-plan-options] button');assert.equal(await price.count(),7);
 const expected=[['圖文選單 1～3 格','NT$1,200 起跳'],['圖文選單 4～6 格','NT$1,800 起跳'],['自動回覆＋關鍵字回覆設定','NT$1,500 起跳'],['官方帳號基礎建置','NT$2,500 起跳'],['圖文選單＋按鈕連結設定','NT$2,990 起跳'],['官方帳號整合設計方案','NT$4,800 起跳'],['客製化服務','NT$1,000 起跳']];
 assert.deepEqual(await price.evaluateAll(rows=>rows.map(x=>x.textContent.trim())),expected.map(x=>x[0]));assert.equal(await price.locator('[data-plan-price]').count(),0);
 const line=p.getByRole('link',{name:'官方 LINE 諮詢與報價 @153yhemn'});assert.equal(await line.getAttribute('href'),'https://lin.ee/uOHsP7k');assert.ok(await p.locator('a[href="https://s.shopee.tw/1qenaiTW3l"]').count());assert.equal(await p.getByRole('button',{name:/前往蝦皮/}).count(),0);
 assert.equal(await p.getByRole('tabpanel').locator('img').count(),9);for(const img of await p.getByRole('tabpanel').locator('img').all())await img.evaluate(async x=>{x.loading='eager';await x.decode()});
 await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:dest+'/line-detail-'+size+'.png'});
 await heading.evaluate(x=>x.scrollIntoView({block:'start'}));await p.evaluate(()=>scrollBy(0,-100));await p.screenshot({path:dest+'/line-prices-'+size+'.png'});
 const slider=p.getByRole('button',{name:'第 9 張商品DM'});await slider.evaluate(x=>x.scrollIntoView({block:'center'}));await slider.click();const picture=p.getByAltText(/商品圖 9$/);await picture.waitFor();await picture.evaluate(async x=>await x.decode());
 await p.getByRole('link',{name:'‹ 商品型錄'}).evaluate(x=>x.scrollIntoView({block:'center'}));await p.getByRole('link',{name:'‹ 商品型錄'}).click();await p.waitForURL(/\/works\/catalog\/?$/);await group.waitFor();assert.match(await cards.nth(1).getAttribute('href'),/\/line-official-account-design\/$/);
 await p.close();console.log('LINE catalog',size,'PASS');
}
for(const [size,viewport] of Object.entries({desktop:{width:1280,height:900},mobile:{width:390,height:844}})){
 const p=await safePage(b,{viewport,deviceScaleFactor:1,hasTouch:size==='mobile',isMobile:size==='mobile',reducedMotion:'reduce'});const url='http://127.0.0.1:'+http.address().port+'/works/';
 await p.goto(url+'?category='+encodeURIComponent('服務資訊'),{waitUntil:'networkidle'});
 const card=p.locator('[data-article-id="service-line-official-account-design-20261231"]');await card.waitFor();assert.deepEqual(await p.locator('.article-case-card').evaluateAll(x=>x.slice(0,4).map(a=>a.dataset.articleId)),['service-social-content-design-20261231','service-custom-record-card-20261231','service-line-official-account-design-20261231','service-custom-web-design-20261231']);
 await card.locator('img').evaluate(async x=>{x.loading='eager';await x.decode()});await card.evaluate(x=>x.scrollIntoView({block:'center'}));await p.screenshot({path:dest+'/line-article-list-'+size+'.png'});
 await card.click();const dialog=p.getByRole('dialog');await dialog.waitFor();assert.match(p.url(),/article=service-line-official-account-design-20261231/);
 assert.equal(await dialog.locator('img').count(),9);for(const img of await dialog.locator('img').all())await img.evaluate(async x=>{x.loading='eager';await x.decode()});
 assert.match(await dialog.textContent(),/你的官方 LINE，不只是一個聊天視窗/);assert.match(await dialog.textContent(),/NT\$1,000 起跳/);assert.match(await dialog.textContent(),/@153yhemn/);
 assert.equal(await dialog.locator('a[href="https://lin.ee/uOHsP7k"]').count(),2);assert.equal(await dialog.locator('a[href="https://www.aifeiler-design.com/works/catalog/line-official-account-design/"]').count(),1);assert.equal(await dialog.locator('a[href="https://s.shopee.tw/1qenaiTW3l"]').count(),1);
 await p.screenshot({path:dest+'/line-article-detail-'+size+'.png'});await dialog.evaluate(x=>x.scrollTop=x.scrollHeight);await p.screenshot({path:dest+'/line-article-cta-'+size+'.png'});
 await p.getByRole('button',{name:'關閉文章'}).click();await p.goto(url+'?category='+encodeURIComponent('服務資訊')+'&article=service-line-official-account-design-20261231',{waitUntil:'networkidle'});await p.getByRole('dialog').waitFor();await p.getByRole('button',{name:'關閉文章'}).click();assert.equal(await dialog.count(),0);
 await p.close();console.log('LINE service article',size,'PASS');
}
for(const [size,viewport] of Object.entries({small:{width:320,height:740},compact:{width:360,height:800},mobile:{width:390,height:844},large:{width:430,height:932},desktop:{width:1280,height:900}})){
 const p=await safePage(b,{viewport,deviceScaleFactor:1,hasTouch:size!=='desktop',isMobile:size!=='desktop',reducedMotion:'reduce'});
 const url='http://127.0.0.1:'+http.address().port+'/works/catalog/';
 const res=await p.goto(url,{waitUntil:'networkidle'});assert.equal(res.status(),200);
 const nav=p.locator('.site-bottom-nav');await nav.waitFor({state:'attached'});assert.equal(await nav.locator('a').count(),7);assert.equal(await nav.isVisible(),size!=='desktop');if(size!=='desktop'){
 for(const img of await nav.locator('img').all())await img.evaluate(async x=>{x.loading='eager';await x.decode()});
 const layout=await nav.locator('a').evaluateAll(links=>links.map(a=>{const img=a.querySelector('img'),inner=img.parentElement,r=a.getBoundingClientRect(),outer=inner.getBoundingClientRect(),css=getComputedStyle(img);return {href:a.getAttribute('href').replace(/\/$/,''),label:a.lastElementChild.textContent,fit:css.objectFit,overflow:getComputedStyle(inner).overflow,src:img.getAttribute('src'),nw:img.naturalWidth,nh:img.naturalHeight,x:r.x,w:r.width,h:r.height,iconx:outer.x,icony:outer.y+outer.height/2,iconw:inner.offsetWidth,iconh:inner.offsetHeight}}));
 assert.deepEqual(layout.map(x=>[x.href,x.label]),[['/story','品牌故事'],['/works','最新文章'],['/works/catalog','商品型錄'],['/website-collaboration','網站作品集'],['/forest-adventure','森林冒險'],['/soul-companion','心靈陪伴'],['/contact','聯絡我們']]);
 assert.equal(layout.every(x=>x.fit==='contain'&&x.nw>0&&x.nh>0&&x.w>0&&x.h>0),true);
 assert.match(layout[4].src,/\/forest-game\/assets\/joy\.webp$/);assert.equal(layout[4].nw,243);assert.equal(layout[4].nh,404);assert.equal(layout[4].overflow,'visible');
 assert.equal(layout.every(x=>Math.abs(x.icony-layout[0].icony)<3&&Math.abs(x.iconw-layout[0].iconw)<1&&Math.abs(x.iconh-layout[0].iconh)<1),true);
 assert.equal(layout.every((x,i)=>i===0||x.x>=layout[i-1].x+layout[i-1].w-1),true);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
 await nav.screenshot({path:dest+'/forest-nav-'+size+'.png'});}else{await p.getByRole('button',{name:'開啟選單'}).click();const menu=p.getByRole('navigation',{name:'主要選單'});await menu.getByRole('button',{name:/心靈探索館/}).click();await menu.getByRole('link',{name:/森林探索冒險/}).waitFor();await p.getByRole('button',{name:'關閉選單'}).click();}
 const social=p.locator('nav[aria-label="浮動快捷連結"]');await social.waitFor();assert.deepEqual(await social.locator('a').evaluateAll(a=>a.map(x=>x.title)),['官方 LINE','Facebook','Instagram','Dcard']);if(size==='mobile') await social.screenshot({path:dest+'/social-rail-mobile.png'});
 if(size==='mobile'){const forest=nav.locator('a[href="/forest-adventure/"]');await forest.click();await p.waitForURL(/\/forest-adventure\/?$/,{waitUntil:'domcontentloaded'});await p.locator('.forest-direct').waitFor();assert.match(p.url(),/\/forest-adventure\/?$/);await p.goto('http://127.0.0.1:'+http.address().port+'/works/?category=maintenance',{waitUntil:'networkidle'});await p.getByRole('heading',{name:'系統維護',exact:true}).waitFor();await p.getByRole('button',{name:'系統維護',exact:true}).waitFor();assert.ok(await p.getByRole('button',{name:/自由行規劃優化、物流示範網站/}).count()>0);assert.equal(await p.locator('footer [data-analytics-optout]').count(),0);await p.getByRole('button',{name:'開啟選單'}).click();await p.getByText('隱私與統計設定',{exact:true}).click();assert.equal(await p.locator('nav [data-analytics-optout]').isVisible(),true);await p.getByRole('button',{name:'關閉選單'}).click();assert.deepEqual(await p.locator('nav[aria-label="浮動快捷連結"] a').evaluateAll(a=>a.map(x=>x.title)),['官方 LINE','Facebook','Instagram','Dcard']);}
 await p.close();console.log('forest nav',size,'PASS');
}
// Owner-approved relocation: web-design detail heading and portfolio action share a row.
for(const [size,viewport] of Object.entries({small:{width:320,height:740},mobile:{width:390,height:844},desktop:{width:1280,height:900}})){
 const p=await safePage(b,{viewport,deviceScaleFactor:1,hasTouch:size!=='desktop',isMobile:size!=='desktop',reducedMotion:'reduce'});
 const base='http://127.0.0.1:'+http.address().port;
 const response=await p.goto(base+'/works/catalog/custom-web-design/',{waitUntil:'networkidle'});assert.equal(response.status(),200);
 const panel=p.getByRole('tabpanel'),row=panel.locator('[data-product-detail-heading]');
 const link=panel.getByRole('link',{name:'更多網站作品連結🔗',exact:true});
 await row.waitFor();assert.equal(await link.count(),1);assert.equal(await row.locator('a').count(),1);
 assert.equal(await link.getAttribute('href'),'https://www.aifeiler-design.com/website-collaboration/');
 assert.equal(await link.getAttribute('target'),'_blank');
 const boxes=await row.evaluate(x=>{const h=x.querySelector('h2'),a=x.querySelector('a'),r=x.getBoundingClientRect(),hr=h.getBoundingClientRect(),ar=a.getBoundingClientRect();return {row:r.toJSON(),heading:hr.toJSON(),link:ar.toJSON(),wrap:getComputedStyle(a).whiteSpace,linkScroll:a.scrollWidth,linkWidth:a.clientWidth,docWidth:document.documentElement.scrollWidth,viewport:innerWidth}});
 assert.ok(boxes.link.x>=boxes.heading.right-1&&boxes.link.right<=boxes.row.right+1,size+' overlapping or clipped CTA');
 assert.ok(Math.abs((boxes.heading.y+boxes.heading.height/2)-(boxes.link.y+boxes.link.height/2))<=2,size+' heading/action not same row');
 assert.equal(boxes.wrap,'nowrap');assert.ok(boxes.linkScroll<=boxes.linkWidth+1);assert.ok(boxes.link.height>=44);assert.ok(boxes.docWidth<=boxes.viewport+1);
 assert.equal(await panel.locator('img').count(),6);assert.equal(await panel.getByRole('link',{name:/商品範本連結/}).count(),6);
 await panel.locator('img').first().evaluate(im=>{im.loading='eager';return im.decode()});await row.evaluate(x=>x.scrollIntoView({block:'center'}));
 await link.click({trial:true});await row.screenshot({path:dest+'/webdesign-detail-link-'+size+'.png'});
 await p.getByRole('tab',{name:'交付資訊'}).click();assert.equal(await link.count(),0);
 await p.getByRole('tab',{name:'商品資訊'}).click();assert.equal(await link.count(),1);
 await p.goto(base+'/works/catalog/line-official-account-design/',{waitUntil:'networkidle'});await p.getByRole('heading',{name:'商品詳情',exact:true}).waitFor();assert.equal(await p.getByRole('link',{name:'更多網站作品連結🔗',exact:true}).count(),0);
 await p.close();console.log('Web design details heading portfolio link',size,'PASS');
}
// Four service products: all originally published options, prices and CTA links remain.
const servicePlans=[
 {slug:'custom-web-design',price:'NT$6,500 起跳',shopee:'https://s.shopee.tw/5VY5ivbMpd',photos:6,options:[['一頁式網站','NT$6,500 起跳'],['品牌形象官網','NT$12,000 起跳'],['作品集網站','NT$15,000 起跳'],['商品型錄網站','NT$20,000 起跳'],['內容管理後台網站','NT$25,000 起跳'],['預約服務網站','NT$30,000 起跳'],['客製化網站','NT$10,000 起跳']]},
 {slug:'line-official-account-design',price:'NT$1,000 起跳',shopee:'https://s.shopee.tw/1qenaiTW3l',photos:9,options:[['圖文選單 1～3 格','NT$1,200 起跳'],['圖文選單 4～6 格','NT$1,800 起跳'],['自動回覆＋關鍵字回覆設定','NT$1,500 起跳'],['官方帳號基礎建置','NT$2,500 起跳'],['圖文選單＋按鈕連結設定','NT$2,990 起跳'],['官方帳號整合設計方案','NT$4,800 起跳'],['客製化服務','NT$1,000 起跳']]},
 {slug:'custom-record-card',price:'NT$500 起跳',shopee:'https://s.shopee.tw/5qAwM2flmV',photos:9,options:[['通用施作表格','NT$500 起跳'],['既有款式文字／配色客製','NT$800 起跳'],['標準 A4 雙面客製設計','NT$1,200 起跳'],['全新品牌專屬版型','NT$1,800 起跳'],['客製化印刷／設計','NT$2,000 起跳']]},
 {slug:'social-content-design',price:'NT$700 起跳',shopee:'https://s.shopee.tw/50bpQQpxno',photos:9,options:[['單組（1圖＋1文案）','NT$700 起跳'],['雙組（2圖＋2文案）','NT$1,300 起跳'],['三組（3圖＋3文案）','NT$1,800 起跳'],['五組（5圖＋5文案）','NT$2,900 起跳'],['客製化長期合作','NT$2,000 起跳'],['客製化短期合作','NT$2,000 起跳']]}
];
for(const [size,viewport] of Object.entries({small:{width:320,height:740},mobile:{width:390,height:844},desktop:{width:1280,height:900}})){
 for(const service of servicePlans){
 const p=await safePage(b,{viewport,deviceScaleFactor:1,hasTouch:size!=='desktop',isMobile:size!=='desktop',reducedMotion:'reduce'});
 const url='http://127.0.0.1:'+http.address().port+'/works/catalog/'+service.slug+'/';
 const response=await p.goto(url,{waitUntil:'networkidle'});assert.equal(response.status(),200);
 const group=p.getByRole('group',{name:'服務方案選項'}),price=p.locator('[data-product-price]'),summary=p.locator('[data-selected-plan]');
 await group.waitFor();assert.equal(await group.locator('button').count(),service.options.length);assert.equal(await group.locator('img').count(),0);
 assert.deepEqual(await group.locator('button').evaluateAll(a=>a.map(e=>e.textContent.trim())),service.options.map(x=>x[0]));assert.equal(await group.locator('[data-plan-price]').count(),0);
 assert.equal(await price.textContent(),service.price);assert.equal(await group.locator('button[aria-pressed=true]').count(),0);
 assert.equal(await p.getByRole('tabpanel').locator('img').count(),service.photos);
 assert.equal(await p.getByRole('link',{name:'官方 LINE 諮詢與報價 @153yhemn'}).getAttribute('href'),'https://lin.ee/uOHsP7k');
 assert.equal(await p.getByRole('link',{name:'前往蝦皮',exact:true}).getAttribute('href'),service.shopee);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
 for(const i of service.options.keys()){
  const btn=group.locator('button').nth(i);await btn.click();
  assert.equal(await btn.getAttribute('aria-pressed'),'true');assert.equal(await group.locator('button[aria-pressed=true]').count(),1);
  assert.equal(await price.textContent(),service.options[i][1]);assert.equal(await summary.textContent(),'已選擇：'+service.options[i].join('｜'));
  await p.waitForFunction(x=>getComputedStyle(x).borderColor==='rgb(169, 124, 48)' && getComputedStyle(x).boxShadow!=='none',await btn.elementHandle());
  const box=await btn.evaluate(x=>({w:x.clientWidth,scroll:x.scrollWidth,h:x.offsetHeight,border:getComputedStyle(x).borderColor,shadow:getComputedStyle(x).boxShadow}));
  assert.ok(box.h>=44&&box.scroll<=box.w+1);assert.equal(box.border,'rgb(169, 124, 48)');assert.notEqual(box.shadow,'none');
 }
 const fits=await group.locator('button').evaluateAll(buttons=>buttons.every(x=>x.scrollWidth<=x.clientWidth+1&&x.querySelector('[data-plan-label]').scrollWidth<=x.querySelector('[data-plan-label]').clientWidth+1));
 assert.equal(fits,true,service.slug+' '+size+' clip');
 if(size==='mobile'||size==='desktop'){await group.locator('..').screenshot({path:dest+'/service-options-'+service.slug+'-'+size+'.png'});}
 await p.getByRole('tab',{name:'交付資訊'}).click();await p.getByRole('tab',{name:'商品資訊'}).click();assert.equal(await group.locator('button[aria-pressed=true]').count(),1);assert.equal(await price.textContent(),service.options.at(-1)[1]);
 await p.close();console.log('Service options',service.slug,size,'PASS');
 }
}
{
 const p=await safePage(b,{viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 await p.goto('http://127.0.0.1:'+http.address().port+'/works/catalog/key-leather/',{waitUntil:'networkidle'});
 assert.equal(await p.locator('[data-service-plan-options]').count(),0);
 const variant=p.getByRole('button',{name:'圓形亞加力鑰匙圈',exact:true});await variant.waitFor();await variant.click();
 assert.equal(await variant.getAttribute('aria-pressed'),'true');assert.equal(await p.locator('[data-product-price]').textContent(),'NT$308');await p.close();
 console.log('Physical keyring variant remains functional PASS');
}
// Owner-approved menu: retire the standalone video page while keeping
// the existing article categories and portfolio position relative to other items.
for(const [size,viewport] of Object.entries({mobile:{width:390,height:844},desktop:{width:1280,height:900}})){
 const p=await safePage(b,{viewport,deviceScaleFactor:1,isMobile:size==='mobile',hasTouch:size==='mobile',reducedMotion:'reduce'});
 const base='http://127.0.0.1:'+http.address().port;
 await p.goto(base+'/story/',{waitUntil:'networkidle'});await p.getByRole('button',{name:'開啟選單'}).click();
 const nav=p.getByRole('navigation',{name:'主要選單'});await nav.waitFor();
 const video=nav.locator('a[href="/videos/"],a[href="/videos"]'),portfolio=nav.locator('a[href="/website-collaboration/"],a[href="/website-collaboration"]');
 assert.equal(await video.count(),0);assert.equal(await nav.getByRole('link',{name:'影音作品',exact:true}).count(),0);assert.equal(await portfolio.evaluate(a=>[...a.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim()),'網站作品');
 assert.equal(await portfolio.count(),1);assert.equal((await portfolio.getAttribute('href')).replace(/\/$/,''),'/website-collaboration');
 assert.ok((await portfolio.evaluate(a=>a.previousElementSibling?.textContent || '')).includes('商品服務與工具介紹'));
 await nav.getByRole('button',{name:/商品服務與工具介紹/}).click();
 assert.deepEqual(await p.locator('#menu-group-services a').evaluateAll(links=>links.map(a=>a.getAttribute('href').replace(/\/$/,''))),['/ask']);
 assert.equal(await nav.locator('a[href*="/pricing"]').count(),0);
 assert.equal(await nav.locator('a[href*="/line-guide"]').count(),0);
 assert.equal(await nav.locator('a[href*="/accounting"]').count(),0);
 await nav.getByRole('button',{name:/合作與聯絡/}).click();
 assert.equal(await p.locator('#menu-group-contact a[href*="website-collaboration"]').count(),0);
 assert.deepEqual(await p.locator('#menu-group-contact a').evaluateAll(links=>links.map(a=>a.getAttribute('href').replace(/\/$/,''))),['/contact']);
 assert.equal(await nav.locator('a[href*="#collaboration"]').count(),0);
 if(size==='mobile')await p.screenshot({path:dest+'/header-menu-website-works-mobile.png'});
 await portfolio.click();await p.waitForURL(/\/website-collaboration\/?$/);await p.getByRole('heading',{name:'網站作品集',exact:true}).waitFor();
 // Old accounting page is deliberately retained as a direct URL.
 assert.equal((await p.goto(base+'/accounting/',{waitUntil:'domcontentloaded'})).status(),200);
 await p.locator('main h1').first().waitFor();
 // The retired route remains a safe redirect; video and MV articles are retained.
 await p.goto(base+'/videos/',{waitUntil:'domcontentloaded'});await p.waitForURL(url=>url.pathname.replace(/\/$/,'')==='/works'&&url.searchParams.get('category')==='最新短片');
 await p.getByRole('button',{name:'最新短片',exact:true}).waitFor();
 const categories=['全部文章','最新活動','最新語錄','最新短片','最新MV','工具小幫手','服務資訊','系統維護'];
 for(const name of categories)await p.getByRole('button',{name,exact:true}).waitFor();
 await p.getByRole('button',{name:'最新MV',exact:true}).click();await p.waitForURL(url=>url.searchParams.get('category')==='最新MV');
 assert.equal(await p.getByRole('heading',{name:'影音創作',exact:true}).count(),0);
 await p.goto(base+'/line-guide/',{waitUntil:'domcontentloaded'});await p.waitForURL(url=>url.pathname.replace(/\/$/,'')==='/contact');
 await p.getByRole('link',{name:/透過官方 LINE 聯絡/}).waitFor();
 const lineContact=p.getByRole('link',{name:/透過官方 LINE 聯絡/});
 assert.equal(await lineContact.getAttribute('href'),'https://line.me/R/ti/p/@153yhemn');
 const floatingLine=p.locator('nav[aria-label="浮動快捷連結"] a[title="官方 LINE"]');
 assert.equal(await floatingLine.getAttribute('href'),'https://line.me/R/ti/p/@153yhemn');
 assert.equal(await p.getByRole('heading',{name:'如何使用官方 LINE',exact:true}).count(),0);
 await p.goto(base+'/shop/',{waitUntil:'domcontentloaded'});await p.waitForURL(url=>url.pathname.replace(/\/$/,'')==='/soul-companion'&&url.searchParams.get('tab')==='quote');await p.getByRole('tab',{name:'每日一句'}).waitFor();assert.equal(await p.locator('#peripheral-shop').count(),0);assert.equal(await p.locator('#collaboration').count(),0);assert.equal(await p.getByRole('heading',{name:'洽談合作',exact:true}).count(),0);await p.goto(base+'/works/catalog/',{waitUntil:'domcontentloaded'});await p.locator('a[href="/works/catalog/custom-web-design/"]').first().waitFor();await p.locator('.site-bottom-nav a[href="/works/catalog/"]').waitFor({state:'attached'});assert.equal(await p.locator('.site-bottom-nav').isVisible(),size!=='desktop');
 await p.goto(base+'/pricing/',{waitUntil:'domcontentloaded'});await p.waitForURL(url=>url.pathname.replace(/\/$/,'')==='/works/catalog');
 await p.locator('a[href="/works/catalog/custom-web-design/"]').first().waitFor();assert.ok(await p.locator('a[href="/works/catalog/line-official-account-design/"]').count());
 assert.equal(await p.getByRole('heading',{name:/一站服務報價/}).count(),0);
 await p.close();console.log('Retired video, LINE guide, pricing and independent collaboration promo; articles, official LINE, soul companion, catalog and portfolio retained',size,'PASS');
}
// Badge age uses real generated commit timestamps; simulate only the browser's clock.
const recent=JSON.parse(await fs.readFile(path.resolve('lib/data/recentContent.json'),'utf8'));
const productStart=recent.products['line-official-account-design'];
const articleStart=recent.articles['service-line-official-account-design-20261231'];
const pageStart=recent.pages['/works/catalog'];
assert.ok(productStart>0&&articleStart>0&&pageStart>0);
const day=24*60*60*1000,minute=60*1000;
const badgeCases=[
 {path:'/works/catalog/',start:productStart,locator:'a[href="/works/catalog/line-official-account-design/"] .new-badge',old:'a[href="/works/catalog/pencil/"] .new-badge'},
 {path:'/works/catalog/',start:pageStart,locator:'nav[aria-label="主要導覽"] a[href="/works/catalog/"] .new-badge'},
 {path:'/works/?category='+encodeURIComponent('服務資訊')+'&article=service-line-official-account-design-20261231',start:articleStart,locator:'[data-article-dialog] .new-badge'}
];
for(const [i,badgeCase] of badgeCases.entries()){
 const p=await safePage(b,{viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 await p.clock.install({time:new Date(badgeCase.start+day-minute)});
 await p.goto('http://127.0.0.1:'+http.address().port+badgeCase.path,{waitUntil:'domcontentloaded'});
 const badge=p.locator(badgeCase.locator);await badge.waitFor();
 if(badgeCase.old)assert.equal(await p.locator(badgeCase.old).count(),0);
 await p.clock.fastForward(minute);await badge.waitFor({state:'detached'});
 await p.reload({waitUntil:'domcontentloaded'});await p.locator('h1').first().waitFor();
 assert.equal(await badge.count(),0);await p.close();console.log('24h New badge boundary',i,'PASS');
}
// User-approved social quote sync: one article, original image and sources.
{
 const p=await safePage(b,{viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 const start=Date.parse('2026-12-31T23:06:26+08:00');
 await p.clock.install({time:new Date(start+24*60*60*1000-60000)});
 const base='http://127.0.0.1:'+http.address().port;
 await p.goto(base+'/works/',{waitUntil:'networkidle'});
 const card=p.locator('[data-article-id="quote-new-year-bloom-20261231"]');
 await card.waitFor();assert.equal(await p.locator('[data-article-id]').first().getAttribute('data-article-id'),'quote-new-year-bloom-20261231');
 await card.locator('img').evaluate(im=>im.decode());assert.equal(await card.locator('img').evaluate(im=>im.naturalWidth),720);
 await card.screenshot({path:dest+'/new-year-quote-card-mobile.png'});
 await card.click();
 const dialog=p.locator('[data-article-dialog="quote-new-year-bloom-20261231"]');await dialog.waitFor();
 assert.match(await dialog.innerText(),/不問花期/);assert.match(await dialog.innerText(),/23:06:26/);
 assert.equal(await dialog.locator('a[href="https://www.facebook.com/1070211872788119/posts/1074278562381450"]').count(),1);
 assert.equal(await dialog.locator('a[href="https://www.instagram.com/p/Dhngg7fsZ74/"]').count(),1);
 await dialog.locator('img').evaluate(im=>im.decode());assert.equal(await dialog.locator('img').evaluate(im=>im.naturalWidth),720);
 await dialog.screenshot({path:dest+'/new-year-quote-detail-mobile.png'});
 const badge=dialog.locator('.new-badge');await badge.waitFor();await p.clock.fastForward(60000);await badge.waitFor({state:'detached'});
 await p.goto(base+'/works/?article=quote-new-year-bloom-20261231',{waitUntil:'networkidle'});await dialog.waitFor();assert.equal(await badge.count(),0);await p.close();
 console.log('New year quote category, source links, original image, publication time and 24h expiry PASS');
}

/* Independent free-travel planner: mobile consistency, actual public schedule data, and editable itinerary. */
{
 const base='http://127.0.0.1:'+http.address().port;
 const packed=JSON.parse(await fs.readFile(path.join(root,'travel-planner','data','schedule-tpe.json'),'utf8'));
 const rows=JSON.parse(require('node:zlib').gunzipSync(Buffer.from(packed.data,'base64')).toString());
 const route=rows.find(r=>r[2]==='TPE'&&r[3]==='KIX'&&r[8].includes('1'));
 assert.ok(route,'TPE data has a valid Osaka record');
 let sample=new Date(route[6]+'T12:00:00Z');while(sample.getUTCDay()!==1)sample.setUTCDate(sample.getUTCDate()+1);const sampleDate=sample.toISOString().slice(0,10);
 assert.ok(sampleDate<=route[7],'sample date within schedule');
 for(const size of [{width:320,height:780},{width:390,height:844},{width:1280,height:900}]){
  const mobile=size.width<711;
  const p=await safePage(b,{viewport:size,deviceScaleFactor:1,hasTouch:mobile,isMobile:mobile,reducedMotion:'reduce',acceptDownloads:true});
  const failures=[];p.on('pageerror',e=>failures.push(e.message));
  await p.clock.install({time:new Date(sampleDate+'T02:00:00Z')});
  await p.goto(base+'/travel-planner/#home',{waitUntil:'networkidle'});
  await p.locator('#fxPanel').waitFor({state:'visible'});
  assert.equal(await p.locator('#home > .search-strip + #fxPanel + .section #homeCards').count(),1,'homepage currency section order '+size.width);
  assert.equal(await p.locator('#home > .hero + .search-strip #homeStart').count(),1,'hero planning CTA before currency panel '+size.width);
  assert.equal(await p.evaluate(()=>{const cta=document.querySelector('#homeStart').getBoundingClientRect(),fx=document.querySelector('#fxPanel').getBoundingClientRect(),dest=document.querySelector('#homeCards').closest('.section').getBoundingClientRect();return cta.bottom<=fx.top+1&&fx.bottom<=dest.top+1}),true,'homepage currency visual order '+size.width);
  assert.equal(await p.locator('#fxPanel').evaluate(el=>el.open),false,'currency collapsed initially '+size.width);
  assert.equal(await p.locator('#fxToggle').getAttribute('aria-expanded'),'false');
  assert.equal(await p.locator('#fxBody').isVisible(),false);
  assert.equal(await p.locator('#fxTitle').isVisible(),true);
  assert.equal(await p.locator('#fxLastUpdate').isVisible(),true);
  await p.waitForFunction(()=>document.getElementById('fxLastUpdate').textContent.includes('最後檢查'));
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'collapsed fx overflow '+size.width);
  if(size.width===390||size.width===1280)await p.locator('#fxPanel').screenshot({path:dest+'/travel-fx-collapsed-'+size.width+'.png'});
  await p.locator('#fxToggle').click();
  await p.waitForFunction(()=>document.getElementById('fxToggle').getAttribute('aria-expanded')==='true');
  await p.locator('#fxCompare [data-fx-bank="land"]').waitFor();
  await p.locator('#fxAmount').fill('12345');
  await p.locator('#fxToggle').press('Enter');
  await p.waitForFunction(()=>document.getElementById('fxToggle').getAttribute('aria-expanded')==='false');
  assert.equal(await p.locator('#fxBody').isVisible(),false);
  await p.locator('#fxToggle').press('Space');
  await p.waitForFunction(()=>document.getElementById('fxToggle').getAttribute('aria-expanded')==='true');
  assert.equal(await p.locator('#fxAmount').inputValue(),'12345','currency input survives disclosure '+size.width);
  await p.locator('#fxAmount').fill('10000');
  assert.equal(await p.locator('#fxCompare .fx-bank-row').count(),6);
  await p.waitForFunction(()=>document.querySelectorAll('#fxBank option').length===35);
  for(const id of ['hwa','entie','feib']){await p.locator('#fxBank').selectOption(id);assert.notEqual(await p.locator('#fxResult strong').innerText(),'—');assert.match(await p.locator('#fxCompare [data-fx-bank="'+id+'"]').innerText(),/官方/);}
  for(const id of ['009','011','808','812']){await p.locator('#fxBank').selectOption('dir-'+id);assert.equal(await p.locator('#fxResult strong').innerText(),'—');assert.match(await p.locator('#fxResult').innerText(),/未接入/);assert.match(await p.locator('#fxBankLink').getAttribute('href'),/^https:\/\//);}
  await p.locator('#fxRefresh').click();await p.waitForFunction(()=>!document.querySelector('#fxRefresh').disabled);assert.equal(await p.locator('#fxBank').inputValue(),'dir-812');assert.equal(await p.locator('#fxResult strong').innerText(),'—');
  await p.locator('.fx-others summary').click();await p.locator('#fxBankDirectory input').fill('彰化');assert.equal(await p.locator('#fxBankDirectory .fx-dir-card').count(),1);assert.match(await p.locator('#fxBankDirectory .fx-dir-card').innerText(),/彰化/);await p.locator('#fxBankDirectory input').fill('');assert.equal(await p.locator('#fxBankDirectory .fx-dir-card').count(),29);await p.locator('.fx-others summary').click();await p.locator('#fxBank').selectOption('land');
  assert.match(await p.locator('#fxLastUpdate').innerText(),/最後檢查/);
  assert.equal(await p.locator('#fxBank').inputValue(),'land');
  assert.equal(await p.locator('#fxResult strong').innerText(),'48,077 JPY');
  await p.locator('#fxSwap').click();assert.equal(await p.locator('#fxResult strong').innerText(),'1,963 TWD');
  await p.locator('#fxSwap').click();await p.locator('#fxBank').selectOption('bot');
  assert.match(await p.locator('#fxCompare [data-fx-bank="bot"]').innerText(),/自動取值暫停/);
  await p.locator('#fxBank').selectOption('land');await p.locator('#fxTo').selectOption('KRW');assert.equal(await p.locator('#fxResult strong').innerText(),'—');
  await p.locator('#fxTo').selectOption('JPY');await p.locator('#fxFrom').selectOption('USD');await p.locator('#fxMode').selectOption('spot');assert.match(await p.locator('#fxFormula').innerText(),/交叉試算/);
  assert.notEqual(await p.locator('#fxResult strong').innerText(),'—');
  await p.locator('#fxFrom').selectOption('JPY');assert.equal(await p.locator('#fxResult strong').innerText(),'—');
  await p.locator('#fxFrom').selectOption('TWD');await p.locator('#fxMode').selectOption('cash');
  if(size.width===390||size.width===1280)await p.locator('#fxPanel').screenshot({path:dest+'/travel-fx-'+size.width+'.png'});
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'fx overflow '+size.width);


  assert.equal(await p.locator('.campaign-card img').count(),4);
  await p.locator('.campaign-card img').evaluateAll(async imgs=>Promise.all(imgs.map(im=>im.decode())));
  for(const view of ['home','explore','lodging','planner','saved','flights']){
   await p.goto(base+'/travel-planner/#'+view);await p.locator('#'+view).waitFor({state:'visible'});
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'planner '+view+' '+size.width+' overflow');
  }
  await p.goto(base+'/travel-planner/#explore');
  await p.locator('#durationFilter').selectOption('short');assert.match(await p.locator('#resultCount').innerText(),/個旅行提案/);assert.equal(await p.locator('#destinationCards [data-plan="kyoto"]').count(),0);await p.locator('#durationFilter').selectOption('');const singaporeImg=p.locator('#destinationCards [data-plan="singapore"]').locator('xpath=ancestor::article').locator('img');assert.match(await singaporeImg.getAttribute('src'),/media\/v5-singapore\.png$/);await singaporeImg.evaluate(im=>{im.loading='eager'});await singaporeImg.scrollIntoViewIfNeeded();await p.waitForFunction(()=>{const button=document.querySelector('#destinationCards [data-plan="singapore"]');const im=button?.closest('article')?.querySelector('img');return im?.complete&&im.naturalWidth>0});await singaporeImg.evaluate(im=>im.decode());
  await p.locator('#destinationCards [data-plan="iceland-paris"]').click();await p.locator('#suggestedTripDialog').waitFor();assert.equal(await p.locator('#detailDest').inputValue(),'KEF');assert.equal(await p.locator('#detailReturnOrigin').inputValue(),'CDG');assert.match(await p.locator('.multi-note').innerText(),/KEF.*CDG/);await p.locator('#detailDate').fill(sampleDate);await p.locator('#detailFlightForm button[type=submit]').click();await p.locator('#detailSchedule h3').first().waitFor();assert.match(await p.locator('#detailSchedule').innerText(),/KEF → CDG/);assert.match(await p.locator('#detailSchedule').innerText(),/CDG → TPE/);await p.locator('#suggestedTripDialog [data-close]').click();await p.locator('#destSearch').fill('京都');
  await p.locator('#destinationCards [data-plan="kyoto"]').click();
  await p.locator('#suggestedTripDialog').waitFor({state:'visible'});
  assert.equal(await p.locator('#suggestedTripBody .route-detail>div').count(),7);
  assert.equal(await p.locator('#suggestedTripDialog [data-close]').innerText(),'返回');
  assert.equal(await p.locator('#applySuggestedTrip').innerText(),'修改行程');
  const full=await p.locator('#suggestedTripDialog').boundingBox();assert.ok(full.width>=size.width-2&&full.height>=size.height-2,'complete full-screen itinerary');
  assert.equal(await p.locator('#suggestedTripBody .route-detail>div p').count(),7);
  const freeDay=p.locator('#suggestedTripBody .route-detail>div').filter({hasText:'大阪自由探索'});assert.equal(await freeDay.locator('a').count(),0);
  const returnDay=p.locator('#suggestedTripBody .route-detail>div').filter({hasText:'返程'});assert.equal(await returnDay.locator('a').count(),0);
  const realPlace=p.locator('#suggestedTripBody .route-detail>div').filter({hasText:'嵐山'});assert.equal(await realPlace.locator('a').count(),1);
  assert.match(await p.locator('#suggestedTripBody').innerText(),/建議旅行日期與費用/);
  await p.locator('#detailDate').fill(sampleDate);
  await p.locator('#detailBudget').fill('30000');
  await p.locator('#detailFare').fill('8000');
  await p.locator('#detailPassengers').fill('2');
  assert.match(await p.locator('#detailFareTotal').innerText(),/16,000/);
  await p.locator('#detailFare').fill('');
  await p.locator('#detailFlightForm button[type=submit]').click();
  await p.locator('#detailSchedule [data-booking]').first().waitFor();
  await p.locator('#detailSchedule [data-booking]').first().click();
  await p.locator('#bookingDialog').waitFor({state:'visible'});
  assert.match(await p.locator('#bookingLink').getAttribute('href'),/^https:\/\//);
  await p.locator('#bookingDialog [data-close]').click();
  assert.notEqual(await p.locator('#detailChosen').innerText(),'尚未選擇');
  if(size.width===390||size.width===1280)await p.screenshot({path:dest+'/travel-planner-detail-'+size.width+'.png'});
  const [templateDownload]=await Promise.all([p.waitForEvent('download'),p.locator('#detailDownload').click()]);
  const templateCSV=await fs.readFile(await templateDownload.path(),'utf8');
  assert.match(templateCSV,/嵐山/);
  await p.locator('#applySuggestedTrip').click();
  await p.locator('#planner').waitFor({state:'visible'});
  assert.equal(await p.locator('#dayNav button').count(),7);
  assert.equal(await p.locator('#planDate').inputValue(),sampleDate);
  assert.match(await p.locator('#budgetTarget').innerText(),/30,000/);
  assert.match(await p.locator('#dayItems').innerText(),/選定班表/);assert.equal(await p.locator('#budgetTotal').innerText(),'未估');assert.match(await p.locator('#budgetPending').innerText(),/尚未估價/);
  const boxes=await p.locator('#dayNav button').evaluateAll(els=>els.map(x=>x.getBoundingClientRect().width));
  assert.ok(Math.max(...boxes)-Math.min(...boxes)<2,'uniform day card widths');
  await p.locator('#dayNav [data-day="1"]').click();
  await p.locator('.timeline-card [data-edit]').first().click();
  await p.locator('#editTitle').fill('伏見稻荷大社');
  await p.locator('#editCost').fill('500');
  await p.locator('#activityForm button[type=submit]').click();
  assert.match(await p.locator('#budgetTotal').innerText(),/500/);
  assert.match(await p.locator('#dayItems').innerText(),/伏見稻荷大社/);
  await p.locator('#saveTrip').click();
  await p.locator('#savedPreviewDialog').waitFor({state:'visible'});
  assert.equal(await p.locator('.saved-preview-day').count(),7);
  assert.match(await p.locator('#savedPreviewBody').innerText(),/伏見稻荷大社/);
  assert.match(await p.locator('#savedPreviewBody').innerText(),/NT\$ 500/);
  if(size.width===390||size.width===1280)await p.screenshot({path:dest+'/travel-planner-saved-preview-'+size.width+'.png'});
  await p.locator('#resumeEditTrip').click();
  assert.equal(await p.locator('#savedPreviewDialog').isVisible(),false);
  assert.equal(await p.locator('#planner').isVisible(),true);
  if(size.width===390||size.width===1280)await p.screenshot({path:dest+'/travel-planner-itinerary-'+size.width+'.png',fullPage:true});
  const [download]=await Promise.all([p.waitForEvent('download'),p.locator('#download').click()]);
  const csv=await fs.readFile(await download.path(),'utf8');assert.match(csv,/伏見稻荷大社/);assert.match(csv,/未估/);
  await p.goto(base+'/travel-planner/#saved');await p.locator('#savedCards [data-preview]').first().click();await p.locator('#savedPreviewDialog').waitFor();assert.match(await p.locator('#savedPreviewBody').innerText(),/伏見稻荷大社/);await p.locator('#savedPreviewDialog [data-close]').click();await p.locator('#checklist input').first().check();assert.match(await p.locator('#checkProgress').innerText(),/1 \/ 8/);const [savedExport]=await Promise.all([p.waitForEvent('download'),p.locator('#savedCards [data-export]').first().click()]);assert.match(await fs.readFile(await savedExport.path(),'utf8'),/伏見稻荷大社/);
  await p.goto(base+'/travel-planner/#lodging');
  await p.locator('#stayCustom').fill('清水寺');
  await p.locator('#findStay').click();assert.match(await p.locator('#stayCards').innerText(),/祇園・東山/);
  assert.match(await p.locator('#nearMap').getAttribute('href'),/google\.com\/maps\/search/);
  assert.equal(await p.locator('#stayInlineMap').isVisible(),true,'inline official map visible');
  assert.match(await p.locator('#stayInlineMap').getAttribute('src'),/^https:\/\/www\.google\.com\/maps\/embed\?pb=/);
  assert.match(await p.locator('#stayMapAvailable').innerText(),/祇園/);
  await p.locator('#nearMap').click();
  await p.locator('#stayMapDialog').waitFor({state:'visible'});
  assert.match(await p.locator('#stayMapFrame').getAttribute('src'),/^https:\/\/www\.google\.com\/maps\/embed\?pb=/);
  assert.match(await p.locator('#stayEmbeddedRegion').innerText(),/祇園/);
  await p.locator('#stayMapDialog [data-close]').click();
  assert.equal(await p.locator('#stayMapDialog').isVisible(),false);
  await p.locator('#stayDest').selectOption('iceland-paris');
  assert.match(await p.locator('#stayInlineMap').getAttribute('src'),/Reykjavik/);
  await p.locator('#stayInlineRegions').selectOption('paris');
  assert.match(await p.locator('#stayInlineMap').getAttribute('src'),/Paris/);
  assert.match(await p.locator('#stayInlineExact').getAttribute('href'),/google\.com\/maps\/search/);
  await p.locator('#stayDest').selectOption('kyoto');
  await p.locator('#stayCustom').fill('清水寺');await p.locator('#findStay').click();
  if(size.width===390||size.width===1280)await p.screenshot({path:dest+'/travel-planner-lodging-'+size.width+'.png',fullPage:true});
  await p.locator('#stayCards [data-stay]').first().click();await p.locator('#planner').waitFor({state:'visible'});assert.match(await p.locator('#dayItems').innerText(),/住宿待確認/);
  await p.goto(base+'/travel-planner/#flights');
  await p.locator('#flightDataStatus p').first().waitFor();assert.match(await p.locator('#flightDataStatus').innerText(),/有效期間/);assert.match(await p.locator('#flightDataStatus').innerText(),/最後擷取/);
  await p.locator('#flightType').selectOption('單程');await p.locator('#flightDest').selectOption('KIX');await p.locator('#depart').fill(sampleDate);
  await p.locator('#flightForm button[type=submit]').click();
  await p.locator('#scheduleResults [data-booking]').first().waitFor();
  await p.locator('#scheduleResults [data-booking]').first().click();await p.locator('#bookingDialog').waitFor({state:'visible'});
  assert.match(await p.locator('#bookingLink').getAttribute('href'),/^https:\/\//);
  await p.locator('#bookingDialog [data-close]').click();
  if(size.width===390||size.width===1280)await p.screenshot({path:dest+'/travel-planner-flights-'+size.width+'.png',fullPage:true});
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'schedule results overflow '+size.width);assert.deepEqual(failures,[]);
  await p.close();console.log('Free-travel planner layout, editable route, CSV, lodging, flight details',size.width,'PASS');
 }
}
/* Exercise production hostname data fallback with deterministic network failure. */
{
 const base='http://127.0.0.1:'+http.address().port;
 const p=await safePage(b,{viewport:{width:390,height:844},acceptDownloads:true});
 const fxUrl='https://raw.githubusercontent.com/kitty840219-web/aifeiler-official/travel-rate-data/public/travel-planner/data/fx-rates.json';
 await p.route('https://www.aifeiler-design.com/**',async route=>{const u=new URL(route.request().url());const response=await p.request.get(base+u.pathname+u.search);await route.fulfill({response})});
 let attempts=0;await p.route(fxUrl,async route=>{attempts++;await route.abort()});
 await p.goto('https://www.aifeiler-design.com/travel-planner/#home');
 assert.equal(await p.locator('#fxPanel').evaluate(el=>el.open),false);
 await p.locator('#fxToggle').click();
 await p.locator('#fxCompare [data-fx-bank="land"]').waitFor();
 await p.waitForFunction(()=>!document.getElementById('fxRefresh').disabled);
 assert.ok(attempts>0,'public raw snapshot lookup attempted');
 assert.match(await p.locator('#fxLastUpdate').innerText(),/站內備份/);
 assert.equal(await p.locator('#fxCompare .fx-bank-row').count(),6);
 assert.equal(await p.locator('#fxResult strong').innerText(),'48,077 JPY');
 await p.unroute(fxUrl);
 const seed=await fs.readFile(path.join(root,'travel-planner','data','fx-rates.json'),'utf8');
 const legacy=JSON.parse(seed);
 legacy.banks=legacy.banks.filter(b=>['bot','land','tbb'].includes(b.id));
 legacy.checkedAt=new Date(Date.parse(legacy.checkedAt)+3600000).toISOString();
 await p.route(fxUrl,route=>route.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify(legacy)}));
 await p.locator('#fxRefresh').click();await p.waitForFunction(()=>!document.getElementById('fxRefresh').disabled);
 assert.equal(await p.locator('#fxCompare .fx-bank-row').count(),6,'old three-bank remote must not replace six-bank bundle');
 assert.match(await p.locator('#fxLastUpdate').innerText(),/站內備份/);
 await p.unroute(fxUrl);
 await p.route(fxUrl,route=>route.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:seed}));
 await p.locator('#fxRefresh').click();await p.waitForFunction(()=>!document.getElementById('fxRefresh').disabled);
 assert.doesNotMatch(await p.locator('#fxLastUpdate').innerText(),/站內備份/);
 await p.close();console.log('FX public snapshot and local fallback behaviour PASS');
}
for(const width of [390,1280]) {
 const p=await safePage(b,{viewport:{width,height:900},acceptDownloads:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const base='http://127.0.0.1:'+http.address().port+'/demo/web-design/freight/';
 await p.goto(base);await p.locator('#front').waitFor();await p.locator('.approved-banner img').evaluate(im=>im.decode());assert.ok(await p.locator('.approved-banner img').evaluate(im=>im.naturalWidth>0));assert.match(await p.locator('#notice').innerText(),/作品集示範/);
 await p.locator('#trackInput').fill('AF-SEA-0001');await p.locator('#trackForm button').click();assert.match(await p.locator('#trackResult').innerText(),/洛杉磯/);
 await p.goto(base+'#dashboard');await p.locator('#workContent h1').waitFor();assert.match(await p.locator('#workContent h1').innerText(),/營運總覽/);
 await p.goto(base+'#documents');await p.locator('#docCase').waitFor();assert.equal(await p.locator('[data-doc="isf"]').count(),1);
 await p.locator('[data-doc="invoice"]').click();await p.locator('#modal').waitFor();assert.match(await p.locator('#modal').innerText(),/Commercial Invoice/i);await p.locator('#closeModal').click();
 for(const doc of ['invoice','packing','isf'])for(const ext of ['pdf','xlsx']){const [dl]=await Promise.all([p.waitForEvent('download'),p.locator('#workContent [data-'+ext+'="'+doc+'"]').click()]);assert.ok(dl.suggestedFilename().endsWith('.'+ext));const buf=await fs.readFile(await dl.path());assert.equal(buf.subarray(0,ext==='pdf'?4:2).toString(),ext==='pdf'?'%PDF':'PK');}
 await p.locator('#docCase').selectOption('AF-AIR-0002');assert.equal(await p.locator('[data-doc="isf"]').count(),0);
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));assert.deepEqual(errors,[]);await p.screenshot({path:dest+'/freight-documents-'+width+'.png',fullPage:true});await p.close();
 console.log('Public freight demo',width,'PASS');
}
// Finance/HR public-demo local state is isolated from the legacy accounting helper and owner-private Site.
for(const width of [320,390,1280]){
 const p=await safePage(b,{viewport:{width,height:900},acceptDownloads:true,reducedMotion:'reduce'});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const base='http://127.0.0.1:'+http.address().port+'/demo/web-design/finance-hr/';
 await p.goto(base+'#login');await p.getByRole('button',{name:'管理後台登入'}).click();
 await p.locator('#roleLoginForm button').click();await p.locator('#content h1').waitFor();
 assert.match(await p.locator('#crumb').innerText(),/總覽儀表板/);
 assert.equal(await p.locator('.sidebar .brand-mark').evaluate(x=>getComputedStyle(x).backgroundColor),'rgba(0, 0, 0, 0)');
 await p.goto(base+'#journals');await p.getByRole('button',{name:'快速登錄收支'}).click();
 await p.locator('#entryForm select[name=kind]').selectOption('income');await p.locator('#entryForm input[name=description]').fill('示範快速入帳測試');await p.locator('#entryForm input[name=amount]').fill('1000');await p.locator('#entryForm button[type=submit]').click();
 let row=p.locator('tr').filter({hasText:'示範快速入帳測試'});await row.getByRole('button',{name:'審核'}).click();await p.locator('#confirmApproval').click();
 await p.goto(base+'#dashboard');assert.match(await p.locator('.metrics').innerText(),/298,000/);
 await p.goto(base+'#reports');await p.getByRole('button',{name:'列印預覽'}).first().click();assert.match(await p.locator('.print-sheet').innerText(),/298000/);await p.locator('#closeModal').click();
 for(const [format,magic] of [['PDF','%PDF'],['Excel','PK'],['CSV','']]){const [dl]=await Promise.all([p.waitForEvent('download'),p.getByRole('button',{name:format,exact:true}).first().click()]);const buf=await fs.readFile(await dl.path());if(magic)assert.equal(buf.subarray(0,magic.length).toString(),magic);else assert.equal(buf.subarray(0,3).toString('hex'),'efbbbf');}
 await p.goto(base+'#calculators');await p.locator('#profitCalc button[type=submit]').click();assert.match(await p.locator('#profitResult').innerText(),/47.00%/);
 const [dl]=await Promise.all([p.waitForEvent('download'),p.locator('#profitCalc [data-calc-export="Excel"]').click()]);assert.equal((await fs.readFile(await dl.path())).subarray(0,2).toString(),'PK');
 await p.goto(base+'#fx');await p.locator('#fxResult strong').waitFor();assert.match(await p.locator('#fxSourceStatus').innerText(),/快照/);await p.locator('#fxForm input[name=amount]').fill('200');await p.locator('#fxForm button[type=submit]').click();assert.match(await p.locator('#fxResult strong').innerText(),/NT\$/);
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 await p.locator('#roleLogout').click();await p.getByRole('button',{name:'員工後台登入'}).click();await p.locator('#roleLoginForm button').click();await p.getByRole('button',{name:'登入示範員工工作台'}).click();
 await p.locator('#employeeLeave input[name=note]').fill('示範員工請假連動測試');await p.locator('#employeeLeave button').click();let last=p.locator('#content tr').filter({hasText:'待審核'}).last();let leaveId=(await last.locator('td').first().innerText());assert.match(leaveId,/^LV-/);
 await p.locator('#roleLogout').click();await p.getByRole('button',{name:'人資後台登入'}).click();await p.locator('#roleLoginForm button').click();await p.goto(base+'#leaves');await p.locator('tr').filter({hasText:leaveId}).getByRole('button',{name:'核准',exact:true}).click();await p.locator('#confirmApproval').click();
 await p.locator('#roleLogout').click();await p.getByRole('button',{name:'員工後台登入'}).click();await p.locator('#roleLoginForm button').click();await p.getByRole('button',{name:'登入示範員工工作台'}).click();await p.locator('tr').filter({hasText:leaveId}).waitFor();assert.match(await p.locator('tr').filter({hasText:leaveId}).innerText(),/已核准/);
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));assert.deepEqual(errors,[]);
 await p.screenshot({path:dest+'/finance-hr-employee-'+width+'.png'});await p.close();console.log('Public finance/HR role workflows and downloads',width,'PASS');
}

// Contact editorial v3: preserve real contact endpoints and all inquiry fields while
// reviewing the draft locally. No external request or clipboard side-effect is allowed.
for(const width of [320,390,430,1280])for(const theme of ['light','dark']){
 const base='http://127.0.0.1:'+http.address().port;
 const p=await b.newPage({viewport:{width,height:900},deviceScaleFactor:1,isMobile:width<768,hasTouch:width<768,reducedMotion:'reduce'});
 let outbound=0;
 await p.route('**/*',r=>{const u=new URL(r.request().url());if(u.origin===base&&!(/\.(?:mp4|m4a|mp3|wav|ogg|aac)(?:$|\?)/i.test(u.pathname))&&!u.pathname.endsWith('/analytics.js'))return r.continue();if(u.hostname==='line.me')outbound++;return r.abort()});
 await p.addInitScript(theme=>{localStorage.setItem('aifeiler.theme.v2',theme);sessionStorage.setItem('aifeiler-view-mode-v2',innerWidth>=768?'desktop':'mobile');Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.__contactDemoCopy=text}},configurable:true});HTMLMediaElement.prototype.play=function(){return Promise.resolve()};HTMLMediaElement.prototype.pause=function(){}},theme);
 await p.goto(base+'/contact/',{waitUntil:'domcontentloaded'});const page=p.locator('[data-contact-editorial]');await page.waitFor();
 await p.getByRole('heading',{name:'聯絡我們',exact:true}).waitFor();const journalHeader=await page.locator('[data-contact-journal-header]').evaluate(h=>{const label=h.querySelector('[data-contact-eyebrow]'),title=h.querySelector('h1'),page=h.closest('[data-contact-editorial]'),a=getComputedStyle(label.querySelector('p')),b=getComputedStyle(title),bg=getComputedStyle(page),hs=getComputedStyle(h),sub=getComputedStyle(title.nextElementSibling);return {eyebrow:label.innerText.trim(),ornaments:label.querySelectorAll('svg').length,tracking:parseFloat(a.letterSpacing)/parseFloat(a.fontSize),titleSize:parseFloat(b.fontSize),titleWeight:b.fontWeight,titleAlign:b.textAlign,titleColor:b.color,eyebrowColor:a.color,subtitleColor:sub.color,subtitleAlign:sub.textAlign,background:bg.backgroundColor,backgroundImage:bg.backgroundImage,headerBorder:parseFloat(hs.borderTopWidth)}});assert.equal(journalHeader.eyebrow,'A NOTE TO AIFEILER');assert.equal(journalHeader.ornaments,0);assert.ok(Math.abs(journalHeader.tracking-.13)<.01);assert.equal(journalHeader.titleSize,width<360?30:width<768?34:58);assert.equal(journalHeader.titleWeight,'750');assert.equal(journalHeader.titleAlign,'center');assert.equal(journalHeader.subtitleAlign,'center');assert.equal(journalHeader.headerBorder,0);assert.match(journalHeader.backgroundImage,/radial-gradient/);if(theme==='dark'){assert.equal(journalHeader.background,'rgb(17, 23, 46)');assert.equal(journalHeader.titleColor,'rgb(245, 223, 180)');assert.equal(journalHeader.eyebrowColor,'rgb(193, 201, 164)');assert.equal(journalHeader.subtitleColor,'rgb(201, 193, 208)');}else{assert.equal(journalHeader.background,'rgb(248, 239, 225)');assert.equal(journalHeader.titleColor,'rgb(78, 45, 66)');assert.equal(journalHeader.eyebrowColor,'rgb(109, 116, 83)');assert.equal(journalHeader.subtitleColor,'rgb(121, 105, 102)');}console.log('CONTACT JOURNAL HEADER',width,theme,JSON.stringify(journalHeader));const intro=page.locator('[data-contact-intro]');await intro.waitFor();assert.deepEqual(await intro.locator('p').evaluateAll(ps=>ps.map(p=>p.innerText.split('\n'))),[['每一份創作，','都從一次對話開始。'],['無論你已經有明確的想法，','還是正在尋找創作的方向，','都歡迎與我分享。','讓我們一起探索更多的設計可能性。']]);const introGeometry=await intro.evaluate(i=>{const r=i.getBoundingClientRect(),frame=i.closest('[data-contact-editorial]').querySelector('section').getBoundingClientRect(),style=getComputedStyle(i);return{center:(r.left+r.right)/2,frameCenter:(frame.left+frame.right)/2,align:style.textAlign,border:parseFloat(style.borderTopWidth)+parseFloat(style.borderRightWidth)+parseFloat(style.borderBottomWidth)+parseFloat(style.borderLeftWidth),background:style.backgroundColor,lines:[...i.querySelectorAll('p')].map(p=>Math.round(p.clientHeight/parseFloat(getComputedStyle(p).lineHeight))),fits:i.scrollWidth<=i.clientWidth+1}});assert.ok(Math.abs(introGeometry.center-introGeometry.frameCenter)<=2&&introGeometry.align==='center'&&introGeometry.border===0&&introGeometry.background==='rgba(0, 0, 0, 0)'&&introGeometry.fits,'Contact intro actual card centerline '+JSON.stringify(introGeometry));assert.deepEqual(introGeometry.lines,[2,4]);const heroStack=await intro.evaluate(i=>{const r=i.getBoundingClientRect(),head=i.parentElement.querySelector('h1').parentElement.getBoundingClientRect(),art=i.parentElement.querySelector('img'),a=art.getBoundingClientRect();return{center:(r.left+r.right)/2,headCenter:(head.left+head.right)/2,headTop:head.top,headBottom:head.bottom,artCenter:(a.left+a.right)/2,artTop:a.top,artBottom:a.bottom,introTop:r.top,introBottom:r.bottom,lineTop:i.closest('[data-contact-editorial]').querySelector('section').getBoundingClientRect().top,contain:getComputedStyle(art).objectFit}});assert.ok(Math.abs(heroStack.headCenter-heroStack.center)<=2&&Math.abs(heroStack.artCenter-heroStack.center)<=2&&heroStack.artBottom<=heroStack.introTop+1&&heroStack.introBottom<=heroStack.headTop+1&&heroStack.headBottom<=heroStack.lineTop+1&&heroStack.contain==='contain','Contact centered art, intro and heading above LINE '+JSON.stringify(heroStack));console.log('CONTACT INTRO CENTER',width,theme,JSON.stringify({introGeometry,heroStack}));
 assert.equal(await p.getByRole('link',{name:/透過官方 LINE 聯絡/}).getAttribute('href'),'https://line.me/R/ti/p/@153yhemn');
 assert.equal(await p.locator('a[aria-label="掃描 QR code 或點擊加入艾飛樂官方 LINE"]').getAttribute('href'),'https://line.me/R/ti/p/@153yhemn');
 const qr=page.locator('img[alt="艾飛樂官方 LINE QR code"]');await qr.evaluate(img=>img.decode());assert.equal(await qr.evaluate(img=>img.naturalWidth),540);
 const art=page.locator('img[alt="小艾帶著筆記本，聆聽你的想法"]');await art.evaluate(img=>img.decode());
 let geometry=await page.evaluate(el=>{const a=el.querySelector('header img').getBoundingClientRect(),h=el.querySelector('h1').getBoundingClientRect(),b=el.getBoundingClientRect();return {art:[a.left,a.right,a.top,a.bottom],heading:[h.left,h.right,h.top,h.bottom],scroll:document.documentElement.scrollWidth,w:document.documentElement.clientWidth,body:document.body.scrollWidth,bodyW:document.body.clientWidth,page:[b.left,b.right],align:getComputedStyle(el.querySelector('h1')).textAlign}});
 if(width<768){const rail=await page.evaluate(el=>{const card=el.querySelector('section'),form=el.querySelector('form'),controls=[...form.querySelectorAll('input:not([type=checkbox]),textarea,button[type=submit]')],social=document.querySelector('nav[aria-label="浮動快捷連結"]');return {frame:card.getBoundingClientRect().width,railLeft:social.getBoundingClientRect().left,controlRight:Math.max(...controls.map(c=>c.getBoundingClientRect().right))}});assert.ok(rail.frame>=width-28,'Paper frame is unnecessarily narrow '+JSON.stringify(rail));assert.ok(rail.controlRight<=rail.railLeft+1,'Interactive control under social rail '+JSON.stringify(rail));}
 assert.ok(Math.abs((geometry.heading[0]+geometry.heading[1])/2-(geometry.art[0]+geometry.art[1])/2)<=2&&geometry.heading[2]>=geometry.art[3],'Contact heading and intact art must share centerline '+JSON.stringify(geometry));const contactCenters=await page.evaluate(el=>[...el.querySelectorAll(':scope > section')].map(section=>{const r=section.getBoundingClientRect();return{center:(r.left+r.right)/2,inner:[...section.children].filter(c=>getComputedStyle(c).display!=='none'&&getComputedStyle(c).position!=='absolute').map(c=>{const a=c.getBoundingClientRect();return (a.left+a.right)/2})}}));if(width<768)assert.ok(contactCenters.every(c=>Math.abs(c.center-width/2)<=2&&c.inner.every(x=>Math.abs(x-c.center)<=3)),'Contact sections not centered '+JSON.stringify(contactCenters));assert.equal(geometry.align,'center');assert.ok(geometry.scroll<=geometry.w+1&&geometry.body<=geometry.bodyW+1);
 const form=page.locator('form[data-contact-inquiry]');assert.equal(await form.locator('input[required]').count(),3);assert.equal(await form.locator('input[name=contactTime]').count(),4);assert.equal(await form.locator('input[name=serviceType]').count(),6);
 const submit=form.getByRole('button',{name:/整理 LINE 聯絡訊息/});await submit.click();assert.equal(await form.locator('[data-contact-draft]').count(),0);
 await form.locator('input[name=name]').fill('測試用戶');await form.locator('input[name=email]').fill('contact-qa@example.test');await form.locator('input[name=phone]').fill('0900000000');
 await submit.click();await form.getByText(/至少選擇一個方便聯絡時間/).waitFor();assert.equal(await form.locator('[data-contact-draft]').count(),0);
 await form.locator('input[name=contactTime]').first().check();await form.locator('input[name=serviceType]').first().check();await form.locator('textarea[name=details]').fill('虛構需求，不傳送');
 await submit.click();const draft=form.locator('[data-contact-draft]');await draft.waitFor();const content=await draft.locator('textarea').inputValue();assert.match(content,/contact-qa@example.test/);assert.match(content,/塔羅個人占卜（單題 NT\$400／套餐 NT\$1,000）/);assert.match(content,/虛構需求，不傳送/);
 const target=await draft.getByRole('link',{name:'自行開啟官方 LINE'}).getAttribute('href');assert.ok(target.startsWith('https://line.me/R/oaMessage/%40153yhemn/?'));assert.equal(decodeURIComponent(new URL(target).search.slice(1)),content);assert.equal(outbound,0);assert.ok(p.url().endsWith('/contact/'));
 await draft.getByRole('button',{name:'複製訊息'}).click();assert.equal(await p.evaluate(()=>window.__contactDemoCopy),content);assert.equal(outbound,0);
 await form.locator('textarea[name=details]').fill('更新虛構需求');assert.equal(await draft.count(),0);
 assert.match(await page.locator('iframe[title="艾飛樂數位文創個人工作室 Google 地圖"]').getAttribute('src'),/maps\.google\.com\/maps\?cid=11364658897775536074/);
 assert.match(await page.getByRole('link',{name:/查看 Google 評價/}).getAttribute('href'),/google\.com\/maps\?cid=11364658897775536074/);
 await p.evaluate(()=>window.scrollTo({top:document.documentElement.scrollHeight,behavior:"instant"}));await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const end=await page.evaluate(el=>{const link=[...el.querySelectorAll('a')].find(a=>a.textContent.includes('查看 Google 評價')),nav=document.querySelector('.site-bottom-nav');return {bottom:link.getBoundingClientRect().bottom,navTop:getComputedStyle(nav).display==='none'?null:nav.getBoundingClientRect().top,viewport:innerHeight}});
 assert.ok(end.bottom<=(end.navTop??end.viewport),'Contact bottom navigation overlaps final map action '+JSON.stringify(end));await p.evaluate(()=>scrollTo({top:0,behavior:"instant"}));
 if(width===390||width===1280){await p.screenshot({path:dest+'/contact-editorial-'+theme+'-'+width+'.png',fullPage:true});}
 await p.close();console.log('Contact editorial real QR/LINE/local form/hero alignment/bottom safe area',width,theme,'PASS');
}

 // Ebook: approved public 10-page sample only, matching gallery counts, safe locked redemption.
 for(const width of [320,390,1280])for(const theme of ['light','dark']){
   const base='http://127.0.0.1:'+http.address().port;
   const p=await b.newPage({viewport:{width,height:900},deviceScaleFactor:1,isMobile:width<768,hasTouch:width<768,reducedMotion:'reduce'});
   await p.route('**/*',r=>{const request=r.request(),u=new URL(request.url());return u.origin===base&&request.resourceType()!=='media'&&!/\.(?:mp4|m4a|mp3|wav|ogg|aac|webm)(?:$|\?)/i.test(u.pathname)&&!u.pathname.endsWith('/analytics.js')?r.continue():r.abort()});
   await p.addInitScript(theme=>{localStorage.setItem('aifeiler.theme.v2',theme);localStorage.setItem('aifeiler-analytics-optout-v1','1');sessionStorage.setItem('aifeiler-view-mode-v2',innerWidth>=768?'desktop':'mobile');HTMLMediaElement.prototype.play=function(){return Promise.resolve()};HTMLMediaElement.prototype.pause=function(){}},theme);
   await p.goto(base+'/works/catalog/',{waitUntil:'domcontentloaded'});
   const group=p.getByRole('group',{name:'商品一覽'});await group.waitFor();
   const ids=await group.locator(':scope > a').evaluateAll(a=>a.slice(0,5).map(x=>x.getAttribute('href').split('/').filter(Boolean).at(-1)));
   assert.deepEqual(ids,['custom-web-design','line-official-account-design','custom-record-card','social-content-design','ai-game-website-ebook']);
   const card=group.locator('a[href="/works/catalog/ai-game-website-ebook/"]');assert.match(await card.innerText(),/NT\$380/);await card.click();
   const heading=p.getByRole('heading',{name:/用 AI 做出我的第一個遊戲網站/});await heading.waitFor();
   assert.equal(await p.locator('[data-product-price]').innerText(),'NT$380');
   assert.equal(await p.locator('button[aria-label^="第 "][aria-label$=" 張商品DM"]').count(),9);
   await p.getByRole('button',{name:'第 9 張商品DM',exact:true}).click();
   assert.equal(await p.locator('img[alt$="商品圖 9"]').count(),1);
   await p.getByRole('button',{name:'第 1 張商品DM',exact:true}).click();
   const links=p.locator('[role="tabpanel"] a[href*="/images/catalog/ai-game-website-ebook/"]');
   assert.deepEqual(await links.evaluateAll(a=>a.map(x=>x.getAttribute('href').split('/').at(-1))),Array.from({length:11},(_,i)=>String(i).padStart(2,'0')+'.webp'));
   await links.evaluateAll(async a=>{await Promise.all(a.map(x=>{let i=x.querySelector('img');i.loading='eager';return i.decode()}))});
   assert.ok(await links.evaluateAll(a=>a.every(x=>x.querySelector('img').naturalWidth===1200)));
   assert.equal(await p.getByRole('link',{name:'前往蝦皮',exact:true}).count(),0);
   await p.getByRole('tab',{name:'交付資訊'}).click();assert.match(await p.getByRole('tabpanel').innerText(),/本商品採用數位交付，無實體寄送/);
   await p.getByRole('button',{name:/免費試閱前10頁/}).click();await p.locator('#ebook-preview').waitFor();
   const redeem=p.getByRole('button',{name:'線上下單／領取電子書'});await redeem.click();const dlg=p.getByRole('dialog');await dlg.waitFor();
   assert.match(await dlg.innerText(),/付款與下載功能尚未開放/);assert.match(await dlg.innerText(),/通關密碼/);
   await dlg.getByLabel('請輸入電子書驗證密碼',{exact:true}).fill('QA_INVALID_SAMPLE');
   await dlg.getByRole('button',{name:'驗證並領取電子書'}).click();
   assert.match(await dlg.innerText(),/目前尚未開放驗證與下載/);
   assert.equal(await dlg.locator('input').inputValue(),'');assert.equal(await p.locator('a[href$=".pdf"]').count(),0);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   if(width===390||width===1280)await p.screenshot({path:dest+'/ebook-redemption-'+width+'-'+theme+'.png'});
   await dlg.getByRole('button',{name:'關閉領取電子書'}).click();await dlg.waitFor({state:'hidden'});
   await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));if(width===390||width===1280)await p.screenshot({path:dest+'/ebook-product-'+width+'-'+theme+'.png'});
   await p.close();console.log('Ebook catalog + 9/11 image counts + password gate locked',width,theme,'PASS');
 }

}finally{await b.close();http.close()}})().catch(e=>{console.error(e);process.exit(1)});

