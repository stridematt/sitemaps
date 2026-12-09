PUBLISH_AT = "2026-12-09T12:00:00-08:00"   # the lead sets the real moment, rebuilds and commits right before publishing
# Roaring Camp Railroads guide to the Colebrookdale standard (batch 7, museum agent D, Dec 9 2026). Every edit is a find
# and replace on the stored post body (roaring-camp-railroads-felton-california.prev.html, the public ?format=json
# item.body stored part) that must match exactly as many times as given; the post's JSON-LD is edited as data and written
# back with json.dumps(ensure_ascii=False), which reproduces the stored block byte for byte when nothing changes.
# Run: python3 tools/museum-posts/roaring-camp-railroads-felton-california.model.py [publish moment]
#   (writes the .html beside it)
#
# Research, December 9 2026. FareHarbor: company roaringcamp, every item. Christmas items: Holiday Lights Standard Class
# canopy cars 188951 and First Class coach cars 188950 (Dec 12 to 23), New Year's Holiday Lights canopy 348274 and coach
# 348275 (Dec 26 to 31, 6:30 pm); the Holiday Tree Walk is sold as the Redwood Forest Train 85798 ("Holiday Tree Walk
# included with Train Ticket"). The Chanukah Train 107555 has no 2026 date (the railroad says it returns in 2027).
# Calendar changes since the post's Dec 8 board: an 8:00 pm Holiday Lights train on Wednesday Dec 23 in both classes
# (canopy now 15 departures with seats, coach 16, the same 7 slots empty in both classes). Every Tree Walk link on the
# board still points at a listed departure. Fares from the book pages: canopy $58.25 / $38.11 (Dec 20 6:30 pm), coach
# $74.15 / $48.71 (Dec 19 6:30 pm), New Year's coach $74.15 / $48.71 (Dec 26; the post had only the canopy fare), forest
# train $44.47 / $28.57 on a weekday (Dec 15) and $49.77 / $33.87 on a Tree Walk day (Dec 20), fees included. The Dec 19
# foraging hike (686659) is full with a waitlist; Jan 23, Feb 13 and Mar 13 are listed; children's tickets are 6 to 12.
# History: roaringcamp.com Historical Facts (Graham, 1842 mill, the Big Trees spared, 1875 Santa Cruz & Felton, Clark
# 1963, 8% grades "the steepest in western America", the engines); California State Parks, Henry Cowell Redwoods
# Cultural History (Joseph Warren Welch Sr. bought 350 acres in 1867 and advertised the uncut grove; in 1899 Andrew P.
# Hill came by narrow gauge railway to Big Trees Station outside Felton to photograph the redwoods for an English
# magazine and Welch chased him off; Hill went to Big Basin, formed the Sempervirens Club with friends, and their
# campaign established California's first State Park; the county bought the grove in 1930; the state park was dedicated
# August 18, 1954); ASME landmark #134, Geared Locomotives of Heisler, Shay, Climax (Roaring Camp & Big Trees, ceremony
# August 1988: the Tuolumne Heisler, the Dixiana Shay and a 1928 Climax).
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'roaring-camp-railroads-felton-california'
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

LIGHTS = '/christmas-train-rides/california/santa-cruz-holiday-lights-train'
NEWYEAR = '/christmas-train-rides/california/new-years-holiday-lights-train-santa-cruz'
FHQ = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHQJ = FHQ.replace('&amp;', '&')
CO = 'roaringcamp'
def fhu(pk): return f'https://fareharbor.com/embeds/book/{CO}/items/{pk}/{FHQ}'
def btn(pk, key, label, go=False):
    return (f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{fhu(pk)}" target="_blank" rel="noopener sponsored" '
            f'data-ke-skip data-no-rbo data-amx-book="{key}">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>')
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
PARKS = 'https://www.parks.ca.gov/?page_id=912'
ASME = 'https://www.asme.org/about-asme/engineering-history/landmarks/134-geared-locomotives'
HERO = 'https://cdn.filestackcontent.com/KvhUkqQSkOsYCfxIUIul'
HERO_CAP = 'The Holiday Lights Train&rsquo;s canopy cars lit up at the Santa Cruz Beach Boardwalk. Photo: Roaring Camp Railroads'
def ex(pk, d): return '{:s}'.format(f'https://fareharbor.com/embeds/book/{CO}/items/{pk}/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd')

