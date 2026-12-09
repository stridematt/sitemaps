PUBLISH_AT = "2026-12-09T11:19:00-08:00"   # publish moment, Pacific (playbook section 8, step 10); the lead sets it
# Leadville, Colorado & Southern Railroad guide to the Colebrookdale standard (Dec 9 2026, batch 8, museum agent A). Every
# edit is a find and replace on the stored post body (leadville-colorado-and-southern-railroad.prev.html, built from the
# public ?format=json item.body stored part) that must match exactly as many times as given. Run:
# python3 tools/museum-posts/leadville-colorado-and-southern-railroad.model.py [publish moment]
# (writes the .html beside it)
#
# Research, December 9 2026. FareHarbor company leadvillerailroad (FHDN commission item 632884 for the Holiday Express):
# calendar API for every item, December 2026 to October 2027. Holiday Express (632884): departures December 9 to January
# 11 exactly as the ride data has them; sold out (is_sold_out): every train on December 23 (10:30, 13:30, 16:30, 19:15),
# December 21 at 16:30, December 22 at 13:30 and 16:30, December 26 at 10:30, 13:30 and 16:30. Book pages for December 12
# and 27 at 1:30 pm: Lounge Car $90 ($98.10 with fees), 1007 Coach $80 ($87.50), Holiday Coach $65 ($71.60), children 3
# and under on a lap free; the same on both dates. Winter Express (633308): 1:30 pm, January 14 to April 3, 2027; Lounge
# $90 ($98.10), 1007 Coach $80 ($87.50). Summer Train Ride (633356): May 29 to August 31, 2027, 2 pm daily and 10 am most
# days from June 12; coach $60 ages 13+ ($66.30), $40 ages 4 to 12 ($45.10), Lounge $90 ($98.10), caboose for the party
# $220 ($233.20), engine for the second half $128 ($135.68), dogs $15. Fall Train Rides (633447): September 2027, 2 pm
# daily and 10 am Fridays to Sundays; same fares as summer. Oktoberfest (633449): October 1 to 10, 16, 17, 23, 24, 30, 31,
# 2027; coach as above, caboose $195 ($206.70), engine $125 ($132.50). Sweetheart Train (633315): February 13 to 15 at
# 1:30 and 4:30, Lounge only $90 ($98.10). St. Patrick's Day (633347) March 17 and Easter Express (633354) March 28, 1:30
# pm: Lounge $98.10, 1007 Coach $84.80 with fees. Devils Tail BBQ Special (633355): July 3, September 3 and 10 at 5:30 pm,
# $98 ($106.58) ages 13+, $74 ($81.14) ages 4 to 12. The railroad's car page still says the caboose is $185.
# leadvillerailroad.com (History, FAQ, schedule, Holiday Express, car types, lounge cars, winter seating, directions,
# parking, special events, Oktoberfest, St. Patrick's, Sweetheart, Easter, BBQ pages) read the same day. History beyond the
# railroad's page: Colorado Encyclopedia, "Leadville" and "Climax Molybdenum Mine". Wikipedia is no longer a source (Matt,
# Dec 9): the Union Pacific line, the "borrows the name" answer, and facts the railroad's site no longer supports (views of
# Fremont Pass, 100 miles from Denver, 300 days of sun, eight museums, zipline and rafting packages, a 37th season, a
# climb of about 1,000 feet) were re-sourced or cut.
import hashlib, html as H, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'leadville-colorado-and-southern-railroad'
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

RIDE = '/christmas-train-rides/colorado/holiday-express-leadville'
TAIL = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FH = lambda pk: f'https://fareharbor.com/embeds/book/leadvillerailroad/items/{pk}/{TAIL}'
FHCAL = lambda pk: f'https://fareharbor.com/embeds/book/leadvillerailroad/items/{pk}/calendar/{TAIL}'
ATTR = 'target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
NEWTAB = '<span class="rtt-sr"> (opens in a new tab)</span>'
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
PHOTO = 'https://cdn.filestackcontent.com/crop=dim:[0,380,2000,820]/k3v3WxPMQtGw0xL2NvBU'   # MUSEUM_HERO's first photo
CE_L = 'https://coloradoencyclopedia.org/article/leadville'
CE_C = 'https://coloradoencyclopedia.org/article/climax-molybdenum-mine'
def btn(pk, key, label='See live pricing', go=True):
    return f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{FH(pk)}" {ATTR} data-amx-book="{key}">{label}{NEWTAB}</a>'

