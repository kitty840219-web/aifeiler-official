import {createFamilyWelcome} from './welcome-scene.js?v=forest-welcome-6';
// Approved family character roster and shared forest selector for both playable levels.
const ROSTER=Object.freeze([
  {id:'xiaoai',name:'小艾'}, {id:'a-mei',name:'阿梅'}, {id:'lama',name:'Lama'},
  {id:'a-da-zai',name:'阿達仔'}, {id:'caro',name:'卡羅'}, {id:'happy-li',name:'快樂李'},
  {id:'mia',name:'Mia'}, {id:'una',name:'Una'}, {id:'xiao-zheng',name:'小政'},
  {id:'emma',name:'Emma'}, {id:'yuan-yuan',name:'媛媛'}, {id:'kun',name:'Kun'}
]);
const POSES=['idle','run1','run2','run3','crouch','jump','land','joy'],CELL=256;
const KEY='aifeiler-forest-role', atlases=new Map();
const valid=id=>ROSTER.some(r=>r.id===id);
const asset=(id,file)=>new URL('roles/'+id+'/'+file,import.meta.url).href;
const background=new URL('roles/fuji/base.webp',import.meta.url).href;
const FUJI_LAYOUT={branch:[-.06,-.05,.58],blue_flower:[.69,.01,.37],grass:[.02,.78,.22],coral_flower:[.66,.76,.42],bird1:[.60,.145,.075],bird2:[.53,.18,.06],leaf_red:[.11,.22,.045],leaf_gold:[.83,.34,.045]};
function createFujiScenery(root){
 const scenery=document.createElement('div');scenery.className='family-fuji-scenery';scenery.setAttribute('aria-hidden','true');
 for(const [id,[x,y,width]] of Object.entries(FUJI_LAYOUT)){
  const img=new Image();img.className='family-fuji-part fuji-'+id;img.alt='';img.draggable=false;img.decoding='async';img.style.left=(x*100)+'%';img.style.top=(y*100)+'%';img.style.width=(width*100)+'%';img.src=new URL('roles/fuji/'+id+'.webp',import.meta.url).href;scenery.append(img);
 }root.prepend(scenery);
}
export const roleName=id=>ROSTER.find(r=>r.id===id)?.name||ROSTER[0].name;
export function readRole(){
  const query=new URLSearchParams(location.search).get('role');if(valid(query))return query;
  try{const stored=localStorage.getItem(KEY);if(valid(stored))return stored}catch{}
  return ROSTER[0].id;
}
export function rememberRole(id){if(!valid(id))return;try{localStorage.setItem(KEY,id)}catch{}try{const current=new URL(location.href);current.searchParams.set('role',id);history.replaceState(history.state,'',current.href)}catch{}}
export function roleURL(url,id){const target=new URL(url,location.href);target.searchParams.set('v','forest-kitchen-16');if(valid(id))target.searchParams.set('role',id);return target.href}
function stageId(id,level){return id==='xiaoai'&&level===2?'xiaoai-l2':id}
export function loadRoleAtlas(id,level){
  const key=stageId(valid(id)?id:'xiaoai',level);
  if(!atlases.has(key)){
    const promise=new Promise((resolve,reject)=>{
      const image=new Image(); image.onload=()=>{if(image.naturalWidth!==CELL*4||image.naturalHeight!==CELL*2){reject(new Error('角色圖格尺寸不正確'));return;}resolve(image)};
      image.onerror=()=>reject(new Error('角色素材載入失敗'));image.src=asset(key,'play.webp');
    });atlases.set(key,promise);promise.catch(()=>atlases.delete(key));
  }return atlases.get(key)
}
export async function loadRoleReactions(id,level){
 const key=stageId(valid(id)?id:'xiaoai',level);const [hurt,fall]=await Promise.all([loadPreviewPose(key,'hurt'),loadPreviewPose(key,'fall')]);return {hurt,fall};
}
export function drawRoleReaction(ctx,reactions,pose,x,feet,visualHeight,facing=1){
 const image=reactions?.[pose];if(!image)return false;
 // Reaction art has the same 464px foot line, but the seated/crying artwork should be visibly lower than its standing reference.
 const factor=pose==='hurt'?.68:.95;const size=visualHeight*512/400*factor;
 ctx.save();ctx.translate(x,feet-2);ctx.scale(facing<0?-1:1,1);ctx.globalAlpha=1;ctx.drawImage(image,-size/2,-464*size/512,size,size);ctx.restore();return true;
}

