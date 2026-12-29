import {TARGET,LIVES,DURATION,FINISH,makeRows,scatterRows,raceSpeed,STAGES,pickupPoints,stageEnd,HAZARDS,hazardPenalty,outcome,distanceAt,touchZone} from './logic.mjs?v=forest-sled-25';
import {readRole,rememberRole,roleURL} from '../role-selector.js?v=forest-sled-25';
import {axisTilt,createTilt,calibrate,tiltStep,tiltPermission} from './tilt.mjs?v=forest-sled-25';
const $=s=>document.querySelector(s), roles={'xiaoai':'小艾','kun':'Kun','lama':'Lama','caro':'卡羅','happy-li':'快樂李','una':'Una','xiao-zheng':'小政','emma':'Emma','a-mei':'阿梅','yuan-yuan':'媛媛','mia':'Mia','a-da-zai':'阿達仔'};
let role=readRole(); if(!roles[role])role='xiaoai';
const select=$('#role'); for(const [slug,name] of Object.entries(roles)){const o=new Option(name,slug);select.add(o)}select.value=role;
let selected=1, x=1, score=0, hearts=3, elapsed=0, running=false, paused=false, state='ready', rows=[], oldTime=0, raf=0, cleanupBubble=0, poseTimer=0, lastBubble=-2, soundContext, lastPose='back', streak=0,best=0,near=0,count=0,countText='',holdTimer=0,holdRepeat=0,manualUntil=0,hitReaction=0,invincibleUntil=0,wallElapsed=0,boostUntil=0,stage=0,totalScore=0,permissionTried=false;
const scene=$('#scene'), sled=$('#sled'), rider=$('#rider'), objects=$('#objects'), preview=$('#preview');
function mapURL(){const u=new URL(roleURL('../index.html',role));u.searchParams.set('map','1');return u.href}
const roleSrc=(pose)=>'assets/roles/'+role+'/'+pose+'.webp';
function setPose(p){if(lastPose!==p||rider.getAttribute('src')!==roleSrc(p)){rider.src=roleSrc(p);lastPose=p;sled.setAttribute('data-pose',p)}}
const sleeves={'xiaoai':'#bb786a','kun':'#c7b89d','lama':'#72666b','caro':'#bc8b50','happy-li':'#4e6188','una':'#66616b','xiao-zheng':'#434345','emma':'#ddd4c4','a-mei':'#b94d48','yuan-yuan':'#c68d88','mia':'#8f6858','a-da-zai':'#574b46'};
function updateRole(){role=select.value;rememberRole(role);for(const a of [document.querySelector('.headrow a'),document.querySelector('#settings a'),document.querySelector('#mapBack')])if(a)a.href=mapURL();sled.style.setProperty('--sleeve',sleeves[role]);sled.setAttribute('data-role',role);preview.src=roleSrc('front');setPose('back'); let u=new URL(location.href);u.searchParams.set('role',role);history.replaceState(null,'',u)}
select.onchange=updateRole; updateRole();
let audioOn=true;try{audioOn=localStorage.getItem('level7-audio')!=='off'}catch{}
// Short, quiet non-vocal cues with a separate impact signature per obstacle.
const impactSounds={
 rock:['triangle',168,60,.16,.067],
 bank:['sine',110,48,.19,.045],
 snowman:['triangle',330,100,.23,.043],
 bear:['triangle',95,55,.27,.064],
 penguin:['sine',410,180,.21,.038],
 snowball:['sine',720,290,.13,.041],
 ice:['sine',500,85,.25,.043]
};
function sfx(kind){if(!audioOn)return;try{
 soundContext??=new (window.AudioContext||window.webkitAudioContext)();if(soundContext.state==='suspended')soundContext.resume();
 const osc=soundContext.createOscillator(),g=soundContext.createGain(),t=soundContext.currentTime;
 const [type,from,to,duration,volume]=impactSounds[kind]||(kind==='win'?['sine',750,1000,.14,.05]:['sine',560,780,.12,.047]);
 osc.type=type;osc.frequency.setValueAtTime(from,t);osc.frequency.exponentialRampToValueAtTime(to,t+duration*.8);
 g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(volume,t+.014);g.gain.exponentialRampToValueAtTime(.001,t+duration);
 osc.connect(g).connect(soundContext.destination);osc.start(t);osc.stop(t+duration+.01)
}catch{}}
function say(text){const b=$('#bubble');b.textContent=text;b.classList.add('show');clearTimeout(cleanupBubble);cleanupBubble=setTimeout(()=>b.classList.remove('show'),950)}
function setLane(n){
 if(!running||paused||count>0||hitReaction>0||n===selected)return;
 const dir=n-selected;selected=n;setPose(dir<0?'back_left':'back_right');clearTimeout(poseTimer);poseTimer=setTimeout(()=>{if(!hitReaction)setPose('back')},180)
}
function move(dir){manualUntil=performance.now()+850;setLane(Math.max(0,Math.min(2,selected+dir)))}
const tilt=createTilt();let tiltOn=false,tiltSeen=false,tiltTimer=0,tiltAttached=false;
const tiltStatus=$('#tiltStatus'),calibrateButton=$('#calibrate');
function updateTiltUI(msg){tiltStatus.textContent=msg}
function orientation(event){
 const angle=screen.orientation?.angle??window.orientation??0;
 const v=axisTilt(event,angle);if(v===null)return;
 tiltSeen=true;clearTimeout(tiltTimer);
 const lane=tiltStep(tilt,v,performance.now(),{enter:5,exit:2.8});
 if(tiltStatus.textContent!=='體感已啟用・也可觸控')updateTiltUI('體感已啟用・也可觸控');
 if(performance.now()>=manualUntil&&scenePointer===null)setLane(lane)
}
function detachTilt(){clearTimeout(tiltTimer);window.removeEventListener('deviceorientation',orientation);window.removeEventListener('orientationchange',resetTilt);tiltAttached=false}
function resetTilt(){calibrate(tilt);tiltSeen=false;updateTiltUI('保持自然直握，校正中…');clearTimeout(tiltTimer);if(tiltOn)tiltTimer=setTimeout(()=>{if(!tiltSeen)updateTiltUI('未收到感應資料，仍可點按雪道')},2500)}
function attachTilt(){if(tiltAttached)detachTilt();window.addEventListener('deviceorientation',orientation,{passive:true});window.addEventListener('orientationchange',resetTilt,{passive:true});tiltAttached=true;resetTilt()}
let requestingTilt=false;
async function enableTilt(){
 if(requestingTilt)return;permissionTried=true;requestingTilt=true;
 const result=await tiltPermission(window.DeviceOrientationEvent);
 requestingTilt=false;
 if(result!=='granted'){tiltOn=false;updateTiltUI('左右點按也能滑行');return}
 tiltOn=true;if(running)attachTilt();
}
calibrateButton.onclick=()=>{settings.close();if(tiltOn){attachTilt()}else enableTilt()};
window.addEventListener('pagehide',detachTilt);
function feedback(text){const b=$('#combo');b.hidden=false;b.textContent=text;b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}
function starBurst(points=1){const e=document.createElement('div');e.className='starBurst';e.textContent='✦ +'+points;e.style.left=(50+(x-1)*29)+'%';e.style.top='63%';scene.append(e);setTimeout(()=>e.remove(),650)}

