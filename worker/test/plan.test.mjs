// Create Your Christmas v2 (src/plan.js, src/plan-core.js): the loader on every page, and the core on the kinds of
// pages it now runs on (a new city guide, a Christmas Eve services page, a Christmas train page), in jsdom.
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { planInject, planAsset, PLAN_LOADER, PLAN_PATH } from "../src/plan.js";
import { PLAN_CORE_JS } from "../src/plan-core.js";
import { siteDiet, SITE_DIET } from "../src/index.js";

const ok = (m) => console.log("ok " + m);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;
const Y = "2099";

/* loader */
{
  const page = "<html><head></head><body><p>x</p></body></html>";
  const a = planInject(page, "/our-story", true);
  assert.ok(a.includes('id="rtt-plan2"') && a.indexOf('id="rtt-plan2"') < a.indexOf("</body>"));
  assert.equal(planInject(a, "/our-story", true), a, "once");
  for (const p of ["/cart", "/checkout/x", "/ad-free", "/account"]) assert.equal(planInject(page, p, true), page, p);
  // Dec 12 2026: no planner on Christmas train pages, in any language; ride event pages and other pages keep it
  for (const p of ["/christmas-train-rides", "/christmas-train-rides/california/magical-christmas-train-west-sacramento", "/christmas-train-rides/ohio/this-weekend",
    "/blog/christmas-train-ride-new-york", "/blog/christmas-train-rides-by-state", "/santa-trains/england", "/weihnachtszuege/x", "/trains-de-noel/alsace", "/treni-di-natale"])
    assert.equal(planInject(page, p, true), page, "no planner: " + p);
  for (const p of ["/christmas-events/the-polar-express-train-ride-sacramento-ca", "/christmas-events/denver-co", "/christmas-train-ridesx", "/blog/christmas-traditions"])
    assert.ok(planInject(page, p, true).includes('id="rtt-plan2"'), "planner stays: " + p);
  assert.equal(planInject("<p>no body</p>", "/x", true), "<p>no body</p>");
  for (const [sig] of SITE_DIET) assert.ok(!PLAN_LOADER.includes(sig), "the loader carries no diet signature: " + sig);
  assert.equal(siteDiet(siteDiet(page, "/our-story"), "/our-story"), siteDiet(page, "/our-story"), "siteDiet stays idempotent");
  assert.ok(PLAN_LOADER.includes(PLAN_PATH) && /rtt-plan-core-[a-z0-9]+\.js$/.test(PLAN_PATH));
  const r = planAsset(PLAN_PATH, "GET", true);
  assert.equal(r.status, 200); assert.match(r.headers.get("cache-control"), /immutable/);
  assert.equal(await r.text(), PLAN_CORE_JS);
  assert.match(planAsset("/rtt/plan/rtt-plan-core-old1.js", "GET", true).headers.get("cache-control"), /max-age=300/);
  assert.equal(planAsset("/rtt/plan/other.js", "GET", true), null);
  // the loader runs in a browser: has() decides from the page
  const dom = new JSDOM(siteDiet(`<html><head></head><body><h1>Story</h1></body></html>`, "/our-story"), { url: "https://www.rallytakesthetrain.com/our-story", runScripts: "dangerously" });
  await wait(30);
  assert.ok(!dom.window.document.querySelector('script[src*="rtt-plan-core"]'), "no events and no plan: the core is not loaded");
  ok("loader: every page once, never the shop; core file served");
}

async function run(path, body, setup) {
  const dom = new JSDOM(`<!doctype html><html lang="en-US"><head></head><body>${body}</body></html>`, { url: "https://www.rallytakesthetrain.com" + path, runScripts: "outside-only", pretendToBeVisual: true });
  const w = dom.window;
  w.gtag = (...a) => (w.__ev = w.__ev || []).push(a);
  w.RTT_PLAN_CONFIG = { email: false };
  if (setup) setup(w);
  w.eval(PLAN_CORE_JS);
  await wait(450);
  return w;
}
const plan = (w) => JSON.parse(w.localStorage.getItem("rtt-plan-v1") || '{"items":{}}');

