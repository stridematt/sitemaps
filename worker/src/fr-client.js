/* ---- Dec 1 2026: the French copies of the city page scripts (multi-date cards, "Au programme", the journey rail,
   the today page). Each copy is the English script with its words, dates and times swapped for French ones; the logic
   is the same. Every swap must match exactly once, so a change to the English script that breaks one fails loudly
   (at module load, and in test/today.test.mjs) instead of shipping a page that is half English. ---- */
export function swapAll(src, pairs, name) {
  let out = src;
  for (const [a, b] of pairs) {
    const k = out.split(a).length - 1;
    if (k !== 1) throw new Error(`${name}: "${String(a).slice(0, 60)}" found ${k} times`);
    out = out.replace(a, () => b);
  }
  return out;
}

/* the page's own dates and times */
const FR_DATES = [
  ['var MO=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],MOL=["January","February","March","April","May","June","July","August","September","October","November","December"],WD=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],WDL=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];',
    'var MO=["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."],MOL=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"],WD=["dim.","lun.","mar.","mer.","jeu.","ven.","sam."],WDL=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"];function d1(n){return n===1?"1er":String(n);}'],
  ['function t12(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "";var h=+m[1];return (h%12||12)+(m[2]==="00"?"":":"+m[2])+"\\u00a0"+(h<12?"am":"pm");}',
    'function t12(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "";return (+m[1])+"\\u00a0h"+(m[2]==="00"?"":"\\u00a0"+m[2]);}'],
  ['function sh(s){var d=dt(s);return MO[d.getMonth()]+" "+d.getDate();}', 'function sh(s){var d=dt(s);return d1(d.getDate())+" "+MO[d.getMonth()];}'],
  ['function day(s){var d=dt(s);return WD[d.getDay()]+", "+MO[d.getMonth()]+" "+d.getDate();}', 'function day(s){var d=dt(s);return WD[d.getDay()]+" "+d1(d.getDate())+" "+MO[d.getMonth()];}'],
  ['function ord(n){return n+(n%10===1&&n%100!==11?"st":n%10===2&&n%100!==12?"nd":n%10===3&&n%100!==13?"rd":"th");}', 'function ord(n){return n===1?"1re":n+"e";}'],
  ['function hours(e){return e.st?t12(e.st)+(e.en?" to "+t12(e.en):""):"";}', 'function hours(e){return e.st?(e.en?"de ":"")+t12(e.st)+(e.en?" à "+t12(e.en):""):"";}'],
];

