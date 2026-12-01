/* ---- Dec 1 2026: the European Portuguese copies of the city page scripts, built like fr-client.js. Every swap must
   match exactly once. ---- */
import { swapAll } from "./fr-client.js";

const PT_DATES = [
  ['var MO=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],MOL=["January","February","March","April","May","June","July","August","September","October","November","December"],WD=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],WDL=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];', 'var MO=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"],MOL=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"],WD=["dom","seg","ter","qua","qui","sex","sáb"],WDL=["domingo","segunda-feira","terça-feira","quarta-feira","quinta-feira","sexta-feira","sábado"];function d1(n){return String(n);}'],
  ['function t12(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "";var h=+m[1];return (h%12||12)+(m[2]==="00"?"":":"+m[2])+"\\u00a0"+(h<12?"am":"pm");}', 'function t12(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "";return (+m[1])+":"+m[2];}'],
  ['function sh(s){var d=dt(s);return MO[d.getMonth()]+" "+d.getDate();}', 'function sh(s){var d=dt(s);return d.getDate()+" "+MO[d.getMonth()];}'],
  ['function day(s){var d=dt(s);return WD[d.getDay()]+", "+MO[d.getMonth()]+" "+d.getDate();}', 'function day(s){var d=dt(s);return WD[d.getDay()]+" "+d.getDate()+" "+MO[d.getMonth()];}'],
  ['function ord(n){return n+(n%10===1&&n%100!==11?"st":n%10===2&&n%100!==12?"nd":n%10===3&&n%100!==13?"rd":"th");}', 'function ord(n){return n+".ª";}'],
  ['function hours(e){return e.st?t12(e.st)+(e.en?" to "+t12(e.en):""):"";}', 'function hours(e){return e.st?(e.en?"das "+t12(e.st)+" às "+t12(e.en):"às "+t12(e.st)):"";}'],
];

