// The checking popup's email path (trCheckPop, Dec 13 2026) and the email's booking link (trGoPage).
// Run: node test/popemail.test.mjs
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import * as TR from "../src/trains.js";

const NOW = new Date("2026-12-13T12:00:00-05:00").getTime();
const RealDate = Date;
globalThis.Date = class extends RealDate { constructor(...a) { super(...(a.length ? a : [NOW])); } static now() { return NOW; } };
let n = 0; const ok = (m) => { n++; console.log("ok", m); };

const BOOK = "https://fareharbor.com/embeds/book/brscenic/items/668055/?asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd&full-items=yes&flow=no";
const ride = { id: "ga-blueridge", name: "Holiday Express at Blue Ridge Scenic Railway", town: "Blue Ridge", railroad: "Blue Ridge Scenic Railway", st: "GA", state: "georgia", tz: "-05:00", page: "/christmas-train-rides/georgia/holiday-express-blue-ridge", fhdn: true, book: BOOK, fh_open: 3, fh_next: "2026-12-19", fh_at: NOW - 18 * 6e4, dates: ["2026-12-19", "2026-12-20", "2026-12-21"], exact: true, start: "2026-12-19", end: "2026-12-21", times: ["10:00"], sold_out: false, few_left: false };
const day = "2026-12-13";
const html = TR.trCheckPop(ride, day);
assert.ok(html.includes('data-cp-em hidden'), "email block ships hidden");
assert.ok(html.includes("Not ready yet? Email me this link"));
assert.ok(html.includes("Also tell me when 2027 Christmas trains open"));
assert.ok(!/<input[^>]*data-cp-2027[^>]*checked/.test(html), "2027 box starts unticked");
assert.ok(html.includes(`href="${BOOK.replace(/&/g, "&amp;")}"`), "booking button keeps the referral link");
assert.ok(!/[–—!]|\bmagical\b/i.test(html.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>|<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/g, " ")), "page voice: no dashes, no exclamation marks");
ok("popup html: email path hidden until the test arm opens it, 2027 box unticked, referral link unchanged");

async function run(search, act) {
  const posts = [], evs = [];
  const dom = new JSDOM(`<!doctype html><html><body><main>page</main>${html}</body></html>`, { url: "https://www.rallytakesthetrain.com" + ride.page + search, runScripts: "dangerously", pretendToBeVisual: true,
    beforeParse(w) { w.fetch = (u, o) => { posts.push({ u, b: new w.URLSearchParams(o.body) }); return Promise.resolve({}); }; w.__rttEv = (nm, x) => evs.push([nm, { ...x }]); w.matchMedia = () => ({ matches: true }); w.requestAnimationFrame = (f) => setTimeout(f, 0); } });
  const w = dom.window; await new Promise((r) => setTimeout(r, 2600));
  const P = w.document.getElementById("rtt-cp");
  await act(w, P, posts);
  await new Promise((r) => setTimeout(r, 120));
  return { w, P, posts, evs };
}
// Dec 15 2026 (Matt: mobile and ADA): screen readers hear the checks and the result, the dialog is named by the result,
// focus lands on the booking button, no "seats checked" age line
{ const { w, P } = await run("?gclid=x&rtt_ab=control", async () => {});
  const box = P.querySelector(".rtt-cp__box"), live = P.querySelector("[data-cp-live]");
  assert.equal(live.getAttribute("role"), "status"); assert.equal(live.getAttribute("aria-live"), "polite");
  assert.ok(/Seats (are open|open for now)/.test(live.textContent) && /Days with open seats/.test(live.textContent) && /Book now/.test(live.textContent), "result read out: " + live.textContent);
  assert.equal(box.getAttribute("aria-labelledby"), "rtt-cp-h2", "dialog named by the result heading");
  assert.equal(P.parentNode, w.document.body, "opens at the end of body, above every site bar");
  assert.equal(w.document.activeElement, P.querySelector(".rtt-cp__go"), "focus on the booking button");
  assert.ok(!P.querySelector("[data-cp-age]") && !/Seats checked with the railroad/.test(P.textContent), "no seats checked line");
  assert.ok([].every.call(P.querySelectorAll(".rtt-cp__steps li"), (li) => / done$/.test(li.getAttribute("aria-label") || "")), "each finished check says done");
  ok("check pop a11y: steps and result announced, dialog renamed, focus on the button, no age line"); }
