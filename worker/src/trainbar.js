/* The train header (Dec 29 2026, Matt: "i dont necessarily think we need the logo in the header and the menu looks sloppy. I
   would like the header to feel modern and match how amazing the hero section is. I only want Train Museums, Train
   Experiences, The Book there, everything else is in the footer").

   One row of our own inside Squarespace's <header>, on every English page; Squarespace's two rows (computer and phone) stay in
   the page, hidden, so nothing that looks for them breaks. No menu button: the three links are always in view.
   - Home page: a frosted pill floats on the painting, which now runs to the top of the screen. No logo. The search joins the
     pill once the hero's own search has scrolled away (html.rhx-top, homehero.js).
   - Every other page: a slim cream bar. Rally in the train window (cut from Leslie's cover painting) is the way home, then the
     three links, then the search.
   Called by hnInject (headnav.js), after trainNav. For Christmas 2027 set TRAIN_BAR to false with TRAIN_NAV: the header from
   before is back. Test: test/trainbar.test.mjs. */
export const TRAIN_BAR = true;
const RALLY = "data:image/webp;base64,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";
const GLASS = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>';
// link, its name, the word that steps aside on a narrow phone, the rest
const LINKS = [["/train-museums", "Train Museums", "Train ", "Museums"], ["/train-museums?show=rides#find", "Train Experiences", "Train ", "Experiences"], ["/the-book", "The Book", "", "The Book"]];
const H = "html.rtt-tb.rtt-tb.rtt-tb";
const CSS = `<style id="rtt-tb-css">
${H} #header .header-display-desktop,${H} #header .header-display-mobile,${H} #header .header-menu{display:none!important}
${H} #header .header-announcement-bar-wrapper,${H} #header .header-inner{padding:0!important;min-height:0!important}
${H} #header .header-inner{display:block!important;width:100%!important;max-width:none!important}
${H} #header :is(.header-border,.header-dropshadow){display:none!important}
.tb,.tb *{box-sizing:border-box}
.tb{--ink:#2b2622;position:relative;z-index:2;display:flex;align-items:center;gap:clamp(18px,1.6vw,44px);width:100%;max-width:2360px;height:clamp(72px,3.4vw,100px);margin:0 auto;padding:0 clamp(20px,3.4vw,120px);color:var(--ink);font:800 clamp(17px,1.02vw,26px)/1.1 "Nunito",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
.tb__h{flex:none;display:block;width:clamp(48px,2.3vw,68px);height:clamp(48px,2.3vw,68px);border-radius:50%;overflow:hidden;border:3px solid #fff;box-shadow:0 0 0 1px rgba(43,38,34,.14),0 6px 16px -6px rgba(43,38,34,.5);transition:transform .2s}
.tb__h:hover{transform:scale(1.06) rotate(-3deg)}
.tb__h img{display:block;width:100%;height:100%;object-fit:cover}
.tb__l{display:flex;align-items:center;gap:clamp(4px,.4vw,12px);min-width:0}
.tb__l a{position:relative;display:inline-flex;align-items:center;min-height:clamp(46px,2.2vw,64px);padding:0 clamp(14px,1vw,28px);border-radius:999px;color:var(--ink)!important;text-decoration:none!important;white-space:nowrap;letter-spacing:-.005em;transition:background .18s,color .18s}
.tb__l a span{white-space:pre}
.tb__l a:hover{background:rgba(238,123,108,.2)}
.tb__l a.is-on{background:var(--ink);color:#fffdf7!important}
.tb__s{flex:none;display:inline-flex;align-items:center;gap:10px;min-height:clamp(48px,2.3vw,68px);margin:0 0 0 auto;padding:0 clamp(20px,1.3vw,36px) 0 clamp(16px,1.1vw,30px);border:0;border-radius:999px;background:#ee7b6c;color:var(--ink);font:inherit;cursor:pointer;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent;transition:background .18s}
.tb__s:hover{background:#e0665b}
.tb__s svg{flex:none;width:clamp(22px,1.2vw,32px);height:clamp(22px,1.2vw,32px)}
html:not(.rtt-ss-on) .tb__s{display:none}
.tb a:focus-visible,.tb__s:focus-visible{outline:3px solid #b8443a;outline-offset:3px}
${H}:not(.rtt-tb-home) header#header,${H}:not(.rtt-tb-home) #header .header-announcement-bar-wrapper{background:rgba(255,253,247,.94)!important}
${H}:not(.rtt-tb-home) header#header{-webkit-backdrop-filter:blur(16px) saturate(1.4);backdrop-filter:blur(16px) saturate(1.4);box-shadow:0 1px 0 rgba(43,38,34,.1)}
${H} #header .header-background{display:none!important}
/* home: the painting starts at the top of the screen and the pill floats on it */
${H}.rtt-tb-home .page-section:has(.rhx){padding-top:0!important}
${H}.rtt-tb-home header#header,${H}.rtt-tb-home #header .header-announcement-bar-wrapper{background:transparent!important;box-shadow:none!important;pointer-events:none}
${H}.rtt-tb-home #header :is(.tb,.rh-bar,.header-skip-link,#rtt-cc){pointer-events:auto}
${H}.rtt-tb-home .tb{width:max-content;max-width:calc(100% - 24px);height:auto;gap:6px;margin:clamp(16px,1vw,30px) auto 0;padding:clamp(7px,.4vw,11px);border-radius:999px;background:rgba(255,253,247,.86);-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5);border:1.5px solid rgba(255,255,255,.95);box-shadow:0 0 0 1px rgba(43,38,34,.07),0 20px 44px -20px rgba(43,38,34,.55)}
.rtt-tb-home .tb__h{display:none}
.rtt-tb-home .tb__s{margin-left:4px}
.rtt-tb-home.rhx-top .tb__s{display:none}
${H} .rhx{min-height:clamp(620px,100svh,1700px)}
${H} .rhx__in{padding-top:clamp(104px,6vw,170px)}
@media (min-width:861px) and (max-height:760px){${H} .rhx__in{padding-top:92px;padding-bottom:24px}}
@media (max-width:860px){${H} .rhx{min-height:0}${H} .rhx__art{height:clamp(280px,39svh,400px)}${H} .rhx__in{padding-top:4px}}
@media (max-width:799px){
.tb{height:64px;gap:4px;padding:0 10px;font-size:15px}
.tb__h{width:44px;height:44px;border-width:2px}
.tb__l{flex:1;justify-content:space-around;gap:0}
.tb__l a{min-height:44px;padding:0 7px}.tb__l a.is-on{padding:0 11px}
.tb__s{width:46px;min-height:46px;padding:0;margin:0;justify-content:center}.tb__s b{display:none}
html:not(.rtt-tb-home) .tb__w,html:not(.rhx-top) .tb__w{display:none}
${H}.rtt-tb-home .tb{width:calc(100% - 24px);margin-top:12px;padding:5px;gap:2px}
.rtt-tb-home.rhx-top .tb__l a{padding:0 6px}}
@media (min-width:430px) and (max-width:799px){.tb{font-size:16.5px}}
@media (max-width:379px){.tb{font-size:14.5px;padding:0 6px}.tb__l a{padding:0 5px}.tb__l a.is-on{padding:0 9px}.tb__w{display:none}}
@media (max-width:349px){.tb{font-size:13px}.tb__h{width:36px;height:36px}.tb__l a{padding:0 3px}.tb__l a.is-on{padding:0 7px}.tb__s{width:44px}}
@media (prefers-reduced-motion:reduce){.tb *{transition:none!important}}
@media print{.tb{display:none!important}}
</style>`;
// the rides view of the museum page is Train Experiences; the clicks keep the header's own GA4 event
const JS = `<script data-cfasync="false" id="rtt-tb-js">(function(d){var l=d.querySelectorAll(".tb__l a");if(!l.length)return;function on(a,x){a.classList.toggle("is-on",x);if(x)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")}
if(/^\\/train-museums\\/?$/.test(location.pathname)&&/[?&]show=rides\\b/.test(location.search)){on(l[0],false);on(l[1],true)}
d.querySelector(".tb").addEventListener("click",function(e){var a=e.target.closest("a");if(a)try{window.gtag&&window.gtag("event","nav_main_click",{link:a.getAttribute("aria-label")||a.textContent.trim()})}catch(x){}})})(document);</script>`;

