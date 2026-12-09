import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'leadville-colorado-and-southern-railroad'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
AFF = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FH = lambda pk, cal=False: f'https://fareharbor.com/embeds/book/leadvillerailroad/items/{pk}/' + ('calendar/' if cal else '') + f'?{AFF}'
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
L = 'https://leadvillerailroad.com'
bk = lambda pk, label, k, cal=True, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{FH(pk, cal)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me when 2027 dates open', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
RIDE = '/christmas-train-rides/colorado/holiday-express-leadville'
CDN = 'https://cdn.filestackcontent.com/'
def fig(h, w, hh, alt, cap):
    return f'<figure class="amx-ph"><img src="{CDN}{h}" alt="{alt}" width="{w}" height="{hh}" loading="lazy" decoding="async"><figcaption>{cap} Photo: Leadville Railroad.</figcaption></figure>'

crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
row = re.search(r'<p class="rtt-mp-row">[\s\S]*?</p>\n</div>', ORIG).group(0)[:-len('\n</div>')]
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="CO">\n' + crumb
 + '<p class="rtt-post__meta"><span>Leadville, Colorado &middot; Updated December 8, 2026 &middot; 12 min read</span></p>'
 + '<p class="rtt-post__lede">The Leadville Railroad leaves its depot on East 7th Street at 10,152 feet and climbs the last surviving stretch of the old South Park High Line into the San Isabel National Forest. In December Santa boards at a mountain outpost, and the snow is real.</p>'
 + '<p class="rtt-mu-badges"><span class="rtt-mu-tag rtt-mu-tag--hr">Heritage railroad</span><span class="rtt-mu-tag rtt-mu-tag--x">Train rides</span><span class="rtt-mu-tag rtt-mp-status">Holiday Express daily to January 11, 2027; Winter Express from January 14</span></p>'
 + row + '</div>\n')

def xtrip(n, unit, h, k, body, act, cls='amx-trip amx-trip--xmas'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'
BOARD = [('Dec 9, 10, 14 to 17', '1:30 and 4:30 p.m.'),
         ('Dec 11 to 13, 18, 20, 21', '10:30 a.m., 1:30 and 4:30 p.m.'),
         ('Saturday, Dec 19', 'Four trains, adding a 7:15 p.m. evening run'),
         ('Tuesday, Dec 22', '10:30 a.m. open; 1:30 and 4:30 sold out'),
         ('Wednesday, Dec 23', 'All four trains sold out'),
         ('Dec 24 and 25', 'No trains'),
         ('Saturday, Dec 26', '10:30 and 1:30 sold out; 4:30 and 7:15 p.m. open'),
         ('Dec 27 to 31', '10:30 a.m., 1:30 and 4:30 p.m.'),
         ('Jan 1 to 3, 7 to 9', '1:30 and 4:30 p.m.'),
         ('Jan 4 to 6, 10, 11', '1:30 p.m. only; January 11 is the last Holiday Express')]
SEATS = [('Lounge Car', '$90', 'Booths in three heated cars, named Black, Red and Mint for their upholstery. Four-person booths on the downhill side, two-person booths raised on the uphill side; uneven parties may share. An attendant usually serves drinks and snacks you buy. Seats assigned the morning of the trip. $98.10 with fees online.'),
         ('1007 Coach', '$80', 'New for 2026: a heated coach with bus-style seats, groups of four facing each other or a row facing out, and quick access to the open cars. No tables. Assigned before the trip. $87.50 with fees.'),
         ('Holiday Coach', '$65', 'Cars 1002 and 1004, enclosed and heated, with bench seats in a row facing out. Open seating, first come first served. $71.60 with fees.')]
xmas = ('<section class="rtt-mp-sec amx amx-trips amx-xmas" id="christmas" aria-labelledby="amx-xmas-h"><h2 id="amx-xmas-h">Santa at the Mountain Outpost</h2>'
 '<p>The Holiday Express is a two-hour round trip, run daily from November 14, 2026 to January 11, 2027 apart from Thanksgiving, Christmas Eve and Christmas Day. Partway up, the train stops at Santa&rsquo;s Mountain Outpost and Santa climbs aboard to greet riders and pose for photos. Every ticket buys a heated seat, and anyone can step into the open-air cars to feel the snow and take a picture with the giant snow globe. The conductor narrates half the trip.</p>'
 + fig('9i5B4Nb4Q8S2zWROIhoM', 1800, 1200, 'The Leadville Railroad diesel and its coaches outlined in blue and white holiday lights at night in the snow', 'The Holiday Express after dark.')
 + '<ol class="amx-list" role="list">'
 + xtrip('2', 'hours', 'Holiday Express', 'Daily to January 11, 2027; 1:30 p.m. every day, 4:30 most days, 10:30 a.m. on busy days and 7:15 p.m. on December 19 and 26',
   '<p>Reservations are needed for every Holiday Express trip, and the railroad says December is one of the two times of year it sells out. On December 8 most departures still had seats; the gaps are in the board below. Pick up tickets at will call in the depot at least 30 minutes before departure, because seats unclaimed 15 minutes before the train leaves can be sold.</p>'
   '<p class="amx-trip__fare">Per person, ages 4 and up: Lounge Car $90, 1007 Coach $80, Holiday Coach $65, before FareHarbor fees. Children 3 and under ride free on a lap.</p>',
   bk(632884, 'Pick a Holiday Express train', 'holiday-express') + f'<a class="amx-link" href="{RIDE}">Our Holiday Express guide</a>')
 + '</ol><h3 class="amx-h3">The rest of the 2026 Holiday Express, as of December 8</h3><ul class="amx-cal" role="list">'
 + ''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in BOARD) + '</ul>'
 '<h3 class="amx-h3">Which holiday seat to book</h3><dl class="amx-roster">'
 + ''.join(f'<div><dt><b>{a}</b><span>{p} per person</span></dt><dd>{b}</dd></div>' for a, p, b in SEATS) + '</dl>'
 + fig('IhDuZ32hT0iu5jV53TbO', 1800, 1200, 'Looking back along the open-air car railing, hung with garland and lights, at the train curving through snowy pines', 'The open-air car on a winter run.')
 + '<p class="amx-note">No pets on holiday or winter trains, only trained service animals. Strollers and car seats should stay in the car. Engine and caboose seats are not sold for these trips. Schedule and seat types from leadvillerailroad.com, fares and sold-out departures from the railroad&rsquo;s FareHarbor calendar, checked December 8, 2026. Book through our buttons and Rally may earn a small commission at no extra cost to you. '
 + al('holiday-2027', 'Email me when the 2027 Holiday Express opens', 'amx-link') + '</p></section>')

