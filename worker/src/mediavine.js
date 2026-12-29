import { MV_PRIVACY } from "./mediavine-privacy.js";
import { mvAnchor } from "./mv-anchor.js";
/* Dec 21 2026 (Matt: "make sure media vine is installed with at least 5 ad placements on every christmas eve church page"):
   church pages and Christmas Eve guides in the New York design carry their slots in the page (MV_SLOT in church-page.js). Every
   other /churches and /christmas-eve-services page (EVE) gets slots before its headings here: about 700px apart, then closer
   if that gives fewer than five. */
/* Dec 19 2026 (Matt, San Diego audit: the first ad sat between the header drawing and the first paragraph, so readers
   met an ad before any words): on a city guide, a Mediavine slot that ends up in front of the intro (p.rtt-post__lede)
   is moved to just after it, and after any family notes that follow it (p.rtt-fam, e.g. "Our top pick this year"). */
/* Dec 18 2026 (Matt: "make sure ... media vine is installed on all in the most engaging places? we go live with media vine on
   monday"): grief library posts (.rtt-post.flal) get the heading slots too, even though they already carry display ads; the
   spacing rule keeps every new slot a screen and a bit from those ads and from each other. No slot goes in front of a heading
   in the support box, the Light a candle card, or a crisis heading (988, crisis, "more than a hard day"). */
/* Dec 17 2026 (Matt: "i want media vine ads on it yes but we ar not launched yet, can it be set up so that they show when we
   launch?"): the Christmas grief hub (/christmas-grief) joins the grief library on LIST, so it gets slots before headings
   that stay empty until Mediavine fills them on launch day, like every other slot. A heading inside an element marked
   data-mv-skip never gets a slot in front of it; the hub marks its crisis support box and its Light a candle band. */
/* Mediavine ad targeting (Dec 13 2026). docs/mediavine.md

   Jacob DiBiase (Mediavine launch team), Dec 11: before launch Mediavine needs
   - their script on the homepage too (Matt, Dec 13: sticky units only there, the adhesion bar and the video player,
     no ads inside the homepage's content),
   - an mv-ad-slot class on the site's own in-content ad containers (aside.rtt-ad), and more containers on the top pages
     at about the density of /christmas-train-rides,
   - one wrapper with the class mv-dual-edge around each page's content sections, for Dual Edge ads (at least 728px wide
     on a computer, with margin on both sides),
   - the cookie banner at the top of the screen (cookiebar.js).

   What this file changes, on every page the Worker serves (siteDietOnly in index.js):

   1. The homepage. Mediavine's script wrapper sits in Squarespace's site-wide header code injection, and since Nov 24
      it returned at once on the homepage. The Worker takes that one check out of the served page, so the script loads
      on the homepage as well (still through the site's ad gate, rttAdGate). The homepage gets no mv-ad-slot and no
      mv-dual-edge, so Mediavine has only its sticky units there. If the block is edited in Squarespace the text stops
      matching and the homepage simply stays without Mediavine.

   2. A small script at the end of <body>, run before Rocket Loader's deferred scripts:
      - Every display ad container gets mv-ad-slot: an aside.rtt-ad with the "Advertisement" label or an AdSense <ins>,
        whether it is in the HTML or added later by the site's ad code (flow, city, hub, feed, fold, Christmas Live and
        explorer ads). The site's own cards that share the rtt-ad class are never tagged: the book, Prime, Audible and
        gift guide cards (rtt-ad--book, rtt-ad--gg, rtt-ad--lf, or a link with data-book-ad).
      - New Mediavine-only slots (aside.rtt-ad.rtt-ad--mv.mv-ad-slot) where Matt chose more ads (Dec 13): between event
        cards on pages whose cards carry almost no display ad (the city Christmas events pages, which have one display ad
        and a book or deal card after every 6 events): one slot 3 cards after each house card. On the train hubs (Amtrak
        with kids, Dogs on Trains, Halloween and Thanksgiving train rides), the Merry Christmas pages, Whistle Stop, the
        grief library (Matt: "also grief gets ads") and blog posts with no display ad yet: a slot before a heading every
        screen and a bit, at most 10. Empty slots take no room and show nothing until Mediavine fills them on launch day.
      - One mv-dual-edge wrapper: the page's own content container (the landing page <article>, the code block holding
        the post's .rtt-post sections, or the element holding the page's headings), checked on a computer screen to be
        728px or wider and narrower than the window.
      Tags go on as soon as the page is parsed (and on ads added later); new slots are placed 1.2 seconds after the page
      has loaded, once the site's own ad code has put its ads in, so they are spaced around them.
      Nothing is tagged or added on the homepage, on kids-facing pages (rttNoAds, apart from the grown-ups view of
      museum pages, which has ads), in the kids view, or for Ad-Free pass holders.
      Dec 14 2026 (Jacob: these two top pages had no mv-ad-slot; Matt: "Add ads to Our Story"): the organizer page
      (/christmas-events/organizer) and Our Story get slots before headings like the train hubs, and Our Story is no
      longer left out.
   test/mediavine.test.mjs */

export const MV_HOME_SKIP = "(function(d){if(/^\\/?$/.test(location.pathname))return;var s=d.createElement('script');";
export const MV_HOME_ON = "(function(d){var s=d.createElement('script');";
const MV_TAG = "scripts.mediavine.com/tags/";

/* Dec 21 2026 (Matt: "make sure that every page under /christmas-events has at least 5 mediavine slots in it and is serving
   ads"): fill(). Event pages had exactly 2 slots (the third came from header code that only runs while AdSense's script is
   on the page, so it went on Dec 18), and city, state and country pages with no event cards had 0 or 1. Every page under
   /christmas-events/ (the organizer page has its own six) is topped up to 5, or one per 1,800px on longer pages, at most
   10. Each new slot goes between two whole blocks, at the place farthest from every other ad: never in the first 500px,
   straight after the hero, between a heading and its text, or next to another ad. Off event pages it also looks inside tall blocks and the long
   one-column lists (regions on a country page, events on a weekend page), where a slot is a list row. test/mvevents.test.mjs */
