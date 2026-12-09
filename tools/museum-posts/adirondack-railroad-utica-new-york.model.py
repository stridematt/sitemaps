PUBLISH_AT = "2026-12-09T12:00:00-08:00"   # the lead sets the real moment, rebuilds and commits right before publishing
# Adirondack Railroad guide to the Colebrookdale standard (batch 8, museum agent G, Dec 9 2026). Every edit is a find and
# replace on the stored post body (adirondack-railroad-utica-new-york.prev.html, the public ?format=json item.body stored
# part) that must match exactly as many times as given; the post's JSON-LD is edited as data and written back with
# json.dumps(ensure_ascii=False), which reproduces the stored block byte for byte when nothing changes.
# Run: python3 tools/museum-posts/adirondack-railroad-utica-new-york.model.py [publish moment]   (writes the .html beside it)
#
# The post was already in the A&M design (amx-page, Dec 8); this adds what the model page has and it lacked.
# Research, December 9 2026. FareHarbor: company adirondackrr, every item, calendars December 2026 to December 2027.
# Only two items have dates: the Polar Express (371547, Coach, First Class and Lounge Class availabilities for each show,
# December 10 to 21; no 2027 dates) and Return Santa to the North Pole (776061, December 26 and 27 at 11:00 am and
# 1:30 pm). No other trip has a 2026 or 2027 date. On December 9 the 4:30 pm shows of December 10 to 13 were sold out in
# every class, Coach was gone on every 4:30 pm show and on the 7:00 pm shows except December 18, 20 and 21, and Coach was
# still open at 1:30 pm on December 12, 13 and 19. Fares from the book pages (December 12, 1:30 pm; December 26, 11 am):
# Coach $47 / $39, First Class $68 / $58, Lounge Class $72 / $62 (children 2 to 12); Return Santa adults $28, children
# $20, seniors 62 and up $26, military and first responders $23; no booking fee shown. Polar Express page re-read: shows
# 1:30 (select December weekends), 4:30 and 7:00 in the Union Station lobby, trains leave at 2:00, 5:00 and 7:30.
# History: adirondackrr.com Our History; New York State's Remsen-Lake Placid Travel Corridor Unit Management Plan, History
# of the Corridor (DEC and DOT): Webb "was refused a right-of-way by the State" and "bought land himself for the route";
# construction began in 1890 and service in 1892; the state bought the corridor from Penn Central in 1974 (the railroad's
# history says 1975). The Great Camps families (Vanderbilt, Carnegie, J.P. Morgan, Collis P. Huntington) are on the
# railroad's Group Charters page.
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'adirondack-railroad-utica-new-york'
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

POLAR = '/christmas-train-rides/new-york/polar-express-train-ride-utica'
RETURN = '/christmas-train-rides/new-york/return-santa-to-the-north-pole-utica'
FHQ = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHQJ = FHQ.replace('&amp;', '&')
CO = 'adirondackrr'
def fhu(pk): return f'https://fareharbor.com/embeds/book/{CO}/items/{pk}/{FHQ}'
def btn(pk, key, label, go=False):
    return (f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{fhu(pk)}" target="_blank" rel="noopener sponsored" '
            f'data-ke-skip data-no-rbo data-amx-book="{key}">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>')
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
UMP = 'https://extapps.dec.ny.gov/docs/lands_forests_pdf/remplacidump.pdf'
CHARTERS = 'https://adirondackrr.com/groups-charters/'
HERO = 'https://cdn.filestackcontent.com/kDUJwdP8RKOo8alTU7Xp'
HERO_CAP = 'Santa visits each family aboard an Adirondack Railroad Christmas train. Photo: Adirondack Railroad'
PE = f'<a href="{POLAR}">The Polar Express</a>'
RS = f'<a href="{RETURN}">Return Santa to the North Pole</a>'

