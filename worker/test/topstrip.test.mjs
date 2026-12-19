// The phone strip at the top of every page says "Remove Ads" and opens /ad-free (src/topstrip.js, Dec 9 2026).
// Run: node test/topstrip.test.mjs
import assert from "node:assert/strict";
import vm from "node:vm";
import { JSDOM } from "jsdom";
import { stripAds as stripAdsNow, STRIP_ADS, STRIP_ON } from "../src/topstrip.js";
const stripAds = (h) => stripAdsNow(h, true);   // the strip as built; the off switch (Dec 19 2026) has its own test at the end
import * as M from "../src/index.js";

let passed = 0;
const t = async (name, fn) => { await fn(); passed++; console.log("ok  ", name); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// Squarespace's header script as the live site served it on Dec 9 2026 (block "RTT header: Free Christmas Live App
// button", the script after the style rtl-hb-css), copied whole
const LIVE = "\n(function(w,d){\n  function menu(){try{\n    if(w.__rtlMm||/^\\/config/.test(location.pathname))return;\n    var a=d.querySelector('.header-menu .header-menu-nav-item a[href*=\"christmas-live-around-the-world\"]'),it=a&&a.closest('.header-menu-nav-item');if(!it)return;w.__rtlMm=1;\n    it.classList.add('rtl-mm');a.href='/christmas-live-around-the-world?utm_source=site&utm_medium=menu&utm_campaign=christmas-live';a.setAttribute('data-google-vignette','false');\n    a.setAttribute('aria-label','Free Christmas Live app: watch Christmas live around the world');a.innerHTML='<span class=\"rtl-rec\" aria-hidden=\"true\"></span><span>Free <em>Christmas Live</em> App</span>';\n    a.addEventListener('click',function(){try{w.gtag&&w.gtag('event','live_header_click',{placement:'mobile_menu'})}catch(e){}});\n  }catch(e){}}\n  // phones only: decide before anything is painted, so the room for the strip is there from the start and the page does not jump\n  var p0=location.pathname.replace(/\\/+$/,''),ok=false;\n  try{ok=w.top===w&&p0!=='/christmas-live-around-the-world'&&!/^\\/(config|cart|checkout|commerce|account)/.test(p0)&&!((w.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true)&&(w.innerWidth||d.documentElement.clientWidth)<800;}catch(e){}\n  if(ok)d.documentElement.classList.add('rtl-has-ms');\n  function run(){menu();try{\n    if(w.__rtlHb)return;w.__rtlHb=1;\n    [].forEach.call(d.querySelectorAll('.header-display-desktop .header-nav-item > a[href^=\"/christmas-live-around-the-world\"]'),function(a){a.setAttribute('aria-label','Christmas Live: watch Christmas live around the world');a.setAttribute('data-google-vignette','false');\n      a.addEventListener('click',function(){try{w.gtag&&w.gtag('event','live_header_click',{placement:'desktop_header'})}catch(e){}});});\n    if(!ok)return;\n    var H=d.getElementById('header')||d.querySelector('header.header');if(!H){d.documentElement.classList.remove('rtl-has-ms');return;}\n    var U='/christmas-live-around-the-world?utm_source=site&utm_medium=header&utm_campaign=christmas-live';\n    var ms=d.createElement('a');ms.className='rtl-ms';ms.href=U;ms.setAttribute('data-google-vignette','false');ms.setAttribute('aria-label','Free Christmas Live app: watch Christmas live around the world');\n    ms.innerHTML='<span class=\"rtl-rec\" aria-hidden=\"true\"></span><span>Free <em>Christmas</em><b class=\"g\"></b> <em>Live</em> App</span><i aria-hidden=\"true\">&rarr;</i>';\n    ms.addEventListener('click',function(){try{w.gtag&&w.gtag('event','live_header_click',{placement:'mobile_strip'})}catch(e){}});\n    d.body.appendChild(ms);\n    function pos(){var cy=d.getElementById('rtt-cy'),hb=H.getBoundingClientRect().bottom,cb=cy?cy.getBoundingClientRect().bottom:0;ms.style.top=Math.max(0,Math.round(Math.max(hb,cb)))+'px';ms.classList.toggle('split',!!cy&&cb>=hb-1&&cb>20);}\n    var tick=0;function q(){if(tick)return;tick=1;(w.requestAnimationFrame||setTimeout)(function(){tick=0;pos();});}\n    pos();w.addEventListener('scroll',q,{passive:true});w.addEventListener('resize',q);setInterval(pos,700);\n  }catch(e){}}\n  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',run);else run();\n})(window,document);\n";
const page = (js) => `<html><head><title>t</title><style id="rtl-hb-css">.rtl-ms{display:none}</style><script>${js}</script></head><body><header id="header"></header><main>x</main></body></html>`;
const PG = page(LIVE);
const body = (html) => { const s = html.indexOf("<script>") + 8; return html.slice(s, html.indexOf("</script>", s)); };

await t("every string it changes occurs once in the live script", () => { for (const [a] of STRIP_ADS) assert.equal(LIVE.split(a).length, 2, a); });

const OUT = stripAds(PG), JS = body(OUT);
await t("the strip's script is rewritten, and still parses", () => {
  assert.notEqual(OUT, PG);
  new vm.Script(JS);
  assert.ok(JS.includes("ms.href='/ad-free';"));
  assert.ok(JS.includes("<span>Remove <em>Ads</em></span>"));
  assert.ok(JS.includes("w.gtag('event','nav_remove_ads_click',{where:'strip'})"));
  assert.ok(!JS.includes("mobile_strip") && !JS.includes("<em>Live</em> App"));
});
await t("the rest of the script is untouched: the phone menu item and the computer header's Christmas Live button", () => {
  assert.ok(JS.includes("{placement:'mobile_menu'}") && JS.includes("{placement:'desktop_header'}"));
  assert.ok(JS.includes("<span>Free <em>Christmas Live</em> App</span>"));
  assert.equal(JS.length - LIVE.length, STRIP_ADS.reduce((n, [a, b]) => n + b.length - a.length, 0));
});
await t("running it twice changes nothing", () => assert.equal(stripAds(OUT), OUT));
await t("a page without the strip is left alone", () => { const p = "<html><head></head><body>.rtl-ms no script</body></html>"; assert.equal(stripAds(p), p); assert.equal(stripAds(""), ""); });
await t("a script that no longer matches is left exactly as it is, never half changed", () => {
  const changed = page(LIVE.replace("ms.href=U;", "ms.href=U2;"));
  assert.equal(stripAds(changed), changed);
  const twice = page(LIVE + LIVE);
  assert.equal(stripAds(twice), twice);
});
await t("mdTopBar changes the strip and adds its style once, also on a page that already has the style", () => {
  const o = M.mdTopBar(PG);
  assert.ok(o.includes("ms.href='/ad-free';") && o.split('id="rtt-top"').length === 2);
  assert.equal(M.mdTopBar(o), o);
  const had = PG.replace("</head>", '<style id="rtt-top">x</style></head>');
  assert.ok(M.mdTopBar(had).includes("ms.href='/ad-free';") && M.mdTopBar(had).split('id="rtt-top"').length === 2);
});
await t("siteDiet keeps the rewritten script on every kind of page", () => {
  for (const p of ["/", "/our-story", "/christmas-events/chicago-il", "/museums/cincinnati-railroad-club", "/ad-free"]) assert.ok(M.siteDiet(M.mdTopBar(PG), p).includes("ms.href='/ad-free';"), p);
});
await t("a page whose scripts move into files first: the file holds the rewritten strip", async () => {
  const store = new Map(), kv = { get: async (k) => store.has(k) ? store.get(k) : null, put: async (k, v) => { store.set(k, v); } };
  const { html, moved } = await M.externalize(PG, kv);
  assert.ok(moved >= 1 && !html.includes("ms.className='rtl-ms'"));
  const js = [...store.values()].map(String).filter((v) => v.includes("ms.className='rtl-ms'"));
  assert.equal(js.length, 1);
  assert.ok(js[0].includes("ms.href='/ad-free';") && !js[0].includes("mobile_strip"));
});

// in a browser
const open = async (path, { width = 390, before } = {}) => {
  const dom = new JSDOM(`<html><head></head><body><header id="header"></header><main>x</main></body></html>`, { url: "https://www.rallytakesthetrain.com" + path, runScripts: "outside-only", pretendToBeVisual: true });
  const w = dom.window;
  Object.defineProperty(w, "innerWidth", { value: width, configurable: true });
  w.__ev = []; w.gtag = (...a) => w.__ev.push(a);
  if (before) before(w);
  w.eval(JS);
  // the script draws the strip once the page has been read
  if (w.document.readyState === "loading") await new Promise((r) => w.document.addEventListener("DOMContentLoaded", r));
  return w;
};
const H = (w) => w.document.documentElement;
await t("phone: the strip says Remove Ads and opens /ad-free", async () => {
  const w = await open("/our-story"), a = w.document.querySelector("a.rtl-ms");
  assert.ok(a && H(w).classList.contains("rtl-has-ms"));
  assert.equal(a.getAttribute("href"), "/ad-free");
  assert.equal(a.textContent.replace(/\s+/g, " ").trim(), "Remove Ads→");
  assert.equal(a.getAttribute("aria-label"), "Remove Ads");
  assert.equal(a.getAttribute("data-google-vignette"), "false");
  assert.equal(a.querySelector(".rtl-rec"), null);
  assert.equal(w.document.querySelectorAll("a.rtl-ms").length, 1);
  a.addEventListener("click", (e) => e.preventDefault()); a.click();
  assert.equal(JSON.stringify(w.__ev), '[["event","nav_remove_ads_click",{"where":"strip"}]]');
  w.close();
});
await t("no strip on a computer, on /ad-free, or on Christmas Live", async () => {
  for (const [p, o] of [["/our-story", { width: 1280 }], ["/ad-free", {}], ["/ad-free/", {}], ["/christmas-live-around-the-world", {}], ["/cart", {}]]) {
    const w = await open(p, o);
    assert.equal(w.document.querySelector("a.rtl-ms"), null, p); assert.ok(!H(w).classList.contains("rtl-has-ms"), p);
    w.close();
  }
});
await t("a pass holder never gets it (class, or the pass check's notes in the browser)", async () => {
  for (const before of [(w) => H(w).classList.add("rtt-adfree"), (w) => w.sessionStorage.setItem("rtt-af-v", "1"), (w) => w.localStorage.setItem("rtt-adfree", "1765281600000")]) {
    const w = await open("/our-story", { before });
    assert.equal(w.document.querySelector("a.rtl-ms"), null); assert.ok(!H(w).classList.contains("rtl-has-ms"));
    w.close();
  }
  // a reader the pass check has marked as not a member this visit still gets it
  const w = await open("/our-story", { before: (x) => x.sessionStorage.setItem("rtt-af-v", "0:1765281600000") });
  assert.ok(w.document.querySelector("a.rtl-ms")); w.close();
});
await t("a pass confirmed after the page is drawn takes the strip and its room away", async () => {
  const w = await open("/our-story");
  assert.ok(w.document.querySelector("a.rtl-ms"));
  H(w).classList.add("rtt-hn"); await wait(20);
  assert.ok(w.document.querySelector("a.rtl-ms") && H(w).classList.contains("rtl-has-ms"), "another class on the page changes nothing");
  H(w).classList.add("rtt-adfree"); await wait(20);
  assert.equal(w.document.querySelector("a.rtl-ms"), null); assert.ok(!H(w).classList.contains("rtl-has-ms"));
  w.close();
});
await t("a browser that blocks storage still gets the strip", async () => {
  const w = await open("/our-story", { before: (x) => { Object.defineProperty(x, "sessionStorage", { get() { throw new Error("blocked"); }, configurable: true }); } });
  assert.ok(w.document.querySelector("a.rtl-ms")); w.close();
});
console.log(`topstrip: ${passed} passed`);


// Dec 19 2026 (Matt: "on mobile can we remove the "remove ads" banner at the top"): off, the script decides "no strip"
// before anything is painted, so nothing is drawn and no room is held.
{
  assert.equal(STRIP_ON, false, "the strip is off for now");
  const off = stripAdsNow(page(LIVE));
  assert.ok(off.includes("ok=false&&w.top===w&&p0!=='/christmas-live-around-the-world'"), "decided off before paint");
  assert.equal(off.split("ok=false&&").length, 2);
  assert.ok(off.includes("ms.href='/ad-free';"), "the rest of the script is as before, so turning it back on is one switch");
  new Function(off.match(/<script>([\s\S]*?)<\/script>/)[1]);
  console.log("ok   the phone strip is off: not drawn, no room held");
}
