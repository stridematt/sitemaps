/* ---- Dec 1 2026: the German copies of the city page scripts (Germany, Austria, Switzerland), built like
   fr-client.js: the English script with its words, dates and times swapped. Every swap must match exactly once. ---- */
import { swapAll } from "./fr-client.js";

const DE_DATES = [
  ['var MO=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],MOL=["January","February","March","April","May","June","July","August","September","October","November","December"],WD=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],WDL=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];', 'var MO=["Jan.","Feb.","März","Apr.","Mai","Juni","Juli","Aug.","Sept.","Okt.","Nov.","Dez."],MOL=["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],WD=["So.","Mo.","Di.","Mi.","Do.","Fr.","Sa."],WDL=["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"];function d1(n){return n+".";}'],
  ['function t12(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "";var h=+m[1];return (h%12||12)+(m[2]==="00"?"":":"+m[2])+"\\u00a0"+(h<12?"am":"pm");}', 'function t12(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "";return (+m[1])+":"+m[2]+"\\u00a0Uhr";}'],
  ['function sh(s){var d=dt(s);return MO[d.getMonth()]+" "+d.getDate();}', 'function sh(s){var d=dt(s);return d1(d.getDate())+" "+MO[d.getMonth()];}'],
  ['function day(s){var d=dt(s);return WD[d.getDay()]+", "+MO[d.getMonth()]+" "+d.getDate();}', 'function day(s){var d=dt(s);return WD[d.getDay()]+", "+d1(d.getDate())+" "+MO[d.getMonth()];}'],
  ['function ord(n){return n+(n%10===1&&n%100!==11?"st":n%10===2&&n%100!==12?"nd":n%10===3&&n%100!==13?"rd":"th");}', 'function ord(n){return n+".";}'],
  ['function hours(e){return e.st?t12(e.st)+(e.en?" to "+t12(e.en):""):"";}', 'function hours(e){return e.st?(e.en?e.st.slice(0,5)+"\\u2013"+t12(e.en):t12(e.st)):"";}'],
];

