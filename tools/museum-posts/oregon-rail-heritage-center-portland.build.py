# Oregon Rail Heritage Center (Portland OR), Dec 8 2026 (agent W): A&M (amx) design, RULE ZERO + RULE ONE.
# Original: no kids mode, not Museum Verified. Kept: crumb, badges, highlights, glance/contact panel, passport + share row,
# Don't miss, Only here, nearby (zoo label fixed), more links, claim, sources, crosslinks, every true fact.
# Removed: flip book (rtt-s1), Bring Rally along, generic coloring book button and coloring box, Amazon card.
# Book JSON-LD node left as it is (Matt deciding site-wide).
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'oregon-rail-heritage-center-portland'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
S = 'https://orhf.org'
RIDE = '/christmas-train-rides/oregon/holiday-express-portland'
TAGS = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
HX, WKND, ADM, NTD, DAD, GIFT = 334096, 478788, 699839, 719041, 548042, 563268
def fh(pk, avail=None, cal=False):
    tail = f'availability/{avail}/book/' if avail else ('calendar/2026/12/' if cal else '')
    return f'https://fareharbor.com/embeds/book/orhf/items/{pk}/{tail}?full-items=yes&amp;flow=no&amp;{TAGS}'
FH_ALL = f'https://fareharbor.com/embeds/book/orhf/?full-items=yes&amp;{TAGS}'
FS = lambda h, w=1600: f'https://cdn.filestackcontent.com/rotate=deg:exif/resize=width:{w}/{h}'
CR_FH = 'Photo: Oregon Rail Heritage Center, via its FareHarbor booking page.'
fhb = lambda u, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
fhl = lambda u, t: f'<a href="{u}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>{t}{SR}</a>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
al = lambda k, label, cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'
def fig(src, alt, cap, w, h, credit=CR_FH):
    return (f'<figure class="amx-ph"><img src="{src}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>{credit}</span></figcaption></figure>')
def one(s, a, b):
    assert s.count(a) == 1, (s.count(a), a[:90]); return s.replace(a, b)

# ---------------------------------------------------------------- head (kept pieces from the original top)
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
row = re.search(r'<p class="rtt-mp-row">[\s\S]*?</p>', ORIG).group(0)
assert 'rtt-mu-pass' in row
cb0 = row.index('<style>.rtt-post a.rtt-mp-cb'); cb1 = row.index('</a>', row.index('id="coloringbooks"')) + 4
row = row[:cb0] + row[cb1:]                      # generic coloring book: not Museum Verified, removed (RULE ZERO)
assert 'coloring' not in row.lower() and 'rtt-hx-share' in row
badges = re.search(r'<p class="rtt-mu-badges">[\s\S]*?</p>', ORIG).group(0)
badges = one(badges, '<span class="rtt-mu-tag rtt-mp-status">Open Thursday to Sunday, 1 pm to 5 pm</span>',
             '<span class="rtt-mu-tag rtt-mp-status">Open Thursday to Sunday, 1 pm to 5 pm</span><span class="rtt-mu-tag">Holiday Express to December 27, 2026</span>')
hl = re.search(r'<ul class="rtt-mp-hl"[\s\S]*?</ul>', ORIG).group(0)
hl = one(hl, '<li>Holiday Express steam trains</li>', '<li>Holiday Express behind Polson No. 2</li>')
LEDE_HTML = ('The Oregon Rail Heritage Center is a working museum in Portland&rsquo;s Central Eastside where the city&rsquo;s historic steam locomotives, including the Daylight-painted Southern Pacific 4449, are kept, repaired and run by a nonprofit and its volunteers. '
  'Every December its Holiday Express carries Santa and his elves along the Willamette River behind a 1912 logging engine, and the rest of the year the 20,000-square-foot enginehouse is open Thursday to Sunday afternoons.')
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="OR">\n' + crumb
 + '<p class="rtt-post__meta"><span>Portland, Oregon &middot; Updated December 8, 2026 &middot; 15 min read</span></p>'
 + badges + f'<p class="rtt-post__lede">{LEDE_HTML}</p>' + hl + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
cal = json.load(open(os.path.join(D, 'fh/cal12.json')))['calendar']
def t12(hm):
    h, m = int(hm[:2]), hm[3:]
    s = f'{h % 12 or 12}' + ('' if m == '00' else ':' + m) + (' am' if h < 12 else ' pm')
    return s
DAYS, OPEN, GONE = [], 0, 0
for w in cal['weeks']:
    for d in w['days']:
        if d['month'] != 'current' or not d['availabilities'] or d['at'] < '2026-12-08':
            continue
        slots = []
        for a in d['availabilities']:
            ok = a.get('is_bookable') and not a.get('is_sold_out')
            slots.append((a['start_at'][11:16], a['pk'], ok))
        slots.sort(); DAYS.append((d['at'], d['name'][:3], slots))
        OPEN += sum(1 for s in slots if s[2]); GONE += sum(1 for s in slots if not s[2])
def dlabel(at): return f'Dec {int(at[8:])}'
def chip(at, hm, pk, ok):
    if ok:
        return f'<a class="amx-chip orh-open" href="{fh(HX, pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="holiday">{t12(hm)}{SR}</a>'
    return f'<span class="amx-chip orh-gone">{t12(hm)}<span class="rtt-sr"> sold out</span></span>'
board = ('<dl class="amx-roster orh-board">' + ''.join(
    f'<div><dt><b>{dlabel(at)}</b><span>{dn}</span></dt><dd><p class="orh-chips">' + ''.join(chip(at, hm, pk, ok) for hm, pk, ok in sl) + '</p></dd></div>'
    for at, dn, sl in DAYS) + '</dl>')
SOLD = '; '.join(f'{dlabel(at)} at ' + ' and '.join(t12(hm) for hm, pk, ok in sl if not ok) for at, dn, sl in DAYS if any(not s[2] for s in sl))
print('open', OPEN, 'gone', GONE, '|', SOLD)

xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="orh-xmas-h"><h2 id="orh-xmas-h">Santa rides behind Polson No. 2</h2>'
 '<p>The Holiday Express has been a Portland December habit since 2005. You board at the heritage center on Water Avenue, settle into a heated vintage coach, and a steam locomotive strung with holiday lights pulls the train south on the Oregon Pacific Railroad&rsquo;s track beside the Willamette for a round trip of about 45 minutes. Santa and his elves work their way through every car, stopping to say hello and pose for pictures. For 2026 the railroad names its engine as Polson Logging Company No. 2, a 1912 Baldwin Mikado that hauled timber in Washington until the end of steam there in 1962.</p>'
 '<p>The ticket also covers admission to the center, so plan time before or after the ride for the big engines, the gift shop, and the hot cocoa, coffee and cookies sold inside (they can come with you on the train, which has no snack counter and no restrooms).</p>'
 + fig(FS('H3FkN1YdRl6jjBrzxquG'), 'A small black steam locomotive numbered 2, wrapped in colored holiday lights and venting steam at night in front of the lit glass front of the Oregon Rail Heritage Center', 'Polson No. 2 dressed for the Holiday Express outside the enginehouse.', 2560, 1673)
 + '<ol class="amx-list" role="list">'
 + xtrip('45', 'minutes on the river', f'<a href="{RIDE}">Holiday Express</a>', 'November 27 to December 27, 2026 &middot; Fridays to Sundays, plus December 21 to 23 &middot; departures 10 am to 7 pm',
   '<p>Weekend days run seven trains, at 10 and 11:30 am and 1, 2:30, 4, 5:30 and 7 pm. Friday and Monday, December 21, have only the 4, 5:30 and 7 pm trains; Tuesday and Wednesday, December 22 and 23, start at 2:30 pm; and the last weekend, December 26 and 27, starts at 11:30 am. The museum&rsquo;s own advice: daytime trains are better for river scenery and wildlife, and the dusk trains show off the lights.</p>'
   '<p class="amx-trip__fare">2026 fares: $35 adults 14 and up, $32 seniors 65 and up and military (show ID), $25 ages 3 to 13, under 3 free on a lap, and a $105 Family Pass for two adults and two children. A service charge is added at checkout; the adult ticket came to $37.10 on FareHarbor.</p>',
   fhb(fh(HX, cal=True), 'Pick a Holiday Express train', 'holiday') + f'<a class="amx-link" href="{RIDE}">Our Holiday Express ride guide</a>', 'amx-trip amx-trip--xmas')
 + '</ol>'
 f'<h3 class="amx-h3">Holiday Express trains still open after December 8</h3>'
 f'<p>This board copies the museum&rsquo;s FareHarbor calendar as it stood on December 8, 2026: {OPEN} departures were still bookable and {GONE} had sold out ({SOLD}). Tap a time to go straight to that train. The museum says many trains sell out, so do not count on walking up.</p>'
 + board
 + '<p class="amx-note">Dates, times and fares from orhf.org/holiday-express and the museum&rsquo;s FareHarbor listing, checked December 8, 2026. Earlier in the season some departures carried a 10% discount; none of the remaining ones did.</p>'
 + fig(FS('e4ctKhMCTt2MK8FrhQqK'), 'Santa in a red suit and glasses sitting in a vintage coach seat beside a smiling father holding a baby and a toddler in a gray cap', 'Santa and his elves visit every car on every Holiday Express.', 2560, 1782)
 + '<ul class="amx-dos" role="list">'
 '<li><b>Be at Will Call 20 minutes before your train.</b> Check-in there gets you a souvenir ticket and directions to the platform; boarding starts 15 minutes out, and the train leaves on the minute.</li>'
 '<li><b>Allow for freight.</b> Trains on the Central Eastside crossings can hold up cars for a long time. The museum&rsquo;s parking and train map shows routes that avoid them, or ride the MAX Orange Line or the Streetcar.</li>'
 '<li><b>Leave the stroller.</b> Riders climb seven steps and walk about 85 feet to a seat, and strollers, wheelchairs and mobility devices cannot go aboard; the center stores them while you ride.</li>'
 '<li><b>Changing plans.</b> Train tickets can be exchanged for another day or time up to 6 days ahead if there is room, refunds need 14 days&rsquo; notice, and no-shows pay full price. If the museum cancels for weather, you get a full refund or credit.</li>'
 '<li><b>Members ride for less.</b> Rail Fan members get 10% off two or four train tickets a year, and Patron members two or four free tickets. More Santa trains around the state are in our <a href="/blog/christmas-train-ride-oregon">Oregon Christmas train guide</a>, and the rest of the season in <a href="/christmas-events/oregon">Oregon Christmas events for kids</a>. ' + al('holiday-2027', 'Tell me when 2027 Holiday Express tickets open', 'amx-link') + '</li></ul></section>')

# ---------------------------------------------------------------- 2. History
ERAS = [('1958', 'A gift to the city', 'Southern Pacific 4449, Spokane, Portland &amp; Seattle 700 and Union Pacific 3203 are donated to Portland and set out behind a chain-link fence at Oaks Amusement Park.'),
        ('1974', 'The Freedom Train', 'The 4449 is restored to pull the American Freedom Train through all 48 contiguous states for the Bicentennial.'),
        ('1987', 'Into the roundhouse', 'The 700 moves into the 1941 Brooklyn Roundhouse, where Pacific Railroad Preservation Association volunteers start restoring it. Over two decades all three engines end up there.'),
        ('1990', 'The 700 steams', 'Pressure lifts the 700&rsquo;s safety valves at 9:35 am on May 8, and on May 15 she backs out of her stall under her own power for the first time since 1956.'),
        ('2009', 'A new site', 'With the roundhouse in the way of Union Pacific&rsquo;s yard plans, the Oregon Rail Heritage Foundation signs a lease for about three acres near OMSI.'),
        ('2011', 'Ground broken', 'Construction of the enginehouse begins in October.'),
        ('2012', 'Moving day', 'The engines roll to the new site on June 26, go indoors in July, and the center opens on September 22.'),
        ('2024', 'A Shay comes inside', 'Mount Emily Lumber Company Shay No. 1 moves into the center in October to begin restoration.'),
        ('2026', 'Admission begins', 'After years of free entry, the center starts charging admission in January.')]