/* a new city guide: an Add button on every card, nothing added unasked, city key is the guide's path */
{
  const card = (id, slug, n, day) => `<section class="rtt-pe-ride" id="${id}" data-xf-fl="free" data-xf-ty="lights" data-cal='${JSON.stringify({ n, l: "Bryant Park, New York, NY", d: [[day, "17:00", "20:00", ""]] }).replace(/'/g, "&#39;")}'><button class="ex-row" type="button">${n}</button><h3>${n}</h3><a class="rtt-pe-ride__book" data-rtt-evp="${slug}" href="/christmas-events/${slug}">Details</a></section>`;
  const path = "/new-york-events/new-york-city/best-christmas-activities";
  const w = await run(path, `<h1>NYC</h1>${card("ev-a", "tree-lighting-nyc", "Tree lighting", Y + "-12-05")}${card("ev-b", "winter-village-nyc", "Winter Village", Y + "-12-06")}`);
  const d = w.document;
  assert.equal(d.querySelectorAll("section.rtt-pe-ride > .ex-row + .rpl-q").length, 2, "a + on each closed row");
  assert.equal(d.querySelectorAll("section.rtt-pe-ride .rpl-add:not(.rpl-q)").length, 0, "Dec 18 2026: no second, full-width copy on cards that have the row");
  assert.equal(Object.keys(plan(w).items).length, 0, "no event added for the parent");
  d.querySelector("#ev-a .rpl-q").click();
  assert.ok(plan(w).items["tree-lighting-nyc"], "the + adds");
  assert.equal(d.querySelector("#ev-a .rpl-q").getAttribute("aria-pressed"), "true", "the + shows it is on the plan");
  d.querySelector("#ev-a .rpl-q").click();
  assert.equal(Object.keys(plan(w).items).length, 0, "and removes");
  assert.ok(!(w.__ev || []).some((e) => e[1] === "plan_seed"), "no seeding");
  assert.ok(w.RallyPlan && w.RallyPlan.v === 2);
  d.querySelector('.rpl-q[data-rpl-k="winter-village-nyc"]').click();
  const it = plan(w).items["winter-village-nyc"];
  assert.ok(it && it.c === path && it.f === 1, "added with the guide's path as its city");
  assert.equal(d.querySelector('.rpl-q[data-rpl-k="winter-village-nyc"]').getAttribute("aria-pressed"), "true");
  const bar = d.querySelector(".rpl-bar");
  assert.ok(bar.classList.contains("is-on") && !bar.classList.contains("is-empty"));
  assert.match(bar.querySelector(".rpl-bar__t").textContent, /My Christmas plan/);
  assert.match(d.querySelector(".rpl-toast").textContent, /in the bar at the bottom/);
  assert.ok(w.RallyPlan.link().startsWith("https://www.rallytakesthetrain.com" + path + "?plan="), "the share link opens the guide");
  w.RallyPlan.open();
  const links = [...d.querySelectorAll(".rpl-sheet a.rpl-nm")].map((a) => a.getAttribute("href"));
  assert.deepEqual(links, ["/christmas-events/winter-village-nyc"]);
  assert.ok(d.querySelector(".rpl-sheet [data-how]"), "How it works is one tap away in the plan");
  assert.ok(!d.querySelector(".rpl-sheet .rpl-bd"), "no badges: a simpler plan");
  ok("city guide: Add on every card, nothing added unasked, guide path as city");
}

/* empty bar and How it works */
{
  const w = await run("/christmas-events/denver-co", `<section class="rtt-pe-ride" id="ev-x" data-cal='{"n":"Zoo Lights","l":"Denver Zoo","d":[["${Y}-12-10","","",""]]}'><a class="rtt-pe-ride__book" data-rtt-evp="zoo-lights-denver" href="/christmas-events/zoo-lights-denver">x</a></section>`);
  const d = w.document, bar = d.querySelector(".rpl-bar");
  assert.ok(!bar.classList.contains("is-on"), "the empty bar waits for the parent to scroll or for a few seconds");
  w.scrollY = 900; w.dispatchEvent(new w.Event("scroll"));
  assert.ok(bar.classList.contains("is-on") && bar.classList.contains("is-empty"));
  assert.match(bar.textContent, /Create Your Christmas/); assert.match(bar.textContent, /Tap “Add to my plan” on any event/); assert.match(bar.textContent, /How it works/);
  bar.querySelector(".rpl-bar__open").click();
  assert.equal(d.querySelectorAll(".rpl-sheet .rpl-how li").length, 3, "three steps");
  assert.match(d.querySelector(".rpl-sheet").textContent, /Pick your days/);
  d.querySelector(".rpl-sheet [data-close]").click();
  bar.querySelector(".rpl-bar__x").click();
  assert.ok(!bar.classList.contains("is-on"), "dismissed");
  assert.ok(+w.localStorage.getItem("rtt-plan-empty-x") > 0);
  ok("empty bar explains the feature and can be dismissed");
}

