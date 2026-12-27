import {move,report} from '../lib/order.js';
import * as store from '../lib/store.js';
import {login,token,valid,cookie,ours} from '../lib/auth.js';
export default async function handler(req,res){res.setHeader('Cache-Control','no-store');
 try{if(req.method!=='GET'&&!ours(req))return res.status(403).json({error:'Not from here.'});const b=req.body||{};
  if(req.method==='POST'&&b.password!==undefined){await new Promise(r=>setTimeout(r,600));if(!login(b.password))return res.status(401).json({error:'That is not the password.'});res.setHeader('Set-Cookie',`wh=${token()}; HttpOnly; Secure; SameSite=Strict; Path=/api/owner; Max-Age=28800`);return res.json({ok:true})}
  if(!valid(cookie(req)))return res.status(401).json({error:'Log in first.'});
  if(req.method==='POST'){const o=await store.load(b.id);if(!o)return res.status(404).json({error:'No such order.'});const n=move(o,b.step);await store.save(n);return res.json({order:n})}
  const orders=await store.all();res.json({orders,report:report(orders)})}catch(e){res.status(e.status||500).json({error:e.status?e.message:'Something broke. Try again.'})}}
