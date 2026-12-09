# Coopersville & Marne Railway guide to the Colebrookdale standard (Dec 9 2026, museum agent 1).
# Every edit is a find and replace on the stored post body (<slug>.prev.html) and must match exactly once.
# Run: python3 tools/museum-posts/coopersville-and-marne-railway-michigan.model.py  (writes <slug>.html beside it)
import hashlib, os
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = 'coopersville-and-marne-railway-michigan'
src = open(os.path.join(HERE, SLUG + '.prev.html')).read(); s = src
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:100]); s = s.replace(a, b)
FH = 'https://fareharbor.com/embeds/book/mitrain/items/{}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
OLD = 'https://fareharbor.com/embeds/book/mitrain/items/{}/calendar/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
A = ' target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
RIDE = '/christmas-train-rides/michigan/santa-train-coopersville'
NOTE = '<p class="amx-note">Dates checked December 8, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
PUB = '2026-12-08T23:40:00-08:00'   # publish moment (Pacific); the post's publishOn is set to the same instant

# 1. Christmas: the in-post photo becomes Santa on the caboose (the on-board photo now leads the page header)
rep('<img src="https://cdn.filestackcontent.com/NH5R6aHXRdeYRayE8MlV" alt="Santa in red sitting in a vintage coach seat holding a small girl in a pink coat while parents and children watch from nearby seats" width="2560" height="1153" loading="lazy" decoding="async"><figcaption>Santa&rsquo;s own seat on the Coopersville &amp; Marne Santa Train, with a young rider on his knee. <span>Photo: Friends of the Coopersville &amp; Marne Railway, from its FareHarbor listing.</span></figcaption>',
    '<img src="https://cdn.filestackcontent.com/resize=width:1200/tCTAe3eLQTKf1l9gvQ0P" alt="Santa in a deep red suit and white gloves waving from the back steps of the red caboose" width="1200" height="675" loading="lazy" decoding="async"><figcaption>Santa waves from the caboose on a Santa Train day. <span>Photo: Friends of the Coopersville &amp; Marne Railway, from its FareHarbor listing.</span></figcaption>')

# 2. Santa Train card (sold out, playbook 9b): numeral that stays true, projected price, returned seats, named ride link
rep('<div class="amx-trip__n"><b>12</b><span>departures left, all full</span></div>', '<div class="amx-trip__n"><b>3</b><span>trains a Santa day</span></div>')
rep('<p class="amx-trip__fare">2026 fares: Coach $38 ages 13 and up, $33 ages 1 to 12. Premium Class (tables for four with hot cocoa and a cookie from Delly Belly bakery in Coopersville) $49 and $47. Wheelchair seat on the tie-down track $47. Under 1 free with no seat of their own.</p>',
    '<p class="amx-trip__fare"><b>$33 to $49</b> projected price (Coach $38 ages 13 and up and $33 ages 1 to 12; Premium Class, at tables for four with hot cocoa and a cookie from Delly Belly bakery in Coopersville, $49 and $47; a wheelchair seat on the tie-down track $47; under 1 free with no seat of their own). Every 2026 seat is sold, so select the button below to check for returned seats.</p>')
rep('<a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/mitrain/items/319552/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="santa">Watch for returned Santa seats<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-link" href="/christmas-train-rides/michigan/santa-train-coopersville">Our Coopersville Santa Train guide</a>',
    f'<a class="amx-btn amx-btn--go" href="{FH.format(319552)}"{A} data-amx-book="santa">Check for returned seats{NT}</a><button type="button" class="amx-btn" data-amx-alert="christmas-2027">Alert me for 2027</button><a class="amx-link" href="{RIDE}">Santa Train in Coopersville: our full guide</a>')
# gift certificate: the item's own commission link
rep(f'<a class="amx-btn" href="{OLD.format(319569)}"{A} data-amx-book="gift">', f'<a class="amx-btn" href="{FH.format(319569)}"{A} data-amx-book="gift">')
# Christmas in July: projected price, the alert first (no 2027 date yet), the calendar second
rep('<p class="amx-trip__fare">2026 fares: $38 ages 13 and up, $33 ages 1 to 12, under 1 free on a lap.</p><div class="amx-trip__act">' + f'<a class="amx-btn" href="{OLD.format(732937)}"{A} data-amx-book="christmas-in-july">Christmas in July calendar{NT}</a><button type="button" class="amx-link" data-amx-alert="christmas-in-july">Email me when the July date posts</button>',
    '<p class="amx-trip__fare"><b>$33 to $38</b> projected price, the 2026 fares ($38 ages 13 and up, $33 ages 1 to 12, under 1 free on a lap). The 2027 date is not on sale yet; select the button below to hear when it is.</p><div class="amx-trip__act">' + f'<button type="button" class="amx-btn" data-amx-alert="christmas-in-july">Alert me for Christmas in July 2027</button><a class="amx-link" href="{FH.format(732937)}"{A} data-amx-book="christmas-in-july">Christmas in July booking calendar{NT}</a>')