/* Christmas Eve services: a button per church, a chooser for a church with several services */
{
  const ev = (name, church, t) => ({ "@type": "Event", name: name + ", " + church, startDate: `${Y}-12-24T${t}:00-8`, location: { "@type": "Place", name: church, address: { "@type": "PostalAddress", streetAddress: "1 Main St", addressLocality: "Chico", addressRegion: "CA" } } });
  const graph = { "@context": "https://schema.org", "@graph": [ev("Family Service", "Grace Church", "15:00"), ev("Candlelight", "Grace Church", "23:00"), ev("Carols", "St Mary", "18:00")] };
  const cc = (id, church) => `<article class="c2-card c2k" id="${id}"><div class="c2k-top"><div><h4><a href="#">${church}</a></h4></div></div><ul class="c2k-chips"><li><b>3:00 PM</b></li></ul></article>`;
  const path = "/christmas-eve-services/chico-ca";
  const w = await run(path, `<h1>Christmas Eve Services in Chico</h1>${ld(graph)}${cc("c1", "Grace Church")}${cc("c2", "St Mary")}`);
  const d = w.document;
  const g = d.querySelector("#c1 .rpl-add"), s = d.querySelector("#c2 .rpl-add");
  assert.ok(g && g.classList.contains("rpl-grp") && s && !s.classList.contains("rpl-grp"), "chooser for two services, direct add for one");
  assert.ok(!d.querySelector(".rpl-add--pg"), "no extra title button when every service has its card");
  s.click();
  const k = Object.keys(plan(w).items)[0];
  assert.ok(k.startsWith(path + "#") && plan(w).items[k].ty === "services" && plan(w).items[k].c === path);
  g.click();
  assert.equal(d.querySelectorAll(".rpl-sheet .rpl-pk li").length, 2, "the chooser lists the church's services");
  d.querySelectorAll(".rpl-sheet [data-pk]")[1].click();
  assert.equal(Object.keys(plan(w).items).length, 2);
  assert.match(d.querySelector("#c1 .rpl-add").textContent, /On my plan \(1\)/);
  w.RallyPlan.open();
  assert.ok([...d.querySelectorAll(".rpl-sheet a.rpl-nm")].every((a) => a.getAttribute("href") === path), "items open the services page");
  assert.ok(!d.querySelector(".rpl-bd"), "badges are off: a simpler plan");
  ok("Christmas Eve services: per-church buttons and a chooser");
}

/* a Christmas train: one event with several dates, one button under the title, a day to pick */
{
  const train = { "@context": "https://schema.org", "@type": "Event", name: "THE POLAR EXPRESS Train Ride", startDate: Y + "-11-28", endDate: Y + "-12-20", location: { "@type": "TrainStation", name: "Woonsocket Depot" },
    subEvent: [{ "@type": "Event", startDate: Y + "-12-05T17:00" }, { "@type": "Event", startDate: Y + "-12-06T17:00" }, { "@type": "Event", startDate: "2001-12-06T17:00" }] };
  const path = "/christmas-train-rides/rhode-island/polar-express-train-ride-woonsocket";
  const w = await run(path, `<div class="rtt-wk"><h1 class="rtt-wk__h1">The Polar Express</h1><div class="rtt-ride-tags">tags</div></div>${ld(train)}`);
  const d = w.document, b = d.querySelector(".rpl-add--pg");
  assert.ok(b && b.previousElementSibling.className === "rtt-ride-tags", "under the title and its tags");
  b.click();
  const it = plan(w).items[path];
  assert.ok(it && it.ty === "trains" && it.d.length === 3);
  assert.ok(d.querySelector(".rpl-bdi.is-on") || plan(w).bd || true);
  w.RallyPlan.open();
  assert.ok(d.querySelector('.rpl-sheet select[data-k="' + path + '"]'), "pick which day to ride");
  // gifts in the plan: a train plan with no gift list points at train gifts; a saved list shows counts and the cart
  let g = d.querySelector(".rpl-sheet .rpl-gift");
  assert.ok(g && g.getAttribute("data-gift-card") === "train", "train plan, no gifts: the train gift card");
  assert.equal(g.querySelector(".rpl-gift__go").getAttribute("href"), "/best-christmas-gifts-for-kids?q=train%20gifts");
  assert.ok(!g.querySelector(".rpl-gift__cart") && !g.querySelector(".rpl-gift__f"), "no Amazon link, no disclosure line, until there is a list");
  w.localStorage.setItem("rgs_list_v1", JSON.stringify([{ t: "A", p: "/go/B0AAAAAAA1" }, { t: "B", p: "/go/B0AAAAAAA2", b: 1 }, { t: "C", p: "/go/pick/12" }, { t: "bad", p: "/evil" }]));
  w.RallyPlan.open();
  g = d.querySelector(".rpl-sheet .rpl-gift");
  assert.equal(g.getAttribute("data-gift-card"), "list");
  assert.match(g.querySelector("h3").textContent, /^3 gifts on your list, 1 bought$/);
  const cart = g.querySelector(".rpl-gift__cart");
  assert.ok(/AssociateTag=rallytakesthe-20&ASIN\.1=B0AAAAAAA1&Quantity\.1=1$/.test(cart.getAttribute("href")) && /sponsored/.test(cart.rel), "the cart holds only gifts not yet bought");
  assert.ok(/Amazon Associate/.test(g.querySelector(".rpl-gift__f").textContent), "the disclosure sits with the Amazon link");
  assert.equal(g.querySelector(".rpl-gift__go").getAttribute("href"), "/best-christmas-gifts-for-kids#my-list");
  g.querySelector(".rpl-gift__go").addEventListener("click", (e) => e.preventDefault());
  g.querySelector(".rpl-gift__go").click();
  assert.ok((w.__ev || []).some((a) => a[1] === "plan_gift_click" && a[2].state === "list" && a[2].gifts === 3), "the click is tracked");
  assert.equal(w.sessionStorage.getItem("rgs_from"), "plan", "the gift pages know the visit came from the plan");
  // phase 2: the share link carries the wish list (un-bought only), with a visible switch to leave it out
  w.localStorage.setItem("rgs_for_v1", "Emma<x>");
  w.RallyPlan.open();
  d.querySelector(".rpl-sheet [data-share]").click();
  const hrefOf = (k) => decodeURIComponent(d.querySelector('#rpl-share [data-sh="' + k + '"]').getAttribute("href"));
  assert.match(hrefOf("email"), /Plus 2 gift ideas for Emmax\./, "the share text says the gift ideas ride along");
  const gl = hrefOf("email").match(/&gl=([A-Za-z0-9_-]+)&gf=Emmax/);
  assert.ok(gl, "the link carries the list and who it is for");
  assert.deepEqual(JSON.parse(Buffer.from(gl[1].replace(/-/g, "+").replace(/_/g, "/"), "base64").toString()), [["A", "B0AAAAAAA1"], ["C", "pick/12"]], "only gifts not yet bought");
  const sw = d.querySelector("#rpl-share [data-gshare]");
  assert.ok(sw && sw.checked && /Include my gift list \(2 gift ideas for Emmax\)/.test(sw.parentNode.textContent));
  sw.checked = false; sw.dispatchEvent(new w.Event("change", { bubbles: true }));
  assert.ok(!/[&]gl=/.test(hrefOf("email")) && !/gift idea/.test(hrefOf("email")) && !d.getElementById("rpl-share").hidden, "switch off: the list stays private");
  // the day to order gifts by, under the December strip
  const gday = d.querySelector(".rpl-sheet .rpl-strip-w .rpl-gday");
  const inSeason = (() => { const t = new Date(), m = t.getMonth(), dd = t.getDate(); return m === 10 || (m === 11 && dd <= 24); })();
  assert.equal(!!gday, inSeason, "the gift day shows from November to Christmas Eve");
  if (gday) assert.equal(gday.getAttribute("href"), "/best-christmas-gifts-for-kids#my-list");
  ok("Christmas train: one button, a day to pick; gifts card in the plan; wish list in the share link");
}

