/* Header and navigation (Dec 6 2026, Matt: "improve the organization of the header navigation and move login to
   footer and cart to footer. make the platform very easy to navigate on mobile and desktop. draw more attention to
   search and make it the most central part of navigation").

   Squarespace draws the header. This layer, added to every page by siteDiet (hnInject), reorganises it with CSS and a
   few DOM moves, so nothing in Squarespace has to change:
   - desktop: row 1 is the logo, a wide search bar in the centre and the Christmas Live button; row 2 is a slim nav with
     the four main sections and a More menu (Train Museums, Free Lesson Plans, Our Story, Blog). Both rows stay;
   - phone: one 62px bar, always: the logo, a "Search" pill and the menu button. The trains bar above it is one line
     ("Find a ride"). The logo image carries empty space above and below the lettering, so it is cropped with
     object-fit to keep the bar tight;
   - the phone menu lists the four main sections first, then the rest under "More" (menu.js still pins Christmas
     Live to the bottom);
   - Login and the cart leave the header and both menus. They join the footer's small links row (Returns, Privacy,
     Terms), the cart with its count when it has something in it; pages without that row get a slim row of their own.
   The search layout applies when the header search is on the page (html.rtt-ss-on, set by the search loader in
   sitesearch.js). Pages without it (other languages; the events hub until Dec 9) keep the nav in row 1, with the same More menu,
   footer row and hidden Login and cart.
   Dec 9 2026 (Matt: "add Remove Ads to the main center header in nav and link to /ad-free"): a "Remove Ads" link to
   the ad-free pass page, added here (not in Squarespace's navigation): on a computer it is the last item of the centre
   row, before More, from 1200px wide (the row is 1,032px with it); on narrower computers, and on pages without the search layout, it is the first
   item in the More menu, where there is room (one link, moved between the two as the window changes, so the More
   menu's keyboard order never meets a hidden link). In the phone menu it follows the four main sections. Pass holders
   (html.rtt-adfree) never see it. Clicks: nav_remove_ads_click (where: row, more, menu).
   Squarespace sizes the page's top padding from the header's height when the page loads, and the styles here are in
   place before that, so content never sits under the taller header.

   Steady header (Dec 9 2026, Matt: "the header shifts on mobile and desktop on scroll, mobile optimize it so it
   doesnt move around and is perfect"). Until then the header had three shapes on every page and switched between them
   as the reader scrolled: the trains bar collapsed after 60px, the logo and the header's padding shrank with it, and
   the nav row (computer) or the logo and search rows (phone) tucked away going down and came back going up, so the
   header grew and shrank by 50 to 90px on every change of direction. Now nothing in the header reacts to scrolling:
   - the rows are one size at every scroll position (computer: logo, search and Christmas Live over the nav row, 111px;
     phone: the 62px bar), with the same logo size and padding at the top of the page and further down;
   - the trains bar is no longer collapsed. It leaves the way the top of any page leaves: the header moves up by
     exactly the distance scrolled until the bar is out of view (--rtt-hn-off, from 0 to the bar's height, as a
     negative top margin), then stays. Scrolling back to the top brings it back the same way. On a phone it slides
     under the Christmas Live strip. The header's "top" is left to the rules that already own it (below the strip on
     phones; below a Google anchor ad at the top of the window, with its 0.2s slide);
   - the phone menu starts right under the header wherever the header is. Squarespace pads the menu by the header's
     height only, which left the first link ("Christmas Train Rides") 32px under the header on phones, where the
     header sits below the Christmas Live strip.
   Found while testing every width (same day): from 800 to 919px wide (an iPad held upright) the header showed only
   "Christmas Gifts For Kids" and More. A rule in Squarespace's code injection from before this layer hides every
   header link whose address contains "christmas" at those widths, to fit the old one-row menu; with the search layout
   that removed Christmas Train Rides, Christmas Events, Rally's Christmas Countdown and the Christmas Live button.
   They are shown again there (the row is 695px with a 14px gap and fits from 800px).
   Dec 19 2026: on a touch screen 800 to 1099px wide (an iPad held upright or on its side, a big phone on its side)
   Squarespace also showed its phone header and a menu button, on top of this one: two logos, two search buttons, the
   menu links running under the logo. Every earlier check at these widths was on a computer, where Squarespace hides
   them. From 800px the phone header and that menu button are hidden; "More" opens by a tap.
   The More button takes its colour from a link that is not the current page, so it is no longer red on the page of
   the first link (Christmas Train Rides).
   STEADY_CSS and STEADY_JS hold this and are shared with hnSteady, which gives the same behaviour to a page that does
   not get the rest of this layer (/ad-free). The cart, checkout and account pages are not served through the Worker.
   The phone bar's "Find a ride" shortening never ran before this change: "\s" inside this template literal reached
   the page as "s". */
import { PLAN_ON } from "./plan.js";
/* Dec 9 2026 (Leadville museum QA, CLS 0.025 on every page with the "Find a ride in your state" bar): the shortening
   ran at load and 1.5s later, after the bar was already drawn with the long words, so the link moved 8px. It now also
   runs from a MutationObserver on the header, which fires before the bar is painted. */

/* Dec 9 2026 (Matt: "fix it", the coloring pages bar on a phone read "Free Rally coloring pages for train-loving kids.
   Get t" and the link was cut off). On a phone the announcement bar (.rh-bar, built by the Squarespace header script,
   which picks one message per page and never changes it) wraps to two lines at most instead of clipping, and the link's
   words stay together, so the link always shows in full. The bar is 46px either way (min-height 34px plus 12px of padding: one line or two), so the header
   is always 108px on a phone and the weekend pages, which keep at least 108px for it, do not move when Squarespace
   measures it. (Dec 9: a min-height of 46px made it 58px and moved every weekend page 12px.)
   The bar's height is set before Squarespace measures the header, and the steady header measures the bar, so nothing
   moves on scroll. */

/* Dec 9 2026 (Matt: "make the christmas live button and get notification buttons bigger ... more prominent so users can see them").
   The Christmas Live pill is drawn by the Squarespace header code (rtl-hb-css: 33px tall, 13px letters). Here it is 46px with 16px letters,
   close to the 50px search box beside it. The bell button reads its height and letter size from this pill (src/bell/bell.js).
   The two together are about 400px wide ("Get notifications" 204px, a 12px gap, the pill 180px), so on a laptop the search
   box gives way (the clamp in the header grid: 640px from about 1,590px of window, 504px at 1,440, 400px at its narrowest)
   and the bell keeps its words from about 1,330px of window up. Narrower than that it is the round bell. */

/* Dec 14 2026 (Matt: "move my christmas plan to the header menu and not load it on the page unless they click on it. Have
   the text be start my christmas plan"): "Start my Christmas plan" (English pages; "My Christmas plan" once it holds an
   event). Computer: a red outline pill in row 1 before the bell and Christmas Live. Phone menu: after the main sections,
   before Remove Ads. A click calls window.RTTPlanStart (src/plan.js), which loads the planner and opens it; on a page
   without the planner (train pages) the link goes to /christmas-events-for-kids#christmas-plan, which starts it there. */
// Dec 10 2026 (Matt): "Christmas Experiences" (/experiences, src/experiences.js) next to Christmas Events in the header
// and below it in the phone menu. It is not in Squarespace's navigation, so the script adds it, copying the Christmas
// Events item so it looks the same. From 920 to 1199px it reads "Experiences"; from 800 to 919px (where the row is
// full) it moves into More.
// Dec 24 2026 (Matt: "the header still has christmas experiences, it should be harry potter christmas instead and link to
// the harry potter article"): the slot now reads "Harry Potter Christmas" and goes to the article; "Harry Potter" from 920
// to 1199px. The /experiences page stays published; it is only off the header. The name XP is kept.
/* Dec 14 2026 (Matt: "switch my christmas guide to Christmas Eve Countdown and link to /christmas-eve-tracker", then "in
   header swap Rally's Christmas Countdown with Decorating? and link to /gift-guides/best-christmas-decorations", then "i
   dont like the star how about a countdown timer to christmas eve instead calculated against the users local time zone
   or pst"): the red pill before Christmas Live is the Christmas Eve Countdown (cd() below), the tracker's slot in the
   row becomes "Decorating?" (DECOR), and "My Christmas plan" (pn()) moves into the More menu on a computer and stays in
   the phone menu. The plan code itself is unchanged. The tracker page stays published; it is only off the row. */
