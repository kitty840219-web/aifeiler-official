'use strict';
const $=id=>document.getElementById(id);
const escapeHTML=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const esc=escapeHTML, dateNow=()=>new Date().toISOString().slice(0,10);
const statusNames=['待文件','已訂艙','運輸途中','待報關','已放行','待派送','已完成'];
const seed=[
{id:'AF-SEA-0001',mode:'海運',direction:'出口',origin:'台北港',destination:'洛杉磯',etd:'2027-01-03',eta:'2027-01-26',status:'待文件',client:'範例貿易企業 A',shipper:'Example Exporter Co.',consignee:'Example US Importer LLC',cargo:'汽車零件',qty:48,weight:820,volume:6.4,currency:'USD',amount:28000,reference:'DEMO-BL-001',carrier:'示意船公司',notes:'美國海運進口案例；ISF 文件須由合格人員確認。'},
{id:'AF-AIR-0002',mode:'空運',direction:'進口',origin:'東京',destination:'桃園',etd:'2027-01-01',eta:'2027-01-03',status:'運輸途中',client:'範例電子企業 B',shipper:'Example Tokyo Electronics',consignee:'Example Taiwan Trading',cargo:'電子零組件',qty:12,weight:145,volume:1.3,currency:'USD',amount:19500,reference:'DEMO-AWB-002',carrier:'示意航空公司',notes:'空運進口，不適用美國海運 ISF。'},
{id:'AF-SEA-0003',mode:'海運',direction:'進口',origin:'漢堡',destination:'基隆',etd:'2027-01-02',eta:'2027-02-07',status:'已訂艙',client:'範例設備企業 C',shipper:'Example Europe Machinery',consignee:'Example Taiwan Company',cargo:'設備配件',qty:22,weight:1600,volume:11,currency:'EUR',amount:24400,reference:'DEMO-BL-003',carrier:'示意船公司',notes:''},
{id:'AF-AIR-0004',mode:'空運',direction:'出口',origin:'桃園',destination:'新加坡',etd:'2027-01-02',eta:'2027-01-04',status:'待報關',client:'範例科技企業 D',shipper:'Example Taiwan Tech',consignee:'Example Singapore Co.',cargo:'精密儀器',qty:7,weight:90,volume:0.8,currency:'USD',amount:10500,reference:'DEMO-AWB-004',carrier:'示意航空公司',notes:''},
{id:'AF-SEA-0005',mode:'海運',direction:'出口',origin:'高雄港',destination:'大阪',etd:'2026-12-28',eta:'2027-01-05',status:'運輸途中',client:'範例設計企業 E',shipper:'Example Creative Co.',consignee:'Example Osaka Co.',cargo:'包裝用品',qty:30,weight:225,volume:2.4,currency:'USD',amount:4300,reference:'DEMO-BL-005',carrier:'示意船公司',notes:''},
{id:'AF-AIR-0006',mode:'空運',direction:'進口',origin:'首爾',destination:'桃園',etd:'2026-12-30',eta:'2027-01-01',status:'待派送',client:'範例商行 F',shipper:'Example Seoul Supplier',consignee:'Example Taipei Retail',cargo:'樣品',qty:5,weight:35,volume:0.4,currency:'USD',amount:1200,reference:'DEMO-AWB-006',carrier:'示意航空公司',notes:''}
];
const clone=x=>JSON.parse(JSON.stringify(x));
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const casesKey='aifeiler-public-freight-demo-v1', quotesKey='aifeiler-public-freight-quotes-v1';
let cases=read(casesKey,clone(seed)), quotes=read(quotesKey,[]),active='',query='',modeFilter='',statusFilter='',docCase='';
function store(){if(!save(casesKey,cases))toast('裝置儲存失敗，請先下載備份')}
function toast(m){$('toast').textContent=m;$('toast').hidden=false;clearTimeout(window.tm);window.tm=setTimeout(()=>$('toast').hidden=true,2500)}
const money=(c,v)=>esc(c)+' '+Number(v||0).toLocaleString('zh-TW',{maximumFractionDigits:2});
const pill=s=>'<span class="pill" data-status="'+esc(s)+'">'+esc(s)+'</span>';
const btn=(txt,cls,attr='')=>'<button class="button '+cls+'" '+attr+'>'+txt+'</button>';
function title(t,d,a=''){return '<div class="work-title"><div><div class="eyebrow">AIFEILER OPERATIONS</div><h1>'+t+'</h1><p>'+d+'</p></div><div class="toolbar">'+a+'</div></div>'}
const docTypes=[{id:'invoice',name:'Commercial Invoice 商業發票',short:'Invoice'}, {id:'packing',name:'Packing List 裝箱單',short:'Packing List'}, {id:'isf',name:'ISF 進口商安全申報',short:'ISF'}, {id:'transport',name:'運輸單據 B/L 或 AWB',short:'Transport document'}];
const isISF=c=>c.mode==='海運'&&/美國|洛杉磯|長灘|紐約|休士頓|西雅圖|USA|United States/i.test(c.destination);
function docs(c){return docTypes.filter(d=>d.id!=='isf'||isISF(c))}
function row(c){return '<tr><td><b>'+esc(c.id)+'</b><small>'+esc(c.reference)+'</small></td><td>'+esc(c.mode)+'・'+esc(c.direction)+'</td><td>'+esc(c.origin)+' → '+esc(c.destination)+'</td><td>'+esc(c.eta)+'</td><td>'+pill(c.status)+'</td><td>'+docs(c).length+' 款範本</td><td>'+btn('查看案件','outline small','data-case="'+esc(c.id)+'"')+'</td></tr>'}
function table(list){return '<div class="table-wrap"><table><thead><tr><th>案件編號</th><th>運輸方式</th><th>出發 → 目的地</th><th>預計抵達</th><th>貨況</th><th>文件</th><th>操作</th></tr></thead><tbody>'+list.map(row).join('')+'</tbody></table>'+(list.length?'':'<div class="empty">暫無符合的模擬案件。</div>')+'</div>'}
const count=s=>cases.filter(c=>c.status===s).length;
function renderDashboard(){const kpis=[['全部案件',cases.length,'海運 '+cases.filter(c=>c.mode==='海運').length+'・空運 '+cases.filter(c=>c.mode==='空運').length],['待文件／報關',count('待文件')+count('待報關'),'請核對文件及申報'],['運輸途中',count('運輸途中'),'追蹤實際運輸節點'],['待派送／完成',count('待派送')+count('已完成'),'到港及交付']];
return title('全球貨運營運總覽','所有資料及數字均為模擬；變更保存在此瀏覽器。',btn('＋ 新增案件','primary','data-new'))+'<div class="kpis">'+kpis.map(([a,b,c])=>'<article class="kpi"><small>'+a+'</small><strong>'+b+'</strong><em>'+c+'</em></article>').join('')+'</div><div class="dashgrid"><section class="panel"><h2>國際運輸路線</h2><p>依現有案件整理出發地與目的地</p><div class="route-list">'+cases.slice(0,5).map(c=>'<div class="route-line"><span>'+esc(c.origin)+' <b>→</b> '+esc(c.destination)+'</span><small>'+esc(c.mode)+'</small></div>').join('')+'</div></section><section class="panel"><h2>運輸流程分布</h2><p>依案件即時重算，不含外部物流資料</p>'+statusNames.map(s=>'<div class="flow-row"><span>'+s+'</span><span class="bar"><b style="width:'+Math.round(100*count(s)/Math.max(1,cases.length))+'%"></b></span><b>'+count(s)+'</b></div>').join('')+'</section></div><section class="panel"><h2>最新海空運案件</h2><p>點開查看案件資訊、貨況和報關文件</p>'+table(cases.slice(0,6))+'</section>'}
function filtered(){return cases.filter(c=>(!modeFilter||c.mode===modeFilter)&&(!statusFilter||c.status===statusFilter)&&(!query||[c.id,c.reference,c.client,c.cargo,c.origin,c.destination].join(' ').toLowerCase().includes(query.toLowerCase())))}
function renderShipments(){return title('海空運案件管理','建立、調整和匯出所有貨運案件。',btn('＋ 新增案件','primary','data-new')+btn('匯出 Excel','outline','data-export'))+'<section class="panel"><h2>案件列表</h2><div class="input-row"><input id="caseSearch" placeholder="搜尋案件、單號、客戶" value="'+esc(query)+'"><select id="modeFilter"><option value="">全部運輸方式</option>'+['海運','空運'].map(s=>'<option '+(s===modeFilter?'selected':'')+'>'+s+'</option>').join('')+'</select><select id="statusFilter"><option value="">全部進度</option>'+statusNames.map(s=>'<option '+(s===statusFilter?'selected':'')+'>'+s+'</option>').join('')+'</select><button class="button outline" id="clearFilters">清除條件</button></div><div id="caseTable">'+table(filtered())+'</div></section>'}
function steps(c){const n=statusNames.indexOf(c.status);return '<div class="step-list">'+statusNames.map((s,i)=>'<div class="step '+(i<n?'done':i===n?'current':'')+'"><b>'+String(i+1).padStart(2,'0')+'</b><br>'+s+'</div>').join('')+'</div>'}
function renderStatus(){return title('貨況與運輸節點','以每筆案件的作業階段追蹤；非實時承運人資料。')+cases.map(c=>'<section class="panel" style="margin-bottom:12px"><div class="case-head"><div><h3>'+esc(c.id)+' ｜ '+esc(c.origin)+' → '+esc(c.destination)+'</h3><small>'+esc(c.mode)+'　預計抵達 '+esc(c.eta)+'</small></div>'+btn('更新進度','outline small','data-case="'+esc(c.id)+'"')+'</div>'+steps(c)+'</section>').join('')}
function docCards(c){return '<div class="doc-grid">'+docs(c).map(d=>'<article class="doc-card"><div class="doc-icon">▤</div><small>DOCUMENT TEMPLATE</small><h3>'+esc(d.name)+'</h3><small>'+esc(c.id)+' ｜ 模擬資料</small><div class="toolbar">'+btn('預覽','outline small','data-doc="'+d.id+'" data-doc-case="'+esc(c.id)+'"')+btn('PDF','primary small','data-pdf="'+d.id+'" data-doc-case="'+esc(c.id)+'"')+btn('Excel','outline small','data-xlsx="'+d.id+'" data-doc-case="'+esc(c.id)+'"')+'</div></article>').join('')+'</div>'}
function renderDocuments(){const c=cases.find(x=>x.id===docCase)||cases[0];if(!c)return title('報關與文件中心','先新增案例才能產生文件。',btn('＋ 新增案件','primary','data-new'));return title('報關與文件中心','依單筆貨運案件產生示範文件，不會提交主管機關。')+'<section class="panel"><div class="input-row"><label>選擇案件 <select id="docCase">'+cases.map(i=>'<option value="'+esc(i.id)+'" '+(i.id===c.id?'selected':'')+'>'+esc(i.id)+' ｜ '+esc(i.origin)+' → '+esc(i.destination)+'</option>').join('')+'</select></label></div>'+docCards(c)+'<p class="note">ISF 僅於範例美國海運目的地提供，正式申報適用條件、欄位、資料正確性與時限須由報關專業人員確認。本試用版並未申報。</p></section>'}
function renderCustomers(){const unique=[...new Set(cases.map(c=>c.client))];return title('客戶與詢價管理','案件的客戶名單及前台試用詢價只留於本機瀏覽器。')+'<section class="panel"><h2>案件客戶</h2><div class="route-list">'+unique.map(n=>'<div class="route-line"><span>'+esc(n)+'</span><b>'+cases.filter(c=>c.client===n).length+' 件</b></div>').join('')+'</div></section><section class="panel" style="margin-top:18px"><h2>前台詢價</h2>'+(quotes.length?quotes.map(q=>'<div class="route-line"><span><b>'+esc(q.contact)+'</b>　'+esc(q.mode)+' '+esc(q.origin)+' → '+esc(q.destination)+'<br><small>'+esc(q.date)+'・'+esc(q.goods)+'</small></span><span class="pill">待評估</span></div>').join(''):'<div class="empty">還沒有試用詢價。</div>')+'</section>'}
function renderReports(){return title('營運分析報表','資料基於目前案件；各幣別分開統計，不混為同一金額。',btn('匯出案件 Excel','primary','data-export'))+'<div class="dashgrid"><section class="panel"><h2>運輸方式</h2>'+['海運','空運'].map(m=>'<div class="flow-row"><span>'+m+'</span><span class="bar"><b style="width:'+Math.round(100*cases.filter(c=>c.mode===m).length/Math.max(1,cases.length))+'%"></b></span><b>'+cases.filter(c=>c.mode===m).length+'</b></div>').join('')+'</section><section class="panel"><h2>商業發票金額（示範）</h2>'+[...new Set(cases.map(c=>c.currency))].map(cur=>'<div class="route-line"><span>'+esc(cur)+'</span><b>'+money(cur,cases.filter(c=>c.currency===cur).reduce((a,c)=>a+Number(c.amount||0),0))+'</b></div>').join('')+'</section></div><section class="panel"><h2>案件進出口統計</h2>'+['進口','出口'].map(m=>'<div class="route-line"><span>'+m+'</span><b>'+cases.filter(c=>c.direction===m).length+' 件</b></div>').join('')+'</section>'}
const pages={dashboard:['總覽儀表板',renderDashboard],shipments:['海空運案件',renderShipments],status:['貨況與運輸節點',renderStatus],documents:['報關文件中心',renderDocuments],customers:['客戶與詢價',renderCustomers],reports:['營運分析報表',renderReports]};
function render(){active=location.hash.slice(1)||'home';let backend=!!pages[active];$('backend').hidden=!backend;$('front').hidden=backend;$('frontHeader').hidden=backend;$('frontNav').classList.remove('open');$('sidebar').classList.remove('open');if(backend){$('crumb').textContent=pages[active][0];$('workContent').innerHTML=pages[active][1]();document.querySelectorAll('#backendNav a').forEach(a=>a.classList.toggle('active',a.dataset.page===active));window.scrollTo(0,0);if(active==='shipments'){const refresh=()=>{$('caseTable').innerHTML=table(filtered())};$('caseSearch').oninput=e=>{query=e.target.value;refresh()};$('modeFilter').onchange=e=>{modeFilter=e.target.value;refresh()};$('statusFilter').onchange=e=>{statusFilter=e.target.value;refresh()};$('clearFilters').onclick=()=>{query=modeFilter=statusFilter='';render()}}if(active==='documents')$('docCase')?.addEventListener('change',e=>{docCase=e.target.value;render()})}else if(active!=='home'){requestAnimationFrame(()=>$(''+active)?.scrollIntoView({block:'start'}))}else window.scrollTo(0,0)}
window.addEventListener('hashchange',render);
$('mobileMenu').onclick=()=>$('frontNav').classList.toggle('open');$('sideToggle').onclick=()=>$('sidebar').classList.toggle('open');
function dialog(t,html){$('modalTitle').textContent=t;$('modalBody').innerHTML=html;if(!$('modal').open)$('modal').showModal();$('modal').scrollTop=0}
$('closeModal').onclick=()=>$('modal').close();
$('modal').addEventListener('click',e=>{if(e.target===$('modal'))$('modal').close()});
function findCase(id){return cases.find(c=>c.id===id)}
function showCase(c){dialog(c.id+'｜貨運案件','<div class="case-head"><h3>'+esc(c.origin)+' → '+esc(c.destination)+'</h3>'+pill(c.status)+'</div><div class="note">模擬案件・資料僅保留於目前瀏覽器。</div><div class="detail-grid">'+[['客戶',c.client],['運輸方式',c.mode+'・'+c.direction],['提單／空運單',c.reference],['承運人',c.carrier],['啟運日',c.etd],['預計抵達',c.eta],['貨物',c.cargo],['件數／重量／體積',c.qty+' 件 · '+c.weight+' kg · '+c.volume+' m³'],['發票金額',money(c.currency,c.amount)],['備註',c.notes||'—']].map(([a,b])=>'<div><small>'+a+'</small><b>'+esc(b)+'</b></div>').join('')+'</div><h3>流程管理</h3>'+steps(c)+'<form id="updateStatus" class="input-row"><select id="nextStatus">'+statusNames.map(s=>'<option '+(s===c.status?'selected':'')+'>'+s+'</option>').join('')+'</select><button class="button primary">儲存進度</button></form><div class="dialog-actions">'+btn('編輯案件','outline','data-edit="'+esc(c.id)+'"')+btn('刪除案件','outline','data-delete="'+esc(c.id)+'"')+'</div><h3>報關文件</h3>'+docCards(c));$('updateStatus').onsubmit=e=>{e.preventDefault();c.status=$('nextStatus').value;store();render();showCase(c);toast('貨況已更新')}}
function formField(name,label,value,type='text',extra=''){return '<label>'+label+'<input name="'+name+'" type="'+type+'" value="'+esc(value??'')+'" '+extra+'></label>'}
function selectField(name,label,options,value){return '<label>'+label+'<select name="'+name+'">'+options.map(s=>'<option '+(s===value?'selected':'')+'>'+esc(s)+'</option>').join('')+'</select></label>'}
function editCase(c){let v=c||{mode:'海運',direction:'出口',etd:dateNow(),eta:dateNow(),status:'待文件',currency:'USD',qty:1,weight:0,volume:0,amount:0};dialog(c?'編輯 '+c.id:'新增海空運案件','<p class="note">公開操作示範，請勿輸入真實姓名、客戶或報關機密資料。</p><form class="form-grid" id="caseForm">'+selectField('mode','運輸方式',['海運','空運'],v.mode)+selectField('direction','進出口',['進口','出口'],v.direction)+formField('client','客戶名稱',v.client,'text','required')+formField('reference','提單／空運單號',v.reference)+formField('origin','出發地',v.origin,'text','required')+formField('destination','目的地',v.destination,'text','required')+formField('etd','啟運日',v.etd,'date','required')+formField('eta','預計抵達',v.eta,'date','required')+formField('shipper','出口商 / Shipper',v.shipper)+formField('consignee','收貨人 / Consignee',v.consignee)+formField('cargo','貨品名稱',v.cargo,'text','required')+formField('carrier','承運人',v.carrier)+formField('qty','件數',v.qty,'number','min="0" step="1" required')+formField('weight','毛重（kg）',v.weight,'number','min="0" step="0.1" required')+formField('volume','材積（m³）',v.volume,'number','min="0" step="0.01" required')+selectField('currency','幣別',['USD','EUR','TWD','JPY','CNY','SGD','CAD','GBP'],v.currency)+formField('amount','商業發票金額',v.amount,'number','min="0" step="0.01" required')+selectField('status','作業進度',statusNames,v.status)+'<label class="wide">備註<textarea name="notes" rows="3">'+esc(v.notes||'')+'</textarea></label><button class="button primary">儲存案件</button></form>');$('caseForm').onsubmit=e=>{e.preventDefault();let x=Object.fromEntries(new FormData(e.target));if(x.eta<x.etd){toast('預計抵達不能早於啟運日');return}for(const n of ['qty','weight','volume','amount'])x[n]=Number(x[n]);if(c){Object.assign(c,x)}else{x.id='AF-'+(x.mode==='海運'?'SEA':'AIR')+'-'+Date.now().toString(36).toUpperCase().slice(-7);cases.unshift(x);c=x}store();render();showCase(c);toast('案件已儲存')}}
/* Three separate example trade-document layouts. All facts come from the case unless
   the exact, untouched sample case uses the explicitly illustrative approved mock data. */
