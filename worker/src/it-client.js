/* ---- Dec 1 2026: the Italian copies of the city page scripts, built like fr-client.js: the English script with its
   words, dates and times swapped. Every swap must match exactly once. ---- */
import { swapAll } from "./fr-client.js";

const IT_DATES = [
  ['var MO=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],MOL=["January","February","March","April","May","June","July","August","September","October","November","December"],WD=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],WDL=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];', 'var MO=["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"],MOL=["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"],WD=["dom","lun","mar","mer","gio","ven","sab"],WDL=["domenica","lunedì","martedì","mercoledì","giovedì","venerdì","sabato"];function d1(n){return String(n);}'],
  ['function t12(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "";var h=+m[1];return (h%12||12)+(m[2]==="00"?"":":"+m[2])+"\\u00a0"+(h<12?"am":"pm");}', 'function t12(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "";return (+m[1])+":"+m[2];}'],
  ['function sh(s){var d=dt(s);return MO[d.getMonth()]+" "+d.getDate();}', 'function sh(s){var d=dt(s);return d.getDate()+" "+MO[d.getMonth()];}'],
  ['function day(s){var d=dt(s);return WD[d.getDay()]+", "+MO[d.getMonth()]+" "+d.getDate();}', 'function day(s){var d=dt(s);return WD[d.getDay()]+" "+d.getDate()+" "+MO[d.getMonth()];}'],
  ['function ord(n){return n+(n%10===1&&n%100!==11?"st":n%10===2&&n%100!==12?"nd":n%10===3&&n%100!==13?"rd":"th");}', 'function ord(n){return n+"ª";}'],
  ['function hours(e){return e.st?t12(e.st)+(e.en?" to "+t12(e.en):""):"";}', 'function hours(e){return e.st?(e.en?"dalle "+t12(e.st)+" alle "+t12(e.en):"alle "+t12(e.st)):"";}'],
];

