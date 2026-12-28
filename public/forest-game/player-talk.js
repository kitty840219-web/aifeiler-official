// Shared player speech for both forest levels; observes actual game events and successful actions.
export const RED_PACKET_BLESSINGS=Object.freeze(["拿到紅包了！","恭喜發財！","謝謝你的紅包！","可以去買新衣服囉！","好運來了！","今年一定旺！","福氣滿滿！","再一包！","紅包裝滿滿！","新年快樂！","荷包長大啦！","今天太幸運了！","這包留給自己！","買份小禮物！","我要存起來！","心想事成！","平安順心！","快樂加倍！","離團圓更近了！","二十份福氣到齊！"]);
export const GOLD_BLESSINGS=Object.freeze(["拿到錢囉！","好運來了！","金光閃閃！","又多一枚！","小小寶藏！","存起來囉！","好開心！","再一枚！","荷包鼓鼓的！","一路有好運！","森林送我禮物！","今天太幸運了！","寶藏快滿了！","繼續尋寶！","一點一點累積！","金幣滿滿！","心情亮晶晶！","快樂加倍！","再一點就集滿！","二十枚集齊啦！"]);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const overlap=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
class PhraseBag {
 constructor(choices){this.choices=choices;this.items=[];this.last=null}
 next(){if(!this.items.length){this.items=[...this.choices];for(let i=this.items.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[this.items[i],this.items[j]]=[this.items[j],this.items[i]]}if(this.items.length>1&&this.items[0]===this.last)[this.items[0],this.items[1]]=[this.items[1],this.items[0]]}return this.last=this.items.shift()}
}
export class PlayerTalk {
 constructor(platforms,level=2){this.platforms=platforms;this.level=level;this.blessings=level===1?GOLD_BLESSINGS:RED_PACKET_BLESSINGS;this.nearBag=new PhraseBag(['快走開！','不要擋路！','你離我遠一點！']);this.safeBag=new PhraseBag(['差一點！','嚇到我了！','好險！']);this.stompBag=new PhraseBag(['哈哈，抱歉啦！','哈哈，抱歉！','踩到你了！']);this.goalBag=new PhraseBag(['啊，終於快到了！','就差一點了！','衝啊！衝啊！']);this.fallBag=new PhraseBag(['糟了，要掉下去啦！','哎呀！','小心腳下！']);this.jumpBag=new PhraseBag(['跳！我跳！','跳！跳！','跳起來！']);this.runBag=new PhraseBag(level===1?['衝啊！衝啊！','繼續尋寶！','繼續衝！']:['拿紅包囉！','衝啊！衝啊！','繼續衝！']);this.reset()}
 reset(){this.now=0;this.active=null;this.pending=null;this.collectQueue=[];this.collectedIds=new Set();this.lastCollectedKey=null;this.last=new Map();this.started=false;this.nextRun=0;this.runCount=0;this.runElapsed=0;this.jumpCount=0;this.safeLands=0;this.takeoff=null;this.encounters=new Map();this.goalShown=false;this.goalPhrase=null;this.wasGrounded=true;this.lastX=55}
 platformAt(g){return this.platforms.find(p=>g.x+12>p.x&&g.x-12<p.x+p.w&&Math.abs(g.y-p.y)<3)}
 say(key,phrase,priority=1,cooldown=1.5,duration=1.35){
  if(this.now-(this.last.get(key)??-100)<cooldown)return false;
  const next={key,phrase,priority,duration,cooldown,queued:this.now};
  if(this.active&&this.active.until>this.now&&(this.active.priority>priority||this.now-this.active.start<.38)){
   if(priority>=3&&(!this.pending||this.pending.priority<=priority))this.pending=next;
   return false
  }
  return this.present(next)
 }
 present(next){if(next.key==='goal')this.goalShown=true;this.last.set(next.key,this.now);this.active={...next,until:this.now+next.duration,start:this.now};return true
 }
 event(e,g){
  if(e.type==='falling'){this.active=null;this.pending=null;this.takeoff=null;this.encounters.clear();this.say('falling',this.fallBag.next(),7,.65,1.75);return}
  if(e.type==='hurt'||e.type==='respawn'){if(e.type==='respawn'||e.kind!=='fall'||this.active?.key!=='falling')this.active=null;this.pending=null;this.takeoff=null;this.encounters.clear();return}
  if(e.type==='seed'){
   if(this.collectedIds.has(e.id))return;this.collectedIds.add(e.id);const phrase=this.blessings[this.collectedIds.size-1];
   this.lastCollectedKey='seed-'+e.id;if(phrase)this.collectQueue.push({key:this.lastCollectedKey,phrase,priority:6,duration:1.0,cooldown:99,queued:this.now});
   if(!g.reaction&&g.state==='playing'&&(!this.active||this.active.priority<6)&&this.collectQueue.length)this.present(this.collectQueue.shift());return
  }
  if(g.reaction||g.state!=='playing')return;
  if(e.type==='jump'){
   this.jumpCount++;this.takeoff={x:this.lastX,platform:this.platforms.find(p=>this.lastX+12>p.x&&this.lastX-12<p.x+p.w),valid:true};
   this.say('jump',this.jumpBag.next(),4,.85,1.15);
  }
  else if(e.type==='bounce'){this.takeoff=null;for(const [h,enc] of this.encounters)if(Math.abs(h.x-g.x)<48)enc.resolved=true;this.say('bounce',this.stompBag.next(),5,.9,1.4)}
  else if(e.type==='land'){
   const p=this.platformAt(g),a=this.takeoff;this.takeoff=null;
   if(!p||!a||!a.valid||p===a.platform||Math.abs(g.x-a.x)<55)return;
   this.safeLands++;
   const edge=Math.min(g.x-p.x,p.x+p.w-g.x);
   if(edge<=26&&edge>=-11){this.say('safe',this.safeBag.next(),5,2.4,1.5)}
   else if(this.safeLands%3===0)this.say('heart','♥',3,4,1);
  }
 }
 step(dt,g){
  if(g.state!=='playing'){this.active=null;this.pending=null;return}
  if(g.reaction){this.now+=Math.max(0,dt);if(g.reaction.kind!=='fall'||this.active?.key!=='falling')this.active=null;this.pending=null;return}
  this.now+=Math.max(0,dt);if(this.active&&this.active.until<=this.now)this.active=null;if(this.collectQueue.length&&(!this.active||this.active.priority<6))this.present(this.collectQueue.shift());if(this.pending){if(this.now-this.pending.queued>1.6)this.pending=null;else if(!this.active||(this.now-this.active.start>=.38&&this.pending.priority>=this.active.priority)){const queued=this.pending;this.pending=null;if(this.now-(this.last.get(queued.key)??-100)>=queued.cooldown)this.present(queued)}}
  const running=g.grounded&&Math.abs(g.vx)>34;
  if(running){
   this.runElapsed+=dt;
   if(!this.started){this.started=true;this.nextRun=this.now+3.7;this.say('run-first','衝啊！衝啊！',3,99,1.4)}
   else if(this.now>=this.nextRun&&this.runElapsed>=.5){this.nextRun=this.now+7;this.runElapsed=0;this.runCount++;this.say('run-next',this.runCount===1?(this.level===2?'拿紅包囉！':'繼續尋寶！'):this.runBag.next(),3,5,1.4)}
  }else this.runElapsed=0;
  for(const hazard of g.snails){
   const dx=g.x-hazard.x,distance=Math.abs(dx),dy=Math.abs(g.y-hazard.y),enc=this.encounters.get(hazard);
   if(!enc&&hazard.stun<=0&&distance>=36&&distance<130&&dy<105){
    this.encounters.set(hazard,{side:Math.sign(dx),fromX:g.x,hearts:g.hearts,resolved:false});this.say('hazard-near',this.nearBag.next(),3,2.5,1.5);
   }else if(enc){
    if(g.hearts!==enc.hearts){this.encounters.delete(hazard);continue}
    if(!enc.resolved&&Math.sign(dx)!==enc.side&&distance>=45&&Math.abs(g.x-enc.fromX)>=38&&g.grounded&&hazard.stun<=0){enc.resolved=true;this.say('safe',this.safeBag.next(),5,2.4,1.5)}
    if(distance>185)this.encounters.delete(hazard)
   }
  }
  if(!this.goalShown&&g.x>=2760&&g.x<3030&&this.pending?.key!=='goal'){this.goalPhrase??=this.goalBag.next();this.say('goal',this.goalPhrase,4,99,1.5)}
  this.lastX=g.x;this.wasGrounded=g.grounded;
 }
}
export function drawPlayerTalk(ctx,g,talk,pickups,hazardRects=[]){
 const a=talk.active;if(!a||(g.reaction&&!(g.reaction.kind==='fall'&&a.key==='falling'))||g.state!=='playing'||a.until<=talk.now)return;
 ctx.save();ctx.font='700 15px AifeilerHandwriting, "Noto Sans TC", sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
 const heart=a.phrase==='♥';const raw=Array.from(a.phrase);const lines=!heart&&ctx.measureText(a.phrase).width>134?[raw.slice(0,Math.ceil(raw.length/2)).join(''),raw.slice(Math.ceil(raw.length/2)).join('')]:[a.phrase];
 const anchorX=g.x-g.camera,anchorY=g.y-96,body={x:anchorX-35,y:g.y-109,w:70,h:109},width=Math.min(165,Math.max(heart?36:66,...lines.map(line=>ctx.measureText(line).width+18))),height=heart?34:lines.length*17+11;
 const candidates=[[-1,-8],[1,-8],[-1,-40],[1,-40],[0,-43]].sort((p,q)=>((p[0]===-g.facing)?-1:0)-((q[0]===-g.facing)?-1:0));
 let rect=null;for(const [side,dy] of candidates){const x=clamp(anchorX+(side<0?-28-width:side>0?28:-width/2),5,393-width-5),y=anchorY+dy-height;const r={x,y,w:width,h:height};if(y<160||overlap(r,body)||hazardRects.some(h=>overlap(r,h))||pickups.some(p=>overlap(r,{x:p.x-g.camera-13,y:p.y-15,w:26,h:30})))continue;rect=r;break}
 if(!rect){ctx.restore();return}
 const r=rect,alpha=clamp((talk.now-a.start)/.12,0,1)*clamp((a.until-talk.now)/.18,0,1);
 ctx.globalAlpha=alpha;ctx.fillStyle=heart?'#ffebe8':'#e7f2dd';ctx.strokeStyle=heart?'#b7776e':'#67876c';ctx.lineWidth=1.3;ctx.lineJoin='round';
 const tx=clamp(anchorX,r.x+8,r.x+r.w-8),bottom=r.y+r.h,tailY=Math.min(anchorY,bottom+17);
 ctx.beginPath();ctx.moveTo(tx-5,bottom-1);ctx.lineTo(clamp(anchorX,r.x-12,r.x+r.w+12),tailY);ctx.lineTo(tx+5,bottom-1);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.beginPath();if(typeof ctx.roundRect==='function')ctx.roundRect(r.x,r.y,r.w,r.h,8);else ctx.rect(r.x,r.y,r.w,r.h);ctx.fill();ctx.stroke();ctx.fillStyle=heart?'#bd655e':'#355c48';
 if(heart){const x=r.x+r.w/2,y=r.y+r.h/2-6;ctx.beginPath();ctx.moveTo(x,y+3);ctx.bezierCurveTo(x-13,y-11,x-19,y+6,x,y+15);ctx.bezierCurveTo(x+19,y+6,x+13,y-11,x,y+3);ctx.fill()}
 else for(let i=0;i<lines.length;i++)ctx.fillText(lines[i],r.x+r.w/2,r.y+5.5+(i+.5)*17);ctx.restore();
}
