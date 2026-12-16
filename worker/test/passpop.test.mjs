// The pass pop-up (src/passpop.js, Dec 16 2026). Run: node test/passpop.test.mjs
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { passpopInject, PASSPOP_SHARE, PASSPOP_CARD, PASSPOP_CSS, PASSPOP_JS, PASSPOP_CFG, PASSPOP_HREF, PASSPOP_PERKS } from "../src/passpop.js";
const page = '<html><head><title>x</title></head><body><main style="height:4000px">hi</main></body></html>';

// where it goes: never on a Christmas train page (Matt: "do not show on any christmas trains pages"), nor on buying pages
for (const p of ["/christmas-train-rides", "/christmas-train-rides/pennsylvania", "/christmas-train-rides/pennsylvania/strasburg-rail-road", "/christmas-train-rides/pennsylvania/this-weekend", "/blog/christmas-train-ride-ohio", "/christmas-trains-europe", "/christmas-trains-europe/germany", "/santa-trains-uk", "/weihnachtszuege", "/adventzuege/wien", "/trains-de-noel", "/treni-di-natale", "/ad-free", "/cart", "/checkout", "/account", "/shop/x", "/privacy", "/christmas-events/organizer"])
  assert.equal(passpopInject(page, p), page, p);
for (const p of ["/", "/california-events/los-angeles/best-christmas-activities", "/christmas-events/l-a-zoo-lights-los-angeles-ca", "/christmas-events-for-kids", "/train-museums", "/christmas-live-around-the-world", "/our-story"]) {
  const o = passpopInject(page, p);
  assert.equal(o.split('id="rtt-passpop"').length, 2, p); assert.ok(o.indexOf('id="rtt-passpop-css"') < o.indexOf("</head>"));
  assert.equal(passpopInject(o, p), o, "once");
}

// what it says: the real offer, not "unlimited access" (everything is free already); house voice
const card = new JSDOM(PASSPOP_CARD).window.document;
assert.equal(card.querySelector(".rpp-e").textContent, "Love this Christmas guide?");
assert.equal(card.querySelector("h2").textContent, "Take every ad off, for life.");
assert.deepEqual([...card.querySelectorAll("li")].map((l) => l.textContent), PASSPOP_PERKS); assert.equal(PASSPOP_PERKS.length, 4);
assert.equal(card.querySelector(".rpp-tk__s").textContent, "$19.99$9.99one time"); assert.equal(card.querySelector(".rpp-off").textContent, "50% off");
assert.equal(card.querySelector(".rpp-tk .n").textContent, "Lifetime Christmas Event Pass");
assert.equal(card.querySelector("#rpp-p").textContent, "We are Matt and Kelsey, two parents who build this guide for families like ours. The pass is how we keep it free for everyone.");
assert.equal(card.querySelector(".rpp-code").textContent, "50% off with code DEC16Tap to copy");
assert.equal(card.querySelector(".rpp-s").textContent, "One payment. No subscription. Nothing renews.");
assert.equal(card.querySelector("a.rpp-go").getAttribute("href"), "/ad-free?buy=site_popup"); assert.equal(PASSPOP_HREF, "/ad-free?buy=site_popup");
assert.match(card.querySelector("a.rpp-go").textContent, /^Remove the ads · \$9\.99/);
assert.ok(!/unlimited|[–—!]|magical/i.test(card.body.textContent));
assert.equal(card.querySelector("[role=dialog]").getAttribute("aria-modal"), "true", "the gift pop-up waits for aria-modal");
assert.ok(PASSPOP_CSS.includes("html.rtt-adfree .rpp,html.rtt-kids-mode .rpp{display:none!important}"));

