/* Dec 23 2026 (Matt: "optimize this page to make it for engaging and useful"): the Merry Christmas languages hub.
   The page said "Tap any language to hear it" and played nothing, was 39,000px tall on a phone (one card a row, from
   Afrikaans), said "Print this list" with no way to print, and had nothing to do. Now, on the same content:

   - Hear, copy and star buttons on every card. Hear uses the device's own voices, as the language pages do (the voice
     tags in TTS are theirs), and shows only when the device has that voice.
   - Quick answer: eight greetings with how to say them, each with its Hear button.
   - Stars: "I can say it", kept in this browser only (localStorage rtt-mc-stars). The count is in the search bar, opens
     the starred ones, and can be shared.
   - Surprise me: jumps to a language not starred yet and says it.
   - Guess the language: five questions made from the cards on the page, with links to the ones missed. It sits after
     the eighth card and leaves while a search or a region is on.
   - The search bar stays on screen through the list. Phones show two cards a row and fold the city lists.
   - Print the list.
   GA4: mc_hear, mc_copy, mc_star, mc_stars_open, mc_share, mc_surprise, mc_game_start, mc_game_done, mc_print.
   Every card, link and event guide stays in the page. A piece that is not found is left as it was.
   Off switch: PLUS_ON. test/langhubplus.test.mjs */
export const PLUS_ON = true;
export const PLUS_PATH = "/merry-christmas-in-different-languages";
export const TTS = {"afrikaans":"af-ZA","amharic":"am-ET","arabic":"ar-SA","armenian":"hy-AM","bengali":"bn-IN","bosnian":"bs-BA","bulgarian":"bg-BG","burmese":"my-MM","cantonese":"zh-HK","catalan":"ca-ES","croatian":"hr-HR","czech":"cs-CZ","danish":"da-DK","dutch":"nl-NL","estonian":"et-EE","finnish":"fi-FI","french":"fr-FR","galician":"gl-ES","german":"de-DE","greek":"el-GR","gujarati":"gu-IN","hebrew":"he-IL","hindi":"hi-IN","hungarian":"hu-HU","icelandic":"is-IS","indonesian":"id-ID","italian":"it-IT","japanese":"ja-JP","javanese":"jv-ID","kannada":"kn-IN","khmer":"km-KH","korean":"ko-KR","latvian":"lv-LV","lithuanian":"lt-LT","malay":"ms-MY","malayalam":"ml-IN","chinese":"zh-CN","marathi":"mr-IN","nepali":"ne-NP","norwegian":"nb-NO","persian":"fa-IR","polish":"pl-PL","portuguese":"pt-BR","punjabi":"pa-IN","romanian":"ro-RO","russian":"ru-RU","serbian":"sr-RS","sinhala":"si-LK","slovak":"sk-SK","slovenian":"sl-SI","spanish":"es-ES","swahili":"sw-KE","swedish":"sv-SE","tagalog":"fil-PH","tamil":"ta-IN","telugu":"te-IN","thai":"th-TH","turkish":"tr-TR","ukrainian":"uk-UA","urdu":"ur-PK","vietnamese":"vi-VN","zulu":"zu-ZA"};
const QUICK = ["spanish", "french", "german", "italian", "portuguese", "japanese", "korean", "hawaiian"];
const GAME_AFTER = 8;

const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const CPY = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="8.500" y="8.500" width="11" height="11" rx="2.500"/><path d="M15.500 5.500v-1h-11v11h1"/></svg>';
const STR = '<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.800" stroke-linejoin="round"><path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z"/></svg>';

