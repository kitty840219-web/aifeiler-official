export const VIEW={w:393,h:698};
export const PLATFORMS=[
 [0,485,265],[333,455,145],[542,412,125],[735,465,240],[965,465,185],[1210,468,190],
 [1460,430,140],[1670,480,270],[2008,441,145],[2215,403,145],[2425,460,285],[2710,435,125],[2896,480,235]
].map(([x,y,w],i)=>({x,y,w,i}));
export const SEEDS=[
 [125,440],[215,438],[295,380],[365,415],[459,410],[507,343],[585,368],[705,391],[807,416],[920,420],
 [967,350],[1055,376],[1245,422],[1370,417],[1510,384],[1750,431],[2046,396],[2320,354],[2595,415],[2980,428]
].map(([x,y],id)=>({x,y,id}));
export const SNAILS=[{a:770,b:900,y:465,speed:31,kind:'orange'},{a:1700,b:1900,y:480,speed:36,kind:'orange'},{a:2590,b:2590,y:460,speed:0,kind:'firecracker'}];
export const INGOTS=[{x:638,y:360,id:0},{x:1530,y:380,id:1},{x:2760,y:370,id:2}];
const W=3131,GRAVITY=1120,RUN=180,JUMP=520;
export class Adventure{
 constructor(){this.reset();}
 reset(){this.x=55;this.y=485;this.vx=0;this.vy=0;this.facing=1;this.grounded=true;this.hearts=3;this.seeds=new Set();this.ingots=new Set();this.power=0;this.boost=0;this.elapsed=0;this.state='ready';this.invulnerable=0;this.cooldown=0;this.bloom=0;this.pose='idle';this.landTime=0;this.celebrate=0;this.jumpBuffer=0;this.coyote=0;this.checkpoint={x:55,y:485};this.camera=0;this.events=[];this.reaction=null;this.fallWarned=false;this.snails=SNAILS.map(s=>({...s,x:s.a,dir:1,stun:0}));}
 start(){if(this.state==='ready')this.state='playing'}
 pause(){if(this.state==='playing')this.state='paused';else if(this.state==='paused')this.state='playing'}
 restart(){this.reset();this.start()}
 get progress(){return Math.max(0,Math.min(1,(this.x-55)/2945))}
 get count(){return this.seeds.size}
 hurt(){if(this.invulnerable>0||this.state!=='playing')return;this.hearts--;this.events.push({type:'hurt'});this.invulnerable=1.3;if(this.hearts<=0)this.state='lost'}
 startPenalty(kind,target){
  if(this.state!=='playing'||this.reaction||(kind!=='fall'&&this.invulnerable>0))return false;
  this.hearts=Math.max(0,this.hearts-1);this.invulnerable=1.3;this.pose=kind;this.vx=0;this.vy=0;this.jumpBuffer=0;this.coyote=0;
  this.reaction={kind,target,remaining:kind==='fall'?.45:.52};this.events.push({type:'hurt',kind});return true;
 }
 fall(){if(this.state!=='playing'||this.reaction)return;if(!this.fallWarned){this.events.push({type:'falling'});this.fallWarned=true}this.startPenalty('fall',{x:this.checkpoint.x,y:this.checkpoint.y})}
 finishPenalty(){
  const p=this.reaction;if(!p)return;this.reaction=null;
  if(this.hearts<=0){this.state='lost';this.pose=p.kind;return}
  Object.assign(this,{...p.target,vx:0,vy:0,grounded:true,pose:'idle',fallWarned:false,invulnerable:1.3,landTime:0,jumpBuffer:0,coyote:0});
  this.camera=Math.max(0,Math.min(W-VIEW.w,this.x-135));this.events.push({type:'respawn',kind:p.kind})
 }
 collect(id){if(this.seeds.has(id))return false;this.seeds.add(id);this.celebrate=.18;this.events.push({type:'seed',id});return true}
 step(dt,input={}){
  if(this.state!=='playing')return;
  dt=Math.max(0,Math.min(dt,1/30));this.elapsed+=dt;
  if(this.reaction){this.reaction.remaining=Math.max(0,this.reaction.remaining-dt);this.pose=this.reaction.kind;if(this.reaction.kind==='fall')this.y=Math.min(650,this.y+125*dt);if(this.reaction.remaining<=0)this.finishPenalty();return;}
  this.invulnerable=Math.max(0,this.invulnerable-dt);this.cooldown=Math.max(0,this.cooldown-dt);this.bloom=Math.max(0,this.bloom-dt);this.boost=Math.max(0,this.boost-dt);this.landTime=Math.max(0,this.landTime-dt);this.celebrate=Math.max(0,this.celebrate-dt);
  this.jumpBuffer=input.jump?.14:Math.max(0,this.jumpBuffer-dt);this.coyote=this.grounded?.09:Math.max(0,this.coyote-dt);
  let dir=(input.right?1:0)-(input.left?1:0);if(dir)this.facing=dir;
  let target=dir*RUN*(this.boost>0?1.28:1);let accel=this.grounded?1400:850;
  this.vx+=(Math.sign(target-this.vx)*Math.min(Math.abs(target-this.vx),accel*dt));if(Math.abs(this.vx)<1)this.vx=0;
  if(input.seed&&this.power>0&&this.boost<=0){this.power--;this.boost=3;this.bloom=.55;this.events.push({type:'bloom'})}
  else if(this.jumpBuffer>0&&this.coyote>0){this.vy=-JUMP;this.grounded=false;this.jumpBuffer=0;this.coyote=0;this.events.push({type:'jump'})}
  const oldY=this.y;this.x=Math.max(14,Math.min(W-12,this.x+this.vx*dt));this.vy+=GRAVITY*dt;this.y+=this.vy*dt;
  let landed=false;
  if(this.vy>=0){const p=PLATFORMS.filter(p=>this.x+12>p.x&&this.x-12<p.x+p.w&&oldY<=p.y+2&&this.y>=p.y).sort((a,b)=>a.y-b.y)[0];if(p){this.y=p.y; if(!this.grounded&&this.vy>160){this.landTime=.11;this.events.push({type:'land'})}this.vy=0;landed=true;}}
  this.grounded=landed;
  if(this.grounded||this.y<=505)this.fallWarned=false;
  if(!this.grounded&&this.vy>0&&this.y>505&&!this.fallWarned){this.fallWarned=true;this.events.push({type:'falling'})}
  if(this.y>590){this.fall();return}
  if(this.grounded&&this.x>=1730&&this.x<1930&&this.checkpoint.x<1700){this.checkpoint={x:1760,y:480};this.events.push({type:'checkpoint'})}
  for(const s of SEEDS){if(!this.seeds.has(s.id)&&Math.abs(this.x-s.x)<28&&Math.abs(this.y-34-s.y)<37)this.collect(s.id)}
  for(const i of INGOTS){if(!this.ingots.has(i.id)&&Math.abs(this.x-i.x)<32&&Math.abs(this.y-34-i.y)<37){this.ingots.add(i.id);this.power++;this.events.push({type:'ingot',id:i.id})}}
  for(const s of this.snails){
   if(s.stun>0){s.stun-=dt;continue}
   s.x+=s.dir*s.speed*dt;if(s.x>s.b){s.x=s.b;s.dir=-1}else if(s.x<s.a){s.x=s.a;s.dir=1}
   if(Math.abs(this.x-s.x)<28&&this.y>s.y-28&&this.y-54<s.y){
     if(s.kind==='orange'&&this.vy>0&&oldY<s.y-23){this.y=s.y-28;this.vy=-320;this.grounded=false;s.stun=2;this.events.push({type:'bounce'})}
     else if(this.invulnerable<=0){if(this.startPenalty('hurt',{x:55,y:485,checkpoint:{x:55,y:485},boost:0}))return;}
   }
  }
  if(this.grounded&&this.x>=3030){this.state='won';this.events.push({type:'win'});}
  if(this.state==='won')this.pose='joy';else if(this.landTime>0)this.pose='land';else if(!this.grounded)this.pose=this.fallWarned?'fall':this.vy<-60?'jump':'land';else if(Math.abs(this.vx)>14){this.pose=['run1','run2','run3','run2'][Math.floor(this.elapsed*9)%4]}else this.pose=this.celebrate>0?'joy':'idle';
  this.camera=Math.max(0,Math.min(W-VIEW.w,this.x-135));
 }
}
