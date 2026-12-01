/* ---- Dec 1 2026: the Dutch copies of the city page scripts (the Netherlands and Flanders), built like
   fr-client.js: the English script with its words, dates and times swapped. Every swap must match exactly once. ---- */
import { swapAll } from "./fr-client.js";

const NL_DATES = [
  ['var MO=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],MOL=["January","February","March","April","May","June","July","August","September","October","November","December"],WD=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],WDL=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];', 'var MO=["jan.","feb.","mrt.","apr.","mei","jun.","jul.","aug.","sep.","okt.","nov.","dec."],MOL=["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"],WD=["zo","ma","di","wo","do","vr","za"],WDL=["zondag","maandag","dinsdag","woensdag","donderdag","vrijdag","zaterdag"];function d1(n){return String(n);}'],
  ['function t12(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "";var h=+m[1];return (h%12||12)+(m[2]==="00"?"":":"+m[2])+"\\u00a0"+(h<12?"am":"pm");}', 'function t12(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "";return (+m[1])+"."+m[2]+"\\u00a0uur";}'],
  ['function sh(s){var d=dt(s);return MO[d.getMonth()]+" "+d.getDate();}', 'function sh(s){var d=dt(s);return d.getDate()+" "+MO[d.getMonth()];}'],
  ['function day(s){var d=dt(s);return WD[d.getDay()]+", "+MO[d.getMonth()]+" "+d.getDate();}', 'function day(s){var d=dt(s);return WD[d.getDay()]+" "+d.getDate()+" "+MO[d.getMonth()];}'],
  ['function ord(n){return n+(n%10===1&&n%100!==11?"st":n%10===2&&n%100!==12?"nd":n%10===3&&n%100!==13?"rd":"th");}', 'function ord(n){return n+"e";}'],
  ['function hours(e){return e.st?t12(e.st)+(e.en?" to "+t12(e.en):""):"";}', 'function hours(e){return e.st?(e.en?(+e.st.slice(0,2))+"."+e.st.slice(3,5)+"\\u2013"+t12(e.en):t12(e.st)):"";}'],
];

