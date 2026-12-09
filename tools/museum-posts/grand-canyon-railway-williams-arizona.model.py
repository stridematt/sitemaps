PUBLISH_AT = "2026-12-09T11:18:00-08:00"   # the lead sets the real moment, rebuilds and commits right before publishing
# Grand Canyon Railway guide to the Colebrookdale standard (batch 8, museum agent H, Dec 9 2026). Every edit is a find and
# replace on the stored post body (grand-canyon-railway-williams-arizona.prev.html, the public ?format=json item.body
# stored part) that must match exactly as many times as given; the post's JSON-LD is edited as data and written back with
# json.dumps(ensure_ascii=False), which reproduces the stored block byte for byte when nothing changes.
# Run: python3 tools/museum-posts/grand-canyon-railway-williams-arizona.model.py [publish moment]
#   (writes the .html beside it)
#
# Research, December 9 2026. FareHarbor: company thetrain (on Rally's FHDN list, tools/trains/fhdn.json), every item.
# Christmas: Polar Express 2026, item 728844, two trains a night at 5:30 and 7:30 pm on every date from December 9 to 24,
# December 26 to 30 and January 2 and 3 (no trains December 25 and 31 or January 1; matches trains.json); fares read from
# the book pages for December 20 and January 2: adults 16+ $84.99, children 2 to 15 $69.99 on both. Day train: six classes,
# each a separate item north (8:30 am: Pullman 728683, Coach 728697, First Class 728721, Observation Dome 728788, Luxury
# Dome 728793, Luxury Parlor 728796) and south (2:30 pm: 728799, 728801, 728804, 728805, 728806, 728808), on sale every
# day to December 31 except the 25th; book pages for December 20: Coach $89.98 / $57.98, Pullman $69.98 / $37.98 (the
# railway's classes page says Pullman runs March to October; FareHarbor sells it in December too). For 2027 only the
# Pullman north listing showed dates (January and March) on December 9. Freedom Bus Tour 729089 is a hotel bus tour,
# not a train, and stays off the page.
# History: thetrain.com History, Train Depots, Train Equipment and Steam Schedule pages; National Park Service, Grand
# Canyon National Park, "Rails and Roads" (Grandview the most popular destination until 1901, lost favor when the Santa Fe
# would not extend its line there; the Forest Service asked the railway to partner with Fred Harvey; the railroad moved
# stock, lumber and, in the fifties, uranium from the Orphan Mine) and "Train Depot" (National Historic Landmark, 1909 to
# 1910, one of 14 log depots built, one of three left). Wikipedia is no longer a source (Matt, Dec 9): its credit comes
# out, and the one fact only it supported (the reporting mark GCRX) is cut. Corrections from the railway's own pages:
# the 2026 steam schedule had twelve running days, not five; No. 29 entered service in 1990 and No. 4960 was rebuilt in
# 1996; 2026 is the Polar Express's 26th winter since 2001, so "25th season" comes out (the railway says "for the last
# 25 years").
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'grand-canyon-railway-williams-arizona'
src = open(os.path.join(here, slug + '.prev.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else PUBLISH_AT

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:140])
    s = s.replace(old, new)

def faq(n, old, new, count=1):
    global s
    i = s.index(f'<details id="faq-{n}">'); j = s.index('</details>', i)
    blk = s[i:j]
    assert blk.count(old) == count, (n, blk.count(old), old[:80])
    s = s[:i] + blk.replace(old, new) + s[j:]

RIDE = '/christmas-train-rides/arizona/polar-express-train-ride-williams'
FHQ = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHQJ = FHQ.replace('&amp;', '&')
CO = 'thetrain'
def fhu(pk): return f'https://fareharbor.com/embeds/book/{CO}/items/{pk}/{FHQ}'
def fhj(pk): return f'https://fareharbor.com/embeds/book/{CO}/items/{pk}/{FHQJ}'
def btn(pk, key, label, go=False):
    return (f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{fhu(pk)}" target="_blank" rel="noopener sponsored" '
            f'data-ke-skip data-no-rbo data-amx-book="{key}">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>')
