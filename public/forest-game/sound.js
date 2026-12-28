// Quiet original event sound design. The former synthesized background loop is intentionally disabled.
export class ForestAudio {
 constructor(){this.ctx=null;this.enabled=true;this.bus=null;this.voices=new Set();this.lastEffect=new Map();this.sampleBuffers=new Map();this.loadingSamples=false;}
 unlock(){try{if(!this.ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;this.ctx=new AC();this.bus=this.ctx.createGain();this.bus.gain.value=this.enabled?.42:0;this.bus.connect(this.ctx.destination);}if(this.ctx.state!=='running')this.ctx.resume().catch(()=>{});this.prepareSamples();}catch{}}
 prepareSamples(){
  if(!this.ctx||this.loadingSamples)return;this.loadingSamples=true;
  const files={jump:'jump-yi.mp3',hurt:'hurt-oh.mp3',falling:'fall-ah.mp3'};
  for(const [kind,name] of Object.entries(files)){
   const url=new URL('roles/reactions/sfx/'+name,import.meta.url);
   fetch(url).then(r=>{if(!r.ok)throw Error('sample missing');return r.arrayBuffer()}).then(b=>this.ctx.decodeAudioData(b)).then(buf=>this.sampleBuffers.set(kind,buf)).catch(()=>{/* lightweight original synthesizer fallback remains available */});
  }
 }
 playSample(kind,at){
  const buffer=this.sampleBuffers.get(kind);if(!buffer||!this.ctx||!this.bus||!this.enabled)return false;
  try{const source=this.ctx.createBufferSource(),volume=this.ctx.createGain();source.buffer=buffer;volume.gain.value=.78;source.connect(volume);volume.connect(this.bus);this.voices.add(source);source.onended=()=>{this.voices.delete(source);try{source.disconnect();volume.disconnect()}catch{}};source.start(at);return true}catch{return false}
 }
 oscillator(from,to,at,duration,volume=.08,type='triangle',formant=0){
  if(!this.ctx||!this.bus||!this.enabled)return;
  const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(from,at);if(to!==from)o.frequency.exponentialRampToValueAtTime(Math.max(25,to),at+duration);
  if(formant){const f=this.ctx.createBiquadFilter();f.type='bandpass';f.frequency.value=formant;f.Q.value=.85;o.connect(f);f.connect(g)}else{o.connect(g)}g.connect(this.bus);
  g.gain.setValueAtTime(.001,at);g.gain.exponentialRampToValueAtTime(volume,at+.014);g.gain.exponentialRampToValueAtTime(.001,at+Math.max(.03,duration));this.voices.add(o);o.onended=()=>{this.voices.delete(o);try{o.disconnect();g.disconnect()}catch{}};o.start(at);o.stop(at+duration+.015);
 }
 note(midi,at,duration,volume=.07,type='sine'){const hz=440*Math.pow(2,(midi-69)/12);this.oscillator(hz,hz,at,duration,volume,type)}
 start(){this.unlock();/* Intentionally no background composition or timer. */}
 stop(){for(const o of this.voices){try{o.stop();}catch{}}this.voices.clear()}
 toggle(){this.enabled=!this.enabled;if(this.bus)this.bus.gain.value=this.enabled?.42:0;if(!this.enabled)this.stop();return this.enabled}
 effect(kind){this.unlock();if(!this.ctx||!this.enabled)return;const now=this.ctx.currentTime;if(now-(this.lastEffect.get(kind)??-100)<({jump:.11,land:.13,falling:.5,hurt:.45,bounce:.16}[kind]||.055))return;this.lastEffect.set(kind,now);const t=now+.012;
  if(this.playSample(kind,t))return;
  // Original short non-verbal chirps: small, soft exclamatory sounds rather than continuous music.
  if(kind==='jump'){this.oscillator(420,760,t,.115,.085,'triangle',950);return}
  if(kind==='land'){this.oscillator(170,83,t,.085,.09,'sine');return}
  if(kind==='bounce'){this.oscillator(320,610,t,.115,.085,'triangle',820);return}
  if(kind==='hurt'){this.oscillator(280,128,t,.20,.105,'triangle',550);this.oscillator(110,64,t,.085,.06,'sine');return}
  if(kind==='falling'){this.oscillator(580,240,t,.30,.1,'triangle',930);return}
  const notes={count:[76],go:[81,85],seed:[84,88,91,96],bloom:[72,76,81,84],win:[72,76,79,84],lost:[60,55,48]}[kind]??[];
  notes.forEach((n,i)=>this.note(n,t+i*.068,.10,.085,'triangle'));
 }
}
