# Coopersville & Marne Railway (Coopersville MI), Dec 8 2026 (agent S): A&M (amx) design, RULE ZERO + RULE ONE.
# Original: no kids mode, not Museum Verified. Kept: crumb, badges, highlights, glance/contact panel, passport + share row,
# Don't miss, Only here, nearby, more links, claim, sources, crosslinks, every true fact.
# Removed: flip book, Bring Rally along, generic coloring box, Amazon cards (RULE ZERO).
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'coopersville-and-marne-railway-michigan'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
S = 'https://mitrain.net'
RIDE = '/christmas-train-rides/michigan/santa-train-coopersville'
TAGS = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
fh = lambda pk, extra='': f'https://fareharbor.com/embeds/book/mitrain/items/{pk}/{extra}?full-items=yes&amp;flow=no&amp;{TAGS}'
SANTA, GIFT, PUMPKIN, BUNNY, JULY, ROBBERY, MYSTERY, OKTO, RAW, SUMMER, MOM, DONATE = 319552, 319569, 319549, 332227, 732937, 440284, 319559, 543349, 438640, 440279, 719456, 673981
WPU = S + '/wp-content/uploads/sites/5279/'
PH_SANTA = 'https://cdn.filestackcontent.com/NH5R6aHXRdeYRayE8MlV'
PH_CAB_SANTA = WPU + '2022/02/Santa-on-Caboose-edited.jpg'
PH_FLAG = WPU + '2026/03/Flagging-Eastmanville.jpg'
PH_COACH = WPU + '2024/06/20240603_155505.jpg'
PH_CAB = WPU + '2024/04/Caboose-leaving-scaled.jpg'
PH_LIFT = WPU + '2024/06/20240603_155842.jpg'
PH_BUNNY = WPU + '2025/02/20240330_130051.jpg'
CREDIT = 'Photo: Friends of the Coopersville &amp; Marne Railway.'
CREDIT_FH = 'Photo: Friends of the Coopersville &amp; Marne Railway, from its FareHarbor listing.'
fhb = lambda u, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me when 2027 dates are out', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'
def fig(src, alt, cap, w, h, credit=CREDIT):
    return (f'<figure class="amx-ph"><img src="{src}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>{credit}</span></figcaption></figure>')

# ---------------------------------------------------------------- head
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
row = ORIG[ORIG.index('<p class="rtt-mp-row">'):]
row = row[:row.index('</p>') + 4]
assert 'rtt-mu-pass' in row
badges = re.search(r'<p class="rtt-mu-badges">[\s\S]*?</p>', ORIG).group(0)
st = re.search(r'<span class="rtt-mu-tag rtt-mp-status">[\s\S]*?</span>', badges).group(0)
badges = badges.replace(st, '<span class="rtt-mu-tag rtt-mp-status">2026 Santa Trains sold out (watch for cancellations); 2027 rides not posted yet</span>')
hl = re.search(r'<ul class="rtt-mp-hl"[\s\S]*?</ul>', ORIG).group(0)
LEDE_HTML = ('The Coopersville &amp; Marne Railway runs volunteer-crewed trains in coaches more than a century old over six miles of track first laid in 1858, from downtown Coopersville east to the Village of Marne and back in about 90 minutes. '
             'Its Santa Train, with a seat kept just for Santa, is West Michigan&rsquo;s best known Christmas ride, and every 2026 departure was spoken for by December 8.')
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="MI">\n' + crumb
 + '<p class="rtt-post__meta"><span>Coopersville, Michigan &middot; Updated December 8, 2026 &middot; 14 min read</span></p>'
 + badges + '<p class="rtt-post__lede">' + LEDE_HTML + '</p>' + hl + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
cal = json.loads(R('cal_319552_2026_12.json'))['calendar']
def walk(x):
    if isinstance(x, dict):
        if 'start_at' in x and 'pk' in x: yield x
        for v in x.values(): yield from walk(v)
    elif isinstance(x, list):
        for v in x: yield from walk(v)
slots = {}
for a in walk(cal):
    slots.setdefault(a['start_at'][:10], []).append(a)
DAYS = [('2026-11-28', 'Saturday, November 28'), ('2026-11-29', 'Sunday, November 29'), ('2026-12-05', 'Saturday, December 5'), ('2026-12-06', 'Sunday, December 6'),
        ('2026-12-12', 'Saturday, December 12'), ('2026-12-13', 'Sunday, December 13'), ('2026-12-19', 'Saturday, December 19'), ('2026-12-20', 'Sunday, December 20')]
TL = {'11:00': '11 am', '13:30': '1:30 pm', '16:00': '4 pm'}
open_n = sold_n = 0
rows = ''
for d, lab in DAYS:
    cells = []
    if d < '2026-12-08':
        cells = [f'<span class="cm-slot cm-slot--ran">{t}</span>' for t in TL.values()]
        status = 'already ran'
    else:
        got = sorted(slots.get(d, []), key=lambda a: a['start_at'])
        assert len(got) == 3, d
        for a in got:
            t = TL[a['start_at'][11:16]]
            if a.get('is_sold_out') or not a.get('is_bookable'):
                sold_n += 1
                cells.append(f'<span class="cm-slot cm-slot--x"><s>{t}</s> full</span>')
            else:
                open_n += 1
                cells.append(f'<span class="cm-slot cm-slot--ok">{t} open</span>')
        status = 'sold out' if all('full' in c for c in cells) else 'seats showing'
    rows += f'<tr><th scope="row">{lab}</th><td>{" ".join(cells)}</td><td>{status}</td></tr>'