export const MV_JS = `<script data-cfasync="false" id="rtt-mv-js">(function(w,d){
var H=d.documentElement,P=location.pathname.replace(/\\/+$/,"")||"/";
if(P==="/")return;
var MUS=/^\\/museums\\/[^\\/]+$/.test(P)||P==="/train-museums";
function off(){return (w.rttNoAds&&!MUS)||H.classList.contains("rtt-kids-mode")||H.classList.contains("rtt-adfree")}
var HOUSE=/\\brtt-ad--(book|gg|lf)\\b/;
function slot(a){if(a.classList.contains("mv-ad-slot")||HOUSE.test(a.className)||a.querySelector("[data-book-ad]"))return false;
return !!(a.classList.contains("rtt-ad--mv")||a.querySelector(".rtt-ad__label,ins.adsbygoogle")||/^Advertisement/.test(a.getAttribute("aria-label")||""))}
function tag(root){if(off())return;var l=(root||d).querySelectorAll?(root||d).querySelectorAll("aside.rtt-ad"):[];
if(root&&root.matches&&root.matches("aside.rtt-ad"))l=[root].concat([].slice.call(l));
for(var i=0;i<l.length;i++)if(slot(l[i]))l[i].classList.add("mv-ad-slot")}
function mk(){var a=d.createElement("aside");a.className="rtt-ad rtt-ad--mv mv-ad-slot";a.setAttribute("aria-label","Advertisement");return a}
function vis(e){return e.offsetHeight>0||e.getClientRects().length>0}
function y(e){return e.getBoundingClientRect().top+(w.scrollY||0)}
function isAd(e){return !!(e&&e.matches&&e.matches("aside.rtt-ad,aside.rtt-vb,.rtt-house-ad"))}
var LIST=/^\\/(our-story|amtrak-routes-with-kids|dogs-on-trains|halloween-train-rides|thanksgiving-train-rides|merry-christmas-in-different-languages|merry-christmas\\/.+|whistle-stop|losing-a-parent|christmas-grief|pain-of-losing-a-parent|dead-parents-club|holidays-without-parents|finding-home-again|parenting-without-parents|new-family-traditions|helping-children-with-grief)$/;
function display(){var n=0,l=d.querySelectorAll("aside.rtt-ad");for(var i=0;i<l.length;i++)if(slot(l[i])||l[i].classList.contains("mv-ad-slot"))n++;return n}
function cards(){var made=0,groups=[],seen=[],l=d.querySelectorAll("section.rtt-pe-ride");
for(var i=0;i<l.length;i++){var p=l[i].parentElement,k=seen.indexOf(p);if(k<0){seen.push(p);groups.push([])}groups[k<0?groups.length-1:k].push(l[i])}
for(var g=0;g<groups.length;g++){var c=groups[g],p=seen[g];if(c.length<6)continue;
var dn=[].filter.call(p.children,function(x){return x.matches("aside.rtt-ad")&&(x.classList.contains("mv-ad-slot")||slot(x))}).length;
if(c.length/(dn+1)<=8)continue;
var run=0;for(var j=0;j<c.length&&made<12;j++){var e=c[j],pv=e.previousElementSibling;
if(isAd(pv)&&!(pv.classList.contains("mv-ad-slot")))run=0;run++;
if(run%6===3&&j<c.length-1){var nx=e.nextElementSibling;if(!isAd(nx)){p.insertBefore(mk(),nx);made++}}}}
return made}
function root(){var h=[].filter.call(d.querySelectorAll("main h2,#page h2,article h2"),function(x){return vis(x)&&!x.closest("footer,header,nav,.rtt-ft,#rtt-kids,#rxp,aside,.rtt-pe-ride")});
if(!h.length)return null;var r=h[0].parentElement,need=Math.min(3,h.length);
while(r&&r!==d.body&&r.querySelectorAll("h2").length<need)r=r.parentElement;
if(!r||r===d.body)return null;
if(/\\brtt-post\\b/.test(r.className||"")&&r.parentElement&&r.parentElement.querySelectorAll(":scope > .rtt-post").length>1)r=r.parentElement;
return {r:r,h:h.filter(function(x){return r.contains(x)})}}
var CITY=!!d.querySelector("section.rtt-pe-ride");
var EVE=(w.rttEve||/^\\/(churches|christmas-eve-services)[a-z-]*(\\/.+)?$/.test(P))&&!d.querySelector(".cp.mv-dual-edge");
function heads(){if(EVE){var h=display(),n=h<16?headsIn(620,Math.min(8,16-h)):0;return h+n<5?n+headsIn(320,5-h-n):n}
return headsIn()}
function headsIn(gap,max){if(!(EVE||CITY||LIST.test(P)||(/^\\/blog\\/[^\\/]+$/.test(P)&&(!display()||d.querySelector(".rtt-post.flal")))))return 0;
var o=root();if(!o)return 0;var r=o.r,GAP=gap||Math.max(900,Math.round((w.innerHeight||800)*1.1)),top=y(r),last=top,made=0,NEAR=CITY?GAP:gap?gap-20:GAP/2,MAX=max||(CITY?6:10);
var ads=[].map.call(d.querySelectorAll("aside.rtt-ad,aside.rtt-vb"),y);
for(var i=0;i<o.h.length&&made<MAX;i++){var a=o.h[i];if(a.closest("[data-mv-skip],.rtt-post__box--support,.rtt-lc")||/\\b(988|crisis)\\b|more than a hard day/i.test(a.textContent))continue;
if(CITY){while(a.parentElement&&a.parentElement!==r)a=a.parentElement;if(a.matches("section.rtt-pe-ride"))continue}
else while(a.parentElement&&a.parentElement!==r&&a.parentElement.firstElementChild===a&&!a.parentElement.matches("aside,nav,a,button,li,details"))a=a.parentElement;
var t=y(a);if(t-top<500||t-last<GAP||isAd(a.previousElementSibling)||(EVE&&a.previousElementSibling&&/\\bhero\\b/.test(a.previousElementSibling.className)))continue;
var near=false;for(var k=0;k<ads.length;k++)if(Math.abs(ads[k]-t)<NEAR){near=true;break}
if(near)continue;a.parentElement.insertBefore(mk(),a);last=t;made++}
return made}
function edge(){if(d.querySelector(".mv-dual-edge"))return;var e=d.querySelector("article.rtt-lp");
if(!e){var ps=[].filter.call(d.querySelectorAll(".rtt-post"),function(x){return !x.parentElement.closest(".rtt-post")});
if(ps.length){e=ps[0].parentElement;while(e&&e!==d.body&&!ps.every(function(x){return e.contains(x)}))e=e.parentElement}}
if(!e||e===d.body){var o=root();e=o&&o.r}
if(!e||e===d.body)return;
var W=w.innerWidth||0;if(W>=1100){for(var n=0;n<4&&e.parentElement&&e.parentElement!==d.body&&e.getBoundingClientRect().width<728;n++)e=e.parentElement;
var bw=e.getBoundingClientRect().width;if(bw<728||bw>W-40)return}
e.classList.add("mv-dual-edge")}
function lede(){var L=d.querySelector("p.rtt-post__lede");if(!L||!L.parentElement)return;var q=L;while(q.nextElementSibling&&q.nextElementSibling.matches("p.rtt-fam"))q=q.nextElementSibling;
var l=L.parentElement.querySelectorAll(":scope>aside.rtt-ad--mv");for(var i=l.length-1;i>=0;i--)if(L.compareDocumentPosition(l[i])&2)q.parentElement.insertBefore(l[i],q.nextSibling)}
function fill(){if(!/^\\/christmas-events\\/.+/.test(P)||P==="/christmas-events/organizer")return 0;
var rv=d.getElementById("rvx"),o=rv?null:root(),r=rv||(o&&o.r);if(!r)return 0;
var HD=/^H[1-6]$/,LEAD=/\\b(rvx-hero|rtt-xh|rtt-post__lede|rtt-post__kicker|k)\\b/,LISTS="ul.rtt-rcs,ul.rtt-wk__list:not([data-wk-cap])",top=y(r),spots=[];
function blocks(p){return [].filter.call(p.children,function(e){return !/^(SCRIPT|STYLE|LINK|TEMPLATE|NOSCRIPT)$/.test(e.tagName)&&vis(e)})}
function look(p,deep){var k=blocks(p),li=p.tagName==="UL";for(var i=0;i<k.length;i++){var e=k[i],pv=k[i-1];
if(pv&&(li?i>2:!isAd(e)&&!isAd(pv)&&!HD.test(pv.tagName)&&!LEAD.test(pv.className||""))&&!e.closest("[data-mv-skip]")&&y(e)-top>=500)spots.push({e:e,li:li,s:li||HD.test(e.tagName)||/^(SECTION|ARTICLE)$/.test(e.tagName),y:y(e)});
if(rv||li||e.offsetHeight<1000)continue;
if(e.matches(LISTS)||(deep<2&&/^(SECTION|DIV)$/.test(e.tagName)&&w.getComputedStyle(e).display==="block"&&!e.matches("[data-mv-skip],[class*=faq]")&&!e.querySelector("form,iframe,[role=tablist]")))look(e,deep+1)}}
look(r,0);
var ads=[].filter.call(d.querySelectorAll("aside.rtt-ad,aside.rtt-vb,.rtt-house-ad"),vis).map(y);
var have=[].filter.call(d.querySelectorAll("aside.mv-ad-slot"),vis).length,want=Math.min(10,Math.max(5,Math.round(r.offsetHeight/1800))),picks=[];
function pass(strict,n,min){while(have+picks.length<n){var best=null,bd=min;for(var i=0;i<spots.length;i++){var s=spots[i],m=ads.length?1e9:1e6-s.y;if(strict&&!s.s)continue;for(var k=0;k<ads.length;k++)m=Math.min(m,Math.abs(ads[k]-s.y));if(m>bd){bd=m;best=s}}
if(!best)return;ads.push(best.y);picks.push(best)}}
pass(true,want,700);pass(true,5,320);pass(false,5,250);
picks.forEach(function(s){var n=mk();if(s.li){var l=d.createElement("li");l.className="rtt-mv-li";l.appendChild(n);n=l}s.e.parentElement.insertBefore(n,s.e)});return picks.length}
var done=0;function place(){if(off()||done)return;done=1;if(!cards()||CITY)heads();if(CITY)lede();fill();edge()}
function obs(){try{var mo=new MutationObserver(function(rs){if(off())return;for(var i=0;i<rs.length;i++)for(var j=0;j<rs[i].addedNodes.length;j++){var x=rs[i].addedNodes[j];if(x.nodeType===1)tag(x)}});
mo.observe(d.body,{childList:true,subtree:true});setTimeout(function(){mo.disconnect()},45000)}catch(e){}}
function start(){if(off())return;tag();if(CITY)lede();edge();obs()}
function later(){setTimeout(function(){tag();place()},1200)}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",start);else start();
if(d.readyState==="complete")later();else w.addEventListener("load",later);
})(window,document);</script>`;