/* Dec 16 2026 (Matt: "move /christmas-eve-tracker where remove ads is in the header and make it Christmas Countdown -
   Watch Live. Change Christmas Countdown button to Get Christmas Lifetime Pass and link to ads free", then "change
   christmas train to Christmas Trains - Almost Sold Out"): the two swap places. The centre row's last link (and the
   phone menu's) is the tracker, "Christmas Countdown - Watch Live" (tw() below; it keeps the live timer in the phone
   menu and for screen readers); the red pill before Christmas Live is "Get Christmas Lifetime Pass" to /ad-free (ps()
   below, never shown to a pass holder); and the first link reads "Christmas Trains - Almost Sold Out". The labels are
   Matt's own words, dashes included. */
const TRACKER = "/christmas-eve-tracker";
const WATCH = "Christmas Countdown - Watch Live";
/* Dec 24 2026 (Matt, with a screenshot of the pill: "switch the button that says christmas event lifetime pass to Hogwarts Express
   History and link to" the article): same pill and phone menu item, new words and link, shown to pass holders too. The names PASS, ps() and
   data-pass-nav are kept. The old one: { href: "/ad-free", label: "Get Christmas Event Lifetime Pass" }, GA4 nav_pass_click. */
const PASS = { href: "/blog/how-to-watch-harry-potter", label: "Hogwarts Express History" };
const TRAINS = { href: "/christmas-train-rides", was: "Christmas Train Rides", label: "Christmas Trains - Almost Sold Out", html: 'Christmas Trains<span class="rtt-hn-ts"> - Almost Sold Out</span>' };
/* Dec 17 2026 (Matt: "replace christmas Decorating? With Christmas Grief in Hero and link to
   https://www.rallytakesthetrain.com/christmas-grief"): the same row slot (and phone menu item) now reads "Christmas Grief"
   and goes to the Christmas grief hub. The name DECOR is kept so the slot's code and docs stay easy to follow. */
const DECOR = { href: "/christmas-grief", label: "Christmas Grief" };
const XP = { href: "/blog/how-to-watch-harry-potter", label: "Harry Potter Christmas" };
const PRIMARY = ["/christmas-train-rides", "/christmas-events-for-kids", XP.href, DECOR.href, "/best-christmas-gifts-for-kids"];
/* Dec 29 2026 (Matt: Christmas is over, the site goes back to trains): the train header, on English pages. The row (and
   the top of the phone menu) is TR_MAIN; everything else is under More (TR_MORE), then the plan. trainNav() writes the
   items into Squarespace's own header markup before the page is sent, so nothing has to change in Squarespace and the
   first frame is right; the script sorts them the way it always has. The items for More are hidden until the script has
   moved them there. Pages in other languages, which are Christmas pages, keep the Christmas header.
   Dogs on Trains is in the footer only (Matt).
   For Christmas 2027 set TRAIN_NAV to false: the Christmas header comes back as it was. */
import { trainBar } from "./trainbar.js";
import { siteGraph } from "./sitegraph.js";
export const TRAIN_NAV = true;
/* Dec 29 2026 (Matt: "remove christmas live and hogwarts express history buttons"): on the train header, no Christmas
   Live button or Hogwarts Express History pill beside the search, and no Christmas Live card in the phone menu. The
   pages stay published; the Harry Potter article is still under More. true brings both back. */
export const TRAIN_LIVE = false;
const TR_MAIN = [
  ["/train-museums?show=rides#find", "Train Experiences", '<span class="rtt-hn-sh">Train&nbsp;</span>Experiences'],
  ["/train-museums", "Train Museums", '<span class="rtt-hn-sh">Train&nbsp;</span>Museums'],
  ["/amtrak-routes-with-kids", "Amtrak with Kids", 'Amtrak<span class="rtt-hn-sh">&nbsp;with&nbsp;Kids</span>'],
  ["/our-story", "Our Story", "Our Story"],
  ["/christmas-train-rides", "Christmas Trains", "Christmas Trains"],
];
const TR_MORE = [
  ["/the-book", "The Book"],
  ["/blog/how-to-watch-harry-potter", "Harry Potter"],
  ["/christmas-events-for-kids", "Christmas Events"],
  ["/best-train-gifts-for-kids", "Train Gifts For Kids"],   // Dec 29 2026 (Matt): train gifts in place of Christmas gifts until next season
  ["/christmas-grief", "Christmas Grief"],
  ["/christmas-eve-tracker", "Christmas Eve Tracker"],
  ["/for-educators", "Free Lesson Plans"],
  ["/blog", "Blog"],
];
const TR_PRIMARY = ["/train-museums", "/amtrak-routes-with-kids", "/our-story", "/christmas-train-rides"];
export const FOOT_TAG = "A free, family-run guide to train rides, train museums and train trips with kids.";
export function trainNav(html, path) {
  if (!TRAIN_NAV || /<html[^>]*\blang="(?!en)[a-z]/i.test(html.slice(0, 3000))) return html;
  const p = (path || "/").replace(/\/+$/, "") || "/";
  const on = (h) => h === p, cur = (h) => (on(h) ? ' aria-current="page"' : "");
  const row = ([h, t, s], more) => `<div class="header-nav-item header-nav-item--collection${on(h) ? " header-nav-item--active" : ""}"${more ? " data-hn-more" : ""}><a href="${h}" data-animation-role="header-element"${cur(h)}>${more ? t : s}</a></div>`;
  const item = ([h, t]) => `<div class="container header-menu-nav-item header-menu-nav-item--collection${on(h) ? " header-menu-nav-item--active" : ""}"><a href="${h}"${cur(h)}><div class="header-menu-nav-item-content">${t}</div></a></div>`;
  // With TRAIN_LIVE, Christmas Live's own item stays: it is the button beside the search (computer) and the card in the phone menu
  const LIVE = /<div class="[^"]*header-(?:menu-)?nav-item[^"]*">\s*<a\b[^>]*href="\/christmas-live-around-the-world[^"]*"[^>]*>(?:(?!<\/a>)[\s\S])*<\/a>\s*<\/div>/;
  html = html.replace(/<nav class="header-nav-list">((?:(?!<\/nav>)[\s\S])*)<\/nav>/g, (m, inner) => {
    if (!inner.includes('href="/christmas-train-rides"')) return m;
    const l = TRAIN_LIVE && LIVE.exec(inner);
    return '<nav class="header-nav-list" data-hn-tr="1">' + (l ? l[0] : "") + TR_MAIN.map((x) => row(x)).join("") + TR_MORE.map((x) => row(x, 1)).join("") + "</nav>";
  });
  html = html.replace(/<div class="header-menu-nav-wrapper">(\s*(?:<div class="container header-menu-nav-item[^"]*">\s*<a\b(?:(?!<\/a>)[\s\S])*<\/a>\s*<\/div>\s*)+)/g, (m, inner) => {
    if (!inner.includes('href="/christmas-train-rides"')) return m;
    const l = TRAIN_LIVE && LIVE.exec(inner);
    return '<div class="header-menu-nav-wrapper" data-hn-tr="1">' + (l ? l[0] : "") + TR_MAIN.map(item).join("") + TR_MORE.map(item).join("");
  });
  return html;
}
/* Dec 29 2026 (Matt, with a screenshot of the footer's Christmas column: "remove all of this from the footer, move
   christmas trains to the bottom of the trains and museums column"): English pages only, like the train header. The
   pages stay published. For Christmas 2027 set FOOT_XMAS to true: the footer is served as Squarespace has it. */
