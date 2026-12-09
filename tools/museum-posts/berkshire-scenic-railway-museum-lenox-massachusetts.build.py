# Berkshire Scenic Railway Museum (Lenox and Adams MA): Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Not Museum Verified, no kids mode, no custom coloring book: flip book, Bring Rally along, Amazon card and the generic
# coloring pages box are dropped. Kept: crumb, meta, badges, highlights, glance, contact, socials, actions, passport row,
# don't miss, only here, nearby, more for train families, claim box, sources, cross-links.
import json, re, html as H

SLUG = 'berkshire-scenic-railway-museum-lenox-massachusetts'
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
FHB = 'https://fareharbor.com/embeds/book/berkshiretrains/items/'
def fh(path, label, cls='amx-btn', key=''):
    return (f'<a class="{cls}" href="{FHB}{path}{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
            + (f' data-amx-book="{key}"' if key else '') + f'>{label}{NT}</a>')
SITE = 'https://www.berkshiretrains.org/'
CR = 'Berkshire Scenic Railway Museum'
def wix(mid, w, h):
    s = min(1.0, 1200 / max(w, h)); w2, h2 = round(w * s), round(h * s)
    return f'https://static.wixstatic.com/media/{mid}/v1/fit/w_{w2},h_{h2},q_85/{mid}', w2, h2
def fs(handle, w, h, to=1000):
    s = min(1.0, to / w); return f'https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:{round(w*s)}/{handle}', round(w * s), round(h * s)
def photo(src, alt, cap, credit=CR):
    u, w, h = src
    return (f'<figure class="amx-ph"><img src="{u}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')
P = {
 'line': wix('190f49_36e614f7638b471b93ee971a7f2b8efe~mv2.jpg', 2700, 1340),
 'fl9': wix('c9f394_3149dd33fa6c4dbba550efc666859de6~mv2.jpg', 4032, 3024),
 'drone': wix('c9f394_44deb2ce375442859f8dc746b537a7f5~mv2_d_3992_2992_s_4_2.jpg', 3992, 2992),
 'first': wix('c9f394_8867ddccadf348e780a8b2d81276da8d~mv2.jpg', 1517, 952),
 'jitney': wix('24c128_b2e2b53f058d4b72bde5439c816569be~mv2_d_1920_1280_s_2.jpg', 1920, 1280),
 'yokun': wix('c9f394_7b76aefe90004534843ee916e57e3442~mv2.jpg', 960, 720),
 'rdc6126': wix('190f49_dc7d7a4e51114b9181fa45478821a6a1~mv2.jpg', 1000, 458),
 'santa': fs('4WCsQKzbQXG4DByP9wmV', 1000, 535),
}
TINS_PAGE = '/christmas-train-rides/massachusetts/tinseliner-adams'
I = {'tins': 668665, 'mist': 764096, 'silent': 764103}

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

badges = one(badges, 'Lenox Station Museum reopens Memorial Day weekend 2027; Hoosac Valley train rides run from Adams',
             'Tinseliner Santa trains from Adams on December 13 and 19, 2026; Lenox Station Museum reopens Memorial Day weekend 2027')
hl = one(hl, '<li>Hoosac Valley rides since 2016</li>', '<li>Hoosac Valley rides from Adams</li>')
hl = one(hl, '<li>Long run by volunteers</li>', '<li>Volunteer run since 1984</li>')
dm = one(dm, 'restored by volunteers after the group bought it in 1986.', 'given to the museum in 1987 and restored by volunteers to its 1903 look by 1996.')
glance = re.sub(r'(<dt>Hours</dt><dd>)[^<]*(</dd>)', r'\1Lenox Station Museum: 10 am to 2 pm on most Saturdays from Memorial Day weekend to Labor Day weekend (closed for 2026 since September 5; reopens Memorial Day weekend 2027; closed federal holidays). Hoosac Valley trains: posted departures only, most weekends late May to October plus holiday trains.\2', glance)
glance = re.sub(r'(<dt>Admission</dt><dd>)[^<]*(</dd>)', r'\1Tinseliner coach $26.50 ages 13 and up, $19.08 ages 3 to 12, $4.24 lap babies under 3; First Class $37.10, $21.20 and $5.30; table for four $127.20 (posted December 8, 2026, fees included). Lenox museum tickets are sold on site.\2', glance)
glance = re.sub(r'(<dt>Train rides</dt><dd>)[^<]*(</dd>)', r'\1Hoosac Valley Train Ride: a narrated round trip of 60 to 75 minutes between Adams and North Adams aboard vintage Budd cars; the Lenox Jitney is a short yard shuttle during summer tours\2', glance)
glance = re.sub(r'(<dt>Seasonal events</dt><dd>)[^<]*(</dd>)', r'\1The Tinseliner Santa train, Mistletoe Magic cabaret trains and Silent Night on the Rails (adults only) in December; pumpkin, ghost story and Halloween trains in October\2', glance)
glance = re.sub(r'(<dt>Plan for</dt><dd>)[^<]*(</dd>)', r'\1About 2 hours for a train day: arrive 45 minutes early for holiday trains, then 60 to 75 minutes aboard. Allow 1 to 2 hours at Lenox Station\2', glance)
glance = re.sub(r'(<dt>Parking</dt><dd>)[^<]*(</dd>)', r'\1Adams Visitor Center lot, 55 Depot Street, then a short walk along the rail trail across Hoosac Street to the platform at 4 Hoosac Street. Do not use the Berkshire Mill lot by the platform\2', glance)
glance = re.sub(r'(<dt>Accessibility</dt><dd>)[^<]*(</dd>)', r'\1Adams Station has an ADA ramp for level boarding and the crew will help, but the historic cars cannot take a standard width, non-transfer wheelchair. Trained service animals only; no pets or emotional support animals\2', glance)
assert glance.count('December 8, 2026') == 1

