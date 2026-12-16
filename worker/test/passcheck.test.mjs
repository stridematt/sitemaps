// The pass check's light answer (src/passcheck.js, Dec 16 2026). Run: node test/passcheck.test.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { passCheck, PASS_PATH, PASS_MARK, PASS_PAGE } from "../src/passcheck.js";
const rq = (cookie, method = "GET") => new Request("https://www.rallytakesthetrain.com" + PASS_PATH, { method, headers: cookie ? { cookie } : {} });
const page = (status, body) => async (url, init) => { page.seen = { url, init }; return new Response(body, { status }); };
const ask = async (cookie, f, method) => { const r = await passCheck(rq(cookie, method), f); return { r, j: method === "HEAD" ? null : await r.json() }; };

{ // a pass holder: Squarespace gives the member page, with the marker
  const { r, j } = await ask("SiteUserInfo=x; a=b", page(200, "<html>" + PASS_MARK + "</html>"));
  assert.deepEqual(j, { member: true }); assert.equal(r.status, 200);
  assert.equal(page.seen.url, PASS_PAGE); assert.equal(page.seen.init.headers.cookie, "SiteUserInfo=x; a=b", "asks with the visitor's own cookies"); assert.equal(page.seen.init.redirect, "manual");
  assert.match(r.headers.get("cache-control"), /no-store/); assert.match(r.headers.get("cache-control"), /private/); assert.match(r.headers.get("content-type"), /json/);
}
// signed in without a pass, or not signed in: the paywall
assert.deepEqual((await ask("SiteUserInfo=x", page(401, "paywall"))).j, { member: false });
// a 200 without the marker is not a pass (a changed page must not hand out ad-free by accident, nor is it an error)
assert.deepEqual((await ask("SiteUserInfo=x", page(200, "<html>something else</html>"))).j, { member: false });
// could not tell: never "false", so the header script keeps ads off and asks again
assert.deepEqual((await ask("SiteUserInfo=x", page(503, "busy"))).j, { member: null });
assert.deepEqual((await ask("SiteUserInfo=x", page(302, ""))).j, { member: null });
assert.deepEqual((await ask("SiteUserInfo=x", async () => { throw new Error("down"); })).j, { member: null });
// no cookie at all: no pass, and Squarespace is not asked
{ let asked = 0; const { j } = await ask("", async () => { asked++; return new Response("", { status: 200 }); }); assert.deepEqual(j, { member: false }); assert.equal(asked, 0); }
// HEAD has no body; other methods are refused
assert.equal((await passCheck(rq("a=b", "HEAD"), page(401, ""))).status, 200);
assert.equal((await passCheck(new Request("https://www.rallytakesthetrain.com" + PASS_PATH, { method: "POST" }), page(401, ""))).status, 405);

// the header script (Squarespace, saved in backups/): what Mediavine asked for
const v2 = fs.readFileSync(new URL("../../backups/code-injection/2026-12-16/pass-check-v2-after.txt", import.meta.url), "utf8");
assert.ok(v2.includes("fetch('" + PASS_PATH + "'"), "asks the light answer first");
assert.ok(v2.includes("var MARK='" + PASS_MARK + "'"), "same marker as the Worker");
assert.ok(!/setTimeout\(function\(\)\{if\(!state\)done\(false\)\}/.test(v2), "no timer that gives up and loads ads");
assert.ok(!/catch\(function\(\)\{[^}]*done\(false\)/.test(v2), "a failed request is not a 'no'");
assert.ok(v2.includes("function hold(){if(state)return;state='hold';waits=[]}"), "cannot tell: no ads");
new Function("window", "document", v2.slice(v2.indexOf(">", v2.indexOf("<script")) + 1, v2.indexOf("</script>")).replace(/\}\)\(window,document\);\s*$/, "})"));   // parses
console.log("passcheck ok");
