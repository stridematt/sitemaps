# Cumbres & Toltec Scenic Railroad, Antonito CO: Dec 8 2026 upgrade into the A&M (amx) design under RULE MINUS ONE, ZERO and ONE.
# Not Museum Verified, no kids mode, no custom coloring book: flip book, Bring Rally along, Amazon card and the generic
# coloring box are dropped. Kept: crumb, meta, badges, highlights, glance, contact, action row (passport + share),
# don't miss, only here, nearby (intro fixed), more for train families, claim box, sources, cross-links, every fact.
# Told from the Colorado end of the line; the Chama page should tell the New Mexico end.
import json, re, glob, datetime, html as H
SLUG = 'cumbres-and-toltec-scenic-railroad-antonito-colorado'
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
SITE = 'https://cumbrestoltec.com/'
TAG = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
FHB = 'https://fareharbor.com/embeds/book/cumbrestoltec/items/'
def fh(path, label, cls='amx-btn', key=''):
    sep = '&amp;' if '?' in path else '?'
    return (f'<a class="{cls}" href="{FHB}{path}{sep}full-items=yes&amp;flow=no&amp;{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
            + (f' data-amx-book="{key}"' if key else '') + f'>{label}{NT}</a>')
I = {'santa': 581334, 'santad': 756341, 'aab': 512398, 'aat': 512482, 'lim': 512948, 'limd': 512966, 'limp': 744945, 'limo': 512969,
     'ow': 513144, 'dark': 661463, 'goose': 550143, 'chamasanta': 580730}
