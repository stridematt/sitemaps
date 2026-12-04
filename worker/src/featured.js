// Featured on /christmas-events-for-kids (Dec 4 2026): when a family searches a town, a ZIP code or "near me", a row
// of bookable Christmas experiences near that place opens the "around" results. Data: GET /__rtt/offers (offers.js),
// which only returns offers with an open date today or later, checked within 14 hours.
//
// Hook: the hub finder draws "what's on around <place>" in xnAround(pt, label, kind) for every place search (city,
// ZIP, near me, approximate location). xnAround (hubsearch.js) calls window.__rttFt with the place and the finder's current
// choices (kind chip, free, date window), so the row always follows the same filters as the page:
//   kind chip  -> offers of that kind (Santa, Lights, Parades, Shows, Markets, Crafts, Trains); kinds with no
//                 bookable match (story times, Christmas Eve services) show no row
//   Free       -> no row (tickets are not free)
//   when       -> only offers with an open date inside the window (today, tomorrow, this or next weekend, a date)
// The row sits inside the finder's results, so a new search, filter or country redraws it from scratch.

const KIND_LABEL = { santa: "Santa", lights: "Christmas lights", parade: "Parades", show: "Shows", market: "Markets", christkindlmarket: "Markets", crafts: "Crafts", train: "Trains" };
const KIND = { santa: "santa", lights: "lights", parade: "parade", show: "show", market: "market", christkindlmarket: "market", crafts: "craft", train: "train" };

export const FT_CSS = `<style id="rtt-ft-css">
.rtt-ft{margin:4px 0 20px;padding:14px;border:1px solid #f0dcc4;border-radius:18px;background:#fffaf2}
.rtt-ft__h{margin:0 0 4px;font:800 17px/1.3 "Nunito",sans-serif;color:#2b2622}
.rtt-ft__tag{display:inline-block;margin-right:7px;padding:2px 8px;border-radius:999px;background:#b3262d;color:#fff;font:800 11px/1.4 "Nunito",sans-serif;letter-spacing:.05em;text-transform:uppercase;vertical-align:2px}
.rtt-ft__s{margin:0 0 12px;font:600 13px/1.4 "Nunito",sans-serif;color:#6b625b}
.rtt-ft__l{display:grid;gap:10px;margin:0;padding:0;list-style:none}
.rtt-ft__c{display:grid;grid-template-columns:84px 1fr;gap:12px;margin:0;padding:10px;border:1px solid #eadfd3;border-radius:14px;background:#fff}
.rtt-ft__c[hidden]{display:none}
.rtt-ft__img,.rtt-ft__ph{width:84px;height:84px;border-radius:10px;object-fit:cover;background:#f3ebe1}
.rtt-ft__ph{display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#7a1d22,#b3262d);color:#fff;font:800 26px/1 "Nunito",sans-serif}
.rtt-ft__b{min-width:0;display:flex;flex-direction:column;gap:4px}
.rtt-ft__n{margin:0;font:800 15.5px/1.3 "Nunito",sans-serif;color:#2b2622;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.rtt-ft__w{margin:0;font:600 12.5px/1.35 "Nunito",sans-serif;color:#6b625b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rtt-ft__ds{display:flex;flex-wrap:wrap;gap:5px;margin:2px 0 0;padding:0;list-style:none}
.rtt-ft__ds li{margin:0;padding:3px 8px;border-radius:7px;background:#e7f3ea;color:#1f5f33;font:800 12px/1.3 "Nunito",sans-serif}
.rtt-ft__ds li.is-more{background:#f3ebe1;color:#6b625b}
.rtt-ft__ds li.is-few{background:#fff1d6;color:#7a4a00}
.rtt-ft__f{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:4px}
.rtt-ft__p{margin:0;font:600 12.5px/1.25 "Nunito",sans-serif;color:#6b625b;min-width:0}
.rtt-ft__p b{font:800 16px/1.2 "Nunito",sans-serif;color:#2b2622;margin-right:4px}
.rtt-ft__go{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:999px;background:#b3262d;color:#fff!important;font:800 14px/1 "Nunito",sans-serif;text-decoration:none!important;white-space:nowrap}
.rtt-ft__go:hover{background:#8e1d23}.rtt-ft__go:focus-visible,.rtt-ft__more:focus-visible{outline:3px solid #2b2622;outline-offset:2px}
.rtt-ft__more{display:flex;align-items:center;justify-content:center;width:100%;min-height:44px;margin-top:10px;border:2px solid #b3262d;border-radius:999px;background:#fff;color:#b3262d;font:800 14.5px/1 "Nunito",sans-serif;cursor:pointer}
.rtt-ft__x{margin:10px 0 0;font:500 12px/1.45 "Nunito",sans-serif;color:#6b625b}
@media (min-width:760px){.rtt-ft__l{grid-template-columns:repeat(2,minmax(0,1fr))}.rtt-ft__c{grid-template-columns:96px 1fr}.rtt-ft__img,.rtt-ft__ph{width:96px;height:96px}}
@media (prefers-reduced-motion:no-preference){.rtt-ft__go{transition:background .15s}}
</style>`;

