PUBLISH_AT = "2026-12-09T10:04:00-08:00"   # the lead sets the real moment, rebuilds and commits right before publishing
# Danbury Railway Museum guide to the Colebrookdale standard (batch 7, museum agent A, Dec 9 2026). Every edit is a find
# and replace on the stored post body (danbury-railway-museum-connecticut.prev.html, taken from the public ?format=json
# item.body stored part) that must match exactly as many times as given.
# Run: python3 tools/museum-posts/danbury-railway-museum-connecticut.model.py [publish moment]
#   (writes the .html beside it)
#
# Research, December 9 2026. FareHarbor: company danburyrail, every item (664694 The First Gift Express, 663722 Santa
# Trains, an older item with no dates, 664948 Pumpkin Patch Trains, 664000 Santa Train Gifts, 664020 Membership). The
# First Gift Express calendar is unchanged from Dec 8: every departure on Dec 12, 13, 19 and 20 sold out; Monday, Dec 21
# open at 2 pm and 3:30 pm (availabilities -89312627 and -89312628), 5 pm and 6:30 pm sold out, no 8 pm. Fares scraped
# from the Dec 21 2 pm book page: Adults (18+) $30, $31.80 with fees; Children (2 to 17) $30, $31.80; Toddlers (under 2)
# free; gift menu $8.99 (sticker pads) to $479.99 (Lionel Polar Express O-gauge set), with a BYOP choice. Pumpkin Patch
# Trains has no 2027 dates and FareHarbor shows no fare, so its card says so and offers the alert.
# Museum pages read Dec 9: Santa Trains, Regular Train Rides, Hours & Admission, Turntable, Union Station, About Us,
# Fairgrounds Pumphouse, NYCS Electrics, Pumpkin Patch Trains (2026: Saturdays Oct 10, 17, 24, 31 and Sundays Oct 11,
# 18, 25, Nov 1; 11 am to 3 pm plus a 6:30 pm Saturday twilight train; a 20-minute round trip; walk-ins welcome; online
# booking closes six hours ahead), Your Hand on the Throttle.
# History: National Register of Historic Places nomination, New Haven Railroad Danbury Turntable (NRIS 05001048,
# listed September 15, 2005; Bruce Clouette for the Connecticut Commission on Culture & Tourism): the only surviving
# intact turntable in Connecticut; the old turntable on Railroad Place was only 48 feet across, for the small 4-4-0
# engines of the 1870s; the New Haven moved freight and repairs to the White Street yards, with a new engine house and
# the present turntable, completed in 1916 (designed and built by Geo. P. Nichols & Bro., fabricated by the American
# Bridge Company, whose dated plate is gone); the yard also had sand and water towers, an ice house, a maintenance of
# way garage, bunkhouses for crews, ash handling and a large machine shop; the engine house had eight stalls, then nine.
# The museum's Turntable page dates the repair facility's start to 1917, so the page now gives both dates.
# Corrections: the Pumpkin Patch card said "10 October days" and that the event "tends to sell out ahead of the month";
# the museum's 2026 page lists eight days and welcomes walk-ins, and FAQ 3 said Pumpkin Patch tickets were sold only
# online. Both fixed. The First Gift Express offer in the structured data pointed at FareHarbor without Rally's tags,
# and the BlogPosting and WebPage images were Rally's book art; both fixed.
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'danbury-railway-museum-connecticut'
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

RIDE = '/christmas-train-rides/connecticut/santa-trains-danbury'
FHQ = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHQJ = FHQ.replace('&amp;', '&')
def fhu(pk): return f'https://fareharbor.com/embeds/book/danburyrail/items/{pk}/{FHQ}'
def fhj(pk): return f'https://fareharbor.com/embeds/book/danburyrail/items/{pk}/{FHQJ}'
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the museum&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
NRHP = 'https://npgallery.nps.gov/NRHP/GetAsset/NRHP/05001048_text'
HERO = 'https://cdn.filestackcontent.com/reiQbHHUQsKj6t29bpmE'

# 1. Header line and lede --------------------------------------------------------------------------------------------
rep('Danbury, Connecticut &middot; Updated December 8, 2026 &middot;', 'Danbury, Connecticut &middot; Updated December 9, 2026 &middot;')
rep('a short Rail Diesel Car ride that ends with Santa handing your child a present; on December 8, 2026 the last open seats were on Monday, December 21.</p>',
    'a short Rail Diesel Car ride that ends with Santa handing your child a present; on December 9, 2026 the only open seats were the 2 pm and 3:30 pm trains on Monday, December 21.</p>')