SVG = ('<figure class="amx-prof orh-line" aria-labelledby="orh-line-c"><svg viewBox="0 0 440 250" role="img" aria-labelledby="orh-line-t orh-line-d"><title id="orh-line-t">Where the trains run</title>'
 '<desc id="orh-line-d">A sketch of the excursion route. Trains leave the Oregon Rail Heritage Center on SE Water Avenue, next to OMSI, and run south on the east bank of the Willamette River along the Springwater Corridor toward Oaks Park, then return the same way. The city skyline is across the river to the north and west.</desc>'
 '<path d="M150 0 C 160 60 120 110 140 160 S 200 230 230 250" fill="none" stroke="#1f3326" stroke-width="26" stroke-opacity=".12"/>'
 '<path d="M190 34 C 205 80 175 120 196 160 S 250 214 300 226" fill="none" stroke="#231c19" stroke-width="3"/>'
 '<path d="M190 34 C 205 80 175 120 196 160 S 250 214 300 226" fill="none" stroke="#b8862a" stroke-width="7" stroke-opacity=".35" stroke-dasharray="2 10"/>'
 '<g class="amx-svg-dot"><circle cx="190" cy="34" r="8"/><circle cx="300" cy="226" r="6"/></g>'
 '<g class="amx-svg-l"><text x="206" y="30">Oregon Rail Heritage Center</text><text x="206" y="48">SE Water Ave, beside OMSI</text>'
 '<text x="312" y="222">Oaks Park</text><text x="210" y="140">Springwater Corridor</text></g>'
 '<g class="amx-svg-trip"><text x="20" y="96">Willamette River</text><text x="20" y="20">Skyline views</text></g></svg>'
 '<figcaption id="orh-line-c">A sketch, not to scale. Every ride is a round trip from the center; the Holiday Express and weekend rides both take about 45 minutes.</figcaption></figure>')
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="orh-story-h"><h2 id="orh-story-h">Given to the city, kept by volunteers</h2>'
 '<p>Most railroad museums begin with a railroad. This one began with a city that had been handed three retired steam locomotives and could not bring itself to scrap them. In 1958 the railroads donated Southern Pacific 4449, Spokane, Portland &amp; Seattle 700 and Union Pacific 3203 to the City of Portland, which still owns all three. They went on outdoor display at Oaks Amusement Park, behind a chain-link fence and open to the Oregon rain for years.</p>'
 '<h3 class="amx-h3">Fence, roundhouse, enginehouse</h3>'
 '<p>The first rescue came in 1974, when the 4449 was restored to pull the American Freedom Train through all 48 contiguous states for the nation&rsquo;s Bicentennial. Over the next two decades the engines moved one by one to the Brooklyn Roundhouse, a 1941 building in Union Pacific&rsquo;s Brooklyn Rail Yard in southeast Portland, and volunteers brought the 700 back to steam there in May 1990. When Union Pacific&rsquo;s plans to expand the yard meant the roundhouse would come down, the groups caring for the engines, rail fan organizations and the city&rsquo;s parks bureau formed the Oregon Rail Heritage Foundation. It reached a lease in 2009 for a site of about three acres near OMSI and broke ground in October 2011.</p>'
 + SVG +
 '<p>The engines rolled to the new site on June 26, 2012 and moved indoors that July, and the Oregon Rail Heritage Center opened on September 22, 2012. It was paid for mostly with donations, plus a $1 million loan from the city. The foundation is a 501(c)(3) nonprofit with a volunteer board, and it says thousands of volunteer hours have gone into keeping these engines alive.</p>'
 '<h3 class="amx-h3">The turntable that outlived its roundhouse</h3>'
 '<p>The Brooklyn Roundhouse was demolished, but its 1924 American Bridge Company turntable was saved, restored after a major fundraising push and set into a new pit at the center. It now sits in the entrance plaza, the one piece of the old roundhouse visitors can still walk up to.</p>'
 '<dl class="amx-roster orh-era">' + ''.join(f'<div><dt><b>{y}</b><span>{n}</span></dt><dd>{t}</dd></div>' for y, n, t in ERAS) + '</dl>'
 + fig(FS('BdONjGRqTbm5L8zl2Sl4', 800), 'Southern Pacific 4449 in red, orange and black Daylight colors standing on the tracks outside the glass and steel Oregon Rail Heritage Center building', 'Southern Pacific 4449 outside the enginehouse it has called home since 2012.', 800, 537)
 + '</section>')

dm = re.search(r'<div class="rtt-mp-dm">[\s\S]*?</ol></div>', ORIG).group(0)
only = re.search(r'<aside class="rtt-mp-unique rtt-rv"[\s\S]*?</aside>', ORIG).group(0).replace('rtt-mp-unique rtt-rv', 'rtt-mp-unique amx-only')
ROSTER = [('SP 4449', '1941 Lima 4-8-4 Northern, the only surviving GS-4 of 28 built in 1941 and 1942; Coast Daylight and Shasta Route, retired 1957, Freedom Train 1974. Owned by the city. Operational.'),
          ('SP&amp;S 700', '1938 Baldwin 4-8-4; pulled the Empire Builder, then the North Bank Limited, retired 1956, back in steam 1990. Owned by the city. Operational, and on the National Register of Historic Places.'),
          ('UP 3203', '1905 Baldwin 4-6-2 Pacific, built as Oregon Railroad &amp; Navigation 197; retired 1958. Owned by the city. Under restoration by the Friends of UP 3203.'),
          ('Polson No. 2', '1912 Baldwin 2-8-2 logging Mikado, built as Saginaw Timber Co. No. 2; Polson Logging from 1939, Rayonier from 1948, steam until March 1962. On loan from the Albany &amp; Eastern. Pulls the Holiday Express and steam specials.'),
          ('Shay No. 1', '1923 Lima three-truck geared Shay from the Mount Emily Lumber Company; ran at Cass Scenic Railroad in West Virginia from 1970, back in Oregon in 1994. Under restoration.'),
          ('BNSF 3613', '1972 EMD SW1000 switcher, the last end-cab switcher in BNSF revenue service in 2018; restored by the Albany &amp; Eastern and donated. Pulls the weekend rides.'),
          ('UP 96', '1950 EMD SW7, rebuilt by Union Pacific as an SW10 in 1982; later the steam shop switcher in Cheyenne. Donated in 2014; a switch engine that sometimes powers rides.')]