export const PLUS_CSS = `<style id="rtt-lx-css">
#rtt-mc-hub .lx-q{list-style:none!important;margin:0!important;padding:0!important;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 34px}
#rtt-mc-hub .lx-q li{display:flex;align-items:center;gap:10px;min-height:50px;margin:0!important;padding:3px 0!important;border-top:1px solid rgba(43,38,34,.12);list-style:none!important}
#rtt-mc-hub .lx-q li::before{content:none!important}
#rtt-mc-hub .lx-q a{flex:0 0 92px;font-weight:700}
#rtt-mc-hub .lx-q span{flex:1;min-width:0;line-height:1.3}
#rtt-mc-hub .lx-q strong{display:block;font-size:18px}
#rtt-mc-hub .lx-q em{display:block;font-style:normal;font-size:14px;color:#5f5650}
#rtt-mc-hub .lx-b{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:999px;color:#13224a;transition:background .15s,transform .15s}
#rtt-mc-hub .lx-b svg{width:22px;height:22px;display:block}
#rtt-mc-hub .lx-b:hover{background:#eef1f8}
#rtt-mc-hub .lx-b:active{transform:scale(.92)}
#rtt-mc-hub .lx-b[hidden]{display:none!important}
#rtt-mc-hub .lx-h{background:#ffc857;color:#13224a}
#rtt-mc-hub .lx-h:hover{background:#ffd477}
#rtt-mc-hub .lx-h.on{animation:lxp .7s ease-in-out infinite alternate}
@keyframes lxp{to{box-shadow:0 0 0 7px rgba(255,200,87,.35)}}
#rtt-mc-hub .lx-s svg{fill:none}
#rtt-mc-hub .lx-s[aria-pressed=true]{color:#c98a00}
#rtt-mc-hub .lx-s[aria-pressed=true] svg{fill:#ffc857}
#rtt-mc-hub .lx-c.ok{color:#1f6b45;background:#e6f3ec}
#rtt-mc-hub :is(.lx-b,.lx-t,.lx-go,.lx-o):focus-visible{outline:3px solid #ee7b6c;outline-offset:2px}
#rtt-mc-hub .lx-a{display:flex;align-items:center;gap:4px;padding:0 10px 10px 12px;margin-top:auto}
#rtt-mc-hub .lx-a .lx-s{margin-left:auto}
#rtt-mc-hub .mc-hc :is(em,i){line-height:1.4!important}
#rtt-mc-hub .mc-hc i{margin-top:3px}
#rtt-mc-hub .mc-hc.is-star{border-color:#f0c35a;background:#fffbf0}
#rtt-mc-hub .mc-hc.lx-hit{box-shadow:0 0 0 4px rgba(255,200,87,.75);transition:box-shadow .3s}
#rtt-mc-hub .mc-hc,#rtt-mc-hub .mc-ev{scroll-margin-top:calc(var(--lx-top,62px) + 84px)}
#rtt-mc-hub .lx-bar{position:sticky;top:var(--lx-top,62px);z-index:20;display:flex;align-items:center;gap:8px;margin:0 -8px;padding:9px 8px;background:rgba(255,255,255,.96);border-radius:0 0 18px 18px}
#rtt-mc-hub .lx-bar input{flex:1 1 0;min-width:0;height:50px;box-sizing:border-box;font:inherit;font-size:16px;padding:0 18px;border-radius:999px;border:2px solid var(--line,#e6e0da);background:#fff}
#rtt-mc-hub .lx-t{all:unset;box-sizing:border-box;cursor:pointer;flex:none;display:inline-flex;align-items:center;gap:7px;height:50px;padding:0 17px;border-radius:999px;border:2px solid var(--line,#e6e0da);background:#fff;color:#13224a;font-weight:800;font-size:15px;white-space:nowrap}
#rtt-mc-hub .lx-t svg{width:20px;height:20px;fill:#ffc857;color:#c98a00}
#rtt-mc-hub .lx-t[aria-pressed=true]{background:#13224a;border-color:#13224a;color:#fff}
#rtt-mc-hub .lx-sur{gap:4px;background:#13224a;border-color:#13224a;color:#fff}
#rtt-mc-hub .lx-chips{margin:6px 0 16px!important}
#rtt-mc-hub .lx-say{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:0 0 16px;padding:11px 16px;border-radius:16px;background:#fff6dd;color:#4a3710;font-weight:700;font-size:16px;line-height:1.4}
#rtt-mc-hub .lx-say button{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:999px;background:#13224a;color:#fff;font-weight:800;font-size:15px}
#mc-grid.lx-mine>.mc-hc:not(.is-star),#mc-grid.lx-mine>aside,#mc-grid.lx-mine>.lx-game{display:none!important}
#rtt-mc-hub .lx-game{grid-column:1/-1;box-sizing:border-box;margin:6px 0;padding:26px 28px;border-radius:26px;color:#fff;background:radial-gradient(1.500px 1.500px at 12% 22%,#fff 50%,transparent 51%),radial-gradient(1.200px 1.200px at 78% 16%,#fff 50%,transparent 51%),radial-gradient(1.500px 1.500px at 90% 62%,#fff 50%,transparent 51%),radial-gradient(1.200px 1.200px at 46% 10%,#fff 50%,transparent 51%),radial-gradient(1.200px 1.200px at 30% 84%,#fff 50%,transparent 51%),linear-gradient(160deg,#0e1836,#1f3266)}
#rtt-mc-hub .lx-game h2{margin:0 0 6px!important;font-size:clamp(23px,4vw,31px)!important;line-height:1.15!important;color:#fff!important}
#rtt-mc-hub .lx-game p{margin:0 0 14px!important;color:#dfe6fb!important;font-size:17px!important;line-height:1.5!important}
#rtt-mc-hub .lx-game .lx-k{margin:0 0 6px!important;font-size:12.500px!important;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#ffc857!important}
#rtt-mc-hub .lx-go{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 26px;border-radius:999px;background:#ffc857;color:#13224a;font-weight:800;font-size:17px;box-shadow:0 3px 0 #c9962b}
#rtt-mc-hub .lx-w{display:flex;align-items:center;gap:14px;margin:4px 0 16px}
#rtt-mc-hub .lx-w b{display:block;font-size:clamp(25px,5vw,38px);line-height:1.2;color:#fff;overflow-wrap:anywhere}
#rtt-mc-hub .lx-w i{font-style:normal;color:#ffd88a;font-size:16px}
#rtt-mc-hub .lx-w .lx-b{flex:none}
#rtt-mc-hub .lx-os{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#rtt-mc-hub .lx-o{all:unset;box-sizing:border-box;cursor:pointer;min-height:54px;display:flex;align-items:center;justify-content:center;text-align:center;padding:8px 12px;border-radius:16px;border:2px solid rgba(255,255,255,.35);background:rgba(255,255,255,.08);color:#fff;font-weight:800;font-size:17px;line-height:1.25}
#rtt-mc-hub .lx-o:hover{border-color:#ffc857}
#rtt-mc-hub .lx-o.y{background:#2e8b5e;border-color:#7fe0b0}
#rtt-mc-hub .lx-o.n{background:#8f3329;border-color:#f3a398}
#rtt-mc-hub .lx-o[disabled]{cursor:default}
#rtt-mc-hub .lx-f{min-height:50px;display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-top:14px;font-weight:700}
#rtt-mc-hub .lx-f a,#rtt-mc-hub .lx-m a{color:#ffd88a!important;text-decoration:underline;text-underline-offset:3px;font-weight:800}
#rtt-mc-hub .lx-m{display:flex;flex-wrap:wrap;gap:8px 18px;margin:0 0 18px}
#rtt-mc-hub .lx-pr{margin:0 0 12px}
#rtt-mc-hub .lx-pr .lx-go{background:#13224a;color:#fff;box-shadow:none}
#rtt-mc-hub .lx-more{display:none}
@media (max-width:767px){
#rtt-mc-hub .lx-q{grid-template-columns:minmax(0,1fr)}
#rtt-mc-hub .mc-hubgrid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}
#rtt-mc-hub .mc-hc__l{padding:13px 12px 8px!important}
#rtt-mc-hub .mc-hc b{font-size:18px!important;overflow-wrap:anywhere}
#rtt-mc-hub .mc-hc small{letter-spacing:.06em!important}
#rtt-mc-hub .mc-hc__e{padding:9px 12px 10px!important}
#rtt-mc-hub .lx-a{padding:0 6px 8px 8px;gap:2px}
#rtt-mc-hub .lx-bar input{padding:0 14px}
#rtt-mc-hub .lx-t{padding:0 12px;height:48px}
#rtt-mc-hub .lx-t span{display:none}
#rtt-mc-hub .lx-chips{flex-wrap:nowrap!important;overflow-x:auto;margin:4px -23px 14px!important;padding:2px 23px 6px;scrollbar-width:none}
#rtt-mc-hub .lx-chips::-webkit-scrollbar{display:none}
#rtt-mc-hub .lx-chips .mc-f{flex:none;min-height:44px;box-sizing:border-box;display:inline-flex;align-items:center}
#rtt-mc-hub .lx-game{padding:22px 18px}
html.lx #rtt-mc-hub .mc-ev:not(.is-open):not(:target) .mc-ev__ci{display:none!important}
html.lx #rtt-mc-hub .mc-ev:not(.is-open):not(:target) .lx-more{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;min-height:44px;font-weight:800;font-size:15px;color:#b8443a;text-decoration:underline;text-underline-offset:3px}
}
@media (prefers-reduced-motion:reduce){#rtt-mc-hub .lx-h.on{animation:none}}
html.lx-stuck .rtl-ms{display:none!important}
#lx-print{display:none}
@media print{html.lx-pr>body>*:not(#lx-print){display:none!important}html.lx-pr>body>#lx-print{display:block!important;font:13px/1.35 system-ui,"Noto Sans",sans-serif;color:#000}#lx-print h1{font-size:21px;margin:0 0 3px}#lx-print p{margin:0 0 10px}#lx-print table{width:100%;border-collapse:collapse}#lx-print td,#lx-print th{border:1px solid #bbb;padding:4px 7px;text-align:left}#lx-print tr{break-inside:avoid}#lx-print a{color:#000;text-decoration:none}}
</style>`;