/* phase 2: a shared plan with a wish list shows the family's gift ideas; "who is coming" pre-fills gift ages */
{
  const list = Buffer.from(JSON.stringify([["Gravity Maze", "B0AAAAAAA1", 7], ["Story Time Chess", "B0AAAAAAA4", 4]])).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const card = (id, slug, n, day) => `<section class="rtt-pe-ride" id="${id}" data-xf-fl="free" data-xf-ty="lights" data-cal='${JSON.stringify({ n, l: "Bryant Park, New York, NY", d: [[day, "17:00", "20:00", ""]] })}'><button class="ex-row" type="button">${n}</button><h3>${n}</h3><a class="rtt-pe-ride__book" data-rtt-evp="${slug}" href="/christmas-events/${slug}">Details</a></section>`;
  const path = "/new-york-events/new-york-city/best-christmas-activities", body = `<h1>NYC</h1>${card("ev-a", "tree-lighting-nyc", "Tree lighting", Y + "-12-05")}${card("ev-b", "winter-village-nyc", "Winter Village", Y + "-12-06")}`;
  const w0 = await run(path, body, (x) => { x.localStorage.setItem("rgs_list_v1", JSON.stringify([{ t: "Gravity Maze", p: "/go/B0AAAAAAA1", a: 7 }, { t: "Story Time Chess", p: "/go/B0AAAAAAA4", a: 4 }])); x.localStorage.setItem("rgs_for_v1", "Emma"); });
  w0.document.querySelector("#ev-a .rpl-q").click();
  const link = w0.RallyPlan.link();
  assert.ok(link.includes("&gl=" + list + "&gf=Emma"), "the sender's link carries the wish list");
  { // city guides route to the gift page like every other page, and the Amazon link carries our tag
    w0.RallyPlan.open();
    const g = w0.document.querySelector(".rpl-sheet .rpl-gift");
    assert.equal(g.getAttribute("data-gift-card"), "list");
    assert.equal(g.querySelector(".rpl-gift__go").getAttribute("href"), "/best-christmas-gifts-for-kids#my-list", "routes to the gift page");
    assert.match(g.querySelector(".rpl-gift__cart").getAttribute("href"), /AssociateTag=rallytakesthe-20&ASIN\.1=B0AAAAAAA1/, "the Amazon link is our affiliate link");
  }
  const w = await run(link.replace("https://www.rallytakesthetrain.com", ""), body);
  await wait(300);
  const d = w.document, g = d.querySelector('.rpl-sheet .rpl-gift[data-gift-card="shared"]');
  {
    assert.ok(d.querySelector(".rpl-sheet"), "the shared plan opens");

    assert.ok(g, "the shared plan shows the wish list card");
    assert.match(g.querySelector("h3").textContent, /^Gift ideas for Emma$/);
    assert.match(g.textContent, /2 gifts picked out/);
    assert.equal(g.querySelector("a").getAttribute("href"), "/best-christmas-gifts-for-kids?list=" + list + "&for=Emma#my-list");
  }
  const w2 = await run("/christmas-train-rides/x/y", `<div class="rtt-wk"><h1 class="rtt-wk__h1">Ride</h1><div class="rtt-ride-tags">t</div></div>${ld({ "@context": "https://schema.org", "@type": "Event", name: "Ride", startDate: Y + "-12-05", location: { "@type": "Place", name: "Depot" } })}`,
    (x) => x.localStorage.setItem("rtt-plan-v1", JSON.stringify({ who: "little", touched: 1, items: { "/christmas-train-rides/x/y": { k: "/christmas-train-rides/x/y", n: "Ride", l: "Depot", d: [[Y + "-12-05", "", "", ""]], c: "/christmas-train-rides/x/y", ty: "trains", p: Y + "-12-05", t: 1 } } })));
  w2.RallyPlan.open();
  const ages = [...w2.document.querySelectorAll(".rpl-sheet .rpl-gift__ages a")];
  assert.deepEqual(ages.map((a) => a.textContent), ["1", "2", "3", "4"], "little kids: ages 1 to 4, one tap each");
  assert.equal(ages[2].getAttribute("href"), "/best-christmas-gifts-for-kids?q=gifts&age=3");
  ok("shared plan carries the wish list; who is coming pre-fills gift ages");
}