# the board scrolls on phones: reachable by keyboard (playbook 9c); the "already ran" times to the mute ink
rep('<div class="amx-tbl cm-board"><table>', '<div class="amx-tbl cm-board" tabindex="0" role="region" aria-label="Santa Train departures, 2026"><table>')
rep('.cm-slot--ran{background:#f8f4ee;color:#9a8f85;', '.cm-slot--ran{background:#f8f4ee;color:#5f554f;')
# axe and target size on the served page (Dec 8 QA): the post's own breadcrumb, the inline alert button, the line sketch
# (the breadcrumb sits in the outer post div, which has no amx-page class)
rep('.rtt-post.rtt-post.amx-page .cm-slot--ran{background:#f8f4ee;color:#5f554f;', '.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page .amx-dos button.amx-link{min-height:24px}.rtt-post.rtt-post.amx-page .cm-slot--ran{background:#f8f4ee;color:#5f554f;')
rep('<figure class="amx-prof cm-line" aria-labelledby="cm-line-c">', '<figure class="amx-prof cm-line" aria-labelledby="cm-line-c" tabindex="0">')
# nearest Christmas trains with seats, each named and linked to its ride page (9b; Hesston checked in FareHarbor Dec 8)
rep('<li><b>Another Santa train this month.</b> Several other Michigan Santa trains, including Owosso, Coldwater and Clinton, were also sold out or nearly so in early December. Every option still running is in <a href="/blog/christmas-train-ride-michigan">our Michigan Christmas train guide</a>',
    '<li><b>Another Santa train this month.</b> The Christmas trains at Owosso, Coldwater and Clinton were sold out too in early December. The nearest Christmas trains still running are in northern Indiana and Flint: <a href="/christmas-train-rides/indiana/santas-candy-cane-express-hesston">Santa&rsquo;s Candy Cane Express at Hesston</a> runs through December 13, the <a href="/christmas-train-rides/indiana/indiana-christmas-train-pleasant-lake">Indiana Christmas Train in Pleasant Lake</a> through December 22, and <a href="/christmas-train-rides/michigan/christmas-at-crossroads-holiday-magic-flint">Christmas at Crossroads in Flint</a>, with the Huckleberry Railroad, on select nights through December 27. Every other option is in <a href="/blog/christmas-train-ride-michigan">our Michigan Christmas train guide</a>')
# the short disclosure (fares and rules sources stay in Sources)
rep('<p class="amx-note">Santa Train and Christmas in July details, fares and rules from the railroad&rsquo;s ride pages, FAQ and FareHarbor listings, checked December 8, 2026.</p></section>', NOTE + '</section>')

# 3. History: the first railroad into Grand Rapids, and the first paying run on July 4, 1990
rep('The first train rolled into Grand Rapids that June and the first into Grand Haven, on the lakeshore, that September.</p>',
    'The first train rolled into Grand Rapids that June and the first into Grand Haven, on the lakeshore, that September.</p><p>It was the first railroad Grand Rapids ever had. The first regularly scheduled passenger train reached the city on July 4, 1858, and for eleven years, until 1869, the Detroit and Milwaukee was its only railroad. The line ran from Detroit to Grand Haven, and from there a steamboat carried travelers across Lake Michigan to Milwaukee, the second half of the railroad&rsquo;s name.</p>')
rep('They incorporated the Coopersville &amp; Marne Railway Company on July 13, 1989 for one purpose: keep those six miles of track.</p>',
    'They incorporated the Coopersville &amp; Marne Railway Company on July 13, 1989 for one purpose: keep those six miles of track. They bought them from the Central Michigan that year, and on July 4, 1990, 132 years to the day after that first scheduled train reached Grand Rapids, the Coopersville &amp; Marne ran its first paying passenger trip between the two towns.</p>')
rep('<dd>Track laid through Marne and Coopersville that summer; first train into Grand Rapids in June, Grand Haven in September.</dd>',
    '<dd>Track laid through Marne and Coopersville that summer; first train into Grand Rapids in June, its first scheduled passenger train on July 4, Grand Haven in September.</dd>')
