// The Harry Potter box on the Merry Christmas hub and language pages (src/hp-box.js)
import test from "node:test"; import assert from "node:assert/strict"; import { JSDOM } from "jsdom";
import { HP_HTML, HP_CSS, HP_JS, HP_END } from "../src/hp-box.js";
import { PASSPOP_HBO, PASSPOP_POST, PASSPOP_BTN, PASSPOP_PREMIERE, PASSPOP_VIDEO, PASSPOP_JS } from "../src/passpop.js";
const O = "https://www.youtube-nocookie.com", sleep = (n) => new Promise((r) => setTimeout(r, n));
async function run({ now = PASSPOP_PREMIERE - 3600e3 * 8, still = false } = {}) {
  let seen; const d0 = Date.now(), dom = new JSDOM("<html><head>" + HP_CSS + "</head><body><main>" + HP_HTML + HP_JS.replace("},2000)", "},5)") + "</main></body></html>", { url: "https://www.rallytakesthetrain.com/merry-christmas/spanish", runScripts: "dangerously", beforeParse(w) {
    w.Date.now = () => now + Date.now() - d0; w.__ev = []; w.gtag = (...a) => w.__ev.push(a); w.matchMedia = () => ({ matches: still });
    w.IntersectionObserver = class { constructor(f) { seen = (r) => f([{ isIntersecting: r > 0, intersectionRatio: r }]); } observe() {} }; } });
  const w = dom.window, R = w.document.getElementById("rtt-lv"); await sleep(60);
  const f = () => R && R.querySelector("iframe");
  return { w, R, f, see: (r) => seen(r), n: (k) => w.__ev.filter((e) => e[1] === k), tell: (m) => w.dispatchEvent(new w.MessageEvent("message", { origin: O, source: f().contentWindow, data: JSON.stringify(m) })) };
}
test("same words, links and trailer as the pop-up", () => {
  const d = new JSDOM(HP_HTML).window.document, a = d.querySelector(".hp-go");
  assert.equal(a.getAttribute("href"), PASSPOP_HBO); assert.ok(a.textContent.startsWith(PASSPOP_BTN)); assert.equal(a.rel, "sponsored noopener"); assert.ok(a.hasAttribute("data-ke-skip"));
  assert.match(d.querySelector(".hp-d").textContent, /Amazon Associate/); assert.equal(d.querySelector(".hp-h").getAttribute("href"), PASSPOP_POST); assert.equal(d.querySelector("h2").id, d.querySelector("section").getAttribute("aria-labelledby"));
  assert.doesNotMatch(d.body.textContent, /[!–—]|magical/i); assert.ok(HP_CSS.includes("html.rtt-adfree")); assert.ok(PASSPOP_JS.includes("W.__lvOn"));
});
test("the trailer waits until it is on screen, starts muted at the train, and pauses when scrolled away", async () => {
  const x = await run(); assert.equal(x.f(), null, "nothing loads before it is seen"); assert.ok(!x.w.__lvOn);
  x.see(0.6); assert.match(x.f().src, new RegExp(PASSPOP_VIDEO + "\\?autoplay=1.*start=17&mute=1")); assert.equal(x.w.__lvOn, 1, "the pop-up stays away"); assert.equal(x.n("hp_box_view").length, 1);
  const V = x.R.querySelector(".hp-v"); assert.ok(!V.classList.contains("on")); x.tell({ info: { playerState: 1 } }); assert.ok(V.classList.contains("on")); assert.equal(x.R.querySelector(".hp-s").hidden, false);
  const said = []; x.f().contentWindow.postMessage = (m) => said.push(JSON.parse(m).func); x.see(0); x.see(0.7); assert.deepEqual(said, ["pauseVideo", "playVideo"]);
  said.length = 0; x.R.querySelector(".hp-s").click(); assert.deepEqual(said, ["unMute", "seekTo", "playVideo"]);
  x.tell({ info: { playerState: 0 } }); assert.equal(x.f(), null); assert.ok(!V.classList.contains("on")); x.see(0); x.see(0.7); assert.equal(x.f(), null, "does not start over by itself");
  x.R.querySelector(".hp-p").click(); assert.doesNotMatch(x.f().src, /mute=1/); x.tell({ event: "onError", info: 150 }); assert.equal(x.f(), null);
  let to = ""; x.w.open = (u) => { to = u; }; x.R.querySelector(".hp-p").click(); assert.equal(to, "https://www.youtube.com/watch?v=" + PASSPOP_VIDEO + "&t=17s"); x.w.close();
});
test("countdown, then now streaming, then gone", async () => {
  let x = await run(); assert.match(x.R.querySelector(".hp-c b").textContent, /^0[78]$/); x.w.close();
  x = await run({ now: PASSPOP_PREMIERE + 6e4 }); assert.ok(x.R.querySelector(".hp-c").hidden); assert.match(x.R.querySelector("h2").textContent, /is now streaming$/); x.w.close();
  x = await run({ now: HP_END + 1 }); assert.equal(x.w.document.getElementById("rtt-lv"), null); x.w.close();
});
test("reduced motion: a picture until tapped; the button is counted", async () => {
  const x = await run({ still: true }); x.see(1); assert.equal(x.f(), null);
  const a = x.R.querySelector(".hp-go"); a.addEventListener("click", (e) => e.preventDefault()); a.click();
  for (const k of ["hp_box_click", "hbo_max_click", "affiliate_click"]) assert.equal(x.n(k).length, 1, k); assert.equal(x.n("hbo_max_click")[0][2].placement, "language_page_box"); x.w.close();
});
