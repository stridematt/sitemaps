# Potomac Eagle Scenic Railroad guide to the Colebrookdale standard (Dec 9 2026). Every edit is a find and replace on
# the stored post body (potomac-eagle-scenic-railroad-romney-west-virginia.prev.html) that must match exactly as many
# times as given. Run: python3 tools/museum-posts/potomac-eagle-scenic-railroad-romney-west-virginia.model.py [publish moment]
# (writes the .html beside it)
#
# Research, December 9 2026: FareHarbor company potomaceagle, every item's calendar for December 2026 to December 2027.
# North Pole Express (Standard Coach 368992, First Class 369003): the seat board on the page matched the calendar
# departure for departure (Dec 12 5 pm and Dec 14 7 pm no longer listed in either class, Dec 12 3 pm First and 7 pm
# Coach gone, Dec 19 5 pm Coach sold out). Holiday Trough (373764, 448601, 373770, 749120): Dec 11, 18, 28 and 31 at
# 11:30, Premium Dining not on Dec 18. Booking pages read for fares: both North Pole Express classes (Dec 21 1 pm:
# $77/$67 and $87/$77), Holiday Trough Superior ($149) and Standard Dining ($89 adults, $79 seniors, $54 children).
# 2027 on FareHarbor: Trough Canyon from Fri Feb 12, All Day Petersburg and Smoke Hole Caverns from Sat Mar 27, Green
# Spring from Sun Apr 11, Sunset Trough from Fri May 7 (two Fridays a month, May 7 and 21, June 4 and 18). Every other
# fare from potomaceagle.com/pricing. History: potomaceagle.com/history and /train-cars, and e-WV, The West Virginia
# Encyclopedia, "The Trough". The 2026 page cited Wikipedia; every fact it kept is on the railroad's own pages.
import hashlib, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'potomac-eagle-scenic-railroad-romney-west-virginia'
src = open(os.path.join(here, slug + '.prev.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else '2026-12-09T01:37:00-08:00'   # publish moment, Pacific (step 10)
U = 'https://www.rallytakesthetrain.com/museums/' + slug

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:140])
    s = s.replace(old, new)

FH = lambda pk: f"https://fareharbor.com/embeds/book/potomaceagle/items/{pk}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no"
FHJ = lambda pk: FH(pk).replace('&amp;', '&')
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
def btn(pk, key, text='See live pricing', go=True):
    return f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{text}{SR}</a>'
NPE = '/christmas-train-rides/west-virginia/north-pole-express-romney'
NPEA = f'<a href="{NPE}">North Pole Express</a>'
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'

# 1. Header line and the glance panel's checked date --------------------------------------------------------------
rep('Romney, West Virginia &middot; Updated December 8, 2026 &middot;', 'Romney, West Virginia &middot; Updated December 9, 2026 &middot;')
rep('Fares from the railroad&rsquo;s excursion pages and FareHarbor booking pages, checked December 8, 2026.',
    'Fares from the railroad&rsquo;s pricing page and FareHarbor booking pages, checked December 9, 2026.')

