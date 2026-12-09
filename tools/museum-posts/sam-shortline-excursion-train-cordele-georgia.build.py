# SAM Shortline Excursion Train: Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# No kids mode or Museum Verified on the original. Top block (crumb, meta, lede, badges, glance/contact panel, share row)
# kept verbatim except dated lines; flip book, Bring Rally along and the generic coloring box are dropped.
import json, re, html as H
SLUG = 'sam-shortline-excursion-train-cordele-georgia'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
O = open(W + 'orig.html').read()
AM = open('/tmp/am_repair.html').read()
AMB = open('/home/claude/museum-work/sacramento-valley-live-steamers-railroad-museum-rancho-cordova-california/am.html').read()

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]
def one(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:80]); return s.replace(old, new)

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
FHQ = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHI = lambda pk: f'https://fareharbor.com/embeds/book/samshortline/items/{pk}/' + FHQ
FHA = lambda av: 'https://fareharbor.com/embeds/book/samshortline/items/664226/availability/' + str(av) + '/book/' + FHQ
def fh(url, label, k, cls='amx-btn amx-btn--go'):
    return f'<a class="{cls}" href="{url}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{NT}</a>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
al = lambda k, label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'
SITE = 'https://www.samshortline.com/'
RIDE = '/christmas-train-rides/georgia/'
CDN = 'https://cdn.filestackcontent.com/'
WIX = 'https://static.wixstatic.com/media/7d05f5_cfb0c9ceda4543ce9e10c1d7e5f0f44c~mv2.jpg/v1/fit/w_1600,h_852,al_c/7d05f5_cfb0c9ceda4543ce9e10c1d7e5f0f44c~mv2.jpg'
def fig(src, w, h, alt, cap, credit='Photo: SAM Shortline Excursion Train'):
    return f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async"><figcaption>{cap} <span>{credit}</span></figcaption></figure>'

# ---------- top block ----------
top = O[:O.index('<!-- /rtt-post: flip book')]
top = one(top, 'Updated October 19, 2026 &middot; 12 min read', 'Updated December 8, 2026 &middot; 15 min read')
top = top.replace('Varies by trip and seat; group rates from $33.99 child coach to $43.99 deluxe', 'Varies by trip and class; Presidential Flyer coach $43.99 adults, $33.99 children 2 to 12, plus tax and handling')
top = one(top, 'Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.',
          'Dates and fares from samshortline.com and its FareHarbor booking pages, checked December 8, 2026. Confirm before you go.')
assert 'rtt-s1' not in top and 'amazon' not in top.lower()

near = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
near = re.sub(r'(<h2 id="nearby">)[\s\S]*?(</h2>)', r'\1Rail stops beyond Lake Blackshear\2', near, count=1)
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
assert 'rtt-mp-near' in near
MORE = O[O.index('<div class="rtt-route-more">'):O.index('<details class="rtt-post__box rtt-mu-src">')]
assert 'rtt-mp-claim' in MORE and 'amazon' not in MORE.lower()
ONLY = between(O, '<aside class="rtt-mp-unique rtt-rv"', '</aside>').replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')

# ---------- 1. Christmas ----------
# FareHarbor API Dec 8: availabilities listed (bookable). Missing from the API but linked on the railroad page = not showing.
slots = [('Fri Dec 11', [('5:00', 1940018605), ('6:30', 1940018606), ('8:00', 1940018607)], []),
         ('Sat Dec 12', [('5:00', 1940018612), ('6:30', 1940018613), ('8:00', 1940018614)], ['3:30']),
         ('Fri Dec 18', [('5:00', 1940018608), ('6:30', 1940018609), ('8:00', 1940018610)], []),
         ('Sat Dec 19', [('6:30', 1940018617), ('8:00', 1940018618)], ['3:30', '5:00'])]
