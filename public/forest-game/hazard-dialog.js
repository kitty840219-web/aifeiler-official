// Friendly warning bubbles follow actual collidable world entities only; no engine mutations.
const messages=[['小心我喔！'],['不要撞到我'],['不要踢到我'],['不要踩到我，','我會怕！']];
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const intersects=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
export function hazardFontReady(){
 if(typeof document==='undefined'||!document.fonts?.load)return Promise.resolve();
 return document.fonts.load('700 16px AifeilerHandwriting','小心我喔！不要撞到我不要踢到我不要踩到我，我會怕！').catch(()=>{});
}
export function planHazardBubbles(g,t,pickups,measure){
 if(g.state!=='playing'||g.reaction)return [];
 const player={x:g.x-g.camera-35,y:g.y-109,w:70,h:109};
 const candidates=g.snails.map((h,i)=>({h,i,dx:Math.abs(h.x-g.x),x:h.x-g.camera})).filter(({h,dx,x})=>h.stun<=0&&dx<183&&x>=12&&x<=381).sort((a,b)=>a.dx-b.dx);
 const output=[];
 for(const {h,i,dx,x} of candidates){
  if(output.length>=2)break;
  const alpha=clamp((183-dx)/40,0,1)*clamp((dx-24)/32,0,1);
  if(alpha<.06)continue;
  const lines=messages[(i+Math.floor(t/4.6))%messages.length],w=Math.max(70,Math.min(158,Math.max(...lines.map(measure))+17)),height=lines.length*17+10;
  // The sprite head is 31px above ground for snails / oranges, 46px for firecrackers.
  const headY=h.y-(h.kind==='firecracker'?49:34),left=clamp(x-w/2,5,393-w-5);
  // Try a few close, higher head anchors to avoid visible collectibles and player.
  let bubble=null;
  for(const lift of [0,24,46]){
   const bottom=headY-8-lift-(1-alpha)*-3;
   const r={x:left,y:bottom-height,w,h:height};
   if(r.y<160||intersects(r,player)||output.some(o=>intersects(r,o.rect)))continue;
   if(pickups.some(p=>intersects(r,{x:p.x-g.camera-13,y:p.y-15,w:26,h:30})))continue;
   bubble={rect:r,headX:x,headY,alpha,lines};break
  }
  if(bubble)output.push(bubble)
 }
 return output
}
function rounded(ctx,x,y,w,h,r){
 ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath()
}
export function drawHazardBubbles(ctx,g,t,pickups){
 ctx.save();ctx.font='700 15px AifeilerHandwriting, "Noto Sans TC", sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
 const bubbles=planHazardBubbles(g,t,pickups,s=>ctx.measureText(s).width);
 for(const b of bubbles){
  const {rect:r,headX,headY,alpha,lines}=b,bottom=r.y+r.h,tailX=clamp(headX,r.x+11,r.x+r.w-11);
  ctx.globalAlpha=alpha;ctx.fillStyle='#fff0d7';ctx.strokeStyle='#987451';ctx.lineWidth=1.2;ctx.lineJoin='round';
  ctx.beginPath();ctx.moveTo(tailX-5,bottom-1);ctx.lineTo(headX,Math.min(headY,bottom+19));ctx.lineTo(tailX+6,bottom-1);ctx.closePath();ctx.fill();ctx.stroke();
  rounded(ctx,r.x,r.y,r.w,r.h,8);ctx.shadowColor='#503d292a';ctx.shadowBlur=3;ctx.shadowOffsetY=1;ctx.fill();ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.stroke();
  ctx.fillStyle='#634a34';for(let j=0;j<lines.length;j++)ctx.fillText(lines[j],r.x+r.w/2,r.y+5+(j+.5)*17)
 }
 ctx.restore()
}