rep('<dd>Incorporated July 13, 1989 to keep the six miles; later bought the track on from Marne into Grand Rapids.</dd></div></dl>',
    '<dd>Incorporated July 13, 1989 to keep the six miles; later bought the track on from Marne into Grand Rapids.</dd></div><div><dt><b>1990</b><span>First passengers</span></dt><dd>First paying passenger trip from Coopersville to Marne on July 4, 1990.</dd></div></dl>')

# 4. Other trains: projected prices; seasons not on sale get the alert first and the booking calendar second
def trip(old_fare, new_fare, pk, key, old_label, new_label, alert=None, old_alert=None):
    old = old_fare + '<div class="amx-trip__act">' + f'<a class="amx-btn" href="{OLD.format(pk)}"{A} data-amx-book="{key}">{old_label}{NT}</a>' + (old_alert or '')
    new = new_fare + '<div class="amx-trip__act">' + (f'<button type="button" class="amx-btn" data-amx-alert="{key}">{alert}</button><a class="amx-link" href="{FH.format(pk)}"{A} data-amx-book="{key}">{new_label}{NT}</a>' if alert else f'<a class="amx-btn" href="{FH.format(pk)}"{A} data-amx-book="{key}">{new_label}{NT}</a>')
    rep(old, new)
NOT_YET = ' The 2027 dates are not on sale yet; select the button below to hear when they are.</p>'
trip('<p class="amx-trip__fare">2026 fares: Coach $35 ages 13 and up, $30 ages 1 to 12; Premium $45 and $40; wheelchair seat $40; under 1 free.</p>',
     '<p class="amx-trip__fare"><b>$30 to $45</b> projected price, the 2026 fares (Coach $35 ages 13 and up and $30 ages 1 to 12, Premium $45 and $40, wheelchair seat $40, under 1 free).' + NOT_YET,
     332227, 'bunny', 'Bunny Train calendar', 'Bunny Train booking calendar', 'Alert me for the 2027 Bunny Train', '<button type="button" class="amx-link" data-amx-alert="bunny">Email me when Bunny Train tickets open</button>')
trip('<p class="amx-trip__fare">2026 fares: Coach $35 and $30; Premium $45 and $40; wheelchair seat $40; under 1 free on a lap.</p>',
     '<p class="amx-trip__fare"><b>$30 to $45</b> projected price, the 2026 fares (Coach $35 and $30, Premium $45 and $40, wheelchair seat $40, under 1 free on a lap).' + NOT_YET,
     440284, 'robbery', 'Robbery train calendar', 'Great Train Robbery booking calendar', 'Alert me for the 2027 robbery dates', '<button type="button" class="amx-link" data-amx-alert="robbery">Email me when robbery dates post</button>')
trip('<p class="amx-trip__fare">2026 fare: $55, ages 13 and up.</p>',
     '<p class="amx-trip__fare"><b>$55</b> projected price, the 2026 fare, ages 13 and up. The 2027 dates are not on sale yet; the booking calendar below shows them once they post.</p>',
     319559, 'mystery', 'Mystery train calendar', 'Murder Mystery booking calendar')
rep('<p class="amx-trip__fare">2026 Oktoberfest fare: $58, ages 21 and up.</p><div class="amx-trip__act">' + f'<a class="amx-btn" href="{OLD.format(543349)}"{A} data-amx-book="oktoberfest">Oktoberfest calendar{NT}</a><a class="amx-link" href="{OLD.format(438640)}"{A} data-amx-book="rails-ales">Rails, Ales and Wine{NT}</a>',
    '<p class="amx-trip__fare"><b>$58</b> projected price for the Oktoberfest Express, the 2026 fare, ages 21 and up. The 2027 dates are not on sale yet; the booking calendars below show them once they post.</p><div class="amx-trip__act">' + f'<a class="amx-btn" href="{FH.format(543349)}"{A} data-amx-book="oktoberfest">Oktoberfest Express booking calendar{NT}</a><a class="amx-link" href="{FH.format(438640)}"{A} data-amx-book="rails-ales">Rails, Ales and Wine booking calendar{NT}</a>')
