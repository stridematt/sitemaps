import json, re, html as H
SLUG='niles-canyon-railway-sunol-california'
W=f'/home/claude/museum-work/{SLUG}/'; AM=W+'am/'
U='https://www.rallytakesthetrain.com/museums/'+SLUG
XP='/christmas-train-rides/california/train-of-lights-niles-canyon'
SR='<span class="rtt-sr"> (opens in a new tab)</span>'
FHQ='asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
def fh(pk): return f'https://fareharbor.com/embeds/book/ncry/items/{pk}/?{FHQ}'
def fhb(pk,label,k,cls="amx-btn"): return f'<a class="{cls}" href="{fh(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
def ext(href,label,cls="amx-link"): return f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{SR}</a>'
al=lambda k,label,cls="amx-btn": f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
IMG='https://www.rallytakesthetrain.com/s/'
def ph(h,w,hh,alt,cap,credit="Niles Canyon Railway"):
    return f'<figure class="amx-ph"><img src="{IMG}{h}" width="{w}" height="{hh}" alt="{alt}" loading="lazy" decoding="async"><figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>'

OLD=open(W+'orig.html').read()
iFlip=OLD.find('<div class="rtt-mp-adult"><!-- /rtt-post: flip book')
iMain=OLD.find('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">')
assert 0<iFlip<iMain
head=OLD[:iFlip]
assert head.count('rtt-mp-top')>=1 and 'id="verified"' in head and 'id="coloringbooks"' in head and 'rtt-mu-pass' in head
# kids chapter: drop the book plug, keep the museum's own coloring book
a=head.find('<div class="kz-rally">'); assert a>0
b=head.find('<details class="kz-src">',a); frag=head[a:b]
new=frag.replace('<h2 data-say>I ride a train in my book, too!</h2>','<h2 data-say>Color the Niles Canyon trains at home</h2>')
new=re.sub(r'<p data-say>.*?</p>','<p data-say>On the Train of Lights in November and December, cars glowing with holiday lights roll through the canyon at night. Kelsey drew a coloring book just for the Niles Canyon Railway, so you can keep exploring at home.</p>',new,count=1,flags=re.S)
new=re.sub(r'<a class="kz-btn kz-btn--ghost" href="https://www\.amazon\.com[^"]*"[^>]*>Get the book</a>','',new)
assert 'amazon' not in new and new!=frag
head=head[:a]+new+head[b:]
for x,y in [
 ('<dd>Regular trains the 2nd and 3rd Saturday and Sunday of each month, March to October; check the online calendar for departure times</dd>','<dd>No daily hours. Regular trains run the 2nd and 3rd Saturday and Sunday of each month, March to October, at 10:30 am and 1:00 pm from Sunol (2026 schedule). The 2026 season has ended; 2027 rides start in March</dd>'),
 ('<dd>Fares vary by ride and event; buy online. Education Trains $8 for ages 3 and up</dd>','<dd>2026 fares: diesel trains $25 adults, $15 seniors 62+ and kids 3 to 12; steam trains $30 and $20; under 3 free. Train of Lights $40 or $70 first class. Education Trains $8 for ages 3 and up</dd>'),
 ('Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.','Hours and prices as the railway posts them, checked December 8, 2026. Confirm before you go.'),
]:
    assert head.count(x)==1,x; head=head.replace(x,y)
head=re.sub(r'Updated [A-Z][a-z]+ \d+, 2026 &middot; \d+ min read','Updated December 8, 2026 &middot; 15 min read',head,count=1)
kidcta=re.search(r'<div class="rtt-mp-kidcta">[\s\S]*?</div>',OLD[iMain:]).group(0)
g0=OLD.find('<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">'); g1=OLD.find('<aside class="rtt-mp-unique',g0); g2=OLD.find('</aside>',g1)+8
gallery=OLD[g0:g1]; onlyhere=OLD[g1:g2]
assert gallery.count('<figure')>=13 and 'Riding the first link' in onlyhere
gallery=gallery.replace('<h2 id="photos">Photos of the Niles Canyon Railway</h2>','<h2 id="photos">The canyon in pictures</h2>',1)

TOCL=[("xmas","Train of Lights: every 2026 seat is spoken for"),("story","Stonework from the 1860s, track from the 1980s"),("depot","Inside Sunol Depot"),("photos","The canyon in pictures"),("rides","Diesel Saturdays, steam Sundays"),("fares","What a seat costs in the canyon"),("year","A canyon year, March to December"),("kids","Which canyon ride for which child"),("before","Sunol or Niles: finding the right platform"),("people","Who keeps the canyon railroad running"),("nearby","Other Bay Area rail outings"),("faq","Questions from Bay Area families")]
toc='<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'+''.join(f'<li><a href="#{a}">{b}</a></li>' for a,b in TOCL)+'</ol></nav>'

