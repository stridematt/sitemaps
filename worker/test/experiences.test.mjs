// /experiences hub (src/experiences.js): what it prints, what it leaves out, and that it stays out of Google.
import assert from "node:assert/strict";
import * as X from "../src/experiences.js";

const NOW = Date.parse("2026-12-10T19:00:00Z");
const base = "2026-12-01";
const mask = "0".repeat(8) + "1".repeat(30) + "0".repeat(52); // open Dec 9 to Jan 7
const row = (id, o = {}) => ({
  id, provider: "fareharbor", name: "Exp " + id, operator: "op" + id, place: "Austin", cc: "US", region: "TX", lat: 30.3, lng: -97.7, tz: "America/Chicago",
  city_path: "/texas-events/austin/best-christmas-activities", kinds: "lights", ages: "All ages", duration: "1 hour", basis: "person",
  price_text: "$45 a person", currency: "USD", blurb: "A one-hour boat ride past the lakeside estates and the bridge lights.", image: "",
  cta: "", tier: "reviewed", base, mask, open_days: 30, price_low: 45, checked_at: "2026-12-10T18:00:00Z", fails: 0, pstatus: "on", pfails: 0, ...o,
});
const rows = [];
for (let i = 0; i < 260; i++) rows.push(row("fareharbor:a:" + i, { kinds: ["lights", "santa", "water", "craft", "show", "walk", "animals"][i % 7], operator: "op" + i }));
rows.push(row("fareharbor:t:1", { name: "Santa Express Train", kinds: "santa train" }));
rows.push(row("fareharbor:n:1", { name: "Summer Kayak", kinds: "water nonxmas" }));
rows.push(row("fareharbor:b:1", { name: "No Blurb Tour", blurb: "", tier: "auto" }));
rows.push(row("fareharbor:s:1", { name: "Stale Tour", checked_at: "2026-12-08T00:00:00Z" }));

const D = X.shape(rows, [{ offer_id: "fareharbor:a:3", n: 9 }], NOW);
const ids = new Set(D.all.map((o) => o.id));
assert.ok(!ids.has("fareharbor:t:1"), "trains never appear");
assert.ok(!ids.has("fareharbor:n:1"), "nonxmas never appears");
assert.ok(!ids.has("fareharbor:s:1"), "stale availability is dropped");
assert.equal(D.trains, 1);

