export const SIZE=15;
export function freshBoard(){return Array.from({length:SIZE},()=>Array(SIZE).fill(0))}
export function checkLine(board,r,c){const who=board[r]?.[c];if(!who)return null;for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){const arr=[[r,c]];for(const mult of [-1,1])for(let n=1;n<SIZE;n++){const a=r+dr*n*mult,b=c+dc*n*mult;if(board[a]?.[b]!==who)break;arr.push([a,b]);}if(arr.length>=5)return arr;}return null;}
export function place(board,r,c,who){if(![1,2].includes(who)||!Number.isInteger(r)||!Number.isInteger(c)||r<0||r>=SIZE||c<0||c>=SIZE||board[r][c]!==0)return {ok:false};board[r][c]=who;const line=checkLine(board,r,c);return {ok:true,line,winner:line?who:0,draw:!line&&board.every(row=>row.every(Boolean))};}
export function pickRole(pair,slot,id,validIds){if(![0,1].includes(slot)||!validIds.includes(id))return pair;const next=pair.slice();if(next[1-slot]===id){next[1-slot]=next[slot];}next[slot]=id;return next;}
// Local AI: four genuinely distinct strengths; no network/service required.
const DIRECTION=[[1,0],[0,1],[1,1],[1,-1]];
export function chooseAiMove(board,side=2,level='medium',rng=Math.random){
 const enemy=3-side;
 function available(){const all=[];let filled=0;for(let r=0;r<SIZE;r++)for(let c=0;c<SIZE;c++){if(board[r][c])filled++;else all.push([r,c]);}if(!filled)return {filled,near:all};const near=all.filter(([r,c])=>{for(let dr=-2;dr<=2;dr++)for(let dc=-2;dc<=2;dc++)if(board[r+dr]?.[c+dc])return true;return false;});return {filled,near:near.length?near:all};}
 const {filled,near:candidates}=available();if(!candidates.length)return null;if(!filled)return [7,7];
 const centre=(r,c)=>(14-Math.abs(r-7)-Math.abs(c-7))*.08;
 function wouldWin(r,c,p){board[r][c]=p;const win=!!checkLine(board,r,c);board[r][c]=0;return win;}
 for(const [r,c] of candidates)if(wouldWin(r,c,side))return [r,c];
 const threats=candidates.filter(([r,c])=>wouldWin(r,c,enemy));if(threats.length)return threats.sort((a,b)=>centre(...b)-centre(...a))[0];
 function rating(r,c,p,advanced){let score=0,openThree=0,fours=0;board[r][c]=p;for(const [dr,dc] of DIRECTION){let count=1,open=0;for(const sign of [-1,1]){let i=1;while(board[r+i*dr*sign]?.[c+i*dc*sign]===p){count++;i++;}if(board[r+i*dr*sign]?.[c+i*dc*sign]===0)open++;}score+=([0,1,12,100,1600,100000][Math.min(5,count)])*(open===2?2:open===1?.7:0);if(!advanced)continue;if(count===3&&open===2)openThree++;if(count===4&&open>0)fours++;for(let shift=-4;shift<=0;shift++){let own=0,empty=0;for(let k=0;k<5;k++){const v=board[r+(shift+k)*dr]?.[c+(shift+k)*dc];if(v===p)own++;else if(v===0)empty++;}if(own+empty===5)score+=[0,.1,2,20,250,5000][own];}}if(advanced){score+=openThree*120+fours*500;if(openThree>=2)score+=2500;if(fours>=2||fours&&openThree)score+=6500;}board[r][c]=0;return score;}
 const advanced=level==='hard'||level==='expert';
 function rank(list,p){const other=3-p;return list.map(([r,c])=>({r,c,own:rating(r,c,p,advanced),defense:rating(r,c,other,advanced)})).map(x=>({...x,score:x.own+x.defense*(advanced?1.12:1.0)+centre(x.r,x.c)})).sort((a,b)=>b.score-a.score);}
 const ranked=rank(candidates,side);
 if(level==='easy'&&rng()<.46){const pool=ranked.slice(0,Math.min(10,ranked.length));const choice=pool[Math.min(pool.length-1,Math.floor(rng()*pool.length))];return [choice.r,choice.c];}
 if(level!=='expert')return [ranked[0].r,ranked[0].c];
 // Pruned two-ply: compare each promising move against the strongest opposing reply;
 // immediate wins/blocks above keep tactics exact and shortlist bounds CPU on phones.
 let best=ranked[0],bestVal=-Infinity;const first=ranked.slice(0,Math.min(8,ranked.length));
 for(const move of first){board[move.r][move.c]=side;const enemyCandidates=available().near;let enemyMax=0;for(const [r,c] of enemyCandidates){const value=rating(r,c,enemy,true);if(value>enemyMax)enemyMax=value;}board[move.r][move.c]=0;const merit=move.own*1.24+move.defense*.45-enemyMax*1.08+centre(move.r,move.c);if(merit>bestVal){best=move;bestVal=merit;}}
 return [best.r,best.c];
}
