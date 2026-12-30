/* The train museum hub, in the browser (Dec 29 2026, Matt: "completely redo the train museum hub", "powered by a database").
   Plain browser code. tools/museum-db/client.mjs puts it, with the site search's own word reader (readQuery in
   museum-search.js), into museum-hub.gen.js, which is what the page carries. Edit here, then run that script.
   Museums, features and bookable rides come from /rtt/search.json?hub=1 (museum-hub.js reads D1). Towns and the state
   grid come from the page. Everything is under #rtt-mhub with mh- names so nothing collides with the site. */
const R=document.getElementById("rtt-mhub");if(!R||!document.documentElement.classList.contains("rtt-mhub-on"))return;
const $=(i)=>document.getElementById("mh-"+i), esc=(s)=>String(s??"").replace(/[&<>"']/g,(c)=>"&#"+c.charCodeAt(0)+";");
const norm=(s)=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’.]/g,"").replace(/&/g," and ").replace(/[^a-z0-9$-]+/g," ").replace(/\s+/g," ").trim();
const STOP=new Set("a an the and or of in on at to for with near me my our is are can you i we do does there that has have what where which who when how best top good great kids kid children child family families fun things train trains museum museums railroad railroads railway railways rail road ride rides open around close closest find any place places go take from by all us usa".split(" "));
const miles=(a,b,c,d)=>{const r=Math.PI/180,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 7918*Math.asin(Math.sqrt(x))};
const QUICK=[["train_rides","Train rides"],["book","Book online"],["free","Free"],["steam_ride","Steam rides"],["open","Open today"],["dogs","Dog friendly"],["birthday","Birthday parties"],["model_trains","Model trains"],["trolley_ride","Trolley rides"],["play_area","Play areas"],["wheelchair","Wheelchair accessible"],["stroller","Stroller friendly"]];
const IDEAS=[["steam_ride","Ride behind a steam engine"],["cab_ride","Ride up in the cab"],["drive_train","Drive a real train"],["free","Go for free"],["rail_bikes","Pedal a rail bike"],["dinner_train","Eat dinner on a train"],["overnight","Stay the night"],["big_boy","Meet a Big Boy"]];
const GRP={ride:"Ride",season:"Holidays and events",see:"See",history:"History",kids:"For kids",visit:"Planning your visit"};
const NOTE={closed:"Closed for good",paused:"Not running now","no public hours":"No public hours","by appointment":"By appointment"};
const TAGS=[["steam_ride","Steam rides"],["train_rides","Train rides"],["trolley_ride","Trolley rides"],["mini_ride","Ride on trains"],["play_area","Play area"],["climb_aboard","Climb aboard"],["model_trains","Model trains"],["hands_on","Hands on"],["cab_ride","Cab rides"],["rail_bikes","Rail bikes"],["dinner_train","Dinner train"],["stroller","Stroller friendly"],["wheelchair","Wheelchair accessible"],["dogs","Dog friendly"],["gift_shop","Gift shop"]];
const EX=["steam rides near Chicago","free museums in Texas","dog friendly train rides Pennsylvania","birthday party Georgia","Big Boy","steamtown dogs"];
const QL=new Set(),OPENG=new Set(["ride"]);
const when=(d)=>{const [y,m,x]=d.split("-").map(Number),t=new Date(y,m-1,x),n=new Date();n.setHours(0,0,0,0);return t<=n?"Today":t-n<=864e5?"Tomorrow":t.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})};
const usd=(p)=>"$"+(Number.isInteger(p)?p:p.toFixed(2)),book=(m)=>{let u="/__rtt/book/"+encodeURIComponent(m.bk.id)+"?from=museum_hub";try{u=window.rttBk.link(u)}catch(x){}return esc(u)};
let D,M,LAB,ST={},WI,TOWNS,VOC,shown=12,sel=-1,sug=[];
const S={f:new Set(),st:"",pl:null,tx:[],max:null,days:[]};

const today=new Date(),dn=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const openOn=(m,d)=>!!m.d&&m.d.split(",").includes(d)&&(!m.mo||m.mo.split(",").includes(String(today.getMonth()+1)))&&m.z!=="closed"&&m.z!=="paused";
const hasF=(m,k)=>k==="book"?!!m.bk:k==="free"?!!m.fr:k==="open"?openOn(m,dn[today.getDay()]):m.F.has(k);
const lab=(k)=>k==="book"?"Book online":k==="free"?"Free to visit":k==="open"?"Open today":LAB[k]||k;