/* the live line on each card, the date tile, the season bar and the date list */
const FR_CARDS = [
  ['if(st===null)txt=last?"Last date: today":running?"Open today":"Today";', 'if(st===null)txt=last?"Dernière date : aujourd’hui":running?"Ouvert aujourd’hui":"Aujourd’hui";'],
  ['else if(live)txt="Happening now"+(last?" · last date":"")+(en!==null?" · until "+t12(tod.en):" · started at "+t12(tod.st));', 'else if(live)txt="En ce moment"+(last?" · dernière date":"")+(en!==null?" · jusqu’à "+t12(tod.en):" · depuis "+t12(tod.st));'],
  ['else txt=last?"Last date: "+(eve?"tonight":"today")+" at "+t12(tod.st):(eve?"Tonight at ":"Today at ")+t12(tod.st);', 'else txt=last?"Dernière date : "+(eve?"ce soir":"aujourd’hui")+" à "+t12(tod.st):(eve?"Ce soir à ":"Aujourd’hui à ")+t12(tod.st);'],
  ['if(running&&!live&&st!==null)txt+=(range.to===today?" · last day":" · open through "+sh(range.to));', 'if(running&&!live&&st!==null)txt+=(range.to===today?" · dernier jour":" · jusqu’au "+sh(range.to));'],
  ['s=left===0?{k:"urgent",t:"Last day today",today:today,live:true}:left===1?{k:"urgent",t:"Open today · ends tomorrow",today:today,live:true}:left<=6?{k:"urgent",t:"Open today · ends "+WDL[dt(range.to).getDay()],today:today,live:true}:{k:"now",t:"Open today · through "+sh(range.to),today:today,live:true};}',
    's=left===0?{k:"urgent",t:"Dernier jour aujourd’hui",today:today,live:true}:left===1?{k:"urgent",t:"Ouvert aujourd’hui · fin demain",today:today,live:true}:left<=6?{k:"urgent",t:"Ouvert aujourd’hui · fin "+WDL[dt(range.to).getDay()],today:today,live:true}:{k:"now",t:"Ouvert aujourd’hui · jusqu’au "+sh(range.to),today:today,live:true};}'],
  ['s={k:"now",t:"Open today · since "+sh(occ[0].d),today:today,live:true};', 's={k:"now",t:"Ouvert aujourd’hui · depuis le "+sh(occ[0].d),today:today,live:true};'],
  ['if(dl<=7)s={k:"soon",t:dl===1?"Opens tomorrow":"Opens "+WDL[dt(start).getDay()]+", "+sh(start)};', 'if(dl<=7)s={k:"soon",t:dl===1?"Ouvre demain":"Ouvre "+WDL[dt(start).getDay()]+" "+sh(start)};'],
  ['at=nx.st?" at "+t12(nx.st):"",isLast=multi&&nx===lastOcc,pre=isLast?"Last date: ":multi?"Next: ":"";', 'at=nx.st?" à "+t12(nx.st):"",isLast=multi&&nx===lastOcc,pre=isLast?"Dernière date : ":multi?"Prochaine : ":"";'],
  ['t:pre+"Tomorrow"+at};', 't:pre+(pre?"demain":"Demain")+at};'],
  ['t:pre+"This "+WDL[wk]+at};', 't:pre+(pre?"ce ":"Ce ")+WDL[wk]+at};'],
  ['t:pre+WDL[wk]+", "+sh(nx.d)+at};', 't:pre+WDL[wk]+" "+sh(nx.d)+at};'],
  ['return day(x.d)+(x.d===today?" (today)":"")+(x.st?" · "+hours(x):"")+(x.sp?" · special date":"");', 'return day(x.d)+(x.d===today?" (aujourd’hui)":"")+(x.st?" · "+hours(x):"")+(x.sp?" · date particulière":"");'],
  ['(D.m?"Map: "+D.m+"\\n":"")', '(D.m?"Plan : "+D.m+"\\n":"")'],
  ['var btn=b0?b0.innerHTML:"<span>Add to calendar</span>",pick=l0&&l0.firstChild&&l0.firstChild.nodeType===3?l0.firstChild.nodeValue:"Pick a date";', 'var btn=b0?b0.innerHTML:"<span>Ajouter à l’agenda</span>",pick=l0&&l0.firstChild&&l0.firstChild.nodeType===3?l0.firstChild.nodeValue:"Choisir une date";'],
  ['tile.innerHTML=\'<span class="rtt-xt__m">Today</span>', 'tile.innerHTML=\'<span class="rtt-xt__m">Auj.</span>'],
  ['lv.querySelector(".rtt-mdl__t").textContent=mode==="live"?"Watch live now":mode==="recap"?"Watch the recap":"Watch what to expect";', 'lv.querySelector(".rtt-mdl__t").textContent=mode==="live"?"Voir en direct":mode==="recap"?"Revoir l’événement":"Aperçu en direct";'],
  ['lv.querySelector(".rtt-mdl__s").textContent=mode==="live"?"Christmas is happening live around the world":"On Rally\\u2019s Christmas Live globe";', 'lv.querySelector(".rtt-mdl__s").textContent=mode==="live"?"Noël se vit en direct dans le monde entier":"Sur le globe Noël en direct de Rally";'],
  ['note.textContent=df===1?"Opens tomorrow":"Opens in "+df+" days";', 'note.textContent=df===1?"Ouvre demain":"Ouvre dans "+df+" jours";'],
  ['note.textContent="This season has ended";', 'note.textContent="La saison est terminée";'],
  ['note.textContent=lf===0?"Last day today":lf===1?"1 day left":lf+" days left";', 'note.textContent=lf===0?"Dernier jour aujourd’hui":lf===1?"Encore 1 jour":"Encore "+lf+" jours";'],
  ['mid.textContent="Today";}', 'mid.textContent="Aujourd’hui";}'],
  ['k.textContent=d===today&&todayOn?"Today":(!todayOn&&d===nextDay)?"Next":k.getAttribute("data-wd");', 'k.textContent=d===today&&todayOn?"Auj.":(!todayOn&&d===nextDay)?"Proch.":k.getAttribute("data-wd");'],
  ['when=dn===1?"tomorrow":"in "+dn+" days";', 'when=dn===1?"demain":"dans "+dn+" jours";'],
  ['tag.textContent=d===today&&!past?(st!==null&&en!==null&&nm>=st?"On now":"Today"):isLast?(isNext&&dn<=7?"Last date, "+when:"Last date"):isNext&&dn<=7?(dn===1?"Tomorrow":"In "+dn+" days"):"";',
    'tag.textContent=d===today&&!past?(st!==null&&en!==null&&nm>=st?"En cours":"Aujourd’hui"):isLast?(isNext&&dn<=7?"Dernière date, "+when:"Dernière date"):isNext&&dn<=7?(dn===1?"Demain":"Dans "+dn+" jours"):"";'],
  ['note.textContent=ord(days.indexOf(today)+1)+" of "+n+" is today";', 'note.textContent=ord(days.indexOf(today)+1)+" date sur "+n+" aujourd’hui";'],
  ['note.textContent=(dn2===1?"Next is tomorrow":"Next in "+dn2+" days")+(left<n?" · "+left+" of "+n+" left":"");', 'note.textContent=(dn2===1?"Prochaine demain":"Prochaine dans "+dn2+" jours")+(left<n?" · encore "+left+" sur "+n:"");'],
  ['note.textContent="All dates have passed";', 'note.textContent="Toutes les dates sont passées";'],
];