export const FOOT_XMAS = false;
// "The Book" goes first in the footer's "The book" column (Dec 29 2026, Matt)
const FOOT_BOOK = '\n        <li><a data-k="thebook" href="/the-book">The Book</a></li>';
// Train gifts (src/train-gifts.js), above Christmas Train Rides, which stays last (Dec 29 2026)
const FOOT_GIFTS = '\n        <li><a data-k="traingifts" href="/best-train-gifts-for-kids">Train Gifts For Kids</a></li>';
const FOOT_CSS = `<style id="rtt-ft4-css">
@media (min-width:960px){footer.rtt-ft .rtt-ft__top.rtt-ft4{grid-template-columns:repeat(4,minmax(0,1fr))}footer.rtt-ft .rtt-ft4>.rtt-ft__col>h2{margin-top:0}}
@media (min-width:701px) and (max-width:959px){footer.rtt-ft .rtt-ft__top.rtt-ft4{grid-template-columns:repeat(2,minmax(0,1fr))}footer.rtt-ft .rtt-ft4>.rtt-ft__col:nth-child(n+3)>h2{margin-top:36px}}
</style>`;
export function trainFoot(html) {
  if (FOOT_XMAS || /<html[^>]*\blang="(?!en)[a-z]/i.test(html.slice(0, 3000))) return html;
  const s = html.indexOf('<footer class="rtt-ft"'), e = s < 0 ? -1 : html.indexOf("</footer>", s);
  if (e < 0) return html;
  const f = html.slice(s, e), col = /<div class="rtt-ft__col">\s*<h2 id="rtt-ft-christmas"(?:(?!<\/?div\b)[\s\S])*<\/div>\s*/, trains = /(<ul\b[^>]*aria-labelledby="rtt-ft-trains"[^>]*>(?:(?!<\/ul>)[\s\S])*?)(\s*<\/ul>)/;
  const c = col.exec(f), li = c && /<li>\s*<a data-k="trains"[^>]*>[^<]*<\/a>\s*<\/li>/.exec(c[0]);
  if (!li || !trains.test(f)) return html;
  return html.slice(0, s) + FOOT_CSS + f.replace(col, "").replace(trains, (m, a, b) => a + FOOT_GIFTS + "\n        " + li[0] + b).replace(/<ul\b[^>]*aria-labelledby="rtt-ft-book"[^>]*>/, (m) => m + FOOT_BOOK).replace('<nav class="rtt-ft__top"', '<nav class="rtt-ft__top rtt-ft4"') + html.slice(e);
}
// The ad-free pass sale's last day, Pacific time (the /ad-free sale banner ends at 2026-12-11T00:00 -08:00)
export const SALE_LAST = ["2026-12-10T00:00:00-08:00", "2026-12-11T00:00:00-08:00"];

/* Steady header: shared by the header layer (c = "rtt-hn") and hnSteady (c = "rtt-hs"). See the note above. */
const STEADY_CSS = (c) => `html.${c} header#header{margin-top:calc(-1*var(--rtt-hn-off,0px))!important}
html.${c}.rh-scrolled #header .rh-bar{max-height:60px}
html.${c}.rh-scrolled #header .rh-bar.rh-bar--tall{max-height:140px}
html.${c} #header .header-announcement-bar-wrapper,html.${c}.rh-scrolled #header .header-announcement-bar-wrapper{padding-top:4px!important;padding-bottom:4px!important;transition:none}
html.${c} #header .header-menu{padding-top:calc(var(--rtt-hn-h,var(--header-height,96px)) + var(--rtt-anch-top,0px) - var(--rtt-hn-off,0px))!important}
html.${c}.rtl-has-ms #header .header-menu{padding-top:calc(var(--rtt-hn-h,var(--header-height,96px)) + var(--rtt-anch-top,0px) + 42px - var(--rtt-hn-off,0px))!important}
@media (min-width:800px){html.${c} #header .header-display-desktop .header-title-logo img{width:180px!important;height:50px!important}}
`;
/* Runs inside a (function(w,d){...}) wrapper. --rtt-hn-off (how far the header has moved up, 0 to the bar's height) and
   --rtt-hn-h (the header's height, for the phone menu) are set on the header itself, not on <html>, so a change restyles
   the header only. The bar and the header are measured when they change size, not on every scroll frame. */
const STEADY_JS = `var hdr=null,barEl=null,barH=0,hdrH=-1,off=-1,ticking=0,RO=w.ResizeObserver?new w.ResizeObserver(function(){measure();scroll()}):null;
function measure(){var h=d.getElementById("header"),b=h&&h.querySelector(".rh-bar");
if(h!==hdr){if(RO){hdr&&RO.unobserve(hdr);h&&RO.observe(h)}hdr=h;hdrH=-1;off=-1}
if(b!==barEl){if(RO){barEl&&RO.unobserve(barEl);b&&RO.observe(b)}barEl=b}
barH=b?b.offsetHeight:0;var hh=h?h.offsetHeight:0;if(h&&hh&&hh!==hdrH){hdrH=hh;h.style.setProperty("--rtt-hn-h",hh+"px")}}
function scroll(){ticking=0;if(!RO||!hdr)measure();if(!hdr)return;var y=w.scrollY||w.pageYOffset||0,o=y<=0?0:y<barH?y:barH,v=o+"px";
if(o!==off||hdr.style.getPropertyValue("--rtt-hn-off")!==v){off=o;hdr.style.setProperty("--rtt-hn-off",v)}}
function onScroll(){if(!ticking){ticking=1;w.requestAnimationFrame(scroll)}}
w.addEventListener("scroll",onScroll,{passive:true});w.addEventListener("resize",function(){measure();onScroll()},{passive:true});
`;

export const HN_HTML = `<style id="rtt-hn-css">
/* Dec 11 2026 (Matt): "make Christmas Experiences pulse in the header and switch to red after 3 seconds and green after 3
   seconds and then back to black rotating so people want to click it". Black, red, green, 3 seconds each, and a soft
   pulse, in the header row and the phone menu. The color is -webkit-text-fill-color because Squarespace and menu.js set
   the link color with !important, which an animation cannot override. transform only: nothing around it moves. Still on
   the linked page itself (aria-current) and for visitors who ask for reduced motion. */
@keyframes rtthnxp{0%,31%{-webkit-text-fill-color:#2b2622}33.3%,64%{-webkit-text-fill-color:#b8443a}66.6%,97%{-webkit-text-fill-color:#1a7f45}100%{-webkit-text-fill-color:#2b2622}}
@keyframes rtthnxpp{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
@keyframes rtthnxpm{0%,100%{transform:scale(1)}50%{transform:scale(1.035)}}
[data-hn-xp] a:not([aria-current]){animation:rtthnxp 9s linear infinite,rtthnxpp 1.5s ease-in-out infinite;transform-origin:center}
[data-hn-xp="menu"] a:not([aria-current]){animation:rtthnxp 9s linear infinite,rtthnxpm 1.5s ease-in-out infinite;transform-origin:left center}
@media (prefers-reduced-motion:reduce){[data-hn-xp] a{animation:none!important}}

html.rtt-hn #header .user-accounts-link,html.rtt-hn #header .header-actions-action--cart,html.rtt-hn #header .header-actions .showOnMobile,html.rtt-hn #header .header-actions .showOnDesktop,html.rtt-hn .header-menu .user-accounts-link,html.rtt-hn .header-menu .header-menu-cart{display:none!important}
@media (min-width:800px){
html.rtt-hn #header .header-nav-list{display:flex!important;flex-wrap:nowrap;align-items:center}
.rtt-hn-more{position:relative;display:inline-flex;align-items:center}
.rtt-hn-more>button{-webkit-appearance:none;appearance:none;display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 6px;border:0;background:none;color:inherit;font:inherit;cursor:pointer}
.rtt-hn-more>button:after{content:"";width:7px;height:7px;margin-top:-4px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);transition:transform .15s}
.rtt-hn-more>button[aria-expanded="true"]:after{transform:rotate(225deg);margin-top:3px}
.rtt-hn-more>button:focus-visible{outline:3px solid #1f3762;outline-offset:2px;border-radius:8px}
.rtt-hn-pop{position:absolute;top:calc(100% + 6px);right:-8px;z-index:1000;min-width:220px;padding:6px;border:1px solid rgba(20,33,61,.1);border-radius:14px;background:#fff;box-shadow:0 14px 40px rgba(20,33,61,.16)}
.rtt-hn-pop[hidden]{display:none}
html.rtt-hn-popopen #rpl .rpl-bar,html.rtt-hn-popopen .rpl-toast{visibility:hidden!important}
html.rtt-hn #header .rtt-hn-pop .header-nav-item{display:block!important;margin:0!important;padding:0!important}
html.rtt-hn #header .rtt-hn-pop .header-nav-item>a{display:flex!important;align-items:center;min-height:42px;padding:0 12px!important;border-radius:9px;white-space:nowrap;text-decoration:none!important}
html.rtt-hn #header .rtt-hn-pop .header-nav-item>a:hover,html.rtt-hn #header .rtt-hn-pop .header-nav-item>a:focus-visible{background:#f3f5f9}
html.rtt-ss-on.rtt-hn #header .header-display-desktop{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(320px,clamp(400px,94vw - 850px,640px)) minmax(0,1fr);grid-template-areas:"logo search live" "nav nav nav";align-items:center;column-gap:28px;row-gap:0;width:100%}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .header-title-nav-wrapper,html.rtt-ss-on.rtt-hn #header .header-display-desktop .header-actions{display:contents!important}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .header-title{grid-area:logo;justify-self:start;margin:0!important}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .rtt-hn-live{grid-area:live;justify-self:end;display:flex;align-items:center}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .rtt-hn-live .header-nav-item{margin:0!important;padding:0!important}
/* Christmas Live pill, bigger (Dec 9 2026; the bell button follows it) */
html.rtt-hn #header .header-display-desktop .rtt-hn-live .header-nav-item>a[href^="/christmas-live-around-the-world"]{box-sizing:border-box!important;height:46px!important;padding:0 22px 0 18px!important;border-width:2px!important;box-shadow:0 6px 18px rgba(11,21,48,.34),0 0 0 4px rgba(242,193,78,.22)}
html.rtt-hn #header .header-display-desktop .rtt-hn-live .header-nav-item>a[href^="/christmas-live-around-the-world"]::before{width:12px;height:12px;margin-right:10px}
html.rtt-hn #header .header-display-desktop .rtt-hn-live .header-nav-item>a[href^="/christmas-live-around-the-world"]::after{font:800 16px/1 Nunito,system-ui,-apple-system,sans-serif!important}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .header-nav{grid-area:nav;justify-self:stretch;display:flex!important;justify-content:center;width:auto!important;margin:6px -100vw 0!important;padding:0 100vw!important;border-top:1px solid rgba(20,33,61,.08)}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .header-nav-wrapper{display:flex!important;justify-content:center;width:auto!important;overflow:visible!important}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .header-nav-list{justify-content:center;gap:4px 30px;min-height:46px;margin:0!important}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .header-nav-list>.header-nav-item{margin:0!important;padding:0!important}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .rtt-ss-btn--d{grid-area:search;justify-self:stretch;width:100%;height:50px;min-height:50px;margin:0;padding:0 8px 0 18px;gap:12px;border:1.5px solid rgba(20,33,61,.2);background:#f7f8fb;font-size:16px;box-shadow:0 1px 2px rgba(20,33,61,.04)}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .rtt-ss-btn--d:hover{background:#fff;border-color:rgba(20,33,61,.45);box-shadow:0 4px 18px rgba(20,33,61,.1)}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .rtt-ss-btn--d svg{width:20px;height:20px;color:#b8443a}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .rtt-ss-btn--d .rtt-ss-btn__t{display:block;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;text-align:left;padding:0;color:#55607a;font-weight:500}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .rtt-ss-btn--d kbd{display:inline-block}
html.rtt-ss-on.rtt-hn #header .header-display-mobile,html.rtt-ss-on.rtt-hn #header .header-display-desktop .header-burger{display:none!important}
}
@media (min-width:800px) and (max-width:1099px){
html.rtt-hn #header .header-display-desktop .rtt-hn-live .header-nav-item>a[href^="/christmas-live-around-the-world"]{height:42px!important;padding:0 18px 0 15px!important}
html.rtt-hn #header .header-display-desktop .rtt-hn-live .header-nav-item>a[href^="/christmas-live-around-the-world"]::before{width:10px;height:10px;margin-right:8px}
html.rtt-hn #header .header-display-desktop .rtt-hn-live .header-nav-item>a[href^="/christmas-live-around-the-world"]::after{font-size:14.5px!important}
html.rtt-ss-on.rtt-hn #header .header-display-desktop{grid-template-columns:auto minmax(0,1fr) auto;column-gap:18px}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .header-nav-list{gap:4px 20px}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .rtt-ss-btn--d kbd{display:none}
}
@media (min-width:800px) and (max-width:919px){
html.rtt-ss-on.rtt-hn #header .header-display-desktop .header-nav-list>.header-nav-item{display:flex!important}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .rtt-hn-live .header-nav-item{display:block!important}
html.rtt-ss-on.rtt-hn #header .header-display-desktop .header-nav-list{gap:4px 14px}
}
@media (max-width:799px){
html.rtt-ss-on.rtt-hn #header .header-display-mobile{display:grid!important;grid-template-columns:auto minmax(0,1fr) auto;grid-template-areas:"logo search burger";align-items:center;column-gap:10px;row-gap:0;width:100%;padding:5px 0;box-sizing:border-box}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .header-title-nav-wrapper{grid-area:logo;display:flex!important;align-items:center;min-width:0;width:auto!important;margin:0!important;padding:0!important}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .header-title,html.rtt-ss-on.rtt-hn #header .header-display-mobile .header-title-logo,html.rtt-ss-on.rtt-hn #header .header-display-mobile .header-title-logo a{display:flex!important;align-items:center;margin:0!important;padding:0!important;max-width:none!important;width:auto!important}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .header-title-logo img{width:110px!important;height:32px!important;max-width:none!important;max-height:none!important;object-fit:cover;object-position:50% 50%}
@media (min-width:360px){html.rtt-ss-on.rtt-hn #header .header-display-mobile .header-title-logo img{width:128px!important;height:36px!important}}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .header-actions{display:none!important}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .header-burger{grid-area:burger;justify-self:end;display:flex!important;align-items:center;justify-content:center;width:44px;height:44px;margin:0 -6px 0 0!important}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .rtt-ss-btn--m{grid-area:search;display:flex;align-items:center;justify-content:flex-start;width:100%;height:44px;min-height:44px;margin:0;padding:0 14px;gap:8px;border:1px solid #d9dee8;border-radius:999px;background:#f7f8fb;color:#14213d;font-size:16px;box-shadow:none;-webkit-tap-highlight-color:transparent;transition:background .15s ease,transform .1s ease}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .rtt-ss-btn--m:active{transform:scale(.985);background:#eef1f6}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .rtt-ss-btn--m svg{width:20px;height:20px;flex:none;color:#b8443a}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .rtt-ss-btn--m .rtt-ss-btn__t{display:none}
html.rtt-ss-on.rtt-hn #header .header-display-mobile .rtt-ss-btn--m .rtt-ss-btn__s{display:block;flex:1;min-width:0;padding:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;text-align:left;color:#5b6478;font-weight:600;letter-spacing:0}
html.rtt-hn #header .rh-bar__in{min-height:34px;padding:6px 40px 6px 14px;font-size:13px;line-height:1.2;gap:6px;white-space:normal;overflow:hidden}
html.rtt-hn #header .rh-bar__in svg{display:none}
html.rtt-hn #header .rh-bar__in a,html.rtt-hn #header .rh-bar__link{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;white-space:normal;text-wrap:balance}
html.rtt-hn #header .rh-bar a.rh-bar__link b{margin-left:4px;white-space:nowrap}
html.rtt-hn #header .rh-bar__x{width:32px;height:32px;margin-top:-16px;right:6px}
@media (max-width:359px){html.rtt-ss-on.rtt-hn #header .header-display-mobile{column-gap:8px}html.rtt-ss-on.rtt-hn #header .header-display-mobile .rtt-ss-btn--m{padding:0 10px;gap:7px}html.rtt-hn #header .rh-bar__in{padding:6px 34px 6px 10px;font-size:12px}html.rtt-hn #header .rh-bar__x{right:2px}}
.header-menu .rtt-hn-h{margin:20px 22px 4px!important;text-align:left;font:800 12px/1 Nunito,system-ui,-apple-system,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#6f665f}
html.rtt-hn .header-menu .rtt-hn-h~.header-menu-nav-item:not(.rtl-mm) a{font-size:16px!important;font-weight:600!important;min-height:44px!important}
}
${STEADY_CSS("rtt-hn")}.rtt-hn-ft{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px 24px;padding:18px 20px calc(18px + env(safe-area-inset-bottom,0px));border-top:1px solid rgba(127,127,127,.22);font:600 15px/1.2 inherit}
.rtt-hn-ft a{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 4px;color:inherit!important;text-decoration:none!important;opacity:.85}
.rtt-hn-ft a:hover{opacity:1;text-decoration:underline!important;text-underline-offset:4px}
.rtt-hn-ft a:focus-visible{outline:3px solid currentColor;outline-offset:2px;border-radius:6px}
.rtt-hn-ft svg{width:18px;height:18px;flex:none}
.rtt-hn-ft b{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:#b8443a;color:#fff;font:800 12px/1 system-ui,sans-serif}
@media (prefers-reduced-motion:reduce){.rtt-hn-more>button:after,html.rtt-hn #header .rtt-ss-btn--m{transition:none!important}}
/* Remove Ads (Dec 9 2026): never for a pass holder */
html.rtt-adfree #header .rtt-hn-pop .rtt-hn-af,html.rtt-adfree .rtt-hn-af{display:none!important}
/* Dec 16 2026: the tracker link in the centre row is words only (its timer shows in the phone menu and the More menu);
   the pill before Christmas Live drops "History" below 1,100px. */
html.rtt-hn #header .header-display-desktop .header-nav-list>.rtt-hn-tw .rtt-cd-t{display:none}
html.rtt-hn #header .header-display-desktop .rtt-hn-tw>a{white-space:nowrap}
.header-menu .rtt-hn-tw .header-menu-nav-item-content{justify-content:flex-start!important}
@media (max-width:1099px){html.rtt-hn #header .header-display-desktop .rtt-ps-nav .rtt-ps-w{display:none}}
/* The row is 1,363px with both new labels (it was 1,197px): the tracker link sits in More below 1,500px (putAf), and
   "Christmas Trains" drops " - Almost Sold Out" below 1,280px. */
html.rtt-hn #header .header-display-desktop .header-nav-list a{white-space:nowrap}
@media (max-width:1279px){html.rtt-hn #header .header-display-desktop .rtt-hn-ts{display:none}}
/* Ends today (Dec 10 2026, Matt: "update ads free header to include ends today on mobile and desktop"): on the sale's last
   day (SALE_LAST, Pacific time, the same end as the /ad-free sale banner) both Remove Ads links carry "Ends today": a red tag
   after the header link (in the centre row from 1400px, where the row has room for it; it is 1,197px with the tag) and the More/phone menu link, and " · Ends today" in the phone strip. It is drawn with CSS from the
   class rtt-sale-last, so it leaves on its own at midnight and the links' own words do not change. The header tag is scoped to
   the computer header: the phone menu draws its arrow with a:after (html.rtt-mm2), and an unscoped rule turned it into a red blob. */
html.rtt-sale-last #header .header-display-desktop .rtt-hn-af>a:after{content:"Ends today";display:inline-block;margin-left:6px;padding:3px 7px;border-radius:999px;background:#b8443a;color:#fff;font:800 11px/1 Nunito,system-ui,sans-serif;letter-spacing:.02em;vertical-align:2px;white-space:nowrap}
html.rtt-sale-last .rtt-hn-af .header-menu-nav-item-content:after{content:"Ends today";display:inline-block;margin-left:8px;padding:4px 8px;border-radius:999px;background:#b8443a;color:#fff;font:800 12px/1 Nunito,system-ui,sans-serif;vertical-align:3px;white-space:nowrap}
html.rtt-sale-last .header-menu .rtt-hn-af .header-menu-nav-item-content{justify-content:flex-start!important;gap:0!important}
@media (max-width:1399px){html.rtt-sale-last #header .header-display-desktop .header-nav-list>.rtt-hn-af>a:after{content:none}}
html.rtt-sale-last .rtl-ms>span:first-child:after{content:"\\00a0\\00b7\\00a0 Ends today";color:#f2c14e;font-weight:800;white-space:nowrap}
/* The "50% off" tags on the Remove Ads links (Dec 16 2026) were removed the same night: the pass is $29.99 with a free
   signed copy of the book and no sale (Matt: "remove the 50% off"). One rule of theirs is kept: it lines the phone menu
   link up. */
.header-menu .rtt-hn-af .header-menu-nav-item-content{justify-content:flex-start!important;gap:0!important}
html.rtt-hn #header .rtt-hn-xp-more{display:none!important}
@media (min-width:800px) and (max-width:919px){html.rtt-hn #header .rtt-hn-xp-row{display:none!important}html.rtt-hn #header .rtt-hn-pop .rtt-hn-xp-more{display:block!important}}
@media (max-width:1199px){html.rtt-hn #header .header-display-desktop .rtt-hn-cx{display:none}}
/* The train header (Dec 29 2026): links for More stay hidden until the script moves them there; short names below 900px */
html.rtt-hn #header .header-display-desktop .header-nav-list[data-hn-tr]>.header-nav-item[data-hn-more]{display:none!important}
/* older rules in Squarespace's code injection hide Train Museums at some widths (it made room for the
   Christmas links): it shows at every width here */
html.rtt-hn #header .header-display-desktop .header-nav-list[data-hn-tr]>.header-nav-item:not([data-hn-more]){display:flex!important}
@media (max-width:899px){html.rtt-hn #header .header-display-desktop .header-nav-list[data-hn-tr] .rtt-hn-sh{display:none}}
/* Start my Christmas plan (Dec 14 2026, plan.js): computer, a red outline pill before Christmas Live. From 1,100px the
   row's side columns size to their content so the pill never sits on the search box, and the search box (centred, at
   most 640px) leaves at least 75px on each side so the bell (src/bell/bell.js) still docks between it and the pill */
html.rtt-hn #header .header-display-desktop .rtt-hn-live{gap:12px}
html.rtt-hn #header .header-display-desktop .rtt-plan-nav{margin:0!important;padding:0!important;display:block!important}
html.rtt-hn #header .header-display-desktop .rtt-plan-nav>a{display:inline-flex!important;align-items:center;gap:8px;box-sizing:border-box;height:46px;padding:0 18px!important;border:2px solid #b8443a;border-radius:999px;background:#fff;color:#b8443a!important;font:800 16px/1 Nunito,system-ui,-apple-system,sans-serif!important;letter-spacing:0!important;text-transform:none!important;text-decoration:none!important;white-space:nowrap;cursor:pointer}
html.rtt-hn #header .header-display-desktop .rtt-plan-nav>a svg{flex:none;width:17px;height:17px}
html.rtt-hn #header .header-display-desktop .rtt-plan-nav>a:hover{background:#b8443a;color:#fff!important}
html.rtt-hn #header .header-display-desktop .rtt-plan-nav>a:focus-visible{outline:3px solid #172235;outline-offset:2px}
@media (min-width:1100px){html.rtt-ss-on.rtt-hn #header .header-display-desktop:has(.rtt-plan-nav){grid-template-columns:auto minmax(0,1fr) auto;column-gap:22px}html.rtt-ss-on.rtt-hn #header .header-display-desktop:has(.rtt-plan-nav) .rtt-ss-btn--d{justify-self:center;max-width:min(640px,calc(100% - 150px))}}
@media (max-width:1439px){html.rtt-hn #header .header-display-desktop .rtt-plan-nav>a{height:42px;padding:0 14px!important;font-size:14.5px!important}html.rtt-hn #header .header-display-desktop .rtt-plan-nav>a svg{display:none}}
.header-menu .rtt-plan-nav a,.header-menu .rtt-plan-nav a .header-menu-nav-item-content{color:#b8443a!important}
/* Christmas Eve Countdown (Dec 14 2026): the pill keeps the plan pill's look (it carries rtt-plan-nav) with a red timer
   chip in place of an icon. From 1,600px it reads "Christmas Eve Countdown 9d 01:54:05"; below that "Christmas Eve
   9d 01:54", the width of the old plan pill, so the search box keeps its room. The phone menu shows "Christmas Eve"
   and the timer on one line. */
.rtt-cd-t{display:inline-flex;align-items:center;margin-left:8px;padding:5px 9px;border-radius:999px;background:#b8443a;color:#fff;font:800 13px/1 Nunito,system-ui,-apple-system,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:0;white-space:nowrap}
html.rtt-hn #header .header-display-desktop .rtt-cd-nav>a:hover .rtt-cd-t,html.rtt-hn #header .header-display-desktop .rtt-cd-nav>a:focus-visible .rtt-cd-t{background:#fff;color:#b8443a}
@media (max-width:1599px){html.rtt-hn #header .header-display-desktop .rtt-cd-nav .rtt-cd-s,html.rtt-hn #header .header-display-desktop .rtt-cd-nav .rtt-cd-w{display:none}html.rtt-hn #header .header-display-desktop .rtt-cd-t{font-size:12px;padding:4px 8px;margin-left:6px}}
.header-menu .rtt-cd-nav .header-menu-nav-item-content{display:flex!important;align-items:center;gap:10px}
.header-menu .rtt-cd-nav .rtt-cd-t{margin-left:0;color:#fff!important;font-size:14px}
.header-menu .rtt-cd-nav .rtt-cd-w{display:none}
</style><script data-cfasync="false" id="rtt-hn">(function(w,d){
if(w.__rttHn)return;w.__rttHn=1;
var R=d.documentElement,PRIMARY=${JSON.stringify(PRIMARY)};
R.classList.add("rtt-hn");
try{var SL=${JSON.stringify(SALE_LAST)}.map(Date.parse),now=Date.now();if(now>=SL[0]&&now<SL[1])R.classList.add("rtt-sale-last")}catch(e){}
function path(a){try{return new URL(a.getAttribute("href")||"",location.href).pathname.replace(/\\/+$/,"")}catch(e){return ""}}
var TRP=${JSON.stringify(TR_PRIMARY)};
function kind(it){var a=it.querySelector("a");if(!a)return "";var p=path(a);if(/christmas-live/.test(p))return "live";if((it.closest("[data-hn-tr]")?TRP:PRIMARY).indexOf(p)>=0)return "main";if(it.classList.contains("user-accounts-link"))return "skip";return "more"}
function track(n,o){try{w.gtag&&w.gtag("event",n,o||{})}catch(e){}}
var XP=${JSON.stringify(XP)};
function xpFrom(ev,where){var it=ev.cloneNode(true),a=it.querySelector("a");if(!a)return null;it.classList.remove("header-nav-item--active");it.classList.remove("header-menu-nav-item--active");a.setAttribute("href",XP.href);a.removeAttribute("aria-current");
var c=a.querySelector(".header-menu-nav-item-content");if(c)c.textContent=XP.label;else a.innerHTML=where==="nav"?'Harry Potter<span class="rtt-hn-cx">&nbsp;Christmas</span>':XP.label;
if(path(a)===location.pathname.replace(/\\/+$/,"")){it.classList.add(where==="menu"?"header-menu-nav-item--active":"header-nav-item--active");a.setAttribute("aria-current","page")}
a.addEventListener("click",function(){track("nav_harry_potter_click",{where:where})});it.setAttribute("data-hn-xp",where);return it}
function addXp(kids,where){var ev=null,has=false;kids.forEach(function(x){var a=x.querySelector&&x.querySelector("a");if(!a)return;var p=path(a);if(p==="/christmas-events-for-kids")ev=x;if(p===XP.href)has=true});
if(!ev||has)return null;var it=xpFrom(ev,where);if(it)ev.parentNode.insertBefore(it,ev.nextSibling);return it}
var EN=/^en/i.test(R.lang||"en"),PLAN=${PLAN_ON};
function planTxt(){try{var p=JSON.parse(localStorage.getItem("rtt-plan-v1")||"null");if(p&&p.items)for(var k in p.items)return "My Christmas plan"}catch(e){}return "Start my Christmas plan"}
var CAL='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 2h2v2h6V2h2v2h3a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3zm12 7H5v10h14zM8 12h3v3H8z"/></svg>';
function pn(where){var it=d.createElement("div");it.className=(where==="menu"?"container header-menu-nav-item header-menu-nav-item--collection":"header-nav-item header-nav-item--collection")+(where==="more"?" rtt-plan-more":" rtt-plan-nav");it.setAttribute("data-plan-nav",where);
it.innerHTML='<a href="/christmas-events-for-kids#christmas-plan" data-google-vignette="false">'+(where==="menu"?'<div class="header-menu-nav-item-content">'+planTxt()+"</div>":where==="more"?planTxt():CAL+"<span>"+planTxt()+"</span>")+"</a>";
it.firstChild.addEventListener("click",function(e){if(w.RTTPlanStart){e.preventDefault();w.RTTPlanStart(where)}else if(d.getElementById("rtt-plan2")){e.preventDefault();w.__rttPlanWant=1;w.__rttPlanWantWhere=where}});return it}
var TRK=${JSON.stringify(TRACKER)},DECOR=${JSON.stringify(DECOR)},WATCH=${JSON.stringify(WATCH)},PASS=${JSON.stringify(PASS)},TRAINS=${JSON.stringify(TRAINS)};
function here(){return location.pathname.replace(/\\/+$/,"")}
function p2(x){return (x<10?"0":"")+x}
function cdEnd(){var n=new Date(),y=n.getFullYear(),tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
if(tz){var t=new Date(y,11,24,0,0,0);if(n>=new Date(y,11,25,0,0,0))t=new Date(y+1,11,24,0,0,0);return t.getTime()}
var p=Date.parse(y+"-12-24T00:00:00-08:00");if(n.getTime()>=Date.parse(y+"-12-25T00:00:00-08:00"))p=Date.parse((y+1)+"-12-24T00:00:00-08:00");return p}
function cdParts(){var ms=cdEnd()-Date.now();if(ms<=0)return {hm:"It's Christmas Eve!",s:"",a:"It's Christmas Eve!"};
var S=Math.floor(ms/1000),dd=Math.floor(S/86400),hh=Math.floor(S%86400/3600),mm=Math.floor(S%3600/60);
return {hm:(dd?dd+"d ":"")+p2(hh)+":"+p2(mm),s:":"+p2(S%60),a:dd?dd+(dd===1?" day":" days")+" to go":hh+(hh===1?" hour ":" hours ")+mm+(mm===1?" minute":" minutes")+" to go"}}
function cdTick(){var x=cdParts();[].forEach.call(d.querySelectorAll(".rtt-cd-t"),function(el){var a=el.firstChild,b=el.lastChild;if(a&&a.textContent!==x.hm)a.textContent=x.hm;if(b&&b.textContent!==x.s)b.textContent=x.s});
var v=WATCH+": "+x.a;[].forEach.call(d.querySelectorAll("[data-cd-nav]>a"),function(l){if(l.getAttribute("aria-label")!==v)l.setAttribute("aria-label",v)})}
var cdTimer=0,cdOn=0;function cdRun(){if(d.hidden){if(cdTimer){clearInterval(cdTimer);cdTimer=0}return}cdTick();if(!cdTimer)cdTimer=setInterval(cdTick,1000)}
function cdStart(){if(cdOn)return;cdOn=1;d.addEventListener("visibilitychange",cdRun);setTimeout(cdRun,0)}
function ps(where){var it=d.createElement("div"),on=here()===PASS.href;
it.className=(where==="menu"?"container header-menu-nav-item header-menu-nav-item--collection":"header-nav-item header-nav-item--collection")+" rtt-plan-nav rtt-ps-nav"+(on?(where==="menu"?" header-menu-nav-item--active":" header-nav-item--active"):"");it.setAttribute("data-pass-nav",where);
var lbl='<span>Hogwarts Express<span class="rtt-ps-w"> History</span></span>';
it.innerHTML='<a href="'+PASS.href+'" data-google-vignette="false" aria-label="'+PASS.label+'"'+(on?' aria-current="page"':"")+">"+(where==="menu"?'<div class="header-menu-nav-item-content">'+lbl+"</div>":lbl)+"</a>";
it.firstChild.addEventListener("click",function(){track("nav_hogwarts_history_click",{where:where})});return it}
function trains(kids){kids.forEach(function(x){var a=x.querySelector&&x.querySelector("a");if(!a||path(a)!==TRAINS.href)return;var c=a.querySelector(".header-menu-nav-item-content")||a;if(c.textContent.replace(/\\s+/g," ").trim()===TRAINS.was)c.innerHTML=TRAINS.html})}
function decor(kids){kids.forEach(function(x){var a=x.querySelector&&x.querySelector("a");if(!a||path(a)!==TRK||x.getAttribute("data-cd-nav"))return;
a.setAttribute("href",DECOR.href);var c=a.querySelector(".header-menu-nav-item-content");if(c)c.textContent=DECOR.label;else a.textContent=DECOR.label;
var on=here()===DECOR.href,cls=x.classList.contains("header-menu-nav-item")?"header-menu-nav-item--active":"header-nav-item--active";x.classList.toggle(cls,on);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
a.addEventListener("click",function(){track("nav_christmas_grief_click")})})}
var popN=0;
function tw(where){var it=d.createElement("div"),x=cdParts(),on=here()===TRK,m=where==="menu";
it.className=(m?"container header-menu-nav-item header-menu-nav-item--collection":"header-nav-item header-nav-item--collection")+" rtt-hn-tw rtt-cd-nav"+(on?(m?" header-menu-nav-item--active":" header-nav-item--active"):"");it.setAttribute("data-cd-nav",where);
var chip='<span class="rtt-cd-t" aria-hidden="true"><span class="rtt-cd-hm">'+x.hm+'</span><span class="rtt-cd-s">'+x.s+"</span></span>";
it.innerHTML='<a href="'+TRK+'" data-google-vignette="false" aria-label="'+WATCH+": "+x.a+'"'+(on?' aria-current="page"':"")+(m?'><div class="header-menu-nav-item-content"><span>'+WATCH+"</span>"+chip+"</div>":' data-animation-role="header-element"><span>'+WATCH+"</span>"+chip)+"</a>";
it.firstChild.addEventListener("click",function(){track("nav_countdown_click",{where:m?"menu":it.parentNode&&it.parentNode.classList.contains("rtt-hn-pop")?"more":"row"})});cdStart();return it}
function desktop(){
[].forEach.call(d.querySelectorAll("#header .header-display-desktop .header-nav-list"),function(list){
if(list.getAttribute("data-hn"))return;list.setAttribute("data-hn","1");
var tr=list.hasAttribute("data-hn-tr"),PR=tr?TRP:PRIMARY,xpRow=null;
if(tr)list.addEventListener("click",function(e){var a=e.target.closest("a");if(a&&!a.closest(".rtt-hn-pop"))track("nav_main_click",{link:a.textContent.replace(/\\s+/g," ").trim()})});
else{decor([].slice.call(list.children));trains([].slice.call(list.children));xpRow=addXp([].slice.call(list.children),"nav")}if(xpRow)xpRow.classList.add("rtt-hn-xp-row");
var items=[].slice.call(list.children).filter(function(x){return x.classList&&x.classList.contains("header-nav-item")}),more=[],live=null;
items.forEach(function(it){var k=kind(it);if(k==="more")more.push(it);else if(k==="live")live=it});
items.filter(function(it){return kind(it)==="main"}).sort(function(a,b){return PR.indexOf(path(a.querySelector("a")))-PR.indexOf(path(b.querySelector("a")))}).forEach(function(it){list.appendChild(it)});
if(live&&R.classList.contains("rtt-ss-on")){var acts=list.closest(".header-display-desktop").querySelector(".header-actions");if(acts){var box=d.createElement("div");box.className="rtt-hn-live";if(EN)box.appendChild(ps("row"));box.appendChild(live);acts.appendChild(box)}}
else if(live)list.insertBefore(live,list.firstChild);
var afIt=tr||list.querySelector("[data-cd-nav]")?null:tw("row");
if(!more.length){if(afIt)list.appendChild(afIt);return}
var id="rtt-hn-pop"+(++popN),wrap=d.createElement("div"),btn=d.createElement("button"),pop=d.createElement("div");
wrap.className="rtt-hn-more header-nav-item";btn.type="button";btn.textContent="More";btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-controls",id);
pop.className="rtt-hn-pop";pop.id=id;pop.hidden=true;more.forEach(function(it){pop.appendChild(it)});if(EN&&PLAN)pop.appendChild(pn("more"));
wrap.appendChild(btn);wrap.appendChild(pop);list.appendChild(wrap);
if(xpRow){var xm=xpRow.cloneNode(true);xm.classList.remove("rtt-hn-xp-row");xm.classList.add("rtt-hn-xp-more");var xa=xm.querySelector("a");if(xa)xa.textContent=XP.label;pop.insertBefore(xm,pop.firstChild)}
if(afIt){var mq=w.matchMedia?w.matchMedia("(max-width:1499px)"):null,putAf=function(){if(R.classList.contains("rtt-ss-on")&&!(mq&&mq.matches))list.insertBefore(afIt,wrap);else pop.insertBefore(afIt,pop.firstChild)};putAf();
if(mq){if(mq.addEventListener)mq.addEventListener("change",putAf);else if(mq.addListener)mq.addListener(putAf)}}
var ref=list.querySelector(":scope>.header-nav-item:not(.header-nav-item--active)>a")||list.querySelector(":scope>.header-nav-item>a");if(ref){var cs=w.getComputedStyle(ref);btn.style.fontFamily=cs.fontFamily;btn.style.fontSize=cs.fontSize;btn.style.fontWeight=cs.fontWeight;btn.style.letterSpacing=cs.letterSpacing;btn.style.color=cs.color}
function set(o,focus){btn.setAttribute("aria-expanded",o?"true":"false");pop.hidden=!o;R.classList.toggle("rtt-hn-popopen",!!o);if(o){track("nav_more_open");if(focus){var f=pop.querySelector("a");f&&f.focus()}}}
btn.addEventListener("click",function(){set(pop.hidden,false)});
btn.addEventListener("keydown",function(e){if(e.key==="ArrowDown"){e.preventDefault();set(true,true)}});
pop.addEventListener("keydown",function(e){var ls=[].slice.call(pop.querySelectorAll("a")),i=ls.indexOf(d.activeElement);
if(e.key==="Escape"){e.preventDefault();set(false);btn.focus()}else if(e.key==="ArrowDown"){e.preventDefault();(ls[i+1]||ls[0]).focus()}else if(e.key==="ArrowUp"){e.preventDefault();(ls[i-1]||ls[ls.length-1]).focus()}});
wrap.addEventListener("focusout",function(e){if(!wrap.contains(e.relatedTarget))set(false)});
d.addEventListener("click",function(e){if(!wrap.contains(e.target))set(false)});
pop.addEventListener("click",function(e){var a=e.target.closest("a");if(a)track("nav_more_click",{link:path(a)})});
});
}
function phone(){
[].forEach.call(d.querySelectorAll('.header-menu [data-folder="root"] .header-menu-nav-wrapper'),function(fc){
if(fc.getAttribute("data-hn"))return;
if(!fc.querySelector(".header-menu-nav-item"))return;
var tr=fc.hasAttribute("data-hn-tr"),PR=tr?TRP:PRIMARY;if(!tr){decor([].slice.call(fc.children));trains([].slice.call(fc.children));addXp([].slice.call(fc.children),"menu")}
var items=[].slice.call(fc.children).filter(function(x){return x.classList&&x.classList.contains("header-menu-nav-item")});
if(!items.length)return;fc.setAttribute("data-hn","1");
var first=items[0],main=[],more=[],tail=[];
items.forEach(function(it){var k=kind(it);if(k==="main")main.push(it);else if(k==="more")more.push(it);else tail.push(it)});
main.sort(function(a,b){return PR.indexOf(path(a.querySelector("a")))-PR.indexOf(path(b.querySelector("a")))});
var anchor=d.createComment("hn");fc.insertBefore(anchor,first);
main.forEach(function(it){fc.insertBefore(it,anchor)});
if(!tr&&!fc.querySelector("[data-cd-nav]"))fc.insertBefore(tw("menu"),anchor);
if(EN&&PLAN&&!fc.querySelector("[data-plan-nav]")){if(tr){var pm=pn("menu");pm.classList.remove("rtt-plan-nav");more.push(pm)}else fc.insertBefore(pn("menu"),anchor)}
if(EN&&!tr&&!fc.querySelector("[data-pass-nav]"))fc.insertBefore(ps("menu"),anchor);
if(more.length){var h=d.createElement("div");h.className="rtt-hn-h";h.setAttribute("role","presentation");h.textContent="More";fc.insertBefore(h,anchor);more.forEach(function(it){fc.insertBefore(it,anchor)})}
tail.forEach(function(it){fc.appendChild(it)});
anchor.remove();
});
}
var CART='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/></svg>';
var USER='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>';
function qty(){var q=d.querySelector("#header .sqs-cart-quantity,.header-menu .sqs-cart-quantity");var n=q?parseInt(q.textContent,10):0;return n>0?n:0}
function footer(){
if(d.querySelector("[data-hn-ft]"))return;
var acc=d.querySelector("#header .user-accounts-link a"),n=qty();
var accTxt=acc&&/account/i.test(acc.textContent)?"My account":"Log in";
var cartTxt="Cart"+(n?" ("+n+")":"");
var legal=d.querySelector("footer .rtt-ft__legal");
if(legal){
legal.setAttribute("data-hn-ft","1");
var f2=d.createDocumentFragment();
if(acc){var a1=d.createElement("a");a1.href="/account";a1.setAttribute("data-hn","account");a1.textContent=accTxt;f2.appendChild(a1)}
var a2=d.createElement("a");a2.href="/cart";a2.setAttribute("data-hn","cart");a2.textContent=cartTxt;f2.appendChild(a2);
legal.insertBefore(f2,legal.firstChild);
}else{
var f=d.querySelector("footer#footer-sections")||d.querySelector("footer");if(!f)return;
var row=d.createElement("nav");row.className="rtt-hn-ft";row.setAttribute("aria-label","Account and cart");row.setAttribute("data-hn-ft","1");
row.innerHTML=(acc?'<a href="/account" data-hn="account">'+USER+"<span>"+accTxt+"</span></a>":"")+'<a href="/cart" data-hn="cart">'+CART+"<span>"+cartTxt+"</span></a>";
f.appendChild(row);
}
var a=d.querySelector('[data-hn="account"]');
if(a)a.addEventListener("click",function(e){var h=d.querySelector("#header .user-accounts-link a");if(h){e.preventDefault();h.click()}track("footer_account_click")});
var c=d.querySelector('[data-hn="cart"]');c&&c.addEventListener("click",function(){track("footer_cart_click",{items:qty()})});
}
${STEADY_JS}function slim(){if(!(w.matchMedia&&w.matchMedia("(max-width:799px)").matches))return;[].forEach.call(d.querySelectorAll("#header .rh-bar a.rh-bar__link b"),function(b){if(b.getAttribute("data-hn"))return;b.setAttribute("data-hn","1");b.textContent=b.textContent.replace(/\\s+in your state/i,"")})}
var slimMO=null;function slimWatch(){var hd=d.getElementById("header");if(slimMO||!hd||!w.MutationObserver)return;slimMO=new MutationObserver(slim);slimMO.observe(hd,{childList:true,subtree:true})}
function run(){desktop();phone();footer();slim();slimWatch();measure();scroll()}
run();if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",run);
w.addEventListener("load",function(){run();setTimeout(run,1500)});
try{new MutationObserver(function(){if(d.body)R.classList.toggle("rtt-hn-open",d.body.classList.contains("header--menu-open"))}).observe(d.body||R,{attributes:true,attributeFilter:["class"]})}catch(e){}
})(window,document);</script>`;

export const HS_HTML = `<style id="rtt-hs-css">${STEADY_CSS("rtt-hs")}</style><script data-cfasync="false" id="rtt-hs">(function(w,d){
if(w.__rttHn||w.__rttHs)return;w.__rttHs=1;
${STEADY_JS}function run(){measure();scroll()}
run();if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",run);
w.addEventListener("load",function(){run();setTimeout(run,1500)});
})(window,document);</script>`;

const addHtmlClass = (html, cls) => html.replace(/<html\b([^>]*)>/i, (m, a) => {
  const c = /\sclass="([^"]*)"/i.exec(a);
  if (c) return (" " + c[1] + " ").includes(" " + cls + " ") ? m : m.replace(c[0], ' class="' + (c[1] + " " + cls).trim() + '"');
  return "<html" + a.replace(/\s+$/, "") + ' class="' + cls + '">';
});

