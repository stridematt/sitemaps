// Audit a LIVE city guide as Google sees it (after the Worker), in Chrome's javascript tool on the guide's own tab.
// Set window.__today = "YYYY-MM-DD" and window.__gone = [names of events taken off] first (optional), then run.
// Companion to tools/guides/audit_guide.py (which reads the stored post). Returns a JSON report; changes nothing.
(() => {
const d = document, today = window.__today || new Date().toISOString().slice(0, 10), gone = window.__gone || [];
const T = (e) => (e ? e.textContent : "").replace(/\s+/g, " ").trim();
const M = "January February March April May June July August September October November December".split(" ");
const R = { title: d.title, h1: T(d.querySelector("h1")), description: (d.querySelector('meta[name="description"]') || {}).content,
  canonical: (d.querySelector('link[rel="canonical"]') || {}).href, og: ((d.querySelector('meta[property="og:image"]') || {}).content || "").split("/").pop() };
const cards = [...d.querySelectorAll("section.rtt-pe-ride")];
R.cards = cards.length;
// schema
let bad = 0, ev = {}, faq = [], lists = [], refs = [], noGeo = new Set(), pageGeo = [];
const walk = (o) => { if (Array.isArray(o)) return o.forEach(walk); if (!o || typeof o !== "object") return;
  if (o["@type"] === "Event" && /#event-/.test(o["@id"] || "")) { const k = o["@id"].split("#event-")[1].replace(/-\d{8,12}$/, ""); (ev[k] = ev[k] || []).push(String(o.endDate || o.startDate || "").slice(0, 10));
    if (![].concat(o.location || []).some((l) => l && l.geo && l.geo.latitude != null)) noGeo.add(k); }
  if (/^(Article|BlogPosting|WebPage|CollectionPage)$/.test([].concat(o["@type"]).join())) pageGeo.push(o["@type"] + ":" + (o.contentLocation && o.contentLocation.geo ? "geo" : "none"));
  if (o["@type"] === "FAQPage") faq.push(...(o.mainEntity || []).map((q) => [String(q.name).trim(), String((q.acceptedAnswer || {}).text || "")]));
  if (o["@type"] === "ItemList" && Array.isArray(o.itemListElement)) { lists.push([o.name, o.numberOfItems, o.itemListElement.length]);
    o.itemListElement.forEach((li) => { const id = li && li.item && li.item["@id"]; if (id && /#event-/.test(id)) refs.push([o.name, id.split("#event-")[1].replace(/-\d{8,12}$/, "")]); }); }
  Object.values(o).forEach(walk); };
d.querySelectorAll('script[type="application/ld+json"]').forEach((s) => { try { walk(JSON.parse(s.textContent)); } catch (e) { bad++; } });
const ids = new Set(cards.map((c) => c.id.slice(3)));
R.schema = { bad, events: Object.keys(ev).length, ended: Object.keys(ev).filter((k) => ev[k].length && ev[k].sort().pop() < today),
  cardsNoEvent: [...ids].filter((k) => !ev[k]), eventsNoCard: Object.keys(ev).filter((k) => !ids.has(k)),
  listMismatch: lists.filter((l) => l[1] != null && l[1] !== l[2]), stopsMissing: [...new Set(refs.filter((r) => !ids.has(r[1])).map((r) => r[0] + ": " + r[1]))],
  noCoordinates: [...noGeo], pageLocation: pageGeo };
// FAQ
const vis = [...d.querySelectorAll("details > summary")].map((s) => T(s)).filter((q) => q.endsWith("?"));
const n = (s) => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]/g, "");
const V = new Set(vis.map(n)), L = new Set(faq.map((f) => n(f[0])));
R.faq = { visible: vis.length, schema: faq.length, schemaOnly: faq.map((f) => f[0]).filter((q) => !V.has(n(q))) };
// prose outside cards
const clone = d.querySelector(".rtt-post") ? d.querySelector(".rtt-post").cloneNode(true) : d.body.cloneNode(true);
clone.querySelectorAll("section.rtt-pe-ride,script,style,noscript").forEach((e) => e.remove());
const prose = T(clone), sents = prose.split(/(?<=[.?!])\s+/);
const yr = (m) => (m >= 9 ? +today.slice(0, 4) : +today.slice(0, 4) + 1);
R.stale = sents.filter((s) => { const re = /\b(January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2})\b(?!,? (19|20)\d\d)/g; let m;
  while ((m = re.exec(s))) { const mi = M.indexOf(m[1]) + 1, ds = `${yr(mi)}-${String(mi).padStart(2, "0")}-${m[2].padStart(2, "0")}`; if (ds < today && !/\b(ran|was|were|opened|began|started|lit on|since|in 20\d\d|last year)\b/i.test(s)) return true; } return false; }).map((s) => s.slice(0, 220));
R.goneNamed = sents.filter((s) => gone.some((g) => g && s.toLowerCase().includes(g.toLowerCase()))).map((s) => s.slice(0, 200));
// filter chips and counts that disagree with the card count
R.countClaims = [...new Set((prose.match(/\b\d{1,3} (?:Christmas )?events\b[^.]{0,40}/g) || []))].slice(0, 30);
// trust and voice
const all = T(d.querySelector("article") || d.body);
R.trust = { gate: d.querySelectorAll("section.rtt-ul").length, book: /Look inside the book/.test(all), minRead: /\bmin read\b/.test(all), dashes: (prose.match(/[—–]/g) || []).length,
  excl: sents.filter((s) => /[^¡]!$/.test(s) && !/¡/.test(s)).map((s) => s.slice(0, 120)).slice(0, 10) };
const AI = ["nestled", "whether you're", "whether you’re", "something for everyone", "must-see", "must-do", "delve", "tapestry", "vibrant", "bustling", "look no further", "embark", "unforgettable", "feast for the senses", "holiday magic", "festive cheer", "boasts", "plethora", "myriad", "elevate", "seamless", "curated", "immerse yourself", "when it comes to", "whimsical", "enchanting", "breathtaking", "awe-inspiring", "lasting memories", "fun for the whole family", "magical christmas", "magical experience"];
const low = prose.toLowerCase(); R.voice = Object.fromEntries(AI.map((p) => [p, low.split(p).length - 1]).filter((x) => x[1]));
R.ads = { slots: d.querySelectorAll("aside.rtt-ad--mv").length, beforeLede: (() => { const l = d.querySelector("p.rtt-post__lede"); return [...d.querySelectorAll("aside.rtt-ad--mv")].filter((a) => l && (l.compareDocumentPosition(a) & 2)).length; })(),
  house: d.querySelectorAll(".rtt-house,aside.rtt-ad--book,aside.rtt-ad--lf").length };
return JSON.stringify(R);
})()
