import vocab from "./vocab.json" with { type: "json" };
import { getItems, searchItems, researchItems } from "./creators.js";

const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
const STOP = new Set("a an and the for of to with who whose that loves love like likes likes into is are my our his her their kid kids child boy girl son daughter nephew niece grandson granddaughter year years old yo gift gifts present ideas idea something best good great under over around about".split(" "));
const ASIN_RE = /^[A-Z0-9]{10}$/;

const cors = (env, req) => {
  const o = req.headers.get("Origin") || "";
  const ok = env.ALLOWED_ORIGINS.split(",").includes(o);
  return {
    "Access-Control-Allow-Origin": ok ? o : env.ALLOWED_ORIGINS.split(",")[0],
    "Access-Control-Allow-Methods": "GET,OPTIONS",
    "Vary": "Origin",
  };
};
const json = (data, env, req, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...cors(env, req), ...extra } });

export function parseQuery(raw) {
  const q = raw.toLowerCase().trim().slice(0, 200);
  let age = null;
  let m = q.match(/(\d{1,2})\s*(?:-|\s)?(?:year|yr|y\/o|yo)/) || q.match(/\bage[sd]?\s*(\d{1,2})\b/) || q.match(/\b(\d{1,2})\s*(?:and|&)?\s*(?:a half)?\s*(?:year)/);
  if (m) age = +m[1];
  else {
    m = q.match(/\b(one|two|three|four|five|six|seven|eight|nine|ten)[\s-]*(?:year|yr)/);
    if (m) age = WORDS[m[1]];
  }
  if (/\btoddler\b/.test(q) && !age) age = 2;
  if (/\bbaby\b|\binfant\b/.test(q) && !age) age = 1;
  if (age && (age < 1 || age > 12)) age = null;

  let maxTier = null;
  m = q.match(/(?:under|below|less than|up to|max|budget(?: of)?)\s*\$?\s*(\d{1,4})/) || q.match(/\$\s*(\d{1,4})\s*(?:or less|max|and under)/);
  if (m) { const n = +m[1]; maxTier = n <= 25 ? 1 : n <= 50 ? 2 : n <= 100 ? 3 : 4; }
  if (/\bcheap|stocking stuffer|small gift/.test(q) && !maxTier) maxTier = 1;

  const interests = [];
  for (const [tag, words] of Object.entries(vocab)) {
    if (words.some((w) => new RegExp("(?<![a-z])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![a-z])").test(q))) interests.push(tag);
  }
  const known = new Set(Object.values(vocab).flat());
  const extra = q.replace(/[^a-z0-9\s-]/g, " ").split(/\s+/)
    .filter((w) => w.length > 2 && !STOP.has(w) && !known.has(w) && !/^\d+$/.test(w) && !WORDS[w]);
  return { q, age, maxTier, interests, extra };
}

