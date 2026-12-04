/* ---- Dec 1 2026: the Spanish (Spain) copies of the city page scripts, built like fr-client.js. Every swap must
   match exactly once. ---- */
import { swapAll } from "./fr-client.js";

const ES_DATES = [
  ['var MO=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],MOL=["January","February","March","April","May","June","July","August","September","October","November","December"],WD=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],WDL=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];', 'var MO=["ene","feb","mar","abr","may","jun","jul","ago","sept","oct","nov","dic"],MOL=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],WD=["dom","lun","mar","mié","jue","vie","sáb"],WDL=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];function d1(n){return String(n);}'],
  ['function t12(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "";var h=+m[1];return (h%12||12)+(m[2]==="00"?"":":"+m[2])+"\\u00a0"+(h<12?"am":"pm");}', 'function t12(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "";return (+m[1])+":"+m[2];}'],
  ['function sh(s){var d=dt(s);return MO[d.getMonth()]+" "+d.getDate();}', 'function sh(s){var d=dt(s);return d.getDate()+" "+MO[d.getMonth()];}'],
  ['function day(s){var d=dt(s);return WD[d.getDay()]+", "+MO[d.getMonth()]+" "+d.getDate();}', 'function day(s){var d=dt(s);return WD[d.getDay()]+" "+d.getDate()+" "+MO[d.getMonth()];}'],
  ['function ord(n){return n+(n%10===1&&n%100!==11?"st":n%10===2&&n%100!==12?"nd":n%10===3&&n%100!==13?"rd":"th");}', 'function ord(n){return n+".ª";}'],
  ['function hours(e){return e.st?t12(e.st)+(e.en?" to "+t12(e.en):""):"";}', 'function hours(e){return e.st?(e.en?"de "+t12(e.st)+" a "+t12(e.en):"a las "+t12(e.st)):"";}'],
];

