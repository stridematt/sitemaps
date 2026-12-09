# Sky Railway guide to the Colebrookdale standard (Dec 9 2026, museum agent C). Every edit is a find and replace on the
# stored post body (sky-railway-santa-fe-new-mexico.prev.html) that must match exactly as many times as given.
# Run: python3 tools/museum-posts/sky-railway-santa-fe-new-mexico.model.py [publish moment]  (writes the .html beside it)
#
# Research, December 9 2026: FareHarbor company skyrailway, every item's calendar for December 2026 to December 2027.
# Pablo's Holiday Express (300218) matched the page's seat board departure for departure (46 left, 8 sold out: December
# 12 all but 10:15 am, all of December 13, December 19 at 4:15 pm). Booking pages read for fares: Pablo's on December
# 17 and 20 ($64/$34/$59/$29, then $74/$44/$69/$39), Sunset Serenade December 17 ($109, Acoma $139), Santa Fe Scenic
# December 13 ($99, Acoma $129), Lore of the Land December 12 (Acoma $139 the only seat offered), The Stargazer January 8
# ($139, Sky Priority $159) and Jazz Under the Stars January 8 (Acoma $139; $115 shown only as the phone-booked ADA fare). Outlaw Express, A Murder Mystery, The
# Love Train and the Holiday Express Cab Ride had no dates posted. Sky Railway's FAQ: every train rides the spur between
# Santa Fe and Lamy, so the Christmas train runs out along the branch, not "south of Lamy". History: the National Park
# Service's Santa Fe Trail timeline for 1878 to 1880 and Fred Friedman's Lamy branch history in El Palacio (2022).
import hashlib, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'sky-railway-santa-fe-new-mexico'
src = open(os.path.join(here, slug + '.prev.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else '2026-12-09T01:35:00-08:00'   # publish moment, Pacific (step 10)

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:140])
    s = s.replace(old, new)

FH = lambda pk: f"https://fareharbor.com/embeds/book/skyrailway/items/{pk}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no"
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
def btn(pk, key, text='See live pricing', go=True):
    return f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{text}{SR}</a>'
def cal(pk, ym):
    return f'https://fareharbor.com/embeds/book/skyrailway/items/{pk}/calendar/{ym}/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
PABLO = '/christmas-train-rides/new-mexico/pablos-holiday-express-lamy'
DISC = 'Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.'

# 1. Christmas section ---------------------------------------------------------------------------------------------
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>1</b><span>hour</span></div><div class="amx-trip__b"><h3>Pablo&rsquo;s Holiday Express</h3>',
    '<li class="amx-trip amx-trip--xmas" id="ride-pablo"><div class="amx-trip__n"><b>12</b><span>Dec</span></div><div class="amx-trip__b"><h3>Pablo&rsquo;s Holiday Express</h3>')
rep('Then everyone boards for a round trip across the open country south of Lamy with live music and sing-alongs.',
    'Then everyone boards for an hour&rsquo;s round trip out along the old branch line from Lamy, across the open high desert, with live music and sing-alongs.')
rep('<p class="amx-trip__fare">Adults $64 and children 3 to 12 $34 on December 12 to 19; $74 and $44 from December 20. New Mexico residents with photo ID pay $59 and $29, then $69 and $39. Babies 2 and under ride free on a lap.</p>',
    '<p class="amx-trip__fare"><b>$29 to $74</b> projected price: adults $64 and children 3 to 12 $34 on December 12 to 19; $74 and $44 from December 20. New Mexico residents with photo ID pay $59 and $29, then $69 and $39. Babies 2 and under ride free on a lap. Select the button below to see live pricing.</p>')
rep(f'<a class="amx-btn amx-btn--go" href="{cal(300218, "2026/12")}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="pablo">See every Pablo train{SR}</a><a class="amx-btn" href="{PABLO}">Our Pablo&rsquo;s Holiday Express guide</a>',
    btn(300218, 'pablo') + f'<a class="amx-link" href="{PABLO}">Pablo&rsquo;s Holiday Express in Lamy: our full guide</a>')
rep('<p>Here is the railroad&rsquo;s own booking calendar as it stood on the evening of December 8. The December 12 and 13 weekend is nearly gone,',
    '<p>Here is the railroad&rsquo;s own booking calendar as it stood on December 9, the same as the evening before. The December 12 and 13 weekend is nearly gone,')
rep('that checks in at Lamy; on December 8 its calendar showed no open dates.',
    'that checks in at Lamy; on December 9 its calendar still showed no open dates.')
