/* Dec 24 2026 (Matt: "remove this widget", Rally's live video, from the Merry Christmas languages hub "and replace it with a harry
   potter widget with all of the same features as the pop up", on all 103 language pages too). lang-live.js puts it under the hero.

   The words, links, trailer, countdown and dates are the pop-up's own (passpop.js), so the two never disagree.
   - The trailer starts by itself without sound, from the train, once the page has loaded and half the box is on screen, so it does not
     hold up the page or its ads. Not with reduced motion or data saver: then it is a picture to tap. It pauses when scrolled away.
   - The picture stays up until the trailer plays, comes back when it ends, and covers YouTube's error screen.
   - Someone who has seen the box does not get the pop-up on top of it as well (__lvOn, which passpop.js checks).
   - Hidden for pass holders and in the kids view, like the pop-up. Ends with it (PASSPOP_END), in cached copies too.
   Off switch: HP_ON. test/hpbox.test.mjs   GA4: hp_box_view, hp_box_click {link}, hp_box_play, hp_box_sound, hp_box_end,
   hp_box_error; the HBO button also sends hbo_max_click and affiliate_click with placement language_page_box. */
import { PASSPOP_VIDEO as VID, PASSPOP_START as T0, PASSPOP_HBO, PASSPOP_POST, PASSPOP_BTN, PASSPOP_TERMS, PASSPOP_PREMIERE, PASSPOP_WEEKLY, PASSPOP_END } from "./passpop.js";
export const HP_ON = true;
export const HP_END = PASSPOP_END;
const L = "#rtt-lv#rtt-lv";
export const HP_CSS = `<style id="rtt-lv-css">
html.rtt-adfree ${L},html.rtt-kids-mode ${L}{display:none!important}
${L}{box-sizing:border-box;margin:0 0 26px;padding:20px;border-radius:26px;background:#13224a;color:#fff;container-type:inline-size;scroll-margin-top:90px;font:600 16px/1.4 Nunito,system-ui,sans-serif;overflow:hidden}
${L} *{box-sizing:border-box}
${L} .hp-k{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:0 0 12px!important;font:800 15px/1.2 Nunito,system-ui,sans-serif!important;color:#ffd76a!important}
${L} .hp-k b{padding:6px 12px;border-radius:999px;background:#b3202a;color:#fff}
${L} h2{display:block;margin:0 0 12px!important;padding:0!important;border:0!important;font:600 clamp(23px,4.600cqw,32px)/1.15 Fraunces,Georgia,serif!important;color:#fff!important;text-align:left!important;text-wrap:balance}
${L} .hp-v{position:relative;aspect-ratio:16/9;margin:0 0 14px;border-radius:18px;overflow:hidden;background:#0a122c}
${L} .hp-v :is(img,iframe){position:absolute;inset:0;display:block;width:100%!important;height:100%!important;max-width:none;margin:0!important;border:0;object-fit:cover}
${L} .hp-p{position:absolute;inset:0;display:block;width:100%;height:100%;padding:0;border:0;background:none;cursor:pointer;touch-action:manipulation}
${L} .hp-v.on .hp-p{display:none}
${L} .hp-p i{position:absolute;left:50%;top:50%;width:68px;height:68px;margin:-34px 0 0 -34px;border-radius:50%;background:#b3202a;box-shadow:0 0 0 3px #fff,0 10px 20px -6px rgba(0,0,0,.6)}
${L} .hp-p i::after{content:"";position:absolute;left:26px;top:19px;border-left:23px solid #fff;border-top:15px solid transparent;border-bottom:15px solid transparent}
${L} .hp-v.wait .hp-p i{animation:hp-pl 1.1s ease-in-out infinite}@keyframes hp-pl{50%{opacity:.45}}
${L} .hp-s{position:absolute;left:12px;bottom:12px;display:flex;align-items:center;gap:7px;min-height:48px;padding:0 18px 0 13px;border:0;border-radius:999px;background:#ffd76a;color:#14203f;font:800 16px/1 Nunito,system-ui,sans-serif;box-shadow:0 6px 16px -4px rgba(0,0,0,.6);cursor:pointer;touch-action:manipulation}
${L} [hidden]{display:none!important}
${L} .hp-c{display:flex;gap:8px;margin:0 0 12px}
${L} .hp-c em{display:none}
${L} .hp-c span{flex:1;padding:8px 4px 7px;border-radius:12px;background:#0b1636;color:#fff;font:700 13.5px/1.2 Nunito,system-ui,sans-serif;text-align:center}
${L} .hp-c b{display:block;color:#ffd76a;font:800 27px/1.1 Nunito,system-ui,sans-serif;font-variant-numeric:tabular-nums}
${L} p.hp-n{margin:0 0 12px!important;font-size:16px!important;line-height:1.4!important;color:#fff!important}
${L} .hp-a{display:flex;align-items:center;justify-content:center;min-height:54px;padding:10px 16px;border-radius:999px;font:800 17.5px/1.2 Nunito,system-ui,sans-serif;text-align:center;text-decoration:none!important;touch-action:manipulation}
${L} .hp-go{position:relative;overflow:hidden;background:#c5262f;color:#fff!important;box-shadow:0 14px 26px -14px #000,inset 0 -3px 0 rgba(0,0,0,.14)}
${L} .hp-go:hover{background:#b3202a}
${L} .hp-h{margin-top:12px;min-height:50px;border:2px solid rgba(255,255,255,.55);color:#fff!important;font-size:16px}
${L} .hp-h:hover{border-color:#ffd76a}
${L} p.hp-d{margin:8px 0 0!important;font:600 13px/1.4 Nunito,system-ui,sans-serif!important;color:#dfe6fb!important;text-align:center!important}
${L} .hp-r{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
${L} :is(a,button):focus-visible{outline:3px solid #ffd76a;outline-offset:2px}
${L} .hp-p:focus-visible{outline-offset:-5px}
@container (max-width:519px){${L} .hp-v{margin:0 -14px;border-radius:0}${L} .hp-c{align-items:baseline;justify-content:center;gap:9px;margin:0 -14px 14px;padding:9px 6px;background:#0b1636}${L} .hp-c :is(em,span){flex:none;display:inline;padding:0;background:none;font:700 13.5px/1.2 Nunito,system-ui,sans-serif}${L} .hp-c b{display:inline;font-size:18px}${L} .hp-c[hidden]+.hp-n{margin-top:14px!important}}
@container (min-width:780px){${L} .hp-g{display:grid;grid-template-columns:minmax(0,1fr) 290px;gap:20px;align-items:center}${L} .hp-v{margin:0}}
@media (max-width:767px){${L}{padding:16px 14px 18px;margin:0 0 22px;border-radius:22px}}
@media (prefers-reduced-motion:reduce){${L} .hp-v.wait .hp-p i{animation:none}}
</style>`;