# nearby: real straight-line distances from Lenox Station, and a fresh intro
for a, b in [('Chester, MA &middot; about 14 mi', 'Chester, MA &middot; about 17 mi'), ('Shelburne Falls, MA &middot; about 30 mi', 'Shelburne Falls, MA &middot; about 33 mi'),
             ('East Windsor, CT &middot; about 44 mi', 'East Windsor, CT &middot; about 46 mi'), ('Kingston, NY &middot; about 48 mi', 'Kingston, NY &middot; about 47 mi'),
             ('Kingston, NY &middot; about 49 mi', 'Kingston, NY &middot; about 47 mi')]:
    near = one(near, a, b)
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
near = one(near, '<h2 id="nearby">More rail stops in the Berkshires and beyond</h2>', '<h2 id="nearby">Other rail stops within an hour or so</h2>')
intro_old = near[near.index('<p>'):near.index('</p>') + 4]
near = one(near, intro_old, '<p>Distances here are straight-line miles from Lenox Station; from the Adams platform, Shelburne Falls is closer, about 19 miles east over the Mohawk Trail. The <a href="/museums/chester-railway-station-and-museum-massachusetts">Chester Railway Station &amp; Museum</a> keeps a hill-town depot on the old Boston &amp; Albany about 17 miles southeast, and the <a href="/museums/shelburne-falls-trolley-museum-massachusetts">Shelburne Falls Trolley Museum</a> gives trolley rides beside the Bridge of Flowers. South over the state line sit the <a href="/museums/connecticut-trolley-museum-east-windsor">Connecticut Trolley Museum</a> and the <a href="/museums/railroad-museum-of-new-england-thomaston-connecticut">Railroad Museum of New England</a>; west across the Hudson, Kingston has two. <a href="/museums/train-museums-massachusetts">Every train museum in Massachusetts</a> is on one map.</p>')

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 15 min read', pre)
assert 'December 8, 2026' in pre
lede = ('<p class="rtt-post__lede">The Berkshire Scenic Railway Museum is two places 20 miles apart: a restored 1903 New Haven depot in Lenox that opens on summer Saturdays, '
        'and a platform in Adams where its Hoosac Valley trains leave for North Adams and back. In December that Adams platform belongs to the Tinseliner, the museum&rsquo;s Santa train, '
        'with seats still on sale for December 13 and 19, 2026.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
CAL = {k: json.load(open(W + f'cal_{v}_12.json'))['calendar'] for k, v in I.items()}
def slots(k):
    out = []
    for w in CAL[k]['weeks']:
        for d in w['days']:
            for a in d['availabilities']:
                if not a.get('is_sold_out'): out.append((a['start_at'][:10], a['start_at'][11:16], a['pk']))
    return out
HR = lambda t: (lambda h, m: f"{h % 12 or 12}{':' + m if m != '00' else ''} {'am' if h < 12 else 'pm'}")(int(t[:2]), t[3:])
DAY = {'2026-12-12': 'Sat, Dec 12', '2026-12-13': 'Sun, Dec 13', '2026-12-19': 'Sat, Dec 19'}
def board():
    rows = {}
    for k, lab in (('tins', 'The Tinseliner, all ages, about 75 minutes'), ('mist', 'Mistletoe Magic, adults only, about 60 minutes'), ('silent', 'Silent Night on the Rails, adults only, about 60 minutes')):
        for d, t, pk in slots(k):
            rows.setdefault(d, []).append((k, lab, t, pk))
    out = []
    for d in sorted(rows):
        by = {}
        for k, lab, t, pk in rows[d]: by.setdefault((k, lab), []).append((t, pk))
        parts = []
        for (k, lab), ts in by.items():
            parts.append(lab + '<br>' + ''.join(fh(f'{I[k]}/availability/{pk}/book/', HR(t), 'amx-chip', f'{k}-{d[8:]}-{t[:2]}') for t, pk in ts))
        out.append(f'<li><b>{DAY[d]}</b><span>{"<br>".join(parts)}</span></li>')
    return '<ul class="amx-cal bsr-board" role="list">' + ''.join(out) + '</ul>'
BOARD = board()
assert BOARD.count('amx-chip') == 10, BOARD.count('amx-chip')

xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="bsr-xmas-h"><h2 id="bsr-xmas-h">Tinseliner seats left for December 13 and 19</h2>
<p>The Tinseliner is the museum&rsquo;s holiday train out of Adams, and it has run since the day after Thanksgiving. The coaches are decorated, holiday music plays, and children get paper to write a letter to Santa on the way out. Then Santa comes through the train himself, stops at every seat and hands each child a gift; Mrs. Claus joins him on most dates. The trip runs about 75 minutes, Adams to North Adams and back through the Hoosac Valley. Two Tinseliner days are left. Every departure below was open on the museum&rsquo;s FareHarbor calendar when we checked; tap a time to pick seats.</p>
{BOARD}
<p class="amx-note">December 12 is the grown-ups&rsquo; evening: no Tinseliner that day, but two adults-only holiday trains, described further down. Times and seat status from the museum&rsquo;s FareHarbor calendars, checked December 8, 2026. All sales are final unless the museum cancels.</p>
{photo(P['santa'], 'Santa in a red suit and white beard greeting riders at their seats in a passenger car strung with Christmas lights and garland', 'Santa working his way down the car on the Tinseliner.')}
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>3</b><span>trains Sun, Dec 13</span></div><div class="amx-trip__b"><h3>The Tinseliner, Sunday</h3><p class="amx-trip__k">December 13, 2026: 11:30 am, 1:30 pm and 3:30 pm from Adams Station</p><p>The late-morning train is the easy one for toddlers who nap after lunch. Each run returns about an hour and a quarter later, so the 3:30 pm train comes back to the platform just as the winter light goes.</p><div class="amx-trip__act">{fh(f"{I['tins']}/calendar/2026/12/", 'Tinseliner calendar', 'amx-btn amx-btn--go', 'tins-cal')}<a class="amx-btn" href="{TINS_PAGE}">Our Tinseliner ride guide</a></div></div></li>
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>3</b><span>trains Sat, Dec 19</span></div><div class="amx-trip__b"><h3>The Tinseliner, last Saturday</h3><p class="amx-trip__k">December 19, 2026: 1 pm, 3 pm and 5 pm from Adams Station</p><p>The season&rsquo;s final day. The 5 pm train rides out in the dark, which makes the decorated car glow; it also brings little ones home past their usual dinner hour, so pack a snack.</p><div class="amx-trip__act">{fh(f"{I['tins']}/calendar/2026/12/", 'Book December 19', 'amx-btn amx-btn--go', 'tins-19')}</div></div></li>
</ol>
<h3 class="amx-h3">Tinseliner seats and prices</h3>
<div class="amx-tbl"><table><caption class="rtt-sr">Tinseliner fares by seat, fees included, as posted December 8, 2026</caption><thead><tr><th scope="col">Where you sit</th><th scope="col">13 and up</th><th scope="col">Ages 3 to 12</th><th scope="col">Under 3 on a lap</th><th scope="col">Good to know</th></tr></thead><tbody>
<tr><th scope="row">Coach</th><td>$26.50</td><td>$19.08</td><td>$4.24</td><td>The family default; no trays or tables at the seats</td></tr>
<tr><th scope="row">First Class</th><td>$37.10</td><td>$21.20</td><td>$5.30</td><td>The first class car, when it is in the train, has tables</td></tr>
<tr><th scope="row">Table for Four</th><td>$127.20</td><td>Same table</td><td>No laps</td><td>One price for up to 4 riders of any age; no room for a lap baby</td></tr>
</tbody></table></div>
<p>Group discounts, which start at 20 riders on the summer and fall trains, do not apply to special event trains like the Tinseliner. Light snacks and drinks are allowed on board. The museum keeps the right to swap equipment, and this year that matters: a fire on October 24 damaged New Haven 41, one of its stainless Budd cars, and volunteers have been racing to put Boston &amp; Maine 6126 back in service for the holiday trains (more on that below).</p>
<p class="amx-note">Fares, ages, run times and policies from the Tinseliner booking page and the museum&rsquo;s FAQ, read December 8, 2026. The Worker block above links every Massachusetts Santa train; our <a href="/christmas-train-rides/massachusetts">Massachusetts Christmas train guide</a> compares them.</p>
</section>
'''

# ---------- 2. History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="bsr-story-h"><h2 id="bsr-story-h">A card table on the Lee platform</h2>
<p>The museum began as a paper. In 1983 John W. Herbert, a U.S. Air Force officer who spent 30 years with General Electric, wrote &ldquo;Steam Dreams,&rdquo; a proposal to run tourist trains on the Berkshire Line, the north to south railroad through the county. Enough people liked the idea to put money behind it. The first cars were recently retired New Jersey Transit coaches; the first engines came from GE&rsquo;s transformer plant in Pittsfield. Steam turned out to cost too much, so it was diesels from the start.</p>
<p>Trains began in July 1984 between Lee and Great Barrington. The group had no buildings, so tickets were sold from a card table on the platform at Lee, and the old Lee yard was home for the first seasons. Trains sold out. In 1987 the historic Lenox Station was donated to the museum, and operations moved there in 1991. But a volunteer group cannot fix someone else&rsquo;s track, and because of poor track conditions and liability worries the mainline rides had to stop in 1989.</p>
{photo(P['first'], 'Two old green passenger coaches dressed in red, white and blue bunting and balloons at a small platform with a crowd of riders in 1984', 'Opening day, July 1984, at Lee Yard.')}
<p>Volunteers spent the 1990s at Lenox: storage tracks, a short shuttle ride in the yard from 1992, and the slow restoration of the depot to its 1903 look, finished in 1996. From 1991 to 1996 the museum also hauled equipment to Westover Air Force Base in Chicopee and ran Air Show Special trains on base property. Local leaders had noticed how popular the early trains were. With help from former State Senator Jack Fitzpatrick, Governor Jane Swift and Congressman Silvio Conte, among others, funding came through to rebuild 10 miles of the line in exchange for an easement for tourist trains, and rides between Lenox and Stockbridge started again in the summer of 2003, the station&rsquo;s centennial year. More than 100,000 people rode between 2003 and 2011, and in 2008 the Boston Globe put the museum on its list of the Top 10 Railroad Museums in New England.</p>
<p>Then it happened again. In the spring of 2012 MassDOT told the museum the track owner would not renew the easement, ending its trackage rights on the Berkshire Line for the second time in about 20 years. The volunteers went back to an idea from the museum&rsquo;s early days: trains in the Hoosac Valley, in the north of the county. The expansion was announced in 2013 with MassDOT, the City of North Adams and the Town of Adams as partners; crews rebuilt 4 miles of branch line, laid a new mile of track and built support facilities. The museum dates its first Hoosac Valley ride to the fall of 2015, the 2016 season ran from North Adams, and today every train boards in Adams on a shared corridor beside the Ashuwillticook Rail Trail. Public agencies have put several million dollars into the project, and the ride now brings more than 10,000 visitors a year to northern Berkshire County.</p>
<ul class="amx-cal" role="list">
<li><b>1983</b><span>John W. Herbert writes &ldquo;Steam Dreams.&rdquo;</span></li>
<li><b>1984</b><span>July: first trains, Lee to Great Barrington; the nonprofit museum is founded.</span></li>
<li><b>1987</b><span>Lenox Station is donated to the museum.</span></li>
<li><b>1989</b><span>Mainline rides end over track conditions and liability.</span></li>
<li><b>1991</b><span>Operations move to Lenox; Air Show Specials run at Westover until 1996.</span></li>
<li><b>1996</b><span>The 1903 depot restoration is finished.</span></li>
<li><b>2003</b><span>Lenox to Stockbridge rides return, through 2011.</span></li>
<li><b>2012</b><span>The easement is not renewed; the Hoosac Valley plan revives.</span></li>
<li><b>2015</b><span>Fall: the first Hoosac Valley train ride.</span></li>
<li><b>2026</b><span>January: Melanie Seiden becomes the first executive director. October 24: a fire damages New Haven 41.</span></li></ul>
{photo(P['drone'], 'Aerial view of a silver Budd rail diesel car on new track running past a tall weathered wooden grain elevator in Adams with hills behind', 'A Hoosac Valley train on the newly laid shared corridor through Adams, December 2017.')}
</section>
<section class="rtt-mp-sec amx" id="museum" aria-labelledby="bsr-lenox-h"><h2 id="bsr-lenox-h">Lenox Station waits for summer</h2>
<p>The museum&rsquo;s heart is still in Lenox, at 10 Willow Creek Road: the 1903 New Haven depot, now on the National Register of Historic Places, with the restoration shop, the warehouse and most of the equipment around it. The 2026 season there ended September 5. It reopens for public visits Memorial Day weekend 2027, on select Saturdays through Labor Day from 10 am to 2 pm, with the exact dates posted each spring; tickets are sold on site.</p>
<div class="amx-depots"><div>{photo(P['yokun'], 'A volunteer in a vest and conductor cap holding a train order hoop inside a small wooden block station while children watch', 'A guided tour inside Yokun Station.')}</div><div>{photo(P['jitney'], 'An orange and black industrial switcher pulling one dark green vintage coach along the Lenox yard track on a summer day', 'The Lenox Jitney heading for the yard.')}</div></div>
<p>A visit is a guided tour. Volunteers explain how railroads work and show the tools of the trade, then walk you to Yokun Station, an authentic replica of a New Haven block station where operators once handed orders to passing trains. The Lenox Jitney, a short demonstration shuttle from the station to the train yard, is part of the tour; it never leaves the property. In the yard sit first and second generation diesels, and New Haven RDC #42 &ldquo;Firestone&rdquo; is under restoration.</p>
{photo(P['fl9'], 'A New Haven FL9 diesel numbered 2024 in red, white and black paint beside the Lenox depot platform with its LENOX sign', 'FL9 2024 at Lenox Station.')}
</section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at the Berkshire Scenic Railway Museum">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
def trip(n, unit, title, when, body, btns, xm=False):
    return (f'<li class="amx-trip{" amx-trip--xmas" if xm else ""}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p><div class="amx-trip__act">{btns}</div></div></li>')
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="bsr-ways-h"><h2 id="bsr-ways-h">Grown-up nights on the Hoosac Valley Explorer, then the warm months</h2>'
        '<p>The museum calls its December train the Hoosac Valley Explorer, and on Saturday, December 12 it runs two adults-only trips instead of Santa, each at 3 pm and 5 pm, about an hour long. Both also ran on November 28. After that, the rest of the year is the plain Hoosac Valley Train Ride and Lenox Station.</p><ol class="amx-list" role="list">'
 + trip(2, 'shows Sat, Dec 12', 'Mistletoe Magic cabaret train', 'December 12, 2026, 3 pm and 5 pm; adults only; about 60 minutes',
        'Vocalists Samantha Talora and Ron Ramsay bring their holiday cabaret back to the rails, singing as the train rolls through the valley. Seats are sold as Adult First Class at $42.40 or a Table for Four at $148.40, fees included.',
        fh(f"{I['mist']}/calendar/2026/12/", 'Book Mistletoe Magic', 'amx-btn amx-btn--go', 'mist'), True)
 + trip(2, 'trips Sat, Dec 12', 'Silent Night on the Rails', 'December 12, 2026, 3 pm and 5 pm; adults only; about 60 minutes',
        'The quiet one, pitched at couples: a decorated car, soft holiday music and no show, just conversation while the Berkshires get dark outside. Adult Coach seats are $26.50, and the museum keeps the numbers small.',
        fh(f"{I['silent']}/calendar/2026/12/", 'Book Silent Night', 'amx-btn amx-btn--go', 'silent'), True)
 + trip(75, 'minutes or less', 'The Hoosac Valley Train Ride', 'Most weekends from Memorial Day weekend to the end of October; 2027 dates not posted yet',
        'The everyday trip: a narrated round trip of 60 to 75 minutes from Adams to North Adams and back aboard a 1955 Budd Rail Diesel Car, the kind of train that ran this route in the 1950s. Volunteers talk about the valley&rsquo;s mills and railroads on the way. The RDC keeps its original 1950s Frigidaire air conditioning, which the museum admits may not feel modern, and a full heating system. Riders stay aboard the whole way. Late September to late October is the usual leaf season.',
        '<button type="button" class="amx-btn" data-amx-alert="summer-2027">Alert me for 2027</button>')
 + trip(4, 'fall specials', 'Pumpkin, ghost story and Halloween trains', 'October; the 2026 run is over',
        'In October 2026 the calendar carried Pumpkin Patch Rides on October 17 and 18 and 24 and 25, a Children&rsquo;s Ghost Stories and Pumpkin Patch Excursion on October 17, Halloween Rides on October 31 and an adults-only night, Chilling Tales on Mysterious Rails, that sold out with a waitlist. Expect a similar mix next fall. See <a href="/halloween-train-rides/massachusetts">Halloween train rides in Massachusetts</a>.',
        '<button type="button" class="amx-btn" data-amx-alert="fall-2027">Alert me for fall 2027</button>')
 + '</ol>' + photo(P['line'], 'A silver train led by a New Haven painted Budd car with the orange and black NH logo on a quiet track lined with bare trees', 'Budd cars in New Haven colors on the museum&rsquo;s line.')
 + '<p>Groups of 20 or more get a discount on summer excursion and fall foliage trains; 60 or more must charter the whole train on RDC days. Day charters and coach charters are possible too. Write to <a href="mailto:charters@berkshirescenicrailroad.org">charters@berkshirescenicrailroad.org</a> or use the museum&rsquo;s contact form; school groups and scout troops can also start at <a href="mailto:groups@berkshiretrains.org">groups@berkshiretrains.org</a>.</p></section>\n')

roster = [('Boston &amp; Maine 6126', 'Budd RDC', 'The car volunteers have been rushing to finish after the October fire so it can carry holiday riders while New Haven 41 is repaired.'),
          ('New Haven 41', 'Budd RDC', 'Damaged by fire on October 24, 2026. No one was hurt, and the museum says it can be restored.'),
          ('New Haven RDC #42 &ldquo;Firestone&rdquo;', 'Budd RDC', 'Under restoration at Lenox.'),
          ('Roger Williams cars 140, 141 and 162', 'Budd, New Haven', 'High-speed experimental equipment, a rare find in a small museum&rsquo;s yard.'),
          ('FL9 2024 (WEBX 2024)', 'EMD, New Haven family', 'The dual-power New Haven type, in red, white and black at Lenox.'),
          ('Penn Central 5599 and Maine Central 954', 'ALCO RS-3 and S-1', 'First generation diesels of the kind that pushed steam off New England railroads after World War II.'),
          ('Boston &amp; Maine 1113', 'EMD SW1', 'A small yard switcher.'),
          ('GE 50-ton switcher', 'Industrial', 'A plant engine, a reminder that GE in Pittsfield supplied the museum&rsquo;s first locomotives.'),
          ('Lackawanna coaches, New Haven cabooses, Fairmont motor cars', 'Heavyweight cars and track cars', 'Two New Haven cabooses and a set of the little motor cars track crews rode.')]
fares = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="bsr-cars-h"><h2 id="bsr-cars-h">Coach, first class or a table for four</h2>'
 '<p>On holiday trains you choose between three kinds of seat, and the price follows the seat, then the age. Coach is the standard Budd car seating with no trays. First Class costs about $10 more for a grown-up and puts you in the first class car, the only place with tables. A Table for Four is sold whole, for up to four riders of any age. The roster behind those seats is all diesel and mostly self-propelled Budd cars:</p>'
 + '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{a}</b><span>{b}</span></dt><dd>{c}</dd></div>' for a, b, c in roster) + '</dl>'
 + '<div class="amx-depots"><div>' + photo(P['rdc6126'], 'A single Budd rail diesel car numbered 6126 in green and silver coming around a bend through summer woods', 'B&amp;M 6126 out on the line.')
 + '</div><div>' + photo(P['fl9'], 'Close view of the New Haven FL9 diesel nose with its number 2024 at the Lenox platform', 'The FL9 at Lenox.') + '</div></div>'
 + '<p class="amx-note">Fares from the museum&rsquo;s FareHarbor pages; roster from the museum&rsquo;s site and its Lenox Station page, read December 8, 2026. FareHarbor shows the final price before you pay.</p></section>\n')

ycal = [('January to April', 'Quiet months; volunteers work in the Lenox shop'),
        ('Memorial Day weekend', 'Lenox Station Museum opens on select Saturdays; Hoosac Valley weekend trains begin'),
        ('June to August', 'Weekend train rides from Adams; Lenox tours, Yokun Station and the Jitney on Saturdays'),
        ('September and October', 'Fall foliage rides, then pumpkin, ghost story and Halloween trains'),
        ('Late November', 'The Tinseliner starts the day after Thanksgiving, with adults-only holiday trains'),
        ('December', 'Tinseliner weekends until mid-month; this year the last train is December 19')]
opts = [('tinseliner-2027', 'Tinseliner 2027', True), ('summer-2027', 'Hoosac Valley summer rides', False), ('fall-2027', 'Pumpkin and Halloween trains', False),
        ('lenox-2027', 'Lenox Station opening day', False), ('adult-2027', 'Adults-only holiday nights', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="bsr-year-h"><h2 id="bsr-year-h">Hoosac Valley calendar and seat alerts</h2>
<p>The museum is open seasonally and run by volunteers, so there are long gaps. This is how a normal year falls, based on the museum&rsquo;s FAQ and its 2026 calendar.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="bsr-alert-h"><h3 id="bsr-alert-h">Hear when Adams opens the next trains</h3><p>Tick what you want and we will send one short note when tickets go on sale. The Tinseliner comes first.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the note</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This comes from Rally Takes the Train, a family train guide with no ties to the Berkshire Scenic Railway Museum. Unsubscribe with one click. <a href="/privacy">Our email privacy note</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go ----------
kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="bsr-kids-h"><h2 id="bsr-kids-h">Which Adams train fits which child</h2>
<ul class="amx-age" role="list"><li><b>Babies under 3</b><span>Ride on a lap for $4.24 in coach. Pick the 11:30 am Tinseliner on December 13 so the ride ends before nap time, and change diapers at the station: the train has no restroom.</span></li>
<li><b>3 to 8</b><span>The Tinseliner is made for this age. Bring a pencil case so the letter to Santa gets written before he reaches your row.</span></li>
<li><b>Big kids and train fans</b><span>A summer Hoosac Valley ride, then a Saturday at Lenox Station for the tour, the block station and the Jitney. Ask the guide about the Roger Williams cars.</span></li>
<li><b>Grown-ups only</b><span>Mistletoe Magic and Silent Night on the Rails on December 12, and the fall ghost tour train.</span></li></ul>
<p>The museum tells riders straight out that the train does not go through the Hoosac Tunnel, which is still a busy freight line; the narration covers its story instead, and the museum points out that a tunnel trip would be about 15 minutes of riding in total darkness. If your child is set on tunnels, the Western Gateway Heritage State Park visitor center in North Adams has exhibits about it. The Ashuwillticook Rail Trail runs right past the Adams platform, which makes a stroller walk or bike ride an easy add-on in warm weather.</p></section>
'''

MAPP = 'https://maps.app.goo.gl/JUXFA4PpZ43JDwLq9'
MAPL = 'https://www.google.com/maps/search/?api=1&amp;query=10%20Willow%20Creek%20Road%2C%20Lenox%2C%20MA%2001240'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="bsr-before-h"><h2 id="bsr-before-h">Park at 55 Depot, board at 4 Hoosac</h2>
<div class="amx-depots"><div><h3>Adams: every train ride</h3><p>Park at the Adams Visitor Center lot, 55 Depot Street (some older museum pages call it 3 Hoosac Street). Walk to the paved rail trail beside the visitor center building, turn left, cross Hoosac Street and go up the ramp to Adams Station, 4 Hoosac Street, just off Route 8. Do not park in the Berkshire Mill lot by the platform. {ext(MAPP, "Parking in Maps")}</p></div>
<div><h3>Lenox: the museum</h3><p>Lenox Station Museum is at 10 Willow Creek Road, Lenox, MA 01240, about 20 miles south of Adams. No train rides start here; only the Jitney runs in the yard during tours. {ext(MAPL, "Lenox in Maps")}</p></div></div>
<ul class="amx-dos" role="list"><li><b>Arrive 45 minutes early for holiday trains.</b> The booking pages ask for that much time to park, use the restroom and check in; the general FAQ says 30 minutes for regular trips. Trains leave on time and will not wait.</li><li><b>Check in at the green railcar.</b> Every ticket is will call. The green car on the platform is the ticket window, gift shop and mini-museum; give the name on your booking.</li><li><b>Restrooms are in the station building, not on the train.</b></li><li><b>Buy online.</b> Walk-up seats at Adams are sold only if any are left, and all sales are final.</li><li><b>Wheelchairs.</b> The Adams platform has an ADA ramp and the crew will help with boarding, but the historic cars cannot fit a standard width, non-transfer wheelchair. Call before you book.</li><li><b>Leave the dog home.</b> Trained service animals only; emotional support and comfort animals are not allowed.</li><li><b>Dress for the car.</b> Heat works well in winter; summer air conditioning is 1950s vintage.</li><li><b>Phone hours are short.</b> The train day info line is answered only in the hour before and during operating hours; the main number, (413) 637-2210, is voicemail (fax (413) 637-4965).</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Fares, hours and policies as the museum posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}</section>
'''

support = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="bsr-people-h"><h2 id="bsr-people-h">Volunteers, a fire and a first paid director</h2>
<p>For more than 40 years the Berkshire Scenic Railway Museum, a 501(c)(3) educational nonprofit, has been run by volunteers, with train ticket sales as its main source of money and memberships, grants and gifts filling in. In January 2026 it hired Melanie Seiden, formerly of the New York State Council of School Superintendents, as its first executive director and first paid staff member. Museum president Tom Delasco said a strategic review had left the board a choice between reinventing the museum and planning to close; they chose to grow it as a cultural destination, with dreams of rides back to Stockbridge and bike and kayak service near October Mountain State Forest.</p>
<p>Then, on October 24, 2026, fire damaged New Haven 41. No one was hurt and the car can be restored, but it will take time, and the museum is raising money to finish Boston &amp; Maine 6126 so it can carry riders this holiday season. Buying a Tinseliner seat helps; so does a gift aimed at a specific project, a membership or a few Saturdays in the shop. The Boston Globe has also listed the museum among the Top 10 Things to Do in the Berkshires, it has Tripadvisor listings for Lenox and the Hoosac Valley rides, and its Hoosac Valley Facebook page has thousands of followers.</p>
<div class="amx-trip__act">{ext(SITE + "support", "Donate to the museum", "amx-btn")}{ext(SITE + "volunteer-opportunities", "Volunteer", "amx-btn")}{ext(SITE + "members-volunteers", "Membership", "amx-btn")}</div></section>
'''

