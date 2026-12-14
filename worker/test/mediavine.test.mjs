// Mediavine targeting (mediavine.js, Dec 13 2026): homepage script, mv-ad-slot, new slots, mv-dual-edge
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { mvInject, MV_HOME_SKIP, MV_HOME_ON, MV_JS } from "../src/mediavine.js";
let n = 0; const t = async (name, fn) => { await fn(); n++; console.log("ok", name); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const WRAP = `<script>${MV_HOME_SKIP}s.async=true;s.src='https://scripts.mediavine.com/tags/abc.js';d.head.appendChild(s);})(document);</script>`;
const page = (body, head = "", cls = "") => `<html${cls ? ` class="${cls}"` : ""}><head>${head}</head><body>${body}</body></html>`;

await t("homepage: the wrapper's homepage check is taken out, nothing else is added", () => {
  const out = mvInject(page("<main><h2>a</h2></main>", WRAP), "/");
  assert.ok(out.includes(MV_HOME_ON + "s.async=true") && !out.includes(MV_HOME_SKIP));
  assert.ok(!out.includes('id="rtt-mv-js"') && !out.includes('id="rtt-mv-css"'));
});
await t("homepage: an edited wrapper or another script with the same start is left alone", () => {
  const other = `<script>${MV_HOME_SKIP}s.src='/other.js';</script>`;
  assert.equal(mvInject(page("", other), "/"), page("", other));
});
await t("other pages: the wrapper is untouched, the style and the script go in once; Our Story gets nothing", () => {
  const out = mvInject(page("<main></main>", WRAP), "/blog/x");
  assert.ok(out.includes(MV_HOME_SKIP));
  assert.equal(out.split('id="rtt-mv-js"').length, 2); assert.equal(out.split('id="rtt-mv-css"').length, 2);
  assert.equal(mvInject(out, "/blog/x"), out);
  assert.equal(mvInject(page("<main></main>"), "/our-story"), page("<main></main>"));
});

const open = async (path, body, setup, cls) => {
  const dom = new JSDOM(page(body, "", cls).replace("</body>", MV_JS + "</body>"), { url: "https://www.rallytakesthetrain.com" + path, runScripts: "dangerously", pretendToBeVisual: true,
    beforeParse(w) { w.HTMLElement.prototype.getClientRects = function () { return [{}]; }; setup && setup(w); } });
  await sleep(1500); return dom.window;
};
const AD = '<aside class="rtt-ad rtt-ad--flow" aria-label="Advertisement"><p class="rtt-ad__label">Advertisement</p><ins class="adsbygoogle"></ins></aside>';
const BOOK = '<aside class="rtt-ad rtt-ad--city rtt-ad--book" aria-label="Rally"><a data-book-ad="x" href="#">book</a></aside>';
const GG = '<aside class="rtt-ad rtt-ad--city rtt-ad--gg" aria-label="Deals"><a data-book-ad="g" href="#">g</a></aside>';
const LF = '<aside class="rtt-ad rtt-ad--lf" aria-label="Amazon deals"><a data-book-ad="audible" href="#">a</a></aside>';

await t("display ads get mv-ad-slot, the site's own book, deal and Audible cards never do", async () => {
  const w = await open("/christmas-train-rides", `<article class="rtt-lp">${AD}${BOOK}${GG}${LF}<aside class="rtt-ad rtt-ad--x"><p class="rtt-ad__label">Advertisement</p></aside></article>`);
  const tagged = [...w.document.querySelectorAll("aside.mv-ad-slot")].map((a) => a.className);
  assert.deepEqual(tagged, ["rtt-ad rtt-ad--flow mv-ad-slot", "rtt-ad rtt-ad--x mv-ad-slot"]);
});
await t("ads the site adds later are tagged too", async () => {
  const w = await open("/christmas-train-rides", `<article class="rtt-lp"></article>`);
  const a = w.document.createElement("aside"); a.className = "rtt-ad rtt-ad--hub"; a.setAttribute("aria-label", "Advertisement");
  w.document.querySelector("article").appendChild(a); await sleep(20);
  assert.ok(a.classList.contains("mv-ad-slot"));
});
await t("the landing page article is the dual edge wrapper", async () => {
  const w = await open("/christmas-train-rides", `<article class="rtt-lp" id="x">${AD}</article>`);
  assert.equal(w.document.querySelector(".mv-dual-edge").id, "x");
  assert.equal(w.document.querySelectorAll(".mv-dual-edge").length, 1);
});
await t("a post's sections side by side: the element holding them all is the wrapper", async () => {
  const w = await open("/blog/christmas-train-rides-by-state", `<div class="sqs-code-container" id="c"><div class="rtt-post"><div class="rtt-post"></div></div><section id="rtt-look-inside"></section><div class="rtt-post"></div></div>`);
  assert.equal(w.document.querySelector(".mv-dual-edge").id, "c");
});
await t("event cards: a Mediavine slot 3 cards after each house card when the cards carry no display ad", async () => {
  const c = (i) => `<section class="rtt-pe-ride" id="e${i}">e</section>`;
  let body = ""; for (let i = 0; i < 18; i++) { body += c(i); if (i % 6 === 5 && i < 17) body += BOOK; }
  const w = await open("/christmas-events/los-angeles-ca", `<div class="rtt-post"><div id="list">${body}</div></div>`);
  const seq = [...w.document.getElementById("list").children].map((x) => x.matches(".rtt-ad--mv") ? "M" : x.matches(".rtt-ad--book") ? "B" : "c").join("");
  assert.equal(seq, "cccMcccBcccMcccBcccMccc");
  assert.ok(w.document.querySelector(".rtt-ad--mv").classList.contains("mv-ad-slot"));
});
await t("event cards that already carry display ads get no more", async () => {
  let body = ""; for (let i = 0; i < 12; i++) body += `<section class="rtt-pe-ride">e</section>` + (i % 4 === 3 ? AD : "");
  const w = await open("/blog/christmas-train-ride-ohio", `<div id="list">${body}</div>`);
  assert.equal(w.document.querySelectorAll(".rtt-ad--mv").length, 0);
});
await t("nothing on kids-facing pages, the kids view or for Ad-Free pass holders", async () => {
  for (const [path, setup, cls] of [["/coloring-pages", (w) => { w.rttNoAds = true; }], ["/blog/x", null, "rtt-kids-mode"], ["/blog/x", null, "rtt-adfree"]]) {
    const w = await open(path, `<article class="rtt-lp">${AD}</article>`, setup, cls);
    assert.equal(w.document.querySelectorAll(".mv-ad-slot,.mv-dual-edge").length, 0, path);
  }
});
await t("the grown-ups view of museum pages is tagged although the museum pages are on the kids list", async () => {
  const w = await open("/museums/steamtown", `<article class="rtt-lp">${AD}</article>`, (x) => { x.rttNoAds = true; });
  assert.equal(w.document.querySelectorAll(".mv-ad-slot").length, 1);
});
console.log(`${n} passed`);