# 1. Header line, glance panel -----------------------------------------------------------------------------------------
rep('Felton, California &middot; Updated December 8, 2026 &middot;', 'Felton, California &middot; Updated December 9, 2026 &middot;')
rep('<dt>Train rides</dt><dd>Redwood Forest Steam Train, 75 minutes round trip to Bear Mountain, daily except Christmas Day; Holiday Lights and New Year&rsquo;s trains from the Santa Cruz Beach Boardwalk in December;',
    f'<dt>Train rides</dt><dd>Redwood Forest Steam Train, 75 minutes round trip to Bear Mountain, daily except Christmas Day; <a href="{LIGHTS}">Holiday Lights Train in Santa Cruz</a> December 12 to 23 and the <a href="{NEWYEAR}">New Year&rsquo;s Holiday Lights Train</a> December 26 to 31, both from the Santa Cruz Beach Boardwalk;')

# 2. Christmas section: date numerals (no countdowns), projected prices, one button per FareHarbor item, train-named
#    ride page links, the two-sentence disclosure ----------------------------------------------------------------------
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>12</b><span>evenings left</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-holiday-lights"><div class="amx-trip__n"><b>12</b><span>Dec</span></div>')
rep('<p class="amx-trip__k">Every evening December 12 to 23, 2026; 5:00 and 6:30 pm, with an extra 8:00 pm train on Saturday, December 19; 60 minutes;',
    '<p class="amx-trip__k">Every evening December 12 to 23, 2026; 5:00 and 6:30 pm, with extra 8:00 pm trains on Saturday, December 19 and Wednesday, December 23; 60 minutes;')
rep('<p class="amx-trip__fare">Standard Class open canopy cars: adults $58.25, children 2 to 12 $38.11. First Class fully enclosed coach cars: adults $74.15, children $48.71. Under 2 free. A private coach for up to 40 people is $3,000, booked by phone at (831) 335-4484.</p>',
    '<p class="amx-trip__fare"><b>$38.11 to $74.15</b> projected price: Standard Class open canopy cars $58.25 for adults and $38.11 for children 2 to 12; First Class fully enclosed coach cars $74.15 and $48.71. Under 2 free. A private coach for up to 40 people is $3,000, booked by phone at (831) 335-4484. Select a button below to see live pricing.</p>')
rep('<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/roaringcamp/items/188951/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="std">Book canopy car seats<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-btn" href="https://fareharbor.com/embeds/book/roaringcamp/items/188950/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="first">Book a coach car<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-btn" href="/christmas-train-rides/california/santa-cruz-holiday-lights-train">Our Holiday Lights Train guide</a></div>',
    '<div class="amx-trip__act">' + btn(188951, 'std', 'Canopy cars', True) + btn(188950, 'first', 'Coach cars')
    + f'<a class="amx-link" href="{LIGHTS}">Holiday Lights Train in Santa Cruz: our full guide</a></div>')
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>7</b><span>Tree Walk days</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-tree-walk"><div class="amx-trip__n"><b>12</b><span>Dec</span></div>')
rep('<p class="amx-trip__fare">On Tree Walk dates FareHarbor listed adults 13 and up at $46.95 and children 2 to 12 at $31.95 before its booking fee ($49.77 and $33.87 with it). Under 2 free. Parking at Roaring Camp is $10 a vehicle.</p>',
    '<p class="amx-trip__fare"><b>$33.87 to $49.77</b> projected price: on Tree Walk dates FareHarbor lists adults 13 and up at $49.77 and children 2 to 12 at $33.87 with its booking fee ($46.95 and $31.95 before it). Under 2 free. Parking at Roaring Camp is $10 a vehicle. Select the button below to see live pricing.</p>')