FS = 'https://cdn.filestackcontent.com/'
P_FALL = FS + 'resize=width:1600/eJ46D2T5StKpn1YHmPOr'       # 2048x1123 original
P_SNOW = FS + 'resize=width:1600/THWKPvlSFeLpHIavknew'       # 2560x1588 original
P_SANTA = FS + 'rotate=deg:exif/rRfwIYtIQGedI6xCBRdh'       # 533x800
P_VALLEY = FS + 'resize=width:1600/zFTwkJvMT6CTZnNsgnql'     # 1700x1275
P_ASPEN = FS + 'KNUXFMQCTKKSgIXlGtHL'                        # 960x960
P_COACH = FS + 'Ob6YzoLpRRm013A18xDq'                        # 800x530
P_OSIER = FS + 'rotate=deg:exif/XSUTmYFbS7O6vDxQjAy8'       # 1200x626
def photo(src, w, h, alt, cap, credit='Cumbres &amp; Toltec Scenic Railroad'):
    return (f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')
XP = {'santa': '/christmas-train-rides/colorado/santas-holiday-express-antonito', 'chama': '/christmas-train-rides/new-mexico/santas-holiday-express-chama'}

# ---------- FareHarbor calendars read December 8, 2026 ----------
SL = {}
for pk in (I['santa'], I['santad']):
    for wk in json.load(open(W + f'fh/cal-{pk}.json'))['calendar']['weeks']:
        for d in wk['days']:
            if d['month'] != 'current': continue
            for a in d['availabilities']:
                SL.setdefault(pk, []).append((a['start_at'][:10], a['start_at'][11:16], a['pk'], bool(a['is_sold_out']), bool(a['is_bookable'])))
def tlabel(t):
    h, m = int(t[:2]), t[3:]
    return f'{h % 12 or 12}' + ('' if m == '00' else ':' + m) + (' am' if h < 12 else ' pm')
def chips(key):
    out = {}
    for d, t, apk, sold, ok in sorted(SL[I[key]]):
        if ok:
            c = fh(f'{I[key]}/availability/{apk}/book/', tlabel(t), 'amx-chip ctx-open', f'{key}-{d[5:]}-{t[:2]}')
        elif sold:
            c = f'<span class="ctx-s ctx-full"><s>{tlabel(t)}</s><span class="rtt-sr"> sold out</span></span>'
        else:
            c = f'<span class="ctx-s ctx-chk">{tlabel(t)}<span class="rtt-sr"> check the calendar</span></span>'
        out.setdefault(d, []).append(c)
    return out
CO, DE = chips('santa'), chips('santad')
nCo = sum(1 for x in SL[I['santa']] if x[4]); nDe = sum(1 for x in SL[I['santad']] if x[4])
assert nCo == 6 and nDe == 2, (nCo, nDe)
def dlabel(d):
    t = datetime.date.fromisoformat(d); return t.strftime('%A, %B ') + str(t.day)
board = '<ul class="amx-cal ctx-board" role="list">' + ''.join(
    f'<li><b>{dlabel(d)}</b><span><span class="ctx-row"><i class="ctx-k">Coach</i>{"".join(CO[d])}</span><span class="ctx-row"><i class="ctx-k">Deluxe</i>{"".join(DE.get(d, []))}</span></span></li>' for d in sorted(CO)) + '</ul>'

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
for piece in (hl, glance, contact, dm, only, more, claim, near, prow):
    assert 'coloring' not in piece.lower() and 'amazon' not in piece.lower()
assert contact.count('<div') == contact.count('</div>')

badges = re.sub(r'<span class="rtt-mu-tag rtt-mp-status">[^<]*</span>', '<span class="rtt-mu-tag rtt-mp-status">Santa&rsquo;s Holiday Express from Antonito December 12 and 13, 2026; steam season May 18 to October 17, 2027</span>', badges)
assert '2027' in badges
def gset(label, text):
    global glance
    new, n = re.subn(r'(<dt>' + label + r'</dt><dd>)[\s\S]*?(</dd>)', lambda m: m.group(1) + text + m.group(2), glance)
    assert n == 1, label; glance = new
gset('Hours', 'Antonito depot 7:30 am to 6 pm in the regular season; limited hours in the off-season, when email works best. Trains leave on time, so arrive 30 minutes ahead. All times are Mountain')
gset('Admission', 'No admission to walk the depot and yard. 2027 coach fares: Antonito Limited $99 adults 11 and up, $45 ages 6 to 10, $30 ages 2 to 5; All Aboard Antonito $135, $85 and $45; plus a 7% preservation fee. Under 2 free on a lap')
gset('Train rides', 'All Aboard Antonito (full line, train one way and motorcoach the other), Antonito Limited (round trip to Osier), Antonito One Way to Chama and Antonito to Cumbres (both by phone), and the Cumbres Express from the summit')
gset('Seasonal events', 'Santa&rsquo;s Holiday Express (Antonito December 12 and 13, Chama December 5 and 6, 2026), Dark Sky Train, Geology Train, dinner trains, Centennial State Limited, Oktoberfest Express and Galloping Goose No. 5 runs')
gset('Plan for', 'About 7 hours for the Antonito Limited, 7 hours 45 minutes to 8 hours 15 minutes for All Aboard Antonito, 6 hours 20 minutes one way to Chama; the Santa train is a short ride to Lava and back')
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
intro_old = near[near.index('<p>'):near.index('</p>') + 4]
near = one(near, intro_old, '<p>The <a href="/museums/cumbres-and-toltec-scenic-railroad-chama-new-mexico">Chama, New Mexico end of the Cumbres &amp; Toltec</a> is about 33 miles away as the crow flies but 48 miles and about an hour by road, over the state line on CO 17. For the other surviving Rio Grande narrow gauge line, the <a href="/museums/durango-and-silverton-narrow-gauge-railroad-colorado">Durango &amp; Silverton</a> is about 104 miles west. Heading east and north, the <a href="/museums/royal-gorge-route-railroad-ca-on-city-colorado">Royal Gorge Route Railroad</a> is about 103 miles and the <a href="/museums/pueblo-railway-museum-colorado">Pueblo Railway Museum</a> about 112. South toward Santa Fe, about 96 miles, are <a href="/museums/sky-railway-santa-fe-new-mexico">Sky Railway</a> and the Santa Fe Railway exhibits. Distances in the list are straight-line miles from the Antonito depot; see <a href="/museums/train-museums-colorado">every train museum in Colorado</a>.</p>')
for s in ['cumbres-and-toltec-scenic-railroad-chama-new-mexico', 'durango-and-silverton-narrow-gauge-railroad-colorado', 'royal-gorge-route-railroad-ca-on-city-colorado', 'pueblo-railway-museum-colorado', 'sky-railway-santa-fe-new-mexico', 'train-museums-colorado']:
    assert ('href="/museums/' + s + '"') in O, s

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = one(pre, 'Antonito, CO / Chama, NM, Colorado &middot; Updated October 19, 2026 &middot; 12 min read', 'Antonito, Colorado &middot; Updated December 8, 2026 &middot; 15 min read')
lede = ('<p class="rtt-post__lede">The Cumbres &amp; Toltec Scenic Railroad is a 64-mile narrow gauge steam railroad between Antonito, Colorado and Chama, New Mexico, jointly owned by both states and named a National Historic Landmark in 2012. '
        'From the Antonito depot on US 285 it climbs out of the San Luis Valley to Toltec Gorge and Cumbres Pass, and on December 12 and 13, 2026, its Santa&rsquo;s Holiday Express runs out to Lava and back.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
def trip(n, unit, title, when, body, btns, xm=False, fare=''):
    return (f'<li class="amx-trip{" amx-trip--xmas" if xm else ""}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p>' + (f'<p class="amx-trip__fare">{fare}</p>' if fare else '') + f'<div class="amx-trip__act">{btns}</div></div></li>')
LEG = '<p class="ctx-leg"><span class="amx-chip ctx-open">time</span> seats open, opens that train &middot; <span class="ctx-s ctx-full"><s>time</s></span> sold out in that class</p>'
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="ctx-xmas-h"><h2 id="ctx-xmas-h">Santa rides out to Lava</h2>
<p>In summer a ticket from Antonito buys most of a day. The December train is the opposite: one weekend, six departures, a short round trip from the depot across the winter San Luis Valley to Lava and back, with Santa on board. It is the cheapest way to ride this railroad all year, and the only time the Antonito end runs once the steam season is over.</p>
<ol class="amx-list" role="list">
{trip(6, 'trains', 'Santa&rsquo;s Holiday Express, Antonito', 'Saturday, December 12, 2026 at 1, 3 and 5 pm; Sunday, December 13 at 10 am, 1 and 3 pm; Antonito Depot, 5234 US Highway 285',
  'Santa comes through the cars so every child gets a moment with him and you get your photo. Each ticket includes hot chocolate, holiday treats and a candy cane. On Saturday the Community Choir of Conejos rides every departure, singing carols. Coach is the classic heritage car; Deluxe, new this year, adds upgraded seating and one drink ticket per guest (beer and wine for 21 and over with ID, two drinks at most). The railroad is also collecting unopened toys and canned food for local food pantries and children&rsquo;s charities, so bring something for the box.',
  fh(f'{I["santa"]}/calendar/2026/12/', 'Book a Coach seat', 'amx-btn amx-btn--go', 'santa') + fh(f'{I["santad"]}/calendar/2026/12/', 'Deluxe seats', 'amx-btn', 'santad') + f'<a class="amx-btn" href="{XP["santa"]}">Our Antonito Santa train guide</a>', True,
  'Coach $25 adults 11 and up, $15 ages 2 to 10. Deluxe $50 adults, $35 children. Under 2 ride free on a lap. FareHarbor adds its fees at checkout.')}
</ol>
<h3 class="amx-h3" id="santa-board">Every Antonito Santa departure, Coach and Deluxe</h3>
<p>This is what the railroad&rsquo;s booking calendar showed on the evening of December 8, 2026: Coach had seats on all six trains, while Deluxe was gone for all of Saturday and for Sunday at 3 pm, leaving {nDe} Deluxe departures. Tap a time to open that train.</p>
{LEG}
{board}
<div class="amx-depots"><div>{photo(P_SNOW, 1600, 993, "A black narrow gauge steam locomotive with a Christmas wreath on its smokebox, steam rising, beside a line of passenger cars on snowy ground under a clear blue sky", "Steam and a wreath in the snow, from the railroad&rsquo;s Antonito Santa train listing.")}</div>
<div><h3>Dress for a December platform</h3><p>Antonito sits on a high, open valley floor, and the railroad notes its coach cars are not heated, so bring a warm coat, a hat and gloves, plus sturdy closed-toe shoes for the yard. If you step into the open gondola car, wear eye protection against cinders; sunglasses or prescription glasses are fine, and the depot sells safety glasses. Collect tickets at the depot at least 30 minutes before your train, which leaves on schedule and cannot wait for late arrivals.</p>
<h3>Missed Chama&rsquo;s weekend?</h3><p>The New Mexico end ran its own Santa&rsquo;s Holiday Express from Chama to Dalton on December 5 and 6, so Antonito is the last Santa train on this railroad in 2026. Our <a href="{XP["chama"]}">Chama Santa train guide</a> keeps that one for next year, and the <a href="/blog/christmas-train-ride-colorado">Colorado Christmas train guide</a> lists every other Santa ride in the state.</p></div></div>
<p class="amx-note">Dates, times, inclusions and fares from the railroad&rsquo;s Antonito Santa&rsquo;s Holiday Express page; seat status from its FareHarbor booking calendar; both read December 8, 2026. Booking buttons open the railroad&rsquo;s own FareHarbor checkout, and Rally earns a small commission at no cost to you.</p></section>
'''

# ---------- 2. History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="ctx-story-h"><h2 id="ctx-story-h">Frozen in three-foot gauge</h2>
<p>The track out of Antonito was laid in 1880 as part of the Denver &amp; Rio Grande&rsquo;s San Juan Extension, built to reach the silver mines of the San Juan Mountains in southwestern Colorado. Like the rest of the Rio Grande in those years it was narrow gauge, three feet between the rails instead of the four feet, eight and a half inches that became standard across the country. Because its cars could not swap onto other railroads, the Rio Grande began converting to standard gauge in 1890.</p>
<p>The conversion never reached this line. When the Sherman Act was repealed in 1893 the silver market collapsed, and traffic over the San Juan Extension never again justified the work. The last big upgrades to track and equipment came in the 1920s; a natural gas boom after World War II gave the line a brief second life; by the 1960s trains had dwindled to a trickle. Being left alone is what saved it. Travel writers still note that the track, trestles and buildings look much as they did in the first half of the twentieth century.</p>
<ul class="amx-cal" role="list">
<li><b>1880</b><span>The San Juan Extension is built through Antonito, over Cumbres Pass and down to Chama.</span></li>
<li><b>1893</b><span>The silver crash stops any plan to widen the gauge.</span></li>
<li><b>1969</b><span>The Interstate Commerce Commission lets the Rio Grande abandon its last narrow gauge main line, ending steam in general freight service in the United States.</span></li>
<li><b>1970</b><span>Preservationists and civic leaders persuade Colorado and New Mexico to buy the most scenic 64 miles, Antonito to Chama, with nine steam locomotives, more than 130 freight and work cars and the Chama yard and shops, for $547,120.</span></li>
<li><b>1971</b><span>The Cumbres &amp; Toltec starts carrying tourists.</span></li>
<li><b>1974</b><span>Congress approves the interstate agreement behind the Cumbres &amp; Toltec Scenic Railroad Commission: four members, two from each state, named by the governors.</span></li>
<li><b>2008</b><span>Locomotive 489 joins the active roster after a thorough rebuild.</span></li>
<li><b>2012</b><span>The railroad is designated a National Historic Landmark.</span></li>
<li><b>2013</b><span>Locomotive 463 returns to service.</span></li>
<li><b>2016, 2019, 2020</b><span>USA Today 10Best readers vote it the top scenic train ride in the country.</span></li>
<li><b>2021</b><span>No. 489 starts the season as an oil burner.</span></li>
<li><b>2026</b><span>Lunch at Osier is taken over by From the Wagon, a chuckwagon outfit led by John &ldquo;Bit&rdquo; and Donna Pruitt.</span></li></ul>
<p>The two states still own the railroad together. The commission sets policy, and Cumbres Toltec Operating, a nonprofit company, runs the trains and manages the capital projects. Travel guides call it the highest and longest coal-fired, steam-operated narrow gauge railroad in America, and the railroad says Cumbres Pass, at 10,015 feet, is the highest pass reached by rail in the United States.</p>
{photo(P_FALL, 1600, 877, "A long train of red passenger cars behind a steam locomotive trailing smoke across a sagebrush valley lined with golden autumn aspens, with mountains behind", "Fall color on the Cumbres &amp; Toltec.")}
<p class="amx-note">History from the railroad&rsquo;s Cumbres &amp; Toltec History, Locomotives and Equipment, Dining and FAQ pages on cumbrestoltec.com, read December 8, 2026, and the facts on our earlier version of this page.</p></section>
<section class="rtt-mp-sec amx" id="route" aria-labelledby="ctx-route-h"><h2 id="ctx-route-h">From the San Luis Valley to the rim of the gorge</h2>
<p>Riders who start in Antonito get the line in its most dramatic order. The first miles cross flat sagebrush with the Rockies stretched along the horizon. Then come the hills, Ferguson&rsquo;s Trestle (named, the railroad says, for a man who was hanged there) and the climb onto a lava mesa left from the mountains&rsquo; volcanic past. Wide curves lead up into slender aspen forest that turns gold in fall. At Sublette, New Mexico, an abandoned railroad town still supplies water for the engines, and the state line keeps flipping under the wheels: eleven crossings in all, if the kids want something to count.</p>
<p>The big show is Toltec Gorge. The train inches along its rim, through the timber-braced Mud Tunnel, around Phantom Curve, named for a rock spire that throws a ghostly shadow, and through Rock Tunnel, where the view drops about 800 feet straight down to the Rio de los Pinos. Lunch is at the old townsite of Osier, 9,637 feet up, where everyone steps off for an hour. Riders going on toward the summit cross the 137-foot Cascade Creek Trestle, the highest on the line, swing around Tanglefoot Curve, a loop so tight the train seems folded in half, and reach the old section house at Cumbres Pass.</p>
<div class="amx-depots"><div>{photo(P_VALLEY, 1600, 1200, "A steam locomotive puffing dark smoke pulls a string of red and yellow cars through a broad green mountain valley under big white clouds", "High country between Osier and the pass.")}</div>
<div>{photo(P_ASPEN, 960, 960, "A black steam locomotive lettered Cumbres and Toltec with a red coach behind it, framed by yellow aspen leaves", "Aspen gold along the line.")}</div></div>
<dl class="amx-roster">
<div><dt><b>No. 484, 487 and 488</b><span>Coal burners</span></dt><dd>Three of the five engines in steam today, all fired with coal as the line always was.</dd></div>
<div><dt><b>No. 489</b><span>On the roster since 2008</span></dt><dd>Converted to burn oil before the 2021 season.</dd></div>
<div><dt><b>No. 463</b><span>Back in service in 2013</span></dt><dd>The fifth operating engine, a coal burner.</dd></div>
<div><dt><b>No. 483</b><span>On display at Chama</span></dt><dd>Not in operation; see it at the New Mexico end.</dd></div>
<div><dt><b>No. 315</b><span>Guest engine</span></dt><dd>A coal burner owned by the Durango Railroad Historical Society.</dd></div>
<div><dt><b>The open gondola</b><span>On every train</span></dt><dd>An open-air observation car anyone may visit for photos, wind and the sound of the engine working.</dd></div></dl>
<p>Before or after a ride, walk the Antonito yard on your own. Much of the railroad&rsquo;s rolling stock is on view there and at Chama, the depots hand out walking tour brochures, and the railroad&rsquo;s app maps the landmarks, trestles and tunnels along the route. Volunteer docents ride the trains too, explaining the geology, wildlife, legends and railroad history mile by mile.</p>
<p class="amx-note">Route details from the railroad&rsquo;s Scenic Highlights page and roster from its Locomotives and Equipment page, read December 8, 2026.</p></section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss on the Cumbres &amp; Toltec from Antonito">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="ctx-ways-h"><h2 id="ctx-ways-h">Four ways out of Antonito</h2>'
 '<p>The question at the Antonito depot is how far you want to go and how you want to get back. The line is too long to ride both ways in one day, so the full trip pairs the train with a motorcoach, while the Limited turns around at Osier. Every full-day trip includes the buffet lunch at Osier.</p><ol class="amx-list" role="list">'
 + trip(7, 'hours', 'Antonito Limited', 'Leaves Antonito 10 am, lunch at Osier 12:45 to 1:45 pm, back about 4:55 pm; May 18 to October 17, 2027',
        'Half the railroad, and the half many riders, the railroad says, find most striking for its geology and engineering: the sagebrush climb, Toltec Gorge, both tunnels and Phantom Curve, lunch at Osier, then the same sights in reverse. You finish where you parked, with no bus.',
        fh(f'{I["lim"]}/calendar/2027/05/', 'Antonito Limited dates', 'amx-btn amx-btn--go', 'lim'),
        fare='Coach 2027: adults 11 and up $99, ages 6 to 10 $45, ages 2 to 5 $30, under 2 free. Deluxe, Parlor and Parlor Observation cost more.')
 + trip(8, 'hours', 'All Aboard Antonito', 'Train then Bus: leaves 10 am, Chama 4:20 pm, bus back to Antonito about 5:45 pm. Bus then Train: bus 8:30 am, train from Chama 10 am, back about 4:45 pm. May 29 to October 17, 2027',
        'All 64 miles by steam with an hour on a motorcoach to close the loop, which is why the railroad calls it the trip for first-timers. Train then Bus starts with the gorge; Bus then Train puts you on the 4% climb out of Chama and saves the gorge for the ride home.',
        fh(f'{I["aat"]}/calendar/2027/05/', 'Train then Bus', 'amx-btn amx-btn--go', 'aat') + fh(f'{I["aab"]}/calendar/2027/05/', 'Bus then Train', 'amx-btn', 'aab'),
        fare='Coach 2027 (Train then Bus): adults $135, ages 6 to 10 $85, ages 2 to 5 $45.')
 + trip(6, 'hours 20', 'Antonito One Way and Antonito to Cumbres', 'One Way: 10 am to Chama at about 4:20 pm. Antonito to Cumbres ends at the summit. Both booked by phone at 1-888-286-2737',
        'Two trips with no ride home included. The One Way suits tour groups or a family with someone driving round to Chama; Antonito to Cumbres, a tour-group favorite, runs through the gorge to lunch at Osier and on to the 10,015-foot pass.',
        '<a class="amx-btn" href="tel:+18882862737">Call 1-888-286-2737</a>')
 + trip(10, 'thousand feet up', 'Cumbres Express', 'From Cumbres Pass, back by mid-afternoon',
        'The short option the railroad suggests for families or anyone pressed for time: board at the summit, ride the high country to Osier and back. It starts at the pass itself, not at the Antonito depot.',
        ext(SITE + 'cumbres-co/', 'Cumbres departures', 'amx-btn'))
 + '</ol>'
 + '<p>Special trains run on set dates with limited seats and tend to sell out: the <b>Dark Sky Train from Antonito</b>, which stops at Big Horn so riders can step off under the stars with tripods and binoculars; the <b>Geology Train</b>, a full day from Antonito for curious amateurs and working geologists alike; sunset dinner trains; the <b>Centennial State Limited</b>; the <b>Oktoberfest Express</b>; and rare outings of <b>Galloping Goose No. 5</b>, the railcar. The railroad posts each one on its Unique Rail Experiences page.</p>'
 + '<div class="amx-trip__act">' + ext(SITE + 'antonito-co/', 'Every Antonito trip', 'amx-btn') + ext(SITE + 'unique-rail-experiences/', 'Special trains', 'amx-btn') + '</div>'
 + photo(P_OSIER, 1200, 626, "A big timber-roofed dining hall full of train passengers eating at long tables, with windows looking out to the mountains", "Lunch hour at Osier Station.")
 + '<p>The Osier buffet is all you can eat: salad bar, soup, turkey, meatloaf, mashed potatoes, green beans, stuffing, cobblers, cakes and brownies, with iced tea and lemonade, and vegetarian, vegan and gluten-free choices. Call ahead with other dietary needs.</p>'
 + '<p class="amx-note">Itineraries and times from the railroad&rsquo;s Antonito and Excursions pages and FareHarbor trip descriptions; 2027 dates from its FareHarbor calendar; coach fares from FareHarbor checkout for May 29, 2027; menu from the Dining page; all read December 8, 2026.</p></section>\n')

rows = [('Antonito Limited, Coach', '$99', '$45', '$30', '2027; 10 am to about 4:55 pm'),
        ('All Aboard Antonito, Coach', '$135', '$85', '$45', 'Train then Bus, 2027'),
        ('Santa Express, Coach', '$25', '$15', '$15', 'Child fare covers ages 2 to 10'),
        ('Santa Express, Deluxe', '$50', '$35', '$35', 'One drink ticket each'),
        ('Infants under 2', 'Free', 'Free', 'Free', 'On a lap; buy a toddler seat to reserve one')]
fares = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="ctx-cars-h"><h2 id="ctx-cars-h">Coach, Deluxe or a Victorian parlor</h2>'
 '<p>Four classes ride most trains. <b>Coach</b> is padded bench seats in classic narrow gauge cars with windows that open, all ages welcome, snacks from the concession car. <b>Deluxe</b> is the family first class: cafe tables for two or four, at most 24 guests, an attendant, snacks, unlimited soft drinks and a notebook and pen set. <b>Parlor</b>, once called Premium, gives each of up to 20 guests a window seat of their own. <b>Parlor Observation</b>, once just Parlor, is the Victorian car with mahogany panels and the private rear platform at the tail of the train, for ages 21 and up. Everyone, in every class, may visit the open gondola.</p>'
 + '<div class="amx-tbl"><table><caption class="rtt-sr">Cumbres &amp; Toltec fares from Antonito as shown at FareHarbor checkout and on cumbrestoltec.com, read December 8, 2026</caption><thead><tr><th scope="col">Trip and class</th><th scope="col">Adult 11+</th><th scope="col">Child 6 to 10</th><th scope="col">Age 2 to 5</th><th scope="col">Notes</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td><td>{d}</td><td>{e}</td></tr>' for a, b, c, d, e in rows) + '</tbody></table></div>'
 + '<p>Each ticket carries a 7% Historic Preservation Fee, which is not refundable and pays for upkeep of a railroad more than 140 years old; FareHarbor showed an adult Antonito Limited coach seat at $111.87 with fees. Seats are assigned: Deluxe and Parlor buyers pick theirs, and Coach seats are assigned the night before and printed on your ticket. Changes are allowed up to 24 hours before departure for $6 a ticket; cancel 48 hours or more ahead and the refund keeps $18 per adult and $9 per child; inside 48 hours there is no refund.</p>'
 + '<p>Regular coach trips take discount codes: 5% for AAA or AARP members, 20% for active, retired and disabled military (up to two people), and 25% for Colorado Springs residents, a thank-you for that city&rsquo;s partnership with the railroad over locomotive No. 168. A Season Pass is sold for frequent riders of the daily excursions. Groups of 20 or more get special pricing in summer, and you can rent a caboose, reserve a coach or charter a whole train.</p>'
 + '<p class="amx-note">Fares from FareHarbor checkout (2027 Antonito Limited and All Aboard Antonito, coach, May 29, 2027) and the railroad&rsquo;s Santa page; policies from its FAQ, Class of Service and Specials and Discounts pages; all read December 8, 2026. Call 1-888-286-2737 to check a price before you plan around it.</p></section>\n')

ycal = [('December', 'Santa&rsquo;s Holiday Express: Chama December 5 and 6, Antonito December 12 and 13, 2026'),
        ('January to April', 'No passenger trains; the depots keep short hours and answer email'),
        ('May', 'First Antonito Limited of 2027 on May 18; All Aboard Antonito from May 29'),
        ('June to August', 'Daily excursions, wildflowers in the meadows at the pass and special trains such as the Dark Sky Train'),
        ('September and October', 'Aspen gold and the busiest weeks; 2027 trips run to October 17')]
opts = [('santa-2027', 'Santa&rsquo;s Holiday Express 2027', True), ('dark-sky', 'Dark Sky Train', False), ('geology', 'Geology Train', False),
        ('goose', 'Galloping Goose runs', False), ('fall', 'Fall color dates', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="ctx-year-h"><h2 id="ctx-year-h">Antonito&rsquo;s season, May to October</h2>
<p>This is a summer and fall railroad with one December weekend at each end. Outside those dates there are no passenger trains, so the yard is quiet until spring.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="ctx-alert-h"><h3 id="ctx-alert-h">Hear when Cumbres &amp; Toltec specials go on sale</h3><p>The regular 2027 trips are already bookable. The special trains and next year&rsquo;s Santa weekend are not. Tick the ones you care about and we will send one short note when each opens.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Notify me</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a family guide to train rides with no tie to the railroad. You get a note only for the trains you ticked, and one click takes you off the list.</p><p class="amx-alert__ok" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go ----------
kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="ctx-kids-h"><h2 id="ctx-kids-h">Which Antonito trip for which child</h2>
<ul class="amx-age" role="list"><li><b>Under 2</b><span>Free on a lap. The Santa train is the easy first ride; a seven-hour day is a lot for a baby, and strollers are not allowed on board, so bring a carrier.</span></li>
<li><b>2 to 5</b><span>Santa&rsquo;s Holiday Express, or the Cumbres Express from the summit if you are already in the high country. Toddlers can have their own seat at the $30 or $45 fare.</span></li>
<li><b>6 to 10</b><span>The Antonito Limited: tunnels, the gorge, the gondola and a buffet in the middle, and you are back at the car by five. Child fares cover ages 6 to 10.</span></li>
<li><b>11 and up</b><span>Adult fares start at 11. This is the age for All Aboard Antonito, the whole line and the bus ride back, or a special such as the Dark Sky Train.</span></li></ul>
<p>Kids may roam from car to car once the conductor has punched the tickets, as long as an adult goes with them and everyone holds on, because the cars can jerk. Restrooms are on the train, on the motorcoaches, at the depot and in the Osier dining hall. You may bring snacks and soft drinks; the concession car sells popcorn, chips, candy, pretzels, sodas, juice, coffee, tea and hot chocolate. A game for the ride: count the state line crossings (the railroad says eleven) and watch for deer, elk and bears.</p></section>
'''
MAP = 'https://www.google.com/maps/dir/?api=1&amp;destination=5234+US+Highway+285,+Antonito,+CO+81120'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="ctx-before-h"><h2 id="ctx-before-h">Antonito depot, US 285 and CO 17</h2>
<p>The depot sits where US Highway 285 meets Colorado Highway 17 on the south edge of Antonito, 28 miles south of Alamosa. Parking is free, and on round trips your car waits where you left it. Coming from far off, the railroad&rsquo;s drive table is a good guide.</p>
<div class="amx-depots"><div><h3>Drive times to Antonito</h3><ul class="amx-cal" role="list"><li><b>Alamosa</b><span>29 miles, about 30 minutes</span></li><li><b>Chama</b><span>48 miles, about an hour</span></li><li><b>Taos</b><span>62 miles, about 1 hour 5 minutes</span></li><li><b>Santa Fe</b><span>115 miles, about 2 hours 15 minutes</span></li><li><b>Colorado Springs</b><span>193 miles, about 3 hours</span></li><li><b>Albuquerque</b><span>180 miles, about 3 hours 30 minutes</span></li><li><b>Denver</b><span>259 miles, about 5 hours 15 minutes</span></li></ul></div>
<div><h3>Getting here</h3><p>5234 B US Highway 285, Antonito, CO 81120. The nearest big airports are Denver and Albuquerque, and you can connect from Denver to Alamosa. Watch for road work on the CDOT and NMDOT apps and allow time: trains and motorcoaches leave promptly. {ext(MAP, "Directions")}</p>
{photo(P_COACH, 800, 530, "A smiling family of four sitting on blue bench seats by an open window inside a wood-paneled coach", "Coach seats by an open window.")}</div></div>
<ul class="amx-dos" role="list"><li><b>Arrive 30 minutes early.</b> Earlier on Bus then Train days: check-in is 8 am for the 8:30 am motorcoach.</li><li><b>Layers, always.</b> Mountain weather turns fast, Cumbres Pass can be far cooler than the valley, and coach cars are not heated. Sunscreen and a cap for summer sun.</li><li><b>Eyes in the gondola.</b> Cinders fly; wear glasses or buy safety glasses at the depot.</li><li><b>Wheelchairs:</b> lifts on select coach cars and motorcoaches. Book at least seven days ahead, tell the railroad when you book and confirm three days before. Wheelchairs, walkers and scooters cannot cross between cars.</li><li><b>No strollers on the train</b>, for lack of space.</li><li><b>Service animals only.</b> No pets.</li><li><b>No outside alcohol, no smoking.</b> Drinks are sold aboard to 21 and over with ID; smoking and vaping are banned on all railroad property.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Hours, fares and policies as the railroad posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}
<p class="amx-note">Directions and drive times from the railroad&rsquo;s How to Get Here page; depot hours, accessibility and policies from its FAQ and Antonito pages; read December 8, 2026. Antonito depot 1-719-472-3984 or 1-888-286-2737; info@cumbrestoltec.com.</p></section>
'''
support = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="people"><h2 id="people">Who keeps the line running</h2>
<p>A commission of four, two appointed by each governor, sets the railroad&rsquo;s policy, and Cumbres Toltec Operating runs it day to day. Shop crews keep coal-fired engines in steam, and volunteer docents ride along to share the history and natural world of each mile. Riding is the simplest way to help; you can also donate, buy a Season Pass, book a group outing (groups@cumbrestoltec.com) or charter a caboose, a coach or a whole train (charters@cumbrestoltec.com). Paid openings are on the jobs page.</p>
<div class="amx-trip__act">{ext(SITE + "groups-charters/", "Groups and charters", "amx-btn")}{ext(SITE + "donate/", "Donate", "amx-btn")}{ext(SITE + "jobs/", "Jobs", "amx-btn")}{ext(SITE + "get-the-app/", "Tour app", "amx-btn")}</div></section>
'''
share = f'''<aside class="amx amx-share" aria-labelledby="ctx-share-h" data-ke-skip><img src="{P_FALL}" alt="" width="1600" height="877" loading="lazy" decoding="async"><div><h2 id="ctx-share-h">Riding with family or friends?</h2><p>Send them the Antonito Santa departures and the four ways to ride from the Colorado end.</p><div class="amx-share__b"><button type="button" class="amx-chip" data-amx-share="native">Share</button><button type="button" class="amx-chip" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
srcs = [(SITE + 'unique-rail-experiences/antonito-holiday-express/', 'Antonito Santa&rsquo;s Holiday Express'), (SITE + 'unique-rail-experiences/', 'Unique Rail Experiences'),
        (SITE + 'antonito-co/', 'Antonito, Colorado departures'), (SITE + 'excursions/', 'Excursions'), (SITE + 'cumbres-toltec-history/', 'History'),
        (SITE + 'locomotives-and-equipment/', 'Locomotives and Equipment'), (SITE + 'scenic-highlights/', 'Scenic Highlights'), (SITE + 'class-of-service/', 'Classes of Service'),
        (SITE + 'dining/', 'Dining at Osier Station'), (SITE + 'specials-and-discounts/', 'Specials and Discounts'), (SITE + 'faq/', 'FAQ'), (SITE + 'how-to-get-here/', 'How to Get Here')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis)
       + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">Cumbres &amp; Toltec Scenic Railroad: {t}{NT}</a></li>' for h, t in srcs)
       + '<li>Cumbres &amp; Toltec Scenic Railroad booking calendar and checkout on FareHarbor (seat status, 2027 dates and coach fares), read December 8, 2026</li></ul><p>Dates, times, fares, policies and history come from the railroad&rsquo;s own website and booking system, read December 8, 2026, with history facts carried over from our earlier version of this page. Photos are the railroad&rsquo;s own, from its FareHarbor listings.</p></details>')

FAQ = [
 ("When is the Cumbres &amp; Toltec Santa train in Antonito?", "Santa's Holiday Express leaves the Antonito depot on Saturday, December 12, 2026, at 1, 3 and 5 pm, and Sunday, December 13, at 10 am, 1 and 3 pm. It is a round trip to Lava and back with Santa on board, hot chocolate, holiday treats and a candy cane. See the <a href=\"#santa-board\">departure board</a>."),
 ("How much is the Antonito Santa train?", "Coach is $25 for ages 11 and up and $15 for ages 2 to 10; Deluxe is $50 and $35 and adds upgraded seating and one drink ticket. Under 2 ride free on a lap. On December 8 coach had seats on every train, while Deluxe was left only on Sunday at 10 am and 1 pm."),
 ("Is the Cumbres &amp; Toltec open in winter?", "Only for the Santa trains. The regular steam excursions run from late spring to mid October; in 2027 the first Antonito Limited is on May 18 and the last trips are October 17. Off-season depot hours are short, so email info@cumbrestoltec.com."),
 ("Where is the Cumbres &amp; Toltec calendar?", "The railroad books through FareHarbor, and each trip has its own calendar of dates. The 2027 Antonito Limited and All Aboard Antonito dates are already posted, May through October 17, 2027. Use the buttons on this page or cumbrestoltec.com, or call 1-888-286-2737."),
 ("How much are Cumbres &amp; Toltec tickets from Antonito?", "For 2027, a coach seat on the Antonito Limited is $99 for adults 11 and up, $45 for ages 6 to 10 and $30 for ages 2 to 5; All Aboard Antonito is $135, $85 and $45. A 7% preservation fee and booking fees are added, and Deluxe and Parlor cars cost more. Lunch at Osier is included."),
 ("Where does the Cumbres &amp; Toltec leave from in Antonito?", "The Antonito depot at 5234 B US Highway 285, at CO Highway 17 on the south edge of town, 28 miles south of Alamosa. Parking is free. Trains also leave from Chama, New Mexico, at 500 Terrace Avenue, and the Cumbres Express starts at Cumbres Pass, so check the station on your ticket."),
 ("What is the difference between All Aboard Antonito and the Antonito Limited?", "All Aboard Antonito covers all 64 miles to Chama by train, with a motorcoach for the other direction, about 8 hours. The Antonito Limited rides the eastern half to Osier Station for lunch and returns by train, leaving at 10 am and back about 4:55 pm. Both start and end in Antonito."),
 ("Is there a bus back on the Antonito One Way trip?", "No. The Antonito One Way runs 64 miles to Chama, arriving about 4:20 pm, with lunch at Osier but no return ride, so it suits groups or riders with a pickup in Chama. It and Antonito to Cumbres are booked by phone at 1-888-286-2737."),
 ("Is lunch included on the Cumbres &amp; Toltec?", "Yes, on All Aboard, Limited and One Way trips. Trains stop about an hour at Osier Station, 9,637 feet up, for an all-you-can-eat buffet served since 2026 by From the Wagon, a chuckwagon team. Vegetarian, vegan and gluten-free choices are offered."),
 ("Does the Cumbres &amp; Toltec have a dinner train?", "It runs dinner trains as special events on set dates, alongside the Dark Sky Train, Geology Train, Centennial State Limited, Oktoberfest Express and Galloping Goose runs. Seats are limited and they sell out; dates appear on the railroad's Unique Rail Experiences page."),
 ("How high does the Cumbres &amp; Toltec go?", "Over Cumbres Pass at 10,015 feet, which the railroad calls the highest pass reached by rail in the United States. From the Chama side the climb is a 4% grade, one of the steepest in North America. Pack warm layers even in summer."),
 ("Is the Cumbres &amp; Toltec steam or diesel?", "Steam. The five operating engines are 484, 487, 488, 489 and 463; all burn coal except 489, converted to oil before the 2021 season. Guest engine 315 from the Durango Railroad Historical Society also burns coal, and 483 is on display at Chama."),
 ("Who owns the Cumbres &amp; Toltec Scenic Railroad?", "Colorado and New Mexico, jointly, since they bought the line in 1970. A four-member commission, two from each state appointed by the governors, sets policy under an interstate agreement Congress authorized in 1974, and Cumbres Toltec Operating, a nonprofit, runs the trains."),
 ("When was the Cumbres &amp; Toltec built?", "In 1880, as part of the Denver &amp; Rio Grande's narrow gauge San Juan Extension to the silver mines. The 1893 silver crash kept it from being widened, it was abandoned in 1969, and it has carried tourists since 1971. It became a National Historic Landmark in 2012."),
 ("Can you tour the Antonito rail yard?", "Yes. The railroad encourages self-guided walks through its Antonito and Chama yards, where much of its rolling stock is on view. Pick up a walking tour brochure at the depot, and the railroad's app maps landmarks, trestles and tunnels."),
 ("Is the Cumbres &amp; Toltec good for kids?", "Yes, with the right trip. Kids can walk between cars with an adult, ride in the open gondola and count the eleven state line crossings. The Santa train or the Cumbres Express are shortest; the Antonito Limited, about seven hours with lunch, suits school-age children. Strollers are not allowed on board."),
 ("Is the Cumbres &amp; Toltec wheelchair accessible?", "Partly. Select coach cars and motorcoaches have wheelchair lifts, with an ADA restroom in the same car. Book at least seven days ahead, say so when you book and confirm three days before. Wheelchairs, walkers and scooters cannot move between cars."),
 ("Can I cancel Cumbres &amp; Toltec tickets?", "Changes are allowed up to 24 hours before departure for $6 a ticket. Cancel 48 hours or more ahead and you are refunded less $18 per adult and $9 per child ticket; there are no refunds inside 48 hours. The 7% preservation fee is never refunded."),
 ("Are there discounts on the Cumbres &amp; Toltec?", "On regular coach trips, yes: 5% for AAA or AARP, 20% for active, retired and disabled military for up to two people, and 25% for Colorado Springs residents. Codes apply to new reservations only and not to special event trains."),
 ("Can groups or charters book the Cumbres &amp; Toltec?", "Yes. Groups of 20 or more get special summer pricing for birthdays, reunions, church outings, company parties and tour buses (groups@cumbrestoltec.com), and you can rent a caboose, reserve a coach or charter a whole train (charters@cumbrestoltec.com), or call 1-888-286-2737."),
 ("What do reviews say about the Cumbres &amp; Toltec?", "USA Today 10Best readers voted it the top scenic train ride in 2016, 2019 and 2020, and its FareHarbor booking page showed 4.8 stars from 807 Google reviews on December 8, 2026. Riders praise the canyon views, the slow pace for spotting wildlife and aspens, the open gondola and the lunch at Osier."),
 ("How do I contact the Cumbres &amp; Toltec?", "Call 1-888-286-2737, the Antonito depot at 1-719-472-3984 or the Chama depot at 1-575-219-3297, or email info@cumbrestoltec.com. The Antonito depot is open 7:30 am to 6 pm in the regular season."),
 ("What train museums are near the Cumbres &amp; Toltec in Antonito?", "The Chama end of the line is 48 miles by road. The Royal Gorge Route Railroad is about 103 miles, the Durango &amp; Silverton about 104 and the Pueblo Railway Museum about 112, all straight-line; Sky Railway and the Santa Fe rail sites are about 96 miles south."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Cumbres &amp; Toltec from Antonito: <em>{len(FAQ)} questions riders ask</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "Santa train"), ("santa-board", "Santa seat board"), ("story", "The railroad&rsquo;s story"), ("route", "The route from Antonito"), ("trips", "Ways to ride"),
    ("cars", "Classes and fares"), ("year", "Season and alerts"), ("kids", "Trips by age"), ("before", "The Antonito depot"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
OP = {"@id": U + '#operator'}
def ofr(p, name, url, avail='InStock'):
    return {"@type": "Offer", "name": name, "price": p, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/" + avail}
def tt(idk, name, desc, dur, offers, url, place):
    d = {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": OP, "touristType": "Families", "url": url,
         "offers": offers, "itinerary": {"@type": "Place", "name": place}}
    if dur: d["duration"] = dur
    return d
FHU = lambda k: f'https://fareharbor.com/embeds/book/cumbrestoltec/items/{I[k]}/'
DEPOT = 'Antonito Depot, 5234 B US Highway 285, Antonito, CO 81120'
trips = [
 tt('santa', "Santa's Holiday Express from Antonito", 'A short Christmas round trip from the Antonito depot to Lava and back with Santa on board, hot chocolate, holiday treats and a candy cane. December 12 and 13, 2026; six departures.', None,
    [ofr(25, 'Coach, adult 11+', FHU('santa')), ofr(15, 'Coach, child 2 to 10', FHU('santa')), ofr(50, 'Deluxe, adult 11+', FHU('santad'), 'LimitedAvailability'), ofr(35, 'Deluxe, child 2 to 10', FHU('santad'), 'LimitedAvailability')],
    SITE + 'unique-rail-experiences/antonito-holiday-express/', DEPOT),
 tt('antonito-limited', 'Antonito Limited', 'A round trip by steam from Antonito through Toltec Gorge to Osier Station for a buffet lunch and back, about 7 hours. May 18 to October 17, 2027.', 'PT6H55M',
    [ofr(99, 'Coach, adult 11+, 2027', FHU('lim')), ofr(45, 'Coach, child 6 to 10, 2027', FHU('lim')), ofr(30, 'Coach, toddler 2 to 5, 2027', FHU('lim'))], SITE + 'antonito-co/', DEPOT),
 tt('all-aboard-antonito', 'All Aboard Antonito', 'The full 64-mile line between Antonito and Chama by steam train one way and motorcoach the other, with lunch at Osier Station. May 29 to October 17, 2027.', 'PT7H45M',
    [ofr(135, 'Coach, adult 11+, 2027, Train then Bus', FHU('aat')), ofr(85, 'Coach, child 6 to 10, 2027', FHU('aat')), ofr(45, 'Coach, toddler 2 to 5, 2027', FHU('aat'))], SITE + 'antonito-co/', DEPOT)]
found = False
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        found = True
        n.pop('event', None)
        n['description'] = 'The Cumbres & Toltec Scenic Railroad is a 64-mile narrow gauge steam railroad between Antonito, Colorado and Chama, New Mexico, built in 1880 as part of the Denver & Rio Grande San Juan Extension, bought jointly by Colorado and New Mexico in 1970 and named a National Historic Landmark in 2012. This page covers the Antonito, Colorado depot.'
        n['email'] = 'info@cumbrestoltec.com'
        n['priceRange'] = 'Santa train from $15; 2027 coach day trips from $30 (ages 2 to 5) and $99 (adults)'
        n['isAccessibleForFree'] = False
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "name": "Antonito depot, regular season", "dayOfWeek": ["https://schema.org/" + d for d in ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]],
                                           "opens": "07:30", "closes": "18:00", "validFrom": "2027-05-18", "validThrough": "2027-10-17"}]
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("Time zone", "Mountain"),
            ("Santa's Holiday Express 2026", "Antonito, December 12 (1, 3, 5 pm) and 13 (10 am, 1, 3 pm); Coach $25 adults, $15 ages 2 to 10; Deluxe $50 and $35"),
            ("Antonito Limited 2027", "Coach $99 adults 11+, $45 ages 6 to 10, $30 ages 2 to 5; 10 am to about 4:55 pm; May 18 to October 17"),
            ("All Aboard Antonito 2027", "Coach $135 adults, $85 ages 6 to 10, $45 ages 2 to 5; train one way, motorcoach the other; May 29 to October 17"),
            ("Historic Preservation Fee", "7% per ticket, non-refundable"),
            ("Classes", "Coach, Deluxe, Parlor, Parlor Observation (21+)"),
            ("Highest point", "Cumbres Pass, 10,015 feet"),
            ("Accessibility", "Wheelchair lifts on select coach cars and motorcoaches; book 7 days ahead; no strollers on board"),
            ("Pets", "Service animals only")]]
        n['image'] = [P_FALL, P_SNOW, P_VALLEY, P_OSIER]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k"]}
    if 'BlogPosting' in ts or 'Article' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Cumbres & Toltec Scenic Railroad, Antonito, Santa's Holiday Express, Antonito Limited, All Aboard Antonito, Toltec Gorge, Cumbres Pass, Osier Station, narrow gauge steam, Colorado train ride"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
assert found
ld['@graph'] = [n for n in ld['@graph'] if n.get('@type') != 'Event'] + trips
LDS = json.dumps(ld, ensure_ascii=False)
LDS = LDS.replace('The Chama, New Mexico end of the line is about 33 miles away by road.', 'The Chama, New Mexico end of the line is 48 miles away by road.')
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
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Cumbres & Toltec from Antonito: Santa train seats, trips and fares"'),
             ('"arkansas-missouri"', '"cumbres-toltec-antonito"'), ('"amx-1"', '"amx-ctsrr-antonito-1"'), ('"ar-springdale"', '"co-antonito"'),
             ('"Arkansas & Missouri Railroad"', '"Cumbres & Toltec Scenic Railroad"'), ('"Springdale"', '"Antonito"'), ('"Arkansas"', '"Colorado"'),
             ('"Pick at least one trip."', '"Tick at least one train."'),
             ('"The trips, cars and fares for the A&M train: "', '"Santa train seats and the ways to ride the Cumbres & Toltec from Antonito: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-ctsrr">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
.rtt-post.rtt-post.amx-page .amx-ph img{width:100%;height:auto}
.rtt-post.rtt-post.amx-page .amx-depots h3{margin-top:0}
.rtt-post.rtt-post.amx-page .ctx-board>li>span{display:flex;flex-direction:column;gap:10px}
.rtt-post.rtt-post.amx-page .ctx-board .ctx-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0}
.rtt-post.rtt-post.amx-page .ctx-board .amx-chip,.rtt-post.rtt-post.amx-page .ctx-leg .amx-chip{display:inline-flex;margin:0}
.rtt-post.rtt-post.amx-page a.amx-chip.ctx-open,.rtt-post.rtt-post.amx-page span.amx-chip.ctx-open{background:var(--pine,#1f3326);color:#fff!important;border-color:var(--pine,#1f3326);font-weight:700}
.rtt-post.rtt-post.amx-page .ctx-s{display:inline-flex;align-items:center;padding:6px 11px;border-radius:999px;font-size:14px;line-height:1.2;border:1px dashed rgba(35,28,25,.3);color:rgba(35,28,25,.6)}
.rtt-post.rtt-post.amx-page .ctx-full s{text-decoration-thickness:1.5px}
.rtt-post.rtt-post.amx-page .ctx-leg{font-size:14px;line-height:2.1}
.rtt-post.rtt-post.amx-page .ctx-k{font-style:normal;font-weight:700;letter-spacing:.06em;text-transform:uppercase;font-size:12px;color:var(--pine,#1f3326);min-width:62px}
.rtt-post.rtt-post.amx-page #before .amx-depots{grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph{margin:0}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + dm2 + ways + fares + year + kids + before + support + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-colorado"><span aria-hidden="true">&larr;</span> All train museums in Colorado</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com', 'barnesandnoble', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
assert '"Event"' not in LD
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
for m in re.finditer(r'<a [^>]*href="https://fareharbor[^"]*"[^>]*>', NEW):
    t = m.group(0)
    assert 'asn=fhdn' in t and 'target="_blank"' in t and 'noopener sponsored' in t and 'data-ke-skip' in t and 'data-no-rbo' in t, t
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), len(FAQ), NEW.count('asn=fhdn'), nCo, nDe)
