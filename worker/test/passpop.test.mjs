// The pass pop-up (src/passpop.js, Dec 16 2026). Run: node test/passpop.test.mjs
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { passpopInject, PASSPOP_CARD, PASSPOP_CSS, PASSPOP_JS, PASSPOP_CFG, PASSPOP_GIFTS, PASSPOP_DECOR, PASSPOP_VARIANT, PASSPOP_ASK, PASSPOP_THANKS, PASSPOP_HOOK, PASSPOP_CONSENT } from "../src/passpop.js";
const page = '<html><head><title>x</title></head><body><main style="height:4000px">hi</main></body></html>';

// where it goes: never on a Christmas train page (Matt: "do not show on any christmas trains pages"), nor on buying pages
for (const p of ["/christmas-train-rides", "/christmas-train-rides/pennsylvania", "/christmas-train-rides/pennsylvania/strasburg-rail-road", "/christmas-train-rides/pennsylvania/this-weekend", "/blog/christmas-train-ride-ohio", "/christmas-trains-europe", "/christmas-trains-europe/germany", "/santa-trains-uk", "/weihnachtszuege", "/adventzuege/wien", "/trains-de-noel", "/treni-di-natale", "/ad-free", "/cart", "/checkout", "/account", "/shop/x", "/privacy", "/christmas-events/organizer"])
  assert.equal(passpopInject(page, p), page, p);
for (const p of ["/", "/california-events/los-angeles/best-christmas-activities", "/christmas-events/l-a-zoo-lights-los-angeles-ca", "/christmas-events-for-kids", "/train-museums", "/christmas-live-around-the-world", "/our-story"]) {
  const o = passpopInject(page, p);
  assert.equal(o.split('id="rtt-passpop"').length, 2, p); assert.ok(o.indexOf('id="rtt-passpop-css"') < o.indexOf("</head>"));
  assert.equal(passpopInject(o, p), o, "once");
}

