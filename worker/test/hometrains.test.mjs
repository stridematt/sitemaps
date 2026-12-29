import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { homeEpic } from "../src/homehero.js";
import { JSDOM } from "jsdom";
import { homeTrains, homeEve, homeSeason, homeBook, homeHero, museumRides, RIDES_URL, HOME_TITLE, HOME_DESC } from "../src/hometrains.js";
let n = 0; const t = (name, fn) => { fn(); n++; console.log("ok", name); };
const HERO = `<main><div class="rh-hero rtt-panel" style="--rh-gut: 360px"><div class="rh-hero__copy"><h1 class="rtt-panel__title"><span class="rtt-panel__title-main">Rally Takes <em>the</em> Train</span>
<span class="rtt-panel__title-sub">Holiday magic and real train adventures for families</span></h1><p class="rtt-panel__byline">A free family holiday and train guide</p>
<p class="rtt-panel__lede">Find Christmas events and Christmas train rides near you.</p><div class="rh-hero__btns"><a class="rh-hero__btn" href="/christmas-events-for-kids">Find Christmas near you</a><a class="rh-hero__btn rh-hero__btn--alt" href="/christmas-train-rides">Christmas train rides</a></div>
<p class="rtt-panel__lede rh-hero__origin">It all started with a book. <a href="#rtt-look-inside">Read the first pages free</a></p></div><div class="rh-hero__art">art</div></div><p>Christmas magic for kids</p></main>`;
t("home hero: train experiences, no Christmas, the rest of the page untouched", () => {
  const o = homeTrains(HERO, true), hero = o.slice(0, o.indexOf("rh-hero__art"));
  assert.doesNotMatch(hero, /Christmas|Holiday/i);
  assert.match(hero, /title-sub">Real train experiences for families</);
  assert.ok(hero.includes(`href="${RIDES_URL}">Find train experiences</a>`) && hero.includes('href="/the-book">Get The Book</a>'));
  assert.ok(hero.includes("Rally Takes <em>the</em> Train") && !hero.includes("It all started"));
  assert.ok(o.endsWith('<div class="rh-hero__art">art</div></div><p>Christmas magic for kids</p></main>'));
  assert.equal(homeTrains(o, true), o, "same result twice");
  assert.equal(homeTrains(HERO, false), HERO, "off: untouched");
  assert.equal(homeTrains("<p>x</p>", true), "<p>x</p>");
});
t("home title and description, for Google and shared links", () => {
  assert.equal(HOME_TITLE, "Train Rides, Museums & Family Trips | Rally Takes the Train"); assert.ok(HOME_TITLE.length <= 60 && HOME_DESC.length <= 155);
  const o = homeTrains('<head><title>Old</title><meta property="og:title" content="Old"><meta name="description" content="Old"></head>' + HERO, true);
  assert.ok(o.includes("<title>Train Rides, Museums &amp; Family Trips | Rally Takes the Train</title>") && !o.includes("Old"));
});
const HUB = `<body><script type="application/json" id="rtt-mh-data">{"p":[{"n":"A","g":"rides free"},{"n":"B","g":"history"},{"n":"C","g":"free rides"}]}</script>
<section id="find"><label id="rtt-mh-l">Where are you starting from?</label><p>All 650</p></section><div class="rtt-mh-chips"><button data-f="rides" aria-pressed="false">Train rides</button></div>
<script>window.seen=JSON.parse(document.getElementById("rtt-mh-data").textContent).p.length;document.querySelector("button").addEventListener("click",function(){this.setAttribute("aria-pressed","true")});</script></body>`;
const open = (u) => new JSDOM(museumRides(HUB), { url: "https://www.rallytakesthetrain.com" + u, runScripts: "dangerously" });
const ready = (d) => new Promise((r) => d.window.document.readyState === "complete" ? r() : d.window.addEventListener("load", r));
{ const d = open(RIDES_URL); await ready(d); const w = d.window, D = w.document;
  t("museum hub ?show=rides: the finder knows only places with rides, filter on", () => {
    assert.equal(w.seen, 2); assert.equal(D.querySelector("button").getAttribute("aria-pressed"), "true");
    assert.match(D.querySelector("#find p").textContent, /closest places where you can ride a train/); }); }
{ const d = open("/train-museums"); await ready(d);
  t("museum hub without it: nothing changes", () => { assert.equal(d.window.seen, 3); assert.equal(d.window.document.querySelector("button").getAttribute("aria-pressed"), "false"); }); }
t("once, and only where the finder is", () => { const o = museumRides(HUB); assert.equal(museumRides(o), o); assert.equal(museumRides("<p>x</p>"), "<p>x</p>"); });
t("the Christmas Eve Express section and its video schema come off, everything around them stays", () => {
  const V = { "@type": "VideoObject", "@id": "https://www.rallytakesthetrain.com/#video-christmas-eve-live" }, K = { "@type": "VideoObject", "@id": "https://www.rallytakesthetrain.com/#video-cover-timelapse" };
  const P = `<head><script type="application/ld+json">${JSON.stringify({ "@graph": [{ "@type": "WebPage", video: [{ "@id": V["@id"] }, { "@id": K["@id"] }] }, V, K] })}</script></head><section class="rh-season" id="rh-season"><div class="rh-season__side">quote</div><aside class="rh-eve" id="rh-eve"><h3>Rally’s Christmas Eve Express</h3><form></form></aside></section><section id="rh-story">story</section>`;
  const o = homeEve(P, false), g = JSON.parse(o.match(/ld\+json">(.*?)<\/script>/)[1])["@graph"];
  assert.ok(!o.includes("rh-eve") && !o.includes("christmas-eve-live"));
  assert.deepEqual(g, [{ "@type": "WebPage", video: [{ "@id": K["@id"] }] }, K]);
  assert.ok(o.endsWith('<div class="rh-season__side">quote</div></section><section id="rh-story">story</section>'));
  assert.equal(homeEve(P, true), P, "on: untouched"); assert.equal(homeEve(o, false), o, "same result twice"); assert.equal(homeEve("<p>x</p>", false), "<p>x</p>");
});
{ const src = readFileSync(new URL("../../backups/homepage/christmas-eve-express-2026/section.html.txt", import.meta.url), "utf8");
  const show = (day) => new JSDOM(src, { url: "https://www.rallytakesthetrain.com/?preview=" + day, runScripts: "dangerously" }).window;
  t("the saved copy still runs: counting down, on the way, home again", () => {
    let w = show("2027-12-10"), q = (s) => w.document.querySelector(s);
    assert.match(q("[data-eve-when]").textContent, /Rally leaves the North Pole in/); assert.equal(q("[data-eve-d]").textContent, "14"); assert.equal(q("[data-eve-remind]").hidden, false); w.close();
    w = show("2027-12-24T14:00:00Z"); assert.match(q("[data-eve-when]").textContent, /next stop is Tokyo/); w.close();
    w = show("2027-12-28"); assert.match(q("[data-eve-when]").textContent, /all the way around the world/); assert.equal(q("[data-eve-count]").hidden, true); w.close();
  }); }
t("the big sentence below the reviews talks about trains, not Christmas", () => {
  const S = '<div class="rh-say"><p class="rh-say__big rh-rv">A free family guide to Christmas magic</p><p class="rh-say__small rh-rv">find Christmas events</p></div>', o = homeTrains(HERO + S, true).split("rh-say\"")[1];
  assert.ok(o.includes('rh-say__big rh-rv">A free family guide to unlock real train experiences,') && o.includes("and plan once in a lifetime trips with kids.</p></div>")); assert.doesNotMatch(o, /Christmas/);
  assert.ok(homeTrains(HERO + S, false).endsWith(S), "off: untouched");
});
t("the whole Christmas band comes off with its stop, the bands around it stay", () => {
  const li = (id, name) => `<li><a href="#${id}"><span>${name}</span></a></li>`, band = (x) => `<section data-test="page-section" class="page-section \n full-bleed-section">${x}</section>`;
  const one = band(`<p class="rh-route__cap" id="rh-route-cap">Five stops on this page</p><ul class="rh-route" aria-labelledby="rh-route-cap">${li("rtt-look-inside", "The book")}${li("rh-season", "Christmas magic")}${li("rh-story", "Our story")}</ul>`);
  const xmas = band('<style>.rh-season{}</style><section class="rh-season" id="rh-season" data-season="christmas"><h2>Christmas magic</h2></section><div class="rtt-tr-home-wrap"><section id="rtt-tr-home">Happening today</section></div><section class="rh-season" data-season="trains">Real trains</section>');
  const story = band('<section class="rh-story">story</section>'), P = one + band("book") + xmas + story, o = homeSeason(P, false);
  assert.ok(o.endsWith(band("book") + story)); assert.doesNotMatch(o, /rh-season|Christmas|Happening/);
  assert.ok(o.includes("Four stops on this page") && o.includes('id="rtt-four-stops"') && o.includes("#rtt-look-inside") && o.includes("#rh-story"));
  assert.equal(homeSeason(P, true), P, "on: untouched"); assert.equal(homeSeason(o, false), o, "same result twice");
  assert.equal(homeSeason('<section class="rh-season" id="rh-season">no band</section>', false), '<section class="rh-season" id="rh-season">no band</section>');
});
{ const src = readFileSync(new URL("../../backups/homepage/christmas-section-2026/section.html.txt", import.meta.url), "utf8");
  const w = new JSDOM(src, { url: "https://www.rallytakesthetrain.com/", runScripts: "dangerously" }).window;
  t("the saved Christmas section is whole", () => { assert.equal(w.document.querySelectorAll("#rh-cities a").length, 12); assert.equal(w.document.querySelectorAll(".rh-season__more li").length, 3); assert.ok(w.document.querySelector(".rh-season__note")); }); w.close(); }
t("the book's sections move to /the-book: six come off, the first pages and the questions stay and link there", () => {
  const band = (x) => `<section data-test="page-section" class="page-section">${x}</section>`, S = "https://www.rallytakesthetrain.com";
  const P = `<html><head><script type="application/ld+json">${JSON.stringify({ "@graph": [{ "@type": "WebPage", hasPart: [{ "@id": S + "/#world" }, { "@id": S + "/#faq" }] }, { "@type": "Collection", "@id": S + "/#world-trains" }, { "@type": "FAQPage", "@id": S + "/#faq" }] })}</script></head>`
    + band('<p>It all started <a href="/#rtt-look-inside">Read the first pages free</a></p>') + band('<div class="rh-say">say</div><p class="rh-route__cap" id="c">Four stops on this page</p><style id="rtt-four-stops">x</style><ul class="rh-route" aria-labelledby="c"><li><a href="#rh-story">s</a></li></ul>')
    + band('<section class="rtt-s1" id="rtt-look-inside">pages</section>') + band('<section class="rh-story" id="rh-story">STORY</section>') + band('<section class="rh-world" id="rh-world">WORLD</section>') + band('<section class="rh-art rtt-s5" id="illustrator">ART</section>')
    + band('<section class="rh-who rtt-s3">WHO</section>') + band('<section class="rh-rev rtt-s4">REV</section><section class="rh-faq" id="rh-faq">Q <a href="/#illustrator">Meet</a></section>') + band('<section class="rh-buy rtt-s6" id="rh-buy">BUY</section>') + "<footer>f</footer>";
  const o = homeBook(P, true), g = JSON.parse(o.match(/ld\+json">(.*?)<\/script>/)[1])["@graph"];
  assert.doesNotMatch(o, /STORY|WORLD|ART|WHO|REV|BUY|rh-route/);
  assert.deepEqual(g, [{ "@type": "WebPage", hasPart: [{ "@id": S + "/#faq" }] }, { "@type": "FAQPage", "@id": S + "/#faq" }]);
  assert.equal((o.match(/class="page-section"/g) || []).length, 4); assert.equal((o.match(/<section/g) || []).length, (o.match(/<\/section>/g) || []).length);
  assert.ok(o.includes("pages") && o.includes("say") && o.includes('href="/the-book">See the whole book</a>') && o.includes('href="/the-book#illustrator"') && o.includes('or <a href="/the-book">see the book</a>') && o.endsWith("<footer>f</footer>"));
  assert.equal(homeBook(o, true), o, "same result twice"); assert.equal(homeBook(P, false), P, "off: untouched");
});
t("only the hero stays on the home page, and its book links go to /the-book", () => {
  const band = (x) => `<section data-test="page-section" class="page-section">${x}</section>`, S = "https://www.rallytakesthetrain.com";
  const P = `<head><script type="application/ld+json">${JSON.stringify({ "@graph": [{ "@type": "WebPage", hasPart: [{ "@id": S + "/#faq" }] }, { "@type": "FAQPage", "@id": S + "/#faq" }, { "@type": "Review", "@id": S + "/#review-kirkus" }] })}</script></head>`
    + band(HERO + '<p class="rh-more"><a href="#rtt-look-inside"><span>Keep scrolling</span></a></p>') + band('KIRKUS<div class="rh-say">SAY</div>') + band('<section aria-labelledby="t" class="rtt-s1" id="rtt-look-inside">PAGES</section>') + band('<section class="rh-faq" id="rh-faq">QUESTIONS</section>') + "<footer>f</footer>";
  const o = homeHero(P, true);
  assert.doesNotMatch(o, /KIRKUS|SAY|PAGES|QUESTIONS|Keep scrolling|FAQPage|review-/); assert.ok(!o.includes('href="#rtt-look-inside"'));
  assert.ok(o.includes('href="/the-book#rtt-look-inside">Read the first pages free') && o.endsWith("<footer>f</footer>")); assert.equal((o.match(/class="page-section"/g) || []).length, 1);
  assert.equal(homeHero(o, true), o, "same result twice"); assert.equal(homeHero(P, false), P, "off: untouched");
});
t("the big hero: the painting, one h1, the search in it, the old hero gone, the rest untouched", () => {
  const P = `<!doctype html><html lang="en-US" class="a"><head><title>t</title></head><body><header id="header"></header>${homeTrains(HERO, true)}<script>keep</script></body></html>`, o = homeEpic(P, true), d = new JSDOM(o).window.document;
  assert.ok(!o.includes("rh-hero") && o.includes("<script>keep</script>") && o.includes("<p>Christmas magic for kids</p></main>"));
  assert.equal(d.querySelectorAll("h1").length, 1); assert.equal(d.querySelector("h1").textContent.replace(/\s+/g, " ").trim(), "Rally Takes the Train Real train experiences for families");
  assert.equal(d.querySelector(".rhx button").getAttribute("data-rtt-ss-how"), "home_hero"); assert.ok(d.documentElement.classList.contains("rhx-top") && d.documentElement.classList.contains("a"));
  assert.deepEqual([...d.querySelectorAll(".rhx a")].map((x) => x.getAttribute("href")), [RIDES_URL, "/the-book", "/train-museums", "/amtrak-routes-with-kids", "/train-trips-with-kids"]);
  assert.equal(homeEpic(o, true), o, "same result twice"); assert.equal(homeEpic(P, false), P, "off: untouched"); assert.equal(homeEpic("<p>x</p>", true), "<p>x</p>");
});
console.log(`${n} home train tests passed`);