/* the words typed, read the way the site search reads them */
function near1(a,b){if(Math.abs(a.length-b.length)>2)return 9;let p=[...Array(b.length+1).keys()],pp=null;for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(pp&&i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],pp[j-2]+1)}pp=p;p=c}return p[b.length]}
function town(t,st){const L=TOWNS.get(t);if(!L)return null;return L.find((x)=>!st||x.s===st)||null}
function read(q,typing){
  const o={f:[],st:"",pl:null,tx:[],max:null,days:[],fix:""};let t=norm(q);if(!t)return o;
  t=t.split(" ").map((w,i,a)=>{if(w.length<5||VOC.has(w)||VOC.has(w.replace(/s$/,""))||WI[w]||STOP.has(w)||(typing&&i===a.length-1))return w;if(RTTREAD.readQuery(w).feats.length)return w;const mx=w.length<10?1:2;let b=null;for(const [v,n] of VOC)if(v[0]===w[0]){const k=near1(w,v);if(k<=mx&&(!b||k<b.k||(k===b.k&&n>b.n)))b={k,n,v}}if(b){o.fix=b.v;return b.v}return w}).join(" ");
  const place=!!town(t)||D.tiles.some((x)=>norm(x.n)===t);const named=!place&&t.length>7&&M.filter((m)=>m.N===t||(t.split(" ").length>1&&(m.N.startsWith(t)||(m.N.length>8&&t.includes(m.N)))));
  if(named&&named.length&&named.length<6){o.name=new Set(named.map((m)=>m.s));const r=RTTREAD.readQuery(t.replace(named[0].N," "));o.ask=r.feats[0]||(r.free?"free":"");return o}
  const r=RTTREAD.readQuery(t.replace(/\bopen (now|today)\b/,"today"));o.f=r.feats.filter((k)=>LAB[k]);if(r.free)o.f.push("free");if(r.maxPrice)o.max=r.maxPrice;o.days=r.days||[];if(r.rel==="today")o.f.push("open");if(r.rel==="tomorrow")o.days=[dn[(today.getDay()+1)%7]];
  if(/\brides?\b/.test(r.rest)&&!o.f.length)o.f.push("train_rides");if(r.age!=null&&r.age<=5&&!o.f.length)o.f.push("play_area");
  let rest=" "+r.rest+" ";const comma=String(q).match(/,\s*([A-Za-z]{2})\s*$/);if(comma&&ST[comma[1].toUpperCase()]){o.st=comma[1].toUpperCase();rest=rest.replace(new RegExp(" "+o.st.toLowerCase()+" $")," ")}
  const bare=rest.split(" ").filter((x)=>x&&!STOP.has(x)).join(" "),city=!o.st&&!D.tiles.some((x)=>norm(x.n)===bare)&&town(bare);if(city){o.pl=city;return o}   // "kansas city" is a city, not Kansas
  if(!o.st)for(const s of D.tiles.slice().sort((a,b)=>b.n.length-a.n.length)){const n=norm(s.n);if(rest.includes(" "+n+" ")){if(town(rest.trim())&&["new york","washington"].includes(n)&&!/state/.test(rest))break;o.st=s.s;rest=rest.replace(n," ").replace(/ state /," ");break}}
  let w=rest.trim().split(/\s+/).filter(Boolean);
  for(let n=Math.min(3,w.length);n&&!o.pl;n--)for(let i=0;i+n<=w.length;i++){const p=w.slice(i,i+n).join(" ");if(n===1&&(STOP.has(p)||p.length<4))continue;const c=town(p,o.st);if(c&&(c.r<12||(o.st&&n===w.length)||w[i-1]==="near"||w[i-1]==="in"||!M.some((m)=>m.W.has(p)))){o.pl=c;w.splice(i,n);break}}
  o.tx=w.filter((x)=>!STOP.has(x)&&x.length>1);if(r.wheels)o.tx.push(r.wheels);
  // one word that is only one museum's name, with a question: "steamtown dogs"
  if(o.tx.length===1&&o.tx[0].length>5&&!o.pl){const h=M.filter((m)=>m.n&&(" "+m.N+" ").includes(" "+o.tx[0]+" "));if(h.length===1&&(o.f.length||!o.st)){o.name=new Set([h[0].s]);o.ask=o.f[0]||"";o.f=[];o.tx=[]}}
  return o}
function word(m,x,typing){return m.W.has(x)||m.W.has(x.replace(/s$/,""))||(typing&&x.length>2&&m.L.some((y)=>y.startsWith(x)))||(WI[x]&&WI[x].has(m.i))}

