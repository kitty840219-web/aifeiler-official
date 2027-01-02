export const roles=[["xiaoai","小艾"],["a-mei","阿梅"],["lama","Lama"],["a-da-zai","阿達仔"],["caro","卡羅"],["happy-li","快樂李"],["mia","Mia"],["una","Una"],["xiao-zheng","小政"],["emma","Emma"],["yuan-yuan","媛媛"],["kun","Kun"]];
export const goods=[
 ["keychain","圓形亞加力鑰匙圈"],["phone-case","iPhone 15 Pro 手機殼"],["luggage-tag","方形木質行李牌"],
 ["pillow","長形抱枕"],["umbrella","摺疊傘"],["notebook","慢系列線圈筆記本"],
 ["lunch-bag","防水便當保溫袋"],["passport","帶掛繩多功能證件套"],["pencil-case","皮紋筆袋"]
].map(([id,name],i)=>({id,name,x:[.18,.5,.82][i%3],y:[.30,.49,.67][Math.floor(i/3)],power:[.88,.58,.28][Math.floor(i/3)],row:Math.floor(i/3)}));
export const RING_COUNT=6;
export const PASS_COUNT=3;
export const MASTER_COUNT=5;
export const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
export function powerAt(ms){let n=(Math.max(0,ms)%2400)/1200;return n<=1?n:2-n;}
export function landing(x,power,direction=0){const p=clamp(power),angle=clamp(direction,-45,45)*Math.PI/180;return {x:.5+Math.tan(angle)*(.37+.015*p),y:.847-.62*p}}
export function judge(x,power,caught=[],direction=0){
 const point=landing(x,power,direction);
 let ranked=goods.map(g=>({g,d:Math.hypot((point.x-g.x)/[.046,.054,.064][g.row],(point.y-g.y)/[.039,.045,.052][g.row])})).sort((a,b)=>a.d-b.d);
 const nearest=ranked[0]; 
 return {...point, target:nearest.g, distance:nearest.d, result:nearest.d<=1?(caught.includes(nearest.g.id)?'repeat':'hit'):nearest.d<=1.75?'near':'miss'};
}