# 1. Header line, crumb contrast and 24px link buttons (playbook 9c, 9g) ------------------------------------------------
rep('Leadville, Colorado &middot; Updated December 8, 2026 &middot;', 'Leadville, Colorado &middot; Updated December 9, 2026 &middot;')
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}</style><nav class="rtt-mp-crumb"')

# 2. Christmas section: the Holiday Express card with its projected price, See live pricing and the ride page by name ----
rep('take a picture with the giant snow globe.', 'take a picture with the snow globe.')
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>2</b><span>hours</span></div><div class="amx-trip__b"><h3>Holiday Express</h3>'
    '<p class="amx-trip__k">Daily to January 11, 2027; 1:30 p.m. every day, 4:30 most days, 10:30 a.m. on busy days and 7:15 p.m. on December 19 and 26</p>'
    '<p>Reservations are needed for every Holiday Express trip, and the railroad says December is one of the two times of year it sells out. On December 8 most departures still had seats; the gaps are in the board below.',
    '<li class="amx-trip amx-trip--xmas" id="ride-holiday-express"><div class="amx-trip__n"><b>2</b><span>hours</span></div><div class="amx-trip__b"><h3>Holiday Express</h3>'
    '<p class="amx-trip__k">Daily to January 11, 2027, from the depot at 326 E. 7th St.: 1:30 p.m. every day, 4:30 p.m. most days, 10:30 a.m. on December 11 to 13, 18 to 23 and 26 to 31, and 7:15 p.m. on December 19, 23 and 26; two hours round trip</p>'
    '<p>Reservations are needed for every Holiday Express trip, and the railroad says December is one of the two times of year it sells out. When we checked FareHarbor on December 9, every train on December 23 was sold out, and so were the 4:30 on December 21, the 1:30 and 4:30 on December 22 and the 10:30, 1:30 and 4:30 on December 26; every other departure had seats.')
rep('<p class="amx-trip__fare">Per person, ages 4 and up: Lounge Car $90, 1007 Coach $80, Holiday Coach $65, before FareHarbor fees. Children 3 and under ride free on a lap.</p>',
    '<p class="amx-trip__fare"><b>$71.60 to $98.10</b> projected price a seat for ages 4 and up, with FareHarbor&rsquo;s fees: Holiday Coach $71.60, 1007 Coach $87.50, a Lounge Car booth $98.10 ($65, $80 and $90 before fees). Children 3 and under ride free on a lap. Select the button below to see live pricing.</p>')
rep(f'<a class="amx-btn amx-btn--go" href="{FHCAL(632884)}" {ATTR} data-amx-book="holiday-express">Pick a Holiday Express train{NEWTAB}</a><a class="amx-link" href="{RIDE}">Our Holiday Express guide</a>',
    f'{btn(632884, "holiday-express")}<a class="amx-link" href="{RIDE}">The Holiday Express in Leadville: our full guide</a>')
rep('<h3 class="amx-h3">The rest of the 2026 Holiday Express, as of December 8</h3>', '<h3 class="amx-h3">Holiday Express departures, as checked December 9, 2026</h3>')
rep('<li><b>Dec 11 to 13, 18, 20, 21</b><span>10:30 a.m., 1:30 and 4:30 p.m.</span></li>',
    '<li><b>Dec 11 to 13, 18, 20</b><span>10:30 a.m., 1:30 and 4:30 p.m.</span></li>')
rep('<li><b>Tuesday, Dec 22</b>', '<li><b>Monday, Dec 21</b><span>10:30 a.m. and 1:30 open; 4:30 sold out</span></li><li><b>Tuesday, Dec 22</b>')
rep('<li><b>Wednesday, Dec 23</b><span>All four trains sold out</span></li>', '<li><b>Wednesday, Dec 23</b><span>All four trains sold out, 7:15 p.m. included</span></li>')
rep('<li><b>Saturday, Dec 26</b><span>10:30 and 1:30 sold out; 4:30 and 7:15 p.m. open</span></li>',
    '<li><b>Saturday, Dec 26</b><span>10:30, 1:30 and 4:30 sold out; 7:15 p.m. open</span></li>')
