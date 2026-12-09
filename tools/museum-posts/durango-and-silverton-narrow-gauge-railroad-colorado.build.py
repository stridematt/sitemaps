# Durango & Silverton Narrow Gauge Railroad, Dec 8 2026 (agent 3): A&M (amx) design, RULE ZERO + RULE ONE.
# Original had no kids mode and no Museum Verified block. Kept: crumb, passport (rtt-mu-pass) + share row, glance/contact panel,
# nearby, more links, claim box, sources, crosslinks, every true history fact. Removed: flip book, Bring Rally along, coloring box, book CTA.
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'durango-and-silverton-narrow-gauge-railroad-colorado'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
DT = 'https://durangotrain.com'
UP = DT + '/wp-content/uploads/'
ETX_PEX = 'https://www.etix.com/ticket/e/1054966/2026-the-polar-expresstrain-ride-ds-durango-durango-and-silverton-narrow-gauge-railroad'
ETX_CAS = 'https://www.etix.com/ticket/e/1032253/cascade-canyon-winterspring-durango-durango-and-silverton-narrow-gauge-railroad'
ETX_YARD = 'https://www.etix.com/ticket/e/1044715/behind-the-scenes-tour-durango-durango-and-silverton-narrow-gauge-railroad'
ETX_RAG = 'https://www.etix.com/ticket/e/1056186/ragtime-train-durango-durango-and-silverton-narrow-gauge-railroad'
ETX_PASS = 'https://www.etix.com/ticket/m/9194/2027-season-pass'
RIDE = '/christmas-train-rides/colorado/polar-express-train-ride-durango'
bk = lambda u, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me when 2027 dates open', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
CR = 'Photo: Durango &amp; Silverton Narrow Gauge Railroad.'
CRA = 'Photo: Austin White for the Durango &amp; Silverton Narrow Gauge Railroad.'
def fig(p, w, hh, alt, cap, cr=CR):
    return f'<figure class="amx-ph"><img src="{UP}{p}" alt="{alt}" width="{w}" height="{hh}" loading="lazy" decoding="async"><figcaption>{cap} <span>{cr}</span></figcaption></figure>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'

# ---------------------------------------------------------------- head
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
row = re.search(r'<p class="rtt-mp-row">[\s\S]*?</p>\n</div>', ORIG).group(0)[:-len('\n</div>')]
assert 'rtt-mu-pass' in row
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="CO">\n' + crumb
 + '<p class="rtt-post__meta"><span>Durango, Colorado &middot; Updated December 8, 2026 &middot; 16 min read</span></p>'
 + '<p class="rtt-post__lede">Since July 1882 Durango&rsquo;s narrow gauge has climbed a ledge cut into the Animas Canyon for silver ore. This December it runs THE POLAR EXPRESS by night and the Cascade Canyon train by day, both from the 1882 depot on Main Avenue, with a free museum in the roundhouse out back.</p>'
 + '<p class="rtt-mu-badges"><span class="rtt-mu-tag rtt-mu-tag--hr">Heritage railroad with a museum</span><span class="rtt-mu-tag rtt-mu-tag--x">Train rides</span><span class="rtt-mu-tag rtt-mu-tag--x">Free museum</span><span class="rtt-mu-tag rtt-mp-status">THE POLAR EXPRESS nightly to January 2; Cascade Canyon winter train to April 30; Silverton trains due back summer 2027</span></p>'
 + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
# Remaining nights from the railroad's 2026 calendar image (blue = value, yellow = standard, red = peak)
V, S, P = 'value', 'standard', 'peak'
T3, T4, T2 = '4:55, 6:30, 8:00', '4:25, 6:00, 7:35, 9:10', '4:55, 6:30'
NIGHTS = [('Wed', 'Dec 9', V, T3), ('Thu', 'Dec 10', V, T3), ('Fri', 'Dec 11', P, T3), ('Sat', 'Dec 12', P, T4), ('Sun', 'Dec 13', P, T3),
          ('Mon', 'Dec 14', S, T2), ('Tue', 'Dec 15', S, T2), ('Wed', 'Dec 16', S, T3), ('Thu', 'Dec 17', P, T3), ('Fri', 'Dec 18', P, T3),
          ('Sat', 'Dec 19', P, T4), ('Sun', 'Dec 20', P, T4), ('Mon', 'Dec 21', P, T4), ('Tue', 'Dec 22', P, T4), ('Wed', 'Dec 23', P, T4),
          ('Thu', 'Dec 24', P, T4), ('Fri', 'Dec 25', None, 'No trains, Christmas Day'), ('Sat', 'Dec 26', P, T3), ('Sun', 'Dec 27', S, T3),
          ('Mon', 'Dec 28', V, T3), ('Tue', 'Dec 29', V, T3), ('Wed', 'Dec 30', S, T3), ('Thu', 'Dec 31', P, T3), ('Fri', 'Jan 1', S, T3), ('Sat', 'Jan 2', V, T3)]
nights = ('<ul class="dsx-cal" role="list" aria-label="Polar Express nights left, December 9, 2026 to January 2, 2027">'
 + ''.join(f'<li class="dsx-cal__d dsx-{t or "off"}"><b>{wd} <span>{d}</span></b><i>{t or "closed"}</i><small>{tm}{" pm" if t else ""}</small></li>' for wd, d, t, tm in NIGHTS)
 + '</ul><p class="dsx-key"><span class="dsx-value">Value</span><span class="dsx-standard">Standard</span><span class="dsx-peak">Peak</span> Departure times are p.m., from the railroad&rsquo;s 2026 Polar Express calendar.</p>')
pex_tbl = ('<div class="amx-tbl dsx-tbl"><table><caption class="rtt-sr">THE POLAR EXPRESS Train Ride fares in Durango, 2026, as posted by the railroad and checked December 8</caption><thead><tr><th scope="col">Night</th><th scope="col">Coach adult</th><th scope="col">Deluxe adult</th><th scope="col">First class</th><th scope="col">Children 2 to 11</th></tr></thead><tbody>'
 '<tr><th scope="row">Value</th><td>$42.12</td><td>$52.92</td><td>$72.36</td><td>Coach $31.32, deluxe $42.12; first class is one price for everyone 2 and up</td></tr>'
 '<tr><th scope="row">Standard</th><td>$61.56</td><td>$77.76</td><td>$93.96</td><td>Coach $50.76, deluxe $66.96</td></tr>'
 '<tr><th scope="row">Peak</th><td>$66.96</td><td>$83.16</td><td>$100.44</td><td>Coach $56.16, deluxe $72.36</td></tr>'
 '</tbody></table></div>')
CAS_TBL = [('Standard coach', '$97', '$87', 'All', 'Vintage enclosed coach, every departure day; child fare is ages 4 to 11'),
           ('San Juan (deluxe)', '$134', '$134', 'All', 'November 20 to January 3; one fare for adults and children'),
           ('Knight Sky (first)', '$183', '$183', 'All', 'Glass-domed first class car, most of the winter'),
           ('Red Mountain, Prospector (first)', '$172', '$172', 'All', 'Table and chair first class on set winter and spring dates'),
           ('Yankee Girl (first)', '$172', '', '21+', 'Adults only, January, February and late April'),
           ('Alamosa parlor (first)', '$199', '', '21+', 'Adults only, January 9 to April 30'),
           ('Cinco Animas (presidential)', '$215', '', '21+', 'Adults only, November 20 to January 3')]
