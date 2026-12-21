/* Dec 21 2026 (Matt: "move all of the photos the site was using from Cloudinary to R2"): the book's pictures, our own.
   Cloudinary switched the hxoymedx account off, so every picture the site loaded from it answered 401 on every page: the
   book preview, the covers in the footers and ads, the logo, the coloring pages. They are served here now, from R2
   (TR_PHOTOS, bucket rally-event-images, under book/), at /img/book/<the rest of the old Cloudinary address>.

   - bookSwap() changes the address in every page, script and data file on its way out (fetch in src/index.js), so the
     pages written in Squarespace need no edits and a new page pasted with an old address works too.
   - bookImage() answers the address. It reads the old address's size and crop (w_, h_, ar_, c_fill, c_limit, c_pad, f_jpg),
     makes that size once with the Images binding, keeps it in R2 and serves it for a year. If a size cannot be made,
     the full picture goes out.
   - the pictures are in this repo (worker/assets/book/). One missing from R2 is copied there the first time it is asked
     for, so nothing needs uploading by hand (as src/popup/index.js does).
   - three scripts are not served by this Worker (the house ad, the Christmas Live player, the Squarespace site script)
     and carry old addresses inside: their tags point at /img/book/js/, which fetches each one and changes the addresses.
   To add a picture: put a .webp in worker/assets/book/, its size in FILES and its old name in NAMES. To change one, give
   it a new name (sizes are kept in R2 for good). Full write-up: docs/book-images.md. Tests: test/bookimg.test.mjs. */
const SITE = "https://www.rallytakesthetrain.com";
export const BOOK_IMG_PREFIX = "/img/book/";
const SRC = "https://raw.githubusercontent.com/stridematt/sitemaps/main/worker/assets/book/";

// file: [width, height, 1 if it has a see-through background]
export const FILES = {
  "christmas-train": [1080, 1080],
  "christmas-wreath": [1080, 1080],
  "cover-painting-timelapse-24": [720, 900],
  "cover": [1200, 1200],
  "header": [1148, 498, 1],
  "kelsey-and-rally": [1080, 1080],
  "kelsey-and-rally-close": [970, 990],
  "kelsey-face": [480, 480],
  "leslie-dunn": [1717, 2576],
  "logo": [400, 200, 1],
  "page-1": [1080, 1080],
  "page-10": [1080, 1080],
  "page-11": [1080, 1080],
  "page-12": [1080, 1080],
  "page-13": [900, 900],
  "page-14": [900, 900],
  "page-15": [900, 900],
  "page-16": [900, 900],
  "page-17": [1080, 1080],
  "page-2": [1080, 1080],
  "page-3": [1080, 1080],
  "page-4": [1080, 1080],
  "page-5": [1080, 1080],
  "page-6": [1080, 1080],
  "page-7": [1080, 1080],
  "page-8": [1080, 1080],
  "page-9": [900, 900],
  "rally-activity-preview": [1000, 1275],
  "rally-coloring-preview": [1000, 1275],
  "rally-corgi-coloring-page-conductor": [1000, 1294],
  "rally-corgi-coloring-page-corgi-glitter": [1000, 1294],
  "rally-corgi-coloring-page-suitcase": [1000, 1294],
  "rally-corgi-coloring-page-train-window": [1000, 1294],
  "rally-counting-corgi-glitter": [1000, 1294],
  "rally-face": [435, 435],
  "rally-pack-the-suitcase": [1000, 1294],
  "rally-tracing-words": [1000, 1294],
  "rally-train-maze": [1000, 1294],
  "rally-train-ticket": [1000, 1294],
  "rally-train-window-drawing": [1000, 1294],
  "rally-train-word-search": [1000, 1294],
  "rally-write-the-next-page": [1000, 1294],
  "thomas-and-debra": [1080, 1080, 1],
  "title-page": [1600, 1600],
  "watercolor-brush-closeup-0": [540, 675],
  "watercolor-brush-closeup-19": [720, 900]
};
// where a crop looks when it cannot keep the whole picture (0 to 1 from the left and the top); the middle otherwise
const FOCUS = { "kelsey-and-rally": { x: 0.5, y: 0.35 }, "leslie-dunn": { x: 0.5, y: 0.3 }, "christmas-train": { x: 0.5, y: 0.45 } };
// old name (lower case, no ending, dashes for everything else): file. The phone photos (IMG_5113...) were photos of
// printed pages, so they are the clean page now.
const NAMES = {
  "rally-takes-the-train": "cover", "rally-takes-the-train-cover-1200-x-1200-px": "cover", "rally-takes-the-train-titlepage": "title-page",
  "rally-takes-the-train-header": "header", "untitled-design-2": "logo", "rally-takes-the-train-christmas": "christmas-wreath",
  "rally-takes-the-christmas-train": "christmas-train", "rally-the-real-corgi": "kelsey-and-rally", "screenshot-2026-10-08-at-9-10-00-am": "rally-face",
  "leslie-dunn-illustrator-rally-takes-the-train": "leslie-dunn", "thomas-debra-lizee-cqqke7": "thomas-and-debra",
  "early-to-be-out-of-bed": "page-1", "train": "page-3", "gilitter": "page-7", "gilitter-1": "page-8", "pretzel": "page-9", "conductor": "page-10", "grandparents": "page-16",
  "img-5113": "page-10", "img-5114": "page-1", "img-5115": "page-8", "img-5116": "page-7", "img-5129": "page-12",
};
// the two short films, and the still pictures Cloudinary cut from them (so_ is the second it was cut at)
const FILMS = { "rally-cover-painting-timelapse": ["cover-painting-timelapse", { 24: "cover-painting-timelapse-24" }], "rally-watercolor-brush-closeup": ["watercolor-brush-closeup", { 0: "watercolor-brush-closeup-0", 19: "watercolor-brush-closeup-19" }] };