rep('<p class="amx-note">No pets on holiday or winter trains, only trained service animals. Strollers and car seats should stay in the car. Engine and caboose seats are not sold for these trips. '
    'Schedule and seat types from leadvillerailroad.com, fares and sold-out departures from the railroad&rsquo;s FareHarbor calendar, checked December 8, 2026. Book through our buttons and Rally may earn a small commission at no extra cost to you. '
    '<button type="button" class="amx-link" data-amx-alert="holiday-2027">Email me when the 2027 Holiday Express opens</button></p></section>',
    '<p class="amx-note">No pets on holiday or winter trains, only service animals. Strollers and car seats are not recommended in the Lounge Car; the railroad asks you to leave them in your vehicle. Engine and caboose seats are not sold for these trips. '
    'Schedule and seat types from leadvillerailroad.com; fares and sold-out departures from the railroad&rsquo;s FareHarbor pages. '
    '<button type="button" class="amx-link" data-amx-alert="holiday-2027">Email me when the 2027 Holiday Express opens</button></p>' + DISC + '</section>')

# 3. History: the railroad's own story plus the Colorado Encyclopedia (silver, the High Line, Climax), no Wikipedia ------
rep('<p>The name Leadville, Colorado &amp; Southern borrows from railroad history, but the company is its own: a family business that has run tourist trains in Leadville since 1988 on track first laid for silver.',
    '<p>The Leadville, Colorado &amp; Southern is a family business that has run tourist trains in Leadville since 1988, on the last of a line first laid to a silver town.')
rep('<div><dt><b>Late 1800s</b></dt><dd>Silver turns Leadville, nicknamed Cloud City, into one of the richest towns in the West, home of Horace Tabor and Baby Doe. The Denver, South Park &amp; Pacific, a Union Pacific subsidiary, finishes its narrow gauge &ldquo;High Line&rdquo; into town in 1884: 151 miles from Denver, crossing the Continental Divide twice.</dd></div>',
    '<div><dt><b>1874 to 1879</b></dt><dd>Two miners find that the heavy black mud that plagued California Gulch&rsquo;s gold miners is lead carbonate full of silver. By the end of 1879 Leadville, later nicknamed Cloud City for its 10,152-foot elevation, has about 30,000 people, nearly as many as Denver, and fortunes like Horace Tabor&rsquo;s; the story of Tabor and Baby Doe is still told on the train.</dd></div>'
    '<div><dt><b>1884</b></dt><dd>The Denver, South Park &amp; Pacific finishes its narrow gauge &ldquo;High Line&rdquo; into town: 151 miles from Denver, crossing the Continental Divide twice.</dd></div>'
    '<div><dt><b>1918 to 1987</b></dt><dd>The Climax molybdenum mine opens beside Fremont Pass in 1918, and by 1958 it employs half of Lake County&rsquo;s workers. A price crash stops production in 1982, the owners order a full shutdown in 1987, and by the end of the decade the county has lost half its people.</dd></div>')
rep('<div><dt><b>December 1987</b></dt><dd>Long after the mining rush, the line is still hauling freight for Burlington Northern, which no longer needs it. Local business owners Ken and Stephanie Olsen ask to buy it.',
    '<div><dt><b>December 1987</b></dt><dd>Burlington Northern no longer needs the High Line to haul freight, and local business owners Ken and Stephanie Olsen ask to buy it.')
rep('<div><dt><b>Today</b></dt><dd>The railroad calls itself the last remaining section of the original Denver, South Park &amp; Pacific. Its 2026 Oktoberfest marked its 37th season.</dd></div>',
    '<div><dt><b>Today</b></dt><dd>The railroad calls itself the last remaining section of the original Denver, South Park &amp; Pacific, and its conductors narrate the first half of every trip.</dd></div>')
rep('<p>The train climbs about 1,000 feet out of a town that already sits above 10,000, through the San Isabel National Forest with views of Fremont Pass, Mount Elbert and Mount Massive, the two tallest peaks in Colorado, and the Upper Arkansas River Valley. Aspens turn gold, red and orange in fall, the high peaks keep snow into spring, and wildflowers cover the slopes in July.</p>',
    '<p>From the depot at 10,152 feet the train climbs toward 11,000 through the San Isabel National Forest, with views of Mount Elbert and Mount Massive, the two tallest peaks in Colorado, and the Upper Arkansas River Valley. The aspens turn in fall, wildflowers cover the hillsides in summer, and it has snowed on this ride in May, June, September and October.</p>')
rep('<p>The depot is at 10,152 feet, so this ride begins higher than most mountain railroads in the country ever reach, then keeps climbing.</p>',
    '<p>The depot sits at 10,152 feet in Leadville, the highest incorporated city in the United States, and the train keeps climbing from there.</p>')