TL = [('Late 1800s', 'Silver turns Leadville, nicknamed Cloud City, into one of the richest towns in the West, home of Horace Tabor and Baby Doe. The Denver, South Park &amp; Pacific, a Union Pacific subsidiary, finishes its narrow gauge &ldquo;High Line&rdquo; into town in 1884: 151 miles from Denver, crossing the Continental Divide twice.'),
      ('December 1987', 'Long after the mining rush, the line is still hauling freight for Burlington Northern, which no longer needs it. Local business owners Ken and Stephanie Olsen ask to buy it. They buy two GP9 diesel electric locomotives, 8 flat cars, 4 boxcars, 5 cabooses, the roundhouse, more than 14 miles of track and thousands of ties, spikes and rails.'),
      ('Memorial Day 1988', 'After turning freight cars into passenger cars, the Olsens run their first tourist train. They still own the line, now with their children helping run it day to day.'),
      ('Today', 'The railroad calls itself the last remaining section of the original Denver, South Park &amp; Pacific. Its 2026 Oktoberfest marked its 37th season.')]
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="amx-story-h"><h2 id="amx-story-h">Cloud City&rsquo;s last High Line</h2>'
 '<p>The name Leadville, Colorado &amp; Southern borrows from railroad history, but the company is its own: a family business that has run tourist trains in Leadville since 1988 on track first laid for silver. The conductors tell the town&rsquo;s stories on the way up, from the mining fortunes to its scandals.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{y}</b></dt><dd>{t}</dd></div>' for y, t in TL) + '</dl>'
 + fig('tZW62CmJSWSAjBtr8B6o', 1000, 526, 'A maroon Leadville Railroad diesel leads its cars around a snowy curve through evergreens with peaks behind', 'Winter on the High Line above the Arkansas valley.')
 + '<p>The train climbs about 1,000 feet out of a town that already sits above 10,000, through the San Isabel National Forest with views of Fremont Pass, Mount Elbert and Mount Massive, the two tallest peaks in Colorado, and the Upper Arkansas River Valley. Aspens turn gold, red and orange in fall, the high peaks keep snow into spring, and wildflowers cover the slopes in July.</p>'
 '</section><aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">A train ride that starts above 10,000 feet</h2><p>The depot is at 10,152 feet, so this ride begins higher than most mountain railroads in the country ever reach, then keeps climbing.</p></aside>')

