// The Christmas gift pop-up (src/giftpop/, docs/gift-popup.md). Run: node test/giftpop.test.mjs
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { GIFTPOP_JS, GIFTPOP_JS_PATH, GIFTPOP_JS_PREFIX, GIFTPOP_LOADER, GIFTPOP_ON, giftpopInject, giftpopAsset } from "../src/giftpop/index.js";
import { giftpopMin } from "../scripts/build_giftpop.mjs";
import { siteDiet, SITE_DIET } from "../src/index.js";

const TAG = "tag=rallytakesthe-20";
// the script
{
  assert.equal(GIFTPOP_JS, giftpopMin(), "giftpop-assets.js matches giftpop.js (run node scripts/build_giftpop.mjs after editing it)");
  new Function(GIFTPOP_JS);
  assert.ok(GIFTPOP_JS.length < 16000, "stays small: " + GIFTPOP_JS.length);
  assert.ok(!/[–—]|magical|magic|unforgettable/i.test(GIFTPOP_JS), "voice: no dashes, never magical");
  assert.ok(!/\p{Extended_Pictographic}/u.test(GIFTPOP_JS), "no emoji");
  assert.ok(!/fbq|ttq|hooks\.zapier/.test(GIFTPOP_JS), "no ad pixels, no lead hook");
  console.log("ok giftpop asset", GIFTPOP_JS.length, "characters");
}
// on every page, once
{
  assert.ok(GIFTPOP_ON, "on");
  assert.ok(/^\/rtt\/giftpop\.[a-z0-9]+\.js$/.test(GIFTPOP_JS_PATH) && GIFTPOP_JS_PATH.startsWith(GIFTPOP_JS_PREFIX));
  assert.ok(/\bdefer\b/.test(GIFTPOP_LOADER) && GIFTPOP_LOADER.includes("data-rtt-inline"), "deferred, and it stays in the page");
  for (const [sig] of SITE_DIET) assert.ok(!GIFTPOP_LOADER.includes(sig), "no diet signature: " + sig);
  const page = "<html><head><title>x</title></head><body><p>x</p></body></html>";
  const a = giftpopInject(page, "/our-story");
  assert.ok(a.includes(GIFTPOP_LOADER) && a.indexOf(GIFTPOP_LOADER) < a.indexOf("</head>"));
  assert.equal(giftpopInject(a, "/our-story"), a, "once");
  for (const p of ["/cart", "/checkout", "/account/login", "/shop/p/x", "/ad-free", "/config/pages"]) assert.equal(giftpopInject(page, p), page, "not on " + p);
  assert.ok(siteDiet(page, "/christmas-events/denver-co").includes('id="rtt-giftpop0"'), "every page gets it through siteDiet");
  const r = giftpopAsset(GIFTPOP_JS_PATH, "GET");
  assert.equal(await r.text(), GIFTPOP_JS);
  assert.match(r.headers.get("cache-control"), /immutable/);
  assert.match(giftpopAsset("/rtt/giftpop.old.js", "GET").headers.get("cache-control"), /max-age=600/);
  console.log("ok giftpop injection and route");
}

