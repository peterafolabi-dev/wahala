/** Every sound is made here with maths. No audio files. */
let ac,on=true,noise;try{on=localStorage.wh_sound!=='off'}catch{}
export const isOn=()=>on;
export function wake(){if(!on)return;ac||=new AudioContext();ac.resume?.();if(!noise){noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);noise.getChannelData(0).forEach((_,i,d)=>d[i]=Math.random()*2-1)}}
export function toggle(){on=!on;try{localStorage.wh_sound=on?'on':'off'}catch{}if(on)wake();else ac?.suspend();return on}
function hiss(f,len,vol,{type='bandpass',q=1,to=f,at=0}={}){if(!on||!ac||!noise)return;const t=ac.currentTime+at,s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+len);s.connect(b).connect(g).connect(ac.destination);s.start(t,Math.random());s.stop(t+len)}
function tone(f,len,vol,{to=f,type='sine',at=0}={}){if(!on||!ac)return;const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len)}
let lastR=0;export const rattle=h=>{const n=performance.now();if(n-lastR<95)return;lastR=n;hiss(900+h*1800,.07,.12+h*.12,{q:2});tone(190+h*160,.05,.08,{type:'triangle'})};
export const pop=()=>{tone(260,.16,.5,{to:60});hiss(1200,.12,.6,{type:'highpass'});hiss(6500,2.1,.22,{to:2600,at:.07});for(let i=0;i<14;i++)tone(700+Math.random()*1500,.04,.035,{at:.3+Math.random()*1.4})};
export const clink=()=>{tone(2100,.22,.12);tone(3170,.16,.08);tone(150,.08,.2,{to:80})};
export const door=()=>{tone(75,.22,.5,{to:42});hiss(500,.5,.2,{to:180});tone(110,1.6,.05,{type:'sawtooth',to:104,at:.2})};
export const yes=()=>[523,659,784,1047].forEach((f,i)=>tone(f,.2,.13,{at:i*.09,type:'triangle'}));
export const horn=()=>{for(const at of[0,.17]){tone(392,.13,.14,{type:'square',at});tone(494,.13,.12,{type:'square',at})}};
export const crash=()=>{tone(130,.3,.5,{to:40,type:'triangle'});hiss(900,.35,.5,{to:200,type:'lowpass'});hiss(3800,.18,.2,{at:.04})};
export const pick=n=>tone([523,587,659,784,880,1047][n%6],.16,.14,{type:'triangle'});
let eng;export function engine(v){if(!on||!ac)return eng&&(eng.g.gain.value=0);if(!eng){const o=ac.createOscillator(),p=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';p.type='square';f.type='lowpass';f.frequency.value=260;g.gain.value=0;o.connect(f);p.connect(f);f.connect(g).connect(ac.destination);o.start();p.start();eng={o,p,g}}const t=ac.currentTime;eng.g.gain.setTargetAtTime(v?.07:0,t,.1);eng.o.frequency.setTargetAtTime(38+v*42,t,.1);eng.p.frequency.setTargetAtTime(19+v*21,t,.1)}
/** The jingle: kick, shaker, log drum. Written as numbers, played by the browser. */
let bus=[];export function hush(){bus.forEach(o=>{try{o.stop()}catch{}});bus=[]}
export function beat(len){hush();if(!on||!ac||!noise)return;const b=60/112/4,t0=ac.currentTime+.05,note=(f,t,d,v,to=f,ty='sine')=>{const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d);bus.push(o)},sh=(t,v)=>{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;f.type='highpass';f.frequency.value=7000;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+.05);s.connect(f).connect(g).connect(ac.destination);s.start(t,Math.random());s.stop(t+.06);bus.push(s)};
 const logs=[65.4,0,0,65.4,0,0,98,0,0,87.3,0,65.4,0,0,58.3,0],keys=[0,0,523,0,0,622,0,0,784,0,0,698,0,622,0,0];for(let i=0;i*b<len;i++){const t=t0+i*b,k=i%16;if(k%4==0)note(150,t,.16,.34,45);sh(t,k%4==2?.09:.035);if(k==4||k==12)sh(t,.2);if(logs[k])note(logs[k]*2,t,.24,.26,logs[k]);if(keys[k]&&i>31)note(keys[k],t,.16,.05,keys[k],'triangle')}}

export const use=c=>{ac=c;noise=null;eng=null;on=true;noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);noise.getChannelData(0).forEach((_,i,d)=>d[i]=Math.random()*2-1)};
