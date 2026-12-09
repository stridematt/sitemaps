import hashlib
src=open('/tmp/aa/body.html').read(); s=src
def rep(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(c,a[:100]); s=s.replace(a,b)
FH='https://fareharbor.com/embeds/book/arcadeandatticarailroad/items/{}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
# Christmas card: projected price, link names the train
rep('<p class="amx-trip__fare">Adults 13 to 61 $40 &middot; children 2 to 12 $33 &middot; seniors 62 and up and military with ID $38 &middot; under 2 free on a lap</p>',
    '<p class="amx-trip__fare"><b>$33 to $40</b> projected price (adults $40, children 2 to 12 $33, seniors and military $38, under 2 free on a lap). Every 2026 seat is sold, so select the button below to check for returned seats.</p>')
rep('<a class="amx-link" href="/christmas-train-rides/new-york/santas-wonderland-express-arcade">Our Wonderland Express ride page</a>',
    '<a class="amx-link" href="/christmas-train-rides/new-york/santas-wonderland-express-arcade">Santa&#39;s Wonderland Express in Arcade: our full guide</a>')
rep('<a class="amx-link" href="/christmas-train-rides/new-york/polar-express-train-ride-medina">Medina dates and tickets</a>',
    '<a class="amx-link" href="/christmas-train-rides/new-york/polar-express-train-ride-medina">The Polar Express in Medina: dates and tickets</a>')
rep('<a class="amx-link" href="/christmas-train-rides/new-york/santa-express-train-ride-gowanda">Gowanda dates and tickets</a>',
    '<a class="amx-link" href="/christmas-train-rides/new-york/santa-express-train-ride-gowanda">Santa Express in Gowanda: dates and tickets</a>')
# the depot photo now leads the page; the Christmas section shows the snowy yard instead
rep('<img src="https://cdn.filestackcontent.com/resize=width:1200/O4D4K5QySgKhEZ65QRIc" width="1200" height="900" alt="The orange Arcade and Attica depot with a lit Christmas tree and string lights while snow falls at night" loading="lazy" decoding="async"><figcaption>The Arcade station on a Wonderland Express evening. <span>Photo: Arcade &amp; Attica Railroad</span></figcaption>',
    '<img src="https://cdn.filestackcontent.com/resize=width:1200/tdaocsSfRy2418Szobrn" width="1200" height="914" alt="Snow falling at night on the Arcade yard, with Christmas lights along the station and a lit coach waiting on the track" loading="lazy" decoding="async"><figcaption>The Arcade yard on a December night. <span>Photo: Arcade &amp; Attica Railroad</span></figcaption>')
# short disclosure
rep('<p class="amx-note">Dates, times and seat status from the Arcade &amp; Attica FareHarbor calendar; fares and what happens at Curriers from the railroad&rsquo;s Wonderland Express page. Checked December 8, 2026. Booking through our FareHarbor button may earn Rally Takes the Train a small commission from FareHarbor at no cost to you.</p>',
    '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>')
# other rides: projected prices; foliage alert first
rep('<p class="amx-trip__fare">Adults $29 &middot; children 2 to 12 $22 &middot; seniors and military $27</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="opener">Alert me for the 2027 opener</button>',
    '<p class="amx-trip__fare"><b>$22 to $29</b> projected price, the 2026 fares. The 2027 dates are not on sale yet.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="opener">Alert me for the 2027 opener</button>')
rep('<p class="amx-trip__fare">Adults $29 &middot; seniors and military $27</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="'+FH.format(283222)+'" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="foliage">Foliage calendar<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    '<p class="amx-trip__fare"><b>$27 to $29</b> projected price, the 2026 fares. The 2027 foliage dates are not on sale yet; select the button below to hear when they are.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="foliage">Alert me for 2027 foliage</button><a class="amx-link" href="'+FH.format(283222)+'" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="foliage">Fall Foliage booking calendar<span class="rtt-sr"> (opens in a new tab)</span></a></div>')
rep('<h3 class="amx-h3">Seat prices ride by ride</h3>','<h3 class="amx-h3" id="fares">Seat prices ride by ride</h3>')
rep('<p class="amx-note">Military fares need a valid ID at pickup. Groups of 20 or more get $2 off each ticket on regular rides (not special events) by calling (585) 492-3100. Gift cards in any amount work on every ride. Fares from aarailroad.com ride pages, checked December 8, 2026.</p>',
    '<p class="amx-note">Fares from the railroad&rsquo;s ride pages, checked December 8, 2026. They are projected prices: the booking page has the live ones.</p>')
rep('<li><b>Need a bed or a meal?</b>',
    '<li><b>Ask about discounts.</b> Military fares need a valid ID at pickup. Groups of 20 or more get $2 off each ticket on regular rides (not special events) by calling (585) 492-3100, and gift cards in any amount work on every ride.</li><li><b>Need a bed or a meal?</b>')
rep('Cocoa, cookies and chili at the North Pole cost extra.</p></details>', 'Cocoa, cookies and chili at the North Pole cost extra. Every ride&rsquo;s fares are in the <a href="#fares">fare table</a>.</p></details>')
rep('and the Murder Mystery Dinner Train starts at $78.</p></details>', 'and the Murder Mystery Dinner Train starts at $78. The <a href="#fares">fare table</a> has every ride side by side.</p></details>')
# contrast and keyboard access (axe, Dec 9)
rep('.amx-tbl--times td.amx-tm s{color:#8a7f75;text-decoration-thickness:2px}\n.amx-tbl--times .aax-none{color:#a99f96;font-weight:600}',
    '.amx-tbl--times td.amx-tm s{color:#5f554f;text-decoration-thickness:2px}\n.amx-tbl--times .aax-none{color:#6b625b;font-weight:600}\n.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}')
rep('<div class="amx-tbl amx-tbl--times"><table>', '<div class="amx-tbl amx-tbl--times" tabindex="0" role="region" aria-label="Wonderland Express departures, 2026"><table>')
open('/tmp/aa/work/new.html','w').write(s)
print(len(src),len(s))
