import {WebGLRenderer} from 'three';
/** One 3D engine for the whole page. Each scene paints with it, then keeps its own copy of the picture.
 *  So a phone holds one set of graphics memory, and if it ever drops the engine the last picture stays on screen. */
export let flat=false;export const small=innerWidth<800;
let real,W=0,H=0,losses=0,wait=0;
function giveUp(){flat=true;document.documentElement.classList.add('flat');dispatchEvent(new Event('noengine'))}
function engine(){if(real||flat)return;const c=document.createElement('canvas');try{real=new WebGLRenderer({canvas:c,alpha:true,antialias:true,powerPreference:'high-performance'})}catch{return giveUp()}real.setPixelRatio(1);real.setScissorTest(true);
 c.addEventListener('webglcontextlost',e=>{e.preventDefault();losses++;clearTimeout(wait);if(losses>2)giveUp();else wait=setTimeout(()=>{if(real.getContext().isContextLost())giveUp()},9000)});c.addEventListener('webglcontextrestored',()=>{clearTimeout(wait);W=H=0;dispatchEvent(new Event('engineback'))})}
const off=()=>new Proxy({info:{render:{}}},{get:(o,k)=>k in o?o[k]:()=>1,set:(o,k,v)=>(o[k]=v,true)});
export function stage(cv){engine();if(flat)return off();const g=cv.getContext('2d');let pr=1,cw=1,ch=1,w=1,h=1,q=1,last=0,slow=0,n=0;
 const fit=()=>{w=Math.max(1,Math.round(cw*pr*q));h=Math.max(1,Math.round(ch*pr*q));if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}};
 return{toneMapping:0,toneMappingExposure:1,real,get info(){return real.info},get quality(){return q},initTexture:t=>real.initTexture(t),compile(s,c){real.toneMapping=this.toneMapping;return real.compile(s,c)},getPixelRatio:()=>pr,setPixelRatio(v){pr=v;fit()},setSize(a,b){cw=a;ch=b;fit()},
  /* give back memory after a big one-off picture */
  trim(){W=H=0},
  render(s,c){if(flat||real.getContext().isContextLost())return;
   const t=performance.now(),d=t-last;last=t;if(!window.__film&&d<400){slow=slow*.94+d*.06;if(++n>50&&slow>30&&q>.5){q=Math.max(.5,q*.82);n=0;slow=16;fit()}}
   if(w>W||h>H){W=Math.max(W,w);H=Math.max(H,h);real.setSize(W,H,false)}real.toneMapping=this.toneMapping;real.toneMappingExposure=this.toneMappingExposure;real.setViewport(0,0,w,h);real.setScissor(0,0,w,h);real.render(s,c);if(real.getContext().isContextLost())return;g.clearRect(0,0,w,h);g.drawImage(real.domElement,0,H-h,w,h,0,0,w,h)},
  lose:()=>real.forceContextLoss(),restore:()=>real.forceContextRestore()}}
