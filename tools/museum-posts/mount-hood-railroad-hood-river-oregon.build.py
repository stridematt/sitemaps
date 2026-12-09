import json, re, html as H, os, datetime
D = os.path.dirname(os.path.abspath(__file__))
AMS = '/home/claude/museum-work/kentucky-railway-museum-new-haven/amsrc/'
O = open(os.path.join(D, 'orig.html')).read()
SLUG = 'mount-hood-railroad-hood-river-oregon'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
M = 'https://www.mthoodrr.com'
RIDE = '/christmas-train-rides/oregon/polar-express-train-ride-hood-river'
S = 'https://www.rallytakesthetrain.com/s/'
FHQ = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHA = ' target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
FH_ITEM = 'https://fareharbor.com/embeds/book/mthoodrailroad/items/367826/' + FHQ
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'

def one(s, a, b):
    assert s.count(a) == 1, (s.count(a), a[:90]); return s.replace(a, b)

def block(s, start):
    i = s.index(start); assert s.count(start) == 1, start
    tag = re.match(r'<(\w+)', start).group(1); depth = 0
    rx = re.compile(r'<script\b.*?</script>|<style\b.*?</style>|<(/?)%s\b[^>]*>' % tag, re.S)
    for m in rx.finditer(s, i):
        if m.group(0).startswith(('<script', '<style')): continue
        depth += -1 if m.group(1) else 1
        if depth == 0: return s[i:m.end()]
    raise ValueError(start)

def fig(sid, w, h, alt, cap, credit='Mount Hood Railroad'):
    return (f'<figure class="amx-ph"><img src="{S}{sid}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')

# ================================================================ top: kids version, certificate, passport row kept
top_end = O.index('</p>\n</div>\n<div class="rtt-mp-adult">') + len('</p>\n</div>\n')
TOP = O[:top_end]
kr = block(TOP, '<div class="kz-rally">')
cb = re.search(r'<a class="kz-btn" href="(https://www.rallytakesthetrain.com/s/5npunz7nw8bq1wa6168y2omnhzpk97)"', kr).group(1)
say = re.search(r'<button type="button" class="kz-say"[\s\S]*?</button>', kr).group(0)
img = re.search(r'<img [^>]*>', kr).group(0)
kr_new = (f'<div class="kz-rally">{img}<div><span class="kz-k">From Rally</span><h2 data-say>Color the Mount Hood Railroad at home</h2>'
          '<p data-say>The Mount Hood Railroad has its very own coloring book. Print it out, find your crayons and color the red engine, the river and the orchards, then watch for them from your seat on the train.</p>'
          f'<div class="kz-rally__b"><a class="kz-btn" href="{cb}" target="_blank" rel="noopener">Download my coloring book</a>{say}</div></div></div>')
TOP = one(TOP, kr, kr_new)
TOP = one(TOP, 'Updated November 18, 2026 &middot; 16 min read', 'Updated December 8, 2026 &middot; 17 min read')
old_lede = re.search(r'<p class="rtt-post__lede">[\s\S]*?</p>', TOP).group(0)
TOP = one(TOP, old_lede, '<p class="rtt-post__lede">The Mount Hood Railroad is a 22-mile short line that the Oregon Lumber Company laid up the Hood River Valley in 1906, and in December it runs Oregon&rsquo;s licensed Polar Express from its depot by the Columbia: cocoa, a cookie, the story told by the cast, and Santa handing every child a bell.</p>')
panel = block(TOP, '<div class="rtt-mp-panel">')
TOP = one(TOP, panel, '')
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('Seasonal: spring train in April, summer train late May to early September, fall train after, then The Polar Express on select days November 20, 2026 to January 2, 2027',
              'Seasonal. The Polar Express runs on select days through January 2, 2027, with departures between 10 am and 6:30 pm; spring, summer and fall trains return in 2027'),
             ('Summer train 2026: adults $37 to $67, children 2 to 12 $27 to $67 by seat class; fall train from $29, spring from $27',
              'The Polar Express: adults 13+ $59 to $109, children 2 to 12 $49 to $99, lap infants $10, by seat class and day. 2026 scenic trains: adults $37 to $69, children $27 to $69'),
             ('Paid parking at the depot; the railroad strongly suggests buying it with your reservation',
              'For The Polar Express, the overflow lot at 113 Portway Avenue with a shuttle; $7 if you prepay with your tickets. Paid parking at the depot for other trips'),
             ('A tractor tram helps guests from the train to The Fruit Company; layover paths are pavement and gravel',
              'Wheelchairs ride in Parlor only (27 inches wide at most, lift, no electric chairs); no accessible restroom on the train. A tractor tram helps at the layover'),
             ('Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.',
              'Fares and dates from the railroad&rsquo;s website and its booking calendar, checked December 8, 2026. Confirm before you go.')]:
    panel = one(panel, a, b)

# ================================================================ 1. Christmas
cal = []
for f in ('cal_2026-12.json', 'cal_2027-01.json'):
    d = json.load(open(os.path.join(D, f)))
    for w in d['calendar']['weeks']:
        for dd in w['days']:
            for a in dd['availabilities']:
                cal.append(a)
seen = set(); deps = []
for a in sorted(cal, key=lambda x: x['start_at']):
    if a['pk'] in seen: continue
    seen.add(a['pk']); deps.append(a)
TODAY = datetime.date(2026, 12, 8)
def tlabel(hm):
    h, m = int(hm[:2]), hm[3:5]
    ap = 'am' if h < 12 else 'pm'; h12 = h if h <= 12 else h - 12
    return f'{h12}{"" if m == "00" else ":" + m} {ap}'
bydate = {}
for a in deps:
    dt = datetime.date.fromisoformat(a['start_at'][:10])
    if dt <= TODAY: continue
    bydate.setdefault(dt, []).append(a)