const IT_CARDS = [
  ['if(st===null)txt=last?"Last date: today":running?"Open today":"Today";', 'if(st===null)txt=last?"Ultima data: oggi":running?"Aperto oggi":"Oggi";'],
  ['else if(live)txt="Happening now"+(last?" · last date":"")+(en!==null?" · until "+t12(tod.en):" · started at "+t12(tod.st));', 'else if(live)txt="In corso"+(last?" · ultima data":"")+(en!==null?" · fino alle "+t12(tod.en):" · iniziato alle "+t12(tod.st));'],
  ['else txt=last?"Last date: "+(eve?"tonight":"today")+" at "+t12(tod.st):(eve?"Tonight at ":"Today at ")+t12(tod.st);', 'else txt=last?"Ultima data: "+(eve?"stasera":"oggi")+" alle "+t12(tod.st):(eve?"Stasera alle ":"Oggi alle ")+t12(tod.st);'],
  ['if(running&&!live&&st!==null)txt+=(range.to===today?" · last day":" · open through "+sh(range.to));', 'if(running&&!live&&st!==null)txt+=(range.to===today?" · ultimo giorno":" · fino al "+sh(range.to));'],
  ['s=left===0?{k:"urgent",t:"Last day today",today:today,live:true}:left===1?{k:"urgent",t:"Open today · ends tomorrow",today:today,live:true}:left<=6?{k:"urgent",t:"Open today · ends "+WDL[dt(range.to).getDay()],today:today,live:true}:{k:"now",t:"Open today · through "+sh(range.to),today:today,live:true};}', 's=left===0?{k:"urgent",t:"Oggi ultimo giorno",today:today,live:true}:left===1?{k:"urgent",t:"Aperto oggi · finisce domani",today:today,live:true}:left<=6?{k:"urgent",t:"Aperto oggi · finisce "+WDL[dt(range.to).getDay()],today:today,live:true}:{k:"now",t:"Aperto oggi · fino al "+sh(range.to),today:today,live:true};}'],
  ['s={k:"now",t:"Open today · since "+sh(occ[0].d),today:today,live:true};', 's={k:"now",t:"Aperto oggi · dal "+sh(occ[0].d),today:today,live:true};'],
  ['if(dl<=7)s={k:"soon",t:dl===1?"Opens tomorrow":"Opens "+WDL[dt(start).getDay()]+", "+sh(start)};', 'if(dl<=7)s={k:"soon",t:dl===1?"Apre domani":"Apre "+WDL[dt(start).getDay()]+" "+sh(start)};'],
  ['at=nx.st?" at "+t12(nx.st):"",isLast=multi&&nx===lastOcc,pre=isLast?"Last date: ":multi?"Next: ":"";', 'at=nx.st?" alle "+t12(nx.st):"",isLast=multi&&nx===lastOcc,pre=isLast?"Ultima data: ":multi?"Prossima: ":"";'],
  ['t:pre+"Tomorrow"+at};', 't:pre+(pre?"domani":"Domani")+at};'],
  ['t:pre+"This "+WDL[wk]+at};', 't:pre+(pre?"questo ":"Questo ")+WDL[wk]+at};'],
  ['t:pre+WDL[wk]+", "+sh(nx.d)+at};', 't:pre+WDL[wk]+" "+sh(nx.d)+at};'],
  ['return day(x.d)+(x.d===today?" (today)":"")+(x.st?" · "+hours(x):"")+(x.sp?" · special date":"");', 'return day(x.d)+(x.d===today?" (oggi)":"")+(x.st?" · "+hours(x):"")+(x.sp?" · data speciale":"");'],
  ['(D.m?"Map: "+D.m+"\\n":"")', '(D.m?"Mappa: "+D.m+"\\n":"")'],
  ['var btn=b0?b0.innerHTML:"<span>Add to calendar</span>",pick=l0&&l0.firstChild&&l0.firstChild.nodeType===3?l0.firstChild.nodeValue:"Pick a date";', 'var btn=b0?b0.innerHTML:"<span>Aggiungi al calendario</span>",pick=l0&&l0.firstChild&&l0.firstChild.nodeType===3?l0.firstChild.nodeValue:"Scegli una data";'],
  ['tile.innerHTML=\'<span class="rtt-xt__m">Today</span>', 'tile.innerHTML=\'<span class="rtt-xt__m">Oggi</span>'],
  ['lv.querySelector(".rtt-mdl__t").textContent=mode==="live"?"Watch live now":mode==="recap"?"Watch the recap":"Watch what to expect";', 'lv.querySelector(".rtt-mdl__t").textContent=mode==="live"?"Guarda in diretta":mode==="recap"?"Rivedi l’evento":"Anteprima";'],
  ['lv.querySelector(".rtt-mdl__s").textContent=mode==="live"?"Christmas is happening live around the world":"On Rally\\u2019s Christmas Live globe";', 'lv.querySelector(".rtt-mdl__s").textContent=mode==="live"?"Il Natale in diretta da tutto il mondo":"Sul mappamondo del Natale in diretta di Rally";'],
  ['note.textContent=df===1?"Opens tomorrow":"Opens in "+df+" days";', 'note.textContent=df===1?"Apre domani":"Apre tra "+df+" giorni";'],
  ['note.textContent="This season has ended";', 'note.textContent="La stagione è finita";'],
  ['note.textContent=lf===0?"Last day today":lf===1?"1 day left":lf+" days left";', 'note.textContent=lf===0?"Oggi ultimo giorno":lf===1?"Ancora 1 giorno":"Ancora "+lf+" giorni";'],
  ['mid.textContent="Today";}', 'mid.textContent="Oggi";}'],
  ['k.textContent=d===today&&todayOn?"Today":(!todayOn&&d===nextDay)?"Next":k.getAttribute("data-wd");', 'k.textContent=d===today&&todayOn?"Oggi":(!todayOn&&d===nextDay)?"Prossima":k.getAttribute("data-wd");'],
  ['when=dn===1?"tomorrow":"in "+dn+" days";', 'when=dn===1?"domani":"tra "+dn+" giorni";'],
  ['tag.textContent=d===today&&!past?(st!==null&&en!==null&&nm>=st?"On now":"Today"):isLast?(isNext&&dn<=7?"Last date, "+when:"Last date"):isNext&&dn<=7?(dn===1?"Tomorrow":"In "+dn+" days"):"";', 'tag.textContent=d===today&&!past?(st!==null&&en!==null&&nm>=st?"In corso":"Oggi"):isLast?(isNext&&dn<=7?"Ultima data, "+when:"Ultima data"):isNext&&dn<=7?(dn===1?"Domani":"Tra "+dn+" giorni"):"";'],
  ['note.textContent=ord(days.indexOf(today)+1)+" of "+n+" is today";', 'note.textContent=ord(days.indexOf(today)+1)+" di "+n+" date è oggi";'],
  ['note.textContent=(dn2===1?"Next is tomorrow":"Next in "+dn2+" days")+(left<n?" · "+left+" of "+n+" left":"");', 'note.textContent=(dn2===1?"Prossima domani":"Prossima tra "+dn2+" giorni")+(left<n?" · ancora "+left+" su "+n:"");'],
  ['note.textContent="All dates have passed";', 'note.textContent="Tutte le date sono passate";'],
];