# 2. Christmas: one trip card with the projected price, See live pricing and the ride page by name --------------------
CARD = ('<ol class="amx-list" role="list">\n'
        '<li class="amx-trip amx-trip--xmas" id="ride-first-gift-express"><div class="amx-trip__n"><b>21</b><span>Dec</span></div><div class="amx-trip__b">'
        '<h3>The First Gift Express</h3>'
        '<p class="amx-trip__k">Saturdays and Sundays, November 28 to December 20, plus Monday, December 21, 2026: 2, 3:30, 5, 6:30 and 8 pm (no 8 pm train on Sundays or December 21)</p>'
        '<p>Boards at Union Station, 120 White Street, where you check in. The weekends sold out; on December 9 the 2 pm and 3:30 pm trains on Monday, December 21 still had seats. '
        'Each child&rsquo;s ticket needs a gift, wrapped and brought from home or chosen from the museum&rsquo;s menu while you book.</p>'
        '<p class="amx-trip__fare"><b>$31.80</b> projected price a seat with fees, the same for adults and children 2 to 17; under 2 ride free, and museum admission is included. '
        'Select the button below to see live pricing.</p>'
        f'<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{fhu(664694)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="gift">See live pricing{SR}</a>'
        f'<a class="amx-link" href="{RIDE}">The First Gift Express in Danbury: our full guide</a></div></div></li>\n'
        '</ol>\n' + DISC + '\n')
rep('<li><b>Cocoa in the yard.</b> Afterward you can wander the railyard with hot chocolate, marshmallows and a fresh baked cookie.</li></ol>\n',
    '<li><b>Cocoa in the yard.</b> Afterward you can wander the railyard with hot chocolate, marshmallows and a fresh baked cookie.</li></ol>\n' + CARD)
rep('Struck times were sold out on the museum&rsquo;s FareHarbor calendar when we checked on December 8, 2026;',
    'Struck times were sold out on the museum&rsquo;s FareHarbor calendar when we checked on December 9, 2026;')
rep('<div class="amx-tbl"><table><caption class="rtt-sr">First Gift Express ticket types, December 2026</caption>',
    '<div class="amx-tbl" id="fares" tabindex="0" role="region" aria-label="First Gift Express fares"><table><caption class="rtt-sr">First Gift Express ticket types, December 2026</caption>')
rep(f'<a class="amx-btn" href="{RIDE}">Our Danbury Santa train guide</a>',
    f'<a class="amx-btn" href="{RIDE}">The First Gift Express in Danbury: dates and tickets</a>')
rep('<p class="amx-note">Schedule, fares and gift prices from the museum&rsquo;s Santa page and its FareHarbor booking page, read December 8, 2026.',
    DISC + '\n<p class="amx-note">Schedule, fares and gift prices from the museum&rsquo;s Santa page and its FareHarbor booking page, read December 9, 2026.')

# 3. History: the National Register's turntable facts, both dates kept and attributed ---------------------------------
rep('<li><b>1917</b><span>The New Haven starts its Danbury engine house and 95-foot turntable.</span></li>',
    '<li><b>1916</b><span>The New Haven&rsquo;s 95-foot turntable is finished (National Register); the museum dates the repair shop&rsquo;s start to 1917.</span></li>')
rep('<li><b>2005</b><span>The turntable joins the National Register.</span></li>',
    '<li><b>2005</b><span>September 15: the turntable joins the National Register.</span></li>')
rep('Its centerpiece arrived in 1917, when the New Haven began a locomotive repair shop at the east end of the yard and reached it with a 95-foot turntable from George P. Nichols &amp; Bro. of Chicago, big enough for all but the railroad&rsquo;s longest R-2 and R-3 Mountain type steam engines.',
    'Its centerpiece came with the New Haven&rsquo;s move of freight and repair work from Railroad Place, where Danbury&rsquo;s old turntable was only 48 feet across, sized for the small steam engines of the 1870s. '
    'At the east end of the White Street yard the railroad built an engine house and a 95-foot turntable designed and built by George P. Nichols &amp; Bro. of Chicago, big enough for all but its longest R-2 and R-3 Mountain type steam engines. '
    'The National Register nomination dates the table to 1916, from a fabricator&rsquo;s plate of the American Bridge Company that has since gone missing; the museum dates the start of the repair shop to 1917. '
    'Around it stood sand and water towers, an ice house, bunkhouses for train crews and a large machine shop.')
