// The book's pictures from our own R2 (src/bookimg.js, Dec 21 2026): every old Cloudinary address has a picture here,
// the addresses change in every form they are written in, and sizes, films and failures answer properly.
import assert from "node:assert";
import { existsSync, readdirSync } from "node:fs";
import { bookPlan, bookKey, bookImage, bookSwap, bookScripts, bookScript, FILES, BOOK_IMG_PREFIX } from "../src/bookimg.js";
const dir = new URL("../assets/book/", import.meta.url), ours = "https://www.rallytakesthetrain.com/img/book/", W = "image/webp,*/*";
const plan = (u, a = W) => bookPlan(new URL(bookSwap("https://res.cloudinary.com/" + u)).pathname, a);
const SQ = "https%3A%2F%2Fimages.squarespace-cdn.com%2Fcontent%2Fv1%2F6219161966192064132104f7%2F";

// every file named is in the repo, and the other way round
for (const f of Object.keys(FILES)) assert.ok(existsSync(new URL(f + ".webp", dir)), f);
for (const f of readdirSync(dir)) assert.ok(f.endsWith(".mp4") || Object.hasOwn(FILES, f.replace(".webp", "")), f);

// the names the live site uses (crawl of 935 pages, Dec 21 2026)
const U = "hxoymedx/image/upload/";
for (const [u, file] of [
  [U + "f_auto,q_auto/v1791348614/Rally_Takes_The_Train.jpg", "cover"], [U + "f_auto,q_auto/v1791351264/Untitled_design_2.png", "logo"],
  [U + "c_fill,w_320,h_320/f_auto,q_auto/v1791955306/Rally_Takes_The_Train_Christmas.png", "christmas-wreath"], [U + "v1791955374/Rally_Takes_The_Christmas_Train.png", "christmas-train"],
  [U + "f_auto,q_auto,c_limit,w_1000/v1791347217/Rally_The_Real_Corgi.jpg", "kelsey-and-rally"], [U + "c_thumb,g_face,z_0.7,w_160,h_160/f_auto,q_auto/v1791347217/Rally_The_Real_Corgi.jpg", "kelsey-face"],
  [U + "f_auto,q_auto,c_fill,ar_1:1,g_face,w_160/v1791475839/Screenshot_2026-10-08_at_9.10.00_AM.png", "rally-face"],
  [U + "c_fill,ar_1:1,g_auto,w_800/f_auto,q_auto/v1791526510/Gilitter_1.png", "page-8"], [U + "v1791526509/Gilitter.png", "page-7"], [U + "v1791526510/Train.png", "page-3"], [U + "v1/Grandparents.png", "page-16"],
  [U + "v1/Conductor.png", "page-10"], [U + "v1/Early_To_Be_Out_Of_Bed.png", "page-1"], [U + "v1/Pretzel.png", "page-9"], [U + "f_auto,q_auto,w_1200/v1791355556/IMG_5129.heic", "page-12"], [U + "v1/IMG_5129.jpg", "page-12"],
  [U + "c_crop,w_0.92,h_0.92/c_fill,ar_1:1,g_auto,w_1000/f_auto,q_auto/v1791349274/IMG_5113.jpg", "page-10"], [U + "v1/IMG_5114.jpg", "page-1"], [U + "v1/IMG_5115.jpg", "page-8"], [U + "v1/IMG_5116.jpg", "page-7"],
  [U + "f_auto,q_auto,c_limit,w_1200/Rally_Takes_The_Train_Page_12.png", "page-12"], [U + "f_auto,q_auto,c_limit,w_640/v1791394073/rally-train-maze.jpg", "rally-train-maze"],
  ["hxoymedx/image/fetch/f_auto,q_auto,c_limit,w_1000/" + SQ + "9d98e958-0ab6-4ae0-9df6-409d3934ab47%2FRally%2BTakes%2BThe%2BTrain%2BCover%2B%25281200%2Bx%2B1200%2Bpx%2529.png", "cover"],
  ["hxoymedx/image/fetch/f_auto,q_auto,c_limit,w_1000/" + SQ + "b740cd99-6841-44bd-b93f-b850393c1e6a%2FRally%2BTakes%2Bthe%2BTrain_TitlePage.png", "title-page"],
  ["hxoymedx/image/fetch/f_auto,q_auto,c_limit,w_1500/" + SQ + "3bd0d064-2ab9-4f83-bda9-2819ad8db062%2FRally%2BTakes%2Bthe%2BTrain%2BHeader.png", "header"],
  ["hxoymedx/image/fetch/f_auto,q_auto,c_limit,w_1000/" + SQ + "6a733c6f%2Fleslie-dunn-illustrator-rally-takes-the-train.jpg", "leslie-dunn"],
  ["dsbaupchd/image/upload/f_auto,q_auto,w_360/v1795718574/Thomas_Debra_Lizee_cqqke7.png", "thomas-and-debra"],
  ["cuh5ii34/video/upload/so_24,f_jpg,q_auto,w_720/v1794999119/rally-cover-painting-timelapse.jpg", "cover-painting-timelapse-24"],
  ["cuh5ii34/video/upload/so_19,f_jpg,q_auto,w_720/v1/rally-watercolor-brush-closeup.jpg", "watercolor-brush-closeup-19"], ["cuh5ii34/video/upload/so_0,f_jpg,q_auto,w_540/v1/rally-watercolor-brush-closeup.jpg", "watercolor-brush-closeup-0"],
  ["cuh5ii34/video/upload/q_auto,w_540/v1794999119/rally-cover-painting-timelapse.mp4", "cover-painting-timelapse-540.mp4"], ["cuh5ii34/video/upload/v1794999117/rally-watercolor-brush-closeup.mp4", "watercolor-brush-closeup.mp4"],
]) assert.equal((plan(u) || {}).file, file, u);
for (let i = 1; i <= 17; i++) assert.equal(plan(U + `f_auto,q_auto,c_limit,w_800/v1/Rally_Takes_The_Train_Page_${i}.png`).file, "page-" + i);
for (const u of [U + "v1/Rally_Takes_The_Train_Page_18.png", U + "v1/constructor.png", U + "x.png"]) assert.equal(plan(u), null, u);
assert.equal(bookPlan("/img/book/nothing", W), null);

