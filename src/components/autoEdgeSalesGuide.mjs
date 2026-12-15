// Public, deterministic guide; no model, credit, call or payment authority.
export const voiceRecording='https://www.aidocmaker.com/g0/audio?name=fa735264981b444394c8afb2ef576174';
export const topics=Object.freeze([
{id:'audit',label:'Find service-to-sales opportunities',answer:'Run the sample repair-order audit to identify vehicles with high recorded customer-paid service costs. These are review candidates, not qualified buyers. Actual forecasts need verified records and customer permission.',tab:'audit'},
{id:'service',label:'Compare the cost of keeping or replacing a vehicle',answer:'Compare current and replacement monthly cash outlay using editable assumptions. Past repairs do not guarantee future costs; include loan payoff, trade equity, taxes, fees and insurance before discussing an offer.',tab:'service'},
{id:'inventory',label:'Match a newer vehicle',answer:'Explore fictional stock using vehicle preferences and payment assumptions. A payment match is not a credit decision, real inventory confirmation or financing offer.',tab:'inventory'},
{id:'recovery',label:'Recover customers who are not ready to buy',answer:'Explore voluntary follow-up at 30, 60, 90 or 180 days. Customers may withdraw permission; only an authorized lender makes financing decisions. No automatic credit pulls.',tab:'recovery'},
{id:'partner',label:'Become a Misfit software sales partner',answer:'Try the partner QR and commission simulation. Real partner approval, referral attribution and commission terms are separate. No sign-up fee or guaranteed earnings; submit an inquiry for review.',tab:'partner'},
{id:'voice',label:'How does the AI sales agent work?',answer:'The demo shows scripted inbound and permission-gated outbound scenarios. Live calling, messaging and full protected cognitive integration are not enabled in Auto Edge yet.',tab:'voice'},
{id:'pricing',label:'What does Auto Edge cost?',answer:'A pilot and pricing review are available by inquiry. Final pricing, integrations and usage costs are not yet approved for automatic checkout. The public demo is free.',tab:null},
{id:'security',label:'Will this replace our dealership software?',answer:'The planned approach is to integrate with authorized dealership systems rather than force replacement. Production integrations and security verification are required before importing real customer records.',tab:null}
]);
export function getTopic(id){return topics.find(t=>t.id===id)||topics[0];}
export function safeDemoTab(id){return ['audit','service','inventory','recovery','partner','voice'].includes(id)?id:'audit';}