const ES_CARDS = [
  ['if(st===null)txt=last?"Last date: today":running?"Open today":"Today";', 'if(st===null)txt=last?"Última fecha: hoy":running?"Abierto hoy":"Hoy";'],
  ['else if(live)txt="Happening now"+(last?" · last date":"")+(en!==null?" · until "+t12(tod.en):" · started at "+t12(tod.st));', 'else if(live)txt="Ahora mismo"+(last?" · última fecha":"")+(en!==null?" · hasta las "+t12(tod.en):" · empezó a las "+t12(tod.st));'],
  ['else txt=last?"Last date: "+(eve?"tonight":"today")+" at "+t12(tod.st):(eve?"Tonight at ":"Today at ")+t12(tod.st);', 'else txt=last?"Última fecha: "+(eve?"esta noche":"hoy")+" a las "+t12(tod.st):(eve?"Esta noche a las ":"Hoy a las ")+t12(tod.st);'],
  ['if(running&&!live&&st!==null)txt+=(range.to===today?" · last day":" · open through "+sh(range.to));', 'if(running&&!live&&st!==null)txt+=(range.to===today?" · último día":" · hasta el "+sh(range.to));'],
  ['s=left===0?{k:"urgent",t:"Last day today",today:today,live:true}:left===1?{k:"urgent",t:"Open today · ends tomorrow",today:today,live:true}:left<=6?{k:"urgent",t:"Open today · ends "+WDL[dt(range.to).getDay()],today:today,live:true}:{k:"now",t:"Open today · through "+sh(range.to),today:today,live:true};}', 's=left===0?{k:"urgent",t:"Hoy último día",today:today,live:true}:left===1?{k:"urgent",t:"Abierto hoy · termina mañana",today:today,live:true}:left<=6?{k:"urgent",t:"Abierto hoy · termina el "+WDL[dt(range.to).getDay()],today:today,live:true}:{k:"now",t:"Abierto hoy · hasta el "+sh(range.to),today:today,live:true};}'],
  ['s={k:"now",t:"Open today · since "+sh(occ[0].d),today:today,live:true};', 's={k:"now",t:"Abierto hoy · desde el "+sh(occ[0].d),today:today,live:true};'],
  ['if(dl<=7)s={k:"soon",t:dl===1?"Opens tomorrow":"Opens "+WDL[dt(start).getDay()]+", "+sh(start)};', 'if(dl<=7)s={k:"soon",t:dl===1?"Abre mañana":"Abre el "+WDL[dt(start).getDay()]+" "+sh(start)};'],
  ['at=nx.st?" at "+t12(nx.st):"",isLast=multi&&nx===lastOcc,pre=isLast?"Last date: ":multi?"Next: ":"";', 'at=nx.st?" a las "+t12(nx.st):"",isLast=multi&&nx===lastOcc,pre=isLast?"Última fecha: ":multi?"Próxima: ":"";'],
  ['t:pre+"Tomorrow"+at};', 't:pre+(pre?"mañana":"Mañana")+at};'],
  ['t:pre+"This "+WDL[wk]+at};', 't:pre+(pre?"este ":"Este ")+WDL[wk]+at};'],
  ['t:pre+WDL[wk]+", "+sh(nx.d)+at};', 't:pre+WDL[wk]+" "+sh(nx.d)+at};'],
  ['return day(x.d)+(x.d===today?" (today)":"")+(x.st?" · "+hours(x):"")+(x.sp?" · special date":"");', 'return day(x.d)+(x.d===today?" (hoy)":"")+(x.st?" · "+hours(x):"")+(x.sp?" · fecha especial":"");'],
  ['(D.m?"Map: "+D.m+"\\n":"")', '(D.m?"Mapa: "+D.m+"\\n":"")'],
  ['var btn=b0?b0.innerHTML:"<span>Add to calendar</span>",pick=l0&&l0.firstChild&&l0.firstChild.nodeType===3?l0.firstChild.nodeValue:"Pick a date";', 'var btn=b0?b0.innerHTML:"<span>Añadir al calendario</span>",pick=l0&&l0.firstChild&&l0.firstChild.nodeType===3?l0.firstChild.nodeValue:"Elige una fecha";'],
  ['tile.innerHTML=\'<span class="rtt-xt__m">Today</span>', 'tile.innerHTML=\'<span class="rtt-xt__m">Hoy</span>'],
  ['lv.querySelector(".rtt-mdl__t").textContent=mode==="live"?"Watch live now":mode==="recap"?"Watch the recap":"Watch what to expect";', 'lv.querySelector(".rtt-mdl__t").textContent=mode==="live"?"Ver en directo":mode==="recap"?"Volver a verlo":"Ver un adelanto";'],
  ['lv.querySelector(".rtt-mdl__s").textContent=mode==="live"?"Christmas is happening live around the world":"On Rally\\u2019s Christmas Live globe";', 'lv.querySelector(".rtt-mdl__s").textContent=mode==="live"?"La Navidad en directo desde todo el mundo":"En el globo de Navidad en directo de Rally";'],
  ['note.textContent=df===1?"Opens tomorrow":"Opens in "+df+" days";', 'note.textContent=df===1?"Abre mañana":"Abre en "+df+" días";'],
  ['note.textContent="This season has ended";', 'note.textContent="La temporada ha terminado";'],
  ['note.textContent=lf===0?"Last day today":lf===1?"1 day left":lf+" days left";', 'note.textContent=lf===0?"Hoy último día":lf===1?"Queda 1 día":"Quedan "+lf+" días";'],
  ['mid.textContent="Today";}', 'mid.textContent="Hoy";}'],
  ['k.textContent=d===today&&todayOn?"Today":(!todayOn&&d===nextDay)?"Next":k.getAttribute("data-wd");', 'k.textContent=d===today&&todayOn?"Hoy":(!todayOn&&d===nextDay)?"Próxima":k.getAttribute("data-wd");'],
  ['when=dn===1?"tomorrow":"in "+dn+" days";', 'when=dn===1?"mañana":"en "+dn+" días";'],
  ['tag.textContent=d===today&&!past?(st!==null&&en!==null&&nm>=st?"On now":"Today"):isLast?(isNext&&dn<=7?"Last date, "+when:"Last date"):isNext&&dn<=7?(dn===1?"Tomorrow":"In "+dn+" days"):"";', 'tag.textContent=d===today&&!past?(st!==null&&en!==null&&nm>=st?"Ahora":"Hoy"):isLast?(isNext&&dn<=7?"Última fecha, "+when:"Última fecha"):isNext&&dn<=7?(dn===1?"Mañana":"En "+dn+" días"):"";'],
  ['note.textContent=ord(days.indexOf(today)+1)+" of "+n+" is today";', 'note.textContent=ord(days.indexOf(today)+1)+" de "+n+" fechas es hoy";'],
  ['note.textContent=(dn2===1?"Next is tomorrow":"Next in "+dn2+" days")+(left<n?" · "+left+" of "+n+" left":"");', 'note.textContent=(dn2===1?"La próxima, mañana":"La próxima, en "+dn2+" días")+(left<n?" · quedan "+left+" de "+n:"");'],
  ['note.textContent="All dates have passed";', 'note.textContent="Todas las fechas han pasado";'],
];

