PUBLISH_AT = "2026-12-09T12:00:00-08:00"   # publish moment, Pacific (playbook section 8 step 10); the lead sets the real one
# Florida Railroad Museum guide to the Colebrookdale standard (Dec 9 2026, batch 7, museum agent F). Every edit is a
# find and replace on the stored post body (florida-railroad-museum-parrish.prev.html, the public ?format=json
# item.body stored part) that must match exactly as many times as given. Run:
#   python3 tools/museum-posts/florida-railroad-museum-parrish.model.py [publish moment]
# (writes the .html beside it)
#
# Research, December 9 2026. FareHarbor company frrm (a FareHarbor commission partner, worker/src/fhdn.js), every
# item's calendar for December 2026 to December 2027. North Pole Express: Coach 400247, Excursion 400246, First Class
# 400245, Private Caboose 400248, 23 departures from December 9 (5:15 pm only) to December 22 (5:15 and 7:15 pm). On
# December 9 Coach was open on 15 departures and First Class on 18; Excursion Class and every private caboose were sold
# out; the 5:15 pm trains on December 20, 21 and 22 were full in every class. Fares at checkout, December 9: Coach $37
# and $30.50 (December 10 and 17, 7:15 pm), $51 and $43 (December 16, 5:15 pm; December 22, 7:15 pm), $57 and $48
# (December 19, 7:15 pm); First Class $79.50 and $70 (December 10, 5:15 pm), $96.50 and $85 (December 12, 7:15 pm), $109
# and $96 (December 18, 5:15 pm); Car 250 table for 2 $165, $229, $259; Car 1204 booth for 4 $459, $519; Car 250 booth
# for 6 $689, $779. FareHarbor now sells open-window Car 821 as Coach. Willow Express (260375) weekends January 9 to
# June 27, 2027, 11 am and 2 pm, $23 and $19; Hobo Campfire Cookout (277075, 416705, 416931) Saturdays January 9 to 30,
# 5:30 pm, Hobo Class $28 and $23; Train Robbery (266137) April 24 and 25, 2027, 11 am and 2 pm, $26 and $20; Locomotive
# Rental (260376) weekends January 9 to June 27 (January 16, 17, 23, 31 and February 18 sold out).
# History: Kent Chetlain, "Railroad Chronology of Southwest Florida" (Manatee County Public Library System, 1992,
# MCHS-M-0015), page 13; frrm.org About, History, Passenger Rail Cars, Locomotives and North Pole Express pages.
# The founding year the old page gave (1982) is in none of these sources (other sites say 1981 or 1984), so it is cut.
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'florida-railroad-museum-parrish'
src = open(os.path.join(here, slug + '.prev.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else PUBLISH_AT

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:140])
    s = s.replace(old, new)

def faq(n, old, new, count=1):
    global s
    i = s.index(f'<details id="faq-{n}">'); j = s.index('</details>', i)
    blk = s[i:j]
    assert blk.count(old) == count, (n, blk.count(old), old[:80])
    s = s[:i] + blk.replace(old, new) + s[j:]

def faqld(n, old, new):
    global s
    key = f'#faq-{n}", "text": "'
    i = s.index(key) + len(key); j = s.index('"}', i)
    blk = s[i:j]
    assert blk.count(old) == 1, (n, blk.count(old), old[:80])
    s = s[:i] + blk.replace(old, new) + s[j:]

RIDE = '/christmas-train-rides/florida/north-pole-express-parrish'
TAGS = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FH_TAGS = TAGS.replace('&amp;', '&')
AVTAGS = '?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
FH = 'https://fareharbor.com/embeds/book/frrm/items/'
OUT = ' target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
NEW = '<span class="rtt-sr"> (opens in a new tab)</span>'
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the museum&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
CHRON = 'https://mymanatee.contentdm.oclc.org/digital/collection/p16681coll2/id/13275/'
PHOTO = 'https://www.frrm.org/wp-content/uploads/sites/4793/2021/07/138-RR-museum-on-Willow-RD-11-15-2022.jpg'

# 1. Header line and glance panel ---------------------------------------------------------------------------------
rep('Parrish, Florida &middot; Updated December 8, 2026 &middot;', 'Parrish, Florida &middot; Updated December 9, 2026 &middot;')
rep('<p class="rtt-mp-checked">Hours, prices and policies as the museum posts them, checked December 8, 2026.',
    '<p class="rtt-mp-checked">Hours, prices and policies as the museum posts them, checked December 9, 2026.')
