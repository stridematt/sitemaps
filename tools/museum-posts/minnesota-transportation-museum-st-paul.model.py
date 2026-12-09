# Minnesota Transportation Museum guide to the Colebrookdale standard (Dec 9 2026). Every edit is a find and replace on
# the stored post body (minnesota-transportation-museum-st-paul.prev.html) that must match exactly as many times as
# given. Run: python3 tools/museum-posts/minnesota-transportation-museum-st-paul.model.py [publish moment]
# (writes the .html beside it)
#
# Research, December 9 2026: FareHarbor company transportationmuseum, every item's calendar for December 2026 to
# November 2027. Santa's Train Shop (661363) has caboose times on December 12 (from noon), 13 (from 11:30) and 19 and 20
# (from 10:30), every half hour to 3:30 pm with none at 12:30; the sensory friendly day (678451) is Monday, December 21,
# noon to 4 pm. Roundhouse admission (630794) runs Wednesdays and Saturdays; its December dates are only the Wednesdays
# (the Saturdays are Santa's), and the next Saturday with the caboose ride is January 2, 2027. Booking pages read for
# fares: Santa's Train Shop (Dec 19 10:30), the sensory day (Dec 21), admission on a Wednesday (Dec 16: $10.70, $8.56,
# $5.35, family $37.45, "no train rides") and a Saturday (Jan 2: $16.05, $10.70, $5.35, family $42.80, "train ride
# included"). The page had the Wednesday prices for Saturday too; fixed everywhere. No Osceola dates are on sale for
# 2027 yet. History: the Historic American Buildings Survey report on the Jackson Street Shops engine house (HABS
# MN-67-K, 1985, Library of Congress) and the Minnesota SHPO's National Register listings.
import hashlib, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'minnesota-transportation-museum-st-paul'
src = open(os.path.join(here, slug + '.prev.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else '2026-12-09T01:35:00-08:00'   # publish moment, Pacific (step 10)

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:140])
    s = s.replace(old, new)

FH = lambda pk: f"https://fareharbor.com/embeds/book/transportationmuseum/items/{pk}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no"
FHJ = lambda pk: f"https://fareharbor.com/embeds/book/transportationmuseum/items/{pk}/?asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd&full-items=yes&flow=no"
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
def btn(pk, key, text='See live pricing', go=True):
    return f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{text}{SR}</a>'
RIDE = '/christmas-train-rides/minnesota/santas-train-shop-st-paul'
DISC = 'Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.'
P = 'https://www.rallytakesthetrain.com/museums/' + slug
ADDR = '"address": {"@type": "PostalAddress", "streetAddress": "193 Pennsylvania Avenue East", "addressLocality": "St. Paul", "addressRegion": "MN", "postalCode": "55130", "addressCountry": "US"}'

rep('St. Paul, Minnesota &middot; Updated December 8, 2026 &middot;', 'St. Paul, Minnesota &middot; Updated December 9, 2026 &middot;')

# 1. Christmas section ---------------------------------------------------------------------------------------------
# Santa's Train Shop: the date numeral, the December 9 ride times, the projected price, See live pricing, the ride page
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>4</b><span>days left</span></div><div class="amx-trip__b"><h3>Santa&rsquo;s Train Shop and Caboose Rides</h3><p class="amx-trip__k">Saturday and Sunday, December 12 and 13, and December 19 and 20, 2026</p>',
    '<li class="amx-trip amx-trip--xmas" id="ride-santas-train-shop"><div class="amx-trip__n"><b>12</b><span>Dec</span></div><div class="amx-trip__b"><h3>Santa&rsquo;s Train Shop and Caboose Rides</h3><p class="amx-trip__k">Saturdays and Sundays, December 12 and 13 and December 19 and 20, 2026, 10 am to 4 pm</p>')