rows = ''
for d, op, gone in slots:
    cells = ' '.join(f'<a href="{FHA(av)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="holiday-{av}">{t} pm{NT}</a>' for t, av in op)
    g = ' '.join(f'<s>{t} pm</s>' for t in gone) or '&nbsp;'
    gt = (' <span class="sam-gone">Not showing: ' + ', '.join(f'<s>{t} pm</s>' for t in gone) + '</span>') if gone else ''
    rows += f'<li><b>{d}</b><span class="sam-slots">{cells}{gt}</span></li>'
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="sam-xmas-h"><h2 id="sam-xmas-h">Santa boards in downtown Cordele</h2>
<p>The SAM Shortline&rsquo;s December runs end with the Cordele Holiday Train, a one hour ride for kids out of the downtown Cordele depot rather than the state park station the day trips use. Santa walks the train handing a gift to every passenger, holiday music plays, and the crew serves hot chocolate and cookies. It is short enough for a toddler and runs into the evening, so the 6:30 and 8 pm trains feel like a night out.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>4</b><span>nights left</span></div><div class="amx-trip__b"><h3>Cordele Holiday Train 2026</h3><p class="amx-trip__k">Fridays December 11 and 18 at 5, 6:30 and 8 pm; Saturdays December 12 and 19 at 3:30, 5, 6:30 and 8 pm. About 1 hour. Downtown Cordele Depot, 105 9th Ave E</p><p>Every seat and car is assigned. You collect paper tickets at the Will Call window inside the depot; nothing is emailed. Deluxe on this train is open to all ages, unlike regular trips where it is 13 and up.</p><p class="amx-trip__fare">Coach: adults $29, children 2 to 12 $19, under 2 free on a lap &middot; Deluxe $39 any age &middot; plus tax and handling</p><div class="amx-trip__act">{fh(FHI(664226), "Pick a Holiday Train time", "holiday-2026")}<a class="amx-link" href="/blog/christmas-train-ride-georgia">Every Georgia Christmas train</a></div></div></li>
</ol>
<h3 class="amx-h3">Which Holiday Train times still show seats</h3>
<p>We read the railroad&rsquo;s FareHarbor calendar on December 8, 2026. Eleven of the fourteen departures were taking bookings. The 3:30 pm train on December 12 and the 3:30 and 5 pm trains on December 19 no longer appeared online, which usually means they are full; call the depot at 229-276-0755 to ask.</p>
<ul class="amx-time sam-board" role="list" aria-label="Cordele Holiday Train departures as listed on December 8, 2026">{rows}</ul>
{fig(CDN + "kFECJNmwSU2FltUYAypD", 612, 322, "Orange and yellow SAM Shortline diesel 2124 leading blue passenger cars through pine woods", "The SAM Shortline&rsquo;s orange locomotive and vintage coaches.")}
<h3 class="amx-h3">The two Plains trips with Santa are done for 2026</h3>
<ul class="amx-dos" role="list"><li><b>Plains Christmas Lighting, November 28.</b> An afternoon train from Georgia Veterans State Park with Santa aboard and a two hour layover for the town&rsquo;s Christmas parade and lighting in Plains. Next run on the railroad&rsquo;s calendar: Saturday, November 27, 2027. {al("holiday-2027", "Email me when it opens")}</li><li><b>Candy Cane Express, December 4 and 5.</b> A 10 am day trip to Plains with Santa on the train and a two hour layover to explore. Watch for the 2027 dates.</li></ul>
<p class="amx-note">Times, fares and boarding rules from samshortline.com&rsquo;s Cordele Holiday Train page and the trip notes on its FareHarbor listing; seat status from the FareHarbor calendar. Checked December 8, 2026. Booking through our FareHarbor links may earn Rally Takes the Train a small commission from FareHarbor at no cost to you.</p></section>
'''

# ---------- 2. Story ----------
ledger = [('1854', 'The South Western Railroad reaches Americus, the town&rsquo;s first boom.'),
          ('1884', 'Samuel Hugh Hawkins, an Americus lawyer and banker, leads local investors in forming the Americus, Preston &amp; Lumpkin, a 3 foot narrow gauge line west toward the Chattahoochee.'),
          ('1885', 'The tracks approach the Plains of Dura. Its people, with those of Magnolia Springs and Lebanon, move to the railroad and found Plains.'),
          ('1886', 'The line reaches Lumpkin and the charter grows: north to Louvale and east to Abbeville on the Ocmulgee.'),
          ('1888', 'Steamboats down the Ocmulgee and Altamaha to Savannah and Brunswick. The road is converted to standard gauge and renamed the Savannah, Americus &amp; Montgomery: the SAM.'),
          ('1892', 'December 10: the SAM goes into receivership; the Bank of Americus fails and train crews strike.'),
          ('1895', 'Sold to John Skelton Williams and reorganized as the Georgia and Alabama Railway; on July 1, 1900 it becomes part of the Seaboard Air Line.'),
          ('2000', 'The excursion founders begin gathering cars. Finding and restoring them takes two years.'),
          ('2002', 'October 26: the first public run.'),
          ('2027', 'The calendar lists 25th Anniversary Specials for October 22 and 23.')]
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="sam-story-h"><h2 id="sam-story-h">A railroad that named the towns it built</h2>
<p>The SAM in SAM Shortline is the Savannah, Americus &amp; Montgomery Railway, an 1880s gamble by the businessmen of Americus. They were tired of paying what they saw as unfair rates to the only railroad in Sumter County, and afraid new lines would pass their town by. So in 1884 Samuel Hugh Hawkins led local investors in building their own: the Americus, Preston &amp; Lumpkin, a narrow gauge line with 3 feet between the rails, running west to county seats that had never had a train.</p>
<p>It grew fast. By 1888 it was running steamboats to the coast, had been widened to standard gauge and renamed the SAM, and was on its way to a 265 mile main line from Montgomery, Alabama to Lyons, Georgia. East of Americus the land was nearly empty, so the railroad&rsquo;s holding company, the Americus Investment Company under Henry Clay Bagley, laid out towns as the track went. Cordele is named for Hawkins&rsquo;s wife and daughter, both called Cordelia, and Seville, Rochelle, Rhine, Milan and Lyons are said to carry names from the Hawkins family&rsquo;s travels in Europe. To the west, Plains, President Jimmy Carter&rsquo;s hometown, began when three settlements moved to be next to the new tracks.</p>
<p>The boom ended in receivership on December 10, 1892. Hawkins reportedly lost nearly a million dollars of his own money trying to keep the line in local hands. It was reorganized in 1895 and folded into the Seaboard Air Line in 1900, and the track still carries freight under the Heart of Georgia Railroad. The passenger side came back a century later: founders spent two years finding and restoring cars, and the first public excursion ran on October 26, 2002. Today it is part of the Georgia Department of Natural Resources and the state calls it Georgia&rsquo;s only rolling state park.</p>
<h3 class="amx-h3">The SAM ledger</h3>
<ul class="amx-time" role="list">{''.join(f'<li><b>{y}</b><span>{t}</span></li>' for y, t in ledger)}</ul>
<h3 class="amx-h3">Cars that come to visit</h3>
<dl class="amx-roster"><div><dt><b>The fleet</b><span>1939 and 1949</span></dt><dd>The state-owned passenger cars were built in 1939 or 1949, seat up to 80 and are climate controlled, with big windows. Recent track work raised the speed from 10 to 30 miles per hour on some stretches.</dd></div>
<div><dt><b>Dearing</b><span>Pullman, 1925</span></dt><dd>A sleeper from the Oriental Limited, renamed by its owners for a grandfather who was the Georgia Railroad agent at the Dearing depot.</dd></div>
<div><dt><b>JP Henderson</b><span>Pullman, 1953</span></dt><dd>Pullman&rsquo;s first all-stainless-steel car, built for the Texas Special.</dd></div>
<div><dt><b>Wisconsin</b><span>1946 business car</span></dt><dd>Built for the president of the Milwaukee Road.</dd></div></dl>
<p>A support group, the Friends of the SAM, backs the railroad, and private car owners like these sometimes run their restored cars on the train.</p>
{fig("https://static.wixstatic.com/media/7d05f5_cfb0c9ceda4543ce9e10c1d7e5f0f44c~mv2.jpg/v1/fit/w_1400,h_745,al_c/7d05f5_cfb0c9ceda4543ce9e10c1d7e5f0f44c~mv2.jpg", 1400, 745, "Two orange SAM Shortline locomotives and colorful passenger cars crossing a low trestle over still water, reflected below", "Crossing Lake Blackshear on the way west.")}
</section>
'''