function eff(){const raw=$("q").value.trim(),one=read(raw,true),o=!one.name&&!one.f.length&&!one.pl&&!one.st&&one.tx.length&&!M.some((m)=>one.tx.every((x)=>word(m,x,true)))?read(raw,false):one,e={f:new Set([...S.f,...o.f]),st:o.st||S.st,pl:o.pl||S.pl,tx:[...S.tx,...o.tx],max:o.max??S.max,days:o.days.length?o.days:S.days,name:o.name,fix:o.fix,ask:o.ask,raw};if(o.pl&&!o.st)e.st="";if(o.st&&!o.pl)e.pl=null;return e}
function pass(m,e,skipSt,skipF){
  if(e.name)return e.name.has(m.s);if(m.z==="closed")return false;
  if(!skipSt&&e.st&&!e.pl&&m.st!==e.st)return false;
  for(const k of e.f)if(k!==skipF&&!hasF(m,k))return false;
  if(e.max!=null&&!(m.fr===1||(m.$&&m.$<=e.max)))return false;if(e.days.length&&!e.days.some((d)=>openOn(m,d)))return false;
  return e.tx.every((x)=>word(m,x,true))}

function run(){
  const e=eff();let rows=M.filter((m)=>pass(m,e)),note="";
  if(e.name&&rows.length===1&&e.ask){const m=rows[0],y=hasF(m,e.ask);note=`<b>${esc(lab(e.ask))}:</b> ${y?(m.l&&m.l[e.ask]?"Yes, with limits. "+esc(m.l[e.ask]):"Yes."):m.no&&m.no[e.ask]?"No. "+esc(m.no[e.ask]):"We do not know yet. Call before you go."}`}
  if(!rows.length&&!e.name&&e.tx.length&&(e.f.size||e.st||e.pl)){const k={...e,tx:[]};rows=M.filter((m)=>pass(m,k));if(rows.length){note=`Nothing matches “${esc(e.tx.join(" "))}”, so these match the rest of your search.`;e.tx=[]}}
  if(!rows.length&&e.st&&!e.pl){const T=M.filter((m)=>m.st===e.st&&m.la),c=T.length&&{la:T.reduce((a,m)=>a+m.la,0)/T.length,lo:T.reduce((a,m)=>a+m.lo,0)/T.length};rows=M.filter((m)=>pass(m,e,true)&&m.la).map((m)=>({m,x:c?miles(c.la,c.lo,m.la,m.lo):0})).sort((a,b)=>a.x-b.x).slice(0,6).map((x)=>x.m);if(rows.length){note=`None in ${esc(ST[e.st].n)} that we know of. These are the closest.`;e.over=1}}
  const P=e.pl;rows=rows.map((m)=>({m,mi:P&&m.la?miles(P.la,P.lo,m.la,m.lo):null}));
  let far=0;if(P&&!e.name){const c=rows.filter((x)=>x.mi!=null&&x.mi<=150);if(c.length)rows=c;else{rows=rows.filter((x)=>x.mi!=null).sort((a,b)=>a.mi-b.mi).slice(0,6);far=rows.length}}
  if(far)note=`Nothing within 150 miles of ${esc(P.n)}. These are the closest.`;
  const bad=(m)=>m.z==="no public hours"||m.z==="paused"?1:0,hit=(m)=>e.tx.filter((x)=>m.W.has(x)).length,so=$("sort").value;
  if(!e.over)rows.sort((a,b)=>so==="name"?a.m.n.localeCompare(b.m.n):(so==="near"||P)&&a.mi!=null&&b.mi!=null?a.mi-b.mi:bad(a.m)-bad(b.m)||hit(b.m)-hit(a.m)||(b.m.bk?1:0)-(a.m.bk?1:0)||(b.m.p||0)-(a.m.p||0)||(b.m.ver||0)-(a.m.ver||0)||a.m.n.localeCompare(b.m.n));
  if(e.fix&&!note)note=`Showing results for “${esc(e.fix)}”.`;
  if(e.f.has("open")||e.days.length)note=(note?note+" ":"")+`Only the ${M.filter((m)=>m.d).length} museums with posted hours can show here. Check before you drive.`;
  $("sort").options[1].disabled=!P;
  const any=e.f.size||e.st||P||e.tx.length||e.name||e.max!=null||e.days.length,n=rows.length;
  $("count").textContent=!any?"Good places to start":n?`${n} museum${n===1?"":"s"}${P&&!e.name?far?"":" near "+P.n:e.st&&!e.over&&!e.name?" in "+ST[e.st].n:""}`:"No museum matches that";
  $("note").hidden=!note&&n>0;$("note").innerHTML=n?note:"Try fewer words, a town, or tap a state on the map.";
  // the list is four runs of cards with an ad place between each, so an ad never moves or reloads while someone types
  const cards=rows.slice(0,shown).map((x)=>row(x,e)),cut=[0,4,12,24,1e9];for(let i=0;i<4;i++){$("l"+(i+1)).innerHTML=cards.slice(cut[i],cut[i+1]).join("");if(i)$("ad"+i).hidden=i>1&&cards.length<=cut[i-1]}$("more").hidden=n<=shown;$("more").textContent=`Show more (${n-shown} left)`;
  $("feat").hidden=!!any;$("done").textContent=n?`Show ${n} museum${n===1?"":"s"}`:"No matches";const fc=S.f.size+(S.st||S.pl?1:0);$("fbtn").innerHTML="Map and filters"+(fc?`<b>${fc}</b>`:"");chips(e);map(e);quick(e);$("clr").hidden=!$("q").value}
