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
<div class="blog-item-content-wrapper"><div class="rhp"><p class="rhp-byline">Updated December 20, 2026</p><div class="rhp-quick"><ul><li><strong>When:</strong> Friday, December 25, 2026, at 12:00 a.m. PT / 3:00 a.m. ET, two episodes at once</li></ul><p class="rhp-count" id="rhp-count" hidden></p><a data-aff="top_box" href="${OLD}">Start</a></div>
<div class="rhp-video"><p class="rhp-video__cap">Official final trailer from HBO Max. The series premieres December 25.</p></div><nav class="rhp-jump"><a href="#how-to-watch">How</a><a href="#episode-schedule">S</a><a href="#harry-potter-movies">M</a></nav>
<h2 id="our-story">Us</h2><h2 id="how-to-watch">How</h2><ol><li>On Christmas morning, press play. The first two episodes unlock at 12:00 a.m. PT.</li></ol><div class="rhp-cta"><p class="rhp-cta__head">Set it up before Christmas Eve</p><p class="rhp-cta__sub">Christmas Eve is busy enough. Add it early.</p></div>
<h3>Premiere time where you live</h3><p>old</p><h3 id="watch-party">Party</h3><p>cloth</p><h3 id="episode-schedule">Schedule</h3><p>table</p><h2 id="harry-potter-movies">Movies</h2>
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
  assert.deepEqual([...d.querySelectorAll(".rhp-quick,h2,h3,.rhp-video")].map((x) => x.id || x.className), ["rhp-quick", "how-to-watch", "episode-schedule", "rhp-video", "our-story", "watch-party", "harry-potter-movies"]);
  assert.equal(d.querySelectorAll(".rhp-jump a").length, 1); assert.doesNotMatch(d.querySelector(".rhp").textContent, /Christmas (Eve|morning)|premiere|December 20/i); assert.doesNotMatch(o, /premieres Dec/); assert.ok(!o.includes("rhp-fastjs"));
  assert.equal(hpPost(o, PASSPOP_POST, at(12, 26, 14)), o, "twice is the same as once");
});
test("a cached copy puts itself right in the browser, and the hero button is counted once", () => {
  const o = hpPost(post, PASSPOP_POST, at(12, 26, 14)), ev = [];
  const w = new JSDOM(o, { runScripts: "dangerously", beforeParse(w) { w.Date.now = () => at(1, 12, 1); w.gtag = (...a) => ev.push(a); w.matchMedia = () => ({ matches: false }); w.setInterval = () => 0; } }).window, a = w.document.querySelector("#rhp-fast a");
  assert.equal(a.textContent, "Watch Episodes 1 to 4 Now"); assert.match(w.document.getElementById("rhp-count").textContent, /Episode 5 in 6 days/); assert.equal(w.document.getElementById("rhp-count").hidden, false);
  a.addEventListener("click", (e) => e.preventDefault()); a.click(); assert.deepEqual(ev.map((e) => [e[1], e[2].placement]), [["hbo_max_click", "hero_desktop"], ["affiliate_click", "hero_desktop"]]);
});