async function searchCurated(env, p) {
  const ageLo = p.age ? p.age - 1 : 0, ageHi = p.age ? p.age + 1 : 99;
  const tagList = p.interests.length ? p.interests : [];
  const params = [];
  let tagScore = "0";
  if (tagList.length) {
    tagScore = `COALESCE((SELECT SUM(t.weight) FROM gift_tags t WHERE t.asin = i.asin AND t.tag IN (${tagList.map(() => "?").join(",")})), 0)`;
    params.push(...tagList);
  }
  let ftsScore = "0", ftsJoin = "";
  const terms = p.extra.slice(0, 5).map((w) => w.replace(/[^a-z0-9]/g, "")).filter(Boolean);
  if (terms.length) {
    ftsJoin = `LEFT JOIN (SELECT asin, -bm25(gift_fts) AS s FROM gift_fts WHERE gift_fts MATCH ?) f ON f.asin = i.asin`;
    ftsScore = "COALESCE(f.s, 0)";
  }
  const ageScore = p.age ? `CASE WHEN ? BETWEEN i.age_min AND i.age_max THEN 3 WHEN ? BETWEEN ? AND ? THEN 1 ELSE -5 END` : "0";
  // Interest and keyword scores come back as columns so the tag subquery runs (and binds) once; the final
  // score is assembled below. Kelsey's curated rows get a boost, but only when they match an interest tag,
  // so Kelsey's picks come first whenever they fit, and a curated gift that merely shares an age never outranks a real topic match. The big boost makes the order strict.
  const sql = `SELECT i.asin, i.title, i.brand, i.category, i.price_text, i.price_tier, i.best_for, i.kelsey_take, i.worth_knowing, i.age_min, i.age_max, i.curated,
      (${tagScore}) AS tscore, (${ftsScore}) AS fscore,
      (${ageScore}) + (CASE WHEN ? IS NOT NULL AND i.price_tier IS NOT NULL AND i.price_tier > ? THEN -6 ELSE 0 END) AS adj
    FROM gift_items i ${ftsJoin}
    WHERE i.active = 1`;
  const hasSignal = tagList.length || terms.length;
  // Wrap so only plausible rows leave D1 (an interest or keyword must match; age-only browsing needs an age fit).
  const sqlOuter = `SELECT * FROM (${sql}) WHERE ${hasSignal ? "tscore + fscore * 0.5 > 0.4" : p.age ? "adj > 2" : "0"}`;
  // Placeholder order in the SQL text: tags, age(4), price(2), then the FTS match in FROM.
  const all = [...params];
  if (p.age) all.push(p.age, p.age, ageLo, ageHi);
  all.push(p.maxTier, p.maxTier);
  if (terms.length) all.push(terms.map((t) => t + "*").join(" OR "));
  const { results: rows } = await env.DB.prepare(sqlOuter).bind(...all).all();
  const results = rows.map((r) => {
    const match_score = r.tscore + r.fscore * 0.5;
    return { ...r, match_score, score: match_score + r.adj + (r.curated === 1 && (!hasSignal || r.tscore > 0) ? 100 : 0) };
  }).sort((x, y) => y.score - x.score || String(x.title).localeCompare(String(y.title))).slice(0, 24);
  // Only keep results that actually matched something when the shopper gave us signals.
  // A result must match an interest or keyword; age alone never qualifies. No signal at all = browse by age.
  return results.filter((r) => (hasSignal ? r.match_score > 0.4 : p.age ? r.score > 2 : false) && r.score > -3).slice(0, 12);
}

async function searchPicks(env, p, need, skip) {
  if (need <= 0) return [];
  let rows;
  try { ({ results: rows } = await env.DB.prepare("SELECT id, name, category, age_min, age_max, tags FROM gift_picks WHERE active = 1").all()); } catch { return []; }
  const terms = p.extra.slice(0, 5).map((w) => w.replace(/[^a-z0-9]/g, "")).filter((w) => w.length > 2);
  const hasSignal = p.interests.length || terms.length;
  const out = [];
  for (const r of rows) {
    if (skip.has(r.name)) continue;
    const tags = JSON.parse(r.tags || "[]");
    const name = r.name.toLowerCase();
    let sc = 0;
    for (const t of p.interests) if (tags.includes(t)) sc += 3;
    for (const t of terms) if (name.includes(t)) sc += 2;
    let fits = true;
    if (p.age && r.age_min != null) {
      if (p.age >= r.age_min && p.age <= r.age_max) sc += 2;
      else if (p.age >= r.age_min - 1 && p.age <= r.age_max + 1) sc += 0.5;
      else fits = false;
    }
    if (!fits) continue;
    if (hasSignal ? sc < 2 : !(p.age && r.age_min != null)) continue;
    out.push({ ...r, sc });
  }
  out.sort((a, b) => b.sc - a.sc || a.name.localeCompare(b.name));
  return out.slice(0, need);
}

// Live Amazon details, cached per ASIN in gift_api_cache (key "a:<ASIN>"). The hourly cron keeps every active gift
// warm, so visitors almost never wait on Amazon. A visitor request fetches at most MISS_CAP missing ASINs itself.
const MISS_CAP = 20;
const ttl = (env) => `+${parseInt(env.API_CACHE_MINUTES || "75") || 75} minutes`;