function updateHUD(){$('#stageLabel').textContent='第七關・'+(stage+1)+'/3';$('#speed').textContent='速度 '+raceSpeed(elapsed,wallElapsed<boostUntil,stage).toFixed(1)+'×';$('#hearts').textContent='♥'.repeat(hearts)+'♡'.repeat(3-hearts);$('#score').textContent=String(score).padStart(2,'0')+'/'+STAGES[stage].target;$('#distance').textContent=distanceAt(elapsed);$('#timer').textContent='⏱ '+Math.max(0,Math.ceil(DURATION-wallElapsed))+' 秒';$('#bar').style.width=(elapsed/DURATION*100)+'%'}
function addObj(kind,lane,product){
 const e=document.createElement('div');e.className='obj '+kind;
 if(product){const base=document.createElement('span');base.className='pickup-pedestal';const im=document.createElement('img');im.className='pickup-item';im.src='assets/merchandise/'+product+'.webp';im.alt='';im.draggable=false;e.append(base,im)}
 if(HAZARDS[kind]){e.classList.add('hazard');const b=document.createElement('span');b.className='hazard-talk';b.textContent=HAZARDS[kind].warning;e.append(b)}
 objects.append(e);return{kind,lane,e}
}
function clearHazard(){sled.removeAttribute('data-crash');const el=$('#hazardReaction');el.hidden=true;el.className='hazardReaction';el.replaceChildren()}
function showHazard(kind){const h=HAZARDS[kind]||HAZARDS.rock;clearHazard();sled.setAttribute('data-crash',h.animation);sled.style.setProperty('--crash-duration',h.duration+'s');const el=$('#hazardReaction');el.hidden=false;el.style.setProperty('--crash-duration',h.duration+'s');el.classList.add(h.animation);if(['bear','snowball','penguin','snowman','ice'].includes(kind)){const im=document.createElement('img');im.src=kind==='bear'?'assets/bear-roar.webp':'assets/'+kind+'.svg';im.alt='';el.append(im)}if(h.animation==='bear'){for(let i=0;i<2;i++){const paw=document.createElement('i');paw.className='bear-paw paw-'+i;el.append(paw)}}if(h.animation==='snowman'){for(let i=0;i<7;i++){const puff=document.createElement('i');puff.className='snow-puff';puff.style.setProperty('--a',(i*51)+'deg');el.append(puff)}}return h}