const DE_CARDS = [
  ['if(st===null)txt=last?"Last date: today":running?"Open today":"Today";', 'if(st===null)txt=last?"Letzter Termin: heute":running?"Heute geöffnet":"Heute";'],
  ['else if(live)txt="Happening now"+(last?" · last date":"")+(en!==null?" · until "+t12(tod.en):" · started at "+t12(tod.st));', 'else if(live)txt="Läuft gerade"+(last?" · letzter Termin":"")+(en!==null?" · bis "+t12(tod.en):" · seit "+t12(tod.st));'],
  ['else txt=last?"Last date: "+(eve?"tonight":"today")+" at "+t12(tod.st):(eve?"Tonight at ":"Today at ")+t12(tod.st);', 'else txt=last?"Letzter Termin: "+(eve?"heute Abend":"heute")+" um "+t12(tod.st):(eve?"Heute Abend um ":"Heute um ")+t12(tod.st);'],
  ['if(running&&!live&&st!==null)txt+=(range.to===today?" · last day":" · open through "+sh(range.to));', 'if(running&&!live&&st!==null)txt+=(range.to===today?" · letzter Tag":" · bis "+sh(range.to));'],
  ['s=left===0?{k:"urgent",t:"Last day today",today:today,live:true}:left===1?{k:"urgent",t:"Open today · ends tomorrow",today:today,live:true}:left<=6?{k:"urgent",t:"Open today · ends "+WDL[dt(range.to).getDay()],today:today,live:true}:{k:"now",t:"Open today · through "+sh(range.to),today:today,live:true};}', 's=left===0?{k:"urgent",t:"Heute letzter Tag",today:today,live:true}:left===1?{k:"urgent",t:"Heute geöffnet · endet morgen",today:today,live:true}:left<=6?{k:"urgent",t:"Heute geöffnet · endet am "+WDL[dt(range.to).getDay()],today:today,live:true}:{k:"now",t:"Heute geöffnet · bis "+sh(range.to),today:today,live:true};}'],
  ['s={k:"now",t:"Open today · since "+sh(occ[0].d),today:today,live:true};', 's={k:"now",t:"Heute geöffnet · seit "+sh(occ[0].d),today:today,live:true};'],
  ['if(dl<=7)s={k:"soon",t:dl===1?"Opens tomorrow":"Opens "+WDL[dt(start).getDay()]+", "+sh(start)};', 'if(dl<=7)s={k:"soon",t:dl===1?"Öffnet morgen":"Öffnet am "+WDL[dt(start).getDay()]+", "+sh(start)};'],
  ['at=nx.st?" at "+t12(nx.st):"",isLast=multi&&nx===lastOcc,pre=isLast?"Last date: ":multi?"Next: ":"";', 'at=nx.st?" um "+t12(nx.st):"",isLast=multi&&nx===lastOcc,pre=isLast?"Letzter Termin: ":multi?"Nächster: ":"";'],
  ['t:pre+"Tomorrow"+at};', 't:pre+(pre?"morgen":"Morgen")+at};'],
  ['t:pre+"This "+WDL[wk]+at};', 't:pre+(pre?"diesen ":"Diesen ")+WDL[wk]+at};'],
  ['t:pre+WDL[wk]+", "+sh(nx.d)+at};', 't:pre+WDL[wk]+", "+sh(nx.d)+at};'],
  ['return day(x.d)+(x.d===today?" (today)":"")+(x.st?" · "+hours(x):"")+(x.sp?" · special date":"");', 'return day(x.d)+(x.d===today?" (heute)":"")+(x.st?" · "+hours(x):"")+(x.sp?" · besonderer Termin":"");'],
  ['(D.m?"Map: "+D.m+"\\n":"")', '(D.m?"Karte: "+D.m+"\\n":"")'],
  ['var btn=b0?b0.innerHTML:"<span>Add to calendar</span>",pick=l0&&l0.firstChild&&l0.firstChild.nodeType===3?l0.firstChild.nodeValue:"Pick a date";', 'var btn=b0?b0.innerHTML:"<span>Zum Kalender hinzufügen</span>",pick=l0&&l0.firstChild&&l0.firstChild.nodeType===3?l0.firstChild.nodeValue:"Termin wählen";'],
  ['tile.innerHTML=\'<span class="rtt-xt__m">Today</span>', 'tile.innerHTML=\'<span class="rtt-xt__m">Heute</span>'],
  ['lv.querySelector(".rtt-mdl__t").textContent=mode==="live"?"Watch live now":mode==="recap"?"Watch the recap":"Watch what to expect";', 'lv.querySelector(".rtt-mdl__t").textContent=mode==="live"?"Jetzt live ansehen":mode==="recap"?"Rückblick ansehen":"Vorschau ansehen";'],
  ['lv.querySelector(".rtt-mdl__s").textContent=mode==="live"?"Christmas is happening live around the world":"On Rally\\u2019s Christmas Live globe";', 'lv.querySelector(".rtt-mdl__s").textContent=mode==="live"?"Weihnachten live aus aller Welt":"Auf Rallys Weihnachts-Live-Globus";'],
  ['note.textContent=df===1?"Opens tomorrow":"Opens in "+df+" days";', 'note.textContent=df===1?"Öffnet morgen":"Öffnet in "+df+" Tagen";'],
  ['note.textContent="This season has ended";', 'note.textContent="Die Saison ist vorbei";'],
  ['note.textContent=lf===0?"Last day today":lf===1?"1 day left":lf+" days left";', 'note.textContent=lf===0?"Heute letzter Tag":lf===1?"Noch 1 Tag":"Noch "+lf+" Tage";'],
  ['mid.textContent="Today";}', 'mid.textContent="Heute";}'],
  ['k.textContent=d===today&&todayOn?"Today":(!todayOn&&d===nextDay)?"Next":k.getAttribute("data-wd");', 'k.textContent=d===today&&todayOn?"Heute":(!todayOn&&d===nextDay)?"Nächster":k.getAttribute("data-wd");'],
  ['when=dn===1?"tomorrow":"in "+dn+" days";', 'when=dn===1?"morgen":"in "+dn+" Tagen";'],
  ['tag.textContent=d===today&&!past?(st!==null&&en!==null&&nm>=st?"On now":"Today"):isLast?(isNext&&dn<=7?"Last date, "+when:"Last date"):isNext&&dn<=7?(dn===1?"Tomorrow":"In "+dn+" days"):"";', 'tag.textContent=d===today&&!past?(st!==null&&en!==null&&nm>=st?"Läuft gerade":"Heute"):isLast?(isNext&&dn<=7?"Letzter Termin, "+when:"Letzter Termin"):isNext&&dn<=7?(dn===1?"Morgen":"In "+dn+" Tagen"):"";'],
  ['note.textContent=ord(days.indexOf(today)+1)+" of "+n+" is today";', 'note.textContent=ord(days.indexOf(today)+1)+" von "+n+" Terminen ist heute";'],
  ['note.textContent=(dn2===1?"Next is tomorrow":"Next in "+dn2+" days")+(left<n?" · "+left+" of "+n+" left":"");', 'note.textContent=(dn2===1?"Nächster Termin morgen":"Nächster Termin in "+dn2+" Tagen")+(left<n?" · noch "+left+" von "+n:"");'],
  ['note.textContent="All dates have passed";', 'note.textContent="Alle Termine sind vorbei";'],
];