# 4. Rides all year: every trip with its projected price, See live pricing and its own FareHarbor item ------------------
rep('data-teaser="From a depot at 10,152 feet the train climbs about 1,000 more into the San Isabel National Forest, in every season."',
    'data-teaser="From a depot at 10,152 feet the train climbs toward 11,000 into the San Isabel National Forest, and 2027 dates are already on sale."')
rep('then the train climbs about 1,000 feet into the San Isabel National Forest with views toward Fremont Pass, and returns the same way.</desc>',
    'then the train climbs toward 11,000 feet into the San Isabel National Forest, and returns the same way.</desc>')
rep('<text x="416" y="26" text-anchor="end">About 1,000 ft higher</text>', '<text x="416" y="26" text-anchor="end">Toward 11,000 ft</text>')
# Winter Express
rep(f'<h3><a href="{FHCAL(633308)}" {ATTR} data-amx-book="winter">Winter Express{NEWTAB}</a></h3><p class="amx-trip__k">1:30 p.m. on most Thursdays, Fridays and Saturdays plus some Sundays and holidays, January 14 to at least April 3, 2027</p>',
    '<h3>Winter Express</h3><p class="amx-trip__k">1:30 p.m. on most Thursdays, Fridays and Saturdays plus some Sundays and holidays, January 14 to April 3, 2027</p>')
rep('<p class="amx-trip__fare">Lounge Car $90, 1007 Coach $80 before fees.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="winter-express">Email me when 2027 dates open</button></div>',
    '<p class="amx-trip__fare"><b>$87.50 to $98.10</b> projected price a seat, with fees: 1007 Coach $87.50, Lounge Car $98.10 ($80 and $90 before fees); 3 and under free on a lap. Select the button below to see live pricing.</p><div class="amx-trip__act">' + btn(633308, 'winter') + '</div>')
# Summer
rep(f'<h3><a href="{FHCAL(633356)}" {ATTR} data-amx-book="summer">Summer Train Ride{NEWTAB}</a></h3><p class="amx-trip__k">June to August</p>',
    '<h3>Summer Train Ride</h3><p class="amx-trip__k">Daily from May 29 to August 31, 2027, at 2 p.m., with a 10 a.m. train every day from June 12 to August 15 and on later August weekends</p>')
rep('<p class="amx-trip__fare">Fares on FareHarbor; a private caboose is $185 for your party, up to about 12 adults, on top of coach tickets.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="summer">Email me when 2027 dates open</button></div>',
    '<p class="amx-trip__fare"><b>$45.10 to $98.10</b> projected price a seat, with fees: coach $66.30 for ages 13 and up and $45.10 for ages 4 to 12, a Lounge Car booth $98.10; 3 and under free on a lap. A private caboose for up to 12 is $233.20 for the party on top of coach tickets (the railroad&rsquo;s car page still says $185), and an engine seat for the second half of the trip $135.68 a person. Select the button below to see live pricing.</p><div class="amx-trip__act">' + btn(633356, 'summer') + '</div>')
# Fall and Oktoberfest
rep(f'<h3><a href="{FHCAL(633447)}" {ATTR} data-amx-book="fall">Fall Train Rides and Oktoberfest{NEWTAB}</a></h3><p class="amx-trip__k">September; weekends at 10 a.m., 2 p.m. and 5:30 p.m.</p>'
    '<p>Aspen season and the busiest month after December, so reservations are needed. Oktoberfest trains follow. Bring coats: it has snowed on this ride in May, June, September and October.</p>'
    '<p class="amx-trip__fare">Fares on FareHarbor.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="fall">Email me when 2027 dates open</button></div>',
    '<h3>Fall Train Rides and Oktoberfest</h3><p class="amx-trip__k">September 2027 daily at 2 p.m., plus 10 a.m. on Fridays to Sundays; Oktoberfest trains October 1 to 10 and on the weekends after, through October 31</p>'
    '<p>Aspen season and, after December, the time the railroad says it sells out, so reservations are needed in September. Oktoberfest trains follow with local beers for adults, hot cocoa and cider, and a stop at a historic steam engine water tower. Coach cars are not heated: bring coats.</p>'
    '<p class="amx-trip__fare"><b>$45.10 to $98.10</b> projected price a seat, with fees: coach $66.30 for ages 13 and up and $45.10 for ages 4 to 12, a Lounge Car booth $98.10; 3 and under free on a lap. Select a button below to see live pricing.</p>'
    '<div class="amx-trip__act">' + btn(633447, 'fall', 'Fall color trains') + btn(633449, 'oktoberfest', 'Oktoberfest trains', go=False) + '</div>')