assert open_n == 0 and sold_n == 12
board = ('<div class="amx-tbl cm-board"><table><caption class="rtt-sr">Every 2026 Santa Train departure and its status on the FareHarbor calendar on December 8, 2026</caption>'
 '<thead><tr><th scope="col">Weekend day</th><th scope="col">Departures</th><th scope="col">On December 8</th></tr></thead><tbody>' + rows + '</tbody></table></div>')
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="cm-xmas-h"><h2 id="cm-xmas-h">A seat saved for Santa</h2>'
 '<p>Most Santa trains bring Santa through the cars once. Here he rides the whole way. The railroad keeps a seat on the train for him and his elves, and instead of a wave from the aisle, an elf walks each child up to him one at a time so parents can get the photo they came for. Every child leaves with a gift from Santa. While he works his way through the other coaches, elves, a story reader and now and then Mrs. Claus read Christmas stories to the kids still waiting. The elves and readers are volunteers too; the railroad recruits them on its volunteer form.</p>'
 '<p>The ride itself is the regular 90-minute run from Coopersville to Marne and back, in coaches that are heated, decorated and fitted with a restroom in every car, so a winter trip with a toddler is not a gamble. It is all ages, and the railroad calls it perhaps the most popular theme train of its year.</p>'
 + fig(PH_SANTA, 'Santa in red sitting in a vintage coach seat holding a small girl in a pink coat while parents and children watch from nearby seats', 'Santa&rsquo;s own seat on the Coopersville &amp; Marne Santa Train, with a young rider on his knee.', 2560, 1153, CREDIT_FH)
 + '<ol class="amx-list" role="list">'
 + xtrip('12', 'departures left, all full', f'<a href="{RIDE}">Santa Train 2026</a>', 'Weekends November 28 to December 20, 2026 &middot; 11 am, 1:30 pm and 4 pm &middot; board at 311 Danforth Street, Coopersville',
   '<p>Three trains a day on eight weekend days, 24 departures in all. The first four days have run. On December 8 the railroad&rsquo;s FareHarbor calendar showed every one of the 12 departures left on December 12, 13, 19 and 20 as sold out. That is not quite the last word: the railroad says cancellations go straight back on the calendar in real time, there is no waiting list, and its booking page tells families to keep coming back to check. Seats sell by car and seat number, so a returned pair can turn up for any time.</p>'
   '<p class="amx-trip__fare">2026 fares: Coach $38 ages 13 and up, $33 ages 1 to 12. Premium Class (tables for four with hot cocoa and a cookie from Delly Belly bakery in Coopersville) $49 and $47. Wheelchair seat on the tie-down track $47. Under 1 free with no seat of their own.</p>',
   fhb(fh(SANTA, 'calendar/2026/12/'), 'Watch for returned Santa seats', 'santa') + f'<a class="amx-link" href="{RIDE}">Our Coopersville Santa Train guide</a>', 'amx-trip amx-trip--xmas')
 + xtrip('1', 'card, any amount', 'A Coopersville train under the tree', 'Gift certificate sold online by the Friends of the Coopersville &amp; Marne Railway',
   '<p>If the Santa Train is full, the railroad&rsquo;s own gift certificate is the next best present for a train-mad kid. You choose the value, and it can be put toward any of the railroad&rsquo;s train events, from the Bunny Train in spring to next year&rsquo;s Santa Train. To use it, pick seats as usual and type the certificate number at checkout.</p>',
   fhb(fh(GIFT, 'calendar/'), 'Buy a gift certificate', 'gift', 'amx-btn'), 'amx-trip amx-trip--xmas')
 + xtrip('18', 'July, 2026 date', 'Christmas in July Train', 'One summer day; July 18 in 2026 &middot; 90 minutes &middot; Coach Class only',
   '<p>Santa comes back in the middle of summer, on what the railroad describes as a break from his vacation in Hawaii. Riders wear a red or green Christmas T-shirt, play games with Santa, and every child gets a gift and a chance to quiz him about his summer. Premium Class is not sold on this train, and every child has to ride with an adult.</p>'
   '<p class="amx-trip__fare">2026 fares: $38 ages 13 and up, $33 ages 1 to 12, under 1 free on a lap.</p>',
   fhb(fh(JULY, 'calendar/'), 'Christmas in July calendar', 'christmas-in-july', 'amx-btn') + al('christmas-in-july', 'Email me when the July date posts', 'amx-link'), 'amx-trip amx-trip--xmas')
 + '</ol>'
 '<h3 class="amx-h3">The 2026 Santa Train board</h3>' + board
 + '<p class="amx-note">Status from the railroad&rsquo;s FareHarbor calendar for the Santa Train, read December 8, 2026. Departures on November 28 and 29 and December 5 and 6 had already run. Times are departure times from Coopersville; each trip lasts about 90 minutes.</p>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Try for a returned seat.</b> Open the calendar on the morning of a Santa day and again the evening before. Families who bought trip protection can cancel up to five days out, so returned seats tend to appear in the week before each weekend. If one shows up, book it right there; you can still buy at the station on the day if the train is not sold out, but the railroad warns the seats may be gone by the time you arrive.</li>'
 '<li><b>Get the 2027 notice.</b> Tickets are sold one season at a time, and no 2027 trains were on the calendar on December 8. ' + al('christmas-2027', 'Email me when 2027 Santa Train tickets open', 'amx-link') + '</li>'
 '<li><b>Another Santa train this month.</b> Several other Michigan Santa trains, including Owosso, Coldwater and Clinton, were also sold out or nearly so in early December. Every option still running is in <a href="/blog/christmas-train-ride-michigan">our Michigan Christmas train guide</a>, and story times, tree lightings and Santa breakfasts near Grand Rapids are on <a href="/christmas-events/michigan">our Michigan Christmas events page</a>.</li></ul>'
 '<p class="amx-note">Santa Train and Christmas in July details, fares and rules from the railroad&rsquo;s ride pages, FAQ and FareHarbor listings, checked December 8, 2026.</p></section>')

# ---------------------------------------------------------------- 2. History
ERAS = [('1848', 'Oakland and Ottawa', 'Chartered on April 3, 1848 to cross Michigan toward Lake Michigan.'),
        ('1855', 'Detroit and Milwaukee', 'Merged with the Detroit and Pontiac and renamed the Detroit and Milwaukee Railroad.'),
        ('1858', 'Rails through Coopersville', 'Track laid through Marne and Coopersville that summer; first train into Grand Rapids in June, Grand Haven in September.'),
        ('1928', 'Grand Trunk Western', 'In May the line became part of the Grand Trunk Western Railroad.'),
        ('1987 to 1989', 'Central Michigan', 'The Central Michigan Railway bought the line in 1987 and planned to abandon Coopersville to Marne by 1989.'),
        ('1989', 'Coopersville &amp; Marne', 'Incorporated July 13, 1989 to keep the six miles; later bought the track on from Marne into Grand Rapids.')]
