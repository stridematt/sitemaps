// Alabama's region and city guides: description from the guide's own templates with the live count, the H1 ending in
// the towns its area searches for, and the confirmed box on the live count. Run: node test/wkalregions.test.mjs
import assert from "node:assert/strict";
import { loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
const M = await import("../src/index.js");
await loadAllMoves(); freezeClock();
const G = { "north-alabama-al": "North Alabama", "birmingham-al": "Birmingham", "montgomery-al": "Montgomery", "gulf-coast-al": "Mobile and the Gulf Coast" };
for (const [f, city] of Object.entries(G)) {
  const C = (await import(`../src/wk-cities/${f}.js`)).default;
  assert.ok(C.descTpl && C.descTpl.length && C.h1Things && C.foundLive, f);
  // every template either fits at the largest likely count or has a shorter one after it
  const full = (t, n, fr) => t.replace(/\{n\}/g, n).replace(/\{fr\}/g, fr ? `, ${fr} free` : "").replace(/\{yr\}/g, "2026");
  assert.ok(full(C.descTpl[C.descTpl.length - 1], 99, 99).length <= 158, f + " last template fits");
  assert.ok(!C.descTpl.some((t) => /[–—!]|magic/i.test(t.replace(/Magic Christmas in Lights/g, ""))), f + " voice");
  const U = "https://www.rallytakesthetrain.com" + C.guide;
  const card = (id, d, free) => `<section class="rtt-pe-ride" id="${id}" data-xf-fl="${free ? "free" : ""}" data-cal="{&quot;n&quot;:&quot;Event ${id}&quot;,&quot;d&quot;:[[&quot;${d}&quot;,&quot;10:00&quot;,&quot;&quot;,&quot;&quot;]]}"><h3>Event ${id}</h3><a class="rtt-evp-h" href="/christmas-events/${id}-al">x</a></section>`;
  const html = `<!DOCTYPE html><html lang="en-US"><head><title>x</title><meta name="description" content="x"><link rel="canonical" href="${U}"></head><body><h1>Christmas Events in ${city} for Kids, Families and Couples (2026): 2 ${C.h1Things}, 1 Free</h1><section class="rtt-conf"><h2>31 Christmas events in ${city}, researched and confirmed</h2></section>${card("a", "2026-12-12", true)}${card("b", "2026-12-20", false)}</body></html>`;
  const g = M.guideSeo(html);
  const desc = (g.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  assert.ok(desc.startsWith("2 Christmas events in ") && desc.length <= 158, f + ": " + desc);
  assert.ok(g.includes(`>2 Christmas events in ${city}, researched and confirmed`), f + " box uses the live count");
  assert.ok(!(C.ogImage) || g.includes('property="og:image"'), f + " og image");
}
assert.ok(M.VOICE_PAGES.has("/alabama-events/birmingham/best-christmas-activities") && M.VOICE_PAGES.has("/alabama-events/mobile-gulf-coast/best-christmas-activities"));
console.log("ok Alabama region and city guides SEO\n1 passed");
