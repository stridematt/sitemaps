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

const KIND = { santa: "santa", lights: "lights", parade: "parade", show: "show", market: "market", christkindlmarket: "market", crafts: "craft", train: "train" };

export const FT_CSS = `<style id="rtt-ft-css">
.rtt-ft{margin:4px 0 18px}
.rtt-ft__h{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:0 0 10px}
.rtt-ft__h h3{margin:0;font:800 18px/1.25 "Nunito",sans-serif;color:#2b2622}
.rtt-ft__tag{display:inline-block;margin-right:8px;padding:3px 8px;border-radius:999px;background:#fff1d6;color:#7a4a00;font:800 11.5px/1.3 "Nunito",sans-serif;letter-spacing:.04em;text-transform:uppercase;vertical-align:2px}
.rtt-ft__l{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(240px,78%);gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0;padding:2px 2px 10px;list-style:none;-webkit-overflow-scrolling:touch;scrollbar-width:thin}
.rtt-ft__c{scroll-snap-align:start;display:flex;flex-direction:column;margin:0;border:1px solid #eadfd3;border-radius:16px;background:#fff;overflow:hidden;box-shadow:0 1px 0 rgba(43,38,34,.05)}
.rtt-ft__img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#f3ebe1}
.rtt-ft__ph{display:flex;align-items:center;justify-content:center;width:100%;aspect-ratio:16/9;background:linear-gradient(135deg,#7a1d22,#b3262d);color:#fff;font:800 15px/1.3 "Nunito",sans-serif;text-align:center;padding:12px}
.rtt-ft__b{display:flex;flex-direction:column;gap:6px;padding:12px 12px 14px;flex:1}
.rtt-ft__n{margin:0;font:800 16px/1.3 "Nunito",sans-serif;color:#2b2622}
.rtt-ft__w{margin:0;font:600 13px/1.35 "Nunito",sans-serif;color:#6b625b}
.rtt-ft__d{margin:0;display:inline-block;align-self:flex-start;padding:3px 9px;border-radius:8px;background:#e7f3ea;color:#1f5f33;font:800 12.5px/1.35 "Nunito",sans-serif}
.rtt-ft__f{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:auto;padding-top:8px}
.rtt-ft__p{margin:0;font:600 12.5px/1.3 "Nunito",sans-serif;color:#6b625b}
.rtt-ft__p b{display:block;font:800 17px/1.2 "Nunito",sans-serif;color:#2b2622}
.rtt-ft__go{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:999px;background:#b3262d;color:#fff!important;font:800 14.5px/1 "Nunito",sans-serif;text-decoration:none!important;white-space:nowrap}
.rtt-ft__go:hover{background:#8e1d23}.rtt-ft__go:focus-visible{outline:3px solid #2b2622;outline-offset:2px}
.rtt-ft__x{margin:4px 0 0;font:500 12.5px/1.45 "Nunito",sans-serif;color:#6b625b}
@media (min-width:760px){.rtt-ft__l{grid-auto-flow:row;grid-auto-columns:auto;grid-template-columns:repeat(3,minmax(0,1fr));overflow:visible}}
@media (prefers-reduced-motion:no-preference){.rtt-ft__go{transition:background .15s}}
</style>`;