ride = f'''<section class="rtt-mp-sec amx" id="ride" aria-labelledby="sam-ride-h"><h2 id="sam-ride-h">Plains and back in a day</h2>
<p>The Presidential Flyer is the trip the railroad is known for. It boards at the Georgia Veterans State Park station on US 280 west of Cordele, rolls across Lake Blackshear and through farm country along the 280 corridor, and spends real time in two places tied to President Carter. In Plains there are Main Street shops and peanut butter treats, and you can visit the grounds where the Carters are laid to rest; at Archery is the site of his boyhood farm. A commissary car sells food and drinks.</p>
<ul class="amx-time" role="list" aria-label="Presidential Flyer timetable from samshortline.com"><li><b>9:30</b><span><i class="sam-ap">am</i> Boarding begins at Georgia Veterans State Park</span></li><li><b>10:00</b><span><i class="sam-ap">am</i> Depart Georgia Veterans State Park</span></li><li><b>11:15</b><span><i class="sam-ap">am</i> Americus, South Jackson St: a flag stop, so wave the train down, and be early</span></li><li><b>11:45</b><span><i class="sam-ap">am</i> Arrive Plains for a 2 hour layover in Carter&rsquo;s hometown</span></li><li><b>1:45</b><span><i class="sam-ap">pm</i> Depart Plains</span></li><li><b>1:55</b><span><i class="sam-ap">pm</i> Arrive Archery: 40 minutes at the boyhood farm site</span></li><li><b>2:35</b><span><i class="sam-ap">pm</i> Depart Archery</span></li><li><b>3:15</b><span><i class="sam-ap">pm</i> Americus flag stop again</span></li><li><b>4:30</b><span><i class="sam-ap">pm</i> Back at Georgia Veterans State Park</span></li></ul>
{fig(CDN + "resize=width:1200/zd9QITWhSzmxvhTOMqcO", 1200, 675, "Aerial view of the SAM Shortline train with two orange locomotives passing through a small Georgia town on a sunny day", "The train in town on a Plains trip.")}
{ONLY}
</section>
'''

