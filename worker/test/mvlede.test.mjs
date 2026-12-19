// Dec 19 2026: on a city guide no Mediavine slot stays in front of the intro paragraph (src/mediavine.js, lede()).
import test from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { MV_JS } from "../src/mediavine.js";

const page = (top) => `<!doctype html><html><body><main><div class="rtt-post">
<svg></svg>${top}<p class="rtt-post__lede">Intro</p><p class="rtt-fam">Our top pick this year</p><aside class="rpl-intro"></aside>
<section><h2>A</h2></section>${'<section class="rtt-pe-ride"><h3>x</h3></section>'.repeat(3)}<section><h2>B</h2></section><section><h2>C</h2></section>
</div></main>${MV_JS}</body></html>`;

function run(html) {
  const dom = new JSDOM(html, { runScripts: "dangerously", pretendToBeVisual: true, url: "https://www.rallytakesthetrain.com/california-events/san-diego/best-christmas-activities" });
  return new Promise((res) => dom.window.addEventListener("load", () => setTimeout(() => res(dom.window.document), 1500)));
}

test("a slot in front of the intro moves after the intro and its family notes", async () => {
  const d = await run(page('<aside class="rtt-ad rtt-ad--mv mv-ad-slot" aria-label="Advertisement"></aside>'));
  const post = d.querySelector(".rtt-post"), kids = [...post.children].map((e) => e.className || e.tagName);
  const lede = kids.indexOf("rtt-post__lede"), ad = kids.findIndex((c) => /rtt-ad--mv/.test(c));
  assert.ok(ad > lede, "ad after the intro: " + kids.join(" | "));
  assert.equal(kids[ad - 1], "rtt-fam");
});

test("a page with no slot up top is left alone", async () => {
  const d = await run(page(""));
  const post = d.querySelector(".rtt-post"), kids = [...post.children].map((e) => e.className || e.tagName);
  assert.equal(kids[1], "rtt-post__lede");
});
