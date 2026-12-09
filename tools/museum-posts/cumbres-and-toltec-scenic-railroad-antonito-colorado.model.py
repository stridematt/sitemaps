PUBLISH_AT = "2026-12-09T12:00:00-08:00"   # the lead sets the real moment, rebuilds and commits right before publishing
# Cumbres & Toltec Scenic Railroad (Antonito) guide to the Colebrookdale standard (batch 8, museum agent J, Dec 9 2026).
# Every edit is a find and replace on the stored post body (cumbres-and-toltec-scenic-railroad-antonito-colorado.prev.html,
# the public ?format=json item.body stored part) that must match exactly as many times as given; the post's JSON-LD is
# edited as data and written back with json.dumps(ensure_ascii=False), which reproduces the stored block byte for byte
# when nothing changes.
# Run: python3 tools/museum-posts/cumbres-and-toltec-scenic-railroad-antonito-colorado.model.py [publish moment]
#   (writes the .html beside it)
#
# Research, December 9 2026. FareHarbor: company cumbrestoltec, every item. The Antonito Christmas train is Antonito
# Santa's Holiday Express, Coach 581334 and Deluxe 756341 (the Chama one, 580730 and 756335, ran December 5 and 6 and
# belongs to the Chama, New Mexico guide). Calendar, December 9: Coach sells all six departures (Saturday Dec 12 at 1, 3
# and 5 pm; Sunday Dec 13 at 10 am, 1 and 3 pm); Deluxe is sold out on all three Saturday trains and on Sunday at 3 pm,
# with seats on Sunday at 10 am and 1 pm (same as the post's Dec 8 board). Fares from the book pages, fees included:
# Coach $26.40 adults 11+, $15.84 children 2 to 10 (Dec 12, 1 pm); Deluxe $52.80 and $36.96 (Dec 13, 10 am); under 2
# free; FareHarbor marks all sales on the holiday trains final. 2027 (May 29, coach): Antonito Limited 512948 $111.87 /
# $50.85 (6 to 10) / $33.90 (2 to 5); All Aboard Antonito Train then Bus 512482 and Bus then Train 512398 $152.55 /
# $96.05 / $50.85 (list prices $99 / $45 / $30 and $135 / $85 / $45 plus the 7% preservation fee and booking fees).
# The Cumbres Express from the summit books through a FareHarbor flow with no public item, so it keeps the railroad's
# own Cumbres page. History: cumbrestoltec.com History (1880 San Juan Extension; the 1893 silver crash; 1969 ICC
# abandonment ending steam in general freight service in the U.S.; most track dismantled; 1970 purchase by both states
# for $547,120 with nine engines, 130+ cars and the Chama yard), About (11 state line crossings, 10Best 2016, 2019 and
# 2020, NHL 2012, the commission authorized by Congress in 1974), USA Today page (2026 10Best winner too), home page
# ("the longest, the highest and most authentic steam railroad in North America", which replaces an unsourced "travel
# guides" line); National Register nomination (Form 10-300, nominated April 28, 1972, entered February 16, 1973): built
# "by men using black powder, mules and dump carts"; "much the same today as it was in 1880 ... except for the size of
# the locomotives and the weight of the rail" (replaces an unsourced "travel writers" line); for half a century the
# railroad was the region's only long-distance transport, its only source of consumer goods and of news.
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'cumbres-and-toltec-scenic-railroad-antonito-colorado'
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

RIDE = '/christmas-train-rides/colorado/santas-holiday-express-antonito'
FHQ = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHQJ = FHQ.replace('&amp;', '&')
CO = 'cumbrestoltec'
def fhu(pk): return f'https://fareharbor.com/embeds/book/{CO}/items/{pk}/{FHQ}'
def btn(pk, key, label, go=False):
    return (f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{fhu(pk)}" target="_blank" rel="noopener sponsored" '
            f'data-ke-skip data-no-rbo data-amx-book="{key}">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>')
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
NRHP = 'https://npgallery.nps.gov/GetAsset/d81d804d-9edc-4df0-971d-389d181359e2'
ABOUT = 'https://cumbrestoltec.com/about-us/'
TENBEST = 'https://cumbrestoltec.com/usa-today/'
HOME = 'https://cumbrestoltec.com/'
HERO = 'https://cdn.filestackcontent.com/THWKPvlSFeLpHIavknew'
HERO_CAP = 'No. 463 dressed for Santa’s Holiday Express. Photo: Cumbres & Toltec Scenic Railroad'
def ext(url, name):
    return f'<li><a href="{url}" target="_blank" rel="noopener">{name}<span class="rtt-sr"> (opens in a new tab)</span></a></li>'

