// Dec 29 2026: event images and image sitemaps answer 410; the purge deletes only files named in rtt_event_images.
import assert from "node:assert/strict";
import W, { purgeStep, eventFileCandidates } from "../src/index.js";

const TABLE = new Set(["ev-one-dec-5-2026", "christmas-events-chicago-2026-bean", "north-pole-railway-at-travel-town-los-angeles-ca-christmas-nov-27-to-dec-24-2026"]);   // gone rows; a trains/ row (christmas-train-rides-ohio-2026) is filtered out by the SQL itself
function db() {
  let state = null;
  return {
    prepare(sql) {
      const st = { args: [], bind(...a) { st.args = a; return st; },
        async first() {
          if (/FROM rtt_event_images WHERE file IN \(\?, \?\)/.test(sql)) return st.args.some((x) => TABLE.has(x)) ? { 1: 1 } : null;
          if (/FROM season_image_purge/.test(sql)) return state;
          return null; },
        async all() { if (/json_each/.test(sql)) return { results: JSON.parse(st.args[0]).filter((x) => TABLE.has(x)).map((file) => ({ file })) }; return { results: [] }; },
        async run() { if (/INSERT INTO season_image_purge/.test(sql)) { const [cursor, checked, deleted, done] = st.args; state = { cursor, checked, deleted, done }; } return {}; } };
      return st;
    },
  };
}
function bucket(keys) {
  const set = new Set(keys);
  return { set,
    async list({ limit, startAfter }) { const all = [...set].sort().filter((k) => !startAfter || k > startAfter); const page = all.slice(0, limit); return { objects: page.map((key) => ({ key })), truncated: all.length > limit }; },
    async delete(ks) { for (const k of ks) set.delete(k); },
    async get(k) { return set.has(k) ? { body: "x", httpEtag: "e" } : null; }, async head(k) { return set.has(k) ? { httpEtag: "e" } : null; } };
}
const keys = ["events/ev-one-dec-5-2026.jpg", "events/ev-one-dec-5-2026-16x9.jpg", "events/ev-one-dec-5-2026-4x3.jpg", "events/ev-one-dec-5-2026-1x1.jpg",
  "events/christmas-events-chicago-2026-bean-16x9.jpg", "events/or-portland-v2-1.jpg", "events/or-portland-v2-1-16x9.jpg", "events/gift-hub-teaser.js",
  "events/matthew-and-kelsey-cecil-family-christmas-photo.jpg", "events/christmas-train-rides-ohio-2026-16x9.jpg", "events/north-pole-railway-at-travel-town-los-angeles-ca-christmas-nov-27-to-dec-24-2026-16x9.jpg"];

assert.deepEqual(eventFileCandidates("a-b-4x3.jpg"), ["a-b-4x3", "a-b"]);
{
  const env = { EVENTS_DB: db(), IMAGES: bucket(keys) };
  const get = async (p) => W.fetch(new Request("https://www.rallytakesthetrain.com" + p), env, { waitUntil() {} });
  assert.equal((await get("/event-image-sitemap.xml")).status, 410);
  assert.equal((await get("/event-image-sitemap-3.xml")).status, 410);
  assert.equal((await get("/img/events/ev-one-dec-5-2026-16x9.jpg")).status, 410);
  assert.equal((await get("/img/events/or-portland-v2-1-16x9.jpg")).status, 200);
  assert.equal((await get("/img/events/gift-hub-teaser.js")).status, 200);
  assert.equal((await get("/img/events/christmas-train-rides-ohio-2026-16x9.jpg")).status, 200);
  assert.equal((await get("/img/events/north-pole-railway-at-travel-town-los-angeles-ca-christmas-nov-27-to-dec-24-2026-16x9.jpg")).status, 200);
  assert.equal((await get("/img/events/matthew-and-kelsey-cecil-family-christmas-photo.jpg")).status, 200);
}
{
  const IMAGES = bucket(keys), env = { EVENTS_DB: db(), IMAGES };
  let r; let n = 0;
  do { r = await purgeStep(env, 3); n++; } while (!r.done && n < 20);
  assert.equal(r.done, true);
  assert.equal(r.deleted, 5);
  assert.deepEqual([...IMAGES.set].sort(), ["events/christmas-train-rides-ohio-2026-16x9.jpg", "events/gift-hub-teaser.js", "events/matthew-and-kelsey-cecil-family-christmas-photo.jpg", "events/north-pole-railway-at-travel-town-los-angeles-ca-christmas-nov-27-to-dec-24-2026-16x9.jpg", "events/or-portland-v2-1-16x9.jpg", "events/or-portland-v2-1.jpg"]);
  assert.equal((await purgeStep(env, 3)).done, true);
}
console.log("season gone image tests passed");