rep('North Pole Express Coach from $36.50 a child;', 'North Pole Express Coach from $30.50 a child, depending on the evening;')
rep('<li>Founded in 1982</li>', '<li>Weekend trains since 1992</li>')

# 2. Christmas section: a numeral that does not go stale, projected prices, live pricing, the ride page by name -------
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>23</b><span>trains left</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-north-pole-express"><div class="amx-trip__n"><b>45</b><span>minutes to the North Pole</span></div>')
rep('<p>On the evening of December 8, 17 of the 23 remaining trains still had at least one class open. Coach was open on 13 departures, First Class on 15, Excursion Class on just one, and every private caboose for 2026 was gone. The early trains go first: the 5:15 pm on December 12 and on every evening from December 18 to 22 was already full in all classes, so families with toddlers who want to be home by 9 should look at December 9 to 11, 13, 16 and 17.',
    '<p>When we read the museum&rsquo;s calendars on December 9, every evening through December 22 still had seats in at least one class: Coach on 15 of the 23 departures and First Class on 18, while Excursion Class and every private caboose were sold out for 2026. The early trains go first: on December 20, 21 and 22 the 5:15 pm train was full in every class, so families with toddlers who want to be home by 9 should look at the early trains from December 9 to 19.')
rep('<p class="amx-trip__fare">Read at checkout on December 8, 2026, before the service fee: Coach $43 ages 12 and up and $36.50 ages 1 to 11; First Class coach seats $79.50 and $70 on Thursday December 10; Excursion Class $83 and $68 on Saturday December 12. Car 250 tables for two $165, Car 1204 booths for four $459, Car 250 booths for six $689. Under 1 free on a lap. Prices move by date and departure.</p>',
    '<p class="amx-trip__fare"><b>$30.50 to $109</b> projected price a seat: Coach $37 to $57 ages 12 and up and $30.50 to $48 ages 1 to 11; First Class $79.50 to $109 and $70 to $96; First Class tables and booths $165 to $779 for the whole table. Under 1 free on a lap. Prices move by date and departure, and a service fee is added. Select a button below to see live pricing.</p>')
rep(f'<a class="amx-btn amx-btn--go" href="{FH}400247/calendar/2026/12/{AVTAGS}"{OUT} data-amx-book="coach">Coach Class dates{NEW}</a><a class="amx-btn" href="{FH}400245/calendar/2026/12/{AVTAGS}"{OUT} data-amx-book="first">First Class dates{NEW}</a><a class="amx-btn" href="{RIDE}">Our North Pole Express guide</a>',
    f'<a class="amx-btn amx-btn--go" href="{FH}400247/{TAGS}"{OUT} data-amx-book="coach">Coach Class: see live pricing{NEW}</a><a class="amx-btn" href="{FH}400245/{TAGS}"{OUT} data-amx-book="first">First Class: see live pricing{NEW}</a><a class="amx-link" href="{RIDE}">North Pole Express in Parrish: our full guide</a>')

# The evening-by-evening board, rebuilt from the December 9 calendars; no seat counts (they go stale within hours)
BOARD = {  # departure: (Coach availability, First Class availability), 0 = sold out; Excursion Class sold out on all
    '2026-12-09T17:15': (2137436977, 2132095002),
    '2026-12-10T17:15': (2137436979, 2132095018), '2026-12-10T19:15': (2137436980, 2132095025),
    '2026-12-11T17:15': (0, 2132095033), '2026-12-11T19:15': (0, 2132095041),
    '2026-12-12T17:15': (2137436983, 0), '2026-12-12T19:15': (2137436984, 2132095056),
    '2026-12-13T17:15': (2137436985, 0), '2026-12-13T19:15': (2137436986, 2132095073),
    '2026-12-16T17:15': (2137436987, 2132095081), '2026-12-16T19:15': (2137436988, 2132095088),
    '2026-12-17T17:15': (0, 2132095096), '2026-12-17T19:15': (2137436990, 2132095103),
    '2026-12-18T17:15': (0, 2132095111), '2026-12-18T19:15': (2137436992, 2132095117),
    '2026-12-19T17:15': (0, 2132095125), '2026-12-19T19:15': (2137436994, 2132095133),
    '2026-12-20T17:15': (0, 0), '2026-12-20T19:15': (2137436996, 2132095150),
    '2026-12-21T17:15': (0, 0), '2026-12-21T19:15': (2137436998, 2137419872),
    '2026-12-22T17:15': (0, 0), '2026-12-22T19:15': (2137437000, 2137419874),
}
WD = {9: 'Wed', 10: 'Thu', 11: 'Fri', 12: 'Sat', 13: 'Sun', 16: 'Wed', 17: 'Thu', 18: 'Fri', 19: 'Sat', 20: 'Sun', 21: 'Mon', 22: 'Tue'}
def chip(item, av, cls, label, d, hh):
    if not av:
        return f'<span class="frx-s frx-full"><s>{label}</s><span class="rtt-sr"> sold out</span></span>'
    return f'<a class="amx-chip frx-open" href="{FH}{item}/availability/{av}/book/{AVTAGS}"{OUT} data-amx-book="npe-{cls}-{d:02d}-{hh}">{label}{NEW}</a>'
