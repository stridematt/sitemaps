# Builds the Wilmington & Western Railroad museum post body (Dec 8 2026).
# Input: the live post body (Squarespace ?format=json item.body) saved at /tmp/wwrr/body.html, for the nearby list and
# the structured data graph. Output: tools/museum-posts/wilmington-and-western-railroad-delaware.html
# Facts: wwrr.com (route, history, steam, diesel, doodlebug, passenger cars, Greenbank Station, directions, FAQ) and the
# railroad's FareHarbor item list, calendars and booking pages, all read December 8, 2026.
import json, re, html as H, sys, os
SLUG = 'wilmington-and-western-railroad-delaware'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
OLD = open(sys.argv[1] if len(sys.argv) > 1 else '/tmp/wwrr/body.html').read()
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), SLUG + '.html')
REF = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
FH = lambda pk: f'https://fareharbor.com/embeds/book/wwrr/items/{pk}/?{REF}&amp;full-items=yes&amp;flow=no'
FHALL = f'https://fareharbor.com/embeds/book/wwrr/items/?{REF}&amp;full-items=yes&amp;flow=no'
SANTA, SANTA_P, SANTA_C, LIGHTS, LIGHTS_P, LIGHTS_C = 707399, 707400, 707401, 707402, 707403, 707404
XS = '/christmas-train-rides/delaware/santa-claus-special-wilmington'
XL = '/christmas-train-rides/delaware/holiday-lights-express-wilmington'
NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
def bk(pk, label, k, main=True):
    return f'<a class="wwx-btn{" wwx-btn--go" if main else ""}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-wwx-book="{k}">{label}{NT}</a>'

# ---------------------------------------------------------------- head (kept shape: wrapper, crumb, meta, lede)
head = f'''<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="DE">
<nav class="rtt-mp-crumb" aria-label="Breadcrumb"><ol><li><a href="/train-museums">Train museums</a></li><li><a href="/museums/train-museums-delaware">Delaware</a></li><li><a href="/museums/train-museums-delaware#city-wilmington">Wilmington</a></li><li aria-current="page">Wilmington &amp; Western Railroad</li></ol></nav><p class="rtt-post__meta"><span>Wilmington, Delaware &middot; Updated December 8, 2026 &middot; 14 min read</span></p>'''
lede = '<p class="rtt-post__lede">The Wilmington &amp; Western runs century-old Royal Blue coaches up the Red Clay Valley from Greenbank Station, on ten miles of a former Baltimore &amp; Ohio branch that its own volunteers bought in 1982 and have rebuilt twice after floods.</p>'

# ---------------------------------------------------------------- December schedule (FareHarbor calendars, Dec 8)
# Santa coach (707399) and Holiday Lights coach (707402) departures still listed on FareHarbor on December 8, 2026.
# 'w' = waitlist only. Dec 3 to 6 are from the same calendars read Dec 4 (trains.json), shown as already run.
SAN = {12: [('12:30 pm', 'w'), ('2:00 pm', ''), ('3:30 pm', '')], 13: [('12:30 pm', ''), ('2:00 pm', ''), ('3:30 pm', 'w')],
       19: [('12:30 pm', ''), ('2:00 pm', ''), ('3:30 pm', '')], 20: [('12:30 pm', ''), ('2:00 pm', ''), ('3:30 pm', '')],
       24: [('10:30 am', ''), ('12:30 pm', ''), ('2:00 pm', ''), ('3:30 pm', ''), ('5:30 pm', '')]}
LIG = {10: ['7:00', '8:30'], 11: ['7:00', '8:30'], 12: ['7:00', '8:30'], 13: ['5:30', '7:00', '8:30'], 17: ['5:30', '7:00', '8:30'],
       18: ['8:30'], 19: ['7:00', '8:30'], 20: ['5:30', '7:00', '8:30'], 23: ['5:30', '7:00', '8:30'], 26: ['5:30', '7:00', '8:30'],
       27: ['5:30', '7:00', '8:30'], 28: ['5:30', '7:00', '8:30'], 29: ['5:30', '7:00'], 30: ['5:30', '7:00'], 31: ['5:30', '7:00', '8:30']}
RAN_S, RAN_L = {5, 6}, {3, 4, 5, 6}
DOW = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
def dow(d): return DOW[(d + 1) % 7]  # Dec 1 2026 is a Tuesday
cells = ['<li class="wwx-cal__x" aria-hidden="true"></li>'] * 2
for d in range(1, 32):
    s, l = d in SAN, d in LIG
    past = d < 8
    marks = ''.join(f'<i class="wwx-dot wwx-dot--{k}" aria-hidden="true"></i>' for k, on in (('s', s or (past and d in RAN_S)), ('l', l or (past and d in RAN_L))) if on)
    marks = f'<span class="wwx-cal__m">{marks}</span>' if marks else ''
    what = ' and '.join(x for x, on in (('Santa Claus Special', s), ('Holiday Lights Express', l)) if on)
    if s or l:
        cells.append(f'<li><a class="wwx-cal__d" href="#dec-{d}" data-day="{d}"><span>{d}</span>{marks}<span class="rtt-sr">, {dow(d)}: {what}</span></a></li>')
    else:
        cells.append(f'<li><span class="wwx-cal__d{" is-past" if past else ""}" data-day="{d}"><span>{d}</span>{marks}{"<span class=\"rtt-sr\">, already run</span>" if marks else ""}</span></li>')