const SND = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
export const HP_HTML = `<section id="rtt-lv" class="hp-box" lang="en" aria-labelledby="lv-h"><p class="hp-k"><b>New series</b>Streaming only on HBO Max</p>`
  + `<h2 id="lv-h">Harry Potter and the Philosopher\u2019s Stone <span class="hp-t">premieres Christmas Day</span></h2>`
  + `<div class="hp-g"><div class="hp-v"><button type="button" class="hp-p" aria-label="Play the trailer"><img src="https://i.ytimg.com/vi/${VID}/hq720.jpg" alt="" width="1280" height="720" decoding="async"><i aria-hidden="true"></i></button><button type="button" class="hp-s" hidden>${SND}Turn on sound</button></div>`
  + `<div class="hp-b"><div class="hp-c" role="timer" aria-label="Time until the premiere"><em>Premieres in</em><span><b>00</b> hr</span><span><b>00</b> min</span><span><b>00</b> sec</span></div>`
  + `<p class="hp-n">Two episodes at midnight Pacific, 3 AM Eastern.</p>`
  + `<a class="hp-a hp-go" href="${PASSPOP_HBO}" target="_blank" rel="sponsored noopener" data-ke-skip data-no-rbo data-aff="language_page_box">${PASSPOP_BTN}<span class="hp-r"> (opens in a new tab)</span></a>`
  + `<p class="hp-d">${PASSPOP_TERMS}As an Amazon Associate we earn from qualifying purchases.</p>`
  + `<a class="hp-a hp-h" href="${PASSPOP_POST}">The history of the Hogwarts Express</a></div></div></section>`;

