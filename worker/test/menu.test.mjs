// The phone menu (src/menu.js): Christmas Live moves to the bottom as a live card; the list is tidied.
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { menuInject, MENU_HTML } from "../src/menu.js";
assert.match(MENU_HTML, /body\.header--menu-open chat-widget\{display:none!important\}/, "the chat bubble is out of the way of the open phone menu");
import { siteDiet, SITE_DIET } from "../src/index.js";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const menu = `<div class="header-menu"><div class="header-menu-nav-folder-content"><div class="header-menu-nav-wrapper">
<div class="container header-menu-nav-item header-menu-nav-item--external"><a href="/christmas-live-around-the-world">Watch Christmas Live Around the World</a></div>
<div class="container header-menu-nav-item header-menu-nav-item--collection"><a href="/christmas-train-rides"><div class="header-menu-nav-item-content">Christmas Train Rides</div></a></div>
<div class="container header-menu-nav-item header-menu-nav-item--collection"><a href="/christmas-events-for-kids">Christmas Events</a></div>
</div><div class="user-accounts-link header-menu-nav-item"><a href="#">Login</a></div></div></div>`;
const page = `<html><head></head><body><header id="header">${menu}</header><main>x</main></body></html>`;
// injection
{
  const a = menuInject(page, "/our-story");
  assert.ok(a.includes('id="rtt-mm2"') && menuInject(a, "/our-story") === a, "once");
  assert.equal(menuInject(page, "/cart"), page);
  assert.equal(menuInject("<html><body>no menu</body></html>", "/x"), "<html><body>no menu</body></html>");
  for (const [sig] of SITE_DIET) assert.ok(!MENU_HTML.includes(sig), "no diet signature: " + sig);
  assert.equal(siteDiet(siteDiet(page, "/our-story"), "/our-story"), siteDiet(page, "/our-story"), "siteDiet stays idempotent");
  assert.ok(siteDiet(page, "/our-story").includes('id="rtt-mm2"'), "every page gets it");
  console.log("ok menu injection");
}
// in a browser
async function run(path, setup) {
  const dom = new JSDOM(menuInject(page, path), { url: "https://www.rallytakesthetrain.com" + path, runScripts: "dangerously", pretendToBeVisual: true,
    beforeParse(w) { w.fetch = async () => ({ json: async () => ({ cities: [{ hub: "braga-pt", city: "Braga", n: 3 }], totals: { videos: 3776, cities: 696 }, latest: [{ id: "123", thumb: "x", hub: "braga-pt", city: "Braga", event: "O Natal" }] }) }); w.gtag = (...a) => (w.__ev = w.__ev || []).push(a); if (setup) setup(w); } });
  await wait(50); return dom.window;
}
{
  const w = await run("/our-story"), d = w.document, fc = d.querySelector(".header-menu-nav-folder-content");
  const last = fc.lastElementChild, card = last.querySelector("a.rtl-mmc");
  assert.ok(card && last.classList.contains("rtl-mm"), "Christmas Live is the last item, as a card");
  assert.match(card.textContent, /Watch Christmas happen live around the world/); assert.match(card.textContent, /Watch now/);
  assert.match(card.getAttribute("href"), /^\/christmas-live-around-the-world\?utm_source=site&utm_medium=menu/);
  d.body.classList.add("header--menu-open"); await wait(60);
  assert.match(card.textContent, /3,776 videos from 696 cities/, "counts once the menu opens");
  assert.ok(card.querySelector('img[src$="/t/123"]') && /Braga/.test(card.textContent), "the newest video's picture and city");
  assert.ok(d.documentElement.classList.contains("rtt-mm2"));
  card.addEventListener("click", (e) => e.preventDefault()); card.click();
  assert.ok(w.__ev.some((e) => e[1] === "live_header_click" && e[2].placement === "mobile_menu_card"));
  console.log("ok menu card");
  // Dec 9 2026: a "Get notifications" button under the card, shown while the site bell is asking (html.rtb-ask)
  const nb = last.querySelector("button.rtl-mmn");
  assert.ok(nb && nb.previousElementSibling === card, "under the Christmas Live card");
  assert.match(nb.textContent, /^Get notifications$/);
  assert.match(MENU_HTML, /\.rtl-mmn\{display:none;/); assert.match(MENU_HTML, /html\.rtb-ask \.rtl-mmn\{display:flex\}/);
  let burger = 0, asked = 0; const bb = d.createElement("button"); bb.className = "header-burger-btn"; bb.addEventListener("click", () => { burger++; d.body.classList.remove("header--menu-open"); }); d.body.appendChild(bb);
  d.addEventListener("rtl-bell-open", () => asked++);
  nb.click(); assert.equal(burger, 1, "the menu closes"); assert.equal(asked, 0);
  await wait(420); assert.equal(asked, 1, "then the bell's card is asked for");
  assert.ok(w.__ev.some((e) => e[1] === "live_menu_notify_click"));
  console.log("ok menu notifications button");
}
{
  const w = await run("/our-story", (w) => w.localStorage.setItem("rtt-plan-v1", JSON.stringify({ v: 1, items: {}, live: { hub: "encinitas-ca", city: "Encinitas", t: Date.now() } })));
  const card = w.document.querySelector("a.rtl-mmc");
  assert.match(card.getAttribute("href"), /\?city=encinitas-ca&/); assert.match(card.textContent, /live in Encinitas/);
  console.log("ok menu card opens the visitor's city");
}
{
  const w = await run("/christmas-live-around-the-world");
  assert.equal(w.document.querySelector(".rtl-mm").style.display, "none", "not on the live page itself");
  assert.ok(!w.document.querySelector(".rtl-mmn"), "and no notifications button there: the page has its own");
  console.log("ok menu card hidden on Christmas Live");
}
console.log("ok menu");

// Dec 11 2026 (menu QA): every link stays tappable. On a short phone the pinned card covered the last three links; fit()
// unpins it only then (rtl-mm-flow). The card leaves room for Google's bottom anchor ad, the close button reports its
// state, and no card label is under 12px.
{
  const { MENU_HTML: M } = await import("../src/menu.js");
  const assert = (await import("node:assert/strict")).default;
  assert.match(M, /html\.rtt-mm2 \.header-menu \.rtl-mm\{position:sticky;bottom:0;[^}]*calc\(12px \+ env\(safe-area-inset-bottom,0px\) \+ var\(--rtt-anch,0px\)\)!important/);
  assert.match(M, /html\.rtt-mm2\.rtl-mm-flow \.header-menu \.rtl-mm\{position:static\}/);
  assert.match(M, /function fit\(\)\{[\s\S]*?aria-expanded[\s\S]*?Close the menu[\s\S]*?if\(c\.getBoundingClientRect\(\)\.top<bot-1\)de\.classList\.add\("rtl-mm-flow"\)\}/);
  assert.match(M, /new MutationObserver\(fitQ\)\.observe\(d\.body,\{attributes:true,attributeFilter:\["class"\]\}\)/);
  assert.ok(!/font:\d+ 11(\.\d+)?px/.test(M), "no card label under 12px");
  console.log("ok menu: links tappable on short phones, anchor ad room, button state");
}
