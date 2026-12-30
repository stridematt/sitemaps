/* Dec 29 2026 (Matt: "Let's 410 all of christmas events and get this manual action resolved so i can focus on trains").
   The whole Christmas events section answers 410 Gone: every /christmas-events/ page, the events hub
   (/christmas-events-for-kids), every state and country collection (/<state>-events, its "-1" copy, its guides, their
   this-weekend pages and the event pages moved under them) and their plain-text (.md) copies. The data is archived in
   D1 (guide_card_archive, pages, page_detail) and the section is rebuilt by hand next season.
   Kept: the train cluster (/christmas-train-rides and its pages; no path here touches it). Every /christmas-events/ page
   is gone, the train events the train pages linked to included (Matt, Dec 29 2026).
   What else changes: gone pages leave every sitemap file (Google's and Bing's), links to them are taken out of kept
   pages (the menu item and cards that are all link come out, other links become plain text), and the
   visitor sees a short note with an email sign-up for the 2027 return. */
export const SEASON_GONE = true;
export const GONE = { on: SEASON_GONE };   // tests of the code under it (event moves) switch it off
export const GONE_SEGS = new Set(["alabama-events", "alaska-events", "alberta-events", "arizona-events", "arkansas-events", "british-columbia-events", "california-events", "colorado-events", "connecticut-events", "delaware-events", "florida-events", "france-events", "georgia-events", "germany-events", "hawaii-events", "idaho-events", "illinois-events", "indiana-events", "iowa-events", "kansas-events", "kentucky-events", "louisiana-events", "maine-events", "maryland-events", "massachusetts-events", "michigan-events", "minnesota-events", "mississippi-events", "missouri-events", "montana-events", "nebraska-events", "nevada-events", "new-hampshire-events", "new-jersey-events", "new-mexico-events", "new-york-events", "north-carolina-events", "north-dakota-events", "ohio-events", "oklahoma-events", "ontario-events", "oregon-events", "pennsylvania-events", "rhode-island-events", "south-carolina-events", "south-dakota-events", "tennessee-events", "texas-events", "united-kingdom-events", "utah-events", "vermont-events", "virginia-events", "washington-events", "west-virginia-events", "wisconsin-events", "wyoming-events"]);
// Dec 30 2026 (Matt: "back up all christmas eve services ... then 410 that event section of the site including the add and
// update christmas eve service pages"): every Christmas Eve services collection (each country's, and its "-1" copy), every
// church page collection, the services hub and the add and update forms. Backed up first (backups/christmas-eve-services-2026).
export const EVE_SEGS = new Set(["christmas-eve-services", "christmas-eve-services-canada", "christmas-eve-services-uk", "christmas-eve-services-australia", "christmas-eve-services-in-ireland", "christmas-eve-reihai-japan", "gottesdienste-heiligabend-deutschland", "misa-de-nochebuena-mexico", "pasterka-wigilia-polska", "slujbe-de-craciun-romania", "misa-del-gallo-espana", "messes-de-noel-france", "missa-do-galo-brasil", "messes-de-noel-quebec-canada", "messe-vigilia-di-natale-italia", "gottesdienste-heiligabend-schweiz", "gottesdienste-heiliger-abend-oesterreich", "christmas-eve-services-nz", "churches", "churches-uk", "churches-canada", "churches-australia", "churches-ireland", "churches-new-zealand"]);
// Dec 30 2026 (Matt: "yes: /noel-avec-les-enfants/"): the French and German kids' Christmas events pages, and the
// Belgian Christmas Eve services collection that the services list had missed. Backed up in backups/christmas-fr-de-be-2026.
// Dec 30 2026 (Matt: "410 the merry christmas language, christmas live, and tracker"; the train pages stay as they are)
export const EXTRA_PAGES = new Set(["/merry-christmas-in-different-languages", "/christmas-live-around-the-world", "/christmas-live-press-release", "/christmas-eve-tracker"]);
// Dec 30 2026 (Matt: "i dont think we need these", then "yes"): the Christmas trains this-weekend page of every state.
// Only these: the state pages, ride pages and the hub stay exactly as they are; links to these pages come out of them.
export const TRAIN_WEEKEND = /^\/christmas-train-rides\/[a-z0-9-]+\/this-weekend$/;
// Dec 30 2026 (Matt: "do it", one clean sitemap for Google and Bing):
// - category and tag pages (/blog/category/..., /museums/tag/...) only list other pages: noindex for every search engine,
//   and out of every sitemap
// - /home (a copy of the home page) and /shop/books (canonical /shop) out of every sitemap
// - the Bing-only sitemap files are gone; /sitemap-bing.xml now lists the same files as /sitemap.xml, so the pages that
//   are held from Google only (the international train pages) are in no sitemap. Those pages themselves do not change.
export const ARCHIVE = /^\/[a-z0-9-]+\/(?:category|tag)\//;
export function isArchive(path) { return ARCHIVE.test(String(path || "").split(/[?#]/)[0]); }
const SITEMAP_DROP = new Set(["/home", "/shop/books"]);
export const GONE_SITEMAPS = new Set(["/sitemap-bing-events.xml", "/sitemap-today-pages.xml", "/hreflang-sitemap.xml"]);   // Dec 30 2026: the hreflang sitemap listed only gone hubs; every kept page carries its hreflang links in its own HTML
export const MORE_SEGS = new Set(["noel-avec-les-enfants", "weihnachten-mit-kindern", "kerstavond-noel-belgie-belgique", "kirchen-in-deutschland", "eglises-france", "kyrkor-sverige", "kirker-norge", "kirker-danmark", "kirkot-suomi", "gudstjanst-julafton-sverige", "kerken-eglises-belgie", "kirchen-schweiz", "kerken-nederland", "gudstjeneste-julaften-norge", "kostely-cesko", "kirchen-oesterreich", "koscioly-polska", "jouluaaton-jumalanpalvelukset-suomi", "gudstjeneste-juleaften-danmark", "eglises-quebec", "kyokai-nihon", "kerkdiensten-kerstavond-nederland", "bohosluzby-stedry-den-cesko", "iglesias-espana", "chiese-italia", "biserici-romania"]);   // Dec 30 2026 (Matt: "all church and christmas eve pages in all languages need to be backed up and 410"): every other country's church and Christmas Eve collection
export const EVE_PAGES = new Set(["/christmas-eve-services-near-me", "/add-christmas-eve-service", "/update-christmas-eve-service", "/list-your-christmas-event", "/update-your-christmas-event-listing", "/remove-your-christmas-event-listing", "/referencer-votre-evenement-de-noel", "/modifier-votre-fiche-evenement-de-noel", "/retirer-votre-fiche-evenement-de-noel", "/how-we-verify-christmas-events"]);   // Dec 30 2026 (Matt): plus the event listing forms (English and French) and how we verified events
export const GONE_KEEP = new Set([]);   // Dec 29 2026 (Matt: "410 all of these pages"): the 19 train events went too, so nothing under /christmas-events/ is live
export const GONE_HOOK = "https://hooks.zapier.com/hooks/catch/29219243/49kh13v/";

function norm(path) {
  let p = String(path || "").split(/[?#]/)[0];
  try { p = decodeURIComponent(p); } catch (e) { }
  p = p.toLowerCase().replace(/\.md$/, "").replace(/\/+$/, "");
  return p || "/";
}
export function isGone(path) {
  if (!GONE.on) return false;
  const p = norm(path);
  if (GONE_KEEP.has(p)) return false;
  if (p === "/christmas-events" || p.startsWith("/christmas-events/")) return true;
  if (p === "/christmas-events-for-kids" || p.startsWith("/christmas-events-for-kids/")) return true;
  const s = p.split("/")[1] || "";
  if (TRAIN_WEEKEND.test(p) || GONE_SITEMAPS.has(p)) return true;
  if (EXTRA_PAGES.has(p) || s === "merry-christmas" || s === "merry-christmas-1") return true;
  if (MORE_SEGS.has(s) || (s.endsWith("-1") && MORE_SEGS.has(s.slice(0, -2)))) return true;
  if (EVE_PAGES.has(p) || EVE_SEGS.has(s) || (s.endsWith("-1") && EVE_SEGS.has(s.slice(0, -2)))) return true;
  return GONE_SEGS.has(s) || (s.endsWith("-1") && GONE_SEGS.has(s.slice(0, -2)));
}

const CSS = `*{box-sizing:border-box}body{margin:0;background:#fbf8f2;color:#2b2622;font:400 17px/1.6 "Nunito",system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:620px;margin:0 auto;padding:56px 22px 64px}a{color:#b8443a}
.g-logo{display:inline-block;margin:0 0 28px;font:800 15px/1 "Nunito",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#b8443a;text-decoration:none}
h1{margin:0 0 16px;font:600 clamp(28px,6vw,40px)/1.15 "Fraunces",Georgia,serif}
p{margin:0 0 16px}
form{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0 6px}
input[type=email]{flex:1 1 220px;min-height:48px;padding:0 14px;border:1px solid rgba(43,38,34,.25);border-radius:12px;font:600 16px "Nunito",sans-serif;background:#fff}
button{min-height:48px;padding:0 20px;border:0;border-radius:12px;background:#b8443a;color:#fff;font:800 16px "Nunito",sans-serif;cursor:pointer}
.g-ok{display:none;font-weight:700;color:#2f6b3a}.g-done form{display:none}.g-done .g-ok{display:block}
ul{margin:8px 0 0;padding:0 0 0 20px}li{margin:0 0 10px;font-weight:700}
.g-about{margin-top:28px;padding-top:20px;border-top:1px solid rgba(43,38,34,.12);color:#5f5650;font-size:15px}`;

const JS = `(function(){var f=document.getElementById("g-f");if(!f)return;f.addEventListener("submit",function(e){e.preventDefault();var m=f.email.value.trim();if(!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(m)){f.email.focus();return;}var d=new URLSearchParams({email:m,source:"christmas-events-410",tag:"christmas-events-return-2027",page:location.pathname});try{fetch(${JSON.stringify(GONE_HOOK)},{method:"POST",mode:"no-cors",body:d});}catch(x){}document.getElementById("g-box").className="g-done";try{if(window.gtag)window.gtag("event","christmas_return_signup",{});}catch(x){}});})();`;

export function goneHtml() {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Our Christmas events guide is resting for the winter | Rally Takes the Train</title><meta name="robots" content="noindex"><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet"><style>${CSS}</style></head><body><main>`
    + `<a class="g-logo" href="/">Rally Takes the Train</a>`
    + `<h1>We hope you had a wonderful Christmas!</h1>`
    + `<p>Thank you for spending the season with Rally and our family. Our Christmas events guide is resting for the winter and will be back in fall 2027.</p>`
    + `<div id="g-box"><p>Want to know when it returns? Leave your email and we'll let you know.</p>`
    + `<form id="g-f" novalidate><label for="g-e" style="position:absolute;left:-9999px">Email</label><input id="g-e" name="email" type="email" autocomplete="email" placeholder="you@example.com" required><button type="submit">Let me know</button></form>`
    + `<p class="g-ok">Thank you. We'll email you when it's back.</p></div>`
    + `<p style="margin-top:28px">Until then, come explore with us:</p>`
    + `<ul><li><a href="/">Explore Rally Takes the Train</a></li><li><a href="/the-book">Get the book Rally Takes The Train</a></li></ul>`
    + `<p class="g-about">Rally Takes the Train is a family-run platform for real train experiences: find train rides near you, visit real train museums and plan train experiences with your kids. It is inspired by the children's picture book Rally Takes The Train.</p>`
    + `</main><script>${JS}</script></body></html>`;
}
export function goneResponse(request) {
  const head = request && request.method === "HEAD";
  return new Response(head ? null : goneHtml(), { status: 410, headers: {
    "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=3600",
    "x-robots-tag": "noindex", "x-rtt-gone": "christmas-events" } });
}

// sitemap files: every <url> whose address is gone comes out
export function goneSitemap(xml) {
  if (!SEASON_GONE || !xml) return xml;
  if (xml.includes("</sitemapindex>")) return xml.replace(/[ \t]*<sitemap>\s*<loc>https?:\/\/(?:www\.)?rallytakesthetrain\.com([^<]*)<\/loc>[\s\S]*?<\/sitemap>\s*/g, (b, p) => GONE_SITEMAPS.has(p) ? "" : b);
  if (!xml.includes("</urlset>")) return xml;
  return xml.replace(/[ \t]*<url>\s*<loc>https?:\/\/(?:www\.)?rallytakesthetrain\.com([^<]*)<\/loc>[\s\S]*?<\/url>\s*/g, (b, p) => {
    const q = p.replace(/&amp;/g, "&"), n = q.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
    return isGone(q) || isArchive(n) || SITEMAP_DROP.has(n) ? "" : b;
  });
}

// category and tag pages: noindex for every search engine (links still followed)
export async function archiveNoindex(resp, path) {
  if (!SEASON_GONE || !isArchive(path) || resp.status !== 200 || !/text\/html/.test(resp.headers.get("content-type") || "")) return resp;
  const h = new Headers(resp.headers); h.set("x-robots-tag", "noindex, follow"); h.set("x-rtt-archive", "noindex"); h.delete("content-length");
  let t = await resp.text();
  t = t.replace(/<meta\s+name="(?:robots|googlebot)"[^>]*>/gi, "");
  t = t.replace(/<head([^>]*)>/i, (m) => m + '<meta name="robots" content="noindex, follow">');
  return new Response(t, { status: resp.status, headers: h });
}

const HREF = /^(?:https?:\/\/(?:www\.)?rallytakesthetrain\.com)?(\/[^"'\s]*)$/i;
function goneHref(h) { const m = HREF.exec(String(h || "").replace(/&amp;/g, "&")); return !!(m && isGone(m[1])); }

// links in kept pages: outside scripts and styles only, so page code is never touched
export function goneLinks(html) {
  if (!SEASON_GONE || !html) return html;   // Dec 30 2026: no quick skip, gone pages now span many sections (churches, services, train weekends)
  const parts = String(html).split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<template\b[\s\S]*?<\/template>)/i);
  for (let i = 0; i < parts.length; i += 2) parts[i] = goneLinksText(parts[i]);
  return parts.join("");
}
export function goneLinksText(s) {
  // the site menu already has Christmas Trains: the Christmas Events item comes out (desktop and mobile menus)
  s = s.replace(/<div class="[^"]*\bheader-(?:menu-)?nav-item\b[^"]*"[^>]*>\s*<a\b[^>]*?\bhref="([^"]*)"[^>]*>[\s\S]*?<\/a>\s*<\/div>/gi, (all, h) => goneHref(h) ? "" : all);
  return s.replace(/<a\b([^>]*?)\bhref\s*=\s*"([^"]*)"([^>]*)>([\s\S]*?)<\/a>/gi, (all, a, h, b, inner) => {
    if (!goneHref(h)) return all;
    const attrs = a + " " + b;
    // a card that is all link: the card goes
    if (/class="[^"]*(?:card|tile|rtt-xl__card|rtt-ride-near)/.test(attrs)) return "";
    if (TRAIN_WEEKEND.test(String(h).replace(/^https?:\/\/(?:www\.)?rallytakesthetrain\.com/i, "").split(/[?#]/)[0].replace(/\/$/, ""))) return "";   // a this-weekend train link goes whole
    return inner;   // anything else: the words stay, the link goes
  });
}
