# Wisconsin Great Northern Railroad (Trego WI): Dec 8 2026 upgrade into the A&M (amx) design, RULE ZERO + RULE ONE.
# Not Museum Verified, no kids mode. RULE ZERO: flip book, Bring Rally along, Amazon cards and the generic coloring box
# are removed. Kept: crumb, meta, badges, highlights, glance, contact, passport row, Don't miss, Only here, nearby,
# more for train families, claim box, sources, cross-links, every history fact of the old page.
import json, re, html as H, datetime as DT
SLUG = 'wisconsin-great-northern-railroad-trego'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
O = open(W + 'orig.html').read()
AM = open('/tmp/am_repair.html').read()
CAL = json.load(open(W + 'cal_all.json'))

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]
def one(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:80]); return s.replace(old, new)

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
TAG = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHB = 'https://fareharbor.com/embeds/book/spoonertrainride/items/'
def fh(path, label, cls='amx-btn', key=''):
    return (f'<a class="{cls}" href="{FHB}{path}{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
            + (f' data-amx-book="{key}"' if key else '') + f'>{label}{NT}</a>')
SITE = 'https://spoonertrainride.com/'
WP = SITE + 'wp-content/uploads/sites/4984/2017/01/'
wp = lambda f, w=1200, h=800: f'{WP}{f}.jpg?resize={w}%2C{h}'
FS = 'https://cdn.filestackcontent.com/'
fsimg = lambda hdl, w=1200: f'{FS}rotate=deg:exif/resize=width:{w}/{hdl}'
CR = 'Wisconsin Great Northern Railroad'
def photo(src, w, h, alt, cap, credit=CR):
    return (f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')
RIDE_PAGE = '/christmas-train-rides/wisconsin/santa-pizza-train-trego'
I = {'santa': 37723, 'wine': 439820, 'pizza': 37727, 'sight': 37737, 'dinner': 37719, 'bnb': 73072, 'cheese': 154004,
     'sweet': 594372, 'sweetbnb': 594481, 'bbq': 594495, 'bbqbnb': 595013, 'caboose': 439605, 'gift': 365020}
PHONE = '(715) 635-3200'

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
for bad in ['coloring', 'amazon.com', 'rtt-mp-cb']:
    assert bad not in more + claim + near + XL + dm + only + prow + contact, bad

hl = re.sub(r'(<ul class="rtt-mp-hl"[^>]*>)', r'\1<li>Santa Pizza Train, sold out for 2026</li>', hl, count=1)
badges = one(badges, 'Trains run Tuesday to Saturday through Christmas 2026', 'Trains Tuesday to Sunday through December 20, 2026')
def dd(name, val):
    global glance
    new, n = re.subn(r'(<dt>' + name + r'</dt><dd>)[^<]*(</dd>)', lambda m: m.group(1) + val + m.group(2), glance)
    assert n == 1, name; glance = new
dd('Hours', 'Trains Tuesday to Sunday through December 20, 2026. Santa Pizza Trains Saturdays 11 am, 2 and 5 pm and Sundays 11 am and 2 pm; dinner trains board at 5 pm and leave about 5:30; bed and breakfast guests board at 4:30 pm. Pizza trains return Saturdays at 11:30 am from January 9, 2027')
dd('Admission', 'Santa Pizza Train $50 ages 13+ and $40 ages 2 to 12; Family Pizza Train $42 and $34; sightseeing train $30 and $22; dinner train $105 per person; Holiday Wine and Wine and Cheese trains $75 (21+); bed and breakfast $499 per couple or $399 single (21+); under 2 free on a lap')
dd('Train rides', 'Two-hour sightseeing, pizza and wine trains to the Bean Brook trestle over the Namekagon River, 2.5-hour dinner trains and overnight bed and breakfast trains, all round trips from the Trego depot')
dd('Seasonal events', 'Santa Pizza Train and Holiday Wine Train (November 13 to December 20, 2026), Sweetheart Express Dinner Train and Sweetheart Bed and Breakfast (February 2027), Spring BBQ Dinner Train and Spring BBQ Bed and Breakfast (March 4 to May 1, 2027)')
assert '$499' in glance and 'January 9, 2027' in glance

near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
nh = re.search(r'<h2 id="nearby">.*?</h2>', near).group(0)
near = one(near, nh, '<h2 id="nearby">Rail stops a morning&rsquo;s drive from Trego</h2>')
intro_old = near[near.index('<p>'):near.index('</p>') + 4]
near = one(near, intro_old, '<p>Trego sits about halfway between the Twin Cities and Lake Superior, so the nearest railroads are in other directions. The <a href="/museums/osceola-and-st-croix-valley-railway-minnesota">Osceola &amp; St. Croix Valley Railway</a> is about 57 miles southwest along the St. Croix, and the <a href="/museums/soo-line-depot-ashland-wisconsin">Historic Soo Line Depot</a> in Ashland is about 67 miles northeast, at the far end of the old Omaha Road branch that the Trego trains still follow for a few miles. Duluth, about 64 miles north, has both the <a href="/museums/lake-superior-railroad-museum-duluth-minnesota">Lake Superior Railroad Museum</a> and the North Shore Scenic Railroad in one depot. <a href="/museums/train-museums-wisconsin">Every Wisconsin train museum</a> is on our state map.</p>')

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 14 min read', pre)
assert 'December 8, 2026' in pre
lede = ('<p class="rtt-post__lede">The Wisconsin Great Northern Railroad is a family-owned line in Trego, in the Northwoods just north of Spooner, that bakes pizzas in its dining car, '
        'serves dinner on board and puts couples to bed in sleeping cars along the Namekagon River. Its Santa Pizza Train is sold out for 2026, but December dinner and overnight trains still had seats on December 8.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
def day(d):
    x = DT.date.fromisoformat(d); return x.strftime('%a, %b ') + str(x.day)
HR = {'11:00': '11 am', '14:00': '2 pm', '17:00': '5 pm', '17:30': '5:30 pm', '16:30': '4:30 pm'}
santa = {}
for t, (pk, so, bk) in CAL[str(I['santa'])].items():
    if t[:10] >= '2026-12-09': santa.setdefault(t[:10], []).append((t[11:16], so, bk))
assert all(so for v in santa.values() for _, so, _ in v), 'a Santa train reopened'
n_santa = sum(len(v) for v in santa.values())
grid = '<ul class="amx-cal wgn-board" role="list">' + ''.join(
    f'<li><b>{day(d)}</b><span>' + ''.join(f'<span class="amx-chip wgn-sold"><s>{HR[t]}</s> sold out</span>' for t, _, _ in sorted(v)) + '</span></li>'
    for d, v in sorted(santa.items())) + '</ul>'
def nights(key):
    out = []
    for t, (pk, so, bk) in sorted(CAL[str(I[key])].items()):
        if t[:10] < '2026-12-09' or t[:10] > '2026-12-31': continue
        if bk and not so and pk > 0:
            out.append(fh(f'{I[key]}/availability/{pk}/book/', day(t[:10]), 'amx-chip', f'{key}-{t[8:10]}'))
    return out
DIN, BNB = nights('dinner'), nights('bnb')
assert len(DIN) == 5 and len(BNB) == 5, (len(DIN), len(BNB))
wine_open = sorted(t for t, (pk, so, bk) in CAL[str(I['wine'])].items() if t[:10] >= '2026-12-09' and bk and not so)
assert [t[:10] for t in wine_open] == ['2026-12-13', '2026-12-13'], wine_open

xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="wgn-xmas-h"><h2 id="wgn-xmas-h">Pizza, Santa&rsquo;s mail car and a sold-out December</h2>
<p>Every weekend from November 14 to December 20 the railroad turns its pizza train into a Christmas party. Each paying rider picks a personal pizza, pepperoni, sausage, cheese or gluten free, which the crew bakes in the dining car kitchen and carries to your table hot, along with a first drink: water, Pepsi, Diet Pepsi, Mountain Dew, 7 Up or root beer. Families of up to six get their own dining compartment. Along the way Santa comes by, and each family gets a turn in his private car for photos, and on the return run everyone gets a holiday cookie and hot chocolate. The car Santa uses, WGN No. 24, began life as a Milwaukee Road railway post office car, so in a sense the letters still go to the right place.</p>
<h3 class="amx-h3">The last Santa weekends, slot by slot</h3>
<p>We read the railroad&rsquo;s FareHarbor calendar on December 8, 2026. All {n_santa} remaining Santa Pizza Train departures were sold out:</p>
{grid}
<p class="amx-note">Saturdays run at 11 am, 2 and 5 pm; Sundays at 11 am and 2 pm. Earlier weekends from November 14 have already run. The railroad&rsquo;s own advice is to reserve early because this train consistently sells out very early, and its policy is first come, first served with all sales final, so there is no waitlist to join online. If plans change on your side, a call to {PHONE} is the only way to ask about a returned seat.</p>
{photo(wp("WGN-1386-BEST-S-CLAUS-AND-MA-CLAUS-12-6-2025"), 1200, 800, "Santa and Mrs. Claus waving in front of an orange, red and yellow Wisconsin Great Northern diesel locomotive in the snow", "Santa and Mrs. Claus beside GP35M No. 1386, December 6, 2025.")}
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>2</b><span>hours, all ages</span></div><div class="amx-trip__b"><h3>Santa Pizza Train</h3><p class="amx-trip__k">Weekends November 14 to December 20, 2026; adults 13+ $50, children 2 to 12 $40, under 2 free on a lap</p><p>A round trip from the Trego depot through farm fields and woods to the trestle over the Namekagon valley and back, about two hours. Larger groups than six sit at neighboring tables in a regular dining or lounge car. Outside food is not allowed, and the railroad asks you to call about allergies before you book.</p><div class="amx-trip__act">{fh(f"{I['santa']}/calendar/2026/12/", "Check the Santa calendar", "amx-btn amx-btn--go", "santa")}<a class="amx-btn" href="{RIDE_PAGE}">Our Santa Pizza Train guide</a></div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>34</b><span>seats per trip, 21+</span></div><div class="amx-trip__b"><h3>Wine for the grown-ups in the rear lounge</h3><p class="amx-trip__k">Holiday Wine Train, Fridays at 5 pm and on every Santa departure, November 13 to December 20, 2026; $75 per person</p><p>The railroad couples an adults-only lounge car to the back of each Santa Pizza Train. A ticket brings a bottle of holiday wine from Door Peninsula Winery in a souvenir bag, a custom engraved tumbler, a hot and cold hors d&rsquo;oeuvres buffet, soft holiday music and very likely a toast with Santa; a full cash bar runs too, with two- and four-person tables. Late in the trip guests may stroll forward to see the decorated Santa car. On December 8 the only date still showing seats was Sunday, December 13.</p><div class="amx-trip__act">{fh(f"{I['wine']}/calendar/2026/12/", "Holiday Wine Train seats", "amx-btn", "wine")}{ext(SITE + 'holiday-wine-train/', 'Holiday Wine details', 'amx-btn')}</div></div></li>
</ol>
<h3 class="amx-h3">December nights that still have seats</h3>
<p>The dinner train and the overnight bed and breakfast train keep running on weekday evenings until December 17. These are the nights FareHarbor still offered on December 8; tap one to book it.</p>
<ul class="amx-cal wgn-board" role="list"><li><b>Dinner train</b><span>{"".join(DIN)}</span></li><li><b>Bed and breakfast</b><span>{"".join(BNB)}</span></li></ul>
<p class="amx-note">Dinner guests board at 5 pm and roll at about 5:30 for two and a half hours, $105 per person. Bed and breakfast guests (21 and over) board at 4:30 pm, $499 per couple or $399 single. For a family Santa outing elsewhere this month, see our guides to the <a href="/christmas-train-rides/minnesota/christmas-city-express-duluth">Christmas City Express in Duluth</a> and <a href="/christmas-train-rides/minnesota/santas-train-shop-st-paul">Santa&rsquo;s Train Shop in St. Paul</a>, or the full list of <a href="/blog/christmas-train-ride-wisconsin">Christmas train rides in Wisconsin</a>.</p>
<div class="amx-depots"><div>{photo(fsimg("eOmgFz9USJuiwEWRDVS1"), 1200, 801, "A red former mail car painted with a Christmas tree, Santa and a sleigh and the words Wisconsin Great Northern, coupled into a train on a snowy track", "No. 24, Santa&rsquo;s car, painted for the season.")}</div><div>{photo(fsimg("ZWXIS3E7QfWFcp9kkJBA"), 1200, 801, "Orange and green F7 locomotive No. 423 with a wreath on its nose leading red coaches through snow-covered woods", "F7 No. 423 wearing its wreath on the Santa run.")}</div></div>
<p class="amx-note">Dates, fares, menus and sold-out trains from spoonertrainride.com (Santa Train, Holiday Wine Train, Dinner Train, Bed and Breakfast and Policies pages) and the railroad&rsquo;s FareHarbor calendar, checked December 8, 2026. The FareHarbor item text for the Santa train still shows older fares; the railroad&rsquo;s site prices are used here.</p></section>
'''

# ---------- 2. History ----------
LINE = '''<figure class="wgn-line" aria-labelledby="wgn-line-cap"><svg viewBox="0 0 440 226" role="img" aria-labelledby="wgn-line-t"><title id="wgn-line-t">Sketch of the excursion route: from the depot north of Spooner, north beside Highway 53 to the Trego wye, then east into the woods on the old Ashland line to the trestle over Bean Brook above the Namekagon River, and back the same way.</title>
<path d="M40 180 L40 70" class="wgn-hw"/><text x="22" y="218" class="wgn-s">Hwy 53, south to Spooner</text>
<path d="M60 178 L60 72 Q60 56 76 56 L330 56" class="wgn-rail"/><path d="M60 72 L60 18" class="wgn-off"/><text x="68" y="20" class="wgn-s">old Duluth line</text>
<circle cx="60" cy="170" r="8" class="wgn-st"/><text x="76" y="166" class="wgn-l">Depot (2013)</text><text x="76" y="182" class="wgn-s">N6639 Dilly Lake Rd</text>
<circle cx="60" cy="88" r="6" class="wgn-pt"/><text x="76" y="92" class="wgn-l">Trego wye</text><text x="76" y="108" class="wgn-s">Duluth and Ashland lines part</text>
<text x="120" y="44" class="wgn-s">east into the woods on the Ashland line</text>
<rect x="318" y="48" width="46" height="16" rx="3" class="wgn-tr"/><text x="300" y="90" class="wgn-l">Bean Brook trestle</text><text x="300" y="106" class="wgn-s">Namekagon overlook</text><text x="300" y="122" class="wgn-s">train shoves back</text>
<path d="M330 150 Q370 130 360 170 T420 190" class="wgn-riv"/><text x="236" y="190" class="wgn-s">Namekagon River</text></svg>
<figcaption id="wgn-line-cap">Not to scale. Drawn from the Heritage Rail Alliance account of the line and the railroad&rsquo;s route map.</figcaption></figure>'''

story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="wgn-story-h"><h2 id="wgn-story-h">Where the Omaha Road split for Duluth and Ashland</h2>
<p>Spooner grew up as a division point on the Chicago, St. Paul, Minneapolis and Omaha, the Omaha Road, part of the Chicago and North Western family. Its main line from Chicago to Duluth crossed the line from St. Paul to Ashland here, and the big Spooner depot and roundhouse still stand; the depot now holds the Railroad Memories Museum. A couple of miles north, at Trego, the Duluth and Ashland routes parted company at a wye that is still in the ground.</p>
<p>The track the excursions use is that old Chicago and North Western line, laid more than a century ago. The state of Wisconsin owns it and the Wisconsin Great Northern leases it, and Wikipedia counts 26 miles between Spooner and Hayward, where it meets the former Soo Line, now Canadian National, with the passenger service stopping at Springbrook. Travel Wisconsin describes the excursion route as a 15-mile stretch between Spooner and Springbrook. Away from the tourist trains the company also switches freight for CN customers around Hayward.</p>
{LINE}
<p>A modern trip is an out-and-back. Trains leave the depot the railroad opened in 2013, about four miles north of downtown Spooner beside Highway 53, run north along the highway to Trego, then swing east onto the Ashland line and leave the traffic behind for the woods. Kids on the sightseeing train get to wave at passing cars and trucks before that turn. The usual turning point is a high fill where the train crosses Bean Brook on a trestle and looks down on the Namekagon at Veazie Springs, a spot the railroad says you can otherwise reach only by canoe. With no run-around track there, the train simply shoves back to the depot. The pizza pages call this stop the Bean Creek Trestle; the route map and sightseeing page call it Bean Brook. It is the same bridge.</p>
<h3 class="amx-h3">A family company on a state-owned line</h3>
<p>The railroad was founded on April 1, 1997, and calls itself a Mom and Pop operation looking toward the next generation; its notes to riders are signed by Greg, Mardell and Alexander. It is a private, family-owned business rather than a nonprofit museum, with nearly 30 years of what it calls making bucket list dreams come true. Over those years the family added a dinner train with private dining compartments for groups of up to six, which it says was the first of its kind in the county, then the Santa Pizza Train and an overnight bed and breakfast train it bills as the only one on a moving train in America. When USA Today readers voted on the 10 best scenic train rides, the three winners were all steam, narrow gauge and mountain railroads; the railroad called itself the best of the rest and said it was humbled to be on the list.</p>
<ul class="amx-cal" role="list">
<li><b>1935</b><span>The Mark Twain Zephyr is christened in Hannibal, Missouri, on October 25.</span></li>
<li><b>1958</b><span>The Zephyr retires after 23 years.</span></li>
<li><b>1997</b><span>The Wisconsin Great Northern is founded on April 1.</span></li>
<li><b>2013</b><span>A new depot opens beside Highway 53 between Spooner and Trego.</span></li>
<li><b>2020</b><span>The Zephyr arrives in Wisconsin after seven owners.</span></li>
<li><b>2024</b><span>Duluth and Northeastern steam locomotive No. 27 joins the collection in April, per Wikipedia.</span></li></ul>
{photo(wp("DJI_0028"), 1200, 900, "Aerial view of a red passenger train with a striped diesel crossing open marsh beside the winding Namekagon River in early fall", "The train above the Namekagon valley, from the air.")}
<h3 class="amx-h3">A Zephyr comes north</h3>
<p>The railroad&rsquo;s biggest project is the Mark Twain Zephyr, a 1935 Art Deco stainless steel streamliner, the fourth of nine Zephyrs the Budd Company built for the Chicago, Burlington and Quincy. It ran between St. Louis, Missouri, and Burlington, Iowa, and was christened in Mark Twain&rsquo;s hometown of Hannibal on October 25, 1935, as part of the 100th anniversary of his birth. These shovel nose trains changed passenger railroading in North America. This one ran for 23 years on routes across the Midwest before retiring in 1958, then passed through seven owners over the next 62 years and was vandalized and stripped before coming to Wisconsin in 2020.</p>
<p>The renovated cars carry Twain names: the observation lounge Tom Sawyer, the dining car Huckleberry Finn, the baggage car Becky Thatcher and the tavern lounge Effie Dean, which was once a buffet coach in the Pioneer Zephyr. The power car, Burlington No. 9903, nicknamed Injun Joe, came with the set in July 2020. The railroad has said it plans an onboard theater telling the Zephyr story and rides starting in 2027, which would make it the only shovel nose streamliner you can ride; on December 8, 2026, its Zephyr page said only that the story of the rebuild is coming soon, so watch the railroad&rsquo;s Facebook page, WIGNRR, for news.</p>
<h3 class="amx-h3">What pulls and what you ride in</h3>
<dl class="amx-roster">
<div><dt><b>No. 423</b><span>EMD F7</span></dt><dd>A former Chicago and North Western cab unit painted in Great Northern colors, the face of the pizza and Santa trains.</dd></div>
<div><dt><b>No. 1386</b><span>EMD GP35M</span></dt><dd>The orange, red and yellow road unit in the railroad&rsquo;s December 2025 photos, on the trestle and with Santa.</dd></div>
<div><dt><b>No. 24</b><span>Santa&rsquo;s car</span></dt><dd>A former Milwaukee Road railway post office car, now decorated for Santa&rsquo;s visits.</dd></div>
<div><dt><b>Nos. 100 and 300</b><span>Private dining</span></dt><dd>Articulated coaches from the Southern Pacific and the Texas and New Orleans, each rebuilt with seven private dining rooms.</dd></div>
<div><dt><b>No. 39972</b><span>Sky Parlour</span></dt><dd>A Santa Fe Hi-Level lounge that later ran as an Amtrak Pacific Parlour Car, now on the Wine and Cheese Train.</dd></div>
<div><dt><b>No. 1</b><span>Business car</span></dt><dd>A 1914 Pullman business car built for the Santa Fe, now the owners&rsquo; private car.</dd></div></dl>
<p class="amx-note">The railroad does not publish a roster; car and engine details come from Wikipedia and the Heritage Rail Alliance, and the railroad reserves the right to substitute equipment. The 1913 St. Louis Car Company interurban from the Texas Electric that once served as a table car here is listed as out of service.</p>
</section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss in Trego">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
def trip(n, unit, title, when, body, btns):
    return (f'<li class="amx-trip"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p><div class="amx-trip__act">{btns}</div></div></li>')
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="wgn-ways-h"><h2 id="wgn-ways-h">Pizza, dinner and a berth for the night</h2>'
        '<p>Outside December the railroad runs five kinds of train, and most of them involve a meal. Every one is a round trip from the Trego depot with restrooms on board, and advance reservations are required for any train with food.</p><ol class="amx-list" role="list">'
 + trip(2, 'hours, all ages', 'Family Pizza Train', 'Saturdays at 11:30 am from January 9, 2027, then more days from June on the FareHarbor calendar',
        'The family favorite and the train most people mean when they search for the Spooner or Trego pizza train. Pick pepperoni, sausage or cheese, baked fresh in the dining car, with a first soda or bottled water; more drinks come from the bar. The two hours take in farm fields, deep woods, the Namekagon and the stop on the trestle. Adults 13+ $42, children 2 to 12 $34. Families of up to six get a private dining room.',
        fh(f"{I['pizza']}/calendar/", 'Book the Family Pizza Train', 'amx-btn amx-btn--go', 'pizza') + ext(SITE + 'train-rides/family-pizza-train/', 'Pizza train details', 'amx-btn'))
 + trip(2, 'hours, all ages', 'Sightseeing Train Ride', 'Afternoons from May 6, 2027, at 2:30 pm',
        'No meal, just the ride, aboard rebuilt cars from the golden age of rail. The conductor rides along to answer questions about the railway and its equipment, and the views take in the Potato Creek valley, the Namekagon overlook and Bean Brook from the trestle. Adults $30, children 2 to 12 $22, the least expensive way aboard. Reservations are suggested, and a train with no bookings can be cancelled without notice.',
        fh(f"{I['sight']}/calendar/", 'Book the sightseeing train', 'amx-btn', 'sight'))
 + trip(2.5, 'hours, couples', 'Elegant Dinner Train', 'Thursday to Saturday January 7 to 30, 2027; Tuesday to Saturday May 4 to October 30; Tuesday to Thursday November 9 to December 16, 2027',
        'The railroad&rsquo;s most popular ride. An appetizer plate, a cup of soup, one of three entrees and a slice of gourmet dessert, with coffee, iced tea and lemonade included and a cash bar for the rest. LED lights under the cars light up the woods after dark, and you can get up and walk the train. $105 per person, children included. The 2027 dinner dates were marked online booking coming soon on December 8.',
        fh(f"{I['dinner']}/calendar/", 'Dinner train calendar', 'amx-btn', 'dinner') + ext(SITE + 'train-rides/dinner-train/', 'Dinner train menu', 'amx-btn'))
 + trip(1, 'night aboard, 21+', 'Bed and Breakfast Train', 'On dinner train evenings; Sweetheart version in February, Spring BBQ version March 4 to May 1, 2027',
        'Board at 4:30 pm, settle into a stateroom with its own toilet, sink and shower, then head to the Ranch Car bar before the dinner seating in the First Class dining car. After the evening ride you sleep on the train and wake to breakfast; 10 pm is quiet time in the sleepers. $499 per couple or $399 single, adults only, with a $50 per room reschedule fee.',
        fh(f"{I['bnb']}/calendar/", 'Bed and breakfast nights', 'amx-btn', 'bnb') + fh(f"{I['bbqbnb']}/calendar/", 'Spring BBQ overnight', 'amx-btn', 'bbqbnb'))
 + trip(2, 'hours, 21+', 'Wine and Cheese Train', 'Afternoons from May 6, 2027, at 2:30 pm',
        'Wisconsin-made wine and cheese in the Sky Parlour, and every guest takes home a souvenir wine tumbler. $75 per person.',
        fh(f"{I['cheese']}/calendar/", 'Wine and cheese dates', 'amx-btn', 'cheese'))
 + '</ol>' + '<div class="amx-depots"><div>' + photo(wp("wgn-pizza-train-423R", 1204, 804), 1204, 804, "Orange and dark green F7 diesel No. 423 leading red coaches through summer pines under a blue sky", "No. 423 on a summer pizza train.")
 + '</div><div>' + photo(fsimg("mHA730sCQg6UGTcgpEc1"), 1200, 801, "Four women raising glasses at a white-clothed table in a dining car with snow outside the window", "A toast in the dining car.") + '</div></div>'
 + f'<p>Valentine&rsquo;s month brings the Sweetheart Express Dinner Train, a four-course dinner from shrimp cocktail to dessert on Thursday, Friday and Saturday evenings February 4 to 27, 2027, plus Sunday, February 14, at $105 per person. Gift cards are sold online. The railroad also lists a Family Overnight Caboose, a remodeled caboose sleeping two adults and up to four kids at $299 a night, with a queen bed, cupola bunks, a shower and check-in at 2 pm; no nights were open on its calendar through June 2027 when we checked, so call {PHONE} to ask.</p></section>\n')

fares = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="wgn-fare-h"><h2 id="wgn-fare-h">What each Trego ticket costs</h2>'
 '<p>The railroad counts adults as 13 and up and children as 2 to 12; under 2 ride free on a lap. Gratuity is not included, credit cards work in the depot gift shop, and on the train it is cash only.</p>'
 '<div class="amx-tbl wgn-tbl"><table><caption class="rtt-sr">Wisconsin Great Northern fares as posted December 8, 2026</caption><thead><tr><th scope="col">Train</th><th scope="col">Adult</th><th scope="col">Child</th><th scope="col">Time</th><th scope="col">Note</th></tr></thead><tbody>'
 '<tr><th scope="row">Santa pizza</th><td>$50</td><td>$40</td><td>2 h</td><td>Sold out for 2026</td></tr>'
 '<tr><th scope="row">Pizza</th><td>$42</td><td>$34</td><td>2 h</td><td>Pizza and a drink</td></tr>'
 '<tr><th scope="row">Scenic</th><td>$30</td><td>$22</td><td>2 h</td><td>No meal</td></tr>'
 '<tr><th scope="row">Dinner</th><td>$105</td><td>$105</td><td>2.5 h</td><td>Per person</td></tr>'
 '<tr><th scope="row">Wine</th><td>$75</td><td>21+</td><td>2 h</td><td>Holiday or wine and cheese</td></tr>'
 '<tr><th scope="row">Overnight</th><td>$499</td><td>21+</td><td>Night</td><td>Per couple, $399 single</td></tr>'
 '</tbody></table></div>'
 '<p class="amx-note">Fares from the railroad&rsquo;s ride pages on spoonertrainride.com, December 8, 2026. In October 2026 the old version of this guide listed the same pizza, dinner and overnight prices. Coupons have to be shown when you reserve; the railroad makes no adjustments after purchase.</p></section>\n')

ycal = [('January', 'Family Pizza Trains on Saturdays; dinner trains Thursday to Saturday'),
        ('February', 'Sweetheart Express Dinner Train and Sweetheart Bed and Breakfast'),
        ('March and April', 'Spring BBQ Dinner Train and Spring BBQ Bed and Breakfast; Saturday pizza trains'),
        ('May to October', 'Dinner train Tuesday to Saturday; sightseeing, pizza and wine and cheese afternoons'),
        ('November and December', 'Santa Pizza Train and Holiday Wine Train on weekends; dinner and overnight trains midweek')]
opts = [('santa-2027', 'Santa Pizza Train 2027', True), ('pizza', 'Family Pizza Train dates', False), ('sweetheart', 'Sweetheart Express', False),
        ('dinner-2027', '2027 dinner train booking', False), ('zephyr', 'Mark Twain Zephyr rides', True), ('holiday-wine', 'Holiday Wine Train 2027', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="wgn-year-h"><h2 id="wgn-year-h">Twelve months in Trego and seat alerts</h2>
<p>The railroad runs rain or shine in every season, snow included. This is how its 2027 calendar looked on December 8, 2026.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="wgn-alert-h"><h3 id="wgn-alert-h">Hear when Trego posts new trains</h3><p>The Santa Pizza Train sold out early again this year. Tick what you are waiting for and we will send one short note when the railroad opens it.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me first</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">These notes come from Rally Takes the Train, a family-run train guide with no tie to the railroad or its owners. Every email has a one-click unsubscribe. <a href="/privacy">Our email privacy note</a></p><p class="amx-alert__ok" role="status" hidden></p></form>
</section>
'''

kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="wgn-kids-h"><h2 id="wgn-kids-h">A Northwoods train for every kid</h2>
<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>The Family Pizza Train in a private compartment, where a wriggly toddler bothers nobody. Under 2 ride free on a lap, and there are restrooms aboard.</span></li>
<li><b>3 to 8</b><span>The Santa Pizza Train when you can get it; the rest of the year the pizza train, for the trestle and the river.</span></li>
<li><b>9 and up</b><span>The sightseeing train, where the conductor fields questions about the railway and its engines, and waving at trucks on Highway 53 is half the fun.</span></li>
<li><b>Grown-ups only</b><span>Wine trains and the bed and breakfast train are 21 and over. Dinner trains take children at the adult fare.</span></li></ul>
{photo(fsimg("uG4DLf0RW2AlqGrswq9D"), 1200, 632, "Two small girls posing on a red sleigh in a decorated train car while their mother takes a phone photo", "Photo time on the Santa Pizza Train.")}
<p>A game for the ride: the trestle is where the train stops and reverses. Ask the kids to say the moment they feel the train start rolling the other way, without looking out of the window.</p></section>
'''

MAP = 'https://www.google.com/maps/search/?api=1&amp;query=N6639%20Dilly%20Lake%20Road%2C%20Trego%2C%20WI%2054888'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="wgn-before-h"><h2 id="wgn-before-h">Dilly Lake Road before the conductor calls</h2>
<div class="amx-depots"><div><h3>Finding the depot</h3><p>N6639 Dilly Lake Road, Trego, WI 54888, just off Highway 53 between Spooner and Trego. All trains leave from and return to the Trego depot; the old boarding spot in the Spooner yard is no longer used. {ext(MAP, "Open in Maps")}</p></div>
<div><h3>Ticket pickup</h3><p>Collect tickets at least 30 minutes before departure. The depot gift shop takes credit cards; on board it is cash only, for the bar and snacks.</p></div></div>
<ul class="amx-dos" role="list"><li><b>No outside food or drinks.</b> No coolers either, and bags may be searched. Snacks are sold in the bars on board.</li><li><b>Allergies.</b> Call {PHONE} about food allergies and dietary needs before booking.</li><li><b>Pets.</b> None allowed. Trained service dogs as the ADA defines them ride with an advance reservation and paperwork; emotional support animals do not.</li><li><b>Weather.</b> Trains run rain or shine whatever the forecast.</li><li><b>Smoking.</b> Not on the train; there is a designated area at the depot.</li><li><b>Access.</b> The railroad posts no accessibility details online, so call ahead if anyone in your party needs help boarding.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Times, fares and policies as the railroad posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}</section>
'''

share = (f'<aside class="amx amx-share" aria-labelledby="wgn-share-h" data-ke-skip><img src="{wp("WGN-1386-AH-CROSSING-FLOCKED-TREES-MY-FAVORITE-12-6-2025", 800, 513)}" alt="" width="800" height="513" loading="lazy" decoding="async"><div><h2 id="wgn-share-h">Splitting the pizza with another family?</h2><p>Send them the sold-out Santa weekends, the open December nights and the 2027 pizza dates in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native">Share this page</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n')

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis)
       + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">{t}{NT}</a></li>' for h, t in [
           (SITE + 'train-rides/santa-pizza-train/', 'Wisconsin Great Northern Railroad: Santa Train'), (SITE + 'holiday-wine-train/', 'Wisconsin Great Northern Railroad: Holiday Wine Train'),
           (SITE + 'policies/', 'Wisconsin Great Northern Railroad: Policies'), (SITE + 'mark-twain-zephyr/', 'Wisconsin Great Northern Railroad: Mark Twain Zephyr'),
           (SITE + 'route-map/', 'Wisconsin Great Northern Railroad: Route map'), ('https://heritagerail.org/2015/04/wisconsin-great-northern/', 'Heritage Rail Alliance: Wisconsin Great Northern (Aaron Isaacs, 2015)'),
           ('https://en.wikipedia.org/wiki/Wisconsin_Great_Northern_Railroad', 'Wikipedia: Wisconsin Great Northern Railroad')])
       + f'<li><a href="{FHB}{I["santa"]}/calendar/2026/12/{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Wisconsin Great Northern Railroad on FareHarbor{NT}</a></li>'
       + '</ul><p>Fares, schedules, sold-out trains and policies come from the railroad&rsquo;s own website and FareHarbor calendar, read December 8, 2026. History comes from the railroad&rsquo;s pages, the Heritage Rail Alliance and Wikipedia; the equipment list is Wikipedia&rsquo;s. Photos are the railroad&rsquo;s own, from spoonertrainride.com and its FareHarbor listing.</p></details>')