export const MV_CSS = `<style id="rtt-mv-css">aside.rtt-ad.rtt-ad--mv{display:block;margin:0;padding:0;border:0;min-height:0;clear:both}aside.rtt-ad.rtt-ad--mv:not(:has(*)){height:0;overflow:hidden}li.rtt-mv-li{grid-column:1/-1;list-style:none;margin:0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important}li.rtt-mv-li:before{display:none!important}html.rtt-adfree li.rtt-mv-li,html.rtt-kids-mode li.rtt-mv-li,html.rtt-adfree aside.rtt-ad--mv,html.rtt-kids-mode aside.rtt-ad--mv{display:none!important}</style>`;

/* Jacob DiBiase's final pass (Dec 15 2026), four items.

   1. The organizer page. Slots before its headings (LIST) gave no slot on computers and one inside the sign-in card
      (#rod-signin) on phones. He asked for slots outside every card, between the page's sections, so an ad can center
      itself on any screen. The page is one Squarespace code block (#rod-wrap: the sign-in area #rod, then #rod-demo), so
      the Worker puts the slots in as the page is served: one between #rod and #rod-demo, and one before each of
      #rod-demo's main sections (six in all; none before the short calendar box, which sits right above the FAQ). Mediavine fills them in order and keeps its own spacing.
   2. Also there: the "Sample dashboard, example numbers" label is width:max-content and pushed the page sideways on
      phones 360px wide and under. It now stays inside its box and wraps.
   3. The GoHighLevel chat bubble (on Our Story, from that page's own code) sits bottom right, where Mediavine puts the
      adhesion ad and the video player. It draws itself inside its own shadow root, which Mediavine's CSS cannot reach,
      so a script puts a style inside it: 300px up from the bottom (Jacob's first option), only while ads can run.
   4. Ad-free pass holders. They already get no Mediavine at all: its script is added through rttAdGate, which never
      runs for a pass holder (html.rtt-adfree, from the pass check in the header code) or in the kids view of museum
      pages (html.rtt-kids-mode). As Jacob asked, body gets the class mv-ad-free whenever either is on, so Mediavine's
      targeting can stand down too. test/mediavine.test.mjs */