const ES_AGENDA = [
  ['function agT(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "All day";var h=+m[1];return (h%12||12)+(m[2]==="00"?"":":"+m[2])+"\u00a0"+(h<12?"am":"pm");}', 'function agT(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "Horario por confirmar";return (+m[1])+":"+m[2];}'],
  ['function agLong(s){var d=dt(s);return WDL[d.getDay()]+", "+MOL[d.getMonth()]+" "+d.getDate();}', 'function agLong(s){var d=dt(s);return WDL[d.getDay()]+" "+d.getDate()+" de "+MOL[d.getMonth()];}'],
  ['<path d="M15.5 10.5l5-3v9l-5-3z"/></svg>Watch live</a>\';', '<path d="M15.5 10.5l5-3v9l-5-3z"/></svg>Ver en directo</a>\';AGW="";'],
  ['\'<span class="rtt-ag__ld" aria-hidden="true"></span>Live now\':\'<span class="rtt-md-dot" aria-hidden="true"></span>Now\')', '\'<span class="rtt-ag__ld" aria-hidden="true"></span>Directo\':\'<span class="rtt-md-dot" aria-hidden="true"></span>Ahora\')'],
  ['<span class="rtt-ag__ok"><span aria-hidden="true">\\u2713 </span>Confirmed</span>\'+(x.c.free?\'<span class="rtt-ag__f">Free</span>\':"")', '<span class="rtt-ag__ok"><span aria-hidden="true">\\u2713 </span>Confirmado</span>\'+(x.c.free?\'<span class="rtt-ag__f">Gratis</span>\':"")'],
  ['function agMore(n,word,anc){var a=document.querySelector("[data-md-agenda]"),wk=a&&a.getAttribute("data-wk");return wk?\'<a class="rtt-ag__mlink" href="\'+wk+"#"+anc+\'" data-ag>and \'+n+" more "+word+\'<span aria-hidden="true"> \\u2192</span></a>\':\'<p class="rtt-ag__more">and \'+n+" more "+word+"</p>";}', 'function agMore(n,word,anc){var a=document.querySelector("[data-md-agenda]"),wk=a&&a.getAttribute("data-wk"),t="y "+n+(word==="open"?(n===1?" plan más":" planes más"):" más ese día");return wk?\'<a class="rtt-ag__mlink" href="\'+wk+"#"+anc+\'" data-ag>\'+t+\'<span aria-hidden="true"> \\u2192</span></a>\':\'<p class="rtt-ag__more">\'+t+"</p>";}'],
  ['function agHours(x){var mk=/\\b(market|lights)\\b/.test(x.c&&x.c.ty||"");return x.rst&&x.ren?agT(x.rst)+"\\u2013"+agT(x.ren):x.rst&&!mk?"From "+agT(x.rst):x.rend?"Through "+sh(x.rend):"Open";}', 'function agHours(x){var mk=/\\b(market|lights)\\b/.test(x.c&&x.c.ty||"");return x.rst&&x.ren?agT(x.rst)+"\\u2013"+agT(x.ren):x.rst&&!mk?"Desde las "+agT(x.rst):x.rend?"Hasta el "+sh(x.rend):"Abierto";}'],
  ['function agCount(ids,free,when){var n=ids;return \'<p class="rtt-ag__n">\'+(n===1?"1 event":n+" events")+" "+when+(free?", "+free+" free":"")+"</p>";}', 'function agCount(ids,free,when){var n=ids;return \'<p class="rtt-ag__n">\'+(n===1?"1 plan":n+" planes")+" "+when+(free?", "+free+" gratis":"")+"</p>";}'],
  ['first=tom?"Tomorrow":"Today",wd=', 'first=tom?"Mañana":"Hoy",wd='],
  ['var whenR=label==="Tomorrow"?"tomorrow":label==="Also this weekend"?"on Sunday":"this weekend",headR=label==="Tomorrow"?"tomorrow":label==="Next weekend"?"next weekend":"this weekend";', 'var whenR=label==="Tomorrow"?"mañana":label==="Also this weekend"?"el domingo":label==="Next weekend"?"el próximo fin de semana":"este fin de semana",headR=label==="Tomorrow"?"mañana":label==="Next weekend"?"el próximo fin de semana":"el fin de semana",LAB={"Tomorrow":"Mañana","Also this weekend":"También este fin de semana","Next weekend":"El próximo fin de semana","This weekend":"Este fin de semana"};'],
  ['if(al)al.textContent="See everything on "+first.toLowerCase()+" and "+headR;', 'if(al)al.textContent="Todo para "+first.toLowerCase()+" y "+headR;'],
  ['\'<p class="rtt-ag__n">\'+(n0===1?"1 event":n0+" events")+" "+(tom?"tomorrow":fin?"still to come today":"today")+(fr0?", "+fr0+" free":"")+"</p>"', '\'<p class="rtt-ag__n">\'+(n0===1?"1 plan":n0+" planes")+" "+(tom?"mañana":fin?"todavía hoy":"hoy")+(fr0?", "+fr0+" gratis":"")+"</p>"'],
  ['agRuns(D0.runs,D0.timed.length?"Also open "+first.toLowerCase():"",', 'agRuns(D0.runs,D0.timed.length?"También abierto "+first.toLowerCase():"",'],
  ['\'<p class="rtt-ag__n">Nothing on our list \'+first.toLowerCase()+".</p>")', '\'<p class="rtt-ag__n">\'+first+" no hay nada en nuestra lista.</p>")'],
  ['(fin?\'<p class="rtt-ag__more">\'+(fin===1?"1 event":fin+" events")+" earlier today "+(fin===1?"has":"have")+" finished</p>":"");', '(fin?\'<p class="rtt-ag__more">\'+(fin===1?"1 plan de hoy ya ha terminado":fin+" planes de hoy ya han terminado")+"</p>":"");'],
  ['cols[1].innerHTML=\'<h3 class="rtt-ag__d">\'+label+" <span>"+days.map(agLong).join(" and ")+"</span></h3>"', 'cols[1].innerHTML=\'<h3 class="rtt-ag__d">\'+(LAB[label]||label)+" <span>"+(days.length===2&&dt(days[0]).getMonth()===dt(days[1]).getMonth()?WDL[dt(days[0]).getDay()]+" "+dt(days[0]).getDate()+" y "+agLong(days[1]):days.map(agLong).join(" y "))+"</span></h3>"'],
  ['\'<p class="rtt-ag__n">\'+(wn===1?"1 event":wn+" events")+" "+whenR+(wfr?", "+wfr+" free":"")+"</p>"', '\'<p class="rtt-ag__n">\'+(wn===1?"1 plan":wn+" planes")+" "+whenR+(wfr?", "+wfr+" gratis":"")+"</p>"'],
  ['agRuns(both,W.length>1?"Open all weekend:":"Also open:",6,false,"open"):\'<p class="rtt-ag__n">Nothing on our list yet.</p>\');', 'agRuns(both,W.length>1?"Abierto todo el fin de semana:":"También abierto:",6,false,"open"):\'<p class="rtt-ag__n">Todavía nada en nuestra lista.</p>\');'],
  ['var txt=mdSumText({tom:tom,city:city,', 'var txt=mdSumTextEs({tom:tom,city:city,'],
  ['label:label,days:days.map(agLong).join(" and "),wn:wn,wfr:wfr});', 'label:label,days:days.map(agLong).join(" y "),wn:wn,wfr:wfr});'],
  ['sp.innerHTML=\'<time datetime="\'+today+"T"+p2(hh)+":"+p2(mm)+off+\'">Updated \'+(hh%12||12)+":"+p2(mm)+" "+(hh<12?"am":"pm")+", "+agLong(today)+", "+esc(city)+" time.</time> "+esc(txt);}', 'sp.innerHTML=\'<time datetime="\'+today+"T"+p2(hh)+":"+p2(mm)+off+\'">Actualizado el \'+agLong(today)+" a las "+hh+":"+p2(mm)+" (hora local).</time> "+esc(txt);}'],
];

