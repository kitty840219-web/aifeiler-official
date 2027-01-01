/* Government open flight schedules; no live seat/price/sale data. */
(() => {
'use strict';
const root=document.getElementById('scheduleResults');
if(!root)return;
const form=document.getElementById('flightForm');
const carriers={
CI:['中華航空','https://www.china-airlines.com/tw/zh/'],
BR:['長榮航空','https://booking.evaair.com/flyeva/eva/b2c/booking-online.aspx?lang=zh-tw'],
JX:['星宇航空','https://www.starlux-airlines.com/zh-TW'],
IT:['台灣虎航','https://booking.tigerairtw.com/'],
AE:['華信航空','https://www.mandarin-airlines.com/b2c/bookingnpurchase'],
B7:['立榮航空','https://www.uniair.com.tw/'],
DA:['德安航空','https://www.dailyair.com.tw/']
};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sources=[
['caa','https://data.gov.tw/dataset/9973','民航局國際及兩岸班表'],
['domestic','https://www.caa.gov.tw/Article.aspx?a=294&lang=1','民航局國內定期班表'],
['tpe','https://data.gov.tw/dataset/7869','桃園機場定期航班']
];
let loading=null,searchId=0;
async function loadSource(entry){
 const [key,url,label]=entry;
 const response=await fetch('data/schedule-'+key+'.json',{cache:'no-cache'});
 if(!response.ok)throw Error('HTTP '+response.status);
 const meta=await response.json();
 if(meta.version!==1||meta.key!==key||meta.source!==url||meta.encoding!=='gzip-base64')throw Error('invalid source');
 const bytes=Uint8Array.from(atob(meta.data),c=>c.charCodeAt(0));
 if(!window.DecompressionStream)throw Error('browser requires updated support');
 const out=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
 if(!Array.isArray(out)||out.length!==meta.count)throw Error('invalid data rows');
 return {meta,rows:out,key,label,url};
}
async function loadAll(){if(!loading)loading=Promise.allSettled(sources.map(loadSource));return loading}
function sourceTime(meta){if(meta.retrievedAt&&Number.isFinite(+new Date(meta.retrievedAt)))return new Intl.DateTimeFormat('zh-TW',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(meta.retrievedAt))+'（台灣時間）';return (meta.retrievedDate||'日期未記錄')+'（時分未記錄）'}
function sourceSummary(valid){return sources.map(([key,url,label])=>{const x=valid.find(s=>s.key===key);return '<p><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ↗</a>　'+(x?'最後擷取 '+esc(sourceTime(x.meta))+'｜有效期間 '+esc(x.meta.start)+' 至 '+esc(x.meta.end):'本次未載入')+'</p>'}).join('')}
async function updateFlightDataStatus(){const root=document.getElementById('flightDataStatus');if(!root)return;const settled=await loadAll(),valid=settled.filter(s=>s.status==='fulfilled').map(s=>s.value);root.innerHTML='<b>官方班表資料日期與有效期間</b>'+sourceSummary(valid)+'<p>日期為來源班次涵蓋範圍，並非每航線每日都營運。票價、機位與實際航班請以航空公司為準。</p>'}
window.addEventListener('hashchange',()=>{if(location.hash==='#flights')updateFlightDataStatus()});if(location.hash==='#flights')updateFlightDataStatus();
function match(row,from,to,date){
 if(row[2]!==from||row[3]!==to||date<row[6]||date>row[7]||!carriers[row[0]])return false;
 const day=(new Date(date+'T12:00:00Z').getUTCDay()+6)%7;
 return row[8][day]===String(day+1);
}
function table(sourceRows,from,to,date,heading){
 const matches=[];const seen=new Set();
 for(const s of sourceRows){
  if(s.key==='tpe'&&from!=='TPE')continue; // TPE source has destination but no origin for arrivals; never infer return origin.
  if(s.key!=='tpe'&&(from==='TPE'||to==='TPE'))continue; // CAA dataset explicitly excludes TPE.
  for(const r of s.rows)if(match(r,from,to,date)){
   const k=[r[0],r[1],r[2],r[3],r[4],r[5]].join('|');if(!seen.has(k)){seen.add(k);matches.push({r,s})}
  }
 }
 matches.sort((a,b)=>a.r[4].localeCompare(b.r[4])||a.r[1].localeCompare(b.r[1]));
 const title='<h3>'+esc(heading)+' · '+esc(date)+' ｜ '+esc(from)+' → '+esc(to)+'</h3>';
 if(!matches.length){
  let message=to==='TPE'?'桃園回程來源缺少可確認的始發機場，請由下方航空公司官網查詢。':'目前已取得的定期班表找不到符合日期及航點的資料。這不代表沒有航班；請到航空公司官網核對。';
  return title+'<div class="empty">'+esc(message)+' <a href="https://www.google.com/travel/flights?hl=zh-TW" target="_blank" rel="noopener noreferrer">查詢此航段（需輸入條件）↗</a></div>';
 }
 return title+'<p class="schedule-count">共 '+matches.length+' 筆表定班次 · 不代表可售機位</p><div class="schedule-table">'+matches.map(({r,s})=>{
  const [code,number,,,dep,arr,start,end,weekday,delta,typ,stops]=r;const [name,booking]=carriers[code];
  return '<article class="schedule-row"><div class="airline-id"><b>'+esc(name)+'</b><small>'+esc(number)+'</small></div><div class="schedule-times"><strong>'+esc(dep)+'</strong><span>→</span><strong>'+esc(arr)+'</strong><small>'+esc(from)+'　'+esc(to)+(delta?' ｜ 抵達日 '+esc(delta):'')+'</small></div><div class="schedule-extra"><small>'+esc(s.key==='tpe'?'桃機往外目的地班表・班型待確認':stops?'經停：'+stops:'民航局定期班表')+'</small></div><button class="btn gold" data-booking="'+esc(code)+'" data-flight="'+esc(number)+'" data-route="'+esc(from+' → '+to)+'" data-times="'+esc(dep+' → '+arr)+'" data-date="'+esc(date)+'">訂票資訊 ↗</button></article>';
 }).join('')+'</div>';
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-booking]');if(!b||!b.closest('#scheduleResults,#detailSchedule'))return;const c=carriers[b.dataset.booking];if(!c)return;document.getElementById('bookingDetails').innerHTML='<h3>'+esc(c[0])+' '+esc(b.dataset.flight)+'</h3><p>'+esc(b.dataset.date)+' ｜ '+esc(b.dataset.route)+'</p><p>表定時間：'+esc(b.dataset.times)+'</p>';document.getElementById('bookingLink').href=c[1];document.getElementById('bookingDialog').showModal()});
window.travelFlightSearch=async(from,to,date,ret,options={})=>{const settled=await loadAll(),valid=settled.filter(s=>s.status==='fulfilled').map(s=>s.value);if(!valid.length)return '<p class="hint">目前無法讀取班表，請直接查詢航空公司官網。</p>';return '<p class="hint">官方定期班表 · 非即時機位或票價。退改及可購票狀況以航空公司官網為準。</p>'+table(valid,from,to,date,'去程')+(options.middleDate?table(valid,to,options.returnFrom,options.middleDate,'中段（國際轉接，需另訂）'):'')+table(valid,options.returnFrom||to,from,ret,'回程')+'<p class="hint">未提供直飛資料不等於無航班；跨國行程可能需轉機，請核對實際路線。</p><div class="flight-data-status">'+sourceSummary(valid)+'</div>'};
form.addEventListener('submit',async e=>{
 if(!form.checkValidity())return;
 const id=++searchId;
 const from=document.getElementById('origin').value,to=document.getElementById('flightDest').value,date=document.getElementById('depart').value,ret=document.getElementById('returnDate').value,round=document.getElementById('flightType').value!=='單程',returnFrom=document.getElementById('flightType').value==='不同城市進出'?document.getElementById('returnOrigin').value:to;
 if(round&&ret<date)return;
 root.hidden=false;root.innerHTML='<div class="panel" role="status">正在讀取官方定期航班資料…</div>';
 const settled=await loadAll();if(id!==searchId)return;
 const valid=settled.filter(s=>s.status==='fulfilled').map(s=>s.value);
 if(!valid.length){root.innerHTML='<div class="empty" role="status">公開班表目前尚無法載入。請改用下方航空公司官方入口，不顯示任何推測班次。</div>';return}
 root.innerHTML='<div class="heading top-gap"><div><div class="eyebrow">OFFICIAL FLIGHT TIMETABLE</div><h2>國籍航空定期航班</h2></div></div><p class="hint">表定時刻以當地時間呈現。僅查目前來源涵蓋日期與國籍航空；不是即時機位、票價或訂位承諾。桃園班表未提供入境始發機場／完整客貨機標記，不以此推測返程或可購票狀態。</p>'+
 table(valid,from,to,date,'去程')+(round?table(valid,returnFrom,from,ret,'回程'):'')+
 '<div class="panel source-list"><h3>資料來源及更新時間</h3>'+sourceSummary(valid)+'<small>政府資料開放授權條款第1版；艾飛樂整理過濾，不代表資料提供者推薦本網站。班表日期超出涵蓋期間時，請直接前往航空官網。</small></div>';
});
})();