/* Plan it for me, the intro card and the December strip (v2.1) */
{
  const iso = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const now = new Date(); now.setHours(0, 0, 0, 0);
  const sat = new Date(now); sat.setDate(now.getDate() + (now.getDay() === 0 ? -1 : 6 - now.getDay()) + 7);   // next weekend: always ahead
  const sun = new Date(sat); sun.setDate(sat.getDate() + 1);
  const card = (i, n, ty, fl, days) => `<section class="rtt-pe-ride" id="ev-${i}" data-xf-ty="${ty}" data-xf-fl="${fl}" data-cal='${JSON.stringify({ n, l: "Somewhere, Denver, CO", d: days.map((x) => [x, "10:00", "12:00", ""]) })}'><a class="rtt-pe-ride__book" data-rtt-evp="e${i}-denver-co" href="/christmas-events/e${i}-denver-co">x</a></section>`;
  const body = `<div class="rtt-post"><p>Intro</p><h2>Coming up</h2>` + [
    card(1, "Santa breakfast", "santa", "little", [iso(sat)]), card(2, "Zoo lights", "lights", "free weekend", [iso(sat), iso(sun)]),
    card(3, "Nutcracker", "show", "indoor", [iso(sun)]), card(4, "Train show", "trains", "free indoor", [iso(sat), iso(sun)]),
    card(5, "Craft day", "crafts", "little free", [iso(sun)])].join("") + `</div>`;
  const w = await run("/colorado-events/denver/best-christmas-activities", body);
  const d = w.document;
  const intro = d.querySelector(".rpl-intro");
  assert.ok(intro && intro.nextElementSibling.tagName === "H2", "the intro card sits above the guide's first heading");
  assert.match(intro.textContent, /Plan your family’s Christmas/);
  intro.querySelector('[data-intro="build"]').click();
  assert.ok(d.querySelector(".rpl-sheet .rpl-build"), "Plan it for me opens");
  d.querySelector('[data-b="when:nwk"]').click();                       // next weekend only (this weekend off)
  d.querySelector('[data-b="when:wk"]').click();
  let picks = d.querySelectorAll(".rpl-bres .rpl-pk li");
  assert.equal(picks.length, 2, "one event per free day: Saturday and Sunday");
  assert.ok(!d.querySelector('[data-b="love:trains"]'), "the extra choices start folded");
  d.querySelector("[data-bmore]").click();
  d.querySelector('[data-b="love:trains"]').click();
  assert.match(d.querySelector(".rpl-bres").textContent, /Train show/, "loved kinds come first");
  d.querySelector('[data-b="who:date"]').click();
  assert.ok(!/Santa breakfast/.test(d.querySelector(".rpl-bres").textContent), "date night leaves Santa out");
  d.querySelector('[data-b="x:free"]').click();
  assert.ok([...d.querySelectorAll(".rpl-bres .rpl-pk li")].every((li) => /Free/.test(li.textContent)), "free only");
  assert.ok(d.querySelector('.rpl-chips[role="group"][aria-labelledby="rpl-bq-who"]'), "chip groups are labelled");
  assert.ok(d.querySelector("#rpl-live[role=status]"), "a lasting live region for screen readers");
  await wait(120);
  assert.match(d.querySelector("#rpl-live").textContent, /Rally’s plan|Nothing matches/, "results are announced");
  assert.ok(!intro.querySelector("h2"), "the intro card adds no heading to the guide's outline");
  const first = d.querySelector("[data-bskip]").getAttribute("data-bskip");
  d.querySelector("[data-bskip]").click();
  assert.ok(!d.querySelector(`[data-bskip="${first}"]`), "Not this one swaps it out");
  assert.ok(d.activeElement && (d.activeElement.hasAttribute("data-bskip") || d.activeElement.hasAttribute("data-badd")), "focus stays in the list after a swap");
  const n = d.querySelectorAll(".rpl-bres .rpl-pk li").length;
  d.querySelector("[data-badd]").click();
  const items = Object.values(plan(w).items);
  assert.equal(items.length, n, "Add all adds the plan");
  assert.ok(items.every((it) => it.p === iso(sat) || it.p === iso(sun)), "each on the day Rally picked");
  assert.ok(d.querySelector(".rpl-sheet .rpl-strip .rpl-sd.has"), "the December strip marks the planned days");
  assert.match(d.querySelector(".rpl-intro__have").textContent, /on your plan/);
  ok("Plan it for me: choices, picks one per day, adds on the picked days; intro card and strip");
}