cas_tbl = ('<div class="amx-tbl dsx-tbl"><table><caption class="rtt-sr">Cascade Canyon Winter Train round-trip fares, 2026 to 2027 season, including the 8% Historic Preservation Fee, checked December 8, 2026</caption><thead><tr><th scope="col">Car</th><th scope="col">Adult</th><th scope="col">Child</th><th scope="col">Ages</th><th scope="col">When it runs</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c or "&mdash;"}</td><td>{d}</td><td>{e}</td></tr>' for a, b, c, d, e in CAS_TBL).replace('&mdash;', 'n/a') + '</tbody></table></div>')
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="dsx-xmas-h"><h2 id="dsx-xmas-h">Polar Express nights out of 479 Main Avenue</h2>'
 '<p>The railroad calls THE POLAR EXPRESS Train Ride its most popular event of the year, and in Durango it is a narrow gauge steam train that does the pulling. The 2026 run started on time on November 20, after crews spent most of November rebuilding flood-damaged track in the Animas Valley, and it goes every night to January 2, 2027, except Thanksgiving and Christmas Day. On December 8 the railroad&rsquo;s page was still selling seats.</p>'
 + fig('2025/03/AustinWhite_DurangoTrain_PolarExpress_112224-08.webp', 2048, 1366, 'Families in coats and pajamas crowd the evening platform at the Durango depot beside a red Polar Express coach hung with a wreath', 'Boarding night at the Durango depot.', CRA)
 + '<ol class="amx-list" role="list">'
 + xtrip('65', 'minutes on the train', 'THE POLAR EXPRESS Train Ride', 'Nightly to January 2, 2027 (no trains Thanksgiving or December 25) &middot; mostly 4:55, 6:30 and 8:00 p.m.; 4:25 to 9:10 p.m. on the busiest nights &middot; Durango Depot, 479 Main Avenue',
   '<p>The show starts before you board: the railroad stages a short performance on the platform as the train steams into the station, so come no earlier than half an hour before your departure and no later than 20 minutes before. Final boarding is 10 minutes out. On the way north the car&rsquo;s chefs pour hot chocolate and hand out a cookie while the book is read aloud. At the North Pole you watch thousands of lights from the warm coach and wave to Santa and his elves, who then ride back with you; Santa walks every car and hands each passenger the first gift of Christmas. Every child gets a bell. Allow two hours for the whole outing.</p>'
   '<p>All cars are heated and decorated, and most have a restroom; family-size portable restrooms stand next to the museum. A wheelchair-friendly coach with a hydraulic lift and an accessible restroom rides on this train. It is an alcohol-free event, and pajamas are encouraged, with a coat on top for the wait outside.</p>'
   '<p class="amx-trip__fare">Coach from $42.12 adults and $31.32 children 2 to 11 on value nights, up to $100.44 for first class on peak nights. The posted prices include the railroad&rsquo;s 8% Historic Preservation Fee.</p>',
   bk(ETX_PEX, 'Pick a Polar Express night', 'polar-express') + f'<a class="amx-link" href="{RIDE}">Our Durango Polar Express guide</a>' + ext(DT + '/events/the-polar-express-train-ride/', 'Railroad&rsquo;s Polar Express page'), 'amx-trip amx-trip--xmas')
 + '</ol>'
 '<h3 class="amx-h3">Which nights cost less</h3>'
 '<p>Durango prices each night in one of three tiers. Weeknights early and late in the run are value nights; the stretch from December 17 to New Year&rsquo;s Eve is almost all peak, with four trains a night from the 19th to the 24th. These are the nights still on the calendar after December 8.</p>'
 + nights + pex_tbl +
 '<p>The three cars differ in seating, not in the story. Standard coach has forward-facing padded seats, two to a seat, so a family of four sits in two rows and the children get the window. Deluxe has roomy overstuffed seats that flip so your group faces each other, and the cocoa comes in a ceramic Polar Express mug you keep, with one tote per reservation. First class seats you at tables and chairs in a car with its own Christmas theme, with the same mug and tote.</p>'
 '<p class="amx-note">Polar Express tickets are non-refundable within 60 days of departure, and changes inside that window carry a service fee unless you move up to a pricier car or date. The railroad says certain nights and cars sell first but it often has seats even on the same day, so check before giving up. Calendar, fares and policies from durangotrain.com, checked December 8, 2026. ' + al('polar-2027', 'Email me when the 2027 Polar Express opens', 'amx-link') + '</p>'
 '<h3 class="amx-h3">Cascade Canyon in daylight</h3>'
 '<p>The other December train is the Cascade Canyon Winter Train, a 5.25-hour round trip that leaves the same depot at 9:15 a.m., follows the Animas River 26 miles into the San Juan National Forest and stops for an hour at Cascade Canyon, where there is a fire to warm up by and a riverside walk. It is back at 2:30 p.m. The railroad pairs heated vintage coaches with an open gondola car for photographs, and a concession car sells hot drinks and snacks; boxed lunches can be ordered a day ahead. December dates are the 11th to 13th, 18th to 24th and 26th to 31st, then select dates to April 30.</p>'
 + fig('2024/04/DSC_6812-scaled.jpg', 2560, 1709, 'A black narrow gauge steam locomotive leads yellow coaches past snow-covered pines in the Animas Valley under a blue sky', 'A winter train in the snow north of Durango.')
 + cas_tbl +
 '<div class="amx-show"><p><b>A whole railroad day</b><span>The Cascade train is back at 2:30 p.m., the free museum is open until 4 on train days, and the first Polar Express leaves at 4:25 or 4:55. Children under 4 ride the Cascade train free on a lap. Neighbors take note: residents of La Plata and eight nearby Colorado counties, and seven New Mexico counties, get 20% off standard class on Cascade departures through December 13, by phone only at (888) 872-4607 with proof of residence at the window.</span></p></div>'
 '<p>' + bk(ETX_CAS, 'Book the Cascade Canyon train', 'cascade-canyon') + ' ' + ext(DT + '/excursions/cascade-canyon-winter-train/', 'Cascade Canyon schedule and cars') + '</p></section>')