const MV_SLOT = '<aside class="rtt-ad rtt-ad--mv mv-ad-slot" aria-label="Advertisement"></aside>';
export const ORG_PATH = "/christmas-events/organizer";
export const ORG_BEFORE = [
  '<div class="rod rod-demo" id="rod-demo"',
  '<section class="rod-free"',
  '<section id="lye-proof"',
  '<section style="margin:0 0 22px" class="lye-sec rst" id="story"',
  '<div class="rod-demo__intro">',
  '<section class="rod-faq" id="organizer-faq"',
];
export const ORG_CSS = '<style id="rtt-org-mv">#rod-wrap>aside.rtt-ad--mv,#rod-demo>aside.rtt-ad--mv{width:100%;margin:0 auto;text-align:center}'
  + '#rod-demo .rod-demo__frame:before{max-width:calc(100% - 24px)!important;box-sizing:border-box!important;white-space:normal!important;text-align:center}</style>';
export function mvOrganizer(html, p) {
  let out = String(html);
  if (p !== ORG_PATH || out.includes('id="rtt-org-mv"')) return out;
  for (const m of ORG_BEFORE) {
    const i = out.indexOf(m);
    if (i > -1 && out.indexOf(m, i + 1) < 0) out = out.slice(0, i) + MV_SLOT + out.slice(i);
  }
  const h = out.indexOf("</head>"); if (h > 0) out = out.slice(0, h) + ORG_CSS + out.slice(h);
  return out;
}

/* Dec 21 2026 (Matt: the church update form gets the most traffic, "make sure this page has ads"; set up like the city
   guides). The form page had only the bottom banner: its body (.cevf) has no church cards or long sections for the
   site's slot scripts to work with. Two slots, outside the form so no ad sits by a field or the send button: one after
   the intro, as on the guides, and one after the questions. The first keeps its room so the form does not jump. */
export const CHF_PATH = "/update-christmas-eve-service", CHF_ADD = "/add-christmas-eve-service";
export const CHF_CSS = '<style id="rtt-chf-mv">.cevf>aside.rtt-ad.rtt-ad--mv{margin:26px 0!important;text-align:center}'
  + 'html:not(.rtt-adfree):not(.rtt-kids-mode) .cevf>aside.rtt-ad.rtt-chf-top{min-height:275px!important;margin:26px 0!important}</style>';
export function mvChurchForm(html, p) {
  const out = String(html || "");
  if ((p !== CHF_PATH && p !== CHF_ADD) || out.includes('id="rtt-chf-mv"')) return out;
  const root = out.indexOf('<div class="cevf"'), top = out.indexOf('<div id="cf-done"', root), faq = out.indexOf('<section class="faq"', top);
  const end = faq > 0 ? out.indexOf("</section>", faq) : -1, h = out.indexOf("</head>");
  if (root < 0 || top < 0 || end < 0 || h < 0 || h > root) return out;   // the page was rebuilt: leave it alone
  const slot = (c) => `<aside class="rtt-ad rtt-ad--mv mv-ad-slot${c}" aria-label="Advertisement"></aside>`, z = end + "</section>".length;
  return out.slice(0, h) + CHF_CSS + out.slice(h, top) + slot(" rtt-chf-top") + out.slice(top, z) + slot("") + out.slice(z);
}
/* Dec 23 2026 (Matt: "we need ads towards the top of the page at the most engaging part"): the Merry Christmas languages
   hub. Its first Mediavine slot was about 6,700px down, under the whole grid of language cards, because the site's slot
   scripts look for headings and the grid has none. Now: one slot between the quick answer and the language search, with
   its room kept so the search box does not jump, and slots in the grid between whole rows of cards, the first about 600px
   in, then a screen and a bit apart. The search and the region buttons hide cards, so a slot with little left above it
   steps aside then and two ads never meet. test/mediavine.test.mjs */
