// Christmas Live: search bar above the globe (Dec 18 2026). Run: node test/livefind.test.mjs
import assert from 'node:assert/strict';
import { liveFind, liveGifts, LIVE_FIND_HTML, LIVE_FIND_LABEL, LIVE_FIND_CSS } from '../src/livelink.js';
const page = '<html><head></head><body><header id="rlg-top"><h1>x</h1><p>intro</p></header><div class="rally-globe"></div></body></html>';
const out = liveFind(page);
assert.equal(LIVE_FIND_LABEL, 'Find Christmas events and Christmas experiences near you');
assert.equal(out.split('id="rlg-find"').length, 2); assert.equal(liveFind(out), out);
assert.ok(out.indexOf('</header>') < out.indexOf('id="rlg-find"') && out.indexOf('id="rlg-find"') < out.indexOf('class="rally-globe"'), 'between the intro and the globe');
assert.ok(out.includes('id="rtt-find-css"') && out.includes(LIVE_FIND_CSS) && out.indexOf(LIVE_FIND_CSS) < out.indexOf('</head>'));
assert.match(LIVE_FIND_HTML, /<form class="rlg-find-f" action="\/christmas-events-for-kids" method="get"><button type="submit" class="rtt-find__q" aria-haspopup="dialog" data-rtt-ss-open data-rtt-ss-q="" data-rtt-ss-how="live_top" aria-label="Find Christmas events and Christmas experiences near you">/);
assert.ok(!/<a\b/.test(LIVE_FIND_HTML), 'a button, not a link (see the note in livelink.js)');
assert.ok(LIVE_FIND_HTML.includes('role="search" aria-labelledby="rlg-find-l"'));
assert.ok(!/[\u2013\u2014!]|magic/i.test(LIVE_FIND_HTML), 'site voice');
assert.ok(LIVE_FIND_HTML.includes('<span class="rlg-find__t" aria-hidden="true">Search a city or event</span>') && !LIVE_FIND_HTML.includes('rtt-find__t'), "this page's own words: the search's typing effect ([data-rtt-ss-q=\"\"] .rtt-find__t) does not replace them");
assert.ok(LIVE_FIND_CSS.includes('@media (max-width:360px){') && LIVE_FIND_CSS.includes('.rlg-find-w .rlg-find__t{font-size:15px}'), 'fits a 320px screen');
const both = liveFind(liveGifts(page));   // the order the Worker runs them in
assert.ok(both.includes('id="rtt-live-ad1"') && both.indexOf('id="rlg-find"') < both.indexOf('id="rtt-live-ad1"') && both.indexOf('id="rlg-find"') < both.indexOf('id="rtt-live-gifts-js"'), 'search first, then the ad slot, then the globe');
assert.equal(liveFind('<html><head></head><body><p>no intro</p></body></html>').includes('rlg-find'), false);
console.log('ok   search bar above the globe\n\n1 passed');