// window.__rttFt(box, pt, label, kindKey, free, when): fetches and draws the row before the "around" box.
// Phones get a compact list (photo, name, where and how far, the next open dates as chips, price and a Get tickets
// button), 3 at first and the rest behind one button; computers get two columns.
export const FT_JS = `<script data-cfasync="false" id="rtt-ft-js">(function(){var K=${JSON.stringify(KIND)},LBL=${JSON.stringify(KIND_LABEL)},seq=0,SHOW=3,D=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function e(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function today(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function tmr(){var d=new Date();d.setDate(d.getDate()+1);return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function chip(s){if(s===today())return "Today";if(s===tmr())return "Tomorrow";var p=s.split("-"),d=new Date(Date.UTC(+p[0],+p[1]-1,+p[2]));return D[d.getUTCDay()]+" "+M[+p[1]-1]+" "+(+p[2])}
function money(n){return "$"+(n%1?n.toFixed(2):n)}
function card(o,i){var all=o.dates.length+o.more,ds=o.dates.slice(0,3),rest=all-ds.length;
var chips=ds.map(function(d){return '<li>'+e(chip(d))+'</li>'}).join("")+(rest>0?'<li class="is-more">+'+rest+' more</li>':all<=3?'<li class="is-few">'+(all===1?'Last date':'Only '+all+' dates')+'</li>':"");
var lm=o.from!=null?money(o.from):"",st=lm&&o.price.indexOf(lm+" ")===0,unit=o.basis==="group"?"per group":"per person",lead=lm?(st?lm:"from "+lm):"";
var facts=[o.place,o.km!=null?Math.max(1,Math.round(o.km*0.621))+" mi":"",o.duration,o.ages].filter(Boolean).join(" · ");
var img=o.image?'<img class="rtt-ft__img" src="'+e(o.image)+'" alt="" width="96" height="96" loading="lazy" decoding="async">':'<span class="rtt-ft__ph" aria-hidden="true">'+e((o.name||"?").charAt(0))+'</span>';
return '<li class="rtt-ft__c"'+(i>=SHOW?' hidden':'')+'>'+img+'<div class="rtt-ft__b"><h4 class="rtt-ft__n">'+e(o.name)+'</h4><p class="rtt-ft__w">'+e(facts)+'</p><ul class="rtt-ft__ds" aria-label="Open dates">'+chips+'</ul><div class="rtt-ft__f"><p class="rtt-ft__p">'+(lead?'<b>'+e(lead)+'</b>'+e(unit):e(o.price))+'</p><a class="rtt-ft__go" href="'+e(o.book)+'?from='+encodeURIComponent(location.pathname)+'" target="_blank" rel="sponsored noopener" data-ke-skip data-rtt-ft="'+e(o.id)+'" data-pos="'+(i+1)+'">'+e(o.cta||"Get tickets")+'<span class="rtt-sr"> for '+e(o.name)+' (opens in a new tab)</span></a></div></div></li>'}
function sub(kind,when){var w=!when?"":when.k==="today"?" today":when.k==="tomorrow"?" tomorrow":when.k==="wk"?" this weekend":when.k==="nwk"?" next weekend":" on "+chip(when.from);return "Open"+w+" and bookable now"+(kind&&LBL[kind]?" · "+LBL[kind]:"")+". Dates are checked against each booking calendar several times a day."}
window.__rttFt=function(box,pt,label,kind,free,when){var n=++seq,old=box.parentNode&&box.parentNode.querySelector("section[data-rtt-ft]");if(old)old.remove();
if(free||(kind&&!K[kind]))return;if(!window.fetch)return;
var q="lat="+pt.lat.toFixed(3)+"&lng="+pt.lng.toFixed(3)+"&featured=1&limit=8"+(kind?"&k="+K[kind]:"")+(when&&when.from?"&from="+when.from+"&to="+(when.to||when.from):"");
fetch("/__rtt/offers?"+q,{credentials:"omit"}).then(function(r){return r.ok?r.json():null}).then(function(j){if(n!==seq||!box.isConnected||!j||!j.offers||!j.offers.length)return;
var L=j.offers,s=document.createElement("section");s.className="rtt-ft";s.setAttribute("data-rtt-ft","");s.setAttribute("aria-labelledby","rtt-ft-h");
s.innerHTML='<h3 class="rtt-ft__h" id="rtt-ft-h"><span class="rtt-ft__tag">Featured</span>'+(L.length===1?'1 to book':L.length+' to book')+' near '+e(label)+'</h3><p class="rtt-ft__s">'+e(sub(kind,when))+'</p><ul class="rtt-ft__l" role="list">'+L.map(card).join("")+'</ul>'+(L.length>SHOW?'<button type="button" class="rtt-ft__more" aria-expanded="false">Show '+(L.length-SHOW)+' more to book</button>':'')+'<p class="rtt-ft__x">Rally may earn a commission when you book through these links. It never changes the price you pay.</p>';
box.parentNode.insertBefore(s,box);
var mb=s.querySelector(".rtt-ft__more");if(mb)mb.addEventListener("click",function(){[].forEach.call(s.querySelectorAll(".rtt-ft__c[hidden]"),function(c){c.hidden=false});mb.remove();try{if(window.gtag)window.gtag("event","featured_more",{n:L.length})}catch(x){}});
try{if(window.gtag)window.gtag("event","featured_view",{n:L.length,kind:kind||"all",when:when?when.k||"date":"any",place:String(label).slice(0,60)})}catch(x){}}).catch(function(){})};
document.addEventListener("click",function(ev){var a=ev.target.closest&&ev.target.closest("a[data-rtt-ft]");if(!a)return;try{if(window.gtag)window.gtag("event","featured_click",{item_id:a.getAttribute("data-rtt-ft"),position:+a.getAttribute("data-pos")})}catch(x){}});})();</script>`;

// add the row's style and script to the hub (the finder calls window.__rttFt from xnAround in hubsearch.js)
export function hubFeatured(html) {
  if (html.includes('id="rtt-ft-js"')) return html;
  const h = html.search(/<\/head>/i);
  if (h < 0) return html;
  return html.slice(0, h) + FT_CSS + FT_JS + html.slice(h);
}