TIERS = {'Value Pricing': 'v', 'Regular Pricing': 'r', 'Peak Pricing': 'p'}
rows = []
n_open = n_sold = 0
for dt, L in sorted(bydate.items()):
    chips = []
    for a in L:
        t = tlabel(a['start_at'][11:16]); tier = TIERS[a['headline']]
        if a.get('is_sold_out') or not a.get('is_bookable'):
            n_sold += 1
            chips.append(f'<li><span class="mhr-dep__t mhr-dep__t--{tier} mhr-dep__t--out"><s>{t}</s><small>sold out</small></span></li>')
        else:
            n_open += 1
            u = f'https://fareharbor.com/embeds/book/mthoodrailroad/items/367826/availability/{a["pk"]}/book/{FHQ}'
            chips.append(f'<li><a class="mhr-dep__t mhr-dep__t--{tier}" href="{u}"{FHA} data-amx-book="polar-{dt.isoformat()}-{a["start_at"][11:13]}">{t}<small>{a["headline"].split()[0]}</small></a></li>')
    rows.append(f'<li class="mhr-dep__row"><p class="mhr-dep__d"><b>{dt.strftime("%a")}</b>{dt.strftime("%b %-d")}</p><ul class="mhr-dep__ts" role="list">{"".join(chips)}</ul></li>')
board = ('<div class="mhr-dep" id="departures"><h3 class="amx-h3">Every departure left, by day</h3>'
 '<ul class="mhr-dep__key" role="list"><li><i class="mhr-k mhr-k--v"></i>Value day, lowest fares</li><li><i class="mhr-k mhr-k--r"></i>Regular</li><li><i class="mhr-k mhr-k--p"></i>Peak, highest fares</li></ul>'
 '<ol class="mhr-dep__list" role="list">' + ''.join(rows) + '</ol>'
 f'<p class="amx-note">Read from the railroad&rsquo;s booking calendar on December 8, 2026: {n_open} departures still taking bookings and {n_sold} sold out, from December 9 to January 2. Tap a time to choose seats for that train. The ride is the same on every departure; only the fare changes. There are no trains on December 13, 14, 20, 25 or 27, or on January 1. Seats left unsold are offered at the depot on the day, first come, first served.</p></div>')

SEATS = [('VIP', '$89 to $109', '$79 to $99', 'A booth with a table for four, a snack and drink, and a ceramic Polar Express mug to keep.'),
         ('Premium', '$79 to $99', '$69 to $89', 'Comfy family-facing seats at a bistro tabletop, with a Polar Express tumbler for each rider.'),
         ('Parlor', '$69 to $89', '$59 to $79', 'Chairs around a table for four. The only class that can take a wheelchair.'),
         ('Standard', '$59 to $79', '$49 to $69', 'A bench booth with no table. Same show, same cocoa, same Santa.')]
seats = ('<div class="mhr-seat" id="seats"><h3 class="amx-h3">Pick your car for the North Pole</h3><ul class="mhr-seat__g" role="list">'
 + ''.join(f'<li><h4>{n}</h4><p class="mhr-seat__f"><span>Adult 13+</span><b>{a}</b></p><p class="mhr-seat__f"><span>Child 2 to 12</span><b>{c}</b></p><p>{t}</p></li>' for n, a, c, t in SEATS)
 + '</ul><p class="amx-note">Each range runs from a Value day to a Peak day; on a Regular day you pay the middle, such as $69 for a Standard adult and $59 for a child. FareHarbor adds booking fees at checkout (a $69 seat showed $73.14). Babies under 2 ride on a lap for $10. Seats are sold one by one and assigned by the railroad, so book in fours if you want a table to yourselves, or put the other family&rsquo;s name in the booking comments to sit together.</p></div>')

xmas = ('<section class="rtt-mp-sec amx amx-trips amx-xmas" id="christmas" aria-labelledby="mhr-xmas-h"><h2 id="mhr-xmas-h">The Polar Express leaves from Hood River</h2>'
 '<p>This is the railroad&rsquo;s big season, and in 2026 the event won the Polar Bell Award for Best Brand Experience. Families come in pajamas, gather in the depot for a welcome show before boarding, and then ride about an hour and a half round trip toward a North Pole that, in the railroad&rsquo;s words, only Christmas magic could reach so fast. The cast pours hot cocoa and hands out a cookie while Chris Van Allsburg&rsquo;s story is read aloud. On the return leg Santa and his elves walk the aisles and give every child the first gift of Christmas, a silver bell from the sleigh. Music and the characters from the book keep the cars busy all the way back.</p>'
 + fig('134vjuwxnrh82tovz9nib3x5hj4g2s', 1200, 1200, 'The Hood River depot at night with a lit Christmas tree on the platform and the train trimmed in lights', 'The depot on a Polar Express night.')
 + '<p>Out in the valley, the railroad dresses Storybook Glade, a Victorian homestead next to The Fruit Company and Mt. Hood Winery, as Santa&rsquo;s house for the season. The house has more than 60 fruit trees and one of the oldest walnut trees in the area, and the rest of the year it is a vacation rental that sleeps ten.</p>'
 '<div class="amx-trip__act">'
 f'<a class="amx-btn amx-btn--go" href="{FH_ITEM}"{FHA} data-amx-book="polar">See seats on the booking calendar{SR}</a>'
 f'<a class="amx-btn" href="{RIDE}">Our Hood River Polar Express guide</a></div>'
 + board + seats +
 '<h3 class="amx-h3">The night itself</h3><ul class="amx-dos" role="list">'
 '<li><b>Go to 113 Portway Avenue, not the depot.</b> Every Polar Express guest parks at the overflow lot there and rides a shuttle to the station. Prepaying parking with your tickets costs $7 and comes with a pass to print for the windshield. There is a marked area for disabled parking.</li>'
 '<li><b>Arrive 45 minutes to an hour early.</b> You need time to park, ride the shuttle, collect tickets at the Will Call window (it opens one hour before the first departure of the day; tickets are never mailed) and catch the pre-show. Two gift shops and vendor carts are open: Kailea Coffee Company and Solstice Wood Fire Pizza.</li>'
 '<li><b>Dress for a cold platform.</b> You wait outdoors to board and step off onto an unheated platform. Pajamas are the tradition, but the railroad asks for sturdy closed-toe shoes, so no slippers or sandals. A camera with a flash helps on the evening trains.</li>'
 '<li><b>Food.</b> Cocoa and a cookie are included. You may bring your own snacks and drinks, and the cocoa and cookies can contain allergens, so pack a safe treat if you need one. No alcohol is sold or allowed anywhere at the event. At checkout you can also pre-order a train-themed gift basket from The Fruit Company.</li>'
 '<li><b>No refunds.</b> Holiday tickets cannot be cancelled. The optional Cancellation+ cover lets you cancel up to 24 hours before departure for a refund minus service fees; reschedules need at least four days&rsquo; notice and carry a fee. The train runs in rain or snow; if it cannot run, you get a refund or a new date.</li>'
 '<li><b>Restrooms.</b> There are a few on board, and staff may walk a child to one during a pause in the show.</li></ul>'
 f'<p class="amx-note">Fares and policies from {ext(M + "/train-rides/polar-express-christmas-train/", "the railroad&rsquo;s Polar Express page")} and departures from its FareHarbor calendar, checked December 8, 2026. Our Christmas train pages, including <a href="/christmas-train-rides/oregon">Christmas train rides in Oregon</a>, list other holiday trains in the state.</p>'
 '</section>')