def inl(pk, key, label):
    return (f'<a href="{fhu(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">'
            f'{label}<span class="rtt-sr"> (opens in a new tab)</span></a>')
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railway&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
NPS_RR = 'https://www.nps.gov/grca/learn/historyculture/rails-and-roads.htm'
NPS_DEP = 'https://www.nps.gov/places/000/train-depot.htm'
HERO = 'https://www.thetrain.com/content/uploads/2026/03/2024-gcr-polar-express_56.jpg'
HERO_CAP = 'Families in pajamas and coats beside the lit Polar Express cars on the Williams depot platform. Photo: Grand Canyon Railway'
NORTH = [(728683, 'pullman', 'Pullman'), (728697, 'coach', 'Coach'), (728721, 'first', 'First Class'),
         (728788, 'dome', 'Observation Dome'), (728793, 'luxdome', 'Luxury Dome'), (728796, 'parlor', 'Luxury Parlor')]
SOUTH = [(728799, 'pullman'), (728801, 'coach'), (728804, 'first'), (728805, 'dome'), (728806, 'luxdome'), (728808, 'parlor')]

# 1. Header line --------------------------------------------------------------------------------------------------------
rep('Williams, Arizona &middot; Updated December 8, 2026 &middot;', 'Williams, Arizona &middot; Updated December 9, 2026 &middot;')

# 2. Christmas section: the season count, a board with no counts that go stale, the projected price, See live pricing to
#    the FareHarbor item, a train-named link to the ride page, the two-sentence disclosure ----------------------------------
rep('data-teaser="This is the railway&#39;s 25th season of The Polar Express, and families can bring their own copy of the book along."',
    'data-teaser="The railway has run The Polar Express every winter since 2001, and families can bring their own copy of the book along."')
rep('<p>The railway has run The Polar Express every winter since 2001, which makes this its 25th season. The train pulls out',
    f'<p>The railway has run <a href="{RIDE}">The Polar Express</a> every winter since 2001. The train pulls out')
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>2</b><span>trains a night</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-polar-express"><div class="amx-trip__n"><b>2</b><span>trains a night</span></div>')
rep('<div class="amx-tbl gcx-board" role="region" aria-label="Polar Express nights left this season" tabindex="0"><table><thead><tr><th scope="col">Nights</th><th scope="col">Early</th><th scope="col">Late</th><th scope="col">Trains</th><th scope="col">Notes</th></tr></thead><tbody><tr><th scope="row">Wed Dec 9 to Thu Dec 24</th><td>5:30</td><td>7:30</td><td>32</td><td>Every night, Christmas Eve included. Weekends before Christmas go first.</td></tr><tr><th scope="row">Sat Dec 26 to Wed Dec 30</th><td>5:30</td><td>7:30</td><td>10</td><td>The quieter week. Good if the cousins are in town after Christmas.</td></tr><tr><th scope="row">Sat Jan 2 and Sun Jan 3</th><td>5:30</td><td>7:30</td><td>4</td><td>The last two nights of the season.</td></tr></tbody></table></div>',
    '<div class="amx-tbl gcx-board" role="region" aria-label="Polar Express nights, 2026 season" tabindex="0"><table><thead><tr><th scope="col">Nights</th><th scope="col">Early</th><th scope="col">Late</th><th scope="col">Notes</th></tr></thead><tbody><tr><th scope="row">Every night to Thu Dec 24</th><td>5:30</td><td>7:30</td><td>Christmas Eve included. Weekends before Christmas go first.</td></tr><tr><th scope="row">Sat Dec 26 to Wed Dec 30</th><td>5:30</td><td>7:30</td><td>The quieter week. Good if the cousins are in town after Christmas.</td></tr><tr><th scope="row">Sat Jan 2 and Sun Jan 3</th><td>5:30</td><td>7:30</td><td>The last two nights of the season.</td></tr></tbody></table></div>')
rep('<p class="amx-trip__fare">Adults 16 and up $84.99, children 2 to 15 $69.99, tax added at checkout. Babies under 2 ride free on a lap. One class only: restored 1923 Harriman coaches with bench seats for two.</p>',
    '<p class="amx-trip__fare"><b>$69.99 to $84.99</b> projected price: adults 16 and up $84.99 and children 2 to 15 $69.99 on FareHarbor for both nights we checked, December 20 and January 2, tax added at checkout. Babies under 2 ride free on a lap. One class only: restored 1923 Harriman coaches with bench seats for two. Select the button below to see live pricing.</p>')
rep(f'<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/thetrain/items/728844/{FHQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="polar-2026">Pick a night and book<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-link" href="/christmas-train-rides/arizona/polar-express-train-ride-williams">Our Polar Express ride page</a></div>',
    '<div class="amx-trip__act">' + btn(728844, 'polar-2026', 'See live pricing', True) + f'<a class="amx-link" href="{RIDE}">The Polar Express in Williams: our full guide</a></div>')
