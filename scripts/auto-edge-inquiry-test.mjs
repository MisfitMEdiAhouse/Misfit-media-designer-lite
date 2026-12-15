
import assert from 'node:assert/strict';
import {buildAutoEdgeInquiry,confirmedReceipt} from '../src/components/autoEdgeInquiry.mjs';
const base={kind:'dealer',name:'Demo Person',business:'Demo Motors',email:'demo@example.com',message:'Pilot inquiry',consent:true};
const p=buildAutoEdgeInquiry(base);
assert.equal(p.requestedService,'auto_edge_dealer_pilot');
assert.equal(buildAutoEdgeInquiry({...base,kind:'partner',business:''}).requestedService,'auto_edge_partner_review');
assert.throws(()=>buildAutoEdgeInquiry({...base,consent:false}));
assert.throws(()=>buildAutoEdgeInquiry({...base,kind:'other'}));
assert.throws(()=>buildAutoEdgeInquiry({...base,email:'not email'}));
assert.throws(()=>buildAutoEdgeInquiry({...base,business:''}));
assert.throws(()=>buildAutoEdgeInquiry({...base,message:'x'.repeat(1001)}));
assert.equal(p.landingPage,'/auto-edge');
assert.match(p.message,/email response to this inquiry only/);
assert.equal(confirmedReceipt(true,{ok:true}),false);
assert.equal(confirmedReceipt(false,{ok:true,opportunity_id:'11111111-1111-1111-1111-111111111111'}),false);
assert.equal(confirmedReceipt(true,{ok:true,opportunity_id:'11111111-1111-1111-1111-111111111111'}),true);
assert.equal(confirmedReceipt(true,{ok:true,opportunity_id:'bad'}),false);
console.log('13 Auto Edge inquiry assertions passed');
