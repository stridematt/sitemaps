// A state guide (wk-cities pool) counts the whole state in its title, description and main heading. Run: node test/wkpoolseo.test.mjs
import assert from "node:assert/strict";
import { loadAllMoves, freezeClock } from "./lib/wkfixture.mjs";
const M = await import("../src/index.js");
await loadAllMoves(); freezeClock();
const path = "/virginia-events/best-christmas-activities", U = "https://www.rallytakesthetrain.com" + path;
const card = (id, d, free) => `<section class="rtt-pe-ride" id="${id}" data-xf-fl="${free ? "free" : ""}" data-cal="{&quot;n&quot;:&quot;Event ${id}&quot;,&quot;d&quot;:[[&quot;${d}&quot;,&quot;10:00&quot;,&quot;&quot;,&quot;&quot;]]}"><h3>Event ${id}</h3><a class="rtt-evp-h" href="/christmas-events/${id}-va">x</a></section>`;
const html = `<!DOCTYPE html><html lang="en-US"><head><title>x</title><meta name="description" content="x"><link rel="canonical" href="${U}"></head><body><h1>Christmas Events in Virginia for Kids, Families and Couples (2026): 2 Activities and Things to Do, 1 Free</h1>${card("a", "2026-12-12", true)}${card("b", "2026-12-13", false)}</body></html>`;
const before = M.guideSeo(html);
M.WK_POOL_N.set(path, { day: "2026-12-09", n: 280, fr: 90, at: Date.now() });
const g = M.guideSeo(html);
assert.match((g.match(/<title>([^<]*)/) || [])[1], /\b280\b/, "title counts the state");
assert.match((g.match(/<meta name="description" content="([^"]*)"/) || [])[1], /All 280 Christmas events (?:and activities across|in) Virginia for 2026, 90 free/);
assert.match((g.match(/<h1[^>]*>([^<]*)/) || [])[1], /: 280 Activities and Things to Do, 90 Free$/);
assert.ok(!/\b280\b/.test((before.match(/<title>([^<]*)/) || [])[1] || ""), "without pool counts the guide's own count stays");
M.WK_POOL_N.set(path, { day: "2026-12-08", n: 280, fr: 90, at: Date.now() });
assert.ok(!/\b280\b/.test((M.guideSeo(html).match(/<title>([^<]*)/) || [])[1] || ""), "yesterday's pool counts are not used");
console.log("ok   state guide counts the whole state");
