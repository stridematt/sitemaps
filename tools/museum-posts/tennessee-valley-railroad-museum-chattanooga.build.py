# Tennessee Valley Railroad Museum (Chattanooga TN): Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Not Museum Verified, no kids mode, no custom coloring book: flip book, Bring Rally along, Amazon card and the generic
# coloring pages box are dropped. Kept: crumb, meta, badges, highlights, glance, contact, passport row, don't miss,
# only here, nearby (labels fixed), more for train families, claim box, sources, cross-links, every fact from the old page.
import json, re, glob, html as H
SLUG = 'tennessee-valley-railroad-museum-chattanooga'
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
SITE = 'https://www.tvrail.com/'
TAG = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
FHB = 'https://fareharbor.com/embeds/book/tvrail/items/'
def fh(path, label, cls='amx-btn', key=''):
    sep = '&amp;' if '?' in path else '?'
    return (f'<a class="{cls}" href="{FHB}{path}{sep}full-items=yes&amp;flow=no&amp;{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
            + (f' data-amx-book="{key}"' if key else '') + f'>{label}{NT}</a>')
I = {'npl': 257268, 'hiw': 262994, 'sum': 677573, 'nite': 496062, 'tea': 405695, 'din': 257266, 'lun': 651074, 'lights': 331580,
     'nyed': 257267, 'nyel': 671739, 'mrl': 257118, 'exh': 258342}