rep('which is also the way to the caboose and the restrooms.</p><p class="amx-trip__fare">Adults 16 and up $21.40, children 4 to 15 $12.84, family of four $58.85, infants 0 to 3 on a lap free. Ride slots run from 10:30 am to 3:30 pm, and the earliest Sunday ones are already gone.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/transportationmuseum/items/661363/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="santa">Pick a caboose time<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-link" href="/christmas-train-rides/minnesota/santas-train-shop-st-paul">Our Santa&rsquo;s Train Shop guide</a></div>',
    'which is also the way to the caboose and the restrooms.</p><p>Caboose rides leave every half hour from 10:30 am to 3:30 pm, with none at 12:30. On December 9 the booking calendar had rides from noon on Saturday the 12th, from 11:30 am on Sunday the 13th, and from 10:30 am on the 19th and 20th, where the first two rides of the 19th were down to their last places.</p><p class="amx-trip__fare"><b>$12.84 to $58.85</b> projected price: adults 16 and up $21.40, children 4 to 15 $12.84, a family of four bundle $58.85, infants 0 to 3 free on a lap. Select the button below to see live pricing.</p><div class="amx-trip__act">'
    + btn(661363, 'santa') + f'<a class="amx-link" href="{RIDE}">Santa&rsquo;s Train Shop in St. Paul: our full guide</a></div>')
# the sensory friendly day
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>21</b><span>Dec</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-sensory-santa"><div class="amx-trip__n"><b>21</b><span>Dec</span></div>')
rep('<p class="amx-trip__fare">Adults 16 and up $21.40, children 4 to 15 $12.84, toddlers 3 to 5 $10.70, family of four $58.85.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/transportationmuseum/items/678451/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="sensory">Book the sensory day<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    '<p class="amx-trip__fare"><b>$10.70 to $58.85</b> projected price: adults 16 and up $21.40, children 4 to 15 $12.84, toddlers 3 to 5 $10.70, a family of four bundle $58.85, infants free on a lap. Select the button below to see live pricing.</p><div class="amx-trip__act">'
    + btn(678451, 'sensory') + f'<a class="amx-link" href="{RIDE}">Santa&rsquo;s Train Shop in St. Paul: dates and tickets</a></div>')
rep('<p class="amx-note">Dates, ride slots and fares from the museum&rsquo;s Santa pages and its FareHarbor calendar, checked December 8, 2026. December 5 and 6 have passed. Booked online and cannot make it?',
    f'<p class="amx-note">{DISC}</p>\n<p class="amx-note">Dates, ride times and fares from the museum&rsquo;s Santa pages and its FareHarbor calendar and booking pages. Booked online and cannot make it?')

# 2. History: the engine house, from its Historic American Buildings Survey report -----------------------------------
rep('much as railroaders did a century ago.</p>',
    '''much as railroaders did a century ago.</p>
<h3 class="amx-h3">Twenty-five stalls, a mail room and a museum</h3>
<p>The building&rsquo;s report for the Historic American Buildings Survey, written in 1985, fills in the rest. St. Paul issued the permits on October 31, 1906, and the engine house went up the next year to plans by Samuel L. Bartlett: 25 stalls, each 92 feet long, set in a half circle around the turntable, with brick walls on stone foundations and a frame of 10 by 10 inch timber posts. It replaced the shops&rsquo; first roundhouse, built in 1881, which the growing railroad had outgrown. Five stalls were lengthened in the 1920s and again in 1944, and in the 1950s the diesel stalls got ventilating and exhaust systems, so the building shows the change from steam to diesel in its own walls.</p>
<p>In 1958 the railroad moved its locomotive repairs to the Dale Street shops and sold the engine house. Its new owner, George Rutman, ran a steel container business there and leased it to the Post Office, which sorted mail in the stalls. When the survey team measured the building in 1985, the sorting machines were still in many bays, the roof leaked and the paint was peeling; the Minnesota Transportation Museum had just bought it, planning to put it back the way it was built. The report calls the Jackson Street shops the city&rsquo;s oldest known railroad shop complex, and they are on the National Register as the St. Paul, Minneapolis and Manitoba Railway Company Shops Historic District.</p>''')

