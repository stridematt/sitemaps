// Loads out/museums.sql.gz into SQLite and checks searches families make. node --no-warnings tools/museum-db/query.test.mjs
import { DatabaseSync } from "node:sqlite"; import { gunzipSync } from "node:zlib"; import { readFileSync } from "node:fs"; import assert from "node:assert";
import { museumSearch } from "./query.mjs";
const sql = gunzipSync(readFileSync(new URL("./out/museums.sql.gz", import.meta.url))).toString();
const d = new DatabaseSync(":memory:"); d.exec(sql); d.exec(sql);   // twice: the load must be safe to repeat
const db = { prepare: (s) => ({ bind: (...b) => ({ all: async () => ({ results: d.prepare(s).all(...b) }) }) }) };
const place = async (t) => ({ denver: { lat: 39.74, lng: -104.99, nm: "Denver, CO" } })[t] || null;
const go = async (q) => await museumSearch(db, q, { limit: 5, place }), n = (s) => d.prepare(s).get().n;
assert.equal(/[\w.+-]+@[\w-]+\.[a-z]/i.test(sql), false, "no email addresses");
assert.ok(n("SELECT count(*) n FROM mu_museums") >= 650); assert.equal(n("SELECT count(*) n FROM mu_museums WHERE state IS NULL OR name = ''"), 0);
assert.equal(n("SELECT count(*) n FROM mu_features WHERE slug NOT IN (SELECT slug FROM mu_museums)"), 0);
const first = async (q, slug) => { const r = await go(q); assert.ok(r.rows[0]?.slug.includes(slug), `${q}: ${r.rows[0]?.slug}`); return r; };
await first("steam train rides near Denver", "colorado-railroad-museum"); await first("Steamtown", "steamtown"); await first("CSRM", "california-state-railroad-museum");
{ const g = (await go("galloping goose")).rows.map((r) => r.slug).join(); assert.ok(/ridgway/.test(g) && /colorado-railroad-museum/.test(g), g); } await first("Nickel Plate 765", "fort-wayne"); await first("museums boone scenic valley railroad iowa", "boone-and-scenic");
await first("open Monday near Sacramento", "sacramento");
assert.ok((await go("steam train museum")).total > 100);
assert.equal((await first("does Strasburg Rail Road allow dogs", "strasburg-rail-road")).answer.value, "no");
assert.ok(!(await go("dog friendly train rides in Pennsylvania")).rows.some((r) => /steamtown|strasburg/.test(r.slug)), "service animals only is not dog friendly");
assert.ok(!(await go("EBT discount")).rows.some((r) => /east-broad-top/.test(r.slug)), "EBT the railroad is not EBT the card");
assert.ok((await go("free train museums in Texas")).rows.every((r) => r.is_free === 1 && r.state === "TX"));
console.log("museum search: all checks passed");