const DE_AGENDA = [
  ['function agT(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "All day";var h=+m[1];return (h%12||12)+(m[2]==="00"?"":":"+m[2])+"\u00a0"+(h<12?"am":"pm");}', 'function agT(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "Uhrzeit folgt";return (+m[1])+":"+m[2]+"\\u00a0Uhr";}'],
  ['function agLong(s){var d=dt(s);return WDL[d.getDay()]+", "+MOL[d.getMonth()]+" "+d.getDate();}', 'function agLong(s){var d=dt(s);return WDL[d.getDay()]+", "+d1(d.getDate())+" "+MOL[d.getMonth()];}'],
  ['<path d="M15.5 10.5l5-3v9l-5-3z"/></svg>Watch live</a>\';', '<path d="M15.5 10.5l5-3v9l-5-3z"/></svg>Live ansehen</a>\';AGW="";'],
  ['\'<span class="rtt-ag__ld" aria-hidden="true"></span>Live now\':\'<span class="rtt-md-dot" aria-hidden="true"></span>Now\')', '\'<span class="rtt-ag__ld" aria-hidden="true"></span>Live\':\'<span class="rtt-md-dot" aria-hidden="true"></span>Jetzt\')'],
  ['<span class="rtt-ag__ok"><span aria-hidden="true">\\u2713 </span>Confirmed</span>\'+(x.c.free?\'<span class="rtt-ag__f">Free</span>\':"")', '<span class="rtt-ag__ok"><span aria-hidden="true">\\u2713 </span>Bestätigt</span>\'+(x.c.free?\'<span class="rtt-ag__f">Kostenlos</span>\':"")'],
  ['function agMore(n,word,anc){var a=document.querySelector("[data-md-agenda]"),wk=a&&a.getAttribute("data-wk");return wk?\'<a class="rtt-ag__mlink" href="\'+wk+"#"+anc+\'" data-ag>and \'+n+" more "+word+\'<span aria-hidden="true"> \\u2192</span></a>\':\'<p class="rtt-ag__more">and \'+n+" more "+word+"</p>";}', 'function agMore(n,word,anc){var a=document.querySelector("[data-md-agenda]"),wk=a&&a.getAttribute("data-wk"),t="und "+n+" weitere"+(word==="open"?(n>1?" Ausflüge":"r Ausflug"):(n>1?"":"r")+" an diesem Tag");return wk?\'<a class="rtt-ag__mlink" href="\'+wk+"#"+anc+\'" data-ag>\'+t+\'<span aria-hidden="true"> \\u2192</span></a>\':\'<p class="rtt-ag__more">\'+t+"</p>";}'],
  ['function agHours(x){var mk=/\\b(market|lights)\\b/.test(x.c&&x.c.ty||"");return x.rst&&x.ren?agT(x.rst)+"\\u2013"+agT(x.ren):x.rst&&!mk?"From "+agT(x.rst):x.rend?"Through "+sh(x.rend):"Open";}', 'function agHours(x){var mk=/\\b(market|lights)\\b/.test(x.c&&x.c.ty||"");return x.rst&&x.ren?x.rst.slice(0,5)+"\\u2013"+agT(x.ren):x.rst&&!mk?"Ab "+agT(x.rst):x.rend?"Bis "+sh(x.rend):"Geöffnet";}'],
  ['function agCount(ids,free,when){var n=ids;return \'<p class="rtt-ag__n">\'+(n===1?"1 event":n+" events")+" "+when+(free?", "+free+" free":"")+"</p>";}', 'function agCount(ids,free,when){var n=ids;return \'<p class="rtt-ag__n">\'+(n===1?"1 Ausflug":n+" Ausflüge")+" "+when+(free?", "+free+" kostenlos":"")+"</p>";}'],
  ['first=tom?"Tomorrow":"Today",wd=', 'first=tom?"Morgen":"Heute",wd='],
  ['var whenR=label==="Tomorrow"?"tomorrow":label==="Also this weekend"?"on Sunday":"this weekend",headR=label==="Tomorrow"?"tomorrow":label==="Next weekend"?"next weekend":"this weekend";', 'var whenR=label==="Tomorrow"?"morgen":label==="Also this weekend"?"am Sonntag":label==="Next weekend"?"am nächsten Wochenende":"an diesem Wochenende",headR=label==="Tomorrow"?"morgen":label==="Next weekend"?"das nächste Wochenende":"das Wochenende",LAB={"Tomorrow":"Morgen","Also this weekend":"Auch an diesem Wochenende","Next weekend":"Nächstes Wochenende","This weekend":"An diesem Wochenende"};'],
  ['if(al)al.textContent="See everything on "+first.toLowerCase()+" and "+headR;', 'if(al)al.textContent="Alles für "+first.toLowerCase()+" und "+headR;'],
  ['\'<p class="rtt-ag__n">\'+(n0===1?"1 event":n0+" events")+" "+(tom?"tomorrow":fin?"still to come today":"today")+(fr0?", "+fr0+" free":"")+"</p>"', '\'<p class="rtt-ag__n">\'+(n0===1?"1 Ausflug":n0+" Ausflüge")+" "+(tom?"morgen":fin?"heute noch":"heute")+(fr0?", "+fr0+" kostenlos":"")+"</p>"'],
  ['agRuns(D0.runs,D0.timed.length?"Also open "+first.toLowerCase():"",', 'agRuns(D0.runs,D0.timed.length?"Außerdem "+first.toLowerCase()+" geöffnet":"",'],
  ['\'<p class="rtt-ag__n">Nothing on our list \'+first.toLowerCase()+".</p>")', '\'<p class="rtt-ag__n">\'+first+" steht nichts auf unserer Liste.</p>")'],
  ['(fin?\'<p class="rtt-ag__more">\'+(fin===1?"1 event":fin+" events")+" earlier today "+(fin===1?"has":"have")+" finished</p>":"");', '(fin?\'<p class="rtt-ag__more">\'+(fin===1?"1 Ausflug von heute ist schon vorbei":fin+" Ausflüge von heute sind schon vorbei")+"</p>":"");'],
  ['cols[1].innerHTML=\'<h3 class="rtt-ag__d">\'+label+" <span>"+days.map(agLong).join(" and ")+"</span></h3>"', 'cols[1].innerHTML=\'<h3 class="rtt-ag__d">\'+(LAB[label]||label)+" <span>"+(days.length===2&&dt(days[0]).getMonth()===dt(days[1]).getMonth()?WDL[dt(days[0]).getDay()]+", "+d1(dt(days[0]).getDate())+" und "+agLong(days[1]):days.map(agLong).join(" und "))+"</span></h3>"'],
  ['\'<p class="rtt-ag__n">\'+(wn===1?"1 event":wn+" events")+" "+whenR+(wfr?", "+wfr+" free":"")+"</p>"', '\'<p class="rtt-ag__n">\'+(wn===1?"1 Ausflug":wn+" Ausflüge")+" "+whenR+(wfr?", "+wfr+" kostenlos":"")+"</p>"'],
  ['agRuns(both,W.length>1?"Open all weekend:":"Also open:",6,false,"open"):\'<p class="rtt-ag__n">Nothing on our list yet.</p>\');', 'agRuns(both,W.length>1?"Das ganze Wochenende geöffnet:":"Außerdem geöffnet:",6,false,"open"):\'<p class="rtt-ag__n">Noch nichts auf unserer Liste.</p>\');'],
  ['var txt=mdSumText({tom:tom,city:city,', 'var txt=mdSumTextDe({tom:tom,city:city,'],
  ['label:label,days:days.map(agLong).join(" and "),wn:wn,wfr:wfr});', 'label:label,days:days.map(agLong).join(" und "),wn:wn,wfr:wfr});'],
  ['sp.innerHTML=\'<time datetime="\'+today+"T"+p2(hh)+":"+p2(mm)+off+\'">Updated \'+(hh%12||12)+":"+p2(mm)+" "+(hh<12?"am":"pm")+", "+agLong(today)+", "+esc(city)+" time.</time> "+esc(txt);}', 'sp.innerHTML=\'<time datetime="\'+today+"T"+p2(hh)+":"+p2(mm)+off+\'">Aktualisiert am \'+agLong(today)+" um "+hh+":"+p2(mm)+"\\u00a0Uhr (Ortszeit).</time> "+esc(txt);}'],
];