# 3. Trips: Saturday admission costs more than Wednesday's, because the train ride is in it --------------------------
rep('<p class="amx-trip__fare">Included in admission: adults $10.70, students 6 to 15 $8.56, ages 3 to 5 $5.35, under 3 free.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/transportationmuseum/items/630794/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="admission">Buy roundhouse admission<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    '<p class="amx-trip__fare"><b>$5.35 to $42.80</b> projected price for Saturday admission with the ride: adults 18 and up $16.05, students 6 to 15 $10.70, ages 3 to 5 $5.35, under 3 free, a family of four bundle $42.80. The next Saturday with the ride is January 2, 2027. Select the button below to see live pricing.</p><div class="amx-trip__act">'
    + btn(630794, 'admission') + '</div>')
# Osceola: no 2027 dates on sale yet (playbook 9b: the alert first, the booking calendar second)
rep('<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/transportationmuseum/items/630756/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="marine">See Marine excursion dates<span class="rtt-sr"> (opens in a new tab)</span></a><button type="button" class="amx-btn" data-amx-alert="osceola">Alert me for the 2027 season</button></div>',
    '<p class="amx-trip__fare">No 2027 dates were on sale on December 9. Select the alert button to hear when they are, or the calendar button to see live pricing once they post.</p><div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="osceola">Alert me for the 2027 season</button>'
    + btn(630756, 'marine', 'See the booking calendar', go=False) + '</div>')
rep('<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/transportationmuseum/items/630784/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="ice-cream">Ice Cream Train dates<span class="rtt-sr"> (opens in a new tab)</span></a><button type="button" class="amx-btn" data-amx-alert="pumpkin">Tell me when Pumpkin Express opens</button></div>',
    '<p class="amx-trip__fare"><b>From $42.80</b> projected price for the Pumpkin Express, the 2026 fare. No 2027 dates were on sale on December 9; select the alert button to hear when they are.</p><div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="pumpkin">Tell me when Pumpkin Express opens</button>'
    + btn(630784, 'ice-cream', 'Ice Cream Train calendar', go=False) + '</div>')
rep('Season details from the museum&rsquo;s FAQ, checked December 8, 2026; see our <a href="/blog/halloween-train-ride-minnesota">Minnesota Halloween train guide</a> for more fall rides.</p>',
    f'Season details from the museum&rsquo;s FAQ; see our <a href="/blog/halloween-train-ride-minnesota">Minnesota Halloween train guide</a> for more fall rides. {DISC}</p>')

# 4. Fares: a fare table anchor for the FAQ, and Saturday admission as its own row ------------------------------------
rep('data-teaser="Roundhouse admission is $10.70 for adults, and a family of four pays $37.45 with every fee already included."',
    'data-teaser="Wednesday admission is $10.70 for adults and Saturday, with the caboose ride, $16.05, every fee already included."')
rep('<p>The roundhouse prices tickets by age, and the family bundle covers two adults and two children. Fees are already in these figures.</p>\n<div class="amx-tbl"><table><caption class="rtt-sr">Jackson Street Roundhouse ticket prices, December 2026</caption>',
    '<p>The roundhouse prices tickets by age and by day: Saturday tickets include the caboose ride and cost more than Wednesday&rsquo;s. The family bundle covers two adults and two children, and fees are already in these figures.</p>\n<h3 class="amx-h3" id="fares">Every fare in one table</h3><div class="amx-tbl"><table><caption class="rtt-sr">Jackson Street Roundhouse ticket prices from the museum&rsquo;s FareHarbor booking pages, checked December 9, 2026</caption>')
rep('<tr><th scope="row">Roundhouse admission, Wed or Sat</th><td>$10.70</td><td>$8.56</td><td>$5.35</td><td>$37.45. Adults are 18 and up, kids 6 to 15, under 3 free</td></tr>',
    '<tr><th scope="row">Roundhouse admission, Wednesday (no train)</th><td>$10.70</td><td>$8.56</td><td>$5.35</td><td>$37.45. Adults are 18 and up, kids 6 to 15, under 3 free</td></tr>\n<tr><th scope="row">Roundhouse admission and caboose ride, Saturday</th><td>$16.05</td><td>$10.70</td><td>$5.35</td><td>$42.80. Adults are 18 and up, kids 6 to 15, under 3 free</td></tr>')