export const LH_PATH = "/merry-christmas-in-different-languages";
export const LH_CSS = '<style id="rtt-lh-mv">#mc-grid{grid-auto-flow:row dense}#mc-grid>aside.rtt-ad--mv{grid-column:1/-1;min-width:0;text-align:center}'
  + '#mc-grid>aside.rtt-lh-out{display:none!important}'
  + 'html:not(.rtt-adfree):not(.rtt-kids-mode) #rtt-mc-hub>aside.rtt-ad.rtt-lh-top{min-height:275px!important;margin:0 0 22px!important;text-align:center}</style>';
export const LH_JS = `<script data-cfasync="false" id="rtt-lh-js">(function(w,d){var g=d.getElementById("mc-grid"),H=d.documentElement;
if(!g||w.rttNoAds||H.classList.contains("rtt-adfree")||H.classList.contains("rtt-kids-mode"))return;
var c=[].slice.call(g.querySelectorAll(":scope>.mc-hc")),GAP=Math.max(900,Math.round((w.innerHeight||800)*1.1)),s=[],at=[],i;if(c.length<12)return;
var p=c.map(function(e){return e.offsetTop}),end=g.offsetTop+g.offsetHeight,last=g.offsetTop+600-GAP;
for(i=1;i<c.length&&at.length<18;i++)if(p[i]>p[i-1]&&p[i]-last>=GAP&&end-p[i]>=500&&c[i].previousElementSibling===c[i-1]){at.push(c[i]);last=p[i]}
at.forEach(function(e){var a=d.createElement("aside");a.className="rtt-ad rtt-ad--mv mv-ad-slot";a.setAttribute("aria-label","Advertisement");g.insertBefore(a,e);s.push(a)});
function fit(){var n=0,all=!c.some(function(e){return e.hidden}),cols=w.getComputedStyle(g).gridTemplateColumns.split(" ").length,k=g.children;
for(var j=0;j<k.length;j++){var e=k[j];if(s.indexOf(e)<0){if(!e.hidden)n++;continue}
var ok=all||n>=Math.max(6,cols*3);e.classList.toggle("rtt-lh-out",!ok);if(ok)n=0}}
var q=d.getElementById("mc-q");if(q)q.addEventListener("input",function(){setTimeout(fit,0)});
[].forEach.call(d.querySelectorAll(".mc-f"),function(b){b.addEventListener("click",function(){setTimeout(fit,0)})});
})(window,document);</script>`;
export function mvLangHub(html, p) {
  const out = String(html || "");
  if (p !== LH_PATH || out.includes('id="rtt-lh-mv"')) return out;
  const h = out.indexOf("</head>"), root = out.indexOf('id="rtt-mc-hub"'), top = out.indexOf('<div class="mc-hub-tools"', root);
  const none = out.indexOf('id="mc-none"', top), end = none > 0 ? out.lastIndexOf("<p", none) : -1;
  if (h < 0 || root < h || top < 0 || end < top) return out;   // the page was rebuilt: leave it alone
  return out.slice(0, h) + LH_CSS + out.slice(h, top) + MV_SLOT.replace('mv-ad-slot"', 'mv-ad-slot rtt-lh-top"') + out.slice(top, end) + LH_JS + out.slice(end);
}
/* Dec 23 2026 (Matt: "give each of the language pages the speed and ads upgrade"): the pages in /merry-christmas/<language>.
   Their first slot was before the first heading, under the table of contents (about 1,480px down on a phone). Now one
   slot sits right under the "Hear it" card, the part people use most, with its room kept; the slots before headings
   (heads) space themselves from it. test/mediavine.test.mjs */
export const LP_RE = /^\/merry-christmas\/[a-z0-9-]+$/;
export const LP_CSS = '<style id="rtt-lgp-mv">html:not(.rtt-adfree):not(.rtt-kids-mode) .rtt-mc>aside.rtt-ad.rtt-lgp-top{min-height:275px!important;margin:0 0 26px!important;text-align:center}</style>';
export function mvLangPage(html, p) {
  const out = String(html || "");
  if (!LP_RE.test(p) || out.includes('id="rtt-lgp-mv"')) return out;
  const h = out.indexOf("</head>"), root = out.indexOf('id="rtt-post-merry-christmas-'), hero = out.indexOf('class="mc-hero', root), tl = out.indexOf('<div class="rtt-post__tldr"', hero);
  if (h < 0 || root < h || hero < 0 || tl < 0) return out;   // the page was rebuilt: leave it alone
  return out.slice(0, h) + LP_CSS + out.slice(h, tl) + MV_SLOT.replace('mv-ad-slot"', 'mv-ad-slot rtt-lgp-top"') + out.slice(tl);
}
/* 5. Mediavine's privacy policy language (launch checklist), placed on /privacy under "Third-party sites and services",
      before "Our email list", with a line in the page's contents list. */
export const PP_BEFORE = '<h2 id="email">';
export const PP_TOC = '<li><a href="#email">';
export function mvPrivacy(html, p) {
  let out = String(html);
  if (p !== "/privacy" || out.includes('id="mediavine"')) return out;
  const i = out.indexOf(PP_BEFORE);
  if (i < 0 || out.indexOf(PP_BEFORE, i + 1) > -1) return out;
  out = out.slice(0, i) + '<div id="mediavine" class="rtt-mv-pp">' + MV_PRIVACY + "</div>\n\n    " + out.slice(i);
  const t = out.indexOf(PP_TOC);
  if (t > -1) out = out.slice(0, t) + '<li><a href="#mediavine">Advertising (Mediavine)</a></li>' + out.slice(t);
  return out;
}
export const MV_AF = `<script id="rtt-mv-af">(function(w,d){var H=d.documentElement;
function no(){return H.classList.contains("rtt-adfree")||H.classList.contains("rtt-kids-mode")}
function chat(){var c=d.querySelector("chat-widget"),r=c&&c.shadowRoot;if(!r)return;if(no())c.removeAttribute("data-rtt-mv");else c.setAttribute("data-rtt-mv","");if(!r.getElementById("rtt-mv-chat")){var s=d.createElement("style");s.id="rtt-mv-chat";s.textContent=":host([data-rtt-mv]) .lc_text-widget,:host([data-rtt-mv]) .lc_text-widget--bubble{bottom:300px!important}";r.appendChild(s)}}
function sync(){if(d.body)d.body.classList.toggle("mv-ad-free",no());chat()}
try{new MutationObserver(sync).observe(H,{attributes:true,attributeFilter:["class"]})}catch(e){}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",sync);else sync();
var n=0,t=setInterval(function(){sync();var c=d.querySelector("chat-widget");if((c&&c.shadowRoot&&c.shadowRoot.getElementById("rtt-mv-chat"))||++n>60)clearInterval(t)},500);
})(window,document);</script>`;