# 1. Header line, glance panel -----------------------------------------------------------------------------------------
rep('Antonito, Colorado &middot; Updated December 8, 2026 &middot;', 'Antonito, Colorado &middot; Updated December 9, 2026 &middot;')
rep('<dt>Seasonal events</dt><dd>Santa&rsquo;s Holiday Express (Antonito December 12 and 13, Chama December 5 and 6, 2026),',
    f'<dt>Seasonal events</dt><dd><a href="{RIDE}">Santa&rsquo;s Holiday Express in Antonito</a> December 12 and 13, 2026 (Chama&rsquo;s ran December 5 and 6),')

# 2. Christmas section: a date numeral, the projected price, one button per FareHarbor item, the train-named ride page
#    link, the two-sentence disclosure ------------------------------------------------------------------------------
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>6</b><span>trains</span></div><div class="amx-trip__b"><h3>Santa&rsquo;s Holiday Express, Antonito</h3>',
    f'<li class="amx-trip amx-trip--xmas" id="ride-antonito-santa"><div class="amx-trip__n"><b>12</b><span>Dec</span></div><div class="amx-trip__b"><h3><a href="{RIDE}">Santa&rsquo;s Holiday Express</a>, Antonito</h3>')
rep('so bring something for the box.</p><p class="amx-trip__fare">Coach $25 adults 11 and up, $15 ages 2 to 10. Deluxe $50 adults, $35 children. Under 2 ride free on a lap. FareHarbor adds its fees at checkout.</p>',
    'so bring something for the box. FareHarbor lists every sale on the holiday trains as final, with no refunds.</p>'
    '<p class="amx-trip__fare"><b>$15.84 to $52.80</b> projected price: Coach $26.40 for adults 11 and up and $15.84 for ages 2 to 10, Deluxe $52.80 and $36.96, with fees, as FareHarbor totals them (the railroad lists $25, $15, $50 and $35). Under 2 ride free on a lap. Select a button below to see live pricing.</p>')
rep('<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/cumbrestoltec/items/581334/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="santa">Book a Coach seat<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-btn" href="https://fareharbor.com/embeds/book/cumbrestoltec/items/756341/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="santad">Deluxe seats<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-btn" href="/christmas-train-rides/colorado/santas-holiday-express-antonito">Our Antonito Santa train guide</a></div>',
    '<div class="amx-trip__act">' + btn(581334, 'santa', 'Coach', True) + btn(756341, 'santad', 'Deluxe')
    + f'<a class="amx-link" href="{RIDE}">Santa&rsquo;s Holiday Express in Antonito: our full guide</a></div>')
rep('<p>This is what the railroad&rsquo;s booking calendar showed on the evening of December 8, 2026: Coach had seats on all six trains, while Deluxe was gone for all of Saturday and for Sunday at 3 pm, leaving 2 Deluxe departures. Tap a time to open that train.</p>',
    '<p>This is what the railroad&rsquo;s booking calendar showed on December 9, 2026: Coach was selling all six trains, while Deluxe was sold out for all of Saturday and for Sunday at 3 pm. Tap a time to open that train.</p>')
rep('<p>The New Mexico end ran its own Santa&rsquo;s Holiday Express from Chama to Dalton on December 5 and 6, so Antonito is the last Santa train on this railroad in 2026.',
    '<p>The New Mexico end ran its own Santa&rsquo;s Holiday Express at Chama on December 5 and 6 (after weather damage, on a short route through the Chama rail yard instead of out to Dalton), so Antonito is the last Santa train on this railroad in 2026.')