// sizes and shapes
const tf = (u, a) => plan(U + u, a).tf;
assert.deepEqual(tf("f_auto,q_auto,c_limit,w_330/v1/Rally_Takes_The_Train.jpg"), { width: 330, fit: "scale-down" });
assert.deepEqual(tf("f_auto,q_auto/v1/Rally_Takes_The_Train.jpg"), {}, "no size asked: the whole picture");
assert.deepEqual(tf("f_auto,q_auto,c_limit,w_1500/v1/Rally_Takes_The_Train_Page_9.png"), {}, "never blown up");
{ const t = tf("c_fill,g_auto,w_1200,h_630/f_jpg,q_auto/v1/Rally_Takes_The_Christmas_Train.png"); assert.equal(t.fit, "cover"); assert.equal(t.width, 1080); assert.equal(t.height, 567); }
{ const t = tf("f_auto,q_auto,c_fill,ar_4:5,g_faces,w_900/v1/Rally_The_Real_Corgi.jpg"); assert.ok(t.width <= 864 && Math.abs(t.width / t.height - 0.8) < 0.01, "a 4:5 cut fits inside a square picture"); }
{ const t = tf("c_pad,w_1200,h_630,b_rgb:fdf3e7/f_jpg,q_auto/v1/Rally_Takes_The_Train_Christmas.png"); assert.deepEqual([t.fit, t.width, t.height, t.background], ["pad", 1200, 630, "#fdf3e7"]); }
assert.equal(plan(U + "w_800/c_crop,x_60,y_70,w_720,h_730/f_auto,q_auto/v1/Rally_The_Real_Corgi.jpg").file, "kelsey-and-rally-close");
assert.equal(bookKey(plan(U + "f_auto,w_641/v1/Rally_Takes_The_Train.jpg")), bookKey(plan(U + "f_auto,w_749/v1/Rally_Takes_The_Train.jpg")), "sizes go in steps, so made-up widths cannot fill R2");
// formats: WebP for browsers, a JPEG for share previews and mail, a see-through PNG where the picture needs it
assert.equal(plan(U + "f_auto/v1/Rally_Takes_The_Train.jpg", "*/*").fmt, "image/jpeg"); assert.equal(plan(U + "f_auto/v1/Untitled_design_2.png", "*/*").fmt, "image/png");
assert.equal(plan(U + "f_jpg/v1/Rally_Takes_The_Train.jpg").fmt, "image/jpeg"); assert.equal(plan(U + "f_auto/v1/Rally_Takes_The_Train.jpg").fmt, "image/webp");

