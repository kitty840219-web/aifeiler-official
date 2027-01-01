(() => {
'use strict';
const root=document.getElementById('fxBankDirectory');
if(!root)return;
const node=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
function link(label,url){const parsed=new URL(url);if(parsed.protocol!=='https:')throw Error('Invalid official link');const a=node('a',label+' ↗');a.href=parsed.href;a.target='_blank';a.rel='noopener noreferrer';return a}
window.fxDirectoryPromise=fetch(new URL('data/fx-bank-directory.json',document.baseURI),{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Bank directory unavailable');return r.json()});
async function render(){
 const msg=node('p','正在讀取官方銀行查詢名錄…','fx-dir-note');root.replaceChildren(msg);
 try {
  const data=await window.fxDirectoryPromise;if(data.version!==1||!Array.isArray(data.banks))throw Error('Invalid directory');
  const others=data.banks.filter(b=>b.mode==='link-only');
  const input=node('input');input.type='search';input.placeholder='搜尋銀行名稱或代碼';input.setAttribute('aria-label','搜尋銀行名稱或代碼');
  const count=node('p','','fx-dir-note');count.setAttribute('role','status');
  const grid=node('div','','fx-dir-grid');
  function draw(){
   const keyword=input.value.trim().toLowerCase();
   const list=others.filter(b=>[b.code,b.name,b.scope].join(' ').toLowerCase().includes(keyword));
   count.textContent='官方查詢入口 '+list.length+' / '+others.length+' 個（不列入匯率排行）';
   grid.replaceChildren(...list.map(b=>{
    const card=node('article','','fx-dir-card');
    card.append(node('strong',b.code+' '+b.name),node('span',b.scope,'fx-dir-chip'),node('p',b.note,'fx-dir-note'),link('前往官方查詢',b.url));
    return card;
   }));
   if(!list.length)grid.append(node('p','找不到符合的銀行。'));
  }
  input.addEventListener('input',draw);draw();
  const desc=node('p',data.description,'fx-dir-note');
  const sources=node('div','','fx-dir-sources');sources.append(node('strong','查詢更多金融機構'));
  for(const s of data.sources)sources.append(link(s.name,s.url));
  root.replaceChildren(desc,input,count,grid,sources);
 }catch(e){msg.textContent='銀行名錄暫時無法載入，請由銀行公會官方網站查詢。';root.append(link('銀行公會查詢','https://www.ba.org.tw/accessibilityRelated/index?cid=1'))}
}
render();
})();