rep('Every guest gets a bell, a mug and a gift bag. The railway says prices start at $5,500 for the car before food, drinks, taxes, park fees and gratuities, and it books only through its V.I.P. Rail Concierge at <a href="tel:+19286355700">928-635-5700</a>.</p>',
    'Every guest gets a bell, a mug and a gift bag.</p><p class="amx-trip__fare"><b>From $5,500</b> projected price for the car, as the railway lists it, before food, drinks, taxes, park fees and gratuities. It is not sold on FareHarbor: it books only through the railway&rsquo;s V.I.P. Rail Concierge at <a href="tel:+19286355700">928-635-5700</a>.</p>')
rep('<p class="amx-note">Dates and fares from the railway&rsquo;s FareHarbor calendar and booking page, checked December 8, 2026; every night listed still had seats online, and the railway says sold-out trains sometimes have seats by phone at 1-888-848-3511. Tickets booked on or after August 10, 2026 refund in full up to 14 days before the train and 50% after that; date or name changes close 7 days out. Rally may earn a commission on FareHarbor bookings, at no cost to you. The 2027 season is already on sale on the railway&rsquo;s site; booking for each season opens on November 1 of the year before.</p></section>',
    f'{DISC}<p class="amx-note">Dates and fares from the railway&rsquo;s FareHarbor calendar and booking pages, read December 9, 2026; every night listed still had seats online, and the railway says some departures that are full online still have seats by phone at 1-888-848-3511. Tickets booked on or after August 10, 2026 refund in full up to 14 days before the train and 50% after that; date or name changes close 7 days out. The 2027 season is already on sale on the railway&rsquo;s site; booking for each season opens on November 1 of the year before. Every date is also in our <a href="{RIDE}">guide to The Polar Express in Williams</a>.</p></section>')

# 3. History: the Park Service on what the railroad did to the rim; no Wikipedia-only facts; the steam years corrected ------
rep('Presidents Theodore Roosevelt, Taft, Franklin Roosevelt and Eisenhower rode it, along with John Muir, Clark Gable and Doris Day.</p>',
    'Presidents Theodore Roosevelt, Taft, Franklin Roosevelt and Eisenhower rode it, along with John Muir, Clark Gable and Doris Day.</p>'
    '<h3 class="amx-h3">The village that grew up around the tracks</h3>'
    '<p>The National Park Service tells what the railroad did to the rim itself. John Hance and William and Philip Hull built a wagon road from Flagstaff to Grandview Point in 1884 and 1885, a hotel and stagecoaches followed, and until 1901 Grandview was the most popular place in the park. When the Santa Fe would not run its line to Grandview, the visitors went where the tracks went, to Grand Canyon Village and its El Tovar and Bright Angel hotels. At the Forest Service&rsquo;s request the railway brought in the Fred Harvey Company for lodging and food, and besides passengers its trains carried ranchers&rsquo; stock, loggers&rsquo; lumber and, in the 1950s, uranium from the Orphan Mine.</p>')
rep('passenger service to the canyon came back. Today the railway runs on the original route under the reporting mark GCRX and belongs to the Xanterra Travel Collection,',
    'passenger service to the canyon came back. Today the railway runs on the original route and belongs to the Xanterra Travel Collection,')
rep('<dd>Steam engines No. 29 and No. 4960 are restored, the Grand Canyon Depot reopens in 1990, and the Grand Canyon Railway Hotel opens in 1995. The railway joins the National Register of Historic Places in 1999.</dd>',
    '<dd>Steam engine No. 29 enters service and the Grand Canyon Depot reopens in 1990, the Grand Canyon Railway Hotel opens in 1995, and No. 4960 is rebuilt in 1996. The railway joins the National Register of Historic Places in 1999.</dd>')
rep('<dd>Steam runs on five celebration days, including the anniversary on September 19.</dd>',
    '<dd>Steam runs on twelve days from March to October, including the anniversary on September 19.</dd>')
rep('<li><b>2026 steam</b><span>April 22 (Earth Day and 150 years of Fred Harvey), May 21, August 15 (No. 4960&rsquo;s birthday), August 27 and September 19 (the 125th anniversary). The 2027 steam dates were not posted when we checked.</span></li>',
    '<li><b>2026 steam</b><span>Twelve days from March 7 to October 14, among them April 22 (Earth Day and 150 years of Fred Harvey), May 21, August 15 (No. 4960&rsquo;s birthday), August 27 and September 19 (the 125th anniversary); three summer dates were cancelled. The 2027 steam dates were not posted when we checked on December 9.</span></li>')