museum = ('<section class="rtt-mp-sec amx" id="see" aria-labelledby="orh-see-h"><h2 id="orh-see-h">Two Northerns in steam under one roof</h2>'
 '<p>Admission gets you into the 20,000-square-foot enginehouse, where the big locomotives sit on their tracks close enough to study the rods, rivets and paint. Around them are hands-on and visual exhibits on Pacific Northwest rail history, vintage railcars, and a working machine shop with lathes, presses, sandblasters, saws and boring machines of the kind every roundhouse once had. Parts for these engines often cannot be bought anywhere, so the crews make them, and on a visit you may see them welding, grinding, priming and painting.</p>'
 + fig(FS('hz3jTcltRNid74bzNiHw'), 'Two big steam locomotives inside a bright enginehouse: the black SP&amp;S 700 in front and the orange and red nose of Southern Pacific 4449 behind it, with exhibit panels alongside', 'SP&amp;S 700 and Southern Pacific 4449 side by side inside the enginehouse.', 2560, 1707)
 + '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at the center">' + dm + '</aside>'
 '<h3 class="amx-h3">Seven engines and who owns them</h3>'
 '<p>The three city engines are the stars, but four more live here, and two of them do most of the passenger work. The 4449 and the 700 are both fully operational, yet according to Wikipedia they have not pulled the museum&rsquo;s own excursions since fall 2022, because they are too heavy and long for the current condition of the Oregon Pacific track; smaller engines handle those trips.</p>'
 '<dl class="amx-roster orh-eng">' + ''.join(f'<div><dt><b>{a}</b></dt><dd>{b}</dd></div>' for a, b in ROSTER) + '</dl>'
 '<p>The museum&rsquo;s site tells the Shay&rsquo;s earlier life: retired in 1958, given to OMSI, lent to Cass for more than two decades and kept by the City of Prineville Railway from 1994. Wikipedia adds that the Oregon Historical Society donated it to the center in 2022. Outside, several vintage passenger coaches are kept on the grounds, and partner groups store other locomotives and freight cars here. The building faces a busy corridor, so Union Pacific freight, MAX light rail and the Portland Streetcar roll past the windows.</p>'
 + fig(FS('r0EIjeoSPCwky82EnUix'), 'Old green and gray machine tools, including a large boring mill and a drill press, lined up on a polished concrete floor inside a tall bright workshop', 'The machine shop, where parts for the steam engines are made by hand.', 1920, 1440)
 + only + '</section>')

# ---------------------------------------------------------------- 3. Other rides, fares, year
trips = ('<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="orh-rides-h"><h2 id="orh-rides-h">Open-air Saturdays and a steam weekend each month</h2>'
 '<p>Outside December the center runs two kinds of train, both round trips of about 45 minutes from the same platform and both including museum admission. The 2026 seasons are over, and no 2027 dates were on FareHarbor yet when we checked.</p>'
 + fig(FS('CVNnc3dITOKEVtSI9zQG', 1280), 'A rail line and a paved walking path running side by side along a green bank above the wide Willamette River, with wooded hills across the water', 'The track and the Springwater Corridor trail beside the Willamette.', 1280, 843)
 + '<ol class="amx-list" role="list">'
 + xtrip('4', 'trains a day', 'Weekend Train Rides', 'Saturdays and Sundays, May 23 to October 11 in 2026 &middot; 1, 2, 3 and 4 pm',
   '<p>Diesel switcher BNSF 3613 pulls an open-air car and a vintage air-conditioned coach along the Springwater Corridor, with the city skyline, the riverfront, paddleboarders, wildlife and the rides at Oaks Park on view. Advance tickets are recommended, and same-day walk-ups are sold when there is room.</p>'
   '<p class="amx-trip__fare">2026 fares: $17 adults 14 and up, $15 seniors 65 and up and military, $12 ages 3 to 13, under 3 free on a lap, $50 Family Pass for two adults and two children. Service charge added.</p>',
   fhb(fh(WKND), 'Weekend rides on FareHarbor', 'weekend', 'amx-link') + al('weekend-2027', 'Email me when 2027 rides open', 'amx-link'))
 + xtrip('1', 'steam weekend a month', 'Special event steam excursions', 'Themed trains pulled by a historic steam engine',
   '<p>One weekend a month brings a decorated steam train with a theme. In 2026 that meant the Shamrock Special on March 14 and 15, the Easter Bunny Express on April 4 and 5, National Train Day on May 9 and 10 (the 700 was in steam for it, almost 36 years after its 1990 revival) and the Father&rsquo;s Day Special on June 20 and 21. The center has also run a Valentine&rsquo;s Day train in this series.</p>'
   '<p class="amx-trip__fare">Priced separately for each event; tickets on the museum&rsquo;s train rides page.</p>',
   fhb(fh(DAD), 'Father&rsquo;s Day Special listing', 'steam', 'amx-link') + al('steam-2027', 'Alert me for 2027 steam weekends', 'amx-link'))
 + '</ol>'
 + fig(FS('MZJbyrRqRVK1JNWgNUHF', 1327), 'Families sitting on benches in a red open-air railcar with a lattice railing, the river and green hills beyond', 'A summer weekend ride in the open-air car.', 1327, 746)
 + '<h3 class="amx-h3">What a visit or a ride costs</h3>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Oregon Rail Heritage Center 2026 prices</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Adults 14+</th><th scope="col">Seniors 65+</th><th scope="col">Ages 3 to 13</th><th scope="col">Also</th></tr></thead><tbody>'
 '<tr><th scope="row">Holiday Express</th><td>$35</td><td>$32</td><td>$25</td><td>Military $32; Family Pass $105</td></tr>'
 '<tr><th scope="row">Weekend train ride</th><td>$17</td><td>$15</td><td>$12</td><td>Military $15; Family Pass $50</td></tr>'
 '<tr><th scope="row">Museum only</th><td>$6</td><td>$5</td><td>$4</td><td>Military $5; members free</td></tr>'
 '</tbody></table></div>'
 '<p>Children under 3 are free everywhere, riding on a lap on the trains. Every train ticket includes admission, so you only need a museum ticket if you are not riding. SNAP recipients get 50% off museum admission with their card, such as an Oregon Trail Card. Admission can be bought ahead ' + fhl(fh(ADM), 'on FareHarbor') + ' or at the door; gift cards are sold ' + fhl(fh(GIFT), 'online too') + '. ' + fhl(FH_ALL, 'Everything the center sells online') + '.</p>'
 '<p class="amx-note">Prices from orhf.org (Visit Us, Holiday Express, Weekend Train Rides and FAQs) and the FareHarbor listings, checked December 8, 2026.</p></section>')