# 1. Header line, glance panel ------------------------------------------------------------------------------------------
rep('Utica, Thendara and Tupper Lake, New York &middot; Updated December 8, 2026 &middot;', 'Utica, Thendara and Tupper Lake, New York &middot; Updated December 9, 2026 &middot;')
rep("In December, The Polar Express leaves Utica's Union Station December 10 to 13 and 17 to 21, with shows at 4:30 and 7:00 p.m. (and 1:30 p.m. on select weekends); Return Santa to the North Pole runs December 26 and 27 at 11:00 a.m. and 1:30 p.m.",
    f"In December, {PE} leaves Utica's Union Station December 10 to 13 and 17 to 21, with shows at 4:30 and 7:00 p.m. (and 1:30 p.m. on select weekends); {RS} runs December 26 and 27 at 11:00 a.m. and 1:30 p.m.")

# 2. Christmas section: date numerals, projected prices, See live pricing, train-named ride page links, the disclosure ---
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>2</b><span>hours</span></div><div class="amx-trip__b"><h3>The Polar Express</h3>',
    '<li class="amx-trip amx-trip--xmas" id="ride-polar-express"><div class="amx-trip__n"><b>10</b><span>Dec</span></div><div class="amx-trip__b"><h3>The Polar Express</h3>')
rep('<p class="amx-trip__fare">Coach $47 adults, $39 kids 2 to 12. First Class $68 and $58 with a table for four, a ceramic mug per ticket and a bag per booking. Lounge Class $72 and $62 in the Overland Trail lounge car, mugs included. Under 2 ride free on a lap.</p>',
    '<p class="amx-trip__fare"><b>$39 to $72</b> projected price: Coach $47 adults, $39 kids 2 to 12. First Class $68 and $58 with a table for four, a ceramic mug per ticket and a bag per booking. Lounge Class $72 and $62 in the Overland Trail lounge car, mugs included. Under 2 ride free on a lap. Select the button below to see live pricing.</p>')
rep('On December 8 coach was gone on most 4:30 trains, while First Class and Lounge seats were still open on several nights.</p>',
    'On December 9 the 4:30 shows of December 10 to 13 were sold out in every class and Coach was gone on every 4:30 show, but First Class or Lounge seats were still open on most nights, and Coach still had seats at the 1:30 shows on December 12, 13 and 19.</p>')
rep('<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/adirondackrr/items/371547/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="polar">See Polar Express dates and seats<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-link" href="/christmas-train-rides/new-york/polar-express-train-ride-utica">Our Polar Express guide</a></div>',
    '<div class="amx-trip__act">' + btn(371547, 'polar', 'See live pricing', True) + f'<a class="amx-link" href="{POLAR}">The Polar Express in Utica: our full guide</a></div>')
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>1</b><span>hour</span></div><div class="amx-trip__b"><h3>Return Santa to the North Pole</h3>',
    '<li class="amx-trip amx-trip--xmas" id="ride-return-santa"><div class="amx-trip__n"><b>26</b><span>Dec</span></div><div class="amx-trip__b"><h3>Return Santa to the North Pole</h3>')
rep('<p class="amx-trip__k">Utica, December 26 and 27, 2026, at 11 a.m. and 1:30 p.m.</p>',
    '<p class="amx-trip__k">Utica, December 26 and 27, 2026, at 11 a.m. and 1:30 p.m.; about an hour</p>')
rep('<p class="amx-trip__fare">$28 adults 13 to 61, $26 seniors 62 and up, $23 military and first responders, $20 kids 3 to 12.</p>',
    '<p class="amx-trip__fare"><b>$20 to $28</b> projected price: $28 adults 13 to 61, $26 seniors 62 and up, $23 military and first responders, $20 kids 3 to 12. Select the button below to see live pricing.</p>')
rep('<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/adirondackrr/items/776061/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="return-santa">Book Return Santa<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-link" href="/christmas-train-rides/new-york/return-santa-to-the-north-pole-utica">Our Return Santa guide</a></div></div></li></ol>',
    '<div class="amx-trip__act">' + btn(776061, 'return-santa', 'See live pricing', True) + f'<a class="amx-link" href="{RETURN}">Return Santa to the North Pole in Utica: our full guide</a></div></div></li></ol>\n' + DISC)