# 4. Day train and classes: a price line, one button per class to its own FareHarbor item, the return trains, #fares --
rep('The railway&rsquo;s FareHarbor calendar shows the 8:30 train every day through December 31 except the 25th.</p>',
    'The railway&rsquo;s FareHarbor calendar showed the 8:30 train every day through December 31 except the 25th when we checked on December 9; for 2027 only the Pullman listing had dates on sale.</p>')
rep('<div class="amx-tbl" role="region" aria-label="Day train fares by class" tabindex="0">',
    '<div class="amx-tbl" id="fares" role="region" aria-label="Day train fares by class" tabindex="0">')
rep('<td>March to October only. 1923 Harriman coaches with bench seats and windows that open; no air conditioning.</td>',
    '<td>March to October, the railway says, though FareHarbor also sells it on the December morning train. 1923 Harriman coaches with bench seats and windows that open; no air conditioning.</td>')
OLD_BTNS = (f'<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/thetrain/items/728697/{FHQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="coach-north">Book Coach north<span class="rtt-sr"> (opens in a new tab)</span></a>'
            f'<a class="amx-btn" href="https://fareharbor.com/embeds/book/thetrain/items/728721/{FHQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="first-north">First Class north<span class="rtt-sr"> (opens in a new tab)</span></a>'
            f'<a class="amx-btn" href="https://fareharbor.com/embeds/book/thetrain/items/728788/{FHQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="dome-north">Observation Dome north<span class="rtt-sr"> (opens in a new tab)</span></a>'
            f'<a class="amx-btn" href="https://fareharbor.com/embeds/book/thetrain/{FHQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="all-classes">Every class, both directions<span class="rtt-sr"> (opens in a new tab)</span></a></div>')
NEW_BTNS = ('<p class="amx-trip__fare"><b>$37.98 to $242.98</b> projected price per person each way, from a child in Pullman to an adult in the luxury cars; FareHarbor showed the same fares as the railway&rsquo;s table for December 20. Select a button below to see live pricing for the morning train to the canyon.</p>'
            '<div class="amx-trip__act">' + ''.join(btn(pk, k + '-north', lab, i == 1) for i, (pk, k, lab) in enumerate(NORTH)) + '</div>'
            '<p class="gcx-back">The afternoon train back to Williams is its own ticket: '
            + ', '.join(inl(pk, k + '-south', lab) for (pk, k), (_, _, lab) in zip(SOUTH, NORTH)) + '.</p>' + DISC)
rep(OLD_BTNS, NEW_BTNS)
rep('<p class="amx-note">Fares from the railway&rsquo;s Choose Your Car page, checked December 8, 2026, before tax.',
    '<p class="amx-note">Fares from the railway&rsquo;s Choose Your Car page, checked December 8, 2026, before tax, and its FareHarbor booking pages, read December 9.')

# 5. FAQ: the fare table, the ride page by name, no Wikipedia-only fact -----------------------------------------------------
faq(4, 'and train riders also pay the park entrance fee: $20 for one adult or $35 for 2 to 9 adults per reservation.</p>',
    'and train riders also pay the park entrance fee: $20 for one adult or $35 for 2 to 9 adults per reservation. The <a href="#fares">fare table</a> has every class.</p>')
faq(9, '<p>Yes, it is Arizona&rsquo;s only licensed Polar Express, running since 2001.',
    f'<p>Yes, it is Arizona&rsquo;s only licensed Polar Express, running since 2001; every date is in our <a href="{RIDE}">guide to The Polar Express in Williams</a>.')
faq(15, ' The railway now runs under the reporting mark GCRX.</p>', '</p>')

