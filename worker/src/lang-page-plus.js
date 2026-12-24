/* Dec 23 2026 (Matt: "optimize all 103 language pages"): every /merry-christmas/<language>. Same content, more to do:

   - Greeting card at the top: Hear it, Slowly, Make a card, Copy it, and a star for "I can say it" (the same stars as the
     languages hub, kept in this browser). A star shows the count and the next language to learn.
   - "Other ways to say it": Hear and Make a card on each one, so there are Happy New Year cards too.
   - Around December 25 the line over the greeting tells whether it is Christmas there now (ZONES), and from December 26 to
     January 2 it points to the Happy New Year words.
   - The quiz ends with the next language, and "You are a Arabic Christmas star" is now "an Arabic".
   - Languages already starred are marked in "Say Merry Christmas in more languages".
   - Phones: "On this page" is one row to swipe, and the space above the greeting is smaller, so the greeting and the ad
     under it come sooner.
   The card maker, voices and clock are the hub's (src/lang-hub-plus.js). Off switch: PAGE_ON. test/langpageplus.test.mjs
   GA4: mc_hear {place: hero, slow, way}, mc_star, mc_next, and the hub's card events. */
import { UTIL_JS, WHEN_JS, CARD_JS, CARD_CSS, ZONES, SPK, ENV, STR } from "./lang-hub-plus.js";
export const PAGE_ON = true;
const PAGE = /^\/merry-christmas\/([a-z0-9-]+)$/;