rep('Christmas fares and dates from the railroad&rsquo;s FareHarbor pages, checked December 8, 2026. Rally may earn a commission on FareHarbor bookings, at no cost to you. <button',
    'Christmas fares and dates from the railroad&rsquo;s FareHarbor pages, checked December 9, 2026. <button')

# 3. History: the right-of-way the state refused (the state's corridor plan); the state's purchase year --------------------
rep('wanted a quicker way to Nehasane, his hunting preserve deep in the woods, so he paid for a railroad himself. Work started the next year and took 18 months.</dd>',
    'wanted a quicker way to Nehasane, his hunting preserve deep in the woods, so he paid for a railroad himself. When the state refused him a right-of-way, New York State&rsquo;s plan for the corridor records, he bought the land for the route as well. Work started the next year and took 18 months.</dd>')
rep('Freight lasted until 1972, and New York State bought the line in 1975.</dd>',
    'Freight lasted until 1972. New York State bought the line from Penn Central in 1974, as the state&rsquo;s corridor plan records it; the railroad&rsquo;s history gives 1975.</dd>')
rep('data-teaser="The line began as one doctor’s private shortcut to his hunting preserve, deep in the Adirondack woods."',
    'data-teaser="The line began as one doctor’s private shortcut to his hunting preserve, built on land he bought himself when the state refused him a right-of-way."')

# 4. The other trips: a projected price line and See live pricing on every card (alert first: nothing is on sale) -------
TRIPS = [  # (alert key, FareHarbor item, old fare line, projected range, note)
    ('otter', 131299, '$22 adults, $15 kids 2 to 12. Wheelchair accessible.', '$15 to $22', ''),
    ('bigmoose', 375653, '$22 adults, $15 kids 2 to 12. Wheelchair accessible.', '$15 to $22', ''),
    ('tupper-explorer', 461073, '$22 adults, $15 kids 2 to 12. Wheelchair accessible.', '$15 to $22', ''),
    ('pumpkin', 131295, '$20 adults, $15 kids. Not wheelchair accessible.', '$15 to $20', ''),
    ('halloween', 131281, '$22 adults, $15 kids. Not wheelchair accessible.', '$15 to $22', ''),
    ('fall-gateway', 371142, '$55 adults, $40 kids in coach. First Class, Diamond Class and the Overland Trail lounge cost more.', '$40 to $55', ' in coach'),
    ('gateway', 369056, '$55 adults, $40 kids in coach; First Class about $80 and $65; Diamond Class $150 for adults.', '$40 to $150', ''),
    ('mountaineer', 461778, '$55 adults, $40 kids in coach.', '$40 to $55', ''),
    ('high-peaks', 411003, '$80 adults, $65 kids from Utica; $55 and $40 from Thendara.', '$40 to $80', ''),
]
for key, pk, old, rng, note in TRIPS:
    old_blk = f'<p class="amx-trip__fare">{old}</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="{key}">Email me when 2027 dates open</button></div>'
    new_blk = (f'<p class="amx-trip__fare"><b>{rng}</b> projected price{note}, the railroad&rsquo;s 2026 fares: {old} No 2027 date was on sale on December 9, 2026. '
               f'Select a button below for one email when dates open, or to see live pricing.</p>'
               f'<div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="{key}">Email me when 2027 dates open</button>'
               + btn(pk, key, 'See live pricing') + '</div>')
    rep(old_blk, new_blk)
rep('Seniors 62 and up and military pay a few dollars less on most trips. That day only the two Christmas trains had dates on sale; nothing for 2027 was posted, so each button sends you one email from us when dates open.</p></section>',
    'Seniors 62 and up and military pay a few dollars less on most trips. On December 9, 2026 the railroad&rsquo;s FareHarbor calendar had dates only for the two Christmas trains and nothing for 2027, so each alert button sends you one email from us when dates open.</p>' + DISC + '</section>')