/* Dec 18 2026 (Matt: "disable ads on the 27 christmas train pages", https://help.mediavine.com/disable-ads-on-specific-pages):
   the 27 Christmas train ride pages that the Google Ads train campaigns send people to show no Mediavine ads. The code is
   the one Mediavine's dashboard made (Settings, Disable Ads, All Ads: Disable), one per page as Mediavine asks. It ends
   on Feb 16 2027 (the dashboard's 60 day default); to change that, make a new code there and replace MV_OFF_DIV.
   These pages also get none of the site's own Mediavine slot tagging (no rtt-mv-js), so nothing is set up for an ad.
   test/mediavine.test.mjs */
export const MV_OFF_DIV = '<div id="mediavine-settings" data-blocklist-all="1" data-expires-at="2027-02-16"></div>';
export const MV_OFF_PATHS = new Set([
  "/christmas-train-rides/alabama/christmas-at-the-station-calera",
  "/christmas-train-rides/arizona/holiday-hoedown-christmas-train-cottonwood",
  "/christmas-train-rides/arizona/polar-express-train-ride-williams",
  "/christmas-train-rides/arkansas/holiday-express-pajama-train-springdale",
  "/christmas-train-rides/california/holiday-lights-train-ride-los-angeles",
  "/christmas-train-rides/california/santa-cruz-holiday-lights-train",
  "/christmas-train-rides/california/new-years-holiday-lights-train-santa-cruz",
  "/christmas-train-rides/colorado/holiday-express-leadville",
  "/christmas-train-rides/connecticut/northern-lights-limited-thomaston",
  "/christmas-train-rides/connecticut/santa-express-thomaston",
  "/christmas-train-rides/delaware/holiday-lights-express-wilmington",
  "/christmas-train-rides/florida/santa-express-sebring",
  "/christmas-train-rides/georgia/cordele-holiday-train",
  "/christmas-train-rides/minnesota/santas-train-shop-st-paul",
  "/christmas-train-rides/missouri/monett-holiday-express",
  "/christmas-train-rides/new-hampshire/santa-express-lincoln",
  "/christmas-train-rides/new-jersey/seashore-lines-santa-express-richland-and-tuckahoe",
  "/christmas-train-rides/new-jersey/woodstown-central-railroad-christmas-trains",
  "/christmas-train-rides/new-york/candy-cane-express-corinth",
  "/christmas-train-rides/new-york/polar-express-train-ride-utica",
  "/christmas-train-rides/ohio/north-pole-express-lebanon",
  "/christmas-train-rides/ohio/santa-train-mount-perry",
  "/christmas-train-rides/oregon/candy-cane-express-garibaldi",
  "/christmas-train-rides/oregon/holiday-express-portland",
  "/christmas-train-rides/pennsylvania/santa-express-williamsport",
  "/christmas-train-rides/tennessee/holiday-lights-train-chattanooga",
  "/christmas-train-rides/tennessee/santas-hiwassee-holiday-delano"
]);
export function mvOff(html, p) {
  let out = String(html);
  if (!MV_OFF_PATHS.has(p) || out.includes('id="mediavine-settings"')) return out;
  const m = out.match(/<body\b[^>]*>/i);
  if (!m) return out;
  const i = m.index + m[0].length;
  return out.slice(0, i) + MV_OFF_DIV + out.slice(i);
}

/* Dec 18 2026 (Matt: "can we remove all house ads from these pages? we just went live with mediavine and i want to optimize
   the city guides for mediavine"). City guides are the pages with event cards (section.rtt-pe-ride, as the page is served).
   The site's own promos there come from Squarespace code injection: Amazon book, Prime, Audible and gift guide cards at
   the top and between events (rtt-ad--book, --gg, --gift, --lf, and the old AdSense city slots, rtt-ad--city), the house
   banner slot (rtt-ad--x), the Rally Shop keepsake card (rtt-gift), the sticky book bar (rtt-sticky) and the house promos
   (.rtt-house). On city guides:
   - each card that sat in an ad position (top or between events) becomes an empty Mediavine slot, so the ad spacing the
     page had stays and Mediavine fills it (none goes right next to another Mediavine slot; that one is just taken out),
   - the banner slot, the Rally Shop card, the sticky book bar and the house promos are taken out,
   - a style hides all of them from the first paint, so nothing flashes or jumps.
   Code injection is untouched. Since Dec 29 2026 every other page is without house ads too (MV_NOHOUSE_ALL, below).
   test/nohouse.test.mjs */
