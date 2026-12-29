"use strict";
import {readRole,rememberRole,roleURL} from "../role-selector.js?v=forest-sled-24";
const R=[['xiaoai','小艾'],['kun','Kun'],['lama','Lama'],['caro','卡羅'],['happy-li','快樂李'],['una','Una'],['xiao-zheng','小政'],['emma','Emma'],['a-mei','阿梅'],['yuan-yuan','媛媛'],['mia','Mia'],['a-da-zai','阿達仔']];
const $=id=>document.getElementById(id),modal=$('modal'),grill=$('grill'),total=75, orderSizes=[2,2,3,3,3,4],target=orderSizes.length,WELL_COUNT=9;
let role=readRole();if(!R.some(x=>x[0]===role))role="xiaoai";
let wells=[],selected=0,elapsed=0,clock=0,orders=0,boxed=0,burned=0,served=0,combo=0,bestCombo=0,score=0,status='idle',last=0,lastRender=0,soundOn=true,soundVolume=.65,ac,boxVisualUntil=0,epoch=0,customerIndex=0,poseTimer,feedbackUntil=0,scene=null,resumeStatus='running',guestRoles=[],guestMood=[],guestWaitAt=0;
const cells=[], lastPointer=Array(WELL_COUNT).fill(-Infinity), pending=Array(WELL_COUNT).fill(null);
for(let i=0;i<WELL_COUNT;i++){let b=document.createElement('button');b.className='well empty';b.type='button';b.setAttribute('aria-label','烤格 '+(i+1)+' 空鍋');b.addEventListener('click',e=>{if(e.detail===0||performance.now()-lastPointer[i]>800)tapWell(i)});grill.append(b);cells.push(b)}
// Handle touch immediately, including the transparent corners and narrow gaps between wells.
if(typeof PointerEvent!=='undefined')grill.addEventListener('pointerdown',e=>{
 if(e.pointerType==='mouse'&&e.button!==0)return;
 let i=cells.indexOf(e.target.closest('.well'));
 if(i<0){let r=grill.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;if(x<0||x>1||y<0||y>1)return;i=Math.min(2,Math.floor(y*3))*3+Math.min(2,Math.floor(x*3));}
 e.preventDefault();lastPointer[i]=performance.now();tapWell(i);
},{passive:false});
function touchFeedback(i){let b=cells[i];b.classList.add('tapped');clearTimeout(b.tapTimer);b.tapTimer=setTimeout(()=>b.classList.remove('tapped'),130)}

