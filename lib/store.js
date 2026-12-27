import {put,get,list} from '@vercel/blob';
/** Orders live in a private Vercel Blob store, one small file each. Without a store the site says ordering is closed. */
export const ready=()=>Boolean(process.env.BLOB_READ_WRITE_TOKEN);
const at=id=>`orders/${id}.json`,opt={access:'private',contentType:'application/json',addRandomSuffix:false};
export const save=(o,fresh=false)=>put(at(o.id),JSON.stringify(o),{...opt,allowOverwrite:!fresh});
export async function load(id){if(!/^WH-[A-Z0-9]{10}$/.test(id||''))return null;const r=await get(at(id),{access:'private',useCache:false}).catch(()=>null);return r?.stream?new Response(r.stream).json():null}
export async function all(){const {blobs}=await list({prefix:'orders/',limit:200});const o=await Promise.all(blobs.map(b=>load(b.pathname.slice(7,-5))));return o.filter(Boolean).sort((a,b)=>b.at-a.at)}