export const PLUS_JS = `<script data-cfasync="false" id="rtt-lx-js">(function(w,d){
var R=d.documentElement,g=d.getElementById("mc-grid"),hub=d.getElementById("rtt-mc-hub"),q=d.getElementById("mc-q");if(!g||!hub)return;R.classList.add("lx");
var cards=[].slice.call(g.querySelectorAll(":scope>.mc-hc")),by={},K="rtt-mc-stars",S={},say=d.getElementById("lx-say"),num=d.getElementById("lx-n"),game=d.getElementById("lx-game");
function ga(n,p){try{w.gtag&&w.gtag("event",n,p||{})}catch(e){}}
cards.forEach(function(c){var b=c.querySelector("b"),m=c.querySelector("em"),a=c.querySelector(".mc-hc__l");by[c.dataset.k]={k:c.dataset.k,c:c,n:c.querySelector("small").textContent,t:b.textContent,l:b.lang,r:b.dir,m:m?m.textContent:"",p:c.querySelector("i").textContent,v:c.dataset.v||"",h:a.getAttribute("href")}});
function voice(tag){var v=[];try{v=w.speechSynthesis.getVoices()}catch(e){}if(!tag||!v.length)return null;var t=tag.toLowerCase(),b=t.split("-")[0],z=function(x){return x.lang.replace("_","-").toLowerCase()};
return v.find(function(x){return z(x)===t})||v.find(function(x){return z(x).split("-")[0]===b&&b!=="zh"})||null}
function wire(){[].forEach.call(hub.querySelectorAll(".lx-h"),function(b){var x=by[b.dataset.k];b.hidden=!(x&&voice(x.v))})}
function speak(x,btn){var v=voice(x.v);if(!v)return false;try{w.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(x.t);u.voice=v;u.lang=v.lang;u.rate=.8;
if(btn){btn.classList.add("on");u.onend=u.onerror=function(){btn.classList.remove("on")}}w.speechSynthesis.speak(u)}catch(e){return false}return true}
try{w.speechSynthesis.onvoiceschanged=wire}catch(e){}
try{(JSON.parse(localStorage.getItem(K))||[]).forEach(function(k){if(by[k])S[k]=1})}catch(e){}
function count(){return Object.keys(S).length}
function paint(first){var n=count();num.textContent=n;num.parentNode.setAttribute("aria-label","Show the languages I can say: "+n+" of "+cards.length);
cards.forEach(function(c){var on=!!S[c.dataset.k],b=c.querySelector(".lx-s");c.classList.toggle("is-star",on);b.setAttribute("aria-pressed",on)});
var mine=g.classList.contains("lx-mine");say.hidden=!n&&!mine;if(say.hidden)return;var next=[5,10,25,50,103].find(function(x){return x>n});
say.firstChild.textContent=!n?"Tap the star on a card when you can say it. Your languages show up here.":n===cards.length?"You can say Merry Christmas in every language here.":"You can say Merry Christmas in "+n+(n===1?" language":" languages")+". Next goal: "+next+".";say.lastChild.hidden=!n}
function toggle(k){if(S[k])delete S[k];else{S[k]=1;ga("mc_star",{language:k,total:count()})}try{localStorage.setItem(K,JSON.stringify(Object.keys(S)))}catch(e){}paint()}
function flash(b,ok){b.classList.add("ok");var o=b.getAttribute("aria-label");b.setAttribute("aria-label",ok);setTimeout(function(){b.classList.remove("ok");b.setAttribute("aria-label",o)},1500)}
function copy(t,done){function old(){var a=d.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";d.body.appendChild(a);a.select();try{d.execCommand("copy");done()}catch(e){}a.remove()}
try{navigator.clipboard.writeText(t).then(done,old)}catch(e){old()}}
function mine(on){g.classList.toggle("lx-mine",on);num.parentNode.setAttribute("aria-pressed",on);paint()}
function clear(){mine(false);var all=d.querySelector('.mc-f[data-r=""]');if(q&&q.value){q.value="";q.dispatchEvent(new Event("input"))}if(all&&all.getAttribute("aria-pressed")!=="true")all.click()}
function up(){var t=d.getElementById("lx-list").getBoundingClientRect().top;if(t<0)w.scrollTo(0,w.scrollY+t-top()+1)}
function filt(){if(g.classList.contains("lx-mine"))mine(false);if(game)game.hidden=cards.some(function(c){return c.hidden});up()}
hub.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button");if(!b)return;var x=by[b.dataset.k];
if(b.classList.contains("lx-h")&&x){speak(x,b);ga("mc_hear",{language:x.k,place:b.closest(".lx-q")?"quick":b.closest(".lx-game")?"game":"card"})}
else if(b.classList.contains("lx-c")&&x){copy(x.t,function(){flash(b,"Copied")});ga("mc_copy",{language:x.k})}
else if(b.classList.contains("lx-s")&&x)toggle(x.k);
else if(b.id==="lx-mine"){var on=!g.classList.contains("lx-mine");if(on)clear();mine(on);up();if(on)ga("mc_stars_open",{total:count()})}
else if(b.id==="lx-sur"){clear();if(game)game.hidden=false;var p=cards.filter(function(c){return !S[c.dataset.k]});if(!p.length)p=cards;var vo=p.filter(function(c){return voice(c.dataset.v)});if(vo.length)p=vo;var c=p[Math.floor(Math.random()*p.length)],y=by[c.dataset.k];
c.scrollIntoView({block:"center",behavior:w.matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});c.classList.add("lx-hit");setTimeout(function(){c.classList.remove("lx-hit")},3200);speak(y,c.querySelector(".lx-h"));c.querySelector("a").focus({preventScroll:true});ga("mc_surprise",{language:y.k})}
else if(b.id==="lx-share"){var n=count(),t="I can say Merry Christmas in "+n+(n===1?" language":" languages")+". How many can you say?",u="https://www.rallytakesthetrain.com/merry-christmas-in-different-languages";ga("mc_share",{total:n});
if(navigator.share)navigator.share({text:t,url:u}).catch(function(){});else copy(t+" "+u,function(){b.textContent="Copied";setTimeout(function(){b.textContent="Share"},1600)})}
else if(b.id==="lx-print-b")prt();
else if(b.classList.contains("lx-more"))b.closest(".mc-ev").classList.add("is-open");
else if(b.classList.contains("lx-play"))play();
else if(b.classList.contains("lx-o"))answer(b);
else if(b.classList.contains("lx-next"))ask()});
// after the page's own filter, which runs on the same events
function soon(){setTimeout(filt,0)}if(q)q.addEventListener("input",soon);[].forEach.call(d.querySelectorAll(".mc-f"),function(b){b.addEventListener("click",soon)});
function top(){var h=d.getElementById("header");return h?Math.max(0,Math.round(h.getBoundingClientRect().bottom)):0}
function setTop(){var h=d.getElementById("header");if(h)R.style.setProperty("--lx-top",h.offsetHeight+"px")}
setTop();try{new ResizeObserver(setTop).observe(d.getElementById("header"))}catch(e){}
// phones: the Christmas Live strip under the header steps aside while the search bar is stuck there
var list=d.getElementById("lx-list"),tick=0;function stuck(){tick=0;var b=list.getBoundingClientRect(),t=top();R.classList.toggle("lx-stuck",b.top<=t+44&&b.bottom>t+120)}
w.addEventListener("scroll",function(){if(!tick){tick=1;w.requestAnimationFrame(stuck)}},{passive:true});
// the game: only greetings that belong to one language here
var seen={},pool,G;cards.forEach(function(c){var t=by[c.dataset.k].t.toLowerCase();seen[t]=(seen[t]||0)+1});pool=Object.keys(by).filter(function(k){return seen[by[k].t.toLowerCase()]===1});
function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
var box=game&&game.querySelector(".lx-in");
function play(){G={i:0,ok:0,miss:[],qs:mix(pool).slice(0,5)};ga("mc_game_start");ask()}
function ask(){if(G.i>=5)return end();var x=by[G.qs[G.i]],o=mix([x.k].concat(mix(pool.filter(function(k){return k!==x.k})).slice(0,3)));
box.innerHTML='<p class="lx-k">Question '+(G.i+1)+' of 5</p><h2 tabindex="-1">Which language is this?</h2><div class="lx-w">'+(voice(x.v)?'<button type="button" class="lx-b lx-h" data-k="'+x.k+'" aria-label="Hear it">'+${JSON.stringify(SPK)}+'</button>':'')+'<div><b lang="'+esc(x.l)+'"'+(x.r?' dir="'+esc(x.r)+'"':'')+'>'+esc(x.t)+'</b>'+(x.m?'<i>'+esc(x.m)+'</i>':'')+'</div></div><div class="lx-os">'+o.map(function(k){return '<button type="button" class="lx-o" data-o="'+k+'">'+esc(by[k].n)+'</button>'}).join("")+'</div><div class="lx-f" aria-live="polite"></div>';
box.querySelector("h2").focus({preventScroll:true})}
function answer(b){var x=by[G.qs[G.i]],ok=b.dataset.o===x.k;[].forEach.call(box.querySelectorAll(".lx-o"),function(o){o.disabled=true;if(o.dataset.o===x.k)o.classList.add("y")});if(ok)G.ok++;else{b.classList.add("n");G.miss.push(x.k)}
G.i++;box.querySelector(".lx-f").innerHTML='<span>'+(ok?"Yes, that is ":"That one is ")+esc(x.n)+'. Say it like this: '+esc(x.p)+'</span><button type="button" class="lx-go lx-next">'+(G.i<5?"Next question":"See my score")+'</button>';box.querySelector(".lx-next").focus({preventScroll:true})}
function end(){var n=G.ok;ga("mc_game_done",{score:n});box.innerHTML='<p class="lx-k">Guess the language</p><h2 tabindex="-1">You got '+n+' of 5</h2><p>'+(n===5?"Rally tips his Santa hat to you.":n>2?"Nicely done. Rally is wagging his tail.":"These are tricky. Every round is different, so try again.")+'</p>'+(G.miss.length?'<p>Learn the ones you missed:</p><div class="lx-m">'+G.miss.map(function(k){return '<a href="'+by[k].h+'">Merry Christmas in '+esc(by[k].n)+'</a>'}).join("")+'</div>':'')+'<button type="button" class="lx-go lx-play">Play again</button>';box.querySelector("h2").focus({preventScroll:true})}
function prt(){var t=d.querySelector("#rtt-mc-hub table.mc-t");if(!t)return;var o=d.getElementById("lx-print");if(o)o.remove();o=d.createElement("div");o.id="lx-print";o.innerHTML="<h1>Merry Christmas in "+cards.length+" languages</h1><p>rallytakesthetrain.com. The part in capital letters is the one to say louder.</p>";o.appendChild(t.cloneNode(true));d.body.appendChild(o);R.classList.add("lx-pr");ga("mc_print");
var off=function(){R.classList.remove("lx-pr");w.removeEventListener("afterprint",off)};w.addEventListener("afterprint",off);w.print()}
function late(){[].forEach.call(d.querySelectorAll("#mc-ev .mc-ev"),function(s){var n=s.querySelectorAll(".mc-ev__ci li").length;if(!n||s.querySelector(".lx-more"))return;var b=d.createElement("button");b.type="button";b.className="lx-more";b.textContent="Show "+n+(n===1?" city":" cities");s.appendChild(b)})}
paint();wire();setTimeout(wire,800);if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",late);else late();
})(window,document);</script>`;

