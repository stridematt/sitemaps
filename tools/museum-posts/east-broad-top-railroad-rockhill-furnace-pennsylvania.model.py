# East Broad Top Railroad guide to the Colebrookdale standard (Dec 9 2026, museum agent C). Every edit is a find and
# replace on the stored post body (east-broad-top-railroad-rockhill-furnace-pennsylvania.prev.html) that must match
# exactly as many times as given. Run: python3 tools/museum-posts/<slug>.model.py [publish moment]  (writes the .html)
#
# Research, December 9 2026: FareHarbor company eastbroadtop, all 43 items' calendars for December 2026 to December
# 2027. Only four have dates: Christmas in Coal Country (358097, 26 departures left, Saturday December 12 at 4 pm sold
# out, the same as the page's board), the M-1 Centennial (772496, December 12 at 6:15 pm and December 13 at 12:15, 3:15
# and 4:45 pm), the Guided Tour (356699, 1:30 pm on December 12, 13, 19 and 20) and gift cards; no 2027 regular-season
# date is posted yet. Booking pages read for fares: Christmas in Coal Country December 19 (coach $28/$22, caboose
# $32/$26) and the Guided Tour December 19 ($18/$8). History: the railroad's History page (abandonment filed November
# 1955, last main line runs by No. 17 on April 6, 1956, last switching April 13; the page said April 14) and the
# National Register / National Historic Landmark nomination (NRIS 66000666). The page cited Wikipedia for the usable
# miles; that line now uses the railroad's own figures.
import hashlib, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'east-broad-top-railroad-rockhill-furnace-pennsylvania'
src = open(os.path.join(here, slug + '.prev.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else '2026-12-09T01:55:00-08:00'   # publish moment, Pacific (step 10)

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:140])
    s = s.replace(old, new)

FH = lambda pk: f"https://fareharbor.com/embeds/book/eastbroadtop/items/{pk}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no"
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
def btn(pk, key, text='See live pricing', go=True):
    return f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{text}{SR}</a>'
RIDE = '/christmas-train-rides/pennsylvania/christmas-in-coal-country-rockhill-furnace'
NPG = 'https://npgallery.nps.gov/AssetDetail/NRIS/66000666'
DISC = 'Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.'

# 1. Christmas section ---------------------------------------------------------------------------------------------
rep('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="ebx-xmas-h">',
    '<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="ebx-xmas-h" data-teaser="An hour in coaches warmed by coal stoves, with Santa at every family, plus the M-1 motorcar&rsquo;s 100th birthday runs.">')
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>6</b><span>departure days left</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-coal-country"><div class="amx-trip__n"><b>11</b><span>Dec</span></div>')
rep('<p class="amx-trip__fare">Coach: adults 13 and up $28, children 2 to 12 $22 &middot; Caboose: adults $32, children $26 &middot; under 2 free on the lap of a paying adult 18 or older</p>',
    '<p class="amx-trip__fare"><b>$22 to $32</b> projected price: coach adults 13 and up $28, children 2 to 12 $22; caboose adults $32, children $26; under 2 free on the lap of a paying adult 18 or older. Select the button below to see live pricing.</p>')
rep(f'<a class="amx-btn amx-btn--go" href="{FH(358097)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="coal-country-2026">Pick a Christmas departure{SR}</a><a class="amx-link" href="{RIDE}">Our Christmas in Coal Country ride page</a>',
    btn(358097, 'coal-country-2026') + f'<a class="amx-link" href="{RIDE}">Christmas in Coal Country in Rockhill Furnace: our full guide</a>')
rep('<li class="amx-trip"><div class="amx-trip__n"><b>4</b><span>M-1 runs left</span></div>',
    '<li class="amx-trip" id="ride-m1"><div class="amx-trip__n"><b>12</b><span>Dec</span></div>')
rep('Eight runs were scheduled; on December 8 the booking calendar still listed Saturday at 6:15 pm and Sunday at 12:15, 3:15 and 4:45 pm.',
    'Eight runs were scheduled; on December 9 the booking calendar still listed Saturday at 6:15 pm and Sunday at 12:15, 3:15 and 4:45 pm.')
rep(f'<p class="amx-trip__fare">$32 a rider, ages 2 and up</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{FH(772496)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="m1-centennial">M-1 centennial seats{SR}</a></div>',
    '<p class="amx-trip__fare"><b>$32</b> projected price a rider, ages 2 and up. Select the button below to see live pricing.</p><div class="amx-trip__act">' + btn(772496, 'm1-centennial') + '</div>')
rep('The other 25 departures were open for booking on December 8, 2026; the calendar does not show how many seats each has left.</p>',
    'The other 25 departures were open for booking on December 9, 2026, the same as the day before; the calendar does not show how many seats each has left.</p>')
rep('<caption class="rtt-sr">Christmas in Coal Country departures left after December 8, 2026, from the East Broad Top FareHarbor calendar</caption>',
    '<caption class="rtt-sr">Christmas in Coal Country departures left on December 9, 2026, from the East Broad Top FareHarbor calendar</caption>')