// a visitor
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
function browser(path, opt = {}) {
  const events = [];
  const dom = new JSDOM(opt.html || '<html lang="en-US"><head></head><body><div id="page"><a id="lnk" href="#">x</a></div></body></html>', {
    url: "https://www.rallytakesthetrain.com" + path, runScripts: "outside-only", pretendToBeVisual: true,
    beforeParse(w) {
      w.matchMedia = (q) => ({ matches: !!opt.mobile && /max-width:719px/.test(q), addListener() {}, removeListener() {} });
      w.gtag = (...a) => events.push(a);
      const st = w.setTimeout.bind(w);
      w.setTimeout = (fn, ms) => st(fn, ms >= 9000 ? 20 : ms);   // the 10 seconds, fast
      for (const [k, v] of Object.entries(opt.ls || {})) w.localStorage.setItem(k, v);
      for (const [k, v] of Object.entries(opt.ss || {})) w.sessionStorage.setItem(k, v);
      if (opt.before) opt.before(w);
    }
  });
  let delay = null;
  const real = dom.window.setTimeout;
  dom.window.setTimeout = (fn, ms) => { if (ms >= 9000) delay = ms; return real(fn, ms); };
  dom.window.eval(GIFTPOP_JS);
  return { w: dom.window, d: dom.window.document, events, delay: () => delay };
}
{
  const b = browser("/christmas-events/san-diego-ca", { mobile: true });
  await wait(8);
  assert.equal(b.delay(), 10000, "it waits 10 seconds");
  assert.ok(!b.d.getElementById("rgp"), "nothing before then");
  await wait(120);
  const root = b.d.getElementById("rgp"), card = root.querySelector('[role="dialog"]');
  assert.ok(root.classList.contains("on") && card.getAttribute("aria-modal") === "true", "the card is open");
  assert.match(root.querySelector(".rgp-h").textContent, /^Order Rally Takes the Train today, get it before Christmas$/);
  assert.match(root.querySelector(".rgp-u").textContent, /^\d+ days until Christmas\s*Order today, get it before Christmas$/, "the urgency bar");
  assert.equal(root.querySelectorAll(".rgp-who li").length, 6, "who it is for");
  assert.match(root.querySelector(".rgp-rv").textContent, /perfect read-aloud for the dog-loving child.*Kathryn Bettendorf, Reedsy Discovery/, "the Reedsy review");
  assert.equal(root.querySelector(".rgp-st").getAttribute("aria-label"), "5 out of 5 stars");
  assert.ok(root.querySelector('.rgp-go[data-rgp-go="paperback"]'), "the paperback is the red button");
  const links = [...root.querySelectorAll("a[href]")];
  assert.equal(links.length, 3, "three ways to give it");
  for (const a of links) {
    assert.ok(a.href.startsWith("https://www.amazon.com/") && a.href.includes(TAG), "Amazon, with our tag: " + a.href);
    assert.equal(a.target, "_blank"); assert.match(a.rel, /sponsored/); assert.match(a.rel, /noopener/);
  }
  assert.ok(links[0].href.startsWith("https://www.amazon.com/dp/B0BLJG8VKL?"), "the paperback first");
  assert.ok(links[1].href.startsWith("https://www.amazon.com/dp/B0HN8Z34LP?") && /Kindle/.test(links[1].textContent) && /free/i.test(links[1].textContent), "Kindle, see inside for free");
  assert.ok(links[2].href.startsWith("https://www.amazon.com/gp/kindle/ku/gift_landing?") && /Kindle Unlimited/.test(links[2].textContent), "gift Kindle Unlimited");
  assert.match(root.textContent, /As an Amazon Associate we earn from qualifying purchases\./, "Amazon's line");
  assert.ok(!/!/.test(root.textContent), "voice: no exclamation marks");
  assert.ok(root.querySelector("img").alt, "the cover has alt text");
  assert.ok(b.d.getElementById("page").inert && b.d.documentElement.style.overflow === "hidden", "the page behind is held");
  assert.ok(b.events.some((e) => e[1] === "giftpop_view"), "GA4 view");
  // Not now: closes, gives the page back, snoozes 3 days
  root.querySelector(".rgp-no").click();
  assert.ok(!root.classList.contains("in") && !b.d.getElementById("page").inert && b.d.documentElement.style.overflow !== "hidden");
  const snooze = +b.w.localStorage.getItem("rgp-snooze") - Date.now();
  assert.ok(snooze > 2.9 * 864e5 && snooze < 3.1 * 864e5, "3 days");
  assert.ok(b.events.some((e) => e[1] === "giftpop_dismiss" && e[2].method === "not_now"));
  console.log("ok giftpop visitor (phone)");
}
{
  // Escape closes; a click to Amazon stops it for good
  const b = browser("/"); await wait(120);
  b.d.dispatchEvent(new b.w.KeyboardEvent("keydown", { key: "Escape" }));
  assert.ok(!b.d.getElementById("rgp").classList.contains("in"), "Escape closes it");
  const c = browser("/our-story"); await wait(120);
  const a = c.d.querySelector('#rgp [data-rgp-go="paperback"]'); a.addEventListener("click", (e) => e.preventDefault()); a.click();
  assert.ok(c.w.localStorage.getItem("rgp-clicked") && !c.w.localStorage.getItem("rgp-snooze"), "a click is not a no");
  assert.ok(c.events.some((e) => e[1] === "giftpop_click" && e[2].destination === "paperback"));
  // Dec 22 on: too late to promise the paperback, so Kindle leads and nothing says "before Christmas"
  const late = browser("/", { before: (w) => { w.Date.now = () => Date.parse("2026-12-23T09:00:00"); } }); await wait(120);
  const lr = late.d.getElementById("rgp");
  assert.ok(lr.querySelector('.rgp-go[data-rgp-go="kindle"]') && !/before Christmas/.test(lr.textContent), "late: Kindle first, no delivery promise");
  assert.match(lr.querySelector(".rgp-u").textContent, /^2 days until Christmas/);
  assert.equal(lr.querySelectorAll("a[href*='tag=rallytakesthe-20']").length, 3);
  console.log("ok giftpop close and click");
}
{
  // when it stays away
  const quiet = async (path, opt, why) => { const b = browser(path, opt); await wait(120); assert.ok(!b.d.getElementById("rgp"), why); };
  await quiet("/", { ss: { "rgp-seen": "1" } }, "once a visit");
  await quiet("/", { ls: { "rgp-snooze": String(Date.now() + 864e5) } }, "snoozed");
  await quiet("/", { ls: { "rgp-closes": "3" } }, "closed three times");
  await quiet("/", { ls: { "rgp-clicked": "1" } }, "already clicked through");
  await quiet("/cart", {}, "cart");
  await quiet("/ad-free", {}, "ad-free");
  await quiet("/weihnachtszuege", { html: '<html lang="en-US"><head></head><body><div id="page"><div lang="de">x</div></div></body></html>' }, "other languages");
  await quiet("/x?lang=fr", {}, "?lang=fr");
  await quiet("/", { html: '<html lang="en-US" class="rtt-kids-mode"><head></head><body></body></html>' }, "kids mode");
  await quiet("/", { before: (w) => { w.Date.now = () => Date.parse("2026-12-26T12:00:00"); } }, "after Christmas");
  // something else open: it waits
  const b = browser("/", { html: '<html lang="en-US"><head></head><body><div id="ke-gate" style="display:block">gate</div></body></html>', before: (w) => { w.Element.prototype.getBoundingClientRect = function () { return { width: 300, height: 300, top: 0, left: 0 }; }; } });
  await wait(120);
  assert.ok(!b.d.getElementById("rgp"), "waits behind the email gate");
  console.log("ok giftpop quiet");
}
console.log("giftpop tests passed");
process.exit(0);