rep('The eight-stall wooden roundhouse came down in January 1966.',
    'The wooden roundhouse, eight stalls and later nine, came down in January 1966; when the turntable was nominated in 2005, three of its concrete repair pits were still in use for the museum&rsquo;s cars.')
rep('It was listed on the National Register of Historic Places in 2005 and is described as the only intact railroad turntable in Connecticut.',
    'It was listed on the National Register of Historic Places on September 15, 2005, whose nomination calls it the only surviving intact turntable in Connecticut.')
rep('The Danbury yard\'s 95-foot turntable, put in for the New Haven&rsquo;s 1917 repair shop, is described as the only intact surviving railroad turntable in Connecticut,',
    'The Danbury yard\'s 95-foot turntable, put in for the New Haven&rsquo;s steam engine repair shop, is the only intact surviving railroad turntable in Connecticut, its National Register nomination says,')
rep('<li><b>The turntable</b><span>Built in 1917 by George P. Nichols &amp; Bro. for the New Haven&rsquo;s engine house,',
    '<li><b>The turntable</b><span>Built by George P. Nichols &amp; Bro. of Chicago for the New Haven&rsquo;s engine house (1916 in its National Register nomination, 1917 in the museum&rsquo;s history),')

# 4. Rides all year: price lines, the Pumpkin Patch facts from the museum's 2026 page --------------------------------
rep('Ride tickets are sold only at the front desk, on top of admission, and whether the cab is offered is decided on the day.</p><div class="amx-trip__act">',
    'Ride tickets are sold only at the front desk, on top of admission, and whether the cab is offered is decided on the day.</p>'
    '<p class="amx-trip__fare"><b>$15 to $30</b> projected price a rider with admission: $10 admission for ages 3 and up, plus $5 for a coach or caboose seat or $20 for the cab. '
    'There is no online booking; you pay at the front desk on the day.</p><div class="amx-trip__act">')
rep('<div class="amx-trip__n"><b>10</b><span>October days</span></div><div class="amx-trip__b"><h3>Pumpkin Patch Trains</h3><p class="amx-trip__k">October; the museum sells only event tickets on those days</p>'
    '<p>In October the Railyard Local gives way to The Husking Bee, the train to the museum&rsquo;s pumpkin patch. General admission is not sold during the event, and it tends to sell out ahead of the month, so book online once dates appear. '
    'See <a href="/halloween-train-rides/connecticut">fall and Halloween train rides in Connecticut</a> for more.</p>'
    f'<div class="amx-trip__act"><a class="amx-btn" href="{fhu(664948)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="pumpkin">Pumpkin Patch Trains on FareHarbor{SR}</a><button type="button" class="amx-btn" data-amx-alert="pumpkin-2027">Alert me for fall 2027</button></div>',
    '<div class="amx-trip__n"><b>20</b><span>minute round trip</span></div><div class="amx-trip__b"><h3>Pumpkin Patch Trains</h3><p class="amx-trip__k">Weekends in October; in 2026, October 10 to November 1, 11 am to 3 pm, plus a 6:30 pm Saturday twilight train</p>'
    '<p>In October the Railyard Local gives way to The Husking Bee, a 20-minute round trip to the museum&rsquo;s own patch, where each rider picks a pumpkin and everyone gets apple cider and cookies. '
    'In 2026 the Saturday 11 am trains carried a Storytime Express reading with a book to take home, and the Saturday twilight train added a s&rsquo;mores kit and a campfire in the lantern-lit patch. '
    'General admission is not sold on event days. Online booking closed six hours before each train, and walk-ins were welcome. '
    'See <a href="/halloween-train-rides/connecticut">fall and Halloween train rides in Connecticut</a> for more.</p>'
    '<p class="amx-trip__fare">No 2027 dates or fares are posted yet. The alert sends one email when they are.</p>'
    f'<div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="pumpkin-2027">Alert me for fall 2027</button><a class="amx-link" href="{fhu(664948)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="pumpkin">Pumpkin Patch Trains booking page{SR}</a></div>')
