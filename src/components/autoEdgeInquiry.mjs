// Reuse the existing public inquiry service; never grant affiliate privileges here.
export const consentVersion = 'auto_edge_inquiry_email_v1';
export function buildAutoEdgeInquiry(form) {
  const name=String(form.name||'').trim();
  const business=String(form.business||'').trim();
  const email=String(form.email||'').trim();
  const message=String(form.message||'').trim();
  const kind=form.kind;
  if (!['partner','dealer'].includes(kind)) throw new Error('Select an inquiry type.');
  if (!name || name.length>120 || business.length>160 || (kind==='dealer'&&!business)) throw new Error('Enter your name and, for a dealership pilot, your business.');
  if (email.length>250 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Enter a valid email address.');
  if (message.length>1000) throw new Error('Keep your message under 1,000 characters.');
  if (form.consent!==true) throw new Error('Confirm permission to respond to this inquiry by email.');
  return {name,businessName:business||'Independent sales partner inquiry',websiteUrl:'',contact:email,companyWebsite:String(form.honeypot||'').slice(0,250),requestedService:kind==='partner'?'auto_edge_partner_review':'auto_edge_dealer_pilot',source:'auto_edge_public_inquiry',landingPage:'/auto-edge',message:'Contact permission: email response to this inquiry only. Consent version: '+consentVersion+'. No automated calls or SMS authorized. '+(message||'Request a review.')};
}
export function confirmedReceipt(httpOk,body) {
  return httpOk===true && body?.ok===true && typeof body.opportunity_id==='string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(body.opportunity_id);
}