export const PAGE_CSS = `<style id="rtt-lx-css">
.rtt-post.rtt-post.rtt-post.rtt-mc .mc-hero{position:relative}
.rtt-post.rtt-post.rtt-post.rtt-mc .mc-hero .mc-k{padding-right:58px}
.rtt-post.rtt-post.rtt-post.rtt-mc .mc-k .lx-dot{display:inline-block;width:9px;height:9px;margin-right:8px;border-radius:50%;background:#ff5a4d}
.rtt-post.rtt-post.rtt-post.rtt-mc .mc-k .lx-dot.soon{background:#ffc857}
.rtt-post.rtt-post.rtt-post.rtt-mc .mc-k a{color:inherit!important;text-decoration:underline;text-underline-offset:3px}
.rtt-post.rtt-post.rtt-post.rtt-mc .mc-k.lx-live{letter-spacing:.02em!important;text-transform:none!important;font-size:16px!important}
.rtt-post.rtt-post.rtt-post.rtt-mc .mc-btns .mc-btn svg{width:21px;height:21px;margin-right:7px;vertical-align:-5px}
.rtt-post.rtt-post.rtt-post.rtt-mc .mc-btns .mc-btn[hidden],.rtt-post.rtt-post.rtt-post.rtt-mc .lx-b[hidden]{display:none!important}
.rtt-post.rtt-post.rtt-post.rtt-mc .lx-w2{display:none}
.rtt-post.rtt-post.rtt-post.rtt-mc .lx-star{all:unset;box-sizing:border-box;cursor:pointer;position:absolute;top:14px;right:14px;z-index:4;display:flex;align-items:center;justify-content:center;width:50px;height:50px;border-radius:999px;border:2px solid rgba(255,255,255,.35);color:#ffc857;background:rgba(10,18,44,.5)}
.rtt-post.rtt-post.rtt-post.rtt-mc .lx-star svg{width:27px;height:27px;fill:none}
.rtt-post.rtt-post.rtt-post.rtt-mc .lx-star[aria-pressed=true] svg{fill:#ffc857}
.rtt-post.rtt-post.rtt-post.rtt-mc .lx-star:hover{border-color:#ffc857}
.rtt-post.rtt-post.rtt-post.rtt-mc :is(.lx-star,.lx-b,.lx-nx):focus-visible{outline:3px solid #ee7b6c;outline-offset:2px}
.rtt-post.rtt-post.rtt-post.rtt-mc .mc-hero .lx-say{position:relative;z-index:3;margin:14px 0 0!important;font-size:17px!important;line-height:1.45!important;color:#fff!important}
.rtt-post.rtt-post.rtt-post.rtt-mc .mc-hero .lx-say a{color:#ffd88a!important;font-weight:800;text-decoration:underline;text-underline-offset:3px}
.rtt-post.rtt-post.rtt-post.rtt-mc .lx-a{display:flex;gap:8px;margin:10px 0 0}
.rtt-post.rtt-post.rtt-post.rtt-mc .lx-b{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:0 15px;border-radius:999px;border:2px solid #d9d2c8;color:#13224a;font-weight:800;font-size:15px}
.rtt-post.rtt-post.rtt-post.rtt-mc .lx-b svg{width:20px;height:20px}
.rtt-post.rtt-post.rtt-post.rtt-mc .lx-b.lx-h{background:#ffc857;border-color:#ffc857}
.rtt-post.rtt-post.rtt-post.rtt-mc .lx-b:hover{border-color:#13224a}
.rtt-post.rtt-post.rtt-post.rtt-mc .hxq .lx-nx,.rtt-post.rtt-post.rtt-post.rtt-mc .lx-nx{display:inline-flex;align-items:center;min-height:50px;box-sizing:border-box;margin:4px 0 14px;padding:0 24px;border-radius:999px;background:#13224a;color:#fff!important;font-weight:800;font-size:17px;text-decoration:none!important}
.rtt-post.rtt-post.rtt-post.rtt-mc .mc-langs .is-star b::after{content:" \\2605";color:#c98a00}
#page .content-wrapper:has(.rtt-mc){padding-top:14px!important}
@media (max-width:767px){
html body.view-item.view-item.view-item .blog-item-top-wrapper{--xh-scene:84px!important;margin-bottom:12px!important}
#page article.entry:has(.rtt-mc){padding-top:6px!important}
#page .blog-item-content .sqs-block:has(.rtt-mc){padding-top:4px!important}
.rtt-post.rtt-post.rtt-post.rtt-mc .mc-hero{padding-top:22px}
.rtt-post.rtt-post.rtt-post.rtt-mc .mc-hero .mc-btns{flex-wrap:nowrap!important;gap:8px!important}
.rtt-post.rtt-post.rtt-post.rtt-mc .mc-hero .mc-btns .mc-btn{flex:1 1 0;min-width:0;min-height:50px;padding:0 6px!important;font-size:15.500px!important;justify-content:center;display:inline-flex;align-items:center}
.rtt-post.rtt-post.rtt-post.rtt-mc .mc-hero .mc-btns .mc-btn svg{margin-right:5px}
.rtt-post.rtt-post.rtt-post.rtt-mc .mc-hero .lx-w1,.rtt-post.rtt-post.rtt-post.rtt-mc .mc-hero.has-voice .mc-copy,.rtt-post.rtt-post.rtt-post.rtt-mc .mc-hero .mc-novoice{display:none!important}
.rtt-post.rtt-post.rtt-post.rtt-mc .mc-hero .lx-w2{display:inline}
.rtt-post.rtt-post.rtt-post.rtt-mc .rtt-post__toc{padding:14px 0 12px 18px!important;overflow:hidden}
.rtt-post.rtt-post.rtt-post.rtt-mc .rtt-post__toc ol{display:flex!important;flex-wrap:nowrap!important;columns:auto!important;gap:8px!important;margin:0!important;padding:4px 18px 6px 2px!important;overflow-x:auto;scrollbar-width:none;list-style:none!important}
.rtt-post.rtt-post.rtt-post.rtt-mc .rtt-post__toc ol::-webkit-scrollbar{display:none}
.rtt-post.rtt-post.rtt-post.rtt-mc .rtt-post__toc li{flex:none;margin:0!important;padding:0!important;list-style:none!important}
.rtt-post.rtt-post.rtt-post.rtt-mc .rtt-post__toc li::marker{content:""}
.rtt-post.rtt-post.rtt-post.rtt-mc .rtt-post__toc li::before{content:none!important}
.rtt-post.rtt-post.rtt-post.rtt-mc .rtt-post__toc a{display:inline-flex;align-items:center;min-height:44px;padding:0 15px;border-radius:999px;border:1px solid #e0d8ce;background:#fff;white-space:nowrap;text-decoration:none!important}
}
${CARD_CSS}
</style>`;