svg = ('<figure class="amx-prof cm-line" aria-labelledby="cm-line-c"><svg viewBox="0 0 720 210" role="img" aria-labelledby="cm-line-t cm-line-d"><title id="cm-line-t">The Coopersville and Marne line</title>'
 '<desc id="cm-line-d">A strip sketch of the line. Tickets are bought at the station at 306 Main Street on the north side of the tracks in downtown Coopersville, and trains board at the platform at 311 Danforth Street on the south side. The train runs six miles east through farmland, crossing an open-deck girder bridge, a road bridge and four creeks, to the Village of Marne. There the engine uncouples, runs past the coaches and couples to the other end for the trip back. Past Marne the railroad&rsquo;s own track continues into Grand Rapids, its link to the national rail network.</desc>'
 '<path d="M40 120 H560" fill="none" stroke="#231c19" stroke-width="4"/>'
 '<path d="M560 120 H700" fill="none" stroke="#231c19" stroke-width="3" stroke-dasharray="8 7"/>'
 '<g stroke="#8c1005" stroke-width="3">' + ''.join(f'<path d="M{x} 108v24"/>' for x in (150, 215, 280, 345, 410, 470)) + '</g>'
 '<g class="amx-svg-dot"><circle cx="40" cy="120" r="8"/><circle cx="560" cy="120" r="8"/></g>'
 '<path d="M545 92 C 520 70, 470 70, 450 92" fill="none" stroke="#b8862a" stroke-width="3"/><path d="M450 92 l2 -11 l8 8 z" fill="#b8862a"/>'
 '<g class="amx-svg-l"><text x="40" y="152" text-anchor="start">Coopersville</text><text x="40" y="172" text-anchor="start">tickets 306 Main St</text><text x="40" y="190" text-anchor="start">platform 311 Danforth St</text>'
 '<text x="310" y="152" text-anchor="middle">farms, 4 creeks, a girder bridge, a road bridge</text>'
 '<text x="560" y="152" text-anchor="middle">Marne</text><text x="498" y="60" text-anchor="middle">engine runs around</text>'
 '<text x="700" y="100" text-anchor="end">on to Grand Rapids</text><text x="40" y="96" text-anchor="start">west</text><text x="560" y="190" text-anchor="middle">6 miles east</text></g></svg>'
 '<figcaption id="cm-line-c">Not to scale. The red ticks stand for the six water and road crossings the railroad lists on the way out, not their exact places.</figcaption></figure>')
only = re.search(r'<aside class="rtt-mp-unique rtt-rv"[\s\S]*?</aside>', ORIG).group(0).replace('rtt-mp-unique rtt-rv', 'rtt-mp-unique amx-only')
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="cm-story-h"><h2 id="cm-story-h">Six miles the volunteers would not give up</h2>'
 '<p>The track under the Santa Train is older than the Civil War. It began on paper on April 3, 1848, when the Oakland and Ottawa Railroad Company was chartered. In 1855 it merged with the Detroit and Pontiac and took the name Detroit and Milwaukee Railroad, and in the summer of 1858 its crews laid rail through Marne and Coopersville on the way west. The first train rolled into Grand Rapids that June and the first into Grand Haven, on the lakeshore, that September.</p>'
 '<p>For seven decades the line changed little but its owners. In May 1928 it became part of the Grand Trunk Western. In 1987 the Central Michigan Railway bought it, and two years later the new owner made plans to abandon the stretch from Coopersville to Marne. That is where a group of local railroad people stepped in. They incorporated the Coopersville &amp; Marne Railway Company on July 13, 1989 for one purpose: keep those six miles of track.</p>'
 + fig(PH_FLAG, 'A black switcher locomotive stopped at a street crossing in Coopersville while a crew member holds an orange flag to stop traffic, with Coopersville Hardware and Feed behind', 'A crew member flags a downtown Coopersville street crossing for the locomotive.', 4000, 1848)
 + '<p>They did better than that. The company later bought the rest of the line from Marne into Grand Rapids, and because of it the Coopersville &amp; Marne still has a working connection to the national rail network, something most tourist lines lost long ago. The track belongs to the railway company, and the passenger trains are run by a separate nonprofit, the Friends of the Coopersville &amp; Marne Railway, a 501(c)(3) set up to keep historic passenger and freight equipment running in West Michigan. For 35 years every engineer, conductor and brakeman on those trains has been a volunteer. The Friends call it West Michigan&rsquo;s last tourist railroad, and by 2022 they counted nearly 500,000 passengers carried since they began.</p>'
 '<dl class="amx-roster cm-era">' + ''.join(f'<div><dt><b>{y}</b><span>{n}</span></dt><dd>{t}</dd></div>' for y, n, t in ERAS) + '</dl>'
 '<h3 class="amx-h3">How the train turns at Marne</h3>'
 '<p>There is no loop or turntable at the far end. When the train reaches Marne, the locomotive uncouples from the east end, runs past all the coaches on a parallel track and couples onto the west end to pull everyone home. Nobody gets off; riders stay in their assigned cars the whole trip. It also settles a question families ask: seats that face east ride forward on the way out and backward on the way back, so whichever side you pick, you get half the trip each way.</p>'
 + svg + '</section>' + only)

# ---------------------------------------------------------------- 2b. Equipment
dm = re.search(r'<div class="rtt-mp-dm">[\s\S]*?</ol></div>', ORIG).group(0)
LOCOS = [('7014', 'GM SW9, 1950s', 'The everyday engine: a 125-ton switcher with a 1,200 horsepower diesel that turns a generator feeding the traction motors. It first worked for the Grand Trunk Western in Battle Creek.'),
         ('7209', 'GE SL-125, 1970s', 'The other main engine, also 125 tons and a rare model. It spent decades at Consumers Power&rsquo;s Campbell power plant on the lakeshore at Port Sheldon, and Consumers Power donated it in 2023.'),
         ('50-ton', 'GE center cab', 'The backup engine, used for moves around the yard in downtown Coopersville.')]
CARS = [('2', 'Lackawanna commuter coaches', 'Built for the Delaware, Lackawanna and Western&rsquo;s commuter service on the East Coast.'),
        ('1', 'Canadian National coach', 'A third former commuter car, from the Canadian National Railroad.'),
        ('Car 5', 'La Reine, Pullman, 1929', 'Rebuilt over thousands of hours into the accessible premium car, with a wheelchair lift, tie-downs and an accessible restroom; first riders in 2022.'),
        ('Caboose', 'Red caboose', 'Rides at the end of the train and makes a stage for Santa, the Bunny and the rest of the cast.')]