line = '''<figure class="amx-prof" aria-labelledby="amx-prof-c"><svg viewBox="0 0 440 200" role="img" aria-labelledby="amx-prof-t amx-prof-d"><title id="amx-prof-t">Up the High Line from Leadville</title><desc id="amx-prof-d">An altitude sketch: the depot at 10,152 feet, then the train climbs about 1,000 feet into the San Isabel National Forest with views toward Fremont Pass, and returns the same way.</desc>
<path d="M20 160 C 90 150 140 120 200 100 S 330 52 420 40" fill="none" stroke="#231c19" stroke-width="4"/>
<path d="M20 170H420" stroke="#1f3326" stroke-width="1" opacity=".4"/>
<g class="amx-svg-dot"><circle cx="20" cy="160" r="7"/><circle cx="420" cy="40" r="6"/></g>
<g class="amx-svg-l"><text x="24" y="190">Depot 10,152 ft</text><text x="416" y="26" text-anchor="end">About 1,000 ft higher</text><text x="220" y="140" text-anchor="middle">San Isabel National Forest</text></g></svg>
<figcaption id="amx-prof-c">Not to scale. Every trip is a round trip that comes back down to the depot.</figcaption></figure>'''
TRIPS = [
 ('2', 'hours', 'winter', 'Winter Express', 633308, '1:30 p.m. on most Thursdays, Fridays and Saturdays plus some Sundays and holidays, January 14 to at least April 3, 2027', 'The Holiday Express without Santa: heated Lounge Car and 1007 Coach seats, open cars for snow photos, and a quieter train. Reservations suggested.', 'Lounge Car $90, 1007 Coach $80 before fees.', 'winter-express'),
 ('2.5', 'hours', 'summer', 'Summer Train Ride', 633356, 'June to August', 'The classic trip in coach seating: open-air cars, cars with a roof but no windows, and mostly enclosed cars, all padded seats facing the view. Coach is first come first served with no reservation needed, though Lounge Car, caboose and engine seats book ahead. Friendly leashed dogs may ride in coach with a signed waiver.', 'Fares on FareHarbor; a private caboose is $185 for your party, up to about 12 adults, on top of coach tickets.', 'summer'),
 ('9', 'Sept', 'fall', 'Fall Train Rides and Oktoberfest', 633447, 'September; weekends at 10 a.m., 2 p.m. and 5:30 p.m.', 'Aspen season and the busiest month after December, so reservations are needed. Oktoberfest trains follow. Bring coats: it has snowed on this ride in May, June, September and October.', 'Fares on FareHarbor.', 'fall'),
 ('5', 'specials', 'special', 'Special trains', 633315, 'Sweetheart Train February 13 to 15 (1:30 and 4:30), St. Patrick&rsquo;s Day March 17 and Easter Express March 28, 2027, both at 1:30', 'Couples ride the Lounge Cars on the Sweetheart Train, riders hunt gold coins for prizes on St. Patrick&rsquo;s Day, and kids get an Easter egg hunt on board during the second half of the Easter ride. Summer adds the Devils Tail BBQ Special, a 5:30 p.m. buffet dinner ride that sells out, and a three-hour Wildflower Special with a 30-minute guided tundra walk.', 'Fares on FareHarbor; 2026 BBQ and wildflower dates ran in July, August and September.', 'specials'),
]
trips = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="amx-trips-h"><h2 id="amx-trips-h">A year on the High Line</h2>'
 '<p>The railroad runs nearly all year, with each season&rsquo;s train using the same line and different cars.</p>' + line
 + '<ol class="amx-list" role="list">'
 + ''.join(xtrip(n, u, f'<a href="{FH(pk, True)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{name}{SR}</a>', k, f'<p>{body}</p><p class="amx-trip__fare">{fare}</p>', al(ak), 'amx-trip') for n, u, key, name, pk, k, body, fare, ak in TRIPS)
 + '</ol>' + fig('0C3i2vyHQoOSreU07dnU', 1000, 526, 'The Leadville train high on a rocky mountainside above a green valley in summer', 'Summer above the valley.')
 + '<p class="amx-note">Dates from leadvillerailroad.com and FareHarbor, checked December 8, 2026. The railroad has also sold packages pairing the train with zipline, rafting or barbecue.</p></section>')

