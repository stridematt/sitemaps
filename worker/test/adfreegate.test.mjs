// The ad-free pass gate (Dec 12 2026). A reader is a pass holder only when GET /ad-free answers 200, so the paywall
// page must never be a 200, whatever Squarespace sends. Run: node test/adfreegate.test.mjs
import assert from 'node:assert/strict';
import { afStatus, AF_PAYWALL_SIGNS } from '../src/adfree-gate.js';

const paywall = '<html><script>{"pricingPlans":[{"title":"Lifetime Christmas Event Pass","isActive":true,"isPaywall":true}]}</script>'
  + '<button onclick="UserAccountApi.joinPricingPlan(\'a\', \'b\')">Join</button></html>';
// the member page: the site's footer code (with the marker in its own source) and the member block, no Join button
const member = '<html><script>var MARK=\'RTT Ad-Free Season Pass member page\'</script><div id="rtt-af">RTT Ad-Free Season Pass member page</div></html>';

let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok  ', name); };
t('the paywall is a 401 even if the origin says 200', () => {
  assert.equal(afStatus(200, paywall), 401);
  assert.equal(afStatus(401, paywall), 401);
});
t('either paywall sign alone is enough', () => {
  for (const k of AF_PAYWALL_SIGNS) assert.equal(afStatus(200, '<html>' + k + '</html>'), 401, k);
});
t('the member page stays a 200', () => assert.equal(afStatus(200, member), 200));
t('other statuses pass through, and an empty body is left alone', () => {
  assert.equal(afStatus(302, ''), 302);
  assert.equal(afStatus(500, paywall), 500);
  assert.equal(afStatus(200, null), 200);
});
console.log('\n' + n + ' passed');