# ---------- 3. Booking ----------
trips = f'''<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="sam-rides-h"><h2 id="sam-rides-h">The 2027 calendar, month by month</h2>
<p>Trains run on set dates, mostly Saturdays with a few Fridays and Sundays, and none in January or August. These are the trips already on the railroad&rsquo;s 2027 list.</p>
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>9</b><span>dates in 2027</span></div><div class="amx-trip__b"><h3>Presidential Flyer</h3><p class="amx-trip__k">April 10 and 17, June 5 and 12, July 10, 17 and 24, September 11, October 30</p><p>The full day to Plains and Archery described above. Coach, Deluxe and Premium are on every Flyer; the Chairman&rsquo;s car only on April 10, June 5, July 10, July 24 and October 30.</p><div class="amx-trip__act">{fh(FHI(664184), "Book a Presidential Flyer", "flyer")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>6</b><span>days in March</span></div><div class="amx-trip__b"><h3>Day Out With Thomas</h3><p class="amx-trip__k">March 13, 14, 20, 21, 27 and 28, 2027</p><p>Families ride behind Thomas the Tank Engine. The 2026 event ran on three March weekends too.</p><div class="amx-trip__act">{ext(SITE + "dayoutwiththomas", "Thomas page")}{al("thomas-2027", "Alert me")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>7</b><span>more day trips</span></div><div class="amx-trip__b"><h3>Plains Express, Sumter Explorer and the Peanut Express</h3><p class="amx-trip__k">Plains Express April 16 and May 14; Sumter Explorer May 15, 22 and 29, October 2 and 9; Peanut Express September 25</p><p>The Plains Express runs from the state park through the farmland to Plains. The Peanut Express goes to the Peanut Festival in Plains. Plains, Trains and Fireworks on June 26 is the railroad&rsquo;s Fourth of July trip, with kids&rsquo; activities, vendors and fireworks at dusk; earlier years also brought trains for the Watermelon Festival.</p></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>21</b><span>and up evenings</span></div><div class="amx-trip__b"><h3>Dinner, mystery and tasting trains</h3><p class="amx-trip__k">Valentine&rsquo;s Dinner Train February 13; Wine and Cheese February 20, May 1, June 19, September 4, November 6; Murder Mystery Dinner April 24, September 18, November 20; a 20s themed dinner train February 27</p><p>The Wine and Cheese Train is an hour and a half round trip with a wine tasting and cheese tray (ID checked at the ticket window); several 2027 dates go on sale March 1, July 1 or September 10, 2027, and they sell out. The Murder Mystery Dinner Train boards at 329 South Jackson St. in Americus at 5 pm, leaves at 5:30 and lasts about two and a half hours. For a sense of 2026 prices: Wine and Cheese was $93.99 (the November 7 trip poured Paulk Vineyards), the Murder Mystery $35 in coach or $142.99 with dinner seating, and the October 31 Halloween Express to Trunk or Treat in Plains $43.99 to $123.99.</p><div class="amx-trip__act">{al("wine", "Alert me for Wine and Cheese")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>13</b><span>November, railfans</span></div><div class="amx-trip__b"><h3>Cordele Railfan Festival</h3><p class="amx-trip__k">Saturday, November 13, 2027</p><p>The railroad&rsquo;s day for rail enthusiasts in Cordele. The 2026 festival was November 14.</p></div></li>
</ol>
<h3 class="amx-h3">Four classes, one 1949 train</h3>
<div class="amx-tbl"><table><caption class="rtt-sr">SAM Shortline fares per person before tax and handling, checked December 8, 2026</caption><thead><tr><th scope="col">Class and trip</th><th scope="col">Adult</th><th scope="col">Child 2 to 12</th><th scope="col">Senior 62+, military</th><th scope="col">What you get</th></tr></thead><tbody>
<tr><th scope="row">Coach, Presidential Flyer</th><td>$43.99</td><td>$33.99</td><td>$40.99</td><td>Two forward-facing seats each side of the aisle</td></tr>
<tr><th scope="row">Deluxe, Presidential Flyer</th><td>$53.99</td><td>$53.99</td><td>$53.99</td><td>Table seating, a drink and a snack</td></tr>
<tr><th scope="row">Premium, Presidential Flyer</th><td>$93.99</td><td>&nbsp;</td><td>$93.99</td><td>Lounge seats, lunch, drinks, snacks; 16 and up</td></tr>
<tr><th scope="row">Chairman&rsquo;s, Presidential Flyer</th><td>$123.99</td><td>&nbsp;</td><td>$123.99</td><td>Last car, private chef lunch, open platform; 18 and up</td></tr>
<tr><th scope="row">Cordele Holiday Train</th><td>$29</td><td>$19</td><td>$29</td><td>Coach; Deluxe $39 any age</td></tr>
</tbody></table></div>
<p class="amx-note">Seats are assigned in every class and cars can be swapped without notice. As of October 2026, groups of 20 or more had group rates on regular trips (not the Holiday Train, dinner trains, Railfan Festival or Wine and Cheese), and school groups of 20 or more with an ST-5 form rode at $18 for students and teachers and $35 for chaperones; email SAMShortline@dnr.ga.gov. Fares from samshortline.com&rsquo;s Presidential Flyer, Holiday Train and seating pages, checked December 8, 2026.</p>
</section>
'''

ycal = [('January', 'No trains'), ('February', 'Valentine&rsquo;s Dinner, Wine and Cheese, a 20s dinner train'), ('March', 'Day Out With Thomas, three weekends'),
        ('April to July', 'Presidential Flyers, Plains Express, Sumter Explorer, Plains, Trains and Fireworks'), ('August', 'No trains'),
        ('September to November', 'Peanut Express, Sumter Explorer, the 25th anniversary in October, Railfan Festival, Plains Christmas Lighting'), ('December', 'Candy Cane Express and the Cordele Holiday Train')]
