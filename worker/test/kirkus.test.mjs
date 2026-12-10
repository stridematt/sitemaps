// Dec 9 2026: the Kirkus Reviews quote and its Review schema appear on the home page only.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { addKirkus, KIRKUS_URL, KIRKUS_QUOTE } from "../src/kirkus.js";
import { runHealer } from "../src/index.js";

const ROOT = new URL("../../", import.meta.url).pathname;
const live = JSON.parse(readFileSync(ROOT + "tools/truth/live.json", "utf8"));
const book = '<script type="application/ld+json">{"@context":"https://schema.org","@type":["Book","Product"],"@id":"https://www.rallytakesthetrain.com/#book","review":[{"@id":"https://www.rallytakesthetrain.com/#review-1"}]}</script>';
const page = `<html><body><div class="rh-open"><ul class="rh-praise" aria-label="Reviews and recognition"><li>Kobo</li></ul><p>next</p></div>${book}</body></html>`;

let passed = 0;
const t = (name, fn) => { fn(); passed++; console.log("ok " + name); };

t("quote sits right after the praise strip", () => {
  const out = addKirkus(page);
  assert.ok(out);
  const i = out.indexOf("</ul>"), f = out.indexOf('<figure class="rh-kirkus" id="review-kirkus">');
  assert.ok(f > i && f < out.indexOf("<p>next</p>"));
  assert.ok(out.includes("&ldquo;The view from the train as it approaches the tunnel&rsquo;s end, emerging from darkness, is an artistic triumph.&rdquo;"));
  assert.ok(out.includes(`<a href="${KIRKUS_URL}" target="_blank" rel="noopener"><cite>Kirkus Reviews</cite>`));
});

t("visible text follows the voice rules", () => {
  const out = addKirkus(page);
  const fig = out.slice(out.indexOf('<figure class="rh-kirkus"'), out.indexOf("</figure>") + 9).replace(/<[^>]+>/g, "");
  assert.ok(!/[–—]|&mdash;|&ndash;| - |!/.test(fig), fig);
});

t("Review schema carries the Kirkus URL and links to the book both ways", () => {
  const out = addKirkus(page);
  const blocks = [...out.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const r = blocks.find((b) => b["@type"] === "Review");
  assert.equal(r["@id"], "https://www.rallytakesthetrain.com/#review-kirkus");
  assert.equal(r.url, KIRKUS_URL);
  assert.equal(r.reviewBody, KIRKUS_QUOTE);
  assert.equal(r.author.name, "Kirkus Reviews");
  assert.deepEqual(r.itemReviewed, { "@id": "https://www.rallytakesthetrain.com/#book" });
  const b = blocks.find((x) => Array.isArray(x["@type"]) && x["@type"].includes("Book"));
  assert.equal(b.review[0]["@id"], "https://www.rallytakesthetrain.com/#review-kirkus");
  assert.equal(b.review.length, 2);
});

t("added once, and skipped when the strip is missing", () => {
  const once = addKirkus(page);
  assert.equal(addKirkus(once), null);
  assert.equal(addKirkus("<html><body>no strip</body></html>"), null);
});

t("home page gets it through the healer; the other home-kind page does not", () => {
  for (const p of ["/", "/home"]) {
    const out = runHealer("home", page, live, p, "2026-12-09", null);
    assert.ok(out && out.includes('id="review-kirkus"'), p);
  }
  const other = runHealer("home", page, live, "/merry-christmas-in-different-languages", "2026-12-09", null);
  assert.ok(!(other || page).includes('id="review-kirkus"'));
});

console.log(`${passed} passed`);