const IT_AGENDA = [
  ['function agT(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "All day";var h=+m[1];return (h%12||12)+(m[2]==="00"?"":":"+m[2])+"\u00a0"+(h<12?"am":"pm");}', 'function agT(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "Orario da confermare";return (+m[1])+":"+m[2];}'],
  ['function agLong(s){var d=dt(s);return WDL[d.getDay()]+", "+MOL[d.getMonth()]+" "+d.getDate();}', 'function agLong(s){var d=dt(s);return WDL[d.getDay()]+" "+d.getDate()+" "+MOL[d.getMonth()];}'],
  ['<path d="M15.5 10.5l5-3v9l-5-3z"/></svg>Watch live</a>\';', '<path d="M15.5 10.5l5-3v9l-5-3z"/></svg>Guarda in diretta</a>\';AGW="";'],
  ['\'<span class="rtt-ag__ld" aria-hidden="true"></span>Live now\':\'<span class="rtt-md-dot" aria-hidden="true"></span>Now\')', '\'<span class="rtt-ag__ld" aria-hidden="true"></span>Diretta\':\'<span class="rtt-md-dot" aria-hidden="true"></span>Adesso\')'],
  ['<span class="rtt-ag__ok"><span aria-hidden="true">\\u2713 </span>Confirmed</span>\'+(x.c.free?\'<span class="rtt-ag__f">Free</span>\':"")', '<span class="rtt-ag__ok"><span aria-hidden="true">\\u2713 </span>Confermato</span>\'+(x.c.free?\'<span class="rtt-ag__f">Gratis</span>\':"")'],
  ['function agMore(n,word,anc){var a=document.querySelector("[data-md-agenda]"),wk=a&&a.getAttribute("data-wk");return wk?\'<a class="rtt-ag__mlink" href="\'+wk+"#"+anc+\'" data-ag>and \'+n+" more "+word+\'<span aria-hidden="true"> \\u2192</span></a>\':\'<p class="rtt-ag__more">and \'+n+" more "+word+"</p>";}', 'function agMore(n,word,anc){var a=document.querySelector("[data-md-agenda]"),wk=a&&a.getAttribute("data-wk"),t="e "+(n===1?"un altro":"altri "+n)+(word==="open"?(n===1?" evento":" eventi"):" quel giorno");return wk?\'<a class="rtt-ag__mlink" href="\'+wk+"#"+anc+\'" data-ag>\'+t+\'<span aria-hidden="true"> \\u2192</span></a>\':\'<p class="rtt-ag__more">\'+t+"</p>";}'],
  ['function agHours(x){var mk=/\\b(market|lights)\\b/.test(x.c&&x.c.ty||"");return x.rst&&x.ren?agT(x.rst)+"\\u2013"+agT(x.ren):x.rst&&!mk?"From "+agT(x.rst):x.rend?"Through "+sh(x.rend):"Open";}', 'function agHours(x){var mk=/\\b(market|lights)\\b/.test(x.c&&x.c.ty||"");return x.rst&&x.ren?agT(x.rst)+"\\u2013"+agT(x.ren):x.rst&&!mk?"Dalle "+agT(x.rst):x.rend?"Fino al "+sh(x.rend):"Aperto";}'],
  ['function agCount(ids,free,when){var n=ids;return \'<p class="rtt-ag__n">\'+(n===1?"1 event":n+" events")+" "+when+(free?", "+free+" free":"")+"</p>";}', 'function agCount(ids,free,when){var n=ids;return \'<p class="rtt-ag__n">\'+(n===1?"1 evento":n+" eventi")+" "+when+(free?", "+free+(free===1?" gratuito":" gratuiti"):"")+"</p>";}'],
  ['first=tom?"Tomorrow":"Today",wd=', 'first=tom?"Domani":"Oggi",wd='],
  ['var whenR=label==="Tomorrow"?"tomorrow":label==="Also this weekend"?"on Sunday":"this weekend",headR=label==="Tomorrow"?"tomorrow":label==="Next weekend"?"next weekend":"this weekend";', 'var whenR=label==="Tomorrow"?"domani":label==="Also this weekend"?"domenica":label==="Next weekend"?"il prossimo weekend":"questo weekend",headR=label==="Tomorrow"?"domani":label==="Next weekend"?"il prossimo weekend":"il weekend",LAB={"Tomorrow":"Domani","Also this weekend":"Anche questo weekend","Next weekend":"Il prossimo weekend","This weekend":"Questo weekend"};'],
  ['if(al)al.textContent="See everything on "+first.toLowerCase()+" and "+headR;', 'if(al)al.textContent="Tutto per "+first.toLowerCase()+" e "+headR;'],
  ['\'<p class="rtt-ag__n">\'+(n0===1?"1 event":n0+" events")+" "+(tom?"tomorrow":fin?"still to come today":"today")+(fr0?", "+fr0+" free":"")+"</p>"', '\'<p class="rtt-ag__n">\'+(n0===1?"1 evento":n0+" eventi")+" "+(tom?"domani":fin?"ancora oggi":"oggi")+(fr0?", "+fr0+(fr0===1?" gratuito":" gratuiti"):"")+"</p>"'],
  ['agRuns(D0.runs,D0.timed.length?"Also open "+first.toLowerCase():"",', 'agRuns(D0.runs,D0.timed.length?"Aperti anche "+first.toLowerCase():"",'],
  ['\'<p class="rtt-ag__n">Nothing on our list \'+first.toLowerCase()+".</p>")', '\'<p class="rtt-ag__n">\'+first+" non c’è niente nella nostra lista.</p>")'],
  ['(fin?\'<p class="rtt-ag__more">\'+(fin===1?"1 event":fin+" events")+" earlier today "+(fin===1?"has":"have")+" finished</p>":"");', '(fin?\'<p class="rtt-ag__more">\'+(fin===1?"1 evento di oggi è già finito":fin+" eventi di oggi sono già finiti")+"</p>":"");'],
  ['cols[1].innerHTML=\'<h3 class="rtt-ag__d">\'+label+" <span>"+days.map(agLong).join(" and ")+"</span></h3>"', 'cols[1].innerHTML=\'<h3 class="rtt-ag__d">\'+(LAB[label]||label)+" <span>"+(days.length===2&&dt(days[0]).getMonth()===dt(days[1]).getMonth()?WDL[dt(days[0]).getDay()]+" "+dt(days[0]).getDate()+" e "+agLong(days[1]):days.map(agLong).join(" e "))+"</span></h3>"'],
  ['\'<p class="rtt-ag__n">\'+(wn===1?"1 event":wn+" events")+" "+whenR+(wfr?", "+wfr+" free":"")+"</p>"', '\'<p class="rtt-ag__n">\'+(wn===1?"1 evento":wn+" eventi")+" "+whenR+(wfr?", "+wfr+(wfr===1?" gratuito":" gratuiti"):"")+"</p>"'],
  ['agRuns(both,W.length>1?"Open all weekend:":"Also open:",6,false,"open"):\'<p class="rtt-ag__n">Nothing on our list yet.</p>\');', 'agRuns(both,W.length>1?"Aperti tutto il weekend:":"Aperti anche:",6,false,"open"):\'<p class="rtt-ag__n">Ancora niente nella nostra lista.</p>\');'],
  ['var txt=mdSumText({tom:tom,city:city,', 'var txt=mdSumTextIt({tom:tom,city:city,'],
  ['label:label,days:days.map(agLong).join(" and "),wn:wn,wfr:wfr});', 'label:label,days:days.map(agLong).join(" e "),wn:wn,wfr:wfr});'],
  ['sp.innerHTML=\'<time datetime="\'+today+"T"+p2(hh)+":"+p2(mm)+off+\'">Updated \'+(hh%12||12)+":"+p2(mm)+" "+(hh<12?"am":"pm")+", "+agLong(today)+", "+esc(city)+" time.</time> "+esc(txt);}', 'sp.innerHTML=\'<time datetime="\'+today+"T"+p2(hh)+":"+p2(mm)+off+\'">Aggiornato \'+agLong(today)+" alle "+hh+":"+p2(mm)+" (ora italiana).</time> "+esc(txt);}'],
];

