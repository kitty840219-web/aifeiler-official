const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {createServer}=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
const root=path.resolve('out');
const outDir=path.resolve('global-rounded-screens');
const http=createServer(async(req,res)=>{try{const u=new URL(req.url,'http://localhost');let f=path.resolve(root,'.'+decodeURIComponent(u.pathname));if(!f.startsWith(root+path.sep)&&f!==root)throw Error('invalid');if((await fs.stat(f)).isDirectory())f=path.join(f,'index.html');res.setHeader('content-type',({'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.json':'application/json','.otf':'font/otf','.woff2':'font/woff2'})[path.extname(f)]||'application/octet-stream');res.end(await fs.readFile(f))}catch{res.statusCode=404;res.end('not found')}});
const ROUTES=[
 ['home','/'],
 ['story','/story/'],
 ['articles','/works/'],
 ['maintenance','/works/?category=maintenance'],
 ['catalog','/works/catalog/'],
 ['catalog-detail','/works/catalog/custom-web-design/'],
 ['portfolio','/website-collaboration/'],
 ['contact','/contact/'],
 ['soul','/soul-companion/'],
 ['ask','/ask/'],
 ['accounting','/accounting/'],
 ['learn','/learn/spelling/'],
];
async function platforms(cdp,selector){
 const {root}=await cdp.send('DOM.getDocument');
 const {nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector});
 if(!nodeId)return [];
 const result=await cdp.send('CSS.getPlatformFontsForNode',{nodeId});
 return result.fonts.filter(x=>x.glyphCount>0);
}
(async()=>{
 await fs.mkdir(outDir,{recursive:true});await new Promise(r=>http.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+http.address().port;
 const browser=await chromium.launch({headless:true});
 try{
  let count=0;
  for(const width of [320,390,430,461,1280,1440])for(const theme of ['light','dark']){
   const p=await browser.newPage({viewport:{width,height:900},deviceScaleFactor:1,reducedMotion:'reduce'});
   await p.addInitScript(({theme,width})=>{localStorage.setItem('aifeiler.theme.v2',theme);sessionStorage.setItem('aifeiler-view-mode-v2',width>700?'desktop':'mobile');},{theme,width});
   await p.route('**/*',r=>{const u=new URL(r.request().url());if(u.origin!==base||(/\.(?:mp3|wav|ogg|m4a|mp4|m4v|webm|aac)$/i).test(u.pathname)||r.request().resourceType()==='media')return r.abort();return r.continue()});
   const cdp=await p.context().newCDPSession(p);await cdp.send('DOM.enable');await cdp.send('CSS.enable');
   let articleMasthead=null;
   for(const [name,route] of ROUTES){
    await p.goto(base+route,{waitUntil:'domcontentloaded'});
    await p.locator('body.site-shell').waitFor();await p.locator('main.site-content').waitFor();
    if(name!=='home')await p.locator('.site-navbar-brand').waitFor();
    if(name!=='catalog-detail'){const dock=p.locator('.site-bottom-nav');await dock.waitFor({state:'attached'});assert.equal(await dock.isVisible(),width<768,name+' dock visibility');}
    await p.evaluate(async()=>{const h=[...document.querySelectorAll("main.site-content h1, main.site-content h2")].find(el=>el.getBoundingClientRect().height>0&&/\p{Script=Han}/u.test(el.innerText));if(h)await document.fonts.load('700 24px "Aifeiler Round"',h.innerText);await document.fonts.ready;});
    const info=await p.evaluate(()=>{const root=document.documentElement;const body=document.body;const r=el=>el?.getBoundingClientRect();const nav=document.querySelector('nav[aria-label="主要導覽"]');const social=document.querySelector('nav[aria-label="浮動快捷連結"]'); const main=document.querySelector('main.site-content');const headings=[...main.querySelectorAll('h1,h2')].filter(el=>r(el).height>0&&r(el).width>0&&/\p{Script=Han}/u.test(el.innerText));const heading=headings[0];if(heading)heading.setAttribute('data-font-qa-heading','true');const brand=document.querySelector('.site-navbar-brand > span:last-child > span:first-child');const labels=[...(nav&&getComputedStyle(nav).display!=='none'?nav.querySelectorAll('a'):[])].map(a=>{const label=a.lastElementChild;const bounds=r(a);const textRange=document.createRange();textRange.selectNodeContents(label);const text=r(label);const actual=textRange.getBoundingClientRect();return {label:label.textContent,linkWidth:bounds.width,actualWidth:actual.width,fit:actual.left>=bounds.left-1&&actual.right<=bounds.right+1,rounded:getComputedStyle(label).fontFamily.includes('Aifeiler Round')}});return {w:innerWidth,client:root.clientWidth,scroll:root.scrollWidth,body:body.scrollWidth,heading:heading?.innerText,headingFont:heading&&getComputedStyle(heading).fontFamily,brandFont:brand&&getComputedStyle(brand).fontFamily,nav:labels,social:social?{left:r(social).left,right:r(social).right}:null,main:{left:r(main).left,right:r(main).right}}});
    assert.ok(info.scroll<=info.w+1,name+' '+width+' '+theme+' horizontal overflow');
    assert.ok(info.main.left>=-1&&info.main.right<=info.w+1,name+' main bounds');
    if(info.brandFont)assert.match(info.brandFont,/^"Aifeiler Round"/,name+' shared header font');
    if(await p.locator('.site-navbar-brand').count()){
      const brand=p.locator('.site-navbar-brand');const logo=brand.locator('.site-navbar-wordmark img:visible');assert.equal(await logo.count(),1,name+' only one theme wordmark visible');
      await logo.evaluate(async img=>{await img.decode()});
      const lockup=await brand.evaluate(el=>{const logo=el.querySelector('.site-navbar-wordmark img:not([style*="display: none"])');const visible=[...el.querySelectorAll('.site-navbar-wordmark img')].find(x=>getComputedStyle(x).display!=='none');const sub=el.querySelector('.site-navbar-brand-subtitle'),icon=el.querySelector(':scope > span:first-child'),tools=document.querySelector('.site-navbar-tools'),menu=document.querySelector('.site-navbar-menu');const rect=x=>{const r=x.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height}};const tr=document.createRange();tr.selectNodeContents(sub);const sr=tr.getBoundingClientRect();return {logo:rect(visible),src:visible.getAttribute('src'),natural:[visible.naturalWidth,visible.naturalHeight],avatar:rect(icon),avatarSrc:icon.querySelector('img').getAttribute('src'),subtitle:sub.textContent,subColor:getComputedStyle(sub).color,sub:rect(sub),subText:{left:sr.left,right:sr.right},tools:rect(tools),menu:rect(menu),brand:rect(el)}});
      assert.match(lockup.src,theme==='dark'?/aifeiler-wordmark-night\.png$/:/aifeiler-wordmark-day\.png$/);assert.deepEqual(lockup.natural,[1200,266]);assert.ok(lockup.logo.width>=138&&lockup.logo.height>=30,name+' wordmark squashed '+JSON.stringify(lockup));assert.equal(lockup.subtitle,'艾飛樂數位文創工作室');assert.equal(lockup.subColor,theme==='dark'?'rgb(216, 195, 156)':'rgb(112, 83, 43)');assert.match(lockup.avatarSrc,/nav-about\.webp$/);assert.equal(lockup.avatar.width,40);assert.equal(lockup.avatar.height,40);
      assert.ok(lockup.subText.left>=lockup.brand.left&&lockup.subText.right<=lockup.brand.right+1&&lockup.sub.height===18,name+' subtitle clipped '+JSON.stringify(lockup));assert.ok(lockup.logo.left>=lockup.avatar.right&&lockup.logo.bottom<=lockup.sub.top+1&&lockup.sub.left===lockup.logo.left,name+' two-row alignment');assert.ok(lockup.brand.right<=lockup.menu.left+1,name+' brand and menu overlap');
      assert.ok(lockup.tools.top>=lockup.brand.bottom-1||lockup.tools.left>=lockup.brand.right-1,name+' brand toolbar overlaps '+JSON.stringify(lockup));assert.ok(lockup.tools.left>=0&&lockup.tools.right<=width+1&&lockup.menu.right<=width+1,name+' controls outside viewport');
      if(name==='story'&&[320,390,1280].includes(width))await p.locator('body.site-shell > header').screenshot({path:path.join(outDir,'brand-wordmark-'+width+'-'+theme+'.png')});
    }
    if(info.headingFont){assert.match(info.headingFont,/^"Aifeiler Round"/,name+' heading font');const fonts=await platforms(cdp,'[data-font-qa-heading="true"]');assert.ok(fonts.some(x=>/GenSenRounded/i.test(x.familyName+' '+x.postScriptName)),name+' actual heading platform not rounded: '+JSON.stringify(fonts));assert.ok(!fonts.some(x=>/Noto Serif|Songti/i.test(x.familyName+' '+x.postScriptName)),name+' unexpected serif glyphs')}
    if(width>=768)assert.equal(info.nav.length,0,name+' desktop dock not visible');else if(name!=='catalog-detail'||info.nav.length){assert.equal(info.nav.length,7,name+' seven-nav');assert.ok(info.nav.every(x=>x.rounded&&x.fit),name+' navigation label clipping: '+JSON.stringify(info.nav));}
    if(info.social)assert.ok(info.social.left>=0&&info.social.right<=info.w+1,name+' right rail bounds');
    if(info.social&&await p.locator('nav[aria-label="浮動快捷連結"]').isVisible()){
     const rail=p.locator('nav[aria-label="浮動快捷連結"]');
     const visual=await rail.evaluate(n=>({rail:getComputedStyle(n).backgroundColor,labels:[...n.querySelectorAll('a')].map(a=>{const l=a.lastElementChild,c=getComputedStyle(l),b=getComputedStyle(a),r=a.getBoundingClientRect();return{text:l.textContent,background:c.backgroundColor,backgroundImage:c.backgroundImage,border:c.borderTopWidth,shadow:c.boxShadow,color:c.color,href:a.getAttribute('href'),circle:b.borderRadius,buttonBackground:b.backgroundColor,w:r.width,h:r.height};})}));
     assert.deepEqual(visual.labels.map(x=>x.text),['LINE','FB','IG','Dcard'],name+' original shortcut labels');
     assert.ok(visual.labels.every(x=>x.background==='rgba(0, 0, 0, 0)'&&x.backgroundImage==='none'&&x.border==='0px'&&x.shadow==='none'),name+' text label still has a pill or border '+JSON.stringify(visual));
     assert.ok(visual.labels.every(x=>x.href&&x.w>=44&&x.h>=44&&parseFloat(x.circle)>=20&&x.buttonBackground!=='rgba(0, 0, 0, 0)'),name+' shortcut circles or click target changed '+JSON.stringify(visual));
     assert.notEqual(visual.rail,'rgba(0, 0, 0, 0)',name+' transparent rail shell must remain');
     if(theme==='dark')assert.ok(visual.labels.every(x=>x.color==='rgb(255, 249, 239)'),name+' dark label cream ink');
    }
    if(name==='articles'){
     articleMasthead=await p.locator('.editorial-masthead').evaluate(el=>{
      const h=el.querySelector('h1'),k=el.querySelector('.editorial-kicker'),sub=el.querySelector('.editorial-subtitle'),bg=getComputedStyle(el.closest('.article-editorial'));
      return {height:el.getBoundingClientRect().height,title:getComputedStyle(h).fontSize,kicker:getComputedStyle(k).fontSize,subtitle:getComputedStyle(sub).fontSize,titleColor:getComputedStyle(h).color,kickerColor:getComputedStyle(k).color,subtitleColor:getComputedStyle(sub).color,bg:bg.backgroundColor,stars:bg.backgroundImage};
     });
    }
    if(name==='catalog'){
     const hero=p.locator('[data-catalog-masthead]');await hero.waitFor();await hero.locator('[data-catalog-hero-art]').evaluate(im=>im.decode());
     const v=await hero.evaluate(el=>{const h=el.querySelector('h1'),copy=el.querySelector('[data-catalog-hero-copy]'),k=el.querySelector('[data-catalog-kicker]'),sub=el.querySelector('[data-catalog-subtitle]'),im=el.querySelector('[data-catalog-hero-art]'),bg=getComputedStyle(el.parentElement),style=getComputedStyle(el),r=el.getBoundingClientRect(),c=copy.getBoundingClientRect(),i=im.getBoundingClientRect(),ticker=document.querySelector('.catalog-announcement'),dm=document.querySelector('img[alt="艾飛樂限時限定預購新品"]');return {height:r.height,title:getComputedStyle(h).fontSize,kicker:getComputedStyle(k).fontSize,subtitle:getComputedStyle(sub).fontSize,titleColor:getComputedStyle(h).color,kickerColor:getComputedStyle(k).color,subtitleColor:getComputedStyle(sub).color,bg:bg.backgroundColor,stars:bg.backgroundImage,align:getComputedStyle(copy).textAlign,titleText:h.textContent,subtitleText:sub.textContent,artNatural:[im.naturalWidth,im.naturalHeight],artFit:getComputedStyle(im).objectFit,artContained:i.top>=r.top-1&&i.bottom<=r.bottom+1&&i.left>=r.left-1&&i.right<=r.right+1,sideBySide:c.right<=i.left+1&&c.left>=r.left-1&&c.top>=r.top-1&&c.bottom<=r.bottom+1,frame:style.borderTopWidth,shadow:style.boxShadow,order:Boolean(ticker&&dm&&(el.compareDocumentPosition(ticker)&Node.DOCUMENT_POSITION_FOLLOWING)&&(ticker.compareDocumentPosition(dm)&Node.DOCUMENT_POSITION_FOLLOWING)),ticker:[...ticker.querySelector('.catalog-announcement-copy').querySelectorAll('span')].map(s=>s.textContent),dmSrc:dm?.getAttribute('src')}});
     assert.ok(articleMasthead,name+' matching article masthead required');
     for(const key of ['height','title','kicker','subtitle','titleColor','kickerColor','subtitleColor','bg','stars'])assert.equal(v[key],articleMasthead[key],name+' masthead mismatch '+key+' at '+width+' '+theme);
     assert.equal(v.titleText,'商品型錄');assert.equal(v.subtitleText,'艾飛樂原創插畫周邊商品型錄。');assert.equal(v.align,'left');assert.deepEqual(v.artNatural,[929,1000]);assert.equal(v.artFit,'contain');assert.ok(v.artContained&&v.sideBySide,name+' complete character and copy must fit horizontally '+JSON.stringify(v));assert.equal(v.frame,'0px');assert.equal(v.shadow,'none');
     assert.ok(v.order,name+' hero/ticker/DM order');assert.deepEqual(v.ticker,['2026/12/31–2027/2/28｜期間限定主題商品陸續上架中，歡迎選購。','也提供客製化印刷服務。','更多商品及客製資訊，歡迎洽詢官方 LINE：@153yhemn。']);assert.match(v.dmSrc,/\/images\/catalog\/banner\.webp$/);
     if(width===390||width===1280){await p.screenshot({path:path.join(outDir,'catalog-masthead-'+width+'-'+theme+'.png')});await p.locator('nav[aria-label="浮動快捷連結"]').screenshot({path:path.join(outDir,'social-labels-'+width+'-'+theme+'.png')});}
     console.log('CATALOG MATCH ARTICLE MASTHEAD / UNFRAMED SOCIAL LABELS',width,theme,'PASS');
    }
    const ending=p.locator('[data-brand-closing]');assert.equal(await ending.count(),1,name+' one brand ending');
    assert.equal(await ending.getByRole('heading').count(),1);assert.match(await ending.locator('h2').textContent(),/讓你的故事，也有自己的光。/);assert.equal(await ending.getByText('從一段文字、一個角色，到想像中的品牌，我們一起把它做成有溫度的作品。',{exact:true}).count(),1);
    assert.equal(await ending.getByRole('link',{name:'查看網站與合作作品',exact:true}).getAttribute('href'),'/website-collaboration/');assert.equal(await ending.getByRole('link',{name:'洽談合作',exact:true}).getAttribute('href'),'https://line.me/R/ti/p/@153yhemn');assert.match(await ending.locator('img').getAttribute('src'),/story-outro-new\.webp$/);
    if(name!=='story')assert.equal(await p.locator('footer [data-brand-closing]').count(),1,name+' shared footer placement');
    if(name==='story'||['catalog','contact','soul'].includes(name)){await ending.scrollIntoViewIfNeeded();const box=await ending.boundingBox();assert.ok(box.x>=0&&box.x+box.width<=width+1,name+' ending overflow');if([390,1280].includes(width))await ending.screenshot({path:path.join(outDir,'brand-ending-'+name+'-'+width+'-'+theme+'.png')});}
    // One complete brand ending and original dock-safe footer spacing.
    if(name==='story'){
     const storyFooter=p.locator('footer.story-ending-footer');await storyFooter.waitFor();assert.equal(await storyFooter.getByText('重新觀看開場畫面',{exact:true}).count(),0);
     assert.equal(await storyFooter.evaluate(f=>getComputedStyle(f).backgroundColor),theme==='light'?'rgb(81, 74, 103)':'rgb(17, 23, 46)');if(width>=768)assert.equal(await storyFooter.locator('.story-ending-footer-copy').evaluate(f=>parseFloat(getComputedStyle(f).paddingBottom)),24);
    }else{
     const footer=p.locator('footer.site-ordinary-footer');await footer.waitFor();assert.equal(await footer.getByText('重新觀看開場畫面',{exact:true}).count(),0);assert.match(await footer.locator('.site-ordinary-footer-copy').innerText(),/2027 艾飛樂語錄｜艾飛樂數位文創工作室/);assert.equal(await footer.getByText('用插畫與文字陪你走過每個夜晚',{exact:true}).count(),1);assert.doesNotMatch(await footer.innerText(),/©|每個黑夜/);
     assert.equal(await footer.evaluate(f=>getComputedStyle(f).backgroundColor),theme==='light'?'rgb(81, 74, 103)':'rgb(17, 23, 46)');
     assert.equal(await p.locator('main.site-content').evaluate(m=>parseFloat(getComputedStyle(m).paddingBottom)),0);
     if(name!=='home'){
      await p.evaluate(()=>scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}));await p.evaluate(()=>new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(res))));
      const geometry=await footer.evaluate(f=>{const r=f.getBoundingClientRect(),ending=f.querySelector('[data-brand-closing]').getBoundingClientRect(),copy=f.querySelector('.site-ordinary-footer-copy').getBoundingClientRect(),dock=document.querySelector('.site-bottom-nav'),nav=dock&&getComputedStyle(dock).display!=='none'?dock.getBoundingClientRect():null;return{topInset:copy.top-ending.bottom,copyBottom:copy.bottom,navTop:nav?.top??null,footBottom:r.bottom,viewport:innerHeight,footerPadding:parseFloat(getComputedStyle(f).paddingBottom)}});
      assert.ok(geometry.topInset<=14&&geometry.topInset>=0,name+' copyright not moved up '+JSON.stringify(geometry));
      if(geometry.navTop!==null)assert.ok(geometry.copyBottom<=geometry.navTop-3&&geometry.navTop-geometry.copyBottom<=45,name+' copyright blocked or excessive gap '+JSON.stringify(geometry));else if(width>=768&&name!=='catalog-detail')assert.equal(geometry.footerPadding,14,name+' desktop nav safe area removed');
      if([390,1280,1440].includes(width)&&['articles','contact'].includes(name))await p.screenshot({path:path.join(outDir,'ordinary-footer-'+name+'-'+width+'-'+theme+'.png')});
      await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
     }
    }
    if(width===390&&['story','articles','contact','portfolio','catalog','soul'].includes(name))await p.screenshot({path:path.join(outDir,name+'-'+width+'-'+theme+'.png')});
    count++; console.log('ORDINARY ROUNDED',name,width,theme,'PASS');
   }
   await p.close();
  }
  console.log('ORDINARY ROUNDED total',count,'PASS');
  // The dock is hidden only on a desktop computer in web mode, never on a
  // touch tablet or when the owner explicitly switches back to phone mode.
  for(const spec of [{width:768,hasTouch:true,isMobile:true,mode:'desktop',visible:true},{width:1024,hasTouch:true,isMobile:true,mode:'desktop',visible:true},{width:390,hasTouch:true,isMobile:true,mode:'mobile',visible:true},{width:1280,hasTouch:false,isMobile:false,mode:'desktop',visible:false},{width:1440,hasTouch:false,isMobile:false,mode:'desktop',visible:false}]){
    const p=await browser.newPage({viewport:{width:spec.width,height:900},deviceScaleFactor:1,hasTouch:spec.hasTouch,isMobile:spec.isMobile,reducedMotion:'reduce'});
    await p.route('**/*',r=>{const u=new URL(r.request().url());return u.origin===base&&r.request().resourceType()!=='media'&&!/\.(?:mp3|wav|ogg|m4a|mp4|webm|aac)$/i.test(u.pathname)&&!u.pathname.endsWith('/analytics.js')?r.continue():r.abort()});
    await p.addInitScript(mode=>{sessionStorage.setItem('aifeiler-view-mode-v2',mode);localStorage.setItem('aifeiler-analytics-optout-v1','1');HTMLMediaElement.prototype.play=function(){return Promise.resolve()};HTMLMediaElement.prototype.pause=function(){}},spec.mode);
    await p.goto(base+'/story/',{waitUntil:'domcontentloaded'});const dock=p.locator('.site-bottom-nav');await dock.waitFor({state:'attached'});assert.equal(await dock.isVisible(),spec.visible,'device-specific dock visibility '+JSON.stringify(spec));
    if(!spec.visible){await p.getByRole('button',{name:'開啟選單'}).click();const menu=p.getByRole('navigation',{name:'主要選單'});await menu.waitFor();for(const href of ['/story','/works','/works/catalog','/website-collaboration'])assert.equal(await menu.locator('a[href="'+href+'/"]').count(),1,'desktop top menu '+href);await menu.getByRole('button',{name:/心靈探索館/}).click();for(const href of ['/forest-adventure','/soul-companion'])assert.equal(await menu.locator('a[href="'+href+'/"]').count(),1,'desktop top menu '+href);await menu.getByRole('button',{name:/合作與聯絡/}).click();assert.equal(await menu.locator('a[href="/contact/"]').count(),1);await p.getByRole('button',{name:'關閉選單'}).click();
      await p.getByRole('button',{name:/目前為網頁版/}).click();await dock.waitFor({state:'visible'});assert.equal(await dock.locator('a').count(),7);await p.getByRole('button',{name:/目前為手機版/}).click();await dock.waitFor({state:'hidden'});
      await p.evaluate(()=>scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}));await p.screenshot({path:path.join(outDir,'desktop-no-bottom-dock-'+spec.width+'.png')});
    }else{assert.equal(await dock.locator('a').count(),7);assert.equal(await dock.getByRole('link',{name:/商品型錄/}).count(),1)}
    await p.close();console.log('RESPONSIVE DOCK',JSON.stringify(spec),'PASS');
  }
  // First release visit uses night mode even if a previous-version theme
  // was light. A new explicit choice persists across actual routes and tabs.
  const themeContext=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,reducedMotion:'reduce'});
  await themeContext.route('**/*',r=>{const u=new URL(r.request().url());if(u.origin!==base||r.request().resourceType()==='media'||u.pathname.endsWith('/analytics.js'))return r.abort();return r.continue()});
  await themeContext.addInitScript(()=>{if(!localStorage.getItem('aifeiler.theme'))localStorage.setItem('aifeiler.theme','light');sessionStorage.setItem('aifeiler-view-mode-v2','mobile')});
  const first=await themeContext.newPage();await first.goto(base+'/works/',{waitUntil:'domcontentloaded'});
  await first.getByRole('button',{name:'切換成亮色系'}).waitFor();
  assert.deepEqual(await first.evaluate(()=>[document.documentElement.getAttribute('data-theme'),localStorage.getItem('aifeiler.theme.v2'),localStorage.getItem('aifeiler.theme')]),[null,null,'light']);
  const other=await themeContext.newPage();await other.goto(base+'/contact/',{waitUntil:'domcontentloaded'});await other.getByRole('button',{name:'切換成亮色系'}).waitFor();
  await first.getByRole('button',{name:'切換成亮色系'}).click();
  await first.waitForFunction(()=>document.documentElement.dataset.theme==='light'&&localStorage.getItem('aifeiler.theme.v2')==='light');
  await other.waitForFunction(()=>document.documentElement.dataset.theme==='light');await other.getByRole('button',{name:'切換成暗色系'}).waitFor();
  await first.locator('nav[aria-label="主要導覽"]').getByRole('link',{name:/品牌故事/}).click();await first.waitForURL(/\/story\/?$/);assert.equal(await first.evaluate(()=>document.documentElement.dataset.theme),'light');
  await first.reload({waitUntil:'domcontentloaded'});await first.getByRole('button',{name:'切換成暗色系'}).waitFor();assert.equal(await first.evaluate(()=>document.documentElement.dataset.theme),'light');
  await first.getByRole('button',{name:'切換成暗色系'}).click();await other.waitForFunction(()=>!document.documentElement.hasAttribute('data-theme'));await other.getByRole('button',{name:'切換成亮色系'}).waitFor();
  assert.equal(await first.evaluate(()=>localStorage.getItem('aifeiler.theme.v2')),'dark');await themeContext.close();console.log('Default night mode, explicit day persists across navigation/reload/open tabs, dark selection synchronized PASS');
  // Standalone demo HTML is independent, not served inside the official font shell.
  const p=await browser.newPage();await p.route('**/*',r=>new URL(r.request().url()).origin===base?r.continue():r.abort());await p.goto(base+'/demo/web-design/architecture/',{waitUntil:'domcontentloaded'});assert.equal(await p.locator('body.site-shell').count(),0);await p.close();console.log('Independent demo font shell unchanged PASS');
  require('node:child_process').execFileSync(process.execPath,['scripts/test-maintenance-notice.cjs'],{stdio:'inherit'});
 }finally{await browser.close();http.close()}
})().catch(e=>{console.error(e);process.exitCode=1;http.close()});