fares = ('<section class="rtt-mp-sec amx amx-cars" id="fares" aria-labelledby="amx-fares-h"><h2 id="amx-fares-h">Seats and fares</h2>'
 '<p>The train carries about 150 enclosed and 150 open-air seats in coach. There are five restrooms on board, one of them accessible, and a boxcar concession sells ballpark-style food and drinks, including alcohol for adults. You may bring your own food and soft drinks, not alcohol.</p>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Leadville Railroad holiday and winter fares, checked December 8, 2026</caption><thead><tr><th scope="col">Seat</th><th scope="col">Listed fare</th><th scope="col">With fees</th><th scope="col">Under 4</th><th scope="col">Notes</th></tr></thead><tbody>'
 '<tr><th scope="row">Lounge Car</th><td>$90</td><td>$98.10</td><td>$0</td><td>Holiday and Winter Express; booths, assigned</td></tr>'
 '<tr><th scope="row">1007 Coach</th><td>$80</td><td>$87.50</td><td>$0</td><td>Holiday and Winter Express; heated, assigned</td></tr>'
 '<tr><th scope="row">Holiday Coach</th><td>$65</td><td>$71.60</td><td>$0</td><td>Holiday Express; heated, open seating</td></tr>'
 '<tr><th scope="row">Private caboose</th><td>$185</td><td>$185</td><td>$0</td><td>Summer and fall, whole party, plus coach tickets</td></tr>'
 '</tbody></table></div><p>Under 4 means children 3 and under on a lap. There is no senior discount; active and former military get one with ID, or call 1-866-386-3936 for the online code. Tickets are non-refundable. Date, time or car changes cost $6 per ticket, must be made before the original date and used within 90 days.</p></section>')

SEASONS = [('holiday-2027', 'Holiday Express 2027', True), ('winter-express', 'Winter Express', False), ('specials', 'Sweetheart, St. Patrick&rsquo;s and Easter trains', False), ('summer', 'Summer rides and BBQ trains', False), ('fall', 'Fall color and Oktoberfest', False)]
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="amx-year-h"><h2 id="amx-year-h">Know when the next season opens</h2>'
 '<ul class="amx-cal" role="list"><li><b>Jan to early Apr</b><span>Winter Express</span></li><li><b>Feb and Mar</b><span>Sweetheart, St. Patrick&rsquo;s Day and Easter trains</span></li><li><b>Jun to Aug</b><span>Summer rides, BBQ and wildflower specials</span></li><li><b>Sept and Oct</b><span>Aspen color and Oktoberfest</span></li><li><b>Mid-Nov to early Jan</b><span>Holiday Express with Santa</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="amx-alert-h"><h3 id="amx-alert-h">Get a note when tickets go on sale</h3><p>September and December are the two times this train fills. Choose the seasons you care about.</p>'
 '<fieldset><legend class="rtt-sr">Seasons to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the note</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">We at Rally Takes the Train send this, not the railroad, and only when your seasons are bookable. One click unsubscribes. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="amx-kids-h"><h2 id="amx-kids-h">Which ride for which kid</h2>'
 '<ul class="amx-age" role="list"><li><b>Under 4</b><span>Free on a lap. The two-hour Holiday Express with Santa partway up is the easiest sell; pick the Holiday Coach or 1007 Coach, since strollers and car seats are discouraged in the Lounge Car.</span></li><li><b>4 to 9</b><span>Santa and the snow globe in December, the onboard egg hunt at Easter, or a summer ride in the open cars.</span></li><li><b>10 and up</b><span>Fall aspens, the wildflower hike, or the St. Patrick&rsquo;s gold coin hunt.</span></li></ul>'
 '<ul class="amx-dos" role="list"><li><b>Altitude.</b> Little ones feel 10,000 feet too: water, snacks and a slow morning help.</li><li><b>Open cars are cold.</b> Hats, mittens and coats for anyone heading out to the snow globe.</li><li><b>Bathrooms on board,</b> so two hours is easy.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
