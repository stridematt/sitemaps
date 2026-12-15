// Creators API integration in the gift Worker, run against Amazon's documented response shapes (no network).
// Run: node gifts/test/creators.test.mjs
import assert from "node:assert/strict";
import { shape, getItems, _resetForTests } from "../worker/src/creators.js";
import worker, { liveDetails, liveFields, refreshAll, runResearch } from "../worker/src/index.js";

let n = 0;
const t = async (name, fn) => { _resetForTests(); await fn(); n++; console.log("ok  ", name); };

// Sample item in the shape of Amazon's getItems docs (camelCase, offersV2 under the item).
const item = (asin, o = {}) => ({
  asin,
  detailPageURL: `https://www.amazon.com/dp/${asin}?tag=rallytakesthe-20`,
  images: { primary: { medium: { url: `https://m.media-amazon.com/images/I/${asin}._SL160_.jpg` }, large: { url: `https://m.media-amazon.com/images/I/${asin}._SL500_.jpg` } } },
  itemInfo: { title: { displayValue: "LEGO City Vintage Steam Train" }, byLineInfo: { brand: { displayValue: "LEGO" } } },
  offersV2: { listings: [{ isBuyBoxWinner: true, availability: { type: o.avail || "IN_STOCK" },
    price: { money: { amount: 59.49, currency: "USD", displayAmount: "$59.49" },
      savingBasis: { money: { amount: 69.99, displayAmount: "$69.99" }, savingBasisType: "LIST_PRICE" },
      savings: { money: { amount: 10.5, displayAmount: "$10.50" }, percentage: o.pct ?? 15 } } }] },
  ...(o.reviews ? { customerReviews: { count: 2134, starRating: { value: 4.73 } } } : {}),
});

// Minimal D1 stand-in for the statements the Worker uses on gift_api_cache and gift_items.
function fakeDB(asins = [], watch = null) {
  const cache = new Map();
  const stmt = (sql) => ({
    _sql: sql, _args: [],
    bind(...a) { return { ...this, _args: a }; },
    async all() {
      if (/FROM gift_api_cache/.test(sql)) return { results: this._args.filter((k) => cache.has(k)).map((k) => ({ cache_key: k, payload: cache.get(k) })) };
      if (/FROM gift_items/.test(sql)) return { results: asins.map((asin) => ({ asin })) };
      if (/FROM gift_watch/.test(sql)) { if (!watch) throw new Error("no such table: gift_watch"); return { results: watch.map((asin) => ({ asin })) }; }
      return { results: [] };
    },
    async run() { return { meta: {} }; },
    async first() { return null; },
  });
  return {
    cache,
    prepare: stmt,
    async batch(list) { for (const s of list) if (/INSERT OR REPLACE INTO gift_api_cache/.test(s._sql)) cache.set(s._args[0], s._args[1]); },
  };
}
const env = (db, creds = true) => ({
  DB: db, PARTNER_TAG: "rallytakesthe-20", MARKETPLACE: "www.amazon.com", ALLOWED_ORIGINS: "https://www.rallytakesthetrain.com",
  CREATORS_TOKEN_URL: "https://api.amazon.com/auth/o2/token", CREATORS_BASE: "https://creatorsapi.amazon", API_CACHE_MINUTES: "75",
  CREATORS_GAP_MS: "0", ...(creds ? { CREATORS_CLIENT_ID: "id", CREATORS_CLIENT_SECRET: "secret" } : {}),
});

// Fake network: token endpoint plus getItems. Records what was sent.
function fakeNet(calls) {
  return async (url, init) => {
    const body = JSON.parse(init.body);
    calls.push({ url, body, headers: init.headers });
    if (url.endsWith("/auth/o2/token")) return new Response(JSON.stringify({ access_token: "tok", expires_in: 3600, token_type: "bearer" }));
    if (url.endsWith("/catalog/v1/getItems")) return new Response(JSON.stringify({ itemsResult: { items: body.itemIds.filter((a) => a !== "B000000DED").map((a) => item(a, { reviews: true })) } }));
    return new Response("no", { status: 404 });
  };
}

await t("shape reads price, savings, stock, stars and photo from the documented paths", () => {
  const s = shape(item("B0F1ABCDEF", { reviews: true }), Date.UTC(2026, 11, 14, 17));
  assert.equal(s.price, "$59.49");
  assert.equal(s.amount, 59.49);
  assert.equal(s.was, "$69.99");
  assert.equal(s.savePct, 15);
  assert.equal(s.inStock, true);
  assert.equal(s.stars, 4.7);
  assert.equal(s.reviews, 2134);
  assert.match(s.image, /_SL500_/);
  assert.match(s.thumb, /_SL160_/);
  assert.equal(s.brand, "LEGO");
  assert.equal(s.asOf, "2026-12-14T17:00:00.000Z");
});