# 2. Christmas section: one card per Christmas train (by date), projected price, See live pricing, ride page link ----
CARDS = (
    '<ol class="amx-list" role="list">'
    '<li class="amx-trip amx-trip--xmas" id="ride-north-pole-express"><div class="amx-trip__n"><b>11</b><span>Dec</span></div><div class="amx-trip__b">'
    '<h3>North Pole Express</h3><p class="amx-trip__k">December 11 to 23 and 27 to 30, 2026; afternoons and evenings</p>'
    '<p>A 75-minute ride north from Wappocomo Station with a story, carols, milk and Mrs. Claus&rsquo; cookies. Santa boards at the North Pole and gives every child a gift. Choose Standard Coach, in 1920s coaches with bench seats and windows that open, or First Class, in heated 1940s and 1950s dining cars.</p>'
    '<p class="amx-times">Daily December 11 to 23 at 1, 3, 5 and 7 pm on the weekends and December 19 to 23, at 3, 5 and 7 pm on weekdays (5 and 7 pm on Fridays); December 27 to 30 at 3 and 5 pm (5 pm only on the 28th). No trains December 24 to 26. The seat board below links every open train.</p>'
    '<p class="amx-trip__fare"><b>$67 to $87</b> projected price: Standard Coach $77 adults and $67 ages 2 to 16, First Class $87 and $77; under 2 free on a lap. Select a button below to see live pricing.</p>'
    '<div class="amx-trip__act">' + btn(368992, 'npe-coach') + btn(369003, 'npe-first', 'First Class', go=False)
    + f'<a class="amx-link" href="{NPE}">North Pole Express in Romney: our full guide</a></div></div></li>'
    '<li class="amx-trip amx-trip--xmas" id="ride-holiday-trough"><div class="amx-trip__n"><b>11</b><span>Dec</span></div><div class="amx-trip__b">'
    '<h3>Holiday Trough</h3><p class="amx-trip__k">December 11, 18, 28 and 31, 2026; 11:30 am to 2:30 pm</p>'
    '<p>The three-hour canyon run south through the Trough to Sycamore Bridge and back, with holiday music, decorated cars and a holiday menu, in the month the adult eagles start tending their nests. Better for grown-ups and older kids than for toddlers.</p>'
    '<p class="amx-times">Check in from 10 to 11 am, board at 11, depart 11:30, back at 2:30 pm. Premium Dining is not offered on December 18. Classes and the menu are below.</p>'
    '<p class="amx-trip__fare"><b>$89 to $149</b> projected price for adults, by class; Standard Dining children 2 to 16 $54. Select a button below to see live pricing.</p>'
    '<div class="amx-trip__act">' + btn(749120, 'holiday-trough') + btn(373764, 'holiday-trough', 'Superior Dining', go=False)
    + '</div></div></li></ol>\n' + DISC + '\n')
rep('The barn closes at 7 pm, so a 7 pm train means doing the barn first.</p>\n<div class="pex-xgrid">',
    'The barn closes at 7 pm, so a 7 pm train means doing the barn first.</p>\n' + CARDS + '<div class="pex-xgrid">')
rep('data-amx-book="npe-coach">Standard Coach on FareHarbor<span', 'data-amx-book="npe-coach">Standard Coach: see live pricing<span')
rep('data-amx-book="npe-first">First Class on FareHarbor<span', 'data-amx-book="npe-first">First Class: see live pricing<span')
rep(f'<a class="amx-link" href="{NPE}">Our North Pole Express ride page</a>', f'<a class="amx-link" href="{NPE}">North Pole Express in Romney: dates and tickets</a>')
rep('These are the departures left on the railroad&rsquo;s FareHarbor calendar after December 8.',
    'These are the departures left on the railroad&rsquo;s FareHarbor calendar on December 9.')
rep('data-amx-book="holiday-trough">Book<span', 'data-amx-book="holiday-trough">See live pricing<span', 4)
rep('North Pole Express times from the FareHarbor calendar and fares from the booking pages; Holiday Trough schedule, menu and fares from potomaceagle.com. Checked December 8, 2026.</p></section>',
    'North Pole Express times from the FareHarbor calendar and fares from the booking pages; Holiday Trough schedule and menu from potomaceagle.com and its fares from the booking pages. Checked December 9, 2026.</p>\n' + DISC + '</section>')

# 3. History: the Trough before the railroad (the hook's facts, in more depth) --------------------------------------
rep('<h3 class="amx-h3">Washed out in 1985, rebuilt for freight and riders</h3>',
    '<h3 class="amx-h3">The canyon George Washington called impassable</h3>\n'
    '<p>The Trough is a narrow canyon where the South Branch runs between Sawmill Ridge and River Ridge, on the line between Hampshire and Hardy counties. In 1748 a young surveyor named George Washington wrote in his journal that it was a couple of mountain ledges, impassable, running side by side for seven or eight miles with the river down between them, and he is supposed to have raced through it in a canoe. Eight years later, in 1756, during the French and Indian War, a large band of Shawnees defeated a party of 16 to 18 settlers there in the Battle of the Trough and killed seven of them.</p>\n'
    '<p>For a century and a half the canyon could be reached only by water or on foot. The railroad finally went through about 1910, when the Hampshire Southern opened its line from Romney to Moorefield, and the B&amp;O took it over in 1913. When the 1985 flood came through, water reportedly backed up 90 feet deep at the head of the canyon. West Virginia&rsquo;s encyclopedia dates the bald eagles&rsquo; return to the Trough to the early 1980s, and riders now see them so often that the train is named for them.</p>\n'
    '<h3 class="amx-h3">Washed out in 1985, rebuilt for freight and riders</h3>')
