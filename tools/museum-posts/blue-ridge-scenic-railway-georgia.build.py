# Blue Ridge Scenic Railway (Blue Ridge, GA): Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Not Museum Verified, no kids mode, no custom coloring book: flip book, Bring Rally along, Amazon card and the generic
# coloring box are dropped. Kept: crumb, meta, badges, highlights, glance, contact, socials, actions, passport row,
# don't miss, only here, nearby, more for train families, claim box, sources, cross-links.
import json, re, html as H

SLUG = 'blue-ridge-scenic-railway-georgia'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
O = open(W + 'orig.html').read()
AM = open('/tmp/am_repair.html').read()

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]
def one(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:80]); return s.replace(old, new)

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
TAG = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHB = 'https://fareharbor.com/embeds/book/brscenic/items/'
def fh(path, label, cls='amx-btn', key=''):
    return (f'<a class="{cls}" href="{FHB}{path}{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
            + (f' data-amx-book="{key}"' if key else '') + f'>{label}{NT}</a>')
SITE = 'https://brscenic.com/'
CR = 'Blue Ridge Scenic Railway'
def fs(handle, w, h, to=1000):
    s = min(1.0, to / w); return f'https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:{round(w*s)}/{handle}', round(w * s), round(h * s)
def photo(src, alt, cap, credit=CR):
    u, w, h = src
    return (f'<figure class="amx-ph"><img src="{u}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')
P = {
 'santa': fs('ZciepkIBS0ua6dG1steg', 650, 434),
 'night': fs('shyNxxvAQzGHnhjLWnOM', 1140, 760),
 'caboose': fs('yMT2X0LEThqDKwuEONUA', 940, 788, 800),
 'bridge': fs('DRvjdXxuS6ScSzSxZwLA', 2560, 1440),
 'aerial': fs('ZIWAidHQtKJ5VM8NXkzw', 2326, 1454),
 'valley': fs('k3kkP82vQyWpNOYUqTYN', 1939, 1021),
 'depot': fs('hudbNEztS4iqyQL4NrOU', 2182, 1148),
 'openair': fs('fl6L0Zk9QxqFXVXAhf7c', 2560, 1707),
 'closed': fs('43nMsfiSXuxnb4TB8nKw', 1027, 683),
 'snow': fs('dzbYxjsGT0OetHnGOFNt', 2560, 1707),
 'bike': fs('BZUlAdUxTiKRqPuld2eP', 600, 450),
}
HX_PAGE = '/christmas-train-rides/georgia/holiday-express-blue-ridge'
I = {'closed': 668055, 'open': 668058, 'caboose': 776540, 'two': 661126, 'four': 668016, 'premier': 668028, 'bike': 661146}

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
assert 'rtt-s1' not in XL and '<script' not in XL

badges = one(badges, 'Trains run March through December', 'Holiday Express to December 24, 2026; winter trains into 2027')
hl = one(hl, '<li>Santa Trains Thanksgiving to Christmas</li>', '<li>Holiday Express November 27 to December 24</li>')
hl = one(hl, '<li>Runs March through December</li>', '<li>Rail bikes and cab rides too</li>')
GMAP = 'https://www.google.com/maps/search/?api=1&amp;query=241%20Depot%20St%2C%20Blue%20Ridge%2C%20GA%2030513'
contact = contact.replace('https://www.google.com/maps/search/?api=1&amp;query=Blue%20Ridge%20Scenic%20Railway%2C%20Blue%20Ridge%2C%20GA', GMAP)
contact = one(contact, '>Blue Ridge, Georgia<span class="rtt-sr">', '>241 Depot Street, Blue Ridge, GA 30513<span class="rtt-sr">')
contact = one(contact, '>Museum website<span', '>Railway website<span')
glance = re.sub(r'(<dt>Hours</dt><dd>)[^<]*(</dd>)', r'\1Trains run on posted dates only. Ticket office 9 am to 4 pm Eastern, seven days a week, during the season, at (877) 413-8724. Holiday Express runs November 27 to December 24, 2026; winter rides continue to February 28, 2027.\2', glance)
glance = re.sub(r'(<dt>Admission</dt><dd>)[^<]*(</dd>)', r'\1Holiday Express $56.99 ages 13 and up, $46.99 ages 2 to 12, under 2 free. Regular 2-hour closed coach $46.99 adult, 4-hour closed coach $60.99 adult; seniors, military, first responders and teachers get lower fares. As listed on FareHarbor December 8, 2026.\2', glance)
glance = re.sub(r'(<dt>Train rides</dt><dd>)[^<]*(</dd>)', r'\1The 26-mile round trip along the Toccoa River to McCaysville, Georgia, either as a 2-hour ride with no stop or a 4-hour trip with a 2-hour layover; the 1-hour Holiday Express in December\2', glance)
glance = re.sub(r'(<dt>Seasonal events</dt><dd>)[^<]*(</dd>)', r'\1Holiday Express with Santa (Nov 27 to Dec 24), Firecracker Special (July 3 in 2026), Trick or Treat Train, fall foliage rides (Sept 19 to Nov 3 in 2026)\2', glance)
glance = re.sub(r'(<dt>Plan for</dt><dd>)[^<]*(</dd>)', r'\1About 2 hours for the Holiday Express with parking and check in; 3 hours for the 2-hour ride; most of a day for the 4-hour trip\2', glance)
assert glance.count('December 8, 2026') == 1, glance