rep('<p class="amx-note">Dates, times, inclusions and fares from the railroad&rsquo;s Antonito Santa&rsquo;s Holiday Express page; seat status from its FareHarbor booking calendar; both read December 8, 2026. Booking buttons open the railroad&rsquo;s own FareHarbor checkout, and Rally earns a small commission at no cost to you.</p></section>',
    f'<p class="amx-note">Dates, times and inclusions from the railroad&rsquo;s Antonito Santa&rsquo;s Holiday Express page, read December 8, 2026; seat status, fares and the sales policy from its FareHarbor booking pages, read December 9, 2026. Every date is also in our <a href="{RIDE}">Santa&rsquo;s Holiday Express in Antonito guide</a>.</p>' + DISC + '</section>')

# 3. History: the 1972 National Register nomination replaces the unsourced "travel writers" line; the railroad's own
#    claim replaces "travel guides"; how it was built and what it meant to the towns; 2026's 10Best award -------------
rep('data-teaser="The 1893 silver crash meant this line was never widened, which is why it still runs on three-foot gauge."',
    'data-teaser="Built with black powder and mules in 1880, never widened after the silver crash, and saved by two states the year after steam freight ended."')
rep('Being left alone is what saved it. Travel writers still note that the track, trestles and buildings look much as they did in the first half of the twentieth century.</p>',
    'Being left alone is what saved it. When the line was nominated to the National Register of Historic Places in 1972, the nomination found its physical appearance &ldquo;much the same today as it was in 1880, when the line was built, except for the size of the locomotives and the weight of the rail.&rdquo;</p>\n'
    '<h3 class="amx-h3">Black powder, mules and dump carts</h3>\n'
    '<p>The same nomination describes how the line was made: surveyed through high passes and deep canyons and &ldquo;laid out and constructed by men using black powder, mules and dump carts.&rdquo; For probably half a century, it says, the railroad was the only way to travel any distance in this corner of northern New Mexico and southwestern Colorado, the only source of store goods and the only source of news from &ldquo;the world outside.&rdquo; Trains brought settlers in and carried out lumber, wheat, beans, cattle, sheep and ore.</p>\n'
    '<p>In 1969 the Interstate Commerce Commission let the Rio Grande abandon its last narrow gauge main line, which ended the last use of steam locomotives in general freight service in the United States, and most of that track was dismantled soon after. Preservationists and local civic leaders saved the most scenic stretch: in 1970 Colorado and New Mexico bought the 64 miles from Antonito to Chama together, and the Cumbres &amp; Toltec carried its first tourists the next year.</p>')
rep('<li><b>1971</b><span>The Cumbres &amp; Toltec starts carrying tourists.</span></li>',
    '<li><b>1971</b><span>The Cumbres &amp; Toltec starts carrying tourists.</span></li>\n'
    '<li><b>1973</b><span>The line is entered on the National Register of Historic Places, from a nomination written in 1972.</span></li>')
rep('<li><b>2026</b><span>Lunch at Osier is taken over by From the Wagon,',
    '<li><b>2026</b><span>USA Today 10Best readers name it the best scenic train ride a fourth time. Lunch at Osier is taken over by From the Wagon,')
rep('Travel guides call it the highest and longest coal-fired, steam-operated narrow gauge railroad in America, and the railroad says Cumbres Pass, at 10,015 feet, is the highest pass reached by rail in the United States.</p>',
    'The railroad calls itself the longest, the highest and most authentic steam railroad in North America, and says Cumbres Pass, at 10,015 feet, is the highest pass reached by rail in the United States.</p>')
rep('History from the railroad&rsquo;s Cumbres &amp; Toltec History, Locomotives and Equipment, Dining and FAQ pages on cumbrestoltec.com, read December 8, 2026, and the facts on our earlier version of this page.',
    'History from the railroad&rsquo;s Cumbres &amp; Toltec History, About, USA Today and home pages, read December 9, 2026, and its Locomotives and Equipment, Dining and FAQ pages, read December 8; the building of the line, its place in the region and its 1972 condition from the National Register of Historic Places nomination for the Cumbres and Toltec Scenic Railroad (National Park Service).')
