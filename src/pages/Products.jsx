import { ArrowUpRight } from 'lucide-react';
import { useEffect } from 'react';
import Footer from '../components/Footer.jsx';
import Navbar from '../components/Navbar.jsx';
import MisfitVoiceGuide from '../components/MisfitVoiceGuide.jsx';
import MaturityBadge from '../components/MaturityBadge.jsx';

const products = [
  {name:'Auto Edge',status:'BETA',type:'Dealership software',price:'Free demo · pilot inquiry',copy:'Explore service-to-sales opportunities, sample vehicle matching and software sales partnerships.',href:'/auto-edge'},
  {name:'Misfit Trader',status:'BETA',type:'Market intelligence',price:'Free-first',copy:'Explore market information and paper trading. Real-money trading is not enabled here.',href:'/signal'},
  {name:'Misfit Gaming',status:'BETA',type:'Gaming services',price:'Free discovery',copy:'Explore customer-facing gaming and server services.',href:'/gaming'},
  {name:'Misfit Rig Radar',status:'LIVE',type:'Automotive utility',price:'Free tools',copy:'Explore vehicle calculators and configuration tools.',href:'/rig-radar'},
  {name:'Coffee & A Joint',status:'LIVE',type:'Merchandise',price:'Shop catalog',copy:'Explore the retail apparel and accessory catalog.',href:'https://www.coffeeandajoint.co/'},
  {
    name: 'Business Health Scanner', status: 'LIVE',
    type: 'Free diagnostic', price: 'Free',
    copy: 'Public-signal scan for storefront, conversion, site health, discoverability, trust, and AI readiness.', href: '/',
  },
  {
    name: 'Misfit QuoteLink', status: 'LIVE',
    type: 'Conversion tool', price: '$49 once',
    copy: 'A focused mobile quote, call, text, and QR lead page for local service businesses.', href: '/quotelink',
  },
  {
    name: 'Misfit AI V2', status: 'BETA',
    type: 'Flagship software', price: 'From $297/mo',
    copy: 'Lead intake, response, qualification, follow-up, revival, booking, and revenue operations. Pilot access is subject to onboarding and integration review.', href: '/misfit-ai-v2',
  },
  {
    name: 'Shopify Agentic Audit', status: 'LIVE',
    type: 'Store diagnostic', price: 'Free first pass',
    copy: 'A deeper Shopify-specific read of catalog, commerce, discovery, policy, and agent-readiness signals.', href: '/shopify-ai-audit',
  },
  {
    name: 'ChangePacket', status: 'LIVE',
    type: 'Machine product', price: '$9 / 2,000 calls',
    copy: 'Low-token change memory for public webpages and MCP tool surfaces, with an existing hosted API and MCP interface.', href: 'https://cibcxqrqiqvzpardbdrw.supabase.co/functions/v1/deltafeed',
  },
];

export default function Products() {
  useEffect(() => { document.title = 'Misfit Products | Business Scanner, QuoteLink + AI'; }, []);
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main className="pt-24">
        <section className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
          <div className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-300">Products + tools</div>
          <h1 className="mt-5 max-w-6xl font-display text-[clamp(3.3rem,10vw,7rem)] font-bold uppercase leading-[0.84] tracking-[-0.055em]">Use the tool. Buy the product. Hire the agency only when you need it.</h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-400">Customer-facing software and services. Demos are identified as such; production access and commercial terms are confirmed separately.</p>
        </section>
        <section className="mx-auto max-w-7xl px-5 pb-20">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <article key={product.name} className="flex min-h-[310px] flex-col rounded-3xl border border-white/10 bg-white/[0.025] p-7">
                <div className="flex items-start justify-between gap-3"><div className="font-mono text-[10px] uppercase tracking-[0.16em] text-amber-300">{product.type}</div><MaturityBadge status={product.status}/></div>
                <h2 className="mt-4 font-display text-3xl font-bold">{product.name}</h2>
                <div className="mt-3 font-mono text-xs uppercase tracking-[0.12em] text-cyan-300">{product.price}</div>
                <p className="mt-5 text-sm leading-7 text-slate-400">{product.copy}</p>
                <a href={product.href} target={product.href.startsWith('http') ? '_blank' : undefined} rel={product.href.startsWith('http') ? 'noreferrer' : undefined} className="mt-auto inline-flex items-center gap-2 pt-7 font-mono text-[11px] font-semibold uppercase tracking-[0.13em] text-cyan-300">Open <ArrowUpRight size={14} /></a>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <MisfitVoiceGuide />
    </div>
  );
}