export const PAGE_JS = `<script data-cfasync="false" id="rtt-lx-js">(function(w,d){
var P=d.querySelector(".rtt-mc[id^=rtt-post-merry]"),H=P&&P.querySelector(".mc-hero"),D=@@D@@;if(!H)return;
var by={},OPT=[],OPTL="Words",K="rtt-mc-stars",S=[],URL0="https://www.rallytakesthetrain.com/merry-christmas/"+D.k,V=D.v,kick=H.querySelector(".mc-k"),kick0=kick.textContent,star=H.querySelector(".lx-star");
${UTIL_JS}
function txt(e,q){var x=e.querySelector(q);return x?x.textContent.trim():""}
function add(k,e,m){var g=e.querySelector(".mc-g__t"),p=e.querySelector(".mc-g__s").cloneNode(true),s=p.querySelector("span");if(s)s.remove();by[k]={k:D.k,t:g.textContent.trim(),l:g.lang,r:g.dir,n:D.n,p:p.textContent.trim(),w:m};OPT.push([k,by[k].t+(m==="Happy New Year"?" ("+m+")":"")])}
add("a",H,"Merry Christmas");
var ways=[].slice.call(P.querySelectorAll(".mc-grid2>.mc-card")),ny="";ways.forEach(function(c,i){var y=/new year/i.test(txt(c,".mc-k")),k="w"+i;add(k,c,y?"Happy New Year":"A Christmas wish");if(y&&!ny)ny=k;[].forEach.call(c.querySelectorAll(".lx-b"),function(b){b.dataset.w=k})});
function mini(){}
${WHEN_JS}
${CARD_JS}
function speak(k,rate,b){var v=voice(V);if(!v)return;try{w.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(by[k].t);u.voice=v;u.lang=v.lang;u.rate=rate;w.speechSynthesis.speak(u)}catch(e){}}
function wire(){var on=!!voice(V);H.classList.toggle("has-voice",on);[].forEach.call(P.querySelectorAll(".lx-h"),function(b){b.hidden=!on})}
wire();setTimeout(wire,900);try{w.speechSynthesis.addEventListener("voiceschanged",wire)}catch(e){}
function when(){var m=D.z?wait(D.z[2]):null,n=new Date(),mo=n.getMonth(),da=n.getDate();if(D.z&&timely(m)){kick.className="mc-k lx-live";kick.innerHTML='<span class="lx-dot'+(m>0?" soon":"")+'"></span>'+esc(says(D.z,m))}
else if(ny&&((mo===11&&da>25)||(mo===0&&da<3))){kick.className="mc-k lx-live";kick.innerHTML='<a href="#mc-ways">Happy New Year is <span lang="'+esc(by[ny].l)+'">'+esc(by[ny].t)+'</span></a>'}
else{kick.className="mc-k";kick.textContent=kick0}}
when();setInterval(when,2e4);
try{S=JSON.parse(localStorage.getItem(K))||[]}catch(e){}if(!Array.isArray(S))S=[];
function links(){return [].slice.call(P.querySelectorAll(".mc-langs a[href*='/merry-christmas/']"))}
function slug(a){return (a.getAttribute("href").match(/\\/merry-christmas\\/([a-z0-9-]+)/)||[])[1]}
function next(){var l=links(),f=l.filter(function(a){return S.indexOf(slug(a))<0})[0]||l[0];return f?{h:f.getAttribute("href"),n:txt(f,"b")||f.textContent}:null}
function paint(tell){star.setAttribute("aria-pressed",S.indexOf(D.k)>=0);links().forEach(function(a){a.classList.toggle("is-star",S.indexOf(slug(a))>=0)});var o=H.querySelector(".lx-say");if(!tell||S.indexOf(D.k)<0){o.hidden=true;return}
var x=next(),n=S.length;o.hidden=false;o.innerHTML="You can say Merry Christmas in "+n+(n===1?" language":" languages")+". "+(x?'Next: <a data-lx-n href="'+esc(x.h)+'">'+esc(x.n)+"</a>":"")}
paint();w.addEventListener("pageshow",function(e){if(e.persisted){try{S=JSON.parse(localStorage.getItem(K))||[]}catch(x){}paint()}});
P.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-lx-n]");if(a){ga("mc_next",{language:D.k});return}var b=e.target.closest&&e.target.closest("button");if(!b)return;
if(b===star){var i=S.indexOf(D.k);if(i>=0)S.splice(i,1);else{S.push(D.k);ga("mc_star",{language:D.k,total:S.length})}try{localStorage.setItem(K,JSON.stringify(S))}catch(x){}paint(1)}
else if(b.classList.contains("lx-slow")){speak("a",.45);ga("mc_hear",{language:D.k,place:"slow"})}
else if(b.classList.contains("lx-mk"))openCard("a","page_hero");
else if(b.classList.contains("lx-h")&&b.dataset.w){speak(b.dataset.w,.8);ga("mc_hear",{language:D.k,place:"way"})}
else if(b.classList.contains("lx-c")&&b.dataset.w)openCard(b.dataset.w,"page_way")});
// the quiz's last screen gets the next language
var st=P.querySelector(".hxq__stage");if(st&&w.MutationObserver)new MutationObserver(function(){var g=st.querySelector(".hxq__again"),x=next();if(!g||!x||st.querySelector(".lx-nx"))return;var a=d.createElement("a");a.className="lx-nx";a.href=x.h;a.setAttribute("data-lx-n","");a.textContent="Next language: "+x.n;var p=d.createElement("p");p.appendChild(a);g.parentNode.insertBefore(p,g)}).observe(st,{childList:true});
if(location.hash==="#card")openCard("a","link");
})(window,document);</script>`;