# ================================================================ 2. History and the line
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="mhr-story-h"><h2 id="mhr-story-h">Built for logs, kept for fruit</h2>'
 '<p>The railroad started as a timber road. The Oregon Lumber Company built it out of Hood River, opening freight service to Dee in 1906 and to Parkdale in 1909, to bring lumber down to the main line along the Columbia. As the forests were cut, the valley turned to orchards, and the same rails carried apples and pears from one of Oregon&rsquo;s great fruit growing valleys. Today it is a 22-mile short line, about 60 miles east of Portland, that still hands cars to the Union Pacific at Hood River.</p>'
 '<p>It is a working railroad, not only a tourist ride. Passenger excursions bring in most of the money now, but freight still moves for a few small shippers, several carloads a week; the railroad names Mt Hood Forest Products (lumber) and Dominguez Family Enterprises, maker of Juantonio&rsquo;s Chips, as customers. Its sidings can store about 50 freight cars year round, it is working on a transloading service, and it is seeking grants to rebuild more spurs, switches and sidings.</p>'
 '<p>The newest owner fits the line&rsquo;s second life. The railroad was recently acquired by The Fruit Company, the Hood River orchard and gift basket business, and the trains now lay over beside its 1940s fruit factory, one of the oldest buildings in Hood River, where part of the plant is a gift shop and heritage museum. The railroad&rsquo;s own crew still runs the trains and its customer care team answers the phone. On its website the railroad now promises &ldquo;better experiences under new management.&rdquo;</p>'
 '<p>Visitors keep it going by riding the trains, booking railbike trips and walking through the heritage museum during the layover.</p>'
 + fig('5wo8z14wu9bffhuwh5bda1y49d4its', 1600, 1069, 'Red locomotive No. 4101 leading the passenger train toward the camera between tall evergreens', 'Locomotive No. 4101 at the head of the train.')
 + '</section>')
only = block(O, '<aside class="rtt-mp-unique rtt-rv"').replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')

line = ('<section class="rtt-mp-sec amx" id="the-line" aria-labelledby="mhr-line-h"><h2 id="mhr-line-h">Twenty-two miles, one switchback</h2>'
 '<p>The scenic trains leave the depot at 110 Railroad Avenue and head south. Leaving the valley floor, they cross and then follow about three miles of the lower main fork of the Hood River on a 3% grade, steep for a railroad. To gain height the line uses a switchback: the train runs past a junction, stops, and backs up the next leg, a piece of old mountain railroading of which only five remain in the United States. Through gaps in the trees you get peek-a-boo views of Mt. Hood, Oregon&rsquo;s tallest peak, if the clouds allow.</p>'
 '<p>The run up the valley takes about 45 minutes. The trains then lay over for 45 minutes to an hour at Pine Grove, by The Fruit Company, where paths are a mix of pavement and gravel: a short walk to The Fruit Company&rsquo;s gift shop and heritage museum, a slightly longer one across gravel to Mt. Hood Winery, and a tractor tram for anyone who needs help to The Fruit Company&rsquo;s door. Then it is 45 minutes back down to Hood River, so plan on two and a half to three hours in all. Return times can vary.</p>'
 + fig('cgovzf8yob8wf1m9wj39nl5ge80xdp', 1400, 748, 'The red and teal passenger train crossing a steel truss bridge over the rocky Hood River', 'Crossing the Hood River.')
 + '</section>')