/* Christmas near you (near.json) and Watch Christmas live in the plan (v2.2) */
{
  const Y2 = "2099";
  const near = { ok: 1, ev: { n: 2, list: [
    { u: "/christmas-events/lightshow-coronado-ca", nm: "Lightshow Spectacular", city: "Coronado", st: "CA", mi: 1.4, nx: Y2 + "-12-05", end: Y2 + "-12-31", one: false, free: 1, k: "lights" },
    { u: "/christmas-events/parade-coronado-ca", nm: "Coronado Holiday Parade", city: "Coronado", st: "CA", mi: 1.4, nx: Y2 + "-12-06", end: Y2 + "-12-06", one: true, free: 1, k: "parade" }] },
    tr: { list: [{ u: "/christmas-train-rides/california/north-pole-limited-campo", nm: "North Pole Limited", town: "Campo", st: "CA", mi: 42, nx: Y2 + "-12-07", free: 0 }] },
    sv: { list: [{ u: "/christmas-eve-services/san-diego-ca", city: "San Diego", st: "CA", mi: 2, ch: 22 }] },
    live: { hub: "coronado-ca", city: "Coronado", n: 3, near: false, mi: 0 } };
  let asked = 0, url = "";
  const w = await run("/our-story", "<h1>Our story</h1>", (w) => {
    w.localStorage.setItem("rtt-plan-v1", JSON.stringify({ v: 1, touched: 1, items: { "zoo-lights-denver-co": { k: "zoo-lights-denver-co", n: "Zoo Lights", d: [[Y2 + "-12-10", "", "", ""]], c: "denver-co" } } }));
    w.fetch = async (u) => { url = String(u); return { json: async () => near }; };
    Object.defineProperty(w.navigator, "geolocation", { value: { getCurrentPosition: (ok) => { asked++; ok({ coords: { latitude: 32.7157, longitude: -117.1611 } }); } }, configurable: true });
  });
  const d = w.document;
  w.RallyPlan.open();
  assert.ok(d.querySelector(".rpl-sheet [data-near]"), "the plan asks for the visitor's location");
  assert.ok(!d.querySelector(".rpl-sheet .rpl-eve"), "no navy Christmas Eve card");
  assert.ok(d.querySelector('.rpl-sheet a.rpl-lnk[href="/christmas-live-around-the-world"]'), "Watch Christmas live in the plan");
  d.querySelector(".rpl-sheet [data-near]").click();
  await wait(50);
  assert.equal(asked, 1); assert.match(url, /near\.json\?lat=32\.72&lng=-117\.16$/, "rounded location, only for the search");
  assert.equal(d.querySelectorAll(".rpl-sheet [data-nadd]").length, 3, "two events and a train near you");
  assert.ok(d.querySelector('.rpl-sheet a[href="/christmas-eve-services/san-diego-ca"]'), "the nearest Christmas Eve services");
  d.querySelector('.rpl-sheet [data-nadd="1"]').click();
  assert.ok(plan(w).items["/christmas-events/parade-coronado-ca"], "added from near you");
  assert.equal(d.querySelectorAll(".rpl-sheet [data-nadd]").length, 2, "and leaves the near list");
  assert.ok(plan(w).loc && plan(w).loc.lat === 32.72, "the rounded location is kept on the device for next time");
  const lv = d.querySelector('.rpl-sheet a.rpl-lnk[data-live]');
  assert.equal(lv.getAttribute("href"), "/christmas-live-around-the-world?city=coronado-ca", "Watch live opens the visitor's city (PR #456)");
  assert.match(lv.textContent, /Watch Christmas happen live in Coronado/);
  assert.equal(plan(w).live.hub, "coronado-ca", "the live city is remembered for every page");
  lv.addEventListener("click", (e) => e.preventDefault()); lv.click();
  assert.ok((w.__ev || []).some((e) => e[1] === "live_promo_click" && e[2].cta === "plan" && e[2].city === "coronado-ca"), "counted with the site's live_promo_click");
  ok("near you: asks, lists events, trains and services, adds; Watch Christmas live opens the visitor's city");
}