/* "Au programme": the two columns, written again in the visitor's own date and time */
const FR_AGENDA = [
  ['function agT(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "All day";var h=+m[1];return (h%12||12)+(m[2]==="00"?"":":"+m[2])+"\u00a0"+(h<12?"am":"pm");}',
    'function agT(t){var m=/^(\\d{1,2}):(\\d{2})/.exec(t||"");if(!m)return "Horaire à confirmer";return (+m[1])+"\\u00a0h"+(m[2]==="00"?"":"\\u00a0"+m[2]);}'],
  ['function agLong(s){var d=dt(s);return WDL[d.getDay()]+", "+MOL[d.getMonth()]+" "+d.getDate();}', 'function agLong(s){var d=dt(s);return WDL[d.getDay()]+" "+d1(d.getDate())+" "+MOL[d.getMonth()];}'],
  ['<path d="M15.5 10.5l5-3v9l-5-3z"/></svg>Watch live</a>\';', '<path d="M15.5 10.5l5-3v9l-5-3z"/></svg>Voir en direct</a>\';AGW="";'],
  ['\'<span class="rtt-ag__ld" aria-hidden="true"></span>Live now\':\'<span class="rtt-md-dot" aria-hidden="true"></span>Now\')', '\'<span class="rtt-ag__ld" aria-hidden="true"></span>En direct\':\'<span class="rtt-md-dot" aria-hidden="true"></span>En cours\')'],
  ['<span class="rtt-ag__ok"><span aria-hidden="true">\\u2713 </span>Confirmed</span>\'+(x.c.free?\'<span class="rtt-ag__f">Free</span>\':"")', '<span class="rtt-ag__ok"><span aria-hidden="true">\\u2713 </span>Confirmé</span>\'+(x.c.free?\'<span class="rtt-ag__f">Gratuit</span>\':"")'],
  ['function agMore(n,word,anc){var a=document.querySelector("[data-md-agenda]"),wk=a&&a.getAttribute("data-wk");return wk?\'<a class="rtt-ag__mlink" href="\'+wk+"#"+anc+\'" data-ag>and \'+n+" more "+word+\'<span aria-hidden="true"> \\u2192</span></a>\':\'<p class="rtt-ag__more">and \'+n+" more "+word+"</p>";}',
    'function agMore(n,word,anc){var a=document.querySelector("[data-md-agenda]"),wk=a&&a.getAttribute("data-wk"),s=n>1?"s":"",t="et "+n+" autre"+s+(word==="open"?" sortie"+s:" ce jour-là");return wk?\'<a class="rtt-ag__mlink" href="\'+wk+"#"+anc+\'" data-ag>\'+t+\'<span aria-hidden="true"> \\u2192</span></a>\':\'<p class="rtt-ag__more">\'+t+"</p>";}'],
  ['function agHours(x){var mk=/\\b(market|lights)\\b/.test(x.c&&x.c.ty||"");return x.rst&&x.ren?agT(x.rst)+"\\u2013"+agT(x.ren):x.rst&&!mk?"From "+agT(x.rst):x.rend?"Through "+sh(x.rend):"Open";}', 'function agHours(x){var mk=/\\b(market|lights)\\b/.test(x.c&&x.c.ty||"");return x.rst&&x.ren?agT(x.rst)+"\\u2013"+agT(x.ren):x.rst&&!mk?"À "+agT(x.rst):x.rend?"Jusqu’au "+sh(x.rend):"Ouvert";}'],
  ['function agCount(ids,free,when){var n=ids;return \'<p class="rtt-ag__n">\'+(n===1?"1 event":n+" events")+" "+when+(free?", "+free+" free":"")+"</p>";}', 'function agCount(ids,free,when){var n=ids;return \'<p class="rtt-ag__n">\'+(n===1?"1 sortie":n+" sorties")+" "+when+(free?", "+free+" gratuite"+(free>1?"s":""):"")+"</p>";}'],
  ['first=tom?"Tomorrow":"Today",wd=', 'first=tom?"Demain":"Aujourd’hui",wd='],
  ['var whenR=label==="Tomorrow"?"tomorrow":label==="Also this weekend"?"on Sunday":"this weekend",headR=label==="Tomorrow"?"tomorrow":label==="Next weekend"?"next weekend":"this weekend";',
    'var whenR=label==="Tomorrow"?"demain":label==="Also this weekend"?"dimanche":label==="Next weekend"?"le week-end prochain":"ce week-end",headR=label==="Tomorrow"?"demain":label==="Next weekend"?"le week-end prochain":"ce week-end",LAB={"Tomorrow":"Demain","Also this weekend":"Aussi ce week-end","Next weekend":"Le week-end prochain","This weekend":"Ce week-end"};'],
  ['if(al)al.textContent="See everything on "+first.toLowerCase()+" and "+headR;', 'if(al)al.textContent="Tout voir pour "+first.toLowerCase()+" et "+headR;'],
  ['\'<p class="rtt-ag__n">\'+(n0===1?"1 event":n0+" events")+" "+(tom?"tomorrow":fin?"still to come today":"today")+(fr0?", "+fr0+" free":"")+"</p>"', '\'<p class="rtt-ag__n">\'+(n0===1?"1 sortie":n0+" sorties")+" "+(tom?"demain":fin?"encore à venir aujourd’hui":"aujourd’hui")+(fr0?", "+fr0+" gratuite"+(fr0>1?"s":""):"")+"</p>"'],
  ['agRuns(D0.runs,D0.timed.length?"Also open "+first.toLowerCase():"",', 'agRuns(D0.runs,D0.timed.length?"À voir aussi "+first.toLowerCase():"",'],
  ['\'<p class="rtt-ag__n">Nothing on our list \'+first.toLowerCase()+".</p>")', '\'<p class="rtt-ag__n">Rien sur notre liste \'+first.toLowerCase()+".</p>")'],
  ['(fin?\'<p class="rtt-ag__more">\'+(fin===1?"1 event":fin+" events")+" earlier today "+(fin===1?"has":"have")+" finished</p>":"");', '(fin?\'<p class="rtt-ag__more">\'+(fin===1?"1 sortie plus tôt aujourd’hui est terminée":fin+" sorties plus tôt aujourd’hui sont terminées")+"</p>":"");'],
  ['cols[1].innerHTML=\'<h3 class="rtt-ag__d">\'+label+" <span>"+days.map(agLong).join(" and ")+"</span></h3>"', 'cols[1].innerHTML=\'<h3 class="rtt-ag__d">\'+(LAB[label]||label)+" <span>"+(days.length===2&&dt(days[0]).getMonth()===dt(days[1]).getMonth()?WDL[dt(days[0]).getDay()]+" "+d1(dt(days[0]).getDate())+" et "+agLong(days[1]):days.map(agLong).join(" et "))+"</span></h3>"'],
  ['\'<p class="rtt-ag__n">\'+(wn===1?"1 event":wn+" events")+" "+whenR+(wfr?", "+wfr+" free":"")+"</p>"', '\'<p class="rtt-ag__n">\'+(wn===1?"1 sortie":wn+" sorties")+" "+whenR+(wfr?", "+wfr+" gratuite"+(wfr>1?"s":""):"")+"</p>"'],
  ['agRuns(both,W.length>1?"Open all weekend:":"Also open:",6,false,"open"):\'<p class="rtt-ag__n">Nothing on our list yet.</p>\');', 'agRuns(both,W.length>1?"Tout le week-end\u00a0:":"À voir aussi\u00a0:",6,false,"open"):\'<p class="rtt-ag__n">Rien sur notre liste pour l’instant.</p>\');'],
  ['var txt=mdSumText({tom:tom,city:city,', 'var txt=mdSumTextFr({tom:tom,city:city,at:el.getAttribute("data-at")||"",'],
  ['label:label,days:days.map(agLong).join(" and "),wn:wn,wfr:wfr});', 'label:label,days:days.map(agLong).join(" et "),wn:wn,wfr:wfr});'],
  ['sp.innerHTML=\'<time datetime="\'+today+"T"+p2(hh)+":"+p2(mm)+off+\'">Updated \'+(hh%12||12)+":"+p2(mm)+" "+(hh<12?"am":"pm")+", "+agLong(today)+", "+esc(city)+" time.</time> "+esc(txt);}',
    'sp.innerHTML=\'<time datetime="\'+today+"T"+p2(hh)+":"+p2(mm)+off+\'">Mis à jour le \'+agLong(today)+" à "+hh+"\\u00a0h\\u00a0"+p2(mm)+" (heure "+esc(el.getAttribute("data-de")||"de "+city)+").</time> "+esc(txt);}'],
];

