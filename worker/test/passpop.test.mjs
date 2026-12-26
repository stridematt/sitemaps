// The pass pop-up (src/passpop.js, Dec 16 2026). Run: node test/passpop.test.mjs
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { passpopInject, PASSPOP_CARD, PASSPOP_CSS, PASSPOP_JS, PASSPOP_CFG, PASSPOP_GIFTS, PASSPOP_DECOR, PASSPOP_VARIANT, PASSPOP_ASK, PASSPOP_THANKS, PASSPOP_HOOK, PASSPOP_CONSENT, PASSPOP_HBO, PASSPOP_BTN, PASSPOP_TRIAL, PASSPOP_POST, PASSPOP_VIDEO, PASSPOP_END, PASSPOP_ASK_ON } from "../src/passpop.js";
const page = '<html><head><title>x</title></head><body><main style="height:4000px">hi</main></body></html>';

// where it goes: never on a Christmas train page (Matt: "do not show on any christmas trains pages"), nor on buying pages
for (const p of ["/christmas-train-rides", "/christmas-train-rides/pennsylvania", "/christmas-train-rides/pennsylvania/strasburg-rail-road", "/christmas-train-rides/pennsylvania/this-weekend", "/blog/christmas-train-ride-ohio", "/christmas-trains-europe", "/christmas-trains-europe/germany", "/santa-trains-uk", "/weihnachtszuege", "/adventzuege/wien", "/trains-de-noel", "/treni-di-natale", "/ad-free", "/cart", "/checkout", "/account", "/shop/x", "/privacy", "/christmas-events/organizer"])
  assert.equal(passpopInject(page, p), page, p);
for (const p of ["/", "/california-events/los-angeles/best-christmas-activities", "/christmas-events/l-a-zoo-lights-los-angeles-ca", "/christmas-events-for-kids", "/train-museums", "/christmas-live-around-the-world", "/our-story"]) {
  const o = passpopInject(page, p);
  assert.equal(o.split('id="rtt-passpop"').length, 2, p); assert.ok(o.indexOf('id="rtt-passpop-css"') < o.indexOf("</head>"));
  assert.equal(passpopInject(o, p), o, "once");
}

// Dec 24 2026: the card is the new Harry Potter series (trailer, HBO Max on Prime Video, the Hogwarts Express post, countdown)
for (const p of ["/christmas-eve-tracker", "/christmas-eve-tracker/", "/blog/how-to-watch-harry-potter"]) assert.equal(passpopInject(page, p), page, "not on the tracker or the post it links to: " + p);
assert.notEqual(passpopInject(page, "/best-christmas-gifts-for-kids"), page, "the gift guides show it now");
const card = new JSDOM(PASSPOP_CARD).window.document;
assert.equal(card.querySelector("h2").textContent, "The new Harry Potter series is now streaming");
assert.match(card.querySelector(".rpp-lv").textContent, /only on HBO Max/); assert.equal(PASSPOP_VIDEO, "5wUzpKCAD6k", "HBO Max's trailer");
{ const g = card.querySelector("a.rpp-go"); assert.equal(g.getAttribute("href"), PASSPOP_HBO); assert.equal(PASSPOP_HBO, "https://www.amazon.com/gp/video/detail/B0HR372GV7?tag=rallytakesthe-20"); assert.match(card.querySelector(".rpp-pr").textContent, /From \$10\.99 a month.*No Prime membership needed/); assert.equal(/Free Trial/.test(PASSPOP_BTN), PASSPOP_TRIAL); assert.equal(/new subscribers.*unless you cancel/.test(card.querySelector(".rpp-ds").textContent), PASSPOP_TRIAL, "the trial terms sit by the button"); assert.equal(g.target, "_blank"); assert.equal(g.rel, "sponsored noopener"); assert.ok(g.hasAttribute("data-ke-skip")); assert.match(card.querySelector(".rpp-ds").textContent, /Amazon Associate/); }
assert.equal(card.querySelector("a.rpp-free").getAttribute("href"), PASSPOP_POST); assert.equal(PASSPOP_POST, "/blog/how-to-watch-harry-potter");
assert.equal(card.querySelectorAll("a[href],button").length, 6); assert.equal(card.querySelectorAll("iframe").length, 0, "no player until the card opens");
assert.equal(PASSPOP_END, Date.parse("2027-02-08T00:00:00-08:00")); assert.equal(PASSPOP_ASK_ON, false);
// accessibility: a named, described dialog; no tiny targets
{ const dlg = card.querySelector("[role=dialog]"); assert.equal(dlg.getAttribute("aria-labelledby"), "rpp-h"); assert.ok(card.getElementById("rpp-h")); assert.ok(card.getElementById(dlg.getAttribute("aria-describedby")));
  assert.equal(card.querySelector(".rpp-x").getAttribute("aria-label"), "Close"); assert.equal(card.querySelector("img").getAttribute("alt"), "");
  for (const r of [".rpp-x{", ".rpp-go{", ".rpp-free{", ".rpp-no{"]) { const css = PASSPOP_CSS.slice(PASSPOP_CSS.indexOf(r)); assert.ok(+/(?:min-)?height:(\d+)px/.exec(css)[1] >= 44, r); }
  assert.ok(PASSPOP_CSS.includes("prefers-reduced-motion:reduce") && PASSPOP_CSS.includes("forced-colors:active") && PASSPOP_CSS.includes(":focus-visible")); }