rep('<p class="amx-note">Prices from the museum&rsquo;s admission and Santa pages and FareHarbor checkout, checked December 8, 2026. Sales are non-refundable,',
    '<p class="amx-note">Prices from the museum&rsquo;s admission and Santa pages and its FareHarbor booking pages, checked December 9, 2026; the buttons above have the live fares. Sales are non-refundable,')

# 5. Glance panel ----------------------------------------------------------------------------------------------------
rep('<dt>Admission</dt><dd>Adults (18+) $10.70, students 6 to 15 $8.56, ages 3 to 5 $5.35, infants free; family of four $37.45</dd>',
    '<dt>Admission</dt><dd>Wednesdays: adults (18+) $10.70, students 6 to 15 $8.56, ages 3 to 5 $5.35, infants free; family of four $37.45. Saturdays, with the train ride: $16.05, $10.70 and $5.35; family of four $42.80</dd>')
rep('<p class="rtt-mp-checked">Hours and prices as the museum posts them, checked December 8, 2026. Confirm before you go.</p>',
    '<p class="rtt-mp-checked">Hours and prices as the museum posts them and its booking pages show them, checked December 9, 2026. Confirm before you go.</p>')

# 6. FAQ: prices point at the fare table; the Christmas answers name the ride page --------------------------------------
rep('<p>Admission is $10.70 for adults 18 and up, $8.56 for ages 6 to 15, $5.35 for ages 3 to 5, and free under 3. A family of four bundle is $37.45. Santa&rsquo;s Train Shop costs more: $21.40 for adults, $12.84 for children 4 to 15, $58.85 for a family of four.</p>',
    f'<p>On Wednesdays admission is $10.70 for adults 18 and up, $8.56 for ages 6 to 15, $5.35 for ages 3 to 5, and free under 3, with a family of four bundle at $37.45. Saturdays include the caboose ride and cost $16.05, $10.70 and $5.35, with the family bundle at $42.80. Santa&rsquo;s Train Shop costs $21.40 for adults, $12.84 for children 4 to 15 and $58.85 for a family of four. The <a href="#fares">fare table</a> has every ticket, and our <a href="{RIDE}">Santa&rsquo;s Train Shop in St. Paul</a> guide has the Christmas dates.</p>')
rep('"text": "Admission is $10.70 for adults 18 and up, $8.56 for ages 6 to 15, $5.35 for ages 3 to 5, and free under 3. A family of four bundle is $37.45. Santa’s Train Shop costs more: $21.40 for adults, $12.84 for children 4 to 15, $58.85 for a family of four."',
    '"text": "On Wednesdays admission is $10.70 for adults 18 and up, $8.56 for ages 6 to 15, $5.35 for ages 3 to 5, and free under 3, with a family of four bundle at $37.45. Saturdays include the caboose ride and cost $16.05, $10.70 and $5.35, with the family bundle at $42.80. Santa’s Train Shop costs $21.40 for adults, $12.84 for children 4 to 15 and $58.85 for a family of four."')
rep('crafts, story time, a scavenger hunt and a Lego village, with the museum open 10 am to 4 pm.</p>',
    f'crafts, story time, a scavenger hunt and a Lego village, with the museum open 10 am to 4 pm. See our <a href="{RIDE}">Santa&rsquo;s Train Shop in St. Paul</a> guide.</p>')
rep('Tickets match the regular Santa event, plus a $10.70 toddler price for ages 3 to 5.</p>',
    'Tickets match the regular Santa event (see the <a href="#fares">fare table</a>), plus a $10.70 toddler price for ages 3 to 5.</p>')

# 7. Sources, dates, structured data -------------------------------------------------------------------------------
rep('<li><a href="https://en.wikipedia.org/wiki/Minnesota_Transportation_Museum" target="_blank" rel="noopener">Minnesota Transportation Museum on Wikipedia<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul><p>Dates, prices and policies from the museum&rsquo;s own pages and booking calendar, read December 8, 2026; older history also from Wikipedia.</p>',
    '<li><a href="https://en.wikipedia.org/wiki/Minnesota_Transportation_Museum" target="_blank" rel="noopener">Minnesota Transportation Museum on Wikipedia<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://tile.loc.gov/storage-services/master/pnp/habshaer/mn/mn0200/mn0294/data/mn0294data.pdf" target="_blank" rel="noopener">Historic American Buildings Survey: Jackson Street Shops, Engine House, HABS No. MN-67-K (National Park Service, 1985; Library of Congress)<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://mn.gov/admin/shpo/registration/nr-listings/index.jsp?county=Ramsey" target="_blank" rel="noopener">Minnesota State Historic Preservation Office: National Register listings in Ramsey County<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul>'
    '<p>Dates, prices and policies from the museum&rsquo;s own pages, booking calendar and booking pages, read December 8 and 9, 2026; the engine house&rsquo;s history from its Historic American Buildings Survey report; older history of the museum also from Wikipedia.</p>')