const M = X.expModel(D);
const body = X.bodyHtml(M);
assert.ok(!/No Blurb Tour/.test(body), "listings without our blurb are not printed");
assert.ok(!/Santa Express Train/.test(body));
assert.equal((body.match(/<h1/g) || []).length, 1);
assert.ok(body.includes('href="/christmas-train-rides"'), "links to the trains guide");
assert.ok(body.includes('href="/texas-events/austin/best-christmas-activities"'), "links to city guides");
assert.ok(body.includes('>More in Austin</a>'), "every card links its city guide");
assert.ok(/<details class="rx-grp"><summary><b>Texas<\/b>/.test(body), "directory groups US guides by state");
assert.ok(/<details class="rx-dirf"><summary><span><b>United States<\/b><small>\d+ states? · \d+ cit(y|ies) · [\d,]+ experiences/.test(body), "city directory folded: United States");
assert.ok(!/<details class="rx-dirf" open/.test(body), "city directory starts closed");
assert.ok(/<details class="rx-dirf rx-q1"><summary><h3>/.test(body), "FAQ: collapsible questions");
assert.ok(!/Are Christmas train rides on this page/.test(body) && /What is the best Christmas experience for kids\?/.test(body), "FAQ points to Christmas trains, the number 1 pick");
assert.ok(/experiences by city:<\/p>/.test(body), "each section lists its top cities");
assert.ok(/rel="sponsored nofollow noopener"/.test(body));
assert.ok(!/[–—]|!\s|magical/i.test(body.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "")), "voice: no dashes, exclamation marks or 'magical'");
assert.equal(M.picks[0].id, "fareharbor:a:3", "picks lead with real clicks");
assert.equal(X.guideName("/georgia-events/athens/best-christmas-activities"), "Athens, Georgia");
assert.equal(X.guideName("/christmas-events/natal-com-criancas-lisboa"), "Lisbon");
const ld = JSON.parse(X.ldJson(M, "https://www.rallytakesthetrain.com/experiences").replace(/^<script[^>]*>|<\/script>$/g, ""));
const G = ld["@graph"], trips = G.filter((g) => g["@type"] === "TouristTrip"), lists = G.filter((g) => g["@type"] === "ItemList");
const shownIds = [...body.matchAll(/<article class="rx-card" id="([^"]+)"/g)].map((m) => m[1]);
assert.deepEqual(trips.map((t) => t["@id"].split("#")[1]).sort(), [...new Set(shownIds)].sort(), "one TouristTrip per experience printed, and no others");
assert.ok(G.some((g) => g["@type"] === "FAQPage") && G.some((g) => g["@type"] === "CollectionPage"));
assert.equal(lists[0]["@id"].split("#")[1], "list-picks");
for (const l of lists) for (const li of l.itemListElement) assert.ok(trips.some((t) => t["@id"] === li.item["@id"]), "every list item resolves to a node");
for (const t of trips) {
  assert.ok(t.name && t.description && t.offers && t.offers.url.includes("/__rtt/book/") && t.offers.availabilityStarts, "name, description and an offer with a date");
  assert.ok([t.offers.price, t.offers.lowPrice, t.offers.highPrice].every((p) => p == null || /^\d+(\.\d+)?$/.test(p)), "numeric prices");
  assert.ok(body.includes(t.name.replace(/&/g, "&amp;")) && body.includes(t.offers.description), "marked up facts are visible on the page");
  assert.ok(body.includes(`By ${t.provider.name}`), "operator is visible");
}
assert.ok(!trips.some((t) => /Train/.test(t.name)));
// Dec 10 2026: ads and folded sections
assert.equal((body.match(/data-id="viator-banner"/g) || []).length, M.season.on ? 2 : 3, "Viator: one 728x90 under the search and the left 120x600 rail; in season the right rail is our booking panel");
if (M.season.on) assert.ok(/<aside class="rx-rail rx-rail--r rx-rp"/.test(body) && /data-rx-book="exp_rail"/.test(body) && /data-rx-hotel-go="rail"/.test(body), "right rail: soonest picks and the hotel offer");
assert.equal((body.match(/banners\/banners\.js/g) || []).length, 1, "Viator script once");
assert.ok(!/<ins class="adsbygoogle"/.test(body.replace(/<script[\s\S]*?<\/script>/g, "")), "AdSense units are added only when a section is opened");
assert.ok(/<details class="rx-d" data-rx-sec="lights">/.test(body), "type sections are folded");
assert.ok(/<li data-w="[a-z ]*" data-a="[a-z ]*" data-d="\d{4}-\d\d-\d\d" data-p="\d*"><article class="rx-card"/.test(body), "cards carry when, who, next date and price for the filters and sorts");
assert.ok(/data-rx-w="w"/.test(body) && /data-rx-a="date"/.test(body), "filter buttons");
assert.equal(X.priceText({ price_text: "", price_low: 51, currency: "EUR", basis: "person" }), "From €51 a person");
assert.equal(X.audience({ ages: "Adults 21 and up", price_text: "", name: "Lights, Bites & Drinks" }, new Set(["lights"])), "date");
assert.ok(X.audience({ ages: "All ages", price_text: "$45 a person", name: "x" }, new Set(["lights"])).includes("little"));
assert.equal(X.whenFlags("2026-12-10", ["2026-12-12", "2026-12-26"]), "w x c a");
assert.ok(X.markdown(M).startsWith("# "));