days = {}
for k, (c, f) in BOARD.items():
    days.setdefault(int(k[8:10]), []).append((k[11:16], c, f))
lis = []
for d, deps in days.items():
    groups = ''
    for hm, c, f in deps:
        hh = hm[:2]
        groups += (f'<span class="frx-g"><b class="frx-t">{"5:15 pm" if hh == "17" else "7:15 pm"}</b>'
                   + chip(400247, c, 'coach', 'Coach', d, hh) + chip(400246, 0, 'excursion', 'Excursion', d, hh)
                   + chip(400245, f, 'first', 'First', d, hh) + '</span>')
    lis.append(f'<li><b>{WD[d]}, Dec {d}</b><span>{groups}</span></li>')
i = s.index('<ul class="amx-cal frx-board" role="list">'); j = s.index('</ul>', i) + 5
s = s[:i] + '<ul class="amx-cal frx-board" role="list">' + ''.join(lis) + '</ul>' + s[j:]
rep('<p>This is the museum&rsquo;s FareHarbor calendar for each class as it stood on December 8, 2026. A struck-out class was sold out at that moment; an open one links to that exact train. Counts move hourly in December, so read them as a hint.</p>',
    '<p>This is the museum&rsquo;s FareHarbor calendar for each class as it stood on December 9, 2026. A struck-out class was sold out at that moment; an open one links to that exact train. Seats come and go hourly in December, so read it as a hint and check the live calendar.</p>')
rep('<p class="frx-leg"><span class="amx-chip frx-open">Coach</span> seats open in that class; tap to book that exact train &middot; <span class="amx-chip frx-open">First <small>1 left</small></span> the museum&rsquo;s calendar showed a low count at that moment &middot; <span class="frx-s frx-full"><s>Excursion</s></span> sold out when we looked</p>',
    '<p class="frx-leg"><span class="amx-chip frx-open">Coach</span> seats open in that class when we looked; tap to book that exact train &middot; <span class="frx-s frx-full"><s>Excursion</s></span> sold out when we looked</p>')

# Classes: FareHarbor now sells open-window car 821 as Coach; Excursion Class is sold out
rep('<h3>Coach</h3><p>The open-air cars: 6324, a 1962 Union Pacific baggage car that later hauled Ringling elephants for about 25 years, and 86902, a former trailer flatcar with long wooden benches facing inward and two wheelchair spaces. Your ticket reserves space in a car; seats are first come at boarding.',
    '<h3>Coach</h3><p>Sold car by car: the open-air cars 6324, a 1962 Union Pacific baggage car that later hauled Ringling elephants for about 25 years, 86902, a former trailer flatcar with long wooden benches facing inward and two wheelchair spaces, and gondola 91982, or the open-window 1926 Seaboard coach 821. Your ticket reserves space in a car; seats are first come at boarding.')
rep('<h3>Excursion Class</h3><p>Assigned seats in an enclosed coach. Depending on the car you may get adjustable windows, as in Seaboard 821, or climate control. Only a handful of seats remained.</p>',
    '<h3>Excursion Class</h3><p>Assigned seats; depending on the car, open windows or a fully enclosed, climate-controlled interior. Every Excursion Class seat for 2026 was sold by December 9.</p>')