const strip = (x) => String(x || "").replace(/<[^>]+>/g, "").trim();
export function langPagePlus(html, path) {
  const s = String(html || ""), k = (String(path || "").match(PAGE) || [])[1];
  if (!PAGE_ON || !k || s.includes('id="rtt-lx-js"')) return s;
  try {
    const h = s.indexOf("</head>"), a = s.indexOf('id="rtt-post-merry-christmas-'), z = s.indexOf("</main>", a), hs = s.indexOf('<section class="mc-hero"', a), he = s.indexOf("</section>", hs);
    if (h < 0 || a < h || z < 0 || hs < 0 || he > z) return s;
    let hero = s.slice(hs, he), rest = s.slice(he, z);
    const name = (strip((hero.match(/<p class="mc-k">([\s\S]*?)<\/p>/) || [])[1]).match(/^Merry Christmas in (.+)$/) || [])[1], v = (hero.match(/data-tts="([^"]*)"/) || [])[1];
    const hear = hero.match(/(<button type="button" class="mc-btn mc-hear"[^>]*)>[\s\S]*?<\/button>/), at = hear && hero.indexOf(hear[0]);
    if (!name || !hear || !hero.includes("mc-g__t") || !hero.includes("mc-g__s")) return s;
    const D = { k, n: name, v: v || "", z: ZONES.find((x) => x[0] === k) || 0 };
    const two = (x, y) => `<span class="lx-w1">${x}</span><span class="lx-w2">${y}</span>`;
    hero = hero.slice(0, at) + hear[1] + ` aria-label="Hear it">${SPK}${two("Hear it", "Hear")}</button><button type="button" class="mc-btn alt lx-h lx-slow" hidden aria-label="Hear it slowly">${two("Slowly", "Slow")}</button><button type="button" class="mc-btn alt lx-mk" aria-label="Make a card">${ENV}${two("Make a card", "Card")}</button>` + hero.slice(at + hear[0].length)
      + `<button type="button" class="lx-star" aria-pressed="false" aria-label="I can say it in ${name}" title="I can say it">${STR}</button><p class="lx-say" aria-live="polite" hidden></p>`;
    rest = rest.replace(/(<div class="mc-grid2">)([\s\S]*?)(<\/div>\s*<h2 id="mc-where")/, (m, x, body, y) => x + body.split(/(?=<div class="mc-card">)/).map((c) => {
      if (!c.startsWith('<div class="mc-card">')) return c;
      const e = c.lastIndexOf("</div>"); if (e < 0 || !c.includes("mc-g__s")) return c;
      return c.slice(0, e) + `<div class="lx-a"><button type="button" class="lx-b lx-h" hidden>${SPK}Hear it</button><button type="button" class="lx-b lx-c">${ENV}Make a card</button></div>` + c.slice(e);
    }).join("") + y);
    rest = rest.replace(/You are a (?=[AEIOU])/, "You are an ");
    return s.slice(0, h) + PAGE_CSS + s.slice(h, hs) + hero + rest + PAGE_JS.replace("@@D@@", () => JSON.stringify(D).replace(/</g, "\\u003c")) + s.slice(z);
  } catch (e) { console.log("lang page plus", e && e.message); return s; }
}
