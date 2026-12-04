(function(){var R=document.querySelector(".cev2");if(!R)return;var w=window,d=document;
var PUB="ca-pub-9969492367151468",SLOT="8923300643",KEY="-hh+z+68-1u-8p",JUNK=".rtt-ad--x,.rtt-ad--xc,.rtt-ad--xg,.rtt-ad--flow,aside.c2q-ad";
function sweep(){[].forEach.call(R.querySelectorAll(JUNK),function(e){if(e.parentNode)e.parentNode.removeChild(e)})}
sweep();try{new MutationObserver(sweep).observe(R,{childList:true,subtree:true})}catch(e){}
function lib(){if(!d.querySelector('script[src*="adsbygoogle.js"]')){var s=d.createElement("script");s.async=true;s.crossOrigin="anonymous";s.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+PUB;d.head.appendChild(s)}}
function fill(slot){slot.innerHTML='<p class="c2k-ad__l"><span>Advertisement</span><a class="c2k-ad__af" href="/ad-free">Hide ads for $1</a></p><ins class="adsbygoogle" style="display:block" data-ad-format="fluid" data-ad-layout-key="'+KEY+'" data-ad-client="'+PUB+'" data-ad-slot="'+SLOT+'"></ins>';slot.hidden=false;lib();
 if(w.rttAdPush)w.rttAdPush(slot);else{try{(w.adsbygoogle=w.adsbygoogle||[]).push({})}catch(e){}}}
function show(det){if(det.__c2ad)return;det.__c2ad=1;var slot=det.querySelector("[data-c2k-ad]");if(!slot)return;
 if(d.documentElement.classList.contains("rtt-adfree"))return;
 (w.rttAdGate||function(f){f()})(function(){fill(slot)});
 try{if(w.gtag)w.gtag("event","church_card_open",{church:(det.closest("article")||{}).id})}catch(e){}}
R.addEventListener("toggle",function(e){var t=e.target;if(t&&t.matches&&t.matches("details.c2k-d")&&t.open)show(t)},true);
})();