const IT_RAIL = [
  ["var defs=[['#rtt-big','Top picks','The season’s big ones, picked by Rally. Tap any name for photos, prices and directions.'],", "var defs=[['#rtt-big','I nostri preferiti','I grandi appuntamenti della stagione, scelti da Rally. Toccate un nome per foto, prezzi e come arrivare.'],"],
  ["['section.rtt-ag',\"What's on today\",'What you can do today and this weekend, with times. The full list is one tap away.'],", "['section.rtt-ag','In programma oggi','Cosa potete fare oggi e questo weekend, con gli orari. La lista completa è a un tocco.'],"],
  ["['#find','Filters','Use the filters: tap Santa, Free or This weekend, or pick a town, and the list shows only what fits you. The Filters button on this bar brings you back here anytime.'],", "['#find','Filtri','Usate i filtri: Babbo Natale, Gratis o Questo weekend, oppure scegliete una località, e la lista mostra solo quello che fa per voi. Il pulsante Filtri in questa barra vi riporta qui in qualsiasi momento.'],"],
  ["['.rtt-fp__h--free','Free events','Every event in this part is free. Tap “Add to calendar” on a card to save the date.'],", "['.rtt-fp__h--free','Eventi gratuiti','In questa parte è tutto gratis. Toccate «Aggiungi al calendario» su una scheda per salvare la data.'],"],
  ["['.rtt-fp__h--paid','Ticketed events','Prices are on each card. The big red button on a card opens that event’s own page, with photos, times and directions.'],", "['.rtt-fp__h--paid','Eventi a pagamento','I prezzi sono su ogni scheda. Il grande pulsante rosso apre la pagina dell’evento, con foto, orari e come arrivare.'],"],
  ["['#planner','The season calendar','Every event as a bar across the season, so you can plan around your own dates.'],", "['#planner','Il calendario della stagione','Ogni evento come una barra su tutta la stagione, per organizzarvi intorno alle vostre date.'],"],
  ["['#weekly-emails','Weekly emails','One email a week with the best new events we find. Free, and you can unsubscribe anytime.'],", "['#weekly-emails','L’email della settimana','Un’email a settimana con i migliori nuovi eventi. Gratis, e potete disiscrivervi quando volete.'],"],
  ["['#faq','Your questions','Quick answers to what people ask most: free events, Santa, dates and tickets.']];", "['#faq','Le vostre domande','Risposte veloci alle domande più frequenti: eventi gratis, Babbo Natale, date e biglietti.']];"],
  ["sh.setAttribute('aria-label','Your Christmas plan')", "sh.setAttribute('aria-label','Il vostro programma di Natale')"],
  ["rail.setAttribute('aria-label','Sections of this guide');", "rail.setAttribute('aria-label','Sezioni di questa guida');"],
  ['<span class="rhj__k">Next stop</span>', '<span class="rhj__k">Prossima tappa</span>'],
  ['<span class="rhj__go" aria-hidden="true">Go</span>', '<span class="rhj__go" aria-hidden="true">Vai</span>'],
  ['<path d="M4 6h16M7 12h10M10 18h4"/></svg><span>Filters</span>', '<path d="M4 6h16M7 12h10M10 18h4"/></svg><span>Filtri</span>'],
  ['type="button">Got it</button><button class="rhj__off" type="button">Hide tips</button>', 'type="button">Capito</button><button class="rhj__off" type="button">Nascondi i consigli</button>'],
  ["if(i<0){tK.textContent='How this guide works';tP.style.width='0%';tH.textContent='Your guide to this page';tT.textContent=innerWidth>860?'Each dot is a part of this guide. Click Go for the next part, or any dot to jump straight there. We’ll share a tip as you reach each one.':'The line shows how far you are through the guide. Tap Go to jump to the next part. We’ll share a tip as you reach each one.'}", "if(i<0){tK.textContent='Come funziona questa guida';tP.style.width='0%';tH.textContent='La vostra guida a questa pagina';tT.textContent=innerWidth>860?'Ogni punto è una parte della guida. Cliccate su Vai per passare alla successiva, o su un punto per andarci direttamente. A ogni tappa trovate un consiglio.':'La linea mostra a che punto siete della guida. Toccate Vai per passare alla parte successiva. A ogni tappa trovate un consiglio.'}"],
  ["else{tK.textContent='Tip '+(i+1)+' of '+stops.length;", "else{tK.textContent='Consiglio '+(i+1)+' di '+stops.length;"],
  ["cEl.textContent=(h+1)+' of '+stops.length;", "cEl.textContent=(h+1)+' di '+stops.length;"],
  ["if(n<0){kEl.textContent='Last stop';nEl.textContent=stops[stops.length-1].name;goEl.textContent='';btn.setAttribute('aria-label','You are at the last stop, '+stops[stops.length-1].name)}else{kEl.textContent='Next stop';nEl.textContent=stops[n].name;goEl.textContent='Go';btn.setAttribute('aria-label','Go to the next stop, '+stops[n].name)}", "if(n<0){kEl.textContent='Ultima tappa';nEl.textContent=stops[stops.length-1].name;goEl.textContent='';btn.setAttribute('aria-label','Siete all’ultima tappa, '+stops[stops.length-1].name)}else{kEl.textContent='Prossima tappa';nEl.textContent=stops[n].name;goEl.textContent='Vai';btn.setAttribute('aria-label','Vai alla prossima tappa, '+stops[n].name)}"],
];