# 6. Sources: no Wikipedia; the Park Service; the FareHarbor link to the Christmas item with Rally's tags -----------------
rep('<li><a href="https://fareharbor.com/embeds/book/thetrain/" target="_blank" rel="noopener">The railway&rsquo;s FareHarbor booking calendar<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    f'<li><a href="{fhu(728844)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>The railway&rsquo;s FareHarbor listing for The Polar Express 2026<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{NPS_RR}" target="_blank" rel="noopener">National Park Service, Grand Canyon National Park: Rails and Roads<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{NPS_DEP}" target="_blank" rel="noopener">National Park Service: Train Depot, Grand Canyon Village<span class="rtt-sr"> (opens in a new tab)</span></a></li>')
rep('<p>Schedules, fares, policies and history from the railway&rsquo;s own pages and FareHarbor, checked December 8, 2026. Photos courtesy of Grand Canyon Railway. Earlier history notes from Wikipedia, first checked October 19, 2026.</p>',
    '<p>Schedules, fares, policies and history from the railway&rsquo;s own pages, checked December 8, 2026, and its FareHarbor booking pages, history and steam schedule, read December 9, 2026. The village&rsquo;s railroad history and the log depot from the National Park Service. Photos courtesy of Grand Canyon Railway.</p>')

# 7. Breadcrumb contrast, 24px targets, the return-train line (playbook 9c, 9g) --------------------------------------------
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}.rtt-post.rtt-post.amx-page .gcx-back{margin:12px 0 0;font-size:15px;line-height:1.7}.rtt-post.rtt-post.amx-page .gcx-back a{color:var(--red)!important;font-weight:800;text-underline-offset:3px}</style><nav class="rtt-mp-crumb"')

# 7b. The route sketch's two small labels were 11.5px (qa.mjs tiny text): 12px
rep('style="font-size:11.5px"', 'style="font-size:12px"', 2)

# 8. Structured data, edited as data ---------------------------------------------------------------------------------------
m = re.search(r'(<script type="application/ld\+json">)([\s\S]*?)(</script>)', s)
assert len(re.findall(r'<script type="application/ld\+json"', s)) == 1
raw = m.group(2); d = json.loads(raw)
assert json.dumps(d, ensure_ascii=False) == raw
G = {n.get('@id', '').split('#')[-1] if '#' in n.get('@id', '') else n.get('@type'): n for n in d['@graph']}
img = {"@type": "ImageObject", "url": HERO, "width": 1920, "height": 1080, "caption": HERO_CAP}
wp = next(n for n in d['@graph'] if n.get('@type') == 'WebPage')
wp['datePublished'] = PUB; wp['dateModified'] = PUB; wp['lastReviewed'] = '2026-12-09'; wp['primaryImageOfPage'] = img
bp = G['post']
bp['datePublished'] = PUB; bp['dateModified'] = PUB; bp['image'] = img; bp['thumbnailUrl'] = HERO
bp['citation'] = [c for c in bp.get('citation', []) if 'wikipedia' not in json.dumps(c).lower()] + [
    {"@type": "WebPage", "name": "National Park Service, Grand Canyon National Park: Rails and Roads", "url": NPS_RR},
    {"@type": "WebPage", "name": "National Park Service: Train Depot, Grand Canyon Village", "url": NPS_DEP}]
# offers point at their own FareHarbor items with Rally's tags, so museumLd prices the Christmas Event from this trip
pe = G['polar-express']
for o in pe['offers']:
    o['url'] = fhj(728844)
dt = G['day-train']
cls = {'Pullman Class': 728683, 'Coach Class': 728697, 'First Class': 728721, 'Observation Dome': 728788, 'Luxury Dome': 728793, 'Luxury Parlor': 728796}
for o in dt['offers']:
    k = next(k for k in cls if o['name'].startswith(k))
    o['url'] = fhj(cls[k])
fq = G['faq']
for q in fq['mainEntity']:
    t = q['acceptedAnswer']['text']
    t = t.replace(' The railway now runs under the reporting mark GCRX.', '')
    q['acceptedAnswer']['text'] = t
s = s[:m.start(2)] + json.dumps(d, ensure_ascii=False) + s[m.end(2):]

# checks -------------------------------------------------------------------------------------------------------------------
for mm in re.finditer(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', s):
    json.loads(mm.group(1))
for u in re.findall(r'https://fareharbor\.com/[^"\s<]*', s):
    assert 'asn-ref=rallytakesthetrain-usd' in u and re.search(r'[?&;]ref=rallytakesthetrain-usd', u) and '/items/' in u, u
for a in re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', s):
    assert all(x in a for x in ('asn=fhdn', 'asn-ref=rallytakesthetrain-usd', '_blank', 'sponsored')), a[:160]
assert 'Rally_Takes_The_Train_Page' not in s, 'book art left in the post'
assert 'GCRX' not in s and 'wikipedia' not in s.lower() and '25th season' not in s and 'left this season' not in s
def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of', '&mdash;', '&ndash;']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest(), len(src))
print('new ', hashlib.sha256(s.encode()).hexdigest(), len(s))
