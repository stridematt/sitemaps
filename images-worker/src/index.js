// rtt-images: Google Images and social image layer for Rally Takes the Train event pages.
// Source: github.com/stridematt/sitemaps, images-worker/ (see the README section "Event images").
//
// 1. /img/events/<file>.jpg      serves event images from R2 (one-year cache, embedded IPTC metadata intact).
// 2. /christmas-events/<slug>    passes the page through rtt-hreflang (service binding SITE), then, when the event
//                                has an image record: puts the 16:9 image on the event details card as its cover
//                                (with alt text), sets og:image/twitter:image (twitter:card summary_large_image),
//                                points the Event, WebPage and Article JSON-LD at the event images, marks free
//                                events isAccessibleForFree, sets <html lang>/og:locale on pages rtt-hreflang did not
//                                tag, and allows large image previews. On a page that lists many events (a city
//                                guide with its own image record) only the page gets the page image; each listed
//                                event gets its own event images. Other pages pass through.
// 3. /event-image-sitemap.xml    image sitemap index, 5,000 event pages per file.
// 4. /__img/put, /__img/meta     upload endpoints for the image pipeline (need the UPLOAD_KEY secret).
//
// Image records live in D1 table rtt_event_images (slug -> file, alt, caption, title, free, lang, cur).
// Kill switch: set the IMG_OFF variable to "1" and every page passes through unchanged.
//
// Dec 29 2026 (Matt): the Christmas events section is gone (410) for the season, and so are its images. Every image
// file named in rtt_event_images, and the image sitemaps, answer 410 Gone. The scheduled job deletes those files from
// R2 a batch at a time (last key checked in D1 table season_image_purge). The rows stay in rtt_event_images as the record.
// Kept: the Christmas train pages' images (rows with slug trains/...), and the train, gift hub and family photos that
// are not in that table at all.