# ---------------------------------------------------------------- 2. History
TL = [
 ('1880', 'The Denver &amp; Rio Grande Railway founds Durango as its railroad town on the Animas River.'),
 ('1881', 'Rails reach Durango on August 5, and work on the line to Silverton starts that fall. At least 500 laborers, mostly Chinese and Irish immigrants paid $2.25 a day, blast a shelf into the canyon granite.'),
 ('1882', 'In January the Durango depot is finished; it still stands in its original form. In July, about nine months after the start, trains reach Silverton and begin hauling gold and silver ore.'),
 ('1887', 'More narrow gauge pushes out of Silverton, two years after Otto Mears finishes his toll road to Ouray and the town reaches 1,100 people.'),
 ('1893', 'In the Panic of 1893 silver falls from $1.05 to 63 cents an ounce and ten large Silverton mines close; later, trucks and highways chip away at the freight. Durango had already lost most of its downtown to the fire of 1889.'),
 ('1918', 'The federal government runs the railroad during the First World War, and the flu kills a tenth of Silverton&rsquo;s people in six weeks.'),
 ('1947', 'With the branch near abandonment, railroad staff sell it to tourists. On June 24 a summer train called The Silverton starts running, and locomotives and coaches are later painted yellow to match.'),
 ('1950s', 'Hollywood arrives: Ticket to Tomahawk, Across the Wide Missouri, Denver &amp; Rio Grande, Viva Zapata and Around the World in 80 Days all film the train. Butch Cassidy and the Sundance Kid follows in 1969.'),
 ('1960s', 'Regulators refuse the Rio Grande&rsquo;s request to drop the line because so many people ride it. It becomes a National Historic Landmark, and the American Society of Civil Engineers names it a National Historic Civil Engineering Landmark in 1968.'),
 ('1969', 'The Rio Grande abandons the track south of Durango, leaving the Silverton branch cut off from the rest of the system.'),
 ('1981', 'On March 25 Charles E. Bradshaw Jr. of Florida buys the 45-mile branch with its buildings and rolling stock and forms the D&amp;SNG. Engine 481 steams again after 20 years.'),
 ('1980s', 'Cars are weatherized for winter, nearly 10,000 ties are replaced, engines 497 and 480 are restored, and the bigger K-36 and K-37 engines finally reach Silverton. In 1985 the railroad buys back the Silverton depot; by 1986 four trains a day run there and a fifth goes to Cascade.'),
 ('1989', 'The 1881 roundhouse burns that winter with all six operating locomotives inside. Every one is restored, and a new roundhouse opens on the same site in early 1990 behind a facade of salvaged brick.'),
 ('1998', 'The railroad&rsquo;s museum opens in eight stalls of the new 15-stall roundhouse.'),
 ('2026', 'Late October and early November storms send historic runoff down the Animas. About 300 feet of roadbed north of the Hermosa Creek bridge washes out; crews finish the upper canyon on November 6 and the valley on November 12, and winter trains start on time November 20.'),
]
strip = '''<figure class="amx-prof dsx-strip" aria-labelledby="dsx-strip-c"><svg viewBox="0 0 460 230" role="img" aria-labelledby="dsx-strip-t dsx-strip-d"><title id="dsx-strip-t">Durango to Cascade Canyon to Silverton</title><desc id="dsx-strip-d">A sketch of the line. From the Durango Depot the track runs north up the Animas Valley past Hermosa and Rockwood, the last stop with road access, to the Cascade Canyon wye at 26 miles, where winter trains turn. Summer trains continue through roadless wilderness past the Needleton and Elk Park flag stops to Silverton at 45.4 miles.</desc>
<path d="M20 70 L430 70" stroke="#231c19" stroke-width="5" stroke-linecap="round"/>
<path d="M20 70 L254 70" stroke="#8c1005" stroke-width="5" stroke-linecap="round"/>
<path d="M200 96 L430 96" stroke="#1f3326" stroke-width="3" stroke-dasharray="6 5"/>
<g class="amx-svg-dot"><circle cx="20" cy="70" r="8"/><circle cx="80" cy="70" r="5"/><circle cx="196" cy="70" r="5"/><circle cx="254" cy="70" r="7"/><circle cx="330" cy="70" r="5"/><circle cx="396" cy="70" r="5"/><circle cx="430" cy="70" r="8"/></g>
<g class="amx-svg-l"><text x="20" y="44" text-anchor="start">Durango 0</text><text x="80" y="124" text-anchor="middle">Hermosa</text><text x="196" y="44" text-anchor="middle">Rockwood</text><text x="254" y="124" text-anchor="middle">Cascade 26 mi</text><path d="M330 30 L330 62" stroke="#231c19" stroke-width="1"/><text x="330" y="22" text-anchor="middle">Needleton</text><text x="396" y="124" text-anchor="middle">Elk Park</text><text x="440" y="44" text-anchor="end">Silverton 45.4</text></g>
<g class="amx-svg-trip"><text x="137" y="168" text-anchor="middle">Winter trains: Durango to Cascade</text><text x="315" y="200" text-anchor="middle">No roads past Rockwood: wilderness</text></g></svg>
<figcaption id="dsx-strip-c">A sketch, not to scale. Red is the winter run to the Cascade Canyon wye, 26 miles; summer trains go the full 45.4 miles to Silverton. Needleton and Elk Park are flag stops for hikers.</figcaption></figure>'''
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="dsx-story-h"><h2 id="dsx-story-h">A shelf blasted for ore</h2>'
 '<p>The Rio Grande sold this branch as a scenic route from the first summer, but it was laid for freight: ore from the San Juan mines, an estimated $300 million worth of precious metals over the years. The hardest piece was the High Line, a ledge cut into the canyon wall where the train still runs high above the Animas River gorge. That a branch built for silver is still running owes everything to the passengers who kept showing up after the mines gave out.</p>'
 + strip +
 '<h3 class="amx-h3">Ore line, movie set, tourist line</h3>'
 '<p>The timeline below is the short version. The long one includes a federal takeover in the First World War, narrow gauge equipment requisitioned for Alaska in the Second, and a Durango smelter that switched from silver to uranium for the war and the Cold War that followed. What saved the branch in 1947 was not ore but a summer train and a few staff members who promoted it; the film crews and the crowds did the rest.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{y}</b></dt><dd>{t}</dd></div>' for y, t in TL) + '</dl>'
 '<h3 class="amx-h3">The floods of fall 2026</h3>'
 '<p>Two storms in late October and early November sent the Animas over its banks and took out track south of Hermosa. The railroad&rsquo;s crews and local contractors worked around the clock, even as some of them dealt with flooding at home, and the Polar Express and the Cascade train both opened on schedule. One last major repair site remains in the upper canyon, and the railroad says it is working ahead of the heavy snow so the full route to Silverton is ready for summer 2027.</p>'
 '<p>Today the D&amp;SNG belongs to American Heritage Railways. Its steam engines date from 1923 to 1925 and burn coal or oil, and diesels share the work; the roster counts ten narrow gauge steam locomotives, eight of them in running order, and ten diesels, six bought since 2020. Some cars date to the 1880s. The shop crews keep all of it going with skills very few people still practice.</p>'
 + fig('2021/01/DSC_0417-scaled.jpg', 2560, 1709, 'A steam locomotive pulls a long line of yellow coaches around a bend beside the green Animas River below steep forested canyon walls', 'Summer in the Animas Canyon, the stretch the floods spared.')
 + '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">Steam every year since 1882</h2><p>The line has carried trains between Durango and Silverton since 1882 and is one of the few places in the country with continuous steam operation. It is a National Historic Landmark District, and with the Cumbres &amp; Toltec it is one of only two surviving pieces of the Rio Grande&rsquo;s narrow gauge network.</p></aside>')