FAQ = [
 ("Where is the pizza train in Wisconsin?", "At the Wisconsin Great Northern Railroad, N6639 Dilly Lake Road, Trego, just north of Spooner in northwest Wisconsin. The Family Pizza Train is a two-hour round trip with a personal pizza baked in the dining car and a first soda or water. Adults are $42 and children 2 to 12 are $34."),
 ("When does the Trego pizza train run?", "The Family Pizza Train returns on Saturdays at 11:30 am from January 9, 2027, and FareHarbor shows more days from June. In November and December it becomes the Santa Pizza Train on weekends."),
 ("Is the Santa Pizza Train sold out?", f"Yes for 2026. On December 8 every remaining departure, December 12, 13, 19 and 20, was sold out on the railroad's calendar, and earlier weekends have run. Sign up for the 2027 alert on this page or read our <a href=\"{RIDE_PAGE}\">Santa Pizza Train guide</a>."),
 ("What comes with the Santa Pizza Train?", "The two-hour ride, a personal pizza (pepperoni, sausage, cheese or gluten free) and a first drink, a visit with Santa and photos in his private car, then a holiday cookie and hot chocolate on the way back. Families of up to six get a private compartment. Adults 13+ are $50 and children 2 to 12 are $40."),
 ("How much are Wisconsin Great Northern Railroad tickets?", "On December 8, 2026: Family Pizza Train $42 and $34, sightseeing $30 and $22, dinner train $105 per person, Holiday Wine and Wine and Cheese trains $75, bed and breakfast $499 per couple or $399 single. Under 2 ride free on a lap. Book online at spoonertrainride.com."),
 ("Does the railroad offer discounts?", "No standing discount codes are posted. Children 2 to 12 pay less on the pizza and sightseeing trains, under 2 ride free, and the sightseeing train is the cheapest way to ride. Coupons must be shown when you reserve. Follow the railroad's Facebook page or call (715) 635-3200 for current offers."),
 ("What is the Wisconsin Great Northern schedule?", "Through December 20, 2026 trains run Tuesday to Sunday. For 2027 the railroad lists dinner trains Thursday to Saturday January 7 to 30, Tuesday to Saturday May 4 to October 30 and Tuesday to Thursday November 9 to December 16; the Sweetheart Express in February; Spring BBQ trains March 4 to May 1; sightseeing and wine and cheese trains from May 6."),
 ("What is the Bean Creek Trestle?", "The turnaround point of the two-hour trips: a trestle over Bean Brook on a high fill above the Namekagon River near Veazie Springs, a spot the railroad says you otherwise reach only by canoe. The railroad uses both names, Bean Creek Trestle on its pizza pages and Bean Brook on its route map. The train stops there and shoves back to the depot."),
 ("What is the route of the Wisconsin Great Northern?", "Former Chicago and North Western track through farm fields and deep woods along the Namekagon River, part of the St. Croix National Park System. Passenger trains run from the Trego depot to the Bean Brook trestle. Travel Wisconsin describes a 15-mile stretch between Spooner and Springbrook, and Wikipedia counts 26 miles of track between Spooner and Hayward, with passenger stops at Springbrook."),
 ("Is there a route map?", "Yes, at spoonertrainride.com/route-map, showing the railroad's line between Spooner and Hayward. Passenger trains currently operate between the Trego depot and the Bean Brook trestle. Call (715) 635-3200 with route questions."),
 ("What is the bed and breakfast train?", "An overnight stay on a restored train that the railroad calls America's only moving bed and breakfast train. Board at 4:30 pm, have dinner in the First Class dining car during the evening ride, sleep in a stateroom with its own bathroom and shower, and have breakfast in the morning. It is $499 per couple or $399 single, for adults 21 and over."),
 ("What is the dinner train like?", "Two and a half hours with an appetizer plate, soup, a choice of three entrees and a gourmet dessert, with coffee, iced tea and lemonade included. Groups of up to six get their own enclosed dining compartment; the railroad calls this the only dinner train with private dining. $105 per person."),
 ("Are there adults-only trains?", "Yes. The Holiday Wine Train (a lounge car on the back of each Santa Pizza Train, with a bottle of Door Peninsula wine and hors d'oeuvres), the Wine and Cheese Train with Wisconsin wine, cheese and a souvenir tumbler, and every bed and breakfast train are 21 and over. Wine trains are $75 per person."),
 ("Is the train good for kids?", "Yes on the pizza, Santa and sightseeing trains, which are two hours with restrooms on board and lower child fares. Dinner trains charge children the adult fare, and wine and overnight trains are adults only."),
 ("What is the Mark Twain Zephyr?", "A 1935 stainless steel streamliner, the fourth of nine Zephyrs built by Budd for the Chicago, Burlington and Quincy. It was christened in Hannibal, Missouri, on October 25, 1935, retired in 1958, went through seven owners and reached Wisconsin in 2020. The railroad has said it plans to carry riders on it starting in 2027."),
 ("What equipment does the railroad run?", "It does not publish a roster. Riders see restored passenger cars from the golden era of train travel, F7 No. 423 in Great Northern colors, GP35M No. 1386, Santa's car No. 24 (a former Milwaukee Road mail car) and the Zephyr cars Tom Sawyer, Huckleberry Finn and Effie Dean, the last once a Pioneer Zephyr buffet coach."),
 ("When was the Wisconsin Great Northern founded?", "On April 1, 1997. It is a family-owned Mom and Pop railroad; Greg, Mardell and Alexander sign its notes to riders and say they are looking toward the next generation."),
 ("What do reviews say?", "USA Today readers named it in their 10 Best Scenic Train Rides, as the best of the rest behind three steam narrow gauge mountain railroads. Traveler reviews are on its TripAdvisor listing under Great Northern Train Ride, Spooner, and photos and news on its Facebook page, WIGNRR."),
 ("Can I bring my dog?", "No pets are allowed. Trained service dogs as defined by the ADA ride by advance reservation with paperwork; emotional support, comfort and therapy animals are not permitted."),
 ("Is there a train ride in Hayward?", "The Wisconsin Great Northern's line reaches Hayward, where it switches freight, but its passenger trains board at the Trego depot, about 20 miles southwest of Hayward along US 63."),
 ("What train attractions are nearby?", "The Osceola and St. Croix Valley Railway is about 57 miles away, the Ironhorse Central Railroad Museum in Chisago City, Minnesota, about 62, Duluth's Lake Superior Railroad Museum and North Shore Scenic Railroad about 64, and the Historic Soo Line Depot in Ashland about 67. The old Spooner depot houses the Railroad Memories Museum."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Trego pizza trains and tickets: <em>{len(FAQ)} questions</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "Santa Pizza Train"), ("story", "The railroad&rsquo;s story"), ("trips", "Other trains"), ("cars", "Fares"),
    ("year", "Calendar and alerts"), ("kids", "Trains by age"), ("before", "Before you go"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
MUS = {"@id": U + '#museum'}
def tt(idk, name, desc, low, high, url, dur, avail='InStock'):
    return {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": MUS, "touristType": "Families", "duration": dur,
            "offers": {"@type": "AggregateOffer", "lowPrice": low, "highPrice": high, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/" + avail}}
trips = [
 tt('santa-pizza', 'Santa Pizza Train', 'Two-hour round trip from the Trego depot with a personal pizza baked on board, a first drink, a visit with Santa in his private car, and a cookie and hot chocolate on the return; weekends November 14 to December 20, 2026.', 40, 50, SITE + 'train-rides/santa-pizza-train/', 'PT2H', 'SoldOut'),
 tt('family-pizza', 'Family Pizza Train', 'Two-hour round trip through farm fields and woods along the Namekagon River to the Bean Brook trestle, with a personal pizza and a first soda or water.', 34, 42, SITE + 'train-rides/family-pizza-train/', 'PT2H'),
 tt('sightseeing', 'Sightseeing Train Ride', 'Two-hour round trip with no meal, the conductor on hand for questions, overlooking the Namekagon River and Potato Creek valley.', 22, 30, SITE + 'train-rides/sightseeing-train/', 'PT2H'),
 tt('dinner', 'Elegant Dinner Train', 'Two-and-a-half-hour dinner train with private dining compartments for groups of up to six.', 105, 105, SITE + 'train-rides/dinner-train/', 'PT2H30M'),
 tt('bed-breakfast', 'Bed and Breakfast Train', 'Overnight stay aboard a restored train with dinner, an evening ride and breakfast, adults 21 and over.', 399, 499, SITE + 'train-rides/bed-and-breakfast-train/', 'PT16H')]
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id', '').endswith('#book'):
        n['sameAs'] = [s for s in n.get('sameAs', []) if 'amazon' not in s]
        n['workExample'] = [w for w in n.get('workExample', []) if 'amazon' not in w.get('@id', '')]
    if n.get('@id') == U + '#museum':
        n['description'] = 'Family-owned heritage railroad in Trego, Wisconsin, founded in 1997, running pizza, sightseeing, dinner and overnight bed and breakfast trains on a former Chicago and North Western line along the Namekagon River, plus the Santa Pizza Train each November and December and the 1935 Mark Twain Zephyr under restoration.'
        n['priceRange'] = '$22 to $499'
        n['isAccessibleForFree'] = False
        n['foundingDate'] = '1997-04-01'
        n['telephone'] = '+1-715-635-3200'
        n['petsAllowed'] = False
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("Santa Pizza Train 2026", "Weekends November 14 to December 20; Saturdays 11 am, 2 and 5 pm, Sundays 11 am and 2 pm; adults 13+ $50, children 2 to 12 $40; sold out as of December 8"),
            ("Family Pizza Train", "Adults 13+ $42, children 2 to 12 $34, about 2 hours"),
            ("Sightseeing Train", "Adults $30, children $22, about 2 hours"),
            ("Dinner Train", "$105 per person, about 2.5 hours"),
            ("Bed and Breakfast Train", "$499 per couple, $399 single, adults 21+"),
            ("Holiday Wine and Wine and Cheese Trains", "$75 per person, adults 21+"),
            ("Policies", "Pick up tickets 30 minutes before departure; no outside food; no pets except ADA service dogs by reservation; under 2 free on a lap")]]
        n['image'] = [wp("WGN-1386-BEST-BEAN-CREEK-12-6-2025", 1600, 1067), wp("WGN-1386-AH-CROSSING-FLOCKED-TREES-MY-FAVORITE-12-6-2025", 1600, 1026), fsimg("eOmgFz9USJuiwEWRDVS1", 1600)]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k", "#cars .wgn-tbl"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "pizza train Wisconsin, Trego pizza train, Spooner pizza train, Santa Pizza Train, Wisconsin Great Northern Railroad tickets, Trego train ride, bed and breakfast train Wisconsin, Bean Creek Trestle, Mark Twain Zephyr"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += trips
assert not any(n.get('@type') == 'Event' for n in ld['@graph'])
assert 'amazon' not in json.dumps(ld)
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- CSS / JS from A&M ----------
FONT = between(AM, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
CSS = between(AM, '<style id="amx-css">', '</style>')
REP = between(AM, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
JS = between(AM, '<script id="amx-js">', '</script>')
REP = '\n'.join(l for l in REP.split('\n') if not any(k in l for k in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'rtt-free', 'rtt-book')))
NM = json.dumps({v: H.unescape(l) for v, l, c in opts}, ensure_ascii=False, separators=(',', ':'))
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}', 'NAMES=' + NM),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Wisconsin Great Northern Railroad: Santa Pizza Train, pizza train dates and tickets in Trego"'),
             ('"arkansas-missouri"', '"wisconsin-great-northern"'), ('"amx-1"', '"amx-wgn-1"'), ('"ar-springdale"', '"wi-trego"'),
             ('"Arkansas & Missouri Railroad"', '"Wisconsin Great Northern Railroad"'), ('"Springdale"', '"Trego"'), ('"Arkansas"', '"Wisconsin"'),
             ('"Pick at least one trip."', '"Tick at least one train."'),
             ('"The trips, cars and fares for the A&M train: "', '"Pizza train and Santa train dates in Trego, Wisconsin: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-wgn">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
.rtt-post.rtt-post.amx-page .wgn-board>li>span .amx-chip{display:inline-flex;margin:8px 8px 0 0}
.rtt-post.rtt-post.amx-page .wgn-board .wgn-sold{opacity:.6;cursor:default;background:transparent;gap:5px}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img{width:100%;height:auto}
.rtt-post.rtt-post.amx-page .wgn-tbl table{table-layout:fixed;min-width:0;width:100%}
.rtt-post.rtt-post.amx-page .wgn-tbl td:last-child{overflow-wrap:anywhere}
.rtt-post.rtt-post.amx-page .wgn-tbl th{overflow-wrap:normal;word-break:normal;hyphens:auto}
.rtt-post.rtt-post.amx-page .wgn-tbl thead th:first-child{width:27%}
@media (max-width:520px){.rtt-post.rtt-post.amx-page .wgn-tbl th,.rtt-post.rtt-post.amx-page .wgn-tbl td{padding-left:7px!important;padding-right:7px!important}}
.rtt-post.rtt-post.amx-page .wgn-tbl td:last-child{font:600 13.5px/1.4 "Nunito",sans-serif!important;font-stretch:100%!important;white-space:normal!important;color:var(--mute)}
.rtt-post.rtt-post.amx-page .wgn-line{margin:22px 0;padding:14px;background:var(--tint,#f8f4ee);border-radius:14px}
.rtt-post.rtt-post.amx-page .wgn-line svg{width:100%;height:auto;display:block}
.rtt-post.rtt-post.amx-page .wgn-line figcaption{font:600 13px/1.4 "Nunito",sans-serif;color:var(--mute);margin-top:6px}
.wgn-line .wgn-rail{fill:none;stroke:#8c1005;stroke-width:5;stroke-linecap:round}
.wgn-line .wgn-off{fill:none;stroke:#8c1005;stroke-width:3;stroke-dasharray:6 6;opacity:.5}
.wgn-line .wgn-hw{fill:none;stroke:#b8862a;stroke-width:3;stroke-dasharray:2 7;stroke-linecap:round}
.wgn-line .wgn-riv{fill:none;stroke:#3d6f8f;stroke-width:4;stroke-linecap:round}
.wgn-line .wgn-st{fill:#231c19}.wgn-line .wgn-pt{fill:#fff;stroke:#231c19;stroke-width:3}.wgn-line .wgn-tr{fill:#1f3326}
.wgn-line .wgn-l{font:700 15.5px "Archivo",sans-serif;fill:#231c19}.wgn-line .wgn-s{font:600 13px "Nunito",sans-serif;fill:#5b4f49}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + dm2 + ways + fares + year + kids + before + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-wisconsin"><span aria-hidden="true">&larr;</span> All train museums in Wisconsin</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com/dp', '/coloring-pages', 'coloringbook', '—', '–', 'magical', 'Magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
for m in re.finditer(r'href="https://fareharbor[^"]*"', NEW):
    assert 'asn=fhdn' in m.group(0), m.group(0)
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), NEW.count('asn=fhdn'), n_santa, len(DIN), len(BNB), len(FAQ))