dm = block(O, '<div class="rtt-mp-dm">')
dm_aside = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss on the Mount Hood Railroad">' + dm + '</aside>'
video = block(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="video">')
video = one(video, '<p>This short video from the railroad shows its scenic train. It is a fun preview to watch with kids before your trip up the valley.</p>',
            '<p>The railroad posted this clip of its scenic train on its own YouTube channel. It shows the river, the orchards and the cars, a good preview for a child the night before.</p>')
gallery = block(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">')

# ================================================================ 3. The rest of the year
SEASONS = [('polar-2027', 'The Polar Express 2027', True), ('spring', 'Spring Train (blossoms)', False), ('summer', 'Summer Train', True), ('fall', 'Fall Train and Oktoberfest', False), ('railbikes', 'Railbikes', False)]
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="mhr-year-h"><h2 id="mhr-year-h">Spring blossoms to fall harvest</h2>'
 '<p>Outside December the railroad runs one scenic round trip up the valley, dressed for the season, plus a few ways to see the same country without a train ticket. None of these is on sale yet for 2027; the railroad&rsquo;s pages say to check back. Here is how the 2026 year ran:</p>'
 '<ul class="amx-cal" role="list">'
 '<li><b>Spring Train</b><span>Select days in April and May, Thursday to Saturday at 11:30 am, timed for the orchards in blossom. An Easter train with an optional egg hunt is planned; its 2027 date is not set.</span></li>'
 '<li><b>Summer Train</b><span>Select days from late May to early September, Wednesday to Saturday at 11:30 am. Its theme is a taste of the Fruit Loop, the farm stand route through the valley.</span></li>'
 '<li><b>Fall Train</b><span>September and October, Tuesday, Thursday, Friday and Saturday, for autumn color. The railroad says it was picked as one of the ten best fall foliage train rides in the country. An Oktoberfest edition ran October 2 and 3, 2026, for $15 more per ticket.</span></li>'
 '<li><b>Fruit Valley Trolley</b><span>Late May to early September: a Gray Line open-air trolley one way and the train the other, with stops at Panorama Point (Mt. Adams to the north, Mt. Hood to the south), Hope Ranch Lavender Farm, The Fruit Company and Mt. Hood Winery. The 10:30 am booking starts on the trolley; the 11:30 am booking starts on the train.</span></li>'
 '<li><b>Railbikes</b><span>April to October, sold as Hood River Railbikes: electric-assisted two-person railbikes on the railroad&rsquo;s track, about 2.4 hours, at 8:15 am, noon, 3 pm and 6 pm. Solo riders must be 16 or older, and a safety briefing starts 20 minutes before departure; miss it and you cannot ride.</span></li>'
 '<li><b>On foot and by tram</b><span>The Fruit Company Tour (May to October, 9 am, 90 minutes, all ages) rides a tractor-pulled tram through an orchard and goes behind the scenes of the gift basket plant at 2900 Van Horn Drive, with free parking shared with the winery. E-bike rentals for the town, the orchards or the Mosier tunnels run from 9 am to 3:45 pm.</span></li></ul>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Mount Hood Railroad scenic train fares in 2026, per person, checked December 8, 2026</caption><thead><tr><th scope="col">Car</th><th scope="col">Spring, summer adult</th><th scope="col">Child 2 to 12</th><th scope="col">Fall adult</th><th scope="col">What comes with it</th></tr></thead><tbody>'
 '<tr><th scope="row">VIP</th><td>$67</td><td>$67</td><td>$69</td><td>Booth with a table for four, Lounge Car bar access, snack and drink. Fall child $69</td></tr>'
 '<tr><th scope="row">Premium</th><td>$57</td><td>$47</td><td>$59</td><td>Booth with a table for four and drink service. Fall child $49</td></tr>'
 '<tr><th scope="row">Parlor</th><td>$47</td><td>$37</td><td>$49</td><td>Chairs at a table for four with drink service; room for two wheelchairs. Fall child $39</td></tr>'
 '<tr><th scope="row">Standard</th><td>$37</td><td>$27</td><td>$39</td><td>Bench booth, no table. Fall child $29</td></tr>'
 '</tbody></table></div>'
 '<p>On the scenic trains babies under 2 ride free on a lap. Other 2026 prices: Fruit Valley Trolley $64 for ages 13 and up and $40 for ages 2 to 12, railbikes $199 per two-person bike, The Fruit Company Tour $49, e-bikes from $75. Groups of 25 or more paying together can ask about a discount on the spring, summer and fall trains, never on Easter or Christmas trains.</p>'
 '<p>Lunch can be ordered the day before for select scenic trips: boxed sandwiches such as ham and Swiss, a grinder or turkey ($18.99 in 2026), picked up when the train stops at The Fruit Company and eaten at the picnic tables or on the ride back. For a wine tasting at the winery during the layover, the VIP Pass add-on gives priority service, a souvenir glass and a coupon for a later visit; otherwise the Lounge Car sells beer and wine.</p>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="amx-alert-h"><h3 id="amx-alert-h">Hear when 2027 seats open</h3><p>The scenic seasons and next year&rsquo;s Polar Express go on sale months apart. Tick what you would ride and we will send one note when the railroad opens booking.</p>'
 '<fieldset><legend class="rtt-sr">Trips to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me first</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, not the Mount Hood Railroad, and only for the trips you picked. Unsubscribe in one click. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ================================================================ 4. Kids, before you go
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="mhr-kids-h"><h2 id="mhr-kids-h">Which seat for which kid</h2>'
 '<ul class="amx-age" role="list"><li><b>Under 2</b><span>A $10 lap ticket on The Polar Express, free on a lap on the scenic trains. Everyone needs a ticket, babies included, so add the lap infant when you book.</span></li>'
 '<li><b>2 to 12</b><span>Child fares and their own seat. The Polar Express is about 90 minutes with the welcome show, short enough for a preschooler; the bell from Santa is the part they remember. On the scenic trips, 45 minutes each way with a run-around at the orchards in between.</span></li>'
 '<li><b>13 and up</b><span>Adult fares. Older kids like the switchback, the bridge over the river and, from April to October, a railbike ride on the same rails (16 or older to ride solo).</span></li></ul>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Strollers.</b> Layover paths are pavement and gravel, so a sturdy stroller or a carrier beats a small umbrella stroller.</li>'
 '<li><b>Tables for families of four.</b> VIP, Premium and Parlor seat four at a table; a family of three may share with strangers.</li>'
 '<li><b>Picnics are welcome.</b> Bring your own food and drinks on any trip; outside alcohol is never allowed.</li></ul></section>')

before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="mhr-before-h"><h2 id="mhr-before-h">Before you leave Portland</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Getting there.</b> Take exit 63 off I-84 from either direction, cross the Hood River Bridge if you come along Highway 14 on the Washington side, or come up from the south on Highway 35. In 2026 the railroad warned of construction on eastbound I-84 from the Portland area, near Bonneville Dam; leave early, check traffic and weather, and use Highway 14 if the interstate is jammed.</li>'
 '<li><b>Check the GPS.</b> Mt. Angel, another Oregon town, has a similar street address. The depot is 110 Railroad Avenue, Hood River, OR 97031.</li>'
 '<li><b>Buying tickets.</b> Online, by phone at (541) 387-4000, or at the depot if seats remain. Seats are pre-assigned and printed on your boarding pass; tell the railroad if friends on another booking want to sit with you. Visa, Mastercard, American Express and Discover are accepted.</li>'
 '<li><b>Wheelchairs and walkers.</b> Parlor is the only class with wheelchair space: 27 inches wide at most, with a lift, and electric chairs cannot be loaded or stored. Riders must be able to walk or pivot from the chair to a seat, and wheelchairs do not fit through the train&rsquo;s restroom doors (accessible restrooms are on the grounds). Note walkers or other boarding help in the booking comments, or call to book.</li>'
 '<li><b>No pets, no weapons.</b> Bringing a pet can mean a $100 fine and not being allowed back aboard after the Pine Grove layover. Weapons, including licensed handguns and knives, stay in the car.</li>'
 '<li><b>Cancellations on scenic trains.</b> Trip Protection, bought when you book, lets you cancel up to 24 hours ahead for a cash refund minus service fees; inside 24 hours there are no refunds or reschedules.</li>'
 '<li><b>Gift certificates.</b> Any amount, good for a year, mailed the same day or bought online under Gift Cards.</li>'
 '<li><b>Staying over.</b> The railroad points to the Hood River Hotel downtown, on the National Register of Historic Places, and to Storybook Glade in the orchards.</li></ul>'
 + panel + '</section>')