gear = ('<section class="rtt-mp-sec amx" id="museum" aria-labelledby="cm-gear-h"><h2 id="cm-gear-h">A power plant switcher and a Pullman called La Reine</h2>'
 '<p>There is no museum hall here. The collection is the working train plus what stands around the yard in downtown Coopersville, and you see most of it just by walking from the station to the platform. Look for the old interurban station, moved to Coopersville from Spring Lake, and a railroad watchman&rsquo;s shanty that used to stand in Grand Rapids. Other cars and machines on the property do track maintenance or wait their turn for restoration.</p>'
 '<h3 class="amx-h3">The engines</h3>'
 '<dl class="amx-roster cm-loco">' + ''.join(f'<div><dt><b>{n}</b><span>{t}</span></dt><dd>{d}</dd></div>' for n, t, d in LOCOS) + '</dl>'
 + fig(PH_COACH, 'A line of green vintage passenger coaches with a yellow stripe standing beside a long concrete boarding platform under a blue sky', 'The green coaches at the Danforth Street boarding platform.', 4000, 1800)
 + '<h3 class="amx-h3">The coaches</h3>'
 '<p>Every passenger car on the train is more than 100 years old and newly renovated, heated in cold weather, with a restroom at the east end of each car. Which cars run on a given trip depends on the event, so what you book is a class, Coach or Premium, not a particular car. Coach is rows of renovated vintage seats; Premium puts you at a table for four, adds air conditioning in warm months, and comes with a seasonal snack and drink.</p>'
 '<dl class="amx-roster cm-cars">' + ''.join(f'<div><dt><b>{y}</b><span>{n}</span></dt><dd>{d}</dd></div>' for y, n, d in CARS) + '</dl>'
 '<p>Car 5 is the one with a story. The historic 1929 Pullman passenger car La Reine was modified so riders who need a chairlift or tie-downs could finally come along; before it, the age of the equipment had kept many of them off the train. West Michigan donors gave nearly $300,000 for the work, led by the Meijer Foundation, the Steelcase Foundation, the Ed Hanenburg Foundation and the Steve Brandsta Family Foundation, plus many individual gifts.</p>'
 + fig(PH_LIFT, 'A yellow-edged wheelchair lift lowered from the side door of a green passenger coach onto the concrete platform', 'The wheelchair lift on Car 5, the accessible premium car.', 1744, 1798)
 + '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss on the Coopersville &amp; Marne">' + dm + '</aside></section>')

# ---------------------------------------------------------------- 3. Other trips
trips = ('<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="cm-rides-h"><h2 id="cm-rides-h">Bunnies, bandits and Oktoberfest: the Coopersville year</h2>'
 '<p>There is no daily train. Every public ride is a themed event between March and December, and every one is the same 12-mile round trip to Marne, about 90 minutes long, so the theme and the people on board are what change. Many trips carry live entertainment, and Premium Class always includes a snack and drink. The trips below are the railroad&rsquo;s 2026 lineup; on December 8 none of the 2027 dates had been posted.</p>'
 '<ol class="amx-list" role="list">'
 + xtrip('2', 'spring weekends', 'Bunny Train, the Springtime Express', 'Weekends before Easter; March 28 and April 4 in 2026 &middot; all ages',
   '<p>The railroad&rsquo;s famous Bunny and its sidekicks ride along on a spring run through the countryside. Premium Class adds lemonade and a Delly Belly cookie.</p>'
   '<p class="amx-trip__fare">2026 fares: Coach $35 ages 13 and up, $30 ages 1 to 12; Premium $45 and $40; wheelchair seat $40; under 1 free.</p>',
   fhb(fh(BUNNY, 'calendar/'), 'Bunny Train calendar', 'bunny', 'amx-btn') + al('bunny', 'Email me when Bunny Train tickets open', 'amx-link'))
 + xtrip('2', 'summer robbery days', 'The Great Train Robbery', 'June; June 13 and 20 in 2026 &middot; all ages',
   '<p>Wear your best western gear: bandits in bandana masks hold up the train somewhere in bandit country, and the railroad warns the ride may run past 90 minutes because of all the bandit activity. Premium adds a snack and a soft drink.</p>'
   '<p class="amx-trip__fare">2026 fares: Coach $35 and $30; Premium $45 and $40; wheelchair seat $40; under 1 free on a lap.</p>',
   fhb(fh(ROBBERY, 'calendar/'), 'Robbery train calendar', 'robbery', 'amx-btn') + al('robbery', 'Email me when robbery dates post', 'amx-link'))
 + xtrip('6', 'mystery departures', 'Murder Mystery Train', 'July evenings; July 10, 11, 17 and 18 in 2026 &middot; ages 13 and up',
   '<p>Lionheart Productions, a community theatre group, writes a new mystery every year and performs it through several coaches at once, dropping clues as it goes. The 2026 story, Murder on the Crazy Train, was set in the 1980s; earlier years did the 1920s, 1940s, 1950s and 1960s. Costumes are optional but there is a prize for the best. Ages 13 to 18 need a parent, and the humor is aimed at adults.</p>'
   '<p class="amx-trip__fare">2026 fare: $55, ages 13 and up.</p>',
   fhb(fh(MYSTERY, 'calendar/'), 'Mystery train calendar', 'mystery', 'amx-btn'))
 + xtrip('21', 'and up, ID at the door', 'Rails, Ales and Wine, then the Oktoberfest Express', 'Select days June to September, then Saturdays in October',
   '<p>The grown-ups&rsquo; trains. Rails, Ales and Wine evenings include two drinks of your choice (non-alcoholic choices too) and an artisan cheddar bread twist from Delly Belly. The Oktoberfest Express plays Oktoberfest music, pours two drinks and serves a Bavarian pretzel bread twist from the same bakery. Lederhosen welcome. No one under 21 is allowed on either, and the 2026 Oktoberfest trains sold out.</p>'
   '<p class="amx-trip__fare">2026 Oktoberfest fare: $58, ages 21 and up.</p>',
   fhb(fh(OKTO, 'calendar/'), 'Oktoberfest calendar', 'oktoberfest', 'amx-btn') + fhb(fh(RAW, 'calendar/'), 'Rails, Ales and Wine', 'rails-ales', 'amx-link'))
 + xtrip('90', 'minutes in costume', 'Pumpkin Train', 'Weekends in October &middot; all ages',
   '<p>A West Michigan family fall tradition that sells out fast. Kids and parents are encouraged to come in Halloween costumes, The Pumpkin and her goofy sidekicks clown around all the way to Marne and back, and at the end each child gets a small gift and candy. There is no pumpkin patch stop, and the railroad does not have one. Premium Class brings Hill Brothers Orchard cider and a Delly Belly pumpkin donut.</p>'
   '<p class="amx-trip__fare">2026 fares: Coach $35 and $30; Premium $45 and $40; wheelchair seat $40; under 1 free on a lap.</p>',
   fhb(fh(PUMPKIN, 'calendar/'), 'Pumpkin Train calendar', 'pumpkin', 'amx-btn') + al('pumpkin', 'Email me when Pumpkin Train tickets open', 'amx-link'))
 + '</ol>'
 '<p>A few more fill out the calendar: a <b>Mother&rsquo;s Day Weekend Express</b> in May and the <b>Summer Train</b>, on which the conductor talks local railroad history, riders sing old railroad songs, and the windows open for a breeze across the farms (bring your own light snacks, no alcohol).</p>'
 + fig(PH_BUNNY, 'Costumed volunteers in old-fashioned dresses and overalls and a person in a white bunny suit posing on the back platform of a red caboose next to the green station', 'The Bunny Train cast on the caboose beside the Coopersville station.', 4032, 1816)
 + '<h3 class="amx-h3">Coopersville fares side by side</h3>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Coopersville and Marne Railway 2026 fares by train and class</caption><thead><tr><th scope="col">Train</th><th scope="col">Coach 13+</th><th scope="col">Coach 1 to 12</th><th scope="col">Premium 13+</th><th scope="col">Premium 1 to 12</th></tr></thead><tbody>'
 '<tr><th scope="row">Santa Train</th><td>$38</td><td>$33</td><td>$49</td><td>$47</td></tr>'
 '<tr><th scope="row">Pumpkin, Bunny, Robbery</th><td>$35</td><td>$30</td><td>$45</td><td>$40</td></tr>'
 '<tr><th scope="row">Christmas in July</th><td>$38</td><td>$33</td><td>none</td><td>none</td></tr>'
 '</tbody></table></div>'
 '<p class="amx-note">Children under 1 ride free on a lap, without a seat; every child 1 and older needs a ticket and a seat next to an adult from the party. Wheelchair seats cost $47 on the Santa Train and $40 on the Pumpkin, Bunny and robbery trains. Murder Mystery is $55 and Oktoberfest $58. Fares from the railroad&rsquo;s ride pages, checked December 8, 2026; 2027 fares may differ.</p></section>')