// Serving: noindex while EXP_INDEXABLE is false, slash redirect, markdown twin, thin data falls through.
const shell = '<html><head><title>x</title><link rel="canonical" href="https://www.rallytakesthetrain.com/our-story"/><meta name="description" content="x"></head><body><main id="page" class="container">old</main></body></html>';
globalThis.caches = { default: { match: async () => null, put: async () => {} } };
globalThis.fetch = async () => new Response(shell, { headers: { "content-type": "text/html" } });
const mdShell = (h, o) => h.replace(/<title>[^<]*<\/title>/, `<title>${o.title}</title>`).replace("</head>", o.ld + "</head>").replace(/<main id="page"[^>]*>[\s\S]*<\/main>/, `<main id="page">${o.body}</main>`);
const db = (r) => ({ prepare: (q) => ({ bind() { return this; }, all: async () => ({ results: /offer_clicks/.test(q) ? [] : r }) }) });
const ctx = { waitUntil() {} };
const realNow = Date.now; Date.now = () => NOW;
try {
  const req = (p) => new Request("https://www.rallytakesthetrain.com" + p);
  let r = await X.expServe(req("/experiences"), { OFFERS_DB: db(rows) }, ctx, { mdShell });
  let t = await r.text();
  assert.equal(r.status, 200);
  assert.ok(t.includes('id="train"') && t.includes("Our number 1 pick") && t.includes('href="/christmas-train-rides"') && t.includes("data-rx-train-out"), "Christmas train band");
  assert.ok(t.indexOf('id="train"') > t.indexOf("data-rx-filt") && t.indexOf('id="train"') < t.indexOf('id="near"'), "band sits between the filters and near you");
  assert.ok(t.includes("fetch('/christmas-train-rides/near.json'"), "state trains load from the trains near.json");
  assert.ok(t.includes("ga('experiences_'+p+'_paid'") && t.includes("p!=='fareharbor'&&p!=='viator'"), "GA4: experiences_fareharbor_paid / experiences_viator_paid on every booking click");
  assert.ok(!/href="https:\/\/(fareharbor|www\.viator)\.com/.test(t), "no seller link skips the tracked /__rtt/book redirect");
  assert.ok((t.match(/href="\/__rtt\/book\/[^"]+"/g) || []).every((h) => /from=exp_/.test(h)), "every booking link says where it was clicked");
  assert.ok(t.includes("data-rx-near") && t.includes("Show experiences near me") && !t.includes('class="rx-q"'), "hero: share location, not a search box");
  assert.ok(t.includes('aria-controls="near"') && t.includes("function jump(){box.hidden=false;box.scrollIntoView"), "location jumps to Near you");
  assert.ok(t.includes("data-rx-nmore") && t.includes('data-rx-clip="12" data-rx-label="near you"') && t.includes("'See all '+lis.length+' '"), "Near you: 12 cards, then See all N");
  assert.ok(t.includes("src:'experiences',hp:f.company.value,t:Math.round(performance.now())") && t.includes('name="company"'), "notify box: tagged experiences, passes the person checks");
  assert.ok(/id="rx-picks-cards" data-rx-clip="3"/.test(t) && /See all \d+ picks/.test(t), "picks: 3, then See all");
  assert.ok(!/font[^;}]*\b1[01](\.\d+)?px/.test(t.slice(t.indexOf('id="rtt-rx-css"'), t.indexOf("</style>", t.indexOf('id="rtt-rx-css"')))), "no text under 12px");
  assert.ok(/<template data-rx-tpl><ul class="rx-cards rx-cards--sec">/.test(t) && t.includes("function hydrate("), "section cards wait in a template until opened");
  { const c = X.cardHtml({ ...M.all[0], image: "AbCd123" }, "exp_test");
    assert.ok(/src="https:\/\/cdn\.filestackcontent\.com\/resize=width:640,height:360,fit:crop\/output=format:webp,quality:70\/AbCd123"/.test(c) && /srcset="[^"]*width:400[^"]*400w, [^"]*640w, [^"]*880w"/.test(c), "card photos: WebP in three widths"); }
  assert.ok(t.includes('data-rx-p="25"') && t.includes('data-rx-s="soon"') && t.includes('data-rx-s="cheap"') && t.includes("data-rx-reset"), "price chips, sort and reset");
  assert.ok(t.includes("data-rx-share") && t.includes("navigator.share"), "share button");
  assert.ok(t.includes("'Today':d===TM?'Tomorrow'"), "Today and Tomorrow tags");
  assert.ok(t.includes("data-rx-wmore") && t.includes("data-rx-top") && t.includes("data-rx-exact"), "More about this pick, back to top, exact location button");
  assert.ok(t.includes("display=optional") && t.includes('"Nunito RX"'), "fonts never shift the page");
  assert.ok(t.includes('href="https://go.stay22.com/rallytakesthetrain/kRLpE-uGPn" target="_blank" rel="sponsored nofollow noopener"') && t.includes("Need to book a hotel for Christmas?"), "hotel bar on phones, sponsored link to Stay22");
  assert.ok(t.includes('id="rtt-rx-bk" data-rtt-inline') && t.includes("window.rttBk") && t.includes("var SHEET=true") && t.includes("(min-width:1024px) and (hover:hover)"), "desktop: FareHarbor opens in the on-page booking window, tracked by the shared tracker");
  assert.ok(t.includes("data-rx-hnear") && t.includes("function deskFill("), "desktop hero column fills from Near you");
  assert.ok(t.includes("device:dv") && t.includes("'-d':'-m'"), "paid clicks carry the device, in GA4 and in the click log label");
  assert.ok(t.includes('src:local("Georgia");font-weight:100 900;size-adjust:92.6%'), "headline stand-in font sized to Fraunces (review fix)");
  assert.ok(t.includes("function hbLift(") && t.includes(".rpl-bar,ins.adsbygoogle[data-anchor-status"), "hotel bar rises above the plan bar and Google's bottom ad");
  assert.ok(/<aside class="rx-hnear" data-rx-hnear aria-labelledby="rx-h-hnear">/.test(t) && !/<aside class="rx-hnear"[^>]*hidden/.test(t), "desktop hero column is there from the first paint");
  assert.ok(t.includes("if(p==='fareharbor'&&!ev.ctrlKey"), "FareHarbor opens on the page at every screen size");
  assert.equal(X.EXP_INDEXABLE, true, "Matt asked for SEO on Dec 10: the hub is indexable");
  assert.ok(!r.headers.get("x-robots-tag"), "indexable: no noindex header");
  assert.ok(t.includes('<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">') && (t.match(/<meta name="robots"/g) || []).length === 1, "one robots tag: index, large image previews");
  assert.ok(!t.includes('content="noindex'), "indexable: no noindex meta");
  assert.ok(t.includes("Where can we have breakfast with Santa?") || !rows.some((o) => /breakfast/i.test(o.name || "")), "breakfast with Santa FAQ when the data has one");
  { const q = await X.expServe(req("/experiences?when=w"), { OFFERS_DB: db(rows) }, ctx, { mdShell });
    assert.equal(q.headers.get("x-robots-tag"), "noindex, follow", "filtered copies stay out"); }
  r = await X.expServe(req("/experiences/"), { OFFERS_DB: db(rows) }, ctx, { mdShell });
  assert.equal(r.status, 301);
  assert.equal(r.headers.get("location"), "https://www.rallytakesthetrain.com/experiences");
  r = await X.expServe(req("/experiences.md"), { OFFERS_DB: db(rows) }, ctx, { mdShell });
  assert.match(r.headers.get("content-type"), /markdown/);
  assert.equal(r.headers.get("x-robots-tag"), "noindex");
  // near you: approximate location from request.cf, never trains, one per operator, links the city guide
  const nreq = new Request("https://www.rallytakesthetrain.com/experiences/near.json");
  Object.defineProperty(nreq, "cf", { value: { latitude: "30.27", longitude: "-97.74", city: "Austin" } });
  r = await X.expServe(nreq, { OFFERS_DB: db(rows.concat(rows.slice(0, 1).map((o) => ({ ...o, id: "fareharbor:t:9", name: "Austin Santa Train", kinds: "santa train", lat: 30.27, lng: -97.74 })))) }, ctx, { mdShell });
  const nj = await r.json();
  assert.equal(r.headers.get("cache-control"), "private, max-age=600");
  assert.equal(nj.where, "Austin");
  assert.ok(nj.offers.length > 0 && nj.offers.length === Math.min(nj.n, 120), "every experience near you, not six");
  assert.equal(new Set(nj.offers.map((o) => o.book)).size, nj.offers.length, "no experience twice");
  assert.ok(!nj.offers.some((o) => /Train/.test(o.name)), "no trains near you either");
  assert.equal(nj.guide.path, "/texas-events/austin/best-christmas-activities");
  X.expReset();
  r = await X.expServe(req("/experiences"), { OFFERS_DB: db(rows.slice(0, 10)) }, ctx, { mdShell });
  assert.equal(r, null, "thin data with no last good copy falls through");
} finally { Date.now = realNow; }

{
  const h = X.noChatWidget('<html><head></head><body>x<script src="https://widgets.leadconnectorhq.com/loader.js" data-widget-id="abc" type="text/javascript"></script></body></html>');
  assert.ok(!/leadconnector/.test(h) && /chat-widget\{display:none!important\}/.test(h), "no GHL chat widget");
}
// Dec 10 2026: search snippet lengths, and the H1 says what the page is
assert.ok(X.title(M).length <= 60, "title fits Google: " + X.title(M));
assert.ok(X.describe(M).length <= 160 && /breakfast with Santa/.test(X.describe(M)), "description fits Google and names breakfast with Santa: " + X.describe(M).length);
assert.match(X.title(M), /^Christmas Experiences Near Me 20\d\d: /);
assert.ok(/<h1 class="rx-h1">Christmas Experiences to Book <em>Near You<\/em><\/h1>/.test(body));
assert.ok(!/[\u2013\u2014!]/.test(X.title(M) + X.describe(M)), "voice rule");
{ const r2 = rows.map((r, i) => i === 3 ? { ...r, ages: "Ages 13 and up" } : r);
  const M2 = X.expModel(X.shape(r2, [{ offer_id: "fareharbor:a:3", n: 99 }], NOW));
  assert.ok(!M2.picks.some((o) => o.id === "fareharbor:a:3"), "a teens-and-up listing is not a pick, however many clicks it has"); }
console.log("experiences: ok");
// Dec 10 2026: hand-picked notes (src/experience-picks.js) are facts in house voice and show on the pick card
{ const { PICK_NOTES } = await import("../src/experience-picks.js");
  for (const n of PICK_NOTES) {
    assert.ok(/^(fareharbor|viator):/.test(n.id) && n.why && n.best && n.know, n.id);
    assert.ok(!/[–—!]|magical|\$\d|€\d|£\d/i.test(n.why + n.best + n.know), "voice and no prices: " + n.id);
  }
  const id = PICK_NOTES[0].id, r3 = rows.concat([row(id, { kinds: "lights", operator: "Five Star Tours" })]);
  const M3 = X.expModel(X.shape(r3, [], NOW)), b3 = X.bodyHtml(M3);
  assert.equal(M3.picks[0].id, id, "hand picks lead, in their order");
  assert.ok(b3.includes("Why we picked it") && b3.includes("Good to know"));
  console.log("experiences picks: ok"); }
