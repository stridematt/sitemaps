// The hub finder links moved city pages at their new address and lists every flagship city under "Near you".
import assert from "node:assert/strict";
import { hubFlagshipData, hubFlagshipJs, hubAuditLd, hubAuditIntro, EXT_PAGES } from "../src/index.js";
const mv = { to: new Map([["/christmas-events/chicago-il", "/illinois-events/chicago/best-christmas-activities"], ["/christmas-events/new-york-ny", "/new-york-events/new-york-city/best-christmas-activities"]]) };
const D = hubFlagshipData({ c: [], p: [] }, mv);
assert.equal(D.mv["chicago-il"], "/illinois-events/chicago/best-christmas-activities");
assert.ok(D.fx.includes("/california-events/los-angeles/best-christmas-activities"));
assert.equal(D.fx.length, new Set(D.fx).size);   // no duplicates, whether or not batch 5 is in EXT_PAGES yet
for (const c of ["florida-events/miami", "wisconsin-events/milwaukee", "texas-events/plano", "virginia-events/richmond", "florida-events/west-palm-beach", "new-mexico-events/albuquerque", "arizona-events/tucson", "florida-events/sarasota", "ohio-events/akron", "florida-events/tampa"]) assert.ok(D.fx.includes("/" + c + "/best-christmas-activities") && D.au.includes("/" + c + "/best-christmas-activities"), c);
for (const u of EXT_PAGES) assert.ok(D.au.includes(u));
assert.ok(D.au.includes("/florida-events/miami/best-christmas-activities"));
const src = "p.page = pick(p.pages); p.url = BASE + p.page.s;\nesc(pg ? BASE + pg.s : p.url)\nt2 = gc.list.slice().sort(function (a, b) { return (b.flag || 0) - (a.flag || 0) || b.n - a.n || byName(a, b); }).slice(0, 2);";
const js = hubFlagshipJs(src);
assert.ok(!js.includes("p.url = BASE + p.page.s;") && js.includes("D.mv[p.page.s]") && js.includes("D.mv[pg.s]") && js.includes("Math.max(2, fxn)"));
// run the patched lines: three US flagships beat bigger plain cities; links are the new addresses
const BASE = "/christmas-events/", byName = (a, b) => a.name.localeCompare(b.name);
const pick = (x) => x[0];
const mk = (name, s, n, flag) => { const p = { name, pages: [{ s }], n, flag }; eval(js.split("\n")[0]); return p; };
const gc = { list: [mk("Houston", "houston-tx", 300), mk("New York City", "new-york-ny", 60, 1), mk("Los Angeles", "los-angeles-ca", 85), mk("Chicago", "chicago-il", 115), mk("Dallas", "dallas-tx", 200)] };
D.mv["los-angeles-ca"] = "/california-events/los-angeles/best-christmas-activities";
gc.list = gc.list.map((p) => mk(p.name, p.pages[0].s, p.n, p.flag));
let t2; eval(js.split("\n")[2]);
assert.deepEqual(t2.map((p) => p.name), ["New York City", "Chicago", "Los Angeles"]);
assert.ok(t2.every((p) => !p.url.startsWith("/christmas-events/")));
assert.equal(gc.list[0].url, "/christmas-events/houston-tx");
// a country with no flagship still gets its top two
const one = { list: [mk("A", "a", 5), mk("B", "b", 9), mk("C", "c", 1)] };
{ const gc = one; let t2; eval(js.split("\n")[2]); assert.deepEqual(t2.map((p) => p.name), ["B", "A"]); }

// Dec 3 2026: audited cities go under the fact-checked heading with Matt and Kelsey's byline; the rest stays under "Near you"
const home = `function homeBody() {
    var h = '', gc = CBY[NEAR], t2 = [];
    if (gc) {
      h += '<h3 class="xn-grp">Near you</h3><ul class="xn-list" role="list">' + placeRow(gc, '', 'Your country') + t2.map(function (p) { return cityRow(p, {ctx: gc.regs.length ? 'reg' : 'country', plain: true}); }).join('') + '</ul>';
    }
    return h;
  }`;
