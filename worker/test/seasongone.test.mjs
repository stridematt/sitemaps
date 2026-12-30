import test from "node:test";
import assert from "node:assert/strict";
import { isGone, goneResponse, goneSitemap, goneLinks } from "../src/season-gone.js";

test("gone: the events section, its hub, state collections, guides, weekend pages, moved events, .md copies", () => {
  for (const p of ["/christmas-events", "/christmas-events/", "/christmas-events/zimbabwe", "/christmas-events-for-kids", "/christmas-events-for-kids.md",
    "/christmas-events-for-kids/near.json", "/christmas-events/holiday-festival-of-trains-baltimore-md", "/christmas-events/garden-railway-at-longwood-gardens-kennett-square-pa/", "/ohio-events", "/ohio-events-1", "/ohio-events/best-christmas-activities",
    "/ohio-events/cleveland/best-christmas-activities/this-weekend", "/new-york-events/new-york-city/best-christmas-activities/100th-macys-thanksgiving-day-parade",
    "/united-kingdom-events/london/best-christmas-activities", "/Ohio-Events/?x=1",
    "/christmas-eve-services-near-me", "/christmas-eve-services-near-me.md", "/add-christmas-eve-service", "/update-christmas-eve-service", "/christmas-eve-services",
    "/christmas-eve-services/new-york-ny", "/christmas-eve-services-uk/london", "/gottesdienste-heiligabend-deutschland-1/berlin", "/churches/danish-seamens-church-brooklyn-ny",
    "/churches-uk/x", "/messes-de-noel-france/paris", "/noel-avec-les-enfants", "/noel-avec-les-enfants/paris", "/weihnachten-mit-kindern/frankfurt", "/kerstavond-noel-belgie-belgique/liege", "/eglises-france/chapelle-du-sacre-cur-chapelle-polonaise-de-la-cite-du-21-harnes-fr", "/kirchen-in-deutschland/x", "/kyrkor-sverige/x", "/kyokai-nihon/x", "/biserici-romania-1/x", "/gudstjanst-julafton-sverige", "/list-your-christmas-event", "/remove-your-christmas-event-listing", "/retirer-votre-fiche-evenement-de-noel", "/how-we-verify-christmas-events", "/merry-christmas-in-different-languages", "/merry-christmas/germany", "/christmas-live-around-the-world", "/christmas-live-press-release", "/christmas-eve-tracker", "/christmas-train-rides/ohio/this-weekend", "/christmas-train-rides/new-york/this-weekend.md"]) assert.equal(isGone(p), true, p);
});
test("kept: trains, train events the train pages link to, everything else", () => {
  for (const p of ["/", "/christmas-train-rides", "/christmas-train-rides/near.json", "/blog/christmas-train-ride-ohio", "/train-museums", "/the-book",
    "/featured-listing-terms", "/christmas-train-rides/ohio", "/christmas-train-rides/ohio/some-ride", "/christmas-trains-europe", "/santa-trains", "/treni-di-natale", "/adventzuege", "/blog/christmas-eve-traditions", "/church-of-x",
    "/halloween-train-rides", "/experiences", "/weihnachtszuege", "/trains-de-noel-france"]) assert.equal(isGone(p), false, p);
});
test("410 page: status, headers and Matt's words", async () => {
  const r = goneResponse(new Request("https://www.rallytakesthetrain.com/christmas-events/x"));
  assert.equal(r.status, 410);
  assert.equal(r.headers.get("x-robots-tag"), "noindex");
  const h = await r.text();
  for (const w of ["We hope you had a wonderful Christmas!", "Thank you for spending the season with Rally and our family. Our Christmas events guide is resting for the winter and will be back in fall 2027.",
    "Want to know when it returns? Leave your email and we'll let you know.", "Until then, come explore with us:", 'href="/">Explore Rally Takes the Train', 'Rally Takes the Train is a family-run platform', 'href="/the-book">Get the book Rally Takes The Train'])
    assert.ok(h.includes(w), w);
  const head = goneResponse(new Request("https://www.rallytakesthetrain.com/ohio-events", { method: "HEAD" }));
  assert.equal(head.status, 410); assert.equal(await head.text(), "");
});
test("sitemaps drop gone pages only", () => {
  const u = (p) => `  <url>\n    <loc>https://www.rallytakesthetrain.com${p}</loc>\n  </url>\n`;
  const x = `<?xml version="1.0"?><urlset>\n${u("/ohio-events/best-christmas-activities")}${u("/christmas-train-rides")}${u("/christmas-events/zimbabwe")}${u("/christmas-events/holiday-festival-of-trains-baltimore-md")}</urlset>`;
  const o = goneSitemap(x);
  assert.ok(!o.includes("ohio-events") && !o.includes("zimbabwe"));
  assert.ok(o.includes("/christmas-train-rides<") && !o.includes("holiday-festival-of-trains"));
});
test("links: menu item out, cards out, other links become words, scripts untouched", () => {
  const h = `<div class="header-nav-item header-nav-item--collection"><a href="/christmas-train-rides">Christmas Trains</a></div><div class="header-nav-item header-nav-item--collection" data-hn-more><a href="/christmas-events-for-kids" data-animation-role="header-element">Christmas Events</a></div>`
    + `<div class="container header-menu-nav-item header-menu-nav-item--collection"><a href="/christmas-events-for-kids"><div class="header-menu-nav-item-content">Christmas Events</div></a></div>`
    + `<a class="rtt-xl__card" href="/christmas-events-for-kids"><span>Card</span></a><p>See <a href="https://www.rallytakesthetrain.com/ohio-events/best-christmas-activities">events in Ohio</a> and <a href="/the-book">the book</a>.</p>`
    + `<script>var s='<a href="/christmas-events-for-kids">x</a>'</script>`;
  const o0 = goneLinks('<p class="rtt-rc__wk"><a href="/christmas-train-rides/ohio/this-weekend">3 trains this weekend in Ohio</a></p><a class="rtt-tr__all" href="https://www.rallytakesthetrain.com/christmas-train-rides/ohio/this-weekend"><span>x</span></a><a href="/christmas-train-rides/ohio">Ohio</a>');
  assert.equal(o0, '<p class="rtt-rc__wk"></p><a href="/christmas-train-rides/ohio">Ohio</a>');
  const o = goneLinks(h);
  assert.ok(!o.includes(">Christmas Events<") && o.includes("Christmas Trains"));
  assert.ok(!o.includes("rtt-xl__card"));
  assert.ok(o.includes("See events in Ohio and") && o.includes('href="/the-book"'));
  assert.ok(o.includes(`<script>var s='<a href="/christmas-events-for-kids">x</a>'</script>`));
});