rep('<p class="amx-note">Dates, times, inclusions and story time schedule are from the railroad&rsquo;s Pablo&rsquo;s Holiday Express page and FareHarbor listing; seat status from its FareHarbor calendar; fares from FareHarbor checkout for December 17, 19, 20 and 23; toy drive from its Community Impact page; all checked on December 8, 2026. Booking buttons open Sky Railway&rsquo;s own FareHarbor checkout, and Rally earns a small commission at no extra cost to you.</p></section>',
    f'<p class="amx-note">{DISC}</p></section>')

# 2. History: the county's own branch, the scientists, the 1991 rescue ---------------------------------------------
rep('without it Santa Fe would never have become the City Different.</p>',
    '''without it Santa Fe would never have become the City Different.</p>
<h3 class="amx-h3">The county that paid for its own branch</h3>
<p>Santa Fe did not wait to be connected. In an October 1879 bond election, Santa Fe County voters agreed to pay for an 18-mile spur from the main line at Galisteo Junction, and on February 9, 1880 the first Atchison, Topeka and Santa Fe train ran into the city. The National Park Service counts that day as the end of the Santa Fe Trail as a long-distance road: the whole 835-mile Mountain Route from Kansas City could now be traveled by rail, and the wagon trail went back to local use or fell quiet. Sky Railway&rsquo;s trains still run on that spur.</p>''')
rep('Scientists bound for the Manhattan Project rode the line incognito before being driven up to the secret city of Los Alamos.',
    'Scientists bound for the Manhattan Project rode the line incognito before being driven up to the secret city of Los Alamos; El Palacio, the Museum of New Mexico&rsquo;s magazine, names Edward Teller, Leo Szilard, Glenn Seaborg and Klaus Fuchs among those who arrived by train at Lamy.')
rep('<li><b>1881</b><span>A two-story wood frame depot goes up at the junction.</span></li>',
    '<li><b>1880</b><span>February 9: the first train reaches Santa Fe on the 18-mile spur the county&rsquo;s voters paid for.</span></li>\n<li><b>1881</b><span>A two-story wood frame depot goes up at the junction.</span></li>')
rep('<li><b>2020</b><span>Santa Feans come together to save the Santa Fe Southern and relaunch it as Sky Railway.</span></li></ul>',
    '<li><b>1991</b><span>The Santa Fe Railway files to abandon the branch, and a salvage company offers to buy it for scrap.</span></li>\n<li><b>1992</b><span>Local investors raise $300,000, buy the line and run it as the Santa Fe Southern Railway.</span></li>\n<li><b>2020</b><span>Santa Feans come together to save the Santa Fe Southern and relaunch it as Sky Railway.</span></li></ul>')
rep('<h3 class="amx-h3">Born from the ashes in 2020</h3>',
    '''<h3 class="amx-h3">Nearly scrapped in 1991</h3>
<p>The branch came close to ending three decades before Sky Railway. By 1990 its light traffic up the twisting climb from the main line no longer paid the Santa Fe Railway&rsquo;s way, and in May 1991 the whole 18.1 miles entered the federal abandonment process. At a public meeting in Santa Fe that August only two buyers spoke up: a national salvage company with money in hand to pull up the line, and a loose group of local people with little railroad experience, among them Bob Sarr, a former Procter &amp; Gamble executive, and the architect Neil Carter. Dreamers, some said. In March 1992 they raised $300,000, bought the line and named it the Santa Fe Southern Railway, after a railroad that had run from Santa Fe to Espa&ntilde;ola from 1889 to 1895.</p>
<h3 class="amx-h3">Born from the ashes in 2020</h3>''')
rep('with what they call Adventure Trains.</p>',
    'with what they call Adventure Trains. Martin wrote at the time that the idea came up over a pitcher of margaritas: owning a railroad, the partners agreed, would be fun.</p>')
rep('and from Amtrak&rsquo;s Great American Stations page on Lamy (LMY); checked on December 8, 2026, together with the facts on our earlier version of this page.</p></section>',
    'and from Amtrak&rsquo;s Great American Stations page on Lamy (LMY), checked on December 8, 2026; the 1879 bond election and the first train from the National Park Service&rsquo;s Santa Fe National Historic Trail timeline for 1878 to 1880, and the scientists, the 1991 abandonment and the 1992 purchase from Fred Friedman&rsquo;s history of the Lamy branch in El Palacio (Spring 2022), both read December 9, 2026; together with the facts on our earlier version of this page.</p></section>')

