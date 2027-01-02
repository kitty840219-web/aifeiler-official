export function axisTilt(event,angle=0){
 const normalized=((Number(angle)||0)%360+360)%360;
 const value=normalized===90?event.beta:normalized===270?(event.beta===null||event.beta===undefined?null:-event.beta):normalized===180?(event.gamma===null||event.gamma===undefined?null:-event.gamma):event.gamma;
 return typeof value==='number'&&Number.isFinite(value)?value:null;
}
export function createTilt(){return{neutral:null,filtered:0,lane:1,lastAt:0}}
export function calibrate(state){state.neutral=null;state.filtered=0;state.lane=1;state.lastAt=0}
export function tiltStep(state,value,now,config={}){
 if(typeof value!=='number'||!Number.isFinite(value))return null;
 if(state.neutral===null){state.neutral=value;state.filtered=0;return state.lane=1}
 const delta=((value-state.neutral+540)%360)-180;
 const d=Math.min(35,Math.max(-35,delta));
 state.filtered=state.filtered*.62+d*.38;
 const enter=config.enter||7,exit=config.exit||3.5;
 let target=state.lane;
 if(state.lane===1){if(state.filtered>enter)target=2;else if(state.filtered< -enter)target=0}
 else if(state.lane===0&&state.filtered> -exit)target=state.filtered>enter?2:1;
 else if(state.lane===2&&state.filtered<exit)target=state.filtered< -enter?0:1;
 if(target!==state.lane&&now-state.lastAt>=150){state.lane=target;state.lastAt=now}
 return state.lane;
}
export async function tiltPermission(Orientation){
 if(!Orientation)return'unavailable';
 try{
  if(typeof Orientation.requestPermission==='function')return (await Orientation.requestPermission())==='granted'?'granted':'denied';
  return'granted';
 }catch{return'denied'}
}