rep('<p class="amx-note">Dates, times and class status from the museum&rsquo;s FareHarbor calendars; fares from its FareHarbor checkout; the timetable, inclusions, classes and rules from frrm.org/north-pole-express; all read December 8, 2026. The museum&rsquo;s page gives the ride as about 45 minutes, while older booking notes still say 35. Booking buttons open the museum&rsquo;s own checkout, and Rally earns a small commission at no cost to you.</p>',
    '<p>Dates, times and class status from the museum&rsquo;s FareHarbor calendars; fares from its FareHarbor checkout on December 9, 2026; the timetable, inclusions, classes and rules from frrm.org/north-pole-express, read December 8 and 9, 2026. The museum&rsquo;s page gives the ride as about 45 minutes, while its booking notes still say 35.</p>\n' + DISC)

# 3. History: the county library's chronology behind the hook; no founding year the sources do not give --------------
rep('data-teaser="Two rival railroads laid track side by side for sixty years, and the Parrish branch was abandoned in 1986."',
    'data-teaser="Built in 1902 as coastal Manatee County&rsquo;s first link to the rest of the country, kept by a power company and run by volunteers since 1992."')
rep('<p>When the Seaboard Air Line built south through Manatee County in the early 1900s, it was racing Henry Plant&rsquo;s system, soon the Atlantic Coast Line, for the citrus and phosphate traffic of the Gulf Coast. The two companies spent sixty years laying track beside each other, until they merged in 1967. After that the region had two railroads where one would do, and the old Seaboard branch through Parrish was downgraded, then abandoned in 1986.</p>\n<p>A group founded in 1982 as the Florida Gulf Coast Railroad Museum had a different idea for it. Instead of collecting cars to look at, it set out to run them, so visitors could hear and feel Florida railroading as it was in the 1940s and 1950s.',
    '<p>In 1902 the Seaboard Air Line&rsquo;s subsidiary, the United States &amp; West Indies Railroad &amp; Steamship Co., built the first rail line to link coastal Manatee County to the rest of the nation. Capt. C.H. Davis of Alabama ran the job, extending the track from Durant and Turkey Creek in Hillsborough County through Parrish and Ellenton to Palmetto, then across the first bridge over the lower Manatee River. The Seaboard was the rival of Henry Plant&rsquo;s railroads, which the Atlantic Coast Line bought that same year; both absorbed short lines until their tracks intertwined across the region, and on July 1, 1967 they merged into the Seaboard Coast Line, which set about removing duplicate track. The old Seaboard branch through Parrish was downgraded, then abandoned in 1986.</p>\n'
    '<p>It was not torn up. When CSX sold its Parrish subdivision in 1987, Florida Power &amp; Light bought the right of way from the county line through Parrish and Ellenton to keep a rail link to its generating plant east of Parrish. In 1991 the Florida Gulf Coast Railroad Museum of Tampa signed a lease to run weekend and holiday trains from Parrish to Willow, at the Manatee and Hillsborough county line, and after the power company had the track reconditioned, the all-volunteer museum began its weekend trips in 1992. Nearly 40,000 people rode that first year. Instead of collecting cars to look at, the museum set out to run them, so visitors could hear and feel Florida railroading as it was in the 1940s and 1950s.')
rep('<li><b>Early 1900s</b><span>One of those branches becomes the first railroad through Manatee County, the track the museum runs on today.</span></li>',
    '<li><b>1902</b><span>The Seaboard&rsquo;s United States &amp; West Indies Railroad &amp; Steamship Co. lays the line from Durant through Parrish and Ellenton to Palmetto, the track the museum runs on today.</span></li>')
rep('<li><b>1982</b><span>The Florida Gulf Coast Railroad Museum is founded to preserve the state&rsquo;s railroad history. Brooklyn tank engine BEDT 12 arrives that year.</span></li><li><b>1986</b><span>The line between Parrish and Willow is abandoned by the railroad, and the museum begins running its own trains over it.</span></li>',
    '<li><b>1982</b><span>Dr. Ed Ryan donates Brooklyn tank engine BEDT 12, a 1919 Porter, to the museum.</span></li><li><b>1986</b><span>The line through Parrish is abandoned by the railroad.</span></li><li><b>1987</b><span>CSX sells its Parrish subdivision; Florida Power &amp; Light buys the track through Parrish to keep a rail link to its generating plant.</span></li><li><b>1991</b><span>The Florida Gulf Coast Railroad Museum of Tampa signs a lease to run trains from Parrish to Willow.</span></li><li><b>1992</b><span>The all-volunteer museum&rsquo;s weekend trains begin, and nearly 40,000 people ride the first year.</span></li>')