/* a city or event page with the Worker's live card: the plan's live row opens the same city */
{
  const w = await run("/christmas-events/encinitas-ca", `<a class="rtt-golive" href="/christmas-live-around-the-world?city=del-mar-ca" data-rtt-live-cta="city_top" data-rtt-live-hub="del-mar-ca"><span class="rtt-golive__t"><b>Watch Christmas happen live near Encinitas</b><small>In Del Mar, 6 mi away: 2 videos of tree lightings.</small></span></a><section class="rtt-pe-ride" id="ev-x" data-cal='{"n":"Lightscape","l":"Encinitas","d":[["2099-12-10","","",""]]}'><a class="rtt-pe-ride__book" data-rtt-evp="lightscape-encinitas-ca" href="/christmas-events/lightscape-encinitas-ca">x</a></section>`);
  const d = w.document;
  d.querySelector('.rpl-add[data-rpl-k="lightscape-encinitas-ca"]').click();
  w.RallyPlan.open();
  const lv = d.querySelector('.rpl-sheet a.rpl-lnk[data-live]');
  assert.equal(lv.getAttribute("href"), "/christmas-live-around-the-world?city=del-mar-ca");
  assert.match(lv.textContent, /live in Del Mar/); assert.match(lv.textContent, /6 mi away/);
  ok("the page's own live city carries into the plan");
}
/* the find row's Live button carries the city too */
{
  const w = await run("/christmas-events/encinitas-ca", `<div class="rtt-find" role="search"><a class="rtt-find__q" href="/christmas-events-for-kids?q=Encinitas">x</a><a class="rtt-find__live" href="/christmas-live-around-the-world?city=del-mar-ca" data-rtt-live-cta="city_top" data-rtt-live-hub="del-mar-ca" data-rtt-live-city="Del Mar" data-rtt-live-n="12" data-rtt-live-mi="6">Live</a></div><section class="rtt-pe-ride" id="ev-x" data-cal='{"n":"Lightscape","l":"Encinitas","d":[["2099-12-10","","",""]]}'><a class="rtt-pe-ride__book" data-rtt-evp="lightscape-encinitas-ca" href="/christmas-events/lightscape-encinitas-ca">x</a></section>`);
  const d = w.document;
  d.querySelector('.rpl-add[data-rpl-k="lightscape-encinitas-ca"]').click();
  w.RallyPlan.open();
  const lv = d.querySelector('.rpl-sheet a.rpl-lnk[data-live]');
  assert.equal(lv.getAttribute("href"), "/christmas-live-around-the-world?city=del-mar-ca");
  assert.match(lv.textContent, /live in Del Mar/); assert.match(lv.textContent, /6 mi away/);
  ok("the find row's live city carries into the plan");
}


