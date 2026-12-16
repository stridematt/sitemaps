/* The pass check's light answer (Dec 16 2026).

   Jacob at Mediavine tested the ad-free pass and found ads sometimes loading for a signed-in pass holder: "The pass
   check in your header code decides whether to load our script by fetching /ad-free in the background and waiting up
   to 3 seconds for a response. That page is large and can take longer than that to come back, especially on mobile.
   When it does, the code treats the visitor as a non-member, loads ads, and keeps that answer for 2 minutes." He asked
   for a check "against something lighter than the full /ad-free page, so the answer comes back quickly".

   GET /rtt/pass answers in about 20 bytes. The Worker asks Squarespace for /ad-free itself, with the visitor's own
   cookies, from the data center (a fast line, nothing to do with the visitor's phone), and reads the answer the same
   way the header script always has: the member page (status 200, with the marker) only comes back for a pass holder;
   everyone else gets Squarespace's 401 paywall.

     {"member":true}    a pass holder: no ads
     {"member":false}   signed in or not, no pass: ads
     {"member":null}    could not tell (Squarespace slow or failing): the header script keeps ads off and asks again

   Never cached, never the same for two visitors. No cookie at all means no pass, without asking Squarespace.
   The header script that calls this is in Squarespace (Code Injection, header, "RTT Ad-Free Season Pass check"); its
   text is kept in docs/pass-check.md. Tests: test/passcheck.test.mjs. */
export const PASS_PATH = "/rtt/pass";
export const PASS_MARK = "RTT Ad-Free Season Pass member page";
export const PASS_PAGE = "https://www.rallytakesthetrain.com/ad-free";
export const PASS_WAIT_MS = 8000;

const HEAD = { "content-type": "application/json; charset=utf-8", "cache-control": "private, no-store, max-age=0", "x-robots-tag": "noindex, nofollow", "vary": "Cookie" };
const say = (member, method) => new Response(method === "HEAD" ? null : JSON.stringify({ member }), { status: 200, headers: HEAD });

export async function passCheck(request, fetcher = fetch) {
  const method = request.method;
  if (method !== "GET" && method !== "HEAD") return new Response(null, { status: 405, headers: { allow: "GET, HEAD" } });
  const cookie = request.headers.get("cookie") || "";
  if (!cookie) return say(false, method);
  let timer;
  try {
    const ac = new AbortController();
    timer = setTimeout(() => ac.abort(), PASS_WAIT_MS);
    const r = await fetcher(PASS_PAGE, { headers: { cookie, accept: "text/html", "user-agent": request.headers.get("user-agent") || "rtt-pass-check" }, redirect: "manual", signal: ac.signal, cf: { cacheTtl: 0, cacheEverything: false } });
    if (r.status === 401 || r.status === 403) { try { r.body && r.body.cancel(); } catch (e) {} return say(false, method); }
    if (r.status !== 200) { try { r.body && r.body.cancel(); } catch (e) {} return say(null, method); }
    return say((await r.text()).includes(PASS_MARK), method);
  } catch (e) {
    return say(null, method);
  } finally { clearTimeout(timer); }
}