opts = [('holiday-2027', 'Cordele Holiday Train 2027', True), ('thomas-2027', 'Day Out With Thomas 2027', False), ('flyer', 'Presidential Flyer', False),
        ('wine', 'Wine and Cheese Train', False), ('mystery', 'Murder Mystery Dinner Train', False), ('halloween', 'Halloween Express', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="sam-year-h"><h2 id="sam-year-h">The SAM year at a glance</h2>
<p>The depot office answers 229-276-0755 Monday to Friday, 8:30 am to 5 pm, and books by phone as well as online.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="sam-alert-h"><h3 id="sam-alert-h">Get a note when SAM tickets open</h3><p>Some SAM trips sell out the week tickets go on sale. Pick the ones you care about and we will email you once when dates are posted.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Rally Takes the Train sends this note, not the Georgia state parks. Unsubscribe with a single click. <a href="/privacy">Privacy and email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="sam-kids-h"><h2 id="sam-kids-h">Which train for which child</h2>
<ul class="amx-age" role="list"><li><b>Under 2</b><span>Free on a lap on the Holiday Train. One hour, Santa and cookies, home by bedtime if you pick the 5 pm.</span></li><li><b>3 to 7</b><span>Day Out With Thomas in March and the Cordele Holiday Train in December are made for this age.</span></li><li><b>8 to 12</b><span>The Presidential Flyer: a lake crossing, a flag stop, a president&rsquo;s hometown and a farm in one day. In years it runs, the Halloween Express goes to Trunk or Treat on Main Street in Plains, costumes encouraged.</span></li><li><b>Teens</b><span>A Flyer in Deluxe (13 and up on regular trains) or Premium (16 and up), and the railroad history of the towns along the way.</span></li></ul>
<p>The Plains trips last six and a half hours door to door, so pack something quiet for the ride home. The cars are air conditioned, which keeps summer trips comfortable, and the long layover in Plains is the time to run around.</p></section>
'''
MAPP = 'https://www.google.com/maps/search/?api=1&amp;query=2459%20US%20Hwy%20280%20W%2C%20Cordele%2C%20GA%2031015'
MAPD = 'https://www.google.com/maps/search/?api=1&amp;query=105%209th%20Ave%20E%2C%20Cordele%2C%20GA%2031015'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="sam-before-h"><h2 id="sam-before-h">Will call, Zone A and Zone B</h2>
<div class="amx-depots"><div><h3>Downtown Cordele Depot</h3><p>105 9th Ave E, Cordele, GA 31015. The Holiday Train boards here, and it is the main office.</p>{ext(MAPD, "Directions to the depot")}</div><div><h3>Georgia Veterans State Park station</h3><p>2459 US Hwy 280 W, Cordele, GA 31015. The Presidential Flyer, Plains trips and most day trains board here; the Murder Mystery Dinner Train boards in Americus.</p>{ext(MAPP, "Directions to the park station")}</div></div>
<ul class="amx-dos" role="list"><li><b>Get there 35 to 45 minutes early for the Holiday Train.</b> Trains leave on time. Check in at Will Call inside the depot, where you will be sent to Zone A, right across from the depot, or Zone B at the 6th Street crossing.</li><li><b>Park in the marked excursion lots.</b> Use the lot next to the depot, Railway Park across the tracks, or the big lot between the SAM tracks and the CSX line. Do not park in the USPS loading area; cars there get towed. Look both ways when you cross the tracks.</li><li><b>The street in front of the depot is closed</b> on Holiday Train nights, and craft vendors and a SAM souvenir area set up inside.</li><li><b>Need to sit with friends on another booking?</b> Seats are assigned, so email SAMShortline@dnr.ga.gov or call 229-276-0755 ahead.</li><li><b>Leave the cooler at home.</b> No outside food, drinks or coolers on board (school groups with state-required meals excepted), no smoking or alcohol, and no pets; ADA service animals are welcome.</li><li><b>Flag stop rules.</b> Boarding a Flyer in Americus means waving the train down at Jackson Street, and it can arrive early.</li></ul>
</section>
'''
people = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="sam-people-h"><h2 id="sam-people-h">The Friends of the SAM</h2>
<p>The SAM Shortline is run by the Georgia Department of Natural Resources from its office on 9th Avenue East in Cordele, as part of the state park system. A volunteer support group, the Friends of the SAM, helps keep it going, and owners of private railcars bring their restored cars along. Buying a ticket, booking a group trip or joining the Friends all help the trains roll, and SAM gift cards are sold online.</p>
<div class="amx-trip__act">{ext(SITE, "samshortline.com")}{fh(FHI(679139), "Gift cards", "gift")}</div></section>
'''
share = f'''<aside class="amx amx-share" aria-labelledby="sam-share-h" data-ke-skip><img src="{CDN}resize=width:800/n7Ydz80DSu6e7QsEw6xi" alt="" width="800" height="421" loading="lazy" decoding="async"><div><h2 id="sam-share-h">Planning a Plains trip with the grandparents?</h2><p>Send them the Holiday Train times, the Flyer timetable and the fares in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

srcs = [(SITE, 'SAM Shortline Excursion Train official website'), (SITE + 'cordeleholidaytrain', 'Cordele Holiday Train page'),
        (SITE + 'presidentialflyer', 'Presidential Flyer page, fares and timetable'), (SITE + 'copy-of-excursions', 'Excursions by month'),
        (SITE + 'seating', 'Seating classes'), (SITE + 'history-of-the-sam', 'History of the SAM'), (SITE + 'copy-of-history-of-our-railroad-car', 'Visiting railroad cars'),
        ('https://fareharbor.com/embeds/book/samshortline/items/664226/?full-items=yes&amp;flow=no', 'Cordele Holiday Train on FareHarbor'),
        ('https://www.facebook.com/SAMShortline', 'SAM Shortline on Facebook')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">{t}{NT}</a></li>' for h, t in srcs)
       + '</ul><p>Dates, fares, timetable, boarding and parking come from samshortline.com and the trip notes on its FareHarbor listings, checked December 8, 2026; history from the railroad&rsquo;s History of the SAM and railroad car pages. Group and school rates are as the railroad listed them in October 2026.</p></details>')

FAQ = [
("Does the SAM Shortline have a Christmas train in 2026?", "Yes. The Cordele Holiday Train runs Fridays December 11 and 18 at 5, 6:30 and 8 pm and Saturdays December 12 and 19 at 3:30, 5, 6:30 and 8 pm from the downtown Cordele depot. The Plains Christmas Lighting train (November 28) and Candy Cane Express (December 4 and 5) have already run."),
("How much is the Cordele Holiday Train?", "Coach is $29 for adults and $19 for children 2 to 12, and children under 2 ride free on a lap. Deluxe is $39 for any age. Tax and handling are added at checkout."),
("What happens on the Cordele Holiday Train?", "It is a one hour ride for kids. Santa is on board handing out a gift to every passenger, holiday music plays, and hot chocolate and cookies are served."),
("Are Cordele Holiday Train tickets sold out?", "Not all of them. On December 8, 2026, eleven of fourteen departures were bookable on FareHarbor. The 3:30 pm train on December 12 and the 3:30 and 5 pm trains on December 19 no longer showed online; call 229-276-0755 to check."),
("Where does the SAM Shortline leave from in Cordele, GA?", "The Holiday Train boards at the downtown Cordele Depot, 105 9th Ave E. The Presidential Flyer and most day trips board at the Georgia Veterans State Park station, 2459 US Hwy 280 W. The Murder Mystery Dinner Train leaves from 329 South Jackson St. in Americus."),
("Where do I park for the Cordele Holiday Train?", "Use the lot next to the depot, Railway Park across the tracks, or the large lot between the SAM tracks and the CSX line, all signed for excursion parking. Do not park in the USPS loading area; you will be towed."),
("How long is the SAM Shortline train ride?", "The Holiday Train is about an hour and the Wine and Cheese Train an hour and a half. The Presidential Flyer leaves at 10 am and gets back at 4:30 pm, with two hours in Plains and 40 minutes at Archery. The Murder Mystery Dinner Train runs about two and a half hours."),
("How much are SAM Shortline Presidential Flyer tickets?", "Coach is $43.99 for adults, $33.99 for children 2 to 12 and $40.99 for seniors 62 and up and military. Deluxe is $53.99, Premium $93.99 (16 and up) and Chairman's Class $123.99 (18 and up, select dates), all plus tax and handling."),
("What is the difference between Coach, Deluxe, Premium and Chairman's?", "Coach has two forward facing seats on each side of the aisle. Deluxe has table seating with a drink and snack. Premium has lounge seating with lunch, drinks and snacks. Chairman's is the last car, with a private chef's lunch and an open observation platform. All seats are assigned."),
("When is Day Out With Thomas at the SAM Shortline in 2027?", "The railroad's calendar lists Day Out With Thomas on March 13, 14, 20, 21, 27 and 28, 2027, three weekends in a row."),
("Is there a train ride to Plains, Georgia?", "Yes. The Presidential Flyer and the Plains Express run from Georgia Veterans State Park to Plains, President Jimmy Carter's hometown. The Flyer also stops at Archery, the site of his boyhood farm, and can stop in Americus as a flag stop."),
("Why is the SAM Shortline called a rolling state park?", "It is part of Georgia's state park system under the Department of Natural Resources, and it is the only state park in Georgia that moves. The park experience is the train itself and the towns along the line."),
("What does SAM stand for?", "The Savannah, Americus & Montgomery Railway, founded from the Americus, Preston & Lumpkin Railroad that Samuel Hugh Hawkins and Americus investors started in 1884. It was renamed the SAM in 1888 when it was converted to standard gauge."),
("How did Cordele get its name?", "Cordele was laid out as the SAM railroad built east of Americus, and it is named for Samuel H. Hawkins's wife and daughter, who were both named Cordelia."),
("When did the SAM Shortline excursion train start?", "Its founders began putting the train together in 2000, spent two years finding and restoring the cars, and ran the first public excursion on October 26, 2002. The 2027 calendar lists 25th anniversary specials on October 22 and 23."),
("Can I bring food on the SAM Shortline?", "No outside food, drinks or coolers are allowed, except for school groups with state-required meals. A commissary car on the Presidential Flyer sells food and drinks, and Deluxe and higher classes include snacks or lunch."),
("Does the SAM Shortline run in January or August?", "No. The railroad's calendar shows no trains in January or August. Most trips run on Saturdays from February through December."),
("Does the SAM Shortline offer group and school rates?", "As of October 2026, groups of 20 or more had group rates on regular trips, and school groups of 20 or more with an ST-5 form paid $18 for students and teachers and $35 for chaperones. Group rates do not apply to the Holiday Train, dinner trains, Railfan Festival or Wine and Cheese Train."),
("How do I contact the SAM Shortline?", "Call the depot at 229-276-0755, Monday to Friday 8:30 am to 5 pm, or email SAMShortline@dnr.ga.gov. The office is at 105 9th Ave E, Cordele, GA 31015."),
("What other train attractions are near Cordele?", "The Thronateeska Heritage Center in Albany, with railroad exhibits, is about 34 miles away. Stone Mountain Scenic Railroad is about 130 miles, the Folkston Funnel train viewing platform about 131 miles and the Southeastern Railway Museum in Duluth about 141 miles."),
]
esc = lambda s: s.replace('&', '&amp;').replace("'", '&#x27;')
faq = (f'<h2 id="faq">SAM Shortline: <em>{len(FAQ)} questions riders ask</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Cordele Holiday Train 2026'), ('story', 'How the SAM built its towns'), ('ride', 'The Presidential Flyer timetable'),
    ('rides', '2027 trips and fares'), ('year', 'The year and ticket alerts'), ('kids', 'Which train for which child'),
    ('before', 'Boarding and parking'), ('nearby', 'Nearby rail stops'), ('faq', 'Questions riders ask')]) + '</ol></nav>'