function row({m,mi},e){
  const wd=dn[today.getDay()],st=NOTE[m.z],open=!st&&m.d?openOn(m,wd):null,cost=m.fr?(m.fr===2?"Free to visit, rides extra":"Free"):m.$?usd(m.$)+" adults":"";
  const why=[...e.f].filter((k)=>k!=="train_rides"&&k!=="free"&&k!=="open"&&k!=="book"&&hasF(m,k)),tags=TAGS.filter(([k])=>m.F.has(k)&&!e.f.has(k)&&!(k==="train_rides"&&m.F.has("steam_ride"))).slice(0,why.length?3:4).map((x)=>x[1]);
  const lim=why.map((k)=>m.l&&m.l[k]).filter(Boolean)[0],g="/museums/"+esc(m.s),on=QL.has(m.s);
  const has=[why.length?`<b>${why.map((k)=>esc(lab(k))).join(", ")}</b>`:"",tags.length?`<span>${tags.join(" · ")}</span>`:""].filter(Boolean).join(" · ");
  const all=m.f.filter((k)=>LAB[k]).map((k)=>LAB[k]),q=on?`<dl class="mh-ql" id="mh-ql-${esc(m.s)}">${m.bk?`<dt>Book</dt><dd>${esc(m.bk.n)}, from ${usd(m.bk.p)}${m.bk.dur?", about "+esc(m.bk.dur):""}. Next date: ${when(m.bk.nx)}.</dd>`:""}<dt>Hours</dt><dd>${esc(m.h||"Not posted. Check before you go.")}</dd><dt>Admission</dt><dd>${esc(m.a||"Not posted.")}</dd>${m.v?`<dt>Plan for</dt><dd>${m.v[0]===m.v[1]?m.v[0]:m.v[0]+" to "+m.v[1]} minutes</dd>`:""}${lim?`<dt>Good to know</dt><dd>${esc(lim)}</dd>`:""}${all.length?`<dt>What’s there</dt><dd>${esc(all.slice(0,14).join(", "))}${all.length>14?", and "+(all.length-14)+" more":""}</dd>`:""}${m.b?`<dt>About</dt><dd>${esc(m.b)}</dd>`:""}</dl>`:"";
  return `<li class="mh-card${m.bk?" mh-ph":""}">${m.bk?`<a class="mh-im" href="${book(m)}" target="_blank" rel="noopener sponsored" data-bk="${esc(m.s)}" tabindex="-1" aria-hidden="true"><img src="${esc(m.bk.img)}" alt="" width="720" height="450" loading="lazy" decoding="async"></a>`:""}<div>
<div class="mh-top"><h3><a href="${g}">${esc(m.n)}</a></h3>${mi!=null?`<span class="mh-mi">${mi<1?"Right here":Math.round(mi)+" mi"}</span>`:""}</div>
<div class="mh-pl">${esc([(m.t?m.t+", ":"")+m.st,m.k].filter(Boolean).join(" · "))}</div>
<div class="mh-st">${st?`<span class="mh-x"><i></i>${st}</span>`:open===true?'<span class="mh-o"><i></i>Open today</span>':open===false?"<span><i></i>Closed today</span>":""}${cost?`<span>${cost}</span>`:""}</div>
${has?`<p class="mh-has">${has}</p>`:""}
<div class="mh-act">${m.bk?`<a class="mh-btn" href="${book(m)}" target="_blank" rel="noopener sponsored" data-bk="${esc(m.s)}">Check dates · from ${usd(m.bk.p)}<span class="mh-sr"> for ${esc(m.n)} (opens in a new tab)</span></a>`:""}<button type="button" class="mh-lk" data-ql="${esc(m.s)}" aria-expanded="${on}" aria-controls="mh-ql-${esc(m.s)}">${on?"":`<span class="mh-sr">${esc(m.n)}: </span>`}${on?"Hide details":"Quick look"}</button><a class="mh-lk" href="${g}">Full guide<span class="mh-sr">: ${esc(m.n)}</span></a></div></div>${q}</li>`}
function chips(){const c=[];if(S.pl)c.push(["pl","Near "+S.pl.n+(S.pl.s?", "+S.pl.s:"")]);else if(S.st)c.push(["st",ST[S.st].n]);S.f.forEach((k)=>c.push(["f:"+k,lab(k)]));S.tx.forEach((x)=>c.push(["t:"+x,"“"+x+"”"]));if(S.max!=null)c.push(["max","$"+S.max+" or less"]);if(S.days.length)c.push(["days","Open "+S.days.join(" or ")]);
  $("chips").innerHTML=c.map(([k,l])=>`<button type="button" data-x="${esc(k)}" aria-label="Remove ${esc(l)}">${esc(l)} ×</button>`).join("")+(c.length>1?'<button type="button" class="mh-all" data-x="all">Start over</button>':"")}
