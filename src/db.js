import {createClient} from '@supabase/supabase-js'
const u=import.meta.env.VITE_SUPABASE_URL,k=import.meta.env.VITE_SUPABASE_ANON_KEY
export const db=u&&k?createClient(u,k):null
export const list=async(t,pub=true)=>{let q=db.from(t).select('*').order('sort').order('id');if(pub)q=q.eq('active',true);const{data,error}=await q;if(error)throw error;return data}
export const theme={'--primary':'#0f4c45','--accent':'#f2b705','--bg':'#eef0ee','--card':'#ffffff','--text':'#17201d','--muted':'#4d5955','--line':'#cbd2ce','--btn-text':'#ffffff','--h1':'3.5rem','--h3':'1.5rem','--desc':'1.05rem','--hw':'700','--cw':'600','--dw':'400','--hl':'1.05','--cl':'1.2','--dl':'1.6','--sec':'4rem','--head':'1rem','--gx':'1.25rem','--gy':'1.25rem','--cp':'1.25rem','--pad':'1.25rem','--radius':'6px','--lift':'-2px'}
export const apply=t=>Object.entries({...theme,...t}).forEach(([k,v])=>document.documentElement.style.setProperty(k,v))
