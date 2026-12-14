/* Promises shared between requests (Dec 14 2026).

   Workers Logs, Dec 14 08:57 PST, GET /christmas-events/the-nutcracker-sacramento-ca:
     "live page This promise was created by a request that has since ended, so it can never settle. ..."
   Several caches in this Worker keep one promise for a whole copy of the Worker (an isolate) so that one request does
   the work and the others wait for it: the Christmas Live globe (getGlobe), the hreflang index, live counts, services,
   database counts, flagship links and trains files (the *.refreshing promises), the moved pages (MOVES_P), the page
   builds (HEAL_RUN, PAGE_MISS_RUN, WK_BUILD) and the pool counts (WK_POOL_RUN, WK_POOL_BG).

   Under the handle_cross_request_promise_resolution behaviour (on by default for compatibility dates from 2024-10-14,
   so on for this Worker), a promise belongs to the request that created it. Its I/O (a fetch, a cache or KV read) only
   completes while that request is alive. When that request ends first (its response and waitUntil work are done, it
   ran out of time, or it was cancelled), the promise can never settle: awaiting it from another request throws the
   error above, or hangs until the waiting request's own limits. Its finally() never runs either, so a cache that
   clears its promise in finally() keeps the dead one for the life of the isolate, and every later request trips on it.

   Two rules, used by every one of those caches:
   1. joinFlight: a request waits for a promise another request may own for at most a set time, and never throws. On a
      timeout or that error it gets { ok: false } and does the work itself.
   2. A shared promise is kept for FLIGHT_MS at most (flightLive): an older one is taken to belong to a request that
      ended, and the next request starts its own in its place. Each cache clears its slot only if the slot still
      holds its own promise. */
export const FLIGHT_MS = 30e3;   // the most a request keeps running after its response (waitUntil) is 30 s
const MISS = Symbol("timeout");
export async function joinFlight(p, ms) {
  let t = null;
  try {
    const v = await Promise.race([p, new Promise((r) => { t = setTimeout(() => r(MISS), ms); })]);
    return v === MISS ? { ok: false, why: "timeout" } : { ok: true, v };
  } catch (e) {
    return { ok: false, why: (e && e.message) || "error" };
  } finally {
    if (t !== null) clearTimeout(t);
  }
}
// a slot holding { at, ... }: still young enough to be trusted
export function flightLive(slot, max = FLIGHT_MS, now = Date.now()) {
  return !!slot && now - (slot.at || 0) < max;
}
/* waitFlight(start): start(false) gives the shared promise (another request's, or a new one); start(true) always starts
   a new one in this request. Wait for the shared one at most ms; if it never settles here, do it ourselves. */
export const FLIGHT_WAIT_MS = 15e3;
export async function waitFlight(start, ms = FLIGHT_WAIT_MS) {
  const j = await joinFlight(start(false), ms);
  if (j.ok) return j.v;
  return start(true);
}
