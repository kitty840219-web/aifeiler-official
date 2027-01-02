/* First-party anonymous analytics; no third-party advertising, full URL or input capture. */
(()=>{'use strict';
const HOSTS=new Set(['www.aifeiler-design.com','aifeiler-design.com']);
if(!HOSTS.has(location.hostname)||navigator.webdriver||window.__aifeilerAnalytics||window.top!==window.self)return;
window.__aifeilerAnalytics=true;
const prefs='aifeiler-analytics-optout-v1',key='aifeiler-anonymous-browser-v1';
const paths=new Set(["/","/tarot/","/about/","/accounting/","/ask/","/contact/","/daily-quote/","/forest-adventure/","/games/baseball/","/games/breakout/","/games/cricket/","/games/garden/","/games/gnomes/","/games/half-moon/","/games/halloween/","/games/island/","/games/maze/","/games/memory/","/games/mines/","/games/ocean-memory/","/games/","/games/pani-puri/","/games/petanque/","/games/platform/","/games/pony/","/games/popcorn/","/games/snake/","/games/solitaire/","/games/stars/","/games/tic-tac-toe/","/games/tiles/","/horoscope/","/learn/characters/","/learn/dialogue/","/learn/idioms/","/learn/","/learn/reading/","/learn/sentences/","/learn/spelling/","/line-guide/","/phone-cases/","/portfolio/","/pricing/","/shop/","/story/","/videos/","/website-collaboration/","/works/catalog/","/works/","/demo/web-design/architecture/","/demo/web-design/coffee/","/demo/web-design/shop/","/demo/web-design/wellness/","/demo/web-design/portfolio/","/demo/web-design/travel/","/forest-game/","/forest-game/level2/","/forest-game/level3/","/forest-game/level4/","/forest-game/level5/","/forest-game/level6/","/forest-game/level7/","/new-year-2027/"]),articles=new Set(["quote-new-year-bloom-20261231","service-social-content-design-20261231","service-custom-record-card-20261231","service-line-official-account-design-20261231","service-custom-web-design-20261231","quote-sorrow-seed","mv-dance-together","quote-mountain-strength","quote-embrace-yourself","quote-quiet-after-the-crowds","quote-plant-flowers","quote-own-colors","quote-winter-solstice","mv-before-the-fireworks","quote-moonlit-studio","quote-steadfast-love","quote-changing-skies","quote-fading-affection","outsourcing-design-video-pricing-update","november-tarot-birthday-returning-event","interactive-website-launch","games-learning-daily-quote-launch","services-six-aifeiler","quote-meaningful-encounters","short-others-cant-you-can","mv-old-home-new-life","mv-i-miss-you","mv-journey-to-kindness","mv-only-stay-for-you","mv-for-those-who-smile","mv-light-in-darkness","short-pink-dinosaur-at-work","short-you-are-a-rabbit","short-who-would-you-save","short-dont-ask-partner-to-change","short-i-think-he-likes-me","short-personal-tarot-booking","short-xiaoai-understands-your-mood","short-novel-transmigration-ep2-part1","short-novel-transmigration-ep1-part2","short-novel-transmigration-ep1-part1","short-happy-together","short-turning-into-mango","short-rational-hurt","abby-siye-character-introduction","quote-redefining-adulthood","quote-clear-eyes-calm-heart","quote-nothing-to-lose","line-brand-collaboration-2025","custom-crystal-bracelet-2025","custom-wine-label-2025","lucky-plants-2025","qixi-video-offer-2025","phone-cases-2026","love-stickers-launch","graphic-design-service","ai-video-earlybird","tarot-referral-campaign","line-account-service","line-tarot-guide","brand-song-course","claude-teacher-prep-tool","ai-web-design-service-launch","quote-failure-first-step","quote-accepting-goodbye","quote-life-is-change","quote-kindness-with-edges","quote-cherish-understanding","quote-last-dignity","quote-strong-by-enduring","quote-comfort-zone","quote-workplace-chess","quote-solitude","quote-distant-admiration","quote-not-perfect","quote-after-levels-bloom","quote-grateful-today","quote-tide-in-heart","quote-hidden-cracks","quote-tide-and-warmth","quote-cocoon","ivy-digital-portfolio","accounting-helper-launch","service-rate-card-launch","tarot-service-menu-launch","tarot-testimonials-update","quote-new-beginning","quote-no-one-wins","quote-tenderness-and-indifference","quote-countdown-to-leaving","quote-let-time-answer","quote-facing-truth","quote-mature-reunion","quote-push-away-but-reluctant","quote-different-temperatures","quote-choose-happiness","quote-heart-shell","quote-new-year-gentleness","quote-right-place","system-maintenance-2026-11-19","system-maintenance-2026-11-12","system-maintenance-2026-11-11","system-maintenance-2026-11-10","system-maintenance-2026-11-09","system-maintenance-2026-10-26","system-maintenance-2026-10-24","system-maintenance-2026-10-23","system-maintenance-2026-09-14","system-maintenance-2026-09-12","system-maintenance-2026-09-11","system-maintenance-2026-09-10","system-maintenance-2026-09-05","system-maintenance-2026-09-04","system-maintenance-2026-09-03","system-maintenance-2026-08-30","system-maintenance-2026-08-29","system-maintenance-2026-08-28","system-maintenance-2026-08-27"]),products=new Set(["custom-web-design","line-official-account-design","custom-record-card","social-content-design","ai-game-website-ebook","notebook","notebook-small","pencil","key-leather","painting","luggage24","key-acrylic","bag","key-round-leather","lunch","pillow","tag","key-wood","tote","curtain","umbrella","cards","key-rect-acrylic","duvet","luggage28","passport","umbrella-auto","slow-key","slow-badge","slow-tag","phone15pro"]);
const sourceSet=new Set(['google','facebook','instagram','threads','youtube','dcard','line','official-line','website','other','unknown','direct']);
const endpoint='https://aifeiler-ask-xiaoai.kitty840219.chatgpt.site/api/analytics-event';
function opted(){try{return navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window.doNotTrack==='1'||localStorage.getItem(prefs)==='1'}catch{return true}}
function getId(){try{let x=localStorage.getItem(key);if(!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(x||'')){x=crypto.randomUUID();localStorage.setItem(key,x)}return x}catch{return null}}
function route(){
 const p=location.pathname.endsWith('/')?location.pathname:location.pathname+'/';
 const q=new URLSearchParams(location.search);
 // Private/preview embedded work never contributes. Never read the 'from' query.
 if(q.get('embed')==='1'||q.get('game')==='preview'||q.get('preview')==='1')return null;
 if(p==='/works/'){const id=q.get('article');if(id&&articles.has(id))return {path:'/works/?article='+id,event:'article_open'}}
 const match=p.match(/^\/works\/catalog\/([a-zA-Z0-9_-]+)\/$/);
 if(match&&products.has(match[1]))return {path:p,event:'product_view'};
 return paths.has(p)?{path:p,event:'page_view'}:null;
}
function hostType(host){
 const is=h=>host===h||host.endsWith('.'+h);
 if(HOSTS.has(host))return 'website';
 if(/(^|\.)google\.[a-z.]+$/.test(host))return 'google';
 if(is('facebook.com')||is('fb.com')||is('fb.me'))return 'facebook';
 if(is('instagram.com'))return 'instagram';
 if(is('threads.net')||is('threads.com'))return 'threads';
 if(is('youtube.com')||is('youtu.be'))return 'youtube';
 if(is('dcard.tw'))return 'dcard';
 if(is('line.me')||is('lin.ee')||is('line-apps.com'))return 'line';
 return 'other';
}
let first=true;
function getSource(){
 if(!first)return 'website';
 const val=(new URLSearchParams(location.search).get('utm_source')||'').toLowerCase();
 const utm={'facebook':'facebook','instagram':'instagram','threads':'threads','youtube':'youtube','dcard':'dcard','line':'line','official-line':'official-line','official_line':'official-line','google':'google'};
 if(Object.hasOwn(utm,val))return utm[val];
 if(!document.referrer)return 'direct';
 try{return hostType(new URL(document.referrer).hostname.toLowerCase())}catch{return 'unknown'}
}
function getDevice(){
 const u=navigator.userAgent||'';
 if(/iPhone|iPod/i.test(u))return 'iphone';
 if(/iPad/i.test(u)||(/Macintosh/i.test(u)&&navigator.maxTouchPoints>1))return 'ipad';
 if(/Android/i.test(u))return 'android';
 if(/Windows|Macintosh|X11|Linux|CrOS/i.test(u))return 'desktop';
 return u?'other':'unknown';
}
function send(data){return fetch(endpoint,{method:'POST',mode:'cors',credentials:'omit',keepalive:true,cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}).then(r=>r.ok).catch(()=>false);}
let current=null,last=null,timer;
function observe(){clearTimeout(timer);timer=setTimeout(()=>{
 if(opted()){current=null;return}const target=route();if(!target){current=null;last=null;return}
 if(last===target.path)return;
 const visitor=getId();if(!visitor)return;
 last=target.path;
 const id=crypto.randomUUID(),source=getSource(),device=getDevice();first=false;
 const data={v:1,...target,viewId:id,eventId:id,visitor,source,device};
 current={data,sent:send(data)};
},120)}
for(const name of ['pushState','replaceState']){const orig=history[name];history[name]=function(...args){const ret=orig.apply(this,args);observe();return ret}}
addEventListener('popstate',observe);addEventListener('pageshow',observe);
function action(a){
 let u;try{u=new URL(a.href,location.origin)}catch{return null}if(u.protocol!=='https:')return null;
 const h=u.hostname.toLowerCase(),t=hostType(h);
 if(HOSTS.has(h)){if(u.pathname.startsWith('/demo/web-design/'))return 'demo';if(u.pathname.startsWith('/contact/'))return 'contact';return a.hasAttribute('download')?'download':null;}
 if(t==='line'||t==='facebook'||t==='instagram'||t==='threads'||t==='youtube'||t==='dcard')return t;
 if(h==='shopee.tw'||h.endsWith('.shopee.tw'))return 'shopee';
 return null;
}
document.addEventListener('click',e=>{if(!e.isTrusted||opted()||!current||e.button>0)return;const a=e.target instanceof Element?e.target.closest('a[href]'):null;if(!a)return;const type=action(a);if(!type)return;const v=current;v.sent.then(ok=>{if(ok&&!opted())send({...v.data,event:'outbound_click',eventId:crypto.randomUUID(),action:type})})},true);
function updatePreference(){document.querySelectorAll('[data-analytics-optout]').forEach(btn=>{btn.textContent=opted()?'匿名統計已停用':'停用匿名統計';btn.setAttribute('aria-pressed',String(opted()))})}
document.addEventListener('click',e=>{const btn=e.target instanceof Element?e.target.closest('[data-analytics-optout]'):null;if(!btn)return;try{if(localStorage.getItem(prefs)==='1'){localStorage.removeItem(prefs);last=null;observe()}else {localStorage.setItem(prefs,'1');localStorage.removeItem(key);current=null;last=null}}catch{}updatePreference()});
addEventListener('aifeiler-analytics-preference-refresh',updatePreference);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{observe();updatePreference()},{once:true});else{observe();updatePreference()}
})();