rep('<p class="amx-note">History adapted by the railroad from the Hampshire Review&rsquo;s Eagle Extra of August 2005, on potomaceagle.com/about, read December 8, 2026.</p>',
    '<p class="amx-note">History adapted by the railroad from the Hampshire Review&rsquo;s Eagle Extra of August 2005, on potomaceagle.com/history, its train cars page, and e-WV, The West Virginia Encyclopedia (&ldquo;The Trough&rdquo;), read December 9, 2026.</p>')

# 4. The other trips: projected price, See live pricing on each trip's own item, next posted date ------------------
rep('Winter trips are already on FareHarbor from Friday, February 12, 2027, in the season the railroad calls the best for watching eagles build nests. Adult fares started at $74 in 2026.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="' + FH(368152) + '" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="trough">Trough Canyon, Standard Coach<span',
    'Winter trips are already on FareHarbor from Friday, February 12, 2027, Fridays to Sundays at 1 pm, in the season the railroad calls the best for watching eagles build nests.</p><p class="amx-trip__fare"><b>$74 to $159</b> projected price for adults, by class; children 2 to 16 from $44. Select a button below to see live pricing.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="' + FH(368152) + '" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="trough">See live pricing<span')
rep('data-amx-book="trough">Premium Dining<span', 'data-amx-book="trough">Premium Dining class<span')
rep('<p class="amx-trip__k">One Friday a month, May to September</p><p>The same canyon run in the evening light: check in from 3:30 to 4:30 pm, depart at 5 and return around 8. In 2026 the dining classes ran $99 to $159 per adult at the America 250 rates.</p><div class="amx-trip__act"><a class="amx-link" href="' + FH(368351) + '" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="sunset">Sunset Trough on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a><button type="button" class="amx-link" data-amx-alert="sunset">Email me when 2027 dates post</button></div>',
    '<p class="amx-trip__k">Select Fridays, May to September; first 2027 trip Friday, May 7</p><p>The same canyon run in the evening light: check in from 3:30 to 4:30 pm, depart at 5 and return around 8. FareHarbor already lists May 7 and 21 and June 4 and 18, 2027.</p><p class="amx-trip__fare"><b>$74 to $159</b> projected price for adults, by class; children 2 to 16 from $44. Select the button below to see live pricing.</p><div class="amx-trip__act">' + btn(368364, 'sunset') + '</div>')