# ---------- JSON-LD ----------
OLD_LD = re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O)
ld = json.loads(OLD_LD.group(1))
ld['@graph'] = [n for n in ld['@graph'] if n.get('@type') != 'Event']
DEP = {"@type": "TrainStation", "name": "SAM Shortline Depot, downtown Cordele", "address": {"@type": "PostalAddress", "streetAddress": "105 9th Ave E", "addressLocality": "Cordele", "addressRegion": "GA", "postalCode": "31015", "addressCountry": "US"}}
GVP = {"@type": "TrainStation", "name": "Georgia Veterans State Park Station", "address": {"@type": "PostalAddress", "streetAddress": "2459 US Hwy 280 W", "addressLocality": "Cordele", "addressRegion": "GA", "postalCode": "31015", "addressCountry": "US"}}
def off(p, name, url, av='InStock'): return {"@type": "Offer", "name": name, "price": p, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/" + av}
prov = {"@type": "Organization", "name": "SAM Shortline Excursion Train", "url": SITE}
HU = SITE + 'cordeleholidaytrain'; PU = SITE + 'presidentialflyer'
trips_ld = [
 {"@type": "TouristTrip", "@id": U + "#trip-cordele-holiday-train", "name": "Cordele Holiday Train 2026", "description": "One hour holiday train for kids from the downtown Cordele depot with Santa giving a gift to each passenger, holiday music, hot chocolate and cookies. December 11, 12, 18 and 19, 2026.", "touristType": ["Families", "Children"], "itinerary": DEP, "provider": prov,
  "offers": [off(29, "Adult coach", HU), off(19, "Child coach, ages 2 to 12", HU), off(39, "Deluxe, all ages", HU)]},
 {"@type": "TouristTrip", "@id": U + "#trip-presidential-flyer", "name": "Presidential Flyer", "description": "Day trip from Georgia Veterans State Park across Lake Blackshear to Plains (2 hour layover) and Archery (40 minutes), 10 am to 4:30 pm, with an Americus flag stop.", "touristType": ["Families", "History lovers"], "itinerary": [GVP, {"@type": "Place", "name": "Plains, Georgia"}, {"@type": "Place", "name": "Archery, Georgia"}], "provider": prov,
  "offers": [off(43.99, "Adult coach", PU), off(33.99, "Child coach, ages 2 to 12", PU), off(40.99, "Senior 62+ or military coach", PU), off(53.99, "Deluxe", PU), off(93.99, "Premium, ages 16 and up", PU), off(123.99, "Chairman's Class, ages 18 and up", PU)]}]
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'Museum' in ts or 'TouristAttraction' in ts:
        n['telephone'] = "+1-229-276-0755"; n['priceRange'] = "$19 to $123.99"
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Friday"], "opens": "17:00", "closes": "21:00", "validFrom": "2026-12-11", "validThrough": "2026-12-18", "description": "Cordele Holiday Train departures at 5, 6:30 and 8 pm"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Saturday"], "opens": "15:30", "closes": "21:00", "validFrom": "2026-12-12", "validThrough": "2026-12-19", "description": "Cordele Holiday Train departures at 3:30, 5, 6:30 and 8 pm"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Monday", "https://schema.org/Tuesday", "https://schema.org/Wednesday", "https://schema.org/Thursday", "https://schema.org/Friday"], "opens": "08:30", "closes": "17:00", "description": "Depot office hours"}]
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": "Cordele Holiday Train 2026", "value": "Adult coach $29, child 2 to 12 $19, Deluxe $39, under 2 free on a lap, plus tax and handling"},
                                   {"@type": "PropertyValue", "name": "Presidential Flyer", "value": "Coach $43.99 adult, $33.99 child, $40.99 senior or military; Deluxe $53.99; Premium $93.99; Chairman's $123.99; plus tax and handling"},
                                   {"@type": "PropertyValue", "name": "Season", "value": "Scheduled dates February to December; no trains in January or August"}]
    if 'WebPage' in ts: n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
    if 'BlogPosting' in ts: n['dateModified'] = '2026-12-08T08:00:00-05:00'
    if 'FAQPage' in ts: n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": q, "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": a}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += trips_ld
