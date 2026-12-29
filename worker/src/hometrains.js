// Dec 28 2026 (Matt: Christmas is over, "I want it to be train experiences"): the top of the home page leads with train
// experiences. The words live in a Squarespace code block that still says Christmas; the Worker swaps them on the way
// out, so for Christmas 2027 set HOME_TRAINS_ON to false and the block's own words are back.
// The main button opens the museum hub's town finder with only the places where you can ride a train (?show=rides).
import { museumHub } from "./museum-hub.js";
export const HOME_TRAINS_ON = true;
export const RIDES_URL = "/train-museums?show=rides#find";

const SWAPS = [
  [/(<span class="rtt-panel__title-sub">)[^<]*(<\/span>)/, "Real train experiences for families"],
  [/(<p class="rtt-panel__byline">)[^<]*(<\/p>)/, "A free family guide to train experiences around the world, inspired by the picture book Rally Takes The Train."],
  [/(<p class="rtt-panel__lede">)[^<]*(<\/p>)/, "Find train rides near you, visit real train museums, and plan train experiences with your kids."],
];
// Dec 29 2026: the title and description on Google and on shared links (Matt's own title)
export const HOME_TITLE = "Train Rides, Museums & Family Trips | Rally Takes the Train";
export const HOME_DESC = "Find train rides near you, 650 train museums and Amtrak trips with kids. A free guide to train experiences, from our family to yours.";
function homeHead(html) {
  const e = (t) => t.replace(/&/g, "&amp;"), T = e(HOME_TITLE), D = e(HOME_DESC), k = html.indexOf("</head>");
  if (k < 0) return html;
  const head = html.slice(0, k)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${T}</title>`)
    .replace(/(<meta (?:property="og:title"|name="twitter:title"|itemprop="name") content=")[^"]*/g, (m, a) => a + T)
    .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description"|itemprop="description") content=")[^"]*/g, (m, a) => a + D);
  // the page's own schema: its name and description say the same
  return head + html.slice(k).replace(/("@type":"WebPage","@id":"https:\/\/www\.rallytakesthetrain\.com\/#webpage","url":"https:\/\/www\.rallytakesthetrain\.com\/","name":")[^"]*(","description":")[^"]*/, (m, a, b) => a + HOME_TITLE + b + HOME_DESC);
}

const BTNS = `<div class="rh-hero__btns">
      <a class="rh-hero__btn" href="${RIDES_URL}">Find train experiences</a>
      <a class="rh-hero__btn rh-hero__btn--alt" href="/the-book">Get The Book</a>
    </div>`;

export function homeTrains(html, on = HOME_TRAINS_ON) {
  const src = String(html || "");
  if (!on || !src.includes('<div class="rh-hero rtt-panel"')) return src;
  return homeHead(sayWords(heroWords(src)));
}
// Dec 29 2026: the big sentence below the reviews and the line under it (Matt's own words)
const SAY = [
  [/(<p class="rh-say__big[^>]*>)[^<]*(<\/p>)/, "A free family guide to unlock real train experiences, inspired by one corgi picture book."],
  [/(<p class="rh-say__small[^>]*>)[^<]*(<\/p>)/, "It started as one bedtime story about a brave little dog on a train. Today Rally Takes the Train helps families find train experiences, visit real train museums, and plan once in a lifetime trips with kids."],
];
function sayWords(html) { for (const [re, t] of SAY) html = html.replace(re, (m, x, y) => x + t + y); return html; }
function heroWords(src) {
  const a = src.indexOf('<div class="rh-hero rtt-panel"'); if (a < 0) return src;
  const b = src.indexOf('<div class="rh-hero__art"', a); if (b < 0) return src;
  let hero = src.slice(a, b);
  for (const [re, t] of SWAPS) hero = hero.replace(re, (m, x, y) => x + t + y);
  // Dec 29 2026 (Matt): the line about how it started is off, the second button goes to the book's page
  hero = hero.replace(/\s*<p class="[^"]*\brh-hero__origin\b[^>]*>[\s\S]*?<\/p>/, "");
  hero = hero.replace(/<div class="rh-hero__btns">[\s\S]*?<\/div>/, () => BTNS);
  return src.slice(0, a) + hero + src.slice(b);
}

/* The museum hub with ?show=rides: runs between the finder's data and the finder's own script, so the town search, "Near
   me" and the type-ahead only know places with a train to ride, and the "Train rides" filter lower down is on. It reads
   the address in the browser, so the page itself (and its cached copy) is the same for everyone. */
const RIDES_JS = `<script id="rtt-mh-rides">(function(){try{
if(new URLSearchParams(location.search).get("show")!=="rides")return;
var el=document.getElementById("rtt-mh-data"),d=JSON.parse(el.textContent),all=d.p.length;
d.p=d.p.filter(function(p){return (" "+p.g+" ").indexOf(" rides ")>=0});if(!d.p.length||d.p.length===all)return;
el.textContent=JSON.stringify(d);
function go(){var f=document.getElementById("find");if(f){
var l=document.getElementById("rtt-mh-l"),p=f.querySelector("p");
if(l)l.textContent="Find a train ride near you";
if(p){p.textContent="Type your town to see the closest places where you can ride a train. ";var a=document.createElement("a");a.href="/train-museums#find";a.textContent="See every train museum";a.style.cssText="color:inherit;text-decoration:underline";p.appendChild(a)}}
var b=document.querySelector('.rtt-mh-chips button[data-f="rides"]');if(b&&b.getAttribute("aria-pressed")!=="true")b.click()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
}catch(e){}})();</script>`;

export function museumRides(html) {
  const src = String(html || "");
  if (src.includes('id="rtt-mh-rides"')) return museumHub(src);
  const i = src.indexOf('id="rtt-mh-data"'); if (i < 0) return src;
  const j = src.indexOf("</script>", i); if (j < 0) return src;
  return museumHub(src.slice(0, j + 9) + RIDES_JS + src.slice(j + 9));   // Dec 29 2026: and the new hub, shown at ?hub=new until it launches (museum-hub.js)
}

/* Dec 29 2026 (Matt: "let's remove the Rally's Christmas Eve Express section from the home page"): the night panel with the
   countdown, the video and the reminder form comes off as the page is served, and so does the video's schema, since the
   video is no longer on the page. The section is still in the Squarespace block, so for Christmas 2027 set HOME_EVE_ON to
   true. A full copy (design, words, code, pictures of it) is in backups/homepage/christmas-eve-express-2026. */
export const HOME_EVE_ON = false;
export function homeEve(html, on = HOME_EVE_ON) {
  let out = String(html || "");
  if (on) return out;
  const a = out.indexOf('<aside class="rh-eve"'), b = a < 0 ? -1 : out.indexOf("</aside>", a);
  if (b < 0) return out;
  out = out.slice(0, a) + out.slice(b + 8);
  return out.replace(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g, (m, json) => {
    if (!json.includes("#video-christmas-eve-live")) return m;
    try {
      const d = JSON.parse(json), ID = "https://www.rallytakesthetrain.com/#video-christmas-eve-live";
      const drop = (v) => Array.isArray(v) ? v.filter((x) => !(x && x["@id"] === ID)).map(drop)
        : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).filter(([, x]) => !(x && x["@id"] === ID)).map(([k, x]) => [k, drop(x)])) : v;
      return m.replace(json, () => JSON.stringify(drop(d)).replace(/</g, "\\u003c"));
    } catch (e) { return m; }
  });
}

/* Dec 29 2026 (Matt: "remove this section from the home page entirely and save it for next year"): the whole seasonal band
   comes off as the page is served: "Christmas magic for kids", "Happening today" and "Christmas trains this weekend", with
   its stop in the row of stops higher up. The same Squarespace block also holds a Halloween version (Sep, Oct) and a
   "Take your kids to see real trains" version (Jan 7 to Aug 31) that switch by date; they are off with it.
   For Christmas 2027 set HOME_SEASON_ON to true. Copy and pictures: backups/homepage/christmas-section-2026. */
export const HOME_SEASON_ON = false;
const FOUR = `<style id="rtt-four-stops">@media (min-width:761px){ul.rh-route{grid-template-columns:repeat(4,minmax(0,1fr))}ul.rh-route::before,ul.rh-route.is-live::after{left:12.5%;right:12.5%}}</style>`;
export function homeSeason(html, on = HOME_SEASON_ON) {
  const src = String(html || "");
  if (on) return src;
  const at = src.search(/<section class="rh-season" id="rh-season"/); if (at < 0) return src;
  const out = dropBand(src, at); if (out === src) return src;
  return out.replace(/<ul class="rh-route"[\s\S]*?<\/ul>/, (ul) => FOUR + ul.replace(/\s*<li><a href="[^"]*#rh-season"[\s\S]*?<\/li>/, ""))
    .replace(/(<p class="rh-route__cap"[^>]*>)Five stops on this page/, "$1Four stops on this page");
}

// the page without the whole Squarespace band around position at, background and spacing included; unchanged if unsure
function dropBand(src, at) {
  let a = at;
  do { a = src.lastIndexOf("<section", a - 1); } while (a > 0 && !/^<section[^>]*\bpage-section\b/.test(src.slice(a, a + 6000)));
  if (a <= 0) return src;
  const re = /<section\b|<\/section>/g; re.lastIndex = a;
  let deep = 0, b = -1, m;
  while ((m = re.exec(src))) { deep += m[0][1] === "/" ? -1 : 1; if (!deep) { b = m.index + m[0].length; break; } }
  return b < at ? src : src.slice(0, a) + src.slice(b);
}

/* Dec 29 2026 (Matt: "I want to remove these sections from the home page and move to the book page"): the site is a train
   experiences platform and the book is the inspiration, so the book has its own page, /the-book, a Squarespace page made
   from the home page's own blocks. These come off the home page as it is served: Our story, Rally's world, the
   illustrator, who it is for, the reviews and Bring Rally home, with the row of stops that led to them and their schema.
   The first pages of the book stay, with a link to /the-book. Old links to a moved section (/#rh-buy) go to the new page. */
export const BOOK_URL = "/the-book";
export const HOME_BOOK_MOVED = true;
const MOVED = ['class="rh-story"', 'class="rh-world"', 'class="rh-art ', 'class="rh-who ', 'class="rh-buy '];
const HASH_JS = `<script id="rtt-book-hash">(function(){var h=location.hash;if(/^#(rh-story|rh-world|illustrator|rh-buy|rtt-look-inside|rh-faq)$/.test(h))location.replace("${BOOK_URL}"+h)})();</script>`;
const BOOK_CARD = `<style id="rtt-book-css">.rtt-bk{max-width:640px;margin:34px auto 0;text-align:center;font-family:"Nunito",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#2b2622}
.rtt-bk p{margin:0 0 20px;font-size:17px;line-height:1.6;text-wrap:balance}
.rtt-bk a{display:inline-flex;align-items:center;justify-content:center;padding:17px 34px;border-radius:999px;background:#ee7b6c;color:#2b2622!important;font-size:17px;font-weight:800;text-decoration:none!important;transition:background .18s}
.rtt-bk a:hover{background:#e0665b}.rtt-bk a:focus-visible{outline:3px solid #b8443a;outline-offset:3px}
@media (max-width:860px){.rtt-bk{margin-top:26px}.rtt-bk a{display:flex}}</style>
<div class="rtt-bk"><p>This is the book that started it all, written in memory of Kelsey\u2019s mom and painted by hand in watercolor.</p><a href="${BOOK_URL}">See the whole book</a></div>`;
export function homeBook(html, on = HOME_BOOK_MOVED) {
  const src = String(html || "");
  if (!on || src.includes('id="rtt-book-css"')) return src;
  // only when the page is the one this was written for: the first pages are there to carry the link
  const s1 = src.search(/<section[^>]*\bid="rtt-look-inside"/), s1e = s1 < 0 ? -1 : src.indexOf("</section>", s1);
  if (s1e < 0) return src;
  let out = src.slice(0, s1e) + BOOK_CARD + src.slice(s1e);
  for (const k of MOVED) { const at = out.indexOf("<section " + k); if (at > 0) out = dropBand(out, at); }
  // the reviews share a band with the questions families ask, which stay
  const r = out.indexOf('<section class="rh-rev'), re = r < 0 ? -1 : out.indexOf("</section>", r);
  // an empty marker stays: the page's own styles and script size and color that band by finding .rh-rev in it
  if (re > 0) out = out.slice(0, r) + '<div class="rh-rev" hidden style="display:none!important"></div>' + out.slice(re + 10);
  out = out.replace(/(?:<style id="rtt-four-stops">[\s\S]*?<\/style>)?<ul class="rh-route"[\s\S]*?<\/ul>/, "").replace(/<p class="rh-route__cap"[^>]*>[^<]*<\/p>/, "")
    .replace(/href="\/?#(rh-story|rh-world|illustrator|rh-buy)"/g, `href="${BOOK_URL}#$1"`)
    .replace(/(<a href="\/?#rtt-look-inside">Read the first pages free<\/a>)(<\/p>)/, `$1 or <a href="${BOOK_URL}">see the book</a>$2`)
    .replace(/<head([^>]*)>/, (m) => m + HASH_JS);
  return dropNodes(out, /\/#(?:world(?:-\w+)?|video-watercolor-closeup|video-cover-timelapse)$/);
}
// takes nodes, and every mention of them, out of the page's structured data
function dropNodes(html, id) {
  const gone = (x) => !!(x && typeof x === "object" && id.test(x["@id"] || ""));
  const drop = (v) => Array.isArray(v) ? v.filter((x) => !gone(x)).map(drop)
    : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).filter(([, x]) => !gone(x)).map(([k, x]) => [k, drop(x)])) : v;
  return html.replace(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g, (m, json) => {
    if (!/"@id":"[^"]*\/#(?:world|video-(?:watercolor|cover)|faq|review-)/.test(json)) return m;
    try { return m.replace(json, () => JSON.stringify(drop(JSON.parse(json))).replace(/</g, "\\u003c")); } catch (e) { return m; }
  });
}

/* Dec 29 2026 (Matt: "let's remove all of this from the home page"): the review logos and the Kirkus quote, the big sentence,
   the first pages of the book and the questions come off too, with their schema, so the home page is the train hero until
   its new train sections are built. The reviews, the pages and the book's questions are on /the-book. All of it is still in the
   Squarespace page: set HOME_HERO_ONLY to false and it is back. Runs after homeBook. */
export const HOME_HERO_ONLY = true;
export function homeHero(html, on = HOME_HERO_ONLY) {
  let out = String(html || "");
  if (!on || !out.includes('<div class="rh-hero rtt-panel"')) return out;
  for (const re of [/<div class="rh-say"/, /<section[^>]*\bid="rtt-look-inside"/, /<section class="rh-faq"/]) { const at = out.search(re); if (at > 0) out = dropBand(out, at); }
  // the footer now follows the hero: no cream wash over its first lines
  out = out.replace("if(pc&&p.querySelector('.rh-hero,.rh-world')", "if(pc&&!sec.closest('#footer-sections')&&p.querySelector('.rh-hero,.rh-world')");
  out = out.replace(/<p class="rh-more">[\s\S]*?<\/p>/, "").replace(/href="\/?#rtt-look-inside"/g, `href="${BOOK_URL}#rtt-look-inside"`);
  return dropNodes(out, /\/#(?:faq|review-[\w-]+)$/);
}