const GAME = '<section class="lx-game" id="lx-game" data-mv-skip aria-label="Guess the language"><div class="lx-in"><p class="lx-k">Guess the language</p><h2>Can you tell where it is from?</h2><p>Five greetings from around the world. Pick the language each one belongs to.</p><button type="button" class="lx-go lx-play">Play</button></div></section>';
const btn = (cls, k, label, icon, extra = "") => `<button type="button" class="lx-b ${cls}" data-k="${k}" aria-label="${label}" title="${label}"${extra}>${icon}</button>`;

export function langHubPlus(html, path) {
  const s = String(html || "");
  if (!PLUS_ON || path !== PLUS_PATH || s.includes('id="rtt-lx-js"')) return s;
  try {
    const h = s.indexOf("</head>"), a = s.indexOf('<div class="mc-hub-tools">'), gs = s.indexOf('<div class="mc-hubgrid" id="mc-grid">', a), ns = s.indexOf('<p id="mc-none"', gs);
    const ge = s.lastIndexOf("</div>", ns), ne = s.indexOf("</p>", ns) + 4, tools = s.slice(a, gs), input = (tools.match(/<input\b[^>]*id="mc-q"[^>]*>/) || [])[0];
    if (h < 0 || a < h || gs < 0 || ns < 0 || !input) return s;
    const open = '<div class="mc-hubgrid" id="mc-grid">', parts = s.slice(gs + open.length, ge).split(/(?=<(?:a|div) class="mc-hc")/).filter((x) => x.trim());
    const info = {}, cards = parts.map((c) => {
      const m = c.match(/href="((?:https:\/\/www\.rallytakesthetrain\.com)?\/merry-christmas\/([a-z0-9-]+))"/), k = m && m[2], name = (c.match(/<small>([^<]*)<\/small>/) || [])[1], b = c.match(/<b\b[^>]*>([^<]*)<\/b>/), p = (c.match(/<i>([^<]*)<\/i>/) || [])[1];
      if (!k || !name || !b) throw new Error("card not read: " + c.slice(0, 80));
      info[k] = { href: m[1], name, b: b[0], p };
      const act = '<div class="lx-a">' + btn("lx-h", k, `Hear Merry Christmas in ${name}`, SPK, " hidden") + btn("lx-c", k, `Copy Merry Christmas in ${name}`, CPY) + btn("lx-s", k, `I can say it in ${name}`, STR, ' aria-pressed="false"') + "</div>";
      const data = ` data-k="${k}"` + (TTS[k] ? ` data-v="${TTS[k]}"` : "");
      if (c.startsWith("<a ")) {   // a card that is one link: the same card as the others, so it can hold buttons
        const t = c.match(/^<a class="mc-hc" href="([^"]*)"([^>]*)>([\s\S]*?)<\/a>/); if (!t) throw new Error("card shape " + k);
        return `<div class="mc-hc"${t[2]}${data}><a class="mc-hc__l" href="${t[1]}">${t[3]}</a>${act}</div>`;
      }
      const i = c.indexOf("</a>") + 4;
      return c.slice(0, i).replace('<div class="mc-hc"', '<div class="mc-hc"' + data) + act + c.slice(i);
    });
    if (cards.length < 50) return s;
    cards.splice(GAME_AFTER, 0, GAME);
    const bar = '<div id="lx-list"><div class="lx-bar">' + input.replace(/placeholder="[^"]*"/, 'placeholder="Search languages"') + `<button type="button" class="lx-t" id="lx-mine" aria-pressed="false">${STR}<b id="lx-n">0</b><span>I can say</span></button><button type="button" class="lx-t lx-sur" id="lx-sur" aria-label="Surprise me">Surprise<span>me</span></button></div>`
      + tools.replace(input, "").replace('class="mc-hub-tools"', 'class="mc-hub-tools lx-chips"') + '<div class="lx-say" id="lx-say" hidden><span aria-live="polite"></span><button type="button" id="lx-share">Share</button></div>';
    let before = s.slice(h, a), after = s.slice(ne);
    const mid = s.slice(ge + 6, ne);   // the ad script, then "No language matches"
    if (QUICK.every((k) => info[k])) before = before.replace(/(<div class="rtt-post__tldr"><p class="rtt-post__tldr-k">Quick answer<\/p>)<ul>[\s\S]*?<\/ul>/, (m, a1) => a1 + '<ul class="lx-q">' + QUICK.map((k) => { const x = info[k]; return `<li><a href="${x.href}">${x.name}</a><span>${x.b.replace(/^<b\b/, "<strong").replace("</b>", "</strong>")}<em>${x.p}</em></span>${btn("lx-h", k, `Hear Merry Christmas in ${x.name}`, SPK, " hidden")}</li>`; }).join("") + "</ul>");
    before = before.replace("Tap any language to hear it, see how to say it, and learn how kids celebrate there.", "Tap the speaker to hear it, copy it for a card, and give yourself a star for every one you can say.");
    after = after.replace('<details class="mc-tbl">', '<div class="lx-pr"><button type="button" class="lx-go" id="lx-print-b">Print the list</button></div><details class="mc-tbl">');
    return s.slice(0, h) + PLUS_CSS + before + bar + open + cards.join("") + "</div>" + mid + "</div>" + PLUS_JS + after;
  } catch (e) { console.log("lang hub plus", e && e.message); return s; }
}