const NL_CARDS = [
  ['if(st===null)txt=last?"Last date: today":running?"Open today":"Today";', 'if(st===null)txt=last?"Laatste datum: vandaag":running?"Vandaag open":"Vandaag";'],
  ['else if(live)txt="Happening now"+(last?" · last date":"")+(en!==null?" · until "+t12(tod.en):" · started at "+t12(tod.st));', 'else if(live)txt="Nu bezig"+(last?" · laatste datum":"")+(en!==null?" · tot "+t12(tod.en):" · begonnen om "+t12(tod.st));'],
  ['else txt=last?"Last date: "+(eve?"tonight":"today")+" at "+t12(tod.st):(eve?"Tonight at ":"Today at ")+t12(tod.st);', 'else txt=last?"Laatste datum: "+(eve?"vanavond":"vandaag")+" om "+t12(tod.st):(eve?"Vanavond om ":"Vandaag om ")+t12(tod.st);'],
  ['if(running&&!live&&st!==null)txt+=(range.to===today?" · last day":" · open through "+sh(range.to));', 'if(running&&!live&&st!==null)txt+=(range.to===today?" · laatste dag":" · open t/m "+sh(range.to));'],
  ['s=left===0?{k:"urgent",t:"Last day today",today:today,live:true}:left===1?{k:"urgent",t:"Open today · ends tomorrow",today:today,live:true}:left<=6?{k:"urgent",t:"Open today · ends "+WDL[dt(range.to).getDay()],today:today,live:true}:{k:"now",t:"Open today · through "+sh(range.to),today:today,live:true};}', 's=left===0?{k:"urgent",t:"Vandaag laatste dag",today:today,live:true}:left===1?{k:"urgent",t:"Vandaag open · eindigt morgen",today:today,live:true}:left<=6?{k:"urgent",t:"Vandaag open · eindigt "+WDL[dt(range.to).getDay()],today:today,live:true}:{k:"now",t:"Vandaag open · t/m "+sh(range.to),today:today,live:true};}'],
  ['s={k:"now",t:"Open today · since "+sh(occ[0].d),today:today,live:true};', 's={k:"now",t:"Vandaag open · sinds "+sh(occ[0].d),today:today,live:true};'],
  ['if(dl<=7)s={k:"soon",t:dl===1?"Opens tomorrow":"Opens "+WDL[dt(start).getDay()]+", "+sh(start)};', 'if(dl<=7)s={k:"soon",t:dl===1?"Opent morgen":"Opent "+WDL[dt(start).getDay()]+" "+sh(start)};'],
  ['at=nx.st?" at "+t12(nx.st):"",isLast=multi&&nx===lastOcc,pre=isLast?"Last date: ":multi?"Next: ":"";', 'at=nx.st?" om "+t12(nx.st):"",isLast=multi&&nx===lastOcc,pre=isLast?"Laatste datum: ":multi?"Volgende: ":"";'],
  ['t:pre+"Tomorrow"+at};', 't:pre+(pre?"morgen":"Morgen")+at};'],
  ['t:pre+"This "+WDL[wk]+at};', 't:pre+(pre?"deze ":"Deze ")+WDL[wk]+at};'],
  ['t:pre+WDL[wk]+", "+sh(nx.d)+at};', 't:pre+WDL[wk]+" "+sh(nx.d)+at};'],
  ['return day(x.d)+(x.d===today?" (today)":"")+(x.st?" · "+hours(x):"")+(x.sp?" · special date":"");', 'return day(x.d)+(x.d===today?" (vandaag)":"")+(x.st?" · "+hours(x):"")+(x.sp?" · bijzondere datum":"");'],
  ['(D.m?"Map: "+D.m+"\\n":"")', '(D.m?"Kaart: "+D.m+"\\n":"")'],
  ['var btn=b0?b0.innerHTML:"<span>Add to calendar</span>",pick=l0&&l0.firstChild&&l0.firstChild.nodeType===3?l0.firstChild.nodeValue:"Pick a date";', 'var btn=b0?b0.innerHTML:"<span>Aan agenda toevoegen</span>",pick=l0&&l0.firstChild&&l0.firstChild.nodeType===3?l0.firstChild.nodeValue:"Kies een datum";'],
  ['tile.innerHTML=\'<span class="rtt-xt__m">Today</span>', 'tile.innerHTML=\'<span class="rtt-xt__m">Vandaag</span>'],
  ['lv.querySelector(".rtt-mdl__t").textContent=mode==="live"?"Watch live now":mode==="recap"?"Watch the recap":"Watch what to expect";', 'lv.querySelector(".rtt-mdl__t").textContent=mode==="live"?"Nu live kijken":mode==="recap"?"Terugkijken":"Vooruitblik bekijken";'],
  ['lv.querySelector(".rtt-mdl__s").textContent=mode==="live"?"Christmas is happening live around the world":"On Rally\\u2019s Christmas Live globe";', 'lv.querySelector(".rtt-mdl__s").textContent=mode==="live"?"Kerst live over de hele wereld":"Op Rally’s kerst-livewereldbol";'],
  ['note.textContent=df===1?"Opens tomorrow":"Opens in "+df+" days";', 'note.textContent=df===1?"Opent morgen":"Opent over "+df+" dagen";'],
  ['note.textContent="This season has ended";', 'note.textContent="Het seizoen is voorbij";'],
  ['note.textContent=lf===0?"Last day today":lf===1?"1 day left":lf+" days left";', 'note.textContent=lf===0?"Vandaag laatste dag":lf===1?"Nog 1 dag":"Nog "+lf+" dagen";'],
  ['mid.textContent="Today";}', 'mid.textContent="Vandaag";}'],
  ['k.textContent=d===today&&todayOn?"Today":(!todayOn&&d===nextDay)?"Next":k.getAttribute("data-wd");', 'k.textContent=d===today&&todayOn?"Vandaag":(!todayOn&&d===nextDay)?"Volgende":k.getAttribute("data-wd");'],
  ['when=dn===1?"tomorrow":"in "+dn+" days";', 'when=dn===1?"morgen":"over "+dn+" dagen";'],
  ['tag.textContent=d===today&&!past?(st!==null&&en!==null&&nm>=st?"On now":"Today"):isLast?(isNext&&dn<=7?"Last date, "+when:"Last date"):isNext&&dn<=7?(dn===1?"Tomorrow":"In "+dn+" days"):"";', 'tag.textContent=d===today&&!past?(st!==null&&en!==null&&nm>=st?"Nu bezig":"Vandaag"):isLast?(isNext&&dn<=7?"Laatste datum, "+when:"Laatste datum"):isNext&&dn<=7?(dn===1?"Morgen":"Over "+dn+" dagen"):"";'],
  ['note.textContent=ord(days.indexOf(today)+1)+" of "+n+" is today";', 'note.textContent=ord(days.indexOf(today)+1)+" van "+n+" data is vandaag";'],
  ['note.textContent=(dn2===1?"Next is tomorrow":"Next in "+dn2+" days")+(left<n?" · "+left+" of "+n+" left":"");', 'note.textContent=(dn2===1?"Volgende morgen":"Volgende over "+dn2+" dagen")+(left<n?" · nog "+left+" van "+n:"");'],
  ['note.textContent="All dates have passed";', 'note.textContent="Alle data zijn voorbij";'],
];