export function frMdJs(js, sumFr) {
  let out = swapAll(js, [...FR_DATES, ...FR_CARDS, ...FR_AGENDA], "MD_JS_FR");
  out = swapAll(out, [['<script id="rtt-md-js">', '<script id="rtt-md-js" data-lang="fr">']], "MD_JS_FR id");
  // the French summary sentence runs in the page too
  return out.replace("function cityNow(){", () => sumFr + "\nfunction cityNow(){");
}

/* the journey rail (MD_RAIL, a plain template: its ’ are real characters) */
const FR_RAIL = [
  ["var defs=[['#rtt-big','Top picks','The season’s big ones, picked by Rally. Tap any name for photos, prices and directions.'],",
    "var defs=[['#rtt-big','Nos incontournables','Les grands rendez-vous de la saison, choisis par Rally. Appuyez sur un nom pour voir les photos, les tarifs et l’accès.'],"],
  ["['section.rtt-ag',\"What's on today\",'What you can do today and this weekend, with times. The full list is one tap away.'],",
    "['section.rtt-ag','Au programme aujourd’hui','Ce que vous pouvez faire aujourd’hui et ce week-end, avec les horaires. La liste complète est à un clic.'],"],
  ["['#find','Filters','Use the filters: tap Santa, Free or This weekend, or pick a town, and the list shows only what fits you. The Filters button on this bar brings you back here anytime.'],",
    "['#find','Filtres','Utilisez les filtres : père Noël, gratuit ou ce week-end, ou choisissez une ville, et la liste ne montre que ce qui vous convient. Le bouton Filtres de cette barre vous ramène ici à tout moment.'],"],
  ["['.rtt-fp__h--free','Free events','Every event in this part is free. Tap “Add to calendar” on a card to save the date.'],",
    "['.rtt-fp__h--free','Sorties gratuites','Tout est gratuit dans cette partie. Appuyez sur « Ajouter à l’agenda » sur une fiche pour garder la date.'],"],
  ["['.rtt-fp__h--paid','Ticketed events','Prices are on each card. The big red button on a card opens that event’s own page, with photos, times and directions.'],",
    "['.rtt-fp__h--paid','Sorties payantes','Les tarifs sont sur chaque fiche. Le grand bouton rouge ouvre la page de la sortie, avec les photos, les horaires et l’accès.'],"],
  ["['#planner','The season calendar','Every event as a bar across the season, so you can plan around your own dates.'],",
    "['#planner','Le calendrier de la saison','Chaque sortie sous forme de barre sur toute la saison, pour tout organiser selon vos dates.'],"],
  ["['#weekly-emails','Weekly emails','One email a week with the best new events we find. Free, and you can unsubscribe anytime.'],",
    "['#weekly-emails','E-mail de la semaine','Un e-mail par semaine avec les meilleures nouveautés. Gratuit, et désinscription en un clic.'],"],
  ["['#faq','Your questions','Quick answers to what people ask most: free events, Santa, dates and tickets.']];",
    "['#faq','Vos questions','Les réponses aux questions les plus fréquentes : sorties gratuites, père Noël, dates et billets.']];"],
  ["sh.setAttribute('aria-label','Your Christmas plan')", "sh.setAttribute('aria-label','Votre programme de Noël')"],
  ["rail.setAttribute('aria-label','Sections of this guide');", "rail.setAttribute('aria-label','Parties de ce guide');"],
  ['<span class="rhj__k">Next stop</span>', '<span class="rhj__k">Prochaine étape</span>'],
  ['<span class="rhj__go" aria-hidden="true">Go</span>', '<span class="rhj__go" aria-hidden="true">Aller</span>'],
  ['<path d="M4 6h16M7 12h10M10 18h4"/></svg><span>Filters</span>', '<path d="M4 6h16M7 12h10M10 18h4"/></svg><span>Filtres</span>'],
  ['type="button">Got it</button><button class="rhj__off" type="button">Hide tips</button>', 'type="button">Compris</button><button class="rhj__off" type="button">Masquer les conseils</button>'],
  ["if(i<0){tK.textContent='How this guide works';tP.style.width='0%';tH.textContent='Your guide to this page';tT.textContent=innerWidth>860?'Each dot is a part of this guide. Click Go for the next part, or any dot to jump straight there. We’ll share a tip as you reach each one.':'The line shows how far you are through the guide. Tap Go to jump to the next part. We’ll share a tip as you reach each one.'}",
    "if(i<0){tK.textContent='Comment fonctionne ce guide';tP.style.width='0%';tH.textContent='Votre guide de la page';tT.textContent=innerWidth>860?'Chaque point est une partie du guide. Cliquez sur Aller pour passer à la suivante, ou sur un point pour y aller directement. Un conseil s’affiche à chaque étape.':'La ligne montre où vous en êtes dans le guide. Appuyez sur Aller pour passer à la partie suivante. Un conseil s’affiche à chaque étape.'}"],
  ["else{tK.textContent='Tip '+(i+1)+' of '+stops.length;", "else{tK.textContent='Conseil '+(i+1)+' sur '+stops.length;"],
  ["cEl.textContent=(h+1)+' of '+stops.length;", "cEl.textContent=(h+1)+' sur '+stops.length;"],
  ["if(n<0){kEl.textContent='Last stop';nEl.textContent=stops[stops.length-1].name;goEl.textContent='';btn.setAttribute('aria-label','You are at the last stop, '+stops[stops.length-1].name)}else{kEl.textContent='Next stop';nEl.textContent=stops[n].name;goEl.textContent='Go';btn.setAttribute('aria-label','Go to the next stop, '+stops[n].name)}",
    "if(n<0){kEl.textContent='Dernière étape';nEl.textContent=stops[stops.length-1].name;goEl.textContent='';btn.setAttribute('aria-label','Vous êtes à la dernière étape, '+stops[stops.length-1].name)}else{kEl.textContent='Prochaine étape';nEl.textContent=stops[n].name;goEl.textContent='Aller';btn.setAttribute('aria-label','Aller à l’étape suivante, '+stops[n].name)}"],
];
export function frRail(rail) { return swapAll(rail, FR_RAIL, "MD_RAIL_FR"); }

/* the today page script (MD_WK_JS, String.raw) */
const FR_WK = [
  ["sh.setAttribute('aria-label','Your Christmas plan')", "sh.setAttribute('aria-label','Votre programme de Noël')"],
  ['(on?"Live now":t.getAttribute("data-t"))', '(on?"En direct":t.getAttribute("data-t"))'],
  ['b.innerHTML=(on?CHECK+"<span>On my plan</span>":PLUS+"<span>Add to my plan</span>")', 'b.innerHTML=(on?CHECK+"<span>Dans mon programme</span>":PLUS+"<span>Ajouter à mon programme</span>")'],
  ['toast("Your browser would not save the plan.");', 'toast("Votre navigateur n’a pas pu enregistrer le programme.");'],
  ['toast(on?"Removed from your plan":"Added to your Christmas plan",!on);', 'toast(on?"Retiré de votre programme":"Ajouté à votre programme de Noël",!on);'],
  ['\'<button type="button">See my plan</button>\'', '\'<button type="button">Voir mon programme</button>\''],
  ['<script id="rtt-wk-js">', '<script id="rtt-wk-js" data-lang="fr">'],
];
export function frWkJs(js) { return swapAll(js, FR_WK, "MD_WK_JS_FR"); }