near = block(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">')
near = one(near, '<h2 id="nearby">Other rail stops toward Portland</h2><p>The <a href="/museums/chelatchie-prairie-railroad-yacolt-washington">Chelatchie Prairie Railroad</a> in Yacolt, Washington, is about 45 miles away.',
           '<h2 id="nearby">Other rail stops toward Portland</h2><p>Across the river and west, the <a href="/museums/chelatchie-prairie-railroad-yacolt-washington">Chelatchie Prairie Railroad</a> in Yacolt, Washington, is about 45 miles away.')

CH = ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
share = ('<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip>'
 f'<img src="{S}jdrimjwilqvd7zaucv2jb57jpwqomg" alt="A Mount Hood Railroad train in green fields with snowy Mt. Hood behind" width="1600" height="963" loading="lazy" decoding="async">'
 '<div><h2 id="amx-share-h">Planning a Gorge trip with someone?</h2><p>Send them the Polar Express departures, the overflow lot address and the seat classes in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + CH + '</div></div></aside>')

more = block(O, '<div class="rtt-route-more">')
claim = block(O, '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">')
src = block(O, '<details class="rtt-post__box rtt-mu-src">')
src = one(src, '</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (M + '/train-rides/polar-express-christmas-train/', 'The Polar Express Train Ride page and FAQ'), (M + '/freight/', 'Freight page (history, customers)'),
    (M + '/about/', 'About the railroad and passenger information'), (M + '/train-rides/hood-river-summer-train/', 'Summer Train'),
    (M + '/train-rides/harvest-train/', 'Fall Train'), (M + '/train-rides/spring-train/', 'Spring Train'), (M + '/fruit-valley-trolley/', 'Fruit Valley Trolley'),
    (M + '/railbikes/', 'Railbikes'), (M + '/food/', 'Food orders'), (M + '/about/things-to-do-mt-hood/', 'Things to do, food and lodging'),
    ('https://fareharbor.com/embeds/book/mthoodrailroad/items/367826/calendar/2026/12/?full-items=yes&amp;flow=no', 'FareHarbor booking calendar')]) + '</ul>')
src = one(src, 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.',
          'Facts come from the railroad&rsquo;s own website, its FareHarbor booking pages and its social pages. The railroad reviewed this guide in October 2026; dates, departures and fares were rechecked December 8, 2026. Photos are the railroad&rsquo;s own.')

