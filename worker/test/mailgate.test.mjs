// The sitewide email pop-up on outside links is off (src/mailgate.js, Dec 30 2026). Run: node test/mailgate.test.mjs
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { mailGate, MAIL_GATE_ON } from "../src/mailgate.js";
import { siteDietOnly, siteDiet } from "../src/index.js";

// the opening of block 11 in rtt-site-v1.js: no template, no pop-up and no click listener
const GATE = `<script>(function(){var gate=document.getElementById('ke-gate');
if(!gate){var tpl=document.getElementById('ke-gate-tpl');if(!tpl)return;gate=tpl.content.firstElementChild.cloneNode(true);document.body.appendChild(gate);}
document.addEventListener('click',function(e){var a=e.target.closest('main a');if(a){e.preventDefault();gate.hidden=false;}},true);})();</script>`;
const PAGE = `<!doctype html><html lang="en"><head><title>x</title></head><body><main><a id="o" href="https://example.org/">Out</a></main><template id="ke-gate-tpl"><div id="ke-gate" hidden><input type="email"><template class="pg"><p>Page 1</p></template></div></template><p id="after">After</p>${GATE}</body></html>`;
const click = (html) => {
  const { window: w } = new JSDOM(html, { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/our-story" });
  const e = new w.MouseEvent("click", { bubbles: true, cancelable: true });
  // jsdom cannot open other sites; the last listener notes whether the pop-up took the click, then ends it
  let held = null; w.addEventListener("click", (x) => { held = x.defaultPrevented; x.preventDefault(); });
  w.document.getElementById("o").dispatchEvent(e);
  return { held, gate: !!w.document.getElementById("ke-gate"), after: !!w.document.getElementById("after") };
};

assert.equal(MAIL_GATE_ON, false, "the pop-up is off");
assert.deepEqual(click(PAGE), { held: true, gate: true, after: true }, "the page as Squarespace sends it opens the pop-up");
assert.deepEqual(click(mailGate(PAGE)), { held: false, gate: false, after: true }, "off: the link opens, no pop-up, the rest of the page kept");
assert.equal(mailGate(PAGE, true), PAGE, "on: nothing changes");
for (const p of ["/", "/our-story", "/train-museums", "/losing-a-parent", "/christmas-train-rides"]) {
  assert.ok(!siteDiet(PAGE, p).includes('id="ke-gate-tpl"'), "every page: " + p);
  assert.ok(!siteDietOnly(PAGE, p).includes('id="ke-gate-tpl"'), "pages the Worker builds: " + p);
  assert.ok(!siteDiet(PAGE, p).includes('data-ke-gate="off"'), "the train ticket gate's switch is not touched: " + p);
}
console.log("ok   the sitewide email pop-up on outside links is off; the train ticket gate is not touched");
