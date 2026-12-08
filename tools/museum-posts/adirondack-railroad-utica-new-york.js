(function(){if(window.__adk)return;window.__adk=1;var HOOK="https://hooks.zapier.com/hooks/catch/29219243/49kh13v/",T0=Date.now();
var NAMES={"summer":"Summer day trips","fall":"Fall foliage trains","explorers":"Explorer rides","october":"Pumpkin and Halloween trains","christmas-2027":"Polar Express and Christmas 2027"};
var MAP={"otter":"explorers","bigmoose":"explorers","tupper-explorer":"explorers","pumpkin":"october","halloween":"october","fall-gateway":"fall","gateway":"summer","mountaineer":"summer","high-peaks":"summer","christmas-2027":"christmas-2027"};
var U="https://www.rallytakesthetrain.com/museums/adirondack-railroad-utica-new-york",T="Adirondack Railroad: every trip from Utica, Old Forge and Tupper Lake, compared, plus the Polar Express";
function ga(n,p){try{window.gtag&&gtag("event",n,p||{})}catch(e){}}
function reduce(){return matchMedia("(prefers-reduced-motion:reduce)").matches}
function init(){var f=document.getElementById("ticket-alerts");if(!f||f.__on)return;f.__on=1;
/* the trip picker */
var tb=document.querySelector(".adk-tbl tbody"),chips=[].slice.call(document.querySelectorAll("[data-adk-f]")),st=document.querySelector(".adk-filt__n"),clr=document.querySelector(".adk-chip--x");
function filt(){var on=chips.filter(function(c){return c.getAttribute("aria-pressed")==="true"}).map(function(c){return c.getAttribute("data-adk-f")});var n=0,rows=tb?[].slice.call(tb.rows):[];
rows.forEach(function(r){var t=" "+(r.getAttribute("data-tags")||"")+" ",ok=on.every(function(k){return t.indexOf(" "+k+" ")>=0});if(ok){r.removeAttribute("data-off");n++}else r.setAttribute("data-off","")});
if(clr)clr.hidden=!on.length;if(st)st.textContent=on.length?(n?n+(n===1?" trip fits.":" trips fit."):"No single trip fits all of those. Try fewer."):"";}
chips.forEach(function(c){c.addEventListener("click",function(){var k=c.getAttribute("data-adk-f");if(!k){chips.forEach(function(x){if(x.hasAttribute("aria-pressed"))x.setAttribute("aria-pressed","false")})}else{c.setAttribute("aria-pressed",c.getAttribute("aria-pressed")==="true"?"false":"true");ga("museum_trip_filter",{filter:k,museum:"adirondack-railroad"})}filt()})});
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-adk-alert]");if(t){var k=t.getAttribute("data-adk-alert"),s=MAP[k]||k;[].forEach.call(f.querySelectorAll("input[name=s]"),function(c){c.checked=c.value===s});ga("museum_alert_open",{season:s,museum:"adirondack-railroad"});f.scrollIntoView({behavior:reduce()?"auto":"smooth",block:"center"});setTimeout(function(){var i=f.querySelector("#adk-email");i&&i.focus({preventScroll:true})},350);return}
var b=e.target.closest&&e.target.closest("[data-adk-book]");if(b)ga("museum_season_ticket_click",{season:b.getAttribute("data-adk-book"),museum:"adirondack-railroad"});
var s=e.target.closest&&e.target.closest("[data-adk-share]");if(s)share(s,e)});
f.addEventListener("submit",function(e){e.preventDefault();var em=f.querySelector("#adk-email"),er=f.querySelector(".adk-alert__err"),bt=f.querySelector("button[type=submit]"),v=(em.value||"").trim(),pick=[].filter.call(f.querySelectorAll("input[name=s]"),function(c){return c.checked}).map(function(c){return c.value});
if(!pick.length){er.textContent="Pick at least one kind of trip.";return}
if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){er.textContent="Please enter a valid email address.";em.setAttribute("aria-invalid","true");em.focus();return}
em.removeAttribute("aria-invalid");er.textContent="";bt.disabled=true;bt.querySelector("span").textContent="One moment";var names=pick.map(function(k){return NAMES[k]}).join(", ");
var b=null;try{b=window.__keGeo?window.__keGeo.payload({email:v,city:"Utica",lang:"en",country:"US",state:"New York",source:"museum season ticket alert",list:"christmas-train-alerts",event:location.href.split("#")[0],friend:false}):null}catch(x){b=null}
if(!b){b=new URLSearchParams();b.set("email",v);b.set("city","Utica");b.set("lang","en");b.set("country","US");b.set("page",location.pathname);b.set("page_url",location.href.split("#")[0]);b.set("submitted_at",new Date().toISOString())}
b.set("list","christmas-train-alerts");b.set("subscribe","christmas-train-alerts");b.set("source","museum season ticket alert");b.set("gate_version","adk-1");b.set("page_type","museum");b.set("alert","season_on_sale");b.set("season","2027");b.set("seasons",pick.join(","));b.set("season_names",names);b.set("ride_id","ny-utica");b.set("ride",names);b.set("railroad","Adirondack Railroad");b.set("town","Utica");b.set("state","New York");b.set("from","museum_trips");b.set("ms",String(Date.now()-T0));
var first=true;try{first=!localStorage.getItem("rta-sub-v1")}catch(x){}var fired=false;
function done(){if(fired)return;fired=true;try{localStorage.setItem("ke-unlocked-v1","email");localStorage.setItem("rta-sub-v1","1")}catch(x){}try{document.cookie="ke-unlocked-v1=email;path=/;max-age=31536000;SameSite=Lax"}catch(x){}
ga("train_alert_signup",{ride:"ny-utica",from:"museum_trips",alert:"season_on_sale",seasons:pick.join(","),value:1,currency:"USD"});if(first)ga("generate_lead",{lead_source:"museum_season_alert",value:1,currency:"USD"});
f.classList.add("done");var ok=f.querySelector(".adk-alert__ok");ok.hidden=false;ok.textContent="Done. We will email you when tickets open for: "+names+"."}
try{fetch(HOOK,{method:"POST",mode:"no-cors",body:b,keepalive:true}).then(done,done)}catch(x){done()}setTimeout(done,2500)});
var IMG=(document.querySelector('meta[property="og:image"]')||{}).content||"";
function link(k){var u=encodeURIComponent(U+"?utm_source="+k+"&utm_medium=share"),t=encodeURIComponent(T);return{facebook:"https://www.facebook.com/sharer/sharer.php?u="+u,pinterest:"https://pinterest.com/pin/create/button/?url="+u+"&description="+t+(IMG?"&media="+encodeURIComponent(IMG):""),whatsapp:"https://wa.me/?text="+t+"%20"+u,x:"https://twitter.com/intent/tweet?text="+t+"&url="+u,threads:"https://www.threads.net/intent/post?text="+t+"%20"+u,bluesky:"https://bsky.app/intent/compose?text="+t+"%20"+u,reddit:"https://www.reddit.com/submit?url="+u+"&title="+t,sms:"sms:?&body="+t+"%20"+u,email:"mailto:?subject="+t+"&body="+encodeURIComponent("Every Adirondack Railroad trip compared, with the map and the Christmas dates: ")+u}[k]}
[].forEach.call(document.querySelectorAll("a[data-adk-share]"),function(a){var h=link(a.getAttribute("data-adk-share"));if(h)a.href=h});
var nb=document.querySelector('[data-adk-share="native"]');if(nb&&navigator.share)nb.hidden=false;
function share(s,e){var k=s.getAttribute("data-adk-share");ga("share",{method:k,content_type:"museum",item_id:"adirondack-railroad"});
if(k==="native"){e.preventDefault();try{navigator.share({title:T,text:T,url:U+"?utm_source=native&utm_medium=share"})}catch(x){}}
if(k==="copy"){e.preventDefault();var d=function(){var o=s.textContent;s.textContent="Link copied";setTimeout(function(){s.textContent=o},1800)};try{navigator.clipboard.writeText(U+"?utm_source=copy&utm_medium=share").then(d,d)}catch(x){d()}}}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();})();
