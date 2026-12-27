/** Paystack in test mode. Live keys are refused on purpose: this is a concept brand. */
const key=()=>process.env.PAYSTACK_SECRET_KEY||'';
export const on=()=>key().startsWith('sk_test_');
const call=async(path,body)=>{const r=await fetch('https://api.paystack.co'+path,{method:body?'POST':'GET',headers:{Authorization:`Bearer ${key()}`,'Content-Type':'application/json'},body:body&&JSON.stringify(body)});const d=await r.json();if(!r.ok||!d.status)throw Object.assign(new Error('The payment page did not open. Try again.'),{status:502});return d.data};
export const start=(o,back)=>call('/transaction/initialize',{email:`${o.id.toLowerCase()}@example.com`,amount:o.total*100,currency:'NGN',reference:o.id,callback_url:back}).then(d=>d.authorization_url);
export const verify=id=>call('/transaction/verify/'+encodeURIComponent(id));