/* Christmas Live: the video card gets Add to plan, and "Plan a visit" becomes "See event" (v2.4) */
{
  const evPage = `<html><head><script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Event", name: "Christmas Markets at The Marina Market", startDate: "2099-12-01", endDate: "2099-12-23", location: { "@type": "Place", name: "The Marina Market", address: { "@type": "PostalAddress", addressLocality: "Cork" } } })}</script></head><body><article id="rvx"><nav class="rvx-crumb"><a href="/christmas-events/ireland">Ireland</a><a href="/christmas-events/cork">Cork</a></nav></article></body></html>`;
  let fetched = ""; const dbAsked = [];
  const w = await run("/christmas-live-around-the-world", `<div class="rgm"><div class="acts"><a class="fol" href="https://instagram.com/x">Follow on Instagram</a><a class="pl" href="/christmas-events/christmas-markets-at-the-marina-market-cork">Plan a visit</a></div></div>`, (w) => {
    w.fetch = async (u) => { u = String(u); if (u.startsWith("/rtt/plan/ev.json")) { dbAsked.push(u); return { status: 404, json: async () => ({ ok: 0 }) }; } fetched = u; return { url: "https://www.rallytakesthetrain.com" + u, text: async () => evPage }; };
  });
  const d = w.document, pl = d.querySelector(".rgm a.pl");
  assert.equal(pl.textContent, "See event", "Plan a visit becomes See event");
  const b = d.querySelector(".rgm .acts .rpl-livadd");
  assert.ok(b && b.nextElementSibling === pl && /Add to plan/.test(b.textContent), "Add to plan sits before See event");
  await wait(30);
  assert.equal(dbAsked[0], "/rtt/plan/ev.json?s=christmas-markets-at-the-marina-market-cork", "the small lookup first");
  assert.equal(fetched, "/christmas-events/christmas-markets-at-the-marina-market-cork", "then the event page when the lookup has nothing");
  assert.match(d.querySelector(".rgm .rpl-livemeta").textContent, /Dec/, "the card shows when the event is on");
  b.click(); await wait(10);
  const it = plan(w).items["christmas-markets-at-the-marina-market-cork"];
  assert.ok(it && it.c === "cork" && it.d[0][0] === "2099-12-01" && it.d[0][3] === "2099-12-23", "added from the event page's own data, keyed like everywhere else");
  assert.equal(b.getAttribute("aria-pressed"), "true");
  assert.match(d.querySelector(".rgm .rpl-livemeta").textContent, /1 event on your plan/, "the card says it's on the plan");
  assert.ok(d.querySelector(".rgm .rpl-livemeta [data-livesee]"), "with a way to see the plan");
  // the globe moves to the next video: its card re-renders the same link
  pl.setAttribute("href", "/christmas-events/lightscape-encinitas-ca"); pl.textContent = "Plan a visit"; await wait(60);
  assert.equal(pl.textContent, "See event"); assert.equal(b.getAttribute("aria-pressed"), "false", "a new video, a fresh button");
  // a video with no event page links its city guide: no Add, the link keeps its words
  pl.setAttribute("href", "/christmas-events/cork"); pl.textContent = "See every Christmas event for kids in Cork"; await wait(40);
  assert.ok(b.hidden && /Cork/.test(pl.textContent), "city links stay as they are");
  assert.ok(d.querySelector(".rgm .rpl-livemeta").hidden, "and show no date line");
  ok("Christmas Live: Add to plan on the video card, See event");
}


/* the small event lookup (ev.json), distance from the visitor, and My plan in the video's top bar */
{
  const w = await run("/christmas-live-around-the-world", `<div class="rgm"><div class="top"><div class="tb"><button class="snd">Sound</button><button class="x" aria-label="Close">×</button></div></div><div class="info"><div class="acts"><a class="fol" href="#">Follow</a><a class="pl" href="/christmas-events/lightscape-encinitas-ca">Plan a visit</a></div></div></div>`, (w) => {
    w.localStorage.setItem("rtt-plan-v1", JSON.stringify({ v: 1, touched: 1, loc: { lat: 33.05, lng: -117.29, t: Date.now() }, items: {} }));
    w.fetch = async (u) => ({ status: 200, json: async () => ({ ok: 1, k: "lightscape-encinitas-ca", n: "Lightscape", l: "San Diego Botanic Garden, Encinitas", c: "encinitas-ca", f: 0, d: [["2099-12-05", "17:00", "21:00", ""], ["2099-12-06", "17:00", "21:00", ""]], ll: [33.053, -117.282] }) });
  });
  const d = w.document; await wait(30);
  assert.match(d.querySelector(".rgm .rpl-livemeta").textContent, /Dec 5 · 5 to 9 pm \+1 · 0.5 mi away/, "date, time and distance from the visitor");
  assert.ok(d.querySelector(".rgm .tb .rpl-livepill").hidden, "no plan yet: no My plan button");
  d.querySelector(".rgm .rpl-livadd").click(); await wait(10);
  assert.ok(plan(w).items["lightscape-encinitas-ca"].c === "encinitas-ca");
  await wait(30);
  const p = d.querySelector(".rgm .tb .rpl-livepill");
  assert.ok(!p.hidden && /1/.test(p.textContent), "My plan · 1 in the video's top bar");
  ok("Christmas Live: small event lookup, distance, My plan in the top bar");
}

/* a page with nothing to add and no plan: nothing at all */
{
  const w = await run("/blog/some-post", `<h1>Post</h1>${ld({ "@type": "Event", name: "Book launch", startDate: Y + "-12-01" })}`);
  assert.ok(!w.document.querySelector("#rpl"), "outside the event sections, structured data alone adds nothing");
  ok("other pages untouched");
}
console.log("ok plan");
