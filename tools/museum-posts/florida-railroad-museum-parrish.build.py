# Florida Railroad Museum (Parrish FL): Dec 8 2026 upgrade into the A&M (amx) design under RULE MINUS ONE, ZERO and ONE.
# Not Museum Verified, no kids mode, no custom coloring book: flip book, Bring Rally along, Amazon cards and the Rally
# coloring pages box are dropped. Kept: crumb, meta, badges, highlights, glance, contact, passport row, don't miss,
# only here, nearby, more for train families, claim box, sources, cross-links, every fact (Thomas FAQ corrected).
import json, re, html as H, datetime
SLUG = 'florida-railroad-museum-parrish'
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
SITE = 'https://www.frrm.org/'
TAG = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
FHB = 'https://fareharbor.com/embeds/book/frrm/items/'
def fh(path, label, cls='amx-btn', key=''):
    sep = '&amp;' if '?' in path else '?'
    return (f'<a class="{cls}" href="{FHB}{path}{sep}full-items=yes&amp;flow=no&amp;{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
            + (f' data-amx-book="{key}"' if key else '') + f'>{label}{NT}</a>')
I = {'first': 400245, 'excursion': 400246, 'coach': 400247, 'caboose': 400248, 'willow': 260375, 'cab': 260369, 'rental': 260376,
     'party': 260372, 'robbery': 266137, 'civil': 323701, 'vk': 329109, 'mystery': 269272, 'valentine': 513949, 'hobo': 277075,
     'pass': 519310, 'gift': 261933, 'donate': 738489, 'shop': 649987}
FS = 'https://www.frrm.org/wp-content/uploads/sites/4793/'
P = {'lights': (FS + '2021/07/138-RR-museum-on-Willow-RD-11-15-2022.jpg?w=1200', 1200, 800),
     'pole': (FS + '2021/07/DSCF6812.jpg?w=1200', 1200, 800),
     'conductor': (FS + '2021/07/89-RR-museum-on-Willow-RD-11-15-2022.jpg?w=1200', 1200, 800),
     'gazebo': (FS + '2021/07/XPRO4689.jpg?w=1200', 1200, 800),
     'gp7': (FS + '2022/07/2022-07-10-16.02.13-scaled.jpg?w=1200', 1200, 900),
     'consist': (FS + '2024/07/13-FRRM-Train-Robbery-6_15_23.jpg?w=1200', 1200, 800),
     'lounge': (FS + '2022/07/2022-07-10-15.50.48-scaled.jpg?w=1200', 1200, 900),
     'elephant': (FS + '2022/07/2022-07-10-16.00.13-scaled.jpg?w=1200', 1200, 900),
     'cabooses': (FS + '2023/01/untitled-535-scaled.jpg?w=1200', 1200, 800),
     'pair': (FS + '2021/06/0603181100a-scaled.jpg?w=1200', 1200, 675)}
