// The Harry Potter article: links to the series page, no free trial (src/hp-post.js)
import test from "node:test"; import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { hpPost, hpWeek } from "../src/hp-post.js";
import { PASSPOP_HBO, PASSPOP_POST } from "../src/passpop.js";
import { siteDiet } from "../src/index.js";
const OLD = "https://www.amazon.com/gp/video/channel/b828553f-5962-4bdb-a807-5e962b9c4cf4?tag=rallytakesthe-20";
const q = (n, t) => ({ "@type": "Question", name: n, acceptedAnswer: { "@type": "Answer", text: t } });
const T = "Is there a free trial of HBO Max on Prime Video?", A = "Right now, yes. Prime Video is offering a free trial of HBO Max, but these offers come and go, so check the Prime Video page for the current deal before you subscribe.";
const doc = `<html><head><script type="application/ld+json">${JSON.stringify({ "@type": "FAQPage", mainEntity: [q("One", "a"), q(T, A), q("Two", "b")] })}</script></head><body><main>
<a href="${OLD}" data-aff="top_box">Start HBO Max on Prime Video</a><p class="rhp-cta__fine">Prime Video is offering a free HBO Max trial for new subscribers right now; offers come and go. As an Amazon Associate we earn.</p>
<a href="${OLD}" data-aff="trailer">Get</a><p>Free trial for new subscribers right now; offers come and go. Affiliate link: we may earn a commission at no extra cost to you.</p>
<p>easy to cancel the subscription any time. Right now, Prime Video is also offering a free trial of HBO Max. These trials come and go, so check the current offer on the page before you sign up.</p>
<ol><li>Open the HBO Max page on <a href="${OLD}" target="_blank" data-aff="steps">Prime Video Channels</a>.</li></ol>
<details><summary>One</summary><p>a</p></details><details><summary>${T}</summary><p>${A}</p></details><details><summary>Two</summary><p>b</p></details></main>
<script>var hbo=/amazon\\.com\\/gp\\/video\\/(channel|storefront)/.test(h);</script></body></html>`;
test("links, words, FAQ and structured data", () => {
  const o = hpPost(doc, PASSPOP_POST);
  assert.ok(!o.includes("b828553f")); assert.equal(o.split(PASSPOP_HBO).length, 4); assert.doesNotMatch(o, /trial/i);
  assert.match(o, /Harry Potter series page on Prime Video<\/a>/); assert.match(o, /any time\.<\/p>/); assert.match(o, /As an Amazon Associate/); assert.match(o, /<p>Affiliate link: we may earn/);
  assert.deepEqual(JSON.parse(o.match(/ld\+json">([\s\S]*?)<\/script>/)[1]).mainEntity.map((x) => x.name), ["One", "Two"]);
  assert.equal(o.split("<details>").length, 3); assert.equal(hpPost(o, PASSPOP_POST), o);
});
test("the article's click script still counts the new address as HBO Max", () => {
  const re = new Function("h", hpPost(doc, PASSPOP_POST).match(/<script>(var hbo[^<]*)<\/script>/)[1] + "return hbo");
  assert.equal(re(PASSPOP_HBO), true); assert.equal(re("https://www.amazon.com/dp/1546129952?tag=rallytakesthe-20"), false);
});
test("only on that page, and wired into the Worker", () => {
  assert.equal(hpPost(doc, "/blog/other"), doc);
  const o = siteDiet(doc, PASSPOP_POST + "/"); assert.ok(!o.includes("b828553f")); assert.doesNotMatch(o.slice(o.indexOf("<main"), o.indexOf("</main>")), /HBO Max trial|trial of HBO/i);
});

const post = `<html><head><meta name="description" content="Where to watch Harry Potter this Christmas: the new HBO series premieres Dec 25 on HBO Max with all 8 movies. How to watch on Prime Video, plus the schedule."></head><body><div class="blog-item-top-wrapper"><div class="blog-item-title"><h1 class="entry-title entry-title--large">How to Watch the New Harry Potter Series and All 8 Movies This Christmas, Plus the True Story</h1></div></div>
<div class="blog-item-content-wrapper"><div class="rhp"><p class="rhp-byline">Updated December 20, 2026</p><div class="rhp-quick"><ul><li><strong>When:</strong> Friday, December 25, 2026, at 12:00 a.m. PT / 3:00 a.m. ET, two episodes at once</li><li><strong>Where:</strong> HBO and HBO Max, which you can add right inside Amazon Prime Video</li><li><strong>Price:</strong> HBO Max on Prime Video starts at $10.99 a month for Basic with Ads, before taxes</li></ul><p class="rhp-count" id="rhp-count" hidden></p><a data-aff="top_box" href="${OLD}">Start</a></div>
<div class="rhp-video"><p class="rhp-video__cap">Official final trailer from HBO Max. The series premieres December 25.</p></div><nav class="rhp-jump"><a href="#how-to-watch">How</a><a href="#episode-schedule">S</a><a href="#harry-potter-movies">M</a></nav>
<h2 id="our-story">Us</h2><h2 id="how-to-watch">How</h2><ol><li>On Christmas morning, press play. The first two episodes unlock at 12:00 a.m. PT.</li></ol><div class="rhp-cta"><p class="rhp-cta__head">Set it up before Christmas Eve</p><p class="rhp-cta__sub">Christmas Eve is busy enough. Add it early.</p></div>
<h3>Premiere time where you live</h3><p>old</p><h3 id="watch-party">Party</h3><p>cloth</p><h3 id="episode-schedule">Schedule</h3><div class="rhp-tw"><table class="rhp-table"><tbody><tr><td>old</td></tr></tbody></table></div><h2 id="harry-potter-movies">Movies</h2><h2 id="see-you">Bye</h2>
<div class="rhp-cta"><p class="rhp-cta__head">Ready for Christmas morning?</p><p class="rhp-cta__sub">Two episodes, 12:00 a.m. PT on December 25, streaming.</p></div></div>
<script id="rhp-fastjs">1</script><script id="rhp-countjs">2</script></div></body></html>`;
const at = (m, d, h) => Date.UTC(m === 12 ? 2026 : 2027, m - 1, d, h);
test("what is out and what is next, week by week to the finale", () => {
  const a = hpWeek(at(12, 26, 14)); assert.equal(a.line, "Episodes 1 and 2 are streaming now. Episode 3 arrives Sunday, January 3."); assert.equal(a.btn, "Watch Episodes 1 and 2 Now"); assert.equal(a.count, "\u2726 Episode 3 in 8 days, 11 hours \u2726");
  assert.equal(hpWeek(at(1, 4, 1) - 1000).count, "\u2726 Episode 3 in 0 hours, 1 min \u2726");
  assert.equal(hpWeek(at(1, 4, 1)).line, "Episodes 1 to 3 are streaming now. Episode 4 arrives Sunday, January 10.");
  for (const [i, d] of [["4", [1, 11]], ["5", [1, 18]], ["6", [1, 25]], ["7", [2, 1]]]) assert.equal(hpWeek(at(...d, 1)).btn, `Watch Episodes 1 to ${i} Now`);
  const f = hpWeek(at(2, 5, 1)); assert.match(f.line, /Episode 8, the finale, arrives Sunday, February 7\.$/); assert.match(f.count, /Finale in 3 days, 0 hours/);
  assert.equal(hpWeek(at(2, 8, 1)).btn, "Watch All 8 Episodes Now"); assert.doesNotMatch(hpWeek(at(3, 1, 1)).line, /arrives/);
});
test("the hero, the order of the page, and nothing from before the premiere", () => {
  const o = hpPost(post, PASSPOP_POST, at(12, 26, 14)), d = new JSDOM(o).window.document;
  assert.equal(d.querySelector("h1").textContent, "How to Watch the New Harry Potter Series"); const a = d.querySelector(".blog-item-top-wrapper > #rhp-fast a"); assert.equal(a.getAttribute("href"), PASSPOP_HBO); assert.equal(a.rel, "sponsored noopener"); assert.ok(a.hasAttribute("data-ke-skip"));
  assert.match(d.querySelector("#rhp-fast").textContent, /From \$10\.99 a month on Prime Video\. Cancel anytime\./);
  assert.deepEqual([...d.querySelectorAll(".rhp-quick,h2,h3,.rhp-video")].map((x) => x.id || x.className), ["rhp-quick", "how-to-watch", "hp-plans", "episode-schedule", "harry-potter-movies", "our-story", "parents-guide", "rhp-video", "episode-1", "episode-1-skips", "", "", "", "", "episode-2", "", "", "episode-2-train", "", "", "watch-party", "see-you"]);
  assert.equal(d.querySelectorAll(".rhp-jump").length, 1); assert.equal(d.querySelectorAll(".hp-nav a").length, 10); assert.equal(d.querySelectorAll(".hp-films li").length, 8); assert.doesNotMatch(d.querySelector(".rhp").textContent, /Christmas (Eve|morning)|premiere|December 20/i); assert.doesNotMatch(o, /premieres Dec/); assert.ok(!o.includes("rhp-fastjs"));
  assert.equal(hpPost(o, PASSPOP_POST, at(12, 26, 14)), o, "twice is the same as once");
});
test("a cached copy puts itself right in the browser, and the hero button is counted once", () => {
  const o = hpPost(post, PASSPOP_POST, at(12, 26, 14)), ev = [];
  const w = new JSDOM(o, { runScripts: "dangerously", beforeParse(w) { w.Date.now = () => at(1, 12, 1); w.gtag = (...a) => ev.push(a); w.matchMedia = () => ({ matches: false }); w.setInterval = () => 0; } }).window, a = w.document.querySelector("#rhp-fast a");
  assert.equal(a.textContent, "Watch Episodes 1 to 4 Now"); assert.match(w.document.getElementById("rhp-count").textContent, /Episode 5 in 6 days/); assert.equal(w.document.getElementById("rhp-count").hidden, false);
  a.addEventListener("click", (e) => e.preventDefault()); a.click(); assert.deepEqual(ev.map((e) => [e[1], e[2].placement]), [["hbo_max_click", "hero_desktop"], ["affiliate_click", "hero_desktop"]]);
});
test("no Prime needed, the season's cost, the plans, the parents' guide, one button text", () => {
  const o = hpPost(post, PASSPOP_POST, at(12, 26, 14)), d = new JSDOM(o).window.document, t = d.body.textContent;
  assert.match(d.querySelector("#rhp-fast b").textContent, /No Prime membership needed/); assert.match(d.querySelector(".rhp-quick").textContent, /Do I need Prime\? No\./); assert.match(d.querySelector(".rhp-quick").textContent, /From \$10\.99 a month\. Two months of Basic with Ads, \$21\.98/);
  assert.equal(d.querySelectorAll(".hp-plan").length, 3); assert.deepEqual([...d.querySelectorAll("a.hp-plan")].map((x) => [x.dataset.aff, x.getAttribute("href") === PASSPOP_HBO, x.target, x.rel]), ["plan_basic", "plan_standard", "plan_premium"].map((k) => [k, true, "_blank", "sponsored noopener"])); assert.doesNotMatch(o, /not through Prime Video|sold by HBO Max/); assert.equal(d.querySelectorAll(".hp-plan i").length, 2); assert.match(d.querySelector(".hp-kids").textContent, /8 and up/); assert.ok(!/href="[^"]*commonsensemedia/.test(o), "named, not linked (Matt)"); assert.doesNotMatch(d.querySelector(".hp-plans").textContent + d.querySelector(".hp-kids").textContent, /[!\u2013\u2014]|magical/i);
  for (const a of d.querySelectorAll('a.rhp-btn,[data-aff="top_box"]')) assert.equal(a.textContent, a.dataset.aff === "movies" ? "Get HBO Max on Prime Video" : "Watch Episodes 1 and 2 Now");
  assert.match(hpWeek(at(1, 8, 7)).cost, /^Two months/); assert.match(hpWeek(at(1, 8, 8)).cost, /^One month/); assert.ok(!t.includes("Start HBO Max"));
});
test("the browser script still runs as Cloudflare builds it (keepNames adds __name inside functions)", async () => {
  const { build } = await import("esbuild");
  for (const minify of [false, true]) {
    const r = await build({ entryPoints: [new URL("../src/hp-post.js", import.meta.url).pathname], bundle: true, write: false, format: "esm", keepNames: true, minify });
    const m = await import("data:text/javascript;base64," + Buffer.from(r.outputFiles[0].text).toString("base64")), ev = [], errs = [];
    const { VirtualConsole } = await import("jsdom"), vc = new VirtualConsole(); vc.on("jsdomError", (e) => { if (!/Not implemented/.test(e.message)) errs.push(e.message); });
    const w = new JSDOM(m.hpPost(post, PASSPOP_POST, at(12, 26, 14)), { runScripts: "dangerously", virtualConsole: vc, beforeParse(w) { w.Date.now = () => at(1, 12, 1); w.gtag = (...a) => ev.push(a[1]); w.matchMedia = () => ({ matches: true }); w.setInterval = () => 0; } }).window, a = w.document.querySelector("#rhp-fast a");
    assert.deepEqual(errs, []); assert.equal(a.textContent, "Watch Episodes 1 to 4 Now"); a.addEventListener("click", (e) => e.preventDefault()); a.click(); assert.deepEqual(ev, ["hbo_max_click", "affiliate_click"]);
  }
});
test("the schedule: out now, next, and the browser keeps it right", () => {
  const row = (d) => [...d.querySelectorAll("tr[data-ep]")].map((r) => r.lastElementChild.textContent + (r.classList.contains("next") ? "*" : ""));
  const o = hpPost(post, PASSPOP_POST, at(12, 26, 14)); assert.deepEqual(row(new JSDOM(o).window.document), ["Out now", "8 p.m. ET*", ...Array(5).fill("8 p.m. ET")]);
  const w = new JSDOM(o, { runScripts: "dangerously", beforeParse(w) { w.Date.now = () => at(1, 12, 1); w.setInterval = () => 0; w.matchMedia = () => ({ matches: true }); } }).window; assert.deepEqual(row(w.document).slice(0, 4), ["Out now", "Out now", "Out now", "8 p.m. ET*"]);
});
test("the photos: small copies for screens, the original for search, only these two", async () => {
  const { hpPhotos, hpImage } = await import("../src/hp-img.js"), img = '<img src="https://www.rallytakesthetrain.com/img/events/holden-hogwarts-express-christmas.jpg" width="1600">', o = hpPhotos(img);
  assert.match(o, /christmas-480\.webp 480w, .*christmas-800\.webp 800w" sizes=/); assert.equal(hpPhotos(o), o); assert.ok(o.includes("/img/events/holden-hogwarts-express-christmas.jpg"));
  const put = [], env = { TR_PHOTOS: { get: async (k) => k.startsWith("events/") ? { body: "x" } : null, put: async (k) => { put.push(k); } }, IMAGES: { input: () => ({ transform: (t) => ({ output: async () => ({ response: () => new Response(new Uint8Array(500 + t.width)) }) }) }) } }, ctx = { waitUntil() {} }, get = (p, e = env) => hpImage(p, new Request("https://x" + p), ctx, e);
  const r = await get("/img/book/hp/holden-hogwarts-express-christmas-480.webp"); assert.equal(r.status, 200); assert.equal(r.headers.get("content-type"), "image/webp"); assert.deepEqual(put, ["book/hp/holden-hogwarts-express-christmas-480.webp"]);
  assert.equal((await get("/img/book/hp/other-480.webp")).status, 404); assert.equal((await get("/img/book/hp/holden-hogwarts-express-christmas-9999.webp")).status, 404);
  assert.equal((await get("/img/book/hp/holden-hogwarts-express-christmas-480.webp", {})).status, 302, "the original if a copy cannot be made");
});
test("episode 1 with a five-year-old: Kelsey's notes, once, and nothing that says Holden has not seen it", () => {
  const src = post.replace('<h2 id="our-story">Us</h2>', '<h2 id="our-story">Us</h2><p>As parents, we have honestly questioned whether it is OK to let a five-year-old watch Harry Potter. We have not introduced Holden to it yet.</p><p>Our plan is to <a href="x" data-aff="inline_plan">watch the new series</a> together as a family on Christmas Day and fast forward. We will likely watch it ourselves in advance.</p><details><p>Every family has to make that call for their own child. Our son is five and has not seen any Harry Potter yet. We plan to preview the episodes ourselves first, then watch together on Christmas Day and skip past anything too scary.</p></details>');
  const o = hpPost(src, PASSPOP_POST, at(12, 26, 22)), d = new JSDOM(o).window.document;
  assert.equal(hpPost(o, PASSPOP_POST, at(12, 26, 22)), o); assert.equal(d.querySelectorAll("#episode-1").length, 1); assert.equal(d.querySelectorAll(".hp-skips:not(.hp-train) li").length, 6); assert.equal(d.querySelectorAll(".hp-skips li.skip").length, 3); assert.equal(d.querySelectorAll(".hp-asks details").length, 11);
  assert.doesNotMatch(d.body.textContent, /not introduced|not seen any|Our plan is|in advance|\u2014/); assert.match(d.body.textContent, /Episode 1 was OK with three skips/); assert.ok(d.querySelector('[data-aff="inline_plan"]'));
  assert.equal(d.querySelector("h1 + .hp-sub a").getAttribute("href"), "#parents-guide"); assert.equal(d.querySelectorAll(".hp-sub").length, 1); assert.equal(d.querySelectorAll('.hp-read[href="#episode-1"]').length, 1); assert.match(d.body.textContent, /So we watched both episodes with Holden/);
  assert.equal(d.querySelector('a.rhp-btn[data-aff="episode_1"]').getAttribute("href"), PASSPOP_HBO);
});
test("a jump inside the article is put right when ads push the target down, and stops when the reader scrolls", async () => {
  const run = async (move) => { let n = 0, tick; const w = new JSDOM(hpPost(post, PASSPOP_POST, at(12, 26, 22)), { runScripts: "dangerously", beforeParse(w) { w.matchMedia = () => ({ matches: true }); w.setInterval = (f, ms) => { if (ms === 500) tick = f; return 1; }; } }).window;
    const e = w.document.getElementById("parents-guide"); e.getBoundingClientRect = () => ({ top: n ? 100 : 776 }); e.scrollIntoView = () => { n++; }; w.document.querySelector(".hp-sub a").click(); if (move) w.dispatchEvent(new w.Event("wheel")); for (let i = 0; i < 6; i++) tick(); return n; };
  assert.equal(await run(false), 1); assert.equal(await run(true), 0);
});
test("episode 2 with a five-year-old, and nothing says they have not watched it", () => {
  const o = hpPost(post, PASSPOP_POST, at(12, 26, 22)), d = new JSDOM(o).window.document, t = d.body.textContent;
  assert.equal(d.querySelectorAll("#episode-2").length, 1); assert.equal(d.querySelectorAll(".hp-start").length, 1); assert.match(d.querySelector(".hp-start").textContent, /from 50:00/); const kit = d.querySelector('[data-aff="gift_magic_kit"]'); assert.equal(kit.getAttribute("href"), "https://www.amazon.com/dp/B0DJ93KDQ6?tag=rallytakesthe-20"); assert.equal(kit.rel, "sponsored noopener"); assert.equal(d.querySelector('[data-aff="gift_chocolate_frog"]').getAttribute("href"), "https://www.amazon.com/dp/B00600N5UQ?tag=rallytakesthe-20"); assert.match(d.querySelector(".hp-train").textContent, /Glenfinnan Viaduct/); assert.doesNotMatch(t, /Next up is episode 2|\u2014/);
  assert.equal(d.querySelector('a.rhp-btn[data-aff="episode_2"]').getAttribute("href"), PASSPOP_HBO);
});
test("the flow: every ad slot stays, the book follows the episodes, no heading is cut from its text", () => {
  const ad = '<aside class="rtt-ad mv-ad-slot"></aside>';
  const src = post.replace('<h2 id="our-story">Us</h2>', '<h2 id="our-story">Us</h2><p>a</p>' + ad + '<div class="rhp-duo">book</div><p>b</p><h2 id="true-story">Train</h2>' + ad).replace('<h3 id="episode-schedule">', ad + '<h3 id="episode-schedule">');
  const o = hpPost(src, PASSPOP_POST, at(12, 26, 22)), d = new JSDOM(o).window.document; assert.equal(d.querySelectorAll("aside.rtt-ad").length, 3); assert.equal(hpPost(o, PASSPOP_POST, at(12, 26, 22)), o);
  assert.equal(d.querySelector("#not-ready").nextElementSibling.className, "rhp-duo"); const i = (x) => o.indexOf('id="' + x + '"'); assert.ok(i("our-story") < i("parents-guide") && i("episode-2") < i("not-ready") && i("not-ready") < i("true-story"));
});