// Dec 16 2026, evening: the card is the gift guide now (Matt: "Let's do a pop up saying, still need a gift?")
for (const p of ["/best-christmas-gifts-for-kids", "/gift-guides/best-christmas-decorations", "/gift-guides"]) assert.equal(passpopInject(page, p), page, "not on the gift guides themselves: " + p);
const card = new JSDOM(PASSPOP_CARD).window.document;
assert.equal(card.querySelector("h2").textContent, "Still need a gift?");
assert.equal(card.querySelector(".rpp-n").textContent, "Find the best gifts for kids 1 to 10, picked by mom and author of Rally Takes the Train, Kelsey Cecil. Most can still arrive before Christmas.");
assert.equal(card.querySelector("a.rpp-go").getAttribute("href"), "/best-christmas-gifts-for-kids"); assert.equal(PASSPOP_GIFTS, "/best-christmas-gifts-for-kids");
assert.match(card.querySelector("a.rpp-go").textContent, /^See the gifts for kids/);
assert.equal(card.querySelector("a.rpp-free").getAttribute("href"), "/gift-guides/best-christmas-decorations"); assert.equal(PASSPOP_DECOR, "/gift-guides/best-christmas-decorations");
assert.equal(card.querySelector("a.rpp-free").textContent, "Browse our Christmas decoration picks");
assert.equal(card.querySelectorAll("a[href],button").length, 4); assert.equal(card.querySelectorAll("p").length, 1);
assert.ok(!/ad-free|\$|DEC16|pass\b/i.test(PASSPOP_CARD), "nothing left of the pass offer");
// accessibility: a named, described dialog; no tiny targets
{ const dlg = card.querySelector("[role=dialog]"); assert.equal(dlg.getAttribute("aria-labelledby"), "rpp-h"); assert.ok(card.getElementById("rpp-h")); assert.ok(card.getElementById(dlg.getAttribute("aria-describedby")));
  assert.equal(card.querySelector(".rpp-x").getAttribute("aria-label"), "Close"); assert.equal(card.querySelector("img").getAttribute("alt"), "");
  for (const r of [".rpp-x{", ".rpp-go{", ".rpp-free{", ".rpp-no{"]) { const css = PASSPOP_CSS.slice(PASSPOP_CSS.indexOf(r)); assert.ok(+/(?:min-)?height:(\d+)px/.exec(css)[1] >= 44, r); }
  assert.ok(PASSPOP_CSS.includes("prefers-reduced-motion:reduce") && PASSPOP_CSS.includes("forced-colors:active") && PASSPOP_CSS.includes(":focus-visible")); }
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
{ // opens once engaged; the page behind is inert; Not now snoozes 3 days and puts the page back
  const { w, d, card } = await run();
  assert.ok(card && card.classList.contains("on"), "opens");
  const view = w.__ev.find((e) => e[1] === "passpop_view")[2];
  assert.equal(view.popup_variant, PASSPOP_VARIANT); assert.equal(view.page_type, "other"); assert.equal(view.promo, "none"); assert.equal(PASSPOP_VARIANT, "gifts1"); assert.ok(/^(phone|computer)$/.test(view.device)); assert.equal(view.scroll_pct, 63); assert.ok(view.time_on_page_s >= 0);
  assert.ok(w.__ev.some((e) => e[1] === "view_promotion" && e[2].promotion_id === "gift_guide_popup" && e[2].creative_name === PASSPOP_VARIANT));
  assert.ok(w.dataLayer.some((e) => e.event === "rpp_passpop_view" && e.popup_variant === PASSPOP_VARIANT));
  assert.ok(d.querySelector("main").hasAttribute("inert")); assert.ok(!card.hasAttribute("inert")); assert.ok(d.documentElement.classList.contains("rpp-lock")); assert.equal(d.activeElement, card.firstChild);
  card.querySelector(".rpp-no").click();
  const until = +w.localStorage.getItem("rpp-until"); assert.ok(Math.abs(until - Date.now() - 3 * 864e5) < 60000, "3 days");
  const cl = w.__ev.find((e) => e[1] === "passpop_close")[2]; assert.equal(cl.method, "not_now"); assert.ok(cl.time_open_s >= 0); assert.equal(cl.popup_variant, PASSPOP_VARIANT);
  // Dec 16 2026: closing asks one more thing, once: want it by email?
  assert.ok(card.classList.contains("on"), "still open"); assert.equal(card.querySelector("h2").textContent, "Want us to email you the gift guide?");
  assert.ok(w.__ev.some((e) => e[1] === "passpop_ask_view" && e[2].from === "not_now")); assert.ok(d.querySelector("main").hasAttribute("inert"), "page still behind");
  card.querySelector(".rpp-no").click();   // No thanks: now it really closes, and is not counted as a second dismissal
  assert.ok(!card.classList.contains("on")); assert.equal(w.localStorage.getItem("rpp-closes"), "1"); assert.ok(w.__ev.some((e) => e[1] === "passpop_ask_close" && e[2].method === "not_now"));
  assert.ok(+w.localStorage.getItem("rpp-asked") > 0); assert.equal(w.__ev.filter((e) => e[1] === "passpop_close").length, 1);
  assert.ok(!d.querySelector("main").hasAttribute("inert")); assert.ok(!d.documentElement.classList.contains("rpp-lock"));
  w.close();
}
{ // the keyboard: Escape closes and counts as its own way out
  const { w, d, card } = await run(); d.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  assert.ok(!card.classList.contains("on"), "Escape closes at once, no question"); assert.ok(w.__ev.some((e) => e[1] === "passpop_close" && e[2].method === "escape")); assert.ok(!w.__ev.some((e) => e[1] === "passpop_ask_view")); assert.ok(!d.querySelector("main").hasAttribute("inert")); w.close();
}
{ // something already inert stays inert afterwards
  const { w, d, card } = await run({ before: (w, d) => { const x = d.createElement("div"); x.id = "was"; x.setAttribute("inert", ""); d.body.appendChild(x); } });
  card.querySelector(".rpp-x").click(); card.querySelector(".rpp-x").click(); assert.ok(!card.classList.contains("on")); assert.ok(d.getElementById("was").hasAttribute("inert")); w.close();
}
{ const { w } = await run({ path: "/california-events/los-angeles/best-christmas-activities" }); assert.equal(w.__ev.find((e) => e[1] === "passpop_view")[2].page_type, "guide"); w.close(); }
{ const { w } = await run({ path: "/christmas-events/l-a-zoo-lights-los-angeles-ca" }); assert.equal(w.__ev.find((e) => e[1] === "passpop_view")[2].page_type, "event"); w.close(); }
// Dec 16 2026: 15 seconds, no scroll needed (was 35 seconds and a third of the page)
assert.equal(PASSPOP_CFG.afterSeconds, 15); assert.equal(PASSPOP_CFG.scroll, 0); assert.ok(PASSPOP_CFG.quietSeconds < PASSPOP_CFG.afterSeconds, "quiet time counts from page load too");
{ const { card, w } = await run({ scroll: false }); assert.ok(card && card.classList.contains("on"), "opens without scrolling"); assert.equal(w.__ev.find((e) => e[1] === "passpop_view")[2].scroll_pct, 0); w.close(); }
{ const { card, w } = await run({ path: "/christmas-train-rides/ohio" }); assert.equal(card, null, "never on a train page, even if the script were there"); w.close(); }
{ const { card, w } = await run({ before: (w, d) => d.documentElement.classList.add("rtt-adfree") }); assert.equal(card, null, "never for a pass holder"); w.close(); }
{ const { card, w } = await run({ before: (w) => w.localStorage.setItem("rpp-until", String(Date.now() + 5000)) }); assert.equal(card, null, "snoozed"); w.close(); }
{ const { card, w } = await run({ before: (w, d) => { const g = d.createElement("div"); g.setAttribute("aria-modal", "true"); g.getBoundingClientRect = () => ({ width: 300, height: 300 }); d.body.appendChild(g); } }); assert.equal(card, null, "waits while another dialog (the gift pop-up) is open"); w.close(); }
{ // the button: 30 days, and the click is counted, with which link it was
  const { w, card } = await run();
  card.querySelector(".rpp-go").addEventListener("click", (e) => e.preventDefault()); card.querySelector(".rpp-go").click();
  assert.ok(+w.localStorage.getItem("rpp-until") - Date.now() > 29 * 864e5);
  const ck = w.__ev.find((e) => e[1] === "passpop_click")[2]; assert.equal(ck.link, "gifts"); assert.equal(ck.link_url, "/best-christmas-gifts-for-kids"); assert.ok(ck.time_open_s >= 0); assert.equal(ck.page_type, "other");
  assert.ok(w.__ev.some((e) => e[1] === "select_promotion" && e[2].promotion_id === "gift_guide_popup")); assert.ok(!w.__ev.some((e) => e[1] === "passpop_close"), "a click is not a close");
  assert.ok(!w.__ev.some((e) => e[1] === "nav_remove_ads_click"), "not a pass click any more"); w.close();
}
{ // the second link: decorations, a plain link, counted the same way
  const { w, card } = await run(); let nav = true;
  card.querySelector(".rpp-free").addEventListener("click", (e) => { nav = !e.defaultPrevented; e.preventDefault(); }); card.querySelector(".rpp-free").click();
  const ck = w.__ev.find((e) => e[1] === "passpop_click")[2]; assert.equal(nav, true); assert.equal(ck.link, "decorations"); assert.equal(ck.link_url, "/gift-guides/best-christmas-decorations"); w.close();
}
{ const { card, w } = await run({ path: "/gift-guides/best-christmas-decorations" }); assert.equal(card, null, "not on a gift guide, even if the script were there"); w.close(); }
console.log("passpop ok");
{ // the bell's slim strip stays until closed: it must not hold the card back for ever; a hidden dialog must not either
  const { card, w } = await run({ before: (w, d) => { const b = d.createElement("div"); b.className = "rtb open"; b.innerHTML = '<div class="rtn"></div>'; b.querySelector(".rtn").getBoundingClientRect = () => ({ width: 360, height: 64 }); d.body.appendChild(b);
    const h = d.createElement("div"); h.setAttribute("aria-modal", "true"); h.style.display = "none"; h.getBoundingClientRect = () => ({ width: 300, height: 300 }); d.body.appendChild(h); } });
  assert.ok(card && card.classList.contains("on"), "opens beside the bell strip"); w.close();
}
console.log("passpop busy ok");