function map(e){const n={},pool=e.name?M:M.filter((m)=>pass(m,{...e,pl:null},true));pool.forEach((m)=>n[m.st]=(n[m.st]||0)+1);const mx=Math.max(1,...Object.values(n));
  $("map").innerHTML=D.tiles.map((t)=>{const c=n[t.s]||0,on=(e.pl?e.pl.s:e.st)===t.s;return `<button type="button" data-s="${t.s}" data-z="${c?0:1}" aria-pressed="${on}" title="${esc(t.n)}" style="grid-column:${t.c};grid-row:${t.r};--v:${c?14+76*Math.sqrt(c/mx):0}"><span aria-hidden="true">${t.s}</span><span class="mh-sr">${esc(t.n)}, </span><small>${c?c:'<span aria-hidden="true">·</span><span class="mh-sr">0</span>'}<span class="mh-sr"> museum${c===1?"":"s"}</span></small></button>`}).join("");
  $("stsel").value=e.pl?"":e.st||"";const k=Object.keys(n).length;$("mapnote").textContent=e.f.size||e.tx.length||e.max!=null?`${pool.length} across ${k} state${k===1?"":"s"}. Every number changes as you search.`:"Every number changes as you search."}
function quick(e){const cnt=(k)=>{const x={...e,f:new Set([...e.f,k])};return M.reduce((a,m)=>a+(pass(m,x)&&(!e.pl||(m.la&&miles(e.pl.la,e.pl.lo,m.la,m.lo)<=150))?1:0),0)},b=(k,l)=>{const on=e.f.has(k),c=cnt(k);return `<button type="button" class="mh-pill" data-k="${k}" aria-pressed="${on}"${!c&&!on?" disabled":""}>${esc(l)}<small>${c}</small></button>`};
  const s=$("quick").scrollLeft;$("quick").innerHTML=QUICK.map(([k,l])=>b(k,l)).join("");$("quick").scrollLeft=s;
  // each group folds; the ones in use, and any the reader opened, stay open
  $("groups").innerHTML=Object.keys(GRP).map((g)=>{const d=D.defs.filter((x)=>x.grp===g),on=d.filter((x)=>e.f.has(x.key)).length;return `<details data-g="${g}"${OPENG.has(g)||on?" open":""}><summary>${GRP[g]}${on?` <b>${on}</b>`:""}</summary><div>${d.map((x)=>b(x.key,x.label)).join("")}</div></details>`}).join("")}

/* suggestions under the box */
function suggest(){const q=norm($("q").value);sug=[];if(!q)sug=EX.map((l)=>({l,r:"",ex:1}));if(q.length>1){
  const last=q.split(" ").pop();
  M.filter((m)=>m.N.startsWith(q)||(q.length>3&&(" "+m.N).includes(" "+q))).slice(0,4).forEach((m)=>sug.push({l:m.n,r:(m.t?m.t+", ":"")+m.st,go:m.s}));
  D.tiles.filter((t)=>norm(t.n).startsWith(q)).slice(0,2).forEach((t)=>sug.push({l:t.n,r:M.filter((m)=>m.st===t.s&&m.z!=="closed").length+" museums",v:t.n}));
  [...TOWNS.keys()].filter((k)=>k.startsWith(q)).flatMap((k)=>TOWNS.get(k)).sort((a,b)=>a.r-b.r).slice(0,3).forEach((c)=>sug.push({l:"Near "+c.n+", "+c.s,r:"",pl:c}));
  if(q.length>2)D.defs.filter((x)=>norm(x.label).startsWith(q)||norm(x.label).split(" ").some((w)=>w.startsWith(q))).slice(0,3).forEach((x)=>sug.push({l:x.label,r:M.filter((m)=>m.F.has(x.key)&&m.z!=="closed").length+" museums",k:x.key}))}
  sug=sug.slice(0,7);sel=-1;$("ac").innerHTML=(sug[0]&&sug[0].ex?'<li class="mh-cap" role="presentation">Try one of these</li>':"")+sug.map((s,i)=>`<li role="option" id="mh-o${i}" aria-selected="false" data-i="${i}"><b>${esc(s.l)}</b><small>${esc(s.r)}</small></li>`).join("");open(sug.length>0);$("sugn").textContent=q&&sug.length?sug.length+(sug.length===1?" suggestion. ":" suggestions. ")+"Use the up and down arrow keys.":""}