export async function readLive(env, asins) {
  const out = new Map();
  const list = [...new Set(asins.filter((a) => ASIN_RE.test(a)))];
  for (let i = 0; i < list.length; i += 90) {
    const part = list.slice(i, i + 90);
    const { results } = await env.DB.prepare(`SELECT cache_key, payload FROM gift_api_cache WHERE cache_key IN (${part.map(() => "?").join(",")}) AND expires_at > datetime('now')`)
      .bind(...part.map((a) => "a:" + a)).all();
    for (const r of results || []) { try { out.set(r.cache_key.slice(2), JSON.parse(r.payload)); } catch {} }
  }
  return out;
}

export async function writeLive(env, items) {
  if (!items.length) return;
  const st = env.DB.prepare("INSERT OR REPLACE INTO gift_api_cache(cache_key,payload,expires_at) VALUES(?,?,datetime('now', ?))");
  await env.DB.batch(items.map((d) => st.bind("a:" + d.asin, JSON.stringify(d), ttl(env))));
}

export async function liveDetails(env, ctx, asins, fetchImpl) {
  const list = [...new Set(asins.filter((a) => a && ASIN_RE.test(a)))];
  if (!list.length) return new Map();
  let have = new Map();
  try { have = await readLive(env, list); } catch { have = new Map(); }
  if (!env.CREATORS_CLIENT_ID) return have;
  const miss = list.filter((a) => !have.has(a)).slice(0, MISS_CAP);
  if (!miss.length) return have;
  try {
    const got = await getItems(env, miss, fetchImpl);
    // Remember ASINs Amazon returned nothing for, so a dead listing is not asked for on every page view.
    const seen = new Set(got.map((g) => g.asin));
    const blanks = miss.filter((a) => !seen.has(a)).map((asin) => ({ asin, price: null, image: null, inStock: false, asOf: new Date().toISOString() }));
    for (const g of got) have.set(g.asin, g);
    const w = writeLive(env, [...got, ...blanks]);
    if (ctx) ctx.waitUntil(w); else await w;
  } catch { /* Amazon busy or down: show what is cached and Kelsey's own price text */ }
  return have;
}

// Fields a card shows from a live row. Out of stock means no price, so the card falls back to "Check price".
export function liveFields(d) {
  if (!d) return {};
  const ok = d.inStock !== false && d.price;
  return {
    image: d.image || null, thumb: d.thumb || d.image || null,
    livePrice: ok ? d.price : null, amount: ok && typeof d.amount === "number" ? d.amount : null, was: ok ? d.was || null : null, savePct: ok ? d.savePct || null : null,
    stars: d.stars || null, reviews: d.reviews || null, inStock: d.inStock !== false, asOf: d.asOf || null,
  };
}

async function enrich(env, ctx, items) {
  return liveDetails(env, ctx, items.map((i) => i.asin));
}

// Hourly: refresh every active gift so pages are served from cache. ~700 gifts = ~70 calls, about 80 seconds.
export async function refreshAll(env, fetchImpl) {
  if (!env.CREATORS_CLIENT_ID) return { refreshed: 0, skipped: "no credentials" };
  const { results } = await env.DB.prepare("SELECT asin FROM gift_items WHERE active = 1 ORDER BY curated DESC, asin").all();
  // Dec 14 2026: products on the decoration guides (gift_watch, gifts/sql/watch-decor.sql). Not kids' gifts, so not in
  // gift_items or the gift search; only kept warm. Missing table (before the SQL is loaded): kids' gifts only.
  let watch = [];
  try { watch = ((await env.DB.prepare("SELECT asin FROM gift_watch").all()).results || []).map((r) => r.asin); } catch { watch = []; }
  const asins = [...new Set([...(results || []).map((r) => r.asin), ...watch])].filter((a) => ASIN_RE.test(a));
  let done = 0, failed = 0;
  for (let i = 0; i < asins.length; i += 10) {
    const part = asins.slice(i, i + 10);
    try {
      const got = await getItems(env, part, fetchImpl);
      const seen = new Set(got.map((g) => g.asin));
      await writeLive(env, [...got, ...part.filter((a) => !seen.has(a)).map((asin) => ({ asin, price: null, image: null, inStock: false, asOf: new Date().toISOString() }))]);
      done += part.length;
    } catch { failed += part.length; }
  }
  await env.DB.prepare("DELETE FROM gift_api_cache WHERE expires_at < datetime('now', '-1 day')").run();
  return { refreshed: done, failed };
}

