(function(){var o=document.getElementById("rtt-la-css");if(o)o.remove();var s=document.createElement("style");s.id="rtt-la-css";s.textContent=".rgm .rla{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:stretch;justify-content:center;gap:12px;box-sizing:border-box;padding:74px 14px 22px;background:radial-gradient(circle at 50% 30%,#16305f,#070e22 75%);color:#fff;touch-action:none}.rgm .rla[hidden]{display:none}.rgm .rla__k{margin:0;font:800 12px/1.2 Nunito,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;text-align:center;color:#d5dcf0}.rgm .rla__box{box-sizing:border-box;min-height:250px;max-height:calc(100% - 150px);overflow:hidden;border-radius:14px;background:#fff}.rgm .rla__go{display:block;box-sizing:border-box;width:100%;min-height:52px;margin:6px 0 0;padding:12px 16px;border:0;border-radius:999px;background:#f2c14e;color:#1b1612;font:800 17px/1.2 Nunito,system-ui,sans-serif;cursor:pointer;touch-action:manipulation}.rgm .rla__go:focus-visible{outline:3px solid #fff;outline-offset:3px}.rgm .rla__h{margin:0;font:700 13px/1.3 Nunito,system-ui,sans-serif;text-align:center;color:#d5dcf0}.rgm.rla-on .info,.rgm.rla-on .nav,.rgm.rla-on .swp,.rgm.rla-on .tapsnd,.rgm.rla-on .bars{visibility:hidden}html.rtt-adfree .rgm .rla,html.rtt-kids-mode .rgm .rla{display:none!important}";document.head.appendChild(s);})();
(function(w,d){
if(w.__rttLa)return;w.__rttLa=1;
var H=d.documentElement,EVERY=1,NOFILL=5000,armed=0,moves=0,shown=0;
function noAds(){try{if(w.rttNoAds||H.classList.contains("rtt-adfree")||H.classList.contains("rtt-kids-mode")||localStorage.getItem("rtt-adfree")||sessionStorage.getItem("rtt-af-v")==="1")return true}catch(e){}return false}
function ga(n,p){try{if(typeof w.gtag==="function")w.gtag("event",n,p)}catch(e){}}
function ready(){return armed&&!noAds()&&!!d.querySelector('script[src*="adsbygoogle.js"]')}
function cur(m){var vs=m.querySelectorAll("video.mv");for(var i=0;i<vs.length;i++){var t=vs[i].style.transform||"";if(t.indexOf("calc(")<0)return vs[i]}return null}
function watch(m){
if(m.__rla)return;m.__rla=1;var stage=m.querySelector(".stage");if(!stage||!m.querySelector("video.mv"))return;
var first=1,card=null,v=null,wasMuted=false,t0=0,poll=0,nf=0,open=0;
function shut(how){
if(!open)return;open=0;clearInterval(poll);clearTimeout(nf);m.classList.remove("rla-on");if(card){card.hidden=true;var b=card.querySelector(".rla__box");if(b)b.innerHTML=""}
ga("live_ad_continue",{method:how,seconds:Math.round((Date.now()-t0)/1000)});
var x=v;v=null;if(x&&m.isConnected&&x===cur(m)){try{x.muted=wasMuted;if(x.currentTime>0)x.currentTime=0;var pr=x.play();if(pr&&pr.catch)pr.catch(function(){})}catch(e){}}
try{var c=m.querySelector(".x");if(c)c.focus({preventScroll:true})}catch(e){}
}
function show(){
if(open||!ready())return;v=cur(m);if(!v)return;open=1;shown++;t0=Date.now();wasMuted=v.muted;try{v.muted=true}catch(e){}
if(!card){card=d.createElement("div");card.className="rla";card.setAttribute("role","group");card.setAttribute("aria-label","Advertisement");
card.innerHTML='<p class="rla__k">Advertisement</p><div class="rla__box"></div><button type="button" class="rla__go">Next video</button><p class="rla__h">The video starts when you continue</p>';
stage.appendChild(card);
card.querySelector(".rla__go").addEventListener("click",function(e){e.stopPropagation();shut("button")});
var ty=null;
card.addEventListener("touchstart",function(e){e.stopPropagation();ty=e.touches.length===1?e.touches[0].clientY:null},{passive:true});
card.addEventListener("touchmove",function(e){e.stopPropagation()},{passive:true});
card.addEventListener("touchend",function(e){e.stopPropagation();if(ty!==null&&e.changedTouches[0]&&e.changedTouches[0].clientY-ty<-70&&!(e.target.closest&&e.target.closest(".rla__box")))shut("swipe");ty=null});
card.addEventListener("touchcancel",function(e){e.stopPropagation();ty=null});
card.addEventListener("wheel",function(e){e.stopPropagation()},{passive:true});
card.addEventListener("click",function(e){e.stopPropagation()});
}
var box=card.querySelector(".rla__box");box.innerHTML='<ins class="adsbygoogle" style="display:block" data-ad-format="fluid" data-ad-layout-key="-hh+z+68-1u-8p" data-ad-client="ca-pub-9969492367151468" data-ad-slot="8923300643"></ins>';
card.hidden=false;m.classList.add("rla-on");
var mine0=box.querySelector("ins"),others=[].filter.call(d.querySelectorAll("ins.adsbygoogle:not([data-adsbygoogle-status])"),function(x){return x!==mine0&&!x.hasAttribute("data-anchor-status")});
others.forEach(function(x){x.classList.remove("adsbygoogle");x.classList.add("rtt-hold")});
try{(w.adsbygoogle=w.adsbygoogle||[]).push({})}catch(e){}
others.forEach(function(x){x.classList.remove("rtt-hold");x.classList.add("adsbygoogle")});
ga("live_ad_view",{ad_number:shown});
var mine=v;clearInterval(poll);poll=setInterval(function(){if(!open||!m.isConnected||mine!==cur(m)){clearInterval(poll);return}try{if(!mine.paused&&mine.currentTime>0.08){mine.pause();clearInterval(poll)}}catch(e){clearInterval(poll)}},80);
clearTimeout(nf);nf=setTimeout(function(){if(!open)return;var i=box.querySelector("ins");var st=i&&i.getAttribute("data-ad-status");if(st==="unfilled"||!i||!i.querySelector("iframe"))shut("no_fill")},NOFILL);
try{card.querySelector(".rla__go").focus({preventScroll:true})}catch(e){}
}
new MutationObserver(function(){
if(first){first=0;return}
if(open){shut("swipe");}
moves++;if(moves%EVERY===0)show();
}).observe(m,{attributes:true,attributeFilter:["aria-label"]});
if(!m.getAttribute("aria-label"))first=1;else first=0;
var key=function(e){if(!m.isConnected){d.removeEventListener("keydown",key,true);return}if(!open)return;if(e.key==="ArrowDown"||e.key==="ArrowRight"||e.key==="ArrowUp"||e.key==="ArrowLeft"){e.preventDefault();e.stopImmediatePropagation();shut("key")}};
d.addEventListener("keydown",key,true);
}
function scan(){var m=d.querySelector(".rgm");if(m)watch(m)}
new MutationObserver(function(ms){for(var i=0;i<ms.length;i++)for(var j=0;j<ms[i].addedNodes.length;j++){var n=ms[i].addedNodes[j];if(n.nodeType===1&&n.classList&&n.classList.contains("rgm"))watch(n)}}).observe(d.body,{childList:true});scan();
(w.rttAdGate||function(f){f()})(function(){armed=1});
})(window,document);