assert panel.count('<div') == panel.count('</div>')
HL = re.search(r'<ul class="rtt-mp-hl" role="list">[\s\S]*?</ul>', ORIG).group(0)
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('Seasonal schedule; check leadvillerailroad.com before you go', 'Trains nearly all year: Holiday Express to January 11, 2027, Winter Express from January 14; summer and fall rides'),
             ('Fares are posted on the railroad&#x27;s website', 'Holiday and winter: Lounge Car $90, 1007 Coach $80, Holiday Coach $65 before fees; under 4 free on a lap'),
             ('About 2.5-hour narrated round trip; summer and winter rides', 'About 2.5-hour narrated round trip in summer and fall; 2 hours for holiday, winter and special trains'),
             ('About 2.5 hours for the ride', 'About 3 hours with check-in 30 minutes ahead'),
             ('checked October 19, 2026. Confirm before you go.</p>', 'checked December 8, 2026. Confirm before you go.</p>' + HL),
             ('<span>Where</span><a href="https://www.google.com/maps/search/?api=1&amp;query=Leadville%2C%20Colorado%20%26%20Southern%20Railroad%2C%20Leadville%2C%20CO" target="_blank" rel="noopener">Leadville, Colorado<span class="rtt-sr">(opens in a new tab)</span></a></li>',
              '<span>Where</span><a href="https://www.google.com/maps/search/?api=1&amp;query=Leadville%20Railroad%2C%20326%20E%207th%20St%2C%20Leadville%2C%20CO%2080461" target="_blank" rel="noopener">326 E. 7th St., Leadville, CO 80461<span class="rtt-sr">(opens in a new tab)</span></a></li><li><span>Phone</span><a href="tel:+18663863936">1-866-386-3936</a></li><li><span>Email</span><a href="mailto:conductor@leadvillerailroad.com">conductor@leadvillerailroad.com</a></li>')]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="amx-before-h"><h2 id="amx-before-h">Before you drive up to 10,152 feet</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>The depot</b> is at 326 E. 7th St., Leadville, about 100 miles from Denver. Parking is free on site; buses, RVs and oversized vehicles use the north lot.</li>'
 '<li><b>Mountain roads.</b> The railroad asks winter riders to check COtrip.org for pass closures and chain rules before they leave. Late arrivals and no-shows get no refund.</li>'
 '<li><b>Weather.</b> Trains run in all weather unless it is unsafe, with no refunds when they run. The railroad says even its summers are cool and winter is below freezing outside the heated cars, though Leadville gets more than 300 days of sun a year.</li>'
 '<li><b>Accessibility.</b> Summer trains have a ramp, an accessible car and an accessible restroom; on holiday and winter trips the Lounge Cars are used for wheelchair riders and space is limited. Note it in your booking. The railroad says its ramp does not meet ADA standards, and staff will help you board early.</li>'
 '<li><b>Rules.</b> No outside alcohol, no firearms, no smoking or vaping on board; crew directions must be followed.</li>'
 '<li><b>Around town.</b> Leadville has eight museums, which local guides say is more per person than any other Colorado city, a historic walking tour and the Molly Brown story. Turquoise Lake, Twin Lakes, Ski Cooper and trails for hiking, horseback riding and snowmobiling are close by.</li>'
 '<li><b>Reviews.</b> Tripadvisor riders single out the fall color and how relaxed the trip feels; the railroad shows a 4.6 star Google rating on its booking page.</li></ul>'
 + panel + '</section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
share = (f'<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="{CDN}xObDon7RSTWYKu1MLPUk" alt="The Leadville Railroad train winding through deep snow and pines" width="1000" height="526" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Taking the family up the mountain?</h2><p>Send everyone the Holiday Express times, seats and road tips.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')
more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (L + '/train-rides/holidayexpress/', 'Holiday Express'), (L + '/train-rides/', 'Schedule and pricing'), (L + '/history/', 'Railroad history'),
    (L + '/frequently-asked-questions/', 'FAQ and policies'), (L + '/car-types-onboard/', 'Car types on board'), (L + '/special-events-on-the-leadville-railroad/', 'Special events'),
    ('https://fareharbor.com/embeds/book/leadvillerailroad/', 'Leadville Railroad on FareHarbor')]) + '</ul>', 1)
old = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert old in src
src = src.replace(old, 'Facts come from the railroad&rsquo;s own website and FareHarbor booking pages and, for older history, Wikipedia. First written October 19, 2026; schedules, fares and policies rechecked December 8, 2026. Photos are the railroad&rsquo;s own.')

FAQ = [
 ('Does the Leadville Railroad have a Christmas train?', 'Yes. The Holiday Express runs daily from November 14, 2026 to January 11, 2027, except Thanksgiving and December 24 and 25. It is a two-hour round trip with heated seats, open cars for snow photos, and Santa boarding at his Mountain Outpost to greet riders.'),
 ('How much are Leadville Railroad tickets?', 'For holiday and winter trains, as of December 8, 2026: Lounge Car $90, 1007 Coach $80 and Holiday Coach $65 per person before fees ($98.10, $87.50 and $71.60 with fees). Children 3 and under ride free on a lap. Summer and fall fares are on FareHarbor.'),
 ('Where do I buy Leadville train tickets?', 'Online through the railroad&rsquo;s FareHarbor booking pages, linked from leadvillerailroad.com, or by phone at 1-866-386-3936. Tickets are held at will call in the depot; check in at least 30 minutes before departure.'),
 ('Is the Holiday Express sold out?', 'Mostly not, as of December 8, 2026. December 23 was sold out on all four trains, December 22 at 1:30 and 4:30, and December 26 at 10:30 and 1:30. Other dates through January 11 had seats.'),
 ('What times does the Holiday Express leave?', 'At 1:30 p.m. every operating day, with 4:30 p.m. most days, 10:30 a.m. on weekends and holiday weeks, and a 7:15 p.m. evening train on December 19 and 26, 2026.'),
 ('Where does the Leadville train leave from?', 'From the depot at 326 E. 7th St., Leadville, Colorado 80461, at 10,152 feet, about 100 miles from Denver. Parking is free, with a north lot for buses and RVs.'),
 ('How long is the Leadville train ride?', 'Summer and fall trips take about two and a half hours. Holiday Express, Winter Express and most special trains take two hours. All are round trips that return to the depot.'),
 ('Is there a map of the Leadville train route?', 'The railroad does not post a detailed route map. The train climbs about 1,000 feet out of Leadville into the San Isabel National Forest, with views of Fremont Pass, Mount Elbert, Mount Massive and the Upper Arkansas River Valley, then returns on the same track.'),
 ('Does the Leadville train run in winter?', 'Yes. After the Holiday Express ends January 11, the Winter Express runs at 1:30 p.m. on most Thursdays, Fridays and Saturdays plus some Sundays and holidays from January 14 to at least April 3, 2027.'),
 ('Can I bring my dog on the Leadville train?', 'In spring, summer and fall, friendly leashed dogs may ride in coach with a signed waiver. On Holiday Express and Winter Express trains only trained service animals are allowed.'),
 ('Is the Leadville train heated?', 'The Lounge Cars, the 1007 Coach and the Holiday Coach are heated. Summer coach seating is not, and the open-air cars are cold, so bring layers in any season.'),
 ('Can I get a refund on Leadville train tickets?', 'No. Tickets are non-refundable for any reason, including weather. Date, time or car changes cost $6 a ticket, must be made before the original date and used within 90 days.'),
 ('Is the Leadville Railroad wheelchair accessible?', 'Partly. Summer trains have a ramp, an accessible car and an accessible restroom; holiday and winter trains use the Lounge Cars, with limited space. The railroad says its ramp does not meet ADA standards. Note wheelchair needs in your booking.'),
 ('Can I bring food on the train?', 'Yes, your own food and non-alcoholic drinks are fine. The boxcar concession sells snacks, drinks and alcohol for adults.'),
 ('When did the Leadville Railroad start?', 'Ken and Stephanie Olsen bought the line from Burlington Northern in December 1987 and ran the first tourist train on Memorial Day weekend 1988. The line itself was finished in 1884 by the Denver, South Park &amp; Pacific, a Union Pacific subsidiary.'),
 ('Is it the same as the old Colorado &amp; Southern Railway?', 'No. The tourist railroad borrows the name but is a separate, family-owned company. It runs on the last remaining section of the Denver, South Park &amp; Pacific High Line, which Burlington Northern still owned as a freight line until 1987.'),
 ('Is there a senior or military discount?', 'There is no senior discount. Active and former military get a discount with ID at the ticket counter, or call 1-866-386-3936 for the online code.'),
 ('What other train rides are near Leadville?', 'The Breckenridge High Line Railroad Park is about 21 miles away, the Georgetown Loop Railroad about 44, the Moffat Road Railroad Museum in Granby about 61, and the Colorado Railroad Museum in Golden and the Cripple Creek &amp; Victor about 69.'),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = f'<h2 id="faq">Leadville Railroad: <em>{len(FAQ)} questions riders ask</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Holiday Express'), ('story', 'The High Line story'), ('trips', 'Rides all year'), ('fares', 'Seats and fares'), ('year', 'Ticket alerts'),
    ('kids', 'Which ride for which kid'), ('before', 'Before you go'), ('nearby', 'Nearby train rides'), ('faq', 'Questions')]) + '</ol></nav>'

ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
ld['@graph'] = [x for x in ld['@graph'] if x.get('@type') != 'Event']
LEDE = 'The Leadville Railroad climbs from 10,152 feet on the last of the South Park High Line; its Holiday Express with Santa runs daily to January 11, 2027.'
trip = lambda pk, name, desc, offers, dur: {"@type": "TouristTrip", "@id": f"{U}#trip-{pk}", "name": name, "description": desc, "touristType": "Families", "provider": {"@id": f"{U}#operator"},
    "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": FH(pk, True).replace('&amp;', '&')} for n, p in offers], "duration": dur}
