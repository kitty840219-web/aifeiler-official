export const TARGET=20,LIVES=3,DURATION=54,FINISH=720,TRAVEL=3.1;
export function makeRows(random=Math.random,stage=0){
 stage=Math.max(0,Math.min(2,Math.trunc(stage)));
 let rows=[],safe=1,at=4,hazardIndex=0;
 const kinds=['rock','snowman','ice','bear','penguin','snowball','bank'];
 for(let i=0;i<34;i++){
   // Change the guaranteed escape lane by at most one lane per row.
   // At maximum speed this avoids two-lane emergency reversals.
   if(i>=2&&(i%2===0||stage===2&&i%3===0)){
      const options=[safe,...[0,1,2].filter(l=>Math.abs(l-safe)===1)];
      safe=options[Math.floor(random()*options.length)];
   }
   const candidates=[0,1,2].filter(l=>l!==safe);
   if(random()<.5)candidates.reverse();
   const blocked=i===0?0:i===1?1:stage===0?(i%4===0?2:1):stage===1?(i%4===1?1:2):(i%7===2?1:2);
   const hazards=candidates.slice(0,blocked).map(lane=>({lane,obstacle:kinds[hazardIndex++%kinds.length]}));
   const rocks=hazards.map(h=>h.lane);
   const stars=[safe,...[0,1,2].filter(l=>l!==safe&&!rocks.includes(l))];
   // At least one collectible always lies on the guaranteed safe route.
   const travel=3.7-i/33*1.35;
   rows.push({at,rock:rocks[0]??-1,rocks,hazards,stars,safe,index:i,travel,obstacle:hazards[0]?.obstacle??'rock'});
   at+=1.69-i/33*.42;
 }
 return rows;
}
export function outcome(row,lane){return (row.rocks?.includes(lane)||row.rock===lane)?'hit':row.stars.includes(lane)?'star':'miss'}
export function checkEnd({hearts,score,elapsed}){if(hearts<=0)return'lost';if(elapsed>=DURATION)return score>=TARGET?'won':'lost';return''}
export function distanceAt(elapsed){
 const p=Math.min(1,Math.max(0,elapsed/DURATION));return Math.floor(FINISH*(.70*p+.30*p*p))
}

// Every collectible gets an independent arrival time, never a rigid parallel row.
export const PRODUCTS=['phone-case','keychain','luggage-tag','pillow','umbrella','notebook','lunch-bag','passport','pencil-case'];
export function scatterRows(rows,random=Math.random){
 const items=[];
 for(const row of rows){
  for(const h of row.hazards??(row.rock>=0?[{lane:row.rock,obstacle:row.obstacle}]:[])){items.push({...row,rock:h.lane,rocks:[h.lane],hazards:undefined,obstacle:h.obstacle,stars:[],product:null})}
  const lanes=[...row.stars]; 
  lanes.forEach((lane,j)=>{
   let at=row.at+((j-(lanes.length-1)/2)*.58)+(random()-.5)*.21;
   if(at>DURATION-.3)at=DURATION-.3-(lane*.16);
   const product=(lane===row.safe&&row.index%4===0||random()<.42)?PRODUCTS[Math.floor(random()*PRODUCTS.length)]:null;
   items.push({...row,at,rock:-1,rocks:[],hazards:undefined,stars:[lane],product});
  })
 }
 return items.sort((a,b)=>a.at-b.at);
}
export const STAGES=[{name:'慢速到快速',target:20,start:1.35,end:2.10},{name:'快速到特快',target:30,start:1.95,end:2.85},{name:'超級快',target:40,start:2.60,end:3.45}];
export function raceSpeed(course,boost=false,stage=0){const z=STAGES[Math.max(0,Math.min(2,stage))];return z.start+Math.min(1,Math.max(0,course/DURATION))*(z.end-z.start)+(boost?.90:0)}
export const pickupPoints=product=>product?5:1;
export function stageEnd({hearts,score,elapsed,stage=0}){if(hearts<=0)return'lost';if(elapsed>=DURATION)return score>=STAGES[stage].target?'won':'lost';return''}


export const HAZARDS={
 rock:{warning:'小心石頭！',reaction:'哎呀！摔出去了！',animation:'rock',duration:1.18,penalty:3},
 bank:{warning:'前方雪堆！',reaction:'噗！掉進雪裡！',animation:'snowman',duration:.98,penalty:2},
 snowman:{warning:'小心我！小心我！',reaction:'雪人散開啦！',animation:'snowman',duration:1.28,penalty:2},
 bear:{warning:'小心我！吼——！',reaction:'哇啊！熊抱住我啦！',animation:'bear',duration:1.55,penalty:5},
 penguin:{warning:'不要撞到我！',reaction:'轉圈圈啦！',animation:'penguin',duration:1.12,penalty:2},
 snowball:{warning:'雪球滾來啦！',reaction:'哇！被雪球撞飛了！',animation:'snowball',duration:1.15,penalty:3},
 ice:{warning:'小心結冰！',reaction:'哎呀，冰面打滑！',animation:'ice',duration:1.36,penalty:3}
};

export const hazardPenalty=(score,kind)=>Math.max(0,score-(HAZARDS[kind]||HAZARDS.rock).penalty);

export function touchZone(x,left,width){return Math.max(0,Math.min(2,Math.floor((x-left)/width*3)))}