SEASONS = [('christmas-2027', 'Santa Train 2027', True), ('christmas-in-july', 'Christmas in July Train', False), ('bunny', 'Bunny Train', False), ('robbery', 'Great Train Robbery', False), ('pumpkin', 'Pumpkin Train', False)]
NAMES = {'christmas-2027': 'Coopersville Santa Train 2027', 'santa': 'Coopersville Santa Train 2026', 'gift': 'Coopersville & Marne gift certificate',
         'christmas-in-july': 'Coopersville Christmas in July Train 2027', 'bunny': 'Coopersville Bunny Train 2027', 'robbery': 'Coopersville Great Train Robbery 2027',
         'pumpkin': 'Coopersville Pumpkin Train 2027', 'mystery': 'Coopersville Murder Mystery Train', 'oktoberfest': 'Coopersville Oktoberfest Express', 'rails-ales': 'Coopersville Rails, Ales and Wine'}
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="cm-year-h"><h2 id="cm-year-h">When each Coopersville train comes around</h2>'
 '<ul class="amx-cal" role="list"><li><b>March and April</b><span>Bunny Train weekends, the first rides of the year.</span></li>'
 '<li><b>May</b><span>Mother&rsquo;s Day Weekend Express.</span></li>'
 '<li><b>June to September</b><span>Summer Train, the Great Train Robbery, Rails, Ales and Wine evenings, and Christmas in July.</span></li>'
 '<li><b>July</b><span>Murder Mystery evenings for ages 13 and up.</span></li>'
 '<li><b>October</b><span>Pumpkin Train weekends and Saturday Oktoberfest Express trains, both quick to sell out.</span></li>'
 '<li><b>Late November and December</b><span>Santa Train weekends from Thanksgiving to just before Christmas.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="cm-alert-h"><h3 id="cm-alert-h">Tell me when Coopersville tickets go on sale</h3><p>The Santa and Pumpkin trains are gone weeks ahead, so the day tickets open matters. Tick the rides you want and we will send one short email when each one opens.</p>'
 '<fieldset><legend class="rtt-sr">Rides to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the Coopersville dates</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This note comes from Rally Takes the Train, not from the Friends of the Coopersville &amp; Marne, and covers only the rides you ticked. One click unsubscribes you. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before, people, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="cm-kids-h"><h2 id="cm-kids-h">Which Coopersville train for which child</h2>'
 '<ul class="amx-age" role="list"><li><b>Babies</b><span>Under 1 rides free on a lap. A 90-minute trip with a restroom in every car is about as easy as a first train ride gets.</span></li>'
 '<li><b>Toddlers and preschoolers</b><span>The Santa Train and the Bunny Train, both built around small kids. Book an 11 am Santa departure to stay clear of nap time, and remember a 1-year-old needs a paid seat of their own.</span></li>'
 '<li><b>Ages 5 to 10</b><span>The Pumpkin Train in costume and the Great Train Robbery. Christmas in July is a good one for kids who missed the December trains.</span></li>'
 '<li><b>Teens</b><span>The Murder Mystery Train (13 and up, with a parent until 18) and a close look at the 1950s switcher in the yard.</span></li></ul>'
 '<ul class="amx-dos" role="list"><li><b>Sit together.</b> Children must sit with or next to an adult from their party, seats are assigned when you buy, and nobody swaps once aboard unless the conductor says so. Book early if you want a whole family in one row or around one table.</li>'
 '<li><b>No peanuts on board.</b> The railroad works to stay peanut free because some riders and crew are badly allergic. Water in a closed bottle and light snacks are fine in Coach; Premium snacks are included but are not gluten free.</li>'
 '<li><b>Small parties share.</b> Premium tables seat four, and Coach seats face each other in pairs, so a family of two or three may sit with another family.</li>'
 '<li><b>Leave pets at home.</b> No pets or emotional support animals are allowed on the train or in the station.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