# Special trains
rep(f'<div class="amx-trip__n"><b>5</b><span>specials</span></div><div class="amx-trip__b"><h3><a href="{FHCAL(633315)}" {ATTR} data-amx-book="special">Special trains{NEWTAB}</a></h3>'
    '<p class="amx-trip__k">Sweetheart Train February 13 to 15 (1:30 and 4:30), St. Patrick&rsquo;s Day March 17 and Easter Express March 28, 2027, both at 1:30</p>'
    '<p>Couples ride the Lounge Cars on the Sweetheart Train, riders hunt gold coins for prizes on St. Patrick&rsquo;s Day, and kids get an Easter egg hunt on board during the second half of the Easter ride. Summer adds the Devils Tail BBQ Special, a 5:30 p.m. buffet dinner ride that sells out, and a three-hour Wildflower Special with a 30-minute guided tundra walk.</p>'
    '<p class="amx-trip__fare">Fares on FareHarbor; 2026 BBQ and wildflower dates ran in July, August and September.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="specials">Email me when 2027 dates open</button></div>',
    '<div class="amx-trip__n"><b>5</b><span>specials</span></div><div class="amx-trip__b"><h3>Special trains</h3>'
    '<p class="amx-trip__k">Sweetheart Train February 13 to 15 at 1:30 and 4:30 p.m.; St. Patrick&rsquo;s Day March 17 and Easter Express March 28, 2027, at 1:30 p.m.; Devils Tail BBQ Special July 3, September 3 and September 10 at 5:30 p.m.</p>'
    '<p>Couples and families ride the Lounge Cars on the Sweetheart Train, riders hunt gold coins for prizes on St. Patrick&rsquo;s Day, and everyone can join the Easter egg hunt on board during the second half of the Easter ride. The Devils Tail BBQ Special is an evening barbecue dinner ride that the railroad says sells out early, and summer also brings a three-hour Wildflower Special with a 30-minute guided tundra walk (no 2027 date posted yet).</p>'
    '<p class="amx-trip__fare"><b>$84.80 to $106.58</b> projected price a seat, with fees: Lounge Car $98.10 on the Sweetheart, St. Patrick&rsquo;s and Easter trains and 1007 Coach $84.80 on the last two; the BBQ Special is $106.58 for ages 13 and up and $81.14 for ages 4 to 12. Select a button below to see live pricing.</p>'
    '<div class="amx-trip__act">' + btn(633315, 'sweetheart', 'Sweetheart Train') + btn(633347, 'st-patricks', 'St. Patrick&rsquo;s Day', go=False) + btn(633354, 'easter', 'Easter Express', go=False) + btn(633355, 'bbq', 'BBQ Special', go=False) + '</div>')
rep('<p class="amx-note">Dates from leadvillerailroad.com and FareHarbor, checked December 8, 2026. The railroad has also sold packages pairing the train with zipline, rafting or barbecue.</p></section>',
    DISC + '</section>')

# 5. Seats and fares: every fare as FareHarbor sells it on December 9 --------------------------------------------------
rep('<caption class="rtt-sr">Leadville Railroad holiday and winter fares, checked December 8, 2026</caption>', '<caption class="rtt-sr">Leadville Railroad fares, checked December 9, 2026</caption>')
rep('<tr><th scope="row">Private caboose</th><td>$185</td><td>$185</td><td>$0</td><td>Summer and fall, whole party, plus coach tickets</td></tr>',
    '<tr><th scope="row">Summer and fall coach</th><td>$60; $40 ages 4 to 12</td><td>$66.30; $45.10</td><td>$0</td><td>Open, semi-enclosed and mostly enclosed cars; first come, first served</td></tr>'
    '<tr><th scope="row">Private caboose</th><td>$195 to $220</td><td>$206.70 to $233.20</td><td>$0</td><td>Summer, fall and Oktoberfest 2027, whole party up to 12, plus coach tickets</td></tr>'
    '<tr><th scope="row">Engine seat</th><td>$125 to $128</td><td>$132.50 to $135.68</td><td>Not advised</td><td>Second half of the trip, three adults at most, plus a coach or Lounge Car ticket</td></tr>')