DM = [('The D&amp;SNGRR Museum', 'Free, 12,000 square feet, inside working roundhouse stalls, with D&amp;RGW artifacts given by railroad families and retired workers.'),
      ('The High Line', 'The ledge blasted in 1881 and 1882, where summer trains ride high above the Animas River gorge.'),
      ('The Durango Depot', 'Built in January 1882, kept in its original form, and the starting point for every trip.'),
      ('K-36 and K-37 engines', 'Big Rio Grande engines that never reached Silverton until the D&amp;SNG rebuilt bridges and track in the 1980s.'),
      ('Galloping Goose No. 5', 'The Rio Grande Southern motorcar that once carried mail and passengers, now restored for special trips.'),
      ('Horseshoe Curve and the High Bridge', 'Two landmarks on the summer run to Silverton.')]
museum = ('<section class="rtt-mp-sec amx" id="museum" aria-labelledby="dsx-mus-h"><h2 id="dsx-mus-h">Eight stalls of free history</h2>'
 '<p>Walk to the back of the rail yard and you are in the D&amp;SNGRR Museum, opened in 1998 in eight stalls of the 15-stall roundhouse built after the 1989 fire. Admission is free, and the railroad adds exhibits often enough that it asks you to come back. Much of the collection was given or lent by local families and former railroad workers, especially from the Denver &amp; Rio Grande Western, and it covers railroading, transportation and mining.</p>'
 + fig('2022/07/train-photo-in-museum.jpeg', 800, 533, 'Rio Grande steam locomotive 476 under the wooden roof of the roundhouse museum, with an American flag and vintage cars nearby', 'Engine 476 inside the museum stalls.')
 + '<p>Children head for the model train, which the railroad keeps adding to, and the Animas River display, a 600-gallon aquarium stocked with rainbow trout. Staff know both the history and how the railroad runs today, and there is a large shelf of railroad history books if a question needs more digging. School groups can book a guided tour in advance.</p>'
 '<p class="amx-note">Museum hours: 10 a.m. to 4 p.m. every day a train runs, and Wednesday to Sunday the rest of the year; closed Thanksgiving and Christmas Day, as the railroad posted them December 8, 2026. Our October page listed longer summer hours; check the museum page before a summer visit. Show your D&amp;S ticket at the Animas Museum, the county history museum in the 1904 Animas City School, for $1 off adult admission and 50 cents off a child&rsquo;s.</p>'
 + fig('2025/07/new-museum-exhibit-6_25_25-scaled.webp', 2560, 1920, 'Visitors look at a large skeleton display surrounded by vintage cars and wildlife mounts inside the roundhouse museum', 'A newer exhibit in the museum hall, June 2025.')
 + '</section><aside class="amx amx-dm" aria-label="Don&rsquo;t miss in Durango"><div class="rtt-mp-dm"><p class="rtt-mu-k">Don&rsquo;t miss</p><ol class="rtt-mp-dm__list" role="list">'
 + ''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in DM) + '</ol></div></aside>')

# ---------------------------------------------------------------- 3. Other trips
TRIPS = [
 ('45', 'miles each way', 'silverton-2027', 'Scenic round trip to Silverton', 'Summer season, May to October &middot; about 9.25 hours with a two-hour layover',
  'The trip the line was built for: 45.4 miles up the Animas past Horseshoe Curve, across the High Bridge and along the High Line, about three and a half hours each way, with two hours in Silverton. Beyond Rockwood there are no roads at all, only designated wilderness. Silverton, laid out in 1874, is listed on the National Register as a whole town, and the railroad says it brings more than 140,000 riders a year into the middle of old Blair Street. In 2026 the season was scheduled from May 2 to November 1.',
  '2027 dates and fares were not on the railroad&rsquo;s booking page on December 8, 2026, while crews finish the last flood repair in the upper canyon.', None),
 ('26', 'miles each way', 'cascade-canyon', 'Cascade Canyon Winter Train', 'Select dates November 20 to April 30 &middot; 9:15 a.m. from Durango, back 2:30 p.m.',
  'The winter half of the line, in heated coaches with an hour by the fire at Cascade Canyon. Special winter editions in 2026 included the Snowdown Balloon Rally Train in January, the Shamrock Express with Celtic music on March 17 and the Ragtime Train for the Durango ragtime festival.',
  'Standard coach $97 adults, $87 children 4 to 11, under 4 free on a lap; deluxe and first class $134 to $215.', ETX_CAS),
 ('2', 'hours in the cab', 'cab-rides', 'Locomotive cab ride', 'Year round by phone only &middot; ages 18 and up',
  'Ride with the engineer and fireman in a K-class oil-burning steam engine or a diesel, depending on the day. In summer the cab ride is the three and a half hours to Silverton; in winter it is the two hours to Cascade Canyon, coming back in a heated coach. You get overalls, a shirt, an engineer&rsquo;s hat, eye and ear protection and gloves to keep; bring lace-up boots and a water bottle.',
  '$1,100 all in. A one-way motor car ride with a maintenance crew, May to October, is $550, or $1,566 for both on the Silverton run. Call (970) 385-8875; no refunds within 14 days.', None),
 ('90', 'minutes on foot', 'yard-tours', 'Behind the Scenes yard tour', 'Summer only, May to October &middot; 10 a.m., noon and 2 p.m. daily',
  'A guide takes you through the yard, machine shop, roundhouse, car shop, rolling stock and museum. Minimum age 6, closed-toe shoes, and you should be able to stand for an hour and a half and walk half a mile over rocky ground. Tours meet at the depot.',
  '$20 ages 12 and up, $12 ages 6 to 11.', None),
 ('5', 'Goose No.', 'goose', 'Galloping Goose No. 5 excursions', 'A few dates a year &middot; Cascade in April, Silverton in September (2026)',
  'The Rio Grande Southern&rsquo;s restored motor railcar runs its own trips: to Cascade Canyon with a 45-minute layover, and the full run to Silverton. There is no restroom aboard the Goose, so stops at Hermosa and Rockwood matter, and lunch is your own or a boxed one.',
  '2026 fares: $130 to Cascade, $195 to Silverton, all in.', None),
 ('40', 'hikers a day', 'wilderness', 'Wilderness access', 'Summer, May 19 to October 17 in 2026 &middot; book by phone, (888) 872-4607',
  'The train drops backpackers at the Needleton and Elk Park flag stops for the Weminuche Wilderness, with a cap of 40 people a day at Needleton. To be picked up you flag the train from the east side of the track by waving your hands across your knees.',
  'Flag-stop tickets bought from the conductor are $35 a person, exact fare.', None),
]
trips = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="dsx-trips-h"><h2 id="dsx-trips-h">Cascade, Silverton or the cab</h2>'
 '<p>Outside the Polar Express season, the choice is about distance and patience. The summer train goes all the way to Silverton and takes most of a day; the winter train turns at Cascade Canyon. For riders who want to see how it all works, there are cab rides, a shop tour and the Galloping Goose. Cards for seasons not on sale carry an alert button.</p>'
 + '<ol class="amx-list" role="list">'
 + ''.join(xtrip(n, u, name, k, f'<p>{body}</p><p class="amx-trip__fare">{fare}</p>',
       bk(link, 'Book the Cascade train', key) if link else al(key)) for n, u, key, name, k, body, fare, link in TRIPS)
 + '</ol>'
 + fig('2024/04/DSC_0744-Pano-copy-3-scaled.jpg', 2560, 1296, 'Passengers lean from a red open-platform car as the train curves along a snowy cliff above the Animas Canyon', 'Riders on an open platform above the winter canyon.')
 + '<p class="amx-note">Trips, fares and rules from durangotrain.com, checked December 8, 2026. Cab rides, motor car rides, wilderness drops and groups of 20 or more are booked by phone. Private Nomad charters are arranged through the group office at (970) 385-8875.</p></section>')