# ---------- 1. Christmas ----------
tol=[("General seating","$40","3 and up","Coaches and open cars","An unreserved seat anywhere in the regular cars. Seats are first come, first served, and you can walk the whole train."),
("First Class Dome","$70","3 and up","Santa Fe 505","A reserved seat in the dome car: swivel chairs up in the glass dome for part of the ride, then the lounge, bar and dining area downstairs, with an attendant."),
("First Class Parlor","$70","3 and up","Southern Pacific 10040","A reserved seat in a former dining car that still has its original Cuban mahogany interior."),
("Private caboose","$850","Up to 24","Santa Fe caboose","The whole caboose for your group, a docent aboard, tables for your own refreshments and a climb into the cupola. No restroom and no way through to the rest of the train.")]
tbl='<div class="amx-tbl"><table><caption class="rtt-sr">Train of Lights tickets, 2026 season</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Price</th><th scope="col">Who</th><th scope="col">Car</th><th scope="col">What it includes</th></tr></thead><tbody>'+''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td><td>{d}</td><td>{e}</td></tr>' for a,b,c,d,e in tol)+'</tbody></table></div>'
left=["December 9","11","12","13","16","18","19","20","21","23","27","28","29","30"]
alts=[("/christmas-train-rides/california/holiday-train-los-gatos","Billy Jones Wildcat Railroad holiday train","Los Gatos, closest to Fremont, through December 27"),
("/christmas-train-rides/california/santa-cruz-holiday-lights-train","Roaring Camp Holiday Lights Train","Felton, in the Santa Cruz Mountains, through December 23"),
("/christmas-train-rides/california/wine-trains-santa-train-jolly-journeys-napa","Napa Valley Wine Train Santa trains","Napa, through December 23"),
("/christmas-train-rides/california/polar-express-train-ride-sacramento","The Polar Express at the California State Railroad Museum","Old Sacramento, through December 21")]
xmas=f'''<section class="rtt-mp-sec amx amx-trips" id="xmas" aria-labelledby="ncy-xmas-h"><h2 id="ncy-xmas-h">Train of Lights: every 2026 seat is spoken for</h2>
<p>For more than a decade, Bay Area families have made a December night in Niles Canyon part of the season. The railway strings its antique coaches and open cars with lights inside and out, pours refreshments, plays holiday music and runs about 13 miles of canyon track in the dark, a stretch you cannot see any other way after sunset. It is also the volunteer museum&rsquo;s largest fundraiser of the year, which is why tickets are not refundable.</p>
<p>The 2026 tickets went on sale October 3 and were gone the same day. When we read the railway&rsquo;s FareHarbor calendar on December 8, 2026, every remaining departure in every class, from both stations, showed sold out. There is no waitlist and no walk-up sale, so please do not drive out hoping for a spare seat.</p>
{ph("m7sgursjj6co8529peiu86lka5rgwq",1200,704,"The Train of Lights stopped beside a lit wooden depot at night, its colored lights doubled in a rain puddle on the platform","The Train of Lights and its reflection on a wet night.")}
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>1</b><span>Niles at dusk</span></div><div class="amx-trip__b"><h3>The 4:30 pm train from Niles Station, Fremont</h3><p class="amx-trip__k">2026: sold out on every date</p><p>This one leaves while there is still enough light to see the canyon walls and Alameda Creek, then rolls home after dark with the lights glowing. For a child who will be asleep by eight, it gives you both rides in one ticket.</p></div></li>
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>2</b><span>Sunol after dark</span></div><div class="amx-trip__b"><h3>The 7:30 pm train from Sunol Depot</h3><p class="amx-trip__k">2026: sold out on every date</p><p>Full night in both directions, so the decorations carry the whole trip. Pick it for older kids, and pack a small flashlight for the walk from the car.</p></div></li>
</ol>
<p class="amx-note">Remaining 2026 nights, all sold out as of December 8: {", ".join(left)}. No trains on December 24 or 25, and the railway notes that a departure can be dropped on some days for museum events or private charters. The ride is a round trip with only a brief pause at the far end, so nobody gets off until you are back where you started; the railway describes it both as about 1.5 hours and as a little over an hour.</p>
<h3 class="amx-h3">Dusk from Niles or full dark from Sunol</h3>
<p>Both trains use the same decorated cars, and the ticket choices are the same from either station. Everyone 3 and older needs a ticket; a baby or toddler under 3 rides free only on a lap. First class tickets are the only way to be sure a group sits together.</p>
{tbl}
<h3 class="amx-h3">How to get Train of Lights tickets in 2027</h3>
<ul class="amx-dos" role="list"><li><b>Watch for the on-sale date in early fall.</b> In 2026 it was a Saturday in early October, and one day was all it took.</li><li><b>Follow the railway.</b> It posts the date on its Train of Lights page, its Facebook page and its email list (the sign-up is at the bottom of every page on ncry.org).</li><li><b>Let us remind you.</b> Our alert below sends one email when the railway announces 2027 tickets.</li><li><b>Decide on a station first.</b> Every class sells separately for Niles and for Sunol, so know which one you want before the clock starts.</li></ul>
<div class="amx-trip__act">{al("tol-2027","Remind me about Train of Lights 2027","amx-btn amx-btn--go")}<a class="amx-btn" href="{XP}">Our Train of Lights page</a>{ext("https://www.ncry.org/ride/train-of-lights/","The railway&rsquo;s Train of Lights page","amx-btn")}</div>
<h3 class="amx-h3">Still want a train this December?</h3>
<p>These Christmas trains within a couple of hours of Niles Canyon were still running on December 8, 2026:</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b><a href="{u}">{n}</a></b><span>{w}</span></li>' for u,n,w in alts)}</ul>
<p>Or browse every option in <a href="/blog/christmas-train-ride-california">our guide to Christmas train rides in California</a>.</p>
</section>'''

