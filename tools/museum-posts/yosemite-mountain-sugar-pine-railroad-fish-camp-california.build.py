# Yosemite Mountain Sugar Pine Railroad (Fish Camp CA): Dec 8 2026 upgrade into the A&M (amx) design, RULE ZERO + RULE ONE.
# Not Museum Verified, no kids mode. RULE ZERO: flip book, Bring Rally along, Amazon cards, generic coloring box and the
# non-verified custom coloring book link (#coloringbooks in the passport row) are removed. Kept: crumb, meta, badges,
# highlights, glance, contact, passport, Don't miss, Only here, nearby, more for train families, claim box, sources, cross-links.
import json, re, html as H
SLUG = 'yosemite-mountain-sugar-pine-railroad-fish-camp-california'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
O = open(W + 'orig.html').read()
AM = open('/tmp/am_repair.html').read()
CAL = json.load(open(W + 'cal12.json'))

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]
def one(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:80]); return s.replace(old, new)

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
TAG = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHB = 'https://fareharbor.com/embeds/book/ymsprr/items/'
def fh(path, label, cls='amx-btn', key=''):
    return (f'<a class="{cls}" href="{FHB}{path}{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
            + (f' data-amx-book="{key}"' if key else '') + f'>{label}{NT}</a>')
SITE = 'https://ymsprr.com/'
FS = 'https://cdn.filestackcontent.com/'
fsimg = lambda hdl, w=1200: f'{FS}rotate=deg:exif/resize=width:{w}/{hdl}'
CR = 'Yosemite Mountain Sugar Pine Railroad'
def photo(src, w, h, alt, cap, credit=CR):
    return (f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')
RIDE_PAGE = '/christmas-train-rides/california/holiday-magic-train-fish-camp'
I = {'hmt': 678093, 'logger': 202539, 'moon': 202797, 'melo': 359063, 'easter': 713372, 'mom': 280611, 'jazz': 333859,
     'hall': 263730, 'tr': 715628, 'lil': 341285, 'gift': 202810}

# ---------- pieces kept from the original ----------
badges = between(O, '<p class="rtt-mu-badges">', '</p>')
hl = between(O, '<ul class="rtt-mp-hl"', '</ul>')
glance = between(O, '<div class="rtt-route-facts rtt-mp-glance">', '</dl>')
contact = between(O, '<div class="rtt-mp-contact" id="contact">', '</div></div></div>')[:-len('</div></div>')]
prow = between(O, '<p class="rtt-mp-row">', '</span></span></p>')
dm = between(O, '<div class="rtt-mp-dm">', '</ol></div>')
only = between(O, '<aside class="rtt-mp-unique rtt-rv"', '</aside>')
more = between(O, '<div class="rtt-route-more">', '</ul></div>')
claim = between(O, '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', '</p></div>')
near = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
XL = O[O.index('<!-- rtt-crosslinks -->'):]
# RULE ZERO: not Museum Verified, so the custom coloring book button goes
cb = re.search(r'<style>\.rtt-post a\.rtt-mp-cb.*?</style><a class="rtt-mp-cb"[\s\S]*?</a>', prow)
assert cb; prow = prow.replace(cb.group(0), '')
for bad in ['coloring', 'amazon.com', 'rtt-mp-cb']:
    assert bad not in more + claim + near + XL + dm + only + prow, bad

hl = re.sub(r'(<ul class="rtt-mp-hl"[^>]*>)', r'\1<li>Holiday Magic Train to Dec 30</li>', hl, count=1)
glance = re.sub(r'(<dt>Hours</dt><dd>)[^<]*(</dd>)', r'\1April through December; business hours start at 9 am. In December 2026 the Logger Steam Train runs only December 12, 13, 19 and 20 (9:30, 11, 1 and 2:30), and the Holiday Magic Train runs evenings at 4 and 5:30 pm, plus 7 pm on Fridays and Saturdays, through December 30\2', glance)
glance = re.sub(r'(<dt>Admission</dt><dd>)[^<]*(</dd>)', r'\1Logger Steam Train adults $37.10, children $21.20, 2 and under free on a lap; Holiday Magic Train adults 13+ $63.60, children 3 to 12 $31.80 (posted December 8, 2026)\2', glance)
glance = re.sub(r'(<dt>Train rides</dt><dd>)[^<]*(</dd>)', r'\1One-hour narrated Logger Steam Train; First Class seats from $74.20 to $90.10 for ages 3 and up\2', glance)
glance = re.sub(r'(<dt>Seasonal events</dt><dd>)[^<]*(</dd>)', r'\1Holiday Magic Train, Moonlight Special, Moonlight Melodrama, Halloween Limited, Easter Eggspress, Mother&rsquo;s Day Brunch, Yosemite Jazz Train, Roosevelt&rsquo;s Birthday Ride\2', glance)
glance = re.sub(r'(<dt>Accessibility</dt><dd>)[^<]*(</dd>)', r'\1The railroad lists all its train rides, the Logger and the Holiday Magic Train included, as wheelchair accessible. Friendly dogs on a leash are welcome.\2', glance)
assert 'December 30' in glance and '$21.20' in glance and 'dogs' in glance
badges = re.sub(r'Open April through December', 'Holiday Magic Train evenings through December 30', badges)
assert 'December 30' in badges
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
nh = re.search(r'<h2 id="nearby">.*?</h2>', near).group(0)
near = one(near, nh, '<h2 id="nearby">Where to see more Sierra railroading</h2>')
intro_old = near[near.index('<p>'):near.index('</p>') + 4]
near = one(near, intro_old, '<p>Fish Camp is a long way from any other railroad in the mountains. The closest is <a href="/museums/railtown-1897-state-historic-park-jamestown-california">Railtown 1897 State Historic Park</a> in Jamestown, about 54 miles northwest as the crow flies, where the Sierra Railway&rsquo;s roundhouse still stands; Shay No. 10 came from the West Side Lumber Company in nearby Tuolumne. The <a href="/museums/laws-railroad-museum-and-historical-site-bishop-california">Laws Railroad Museum</a> near Bishop is about 71 miles away on a map, but on the far side of the Sierra crest and a much longer drive, especially in winter when the passes close. <a href="/museums/train-museums-california">Every California train museum</a> is on our state map.</p>')

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 15 min read', pre)
assert 'December 8, 2026' in pre
lede = ('<p class="rtt-post__lede">The Yosemite Mountain Sugar Pine Railroad runs geared Shay steam engines over four miles of an old logging grade in Fish Camp, California, '
        'about 10 minutes from Yosemite&rsquo;s south entrance. Through December 30 its Holiday Magic Train wraps the cars in lights for one-hour evening rides with hot cocoa, and friendly leashed dogs can ride too.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
rows = {}
for wk in CAL['calendar']['weeks']:
    for d in wk['days']:
        for a in d.get('availabilities', []):
            rows.setdefault(a['start_at'][:10], []).append((a['start_at'][11:16], a['pk'], a.get('is_bookable') and not a.get('is_sold_out'), a.get('approximate_available_capacity') or 0))
HR = {'16:00': '4 pm', '17:30': '5:30 pm', '19:00': '7 pm'}
import datetime as DT
def day(d):
    x = DT.date.fromisoformat(d); return x.strftime('%a, %b ') + str(x.day)
open_n = sold_n = 0
def board():
    global open_n, sold_n
    out = []
    for d in sorted(rows):
        if d < '2026-12-09': continue
        chips = []
        for t, pk, ok, cap in rows[d]:
            if ok:
                open_n += 1
                lab = HR[t] + (' &middot; few left' if 0 < cap <= 8 else '')
                chips.append(fh(f'{I["hmt"]}/availability/{pk}/book/', lab, 'amx-chip', f'hmt-{d[8:]}-{t[:2]}'))
            else:
                sold_n += 1
                chips.append(f'<span class="amx-chip ymsp-sold"><s>{HR[t]}</s> sold out</span>')
        out.append(f'<li><b>{day(d)}</b><span>{"".join(chips)}</span></li>')
    return '<ul class="amx-cal ymsp-board" role="list">' + ''.join(out) + '</ul>'
BOARD = board()

xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="ymsp-xmas-h"><h2 id="ymsp-xmas-h">Holiday Magic Train: lights in the sugar pines</h2>
<p>In winter the railroad trades its daytime logging tour for an evening one. The Holiday Magic Train is the same one-hour steam trip into Lewis Creek Canyon, but the coaches and open log cars are strung end to end with colored lights, the depot glows, holiday music plays, and every ticket comes with a cup of hot cocoa. It started on November 20 and, in the railroad&rsquo;s own words, runs until the weather no longer permits. Here is every departure still on the FareHarbor calendar as of December 8, 2026: {open_n} open and {sold_n} sold out. Tap a time to book that exact train; times marked few left showed only a handful of seats.</p>
{BOARD}
<p class="amx-note">The 4 pm train leaves around sunset, so the lights come on as you ride; the 5:30 and 7 pm trains run in full dark. Departures are 4 and 5:30 pm every operating day, with a 7 pm train on Fridays and Saturdays. There are no trains December 24 and 25.</p>
{photo(fsimg("GaWMBSrASFWz6ktoKqqI"), 1200, 800, "The Holiday Magic Train at night in the forest, its cars outlined in colored lights and steam rising from the Shay among tall pines", "The Holiday Magic Train climbing through the pines after dark.")}
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>1</b><span>hour, all ages</span></div><div class="amx-trip__b"><h3>Holiday Magic Train</h3><p class="amx-trip__k">Evenings through December 30, 2026 (no trains Dec 14, 15, 24 or 25), 4 and 5:30 pm, plus 7 pm Fridays and Saturdays</p><p>Pick a covered coach or an open-air log car; both are lit. First Class riders sit in the caboose or up in its cupola and get a free snack box with the ticket: the SHAY-cuterie Box of cheese, meat, olives, fruit, hummus and crackers, or Sweet Treats for Two. Everyone else can buy one at checkout. The railroad calls the train wheelchair accessible, and well-behaved dogs on a good leash are welcome aboard. Lap tickets for 2 and under are lap seats only, so plan to hold the baby the whole ride.</p><div class="amx-trip__act">{fh(f"{I['hmt']}/calendar/2026/12/", "See every Holiday Magic seat", "amx-btn amx-btn--go", "hmt")}<a class="amx-btn" href="{RIDE_PAGE}">Our Holiday Magic Train guide</a></div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>4</b><span>December days</span></div><div class="amx-trip__b"><h3>Daytime Logger Steam Train in December</h3><p class="amx-trip__k">December 12, 13, 19 and 20, 2026, at 9:30 and 11 am, 1 and 2:30 pm</p><p>If you would rather see the forest by daylight, or pair a morning ride with an evening Holiday Magic Train, the regular narrated Logger runs on the two remaining December weekends. Adults $37.10, children $21.20.</p><div class="amx-trip__act">{fh(f"{I['logger']}/calendar/2026/12/", "Book a December Logger", "amx-btn", "logger-dec")}</div></div></li>
</ol>
<h3 class="amx-h3">Holiday Magic Train tickets</h3>
<div class="amx-tbl ymsp-tbl"><table><caption class="rtt-sr">Holiday Magic Train fares as posted December 8, 2026</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Ages</th><th scope="col">Price</th><th scope="col">What you get</th></tr></thead><tbody>
<tr><th scope="row">Adult</th><td>13 and up</td><td>$63.60</td><td>Coach or open log car, hot cocoa</td></tr>
<tr><th scope="row">Child</th><td>3 to 12</td><td>$31.80</td><td>Coach or open log car, hot cocoa</td></tr>
<tr><th scope="row">Infant</th><td>2 and under</td><td>Free</td><td>Lap seat only</td></tr>
<tr><th scope="row">First Class Caboose</th><td>3 and up</td><td>$132.50</td><td>Caboose seat plus a free snack box</td></tr>
<tr><th scope="row">First Class Cupola</th><td>3 and up</td><td>$159</td><td>The raised cupola seats plus a free snack box</td></tr>
</tbody></table></div>
<p>The railroad says prices vary by date, so the checkout total is the one to trust. People often search for a Santa ride here: the railroad&rsquo;s holiday pages talk about lights, music, d&eacute;cor and cocoa and do not promise a Santa visit, so do not count on one.</p>
<div class="amx-depots"><div>{photo(fsimg("WocFhKJTTzqZdsHyjVsZ"), 1200, 893, "A long open log car on the Holiday Magic Train wrapped in bright multicolored string lights, parked at night", "An open log car in its holiday lights.")}</div><div>{photo(fsimg("AzZK9IUsQiSFEDwvHmWX"), 1200, 800, "The log entrance arch reading Yosemite Mountain Sugar Pine Railroad, hung with Christmas wreaths and flags, over the driveway in the pines", "The entrance arch on Highway 41, dressed for December.")}</div></div>
<p class="amx-note">Dates, times, sold-out trains and fares from the railroad&rsquo;s Holiday Magic Train page on ymsprr.com and its FareHarbor calendar, checked December 8, 2026. The booking notes ask Holiday Magic riders to arrive 45 minutes early to pick up tickets. More holiday trains around the state are in our <a href="/blog/christmas-train-ride-california">California Christmas train rides</a> list.</p></section>
'''

# ---------- 2. History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="ymsp-story-h"><h2 id="ymsp-story-h">A cheesemaker&rsquo;s son and a lumber railroad&rsquo;s old grade</h2>
<p>Long before it carried tourists, this ground belonged to one of the biggest logging operations in the Sierra. The Madera Sugar Pine Lumber Company, which began in 1874 as the California Lumber Company, laid more than 140 miles of narrow gauge track through the central Sierra and built a 54-mile flume to float lumber down to Madera. The giant stumps you pass on the ride date from its old-growth cutting between 1899 and 1931, when shrinking timber and the Depression shut it down.</p>
<p>The man who brought trains back came from far away. Rudy Stauffer&rsquo;s family left their cheese business in Hungary in 1944, spent time in Switzerland, and in 1950 crossed on the Queen Mary to Wisconsin, where they built a cheese company again. Rudy&rsquo;s godparents lived near the old Sugar Pine sawmill, and Dr. Clarence Wells filled his head with stories of the log trains. In 1954 Rudy moved his family to land in Fish Camp bought from the Wells, and he and his wife Luce built the Swiss Melody Inn, which happened to sit on the lumber company&rsquo;s abandoned right of way.</p>
<ul class="amx-cal" role="list">
<li><b>1874</b><span>The California Lumber Company starts; it becomes the Madera Sugar Pine Lumber Company.</span></li>
<li><b>1931</b><span>Logging on the Sugar Pine lines ends.</span></li>
<li><b>1954</b><span>Rudy and Luce Stauffer settle in Fish Camp on the old right of way.</span></li>
<li><b>1965</b><span>Rudy buys Shay No. 10, logging cars and tons of spare parts.</span></li>
<li><b>1967</b><span>First run, after the family re-lays two miles of track and builds an engine house, ticket office and museum.</span></li>
<li><b>1981</b><span>Max Stauffer takes over; Shay No. 15 and more passenger cars follow.</span></li>
<li><b>2017</b><span>Max dies, and the Railroad Fire destroys several pieces of stored equipment.</span></li></ul>
{photo(fsimg("s9A8GaCfRzaVrKcUwpl3"), 1200, 801, "Black Shay steam locomotive No. 15 blowing white steam beside the track as it starts a train of open cars in the pine forest", "A Shay getting a train moving in the forest.")}
<p>No. 10 is the engine that started it: a three-truck Shay built in 1928, bought in 1965 from the West Side Lumber Company operation in Tuolumne, and described as the largest narrow gauge Shay ever built and one of the last ever made. Rudy, Luce and their sons Max, Guido and Bob did the building themselves. Max ran the railroad from 1981 until his death in 2017, and the Stauffer family runs it today. Wikipedia reports that a third Shay, No. 12, came from the Colorado Railroad Museum in 2026. The line has had its turn on television too, in a 2007 episode of California&rsquo;s Gold.</p>
</section>
<section class="rtt-mp-sec amx" id="museum" aria-labelledby="ymsp-depot-h"><h2 id="ymsp-depot-h">Gold pans, a log cabin museum and a toy store</h2>
<p>The depot is worth an hour on its own. The Thornberry Museum fills a relocated 19th-century log cabin with exhibits on Sierra logging. At Gold Rush City kids pan for gold; it opens at 10 am and stays open until 30 minutes after the last train returns, and each group of 8 to 10 takes about 20 minutes, so it can back up on busy days. Look for the West Side Lumber Company&rsquo;s narrow gauge snowplow No. 2, then browse the Sugar Pine Trading Company gift shop and bookstore and the Kids&rsquo; Depot Toy Store.</p>
{photo(fsimg("1CIIK3qGQsqCvFuVJoLY"), 1200, 800, "The Yosemite Mountain Sugar Pine Railroad depot building at dusk, outlined in Christmas lights, with picnic tables in front", "The depot lit up for the holiday season.")}
</section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at Sugar Pine">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
def trip(n, unit, title, when, body, btns):
    return (f'<li class="amx-trip"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p><div class="amx-trip__act">{btns}</div></div></li>')
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="ymsp-ways-h"><h2 id="ymsp-ways-h">Spring to fall on the Shay line</h2>'
        '<p>The railroad is open April through December. On December 8, 2026, its FareHarbor calendar already listed the first 2027 Logger trains for March 26, a little ahead of the usual April opening. All of these book through the railroad except the Jazz Train.</p><ol class="amx-list" role="list">'
 + trip(1, 'hour, all ages', 'Logger Steam Train', 'Daily in season; typical departures 9:30 am, 11 am, 1 pm and 2:30 pm',
        'The everyday ride, and the ticket most people mean when they look up Sugar Pine. A conductor narrates the logging history while the Shay works four miles round trip south along the old grade, pauses at the Lewis Creek Canyon loop with its picnic area and amphitheater, then climbs a 4.5 percent grade home. Adults $37.10, children $21.20, 2 and under free on a lap; First Class $74.20 to $90.10. Boxed lunches are $10 to $16, and there is a Little Logger Snack Pack for kids. Arrive 30 minutes early to collect tickets.',
        fh(f"{I['logger']}/calendar/", 'Book the Logger', 'amx-btn amx-btn--go', 'logger') + ext(SITE + 'logger-steam-train/', 'Logger details', 'amx-btn'))
 + trip(3, 'hours, ages 3 and up', 'Moonlight Special and Moonlight Melodrama', 'Select evenings in the warm months',
        'Barbecue dinner at the depot, then a steam train ride under the stars to Lewis Creek Canyon. On Melodrama nights the Golden Chain Theatre puts on a show at the canyon amphitheater. In October 2026 the Moonlight Special started at $95.40.',
        fh(f"{I['moon']}/calendar/", 'Moonlight Special', 'amx-btn', 'moon') + fh(f"{I['melo']}/calendar/", 'Moonlight Melodrama', 'amx-btn', 'melo'))
 + trip(3.5, 'hours, all ages', 'Halloween Limited', 'Late October',
        'Trick-or-treating, dinner and a ride, with costumes encouraged. It started at $63.60 in 2026. Compare it with our <a href="/blog/halloween-train-ride-california">California Halloween train rides</a>.',
        fh(f"{I['hall']}/calendar/", 'Halloween Limited', 'amx-btn', 'hall'))
 + trip(1, 'hour, spring', 'Easter Eggspress and Mother&rsquo;s Day Brunch', 'Easter Eggspress April 4, 2027; Mother&rsquo;s Day Brunch in May',
        'The Eggspress adds an egg hunt to an hour on the train; the Mother&rsquo;s Day trip pairs a brunch with the ride.',
        fh(f"{I['easter']}/calendar/", 'Easter Eggspress', 'amx-btn', 'easter') + fh(f"{I['mom']}/calendar/", 'Mother&rsquo;s Day Brunch', 'amx-btn', 'mom'))
 + trip(2, 'hours, all ages', 'Roosevelt&rsquo;s Birthday Ride', 'A storytelling steam train event',
        'New York Times bestselling author Chris Epting tells the story of Theodore Roosevelt&rsquo;s trip to Yosemite, John Muir&rsquo;s part in it, Lincoln&rsquo;s role in protecting the valley, early park photography and the Black soldiers who patrolled it, at the fire pit amphitheater along the line. From $47.70.',
        fh(f"{I['tr']}/calendar/", 'Roosevelt&rsquo;s Birthday Ride', 'amx-btn', 'tr'))
 + trip(1, 'Sunday series', 'Yosemite Jazz Train', 'Select Sundays',
        'A steam excursion with a live jazz set. Tickets for the concerts are sold through jazzconcerts.com rather than the railroad&rsquo;s own checkout.',
        ext('https://www.jazzconcerts.com/', 'jazzconcerts.com', 'amx-btn'))
 + '</ol>' + '<div class="amx-depots"><div>' + photo('https://ymsprr.com/wp-content/uploads/sites/6829/2021/09/YMSPRR-Moonlight-Special-091821-15-scaled.jpg', 1200, 800, "Railroad staff grilling burgers and chicken at a big outdoor barbecue grill under the pines before a Moonlight Special", "Barbecue at the depot before a Moonlight Special.")
 + '</div><div>' + photo('https://ymsprr.com/wp-content/uploads/sites/6829/2021/01/YMSPRR_Both_Engines.jpg', 1440, 900, "Two black Shay steam locomotives side by side on parallel tracks at the depot, both making steam", "Two of the railroad&rsquo;s Shays side by side.") + '</div></div>'
 + '<p>Groups of 20 or more have their own booking option, and the railroad also hosts weddings. Gift cards are sold for train tickets only. Occasional promotions turn up too, such as a two-for-one Bring Your Bestie day on National Best Friends Day in June 2026; call (559) 683-7273 to ask what is running.</p></section>\n')

seats = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="ymsp-cars-h"><h2 id="ymsp-cars-h">Log car, coach or cupola</h2>'
 '<p>Every train mixes covered coaches with open-air log cars, plus a caboose for First Class riders. The railroad runs rain or shine and leaves the choice to you.</p>'
 '<dl class="amx-roster">'
 '<div><dt><b>Open-air log cars</b><span>Standard ticket</span></dt><dd>Benches on cars built in the style of the old log trains. You hear the Shay&rsquo;s exhaust and smell the pines, and in December you feel the cold: dress like you are going sledding.</dd></div>'
 '<div><dt><b>Covered coaches</b><span>Standard ticket</span></dt><dd>Roofed cars, the better pick with babies, in rain or on a late Holiday Magic run.</dd></div>'
 '<div><dt><b>First Class Caboose</b><span>Ages 3 and up</span></dt><dd>Caboose seats; on the Holiday Magic Train a free snack box comes with them.</dd></div>'
 '<div><dt><b>First Class Cupola</b><span>Ages 3 and up</span></dt><dd>The raised seats in the caboose cupola, looking over the roof of the train. The fewest seats and the first to go.</dd></div></dl>'
 '<div class="amx-tbl ymsp-tbl"><table><caption class="rtt-sr">Logger Steam Train fares as posted December 8, 2026</caption><thead><tr><th scope="col">Logger ticket</th><th scope="col">Ages</th><th scope="col">Price</th><th scope="col">Note</th></tr></thead><tbody>'
 '<tr><th scope="row">Adult</th><td>13 and up</td><td>$37.10</td><td>Coach or log car</td></tr>'
 '<tr><th scope="row">Child</th><td>3 to 12</td><td>$21.20</td><td>Coach or log car</td></tr>'
 '<tr><th scope="row">Infant</th><td>2 and under</td><td>Free</td><td>On a lap</td></tr>'
 '<tr><th scope="row">First Class</th><td>3 and up</td><td>$74.20 to $90.10</td><td>Caboose or cupola</td></tr>'
 '</tbody></table></div>'
 '<p class="amx-note">Logger fares from ymsprr.com on December 8, 2026. In October 2026 the child fare was $19.08 and First Class $63.60 to $79.50, so prices do move; FareHarbor shows the total before you pay.</p></section>\n')

ycal = [('March and April', 'Logger trains return (March 26 on the 2027 calendar); Easter Eggspress April 4'),
        ('May to September', 'Daily Loggers, Mother&rsquo;s Day Brunch, Moonlight Specials and Melodramas, Jazz Train Sundays'),
        ('October', 'Halloween Limited'),
        ('November and December', 'Holiday Magic Train from November 20 until the weather closes it; a few December Logger weekends'),
        ('January and February', 'Closed')]
opts = [('holiday-2027', 'Holiday Magic Train 2027', True), ('logger', 'Logger season opening', False), ('moonlight', 'Moonlight Special and Melodrama', False),
        ('halloween', 'Halloween Limited', False), ('easter', 'Easter Eggspress', False), ('schedule-2027', 'The 2027 calendar', True)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="ymsp-year-h"><h2 id="ymsp-year-h">The Fish Camp calendar and ticket alerts</h2>
<p>At 5,000 feet the season follows the snow. This is the shape of the year the railroad describes.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="ymsp-alert-h"><h3 id="ymsp-alert-h">Know when Sugar Pine opens new dates</h3><p>Cupola seats and the late Holiday Magic trains sell first. Tick the rides you care about and we will write once when the railroad posts them.</p>
<fieldset><legend class="rtt-sr">Rides to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Save me a heads-up</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Rally Takes the Train sends these notes; we are a family train guide, separate from the railroad and the Stauffer family. Unsubscribe from any email in one click. <a href="/privacy">How we handle email</a></p><p class="amx-alert__ok" role="status" hidden></p></form>
</section>
'''

kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="ymsp-kids-h"><h2 id="ymsp-kids-h">Matching the ride to your child</h2>
<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>The 4 pm Holiday Magic Train or a midday Logger in a covered coach. An hour is the whole trip, and 2 and under ride free on a lap.</span></li>
<li><b>4 to 8</b><span>Holiday Magic in an open log car, bundled up, then gold panning on a daytime visit. The Kids&rsquo; Depot Toy Store is the reward.</span></li>
<li><b>9 and up</b><span>The Logger, for the conductor&rsquo;s logging stories and the 4.5 percent climb, or a Moonlight Melodrama for the show.</span></li>
<li><b>Bringing the dog</b><span>Every train welcomes friendly dogs on a good leash.</span></li></ul>
{photo(fsimg("JAqOEv85TOq8TN8Ij5uE", 900), 900, 1200, "A small boy in a puffy jacket and knit hat grinning with arms spread inside a car strung with colored Christmas lights", "A young rider on the Holiday Magic Train.")}
<p>A stump hunt for the ride: before you leave, tell the kids the forest along the track was cut more than 90 years ago, then see who can spot the biggest stump.</p></section>
'''

MAP = 'https://www.google.com/maps/search/?api=1&amp;query=56001%20Highway%2041%2C%20Fish%20Camp%2C%20CA%2093623'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="ymsp-before-h"><h2 id="ymsp-before-h">Before you drive up Highway 41</h2>
<div class="amx-depots"><div><h3>Finding the railroad</h3><p>56001 Highway 41, Fish Camp, CA 93623. The railroad says it is about 12 miles north of Oakhurst and 5 miles south of Yosemite&rsquo;s south entrance; watch for the entrance archway on the east side of the highway. GPS is unreliable in the mountains, so stay on Highway 41. {ext(MAP, "Open in Maps")}</p></div>
<div><h3>Winter roads</h3><p>December trips can mean chain controls. The railroad asks Holiday Magic riders to check road conditions before leaving and to carry tire chains if required. From Fresno it is about 60 miles up Highway 41, and Fresno&rsquo;s airport is the nearest.</p></div></div>
<ul class="amx-dos" role="list"><li><b>Arrive early.</b> 45 minutes for the Holiday Magic Train, 30 minutes for the Logger, to collect tickets at the railroad.</li><li><b>Dress for cold.</b> Jackets, pants, closed-toe shoes, gloves and scarves, the railroad says, even in a covered coach.</li><li><b>First Class only left?</b> If a train shows availability but you cannot pick Adult or Child seats, only First Class remains on it.</li><li><b>Wheelchairs and dogs.</b> The railroad lists its train rides as wheelchair accessible; leashed, friendly dogs ride too.</li><li><b>Food.</b> Holiday snack boxes or boxed lunches can be added at checkout.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Times, fares and policies as the railroad posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}</section>
'''

share = '''<aside class="amx amx-share" aria-labelledby="ymsp-share-h" data-ke-skip><img src="https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:800/WocFhKJTTzqZdsHyjVsZ" alt="" width="800" height="596" loading="lazy" decoding="async"><div><h2 id="ymsp-share-h">Planning a Yosemite December trip together?</h2><p>Send the Holiday Magic times, the sold-out trains and the chain warning in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native">Share this page</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis)
       + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">Yosemite Mountain Sugar Pine Railroad: {t}{NT}</a></li>' for h, t in [(SITE + 'holiday-magic-train/', 'Holiday Magic Train'), (SITE + 'logger-steam-train/', 'Logger Steam Train')])
       + f'<li><a href="{FHB}{I["hmt"]}/calendar/2026/12/{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Yosemite Mountain Sugar Pine Railroad on FareHarbor{NT}</a></li>'
       + '</ul><p>Dates, fares, sold-out trains and policies come from the railroad&rsquo;s website and FareHarbor calendar and booking notes, read December 8, 2026. History comes from the earlier version of this guide, built from the railroad&rsquo;s own pages and Wikipedia. Photos are the railroad&rsquo;s own, from ymsprr.com and its FareHarbor listing.</p></details>')

FAQ = [
 ("How do I get Yosemite Mountain Sugar Pine Railroad tickets?", "Book online through the railroad's FareHarbor calendar, linked from ymsprr.com and from the buttons on this page, where each train shows live availability. If a train shows availability but Adult and Child are greyed out, only First Class seats remain. Jazz Train tickets go through jazzconcerts.com."),
 ("How much are Sugar Pine Railroad tickets?", "On December 8, 2026: the Logger Steam Train is $37.10 for adults and $21.20 for children, with First Class $74.20 to $90.10. The Holiday Magic Train is $63.60 for ages 13 and up, $31.80 for ages 3 to 12, $132.50 in the caboose and $159 in the cupola. Kids 2 and under ride free on a lap."),
 ("Is there a Christmas train at Yosemite?", f"Yes, the Holiday Magic Train at the Yosemite Mountain Sugar Pine Railroad in Fish Camp, about 10 minutes from the south entrance. It is a one-hour evening steam train ride with lights, holiday music and hot cocoa, running through December 30, 2026. See our <a href=\"{RIDE_PAGE}\">Holiday Magic Train guide</a>."),
 ("What times does the Holiday Magic Train run?", "4 pm and 5:30 pm on operating days, plus 7 pm on Fridays and Saturdays. Remaining 2026 dates are December 9 to 13, 16 to 23 and 26 to 30. On December 8 the December 12 and 26 trains at 5:30 pm were already sold out."),
 ("Does Santa ride the Holiday Magic Train?", "The railroad does not promise one. Its holiday pages describe festive decor, lights, holiday music and hot cocoa, not a Santa visit, so treat this as a lights train."),
 ("What should I wear on the Holiday Magic Train?", "Warm layers: jackets, pants, closed-toe shoes, gloves and scarves. The railroad runs open-air log cars as well as covered coaches, rain or shine, at about 5,000 feet. Check the road report and carry chains if they are required."),
 ("Can I bring my dog on the Sugar Pine Railroad?", "Yes. Friendly dogs on a good leash are welcome on the trains, including the Holiday Magic Train."),
 ("What is the Logger Steam Train?", "The daily one-hour ride: a narrated four-mile round trip along the old Madera Sugar Pine Lumber Company grade, with a stop at the Lewis Creek Canyon loop and a 4.5 percent climb back to the depot behind a geared Shay steam engine."),
 ("What is the Sugar Pine Railroad schedule?", "The railroad is open April through December; business hours start at 9 am and the Logger usually leaves at 9:30, 11, 1 and 2:30. In December 2026 the Logger runs only December 12, 13, 19 and 20. The 2027 calendar shows Loggers from March 26."),
 ("What is First Class on the Sugar Pine Railroad?", "Seats in the caboose or its raised cupola, for ages 3 and up. On the Logger they cost $74.20 to $90.10; on the Holiday Magic Train $132.50 and $159, with a free SHAY-cuterie Box or Sweet Treats for Two."),
 ("How early should I arrive?", "The railroad asks Holiday Magic riders to arrive 45 minutes early and Logger riders 30 minutes early to pick up tickets."),
 ("Is the Sugar Pine Railroad wheelchair accessible?", "The railroad lists its train rides, including the Logger and the Holiday Magic Train, as wheelchair accessible. Call (559) 683-7273 ahead if you need help on a particular date."),
 ("Where is the Yosemite Mountain Sugar Pine Railroad?", "56001 Highway 41, Fish Camp, California 93623, about 12 miles north of Oakhurst and 5 miles south of Yosemite's south entrance by the railroad's count. Look for the entrance archway on the east side of the highway; GPS is unreliable up there."),
 ("What else is there to do at the depot?", "Gold panning at Gold Rush City (from 10 am), the Thornberry Museum in a 19th-century log cabin, snowplow No. 2, the Sugar Pine Trading Company gift shop and bookstore, and the Kids' Depot Toy Store."),
 ("What is Shay No. 10?", "The three-truck Shay that started the railroad, built in 1928 and bought by Rudy Stauffer in 1965 from the West Side Lumber Company in Tuolumne. It has been described as the largest narrow gauge Shay ever built."),
 ("Who owns the Yosemite Mountain Sugar Pine Railroad?", "The Stauffer family. Rudy and Luce Stauffer started it with their sons Max, Guido and Bob, the first run came in 1967, and Max ran it from 1981 until his death in 2017."),
 ("Are there discounts on Sugar Pine tickets?", "No standing promo code is posted. Kids 2 and under ride free on a lap, groups of 20 or more have their own booking, and the railroad runs occasional deals such as a two-for-one day in June 2026. Call (559) 683-7273 to ask."),
 ("What does the Moonlight Special include?", "A barbecue dinner at the depot and an evening steam train ride to Lewis Creek Canyon, about three hours for ages 3 and up. Moonlight Melodrama nights add a Golden Chain Theatre show at the canyon amphitheater."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Sugar Pine tickets and the Holiday Magic Train: <em>{len(FAQ)} questions</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "Holiday Magic Train"), ("story", "The Stauffer story"), ("museum", "At the depot"), ("trips", "Other rides"), ("cars", "Seats and Logger fares"),
    ("year", "Calendar and alerts"), ("kids", "Rides by age"), ("before", "Before you go"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
MUS = {"@id": U + '#museum'}
def tt(idk, name, desc, low, high, url, dur):
    return {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": MUS, "touristType": "Families", "duration": dur,
            "offers": {"@type": "AggregateOffer", "lowPrice": low, "highPrice": high, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/InStock"}}
trips = [
 tt('holiday-magic', 'Holiday Magic Train', 'One-hour evening steam train ride through the Sierra National Forest with holiday lights, music and hot cocoa, November 20 to December 30, 2026, at 4 and 5:30 pm plus 7 pm Fridays and Saturdays.', 0, 159, SITE + 'holiday-magic-train/', 'PT1H'),
 tt('logger', 'Logger Steam Train', 'Narrated one-hour, four-mile round trip on the old Madera Sugar Pine Lumber Company grade behind a Shay steam locomotive.', 0, 90.1, SITE + 'logger-steam-train/', 'PT1H'),
 tt('moonlight', 'Moonlight Special', 'Evening barbecue dinner and steam train ride to Lewis Creek Canyon, about three hours.', 95.4, 95.4, SITE, 'PT3H')]
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        n['description'] = 'Family-run narrow gauge steam railroad in Fish Camp, California, near Yosemite\'s south entrance, running geared Shay locomotives on the old Madera Sugar Pine Lumber Company grade, with the Thornberry Museum, gold panning, and the Holiday Magic Train each winter.'
        n['priceRange'] = '$21.20 to $159'
        n['isAccessibleForFree'] = False
        n['foundingDate'] = '1967'
        n['founder'] = [{"@type": "Person", "name": "Rudy Stauffer"}, {"@type": "Person", "name": "Luce Stauffer"}]
        n['telephone'] = '+1-559-683-7273'
        n['petsAllowed'] = True
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("Holiday Magic Train 2026", "Through December 30; 4 and 5:30 pm, plus 7 pm Fri and Sat; adults 13+ $63.60, children 3 to 12 $31.80, caboose $132.50, cupola $159"),
            ("Logger Steam Train", "Adults $37.10, children $21.20, First Class $74.20 to $90.10, 2 and under free on a lap"),
            ("Season", "April through December; business hours from 9 am"),
            ("Elevation", "About 5,000 feet"),
            ("Accessibility", "Train rides listed as wheelchair accessible; leashed dogs welcome")]]
        n['image'] = [fsimg("GaWMBSrASFWz6ktoKqqI", 1600), fsimg("s9A8GaCfRzaVrKcUwpl3", 1600), fsimg("AzZK9IUsQiSFEDwvHmWX", 1600)]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k", "#christmas .ymsp-tbl"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Yosemite Mountain Sugar Pine Railroad tickets, Sugar Pine Railroad tickets, Yosemite Christmas train, Holiday Magic Train Yosemite, Yosemite train ride tickets, Logger Steam Train, Fish Camp train, Shay locomotive"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += trips
assert not any(n.get('@type') == 'Event' for n in ld['@graph'])
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

exec(open(W + 'amjs.part').read())
EXTRA = '''<style id="amx-css-ymsp">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
.rtt-post.rtt-post.amx-page .ymsp-board>li>span .amx-chip{display:inline-flex;margin:8px 8px 0 0}
.rtt-post.rtt-post.amx-page .ymsp-board .ymsp-sold{opacity:.6;cursor:default;background:transparent;gap:5px}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img{width:100%;height:auto}
.rtt-post.rtt-post.amx-page .ymsp-tbl table{table-layout:fixed;min-width:0;width:100%}
.rtt-post.rtt-post.amx-page .ymsp-tbl td,.rtt-post.rtt-post.amx-page .ymsp-tbl th{overflow-wrap:anywhere}
.rtt-post.rtt-post.amx-page .ymsp-tbl td:nth-child(2),.rtt-post.rtt-post.amx-page .ymsp-tbl td:last-child{font:600 13.5px/1.4 "Nunito",sans-serif!important;font-stretch:100%!important;white-space:normal!important;color:var(--mute)}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + dm2 + ways + seats + year + kids + before + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-california"><span aria-hidden="true">&larr;</span> All train museums in California</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com/dp', '/coloring-pages', 'coloringbook', '—', '–', 'magical', 'Magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), NEW.count('asn=fhdn'), open_n, sold_n)