rep('Congress\'s approval in 1974. Travel guides describe it as the highest and longest coal-fired, steam-operated narrow gauge railroad in America.</p>',
    'Congress\'s approval in 1974. The railroad calls itself the longest, the highest and most authentic steam railroad in North America.</p>')

# 4. The other trips: a projected price line and See live pricing on every card, the disclosure ------------------------
rep('<p class="amx-trip__fare">Coach 2027: adults 11 and up $99, ages 6 to 10 $45, ages 2 to 5 $30, under 2 free. Deluxe, Parlor and Parlor Observation cost more.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/cumbrestoltec/items/512948/calendar/2027/05/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="lim">Antonito Limited dates<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    '<p class="amx-trip__fare"><b>$33.90 to $111.87</b> projected price in Coach for 2027: $111.87 for adults 11 and up, $50.85 for ages 6 to 10 and $33.90 for ages 2 to 5, with the 7% preservation fee and booking fees, as FareHarbor totals them (list prices $99, $45 and $30). Under 2 free. Deluxe, Parlor and Parlor Observation cost more. Select the button below to see live pricing.</p>'
    '<div class="amx-trip__act">' + btn(512948, 'lim', 'See live pricing', True) + '</div>')
rep('<p class="amx-trip__fare">Coach 2027 (Train then Bus): adults $135, ages 6 to 10 $85, ages 2 to 5 $45.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/cumbrestoltec/items/512482/calendar/2027/05/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="aat">Train then Bus<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-btn" href="https://fareharbor.com/embeds/book/cumbrestoltec/items/512398/calendar/2027/05/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="aab">Bus then Train<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    '<p class="amx-trip__fare"><b>$50.85 to $152.55</b> projected price in Coach for 2027, either direction: $152.55 for adults 11 and up, $96.05 for ages 6 to 10 and $50.85 for ages 2 to 5, with the 7% preservation fee and booking fees, as FareHarbor totals them (list prices $135, $85 and $45). Under 2 free. Select a button below to see live pricing.</p>'
    '<div class="amx-trip__act">' + btn(512482, 'aat', 'Train then Bus', True) + btn(512398, 'aab', 'Bus then Train') + '</div>')
rep('<div class="amx-trip__act"><a class="amx-btn" href="tel:+18882862737">Call 1-888-286-2737</a></div>',
    '<p class="amx-trip__fare">These two are not sold online; call the railroad for dates and fares.</p><div class="amx-trip__act"><a class="amx-btn" href="tel:+18882862737">Call 1-888-286-2737</a></div>')