export const HP_JS = `<script data-cfasync="false" id="rtt-lv-js">(function(w,d){var R=d.getElementById("rtt-lv");if(!R)return;if(Date.now()>=${HP_END}){R.remove();return}
var O="https://www.youtube-nocookie.com",V=R.querySelector(".hp-v"),P=R.querySelector(".hp-p"),S=R.querySelector(".hp-s"),C=R.querySelector(".hp-c"),B=C.querySelectorAll("b"),F=null,on=0,bad=0,tried=0,sound=0,away=0,seen=0,loaded=0,tick;
function ev(n,p){var o={page:location.pathname,placement:"language_page_box"},k;for(k in p||{})o[k]=p[k];try{w.gtag&&w.gtag("event",n,o)}catch(e){}}
function two(n){return ("0"+n).slice(-2)}
function paint(){var n=Date.now(),s=Math.ceil((${PASSPOP_PREMIERE}-n)/1000);if(s>0){B[0].textContent=two(Math.floor(s/3600));B[1].textContent=two(Math.floor(s/60)%60);B[2].textContent=two(s%60);return}
clearInterval(tick);C.hidden=true;R.querySelector(".hp-t").textContent="is now streaming";R.querySelector(".hp-n").textContent=n<${PASSPOP_WEEKLY}?"The first two episodes are out now, with a new one every Sunday from January 3.":"New episodes every Sunday through February 7."}
tick=setInterval(paint,1000);paint();
function say(m){try{F&&F.contentWindow.postMessage(JSON.stringify(m),O)}catch(e){}}
function run(c,a){say({event:"command",func:c,args:a||[]})}
function show(){if(!F||on)return;on=1;V.classList.remove("wait");V.classList.add("on");S.hidden=!!sound}
function stop(){if(F)F.remove();F=null;on=0;V.classList.remove("wait","on");S.hidden=true}
function play(tap){if(bad){w.open("https://www.youtube.com/watch?v=${VID}&t=${T0}s","_blank","noopener");ev("hp_box_play",{method:"youtube"});return}
stop();sound=tap;away=0;var f=F=d.createElement("iframe"),heard=0;f.title="Harry Potter and the Philosopher\u2019s Stone, official trailer from HBO Max";f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";
f.src=O+"/embed/${VID}?autoplay=1&playsinline=1&rel=0&start=${T0}"+(tap?"":"&mute=1")+"&enablejsapi=1&origin="+encodeURIComponent(location.origin);f.hear=function(){heard=1};V.classList.add("wait");V.insertBefore(f,P);
f.addEventListener("load",function(){if(F!==f)return;say({event:"listening",id:1});run("addEventListener",["onError"]);if(tap)show();else{setTimeout(function(){if(F===f&&!heard)show()},4000);setTimeout(function(){if(F===f&&!on)stop()},12000)}});
if(tap){try{f.focus({preventScroll:true})}catch(e){}ev("hp_box_play",{method:"tap"})}}
var last=-1;w.addEventListener("message",function(e){if(!F||e.origin!==O||e.source!==F.contentWindow)return;var m;try{m=JSON.parse(e.data)}catch(x){return}F.hear();
if(m.event==="onError"){stop();bad=1;P.setAttribute("aria-label","Watch the trailer on YouTube (opens in a new tab)");ev("hp_box_error",{code:String(m.info)});return}
var s=m.info&&m.info.playerState;if(s===undefined||s===null)return;last=s;if(s===1){if(away)run("pauseVideo");show()}else if(s===0&&on){stop();ev("hp_box_end")}});
P.addEventListener("click",function(){play(1)});
S.addEventListener("click",function(){sound=1;S.hidden=true;run("unMute");run("seekTo",[${T0},true]);run("playVideo");ev("hp_box_sound");setTimeout(function(){if(last===2&&!away){run("mute");run("playVideo")}},1500)});
R.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a.hp-a");if(!a)return;var h=a.classList.contains("hp-go");ev("hp_box_click",{link:h?"hbo_max":"hogwarts_express",link_url:a.getAttribute("href")});
if(h){["hbo_max_click","affiliate_click"].forEach(function(n){ev(n,{link_placement:"language_page_box",item:"hbo_max_prime_video",store:"amazon",link_text:${JSON.stringify(PASSPOP_BTN)},transport_type:"beacon"})});run("pauseVideo")}});
var still=(w.matchMedia&&w.matchMedia("(prefers-reduced-motion:reduce)").matches)||(navigator.connection&&navigator.connection.saveData),vis=0;
function go(){if(!vis||!loaded||tried||still||F||bad)return;tried=1;play(0)}
if("IntersectionObserver" in w)new IntersectionObserver(function(x){var r=x[x.length-1];vis=r.isIntersecting&&r.intersectionRatio>=.5;
if(vis){w.__lvOn=1;if(!seen){seen=1;ev("hp_box_view")}if(away){away=0;run("playVideo")}go()}else if(!r.isIntersecting&&F&&on&&last===1){away=1;run("pauseVideo")}},{threshold:[0,.5]}).observe(V);
function ready(){setTimeout(function(){loaded=1;go()},2000)}if(d.readyState==="complete")ready();else w.addEventListener("load",ready);
})(window,document);</script>`;
