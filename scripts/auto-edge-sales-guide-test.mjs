import assert from 'node:assert/strict';
import {topics,getTopic,safeDemoTab,voiceRecording} from '../src/components/autoEdgeSalesGuide.mjs';
assert.equal(topics.length,8);
assert.equal(new Set(topics.map(t=>t.id)).size,8);
for(const t of topics){assert.equal(getTopic(t.id),t);if(t.tab)assert.equal(safeDemoTab(t.tab),t.tab);}
assert.equal(getTopic('unknown').id,'audit');
assert.equal(safeDemoTab('https://example.com'),'audit');
assert.equal(safeDemoTab(null),'audit');
assert.match(getTopic('partner').answer,/No sign-up fee or guaranteed earnings/);
assert.match(getTopic('voice').answer,/not enabled/);
assert.match(getTopic('inventory').answer,/not a credit decision/);
assert.match(voiceRecording,/^https:\/\/www\.aidocmaker\.com\/g0\/audio\?name=/);
console.log('23 sales guide assertions passed');