rep('<p>Under 4 means children 3 and under on a lap.', '<p>Under 4 means children 3 and under on a lap. The 1007 Coach is $84.80 with fees on the St. Patrick&rsquo;s and Easter trains.')

# 6. Before you go: re-sourced distances, roads, weather and the town --------------------------------------------------
rep('data-teaser="The depot sits about 100 miles from Denver, and winter riders should check COtrip.org for pass closures first."',
    'data-teaser="The depot is about two hours from Denver, and winter riders should check COtrip.org for driving conditions first."')
rep('<li><b>The depot</b> is at 326 E. 7th St., Leadville, about 100 miles from Denver.',
    '<li><b>The depot</b> is at 326 E. 7th St., Leadville, about two hours&rsquo; drive from Denver or Colorado Springs and an hour from Vail, Breckenridge or Salida, by the railroad&rsquo;s own estimates.')
rep('<li><b>Mountain roads.</b> The railroad asks winter riders to check COtrip.org for pass closures and chain rules before they leave. Late arrivals and no-shows get no refund.</li>',
    '<li><b>Mountain roads.</b> The railroad points riders to COtrip.org for winter driving conditions, asks for extra time every weekend in September and all winter, and warns that ride share is very limited in the mountains. Late arrivals and no-shows get no refund.</li>')
rep(' The railroad says even its summers are cool and winter is below freezing outside the heated cars, though Leadville gets more than 300 days of sun a year.</li>',
    ' The railroad says even its summers are cool and winter can be below freezing outside the heated cars.</li>')
rep('<li><b>Around town.</b> Leadville has eight museums, which local guides say is more per person than any other Colorado city, a historic walking tour and the Molly Brown story. Turquoise Lake, Twin Lakes, Ski Cooper and trails for hiking, horseback riding and snowmobiling are close by.</li>',
    '<li><b>Around town.</b> Leadville has been a National Historic Landmark since 1961. The National Mining Hall of Fame and Museum is in town, the Mineral Belt Trail makes an 11.6-mile paved loop through the old mining district, and Turquoise Lake and Mount Elbert are close by. On the train the conductors cover the Tabors, Molly Brown and even Doc Holliday.</li>')
rep('<li><b>Reviews.</b> Tripadvisor riders single out the fall color and how relaxed the trip feels; the railroad shows a 4.6 star Google rating on its booking page.</li>',
    '<li><b>Reviews.</b> Riders quoted on the railroad&rsquo;s home page single out the wildflowers, the fall aspens and the caboose; its FareHarbor booking page shows a 4.6 star Google rating.</li>')
rep('<dd>Trains nearly all year: Holiday Express to January 11, 2027, Winter Express from January 14; summer and fall rides</dd>',
    '<dd>Trains nearly all year: Holiday Express to January 11, 2027, Winter Express January 14 to April 3, summer rides from May 29, fall color and Oktoberfest trains in September and October</dd>')
rep('<dd>Holiday and winter: Lounge Car $90, 1007 Coach $80, Holiday Coach $65 before fees; under 4 free on a lap</dd>',
    '<dd>Holiday and winter: Lounge Car $90, 1007 Coach $80, Holiday Coach $65 before fees; summer and fall coach $60, ages 4 to 12 $40; under 4 free on a lap</dd>')
rep('<p class="rtt-mp-checked">Hours and prices as the museum posts them, checked December 8, 2026.', '<p class="rtt-mp-checked">Hours and prices as the museum posts them, checked December 9, 2026.')
rep('<li>Climbs about 1,000 feet</li>', '<li>Climbs toward 11,000 feet</li>')

# 7. Sources: the Colorado Encyclopedia in, Wikipedia out, FareHarbor with Rally's tags --------------------------------
rep(f'<li><a href="https://fareharbor.com/embeds/book/leadvillerailroad/" target="_blank" rel="noopener">Leadville Railroad on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul>',
    '<li><a href="https://leadvillerailroad.com/lounge-cars/" target="_blank" rel="noopener">Lounge cars<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://leadvillerailroad.com/how-far-are-we-from/" target="_blank" rel="noopener">Directions and drive times<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://leadvillerailroad.com/oktoberfest/" target="_blank" rel="noopener">Oktoberfest<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{FH(632884)}" {ATTR}>Holiday Express on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{CE_L}" target="_blank" rel="noopener">Colorado Encyclopedia: Leadville<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{CE_C}" target="_blank" rel="noopener">Colorado Encyclopedia: Climax Molybdenum Mine<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul>')