rep('It starts at the pass itself, not at the Antonito depot.</p><div class="amx-trip__act"><a class="amx-btn" href="https://cumbrestoltec.com/cumbres-co/" target="_blank" rel="noopener">Cumbres departures<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    'It starts at the pass itself, 35.5 miles from the Antonito depot, as the railroad gives it, and lunch at Osier is included.</p><p class="amx-trip__fare">Fares show on the railroad&rsquo;s own booking calendar for the Cumbres Express, linked from its Cumbres page.</p><div class="amx-trip__act"><a class="amx-btn" href="https://cumbrestoltec.com/cumbres-co/" target="_blank" rel="noopener">Cumbres departures<span class="rtt-sr"> (opens in a new tab)</span></a></div>')
rep('<p class="amx-note">Itineraries and times from the railroad&rsquo;s Antonito and Excursions pages and FareHarbor trip descriptions; 2027 dates from its FareHarbor calendar; coach fares from FareHarbor checkout for May 29, 2027; menu from the Dining page; all read December 8, 2026.</p></section>',
    '<p class="amx-note">Itineraries and times from the railroad&rsquo;s Antonito, Cumbres and Excursions pages and FareHarbor trip descriptions, and the menu from the Dining page, read December 8, 2026; 2027 dates from its FareHarbor calendar and coach fares from FareHarbor checkout for May 29, 2027, read December 9, 2026.</p>' + DISC + '</section>')

# 5. Fares table: #fares, FareHarbor's fee-included totals beside the list prices -----------------------------------
rep('<div class="amx-tbl"><table><caption class="rtt-sr">Cumbres &amp; Toltec fares from Antonito as shown at FareHarbor checkout and on cumbrestoltec.com, read December 8, 2026</caption>',
    '<div class="amx-tbl" id="fares" role="region" aria-label="Cumbres &amp; Toltec fares from Antonito" tabindex="0"><table><caption class="rtt-sr">Cumbres &amp; Toltec fares from Antonito as FareHarbor totals them with fees, read December 9, 2026</caption>')
rep('<tr><th scope="row">Antonito Limited, Coach</th><td>$99</td><td>$45</td><td>$30</td><td>2027; 10 am to about 4:55 pm</td></tr><tr><th scope="row">All Aboard Antonito, Coach</th><td>$135</td><td>$85</td><td>$45</td><td>Train then Bus, 2027</td></tr><tr><th scope="row">Santa Express, Coach</th><td>$25</td><td>$15</td><td>$15</td><td>Child fare covers ages 2 to 10</td></tr><tr><th scope="row">Santa Express, Deluxe</th><td>$50</td><td>$35</td><td>$35</td><td>One drink ticket each</td></tr>',
    '<tr><th scope="row">Antonito Limited, Coach</th><td>$111.87</td><td>$50.85</td><td>$33.90</td><td>2027; list prices $99, $45, $30</td></tr>'
    '<tr><th scope="row">All Aboard Antonito, Coach</th><td>$152.55</td><td>$96.05</td><td>$50.85</td><td>Either direction, 2027; list prices $135, $85, $45</td></tr>'
    '<tr><th scope="row">Santa&rsquo;s Holiday Express, Coach</th><td>$26.40</td><td>$15.84</td><td>$15.84</td><td>Child fare covers ages 2 to 10; list prices $25, $15</td></tr>'
    '<tr><th scope="row">Santa&rsquo;s Holiday Express, Deluxe</th><td>$52.80</td><td>$36.96</td><td>$36.96</td><td>One drink ticket each; list prices $50, $35</td></tr>')
rep('<p class="amx-note">Fares from FareHarbor checkout (2027 Antonito Limited and All Aboard Antonito, coach, May 29, 2027) and the railroad&rsquo;s Santa page; policies from its FAQ, Class of Service and Specials and Discounts pages; all read December 8, 2026.',
    f'<p class="amx-note">Fares from FareHarbor checkout (2027 Antonito Limited and All Aboard Antonito, coach, May 29, 2027; Santa&rsquo;s Holiday Express, December 12 and 13, 2026), read December 9, 2026, and list prices from the railroad&rsquo;s Santa page; policies from its FAQ, Class of Service and Specials and Discounts pages, read December 8, 2026. Every Santa date and time is in our <a href="{RIDE}">Santa&rsquo;s Holiday Express in Antonito guide</a>.')

# 6. FAQ ----------------------------------------------------------------------------------------------------------------
faq(1, 'Santa\'s Holiday Express leaves the Antonito depot', f'<a href="{RIDE}">Santa\'s Holiday Express</a> leaves the Antonito depot')
faq(2, 'Coach is $25 for ages 11 and up and $15 for ages 2 to 10; Deluxe is $50 and $35 and adds upgraded seating and one drink ticket. Under 2 ride free on a lap. On December 8 coach had seats on every train, while Deluxe was left only on Sunday at 10 am and 1 pm.</p>',
    'Coach is $26.40 for ages 11 and up and $15.84 for ages 2 to 10 with fees, as FareHarbor totals them ($25 and $15 before fees); Deluxe is $52.80 and $36.96 ($50 and $35) and adds upgraded seating and one drink ticket. Under 2 ride free on a lap. On December 9 Coach was selling every train, while Deluxe had seats only on Sunday at 10 am and 1 pm. All sales on the holiday trains are final. See the <a href="#fares">fare table</a>.</p>')
faq(5, 'For 2027, a coach seat on the Antonito Limited is $99 for adults 11 and up, $45 for ages 6 to 10 and $30 for ages 2 to 5; All Aboard Antonito is $135, $85 and $45. A 7% preservation fee and booking fees are added, and Deluxe and Parlor cars cost more. Lunch at Osier is included.</p>',
    'For 2027, a coach seat on the Antonito Limited lists at $99 for adults 11 and up, $45 for ages 6 to 10 and $30 for ages 2 to 5; All Aboard Antonito is $135, $85 and $45. With the 7% preservation fee and booking fees FareHarbor totals them at $111.87, $50.85 and $33.90, and $152.55, $96.05 and $50.85. Deluxe and Parlor cars cost more. Lunch at Osier is included. The <a href="#fares">fare table</a> has every train.</p>')
faq(18, 'The 7% preservation fee is never refunded.</p>', 'The 7% preservation fee is never refunded, and FareHarbor lists every sale on the December holiday trains as final.</p>')
faq(21, 'USA Today 10Best readers voted it the top scenic train ride in 2016, 2019 and 2020, and its FareHarbor booking page showed 4.8 stars from 807 Google reviews on December 8, 2026. Riders praise the canyon views, the slow pace for spotting wildlife and aspens, the open gondola and the lunch at Osier.</p>',
    'USA Today 10Best readers voted it the top scenic train ride in 2016, 2019, 2020 and again in 2026, and its FareHarbor booking page showed 4.8 stars from 807 Google reviews on December 9, 2026. The railroad&rsquo;s own reasons to ride are the views no road reaches, the slow pace for spotting aspens and wildlife, the open gondola and the hot lunch at Osier.</p>')

# 7. Sources --------------------------------------------------------------------------------------------------------------
rep('<li><a href="https://cumbrestoltec.com/cumbres-toltec-history/" target="_blank" rel="noopener">Cumbres &amp; Toltec Scenic Railroad: History<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    '<li><a href="https://cumbrestoltec.com/cumbres-toltec-history/" target="_blank" rel="noopener">Cumbres &amp; Toltec Scenic Railroad: History<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    + ext(ABOUT, 'Cumbres &amp; Toltec Scenic Railroad: About') + ext(TENBEST, 'Cumbres &amp; Toltec Scenic Railroad: Voted #1 Scenic Train Ride by USA TODAY 10Best')
    + ext(NRHP, 'National Park Service: National Register of Historic Places nomination, Cumbres and Toltec Scenic Railroad (1972)'))
rep('<li>Cumbres &amp; Toltec Scenic Railroad booking calendar and checkout on FareHarbor (seat status, 2027 dates and coach fares), read December 8, 2026</li>',
    '<li>Cumbres &amp; Toltec Scenic Railroad booking calendar and checkout on FareHarbor (seat status, 2027 dates, Santa and coach fares, sales policy), read December 9, 2026</li>')
rep('<p>Dates, times, fares, policies and history come from the railroad&rsquo;s own website and booking system, read December 8, 2026, with history facts carried over from our earlier version of this page.',
    '<p>Dates, times, fares, policies and history come from the railroad&rsquo;s own website and booking system, read December 8 and 9, 2026, and the line&rsquo;s National Register of Historic Places nomination.')

# 8. Breadcrumb contrast and 24px buttons (playbook 9c, 9g) --------------------------------------------------------------
rep('border:1px dashed rgba(35,28,25,.3);color:rgba(35,28,25,.6)}', 'border:1px dashed rgba(35,28,25,.3);color:#5f554f}')  # struck sold times were 4.43 to 1 (axe)
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}</style><nav class="rtt-mp-crumb"')

