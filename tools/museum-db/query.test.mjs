// Loads out/museums.sql.gz into SQLite and holds the search to it. node --no-warnings tools/museum-db/query.test.mjs
import { DatabaseSync } from "node:sqlite"; import { gunzipSync } from "node:zlib"; import { readFileSync } from "node:fs"; import assert from "node:assert";
import { museumSearch } from "../../worker/src/museum-search.js";
const file = process.argv[2], sql = file ? readFileSync(file, "utf8") : gunzipSync(readFileSync(new URL("./out/museums.sql.gz", import.meta.url))).toString();
const d = new DatabaseSync(":memory:"); d.exec(sql); d.exec(sql);   // twice: the load must be safe to repeat
let most = 0;   // D1 allows 100 bound values a query, and LIKE patterns of 50 bytes
const db = { prepare: (s) => ({ bind: (...b) => { most = Math.max(most, b.length); assert.ok(b.length <= 100, "too many bound values"); assert.ok(!b.some((x) => x === undefined), "undefined bound: " + s.slice(0, 80)); return { all: async () => ({ results: d.prepare(s).all(...b) }) }; } }) };
const place = async (t) => ({ denver: { lat: 39.74, lng: -104.99, nm: "Denver, CO" } })[t] || null;
const go = (q, o = {}) => museumSearch(db, q, { limit: 5, place, ...o }), n = (s) => d.prepare(s).get().n;
assert.equal(/[\w.+-]+@[\w-]+\.[a-z]/i.test(sql), false, "no email addresses");
assert.ok(n("SELECT count(*) n FROM mu_museums") >= 640); assert.equal(n("SELECT count(*) n FROM mu_features WHERE slug NOT IN (SELECT slug FROM mu_museums)"), 0);
assert.ok(/^\d{4}-/.test(d.prepare("SELECT value v FROM mu_meta WHERE key = 'built_at'").get().v));
for (const t of d.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND sql NOT LIKE '%VIRTUAL%'").all()) assert.ok(t.name.startsWith("mu_") || t.name === "sqlite_sequence", "only mu_ tables: " + t.name);
assert.ok(!/(DROP|CREATE|INSERT INTO|DELETE FROM|UPDATE)\s+(TABLE |VIRTUAL TABLE |INDEX )?(IF EXISTS )?(?!mu_)[a-z]\w*[ (;]/.test(sql.replace(/'(?:[^']|'')*'/g, "''")), "touches nothing but mu_ tables");

// 1. searches people really made, from the site's search log, and misspellings
let ok = 0; const miss = []; for (const l of readFileSync(new URL("./searches.txt", import.meta.url), "utf8").trim().split("\n")) { const [slug, qs] = l.split("|"); for (const q of qs.split(";")) for (const p of ["", "museums "]) { const r = await go(p + q); if (r.rows[0]?.slug.includes(slug)) ok++; else miss.push(`${p + q} -> ${r.rows[0]?.slug}`); } }
if (miss.length) console.log("missed:\n  " + miss.join("\n  ")); assert.ok(ok / (ok + miss.length) >= 0.97, `real searches: ${ok} of ${ok + miss.length}`);

// 2. answers a family would act on
const first = async (q, slug) => { const r = await go(q); assert.ok(r.rows[0]?.slug.includes(slug), `${q}: ${r.rows[0]?.slug}`); return r; };
await first("steam train rides near Denver", "colorado-railroad-museum"); await first("CSRM", "california-state-railroad-museum"); await first("Nickel Plate 765", "fort-wayne"); await first("open Monday near Sacramento", "sacramento");
{ const g = (await go("galloping goose")).rows.map((r) => r.slug).join(); assert.ok(/ridgway/.test(g) && /colorado-railroad-museum/.test(g), g); }
assert.equal((await first("does Strasburg Rail Road allow dogs", "strasburg-rail-road")).answer.value, "no");
const all = async (q) => (await go(q, { limit: 700 })).rows, F = (s, k) => d.prepare("SELECT value v FROM mu_features WHERE slug = ? AND key = ?").get(s, k)?.v;
assert.ok(!(await all("dog friendly train rides in Pennsylvania")).some((r) => /steamtown|strasburg/.test(r.slug)), "service animals only is not dog friendly");
assert.ok(!(await all("EBT discount")).some((r) => /east-broad-top/.test(r.slug)), "EBT the railroad is not EBT the card");
assert.ok((await all("free train museums in Texas")).every((r) => r.is_free === 1 && r.state === "TX"));
assert.ok((await all("santa trains")).every((r) => F(r.slug, "santa_train") === "yes")); assert.ok(!(await all("Santa Fe depot")).length || !(await go("Santa Fe depot")).read.feats.includes("santa_train"), "Santa Fe is not Santa");
assert.ok((await all("train rides under $15")).every((r) => r.is_free || r.price_adult <= 15)); assert.ok((await all("wheelchair accessible train rides")).every((r) => F(r.slug, "wheelchair") !== "no"));
for (const s of ["tennessee-valley-railroad-museum-chattanooga", "monticello-railway-museum-illinois"]) assert.equal(F(s, "train_rides"), "yes", s);
assert.ok(!(await go("train rides", { limit: 60 })).rows.some((r) => r.status === "closed"), "closed railroads are not offered");

for (const [s, nm] of [["museums in Kansas City", "Kansas City, MO"], ["train rides Oklahoma City", "Oklahoma City, OK"], ["Virginia City Nevada trains", "Virginia City, NV"]]) assert.equal((await go(s)).read.near, nm, s);
assert.deepEqual((await go("Harrison")).typo, {}, "a real name is not a misspelling");

// 3. nothing typed can break it
const words = "steam near free dogs in the 4-8-4 \" ' * ( ) : ^ - + AND OR NOT NEAR NULL ; DROP TABLE mu_museums -- % _ \\ é 汉字 🚂 $ $5 under 0 -1 , , TX , ZZ .. // <b> {} [] ? ! \u0000 \n \t".split(" ");
let seed = 7; const rnd = (k) => (seed = seed * 16807 % 2147483647) % k;
for (const q of ["", " ", null, undefined, 0, "a", '"', "''", "*", "NEAR(", "AND", "NOT NOT", "x".repeat(5000), "museum ".repeat(300), "a b c d e f g h i j k l m n o p q r s t u v w x y z ".repeat(6), "🚂", "%", "_", "Robert'); DROP TABLE mu_museums;--"]) await go(q);
for (let i = 0; i < 1500; i++) await go(Array.from({ length: 1 + rnd(9) }, () => words[rnd(words.length)]).join(rnd(3) ? " " : ""));
assert.ok(n("SELECT count(*) n FROM mu_museums") >= 640);

// 4. fast enough
const t = performance.now(); for (let i = 0; i < 60; i++) await go(["steam train rides near Denver", "steemtown", "birthday party georgia"][i % 3]); const ms = (performance.now() - t) / 60; assert.ok(ms < 60, `slow: ${ms}`);
console.log(`museum search: all checks passed. ${ok} of ${ok + miss.length} real searches, 1,519 hostile ones, ${ms.toFixed(1)} ms each, at most ${most} bound values`);