rep('<p>Facts come from the railroad&rsquo;s own website and FareHarbor booking pages and, for older history, Wikipedia. First written October 19, 2026; schedules, fares and policies rechecked December 8, 2026. Photos are the railroad&rsquo;s own.</p>',
    '<p>Facts come from the railroad&rsquo;s own website and FareHarbor booking pages; the history of the town and the Climax mine from the Colorado Encyclopedia. First written October 19, 2026; schedules, fares and policies rechecked December 9, 2026. Photos are the railroad&rsquo;s own.</p>')

# 8. Questions: fares link to the table, the Holiday Express links to its ride page, no Wikipedia-only facts ----------
faq(1, '<p>Yes. The Holiday Express runs daily', f'<p>Yes. <a href="{RIDE}">The Holiday Express</a> runs daily')
faq(2, 'For holiday and winter trains, as of December 8, 2026: Lounge Car $90, 1007 Coach $80 and Holiday Coach $65 per person before fees ($98.10, $87.50 and $71.60 with fees). Children 3 and under ride free on a lap. Summer and fall fares are on FareHarbor.',
    'For holiday and winter trains, as of December 9, 2026: Lounge Car $90, 1007 Coach $80 and Holiday Coach $65 per person before fees ($98.10, $87.50 and $71.60 with fees). Children 3 and under ride free on a lap. Summer and fall coach is $60 for ages 13 and up and $40 for ages 4 to 12 before fees. <a href="#fares">Every fare is in the fare table</a>.')
faq(4, 'Mostly not, as of December 8, 2026. December 23 was sold out on all four trains, December 22 at 1:30 and 4:30, and December 26 at 10:30 and 1:30. Other dates through January 11 had seats.',
    f'Not entirely, as of December 9, 2026. Every December 23 train was sold out, and so were December 21 at 4:30, December 22 at 1:30 and 4:30, and December 26 at 10:30, 1:30 and 4:30. Every other <a href="{RIDE}">Holiday Express</a> departure through January 11 had seats.')
faq(5, 'At 1:30 p.m. every operating day, with 4:30 p.m. most days, 10:30 a.m. on weekends and holiday weeks, and a 7:15 p.m. evening train on December 19 and 26, 2026.',
    'At 1:30 p.m. every operating day, with 4:30 p.m. most days, 10:30 a.m. on December 11 to 13, 18 to 23 and 26 to 31, and a 7:15 p.m. evening train on December 19, 23 and 26, 2026.')
faq(6, 'at 10,152 feet, about 100 miles from Denver.', 'at 10,152 feet, about two hours&rsquo; drive from Denver.')
faq(8, 'The train climbs about 1,000 feet out of Leadville into the San Isabel National Forest, with views of Fremont Pass, Mount Elbert, Mount Massive and the Upper Arkansas River Valley, then returns on the same track.',
    'The train climbs from 10,152 feet toward 11,000 into the San Isabel National Forest, with views of Mount Elbert, Mount Massive and the Upper Arkansas River Valley, then returns on the same track.')
faq(9, 'from January 14 to at least April 3, 2027.', 'from January 14 to April 3, 2027.')
faq(15, 'The line itself was finished in 1884 by the Denver, South Park &amp; Pacific, a Union Pacific subsidiary.', 'The line itself was finished in 1884 by the Denver, South Park &amp; Pacific.')
faq(16, '<p>No. The tourist railroad borrows the name but is a separate, family-owned company. It runs on the last remaining section of the Denver, South Park &amp; Pacific High Line, which Burlington Northern still owned as a freight line until 1987.</p>',
    '<p>The railroad you ride is its own family company, the Leadville Colorado &amp; Southern Railroad Company, owned by Ken and Stephanie Olsen since they bought the line from Burlington Northern in December 1987. It runs on the last remaining section of the Denver, South Park &amp; Pacific High Line.</p>')

