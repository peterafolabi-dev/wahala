/** The rules of an order. The browser and the server both use this file, but only the server's answer counts. */
export const FLAVOURS=['agbalumo','zobo','rodo'],PRICE=1200,BOX=6,MAX_BOXES=8;
export const AREAS={Yaba:1000,Surulere:1000,Ikeja:1500,'Victoria Island':2000,Lekki:2000,Ajah:2500};
export const STEPS=['new','packed','on the road','delivered'];
const fail=m=>{throw Object.assign(new Error(m),{status:400})};
const clean=(v,n)=>String(v??'').replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,n);
export function count(cans){if(!Array.isArray(cans)||!cans.length)fail('The box is empty.');if(cans.length%BOX||cans.length>BOX*MAX_BOXES)fail(`Fill the box. It holds ${BOX} cans.`);const n=Object.fromEntries(FLAVOURS.map(f=>[f,0]));for(const c of cans){if(!FLAVOURS.includes(c))fail('We do not make that flavour.');n[c]++}return n}
export function total(cans,area){count(cans);if(!Object.hasOwn(AREAS,area))fail('Choose an area we deliver to.');const drinks=cans.length*PRICE,delivery=AREAS[area];return{drinks,delivery,total:drinks+delivery}}
export function phone(v){const d=clean(v,24).replace(/[\s()-]/g,'').replace(/^(\+?234|0)/,'');if(!/^[789][01]\d{8}$/.test(d))fail('Check the phone number. It should look like 0803 123 4567.');return '+234'+d}
/** Builds a clean order. Any price the browser sends is ignored. */
export function build(input,{id,now}){const name=clean(input?.name,60),address=clean(input?.address,160);const money=total(input?.cans,input?.area);if(name.length<2)fail('Tell us your name.');if(address.length<6)fail('Tell us where to bring it.');return{id,at:now,name,phone:phone(input.phone),area:input.area,address,cans:count(input.cans),...money,paid:false,step:'new'}}
/** An order moves one step at a time, never backwards, and never before it is paid. */
export function move(o,to){const a=STEPS.indexOf(o.step),b=STEPS.indexOf(to);if(!o.paid)fail('This order is not paid yet.');if(b!==a+1)fail('Orders move one step at a time.');return{...o,step:to}}
/** Marks an order paid only when the money, the currency and the reference all match. Safe to call twice. */
export function settle(o,p){if(o.paid)return o;if(p?.status!=='success'||p.currency!=='NGN'||p.amount!==o.total*100||p.reference!==o.id)fail('That payment does not match this order.');return{...o,paid:true}}
export function report(orders){const paid=orders.filter(o=>o.paid),cans=Object.fromEntries(FLAVOURS.map(f=>[f,paid.reduce((n,o)=>n+o.cans[f],0)]));return{orders:paid.length,money:paid.reduce((n,o)=>n+o.total,0),waiting:paid.filter(o=>o.step!=='delivered').length,cans}}