const docValue=v=>v===undefined||v===null||String(v).trim()===''?'待確認':v;
const finiteValue=v=>v!==undefined&&v!==null&&String(v).trim()!==''&&Number.isFinite(Number(v))?Number(v):'待確認';
const amountText=v=>typeof v==='number'?v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}):String(v);
function docModel(c,type){
 const d=docs(c).find(x=>x.id===type);if(!d)return null;
 const sameSeed=c.id==='AF-SEA-0001'&&['mode','direction','origin','destination','shipper','consignee','cargo','qty','weight','volume','currency','amount','reference','etd','eta'].every(k=>String(c[k])===String(seed[0][k]));
 const b=(label,value)=>[label,docValue(value)];
 const base=[b('Shipment No. 貨運案件編號',c.id),b('B/L / AWB Reference 提單／空運單',c.reference),b('Place of Loading 起運地',c.origin),b('Place of Discharge 目的地',c.destination),b('ETD 啟運日',c.etd),b('ETA 預計抵達',c.eta)];
 const parties=[b('Shipper / Exporter 出口商',c.shipper),b('Consignee 收貨人',c.consignee),b('Shipper Address 出口商地址',sameSeed?'Demo address, Taiwan（模擬）':null),b('Consignee Address 收貨人地址',sameSeed?'Demo address, USA（模擬）':null)];
 const qty=finiteValue(c.qty),weight=finiteValue(c.weight),volume=finiteValue(c.volume),amount=finiteValue(c.amount);
 const m={type,title:d.name,short:d.short,sections:[],columns:[],items:[],total:[],warning:'DEMO / NOT FOR CUSTOMS FILING — 僅供設計示範，不得作為正式交易或報關文件。'};
 if(type==='invoice'){
  m.title='COMMERCIAL INVOICE';m.subtitle='商業發票';
  m.sections=[{title:'SHIPMENT DETAILS ｜ 出貨與發票資料',fields:[b('Invoice No. 發票號碼',sameSeed?'DEMO-INV-20270101':null),b('Invoice Date 發票日期',sameSeed?'2027-01-01（模擬）':null),...base]},{title:'PARTIES & TERMS ｜ 交易雙方與條件',fields:[...parties,b('Incoterms / Terms 貿易條件',null),b('Currency 幣別',c.currency)]}];
  m.columns=['No.','Description 貨品','Origin 原產','Qty 數量','Unit Price 單價','Amount 金額'];
  const unit=(typeof amount==='number'&&typeof qty==='number'&&qty>0&&Math.abs(Math.round(amount/qty*100)/100*qty-amount)<.00001)?Math.round(amount/qty*100)/100:'待確認';
  m.items=sameSeed?[['01','Auto parts 汽車零件','TW（模擬）',48,580,27840],['02','Packing charge 包裝費','—',1,160,160]]:[['01',docValue(c.cargo),'待確認',qty,unit,amount]];
  m.total=[['TOTAL AMOUNT 合計金額',docValue(c.currency)+' '+amountText(amount)]];
  m.note=sameSeed?'含包裝費 USD 160.00；此案例明細拆分與單價均為模擬示範。':'金額以案件資料為準；未提供原產地、單價或發票資訊須待確認。';
  m.source='U.S. International Trade Administration ｜ Commercial Invoice';m.url='https://www.trade.gov/commercial-invoice';m.sign='Authorized signature / 正式文件另由權責人員確認：________________';
 }else if(type==='packing'){
  m.title='PACKING LIST';m.subtitle='裝箱單';
  m.sections=[{title:'SHIPMENT DETAILS ｜ 出貨資料',fields:[b('Invoice No. 相關發票號碼',sameSeed?'DEMO-INV-20270101':null),b('Invoice Date 相關發票日期',sameSeed?'2027-01-01（模擬）':null),...base]},{title:'PARTIES & PACKAGES ｜ 出貨雙方與包裝資料',fields:[...parties.slice(0,2),b('Package type 包裝方式',sameSeed?'Cartons 紙箱（模擬）':null),b('Product / HS code 貨品／稅則',docValue(c.cargo)+' / 待確認'),b('Package marks 包裝標記',sameSeed?'DEMO 1–48':null),b('Dimensions 每箱尺寸',null)]}];
  m.columns=['Mark 標記','Description 貨品','Packages 件數','G.W. kg 毛重','N.W. kg 淨重','CBM m³ 材積'];
  m.items=sameSeed?[['1–24','Auto parts 汽車零件',24,410,400,3.2],['25–48','Auto parts 汽車零件',24,410,400,3.2]]:[['待確認',docValue(c.cargo),qty,weight,'待確認',volume]];
  m.total=[['TOTAL PACKAGES 合計件數',qty],['GROSS WEIGHT 合計毛重 kg',weight],['NET WEIGHT 合計淨重 kg',sameSeed?800:'待確認'],['VOLUME 合計材積 m³',volume]];
  m.note=sameSeed?'兩批紙箱、淨重與分組數字為模擬示範。':'毛重、材積與件數取自案件；未填淨重、尺寸及包裝標記須待確認。';
  m.source='U.S. International Trade Administration ｜ Packing List';m.url='https://www.trade.gov/packing-list';m.sign='Authorized signature / 正式文件另由權責人員確認：________________';
 }else if(type==='isf'){
  m.title='IMPORTER SECURITY FILING';m.subtitle='ISF 10+2 欄位準備';
  m.sections=[{title:'SHIPMENT REFERENCE ｜ 海運案件參照',fields:base}];
  m.columns=['No.','Required Data Element 申報資料欄位','Value / Status 資料／狀態'];
  m.items=[['01','Seller name & address 賣方名稱及地址','待確認；可能不同於 Shipper'],['02','Buyer name & address 買方名稱及地址','待確認；可能不同於 Consignee'],['03','Importer of Record No. 進口商登記號碼','待確認（不示範個人識別碼）'],['04','Consignee No. 收貨人編號','待確認'],['05','Manufacturer / Supplier 製造商／供應商','待確認'],['06','Ship-to Party 收貨方','待確認'],['07','Country of Origin 原產國',sameSeed?'TW（模擬示範）':'待確認'],['08','HTSUS classification 美國貨品分類','待專業確認'],['09','Container stuffing location 裝櫃地','待確認'],['10','Consolidator / Stuffer 集運商／裝櫃方','待確認']];
  m.note='ISF 10 為美國海運進口商資料；另 2 項船舶積載圖與貨櫃狀態訊息由承運人提交。本表僅供內部資料準備與示意，不是電子申報格式。';
  m.source='U.S. Customs and Border Protection ｜ ISF / 10+2';m.url='https://www.help.cbp.gov/s/article/Article-1868?language=en_US';
 }else{
  m.title=c.mode==='海運'?'BILL OF LADING':'AIR WAYBILL';m.subtitle='運輸單據示意';
  m.sections=[{title:'SHIPMENT DETAILS ｜ 運輸資料',fields:[...base,...parties.slice(0,2),b('Carrier 承運人',c.carrier)]}];
  m.columns=['Cargo 貨品','Packages 件數','Gross Weight 毛重 kg','Volume 材積 m³'];m.items=[[docValue(c.cargo),qty,weight,volume]];m.note='僅提供運輸單據的模擬資料；正式單據須由承運人簽發。';
 }
 return m;
}
function documentRows(c,t){const m=docModel(c,t);return m?[['Document status 文件狀態',m.warning],...m.sections.flatMap(s=>s.fields),m.columns,...m.items,...m.total,['備註',m.note],...(m.url?[['欄位參考',m.url]]:[])]:[]}
function docCell(v,m,j){return m.type==='invoice'&&j>=4?amountText(v):String(v)}
function docTableHTML(m){
 return '<div class="doc-paper"><div class="doc-brand">AIFEILER GLOBAL FREIGHT / TEMPLATE ONLY</div><div class="doc-banner"><strong>'+esc(m.title)+'</strong><small>'+esc(m.subtitle)+'</small></div><div class="doc-alert">'+esc(m.warning)+'</div>'+m.sections.map(s=>'<section class="doc-section"><h4>'+esc(s.title)+'</h4><div class="doc-field-grid">'+s.fields.map(([label,value])=>'<div><small>'+esc(label)+'</small><b>'+esc(value)+'</b></div>').join('')+'</div></section>').join('')+'<section class="doc-section"><h4>'+ (m.type==='isf'?'10 DATA ELEMENTS ｜ ISF 10 項資料':'ITEM DETAILS ｜ 貨物明細')+'</h4><div class="doc-table-wrap"><table class="doc-item-table '+esc(m.type)+'"><thead><tr>'+m.columns.map(v=>'<th>'+esc(v)+'</th>').join('')+'</tr></thead><tbody>'+m.items.map(r=>'<tr>'+r.map((v,j)=>'<td>'+esc(docCell(v,m,j))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></section>'+(m.total.length?'<div class="doc-total">'+m.total.map(([k,v])=>'<div><span>'+esc(k)+'</span><strong>'+esc(v)+'</strong></div>').join('')+'</div>':'')+'<p class="doc-note">'+esc(m.note)+'</p>'+(m.sign?'<p class="doc-sign">'+esc(m.sign)+'</p>':'')+(m.url?'<p class="doc-source">欄位參考：<a target="_blank" rel="noopener noreferrer" href="'+esc(m.url)+'">'+esc(m.source)+'</a></p>':'')+'<div class="doc-footer">艾飛樂｜全球報關物流　·　文件設計版 · 模擬資料</div></div>';
}
function showDoc(c,type){const m=docModel(c,type);if(!m)return;dialog(m.title+'｜'+m.subtitle,docTableHTML(m)+'<div class="dialog-actions">'+btn('下載 PDF','primary','data-pdf="'+type+'" data-doc-case="'+esc(c.id)+'"')+btn('下載 Excel','outline','data-xlsx="'+type+'" data-doc-case="'+esc(c.id)+'"')+btn('返回案件','outline','data-case="'+esc(c.id)+'"')+'</div><p class="note">文件為操作模板，非合法發票／承運人單據／申報資料；未查核與送件。</p>')}
function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);toast('已產生 '+name)}
const utf=new TextEncoder();const bytes=s=>utf.encode(s);
function joinBytes(list){const n=list.reduce((s,x)=>s+x.length,0),out=new Uint8Array(n);let p=0;for(const x of list){out.set(x,p);p+=x.length}return out}
function pdfFromCanvas(input){
 const pages=Array.isArray(input)?input:[input],parts=[bytes('%PDF-1.4\n% AIFEILER\n')],pos=[0];let offset=parts[0].length;
 const add=(n,payload)=>{pos[n]=offset;const block=joinBytes([bytes(n+' 0 obj\n'),payload,bytes('\nendobj\n')]);parts.push(block);offset+=block.length};
 add(1,bytes('<< /Type /Catalog /Pages 2 0 R >>'));
 add(2,bytes('<< /Type /Pages /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] /Count '+pages.length+' >>'));
 pages.forEach((canvas,i)=>{
  const page=3+i*3,img=page+1,stream=page+2;
  const data=Uint8Array.from(atob(canvas.toDataURL('image/jpeg',.92).split(',')[1]),c=>c.charCodeAt(0));
  add(page,bytes('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 '+img+' 0 R >> >> /Contents '+stream+' 0 R >>'));
  add(img,joinBytes([bytes('<< /Type /XObject /Subtype /Image /Width '+canvas.width+' /Height '+canvas.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+data.length+' >>\nstream\n'),data,bytes('\nendstream')]));
  const cmd=bytes('q\n595 0 0 842 0 0 cm\n/Im0 Do\nQ\n');add(stream,joinBytes([bytes('<< /Length '+cmd.length+' >>\nstream\n'),cmd,bytes('endstream')]));
 });
 const xref=offset,size=3+3*pages.length;
 parts.push(bytes('xref\n0 '+size+'\n0000000000 65535 f \n'+pos.slice(1).map(x=>String(x).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+size+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF'));
 return new Blob(parts,{type:'application/pdf'});
}
function makePDF(c,type){
 const m=docModel(c,type);if(!m)return;
 const pages=[];let ctx,y;const W=1240,H=1754,L=68,R=1172,limit=1625,navy='#18384d',ink='#213d4e',muted='#60798a',border='#cbd8df',cream='#e8eff2';
 function font(sz,b=false){ctx.font=(b?'700 ':'400 ')+sz+'px "Noto Sans CJK TC","PingFang TC","Microsoft JhengHei",Arial,sans-serif'}
 function lines(text,w,sz,b=false){
  font(sz,b);let out=[];
  for(const para of String(text??'').split(/\r?\n/)){let line='';for(const ch of para){if(line&&ctx.measureText(line+ch).width>w){out.push(line);line=ch}else line+=ch}out.push(line)}
  return out;
 }
 function put(text,x,yy,w,sz,b=false,color=ink){font(sz,b);ctx.fillStyle=color;const ls=lines(text,w,sz,b);ls.forEach((line,i)=>ctx.fillText(line,x,yy+sz+i*(sz+7)));return ls.length*(sz+7)}
 function rect(x,yy,w,h,fill,stroke=false){ctx.fillStyle=fill;ctx.fillRect(x,yy,w,h);if(stroke){ctx.strokeStyle=border;ctx.lineWidth=1.5;ctx.strokeRect(x,yy,w,h)}}
 function rule(yy){ctx.strokeStyle=border;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(L,yy);ctx.lineTo(R,yy);ctx.stroke()}
 function start(){
  const can=document.createElement('canvas');can.width=W;can.height=H;pages.push(can);ctx=can.getContext('2d');rect(0,0,W,H,'#ffffff');font(23,true);ctx.fillStyle='#a68a59';ctx.fillText('AIFEILER GLOBAL FREIGHT  /  TEMPLATE ONLY',L,72);
  rect(L,97,R-L,103,navy);font(42,true);ctx.fillStyle='#fff';ctx.fillText(m.title,L+22,160);font(23,true);ctx.fillStyle='#e0cfa4';ctx.textAlign='right';ctx.fillText(m.subtitle,R-22,185);ctx.textAlign='left';
  y=215;const warningH=put(m.warning,L,y,R-L,20,true,'#985137');y+=warningH+16;
  if(pages.length>1){font(20,true);ctx.fillStyle=muted;ctx.fillText('CONTINUED ｜ 續頁',L,y+22);y+=36}
 }
 function ensure(h){if(y+h>limit){start();return true}return false}
 function title(text){ensure(55);rule(y);y+=13;put(text,L,y,R-L,23,true,navy);y+=41}
 function fields(s){title(s.title);
  for(let i=0;i<s.fields.length;i+=2){
   const batch=s.fields.slice(i,i+2),w=(R-L-30)/2, heights=batch.map(([label,value])=>lines(label,w,20,true).length*27+lines(value,w,24,true).length*31+19);
   const h=Math.max(...heights);ensure(h+8);
   batch.forEach(([label,value],j)=>{const x=L+j*(w+30),n=put(label,x,y,w,20,true,muted);put(value,x,y+n+2,w,24,true,ink)});
   y+=h;
  }
  y+=7;
 }
 function widths(){const total=R-L,parts=m.type==='isf'?[.075,.48,.445]:m.type==='invoice'?[.08,.27,.145,.125,.18,.20]:m.type==='packing'?[.12,.27,.15,.155,.155,.15]:[.42,.18,.2,.2];return parts.map((p,i)=>i===parts.length-1?Math.round(total-parts.slice(0,-1).reduce((a,b)=>a+Math.round(total*b),0)):Math.round(total*p))}
 const tableWidths=widths();
 function tableRow(row,head=false,allowNew=true){
  const sz=head?19:m.type==='isf'?21:20;
  const display=row.map((v,j)=>head?String(v):docCell(v,m,j));
  const h=Math.max(...display.map((v,j)=>lines(v,tableWidths[j]-20,sz,head).length*(sz+7)))+22;
  if(allowNew&&ensure(h)){tableRow(m.columns,true,false)}
  let x=L;display.forEach((v,j)=>{rect(x,y,tableWidths[j],h,head?cream:'#fff',true);put(v,x+10,y+8,tableWidths[j]-20,sz,head,head?navy:ink);x+=tableWidths[j]});y+=h;
 }
 start();m.sections.forEach(fields);
 title(m.type==='isf'?'10 DATA ELEMENTS ｜ ISF 10 項資料':'ITEM DETAILS ｜ 貨物明細');tableRow(m.columns,true);m.items.forEach(row=>tableRow(row));y+=16;
 for(const [label,value] of m.total){const lh=lines(label,630,21,true).length*28,vh=lines(value,430,23,true).length*30,h=Math.max(lh,vh)+24;ensure(h);rect(L,y,R-L,h,cream,true);put(label,L+13,y+8,630,21,true,navy);put(value,L+650,y+7,430,23,true,navy);y+=h}
 y+=12;
 for(const [t,sz,b,col] of [[m.note,20,true,muted],[m.sign,19,false,muted],[m.source?'Reference 欄位參考：'+m.source:'',18,false,muted],[m.url||'',17,false,muted]]){if(!t)continue;const h=lines(t,R-L,sz,b).length*(sz+7)+12;ensure(h);put(t,L,y,R-L,sz,b,col);y+=h}
 pages.forEach((canvas,i)=>{ctx=canvas.getContext('2d');rule(1658);put('艾飛樂｜全球報關物流　·　文件設計版　·　模擬資料　 /  '+(i+1)+' of '+pages.length,L,1680,R-L,18,false,muted)});
 download(pdfFromCanvas(pages),c.id+'-'+m.short.replaceAll(' ','-')+'.pdf')
}
function crc32(a){let c=0xffffffff;for(const x of a){c^=x;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)}return (c^0xffffffff)>>>0}
const xml=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c])).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,'');
function zip(files){let local=[],central=[],offset=0;for(const [name,data] of Object.entries(files)){let n=bytes(name),b=bytes(data),crc=crc32(b);let h=new Uint8Array(30),v=new DataView(h.buffer);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,2048,true);v.setUint32(14,crc,true);v.setUint32(18,b.length,true);v.setUint32(22,b.length,true);v.setUint16(26,n.length,true);let ch=new Uint8Array(46),cv=new DataView(ch.buffer);cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,2048,true);cv.setUint32(16,crc,true);cv.setUint32(20,b.length,true);cv.setUint32(24,b.length,true);cv.setUint16(28,n.length,true);cv.setUint32(42,offset,true);local.push(h,n,b);central.push(ch,n);offset+=h.length+n.length+b.length}let end=new Uint8Array(22),v=new DataView(end.buffer),cs=central.reduce((s,a)=>s+a.length,0);v.setUint32(0,0x06054b50,true);v.setUint16(8,Object.keys(files).length,true);v.setUint16(10,Object.keys(files).length,true);v.setUint32(12,cs,true);v.setUint32(16,offset,true);return new Blob([...local,...central,end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
/* True OOXML workbook: typed values, original green header bands, bordered cells and
   editable separate worksheet sections. No external XLSX library or network calls. */
const xlsxNS='http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const relNS='http://schemas.openxmlformats.org/package/2006/relationships';
const officeRel='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const xmlDecl='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
function colName(n){let s='';for(n++;n>0;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s;return s}
const xr=(cells,style=0,height=0)=>({cells,style,height});
function worksheetXml(sheet){
 const rows=sheet.rows,cols=sheet.widths,maxCols=Math.max(...rows.map(r=>r.cells.length),cols.length,1);
 return xmlDecl+'<worksheet xmlns="'+xlsxNS+'"><dimension ref="A1:'+colName(maxCols-1)+rows.length+'"/><sheetViews><sheetView workbookViewId="0" showGridLines="1"/></sheetViews><sheetFormatPr defaultRowHeight="23"/><cols>'+cols.map((w,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>').join('')+'</cols><sheetData>'+rows.map((r,i)=>'<row r="'+(i+1)+'"'+(r.height?' ht="'+r.height+'" customHeight="1"':'')+'>'+r.cells.map((v,j)=>{
  const s=Array.isArray(r.style)?r.style[j]??0:r.style;const addr=colName(j)+(i+1);
  return typeof v==='number'&&Number.isFinite(v)?'<c r="'+addr+'" s="'+s+'"><v>'+v+'</v></c>':'<c r="'+addr+'" s="'+s+'" t="inlineStr"><is><t xml:space="preserve">'+xml(v)+'</t></is></c>'
 }).join('')+'</row>').join('')+'</sheetData>'+(sheet.filter?'<autoFilter ref="'+sheet.filter+'"/>':'')+(sheet.merges?.length?'<mergeCells count="'+sheet.merges.length+'">'+sheet.merges.map(ref=>'<mergeCell ref="'+ref+'"/>').join('')+'</mergeCells>':'')+'<pageMargins left="0.3" right="0.3" top="0.45" bottom="0.45" header="0.2" footer="0.2"/></worksheet>';
}
function workbookXlsx(sheets,name){
 const styles=xmlDecl+'<styleSheet xmlns="'+xlsxNS+'"><fonts count="4"><font><sz val="11"/><name val="Calibri"/><color rgb="FF233C4C"/></font><font><b/><sz val="11"/><name val="Calibri"/><color rgb="FFFFFFFF"/></font><font><b/><sz val="11"/><name val="Calibri"/><color rgb="FF174B34"/></font><font><b/><sz val="11"/><name val="Calibri"/><color rgb="FF914B30"/></font></fonts><fills count="5"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF216745"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFD9E8DC"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFEAF2E9"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFCCD9DE"/></left><right style="thin"><color rgb="FFCCD9DE"/></right><top style="thin"><color rgb="FFCCD9DE"/></top><bottom style="thin"><color rgb="FFCCD9DE"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="7"><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="2" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="3" fillId="0" borderId="1" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="2" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="4" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf><xf numFmtId="4" fontId="2" fillId="4" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
 const files={'[Content_Types].xml':xmlDecl+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+sheets.map((_,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')+'</Types>','_rels/.rels':xmlDecl+'<Relationships xmlns="'+relNS+'"><Relationship Id="rId1" Type="'+officeRel+'/officeDocument" Target="xl/workbook.xml"/></Relationships>','xl/workbook.xml':xmlDecl+'<workbook xmlns="'+xlsxNS+'" xmlns:r="'+officeRel+'"><bookViews><workbookView/></bookViews><sheets>'+sheets.map((s,i)=>'<sheet name="'+xml(s.name)+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>','xl/_rels/workbook.xml.rels':xmlDecl+'<Relationships xmlns="'+relNS+'">'+sheets.map((_,i)=>'<Relationship Id="rId'+(i+1)+'" Type="'+officeRel+'/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>').join('')+'<Relationship Id="rId'+(sheets.length+1)+'" Type="'+officeRel+'/styles" Target="styles.xml"/></Relationships>','xl/styles.xml':styles};
 sheets.forEach((s,i)=>files['xl/worksheets/sheet'+(i+1)+'.xml']=worksheetXml(s));
 download(zip(files),name+'.xlsx');
}
function xlsx(rows,name){workbookXlsx([{name:'AIFEILER DEMO',widths:Array.from({length:Math.max(...rows.map(r=>r.length))},(_,i)=>i===0?36:24),rows:rows.map((row,i)=>xr(row,i===0?1:0,28)),filter:'A1:'+colName(rows[0].length-1)+rows.length}],name)}
function documentXlsx(c,type){
 const m=docModel(c,type);if(!m)return;
 const metadata=[xr([m.title+' ｜ '+m.subtitle,'AIFEILER GLOBAL FREIGHT','DEMO'],1,34),xr(['Document status 文件狀態',m.warning,'模擬／不可申報'],3,46)];
 for(const section of m.sections){metadata.push(xr([section.title,'',''],2,28));metadata.push(xr(['欄位 Field','資料 Value','備註 Status'],2,24));for(const [k,v] of section.fields)metadata.push(xr([k,v,String(v).includes('待')?'待正式確認':'案件資料／模擬'],0,32))}
 metadata.push(xr(['備註 Note',m.note,'非正式報關文件'],3,65));if(m.sign)metadata.push(xr(['簽核 Signature',m.sign,'正式文件另確認'],0,33));if(m.url)metadata.push(xr(['欄位參考 Source',m.source,m.url],0,54));
 const count=m.columns.length;
 const detail=[xr([m.title+' ｜ '+m.subtitle,...Array(count-1).fill('')],1,34),xr(['DEMO / NOT FOR CUSTOMS FILING',...Array(count-1).fill('')],3,32),xr(m.columns,2,32)];
 for(const row of m.items){const styles=row.map((v,j)=>type==='invoice'&&j>=4&&typeof v==='number'?5:0);detail.push(xr(row,styles,type==='isf'?45:35))}
 if(type==='invoice'){
  const tot=finiteValue(c.amount);detail.push(xr(['TOTAL AMOUNT 合計／'+docValue(c.currency),'','','','',tot],[4,4,4,4,4,typeof tot==='number'?6:4],35))
 }else if(type==='packing'){
  const [n,g,w,v]=m.total.map(x=>x[1]);detail.push(xr(['TOTAL 合計','',n,g,w,v],4,35))
 }
 detail.push(xr([m.note,...Array(count-1).fill('')],3,58));
 const widths=type==='invoice'?[10,35,17,15,19,19]:type==='packing'?[16,35,16,18,18,18]:type==='isf'?[9,53,55]:[38,19,21,18];
 const lastCol=colName(count-1),merges=['A1:'+lastCol+'1','A2:'+lastCol+'2','A'+detail.length+':'+lastCol+detail.length];if(type==='invoice')merges.push('A'+(detail.length-1)+':E'+(detail.length-1));const sheets=[{name:'文件資料',widths:[42,69,48],rows:metadata},{name:type==='isf'?'ISF 10 資料欄位':'貨物明細',widths,rows:detail,filter:'A3:'+lastCol+(3+m.items.length),merges}];
 workbookXlsx(sheets,c.id+'-'+m.short.replaceAll(' ','-'));
}
function exportCases(){xlsx([['案件編號','運輸','進出口','起運地','目的地','啟運日','預計抵達','進度','客戶','貨物','件數','毛重 kg','材積 m³','幣別','金額','單號'],...filtered().map(c=>[c.id,c.mode,c.direction,c.origin,c.destination,c.etd,c.eta,c.status,c.client,c.cargo,c.qty,c.weight,c.volume,c.currency,c.amount,c.reference])],'AIFEILER-案件示範')}
document.body.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;let d=b.dataset;if('new'in d)editCase();if(d.case){const c=findCase(d.case);if(c)showCase(c)}if(d.edit){const c=findCase(d.edit);if(c)editCase(c)}if(d.delete&&confirm('確定刪除此模擬案件？')){cases=cases.filter(c=>c.id!==d.delete);store();$('modal').close();render();toast('已刪除模擬案件')}if(d.docCase){const c=findCase(d.docCase);if(!c)return;if(d.doc)showDoc(c,d.doc);if(d.pdf)makePDF(c,d.pdf);if(d.xlsx&&docs(c).some(x=>x.id===d.xlsx))documentXlsx(c,d.xlsx)}if('export'in d)exportCases()});
$('trackForm').onsubmit=e=>{e.preventDefault();let q=$('trackInput').value.trim().toLowerCase(),c=cases.find(x=>x.id.toLowerCase()===q||String(x.reference||'').toLowerCase()===q);$('trackResult').hidden=false;$('trackResult').innerHTML=c?'<h3>'+esc(c.id)+' ｜ '+esc(c.origin)+' → '+esc(c.destination)+'</h3><p>模擬貨況 '+pill(c.status)+' · 預計抵達 '+esc(c.eta)+'</p>'+steps(c):'<p>找不到示範案件。請試填 AF-SEA-0001。</p>';};
$('quoteForm').onsubmit=e=>{e.preventDefault();quotes.unshift(Object.fromEntries(new FormData(e.target)));if(save(quotesKey,quotes)){e.target.reset();toast('詢價試用資料已保留，可以進入後台查看')}else toast('本機儲存失敗')};
render();