SEASONS = [('holiday-2027', 'Holiday Express 2027', True), ('weekend-2027', 'Weekend train rides, summer and fall 2027', False),
           ('steam-2027', 'Steam weekends: Shamrock, Easter Bunny, Train Day, Father&rsquo;s Day', False)]
NAMES = {'holiday-2027': 'Portland Holiday Express 2027', 'holiday': 'Holiday Express', 'weekend': 'ORHC weekend train ride',
         'steam': 'ORHC steam excursion', 'weekend-2027': 'ORHC weekend rides 2027', 'steam-2027': 'ORHC steam weekends 2027'}
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="orh-year-h"><h2 id="orh-year-h">The ORHC year and seat alerts</h2>'
 '<p>The enginehouse is open Thursday to Sunday, 1 to 5 pm, all year except New Year&rsquo;s Day, Thanksgiving and Christmas. On train days it opens 30 minutes before the first departure. The trains follow this pattern, based on 2026:</p>'
 '<ul class="amx-cal" role="list"><li><b>February to April</b><span>Steam weekends for Valentine&rsquo;s Day, St. Patrick&rsquo;s Day (the Shamrock Special) and Easter (the Easter Bunny Express).</span></li>'
 '<li><b>May</b><span>National Train Day weekend, and the weekend ride season begins late in the month.</span></li>'
 '<li><b>June to mid October</b><span>Weekend Train Rides every Saturday and Sunday afternoon, plus the Father&rsquo;s Day Special in June.</span></li>'
 '<li><b>September</b><span>Holiday Express tickets go on sale; the museum gave September 2026 as the on-sale month.</span></li>'
 '<li><b>Thanksgiving weekend to the weekend after Christmas</b><span>The Holiday Express, Fridays to Sundays, plus the days just before Christmas.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="orh-alert-h"><h3 id="orh-alert-h">Hear when Portland&rsquo;s trains go on sale</h3><p>Tick what you want and we will send one short note when each goes on sale. In 2026 the weekend 4 and 5:30 pm Holiday Express trains were the first to sell out.</p>'
 '<fieldset><legend class="rtt-sr">Trains to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the on-sale note</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, not by the museum, and only about what you ticked. Unsubscribe with one click. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before, people, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="orh-kids-h"><h2 id="orh-kids-h">Matching the visit to the child</h2>'
 '<p>The scale of these engines is the draw: a 4-8-4 Northern up close is taller than the first floor of most houses, and the hands-on exhibits give little ones something to do with their hands. Afternoon hours and small ticket prices make it an easy add-on to a day at OMSI next door, and the passing MAX trains and streetcars are a free second show.</p>'
 '<ul class="amx-age" role="list"><li><b>Under 3</b><span>Free in the museum and free on a lap on every train. Bring a carrier rather than a stroller if you are riding, since strollers stay behind.</span></li>'
 '<li><b>Ages 3 to 6</b><span>A daytime Holiday Express, or a summer weekend ride in the open-air car, then a short loop of the enginehouse before nap time.</span></li>'
 '<li><b>Ages 7 to 13</b><span>A dusk Holiday Express for the lights, a steam weekend, and time in front of the machine shop asking how a part gets made.</span></li>'
 '<li><b>Teens and grown-up fans</b><span>The roster, the 1924 turntable, and a Patron membership with its behind-the-scenes tour (or the private cab tour at Conductor&rsquo;s Circle level).</span></li></ul>'
 + fig(FS('NHT1FF8yRuaHOJ0rBICa'), 'Close view of Santa with a white beard and glasses leaning in beside a smiling blond boy by a train window', 'A Holiday Express moment by the window.', 2560, 1458)
 + '<ul class="amx-dos" role="list"><li><b>Give them a mission.</b> Find the 4449&rsquo;s Daylight colors, the 700&rsquo;s number plate and the Shay&rsquo;s upright cylinders, then spot a MAX train out the window.</li>'
 '<li><b>Restrooms first.</b> They are in the center only; none on the trains.</li>'
 '<li><b>Party option.</b> Birthday packages for all ages reserve tables among the locomotives for up to 1&frac12; hours, outside public hours.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
assert panel.count('<div') == panel.count('</div>')
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>Weekend train rides along the Springwater Corridor, monthly themed steam excursions and the Holiday Express, all ticketed separately</dd>',
              '<dd>Holiday Express to December 27, 2026 ($35 adults, $25 ages 3 to 13); weekend rides May to October and monthly steam weekends. Train tickets include admission</dd>'),
             ('Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.', 'Hours and prices as the museum and its FareHarbor listings post them, checked December 8, 2026. Confirm before you go.')]:
    panel = one(panel, a, b)
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=Oregon%20Rail%20Heritage%20Center%2C%202250%20SE%20Water%20Ave%2C%20Portland%2C%20OR%2097214'
before = ('<section class="rtt-mp-sec amx" id="plan" aria-labelledby="orh-plan-h"><h2 id="orh-plan-h">The viaduct lot and the freight crossings</h2>'
 '<div class="amx-depots"><div><h3>Where to go</h3><p>2250 SE Water Avenue, Portland, OR 97214, in the Central Eastside Industrial District next to OMSI. Every train boards here. The mailing address is PO Box 42443, Portland, OR 97242, but use Water Avenue for directions.</p>'
 + ext(MAP, 'Directions') + '</div><div><h3>Without a car</h3><p>The MAX Orange Line, the Portland Streetcar A and B Loops and TriMet buses all pass right by the building, which is the surest way to avoid a freight train at a crossing.</p></div></div>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Free parking.</b> The lot is under the Highway 99 viaduct, across the MAX tracks from the front door.</li>'
 '<li><b>Freight delays.</b> Central Eastside crossings can stop traffic for a while. The museum&rsquo;s printable map marks routes around them; if you cannot avoid them, leave extra time.</li>'
 '<li><b>Access.</b> The center follows ADA regulations and lends wheelchairs inside. The historic coaches are exempt under the ADA: riders must manage seven steps and about 85 feet to a seat, and devices and strollers wait in the center. Questions go to (503) 233-1156.</li>'
 '<li><b>House rules.</b> Personal photos and video are encouraged in the center and on the train; commercial shoots need permission. Trained service animals are welcome. Lost and found is held at the center during open hours.</li>'
 '<li><b>Groups.</b> Docent-led group tours need a reservation and cost $4 a person (the museum says it will work with any group so cost is never a barrier), and the center rents out for private events outside public hours.</li></ul>'
 + panel + '</section>')