const PT_CARDS = [
  ['if(st===null)txt=last?"Last date: today":running?"Open today":"Today";', 'if(st===null)txt=last?"Última data: hoje":running?"Aberto hoje":"Hoje";'],
  ['else if(live)txt="Happening now"+(last?" · last date":"")+(en!==null?" · until "+t12(tod.en):" · started at "+t12(tod.st));', 'else if(live)txt="Agora mesmo"+(last?" · última data":"")+(en!==null?" · até às "+t12(tod.en):" · começou às "+t12(tod.st));'],
  ['else txt=last?"Last date: "+(eve?"tonight":"today")+" at "+t12(tod.st):(eve?"Tonight at ":"Today at ")+t12(tod.st);', 'else txt=last?"Última data: "+(eve?"esta noite":"hoje")+" às "+t12(tod.st):(eve?"Esta noite às ":"Hoje às ")+t12(tod.st);'],
  ['if(running&&!live&&st!==null)txt+=(range.to===today?" · last day":" · open through "+sh(range.to));', 'if(running&&!live&&st!==null)txt+=(range.to===today?" · último dia":" · até "+sh(range.to));'],
  ['s=left===0?{k:"urgent",t:"Last day today",today:today,live:true}:left===1?{k:"urgent",t:"Open today · ends tomorrow",today:today,live:true}:left<=6?{k:"urgent",t:"Open today · ends "+WDL[dt(range.to).getDay()],today:today,live:true}:{k:"now",t:"Open today · through "+sh(range.to),today:today,live:true};}', 's=left===0?{k:"urgent",t:"Hoje é o último dia",today:today,live:true}:left===1?{k:"urgent",t:"Aberto hoje · termina amanhã",today:today,live:true}:left<=6?{k:"urgent",t:"Aberto hoje · termina "+WDL[dt(range.to).getDay()],today:today,live:true}:{k:"now",t:"Aberto hoje · até "+sh(range.to),today:today,live:true};}'],
  ['s={k:"now",t:"Open today · since "+sh(occ[0].d),today:today,live:true};', 's={k:"now",t:"Aberto hoje · desde "+sh(occ[0].d),today:today,live:true};'],
  ['if(dl<=7)s={k:"soon",t:dl===1?"Opens tomorrow":"Opens "+WDL[dt(start).getDay()]+", "+sh(start)};', 'if(dl<=7)s={k:"soon",t:dl===1?"Abre amanhã":"Abre "+WDL[dt(start).getDay()]+" "+sh(start)};'],
  ['at=nx.st?" at "+t12(nx.st):"",isLast=multi&&nx===lastOcc,pre=isLast?"Last date: ":multi?"Next: ":"";', 'at=nx.st?" às "+t12(nx.st):"",isLast=multi&&nx===lastOcc,pre=isLast?"Última data: ":multi?"Próxima: ":"";'],
  ['t:pre+"Tomorrow"+at};', 't:pre+(pre?"amanhã":"Amanhã")+at};'],
  ['t:pre+"This "+WDL[wk]+at};', 't:pre+WDL[wk]+at};'],
  ['t:pre+WDL[wk]+", "+sh(nx.d)+at};', 't:pre+WDL[wk]+" "+sh(nx.d)+at};'],
  ['return day(x.d)+(x.d===today?" (today)":"")+(x.st?" · "+hours(x):"")+(x.sp?" · special date":"");', 'return day(x.d)+(x.d===today?" (hoje)":"")+(x.st?" · "+hours(x):"")+(x.sp?" · data especial":"");'],
  ['(D.m?"Map: "+D.m+"\\n":"")', '(D.m?"Mapa: "+D.m+"\\n":"")'],
  ['var btn=b0?b0.innerHTML:"<span>Add to calendar</span>",pick=l0&&l0.firstChild&&l0.firstChild.nodeType===3?l0.firstChild.nodeValue:"Pick a date";', 'var btn=b0?b0.innerHTML:"<span>Juntar ao calendário</span>",pick=l0&&l0.firstChild&&l0.firstChild.nodeType===3?l0.firstChild.nodeValue:"Escolha uma data";'],
  ['tile.innerHTML=\'<span class="rtt-xt__m">Today</span>', 'tile.innerHTML=\'<span class="rtt-xt__m">Hoje</span>'],
  ['lv.querySelector(".rtt-mdl__t").textContent=mode==="live"?"Watch live now":mode==="recap"?"Watch the recap":"Watch what to expect";', 'lv.querySelector(".rtt-mdl__t").textContent=mode==="live"?"Ver em direto":mode==="recap"?"Voltar a ver":"Ver uma antevisão";'],
  ['lv.querySelector(".rtt-mdl__s").textContent=mode==="live"?"Christmas is happening live around the world":"On Rally\\u2019s Christmas Live globe";', 'lv.querySelector(".rtt-mdl__s").textContent=mode==="live"?"O Natal em direto de todo o mundo":"No globo de Natal em direto do Rally";'],
  ['note.textContent=df===1?"Opens tomorrow":"Opens in "+df+" days";', 'note.textContent=df===1?"Abre amanhã":"Abre daqui a "+df+" dias";'],
  ['note.textContent="This season has ended";', 'note.textContent="A temporada terminou";'],
  ['note.textContent=lf===0?"Last day today":lf===1?"1 day left":lf+" days left";', 'note.textContent=lf===0?"Hoje é o último dia":lf===1?"Falta 1 dia":"Faltam "+lf+" dias";'],
  ['mid.textContent="Today";}', 'mid.textContent="Hoje";}'],
  ['k.textContent=d===today&&todayOn?"Today":(!todayOn&&d===nextDay)?"Next":k.getAttribute("data-wd");', 'k.textContent=d===today&&todayOn?"Hoje":(!todayOn&&d===nextDay)?"Próxima":k.getAttribute("data-wd");'],
  ['when=dn===1?"tomorrow":"in "+dn+" days";', 'when=dn===1?"amanhã":"daqui a "+dn+" dias";'],
  ['tag.textContent=d===today&&!past?(st!==null&&en!==null&&nm>=st?"On now":"Today"):isLast?(isNext&&dn<=7?"Last date, "+when:"Last date"):isNext&&dn<=7?(dn===1?"Tomorrow":"In "+dn+" days"):"";', 'tag.textContent=d===today&&!past?(st!==null&&en!==null&&nm>=st?"Agora":"Hoje"):isLast?(isNext&&dn<=7?"Última data, "+when:"Última data"):isNext&&dn<=7?(dn===1?"Amanhã":"Daqui a "+dn+" dias"):"";'],
  ['note.textContent=ord(days.indexOf(today)+1)+" of "+n+" is today";', 'note.textContent=ord(days.indexOf(today)+1)+" de "+n+" datas é hoje";'],
  ['note.textContent=(dn2===1?"Next is tomorrow":"Next in "+dn2+" days")+(left<n?" · "+left+" of "+n+" left":"");', 'note.textContent=(dn2===1?"A próxima, amanhã":"A próxima, daqui a "+dn2+" dias")+(left<n?" · faltam "+left+" de "+n:"");'],
  ['note.textContent="All dates have passed";', 'note.textContent="Todas as datas já passaram";'],
];

