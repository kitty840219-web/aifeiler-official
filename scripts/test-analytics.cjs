const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),{webcrypto}=require('node:crypto');
const code=fs.readFileSync('public/analytics.js','utf8');
const delay=()=>new Promise(r=>setImmediate(r));
function sandbox(url,referrer='',opts={}){
 let loc=new URL(url);const calls=[],events={},store=new Map();
 const document={referrer,readyState:'complete',querySelectorAll:()=>[],addEventListener:(n,fn)=>(events[n]??=[]).push(fn)};
 class Element{constructor(href){this.href=href}closest(s){return s==='a[href]'?this:null}hasAttribute(){return false}}
 const ctx={get location(){return loc},document,Element,URL,URLSearchParams,crypto:webcrypto,navigator:{userAgent:'Mozilla iPhone',...opts},window:null,
 localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},
 history:{pushState:(_s,_t,to)=>{loc=new URL(to,loc)},replaceState:(_s,_t,to)=>{loc=new URL(to,loc)}},
 setTimeout:f=>{f();return 1},clearTimeout(){},addEventListener:(n,fn)=>(events[n]??=[]).push(fn),
 fetch:async(url,o)=>{calls.push({url,o,data:JSON.parse(o.body)});return {ok:true}}};
 ctx.window=ctx;ctx.top=ctx;ctx.self=ctx;
 vm.runInNewContext(code,ctx);
 return {ctx,calls,events,store,Element};
}
(async()=>{
const q=sandbox('https://www.aifeiler-design.com/works/?from=private-name&utm_source=official-line','https://example.com/search?secret=value');
assert.equal(q.calls.length,1);
const initial=q.calls[0].data;assert.equal(initial.path,'/works/');assert.equal(initial.source,'official-line');assert.equal(initial.device,'iphone');
assert(!JSON.stringify(initial).includes('private-name'));assert(!JSON.stringify(initial).includes('secret=value'));assert.equal(q.calls[0].o.credentials,'omit');
q.ctx.history.pushState({},'','/works/?article=quote-new-year-bloom-20261231&from=another-secret');
assert.equal(q.calls.length,2);assert.equal(q.calls[1].data.event,'article_open');assert.equal(q.calls[1].data.source,'website');assert.equal(q.calls[1].data.visitor,initial.visitor);
q.ctx.history.replaceState({},'','/works/?article=quote-new-year-bloom-20261231&from=yet-another-secret');assert.equal(q.calls.length,2);
for(const fn of q.events.click)fn({target:new q.Element('https://lin.ee/uOHsP7k'),isTrusted:true,button:0});await delay();
assert.equal(q.calls.length,3);assert.equal(q.calls[2].data.action,'line');assert.equal(q.calls[2].data.viewId,q.calls[1].data.viewId);
q.ctx.history.pushState({},'','/works/catalog/custom-web-design/');assert.equal(q.calls[3].data.event,'product_view');
assert.equal(sandbox('https://www.aifeiler-design.com/', '',{globalPrivacyControl:true}).calls.length,0);
assert.equal(sandbox('https://www.aifeiler-design.com/', '',{doNotTrack:'1'}).calls.length,0);
assert.equal(sandbox('https://www.aifeiler-design.com/', '',{webdriver:true}).calls.length,0);
assert.equal(sandbox('https://wrong.test/').calls.length,0);
assert.equal(sandbox('https://www.aifeiler-design.com/works/?embed=1').calls.length,0);
const ref=sandbox('https://www.aifeiler-design.com/','https://www.threads.net/test?private=1');assert.equal(ref.calls[0].data.source,'threads');
assert.equal(sandbox('https://www.aifeiler-design.com/?utm_source=private-input').calls[0].data.source,'direct');
console.log('Analytics browser script VM: safe origin, no full URL/from/input, known routes, opt-out signals, no CI events, page/linked click, source and device enum PASS');
})().catch(e=>{console.error(e);process.exit(1)});
