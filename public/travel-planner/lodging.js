(() => {
'use strict';
const $=id=>document.getElementById(id);const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const trips=window.travelTrips, map=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q), commonSources={kyoto:'https://kyoto.travel/en/travel-inspiration/choosing-accommodation-key-features-of-each-area/',tokyo:'https://www.gotokyo.org/en/see-and-do/attractions/',osaka:'https://www.osaka-info.jp/en/information/useful-access/'};
const areas={
kyoto:[['京都車站周邊','交通轉乘','適合初抵京都或需要跨區搭車的人，先核對旅館到車站的步行路線。','京都車站','京都站,車站,大阪,抵達,返程,伏見'],['祇園・東山','古街與寺院','適合想走訪清水寺、八坂神社及祇園街區的人。','祇園 東山 京都','東山,祇園,古街,清水,八坂'],['嵐山','自然景觀','適合想集中探索嵐山區的行程；到京都市中心需另核對交通。','嵐山 京都','嵐山,竹林,庭園']],
tokyo:[['淺草','文化街區','適合淺草寺、隅田川周邊的散步行程。','淺草 東京','淺草,晴空塔'],['上野','鐵道與文化','適合上野公園、博物館及上野站轉乘。','上野 東京','上野,博物館'],['新宿','轉乘與購物','適合西東京多區探索與主要鐵道轉乘；請核對實際車站出口。','新宿 東京','新宿,澀谷,表參道,抵達,返程']],
osaka:[['難波・心齋橋','美食購物','適合安排道頓堀、黑門市場與南區街道。','難波 大阪','黑門,難波,道頓堀,心齋橋'],['梅田・大阪站','交通轉乘','適合搭鐵道跨區、從大阪站出發旅行。','梅田 大阪','梅田,大阪站,抵達,返程'],['天王寺','文化與公園','適合天王寺、新世界與南部市區旅程。','天王寺 大阪','天王寺,新世界,阿倍野,大阪城']]
};
function t(){return trips.find(x=>x.id===$('stayDest').value)||trips.find(x=>x.id==='kyoto')}
function currentDraft(){try{return JSON.parse(localStorage.getItem('aifeiler-trip-draft-v1'))||null}catch{return null}}
function updatePlaces(){const trip=t(),draft=currentDraft();let custom=[];if(draft?.destination===trip.id) custom=draft.days.flatMap(d=>d.items).filter(x=>x.type==='景點'&&x.title).map(x=>x.title);
 const values=[...new Set([...custom,...trip.route])];$('stayAttraction').innerHTML=values.map(a=>'<option>'+esc(a)+'</option>').join('');}
function render(){const trip=t(),attraction=$('stayCustom').value.trim()||$('stayAttraction').value||trip.country,where=attraction+' '+trip.country;
 $('stayMapTitle').textContent=attraction+'附近';$('nearMap').href=map('住宿 飯店 near '+where);
 const matched=(areas[trip.id]||[]).slice().sort((a,b)=>Number(b[4].split(',').some(x=>attraction.includes(x)))-Number(a[4].split(',').some(x=>attraction.includes(x))));
 let entries=[[attraction+'周邊','景點優先','直接在地圖查看實際住宿、位置與路線；目前沒有即時距離或房況資料。',where,''],...matched];$('stayCards').innerHTML=entries.map((a,i)=>'<article class="stay-card"><span class="label">'+esc(a[1])+'</span><h3>'+esc(a[0])+'</h3><p>'+esc(a[2])+'</p><div class="actions"><a class="btn outline" href="'+esc(map('hotels near '+a[3]))+'" target="_blank" rel="noopener noreferrer">附近飯店地圖 ↗</a><a class="btn outline" href="https://www.klook.com/zh-TW/hotels/" target="_blank" rel="noopener noreferrer">查訂房 ↗</a><button class="btn gold" data-stay="'+i+'">加入行程</button></div>'+(commonSources[trip.id]&&i?'<p class="hint"><a href="'+esc(commonSources[trip.id])+'" target="_blank" rel="noopener noreferrer">旅遊局區域資料 ↗</a></p>':'')+'</article>').join('');$('stayCards').onclick=e=>{let b=e.target.closest('[data-stay]');if(!b)return;const a=entries[Number(b.dataset.stay)];if(!a)return;window.aifeilerAddLodging('住宿待確認｜'+a[0],'尚未訂房。查詢位置 '+a[3]+'；請確認房價、日期及交通。')};
}
$('stayDest').innerHTML=trips.map(x=>'<option value="'+esc(x.id)+'">'+esc(x.country)+'</option>').join('');$('stayDest').value='kyoto';
$('stayDest').onchange=()=>{updatePlaces();$('stayCustom').value='';render()};$('findStay').onclick=render;
window.addEventListener('hashchange',()=>{if(location.hash==='#lodging'){const draft=currentDraft();if(draft?.destination&&trips.some(t=>t.id===draft.destination))$('stayDest').value=draft.destination;updatePlaces();render()}});
if(location.hash==='#lodging'){const draft=currentDraft();if(draft?.destination&&trips.some(t=>t.id===draft.destination))$('stayDest').value=draft.destination}
updatePlaces();render();
})();