function open(v){$("ac").hidden=!v;$("q").setAttribute("aria-expanded",v);if(!v)$("q").removeAttribute("aria-activedescendant")}
function pick(s){open(false);if(s.ex){$("q").value=s.l;commit();land();up();return}if(s.go){$("q").value=s.l;shown=12;run();return}$("q").value="";if(s.k)S.f.add(s.k);if(s.pl){S.pl=s.pl;S.st=""}if(s.v){S.st=D.tiles.find((t)=>t.n===s.v).s;S.pl=null}shown=12;run()}
function commit(){open(false);const e=eff();if(e.name||!e.raw)return;S.f=e.f;S.st=e.pl?"":e.st;S.pl=e.pl;S.tx=[...new Set(e.tx)];S.max=e.max;S.days=e.days;$("q").value="";shown=12;run()}
const land=()=>$("count").focus({preventScroll:true});
const say=(t)=>{$("msg").textContent=t;$("msg").hidden=!t};
const toggle=(k)=>{if($("q").value)commit();S.f.has(k)?S.f.delete(k):S.f.add(k);shown=12;run()};
const up=()=>{const y=$("find").getBoundingClientRect().top+scrollY-R.querySelector(".mh-bar").offsetHeight+4;if(scrollY<y+40&&scrollY>y-300)return;scrollTo({top:y,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})};

const GEO=JSON.parse($("geo").textContent);
// the towns people can type ("near Pittsburgh") are the old hub's own list, already in the page
try{GEO.g=JSON.parse(document.getElementById("rtt-mh-data").textContent).g}catch(x){GEO.g={}}
// the soft wash behind the top of the page, on the section this sits in (it runs edge to edge there)
try{const sec=R.closest(".page-section"),bg=sec&&(sec.querySelector(".section-background")||sec);if(bg)bg.style.setProperty("background","radial-gradient(60% 420px at 96% 0,#dfeaee 0,transparent 70%),radial-gradient(42% 380px at 100% 300px,#f8d9d2 0,transparent 70%),radial-gradient(35% 300px at 60% 0,#f3e6c8 0,transparent 70%),#fbf5ea","important")}catch(x){}
// Squarespace sized this block's grid rows for the old hub (about 46,000 pixels tall), which left a long blank stretch
// under the new one. With the old hub hidden the block is as tall as what is in it, and the gap above the title closes.
try{const fe=R.closest(".fluid-engine");if(fe){fe.style.setProperty("display","block","important");fe.style.setProperty("min-height","0","important")}
  const cw=R.closest(".content-wrapper");if(cw){cw.style.setProperty("padding-top","12px","important");cw.style.setProperty("padding-bottom","40px","important")}}catch(x){}