def photo(k, alt, cap, credit='Florida Railroad Museum'):
    src, w, h = P[k]
    return (f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')
RIDE = '/christmas-train-rides/florida/north-pole-express-parrish'

# ---------- FareHarbor calendars read December 8, 2026 ----------
CLS = [('coach', 'Coach'), ('excursion', 'Excursion'), ('first', 'First')]
SL = {}
for k, _ in CLS + [('caboose', 'Caboose')]:
    for wk in json.load(open(W + f'fh/cal-{I[k]}-2026-12.json'))['calendar']['weeks']:
        for d in wk['days']:
            if d['month'] != 'current': continue
            for a in d['availabilities']:
                key = (a['start_at'][:10], a['start_at'][11:16])
                if key[0] <= '2026-12-08': continue
                SL.setdefault(key, {})[k] = (a['pk'], bool(a['is_sold_out']), bool(a['is_bookable']), a.get('approximate_available_capacity') or 0)
def dlabel(d):
    t = datetime.date.fromisoformat(d); return t.strftime('%a, %b ') + str(t.day)
def tlabel(t):
    h, m = int(t[:2]), t[3:]
    s = f'{h % 12 or 12}' + ('' if m == '00' else ':' + m); return s + (' am' if h < 12 else ' pm')
isopen = lambda v: v[2] and not v[1]
def board():
    rows = {}
    for (d, t) in sorted(SL): rows.setdefault(d, []).append(t)
    out = []
    for d in sorted(rows):
        grp = []
        for t in rows[d]:
            chips = [f'<b class="frx-t">{tlabel(t)}</b>']
            for k, lab in CLS:
                v = SL[(d, t)].get(k)
                if not v: continue
                apk, sold, ok, cap = v
                if ok and not sold:
                    chips.append(fh(f'{I[k]}/availability/{apk}/book/', lab + (f' <small>{cap} left</small>' if cap and cap < 20 else ''), 'amx-chip frx-open', f'npe-{k}-{d[8:]}-{t[:2]}'))
                else:
                    chips.append(f'<span class="frx-s frx-full"><s>{lab}</s><span class="rtt-sr"> sold out</span></span>')
            grp.append('<span class="frx-g">' + ''.join(chips) + '</span>')
        out.append(f'<li><b>{dlabel(d)}</b><span>{"".join(grp)}</span></li>')
    return '<ul class="amx-cal frx-board" role="list">' + ''.join(out) + '</ul>'
nT = len(SL)
nAny = sum(1 for v in SL.values() if any(isopen(v[k]) for k, _ in CLS if k in v))
nCoach = sum(1 for v in SL.values() if isopen(v['coach']))
nFirst = sum(1 for v in SL.values() if isopen(v['first']))
nExc = sum(1 for v in SL.values() if isopen(v['excursion']))
nCab = sum(1 for v in SL.values() if isopen(v['caboose']))
gone = sorted(k for k, v in SL.items() if not any(isopen(v[c]) for c, _ in CLS))
assert (nT, nAny, nCoach, nFirst, nExc, nCab) == (23, 17, 13, 15, 1, 0), (nT, nAny, nCoach, nFirst, nExc, nCab, gone)
assert [g[0][8:] for g in gone] == ['12', '18', '19', '20', '21', '22']

# ---------- pieces kept from the original ----------
badges = between(O, '<p class="rtt-mu-badges">', '</p>')
hl = between(O, '<ul class="rtt-mp-hl"', '</ul>')
glance = between(O, '<div class="rtt-route-facts rtt-mp-glance">', '</dl>')
contact = between(O, '<div class="rtt-mp-contact" id="contact">', '</div></div></div>')[:-len('</div>')]
prow = between(O, '<p class="rtt-mp-row">', '</span></span></p>')
dm = between(O, '<div class="rtt-mp-dm">', '</ol></div>')
only = between(O, '<aside class="rtt-mp-unique rtt-rv"', '</aside>')
more = between(O, '<div class="rtt-route-more">', '</ul></div>')
claim = between(O, '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', '</p></div>')
near = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
XL = O[O.index('<!-- rtt-crosslinks -->'):]
for piece in (hl, glance, contact, dm, only, more, claim, near):
    assert 'coloring' not in piece.lower() and 'amazon' not in piece.lower()
assert contact.count('<div') == contact.count('</div>'), (contact.count('<div'), contact.count('</div>'))

hl = one(hl, '<li>North Pole Express at Christmas</li>', '<li>North Pole Express at Christmas, Day Out with Thomas in March</li>')
badges = re.sub(r'<span class="rtt-mu-tag rtt-mp-status">[^<]*</span>', '<span class="rtt-mu-tag rtt-mp-status">North Pole Express evenings through December 22, 2026; weekend Willow Express trains return January 9, 2027</span>', badges)
def gset(label, text):
    global glance
    new, n = re.subn(r'(<dt>' + label + r'</dt><dd>)[\s\S]*?(</dd>)', lambda m: m.group(1) + text + m.group(2), glance)
    assert n == 1, label; glance = new
gset('Hours', 'Ticket office, gift shop and model railroad Wednesday to Sunday, 10 am to 4 pm; regular trains Saturdays and Sundays at 11 am and 2 pm; North Pole Express evenings at 5:15 and 7:15 pm in season')
gset('Admission', 'The gift shop and model railroad are free on weekdays. Willow Express $23 ages 12 and up, $19 ages 3 to 11; North Pole Express Coach from $36.50 a child; a service fee is added to online and phone orders')
gset('Train rides', 'Diesel excursions most weekends, rain or shine: the 1.5 hour, 13 mile Willow Express round trip, plus cab rides, locomotive rentals and a private Party Caboose')
gset('Seasonal events', 'North Pole Express, Day Out with Thomas (March 2027), Hobo Campfire Cookout, Pumpkin Patch Express, Train Robbery Experience, Murder Mystery Dinner Show, Valentine Limited, Civil War Re-Enactment, Von Kessinger&rsquo;s Express')
gset('Plan for', 'About 1.5 hours for the Willow Express, 2.5 hours for the Hobo Campfire Cookout and Pumpkin Patch Express, and 3.75 hours for the North Pole Express; arrive 30 minutes early for regular trains and 45 to 60 minutes early at Christmas')
gset('Accessibility', 'Wheelchair spaces in a designated open-air car (86902), booked as a Wheelchair Space ticket; ramp beside the accessible parking; level but grassy grounds; onboard restrooms and the ticket office are not accessible')
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
intro_old = near[near.index('<p>'):near.index('</p>') + 4]
near = one(near, intro_old, '<p>Parrish sits between two railroad stories. Henry Plant&rsquo;s line, the one the Atlantic Coast Line bought after he died in 1900, is remembered at the <a href="/museums/henry-b-plant-museum-tampa-florida">Henry B. Plant Museum</a> in his former Tampa hotel, about 22 miles north. The Seaboard side, the rival that built the Parrish track, lives on at the <a href="/museums/1927-historic-venice-train-depot-florida">Historic Seaboard Air Line Depot</a> in Venice, about 38 miles south, and the <a href="/museums/robert-w-willaford-railroad-museum-at-the-plant-city-union-depot-florida">Plant City Union Depot</a>, about 29 miles northeast, is where both companies once shared a station. Miles are straight-line from the museum; the full list is on <a href="/museums/train-museums-florida">every train museum in Florida</a>.</p>')
for s in ['henry-b-plant-museum-tampa-florida', '1927-historic-venice-train-depot-florida', 'robert-w-willaford-railroad-museum-at-the-plant-city-union-depot-florida', 'train-museums-florida']:
    assert ('href="/museums/' + s + '"') in O, s

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 16 min read', pre)
assert 'December 8, 2026' in pre
lede = ('<p class="rtt-post__lede">The Florida Railroad Museum runs its trains, rather than parking them behind ropes, on six miles of a 1900s Seaboard Air Line branch between Parrish and Willow in rural Manatee County, off I-75 at exit 229. '
        'Its North Pole Express, a 45 minute ride to a campfire North Pole with Santa, runs evenings through December 22, 2026, and weekend Willow Express trains return January 9, 2027.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
def trip(n, unit, title, when, body, btns, xm=False, fare=''):
    return (f'<li class="amx-trip{" amx-trip--xmas" if xm else ""}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p>' + (f'<p class="amx-trip__fare">{fare}</p>' if fare else '') + f'<div class="amx-trip__act">{btns}</div></div></li>')
LEG = ('<p class="frx-leg"><span class="amx-chip frx-open">Coach</span> seats open in that class; tap to book that exact train &middot; '
       '<span class="amx-chip frx-open">First <small>1 left</small></span> the museum&rsquo;s calendar showed a low count at that moment &middot; '
       '<span class="frx-s frx-full"><s>Excursion</s></span> sold out when we looked</p>')
sched = [('Boarding begins', '4:45 pm', '6:55 pm'), ('Leaves Parrish', '5:15 pm', '7:15 pm'), ('Reaches the North Pole', '6:00 pm', '8:00 pm'),
         ('Leaves the North Pole', 'about 8:25 pm', 'about 10:25 pm'), ('Back in Parrish', 'about 9:00 pm', 'about 11:00 pm')]
stbl = ('<div class="amx-tbl frx-tbl"><table><caption class="rtt-sr">North Pole Express timetable</caption><thead><tr><th scope="col">Step</th><th scope="col">Early train</th><th scope="col">Late train</th></tr></thead><tbody>'
        + ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>' for a, b, c in sched) + '</tbody></table></div>')
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="frx-xmas-h"><h2 id="frx-xmas-h">Four classes to the North Pole</h2>
<p>Every December evening the museum loads a long train at the Parrish station, and about 45 minutes later families step down at its North Pole: a grassy field strung with lights, campfires, a toy tent and Santa waiting in a private office. You get roughly two and a half hours there before the ride back. Whatever you pay, the evening is the same once you arrive: a personal visit with Santa, a gift for every child, unlimited cookies and hot chocolate, storytelling, reindeer food and a model train display. What changes with the ticket is the car you ride in, and on a Florida December night that matters more than people expect.</p>
<ol class="amx-list" role="list">
{trip(nT, 'trains left', 'North Pole Express from Parrish', 'Wednesday December 9 (5:15 pm only), then December 10 to 13 and 16 to 22, 2026, at 5:15 and 7:15 pm; about 3 hours 45 minutes; 12210 83rd Street East',
  f'On the evening of December 8, {nAny} of the {nT} remaining trains still had at least one class open. Coach was open on {nCoach} departures, First Class on {nFirst}, Excursion Class on just one, and every private caboose for 2026 was gone. The early trains go first: the 5:15 pm on December 12 and on every evening from December 18 to 22 was already full in all classes, so families with toddlers who want to be home by 9 should look at December 9 to 11, 13, 16 and 17. The museum keeps no waitlist: canceled seats go straight back on sale, so a sold-out evening is worth checking again.',
  fh(f'{I["coach"]}/calendar/2026/12/', 'Coach Class dates', 'amx-btn amx-btn--go', 'coach') + fh(f'{I["first"]}/calendar/2026/12/', 'First Class dates', 'amx-btn', 'first') + f'<a class="amx-btn" href="{RIDE}">Our North Pole Express guide</a>', True,
  'Read at checkout on December 8, 2026, before the service fee: Coach $43 ages 12 and up and $36.50 ages 1 to 11; First Class coach seats $79.50 and $70 on Thursday December 10; Excursion Class $83 and $68 on Saturday December 12. Car 250 tables for two $165, Car 1204 booths for four $459, Car 250 booths for six $689. Under 1 free on a lap. Prices move by date and departure.')}
</ol>
<h3 class="amx-h3" id="npe-board">Every evening still on the calendar</h3>
<p>This is the museum&rsquo;s FareHarbor calendar for each class as it stood on December 8, 2026. A struck-out class was sold out at that moment; an open one links to that exact train. Counts move hourly in December, so read them as a hint.</p>
{LEG}
{board()}
{stbl}
<p class="amx-note">The train will not leave the North Pole until every family has seen Santa, so the return times above are the museum&rsquo;s estimates, not promises.</p>
<h3 class="amx-h3" id="classes">What each class means after dark</h3>
<div class="amx-depots"><div><h3>Coach</h3><p>The open-air cars: 6324, a 1962 Union Pacific baggage car that later hauled Ringling elephants for about 25 years, and 86902, a former trailer flatcar with long wooden benches facing inward and two wheelchair spaces. Your ticket reserves space in a car; seats are first come at boarding. Coach is cheapest and also coldest, since the wind of the train hits you directly. Bring real layers, even in Florida.</p>
<h3>Excursion Class</h3><p>Assigned seats in an enclosed coach. Depending on the car you may get adjustable windows, as in Seaboard 821, or climate control. Only a handful of seats remained.</p>
<h3>First Class</h3><p>Assigned seats in closed, heated and air-conditioned cars, with snacks and drinks on the way out. Pick reclining seats in Atlantic Coast Line 214, foot-rest seats in Seaboard 6203 or seats in Santa Fe 3155, or a whole table: Tables for 2 and Booths for 6 in lounge car 250, Booths for 4 in Car 1204. One ticket buys the whole table or booth, and lap babies cannot sit at tables or booths.</p>
<h3>Private Caboose</h3><p>Up to 16 people, tables, a cupola, your own restroom, a museum host and a Caboose Cabana at the North Pole, and you may bring your own food and soft drinks. All of them sold out for 2026.</p></div>
<div>{photo('pole', 'Santa and two elves in red and green waving beside a white North Pole station hung with lights, a sleigh and a picket fence in front, a lit silver train behind', 'Santa and his elves at the museum&rsquo;s North Pole station.')}
{photo('lights', 'A long silver passenger train beside a green signal bridge and trees wrapped in colored lights under a full moon', 'The North Pole grounds and train after dark.')}</div></div>
<h3 class="amx-h3">Before you book</h3>
<ul class="amx-dos" role="list"><li><b>One booking, one car.</b> Put everyone on a single reservation and in the same car and class; separate bookings are not seated together.</li>
<li><b>Changes need 48 hours.</b> You can move to another open date or turn tickets into a museum gift card with 48 hours&rsquo; notice. Optional Ticket Refund Protection, bought with the tickets, allows refunds up to 48 hours out; without it, tickets and fees are final.</li>
<li><b>Leave the stroller in the car.</b> Strollers, car seats, large coolers, oversized bags and alcohol are not allowed aboard. Outside food is not allowed either, except for babies, allergies and medical diets, or in a private caboose.</li>
<li><b>Carry everything.</b> The train does not wait at the North Pole, so nothing can stay on board.</li>
<li><b>Pre-order the extras.</b> S&rsquo;mores kits cost $2 less added to your booking ($16.82) and wait for you at the North Pole; an Engineer Adventure Pack of hat, whistle and bandana is $19.99. A menu of food for sale arrives by email a few days before.</li>
<li><b>Members got in first.</b> Annual Pass holders could buy North Pole Express seats a week before everyone else, which is why the early trains go fast.</li></ul>
<p class="amx-note">Dates, times and class status from the museum&rsquo;s FareHarbor calendars; fares from its FareHarbor checkout; the timetable, inclusions, classes and rules from frrm.org/north-pole-express; all read December 8, 2026. The museum&rsquo;s page gives the ride as about 45 minutes, while older booking notes still say 35. Booking buttons open the museum&rsquo;s own checkout, and Rally earns a small commission at no cost to you.</p></section>
'''

# ---------- 2. History ----------
ledger = [('1860s', 'Florida&rsquo;s first railroad runs from Fernandina Beach to Cedar Key.'),
          ('1890s', 'Henry Plant builds the Jacksonville, Tampa and Key West into Tampa to meet his steamships, with hotels along the line.'),
          ('1902', 'The Seaboard Air Line, based in Richmond, Virginia, reaches Tampa through Ocala and Plant City, then pushes branches toward St. Petersburg, Bradenton, Sarasota and Venice.'),
          ('Early 1900s', 'One of those branches becomes the first railroad through Manatee County, the track the museum runs on today.'),
          ('1967', 'The Seaboard and its old rival, the Atlantic Coast Line, merge into the Seaboard Coast Line. The Parrish line loses its purpose and is downgraded.'),
          ('1982', 'The Florida Gulf Coast Railroad Museum is founded to preserve the state&rsquo;s railroad history. Brooklyn tank engine BEDT 12 arrives that year.'),
          ('1986', 'The line between Parrish and Willow is abandoned by the railroad, and the museum begins running its own trains over it.'),
          ('1993', 'The Department of Defense donates GP7s 1835 and 1822 from the Sunny Point military terminal in North Carolina.'),
          ('2015', 'Silver Meteor coach 6203 and Champion coach 214 come south from the Orrville Railroad Historical Society in Ohio.'),
          ('2024', 'GP10 8330 returns to service with a donated 16-cylinder engine.')]
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="frx-story-h"><h2 id="frx-story-h">A branch line nobody needed after 1967</h2>
<p>When the Seaboard Air Line built south through Manatee County in the early 1900s, it was racing Henry Plant&rsquo;s system, soon the Atlantic Coast Line, for the citrus and phosphate traffic of the Gulf Coast. The two companies spent sixty years laying track beside each other, until they merged in 1967. After that the region had two railroads where one would do, and the old Seaboard branch through Parrish was downgraded, then abandoned in 1986.</p>
<p>A group founded in 1982 as the Florida Gulf Coast Railroad Museum had a different idea for it. Instead of collecting cars to look at, it set out to run them, so visitors could hear and feel Florida railroading as it was in the 1940s and 1950s. That is where the museum&rsquo;s motto comes from: here you ride the exhibits. Some travelers still call it the Florida Railway Museum or the Parrish Railroad Museum.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ledger)}</ul>
<p class="amx-note">History from the museum&rsquo;s About, History, Locomotives and Passenger Rail Cars pages, read December 8, 2026, and the facts on our earlier version of this page.</p></section>
<section class="rtt-mp-sec amx" id="line" aria-labelledby="frx-line-h"><h2 id="frx-line-h">Parrish to Willow, six miles of countryside</h2>
<p>The Parrish station holds the ticket office, gift shop and model railroad, and a caboose painted as a billboard stands where the tracks meet US 301. From there the line runs about six miles (the cab ride listing calls it the 6.5 mile railroad) through farmland and woods to Willow, the same view Seaboard passengers had a century ago. Willow is the working end: volunteers have built more storage track there for a growing collection and room for restoration, plus a replica Seaboard Air Line station where Willow Express riders step off to look at artifacts. The whole round trip is 13 miles.</p>
<svg class="amx-consist frx-line" viewBox="0 0 440 120" role="img" aria-label="Sketch, not to scale, of the museum railroad: the Parrish station with ticket office, gift shop and model railroad at the west end near US 301, six miles of former Seaboard track, and Willow at the east end with the replica Seaboard station and the restoration yard">
<path d="M40 60 L400 60" stroke="#8c1005" stroke-width="7" fill="none"/><path d="M100 30 L100 90" stroke="#b8862a" stroke-width="4" fill="none" stroke-dasharray="6 5"/>
<g class="amx-svg-dot"><circle cx="40" cy="60" r="8"/><circle cx="400" cy="60" r="8"/></g>
<g class="amx-svg-l"><text x="34" y="40" text-anchor="start">Parrish</text><text x="406" y="40" text-anchor="end">Willow</text><text x="108" y="104" text-anchor="start">US 301</text><text x="240" y="46" text-anchor="middle">about 6 miles</text><text x="406" y="94" text-anchor="end">replica Seaboard station</text></g></svg>
{photo('consist', 'A blue and yellow FGC diesel leading a red caboose and silver coaches along a track lined with green trees and palmettos', 'GP7 1835 leading a train on the Parrish line.')}
<p class="amx-note">Line details from the museum&rsquo;s About, Willow Express, Cab Ride and Cabooses pages, read December 8, 2026; the sketch shows order, not distance.</p></section>
<section class="rtt-mp-sec amx" id="museum" aria-labelledby="frx-cars-h"><h2 id="frx-cars-h">Cars with second careers</h2>
<p>There is no exhibit hall to walk through; the collection is the train you board, and almost every car did something else first. Ask which car you are in when you sit down, because the stories are better than the upholstery.</p>
<dl class="amx-roster">
<div><dt><b>6324</b><span>ACF, 1962</span></dt><dd>Built as a Union Pacific baggage car, sold to Ringling Brothers and Barnum &amp; Bailey in the early 1970s, cut with air vents and roof fans, and used to carry elephants around North America for some 25 years. Now a 90-plus seat open-air coach with two restrooms and a snack bar.</dd></div>
<div><dt><b>6203</b><span>Budd, 1939</span></dt><dd>A coach for the Seaboard&rsquo;s premier train, the Silver Meteor, in mainline service into the Amtrak era. Bought from the Orrville Railroad Historical Society in 2015; 56 seats, heat and air conditioning.</dd></div>
<div><dt><b>214</b><span>Budd, 1940</span></dt><dd>Built for the Atlantic Coast Line&rsquo;s Champion, the Seaboard&rsquo;s great rival, so the two old competitors now ride in the same train. 54 seats; also from Orrville in 2015.</dd></div>
<div><dt><b>250</b><span>Pullman, 1954</span></dt><dd>An Atlantic Coast Line coach that ran on into Amtrak until 1983, then became a lounge with 45 seats and a small snack bar. Here since 2013.</dd></div>
<div><dt><b>3155</b><span>Budd, 1946</span></dt><dd>A Santa Fe coach that went to New York&rsquo;s Metropolitan Transit Authority in 1970 as commuter car 2438, rebuilt with 86 seats.</dd></div>
<div><dt><b>821</b><span>ACF, 1926</span></dt><dd>A Seaboard coach built with two sections because segregation law required it. After the civil rights movement the second section became a smoking section and anyone could sit anywhere. It later ran steam excursions on the Clinchfield and came from the Kentucky Railway Museum by trade in 2009. 74 seats, open windows.</dd></div>
<div><dt><b>86902 and 91982</b><span>Freight cars</span></dt><dd>A trailer flatcar that later moved Ringling circus wagons, rebuilt as a 90-plus seat open coach in 2002 and the car that rides right behind Thomas each March; and a Pennsylvania Railroad gondola, now a 42 seat open car with the best views on ordinary weekends.</dd></div>
<div><dt><b>The diesels</b><span>1951 to 1954</span></dt><dd>GP7 1835, 1,500 horsepower, built in 1951 for the U.S. Army and a main road engine today; GP10 8330, a 1954 GP9 rebuilt by the Illinois Central; CF7 204, once Santa Fe F7 238, from the Port Sutton phosphate docks in 2016; and 44 ton FGC 100 from the Jacksonville Naval Air Station.</dd></div>
<div><dt><b>The steam</b><span>On display</span></dt><dd>BEDT 12, a 1919 Porter tank engine from the Brooklyn Navy Yard, donated by Dr. Ed Ryan in 1982; Frisco 3749, a 1913 Baldwin bought from the city of Orlando in 2012; and Cummer &amp; Sons Cypress Company 104, a 1920 Baldwin Prairie that hauled cypress logs in north central Florida.</dd></div>
<div><dt><b>Cabooses</b><span>Ride or rent</span></dt><dd>SCL 01188, built in the railroad&rsquo;s own Rocky Mount shops in 1974, and Texas &amp; Pacific 12070 of 1929 each seat 16 with open windows and a restroom; Norfolk &amp; Western 518415, built at Roanoke in 1942, seats 14.</dd></div></dl>
<div class="amx-depots"><div>{photo('elephant', 'A gray and orange open-sided coach numbered 6324 with rows of window openings, parked on a grassy siding', 'Car 6324, the former circus elephant car, now an open-air coach.')}</div>
<div>{photo('lounge', 'Inside a lounge car with patterned booths, small round tables and wide windows looking out on grass', 'Booths in lounge car 250.')}</div></div>
<p class="amx-note">Car and engine histories from the museum&rsquo;s Passenger Rail Cars, Locomotives and Cabooses pages, read December 8, 2026. The car you ride on any given day can change.</p></section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at the Florida Railroad Museum">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
ALERT = lambda v: f'<button type="button" class="amx-btn" data-amx-alert="{v}">Email me when dates post</button>'
THOMAS = 'https://www.ticketweb.com/venue/florida-railroad-museum-parrish-fl/83825'
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="frx-ways-h"><h2 id="frx-ways-h">The Willow run, Thomas in March and the rest of the year</h2>'
 '<p>Outside December the museum is a weekend railroad. Regular trains leave Parrish on Saturdays and Sundays, themed trains fill other weekends, and the dates are posted on its FareHarbor calendar a few months ahead. After the last North Pole Express on December 22, the next scheduled train is the Willow Express on Saturday, January 9, 2027.</p><ol class="amx-list" role="list">'
 + trip('13', 'miles', 'Willow Express', 'Saturdays and Sundays from January 9, 2027, at 11 am and 2 pm; about 1.5 hours; rain or shine',
        'The everyday train and the museum&rsquo;s most popular ride: out to Willow behind a diesel in a mix of open-air and air-conditioned cars, a stop to climb down and see the replica Seaboard station and more of the collection, then back. It is the easiest way to sample the line with small children.',
        fh(f'{I["willow"]}/calendar/2027/01/', 'Willow Express dates', 'amx-btn amx-btn--go', 'willow'), fare='$23 ages 12 and up, $19 ages 3 to 11, read at checkout December 8, 2026. Annual Pass members ride free.')
 + trip('2.5', 'hours', 'Hobo Campfire Cookout', 'Saturdays January 9, 16, 23 and 30, 2027, at 5:30 pm',
        'An evening train to a campfire camp where you meet &ldquo;hobos of the rail,&rdquo; roast hot dogs and marshmallows, drink lemonade and listen to a live band. Hobo Class is the open-air coach; Excursion Class is enclosed with assigned seats; a Party Caboose option seats 16. Children under 3 ride free on a lap.',
        fh(f'{I["hobo"]}/calendar/2027/01/', 'Hobo Cookout dates', 'amx-btn', 'hobo'))
 + trip(4, 'days', 'Day Out with Thomas: The Rail Celebration Tour', 'March 13 and 14 and March 20 and 21, 2027; all ages',
        'Thomas the Tank Engine comes to Parrish for a real ride behind him, a visit with Sir Topham Hatt, crafts, train tables and games. This is the one event the museum does not sell itself: tickets come from TicketWeb.',
        ext(THOMAS, 'Thomas tickets on TicketWeb', 'amx-btn') + ALERT('thomas'))
 + trip('1.5', 'hours', 'Train Robbery Experience', 'Select weekends; dates not posted yet; ages 3 and up',
        'Rumor says a valuable shipment is aboard, the U.S. Marshals swear it is safe, and the Hole-in-the-Head Gang stops the train anyway. A staged Old West holdup that small kids find thrilling rather than scary.',
        ALERT('robbery'))
 + trip('2.5', 'hours', 'Pumpkin Patch Express', 'October weekends; all ages',
        'The fall train carries families out to the museum&rsquo;s pumpkin patch for autumn activities, and every child picks a pumpkin to take home. Coach, Excursion, First Class and private caboose seats, like Christmas.',
        ALERT('pumpkin'))
 + trip('3', 'hours', 'Dinner trains and re-enactments', 'Dates not posted yet',
        'The Murder Mystery Dinner Show (ages 16 and up, dinner included), the Valentine Limited with a stop for dinner and dancing, the Civil War Re-Enactment and the World War II themed Von Kessinger&rsquo;s Express (both ages 12 and up). Annual Pass holders pay half price for the robbery and re-enactment trains.',
        ALERT('dinner'))
 + '</ol>'
 + '<h3 class="amx-h3" id="cab">Up front with the engineer</h3><ul class="amx-dos" role="list">'
 + '<li><b>Locomotive Cab Ride, 18 and up.</b> Ride the whole round trip in the cab with a valid driver&rsquo;s license, if you can climb the locomotive steps and ladder unaided; no refunds if you cannot board.</li>'
 + '<li><b>Locomotive Rental, 21 and up.</b> One hour at the throttle of a diesel of up to 1,500 horsepower: a safety briefing, one-on-one teaching, your own run, then questions. Several January and February dates were open on December 8.</li>'
 + '<li><b>Party Caboose.</b> Up to 16 people of any age in your own caboose on a 1.5 hour trip, for birthdays and family days; on our earlier visit the museum also offered weekday charters of the whole train for groups of up to 300.</li></ul>'
 + '<div class="amx-trip__act">' + fh(f'{I["rental"]}/calendar/2027/01/', 'Locomotive Rental dates', 'amx-btn', 'rental') + fh(f'{I["party"]}/calendar/2027/01/', 'Party Caboose', 'amx-btn', 'party') + fh(f'{I["gift"]}/', 'Gift cards', 'amx-btn', 'gift') + '</div>'
 + '<p class="amx-note">Trips, ages and lengths from frrm.org train ride pages and the museum&rsquo;s FareHarbor listings; January dates from its FareHarbor calendars; Thomas dates from frrm.org/day-out-with-thomas; read December 8, 2026. Willow Express is the only regular trip whose 2027 fare we could read.</p></section>\n')

ycal = [('January and February', 'Willow Express every weekend from January 9; Hobo Campfire Cookouts on January Saturdays; locomotive rentals'),
        ('February', 'Valentine Limited dinner train, when dates post'),
        ('March', 'Day Out with Thomas, March 13 and 14 and 20 and 21, 2027'),
        ('Spring and summer', 'Willow Express weekends, Train Robbery, re-enactments and murder mystery dinners as they are scheduled'),
        ('October', 'Pumpkin Patch Express'),
        ('Late November to December 22', 'North Pole Express, with Annual Pass holders buying a week early')]
opts = [('npe-2027', 'North Pole Express 2027', True), ('thomas', 'Day Out with Thomas, March 2027', False), ('pumpkin', 'Pumpkin Patch Express', False),
        ('robbery', 'Train Robbery Experience', False), ('dinner', 'Dinner trains and re-enactments', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="frx-year-h"><h2 id="frx-year-h">The Parrish calendar and ticket alerts</h2>
<p>The museum posts its themed trains a season at a time, and the ones families care most about, the North Pole Express, Thomas and the pumpkin train, sell their best departures early.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="frx-alert-h"><h3 id="frx-alert-h">Ticket alerts for Parrish</h3><p>Tick the trains you would actually take and we will send one short email when each goes on sale.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Notify me</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Rally Takes the Train sends these; we are a family train guide, not part of the Florida Railroad Museum. You hear only about the trains you ticked, and each email has an unsubscribe link.</p><p class="amx-alert__ok" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go ----------
kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="frx-kids-h"><h2 id="frx-kids-h">Which Parrish train for which child</h2>
<ul class="amx-age" role="list"><li><b>Under 1</b><span>Free on a lap at Christmas, but not at the First Class tables and booths. A 3 hour 45 minute evening is long, so the 5:15 train is the one.</span></li>
<li><b>1 to 4</b><span>The Willow Express is the right first ride: 90 minutes, a stop in the middle and the breeze of the open cars. On a weekday, the free model railroad at the station is a fine short outing on its own. Thomas in March is built for this age.</span></li>
<li><b>5 to 11</b><span>North Pole Express, the Pumpkin Patch Express and the Train Robbery (3 and up). A Hobo Campfire Cookout on a January Saturday is the same campfire feeling without the Christmas crowds.</span></li>
<li><b>12 and older</b><span>The Civil War Re-Enactment and Von Kessinger&rsquo;s Express are listed for 12 and up, the murder mystery for 16 and up. At 18 a teenager can ride in the cab, and at 21 drive the locomotive.</span></li></ul>
<p>Most rides are listed for all ages. Kids must stay seated in their car, keep hands and heads inside the open cars and wear shoes; the conductors are firm about it, and kindly so. Restrooms are in some cars but not all, so take everyone at the station first.</p></section>
'''
MAP = 'https://www.google.com/maps/dir/?api=1&amp;destination=12210+83rd+Street+East,+Parrish,+FL+34219'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="frx-before-h"><h2 id="frx-before-h">Off exit 229 before boarding</h2>
<div class="amx-depots"><div><h3>Getting there</h3><p>12210 83rd Street East, Parrish, FL 34219, off Interstate 75 at exit 229, about 35 miles south of Tampa and 25 miles north of Sarasota. Parking is free; do not leave valuables in the car. {ext(MAP, "Directions")}</p></div>
<div><h3>Getting aboard</h3><p>Pick up tickets at the ticket office or, at Christmas, the pickup tent; one person per party is enough. Arrive 30 minutes ahead for regular trains and 45 to 60 minutes ahead for the North Pole Express. The train leaves on time and cannot wait. Snacks, cold drinks and water are sold in the gift shop and on board, with cash or card.</p></div></div>
<ul class="amx-dos" role="list"><li><b>Wheelchairs.</b> Book the Wheelchair Space ticket. The ramp to Car 86902 is next to accessible parking, and the same car unloads by ramp at the North Pole. You cannot move between cars in a wheelchair, onboard restrooms are not accessible, and the ticket office and gift shop are not accessible either; accessible restrooms are at the station.</li>
<li><b>Weekdays.</b> Ticket office, gift shop and model railroad are open Wednesday to Sunday, 10 am to 4 pm, free on weekdays, but the operating trains are not on view during the week.</li>
<li><b>Weather.</b> Regular trains run rain or shine; the open-air cars are exposed to sun, wind and showers.</li>
<li><b>Babies and tickets.</b> At Christmas everyone age 1 and up needs a ticket. On regular trains, the museum lets children under 3 ride free on a lap.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Hours, prices and policies as the museum posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}
<p class="amx-note">Visit details from frrm.org (About, Contact, North Pole Express and Hobo Campfire Cookout pages) and the FareHarbor listings, read December 8, 2026.</p></section>
'''
support = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="people"><h2 id="people">Members on the throttle</h2>
<p>No one is paid to run these trains. Museum members, giving thousands of hours a year, crew the locomotives, punch the tickets, work the counter and restore cars in the Willow shop. The museum is a 501(c)(3) nonprofit, and tax-deductible donations go to the general fund for restoring and running the equipment. Joining is the most useful thing a regular visitor can do: the Annual Pass starts at $45 for one person and climbs through Duo ($80), Conductor ($160), Trainmaster ($230), President ($500) and Golden Spike ($750) levels. Every level rides the Willow Express free all year, pays half price for the Train Robbery and re-enactment trains, gets one half-price cab ride, and buys North Pole Express seats a week early.</p>
<div class="amx-trip__act">{fh(f'{I["pass"]}/', 'Annual Pass', 'amx-btn amx-btn--go', 'pass')}{fh(f'{I["donate"]}/', 'Donate', 'amx-btn', 'donate')}{ext(SITE + "volunteers/", "Volunteer", "amx-btn")}{ext(SITE + "history/", "Florida railroad history", "amx-btn")}</div></section>
'''
share = f'''<aside class="amx amx-share" aria-labelledby="frx-share-h" data-ke-skip><img src="{P['gazebo'][0]}" alt="" width="1200" height="800" loading="lazy" decoding="async"><div><h2 id="frx-share-h">Sorting out the North Pole night with family?</h2><p>Send them the per-evening board, the four classes and the exit 229 directions.</p><div class="amx-share__b"><button type="button" class="amx-chip" data-amx-share="native">Share</button><button type="button" class="amx-chip" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
srcs = [(SITE + 'north-pole-express/', 'North Pole Express'), (SITE + 'about/', 'About us'), (SITE + 'history/', 'A brief history of Florida&rsquo;s railroads'),
        (SITE + 'locomotives/', 'Locomotives'), (SITE + 'passenger-rail-cars/', 'Passenger rail cars'), (SITE + 'cabooses/', 'Cabooses'),
        (SITE + 'train-rides/', 'Train rides and events'), (SITE + 'day-out-with-thomas/', 'Day Out with Thomas'), (SITE + 'annual-pass/', 'Annual Pass')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis)
       + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">Florida Railroad Museum: {t}{NT}</a></li>' for h, t in srcs)
       + '<li>Florida Railroad Museum booking calendars and checkout on FareHarbor (dates, class status, fares), read December 8, 2026</li></ul><p>Dates, times, prices, policies and history come from the museum&rsquo;s own website and FareHarbor booking pages, read December 8, 2026, plus facts kept from our October 2026 version, which also drew on Wikipedia for history. Photos are the museum&rsquo;s own, from frrm.org, credited where they appear.</p></details>')

FAQ = [
 ("Is the Parrish North Pole Express sold out?", f"Not completely. On December 8, 2026, {nAny} of the {nT} remaining trains had seats in at least one class: Coach on {nCoach} departures, First Class on {nFirst}, Excursion Class on one; the 5:15 pm trains on December 12 and 18 to 22 were full, and every private caboose was sold out. The museum keeps no waitlist, but canceled seats return to the calendar at once. See the <a href=\"#npe-board\">evening-by-evening board</a>."),
 ("How much is the North Pole Express at the Florida Railroad Museum?", "Prices change by date, departure, class and age. At checkout on December 8, 2026: Coach $43 ages 12 and up and $36.50 ages 1 to 11; First Class coach seats $79.50 and $70 on December 10; Excursion Class $83 and $68 on December 12; a table for two $165, a booth for four $459 and a booth for six $689. A service fee is added, and babies under 1 ride free on a lap."),
 ("What time does the North Pole Express leave Parrish?", "Most evenings at 5:15 pm and 7:15 pm, with boarding from 4:45 and 6:55. The early train reaches the North Pole at 6:00 and gets back about 9:00 pm; the late train is back about 11:00 pm. December 9 has only the 5:15 train."),
 ("Is there a Polar Express ride near Sarasota or Bradenton?", "The nearest big Christmas train is this one, the Florida Railroad Museum's own North Pole Express in Parrish, about 25 miles north of Sarasota. It is not a licensed Polar Express event, but it is the same idea: an evening train to see Santa, with cocoa and a gift for every child."),
 ("Which class should we book on the North Pole Express?", "Coach rides in open-air cars and is the cheapest but the coldest; Excursion Class has assigned seats in an enclosed car; First Class has assigned seats in heated and air-conditioned cars plus snacks on the way out, or whole tables and booths. Everyone gets the same North Pole evening, Santa visit and gift."),
 ("Can we bring a stroller or food on the Parrish Christmas train?", "No strollers, car seats, large coolers, oversized bags or alcohol are allowed aboard. Outside food and drinks are not allowed either, except for infant needs, allergies and medical diets, or in a private caboose. Food, drinks and s'mores kits are sold at the North Pole."),
 ("What are the Florida Railroad Museum hours?", "The ticket office, gift shop and model railroad open Wednesday to Sunday from 10 am to 4 pm. Regular trains run on weekends, at 11 am and 2 pm on the January 2027 calendar, and the operating trains are not on view during the week."),
 ("How much is a train ride at the Florida Railroad Museum?", "The Willow Express, the regular 1.5 hour, 13 mile round trip, was $23 for ages 12 and up and $19 for ages 3 to 11 at checkout on December 8, 2026, plus a service fee. Annual Pass members ride it free. Special events are priced separately."),
 ("When do regular trains run again after Christmas?", "The last North Pole Express is December 22, 2026. Willow Express trains return on Saturday, January 9, 2027, and run Saturdays and Sundays at 11 am and 2 pm, with Hobo Campfire Cookouts on January Saturday evenings at 5:30 pm."),
 ("Does the Florida Railroad Museum host Day Out with Thomas?", "Yes. Day Out with Thomas: The Rail Celebration Tour comes to Parrish on March 13 and 14 and March 20 and 21, 2027, with a ride behind Thomas, Sir Topham Hatt and activities. Tickets are sold by TicketWeb, not the museum. Our earlier version of this page said no Thomas event was listed; that has changed."),
 ("What are the upcoming events at the Florida Railroad Museum?", "After the North Pole Express ends December 22: Willow Express weekends and Hobo Campfire Cookouts from January 9, 2027, Day Out with Thomas in March, and, as dates post, the Train Robbery Experience, Murder Mystery Dinner Show, Valentine Limited, Civil War Re-Enactment, Von Kessinger's Express and the October Pumpkin Patch Express."),
 ("Is there a dinner train near Bradenton?", "Yes, in Parrish. The museum runs a Murder Mystery Dinner Show for ages 16 and up, about 3 hours with dinner included, and a Valentine Limited with a stop for dinner and dancing; the Hobo Campfire Cookout serves hot dogs by a campfire. Dinner train dates were not posted on December 8, 2026."),
 ("What is the Pumpkin Patch Express in Parrish?", "A 2.5 hour October train for all ages that carries families to the museum's pumpkin patch for autumn activities; every child picks a pumpkin to take home. It sells Coach, Excursion, First Class and private caboose seats."),
 ("Can you ride in or drive the locomotive?", "Yes. The Locomotive Cab Ride puts riders 18 and up with a valid driver's license in the cab for the whole round trip. The Locomotive Rental lets anyone 21 and up run a diesel of up to 1,500 horsepower for an hour with an engineer beside them. Both require climbing the locomotive steps without help."),
 ("Can we have a birthday party on the train?", "Yes. The Party Caboose carries up to 16 people of any age on a 1.5 hour trip, in cabooses with open windows and a restroom. The museum has also offered weekday charters of the whole train for corporate groups of up to 300."),
 ("Is the Florida Railroad Museum wheelchair accessible?", "Partly. Wheelchair spaces are in a designated open-air car, reached by a ramp beside the accessible parking, and must be booked as a Wheelchair Space ticket. You cannot move between cars in a wheelchair, onboard restrooms and the ticket office are not accessible, and the grounds are level grass. Call (941) 776-0906 first."),
 ("Do kids need a ticket to ride?", "At Christmas, everyone age 1 and up needs a ticket and babies under 1 ride free on a lap. On regular trains like the Hobo Campfire Cookout, children under 3 ride free on a lap, and the Willow Express sells child tickets for ages 3 to 11."),
 ("Is the Annual Pass worth it?", "If you will ride twice, probably. Passes run from $45 for one person to $750 for ten; every level rides the Willow Express free all year, gets half price on the Train Robbery and re-enactment trains and one half-price cab ride, and buys North Pole Express tickets a week before the public."),
 ("Did Henry Flagler build the railroad at the Florida Railroad Museum?", "No. The Parrish line was built by the Seaboard Air Line in the early 1900s and was the first railroad through Manatee County. Flagler's Florida East Coast ran down the Atlantic side. After the Seaboard merged with the Atlantic Coast Line in 1967 the branch was downgraded, then abandoned in 1986."),
 ("When was the Florida Railroad Museum founded?", "In 1982, as the Florida Gulf Coast Railroad Museum, to preserve Florida's railroad history and operate it as it was in the 1940s and 1950s. It is a 501(c)(3) nonprofit, and every train is run by volunteer members."),
 ("What train museums are near the Florida Railroad Museum?", "The Henry B. Plant Museum in Tampa is about 22 miles away, the Plant City Union Depot about 29 miles and the Historic Seaboard Air Line Depot in Venice about 38 miles. The Central Florida Railroad Museum in Winter Garden and the Railroad Museum of South Florida in Fort Myers are each about 80 miles away."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Florida Railroad Museum: <em>{len(FAQ)} questions from families</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "North Pole Express"), ("npe-board", "Evenings left"), ("classes", "The four classes"), ("story", "How the line was saved"),
    ("line", "Parrish to Willow"), ("museum", "The cars"), ("trips", "Trains all year"), ("year", "Calendar and alerts"),
    ("kids", "Trains by age"), ("before", "Visit basics"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
OP = {"@id": U + '#museum'}
def ofr(p, name, url, avail='InStock'):
    return {"@type": "Offer", "name": name, "price": p, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/" + avail}
def tt(idk, name, desc, dur, offers, url):
    d = {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": OP, "touristType": "Families", "url": url, "duration": dur,
         "itinerary": {"@type": "Place", "name": "Florida Railroad Museum, 12210 83rd Street East, Parrish, FL 34219"}}
    if offers: d["offers"] = offers
    return d
FHU = lambda k: f'https://fareharbor.com/embeds/book/frrm/items/{I[k]}/'
trips = [
 tt('north-pole-express', 'North Pole Express', 'An evening Christmas train from Parrish: about 45 minutes to the museum’s North Pole for a visit with Santa, a gift for every child, unlimited cookies and hot chocolate, campfires and storytelling, about 2.5 hours there, then the ride back. Select evenings to December 22, 2026, at 5:15 and 7:15 pm.', 'PT3H45M',
    [ofr(43, 'Coach, ages 12 and up', FHU('coach'), 'LimitedAvailability'), ofr(36.5, 'Coach, ages 1 to 11', FHU('coach'), 'LimitedAvailability'),
     ofr(79.5, 'First Class coach seat, ages 12 and up (December 10)', FHU('first'), 'LimitedAvailability'), ofr(70, 'First Class coach seat, ages 1 to 11 (December 10)', FHU('first'), 'LimitedAvailability'),
     ofr(83, 'Excursion Class, ages 12 and up (December 12)', FHU('excursion'), 'LimitedAvailability'), ofr(165, 'First Class table for two, Car 250', FHU('first'), 'LimitedAvailability'),
     ofr(459, 'First Class booth for four, Car 1204', FHU('first'), 'LimitedAvailability'), ofr(689, 'First Class booth for six, Car 250', FHU('first'), 'LimitedAvailability')], SITE + 'north-pole-express/'),
 tt('willow-express', 'Willow Express', 'The museum’s regular 1.5 hour, 13 mile diesel round trip from Parrish to Willow and back, with a stop at the replica Seaboard Air Line station. Weekends from January 9, 2027, at 11 am and 2 pm.', 'PT1H30M',
    [ofr(23, 'Adult, ages 12 and up', FHU('willow')), ofr(19, 'Child, ages 3 to 11', FHU('willow'))], SITE + 'train-rides/willow-express/'),
 tt('hobo-campfire-cookout', 'Hobo Campfire Cookout', 'A 2.5 hour evening train to a campfire with hot dogs, marshmallows, lemonade and a live band. Saturdays in January 2027 at 5:30 pm.', 'PT2H30M', None, SITE + 'train-rides/hobo-campfire-cookout/'),
 tt('day-out-with-thomas', 'Day Out with Thomas: The Rail Celebration Tour', 'A ride with Thomas the Tank Engine, Sir Topham Hatt and family activities at the museum, March 13 and 14 and 20 and 21, 2027. Tickets sold by TicketWeb.', None, None, SITE + 'day-out-with-thomas/')]
trips[3].pop('duration')
found = False
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        found = True
        n.pop('event', None)
        n['description'] = 'The Florida Railroad Museum, founded in 1982 as the Florida Gulf Coast Railroad Museum, is a volunteer-run 501(c)(3) heritage railroad that operates diesel trains over six miles of a former Seaboard Air Line branch between Parrish and Willow in Manatee County, Florida, with historic cars from the 1920s to the 1960s, the Willow Express, the North Pole Express and Day Out with Thomas.'
        n['telephone'] = '+1-941-776-0906'
        n['email'] = 'tickets@frrm.org'
        n['priceRange'] = 'Willow Express $19 to $23; North Pole Express from $36.50'
        n['isAccessibleForFree'] = False
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "name": "Ticket office, gift shop and model railroad", "dayOfWeek": ["https://schema.org/Wednesday", "https://schema.org/Thursday", "https://schema.org/Friday", "https://schema.org/Saturday", "https://schema.org/Sunday"], "opens": "10:00", "closes": "16:00"}]
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("Time zone", "Eastern"),
            ("North Pole Express 2026", "Select evenings to December 22 at 5:15 and 7:15 pm; about 3 hours 45 minutes; Coach $43 ages 12+, $36.50 ages 1 to 11; First Class from $79.50; under 1 free on a lap"),
            ("Willow Express", "Weekends at 11 am and 2 pm from January 9, 2027; 1.5 hours, 13 miles; $23 ages 12+, $19 ages 3 to 11"),
            ("Day Out with Thomas 2027", "March 13, 14, 20 and 21; tickets via TicketWeb"),
            ("Annual Pass", "$45 to $750; free Willow Express rides, half price on select events, early North Pole Express access"),
            ("Accessibility", "Wheelchair spaces in a designated open-air car by ramp; no movement between cars; onboard restrooms not accessible"),
            ("Parking", "Free"),
            ("Railroad", "About 6 miles of former Seaboard Air Line track, Parrish to Willow, abandoned 1986")]]
        n['image'] = [P['lights'][0], P['pole'][0], P['consist'][0]]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k"]}
    if 'BlogPosting' in ts or 'Article' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Florida Railroad Museum, North Pole Express Parrish, Parrish train ride, Parrish train ride prices, Florida Railroad Museum tickets, Willow Express, Day Out with Thomas Parrish, polar express Sarasota, dinner train Bradenton, train museum Parrish FL"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
assert found, [n.get('@id') for n in ld['@graph']]
ld['@graph'] = [n for n in ld['@graph'] if n.get('@type') != 'Event'] + trips
LDS = json.dumps(ld, ensure_ascii=False)
assert '"Event"' not in LDS
LD = '<script type="application/ld+json">' + LDS.replace('</', '<\\/') + '</script>'

# ---------- CSS / JS from A&M ----------
FONT = between(AM, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
CSS = between(AM, '<style id="amx-css">', '</style>')
REP = between(AM, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
JS = between(AM, '<script id="amx-js">', '</script>')
REP = '\n'.join(l for l in REP.split('\n') if not any(k in l for k in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'rtt-free', 'rtt-book')))
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
              'NAMES={' + ','.join(f'"{v}":"{H.unescape(l)}"' for v, l, c in opts) + '}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Florida Railroad Museum: North Pole Express evenings, the four classes and weekend trains from Parrish"'),
             ('"arkansas-missouri"', '"florida-railroad-museum"'), ('"amx-1"', '"amx-frrm-1"'), ('"ar-springdale"', '"fl-parrish"'),
             ('"Arkansas & Missouri Railroad"', '"Florida Railroad Museum"'), ('"Springdale"', '"Parrish"'), ('"Arkansas"', '"Florida"'),
             ('"Pick at least one trip."', '"Tick at least one train."'),
             ('"The trips, cars and fares for the A&M train: "', '"North Pole Express evenings and weekend trains in Parrish: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-frrm">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img,.rtt-post.rtt-post.amx-page .amx-ph img{width:100%;height:auto}
.rtt-post.rtt-post.amx-page .amx-depots h3{margin-top:0}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph+.amx-ph{margin-top:14px}
.rtt-post.rtt-post.amx-page ul.frx-board{display:block!important}
.rtt-post.rtt-post.amx-page ul.frx-board>li{display:grid!important;grid-template-columns:130px 1fr;gap:6px 14px;align-items:start;padding:12px 0!important;border-bottom:1px solid rgba(35,28,25,.12)}
.rtt-post.rtt-post.amx-page .frx-board>li>span{display:flex;flex-direction:column;gap:8px}
@media (max-width:560px){.rtt-post.rtt-post.amx-page ul.frx-board>li{grid-template-columns:1fr}}
.rtt-post.rtt-post.amx-page .frx-tbl td,.rtt-post.rtt-post.amx-page .frx-tbl th{font-size:15px!important}
.rtt-post.rtt-post.amx-page .frx-tbl td{font-weight:400!important;font-family:inherit}
.rtt-post.rtt-post.amx-page .frx-g{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.rtt-post.rtt-post.amx-page .frx-t{min-width:64px;font-size:14px}
.rtt-post.rtt-post.amx-page .frx-board .amx-chip,.rtt-post.rtt-post.amx-page .frx-leg .amx-chip{display:inline-flex;align-items:baseline;gap:5px;margin:0}
.rtt-post.rtt-post.amx-page a.amx-chip.frx-open,.rtt-post.rtt-post.amx-page span.amx-chip.frx-open{background:var(--pine,#1f3326);color:#fff!important;border-color:var(--pine,#1f3326);font-weight:700;text-decoration:none}
.rtt-post.rtt-post.amx-page a.amx-chip.frx-open:hover{background:#8c1005;border-color:#8c1005}
.rtt-post.rtt-post.amx-page .amx-chip.frx-open small{color:#fff!important;font-weight:400;font-size:12px;opacity:.85}
.rtt-post.rtt-post.amx-page .frx-s{display:inline-flex;align-items:center;padding:6px 11px;border-radius:999px;font-size:14px;line-height:1.2;border:1px dashed rgba(35,28,25,.3);color:rgba(35,28,25,.6)}
.rtt-post.rtt-post.amx-page .frx-leg{font-size:14px;line-height:2.1}
.rtt-post.rtt-post.amx-page .frx-line{max-width:640px}
.rtt-post.rtt-post.amx-page .amx-tbl{position:relative;overflow-x:auto}
.rtt-post.rtt-post.amx-page .frx-tbl table{width:100%;border-collapse:collapse;font-size:15px;margin:14px 0}
.rtt-post.rtt-post.amx-page .frx-tbl th,.rtt-post.rtt-post.amx-page .frx-tbl td{padding:8px 10px;border-bottom:1px solid rgba(35,28,25,.12);text-align:left}
.rtt-post.rtt-post.amx-page #before .amx-depots{grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + dm2 + ways + year + kids + before + support + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-florida"><span aria-hidden="true">&larr;</span> All train museums in Florida</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com/dp', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
for m in re.finditer(r'<a [^>]*href="(https://fareharbor\.com[^"]*)"[^>]*>', NEW):
    tag = m.group(0)
    assert 'asn=fhdn' in m.group(1) and 'target="_blank"' in tag and 'noopener sponsored' in tag and 'data-ke-skip' in tag and 'data-no-rbo' in tag, tag[:160]
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), len(FAQ), NEW.count('asn=fhdn'), (nT, nAny, nCoach, nFirst, nExc, nCab), gone)
