#!/usr/bin/env node
// QA for a live city guide and its today page: every link, every #anchor, duplicate ids, JSON-LD, title and
// description length. Usage: node tools/qa-city.mjs new-york-ny [--external]
// Outside sites often refuse scripts (403/429/Cloudflare checks): those are listed for a look in a real browser,
// not counted as broken. 404s and 5xx on our own pages are failures.
const slug = process.argv[2]; if (!slug) { console.error("usage: node tools/qa-city.mjs <city-slug> [--external]"); process.exit(2); }
const EXT = process.argv.includes("--external"), ORIGIN = "https://www.rallytakesthetrain.com", UA = "Mozilla/5.0 (rtt-qa)";
const pages = [`/christmas-events/${slug}`, `/christmas-events/${slug}/this-weekend`];
const unesc = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');
const status = async (u) => { try { const r = await fetch(u, { redirect: "follow", headers: { "user-agent": UA, accept: "text/html" }, signal: AbortSignal.timeout(25000) }); return r.status; } catch (e) { return 0; } };
async function pool(items, n, fn) { const out = []; let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]); } })); return out; }
let fails = 0;
const bad = (m) => { fails++; console.log("FAIL ", m); }, ok = (m) => console.log("ok   ", m), note = (m) => console.log("note ", m);
const own = new Set(), ext = new Set();
for (const p of pages) {
  const r = await fetch(ORIGIN + p + "?qa=" + Date.now(), { headers: { "user-agent": UA } });
  if (r.status !== 200) { bad(`${p} returned ${r.status}`); continue; }
  const h = await r.text(), body = h.slice(h.indexOf("<body")).replace(/<script[\s\S]*?<\/script>|<template[\s\S]*?<\/template>|<!--[\s\S]*?-->/g, "");
  const title = unesc((h.match(/<title>([^<]*)<\/title>/) || [])[1] || ""), desc = unesc((h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "");
  title && title.length <= 65 ? ok(`${p} title ${title.length} chars: ${title}`) : bad(`${p} title missing or ${title.length} chars`);
  desc && desc.length <= 160 ? ok(`${p} description ${desc.length} chars`) : bad(`${p} description missing or ${desc.length} chars`);
  (h.match(/<h1\b/g) || []).filter(() => true).length >= 1 ? ok(`${p} has an H1`) : bad(`${p} has no H1`);
  /max-image-preview:large/.test(h) ? ok(`${p} allows large image previews`) : bad(`${p} has no max-image-preview:large`);
  let ld = 0; for (const m of h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); ld++; } catch (e) { bad(`${p} JSON-LD block does not parse`); } }
  ok(`${p} ${ld} JSON-LD blocks parse`);
  const ids = {}; for (const m of body.matchAll(/\sid="([^"]+)"/g)) ids[m[1]] = (ids[m[1]] || 0) + 1;
  const dup = Object.entries(ids).filter(([k, v]) => v > 1 && !/^item-[0-9a-f]{24}$/.test(k));
  dup.length ? bad(`${p} duplicate ids: ${dup.map((x) => x[0]).join(", ")}`) : ok(`${p} no duplicate ids`);
  const hrefs = [...body.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)].map((m) => unesc(m[1]));
  const miss = [...new Set(hrefs.filter((u) => u.startsWith("#") && u.length > 1 && !ids[u.slice(1)]))];
  miss.length ? bad(`${p} links to missing anchors: ${miss.join(" ")}`) : ok(`${p} every #anchor exists`);
  for (const u of hrefs) {
    if (/^(mailto:|tel:|#|javascript:)/.test(u) || !u) continue;
    const abs = u.startsWith("/") ? ORIGIN + u : u.replace(/^http:\/\/www\.rallytakesthetrain/, "https://www.rallytakesthetrain");
    if (/\/cdn-cgi\//.test(abs)) continue;   // Cloudflare's email protection and bot trap
    (abs.startsWith(ORIGIN) ? own : ext).add(abs.split("#")[0]);
  }
}
const ownL = [...own], ownS = await pool(ownL, 12, status);
const brokenOwn = ownL.filter((u, i) => ownS[i] !== 200);
brokenOwn.length ? brokenOwn.forEach((u) => bad(`${ownS[ownL.indexOf(u)]} ${u}`)) : ok(`all ${ownL.length} links to our own pages return 200`);
if (EXT) {
  const extL = [...ext], extS = await pool(extL, 16, status);
  const gone = extL.filter((u, i) => extS[i] === 404 || extS[i] === 410), check = extL.filter((u, i) => ![200, 404, 410].includes(extS[i]));
  gone.forEach((u) => bad(`404 ${u}  (fix it in MD_URL_FIX or in the event data)`));
  check.forEach((u) => note(`${extS[extL.indexOf(u)]} ${u}  (open in a browser: sites often refuse scripts)`));
  ok(`${extL.length - gone.length - check.length} of ${extL.length} outside links return 200`);
} else note(`${ext.size} outside links not checked (add --external)`);
console.log(fails ? `\n${fails} problem(s)` : "\nall checks passed");
process.exit(fails ? 1 : 0);
