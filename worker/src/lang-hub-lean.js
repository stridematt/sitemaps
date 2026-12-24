/* Dec 23 2026 (Matt: "make the page faster and make sure there is no shared code on it so it loads the ads faster"):
   the Merry Christmas languages hub (and, the same evening, the language pages) is served without the site-wide code. Measured before: 1 MB of HTML, about 700 KB of
   it site-wide scripts and styles, plus about 4 MB of Squarespace scripts (commerce, accounts, dates) and the 412 KB
   rtt-site-v1.js. Mediavine's tag sat 119 KB down the head, after the outside stylesheets, and a browser does not run a
   script until the stylesheets above it have arrived, so ads waited for all of that.

   1. Outside the page's own content (<main>) only what is on KEEP stays. It is a keep list, not a drop list, so a new
      site-wide block never lands on this page by itself. Structured data always stays.
   2. The ad code (owner preview, privacy choices, pass check, Mediavine's tag, in that order) runs first in <head>,
      above every stylesheet, with early connections to Mediavine and Google's ad servers, and Mediavine's tag is high
      priority: Chrome holds ordinary async scripts until the whole page is parsed (2.2 s on a slow phone).
   3. No Squarespace scripts, so three things they did are done here: the phone menu button, the account link, and the cookie choice, asked
      with the site's own banner (#rtt-cc). Visitors in Europe are asked by Mediavine's consent tool, as before; the own
      banner is the fallback if that never loads.

   Kept: header, menu and search, footer, Google Analytics, privacy choices, the pass check, Mediavine.
   Dec 24 2026 (Matt: "yes i want that pop up on all"): the Christmas Eve Express pop-up (passpop.js) is back, here and on
   the Christmas Eve pages.
   Not on this page any more: the other pop-ups (email, gift, Christmas Live, boarding pass), the bell, the planner pill,
   the phone invite bar, the Meta, TikTok and Tag Manager tags, Squarespace's own visit count and cart script.
   Off switch: LEAN_ON = false. If a piece it needs is missing (the page or the header was rebuilt), the page is served
   as it was. test/langhublean.test.mjs */
export const LEAN_ON = true;
export const LEAN_PATH = "/merry-christmas-in-different-languages";
// Dec 23 2026 (Matt: "give each of the language pages the speed and ads upgrade"): and every /merry-christmas/<language>
const LEAN_PAGE = /^\/merry-christmas\/[a-z0-9-]+$/;
const OWN = (p) => (p === LEAN_PATH ? 'id="mc-grid"' : LEAN_PAGE.test(p) ? 'id="rtt-post-merry-christmas-' : "");