function chirp(kind){if(!soundOn||soundVolume===0)return;try{ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const t=ac.currentTime;const frequencies={pour:[320,370],flip:[440,580],pack:[660,880],good:[523,659,784],combo:[784,988,1175],bad:[170]}; (frequencies[kind]||[420]).forEach((f,i)=>{let o=ac.createOscillator(),g=ac.createGain();o.connect(g);g.connect(ac.destination);o.type='sine';let at=t+i*.055;o.frequency.setValueAtTime(f,at);g.gain.setValueAtTime(Math.max(.002,.075*soundVolume),at);g.gain.exponentialRampToValueAtTime(.001,at+.12);o.start(at);o.stop(at+.13)})}catch(e){}}
function actor(id,pose){return 'assets/roles/'+id+'/'+pose+'.webp'}
function chef(id){return 'assets/roles/'+id+'/chef.webp'}
function who(){return R.find(x=>x[0]===role)[1]}
function enemy(){return R.filter(x=>x[0]!==role)}
function guestEls(){return Array.from({length:6},(_,i)=>$('cust'+(i+1)).parentElement)}
const guestOrder=[1,4,2,5,3,6];
function activeGuest(){return guestOrder[Math.min(orders,target-1)]}
function guestMode(i){return i<=3?'內用':'外帶'}
function guestPose(i,pose){let r=guestRoles[i-1];if(r){$('cust'+i).src=actor(r,pose);$('cust'+i).parentElement.classList.toggle('seated-pose',i<=3&&['angry','eat','chew'].includes(pose));if(i<=3)$('seat'+i).src=actor(r,'seat')}}
function updateCustomer(){let group=enemy();guestRoles=[];guestMood=[];for(let i=1;i<=6;i++){let c=group[(customerIndex+i-1)%group.length];guestRoles.push(c[0]);guestMood.push('waiting');guestPose(i,i<=3?'sit':'customer');$('cust'+i).alt=c[1];$('custName'+i).textContent=c[1]}updateTicket()}
function updateTicket(){$('ticket').textContent='第 '+Math.min(orders+1,target)+' 份・'+guestMode(activeGuest())+'・'+($('custName'+activeGuest()).textContent||'客人')}
function guestSay(i,line){if(line)for(let j=1;j<=6;j++){if(j!==i)$('guestTalk'+j).textContent=''}$('guestTalk'+i).textContent=line}
function guestBubbles(lines=[]){for(let i=1;i<=6;i++)guestSay(i,lines[i-1]||'')}
function guestClass(next,only=0){guestEls().forEach((el,i)=>{if(only&&i+1!==only)return;el.classList.remove('arriving','departing','eating','waiting','walking','impatient','current','gone','happy','asking');el.style.setProperty('--delay',(only?0:i*.09)+'s');if(next){void el.offsetWidth;el.classList.add(next)}})}
function highlightGuest(){guestEls().forEach((el,i)=>el.classList.toggle('current',i+1===activeGuest()&&!el.classList.contains('gone')))}
function guestRequest(){let i=activeGuest();guestBubbles([]);guestSay(i,guestMode(i)+'！'+size()+' 顆');highlightGuest();note('請問你要內用還是外帶呢？','請問：內用／外帶？',2)}
function enterGuests(){status='transition';scene={stage:'enter',t:0};guestBubbles([]);for(let i=1;i<=6;i++)guestPose(i,'customer');guestClass('arriving');guestRequest();last=performance.now()}
function prepOrder(){status='transition';scene={stage:'order',t:0};guestRequest();last=performance.now()}
function finishOrder(wasTutorial){status='transition';scene={stage:'serve',t:0,wasTutorial,guest:activeGuest()};guestBubbles([]);guestSay(scene.guest,'終於做好了！');guestClass('happy',scene.guest);note('裝好了喔！'+guestMode(scene.guest)+'的訂單完成。','裝好了喔！',3);chirp('good')}
function nextScene(delta){scene.t+=delta;let t=scene.t;
if(scene.stage==='enter'&&t>=1.35){for(let i=1;i<=3;i++)guestPose(i,'sit');guestClass('waiting');highlightGuest();scene.stage='order';scene.t=0;guestRequest();return}
if(scene.stage==='order'&&t>=.65){guestSay(activeGuest(),'我要 '+size()+' 顆！');scene=null;status='running';guestWaitAt=elapsed;last=performance.now();note(tutorial()?'九格皆可點！先做兩顆，暖身不計時。':'開始料理！亮圈出現就直接點。','請稍候！',2);return}
if(scene.stage==='serve'&&t>=1.05){scene.stage='eat';scene.t=0;let i=scene.guest;guestClass(i<=3?'eating':'happy',i);guestPose(i,i<=3?'eat':'takeaway');guestSay(i,i<=3?'嗯，好好吃！':'謝謝！好期待！');note(i<=3?'客人開心享用章魚燒！':'客人拿到外帶盒！','謝謝惠顧！',3);return}
if(scene.stage==='eat'&&t<(scene.guest<=3?1.55:1.1)){let frame=Math.floor(t/.42)%2;if(scene.guest<=3&&frame!==scene.frame){scene.frame=frame;guestPose(scene.guest,frame?'chew':'eat')}}
if(scene.stage==='eat'&&t>=(scene.guest<=3?1.55:1.1)){scene.stage='exit';scene.t=0;if(scene.guest<=3)guestPose(scene.guest,'customer');guestClass('departing',scene.guest);guestSay(scene.guest,'下次再來！');return}
if(scene.stage==='exit'&&t>=.76){let warm=scene.wasTutorial,i=scene.guest;guestClass('gone',i);guestSay(i,'');orders++;boxed=0;if(warm){wells=Array.from({length:WELL_COUNT},()=>({phase:'empty',at:elapsed}));clock=0}else score+=50;render();if(orders>=target){scene=null;finish(true);return}updateTicket();prepOrder()}
}
function waitingFeedback(){let age=elapsed-guestWaitAt;for(let i=1;i<=6;i++){let el=$('cust'+i).parentElement;if(el.classList.contains('gone'))continue;let active=i===activeGuest();let impatience=active?age>(tutorial()?21:14):elapsed>28+guestOrder.indexOf(i)*7;if(impatience&&guestMood[i-1]!=='angry'){guestMood[i-1]='angry';guestPose(i,'angry');el.classList.add('impatient');if(active)guestSay(i,'等好久了！');}else if(!impatience&&guestMood[i-1]==='angry'){guestMood[i-1]='waiting';guestPose(i,i<=3?'sit':'customer');el.classList.remove('impatient')}}
}
function setRole(r){role=r;rememberRole(r);document.querySelector('header a').href=mapURL();$('cook').src=chef(r);$('cook').alt=who();$('cookName').textContent=who();updateCustomer()}
function note(text,speech=text,hold=1.4){$('feedback').textContent=text;$('speech').textContent=speech;feedbackUntil=elapsed+hold}
function tutorial(){return orders===0}
function size(){return orderSizes[Math.min(orders,target-1)]}
function times(w){return w.phase==='raw'?{ready:w.ready??2.7,burn:w.burn??9.5}:{ready:w.ready??2.1,burn:w.burn??9.2}}
function state(w){let a=elapsed-w.at;if(w.phase==='empty')return 'empty';let t=times(w);if(a>=t.burn)return 'burnt';if(w.phase==='raw')return a>=t.ready?'flip':'raw';if(w.phase==='gold')return a>=t.ready?'box':'gold';return w.phase}
function cookState(phase){let warm=tutorial(),rush=orders>=4;let ready=phase==='raw'?(warm?1.6:rush?2.0:2.6):(warm?1.6:rush?1.8:2.1);let burn=warm?Infinity:ready+(rush?6.2:8);return {phase,at:elapsed,ready,burn}}
function locked(i){return false}
function tapWell(i){
 touchFeedback(i);
 if(status!=='running'){if(status==='transition')note('客人交接中，馬上繼續！','請稍候！',.4);return}
 selected=i;let w=wells[i],s=state(w);
 if(s==='empty'||s==='burnt'){pending[i]=null;action('pour')}
 else if(s==='flip'){pending[i]=null;action('flip')}
 else if(s==='box'){pending[i]=null;action('pack')}
 else{
  // A tap a fraction before a well turns ready is accepted once, not lost.
  if(w.ready-(elapsed-w.at)<=.26){pending[i]=w;note('快好了！已收到點擊。','滋滋～',.55)}
  else note('正在加熱，光圈亮起就可以點！','滋滋～',.6);
 }
}
function flushPending(){for(let i=0;i<WELL_COUNT&&status==='running';i++){let w=pending[i];if(!w)continue;if(w!==wells[i]){pending[i]=null;continue}let s=state(w);if(s==='flip'||s==='box'){pending[i]=null;selected=i;action(s==='flip'?'flip':'pack')}}}