// Camera moves through coherent whole landscapes. Every trunk and cabin stays attached to its snowbank.
const LANDSCAPES=['snow-scene-cloudless.webp','snow-scene-village.webp','snow-scene-forest.webp'];
const SCENE_SEQUENCES=[[0,1,2,1],[1,2,0,2],[2,1,2,0]];
let landscapeSection=-1,activePanel=0;
const landscapePanels=[$('#landscapeA'),$('#landscapeB')];
if(typeof Image!=='undefined')for(const asset of LANDSCAPES){const im=new Image();im.src='assets/'+asset}
function setLandscape(panel,asset){panel.style.backgroundImage='url("assets/'+asset+'")'}
function initScenery(){
 landscapeSection=-1;activePanel=0;$('#roadside').replaceChildren();
 for(const panel of landscapePanels)panel.classList.remove('active');
 updateScenery(0);
}
function updateScenery(course){
 const seq=SCENE_SEQUENCES[stage]||SCENE_SEQUENCES[0];
 const f=Math.max(0,Math.min(.999,course/DURATION))*seq.length;
 const section=Math.floor(f),fraction=f-section;
 const totalProgress=(stage+Math.max(0,Math.min(1,course/DURATION)))/3;
 // Both full landscapes share the same vanishing point; uniformly zooming keeps lane geometry stable.
 const scale=1+.27*totalProgress;
 scene.style.setProperty('--landscape-scale',String(scale));
 if(section!==landscapeSection){
  if(landscapeSection>=0)activePanel=1-activePanel;
  const panel=landscapePanels[activePanel],old=landscapePanels[1-activePanel];
  setLandscape(panel,LANDSCAPES[seq[section]]);panel.classList.add('active');old.classList.remove('active');landscapeSection=section;
 }
}
function start(){
 playMusic();$('#mapBack').hidden=true;$('#catalogLink').hidden=true;$('#prizeNote').hidden=true; $('#celebration').hidden=true;$('#celebration').replaceChildren();clearHazard();
 cancelAnimationFrame(raf);releaseHold();scenePointer=null;gesture=null;detachTilt();if(tiltOn)attachTilt();sled.classList.remove('tumble','recovering','hit');
 initScenery();rows=scatterRows(makeRows(Math.random,stage)).map(r=>({...r,els:null,done:false}));objects.replaceChildren();score=0;hearts=3;elapsed=0;wallElapsed=0;boostUntil=0;selected=1;x=1;streak=0;best=0;near=0;count=2.5;countText='';hitReaction=0;invincibleUntil=0;lastBubble=-2;running=true;paused=false;state='playing';oldTime=performance.now();$('#overlay').hidden=true;$('.game').classList.remove('paused');$('#hint').textContent='左右傾斜／滑動・點中央加速！';$('#tapzones').classList.add('guide');setTimeout(()=>$('#tapzones').classList.remove('guide'),6500);$('#combo').hidden=true;$('#countdown').hidden=false;$('#countdown').textContent='3';$('#roadFX').classList.remove('fast','boost');sled.style.left='50%';setPose('back');updateHUD();sfx('star');raf=requestAnimationFrame(frame)
}
function winConfetti(){
 const c=$('#celebration');c.hidden=false;c.replaceChildren();
 for(let i=0;i<36;i++){const e=document.createElement('i');e.style.left=(i*37%100)+'%';e.style.animationDelay=(i%9)*.09+'s';e.style.background=['#ffd56f','#ec8170','#83b6c8','#fff1c6'][i%4];c.append(e)}
 for(let i=0;i<4;i++)setTimeout(()=>sfx('win'),i*155);
}
function finish(status){
 $('#adventureCard').dataset.view=status;
 running=false;paused=false;releaseHold();scenePointer=null;gesture=null;detachTilt();$('#countdown').hidden=true;cancelAnimationFrame(raf);$('#overlay').hidden=false;
 if(status==='won'){
  totalScore+=score;
  if(stage<2){state='stage-won';$('#choose').hidden=true;$('#overlayTitle').textContent='第 '+(stage+1)+' 段過關！';$('#overlayDesc').textContent='本段 '+score+' 分！接下來：'+STAGES[stage+1].name+'，目標 '+STAGES[stage+1].target+' 分。';preview.src=roleSrc('party');$('#start').textContent='進入第 '+(stage+2)+' 段';sfx('win');return}
  state='won';$('#mapBack').hidden=false;$('#catalogLink').hidden=false;$('#prizeNote').hidden=false;$('#choose').hidden=false;$('#overlayTitle').textContent='三關全數過關！';$('#overlayDesc').textContent=roles[role]+' 完成富士山三段挑戰！總分 '+totalScore+' 分，太厲害了！';preview.src=roleSrc('party');$('#start').textContent='再挑戰一次';$('#hint').textContent='★ 三關全數完成　恭喜獲勝！';winConfetti();return
 }
 state='lost';$('#mapBack').hidden=false;$('#catalogLink').hidden=false;$('#prizeNote').hidden=false;$('#choose').hidden=true;$('#overlayTitle').textContent='第 '+(stage+1)+' 段，再試一次！';$('#overlayDesc').textContent=(hearts<=0?'小心雪地石頭！':'還差 '+Math.max(0,STAGES[stage].target-score)+' 分，下次一定可以！')+'　本段 '+score+' 分。';preview.src=roleSrc('front');$('#start').textContent='重試這一段';
}
function frame(now){if(!running)return;const dt=Math.min(.125,Math.max(0,(now-oldTime)/1000));oldTime=now;if(!paused){
  if(count>0){count-=dt;const t=count>0?String(Math.ceil(count)):'走！';if(countText!==t){countText=t;$('#countdown').textContent=t;sfx('star')}if(count<=0){$('#countdown').hidden=true;say('出發囉！')}raf=requestAnimationFrame(frame);return}
  if(hitReaction>0){
   hitReaction-=dt;
   if(hitReaction<=0){sled.classList.remove('tumble');clearHazard();setPose('back');if(hearts<=0){finish('lost');return}invincibleUntil=elapsed+0.95;sled.classList.add('recovering');say('再出發！')}
   raf=requestAnimationFrame(frame);return
  }
  wallElapsed+=dt;const boosted=wallElapsed<boostUntil;elapsed+=dt*raceSpeed(elapsed,boosted,stage);updateScenery(elapsed);$('#roadFX').classList.toggle('boost',boosted);if(elapsed>=invincibleUntil)sled.classList.remove('recovering');x+=(selected-x)*Math.min(1,dt*22);const currentSpeed=raceSpeed(elapsed,boosted,stage);scene.style.setProperty('--road-speed',String(currentSpeed));scene.style.setProperty('--road-streak-time',(.85/currentSpeed)+'s');if(currentSpeed>=1.65)$('#roadFX').classList.add('fast');sled.style.left=(50+(x-1)*29)+'%';
  for(const r of rows){
   if(r.done)continue; const p=(elapsed-(r.at-r.travel))/r.travel;
   if(p<0)continue;
   if(!r.els)r.els=[...r.stars.map(l=>addObj(r.product?'product':'star',l,r.product)),...(r.rock<0?[]:[addObj(r.obstacle,r.rock)])];
   if(p>=1){r.done=true;const hit=outcome(r,Math.round(x));r.els.forEach(o=>o.e.remove());
    if(hit==='hit'&&elapsed>=invincibleUntil){hearts=Math.max(0,hearts-1);const beforeScore=score;score=hazardPenalty(score,r.obstacle);const deducted=beforeScore-score;streak=0;feedback('愛心 -1・分數 -'+deducted);releaseHold();scenePointer=null;gesture=null;clearTimeout(poseTimer);setPose('fall');sled.style.setProperty('--tumble-dir',x>1?-1:1);sled.classList.remove('tumble','recovering');void sled.offsetWidth;sled.classList.add('tumble');const hazard=showHazard(r.obstacle);hitReaction=hazard.duration;say(hazard.reaction+' −'+deducted+'分');sfx(r.obstacle);updateHUD();break}
    else if(hit==='hit'){feedback('成功站穩！')}
    else {
      const close=r.rock>=0&&Math.abs(x-r.rock)<1.15;
      if(close){near++;say('驚險閃避！')}
      if(hit==='star'){const points=pickupPoints(r.product);score+=points;streak++;best=Math.max(best,streak);starBurst(points);sfx('star');feedback(r.product?'商品到手！ +5':streak>=3?'✦ '+streak+' 連擊！ +1':close?'驚險閃避！ +1':'★ +1');if(!close&&elapsed-lastBubble>1.8){say(['好耶！','星星到手！','繼續加油！'][score%3]);lastBubble=elapsed}}
      else{if(close)feedback('驚險閃避！')}
    }
   }else{
    const z=p*p;for(const o of r.els){o.e.style.left=(50+(o.lane-1)*(3+26*z))+'%';o.e.style.top=(35+53*z)+'%';o.e.style.width=(3.2+(o.kind==='star'?14:o.kind==='product'?19:19)*z)+'%';o.e.style.zIndex=String(Math.round(z*50));o.e.classList.toggle('warn-visible',!!HAZARDS[o.kind]&&p>.43);}
   }
  }
  updateHUD();const end=hitReaction>0?'':stageEnd({hearts,score,stage,elapsed:wallElapsed>=DURATION?DURATION:elapsed});if(end){finish(end);return}
 }
 raf=requestAnimationFrame(frame)
}
const settings=$('#settings'),rules=$('#rules');
function freeze(){releaseHold();scenePointer=null;gesture=null;paused=true;$('.game').classList.add('paused')}
function thaw(){paused=false;$('.game').classList.remove('paused');oldTime=performance.now()}
function togglePause(){if(settings.open){settings.close();return}freeze();$('#resume').textContent=running?'繼續滑行':'返回';settings.showModal()}
function ready(){$('#mapBack').hidden=true;$('#catalogLink').hidden=true;$('#prizeNote').hidden=true;scene.style.setProperty('--landscape-scale','1');landscapeSection=-1;for(const p of landscapePanels)p.classList.remove('active');$('#roadside').replaceChildren();$('#adventureCard').dataset.view='ready';clearHazard();stage=0;totalScore=0;$('#celebration').hidden=true;running=false;paused=false;state='ready';releaseHold();detachTilt();cancelAnimationFrame(raf);$('.game').classList.remove('paused');sled.classList.remove('tumble','recovering');rows=[];objects.replaceChildren();score=0;hearts=3;elapsed=0;wallElapsed=0;boostUntil=0;selected=1;x=1;count=0;hitReaction=0;sled.style.left='50%';setPose('back');preview.src=roleSrc('front');$('#countdown').hidden=true;$('#combo').hidden=true;$('#overlayTitle').textContent='準備出發！';$('#overlayDesc').textContent='滑下富士山，一路收集星星與艾飛樂商品！';$('#choose').hidden=false;$('#start').textContent='開始滑行';$('#overlay').hidden=false;updateHUD()}
let changingDialog=false;
settings.addEventListener('close',()=>{if(!changingDialog)thaw()});
$('#resume').onclick=()=>settings.close();
$('#changeRole').onclick=()=>{settings.close();ready()};
$('#restart').onclick=()=>{settings.close();start()};
$('#help').onclick=()=>{changingDialog=true;settings.close();rules.showModal()};
$('#closeRules').onclick=()=>rules.close();rules.addEventListener('close',()=>{changingDialog=false;settings.showModal()});
let sharedMusic=null;try{if(window.parent!==window)sharedMusic=window.parent.document.getElementById('forest-adventure-music')}catch{}
function musicElement(){return sharedMusic||$('#backgroundMusic')}
let musicOn=sharedMusic?sharedMusic.dataset.forestEnabled!=='0':localStorage.getItem('forest-l7-music')!=='off',musicVolume=Number(localStorage.getItem('forest-l7-volume')??24);if(!Number.isFinite(musicVolume))musicVolume=24;
function playMusic(){const a=musicElement();if(!a)return;a.dataset.forestEnabled=musicOn?'1':'0';a.volume=Math.max(0,Math.min(1,musicVolume/100));if(musicOn)a.play().catch(()=>{});else a.pause()}
function musicUI(){$('#musicToggle').textContent='音樂：'+(musicOn?'開啟':'關閉');$('#musicVolume').value=String(musicVolume)}
musicUI();$('#musicToggle').onclick=()=>{musicOn=!musicOn;localStorage.setItem('forest-l7-music',musicOn?'on':'off');musicUI();playMusic()};$('#musicVolume').oninput=e=>{musicVolume=Number(e.target.value);localStorage.setItem('forest-l7-volume',String(musicVolume));playMusic()};
function audioUI(){$('#audio').textContent='音效：'+(audioOn?'開啟':'關閉');$('#audio').setAttribute('aria-pressed',String(audioOn))}
audioUI();$('#audio').onclick=()=>{audioOn=!audioOn;try{localStorage.setItem('level7-audio',audioOn?'on':'off')}catch{}audioUI();if(audioOn)sfx('star')};
$('#start').onclick=()=>{if(paused)return;if(state==='stage-won')stage++;else if(state==='won'){stage=0;totalScore=0}if(!permissionTried)enableTilt();start()};$('#pause').onclick=togglePause;
function releaseHold(){clearTimeout(holdTimer);clearInterval(holdRepeat);holdTimer=0;holdRepeat=0}
function boost(){
 if(!running||paused||count>0||hitReaction>0||wallElapsed<boostUntil)return;
 boostUntil=wallElapsed+2.5;say('衝啊！');feedback('加速衝刺！');sfx('star');$('#roadFX').classList.add('boost');
}
window.addEventListener('blur',releaseHold);
let scenePointer=null, gesture=null;
function chooseLane(lane){manualUntil=performance.now()+850;setLane(lane)}
function performZone(zone){chooseLane(zone);if(zone===1)boost()}
scene.addEventListener('pointerdown',e=>{
 if(!running||paused||count>0||hitReaction>0||e.target.closest('button,a,select,dialog,.overlay'))return;
 e.preventDefault();if(scenePointer!==null)return;
 scenePointer=e.pointerId;const r=scene.getBoundingClientRect(),zone=touchZone(e.clientX,r.left,r.width);
 gesture={x:e.clientX,y:e.clientY,zone,moved:false,boosted:false,horizontal:false};
 releaseHold();try{scene.setPointerCapture(e.pointerId)}catch{}
 // Outer thirds select their lane on contact. The center waits briefly to distinguish a tap from a swipe.
 if(zone!==1){chooseLane(zone);gesture.moved=true}
 else holdTimer=setTimeout(()=>{if(gesture&&!gesture.horizontal&&!gesture.boosted){gesture.moved=true;gesture.boosted=true;performZone(1)}},100);
});
scene.addEventListener('pointermove',e=>{
 if(e.pointerId!==scenePointer||!gesture)return;
 const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
 if(dy< -28&&-dy>Math.abs(dx)*1.15&&!gesture.boosted){releaseHold();gesture.boosted=true;boost();return}
 if(Math.abs(dx)>22&&Math.abs(dx)>Math.abs(dy)*1.1){releaseHold();const lane=dx<0?0:2;if(!gesture.horizontal||lane!==gesture.zone){gesture.horizontal=true;gesture.zone=lane;gesture.moved=true;chooseLane(lane)}}
});
for(const type of ['pointerup','pointercancel','lostpointercapture'])scene.addEventListener(type,e=>{
 if(scenePointer!==e.pointerId)return;
 if(type==='pointerup'&&gesture&&!gesture.horizontal&&!gesture.boosted){const dy=e.clientY-gesture.y,dx=e.clientX-gesture.x;if(dy< -28&&-dy>Math.abs(dx)*1.15)boost();else if(Math.abs(dx)>22)chooseLane(dx<0?0:2);else if(!gesture.moved)performZone(gesture.zone)}
 scenePointer=null;gesture=null;releaseHold();manualUntil=performance.now()+650;
});
window.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}else if(e.key==='ArrowUp'){e.preventDefault();boost()}else if(e.key==='Escape'&&running){e.preventDefault();togglePause()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running&&!paused)togglePause()});