cal = ('<div class="wwx-cal" role="group" aria-labelledby="wwx-cal-h"><p class="wwx-cal__h" id="wwx-cal-h">December 2026 at Greenbank</p>'
       '<ol class="wwx-cal__wk" aria-hidden="true">' + ''.join(f'<li>{x}</li>' for x in ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']) + '</ol>'
       '<ol class="wwx-cal__g" role="list">' + ''.join(cells) + '</ol>'
       '<p class="wwx-cal__key"><span><i class="wwx-dot wwx-dot--s" aria-hidden="true"></i>Santa Claus Special, daytime</span><span><i class="wwx-dot wwx-dot--l" aria-hidden="true"></i>Holiday Lights Express, evening</span></p></div>')
rows = []
for d in sorted(set(SAN) | set(LIG)):
    parts = []
    if d in SAN:
        t = ', '.join(f'{x}{" (waitlist)" if w else ""}' for x, w in SAN[d])
        parts.append(f'<p class="wwx-day__s"><b>Santa Claus Special</b> {t}</p>')
    if d in LIG:
        parts.append(f'<p class="wwx-day__l"><b>Holiday Lights Express</b> {", ".join(LIG[d])} pm</p>')
    rows.append(f'<li class="wwx-day" id="dec-{d}"><p class="wwx-day__d"><b>{d}</b><span>{dow(d)}</span></p><div>{"".join(parts)}</div></li>')
deps = '<ol class="wwx-days" role="list" tabindex="0" aria-label="Every December departure still listed">' + ''.join(rows) + '</ol>'

schedule = f'''<section class="rtt-mp-sec wwx" id="schedule" aria-labelledby="wwx-sched-h"><h2 id="wwx-sched-h">Wilmington &amp; Western schedule for December 2026</h2>
<p>Two trains run this month, both from Greenbank Station. The <a href="{XS}">Santa Claus Special</a> runs in daylight on the weekends before Christmas and on Christmas Eve. The <a href="{XL}">Holiday Lights Express</a> runs after dark in coaches strung with lights, and it keeps going until New Year&rsquo;s Eve. Tap a day to see its trains.</p>
<div class="wwx-sched">{cal}<div class="wwx-sched__list"><p class="wwx-next" data-wwx-next hidden></p>{deps}</div></div>
<p class="wwx-small">Departures still listed on the railroad&rsquo;s FareHarbor calendar when we checked on December 8, 2026. A waitlist time was full that day. Times can change and seats sell out, so the booking page is the one to trust. There are no trains on Christmas Day.</p>
<div class="wwx-fares">
<div class="wwx-fare"><h3>Santa Claus Special</h3><p class="wwx-fare__t">About an hour. Santa rides along, visits every child with a treat and stops for photos.</p>
<table><caption class="rtt-sr">Santa Claus Special coach fares, December 2026</caption><tbody><tr><th scope="row">Adults 13 to 59</th><td>$29</td></tr><tr><th scope="row">Seniors 60 and up</th><td>$28</td></tr><tr><th scope="row">Children 2 to 12</th><td>$25</td></tr><tr><th scope="row">Under 2</th><td>Free</td></tr><tr><th scope="row">Private parlor car</th><td>$700</td></tr></tbody></table>
<div class="wwx-acts">{bk(SANTA, "Book Santa coach seats", "santa")}{bk(SANTA_P, "Parlor car", "santa-parlor", False)}<a class="wwx-lnk" href="{XS}">Santa train details</a></div></div>
<div class="wwx-fare wwx-fare--night"><h3>Holiday Lights Express</h3><p class="wwx-fare__t">About an hour at 5:30, 7:00 or 8:30 pm, in heated coaches covered in lights. Santa is not aboard.</p>
<table><caption class="rtt-sr">Holiday Lights Express fares, December 2026</caption><tbody><tr><th scope="row">Adults 13 to 59</th><td>$20</td></tr><tr><th scope="row">Seniors 60 and up</th><td>$19</td></tr><tr><th scope="row">Children 2 to 12</th><td>$18</td></tr><tr><th scope="row">Toddler on a lap</th><td>Free</td></tr><tr><th scope="row">Caboose, 15 to 20 people</th><td>$325</td></tr><tr><th scope="row">Parlor car, 20 to 40 people</th><td>$600</td></tr></tbody></table>
<div class="wwx-acts">{bk(LIGHTS, "Book Lights coach seats", "lights")}{bk(LIGHTS_C, "Caboose", "lights-caboose", False)}{bk(LIGHTS_P, "Parlor car", "lights-parlor", False)}</div></div>
</div>
<p class="wwx-small">Fares from the FareHarbor booking pages, checked December 8, 2026. A baby in a car seat on the Lights train needs a free toddler seat. Tickets are sold by the railroad through FareHarbor; Rally may earn a commission, at no cost to you.</p></section>'''

# ---------------------------------------------------------------- the line, Greenbank to Hockessin (signature)
STOPS = [
 ('greenbank', 'Greenbank Station', 'Where every trip starts', 'The station sits beside the tracks on Newport Gap Pike. Look up at the yellow and black arm on the tall pole by the platform: a restored semaphore signal from a B&amp;O branch in downtown Wilmington, rescued by a member, rebuilt by volunteers and put back to work here in 2012. It has given the signal for every departure since. The old Yorklyn station and a snuff cart from the Yorklyn mills were moved here too.', False),
 ('mill', 'Greenbank Mills and Philips Farm', 'Right after the first creek crossing', 'Minutes out, the train crosses Red Clay Creek for the first time and passes the only mill left of the dozens that lined the line in the late 1800s. Moving their goods to the Port of Wilmington is the reason the railroad was built. The community took its name from the mansion a mill owner&rsquo;s son built above it in 1852.', True),
 ('springs', 'Brandywine Springs Park', 'A lost amusement park', 'Families once rode this line to a resort with a fun house, pony rides, a dance hall, a lake and a bandstand. It closed in 1923. It is a county park now, and only stone foundations remain.', False),
 ('faulkland', 'Faulkland', 'Backyards and waving neighbors', 'After the creek again, the tracks run right behind the homes of the Brookmeade neighborhoods, and people often come out to wave. Oliver Evans built a grist mill here and changed milling with machines that took over the heaviest work. Next comes the old Hercules Research Center.', True),
 ('wooddale', 'Wooddale', 'The most dramatic mile', 'Across Lancaster Pike, the train squeezes through the Wooddale Rock Cut, a tunnel without a roof where the stone comes within five feet of the cars on each side. Then the Wooddale Covered Bridge, one of three in Delaware, and the 175-foot wall of the old quarry. The Delaware Rolling Mills here made every shovel used to dig the Chesapeake and Delaware Canal.', False),
 ('barley', 'Barley Mill', 'The one straight stretch', 'The woods open into fields and the track runs straight for half a mile, the longest straight piece on a line that otherwise follows every bend of the creek.', False),
 ('cuba', 'Mt. Cuba Picnic Grove', 'Picnic stop on the creek bank', 'Much of the land here belongs to the Mt. Cuba Center, 650 acres kept for native Piedmont plants. The train crosses the creek into a grove where some trips let you off for half an hour. There are no restrooms at the grove. Leaving, it crosses the creek again and threads the Mt. Cuba Rock Cut, cut by hand with picks and black powder at such cost that the first owners went bankrupt.', True),
 ('ashland', 'Ashland', 'The iron bridge', 'Bridge 11A, an iron truss you can see from the coach windows, is the only iron bridge on the railroad. The line skirts the Ashland Nature Center, then runs beside Creek Road for a quarter mile, where drivers and cyclists slow down to wave and take pictures.', False),
 ('yorklyn', 'Yorklyn', 'Snuff mills and the start of the climb', 'Yorklyn had the largest snuff mill in the world, and the modern Wilmington &amp; Western was born here: its first steam engine and its coaches were delivered to Yorklyn. Here the creek and the railroad part ways. The tracks curve west past the old vulcanized fiber plant and start up Hockessin Hill, a 1.75 percent grade.', False),
 ('hockessin', 'Hockessin', 'End of the line', 'Kaolin, a fine white clay valued for china, was dug here from 1820 and went to port on this railroad; you pass one of the old open pits coming into town. Trains that run this far stop for about 30 minutes so you can walk to the shops and cafes downtown.', False),
]
creek = '<svg class="wwx-wave" viewBox="0 0 40 14" aria-hidden="true"><path d="M1 7c4-6 8-6 12 0s8 6 12 0 8-6 13 0"/></svg>'
stops = ''.join(f'<li class="wwx-stop{" wwx-stop--x" if x else ""}" id="line-{k}"><h3>{n}</h3><p class="wwx-stop__k">{x and creek or ""}{t}</p><p>{p}</p></li>' for k, n, t, p, x in STOPS)
# a sketch of the line: the straight track and the creek that keeps crossing it
sketch = '''<figure class="wwx-sk"><svg viewBox="0 0 760 150" role="img" aria-labelledby="wwx-sk-t wwx-sk-d"><title id="wwx-sk-t">The Wilmington &amp; Western line and Red Clay Creek</title><desc id="wwx-sk-d">A sketch, not to scale. The track runs from Greenbank Station at the left past Faulkland, Wooddale, Mt. Cuba, Ashland and Yorklyn to Hockessin at the right. Red Clay Creek winds alongside and crosses under the track near Greenbank, before Faulkland, and twice at Mt. Cuba, then turns away at Yorklyn where the track climbs Hockessin Hill.</desc>
<path class="wwx-sk__creek" d="M10 104 C40 104 52 88 66 72 C80 56 90 46 98 46 C110 46 120 60 128 72 C140 90 160 104 200 104 C260 104 280 92 320 98 C360 104 390 100 418 72 C430 58 440 48 452 48 C466 48 476 60 484 72 C500 96 540 102 600 104 C650 106 700 124 750 140"/>
<path class="wwx-sk__rail" d="M30 72 H 700 L 744 40"/><path class="wwx-sk__ties" d="M30 72 H 700 L 744 40"/>
<g class="wwx-sk__x"><circle cx="66" cy="72" r="6"/><circle cx="128" cy="72" r="6"/><circle cx="418" cy="72" r="6"/><circle cx="484" cy="72" r="6"/></g>
<g class="wwx-sk__st"><circle cx="30" cy="72" r="8"/><circle cx="160" cy="72" r="5"/><circle cx="262" cy="72" r="5"/><circle cx="452" cy="72" r="5"/><circle cx="560" cy="72" r="5"/><circle cx="650" cy="72" r="5"/><circle cx="744" cy="40" r="8"/></g>
<g class="wwx-sk__l"><text x="22" y="26" text-anchor="start">Greenbank</text><text x="160" y="26" text-anchor="middle">Faulkland</text><text x="262" y="26" text-anchor="middle">Wooddale</text><text x="452" y="26" text-anchor="middle">Mt. Cuba</text><text x="560" y="26" text-anchor="middle">Ashland</text><text x="650" y="26" text-anchor="middle">Yorklyn</text><text x="752" y="22" text-anchor="end">Hockessin</text></g>
<text class="wwx-sk__c" x="236" y="128">Red Clay Creek</text></svg>
<figcaption>A sketch, not to scale. The rings mark the four creek crossings the railroad names on its route tour; the line rises at the end for Hockessin Hill.</figcaption></figure>'''
line = f'''<section class="rtt-mp-sec wwx" id="line" aria-labelledby="wwx-line-h"><h2 id="wwx-line-h">Ten miles up the Red Clay Valley</h2>
<p>The railroad owns 10.2 miles of track from Greenbank to Hockessin, and almost all of it follows Red Clay Creek, crossing it again and again on rebuilt bridges. How far your train goes depends on the trip: the hour-long Christmas trains are out and back from Greenbank, and the longer trips run on to Hockessin. On most trips a narrator points things out along the way. Here is what you pass, in order.</p>
{sketch}
<ol class="wwx-line" role="list">{stops}</ol>
<p class="wwx-small">From the railroad&rsquo;s own route tour, read December 8, 2026.</p></section>'''

# ---------------------------------------------------------------- the year (current items) + ticket alerts
year = f'''<section class="rtt-mp-sec wwx" id="year" aria-labelledby="wwx-year-h"><h2 id="wwx-year-h">Trains through the rest of the year</h2>
<p>The railroad&rsquo;s season starts in spring and runs through the end of December, with trains on nearly every weekend. Most event trips are about an hour and a half, and a few run two and a half hours. Dates for 2027 were not posted when we checked on December 8, 2026, but these are the trips on its booking list now.</p>
<dl class="wwx-yr">
<div><dt>Autumn Leaf Ramble</dt><dd>70 minutes of fall color along the creek.</dd></div>
<div><dt>Ice Princess Express</dt><dd>75 minutes, Greenbank to just past Mt. Cuba and back, with no stop at the grove.</dd></div>
<div><dt>Veterans Day train</dt><dd>75 to 80 minutes in November. Veterans ride free.</dd></div>
<div><dt>Hockessin Breakfast Special</dt><dd>Three hours aboard the 1929 Doodlebug.</dd></div>
<div><dt>Easter Bunny Express</dt><dd>The spring favorite; riders quoted on the railroad&rsquo;s homepage call it adorable.</dd></div>
<div><dt>Private cars</dt><dd>A red caboose for 15 to 20 people or the parlor car for 20 to 40 can be rented on most regular trains, and whole trains can be chartered.</dd></div>
</dl>
<form class="wwx-alert" id="ticket-alerts" novalidate aria-labelledby="wwx-alert-h"><h3 id="wwx-alert-h">Get one email when 2027 tickets open</h3><p>Pick the trains you would ride. We check the railroad&rsquo;s calendar and write when seats go on sale.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend><label><input type="checkbox" name="s" value="easter" checked><span>Easter Bunny Express</span></label><label><input type="checkbox" name="s" value="autumn"><span>Autumn Leaf trains</span></label><label><input type="checkbox" name="s" value="doodlebug"><span>Doodlebug and Hockessin trips</span></label><label><input type="checkbox" name="s" value="santa-2027"><span>Santa Claus Special 2027</span></label><label><input type="checkbox" name="s" value="lights-2027"><span>Holiday Lights Express 2027</span></label></fieldset>
<div class="wwx-alert__row"><label class="rtt-sr" for="wwx-email">Your email</label><input id="wwx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="wwx-btn wwx-btn--go"><span>Email me the dates</span></button></div><p class="wwx-alert__err" role="alert"></p><p class="wwx-alert__fine">Free, from Rally Takes the Train, not the railroad. Unsubscribe anytime. <a href="/privacy">Privacy policy</a></p><p class="wwx-alert__ok" role="status" hidden></p></form></section>'''

# ---------------------------------------------------------------- engines and cars
ROSTER = [
 ('58', '0-6-0 steam switcher', 'Baldwin, 1907', 'on', 'In service', 'Built in Philadelphia for a Georgia railroad, then the U.S. Army, a Virginia short line and a Lynchburg paper mill. Donated in 1997, back in steam in 1998 and dedicated as the Veteran&rsquo;s Locomotive in 1999.'),
 ('98', '4-4-0 American steam', 'Alco, 1909', 'off', 'Out of service for its 1,472-day federal inspection', 'A Mississippi Central passenger engine, bought by the Marshall family in 1960 and running here from 1972. Off the line since 2017 while it is taken apart for inspection and repair.'),
 ('92', '2-6-0 Mogul steam', 'Canadian Locomotive Co., 1910', 'off', 'Awaiting restoration', 'The group&rsquo;s first steam locomotive, bought in 1959. It sits in the yard waiting for a large donation. Its sisters run at Strasburg and Middletown.'),
 ('8408', 'SW1 diesel', 'Electro-Motive, 1940', 'on', 'In service', 'Built for the B&amp;O and worked Wilmington&rsquo;s Wilsmere Yard and this branch until 1982, the only engine here that has spent its whole life in the valley. Back in B&amp;O blue after a $450,000 rebuild, in service again from May 26, 2016.'),
 ('114', 'SW1 diesel', 'Electro-Motive, 1940', 'on', 'In service', 'A Lehigh Valley switcher found stored on a siding in Snow Hill, Maryland, restored by volunteers and pulling passengers here since September 26, 1993.'),
 ('9115', 'S2 diesel', 'Alco, 1949', 'mid', 'Bought back in 2023', 'Once this railroad&rsquo;s No. 3, traded away in 1992 and bought back in B&amp;O paint for the heavier trains. Its page last said it was being readied for the trip to Delaware.'),
 ('4662', 'Doodlebug railcar', 'Pullman and Brill, 1929', 'on', 'In service', 'A Pennsylvania Railroad car that carries its own engines, 60 seats and a restroom. Named The Paul Revere in 1990 for the copper company grant that restored it, and the one car with air conditioning.'),
 ('410, 571, 581, 603', 'Boonton coaches', 'Pullman, 1914 and 1915', 'on', 'In service', 'Open-platform commuter cars from the Lackawanna&rsquo;s Boonton Branch in New Jersey, bought in the early 1960s, some for $700 each, and carrying passengers here since May 1966 on their original walkover seats.'),
 ('6795', 'Parlor car', 'Pullman, 1930', 'on', 'In service', 'A Lackawanna electric commuter car with a top speed of 67 mph, bought in 1991 and turned into the private party car.'),
]
roster = ''.join(f'<li class="wwx-eng wwx-eng--{st}"><p class="wwx-eng__n">{n}</p><div><h3>{k}<span>{bld}</span></h3><p class="wwx-eng__st">{lab}</p><p>{d}</p></div></li>' for n, k, bld, st, lab, d in ROSTER)
engines = f'''<section class="rtt-mp-sec wwx" id="engines" aria-labelledby="wwx-eng-h"><h2 id="wwx-eng-h">Who pulls your train</h2>
<p>Most trains go behind one of the diesels, and some behind steam engine 58 or in the Doodlebug. The railroad does not promise a particular engine ahead of time and can swap engines and coaches when it has to, so if steam matters to your family, call the office before you book.</p>
<ul class="wwx-roster" role="list">{roster}</ul>
<p class="wwx-small">Status as the railroad&rsquo;s equipment pages list it, read December 8, 2026.</p></section>'''

# ---------------------------------------------------------------- story: a real sequence, so years in order
TL = [
 ('1867', 'Chartered to carry the valley mills&rsquo; goods to the Port of Wilmington.'),
 ('1872', 'Opens October 19: three passenger trains and a mixed freight, six days a week, nearly 20 miles from downtown Wilmington to Landenberg, Pennsylvania.'),
 ('1877', 'Construction debts bring foreclosure. Reorganized as the Delaware Western, it does well hauling kaolin, vulcanized fiber, snuff, iron and coal.'),
 ('1880s', 'The Baltimore &amp; Ohio, through its Baltimore &amp; Philadelphia subsidiary, buys it as the Landenberg Branch, for a time its most profitable branch.'),
 ('1930', 'Passenger service ends on September 28. The branch is later cut back to Southwood and, in the late 1950s, to Hockessin.'),
 ('1966', 'Thomas C. Marshall Jr. and local rail fans, as Historic Red Clay Valley, lease the line on weekends and run steam trains from Greenbank to Mt. Cuba.'),
 ('1982', 'When the Chessie System moves to abandon the branch, the group raises the money and buys the last 10.2 miles in August.'),
 ('1999', 'Hurricane Floyd destroys two wooden bridges over the creek and damages eleven. Trains are back to Mt. Cuba on November 25, 2000.'),
 ('2003', 'On September 15 the remains of Tropical Storm Henri flood the creek, wash out six historic bridges and leave two miles of a ten-mile railroad.'),
 ('2007', 'June 30: the Royal Blue coaches roll into Hockessin behind engine 98 for the first time in almost four years.'),
]
story = f'''<section class="rtt-mp-sec wwx" id="story" aria-labelledby="wwx-story-h"><h2 id="wwx-story-h">A branch line its riders bought and rebuilt</h2>
<p>Plenty of tourist railroads run on borrowed track. This one belongs to the people who run it. Historic Red Clay Valley, a nonprofit, owns the railroad, and its members do the work: they are the managers, conductors, engineers and shop mechanics, and they sell the tickets and keep up the track. The gift shop at Greenbank is named for Bill Simpson, who grew up along the line and ran it as a volunteer for nearly 20 years.</p>
<ol class="wwx-tl" role="list">{"".join(f"<li><b>{y}</b><p>{t}</p></li>" for y, t in TL)}</ol>
<p>Each rebuilt bridge was made to stand up to the next flood, and trains ran on whatever track was open while the work went on. Today regular steam and diesel trains use the full line again, and the season runs from spring to the last days of December.</p></section>'''

# ---------------------------------------------------------------- kids
kids = '''<section class="rtt-mp-sec wwx" id="kids" aria-labelledby="wwx-kids-h"><h2 id="wwx-kids-h">Riding with kids</h2>
<p>An hour on a Christmas train is right for toddlers; the longer summer and fall trips suit kids who can sit still a little longer. A few things the railroad&rsquo;s own answers make clear:</p>
<dl class="wwx-kids">
<div><dt>Restrooms</dt><dd>Every coach and caboose has one, and so does Greenbank Station. The Mt. Cuba grove does not.</dd></div>
<div><dt>Snacks</dt><dd>Bring your own food and drinks aboard. The gift shop sells drinks and snacks, and food trucks come on some dates.</dd></div>
<div><dt>Warm and cool</dt><dd>Coaches are heated in cold months. They have no air conditioning, but the windows open. Only the Doodlebug is air conditioned.</dd></div>
<div><dt>Little ones</dt><dd>Under 2 ride free on the Santa train. On the Lights train a toddler can ride on a lap, and a car seat needs a free toddler seat.</dd></div>
<div><dt>What they will love</dt><dd>The rock cuts, where the stone wall slides past a few feet from the window, and the neighbors in Faulkland who wave from their yards.</dd></div>
<div><dt>Pets</dt><dd>Not allowed aboard. Service dogs are welcome.</dd></div>
</dl></section>'''

# ---------------------------------------------------------------- visit
visit = '''<section class="rtt-mp-sec wwx" id="visit" aria-labelledby="wwx-visit-h"><h2 id="wwx-visit-h">Getting to Greenbank Station</h2>
<div class="wwx-visit"><div class="wwx-addr"><p class="wwx-addr__n">Greenbank Station</p><p>2201 Newport Gap Pike<br>Wilmington, DE 19808</p><p class="wwx-addr__s">Free parking at the station</p><a class="wwx-btn wwx-btn--go" href="https://www.google.com/maps/search/?api=1&amp;query=Greenbank%20Station%2C%202201%20Newport%20Gap%20Pike%2C%20Wilmington%2C%20DE%2019808" target="_blank" rel="noopener">Directions<span class="rtt-sr"> to Greenbank Station (opens in a new tab)</span></a><a class="wwx-lnk" href="tel:+13029981930">Office (302) 998-1930</a></div>
<div><p>The station is on Delaware Route 41 North near Greenbank Park and Prices Corner, about 1,000 feet north of Route 2, Kirkwood Highway. From I-95, take Exit 5B to Route 141 North, then Exit 6B to Route 2 West, and turn right onto Route 41 North at the third light. The station is at the bottom of the hill on the right.</p>
<p>The railroad&rsquo;s Office and Education Center is a different place, at 1601 Railroad Avenue. You do not board there.</p></div></div>
<ol class="wwx-steps" role="list">
<li><b>When you book</b><span>Seats are assigned. To sit with another family, name them in the Seat With box, or ask at least 5 days ahead.</span></li>
<li><b>30 minutes before</b><span>Arrive. The station opens an hour before the first train of the day.</span></li>
<li><b>15 minutes before</b><span>Collect your paper tickets at the counter under your last name; they are not mailed or emailed. Boarding starts. Seats not claimed 5 minutes before departure can go to walk-ups.</span></li>
<li><b>Departure</b><span>The 12:30 train leaves at 12:30. It runs rain or shine.</span></li>
</ol>
<dl class="wwx-kids wwx-kids--two">
<div><dt>Changing plans</dt><dd>Call at least 48 hours before the day of your ride. The office is open Monday to Friday, 10 am to 4 pm, and closed on weekends and holidays, so plan the call on a weekday.</dd></div>
<div><dt>Wheelchairs</dt><dd>A lift boards wheelchairs into the coaches and parlor car, not the cabooses. Doorways are 24 inches wide, and there is no lift at Mt. Cuba or Hockessin.</dd></div>
<div><dt>Gift shop</dt><dd>Opens about an hour before the first daytime train on Fridays, Saturdays and Sundays, and for the Holiday Lights Express. Toys, whistles, engineer hats, ornaments and Thomas the Tank Engine things. No ATM and no cash back.</dd></div>
<div><dt>Station museum</dt><dd>The Red Clay Valley Visitor Center and Museum, in the old Yorklyn station, has been closed for new exhibits since April 1, 2024.</dd></div>
<div><dt>Cab rides</dt><dd>Adults 18 and up can ride in a locomotive cab for an extra charge, booked ahead by phone.</dd></div>
<div><dt>Questions</dt><dd>The ticket email is not read evenings or weekends, so ask early in the week.</dd></div>
</dl></section>'''

# ---------------------------------------------------------------- nearby (kept list; feeds the next-stop box)
near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', OLD).group(0)
near = re.sub(r'(<h2 id="nearby">)[\s\S]*?(<ul class="rtt-mp-near")', r'\1Make it a rail day</h2><p>Six miles up the road in Yorklyn, the <a href="/museums/marshall-steam-museum-at-auburn-heights-yorklyn-delaware">Marshall Steam Museum at Auburn Heights</a> has Stanley steam cars and a small coal-fired railroad. Across the Pennsylvania line, the <a href="/museums/west-chester-railroad-pennsylvania">West Chester Railroad</a> runs its own excursions, and Strasburg, with its railroad, the state railroad museum and the toy train museum, is a little over half an hour away.</p>\2', near)
near = near.replace('class="rtt-mp-sec rtt-rv"', 'class="rtt-mp-sec rtt-rv wwx-near"')

share = '''<aside class="wwx wwx-share" aria-labelledby="wwx-share-h" data-ke-skip><h2 id="wwx-share-h">Send this to whoever is coming along</h2><p>The December calendar, fares and what you pass on the way, in one link.</p><div class="wwx-share__b"><button type="button" class="wwx-btn wwx-btn--go" data-wwx-share="native" hidden>Share</button><button type="button" class="wwx-btn" data-wwx-share="copy">Copy link</button>''' + ''.join(f'<a class="wwx-chip" data-wwx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=\"_blank\" rel=\"noopener\""} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")]) + '</div></aside>'

src = '<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{NT}</a></li>' for u, t in [
 ('https://wwrr.com/route/', 'Wilmington &amp; Western: the route'), ('https://wwrr.com/history/', 'Wilmington &amp; Western: history'),
 ('https://wwrr.com/equipment/', 'Wilmington &amp; Western: steam, diesel, Doodlebug and passenger cars'), ('https://wwrr.com/greenbank-station/', 'Wilmington &amp; Western: Greenbank Station, gift shop and semaphore'),
 ('https://wwrr.com/directions/', 'Wilmington &amp; Western: directions'), ('https://wwrr.com/faqs/', 'Wilmington &amp; Western: Ask the Conductor'),
 ('https://fareharbor.com/embeds/book/wwrr/items/', 'The railroad&rsquo;s FareHarbor booking pages and calendars')]) + '</ul><p>Schedule, fares, equipment status and policies checked December 8, 2026.</p></details>'

FAQ = [
 ('What is the Wilmington &amp; Western Railroad schedule this week?', 'In December 2026 the Santa Claus Special runs December 12, 13, 19 and 20 at 12:30, 2:00 and 3:30 pm and on Christmas Eve from 10:30 am to 5:30 pm. The Holiday Lights Express runs most evenings at 5:30, 7:00 and 8:30 pm through December 31. The calendar near the top of this page shows each day; it was read from the railroad&rsquo;s booking calendar on December 8, 2026.'),
 ('Is there a Wilmington Christmas train?', f'Yes, two. The <a href="{XS}">Santa Claus Special</a> is a daytime hour with Santa greeting every child, and the <a href="{XL}">Holiday Lights Express</a> is an evening hour in coaches covered in lights. Both leave from Greenbank Station.'),
 ('How much is the Wilmington &amp; Western Santa train?', 'Coach is $29 for adults, $28 for seniors 60 and up and $25 for children 2 to 12; under 2 ride free. A private parlor car is $700.'),
 ('Does Santa ride the Holiday Lights Express?', 'No. Santa rides only the Santa Claus Special. On the weekends before Christmas both trains run the same day, so you can do Santa in the afternoon and lights after dark.'),
 ('Where do you board the Wilmington &amp; Western?', 'At Greenbank Station, 2201 Newport Gap Pike, Wilmington, on Route 41 north of Kirkwood Highway. Parking is free. The office on Railroad Avenue is not a boarding point.'),
 ('Is the Wilmington &amp; Western pulled by a steam engine?', 'Sometimes. Most trains go behind the 1940 diesels, and 1907 steam engine 58 and the 1929 Doodlebug run on some trips. Engine 98 has been out of service since 2017 for its federal inspection. Call the office if you want a steam day.'),
 ('How long is the train ride?', 'The Christmas trains are about an hour. Most other event trips are about an hour and a half, a few run two and a half hours, and the Hockessin Breakfast Special is three.'),
 ('Can you bring food on the train, and are there restrooms?', 'Yes to both. You can eat your own food aboard, and every coach and caboose has a restroom. There is none at the Mt. Cuba picnic grove.'),
 ('Can I cancel or change Wilmington &amp; Western tickets?', 'Only by calling the office at (302) 998-1930 at least 48 hours before the day of your ride. The office is closed on weekends and holidays, and tickets not claimed 5 minutes before departure cannot be refunded.'),
 ('Is there a train museum at Greenbank?', 'There is one, in the old Yorklyn station moved to Greenbank, but it has been closed for new exhibits since April 1, 2024. The station still has the gift shop and the restored semaphore signal, and the trains themselves are the museum.'),
 ('What do people say in Wilmington &amp; Western reviews?', 'The reviews the railroad quotes from Google and Tripadvisor keep coming back to the volunteers: friendly, happy to help, one rider said they even took a family photo. Others liked that the ride is just long enough, and that you can pack a lunch and make a day of it.'),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = f'<h2 id="faq">Wilmington &amp; Western Railroad: {len(FAQ)} questions riders ask</h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'

toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{t}</a></li>' for a, t in [
 ('schedule', 'December schedule and fares'), ('line', 'What you pass, Greenbank to Hockessin'), ('year', 'Trains the rest of the year and ticket alerts'),
 ('engines', 'Engines and coaches'), ('story', 'How the volunteers saved the line'), ('kids', 'Riding with kids'), ('visit', 'Getting to Greenbank Station'),
 ('nearby', 'Nearby train museums'), ('faq', 'Questions riders ask')]) + '</ol></nav>'