async function handleItems(req, env, ctx) {
  const url = new URL(req.url);
  const asins = (url.searchParams.get("asins") || "").toUpperCase().split(",").map((s) => s.trim()).filter((a) => ASIN_RE.test(a)).slice(0, 40);
  if (!asins.length) return json({ items: {} }, env, req, 400);
  const live = await liveDetails(env, ctx, asins);
  const items = {};
  for (const a of asins) if (live.has(a)) items[a] = liveFields(live.get(a));
  return json({ items }, env, req, 200, { "Cache-Control": "public, max-age=300" });
}

async function discover(env, ctx, p) {
  // Off unless Matt turns it on: Amazon search results as "More ideas" when Kelsey has few matches.
  if (!env.CREATORS_CLIENT_ID || env.CREATORS_DISCOVER !== "1") return [];
  const kw = [...p.interests, ...p.extra].join(" ") || p.q;
  const phrase = `${kw} gift for ${p.age ? p.age + " year old" : "kids"}`.slice(0, 120);
  const key = "search:" + phrase + ":" + (p.maxTier || 0);
  const hit = await env.DB.prepare("SELECT payload FROM gift_api_cache WHERE cache_key=? AND expires_at > datetime('now')").bind(key).first();
  if (hit) return JSON.parse(hit.payload);
  try {
    const maxPrice = p.maxTier ? [2500, 5000, 10000, 100000][p.maxTier - 1] : undefined;
    const items = await searchItems(env, phrase, { maxPrice });
    ctx.waitUntil(env.DB.prepare("INSERT OR REPLACE INTO gift_api_cache(cache_key,payload,expires_at) VALUES(?,?,datetime('now', ?))")
      .bind(key, JSON.stringify(items), `+${env.API_CACHE_MINUTES} minutes`).run());
    return items;
  } catch { return []; }
}

async function handleSearch(req, env, ctx) {
  const url = new URL(req.url);
  const raw = (url.searchParams.get("q") || "").trim();
  if (raw.length < 2) return json({ error: "Tell us a little about who you're shopping for." }, env, req, 400);
  const p = parseQuery(raw);
  const a = parseInt(url.searchParams.get("age") || "");
  if (a >= 1 && a <= 12) p.age = a;

  const curated = await searchCurated(env, p);
  const enriched = await enrich(env, ctx, curated);
  let discovered = [];
  if (curated.length < 6) {
    const have = new Set(curated.map((c) => c.asin));
    discovered = (await discover(env, ctx, p)).filter((d) => d.asin && !have.has(d.asin)).slice(0, 12 - curated.length);
  }

  const picks = await searchPicks(env, p, 12 - curated.length - discovered.length, new Set());
  const norm = [...p.interests, ...p.extra].sort().join(" ") + (p.age ? " age" + p.age : "");
  const ins = await env.DB.prepare("INSERT INTO gift_searches(query,norm_query,age,interests,budget_tier,curated_hits,api_hits,page_url) VALUES(?,?,?,?,?,?,?,?)")
    .bind(raw.slice(0, 200), norm, p.age, JSON.stringify(p.interests), p.maxTier, curated.length, discovered.length + picks.length, (req.headers.get("Referer") || "").slice(0, 200)).run();
  const sid = ins.meta.last_row_id;

  const card = (x, i, picked) => ({
    asin: x.asin, title: x.title, brand: x.brand || null, category: x.category || null,
    ages: x.age_min != null ? (x.age_min === x.age_max ? String(x.age_min) : `${x.age_min} to ${x.age_max}`) : null,
    ...liveFields(enriched.get(x.asin) || (x.image ? x : null)),
    price: x.price_text || null,
    bestFor: x.best_for || null, kelsey: x.kelsey_take || null, worthKnowing: x.worth_knowing || null,
    picked, href: `/go/${x.asin}?sid=${sid}&pos=${i + 1}&src=search`,
  });
  const pickCard = (x, i) => ({
    asin: null, title: x.name, brand: null, category: x.category || null,
    ages: x.age_min != null ? (x.age_min === x.age_max ? String(x.age_min) : `${x.age_min} to ${x.age_max}`) : null, image: null, price: null, bestFor: null, kelsey: null, worthKnowing: null,
    picked: false, href: `/go/pick/${x.id}?sid=${sid}&pos=${i + 1}&src=search`,
  });
  const results = [...curated.map((c, i) => card(c, i, !!c.curated)), ...discovered.map((d, i) => card(d, curated.length + i, false)),
    ...picks.map((x, i) => pickCard(x, curated.length + discovered.length + i))];
  return json({
    searchId: sid,
    understood: { age: p.age, interests: p.interests, maxTier: p.maxTier },
    results,
    note: results.length ? null : "We're adding more gifts every day. Try an age plus one interest, like \"7 year old who loves dinosaurs\".",
  }, env, req);
}


