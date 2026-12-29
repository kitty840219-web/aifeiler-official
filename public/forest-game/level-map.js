// Original ten-stage isometric family map, shared by both playable forest stages.
import {roleName,roleURL,loadRoleAtlas,rolePoseImage} from './role-selector.js?v=forest-notice-10';
const MAP='./roles/map/';
const imgURL=name=>new URL(MAP+name,import.meta.url).href;
const roleArt=(id,pose)=>new URL('./roles/'+id+'/'+pose+'.webp',import.meta.url).href;
const NODES=Object.freeze([
 {level:0,x:.535,y:.929,w:.23,enabled:true,title:'相撲對決',icon:'sumo-level-zero.webp'},
 {level:1,x:.14665249734325186,y:.8636363636363636,w:.1487778958554729,enabled:true,title:'春日森林',icon:'forest.webp'},
 {level:2,x:.6482465462274176,y:.7559808612440191,w:.14027630180658873,enabled:true,title:'紅包接福',icon:'red-envelope.webp'},
 {level:3,x:.7268862911795961,y:.6429425837320574,w:.1339001062699256,enabled:false},
 {level:4,x:.30499468650371947,y:.6052631578947368,w:.12858660998937302,enabled:false},
 {level:5,x:.26461211477151964,y:.49700956937799046,w:.1179596174282678,enabled:false},
 {level:6,x:.6153028692879915,y:.44677033492822965,w:.1126461211477152,enabled:false},
 {level:7,x:.461211477151966,y:.3696172248803828,w:.10945802337938364,enabled:false},
 {level:8,x:.41870350690754515,y:.291866028708134,w:.09776833156216791,enabled:false},
 {level:9,x:.7587672688629118,y:.26555023923444976,w:.09989373007438895,enabled:false},
 {level:10,x:.8618490967056323,y:.19976076555023922,w:.09139213602550478,enabled:false}
]);
// Each x/y is a grounded feet coordinate, not a center; size is proportional to map width.
const PEOPLE=Object.freeze([
 ["xiaoai",0.32,0.923,0.24064],
 ["a-mei",0.928,0.583,0.19456],
 ["lama",0.395,0.501,0.19584],
 ["a-da-zai",0.77,0.222,0.14336],
 ["caro",0.365,0.789,0.20864],
 ["happy-li",0.43,0.614,0.192],
 ["mia",0.792,0.716,0.1984],
 ["una",0.164,0.587,0.17536],
 ["xiao-zheng",0.635,0.294,0.16],
 ["emma",0.643,0.377,0.15104],
 ["yuan-yuan",0.31,0.325,0.14336]
]);
// The guides remain tied to their grounded map coordinates. Later levels use the
// same feature automatically only after their NODES entry becomes enabled.
const GUIDES={
 0:{id:'xiaoai',dx:.064,dy:-.006,bx:.33,by:.805,lines:['點我點我！','來比賽囉！','來PK囉！']},
 1:{id:'xiaoai',dx:-.044,dy:-.009,bx:.33,by:.806,lines:['這邊出發囉！','點第一關！','來森林探險吧！']},
 2:{id:'mia',dx:-.035,dy:.006,bx:.58,by:.675,lines:['紅包在這裡！','下一站來囉！','快點我旁邊！']},
 3:{id:'una',dx:-.025,dy:.004,bx:.83,by:.53,lines:['跟我一起走！','新旅程在這裡！','快來找我！']},
 4:{id:'happy-li',dx:-.027,dy:0,bx:.44,by:.49,lines:['這邊有驚喜！','一起往前走！','輪到這一關囉！']},
 5:{id:'xiao-zheng',dx:.027,dy:.004,bx:.20,by:.35,lines:['準備好了嗎？','快來探險！','出發，向前走！']},
 6:{id:'lama',dx:.025,dy:-.003,bx:.42,by:.39,lines:['來我這邊！','點點亮起的關卡！','加油，我們走！']},
 7:{id:'emma',dx:-.022,dy:.002,bx:.64,by:.275,lines:['新的挑戰來啦！','這條路好有趣！','下一關一起玩！']},
 8:{id:'yuan-yuan',dx:.018,dy:-.003,bx:.29,by:.23,lines:['找到我了嗎？','這裡可以進去！','點一下就出發！']},
 9:{id:'a-mei',dx:-.02,dy:0,bx:.85,by:.49,lines:['我們一起加油！','快來集合！','就差一點啦！']},
 10:{id:'a-da-zai',dx:.016,dy:-.002,bx:.73,by:.13,lines:['最後一站囉！','終點就在這裡！','衝向最後的冒險！']}
};
function createMapScenery(){
 const layer=document.createElement('div');layer.className='forest-map-weather';layer.setAttribute('aria-hidden','true');
 // Normalized coordinates are taped to the actual illustration. Stream highlights are clipped to painted river/waterfall beds.
 layer.innerHTML=`<svg viewBox="0 0 1000 1000" preserveAspectRatio="none" class="forest-map-glints" aria-hidden="true">
 <defs>
 <clipPath id="fm-falls"><path d="M 395 419 Q 452 413 518 415 L 505 427 L 467 435 L 459 452 L 445 459 L 392 464 L 369 459 Q 391 442 395 419 Z"/><path d="M 325 532 L 384 529 L 405 537 L 394 550 L 389 565 L 374 575 L 326 579 L 296 570 Q 316 549 325 532 Z"/></clipPath>
 <clipPath id="fm-river"><path d="M 324 684 Q 353 687 390 683 L 456 692 Q 485 697 535 717 L 521 734 Q 484 739 434 741 L 368 757 L 338 768 L 306 761 L 314 746 L 352 738 L 379 729 L 394 714 Z"/><path d="M 548 805 Q 604 806 648 816 L 709 835 L 780 837 L 862 848 L 942 848 L 985 865 L 1000 895 L 953 906 L 872 893 L 816 900 L 741 884 L 653 875 L 615 852 L 565 835 Z"/></clipPath>
 <radialGradient id="fm-lamp"><stop offset="0" stop-color="#fff9b9" stop-opacity=".95"/><stop offset=".45" stop-color="#f8d45e" stop-opacity=".6"/><stop offset="1" stop-color="#f8a43b" stop-opacity="0"/></radialGradient>
 <radialGradient id="fm-snow"><stop offset="0" stop-color="#fffbe8" stop-opacity=".65"/><stop offset="1" stop-color="#fffbe8" stop-opacity="0"/></radialGradient>
 <clipPath id="fm-peak"><path d="M 412 198 L 519 145 L 550 173 L 615 205 L 588 200 L 544 188 L 523 171 L 517 182 L 503 179 L 489 186 L 474 180 L 449 190 Z"/></clipPath>
 </defs>
 <g clip-path="url(#fm-peak)" class="fm-snowlight"><ellipse cx="522" cy="174" rx="115" ry="36" fill="url(#fm-snow)"/></g>
 <g class="fm-treelight" fill="url(#fm-snow)" opacity=".25"><ellipse cx="898" cy="120" rx="63" ry="12"/><ellipse cx="77" cy="326" rx="55" ry="17"/><ellipse cx="975" cy="371" rx="53" ry="12"/></g>
 <g clip-path="url(#fm-falls)" fill="none" stroke="#e1f5f4" stroke-opacity=".55" stroke-width="4.5" stroke-linecap="round" class="fm-waterfalls"><path stroke-dasharray="10 12" d="M410 406 Q416 429 398 445 T386 470 M448 403 Q446 429 432 441 L420 469 M485 403 Q475 428 464 440 L448 469 M350 518 Q344 541 333 550 L322 585 M382 518 Q377 544 367 556 L355 585"/></g>
 <g clip-path="url(#fm-river)" fill="none" stroke="#d8f4ef" stroke-opacity=".55" stroke-width="2.8" stroke-linecap="round" class="fm-river" stroke-dasharray="24 18 6 33"><path d="M322 688 Q374 696 383 710 Q405 727 374 743 Q344 758 322 764 M424 686 Q486 706 526 719 Q500 732 428 735 M570 812 Q643 835 693 836 T826 854 T1000 878 M620 846 Q694 859 747 870 T871 881 T1005 901"/></g>
 <g fill="url(#fm-lamp)">
 <ellipse class="fm-lantern" cx="853" cy="423" rx="23" ry="14"/><ellipse class="fm-lantern fm-lantern-b" cx="895" cy="410" rx="23" ry="14"/><ellipse class="fm-lantern fm-lantern-c" cx="944" cy="418" rx="23" ry="14"/><ellipse class="fm-lantern fm-lantern-b" cx="664" cy="538" rx="18" ry="12"/><ellipse class="fm-lantern fm-lantern-c" cx="705" cy="536" rx="18" ry="12"/><ellipse class="fm-lantern" cx="745" cy="529" rx="18" ry="12"/>
 </g></svg>`;
 for(const [i,[id,x,y,w]] of [['leaf_gold',.79,.14,.034],['leaf_red',.96,.24,.034],['leaf_gold',.12,.39,.029],['leaf_red',.02,.81,.03],['grass',.04,.92,.12]].entries()){
  const im=document.createElement('img');im.className='forest-map-ornament fm-ornament-'+i;im.alt='';im.draggable=false;im.src=new URL('./roles/fuji/'+id+'.webp',import.meta.url).href;im.style.left=(x*100)+'%';im.style.top=(y*100)+'%';im.style.width=(w*100)+'%';layer.append(im);
 }
 return layer
}