# Sources: the FareHarbor line pointed at the company's whole item list without the commission tags
rep('<li><a href="https://fareharbor.com/embeds/book/transportationmuseum/" target="_blank" rel="noopener">Minnesota Transportation Museum on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    f'<li><a href="{FH(661363)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Santa&rsquo;s Train Shop booking calendar and fares on FareHarbor{SR}</a></li>')
rep(', with a train ride on Saturdays. Adults $10.70. Plan ahead."', ', with a train ride on Saturdays. Plan ahead."', 2)
rep('"name": "Admission", "value": "Adults 18+ $10.70, students 6 to 15 $8.56, ages 3 to 5 $5.35, under 3 free, family of four $37.45"}',
    '"name": "Admission", "value": "Wednesdays: adults 18+ $10.70, students 6 to 15 $8.56, ages 3 to 5 $5.35, under 3 free, family of four $37.45. Saturdays with the train ride: $16.05, $10.70, $5.35, family of four $42.80"}')
rep('"offers": {"@type": "AggregateOffer", "priceCurrency": "USD", "lowPrice": 0, "highPrice": 37.45, "url": "https://fareharbor.com/embeds/book/transportationmuseum/items/630794/"}',
    '"offers": {"@type": "AggregateOffer", "priceCurrency": "USD", "lowPrice": 0, "highPrice": 42.8, "url": "https://fareharbor.com/embeds/book/transportationmuseum/items/630794/"}')
# the sensory friendly day is not in Rally's ride data, so the post gives it its own Event (playbook 3c)
rep(f'{{"@type": "TouristTrip", "@id": "{P}#trip-caboose"',
    f'{{"@type": "Event", "@id": "{P}#sensory-santa", "name": "Santa\'s Sensory Friendly Train Shop at Minnesota Transportation Museum", '
    '"description": "A calmer Santa day at the Jackson Street Roundhouse, with lighting and sound turned down for sensory sensitive guests, a Christmas caboose ride, warm drinks, crafts and unhurried time with Santa.", '
    '"startDate": "2026-12-21T12:00:00-06:00", "endDate": "2026-12-21T16:00:00-06:00", "eventStatus": "https://schema.org/EventScheduled", "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode", '
    f'"location": {{"@type": "Place", "name": "Jackson Street Roundhouse", {ADDR}, "geo": {{"@type": "GeoCoordinates", "latitude": 44.96206, "longitude": -93.09484}}}}, '
    f'"organizer": {{"@id": "{P}#operator"}}, "performer": {{"@id": "{P}#operator"}}, "image": "https://cdn.filestackcontent.com/ShC90Z7GQ9GKwvYtw6un", '
    '"offers": ['
    + ', '.join(f'{{"@type": "Offer", "name": "{n}", "price": {p}, "priceCurrency": "USD", "url": "{FHJ(678451)}", "availability": "https://schema.org/InStock", "validThrough": "2026-12-21"}}'
                for n, p in (("Adult 16+", 21.4), ("Child 4 to 15", 12.84), ("Toddler 3 to 5", 10.7), ("Family of 4 Bundle", 58.85)))
    + f']}}, {{"@type": "TouristTrip", "@id": "{P}#trip-caboose"')
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}"')

# contrast: the breadcrumb's current page (axe, as on the Arcade & Attica and Lebanon pages)
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}</style><nav class="rtt-mp-crumb"')

# checks: the structured data still parses; the edits add no dash, exclamation mark or banned word
for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
    import json; json.loads(m.group(1))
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