rep('<p class="amx-note">History from the museum&rsquo;s About, History, Locomotives and Passenger Rail Cars pages, read December 8, 2026, and the facts on our earlier version of this page.</p>',
    f'<p class="amx-note">History from the museum&rsquo;s About, History, Locomotives and Passenger Rail Cars pages, read December 8 and 9, 2026; the 1902 to 1992 story of the line from Kent Chetlain&rsquo;s <a href="{CHRON}" target="_blank" rel="noopener">Railroad Chronology of Southwest Florida<span class="rtt-sr"> (opens in a new tab)</span></a>, Manatee County Public Library System, 1992; and the facts on our earlier version of this page.</p>')
rep('it runs over the first rail line ever built through Manatee County, a Seaboard Air Line route from the early 1900s that would otherwise have been lost after its 1986 abandonment.</p>',
    'it runs over the first rail line ever built through Manatee County, a Seaboard Air Line route from 1902 that a power company kept after its 1986 abandonment and volunteers have run since 1992.</p>')

# 4. The rest of the year: projected price lines, live pricing, the robbery's new dates, the fare table --------------
rep('<p class="amx-trip__k">Saturdays and Sundays from January 9, 2027, at 11 am and 2 pm; about 1.5 hours; rain or shine</p>',
    '<p class="amx-trip__k">Saturdays and Sundays from January 9, 2027 (dates posted through June 27), at 11 am and 2 pm; about 1.5 hours; rain or shine</p>')
rep('<p class="amx-trip__fare">$23 ages 12 and up, $19 ages 3 to 11, read at checkout December 8, 2026. Annual Pass members ride free.</p>',
    '<p class="amx-trip__fare"><b>$19 to $23</b> projected price: ages 12 and up $23, ages 3 to 11 $19. Annual Pass members ride free. Select the button below to see live pricing.</p>')
rep(f'<a class="amx-btn amx-btn--go" href="{FH}260375/calendar/2027/01/{AVTAGS}"{OUT} data-amx-book="willow">Willow Express dates{NEW}</a>',
    f'<a class="amx-btn amx-btn--go" href="{FH}260375/{TAGS}"{OUT} data-amx-book="willow">See live pricing{NEW}</a>')
rep('Party Caboose option seats 16. Children under 3 ride free on a lap.</p>',
    'Party Caboose option seats 16. Children under 3 ride free on a lap.</p><p class="amx-trip__fare"><b>$23 to $28</b> projected price in Hobo Class: ages 12 and up $28, ages 3 to 11 $23. Select the button below to see live pricing.</p>')
rep(f'<a class="amx-btn" href="{FH}277075/calendar/2027/01/{AVTAGS}"{OUT} data-amx-book="hobo">Hobo Cookout dates{NEW}</a>',
    f'<a class="amx-btn amx-btn--go" href="{FH}277075/{TAGS}"{OUT} data-amx-book="hobo">See live pricing{NEW}</a>')
rep('<p class="amx-trip__k">Select weekends; dates not posted yet; ages 3 and up</p>',
    '<p class="amx-trip__k">Saturday and Sunday, April 24 and 25, 2027, at 11 am and 2 pm; ages 3 and up</p>')
rep('A staged Old West holdup that small kids find thrilling rather than scary.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="robbery">Email me when dates post</button></div>',
    f'A staged Old West holdup that small kids find thrilling rather than scary.</p><p class="amx-trip__fare"><b>$20 to $26</b> projected price: ages 12 and up $26, ages 3 to 11 $20. Select the button below to see live pricing.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{FH}266137/{TAGS}"{OUT} data-amx-book="robbery">See live pricing{NEW}</a></div>')
rep('Several January and February dates were open on December 8.</li>',
    'On December 9 rentals were posted for weekends from January 9 to June 27, 2027, and several January dates were already sold out.</li>')