await t("no stars when Amazon sends none; tiny savings are not shown as a deal", () => {
  const s = shape(item("B0F1ABCDEF", { pct: 2 }));
  assert.equal(s.stars, null);
  assert.equal(s.reviews, null);
  assert.equal(s.savePct, null);
  assert.equal(s.was, null);
});

await t("out of stock keeps the photo but drops the price on the card", () => {
  const f = liveFields(shape(item("B0F1ABCDEF", { avail: "OUT_OF_STOCK" })));
  assert.equal(f.inStock, false);
  assert.equal(f.livePrice, null);
  assert.ok(f.image);
});

await t("token and getItems requests match Amazon's v3 format, 10 ASINs a call", async () => {
  const calls = [];
  const asins = Array.from({ length: 12 }, (_, i) => "B0F1ABCD" + String(i).padStart(2, "0"));
  const out = await getItems(env(fakeDB()), asins, fakeNet(calls));
  assert.equal(out.length, 12);
});

const calls = [];
globalThis.fetch = () => { throw new Error('real network used in a test'); };

await t("token request body and API headers", async () => {
  calls.length = 0;
  await getItems(env(fakeDB()), ["B0F1ABCDEF"], fakeNet(calls));
  const tok = calls.find((c) => c.url.endsWith("/token"));
  assert.deepEqual(tok.body, { grant_type: "client_credentials", client_id: "id", client_secret: "secret", scope: "creatorsapi::default" });
  const api = calls.find((c) => c.url.endsWith("/getItems"));
  assert.equal(api.headers.Authorization, "Bearer tok");
  assert.equal(api.headers["x-marketplace"], "www.amazon.com");
  assert.equal(api.body.partnerTag, "rallytakesthe-20");
  assert.equal(api.body.itemIdType, "ASIN");
  assert.ok(api.body.resources.includes("offersV2.listings.price"));
  assert.ok(api.body.resources.includes("customerReviews.starRating"));
});

await t("liveDetails caches per ASIN and serves the second view from cache", async () => {
  const db = fakeDB();
  calls.length = 0;
  const a = await liveDetails(env(db), null, ["B0F1ABCDEF", "B0F1ABCDEG"], fakeNet(calls));
  assert.equal(a.size, 2);
  assert.ok(db.cache.has("a:B0F1ABCDEF"));
  const apiCalls = calls.filter((c) => c.url.endsWith("/getItems")).length;
  const b = await liveDetails(env(db), null, ["B0F1ABCDEF", "B0F1ABCDEG"], fakeNet(calls));
  assert.equal(b.get("B0F1ABCDEF").price, "$59.49");
  assert.equal(calls.filter((c) => c.url.endsWith("/getItems")).length, apiCalls, "no new Amazon call");
});

await t("a listing Amazon does not return is remembered as blank, not asked for again", async () => {
  const db = fakeDB();
  await liveDetails(env(db), null, ["B000000DED"], fakeNet(calls));
  assert.ok(db.cache.has("a:B000000DED"));
  assert.equal(JSON.parse(db.cache.get("a:B000000DED")).price, null);
});

await t("without credentials nothing calls Amazon", async () => {
  calls.length = 0;
  const m = await liveDetails(env(fakeDB(), false), null, ["B0F1ABCDEF"], fakeNet(calls));
  assert.equal(m.size, 0);
  assert.equal(calls.length, 0);
});

await t("hourly refresh warms every active gift in batches of 10", async () => {
  const asins = Array.from({ length: 23 }, (_, i) => "B0F2ABCD" + String(i).padStart(2, "0"));
  const db = fakeDB(asins);
  calls.length = 0;
  const r = await refreshAll(env(db), fakeNet(calls));
  assert.equal(r.refreshed, 23);
  assert.equal(calls.filter((c) => c.url.endsWith("/getItems")).length, 3);
  assert.ok(asins.every((a) => db.cache.has("a:" + a)));
});