// how it behaves, in a browser-like page with a fast clock
async function run({ path = "/our-story", before, scroll = true, wait = 1300 } = {}) {
  const fast = PASSPOP_JS.replace(JSON.stringify(PASSPOP_CFG), JSON.stringify({ ...PASSPOP_CFG, afterSeconds: 0.2, quietSeconds: 0.2 })).replace("},1000);", "},100);");
  assert.notEqual(fast, PASSPOP_JS);
  const dom = new JSDOM(page.replace("</head>", PASSPOP_CSS + "</head>"), { url: "https://www.rallytakesthetrain.com" + path, runScripts: "outside-only", pretendToBeVisual: true });
  const w = dom.window, d = w.document; w.__ev = []; w.gtag = (...a) => w.__ev.push(a);
  Object.defineProperty(d.documentElement, "scrollHeight", { value: 4000, configurable: true }); w.innerHeight = 800; w.pageYOffset = scroll ? 2000 : 0;
  if (before) before(w, d);
  w.eval(fast.replace(/^<script[^>]*>/, "").replace(/<\/script>$/, ""));
  await new Promise((r) => setTimeout(r, wait));
  return { w, d, card: d.querySelector(".rpp") };
}
{ // opens once engaged; Not now snoozes 3 days; a second visit that day does not show it
  const { w, d, card } = await run();
  assert.ok(card && card.classList.contains("on"), "opens");
  assert.equal(w.__ev[0][1], "passpop_view");
  card.querySelector(".rpp-no").click();
  const until = +w.localStorage.getItem("rpp-until"); assert.ok(Math.abs(until - Date.now() - 3 * 864e5) < 60000, "3 days");
  assert.ok(w.__ev.some((e) => e[1] === "passpop_close" && e[2].method === "not_now"));
  w.close();
}
{ const { card, w } = await run({ scroll: false }); assert.equal(card, null, "not before they have read a third of the page"); w.close(); }
{ const { card, w } = await run({ path: "/christmas-train-rides/ohio" }); assert.equal(card, null, "never on a train page, even if the script were there"); w.close(); }
{ const { card, w } = await run({ before: (w, d) => d.documentElement.classList.add("rtt-adfree") }); assert.equal(card, null, "never for a pass holder"); w.close(); }
{ const { card, w } = await run({ before: (w) => w.localStorage.setItem("rpp-until", String(Date.now() + 5000)) }); assert.equal(card, null, "snoozed"); w.close(); }
{ const { card, w } = await run({ before: (w, d) => { const g = d.createElement("div"); g.setAttribute("aria-modal", "true"); g.getBoundingClientRect = () => ({ width: 300, height: 300 }); d.body.appendChild(g); } }); assert.equal(card, null, "waits while another dialog (the gift pop-up) is open"); w.close(); }
{ // the button: 30 days, and the click is counted
  const { w, card } = await run(); const copied = []; Object.defineProperty(w.navigator, "clipboard", { value: { writeText: (v) => copied.push(v) }, configurable: true });
  card.querySelector(".rpp-code").click(); assert.deepEqual(copied, ["DEC16"]); assert.equal(card.querySelector(".rpp-code i").textContent, "Copied"); assert.ok(card.classList.contains("on"), "copying does not close it");
  card.querySelector(".rpp-go").addEventListener("click", (e) => e.preventDefault()); card.querySelector(".rpp-go").click();
  assert.ok(+w.localStorage.getItem("rpp-until") - Date.now() > 29 * 864e5); assert.ok(w.__ev.some((e) => e[1] === "passpop_click")); assert.deepEqual(copied, ["DEC16", "DEC16"], "the button copies the code too"); w.close();
}
console.log("passpop ok");
{ // the bell's slim strip stays until closed: it must not hold the card back for ever; a hidden dialog must not either
  const { card, w } = await run({ before: (w, d) => { const b = d.createElement("div"); b.className = "rtb open"; b.innerHTML = '<div class="rtn"></div>'; b.querySelector(".rtn").getBoundingClientRect = () => ({ width: 360, height: 64 }); d.body.appendChild(b);
    const h = d.createElement("div"); h.setAttribute("aria-modal", "true"); h.style.display = "none"; h.getBoundingClientRect = () => ({ width: 300, height: 300 }); d.body.appendChild(h); } });
  assert.ok(card && card.classList.contains("on"), "opens beside the bell strip"); w.close();
}
console.log("passpop busy ok");

// v3: share an event page, get the pass free
assert.equal(PASSPOP_SHARE, true);
assert.equal(card.querySelector(".rpp-sh").textContent, "Share an event page and get the Lifetime Christmas Event Pass for free. Your code appears as soon as you share.");
assert.equal(card.querySelector("a.rpp-share").textContent, "Share an event page"); assert.equal(card.querySelector("a.rpp-share").getAttribute("href"), "/christmas-events-for-kids");
{ // on a page with the Invite a friend bar, the button opens its share sheet; the card closes without counting as a "no"
  let opened = 0;
  const { w, d, card: c } = await run({ before: (w, d) => { const s = d.createElement("script"); s.id = "rtt-grp0"; s.type = "text/plain"; d.head.appendChild(s); const b = d.createElement("button"); b.className = "rib__go"; b.addEventListener("click", () => opened++); d.body.appendChild(b); } });
  c.querySelector(".rpp-share").click(); await new Promise((r) => setTimeout(r, 400));
  assert.equal(opened, 1); assert.ok(!c.classList.contains("on")); assert.equal(w.localStorage.getItem("rpp-closes"), null);
  assert.ok(w.__ev.some((e) => e[1] === "passpop_share" && e[2].where === "sheet")); w.close();
}
{ // anywhere else it is a plain link to the events hub
  const { w, card: c } = await run(); let nav = true; c.querySelector(".rpp-share").addEventListener("click", (e) => { nav = !e.defaultPrevented; e.preventDefault(); });
  c.querySelector(".rpp-share").click(); assert.equal(nav, true); assert.ok(w.__ev.some((e) => e[1] === "passpop_share" && e[2].where === "hub")); w.close();
}
{ // a page with the bar but without the invite script (the homepage): no reward there, so it goes to the hub instead
  let opened2 = 0;
  const { w, card: c } = await run({ before: (w, d) => { const b = d.createElement("button"); b.className = "rib__go"; b.addEventListener("click", () => opened2++); d.body.appendChild(b); } });
  let nav = true; c.querySelector(".rpp-share").addEventListener("click", (e) => { nav = !e.defaultPrevented; e.preventDefault(); });
  c.querySelector(".rpp-share").click(); await new Promise((r) => setTimeout(r, 400));
  assert.equal(nav, true); assert.equal(opened2, 0); assert.ok(w.__ev.some((e) => e[1] === "passpop_share" && e[2].where === "hub")); w.close();
}
console.log("passpop share ok");