export const MV_NOHOUSE = `<style id="rtt-mv-nohouse">aside.rtt-ad--book,aside.rtt-ad--gg,aside.rtt-ad--gift,aside.rtt-ad--lf,aside.rtt-ad--city:not(.rtt-ad--mv),aside.rtt-ad--x,aside.rtt-gift,aside.rtt-sticky,.rtt-house{display:none!important}</style>
<script data-cfasync="false" id="rtt-mv-nohouse-js">(function(w,d){
var SWAP="aside.rtt-ad--book,aside.rtt-ad--gg,aside.rtt-ad--gift,aside.rtt-ad--lf,aside.rtt-ad--city",DROP="aside.rtt-ad--x,aside.rtt-gift,aside.rtt-sticky,.rtt-house",q=0;
function mv(e){return !!(e&&e.matches&&e.matches("aside.rtt-ad--mv"))}
function mk(){var a=d.createElement("aside");a.className="rtt-ad rtt-ad--mv mv-ad-slot";a.setAttribute("aria-label","Advertisement");return a}
function sweep(){q=0;var l=d.querySelectorAll(DROP),i;for(i=0;i<l.length;i++)l[i].remove();
l=d.querySelectorAll(SWAP);for(i=0;i<l.length;i++){var e=l[i];if(mv(e))continue;
if(mv(e.previousElementSibling)||mv(e.nextElementSibling))e.remove();else e.replaceWith(mk())}}
sweep();try{var mo=new MutationObserver(function(){if(!q){q=1;(w.requestAnimationFrame||setTimeout)(sweep)}});mo.observe(d.documentElement,{childList:true,subtree:true});setTimeout(function(){mo.disconnect();sweep()},60000)}catch(e){}
})(window,document);</script>`;
/* Dec 29 2026 (Matt: "I want all house ads removed from the site ... and all of those ad slots replaced with mediavine ads"):
   every page now, not only the city guides. The scripts that drew the house ads (the rally-house-ad banner, the Amazon
   cards between events and on event pages, the house promos) are left out of every page by SITE_DIET in index.js, so on
   the other pages nothing arrives late and MV_NOHOUSE_ALL needs no observer: it clears what is written in the page itself
   (the gift pick on event pages, .rvx-gift) once the page is parsed, before place() spaces the new slots, and puts a
   Mediavine slot where a card sat. The homepage, the ad-free page and the train pages with ads off get the style alone.
   test/nohouse.test.mjs */
