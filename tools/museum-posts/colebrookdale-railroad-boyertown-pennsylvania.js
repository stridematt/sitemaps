<script id="cbx-js">(function(){if(window.__cbx)return;window.__cbx=1;
var HOOK="https://hooks.zapier.com/hooks/catch/29219243/49kh13v/",T0=Date.now();
var U="https://www.rallytakesthetrain.com/museums/colebrookdale-railroad-boyertown-pennsylvania",T="Colebrookdale Railroad: Boyertown trains, cars and fares for every trip on sale";
function ga(n,p){try{window.gtag&&gtag("event",n,p||{})}catch(e){}}
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function money(n){return "$"+n.toLocaleString("en-US")}
function init(){var ff=document.getElementById("cbx-ff");if(!ff||ff.__on)return;ff.__on=1;
/* fare finder */
var D=null;try{D=JSON.parse(document.getElementById("cbx-fares").textContent)}catch(e){}
if(D){var rs=$("#cbx-ride",ff),ds=$("#cbx-day",ff),dw=$("#cbx-day-w",ff),out=$(".cbx-res",ff),go=$("#cbx-ff-go",ff),pax={a:2,s:0,c:2,t:0};
ff.hidden=false;var ns=$("#cbx-ff-ns");if(ns)ns.hidden=true;
function ride(){return D.rides.filter(function(r){return r.k===rs.value})[0]||D.rides[0]}
function fillDays(){var r=ride();ds.innerHTML=r.tiers.map(function(t,i){return '<option value="'+i+'">'+t.d+'</option>'}).join("");dw.hidden=r.tiers.length<2}
function calc(){var r=ride(),t=r.tiers[+ds.value||0],n=pax.a+pax.s+pax.c+pax.t;
out.innerHTML=r.cls.map(function(c){var p=t[c.k];if(!p)return "";var kids=pax.c+pax.t,off=(p[2]==null&&kids>0);
var tot=pax.a*p[0]+pax.s*p[1]+(off?0:pax.c*p[2]+pax.t*p[3]),per=[pax.a?pax.a+" adult × "+money(p[0]):"",pax.s?pax.s+" senior × "+money(p[1]):"",(!off&&pax.c)?pax.c+" child × "+money(p[2]):"",(!off&&pax.t)?pax.t+" under 2 × "+money(p[3]):""].filter(Boolean).join(", ");
return '<div class="cbx-res__row'+(off?' is-off':'')+'"><b>'+c.n+'</b><i>'+(off?"Ages 13 and up on this trip, so not for your group with children. ":"")+c.d+(per&&!off?" ("+per+")":"")+'</i><strong>'+(off?"Not for children":(n?money(tot):"$0"))+'</strong></div>'}).join("");
go.href=r.book;go.querySelector("span").textContent="Book "+r.n;
$$(".cbx-step",ff).forEach(function(s){var k=s.getAttribute("data-k");s.querySelector("output").textContent=pax[k];s.querySelector("[data-d]").disabled=pax[k]<=0;s.querySelector("[data-u]").disabled=pax[k]>=12})}
rs.innerHTML=D.rides.map(function(r){return '<option value="'+r.k+'">'+r.n+'</option>'}).join("");
rs.addEventListener("change",function(){fillDays();calc();ga("fare_finder",{ride:rs.value,museum:"colebrookdale"})});ds.addEventListener("change",calc);
$$(".cbx-step",ff).forEach(function(s){var k=s.getAttribute("data-k");s.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;pax[k]=Math.max(0,Math.min(12,pax[k]+(b.hasAttribute("data-u")?1:-1)));calc()})});
go.addEventListener("click",function(){ga("museum_season_ticket_click",{season:rs.value,museum:"colebrookdale",from:"fare_finder"})});
fillDays();calc()}
/* clicks */
var f=document.getElementById("ticket-alerts");
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-cbx-alert]");if(a&&f){e.preventDefault();var k=a.getAttribute("data-cbx-alert");$$("input[name=s]",f).forEach(function(c){c.checked=c.value===k});ga("museum_alert_open",{season:k,museum:"colebrookdale"});f.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"center"});setTimeout(function(){var i=$("#cbx-email");i&&i.focus({preventScroll:true})},350);return}
var b=e.target.closest&&e.target.closest("[data-cbx-book]");if(b)ga("museum_season_ticket_click",{season:b.getAttribute("data-cbx-book"),museum:"colebrookdale"});
var s=e.target.closest&&e.target.closest("[data-cbx-share]");if(s)share(s,e)});
/* ticket alerts */
if(f){var NAMES={};$$("input[name=s]",f).forEach(function(c){NAMES[c.value]=c.getAttribute("data-name")});
f.addEventListener("submit",function(e){e.preventDefault();var em=$("#cbx-email",f),er=$(".cbx-alert__err",f),bt=$("button[type=submit]",f),v=(em.value||"").trim(),pick=$$("input[name=s]",f).filter(function(c){return c.checked}).map(function(c){return c.value});
if(!pick.length){er.textContent="Pick at least one train.";return}
if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){er.textContent="Please enter a valid email address.";em.setAttribute("aria-invalid","true");em.focus();return}
em.removeAttribute("aria-invalid");er.textContent="";bt.disabled=true;bt.querySelector("span").textContent="One moment";var names=pick.map(function(k){return NAMES[k]}).join(", ");
var b=null;try{b=window.__keGeo?window.__keGeo.payload({email:v,city:"Boyertown",lang:"en",country:"US",state:"Pennsylvania",source:"museum season ticket alert",list:"christmas-train-alerts",event:location.href.split("#")[0],friend:false}):null}catch(x){b=null}
if(!b){b=new URLSearchParams();b.set("email",v);b.set("city","Boyertown");b.set("lang","en");b.set("country","US");b.set("page",location.pathname);b.set("page_url",location.href.split("#")[0]);b.set("submitted_at",new Date().toISOString())}
b.set("list","christmas-train-alerts");b.set("subscribe","christmas-train-alerts");b.set("source","museum season ticket alert");b.set("gate_version","cbx-1");b.set("page_type","museum");b.set("alert","season_on_sale");b.set("season","2027");b.set("seasons",pick.join(","));b.set("season_names",names);b.set("ride_id","pa-colebrookdale-season");b.set("ride",names);b.set("railroad","Colebrookdale Railroad");b.set("town","Boyertown");b.set("state","Pennsylvania");b.set("from","museum_year");b.set("ms",String(Date.now()-T0));
var first=true;try{first=!localStorage.getItem("rta-sub-v1")}catch(x){}var fired=false;
function done(){if(fired)return;fired=true;try{localStorage.setItem("ke-unlocked-v1","email");localStorage.setItem("rta-sub-v1","1")}catch(x){}try{document.cookie="ke-unlocked-v1=email;path=/;max-age=31536000;SameSite=Lax"}catch(x){}
ga("train_alert_signup",{ride:"pa-colebrookdale-season",from:"museum_year",alert:"season_on_sale",seasons:pick.join(","),value:1,currency:"USD"});if(first)ga("generate_lead",{lead_source:"museum_season_alert",value:1,currency:"USD"});
f.classList.add("done");var ok=$(".cbx-alert__ok",f);ok.hidden=false;ok.textContent="Done. We will email you when "+names+" tickets open."}
try{fetch(HOOK,{method:"POST",mode:"no-cors",body:b,keepalive:true}).then(done,done)}catch(x){done()}setTimeout(done,2500)})}
/* share */
var IMG=(document.querySelector('meta[property="og:image"]')||{}).content||"";
function link(k){var u=encodeURIComponent(U+"?utm_source="+k+"&utm_medium=share"),t=encodeURIComponent(T);return{facebook:"https://www.facebook.com/sharer/sharer.php?u="+u,pinterest:"https://pinterest.com/pin/create/button/?url="+u+"&description="+t+(IMG?"&media="+encodeURIComponent(IMG):""),whatsapp:"https://wa.me/?text="+t+"%20"+u,x:"https://twitter.com/intent/tweet?text="+t+"&url="+u,threads:"https://www.threads.net/intent/post?text="+t+"%20"+u,bluesky:"https://bsky.app/intent/compose?text="+t+"%20"+u,reddit:"https://www.reddit.com/submit?url="+u+"&title="+t,sms:"sms:?&body="+t+"%20"+u,email:"mailto:?subject="+t+"&body="+encodeURIComponent("Every Colebrookdale Railroad train on sale, with the fares by car: ")+u}[k]}
$$("a[data-cbx-share]").forEach(function(a){var h=link(a.getAttribute("data-cbx-share"));if(h)a.href=h});
var nb=$('[data-cbx-share="native"]');if(nb&&navigator.share)nb.hidden=false;
function share(s,e){var k=s.getAttribute("data-cbx-share");ga("share",{method:k,content_type:"museum",item_id:"colebrookdale"});
if(k==="native"){e.preventDefault();try{navigator.share({title:T,text:T,url:U+"?utm_source=native&utm_medium=share"})}catch(x){}}
if(k==="copy"){e.preventDefault();var d=function(){var o=s.textContent;s.textContent="Link copied";setTimeout(function(){s.textContent=o},1800)};try{navigator.clipboard.writeText(U+"?utm_source=copy&utm_medium=share").then(d,d)}catch(x){d()}}}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();})();</script>