people = ('<section class="rtt-mp-sec amx" id="people" aria-labelledby="orh-people-h"><h2 id="orh-people-h">Who keeps 4449 in steam</h2>'
 '<p>The Oregon Rail Heritage Foundation runs the center with a small staff, led in 2026 by executive director Renee Devereux and chief mechanical engineer Luke Johnson, and a large corps of volunteers and docents. Partner groups do much of the locomotive work: the Friends of SP 4449, the Pacific Railroad Preservation Association for the 700, the Friends of UP 3203, the Pacific Northwest Chapter of the National Railway Historical Society and the Northwest Rail Museum. Portland Parks &amp; Recreation has a seat on the board. Memberships start at $50 a year and include free admission and 10% off in the gift shop, which also sells through an eBay store. Volunteers with welding or machining skills are especially welcome in the shop.</p>'
 '<div class="amx-trip__act">' + ext(S + '/volunteer/', 'Volunteer') + ext(S + '/membership/', 'Memberships') + ext(S + '/donate/', 'Donate') + ext(S + '/private-events-group-tours/', 'Parties and group tours') + '</div></section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
near = one(near, '<b>Washington Park &amp; Zoo Railway historic collection</b><span>Portland, Oregon, OR &middot; about 1 mi</span>', '<b>Washington Park &amp; Zoo Railway historic collection</b><span>Portland, OR &middot; about 3 mi</span>')
share_img = FS('H3FkN1YdRl6jjBrzxquG', 1200)
share = (f'<aside class="amx amx-share" aria-labelledby="orh-share-h" data-ke-skip><img src="{share_img}" alt="A small steam locomotive covered in holiday lights at night outside the Oregon Rail Heritage Center" width="1200" height="784" loading="lazy" decoding="async"><div><h2 id="orh-share-h">Going with cousins or grandparents?</h2><p>Send them the Holiday Express times still open, the fares and the viaduct parking tip in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native">Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (S + '/holiday-express/', 'ORHC: Holiday Express dates, schedule and prices'), (S + '/visit-us/', 'ORHC: Hours, admission, parking and accessibility'),
    (S + '/faqs/', 'ORHC: FAQs (tickets, exchanges, refunds)'), (S + '/weekend-train-rides/', 'ORHC: Weekend train rides and steam excursions'),
    (S + '/locomotives/', 'ORHC: Locomotives'), (S + '/about/', 'ORHC: Our story, board, staff and partners'),
    (S + '/machine-shop/', 'ORHC: Machine shop'), (S + '/membership/', 'ORHC: Membership levels'),
    (S + '/private-events-group-tours/', 'ORHC: Private events and group tours'), (S + '/blog/marking-a-milestone-the-sps-700s-historic-revival/', 'ORHC blog: the SP&amp;S 700&rsquo;s 1990 revival')]) + '</ul>', 1)