const HOUSE_SWAP = "aside.rtt-ad--book,aside.rtt-ad--gg,aside.rtt-ad--gift,aside.rtt-ad--lf,.rvx-gift";
const HOUSE_DROP = "aside.rtt-gift,aside.rtt-sticky,.rtt-house,.rtt-house-ad,.rtt-ad-gifts";
export const MV_NOHOUSE_CSS = `<style id="rtt-mv-nohouse">${HOUSE_SWAP},${HOUSE_DROP}{display:none!important}</style>`;
export const MV_NOHOUSE_ALL = `<script data-cfasync="false" id="rtt-mv-nohouse-js">(function(w,d){
function mv(e){return !!(e&&e.matches&&e.matches("aside.mv-ad-slot,aside.rtt-ad--mv"))}
function sweep(){[].forEach.call(d.querySelectorAll("${HOUSE_DROP}"),function(e){e.remove()});
[].forEach.call(d.querySelectorAll("${HOUSE_SWAP}"),function(e){if(mv(e.previousElementSibling)||mv(e.nextElementSibling))return e.remove();
var a=d.createElement("aside");a.className="rtt-ad rtt-ad--mv mv-ad-slot";a.setAttribute("aria-label","Advertisement");e.replaceWith(a)})}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",sweep);else sweep();
})(window,document);</script>`;
// A page's own copy of the banner (Christmas Live had one in its page header code): the script tag that asks the
// rally-house-ad Worker for it, and the style that kept 344 to 600px free under the top ad until it came.
const HOUSE_TAG = /<script\b[^>]*\bsrc=["'][^"']*(?:\/\/rally-house-ad\.|\/img\/book\/js\/ad\.js)[^"']*["'][^>]*>\s*<\/script>/gi;
const HOUSE_GAP = /<style\b[^>]*>(?:(?!<\/style>)[\s\S])*?aside\.rtt-ad--f?top:not\(\.rtt-ha-in\)(?:(?!<\/style>)[\s\S])*<\/style>/gi;
export function mvNoHouse(html, p = "") {
  let out = String(html);
  if (out.includes("rally-house-ad.") || out.includes("/img/book/js/ad.js")) out = out.replace(HOUSE_TAG, "");
  if (out.includes(":not(.rtt-ha-in)")) out = out.replace(HOUSE_GAP, "");
  if (out.includes('id="rtt-mv-nohouse"')) return out;
  const h = out.indexOf("</head>"), b = out.indexOf("<body");
  if (h < 0 || b < 0) return out;
  const be = out.indexOf(">", b) + 1, guide = out.includes('<section class="rtt-pe-ride');
  let [css, js] = MV_NOHOUSE.split("\n<script"); js = "<script" + js;
  if (!guide) { css = MV_NOHOUSE_CSS; js = p === "/" || p === "/ad-free" || MV_OFF_PATHS.has(p) ? "" : MV_NOHOUSE_ALL; }
  out = out.slice(0, be) + js + out.slice(be);
  return out.slice(0, h) + css + out.slice(h);
}

export function mvInject(html, p) {
  let out = fcOnce(String(html));   // Dec 14 2026: the consent library once (fcOnce, below)
  if (!out.includes("</body>")) return out;
  if (!out.includes('id="rtt-mv-af"')) { const h = out.indexOf("</head>"); if (h > 0) out = out.slice(0, h) + MV_AF + out.slice(h); }
  out = mvNoHouse(mvPrivacy(mvLangPage(mvLangHub(mvChurchForm(mvOrganizer(out, p), p), p), p), p), p);   // no house ads: city guides Dec 18 2026, every page Dec 29
  if (MV_OFF_PATHS.has(p)) return mvOff(out, p);   // Dec 18 2026: no Mediavine ads on the 27 advertised train pages
  if (p === "/") {
    const i = out.indexOf(MV_HOME_SKIP);
    if (i > -1 && out.slice(i, i + 600).includes(MV_TAG)) out = out.slice(0, i) + MV_HOME_ON + out.slice(i + MV_HOME_SKIP.length);
    return out;
  }
  if (out.includes('id="rtt-mv-js"')) return out;
  const h = out.indexOf("</head>"); if (h > 0) out = out.slice(0, h) + MV_CSS + out.slice(h);
  const b = out.lastIndexOf("</body>");
  return mvAnchor(out.slice(0, b) + MV_JS + out.slice(b));   // Dec 18 2026: floating bars keep clear of Mediavine's bottom banner (mv-anchor.js)
}

/* ads.txt (Dec 13 2026, Matt: "yes" to serving Mediavine's file plus our AdSense line).
   www.rallytakesthetrain.com/ads.txt was Squarespace's copy: one line (AdSense) and served through a 301 to an http
   address, which ads.txt checkers count as an error. Mediavine's 154 lines were missing, so their partners could not
   bid. The Worker now answers /ads.txt itself, with a 200: Mediavine's live file (fetched at most once an hour, so every
   partner they add can bid from that day), then our own lines (AdSense, while it still runs). Mediavine says a plain
   redirect to their file would drop any line of our own, so this is the "host it yourself" route, kept current.
   If Mediavine cannot be reached, the last good copy is served (saved for 30 days); with no copy at all, our own lines.
   Once AdSense is gone, ADS_OWN can be emptied. test/mediavine.test.mjs */
export const ADS_MV_URL = "https://adstxt.mediavine.com/sites/4bff0fb2-a698-49a5-80ea-29625fc57ea4/ads.txt";
export const ADS_OWN = ["google.com, pub-9969492367151468, DIRECT, f08c47fec0942fa0"];
const ADS_KEY = "https://rtt-hreflang.internal/ads.txt";
const norm = (l) => l.split("#")[0].replace(/\s+/g, "").toLowerCase();
export function looksLikeMvAds(t) {
  return typeof t === "string" && /managerdomain=mediavine\.com/i.test(t) && t.split("\n").filter((l) => /^[a-z0-9.-]+\.[a-z]+\s*,/i.test(l)).length >= 20;
}
export function adsTxtMerge(mv, own = ADS_OWN) {
  const base = String(mv || "").replace(/\r\n?/g, "\n").replace(/\s+$/, "");
  const have = new Set(base.split("\n").map(norm).filter(Boolean));
  const add = own.filter((l) => !have.has(norm(l)));
  if (!add.length) return base + "\n";
  return (base ? base + "\n\n" : "") + "# Rally Takes the Train: our own lines\n" + add.join("\n") + "\n";
}
export async function serveAdsTxt(request, ctx) {
  const headers = { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600", "access-control-allow-origin": "*" };
  let mv = null, from = "mediavine";
  try {
    const r = await fetch(ADS_MV_URL, { cf: { cacheTtl: 3600, cacheEverything: true } });
    if (r.ok) { const t = await r.text(); if (looksLikeMvAds(t)) mv = t; }
  } catch (e) {}
  if (mv) {
    try { ctx && ctx.waitUntil && ctx.waitUntil(caches.default.put(ADS_KEY, new Response(mv, { headers: { "cache-control": "public, max-age=2592000" } })).catch(() => {})); } catch (e) {}
  } else {
    from = "saved";
    try { const s = await caches.default.match(ADS_KEY); if (s) mv = await s.text(); } catch (e) {}
    if (!mv) from = "own";
  }
  const body = adsTxtMerge(mv || "", ADS_OWN);
  return new Response(request.method === "HEAD" ? null : body, { headers: { ...headers, "x-rtt-ads": from } });
}

/* Google's consent and messaging library (Funding Choices) loaded twice (Dec 14 2026, Matt: "Fix the double consent
   script now"). The site's ad-blocking recovery tag (Squarespace header code injection, "Ad-blocking recovery v1",
   Nov 29: the "Make it magical for $1" message) loaded fundingchoicesmessages.google.com/i/pub-<id>?ers=1, and AdSense's
   own adsbygoogle.js loads the same library again (/i/ca-pub-<id>) for its privacy messages: two 70 KB downloads and
   about 15 requests on every ad page. The recovery tag is only needed when an ad blocker stopped adsbygoogle.js (then
   AdSense's copy never loads). So the Worker makes the tag wait: if adsbygoogle.js loads and runs, the tag is skipped;
   if it is blocked (error, or never runs) the tag loads as before; a page with no AdSense script loads it after 6 s
   as before. Still only through rttAdGate. If the block in Squarespace changes, the text stops matching and the page
   keeps its old behaviour. When Mediavine launches and AdSense comes out, remove the recovery block in Squarespace
   (Mediavine has its own ad block recovery, switched on in its dashboard). test/mediavine.test.mjs */
export const FC_LOAD_OLD = "if(typeof w.rttAdGate==='function')w.rttAdGate(load);";
export const FC_LOAD_NEW = "if(typeof w.rttAdGate==='function')w.rttAdGate(function(){var done=0,n=0;function go(){if(!done){done=1;load()}}function ran(){return !!(w.adsbygoogle&&w.adsbygoogle.loaded===true)}function ads(e){var t=e&&e.target;return !!(t&&t.tagName==='SCRIPT'&&/adsbygoogle\\.js/.test(t.src||''))}"
  + "d.addEventListener('error',function(e){if(ads(e))go()},true);d.addEventListener('load',function(e){if(ads(e))setTimeout(function(){if(ran())done=1;else go()},400)},true);"
  + "(function look(){if(done)return;if(ran()){done=1;return}if(d.querySelector('script[src*=\"adsbygoogle.js\"]')){if((n+=250)>=8000)return go()}else if((n+=250)>=6000)return go();setTimeout(look,250)})()});";
export function fcOnce(html) {
  const s = String(html), i = s.indexOf(FC_LOAD_OLD);
  if (i < 0 || !s.slice(Math.max(0, i - 1500), i).includes("data-rtt-fc")) return s;
  return s.slice(0, i) + FC_LOAD_NEW + s.slice(i + FC_LOAD_OLD.length);
}