const NL_AGENDA = [
  ['function agT(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "All day";var h=+m[1];return (h%12||12)+(m[2]==="00"?"":":"+m[2])+"\u00a0"+(h<12?"am":"pm");}', 'function agT(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "Tijd volgt";return (+m[1])+"."+m[2]+"\\u00a0uur";}'],
  ['function agLong(s){var d=dt(s);return WDL[d.getDay()]+", "+MOL[d.getMonth()]+" "+d.getDate();}', 'function agLong(s){var d=dt(s);return WDL[d.getDay()]+" "+d.getDate()+" "+MOL[d.getMonth()];}'],
  ['<path d="M15.5 10.5l5-3v9l-5-3z"/></svg>Watch live</a>\';', '<path d="M15.5 10.5l5-3v9l-5-3z"/></svg>Live kijken</a>\';AGW="";'],
  ['\'<span class="rtt-ag__ld" aria-hidden="true"></span>Live now\':\'<span class="rtt-md-dot" aria-hidden="true"></span>Now\')', '\'<span class="rtt-ag__ld" aria-hidden="true"></span>Live\':\'<span class="rtt-md-dot" aria-hidden="true"></span>Nu\')'],
  ['<span class="rtt-ag__ok"><span aria-hidden="true">\\u2713 </span>Confirmed</span>\'+(x.c.free?\'<span class="rtt-ag__f">Free</span>\':"")', '<span class="rtt-ag__ok"><span aria-hidden="true">\\u2713 </span>Bevestigd</span>\'+(x.c.free?\'<span class="rtt-ag__f">Gratis</span>\':"")'],
  ['function agMore(n,word,anc){var a=document.querySelector("[data-md-agenda]"),wk=a&&a.getAttribute("data-wk");return wk?\'<a class="rtt-ag__mlink" href="\'+wk+"#"+anc+\'" data-ag>and \'+n+" more "+word+\'<span aria-hidden="true"> \\u2192</span></a>\':\'<p class="rtt-ag__more">and \'+n+" more "+word+"</p>";}', 'function agMore(n,word,anc){var a=document.querySelector("[data-md-agenda]"),wk=a&&a.getAttribute("data-wk"),t="en nog "+n+(word==="open"?(n>1?" uitjes":" uitje"):" die dag");return wk?\'<a class="rtt-ag__mlink" href="\'+wk+"#"+anc+\'" data-ag>\'+t+\'<span aria-hidden="true"> \\u2192</span></a>\':\'<p class="rtt-ag__more">\'+t+"</p>";}'],
  ['function agHours(x){var mk=/\\b(market|lights)\\b/.test(x.c&&x.c.ty||"");return x.rst&&x.ren?agT(x.rst)+"\\u2013"+agT(x.ren):x.rst&&!mk?"From "+agT(x.rst):x.rend?"Through "+sh(x.rend):"Open";}', 'function agHours(x){var mk=/\\b(market|lights)\\b/.test(x.c&&x.c.ty||"");return x.rst&&x.ren?(+x.rst.slice(0,2))+"."+x.rst.slice(3,5)+"\\u2013"+agT(x.ren):x.rst&&!mk?"Vanaf "+agT(x.rst):x.rend?"Tot "+sh(x.rend):"Open";}'],
  ['function agCount(ids,free,when){var n=ids;return \'<p class="rtt-ag__n">\'+(n===1?"1 event":n+" events")+" "+when+(free?", "+free+" free":"")+"</p>";}', 'function agCount(ids,free,when){var n=ids;return \'<p class="rtt-ag__n">\'+(n===1?"1 uitje":n+" uitjes")+" "+when+(free?", "+free+" gratis":"")+"</p>";}'],
  ['first=tom?"Tomorrow":"Today",wd=', 'first=tom?"Morgen":"Vandaag",wd='],
  ['var whenR=label==="Tomorrow"?"tomorrow":label==="Also this weekend"?"on Sunday":"this weekend",headR=label==="Tomorrow"?"tomorrow":label==="Next weekend"?"next weekend":"this weekend";', 'var whenR=label==="Tomorrow"?"morgen":label==="Also this weekend"?"op zondag":label==="Next weekend"?"volgend weekend":"dit weekend",headR=label==="Tomorrow"?"morgen":label==="Next weekend"?"volgend weekend":"dit weekend",LAB={"Tomorrow":"Morgen","Also this weekend":"Ook dit weekend","Next weekend":"Volgend weekend","This weekend":"Dit weekend"};'],
  ['if(al)al.textContent="See everything on "+first.toLowerCase()+" and "+headR;', 'if(al)al.textContent="Alles voor "+first.toLowerCase()+" en "+headR;'],
  ['\'<p class="rtt-ag__n">\'+(n0===1?"1 event":n0+" events")+" "+(tom?"tomorrow":fin?"still to come today":"today")+(fr0?", "+fr0+" free":"")+"</p>"', '\'<p class="rtt-ag__n">\'+(n0===1?"1 uitje":n0+" uitjes")+" "+(tom?"morgen":fin?"vandaag nog":"vandaag")+(fr0?", "+fr0+" gratis":"")+"</p>"'],
  ['agRuns(D0.runs,D0.timed.length?"Also open "+first.toLowerCase():"",', 'agRuns(D0.runs,D0.timed.length?"Ook "+first.toLowerCase()+" open":"",'],
  ['\'<p class="rtt-ag__n">Nothing on our list \'+first.toLowerCase()+".</p>")', '\'<p class="rtt-ag__n">\'+first+" staat er niets op onze lijst.</p>")'],
  ['(fin?\'<p class="rtt-ag__more">\'+(fin===1?"1 event":fin+" events")+" earlier today "+(fin===1?"has":"have")+" finished</p>":"");', '(fin?\'<p class="rtt-ag__more">\'+(fin===1?"1 uitje van vandaag is al voorbij":fin+" uitjes van vandaag zijn al voorbij")+"</p>":"");'],
  ['cols[1].innerHTML=\'<h3 class="rtt-ag__d">\'+label+" <span>"+days.map(agLong).join(" and ")+"</span></h3>"', 'cols[1].innerHTML=\'<h3 class="rtt-ag__d">\'+(LAB[label]||label)+" <span>"+(days.length===2&&dt(days[0]).getMonth()===dt(days[1]).getMonth()?WDL[dt(days[0]).getDay()]+" "+dt(days[0]).getDate()+" en "+agLong(days[1]):days.map(agLong).join(" en "))+"</span></h3>"'],
  ['\'<p class="rtt-ag__n">\'+(wn===1?"1 event":wn+" events")+" "+whenR+(wfr?", "+wfr+" free":"")+"</p>"', '\'<p class="rtt-ag__n">\'+(wn===1?"1 uitje":wn+" uitjes")+" "+whenR+(wfr?", "+wfr+" gratis":"")+"</p>"'],
  ['agRuns(both,W.length>1?"Open all weekend:":"Also open:",6,false,"open"):\'<p class="rtt-ag__n">Nothing on our list yet.</p>\');', 'agRuns(both,W.length>1?"Het hele weekend open:":"Ook open:",6,false,"open"):\'<p class="rtt-ag__n">Nog niets op onze lijst.</p>\');'],
  ['var txt=mdSumText({tom:tom,city:city,', 'var txt=mdSumTextNl({tom:tom,city:city,'],
  ['label:label,days:days.map(agLong).join(" and "),wn:wn,wfr:wfr});', 'label:label,days:days.map(agLong).join(" en "),wn:wn,wfr:wfr});'],
  ['sp.innerHTML=\'<time datetime="\'+today+"T"+p2(hh)+":"+p2(mm)+off+\'">Updated \'+(hh%12||12)+":"+p2(mm)+" "+(hh<12?"am":"pm")+", "+agLong(today)+", "+esc(city)+" time.</time> "+esc(txt);}', 'sp.innerHTML=\'<time datetime="\'+today+"T"+p2(hh)+":"+p2(mm)+off+\'">Bijgewerkt op \'+agLong(today)+" om "+hh+"."+p2(mm)+"\\u00a0uur (lokale tijd).</time> "+esc(txt);}'],
];