try{document.documentElement.style.scrollPaddingTop="96px"}catch(x){}
fetch("/rtt/search.json?hub=1").then((r)=>r.json()).then((res)=>{
  const j=res&&res.hub;if(!j||!j.m||j.m.length<600)throw new Error("no museums");j.tiles=GEO.tiles;j.g=GEO.g;
  D=j;M=j.m;LAB=Object.fromEntries(j.defs.map((x)=>[x.key,x.label]));j.tiles.forEach((t)=>ST[t.s]=t);
  WI={__proto__:null};for(const k in j.w)WI[k]=new Set(j.w[k].split(".").map((x)=>parseInt(x,36)));
  VOC=new Map();TOWNS=new Map();const tn=(n,s,la,lo,r)=>{const k=norm(n);const L=TOWNS.get(k)||[];if(!L.some((x)=>x.s===s))L.push({n,s,la,lo,r});TOWNS.set(k,L)};
  for(const s in j.g)j.g[s].split("~").forEach((x,i)=>{const p=x.split(",");if(p.length>2)tn(p[0],s,p[1]/100,p[2]/100,i)});
  M.forEach((m,i)=>{m.i=i;m.F=new Set(m.f);m.N=norm(m.n);m.W=new Set((m.N+" "+norm(m.t)).split(/[ -]/).filter((x)=>x.length>1));m.L=[...m.W];m.W.forEach((x)=>{if(x.length>3)VOC.set(x,(VOC.get(x)||0)+1)});if(m.la&&m.t&&!TOWNS.get(norm(m.t))?.some((x)=>x.s===m.st))tn(m.t,m.st,m.la,m.lo,60)});
  TOWNS.forEach((L,k)=>{L.sort((a,b)=>a.r-b.r);k.split(" ").forEach((x)=>{if(x.length>3&&!VOC.has(x))VOC.set(x,1)})});j.tiles.forEach((t)=>norm(t.n).split(" ").forEach((x)=>VOC.set(x,99)));"dogs steam friendly birthday caboose playground trolley toddlers rides museum museums train trains railroad near with free".split(" ").forEach((x)=>VOC.set(x,99));
  $("ideas").innerHTML=IDEAS.map(([k,l])=>`<button type="button" data-k="${k}"><b>${M.filter((m)=>m.z!=="closed"&&hasF(m,k)).length}</b><strong>${l}</strong></button>`).join("");
  const F=M.filter((m)=>m.bk).sort((a,b)=>a.bk.nx.localeCompare(b.bk.nx)||a.bk.p-b.bk.p);
  $("strip").innerHTML=F.map((m)=>`<li><a class="mh-im" href="${book(m)}" target="_blank" rel="noopener sponsored" data-bk="${esc(m.s)}" tabindex="-1" aria-hidden="true"><img src="${esc(m.bk.img)}" alt="" width="720" height="450" loading="lazy" decoding="async"><span class="mh-when">${when(m.bk.nx)==="Today"?"Running today":"Next "+when(m.bk.nx)}</span></a><div class="mh-tx"><h3><a href="/museums/${esc(m.s)}">${esc(m.n)}</a></h3><div class="mh-rd">${esc(m.bk.n)}</div><div class="mh-pl">${esc(m.t+", "+m.st)}${m.bk.dur?" · "+esc(m.bk.dur):""}</div><div class="mh-ft"><span class="mh-pr"><small>from</small>${usd(m.bk.p)}</span><a class="mh-btn" href="${book(m)}" target="_blank" rel="noopener sponsored" data-bk="${esc(m.s)}">Check dates<span class="mh-sr"> for ${esc(m.n)} (opens in a new tab)</span></a></div></div></li>`).join("");
  const step=(d)=>$("strip").scrollBy({left:d*($("strip").firstElementChild.offsetWidth+16)*2,behavior:"smooth"});$("prev").onclick=()=>step(-1);$("next").onclick=()=>step(1);
  const sheet=(v)=>{const sd=$("side");sd.classList.toggle("mh-open",v);$("shade").hidden=!v;document.body.style.overflow=v?"hidden":"";
    if(v){sd.setAttribute("role","dialog");sd.setAttribute("aria-modal","true");$("shx").focus()}else{sd.setAttribute("role","region");sd.removeAttribute("aria-modal");if(document.activeElement&&sd.contains(document.activeElement))$("fbtn").focus()}$("fbtn").setAttribute("aria-expanded",v)};
  $("side").addEventListener("keydown",(ev)=>{if(ev.key!=="Tab"||!$("side").classList.contains("mh-open"))return;const f=[...$("side").querySelectorAll("button:not([disabled]),select,summary,a[href]")].filter((x)=>x.offsetParent!==null||x===document.activeElement);if(!f.length)return;const a=f[0],z=f[f.length-1];if(ev.shiftKey&&document.activeElement===a){ev.preventDefault();z.focus()}else if(!ev.shiftKey&&document.activeElement===z){ev.preventDefault();a.focus()}});
  $("stsel").onchange=()=>{if($("q").value)commit();S.st=$("stsel").value;S.pl=null;shown=12;run()};
  $("fbtn").onclick=()=>sheet(true);$("shx").onclick=$("shade").onclick=()=>sheet(false);$("done").onclick=()=>{sheet(false);up()};document.addEventListener("keydown",(ev)=>{if(ev.key==="Escape"&&$("side").classList.contains("mh-open"))sheet(false)});
  $("q").addEventListener("focus",()=>{if(!$("q").value)suggest()});
  const stick=new IntersectionObserver(([e])=>R.querySelector(".mh-bar").classList.toggle("mh-stuck",!e.isIntersecting&&e.boundingClientRect.top<0));stick.observe($("sen"));
  const live=M.filter((m)=>m.z!=="closed");$("stats").innerHTML=[[M.length,"museums and rail sites"],[live.filter((m)=>hasF(m,"train_rides")).length,"with train rides"],[live.filter((m)=>m.fr).length,"free to visit"],[F.length,"to book online"]].map(([n,l])=>`<li><b>${n}</b> ${l}</li>`).join("");
  // the site search sends people here with their words (?q=), the home page with rides only (?show=rides); the old
  // hub's #find still lands on the list
  let q0="";try{const P=new URLSearchParams(location.search);if(P.get("show")==="rides")S.f.add("train_rides");q0=(P.get("q")||"").slice(0,80).trim()}catch(x){}
  run();
  if(/^near me$/i.test(q0))q0="";if(q0){$("q").value=q0;commit();if($("q").value)run()}
  if(q0||location.hash==="#find"||S.f.size)setTimeout(up,60);
  $("q").addEventListener("input",()=>{say("");shown=12;suggest();run()});
  $("q").addEventListener("keydown",(ev)=>{if((ev.key==="ArrowDown"||ev.key==="ArrowUp")&&!$("ac").hidden){ev.preventDefault();sel=(sel+(ev.key==="ArrowDown"?1:-1)+sug.length+(sel<0&&ev.key==="ArrowUp"?1:0))%sug.length;[...$("ac").querySelectorAll("[data-i]")].forEach((l,i)=>l.setAttribute("aria-selected",i===sel));$("q").setAttribute("aria-activedescendant","mh-o"+sel)}else if(ev.key==="Escape")open(false)});
  $("f").addEventListener("submit",(ev)=>{ev.preventDefault();if(sel>=0&&!$("ac").hidden)pick(sug[sel]);else commit();land();up()});
  $("ac").addEventListener("mousedown",(ev)=>{ev.preventDefault();const l=ev.target.closest("li[data-i]");if(l)pick(sug[+l.dataset.i])});$("q").addEventListener("blur",()=>open(false));
  $("clr").onclick=()=>{$("q").value="";open(false);run();$("q").focus()};
  R.addEventListener("click",(ev)=>{const a=ev.target.closest("a[data-bk]");if(a){const m=M.find((x)=>x.s===a.dataset.bk);try{if(m&&window.gtag)window.gtag("event","fareharbor_paid_click",{from:"museum_hub",offer_id:m.bk.id,item_name:m.bk.n.slice(0,100),partner:m.bk.id.split(":")[1]||"",value:m.bk.p,currency:"USD"})}catch(x){}return}
    const sm=ev.target.closest("#mh-groups summary");if(sm){const g=sm.parentElement.dataset.g;sm.parentElement.open?OPENG.delete(g):OPENG.add(g);return}
    const b=ev.target.closest("button");if(!b)return;if(b.dataset.ql){const k=b.dataset.ql;QL.has(k)?QL.delete(k):QL.add(k);run();document.querySelector(`[data-ql="${CSS.escape(k)}"]`)?.focus({preventScroll:true});return}if(b.dataset.k){if(b.closest("#mh-ideas")){S.f=new Set([b.dataset.k]);S.st="";S.pl=null;S.tx=[];S.max=null;S.days=[];$("q").value="";shown=12;run();up()}else toggle(b.dataset.k)}
    else if(b.dataset.s){if($("q").value)commit();const on=S.st===b.dataset.s&&!S.pl;S.st=on?"":b.dataset.s;S.pl=null;shown=12;run();document.querySelector(`#mh-map [data-s="${b.dataset.s}"]`)?.focus({preventScroll:true})}
    else if(b.dataset.x){const x=b.dataset.x;if(x==="all"){S.f.clear();S.st="";S.pl=null;S.tx=[];S.max=null;S.days=[];$("q").value=""}else if(x==="pl")S.pl=null;else if(x==="st")S.st="";else if(x==="max")S.max=null;else if(x==="days")S.days=[];else if(x[0]==="f")S.f.delete(x.slice(2));else S.tx=S.tx.filter((t)=>t!==x.slice(2));shown=12;run();land()}});
  $("more").onclick=()=>{const was=shown;shown+=24;run();const nx=$("list").querySelectorAll(".mh-card h3 a")[was];if(nx)nx.focus({preventScroll:true});else land()};$("sort").onchange=run;
  $("me").onclick=()=>{const no=()=>{say("We could not get your location. Type your town instead.");$("q").focus()};if(!navigator.geolocation)return no();navigator.geolocation.getCurrentPosition((p)=>{say("");S.pl={n:"you",s:"",la:p.coords.latitude,lo:p.coords.longitude};S.st="";shown=12;run();up()},no,{timeout:8000})};
}).catch(()=>{$("count").textContent="The museum search is taking a break";$("note").hidden=false;$("note").textContent="Reload the page to try again, or pick your state below.";$("feat").hidden=true});
