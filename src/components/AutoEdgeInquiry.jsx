import { useRef, useState } from 'react';
import { buildAutoEdgeInquiry, confirmedReceipt } from './autoEdgeInquiry.mjs';
const endpoint='https://cibcxqrqiqvzpardbdrw.supabase.co/functions/v1/lead-capture';
export default function AutoEdgeInquiry({initialKind='dealer'}) {
  const [form,setForm]=useState({kind:initialKind,name:'',business:'',email:'',message:'',honeypot:'',consent:false});
  const [status,setStatus]=useState({kind:'idle',text:''});
  const busy=useRef(false);
  const change=(key,value)=>setForm(old=>({...old,[key]:value}));
  async function submit(event){
    event.preventDefault();
    if(busy.current||status.kind==='sent'||status.kind==='uncertain')return;
    let payload;
    try{payload=buildAutoEdgeInquiry(form);}catch(e){setStatus({kind:'error',text:e.message});return;}
    if(payload.companyWebsite){setStatus({kind:'error',text:'Unable to submit this form.'});return;}
    busy.current=true;
    setStatus({kind:'sending',text:'Submitting inquiry…'});
    const controller=new AbortController();
    const timeout=window.setTimeout(()=>controller.abort(),15000);
    try{
      const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:controller.signal,credentials:'omit'});
      const data=await response.json().catch(()=>null);
      if(confirmedReceipt(response.ok,data)){
        setStatus({kind:'sent',text:'Inquiry received for review. This is not affiliate approval or a paid subscription.'});
        setForm(old=>({...old,name:'',business:'',email:'',message:'',consent:false}));
      }else if(response.status===400||response.status===429){
        setStatus({kind:'error',text:response.status===429?'Too many requests. Please try later.':'The service rejected the inquiry. Review your details.'});
      }else{
        setStatus({kind:'uncertain',text:'Receipt could not be verified. Do not resubmit immediately; contact Misfit to check your inquiry.'});
      }
    }catch{setStatus({kind:'uncertain',text:'Receipt could not be verified. Do not resubmit immediately; contact Misfit to check your inquiry.'});}
    finally{window.clearTimeout(timeout);busy.current=false;}
  }
  const fieldClass='mt-1 block w-full min-w-0 rounded-xl border border-white/15 bg-black p-3 text-white';
  return <section id="auto-edge-inquiry" className="my-6 scroll-mt-24 rounded-2xl border border-purple-400/25 bg-white/[0.03] p-4 sm:p-6">
    <h2 className="text-2xl font-bold">Start a real conversation with Misfit</h2>
    <p className="mt-2 text-sm text-slate-300">Request a dealership pilot or apply for sales partner review. No fee, payment, instant enrollment or commission guarantee.</p>
    <form onSubmit={submit} className="mt-4 max-w-2xl space-y-4">
      <fieldset disabled={['sending','sent','uncertain'].includes(status.kind)} className="space-y-4">
        <label className="block text-sm">I am interested in<select className={fieldClass} value={form.kind} onChange={e=>change('kind',e.target.value)}><option value="dealer">Dealership pilot</option><option value="partner">Misfit software sales partner</option></select></label>
        <label className="block text-sm">Your name<input className={fieldClass} required maxLength={120} autoComplete="name" value={form.name} onChange={e=>change('name',e.target.value)}/></label>
        <label className="block text-sm">Business {form.kind==='dealer'?'(required)':'(optional)'}<input className={fieldClass} required={form.kind==='dealer'} maxLength={160} autoComplete="organization" value={form.business} onChange={e=>change('business',e.target.value)}/></label>
        <label className="block text-sm">Email<input className={fieldClass} type="email" required maxLength={250} autoComplete="email" value={form.email} onChange={e=>change('email',e.target.value)}/></label>
        <label className="block text-sm">What would you like to discuss? (optional)<textarea className={fieldClass} rows={3} maxLength={1000} value={form.message} onChange={e=>change('message',e.target.value)}/></label>
        <p className="text-xs text-slate-400">Do not include customer records, credit information, payment details or other sensitive data. Your inquiry will be sent to Misfit's existing intake service for review.</p>
        <div hidden aria-hidden="true"><label>Leave blank<input tabIndex={-1} autoComplete="off" value={form.honeypot} onChange={e=>change('honeypot',e.target.value)}/></label></div>
        <label className="flex items-start gap-3 text-sm"><input type="checkbox" required checked={form.consent} onChange={e=>change('consent',e.target.checked)} className="mt-1"/><span>I agree that Misfit may respond to this inquiry by email. This does not authorize automated calls, texts or unrelated marketing.</span></label>
        <button type="submit" className="rounded-xl bg-purple-300 px-5 py-3 font-semibold text-black">{status.kind==='sending'?'Submitting…':'Submit for review'}</button>
      </fieldset>
      <p role="status" aria-live="polite" className="text-sm text-slate-200">{status.text}</p>
    </form>
  </section>;
}
