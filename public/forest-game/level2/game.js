import {createWinCelebration} from '../win-celebration.js?v=forest-art-10';
import {hazardFontReady,drawHazardBubbles,planHazardBubbles} from '../hazard-dialog.js?v=forest-art-10';
import {Adventure,VIEW,PLATFORMS,SEEDS,INGOTS} from './engine.js?v=forest-talking-6';
import { ForestAudio } from './sound.js?v=forest-talking-6';
import {createRoleSelector,readRole,rememberRole,roleURL,roleName,loadRoleAtlas,drawRoleSprite,rolePoseImage,loadRoleReactions,drawRoleReaction} from '../role-selector.js?v=forest-sled-24';
import {createLevelMap,consumeMapPlay,mapPlayURL} from '../level-map.js?v=forest-sled-24';
import {PlayerTalk,drawPlayerTalk} from '../player-talk.js?v=forest-art-10';
const playerTalk=new PlayerTalk(PLATFORMS,2);
const audio=new ForestAudio(); let countdown=0, countMark=0;
const g=new Adventure(),c=document.querySelector('#scene'),ctx=c.getContext('2d'),$=id=>document.getElementById(id);
const winCelebration=createWinCelebration($('overlay'));
if(!audio.enabled){$('sound').textContent='♪×';$('sound').setAttribute('aria-label','開啟音效')}
const names=['idle','run1','run2','run3','crouch','jump','land','joy','cloud','leaves','platform','island','waterfall','river','village','lantern','sun','plum','sakura','blossom','petals','house','envelope','ingot','orange','firecracker','beam','decor-winter-branch','decor-winter-flowers','decor-winter-twig','decor-winter-rocks','decor-grass-ridge'];
const art={};let artPromise=null,loopStarted=false;
function prepareArt(){if(artPromise)return artPromise;const baseArtReady=Promise.all(names.map(key=>new Promise((ok,fail)=>{let i=new Image;i.onload=()=>{art[key]=i;ok()};i.onerror=fail;i.src='assets/'+key+(key==='village'?'.jpg':key.startsWith('decor-')?'.webp':'.png')})));
const fearArtReady=Promise.all(['orange','firecracker'].map(key=>new Promise(resolve=>{const image=new Image;image.onload=()=>{art[key+'-fear']=image;resolve()};image.onerror=()=>resolve();image.src='assets/'+key+'-fear.webp'})));artPromise=Promise.all([baseArtReady,fearArtReady,hazardFontReady(),(document.fonts?.load('700 16px AifeilerHandwriting','衝啊！糟了，要掉下去啦！二十枚集齊啦！二十份福氣到齊！').catch(()=>{})||Promise.resolve())]);artPromise.catch(()=>{artPromise=null});return artPromise}
function startLoop(){if(loopStarted)return;loopStarted=true;last=0;requestAnimationFrame(tick)}
let role=readRole(),roleAtlas=null,roleReactions=null;
const input={left:false,right:false,jump:false,seed:false};let edge={jump:false,seed:false},toastTime=0,last=0,clock=0,dragPointer=new Map(),previousState='ready';
const setToast=(message,duration=2)=>{$('toast').textContent=message;toastTime=duration;};
function begin(restart=false){winCelebration.stop();audio.unlock();audio.stop();if(restart){g.reset();playerTalk.reset()}clearHeld();roleMenu.close();levelMenu.close();countdown=3.05;countMark=4;$('overlay').hidden=true;$('countdown').textContent='3';$('countdown').hidden=false;startLoop();}
function showRoleMenu(restart=false,welcome=false){winCelebration.stop();audio.stop();clearHeld();levelMenu.close();$('overlay').hidden=true;roleMenu.open({restart,welcome,selected:role});}
function modal(state){winCelebration.stop();let titles={ready:'小艾的森林冒險',paused:'休息一下',won:'新年團圓！',lost:'再試一次',help:'操作說明'};let texts={ready:'陪小艾走進新年小鎮，收集20個紅包，抵達溫暖的團圓屋。',paused:'準備好，就繼續旅程。',won:'你已抵達團圓屋，收集了 '+g.count+' / 20 個紅包。'+(g.count===20?'每一個紅包都找到啦！':'可以回來再探索未找到的紅包。'),lost:'祝福一直都在故事裡。重新開始，慢慢走。',help:'按住左右移動，跳躍跨越平台、滾動橘子與年節障礙。收集紅包及金元寶。拾取元寶後，按元寶技能可加速三秒；有三顆愛心，暫停可休息。'};$('modalTitle').textContent=titles[state];const artImage=$('modalArt');if(roleAtlas){artImage.src=state==='lost'&&roleReactions?roleReactions.hurt.src:rolePoseImage(roleAtlas,state==='won'?'joy':'idle');artImage.alt=roleName(role);}$('changeRole').hidden=!['lost','won'].includes(state);$('changeRole').onclick=()=>showRoleMenu(true);$('modalText').textContent=texts[state]+(state==='won'&&g.count===20&&playerTalk.lastCollectedKey&&!playerTalk.last.has(playerTalk.lastCollectedKey)?' 二十份福氣到齊！':'');$('overlay').hidden=false;if(state==='won')winCelebration.start(roleAtlas,2,role);$('secondary').hidden=!['paused','help','won','lost'].includes(state);$('backLevel').hidden=!['ready','won','lost'].includes(state);$('primary').textContent=state==='ready'?'開始冒險':state==='won'?'前往第三關・拉麵五子棋':state==='lost'?'再次冒險':'繼續遊戲';$('primary').onclick=()=>{if(state==='won'){audio.stop();window.location.href=roleURL('../level3/index.html',role);return;}if(state==='ready'||g.state==='ready'){showRoleMenu(false);return;}if(state==='lost'){begin(true);return;}if(g.state==='paused')g.pause();audio.start();$('overlay').hidden=true;clearHeld()};$('secondary').textContent=state==='won'?'重新挑戰第二關':'重新開始';$('secondary').onclick=()=>{begin(true)};$('backLevel').onclick=()=>{audio.stop();window.location.href=roleURL('../index.html',role);};}
function clearHeld(){for(let k in input){input[k]=false;$(k)?.classList.remove('held')}edge.jump=edge.seed=false;dragPointer.clear()}
for(const k of ['left','right','jump','seed']){const b=$(k);b.addEventListener('pointerdown',e=>{audio.unlock();audio.playMusic();e.preventDefault();b.setPointerCapture(e.pointerId);dragPointer.set(e.pointerId,k);if(k==='left'||k==='right')input[k]=true;else edge[k]=true;b.classList.add('held')});for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,e=>{dragPointer.delete(e.pointerId);if(![...dragPointer.values()].includes(k)){input[k]=false;b.classList.remove('held')}})}
window.addEventListener('keydown',e=>{if(roleMenu.active||levelMenu.active)return;audio.unlock();audio.playMusic();const k={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'jump',ArrowUp:'jump',KeyX:'seed'}[e.code];if(k){e.preventDefault();if(k==='left'||k==='right')input[k]=true;else if(!e.repeat)edge[k]=true}else if(e.code==='Escape'){if(g.state==='playing'){$('pause').click()}}});
window.addEventListener('keyup',e=>{const k={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'}[e.code];if(k)input[k]=false});window.addEventListener('blur',()=>clearHeld());document.addEventListener('visibilitychange',()=>{if(document.hidden&&g.state==='playing'){audio.stop();g.pause();modal('paused');clearHeld()}});
$('pause').onclick=()=>{if(g.state==='playing'){audio.stop();g.pause();clearHeld();modal('paused')}};$('help').onclick=()=>{if(countdown>0)return;if(g.state==='playing'){audio.stop();g.pause();}clearHeld();modal('help')};$('sound').onclick=()=>{const on=audio.toggle();$('sound').textContent=on?'♫':'♪×';$('sound').setAttribute('aria-label',on?'關閉音效':'開啟音效');if(on&&g.state==='playing')audio.start();};const gameRoot=document.querySelector('.game');
async function playChosen(id,restart){const [atlas,reactions]=await Promise.all([loadRoleAtlas(id,2),loadRoleReactions(id,2),prepareArt()]);roleAtlas=atlas;roleReactions=reactions;role=id;rememberRole(role);begin(restart)}
const levelMenu=createLevelMap({game:gameRoot,onChoose:async(level,id,restart)=>{audio.unlock();audio.playMusic();rememberRole(id);if(level===0){levelMenu.close();roleMenu.openSumo({selected:id,onDone:()=>levelMenu.open({selected:id,again:restart})});return;}if(level===2){await playChosen(id,restart);return;}audio.stop();if(level===3||level===4||level===5||level===6||level===7){window.location.href=roleURL('../level'+level+'/index.html',id);return;}window.location.href=mapPlayURL('../index.html',id);},onBack:(id,restart)=>{role=id;showRoleMenu(restart,false)}});
const roleMenu=createRoleSelector({game:gameRoot,level:2,selected:role,onWelcomeStart:()=>{audio.unlock();return audio.playMusic()},onConfirm:async(id,restart)=>{audio.unlock();audio.playMusic();await playChosen(id,restart)}});
if(consumeMapPlay()){
 try{await playChosen(role,false);$('introLoading').hidden=true;}
 catch{$('introLoading').hidden=true;showRoleMenu(false,false);const error=document.querySelector('.family-error');error.textContent='關卡素材載入失敗，請重新選擇。';error.hidden=false;}
}else{$('introLoading').hidden=true;showRoleMenu(false,false);}
const draw=(key,x,y,w,h,rot=0,flip=false,opacity=1)=>{ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.globalAlpha=opacity;ctx.scale(flip?-1:1,1);ctx.drawImage(art[key],-w/2,-h/2,w,h);ctx.restore()};
function fit(key,x,y,w,h,rot=0,flip=false,opacity=1){let a=art[key],r=Math.min(w/a.width,h/a.height);draw(key,x,y,a.width*r,a.height*r,rot,flip,opacity);}
// Independent animation layers: backdrop, sun, clouds, branches, trees, petals, lanterns,
 // house windows, river and waterfall; actual collision platforms remain separate.
function anchor(key,x,y,w,h,rot=0,ox=.5,oy=.5,opacity=1){
 let a=art[key],ratio=Math.min(w/a.width,h/a.height),iw=a.width*ratio,ih=a.height*ratio;
 ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.globalAlpha=opacity;ctx.drawImage(a,-iw*ox,-ih*oy,iw,ih);ctx.restore();
}
function glow(x,y,r,color,alpha){ctx.save();ctx.globalAlpha=alpha;const f=ctx.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,color);f.addColorStop(1,'rgba(255,204,100,0)');ctx.fillStyle=f;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore()}
function bg(t,camera){
 ctx.fillStyle='#244b5b';ctx.fillRect(0,0,393,698);
 const shift=0;for(let n=-1;n<3;n++){let x=shift+n*393;ctx.save();if(n%2){ctx.translate(x+393,0);ctx.scale(-1,1);ctx.drawImage(art.village,0,0,393,698)}else ctx.drawImage(art.village,x,0,393,698);ctx.restore()}
 const sx=212,sy=120;const pulse=.82+.17*Math.sin(t*.7);glow(sx,sy,48,'#f6a457',.30+pulse*.13);fit('sun',sx,sy,46,46,0,false,pulse);
 for(let i=0;i<4;i++){let x=((t*(5+i*1.8)+i*145)%560+560)%560-75;fit('cloud',x,207+i*24,126,38,0,false,.8)}
 // distant individual window lights float softly rather than blink abruptly.
 const windows=[[.508,.239],[.56,.234],[.581,.229],[.638,.219],[.70,.215],[.755,.204],[.798,.202],[.224,.615],[.248,.616],[.278,.652],[.297,.651],[.399,.639],[.733,.618],[.757,.619]];
 for(let n=-1;n<3;n++){let px=shift+n*393;windows.forEach(([u,v],i)=>{let x=px+(n%2?1-u:u)*393,y=v*698;const a=.25+.21*Math.sin(t*(.9+(i%5)*.2)+i);glow(x,y,i===14?25:5.5,'#ffd681',a);if(i!==14){ctx.save();ctx.fillStyle='#ffc973';ctx.globalAlpha=a;ctx.fillRect(x-1.7,y-2.2,3.4,4.4);ctx.restore()}})}
 // Flow highlights sit on the fixed river, not extra river stickers.
 ctx.save();ctx.globalAlpha=.32;ctx.strokeStyle='#f6dc9f';ctx.lineWidth=1.2;for(let i=0;i<18;i++){let x=(i*39+t*20)%225-12,y=546+(i%6)*8;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+13,y+1,x+28,y);ctx.stroke()}ctx.restore()
}
function drawPlatform(p,cam,t){let x=p.x-cam;if(x+p.w<-50||x>443)return;const key=p.w<165?'island':'platform',h=key==='island'?101:75;draw(key,x+p.w/2,p.y+h/2-5,p.w,h);
 if(p.i%2===0)anchor('blossom',x+27,p.y,48,62,Math.sin(t*1.8+p.i)*.09,.5,1);
}
function drawScene(t){const cam=g.camera;bg(t,cam);
 // Left plum branch pivots at its trunk; foreground blossoms and later cherry trees move separately.
 anchor('decor-winter-branch',-24,256,216,196,Math.sin(t*1.12)*.025,0,1);
 // Background decorations share fixed screen-space anchors. Lower trunks sit on the
 // background hill; rotating about root is only a gentle branch sway.
 for(const [x,y,sz,i] of [[62,440,103,0],[285,455,92,1],[378,440,114,2]]){
  anchor('sakura',x,y,sz,sz*1.19,Math.sin(t*.94+i*.8)*.035,.5,1,.95);
 }
 // Fixed foreground lantern arch; all lanterns have distinct top-pivot pendulum phases.
 {const x=164,y=210;draw('beam',x,316,369,264);for(let j=0;j<4;j++){let lx=56+j*73,a=Math.sin(t*1.38+j*.78)*.08;glow(lx+Math.sin(a)*15,y+35,42,'#ffb95e',.29+.08*Math.sin(t*2+j));anchor('lantern',lx,y,62,81,a,.5,0);}}
 // Stable house footprint on the background hillside, never follows the camera independently.
 {const x=396,y=447,w=213,h=221;anchor('house',x,y,w,h,0,.5,1);
 let lx=x-16,ly=y-58;glow(lx,ly,32,'#ffcf70',.44+.14*Math.sin(t*1.45));ctx.save();ctx.fillStyle='#ffce75';ctx.globalAlpha=.22+.14*Math.sin(t*1.2);ctx.fillRect(lx-11,ly-17,22,30);ctx.restore();}
 let wx=146;ctx.save();ctx.globalAlpha=.45;ctx.strokeStyle='#e5e9db';for(let j=0;j<9;j++){let x=wx-14+(j%5)*6,y=479+(j*11+t*42)%42;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+1,Math.min(529,y+12));ctx.stroke()}ctx.restore();
 const goal=PLATFORMS.at(-1),gx=3050-cam;if(gx>-100&&gx<500){anchor('house',gx,goal.y+2,125,124,0,.5,1);glow(gx,goal.y-39,23,'#ffd875',.32+.18*Math.sin(t*1.4));}
 for(const p of PLATFORMS)drawPlatform(p,cam,t);
 for(const s of SEEDS){if(g.seeds.has(s.id))continue;let dx=s.x-cam;if(dx<-35||dx>430)continue;let y=s.y+Math.sin(t*3+s.id*.8)*3;glow(dx,y,24,'#fbd17c',.24+.08*Math.sin(t*4+s.id));fit('envelope',dx,y,24,31,Math.sin(t*1.6+s.id)*.15)}
 for(const i of INGOTS){if(g.ingots.has(i.id))continue;let dx=i.x-cam;if(dx<-35||dx>430)continue;glow(dx,i.y,31,'#ffd764',.35+.1*Math.sin(t*2.8));fit('ingot',dx,i.y+Math.sin(t*2.2)*4,31,32)}
 for(const ob of g.snails){let x=ob.x-cam;if(x<-60||x>450)continue;const isOrange=ob.kind==='orange',scared=g.state==='playing'&&ob.stun<=0&&Math.abs(ob.x-g.x)<165&&!!art[ob.kind+'-fear'];const scale=scared?.97+.025*Math.sin(t*18):1;const ww=isOrange?42:29,hh=isOrange?38:47;fit(scared?ob.kind+'-fear':ob.kind,x,ob.y-(isOrange?16:23)+(1-scale)*hh/2,ww*scale,hh*scale,scared?Math.sin(t*21)*.027:(isOrange?t*ob.dir*1.8:Math.sin(t*2)*.045),false,ob.stun>0?.45:1)}
 const pickups=[...SEEDS.filter(s=>!g.seeds.has(s.id)),...INGOTS.filter(i=>!g.ingots.has(i.id))];drawHazardBubbles(ctx,g,t,pickups);
 if(g.boost>0){for(let i=0;i<4;i++){let x=g.x-cam-g.facing*(15+i*9),y=g.y-18+Math.sin(t*15+i)*5;glow(x,y,12,'#ffdd85',.7-i*.12)}}
 const opacity=(g.pose==='hurt'||g.pose==='fall')?1:(g.invulnerable>0&&Math.floor(t*13)%2===0?.45:1);
 if(!drawRoleReaction(ctx,roleReactions,g.pose,g.x-cam,g.y,96,g.facing)&&!drawRoleSprite(ctx,roleAtlas,g.pose,g.x-cam,g.y,96,g.facing,opacity)){const a=art[g.pose]||art.idle,scale=.226,hh=a.height*scale,ww=a.width*scale;draw(g.pose,g.x-cam,g.y-hh/2-2,ww,hh,0,g.facing<0,opacity);}
 ctx.save();ctx.font='700 15px AifeilerHandwriting, "Noto Sans TC", sans-serif';const hazardRects=planHazardBubbles(g,t,pickups,s=>ctx.measureText(s).width).map(b=>b.rect);ctx.restore();drawPlayerTalk(ctx,g,playerTalk,pickups,hazardRects);
 // Individual falling petals generated from separate cut-paper sprite, drifting in multiple layers.
 for(let i=0;i<24;i++){let dur=9+(i%6)*1.4,phase=((t+i*2.77)%dur)/dur;let x=((i*47+t*(5+i%3)*1.1+Math.sin(t*.8+i)*18)%480+480)%480-45;let y=120+phase*530;fit('petals',x,y,6+(i%4)*2,8+(i%4)*2,t*(.4+i%3*.1)+i,false,.3+.5*Math.sin(Math.PI*phase));}
 anchor('decor-winter-rocks',327,642,145,100,0,.5,1,1);
 anchor('decor-winter-flowers',12,672,177,178,Math.sin(t*1.3)*.028,.35,1,1);
 anchor('decor-winter-twig',397,666,154,157,Math.sin(t*1.2+.8)*.033,.65,1,1);
 draw('decor-grass-ridge',196.5,683,410,91,0,false,1);
}
function updateHud(){let hearts='♥'.repeat(g.hearts)+'<span class="empty">'+'♥'.repeat(3-g.hearts)+'</span>';$('hearts').innerHTML=hearts;$('hearts').setAttribute('aria-label','剩餘愛心'+g.hearts);$('count').textContent=String(g.count).padStart(2,'0')+' / 20';$('progress').style.width=(g.progress*100)+'%';$('seed').style.opacity=g.power>0&&g.boost<=0?'1':'.6';$('seed').setAttribute('aria-label','元寶加速技能，剩餘 '+g.power+' 個');}
function tick(now){if(roleMenu.active||levelMenu.active){loopStarted=false;last=0;return}if(document.hidden){last=now;requestAnimationFrame(tick);return}if(!last)last=now;let dt=Math.min((now-last)/1000,.05);last=now;if(countdown>0){countdown=Math.max(0,countdown-dt);const mark=Math.ceil(countdown-.05);if(mark!==countMark&&mark>0){countMark=mark;$('countdown').textContent=mark;audio.effect('count');}if(countdown<=0){$('countdown').textContent='開始！';audio.effect('go');g.start();audio.start();clearHeld();setTimeout(()=>{$('countdown').hidden=true},520);}}if(g.state==='playing'||g.state==='ready')clock+=dt;if(g.state==='playing'){if(edge.seed&&g.power===0)setToast('先收集一個金元寶，再使用加速。',1.8);else if(edge.seed&&g.boost>0)setToast('元寶加速中！',1);let remain=dt;let first=true;while(remain>0){let step=Math.min(remain,1/120);g.step(step,{...input,jump:first&&edge.jump,seed:first&&edge.seed});remain-=step;first=false;}edge.jump=edge.seed=false;for(const e of g.events.splice(0)){playerTalk.event(e,g);if(e.type==='seed'){audio.effect('seed');setToast('收集紅包！ '+g.count+' / 20',1.1);$('access').textContent='收集一個紅包，總數'+g.count;}else if(e.type==='ingot'){audio.effect('bloom');setToast('金元寶 +1！按元寶可加速',1.6)}else if(['jump','land','bounce'].includes(e.type))audio.effect(e.type);else if(e.type==='checkpoint')setToast('新年平安，繼續冒險！',2);else if(e.type==='falling'){audio.effect('falling');setToast('啊——！',.65);}else if(e.type==='hurt'){audio.effect(e.kind==='fall'?'fall-impact':'hurt');setToast('小心，還有 '+g.hearts+' 顆愛心。',1.5);clearHeld();}else if(e.type==='bloom'){audio.effect('bloom');setToast('元寶加速！',.8);}else if(e.type==='respawn'){clearHeld();setToast('從安全地點重新出發',1.5);}}}playerTalk.step(dt,g);if(toastTime>0){toastTime-=dt;if(toastTime<=0)$('toast').textContent='';}if(g.state!==previousState){if(g.state==='won'||g.state==='lost'){audio.stop();audio.effect(g.state==='won'?'win':'lost');clearHeld();modal(g.state)}previousState=g.state;}drawScene(clock);updateHud();requestAnimationFrame(tick);}
// Game rendering starts only when an actual level has loaded.