/* The steady header alone, for a page that does not get the rest of this layer (/ad-free): the class on <html> and the
   style in <head> from the first frame, the script at the end. A page that has the header layer is left as it is. */
export function hnSteady(html) {
  if (!html || html.includes('id="rtt-hn"') || html.includes('id="rtt-hs"') || !html.includes("header-display")) return html;
  const b = html.lastIndexOf("</body>");
  if (b < 0) return html;
  const st = HS_HTML.indexOf("</style>") + 8, css = HS_HTML.slice(0, st), js = HS_HTML.slice(st);
  const out = addHtmlClass(html.slice(0, b) + js + html.slice(b), "rtt-hs"), h = out.indexOf("</head>");
  return h > -1 ? out.slice(0, h) + css + out.slice(h) : css + out;
}

export function hnInject(html, path) {
  if (!html || html.includes('id="rtt-hn"') || !html.includes("header-display")) return html;
  const p = (path || "/").replace(/\/+$/, "") || "/";
  if (/^\/(config|cart|checkout|commerce|account|s|api|static|__rtt|rtt)(\/|$)/.test(p)) return html;
  // Dec 6 2026, Matt: the Christmas Eve tracker is "Rally's Christmas Countdown" in the menus (its Squarespace
  // navigation title); the footer's code block still says "Christmas Eve Tracker", so its link label is swapped here
  html = html.replace(/(<a data-k="tracker" href="\/christmas-eve-tracker">)Christmas Eve Tracker(<\/a>)/g, "$1Rally\u2019s Christmas Countdown$2");
  // Dec 29 2026 (Matt's words): the footer's line about the site, on every page; the footer's own script still swaps in
  // the translated line on pages in other languages
  html = html.replace(/(<p class="rtt-ft__tag" data-t="tag">)A free, family-run guide to Christmas events[^<]*(<\/p>)/, "$1" + FOOT_TAG + "$2");
  // Dec 8 2026 (accessibility audit): Squarespace's phone menu button has no text a screen reader can announce (axe
  // "button-name", critical, on every page); it gets a name here
  // Dec 14 2026 (Matt): the tracker's header link (Squarespace navigation title "Rally's Christmas Countdown") is
  // "Decorating?" to the decorations guide, already in the served markup so the first frame shows it; the script's
  // decor() does the same for any copy this misses. Only header markup matches (the data-animation-role attribute or
  // the phone menu's item-content div), never the footer or a page's own links.
  html = siteGraph(html, p);   // Dec 29 2026: the site is a train discovery platform (structured data)
  html = trainFoot(trainNav(html, p));
  html = html.replace(/<a href="\/christmas-eve-tracker"(\s+data-animation-role="header-element")\s*>\s*Rally(?:'|&#39;|&#x27;|&rsquo;|\u2019)s Christmas Countdown\s*<\/a>/g, '<a href="' + DECOR.href + '"$1>' + DECOR.label + "</a>");
  html = html.replace(/<a href="\/christmas-eve-tracker"\s*>(\s*<div class="header-menu-nav-item-content">)\s*Rally(?:'|&#39;|&#x27;|&rsquo;|\u2019)s Christmas Countdown\s*(<\/div>)/g, '<a href="' + DECOR.href + '">$1' + DECOR.label + "$2");
  // Dec 16 2026 (Matt): the first header link reads "Christmas Trains - Almost Sold Out", in the served markup so the
  // first frame shows it (trains() in the script covers any copy this misses). Header markup only.
  html = html.replace(/(<a href="\/christmas-train-rides"\s+data-animation-role="header-element"\s*>)\s*Christmas Train Rides\s*(<\/a>)/g, "$1" + TRAINS.html + "$2");
  html = html.replace(/(<a href="\/christmas-train-rides"\s*>\s*<div class="header-menu-nav-item-content">)\s*Christmas Train Rides\s*(<\/div>)/g, "$1" + TRAINS.html + "$2");
  html = html.replace(/<button class="header-burger-btn burger"(?![^>]*aria-label)/g, '<button class="header-burger-btn burger" aria-label="Open the menu"');
  // Dec 8 2026 (voice rule, never "magical"): the email sign-up in the site-wide click gate (Squarespace code injection)
  html = html.replace("Always know what to do with your kids and make it a magical Christmas.", "Always know what to do with your kids this Christmas.");
  const b =html.lastIndexOf("</body>");
  if (b < 0) return html;
  // Dec 7 2026: the header styles and the rtt-hn class are in place before the header is drawn (the style in <head>, the
  // class on <html>), so the header never changes shape while the page is on screen. The script stays at the end.
  const st = HN_HTML.indexOf("</style>") + 8, css = HN_HTML.slice(0, st), js = HN_HTML.slice(st);
  let out = html.slice(0, b) + js + html.slice(b);
  if (TRAIN_NAV) out = trainBar(out, p);
  out = addHtmlClass(out, "rtt-hn");
  const h = out.indexOf("</head>");
  return h > -1 ? out.slice(0, h) + css + out.slice(h) : css + out;
}