export function drawRoleSprite(ctx,sheet,pose,x,feet,visualHeight,facing=1,opacity=1){
  if(!sheet)return false;
  const i=Math.max(0,POSES.indexOf(pose));
  // Approved source PNGs use 512x512, visible idle 400 px, and a shared foot baseline at 464 px.
  // Downsampled frames use 256x256, visible baseline height 200 px, feet at 232 px.
  const size=visualHeight*CELL/200;
  ctx.save();ctx.translate(x,feet-2);ctx.scale(facing<0?-1:1,1);ctx.globalAlpha=opacity;
  ctx.drawImage(sheet,(i%4)*CELL,Math.floor(i/4)*CELL,CELL,CELL,-size/2,-232*size/CELL,size,size);
  ctx.restore();return true
}
export function rolePoseImage(sheet,pose){
  if(!sheet)return '';
  const i=Math.max(0,POSES.indexOf(pose)), canvas=document.createElement('canvas');canvas.width=canvas.height=CELL;
  canvas.getContext('2d').drawImage(sheet,(i%4)*CELL,Math.floor(i/4)*CELL,CELL,CELL,0,0,CELL,CELL);
  return canvas.toDataURL('image/png');
}

// Preview-only poses: actual eight directional views, with motion from the approved play atlas.
const PREVIEW_SEQUENCE=Object.freeze([
 ['front',650],['wave',760],['turn',440],['idle',420],['back_right',440],['back',550],
 ['back_left',440],['left',440],['front_left',440],['front',600],
 ['run1',145],['run2',145],['run3',145],['run1',145],['run2',145],['run3',145],
 ['crouch',180],['jump',185,-34],['jump',225,-58],['jump',185,-30],['land',230],['joy',530],['front',600]
]);
const previewImages=new Map();
function loadPreviewPose(id,pose){
 const key=id+'/'+pose;if(!previewImages.has(key)){
   const pending=new Promise((resolve,reject)=>{const img=new Image();img.decoding='async';img.onload=()=>{if(img.naturalWidth!==512||img.naturalHeight!==512){reject(new Error('角色預覽尺寸錯誤'));return}resolve(img)};img.onerror=()=>reject(new Error('角色預覽素材載入失敗'));img.src=asset(id,pose+'.webp')});
   previewImages.set(key,pending);pending.catch(()=>previewImages.delete(key));
 }return previewImages.get(key)
}
function animateRolePreview(wrapper,id,level){
 const key=stageId(id,level);let cancelled=false,raf=0,started=0,previous=-1;
 const still=new Image();still.className='family-motion-still';still.alt='';still.draggable=false;still.src=asset(key,'front.webp');
 const canvas=document.createElement('canvas');canvas.className='family-motion-canvas';canvas.width=canvas.height=512;canvas.hidden=true;canvas.setAttribute('aria-hidden','true');
 wrapper.replaceChildren(still,canvas);
 const stop=()=>{cancelled=true;if(raf)cancelAnimationFrame(raf)};
 if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return stop;
 const external=['front','wave','turn','back_right','back','back_left','left','front_left'];
 const sequence=PREVIEW_SEQUENCE;
 const total=sequence.reduce((sum,f)=>sum+f[1],0);
 Promise.all([loadRoleAtlas(id,level),...external.map(p=>loadPreviewPose(key,p))]).then(([sheet,...poses])=>{
  if(cancelled)return;const ctx=canvas.getContext('2d');if(!ctx)return;
  const art=Object.fromEntries(external.map((p,i)=>[p,poses[i]]));canvas.hidden=false;still.hidden=true;
  function tick(now){
   if(cancelled)return;if(!started)started=now;
   let passed=(now-started)%total,index=0;while(index<sequence.length-1&&passed>=sequence[index][1]){passed-=sequence[index][1];index++}
   if(index!==previous){
    previous=index;const [pose,,lift=0]=sequence[index];ctx.clearRect(0,0,512,512);
    if(art[pose])ctx.drawImage(art[pose],0,lift,512,512);
    else {const j=POSES.indexOf(pose);if(j>=0)ctx.drawImage(sheet,j%4*CELL,Math.floor(j/4)*CELL,CELL,CELL,0,lift,512,512);}
    canvas.dataset.frame=pose;
   }
   raf=requestAnimationFrame(tick)
   }
   raf=requestAnimationFrame(tick)
 }).catch(()=>{ /* Front-facing still remains usable if one animation asset is temporarily offline. */ });
 return stop
}