assert panel.count('<div') == panel.count('</div>')
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>Scheduled trains only; see the train rides page for dates and times</dd>',
              '<dd>Scheduled theme trains only, March to December. 2026 Santa Trains ran weekends November 28 to December 20 at 11 am, 1:30 pm and 4 pm; all sold out by December 8</dd>'),
             ('<dd>Prices vary by trip and class; book online at the railroad&#x27;s website</dd>',
              '<dd>Santa Train 2026: Coach $38 ages 13+, $33 ages 1 to 12; Premium $49 and $47; under 1 free. Pumpkin, Bunny and robbery trains: Coach $35 and $30, Premium $45 and $40</dd>'),
             ('<dd>Pumpkin Train, Santa Train, Oktoberfest Express, Wild West train robbery rides</dd>',
              '<dd>Pumpkin Train, Santa Train, Oktoberfest Express, Wild West train robbery rides, Bunny Train, Christmas in July, Murder Mystery, Rails, Ales and Wine</dd>'),
             ('checked October 19, 2026. Confirm before you go.', 'checked December 8, 2026. Confirm before you go.')]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="cm-before-h"><h2 id="cm-before-h">Main Street for tickets, Danforth Street for the train</h2>'
 '<div class="amx-depots"><div><h3>Station and ticket office</h3><p>306 Main Street, Coopersville, MI 49404, on the north side of the tracks downtown. Ticket agent, restrooms and help with boarding.</p><a class="amx-link" href="https://www.google.com/maps/search/?api=1&amp;query=306%20Main%20St%2C%20Coopersville%2C%20MI%2049404" target="_blank" rel="noopener">Directions' + SR + '</a></div>'
 '<div><h3>Boarding platform</h3><p>311 Danforth Street, Coopersville, MI 49404, on the south side of the tracks. Go straight here if your phone or printout already shows your car and seat.</p><a class="amx-link" href="https://www.google.com/maps/search/?api=1&amp;query=311%20Danforth%20Street%2C%20Coopersville%2C%20MI%2049404" target="_blank" rel="noopener">Directions' + SR + '</a></div></div>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Thirty minutes early.</b> Trains leave on time and cannot wait for late riders. Seat numbers are posted above the windows.</li>'
 '<li><b>Parking is free</b> on the streets and in the marked lots around downtown Coopersville; the railroad posts a parking map on its FAQ page.</li>'
 '<li><b>Wheelchairs and walkers.</b> Car 5 has a lift, tie-downs and an accessible restroom, runs only on select trains and is sold as Premium seating. Book early so family can sit facing the wheelchair rider, call (616) 997-7000 to say you need the lift, and arrive at least 30 minutes ahead. Because of its historic equipment, the railroad is exempt from ADA rules under 42 U.S.C. 12184, so ask before you buy.</li>'
 '<li><b>Two ways to cancel.</b> With trip protection you can cancel or rebook up to five days before departure and get a full refund minus the protection cost and fees. Without it, sales are final, though the railroad will try to rebook you within the same year if you tell it more than 10 days ahead.</li>'
 '<li><b>Weather rarely stops it.</b> Unless the railroad emails you, the train runs; if it does cancel, you get a refund.</li>'
 '<li><b>Trust the website over the feed.</b> The railroad asks riders to follow its Facebook page for updates and warns that AI-made social media videos and ads about it may not be accurate; the ride descriptions on mitrain.net are the ones to go by.</li></ul>'
 + panel + '</section>')
people = ('<section class="rtt-mp-sec amx" id="help" aria-labelledby="cm-help-h"><h2 id="cm-help-h">Volunteers since 1989</h2>'
 + fig(PH_CAB, 'A red caboose at the rear of a train heading away down a straight track between summer trees and tall grass', 'The red caboose on the back of a Coopersville &amp; Marne train.', 2560, 1183)
 + '<p>Everyone you meet on board, from the brakeman to the elf who walks your child to Santa, is there because they want to be. The Friends of the Coopersville &amp; Marne Railway is a 501(c)(3) nonprofit, and you can help it by riding, giving a gift certificate, donating online to keep the vintage trains rolling, or filling in the volunteer application, which lists roles from train crew to acting on the theme trains as an elf, story reader or character. Students can apply for seasonal cast spots too.</p>'
 '<p><b>Private trains.</b> You can rent one private coach or the whole train for a family event, birthday party, company outing, wedding and more. Send the private events form on mitrain.net with your preferred date, email info@mitrain.net or call (616) 997-7000. Pricing depends on what you book.</p>'
 '<p class="amx-trip__act">' + fhb(fh(DONATE, 'calendar/'), 'Donate to the Friends', 'donate', 'amx-btn') + '</p></section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
share = (f'<aside class="amx amx-share" aria-labelledby="cm-share-h" data-ke-skip><img src="{PH_CAB_SANTA}" alt="Santa in a red suit waving from the steps of a red caboose" width="1920" height="1080" loading="lazy" decoding="async"><div><h2 id="cm-share-h">Planning this with family?</h2><p>Send them the Santa board, the fares and the two Coopersville addresses in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (S + '/train-rides/santa-train/', 'Coopersville &amp; Marne Railway: Santa Train'), (S + '/about-us/', 'Coopersville &amp; Marne Railway: About us and history'),
    (S + '/faq/', 'Coopersville &amp; Marne Railway: FAQ'), (S + '/accessibility-friendly/', 'Coopersville &amp; Marne Railway: Car 5, the accessibility friendly car'),
    (S + '/train-rides/pumpkin-train/', 'Coopersville &amp; Marne Railway: Pumpkin Train'), (S + '/train-rides/christmas-in-july-train/', 'Coopersville &amp; Marne Railway: Christmas in July Train'),
    (S + '/private-events/', 'Coopersville &amp; Marne Railway: Private events'), (S + '/contact/', 'Coopersville &amp; Marne Railway: Contact')]) + '</ul>', 1)