FAQ = [
 ('When does the Mount Hood Railroad Polar Express run in 2026?', 'On select days from November 20, 2026, to January 2, 2027. From December 9 the remaining dates are December 9 to 12, 15 to 19, 21 to 24, 26 and 28 to 31, and January 2, with departures between 10 am and 6:30 pm depending on the day. There are no trains on Christmas Day or New Year&rsquo;s Day.'),
 ('How much are Polar Express tickets in Hood River?', 'Adults 13 and up pay $59 to $79 in Standard, $69 to $89 in Parlor, $79 to $99 in Premium and $89 to $109 in VIP. Children 2 to 12 pay $49 to $69, $59 to $79, $69 to $89 and $79 to $99. The price depends on whether the date is a Value, Regular or Peak day, and babies under 2 ride on a lap for $10. Booking fees are added at checkout.'),
 ('Where do you park for the Polar Express in Hood River?', 'At the overflow lot at 113 Portway Avenue, Hood River, where a shuttle takes you to the depot. The railroad asks every Polar Express guest to go straight there. Parking is $7 if you prepay it with your tickets, and your confirmation email has a pass to print for the windshield.'),
 ('How long is the Mount Hood Railroad Polar Express?', 'About 90 minutes round trip, plus the welcome in the depot before boarding. The railroad asks you to arrive 45 to 60 minutes before departure to park, ride the shuttle, collect tickets at Will Call and see the pre-show.'),
 ('What happens on the Polar Express train ride?', 'Elves and the conductor welcome pajama-clad passengers, the cast serves hot cocoa and a cookie and reads the story, and on the return trip Santa and his elves board to greet each child and give the first gift of Christmas, a silver bell from Santa&rsquo;s sleigh. Music and characters from the book fill the rest of the ride.'),
 ('Is there a Mount Hood Railroad Polar Express promo code or discount?', 'The railroad does not post a promo code or standing discount. The cheapest way to ride is a Value day in Standard seats, $59 for adults and $49 for children. Group discounts for 25 or more apply only to the spring, summer and fall trains, not to Christmas trains. Its lodging page offers code HOODRAIL22 for 10% off a stay at the Hood River Hotel.'),
 ('Can I get a refund on Polar Express tickets?', 'Not from the railroad: holiday tickets are non-refundable. If you add Cancellation+ at checkout, you can cancel at least 24 hours before departure for a full refund minus service fees. Reschedules need four days&rsquo; notice and carry a fee. The train runs in rain or snow; if it cannot run, you are offered a refund or another date.'),
 ('Is the Mount Hood Railroad wheelchair accessible?', 'Partly. Parlor is the only class that takes wheelchairs, up to 27 inches wide, using a lift; electric wheelchairs cannot be loaded or stored, riders must be able to transfer to a seat, and the train&rsquo;s restrooms are too narrow for wheelchairs. Call (541) 387-4000 to book and explain what you need.'),
 ('Do babies need a ticket on the Mount Hood Railroad?', 'Yes, everyone needs a ticket. On The Polar Express a child under 2 rides on a lap for $10; on the scenic trains lap infants ride free but should still be added to the booking. Children 2 to 12 need their own seat at the child fare.'),
 ('What is the Mount Hood Railroad Christmas train to Santa&rsquo;s house?', 'During the holidays the railroad turns Storybook Glade, a Victorian homestead next to The Fruit Company and Mt. Hood Winery, into Santa&rsquo;s house for its Christmas train. Families searching for the Mount Hood Christmas train are usually looking for The Polar Express Train Ride from the Hood River depot.'),
 ('Is there a Mount Hood Railroad dinner train?', 'Not on the current schedule. The scenic trains offer boxed sandwiches ordered a day ahead and picked up at The Fruit Company layover, VIP seats include a snack and drink, and the Lounge Car sells beer and wine. The Polar Express serves cocoa and a cookie, and you may bring your own snacks.'),
 ('What is the Mount Hood Railroad schedule outside Christmas?', 'In 2026 the Spring Train ran select days in April and May, Thursday to Saturday at 11:30 am; the Summer Train late May to early September, Wednesday to Saturday at 11:30 am; and the Fall Train in September and October on Tuesday, Thursday, Friday and Saturday. Each takes about 2.5 to 3 hours with a layover. 2027 dates are not posted yet.'),
 ('How much are Mount Hood Railroad scenic train tickets?', 'In 2026 spring and summer adult fares were $37 Standard, $47 Parlor, $57 Premium and $67 VIP, with child fares from $27 to $67. The fall train was $2 more per seat class: $39 to $69 for adults and $29 to $69 for children.'),
 ('What are the Mount Hood Railroad railbikes?', 'Electric-assisted two-person railbikes that ride the railroad&rsquo;s own track through the Hood River Valley from April to October, about 2.4 hours, for $199 per bike in 2026. Departures were 8:15 am, noon, 3 pm and 6 pm, and the safety briefing 20 minutes before is mandatory. Solo riders must be 16 or older.'),
 ('Can you see Mt. Hood from the train?', 'Yes, in glimpses. The railroad describes peek-a-boo views of Mt. Hood, Oregon&rsquo;s tallest peak, as the scenic train climbs out of the valley floor. Clouds decide how much you see, so a clear day is best. On The Polar Express everyone stays inside the cars for the whole trip.'),
 ('How old is the Mount Hood Railroad?', 'The Oregon Lumber Company opened it to Dee in 1906 and to Parkdale in 1909 to haul lumber, and fruit traffic followed. It is a 22-mile short line that interchanges with the Union Pacific at Hood River and still carries a few carloads of freight a week. It was recently bought by The Fruit Company of Hood River.'),
 ('What is the Fruit Valley Trolley?', 'A combo trip offered late May to early September: a Gray Line trolley through the valley one way and the Mount Hood Railroad train the other, with stops at Panorama Point, Hope Ranch Lavender Farm, The Fruit Company and Mt. Hood Winery. In 2026 it was $64 for ages 13 and up and $40 for ages 2 to 12.'),
 ('How do I contact the Mount Hood Railroad?', 'Call (541) 387-4000 or email customercare@mthoodrailroad.com. The contact form on mthoodrr.com routes messages to customer service, marketing, media or travel industry sales; email replies usually take two to three business days, so call for anything urgent.'),
]
faq = f'<h2 id="faq">Mount Hood Railroad: <em>{len(FAQ)} questions before you ride</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'The Polar Express'), ('departures', 'Departures left'), ('seats', 'Seat classes and fares'), ('story', 'History of the line'),
    ('the-line', 'The route and switchback'), ('video', 'Video'), ('photos', 'Photos'), ('year', 'Spring, summer and fall'),
    ('kids', 'Which seat for which kid'), ('before', 'Before you go'), ('nearby', 'Nearby train museums'), ('faq', 'Questions')]) + '</ol></nav>'
kidcta = block(O, '<div class="rtt-mp-kidcta">')