rep('<p class="amx-note">Christmas details, fares and policies from the railroad&rsquo;s Christmas in Coal Country page; departure times and the M-1 centennial from its FareHarbor listings. Checked December 8, 2026. Booking through our FareHarbor buttons may earn Rally Takes the Train a small commission from FareHarbor, at no extra cost to you.</p></section>',
    f'<p class="amx-note">{DISC}</p></section>')

# 2. History: the 1956 dates from the railroad, the landmark nomination, no Wikipedia line ---------------------------
rep('On April 14, 1956, after the coal trade faded and the brick plants it served changed over to oil and gas, the last coal train ran and the men walked home,',
    'The railroad filed to abandon the line in November 1955, and on April 6, 1956, after the coal trade faded and the brick plants it served changed over to oil and gas, No. 17 pulled the last main line train and the men walked home,')
rep('Almost all of that main line is still in place, though Wikipedia notes only about 8 miles have been usable in recent years.</p>',
    '''Almost all of that main line is still in place, though only about 7 miles of it are open to trains in 2026.</p>
<p>When the National Park Service wrote the railroad up for the National Register, it found that with one exception the roughly 33 miles of main line were intact, that the Rockhill shops still held their original belt-driven machinery and the foundry its patterns, and that the six Baldwin Mikados were all there, along with a gas-electric car built in the Rockhill yard in 1926. A salvage company had bought all of it for scrap, and almost nothing was scrapped.</p>''')
rep('<li><b>1956</b><span>April 14: with coal demand falling and the brick plants switching to oil and gas, the railroad shuts.',
    '<li><b>1955</b><span>November: with the coal business nearly gone, the railroad files for abandonment.</span></li><li><b>1956</b><span>April 6: No. 17 pulls the last main line train, and the last switching moves follow at Mount Union on April 13.')
rep('<li><b>1964</b><span>The railroad is named a National Historic Landmark.</span></li>',
    '<li><b>1964</b><span>The railroad is named a National Historic Landmark.</span></li><li><b>1971</b><span>The 1955 abandonment is formally rescinded.</span></li>')

# 3. Shop tours: the December dates and a price line ----------------------------------------------------------------
rep('A wheelchair accessible golf cart can shuttle visitors between stops on request.</dd></div>',
    'A wheelchair accessible golf cart can shuttle visitors between stops on request. In December it runs at 1:30 pm on December 12, 13, 19 and 20.</dd></div>')
rep('Not wheelchair accessible.</dd></div></dl>',
    'Not wheelchair accessible.</dd></div></dl>\n<p class="amx-trip__fare"><b>$8 to $18</b> projected price for the Guided Tour, children 2 to 12 to adults. Select the button below to see live pricing.</p><div class="amx-trip__act">'
    + btn(356699, 'guided-tour', go=False) + f'</div>\n<p class="amx-note">{DISC}</p>')

# 4. Regular trains: projected prices and See live pricing ---------------------------------------------------------
rep(f'<p class="amx-trip__fare">Coach, open air or cinder car: adults $25, children $15 &middot; caboose: $30 and $20</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{FH(349910)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="northbound">Northbound calendar{SR}</a></div>',
    '<p class="amx-trip__fare"><b>$15 to $30</b> projected price: coach, open air or cinder car adults $25, children $15; caboose $30 and $20. No 2027 dates were posted on December 9; select the button below to see live pricing once they are.</p><div class="amx-trip__act">' + btn(349910, 'northbound') + '</div>')
rep(f'<p class="amx-trip__fare">Same fares as northbound</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{FH(650643)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="southbound">Southbound calendar{SR}</a></div>',
    '<p class="amx-trip__fare"><b>$15 to $30</b> projected price, the same fares as northbound. Select the button below to see live pricing once the 2027 dates are up.</p><div class="amx-trip__act">' + btn(650643, 'southbound', go=False) + '</div>')
rep('<p class="amx-trip__fare">Train and tour from $30 adults, $20 children &middot; north and south from $40 and $25 &middot; all day from $45 and $30</p>',
    '<p class="amx-trip__fare"><b>$20 to $45</b> projected price: train and tour from $30 adults, $20 children; north and south from $40 and $25; all day from $45 and $30. Each combination is its own ticket on the booking page.</p>')
rep('<h3 class="amx-h3">Fares, seat by seat</h3>', f'<p class="amx-note">{DISC}</p>\n<h3 class="amx-h3" id="fares">Fares, seat by seat</h3>')
rep('<caption class="rtt-sr">East Broad Top fares posted on the railroad&rsquo;s ride pages, checked December 8, 2026</caption>',
    '<caption class="rtt-sr">East Broad Top fares posted on the railroad&rsquo;s ride pages, checked December 8, 2026; Christmas and tour fares rechecked on FareHarbor December 9</caption>')