rep('making up your own freight train in the yard under a museum engineer. The GE 44-tonner costs $350 and the ALCO RS-1 $400. Call (203) 778-8337 or write to <a href="mailto:HOTT@danburyrail.org">HOTT@danburyrail.org</a>.</p>',
    'making up your own freight train in the yard under a museum engineer. Call (203) 778-8337 or write to <a href="mailto:HOTT@danburyrail.org">HOTT@danburyrail.org</a> to schedule it with the program coordinator.</p>'
    '<p class="amx-trip__fare"><b>$350 to $400</b> projected price: $350 on the GE 44-tonner, $400 on the ALCO RS-1. Booked by phone or email, not online.</p>')
rep('check the museum&rsquo;s events calendar.</p></section>', 'check the museum&rsquo;s events calendar.</p>\n' + DISC + '</section>')

# 5. Share, checked lines, Sources -------------------------------------------------------------------------------------
rep('Prices and roster from the museum&rsquo;s Hours &amp; Admission and Train Rides pages, read December 8, 2026.',
    'Prices and roster from the museum&rsquo;s Hours &amp; Admission and Train Rides pages, read December 9, 2026.')
rep('<p>Send one link with the open December 21 times, the gift menu and the parking tip.</p>',
    '<p>Send one link with the Santa train times, the gift menu and the parking tip.</p>')
rep('<p class="rtt-mp-checked">Hours, prices and policies as the museum posts them, checked December 8, 2026.',
    '<p class="rtt-mp-checked">Hours, prices and policies as the museum posts them, checked December 9, 2026.')