const PT_AGENDA = [
  ['function agT(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "All day";var h=+m[1];return (h%12||12)+(m[2]==="00"?"":":"+m[2])+"\u00a0"+(h<12?"am":"pm");}', 'function agT(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "Horário por confirmar";return (+m[1])+":"+m[2];}'],
  ['function agLong(s){var d=dt(s);return WDL[d.getDay()]+", "+MOL[d.getMonth()]+" "+d.getDate();}', 'function agLong(s){var d=dt(s);return WDL[d.getDay()]+", "+d.getDate()+" de "+MOL[d.getMonth()];}'],
  ['<path d="M15.5 10.5l5-3v9l-5-3z"/></svg>Watch live</a>\';', '<path d="M15.5 10.5l5-3v9l-5-3z"/></svg>Ver em direto</a>\';AGW="";'],
  ['\'<span class="rtt-ag__ld" aria-hidden="true"></span>Live now\':\'<span class="rtt-md-dot" aria-hidden="true"></span>Now\')', '\'<span class="rtt-ag__ld" aria-hidden="true"></span>Em direto\':\'<span class="rtt-md-dot" aria-hidden="true"></span>Agora\')'],
  ['<span class="rtt-ag__ok"><span aria-hidden="true">\\u2713 </span>Confirmed</span>\'+(x.c.free?\'<span class="rtt-ag__f">Free</span>\':"")', '<span class="rtt-ag__ok"><span aria-hidden="true">\\u2713 </span>Confirmado</span>\'+(x.c.free?\'<span class="rtt-ag__f">Grátis</span>\':"")'],
  ['function agMore(n,word,anc){var a=document.querySelector("[data-md-agenda]"),wk=a&&a.getAttribute("data-wk");return wk?\'<a class="rtt-ag__mlink" href="\'+wk+"#"+anc+\'" data-ag>and \'+n+" more "+word+\'<span aria-hidden="true"> \\u2192</span></a>\':\'<p class="rtt-ag__more">and \'+n+" more "+word+"</p>";}', 'function agMore(n,word,anc){var a=document.querySelector("[data-md-agenda]"),wk=a&&a.getAttribute("data-wk"),t="e mais "+n+(word==="open"?(n===1?" evento":" eventos"):" nesse dia");return wk?\'<a class="rtt-ag__mlink" href="\'+wk+"#"+anc+\'" data-ag>\'+t+\'<span aria-hidden="true"> \\u2192</span></a>\':\'<p class="rtt-ag__more">\'+t+"</p>";}'],
  ['function agHours(x){var mk=/\\b(market|lights)\\b/.test(x.c&&x.c.ty||"");return x.rst&&x.ren?agT(x.rst)+"\\u2013"+agT(x.ren):x.rst&&!mk?"From "+agT(x.rst):x.rend?"Through "+sh(x.rend):"Open";}', 'function agHours(x){var mk=/\\b(market|lights)\\b/.test(x.c&&x.c.ty||"");return x.rst&&x.ren?agT(x.rst)+"\\u2013"+agT(x.ren):x.rst&&!mk?"A partir das "+agT(x.rst):x.rend?"Até "+sh(x.rend):"Aberto";}'],
  ['function agCount(ids,free,when){var n=ids;return \'<p class="rtt-ag__n">\'+(n===1?"1 event":n+" events")+" "+when+(free?", "+free+" free":"")+"</p>";}', 'function agCount(ids,free,when){var n=ids;return \'<p class="rtt-ag__n">\'+(n===1?"1 evento":n+" eventos")+" "+when+(free?", "+free+" grátis":"")+"</p>";}'],
  ['first=tom?"Tomorrow":"Today",wd=', 'first=tom?"Amanhã":"Hoje",wd='],
  ['var whenR=label==="Tomorrow"?"tomorrow":label==="Also this weekend"?"on Sunday":"this weekend",headR=label==="Tomorrow"?"tomorrow":label==="Next weekend"?"next weekend":"this weekend";', 'var whenR=label==="Tomorrow"?"amanhã":label==="Also this weekend"?"no domingo":label==="Next weekend"?"no próximo fim de semana":"este fim de semana",headR=label==="Tomorrow"?"amanhã":label==="Next weekend"?"o próximo fim de semana":"o fim de semana",LAB={"Tomorrow":"Mañana","Also this weekend":"También este fin de semana","Next weekend":"El próximo fin de semana","This weekend":"Este fin de semana"};'],
  ['if(al)al.textContent="See everything on "+first.toLowerCase()+" and "+headR;', 'if(al)al.textContent="Tudo para "+first.toLowerCase()+" e para "+headR;'],
  ['\'<p class="rtt-ag__n">\'+(n0===1?"1 event":n0+" events")+" "+(tom?"tomorrow":fin?"still to come today":"today")+(fr0?", "+fr0+" free":"")+"</p>"', '\'<p class="rtt-ag__n">\'+(n0===1?"1 evento":n0+" eventos")+" "+(tom?"amanhã":fin?"ainda hoje":"hoje")+(fr0?", "+fr0+" grátis":"")+"</p>"'],
  ['agRuns(D0.runs,D0.timed.length?"Also open "+first.toLowerCase():"",', 'agRuns(D0.runs,D0.timed.length?"Também aberto "+first.toLowerCase():"",'],
  ['\'<p class="rtt-ag__n">Nothing on our list \'+first.toLowerCase()+".</p>")', '\'<p class="rtt-ag__n">\'+first+" não há nada na nossa lista.</p>")'],
  ['(fin?\'<p class="rtt-ag__more">\'+(fin===1?"1 event":fin+" events")+" earlier today "+(fin===1?"has":"have")+" finished</p>":"");', '(fin?\'<p class="rtt-ag__more">\'+(fin===1?"1 evento de hoje já terminou":fin+" eventos de hoje já terminaram")+"</p>":"");'],
  ['cols[1].innerHTML=\'<h3 class="rtt-ag__d">\'+label+" <span>"+days.map(agLong).join(" and ")+"</span></h3>"', 'cols[1].innerHTML=\'<h3 class="rtt-ag__d">\'+(LAB[label]||label)+" <span>"+(days.length===2&&dt(days[0]).getMonth()===dt(days[1]).getMonth()?WDL[dt(days[0]).getDay()]+" "+dt(days[0]).getDate()+" e "+agLong(days[1]):days.map(agLong).join(" e "))+"</span></h3>"'],
  ['\'<p class="rtt-ag__n">\'+(wn===1?"1 event":wn+" events")+" "+whenR+(wfr?", "+wfr+" free":"")+"</p>"', '\'<p class="rtt-ag__n">\'+(wn===1?"1 evento":wn+" eventos")+" "+whenR+(wfr?", "+wfr+" grátis":"")+"</p>"'],
  ['agRuns(both,W.length>1?"Open all weekend:":"Also open:",6,false,"open"):\'<p class="rtt-ag__n">Nothing on our list yet.</p>\');', 'agRuns(both,W.length>1?"Aberto todo o fim de semana:":"Também aberto:",6,false,"open"):\'<p class="rtt-ag__n">Ainda nada na nossa lista.</p>\');'],
  ['var txt=mdSumText({tom:tom,city:city,', 'var txt=mdSumTextPt({tom:tom,city:city,'],
  ['label:label,days:days.map(agLong).join(" and "),wn:wn,wfr:wfr});', 'label:label,days:days.map(agLong).join(" e "),wn:wn,wfr:wfr});'],
  ['sp.innerHTML=\'<time datetime="\'+today+"T"+p2(hh)+":"+p2(mm)+off+\'">Updated \'+(hh%12||12)+":"+p2(mm)+" "+(hh<12?"am":"pm")+", "+agLong(today)+", "+esc(city)+" time.</time> "+esc(txt);}', 'sp.innerHTML=\'<time datetime="\'+today+"T"+p2(hh)+":"+p2(mm)+off+\'">Atualizado: \'+agLong(today)+" às "+hh+":"+p2(mm)+" (hora local).</time> "+esc(txt);}'],
];

