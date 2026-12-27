import {WebGLRenderer} from 'three';
/** Some phones and browsers cannot draw in 3D. They get flat cans, and everything else still works. */
export let flat=false;const off=()=>{flat=true;document.documentElement.classList.add('flat');return new Proxy({info:{render:{}}},{get:(o,k)=>k in o?o[k]:()=>1,set:(o,k,v)=>(o[k]=v,true)})};
export function renderer(o){if(flat)return off();try{return new WebGLRenderer(o)}catch{return off()}}