const IT_WK = [
  ["sh.setAttribute('aria-label','Your Christmas plan')", "sh.setAttribute('aria-label','Il vostro programma di Natale')"],
  ['(on?"Live now":t.getAttribute("data-t"))', '(on?"Diretta":t.getAttribute("data-t"))'],
  ['b.innerHTML=(on?CHECK+"<span>On my plan</span>":PLUS+"<span>Add to my plan</span>")', 'b.innerHTML=(on?CHECK+"<span>Nel mio programma</span>":PLUS+"<span>Aggiungi al mio programma</span>")'],
  ['toast("Your browser would not save the plan.");', 'toast("Il browser non ha potuto salvare il programma.");'],
  ['toast(on?"Removed from your plan":"Added to your Christmas plan",!on);', 'toast(on?"Tolto dal vostro programma":"Aggiunto al vostro programma di Natale",!on);'],
  ['\'<button type="button">See my plan</button>\'', '\'<button type="button">Vedi il mio programma</button>\''],
  ['<script id="rtt-wk-js">', '<script id="rtt-wk-js" data-lang="it">'],
];

export function itMdJs(js, sumIt) {
  let out = swapAll(js, [...IT_DATES, ...IT_CARDS, ...IT_AGENDA], "MD_JS_IT");
  out = swapAll(out, [['<script id="rtt-md-js">', '<script id="rtt-md-js" data-lang="it">']], "MD_JS_IT id");
  return out.replace("function cityNow(){", () => sumIt + "\nfunction cityNow(){");
}
export function itRail(rail) { return swapAll(rail, IT_RAIL, "MD_RAIL_IT"); }
export function itWkJs(js) { return swapAll(js, IT_WK, "MD_WK_JS_IT"); }