# ---------- 2. History ----------
story=f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="ncy-story-h"><h2 id="ncy-story-h">Stonework from the 1860s, track from the 1980s</h2>
<p>Ride through Niles Canyon and you are on one of the oldest railroad alignments in California, the one that tied San Francisco Bay to the rest of the country. The first Western Pacific Railroad, formed in 1862, started building from San Jose toward Sacramento, and roughly 500 Chinese laborers carried twenty miles of its line into what was then called Alameda Ca&ntilde;on by 1866. Its first passenger excursion ran into the canyon on October 2 of that year. Then the money stopped: the contractors and the financiers fell out, and work stalled.</p>
<p>The Central Pacific bought the Western Pacific and other local lines and finished the job. On September 6, 1869, four months after the golden spike at Promontory Summit, the first train from Sacramento came down the canyon to a cheering crowd at the Alameda Terminal on the bay, at Alameda Point. The builders left timber truss bridges, culverts and cut-stone abutments and retaining walls, and because later owners rebuilt so little here, much of that 1860s stonework by Chinese crews is still standing beside the track.</p>
<h3 class="amx-h3">A town named for a judge</h3>
<p>The Central Pacific put a freight terminal at the west mouth of the canyon, and a town grew around it. It took the name of Addison C. Niles, a prominent judge and former railroad attorney. The Central Pacific became part of the Southern Pacific, which later poured its money into a northern main line through Benicia and Martinez, and the canyon became a secondary main. It lost traffic to shorter routes, then came back in the early 1900s, when Niles was a busy junction for Peninsula freight and Santa Clara Valley fruit and vegetables.</p>
<p>Steam pulled trains through the canyon for about eighty years before diesels took over in the 1950s. In 1984, after twelve decades, Southern Pacific ran its last train here, pulled up the rails and deeded the land to Alameda County.</p>
<h3 class="amx-h3">Volunteers put the rails back</h3>
<p>The Pacific Locomotive Association, a 501(c)(3) all-volunteer group, reached an agreement with the county and started relaying track in 1987, working for more than a year on the first piece between Sunol and Brightside. Its first passenger train left Sunol on May 21, 1988, almost 122 years after that first Western Pacific excursion. Rail joined Sunol to Niles again on April 9, 2006, and on October 13, 2010 the line and its structures went on the National Register as the Niles Canyon Transcontinental Railroad Historic District. The association collects and runs equipment from Pacific Coast railroading between 1910 and 1960, uses standard railroad practice for crews, signals, block operation and maintenance, and still hopes to carry passengers on to Pleasanton one day.</p>
<p>Longtime rail fans may remember Sunol as a past home of a second group too: the Golden Gate Railroad Museum, which began in 1975 as Project 2472 to restore a Southern Pacific Pacific-type steam locomotive, moved its collection here from Hunters Point. That museum is a separate nonprofit and now bases its operations in Sonoma.</p>
<figure class="amx-prof" id="line" aria-labelledby="ncy-line-c"><svg viewBox="0 0 720 210" role="img" aria-labelledby="ncy-line-t ncy-line-d"><title id="ncy-line-t">The Niles Canyon Railway from Niles to Sunol</title><desc id="ncy-line-d">A sketch of the line. Niles Station in Fremont sits at the west end beside the Union Pacific main line. The track follows Alameda Creek east through the canyon, crossing Farwell Bridge, past Brightside yard, to Sunol Depot. East of Sunol the M200 railbus rides toward Pleasanton, crossing Arroyo de la Laguna. Regular weekend trains start at Sunol; the Niles 4:30 pm and Sunol 7:30 pm Train of Lights departures use both ends.</desc>
<path d="M40 150 C 130 150, 170 120, 250 126 S 360 90, 430 104 S 520 132, 560 120" fill="none" stroke="#5b8ca0" stroke-width="9" stroke-linecap="round" opacity=".45"/>
<path d="M40 140 C 130 140, 170 110, 250 116 S 360 80, 430 94 S 520 122, 560 110" fill="none" stroke="#231c19" stroke-width="5"/>
<path d="M40 140 C 130 140, 170 110, 250 116 S 360 80, 430 94 S 520 122, 560 110" fill="none" stroke="#f8f4ee" stroke-width="1.5" stroke-dasharray="6 8"/>
<path d="M560 110 C 610 104, 650 92, 690 84" fill="none" stroke="#231c19" stroke-width="4" stroke-dasharray="10 7"/>
<g class="amx-svg-dot"><circle cx="40" cy="140" r="8"/><circle cx="250" cy="116" r="5"/><circle cx="430" cy="94" r="5"/><circle cx="560" cy="110" r="8"/></g>
<g class="amx-svg-l"><text x="40" y="172" text-anchor="start">Niles Station</text><text x="40" y="190" text-anchor="start">Fremont</text><text x="250" y="148" text-anchor="middle">Farwell Bridge</text><text x="430" y="76" text-anchor="middle">Brightside yard</text><text x="560" y="142" text-anchor="middle">Sunol Depot</text><text x="690" y="70" text-anchor="end">toward Pleasanton</text><text x="300" y="200" text-anchor="middle">Alameda Creek</text></g>
<g class="amx-svg-trip"><path d="M40 30H560" stroke="#8c1005" stroke-width="6"/><text x="44" y="22">Train of Lights: Niles 4:30, Sunol 7:30</text><path d="M560 50H690" stroke="#1f3326" stroke-width="6"/><text x="690" y="44" text-anchor="end">M200 Ride East</text></g></svg>
<figcaption id="ncy-line-c">Niles to Sunol along Alameda Creek. A sketch, not to scale. Weekend trains from March to October board at Sunol unless the railway says otherwise.</figcaption></figure>
{ph("t1874d1hipwuhikthww4fh36ge6ax7",1600,1106,"A black steam locomotive trailing a white plume as it leads open cars past a steel truss bridge in the green canyon","Steam in the canyon on a regular weekend train.")}
</section>'''

rows=[("SP 1269, 1744, 2479","Steam","Three Southern Pacific steam locomotives in the association&rsquo;s collection. Steam pulls the regular train on some weekends."),
("Sierra Railway 30","Steam","Another working steamer, alongside several logging engines such as Robert Dollar No. 3 and Clover Valley Lumber No. 4."),
("SP 5472 and 5623","Black Widow diesels","An SD-9 and a GP-9 in Southern Pacific&rsquo;s black, silver and orange Black Widow scheme. They star on special weekends."),
("Santa Fe 505","Dome car","The first class dome on the Train of Lights: swivel seats under glass upstairs, a lounge below."),
("SP 10040","Dining car","The first class parlor car, with its original Cuban mahogany paneling."),
("M200","Railbus","A self-propelled car from the California Western, fully restored, with 30 seats and windows that open."),
("And the rest","Yard","Motorcars, dozens of passenger cars, eight cabooses, freight cars and a yard of track machines. Which engine runs changes by day and month.")]
depot=f'''<section class="rtt-mp-sec amx amx-cars" id="depot" aria-labelledby="ncy-depot-h"><h2 id="ncy-depot-h">Inside Sunol Depot</h2>
<p>The association calls the railway a museum where the exhibits come to life: the main collection is the train you ride. Give yourself time before or after the trip at Sunol, though. The depot holds railroad artifacts and interpretive displays, the baggage room has a display on the Chinese railroad workers who built the canyon line, and the gift shop is inside the station. The freight room has lately shown the painted banners that Sunol&rsquo;s local artisans made of the railway, waiting there until a truck is free to hang them on the town&rsquo;s light poles. Across the street are the Sunol Depot Gardens picnic tables.</p>
{ph("hiteprkolibjd8wa85jrxzfbdy0jsx",1600,1067,"Framed historic photographs hung on wood panels down the length of a plank-floored room in the Sunol depot","Exhibits inside the Sunol depot.")}
<h3 class="amx-h3">What you might see on the track</h3>
<dl class="amx-roster">{''.join(f'<div><dt><b>{n}</b><span>{c}</span></dt><dd>{d}</dd></div>' for n,c,d in rows)}</dl>
<p>The railway also keeps a full online roster, a 360 degree view of the cab of Southern Pacific diesel 1423, whistle recordings you can turn into a ringtone and its own printable coloring pages on its Just for Fun page.</p>
</section>'''

# ---------- 3. Booking: the rest of the year ----------
rides=f'''<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="ncy-rides-h"><h2 id="ncy-rides-h">Diesel Saturdays, steam Sundays</h2>
<p>From March to October the railway runs on the second and third weekends of each month. The 2026 regular season is over, and the railway says the 2027 listings will appear soon, starting in March 2027. Here is how 2026 worked, so you know what to look for.</p>
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>80</b><span>minutes</span></div><div class="amx-trip__b"><h3>Weekend canyon train</h3><p class="amx-trip__k">2nd and 3rd Saturday and Sunday, March to October; 10:30 am and 1:00 pm from Sunol</p><p>A round trip from Sunol Depot through the canyon behind a historic diesel or steam engine, with open air cars and enclosed coaches with windows that open. In 2026 Saturdays were mostly diesel and Sundays steam in March, April, May, September and October, with diesel both days in summer, and the railway can swap engines without notice. The snack bar car sells packaged snacks and drinks, you can bring your own, and two full restrooms ride along, one with a baby changing table. A few weekends start at Niles instead, such as the third weekend in May.</p>
<p class="amx-trip__fare">2026: diesel $25 adults, $15 seniors and kids 3 to 12; steam $30 and $20; under 3 free.</p>
<div class="amx-trip__act">{fhb(286886,"Diesel dates from Sunol","diesel","amx-btn amx-btn--go")}{fhb(393708,"Steam dates from Sunol","steam")}{al("weekend","Alert me for 2027")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>30</b><span>seats</span></div><div class="amx-trip__b"><h3>M200 Ride East</h3><p class="amx-trip__k">2026: June and August operating weekends, 11:00 am and 12:45 pm from Sunol</p><p>The only public ride east of Sunol, toward Pleasanton over Arroyo de la Laguna and on to the end of the current track at Happy Valley Bridge. The railbus goes out facing forward and backs home, about an hour in all. There is a small restroom and no food for sale.</p>
<p class="amx-trip__fare">2026: $20 adults, $10 seniors and kids 3 to 12; under 3 free on a lap.</p>
<div class="amx-trip__act">{fhb(387141,"M200 calendar","m200")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>10</b><span>per run</span></div><div class="amx-trip__b"><h3>Speeder rides</h3><p class="amx-trip__k">One day a year; in 2026 it was in November, three runs from Niles</p><p>Ride a track inspection car from Niles to Brightside yard, where the speeders turn for the trip back. Each car seats one to four, so groups may split up. Riders must be 5 or older, sign a release and wear closed shoes; long pants are better.</p><p class="amx-trip__fare">2026: $35 a person.</p><div class="amx-trip__act">{fhb(436869,"Speeder tickets","speeder")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>8</b><span>dollars</span></div><div class="amx-trip__b"><h3>School and Summer Education Trains</h3><p class="amx-trip__k">Weekdays in spring and summer, 10:00 am or 12:30 pm, from Niles or Sunol depending on the date</p><p>Open to schools, camps, daycares, senior centers and families. A docent talks about railroads in the canyon and the first transcontinental line. Each train needs at least 75 riders or it is canceled and refunded. Teachers who have students do the Operation Lifesaver safety activities first can earn free child passes.</p><p class="amx-trip__fare">$8 for everyone 3 and up.</p><div class="amx-trip__act">{fhb(203960,"From Niles","edu-niles")}{fhb(433520,"From Sunol","edu-sunol")}</div></div></li>
</ol>
<h3 class="amx-h3">Railbus, speeders and school trains are not the only extras</h3>
<p>Through the year the railway also runs adult nights such as Beer on the Rails and Hot August Night on the Rails, the Black Widows weekend, family diesel rides in November and themed trains like a 2026 steam trip for the Broncho Billy silent film anniversary. It hosts Scout Railroading Merit Badge days (the troop brings the counselors) and is one of nine stops on the Tri-City Passport to Adventure, where kids get a postcard punched at local history sites.</p>
<p class="amx-note">Schedules, fares and rules from the railway&rsquo;s 2026 Train Rides, M200, Speeder Rides and Education Trains pages and its FareHarbor booking calendar, checked December 8, 2026. Rally earns a small commission on bookings made through our FareHarbor buttons, at no cost to you.</p></section>'''

fares=f'''<section class="rtt-mp-sec amx" id="fares" aria-labelledby="ncy-fares-h"><h2 id="ncy-fares-h">What a seat costs in the canyon</h2>
<div class="amx-tbl"><table><caption class="rtt-sr">Niles Canyon Railway fares as posted for 2026</caption><thead><tr><th scope="col">Ride</th><th scope="col">Adult</th><th scope="col">Senior 62+</th><th scope="col">Child 3 to 12</th><th scope="col">Notes</th></tr></thead><tbody>
<tr><th scope="row">Diesel weekend train</th><td>$25</td><td>$15</td><td>$15</td><td>About 1 hour 20 minutes from Sunol. Under 3 free.</td></tr>
<tr><th scope="row">Steam weekend train</th><td>$30</td><td>$20</td><td>$20</td><td>Same trip behind steam. Under 3 free.</td></tr>
<tr><th scope="row">M200 Ride East</th><td>$20</td><td>$10</td><td>$10</td><td>About 1 hour. Under 3 on a lap.</td></tr>
<tr><th scope="row">Train of Lights</th><td>$40</td><td>$40</td><td>$40</td><td>General seating, age 3 and up. First class $70.</td></tr>
<tr><th scope="row">Education Train</th><td>$8</td><td>$8</td><td>$8</td><td>Everyone age 3 and up. Weekdays.</td></tr>
</tbody></table></div>
<p>Tickets are for the date and time you bought, and the railway does not refund them. Buying online is the only way to be sure of a seat; whatever is left on a weekend is sold at the Sunol ticket window. For your own train, the M200 is $720 for up to 36 riders for two hours from Sunol, and a whole train is $3,000 for up to 100 people, $3,500 for up to 250, or $4,500 behind steam when one is available. Charters do not run from October to January, before 5:00 pm on Saturdays or on regular Sunday operating days. The Casa Bella Event Center across the street from Sunol Depot packages train charters with its events.</p>
<p class="amx-note">2026 prices from ncry.org, checked December 8, 2026. 2027 fares had not been posted yet.</p></section>'''

yr=[("March to October","Weekend diesel and steam trains on the 2nd and 3rd weekends, 10:30 am and 1:00 pm from Sunol"),
("Spring and summer weekdays","School and Summer Education Trains, $8"),
("June and August","M200 Ride East on the operating weekends, plus Hot August Night on the Rails"),
("November","The yearly speeder day and family diesel rides; the Train of Lights starts just before Thanksgiving"),
("Early fall","Train of Lights tickets go on sale, usually for one day&rsquo;s worth of buying"),
("November and December","Train of Lights on weekends and some weeknights, Niles 4:30 pm and Sunol 7:30 pm, never on Christmas Eve or Christmas Day")]
year=f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="ncy-year-h"><h2 id="ncy-year-h">A canyon year, March to December</h2>
<p>Based on the 2026 season. The railway runs only on scheduled days, so on any other day you will find the stations quiet.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}.</span></li>' for a,b in yr)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="ncy-alert-h"><h3 id="ncy-alert-h">Hear when Niles Canyon tickets open</h3><p>Tick what you want to ride. We send one email when the railway opens sales, and that is all.</p>
<fieldset><legend class="rtt-sr">Rides to hear about</legend><label><input type="checkbox" name="s" value="tol-2027" checked><span>Train of Lights 2027</span></label><label><input type="checkbox" name="s" value="weekend"><span>2027 weekend diesel and steam trains</span></label><label><input type="checkbox" name="s" value="m200"><span>M200 Ride East</span></label><label><input type="checkbox" name="s" value="speeder"><span>Speeder day</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Email me</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This note comes from Rally Takes the Train, not from the Niles Canyon Railway. One click unsubscribes you. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form>
</section>'''

kids='''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="ncy-kids-h"><h2 id="ncy-kids-h">Which canyon ride for which child</h2>
<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>The 10:30 am weekend train or the 4:30 pm Niles Train of Lights. Under 3 rides free on a lap. Strollers and car seats cannot come aboard the Train of Lights, so bring a carrier.</span></li><li><b>Ages 3 to 8</b><span>A steam Sunday in an open car, a hot dog from the snack bar car and a look at the old stone walls. The Train of Lights is the big one if you can get tickets.</span></li><li><b>Older kids and train fans</b><span>The speeder day (5 and up), the M200 Ride East, a Black Widows weekend, or the Sunol depot exhibits on the Chinese crews who built the canyon line.</span></li></ul>
<p>Kids get the whole real train here: a steam or diesel engine up front, cars with open sides for watching the canyon and the creek, and a car that sells hot dogs. Trains run rain or shine, so bring layers, hats and sunscreen. Closed-toe shoes are strongly recommended, and the crew asks that children never climb or sit on railings. At night the canyon gets very cold and windy and an inside seat is not promised, so dress the kids as if they will be outdoors.</p></section>'''

dos=[("Check your station.","Weekend trains board at Sunol unless the railway says otherwise; Train of Lights and some special rides board at Niles. The two are about 13 rail miles apart."),
("Arrive 30 to 45 minutes early.","Boarding starts about 30 minutes before departure, trains leave on time, and regular seats are first come, first served."),
("Pick up tickets at the window.","For the Train of Lights you must collect them at your station&rsquo;s ticket window; bring your confirmation or a photo ID."),
("Never cross the tracks in Niles.","The tracks between downtown Niles and the boarding area are an active Union Pacific main line. Walk through the Sullivan Underpass instead."),
("Accessibility.","Cars board by steps. A wheelchair lift can take a small number of riders per train, but aisles are too narrow for most modern wheelchairs; on the Train of Lights, wheelchair space is only in selected covered open cars. Contact the railway ahead, and ask to board first."),
("Pets stay home.","Trained service animals are welcome; other animals are not."),
("Food.","Bring your own snacks and drinks if you like. Carry in, carry out is preferred, though bins are on the train.")]
before=f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="ncy-before-h"><h2 id="ncy-before-h">Sunol or Niles: finding the right platform</h2>
<div class="amx-depots"><div><h3>Sunol Depot</h3><p>6 Kilkare Road, Sunol, CA 94586. Free parking at the depot; big pickups and RVs park about a quarter mile away at Sunol Glen School, 11601 Main Street. Porta-potties, the gift shop and the exhibits are here.</p>{ext("https://www.google.com/maps/search/?api=1&amp;query=Niles%20Canyon%20Railway%2C%206%20Kilkare%20Road%2C%20Sunol%2C%20CA%2094586","Directions to Sunol")}</div><div><h3>Niles Station</h3><p>37029 Mission Boulevard, Fremont, CA 94536, at the corner of Mission and the Sullivan Underpass. Free off-street parking; large vehicles go to the far end of the lot, where attendants direct you. ADA parking is limited at both stations, so come early with the placard showing.</p>{ext("https://www.google.com/maps/search/?api=1&amp;query=37029%20Mission%20Boulevard%2C%20Fremont%2C%20CA%2094536","Directions to Niles")}</div></div>
<ul class="amx-dos" role="list">{''.join(f'<li><b>{a}</b> {b}</li>' for a,b in dos)}</ul>
<p>Questions: <a href="tel:+15109968420">(510) 996-8420</a> or <a href="mailto:station-agent@ncry.org">station-agent@ncry.org</a>. The mailing address is P.O. Box 515, Sunol, CA 94586. Niles Canyon Road itself sometimes closes, so check road conditions before you drive.</p></section>'''

people='''<section class="rtt-mp-sec amx" id="people" aria-labelledby="ncy-people-h"><h2 id="ncy-people-h">Who keeps the canyon railroad running</h2>
<p>Every conductor, brakeman, car decorator and track worker on the Niles Canyon Railway is a volunteer with the Pacific Locomotive Association, the 501(c)(3) nonprofit that rebuilt the line and restores and runs the equipment the way a real railroad would. Volunteers of every skill level are welcome, including people who only want to help string the Train of Lights each fall. You can also join as a member, donate, or simply buy a ticket: every fare goes back into the trains and the track.</p></section>'''

i=OLD.find('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">'); j=OLD.find('</section>',i)+10
near=OLD[i:j]; assert 'rtt-mp-near' in near
i=OLD.find('<div class="rtt-route-more">'); j=OLD.find('<details class="rtt-post__box rtt-mu-src">')
more_claim=OLD[i:j]; assert 'Work or volunteer' in more_claim and 'coloring' not in more_claim.lower()
SRCS=[("https://www.ncry.org/ride/train-of-lights/","Niles Canyon Railway: Train of Lights"),("https://www.ncry.org/ride/2026-train-rides/","2026 Train Rides: schedule, fares and onboard details"),("https://www.ncry.org/ride/m200-ride-east/","M200 Ride East"),("https://www.ncry.org/ride/speeder-rides/","Speeder Rides"),("https://www.ncry.org/ride/field-trip-trains/","School and Summer Education Trains"),("https://www.ncry.org/ride/charters/","Charters"),("https://www.ncry.org/ride/schedule/","Schedule and Fares"),("https://www.ncry.org/about/","About Us and the history of railroads in Niles Canyon"),("https://www.ncry.org/about/passport-to-adventure/","Passport to Adventure"),("https://www.ncry.org/about/railroad-merit-badge/","Railroad Merit Badge"),("https://www.ncry.org/about/just-for-fun/","Just for Fun: sounds, coloring pages and a 360 degree cab"),("https://www.ncry.org/blog/the-banners-of-sunol/","The Banners of Sunol"),("https://fareharbor.com/embeds/book/ncry/?full-items=yes","Niles Canyon Railway booking calendar on FareHarbor"),("https://www.facebook.com/NilesCanyonRailway","Niles Canyon Railway on Facebook"),("https://twitter.com/toots4ncry","Niles Canyon Railway on X"),("https://en.wikipedia.org/wiki/Niles_Canyon_Railway","Niles Canyon Railway on Wikipedia")]
src='<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'+''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u,t in SRCS)+'</ul><p>Dates, fares and rules come from the railway&rsquo;s own pages and booking calendar, checked December 8, 2026; some history is from Wikipedia. The Niles Canyon Railway team reviewed this guide on October 22, 2026.</p></details>'

share='''<aside class="amx amx-share" aria-labelledby="ncy-share-h" data-ke-skip><img src="https://www.rallytakesthetrain.com/s/5gli0yfwax8k0yphgr22xqnf3j0bjo" alt="" width="1600" height="1066" loading="lazy" decoding="async"><div><h2 id="ncy-share-h">Pass the canyon along</h2><p>Know a family that missed Train of Lights tickets? Send them the two stations, the 2027 alert and the fares in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'''+''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{" target=\"_blank\" rel=\"noopener\"" if k not in ("sms","email") else ""} href="#">{l}</a>' for k,l in [("sms","Text"),("whatsapp","WhatsApp"),("facebook","Facebook"),("pinterest","Pinterest"),("email","Email"),("x","X"),("threads","Threads"),("bluesky","Bluesky"),("reddit","Reddit")])+'</div></div></aside>'

FAQ=[
("Can I still get Train of Lights tickets for 2026?","No. Tickets went on sale October 3, 2026 and sold out that day, and on December 8 the railway&rsquo;s booking calendar showed every remaining departure sold out in every class at both stations. The railway does not sell walk-up Train of Lights tickets. Sign up for an alert for 2027, or see the other <a href=\"/blog/christmas-train-ride-california\">California Christmas trains</a> still running."),
("When do Train of Lights tickets go on sale?","Early in the fall. For 2026 the sale opened on October 3. The railway announces the date on its Train of Lights page, its Facebook page and its email list; our ticket alert on this page sends one reminder when 2027 tickets are announced."),
("How much are Train of Lights tickets?","For 2026, general seating was $40 and First Class Dome or Parlor seats $70, for everyone 3 and older; under 3 rides free on a lap. A private Santa Fe caboose for up to 24 people was $850. Tickets are not refundable."),
("Does the Train of Lights leave from Niles or Sunol?","Both. The 4:30 pm train leaves Niles Station in Fremont at dusk, and the 7:30 pm train leaves Sunol Depot after dark. Each class is sold separately for each station, so check your ticket before you drive."),
("What is the Niles Canyon Railway Train of Lights?","The railway&rsquo;s holiday train: a round trip of about 13 miles through Niles Canyon at night in antique coaches and open cars decorated with lights inside and out, with refreshments and music. It runs on weekends and some weeknights from just before Thanksgiving to December 30, never on December 24 or 25, and it is the volunteer museum&rsquo;s biggest fundraiser."),
("How long is the Train of Lights ride?","The railway describes it as a 1.5-hour round trip and also says the 13-mile trip takes a little over an hour. The train pauses only briefly at the far end, and no one gets off until it is back at the starting station."),
("Can I bring a stroller on the Train of Lights?","No. Strollers and car or booster seats are not allowed on the Train of Lights because the aisles and vestibules of the old cars are narrow and the train is full. A baby carrier works well."),
("What is the Niles Canyon Railway schedule?","Regular trains run on the second and third Saturday and Sunday of each month from March to October, at 10:30 am and 1:00 pm from Sunol in 2026. In 2026, Saturdays were mostly diesel and Sundays steam in March, April, May, September and October, with diesel both days in June, July and August. The 2026 season is over; 2027 rides begin in March."),
("What are the Niles Canyon Railway hours?","There are no daily hours. The railway runs only on scheduled days, and business listings show about 9:30 am to 3:30 pm on operating weekends. Trust the railway&rsquo;s calendar and arrive 30 to 45 minutes before your train."),
("Is the Niles Canyon Railway running today?","Only on scheduled operating days: the second and third weekends from March to October, special events, and the Train of Lights nights in November and December. On other days no public trains run, which can make the stations look closed. Check ncry.org or call (510) 996-8420."),
("How much does the Niles Canyon train ride cost?","In 2026 the weekend diesel train was $25 for adults and $15 for seniors 62 and up and children 3 to 12; the steam train was $30 and $20. Children under 3 ride free. The M200 Ride East was $20 and $10, and weekday Education Trains $8. Unsold seats are sold at the Sunol window on the day."),
("Can you ride a steam train at Niles Canyon?","Yes, on steam weekends. The collection includes Southern Pacific 1269, 1744 and 2479, Sierra Railway 30 and several logging engines, and the railway lists which power runs each date on its rides page. It can swap engines without notice."),
("What is the history of the Niles Canyon Railway?","The line was built from 1866 to 1869 as part of the first transcontinental railroad, and on September 6, 1869 the first train from Sacramento ran down the canyon to the bay. Southern Pacific left in 1984. The Pacific Locomotive Association began relaying track in 1987, ran its first train from Sunol on May 21, 1988 and reconnected Sunol and Niles in 2006. The line became a National Register historic district in 2010."),
("Is there a museum at the Niles Canyon Railway?","Yes. The Pacific Locomotive Association runs the railway as a living history museum where the exhibits are the working trains. Sunol Depot adds railroad artifacts and interpretive exhibits, a display on the Chinese railroad workers in the baggage room, and a gift shop."),
("Is the Golden Gate Railroad Museum at Niles Canyon?","Not anymore. The Golden Gate Railroad Museum, which began in 1975 as Project 2472, once moved its collection to Sunol from Hunters Point. It is a separate nonprofit and now lists its operations in Sonoma, where it also runs Russian River Rail Bikes in Cloverdale."),
("Is there parking at the Niles Canyon Railway?","Yes, free off-street parking at both Sunol Depot and Niles Station. Large vehicles at Sunol park about a quarter mile away at Sunol Glen School, 11601 Main Street. ADA spaces are limited, so arrive early."),
("Is there food and a restroom on the train?","Yes. The snack bar car sells snacks, hot dogs and drinks, you may bring your own food, and the train carries two restrooms, one with a baby changing table. The M200 railbus has one small restroom and no food for sale."),
("Is the Niles Canyon Railway wheelchair accessible?","Partly. The historic cars board by steps, but a lift can take a small number of riders with limited mobility on each train. Aisles are too narrow for most modern wheelchairs, and on the Train of Lights wheelchair space is only in selected covered open cars. Contact the railway before your ride."),
("Are dogs allowed on the Niles Canyon Railway?","No. Only trained service animals may ride with their handlers. Leave the family dog at home."),
("Can kids do a Railroading Merit Badge at Niles Canyon?","Yes. The railway has hosted Scouts since 2007. Today the council or troop brings the merit badge counselors, and the railway provides the site and volunteers; contact it to reserve a date."),
("What train museums are near the Niles Canyon Railway?","The Redwood Valley Railway in Berkeley is about 16 miles away and the Santa Clara Depot museum about 17 miles. The History San Jos&eacute; Trolley Barn and the California Trolley and Railroad Corporation in San Jose are about 19 miles, and San Francisco&rsquo;s railway museums about 30 miles."),
]
faq=f'<h2 id="faq">Niles Canyon Railway: <em>questions from Bay Area families</em></h2><div class="rtt-post__faq">'+''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i,(q,a) in enumerate(FAQ))+'</div>'
back=re.search(r'<nav class="rtt-route-crumb"[\s\S]*?</nav>',OLD).group(0)

strip=lambda s: H.unescape(re.sub(r'<[^>]+>','',s))
ldm=re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>',OLD)
ld=json.loads(ldm.group(1))
op={"@id":U+"#operator"}
fhp=lambda pk: fh(pk).replace('&amp;','&')
SO="https://schema.org/SoldOut"
T1={"@type":"TouristTrip","@id":U+"#train-of-lights","name":"Train of Lights","description":"A holiday lights train through Niles Canyon at night, about 13 miles round trip, departing Niles Station in Fremont at 4:30 pm and Sunol Depot at 7:30 pm on select nights November 20 to December 30, 2026. All 2026 tickets are sold out.","touristType":["Families"],"provider":op,
 "offers":[{"@type":"Offer","name":n,"price":p,"priceCurrency":"USD","availability":SO,"url":"https://www.ncry.org/ride/train-of-lights/"} for n,p in [("General seating",40),("First Class Dome",70),("First Class Parlor",70),("Private caboose, up to 24",850)]]}
T2={"@type":"TouristTrip","@id":U+"#weekend-train","name":"Weekend diesel and steam train","description":"An 80-minute round trip from Sunol Depot through Niles Canyon on the second and third weekends of each month, March to October. 2026 departures 10:30 am and 1:00 pm; the 2027 season starts in March.","touristType":["Families","Rail fans"],"provider":op,
 "offers":[{"@type":"Offer","name":n,"price":p,"priceCurrency":"USD","url":fhp(pk)} for n,p,pk in [("Diesel, adult (2026)",25,286886),("Diesel, senior or child 3 to 12 (2026)",15,286886),("Steam, adult (2026)",30,393708),("Steam, senior or child 3 to 12 (2026)",20,393708)]]}
T3={"@type":"TouristTrip","@id":U+"#m200-ride-east","name":"M200 Ride East","description":"A one-hour railbus ride east of Sunol toward Pleasanton on June and August operating weekends.","touristType":["Families","Rail fans"],"provider":op,
 "offers":[{"@type":"Offer","name":n,"price":p,"priceCurrency":"USD","url":fhp(387141)} for n,p in [("Adult (2026)",20),("Senior or child 3 to 12 (2026)",10)]]}
cnt=0; g=[]
for n in ld['@graph']:
    t=n.get('@type'); ts=t if isinstance(t,list) else [t]
    if t=="Event" and '#event-train-of-lights-' in n.get('@id',''): cnt+=1; continue
    if 'Museum' in ts:
        n['priceRange']="$8 to $70"; n['currenciesAccepted']="USD"; n['isAccessibleForFree']=False; n['telephone']="+1-510-996-8420"
        n['additionalProperty']=[{"@type":"PropertyValue","name":"Weekend train fares (2026)","value":"Diesel $25 adults, $15 seniors 62+ and children 3 to 12; steam $30 and $20; under 3 free"},
          {"@type":"PropertyValue","name":"Train of Lights fares (2026)","value":"General seating $40, First Class Dome or Parlor $70, ages 3 and up; private caboose $850; sold out"},
          {"@type":"PropertyValue","name":"Education Trains","value":"$8 for ages 3 and up"},
          {"@type":"PropertyValue","name":"Schedule","value":"No daily hours; 2nd and 3rd weekends March to October, 10:30 am and 1:00 pm from Sunol; Train of Lights November and December"},
          {"@type":"PropertyValue","name":"Boarding","value":"Sunol Depot, 6 Kilkare Road, Sunol; Niles Station, 37029 Mission Boulevard, Fremont"},
          {"@type":"PropertyValue","name":"Accessibility","value":"Cars board by steps; a lift serves a few riders per train; aisles too narrow for most modern wheelchairs"}]
        n['makesOffer']=[{"@type":"Offer","itemOffered":{"@id":x["@id"]}} for x in (T1,T2,T3)]
        n.pop('openingHoursSpecification',None); n.pop('event',None); n.pop('events',None)
    if 'WebPage' in ts: n['dateModified']='2026-12-08'; n['lastReviewed']='2026-12-08'
    if 'BlogPosting' in ts: n['dateModified']='2026-12-08'
    if 'FAQPage' in ts: n['mainEntity']=[{"@type":"Question","@id":f"{U}#faq-{i+1}","url":f"{U}#faq-{i+1}","name":strip(q),"answerCount":1,"acceptedAnswer":{"@type":"Answer","url":f"{U}#faq-{i+1}","text":strip(a)}} for i,(q,a) in enumerate(FAQ)]
    g.append(n)
ld['@graph']=g+[T1,T2,T3]
LDS=json.dumps(ld,ensure_ascii=False)
assert '#event-train-of-lights-' not in LDS, 'dangling event ref'
LD='<script type="application/ld+json">'+LDS.replace('</','<\\/')+'</script>'
print('removed Event nodes',cnt)

CSS=open(AM+'style.css').read().strip(); assert CSS.startswith('<style id="amx-css">')
EXTRA='''<style id="amx-ncy">
.rtt-post.rtt-post.amx-page .amx-tbl td:last-child{white-space:normal;min-width:220px;font-size:15px}
.rtt-post.rtt-post.amx-page .amx-prof svg{max-width:100%;height:auto}
.rtt-post.rtt-post.amx-page .amx-ph img{width:100%;height:auto;max-height:560px;object-fit:cover}
.rtt-post.rtt-post.amx-page .amx-cal a{color:inherit;text-decoration:underline;text-underline-offset:3px}
</style>'''
JS=open(AM+'script.js').read()
NAMES={"tol-2027":"Train of Lights 2027","weekend":"2027 weekend diesel and steam trains","m200":"M200 Ride East","speeder":"Speeder day"}
JS=re.sub(r'NAMES=\{[^}]*\}',lambda m:'NAMES='+json.dumps(NAMES,ensure_ascii=False),JS,count=1)
rep=[('museums/arkansas-and-missouri-railroad-springdale"','museums/'+SLUG+'"'),
 ('T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"','T="Niles Canyon Railway: Train of Lights, weekend trains and family tips"'),
 ('museum:"arkansas-missouri"','museum:"niles-canyon-railway"'),('city:"Springdale"','city:"Sunol"'),('state:"Arkansas"','state:"California"'),
 ('b.set("city","Springdale")','b.set("city","Sunol")'),('"gate_version","amx-1"','"gate_version","amx-ncy-1"'),
 ('"ride_id","ar-springdale"','"ride_id","ca-niles"'),('"railroad","Arkansas & Missouri Railroad"','"railroad","Niles Canyon Railway"'),
 ('b.set("town","Springdale")','b.set("town","Sunol")'),('b.set("state","Arkansas")','b.set("state","California")'),
 ('ride:"ar-springdale"','ride:"ca-niles"'),('item_id:"arkansas-missouri"','item_id:"niles-canyon-railway"'),
 ('"The trips, cars and fares for the A&M train: "','"Train of Lights, stations and fares for the Niles Canyon Railway: "'),
 ('if(window.__amx)return;window.__amx=1;','if(window.__amxNcy)return;window.__amxNcy=1;')]
for a,b in rep:
    assert JS.count(a)>=1,a; JS=JS.replace(a,b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
font='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..100,600..800&amp;display=swap">'
tail=OLD[OLD.find('<!-- rtt-crosslinks -->'):]
assert 'amazon' not in tail.lower() and 'coloring' not in tail.lower()
NEW=(head+'<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">'+toc+kidcta+xmas+story+depot+gallery+onlyhere+rides+fares+year+kids+before+people+near+more_claim+share+src+faq+back+'</div>\n'+LD+'\n'
     +font+CSS+'\n'+EXTRA+'\n'+JS+'\n'+tail)
open(W+'new.html','w').write(NEW)
txt=re.sub(r'<(script|style|svg|template)\b[\s\S]*?</\1>',' ',NEW);txt=H.unescape(re.sub(r'<[^>]+>',' ',txt))
print('words',len(txt.split()),'bytes',len(NEW))
b=re.sub(r'<!--[\s\S]*?-->','',re.sub(r'<(script|style|template)\b[\s\S]*?</\1>','',NEW))
print('bad',[w for w in ['—','–','!',' magic','Magic','amazon.com','barnesandnoble','/coloring-pages','rtt-s1','rtt-mp-rally','in my book'] if w in b])