src = src.replace('</ul>', f'<li>{fhl(fh(HX, cal=True), "FareHarbor calendar: Holiday Express")}</li></ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
src = one(src, OLD, 'Hours, prices, rides, policies and the roster come from the museum&rsquo;s own website, and Holiday Express departures and fares from its FareHarbor booking pages, checked December 8, 2026. History from the museum and Wikipedia; first written October 19, 2026. Photos are the museum&rsquo;s own, from its FareHarbor listings.')

FAQ = [
 ('How do I get Oregon Rail Heritage Center tickets?', 'Museum admission can be bought ahead online or at the door. Train tickets, including the Holiday Express, are sold online through the museum&rsquo;s FareHarbor booking pages, linked from orhf.org, and include admission to the center. Walk-up train seats are sold only if there is room, and many Holiday Express trains sell out.'),
 ('When does the Holiday Express run in 2026?', f'November 27 to December 27, 2026: Fridays to Sundays, plus Monday to Wednesday, December 21 to 23. Weekend days have trains at 10 and 11:30 am and 1, 2:30, 4, 5:30 and 7 pm; Fridays and December 21 run at 4, 5:30 and 7 pm only, December 22 and 23 start at 2:30 pm, and December 26 and 27 start at 11:30 am. See our <a href="{RIDE}">Holiday Express guide</a>.'),
 ('How much is the Holiday Express?', '$35 for adults 14 and up, $32 for seniors 65 and up and military with ID, $25 for ages 3 to 13, free for children under 3 on a lap, or $105 for a Family Pass covering two adults and two children. A service charge is added to each ticket.'),
 ('Is the Holiday Express sold out?', f'Not entirely. On December 8, 2026 the museum&rsquo;s booking calendar showed {OPEN} departures between December 11 and 27 still open and {GONE} sold out. The ones gone were {SOLD}.'),
 ('Which steam engine pulls the Holiday Express?', 'For 2026 the museum lists Polson Logging Company No. 2, a 1912 Baldwin 2-8-2 logging locomotive on loan from the Albany &amp; Eastern Railroad. The big engines, SP 4449 and SP&amp;S 700, have not pulled the museum&rsquo;s own excursions since fall 2022, according to Wikipedia, because they are too heavy and long for the current track.'),
 ('Is Santa on the train?', 'Yes. Santa and his elves ride every Holiday Express and walk through the cars greeting riders, and photos with Santa are welcome. The cars are heated and decorated.'),
 ('What are the Oregon Rail Heritage Center hours?', 'Thursday to Sunday, 1 pm to 5 pm. It is closed on New Year&rsquo;s Day, Thanksgiving Day and Christmas Day. On train days the doors open 30 minutes before the first departure.'),
 ('How much is admission, and is it still free?', 'It is no longer free. Since January 2026 admission is $6 for adults 14 and up, $5 for seniors 65 and up and military with ID, $4 for ages 3 to 13, and free for children under 3 and members. SNAP recipients get 50% off, and every train ticket includes admission.'),
 ('Where do you park at the Oregon Rail Heritage Center?', 'Parking is free in the lot under the Highway 99 viaduct, across the MAX tracks from the front of the building. Freight trains at Central Eastside crossings can hold up cars, so check the museum&rsquo;s parking and train map or come by MAX Orange Line or Streetcar.'),
 ('Can you ride a train at the Oregon Rail Heritage Center outside Christmas?', 'Yes. In 2026 Weekend Train Rides ran Saturdays and Sundays from May 23 to October 11 at 1, 2, 3 and 4 pm, about 45 minutes behind diesel BNSF 3613 in an open-air car or a vintage coach ($17 adults, $12 ages 3 to 13). Themed steam weekends run about once a month. 2027 dates are not posted yet.'),
 ('How long is the train ride?', 'About 45 minutes round trip, for both the Holiday Express and the weekend rides, along the Willamette River from the center. Allow extra time to check in 20 minutes before departure and to see the museum.'),
 ('Can I change or refund train tickets?', 'Tickets can be exchanged for another day or time up to 6 days before your trip if space allows. Refunds must be requested 14 days ahead, and no-shows pay full price. If the museum cancels for weather, it issues a full refund or credit. Call (503) 233-1156.'),
 ('Is the Oregon Rail Heritage Center wheelchair accessible?', 'The center follows ADA regulations and has wheelchairs to borrow. The historic train cars are exempt: riders must climb seven stairs and walk about 85 feet to a seat, and wheelchairs, mobility devices and strollers are not allowed on board. The center stores them during the ride.'),
 ('Are there restrooms or food on the train?', 'No. Restrooms are inside the center only. Hot cocoa, coffee, water and cookies are sold in the center during the Holiday Express, with water, soft drinks and light snacks the rest of the year, and you can carry them aboard.'),
 ('Is the Oregon Rail Heritage Center good for toddlers?', 'Yes, for a short visit. Children under 3 are free, the engines are huge and close up, and trains pass outside. On rides, strollers stay in the center, so bring a carrier and plan to help little ones up the coach steps.'),
 ('Why is Southern Pacific 4449 famous?', 'She is the only surviving GS-4 out of 28 built by Lima in 1941 and 1942. She pulled the Coast Daylight in red, orange and black, retired in 1957, and was restored in 1974 to pull the American Freedom Train through all 48 contiguous states for the Bicentennial. She is still operational.'),
 ('When did the Oregon Rail Heritage Center open?', 'On September 22, 2012. The Oregon Rail Heritage Foundation built it after Union Pacific&rsquo;s yard plans meant the Brooklyn Roundhouse, home of the city&rsquo;s steam engines, would be torn down. Ground was broken in October 2011 and the engines moved in that summer.'),
 ('Can you have a birthday party there?', 'Yes. Birthday packages for all ages reserve tables among the locomotives for up to 1&frac12; hours, outside public hours. Group tours with a volunteer docent cost $4 a person with a reservation. Submit a request on orhf.org or call (503) 233-1156.'),
 ('How do I volunteer or become a member?', 'Use the Volunteer page on orhf.org or ask for the events and volunteer coordinator at (503) 233-1156; welders and machinists are wanted in the shop. Paid job openings are not posted on the website, so ask through the contact form. Memberships start at $50 a year and include free admission, 10% off in the gift shop and discounts or free tickets on trains at most levels.'),
 ('What else is near the Oregon Rail Heritage Center?', 'OMSI is right next door. The Portland Vintage Trolley and the Washington Park and Zoo Railway are in the city, the Oregon Pacific Railroad runs excursions nearby, and the Willamette Shore Trolley is about 6 miles south toward Lake Oswego.'),
]
strip_t = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">Oregon Rail Heritage Center: <em>{len(FAQ)} questions, answered</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Holiday Express'), ('story', 'How it began'), ('see', 'Inside and the roster'), ('rides', 'Rides and prices'),
    ('year', 'The year and alerts'), ('kids', 'By age'), ('plan', 'Getting there'), ('nearby', 'Nearby'), ('faq', 'Questions')]) + '</ol></nav>'

# ---------------------------------------------------------------- JSON-LD
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = strip_t(LEDE_HTML)
DESC = 'Oregon Rail Heritage Center, Portland: the Holiday Express steam train with Santa, departures still open, SP 4449 and the engine roster, hours, admission, parking and rides.'
ADDR = {"@type": "PostalAddress", "streetAddress": "2250 SE Water Ave", "addressLocality": "Portland", "addressRegion": "OR", "postalCode": "97214", "addressCountry": "US"}
PL = {"@type": "TrainStation", "name": "Oregon Rail Heritage Center platform, Portland", "address": ADDR}
FHU = lambda pk: f'https://fareharbor.com/embeds/book/orhf/items/{pk}/?full-items=yes&flow=no&asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
def trip(key, name, desc, offers, dur, url):
    return {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "itinerary": PL, "url": url, "duration": dur,
            "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/" + av} for n, p, av in offers]}
TT = [trip('holiday-express', 'Holiday Express, Portland', 'Steam train with Santa and his elves along the Willamette River from the Oregon Rail Heritage Center, pulled by Polson Logging No. 2 in heated, decorated vintage cars. November 27 to December 27, 2026; includes admission.',
           [('Adult 14+', 35, 'InStock'), ('Senior 65+ or military', 32, 'InStock'), ('Child 3 to 13', 25, 'InStock'), ('Family Pass, 2 adults and 2 children', 105, 'InStock')], 'PT45M', FHU(HX)),
      trip('weekend-rides', 'Weekend Train Rides, Oregon Rail Heritage Center', 'Diesel-hauled ride in an open-air car or vintage coach along the Springwater Corridor and the Willamette. 2026 season May 23 to October 11 at 1, 2, 3 and 4 pm; 2027 dates not yet posted.',
           [('Adult 14+', 17, 'OutOfStock'), ('Senior 65+ or military', 15, 'OutOfStock'), ('Child 3 to 13', 12, 'OutOfStock'), ('Family Pass', 50, 'OutOfStock')], 'PT45M', S + '/weekend-train-rides/')]