near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
near = one(near, '<h2 id="nearby">More trains within an hour or so of Blue Ridge</h2>', '<h2 id="nearby">Other railroad stops a drive from Blue Ridge</h2>')
intro_old = near[near.index('<p>'):near.index('</p>') + 4]
near = one(near, intro_old, '<p>Miles here are straight-line distances from the Blue Ridge depot. The closest is the <a href="/museums/landn-depot-and-museum-etowah-tennessee">Historic L&amp;N Depot</a> in Etowah, Tennessee, about 34 miles northwest, a fitting pairing since the Blue Ridge line ran under the L&amp;N name too. Chattanooga has three stops about 53 to 59 miles west, led by the <a href="/museums/tennessee-valley-railroad-museum-chattanooga">Tennessee Valley Railroad Museum</a>, and the <a href="/museums/great-smoky-mountains-railroad-bryson-city-north-carolina">Great Smoky Mountains Railroad</a> in Bryson City is about 63 miles northeast. <a href="/museums/train-museums-georgia">Every Georgia train museum</a> is on one map.</p>')

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 14 min read', pre)
assert 'December 8, 2026' in pre
lede = ('<p class="rtt-post__lede">The Blue Ridge Scenic Railway runs from the 1905 depot on Depot Street in downtown Blue Ridge, Georgia, 13 miles '
        'along the Toccoa River to McCaysville on the Tennessee line and back. Until Christmas Eve its trains are the one-hour Holiday Express with Santa, '
        'and on December 8, 2026 open seats remained on most remaining days, mostly in the open air coaches.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
HX = json.load(open(W + 'fh/hx.json'))
HR = lambda t: (lambda h, m: f"{h % 12 or 12}{':' + m if m != '00' else ''} {'am' if h < 12 else 'pm'}")(int(t[:2]), t[3:])
DAY = {'12': 'Sat, Dec 12', '13': 'Sun, Dec 13', '19': 'Sat, Dec 19', '20': 'Sun, Dec 20', '21': 'Mon, Dec 21', '22': 'Tue, Dec 22', '23': 'Wed, Dec 23', '24': 'Thu, Dec 24'}
def board():
    slots = sorted(HX[str(I['caboose'])])  # the caboose calendar lists every departure, all sold out
    days = {}
    for s in slots: days.setdefault(s[8:10], []).append(s)
    out, n_open = [], 0
    for d, ss in days.items():
        cells = []
        for s in ss:
            t = HR(s[11:16]); bits = []
            for k, lab in (('closed', 'Closed'), ('open', 'Open air')):
                a = HX[str(I[k])].get(s)
                if a and not a[1]:
                    bits.append(fh(f'{I[k]}/availability/{a[0]}/book/', lab, 'amx-chip', f'{k}-{d}-{s[11:13]}')); n_open += 1
                else:
                    bits.append(f'<s class="brs-gone">{lab}</s>')
            cells.append(f'<span class="brs-slot"><b>{t}</b>{"".join(bits)}</span>')
        out.append(f'<li><b>{DAY[d]}</b><span>{"".join(cells)}</span></li>')
    return '<ul class="amx-cal brs-board" role="list">' + ''.join(out) + '</ul>', n_open
BOARD, NOPEN = board()
assert NOPEN == 28, NOPEN

xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="brs-xmas-h"><h2 id="brs-xmas-h">One hour, a jingle bell and Santa on Depot Street</h2>
<p>For the holidays the railway trades its long river trip for a short one. The Holiday Express is a one-hour ride out of the Blue Ridge depot and back, with no layover, so it fits between a pancake breakfast and a nap. Holiday music plays in the coaches, a crew member reads &ldquo;The Night Before Christmas,&rdquo; and every child gets a Blue Ridge Scenic Railway jingle bell, a candy cane and a chance to see Santa Claus. Hot chocolate and snacks are for sale in the concession car in the middle of the train. The season started November 27 and the last trains leave on Christmas Eve.</p>
<h3 class="amx-h3">Seats still open before Christmas Eve</h3>
<p>Every remaining departure is below, by day and hour. A linked chip means FareHarbor still sold that car type when we checked; a struck one means that car was gone. Tap a chip to choose how many riders.</p>
{BOARD}
<p class="amx-note">Departures and seat status from the railway&rsquo;s FareHarbor calendars, checked December 8, 2026. Seats move fast in the last two weeks, so the chips can go stale within hours; the booking page always has the final word.</p>
{photo(P['santa'], 'Santa Claus waving from the front platform of a red diesel locomotive numbered 8705 dressed with a wreath, with families gathered on the depot platform', 'Santa rides up front on a Holiday Express locomotive in Blue Ridge.')}
<h3 class="amx-h3">Closed coach, open air or a caboose of your own</h3>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>1</b><span>hour, no layover</span></div><div class="amx-trip__b"><h3>Holiday Express, closed coach</h3><p class="amx-trip__k">$56.99 ages 13 and up, $46.99 ages 2 to 12, under 2 free on a lap</p><p>Climate controlled, with padded seats set in fours, two facing two, which is the best layout for a family that wants to sit together and watch a child&rsquo;s face when Santa comes down the aisle. This car type sold out first; on December 8 it had seats only on eight departures.</p><div class="amx-trip__act">{fh(f"{I['closed']}/calendar/2026/12/", 'Closed coach calendar', 'amx-btn amx-btn--go', 'closed-cal')}<a class="amx-btn" href="{HX_PAGE}">Our Holiday Express ride guide</a></div></div></li>
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>20</b><span>departures open</span></div><div class="amx-trip__b"><h3>Holiday Express, open air coach</h3><p class="amx-trip__k">Same fares; bench seats facing out toward the windows</p><p>In winter the railway fits vinyl windows into the open cars, so the riders&rsquo; own body heat warms the car, but it is still the cooler choice. Dress the kids in their coats and hats and you get the bigger views of the river. Most of the seats still for sale on December 8 were in these cars.</p><div class="amx-trip__act">{fh(f"{I['open']}/calendar/2026/12/", 'Open air calendar', 'amx-btn amx-btn--go', 'open-cal')}</div></div></li>
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>10</b><span>riders per caboose</span></div><div class="amx-trip__b"><h3>Holiday Express private caboose</h3><p class="amx-trip__k">$500 for a group of up to 10; sold out for 2026</p><p>New this year: a decorated caboose for your group alone, with snacks and drinks included and a private visit from Santa and Mrs. Claus before or after the ride. Every caboose departure through December 24 showed sold out on December 8. It is worth asking the ticket office about cancellations, and worth booking early next fall.</p><div class="amx-trip__act">{fh(f"{I['caboose']}/calendar/2026/12/", 'Check for cancellations', 'amx-btn', 'caboose-cal')}<button type="button" class="amx-btn" data-amx-alert="holiday-2027">Alert me for 2027</button></div></div></li>
</ol>
{photo(P['caboose'], 'Santa and Mrs. Claus with two children in matching red plaid pajamas and a conductor inside a decorated caboose with a wreath on the window', 'A private caboose visit from Santa and Mrs. Claus.')}
<p>Two rules trip up holiday riders. The railway assigns you a car, not a seat, and seats inside the car are first come, first served, so a family that boards late may be split up. And boarding opens only 20 minutes before a Holiday Express leaves, even though the railway asks you to arrive 45 minutes early to park and walk over. Car 405, the lift-equipped coach, is booked only by phone at (877) 413-8724 so it stays free for riders who need it.</p>
{photo(P['night'], 'A blue diesel locomotive numbered 4631 outlined in Christmas lights at night beside the lit Blue Ridge depot and a decorated tree', 'The holiday train lit up at the Blue Ridge depot.')}
<p class="amx-note">What the ride includes, ages and the caboose price come from the railway&rsquo;s Holiday Special Rides and Caboose pages; fares from the FareHarbor booking pages, read December 8, 2026. The Worker block above lists every Georgia Santa train, and our <a href="/christmas-train-rides/georgia">Georgia Christmas train guide</a> compares them.</p>
</section>
'''

# ---------- 2. History ----------
SK = '''<figure class="amx-prof" aria-labelledby="brs-line-c"><svg viewBox="0 0 440 244" role="img" aria-labelledby="brs-line-t brs-line-d"><title id="brs-line-t">The Blue Ridge Scenic Railway line, Blue Ridge to McCaysville</title><desc id="brs-line-d">A sketch of the line. Trains leave the 1905 depot in downtown Blue Ridge and run about 13 miles beside the Toccoa River to McCaysville, Georgia, on the Tennessee state line, where Copperhill sits on the other side. The 2-hour ride runs the line and comes straight back. The 4-hour trip stops for a 2-hour layover in McCaysville. The rail bikes use about 5 and a half miles of the same track out of Blue Ridge.</desc>
<path d="M20 132 C 70 104 100 154 150 134 S 220 90 262 116 S 340 160 378 124 L 420 114" fill="none" stroke="#3b6f8f" stroke-width="9" stroke-linecap="round" opacity=".35"/>
<path d="M20 118 C 70 90 100 140 150 120 S 220 76 262 102 S 340 146 378 110 L 420 100" fill="none" stroke="#231c19" stroke-width="3"/>
<path d="M404 52V214" stroke="#b8862a" stroke-width="2" stroke-dasharray="5 4"/><text x="398" y="64" text-anchor="end" class="amx-svg-l">GA</text><text x="410" y="64" text-anchor="start" class="amx-svg-l">TN</text>
<g class="amx-svg-dot"><circle cx="20" cy="118" r="6"/><circle cx="420" cy="100" r="6"/></g>
<g class="amx-svg-l"><text x="20" y="96" text-anchor="start">Blue Ridge depot</text><text x="396" y="86" text-anchor="end">McCaysville</text><text x="220" y="160" text-anchor="middle">Toccoa River</text></g>
<g class="amx-svg-trip"><path d="M20 196H420" stroke="#8c1005" stroke-width="6"/><text x="24" y="188">4 hours, with a 2-hour layover</text><path d="M20 232H420" stroke="#1f3326" stroke-width="6"/><text x="24" y="224">2 hours, straight back</text><path d="M20 30H190" stroke="#c99a2e" stroke-width="6"/><text x="24" y="22">Rail bikes, 11 miles</text></g></svg>
<figcaption id="brs-line-c">A sketch, not to scale: 13 miles each way, 26 round trip. The Holiday Express is shorter still, one hour out and back.</figcaption></figure>'''

story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="brs-story-h"><h2 id="brs-story-h">The conductor&rsquo;s cigar and the Hook</h2>
<p>Track coming up from Marietta, Georgia reached Blue Ridge in 1886. Railroads shaped this corner of the mountains more than anything else in the 1800s and early 1900s: they decided where the roads went, rescued a struggling copper mining industry, turned small towns into resorts and made it possible to log the area&rsquo;s last virgin timber. Blue Ridge itself became a health resort, and visitors rode in by train for its mineral waters.</p>
<p>The line heading east toward Copperhill, Tennessee did not go quietly. It made a horseshoe curve so tight, through the Hiwassee Loop, that railroaders called it &ldquo;the Hook.&rdquo; Crews swore that if the conductor&rsquo;s cigar went out in the caboose, he could wait for the Hook and then lean out and get a light from the engineer. It is the best story the railway tells about itself, and children like it more than any date.</p>
{SK}
<p>By 1905 the Marietta &amp; North Georgia line had been bought twice and run under the Louisville &amp; Nashville name. That year the Blue Ridge depot went up. In small mountain towns a depot was where farmers shipped their goods, where the mail and supplies came in and where people traded news, and this one became the middle of downtown. It still is, and every trip starts from it.</p>
{photo(P['depot'], 'The long one-story Blue Ridge depot with its deep roof overhang beside the tracks, with two red diesel locomotives at the platform', 'The 1905 depot on Depot Street, where every trip starts.')}
</section>
<section class="rtt-mp-sec amx" id="revival" aria-labelledby="brs-rev-h"><h2 id="brs-rev-h">From mail stop to 78,000 riders a year</h2>
<p>The last passenger train left Blue Ridge in 1951. Freight kept rolling through until the L&amp;N stopped running the line in 1987, and for a few years it looked finished. In 1990 a group of Blue Ridge residents began working to restore it, with investors who wanted to keep the town&rsquo;s railroad history alive, and in 1998 the railway opened for business with excursions from Blue Ridge to McCaysville. More than 17,000 people rode in that first year. Today the railway carries more than 78,000 passengers a year on the same 26-mile round trip, and in 2015 it was bought by Patriot Rail, based in Jacksonville, Florida.</p>
<ul class="amx-cal" role="list">
<li><b>1886</b><span>Track from Marietta reaches Blue Ridge; the Hook curves east toward Copperhill.</span></li>
<li><b>1905</b><span>The line is now the L&amp;N, and the Blue Ridge depot is built.</span></li>
<li><b>1951</b><span>The last passenger train leaves Blue Ridge.</span></li>
<li><b>1987</b><span>The L&amp;N stops running freight on the line.</span></li>
<li><b>1990</b><span>Blue Ridge residents start restoring the railroad.</span></li>
<li><b>1998</b><span>Excursions begin; more than 17,000 riders the first year.</span></li>
<li><b>2015</b><span>Patriot Rail buys the railway.</span></li>
<li><b>2026</b><span>More than 78,000 riders a year, a new holiday caboose and rail bikes on the line.</span></li></ul>
<p>The railway now goes by Blue Ridge Railway on much of its own site, though its booking pages and most riders still say Blue Ridge Scenic Railway. Southern Living has named it one of the top five attractions for fall color, and the train is the reason many families find McCaysville and Copperhill at all: the railway&rsquo;s own count is over 70,000 visitors a year brought to Blue Ridge and its two sister towns.</p>
{photo(P['valley'], 'Aerial view of the Toccoa River winding through green farm fields and woods, with a rust colored truss bridge and the railroad line crossing near the water', 'The Toccoa River valley the train follows.')}
</section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss on the Blue Ridge Scenic Railway">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
def trip(n, unit, title, when, body, btns, xm=False):
    return (f'<li class="amx-trip{" amx-trip--xmas" if xm else ""}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p><div class="amx-trip__act">{btns}</div></div></li>')
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="brs-ways-h"><h2 id="brs-ways-h">Winter trains, rail bikes and the engineer&rsquo;s seat</h2>'
        '<p>The full river trip does not stop for Christmas. The railway&rsquo;s winter season runs November 5, 2026 to February 28, 2027, and on December 8 FareHarbor showed weekday 2-hour trains in mid December and 4-hour trains on January 2, 3 and 4. Both cover the same 26 miles; the difference is what happens at the far end.</p><ol class="amx-list" role="list">'
 + trip(2, 'hours, no stop', 'The 2-hour river ride', 'December 10, 11, 14, 17 and 18 at 3 pm; open air also December 29',
        'Out along the Toccoa to McCaysville and straight back without getting off. It is the better pick for preschoolers and for anyone who wants the scenery without a long day. Closed coach is $46.99 for adults, $43.99 for seniors 65 and up and for military, first responders and teachers, and $36.99 for ages 2 to 12. The railway runs it only on select dates.',
        fh(f"{I['two']}/calendar/2026/12/", 'Book the 2-hour ride', 'amx-btn amx-btn--go', 'two'))
 + trip(4, 'hours with layover', 'The 4-hour trip to McCaysville', 'Next posted: January 2 at 3 pm, January 3 at 10 am and 3 pm, January 4 at 10 am',
        'The classic outing: about two hours on the train and a two-hour layover in McCaysville for lunch, shops and the painted Blue Line where Georgia meets Tennessee. You stay with the same car both ways but change sides for the ride home, so everyone gets the river once. Closed coach is $60.99 for adults, $55.99 for seniors and the discounted groups, $46.99 for ages 2 to 12.',
        fh(f"{I['four']}/calendar/2027/01/", 'Book a January trip', 'amx-btn amx-btn--go', 'four'))
 + trip(11, 'miles by rail bike', 'Blue Ridge Rail Bikes', 'December 10 to 24 at 10 am and 2 pm on most days; 90 minutes',
        'Four-seat, motor-assisted rail bikes leave the depot for an 11-mile round trip past streams, vineyards and Georgia pines, with a photo stop halfway. Adults are $66.99 and ages 4 to 12 are $59.99. Riders must be at least 4 years old and 48 inches tall, each bike needs one rider 18 or older, and the weight limit is 250 pounds a rider. Check in at the red caboose on the depot deck.',
        fh(f"{I['bike']}/calendar/2026/12/", 'Book rail bikes', 'amx-btn', 'bike'))
 + trip(18, 'years and up', 'Locomotive cab rides', 'Booked by phone only, (877) 413-8724',
        'Ride along with the engineer and conductor inside the cab of the railway&rsquo;s 1,500 horsepower diesel, then take home a numbered certificate signed by the general manager. Riders must be 18 or older, so this is a gift for the grown-up train fan in the family. The railway posts rules, a fact sheet and a waiver on its cab ride page.',
        ext(SITE + 'locomotive-cab-rides/', 'Cab ride details', 'amx-btn'))
 + '</ol>' + photo(P['openair'], 'Riders standing at the wide open windows of an open air coach looking out at green trees along the river on a sunny day', 'Leaning out over the river in an open air coach on a warm-weather trip.')
 + '<p>Groups of 15 or more paying riders get a group rate, and you can reserve a whole car, a private caboose or, outside the regular excursions, the entire train. Caboose prices for groups of up to 10 run from $700 on a 2-hour winter, spring or summer ride to $1,100 on 4-hour fall foliage, Firecracker Special, Trick or Treat and Holiday Pavilion trains, with snacks, Coca-Cola products, coffee and hot cocoa included and a private bathroom on board. Call the ticket office for groups and charters.</p></section>\n')

cars = [('2929, 2975 and 114', 'Open air coaches', 'Long benches facing the big open windows; vinyl windows go in for winter. All ages, restrooms on the train.'),
        ('405', 'Accessible open air coach', 'Stairs and a lift rated to 1,000 pounds including the chair, plus an accessible restroom and a baby changing station. Phone booking only.'),
        ('106, 332, 2705 and 549', 'Closed coaches', 'Air conditioning and padded seats in groups of four, two facing two. Car 332 has a baby changing station.'),
        ('105', 'Premier Class', 'Ages 18 and up: reclining seats, unlimited soft drinks, a catered snack with dessert, a group photo and a tote bag. The full Premier service is on 4-hour trips only.'),
        ('The cabooses', 'Private groups', 'Up to 10 riders on the main level and up in the cupola, climate controlled, with a private bathroom and snacks included.')]
fares = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="brs-cars-h"><h2 id="brs-cars-h">Cars by number, and what each seat costs</h2>'
 '<p>The numbers painted on the coaches are the numbers each car carried when it first went into passenger service, and the railway uses them to tell the cars apart. Inside a type the cars are nearly identical. There are 12 bathrooms spread through the train.</p>'
 + '<dl class="amx-roster">' + ''.join(f'<div><dt><b>Car {a}</b><span>{b}</span></dt><dd>{c}</dd></div>' if a[0].isdigit() else f'<div><dt><b>{a}</b><span>{b}</span></dt><dd>{c}</dd></div>' for a, b, c in cars) + '</dl>'
 + '<div class="amx-depots"><div>' + photo(P['closed'], 'Inside a closed coach: rows of red padded seats in facing pairs under ceiling fans and big side windows', 'A closed coach, seats set two facing two.')
 + '</div><div>' + photo(P['snow'], 'A blue Blue Ridge Scenic Railway caboose numbered 215 standing on snowy ground', 'One of the cabooses in snow at Blue Ridge.') + '</div></div>'
 + '<h3 class="amx-h3">What the 2026 seats cost</h3><div class="amx-tbl brs-fares"><table><caption class="rtt-sr">Blue Ridge Scenic Railway fares by train and rider, as listed on FareHarbor December 8, 2026</caption><thead><tr><th scope="col">Train and car</th><th scope="col">Adult 13+</th><th scope="col">Senior and discount</th><th scope="col">Ages 2 to 12</th></tr></thead><tbody>'
 + '<tr><th scope="row">Holiday Express, closed or open air</th><td>$56.99</td><td>Not listed</td><td>$46.99</td></tr>'
 + '<tr><th scope="row">2-hour ride, closed coach</th><td>$46.99</td><td>$43.99</td><td>$36.99</td></tr>'
 + '<tr><th scope="row">4-hour trip, closed coach</th><td>$60.99</td><td>$55.99</td><td>$46.99</td></tr>'
 + '<tr><th scope="row">4-hour trip, Premier (18+)</th><td>$114.99</td><td>$109.99</td><td>No children</td></tr>'
 + '<tr><th scope="row">Rail bikes, 90 minutes</th><td>$66.99</td><td>Not listed</td><td>$59.99 (ages 4 to 12)</td></tr>'
 + '</tbody></table></div>'
 + '<p class="amx-note">Children under 2 ride free on a lap on the trains. The senior and discount column covers riders 65 and up, active or retired military, first responders and current or retired teachers, each with ID. Fares as FareHarbor listed them on December 8, 2026, for the dates shown above; prices can differ by season and car, and the booking page shows the full total before you pay.</p></section>\n')

ycal = [('Late February to May', 'Spring rides (February 28 to May 31 in 2026): 4-hour trips at 10 am, plus 2-hour and 4-hour afternoon trains on select days'),
        ('June to mid September', 'Summer rides, the same pattern; the Firecracker Special ran Friday, July 3, 2026'),
        ('Mid September to early November', 'Fall foliage season (September 19 to November 3 in 2026), the railway&rsquo;s busiest, plus an October Trick or Treat Train'),
        ('November to February', 'Winter rides (November 5, 2026 to February 28, 2027) with vinyl windows in the open cars'),
        ('Thanksgiving weekend to Christmas Eve', 'The Holiday Express, up to four departures a day'),
        ('Every day the train runs', 'Rail bikes, usually at 10 am and 2 pm')]
opts = [('holiday-2027', 'Holiday Express 2027', True), ('fall-2027', 'Fall foliage trains', False), ('spring-2027', 'Spring and summer river trips', False),
        ('caboose-2027', 'Private caboose dates', False), ('bikes-2027', 'Rail bike season', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="brs-year-h"><h2 id="brs-year-h">The Blue Ridge year and ticket alerts</h2>
<p>The railway runs most of the year, but not every day. Its 2026 calendar fell into these seasons, and the 2027 calendar had not been posted on December 8, 2026 beyond a few January dates.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="brs-alert-h"><h3 id="brs-alert-h">Get a heads-up before the good dates go</h3><p>Fall weekends and the Holiday Express sell out weeks ahead. Pick what you care about and we will send one short note when those tickets open.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me when</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, an independent guide for train families; we are not part of the Blue Ridge Scenic Railway. One click unsubscribes you. <a href="/privacy">How we handle your email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go ----------
kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="brs-kids-h"><h2 id="brs-kids-h">Matching the Toccoa ride to the child</h2>
<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>The Holiday Express or the 2-hour ride. Under 2 rides free on a lap, cars 332 and 405 have changing stations, and strollers fold and ride along in the vestibule.</span></li>
<li><b>Ages 3 to 7</b><span>The Holiday Express is built for them: the story, the bell, the candy cane and Santa, all inside an hour. A closed coach keeps small hands warm.</span></li>
<li><b>Ages 8 and up</b><span>The 4-hour trip. Older kids like the layover, the ice cream in McCaysville and standing on the Blue Line with a foot in each state. From age 4 and 48 inches, rail bikes are a hit too.</span></li>
<li><b>Grown-ups only</b><span>Premier Class on a 4-hour trip, and the locomotive cab ride for train fans 18 and up.</span></li></ul>
<p>A tip from the railway&rsquo;s own rules that matters with kids: everyone changes sides of the train for the return ride, so the child who stared at the hillside on the way out gets the river on the way home. On the 4-hour trip, the railway&rsquo;s McCaysville and Copperhill walking map lists the visitor center, Toccoa River Park and an ice cream shop in the Riverwalk Shops, all within a short walk of the station.</p>
{photo(P['bridge'], 'A blue diesel locomotive pulling a passenger train across a rust colored steel truss bridge between thick green trees', 'Crossing a truss bridge on the way to McCaysville.')}
</section>
'''

MAPP = 'https://www.google.com/maps/dir//241+Depot+St,+Blue+Ridge,+GA+30513'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="brs-before-h"><h2 id="brs-before-h">Depot Street before you go</h2>
<div class="amx-depots"><div><h3>Boarding in Blue Ridge</h3><p>Put 241 Depot Street, Blue Ridge, GA 30513 in your GPS; downtown, just look for the train. Parking is spread across downtown lots and streets, and the railway posts a downtown parking map. Weekends are the busiest days, with heavy traffic and few spaces. {ext(MAPP, "Directions in Maps")}</p></div>
<div><h3>The layover in McCaysville</h3><p>On 4-hour trips the train stops at the railway&rsquo;s McCaysville station and gift shop on Toccoa Avenue, steps from the Blue Line and the Tennessee side of town. The railway publishes a walking map of McCaysville and Copperhill shops and restaurants. {ext(SITE + "wp-content/uploads/2026/04/CB-Map-Sept26-vF.pdf", "Walking map (PDF)")}</p></div></div>
<ul class="amx-dos" role="list"><li><b>Arrive 45 minutes early.</b> Boarding starts 30 minutes before most trains and 20 minutes before the Holiday Express, and late arrivals can lose seats together.</li><li><b>Pick up printed tickets.</b> This winter the railway asks every confirmed rider to collect printed tickets at the prepaid ticket window on the train side of the depot.</li><li><b>Wheelchairs.</b> Wheelchair access is at the corner of East Main Street in front of the depot. The lift car is booked by phone, the railway lends two wheelchairs for boarding only, and boarding any other coach means about 5 steps.</li><li><b>Bring snacks, not wine.</b> Outside snacks and soft drinks are fine, with a cooler small enough to fit under your seat; outside alcohol is not allowed, and the concession car sells drinks to adults 21 and up.</li><li><b>Pets stay home.</b> Only trained service dogs, and you must tell the ticket office ahead; emotional support animals are not allowed on the property.</li><li><b>Changes cost a little.</b> Changes are $5 a ticket. Cancel at least 48 hours ahead for a refund minus $10 per adult and $5 per child ticket; inside 48 hours only Trip Protection gets money back.</li><li><b>Wear real shoes.</b> The railway advises against flip-flops, sandals and heels.</li><li><b>Rain or shine.</b> Trains run in bad weather unless travel is unsafe, and then you choose a refund or a missed trip pass.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Fares, schedules and policies as the railway posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}</section>
'''

share = '''<aside class="amx amx-share" aria-labelledby="brs-share-h" data-ke-skip><img src="https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:800/shyNxxvAQzGHnhjLWnOM" alt="" width="800" height="533" loading="lazy" decoding="async"><div><h2 id="brs-share-h">Planning this with the grandparents?</h2><p>Send them the open Holiday Express times, the car guide and the 45-minute parking warning in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
srcs = [(SITE + 'about/', 'About and history'), (SITE + 'holiday-special-rides/', 'Holiday Special Rides'), (SITE + 'faqs/', 'FAQs'), (SITE + 'plan-your-trip/', 'Plan Your Trip'),
        (SITE + 'winter-rides/', 'Winter Rides'), (SITE + 'caboose/', 'The Caboose'), (SITE + 'railbikes/', 'Rail Bikes'), (SITE + 'locomotive-cab-rides/', 'Locomotive Cab Rides'),
        (SITE + 'wp-content/uploads/2026/02/2026-Operating-Schedule-Blue-Ridge.pdf', '2026 operating schedule (PDF)')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis) + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">Blue Ridge Scenic Railway: {t}{NT}</a></li>' for h, t in srcs)
       + f'<li><a href="{FHB}{I["open"]}/calendar/2026/12/{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Holiday Express on FareHarbor{NT}</a></li>'
       + '</ul><p>Schedules, seat status, fares and policies come from the railway&rsquo;s website and FareHarbor booking pages, read December 8, 2026. History is from the railway&rsquo;s About page; the mineral springs and Southern Living notes carry over from our earlier page. Photos are the railway&rsquo;s own, from its FareHarbor listings.</p></details>')

