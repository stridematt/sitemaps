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
      museum pages, which has ads), in the kids view, for Ad-Free pass holders, or on Our Story (the book's sales page).
   test/mediavine.test.mjs */

export const MV_HOME_SKIP = "(function(d){if(/^\\/?$/.test(location.pathname))return;var s=d.createElement('script');";
export const MV_HOME_ON = "(function(d){var s=d.createElement('script');";
const MV_TAG = "scripts.mediavine.com/tags/";

export const MV_JS = `<script data-cfasync="false" id="rtt-mv-js">(function(w,d){
var H=d.documentElement,P=location.pathname.replace(/\\/+$/,"")||"/";
if(P==="/"||P==="/our-story")return;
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
var LIST=/^\\/(amtrak-routes-with-kids|dogs-on-trains|halloween-train-rides|thanksgiving-train-rides|merry-christmas-in-different-languages|merry-christmas\\/.+|whistle-stop|losing-a-parent|pain-of-losing-a-parent|dead-parents-club|holidays-without-parents|finding-home-again|parenting-without-parents|new-family-traditions|helping-children-with-grief)$/;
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
function heads(){if(!(LIST.test(P)||(/^\\/blog\\/[^\\/]+$/.test(P)&&!display())))return 0;
var o=root();if(!o)return 0;var r=o.r,GAP=Math.max(900,Math.round((w.innerHeight||800)*1.1)),top=y(r),last=top,made=0;
var ads=[].map.call(d.querySelectorAll("aside.rtt-ad,aside.rtt-vb"),y);
for(var i=0;i<o.h.length&&made<10;i++){var a=o.h[i];
while(a.parentElement&&a.parentElement!==r&&a.parentElement.firstElementChild===a&&!a.parentElement.matches("aside,nav,a,button,li,details"))a=a.parentElement;
var t=y(a);if(t-top<500||t-last<GAP||isAd(a.previousElementSibling))continue;
var near=false;for(var k=0;k<ads.length;k++)if(Math.abs(ads[k]-t)<GAP/2){near=true;break}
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
var done=0;function place(){if(off()||done)return;done=1;if(!cards())heads();edge()}
function obs(){try{var mo=new MutationObserver(function(rs){if(off())return;for(var i=0;i<rs.length;i++)for(var j=0;j<rs[i].addedNodes.length;j++){var x=rs[i].addedNodes[j];if(x.nodeType===1)tag(x)}});
mo.observe(d.body,{childList:true,subtree:true});setTimeout(function(){mo.disconnect()},45000)}catch(e){}}
function start(){if(off())return;tag();edge();obs()}
function later(){setTimeout(function(){tag();place()},1200)}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",start);else start();
if(d.readyState==="complete")later();else w.addEventListener("load",later);
})(window,document);</script>`;

export const MV_CSS = `<style id="rtt-mv-css">aside.rtt-ad.rtt-ad--mv{display:block;margin:0;padding:0;border:0;min-height:0;clear:both}aside.rtt-ad.rtt-ad--mv:not(:has(*)){height:0;overflow:hidden}html.rtt-adfree aside.rtt-ad--mv,html.rtt-kids-mode aside.rtt-ad--mv{display:none!important}</style>`;

export function mvInject(html, p) {
  let out = String(html);
  if (!out.includes("</body>")) return out;
  if (p === "/") {
    const i = out.indexOf(MV_HOME_SKIP);
    if (i > -1 && out.slice(i, i + 600).includes(MV_TAG)) out = out.slice(0, i) + MV_HOME_ON + out.slice(i + MV_HOME_SKIP.length);
    return out;
  }
  if (p === "/our-story" || out.includes('id="rtt-mv-js"')) return out;
  const h = out.indexOf("</head>"); if (h > 0) out = out.slice(0, h) + MV_CSS + out.slice(h);
  const b = out.lastIndexOf("</body>");
  return out.slice(0, b) + MV_JS + out.slice(b);
}