rep('<li><a href="https://www.danburyrail.org/santa" target="_blank" rel="noopener">Danbury Railway Museum: Santa Trains<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    '<li><a href="https://www.danburyrail.org/santa" target="_blank" rel="noopener">Danbury Railway Museum: Santa Trains<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://www.danburyrail.org/pumpkin" target="_blank" rel="noopener">Danbury Railway Museum: Pumpkin Patch Trains<span class="rtt-sr"> (opens in a new tab)</span></a></li>')
rep('data-ke-skip data-no-rbo>The First Gift Express on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul>',
    'data-ke-skip data-no-rbo>The First Gift Express on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{NRHP}" target="_blank" rel="noopener">National Register of Historic Places: New Haven Railroad Danbury Turntable, nomination (2005)<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul>')
rep('<p>Dates, seat status, fares, gift prices and policies come from the museum&rsquo;s own pages and its FareHarbor booking pages, read December 8, 2026. History is from the museum&rsquo;s About, Union Station, Turntable and Pumphouse pages, with some details first found on Wikipedia.',
    '<p>Dates, seat status, fares, gift prices and policies come from the museum&rsquo;s own pages and its FareHarbor booking pages, read December 9, 2026. History is from the museum&rsquo;s About, Union Station, Turntable and Pumphouse pages and the turntable&rsquo;s National Register nomination, with some details first found on Wikipedia.')

# 6. FAQ (visible answers, then the FAQPage text) -------------------------------------------------------------------
faq(1, f'On December 8 every weekend departure was sold out and only the 2 pm and 3:30 pm trains on December 21 were open. <a href="{RIDE}">Our Danbury Santa train guide</a> has more.</p>',
    f'On December 9 every weekend departure was sold out and only the 2 pm and 3:30 pm trains on December 21 were open. <a href="{RIDE}">The First Gift Express in Danbury: our full guide</a> has every time.</p>')
faq(2, 'which ran from $8.99 to $479.99.</p>', 'which ran from $8.99 to $479.99. The <a href="#fares">fare table</a> has every ticket type.</p>')
faq(3, 'Santa and Pumpkin Patch tickets are sold only online through the museum&rsquo;s FareHarbor booking pages, and Santa bookings close 10 hours before each departure.',
    'Santa tickets are sold only online through the museum&rsquo;s FareHarbor booking page, and bookings close 10 hours before each departure. Pumpkin Patch tickets are booked online too, and in 2026 walk-ins were welcome.')
faq(15, 'It is described as the only intact railroad turntable in Connecticut. The 95-foot table was built for the New Haven&rsquo;s 1917 engine house;',
    'Its National Register nomination calls it the only surviving intact turntable in Connecticut. The 95-foot table was built for the New Haven&rsquo;s Danbury engine house, finished in 1916 by the nomination&rsquo;s date and begun in 1917 by the museum&rsquo;s;')
rep('On December 8 every weekend departure was sold out and only the 2 pm and 3:30 pm trains on December 21 were open. Our Danbury Santa train guide has more."',
    'On December 9 every weekend departure was sold out and only the 2 pm and 3:30 pm trains on December 21 were open. The First Gift Express in Danbury: our full guide has every time."')
rep('which ran from $8.99 to $479.99."', 'which ran from $8.99 to $479.99. The fare table has every ticket type."')
rep('"text": "Santa and Pumpkin Patch tickets are sold only online through the museum’s FareHarbor booking pages, and Santa bookings close 10 hours before each departure.',
    '"text": "Santa tickets are sold only online through the museum’s FareHarbor booking page, and bookings close 10 hours before each departure. Pumpkin Patch tickets are booked online too, and in 2026 walk-ins were welcome.')
rep('"text": "It is described as the only intact railroad turntable in Connecticut. The 95-foot table was built for the New Haven’s 1917 engine house;',
    '"text": "Its National Register nomination calls it the only surviving intact turntable in Connecticut. The 95-foot table was built for the New Haven’s Danbury engine house, finished in 1916 by the nomination’s date and begun in 1917 by the museum’s;')

# 7. Structured data: offers to the items with Rally's tags, publish date, the railroad photo for Rally's book art ----
rep('"url": "https://fareharbor.com/embeds/book/danburyrail/items/664694/calendar/2026/12/", "availability": "https://schema.org/LimitedAvailability"}',
    f'"url": "{fhj(664694)}", "availability": "https://schema.org/LimitedAvailability"}}')
rep('"description": "October trains on The Husking Bee to the museum pumpkin patch; event tickets only, sold online.",',
    '"description": "October weekend trains on The Husking Bee, a 20-minute round trip to the museum pumpkin patch with a pumpkin for each rider, apple cider and cookies; event tickets only, booked online, walk-ins welcome in 2026.",')
rep('"offers": {"@type": "Offer", "url": "https://www.danburyrail.org/pumpkin", "availability": "https://schema.org/PreOrder"}}',
    f'"offers": {{"@type": "Offer", "url": "{fhj(664948)}", "availability": "https://schema.org/PreOrder"}}, "duration": "PT20M"}}')
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"', f'"datePublished": "{PUB}", "dateModified": "{PUB}"')
RALLY = '{"@type": "ImageObject", "url": "https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_1200/Rally_Takes_The_Train_Page_4.png", "width": 1200, "height": 1200, "caption": "Watercolor from Rally Takes the Train: Dad gives Rally the corgi a boost up the big train stairs"}'
PHOTO = f'{{"@type": "ImageObject", "url": "{HERO}", "width": 2560, "height": 1703, "caption": "The First Gift Express in the lit railyard at the Danbury Railway Museum. Photo: Danbury Railway Museum"}}'
rep(f'"primaryImageOfPage": {RALLY}', f'"primaryImageOfPage": {PHOTO}')
rep(f'"image": {RALLY}, "thumbnailUrl": "https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_1200/Rally_Takes_The_Train_Page_4.png"',
    f'"image": {PHOTO}, "thumbnailUrl": "{HERO}"')
# the sold-out chips were faded with opacity (3.8 to 1, axe color-contrast); the mute ink keeps them readable (playbook 9c)
rep('.rtt-post.rtt-post.amx-page .dry-board .dry-gone{opacity:.55;background:transparent;border-style:dashed;cursor:default}',
    '.rtt-post.rtt-post.amx-page .dry-board .dry-gone{background:transparent;border-style:dashed;cursor:default;color:#5f554f!important}.rtt-post.rtt-post.amx-page .dry-board .dry-gone s{color:#5f554f!important}')
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}</style><nav class="rtt-mp-crumb"')

# checks ----------------------------------------------------------------------------------------------------------------
for m in re.finditer(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', s):
    json.loads(m.group(1))
assert 'December 8' not in s, 'a December 8 date is left'
assert 'Rally_Takes_The_Train_Page_' not in s
for u in re.findall(r'https://fareharbor\.com/[^"\s<]*', s):
    assert 'asn-ref=rallytakesthetrain-usd' in u and 'ref=rallytakesthetrain-usd' in u, u
for a in re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', s):
    assert all(x in a for x in ('asn=fhdn', 'asn-ref=rallytakesthetrain-usd', 'ref=rallytakesthetrain-usd', '_blank', 'sponsored')), a[:160]

def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of', '&mdash;', '&ndash;']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest(), len(src))
print('new ', hashlib.sha256(s.encode()).hexdigest(), len(s))