const BOX_SLOTS = [
  ["pajamas", "Matching pajamas", "The one everyone opens first. Tuck them in the box so they are on before bed."],
  ["book", "A Christmas story", "Read it together tonight. Saves the best part of the evening for the end."],
  ["treats", "Cocoa and treats", "Something warm and sweet for the story."],
  ["activity", "A quiet activity", "Calm hands for a very wiggly evening."],
  ["movie", "Movie night", "A cozy movie to watch in those pajamas."],
  ["magic", "Keepsake and magic", "Reindeer food, a Santa key, an ornament to hang."],
  ["gift", "One small gift", "A little something to open before the big morning."],
];

async function handleBox(req, env) {
  const url = new URL(req.url);
  const age = Math.min(10, Math.max(0, parseInt(url.searchParams.get("age") || "") || 0));
  let rows = [];
  try { ({ results: rows } = await env.DB.prepare("SELECT id, name, category, age_min, age_max FROM gift_picks WHERE active = 1 AND (category LIKE 'box-%' OR category = 'christmas-books') ORDER BY id").all()); } catch { rows = []; }
  const fits = (r) => !age || r.age_min == null || (age >= r.age_min - 1 && age <= r.age_max + 1);
  const ageText = (r) => (r.age_min == null ? null : r.age_min === r.age_max ? String(r.age_min) : `${r.age_min} to ${r.age_max}`);
  const slots = BOX_SLOTS.map(([key, label, blurb]) => {
    const cat = key === "book" ? "christmas-books" : "box-" + key;
    const items = rows.filter((r) => r.category === cat && fits(r))
      .sort((a, b) => (age ? Number(age >= b.age_min && age <= b.age_max) - Number(age >= a.age_min && age <= a.age_max) : 0) || a.id - b.id)
      .slice(0, 4)
      .map((r) => ({ title: r.name, ages: ageText(r), href: `/go/pick/${r.id}?src=box` }));
    return { key, label, blurb, items };
  }).filter((s) => s.items.length);
  const allBooks = rows.filter((r) => r.category === "christmas-books");
  const bookList = allBooks.filter(fits).slice(0, 12).map((r) => ({ title: r.name, ages: ageText(r), href: `/go/pick/${r.id}?src=box` }));
  const res = json({ slots, books: allBooks.length, bookList }, env, req);
  res.headers.set("Cache-Control", "public, max-age=300");
  return res;
}

