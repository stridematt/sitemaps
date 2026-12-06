// Dec 6 2026 (Matt: the rally-events D1 database read 35 billion rows in 30 days, past the plan's 25 billion): a few
// slow-changing query results (the train departures, the moved city pages) were re-read by every copy of this Worker
// every 5 to 10 minutes, and the Worker runs as hundreds of copies across Cloudflare's data centers. That was about
// 140,000 database calls and 1.1 billion rows read a day for data that changes a few times a day.
//
// sharedRows keeps one copy of the result in KV (RTT_ASSETS), shared by every copy of the Worker everywhere, so the
// database is asked about once per ttl for the whole site. Callers still keep their own copy in memory as before.
// No KV binding (tests), or KV failing: it simply runs the query, exactly as before.
const KV_PREFIX = "dbc:v1:";

export async function sharedRows(env, key, ttlMs, load, ok = () => true) {
  const kv = env && env.RTT_ASSETS, k = KV_PREFIX + key, now = Date.now();
  let stale;
  if (kv) {
    try {
      const got = await kv.get(k, { type: "json" });
      if (got && typeof got.at === "number") {
        if (now - got.at < ttlMs) return got.v;
        stale = got.v;
      }
    } catch (e) { }
  }
  let v;
  try { v = await load(); }
  catch (e) { if (stale !== undefined) return stale; throw e; }
  if (!ok(v)) return stale !== undefined ? stale : v;
  if (kv) {
    try { await kv.put(k, JSON.stringify({ at: now, v }), { expirationTtl: Math.max(120, Math.ceil(ttlMs / 1000) * 12) }); }
    catch (e) { console.log("dbcache put", key, e && e.message); }
  }
  return v;
}
