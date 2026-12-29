// Dec 29 2026 (Matt: "Can we make the hero section more epic? should we move the search bar near where the buttons are so
// it's a landing page and everything on the site can be unlocked from the search"): the home page opens on Leslie Dunn's whole
// cover painting, edge to edge, with the red train and Rally in its window (the old hero washed the train out and laid
// the book cover over it), and the site search is in the hero. The search is the header's own (sitesearch.js, through
// [data-rtt-ss-open], how: home_hero); the header's copy steps aside while the hero's is on screen and comes back on scroll.
// Runs last on "/". Off switch: HOME_EPIC_ON (the hero before this one is back).
import { RIDES_URL, BOOK_URL } from "./hometrains.js";
import { htmlClass } from "./sitesearch.js";
export const HOME_EPIC_ON = true;
const ART = "/img/book/image/fetch/f_auto,q_auto,c_limit,w_1500/https%3A%2F%2Fimages.squarespace-cdn.com%2Fcontent%2Fv1%2F6219161966192064132104f7%2F3bd0d064-2ab9-4f83-bda9-2819ad8db062%2FRally%2BTakes%2Bthe%2BTrain%2BHeader.png";
const GLASS = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>';
const CSS = `<style id="rtt-rhx-css">
.page-section:has(.rhx){overflow-x:clip;min-height:0!important;padding-bottom:0!important}
.page-section:has(.rhx) .content-wrapper{max-width:none!important;padding-left:0!important;padding-right:0!important;padding-bottom:0!important}
.page-section:has(.rhx) .content{width:100%!important}
.page-section:has(.rhx) .fluid-engine{display:block!important}
.page-section:has(.rhx) :is(.sqs-block,.fe-block){padding:0!important;margin:0!important}
.rhx,.rhx *{box-sizing:border-box}
.rhx{--ink:#2b2622;--paper:255,253,247;position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;min-height:clamp(600px,calc(100svh - 111px),1560px);background:#e3eff4;color:var(--ink);font-family:"Nunito",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
.rhx__art{position:absolute;inset:0;z-index:-2;overflow:hidden}
.rhx__art img{display:block;width:100%;height:100%;max-width:none;object-fit:cover;object-position:100% 62%;transform-origin:80% 62%;animation:rhx-in 7s cubic-bezier(.16,.8,.24,1) both}
.rhx::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(ellipse 44% 78% at 27% 50%,rgba(var(--paper),.95) 0,rgba(var(--paper),.9) 42%,rgba(var(--paper),.55) 70%,rgba(var(--paper),0) 100%)}
@keyframes rhx-in{from{transform:scale(1.08)}to{transform:none}}
@keyframes rhx-up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.rhx__in{width:100%;max-width:2360px;margin:0 auto;padding:44px clamp(28px,6vw,120px) 52px}
.rhx__copy{width:min(100%,clamp(520px,44vw,1060px))}
.rhx h1{margin:0;font-family:"Fraunces",Georgia,serif;font-weight:600;color:var(--ink)}
.rhx__k{display:block;margin:0 0 14px;font-size:clamp(20px,1.6vw,40px);font-style:italic;font-weight:500;line-height:1.2;color:#a5382f}
.rhx__h{display:block;font-size:clamp(46px,5.4vw,146px);line-height:.98;letter-spacing:-.025em;text-wrap:balance}
.rhx__l{margin:24px 0 0!important;max-width:30em;font-size:clamp(21px,1.6vw,38px)!important;line-height:1.45!important;font-weight:600!important;color:var(--ink)!important;text-wrap:pretty}
.rhx__q{position:relative;display:flex;align-items:center;gap:14px;width:100%;max-width:clamp(620px,36vw,1080px);min-height:clamp(78px,4vw,112px);margin:32px 0 0;padding:0 10px 0 clamp(24px,1.6vw,40px);border:2px solid #fff;border-radius:999px;background:#fff;color:var(--ink);font:700 clamp(19px,1.35vw,32px)/1.2 "Nunito",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:left;cursor:pointer;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent;box-shadow:0 0 0 1px rgba(43,38,34,.1),0 26px 50px -22px rgba(43,38,34,.55);transition:box-shadow .2s,transform .2s}
.rhx__q:hover{transform:translateY(-1px);box-shadow:0 0 0 2px rgba(184,68,58,.55),0 30px 54px -22px rgba(43,38,34,.6)}
.rhx__q:focus-visible{outline:3px solid #b8443a;outline-offset:4px}
.rhx__q svg{flex:none;width:clamp(26px,1.6vw,38px);height:clamp(26px,1.6vw,38px);color:#b8443a}
.rhx__qt{flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:#4f4640}
.rhx__qs{display:none}
.rhx__qb{flex:none;display:inline-flex;align-items:center;min-height:clamp(58px,3vw,88px);padding:0 clamp(32px,2.1vw,56px);border-radius:999px;background:#ee7b6c;color:var(--ink);font-weight:800;font-size:clamp(19px,1.35vw,32px)}
.rhx__q:hover .rhx__qb{background:#e0665b}
.rhx__go{display:flex;flex-wrap:wrap;gap:clamp(14px,.9vw,22px);margin:clamp(22px,1.4vw,34px) 0 0}
.rhx__go a{display:inline-flex;align-items:center;justify-content:center;min-height:clamp(66px,3.3vw,96px);padding:0 clamp(34px,2.2vw,60px);border-radius:999px;border:2.5px solid var(--ink);font-size:clamp(20px,1.4vw,33px);font-weight:800;line-height:1.2;text-decoration:none!important;transition:background .18s,color .18s}
.rhx__go .rhx__a{background:var(--ink);color:#fffdf7!important}.rhx__go .rhx__a:hover{background:#46403a}
.rhx__go .rhx__b{background:#fffdf7;color:var(--ink)!important}.rhx__go .rhx__b:hover{background:#fff}
.rhx a:focus-visible{outline:3px solid #b8443a;outline-offset:3px}
.rhx__more{margin:clamp(22px,1.4vw,34px) 0 0!important;font-size:clamp(18px,1.2vw,28px)!important;line-height:1.9!important;color:#4a423c!important}
.rhx__more a{display:inline-block;margin-right:clamp(20px,1.4vw,36px);font-weight:800;color:var(--ink)!important;text-decoration:underline 1.5px;text-underline-offset:5px;text-decoration-color:rgba(184,68,58,.6)}
.rhx__more a:hover{color:#a5382f!important}
.rhx__copy>*{animation:rhx-up .7s cubic-bezier(.2,.7,.2,1) both}.rhx__copy>:nth-child(2){animation-delay:.06s}.rhx__copy>:nth-child(3){animation-delay:.12s}.rhx__copy>:nth-child(n+4){animation-delay:.18s}
.rtt-ss-btn{transition:opacity .2s,visibility .2s,border-color .15s,box-shadow .15s}
html.rhx-top #header .rtt-ss-btn{opacity:0;visibility:hidden;pointer-events:none}
@media (min-width:861px) and (max-height:760px){.rhx__in{padding-top:28px;padding-bottom:32px}.rhx__h{font-size:clamp(42px,4.8vw,72px)}.rhx__l{margin-top:16px!important}.rhx__q{margin-top:20px;min-height:70px}.rhx__qb{min-height:50px}.rhx__go{margin-top:16px}.rhx__go a{min-height:60px}.rhx__more{margin-top:14px!important}}
@media (max-width:860px){
.rhx{display:block;min-height:0;background:#fbf5ea}
.rhx::before{display:none}
.rhx__art{position:relative;inset:auto;height:clamp(210px,31svh,320px)}
.rhx__art img{object-position:97% 60%;transform-origin:60% 60%}
.rhx__art::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:34%;background:linear-gradient(180deg,rgba(251,245,234,0),#fbf5ea)}
.rhx__in{padding:4px 22px 40px}
.rhx__copy{width:100%}
.rhx__k{margin-bottom:8px;font-size:19px}
.rhx__h{font-size:clamp(38px,11.2vw,60px);line-height:1}
.rhx__l{margin-top:14px!important;font-size:19px!important;line-height:1.45!important}
.rhx__q{max-width:none;min-height:68px;margin-top:20px;padding:0 7px 0 18px;gap:10px;font-size:18px}
.rhx__qb{min-height:54px;padding:0 20px;font-size:18px}
.rhx__ql{display:none}.rhx__qs{display:inline}
.rhx__go{gap:12px;margin-top:14px}.rhx__go a{flex:1 1 220px;min-height:62px;padding:0 18px;font-size:19px;text-align:center;white-space:nowrap}
.rhx__more{margin-top:16px!important;font-size:18px!important}.rhx__more a{padding:6px 0}}
@media (prefers-reduced-motion:reduce){.rhx__art img,.rhx__copy>*{animation:none}.rhx__q{transition:none}}
</style>`;
const HERO = `<div class="rhx">
  <div class="rhx__art"><img src="${ART}" width="1148" height="498" fetchpriority="high" decoding="async" alt="Watercolor by Leslie Dunn: a red train rounds the coast above the ocean, with Rally the corgi smiling from its window"></div>
  <div class="rhx__in"><div class="rhx__copy">
    <h1><span class="rhx__k">Rally Takes the Train</span> <span class="rhx__h">Real train experiences for families</span></h1>
    <p class="rhx__l">Find train rides near you, visit real train museums, and plan train experiences with your kids. A platform inspired by the children&rsquo;s picture book Rally Takes The Train.</p>
    <button type="button" class="rhx__q" aria-haspopup="dialog" data-rtt-ss-open data-rtt-ss-how="home_hero" data-rtt-ss-q="" aria-label="Search trains, museums and cities">${GLASS}<span class="rhx__qt"><span class="rhx__ql">Search a town, a train or a museum</span><span class="rhx__qs">Town or museum</span></span><span class="rhx__qb" aria-hidden="true">Search</span></button>
    <div class="rhx__go"><a class="rhx__a" href="${RIDES_URL}">Find train experiences</a><a class="rhx__b" href="${BOOK_URL}">Get The Book</a></div>
    <p class="rhx__more"><a href="/train-museums">Train museums</a> <a href="/amtrak-routes-with-kids">Amtrak with kids</a> <a href="/train-trips-with-kids">Train trips with kids</a></p>
  </div></div>
</div>`;
// the header's search comes back when the hero's has scrolled away
const JS = `<script id="rtt-rhx-js">(function(){var q=document.querySelector(".rhx__q"),c=document.documentElement.classList;if(!q||!window.IntersectionObserver){c.remove("rhx-top");return}new IntersectionObserver(function(e){c.toggle("rhx-top",e[e.length-1].isIntersecting)},{rootMargin:"-90px 0px 0px 0px"}).observe(q)})();</script>`;

export function homeEpic(html, on = HOME_EPIC_ON) {
  const src = String(html || "");
  if (!on || src.includes('id="rtt-rhx-css"')) return src;
  const a = src.indexOf('<div class="rh-hero rtt-panel"'); if (a < 0) return src;
  // the end of the old hero: count its divs
  const re = /<div\b|<\/div>/g; re.lastIndex = a; let deep = 0, b = -1, m;
  while ((m = re.exec(src))) { deep += m[0][1] === "/" ? -1 : 1; if (!deep) { b = m.index + 6; break; } }
  const k = src.indexOf("</head>"); if (b < 0 || k < 0 || k > a) return src;
  const out = src.slice(0, k) + CSS + src.slice(k, a) + HERO + JS + src.slice(b);
  return htmlClass(out, "rhx-top").replace(/"speakable":\{"@type":"SpeakableSpecification","cssSelector":\[[^\]]*\]\}/, '"speakable":{"@type":"SpeakableSpecification","cssSelector":[".rhx h1",".rhx__l"]}');
}
