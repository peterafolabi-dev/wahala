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
