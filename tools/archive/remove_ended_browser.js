// Take ended cards off a stored city guide (Squarespace), after they are archived (tools/archive/README.md).
// Run in Chrome on a signed-in rally-takes-the-train-site.squarespace.com/config/ tab (javascript tool). Before running,
// replace the four values below: the post's collection and item ids, the card ids from ended_cards.py ("ids") and how
// many of them were free ("free"). It backs the post up in IndexedDB (rtt-sqsp-sync, store backups, key item@updatedOn),
// removes each card with its plan row, list entries, pills and schema nodes, repoints any prose link to the event's own
// page, lowers the summary box counts ("N Christmas events for kids", "N free events"), checks the result and saves.
// Dec 19 2026 (Matt: "removes or rewrites FAQ questions about events that have ended, keeping the visible FAQ and its
// search data matched"): a question that names an ended event (visible <details> and its FAQPage Question) goes,
// together. A question that only mentions one in its answer is listed in "faqRewrite" for a hand rewrite (both copies).
// Returns JSON: put status, saved-same, cards before and after, the new counts, faq removed, faqRewrite, and faqMismatch
// (questions in the visible FAQ but not the FAQPage data, or the other way round; empty when they match).
await (async () => {
const COL = "__COL__", ITEM = "__ITEM__", IDS = __IDS__, FREE_REMOVED = __FREE__;
const NAMES = [];
const txt = (h) => String(h).replace(/<[^>]+>/g, "").replace(/&#x27;|&#39;|&rsquo;|&lsquo;/g, "\u2019").replace(/'/g, "\u2019").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const key = (t) => txt(t).toLowerCase().replace(/[^a-z0-9\u00e0-\u00ff\u2019 ]/g, " ").replace(/\s+/g, " ").trim();
// the part of an event name a question would use: "Kohlights: A Holiday Lightacular" -> "kohlights"; short names stay whole
const nameKeys = (n) => { const k = key(n), head = key(String(n).split(/[:(\u2013\u2014|]| - /)[0]); return [...new Set([k, head.length >= 8 ? head : k])]; };
function cleanFaq(H, names) {
  const ks = names.flatMap(nameKeys).filter((k) => k.length >= 6), hit = (t) => { const s = " " + key(t) + " "; return ks.some((k) => s.includes(" " + k + " ")); };
  const removed = [], rewrite = [];
  H = H.replace(/<details>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g, (all, q, a) => {
    if (hit(q)) { removed.push(txt(q)); return ""; } if (hit(a)) rewrite.push(txt(q)); return all; });
  const gone = new Set(removed.map(key)), vis = [];
  H.replace(/<div class="rtt-post__faq">([\s\S]*?)<\/div>/g, (all, x) => { x.replace(/<summary>([\s\S]*?)<\/summary>/g, (m, q) => (vis.push(key(q)), m)); return all; });
  const ld = [];
  H = H.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (all, a, body, b) => {
    if (!body.includes('"FAQPage"')) return all; let j; try { j = JSON.parse(body); } catch (e) { return all; }
    const walk = (o) => { if (Array.isArray(o)) return o.forEach(walk); if (!o || typeof o !== "object") return;
      if (o["@type"] === "FAQPage" && Array.isArray(o.mainEntity)) { o.mainEntity = o.mainEntity.filter((q) => { const n = q && q.name;
          if (gone.has(key(n)) || hit(n)) { if (!gone.has(key(n))) removed.push(txt(n)); return false; }
          if (hit(JSON.stringify(q.acceptedAnswer || "")) && !rewrite.includes(txt(n))) rewrite.push(txt(n)); ld.push(key(n)); return true; }); }
      for (const k of Object.keys(o)) walk(o[k]); };
    walk(j); return a + JSON.stringify(j).replace(/</g, "\\u003c") + b; });
  const vs = new Set(vis), ls = new Set(ld);
  const mismatch = [...vis.filter((q) => !ls.has(q)).map((q) => "visible only: " + q), ...ld.filter((q) => !vs.has(q)).map((q) => "data only: " + q)];
  return { H, removed: [...new Set(removed)], rewrite, mismatch };
}
function removeCards(H, ids) {
  const fail = (m) => { throw new Error(m); };
  const cardAt = (h, i) => { const rx = /<section\b|<\/section>/g; rx.lastIndex = i; let d = 0, x; while ((x = rx.exec(h))) { if (x[0][1] === "s") d++; else { d--; if (!d) return x.index + 10; } } };
  const slugs = new Map();
  for (const id of ids) { const i = H.search(new RegExp('<section class="rtt-pe-ride\\b[^"]*" id="' + id + '"')); if (i < 0) fail("no card " + id); const e = cardAt(H, i);
    slugs.set(id, (H.slice(i, e).match(/data-rtt-evp="([^"]+)"/) || [])[1]);
    NAMES.push(txt((H.slice(i, e).match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/) || [])[1] || "")); let a = i; while (a > 0 && /\s/.test(H[a - 1])) a--; H = H.slice(0, a) + H.slice(e); }
  for (const id of ids) {
    const re = new RegExp('<a\\b[^>]*href="#' + id + '"[^>]*>', "g"); let m;
    while ((m = re.exec(H))) { const s = m.index, aEnd = H.indexOf("</a>", s) + 4, before = H.slice(Math.max(0, s - 400), s);
      const plan = before.match(/<li class="rtt-plan__row"><span class="rtt-plan__name">$/);
      if (plan) { const ls = s - plan[0].length, le = H.indexOf("</li>", H.indexOf("rtt-plan__track", aEnd)); H = H.slice(0, ls) + H.slice(le + 5); re.lastIndex = ls; continue; }
      const li = before.match(/<li(?: class="[^"]*")?>\s*$/);
      if (li) { const ls = s - li[0].length, le = H.indexOf("</li>", aEnd); H = H.slice(0, ls) + H.slice(le + 5); re.lastIndex = ls; continue; }
      if (/(?:<\/a>|<p class="rb-n rb-c">)$/.test(before) && /^(?:<a\b|<\/p>)/.test(H.slice(aEnd, aEnd + 4))) { H = H.slice(0, s) + H.slice(aEnd); re.lastIndex = s; continue; }
      const tag = m[0].replace('href="#' + id + '"', 'href="/christmas-events/' + slugs.get(id) + '"'); H = H.slice(0, s) + tag + H.slice(s + m[0].length); re.lastIndex = s + tag.length; }
    if (H.includes('"#' + id + '"')) fail("still linked " + id); }
  const gone = [...slugs.keys()].map((id) => id.slice(3));
  const isGone = (v) => { const m = String(v || "").match(/#event-(.+?)(?:-\d{8,12})?$/); return !!m && gone.includes(m[1]); };
  const clean = (o) => { if (Array.isArray(o)) { const a = o.filter((x) => !(x && typeof x === "object" && (isGone(x["@id"]) || (x.item && typeof x.item === "object" && isGone(x.item["@id"]))))).map(clean); if (a.length && a.every((x) => x && x["@type"] === "ListItem")) a.forEach((x, i) => (x.position = i + 1)); return a; }
    if (o && typeof o === "object") { for (const k of Object.keys(o)) o[k] = clean(o[k]); if (Array.isArray(o.itemListElement) && typeof o.numberOfItems === "number") o.numberOfItems = o.itemListElement.length; } return o; };
  H = H.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (all, a, body, b) => { let j; try { j = JSON.parse(body); } catch (e) { return all; } const before = JSON.stringify(j); j = clean(j); const after = JSON.stringify(j); return after === before ? all : a + after.replace(/</g, "\\u003c") + b; });
  return H;
}
if (!IDS.length) return JSON.stringify({ skipped: "no ended cards" });
const URL = `/api/content/blogs/${COL}/text-posts/${ITEM}`;
const v = await (await fetch(URL, { credentials: "include" })).json();
const b = v.body.layout.rows[0].columns[0].blocks[0].value; if (b.html !== b.wysiwyg.source) throw new Error("html and source differ");
await new Promise((res, rej) => { const o = indexedDB.open("rtt-sqsp-sync"); o.onsuccess = () => { const tx = o.result.transaction("backups", "readwrite"); tx.objectStore("backups").put(JSON.parse(JSON.stringify(v)), ITEM + "@" + v.updatedOn); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }; o.onerror = () => rej(o.error); });
let H = b.html; const n0 = (H.match(/<section class="rtt-pe-ride\b[^"]*" id=/g) || []).length;
H = removeCards(H, IDS);
const n1 = (H.match(/<section class="rtt-pe-ride\b[^"]*" id=/g) || []).length;
const fq = cleanFaq(H, NAMES); H = fq.H;
let events = null, free = null;
H = H.replace(/<strong>\d+ Christmas events for kids<\/strong>/g, () => (events = n1, "<strong>" + n1 + " Christmas events for kids</strong>"));
H = H.replace(/<strong>(\d+) free events<\/strong>/g, (m, k) => (free = Math.max(0, +k - FREE_REMOVED), "<strong>" + free + " free events</strong>"));
let bad = 0; H.replace(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g, (a, x) => { try { JSON.parse(x); } catch (e) { bad++; } return a; });
if (n1 !== n0 - IDS.length || bad || IDS.some((id) => H.includes('id="' + id + '"'))) throw new Error("check failed " + n0 + " " + n1 + " " + bad);
b.html = H; b.wysiwyg.source = H; if (!v.authorId) v.authorId = Static.SQUARESPACE_CONTEXT.authenticatedAccount.id;
const crumb = decodeURIComponent((document.cookie.match(/(?:^|; )crumb=([^;]+)/) || [])[1] || "");
const p = await fetch(URL, { method: "PUT", credentials: "include", headers: { "Content-Type": "application/json", "X-CSRF-Token": crumb }, body: JSON.stringify(v) });
const back = await (await fetch(URL, { credentials: "include" })).json();
return JSON.stringify({ put: p.status, same: back.body.layout.rows[0].columns[0].blocks[0].value.html === H, cards: [n0, n1], events, free, faqRemoved: fq.removed, faqRewrite: fq.rewrite, faqMismatch: fq.mismatch });
})()