function createShowcaseEffects(panel){
 const layer=document.createElement('div');layer.className='family-showcase-effects';layer.setAttribute('aria-hidden','true');
 layer.innerHTML=`<svg class="family-showcase-light" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
 <defs><radialGradient id="fs-light"><stop offset="0" stop-color="#fff6b8" stop-opacity=".92"/><stop offset=".45" stop-color="#fccb5f" stop-opacity=".48"/><stop offset="1" stop-color="#efb75f" stop-opacity="0"/></radialGradient><clipPath id="fs-water"><path d="M 706 309 L 768 307 L 759 318 L 737 330 L 724 349 L 699 353 L 672 357 L 658 350 L 683 333 L 689 321 Z M 667 372 L 734 367 L 715 382 L 698 407 L 659 427 L 623 433 L 612 421 L 638 408 L 649 386 Z"/></clipPath></defs>
 <g clip-path="url(#fs-water)" fill="none" stroke="#d8f1ec" stroke-width="3.5" stroke-linecap="round" stroke-opacity=".38" stroke-dasharray="8 18" class="fs-water"><path d="M728 298 L708 326 L696 349 L672 362 M755 300 L736 324 L723 347 M691 363 L671 387 L660 404 L630 439 M727 363 L703 395 L673 423"/></g>
 <g fill="url(#fs-light)"><ellipse class="fs-lantern" cx="70" cy="381" rx="29" ry="17"/><ellipse class="fs-lantern fs-lantern2" cx="394" cy="446" rx="28" ry="17"/></g></svg>`;
 for(const [i,[id,x,y,w]] of [['leaf_gold',.10,.14,.035],['leaf_red',.85,.16,.031]].entries()){
  const im=document.createElement('img');im.className='family-showcase-leaf family-showcase-leaf-'+i;im.alt='';im.draggable=false;im.src=new URL('roles/fuji/'+id+'.webp',import.meta.url).href;im.style.left=(x*100)+'%';im.style.top=(y*100)+'%';im.style.width=(w*100)+'%';layer.append(im);
 }panel.prepend(layer)
}