museum_id = None
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = DESC
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T17:00:00-08:00'; n['description'] = DESC
    if n.get('@id', '').endswith('#museum'):
        museum_id = n['@id']
        n['description'] = LEDE; n['priceRange'] = '$4 to $35'; n['telephone'] = '+1-503-233-1156'; n['address'] = ADDR
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Thursday", "https://schema.org/Friday", "https://schema.org/Saturday", "https://schema.org/Sunday"], "opens": "13:00", "closes": "17:00"}]
        n['isAccessibleForFree'] = False
        n['amenityFeature'] = [{"@type": "LocationFeatureSpecification", "name": "Train rides", "value": True}, {"@type": "LocationFeatureSpecification", "name": "Free parking", "value": True},
                               {"@type": "LocationFeatureSpecification", "name": "Accessibility information", "value": "Center follows ADA regulations and lends wheelchairs; historic train cars need 7 steps and an 85-foot walk, no wheelchairs or strollers aboard"}]
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission as posted', 'Hours as posted')] + [
            {"@type": "PropertyValue", "name": "Hours as posted", "value": "Thursday to Sunday, 1 pm to 5 pm; closed New Year's Day, Thanksgiving and Christmas"},
            {"@type": "PropertyValue", "name": "Admission 2026", "value": "Adults 14+ $6, seniors 65+ and military $5, ages 3 to 13 $4, under 3 and members free; SNAP 50% off"},
            {"@type": "PropertyValue", "name": "Holiday Express fares 2026", "value": "Adults $35, seniors and military $32, ages 3 to 13 $25, under 3 free on a lap, Family Pass $105; service charge added"},
            {"@type": "PropertyValue", "name": "Weekend train ride fares 2026", "value": "Adults $17, seniors and military $15, ages 3 to 13 $12, Family Pass $50"}]
        so = n.get('subjectOf'); so = so if isinstance(so, list) else ([so] if so else [])
        n['subjectOf'] = so + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip_t(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip_t(a)}} for i, (q, a) in enumerate(FAQ)]
assert museum_id
for t in TT: t['provider'] = {"@id": museum_id}
ld['@graph'] += TT
def walk(x):
    if isinstance(x, dict):
        assert x.get('@type') != 'Event', 'Event node'
        for v in x.values(): walk(v)
    elif isinstance(x, list):
        for v in x: walk(v)
walk(ld)
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------------------------------------------------------------- CSS / JS
CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-orh')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside|rtt-free|rtt-book)[^{}]*\{[^{}]*\}', '', RCSS)
P = '.rtt-post.rtt-post.amx-page '
EXTRA = ('<style id="amx-orh-css">' + P + 'figure.amx-ph{margin:22px 0!important;padding:0!important}'
 + P + 'figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 + P + 'figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 + P + 'figure.amx-ph figcaption span{display:block;font-size:12px}'
 + P + '.amx-share img{object-fit:cover}' + P + 'button.amx-link{border:0!important;background:none!important;padding:0!important;cursor:pointer}'
 + P + '.orh-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0!important}'
 + P + '.orh-board dd{margin:0!important}' + P + '.orh-board dt b{white-space:nowrap}'
 + P + '.amx-chip.orh-open{background:#1f3326!important;color:#f8f4ee!important;border-color:#1f3326!important}'
 + P + '.amx-chip.orh-gone{text-decoration:line-through!important;opacity:.6;cursor:default}'
 + P + '.orh-era dt b,' + P + '.orh-eng dt b{white-space:nowrap}'
 + P + '.orh-line svg{max-width:560px;display:block;margin:0 auto}'
 + P + '#christmas .amx-trip__n span,' + P + '#rides .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 + P + '.amx-trip__act a+a,' + P + '.amx-trip__act a+button{margin-left:12px}'
 + P + '#people .amx-trip__act{display:flex;flex-wrap:wrap;gap:10px 14px;margin-top:12px}' + P + '#people .amx-trip__act a+a{margin-left:0}'
 + P + '.amx-tbl{position:relative}' + P + '.amx-tbl table{table-layout:fixed;width:100%;min-width:0}' + P + '.amx-tbl th,' + P + '.amx-tbl td{overflow-wrap:anywhere}'
 + P + '.amx-tbl td:nth-child(5){font:600 14px/1.35 "Nunito",sans-serif!important;font-stretch:100%!important;white-space:normal!important;color:#231c19!important}'
 + P + '.amx-tbl thead th:first-child{width:26%}'
 + '@media (max-width:600px){' + P + '.amx-tbl th,' + P + '.amx-tbl td{padding:8px 4px!important;font-size:13px!important}' + P + '.amx-tbl td{font-size:17px!important}}</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Oregon Rail Heritage Center: Holiday Express, engines and visits'),
             ('"arkansas-missouri"', '"oregon-rail-heritage"'), ('"amx-1"', '"amx-orh-1"'), ('"ar-springdale"', '"or-portland"'),
             ('"Arkansas & Missouri Railroad"', '"Oregon Rail Heritage Center"'), ('"Springdale"', '"Portland"'), ('"Arkansas"', '"Oregon"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + museum + trips + year + kids + before + people + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-oregon"><span aria-hidden="true">&larr;</span> All train museums in Oregon</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'Barnes', 'coloring'] if w in txt], [w for w in ['rtt-s1', 'look-inside', 'rtt-mp-rally', 'rtt-free', 'barnesandnoble', 'amazon.com', '/coloring-pages', 'rtt-mp-cb'] if w in re.sub(r'<script type="application/ld\+json">[\s\S]*?</script>', '', NEW)])
fhs = re.findall(r'href="(https://fareharbor[^"]+)"', NEW)
print('fh links', len(fhs), 'untagged', [u for u in fhs if 'asn=fhdn' not in u])
print('fh anchors w/o sponsored', len(re.findall(r'<a [^>]*href="https://fareharbor(?![^>]*noopener sponsored)[^>]*>', NEW)))
