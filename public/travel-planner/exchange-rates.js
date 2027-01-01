/* Bank-quoted amounts only. Rates are TWD per foreign currency unit. */
(() => {
'use strict';
const $=id=>document.getElementById(id), panel=$('fxPanel'); if(!panel)return;
// Native details/summary supplies pointer and keyboard disclosure semantics.
const toggle=$('fxToggle'),toggleText=$('fxToggleText');
function syncDisclosure(){if(toggle)toggle.setAttribute('aria-expanded',String(panel.open));if(toggleText)toggleText.textContent=panel.open?'收合比較':'展開比較'}
panel.addEventListener('toggle',syncDisclosure);syncDisclosure();

const names={TWD:'新台幣',JPY:'日圓',USD:'美元',KRW:'韓元',EUR:'歐元',GBP:'英鎊',CNY:'人民幣',HKD:'港幣',THB:'泰銖',SGD:'新加坡幣',VND:'越南盾',AUD:'澳幣',CAD:'加拿大幣',NZD:'紐元',CHF:'瑞士法郎',MYR:'馬來幣',PHP:'菲律賓披索',IDR:'印尼盾',SEK:'瑞典克朗',ZAR:'南非幣'};
const official={bot:'https://rate.bot.com.tw/xrt/',land:'https://rate.landbank.com.tw/zh-TW/Foreign/',tbb:'https://www.tbb.com.tw/zh-tw/personal/deposits/inquiry/exchange-rate/current',hwa:'https://www.hwataibank.com.tw/personal/rate01-01/',entie:'https://aebanking.entiebank.com.tw/AccessibleWebBank/exchangeRate',feib:'https://ebank.feib.com.tw/APPMBK/FinancialInfo/exchangeRate'};
const keys=['cashBuy','cashSell','spotBuy','spotSell'], labels=['現鈔買入','現鈔賣出','即期買入','即期賣出'];
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const validRate=x=>typeof x==='number'&&Number.isFinite(x)&&x>0;
const stamp=x=>{if(!x)return '未記錄';const d=new Date(x);if(!Number.isFinite(+d))return '未記錄';return new Intl.DateTimeFormat('zh-TW',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(d)};
const rateFmt=x=>validRate(x)?x.toLocaleString('en-US',{useGrouping:false,minimumFractionDigits:2,maximumFractionDigits:8}):'—';
const money=(n,c)=>Number.isFinite(n)?n.toLocaleString('zh-TW',{maximumFractionDigits:['JPY','KRW','VND','IDR','TWD'].includes(c)?0:2})+' '+c:'—';
let current=null, serial=0, directory=[];
function validate(data){if(data?.version!==1||!Array.isArray(data.banks)||!data.checkedAt||!Number.isFinite(+new Date(data.checkedAt)))throw Error('bad fx data');
 let seen=new Set();for(const b of data.banks){if(!official[b.id]||seen.has(b.id)||b.source!==official[b.id]||!b.rates||!b.quoteAt||!Number.isFinite(+new Date(b.quoteAt))||!['ok','failed','manual'].includes(b.status))throw Error('bad bank');
 if(['hwa','entie','feib'].includes(b.id)&&(!b.sourceTimes||!['spot','cash'].every(m=>Number.isFinite(+new Date(b.sourceTimes[m])))))throw Error('missing source timestamps');
 seen.add(b.id);for(const [c,row] of Object.entries(b.rates)){if(!names[c]||c==='TWD'||!keys.every(k=>row[k]===null||validRate(row[k]))||['cash','spot'].some(mode=>validRate(row[mode+'Buy'])&&validRate(row[mode+'Sell'])&&row[mode+'Buy']>row[mode+'Sell']))throw Error('bad quote')}}
 if(seen.size!==Object.keys(official).length)throw Error('missing banks');return data}
function calculate(bank,from,to,mode,amount){if(!bank||from===to||!Number.isFinite(amount)||amount<0)return null;
 const buy=from==='TWD'?1:bank.rates[from]?.[mode+'Buy'],sell=to==='TWD'?1:bank.rates[to]?.[mode+'Sell'];
 if(!validRate(buy)||!validRate(sell))return null;const n=amount*buy/sell;return Number.isFinite(n)?{n,buy,sell,cross:from!=='TWD'&&to!=='TWD'}:null}
function populate(){let bank=$('fxBank').value||'land',from=$('fxFrom').value||'TWD',to=$('fxTo').value||'JPY';
 const actual=current.banks.map(b=>'<option value="'+esc(b.id)+'">'+esc(b.name)+'</option>').join('');
 const others=directory.map(b=>'<option value="dir-'+esc(b.code)+'">'+esc(b.name)+'（官網查詢）</option>').join('');
 $('fxBank').innerHTML='<optgroup label="已接入參考匯率">'+actual+'</optgroup>'+(others?'<optgroup label="官方查詢・未接入匯率">'+others+'</optgroup>':'');
 $('fxBank').value=bank;if(!$('fxBank').value)$('fxBank').value='land';
 const currencies=Object.keys(names).map(c=>'<option value="'+c+'">'+esc(names[c])+' '+c+'</option>').join('');for(const id of ['fxFrom','fxTo'])$(id).innerHTML=currencies;$('fxFrom').value=from;$('fxTo').value=to}
function show(sourceFallback=false){
 if(!current)return;
 const selected=$('fxBank').value, bank=current.banks.find(b=>b.id===selected),other=directory.find(b=>'dir-'+b.code===selected),from=$('fxFrom').value,to=$('fxTo').value,mode=$('fxMode').value;
 const raw=$('fxAmount').value, amount=raw===''?NaN:Number(raw), r=calculate(bank,from,to,mode,amount);
 const stale=Date.now()-new Date(current.checkedAt).getTime()>3*3600000;
 const latest=current.banks.map(b=>b.retrievedAt).filter(x=>x&&Number.isFinite(+new Date(x))).sort((a,b)=>+new Date(b)-+new Date(a))[0];$('fxLastUpdate').textContent='最後成功更新：'+stamp(latest)+' ｜ 最後檢查：'+stamp(current.checkedAt)+'（台灣時間）'+(sourceFallback?'｜站內備份':stale?'｜資料可能未及刷新':'');
 $('fxBankLink').href=bank?official[bank.id]:other?.url||'https://www.ba.org.tw/accessibilityRelated/index?cid=1';
 const quoteTime=b=>b?.sourceTimes?((b.id==='feib'?'官方查詢：即期 '+stamp(b.sourceTimes.spot)+'／現鈔 '+stamp(b.sourceTimes.cash):b.quoteKind+' '+stamp(b.sourceTimes[mode]))):(b?.quoteKind+' '+stamp(b?.quoteAt));
 if(other){$('fxResult').innerHTML='<span>預估可換得・'+esc(other.name)+'</span><strong>—</strong><small>本站未接入該銀行匯率，請前往官方查詢。</small>';$('fxFormula').textContent=other.note;} else if(bank){
 $('fxResult').innerHTML='<span>預估可換得・'+esc(bank.name)+'</span><strong>'+(r?esc(money(r.n,to)):'—')+'</strong><small>'+esc(from===to?'請選擇不同幣別':!Number.isFinite(amount)?'請輸入有效金額':!r?'此銀行尚無所需匯率':quoteTime(bank))+'</small>';
 $('fxFormula').textContent=from===to?'請選擇不同幣別。':!r?'相關牌告未提供或金額無效時，不推測匯率。':r.cross?'交叉試算：先依 '+from+' 銀行買入 '+rateFmt(r.buy)+' 換算台幣，再依 '+to+' 銀行賣出 '+rateFmt(r.sell)+' 換算；非銀行直接外幣交易價。':from==='TWD'?'台幣金額 ÷ 銀行'+(mode==='cash'?'現鈔':'即期')+'賣出 '+rateFmt(r.sell)+'；未含費用。':'外幣金額 × 銀行'+(mode==='cash'?'現鈔':'即期')+'買入 '+rateFmt(r.buy)+'；未含費用。';
 } else {$('fxResult').innerHTML='<span>預估可換得</span><strong>—</strong>';$('fxFormula').textContent='請選擇銀行。';}
 const codes=[...new Set([from,to].filter(c=>c!=='TWD'))];
 $('fxCompare').innerHTML=current.banks.map(b=>{const rr=calculate(b,from,to,mode,amount);const note=b.status==='manual'?'自動取值暫停，保留核實快照':b.blocked?'官方限制自動存取・已停止更新、保留最後資料':b.status==='failed'?'更新未成功・保留最後資料':'最近擷取 '+stamp(b.retrievedAt);
 return '<article class="fx-bank-row '+(b.id===bank?.id?'chosen':'')+'" data-fx-bank="'+esc(b.id)+'"><div class="fx-bank-top"><b>'+esc(b.name)+'</b><strong>'+esc(rr?money(rr.n,to):'—')+'</strong></div><div class="fx-bank-meta">'+esc(quoteTime(b)+' · '+note)+' · <a href="'+esc(official[b.id])+'" target="_blank" rel="noopener noreferrer">資料來源：'+esc(b.name)+' ↗</a></div>'+codes.map(c=>'<div class="fx-currency-label">'+esc(names[c]+' '+c)+'</div><div class="fx-rates-grid">'+keys.map((k,i)=>'<div class="fx-rate-cell" data-rate="'+k+'"><span>'+labels[i]+'</span><b>'+rateFmt(b.rates[c]?.[k])+'</b></div>').join('')+'</div>').join('')+'</article>'}).join('');
}
let fallback=false;async function refresh(){const id=++serial;$('fxRefresh').disabled=true;try{if(!current){try{const local=await fetch('data/fx-rates.json',{cache:'no-cache'});if(!local.ok)throw Error('bundled snapshot unavailable');current=validate(await local.json());populate();show(true)}catch{}}
 if(location.hostname==='www.aifeiler-design.com'||location.hostname==='aifeiler-design.com'){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6500);try{
    const res=await fetch('https://raw.githubusercontent.com/kitty840219-web/aifeiler-official/travel-rate-data/public/travel-planner/data/fx-rates.json',{cache:'no-cache',signal:controller.signal});if(!res.ok)throw Error('rate snapshot unavailable');const next=validate(await res.json());
    if(id===serial){if(!current||+new Date(next.checkedAt)>=+new Date(current.checkedAt))current=next;fallback=false;populate();show()}
  }catch{fallback=true;if(current)show(true);else $('fxLastUpdate').textContent='目前無法取得匯率，請直接前往銀行官網。'}finally{clearTimeout(timer)}
 }else{fallback=false;if(current)show();else $('fxLastUpdate').textContent='目前無法取得匯率，請直接前往銀行官網。'}
 }catch{if(!current){$('fxLastUpdate').textContent='目前無法取得匯率，請直接前往銀行官網。'}else{fallback=true;show(true)}}
 finally{if(id===serial)$('fxRefresh').disabled=false}}
 for(const field of ['fxBank','fxMode','fxFrom','fxTo','fxAmount'])$(field).addEventListener(field==='fxAmount'?'input':'change',()=>show(fallback));
 $('fxSwap').onclick=()=>{const from=$('fxFrom').value;$('fxFrom').value=$('fxTo').value;$('fxTo').value=from;show(fallback)};$('fxRefresh').onclick=refresh;refresh();setInterval(refresh,3600000);
 const directoryRequest=window.fxDirectoryPromise||fetch('data/fx-bank-directory.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('directory unavailable');return r.json()});
 directoryRequest.then(d=>{if(d.version!==1||!Array.isArray(d.banks))return;directory=d.banks.filter(b=>b.mode==='link-only'&&/^\d{3}$/.test(b.code)&&typeof b.name==='string'&&typeof b.url==='string'&&b.url.startsWith('https://'));if(current){populate();show(fallback)}}).catch(()=>{});
})();