# 9. Structured data, edited as data ---------------------------------------------------------------------------------
m = re.search(r'(<script type="application/ld\+json">)([\s\S]*?)(</script>)', s)
assert len(re.findall(r'<script type="application/ld\+json"', s)) == 1
raw = m.group(2); d = json.loads(raw)
assert json.dumps(d, ensure_ascii=False) == raw
G = {n['@id'].split('#')[-1] if '#' in n.get('@id', '') else n.get('@type'): n for n in d['@graph']}
img = {"@type": "ImageObject", "url": HERO, "width": 2560, "height": 1588, "caption": HERO_CAP}
wp = G['WebPage']
wp['datePublished'] = PUB; wp['dateModified'] = PUB; wp['lastReviewed'] = '2026-12-09'; wp['primaryImageOfPage'] = img
bp = G['post']
bp['datePublished'] = PUB; bp['dateModified'] = PUB; bp['image'] = img; bp['thumbnailUrl'] = HERO
bp['citation'] += [{"@type": "WebPage", "name": "Cumbres & Toltec Scenic Railroad: History", "url": "https://cumbrestoltec.com/cumbres-toltec-history/"},
                   {"@type": "WebPage", "name": "Cumbres & Toltec Scenic Railroad: About", "url": ABOUT},
                   {"@type": "WebPage", "name": "National Register of Historic Places nomination: Cumbres and Toltec Scenic Railroad (1972)", "url": NRHP}]