src = src.replace('</ul>', f'<li><a href="https://fareharbor.com/embeds/book/mitrain/items/?full-items=yes&amp;flow=no&amp;{TAGS}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Friends of the Coopersville &amp; Marne Railway on FareHarbor: every ride and the seat calendar{SR}</a></li></ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src
src = src.replace(OLD, 'Rides, fares, rules, equipment and history come from the railroad&rsquo;s own website and its FareHarbor listings, and Santa Train seat status from its FareHarbor calendar, all checked December 8, 2026. First written October 19, 2026 with Wikipedia for background. Photos are the railroad&rsquo;s own, from its website and FareHarbor listings.')

FAQ = [
 ('Is the Coopersville Santa Train sold out for 2026?', 'Yes, for now. On December 8, 2026 the railroad&rsquo;s FareHarbor calendar showed all 12 remaining departures, at 11 am, 1:30 pm and 4 pm on December 12, 13, 19 and 20, as sold out. The railroad has no waiting list, but cancellations go straight back on the calendar in real time, so check it again before each weekend.'),
 ('When is the Coopersville &amp; Marne Santa Train in 2026?', 'On weekends between Thanksgiving and Christmas: November 28 and 29 and December 5, 6, 12, 13, 19 and 20, 2026, with departures at 11 am, 1:30 pm and 4 pm. Each trip is about 90 minutes, from Coopersville to Marne and back.'),
 ('How much are Coopersville Santa Train tickets?', 'For 2026, Coach Class is $38 for ages 13 and up and $33 for ages 1 to 12. Premium Class, at tables for four with hot cocoa and a Delly Belly cookie, is $49 and $47. A wheelchair seat on the tie-down track is $47, and babies under 1 ride free without a seat.'),
 ('What happens on the Santa Train in Coopersville?', 'Santa rides the whole trip in a seat kept for him. Elves walk each child to him one at a time so parents can take pictures, and every child gets a gift. While he visits the other coaches, elves, a story reader and sometimes Mrs. Claus read stories. The coaches are heated and each has a restroom.'),
 ('Is the Coopersville train the Polar Express?', 'No. The Coopersville &amp; Marne runs its own Santa Train, not a licensed Polar Express ride. Santa is on board the whole trip, every child meets him and gets a gift, and the 90-minute run goes from Coopersville to Marne and back.'),
 ('Where do you board the Coopersville &amp; Marne train?', 'Tickets and check-in are at the station, 306 Main Street, Coopersville, MI 49404, on the north side of the tracks. The train boards at the platform at 311 Danforth Street on the south side. If you already have your car and seat number, go straight to the platform.'),
 ('What is the Coopersville train schedule and prices for other rides?', 'Rides are themed events from March to December, all 90-minute round trips to Marne. In 2026 the Pumpkin, Bunny and Great Train Robbery trains were $35 and $30 in Coach and $45 and $40 in Premium; Christmas in July was $38 and $33; the Murder Mystery $55; and Oktoberfest $58. The 2027 dates were not posted on December 8, 2026.'),
 ('How long is the Coopersville &amp; Marne train ride?', 'About 90 minutes for the 12-mile round trip, six miles out to Marne and six back. Plan on about two hours with check-in, since the railroad asks everyone to arrive at least 30 minutes before departure.'),
 ('Do you get off the train in Marne?', 'No. Riders stay in their assigned cars the whole time. At Marne the engine uncouples, runs past the coaches and couples to the other end to pull the train back to Coopersville, so seats facing east ride forward going out and backward coming home.'),
 ('Is there a Christmas in July train in Coopersville?', 'Yes. In 2026 it ran on July 18: Santa visits on a break from his summer vacation, riders wear red or green Christmas shirts, kids play games and every child gets a gift. It is Coach Class only, $38 for ages 13 and up and $33 for ages 1 to 12.'),
 ('Does a baby need a ticket on the Coopersville train?', 'Not under age 1, who rides free on a lap with no seat. Every child 1 and older needs a ticket and their own seat, and all children must sit next to an adult from their party. Seats are assigned at checkout and cannot be swapped on board.'),
 ('Is the Coopersville &amp; Marne Railway wheelchair accessible?', 'Partly. Car 5, a 1929 Pullman named La Reine, has a wheelchair lift, tie-downs and an accessible restroom, but it runs only on select trains and is sold as Premium seating. Call (616) 997-7000 to say you need the lift, book early and arrive at least 30 minutes before departure.'),
 ('Can you bring food on the Coopersville train?', 'In Coach, water in closed containers and light snacks are fine, but the railroad asks for nothing with peanuts or peanut butter because some riders and crew have severe allergies. Premium Class includes a drink and a snack, which are not gluten free.'),
 ('What is the Coopersville Oktoberfest Express?', 'A 90-minute Saturday train in October for ages 21 and up with photo ID. The fare includes two drinks, Oktoberfest beer or other choices including non-alcoholic ones, and a Bavarian pretzel bread twist from Delly Belly Bakery, with Oktoberfest music on board. The 2026 trains sold out; the fare was $58.'),
 ('Does the Coopersville Pumpkin Train stop at a pumpkin patch?', 'No. The railroad does not stop at a pumpkin patch and does not have one. The fun is on board: costumes are encouraged, The Pumpkin and her sidekicks entertain, and each child gets a gift and candy at the end. Premium adds Hill Brothers Orchard cider and a Delly Belly pumpkin donut.'),
 ('How old is the Coopersville &amp; Marne Railway?', 'The track was laid through Coopersville and Marne in the summer of 1858 by the Detroit and Milwaukee Railroad, which began as the Oakland and Ottawa in 1848. It joined the Grand Trunk Western in 1928. The Coopersville &amp; Marne Railway Company was incorporated on July 13, 1989 to save the line from abandonment.'),
 ('Who runs the Coopersville &amp; Marne Railway?', 'The trains are run and tickets sold by the Friends of the Coopersville &amp; Marne Railway, a 501(c)(3) nonprofit whose engineers, conductors and brakemen have all been volunteers for 35 years. The railway company owns the track, which runs on into Grand Rapids and connects to the national rail network.'),
 ('What is the cancellation policy for Coopersville train tickets?', 'With trip protection you can cancel or rebook for any reason up to five days before departure and get a full refund minus the protection and processing fees. Without it, sales are final, but the railroad will try to rebook you within the same calendar year if you ask more than 10 days ahead.'),
 ('Can I rent the Coopersville &amp; Marne train for a party?', 'Yes. You can rent a private coach or the whole train for a birthday party, family event, company outing, wedding and more. Send the private events form on mitrain.net with your preferred date, email info@mitrain.net or call (616) 997-7000. Prices depend on the booking.'),
 ('What train museums are near Coopersville?', 'The Wabash Railroad Museum in Decatur is about 66 miles away and the Clinton Northern Railway Museum in St. Johns about 70 miles. The Steam Railroading Institute in Owosso is about 89 miles east and the Little River Railroad in Coldwater about 91 miles south.'),
]
strip_t = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">Coopersville and Marne questions, <em>answered</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Santa Train'), ('story', 'The 1858 line'), ('museum', 'Engines and coaches'), ('rides', 'Other trains and fares'),
    ('year', 'Ticket alerts'), ('kids', 'By age'), ('before', 'Before you go'), ('help', 'Volunteers'), ('nearby', 'Nearby'), ('faq', 'Questions')]) + '</ol></nav>'

# ---------------------------------------------------------------- JSON-LD
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = strip_t(LEDE_HTML)
PL = {"@type": "Place", "name": "Coopersville &amp; Marne Railway boarding platform".replace('&amp;', '&'), "address": {"@type": "PostalAddress", "streetAddress": "311 Danforth Street", "addressLocality": "Coopersville", "addressRegion": "MI", "postalCode": "49404", "addressCountry": "US"}}
FHU = lambda pk, extra='': f'https://fareharbor.com/embeds/book/mitrain/items/{pk}/{extra}?full-items=yes&flow=no&asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
def trip(key, name, desc, offers, url):
    return {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "itinerary": PL, "url": url, "duration": "PT1H30M",
            "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/" + av} for n, p, av in offers]}
