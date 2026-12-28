// Celebrate only when a real win state is reached. Reuse the chosen role's
// approved atlas, full directional cutouts and front family gestures.
import {rolePoseImage} from './role-selector.js?v=forest-guide-9';
const SPEECH={
 1:['好開心喔！！','YA！過關了！！','森林冒險成功！','金色種子閃閃亮！','我們做到了！','太棒了！♡','下一站出發囉！','勇敢冒險真快樂！'],
 2:['好開心喔！！','YA！過關了！！','心願團圓！','新年快樂！','恭喜發財！','紅包拿來～','福氣滿滿！♡','一家人團圓囉！']
};
const JUMP=[['joy',500,'joy'],['crouch',150,'crouch'],['jump',260,'jump'],['joy',320,'jump'],['land',180,'land'],['joy',600,'joy']];
const ANGLES=['front','turn','idle','back_right','back','back_left','left','front_left','front'];
const PARTY={'caro':'party','happy-li':'peace','lama':'party','a-mei':'party','xiaoai':'party','mia':'party','kun':'heart','a-da-zai':'peace','emma':'peace','una':'peace','yuan-yuan':'wave','xiao-zheng':'wave'};
function ready(src){return new Promise(resolve=>{const i=new Image();i.onload=()=>resolve(src);i.onerror=()=>resolve(null);i.src=src});}
export function createWinCelebration(overlay){
 const image=overlay.querySelector('#modalArt'),stage=document.createElement('div');
 stage.className='win-stage';image.before(stage);stage.append(image);
 const upper=document.createElement('img');upper.className='win-upper';upper.alt='';upper.hidden=true;upper.setAttribute('aria-hidden','true');stage.append(upper);
 const speech=document.createElement('span');speech.className='win-speech';speech.hidden=true;speech.setAttribute('aria-live','off');stage.append(speech);
 const effects=document.createElement('div');effects.className='win-effects';effects.hidden=true;effects.setAttribute('aria-hidden','true');
 ['♡','✦','♡','✧','♥','✦'].forEach((s,i)=>{const el=document.createElement('span');el.textContent=s;el.style.setProperty('--i',i);effects.append(el)});stage.append(effects);
 const fireworks=document.createElement('div');fireworks.className='win-fireworks';fireworks.hidden=true;fireworks.setAttribute('aria-hidden','true');
 for(let i=0;i<3;i++){const burst=document.createElement('i');burst.style.setProperty('--b',i);for(let ray=0;ray<10;ray++){const dot=document.createElement('b');dot.style.setProperty('--r',ray);burst.append(dot)}fireworks.append(burst)}stage.append(fireworks);
 let frame=0,active=false,generation=0;
 const stop=()=>{active=false;generation++;if(frame)cancelAnimationFrame(frame);frame=0;delete overlay.dataset.celebration;delete stage.dataset.pose;delete stage.dataset.level;speech.hidden=true;effects.hidden=true;upper.hidden=true;fireworks.hidden=true;delete speech.dataset.line;};
 const start=(atlas,level,role)=>{
  stop();if(!atlas)return;active=true;const id=generation;overlay.dataset.celebration='true';stage.dataset.level=String(level);speech.hidden=false;effects.hidden=false;fireworks.hidden=level!==2;
  const lines=SPEECH[level]||SPEECH[1],images=Object.fromEntries(['joy','idle','crouch','jump','land'].map(p=>[p,rolePoseImage(atlas,p)]));
  image.src=images.joy;speech.textContent=lines[0];stage.dataset.pose='joy';speech.dataset.line='0';
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;if(reduced)return;
  const key=role==='xiaoai'&&level===2?'xiaoai-l2':role;
  const roleSrc=(pose)=>new URL('roles/'+key+'/'+pose+'.webp',import.meta.url).href;
  const gesture=key==='xiaoai-l2'?'wave':PARTY[role]||'wave';
  const gestureSrc=gesture==='wave'||gesture==='heart'?roleSrc(gesture):new URL('roles/welcome/'+role+'/'+gesture+'.webp',import.meta.url).href;
  let sequence=JUMP,startTime=null,lastPose='',lastLine=-1;
  const external=[...new Set([...ANGLES.filter(p=>p!=='idle'),'wave'])];
  Promise.all([...external.map(async p=>[p,await ready(roleSrc(p))]),ready(gestureSrc).then(src=>['gesture',src])]).then(items=>{
   if(!active||id!==generation)return;for(const [p,src] of items)if(src)images[p]=src;
   const fullTurn=ANGLES.every(p=>images[p]);
   const turn=fullTurn?ANGLES.map(p=>[p,210,'turn']):[];
   const front=images.front?'front':'joy',gesturePose=images.gesture?'gesture':images.wave?'wave':front;
   sequence=[...JUMP,[front,650,'stand'],[front,1750,'sway'],...turn,[gesturePose,1050,'gesture'],[images.wave?'wave':front,600,'stand'],[gesturePose,1300,'sway'],...JUMP,[front,650,'stand']];
   // keep the speech timeline continuous across asynchronous image readiness
   lastPose='';
  });
  function tick(now){
   if(!active||id!==generation)return;if(overlay.hidden){stop();return;}
   if(startTime===null)startTime=now;const elapsed=now-startTime;const cycle=sequence.reduce((s,x)=>s+x[1],0);
   let t=elapsed%cycle,j=0;while(j<sequence.length-1&&t>=sequence[j][1]){t-=sequence[j][1];j++}
   const [pose,,phase]=sequence[j],token=pose+'|'+phase;if(token!==lastPose){lastPose=token;image.src=images[pose];stage.dataset.pose=phase;upper.hidden=phase!=='sway';if(!upper.hidden)upper.src=images[pose];}
   const line=Math.floor(elapsed/2400)%lines.length;if(line!==lastLine){lastLine=line;speech.textContent=lines[line];speech.dataset.line=String(line);}
   frame=requestAnimationFrame(tick);
  }frame=requestAnimationFrame(tick);
 };
 return {start,stop};
}