async function handleGo(req, env, ctx) {
  const url = new URL(req.url);
  const parts = url.pathname.split("/");
  if (parts[2] === "pick") {
    const id = parseInt(parts[3] || "");
    const row = id ? await env.DB.prepare("SELECT name FROM gift_picks WHERE id=? AND active=1").bind(id).first() : null;
    if (!row) return new Response("Not found", { status: 404 });
    const sid = parseInt(url.searchParams.get("sid") || "") || null;
    const pos = parseInt(url.searchParams.get("pos") || "") || null;
    ctx.waitUntil(env.DB.prepare("INSERT INTO gift_clicks(asin,search_id,position,source) VALUES(?,?,?,?)").bind("PICK" + id, sid, pos, "search").run());
    return new Response(null, {
      status: 302,
      headers: { Location: `https://www.amazon.com/s?k=${encodeURIComponent(row.name)}&tag=${env.PARTNER_TAG}`, "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" },
    });
  }
  // Guide cards that link to an Amazon search (no single listing): /go/find/<words-joined-by-dashes>.
  // Path only, so the gift list can store it and add ?src=list like any other gift.
  if (parts[2] === "find") {
    let q = "";
    try { q = decodeURIComponent(parts.slice(3).join("/")); } catch { q = ""; }
    q = q.replace(/[-_+]+/g, " ").replace(/[^\p{L}\p{N} '&.!:,()]/gu, " ").replace(/\s+/g, " ").trim().slice(0, 120);
    if (q.length < 3) return new Response("Not found", { status: 404 });
    const src = ["search", "guide", "hub", "list"].includes(url.searchParams.get("src")) ? url.searchParams.get("src") : "guide";
    ctx.waitUntil(env.DB.prepare("INSERT INTO gift_clicks(asin,search_id,position,source) VALUES(?,?,?,?)").bind("FIND", null, null, src).run());
    return new Response(null, {
      status: 302,
      headers: { Location: `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=${env.PARTNER_TAG}`, "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" },
    });
  }
  const asin = parts[2]?.toUpperCase();
  if (!asin || !ASIN_RE.test(asin)) return new Response("Not found", { status: 404 });
  const sid = parseInt(url.searchParams.get("sid") || "") || null;
  const pos = parseInt(url.searchParams.get("pos") || "") || null;
  const src = ["search", "guide", "hub"].includes(url.searchParams.get("src")) ? url.searchParams.get("src") : "guide";
  ctx.waitUntil(env.DB.prepare("INSERT INTO gift_clicks(asin,search_id,position,source) VALUES(?,?,?,?)").bind(asin, sid, pos, src).run());
  // rel and noindex belong on the link too; the redirect itself is never indexable.
  return new Response(null, {
    status: 302,
    headers: { Location: `https://www.amazon.com/dp/${asin}?tag=${env.PARTNER_TAG}`, "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" },
  });
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(env, req) });
    try {
      if (url.pathname === "/api/gifts/search") return await handleSearch(req, env, ctx);
      if (url.pathname === "/api/gifts/box") return await handleBox(req, env);
      if (url.pathname === "/api/gifts/items") return await handleItems(req, env, ctx);
      if (url.pathname.startsWith("/go/")) return await handleGo(req, env, ctx);
    } catch (e) {
      return json({ error: "Something went wrong. Please try again." }, env, req, 500);
    }
    return new Response("Not found", { status: 404 });
  },
  async scheduled(event, env, ctx) {
    if (event && event.cron === "*/2 * * * *") { ctx.waitUntil(runResearch(env)); return; }
    ctx.waitUntil(refreshAll(env));
  },
};

/* Research queue (Dec 14 2026, rebuilding the decoration guides). An agent inserts searches into gift_research with
   the D1 console or wrangler; every 2 minutes the Worker runs up to 20 of them against the Creators API (Amazon's rating
   filter and sort) and writes the shaped results back. Nothing public: no route reads or writes this table.
   gifts/sql/research.sql creates it. */
export async function runResearch(env, fetchImpl, max = 20) {
  let rows;
  try { ({ results: rows } = await env.DB.prepare("SELECT id, keywords, search_index, min_rating, sort_by, page, min_price, max_price FROM gift_research WHERE status='queued' ORDER BY id LIMIT ?").bind(max).all()); }
  catch { return { ran: 0 }; }
  let ran = 0;
  for (const r of rows || []) {
    try {
      const items = await researchItems(env, { keywords: r.keywords, searchIndex: r.search_index || "All", minReviewsRating: r.min_rating, sortBy: r.sort_by || "Relevance", itemPage: r.page || 1, minPrice: r.min_price, maxPrice: r.max_price }, fetchImpl);
      await env.DB.prepare("UPDATE gift_research SET status='done', result=?, done_at=datetime('now') WHERE id=?").bind(JSON.stringify(items), r.id).run();
    } catch (e) {
      await env.DB.prepare("UPDATE gift_research SET status='error', err=?, done_at=datetime('now') WHERE id=?").bind(String(e.message || e).slice(0, 300), r.id).run();
    }
    ran++;
  }
  return { ran };
}
