// Pages held out of search: one noindex robots meta, other pages untouched.
import assert from "node:assert/strict";
import { noindexPage, RTT_NOINDEX } from "../src/index.js";
const h = '<html><head><meta name="robots" content="max-image-preview:large"><title>x</title></head><body></body></html>';
const o = noindexPage(h);
assert.equal((o.match(/<meta name="robots"/g) || []).length, 1);
assert.ok(o.includes('<meta name="robots" content="noindex, follow">'));
assert.ok(RTT_NOINDEX.has("/christmas-events/union-square-holiday-market-new-york-ny"));
console.log("ok noindex meta\n1 passed");