export function createRoleSelector({game,level,selected,onConfirm,onBack,onWelcomeStart}){
  let choice=valid(selected)?selected:'xiaoai', timer=0, restart=false, busy=false, sumoWrap=null, sumoListener=null;
  const root=document.createElement('section');root.className='family-role-overlay';root.dataset.roleMenu='';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','森林冒險角色選擇');root.hidden=true;
  root.innerHTML='<div class="family-welcome family-welcome-showcase" hidden><button class="family-music-prompt" type="button" hidden>♫ 點一下開啟音樂</button><header class="family-household-title"><h1><span>歡迎來到</span><strong>艾飛樂的家族<br>森林冒險</strong></h1></header><p class="family-welcome-tagline">與家人一起踏上森林旅程</p><button class="family-skip" type="button">開始遊戲</button><p class="family-welcome-credit">AIFEILER · ORIGINAL GAME</p></div><div class="family-panel" hidden><header><p class="family-kicker">AIFEILER · FOREST ADVENTURE</p><h1>選擇你的冒險夥伴</h1><p class="family-sub">每位角色都有自己的動作與造型</p></header><div class="family-preview" aria-hidden="true"></div><p class="family-picked" aria-live="polite"></p><div class="family-grid" aria-label="選擇冒險夥伴"></div><p class="family-error" aria-live="assertive" hidden></p><div class="family-actions"><button type="button" class="family-start">選擇人物</button></div></div>';
  game.append(root);
  const $=s=>root.querySelector(s),welcome=$('.family-welcome'),panel=$('.family-panel'),grid=$('.family-grid'),preview=$('.family-preview'),picked=$('.family-picked'),error=$('.family-error'),start=$('.family-start');
  let pickerArtReady=false;function ensurePickerArt(){if(pickerArtReady)return;pickerArtReady=true;root.style.backgroundImage='url("'+background+'")';createFujiScenery(root);createShowcaseEffects(panel);for(const role of ROSTER){const thumb=cards.get(role.id).querySelector('.family-thumb');images(thumb,stageId(role.id,level),['front']);}}
  const images=(wrapper,id,poses=['front','wave','turn'])=>{for(const pose of poses){const i=new Image();i.className='family-pose family-pose-'+pose;i.alt='';i.decoding='async';i.draggable=false;i.src=asset(id,pose+'.webp');wrapper.append(i)}};
  let welcomeScene=null;
  const cards=new Map();
  for(const role of ROSTER){
    const button=document.createElement('button');button.type='button'; button.className='family-role-card';button.setAttribute('aria-label',role.name);button.dataset.role=role.id;
    const thumb=document.createElement('span');thumb.className='family-thumb';thumb.setAttribute('aria-hidden','true');/* Thumbnails are requested when the selector actually opens. */
    const label=document.createElement('span');label.className='family-role-name';label.textContent=role.name;button.append(thumb,label);grid.append(button);cards.set(role.id,button);
    button.addEventListener('click',()=>{if(busy)return;choice=role.id;error.hidden=true;refresh()});
  }
  if(onBack){const back=document.createElement('button');back.type='button';back.className='family-back';back.textContent='← 第一關';back.setAttribute('aria-label','返回第一關・春日森林');$('.family-actions').append(back);back.onclick=()=>{if(!busy)onBack(choice)}}
  let previewId='',stopPreview=()=>{};function refresh(showMotion=true){if(showMotion&&previewId!==choice){stopPreview();previewId=choice;stopPreview=animateRolePreview(preview,choice,level);}for(const [id,button] of cards){const chosen=id===choice;button.setAttribute('aria-pressed',String(chosen));button.classList.toggle('family-selected',chosen)}picked.textContent=roleName(choice);picked.setAttribute('aria-label','已選擇：'+roleName(choice))}
  function stopSumo(){if(sumoListener){window.removeEventListener('message',sumoListener);sumoListener=null}sumoWrap?.remove();sumoWrap=null}
  function select(){
    stopSumo();clearTimeout(timer);welcomeScene?.stop();welcome.hidden=true;ensurePickerArt();panel.hidden=false;panel.classList.remove('family-enter');void panel.offsetWidth;panel.classList.add('family-enter');refresh();
    const first=cards.get(choice);try{first?.focus({preventScroll:true})}catch{}
  }
  const startLabel=level===2?'開始第二關':'選擇人物';start.textContent=startLabel;
  const musicPrompt=$('.family-music-prompt');let musicRequest=0;
  async function activateWelcomeMusic(){if(!onWelcomeStart)return;const request=++musicRequest;let played=null;try{played=await onWelcomeStart()}catch{played=false}if(request!==musicRequest||welcome.hidden)return;musicPrompt.hidden=played!==false;}
  welcome.addEventListener('click',event=>{if(!event.target.closest('.family-skip'))void activateWelcomeMusic()});
  function launchSumo(onReplayDone){
    if(level!==1&&!onReplayDone){select();return}
    if(sumoWrap)return;
    welcomeScene?.stop();welcome.hidden=true;panel.hidden=true;stopPreview();previewId='';
    const wrap=document.createElement('div');wrap.className='family-sumo-frame';wrap.setAttribute('aria-label','相撲挑戰');
    Object.assign(wrap.style,{position:'absolute',inset:'0',overflow:'hidden',zIndex:'30',background:'#6d2422'});
    const frame=document.createElement('iframe');frame.title='快樂相撲・家人 PK';frame.setAttribute('allow','autoplay');frame.setAttribute('allowfullscreen','');
    Object.assign(frame.style,{position:'absolute',inset:'0',width:'100%',height:'100%',border:'0',display:'block'});
    const loading=document.createElement('div');Object.assign(loading.style,{position:'absolute',inset:'0',display:'grid',placeContent:'center',gap:'1em',textAlign:'center',color:'#ffedbd',background:'#6d2422',zIndex:'1',padding:'8%'});
    const text=document.createElement('p');text.textContent='準備快樂相撲…';
    const complete=winner=>{if(typeof onReplayDone==='function'){close();onReplayDone();return}if(valid(winner))choice=winner;select()};
    const skip=document.createElement('button');skip.type='button';skip.textContent='略過相撲，開始森林冒險';Object.assign(skip.style,{border:'1px solid #dfbb75',borderRadius:'15px',background:'#335449',color:'#fff2cf',fontWeight:'700',padding:'12px',cursor:'pointer'});skip.onclick=()=>complete(choice);
    loading.append(text,skip);wrap.append(frame,loading);sumoWrap=wrap;root.append(wrap);
    sumoListener=event=>{
      if(event.origin!==location.origin||event.source!==frame.contentWindow)return;
      if(event.data?.type==='aifeiler-sumo-ready'){loading.remove();return}
      if(event.data?.type==='aifeiler-sumo-completed'){complete(event.data.role)}
    };
    window.addEventListener('message',sumoListener);
    const url=new URL('./sumo-prelude-v5.html',import.meta.url);url.searchParams.set('role',choice);frame.src=url.href;
  }
  $('.family-skip').onclick=()=>{void onWelcomeStart?.();launchSumo()};
  start.onclick=async()=>{
    if(busy)return;busy=true;start.disabled=true;start.textContent='正在準備角色…';error.hidden=true;
    try{await onConfirm(choice,restart);rememberRole(choice);close()}catch(e){error.textContent=e?.message||'角色素材無法載入，請再試一次。';error.hidden=false;}
    finally{busy=false;start.disabled=false;start.textContent=startLabel}
  };
  function open({welcome:showWelcome=false,restart:shouldRestart=false,selected:id=choice}={}){
    stopSumo();clearTimeout(timer);if(valid(id))choice=id;restart=shouldRestart;busy=false;error.hidden=true;start.disabled=false;start.textContent=startLabel;root.hidden=false;stopPreview();previewId='';if(!showWelcome)ensurePickerArt();refresh(!showWelcome);
    panel.hidden=showWelcome;welcome.hidden=!showWelcome;
    if(showWelcome){if(level===1&&!welcomeScene)welcomeScene=createFamilyWelcome(welcome);welcome.classList.remove('family-enter');void welcome.offsetWidth;welcome.classList.add('family-enter');welcomeScene?.play();musicPrompt.hidden=true;void activateWelcomeMusic();try{$('.family-skip').focus({preventScroll:true})}catch{}}else select()
  }
  function close(){welcomeScene?.stop();stopSumo();clearTimeout(timer);stopPreview();previewId='';root.hidden=true}
  function openSumo({selected:id=choice,onDone}={}){welcomeScene?.stop();stopSumo();if(valid(id))choice=id;root.hidden=false;welcome.hidden=true;panel.hidden=true;launchSumo(onDone)}
  return {open,openSumo,close,get active(){return !root.hidden}};
}
