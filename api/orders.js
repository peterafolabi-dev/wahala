import {randomBytes} from 'node:crypto';
import {build,settle} from '../lib/order.js';
import * as store from '../lib/store.js';
import * as pay from '../lib/paystack.js';
import {ours} from '../lib/auth.js';
const AZ='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',newId=()=>'WH-'+[...randomBytes(10)].map(b=>AZ[b%32]).join('');
const seen=({id,name,area,cans,drinks,delivery,total,paid,step})=>({id,name:name.split(' ')[0],area,cans,drinks,delivery,total,paid,step});
/** POST makes an order. GET ?id= shows one, and checks with Paystack if it is still unpaid. */
export default async function handler(req,res){res.setHeader('Cache-Control','no-store');
 try{if(!store.ready())return res.status(503).json({error:'Ordering is closed right now.'});
  if(req.method==='POST'){if(!ours(req))return res.status(403).json({error:'Order from the website.'});
   const o=build(req.body,{id:newId(),now:Date.now()});if(!pay.on())o.paid=true,o.demo=true;await store.save(o,true);
   return res.status(201).json({order:seen(o),url:pay.on()?await pay.start(o,`https://${req.headers.host}/?order=${o.id}`):null})}
  if(req.method==='GET'){let o=await store.load(req.query.id);if(!o)return res.status(404).json({error:'We cannot find that order.'});
   if(!o.paid&&pay.on()){const p=await pay.verify(o.id).catch(()=>null);if(p?.status==='success'){o=settle(o,p);await store.save(o)}}return res.json({order:seen(o)})}
  res.status(405).json({error:'Not allowed.'})}catch(e){res.status(e.status||500).json({error:e.status?e.message:'Something broke on our side. Try again.'})}}