# 5. Polar Express fare table: #fares, a region for keyboard users, the ride page by name --------------------------------
rep('<h3 class="amx-h3">What each Polar Express seat costs</h3><div class="amx-tbl"><table><caption class="rtt-sr">The Polar Express from Utica, fares by class, December 2026</caption>',
    '<h3 class="amx-h3">What each Polar Express seat costs</h3><div class="amx-tbl" id="fares" role="region" aria-label="The Polar Express fares by class" tabindex="0"><table><caption class="rtt-sr">The Polar Express from Utica, fares by class, December 2026, checked on FareHarbor December 9, 2026</caption>')
rep('<p>Children under 2 ride free on a lap. There are no group discounts on the Polar Express.</p>',
    f'<p>Children under 2 ride free on a lap. There are no group discounts on the Polar Express. Every date and show is in our <a href="{POLAR}">Polar Express in Utica guide</a>, and {RS} after Christmas costs $20 to $28.</p>')
rep('Its own bar and a barber shop built into the car. On the Fall Gateway, and as Lounge Class on the Polar Express.</dd>',
    f'Its own bar and a barber shop built into the car. On the Fall Gateway, and as Lounge Class on <a href="{POLAR}">the Polar Express</a>.</dd>')
rep('<li><b>Christmas</b><span>The Adirondack Christmas Train, the Santa Train, Tupper Lake&rsquo;s Christmas train, the Polar Express and Return Santa</span></li>',
    f'<li><b>Christmas</b><span>The Adirondack Christmas Train, the Santa Train, Tupper Lake&rsquo;s Christmas train, <a href="{POLAR}">the Polar Express</a> and <a href="{RETURN}">Return Santa</a></span></li>')

# 6. FAQ --------------------------------------------------------------------------------------------------------------
faq(2, 'First Class and the Diamond Class dome cost more.</p>',
    'First Class and the Diamond Class dome cost more. At Christmas, the Polar Express is $39 to $72 and Return Santa $20 to $28; the <a href="#fares">fare table</a> has every Polar Express class.</p>')
faq(3, 'When we checked on December 8, 2026, the railroad had not posted 2027 dates.</p>',
    'When we checked on December 9, 2026, the railroad had not posted 2027 dates.</p>')
faq(11, 'In 2026 it runs December 10 to 13 and 17 to 21 from Union Station,',
    f'In 2026 <a href="{POLAR}">the Polar Express Train Ride</a> runs December 10 to 13 and 17 to 21 from Union Station,')

# 7. Sources ------------------------------------------------------------------------------------------------------------
rep('<li><a href="https://adirondackrr.com/utica/polar-express/" target="_blank" rel="noopener">Adirondack Railroad: The Polar Express<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    '<li><a href="https://adirondackrr.com/utica/polar-express/" target="_blank" rel="noopener">Adirondack Railroad: The Polar Express<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{CHARTERS}" target="_blank" rel="noopener">Adirondack Railroad: Group Charters, with the Great Camps<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{UMP}" target="_blank" rel="noopener">New York State DEC and DOT: Remsen-Lake Placid Travel Corridor Unit Management Plan, History of the Corridor<span class="rtt-sr"> (opens in a new tab)</span></a></li>')
rep('<p>Trips, fares, times and policies checked December 8, 2026. Schedules can change; the railroad says it keeps to them as closely as it can.</p>',
    '<p>Trips, fares, times and policies checked December 8, 2026; the FareHarbor calendar, Christmas fares and the railroad&rsquo;s history and Polar Express pages re-read December 9, 2026. Schedules can change; the railroad says it keeps to them as closely as it can.</p>')
rep('<p class="rtt-mp-checked">Hours and prices as the museum posts them, checked December 8, 2026. Confirm before you go.</p>',
    '<p class="rtt-mp-checked">Hours and prices as the museum posts them, checked December 9, 2026. Confirm before you go.</p>')

# 8. Share card: a railroad photo, not Rally's book art (playbook 9g) -----------------------------------------------------
rep('<img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/v1791839257/Rally_Takes_The_Train_Page_13.png" alt="" width="800" height="600" loading="lazy" decoding="async">',
    f'<img src="https://cdn.filestackcontent.com/resize=width:800/kDUJwdP8RKOo8alTU7Xp" alt="" width="800" height="421" loading="lazy" decoding="async">')

# 9. Breadcrumb contrast and 24px buttons (playbook 9c, 9g) ----------------------------------------------------------------
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}</style><nav class="rtt-mp-crumb"')

