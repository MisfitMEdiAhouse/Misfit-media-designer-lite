import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import AutoEdgeInquiry from '../components/AutoEdgeInquiry.jsx';
import AutoEdgeSalesGuide from '../components/AutoEdgeSalesGuide.jsx';
import {safeDemoTab} from '../components/autoEdgeSalesGuide.mjs';

export default function AutoEdge() {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const entry = params.get('entry');
  const referred = entry === 'dealer' && params.get('ref') === 'DEMO-PARTNER-001';
  const vehicle = entry === 'vehicle' && params.get('stock') === 'AE-101';
  const initialTab = entry === 'partner' ? 'partner' : entry === 'dealer' ? 'voice' : vehicle ? 'inventory' : 'audit';
  const [guideTab,setGuideTab]=useState(null);
  const activeTab=guideTab?.search===search?guideTab.tab:initialTab;
  const demoUrl = '/auto-edge-demo.html?tab=' + activeTab;
  const [showDemo, setShowDemo] = useState(true);
  const [demoVersion, setDemoVersion] = useState(0);
  const openGuideTab=(tab)=>{setGuideTab({search,tab:safeDemoTab(tab)});setShowDemo(true);setDemoVersion(v=>v+1);document.getElementById('auto-edge-viewer')?.scrollIntoView({behavior:'smooth',block:'start'});};
  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-white">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 pb-12 pt-24 sm:px-6">
        <div className="mb-5"><Link to="/" className="text-sm text-cyan-300 hover:underline">← Shopify Store Scanner</Link></div>
        <section className="rounded-3xl border border-purple-400/25 bg-gradient-to-br from-purple-950/40 to-black p-5 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-widest text-purple-300">Automotive · Misfit Mediahouse</p>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-6xl">MISFIT <span className="text-purple-300">AUTO EDGE</span></h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">Explore a dealership revenue OS: service-to-sales intelligence, vehicle matching, customer recovery, AI-assisted selling and independent software sales partners.</p>
          <p className="mt-4 text-sm text-amber-200">Interactive public sandbox V0.3 · fictional data only · no live calls, texts, financing decisions, payments or affiliate enrollment.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" onClick={() => {setShowDemo(true); document.getElementById('auto-edge-viewer')?.scrollIntoView({behavior:'smooth',block:'start'});}} className="rounded-xl bg-purple-300 px-5 py-3 font-semibold text-black">Test drive the demo</button>
            <a href={demoUrl} className="rounded-xl border border-purple-300/40 px-5 py-3 text-purple-200">Open full-screen demo</a>
          </div>
        </section>
        <AutoEdgeSalesGuide key={search} initialTopic={initialTab} onOpenDemo={openGuideTab}/>
        <section className="my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label="Demo capabilities">
          {[
            ['Service intelligence','Analyze sample repair orders and identify review candidates.'],
            ['Vehicle matching','Compare illustrative monthly costs and match fictional stock.'],
            ['Credit Comeback','Explore voluntary follow-up, reassessment and opt-out.'],
            ['Sales partners','Simulate QR referral, dealer pipeline and commission events.'],
            ['Misfit Voice','Explore a scripted sales conversation, not a live telephone agent.'],
            ['Governance','Demo consent and payment safeguards; protected engines remain private.']
          ].map(([name,note]) => <article key={name} className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-4"><h2 className="font-semibold text-purple-200">{name}</h2><p className="mt-2 text-sm leading-relaxed text-slate-400">{note}</p></article>)}
        </section>
        <section className="my-6 rounded-2xl border border-purple-400/25 bg-white/[0.03] p-4 sm:p-6" aria-label="Auto Edge QR entry points">
          <h2 className="text-2xl font-bold">Share Auto Edge</h2>
          <p className="mt-2 text-sm text-slate-300">Scan a real QR code or tap a link. Each opens its own demo entry point. No live lead tracking, account creation or commission entitlement.</p>
          {referred && <p className="mt-3 rounded-lg bg-purple-400/10 p-3 text-sm text-purple-200">Example referral recognized: DEMO-PARTNER-001. No referral has been credited or saved.</p>}
          {vehicle && <div className="mt-3 rounded-lg border border-white/10 p-4"><h3 className="font-bold">2022 Silverado LT · AE-101</h3><p className="text-sm text-slate-300">Fictional stock · illustrative price $31,995. Explore the inventory estimator below; no actual vehicle is offered for sale.</p></div>}
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[{"id":"dealer","label":"Dealership demo","url":"https://misfitmediahouse.com/auto-edge?entry=dealer"},{"id":"partner","label":"Become a Misfit sales partner","url":"https://misfitmediahouse.com/auto-edge?entry=partner"},{"id":"vehicle","label":"Sample vehicle · AE-101","url":"https://misfitmediahouse.com/auto-edge?entry=vehicle&stock=AE-101"},{"id":"ref","label":"Example rep referral","url":"https://misfitmediahouse.com/auto-edge?entry=dealer&ref=DEMO-PARTNER-001"}].map(({id,label,url})=>(
              <article key={id} className="min-w-0 rounded-xl border border-white/10 p-3">
                <img src={'/auto-edge-qr-'+id+'.svg'} alt={label+' QR code'} className="mx-auto w-full max-w-40 rounded-md bg-white" />
                <h3 className="mt-3 font-semibold">{label}</h3>
                <a href={url} className="mt-2 block text-sm text-purple-200 underline">Open entry</a>
                <a href={'/auto-edge-qr-'+id+'.svg'} download className="mt-2 block text-sm text-slate-300 underline">Save QR code</a>
              </article>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-3"><a href="#auto-edge-inquiry" className="rounded-xl bg-purple-300 px-4 py-3 font-semibold text-black">Request partner review or dealership pilot</a></div>
          <p className="mt-3 text-xs text-slate-400">Requests use the existing Misfit inquiry service. Partner approval, terms, unique rep identities and payouts require separate production onboarding.</p>
        </section>
        <AutoEdgeInquiry key={entry||"default"} initialKind={entry==="partner"?"partner":"dealer"} />
        <section id="auto-edge-viewer" className="scroll-mt-24 min-w-0 rounded-2xl border border-purple-400/25 bg-[#100e17] p-2 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-3 px-2 py-3">
            <div><h2 className="text-xl font-bold">Interactive demo viewer</h2><p className="text-xs text-slate-400">Local session only · synthetic or de-identified test records</p></div>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="rounded-lg border border-white/15 px-3 py-2 text-sm" onClick={()=>setShowDemo(v=>!v)}>{showDemo?'Hide demo':'Show demo'}</button>
              <button type="button" className="rounded-lg border border-white/15 px-3 py-2 text-sm" onClick={()=>{setDemoVersion(v=>v+1);setShowDemo(true);}}>Reset demo</button>
            </div>
          </div>
          {showDemo && <iframe key={activeTab + demoVersion} title="Misfit Auto Edge interactive dealership sandbox" src={demoUrl} sandbox="allow-scripts allow-downloads" referrerPolicy="no-referrer" className="block w-full rounded-xl border border-white/10" style={{height:'max(1100px, 85vh)'}} />}
        </section>
        <p className="mt-5 text-sm text-slate-400">Production dealership integrations, real affiliate onboarding, live voice, and the full private cognitive stack are not connected to this demonstration.</p>
      </main>
    </div>
  );
}