const ES_RAIL = [
  ["var defs=[['#rtt-big','Top picks','The season’s big ones, picked by Rally. Tap any name for photos, prices and directions.'],", "var defs=[['#rtt-big','Nuestros favoritos','Los grandes planes de la temporada, elegidos por Rally. Toca un nombre para ver fotos, precios y cómo llegar.'],"],
  ["['section.rtt-ag',\"What's on today\",'What you can do today and this weekend, with times. The full list is one tap away.'],", "['section.rtt-ag','Hoy','Lo que puedes hacer hoy y este fin de semana, con horarios. La lista completa está a un toque.'],"],
  ["['#find','Filters','Use the filters: tap Santa, Free or This weekend, or pick a town, and the list shows only what fits you. The Filters button on this bar brings you back here anytime.'],", "['#find','Filtros','Usa los filtros: Papá Noel, Gratis o Este fin de semana, o elige una localidad, y la lista solo muestra lo que te encaja. El botón Filtros de esta barra te trae aquí cuando quieras.'],"],
  ["['.rtt-fp__h--free','Free events','Every event in this part is free. Tap “Add to calendar” on a card to save the date.'],", "['.rtt-fp__h--free','Planes gratis','En esta parte todo es gratis. Toca «Añadir al calendario» en una ficha para guardar la fecha.'],"],
  ["['.rtt-fp__h--paid','Ticketed events','Prices are on each card. The big red button on a card opens that event’s own page, with photos, times and directions.'],", "['.rtt-fp__h--paid','Planes de pago','Los precios están en cada ficha. El botón rojo grande abre la página del plan, con fotos, horarios y cómo llegar.'],"],
  ["['#planner','The season calendar','Every event as a bar across the season, so you can plan around your own dates.'],", "['#planner','El calendario de la temporada','Cada plan como una barra a lo largo de la temporada, para organizarte según tus fechas.'],"],
  ["['#weekly-emails','Weekly emails','One email a week with the best new events we find. Free, and you can unsubscribe anytime.'],", "['#weekly-emails','El email semanal','Un email a la semana con los mejores planes nuevos. Gratis, y puedes darte de baja cuando quieras.'],"],
  ["['#faq','Your questions','Quick answers to what people ask most: free events, Santa, dates and tickets.']];", "['#faq','Tus preguntas','Respuestas rápidas a lo que más se pregunta: planes gratis, Papá Noel y los Reyes, fechas y entradas.']];"],
  ["sh.setAttribute('aria-label','Your Christmas plan')", "sh.setAttribute('aria-label','Tu plan de Navidad')"],
  ["rail.setAttribute('aria-label','Sections of this guide');", "rail.setAttribute('aria-label','Partes de esta guía');"],
  ['<span class="rhj__k">Next stop</span>', '<span class="rhj__k">Siguiente parada</span>'],
  ['<span class="rhj__go" aria-hidden="true">Go</span>', '<span class="rhj__go" aria-hidden="true">Ir</span>'],
  ['<path d="M4 6h16M7 12h10M10 18h4"/></svg><span>Filters</span>', '<path d="M4 6h16M7 12h10M10 18h4"/></svg><span>Filtros</span>'],
  ['type="button">Got it</button><button class="rhj__off" type="button">Hide tips</button>', 'type="button">Entendido</button><button class="rhj__off" type="button">Ocultar consejos</button>'],
  ["if(i<0){tK.textContent='How this guide works';tP.style.width='0%';tH.textContent='Your guide to this page';tT.textContent=innerWidth>860?'Each dot is a part of this guide. Click Go for the next part, or any dot to jump straight there. We’ll share a tip as you reach each one.':'The line shows how far you are through the guide. Tap Go to jump to the next part. We’ll share a tip as you reach each one.'}", "if(i<0){tK.textContent='Cómo funciona esta guía';tP.style.width='0%';tH.textContent='Tu guía de esta página';tT.textContent=innerWidth>860?'Cada punto es una parte de la guía. Haz clic en Ir para pasar a la siguiente, o en un punto para ir directamente. En cada parada verás un consejo.':'La línea muestra por dónde vas en la guía. Toca Ir para pasar a la siguiente parte. En cada parada verás un consejo.'}"],
  ["else{tK.textContent='Tip '+(i+1)+' of '+stops.length;", "else{tK.textContent='Consejo '+(i+1)+' de '+stops.length;"],
  ["cEl.textContent=(h+1)+' of '+stops.length;", "cEl.textContent=(h+1)+' de '+stops.length;"],
  ["if(n<0){kEl.textContent='Last stop';nEl.textContent=stops[stops.length-1].name;goEl.textContent='';btn.setAttribute('aria-label','You are at the last stop, '+stops[stops.length-1].name)}else{kEl.textContent='Next stop';nEl.textContent=stops[n].name;goEl.textContent='Go';btn.setAttribute('aria-label','Go to the next stop, '+stops[n].name)}", "if(n<0){kEl.textContent='Última parada';nEl.textContent=stops[stops.length-1].name;goEl.textContent='';btn.setAttribute('aria-label','Estás en la última parada, '+stops[stops.length-1].name)}else{kEl.textContent='Siguiente parada';nEl.textContent=stops[n].name;goEl.textContent='Ir';btn.setAttribute('aria-label','Ir a la siguiente parada, '+stops[n].name)}"],
];