# ---------------------------------------------------------------- 3b. Cars and fares
cars = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="dsx-cars-h"><h2 id="dsx-cars-h">Coach, gondola, parlor or the Cinco Animas</h2>'
 '<p>Every regular train carries four classes, and the car you choose sets the price more than the date does. All seats are assigned, and a round trip has to be booked in one class; if there is room on the morning of your ride, the ticket office will split you into different cars for the extra fare.</p>'
 '<dl class="amx-roster">'
 '<div><dt><b>Standard</b><span>coach or gondola</span></dt><dd>Vintage enclosed coaches with forward-facing padded seats and windows that open, or open-air gondolas for the views. Seat width matches an economy airline seat; extra-space seating costs more.</dd></div>'
 '<div><dt><b>Deluxe</b><span>the San Juan</span></dt><dd>A reconfigured version of the 1887 San Juan coach with roomy, reversible, overstuffed seats three across. On the Polar Express the deluxe seats face each other.</dd></div>'
 '<div><dt><b>First class</b><span>five cars</span></dt><dd>Red Mountain and Prospector (tables and chairs), Yankee Girl (built in 1880, rebuilt and renamed in 2014 for the biggest mine in the Red Mountain district), the Alamosa parlor car of 1881 with an outdoor platform for its 24 riders, and the Knight Sky, a glass-domed car built in Durango in 2012. An attendant, unlimited soft drinks, a morning pastry, a souvenir mug and a tote come with the seat.</dd></div>'
 '<div><dt><b>Presidential</b><span>Cinco Animas, 21+</span></dt><dd>A private car with Pullman berth seating, an observation parlor and a large outdoor viewing platform for that car alone.</dd></div>'
 '</dl>'
 '<p>Regular fares are listed under each trip above. A 2027 season pass costs $350 for adults and $320 for children: unlimited standard class on regular trains as space allows, 10% off selected special trains (not the Polar Express) and no backpack fees. ' + ext(ETX_PASS, 'Season pass') + ' ' + ext(DT + '/classes-service/', 'Classes of service') + '</p>'
 + fig('2021/03/Winter-Photography-Gondola.jpg', 1353, 903, 'Riders in winter coats stand in a yellow open gondola car taking photos of snowy pines', 'The open gondola on a winter train.')
 + '</section>')

SEASONS = [('silverton-2027', 'Silverton trains, summer 2027', True), ('polar-2027', 'THE POLAR EXPRESS 2027', True), ('goose', 'Galloping Goose No. 5 trips', False),
           ('yard-tours', 'Behind the Scenes yard tours', False), ('narrow-gauge-day', 'Narrow Gauge Day picnic', False), ('photo', 'Photo specials', False)]
NAMES = {'silverton-2027': 'Durango to Silverton trains 2027', 'polar-2027': 'THE POLAR EXPRESS in Durango 2027', 'goose': 'Galloping Goose No. 5 excursions (Durango)',
         'yard-tours': 'D&SNG Behind the Scenes yard tours', 'narrow-gauge-day': 'Narrow Gauge Day in Durango', 'photo': 'D&SNG photo specials',
         'cab-rides': 'D&SNG locomotive cab rides', 'wilderness': 'D&SNG wilderness access', 'cascade-canyon': 'Cascade Canyon Winter Train'}
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="dsx-year-h"><h2 id="dsx-year-h">The Durango calendar</h2>'
 '<p>The railroad runs every month, but which train you can take depends on the season and the snow. This is the pattern from its 2026 and early 2027 listings.</p>'
 '<ul class="amx-cal" role="list"><li><b>Nov to Jan</b><span>THE POLAR EXPRESS nightly, November 20 to January 2, plus the Cascade Canyon train on select days.</span></li>'
 '<li><b>Jan to Mar</b><span>Cascade Canyon trains, the Snowdown Balloon Rally Train at the end of January, a winter photo special and the Shamrock Express on St. Patrick&rsquo;s Day.</span></li>'
 '<li><b>Mar to Apr</b><span>The Ragtime Train on March 31, 2027 (on sale now, ' + ext(ETX_RAG, 'tickets') + '), daily Cascade trains most of March and April, and Galloping Goose trips to Cascade.</span></li>'
 '<li><b>May 1</b><span>Narrow Gauge Day: a free community picnic at the depot, 11 a.m. to 2 p.m. in 2026, with equipment on display and the museum open.</span></li>'
 '<li><b>May to Oct</b><span>Silverton trains, yard tours, motor car rides and wilderness drops; Goose trips to Silverton in September.</span></li>'
 '<li><b>Fall</b><span>Leaf season in the canyon, the Cowboy Poetry Train and a night photo special in the Animas Canyon.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="dsx-alert-h"><h3 id="dsx-alert-h">Tell me when Durango opens these</h3><p>The Polar Express goes on sale months ahead and its peak nights fill first, and the 2027 Silverton schedule is still to come. Pick what you want and we will send one note when booking opens.</p>'
 '<fieldset><legend class="rtt-sr">Durango trains to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the dates</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This list belongs to Rally Takes the Train, not the railroad. We write only about the trains you pick, and every email has a one-click way off. <a href="/privacy">Our privacy page</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="dsx-kids-h"><h2 id="dsx-kids-h">Matching the train to the child</h2>'
 + fig('2025/03/santagreets-4755bb6d.webp', 2048, 1365, 'Santa, a girl in a red coat, the conductor and a boy in pajamas wave from a lit stage at night', 'Santa and the Polar Express cast greet the train.')
 + '<ul class="amx-age" role="list"><li><b>Under 4</b><span>The Polar Express is the right length, about an hour on board; its price chart starts child fares at age 2. By day, the museum&rsquo;s model train and trout tank are free. On the Cascade train, under 4s ride free on a lap.</span></li>'
 '<li><b>4 to 7</b><span>Cascade Canyon: just over two hours each way with a fire and a walk in the middle. Book a car with a restroom close by; every coach on the line has one.</span></li>'
 '<li><b>8 and up</b><span>Ready for the summer run to Silverton, about nine and a quarter hours with the layover. Six-year-olds and up can take the yard tour.</span></li>'
 '<li><b>Grown-up rail fans</b><span>Cab rides and motor car rides are for 18 and over, and the presidential and some first class cars are 21 and over.</span></li></ul>'
 '<ul class="amx-dos" role="list"><li><b>Layers, always.</b> The canyon is colder than town, and the cars are warm; a coat that comes off easily beats a heavy sweater.</li>'
 '<li><b>Sunglasses</b> for the open gondola, where cinders from the engine can blow back.</li>'
 '<li><b>Snacks are sold aboard.</b> Every train has a concession car; boxed lunches for the day trains must be ordered at least a day ahead.</li>'
 '<li><b>Pajamas for the Polar Express</b>, with snow boots for the platform. Check pockets for holes, as the story warns.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