// Dec 15 2026: a ride's own recommended seat or car (cp_rec) shows after the checks; other rides show none
{ assert.ok(!TR.trCheckPop(ride, day).includes(`class="rtt-cp__pick"`), "none by default");
  const h = TR.trCheckPop({ ...ride, story: { cp_rec: { name: "Private Lounge Adirondack Lodge", why: "It is your own cozy lounge at the back of the train." } } }, day);
  assert.ok(h.includes("We recommend the <b>Private Lounge Adirondack Lodge</b> for this train. It is your own cozy lounge at the back of the train.") && !/for this train:/.test(h) && h.includes("Santa&rsquo;s pick"));
  assert.ok(h.indexOf("class=\"rtt-cp__pick\"") > h.indexOf("class=\"rtt-cp__go\""), "under the booking button");
  const dn = h.slice(h.indexOf("data-cp-done"));
  assert.ok(dn.indexOf("rtt-cp__tiles") < dn.indexOf("class=\"rtt-cp__urg") && dn.indexOf("class=\"rtt-cp__urg") < dn.indexOf("class=\"rtt-cp__go\""), "tiles, urgency, then the button");
  assert.ok(!/Live prices and seat-by-seat availability/.test(h), "no repeat line");
  assert.ok(TR.trCheckPop({ ...ride, cp_rec: { name: "Table Car", why: "It seats four." } }, day).includes("We recommend the <b>Table Car</b> for this train. It seats four."), "picks.json pick (cp_rec on the ride)");
  assert.ok(TR.trCheckPop({ ...ride, cp_rec: { text: "Stop by the open-air photo area." } }, day).includes('<p class="rtt-cp__pkt">Stop by the open-air photo area.</p>'), "a pick in Matt's own words");
  ok("check pop: per-ride recommendation after the checks"); }