const ES_WK = [
  ["sh.setAttribute('aria-label','Your Christmas plan')", "sh.setAttribute('aria-label','Tu plan de Navidad')"],
  ['(on?"Live now":t.getAttribute("data-t"))', '(on?"Directo":t.getAttribute("data-t"))'],
  ['b.innerHTML=(on?CHECK+"<span>On my plan</span>":PLUS+"<span>Add to my plan</span>")', 'b.innerHTML=(on?CHECK+"<span>En mi plan</span>":PLUS+"<span>Añadir a mi plan</span>")'],
  ['toast("Your browser would not save the plan.");', 'toast("Tu navegador no ha podido guardar el plan.");'],
  ['toast(on?"Removed from your plan":"Added to your Christmas plan",!on);', 'toast(on?"Quitado de tu plan":"Añadido a tu plan de Navidad",!on);'],
  ['\'<button type="button">See my plan</button>\'', '\'<button type="button">Ver mi plan</button>\''],
  ['<script id="rtt-wk-js">', '<script id="rtt-wk-js" data-lang="es">'],
];

export function esMdJs(js, sumEs) {
  let out = swapAll(js, [...ES_DATES, ...ES_CARDS, ...ES_AGENDA], "MD_JS_ES");
  out = swapAll(out, [['<script id="rtt-md-js">', '<script id="rtt-md-js" data-lang="es">']], "MD_JS_ES id");
  return out.replace("function cityNow(){", () => sumEs + "\nfunction cityNow(){");
}
export function esRail(rail) { return swapAll(rail, ES_RAIL, "MD_RAIL_ES"); }
export function esWkJs(js) { return swapAll(js, ES_WK, "MD_WK_JS_ES"); }
