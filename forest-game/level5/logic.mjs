export const COLS=10,ROWS=18,TARGET=20;
export const PIECES={
 I:{color:3,shape:[[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]]},
 O:{color:4,shape:[[1,1],[1,1]]},
 T:{color:5,shape:[[0,1,0],[1,1,1],[0,0,0]]},
 S:{color:2,shape:[[0,1,1],[1,1,0],[0,0,0]]},
 Z:{color:1,shape:[[1,1,0],[0,1,1],[0,0,0]]},
 J:{color:6,shape:[[1,0,0],[1,1,1],[0,0,0]]},
 L:{color:7,shape:[[0,0,1],[1,1,1],[0,0,0]]}
};
export const emptyBoard=()=>Array.from({length:ROWS},()=>Array(COLS).fill(0));
export function bag(rng=Math.random){const a=Object.keys(PIECES);for(let i=a.length-1;i>0;i--){let j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function spawn(type){const p=PIECES[type];return {type,color:p.color,shape:p.shape.map(a=>a.slice()),x:Math.floor((COLS-p.shape.length)/2),y:0}}
export function coords(p){const a=[];p.shape.forEach((row,y)=>row.forEach((v,x)=>{if(v)a.push([p.y+y,p.x+x])}));return a}
export function fits(b,p){return coords(p).every(([y,x])=>x>=0&&x<COLS&&y<ROWS&&(y<0||!b[y][x]))}
export function move(b,p,dx,dy){const n={...p,x:p.x+dx,y:p.y+dy};return fits(b,n)?n:null}
export function rotate(b,p){if(p.type==="O")return p;const shape=p.shape[0].map((_,x)=>p.shape.map(row=>row[x]).reverse());
 for(const [dx,dy] of [[0,0],[-1,0],[1,0],[-2,0],[2,0],[0,-1],[-1,-1],[1,-1],[0,-2]]){const n={...p,shape,x:p.x+dx,y:p.y+dy};if(fits(b,n))return n}return null}
export function ghost(b,p){let n=p;while(move(b,n,0,1))n=move(b,n,0,1);return n}
export function lock(b,p){const cells=coords(p);if(cells.some(([y])=>y<0)||!fits(b,p))return {board:b,cleared:[],topOut:true};const next=b.map(row=>row.slice());for(const [y,x] of cells)next[y][x]=p.color;const cleared=[];next.forEach((row,y)=>{if(row.every(Boolean))cleared.push(y)});const remaining=next.filter((_,y)=>!cleared.includes(y));while(remaining.length<ROWS)remaining.unshift(Array(COLS).fill(0));return {board:remaining,marked:next,cleared,topOut:false}}
export function difficulty(lines,elapsedMs=0){return Math.min(9,1+Math.max(Math.floor(lines/10),Math.floor(elapsedMs/30000)))}
export function speed(lines,elapsedMs=0){return Math.max(180,820-(difficulty(lines,elapsedMs)-1)*80)}
export function points(n){return n*100}