# 5. FAQ: price answers link to the fare table, Christmas answers name the ride page ---------------------------------
rep('Santa visits every family with a gift for each child, and every rider gets hot chocolate and a cookie.</p>',
    f'Santa visits every family with a gift for each child, and every rider gets hot chocolate and a cookie. Our <a href="{RIDE}">Christmas in Coal Country in Rockhill Furnace</a> guide has the dates and seats.</p>')
rep('Christmas in Coal Country is $28 and $22 in coach, $32 and $26 in the caboose. Children 1 and under ride free on a lap.</p>',
    'Christmas in Coal Country is $28 and $22 in coach, $32 and $26 in the caboose. Children 1 and under ride free on a lap. Every ticket is in the <a href="#fares">fare table</a>.</p>')
rep('As of December 8, 2026: Friday December 11 and 18', 'As of December 9, 2026: Friday December 11 and 18', 2)
rep('Sunday December 13 and 20 at 1, 2:30, 4 and 5:30 pm.</p>',
    f'Sunday December 13 and 20 at 1, 2:30, 4 and 5:30 pm. See the <a href="#christmas">departure board</a> or our <a href="{RIDE}">Christmas in Coal Country</a> guide.</p>')

# 6. Sources, dates, structured data --------------------------------------------------------------------------------
rep('<a href="https://en.wikipedia.org/wiki/East_Broad_Top_Railroad_and_Coal_Company" target="_blank" rel="noopener">Wikipedia: East Broad Top Railroad and Coal Company<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul><p>Fares, departures and policies come from the railroad&rsquo;s own pages and its FareHarbor calendar, checked December 8, 2026; history from the railroad&rsquo;s history and roster pages and Wikipedia.',
    f'<a href="https://en.wikipedia.org/wiki/East_Broad_Top_Railroad_and_Coal_Company" target="_blank" rel="noopener">Wikipedia: East Broad Top Railroad and Coal Company<span class="rtt-sr"> (opens in a new tab)</span></a></li><li><a href="https://eastbroadtop.com/about/history/" target="_blank" rel="noopener">East Broad Top Railroad: A Brief History<span class="rtt-sr"> (opens in a new tab)</span></a></li><li><a href="{NPG}" target="_blank" rel="noopener">National Register of Historic Places: East Broad Top Railroad, National Historic Landmark nomination<span class="rtt-sr"> (opens in a new tab)</span></a></li><li>East Broad Top FareHarbor calendars and booking pages (Christmas, M-1 and tour departures and fares), checked December 9, 2026</li></ul><p>Fares, departures and policies come from the railroad&rsquo;s own pages and its FareHarbor calendar, checked December 8 and 9, 2026; history from the railroad&rsquo;s history and roster pages, its National Historic Landmark nomination and Wikipedia.')
rep('{"@type": "CreativeWork", "name": "East Broad Top Railroad and Coal Company (Wikipedia)", "url": "https://en.wikipedia.org/wiki/East_Broad_Top_Railroad_and_Coal_Company"}]',
    '{"@type": "CreativeWork", "name": "East Broad Top Railroad and Coal Company (Wikipedia)", "url": "https://en.wikipedia.org/wiki/East_Broad_Top_Railroad_and_Coal_Company"}, {"@type": "CreativeWork", "name": "East Broad Top Railroad, National Register of Historic Places nomination", "url": "' + NPG + '"}]')
rep('Updated December 8, 2026', 'Updated December 9, 2026')
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}"')
# the two FareHarbor links in Sources carry the commission tags too
for pk in (358097, 772496):
    rep(f'<a href="https://fareharbor.com/embeds/book/eastbroadtop/items/{pk}/?full-items=yes&amp;flow=no" target="_blank" rel="noopener">',
        f'<a href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>')
# the breadcrumb's current page (axe 3.9 to 1, as on the other upgraded pages)
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}</style><nav class="rtt-mp-crumb"')

# accessibility (qa.mjs on the published page, Dec 9): the departure board's "none" cells (2.4 to 2.6 to 1) and struck
# sold-out time (3.56 to 1) take the mute ink; the board scrolls sideways on phones, so it is a labeled, focusable region
rep('.amx-tbl--times .ebx-none{color:#a99f96;font-weight:600}',
    '.amx-tbl--times .ebx-none{color:#a99f96;font-weight:600}\n.rtt-post.rtt-post .amx-tbl--times .ebx-none,.rtt-post.rtt-post .amx-tbl--times td.amx-tm s{color:#5f554f!important}')
rep('<div class="amx-tbl amx-tbl--times">', '<div class="amx-tbl amx-tbl--times" tabindex="0" role="region" aria-label="Christmas in Coal Country departures by day">')

# voice scan (the kids section keeps its own voice and is left out)
def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic ', 'unforgettable', 'nestled', 'boasts', 'in the heart of']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
for a in re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', s):
    assert all(x in a for x in ('asn=fhdn', 'ref=rallytakesthetrain-usd', '_blank', 'sponsored')), a[:120]
assert 'items/calendar/' not in s
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest()[:16], len(src), 'new', hashlib.sha256(s.encode()).hexdigest()[:16], len(s))