FARES = ('<h3 class="amx-h3" id="fares-h">Every fare we could read</h3>\n'
    '<div class="amx-tbl" id="fares" tabindex="0" role="region" aria-labelledby="fares-h"><table><caption class="rtt-sr">Florida Railroad Museum fares read at FareHarbor checkout on December 9, 2026</caption>'
    '<thead><tr><th scope="col">Train and class</th><th scope="col">Ages 12 and up</th><th scope="col">Children</th><th scope="col">Notes</th></tr></thead><tbody>'
    '<tr><th scope="row">North Pole Express, Coach</th><td>$37 to $57</td><td>$30.50 to $48</td><td>Children 1 to 11; open-air and open-window cars; by date and departure</td></tr>'
    '<tr><th scope="row">North Pole Express, First Class seat</th><td>$79.50 to $109</td><td>$70 to $96</td><td>Children 1 to 11; assigned seats in climate-controlled cars, snacks on the way out</td></tr>'
    '<tr><th scope="row">North Pole Express, First Class table or booth</th><td>$165 to $259</td><td>At the table</td><td>Table for two; booth for four $459 to $519, booth for six $689 to $779; one ticket books the whole table</td></tr>'
    '<tr><th scope="row">North Pole Express, Excursion Class and private caboose</th><td>Sold out</td><td>Sold out</td><td>Every 2026 seat sold by December 9</td></tr>'
    '<tr><th scope="row">Willow Express</th><td>$23</td><td>$19</td><td>Children 3 to 11; Annual Pass members ride free</td></tr>'
    '<tr><th scope="row">Hobo Campfire Cookout, Hobo Class</th><td>$28</td><td>$23</td><td>Children 3 to 11; under 3 free on a lap</td></tr>'
    '<tr><th scope="row">Train Robbery Experience</th><td>$26</td><td>$20</td><td>Children 3 to 11; April 24 and 25, 2027</td></tr>'
    '</tbody></table></div>\n'
    '<p>Babies under 1 ride the North Pole Express free on a lap. A service fee is added to online and phone orders. Prices are what FareHarbor showed for the dates we read; the buttons show the live price for your date.</p>\n')
rep('<p class="amx-note">Trips, ages and lengths from frrm.org train ride pages and the museum&rsquo;s FareHarbor listings; January dates from its FareHarbor calendars; Thomas dates from frrm.org/day-out-with-thomas; read December 8, 2026. Willow Express is the only regular trip whose 2027 fare we could read.</p></section>',
    FARES + '<p>Trips, ages and lengths from frrm.org train ride pages and the museum&rsquo;s FareHarbor listings; 2027 dates and fares from its FareHarbor calendars and checkout, read December 9, 2026; Thomas dates from frrm.org/day-out-with-thomas, read December 8, 2026.</p>\n' + DISC + '</section>')
rep('<li><b>Spring and summer</b><span>Willow Express weekends, Train Robbery, re-enactments and murder mystery dinners as they are scheduled</span></li>',
    '<li><b>Spring and summer</b><span>Willow Express weekends through June; the Train Robbery Experience on April 24 and 25, 2027; re-enactments and murder mystery dinners as they are scheduled</span></li>')