for n in d['@graph']:
    offs = n.get('offers')
    for o in (offs if isinstance(offs, list) else []):
        u = o.get('url', '')
        if u.startswith('https://fareharbor.com/'):
            o['url'] = u.split('?')[0] + FHQJ
santa = G['trip-santa']
assert [o['price'] for o in santa['offers']] == [25, 15, 50, 35]
for o, p in zip(santa['offers'], (26.40, 15.84, 52.80, 36.96)):
    o['price'] = p; o['name'] += ', fees included'
santa['url'] = 'https://www.rallytakesthetrain.com' + RIDE
santa['description'] = santa['description'].replace('December 12 and 13, 2026; six departures.', 'Saturday, December 12, 2026 at 1, 3 and 5 pm and Sunday, December 13 at 10 am, 1 and 3 pm. All sales are final.')
lim = G['trip-antonito-limited']
assert [o['price'] for o in lim['offers']] == [99, 45, 30]
for o, p in zip(lim['offers'], (111.87, 50.85, 33.90)):
    o['price'] = p; o['name'] += ', fees included'
aa = G['trip-all-aboard-antonito']
assert [o['price'] for o in aa['offers']] == [135, 85, 45]
for o, p in zip(aa['offers'], (152.55, 96.05, 50.85)):
    o['price'] = p; o['name'] += ', fees included'
fq = G['faq']
FA = {
 1: None,
 2: 'Coach is $26.40 for ages 11 and up and $15.84 for ages 2 to 10 with fees, as FareHarbor totals them ($25 and $15 before fees); Deluxe is $52.80 and $36.96 ($50 and $35) and adds upgraded seating and one drink ticket. Under 2 ride free on a lap. On December 9 Coach was selling every train, while Deluxe had seats only on Sunday at 10 am and 1 pm. All sales on the holiday trains are final. See the fare table.',
 5: 'For 2027, a coach seat on the Antonito Limited lists at $99 for adults 11 and up, $45 for ages 6 to 10 and $30 for ages 2 to 5; All Aboard Antonito is $135, $85 and $45. With the 7% preservation fee and booking fees FareHarbor totals them at $111.87, $50.85 and $33.90, and $152.55, $96.05 and $50.85. Deluxe and Parlor cars cost more. Lunch at Osier is included. The fare table has every train.',
 21: 'USA Today 10Best readers voted it the top scenic train ride in 2016, 2019, 2020 and again in 2026, and its FareHarbor booking page showed 4.8 stars from 807 Google reviews on December 9, 2026. The railroad’s own reasons to ride are the views no road reaches, the slow pace for spotting aspens and wildlife, the open gondola and the hot lunch at Osier.',
}
q18 = fq['mainEntity'][17]['acceptedAnswer']
assert q18['text'].endswith('The 7% preservation fee is never refunded.')
q18['text'] = q18['text'][:-1] + ', and FareHarbor lists every sale on the December holiday trains as final.'
for k, t in FA.items():
    if t: fq['mainEntity'][k - 1]['acceptedAnswer']['text'] = t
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
assert 'Travel writers' not in s and 'Travel guides' not in s and 'leaving 2 Deluxe' not in s and '<span>trains</span>' not in s
def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic', 'Magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of', '&mdash;', '&ndash;']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest(), len(src))
print('new ', hashlib.sha256(s.encode()).hexdigest(), len(s))