const PT_RAIL = [
  ["var defs=[['#rtt-big','Top picks','The season’s big ones, picked by Rally. Tap any name for photos, prices and directions.'],", "var defs=[['#rtt-big','Os nossos favoritos','Os grandes eventos da temporada, escolhidos pelo Rally. Toque num nome para ver fotos, preços e como chegar.'],"],
  ["['section.rtt-ag',\"What's on today\",'What you can do today and this weekend, with times. The full list is one tap away.'],", "['section.rtt-ag','Hoje','O que pode fazer hoje e este fim de semana, com horários. A lista completa está a um toque.'],"],
  ["['#find','Filters','Use the filters: tap Santa, Free or This weekend, or pick a town, and the list shows only what fits you. The Filters button on this bar brings you back here anytime.'],", "['#find','Filtros','Use os filtros: Pai Natal, Grátis ou Este fim de semana, ou escolha uma localidade, e a lista mostra só o que lhe interessa. O botão Filtros desta barra traz-o aqui sempre que quiser.'],"],
  ["['.rtt-fp__h--free','Free events','Every event in this part is free. Tap “Add to calendar” on a card to save the date.'],", "['.rtt-fp__h--free','Eventos grátis','Nesta parte é tudo grátis. Toque em «Juntar ao calendário» numa ficha para guardar a data.'],"],
  ["['.rtt-fp__h--paid','Ticketed events','Prices are on each card. The big red button on a card opens that event’s own page, with photos, times and directions.'],", "['.rtt-fp__h--paid','Eventos pagos','Os preços estão em cada ficha. O botão vermelho grande abre a página do evento, com fotos, horários e como chegar.'],"],
  ["['#planner','The season calendar','Every event as a bar across the season, so you can plan around your own dates.'],", "['#planner','O calendário da temporada','Cada evento como uma barra ao longo da temporada, para se organizar segundo as suas datas.'],"],
  ["['#weekly-emails','Weekly emails','One email a week with the best new events we find. Free, and you can unsubscribe anytime.'],", "['#weekly-emails','O email semanal','Um email por semana com os melhores eventos novos. Grátis, e pode cancelar quando quiser.'],"],
  ["['#faq','Your questions','Quick answers to what people ask most: free events, Santa, dates and tickets.']];", "['#faq','As suas perguntas','Respostas rápidas ao que mais se pergunta: eventos grátis, Pai Natal, datas e bilhetes.']];"],
  ["sh.setAttribute('aria-label','Your Christmas plan')", "sh.setAttribute('aria-label','O seu plano de Natal')"],
  ["rail.setAttribute('aria-label','Sections of this guide');", "rail.setAttribute('aria-label','Partes deste guia');"],
  ['<span class="rhj__k">Next stop</span>', '<span class="rhj__k">Próxima paragem</span>'],
  ['<span class="rhj__go" aria-hidden="true">Go</span>', '<span class="rhj__go" aria-hidden="true">Ir</span>'],
  ['<path d="M4 6h16M7 12h10M10 18h4"/></svg><span>Filters</span>', '<path d="M4 6h16M7 12h10M10 18h4"/></svg><span>Filtros</span>'],
  ['type="button">Got it</button><button class="rhj__off" type="button">Hide tips</button>', 'type="button">Percebi</button><button class="rhj__off" type="button">Ocultar dicas</button>'],
  ["if(i<0){tK.textContent='How this guide works';tP.style.width='0%';tH.textContent='Your guide to this page';tT.textContent=innerWidth>860?'Each dot is a part of this guide. Click Go for the next part, or any dot to jump straight there. We’ll share a tip as you reach each one.':'The line shows how far you are through the guide. Tap Go to jump to the next part. We’ll share a tip as you reach each one.'}", "if(i<0){tK.textContent='Como funciona este guia';tP.style.width='0%';tH.textContent='O seu guia desta página';tT.textContent=innerWidth>860?'Cada punto es una parte de la guía. Haz clic en Ir para pasar a la siguiente, o en un punto para ir directamente. En cada parada verás un consejo.':'La línea muestra por dónde vas en la guía. Toca Ir para pasar a la siguiente parte. En cada parada verás un consejo.'}"],
  ["else{tK.textContent='Tip '+(i+1)+' of '+stops.length;", "else{tK.textContent='Dica '+(i+1)+' de '+stops.length;"],
  ["cEl.textContent=(h+1)+' of '+stops.length;", "cEl.textContent=(h+1)+' de '+stops.length;"],
  ["if(n<0){kEl.textContent='Last stop';nEl.textContent=stops[stops.length-1].name;goEl.textContent='';btn.setAttribute('aria-label','You are at the last stop, '+stops[stops.length-1].name)}else{kEl.textContent='Next stop';nEl.textContent=stops[n].name;goEl.textContent='Go';btn.setAttribute('aria-label','Go to the next stop, '+stops[n].name)}", "if(n<0){kEl.textContent='Última paragem';nEl.textContent=stops[stops.length-1].name;goEl.textContent='';btn.setAttribute('aria-label','Está na última paragem, '+stops[stops.length-1].name)}else{kEl.textContent='Próxima paragem';nEl.textContent=stops[n].name;goEl.textContent='Ir';btn.setAttribute('aria-label','Ir a la siguiente parada, '+stops[n].name)}"],
];