const hp = hubFlagshipJs(home);
assert.ok(hp.includes("xn-checked") && hp.includes('else h += \'<h3 class="xn-grp">Near you</h3>'));
const run = (list) => { const CBY = { US: { regs: [], list } }, NEAR = "US", placeRow = () => "<li>US</li>", cityRow = (p) => `<li>${p.name}</li>`; return new Function("D", "CBY", "NEAR", "placeRow", "cityRow", "t2in", hp.replace("t2 = [];", "t2 = t2in;") + "; return homeBody();")(D, CBY, NEAR, placeRow, cityRow, list); };
const out = run([{ name: "Chicago", url: "/illinois-events/chicago/best-christmas-activities" }, { name: "Akron", url: "/christmas-events/akron-oh" }]);
// Dec 4 2026: no "Near you" country row under the fact-checked guides; any other city under "More city guides near you"
const [top, rest] = out.split('<h3 class="xn-grp">More city guides near you</h3>');
assert.ok(top.includes("Newly updated and fact-checked city guides") && top.includes("<li>Chicago</li>") && !top.includes("Akron"));
assert.ok(!out.includes("<li>US</li>") && !out.includes(">Near you<") && rest.includes("<li>Akron</li>"));
assert.ok(!run([{ name: "Chicago", url: "/illinois-events/chicago/best-christmas-activities" }]).includes("More city guides near you"));
// the about box: folded behind "Who we are and why we built this", the report line and byline always showing, the 2020 story
const ai = hubAuditIntro(), dt = ai.indexOf('<details class="xn-aud__more">'), de = ai.indexOf("</details>");
assert.ok(dt > 0 && ai.indexOf("Who we are and why we built this") > dt && ai.indexOf("Christmas Day 2020 was one of the hardest days for our family") < de && ai.indexOf("Here is our full story") < de);
assert.ok(ai.indexOf('class="xn-aud__report"') > de && ai.indexOf('class="xn-aud__by"') > de && ai.indexOf('id="xn-checked"') < dt);
const none = run([{ name: "London", url: "/christmas-events/london" }]);
assert.ok(!none.includes("fact-checked") && none.startsWith('<h3 class="xn-grp">Near you</h3>'));   // no audited city: the old words
assert.ok(hubAuditIntro().includes('<time datetime="2026-12-14">Dec 14, 2026</time>') && !hubAuditIntro().includes('2026-12-04') && hubAuditIntro().includes('href="/our-story"') && hubAuditIntro().includes('href="/how-we-verify-christmas-events"'));
assert.ok(!/[–—!]/.test(hubAuditIntro().replace(/<style>[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ")));   // visible text: no dashes or exclamation marks
assert.ok(hubAuditIntro().includes('We only include events in this guide that we would take our kids to.') && hubAuditIntro().includes('/img/events/matthew-and-kelsey-cecil-family-christmas-photo-3x4.jpg'));
assert.ok(hubAuditIntro().includes('href="mailto:hello@rallytakesthetrain.com"') && hubAuditIntro().includes('href="/corgi-childrens-book"'));
// structured data: Matt and Kelsey as author and reviewer, reviewed Dec 3 2026; nothing removed
const ld = { "@context": "https://schema.org", "@graph": [{ "@type": "CollectionPage", "@id": "https://www.rallytakesthetrain.com/christmas-events-for-kids#page", name: "x", author: { "@id": "https://www.rallytakesthetrain.com/#kelsey" }, dateModified: "2026-11-10T02:30:00-08:00" }, { "@type": "Person", "@id": "https://www.rallytakesthetrain.com/#kelsey", name: "Kelsey Lizee Cecil" }] };
const page = `<script type="application/ld+json">${JSON.stringify(ld)}</script>`;
const J = JSON.parse(hubAuditLd(page).match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const cp = J["@graph"][0];
assert.deepEqual(cp.author.map((x) => x["@id"]), ["https://www.rallytakesthetrain.com/#kelsey", "https://www.rallytakesthetrain.com/#matt"]);
assert.deepEqual(cp.reviewedBy.map((x) => x["@id"]), cp.author.map((x) => x["@id"]));
assert.equal(cp.lastReviewed, "2026-12-14"); assert.equal(cp.dateModified, "2026-12-14"); assert.equal(cp.name, "x");
assert.ok(J["@graph"].some((n) => n["@id"].endsWith("#matt") && n.name === "Matthew Cecil"));
assert.ok(J["@graph"].some((n) => n["@id"].endsWith("#cecil-family-photo") && n["@type"] === "ImageObject" && n.width === 1200) && J["@graph"].find((n) => n["@id"].endsWith("#matt")).image["@id"].endsWith("#cecil-family-photo"));
assert.equal(hubAuditLd(hubAuditLd(page)), hubAuditLd(page));   // runs twice, same result
assert.equal(hubAuditLd("<script type=\"application/ld+json\">{\"@type\":\"WebPage\"}</script>"), "<script type=\"application/ld+json\">{\"@type\":\"WebPage\"}</script>");
console.log("ok hub flagships\n2 passed");