const NL_RAIL = [
  ["var defs=[['#rtt-big','Top picks','The season’s big ones, picked by Rally. Tap any name for photos, prices and directions.'],", "var defs=[['#rtt-big','Onze toppers','De grote uitjes van het seizoen, gekozen door Rally. Tik op een naam voor foto’s, prijzen en de route.'],"],
  ["['section.rtt-ag',\"What's on today\",'What you can do today and this weekend, with times. The full list is one tap away.'],", "['section.rtt-ag','Vandaag te doen','Wat je vandaag en dit weekend kunt doen, met tijden. De volledige lijst is één tik verder.'],"],
  ["['#find','Filters','Use the filters: tap Santa, Free or This weekend, or pick a town, and the list shows only what fits you. The Filters button on this bar brings you back here anytime.'],", "['#find','Filters','Gebruik de filters: tik op Sinterklaas, Gratis of Dit weekend, of kies een plaats, en de lijst toont alleen wat bij je past. De knop Filters in deze balk brengt je hier altijd terug.'],"],
  ["['.rtt-fp__h--free','Free events','Every event in this part is free. Tap “Add to calendar” on a card to save the date.'],", "['.rtt-fp__h--free','Gratis uitjes','Alles in dit deel is gratis. Tik op ‘Aan agenda toevoegen’ op een kaart om de datum te bewaren.'],"],
  ["['.rtt-fp__h--paid','Ticketed events','Prices are on each card. The big red button on a card opens that event’s own page, with photos, times and directions.'],", "['.rtt-fp__h--paid','Uitjes met entree','De prijzen staan op elke kaart. De grote rode knop opent de pagina van het uitje, met foto’s, tijden en de route.'],"],
  ["['#planner','The season calendar','Every event as a bar across the season, so you can plan around your own dates.'],", "['#planner','De seizoenskalender','Elk uitje als een balk over het hele seizoen, zodat je rond je eigen data kunt plannen.'],"],
  ["['#weekly-emails','Weekly emails','One email a week with the best new events we find. Free, and you can unsubscribe anytime.'],", "['#weekly-emails','De wekelijkse e-mail','Eén e-mail per week met de beste nieuwe uitjes. Gratis, en je kunt je altijd afmelden.'],"],
  ["['#faq','Your questions','Quick answers to what people ask most: free events, Santa, dates and tickets.']];", "['#faq','Jouw vragen','Korte antwoorden op wat het vaakst gevraagd wordt: gratis uitjes, Sinterklaas en de kerstman, data en kaartjes.']];"],
  ["sh.setAttribute('aria-label','Your Christmas plan')", "sh.setAttribute('aria-label','Jouw kerstplan')"],
  ["rail.setAttribute('aria-label','Sections of this guide');", "rail.setAttribute('aria-label','Delen van deze gids');"],
  ['<span class="rhj__k">Next stop</span>', '<span class="rhj__k">Volgende stop</span>'],
  ['<span class="rhj__go" aria-hidden="true">Go</span>', '<span class="rhj__go" aria-hidden="true">Ga</span>'],
  ['<path d="M4 6h16M7 12h10M10 18h4"/></svg><span>Filters</span>', '<path d="M4 6h16M7 12h10M10 18h4"/></svg><span>Filters</span>'],
  ['type="button">Got it</button><button class="rhj__off" type="button">Hide tips</button>', 'type="button">Begrepen</button><button class="rhj__off" type="button">Tips verbergen</button>'],
  ["if(i<0){tK.textContent='How this guide works';tP.style.width='0%';tH.textContent='Your guide to this page';tT.textContent=innerWidth>860?'Each dot is a part of this guide. Click Go for the next part, or any dot to jump straight there. We’ll share a tip as you reach each one.':'The line shows how far you are through the guide. Tap Go to jump to the next part. We’ll share a tip as you reach each one.'}", "if(i<0){tK.textContent='Zo werkt deze gids';tP.style.width='0%';tH.textContent='Je wegwijzer door deze pagina';tT.textContent=innerWidth>860?'Elk bolletje is een deel van deze gids. Klik op Ga voor het volgende deel, of op een bolletje om er meteen heen te gaan. Bij elke stop krijg je een tip.':'De lijn laat zien hoe ver je in de gids bent. Tik op Ga voor het volgende deel. Bij elke stop krijg je een tip.'}"],
  ["else{tK.textContent='Tip '+(i+1)+' of '+stops.length;", "else{tK.textContent='Tip '+(i+1)+' van '+stops.length;"],
  ["cEl.textContent=(h+1)+' of '+stops.length;", "cEl.textContent=(h+1)+' van '+stops.length;"],
  ["if(n<0){kEl.textContent='Last stop';nEl.textContent=stops[stops.length-1].name;goEl.textContent='';btn.setAttribute('aria-label','You are at the last stop, '+stops[stops.length-1].name)}else{kEl.textContent='Next stop';nEl.textContent=stops[n].name;goEl.textContent='Go';btn.setAttribute('aria-label','Go to the next stop, '+stops[n].name)}", "if(n<0){kEl.textContent='Laatste stop';nEl.textContent=stops[stops.length-1].name;goEl.textContent='';btn.setAttribute('aria-label','Je bent bij de laatste stop, '+stops[stops.length-1].name)}else{kEl.textContent='Volgende stop';nEl.textContent=stops[n].name;goEl.textContent='Ga';btn.setAttribute('aria-label','Ga naar de volgende stop, '+stops[n].name)}"],
];