# 5. FAQ (visible answers and the FAQPage text) ------------------------------------------------------------------
OLD1 = 'On December 8, 2026, 17 of the 23 remaining trains had seats in at least one class: Coach on 13 departures, First Class on 15, Excursion Class on one; the 5:15 pm trains on December 12 and 18 to 22 were full, and every private caboose was sold out.'
NEW1 = 'On December 9, 2026, every evening through December 22 had seats in at least one class: Coach on 15 of the 23 departures and First Class on 18; the 5:15 pm trains on December 20, 21 and 22 were full, and Excursion Class and every private caboose were sold out.'
faq(1, 'Not completely. ' + OLD1, f'Not completely. ' + NEW1.replace('every evening', f'every <a href="{RIDE}">North Pole Express</a> evening', 1))
faqld(1, OLD1, NEW1)
OLD2 = 'At checkout on December 8, 2026: Coach $43 ages 12 and up and $36.50 ages 1 to 11; First Class coach seats $79.50 and $70 on December 10; Excursion Class $83 and $68 on December 12; a table for two $165, a booth for four $459 and a booth for six $689. A service fee is added, and babies under 1 ride free on a lap.'
NEW2 = 'At checkout on December 9, 2026: Coach $37 to $57 for ages 12 and up and $30.50 to $48 for ages 1 to 11; First Class seats $79.50 to $109 and $70 to $96; a table for two $165 to $259, a booth for four $459 to $519 and a booth for six $689 to $779. Excursion Class and the private cabooses were sold out. A service fee is added, and babies under 1 ride free on a lap.'
faq(2, OLD2, NEW2 + ' The <a href="#fares">fare table</a> has every fare we read.')
faqld(2, OLD2, NEW2)
faq(4, 'the Florida Railroad Museum\'s own North Pole Express in Parrish,', f'the Florida Railroad Museum\'s own <a href="{RIDE}">North Pole Express in Parrish</a>,')
faq(5, 'Excursion Class has assigned seats in an enclosed car;', 'Excursion Class has assigned seats (sold out for 2026);')
faqld(5, 'Excursion Class has assigned seats in an enclosed car;', 'Excursion Class has assigned seats (sold out for 2026);')
OLD8 = 'was $23 for ages 12 and up and $19 for ages 3 to 11 at checkout on December 8, 2026, plus a service fee.'
NEW8 = 'was $23 for ages 12 and up and $19 for ages 3 to 11 at checkout on December 9, 2026, plus a service fee.'
faq(8, OLD8 + ' Annual Pass members ride it free. Special events are priced separately.</p>', NEW8 + ' Annual Pass members ride it free. Special events are priced separately; the <a href="#fares">fare table</a> has each one we could read.</p>')
faqld(8, OLD8, NEW8)
OLD9 = 'Willow Express trains return on Saturday, January 9, 2027, and run Saturdays and Sundays at 11 am and 2 pm,'
NEW9 = 'Willow Express trains return on Saturday, January 9, 2027, and run Saturdays and Sundays at 11 am and 2 pm (dates are posted through June 27),'
faq(9, 'The last North Pole Express is December 22, 2026.', f'The last <a href="{RIDE}">North Pole Express</a> is December 22, 2026.')
faq(9, OLD9, NEW9); faqld(9, OLD9, NEW9)
OLD11 = 'Day Out with Thomas in March, and, as dates post, the Train Robbery Experience, Murder Mystery Dinner Show,'
NEW11 = 'Day Out with Thomas in March, the Train Robbery Experience on April 24 and 25, 2027, and, as dates post, the Murder Mystery Dinner Show,'
faq(11, OLD11, NEW11); faqld(11, OLD11, NEW11)
faq(12, 'Dinner train dates were not posted on December 8, 2026.', 'Dinner train dates were not posted on December 9, 2026.')
faqld(12, 'Dinner train dates were not posted on December 8, 2026.', 'Dinner train dates were not posted on December 9, 2026.')
OLD20 = 'In 1982, as the Florida Gulf Coast Railroad Museum, to preserve Florida\'s railroad history and operate it as it was in the 1940s and 1950s.'
NEW20 = 'It began as the Florida Gulf Coast Railroad Museum, to preserve Florida\'s railroad history and operate it as it was in the 1940s and 1950s. It signed a lease to run trains from Parrish to Willow in 1991, and its weekend trains began in 1992.'
faq(20, OLD20, NEW20); faqld(20, OLD20, NEW20)

# 6. Structured data: fares as read, commission tags, a railroad photo, no founding year, the publish date ------------
rep('"description": "The Florida Railroad Museum, founded in 1982 as the Florida Gulf Coast Railroad Museum, is a volunteer-run',
    '"description": "The Florida Railroad Museum, founded as the Florida Gulf Coast Railroad Museum, is a volunteer-run')
rep('"priceRange": "Willow Express $19 to $23; North Pole Express from $36.50"', '"priceRange": "Willow Express $19 to $23; North Pole Express from $30.50"')
def offer(name, price, item, avail='LimitedAvailability'):
    return {"@type": "Offer", "name": name, "price": price, "priceCurrency": "USD", "url": FH + item + '/' + FH_TAGS, "availability": "https://schema.org/" + avail}
