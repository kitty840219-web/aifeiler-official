// Original individually layered family introduction. No personal photographs are part of this module.
const ART_ROOT='roles/welcome/';
const portrait=(id,pose)=>new URL((pose==='wave'||pose==='front'?'roles/'+id+'/':ART_ROOT+id+'/')+pose+'.webp',import.meta.url).href;
const sceneAsset=filename=>new URL(ART_ROOT+filename,import.meta.url).href;
const FUJI_ASSET=filename=>new URL('roles/fuji/'+filename+'.webp',import.meta.url).href;
const ACTORS=Object.freeze([{"id":"yuan-yuan","x":0.153028692879915,"y":0.5777511961722488,"h":0.3188097768331562,"rear":true,"stand":"wave","action":"varied_jump","standH":400,"actionH":400},{"id":"kun","x":0.2869287991498406,"y":0.5598086124401914,"h":0.32624867162592985,"rear":true,"stand":"peace","action":"jump_ya","standH":400,"actionH":334},{"id":"a-da-zai","x":0.4197662061636557,"y":0.5616028708133971,"h":0.3368756641870351,"rear":true,"stand":"peace","action":"varied_jump","standH":400,"actionH":400},{"id":"emma","x":0.5674814027630181,"y":0.5532296650717703,"h":0.34006376195536664,"rear":true,"stand":"peace","action":"jump_ya","standH":400,"actionH":353},{"id":"una","x":0.7162592986184909,"y":0.5645933014354066,"h":0.3241232731137088,"rear":true,"stand":"peace","action":"jump_ya","standH":400,"actionH":362},{"id":"xiao-zheng","x":0.8501594048884166,"y":0.5783492822966507,"h":0.3145589798087141,"rear":true,"stand":"wave","action":"varied_jump","standH":400,"actionH":400},{"id":"caro","x":0.12433581296493093,"y":0.5807416267942583,"h":0.2614240170031881,"rear":false,"stand":"party","action":"wave","standH":400,"actionH":400},{"id":"happy-li","x":0.2635494155154091,"y":0.604066985645933,"h":0.28055260361317746,"rear":false,"stand":"wave","action":"peace","standH":400,"actionH":400},{"id":"lama","x":0.39107332624867164,"y":0.6136363636363636,"h":0.26567481402763016,"rear":false,"stand":"party","action":"wave","standH":400,"actionH":400},{"id":"a-mei","x":0.5196599362380446,"y":0.6136363636363636,"h":0.27098831030818277,"rear":false,"stand":"party","action":"wave","standH":400,"actionH":400},{"id":"xiaoai","x":0.6535600425079703,"y":0.604066985645933,"h":0.2964930924548353,"rear":false,"stand":"party","action":"wave","standH":400,"actionH":400},{"id":"mia","x":0.8023379383634431,"y":0.5831339712918661,"h":0.2635494155154091,"rear":false,"stand":"party","action":"wave","standH":400,"actionH":400}]);
const LAYERS=Object.freeze([["sun",0.17962962962962964,0.15,0.10740740740740741,0.06041666666666667],["cloud1",0.5515409139213603,0.020933014354066987,0.33475026567481403,0.05083732057416268],["cloud2",0.2603613177470776,0.09688995215311005,0.1689691817215728,0.02033492822966507],["cloud3",0.8724760892667375,0.0005980861244019139,0.1275239107332625,0.031698564593301434],["cloud4",0,0.12799043062200957,0.13071200850159406,0.025119617224880382],["bus",0.5015940488841658,0.30768421052631576,0.461211477151966,0.13516746411483255],["temple",0.06057385759829968,0.29066985645933013,0.3985122210414453,0.20394736842105263],["platform",0.06588735387885228,0.4958133971291866,0.8852284803400637,0.20813397129186603]]);
function artImage(src,css){
 const image=document.createElement('img');image.className=css;image.alt='';image.draggable=false;image.decoding='async';image.src=src;return image
}
function welcomeWeather(){
 const weather=document.createElement('div');weather.className='welcome-world-weather';weather.setAttribute('aria-hidden','true');
 weather.innerHTML=`<svg aria-hidden="true" class="welcome-world-sky" viewBox="0 0 1000 1000" preserveAspectRatio="none">
 <defs><radialGradient id="wSun"><stop offset="0" stop-color="#fff3a3" stop-opacity=".8"/><stop offset=".52" stop-color="#ffce62" stop-opacity=".36"/><stop offset="1" stop-color="#ffce62" stop-opacity="0"/></radialGradient>
 <radialGradient id="wSnow"><stop offset="0" stop-color="#fffdf4" stop-opacity=".58"/><stop offset="1" stop-color="#fffdf4" stop-opacity="0"/></radialGradient>
 <clipPath id="wPeak"><path d="M 359 172 L 533 119 L 564 153 L 643 181 L 586 165 L 551 152 L 530 136 L 524 153 L 508 149 L 487 159 L 458 152 Z"/></clipPath>
 <clipPath id="wRiver"><path d="M 718 305 Q 756 292 792 295 L 779 308 L 760 323 L 753 337 L 716 345 L 673 344 L 686 332 L 697 317 Z"/><path d="M 675 351 L 738 343 L 722 363 L 713 379 L 671 391 L 635 389 L 642 380 L 654 367 Z"/></clipPath>
 </defs>
 <g class="welcome-night-shade"><rect width="1000" height="1000" fill="#101f4d"/></g><g class="welcome-stars" fill="#fff4d5"><circle cx="105" cy="47" r="2.2"/><circle cx="189" cy="85" r="1.9"/><circle cx="280" cy="47" r="1.4"/><circle cx="355" cy="70" r="1.8"/><circle cx="448" cy="41" r="1.9"/><circle cx="612" cy="36" r="2.1"/><circle cx="710" cy="72" r="1.5"/><circle cx="804" cy="35" r="2.2"/><circle cx="888" cy="69" r="1.8"/><path d="M 930 40 l 2 4 4 1 -4 2 -2 5 -2 -5 -4 -2 4 -1Z"/></g>
 <g class="welcome-peakshine" clip-path="url(#wPeak)"><ellipse cx="527" cy="139" rx="111" ry="29" fill="url(#wSnow)"/></g>
 
 <g class="welcome-current" clip-path="url(#wRiver)" fill="none" stroke="#e3f7ee" stroke-width="3.8" stroke-opacity=".55" stroke-linecap="round" stroke-dasharray="10 18 5 12"><path d="M740 296 L725 320 L711 348 M774 293 L756 316 L741 343 M699 340 Q679 366 657 394 M730 339 L707 367 L684 393"/></g></svg>`;
 const leaves=[['leaf_gold',.10,.15,.047,'leaf'],['leaf_gold',.88,.24,.037,'leaf'],['leaf_red',.90,.30,.043,'leaf'],['leaf_gold',.04,.36,.028,'leaf'],['grass',.025,.86,.12,'plant'],['coral_flower',.89,.87,.15,'plant'],['branch',-.035,-.026,.26,'branch']];
 for(const [i,[name,x,y,w,kind]] of leaves.entries()){const image=artImage(FUJI_ASSET(name),'welcome-weather-piece welcome-weather-'+kind);image.style.left=(x*100)+'%';image.style.top=(y*100)+'%';image.style.width=(w*100)+'%';image.style.setProperty('--delay',(-i*1.31)+'s');weather.append(image)}
 return weather
}
export function createFamilyWelcome(panel){
 const weather=welcomeWeather(),terrain=document.createElement('div'),group=document.createElement('div');terrain.className='welcome-world-terrain';terrain.setAttribute('aria-hidden','true');group.className='welcome-world-approach';group.setAttribute('aria-hidden','true');
 const sceneImages=[];
 const sceneBackground=artImage(sceneAsset('clean-background.webp'),'welcome-world-background');sceneImages.push(sceneBackground);
 const layers=[...LAYERS];
 for(const config of layers){const [name,x,y,w,h]=config;const wrap=document.createElement('div');wrap.className='welcome-world-part welcome-world-'+name;wrap.style.left=(x*100)+'%';wrap.style.top=(y*100)+'%';wrap.style.width=(w*100)+'%';if(h)wrap.style.height=(h*100)+'%';const image=artImage(sceneAsset(name+'.webp'),'welcome-world-layer-image');wrap.append(image);if(name==='bus'||name==='temple'){const lights=document.createElement('div');lights.className='welcome-world-lights';wrap.append(lights)}(name==='platform'?group:terrain).append(wrap);sceneImages.push(image)}
 const cast=document.createElement('div');cast.className='welcome-family-cast';cast.setAttribute('aria-hidden','true');
 // All feet are planted on the scene ground. Frames use the same visible height with alpha-canvas anchoring.
 for(const [i,a] of ACTORS.entries()){
  const actor=document.createElement('div');actor.className='welcome-family-actor welcome-family-'+(a.rear?'rear':'front');actor.dataset.role=a.id;actor.style.left=(a.x*100)+'%';actor.style.top=(a.y*100)+'%';actor.style.setProperty('--delay',(-i*.58)+'s');actor.style.setProperty('--dur',([5.7,6.3,4.9,5.3,6.8,5.1,5.9,6.6,5.2,6.2,4.7,5.5][i])+'s');actor.style.setProperty('--dance-x',([.35,.25,.42,.3,.35,.48,.75,.55,.7,.45,.55,.78][i])+'cqw');actor.style.setProperty('--dance-angle',([1.2,1.1,1.8,1.4,1.1,1.7,2.1,2.8,1.9,2.3,1.8,2.4][i])+'deg');actor.style.setProperty('--actor-h',(a.h*100)+'cqw');actor.style.zIndex=String(a.rear?1:2);
  for(const [kind,pose,alpha] of [['stand',a.stand,a.standH],['action',a.action,a.actionH]]){const image=artImage(portrait(a.id,pose),'welcome-family-pose welcome-family-'+kind);image.dataset.pose=pose;image.style.width=(a.h*512/alpha*100)+'cqw';image.style.height=(a.h*512/alpha*100)+'cqw';actor.append(image)}
  cast.append(actor)
 }
 group.append(cast);
 const cheer=document.createElement('div');cheer.className='welcome-cheers';cheer.setAttribute('aria-hidden','true');
 const phrases=[['YA！',.10,.315],['哇～',.34,.303],['嗚呼！',.63,.302],['出發囉！',.86,.324],['♡',.75,.353]];
 for(const [i,[phrase,x,y]] of phrases.entries()){const bubble=document.createElement('span');bubble.className='welcome-cheer';bubble.textContent=phrase;bubble.style.left=(x*100)+'%';bubble.style.top=(y*100)+'%';bubble.style.setProperty('--cheer-delay',(-i*2.35)+'s');cheer.append(bubble)}group.append(cheer);
 panel.prepend(sceneBackground,weather,terrain,group);
 const ready=Promise.all(sceneImages.map(im=>new Promise(resolve=>{if(im.complete){resolve();return}im.addEventListener('load',resolve,{once:true});im.addEventListener('error',resolve,{once:true});})));
 ready.then(()=>panel.classList.add('welcome-world-loaded'));
 return {play(){group.classList.remove('welcome-world-moving');void group.offsetWidth;group.classList.add('welcome-world-moving')}};
}