rep('<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/roaringcamp/items/85798/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="treewalk">Book a Tree Walk train<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    '<div class="amx-trip__act">' + btn(85798, 'treewalk', 'See live pricing', True) + '<a class="amx-link" href="#tree-walk-board">Every Tree Walk train</a></div>')
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>6</b><span>New Year&rsquo;s nights</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-new-years"><div class="amx-trip__n"><b>26</b><span>Dec</span></div>')
rep('<p class="amx-trip__k">December 26 to 31, 2026; 6:30 pm; about an hour; Santa Cruz Beach Boardwalk</p>',
    '<p class="amx-trip__k">December 26 to 31, 2026; 6:30 pm; about an hour; Santa Cruz Beach Boardwalk, in front of Neptune&rsquo;s Kingdom as FareHarbor lists it</p>')
rep('<p class="amx-trip__fare">Standard canopy car $58.25 for adults and $38.11 for children 2 to 12, fees included, as FareHarbor listed it for December 26. FareHarbor marks these tickets non-refundable and non-transferable.</p>',
    '<p class="amx-trip__fare"><b>$38.11 to $74.15</b> projected price: Standard canopy cars $58.25 for adults and $38.11 for children 2 to 12; First Class coach cars $74.15 and $48.71, fees included, as FareHarbor listed them for December 26. Under 2 free. FareHarbor marks these tickets non-refundable and non-transferable. Select a button below to see live pricing.</p>')
rep('<div class="amx-trip__act"><a class="amx-btn" href="https://fareharbor.com/embeds/book/roaringcamp/items/348274/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="nystd">New Year&rsquo;s canopy seats<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-btn" href="https://fareharbor.com/embeds/book/roaringcamp/items/348275/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="nyfirst">New Year&rsquo;s coach seats<span class="rtt-sr"> (opens in a new tab)</span></a></div></div></li>\n</ol>',
    '<div class="amx-trip__act">' + btn(348274, 'nystd', 'Canopy cars', True) + btn(348275, 'nyfirst', 'Coach cars')
    + f'<a class="amx-link" href="{NEWYEAR}">New Year&rsquo;s Holiday Lights Train in Santa Cruz: our full guide</a></div></div></li>\n</ol>\n' + DISC)
rep('<h3>Before you book the Lights Train</h3>', f'<h3>Before you book the <a href="{LIGHTS}">Holiday Lights Train</a></h3>')

# 3. The seat boards: re-read December 9; the new 8:00 pm train on December 23 --------------------------------------
rep('This is every remaining Holiday Lights departure as Roaring Camp&rsquo;s booking calendar showed it on December 8, 2026, in both classes: 14 canopy and 15 coach departures still had seats, and 7 time slots had nothing showing in either class.',
    'This is every remaining Holiday Lights departure as Roaring Camp&rsquo;s booking calendar showed it on December 9, 2026, in both classes: 15 canopy and 16 coach departures still had seats, counting an 8:00 pm train added on December 23, and 7 time slots had nothing showing in either class.')
PAIR8 = ('<span class="rcx-pair"><a class="amx-chip rcx-open" href="' + ex(188951, 23) + '" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="std-12-23-20">8 pm canopy<span class="rtt-sr"> (opens in a new tab)</span></a>'
         '<a class="amx-chip rcx-open" href="' + ex(188950, 23) + '" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="first-12-23-20">8 pm coach<span class="rtt-sr"> (opens in a new tab)</span></a></span>')
rep('data-amx-book="first-12-23-18">6:30 pm coach<span class="rtt-sr"> (opens in a new tab)</span></a></span></span></li></ul>',
    'data-amx-book="first-12-23-18">6:30 pm coach<span class="rtt-sr"> (opens in a new tab)</span></a></span>' + PAIR8 + '</span></li></ul>')
rep('<p>Every Holiday Tree Walk departure was showing seats on December 8. Weekend trains fill first.</p>',
    '<p>Every Holiday Tree Walk departure was showing seats on December 9. Weekend trains fill first.</p>')
rep('Dates, times, prices and rules from Roaring Camp&rsquo;s Holiday Lights page and events calendar, and seat status and Tree Walk and New Year&rsquo;s fares from its FareHarbor booking calendar, all read December 8, 2026. FareHarbor links on this page earn Rally Takes the Train a small commission at no cost to you.</p>',
    f'Dates, times, prices and rules from Roaring Camp&rsquo;s Holiday Lights page and events calendar, read December 8, 2026; seat status and the Tree Walk and New Year&rsquo;s fares from its FareHarbor booking calendar, read December 9, 2026. Every Holiday Lights date is also in our <a href="{LIGHTS}">Holiday Lights Train in Santa Cruz guide</a>.</p>')

# 4. History: the grove next door and the photographer who was chased off, from California State Parks; the ASME landmark
rep('data-teaser="A mountain man built the first sawmill west of the Mississippi here, yet the giant redwoods beside it were spared."',
    'data-teaser="A mountain man built the first sawmill west of the Mississippi here, and a photographer chased off the grove next door started California&rsquo;s first state park."')
rep('and only geared engines like the ones the loggers used can climb them.</p>',
    'and only geared engines like the ones the loggers used can climb them.</p>\n'
    '<h3 class="amx-h3">The photographer who was turned away</h3>\n'
    '<p>California State Parks tells the grove&rsquo;s story this way. In 1867 Joseph Warren Welch Sr. bought 350 acres here, where the old-growth redwoods still stood while much of the land around them had been logged, and he advertised his uncut giants until the Welch Big Trees Grove became a famous stop for visitors, with its own train station, hotel and dance pavilion. John C. Fr&eacute;mont came to see the tree named for him in 1888, and President Benjamin Harrison walked the grove three years later.</p>\n'
    '<p>In 1899 an English magazine sent Andrew P. Hill, a San Jose artist and photographer, to picture the redwoods. He rode the narrow gauge railway over the summit to Big Trees Station just outside Felton, set up his camera, and the grove&rsquo;s owner, Joseph Welch, chased him off: he did not want photographs taken of his trees unless he was paid. Hill went deeper into the mountains to Big Basin instead, and he and his friends formed the Sempervirens Club, which raised the money and won over the legislators to make Big Basin California&rsquo;s first state park. Santa Cruz County bought Welch&rsquo;s grove in 1930, and on August 18, 1954 it became part of Henry Cowell Redwoods State Park.</p>')
rep('<li><b>1875</b><span>The Santa Cruz &amp; Felton,',
    '<li><b>1867</b><span>Joseph Warren Welch Sr. buys the uncut grove next door and opens it to visitors.</span></li>\n<li><b>1875</b><span>The Santa Cruz &amp; Felton,')
rep('<li><b>1962</b><span>Roaring Camp &amp; Big Trees buys',
    '<li><b>1899</b><span>Joseph Welch chases off the photographer Andrew P. Hill, whose Sempervirens Club goes on to win California&rsquo;s first state park at Big Basin.</span></li>\n'
    '<li><b>1954</b><span>August 18: the Big Trees grove becomes part of Henry Cowell Redwoods State Park.</span></li>\n<li><b>1962</b><span>Roaring Camp &amp; Big Trees buys')
rep('<li><b>2013</b><span>The Roaring Camp &amp; Big Trees marks',
    '<li><b>1988</b><span>August: the American Society of Mechanical Engineers names Roaring Camp&rsquo;s geared engines, the Heisler, the Shay and the Climax, a landmark of engineering history.</span></li>\n<li><b>2013</b><span>The Roaring Camp &amp; Big Trees marks')
rep('<p class="amx-note">History from Roaring Camp&rsquo;s History, Town of Roaring Camp and Beach Train pages on roaringcamp.com, read December 8, 2026, and every fact from our earlier version of this page.',
    '<p class="amx-note">History from Roaring Camp&rsquo;s Historical Facts page, read December 9, 2026, its Town of Roaring Camp and Beach Train pages, read December 8, and every fact from our earlier version of this page. The Welch grove, Andrew P. Hill and the state park come from California State Parks&rsquo; history of Henry Cowell Redwoods State Park; the 1988 landmark from the American Society of Mechanical Engineers.')
rep('Engine histories from Roaring Camp&rsquo;s History page, read December 8, 2026.',
    'Engine histories from Roaring Camp&rsquo;s Historical Facts page, read December 9, 2026, and the American Society of Mechanical Engineers&rsquo; landmark page.')

# 5. The other trips: a price line and See live pricing on every card, the disclosure --------------------------------
rep('<p class="amx-trip__fare">Adults 13 and up $42.35, children 2 to 12 $26.45, under 2 free, as roaringcamp.com lists them. FareHarbor showed $41.95 and $26.95 before its booking fee on a December weekday, and higher fares on event days.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/roaringcamp/items/85798/calendar/2027/01/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="forest">Forest train dates<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    '<p class="amx-trip__fare"><b>$28.57 to $49.77</b> projected price: on a December weekday FareHarbor lists adults 13 and up at $44.47 and children 2 to 12 at $28.57 with its booking fee ($41.95 and $26.95 before it), and $49.77 and $33.87 on event days such as the Holiday Tree Walk. roaringcamp.com lists $42.35 and $26.45. Under 2 free. Select the button below to see live pricing.</p>'
    '<div class="amx-trip__act">' + btn(85798, 'forest', 'See live pricing', True) + '</div>')
rep('Georgie&rsquo;s Cook House open for lunch.</p><div class="amx-trip__act"><a class="amx-btn" href="https://fareharbor.com/embeds/book/roaringcamp/items/85798/calendar/2027/01/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="rainforest">Weekend trains<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    'Georgie&rsquo;s Cook House open for lunch.</p>'
    '<p class="amx-trip__fare"><b>$28.57 to $49.77</b> projected price, the forest train&rsquo;s fares; the booking page shows the fare for your weekend. Select the button below to see live pricing.</p>'
    '<div class="amx-trip__act">' + btn(85798, 'rainforest', 'See live pricing') + '</div>')
rep('<p class="amx-trip__k">December 19, January 23, February 13 and March 13</p>',
    '<p class="amx-trip__k">December 19 (full, with a waitlist, on December 9), January 23, February 13 and March 13; noon to 4:30 pm</p>')
rep('Better for older kids with good legs.</p><div class="amx-trip__act"><a class="amx-btn" href="https://fareharbor.com/embeds/book/roaringcamp/items/686659/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="forage">Foraging dates<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    'Better for older kids with good legs; FareHarbor sells children&rsquo;s places for ages 6 to 12.</p>'
    '<p class="amx-trip__fare">Fares for adults and children show on the booking page with the date; the railroad does not post them elsewhere. Select the button below to see live pricing.</p>'
    '<div class="amx-trip__act">' + btn(686659, 'forage', 'See live pricing') + '</div>')
rep('<p class="amx-trip__fare">Last posted fares: adults $46.59, children 2 to 12 $31.75, under 2 free.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="beach-2027">Email me when it returns</button></div></div></li></ol>',
    '<p class="amx-trip__fare">Last posted fares: adults $46.59, children 2 to 12 $31.75, under 2 free. No 2027 date was on sale on December 9, 2026; the booking page shows the fares once it is. Select the alert button to hear when it returns.</p>'
    '<div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="beach-2027">Email me when it returns</button>' + btn(93974, 'beach', 'See live pricing') + '</div></div></li></ol>')
rep('Operating schedules and prices can change without notice.</p></section>\n<section class="rtt-mp-sec amx amx-cars"',
    'Operating schedules and prices can change without notice.</p>' + DISC + '</section>\n<section class="rtt-mp-sec amx amx-cars"')
rep('<p class="amx-note">Trip details and fares from roaringcamp.com&rsquo;s Redwood Forest Steam Train, Beach Train and events pages; departure times from the FareHarbor calendar, read December 8, 2026.',
    '<p class="amx-note">Trip details from roaringcamp.com&rsquo;s Redwood Forest Steam Train, Beach Train and events pages, read December 8, 2026; departure times and fares from the FareHarbor calendar and booking pages, read December 9, 2026.')
rep('On December 8 the booking calendar had one noon train on weekdays before Christmas,', 'On December 9 the booking calendar had one noon train on weekdays before Christmas,')

# 6. Fares table: #fares, the fee-included Tree Walk fare, the New Year's coach -----------------------------------------
rep('<div class="amx-tbl"><table><caption class="rtt-sr">Roaring Camp Railroads fares, read December 8, 2026</caption>',
    '<div class="amx-tbl" id="fares" role="region" aria-label="Roaring Camp Railroads fares" tabindex="0"><table><caption class="rtt-sr">Roaring Camp Railroads fares, read December 9, 2026</caption>')
rep('<tr><th scope="row">Holiday Tree Walk days</th><td>$46.95</td><td>$31.95</td><td>Before FareHarbor&rsquo;s fee</td></tr>',
    '<tr><th scope="row">Holiday Tree Walk days</th><td>$49.77</td><td>$33.87</td><td>With FareHarbor&rsquo;s fee</td></tr>')
rep('<tr><th scope="row">New Year&rsquo;s, canopy</th><td>$58.25</td><td>$38.11</td><td>December 26 to 31</td></tr>',
    '<tr><th scope="row">New Year&rsquo;s, canopy</th><td>$58.25</td><td>$38.11</td><td>December 26 to 31</td></tr>'
    '<tr><th scope="row">New Year&rsquo;s, coach</th><td>$74.15</td><td>$48.71</td><td>Enclosed First Class</td></tr>')
rep('<p class="amx-note">Prices from roaringcamp.com and the FareHarbor booking pages, read December 8, 2026. Prices can change without notice.</p>',
    '<p class="amx-note">Prices from roaringcamp.com, read December 8, 2026, and the FareHarbor booking pages, read December 9, 2026. Prices can change without notice.</p>')

# 7. Where to board, FAQ ---------------------------------------------------------------------------------------------
rep('<p>The Holiday Lights and New Year&rsquo;s trains leave from in front of the Merry Go Round; FareHarbor gives the address as 400 Beach Street.',
    '<p>The Holiday Lights trains leave from in front of the Merry Go Round, and FareHarbor&rsquo;s New Year&rsquo;s listing says in front of Neptune&rsquo;s Kingdom; it gives the address as 400 Beach Street.')
faq(1, 'The Holiday Lights Train is a one-hour evening ride', f'The <a href="{LIGHTS}">Holiday Lights Train</a> is a one-hour evening ride')
faq(1, 'A New Year&rsquo;s Train follows December 26 to 31.', f'A <a href="{NEWYEAR}">New Year&rsquo;s Holiday Lights Train</a> follows December 26 to 31.')
faq(4, 'Tickets are not refundable unless you add Trip Protection.</p>', 'Tickets are not refundable unless you add Trip Protection. The <a href="#fares">fare table</a> has every train.</p>')
faq(5, 'On December 8, 2026, Roaring Camp&rsquo;s booking calendar still showed 14 canopy and 15 coach departures with seats between December 12 and 23, while some times in each class were gone. See the <a href="#lights-board">evening by evening board</a>.</p>',
    f'On December 9, 2026, Roaring Camp&rsquo;s booking calendar still showed 15 canopy and 16 coach departures with seats between December 12 and 23, including a new 8:00 pm train on December 23, while some times in each class were gone. See the <a href="#lights-board">evening by evening board</a> or our <a href="{LIGHTS}">Holiday Lights Train in Santa Cruz guide</a>.</p>')
faq(6, 'Parking is $10 a vehicle.</p>', 'Parking is $10 a vehicle. The <a href="#fares">fare table</a> has every train.</p>')
faq(8, 'On December 8, 2026 the calendar showed', 'On December 9, 2026 the calendar showed')
faq(16, 'who built the first sawmill west of the Mississippi in 1842.</p>',
    'who built the first sawmill west of the Mississippi in 1842. The redwood grove next door was opened to visitors by Joseph Welch in 1867 and is now Henry Cowell Redwoods State Park.</p>')

# 8. Sources -----------------------------------------------------------------------------------------------------------
rep('<li><a href="https://roaringcamp.com/town-of-roaring-camp" target="_blank" rel="noopener">Roaring Camp Railroads: Town of Roaring Camp<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    '<li><a href="https://roaringcamp.com/town-of-roaring-camp" target="_blank" rel="noopener">Roaring Camp Railroads: Town of Roaring Camp<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{PARKS}" target="_blank" rel="noopener">California State Parks: Henry Cowell Redwoods State Park, Cultural History<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{ASME}" target="_blank" rel="noopener">American Society of Mechanical Engineers: Landmark 134, Geared Locomotives of Heisler, Shay, Climax<span class="rtt-sr"> (opens in a new tab)</span></a></li>')
rep('Dates, times, prices, policies and history come from Roaring Camp&rsquo;s own website and booking calendar, read December 8, 2026',
    'Dates, times, prices, policies and history come from Roaring Camp&rsquo;s own website, read December 8, 2026, and its booking calendar and Historical Facts page, read December 9, 2026; the history of the grove next door from California State Parks and the engines&rsquo; landmark from the American Society of Mechanical Engineers')

# 9. Breadcrumb contrast and 24px buttons (playbook 9c, 9g) --------------------------------------------------------------
rep('.rtt-post.rtt-post.amx-page .rcx-s{display:inline-flex;align-items:center;padding:6px 11px;border-radius:999px;font-size:14px;line-height:1.2;border:1px dashed rgba(35,28,25,.3);color:rgba(35,28,25,.6)}',
    '.rtt-post.rtt-post.amx-page .rcx-s{display:inline-flex;align-items:center;padding:6px 11px;border-radius:999px;font-size:14px;line-height:1.2;border:1px dashed rgba(35,28,25,.3);color:#5f554f}')  # struck times were 4.43 to 1 (axe)
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}</style><nav class="rtt-mp-crumb"')

# 10. Structured data, edited as data ---------------------------------------------------------------------------------
m = re.search(r'(<script type="application/ld\+json">)([\s\S]*?)(</script>)', s)
assert len(re.findall(r'<script type="application/ld\+json"', s)) == 1
raw = m.group(2); d = json.loads(raw)
assert json.dumps(d, ensure_ascii=False) == raw
G = {n.get('@id', '').split('#')[-1] if '#' in n.get('@id', '') else n.get('@type'): n for n in d['@graph']}
img = {"@type": "ImageObject", "url": HERO, "width": 2560, "height": 1707, "caption": HERO_CAP.replace('&rsquo;', '’')}
wp = next(n for n in d['@graph'] if n.get('@type') == 'WebPage')
wp['datePublished'] = PUB; wp['dateModified'] = PUB; wp['lastReviewed'] = '2026-12-09'; wp['primaryImageOfPage'] = img
bp = G['post']
bp['datePublished'] = PUB; bp['dateModified'] = PUB; bp['image'] = img; bp['thumbnailUrl'] = HERO
bp['citation'] += [{"@type": "WebPage", "name": "California State Parks: Henry Cowell Redwoods State Park, Cultural History", "url": PARKS},
                   {"@type": "WebPage", "name": "ASME Landmark 134: Geared Locomotives of Heisler, Shay, Climax", "url": ASME}]
for key, n in G.items():
    for o in (n.get('offers') or []) if isinstance(n.get('offers'), list) else []:
        u = o.get('url', '')
        if u.startswith('https://fareharbor.com/'):
            o['url'] = u.split('?')[0] + FHQJ
tw = G['trip-holiday-tree-walk']
assert [o['price'] for o in tw['offers']] == [46.95, 31.95]
tw['offers'][0].update(name='Adult 13+, booking fee included', price=49.77); tw['offers'][1].update(name='Child 2 to 12, booking fee included', price=33.87)
hl = G['trip-holiday-lights']
hl['description'] = hl['description'].replace('Every evening December 12 to 23, 2026, at 5:00 and 6:30 pm.', 'Every evening December 12 to 23, 2026, at 5:00 and 6:30 pm, with 8:00 pm trains on December 19 and 23.')
ny = G['trip-new-years-train']
ny['itinerary']['name'] = "Santa Cruz Beach Boardwalk, in front of Neptune’s Kingdom, 400 Beach St, Santa Cruz, CA"
ny['offers'] += [{"@type": "Offer", "name": "First Class coach car, adult", "price": 74.15, "priceCurrency": "USD", "url": f"https://fareharbor.com/embeds/book/{CO}/items/348275/{FHQJ}", "availability": "https://schema.org/InStock"},
                 {"@type": "Offer", "name": "First Class coach car, child 2 to 12", "price": 48.71, "priceCurrency": "USD", "url": f"https://fareharbor.com/embeds/book/{CO}/items/348275/{FHQJ}", "availability": "https://schema.org/InStock"}]
fq = G['faq']
for q in fq['mainEntity']:
    t = q['acceptedAnswer']['text']
    t = t.replace('On December 8, 2026, Roaring Camp’s booking calendar still showed 14 canopy and 15 coach departures with seats between December 12 and 23,',
                  'On December 9, 2026, Roaring Camp’s booking calendar still showed 15 canopy and 16 coach departures with seats between December 12 and 23, including a new 8:00 pm train on December 23,')
    t = t.replace('On December 8, 2026 the calendar showed', 'On December 9, 2026 the calendar showed')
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
assert '14 canopy' not in s and 'evenings left' not in s and 'Tree Walk days</span>' not in s
def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of', '&mdash;', '&ndash;']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest(), len(src))
print('new ', hashlib.sha256(s.encode()).hexdigest(), len(s))