# 10. Structured data, edited as data -----------------------------------------------------------------------------------
m = re.search(r'(<script type="application/ld\+json">)([\s\S]*?)(</script>)', s)
assert len(re.findall(r'<script type="application/ld\+json"', s)) == 1
raw = m.group(2); d = json.loads(raw)
assert json.dumps(d, ensure_ascii=False) == raw
G = {n.get('@id', '').split('#')[-1] if '#' in n.get('@id', '') else n.get('@type'): n for n in d['@graph']}
img = {"@type": "ImageObject", "url": HERO, "width": 2048, "height": 1077, "caption": HERO_CAP}
wp = G['WebPage']
wp['datePublished'] = PUB; wp['dateModified'] = PUB; wp['lastReviewed'] = '2026-12-09'; wp['primaryImageOfPage'] = img
bp = G['post']
bp['datePublished'] = PUB; bp['dateModified'] = PUB; bp['image'] = img; bp['thumbnailUrl'] = HERO
bp['citation'] = [{"@type": "WebPage", "name": "Adirondack Railroad: Our History", "url": "https://adirondackrr.com/history/"},
                  {"@type": "WebPage", "name": "Adirondack Railroad: Group Charters", "url": CHARTERS},
                  {"@type": "DigitalDocument", "name": "Remsen-Lake Placid Travel Corridor Unit Management Plan (NYS DEC and DOT)", "url": UMP}]
for key, n in G.items():
    o = n.get('offers')
    for oo in (o if isinstance(o, list) else [o] if isinstance(o, dict) else []):
        u = oo.get('url', '')
        if u.startswith('https://fareharbor.com/'):
            oo['url'] = u.split('?')[0] + '?' + FHQJ.lstrip('?')
pol = G['trip-polar']
assert pol['itinerary']['itemListElement'][1]['item']['name'] == 'Holland Patent, New York'
pol['itinerary']['itemListElement'] = pol['itinerary']['itemListElement'][:1]  # no source names a turning point
pol['description'] = pol['description'] + ' December 10 to 13 and 17 to 21, 2026; shows at 4:30 and 7:00 pm, and 1:30 pm on select weekends.'
fq = G['faq']
for q in fq['mainEntity']:
    t = q['acceptedAnswer']['text']
    t = t.replace('When we checked on December 8, 2026, the railroad had not posted 2027 dates.', 'When we checked on December 9, 2026, the railroad had not posted 2027 dates.')
    t = t.replace('First Class and the Diamond Class dome cost more.', 'First Class and the Diamond Class dome cost more. At Christmas, the Polar Express is $39 to $72 and Return Santa $20 to $28.')
    q['acceptedAnswer']['text'] = t
s = s[:m.start(2)] + json.dumps(d, ensure_ascii=False) + s[m.end(2):]

# checks ---------------------------------------------------------------------------------------------------------------
for mm in re.finditer(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', s):
    json.loads(mm.group(1))
for u in re.findall(r'https://fareharbor\.com/[^"\s<]*', s):
    assert 'asn-ref=rallytakesthetrain-usd' in u and re.search(r'[?&;]ref=rallytakesthetrain-usd', u), u
for a in re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', s):
    assert all(x in a for x in ('asn=fhdn', 'asn-ref=rallytakesthetrain-usd', '_blank', 'sponsored')), a[:160]
assert 'Rally_Takes_The_Train_Page' not in s, 'book art left in the post'
assert 'wikipedia' not in s.lower()
assert s.count('projected price') == 11 and s.count('>See live pricing<') == 11
def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of', '&mdash;', '&ndash;']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest(), len(src))
print('new ', hashlib.sha256(s.encode()).hexdigest(), len(s))