assert panel.count('<div') == panel.count('</div>')
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>Train times vary by season. Museum: summer daily from early morning to 7 pm; winter Wednesday to Sunday 10 am to 4 pm plus train days</dd>', '<dd>Train times vary by season. Museum: 10 am to 4 pm every day a train runs, Wednesday to Sunday otherwise; closed Thanksgiving and Christmas</dd>'),
             ('<dd>Museum free; train fares vary by excursion and class of service</dd>', '<dd>Museum free. Polar Express $31.32 to $100.44; Cascade Canyon $87 to $215; fares include the 8% preservation fee</dd>'),
             ('<dd>Silverton round trip May 2 to November 1, 2026; Cascade Canyon Winter Train late November to early May; locomotive cab rides by phone</dd>', '<dd>Cascade Canyon Winter Train November 20 to April 30; Silverton trains in summer (2027 dates to come); locomotive cab rides by phone</dd>'),
             ('checked October 19, 2026. Confirm before you go.</p>', 'checked December 8, 2026. Confirm before you go.</p>')]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
HL = re.search(r'<ul class="rtt-mp-hl" role="list">[\s\S]*?</ul>', ORIG).group(0)
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="dsx-before-h"><h2 id="dsx-before-h">Getting to the depot on time</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Be seated 30 minutes early</b> on the day trains, or your seats may go to people waiting; no-shows are not refunded. The Polar Express has its own window: no earlier than 30 minutes, ideally 20, final boarding at 10.</li>'
 '<li><b>Parking.</b> The railroad&rsquo;s paid lot is on College Drive next to McDonald&rsquo;s, $6 a car for the Polar Express. You can buy a parking ticket with your train tickets or pay at the lot that morning. Public parking and City of Durango transit also reach the depot.</li>'
 '<li><b>Roads after the floods.</b> Colorado 151 south of Pagosa Springs reopened November 24, and CDOT expects a temporary road at the US 160 Piedra River bridge before Christmas. Check COtrip before you drive in, as the railroad advises.</li>'
 '<li><b>Accessibility.</b> One car has a wheelchair lift, an accessible restroom and room to move; it runs on the Polar Express. Book special needs by phone at (877) 872-4607.</li>'
 '<li><b>Changes and refunds.</b> Call (970) 247-2733 or (888) 872-4607; changes cannot be made online. Regular trips: $14 per adult and $7 per child to cancel, nothing back inside 5 days. Special and licensed events: nothing back inside 60 days.</li>'
 '<li><b>House rules.</b> Service animals only, no smoking or vaping anywhere aboard, no personal alcohol (first class cars and the concession car sell it to those 21 and up) and no firearms.</li>'
 '<li><b>Groups of 20 or more</b> book through the group office, (970) 385-8875.</li></ul>'
 + panel.replace('</dl>', '</dl>' + HL, 1) + '</section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
assert 'rtt-mp-near' in near
share = (f'<aside class="amx amx-share" aria-labelledby="dsx-share-h" data-ke-skip><img src="{UP}2024/04/DSC_0415-scaled.jpg" alt="A steam locomotive and yellow coaches follow a bend of the icy Animas River beneath rock walls" width="2560" height="1709" loading="lazy" decoding="async"><div><h2 id="dsx-share-h">Planning Durango with someone?</h2><p>The Polar Express nights left, both winter fare tables and the parking tips, in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

# ---------------------------------------------------------------- kept from the original
more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (DT + '/events/the-polar-express-train-ride/', 'D&amp;SNG: THE POLAR EXPRESS Train Ride (calendar and 2026 pricing)'), (DT + '/the-polar-express-faqs/', 'D&amp;SNG: Polar Express FAQ'),
    (DT + '/excursions/cascade-canyon-winter-train/', 'D&amp;SNG: Cascade Canyon Winter Train'), (DT + '/classes-service/', 'D&amp;SNG: Classes of service'),
    (DT + '/ride-us/important-information/', 'D&amp;SNG: Important information and policies'), (DT + '/history/', 'D&amp;SNG: Train history'),
    (DT + '/dsng-museum/', 'D&amp;SNG: Museum'), (DT + '/locomotive-and-motor-car-rides/', 'D&amp;SNG: Locomotive and motor car rides'),
    (DT + '/dsng-yard-tours/', 'D&amp;SNG: Behind the Scenes tour'), (DT + '/wilderness-access/', 'D&amp;SNG: Wilderness access'),
    (DT + '/travel-update/', 'D&amp;SNG: Travel and flood recovery updates'), (DT + '/hot-deals/', 'D&amp;SNG: Hot deals and season pass')]) + '</ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src
src = src.replace(OLD, 'Facts come from the railroad&rsquo;s own website, its 2026 Polar Express calendar and price chart, its travel updates and, for the construction crews and some history, Wikipedia. First written October 19, 2026; trains, fares, hours and policies checked again December 8, 2026. Photos are the railroad&rsquo;s own.')