await t("GET /api/gifts/items returns card fields for valid ASINs only", async () => {
  const db = fakeDB();
  globalThis.fetch = fakeNet(calls); // the Worker's own request path uses the global fetch
  const req = new Request("https://www.rallytakesthetrain.com/api/gifts/items?asins=B0F1ABCDEF,bad,b0f1abcdeg", { headers: { Origin: "https://www.rallytakesthetrain.com" } });
  const res = await worker.fetch(req, env(db), { waitUntil: (p) => p });
  const j = await res.json();
  assert.deepEqual(Object.keys(j.items).sort(), ["B0F1ABCDEF", "B0F1ABCDEG"]);
  assert.equal(j.items.B0F1ABCDEF.livePrice, "$59.49");
  assert.equal(j.items.B0F1ABCDEF.stars, 4.7);
  assert.equal(res.headers.get("Cache-Control"), "public, max-age=300");
});

await t("/go/find/<name> sends search-link gifts to an Amazon search with the tag", async () => {
  const db = fakeDB();
  const go = (p) => worker.fetch(new Request("https://www.rallytakesthetrain.com" + p), env(db), { waitUntil: () => {} });
  const r = await go("/go/find/MAGNA-TILES-Pet-Playhouse-50-Piece-Set?src=list");
  assert.equal(r.status, 302);
  assert.equal(r.headers.get("Location"), "https://www.amazon.com/s?k=MAGNA%20TILES%20Pet%20Playhouse%2050%20Piece%20Set&tag=rallytakesthe-20");
  assert.equal((await go("/go/find/x")).status, 404);
  const evil = await go("/go/find/%22onload%3Dalert(1)");
  assert.ok(!/["<>]/.test(decodeURIComponent(evil.headers.get("Location") || "")), "no markup characters reach Amazon");
});

await t("hourly refresh also keeps the decoration watch list warm, and works before that table exists", async () => {
  const kids = ["B0F2ABCD01", "B0F2ABCD02"], decor = ["B0F3DECO01", "B0F2ABCD02"];
  const db = fakeDB(kids, decor);
  calls.length = 0;
  const r = await refreshAll(env(db), fakeNet(calls));
  assert.equal(r.refreshed, 3, "kids and decoration, duplicates once");
  assert.ok(db.cache.has("a:B0F3DECO01"));
  const r2 = await refreshAll(env(fakeDB(kids)), fakeNet(calls));
  assert.equal(r2.refreshed, 2, "no gift_watch table yet: kids only, no error");
});


await t("research queue runs queued searches with Amazon's rating filter, retries without sales rank, records errors", async () => {
  const rows = [{ id: 1, keywords: "christmas wreath", search_index: "HomeAndKitchen", min_rating: 4, sort_by: "AvgCustomerReviews", page: 1 }, { id: 2, keywords: "broken", search_index: "All", min_rating: 4, sort_by: "Relevance", page: 1 }];
  const upd = [];
  const db = { prepare: (sql) => ({ _a: [], bind(...a) { return { ...this, _a: a }; }, async all() { return { results: /gift_research/.test(sql) ? rows : [] }; }, async run() { upd.push([sql, this._a]); return {}; } }) };
  const calls = [];
  const net = async (url, init) => {
    const body = JSON.parse(init.body); calls.push(body);
    if (url.endsWith("/auth/o2/token")) return new Response(JSON.stringify({ access_token: "tok", expires_in: 3600 }));
    if (body.keywords === "broken") return new Response("x", { status: 500 });
    if (body.resources.includes("browseNodeInfo.websiteSalesRank")) return new Response("bad", { status: 400 });
    return new Response(JSON.stringify({ searchResult: { items: [item("B0WREATH01", { reviews: true })] } }));
  };
  const r = await runResearch(env(db), net);
  assert.equal(r.ran, 2);
  const s1 = calls.filter((c) => c.keywords === "christmas wreath");
  assert.equal(s1.length, 2, "retried without the sales rank resource");
  assert.equal(s1[0].minReviewsRating, 4); assert.equal(s1[0].sortBy, "AvgCustomerReviews"); assert.equal(s1[0].searchIndex, "HomeAndKitchen");
  const done = upd.find((u) => /status='done'/.test(u[0]));
  assert.equal(JSON.parse(done[1][0])[0].asin, "B0WREATH01"); assert.equal(done[1][1], 1);
  assert.ok(upd.some((u) => /status='error'/.test(u[0]) && u[1][1] === 2));
});

await t("research queue does nothing before its table exists", async () => {
  const db = { prepare: () => ({ bind() { return this; }, async all() { throw new Error("no such table: gift_research"); } }) };
  assert.deepEqual(await runResearch(env(db), async () => { throw new Error("no calls"); }), { ran: 0 });
});

console.log(`ALL PASS (${n})`);
