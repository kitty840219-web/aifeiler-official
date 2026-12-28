// Original festive village theme composed for this game, no borrowed recording or melody.
const Melody=[
 [76,0,1],[79,1,.5],[81,2,1],[84,3,1],
 [79,4,1.5],[76,6,.75],[74,7,.75],
 [72,8,1],[74,9,1],[79,10,1],[81,11,.75],
 [79,12,1],[74,13,.5],[76,14,1],[72,15,.75],
 [81,16,1],[84,17,1],[86,18,.5],[84,19,1],
 [79,20,1.5],[76,22,.75],[74,23,1],
 [76,24,1],[79,25,1],[81,26,1],[76,27,.75],
 [74,28,1],[72,29,1],[69,30,.75],[72,31,.75]];
const bass=[48,50,45,43,48,50,45,43];const beat=.31,loop=32*beat;
export class ForestAudio {
 constructor(){this.ctx=null;this.enabled=true;this.running=false;this.timer=null;this.startAt=0;this.cycle=0;this.bus=null;}
 unlock(){try{if(!this.ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;this.ctx=new AC();this.bus=this.ctx.createGain();this.bus.gain.value=this.enabled?.55:0;this.bus.connect(this.ctx.destination);}if(this.ctx.state!=='running')this.ctx.resume().catch(()=>{});}catch{}}
 note(midi,at,duration,volume=.07,type='sine',dest=this.bus){if(!this.ctx||!dest||!this.enabled)return;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.value=440*Math.pow(2,(midi-69)/12);o.connect(g);g.connect(dest);g.gain.setValueAtTime(.001,at);g.gain.exponentialRampToValueAtTime(volume,at+.012);g.gain.exponentialRampToValueAtTime(.001,at+Math.max(.04,duration));o.start(at);o.stop(at+duration+.025);}
 start(){this.unlock();if(!this.ctx||!this.enabled||this.running)return;this.running=true;this.music=this.ctx.createGain();this.music.gain.value=.54;this.music.connect(this.bus);this.startAt=this.ctx.currentTime+.04;this.cycle=0;let schedule=()=>{if(!this.running)return;while(this.startAt+this.cycle*loop<this.ctx.currentTime+1.25){let base=this.startAt+this.cycle*loop;if(base<this.ctx.currentTime-.2){this.cycle++;continue;}for(const [m,t,d]of Melody)this.note(m,base+t*beat,d*beat,.09,'triangle',this.music);bass.forEach((m,b)=>{this.note(m,base+b*4*beat,beat*1.6,.08,'sine',this.music);this.note(m+7,base+(b*4+2)*beat,beat*.8,.045,'triangle',this.music);this.note(36,base+b*4*beat,.13,.11,'sine',this.music);this.note(78,base+(b*4+1)*beat,.065,.024,'square',this.music);this.note(43,base+(b*4+2)*beat,.11,.075,'sine',this.music);this.note(83,base+(b*4+3.5)*beat,.075,.025,'triangle',this.music)});this.cycle++;}};schedule();this.timer=setInterval(schedule,350);}
 stop(){this.running=false;clearInterval(this.timer);if(this.music){try{this.music.disconnect()}catch{}this.music=null}}
 toggle(){this.enabled=!this.enabled;if(this.bus)this.bus.gain.value=this.enabled?.55:0;if(!this.enabled)this.stop();return this.enabled}
 effect(kind){this.unlock();if(!this.ctx||!this.enabled)return;const t=this.ctx.currentTime+.01;let notes={count:[76],go:[81,85],seed:[84,88,91,96],bloom:[72,76,81,84],hurt:[52,46],win:[72,76,79,84],lost:[60,55,48]}[kind]??[];notes.forEach((n,i)=>this.note(n,t+i*.075,kind==='hurt'?.14:.11,.15,kind==='hurt'?'square':'triangle'));}
}