test("clean sitemaps: category and tag pages, /home, /shop/books and the Bing-only files come out", async () => {
  const { isArchive, archiveNoindex } = await import("../src/season-gone.js");
  const u = (p) => `  <url>\n    <loc>https://www.rallytakesthetrain.com${p}</loc>\n  </url>\n`;
  const x = `<?xml version="1.0"?><urlset>\n${u("/blog/category/Amtrak+With+Kids")}${u("/museums/tag/Military+Park")}${u("/home")}${u("/shop/books")}${u("/shop")}${u("/blog/amtrak-with-kids")}${u("/santa-trains/bluebell-sheffield-park")}</urlset>`;
  const o = goneSitemap(x);
  for (const p of ["/blog/category/", "/museums/tag/", ">https://www.rallytakesthetrain.com/home<", "/shop/books"]) assert.ok(!o.includes(p), p);
  for (const p of ["/shop<", "/blog/amtrak-with-kids", "/santa-trains/bluebell-sheffield-park"]) assert.ok(o.includes(p), p);
  const ix = `<sitemapindex><sitemap><loc>https://www.rallytakesthetrain.com/sitemap0.xml</loc></sitemap><sitemap><loc>https://www.rallytakesthetrain.com/sitemap-today-pages.xml</loc></sitemap><sitemap><loc>https://www.rallytakesthetrain.com/sitemap-bing-events.xml</loc></sitemap></sitemapindex>`;
  const oi = goneSitemap(ix);
  assert.ok(oi.includes("sitemap0.xml") && !oi.includes("today-pages") && !oi.includes("bing-events"));
  assert.equal(isGone("/sitemap-bing-events.xml"), true);
  assert.equal(isArchive("/blog/category/x"), true); assert.equal(isArchive("/blog/x"), false);
  const r = await archiveNoindex(new Response('<html><head><meta name="googlebot" content="noindex, follow"><title>t</title></head></html>', { headers: { "content-type": "text/html", "x-robots-tag": "googlebot: noindex, follow" } }), "/blog/tag/trains");
  const t = await r.text();
  assert.equal(r.headers.get("x-robots-tag"), "noindex, follow");
  assert.ok(t.includes('<meta name="robots" content="noindex, follow">') && !t.includes('name="googlebot"'));
  const k = await archiveNoindex(new Response("<html><head></head></html>", { headers: { "content-type": "text/html" } }), "/santa-trains/bluebell-sheffield-park");
  assert.equal(k.headers.get("x-robots-tag"), null);
});
