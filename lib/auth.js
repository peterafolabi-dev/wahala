import {createHmac,timingSafeEqual,createHash} from 'node:crypto';
const same=(a,b)=>timingSafeEqual(createHash('sha256').update(String(a)).digest(),createHash('sha256').update(String(b)).digest());
const key=()=>process.env.OWNER_PASSWORD||'';
const sign=(v,k=key())=>createHmac('sha256',k).update(v).digest('hex');
export const login=(p,k=key())=>Boolean(k.length>=10&&same(p,k));
export const token=(now=Date.now(),k=key())=>{const v=String(now+8*36e5);return `${v}.${sign(v,k)}`};
export const valid=(t,now=Date.now(),k=key())=>{const [v,s]=String(t||'').split('.');return Boolean(k.length>=10&&v&&s&&same(s,sign(v,k))&&+v>now)};
export const cookie=req=>/(?:^|;\s*)wh=([^;]+)/.exec(req.headers.cookie||'')?.[1];
/** Changes must come from our own page. */
export const ours=req=>{const o=req.headers.origin;try{return !o||new URL(o).host===req.headers.host}catch{return false}};
