/* Dec 26 2026 (Matt: "mobile optimize the page"): the two family photos on the Harry Potter article were 560 KB and 449 KB for a picture
   shown about 200 pixels wide. /img/book/hp/<name>-<width>.webp makes a small copy once from the original in R2 (events/), keeps it and
   serves it for a year. The original stays where it is, for Google Images. If a copy cannot be made, the original is sent. */
export const HP_IMG_PREFIX = "/img/book/hp/";
const NAMES = new Set(["holden-hogwarts-express-christmas", "holden-christmas-at-hogwarts-book"]), WIDTHS = [480, 800];
const ORIG = "https://www.rallytakesthetrain.com/img/events/";
export async function hpImage(pathname, request, ctx, env) {
  const m = /^\/img\/book\/hp\/([a-z-]+)-(\d+)\.webp$/.exec(pathname);
  if (!m || !NAMES.has(m[1]) || !WIDTHS.includes(+m[2])) return new Response(null, { status: 404, headers: { "cache-control": "public, max-age=300" } });
  const key = `book/hp/${m[1]}-${m[2]}.webp`, no = request.method === "HEAD", h = { "content-type": "image/webp", "cache-control": "public, max-age=31536000, immutable", "x-content-type-options": "nosniff" };
  try {
    const kept = await env.TR_PHOTOS.get(key); if (kept) return new Response(no ? null : kept.body, { headers: h });
    const o = await env.TR_PHOTOS.get(`events/${m[1]}.jpg`); if (!o) throw new Error("no original");
    const out = await env.IMAGES.input(o.body).transform({ width: +m[2], fit: "scale-down" }).output({ format: "image/webp", quality: 80 });
    const buf = await out.response().arrayBuffer(); if (!buf || buf.byteLength < 200) throw new Error("empty");
    ctx.waitUntil(env.TR_PHOTOS.put(key, buf, { httpMetadata: { contentType: "image/webp" } }).catch(() => { }));
    return new Response(no ? null : buf, { headers: h });
  } catch (e) { console.log("hp image", key, e && e.message); return new Response(null, { status: 302, headers: { location: `${ORIG}${m[1]}.jpg`, "cache-control": "no-store" } }); }
}
// the photo tags: same picture and address for search engines, small copies for screens
export function hpPhotos(html) {
  return html.replace(/<img src="https:\/\/www\.rallytakesthetrain\.com\/img\/events\/(holden-hogwarts-express-christmas|holden-christmas-at-hogwarts-book)\.jpg"(?! srcset)/g,
    (m, n) => `${m} srcset="${WIDTHS.map((w) => `${HP_IMG_PREFIX}${n}-${w}.webp ${w}w`).join(", ")}" sizes="(max-width:899px) 230px, 300px"`);
}