const DE_RAIL = [
  ["var defs=[['#rtt-big','Top picks','The season’s big ones, picked by Rally. Tap any name for photos, prices and directions.'],", "var defs=[['#rtt-big','Unsere Highlights','Die großen Termine der Saison, von Rally ausgewählt. Tippt auf einen Namen für Fotos, Preise und Anfahrt.'],"],
  ["['section.rtt-ag',\"What's on today\",'What you can do today and this weekend, with times. The full list is one tap away.'],", "['section.rtt-ag','Heute los','Was ihr heute und am Wochenende machen könnt, mit Uhrzeiten. Die ganze Liste ist nur einen Tipp entfernt.'],"],
  ["['#find','Filters','Use the filters: tap Santa, Free or This weekend, or pick a town, and the list shows only what fits you. The Filters button on this bar brings you back here anytime.'],", "['#find','Filter','Nutzt die Filter: Weihnachtsmann, Kostenlos oder Am Wochenende, oder wählt einen Ort, und die Liste zeigt nur, was zu euch passt. Der Filter-Knopf in dieser Leiste bringt euch jederzeit hierher zurück.'],"],
  ["['.rtt-fp__h--free','Free events','Every event in this part is free. Tap “Add to calendar” on a card to save the date.'],", "['.rtt-fp__h--free','Kostenlose Ausflüge','In diesem Teil ist alles kostenlos. Tippt auf einer Karte auf „Zum Kalender hinzufügen“, um den Termin zu speichern.'],"],
  ["['.rtt-fp__h--paid','Ticketed events','Prices are on each card. The big red button on a card opens that event’s own page, with photos, times and directions.'],", "['.rtt-fp__h--paid','Ausflüge mit Eintritt','Die Preise stehen auf jeder Karte. Der große rote Knopf öffnet die Seite des Ausflugs, mit Fotos, Zeiten und Anfahrt.'],"],
  ["['#planner','The season calendar','Every event as a bar across the season, so you can plan around your own dates.'],", "['#planner','Der Saisonkalender','Jeder Ausflug als Balken über die ganze Saison, damit ihr rund um eure eigenen Termine planen könnt.'],"],
  ["['#weekly-emails','Weekly emails','One email a week with the best new events we find. Free, and you can unsubscribe anytime.'],", "['#weekly-emails','Die Wochen-E-Mail','Eine E-Mail pro Woche mit den besten neuen Ausflügen. Kostenlos und jederzeit abbestellbar.'],"],
  ["['#faq','Your questions','Quick answers to what people ask most: free events, Santa, dates and tickets.']];", "['#faq','Eure Fragen','Kurze Antworten auf die häufigsten Fragen: kostenlose Ausflüge, Weihnachtsmann, Termine und Tickets.']];"],
  ["sh.setAttribute('aria-label','Your Christmas plan')", "sh.setAttribute('aria-label','Euer Weihnachtsplan')"],
  ["rail.setAttribute('aria-label','Sections of this guide');", "rail.setAttribute('aria-label','Abschnitte dieses Führers');"],
  ['<span class="rhj__k">Next stop</span>', '<span class="rhj__k">Nächster Halt</span>'],
  ['<span class="rhj__go" aria-hidden="true">Go</span>', '<span class="rhj__go" aria-hidden="true">Los</span>'],
  ['<path d="M4 6h16M7 12h10M10 18h4"/></svg><span>Filters</span>', '<path d="M4 6h16M7 12h10M10 18h4"/></svg><span>Filter</span>'],
  ['type="button">Got it</button><button class="rhj__off" type="button">Hide tips</button>', 'type="button">Verstanden</button><button class="rhj__off" type="button">Tipps ausblenden</button>'],
  ["if(i<0){tK.textContent='How this guide works';tP.style.width='0%';tH.textContent='Your guide to this page';tT.textContent=innerWidth>860?'Each dot is a part of this guide. Click Go for the next part, or any dot to jump straight there. We’ll share a tip as you reach each one.':'The line shows how far you are through the guide. Tap Go to jump to the next part. We’ll share a tip as you reach each one.'}", "if(i<0){tK.textContent='So funktioniert dieser Führer';tP.style.width='0%';tH.textContent='Euer Wegweiser durch diese Seite';tT.textContent=innerWidth>860?'Jeder Punkt ist ein Teil dieses Führers. Klickt auf Los für den nächsten Teil oder auf einen Punkt, um direkt dorthin zu springen. Bei jedem Halt gibt es einen Tipp.':'Die Linie zeigt, wie weit ihr im Führer seid. Tippt auf Los, um zum nächsten Teil zu springen. Bei jedem Halt gibt es einen Tipp.'}"],
  ["else{tK.textContent='Tip '+(i+1)+' of '+stops.length;", "else{tK.textContent='Tipp '+(i+1)+' von '+stops.length;"],
  ["cEl.textContent=(h+1)+' of '+stops.length;", "cEl.textContent=(h+1)+' von '+stops.length;"],
  ["if(n<0){kEl.textContent='Last stop';nEl.textContent=stops[stops.length-1].name;goEl.textContent='';btn.setAttribute('aria-label','You are at the last stop, '+stops[stops.length-1].name)}else{kEl.textContent='Next stop';nEl.textContent=stops[n].name;goEl.textContent='Go';btn.setAttribute('aria-label','Go to the next stop, '+stops[n].name)}", "if(n<0){kEl.textContent='Letzter Halt';nEl.textContent=stops[stops.length-1].name;goEl.textContent='';btn.setAttribute('aria-label','Ihr seid am letzten Halt, '+stops[stops.length-1].name)}else{kEl.textContent='Nächster Halt';nEl.textContent=stops[n].name;goEl.textContent='Los';btn.setAttribute('aria-label','Weiter zum nächsten Halt, '+stops[n].name)}"],
];