FAQ = [
 ('Where is the Durango &amp; Silverton Narrow Gauge Railroad?', 'Every train leaves the Durango Depot at 479 Main Avenue in downtown Durango, Colorado 81301. Summer trains run 45.4 miles north along the Animas River to Silverton, and winter trains go 26 miles to the wye at Cascade Canyon. The free museum is at the back of the rail yard, inside the roundhouse.'),
 ('Is the Durango Silverton train running right now?', 'Yes, on its winter schedule. After floods in late October and early November 2026, crews rebuilt the damaged track and THE POLAR EXPRESS and the Cascade Canyon Winter Train both started on time on November 20. The full run to Silverton returns for the summer 2027 season once a last repair in the upper canyon is done.'),
 ('When is the Polar Express in Durango in 2026?', 'Every night from November 20, 2026 to January 2, 2027, except Thanksgiving and Christmas Day. Most nights have trains at 4:55, 6:30 and 8:00 p.m.; December 5, 12, 19 and 20 to 24 have four, at 4:25, 6:00, 7:35 and 9:10 p.m., and December 14 and 15 have two.'),
 ('How much are Polar Express tickets in Durango?', 'It depends on the night and the car. On value nights coach is $42.12 for adults and $31.32 for children 2 to 11; on peak nights it is $66.96 and $56.16. Deluxe runs $52.92 to $83.16 for adults, and first class is $72.36 to $100.44 for everyone 2 and up. The posted 2026 prices include the 8% Historic Preservation Fee.'),
 ('What is the difference between coach, deluxe and first class on the Durango Polar Express?', 'Coach has forward-facing seats, two to a seat, with cocoa and a cookie. Deluxe has roomy seats that flip so your group faces each other, and the cocoa comes in a ceramic Polar Express mug you keep, with one tote per reservation. First class puts you at tables and chairs in a themed car with the same mug and tote.'),
 ('When should we arrive for the Polar Express in Durango?', 'No earlier than 30 minutes before departure, and ideally 20 minutes before, so you see the show on the platform as the train steams in. Final boarding is 10 minutes before departure. Allow two hours in all for a ride of about 65 minutes.'),
 ('How do I buy Durango &amp; Silverton train tickets?', 'Online through the railroad&rsquo;s booking pages at durangotrain.com, which sell through Etix, or by phone at (970) 247-2733 or (877) 872-4607. Changes and cancellations have to be made by phone. Cab rides, motor car rides, wilderness drops and groups of 20 or more are phone-only.'),
 ('What is the Durango &amp; Silverton train schedule?', 'In winter the Cascade Canyon train leaves Durango at 9:15 a.m. and returns at 2:30 p.m. on select dates from November 20 to April 30, and the Polar Express runs evenings to January 2. Summer trains to Silverton run May to October; the 2027 summer schedule was not posted on December 8, 2026.'),
 ('How much does the Durango &amp; Silverton train cost?', 'For the 2026 to 2027 winter, the Cascade Canyon train is $97 for adults and $87 for children 4 to 11 in a standard coach, $134 in the deluxe San Juan and $172 to $215 in first class and presidential cars, all including the 8% preservation fee. Children under 4 ride free on a lap. Summer Silverton fares for 2027 are not out yet.'),
 ('How long is the Durango to Silverton train ride?', 'About 9.25 hours round trip, including a two-hour layover in Silverton; the ride is roughly three and a half hours each way. The winter Cascade Canyon train is about 5.25 hours, and the Polar Express about an hour on the train.'),
 ('What is the Cascade Canyon Winter Train?', 'A winter round trip from Durango 26 miles up the Animas River into the San Juan National Forest, with an hour at Cascade Canyon for a fireside break, photos or a walk by the river. It runs in heated vintage coaches with an open gondola car, on select dates from November 20 to April 30.'),
 ('Is the Durango &amp; Silverton Railroad Museum free?', 'Yes. The D&amp;SNGRR Museum charges no admission and adds exhibits often. It opened in 1998 in eight stalls of the 15-stall roundhouse and covers railroading, transportation and mining, especially the Denver &amp; Rio Grande Western.'),
 ('What are the Durango train museum hours?', 'The museum posts 10 a.m. to 4 p.m. every day a train runs and Wednesday to Sunday the rest of the time. It closes on Thanksgiving and Christmas Day. Hours checked December 8, 2026.'),
 ('Can you ride in the locomotive on the Durango &amp; Silverton?', 'Yes, if you are 18 or older. A locomotive cab ride costs $1,100 all in: three and a half hours to Silverton in summer or two hours to Cascade Canyon in winter, in a K-class steam engine or a diesel. Call (970) 385-8875; it cannot be booked online.'),
 ('Where do you park for the Durango train?', 'In the railroad&rsquo;s paid lot on College Drive next to McDonald&rsquo;s. The Polar Express rate is $6 a car. You can buy parking with your train tickets or pay at the lot on the morning of your ride, and there is public parking and city transit downtown.'),
 ('What is the cancellation policy for the Durango &amp; Silverton train?', 'Regular trips cost $14 per adult and $7 per child to cancel, with no refund within 5 days. Special and licensed events, including the Polar Express, are non-refundable within 60 days of departure. No-shows are not refunded, and changes must be made by phone.'),
 ('Is the Durango &amp; Silverton train wheelchair accessible?', 'One car has a wheelchair lift, an accessible restroom and a spacious interior, and it runs on the Polar Express. Tell a reservation agent about any special needs when you book, by phone at (877) 872-4607. Only service animals may ride.'),
 ('When was the Durango &amp; Silverton railroad built?', 'The Denver &amp; Rio Grande reached Durango on August 5, 1881 and started toward Silverton that fall. Crews blasted a shelf into the Animas Canyon walls, and trains reached Silverton in July 1882. The line has run ever since, first for ore and then mostly for passengers.'),
 ('Is the Durango &amp; Silverton a National Historic Landmark?', 'Yes. It is a National Historic Landmark District, and the American Society of Civil Engineers named it a National Historic Civil Engineering Landmark in 1968. The Durango Depot, finished in January 1882, is preserved in its original form.'),
 ('What happened to the Durango roundhouse?', 'The 1881 roundhouse burned in the winter of 1989 with all six operating locomotives inside. All were damaged and all were restored. A new roundhouse opened on the same site in early 1990 with a facade of bricks saved from the old one, and eight of its stalls hold the museum.'),
 ('How many locomotives does the Durango &amp; Silverton have?', 'Ten narrow gauge steam locomotives, eight of them operational, and ten narrow gauge diesels, six bought since 2020. The steam engines date from 1923 to 1925 and burn coal or oil. K-36 and K-37 engines restored in the 1980s now run to Silverton.'),
 ('Who owns the Durango &amp; Silverton Narrow Gauge Railroad?', 'American Heritage Railways. Charles E. Bradshaw Jr. founded the D&amp;SNG when he bought the line from the Denver and Rio Grande Western on March 25, 1981.'),
 ('Can you get off the train in the wilderness on the Durango &amp; Silverton?', 'Yes, in summer. Wilderness access trains stop at the Needleton and Elk Park flag stops for the Weminuche Wilderness (May 19 to October 17 in 2026), with a cap of 40 people a day at Needleton. Book by phone at (888) 872-4607. Rockwood is the last stop with road access.'),
 ('Can large groups ride the Durango &amp; Silverton train?', 'Yes. The group office books 20 or more seats for tour groups, reunions, church and business groups, clubs, weddings and birthdays, and arranges private Nomad charters. Call (970) 385-8875 or use the group request form on the railroad&rsquo;s site.'),
 ('What train museums are near the Durango &amp; Silverton?', 'The Ridgway Railroad Museum is about 61 miles north. The Cumbres &amp; Toltec Scenic Railroad, the other surviving piece of the Rio Grande narrow gauge, runs from Chama, New Mexico, about 76 miles away, to Antonito, Colorado. In Durango, the Animas Museum takes $1 off adult admission when you show your train ticket.'),
]
stripf = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">Durango &amp; Silverton: <em>{len(FAQ)} questions riders ask</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Polar Express and Cascade in December'), ('story', 'The canyon line story'), ('museum', 'The roundhouse museum'), ('trips', 'Silverton, cab rides and more'),
    ('cars', 'Classes of service'), ('year', 'The year and ticket alerts'), ('kids', 'Which train for which child'), ('before', 'Before you go'),
    ('nearby', 'Nearby'), ('faq', 'Questions riders ask')]) + '</ol></nav>'