rep('<p class="amx-trip__k">Spring to fall, 10 am</p>', '<p class="amx-trip__k">Spring to fall, 10 am; first 2027 trip Sunday, April 11</p>')
rep('Check in 8:30 to 9:30 am, depart at 10, back by 11:30. In 2026 adults paid $49 in Standard Coach, $54 in Standard Dining, $74 in Premium and $89 in Superior.</p><div class="amx-trip__act"><a class="amx-link" href="' + FH(368485) + '" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="green-spring">Green Spring Special on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    'Check in 8:30 to 9:30 am, depart at 10, back by 11:30. FareHarbor lists April 11, May 9 and June 20, 2027 so far.</p><p class="amx-trip__fare"><b>$49 to $89</b> projected price for adults, by class; children 2 to 16 from $34. Select the button below to see live pricing.</p><div class="amx-trip__act">' + btn(368485, 'green-spring') + '</div>')
rep('<p class="amx-trip__k">Last Saturday of the month, April or May to November</p>', '<p class="amx-trip__k">About once a month, usually a Saturday; first 2027 trip Saturday, March 27</p>')
rep('Check in 8 to 9 am, depart 9:30. Fares started at $114 in 2026.</p><div class="amx-trip__act"><a class="amx-link" href="' + FH(368463) + '" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="petersburg">All Day Petersburg on FareHarbor<span',
    'Check in 8 to 9 am, depart 9:30. FareHarbor lists March 27, April 24, May 29, June 13 and June 26, 2027 so far.</p><p class="amx-trip__fare"><b>$114 to $239</b> projected price for adults, by class; children 2 to 16 from $64. Select a button below to see live pricing.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="' + FH(368463) + '" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="petersburg">See live pricing<span')
rep('Trip details, check-in times and 2026 fares from the railroad&rsquo;s excursion pages; 2027 Trough dates from the FareHarbor calendar. Checked December 8, 2026.</p></section>',
    'Trip details and check-in times from the railroad&rsquo;s excursion pages, fares from its pricing page, 2027 dates from the FareHarbor calendar. Checked December 9, 2026.</p>\n' + DISC + '</section>')

# 5. Fare table (the FAQ price answers link here) --------------------------------------------------------------------
FARES = (
    '<h3 class="amx-h3" id="fares">Fares by trip and class</h3>\n'
    '<p>Adult fares from the railroad&rsquo;s pricing page. Find your trip, then your class. Each trip&rsquo;s See live pricing button shows the fare for your date.</p>\n'
    '<div class="amx-tbl"><table><caption class="rtt-sr">Potomac Eagle adult fares by trip and class</caption><thead><tr><th scope="col">Trip</th><th scope="col">Standard Coach</th><th scope="col">Standard Dining</th><th scope="col">Premium Dining</th><th scope="col">Superior Dining</th><th scope="col">Club Service</th></tr></thead><tbody>'
    '<tr><th scope="row">Trough Canyon and Sunset Trough</th><td>$74</td><td>$99</td><td>$124</td><td>$159</td><td>$154</td></tr>'
    '<tr><th scope="row">Green Spring Special</th><td>$49</td><td>$54</td><td>$74</td><td>$89</td><td>Not offered</td></tr>'
    '<tr><th scope="row">All Day Petersburg</th><td>$114</td><td>$149</td><td>$194</td><td>$239</td><td>$234</td></tr>'
    '<tr><th scope="row">Holiday Trough, December 2026</th><td>Not offered</td><td>$89</td><td>$114</td><td>$149</td><td>$144</td></tr>'
    '</tbody></table></div>\n'
    '<p class="amx-note">Children 2 to 16 pay $44 in Trough coach and $64 in Standard Dining, $34 and $39 on the Green Spring Special, $64 and $74 to Petersburg, and $54 in Holiday Trough Standard Dining; seniors 60 and up pay $5 to $10 less in the standard classes. Premium Dining is one fare for every rider 2 and up, and Superior Dining and Club Service are for ages 17 and up. The North Pole Express has its own two classes: <a href="#ride-north-pole-express">Standard Coach $77 and First Class $87</a> for adults. Fares checked December 9, 2026.</p>\n')
rep('<p>With children, the choice is Standard Coach, Standard Dining or Premium Dining; the two top classes are adults and teens 17 and up only.</p></section>',
    '<p>With children, the choice is Standard Coach, Standard Dining or Premium Dining; the two top classes are adults and teens 17 and up only.</p>\n' + FARES + '</section>')
rep('the class decides both the seat and the food.', 'the class decides the seat, the food and the fare.')

# 6. The year: what FareHarbor shows for 2027 --------------------------------------------------------------------------
rep('data-teaser="Winter canyon trips start February 12, and the Sunset Trough runs just one Friday a month in summer."',
    'data-teaser="Winter canyon trips start February 12, Petersburg runs from March 27, and the Sunset Trough runs on select summer Fridays."')
rep('<li><b>April to November</b><span>All Day Petersburg on the last Saturday of the month (the 2027 calendar shows Trough trips and the first Green Spring run in April)</span></li><li><b>May to September</b><span>Sunset Trough one Friday a month; school field trips on Fridays</span></li>',
    '<li><b>March to November</b><span>All Day Petersburg about once a month, usually a Saturday; the first 2027 trip on FareHarbor is March 27, and the first Green Spring run is April 11</span></li><li><b>May to September</b><span>Sunset Trough on select Fridays, from May 7 in 2027; school field trips on Fridays</span></li>')
rep('<li><b>Mid-November to December 30</b><span>North Pole Express and the Holiday Trough</span></li>',
    '<li><b>Mid-November to December 31</b><span>North Pole Express to December 30 and the Holiday Trough to December 31</span></li>')

# 7. FAQ: price answers link to the fare table; every answer that names the North Pole Express links its ride page --
def faq(n, old, new, count=1):
    global s
    i = s.index(f'<details id="faq-{n}">'); j = s.index('</details>', i)
    blk = s[i:j]
    assert blk.count(old) == count, (n, blk.count(old), old[:80])
    s = s[:i] + blk.replace(old, new) + s[j:]

faq(1, 'Yes. The North Pole Express runs', f'Yes. The {NPEA} runs')
faq(1, 'On December 8 FareHarbor still listed seats on trains from December 11 to 30.', 'On December 9 FareHarbor still listed seats on trains every day from December 11 to 23 and 27 to 30.')
faq(2, 'cost extra and are cash only.</p>', f'cost extra and are cash only. Every other trip is in the <a href="#fares">fare table</a>, and our <a href="{NPE}">North Pole Express in Romney guide</a> has the seat details.</p>')
faq(3, 'runs its own North Pole Express,', f'runs its own {NPEA},')
faq(6, 'with the North Pole Express at $77', f'with the {NPEA} at $77')
faq(6, 'Check potomaceagle.com for current fares.</p>', 'Every class is in the <a href="#fares">fare table</a>, and each trip&rsquo;s See live pricing button shows the fare for your date.</p>')
faq(7, 'All Day Petersburg runs the last Saturday of the month from spring to November, Sunset Trough one Friday a month from May to September, and the North Pole Express and Holiday Trough',
    f'All Day Petersburg runs about once a month from March 27, 2027, usually on a Saturday, Sunset Trough on select Fridays from May 7, and the {NPEA} and Holiday Trough')
faq(8, 'the Green Spring Special and North Pole Express head north', f'the Green Spring Special and {NPEA} head north')
faq(13, 'the 75-minute North Pole Express and', f'the 75-minute {NPEA} and')
faq(15, 'credit. North Pole Express changes', f'credit. {NPEA} changes')
faq(16, 'For the North Pole Express, if', f'For the {NPEA}, if')
faq(21, 'pair the North Pole Express with', f'pair the {NPEA} with')
# the FAQPage structured data: the same date and schedule facts
rep('On December 8 FareHarbor still listed seats on trains from December 11 to 30.', 'On December 9 FareHarbor still listed seats on trains every day from December 11 to 23 and 27 to 30.')
rep('All Day Petersburg runs the last Saturday of the month from spring to November, Sunset Trough one Friday a month from May to September, and the North Pole Express and Holiday Trough',
    'All Day Petersburg runs about once a month from March 27, 2027, usually on a Saturday, Sunset Trough on select Fridays from May 7, and the North Pole Express and Holiday Trough')

# 8. Sources -------------------------------------------------------------------------------------------------------
rep('<li><a href="https://potomaceagle.com/about/" target="_blank" rel="noopener">Potomac Eagle history, No. 722, club cars and caboose<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    '<li><a href="https://potomaceagle.com/history/" target="_blank" rel="noopener">Potomac Eagle history, No. 722, club cars and caboose<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://potomaceagle.com/train-cars/" target="_blank" rel="noopener">Potomac Eagle locomotives and train cars<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://potomaceagle.com/pricing/" target="_blank" rel="noopener">Potomac Eagle excursion pricing<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://www.wvencyclopedia.org/entries/749" target="_blank" rel="noopener">&ldquo;The Trough,&rdquo; e-WV, The West Virginia Encyclopedia<span class="rtt-sr"> (opens in a new tab)</span></a></li>')
rep('history from the railroad&rsquo;s About page, adapted from the Hampshire Review, and Wikipedia. Checked December 8, 2026.</p>',
    'history from the railroad&rsquo;s history and train cars pages, adapted from the Hampshire Review, and from e-WV, The West Virginia Encyclopedia. Checked December 9, 2026.</p>')

# 9. Structured data: the Holiday Trough as its own Event (not in Rally's ride data), the publish date --------------
PLACE = '{"@type": "Place", "name": "Wappocomo Station, Potomac Eagle Scenic Railroad", "address": {"@type": "PostalAddress", "streetAddress": "149 Eagle Drive", "addressLocality": "Romney", "addressRegion": "WV", "postalCode": "26757", "addressCountry": "US"}}'
OP = '{"@id": "' + U + '#operator"}'
DATES = ['2026-12-11', '2026-12-18', '2026-12-28', '2026-12-31']
subs = ', '.join('{"@type": "Event", "name": "Holiday Trough at Potomac Eagle Scenic Railroad, ' + d + '", "startDate": "' + d + 'T11:30:00-05:00", "endDate": "' + d + 'T14:30:00-05:00"}' for d in DATES)
offers = ', '.join('{"@type": "Offer", "name": "' + n + '", "price": ' + str(p) + ', "priceCurrency": "USD", "url": "' + FHJ(pk) + '", "availability": "https://schema.org/InStock", "validThrough": "2026-12-31"}'
                   for n, p, pk in [('Superior Dining adult (17+)', 149, 373764), ('Club Service adult (17+)', 144, 448601), ('Premium Dining, ages 2 and up', 114, 373770), ('Standard Dining adult', 89, 749120), ('Standard Dining child (2 to 16)', 54, 749120)])
EVENT = ('{"@type": "Event", "@id": "' + U + '#holiday-trough", "name": "Holiday Trough at Potomac Eagle Scenic Railroad", '
         '"description": "A three-hour holiday dining train from Wappocomo Station near Romney south through the Trough canyon to Sycamore Bridge and back, with holiday music, decorated cars and a holiday menu, where bald eagles nest on the cliffs.", '
         '"startDate": "2026-12-11T11:30:00-05:00", "endDate": "2026-12-31T14:30:00-05:00", "eventStatus": "https://schema.org/EventScheduled", "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode", '
         '"image": "https://cdn.filestackcontent.com/btAmwJJiQvKEpgwyxGXd", "location": ' + PLACE + ', "organizer": ' + OP + ', "performer": ' + OP + ', '
         '"subEvent": [' + subs + '], "offers": [' + offers + ']}, ')
rep('{"@type": "TouristTrip", "@id": "' + U + '#trip-trough-canyon", "name"', EVENT + '{"@type": "TouristTrip", "@id": "' + U + '#trip-trough-canyon", "name"')
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}"')

# contrast: the breadcrumb's current page (axe, as on the Arcade & Attica and Lebanon pages; board, lead 00:05)
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}.rtt-post.rtt-post .rtt-mu-k{font-size:12px!important}</style><nav class="rtt-mp-crumb"')
# contrast: the seat board's full and not-listed chips were faded to 2.1 to 1 (axe, Dec 9); mute ink, still struck out
rep('.rtt-post.rtt-post.amx-page .amx-chip.pex-full{opacity:.55;text-decoration:line-through;cursor:default;background:#e9e2d8!important;color:#6b5f55!important;border-color:#e9e2d8!important}',
    '.rtt-post.rtt-post.amx-page .amx-chip.pex-full{opacity:1;text-decoration:line-through;cursor:default;background:#e9e2d8!important;color:#5f554f!important;border-color:#e9e2d8!important}')
# small targets: the 24px rule above covers the alert buttons (Alert me to holiday specials, 2027 North Pole Express)

# every structured data block must still parse
import json
for m in re.finditer(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', s):
    json.loads(m.group(1))

# voice scan: the edits add no dash, exclamation mark or banned word (the kids section keeps its own voice, so the
# counts are compared with the old body rather than required to be zero)
def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of']:
    assert vis(s).count(bad) == vis(src).count(bad), bad
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest()[:16], len(src), 'new', hashlib.sha256(s.encode()).hexdigest()[:16], len(s))