// window.__rttFt(box, pt, label, kindKey, free, when): fetches and draws the row before the "around" box
export const FT_JS = `<script data-cfasync="false" id="rtt-ft-js">(function(){var K=${JSON.stringify(KIND)},seq=0,D=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function e(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function day(s){var p=s.split("-"),d=new Date(Date.UTC(+p[0],+p[1]-1,+p[2]));return D[d.getUTCDay()]+", "+M[+p[1]-1]+" "+(+p[2])}
function today(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function money(n){return "$"+(n%1?n.toFixed(2):n)}
function card(o,i){var t=today(),nx=o.next===t?"Open today":"Next open "+day(o.next),more=o.dates.length-1+o.more;
var lm=o.from!=null?money(o.from):"",st=lm&&o.price.indexOf(lm+" ")===0,lead=lm?(st?lm:"From "+lm):"",det=st?o.price.slice(lm.length).trim():o.price;
var img=o.image?'<img class="rtt-ft__img" src="'+e(o.image)+'" alt="" width="560" height="315" loading="lazy" decoding="async">':'<span class="rtt-ft__ph" aria-hidden="true">'+e(o.name)+'</span>';
return '<li class="rtt-ft__c">'+img+'<div class="rtt-ft__b"><h4 class="rtt-ft__n">'+e(o.name)+'</h4><p class="rtt-ft__w">'+e(o.operator)+' · '+e(o.place)+(o.km!=null?' · '+Math.max(1,Math.round(o.km*0.621))+' mi':'')+'</p><p class="rtt-ft__d">'+e(nx)+(more>0?' · '+more+' more date'+(more>1?'s':''):'')+'</p><div class="rtt-ft__f"><p class="rtt-ft__p">'+(lead?'<b>'+e(lead)+'</b>':'')+e(det)+(o.basis==="group"?' (whole group)':'')+'</p><a class="rtt-ft__go" href="'+e(o.book)+'?from='+encodeURIComponent(location.pathname)+'" target="_blank" rel="sponsored noopener" data-ke-skip data-rtt-ft="'+e(o.id)+'" data-pos="'+(i+1)+'">'+e(o.cta||"Get tickets")+'<span class="rtt-sr"> for '+e(o.name)+' (opens in a new tab)</span></a></div></div></li>'}
window.__rttFt=function(box,pt,label,kind,free,when){var n=++seq,old=box.parentNode&&box.parentNode.querySelector("[data-rtt-ft]");if(old)old.remove();
if(free||(kind&&!K[kind]))return;if(!window.fetch)return;
var q="lat="+pt.lat.toFixed(3)+"&lng="+pt.lng.toFixed(3)+"&featured=1&limit=6"+(kind?"&k="+K[kind]:"")+(when&&when.from?"&from="+when.from+"&to="+(when.to||when.from):"");
fetch("/__rtt/offers?"+q,{credentials:"omit"}).then(function(r){return r.ok?r.json():null}).then(function(j){if(n!==seq||!box.isConnected||!j||!j.offers||!j.offers.length)return;
var s=document.createElement("section");s.className="rtt-ft";s.setAttribute("data-rtt-ft","");s.setAttribute("aria-label","Featured: book ahead near "+label);
s.innerHTML='<div class="rtt-ft__h"><h3><span class="rtt-ft__tag">Featured</span>Book ahead near '+e(label)+'</h3></div><ul class="rtt-ft__l" role="list">'+j.offers.map(card).join("")+'</ul><p class="rtt-ft__x">Tours and experiences with open dates you can book now, checked against each booking calendar several times a day. Rally may earn a commission from these links.</p>';
box.parentNode.insertBefore(s,box);
try{if(window.gtag)window.gtag("event","featured_view",{n:j.offers.length,kind:kind||"all",when:when?when.k||"date":"any",place:String(label).slice(0,60)})}catch(x){}}).catch(function(){})};
document.addEventListener("click",function(ev){var a=ev.target.closest&&ev.target.closest("[data-rtt-ft]");if(!a||a.tagName!=="A")return;try{if(window.gtag)window.gtag("event","featured_click",{item_id:a.getAttribute("data-rtt-ft"),position:+a.getAttribute("data-pos")})}catch(x){}});})();</script>`;

// add the row's style and script to the hub (the finder calls window.__rttFt from xnAround in hubsearch.js)
export function hubFeatured(html) {
  if (html.includes('id="rtt-ft-js"')) return html;
  const h = html.search(/<\/head>/i);
  if (h < 0) return html;
  return html.slice(0, h) + FT_CSS + FT_JS + html.slice(h);
}