const NL_WK = [
  ["sh.setAttribute('aria-label','Your Christmas plan')", "sh.setAttribute('aria-label','Jouw kerstplan')"],
  ['(on?"Live now":t.getAttribute("data-t"))', '(on?"Live":t.getAttribute("data-t"))'],
  ['b.innerHTML=(on?CHECK+"<span>On my plan</span>":PLUS+"<span>Add to my plan</span>")', 'b.innerHTML=(on?CHECK+"<span>In mijn plan</span>":PLUS+"<span>Aan mijn plan toevoegen</span>")'],
  ['toast("Your browser would not save the plan.");', 'toast("Je browser kon het plan niet bewaren.");'],
  ['toast(on?"Removed from your plan":"Added to your Christmas plan",!on);', 'toast(on?"Uit je plan gehaald":"Toegevoegd aan je kerstplan",!on);'],
  ['\'<button type="button">See my plan</button>\'', '\'<button type="button">Mijn plan bekijken</button>\''],
  ['<script id="rtt-wk-js">', '<script id="rtt-wk-js" data-lang="nl">'],
];

export function nlMdJs(js, sumNl) {
  let out = swapAll(js, [...NL_DATES, ...NL_CARDS, ...NL_AGENDA], "MD_JS_NL");
  out = swapAll(out, [['<script id="rtt-md-js">', '<script id="rtt-md-js" data-lang="nl">']], "MD_JS_NL id");
  return out.replace("function cityNow(){", () => sumNl + "\nfunction cityNow(){");
}
export function nlRail(rail) { return swapAll(rail, NL_RAIL, "MD_RAIL_NL"); }
export function nlWkJs(js) { return swapAll(js, NL_WK, "MD_WK_JS_NL"); }
