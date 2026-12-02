// Links to redirected pages go straight to the page that replaced it; card markers keep the old slug.
import assert from "node:assert/strict";
import W, { redirectLinks } from "../src/index.js";
const OLD = "/christmas-events/holiday-nostalgia-rides-new-york-ny";
const NEW = "/christmas-train-rides/new-york/holiday-nostalgia-train-on-the-subway-new-york-city";
let n = 0;
const ok = (name) => { n++; console.log("ok " + name); };

{
  const html = `<a href="${OLD}" data-rtt-evp="holiday-nostalgia-rides-new-york-ny">x</a><a href="https://www.rallytakesthetrain.com${OLD}#d2026-12-06">y</a>` +
    `<script type="application/ld+json">{"url":"https://www.rallytakesthetrain.com${OLD}","@id":"https://www.rallytakesthetrain.com${OLD}#event"}</script>`;
  const out = redirectLinks(html);
  assert.ok(out.includes(`href="${NEW}"`));
  assert.ok(out.includes(`href="https://www.rallytakesthetrain.com${NEW}#d2026-12-06"`));
  assert.ok(out.includes(`"url":"https://www.rallytakesthetrain.com${NEW}"`));
  assert.ok(out.includes(`data-rtt-evp="holiday-nostalgia-rides-new-york-ny"`), "card marker kept for counts");
  assert.ok(out.includes(`"@id":"https://www.rallytakesthetrain.com${OLD}#event"`), "node ids unchanged");
  ok("hrefs and schema urls point at the kept page");
}
{
  const html = `<a href="${OLD}-extra">z</a><a href="/christmas-events/other-ny">o</a>`;
  assert.equal(redirectLinks(html), html);
  ok("other pages and longer slugs untouched");
}
{
  for (const p of [OLD, "/christmas-events/santa-claus-express-at-pine-creek-railroad-in-allaire-state-wall-township-nj/"]) {
    const r = await W.fetch(new Request("https://www.rallytakesthetrain.com" + p), {}, { waitUntil() {} });
    assert.equal(r.status, 301);
  }
  ok("old addresses answer 301");
}
console.log(`${n} passed`);