# the Pumpkin Train's fare line reads the same as the robbery train's before the edit above, so it is matched with its button
rep('<p class="amx-trip__fare">2026 fares: Coach $35 and $30; Premium $45 and $40; wheelchair seat $40; under 1 free on a lap.</p><div class="amx-trip__act">' + f'<a class="amx-btn" href="{OLD.format(319549)}"{A} data-amx-book="pumpkin">Pumpkin Train calendar{NT}</a><button type="button" class="amx-link" data-amx-alert="pumpkin">Email me when Pumpkin Train tickets open</button>',
    '<p class="amx-trip__fare"><b>$30 to $45</b> projected price, the 2026 fares (Coach $35 and $30, Premium $45 and $40, wheelchair seat $40, under 1 free on a lap).' + NOT_YET + '<div class="amx-trip__act">' + f'<button type="button" class="amx-btn" data-amx-alert="pumpkin">Alert me for the 2027 Pumpkin Train</button><a class="amx-link" href="{FH.format(319549)}"{A} data-amx-book="pumpkin">Pumpkin Train booking calendar{NT}</a>')
rep('</ol><p>A few more fill out the calendar', '</ol>' + NOTE + '<p>A few more fill out the calendar')
rep('<h3 class="amx-h3">Coopersville fares side by side</h3>', '<h3 class="amx-h3" id="fares">Coopersville fares side by side</h3>')
rep('Fares from the railroad&rsquo;s ride pages, checked December 8, 2026; 2027 fares may differ.</p>',
    'Fares from the railroad&rsquo;s ride pages, checked December 8, 2026; 2027 fares may differ. They are projected prices: the booking page has the live ones.</p>')

# 5. FAQ: prices point at the fare table; the Santa Train answer names its ride page
rep('A wheelchair seat on the tie-down track is $47, and babies under 1 ride free without a seat.</p></details>',
    'A wheelchair seat on the tie-down track is $47, and babies under 1 ride free without a seat. Every ride&rsquo;s fares are in the <a href="#fares">fare table</a>.</p></details>')
rep('The 2027 dates were not posted on December 8, 2026.</p></details>',
    'The 2027 dates were not posted on December 8, 2026. The <a href="#fares">fare table</a> has every ride side by side.</p></details>')
rep('with departures at 11 am, 1:30 pm and 4 pm. Each trip is about 90 minutes, from Coopersville to Marne and back.</p></details>',
    f'with departures at 11 am, 1:30 pm and 4 pm. Each trip is about 90 minutes, from Coopersville to Marne and back. Our <a href="{RIDE}">Santa Train in Coopersville</a> guide has the whole season on one page.</p></details>')

# 6. Sources: the history references; the checked date
rep(f'data-ke-skip data-no-rbo>Friends of the Coopersville &amp; Marne Railway on FareHarbor: every ride and the seat calendar{NT}</a></li></ul>',
    f'data-ke-skip data-no-rbo>Friends of the Coopersville &amp; Marne Railway on FareHarbor: every ride and the seat calendar{NT}</a></li><li><a href="https://www.michigan.gov/mdot/-/media/Project/Websites/MDOT/Travel/Mobility/Rail/Michigan-Railroad-History.pdf" target="_blank" rel="noopener">Michigan Department of Transportation: Michigan&rsquo;s Railroad History (PDF){NT}</a></li><li><a href="https://www.historygrandrapids.org/audio/2532/taking-the-train" target="_blank" rel="noopener">Grand Rapids Historical Commission: Taking the Train{NT}</a></li></ul>')
rep('all checked December 8, 2026. First written October 19, 2026 with Wikipedia for background.',
    'all checked December 8, 2026. The first train into Grand Rapids, the only railroad there until 1869, and the 1989 sale and first passenger run of July 4, 1990 come from the Michigan Department of Transportation&rsquo;s railroad history and the Grand Rapids Historical Commission. First written October 19, 2026 with Wikipedia for background.')

# 7. Publish date (playbook step 10)
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08T18:00:00-05:00"', f'"datePublished": "{PUB}", "dateModified": "{PUB}"')

# every remaining FareHarbor calendar link (donation button, structured data offers) to the item's commission link
import re
s, n_cal = re.subn(r'items/(\d+)/calendar/(?:2026/12/)?\?full-items=yes&(amp;)?flow=no&(?:amp;)?asn=fhdn&(?:amp;)?asn-ref=rallytakesthetrain-usd&(?:amp;)?ref=rallytakesthetrain-usd',
    lambda m: 'items/{0}/?asn=fhdn&{1}asn-ref=rallytakesthetrain-usd&{1}ref=rallytakesthetrain-usd&{1}full-items=yes&{1}flow=no'.format(m.group(1), m.group(2) or ''), s)
assert n_cal == 20, n_cal
assert not re.search(r'mitrain/items/\d+/calendar', s), 'calendar links left'
open(os.path.join(HERE, SLUG + '.html'), 'w').write(s)
print(len(src), len(s), hashlib.sha256(src.encode()).hexdigest()[:12], hashlib.sha256(s.encode()).hexdigest()[:12])
