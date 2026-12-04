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
section.rtt-ft.rtt-ft{margin:6px 0 22px!important;padding:14px 14px 12px!important;border:1px solid #ecdcc6;border-radius:18px;background:#fffaf2;font-family:Nunito,-apple-system,"Segoe UI",sans-serif!important}
.rtt-ft .rtt-ft__k{display:flex;align-items:center;gap:6px;margin:0 0 4px!important;font:800 11.5px/1.3 Nunito,sans-serif!important;letter-spacing:.08em;text-transform:uppercase;color:#9a3b32!important}
.rtt-ft .rtt-ft__k svg{width:14px;height:14px;flex:0 0 auto}
.rtt-ft .rtt-ft__h{margin:0!important;padding:0!important;font:700 16px/1.35 Nunito,sans-serif!important;font-style:normal!important;color:#2b2622!important;letter-spacing:0!important}
.rtt-ft .rtt-ft__s{margin:2px 0 12px!important;font:600 13px/1.4 Nunito,sans-serif!important;color:#6b625b!important}
.rtt-ft .rtt-ft__l{display:grid;gap:10px;margin:0!important;padding:0!important;list-style:none!important}
.rtt-ft .rtt-ft__c{position:relative;display:grid;grid-template-columns:80px 1fr;gap:12px;margin:0!important;padding:10px!important;border:1px solid #eadfd3;border-radius:14px;background:#fff;transition:border-color .15s,box-shadow .15s}
.rtt-ft .rtt-ft__c::before{content:none!important}
.rtt-ft .rtt-ft__c:hover{border-color:#d8c4ad;box-shadow:0 6px 16px -12px rgba(36,57,47,.6)}
.rtt-ft .rtt-ft__c[hidden]{display:none!important}
.rtt-ft .rtt-ft__img,.rtt-ft .rtt-ft__ph{width:80px!important;height:80px!important;margin:0!important;border-radius:11px;object-fit:cover;background:#f3ebe1}
.rtt-ft .rtt-ft__ph{display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}.rtt-ft .rtt-ft__ph svg{width:52%;height:52%;filter:drop-shadow(0 1px 1px rgba(0,0,0,.25))}
.rtt-ft .rtt-ft__b{min-width:0;display:flex;flex-direction:column;gap:4px}
.rtt-ft .rtt-ft__n{margin:0!important;padding:0!important;font:800 15px/1.3 Nunito,sans-serif!important;font-style:normal!important;letter-spacing:0!important;color:#2b2622!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.rtt-ft .rtt-ft__w{margin:0!important;font:600 12.5px/1.35 Nunito,sans-serif!important;color:#6b625b!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rtt-ft .rtt-ft__ds{display:flex;flex-wrap:wrap;gap:5px;margin:2px 0 0!important;padding:0!important;list-style:none!important}
.rtt-ft .rtt-ft__ds li{margin:0!important;padding:2px 8px!important;border-radius:7px;background:#e8f1ea;color:#24533a!important;font:800 12px/1.35 Nunito,sans-serif!important}
.rtt-ft .rtt-ft__ds li::before{content:none!important}
.rtt-ft .rtt-ft__ds li.is-more{background:#f3ebe1;color:#6b625b!important}
.rtt-ft .rtt-ft__ds li.is-few{background:#fff1d6;color:#7a4a00!important}
.rtt-ft .rtt-ft__f{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px}
.rtt-ft .rtt-ft__p{margin:0!important;font:600 12.5px/1.25 Nunito,sans-serif!important;color:#6b625b!important;min-width:0}
.rtt-ft .rtt-ft__p b{display:block;font:800 17px/1.15 Nunito,sans-serif!important;color:#2b2622!important;white-space:nowrap}
.rtt-ft a.rtt-ft__go{position:static;flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 13px 0 16px!important;border:0;border-radius:999px;background:#24392f!important;color:#fff!important;font:700 14.5px/1 Nunito,sans-serif!important;text-decoration:none!important;white-space:nowrap;box-shadow:0 8px 16px -10px rgba(36,57,47,.9)}
.rtt-ft a.rtt-ft__go svg{width:17px;height:17px;transition:transform .15s}
.rtt-ft a.rtt-ft__go::after{content:"";position:absolute;inset:0;border-radius:14px}
.rtt-ft .rtt-ft__c:hover a.rtt-ft__go{background:#18291f!important}.rtt-ft .rtt-ft__c:hover a.rtt-ft__go svg{transform:translateX(2px)}
.rtt-ft a.rtt-ft__go:focus-visible{outline:3px solid #b3262d;outline-offset:2px}
.rtt-ft button.rtt-ft__more{display:flex;align-items:center;justify-content:center;width:100%;min-height:46px;margin:10px 0 0!important;padding:0 16px!important;border:1.5px solid #24392f;border-radius:999px;background:#fff;color:#24392f!important;font:700 14.5px/1 Nunito,sans-serif!important;cursor:pointer}
.rtt-ft button.rtt-ft__more:hover{background:#24392f;color:#fff!important}
.rtt-ft .rtt-sr{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important}
.rtt-ft .rtt-ft__x{margin:10px 2px 0!important;font:500 12px/1.45 Nunito,sans-serif!important;color:#7a6f66!important}
@media (min-width:760px){.rtt-ft .rtt-ft__l{grid-template-columns:repeat(2,minmax(0,1fr))}.rtt-ft .rtt-ft__c{grid-template-columns:92px 1fr}.rtt-ft .rtt-ft__img,.rtt-ft .rtt-ft__ph{width:92px!important;height:92px!important}}
@media (max-width:520px){section.rtt-ft.rtt-ft{padding:12px 10px 10px!important;margin-left:-4px!important;margin-right:-4px!important}.rtt-ft .rtt-ft__c{grid-template-columns:64px 1fr;gap:10px;padding:9px!important}.rtt-ft .rtt-ft__img,.rtt-ft .rtt-ft__ph{width:64px!important;height:64px!important}.rtt-ft .rtt-ft__ds{gap:4px}.rtt-ft .rtt-ft__ds li{padding:2px 7px!important;font-size:11.5px!important}.rtt-ft a.rtt-ft__go{min-height:42px;padding:0 12px 0 14px!important;font-size:14px!important}.rtt-ft a.rtt-ft__go svg{width:15px;height:15px}}
@media (prefers-reduced-motion:reduce){.rtt-ft *{transition:none!important}}
</style>`;

// window.__rttFt(box, pt, label, kindKey, free, when): fetches and draws the row before the "around" box.
// Phones get a compact list (photo, name, where and how far, the next open dates as chips, price and a Get tickets
// button), 3 at first and the rest behind one button; computers get two columns.
export const FT_JS = `<script data-cfasync="false" id="rtt-ft-js">(function(){var K=${JSON.stringify(KIND)},LBL=${JSON.stringify(KIND_LABEL)},seq=0,SHOW=3,D=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function e(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function today(){var d=new Date();return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function tmr(){var d=new Date();d.setDate(d.getDate()+1);return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function chip(s){if(s===today())return "Today";if(s===tmr())return "Tomorrow";var p=s.split("-"),d=new Date(Date.UTC(+p[0],+p[1]-1,+p[2]));return D[d.getUTCDay()]+" "+M[+p[1]-1]+" "+(+p[2])}
var ICO={"lights": "<path d='M2 5c5 4 15 4 20 0'/><path d='M7 8.4v1.6M12 9.4V11M17 8.4V10'/><ellipse cx='7' cy='12.5' rx='1.8' ry='2.6'/><ellipse cx='12' cy='13.5' rx='1.8' ry='2.6'/><ellipse cx='17' cy='12.5' rx='1.8' ry='2.6'/>", "water": "<path d='M3 15h18l-2.5 4h-13z'/><path d='M12 3v12'/><path d='M12 4l6 9h-6'/><path d='M2 21c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1'/>", "santa": "<path d='M4 19h16'/><path d='M5.5 19c0-6.5 3.5-12 9-13 2.5-.4 4.5 2 4.5 5'/><circle cx='19' cy='13' r='2'/><path d='M5 16.5h14'/>", "show": "<path d='M12 3l2.6 5.5 6 .7-4.5 4.1 1.3 6L12 16.3 6.6 19.3l1.3-6-4.5-4.1 6-.7z'/>", "train": "<rect x='5' y='3' width='14' height='13' rx='3'/><path d='M5 10h14'/><circle cx='9' cy='13' r='.6'/><circle cx='15' cy='13' r='.6'/><path d='M9 20l1.5-4M15 20l-1.5-4M7 20h10'/>", "animals": "<circle cx='7' cy='9' r='1.8'/><circle cx='11' cy='6' r='1.8'/><circle cx='15.5' cy='6.5' r='1.8'/><circle cx='18.5' cy='10.5' r='1.8'/><path d='M8 16c0-3 2-5 4.5-5s4.5 2 4 5c-.4 2.3-2.5 3-4.5 3S8 18.3 8 16z'/>", "history": "<path d='M3 11l9-7 9 7'/><path d='M5 10v10h14V10'/><path d='M10 20v-5h4v5'/>", "market": "<path d='M4 9l1.5-5h13L20 9'/><path d='M4 9c0 1.5 1.3 2.5 2.7 2.5S9.3 10.5 9.3 9c0 1.5 1.2 2.5 2.7 2.5s2.7-1 2.7-2.5c0 1.5 1.2 2.5 2.6 2.5S20 10.5 20 9'/><path d='M5 11.5V20h14v-8.5'/>", "food": "<circle cx='12' cy='12' r='8'/><circle cx='9' cy='10' r='.7'/><circle cx='14' cy='9' r='.7'/><circle cx='13' cy='14' r='.7'/><circle cx='9.5' cy='14.5' r='.7'/>", "craft": "<circle cx='12' cy='14' r='6'/><path d='M10 6h4v2h-4z'/><path d='M12 4v2'/><path d='M7 13c3 1.5 7 1.5 10 0'/>", "ornament": "<circle cx='12' cy='14' r='6'/><path d='M10 6h4v2h-4z'/><path d='M12 4v2'/><path d='M7 13c3 1.5 7 1.5 10 0'/>"},PAL={"lights": ["#24392f", "#3f6150", "#f3d27a"], "water": ["#1d4560", "#2f6b8c", "#cfe8f5"], "santa": ["#7a1d22", "#b3262d", "#fff4e6"], "show": ["#3e2a52", "#6a4a86", "#f3e3ff"], "train": ["#24392f", "#3f6150", "#f3e3c3"], "animals": ["#5a3f22", "#8a6a43", "#fbeedd"], "history": ["#4a3b2e", "#7a6450", "#f6eadb"], "market": ["#7a1d22", "#a8432f", "#ffeedd"], "food": ["#6b3d1f", "#a0643a", "#fff0de"], "craft": ["#3e2a52", "#6a4a86", "#f3e3ff"], "ornament": ["#24392f", "#3f6150", "#f3d27a"]};
function ph(o){var ks=" "+(o.kinds||"")+" ",k="ornament",O=["santa", "train", "show", "water", "lights", "animals", "market", "food", "craft", "history"];for(var i=0;i<O.length;i++)if(ks.indexOf(" "+O[i]+" ")>=0){k=O[i];break}var c=PAL[k];return '<span class="rtt-ft__ph" aria-hidden="true" style="background:radial-gradient(circle at 30% 22%,rgba(255,255,255,.18) 0 2px,transparent 3px),radial-gradient(circle at 74% 64%,rgba(255,255,255,.14) 0 1.5px,transparent 2.5px),radial-gradient(circle at 58% 18%,rgba(255,255,255,.12) 0 1.5px,transparent 2.5px),linear-gradient(145deg,'+c[0]+','+c[1]+');color:'+c[2]+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+ICO[k]+'</svg></span>'}
function money(n){return "$"+(n%1?n.toFixed(2):n)}
function card(o,i){var all=o.dates.length+o.more,ds=o.dates.slice(0,2),rest=all-ds.length;
var chips=ds.map(function(d){return '<li>'+e(chip(d))+'</li>'}).join("")+(rest>0?'<li class="is-more">+'+rest+' more</li>':all<=2?'<li class="is-few">'+(all===1?'Last date':'Only '+all+' dates')+'</li>':"");
var lm=o.from!=null?money(o.from):"",st=lm&&o.price.indexOf(lm+" ")===0,unit=o.basis==="group"?"per group":"per person",lead=lm?(st?lm:"from "+lm):"";
var facts=[o.place,o.km!=null?Math.max(1,Math.round(o.km*0.621))+" mi":"",o.duration,o.ages].filter(Boolean).join(" · ");
var img=o.image?'<img class="rtt-ft__img" src="'+e(o.image)+'" alt="" width="96" height="96" loading="lazy" decoding="async">':ph(o);
return '<li class="rtt-ft__c"'+(i>=SHOW?' hidden':'')+'>'+img+'<div class="rtt-ft__b"><p class="rtt-ft__n">'+e(o.name)+'</p><p class="rtt-ft__w">'+e(facts)+'</p><ul class="rtt-ft__ds" aria-label="Open dates">'+chips+'</ul><div class="rtt-ft__f"><p class="rtt-ft__p">'+(lead?'<b>'+e(lead)+'</b>'+e(unit):e(o.price))+'</p><a class="rtt-ft__go" href="'+e(o.book)+'?from='+encodeURIComponent(location.pathname)+'" target="_blank" rel="sponsored noopener" data-ke-skip data-rtt-ft="'+e(o.id)+'" data-pos="'+(i+1)+'">'+e(o.cta||"Get tickets")+'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg><span class="rtt-sr"> for '+e(o.name)+' (opens in a new tab)</span></a></div></div></li>'}
function sub(kind,when){var w=!when?"":when.k==="today"?" today":when.k==="tomorrow"?" tomorrow":when.k==="wk"?" this weekend":when.k==="nwk"?" next weekend":" on "+chip(when.from);return (kind&&LBL[kind]?LBL[kind]+", open":"Open")+w+" with tickets on sale now. Dates checked several times a day."}
window.__rttFt=function(box,pt,label,kind,free,when){SHOW=window.matchMedia&&matchMedia("(min-width:760px)").matches?4:3;var n=++seq,old=box.parentNode&&box.parentNode.querySelector("section[data-rtt-ft]");if(old)old.remove();
if(free||(kind&&!K[kind]))return;if(!window.fetch)return;
var q="lat="+pt.lat.toFixed(3)+"&lng="+pt.lng.toFixed(3)+"&featured=1&limit=8"+(kind?"&k="+K[kind]:"")+(when&&when.from?"&from="+when.from+"&to="+(when.to||when.from):"");
fetch("/__rtt/offers?"+q,{credentials:"omit"}).then(function(r){return r.ok?r.json():null}).then(function(j){if(n!==seq||!box.isConnected||!j||!j.offers||!j.offers.length)return;
var L=j.offers,s=document.createElement("section");s.className="rtt-ft";s.setAttribute("data-rtt-ft","");s.setAttribute("aria-labelledby","rtt-ft-h");
s.innerHTML='<p class="rtt-ft__k"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>Featured · Book ahead</p><p class="rtt-ft__h" id="rtt-ft-h" role="heading" aria-level="3">'+(L.length===1?'1 Christmas experience to book':L.length+' Christmas experiences to book')+' near '+e(label)+'</p><p class="rtt-ft__s">'+e(sub(kind,when))+'</p><ul class="rtt-ft__l" role="list">'+L.map(card).join("")+'</ul>'+(L.length>SHOW?'<button type="button" class="rtt-ft__more" aria-expanded="false">Show '+(L.length-SHOW)+' more</button>':'')+'<p class="rtt-ft__x">Rally may earn a commission when you book through these links. It never changes the price you pay.</p>';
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