# ---------------------------------------------------------------- structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', OLD).group(1))
GB = {"@type": "TrainStation", "@id": U + "#greenbank", "name": "Greenbank Station", "address": {"@type": "PostalAddress", "streetAddress": "2201 Newport Gap Pike", "addressLocality": "Wilmington", "addressRegion": "DE", "postalCode": "19808", "addressCountry": "US"}, "geo": {"@type": "GeoCoordinates", "latitude": 39.73889, "longitude": -75.63222}, "publicAccess": True}
HOCK = {"@type": "Place", "name": "Hockessin, Delaware"}
CUBA = {"@type": "Place", "name": "Mt. Cuba Picnic Grove"}
def offer(lo, hi, pk, n): return {"@type": "AggregateOffer", "priceCurrency": "USD", "lowPrice": lo, "highPrice": hi, "offerCount": n, "url": FH(pk).replace('&amp;', '&'), "availability": "https://schema.org/InStock", "validThrough": "2026-12-31"}
trips = [
 {"@type": "TouristTrip", "@id": U + "#trip-santa", "name": "Santa Claus Special", "description": "About an hour round trip from Greenbank Station in heated antique coaches. Santa rides the train, greets every child with a treat and poses for photos. December 12, 13, 19, 20 and 24, 2026.", "touristType": ["Families with young children"], "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": {"@id": U + "#greenbank"}}]}, "offers": offer(0, 29, SANTA, 4), "provider": {"@id": U + "#operator"}, "subjectOf": {"@id": "https://www.rallytakesthetrain.com" + XS}},
 {"@type": "TouristTrip", "@id": U + "#trip-lights", "name": "Holiday Lights Express", "description": "An hour-long evening round trip from Greenbank Station in 100-year-old heated coaches covered in thousands of lights, past homes decorated along the line. Santa is not aboard. Evenings through December 31, 2026.", "touristType": ["Families"], "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": {"@id": U + "#greenbank"}}]}, "offers": offer(0, 20, LIGHTS, 4), "provider": {"@id": U + "#operator"}, "subjectOf": {"@id": "https://www.rallytakesthetrain.com" + XL}},
 {"@type": "TouristTrip", "@id": U + "#trip-hockessin", "name": "Greenbank to Hockessin", "description": "The full 10.2-mile line up the Red Clay Valley, through the Wooddale and Mt. Cuba rock cuts and over Red Clay Creek, with a 30-minute layover in downtown Hockessin on trips that run that far.", "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": {"@id": U + "#greenbank"}}, {"@type": "ListItem", "position": 2, "item": CUBA}, {"@type": "ListItem", "position": 3, "item": HOCK}]}, "provider": {"@id": U + "#operator"}},
]
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'Museum' in ts:
        n['description'] = "The Wilmington & Western Railroad is a heritage railroad owned and run by the volunteers of Historic Red Clay Valley, Inc., carrying passengers in 1914 Lackawanna coaches behind 1940 diesels, 1907 steam engine 58 or a 1929 Doodlebug railcar over 10.2 miles of the former Baltimore & Ohio Landenberg Branch, from Greenbank Station in Wilmington up the Red Clay Valley to Hockessin, Delaware."
        n['address'] = GB['address']; n['geo'] = GB['geo']
        n['hasMap'] = "https://www.google.com/maps/search/?api=1&query=Greenbank%20Station%2C%202201%20Newport%20Gap%20Pike%2C%20Wilmington%2C%20DE%2019808"
        n['telephone'] = "+1-302-998-1930"
        n['priceRange'] = "$18 to $29"; n['currenciesAccepted'] = "USD"; n['isAccessibleForFree'] = False
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "dayOfWeek": [f"https://schema.org/{d}" for d in ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]], "opens": "10:00", "closes": "16:00", "description": "Office and Education Center, 1601 Railroad Avenue (phone and ticket changes). Greenbank Station opens one hour before the first train on operating days."}]
        n['additionalProperty'] = [
         {"@type": "PropertyValue", "name": "Santa Claus Special fares, December 2026", "value": "Coach $29 adults 13 to 59, $28 seniors 60 and up, $25 children 2 to 12, under 2 free; private parlor car $700"},
         {"@type": "PropertyValue", "name": "Holiday Lights Express fares, December 2026", "value": "Coach $20 adults 13 to 59, $19 seniors 60 and up, $18 children 2 to 12, lap toddlers free; caboose $325 for 15 to 20 people; parlor car $600 for 20 to 40 people"},
         {"@type": "PropertyValue", "name": "Line", "value": "10.2 miles, Greenbank to Hockessin, owned by Historic Red Clay Valley since August 1982"},
         {"@type": "PropertyValue", "name": "Locomotives in service", "value": "0-6-0 steam No. 58 (Baldwin, 1907); SW1 diesels No. 8408 and No. 114 (EMC, 1940); Pennsylvania Railroad Doodlebug No. 4662 (1929)"},
         {"@type": "PropertyValue", "name": "Accessibility", "value": "Wheelchair lift at Greenbank into coaches and the parlor car, not cabooses; doorways 24 inches; no lift at Mt. Cuba or Hockessin"},
         {"@type": "PropertyValue", "name": "Checked", "value": "2026-12-08"}]
        n['amenityFeature'] = [{"@type": "LocationFeatureSpecification", "name": x, "value": True} for x in ["Train rides", "Free parking", "Restrooms on every coach", "Heated coaches in winter", "Gift shop", "Wheelchair lift", "Picnic grove stop", "Private caboose and parlor car rentals"]]
        n['containsPlace'] = [GB]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": x["@id"]}} for x in trips[:2]]
        n['foundingDate'] = "1867"
    if 'Organization' in ts and n.get('@id', '').endswith('#operator'):
        n['name'] = "Historic Red Clay Valley, Inc. (Wilmington & Western Railroad)"
        n['description'] = "Nonprofit owner and operator of the Wilmington & Western Railroad, running tourist trains from Greenbank since 1966 and owner of the line since 1982."
        n['address'] = {"@type": "PostalAddress", "streetAddress": "1601 Railroad Avenue", "addressLocality": "Wilmington", "addressRegion": "DE", "postalCode": "19808", "addressCountry": "US"}
        n['telephone'] = "+1-302-998-1930"
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#schedule .wwx-fare__t", "#line .wwx-stop__k"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Wilmington & Western Railroad, Wilmington and Western Railroad schedule, Wilmington Christmas train, Wilmington Santa train, Santa Claus Special, Holiday Lights Express, Greenbank Station, Red Clay Valley, Landenberg Branch, Hockessin train"
        n['headline'] = "Wilmington & Western Railroad: December schedule, Santa train, Holiday Lights and the ride up the Red Clay Valley"
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += trips
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

HERE = os.path.dirname(os.path.abspath(__file__))
CSS = open(os.path.join(HERE, SLUG + '.css')).read().strip()
JS = open(os.path.join(HERE, SLUG + '.js')).read().strip()
font = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bitter:ital,wght@0,500;0,700;0,800;1,500&amp;display=swap">'
NEW = (head + lede + '</div>\n<div class="rtt-post rtt-mu-page rtt-mp wwx-page">' + toc + schedule + line + year + engines + story + kids + visit + near + share + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-delaware">Back to train museums in Delaware</a></nav>' + LD + '</div>'
       + font + '<style id="wwx-css">' + CSS + '</style><script id="wwx-js">' + JS + '</script>')
open(OUT, 'w').write(NEW)
vis = re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW); vis = H.unescape(re.sub(r'<[^>]+>', ' ', vis))
bad = [w for w in ['—', '–', '!', 'magical', 'Magical', ' - '] if w in vis]
print('words', len(vis.split()), 'bytes', len(NEW), 'bad', bad)
