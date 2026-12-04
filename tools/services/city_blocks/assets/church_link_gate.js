(function(){
var R=document.querySelector(".cev2");if(!R||window.__rvgChurch)return;window.__rvgChurch=1;
var HOOK="https://hooks.zapier.com/hooks/catch/29219243/49kh13v/",KEY="ke-unlocked-v1",SEAL="https://images.squarespace-cdn.com/content/6219161966192064132104f7/54ecfe13-584a-4a3d-bbeb-8bad727ce1a8/Rally+Takes+The+Train+Christmas.png?format=300w";
var ORG="",CITY="";
try{[].forEach.call(document.querySelectorAll('script[type="application/ld+json"]'),function(s){var j=JSON.parse(s.textContent),g=j["@graph"]||[j];g.forEach(function(n){if(n["@type"]==="Church"&&!ORG){ORG=n.name||"";CITY=(n.address&&n.address.addressLocality)||""}})})}catch(e){}
function ga(n,p){try{if(window.gtag)gtag("event",n,p||{})}catch(e){}}
function lsg(k){try{return localStorage.getItem(k)}catch(e){return null}}
function unlocked(){var sk=null;try{sk=sessionStorage.getItem("ke-skip")}catch(e){}return !!lsg(KEY)||!!sk||/(?:^|; )ke-unlocked-v1=/.test(document.cookie)||document.documentElement.getAttribute("data-ke-gate")==="off"}
function host(u){try{return new URL(u).hostname.replace(/^www\./,"")}catch(e){return u}}
function gated(a){var h=a.getAttribute("href")||"";if(!/^https?:/i.test(h))return false;var x;try{x=new URL(a.href)}catch(e){return false}
var hn=x.hostname.replace(/^www\./,"");if(/(^|\.)rallytakesthetrain\.com$|(^|\.)squarespace\.com$/.test(hn))return false;
if(/(^|\.)google\.[a-z.]+$/.test(hn)&&/^\/maps/.test(x.pathname))return false;/* directions are a utility, never gated */
if(a.closest(".rvg")||a.hasAttribute("data-ke-skip")||a.closest(".rtt-ad,.c2k-ad,.adsbygoogle"))return false;return true}
var gate=null,pend=null,lastF=null;
function esc(s){return String(s).replace(/"/g,"")}
function build(){gate=document.createElement("div");gate.className="rvg";gate.hidden=true;gate.setAttribute("data-ke-skip","");
gate.innerHTML='<div class="rvg__c" role="dialog" aria-modal="true" aria-labelledby="rvg-h"><div class="rvg__sky" aria-hidden="true"></div><button type="button" class="rvg__x" aria-label="Close">&times;</button><img class="rvg__seal" src="'+SEAL+'" alt="" width="104" height="104" style="border-radius:50%">'+
'<div class="rvg__b"><div class="rvg__ask"><p class="rvg__k"></p><h2 class="rvg__h" id="rvg-h"></h2><p class="rvg__p"></p>'+
'<form novalidate><label class="rvg__l" for="rvg-e">Your email</label><input id="rvg-e" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required>'+
'<label class="rvg__l" for="rvg-c">Your city</label><input id="rvg-c" type="text" autocomplete="address-level2" value="'+esc(CITY)+'">'+
'<p class="rvg__err" role="alert"></p><button type="submit" class="rvg__go"><span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>'+
'<p class="rvg__fine">Free. One email a week until Christmas, and you can unsubscribe anytime. <a href="/privacy" target="_blank" rel="noopener">Privacy policy</a></p></form>'+
'<button type="button" class="rvg__skip">No thanks, just open the page</button></div>'+
'<div class="rvg__ok" role="status"><p class="rvg__k">You’re on the list</p><h2 class="rvg__h">Merry Christmas from Rally!</h2><p class="rvg__p"></p><a class="rvg__go" target="_blank" rel="noopener"><span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div></div></div>';
var sky=gate.querySelector(".rvg__sky");for(var i=0;i<18;i++){var f=document.createElement("i");f.style.left=Math.random()*100+"%";f.style.top=(-Math.random()*20)+"px";f.style.animationDuration=(4+Math.random()*5)+"s";f.style.animationDelay=(-Math.random()*6)+"s";f.style.width=f.style.height=(2+Math.random()*2.5)+"px";sky.appendChild(f)}
document.body.appendChild(gate);
gate.querySelector(".rvg__x").addEventListener("click",function(){ga("church_gate_close",{method:"x"});close()});
gate.addEventListener("click",function(e){if(e.target===gate){ga("church_gate_close",{method:"backdrop"});close()}});
gate.addEventListener("keydown",function(e){if(e.key==="Escape"){close();return}if(e.key!=="Tab")return;var f=[].filter.call(gate.querySelectorAll("input,button,a[href]"),function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
gate.querySelector(".rvg__skip").addEventListener("click",function(){ga("church_gate_skip",{});try{sessionStorage.setItem("ke-skip","1")}catch(e){}var h=pend;close();if(h){var w=window.open(h,"_blank");if(w){try{w.opener=null}catch(x){}}else location.href=h}});
gate.querySelector("form").addEventListener("submit",submit)}
function open(href){if(!gate)build();pend=href;lastF=document.activeElement;var h=host(href);gate.classList.remove("done");
gate.querySelector(".rvg__ask .rvg__k").textContent="Next stop: "+h;
gate.querySelector(".rvg__ask .rvg__h").textContent="Get free Christmas train and event emails";
gate.querySelector(".rvg__ask .rvg__p").textContent="Christmas train rides and events for kids near you, hand-picked by Rally, once a week until Christmas. Then we’ll open "+h+".";
gate.querySelector(".rvg__ask .rvg__go span").textContent="Continue to "+(ORG||h);
gate.hidden=false;requestAnimationFrame(function(){gate.classList.add("on")});document.documentElement.style.overflow="hidden";
setTimeout(function(){var i=gate.querySelector("#rvg-e");if(i)i.focus()},80);ga("church_gate_view",{link:h})}
function close(){if(!gate)return;gate.classList.remove("on");setTimeout(function(){gate.hidden=true},200);document.documentElement.style.overflow="";try{lastF&&lastF.focus()}catch(e){}}
function submit(e){e.preventDefault();var f=e.target,em=f.querySelector("#rvg-e"),ci=f.querySelector("#rvg-c"),er=f.querySelector(".rvg__err"),bt=f.querySelector(".rvg__go"),v=(em.value||"").trim();
if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){er.textContent="Please enter a valid email address.";em.setAttribute("aria-invalid","true");em.focus();return}
em.removeAttribute("aria-invalid");er.textContent="";bt.disabled=true;bt.querySelector("span").textContent="One moment…";
var b=new URLSearchParams();b.set("email",v);b.set("city",(ci&&ci.value||"").trim());b.set("lang","en");b.set("country","US");b.set("page",location.pathname);b.set("page_url",location.href.split("#")[0]);b.set("subscribe","rally-blog");b.set("source","church link pop-up");b.set("list","christmas-events-for-kids-guide");b.set("event_link",pend||"");b.set("submitted_at",new Date().toISOString());b.set("gate_version","rvx-1");b.set("page_type","church_service");
var fired=false;function done(){if(fired)return;fired=true;
try{localStorage.setItem(KEY,"email")}catch(x){}try{document.cookie=KEY+"=email;path=/;max-age=31536000;SameSite=Lax"}catch(x){}
try{document.dispatchEvent(new CustomEvent("ke:unlocked",{detail:"email"}))}catch(x){}
ga("church_gate_email",{});ga("generate_lead",{lead_source:"church_link_gate",value:1,currency:"USD"});
var ok=gate.querySelector(".rvg__ok");ok.querySelector(".rvg__p").textContent="Your first Christmas train and event email arrives this week. Every link on Rally Takes the Train is now open on this device.";
var go=ok.querySelector("a");go.href=pend;go.querySelector("span").textContent="Open "+(ORG?ORG+"’s page":host(pend));go.addEventListener("click",function(){ga("church_gate_continue",{});setTimeout(close,150)},{once:true});
gate.classList.add("done");setTimeout(function(){go.focus()},60)}
try{fetch(HOOK,{method:"POST",mode:"no-cors",body:b,keepalive:true}).then(done,done)}catch(x){done()}setTimeout(done,2500)}
/* window + capture phase: runs before the site-wide link pop-up (a document capture listener) so only this one opens on church pages */
window.addEventListener("click",function(e){if(e.button>0||e.metaKey||e.ctrlKey||e.shiftKey||unlocked())return;var a=e.target.closest&&e.target.closest("a[href]");if(!a||!R.contains(a)||!gated(a))return;e.preventDefault();e.stopPropagation();open(a.href)},true);
})();