share = '''<aside class="amx amx-share" aria-labelledby="bsr-share-h" data-ke-skip><img src="https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:800/4WCsQKzbQXG4DByP9wmV" alt="" width="800" height="428" loading="lazy" decoding="async"><div><h2 id="bsr-share-h">Sending this to the family group chat?</h2><p>One link with the last Tinseliner times, the parking walk and the no-restroom warning.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
srcs = [(SITE + 'our-history', 'Our History'), (SITE + 'faqs', 'FAQs'), (SITE + 'tickets', 'Tickets'), (SITE + 'lenox-museum', 'Lenox Station Museum'),
        (SITE + 'news', 'News: new executive director'), (SITE + 'support', 'Support')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis) + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">Berkshire Scenic Railway Museum: {t}{NT}</a></li>' for h, t in srcs)
       + f'<li><a href="{FHB}{I["tins"]}/calendar/2026/12/{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>The Tinseliner on FareHarbor{NT}</a></li>'
       + '</ul><p>Dates, seat status, fares and policies come from the museum&rsquo;s website and FareHarbor booking pages, read December 8, 2026; the fire and the B&amp;M 6126 appeal are from the museum&rsquo;s home page. Some history first came from Wikipedia and was checked against the museum&rsquo;s own history page. Photos are the museum&rsquo;s own.</p></details>')

FAQ = [
 ('Is there a Berkshire Scenic Railway Christmas train in 2026?', f'Yes. The Tinseliner, the museum&rsquo;s Santa train, runs from Adams Station. The remaining departures are Sunday, December 13 at 11:30 am, 1:30 and 3:30 pm, and Saturday, December 19 at 1, 3 and 5 pm, all open on December 8, 2026. Each trip is about 75 minutes with decorations, music, letters to Santa and a gift for every child. <a href="{TINS_PAGE}">Our Tinseliner guide</a> has more.'),
 ('How much are Tinseliner tickets?', 'With fees included, coach is $26.50 for ages 13 and up, $19.08 for ages 3 to 12 and $4.24 for a lap baby under 3. First Class is $37.10, $21.20 and $5.30. A Table for Four is $127.20 for up to four riders, with no lap babies. Group discounts do not apply to the Tinseliner.'),
 ('Where do Berkshire Scenic Railway train rides leave from?', 'Every Hoosac Valley train boards at Adams Station, 4 Hoosac Street, Adams, MA 01220, not in Lenox. Park at the Adams Visitor Center, 55 Depot Street, and follow the rail trail across Hoosac Street to the platform. Avoid the Berkshire Mill lot next to the tracks.'),
 ('Does the Hoosac Valley train go through the Hoosac Tunnel?', 'No. The tunnel is an active freight line, so the train stays in the valley between Adams and North Adams. The narration tells the tunnel&rsquo;s story, and the Western Gateway Heritage State Park visitor center in North Adams has exhibits on it. There is no public train schedule through the tunnel.'),
 ('How long is the Hoosac Valley train ride?', 'A round trip between Adams and North Adams takes about 60 to 75 minutes; the Tinseliner runs about 75 minutes and the adults-only holiday trains about 60. You stay aboard the whole time on regular trips.'),
 ('When does the Hoosac Valley Train Ride run?', 'Most weekends from Memorial Day weekend to the end of October, with special event trains after that, including the Tinseliner from the day after Thanksgiving into mid-December. The 2027 dates were not posted on December 8, 2026; the ticket alert on this page will tell you when they are.'),
 ('Is the Lenox Station Museum open?', 'Not in winter. Lenox Station closed for 2026 on September 5 and reopens Memorial Day weekend 2027, from 10 am to 2 pm on select Saturdays through Labor Day, not on federal holidays. Visits are guided tours of the 1903 depot, Yokun Station and the yard, with a ride on the Lenox Jitney.'),
 ('Are there restrooms on the Berkshire Scenic train?', 'No. Use the restrooms at Adams Station before boarding; the town provides them at the visitor center end too. With small children, plan the bathroom stop as part of arriving early.'),
 ('Is the train wheelchair accessible?', 'Partly. Adams Station has an ADA compliant ramp for level boarding and the crew will help, but the historic Budd cars and coaches cannot take a standard width, non-transfer wheelchair. Call (413) 637-2210 or use the contact form before you book.'),
 ('Can I bring my dog on the train?', 'No. The museum has a strict no pets rule and welcomes only trained service animals as defined by the ADA. Emotional support, comfort and companion animals are not allowed.'),
 ('What are Mistletoe Magic and Silent Night on the Rails?', 'Two adults-only holiday trains on Saturday, December 12, 2026, each at 3 and 5 pm for about an hour. Mistletoe Magic is a cabaret with vocalists Samantha Talora and Ron Ramsay, from $42.40 a seat or $148.40 for a table of four. Silent Night is a quiet decorated car with holiday music for couples, $26.50 a seat.'),
 ('What happened to New Haven 41?', 'A fire damaged the Budd car New Haven 41 on October 24, 2026. No one was hurt and the museum says it can be restored. Volunteers have been working to finish Boston &amp; Maine 6126 so it can carry riders this holiday season, and the museum is taking donations for it.'),
 ('What kind of train does the Berkshire Scenic Railway use?', 'Classic diesels, chiefly a 1955 Budd Rail Diesel Car, the type that served the Hoosac Valley route in its passenger days. The collection at Lenox adds ALCO, EMD and GE diesels, an FL9, the Roger Williams cars, Lackawanna coaches and New Haven cabooses.'),
 ('Do you need to buy Berkshire Scenic Railway tickets in advance?', 'It is strongly advised. Online tickets guarantee a seat and come with an email confirmation; walk-up seats at Adams are sold only if any are left. All sales are final unless the museum cancels, and every ticket is will call at the green railcar on the platform.'),
 ('Are there group rates or charters?', 'Groups of 20 or more get a discount on summer excursions and fall foliage trains, but not on special event trains like the Tinseliner. Groups of 60 or more must charter the whole train on RDC days. Write to charters@berkshirescenicrailroad.org or groups@berkshiretrains.org.'),
 ('When was the Berkshire Scenic Railway Museum founded?', 'In 1984, from John W. Herbert&rsquo;s 1983 &ldquo;Steam Dreams&rdquo; proposal. Trains ran from Lee to Great Barrington until 1989, Lenox Station was donated in 1987, rides ran Lenox to Stockbridge from 2003 to 2011, and the Hoosac Valley ride began in the fall of 2015.'),
 ('How can I volunteer or join?', 'Use the contact form on berkshiretrains.org and pick membership, volunteering or donations. The museum still runs on volunteers on the train, in the Lenox shop and at the station, alongside its first executive director.'),
 ('What other train museums are near the Berkshire Scenic Railway Museum?', 'In straight-line miles from Lenox: the Chester Railway Station &amp; Museum about 17, the Shelburne Falls Trolley Museum about 33 (about 19 from Adams), the Connecticut Trolley Museum in East Windsor about 46, the Railroad Museum of New England in Thomaston about 48, and the Trolley Museum of New York and the Catskill Mountain Railroad in Kingston, New York, about 47.'),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Berkshire Scenic Railway and the Tinseliner: <em>{len(FAQ)} questions riders ask</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "The Tinseliner"), ("story", "From Lee to Adams"), ("museum", "Lenox Station"), ("trips", "Adult nights and summer rides"),
    ("cars", "Seats and roster"), ("year", "Calendar and alerts"), ("kids", "Trips by age"), ("before", "Before you go"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
OP = {"@id": U + '#operator'}
ADAMS = {"@type": "Place", "name": "Adams Station", "address": {"@type": "PostalAddress", "streetAddress": "4 Hoosac Street", "addressLocality": "Adams", "addressRegion": "MA", "postalCode": "01220", "addressCountry": "US"}}
def tt(idk, name, desc, low, high, url, dur, extra=None):
    n = {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": OP, "touristType": "Families",
         "itinerary": ADAMS, "offers": {"@type": "AggregateOffer", "lowPrice": low, "highPrice": high, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/InStock"}}
    if dur: n["duration"] = dur
    if extra: n.update(extra)
    return n
FHU = lambda k: f'https://fareharbor.com/embeds/book/berkshiretrains/items/{I[k]}/calendar/2026/12/'
trips = [
 tt('tinseliner', 'The Tinseliner', 'Santa train from Adams Station through the Hoosac Valley, about 75 minutes, with holiday decorations, music, letters to Santa and a visit and gift from Santa and Mrs. Claus. Remaining 2026 departures: December 13 at 11:30 am, 1:30 pm, 3:30 pm; December 19 at 1, 3 and 5 pm.', 4.24, 127.2, FHU('tins'), 'PT75M'),
 tt('mistletoe-magic', 'Mistletoe Magic cabaret train', 'Adults-only holiday cabaret train with vocalists Samantha Talora and Ron Ramsay, December 12, 2026 at 3 and 5 pm, about 60 minutes.', 42.4, 148.4, FHU('mist'), 'PT60M', {"touristType": "Adults"}),
 tt('silent-night', 'Silent Night on the Rails', 'Adults-only quiet holiday train for couples in a decorated car with holiday music, December 12, 2026 at 3 and 5 pm, about 60 minutes.', 26.5, 26.5, FHU('silent'), 'PT60M', {"touristType": "Couples"}),
 tt('hoosac-valley', 'Hoosac Valley Train Ride', 'Narrated round trip of 60 to 75 minutes between Adams and North Adams aboard a 1955 Budd Rail Diesel Car, most weekends from Memorial Day weekend to the end of October.', None, None, SITE + 'tickets', 'PT75M')]
trips[-1]['offers'] = {"@type": "Offer", "url": SITE + 'tickets', "availability": "https://schema.org/PreOrder"}
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        n['description'] = 'Founded in 1984, the Berkshire Scenic Railway Museum preserves the railroad history of the Berkshires at its restored 1903 New Haven depot in Lenox and runs the Hoosac Valley Train Ride and the Tinseliner Santa train from Adams Station in Adams, Massachusetts.'
        n['foundingDate'] = '1984'
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "dayOfWeek": "https://schema.org/Saturday", "opens": "10:00", "closes": "14:00", "validFrom": "2027-05-29", "validThrough": "2027-09-04", "description": "Lenox Station Museum, select Saturdays; exact dates posted each spring"}]
        n['priceRange'] = '$4.24 to $127.20'
        n['isAccessibleForFree'] = False
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("Tinseliner 2026", "December 13 at 11:30 am, 1:30 pm, 3:30 pm; December 19 at 1, 3, 5 pm; coach $26.50 ages 13+, $19.08 ages 3 to 12, $4.24 lap; First Class $37.10, $21.20, $5.30; table for four $127.20"),
            ("Adults-only holiday trains", "Mistletoe Magic and Silent Night on the Rails, December 12, 2026, 3 and 5 pm"),
            ("Train boarding", "Adams Station, 4 Hoosac Street, Adams, MA 01220; parking at 55 Depot Street"),
            ("Ride length", "60 to 75 minutes round trip, Adams to North Adams"),
            ("Equipment", "Diesel; 1955 Budd Rail Diesel Car"),
            ("Accessibility", "ADA ramp at Adams; historic cars cannot take standard non-transfer wheelchairs; no restrooms on board")]]
        n['image'] = [P['line'][0], P['drone'][0], P['fl9'][0]]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
        for a in n.get('amenityFeature', []):
            if a.get('name') == 'Accessibility information':
                a['value'] = 'Adams Station has an ADA compliant ramp for level boarding, but the historic cars cannot accommodate standard width, non-transfer wheelchairs. Trained service animals only.'
    if n.get('@id') == U + '#operator':
        n['foundingDate'] = '1984'
        n['founder'] = {"@type": "Person", "name": "John W. Herbert"}
        n['employee'] = {"@type": "Person", "name": "Melanie Seiden", "jobTitle": "Executive Director"}
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .bsr-board", "#christmas .amx-tbl"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Berkshire Scenic Railway Museum, Tinseliner, Tinseliner Adams MA, Hoosac Valley Train Ride, Adams MA train ride, Berkshire train rides, Lenox Station Museum, Hoosac Valley Explorer, Mistletoe Magic train, Berkshires Christmas train"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
    if n.get('@id') == U + '#nearby':
        for it in n.get('itemListElement', []):
            pass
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
              'NAMES={"tinseliner-2027":"Tinseliner 2027","summer-2027":"Hoosac Valley summer rides","fall-2027":"Pumpkin and Halloween trains","lenox-2027":"Lenox Station opening day","adult-2027":"Adults-only holiday nights"}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Berkshire Scenic Railway Museum: Tinseliner times from Adams, fares and Lenox Station"'),
             ('"arkansas-missouri"', '"berkshire-scenic"'), ('"amx-1"', '"amx-berkshire-1"'), ('"ar-springdale"', '"ma-adams"'),
             ('"Arkansas & Missouri Railroad"', '"Berkshire Scenic Railway Museum"'), ('"Springdale"', '"Adams"'), ('"Arkansas"', '"Massachusetts"'),
             ('"Pick at least one trip."', '"Tick one train first."'),
             ('"The trips, cars and fares for the A&M train: "', '"Tinseliner times, seats and parking for the Berkshire Scenic Railway in Adams: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-bsr">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
.rtt-post.rtt-post.amx-page .bsr-board>li>span .amx-chip{display:inline-flex;margin:8px 8px 4px 0}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img{width:100%;height:auto}
.rtt-post.rtt-post.amx-page .amx-tbl table{table-layout:fixed}
.rtt-post.rtt-post.amx-page .amx-tbl th,.rtt-post.rtt-post.amx-page .amx-tbl td{min-width:0;overflow-wrap:anywhere}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + dm2 + ways + fares + year + kids + before + support + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-massachusetts"><span aria-hidden="true">&larr;</span> All train museums in Massachusetts</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com/dp', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
for m in re.findall(r'href="https://fareharbor[^"]*"', NEW):
    assert 'asn=fhdn' in m, m
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), NEW.count('asn=fhdn'), len(FAQ))