const DE_WK = [
  ["sh.setAttribute('aria-label','Your Christmas plan')", "sh.setAttribute('aria-label','Euer Weihnachtsplan')"],
  ['(on?"Live now":t.getAttribute("data-t"))', '(on?"Live":t.getAttribute("data-t"))'],
  ['b.innerHTML=(on?CHECK+"<span>On my plan</span>":PLUS+"<span>Add to my plan</span>")', 'b.innerHTML=(on?CHECK+"<span>In meinem Plan</span>":PLUS+"<span>Zu meinem Plan</span>")'],
  ['toast("Your browser would not save the plan.");', 'toast("Euer Browser konnte den Plan nicht speichern.");'],
  ['toast(on?"Removed from your plan":"Added to your Christmas plan",!on);', 'toast(on?"Aus eurem Plan entfernt":"Zu eurem Weihnachtsplan hinzugefügt",!on);'],
  ['\'<button type="button">See my plan</button>\'', '\'<button type="button">Meinen Plan ansehen</button>\''],
  ['<script id="rtt-wk-js">', '<script id="rtt-wk-js" data-lang="de">'],
];

export function deMdJs(js, sumDe) {
  let out = swapAll(js, [...DE_DATES, ...DE_CARDS, ...DE_AGENDA], "MD_JS_DE");
  out = swapAll(out, [['<script id="rtt-md-js">', '<script id="rtt-md-js" data-lang="de">']], "MD_JS_DE id");
  return out.replace("function cityNow(){", () => sumDe + "\nfunction cityNow(){");
}
export function deRail(rail) { return swapAll(rail, DE_RAIL, "MD_RAIL_DE"); }
export function deWkJs(js) { return swapAll(js, DE_WK, "MD_WK_JS_DE"); }