// the email question (Matt: "if they close it can we put want us to email you the gift guide? and put in zap webhook?")
{ const ask = new JSDOM('<div role="dialog">' + PASSPOP_ASK + "</div>").window.document;
  assert.equal(ask.querySelector("h2#rpp-h").textContent, "Want us to email you the gift guide?"); assert.ok(ask.getElementById("rpp-n"));
  const em = ask.querySelector("input.rpp-i"); assert.equal(em.type, "email"); assert.equal(em.getAttribute("autocomplete"), "email"); assert.equal(ask.querySelector("label.rpp-l").getAttribute("for"), em.id);
  assert.equal(ask.querySelector(".rpp-er").getAttribute("role"), "alert"); assert.equal(ask.querySelector("button.rpp-send").textContent, "Email it to me"); assert.equal(ask.querySelector(".rpp-no").textContent, "No thanks");
  assert.ok(ask.querySelector(".rpp-sm").textContent.startsWith(PASSPOP_CONSENT)); assert.equal(ask.querySelector(".rpp-sm a").getAttribute("href"), "/privacy");
  assert.ok(!/[–—!]|magical/i.test(ask.body.textContent + PASSPOP_THANKS.replace(/<[^>]+>/g, " ")));
  assert.match(PASSPOP_CSS, /\.rpp-i\{[^}]*height:54px[^}]*font:600 17px/, "tall, and 16px or more so iPhones do not zoom");
  assert.equal(PASSPOP_HOOK, "https://hooks.zapier.com/hooks/catch/29219243/49kh13v/", "the site's one hook"); }