const SITE_ORIGIN = "https://www.rallytakesthetrain.com";
const IMG_PATH = "/img/events/";
const SIZES = { "1x1": [1200, 1200], "4x3": [1200, 900], "16x9": [1200, 675], "social": [1200, 800] };
const PAGE_SIZE = 5000;
const MEM = new Map(); // slug -> {row, exp}
export const SEASON_GONE = true;
const GONE_HEADERS = { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=86400", "x-robots-tag": "noindex", "x-rtt-gone": "event-images" };
const gone = () => new Response("Gone", { status: 410, headers: GONE_HEADERS });
// "<file>.jpg", "<file>-16x9.jpg" ... -> the names it could have in rtt_event_images
export function eventFileCandidates(name) {
  const b = String(name).replace(/\.jpg$/, "");
  const c = [b], m = /^(.+)-(?:16x9|4x3|1x1)$/.exec(b);
  if (m) c.push(m[1]);
  return c;
}
// Dec 30 2026 (Matt: "make sure nothing from christmas trains is deleted"): event images that a live page still shows.
// Found by crawling every page in the live sitemaps on Dec 30 2026 (1,656 pages) for /img/events/ images that are in
// the delete set; only this one, on the North Pole Railway ride page. These are kept: no 410, no delete.
export const KEEP_FILES = new Set(["north-pole-railway-at-travel-town-los-angeles-ca-christmas-nov-27-to-dec-24-2026"]);
const kept = (name) => eventFileCandidates(name).some((c) => KEEP_FILES.has(c));
const GONE_MEM = new Map();
async function isEventImage(env, name) {
  if (!/\.jpg$/.test(name) || kept(name)) return false;
  if (GONE_MEM.has(name)) return GONE_MEM.get(name);
  const c = eventFileCandidates(name);
  let hit = false;
  try { hit = !!(await env.EVENTS_DB.prepare("SELECT 1 FROM rtt_event_images WHERE file IN (?, ?) AND slug NOT LIKE 'trains/%' LIMIT 1").bind(c[0], c[1] || c[0]).first()); } catch (e) { hit = false; }
  if (GONE_MEM.size > 50000) GONE_MEM.clear();
  GONE_MEM.set(name, hit);
  return hit;
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const imgUrl = (file, k) => `${SITE_ORIGIN}${IMG_PATH}${file}${k === "social" ? "" : "-" + k}.jpg`;

async function rowFor(env, slug) {
  const hit = MEM.get(slug);
  if (hit && hit.exp > Date.now()) return hit.row;
  let row = null;
  try {
    row = await env.EVENTS_DB.prepare("SELECT slug, file, alt, caption, title, free, lang, cur FROM rtt_event_images WHERE slug=?").bind(slug).first();
  } catch (e) { row = null; }
  if (MEM.size > 20000) MEM.clear();
  MEM.set(slug, { row, exp: Date.now() + 10 * 60 * 1000 });
  return row;
}

function imageObjects(row) {
  return ["1x1", "4x3", "16x9"].map((k) => ({
    "@type": "ImageObject",
    url: imgUrl(row.file, k),
    contentUrl: imgUrl(row.file, k),
    width: SIZES[k][0],
    height: SIZES[k][1],
    caption: row.caption,
    description: row.alt,
    creator: { "@type": "Organization", name: "Rally Takes the Train", url: SITE_ORIGIN },
    creditText: "Rally Takes the Train",
    copyrightNotice: "© 2026 Rally Takes the Train",
    // Google's Image Metadata report: how the image may be used (Dec 2 2026)
    license: SITE_ORIGIN + "/terms-of-use",
    acquireLicensePage: SITE_ORIGIN + "/terms-of-use",
    ...(k === "16x9" ? { representativeOfPage: true } : {}),
  }));
}

function isType(n, re) {
  const t = n["@type"];
  return (Array.isArray(t) ? t : [t]).some((x) => re.test(String(x || "")));
}

// A page that lists many events (a city guide, Nov 30 2026): the page's own image goes on the page (og:image,
// Article, WebPage) and never on its events. Each listed event keeps its full schema and gets its own event images
// (the same three crops as its event page, as URLs, so 146 events do not each carry three full ImageObjects);
// an event with no image record keeps the image it had.
const evSlugOf = (n) => (String(n.url || n["@id"] || "").match(/\/christmas-events\/([a-z0-9-]+)(?:[#?]|$)/) || [])[1] || "";
function patchLd(text, row, list) {
  let j;
  try { j = JSON.parse(text); } catch (e) { return null; }
  let changed = false;
  const imgs = imageObjects(row);
  const wide = imgs[2]; // 16x9, representativeOfPage
  const visit = (n) => {
    if (!n || typeof n !== "object") return;
    if (Array.isArray(n)) { n.forEach(visit); return; }
    if (list && isType(n, /Event$/)) {
      const own = list.get(evSlugOf(n));
      if (own) { n.image = ["16x9", "4x3", "1x1"].map((k) => imgUrl(own, k)); changed = true; }
    } else if (isType(n, /Event$/)) {
      n.image = imgs;
      if (row.free === 1) {
        n.isAccessibleForFree = true;
        const offers = Array.isArray(n.offers) ? n.offers : n.offers ? [n.offers] : [];
        for (const o of offers) {
          if (o && typeof o === "object" && o.price === undefined && o.lowPrice === undefined) {
            o.price = 0;
            if (!o.priceCurrency) o.priceCurrency = row.cur || "USD";
          }
        }
      }
      changed = true;
    } else if (isType(n, /^(Article|BlogPosting|NewsArticle)$/)) {
      n.image = imgs.map((i) => i.url);
      changed = true;
    } else if (isType(n, /^WebPage$/) && n.primaryImageOfPage) {
      n.primaryImageOfPage = wide;
      changed = true;
    }
    if (Array.isArray(n["@graph"])) n["@graph"].forEach(visit);
  };
  visit(j);
  return changed ? JSON.stringify(j).replace(/</g, "\\u003c") : null;
}

function heroHtml(row) {
  // Cover image for the event details card (section.rvx-list): edge to edge, card's rounded top corners.
  // Negative margins match the card padding (24/22 desktop, 22/14 under 640px). The card's own date tile,
  // name and location sit right under it, so no separate caption is shown.
  return `<style>.rtt-evimg{margin:-24px -22px 18px;padding:0;overflow:hidden;border-radius:21px 21px 0 0;line-height:0}` +
    `.rtt-evimg img{display:block;width:100%;height:auto;margin:0}` +
    `@media (max-width:640px){.rtt-evimg{margin:-22px -14px 14px}}</style>` +
    `<figure class="rtt-evimg"><img src="${esc(imgUrl(row.file, "16x9"))}" width="1200" height="675" alt="${esc(row.alt)}" ` +
    `title="${esc(row.title)}" fetchpriority="high" decoding="async"></figure>`;
}

async function eventPage(req, env, slug) {
  const upstreamReq = new Request(SITE_ORIGIN + new URL(req.url).pathname + new URL(req.url).search, req);
  const res = env.SITE ? await env.SITE.fetch(upstreamReq) : await fetch(upstreamReq);
  const type = res.headers.get("content-type") || "";
  if (env.IMG_OFF === "1" || req.method !== "GET" || res.status !== 200 || !type.includes("text/html")) return res;
  const row = await rowFor(env, slug);
  if (!row) { const r = new Response(res.body, res); r.headers.set("x-rtt-img", "nodata"); return r; }
  // more than one event in the page's structured data: a listing page (see patchLd)
  const html = await res.text();
  let list = null;
  const lds = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join("\n");
  if ((lds.match(/"@type":\s*"[A-Za-z]*Event"/g) || []).length > 1) {
    list = new Map();
    const slugs = [...new Set([...lds.matchAll(/\/christmas-events\/([a-z0-9-]+)(?=[#?"])/g)].map((m) => m[1]))].filter((s) => s !== slug);
    for (let i = 0; i < slugs.length; i += 90) {
      const part = slugs.slice(i, i + 90);
      try {
        const { results } = await env.EVENTS_DB.prepare(`SELECT slug, file FROM rtt_event_images WHERE slug IN (${part.map(() => "?").join(",")})`).bind(...part).all();
        for (const r of results || []) list.set(r.slug, r.file);
      } catch (e) { /* no event images: events keep theirs */ }
    }
  }

  let placed = false, robotsSeen = false, ogSeen = false, twSeen = false, ldBuf = null;
  const social = imgUrl(row.file, "social");
  const ogExtra = `<meta property="og:image:width" content="1200"><meta property="og:image:height" content="800">` +
    `<meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="${esc(row.alt)}">`;
  // Page language: rtt-hreflang sets <html lang> on pages in an hreflang cluster; for the rest, use the page's own language.
  const tagged = res.headers.get("x-rtt-hreflang") === "tagged";
  const pageLang = row.lang && !tagged ? row.lang : null;
  const ogLocale = row.lang ? row.lang.replace("-", "_") : null;
  let ogLocaleSeen = false;
  const out = new HTMLRewriter()
    .on("html", {
      element(el) { if (pageLang) el.setAttribute("lang", pageLang); },
    })
    .on('meta[property="og:locale"]', {
      element(el) {
        ogLocaleSeen = true;
        if (ogLocale && row.lang.includes("-")) el.setAttribute("content", ogLocale);
      },
    })
    .on('meta[property="og:image"]', {
      element(el) {
        if (ogSeen) { el.remove(); return; }
        ogSeen = true;
        el.setAttribute("content", social);
        el.after(ogExtra, { html: true });
      },
    })
    .on('meta[property="og:image:width"], meta[property="og:image:height"], meta[property="og:image:type"], meta[property="og:image:alt"], meta[property="og:image:secure_url"]', {
      element(el) { el.remove(); },
    })
    .on('meta[name="twitter:image"], meta[property="twitter:image"]', {
      element(el) {
        if (twSeen) { el.remove(); return; }
        twSeen = true;
        el.setAttribute("content", social);
        el.after(`<meta name="twitter:image:alt" content="${esc(row.alt)}">`, { html: true });
      },
    })
    .on('meta[name="twitter:image:alt"], meta[property="twitter:image:alt"]', { element(el) { el.remove(); } })
    .on('meta[name="twitter:card"], meta[property="twitter:card"]', {
      element(el) { el.setAttribute("content", "summary_large_image"); },
    })
    .on('meta[itemprop="image"], meta[itemprop="thumbnailUrl"], link[rel="image_src"]', {
      element(el) {
        if (el.tagName === "link") el.setAttribute("href", social); else el.setAttribute("content", social);
      },
    })
    .on('meta[name="robots"]', {
      element(el) {
        robotsSeen = true;
        const c = el.getAttribute("content") || "";
        if (/noindex|noimageindex/i.test(c)) return;
        if (!/max-image-preview/i.test(c)) el.setAttribute("content", (c ? c + ", " : "") + "max-image-preview:large");
      },
    })
    .on("head", {
      element(el) {
        el.onEndTag((end) => {
          if (!robotsSeen) end.before('<meta name="robots" content="max-image-preview:large">', { html: true });
          if (!ogSeen) end.before(`<meta property="og:image" content="${esc(social)}">` + ogExtra, { html: true });
          if (!twSeen) end.before(`<meta name="twitter:image" content="${esc(social)}">`, { html: true });
          if (!ogLocaleSeen && ogLocale && row.lang.includes("-")) end.before(`<meta property="og:locale" content="${esc(ogLocale)}">`, { html: true });
        });
      },
    })
    .on("section.rvx-list", {
      element(el) {
        if (placed) return;
        placed = true;
        el.prepend(heroHtml(row), { html: true });
      },
    })
    .on('script[type="application/ld+json"]', {
      element() { ldBuf = ""; },
      text(t) {
        if (ldBuf === null) return;
        ldBuf += t.text;
        if (t.lastInTextNode) {
          const patched = patchLd(ldBuf, row, list);
          t.replace(patched || ldBuf, { html: true });
          ldBuf = null;
        } else t.remove();
      },
    })
    .transform(new Response(html, res));
  const r = new Response(out.body, out);
  r.headers.delete("content-length");
  r.headers.set("x-rtt-img", list ? "on-list" : "on");
  return r;
}

async function serveImage(req, env, name) {
  const m = /^[a-z0-9-]+\.(jpg|js)$/.exec(name);
  if (!m) return new Response("Not found", { status: 404 });
  const isJs = m[1] === "js"; // the gift hub widget script (gifts/public/inject.js) is served from here too
  if (SEASON_GONE && !isJs && await isEventImage(env, name)) return gone();
  const obj = req.method === "HEAD" ? await env.IMAGES.head("events/" + name) : await env.IMAGES.get("events/" + name);
  if (!obj) return new Response("Not found", { status: 404, headers: { "cache-control": "public, max-age=300" } });
  const h = new Headers({
    "content-type": isJs ? "application/javascript; charset=utf-8" : "image/jpeg",
    // images never change under a name; the widget script is re-uploaded under a fixed name, so it revalidates every 5 minutes
    "cache-control": isJs ? "public, max-age=300, stale-while-revalidate=86400" : "public, max-age=31536000, immutable",
    "etag": obj.httpEtag,
    "access-control-allow-origin": "*",
    "x-content-type-options": "nosniff",
  });
  return new Response(req.method === "HEAD" ? null : obj.body, { headers: h });
}

async function sitemap(env, page) {
  const xml = (b) => new Response(b, { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" } });
  const n = (await env.EVENTS_DB.prepare("SELECT COUNT(*) n FROM rtt_event_images").first()).n;
  const pages = Math.max(1, Math.ceil(n / PAGE_SIZE));
  if (!page) {
    let s = '<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
    for (let i = 1; i <= pages; i++) s += `  <sitemap><loc>${SITE_ORIGIN}/event-image-sitemap-${i}.xml</loc></sitemap>\n`;
    return xml(s + "</sitemapindex>\n");
  }
  if (page > pages) return new Response("Not found", { status: 404 });
  // a city page that moved (pages.status 'gone') is left out: it answers 410
  const { results } = await env.EVENTS_DB.prepare("SELECT i.slug, i.file FROM rtt_event_images i LEFT JOIN pages p ON p.slug=i.slug AND p.kind='city' WHERE p.status IS NULL OR p.status<>'gone' ORDER BY i.slug LIMIT ? OFFSET ?")
    .bind(PAGE_SIZE, (page - 1) * PAGE_SIZE).all();
  let s = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n';
  for (const r of results) {
    s += `  <url><loc>${SITE_ORIGIN}${/^[a-z0-9-]+-events\//.test(r.slug) ? "/" : "/christmas-events/"}${esc(r.slug)}</loc>`;
    for (const k of ["16x9", "4x3", "1x1", "social"]) s += `<image:image><image:loc>${esc(imgUrl(r.file, k))}</image:loc></image:image>`;
    s += "</url>\n";
  }
  return xml(s + "</urlset>\n");
}

// ---- pipeline endpoints (secret-protected) ----
async function upload(req, env) {
  const form = await req.formData();
  const metaFor = {};
  for (const [name, v] of form.entries()) if (name.startsWith("meta:") && typeof v === "string") metaFor[name.slice(5)] = v;
  const out = [];
  for (const [name, f] of form.entries()) {
    if (name.startsWith("meta:")) continue;
    if (!/^[a-z0-9-]+\.jpg$/.test(name) || typeof f === "string") { out.push([name, "bad"]); continue; }
    const buf = await f.arrayBuffer();
    let customMetadata;
    try { customMetadata = metaFor[name] ? JSON.parse(metaFor[name]) : undefined; } catch (e) { customMetadata = undefined; }
    await env.IMAGES.put("events/" + name, buf, {
      httpMetadata: { contentType: "image/jpeg", cacheControl: "public, max-age=31536000, immutable" },
      customMetadata,
    });
    out.push([name, buf.byteLength]);
  }
  return Response.json({ ok: true, files: out });
}

async function meta(req, env) {
  const rows = await req.json();
  const st = env.EVENTS_DB.prepare("INSERT OR REPLACE INTO rtt_event_images(slug, file, alt, caption, title, free, lang, cur, updated_at) VALUES(?,?,?,?,?,?,?,?,datetime('now'))");
  const batch = rows.map((r) => st.bind(r.slug, r.file, r.alt, r.caption, r.title, r.free ?? null, r.lang ?? null, r.cur ?? null));
  for (let i = 0; i < batch.length; i += 100) await env.EVENTS_DB.batch(batch.slice(i, i + 100));
  return Response.json({ ok: true, n: rows.length });
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const p = url.pathname;
    try {
      if (p.startsWith("/__img/")) {
        if (!env.UPLOAD_KEY || req.headers.get("x-rtt-key") !== env.UPLOAD_KEY || req.method !== "POST") return new Response("Forbidden", { status: 403 });
        if (p === "/__img/put") return await upload(req, env);
        if (p === "/__img/meta") return await meta(req, env);
        return new Response("Not found", { status: 404 });
      }
      if (p.startsWith(IMG_PATH) && (req.method === "GET" || req.method === "HEAD")) return await serveImage(req, env, p.slice(IMG_PATH.length));
      const sm = p.match(/^\/event-image-sitemap(?:-(\d+))?\.xml$/);
      if (sm && SEASON_GONE) return gone();
      if (sm && req.method === "GET") return await sitemap(env, sm[1] ? parseInt(sm[1], 10) : 0);
      const ev = p.match(/^\/christmas-events\/([a-z0-9-]+)\/?$/);
      if (ev) return await eventPage(req, env, ev[1]);
      // city pages in the per-state collections (Dec 2 2026): /<state>-events/<city>/<topic>, image row slug = the path
      const st = p.match(/^\/([a-z0-9-]+-events\/[a-z0-9-]+\/[a-z0-9-]+)\/?$/);
      if (st) return await eventPage(req, env, st[1]);
    } catch (e) {
      console.log("rtt-images", e && e.message);
    }
    // Anything else, or any error: hand the request on unchanged.
    return env.SITE ? env.SITE.fetch(req) : fetch(req);
  },
  // Dec 29 2026: delete the event image files from R2, about 1,000 keys a minute, until every key under events/ is checked
  async scheduled(event, env, ctx) {
    if (SEASON_GONE) ctx.waitUntil(purgeStep(env).catch((e) => console.log("purge", e && e.message)));
  },
};

export async function purgeStep(env, limit = 1000) {
  await env.EVENTS_DB.prepare("CREATE TABLE IF NOT EXISTS season_image_purge(id INTEGER PRIMARY KEY, cursor TEXT, checked INTEGER DEFAULT 0, deleted INTEGER DEFAULT 0, done INTEGER DEFAULT 0, updated_at TEXT)").run();
  const st = (await env.EVENTS_DB.prepare("SELECT cursor, checked, deleted, done FROM season_image_purge WHERE id=1").first()) || { cursor: null, checked: 0, deleted: 0, done: 0 };
  if (st.done) return { done: true, checked: st.checked, deleted: st.deleted };
  // the cursor is the last key checked (startAfter), so deleting keys never shifts the listing
  const list = await env.IMAGES.list({ prefix: "events/", limit, startAfter: st.cursor || undefined });
  const names = list.objects.map((o) => o.key.slice("events/".length));
  const cands = [...new Set(names.flatMap(eventFileCandidates))];
  const hits = new Set();
  for (let i = 0; i < cands.length; i += 500) {
    const { results } = await env.EVENTS_DB.prepare("SELECT file FROM rtt_event_images WHERE file IN (SELECT value FROM json_each(?)) AND slug NOT LIKE 'trains/%' AND file NOT IN (SELECT file FROM rtt_event_images WHERE slug LIKE 'trains/%')").bind(JSON.stringify(cands.slice(i, i + 500))).all();
    for (const r of results) hits.add(r.file);
  }
  const del = names.filter((n) => /\.jpg$/.test(n) && !kept(n) && eventFileCandidates(n).some((c) => hits.has(c))).map((n) => "events/" + n);
  if (del.length) await env.IMAGES.delete(del);
  const done = !list.truncated;
  await env.EVENTS_DB.prepare("INSERT INTO season_image_purge(id, cursor, checked, deleted, done, updated_at) VALUES(1, ?, ?, ?, ?, datetime('now')) ON CONFLICT(id) DO UPDATE SET cursor=excluded.cursor, checked=excluded.checked, deleted=excluded.deleted, done=excluded.done, updated_at=excluded.updated_at")
    .bind(done || !list.objects.length ? null : list.objects[list.objects.length - 1].key, st.checked + names.length, st.deleted + del.length, done ? 1 : 0).run();
  return { done, checked: st.checked + names.length, deleted: st.deleted + del.length, batch: del.length };
}
