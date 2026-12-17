import {useEffect,useState} from 'react'; import {Routes,Route,Link,useParams} from 'react-router-dom'
import {db,list,apply} from './db'; import Admin from './Admin'
export default function App(){
 if(!db)return <main className="wrap sec"><h1>Kurulum gerekli</h1><p>.env dosyasına VITE_SUPABASE_URL ve VITE_SUPABASE_ANON_KEY değerlerini girip uygulamayı yeniden başlatın.</p></main>
 return <Routes><Route path="/admin" element={<Admin/>}/><Route path="*" element={<Site/>}/></Routes>}
const Btn=({to,children,v})=>{if(!children)return null;const c='btn '+(v||'');return /^(https?:|tel:|mailto:)/.test(to)?<a className={c} href={to}>{children}</a>:<Link className={c} to={to||'/'}>{children}</Link>}
function Site(){
 const [d,set]=useState(),[err,setErr]=useState(),[open,setOpen]=useState(false)
 useEffect(()=>{(async()=>{const t=['home_sections','menus','pages','services','products','posts'];const r=await Promise.all(t.map(x=>list(x)));const s=await db.from('site_settings').select('data').maybeSingle();const cfg=s.data?.data||{};apply(cfg.theme);document.body.dataset.btn=cfg.button||'solid';document.title=cfg.name||'Oto Servis';set({...Object.fromEntries(t.map((x,i)=>[x,r[i]])),cfg})})().catch(e=>setErr(e.message))},[])
 if(err)return <p className="wrap sec">İçerik yüklenemedi: {err}</p>; if(!d)return <p className="wrap sec">Yükleniyor…</p>
 const nav=l=>d.menus.filter(m=>m.location===l).map(m=><Btn key={m.id} to={m.url} v="link">{m.label}</Btn>)
 return <><header><div className="wrap bar"><Link to="/" className="logo">{d.cfg.logo?<img src={d.cfg.logo} alt={d.cfg.name}/>:d.cfg.name}</Link><button className="menu" aria-expanded={open} onClick={()=>setOpen(!open)}>Menü</button><nav className={open?'open':''} onClick={()=>setOpen(false)}>{nav('header')}</nav></div></header>
 <Routes><Route path="/" element={<main>{d.home_sections.map(s=><Section key={s.id} s={s} d={d}/>)}</main>}/><Route path="/randevu" element={<main className="wrap sec"><Form/></main>}/><Route path="/sayfa/:slug" element={<Page rows={d.pages}/>}/><Route path="/blog/:id" element={<Page rows={d.posts}/>}/></Routes>
 <footer><div className="wrap bar"><p>{d.cfg.name}<br/>{d.cfg.address}<br/>{d.cfg.phone}</p><nav className="foot">{nav('footer')}</nav></div></footer></>}
function Page({rows}){const p=useParams(),r=rows.find(x=>p.slug?x.slug===p.slug:String(x.id)===p.id)
 useEffect(()=>{if(!r)return;let m=document.querySelector('meta[name=description]');if(!m){m=document.head.appendChild(document.createElement('meta'));m.name='description'}m.content=r.seo||r.summary||''},[r])
 return <article className="wrap sec text">{r?<><h1>{r.title}</h1>{r.category&&<p>{r.category}, {r.read_time}, {r.date}</p>}{r.image&&<img src={r.image} alt=""/>}<p>{r.content}</p></>:<h1>Sayfa bulunamadı</h1>}</article>}
function Section({s,d}){
 const [i,setI]=useState(0),items=s.items||[]
 if(s.type==='hero'){const h=items[i%items.length];return h?<section className="hero" style={h.image?{backgroundImage:`linear-gradient(#000a,#000a),url("${h.image}")`}:{}}><div className="wrap"><h1>{h.title}</h1><p>{h.text}</p><Btn to={h.url} v={s.btn_style}>{h.btn}</Btn>{items.length>1&&<div className="dots">{items.map((_,n)=><button key={n} aria-label={`Slayt ${n+1}`} aria-current={n===i%items.length} onClick={()=>setI(n)}/>)}</div>}</div></section>:null}
 const rows=['services','products','posts'].includes(s.type)?d[s.type]:items
 return <section className={'sec '+s.type}><div className="wrap"><h2>{s.title}</h2><p className="lead">{s.subtitle}</p>
 {(s.body||s.image)&&<div className="split"><p className="text">{s.body}</p>{s.image&&<img src={s.image} alt=""/>}</div>}
 {s.type!=='cta'&&rows.length>0&&<div className="grid">{rows.map((r,n)=><div className="card" key={r.id||n}>{r.image&&<img src={r.image} alt={r.title} loading="lazy"/>}{r.icon&&<span className="icon">{r.icon}</span>}{(r.badge||r.category)&&<small>{[r.category,r.badge].filter(Boolean).join(', ')}</small>}<h3>{r.title}</h3><p>{r.text||r.description||r.summary}</p>{r.features&&<ul>{r.features.split('\n').map(f=><li key={f}>{f}</li>)}</ul>}{(r.price||r.duration)&&<b>{[r.price,r.duration].filter(Boolean).join(' / ')}</b>}{s.type==='posts'?<><small>{r.read_time}, {r.date}</small><Btn to={'/blog/'+r.id}>Yazıyı oku</Btn></>:<Btn to={r.btn_url||r.url}>{r.btn_text||r.btn}</Btn>}</div>)}</div>}
 <Btn to={s.cta_url} v={s.btn_style}>{s.cta_text}</Btn></div></section>}
function Form(){const [msg,set]=useState(''),[busy,setBusy]=useState(false)
 const send=async e=>{e.preventDefault();const f=e.target;setBusy(true);const{error}=await db.from('appointments').insert(Object.fromEntries(new FormData(f)));setBusy(false);set(error?'Gönderilemedi, tekrar deneyin.':'Talebiniz alındı. Sizi arayacağız.');if(!error)f.reset()}
 return <form onSubmit={send} className="form"><h1>Randevu al</h1><label>Ad soyad<input name="name" required maxLength="99"/></label><label>Telefon<input name="phone" type="tel" required maxLength="29"/></label><label>Plaka<input name="plate" maxLength="19"/></label><label>Aracınızdaki sorun veya istediğiniz işlem<textarea name="message" maxLength="999"/></label><button className="btn" disabled={busy}>Talebi gönder</button><p role="status">{msg}</p></form>}
