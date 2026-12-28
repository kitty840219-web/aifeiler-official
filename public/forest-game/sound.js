// Original woodland theme composed for this game, no borrowed recording or melody.
const Melody = [
 [72,0,1],[76,1.5,.5],[79,2,1],[77,3,1],
 [74,4,1],[77,5.5,.5],[81,6,1],[79,7,1],
 [76,8,1.5],[72,10,.75],[74,11,1],
 [71,12,1],[74,13,.5],[76,14,1],[69,15,1],
 [72,16,1],[76,17,.75],[79,18,1.5],[84,19.5,.5],
 [81,20,1],[77,21,1],[74,22,.75],[77,23,.75],
 [79,24,1.5],[76,26,1],[74,27,1],
 [72,28,1.5],[69,30,.5],[71,31,.75]
];
const bass=[48,50,45,43,48,50,45,43];const beat=.33,loop=32*beat;
export class ForestAudio {
 constructor(){this.ctx=null;this.enabled=true;this.running=false;this.timer=null;this.startAt=0;this.cycle=0;this.bus=null;}
 unlock(){try{if(!this.ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;this.ctx=new AC();this.bus=this.ctx.createGain();this.bus.gain.value=this.enabled?.55:0;this.bus.connect(this.ctx.destination);}if(this.ctx.state!=='running')this.ctx.resume().catch(()=>{});}catch{}}
 note(midi,at,duration,volume=.07,type='sine',dest=this.bus){if(!this.ctx||!dest||!this.enabled)return;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.value=440*Math.pow(2,(midi-69)/12);o.connect(g);g.connect(dest);g.gain.setValueAtTime(.001,at);g.gain.exponentialRampToValueAtTime(volume,at+.012);g.gain.exponentialRampToValueAtTime(.001,at+Math.max(.04,duration));o.start(at);o.stop(at+duration+.025);}
 start(){this.unlock();if(!this.ctx||!this.enabled||this.running)return;this.running=true;this.music=this.ctx.createGain();this.music.gain.value=.54;this.music.connect(this.bus);this.startAt=this.ctx.currentTime+.04;this.cycle=0;let schedule=()=>{if(!this.running)return;while(this.startAt+this.cycle*loop<this.ctx.currentTime+1.25){let base=this.startAt+this.cycle*loop;if(base<this.ctx.currentTime-.2){this.cycle++;continue;}for(const [m,t,d]of Melody)this.note(m,base+t*beat,d*beat,.09,'triangle',this.music);bass.forEach((m,b)=>{this.note(m,base+b*4*beat,beat*1.6,.08,'sine',this.music);this.note(m+7,base+(b*4+2)*beat,beat*.8,.045,'triangle',this.music)});this.cycle++;}};schedule();this.timer=setInterval(schedule,350);}
 stop(){this.running=false;clearInterval(this.timer);if(this.music){try{this.music.disconnect()}catch{}this.music=null}}
 toggle(){this.enabled=!this.enabled;if(this.bus)this.bus.gain.value=this.enabled?.55:0;if(!this.enabled)this.stop();return this.enabled}
 effect(kind){this.unlock();if(!this.ctx||!this.enabled)return;const t=this.ctx.currentTime+.01;let notes={count:[76],go:[81,85],seed:[84,88,91,96],bloom:[72,76,81,84],hurt:[52,46],win:[72,76,79,84],lost:[60,55,48]}[kind]??[];notes.forEach((n,i)=>this.note(n,t+i*.075,kind==='hurt'?.14:.11,.15,kind==='hurt'?'square':'triangle'));}
}