// the addresses, in every form they are written in
const c = "res.cloudinary.com/hxoymedx/";
assert.equal(bookSwap(`<img src="https://${c}image/a.png">`), `<img src="${ours}image/a.png">`);
assert.equal(bookSwap(`"https:\\/\\/res.cloudinary.com\\/hxoymedx\\/image\\/a.png"`), `"https:\\/\\/www.rallytakesthetrain.com\\/img\\/book\\/image\\/a.png"`);
assert.equal(bookSwap(`'//${c}image'`), `'${ours}image'`);
assert.equal(bookSwap("media=https%3A%2F%2Fres.cloudinary.com%2Fhxoymedx%2Fimage"), "media=https%3A%2F%2Fwww.rallytakesthetrain.com%2Fimg%2Fbook%2Fimage");
assert.equal(bookSwap("https://res.cloudinary.com/cuh5ii34/video"), ours + "cuh5ii34/video");
assert.equal(bookSwap("https://res.cloudinary.com/somebody/image"), "https://res.cloudinary.com/somebody/image", "other people's accounts are left alone");
assert.equal(bookSwap(`<link rel="preconnect" href="https://res.cloudinary.com" crossorigin><b>`), "<b>");
assert.ok(bookScripts(`<script src="https://rally-social.billowing-wave-c5de.workers.dev/embed.js" defer>`).includes(`src="${ours}js/embed.js" defer`));
assert.ok(bookScripts(`src="https://static1.squarespace.com/static/6219161966192064132104f7/t/6af31d233198d831159a8e19/1794317603135/rtt-site-v1.js"`).includes(`${ours}js/site/6af31d233198d831159a8e19/1794317603135/rtt-site-v1.js`));

// serving
const kv = () => { const m = new Map(); return { m, head: async (k) => (m.has(k) ? { size: m.get(k).byteLength } : null), get: async (k, o) => { if (!m.has(k)) return null; const b = m.get(k), r = o && o.range; return { body: r ? b.slice(r.offset, r.offset + r.length) : b }; }, put: async (k, b) => { m.set(k, b); } }; };
const bytes = new Uint8Array(4000).map((x, i) => i % 251).buffer, jobs = [], ctx = { waitUntil: (p) => jobs.push(p) };
let asked = 0; const f = async (u) => { asked++; assert.ok(String(u).startsWith("https://raw.githubusercontent.com/stridematt/sitemaps/main/worker/assets/book/")); return new Response(bytes); };
let made = 0; const IMAGES = { input: () => ({ transform: () => ({ output: async () => { made++; return { response: () => new Response(new Uint8Array(900)) }; } }) }) };
const req = (h = {}, method = "GET") => new Request("https://www.rallytakesthetrain.com/", { method, headers: { accept: W, ...h } });
const path = BOOK_IMG_PREFIX + "image/upload/f_auto,q_auto,c_limit,w_330/v1/Rally_Takes_The_Train.jpg", r2 = kv(), env = { TR_PHOTOS: r2, IMAGES };
{ const a = await bookImage(path, req(), ctx, env, f); await Promise.all(jobs); assert.equal(a.status, 200); assert.equal(a.headers.get("x-rtt-img"), "made"); assert.equal(a.headers.get("content-type"), "image/webp"); assert.match(a.headers.get("cache-control"), /immutable/);
  assert.ok(r2.m.has("book/cover.webp") && r2.m.has("book/sizes/cover-scale-down-330-0.webp"), [...r2.m.keys()].join());
  const b = await bookImage(path, req(), ctx, env, f); assert.equal(b.headers.get("x-rtt-img"), "r2"); assert.equal(made, 1); assert.equal(asked, 1, "the repo is asked once"); }
{ const a = await bookImage(path, req(), ctx, { TR_PHOTOS: kv() }, f); assert.equal(a.status, 200); assert.equal((await a.arrayBuffer()).byteLength, 4000, "no Images binding: the whole picture"); assert.doesNotMatch(a.headers.get("cache-control"), /immutable/); }
assert.equal((await bookImage(BOOK_IMG_PREFIX + "image/upload/v1/none.png", req(), ctx, env, f)).status, 404);
{ const v = BOOK_IMG_PREFIX + "cuh5ii34/video/upload/q_auto,w_540/v1/rally-cover-painting-timelapse.mp4";
  for (let i = 0; i < 2; i++) { const a = await bookImage(v, req({ range: "bytes=0-1" }), ctx, env, f); assert.equal(a.status, 206); assert.equal(a.headers.get("content-range"), "bytes 0-1/4000"); assert.equal((await a.arrayBuffer()).byteLength, 2); }
  const b = await bookImage(v, req({ range: "bytes=3990-" }), ctx, env, f); assert.equal((await b.arrayBuffer()).byteLength, 10); assert.equal((await bookImage(v, req(), ctx, env, f)).status, 200); assert.equal((await bookImage(v, req({ range: "bytes=9000-" }), ctx, env, f)).status, 416); }
{ const a = await bookScript(BOOK_IMG_PREFIX + "js/embed.js", req(), ctx, async () => new Response(`x="https://${c}image/a.png"`)); assert.equal(await a.text(), `x="${ours}image/a.png"`);
  assert.equal((await bookScript(BOOK_IMG_PREFIX + "js/embed.js", req(), ctx, async () => new Response("", { status: 500 }))).status, 302, "a script that cannot be fetched loads from where it was"); assert.equal((await bookScript(BOOK_IMG_PREFIX + "js/other.js", req(), ctx)).status, 404); }
console.log("bookimg: all passed");