assert.ok(!/unlimited|[–—!]|magical/i.test(card.body.textContent));
assert.equal(card.querySelector("[role=dialog]").getAttribute("aria-modal"), "true", "the gift pop-up waits for aria-modal");
assert.ok(PASSPOP_CSS.includes("html.rtt-adfree .rpp,html.rtt-kids-mode .rpp{display:none!important}"));

// how it behaves, in a browser-like page with a fast clock
async function run({ path = "/our-story", before, scroll = true, wait = 1300, ended = false, askOn = false, at = 0 } = {}) {
  const fast = PASSPOP_JS.replace(JSON.stringify(PASSPOP_CFG), JSON.stringify({ ...PASSPOP_CFG, afterSeconds: 0.2, quietSeconds: 0.2 })).replace("},1000);", "},100);").replace("END=" + PASSPOP_END, "END=" + (ended ? 1 : 9e15)).replace("ASK=false", "ASK=" + askOn).replace("SKEW=0", "SKEW=" + (at ? at - Date.now() : 0));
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
  assert.equal(view.popup_variant, PASSPOP_VARIANT); assert.equal(view.page_type, "other"); assert.equal(view.promo, "none"); assert.equal(PASSPOP_VARIANT, "hp6"); assert.ok(/^(phone|computer)$/.test(view.device)); assert.equal(view.scroll_pct, 63); assert.ok(view.time_on_page_s >= 0);
  assert.equal(w.__ev.filter((e) => e[1] === "rally_pass_pop").length, 1, "Matt's name for a view, once");
  assert.match(card.querySelector("iframe").src, /5wUzpKCAD6k\?.*autoplay=1.*&mute=1&enablejsapi=1/, "the trailer starts muted"); assert.match(card.querySelector("iframe").src, /start=17&/, "at the train"); assert.ok(!w.__ev.some((e) => e[1] === "passpop_video_play"), "starting by itself is not a play");
  assert.ok(w.__ev.some((e) => e[1] === "view_promotion" && e[2].promotion_id === "harry_potter_hbo_popup" && e[2].creative_name === PASSPOP_VARIANT));
  assert.ok(w.dataLayer.some((e) => e.event === "rpp_passpop_view" && e.popup_variant === PASSPOP_VARIANT));
  assert.ok(d.querySelector("main").hasAttribute("inert")); assert.ok(!card.hasAttribute("inert")); assert.ok(d.documentElement.classList.contains("rpp-lock")); assert.equal(d.activeElement, card.firstChild);
  card.querySelector(".rpp-no").click();
  const until = +w.localStorage.getItem("rpp-hp6-until"); assert.ok(Math.abs(until - Date.now() - 3 * 864e5) < 60000, "3 days");
  const cl = w.__ev.find((e) => e[1] === "passpop_close")[2]; assert.equal(cl.method, "not_now"); assert.ok(cl.time_open_s >= 0); assert.equal(cl.popup_variant, PASSPOP_VARIANT);
  assert.ok(!card.classList.contains("on"), "closes at once, no email question"); assert.equal(w.localStorage.getItem("rpp-hp6-closes"), "1");
  assert.ok(!d.querySelector("main").hasAttribute("inert")); assert.ok(!d.documentElement.classList.contains("rpp-lock"));
  w.close();
}
{ // the keyboard: Escape closes and counts as its own way out
  const { w, d, card } = await run(); d.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  assert.ok(!card.classList.contains("on"), "Escape closes at once, no question"); assert.ok(w.__ev.some((e) => e[1] === "passpop_close" && e[2].method === "escape")); assert.ok(!w.__ev.some((e) => e[1] === "passpop_ask_view")); assert.ok(!d.querySelector("main").hasAttribute("inert")); w.close();
}
{ // something already inert stays inert afterwards
  const { w, d, card } = await run({ before: (w, d) => { const x = d.createElement("div"); x.id = "was"; x.setAttribute("inert", ""); d.body.appendChild(x); } });
  card.querySelector(".rpp-x").click(); assert.ok(!card.classList.contains("on")); assert.ok(d.getElementById("was").hasAttribute("inert")); w.close();
}
{ const { w } = await run({ path: "/california-events/los-angeles/best-christmas-activities" }); assert.equal(w.__ev.find((e) => e[1] === "passpop_view")[2].page_type, "guide"); w.close(); }
{ const { w } = await run({ path: "/christmas-events/l-a-zoo-lights-los-angeles-ca" }); assert.equal(w.__ev.find((e) => e[1] === "passpop_view")[2].page_type, "event"); w.close(); }
// Dec 16 2026: 15 seconds, no scroll needed (was 35 seconds and a third of the page)
assert.equal(PASSPOP_CFG.afterSeconds, 5); assert.equal(PASSPOP_CFG.scroll, 0); assert.ok(PASSPOP_JS.includes("lastBusy=0,"), "Dec 26 2026: 5 seconds; the quiet time does not count from page load");
{ const { card, w } = await run({ scroll: false }); assert.ok(card && card.classList.contains("on"), "opens without scrolling"); assert.equal(w.__ev.find((e) => e[1] === "passpop_view")[2].scroll_pct, 0); w.close(); }
{ const { card, w } = await run({ path: "/christmas-train-rides/ohio" }); assert.equal(card, null, "never on a train page, even if the script were there"); w.close(); }
{ const { card, w } = await run({ before: (w, d) => d.documentElement.classList.add("rtt-adfree") }); assert.equal(card, null, "never for a pass holder"); w.close(); }
{ const { card, w } = await run({ before: (w) => w.localStorage.setItem("rpp-hp6-until", String(Date.now() + 5000)) }); assert.equal(card, null, "snoozed"); w.close(); }
{ const { card, w } = await run({ before: (w, d) => { const g = d.createElement("div"); g.setAttribute("aria-modal", "true"); g.getBoundingClientRect = () => ({ width: 300, height: 300 }); d.body.appendChild(g); } }); assert.equal(card, null, "waits while another dialog (the gift pop-up) is open"); w.close(); }
{ // the button: 30 days, and the click is counted, with which link it was
  const { w, card } = await run();
  card.querySelector(".rpp-go").addEventListener("click", (e) => e.preventDefault()); card.querySelector(".rpp-go").click();
  assert.ok(+w.localStorage.getItem("rpp-hp6-until") - Date.now() > 29 * 864e5);
  const ck = w.__ev.find((e) => e[1] === "passpop_click")[2]; for (const n of ["hbo_max_click", "affiliate_click"]) { const h = w.__ev.filter((e) => e[1] === n); assert.equal(h.length, 1, n); assert.equal(h[0][2].placement, "sitewide_popup"); assert.match(h[0][2].link_text, /^Watch (Episodes|All 8)/); } assert.equal(ck.link, "hbo_max"); assert.equal(ck.link_url, PASSPOP_HBO); assert.ok(ck.time_open_s >= 0); assert.equal(ck.page_type, "other");
  assert.ok(w.__ev.some((e) => e[1] === "select_promotion" && e[2].promotion_id === "harry_potter_hbo_popup")); assert.ok(!w.__ev.some((e) => e[1] === "passpop_close"), "a click is not a close");
  await new Promise((r) => setTimeout(r, 20)); assert.ok(!card.classList.contains("on"), "YouTube opened in a new tab, so the card goes"); assert.ok(+w.localStorage.getItem("rpp-hp6-until") - Date.now() > 29 * 864e5, "still 30 days"); assert.ok(!w.__ev.some((e) => e[1] === "passpop_close")); w.close();
}
{ // the second link: the Hogwarts Express post, a plain link, counted the same way
  const { w, card } = await run(); let nav = true;
  card.querySelector(".rpp-free").addEventListener("click", (e) => { nav = !e.defaultPrevented; e.preventDefault(); }); card.querySelector(".rpp-free").click();
  const ck = w.__ev.find((e) => e[1] === "passpop_click")[2]; assert.equal(nav, true); assert.ok(!w.__ev.some((e) => e[1] === "hbo_max_click")); assert.equal(ck.link, "hogwarts_express"); assert.equal(ck.link_url, PASSPOP_POST); w.close();
}
{ const { card, w } = await run({ path: "/christmas-eve-tracker" }); assert.equal(card, null, "not on the Express page, even if the script were there"); w.close(); }
{ const { card, w } = await run({ ended: true }); assert.equal(card, null, "over after the last episode"); w.close(); }
{ const { card, w } = await run({ before: (w) => { w.localStorage.setItem("rpp-until", String(Date.now() + 9e8)); w.localStorage.setItem("rpp-live-until", String(Date.now() + 9e8)); } }); assert.ok(card, "closing an earlier card does not hide this one"); w.close(); }
{ // reduced motion: a picture until tapped, then the player, with sound; closing takes the player away so the sound stops
  const { w, card } = await run({ before: (w) => { w.matchMedia = (q) => ({ matches: /reduced-motion/.test(q) }); } }); assert.equal(card.querySelector("iframe"), null); card.querySelector(".rpp-play img").click(); assert.ok(!/mute=1/.test(card.querySelector("iframe").src));
  const f = card.querySelector("iframe"); assert.ok(f.src.startsWith("https://www.youtube-nocookie.com/embed/" + PASSPOP_VIDEO + "?")); assert.ok(f.title); assert.ok(w.__ev.some((e) => e[1] === "passpop_video_play"));
  card.querySelector(".rpp-x").click(); assert.equal(card.querySelector("iframe"), null); w.close();
}
{ // Dec 26 2026: the words, the button and the countdown move on each Sunday (hp-week.js)
  const see = async (at, wait) => { const { w, card } = await run({ at, wait }); const q = (s) => card.querySelector(s).textContent, o = [q(".rpp-cd"), q(".rpp-n"), q(".rpp-gt")]; w.close(); return o; };
  assert.deepEqual(await see(Date.UTC(2026, 11, 26, 14)), ["Episode 3 in 8 days, 11 hours", "Episodes 1 and 2 are streaming now. Episode 3 arrives Sunday, January 3.", "Watch Episodes 1 and 2 Now"]);
  assert.equal((await see(Date.UTC(2027, 0, 4, 1) - 900, 2600))[2], "Watch Episodes 1 to 3 Now", "turns over while open");
  assert.match((await see(Date.UTC(2027, 1, 5)))[0], /^Finale in 3 days/);
}
{ // as Cloudflare builds it: nothing in the browser script needs the build's own helper
  const { build } = await import("esbuild"), b = await build({ entryPoints: [new URL("../src/passpop.js", import.meta.url).pathname], bundle: true, write: false, format: "esm", keepNames: true });
  const m = await import("data:text/javascript;base64," + Buffer.from(b.outputFiles[0].text).toString("base64")); assert.ok(!m.PASSPOP_JS.includes("__name"));
}
{ // the picture covers the player until the trailer plays, comes back when it ends, and hides YouTube's error screen
  const O = "https://www.youtube-nocookie.com", { w, card } = await run(), v = card.querySelector(".rpp-v"), f = () => card.querySelector("iframe");
  const tell = (d) => w.dispatchEvent(new w.MessageEvent("message", { origin: O, source: f().contentWindow, data: JSON.stringify(d) }));
  assert.ok(card.querySelector(".rpp-play")); assert.ok(!v.classList.contains("on")); assert.ok(card.querySelector(".rpp-snd").hidden);
  tell({ event: "infoDelivery", info: { playerState: 3 } }); assert.ok(!v.classList.contains("on"), "still loading");
  tell({ event: "infoDelivery", info: { playerState: 1 } }); assert.ok(v.classList.contains("on")); assert.equal(card.querySelector(".rpp-snd").hidden, false);
  tell({ event: "infoDelivery", info: { playerState: 0 } }); assert.ok(!v.classList.contains("on")); assert.equal(f(), null); assert.ok(card.querySelector(".rpp-snd").hidden); assert.ok(w.__ev.some((e) => e[1] === "passpop_video_end"));
  card.querySelector(".rpp-play").click(); assert.ok(!/mute=1/.test(f().src), "a tap plays with sound");
  tell({ event: "onError", info: 150 }); assert.equal(f(), null); assert.ok(!v.classList.contains("on"));
  let to = ""; w.open = (u) => { to = u; }; card.querySelector(".rpp-play").click(); assert.equal(to, "https://www.youtube.com/watch?v=" + PASSPOP_VIDEO + "&t=17s"); w.close();
}
{ const { card, w } = await run({ before: (w, d) => { const g = d.createElement("ins"); g.id = "gpt_unit_/1/x/interstitial_0"; g.getBoundingClientRect = () => ({ width: 390, height: 780 }); d.body.appendChild(g); } }); assert.equal(card, null, "waits for a full-screen ad to be closed"); w.close(); }
{ // the sound button: tells the player, then goes away
  const { w, card } = await run(); const b = card.querySelector(".rpp-snd"), said = []; b.hidden = false; card.querySelector("iframe").contentWindow.postMessage = (m) => said.push(JSON.parse(m).func || JSON.parse(m).event); b.click();
  assert.deepEqual(said, ["listening", "unMute", "seekTo", "playVideo"]); assert.ok(b.hidden); assert.ok(card.classList.contains("on")); assert.ok(w.__ev.some((e) => e[1] === "passpop_sound")); w.close();
}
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
// the question is switched off since Dec 21 2026 (PASSPOP_ASK_ON); these keep it working for when it comes back
const asking = async (opts) => { const r = await run({ ...opts, askOn: true }); r.sent = []; r.w.fetch = (u, o) => { r.sent.push({ u, body: new r.w.URLSearchParams(String(o.body)) }); return Promise.resolve({}); }; r.card.querySelector(".rpp-x").click(); return r; };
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
  assert.equal(w.localStorage.getItem("rpp-email"), "1"); assert.ok(+w.localStorage.getItem("rpp-hp6-until") - Date.now() > 29 * 864e5);
  assert.ok(w.__ev.some((e) => e[1] === "passpop_email")); assert.ok(!w.__ev.some((e) => e[1] === "generate_lead"), "generate_lead makes a header script send them to Christmas Live");
  assert.ok(!w.__ev.some((e) => e[1] === "passpop_click"), "sending is not a link click");
  card.querySelector(".rpp-no").click(); assert.ok(!card.classList.contains("on")); w.close(); }
{ // a robot that fills the hidden field: thanked, nothing sent
  const { w, card, sent } = await asking(); const f = card.querySelector(".rpp-f"); f.querySelector(".rpp-i").value = "a@b.co"; f.querySelector(".rpp-hp").value = "x"; submit(w, f);
  assert.equal(sent.length, 0); assert.equal(card.querySelector("h2").textContent, "Check your inbox."); w.close(); }
{ // already gave an address, or said no thanks this month: closing just closes
  for (const k of ["rpp-email", "rpp-asked"]) { const { w, card } = await run({ askOn: true, before: (w) => w.localStorage.setItem(k, k === "rpp-email" ? "1" : String(Date.now())) }); card.querySelector(".rpp-no").click(); assert.ok(!card.classList.contains("on"), k); assert.ok(!w.__ev.some((e) => e[1] === "passpop_ask_view")); w.close(); } }
console.log("passpop email ok");