UP = 'https://www.tvrail.com/wp-content/uploads/sites/4651/'
P_LIGHTS = UP + '2021/10/Tennessee-Valley-Railroad-Museum-Chattanooga-Holiday-Lights-2022-45-scaled.jpeg'
P_HIWSANTA = UP + '2021/02/santas-hiwassee-train-ride-santa-visiting-family-onboard-tvrm-2025.jpg'
P_STEAM = UP + '2021/02/missionary-ridge-local-train-photo-bridge-4.jpg'
P_GORGE = UP + '2021/03/Tennessee-Valley-Railroad-Museum-Hiwassee-Loop-Matthew-brooks-2022-2-scaled.jpeg'
P_LOOP = UP + '2021/02/hiwassee-loop-fall-brett-z-photo-scaled.jpg'
P_EXH = UP + '2021/10/Tennessee-Valley-Railroad-Museum-Exhibit-Building-03-scaled.jpeg'
P_4501 = UP + '2026/05/southern-4501-restored-green-tender-lettering.jpg'
P_CLOVER = UP + '2021/02/dinner-train-clover-colony-19.jpg'
def photo(src, w, h, alt, cap, credit='Tennessee Valley Railroad Museum'):
    return (f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')
XP = {'npl': '/christmas-train-rides/tennessee/north-pole-limited-chattanooga', 'hiw': '/christmas-train-rides/tennessee/santas-hiwassee-holiday-delano',
      'din': '/christmas-train-rides/tennessee/christmas-dinner-train-chattanooga', 'lights': '/christmas-train-rides/tennessee/holiday-lights-train-chattanooga'}
XMAS_URL = SITE + 'christmas-train-ride-in-tennessee-and-georgia/'

# ---------- FareHarbor calendars read December 8, 2026 ----------
SL = {}
for f in glob.glob(W + 'fh/cal-*.json'):
    pk = int(f.split('cal-')[1].split('-')[0])
    for wk in json.load(open(f))['calendar']['weeks']:
        for d in wk['days']:
            if d['month'] != 'current': continue
            for a in d['availabilities']:
                SL.setdefault(pk, []).append((a['start_at'][:10], a['start_at'][11:16], a['pk'], bool(a['is_sold_out']), bool(a['is_bookable'])))
for k in SL: SL[k].sort()
import datetime
def dlabel(d):
    t = datetime.date.fromisoformat(d); return t.strftime('%a, %b ') + str(t.day)
def tlabel(t):
    h, m = int(t[:2]), t[3:]
    s = f'{h % 12 or 12}' + ('' if m == '00' else ':' + m); return s + (' am' if h < 12 else ' pm')
def board(key, cls, after='2026-12-08', note_full=True):
    rows = {}
    for d, t, apk, sold, ok in SL[I[key]]:
        if d <= after: continue
        rows.setdefault(d, []).append((t, apk, sold, ok))
    out = []
    for d in sorted(rows):
        chips = []
        for t, apk, sold, ok in rows[d]:
            if ok and apk > 0:
                chips.append(fh(f'{I[key]}/availability/{apk}/book/', tlabel(t), 'amx-chip tvx-open', f'{key}-{d[5:]}-{t[:2]}'))
            elif ok:
                chips.append(fh(f'{I[key]}/calendar/{d[:4]}/{d[5:7]}/', tlabel(t), 'amx-chip tvx-open', f'{key}-{d[5:]}-{t[:2]}'))
            elif sold:
                chips.append(f'<span class="tvx-s tvx-full"><s>{tlabel(t)}</s><span class="rtt-sr"> sold out</span></span>')
            else:
                chips.append(f'<span class="tvx-s tvx-chk">{tlabel(t)}<span class="rtt-sr"> limited, check the calendar</span></span>')
        out.append(f'<li><b>{dlabel(d)}</b><span>{"".join(chips)}</span></li>')
    return f'<ul class="amx-cal tvx-board {cls}" role="list">' + ''.join(out) + '</ul>'
def count(key, after='2026-12-08'):
    v = [x for x in SL[I[key]] if x[0] > after]
    return len(v), sum(1 for x in v if x[4]), sum(1 for x in v if x[3])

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

badges = re.sub(r'<span class="rtt-mu-tag rtt-mp-status">[^<]*</span>', '<span class="rtt-mu-tag rtt-mp-status">Christmas trains from Chattanooga, Delano and Summerville through December 23; Holiday Lights Train December 26 to January 10</span>', badges)
assert 'Holiday Lights' in badges
def gset(label, text):
    global glance
    new, n = re.subn(r'(<dt>' + label + r'</dt><dd>)[\s\S]*?(</dd>)', lambda m: m.group(1) + text + m.group(2), glance)
    assert n == 1, label; glance = new
gset('Hours', 'Set by the train schedule, which changes by day and season; office Monday to Friday, 9 am to 4:30 pm. Exhibit Admission is sold for every day the calendar lists, from 9:30 am. All times are Eastern')
gset('Admission', 'Exhibit only: adults 13 and up $10, ages 2 to 12 $6, under 2 free. Included with any train ticket')
gset('Train rides', 'Missionary Ridge Local $26 adults, $17 ages 2 to 12, Family 4 Pack $76; North Pole Limited from $38; Santa&rsquo;s Hiwassee Holiday from $30; Summerville Santa Special $24; Holiday Lights Train $26 and $17')
gset('Seasonal events', 'North Pole Limited, Santa&rsquo;s Hiwassee Holiday, Summerville Santa Special, Nightcap with St. Nick (21+), Christmas Tea, Christmas lunch and dinner trains, Holiday Lights Train, New Year&rsquo;s Eve lunch and dinner trains, Dinner in the Depot, Valentine&rsquo;s Dinner Train, SeaLight Festival Train, Day Out With Thomas (April 2027), Rails, Wizards &amp; Spells and Haints and Haunts in the fall')
gset('Plan for', '1 to 2 hours for exhibits; 65 minutes for the Missionary Ridge Local; about 75 minutes for the North Pole Limited, plus 30 minutes to check in; full days for Georgia and Copperhill trips')
gset('Accessibility', 'About a 3-minute walk, with small hills, from parking to the depot; leave a booking note and staff can arrange transport from the lot. Historic cars have steps and narrow aisles and cannot take wheelchairs on board; anyone who can board and sit in a standard seat is welcome. Email info@tvrail.com before booking')
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
for a, b in [('Chattanooga, TN &middot; about 6 mi', 'Chattanooga, TN &middot; about 4 mi'), ('Etowah, TN &middot; about 42 mi', 'Etowah, TN &middot; about 45 mi'),
             ('Cowan, TN &middot; about 46 mi', 'Cowan, TN &middot; about 44 mi'), ('Blue Ridge, GA &middot; about 53 mi', 'Blue Ridge, GA &middot; about 54 mi')]:
    near = one(near, a, b)
intro_old = near[near.index('<p>'):near.index('</p>') + 4]
near = one(near, intro_old, '<p>Grand Junction is on the east side of town, so the downtown rail sights are a short drive west: the <a href="/museums/chattanooga-choo-choo-historic-terminal-station-tennessee">Chattanooga Choo Choo Historic Terminal Station</a> is about 4 miles away, and the <a href="/museums/lookout-mountain-incline-railway-chattanooga-tennessee">Lookout Mountain Incline Railway</a> about 6. If you are driving to Delano for a Hiwassee train, the <a href="/museums/landn-depot-and-museum-etowah-tennessee">Historic L&amp;N Depot</a> in Etowah is on the way, the town where the Old Line began. Heading to Summerville, Georgia, for the Santa Special, the <a href="/museums/historic-summerville-depot-georgia">Historic Summerville Depot</a> is where you board. The <a href="/museums/cowan-railroad-museum-tennessee">Cowan Railroad Museum</a> is about 44 miles west. Distances are straight-line miles from Grand Junction; see <a href="/museums/train-museums-tennessee">every train museum in Tennessee</a>.</p>')
for s in ['chattanooga-choo-choo-historic-terminal-station-tennessee', 'lookout-mountain-incline-railway-chattanooga-tennessee', 'landn-depot-and-museum-etowah-tennessee', 'historic-summerville-depot-georgia', 'cowan-railroad-museum-tennessee', 'train-museums-tennessee']:
    assert ('href="/museums/' + s + '"') in O, s

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 16 min read', pre)
assert 'December 8, 2026' in pre
lede = ('<p class="rtt-post__lede">The Tennessee Valley Railroad Museum is an operating railroad museum in Chattanooga, founded in 1961, that runs vintage trains through the 1858 Missionary Ridge Tunnel from Grand Junction Station and up the Hiwassee River Gorge from Delano. '
        'In December its Santa trains leave from three towns: the North Pole Limited in Chattanooga, Santa&rsquo;s Hiwassee Holiday in Delano and the Summerville Santa Special in Georgia.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
def trip(n, unit, title, when, body, btns, xm=False, fare=''):
    return (f'<li class="amx-trip{" amx-trip--xmas" if xm else ""}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p>' + (f'<p class="amx-trip__fare">{fare}</p>' if fare else '') + f'<div class="amx-trip__act">{btns}</div></div></li>')
nT, nO, nS = count('npl')
hT, hO, hS = count('hiw')
sT, sO, sS = count('sum')
LEG = '<p class="tvx-leg"><span class="amx-chip tvx-open">time</span> booking open, opens that train &middot; <span class="tvx-s tvx-chk">time</span> a seat or two showed but online booking was closed &middot; <span class="tvx-s tvx-full"><s>time</s></span> sold out, waitlist on the museum&rsquo;s calendar</p>'
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="tvx-xmas-h"><h2 id="tvx-xmas-h">Santa boards in three towns</h2>
<p>Most railroads run one Santa train from one depot. This museum runs three, and the first thing to settle is which station you are driving to, because they are an hour or more apart and the museum warns they are not interchangeable. The North Pole Limited is the Chattanooga original, a family tradition since 1999. Santa&rsquo;s Hiwassee Holiday leaves the museum&rsquo;s mountain division in Delano, in Polk County. The Summerville Santa Special starts at the old depot in Summerville, Georgia. All three are heated vintage coaches with Santa coming through the cars, and every time on the museum&rsquo;s site is Eastern.</p>
<ol class="amx-list" role="list">
{trip(nO, 'still booking', 'North Pole Limited, Chattanooga', 'Select dates to December 23, 2026; departures from 12:30 to 8:30 pm; about 75 minutes; Grand Junction, 4119 Cromwell Road',
  'Hosts pour hot chocolate and hand out a cookie, there is a holiday story and carols, and the train rolls out past light displays toward the North Pole. There Santa climbs aboard and visits each family at their seats for greetings and photos; nobody gets off. Traditional tickets include one ornament per family and a jingle bell for each child. The museum&rsquo;s own page now says most dates are sold out, and on December 8 only a handful of departures would still take a booking.',
  fh(f'{I["npl"]}/calendar/2026/12/', 'Check every North Pole seat', 'amx-btn amx-btn--go', 'npl') + f'<a class="amx-btn" href="{XP["npl"]}">Our North Pole Limited guide</a>', True,
  'Traditional $38 a person by day, $45 in the evening, ages 1 and up. Elves &amp; Bells private dining-car table (day only) $100 for 1 or 2, $145 for 3, $175 for 4. Santa&rsquo;s Private Car quad by day $190, $205 or $240, evening $230, $240 or $280, with extra time with Santa, a souvenir cup and the North Pole Limited storybook. Under 1 rides free on a lap.')}
{trip(hO, 'trains open', 'Santa&rsquo;s Hiwassee Holiday, Delano', 'December 12, 13 and 19 to 22, 2026; 11 am, 1, 3 and 5 pm (no 11 am on Sundays); under an hour; 9406 Highway 411, Delano',
  'The Santa train with scenery: an out-and-back run along the Hiwassee River in the Cherokee National Forest. Children write a letter to Santa on the way, get a chocolate chip cookie and chocolate milk, and hand the letter over when he comes through. Every rider keeps a boarding pass and a holiday bell. Holly Class puts you in the domes, the lounge or the observation car and adds an ornament per family. Every remaining departure was open on December 8, so this is the one to try if the North Pole Limited is full.',
  fh(f'{I["hiw"]}/calendar/2026/12/', 'Book the Hiwassee Holiday', 'amx-btn amx-btn--go', 'hiw') + f'<a class="amx-btn" href="{XP["hiw"]}">Our Hiwassee Holiday guide</a>', True,
  'Mistletoe Class coach $30 a seat; Holly Class premium seats $45; a Family 4-Pack is $120. Tickets from age 1; under 1 free on a lap. Holly Class cars have steps that can be hard with limited mobility.')}
{trip(sT, 'trains this weekend', 'Summerville Santa Special, Georgia', 'Saturday, December 12 (10 am, noon, 2, 4 and 6 pm) and Sunday, December 13 (noon, 2, 4 and 6 pm), 2026; about 75 minutes; 119 East Washington Street, Summerville, GA',
  'The train carries families from the Summerville Depot to &ldquo;Santa&rsquo;s Workshop&rdquo; in Trion to pick up Saint Nick, who then walks the cars greeting every family. Elves lead carols, someone reads &rsquo;Twas the Night Before Christmas aloud, and there is chocolate milk, a cookie and a bell for each child. This is the last weekend; restrooms are on board and in the depot, and strollers and car seats stay in the car.',
  fh(f'{I["sum"]}/calendar/2026/12/', 'Check Summerville seats', 'amx-btn amx-btn--go', 'sum'), True,
  '$24 a person, age 2 and up; under 2 free. All sales are final. Parking is free beside the depot.')}
</ol>
<div class="amx-depots"><div>{photo(P_HIWSANTA, 1452, 1936, "Santa in a red suit and white gloves leaning over a seat in a green vintage coach to greet a toddler sitting beside her father, with a woman in a red Christmas dress behind him", "Santa working the coach on Santa&rsquo;s Hiwassee Holiday.")}</div>
<div><h3>Which Santa train, then?</h3><p><b>Closest to Chattanooga:</b> the North Pole Limited, if you can find a seat; the lights near the depot and the North Pole make the evening trains the prettiest. <b>Best chance of a seat:</b> the Hiwassee Holiday, about an hour to 90 minutes northeast of Chattanooga by car. <b>Coming from north Georgia or Rome:</b> Summerville, this weekend only. <b>A table to yourselves:</b> Elves &amp; Bells or Santa&rsquo;s Private Car on the North Pole Limited.</p>
<h3>Before you book</h3><p>Seats are assigned, and the museum seats everyone on one reservation together; if friends are paying separately, use the same Primary Name on each booking so the crew can seat you side by side. Arrive 30 minutes early in Chattanooga and Summerville, 20 to 30 in Delano, where you may wait outdoors for a few minutes, so dress the kids warmly. Trains are not held for late arrivals.</p></div></div>
<h3 class="amx-h3" id="npl-board">The North Pole Limited, departure by departure</h3>
<p>Here is what the museum&rsquo;s booking calendar showed for every remaining North Pole Limited train on the morning of December 8, 2026: {nO} of {nT} would take a booking and {nS} were marked sold out. Seats come back as plans change, and full trains keep a waitlist, so a struck-through time is worth a second look a few days out.</p>
{LEG}
{board('npl', 'tvx-npl')}
<h3 class="amx-h3">Santa&rsquo;s Hiwassee Holiday and the Summerville Santa Special</h3>
<p>Every remaining Hiwassee train was open on December 8. Summerville was nearly full for its last weekend.</p>
<div class="amx-depots"><div><p class="tvx-k">Delano</p>{board('hiw', 'tvx-hiw')}</div><div><p class="tvx-k">Summerville, Georgia</p>{board('sum', 'tvx-sum')}</div></div>
<p class="amx-note">Departure status from the museum&rsquo;s FareHarbor booking calendar; prices, inclusions and rules from each ride&rsquo;s page on tvrail.com; both read December 8, 2026. Booking buttons go to the museum&rsquo;s own FareHarbor checkout, and Rally earns a small commission at no cost to you.</p></section>
'''

grown = [
 (2, 'hours 30', 'Christmas Dinner Train', 'Select evenings to January 3, 2027, at 6:45 pm; ages 10 and up',
  'Four courses in the dining car or Pullman Clover Colony while the train rolls slowly through urban East Chattanooga: tomato bisque, a choice of roast beef with Madeira sauce, stuffed chicken, crusted salmon or vegetarian lasagna, then chocolate cake, apple pie or cheesecake. Your party never shares a table. Only Friday, December 11 was open on December 8.',
  fh(f'{I["din"]}/calendar/2026/12/', 'Dinner train dates', 'amx-btn', 'din') + f'<a class="amx-btn" href="{XP["din"]}">Our dinner train guide</a>',
  'Dining Car table $280 for 1 or 2, $375 for 3, $450 for 4; Pullman section for two $360; B&amp;O private car No. 98 for up to 8, $2,600.'),
 (2, 'hours 30', 'Christmas Lunch Train', 'Saturdays, departing 11:30 am, back about 2:00 pm; all ages',
  'The daytime version: three courses at a reserved table aboard a decorated train. December 12 and 19 were no longer booking online on December 8; January 3, 2027 still had tables.',
  fh(f'{I["lun"]}/calendar/2027/01/', 'Lunch train dates', 'amx-btn', 'lun'),
  'Dining Car table $200 for 1 or 2, $300 for 3, $400 for 4; Pullman table $240; B&amp;O No. 98 $2,400.'),
 (75, 'minutes', 'Christmas Tea', 'Select days to January 3, 2027, at 11 am; all ages',
  'Holiday tea upstairs in the decorated viewing room at Grand Junction Depot: seasonal teas, savory bites, sweets and fresh scones, with the exhibit building open to you afterward. The train package adds a Missionary Ridge Local ride after tea, about 2.5 to 3 hours in all.',
  fh(f'{I["tea"]}/calendar/2026/12/', 'Tea dates', 'amx-btn', 'tea'),
  'Tea only $45 a person; tea plus train $60.'),
 (21, 'and over', 'Nightcap with St. Nick', 'Select evenings to December 23, 2026, at 6:30 and 8:30 pm; about an hour',
  'A decorated Car 202, two holiday drinks (Baileys coffee, an eggnog brandy Alexander or peppermint schnapps cocoa, each also made without alcohol), a sweet and savory treat box, a bell and St. Nick for photos. Every guest needs photo ID.',
  fh(f'{I["nite"]}/calendar/2026/12/', 'Nightcap dates', 'amx-btn', 'nite'),
  'Per table: $140 for 1 or 2, $210 for 3, $280 for 4.')]
grownup = ('<h3 class="amx-h3" id="grownup">A grown-up December at Grand Junction</h3><p>Once the kids&rsquo; Santa trains are sorted, the same depot runs a second December for adults and older children. Each of these leaves Grand Junction.</p>'
 '<ol class="amx-list" role="list">' + ''.join(trip(*g[:6], fare=g[6]) for g in grown) + '</ol>')
after = f'''<h3 class="amx-h3" id="after-christmas">When Santa has gone home</h3>
<ol class="amx-list" role="list">
{trip(60, 'minutes', 'Holiday Lights Train', 'Nightly December 26, 2026 to January 3, 2027, plus January 8 to 10; 5:00 and 6:30 pm, with 8:00 pm on most nights',
  'A quiet evening ride for the week after Christmas: six miles round trip in heated coaches, with lights at the depots and along parts of the line, through the tunnel, over four old bridges and a stop to watch the engine turn on the turntable. There is no Santa, no shop tour and no food on board; buy a pretzel at the Depot Deli first. On December 8 most nights were wide open, while the 8 pm train on December 26 and the 5 pm train on December 27 were full.',
  fh(f'{I["lights"]}/calendar/2026/12/', 'Holiday Lights dates', 'amx-btn amx-btn--go', 'lights') + f'<a class="amx-btn" href="{XP["lights"]}">Our Holiday Lights guide</a>', True,
  'Adults 13 and up $26; ages 2 to 12 $17; under 2 free on a lap.')}
{trip(31, 'December', 'New Year&rsquo;s Eve lunch and dinner trains', 'Thursday, December 31, 2026: lunch 11:30 am to 1:45 pm; dinner 6 to 8 pm (ages 10 and up)',
  'Three courses each, reserved tables in the dining car or Pullman, with wine, champagne and cocktails for sale at lunch. Both still had a table on December 8.',
  fh(f'{I["nyel"]}/calendar/2026/12/', 'New Year&rsquo;s Eve lunch', 'amx-btn', 'nyel') + fh(f'{I["nyed"]}/calendar/2026/12/', 'New Year&rsquo;s Eve dinner', 'amx-btn', 'nyed'),
  fare='Lunch: dining table $240, Pullman $290, B&amp;O No. 98 $2,400. Dinner: $280 for 1 or 2, $375 for 3, $450 for 4, Pullman $360, B&amp;O No. 98 $2,600.')}
</ol>
<div class="amx-depots"><div>{photo(P_LIGHTS, 2560, 1920, "A diesel locomotive wrapped in colored Christmas lights waits beside a long platform canopy strung with white lights at night, with snow falling and a lit polar bear figure on the platform", "Grand Junction at night in the holiday season.")}</div>
<div><h3>Missionary Ridge Local in Christmas week</h3><p>The regular 65-minute ride, with the shop tour, returns after Christmas: December 26 and 27 at 12:30, 2 and 3:30, and December 28 to 31 five times a day from 9:30 am, then into the January weekends. It is the easiest add-on if you are in town for the Lights Train.</p><div class="amx-trip__act">{fh(f"{I['mrl']}/calendar/2026/12/", "Missionary Ridge dates", "amx-btn", "mrl-xmas")}</div></div></div>
<p class="amx-note">Christmas dining, tea and Nightcap prices from their tvrail.com pages and the museum&rsquo;s Christmas rides page; availability from FareHarbor, both read December 8, 2026. The museum&rsquo;s site lists the Christmas Dinner Train as ages 10 and up.</p>
'''

# ---------- 2. History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="tvx-story-h"><h2 id="tvx-story-h">A tunnel, a Mikado and two men from Chattanooga</h2>
<p>Chattanooga was a railroad town before it was much of anything else. The Western &amp; Atlantic arrived in 1850 and the East Tennessee, Virginia &amp; Georgia eight years later, and both armies in the Civil War fought over the place because of its rails. A century on, passenger trains were vanishing and old engines were going for scrap, and a group of local rail preservationists, first organized as a chapter of the National Railway Historical Society, decided to keep some.</p>
<p>On August 11, 1961, two of them, DuPont electronic engineer Paul H. Merriman and General Railway Signal Company field man Robert M. Soule, Jr., founded the Tennessee Valley Railroad Museum. Its first equipment sat in a Western Union pole yard beside Southern Railway&rsquo;s East Chattanooga yard. In 1964 Merriman bought Southern Railway 4501, a 1911 Baldwin Mikado, from the Kentucky &amp; Tennessee Railway in Stearns, Kentucky, paying $5,000 of his own money. Restored over two years at Lucey Boiler Company with many volunteer hours from members, the 4501 went out pulling excursions across the Southern system, and those trips helped pay for the young museum.</p>
<ul class="amx-cal" role="list">
<li><b>1858</b><span>The Missionary Ridge Tunnel, also called the Whiteside Tunnel, is finished on the East Tennessee, Virginia &amp; Georgia. It is 986 feet long and is now on the National Register.</span></li>
<li><b>1961</b><span>August 11: Merriman and Soule found the museum.</span></li>
<li><b>1964</b><span>Merriman buys Southern 4501 for $5,000.</span></li>
<li><b>1969</b><span>Southern Railway donates East Chattanooga land with the tunnel and about a mile and a half of abandoned line, part of the old ETV&amp;G roadbed.</span></li>
<li><b>1972</b><span>May 7: after volunteers build a yard and relay track through the tunnel, the site opens to the public.</span></li>
<li><b>1977</b><span>A bridge over Tunnel Boulevard and a rebuilt 1920s-style depot are finished.</span></li>
<li><b>1980</b><span>August 6: the museum is listed on the National Register of Historic Places.</span></li>
<li><b>1982</b><span>The Soule Shops, named for the co-founder, open.</span></li>
<li><b>2011</b><span>Southern 630 steams again in March; the museum marks fifty years over Labor Day weekend.</span></li>
<li><b>2014</b><span>September: volunteers and shop crews finish the 4501&rsquo;s second restoration.</span></li>
<li><b>2021</b><span>Around October, the new Exhibit Hall opens beside Grand Junction Station.</span></li>
<li><b>2026</b><span>The museum says the 4501 will come back from inspection in Southern&rsquo;s classic green passenger paint for a limited celebratory run.</span></li></ul>
<p>The tunnel is the reason the museum runs where it does. Its odd dimensions are why the Missionary Ridge trains stay on this preserved three-mile stretch, and every Chattanooga ride still passes through it in the dark. The museum also earns its keep as a real railroad: its Tyner Terminal Railway subsidiary switches freight cars at Enterprise South Industrial Park, and it operates the East Chattanooga Belt Railway.</p>
{photo(P_STEAM, 1280, 800, "A black steam locomotive trailing a dark plume of smoke crosses a wooden bridge between green trees, pulling maroon passenger coaches", "Steam on a Missionary Ridge bridge.")}
<p class="amx-note">History from the museum&rsquo;s About Us, equipment, restorations and Hiwassee Loop pages on tvrail.com, read December 8, 2026, and the facts on our earlier version of this page.</p></section>
<section class="rtt-mp-sec amx" id="old-line" aria-labelledby="tvx-loop-h"><h2 id="tvx-loop-h">The Old Line and the loop around Bald Mountain</h2>
<p>The museum&rsquo;s second railroad starts about an hour or more northeast of Chattanooga, in Delano. It is a piece of the Louisville &amp; Nashville&rsquo;s Atlanta Division, which ran from Etowah, Tennessee, to Marietta, Georgia, carrying passengers, timber, freight and ore out of the southern Appalachians. When it opened in 1890 the climb over Bald Mountain needed a string of switchbacks. In 1898 the engineers replaced them with a loop, so the track spirals up and crosses over itself near Farner; with a double S curve near Jasper, Georgia, it earned the name Hook and Eye Line.</p>
<p>The L&amp;N later built a newer route to the west, and this one became the &ldquo;Old Line,&rdquo; kept alive by the copper mines at Copperhill until mining ended in 2001 and CSX abandoned it. The Tennessee Overhill Heritage Association bought the tracks in 2002, and the museum became the operator of passenger trains on them. Today it runs the Hiwassee River Scenic Railroad from Delano: short trips up the gorge, the Hiwassee Loop and full days to Copperhill and McCaysville at the state line. The Great Northern dome 9410 rides on all of them.</p>
<div class="amx-depots"><div>{photo(P_GORGE, 2560, 1707, "A red and blue diesel locomotive numbered 5109 leads a train past a weathered two-story house and autumn trees at a road crossing in the mountains", "A Hiwassee train in fall color.", "Matthew Brooks for the Tennessee Valley Railroad Museum")}</div>
<div>{photo(P_LOOP, 2560, 1920, "View from a train window of passenger cars curving over a tall wooden trestle through orange and yellow autumn forest", "Rounding the loop in October.", "Brett Z. for the Tennessee Valley Railroad Museum")}</div></div>
<p class="amx-note">The earlier version of this page dated the museum&rsquo;s Hiwassee division to 2004; the museum&rsquo;s own history now gives the 2002 track purchase by the Tennessee Overhill Heritage Association, with the museum as operator, and we follow it.</p></section>
<section class="rtt-mp-sec amx" id="museum" aria-labelledby="tvx-yard-h"><h2 id="tvx-yard-h">Exhibit Hall, Soule Shops and the cars you can ride in</h2>
<p>Most Chattanooga trips begin at Grand Junction Station on Cromwell Road, where the depot holds the ticket counter, gift shop, Depot Deli and waiting area. Across the parking lot, the modern Exhibit Building on Turntable Drive tells the story in rooms: <i>TVRM: The First Sixty Years</i> on the museum itself, <i>Railroads of the Tennessee Valley</i> on the NC&amp;StL, the L&amp;N and the other lines that built the region, <i>The Golden Age of Passenger Travel</i> on Pullman service, <i>Tell It to the Marines</i> on the Marines who guarded mail trains in the 1920s, and <i>Over Here &amp; Over There</i> on the Military Railway Service. There is an interactive model railroad, historic engines and cars indoors and out, and one listing gives the grounds as about 16 acres. The exhibits are climate-controlled and strollers are welcome.</p>
{photo(P_EXH, 2560, 1920, "Inside the exhibit hall: a red and white crossing gate arm with colored signal lenses in front of a big locomotive driving wheel and wall panels of railroad history", "Signals and a driving wheel in the Exhibit Hall.")}
<p>The Soule Shops in East Chattanooga, where Missionary Ridge riders get their tour, are one of the best-equipped steam shops in the country. The museum says it is the only place in North America with all three machines needed to maintain steam driving wheels under one roof: a 90-inch Niles wheel lathe, a quartering machine and a journal lathe.</p>
<dl class="amx-roster">
<div><dt><b>Southern Railway 4501</b><span>Baldwin 2-8-2, October 1911</span></dt><dd>The first of 485 Southern Mikados, builder&rsquo;s number 37085, a freight engine in East Tennessee, central Kentucky and southern Indiana before Merriman saved it. It played N&amp;W 4501 in the film October Sky.</dd></div>
<div><dt><b>Southern Railway 630</b><span>ALCO 2-8-0, 1904</span></dt><dd>A Ks-1 class Consolidation modernized with superheaters and piston valves in 1917. Back in steam since March 2011, it appears in the film 42 under another number.</dd></div>
<div><dt><b>Central of Georgia 349</b><span>Baldwin 4-4-0, 1891</span></dt><dd>The oldest piece in the collection, delivered to the Savannah &amp; Western as No. 557 and renumbered three more times before it became 349.</dd></div>
<div><dt><b>U.S. Army 610 and K&amp;T 10</b><span>1952 and 1920</span></dt><dd>No. 610 is the last steam engine built for domestic use by a commercial builder in the United States; Kentucky &amp; Tennessee No. 10 hauled coal and lumber for the Stearns Coal &amp; Lumber Company.</dd></div>
<div><dt><b>Pullman Clover Colony (97)</b><span>Sleeping car, 1920</span></dt><dd>An 8-5 sleeper in 1940s decor that appeared in the 1959 film Some Like It Hot before the museum owned it. It now seats couples on the dining trains.</dd></div>
<div><dt><b>B&amp;O office car 98</b><span>Pullman, 1917</span></dt><dd>Built for the president of the Baltimore and Ohio, with mahogany and oak paneling, leaded glass, three staterooms and an open rear platform. Restored to its 1955 look, it is the private room on the dinner trains.</dd></div>
<div><dt><b>The domes</b><span>9410, Algonquin Park, 1877</span></dt><dd>Great Northern 9410, a 1955 Budd Empire Builder dome bought in 2018; Canadian Pacific dome-observation Algonquin Park from The Canadian, leased; and C&amp;O 1877, built in 1947 for a Chessie streamliner that never ran.</dd></div></dl>
{photo(P_CLOVER, 1000, 750, "A table for two set with white linen, wine glasses and a red rose by a wide window in a green-walled Pullman car hung with Christmas garland", "A Clover Colony table dressed for the Christmas dinner train.")}
<p class="amx-note">Equipment and exhibit details from the museum&rsquo;s equipment, restorations and Exhibit Admission pages, read December 8, 2026.</p></section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at the Tennessee Valley Railroad Museum">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="tvx-ways-h"><h2 id="tvx-ways-h">From a 65-minute local to a day in Copperhill</h2>'
 '<p>Outside December the choice comes down to time. An hour on Missionary Ridge fits around a Chattanooga weekend; a half day in the Hiwassee Gorge needs the drive to Delano; and the long trips into Georgia or to Copperhill take the whole day. Equipment can change, so the engine on your train may not be the one in the photos, and Missionary Ridge trains are normally diesel unless a departure is billed as steam.</p><ol class="amx-list" role="list">'
 + trip(65, 'minutes', 'Missionary Ridge Local', 'Runs through the year from Grand Junction; first trains after Christmas December 26, then most weekends in January',
        'About 30 minutes of it is riding: 15 minutes out over a three-mile line from the 1850s, through the tunnel and over four bridges including Chickamauga Creek, then about 25 minutes at East Chattanooga to watch the engine spin on the turntable and walk the restoration shop with a guide, then 15 back. Riders who would rather skip the shop can stay aboard.',
        fh(f'{I["mrl"]}/calendar/2027/01/', 'Missionary Ridge dates', 'amx-btn amx-btn--go', 'mrl'),
        fare='Adults 13 and up $26, ages 2 to 12 $17, under 2 free on a lap, Family 4 Pack (2 adults, 2 children) $76. Add-ons: Jr. Railroader Set $21.95, pretzel and two drinks $10, popcorn and a drink $7.')
 + trip(75, 'minutes', 'Hiwassee Powerhouse', 'From Delano, October 21 to December 9, 2026',
        'The short way into the gorge: up the Hiwassee River in the Cherokee National Forest to the old Apalachia Powerhouse and back. Its 2026 season ends December 9; watch for it again next fall.',
        ext(SITE + 'train-rides/delano-train-rides/', 'Delano trips', 'amx-btn'),
        fare='1877 parlor seats $45 (14 and up); observation cars $50; 9410 dome $60.')
 + trip(4, 'hours', 'Hiwassee Loop', 'From Delano, seasonal; departs 1:30 pm, back about 5:30 pm',
        'A 50-mile round trip up the lower gorge and around the famous loop near Farner, best in late summer and fall color. When we checked in October 2026, fares started at $62.',
        '<button type="button" class="amx-btn" data-amx-alert="hiwassee">Email me when dates post</button>')
 + trip(8, 'hours', 'Copperhill Special', 'From Delano, seasonal; departs 9 am, back about 5:30 pm',
        'Ninety-four miles round trip over the loop and through Turtletown and Ducktown to Copperhill and McCaysville, with a 90-minute layover for lunch at the Tennessee and Georgia line. Fares started at $80 in October 2026.',
        '<button type="button" class="amx-btn" data-amx-alert="hiwassee">Email me when dates post</button>')
 + trip(6, 'hours', 'Chickamauga Turn and Summerville Steam Special', 'From Grand Junction, seasonal Saturdays and Sundays',
        'The Chickamauga Turn runs over the former Central of Georgia to the Civil War town of Chickamauga with a 90-minute layover near Crawfish Springs and the Gordon-Lee Mansion. The Summerville Steam Special is a nine-hour steam day, 9 am to about 6 pm, past Rossville and the Chickamauga battlefield park to Summerville. October 2026 fares started at $60 and $90.',
        '<button type="button" class="amx-btn" data-amx-alert="georgia">Email me when dates post</button>')
 + '</ol>'
 + '<p>Then there are the events with their own pages: <b>Day Out With Thomas</b>, April 17 to 25, 2027, $28.85; the <b>SeaLight Festival Train</b> from Grand Junction to the lanterns at Sculpture Fields, Saturdays February 20 and 27 and Fridays and Saturdays March 5 to 27, 2027, from $45 with festival admission; <b>Dinner in the Depot</b>, January 9, 2027, a multi-course dinner in Grand Junction Depot with an hour-long rail outing, $120; the five-course <b>Valentine&rsquo;s Dinner Train</b>, February 5 to 14, 2027, from $310 a table; the regular <b>Chattanooga Dinner Train</b> from spring to fall, from $110 in 2026; and in fall, <b>Rails, Wizards &amp; Spells</b> with its Enchanted Forest and Wizards Way Village, and <b>Haints and Haunts</b> with a haunted train, hayride and bonfire.</p>'
 + '<div class="amx-trip__act">' + fh('calendar/', 'Every date on the museum calendar', 'amx-btn amx-btn--go', 'all') + ext(SITE + 'train-rides/chattanooga-train-rides/', 'Chattanooga rides', 'amx-btn') + ext(SITE + 'train-rides/delano-train-rides/', 'Delano rides', 'amx-btn') + '</div>'
 + '<p class="amx-note">Trip lengths, times and 2027 dates from tvrail.com ride pages and FareHarbor descriptions, read December 8, 2026. Seasonal fares marked October 2026 are as we read them then; the museum sets new fares each season.</p></section>\n')

rows = [('North Pole Limited', '$38 / $45', 'from age 1', '$100 to $280', 'Day / evening; private tables per party'),
        ('Hiwassee Holiday', '$30', 'from age 1', '$45', 'Holly Class premium; 4-pack $120'),
        ('Summerville Santa', '$24', '$24 from age 2', 'none', 'Under 2 free'),
        ('Holiday Lights', '$26', '$17', 'none', 'Ages 2 to 12 child fare'),
        ('Missionary Ridge Local', '$26', '$17', 'none', 'Family 4 Pack $76'),
        ('Exhibit only', '$10', '$6', 'none', 'Free with any train ticket')]
fares = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="tvx-cars-h"><h2 id="tvx-cars-h">Fares by car and by trip</h2>'
 '<p>Family trips are priced per seat, from age 1 on the Santa trains and from age 2 on the everyday rides; dining trains and the Nightcap are priced per table. On the North Pole Limited, Elves &amp; Bells gets you a dining-car table to yourselves by day, and Santa&rsquo;s Private Car a facing quad of four seats with longer time with Santa. In Delano the upgrade is about the view: Holly Class seats are up in the 9410 or Algonquin Park domes, the lounge or the observation car.</p>'
 + '<div class="amx-tbl"><table><caption class="rtt-sr">Tennessee Valley Railroad Museum fares as posted on tvrail.com, read December 8, 2026</caption><thead><tr><th scope="col">Trip</th><th scope="col">Adult</th><th scope="col">Child</th><th scope="col">Premium</th><th scope="col">Notes</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td><td>{d}</td><td>{e}</td></tr>' for a, b, c, d, e in rows) + '</tbody></table></div>'
 + '<p>Groups that book the Missionary Ridge Local ahead could get a group rate, listed in October 2026 at $19 per adult and $11 per child, and schools book field trips. The museum does not post a general senior discount. Annual passes and memberships both include unlimited Missionary Ridge rides, and TVRM gift cards work on any Chattanooga train. Change and cancellation terms vary by trip and show at checkout, some with optional Trip Protection; Summerville sales are final.</p>'
 + '<p class="amx-note">Prices from tvrail.com ride pages, read December 8, 2026. Group rate as listed October 2026; ask the office at (423) 894-8028 before you book.</p></section>\n')

ycal = [('January', 'Holiday Lights Train to January 10; Dinner in the Depot January 9; Missionary Ridge Local on weekends'),
        ('February', 'Valentine&rsquo;s Dinner Train February 5 to 14; SeaLight Festival Train begins February 20'),
        ('March', 'SeaLight Festival Train Fridays and Saturdays to March 27; steam season and the dinner trains start'),
        ('April', 'Day Out With Thomas, April 17 to 25, 2027'),
        ('Summer', 'Hiwassee Loop and Copperhill days from Delano; Railroad Summer Camp; Georgia trips from Chattanooga'),
        ('Fall', 'Leaf season in the gorge, the Hiwassee Powerhouse, Rails, Wizards &amp; Spells, Haints and Haunts'),
        ('November and December', 'North Pole Limited from mid November, Hiwassee and Summerville Santa trains, tea, dining trains and the Nightcap')]
opts = [('npl-2027', 'North Pole Limited 2027', True), ('hiwassee', 'Hiwassee Loop and Copperhill', False), ('georgia', 'Chickamauga and Summerville trips', False),
        ('thomas', 'Day Out With Thomas', False), ('sealight', 'SeaLight Festival Train', False), ('fall', 'Fall color and Halloween trains', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="tvx-year-h"><h2 id="tvx-year-h">Twelve months on two divisions</h2>
<p>Chattanooga trains run almost every month; Delano is busiest from spring through leaf season and again for the December Santa trains. The museum&rsquo;s calendar at tvrail.com is the one to trust for exact days.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="tvx-alert-h"><h3 id="tvx-alert-h">Hear when TVRM tickets go on sale</h3><p>The North Pole Limited is mostly gone for 2026, and the long Hiwassee and Georgia trips post their dates season by season. Tick what you want and we will send a single note when it opens.</p>
<fieldset><legend class="rtt-sr">Trips to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">From Rally Takes the Train, a family train guide that is not part of the museum. One email per trip you pick, and you can leave the list whenever you like.</p><p class="amx-alert__ok" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go ----------
kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="tvx-kids-h"><h2 id="tvx-kids-h">Matching a TVRM trip to your child</h2>
<ul class="amx-age" role="list"><li><b>Under 2</b><span>Free on a lap on nearly every family train (under 1 on the Santa trains). The Missionary Ridge Local or the Holiday Lights Train, about an hour, is the gentle start.</span></li>
<li><b>2 to 6</b><span>The North Pole Limited or the Hiwassee Holiday: about an hour, Santa comes to your seat, cookies included. The Missionary Ridge tunnel goes dark for a moment, which most kids love and a few do not.</span></li>
<li><b>7 to 12</b><span>The Missionary Ridge Local&rsquo;s shop tour and turntable are the real draw; then the Hiwassee Loop for the moment the train crosses over its own track.</span></li>
<li><b>Older kids and teens</b><span>A full Copperhill or Summerville day, or the dinner trains from age 10. Nightcap with St. Nick is 21 and over.</span></li></ul>
<p>Snacks and drinks are sold at the Depot Deli, and you may bring food and non-alcoholic drinks aboard; outside alcohol is not allowed. Short rides use the restrooms at the depot, longer ones have them on the train, and in Delano they are never more than one car from your seat. The North Pole Limited has music, bells, lights and Santa up close, worth knowing for a child who is sensitive to noise. Spotting game: count the four bridges on Missionary Ridge, then watch the engine come off the turntable facing the other way.</p></section>
'''
MAP = 'https://www.google.com/maps/dir/?api=1&amp;destination=4119+Cromwell+Rd,+Chattanooga,+TN+37421'
MAPD = 'https://www.google.com/maps/search/?api=1&amp;query=9406%20Highway%20411%2C%20Delano%2C%20TN%2037325'
MAPS = 'https://www.google.com/maps/search/?api=1&amp;query=119%20E%20Washington%20St%2C%20Summerville%2C%20GA%2030747'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="tvx-before-h"><h2 id="tvx-before-h">Three depots, three addresses</h2>
<p>The one mistake the museum sees every season is a family at the wrong station. Read the location on your ticket before you set off.</p>
<div class="amx-depots"><div><h3>Grand Junction, Chattanooga</h3><p>4119 Cromwell Road, Chattanooga, TN 37421, near Highway 153 and Jersey Pike. North Pole Limited, dining trains, tea, Nightcap, Holiday Lights and the Missionary Ridge Local. Free parking with room for campers and trailers, though big rigs may be squeezed on event days. {ext(MAP, "Directions")}</p></div>
<div><h3>Delano Depot</h3><p>9406 Highway 411, Delano, TN 37325, about an hour to 90 minutes from Chattanooga. Santa&rsquo;s Hiwassee Holiday and every Hiwassee River trip. Free parking. Rideshare pickups are scarce here, so book your ride back in advance. {ext(MAPD, "Directions")}</p></div>
<div><h3>Summerville Depot, Georgia</h3><p>119 East Washington Street, Summerville, GA 30747, Eastern time. The Summerville Santa Special only. Free parking beside the depot. {ext(MAPS, "Directions")}</p></div></div>
<ul class="amx-dos" role="list"><li><b>Arrive 30 minutes early.</b> Trains leave on time and are not held; Delano Santa trains ask for 20 to 30 minutes, Nightcap 15 to 20.</li><li><b>Rain or shine.</b> Coaches are enclosed and heated, and most are air conditioned in summer.</li><li><b>Wheelchairs stay on the platform.</b> The historic cars are exempt from ADA rules and cannot carry wheelchairs; anyone who can board and sit in a standard seat is welcome. Talk to the museum before booking.</li><li><b>Service dogs only.</b> No pets or emotional support animals.</li><li><b>No smoking, no firearms.</b> Both are banned on the trains and museum property.</li><li><b>You can walk around.</b> On most trains you may move through the cars while moving, following the crew.</li><li><b>Food allergies:</b> ask about ingredients before booking; substitutions are not guaranteed.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Hours, prices and policies as the museum posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}
<p class="amx-note">Station details from the museum&rsquo;s Chattanooga and Delano station FAQs and ride pages, read December 8, 2026. Call or text (423) 894-8028, or email info@tvrail.com.</p></section>
'''
support = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="people"><h2 id="people">Riding, joining and wrenching</h2>
<p>Train crews are trained volunteers working beside paid shop and train staff, and the museum is a membership-based 501(c)(3) nonprofit, so every ticket goes back into the engines and cars. Volunteers have done everything from laying track in the 1970s to the restoration of Southern 4501. You can help by riding, buying a membership or an annual pass, giving toward the new finishing facility and the 4501&rsquo;s care or the B&amp;O 98 restoration, signing up to volunteer or shopping in the depot gift shop and online store. Paid openings are posted on the employment page.</p>
<p>The museum hosts birthday parties (conductor, tea party or picnic, on the train or in a room), weddings, corporate events and holiday gatherings. In October 2026 it listed the Greenville Car for 20 guests from $100 an hour, the Homefront Tea Room for 46, and outdoor space from $500 for three hours. It also runs Railroad Summer Camp with day and overnight sessions, and a webcam on its site looks over the tracks. Its cars have been in Some Like It Hot, October Sky, Leatherheads, Water for Elephants, 42 and the TV series Christy, and in music videos.</p>
<div class="amx-trip__act">{ext(SITE + "volunteer/", "Volunteer", "amx-btn")}{ext(SITE + "become-a-member/", "Become a member", "amx-btn")}{ext(SITE + "employment/", "Jobs", "amx-btn")}{ext(SITE + "birthdays/", "Birthdays", "amx-btn")}{ext(SITE + "webcam/", "Webcam", "amx-btn")}</div></section>
'''

share = f'''<aside class="amx amx-share" aria-labelledby="tvx-share-h" data-ke-skip><img src="{P_LIGHTS}" alt="" width="2560" height="1920" loading="lazy" decoding="async"><div><h2 id="tvx-share-h">Sorting out Santa trains with family?</h2><p>Send them the three stations, the North Pole Limited seat board and the after-Christmas Lights Train.</p><div class="amx-share__b"><button type="button" class="amx-chip" data-amx-share="native">Share</button><button type="button" class="amx-chip" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
srcs = [(XMAS_URL, 'Christmas train rides 2026'), (SITE + 'train-rides/north-pole-limited/', 'North Pole Limited'), (SITE + 'train-rides/hiwassee-holiday-train/', 'Santa&rsquo;s Hiwassee Holiday'),
        (SITE + 'train-rides/summerville-santa-special/', 'Summerville Santa Special'), (SITE + 'train-rides/christmas-special-dinner-train/', 'Christmas Dinner Train'),
        (SITE + 'train-rides/christmas-lunch-train/', 'Christmas Lunch Train'), (SITE + 'train-rides/christmas-tea/', 'Christmas Tea'), (SITE + 'train-rides/nightcap-with-st-nick/', 'Nightcap with St. Nick'),
        (SITE + 'train-rides/holiday-christmas-light-train/', 'Holiday Christmas Lights Train'), (SITE + 'train-rides/new-years-eve-dinner-train/', 'New Year&rsquo;s Eve Dinner Train'),
        (SITE + 'train-rides/new-years-eve-lunch-train/', 'New Year&rsquo;s Eve Lunch Train'), (SITE + 'train-rides/missionary-ridge-local/', 'Missionary Ridge Local'),
        (SITE + 'train-rides/hiwassee-powerhouse/', 'Hiwassee Powerhouse'), (SITE + 'train-rides/exhibit-admission/', 'Exhibit Admission'), (SITE + 'train-rides/chattanooga-train-rides/', 'Chattanooga train rides'),
        (SITE + 'train-rides/delano-train-rides/', 'Delano train rides'), (SITE + 'chattanooga-station-faqs/', 'Chattanooga station FAQ'), (SITE + 'delano-station-faqs/', 'Delano station FAQ'),
        (SITE + 'about-us/', 'About us'), (SITE + 'hiwassee-loop-history/', 'Hiwassee Loop history'), (SITE + 'equipment/', 'Equipment'), (SITE + 'restorations/', 'Restorations'), (SITE + 'in-the-movies/', 'In the movies')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis)
       + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">Tennessee Valley Railroad Museum: {t}{NT}</a></li>' for h, t in srcs)
       + '<li>Tennessee Valley Railroad Museum booking calendar on FareHarbor (seat status), read December 8, 2026</li></ul><p>Dates, times, prices, policies and history come from the museum&rsquo;s own website and booking calendar, read December 8, 2026; group, party-room and seasonal fares marked October 2026 are from our earlier check. Photos are the museum&rsquo;s own, from tvrail.com, credited where the museum names the photographer.</p></details>')

FAQ = [
 ("Is the North Pole Limited sold out?", f"Mostly. On December 8, 2026, the museum's page said most dates were sold out, and its booking calendar had only {nO} of {nT} remaining departures still taking bookings. Full trains keep a waitlist and seats do reopen. Santa's Hiwassee Holiday in Delano had every remaining train open. See the <a href=\"#npl-board\">departure board</a>."),
 ("How much are North Pole Limited tickets?", "Traditional tickets are $38 a person on day trains and $45 in the evening, for everyone 1 and older; under 1 rides free on a lap. Elves &amp; Bells private tables run $100 to $175 by day, and Santa's Private Car quads $190 to $240 by day and $230 to $280 in the evening, priced per party."),
 ("How long is the North Pole Limited?", "About 75 minutes, including the ride, cocoa, cookies, a story, carols and Santa's visit at your seats. Arrive at Grand Junction Station, 4119 Cromwell Road, at least 30 minutes before departure; the train will not wait."),
 ("What other Santa trains does the Tennessee Valley Railroad Museum run?", "Santa's Hiwassee Holiday from Delano, Tennessee, December 12, 13 and 19 to 22, 2026, from $30, and the Summerville Santa Special from Summerville, Georgia, December 12 and 13, $24. Each is about an hour with Santa on board. Check which station is on your ticket."),
 ("How much are Tennessee Valley Railroad Museum tickets?", "It depends on the ride. The Missionary Ridge Local is $26 for adults, $17 for ages 2 to 12 and $76 for a Family 4 Pack. Christmas trains run from $24 to $45 a seat, dining trains are priced per table from $200, and in October 2026 the long Hiwassee and Georgia trips started at $60 to $90."),
 ("How much does it cost to visit the Tennessee Valley Railroad Museum without riding?", "Exhibit Admission is $10 for ages 13 and up, $6 for ages 2 to 12 and free under 2, for all-day access to the exhibit hall, model railroad and grounds. It is included with any train ticket, so do not buy both."),
 ("Is the Chattanooga Choo Choo a train ride?", "No. The Chattanooga Choo Choo is the historic Terminal Station downtown, about 4 miles from the museum. The train rides people search for under that name are at the Tennessee Valley Railroad Museum, which sells its own tickets at tvrail.com or by phone at (423) 894-8028."),
 ("What is the Missionary Ridge Local?", "The museum's most popular ride: about 65 minutes from Grand Junction, with 15 minutes each way through the 1858 Missionary Ridge Tunnel and over four bridges, plus about 25 minutes at East Chattanooga for the turntable and a guided walk through the restoration shop."),
 ("Is there a Christmas dinner train in Chattanooga?", "Yes. The museum's Christmas Dinner Train serves four courses on select evenings at 6:45 pm through January 3, 2027, for ages 10 and up, at $280 to $450 a table. On December 8 only December 11 had space. There is also a Christmas Lunch Train and New Year's Eve lunch and dinner trains."),
 ("When is the Holiday Lights Train?", "After Christmas: nightly December 26, 2026, to January 3, 2027, plus January 8 to 10, at 5:00 and 6:30 pm with 8:00 pm trains most nights. It is a 60 to 65 minute ride with lights, the tunnel and the turntable, but no Santa. Adults $26, children $17."),
 ("What time zone are the Tennessee Valley Railroad Museum trains in?", "Eastern. Chattanooga, Delano and Summerville all run on Eastern Time, and every time on the museum's site and on this page is Eastern."),
 ("What train rides leave from Delano?", "Delano trains follow the Hiwassee River Gorge: the 75-minute Hiwassee Powerhouse trip, the 50-mile Hiwassee Loop over the spiral near Farner, the full-day Copperhill Special with a 90-minute layover at the state line, and in December Santa's Hiwassee Holiday. The station is at 9406 Highway 411."),
 ("Is the Tennessee Valley Railroad Museum wheelchair accessible?", "Partly. It is about a three-minute walk with small hills from parking to Grand Junction Depot, and staff can arrange a ride from the lot if you note it when booking. The historic cars cannot carry wheelchairs; anyone who can board and sit in a regular seat is welcome. Email info@tvrail.com first."),
 ("Can I bring food on the train in Chattanooga?", "Yes. Food and non-alcoholic drinks are allowed on board, and the Depot Deli sells snacks. Outside alcohol is not allowed. Long trips usually carry a commissary car, and dining trains include the meal."),
 ("What famous locomotives are at the Tennessee Valley Railroad Museum?", "Southern Railway 4501, the 1911 Mikado co-founder Paul Merriman bought in 1964, restored again in 2014; Southern 630, back in steam since 2011; Central of Georgia 349 of 1891, the oldest in the collection; Kentucky &amp; Tennessee No. 10 of 1920; and U.S. Army 610, the last domestic steam engine built by a commercial builder."),
 ("Who founded the Tennessee Valley Railroad Museum?", "Paul H. Merriman, a DuPont electronic engineer, and Robert M. Soule, Jr., a General Railway Signal Company field man, on August 11, 1961, growing out of a local National Railway Historical Society chapter. The East Chattanooga site opened May 7, 1972."),
 ("Has the Tennessee Valley Railroad Museum been in movies?", "Yes. Its equipment appears in October Sky, where Southern 4501 played N&amp;W 4501, and in Leatherheads, Water for Elephants and 42, partly filmed at the main station. Pullman car Clover Colony was in Some Like It Hot in 1959, before the museum owned it."),
 ("Is there a webcam at the Tennessee Valley Railroad Museum?", "Yes. The museum links a live webcam from its own website at tvrail.com/webcam, looking over the museum tracks."),
 ("Can you have a birthday party at the Tennessee Valley Railroad Museum?", "Yes. Parties come in conductor, tea party and picnic styles, aboard a decorated train or in a party room. In October 2026 the museum listed the Greenville Car for 20 guests from $100 an hour, the Homefront Tea Room for 46 and outdoor space from $500 for three hours. Call (423) 894-8028."),
 ("How can I volunteer or work at the Tennessee Valley Railroad Museum?", "Use the Volunteer and Employment pages on tvrail.com. Volunteers crew trains and work in the shops alongside paid staff, and members, annual pass holders and donors also keep the engines running. Call (423) 894-8028 with questions."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Tennessee Valley Railroad Museum: <em>{len(FAQ)} questions before you ride</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "Santa trains"), ("npl-board", "North Pole seat board"), ("grownup", "Dining, tea and Nightcap"), ("after-christmas", "After Christmas"),
    ("story", "The museum&rsquo;s story"), ("old-line", "The Hiwassee Loop"), ("museum", "Exhibits and cars"), ("trips", "Year-round trips"), ("cars", "Fares"),
    ("year", "Calendar and alerts"), ("kids", "Trips by age"), ("before", "Which station"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
OP = {"@id": U + '#operator'}
def ofr(p, name, url, avail='InStock'):
    return {"@type": "Offer", "name": name, "price": p, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/" + avail}
def tt(idk, name, desc, dur, offers, url, place):
    return {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": OP, "touristType": "Families", "url": url, "duration": dur,
            "offers": offers, "itinerary": {"@type": "Place", "name": place}}
FHU = lambda k: f'https://fareharbor.com/embeds/book/tvrail/items/{I[k]}/'
trips = [
 tt('north-pole-limited', 'North Pole Limited', 'A 75-minute Christmas train from Grand Junction Station, Chattanooga, with hot chocolate, a cookie, a story, carols and a visit from Santa at your seat. Select dates November 13 to December 23, 2026; mostly sold out as of December 8.', 'PT1H15M',
    [ofr(38, 'Traditional, day', FHU('npl'), 'LimitedAvailability'), ofr(45, 'Traditional, evening', FHU('npl'), 'LimitedAvailability'), ofr(100, 'Elves & Bells table, day, 1 to 2 guests', FHU('npl'), 'LimitedAvailability'), ofr(190, "Santa's Private Car, day, 1 to 2 guests", FHU('npl'), 'LimitedAvailability')], SITE + 'train-rides/north-pole-limited/', 'Grand Junction Station, 4119 Cromwell Road, Chattanooga, TN'),
 tt('hiwassee-holiday', "Santa's Hiwassee Holiday", 'A Santa train of under an hour through the Hiwassee River Gorge from Delano, Tennessee, with a letter to Santa, cookie, chocolate milk, bell and boarding pass. December 5 to 22, 2026.', 'PT1H',
    [ofr(30, 'Mistletoe Class coach seat', FHU('hiw')), ofr(45, 'Holly Class premium seat', FHU('hiw')), ofr(120, 'Family 4-Pack', FHU('hiw'))], SITE + 'train-rides/hiwassee-holiday-train/', 'Delano Depot, 9406 Highway 411, Delano, TN'),
 tt('summerville-santa', 'Summerville Santa Special', "A 75-minute round trip from the Summerville Depot, Georgia, to Santa's Workshop in Trion, with Santa, carols and 'Twas the Night Before Christmas. November 28 to December 13, 2026.", 'PT1H15M',
    [ofr(24, 'General admission, age 2 and up', FHU('sum'), 'LimitedAvailability')], SITE + 'train-rides/summerville-santa-special/', 'Summerville Depot, 119 East Washington Street, Summerville, GA'),
 tt('holiday-lights', 'Holiday Christmas Lights Train', 'A 60 to 65 minute, six-mile evening ride after Christmas past holiday lights, through Missionary Ridge Tunnel, with a turntable demonstration. December 26, 2026 to January 10, 2027. No Santa.', 'PT1H',
    [ofr(26, 'Adult 13 and up', FHU('lights')), ofr(17, 'Child 2 to 12', FHU('lights'))], SITE + 'train-rides/holiday-christmas-light-train/', 'Grand Junction Station, Chattanooga, TN'),
 tt('christmas-dinner', 'Christmas Dinner Train', 'A four-course holiday dinner in vintage dining and Pullman cars, about 2.5 hours, select evenings to January 3, 2027, ages 10 and up.', 'PT2H30M',
    [ofr(280, 'Dining Car table, 1 to 2 guests', FHU('din'), 'LimitedAvailability'), ofr(360, 'Pullman section for two', FHU('din'), 'LimitedAvailability')], SITE + 'train-rides/christmas-special-dinner-train/', 'Grand Junction Station, Chattanooga, TN'),
 tt('missionary-ridge-local', 'Missionary Ridge Local', 'A 65-minute narrated ride through the 1858 Missionary Ridge Tunnel with a turntable demonstration and a restoration shop tour. Runs through the year.', 'PT1H5M',
    [ofr(26, 'Adult 13 and up', FHU('mrl')), ofr(17, 'Child 2 to 12', FHU('mrl')), ofr(76, 'Family 4 Pack', FHU('mrl'))], SITE + 'train-rides/missionary-ridge-local/', 'Grand Junction Station, Chattanooga, TN')]
found = False
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        found = True
        n.pop('event', None)
        n['description'] = 'The Tennessee Valley Railroad Museum, founded in Chattanooga on August 11, 1961, is a nonprofit operating railroad museum that runs vintage trains through the 1858 Missionary Ridge Tunnel from Grand Junction Station and through the Hiwassee River Gorge from Delano, with an Exhibit Hall, the Soule Shops and Southern Railway 4501.'
        n['telephone'] = '+1-423-894-8028'
        n['email'] = 'info@tvrail.com'
        n['priceRange'] = '$10 exhibit admission; train rides from $17'
        n['isAccessibleForFree'] = False
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "name": "Office", "dayOfWeek": ["https://schema.org/Monday", "https://schema.org/Tuesday", "https://schema.org/Wednesday", "https://schema.org/Thursday", "https://schema.org/Friday"], "opens": "09:00", "closes": "16:30"}]
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("Time zone", "Eastern"),
            ("Exhibit Admission", "Adults 13+ $10, ages 2 to 12 $6, under 2 free; included with any train ticket"),
            ("Missionary Ridge Local", "Adults $26, ages 2 to 12 $17, Family 4 Pack $76; about 65 minutes"),
            ("North Pole Limited 2026", "Select dates November 13 to December 23; Traditional $38 day, $45 evening; about 75 minutes; mostly sold out as of December 8, 2026"),
            ("Santa's Hiwassee Holiday 2026", "December 5 to 22 from Delano; $30 Mistletoe, $45 Holly; all remaining trains open as of December 8, 2026"),
            ("Summerville Santa Special 2026", "November 28 to December 13 from Summerville, GA; $24"),
            ("Holiday Lights Train", "December 26, 2026 to January 10, 2027; adults $26, children $17"),
            ("Stations", "Grand Junction, 4119 Cromwell Road, Chattanooga; Delano Depot, 9406 Highway 411; Summerville Depot, 119 East Washington Street, Summerville, GA"),
            ("Accessibility", "Historic cars cannot carry wheelchairs; guests who can board and sit in a standard seat are welcome; transport from the lot on request"),
            ("Pets", "Service dogs only")]]
        n['image'] = [P_LIGHTS, P_STEAM, P_GORGE, P_EXH]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k"]}
    if 'BlogPosting' in ts or 'Article' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Tennessee Valley Railroad Museum, North Pole Limited, Chattanooga Christmas train, Santa's Hiwassee Holiday, Summerville Santa Special, Holiday Lights Train, Missionary Ridge Local, TVRM tickets, Grand Junction Station, Southern 4501"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
    if n.get('@id') == U + '#nearby':
        for it in n.get('itemListElement', []):
            pass
assert found
ld['@graph'] = [n for n in ld['@graph'] if n.get('@type') != 'Event'] + trips
LDS = json.dumps(ld, ensure_ascii=False)
for a, b in [('about 6 mi', 'about 4 mi'), ('about 42 mi', 'about 45 mi'), ('about 46 mi', 'about 44 mi'), ('about 53 mi', 'about 54 mi')]:
    LDS = LDS.replace(a, b)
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
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Tennessee Valley Railroad Museum: Santa trains, North Pole Limited seats and Chattanooga rides"'),
             ('"arkansas-missouri"', '"tennessee-valley"'), ('"amx-1"', '"amx-tvrm-1"'), ('"ar-springdale"', '"tn-chattanooga"'),
             ('"Arkansas & Missouri Railroad"', '"Tennessee Valley Railroad Museum"'), ('"Springdale"', '"Chattanooga"'), ('"Arkansas"', '"Tennessee"'),
             ('"Pick at least one trip."', '"Tick at least one trip."'),
             ('"The trips, cars and fares for the A&M train: "', '"Three Santa stations and the North Pole Limited seat board at the Tennessee Valley Railroad Museum: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-tvrm">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img,.rtt-post.rtt-post.amx-page .amx-ph img{width:100%;height:auto}
.rtt-post.rtt-post.amx-page .amx-depots h3{margin-top:0}
.rtt-post.rtt-post.amx-page .tvx-board>li>span{display:flex;flex-wrap:wrap;gap:8px}
.rtt-post.rtt-post.amx-page .tvx-board .amx-chip,.rtt-post.rtt-post.amx-page .tvx-leg .amx-chip{display:inline-flex;margin:0}
.rtt-post.rtt-post.amx-page a.amx-chip.tvx-open{background:var(--pine,#1f3326);color:#fff;border-color:var(--pine,#1f3326);font-weight:700}
.rtt-post.rtt-post.amx-page span.amx-chip.tvx-open{background:var(--pine,#1f3326);color:#fff;border-color:var(--pine,#1f3326)}
.rtt-post.rtt-post.amx-page .tvx-s{display:inline-flex;align-items:center;padding:6px 11px;border-radius:999px;font-size:14px;line-height:1.2;border:1px dashed rgba(35,28,25,.3);color:rgba(35,28,25,.6)}
.rtt-post.rtt-post.amx-page .tvx-chk{border-style:solid;border-color:var(--brass,#b8862a);color:#6b4d12;background:#fbf3e2}
.rtt-post.rtt-post.amx-page .tvx-full s{text-decoration-thickness:1.5px}
.rtt-post.rtt-post.amx-page .tvx-leg{font-size:14px;line-height:2.1}
.rtt-post.rtt-post.amx-page .tvx-k{font-weight:700;letter-spacing:.06em;text-transform:uppercase;font-size:13px;color:var(--pine,#1f3326);margin:0 0 6px}
.rtt-post.rtt-post.amx-page #before .amx-depots{grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas.replace('</section>\n', grownup + after + '</section>\n', 1) + story + only2 + dm2 + ways + fares + year + kids + before + support + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-tennessee"><span aria-hidden="true">&larr;</span> All train museums in Tennessee</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com/dp', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), len(FAQ), NEW.count('asn=fhdn'), (nT, nO, nS), (hT, hO, hS), (sT, sO, sS))