export function consumeMapPlay(){
 const url=new URL(location.href);if(url.searchParams.get('play')!=='1')return false;
 url.searchParams.delete('play');try{history.replaceState(history.state,'',url.href)}catch{}
 return true
}
export function mapPlayURL(url,role){const target=new URL(roleURL(url,role));target.searchParams.set('play','1');return target.href}
export function createLevelMap(options){let map=null;return {open(args){map??=mountLevelMap(options);return map.open(args)},close(){map?.close()},get active(){return !!map?.active}}}
function mountLevelMap({game,onChoose,onBack}){
 let role='xiaoai',restart=false,busy=false;
 const root=document.createElement('section');root.className='forest-level-map';root.hidden=true;root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','選擇森林冒險關卡');root.style.backgroundImage='url("'+imgURL('world.webp')+'")';
 const backgroundPreload=new Image();backgroundPreload.src=imgURL('world.webp');root.append(createMapScenery());
 const figures=new Map(),walkLoads=new Map();const scenery=document.createElement('div');scenery.className='forest-map-family';scenery.setAttribute('aria-hidden','true');
 for(const [i,[id,x,y,w]] of PEOPLE.entries()){
  const figure=document.createElement('div');figure.className='forest-map-person';figure.dataset.person=id;figure.style.setProperty('--x',(x*100)+'%');figure.style.setProperty('--y',(y*100)+'%');figure.style.setProperty('--w',(w*100)+'%');figure.style.setProperty('--wave-delay',(-i*.68)+'s');
  for(const pose of ['front','wave']){const img=document.createElement('img');img.className='forest-map-pose forest-map-'+pose;img.alt='';img.draggable=false;img.decoding='async';img.src=roleArt(id,pose);figure.append(img)}
  scenery.append(figure);figures.set(id,{figure,x,y,w});
 }
 root.append(scenery);
 const openLevels=NODES.filter(node=>node.enabled).map(node=>node.level).join('、');
 const notice='遊戲目前測試中，僅開放第 '+openLevels+' 關，歡迎來挑戰！企業／聯名合作邀約請加官方 LINE @153yhemn ～';
 const header=document.createElement('header');header.className='forest-map-header';
 header.innerHTML='<h1>小艾的森林冒險</h1><p class="forest-map-subtitle">選擇關卡｜旅行地圖</p><div class="forest-map-role forest-map-notice" role="region"><span class="forest-map-notice-label">最新公告📣</span><div class="forest-map-notice-window" aria-hidden="true"><div class="forest-map-notice-track"><span></span><span></span></div></div><button type="button" class="forest-map-notice-toggle" aria-label="暫停公告跑馬燈" aria-pressed="false">Ⅱ</button></div>';root.append(header);
 const noticeBar=header.querySelector('.forest-map-notice'),noticeButton=header.querySelector('.forest-map-notice-toggle');
 noticeBar.setAttribute('aria-label','最新公告：'+notice);
 for(const copy of header.querySelectorAll('.forest-map-notice-track span'))copy.textContent=notice;
 noticeButton.onclick=()=>{const paused=noticeBar.classList.toggle('is-paused');noticeButton.setAttribute('aria-pressed',String(paused));noticeButton.setAttribute('aria-label',paused?'繼續播放公告跑馬燈':'暫停公告跑馬燈');noticeButton.textContent=paused?'▶':'Ⅱ';};
 const buttons=document.createElement('div');buttons.className='forest-map-nodes';buttons.setAttribute('aria-label','第零關及十個冒險關卡');root.append(buttons);
 const activeButtons=[],activeNodes=[];
 for(const node of NODES){
  const button=document.createElement('button');button.type='button';button.className='forest-map-node '+(node.enabled?'map-node-open':'map-node-locked');button.dataset.level=String(node.level);button.style.setProperty('--x',(node.x*100)+'%');button.style.setProperty('--y',(node.y*100)+'%');button.style.setProperty('--w',(node.w*100)+'%');button.disabled=!node.enabled;button.setAttribute('aria-label','第'+node.level+'關・'+(node.enabled?node.title:'未開放'));
  const icon=document.createElement('img');icon.alt='';icon.draggable=false;icon.src=imgURL(node.icon||'locked.webp');button.append(icon);
  const number=document.createElement('span');number.className='forest-map-number';number.textContent=String(node.level);button.append(number);
  if(node.enabled){const label=document.createElement('span');label.className='forest-map-label';label.textContent=node.title;button.append(label);const arrow=document.createElement('span');arrow.className='forest-map-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='▼';button.append(arrow);}
  buttons.append(button);
  if(node.enabled){activeButtons.push(button);activeNodes.push({node,button});button.onclick=async()=>{
   if(busy)return;busy=true;stopGuides();activeButtons.forEach(b=>b.disabled=true);back.disabled=true;error.hidden=true;
   try{await onChoose(node.level,role,restart)}
   catch(e){error.textContent=e?.message||'關卡載入失敗，請再試一次。';error.hidden=false}
   finally{busy=false;activeButtons.forEach(b=>b.disabled=false);back.disabled=false;if(!root.hidden)startGuides()}
  }}
 }
 const error=document.createElement('p');error.className='forest-map-error';error.setAttribute('aria-live','assertive');error.hidden=true;root.append(error);
 const back=document.createElement('button');back.type='button';back.className='forest-map-back';back.textContent='返回選角';back.setAttribute('aria-label','返回角色選擇');back.onclick=()=>{if(busy)return;close();onBack(role,restart)};root.append(back);
 const guideBubble=document.createElement('div');guideBubble.className='forest-guide-bubble';guideBubble.hidden=true;guideBubble.setAttribute('aria-hidden','true');root.append(guideBubble);
 let guideTimer=0,walkTimer=0,currentGuide=null,guideIndex=0,guideRound=0;
 function prepareWalk(id){
  if(walkLoads.has(id))return;
  const actor=figures.get(id);if(!actor)return;
  walkLoads.set(id,loadRoleAtlas(id,1).then(atlas=>{
   for(let i=0;i<3;i++){const image=document.createElement('img');image.className='forest-map-pose forest-map-walk walk-'+i;image.alt='';image.draggable=false;image.src=rolePoseImage(atlas,'run'+(i+1));actor.figure.append(image)}
   actor.figure.classList.add('walk-ready');
  }).catch(()=>{}));
 }
 function clearHighlight(){
  for(const b of activeButtons)b.classList.remove('map-guide-active');
  if(currentGuide){const {figure,x,y}=currentGuide;figure.classList.remove('guide-walking','guide-speaking');figure.style.setProperty('--x',x*100+'%');figure.style.setProperty('--y',y*100+'%');currentGuide=null;}
  guideBubble.hidden=true;clearTimeout(walkTimer);
 }
 function stopGuides(){clearTimeout(guideTimer);clearHighlight();}
 function showGuide(){
  if(root.hidden||busy||!activeNodes.length)return;
  clearHighlight();const {node,button}=activeNodes[guideIndex%activeNodes.length],guide=GUIDES[node.level];button.classList.add('map-guide-active');
  if(guide&&figures.has(guide.id)){
   const actor=figures.get(guide.id);currentGuide=actor;prepareWalk(guide.id);
   const {figure,x,y}=actor;figure.style.setProperty('--guide-face',guide.dx<0?'-1':'1');
   if(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){figure.classList.add('guide-walking');figure.style.setProperty('--x',(x+guide.dx)*100+'%');figure.style.setProperty('--y',(y+guide.dy)*100+'%');}
   const line=guide.lines[guideRound%guide.lines.length];guideBubble.textContent=line;guideBubble.style.setProperty('--bx',guide.bx*100+'%');guideBubble.style.setProperty('--by',guide.by*100+'%');
   walkTimer=setTimeout(()=>{if(root.hidden||currentGuide!==actor)return;figure.classList.remove('guide-walking');figure.classList.add('guide-speaking');guideBubble.hidden=false;},650);
  }
  guideIndex++;if(guideIndex%activeNodes.length===0)guideRound++;
  guideTimer=setTimeout(showGuide,4200);
 }
 function startGuides(){stopGuides();guideIndex=0;guideRound=0;for(const {node} of activeNodes){const guide=GUIDES[node.level];if(guide)prepareWalk(guide.id)}showGuide()}
 game.append(root);
 function open({selected,again=false}={}){role=selected||role;restart=again;busy=false;error.hidden=true;back.disabled=false;activeButtons.forEach(b=>b.disabled=false);noticeBar.setAttribute('aria-label','最新公告：'+notice+'　冒險夥伴：'+roleName(role));root.hidden=false;startGuides();try{activeButtons[0].focus({preventScroll:true})}catch{}}
 function close(){stopGuides();root.hidden=true}
 return {open,close,get active(){return !root.hidden}};
}