TT = [trip('santa', 'Santa Train, Coopersville & Marne Railway', 'A 90-minute round trip from Coopersville to Marne in heated vintage coaches with Santa in his own seat; elves bring each child to him and every child gets a gift. Weekends November 28 to December 20, 2026 at 11 am, 1:30 pm and 4 pm. All remaining departures were sold out on December 8, 2026; cancellations reappear on the calendar.',
           [('Coach 13+', 38, 'SoldOut'), ('Coach child 1 to 12', 33, 'SoldOut'), ('Premium 13+', 49, 'SoldOut'), ('Premium child 1 to 12', 47, 'SoldOut'), ('Wheelchair seat', 47, 'SoldOut')], FHU(SANTA, 'calendar/2026/12/')),
      trip('christmas-in-july', 'Christmas in July Train, Coopersville', 'A summer Santa ride: games with Santa, a gift for every child, Coach Class only. July 18 in 2026; 2027 date not yet posted.',
           [('Coach 13+', 38, 'PreOrder'), ('Coach child 1 to 12', 33, 'PreOrder')], FHU(JULY, 'calendar/')),
      trip('pumpkin', 'Pumpkin Train, Coopersville & Marne Railway', 'October weekend family ride in costume with The Pumpkin and her sidekicks; gift and candy for each child at the end. No pumpkin patch stop.',
           [('Coach 13+', 35, 'PreOrder'), ('Coach child 1 to 12', 30, 'PreOrder'), ('Premium 13+', 45, 'PreOrder'), ('Premium child 1 to 12', 40, 'PreOrder')], FHU(PUMPKIN, 'calendar/')),
      trip('bunny', 'Bunny Train, Coopersville & Marne Railway', 'Spring ride before Easter with the railroad&rsquo;s Bunny and sidekicks.'.replace('&rsquo;', '’'),
           [('Coach 13+', 35, 'PreOrder'), ('Coach child 1 to 12', 30, 'PreOrder'), ('Premium 13+', 45, 'PreOrder'), ('Premium child 1 to 12', 40, 'PreOrder')], FHU(BUNNY, 'calendar/'))]
museum_id = None
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T18:00:00-05:00'; n['description'] = LEDE
    if n.get('@id', '').endswith('#museum'):
        museum_id = n['@id']
        n['description'] = LEDE; n['priceRange'] = '$30 to $58'; n['telephone'] = '+1-616-997-7000'
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["Saturday", "Sunday"], "opens": "10:30", "closes": "17:30", "validFrom": "2026-11-28", "validThrough": "2026-12-20"}]
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares', 'Train rides')] + [
            {"@type": "PropertyValue", "name": "Santa Train 2026 fares", "value": "Coach $38 ages 13+, $33 ages 1 to 12; Premium $49 and $47; wheelchair seat $47; under 1 free"},
            {"@type": "PropertyValue", "name": "Pumpkin, Bunny and robbery train fares 2026", "value": "Coach $35 and $30; Premium $45 and $40; wheelchair seat $40"},
            {"@type": "PropertyValue", "name": "Route", "value": "12-mile, 90-minute round trip, Coopersville to Marne, on track laid in 1858"},
            {"@type": "PropertyValue", "name": "Founded", "value": "Coopersville & Marne Railway Company incorporated July 13, 1989; trains run by the volunteer Friends of the Coopersville & Marne Railway, a 501(c)(3)"},
            {"@type": "PropertyValue", "name": "Accessibility", "value": "Car 5 (1929 Pullman La Reine) has a wheelchair lift, tie-downs and an accessible restroom; select trains, Premium seating"}]
        n['subjectOf'] = (n.get('subjectOf') if isinstance(n.get('subjectOf'), list) else ([n['subjectOf']] if n.get('subjectOf') else [])) + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip_t(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip_t(a)}} for i, (q, a) in enumerate(FAQ)]
assert museum_id
for t in TT: t['provider'] = {"@id": museum_id}
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------------------------------------------------------------- CSS / JS
CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-cm')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
P = '.rtt-post.rtt-post.amx-page '
EXTRA = ('<style id="amx-cm-css">' + P + 'figure.amx-ph{margin:22px 0!important;padding:0!important}'
 + P + 'figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 + P + 'figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 + P + 'figure.amx-ph figcaption span{display:block;font-size:12px}'
 + P + '.amx-share img{object-fit:cover}' + P + 'button.amx-link{border:0!important;background:none!important;padding:0!important;cursor:pointer}'
 + P + '.cm-board td{font:600 14px/1.5 "Nunito",sans-serif!important;font-stretch:100%!important;white-space:normal!important;color:#231c19!important;text-align:left!important}'
 + P + '.cm-board th[scope=row]{white-space:nowrap}' + P + '.amx-tbl{position:relative}' + P + '.cm-board table{min-width:0!important;width:100%!important}' + P + '.cm-board thead th{color:#f8f4ee!important}'
 + P + '.cm-slot{display:inline-block;margin:2px 8px 2px 0;padding:3px 10px;border-radius:999px;font-size:13px;line-height:1.4}'
 + P + '.cm-slot--x{background:#efe6da;color:#6b5f55}' + P + '.cm-slot--x s{color:#8c1005}' + P + '.cm-slot--ran{background:#f8f4ee;color:#9a8f85;border:1px dashed #cdbfae}'
 + P + '.cm-slot--ok{background:#1f3326;color:#f8f4ee}'
 + P + '.cm-era dt b,' + P + '.cm-loco dt b,' + P + '.cm-cars dt b{white-space:nowrap}'
 + P + '.cm-line svg text{font-size:13px}'
 + P + '#christmas .amx-trip__n span,' + P + '#rides .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 + '@media (max-width:600px){' + P + '.cm-board th,' + P + '.cm-board td{padding:8px 6px!important}' + P + '.cm-board th[scope=row]{white-space:normal}' + P + '.cm-line{overflow-x:auto;-webkit-overflow-scrolling:touch}' + P + '.cm-line svg{min-width:640px}}</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Coopersville & Marne Railway: Santa Train, theme trains and fares near Grand Rapids'),
             ('The trips, cars and fares for the A&M train: ', 'Santa Train seats, fares and boarding for the Coopersville & Marne: '),
             ('"arkansas-missouri"', '"coopersville-marne"'), ('"amx-1"', '"amx-cm-1"'), ('"ar-springdale"', '"mi-coopersville"'),
             ('"Arkansas & Missouri Railroad"', '"Coopersville & Marne Railway"'), ('"Springdale"', '"Coopersville"'), ('"Arkansas"', '"Michigan"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS and 'A&M' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + gear + trips + year + kids + before + people + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-michigan"><span aria-hidden="true">&larr;</span> All train museums in Michigan</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ), 'fh links', NEW.count('asn=fhdn'))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'coloring', 'Barnes'] if w in txt], [w for w in ['rtt-s1', 'look-inside', 'rtt-mp-rally', 'rtt-free', 'amazon.com'] if w in NEW])