# ================================================================ structured data
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
LEDE = 'The Mount Hood Railroad, a 22-mile Hood River short line built by the Oregon Lumber Company in 1906, runs The Polar Express Train Ride each holiday season and scenic trains up the orchard valley from spring to fall.'
ld['@graph'] = [n for n in ld['@graph'] if n.get('@type') != 'Event']
FARE_OFFERS = [{"@type": "Offer", "name": f"{n} {who}", "priceCurrency": "USD", "url": M + "/train-rides/polar-express-christmas-train/",
                "priceSpecification": {"@type": "PriceSpecification", "minPrice": int(r.split(' to ')[0][1:]), "maxPrice": int(r.split(' to ')[1][1:]), "priceCurrency": "USD"}, "availability": "https://schema.org/InStock"}
               for n, a, c, _ in SEATS for who, r in (('adult 13+', a), ('child 2 to 12', c))]
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'Museum' in ts:
        n['description'] = LEDE
        n['telephone'] = '+1-541-387-4000'; n['email'] = 'customercare@mthoodrailroad.com'
        n['priceRange'] = '$10 to $109'; n['currenciesAccepted'] = 'USD'; n['paymentAccepted'] = 'Visa, MasterCard, American Express, Discover'; n['isAccessibleForFree'] = False
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "description": "The Polar Express Train Ride on select days; departures between 10:00 and 18:30", "opens": "10:00", "closes": "20:00", "validFrom": "2026-11-20", "validThrough": "2027-01-02"},
            {"@type": "OpeningHoursSpecification", "opens": "00:00", "closes": "00:00", "validFrom": "2026-12-25", "validThrough": "2026-12-25", "description": "No trains on Christmas Day"}]
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": k, "value": v} for k, v in [
            ("The Polar Express 2026 fares", "Adults 13+: Standard $59 to $79, Parlor $69 to $89, Premium $79 to $99, VIP $89 to $109. Children 2 to 12: $49 to $69, $59 to $79, $69 to $89, $79 to $99. Lap infants under 2 $10"),
            ("Polar Express parking", "Overflow lot at 113 Portway Avenue with shuttle; $7 prepaid"),
            ("Scenic train fares 2026", "Spring and summer adults $37 to $67, children $27 to $67; fall adults $39 to $69, children $29 to $69"),
            ("Railbikes 2026", "$199 per two-person bike, about 2.4 hours, April to October"),
            ("Line", "22-mile short line, Oregon Lumber Company, to Dee 1906 and Parkdale 1909; one of five U.S. switchbacks; 3% grade"),
            ("Owner", "The Fruit Company, Hood River")]]
        n['amenityFeature'] = [{"@type": "LocationFeatureSpecification", "name": x, "value": True} for x in ["Wheelchair seating in Parlor class with lift", "Gift shops at the depot", "Lounge Car bar on scenic trains", "Tractor tram at the layover", "Disabled parking area"]]
        n['image'] = S + 'jdrimjwilqvd7zaucv2jb57jpwqomg'
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas > p", ".mhr-seat__g"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'; n['description'] = LEDE
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'].append({"@type": "TouristTrip", "@id": U + "#trip-polar-express", "name": "The Polar Express Train Ride on the Mount Hood Railroad",
    "description": "About 90 minutes round trip from the Hood River depot with hot cocoa, a cookie, the story read by the cast and Santa giving each child a sleigh bell; select days November 20, 2026 to January 2, 2027.",
    "touristType": "Families", "provider": {"@id": U + "#operator"}, "offers": FARE_OFFERS})