function render(){if(status==='running')waitingFeedback();let left=Math.max(0,total-clock);$('seconds').textContent=Math.ceil(left);$('seconds').parentElement.classList.toggle('warn',left<11);$('orders').textContent=orders+'/'+target;$('boxed').textContent=boxed+'/'+size()+' 顆';let takeout=$('takeout');if(takeout.children.length!==size()){takeout.replaceChildren();for(let i=0;i<size();i++)takeout.append(document.createElement('i'))}
[...takeout.children].forEach((e,i)=>e.classList.toggle('filled',i<boxed));if(performance.now()>=boxVisualUntil&&$('boxBalls').children.length!==boxed){$('boxBalls').replaceChildren();for(let i=0;i<boxed;i++){let im=document.createElement('img');im.src='assets/art/sauced.webp';im.alt='';$('boxBalls').append(im)}}$('rushMode').textContent=tutorial()?'暖身：試做兩顆':orders>=4?'尖峰時間！':'正常營業';$('combo').textContent='連擊 '+combo;$('score').textContent=score+' 分';$('rush').classList.toggle('peak',orders>=4);
wells.forEach((w,i)=>{let s=state(w),b=cells[i],t=times(w),a=elapsed-w.at,near=(s==='flip'||s==='box')&&a>t.burn-2;
let label={empty:'點我倒糊',raw:'凝固中',flip:'點我翻面',gold:'煎烤中',box:'點我裝盒',burnt:'焦了・點重做'}[s],key=s+(locked(i)?'locked':'');
if(b.dataset.state!==key){b.dataset.state=key;b.innerHTML=(s==='empty'?'':('<img class="food-sprite" src="assets/art/'+({raw:'raw',flip:'flip',gold:'gold',box:'done',burnt:'burnt'}[s])+'.webp" alt="">'))+(['raw','flip','gold','box'].includes(s)?'<span class="steam"></span>':'')+(s==='empty'?'':'<span class="bar"><i></i></span>')+'<span class="well-label">'+(locked(i)?'稍後開放':label)+'</span>';b.setAttribute('aria-label','烤格 '+(i+1)+' '+(locked(i)?'稍後開放':label));}
let anim=['anim-pour','anim-flip','anim-pack','tapped'].filter(k=>b.classList.contains(k)).join(' ');b.className='well '+s+' '+anim+(i===selected?' selected':'')+(locked(i)?' locked':'')+(near?' urgent':'')+(tutorial()&&(i<2||s==='flip'||s==='box')&&['empty','flip','box'].includes(s)?' tutorial':'');b.setAttribute('aria-pressed',String(i===selected));let bar=b.querySelector('.bar i');if(bar){let progress=s==='flip'||s==='box'?Math.max(0,100*(t.burn-a)/(t.burn-t.ready)):Math.min(100,Math.max(0,a/t.ready*100));bar.style.width=(Number.isFinite(progress)?progress:100)+'%';bar.style.background=s==='burnt'||near?'#ef634e':s==='flip'?'#ffc861':s==='box'?'#9bdc7d':'#ffdb66';}});
let s=state(wells[selected]);$('pour').classList.toggle('recommended',s==='empty'||s==='burnt');$('flip').classList.toggle('recommended',s==='flip');$('pack').classList.toggle('recommended',s==='box');
if(status==='running'&&elapsed>feedbackUntil){let ready=wells.some(w=>['flip','box'].includes(state(w)));if(ready){$('feedback').textContent='亮起來的丸子可以直接點！';$('speech').textContent='好香啊！'}else if(tutorial()){$('feedback').textContent='任選空格做兩顆，等光圈亮起再點！';$('speech').textContent='試試看～'}else{$('feedback').textContent='多格同時料理，接住連擊！';$('speech').textContent='加油！'}}
}
function effect(i,type){
const playEpoch=epoch;const cell=cells[i],c=cell.getBoundingClientRect(),g=$('game').getBoundingClientRect(),f=$('fx'),e=document.createElement('span'),x=c.left+c.width/2,y=c.top+c.height/2;
e.className='foodfx '+type;e.style.left=(x-g.left)+'px';e.style.top=(y-g.top)+'px';e.style.setProperty('--well',Math.round(c.width*.82)+'px');
function img(cls,asset){return '<img class="'+cls+'" src="assets/art/'+asset+'.webp" alt="">'};
if(type==='pour'){
 e.innerHTML=img('pour-hand','hand-ladle')+img('batter-stream','batter-stream')+img('sprinkle-hand','hand-sprinkle')+img('octopus-fall','octopus-piece')+img('green-fall','green-rings')+img('green-fall two','green-rings');
 cell.classList.add('anim-pour');
}else if(type==='flip'){e.innerHTML=img('flip-hand','fork')+img('turn-ball','gold');cell.classList.add('anim-flip')}
else{
 let box=$('serving-box').getBoundingClientRect(),sauce=$('sauceBowl').getBoundingClientRect();e.style.setProperty('--sx',Math.round(sauce.left+sauce.width*.5-x)+'px');e.style.setProperty('--sy',Math.round(sauce.top+sauce.height*.45-y)+'px');e.style.setProperty('--dx',Math.round(box.left+box.width*.52-x)+'px');e.style.setProperty('--dy',Math.round(box.top+box.height*.72-y)+'px');
 e.innerHTML=img('plain-ball','done')+img('brush-hand','hand-brush')+img('sauce-drizzle','drizzle')+img('sauce-ball','sauced')+'<small>＋'+(combo>1?combo+' 連擊':'1')+'</small>';
 cell.classList.add('anim-pack');boxVisualUntil=performance.now()+1180;
}
f.append(e);let duration=type==='pack'?1350:type==='pour'?1000:680;setTimeout(()=>{e.remove();if(epoch===playEpoch){cell.classList.remove('anim-'+type);render()}},duration)
}
function motion(type,i){let c=$('cook').parentElement;c.classList.remove('work');void c.offsetWidth;c.classList.add('work');$('cook').src=chef(role);clearTimeout(poseTimer);poseTimer=setTimeout(()=>{if(status==='running')$('cook').src=chef(role)},440);effect(i,type)}
function action(type){if(status!=='running'||locked(selected))return;let i=selected,w=wells[i],s=state(w);
if(type==='pour'&&(s==='empty'||s==='burnt')){if(s==='burnt'){burned++;combo=0}wells[i]=cookState('raw');note(s==='burnt'?'重做一顆，不要緊！':'麵糊倒好！等亮圈再點。','滋滋～');chirp('pour');motion(type,i)}
else if(type==='flip'&&s==='flip'){wells[i]=cookState('gold');note('翻面成功！等它金黃色再點。','翻得漂亮！');chirp('flip');motion(type,i)}
else if(type==='pack'&&s==='box'){let perfect=elapsed-w.at<=w.ready+2.9;combo=perfect?combo+1:0;bestCombo=Math.max(combo,bestCombo);served++;boxed++;score+=100+Math.min(combo,6)*10;wells[i]={phase:'empty',at:elapsed};chirp(combo>1?'combo':'pack');motion(type,i);
if(boxed>=size()){let plate=$('servingArt'),playEpoch=epoch;setTimeout(()=>{if(epoch!==playEpoch)return;plate.src='assets/art/serving.webp';$('serving-box').classList.add('served');setTimeout(()=>{if(epoch!==playEpoch)return;plate.src='assets/art/empty-box.webp';$('serving-box').classList.remove('served')},650)},1180);finishOrder(tutorial());render();return}
else note('裝盒 '+boxed+'/'+size()+' 顆！'+(combo>1?'連擊 '+combo+'！':''),'香噴噴！')
}
else{note('等烤格亮起再點，先做其他格！','再等一下！',.7);chirp('bad')}render()}
$('pour').onclick=()=>action('pour');$('flip').onclick=()=>action('flip');$('pack').onclick=()=>action('pack');
function reset(){epoch++;pending.fill(null);lastPointer.fill(-Infinity);for(const c of cells)c.classList.remove('anim-pour','anim-flip','anim-pack');wells=Array.from({length:WELL_COUNT},()=>({phase:'empty',at:0}));selected=0;elapsed=clock=orders=boxed=burned=served=combo=bestCombo=score=customerIndex=lastRender=boxVisualUntil=0;status='idle';$('game').classList.remove('scene-paused');scene=null;resumeStatus='running';guestClass('waiting');guestBubbles([]);guestWaitAt=0;last=0;$('confetti').replaceChildren();$('fx').replaceChildren();$('servingArt').src='assets/art/empty-box.webp';$('serving-box').classList.remove('served');$('cook').parentElement.classList.remove('celebrate');setRole(role);note('直接點烤格，先試做兩顆！','開店囉！');render()}
function start(){playMusic();reset();if(modal.open)modal.close();enterGuests()}
function tick(t){if(status==='running'){let d=Math.min(.3,Math.max(0,(t-last)/1000));elapsed+=d;if(!tutorial())clock+=d;flushPending();if(clock>=total){clock=total;render();finish(false)}else if(t-lastRender>60){lastRender=t;render()}}else if(status==='transition'&&scene){nextScene(Math.min(.3,Math.max(0,(t-last)/1000)))}last=t;requestAnimationFrame(tick)}
function makeModal(title,html,buttons){$('modalTitle').textContent=title;$('modalBody').innerHTML=html;let a=$('modalActions');a.replaceChildren();buttons.forEach(([label,fn,secondary])=>{let b=document.createElement('button');b.textContent=label;if(secondary)b.className='secondary';b.onclick=fn;a.append(b)});if(!modal.open)modal.showModal()}
function closeResume(){modal.close();status=resumeStatus;last=performance.now();$('game').classList.remove('scene-paused')}
const instructions='<div class="steps"><div><span class="demo emptydemo"><img src="assets/art/ladle.webp" alt=""></span><b>點空格</b>倒麵糊</div><div><span class="demo rawdemo"><img src="assets/art/flip.webp" alt=""></span><b>黃圈亮起</b>點一下翻面</div><div><span class="demo golddemo"><img src="assets/art/serving.webp" alt=""></span><b>綠圈亮起</b>點一下裝盒</div></div><p>先試做兩顆，不倒數也不烤焦。完成暖身後，75 秒內完成剩下五份訂單（內用三位、外帶三位）。越後面客人要的顆數越多，快速裝盒可獲得連擊分數！</p><p>焦掉了，點一下重做即可。</p>';
function rules(initial=false,backSettings=false){let was=status;if(was==='running')status='paused';makeModal('章魚燒小廚師',instructions,[[initial||was==='idle'?'開始料理':'繼續料理',initial||was==='idle'?start:closeResume],[backSettings?'返回設定':'選擇家人',backSettings?settings:()=>picker(was),true]])}
function picker(was=status,backSettings=false){if(status==='running')status='paused';let stay=was==='running'||was==='paused',candidate=role;makeModal('今天誰當廚師？','<p>選一位家人，其他家人會來當客人。'+(stay?'更換廚師將重新開店。':'')+'</p><div class="roles">'+R.map(([r,n])=>'<button type="button" class="role '+(role===r?'chosen':'')+'" data-role="'+r+'"><img src="'+actor(r,'front')+'" alt="">'+n+'</button>').join('')+'</div>',[[stay?'更換並重新開始':'開始料理',()=>{role=candidate;start()}],[backSettings?'返回設定':'返回說明',backSettings?settings:()=>rules(!stay),true]]);$('modalBody').querySelectorAll('[data-role]').forEach(b=>b.onclick=()=>{candidate=b.dataset.role;$('modalBody').querySelectorAll('[data-role]').forEach(x=>x.classList.toggle('chosen',x===b));})}
function finish(win){status='finished';if(win){$('cook').src=actor(role,'party');$('cook').parentElement.classList.add('celebrate');let c=$('confetti');for(let i=0;i<24;i++){const z=document.createElement('i');z.style.left=(i*17%100)+'%';z.style.background=['#efbd63','#d8755a','#92aba4','#f5d9a1'][i%4];z.style.animationDelay=(i*.13%1.8)+'s';c.append(z)}}
makeModal(win?'料理成功！':'時間到囉！','<div class="winner"><img src="'+actor(role,win?'party':'front')+'" alt="'+who()+'"><p><b>'+who()+'</b> 完成 <b>'+orders+' / '+target+'</b> 份訂單'+(win?'，大家吃得好開心！':'，再試一次一定可以！')+'</p><p>裝盒 '+served+' 顆・最高連擊 '+bestCombo+'・'+score+' 分</p></div>',[...(win?[['開始第七關',()=>location.href=roleURL('../level7/index.html',role)]]:[]),['再玩一次',start],['更換家人',()=>picker('idle'),true],['返回關卡',()=>location.href=mapURL(),true]])}
function mapURL(){const u=new URL(roleURL('../index.html',role));u.searchParams.set('map','1');return u.href}
let sharedMusic=null;try{if(window.parent!==window)sharedMusic=window.parent.document.getElementById('forest-adventure-music')}catch{}
function musicElement(){return sharedMusic||$('backgroundMusic')}
let musicOn=sharedMusic?sharedMusic.dataset.forestEnabled!=='0':localStorage.getItem('forest-l6-music')!=='off',musicVolume=Number(localStorage.getItem('forest-l6-volume')??24);if(!Number.isFinite(musicVolume))musicVolume=24;
function playMusic(){const a=musicElement();if(!a)return;a.dataset.forestEnabled=musicOn?'1':'0';a.volume=Math.max(0,Math.min(1,musicVolume/100));if(musicOn)a.play().catch(()=>{});else a.pause()}
function settings(){if(status==='running'||status==='transition'){resumeStatus=status;status='paused';$('game').classList.add('scene-paused')}if(status==='idle'){rules(true);return}makeModal('遊戲設定', '<p class="settings-note">遊戲已暫停，章魚燒暫時不會加熱。</p><div class="settings-panel"><button id="settingsHelp">遊戲說明 <span>?</span></button><button id="settingsFamily">更換家人 <span>＋</span></button><button id="settingsRestart">重新開始 <span>↻</span></button><button id="settingsSound">音效：'+(soundOn?'開':'關')+' <span>'+(soundOn?'♪':'–')+'</span></button><button id="settingsMusic">音樂：'+(musicOn?'開':'關')+'</button><label class="volume">音樂音量 <input type="range" id="musicVolume" min="0" max="100" value="'+musicVolume+'"></label><label class="volume">音效音量 <input type="range" id="volume" min="0" max="100" value="'+Math.round(soundVolume*100)+'"></label></div>',[['繼續料理',closeResume]]);
$('settingsHelp').onclick=()=>rules(false,true);$('settingsFamily').disabled=resumeStatus==='transition';$('settingsFamily').onclick=()=>picker('paused',true);$('settingsRestart').onclick=()=>makeModal('重新開始？','<p>本局料理、訂單與分數會清空。</p>',[['重新開始',start],['返回設定',settings,true]]);$('settingsSound').onclick=()=>{soundOn=!soundOn;settings();if(soundOn)chirp('pour')};$('volume').oninput=e=>{soundVolume=Number(e.target.value)/100};$('settingsMusic').onclick=()=>{musicOn=!musicOn;localStorage.setItem('forest-l6-music',musicOn?'on':'off');playMusic();settings()};$('musicVolume').oninput=e=>{musicVolume=Number(e.target.value);localStorage.setItem('forest-l6-volume',String(musicVolume));playMusic()};}
$('pause').onclick=settings;
modal.addEventListener('cancel',e=>{e.preventDefault();if(status==='paused')closeResume()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&(status==='running'||status==='transition'))$('pause').click()});
if(typeof Image!=='undefined'){for(const a of ['raw','flip','gold','done','burnt','sauced','hand-ladle','batter-stream','hand-sprinkle','octopus-piece','green-rings','fork','hand-brush','drizzle']){const im=new Image();im.src='assets/art/'+a+'.webp'}for(const [r] of R)for(const pose of ['sit','seat','eat','chew','takeaway','angry']){let im=new Image();im.src=actor(r,pose)}}
reset();rules(true);requestAnimationFrame(tick);