# 3. Trips after Christmas: projected price lines, See live pricing to each item -------------------------------------
rep('<p class="amx-trip__k">Nearly every day from December 17 to January 3 except Christmas Day, then Wednesday to Saturday most weeks; about 4 pm in December, later as the days lengthen</p>',
    '<p class="amx-trip__k">Most days through January 3 except Christmas Day, then Wednesday to Saturday most weeks; about 4 pm in December, later as the days lengthen</p>')
rep(f'<p class="amx-trip__fare">From $109; Acoma first class extra.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{cal(344400, "2026/12")}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="sunset">Sunset Serenade dates{SR}</a></div>',
    '<p class="amx-trip__fare"><b>$109 to $139</b> projected price: $109 a seat for any age, or $139 in the Acoma first class car with a glass of champagne. Babies 2 and under ride free on a lap. Select the button below to see live pricing.</p><div class="amx-trip__act">' + btn(344400, 'sunset') + '</div>')
rep(f'<p class="amx-trip__fare">From $99 (marked down from $109).</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{cal(356549, "2026/12")}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="scenic">Santa Fe Scenic dates{SR}</a></div>',
    '<p class="amx-trip__fare"><b>$99 to $129</b> projected price: $99 a seat (marked down from $109), or $129 in the Acoma first class car. Select the button below to see live pricing.</p><div class="amx-trip__act">' + btn(356549, 'scenic') + '</div>')
rep(f'<p class="amx-trip__fare">From $139.</p><div class="amx-trip__act"><a class="amx-btn" href="{cal(300178, "2026/12")}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="lore">Lore of the Land dates{SR}</a></div>',
    '<p class="amx-trip__fare"><b>$139</b> projected price, the railroad&rsquo;s listed starting fare; for December 12 that bought a seat in the Acoma first class car. Select the button below to see live pricing.</p><div class="amx-trip__act">' + btn(300178, 'lore', go=False) + '</div>')
rep(f'<p class="amx-trip__fare">From $139 each.</p><div class="amx-trip__act"><a class="amx-btn" href="{cal(344411, "2027/01")}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="star">Stargazer dates{SR}</a><a class="amx-btn" href="{cal(361620, "2027/01")}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="jazz">Jazz nights{SR}</a></div>',
    '<p class="amx-trip__fare"><b>$139 to $159</b> projected price: the Stargazer $139, or $159 with Sky Priority boarding, first choice of seats and a glass of champagne; Jazz Under the Stars $139, seated in the Acoma. Select a button below to see live pricing.</p><div class="amx-trip__act">' + btn(344411, 'star', 'The Stargazer', go=False) + btn(361620, 'jazz', 'Jazz Under the Stars', go=False) + '</div>')
rep(f'<p class="amx-trip__k">Set dates; none were posted between December and April when we checked</p>',
    '<p class="amx-trip__k">Set dates; none were posted through December 2027 when we checked</p>')
rep(f'<p class="amx-trip__fare">From $154.</p><div class="amx-trip__act"><a class="amx-btn" href="https://fareharbor.com/embeds/book/skyrailway/items/601552/calendar/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="outlaw">Outlaw Express calendar{SR}</a></div>',
    '<p class="amx-trip__fare"><b>$154</b> projected starting price, as the railroad lists it. Select the button below to check for new dates and live pricing.</p><div class="amx-trip__act">' + btn(601552, 'outlaw', 'Check for new dates', go=False) + '</div>')
rep('<p class="amx-note">Trips, ages, lengths and &ldquo;from&rdquo; fares from the railroad&rsquo;s Train Rides page and FareHarbor listings; dates and times from the FareHarbor calendars for December 2026 to April 2027; all checked on December 8, 2026. Fares change by date, so the checkout price is the one that counts.</p></section>',
    f'<p class="amx-note">{DISC}</p></section>')

# 4. Fares section: the checked date --------------------------------------------------------------------------------
rep('<p class="amx-note">Fares from FareHarbor checkout for Pablo&rsquo;s Holiday Express on December 17, 19, 20 and 23, 2026; car and refund rules from the railroad&rsquo;s FAQ and terms; checked on December 8, 2026.</p>',
    '<p class="amx-note">Fares from FareHarbor checkout for Pablo&rsquo;s Holiday Express on December 17, 19, 20 and 23, 2026, read December 8 and again for December 17 and 20 on December 9; car and refund rules from the railroad&rsquo;s FAQ and terms, checked December 8, 2026.</p>')