export function trainBar(html, path, on = TRAIN_BAR) {
  if (!on || !html || html.includes('id="rtt-tb-css"') || /<html[^>]*\blang="(?!en)[a-z]/i.test(html.slice(0, 3000))) return html;
  const p = (path || "/").replace(/\/+$/, "") || "/", home = p === "/" || p === "/home";
  const at = html.indexOf('<div class="header-display-desktop"'), hs = html.search(/<header\b[^>]*\bid="header"/), k = html.indexOf("</head>");
  if (hs < 0 || at < hs || k < 0 || k > hs) return html;
  // a page inside a section lights its link: the museum guides are Train Museums
  const cur = (h) => (h === p ? ' class="is-on" aria-current="page"' : h === "/train-museums" && /^\/museums(\/|$)/.test(p) ? ' class="is-on"' : "");
  const bar = '<div class="tb">' + (home ? "" : `<a class="tb__h" href="/" aria-label="Rally Takes the Train, home"><img src="${RALLY}" width="56" height="56" alt=""></a>`)
    + '<nav class="tb__l" aria-label="Main">' + LINKS.map(([h, n, w, r]) => `<a href="${h}" aria-label="${n}"${cur(h)}>${w ? `<span class="tb__w">${w}</span>` : ""}${r}</a>`).join("") + "</nav>"
    + `<button type="button" class="tb__s" aria-haspopup="dialog" aria-label="Search trains, museums and cities" data-rtt-ss-open data-rtt-ss-how="header_bar" data-rtt-ss-q="">${GLASS}<b>Search</b></button></div>`;
  const out = html.slice(0, k) + CSS + html.slice(k, at) + bar + JS + html.slice(at);
  const cls = "rtt-tb" + (home ? " rtt-tb-home" : "");
  return out.replace(/<html\b([^>]*)>/i, (m, a) => { const c = /\sclass="([^"]*)"/i.exec(a); return c ? m.replace(c[0], ` class="${(c[1] + " " + cls).trim()}"`) : `<html${a} class="${cls}">`; });
}
