// Original user-supplied score: single persistent player + quiet event effects, no voiced character sounds.
export class ForestAudio {
 constructor(){this.ctx=null;this.bus=null;this.voices=new Set();this.lastEffect=new Map();this.music=this.musicPlayer();this.enabled=this.music?.dataset.forestEnabled!=='0';}
 musicPlayer(){
  let shared=null;try{if(window.parent!==window)shared=window.parent.document.getElementById('forest-adventure-music')}catch{}
  if(shared)return shared;
  const existing=document.getElementById('forest-adventure-standalone-music');if(existing)return existing;
  const track=document.createElement('audio');track.id='forest-adventure-standalone-music';track.src=new URL('roles/music/before-fireworks-quiet-fade.m4a',import.meta.url).href;track.loop=true;track.preload='metadata';track.volume=.55;track.setAttribute('aria-hidden','true');document.body.append(track);
  let resumeAt=0;try{track.dataset.forestEnabled=sessionStorage.getItem('forest.music.enabled')||'1';resumeAt=Number(sessionStorage.getItem('forest.music.time'))||0}catch{}
  track.addEventListener('loadedmetadata',()=>{if(resumeAt>0&&Number.isFinite(track.duration))track.currentTime=resumeAt%track.duration},{once:true});
  window.addEventListener('pagehide',()=>{try{sessionStorage.setItem('forest.music.time',String(track.currentTime));sessionStorage.setItem('forest.music.enabled',track.dataset.forestEnabled||'1')}catch{}track.pause()});
  return track
 }
 playMusic(){if(!this.enabled||!this.music)return Promise.resolve(null);this.music.dataset.forestEnabled='1';this.music.loop=true;this.music.volume=.55;if(!this.music.paused)return Promise.resolve(true);try{return this.music.play().then(()=>true).catch(()=>false)}catch{return Promise.resolve(false)}}
 pauseMusic(){if(this.music)this.music.pause()}
 unlock(){try{if(!this.ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;this.ctx=new AC();this.bus=this.ctx.createGain();this.bus.gain.value=this.enabled?.42:0;this.bus.connect(this.ctx.destination);}if(this.ctx.state!=='running')this.ctx.resume().catch(()=>{});}catch{}}
 oscillator(from,to,at,duration,volume=.08,type='triangle',formant=0){
  if(!this.ctx||!this.bus||!this.enabled)return;
  const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(from,at);if(to!==from)o.frequency.exponentialRampToValueAtTime(Math.max(25,to),at+duration);
  if(formant){const f=this.ctx.createBiquadFilter();f.type='bandpass';f.frequency.value=formant;f.Q.value=.85;o.connect(f);f.connect(g)}else{o.connect(g)}g.connect(this.bus);
  g.gain.setValueAtTime(.001,at);g.gain.exponentialRampToValueAtTime(volume,at+.014);g.gain.exponentialRampToValueAtTime(.001,at+Math.max(.03,duration));this.voices.add(o);o.onended=()=>{this.voices.delete(o);try{o.disconnect();g.disconnect()}catch{}};o.start(at);o.stop(at+duration+.015);
 }
 noise(at,duration,from,to,volume=.04,type='bandpass'){
  if(!this.ctx||!this.bus||!this.enabled)return;
  const length=Math.max(1,Math.floor(this.ctx.sampleRate*duration)),buffer=this.ctx.createBuffer(1,length,this.ctx.sampleRate),samples=buffer.getChannelData(0);let smooth=0;
  for(let i=0;i<length;i++){smooth=.23*(Math.random()*2-1)+.77*smooth;samples[i]=smooth||0}
  const source=this.ctx.createBufferSource(),filter=this.ctx.createBiquadFilter(),gain=this.ctx.createGain();source.buffer=buffer;filter.type=type;filter.Q.value=.6;filter.frequency.setValueAtTime(from,at);filter.frequency.exponentialRampToValueAtTime(to,at+duration);source.connect(filter);filter.connect(gain);gain.connect(this.bus);
  gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(volume,at+.025);gain.gain.exponentialRampToValueAtTime(.0001,at+duration);this.voices.add(source);source.onended=()=>{this.voices.delete(source);try{source.disconnect();filter.disconnect();gain.disconnect()}catch{}};source.start(at);source.stop(at+duration)
 }
 note(midi,at,duration,volume=.07,type='sine'){const hz=440*Math.pow(2,(midi-69)/12);this.oscillator(hz,hz,at,duration,volume,type)}
 start(){this.unlock();this.playMusic();}
 stop(){for(const o of this.voices){try{o.stop();}catch{}}this.voices.clear()}
 toggle(){this.enabled=!this.enabled;if(this.bus)this.bus.gain.value=this.enabled?.42:0;if(this.music)this.music.dataset.forestEnabled=this.enabled?'1':'0';if(!this.enabled){this.stop();this.pauseMusic()}else this.playMusic();return this.enabled}
 effect(kind){this.unlock();if(!this.ctx||!this.enabled)return;const now=this.ctx.currentTime;if(now-(this.lastEffect.get(kind)??-100)<({jump:.11,land:.13,falling:.5,'fall-impact':.45,hurt:.45,bounce:.16}[kind]||.055))return;this.lastEffect.set(kind,now);const t=now+.012;
  // Original short non-verbal chirps: small, soft exclamatory sounds rather than continuous music.
  if(kind==='jump'){this.oscillator(330,415,t,.075,.045,'triangle');return}
  if(kind==='land'){this.oscillator(170,83,t,.085,.09,'sine');return}
  if(kind==='bounce'){this.oscillator(320,610,t,.115,.085,'triangle',820);return}
  if(kind==='hurt'){this.oscillator(155,72,t,.11,.065,'sine');this.noise(t,.075,600,250,.035);return}
  if(kind==='falling'){this.noise(t,.24,1450,440,.085);return}
  if(kind==='fall-impact'){this.noise(t,.2,1050,320,.08);this.oscillator(230,115,t+.025,.075,.035,'sine');this.oscillator(150,85,t+.09,.105,.022,'sine');return}
  const notes={count:[76],go:[81,85],seed:[84,88,91,96],bloom:[72,76,81,84],win:[72,76,79,84],lost:[60,55,48]}[kind]??[];
  notes.forEach((n,i)=>this.note(n,t+i*.068,.10,.085,'triangle'));
 }
}