// Dec 15 2026: Text a friend opens the messages app with the train's name, the line Matt wrote and the address
{ assert.ok(TR.trCheckPop(ride, day).includes(`class="rtt-cp__txt"`), "on by default"); assert.ok(!TR.trCheckPop({ ...ride, story: { cp_text: false } }, day).includes(`class="rtt-cp__txt"`), "a story can turn it off");
  const h = TR.trCheckPop({ ...ride, story: { cp_text: true }, museum_address: { streetAddress: "9 Railroad Place", addressLocality: "Corinth", addressRegion: "NY", postalCode: "12822" } }, day);
  const href = ((h.match(/class="rtt-cp__txt" href="([^"]+)"/) || [])[1] || "").replace(/&amp;/g, "&");
  assert.ok(href.startsWith("sms:?&body="), href);
  const body = decodeURIComponent(href.slice("sms:?&body=".length));
  assert.ok(/^Should we book the .+\? It looks like a magical way to celebrate Christmas\./.test(body) && body.includes("Here is the address of where the train is: 9 Railroad Place, Corinth, NY 12822"), body);
  assert.ok(h.indexOf(`class="rtt-cp__txt"`) > h.indexOf("data-cp-em"), "below Not ready yet");
  const h2 = TR.trCheckPop({ ...ride, cp_addr: "242 East Main Street, Thomaston, CT 06787", museum_address: { streetAddress: "1 Wrong St", addressLocality: "X", addressRegion: "NY" } }, day);
  assert.ok(decodeURIComponent(((h2.match(/class="rtt-cp__txt" href="([^"]+)"/) || [])[1] || "").replace(/&amp;/g, "&")).includes("where the train is: 242 East Main Street, Thomaston, CT 06787"), "the FareHarbor meeting point wins");
  ok("check pop: text a friend link with the train, the line and the address"); }
// Dec 15 2026: the popup, its styles and script move to the top of <body> so it shows before the rest of the page
{ const pg = `<html><head></head><body class="b"><header>H</header><main><p>x</p>${html}<footer>F</footer></main></body></html>`, o = TR.trCpFirst(pg);
  assert.ok(o.startsWith('<html><head></head><body class="b"><div class="rtt-cp" id="rtt-cp"') && o.indexOf("<header>") > o.indexOf('id="rtt-cp-js"') && o.length === pg.length, "moved whole to the top of body");
  assert.equal(TR.trCpFirst("<html><body><p>no popup</p></body></html>"), "<html><body><p>no popup</p></body></html>");
  ok("check pop: placed at the top of body"); }
// HTMLElement.offsetParent is null in jsdom; the focus trap is not under test here
const names = (evs) => evs.map((e) => e[0]);

{ const { P, evs } = await run("?gclid=x&rtt_ab=control", async () => {});
  assert.equal(P.hidden, false); assert.equal(P.querySelector("[data-cp-em]").hidden, true, "control arm shows no email path");
  assert.equal(evs.find((e) => e[0] === "check_pop_view")[1].popup_test, "control");
  ok("control arm: plain popup, popup_test=control on its events"); }

{ const { P, posts, evs } = await run("?gclid=x&rtt_ab=email", async (w, P, posts) => {
    assert.equal(P.querySelector("[data-cp-em]").hidden, false);
    P.querySelector("[data-cp-later]").click();
    assert.equal(P.querySelector("[data-cp-form]").hidden, false);
    const i = P.querySelector("#rtt-cp-e"); i.value = "not-an-email";
    P.querySelector("[data-cp-form]").dispatchEvent(new w.Event("submit", { cancelable: true }));
    assert.equal(i.getAttribute("aria-invalid"), "true"); assert.equal(posts.length, 0, "a bad email posts nothing");
    i.value = "parent@example.com"; P.querySelector("[data-cp-2027]").checked = true;
    P.querySelector("[data-cp-form]").dispatchEvent(new w.Event("submit", { cancelable: true }));
  });
  assert.equal(posts.length, 1); const b = posts[0].b;
  assert.equal(posts[0].u, "https://hooks.zapier.com/hooks/catch/29219243/49kh13v/");
  assert.equal(b.get("email"), "parent@example.com"); assert.equal(b.get("ride_id"), "ga-blueridge"); assert.equal(b.get("wants_next_season"), "yes");
  assert.equal(b.get("list"), "christmas-train-alerts"); assert.equal(b.get("book_link"), "https://www.rallytakesthetrain.com/christmas-train-rides/go/ga-blueridge?src=email");
  assert.equal(b.get("ride_page"), "https://www.rallytakesthetrain.com" + ride.page); assert.equal(b.get("trigger"), "link"); assert.equal(b.get("source"), "ride popup email link");
  assert.equal(P.querySelector("[data-cp-sent]").hidden, false); assert.equal(P.hidden, false, "popup stays open with the booking button");
  const nm = names(evs); for (const e of ["check_pop_email_open", "check_pop_email_error", "check_pop_email_submit"]) assert.ok(nm.includes(e), e);
  assert.ok(!nm.includes("generate_lead"), "no generate_lead: it opens the lose the ads offer");
  assert.equal(evs.find((e) => e[0] === "check_pop_email_submit")[1].optin_next_season, "yes");
  ok("email arm: link opens the form, bad email blocked, good email posts ride, link and 2027 choice to Zapier, GA4 events fire"); }

{ const { P, posts, evs } = await run("?gclid=x&rtt_ab=email", async (w, P) => {
    P.querySelector(".rtt-cp__x").click();
    assert.equal(P.hidden, false, "first close asks instead of closing"); assert.ok(P.classList.contains("is-ask"));
    assert.ok(P.querySelector("[data-cp-ask]").textContent.startsWith("Not ready to book?"));
    P.querySelector(".rtt-cp__x").click();
  });
  assert.equal(P.hidden, true, "second close closes"); assert.equal(posts.length, 0);
  const nm = names(evs); assert.ok(nm.includes("check_pop_close_ask")); assert.equal(evs.find((e) => e[0] === "check_pop_email_open")[1].trigger, "close"); assert.ok(nm.includes("check_pop_close"));
  ok("email arm: closing asks once for the email, closing again closes"); }

{ const { posts } = await run("?gclid=x&rtt_ab=email", async (w, P) => {
    P.querySelector("[data-cp-later]").click(); P.querySelector("#rtt-cp-e").value = "bot@example.com"; P.querySelector("input[name=website]").value = "spam";
    P.querySelector("[data-cp-form]").dispatchEvent(new w.Event("submit", { cancelable: true })); });
  assert.equal(posts.length, 0); ok("a filled bot trap field posts nothing"); }

{ const { P } = await run("", async () => {}); assert.equal(P.hidden, true); ok("no ad click: no popup"); }

{ const r = TR.trGoPage(ride, "email", false); const h = await r.text();
  assert.equal(r.headers.get("x-robots-tag"), "noindex, nofollow");
  assert.ok(h.includes('"email_link_click"') && h.includes(JSON.stringify(BOOK)), "counts the click, then the referral link");
  assert.ok(h.includes(`url=${BOOK.replace(/&/g, "&amp;")}`), "refresh fallback carries the referral link");
  const s = TR.trGoPage({ ...ride, fh_open: 0 }, "email", false); assert.equal(s.status, 302); assert.equal(s.headers.get("location"), "https://www.rallytakesthetrain.com" + ride.page + "?src=email");
  const u = TR.trGoPage(null, "email", false); assert.equal(u.status, 302); assert.equal(u.headers.get("location"), "https://www.rallytakesthetrain.com/christmas-train-rides");
  ok("go link: counts the click and goes to the referral link; nothing left to book goes to the ride page; unknown ride to the hub"); }


{ const { P, evs } = await run("?gclid=x", async () => {});
  assert.equal(P.querySelector("[data-cp-em]").hidden, false, "no A/B: every ad visitor gets the email path");
  assert.equal(evs.find((e) => e[0] === "check_pop_view")[1].popup_test, "email");
  ok("no test split: the email path shows for every ad visitor"); }

{ const box = TR.trEmailBox(ride, day);
  assert.ok(box.includes('id="tr-email"') && box.includes("Not ready to book yet?") && box.includes("Also tell me when 2027 Christmas trains open"));
  assert.ok(!/<input[^>]*data-eb-2027[^>]*checked/.test(box), "2027 box unticked");
  assert.equal(TR.trEmailBox({ ...ride, fh_open: 0 }, day), "", "no open days: no box");
  assert.equal(TR.trEmailBox({ ...ride, fhdn: false }, day), "", "no referral link: no box");
  const posts = [], evs = [];
  const dom = new JSDOM(`<!doctype html><html><body>${box}</body></html>`, { url: "https://www.rallytakesthetrain.com" + ride.page, runScripts: "dangerously",
    beforeParse(w) { w.fetch = (u, o) => { posts.push({ u, b: new w.URLSearchParams(o.body) }); return Promise.resolve({}); }; w.__rttEv = (nm, x) => evs.push([nm, { ...x }]); } });
  const w = dom.window, B = w.document.getElementById("tr-email"), F = B.querySelector("form");
  F.querySelector("input[type=email]").value = "nope"; F.dispatchEvent(new w.Event("submit", { cancelable: true }));
  assert.equal(posts.length, 0);
  F.querySelector("input[type=email]").value = "parent@example.com"; F.dispatchEvent(new w.Event("submit", { cancelable: true }));
  assert.equal(posts.length, 1); const b = posts[0].b;
  assert.equal(b.get("gate_version"), "cp-email-1", "the zap's filter lets it through"); assert.equal(b.get("trigger"), "page_box");
  assert.equal(b.get("wants_next_season"), "no"); assert.equal(b.get("list"), "christmas-train-link");
  assert.equal(b.get("book_link"), "https://www.rallytakesthetrain.com/christmas-train-rides/go/ga-blueridge?src=email");
  assert.equal(B.querySelector(".rtt-eb__ok").hidden, false); assert.equal(F.hidden, true);
  const nm = evs.map((e) => e[0]); assert.ok(nm.includes("ride_email_submit") && nm.includes("ride_email_error")); assert.ok(!nm.includes("generate_lead"));
  ok("ride page box: shows only while the referral link has open days, posts the booking link to the zap, no generate_lead"); }

{ const box = TR.trShareBox(ride, day);
  assert.ok(box.includes('id="tr-share"') && box.includes("Booking with someone else?") && box.includes("Send it to them"));
  for (const k of ["sms", "email", "whatsapp", "facebook", "x", "threads", "pinterest", "reddit", "linkedin", "telegram", "copy"]) assert.ok(box.includes(`data-sh="${k}"`), k);
  assert.ok(box.includes("https://hooks.zapier.com/hooks/catch/29219243/4rxgqhk/"), "posts to the share zap");
  assert.ok(!box.includes("__SHARE_HOOK__"));
  assert.ok(box.indexOf("rtt-shb-css") < box.indexOf('id="tr-share"'), "styles come before the box, so it never paints unstyled (layout shift)");
  assert.ok(!box.includes(`data-sh="messenger"]').hidden=false`), "Messenger is shown by CSS, not by script after load");
  assert.equal(TR.trShareBox({ ...ride, fh_open: 0 }, day), "", "no open days: no share box");
  assert.equal(TR.trShareBox({ ...ride, fhdn: false }, day), "", "no referral link: no share box");
  const posts = [], evs = [], opened = [];
  const dom = new JSDOM(`<!doctype html><html><body>${box}</body></html>`, { url: "https://www.rallytakesthetrain.com" + ride.page, runScripts: "dangerously",
    beforeParse(w) { w.fetch = (u, o) => { posts.push({ u, b: new w.URLSearchParams(o.body) }); return Promise.resolve({}); }; w.__rttEv = (nm, x) => evs.push([nm, { ...x }]); w.open = (h) => { opened.push(h); return {}; }; } });
  const w = dom.window, B = w.document.getElementById("tr-share"), F = B.querySelector("form");
  B.querySelector('[data-sh="facebook"]').click();
  assert.ok(opened[0].startsWith("https://www.facebook.com/sharer/sharer.php?u=") && decodeURIComponent(opened[0]).includes("utm_source=share&utm_medium=facebook"));
  F.querySelector("#rtt-sh-to").value = "nope"; F.dispatchEvent(new w.Event("submit", { cancelable: true }));
  assert.equal(posts.length, 0);
  F.querySelector("#rtt-sh-to").value = "friend@example.com"; F.querySelector("#rtt-sh-nm").value = "Matt<b>";
  F.dispatchEvent(new w.Event("submit", { cancelable: true }));
  assert.equal(posts.length, 1); const b = posts[0].b;
  assert.equal(posts[0].u, "https://hooks.zapier.com/hooks/catch/29219243/4rxgqhk/");
  assert.equal(b.get("gate_version"), "cp-share-1", "the share zap's filter lets it through");
  assert.equal(b.get("from_name"), "Mattb", "name is cleaned");
  assert.equal(b.get("book_link"), "https://www.rallytakesthetrain.com/christmas-train-rides/go/ga-blueridge?src=share_email");
  assert.equal(B.querySelector(".rtt-sh__ok").hidden, false);
  F.querySelector("#rtt-sh-to").value = "x@example.com"; F.querySelector("input[name=website]").value = "bot";
  F.dispatchEvent(new w.Event("submit", { cancelable: true }));
  assert.equal(posts.length, 1, "bot trap: no post");
  const nm = evs.map((e) => e[0]); assert.ok(nm.includes("ride_share") && nm.includes("ride_share_email_error")); assert.ok(!nm.includes("generate_lead"));
  ok("share box: shows only while seats are open, share links carry utm, friend email posts to the share zap, no generate_lead"); }

// Dec 14 2026 (Seashore Lines): a ride booked by day lists each open day, each opening that day's own listing
{ const L = (i) => `https://fareharbor.com/embeds/book/capemayseashorelines/items/${i}/calendar/2026/12/?selected-items=171112,171108,564841`;
  const sea = { ...ride, id: "nj-cape-may-county", book: L(564841), book_days: { "2026-12-12": [L(171112), "Santa Express, Tuckahoe"], "2026-12-18": [L(564841), "Santa Starlight Express, Richland"], "2026-12-19": [L(171112), "Santa Express, Tuckahoe"], "2026-12-20": [L(171108), "Santa Express, Richland"] } };
  const h = TR.trCheckPop(sea, day), hrefs = [...h.matchAll(/class="rtt-cp__day" href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, "&"));
  assert.deepEqual(hrefs, [L(564841), L(171112), L(171108)], "one link per open day, past days left out");
  assert.ok(h.includes("Santa Starlight Express, Richland"));
  assert.ok(!TR.trCheckPop(ride, day).includes(`class="rtt-cp__day"`), "other rides keep the single button");
  ok("check pop: a ride booked by day lists each open day with its own listing"); }

// Dec 15 2026 (Corinth demo): the group insight shows after the checks only on rides that turn it on, and only while
// seats are short
{ const ins = (r) => TR.trCheckPop(r, day).includes(`class="rtt-cp__ins"`);
  assert.ok(ins(ride), "on by default while seats are short"); assert.ok(!ins({ ...ride, story: { cp_insight: false } }), "a story can turn it off");
  assert.ok(ins({ ...ride, fh_open: 9 }) && TR.trCheckPop({ ...ride, fh_open: 9 }, day).includes("This train experience is trending and will sell out. Book now."), "every ride gets the trending line");
  const h = TR.trCheckPop({ ...ride, story: { cp_insight: true }, few_left: true }, day);
  const tip = (h.match(/<p class="rtt-cp__inst">([^<]*)<\/p>/) || [])[1] || "", nm = (h.match(/data-name="([^"]*)"/) || [])[1] || "";
  assert.equal(tip, `Seats on the ${nm} are going fast. Book your whole family in one reservation now so that you can all sit together to experience the magic of the ${nm}.`, tip);
  assert.ok(!/Blue Ridge\b/.test(tip) || /Blue Ridge/.test(nm), "train name, not the town");
  assert.ok(h.lastIndexOf("rtt-cp__ins\"") > h.indexOf("class=\"rtt-cp__go\""), "after the checks, under the booking button");
  const w = h.slice(h.indexOf("data-cp-wait"), h.indexOf("data-cp-done"));
  assert.ok(w.indexOf("rtt-cp__ins") > -1 && w.indexOf("rtt-cp__ins") < w.indexOf("rtt-cp__steps"), "also shown during the checks, above the step list");
  assert.ok(h.includes("Seats open for now</h2>") && h.includes("This train experience is trending and will sell out. Book now."), "result and urgency lines");
  assert.ok(TR.trCheckPop({ ...ride, fh_open: 9, story: { cp_insight: false } }, day).includes("Seats are open</h2>"), "a story can turn it off");
  ok("check pop insight: opt-in per ride, only when seats are short, after the checks"); }

console.log(`popemail: ${n} checks passed`);