# ---------------------------------------------------------------- structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = 'The Durango & Silverton Narrow Gauge Railroad has run steam trains on the 1882 Denver & Rio Grande line up the Animas Canyon since 1882; in winter it runs THE POLAR EXPRESS and the Cascade Canyon train, with a free museum in the roundhouse.'
DEPOT = {"@type": "Place", "name": "Durango Depot", "address": {"@type": "PostalAddress", "streetAddress": "479 Main Ave", "addressLocality": "Durango", "addressRegion": "CO", "postalCode": "81301", "addressCountry": "US"}}
def trip(key, name, desc, url, offers, dur):
    t = {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "provider": {"@id": f"{U}#operator"}, "itinerary": DEPOT, "url": url}
    if offers: t["offers"] = [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": url} for n, p in offers]
    if dur: t['duration'] = dur
    return t
TT = [trip('polar-express', 'THE POLAR EXPRESS Train Ride, Durango', 'Licensed Polar Express steam train from the Durango Depot to the North Pole and back with cocoa, a reading of the book, a light show and Santa; nightly November 20, 2026 to January 2, 2027 except Thanksgiving and Christmas Day.', ETX_PEX,
           [('Coach adult, value night', 42.12), ('Coach child 2 to 11, value night', 31.32), ('Coach adult, peak night', 66.96), ('Deluxe adult, value night', 52.92), ('Deluxe adult, peak night', 83.16), ('First class, value night', 72.36), ('First class, peak night', 100.44)], 'PT1H5M'),
      trip('cascade-canyon', 'Cascade Canyon Winter Train', 'Round trip from Durango 26 miles up the Animas River to Cascade Canyon with a 60-minute layover, heated vintage coaches; select dates November 20, 2026 to April 30, 2027.', ETX_CAS,
           [('Standard coach adult', 97), ('Standard coach child 4 to 11', 87), ('San Juan deluxe', 134), ('First class', 172), ('Presidential, Cinco Animas, 21+', 215)], 'PT5H15M'),
      trip('silverton', 'Scenic round trip to Silverton', 'Summer steam train 45.4 miles each way from Durango to Silverton through the Animas Canyon with a two-hour layover; 2027 dates to be announced.', DT + '/', [], 'PT9H15M'),
      trip('cab-ride', 'Locomotive cab ride', 'Ride with the engineer and fireman in the locomotive cab to Silverton in summer or Cascade Canyon in winter; ages 18 and up, booked by phone at (970) 385-8875.', DT + '/locomotive-and-motor-car-rides/', [('Cab ride, all in', 1100)], None)]
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T17:30:00-08:00'; n['description'] = LEDE
    if 'Museum' in ts:
        n['description'] = LEDE
        n['priceRange'] = 'Museum free; trains $31 to $215 per rider'
        n['isAccessibleForFree'] = True
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "name": "D&SNGRR Museum, days without trains", "dayOfWeek": [f"https://schema.org/{d}" for d in ('Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday')], "opens": "10:00", "closes": "16:00"}]
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares')] + [
            {"@type": "PropertyValue", "name": "Museum hours", "value": "10 am to 4 pm every day a train runs and Wednesday to Sunday otherwise; closed Thanksgiving and Christmas Day"},
            {"@type": "PropertyValue", "name": "THE POLAR EXPRESS 2026", "value": "Coach $42.12 to $66.96 adults, $31.32 to $56.16 children 2 to 11; deluxe $52.92 to $83.16 adults; first class $72.36 to $100.44; includes 8% preservation fee"},
            {"@type": "PropertyValue", "name": "Cascade Canyon Winter Train 2026 to 2027", "value": "Standard coach $97 adults, $87 children 4 to 11; deluxe $134; first class $172 to $199; presidential $215; under 4 free on a lap"},
            {"@type": "PropertyValue", "name": "Reservations", "value": "(970) 247-2733 or (877) 872-4607"}]
        n['subjectOf'] = (n.get('subjectOf') if isinstance(n.get('subjectOf'), list) else ([n['subjectOf']] if n.get('subjectOf') else [])) + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": stripf(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": stripf(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-dsng')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
P = '.rtt-post.rtt-post.amx-page '
EXTRA = ('<style id="amx-dsng-css">' + P + 'figure.amx-ph{margin:22px 0!important;padding:0!important}'
 + P + 'figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 + P + 'figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 + P + 'figure.amx-ph figcaption span{display:block;font-size:12px}'
 + P + '.amx-share img{object-fit:cover}'
 + P + '.amx-show span{display:block;font-size:15px;line-height:1.5;margin-top:6px}'
 + P + '#christmas .amx-trip__n span,' + P + '#trips .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 + P + '.amx-prof svg text{font-size:13px}'
 + P + 'ul.dsx-cal{list-style:none!important;margin:16px 0 8px!important;padding:0!important;display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:6px}'
 + P + 'ul.dsx-cal>li.dsx-cal__d{margin:0!important;padding:8px 9px!important;border:1px solid #231c19;background:#f8f4ee;display:flex;flex-direction:column;gap:2px;min-height:78px}'
 + P + 'ul.dsx-cal>li.dsx-cal__d:before{display:none!important;content:none!important}'
 + P + '.dsx-cal__d b{font:800 15px/1.1 "Archivo",sans-serif;font-stretch:72%;text-transform:uppercase;letter-spacing:.02em;color:#231c19}'
 + P + '.dsx-cal__d b span{font-stretch:100%}'
 + P + '.dsx-cal__d i{font-style:normal;font:700 11px/1.2 "Archivo",sans-serif;text-transform:uppercase;letter-spacing:.08em}'
 + P + '.dsx-cal__d small{font-size:12px;line-height:1.3;color:#3b322d}'
 + P + '.dsx-cal__d.dsx-value{border-left:6px solid #5b7fae}' + P + '.dsx-cal__d.dsx-value i{color:#2f4f7a}'
 + P + '.dsx-cal__d.dsx-standard{border-left:6px solid #b8862a}' + P + '.dsx-cal__d.dsx-standard i{color:#7a5410}'
 + P + '.dsx-cal__d.dsx-peak{border-left:6px solid #8c1005;background:#fbeeea}' + P + '.dsx-cal__d.dsx-peak i{color:#8c1005}'
 + P + '.dsx-cal__d.dsx-off{opacity:.6;border-style:dashed}'
 + P + 'p.dsx-key{font-size:13px!important;color:#5b4f47!important;margin:6px 0 18px!important}'
 + P + 'p.dsx-key span{display:inline-block;padding:2px 8px;margin-right:6px;font-weight:700;border-left:5px solid;background:#f8f4ee}'
 + P + 'p.dsx-key .dsx-value{border-color:#5b7fae}' + P + 'p.dsx-key .dsx-standard{border-color:#b8862a}' + P + 'p.dsx-key .dsx-peak{border-color:#8c1005}'
 + P + '.dsx-tbl td:last-child{font:600 14px/1.4 "Nunito",sans-serif!important;white-space:normal!important;color:#231c19!important}'
 + P + '.dsx-tbl td:nth-child(2),' + P + '.dsx-tbl td:nth-child(3),' + P + '.dsx-tbl td:nth-child(4){white-space:nowrap}'
 + '@media (max-width:520px){' + P + 'ul.dsx-cal{grid-template-columns:repeat(2,1fr)}}</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Durango & Silverton: Polar Express nights left, Cascade Canyon fares and the free roundhouse museum'),
             ('"arkansas-missouri"', '"durango-silverton"'), ('"amx-1"', '"amx-dsng-1"'), ('"ar-springdale"', '"co-durango"'),
             ('"Arkansas & Missouri Railroad"', '"Durango & Silverton Narrow Gauge Railroad"'), ('"Springdale"', '"Durango"'), ('"Arkansas"', '"Colorado"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + museum + trips + cars + year + kids + before + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-colorado"><span aria-hidden="true">&larr;</span> All train museums in Colorado</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'coloring', 'Coloring'] if w in txt], [w for w in ['rtt-s1', 'look-inside', 'rtt-mp-rally', 'amazon.com', 'barnesandnoble'] if w in NEW])
