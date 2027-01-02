const {chromium,webkit}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises'),path=require('node:path'),vm=require('node:vm'),ts=require('typescript');
const {createServer}=require('node:http');
const root=path.resolve('out'),dest='webdesign-demo-screens';
const MIME={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.json':'application/json','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8'};
const http=createServer(async(req,res)=>{try{let f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(!f.startsWith(root+path.sep)&&f!==root)throw Error('invalid');if((await fs.stat(f)).isDirectory())f=path.join(f,'index.html');res.setHeader('content-type',MIME[path.extname(f)]||'application/octet-stream');res.end(await fs.readFile(f))}catch{res.statusCode=404;res.end('not found')}});
const CATS=['全部文章','最新活動','最新語錄','最新短片','最新MV','工具小幫手','服務資訊','系統維護'];
(async()=>{
  await fs.mkdir(dest,{recursive:true});await new Promise(r=>http.listen(0,'127.0.0.1',r));
  const base='http://127.0.0.1:'+http.address().port,source=(await fs.readFile('lib/data/articles.ts','utf8'));
  const moduleObj={exports:{}};vm.runInNewContext(ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,{module:moduleObj,exports:moduleObj.exports});
  const records=[...moduleObj.exports.ARTICLES,...JSON.parse(await fs.readFile('lib/data/systemMaintenance.json','utf8'))];
  for (const [engine,type] of [['chromium',chromium],['webkit',webkit]]) {
    const b=await type.launch({headless:true});
    try{
      for(const width of [320,390,430,1280]){
        const p=await b.newPage({viewport:{width,height:width<500?844:900},deviceScaleFactor:1,isMobile:width<500,hasTouch:width<500,reducedMotion:'reduce'});
        await p.route('**/*',r=>{const url=new URL(r.request().url());if(url.origin===base)return r.continue();if(url.hostname==='raw.githubusercontent.com'&&url.pathname==='/kitty840219-web/aifeiler-official/site-maintenance-status/maintenance-status.json')return r.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify({schemaVersion:1,active:false,windowId:null,startsAt:null,endsAt:null})});return r.fulfill({status:204,headers:{'Access-Control-Allow-Origin':'*'},body:''})});
        await p.addInitScript(()=>{const fetchNative=window.fetch.bind(window);window.fetch=(resource,options)=>{const url=typeof resource==='string'?resource:resource instanceof URL?resource.href:resource.url;if(url.startsWith('https://raw.githubusercontent.com/kitty840219-web/aifeiler-official/site-maintenance-status/maintenance-status.json?'))return Promise.resolve(new Response(JSON.stringify({schemaVersion:1,active:false,windowId:null,startsAt:null,endsAt:null}),{status:200,headers:{'Content-Type':'application/json'}}));return fetchNative(resource,options)};if(!localStorage.getItem('aifeiler.theme.v2'))localStorage.setItem('aifeiler.theme.v2','light');Object.defineProperty(navigator,'share',{configurable:true,value:async d=>{window.__articleShare=d}})});
        const failures=[];p.on('pageerror',e=>failures.push(e.message));
        await p.goto(base+'/story/',{waitUntil:'domcontentloaded'});await p.locator('.brand-story-v6 h1').waitFor();
        const story=await p.evaluate(()=>({h:getComputedStyle(document.querySelector('.brand-story-v6 h1')).fontFamily,b:getComputedStyle(document.querySelector('.brand-story-v6')).fontFamily}));
        // Owner requested a clean article-style dark background, not the
        // former diagonal paper stripes. Preserve the independent day design.
        const background=await p.evaluate(()=>{const root=document.documentElement,story=document.querySelector('.brand-story-v6'),cta=story.querySelector('.cta');const original=root.dataset.theme;root.dataset.theme='light';const light={color:getComputedStyle(story).backgroundColor,image:getComputedStyle(story).backgroundImage};root.dataset.theme='dark';const dark={color:getComputedStyle(story).backgroundColor,image:getComputedStyle(story).backgroundImage,size:getComputedStyle(story).backgroundSize,ctaColor:getComputedStyle(cta).backgroundColor,ctaImage:getComputedStyle(cta).backgroundImage};root.dataset.theme=original||'light';return {light,dark}});
        assert.equal(background.light.color,'rgb(250, 246, 238)');assert.match(background.light.image,/repeating-linear-gradient/,'light paper design retained');
        assert.equal(background.dark.color,'rgb(17, 23, 46)');assert.match(background.dark.image,/radial-gradient/);assert.doesNotMatch(background.dark.image,/repeating-linear-gradient/);assert.equal(background.dark.size,'140px 190px, 173px 213px');assert.equal(background.dark.ctaColor,'rgb(40, 36, 61)');assert.doesNotMatch(background.dark.ctaImage,/repeating-linear-gradient/);
        if(width===390||width===1280){await p.evaluate(()=>document.documentElement.dataset.theme='dark');await p.screenshot({path:dest+'/story-clean-night-'+engine+'-'+width+'.png'});await p.evaluate(()=>document.documentElement.dataset.theme='light');}
        console.log('STORY CLEAN NIGHT BACKGROUND',engine,width,'PASS',JSON.stringify(background.dark));
        if(width<500){const storyLayout=await p.evaluate(()=>({gutters:[...document.querySelectorAll('.brand-story-v6 .editorial')].map(e=>[parseFloat(getComputedStyle(e).paddingLeft),parseFloat(getComputedStyle(e).paddingRight)]),root:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth}));assert.ok(storyLayout.gutters.length>0&&storyLayout.gutters.every(([l,r])=>l<=18&&r<=18)&&storyLayout.root<=storyLayout.viewport+1,JSON.stringify(storyLayout));}
        await p.goto(base+'/works/',{waitUntil:'domcontentloaded'});await p.locator('.editorial-feature').waitFor();
        await p.waitForFunction(()=>document.documentElement.dataset.theme);
        assert.equal(await p.locator('[data-article-category="最新語錄"]').getAttribute('aria-pressed'),'true');
        for(const c of CATS){
          await p.locator('[data-article-category="'+c+'"]').click();
          const expected=records.filter(a=>c==='全部文章'?a.tag!=='系統維護':a.tag===c).sort((a,b)=>b.date.localeCompare(a.date)).map(a=>a.id);
          await p.waitForFunction(({c,n})=>document.querySelector('[data-article-category="'+c+'"]').getAttribute('aria-pressed')==='true'&&document.querySelectorAll('[data-article-id]').length===n,{c,n:expected.length});
          const ids=await p.locator('[data-article-id]').evaluateAll(x=>x.map(a=>a.dataset.articleId));assert.deepEqual(ids,expected,engine+' '+width+' '+c);
          const layout=await p.evaluate(()=>({root:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth,buttons:[...document.querySelectorAll('.editorial-filters button')].every(x=>x.scrollWidth<=x.clientWidth+1&&x.scrollHeight<=x.clientHeight+1),railCount:document.querySelectorAll('nav[aria-label="浮動快捷連結"] a').length,railVisible:!!document.querySelector('nav[aria-label="浮動快捷連結"]')?.getBoundingClientRect().width,featureWidth:document.querySelector('.editorial-feature')?.getBoundingClientRect().width,filterWidth:document.querySelector('.editorial-filters')?.getBoundingClientRect().width,cards:[...document.querySelectorAll('.editorial-card-title,.editorial-card-excerpt,.editorial-card-meta,.editorial-read')].every(x=>x.scrollWidth<=x.clientWidth+2||getComputedStyle(x).display==='inline')}));
          assert.equal(layout.root<=layout.viewport+1,true,engine+' '+width+' root overflow '+c);
          assert.ok(layout.buttons&&layout.cards&&layout.railVisible&&layout.railCount===4,engine+' '+width+' clipping/rail '+c);
          if(width<500){assert.ok(layout.filterWidth>=width-28,JSON.stringify(layout));if(layout.featureWidth)assert.ok(layout.featureWidth>=width-28,JSON.stringify(layout));}
        }
        // The owner's long services headline is the exact regression: the
        // card now extends to the paper's edge while important title glyphs stay clear of shortcut buttons.
        await p.locator('[data-article-category="服務資訊"]').click();
        const service=p.locator('[data-article-id="service-social-content-design-20261231"]');await service.waitFor();
        await p.evaluate(()=>window.scrollTo(0,0));await p.evaluate(()=>document.fonts.ready);
        const serviceHeading=await service.evaluate(card=>{const h=card.querySelector('.editorial-card-title'),r=h.getBoundingClientRect(),range=document.createRange();range.selectNodeContents(h);const lineRects=[...range.getClientRects()].filter(x=>x.width>1&&x.height>1),rows=new Set(lineRects.map(x=>Math.round(x.top)));const buttons=[...document.querySelectorAll('nav[aria-label="浮動快捷連結"] a')].map(x=>x.getBoundingClientRect());return{text:h.textContent,width:r.width,lines:Math.round(h.clientHeight/parseFloat(getComputedStyle(h).lineHeight)),aligned:getComputedStyle(h).textAlign,font:parseFloat(getComputedStyle(h).fontSize),cardWidth:card.getBoundingClientRect().width,titleOverRail:lineRects.some(a=>buttons.some(b=>a.right>b.left+1&&a.left<b.right-1&&a.bottom>b.top+1&&a.top<b.bottom-1))}});
        assert.match(serviceHeading.text,/社群設計/);assert.equal(serviceHeading.aligned,'left');assert.ok(serviceHeading.font>=20&&serviceHeading.lines<=(width===320?4:3),JSON.stringify(serviceHeading));assert.equal(serviceHeading.titleOverRail,false,JSON.stringify(serviceHeading));
                const listAlign=await p.evaluate(()=>[...document.querySelectorAll('.editorial-card')].slice(0,3).map(c=>({title:getComputedStyle(c.querySelector('.editorial-card-title')).textAlign,meta:getComputedStyle(c.querySelector('.editorial-card-meta')).justifyContent,summary:getComputedStyle(c.querySelector('.editorial-card-excerpt')).textAlign,read:getComputedStyle(c.querySelector('.editorial-read')).textAlign})));assert.ok(listAlign.every(a=>a.title==='left'&&['flex-start','start'].includes(a.meta)&&a.summary==='left'&&a.read==='left'),JSON.stringify(listAlign));
        assert.equal(await p.locator('.editorial-section-title').first().evaluate(x=>getComputedStyle(x).textAlign),'left');assert.ok(await p.locator('.editorial-filters button').evaluateAll(x=>x.every(b=>getComputedStyle(b).textAlign==='left')));
 if(width<500){assert.ok(serviceHeading.cardWidth>=width-28);assert.ok(serviceHeading.width>=serviceHeading.cardWidth-30)}
        if(engine==='chromium')await p.screenshot({path:dest+'/article-wide-services-light-'+width+'.png'});
        console.log('ARTICLE FEATURE WIDTH',engine,width,JSON.stringify(serviceHeading));
        await p.locator('[data-article-category="最新語錄"]').click();await p.locator('.editorial-row').first().waitFor();
        const fonts=await p.evaluate(()=>{const h=document.querySelector('.editorial-row .editorial-card-title'),body=document.querySelector('.editorial-card-excerpt'),date=document.querySelector('.editorial-card-meta'),cat=document.querySelector('.editorial-filters button'),read=document.querySelector('.editorial-row .editorial-read');return{heading:getComputedStyle(h).fontFamily,body:getComputedStyle(body).fontFamily,headingSize:parseFloat(getComputedStyle(h).fontSize),bodySize:parseFloat(getComputedStyle(body).fontSize),dateSize:parseFloat(getComputedStyle(date).fontSize),catSize:parseFloat(getComputedStyle(cat).fontSize),readSize:parseFloat(getComputedStyle(read).fontSize)}});
        assert.match(story.h,/^"Aifeiler Round"/);assert.match(story.b,/^"Aifeiler Round"/);
        assert.match(fonts.heading,/^"Aifeiler Round"/);assert.match(fonts.body,/^"Aifeiler Round"/);
        assert.ok(fonts.headingSize>=18&&fonts.bodySize>=15&&fonts.dateSize>=13&&fonts.catSize>=14&&fonts.readSize>=14,JSON.stringify(fonts));
        const hero=p.locator('.editorial-feature img');await hero.evaluate(async x=>{await x.decode()});assert.equal(await hero.evaluate(x=>getComputedStyle(x).objectFit),'contain');
        await p.evaluate(()=>window.scrollTo(0,0));await p.evaluate(()=>document.fonts.ready);if(engine==='chromium')await p.screenshot({path:dest+'/article-editorial-light-'+width+'.png'});
        const card=p.locator('[data-article-id="quote-new-year-bloom-20261231"]');await card.click();const dialog=p.getByRole('dialog');await dialog.waitFor();assert.match(p.url(),/article=quote-new-year-bloom-20261231/);
        const original=records.find(a=>a.id==='quote-new-year-bloom-20261231');
        assert.deepEqual(await dialog.locator('.editorial-dialog-prose p').allTextContents(),Array.from(original.body));
        const details=await dialog.evaluate(d=>{const p=d.querySelector('.editorial-dialog-prose p'),h=d.querySelector('h2');return{font:getComputedStyle(p).fontFamily,heading:getComputedStyle(h).fontFamily,body:parseFloat(getComputedStyle(p).fontSize),line:parseFloat(getComputedStyle(p).lineHeight),pAlign:getComputedStyle(p).textAlign,hAlign:getComputedStyle(h).textAlign,detailWidth:d.clientWidth,scroll:d.scrollWidth}});
        assert.match(details.font,/^"Aifeiler Round"/);assert.match(details.heading,/^"Aifeiler Round"/);assert.ok(details.body>=16&&details.line/details.body>=1.8&&details.pAlign==='center'&&details.hAlign==='center'&&details.scroll<=details.detailWidth+1,JSON.stringify(details));
        const img=dialog.locator('.editorial-detail-image img').first();await img.evaluate(async x=>{x.loading='eager';await x.decode()});assert.equal(await img.evaluate(x=>getComputedStyle(x).objectFit),'contain');
        if(engine==='chromium')await p.screenshot({path:dest+'/article-editorial-detail-'+width+'.png'});await dialog.locator('.editorial-dialog-prose').scrollIntoViewIfNeeded();if(engine==='chromium')await p.screenshot({path:dest+'/article-editorial-prose-'+width+'.png'});
        await dialog.getByRole('button',{name:'分享文章'}).click();await p.waitForFunction(()=>window.__articleShare?.url?.includes('article=quote-new-year-bloom-20261231'));assert.equal((await p.evaluate(()=>window.__articleShare)).url,'https://www.aifeiler-design.com/works/?article=quote-new-year-bloom-20261231');
        await p.getByRole('button',{name:'關閉文章'}).click();assert.equal(await dialog.count(),0);assert.ok(!p.url().includes('article='));
        await p.getByRole('button',{name:'切換成暗色系'}).click();await p.waitForFunction(()=>!document.documentElement.hasAttribute('data-theme')&&localStorage.getItem('aifeiler.theme.v2')==='dark');
        await p.evaluate(()=>window.scrollTo(0,0));if(engine==='chromium')await p.screenshot({path:dest+'/article-editorial-dark-'+width+'.png'});
        await p.locator('[data-article-category="服務資訊"]').click();await p.locator('[data-article-id="service-social-content-design-20261231"]').waitFor();await p.evaluate(()=>window.scrollTo(0,0));if(engine==='chromium')await p.screenshot({path:dest+'/article-wide-services-dark-'+width+'.png'});await p.locator('[data-article-category="最新語錄"]').click();
        await card.click();await dialog.waitFor();assert.equal(await dialog.evaluate(d=>getComputedStyle(d).backgroundColor),'rgb(37, 41, 64)');
        await p.getByRole('button',{name:'關閉文章'}).click();
        await p.goto(base+'/works/?category='+encodeURIComponent('服務資訊')+'&article=service-line-official-account-design-20261231',{waitUntil:'domcontentloaded'});await dialog.waitFor();assert.equal(await dialog.locator('a[href="https://lin.ee/uOHsP7k"]').count(),2);
        await p.getByRole('button',{name:'關閉文章'}).click();
        await p.goto(base+'/works/?category=maintenance',{waitUntil:'domcontentloaded'});await p.locator('.editorial-maintenance-row').first().click();await dialog.waitFor();assert.ok(await dialog.locator('ol li').count()>0);await p.getByRole('button',{name:'關閉文章'}).click();

        const articleNight=await p.locator('.article-editorial').evaluate(el=>getComputedStyle(el).backgroundColor);
        assert.equal(articleNight,'rgb(17, 23, 46)');
        await p.goto(base+'/works/catalog/',{waitUntil:'domcontentloaded'});await p.locator('[data-catalog-list-section]').waitFor();
        const catalogTheme=await p.evaluate(()=>{const doc=document.documentElement,page=document.querySelector('[data-catalog-page]'),list=document.querySelector('[data-catalog-list-section]'),card=list.querySelector('[aria-label="商品一覽"] > a'),stars=list.querySelector('.bg-stars');const read=()=>({page:getComputedStyle(page).backgroundColor,list:getComputedStyle(list).backgroundColor,card:getComputedStyle(card).backgroundColor,stars:!!stars&&getComputedStyle(stars).display!=='none'});doc.dataset.theme='light';const light=read();doc.dataset.theme='dark';const dark=read();return {light,dark}});
        assert.equal(catalogTheme.dark.page,articleNight);assert.equal(catalogTheme.dark.list,articleNight);assert.equal(catalogTheme.light.page,'rgb(253, 249, 240)');assert.equal(catalogTheme.light.list,'rgb(253, 249, 240)');assert.equal(catalogTheme.dark.card,catalogTheme.light.card);assert.ok(catalogTheme.dark.stars&&catalogTheme.light.stars);
        if(width===390||width===1280){await p.locator('[data-catalog-list-section]').scrollIntoViewIfNeeded();await p.screenshot({path:dest+'/catalog-clean-night-'+engine+'-'+width+'.png'});}
        console.log('CATALOG CLEAN NIGHT BACKGROUND',engine,width,'PASS',JSON.stringify(catalogTheme));
        await p.goto(base+'/soul-companion/',{waitUntil:'domcontentloaded'});await p.locator('.soul-companion').waitFor();await p.getByRole('tablist',{name:'心靈陪伴功能'}).waitFor();
        const soulTheme=await p.evaluate(()=>{const root=document.documentElement,main=document.querySelector('.soul-companion'),hero=main.querySelector('.soul-intro');const read=()=>({background:getComputedStyle(main).backgroundColor,image:getComputedStyle(main).backgroundImage,size:getComputedStyle(main).backgroundSize,hero:getComputedStyle(hero).backgroundColor,card:getComputedStyle(main).getPropertyValue('--soul-card').trim(),edge:getComputedStyle(main).getPropertyValue('--soul-edge').trim()});root.dataset.theme='light';const light=read();root.dataset.theme='dark';const dark=read();return{light,dark}});
        assert.equal(soulTheme.dark.background,articleNight);assert.equal(soulTheme.dark.hero,articleNight);assert.equal(soulTheme.dark.size,'140px 190px, 173px 213px');assert.match(soulTheme.dark.image,/radial-gradient/);assert.equal(soulTheme.dark.card,'#30294f');assert.equal(soulTheme.dark.edge,'#88749b');assert.equal(soulTheme.light.background,'rgb(245, 236, 222)');assert.equal(soulTheme.light.hero,'rgb(248, 239, 225)');assert.equal(soulTheme.light.card,'#fff9ed');assert.equal(soulTheme.light.edge,'#d3bf9f');assert.equal(await p.getByRole('tablist',{name:'心靈陪伴功能'}).getByRole('tab').count(),3);
        if(width===390||width===1280)await p.screenshot({path:dest+'/soul-clean-night-'+engine+'-'+width+'.png'});
        console.log('SOUL CLEAN NIGHT BACKGROUND',engine,width,'PASS',JSON.stringify(soulTheme));
        assert.deepEqual(failures,[]);console.log('ARTICLE EDITORIAL',engine,width,'PASS',JSON.stringify({fonts,details,counts:Object.fromEntries(CATS.map(c=>[c,records.filter(a=>c==='全部文章'?a.tag!=='系統維護':a.tag===c).length]))}));await p.close();
      }
    }finally{await b.close()}
  }
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>http.close());