const asking = async (opts) => { const r = await run(opts); r.sent = []; r.w.fetch = (u, o) => { r.sent.push({ u, body: new r.w.URLSearchParams(String(o.body)) }); return Promise.resolve({}); }; r.card.querySelector(".rpp-x").click(); return r; };
const submit = (w, form) => form.dispatchEvent(new w.Event("submit", { bubbles: true, cancelable: true }));
{ // a bad address: said so, nothing sent
  const { w, card, sent } = await asking(); const f = card.querySelector(".rpp-f"); f.querySelector(".rpp-i").value = "nope"; submit(w, f);
  assert.equal(f.querySelector(".rpp-er").textContent, "Please enter a valid email."); assert.equal(f.querySelector(".rpp-i").getAttribute("aria-invalid"), "true"); assert.equal(sent.length, 0); w.close(); }
{ // a good one: to the hook with what the Zap needs, thanks on the card, never asked again
  const { w, card, sent } = await asking({ path: "/california-events/los-angeles/best-christmas-activities" }); const f = card.querySelector(".rpp-f"); f.querySelector(".rpp-i").value = " Mom@Example.com "; submit(w, f);
  await new Promise((r) => setTimeout(r, 50));
  assert.equal(sent.length, 1); assert.equal(sent[0].u, PASSPOP_HOOK); const b = sent[0].body;
  assert.equal(b.get("email"), "mom@example.com"); assert.equal(b.get("source"), "gift guide pop-up"); assert.equal(b.get("list"), "gift-guide-email"); assert.equal(b.get("wants"), "gift_guide");
  assert.equal(b.get("gift_guide_url"), "https://www.rallytakesthetrain.com/best-christmas-gifts-for-kids"); assert.equal(b.get("decorations_url"), "https://www.rallytakesthetrain.com/gift-guides/best-christmas-decorations");
  assert.equal(b.get("page"), "/california-events/los-angeles/best-christmas-activities"); assert.equal(b.get("page_type"), "guide"); assert.equal(b.get("lang"), "en"); assert.equal(b.get("consent"), PASSPOP_CONSENT); assert.ok(b.get("lead_id") && b.get("submitted_at"));
  assert.equal(card.querySelector("h2").textContent, "Check your inbox."); assert.equal(card.querySelector(".rpp-to").textContent, "mom@example.com.");
  assert.equal(card.querySelector("a.rpp-go").getAttribute("href"), "/best-christmas-gifts-for-kids");
  assert.equal(w.localStorage.getItem("rpp-email"), "1"); assert.ok(+w.localStorage.getItem("rpp-until") - Date.now() > 29 * 864e5);
  assert.ok(w.__ev.some((e) => e[1] === "passpop_email")); assert.ok(!w.__ev.some((e) => e[1] === "generate_lead"), "generate_lead makes a header script send them to Christmas Live");
  assert.ok(!w.__ev.some((e) => e[1] === "passpop_click"), "sending is not a link click");
  card.querySelector(".rpp-no").click(); assert.ok(!card.classList.contains("on")); w.close(); }
{ // a robot that fills the hidden field: thanked, nothing sent
  const { w, card, sent } = await asking(); const f = card.querySelector(".rpp-f"); f.querySelector(".rpp-i").value = "a@b.co"; f.querySelector(".rpp-hp").value = "x"; submit(w, f);
  assert.equal(sent.length, 0); assert.equal(card.querySelector("h2").textContent, "Check your inbox."); w.close(); }
{ // already gave an address, or said no thanks this month: closing just closes
  for (const k of ["rpp-email", "rpp-asked"]) { const { w, card } = await run({ before: (w) => w.localStorage.setItem(k, k === "rpp-email" ? "1" : String(Date.now())) }); card.querySelector(".rpp-no").click(); assert.ok(!card.classList.contains("on"), k); assert.ok(!w.__ev.some((e) => e[1] === "passpop_ask_view")); w.close(); } }
console.log("passpop email ok");
