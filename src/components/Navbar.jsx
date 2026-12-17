import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
const primaryItems = [['/','Scanner'],['/products','Products'],['/auto-edge','Auto Edge'],['/signal','Trader'],['/gaming','Gaming'],['/agency','Agency'],['/operator','Contact + Partners']];
export default function Navbar(){
 const [mobileOpen,setMobileOpen]=useState(false);
 const {pathname}=useLocation();
 const active=href=>href==='/'?pathname==='/'||pathname==='/scrub':href==='/gaming'?pathname.startsWith('/gaming')||pathname.startsWith('/gta'):pathname===href;
 return <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/85 backdrop-blur-xl">
 <nav className="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-4 py-2.5 sm:px-5">
 <Link to="/" onClick={()=>setMobileOpen(false)} className="inline-flex min-h-11 items-center font-display text-lg font-bold text-white">MISFIT<span className="text-cyan-400">.</span></Link>
 <div className="hidden items-center gap-4 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400 lg:flex">{primaryItems.map(([href,label])=><Link key={href} to={href} className={active(href)?'text-cyan-300':'transition hover:text-white'}>{label}</Link>)}</div>
 <Link to="/" className="hidden min-h-11 items-center rounded-full border border-cyan-300/40 px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-200 lg:inline-flex">Scan a site</Link>
 <button type="button" onClick={()=>setMobileOpen(v=>!v)} aria-label={mobileOpen?'Close navigation':'Open navigation'} aria-expanded={mobileOpen} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 text-slate-200 lg:hidden">{mobileOpen?<X size={23}/>:<Menu size={23}/>}</button>
 </nav>
 {mobileOpen&&<div className="max-h-[calc(100svh-64px)] overflow-y-auto border-t border-white/10 bg-black/95 px-4 py-4 lg:hidden"><div className="font-mono text-xs uppercase tracking-[0.14em] text-slate-300">{primaryItems.map(([href,label])=><Link key={href} to={href} onClick={()=>setMobileOpen(false)} className={'flex min-h-11 items-center rounded-xl px-3 py-3 '+(active(href)?'bg-cyan-300/10 text-cyan-300':'hover:bg-white/5')}>{label}</Link>)}</div></div>}
 </header>;
}