// moved to the top of <head>, in this order
export const FIRST = [
  "[?&]rtt_ads=(off|on)",                    // owner preview: ads off in this browser
  "KP=['/coloring-pages'",                   // sets rttNoAds (kids pages), read by the blocks below
  "var K='rtt-consent-v1',O='rtt-optout-v1'", // privacy choices
  "st.id='rtt-eu-one'",                      // Europe: one consent prompt
  "var MARK='RTT Ad-Free Season Pass member page'", // pass holders get no ads
  "https://scripts.mediavine.com/tags/",     // Mediavine
];
const MUST = [0, 2, 4, 5];
// kept where they are (text near the start of a block, or its id)
export const KEEP = [
  // styles
  "@font-face", ":root { --rh-ink", ":root{--rh-ink", "/* Header nav: keep the Buy The Book", ".rtl-ms em{", "#rtt-cy,.rh-bar--bf",
  'id="rh-gifts-nav"', 'id="rtt-min12"', 'id="rtt-cc-slim"', 'id="rtt-mv-css"', 'id="rtt-lh-mv"', 'id="rtt-lgp-mv"', 'id="rtt-lx-css"', 'id="rtt-xh-css"', 'id="rtt-ss-css0"', 'id="rtt-hn-css"',
  'id="rtt-mm2-css"', 'id="rtt-no-ad-tips"', "/* Safety net for pass holders", "--grid-gutter", "transform-vars", ".rtt-ft {", ".rtt-ft{",
  // scripts
  "reserveSpaceForHeader.js", "var SK='rtt-nav-v2'", "localStorage.setItem('rtt_notrack'", "gtag('config', 'G-XZGK9M350Q'", "if(w.__rtlMm",
  'getElementById("gdprVerifier")', "document.querySelector('.rtt-ft')", 'id="rtt-free-link"', 'id="rtt-ft-bf"', 'id="rtt-mv-af"', 'id="rtt-mv-js"',
  'id="rtt-lh-js"', 'id="rtt-passpop"', 'id="rtt-passpop-css"', 'id="rtt-mm2"', 'id="rtt-ss0"', 'id="rtt-hn"', 'type="speculationrules"',
];
const KEEP_SRC = /googletagmanager\.com\/gtag\/js|\/cdn-cgi\//;
const KEEP_CSS = /versioned-site-css|versioned-assets\/[^"']*static\.css|\/custom-css\//;
const DROP_IN_MAIN = ["getElementById('rtt-look-inside')", "document.querySelector('.rtt-s1')"];

const HINTS = '<link rel="preconnect" href="https://scripts.mediavine.com"><link rel="preconnect" href="https://securepubads.g.doubleclick.net" crossorigin>';
// the privacy code asks Squarespace's settings whether a cookie banner is on; the choice is asked by LATE below
const STATIC = '<script id="rtt-lean-ctx">window.Static={SQUARESPACE_CONTEXT:{website:{cookieSettings:{isCookieBannerEnabled:true}}}};window.rttKidsMode={on:function(){return false},whenGrown:function(f){f()}};</script>';
// the cookie choice sits in the header as one row (as Squarespace's did), with its room kept from the first paint
const ASK = '<style id="rtt-lean-css">html.rtt-ask #header{padding-top:52px!important}html.rtt-ask body #header>#rtt-cc{position:absolute!important;left:0!important;right:0!important;top:0!important;bottom:auto!important;transform:none!important;width:100%!important;max-width:none!important;height:52px;margin:0!important;border:0!important;border-bottom:3px solid #f2b705!important;border-radius:0!important;box-shadow:none!important;justify-content:center;background:#1f2a44!important;color:#fff!important;z-index:5;pointer-events:auto!important}html.rtt-ask #header>#rtt-cc p{color:#fff!important}html.rtt-ask #header>#rtt-cc button{background:#fff!important;color:#1f2a44!important;border-color:#fff!important}'
  + '.header-burger-btn .top-bun,.header-burger-btn .patty,.header-burger-btn .bottom-bun{height:1px}</style>'
  + '<script id="rtt-lean-ask">(function(w,d){var P=w.rttPrivacy;if(!P||!P.state||P.state().eu||w.rttNoAds||/(?:^|; )ss_(?:performance|marketing)CookiesAllowed=/.test(d.cookie))return;d.documentElement.classList.add("rtt-ask")})(window,document);</script>';
export const LEAN_LATE = `<script id="rtt-lean-js">(function(w,d){
var B=d.body,H=d.getElementById("header"),btn=[].slice.call(d.querySelectorAll(".header-burger-btn")),menu=d.querySelector(".header-menu");
function set(o){B.classList.toggle("header--menu-open",o);if(H)H.classList.toggle("header--menu-open",o);btn.forEach(function(b){b.classList.toggle("burger--active",o);b.setAttribute("aria-expanded",o?"true":"false");b.setAttribute("aria-label",o?"Close the menu":"Open the menu")});if(menu&&H)menu.style.paddingTop=H.offsetHeight+"px";
d.documentElement.style.overflow=o?"hidden":"";if(!o)return;var a=menu&&menu.querySelector('[data-folder="root"] a[href]');if(a)setTimeout(function(){a.focus({preventScroll:true})},60)}
btn.forEach(function(b){b.addEventListener("click",function(e){e.preventDefault();set(!B.classList.contains("header--menu-open"))})});
d.addEventListener("keydown",function(e){if(e.key==="Escape"&&B.classList.contains("header--menu-open")){set(false);if(btn[0])btn[0].focus()}});
if(menu)menu.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("a[href]"))set(false)});
[].forEach.call(d.querySelectorAll(".user-accounts-link a"),function(a){a.href="/account"});
w.addEventListener("resize",function(){if(w.innerWidth>799&&B.classList.contains("header--menu-open"))set(false)});
var P=w.rttPrivacy,R=d.documentElement;if(!P||!P.state||/(?:^|; )ss_(?:performance|marketing)CookiesAllowed=/.test(d.cookie)||w.rttNoAds)return;
if(R.classList.contains("rtt-ask")){var put=function(){P.open();var c=d.getElementById("rtt-cc");if(!c||!H){R.classList.remove("rtt-ask");return}H.insertBefore(c,H.firstChild);
c.addEventListener("click",function(e){if(e.target.closest("[data-a]"))R.classList.remove("rtt-ask")})};if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",put);else put()}
else setTimeout(function(){if(typeof w.__tcfapi!=="function")P.open()},8000);
})(window,document);</script>`;

const BLOCK = /<(script|style)\b([^>]*)>([\s\S]*?)<\/\1>/g;
const nearTop = (attrs, body) => attrs + " " + body.slice(0, 900);

/* Dec 24 2026 (Matt: "let's make sure these pages are loading fast so that we can serve ads. can you make sure none are using
   shared code"): the whole Christmas Eve section, about 21,400 pages, gets the same treatment (eve = true, from siteDiet).
   Their own scripts and styles are all inside <main>. EVE_KEEP adds what the section needs outside it; pages that are not in
   English keep the footer's translator too (EVE_LANG). docs/mediavine.md */
export const EVE_KEEP = ['id="rtt-eve-mv"', 'id="rtt-eve-flag"', 'id="rtt-rout"', 'id="rtt-rout-css"'];
const EVE_LANG = ['id="rtt-ft-i18n"'];
const EVE_OWN = /class="(?:[^"]*\s)?(?:cev2|cev|cevf|cp|blog-list)[\s"]|id="rtt-christmas-eve-services"/;
// the page-turning book reader on church pages (45 KB of markup, styles and script in every page): its cover instead
const READER = /<!--RTT_HOME_BOOK-->[\s\S]*?<!--\/RTT_HOME_BOOK-->/g;
const COVER = '<img src="/img/book/image/upload/c_limit,f_auto,q_auto,w_400/rally-takes-the-train.png" width="400" height="400" loading="lazy" decoding="async" alt="Rally Takes the Train" style="display:block;width:100%;max-width:300px;height:auto;margin:0 auto;border-radius:14px;box-shadow:0 10px 26px rgba(43,38,34,.22)">';
export function langHubLean(html, path, eve = false) {
  const s = String(html || "");
  const own = eve ? "eve" : OWN(path || "");
  if (!LEAN_ON || !own || s.includes('id="rtt-lean-js"')) return s;
  try {
    const he = s.indexOf("</head>"), ms = s.indexOf('<main id="page"'), me = s.indexOf("</main>", ms), end = s.lastIndexOf("</body>");
    if (he < 0 || ms < he || me < 0 || end < me || !(eve ? EVE_OWN.test(s.slice(ms, me)) : s.slice(ms, me).includes(own))) return s;
    const foreign = eve && (/\bclass="[^"]*\b(?:cev2|cev|cp)\b[^"]*"[^>]*\blang="(?!en)/.test(s.slice(ms, me)) || /\bdata-ke-lang="(?!en)/.test(s.slice(ms, me)));
    const keep = eve ? KEEP.concat(EVE_KEEP, foreign ? EVE_LANG : []) : KEEP;
    const first = FIRST.map(() => "");
    const clean = (part) => part
      .replace(BLOCK, (m, tag, attrs, body) => {
        if (/ld\+json/i.test(attrs)) return m;
        if (/\bsrc=/i.test(attrs)) return KEEP_SRC.test(attrs) ? m : "";
        const i = tag === "script" ? FIRST.findIndex((sig) => body.includes(sig)) : -1;
        if (i > -1) { if (!first[i]) first[i] = m; return ""; }
        const t = nearTop(attrs, body);
        return keep.some((sig) => t.includes(sig) || (tag === "script" && !sig.startsWith("id=") && body.includes(sig))) ? m : "";
      })
      .replace(/<link\b[^>]*rel=["']?stylesheet[^>]*>/gi, (m) => (KEEP_CSS.test(m) ? m : ""))
      .replace(/<template\b[^>]*>[\s\S]*?<\/template>/g, "")
      .replace(/<noscript><iframe src="https:\/\/www\.googletagmanager[\s\S]*?<\/noscript>/g, "")
      .replace(/<!--(?!\[if)[\s\S]*?-->/g, "");
    // what follows the site footer is pop-up markup and their code: only blocks on KEEP stay
    const fo = s.indexOf('id="footer-sections"', me), wrap = fo > 0 ? s.slice(fo, end).match(/<\/section>\s*<\/footer>\s*<\/div>/) : null;
    if (!wrap) { console.log("lang hub lean: footer not found, page left as it was"); return s; }
    const te = fo + wrap.index + wrap[0].length;
    let head = clean(s.slice(0, he));
    const before = clean(s.slice(he, ms)), after = clean(s.slice(me, te)) + (clean(s.slice(te, end)).match(BLOCK) || []).join("\n");
    const main = eve
      ? s.slice(ms, me).replace(READER, COVER)   // any other copy of the reader keeps its script
      : s.slice(ms, me).replace(BLOCK, (m, tag, attrs, body) => (DROP_IN_MAIN.some((sig) => body.includes(sig)) ? "" : m));
    if (MUST.some((i) => !first[i])) { console.log("lang hub lean: ad code not found, page left as it was"); return s; }
    // Chrome holds an ordinary async script until the whole page is parsed; a high priority one runs as soon as it arrives
    first[5] = first[5].replace("s.async=true;", "s.async=true;s.fetchPriority='high';");
    const at = head.search(/<meta\s+charset[^>]*>|<title\b/i), ch = head.match(/<meta\s+charset[^>]*>/i);
    const cut = ch ? ch.index + ch[0].length : at > -1 ? at : head.search(/<head\b[^>]*>/i) + head.match(/<head\b[^>]*>/i)[0].length;
    head = head.slice(0, cut) + HINTS + STATIC + first.join("") + ASK + head.slice(cut);
    return head + before + main + after + LEAN_LATE + s.slice(end);
  } catch (e) { console.log("lang hub lean", e && e.message); return s; }
}

/* Dec 23 2026 (Matt, with screenshots: "remove all of these sections from all of the language pages"): on every
   /merry-christmas/<language>, the "Find a Christmas event near you" panel (#mc-events: country guides, Next stop: real
   trains, its snow script and styles), "Say it with Rally on Christmas Eve", the book card and the Black Friday row.
   They are still in the Squarespace posts; to bring one back, delete its line. The hub keeps its own,
   except the Black Friday row. */
const BF_ROW = /<!--rtt-bf-row-->[\s\S]*?<!--\/rtt-bf-row-->/;   // season over: off the hub too (Matt, Dec 23 2026)
const TRIM = [
  /<style id="mcx-css">[\s\S]*?<\/style>/,
  /(?:<!--mcx-->)?<section class="mcx" id="mc-events"[\s\S]*?<!--\/mcx-->/,
  /<section class="mc-stop"[\s\S]*?<\/section>/,
  /<div class="rtt-post__cta">(?:(?!<div\b)[\s\S])*?<\/div>/,
  BF_ROW,
  /<h2 id="mc-more">[^<]*<\/h2>\s*<ul class="hx-more">\s*<\/ul>/,   // French: a "Celebrate with kids" heading with an empty list
];
export function langPageTrim(html, path) {
  const s = String(html || "");
  if (path === LEAN_PATH) return s.replace(BF_ROW, "");
  if (!LEAN_PAGE.test(path || "")) return s;
  const a = s.indexOf('id="rtt-post-merry-christmas-'), z = s.indexOf("</main>", a), m = s.lastIndexOf("<main", a);
  if (a < 0 || z < 0 || m < 0) return s;
  return s.slice(0, m) + TRIM.reduce((x, re) => x.replace(re, ""), s.slice(m, z)) + s.slice(z);
}
