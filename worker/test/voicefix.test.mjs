// Lines the Worker adds speak as Matt and Kelsey on reviewed guides (VOICE_PAGES). Run: node test/voicefix.test.mjs
import assert from "node:assert/strict";
import { voiceText, VOICE_PAGES } from "../src/index.js";
assert.ok(VOICE_PAGES.has("/alabama-events/best-christmas-activities"));
const h = '<p class="rtt-conf__k">What Rally found</p><p>Rally researches Alabama Christmas events every day. Get one email a week.</p><h2 id="rtt-rf-lh">More Christmas in Alabama from Rally</h2><button>Keep the Christmas magic going</button><span>5 pm–9 pm</span><span>10 am–2 pm</span><p>Magic Christmas in Lights at Bellingrath Gardens</p><a>Rally’s Christmas Eve Express</a>';
const o = voiceText(h);
assert.ok(o.includes(">What we found<"));
assert.ok(o.includes("We research Alabama Christmas events every day"));
assert.ok(o.includes(">More Christmas in Alabama from Matt and Kelsey<"));
assert.ok(o.includes("Keep Christmas going") && !/magic going/.test(o));
assert.ok(o.includes("5 to 9 pm") && o.includes("10 am to 2 pm") && !/[–—]/.test(o));
assert.ok(o.includes("Magic Christmas in Lights") && o.includes("Rally’s Christmas Eve Express"), "event names and product names stay");
console.log("ok voice fix\n1 passed");
