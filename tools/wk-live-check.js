/* Live check for a moved this-weekend page (docs/weekend-page-playbook.md, section 9).
   Paste into the browser console on any https://www.rallytakesthetrain.com page (the shell cannot reach the site), then:
     await wkCheck("/christmas-events/new-york-ny", "/new-york-events/new-york-city/best-christmas-activities")
   First argument: the city's old base. Second: its guide's new path. It prints PASS, WARN or FAIL for each check.
   WARN means a section has no data right now (no FareHarbor offers, no videos, no plans yet); FAIL means fix it. */
async function wkCheck(oldBase, guide) {
  const out = [], P = (ok, what, warn) => out.push([ok ? "PASS" : warn ? "WARN" : "FAIL", what]);
  const wk = guide + "/this-weekend", bust = () => "?v=" + Date.now();
  const get = async (p, o) => { const r = await fetch(p, Object.assign({ cache: "no-store" }, o || {})); return { r, t: await r.text() }; };
  // 1. the old address answers 301 to the new one
  const o = await fetch(oldBase + "/this-weekend" + bust(), { cache: "no-store" });
  P(o.redirected && new URL(o.url).pathname === wk, "old " + oldBase + "/this-weekend redirects to " + wk);
  // 2. the page
  const { r, t } = await get(wk + bust()); const d = new DOMParser().parseFromString(t, "text/html");
  P(r.status === 200, "weekend page answers 200");
  const canon = (d.querySelector('link[rel="canonical"]') || {}).href || "";
  P(canon.endsWith(wk), "canonical is the new address");
  P(!/noindex/i.test((d.querySelector('meta[name="robots"]') || {}).content || "") && !/noindex/i.test(r.headers.get("x-robots-tag") || ""), "indexable (no noindex)");
  const title = d.title, desc = (d.querySelector('meta[name="description"]') || {}).content || "";
  P(/This Weekend/.test(title) && title.length <= 60, "title has This Weekend, 60 characters at most: " + title);
  P(desc.length > 0 && desc.length <= 160, "description 160 characters at most (" + desc.length + ")");
  const kb = Math.round(new Blob([t]).size / 1024);
  P(kb < 1536, "HTML " + kb + " KB (under 1.5 MB; Google reads 2 MB)");
  const intro = d.querySelector(".rtt-wk__intro"), at = ['class="rtt-wk__h1"', "data-md-sum", 'class="rtt-wk__src"', 'class="rtt-wk__intro"'].map((m) => t.indexOf(m));
  P(at.every((x, i) => x > 0 && (!i || x > at[i - 1])), "facts first: H1, summary, how we keep this current, then the intro");
  P(intro && /Matt and Kelsey/.test(intro.textContent) && !/[–—!]/.test(intro.textContent), "intro in Matt and Kelsey's voice, no dashes or exclamation marks");
  // 3. schema and AI answers
  let g = []; try { g = JSON.parse((d.getElementById("rtt-wk-ld") || {}).textContent || "{}")["@graph"] || []; } catch (e) { }
  for (const ty of ["CollectionPage", "BreadcrumbList", "ItemList", "FAQPage"]) P(g.some((n) => n["@type"] === ty), "schema " + ty);
  // Dec 7 2026 (Matt: complete structured data): every list Event in full, with a description, part of town and keywords
  const items = g.filter((n) => n["@type"] === "ItemList" && /#(today|weekend)$/.test(n["@id"] || "")).flatMap((l) => l.itemListElement || []).map((x) => x.item).filter(Boolean);
  P(items.length && items.every((x) => x["@type"] === "Event" && x.image && x.startDate && x.location && x.description && x.keywords && !(x.subjectOf || []).some((y) => y["@type"] === "BlogPosting")), "list Events complete: image, dates, place, description, keywords (" + items.length + ")");
  P(items.some((x) => x.location && x.location.containedInPlace), "Events carry their part of town");
  P(!d.querySelector("#book") || g.some((n) => /#book$/.test(n["@id"] || "")), "experiences to book are structured data too");
  const qs = ((g.find((n) => n["@type"] === "FAQPage") || {}).mainEntity || []).map((q) => [q.name, q.acceptedAnswer.text]);
  for (const [re, what] of [[/best Christmas events for kids/, "kids"], [/free for kids/, "free for kids"], [/if it rains/, "rain"], [/date night/, "date night"]])
    P(qs.some((q) => re.test(q[0])), "AI answer: " + what, true);
  P(qs.length && qs.filter((q) => /\(/.test(q[1])).length >= 3, "answers carry day, time, area and price in brackets");
  // 4. sections
  for (const [sel, what] of [["#book", "experiences to book"], ["#watch", "Christmas Live videos"], ["#day-plans", "day plans"], ["#stay", "where to stay"], ["#share", "share block"], ["#after-dark", "date night and after dark"], ["#book-trains, #trains", "trains"]])
    P(!!d.querySelector(sel), "section: " + what, true);
  // 5. booking stays on the page
  const bk = [...d.querySelectorAll("a[data-wk-book]")];
  P(!bk.length || bk.every((a) => /^\/__rtt\/book\/[^?]+\?from=wk_(?:card|time)/.test(a.getAttribute("href"))), "booking links counted and tagged by placement (" + bk.length + ")");
  P(!bk.length || /id="rtt-wk-book"/.test(t), "on-page booking sheet script present");
  P(d.querySelectorAll(".rtt-wk__xtd a").length > 0, "time buttons on the booking cards (" + d.querySelectorAll(".rtt-wk__xtd a").length + ")", true);
  const hotels = [...d.querySelectorAll('a[href*="booking.com/searchresults"]')];
  P(!hotels.length || hotels.every((a) => /group_children=2/.test(a.href)), "hotel searches for a family of four (" + hotels.length + ")", !hotels.length);
  // 6. images
  const th = d.querySelector("img[data-wk-src]");
  if (th) { const tr = await fetch(th.getAttribute("data-wk-src"), { cache: "no-store" }); P(tr.ok && /webp/.test(tr.headers.get("content-type") || ""), "Christmas Live thumbnail is a small WebP (" + (tr.headers.get("x-rtt-thumb") || "?") + ")"); }
  else P(false, "Christmas Live thumbnails", true);
  P([...d.querySelectorAll("#book img")].every((i) => /output=format:webp,quality:70/.test(i.src)), "booking photos are 480x320 WebP");
  // 7. the guide next to it targets the season and links here
  const gp = await get(guide + bust()), gd = new DOMParser().parseFromString(gp.t, "text/html");
  P(!/weekend|today/i.test(gd.title), "guide title targets the season: " + gd.title);
  P(gp.t.includes('href="' + wk) || gp.t.includes(wk + '"'), "guide links to the weekend page");
  console.table(out.map(([s, w]) => ({ result: s, check: w })));
  const f = out.filter((x) => x[0] === "FAIL").length; return f ? f + " FAIL" : "all checks passed (" + out.filter((x) => x[0] === "WARN").length + " WARN)";
}