assert not any(n.get('@type') == 'Event' for n in ld['@graph'])
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'
XL = O[OLD_LD.end():]
# ---------- CSS / JS from A&M ----------
FONT = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..100,600..800&amp;display=swap">'
CSS = between(AMB, '<style id="amx-css">', '</style>')
REP = between(AM, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
REP = '\n'.join(l for l in REP.split('\n') if not any(k in l for k in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'rtt-free', 'rtt-book')))
JS = between(AM, '<script id="amx-js">', '</script>')
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
              'NAMES={"holiday-2027":"Cordele Holiday Train 2027","thomas-2027":"Day Out With Thomas 2027","flyer":"Presidential Flyer","wine":"Wine and Cheese Train","mystery":"Murder Mystery Dinner Train","halloween":"Halloween Express"}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"SAM Shortline: Cordele Holiday Train, Presidential Flyer and fares"'),
             ('"arkansas-missouri"', '"sam-shortline"'), ('"amx-1"', '"amx-sam-1"'), ('"ar-springdale"', '"ga-cordele"'),
             ('"Arkansas & Missouri Railroad"', '"SAM Shortline Excursion Train"'), ('"Springdale"', '"Cordele"'), ('"Arkansas"', '"Georgia"'),
             ('"Pick at least one trip."', '"Tick at least one."'),
             ('"The trips, cars and fares for the A&M train: "', '"Holiday Train times, Presidential Flyer stops and fares for the SAM Shortline: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-sam">
.rtt-post.rtt-post .amx ul.amx-time{list-style:none!important;margin:18px 0 8px!important;padding:0!important;border-left:4px solid var(--red)}
.rtt-post.rtt-post .amx .amx-time>li{display:grid;grid-template-columns:64px minmax(0,1fr);gap:0 14px;margin:0!important;padding:9px 0 9px 16px!important;border-bottom:1px solid var(--rule)}
.rtt-post.rtt-post .amx .amx-time>li::before,.rtt-post.rtt-post .amx .amx-time>li::marker{content:none!important;display:none!important}
.amx-time b{font:800 23px/1.05 "Archivo",sans-serif!important;font-stretch:66%!important;color:var(--red);font-variant-numeric:tabular-nums}
.amx-time span{font-size:15.5px;line-height:1.5}
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
#people .amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.amx-dos .amx-link,.amx-dos .amx-btn{margin-top:8px}
.rtt-post.rtt-post .amx-only{margin:22px 0 0}
.amx-tbl--times td.amx-tm{font:700 15px/1.6 "Nunito",sans-serif!important;font-stretch:100%!important;white-space:normal!important}
.amx-tbl--times td.amx-bk s{color:#8a7f75;text-decoration-thickness:2px}
.rtt-post.rtt-post .amx .amx-tbl--times table{min-width:0!important}
.rtt-post.rtt-post .amx .amx-tbl--times td{font:600 14.5px/1.5 "Nunito",sans-serif!important;font-stretch:100%!important;color:var(--ink)}
.rtt-post.rtt-post .amx .amx-tbl--times td.amx-tm{font-weight:700!important;white-space:nowrap!important}
.rtt-post.rtt-post .amx .amx-tbl--times td.amx-bk a{font-weight:800;display:inline-block;margin:0 8px 4px 0;color:var(--red)!important;font-weight:800}

.sam-slots a{display:inline-block;margin:0 10px 4px 0;font-weight:800;color:var(--red)!important}
.sam-gone{display:block;color:#8a7f75;font-size:14px}
.rtt-post.rtt-post .amx ul.sam-board>li{grid-template-columns:92px minmax(0,1fr)}
.sam-ap{font-style:normal;font-weight:800;color:var(--red);text-transform:uppercase;font-size:12.5px;letter-spacing:.06em;margin-right:4px}
.sam-board b{font-size:19px!important}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">\n' + toc + '\n' + xmas + story + ride + trips + year + kids + before + people + near + share
       + MORE + src + faq
       + '\n\n<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-georgia"><span aria-hidden="true">&larr;</span> All train museums in Georgia</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book', 'Bring Rally']:
    assert bad not in NEW.replace(LD, '').replace('magical-christmas-train-west-sacramento', ''), bad
mine = xmas + story + ride + trips + year + kids + before + people + share + src + faq
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', mine)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
open(W + 'body.html', 'w').write(NEW)
allv = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
print('words', len(allv.split()), 'bytes', len(NEW), 'faq', len(FAQ))