TT = [trip(632884, 'Holiday Express', 'Two-hour holiday train with Santa boarding at his Mountain Outpost, daily November 14, 2026 to January 11, 2027.', [('Lounge Car', 90), ('1007 Coach', 80), ('Holiday Coach', 65)], 'PT2H'),
      trip(633308, 'Winter Express', 'Two-hour winter train in heated cars, January to April 2027.', [('Lounge Car', 90), ('1007 Coach', 80)], 'PT2H'),
      trip(633356, 'Summer Train Ride', 'Narrated 2.5-hour round trip in open and enclosed coach cars, June to August.', [('Private caboose for a party', 185)], 'PT2H30M')]
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k", ".amx-tbl"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T17:30:00-08:00'; n['description'] = LEDE
    if any(x in ts for x in ('Museum', 'TouristAttraction')) and n.get('@id', '').endswith('#museum'):
        n['description'] = LEDE
        n['priceRange'] = '$65 to $185'
        n['telephone'] = '+1-866-386-3936'
        n['email'] = 'conductor@leadvillerailroad.com'
        n['address'] = {"@type": "PostalAddress", "streetAddress": "326 E. 7th St.", "addressLocality": "Leadville", "addressRegion": "CO", "postalCode": "80461", "addressCountry": "US"}
        n['foundingDate'] = '1988'
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Holiday Express fares', 'Elevation')] + [
            {"@type": "PropertyValue", "name": "Holiday Express fares", "value": "Lounge Car $90, 1007 Coach $80, Holiday Coach $65 per person before fees; 3 and under free on a lap"},
            {"@type": "PropertyValue", "name": "Elevation", "value": "Depot at 10,152 feet"}]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += TT
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-lcs')
EXTRA = ('<style id="amx-lcs-css">.rtt-post.rtt-post.amx-page figure.amx-ph{margin:22px 0!important;padding:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 '.rtt-post.rtt-post.amx-page .amx-share img{object-fit:cover}</style>')
JS = R('amsrc/amx.js')
NAMES = {k: H.unescape(l) for k, l, _ in SEASONS}
NAMES.update({'holiday-express': 'Holiday Express'})
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Leadville Railroad: Holiday Express with Santa, seats, fares and tips'),
             ('"arkansas-missouri"', '"leadville-railroad"'), ('"amx-1"', '"amx-lcs-1"'), ('"ar-springdale"', '"co-leadville"'),
             ('"Arkansas & Missouri Railroad"', '"Leadville, Colorado & Southern Railroad"'), ('"Springdale"', '"Leadville"'), ('"Arkansas"', '"Colorado"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + trips + fares + year + kids + before + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-colorado"><span aria-hidden="true">&larr;</span> All train museums in Colorado</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'new.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'Amazon', 'coloring'] if w in txt])