ld['@graph'].append({"@type": "TouristTrip", "@id": U + "#trip-scenic", "name": "Mount Hood Railroad scenic train to Pine Grove",
    "description": "Spring, summer and fall round trips from Hood River up the Hood River Valley on a 3% grade and a switchback, with a 45 to 60 minute layover at The Fruit Company; about 2.5 to 3 hours.",
    "touristType": "Families", "provider": {"@id": U + "#operator"},
    "offers": [{"@type": "Offer", "name": f"{c} adult, summer 2026", "price": p, "priceCurrency": "USD", "url": M + "/train-rides/hood-river-summer-train/"} for c, p in [("Standard", 37), ("Parlor", 47), ("Premium", 57), ("VIP", 67)]]})
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ================================================================ CSS / JS from A&M
CSS = open(AMS + 'amx.css').read()
FONT = open(AMS + 'font.html').read()
RCSS = open(AMS + 'repair.css').read().replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-mhr')
RCSS = re.sub(r'[^{}]*(rtt-s1|rtt-mp-rally|look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
assert not re.search('rtt-s1|rtt-mp-rally|look-inside', RCSS)
P = '.rtt-post.rtt-post.amx-page'
EXTRA = ('<style id="amx-mhr-css">'
 f'{P} figure.amx-ph{{margin:22px 0!important;padding:0!important}}'
 f'{P} figure.amx-ph img{{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}}'
 f'{P} figure.amx-ph figcaption{{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}}'
 f'{P} figure.amx-ph figcaption span{{display:inline-block;margin-left:4px;color:#8a7d70}}'
 f'{P} .amx-share img{{object-fit:cover}}'
 f'{P} .amx-trip__act{{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0 4px}}'
 f'{P} .mhr-dep{{margin:28px 0 8px;padding:18px;background:#f8f4ee;border:1.5px solid #e2d9cc}}'
 f'{P} .mhr-dep ol,{P} .mhr-dep ul{{list-style:none!important;margin:0!important;padding:0!important}}'
 f'{P} .mhr-dep li{{margin:0!important;padding:0!important}}'
 f'{P} .mhr-dep__key{{display:flex;flex-wrap:wrap;gap:6px 18px;margin:0 0 14px!important}}'
 f'{P} .mhr-dep__key li{{display:flex;align-items:center;gap:7px;font-size:14px}}'
 f'{P} .mhr-k{{display:inline-block;width:16px;height:16px}} {P} .mhr-k--v{{background:#1f3326}} {P} .mhr-k--r{{background:#b8862a}} {P} .mhr-k--p{{background:#8c1005}}'
 f'{P} .mhr-dep__row{{display:grid;grid-template-columns:86px minmax(0,1fr);gap:10px;align-items:center;padding:8px 0!important;border-top:1px solid #e2d9cc}}'
 f'{P} .mhr-dep__d{{margin:0!important;font:800 17px/1.1 "Archivo",sans-serif!important;font-stretch:72%!important;color:#231c19;text-transform:uppercase;letter-spacing:.02em}}'
 f'{P} .mhr-dep__d b{{display:block;font-size:12px;letter-spacing:.1em;color:#6b5f55}}'
 f'{P} .mhr-dep__ts{{display:flex;flex-wrap:wrap;gap:6px}}'
 f'{P} .mhr-dep__t{{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;min-width:74px;min-height:44px;padding:5px 9px;color:#fff!important;text-decoration:none!important;font:800 15px/1.05 "Archivo",sans-serif!important;font-stretch:72%!important;border:0!important}}'
 f'{P} .mhr-dep__t small{{font:600 10.5px/1.2 "Archivo",sans-serif!important;font-stretch:85%!important;letter-spacing:.06em;text-transform:uppercase;opacity:.85}}'
 f'{P} .mhr-dep__t--v{{background:#1f3326}} {P} .mhr-dep__t--r{{background:#b8862a}} {P} .mhr-dep__t--p{{background:#8c1005}}'
 f'{P} a.mhr-dep__t:hover,{P} a.mhr-dep__t:focus-visible{{filter:brightness(1.15);outline:3px solid #231c19;outline-offset:1px}}'
 f'{P} .mhr-dep__t--out{{background:#fff!important;color:#8a7d70!important;border:1.5px dashed #c9bcab!important}}'
 f'{P} .mhr-seat{{margin:28px 0 8px}}'
 f'{P} .mhr-seat__g{{list-style:none!important;margin:0!important;padding:0!important;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}}'
 f'{P} .mhr-seat__g>li{{margin:0!important;padding:16px!important;background:#fff;border:1.5px solid #e2d9cc;border-top:6px solid #8c1005}}'
 f'{P} .mhr-seat__g>li:nth-child(2){{border-top-color:#b8862a}} {P} .mhr-seat__g>li:nth-child(3){{border-top-color:#1f3326}} {P} .mhr-seat__g>li:nth-child(4){{border-top-color:#231c19}}'
 f'{P} .mhr-seat__g h4{{margin:0 0 10px!important;font:800 24px/1 "Archivo",sans-serif!important;font-stretch:72%!important;text-transform:uppercase;color:#231c19}}'
 f'{P} .mhr-seat__g p{{margin:0 0 8px!important;font-size:15px!important;line-height:1.45!important}}'
 f'{P} .mhr-seat__f{{display:flex;justify-content:space-between;gap:8px;border-bottom:1px dotted #c9bcab;padding-bottom:4px}}'
 f'{P} .mhr-seat__f span{{font-size:13px;color:#6b5f55}} {P} .mhr-seat__f b{{font:800 16px/1.2 "Archivo",sans-serif!important;font-stretch:72%!important;white-space:nowrap}}'
 '@media (max-width:820px){' f'{P} .mhr-seat__g{{grid-template-columns:repeat(2,minmax(0,1fr))}}' '}'
 '@media (max-width:480px){' f'{P} .mhr-dep{{padding:12px}} {P} .mhr-dep__row{{grid-template-columns:1fr;gap:6px}} {P} .mhr-dep__t{{min-width:66px}} {P} .mhr-seat__g{{grid-template-columns:1fr}}' '}'
 '</style>')
JS = open(AMS + 'amx.js').read()
NAMES = {k: l for k, l, _ in SEASONS}
JS = re.sub(r'NAMES=\{[^}]*\}', lambda m: 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Mount Hood Railroad: The Polar Express departures, seat classes and fares in Hood River'),
             ('"arkansas-missouri"', '"mount-hood"'), ('"amx-1"', '"amx-mhr-1"'), ('"ar-springdale"', '"or-hood-river"'),
             ('"Arkansas & Missouri Railroad"', '"Mount Hood Railroad"'), ('"Springdale"', '"Hood River"'), ('"Arkansas"', '"Oregon"'),
             ('"The trips, cars and fares for the A&M train: "', '"Polar Express departures, seat classes and the Hood River parking lot: "'),
             ('Pick at least one trip.', 'Tick at least one trip.')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

XL = O[O.index('<!-- rtt-crosslinks -->'):]
MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">'
NEW = (TOP + MAIN + toc + kidcta + xmas + story + only + line + dm_aside + video + gallery + year + kids + before + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail rtt-mp-adult">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-oregon"><span aria-hidden="true">&larr;</span> All train museums in Oregon</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + RCSS + EXTRA + JS + '\n' + XL.rstrip('\n'))
open(os.path.join(D, 'new.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', vis))
adult_html = NEW[len(TOP):].split('<script type="application/ld+json">')[0]
adult = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', adult_html)))
print('words', len(txt.split()), 'adult words', len(adult.split()), 'bytes', len(NEW), 'faq', len(FAQ), 'open', n_open, 'sold', n_sold)
print('bad in adult', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'Amazon', 'amazon', 'Bring Rally', 'rtt-s1'] if w in adult or w in adult_html])
print('banned', [k for k in ['rtt-look-inside', 'rtt-mp-rally', 'amazon.com', 'I ride a train in my book', 'rtt-free', 'Get the free coloring'] if k in NEW])