# 9. Structured data: publish date, the railroad photo in place of Rally's book art, fares, citations, the FAQ ---------
m = list(re.finditer(r'(<script type="application/ld\+json">)([\s\S]*?)(</script>)', s))
assert len(m) == 1
ld = json.loads(m[0].group(2))
assert json.dumps(ld, ensure_ascii=False) == m[0].group(2)
G = {n.get('@id'): n for n in ld['@graph']}
U = 'https://www.rallytakesthetrain.com/museums/' + slug
IMG = {"@type": "ImageObject", "url": PHOTO, "width": 2000, "height": 820, "caption": "Leadville Railroad locomotive 1918 leading the Holiday Express on the High Line at dusk"}
wp, bp, mu = G[U], G[U + '#post'], G[U + '#museum']
assert wp['dateModified'] == '2026-12-08' and bp['dateModified'] == '2026-12-08T17:30:00-08:00'
wp['datePublished'] = PUB; wp['dateModified'] = PUB; wp['lastReviewed'] = '2026-12-09'
bp['datePublished'] = PUB; bp['dateModified'] = PUB
assert 'Rally_Takes_The_Train_Page_4' in wp['primaryImageOfPage']['url'] and 'Rally_Takes_The_Train_Page_4' in bp['image']['url']
wp['primaryImageOfPage'] = dict(IMG); bp['image'] = dict(IMG); bp['thumbnailUrl'] = PHOTO
bp['citation'] = bp['citation'] + [
    {"@type": "WebPage", "name": "Leadville Railroad History", "url": "https://leadvillerailroad.com/history/"},
    {"@type": "Article", "name": "Leadville", "url": CE_L, "publisher": {"@type": "Organization", "name": "Colorado Encyclopedia"}},
    {"@type": "Article", "name": "Climax Molybdenum Mine", "url": CE_C, "publisher": {"@type": "Organization", "name": "Colorado Encyclopedia"}}]
assert mu['priceRange'] == '$65 to $185'
mu['priceRange'] = '$40 to $220'
FHP = lambda pk: H.unescape(FH(pk))
for pk in (632884, 633308):
    t = G[f'{U}#trip-{pk}']
    for o in t['offers']:
        assert o['url'] == H.unescape(FHCAL(pk)); o['url'] = FHP(pk)
G[f'{U}#trip-633308']['description'] = 'Two-hour winter train in heated cars, 1:30 pm on most Thursdays to Saturdays, January 14 to April 3, 2027.'
t = G[f'{U}#trip-633356']
t['description'] = 'Narrated 2.5-hour round trip in open and enclosed coach cars, daily from May 29 to August 31, 2027.'
t['offers'] = [{"@type": "Offer", "name": "Coach, ages 13 and up", "price": 60, "priceCurrency": "USD", "url": FHP(633356)},
               {"@type": "Offer", "name": "Coach, ages 4 to 12", "price": 40, "priceCurrency": "USD", "url": FHP(633356)},
               {"@type": "Offer", "name": "Lounge Car", "price": 90, "priceCurrency": "USD", "url": FHP(633356)},
               {"@type": "Offer", "name": "Private caboose for a party", "price": 220, "priceCurrency": "USD", "url": FHP(633356)}]
# FAQPage: the answers as the reader sees them
vis = re.findall(r'<details id="faq-(\d+)"><summary>([\s\S]*?)</summary><p>([\s\S]*?)</p></details>', s)
plain = lambda x: H.unescape(re.sub(r'<[^>]+>', '', x))
qs = G[U + '#faq']['mainEntity']
assert len(vis) == len(qs) == 18
for (n, q, a), e in zip(vis, qs):
    assert e['@id'].endswith('#faq-' + n) and e['name'] == plain(q)
    e['acceptedAnswer']['text'] = plain(a)
s = s[:m[0].start(2)] + json.dumps(ld, ensure_ascii=False) + s[m[0].end(2):]

# checks ----------------------------------------------------------------------------------------------------------------
for mm in re.finditer(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', s):
    json.loads(mm.group(1))
assert 'December 8' not in s, 'a December 8 date is left'
assert 'Rally_Takes_The_Train_Page' not in s, 'Rally book art is left'
assert 'ikipedia' not in s, 'Wikipedia is left'
for _b in ["Union Pacific", "Fremont Pass, Mount", "300 days", "about 1,000", "100 miles"]:
    assert _b not in s, _b
for u in re.findall(r'https://fareharbor\.com/[^"\s<]*', s):
    assert 'asn-ref=rallytakesthetrain-usd' in u and re.search(r'[?&;]ref=rallytakesthetrain-usd', u) and '/items/' in u, u
assert '<a class="amx-btn' in s and s.count('See live pricing') >= 3

def vis_text(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of', 'When we visited']:
    assert vis_text(s).count(bad) <= vis_text(src).count(bad) and (bad != 'When we visited' or bad not in vis_text(s)), bad
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest()[:16], len(src), 'new', hashlib.sha256(s.encode()).hexdigest()[:16], len(s))