FAQ = [
 ('Does the Blue Ridge Scenic Railway have a Christmas train in 2026?', f'Yes. The Holiday Express runs November 27 to December 24, 2026: a one-hour ride from the Blue Ridge depot with holiday music, &ldquo;The Night Before Christmas,&rdquo; a jingle bell and candy cane for each child and a chance to see Santa. On December 8, open seats remained on December 12, 13 and 19 to 24, mostly in open air coaches. <a href="{HX_PAGE}">Our Holiday Express guide</a> has more.'),
 ('How much are Blue Ridge Scenic Railway tickets in 2026?', 'On December 8, 2026 FareHarbor listed the Holiday Express at $56.99 for ages 13 and up and $46.99 for ages 2 to 12, with under 2 free. The 2-hour closed coach ride was $46.99 adult and $36.99 child, the 4-hour closed coach trip $60.99 adult and $46.99 child, and Premier Class $114.99. Prices vary by season and car.'),
 ('Does the railway offer senior, military or teacher discounts?', 'Yes. Riders 65 and up, active or retired military, active or retired first responders and current or retired teachers get a lower fare with valid ID, for example $55.99 instead of $60.99 on a 4-hour closed coach. Each discounted ticket must be used by an eligible rider. Groups of 15 or more get a group rate by phone.'),
 ('Is the Blue Ridge train running today?', 'Only on scheduled days. In December 2026 the Holiday Express runs on December 12, 13 and 19 to 24, 2-hour trains run at 3 pm on December 10, 11, 14, 17 and 18, and rail bikes go out at 10 am and 2 pm on most days. The FareHarbor calendar or the ticket office, (877) 413-8724, 9 am to 4 pm Eastern, will confirm.'),
 ('How long is the train ride from Blue Ridge to McCaysville?', 'The line is 13 miles each way, 26 miles round trip. The 4-hour trip spends about two hours on the train and two hours on a layover in McCaysville; the 2-hour ride makes the same round trip without stopping. The Holiday Express is a separate one-hour ride.'),
 ('How far is McCaysville from Blue Ridge?', 'By rail it is about 13 miles along the Toccoa River. McCaysville sits on the Tennessee line with Copperhill, Tennessee on the other side, and the Blue Line painted across the street marks the border.'),
 ('Where do you board the Blue Ridge Scenic Railway?', 'At the historic depot, 241 Depot Street, Blue Ridge, GA 30513, in the middle of downtown. Pick up printed tickets at the prepaid window on the train side of the depot. Park in the downtown lots on the railway&rsquo;s parking map and allow extra time on weekends.'),
 ('Which car is best, open air or closed coach?', 'Open air cars have benches facing big open windows and the best river views; in winter vinyl windows go in, but they stay cooler. Closed coaches are climate controlled with seats in groups of four. Premier Class, car 105, is for ages 18 and up on 4-hour trips.'),
 ('Can I book a private caboose for Christmas?', 'The Holiday Express private caboose costs $500 for up to 10 people and includes snacks, drinks and a private visit from Santa and Mrs. Claus. Every 2026 departure showed sold out on December 8, so call the ticket office about cancellations or plan to book early for 2027.'),
 ('Does the Blue Ridge Scenic Railway have rail bikes?', 'Yes. Blue Ridge Rail Bikes are four-seat, motor-assisted bikes on an 11-mile round trip from the depot, about 90 minutes. Adults are $66.99 and ages 4 to 12 $59.99. Riders must be at least 4 and 48 inches tall, with an adult 18 or older on each bike.'),
 ('Is the train wheelchair accessible?', 'Car 405 has a lift rated to 1,000 pounds including the chair and an accessible restroom, but it is booked only by phone at (877) 413-8724. Other coaches take about 5 steps to board. Wheelchair access to the platform is at the corner of East Main Street in front of the depot.'),
 ('Are there restrooms on the train?', 'Yes, 12 of them throughout the train, with baby changing stations in cars 332 and 405. The private cabooses have their own bathroom.'),
 ('Can I bring food or a cooler?', 'You can bring snacks and non-alcoholic drinks, and a small cooler that fits under your seat. Outside alcohol is not allowed. The concession car sells drinks, snacks and candy, plus alcohol for guests 21 and up, and you can add a boxed lunch to some trips.'),
 ('Is the Blue Ridge Scenic Railway a Polar Express train?', 'No. Its Christmas train is its own Holiday Express, with a reading of &ldquo;The Night Before Christmas&rdquo; and Santa. Other Georgia holiday trains are compared on our <a href="/christmas-train-rides/georgia">Georgia Christmas train page</a>.'),
 ('Does the train run on the Blue Ridge Parkway?', 'No. The Blue Ridge Parkway is a scenic road in North Carolina and Virginia. This railway is in Blue Ridge, Georgia, a town in the Blue Ridge Mountains, and runs beside the Toccoa River to McCaysville.'),
 ('When is fall color season on the train?', 'In 2026 the railway&rsquo;s fall rides ran September 19 to November 3. It is the busiest season and sells out weeks ahead, so book early. Southern Living named the railway one of the top five attractions for fall color.'),
 ('What is the cancellation policy?', 'Cancel at least 48 hours before departure for a refund minus $10 per adult and $5 per child ticket. Changes cost $5 a ticket. Inside 48 hours tickets are nonrefundable unless you bought Trip Protection, which allows changes up to 2 hours before. Missed trip passes are good through December 31 of the same year.'),
 ('Who owns the Blue Ridge Scenic Railway?', 'Patriot Rail, based in Jacksonville, Florida, bought the railway in 2015. Residents began restoring the line in 1990 and excursions started in 1998, on track that reached Blue Ridge from Marietta in 1886.'),
 ('What train museums are near Blue Ridge?', 'In straight-line miles, the Historic L&amp;N Depot in Etowah, Tennessee is about 34 miles away, the Tennessee Valley Railroad Museum in Chattanooga about 53, and the Great Smoky Mountains Railroad in Bryson City, North Carolina about 63.'),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Blue Ridge Scenic Railway and the Holiday Express: <em>{len(FAQ)} answers before you book</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "Holiday Express"), ("story", "The Hook"), ("revival", "Restoration"), ("trips", "Winter trains and rail bikes"),
    ("cars", "Cars and fares"), ("year", "Calendar and alerts"), ("kids", "Rides by age"), ("before", "Before you go"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
OP = {"@id": U + '#operator'}
DEPOT = {"@type": "TrainStation", "name": "Blue Ridge depot", "address": {"@type": "PostalAddress", "streetAddress": "241 Depot Street", "addressLocality": "Blue Ridge", "addressRegion": "GA", "postalCode": "30513", "addressCountry": "US"},
         "geo": {"@type": "GeoCoordinates", "latitude": 34.865533, "longitude": -84.324726}}
def tt(idk, name, desc, low, high, url, dur, extra=None, avail="https://schema.org/InStock"):
    n = {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": OP, "touristType": "Families",
         "itinerary": DEPOT, "offers": {"@type": "AggregateOffer", "lowPrice": low, "highPrice": high, "priceCurrency": "USD", "url": url, "availability": avail}}
    if dur: n["duration"] = dur
    if extra: n.update(extra)
    return n
FHU = lambda k, y='2026', m='12': f'https://fareharbor.com/embeds/book/brscenic/items/{I[k]}/calendar/{y}/{m}/'
trips = [
 tt('holiday-express', 'Holiday Express', 'One-hour Christmas train from the Blue Ridge depot with holiday music, a reading of The Night Before Christmas, a jingle bell and candy cane for each child and a chance to see Santa. November 27 to December 24, 2026; remaining departures December 12, 13 and 19 to 24 at 10 am, noon and 2 pm, plus 4 pm on December 19.', 46.99, 56.99, FHU('open'), 'PT1H'),
 tt('holiday-caboose', 'Holiday Express private caboose', 'Decorated private caboose for up to 10 riders on the one-hour Holiday Express, with snacks, drinks and a private visit from Santa and Mrs. Claus. Sold out for 2026 as of December 8.', 500, 500, FHU('caboose'), 'PT1H', None, "https://schema.org/SoldOut"),
 tt('two-hour', '2-hour Toccoa River ride', 'Round trip of 26 miles from Blue Ridge to McCaysville and back with no layover.', 36.99, 46.99, FHU('two'), 'PT2H'),
 tt('four-hour', '4-hour trip with McCaysville layover', 'Round trip of 26 miles along the Toccoa River with a two-hour layover in McCaysville, Georgia and Copperhill, Tennessee.', 46.99, 114.99, FHU('four', '2027', '01'), 'PT4H'),
 tt('rail-bikes', 'Blue Ridge Rail Bikes', 'Motor-assisted four-seat rail bikes on an 11-mile round trip from the Blue Ridge depot, about 90 minutes. Riders at least 4 years old and 48 inches tall.', 59.99, 66.99, FHU('bike'), 'PT90M')]
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        n['description'] = 'The Blue Ridge Scenic Railway runs heritage train excursions from its 1905 depot in downtown Blue Ridge, Georgia, along the Toccoa River to McCaysville on the Tennessee line, plus the one-hour Holiday Express with Santa from November 27 to December 24.'
        n['address'] = DEPOT['address']; n['geo'] = DEPOT['geo']
        n['telephone'] = '+1-877-413-8724'
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/" + d for d in ("Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday")], "opens": "09:00", "closes": "16:00", "description": "Ticket office hours during the operating season; trains run on posted dates only"}]
        n['priceRange'] = '$36.99 to $114.99'
        n['isAccessibleForFree'] = False
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("Holiday Express 2026", "November 27 to December 24; one hour; $56.99 ages 13+, $46.99 ages 2 to 12, under 2 free"),
            ("2-hour ride", "26-mile round trip, no layover; closed coach $46.99 adult, $43.99 senior or discount, $36.99 child"),
            ("4-hour trip", "26-mile round trip with 2-hour McCaysville layover; closed coach $60.99 adult, $55.99 senior or discount, $46.99 child; Premier $114.99"),
            ("Boarding", "241 Depot Street, Blue Ridge, GA 30513; arrive 45 minutes early"),
            ("Equipment", "Diesel locomotives; open air, closed, Premier and accessible coaches; private cabooses"),
            ("Accessibility", "Car 405 has a lift and accessible restroom, booked by phone; about 5 steps to board other coaches")]]
        n['image'] = [P['depot'][0], P['bridge'][0], P['valley'][0]]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
        n['foundingDate'] = '1998'
    if n.get('@id') == U + '#operator':
        n['parentOrganization'] = {"@type": "Organization", "name": "Patriot Rail", "address": {"@type": "PostalAddress", "addressLocality": "Jacksonville", "addressRegion": "FL", "addressCountry": "US"}}
        n['foundingDate'] = '1998'
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .brs-board", "#cars .amx-tbl"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Blue Ridge Scenic Railway, Blue Ridge Scenic Railway tickets, Holiday Express Blue Ridge GA, Blue Ridge GA train ride, Toccoa River train ride, McCaysville train, Blue Ridge Rail Bikes, Blue Ridge Railway, Georgia Christmas train"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += trips
assert not any(n.get('@type') == 'Event' for n in ld['@graph'])
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- CSS / JS from A&M ----------
FONT = between(AM, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
CSS = between(AM, '<style id="amx-css">', '</style>')
REP = between(AM, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
JS = between(AM, '<script id="amx-js">', '</script>')
REP = '\n'.join(l for l in REP.split('\n') if not any(k in l for k in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'rtt-free', 'rtt-book')))
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
              'NAMES={"holiday-2027":"Holiday Express 2027","fall-2027":"Fall foliage trains","spring-2027":"Spring and summer river trips","caboose-2027":"Private caboose dates","bikes-2027":"Rail bike season"}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Blue Ridge Scenic Railway: Holiday Express seats, cars and fares in Blue Ridge, GA"'),
             ('"arkansas-missouri"', '"blue-ridge-scenic"'), ('"amx-1"', '"amx-blueridge-1"'), ('"ar-springdale"', '"ga-blueridge"'),
             ('"Arkansas & Missouri Railroad"', '"Blue Ridge Scenic Railway"'), ('"Springdale"', '"Blue Ridge"'), ('"Arkansas"', '"Georgia"'),
             ('"Pick at least one trip."', '"Choose at least one train."'),
             ('"The trips, cars and fares for the A&M train: "', '"Open Holiday Express times, cars and parking for the Blue Ridge Scenic Railway: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-brs">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
.rtt-post.rtt-post.amx-page .brs-board{grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr))!important}
.rtt-post.rtt-post.amx-page .brs-board>li>span{display:flex;flex-direction:column;gap:8px;margin-top:8px}
.rtt-post.rtt-post.amx-page .brs-slot{display:grid;grid-template-columns:4.4em auto auto;justify-content:start;align-items:center;gap:6px 8px}
.rtt-post.rtt-post.amx-page .brs-slot>b{display:inline;font-size:17px;color:var(--ink)}
.rtt-post.rtt-post.amx-page .brs-slot .amx-chip{display:inline-flex;margin:0;white-space:nowrap}
.rtt-post.rtt-post.amx-page .brs-gone{color:#8a7f78;font-size:.9em;padding:2px 6px;white-space:nowrap}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img{width:100%;height:auto}
.rtt-post.rtt-post.amx-page .amx-tbl table{table-layout:fixed}
.rtt-post.rtt-post.amx-page .brs-fares table{min-width:0}
.rtt-post.rtt-post.amx-page .brs-fares td,.rtt-post.rtt-post.amx-page .brs-fares td:last-child{white-space:normal;font-size:16px;color:inherit}
.rtt-post.rtt-post.amx-page .brs-fares th,.rtt-post.rtt-post.amx-page .brs-fares td{padding:10px 8px}
.rtt-post.rtt-post.amx-page .amx-tbl th,.rtt-post.rtt-post.amx-page .amx-tbl td{min-width:0;overflow-wrap:anywhere}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + dm2 + ways + fares + year + kids + before + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-georgia"><span aria-hidden="true">&larr;</span> All train museums in Georgia</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com/dp', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
for m in re.findall(r'href="https://fareharbor[^"]*"', NEW):
    assert 'asn=fhdn' in m, m
for m in re.findall(r'<a [^>]*href="https://fareharbor[^>]*>', NEW):
    assert 'rel="noopener sponsored"' in m and 'target="_blank"' in m and 'data-ke-skip' in m and 'data-no-rbo' in m, m
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), NEW.count('asn=fhdn'), len(FAQ))