NPE_OFFERS = [
    offer("Coach, ages 12 and up (December 10 and 17, 7:15 pm)", 37, '400247'), offer("Coach, ages 1 to 11 (December 10 and 17, 7:15 pm)", 30.5, '400247'),
    offer("Coach, ages 12 and up (December 19, 7:15 pm)", 57, '400247'), offer("Coach, ages 1 to 11 (December 19, 7:15 pm)", 48, '400247'),
    offer("First Class coach seat, ages 12 and up (December 10, 5:15 pm)", 79.5, '400245'), offer("First Class coach seat, ages 1 to 11 (December 10, 5:15 pm)", 70, '400245'),
    offer("First Class coach seat, ages 12 and up (December 18, 5:15 pm)", 109, '400245'), offer("First Class coach seat, ages 1 to 11 (December 18, 5:15 pm)", 96, '400245'),
    offer("First Class table for two, Car 250 (December 10)", 165, '400245'), offer("First Class table for two, Car 250 (December 18)", 259, '400245'),
    offer("First Class booth for four, Car 1204 (December 10)", 459, '400245'), offer("First Class booth for four, Car 1204 (December 18)", 519, '400245'),
    offer("First Class booth for six, Car 250 (December 10)", 689, '400245'), offer("First Class booth for six, Car 250 (December 18)", 779, '400245'),
]
i = s.index('"@id": "https://www.rallytakesthetrain.com/museums/florida-railroad-museum-parrish#trip-north-pole-express"')
a = s.index('"offers": [', i); b = s.index(']}', a) + 1
s = s[:a] + '"offers": ' + json.dumps(NPE_OFFERS) + s[b:]
rep('"url": "https://fareharbor.com/embeds/book/frrm/items/260375/"', '"url": "https://fareharbor.com/embeds/book/frrm/items/260375/' + FH_TAGS + '"', 2)
IMG = '"url": "https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_1200/Rally_Takes_The_Train_Page_4.png", "width": 1200, "height": 1200, "caption": "Watercolor from Rally Takes the Train: Dad gives Rally the corgi a boost up the big train stairs"'
rep(IMG, f'"url": "{PHOTO}", "width": 3240, "height": 2160, "caption": "The North Pole Express lit for Christmas at the Florida Railroad Museum. Photo: Florida Railroad Museum"', 2)
rep('"thumbnailUrl": "https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_1200/Rally_Takes_The_Train_Page_4.png"', f'"thumbnailUrl": "{PHOTO}"')
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"', f'"datePublished": "{PUB}", "dateModified": "{PUB}"')

# 7. Sources ------------------------------------------------------------------------------------------------------
rep('<li>Florida Railroad Museum booking calendars and checkout on FareHarbor (dates, class status, fares), read December 8, 2026</li>',
    f'<li><a href="{CHRON}" target="_blank" rel="noopener">Kent Chetlain, Railroad Chronology of Southwest Florida, Manatee County Public Library System, 1992<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li>Florida Railroad Museum booking calendars and checkout on FareHarbor (dates, class status, fares), read December 8 and 9, 2026</li>')
rep('Dates, times, prices, policies and history come from the museum&rsquo;s own website and FareHarbor booking pages, read December 8, 2026, plus facts kept from our October 2026 version, which also drew on Wikipedia for history.',
    'Dates, times, prices, policies and history come from the museum&rsquo;s own website and FareHarbor booking pages, read December 8 and 9, 2026, and the Manatee County Public Library&rsquo;s railroad chronology, plus facts kept from our October 2026 version, which also drew on Wikipedia for history.')

# 8. Accessibility: breadcrumb contrast (9c) and 24px link buttons ------------------------------------------------
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}.rtt-post.rtt-post.amx-page .amx-trip__act a.amx-link{display:inline-flex;align-items:center;min-height:24px}.rtt-post.rtt-post.amx-page .frx-s{color:#5f554f!important;border-color:#8a7f75!important}.rtt-post.rtt-post.amx-page #fares td:last-child{white-space:normal;min-width:200px}</style><nav class="rtt-mp-crumb"')

# Checks -------------------------------------------------------------------------------------------------------
for m in re.finditer(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', s):
    json.loads(m.group(1))
for u in re.findall(r'https://fareharbor\.com/[^"\s<\\]*', s):
    assert 'asn-ref=rallytakesthetrain-usd' in u and re.search(r'(\?|&|&amp;)ref=rallytakesthetrain-usd', u), 'untagged ' + u
assert 'Rally_Takes_The_Train_Page_' not in s, 'Rally book art'
assert not re.search(r'<b>\d+</b><span>[^<]*\b(left|remaining)\b', s), 'stale count numeral'
assert '<small>' not in s.split('frx-board')[1].split('</ul>')[0], 'seat counts on the board'

def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
assert '$' not in re.sub(r'<b>\$[^<]*</b>', '', ''.join(re.findall(r'<h[1-3][^>]*>[\s\S]*?</h[1-3]>', s))), 'price in a heading'
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest(), len(src))
print('new ', hashlib.sha256(s.encode()).hexdigest(), len(s))