# 5. FAQ: price answers link to the fare table, Christmas answers name the ride page ---------------------------------
rep('On December 8 the December 12 and 13 trains were sold out except 10:15 am on the 12th; see the <a href="#pablo-board">departure board</a>.</p>',
    f'On December 9 the December 12 and 13 trains were sold out except 10:15 am on the 12th; see the <a href="#pablo-board">departure board</a> or our <a href="{PABLO}">Pablo&rsquo;s Holiday Express in Lamy</a> guide.</p>')
rep('On December 8 the December 12 and 13 trains were sold out except 10:15 am on the 12th; see the departure board."',
    'On December 9 the December 12 and 13 trains were sold out except 10:15 am on the 12th; see the departure board."')
rep('New Mexico residents with photo ID pay $5 less. Children 2 and under ride free on a lap.</p>',
    'New Mexico residents with photo ID pay $5 less. Children 2 and under ride free on a lap. Every fare is in the <a href="#fares">fare table</a>.</p>')
rep('Regular Sky Railway trips run from the Santa Fe Railyard through the holidays as well.</p>',
    f'Regular Sky Railway trips run from the Santa Fe Railyard through the holidays as well. Our <a href="{PABLO}">Pablo&rsquo;s Holiday Express in Lamy</a> guide has this year&rsquo;s dates and seats.</p>')
rep('Adults-only trains start at $99, and the engineer cab ride at $375. Prices vary by date.</p>',
    'Adults-only trains start at $99, and the engineer cab ride at $375. Prices vary by date; the Christmas fares are in the <a href="#fares">fare table</a>.</p>')

# 6. Sources, dates, structured data --------------------------------------------------------------------------------
rep('<li>Sky Railway FareHarbor calendars and checkout (Pablo&rsquo;s Holiday Express seats and fares, 2026 to 2027 trip dates), checked December 8, 2026</li></ul><p>Dates, fares, rules and history come from Sky Railway&rsquo;s website and booking system, checked December 8, 2026, with Lamy depot history from Amtrak and facts kept from our earlier version of this page.',
    '<li>Sky Railway FareHarbor calendars and checkout (Pablo&rsquo;s Holiday Express seats and fares, every trip&rsquo;s dates and fares for 2026 and 2027), checked December 9, 2026</li><li><a href="https://www.nps.gov/safe/learn/historyculture/map-timeline-5.htm" target="_blank" rel="noopener">National Park Service, Santa Fe National Historic Trail: Map Timeline 1878 to 1880<span class="rtt-sr"> (opens in a new tab)</span></a></li><li><a href="https://elpalacio.org/2022/02/tracks-through-time/" target="_blank" rel="noopener">El Palacio: Tracks Through Time, the Lamy Branch Line 1880 to present, by Fred Friedman<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul><p>Dates, fares, rules and history come from Sky Railway&rsquo;s website and booking system, checked December 8 and 9, 2026, with Lamy depot history from Amtrak, the branch&rsquo;s history from the National Park Service and El Palacio, and facts kept from our earlier version of this page.')
rep('Santa Fe, New Mexico &middot; Updated December 8, 2026 &middot;', 'Santa Fe, New Mexico &middot; Updated December 9, 2026 &middot;')
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}"')

# accessibility and layout (qa.mjs on the published page, Dec 9): the breadcrumb's current page (3.9 to 1, as on the
# Arcade & Attica and Tennessee Valley pages), the struck sold-out times on the seat board (4.43 to 1), and the "Every
# train museum in New Mexico" button, 316px wide in a 301px column at 320px (it overflowed by 15px)
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}</style><nav class="rtt-mp-crumb"')
rep('.rtt-post.rtt-post.amx-page .sky-full s{text-decoration-thickness:1.5px}',
    '.rtt-post.rtt-post.amx-page .sky-full s{text-decoration-thickness:1.5px}\n.rtt-post.rtt-post.amx-page .sky-full,.rtt-post.rtt-post.amx-page .sky-full s{color:#5f554f!important}\n.rtt-post.rtt-post .rtt-mp-more .rtt-post__btn{max-width:100%;box-sizing:border-box;white-space:normal;text-align:center}')

# voice scan: the edits add no dash, exclamation mark or banned word
def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic ', 'unforgettable', 'nestled', 'boasts', 'in the heart of']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
# no FareHarbor link without the commission tags, and none to the company's whole item list
for a in re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', s):
    assert all(x in a for x in ('asn=fhdn', 'ref=rallytakesthetrain-usd', '_blank', 'sponsored')), a[:120]
assert 'items/calendar/' not in s
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest()[:16], len(src), 'new', hashlib.sha256(s.encode()).hexdigest()[:16], len(s))
