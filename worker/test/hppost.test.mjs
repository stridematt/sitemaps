// The Harry Potter article: links to the series page, no free trial (src/hp-post.js)
import test from "node:test"; import assert from "node:assert/strict";
import { hpPost } from "../src/hp-post.js";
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
