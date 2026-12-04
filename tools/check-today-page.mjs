#!/usr/bin/env node
// Checks a live today page against the rules in docs/today-pages.md.
// Usage: node tools/check-today-page.mjs new-york-ny [more-city-slugs...]
// Prints PASS/FAIL per rule for each city and exits 1 if anything failed.
const SITE = "https://www.rallytakesthetrain.com";
const UA = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";
const get = async (u) => { const r = await fetch(u, { headers: { "user-agent": UA } }); return { status: r.status, headers: r.headers, body: await r.text() }; };
const tag = (h, re) => (h.match(re) || [])[1] || "";
const main = (h) => h.slice(h.indexOf('<main id="page"'), h.indexOf("</main>"));
const text = (h) => main(h).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim().toLowerCase();
const lds = (h) => [...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch (e) { return { bad: m[1].slice(0, 80) }; } });
const nodes = (h) => lds(h).flatMap((j) => j["@graph"] || [j]);

let failed = 0;
for (const slug of process.argv.slice(2)) {
  const city = `${SITE}/christmas-events/${slug}`, wkUrl = city + "/this-weekend";
  const [c, w, md, sm] = await Promise.all([get(city), get(wkUrl), get(city + ".md"), get(SITE + "/sitemap.xml")]);
  const rows = [];
  const check = (name, ok, note = "") => { rows.push(`${ok ? "PASS" : "FAIL"}  ${name}${note ? "  (" + note + ")" : ""}`); if (!ok) failed++; };
  check("today page answers 200", w.status === 200, String(w.status));
  if (w.status === 200) {
    const own = (lds(w.body).find((j) => (j["@graph"] || []).some((x) => x["@type"] === "CollectionPage")) || {})["@graph"] || [];
    const types = own.map((x) => x["@type"]);
    check("1 own title", tag(w.body, /<title>([^<]*)/) !== tag(c.body, /<title>([^<]*)/), tag(w.body, /<title>([^<]*)/));
    check("1 own description", tag(w.body, /<meta name="description" content="([^"]*)"/) !== tag(c.body, /<meta name="description" content="([^"]*)"/));
    check("1 canonical is itself", tag(w.body, /<link rel="canonical" href="([^"]*)"/) === wkUrl);
    check("1 one H1", (main(w.body).match(/<h1\b/g) || []).length === 1);
    const sec = c.body.slice(c.body.indexOf("data-md-agenda"), c.body.indexOf("</section>", c.body.indexOf("data-md-agenda")));
    check("2 city card heading has no today/this weekend", !/today|tomorrow|this weekend/i.test(tag(sec, /<h2[^>]*>([\s\S]*?)<\/h2>/)), tag(sec, /<h2[^>]*>([\s\S]*?)<\/h2>/));
    check("2 city card links to the today page", sec.includes(`/christmas-events/${slug}/this-weekend`));
    check("2 dated lists only on the today page", !nodes(c.body).some((x) => x["@type"] === "ItemList" && /#(today|weekend)$/.test(x["@id"] || "")));
    const sh = (t) => { const ws = t.split(" "), s = new Set(); for (let i = 0; i + 8 <= ws.length; i++) s.add(ws.slice(i, i + 8).join(" ")); return s; };
    const a = sh(text(w.body)), b = sh(text(c.body)); let both = 0; for (const x of a) if (b.has(x)) both++;
    check("3 shares under 35% of its wording with the city page", both / a.size < 0.35, (both / a.size * 100).toFixed(1) + "%");
    check("3 quick answers", (w.body.match(/class="rtt-wk__q"/g) || []).length >= 3);
    check("5 structured data parses", !lds(w.body).some((j) => j.bad));
    for (const t of ["CollectionPage", "BreadcrumbList", "ItemList", "FAQPage"]) check("5 has " + t, types.includes(t));
    check("5 no video markup of its own", !own.some((x) => /VideoObject|BroadcastEvent/.test(JSON.stringify(x["@type"]))));   // the site-wide Organization graph carries the book's story videos on every page: that is fine
    const ids = new Set(); const walk = (o) => { if (o && typeof o === "object") { if (o["@id"] && Object.keys(o).length > 1) ids.add(o["@id"]); Object.values(o).forEach(walk); } }; nodes(w.body).forEach(walk);
    const refs = []; const walk2 = (o) => { if (o && typeof o === "object") { if (o["@id"] && Object.keys(o).length === 1) refs.push(o["@id"]); Object.values(o).forEach(walk2); } }; walk2(own);
    const un = [...new Set(refs.filter((r) => !ids.has(r)))];
    check("5 every reference resolves", !un.length, un.join(", "));
    const ev = own.filter((x) => x["@type"] === "ItemList").flatMap((l) => l.itemListElement).filter((li) => li.item).map((li) => li.item);
    const weak = ev.filter((e) => !(e.name && e.startDate && e.location && e.url));
    check("5 every listed Event has name, startDate, location, url", !weak.length, `${ev.length} events` + (weak.length ? `, missing on: ${weak.map((e) => e.name).join("; ")}` : ""));
    const keys = [...w.body.matchAll(/data-wk-plan="([^"]+)"/g)].length;
    check("6 Add to my plan + See the details and price on every row", keys > 0 && keys === (w.body.match(/See the details and price/g) || []).length, keys + " rows");
    const moreSec = main(w.body).slice(main(w.body).indexOf('class="rtt-wk__more"'));
    const more = [...moreSec.matchAll(/<a href="([^"]+)" data-ag>/g)].map((m) => m[1]);
    check("7 more internal links at the foot", more.length >= 2 && more.includes("/best-christmas-gifts-for-kids"), more.join(" "));
    const dead = [];
    for (const h of more) { const r = await fetch(SITE + h, { method: "HEAD", headers: { "user-agent": UA }, redirect: "manual" }); if (r.status !== 200) dead.push(h + " " + r.status); }
    check("7 every internal link answers 200", !dead.length, dead.join(", "));
    const wxAt = w.body.indexOf('class="rtt-wx"');
    check("8 weather near the top, with what to wear", wxAt > 0 && wxAt < w.body.indexOf('id="today"') && /What to wear/.test(w.body) && /MET Norway/.test(w.body), wxAt > 0 ? "" : "no forecast (the section hides itself when MET Norway does not answer)");
    check("7 in the sitemap", sm.body.includes(wkUrl) || (await get(SITE + "/sitemap0.xml")).body.includes(wkUrl));
    check("7 plain-text copy points here", md.status === 200 && (md.headers.get("link") || "").includes(wkUrl));
  }
  console.log(`\n${slug}\n` + rows.join("\n"));
}
process.exit(failed ? 1 : 0);