const PT_WK = [
  ["sh.setAttribute('aria-label','Your Christmas plan')", "sh.setAttribute('aria-label','O seu plano de Natal')"],
  ['(on?"Live now":t.getAttribute("data-t"))', '(on?"Em direto":t.getAttribute("data-t"))'],
  ['b.innerHTML=(on?CHECK+"<span>On my plan</span>":PLUS+"<span>Add to my plan</span>")', 'b.innerHTML=(on?CHECK+"<span>No meu plano</span>":PLUS+"<span>Juntar ao meu plano</span>")'],
  ['toast("Your browser would not save the plan.");', 'toast("O seu navegador não conseguiu guardar o plano.");'],
  ['toast(on?"Removed from your plan":"Added to your Christmas plan",!on);', 'toast(on?"Retirado do seu plano":"Juntado ao seu plano de Natal",!on);'],
  ['\'<button type="button">See my plan</button>\'', '\'<button type="button">Ver o meu plano</button>\''],
  ['<script id="rtt-wk-js">', '<script id="rtt-wk-js" data-lang="pt">'],
];

export function ptMdJs(js, sumPt) {
  let out = swapAll(js, [...PT_DATES, ...PT_CARDS, ...PT_AGENDA], "MD_JS_PT");
  out = swapAll(out, [['<script id="rtt-md-js">', '<script id="rtt-md-js" data-lang="pt">']], "MD_JS_PT id");
  return out.replace("function cityNow(){", () => sumPt + "\nfunction cityNow(){");
}
export function ptRail(rail) { return swapAll(rail, PT_RAIL, "MD_RAIL_PT"); }
export function ptWkJs(js) { return swapAll(js, PT_WK, "MD_WK_JS_PT"); }