/* ---------- reading an old address ---------- */
const WIDTHS = [120, 200, 330, 500, 750, 1000, 1200, 1600];   // a size is made once per step, so a made-up width cannot fill R2
const RATIOS = [1, 4 / 3, 16 / 9, 4 / 5, 1200 / 630];
const step = (w) => WIDTHS.find((x) => x >= w) || WIDTHS[WIDTHS.length - 1];
const near = (r) => RATIOS.find((x) => Math.abs(x - r) < 0.02);
function unpack(s) { for (let i = 0; i < 4 && /%[0-9a-f]{2}/i.test(s); i++) { try { s = decodeURIComponent(s); } catch (e) { break; } } return s; }

// the plan for an address: { file, kind: "img", tf, fmt } | { file, kind: "film" } | null
export function bookPlan(pathname, accept = "") {
  if (!pathname.startsWith(BOOK_IMG_PREFIX)) return null;
  const rest = pathname.slice(BOOK_IMG_PREFIX.length).replace(/^(?:cuh5ii34|dsbaupchd)\//, "");
  const at = /^(image|video)\/(upload|fetch)\/(.*)$/.exec(rest); if (!at) return null;
  let head = at[3], name;
  if (at[2] === "fetch") { const i = head.search(/https?(?::|%3a)/i); if (i < 0) return null; name = unpack(head.slice(i)).split("/").pop(); head = head.slice(0, i); }
  else { const p = head.split("/"); name = unpack(p.pop()); head = p.join("/"); }
  const ext = (/\.([a-z0-9]+)$/i.exec(name) || [])[1] || "", key = name.replace(/\.[a-z0-9]+$/i, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const o = {}; for (const seg of head.split("/")) for (const t of seg.split(",")) { const m = /^([a-z]+)_(.+)$/.exec(t); if (m) (o[m[1]] = o[m[1]] || []).push(m[2]); }
  const last = (k) => (o[k] ? o[k][o[k].length - 1] : ""), num = (k) => { const n = parseFloat(last(k)); return n > 1 ? Math.round(n) : 0; };
  let file;
  if (at[1] === "video") {
    const f = Object.hasOwn(FILMS, key) ? FILMS[key] : null; if (!f) return null;
    if (ext === "mp4") return { file: f[0] + (num("w") && num("w") <= 540 ? "-540" : "") + ".mp4", kind: "film" };
    file = f[1][last("so")] || Object.values(f[1])[0];
  } else {
    const pg = /^rally-takes-the-train-page-(\d+)$/.exec(key);
    file = pg ? "page-" + +pg[1] : Object.hasOwn(NAMES, key) ? NAMES[key] : key;
    if (file === "kelsey-and-rally" && /c_thumb/.test(head) && /g_face/.test(head)) file = "kelsey-face";
    // the house ad's close crop (w_800/c_crop,x_60,y_70,w_720,h_730), already cut
    else if (file === "kelsey-and-rally" && /c_crop,x_60,y_70,w_720,h_730/.test(head)) return { file: "kelsey-and-rally-close", kind: "img", tf: {}, fmt: /image\/webp/.test(accept) ? "image/webp" : "image/jpeg" };
  }
  if (!Object.hasOwn(FILES, file)) return null;
  const [W, H, clear] = FILES[file], f = last("f");
  const fmt = f === "png" ? "image/png" : f === "jpg" ? "image/jpeg" : /image\/webp/.test(accept) ? "image/webp" : clear ? "image/png" : "image/jpeg";
  const w = num("w"), h = num("h"), c = (o.c || []).filter((x) => x !== "crop").pop() || "", ar = (/^([\d.]+):([\d.]+)$/.exec(last("ar")) || []);
  const R = ar[1] ? ar[1] / ar[2] : w && h && (c === "fill" || c === "thumb" || c === "pad") ? w / h : 0, r = R ? near(R) : 0;
  const tf = {};
  if (r && c === "pad") {
    const b = last("b"), hex = (/^rgb:([0-9a-f]{6})$/i.exec(b) || [])[1]; tf.width = step(w || W); tf.height = Math.round(tf.width / r); tf.fit = "pad"; tf.background = hex ? "#" + hex.toLowerCase() : "#ffffff";
  } else if (r) {
    const most = Math.min(W, Math.round(H * r)), to = Math.min(most, step(w || most));   // never blown up past the picture
    if (to < W || Math.abs(W / H - r) > 0.02) { tf.width = to; tf.height = Math.round(to / r); tf.fit = "cover"; tf.gravity = FOCUS[file] || { x: 0.5, y: 0.5 }; }
  } else if (w && step(w) < W) { tf.width = step(w); tf.fit = "scale-down"; }
  return { file, kind: "img", tf, fmt };
}
export function bookKey(p) {
  const t = p.tf, e = { "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png" }[p.fmt];
  const bits = t.width ? [t.fit, t.width, t.height || 0, t.background ? t.background.slice(1) : ""] : ["full"];
  return `book/sizes/${p.file}-${bits.filter((x) => x !== "").join("-")}.${e}`;
}

/* ---------- serving ---------- */
const TYPES = { webp: "image/webp", mp4: "video/mp4" };
// the picture as kept: from R2, or from this repo into R2 the first time
async function original(name, env, f) {
  const r2 = env && env.TR_PHOTOS, key = "book/" + name;
  try { if (r2) { const o = await r2.get(key); if (o) return await new Response(o.body).arrayBuffer(); } } catch (e) { }
  const up = await f(SRC + name, { cf: { cacheTtl: 3600, cacheEverything: true } });
  if (!up.ok) throw new Error("source " + up.status);
  const buf = await up.arrayBuffer(); if (!buf || buf.byteLength < 500) throw new Error("empty");
  if (r2) { try { await r2.put(key, buf, { httpMetadata: { contentType: TYPES[name.split(".").pop()], cacheControl: "public, max-age=31536000, immutable" } }); } catch (e) { } }
  return buf;
}
const head = (type, how, more) => ({ "content-type": type, "cache-control": "public, max-age=31536000, immutable", "access-control-allow-origin": "*", "x-content-type-options": "nosniff", "x-rtt-img": how, ...more });
const missing = () => new Response("Not found", { status: 404, headers: { "cache-control": "public, max-age=60" } });

// a film, in the pieces a phone's player asks for (Safari plays nothing without them)
async function film(p, request, env, f) {
  const r2 = env && env.TR_PHOTOS, key = "book/" + p.file, r = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range") || "");
  let size = 0; try { const h = r2 && await r2.head(key); size = h ? h.size : 0; } catch (e) { }
  let buf = null; if (!size) { buf = await original(p.file, env, f); size = buf.byteLength; }
  let a = 0, b = size - 1;
  if (r && (r[1] || r[2])) { if (r[1]) { a = +r[1]; if (r[2]) b = Math.min(b, +r[2]); } else a = Math.max(0, size - +r[2]);
    if (a > b) return new Response(null, { status: 416, headers: { "content-range": `bytes */${size}` } }); }
  const part = !!(r && (r[1] || r[2])), h = head("video/mp4", "r2", { "accept-ranges": "bytes", "content-length": String(b - a + 1), ...(part ? { "content-range": `bytes ${a}-${b}/${size}` } : {}) });
  if (request.method === "HEAD") return new Response(null, { status: part ? 206 : 200, headers: h });
  let body = buf && buf.slice(a, b + 1);
  if (!body) { const o = await r2.get(key, { range: { offset: a, length: b - a + 1 } }); if (!o) return missing(); body = o.body; }
  return new Response(body, { status: part ? 206 : 200, headers: h });
}

export async function bookImage(pathname, request, ctx, env, f = fetch) {
  const p = bookPlan(pathname, request.headers.get("accept") || ""); if (!p) return missing();
  const r2 = env && env.TR_PHOTOS, no = request.method === "HEAD";
  try {
    if (p.kind === "film") return await film(p, request, env, f);
    const vary = { vary: "accept" };
    if (!Object.keys(p.tf).length && p.fmt === "image/webp") { const b = await original(p.file + ".webp", env, f); return new Response(no ? null : b, { headers: head("image/webp", "full", vary) }); }
    const key = bookKey(p);
    try { if (r2) { const o = await r2.get(key); if (o) return new Response(no ? null : o.body, { headers: head(p.fmt, "r2", vary) }); } } catch (e) { }
    const b = await original(p.file + ".webp", env, f);
    try {
      if (!env || !env.IMAGES) throw new Error("no images binding");
      const out = await env.IMAGES.input(new Response(b).body).transform(p.fmt === "image/jpeg" && FILES[p.file][2] && !p.tf.background ? { ...p.tf, background: "#ffffff" } : p.tf).output({ format: p.fmt, quality: 84 });
      const buf = await out.response().arrayBuffer(); if (!buf || buf.byteLength < 200) throw new Error("empty");
      const put = r2 ? r2.put(key, buf, { httpMetadata: { contentType: p.fmt } }).catch(() => { }) : null;
      if (put) { if (ctx && ctx.waitUntil) ctx.waitUntil(put); else await put; }
      return new Response(no ? null : buf, { headers: head(p.fmt, "made", vary) });
    } catch (e) {
      console.log("book image size", key, e && e.message);
      return new Response(no ? null : b, { headers: { ...head("image/webp", "full", vary), "cache-control": "public, max-age=300" } });
    }
  } catch (e) { console.log("book image", p.file, e && e.message); return missing(); }
}

/* ---------- the addresses, changed on the way out ---------- */
const OURS = "www.rallytakesthetrain.com";
const JS = { "ad.js": "https://rally-house-ad.billowing-wave-c5de.workers.dev/ad.js", "embed.js": "https://rally-social.billowing-wave-c5de.workers.dev/embed.js" };
const SQ_JS = /^site\/([a-f0-9]{24}\/\d{13})\/rtt-site-v1\.js$/;
export function bookSwap(s) {
  if (typeof s !== "string") return s;
  if (s.includes("res.cloudinary.com")) {
    // a script keeps its slashes escaped, a share link has them encoded: each form stays as it was written
    s = s.replace(/<link\b[^>]*\brel=["']?(?:preconnect|dns-prefetch)\b[^>]*res\.cloudinary\.com\/?["'][^>]*>|<link\b[^>]*res\.cloudinary\.com\/?["'][^>]*\brel=["']?(?:preconnect|dns-prefetch)\b[^>]*>/g, "")
      .replace(/(?:https?:)?(\\?\/)\1res\.cloudinary\.com\1(hxoymedx|cuh5ii34|dsbaupchd)\1/g, (m, q, a) => `https:${q}${q}${OURS}${q}img${q}book${q}${a === "hxoymedx" ? "" : a + q}`)
      .replace(/https?%3A%2F%2Fres\.cloudinary\.com%2F(hxoymedx|cuh5ii34|dsbaupchd)%2F/gi, (m, a) => `https%3A%2F%2F${OURS}%2Fimg%2Fbook%2F${a.toLowerCase() === "hxoymedx" ? "" : a + "%2F"}`);
  }
  return s;
}
// pages and inline loaders: the three outside scripts through /img/book/js/
export function bookScripts(s) {
  if (typeof s !== "string") return s;
  for (const k of Object.keys(JS)) if (s.includes(JS[k])) s = s.split(JS[k]).join(SITE + BOOK_IMG_PREFIX + "js/" + k);
  if (s.includes("rtt-site-v1.js")) s = s.replace(/(?:https:)?\/\/static1\.squarespace\.com\/static\/6219161966192064132104f7\/t\/([a-f0-9]{24}\/\d{13})\/rtt-site-v1\.js/g, `${SITE}${BOOK_IMG_PREFIX}js/site/$1/rtt-site-v1.js`);
  return s;
}
export async function bookScript(pathname, request, ctx, f = fetch) {
  const n = pathname.slice((BOOK_IMG_PREFIX + "js/").length), q = SQ_JS.exec(n);
  const from = Object.hasOwn(JS, n) ? JS[n] : q ? `https://static1.squarespace.com/static/6219161966192064132104f7/t/${q[1]}/rtt-site-v1.js` : "";
  if (!from) return missing();
  try {
    const up = await f(from, { cf: { cacheTtl: q ? 86400 : 60, cacheEverything: true } }); if (!up.ok) throw new Error("source " + up.status);
    const js = bookSwap(await up.text());
    return new Response(request.method === "HEAD" ? null : js, { headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": q ? "public, max-age=86400" : "public, max-age=300", "access-control-allow-origin": "*", "x-content-type-options": "nosniff", "x-robots-tag": "noindex" } });
  } catch (e) { console.log("book script", n, e && e.message); return new Response(null, { status: 302, headers: { location: from, "cache-control": "no-store" } }); }
}
