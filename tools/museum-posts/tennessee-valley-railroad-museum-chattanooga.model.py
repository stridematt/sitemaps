# Tennessee Valley Railroad Museum guide to the Colebrookdale standard (Dec 9 2026). Every edit is a find and replace on
# the stored post body (tennessee-valley-railroad-museum-chattanooga.prev.html) that must match exactly as many times
# as given. Run: python3 tools/museum-posts/tennessee-valley-railroad-museum-chattanooga.model.py [publish moment]
# (writes the .html beside it)
#
# Research, December 9 2026: FareHarbor company tvrail, every item's calendar for December 2026 to December 2027; the
# North Pole Limited, Hiwassee Holiday and Summerville seat boards on the page matched the calendar departure for
# departure (7 of 79 North Pole Limited trains open, every Hiwassee train open, Summerville all full or waitlist).
# Booking pages read for fares: North Pole Limited (Dec 21 12:30), Hiwassee Holiday (Dec 19 11:00; no Family 4-Pack is
# offered any more, nor on tvrail.com), Holiday Lights Train, Missionary Ridge Local, Christmas Lunch Train and two
# December Hiwassee Loop trips the page did not have (Dec 11 and 18, 9:30 am). History: the National Register
# nomination and additional documentation for the Missionary Ridge Tunnel.
import hashlib, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'tennessee-valley-railroad-museum-chattanooga'
src = open(os.path.join(here, slug + '.prev.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else '2026-12-09T00:15:00-08:00'   # publish moment, Pacific (step 10)

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:140])
    s = s.replace(old, new)

FH = lambda pk: f"https://fareharbor.com/embeds/book/tvrail/items/{pk}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no"
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
def btn(pk, key, text='See live pricing', go=True):
    return f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{text}{SR}</a>'
NPL = '/christmas-train-rides/tennessee/north-pole-limited-chattanooga'
HIW = '/christmas-train-rides/tennessee/santas-hiwassee-holiday-delano'
SUM = '/christmas-train-rides/georgia/summerville-santa-special'
DIN = '/christmas-train-rides/tennessee/christmas-dinner-train-chattanooga'
LIG = '/christmas-train-rides/tennessee/holiday-lights-train-chattanooga'
DISC = 'Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.'

# 1. Christmas section ---------------------------------------------------------------------------------------------
rep('All three are heated vintage coaches with Santa coming through the cars, and every time on the museum&rsquo;s site is Eastern.</p>',
    'All three are heated vintage coaches with Santa coming through the cars, and every time on the museum&rsquo;s site is Eastern. The North Pole Limited has only a few seats left and the Summerville Santa Special is sold out for 2026; the Hiwassee Holiday had seats on every train on December 9.</p>')

# North Pole Limited card: the date numeral, the December 9 open times, the projected price, See live pricing
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>7</b><span>still booking</span></div><div class="amx-trip__b"><h3>North Pole Limited, Chattanooga</h3><p class="amx-trip__k">Select dates to December 23, 2026;',
    '<li class="amx-trip amx-trip--xmas" id="ride-north-pole-limited"><div class="amx-trip__n"><b>10</b><span>Dec</span></div><div class="amx-trip__b"><h3>North Pole Limited, Chattanooga</h3><p class="amx-trip__k">December 10 to 13 and 18 to 23, 2026;')
rep('The museum&rsquo;s own page now says most dates are sold out, and on December 8 only a handful of departures would still take a booking.</p>',
    'The museum&rsquo;s own page says most dates are sold out. On December 9 seven departures would still take a booking: December 11 at 4:30 pm, December 21 at 12:30 and 1:30, December 22 at 2:30 and December 23 at 12:30, 1:30 and 2:30. The seat board below links each one.</p>')
rep('<p class="amx-trip__fare">Traditional $38 a person by day, $45 in the evening, ages 1 and up. Elves &amp; Bells private dining-car table (day only) $100 for 1 or 2, $145 for 3, $175 for 4. Santa&rsquo;s Private Car quad by day $190, $205 or $240, evening $230, $240 or $280, with extra time with Santa, a souvenir cup and the North Pole Limited storybook. Under 1 rides free on a lap.</p>',
    '<p class="amx-trip__fare"><b>$38 to $280</b> projected price: Traditional $38 a person by day, $45 in the evening, ages 1 and up. Elves &amp; Bells private dining-car table (day only) $100 for 1 or 2, $145 for 3, $175 for 4. Santa&rsquo;s Private Car quad by day $190, $205 or $240, evening $230, $240 or $280, with extra time with Santa, a souvenir cup and the North Pole Limited storybook. Under 1 rides free on a lap. Select the button below to see live pricing.</p>')
rep('<a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/tvrail/items/257268/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="npl">Check every North Pole seat<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-btn" href="/christmas-train-rides/tennessee/north-pole-limited-chattanooga">Our North Pole Limited guide</a>',
    btn(257268, 'npl') + f'<a class="amx-link" href="{NPL}">North Pole Limited in Chattanooga: our full guide</a>')

# Santa's Hiwassee Holiday card
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>22</b><span>trains open</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-hiwassee-holiday"><div class="amx-trip__n"><b>12</b><span>Dec</span></div>')
rep('Every remaining departure was open on December 8, so this is the one to try if the North Pole Limited is full.</p><p class="amx-trip__fare">Mistletoe Class coach $30 a seat; Holly Class premium seats $45; a Family 4-Pack is $120. Tickets from age 1; under 1 free on a lap. Holly Class cars have steps that can be hard with limited mobility.</p>',
    'All 22 remaining departures were open on December 9, so this is the one to try if the North Pole Limited is full.</p><p class="amx-trip__fare"><b>$30 to $45</b> projected price: Mistletoe Class coach $30 a seat; Holly Class dome, lounge or observation seats $45. Tickets from age 1; under 1 free on a lap. Holly Class cars have steps that can be hard with limited mobility. Select the button below to see live pricing.</p>')
rep('<a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/tvrail/items/262994/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="hiw">Book the Hiwassee Holiday<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-btn" href="/christmas-train-rides/tennessee/santas-hiwassee-holiday-delano">Our Hiwassee Holiday guide</a>',
    btn(262994, 'hiw') + f'<a class="amx-link" href="{HIW}">Santa&rsquo;s Hiwassee Holiday in Delano: our full guide</a>')

# Summerville Santa Special: sold out for 2026 (playbook 9b). The card stays with its price; its button checks for
# returned seats, the 2027 alert sits beside it, and the nearest train with seats is named.
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>9</b><span>trains this weekend</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-summerville-santa"><div class="amx-trip__n"><b>12</b><span>Dec</span></div>')
rep('This is the last weekend; restrooms are on board and in the depot, and strollers and car seats stay in the car.</p><p class="amx-trip__fare">$24 a person, age 2 and up; under 2 free. All sales are final. Parking is free beside the depot.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/tvrail/items/677573/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="sum">Check Summerville seats<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    f'Restrooms are on board and in the depot, and strollers and car seats stay in the car. Every 2026 train is sold out: on December 9 five of the nine were full and four took only a waitlist. The nearest Santa train with seats is <a href="{HIW}">Santa&rsquo;s Hiwassee Holiday in Delano: dates and tickets</a>, which runs through December 22.</p><p class="amx-trip__fare"><b>$24</b> projected price a person, age 2 and up; under 2 free. All sales are final. Parking is free beside the depot. Seats come back one at a time; select the button below to check for returned seats.</p><div class="amx-trip__act">'
    + btn(677573, 'sum', 'Check for returned seats') + '<button type="button" class="amx-btn" data-amx-alert="summerville-2027">Email me when 2027 tickets go on sale</button>'
    + f'<a class="amx-link" href="{SUM}">Summerville Santa Special in Summerville: our full guide</a></div>')

# the seat boards: checked again December 9 (every departure's state was the same as on December 8)
rep('<p>Here is what the museum&rsquo;s booking calendar showed for every remaining North Pole Limited train on the morning of December 8, 2026: 7 of 79 would take a booking and 45 were marked sold out.',
    '<p>Here is what the museum&rsquo;s booking calendar showed for every remaining North Pole Limited train on December 9, 2026, the same as the day before: 7 of 79 would take a booking and 45 were marked sold out.')
rep('<p>Every remaining Hiwassee train was open on December 8. Summerville was nearly full for its last weekend.</p>',
    '<p>Every remaining Hiwassee train was open on December 9. Summerville is sold out for its last weekend; the times not struck through took only a waitlist.</p>')
rep('<p class="amx-note">Departure status from the museum&rsquo;s FareHarbor booking calendar; prices, inclusions and rules from each ride&rsquo;s page on tvrail.com; both read December 8, 2026. Booking buttons go to the museum&rsquo;s own FareHarbor checkout, and Rally earns a small commission at no cost to you.</p>',
    f'<p class="amx-note">{DISC}</p>')

# the grown-up December
rep('Your party never shares a table. Only Friday, December 11 was open on December 8.</p><p class="amx-trip__fare">Dining Car table $280 for 1 or 2, $375 for 3, $450 for 4; Pullman section for two $360; B&amp;O private car No. 98 for up to 8, $2,600.</p><div class="amx-trip__act"><a class="amx-btn" href="https://fareharbor.com/embeds/book/tvrail/items/257266/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="din">Dinner train dates<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-btn" href="/christmas-train-rides/tennessee/christmas-dinner-train-chattanooga">Our dinner train guide</a>',
    'Your party never shares a table. Only Friday, December 11 still had tables on December 9; the other evenings took a waitlist.</p><p class="amx-trip__fare"><b>$280 to $2,600</b> projected price a table: Dining Car table $280 for 1 or 2, $375 for 3, $450 for 4; Pullman section for two $360; B&amp;O private car No. 98 for up to 8, $2,600. Select the button below to see live pricing.</p><div class="amx-trip__act">'
    + btn(257266, 'din') + f'<a class="amx-link" href="{DIN}">Christmas Dinner Train in Chattanooga: our full guide</a>')
rep('December 12 and 19 were no longer booking online on December 8; January 3, 2027 still had tables.</p><p class="amx-trip__fare">Dining Car table $200 for 1 or 2, $300 for 3, $400 for 4; Pullman table $240; B&amp;O No. 98 $2,400.</p><div class="amx-trip__act"><a class="amx-btn" href="https://fareharbor.com/embeds/book/tvrail/items/651074/calendar/2027/01/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="lun">Lunch train dates<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    'December 12 and 19 took only a waitlist on December 9; Sunday, January 3, 2027 still had tables.</p><p class="amx-trip__fare"><b>$200 to $2,400</b> projected price a table: Dining Car table $200 for 1 or 2, $300 for 3, $400 for 4; Pullman table $240; B&amp;O No. 98 $2,400. Select the button below to see live pricing.</p><div class="amx-trip__act">'
    + btn(651074, 'lun') + '</div>')
rep('<p class="amx-trip__fare">Tea only $45 a person; tea plus train $60.</p><div class="amx-trip__act"><a class="amx-btn" href="https://fareharbor.com/embeds/book/tvrail/items/405695/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="tea">Tea dates<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    '<p class="amx-trip__fare"><b>$45 to $60</b> projected price a person: tea only $45; tea plus train $60. On December 9 the open days were December 12, 22, 23, 27, 29 and 30 and January 2 and 3. Select the button below to see live pricing.</p><div class="amx-trip__act">'
    + btn(405695, 'tea') + '</div>')
rep('<p class="amx-trip__fare">Per table: $140 for 1 or 2, $210 for 3, $280 for 4.</p><div class="amx-trip__act"><a class="amx-btn" href="https://fareharbor.com/embeds/book/tvrail/items/496062/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="nite">Nightcap dates<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    '<p class="amx-trip__fare"><b>$140 to $280</b> projected price a table: $140 for 1 or 2, $210 for 3, $280 for 4. Select the button below to see live pricing.</p><div class="amx-trip__act">'
    + btn(496062, 'nite') + '</div>')

# after Christmas
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>60</b><span>minutes</span></div><div class="amx-trip__b"><h3>Holiday Lights Train</h3>',
    '<li class="amx-trip amx-trip--xmas" id="ride-holiday-lights"><div class="amx-trip__n"><b>26</b><span>Dec</span></div><div class="amx-trip__b"><h3>Holiday Lights Train</h3>')
rep('On December 8 most nights were wide open, while the 8 pm train on December 26 and the 5 pm train on December 27 were full.</p><p class="amx-trip__fare">Adults 13 and up $26; ages 2 to 12 $17; under 2 free on a lap.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/tvrail/items/331580/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="lights">Holiday Lights dates<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-btn" href="/christmas-train-rides/tennessee/holiday-lights-train-chattanooga">Our Holiday Lights guide</a>',
    'On December 9 most nights were wide open, while the 8 pm train on December 26 and the 5 pm train on December 27 were full.</p><p class="amx-trip__fare"><b>$17 to $26</b> projected price: adults 13 and up $26; ages 2 to 12 $17; under 2 free on a lap. Select the button below to see live pricing.</p><div class="amx-trip__act">'
    + btn(331580, 'lights') + f'<a class="amx-link" href="{LIG}">Holiday Lights Train in Chattanooga: our full guide</a>')
rep('Both still had a table on December 8.</p><p class="amx-trip__fare">Lunch: dining table $240, Pullman $290, B&amp;O No. 98 $2,400. Dinner: $280 for 1 or 2, $375 for 3, $450 for 4, Pullman $360, B&amp;O No. 98 $2,600.</p><div class="amx-trip__act"><a class="amx-btn" href="https://fareharbor.com/embeds/book/tvrail/items/671739/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="nyel">New Year&rsquo;s Eve lunch<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-btn" href="https://fareharbor.com/embeds/book/tvrail/items/257267/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="nyed">New Year&rsquo;s Eve dinner<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    'Both still had a table on December 9.</p><p class="amx-trip__fare"><b>$240 to $2,600</b> projected price a table. Lunch: dining table $240, Pullman $290, B&amp;O No. 98 $2,400. Dinner: $280 for 1 or 2, $375 for 3, $450 for 4, Pullman $360, B&amp;O No. 98 $2,600. Select a button below to see live pricing.</p><div class="amx-trip__act">'
    + btn(671739, 'nyel', 'New Year&rsquo;s Eve lunch') + btn(257267, 'nyed', 'New Year&rsquo;s Eve dinner', go=False) + '</div>')
rep('It is the easiest add-on if you are in town for the Lights Train.</p><div class="amx-trip__act"><a class="amx-btn" href="https://fareharbor.com/embeds/book/tvrail/items/257118/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="mrl-xmas">Missionary Ridge dates<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    'It is the easiest add-on if you are in town for the Lights Train.</p><p class="amx-trip__fare"><b>$17 to $26</b> projected price a seat. Select the button below to see live pricing.</p><div class="amx-trip__act">'
    + btn(257118, 'mrl-xmas', go=False) + '</div>')
rep('<p class="amx-note">Christmas dining, tea and Nightcap prices from their tvrail.com pages and the museum&rsquo;s Christmas rides page; availability from FareHarbor, both read December 8, 2026. The museum&rsquo;s site lists the Christmas Dinner Train as ages 10 and up.</p>',
    f'<p class="amx-note">{DISC}</p>')

# 2. History: the tunnel, from its National Register nomination -------------------------------------------------------
rep('<p>The tunnel is the reason the museum runs where it does.',
    '''<h3 class="amx-h3">The tunnel the museum was built around</h3>
<p>The Chattanooga, Harrison, Georgetown &amp; Charleston Railroad needed a way through Missionary Ridge to link Chattanooga with the East Tennessee &amp; Georgia line at Cleveland, and the tunnel came first. Its National Register nomination says enslaved African Americans, hired under contract or owned by the railroad, most likely cut it alongside white laborers around 1854 to 1856: they drilled holes in the rock face by hand, packed them with black powder, lit them and ran. It is one of the earliest railroad tunnels in Tennessee, if not the earliest, and its horseshoe-shaped portals are believed to be the only ones in the state. The line opened in 1859 and gave Chattanooga its railroad to the east.</p>
<p>Four years later it was in the middle of a battle. On November 25, 1863, Confederate General Patrick Cleburne held Tunnel Hill, named for it, against General William T. Sherman&rsquo;s attacks and placed cannon on top of the tunnel. When Cleburne&rsquo;s men charged down the slope, a fold in the hill made it look as if they were pouring out of the bore, and a soldier of the Fifth Iowa remembered the cry that went up along his line: they&rsquo;re coming through the tunnel. The Confederates left it undamaged when they withdrew, and Union trains used it to carry soldiers and supplies south for the rest of the war.</p>
<p>The Southern Railway ran through it for sixty years and laid its first welded rail there, then abandoned it in July 1954 when the new Citico Yard sent trains around the ridge. In 1971 the Southern gave the right of way to the museum, whose volunteers cleared the line and brought weekend passengers back through it. The tunnel went on the National Register on August 24, 1978.</p>
<p>The tunnel is the reason the museum runs where it does.''')
rep('<p class="amx-note">History from the museum&rsquo;s About Us, equipment, restorations and Hiwassee Loop pages on tvrail.com, read December 8, 2026, and the facts on our earlier version of this page.</p>',
    '<p class="amx-note">History from the museum&rsquo;s About Us, equipment, restorations and Hiwassee Loop pages on tvrail.com, read December 8, 2026, the National Register of Historic Places nomination for the tunnel (1978, with its additional documentation), read December 9, 2026, and the facts on our earlier version of this page. The nomination gives the tunnel&rsquo;s length as 980 feet and the museum 986.</p>')

# 3. Year-round trips ----------------------------------------------------------------------------------------------
rep('<p class="amx-trip__fare">Adults 13 and up $26, ages 2 to 12 $17, under 2 free on a lap, Family 4 Pack (2 adults, 2 children) $76. Add-ons: Jr. Railroader Set $21.95, pretzel and two drinks $10, popcorn and a drink $7.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/tvrail/items/257118/calendar/2027/01/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="mrl">Missionary Ridge dates<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    '<p class="amx-trip__fare"><b>$17 to $26</b> projected price: adults 13 and up $26, ages 2 to 12 $17, under 2 free on a lap, Family 4 Pack (2 adults, 2 children) $76. Add-ons: Jr. Railroader Set $21.95, pretzel and two drinks $10, popcorn and a drink $7. Select the button below to see live pricing.</p><div class="amx-trip__act">'
    + btn(257118, 'mrl') + '</div>')
rep('<p class="amx-trip__k">From Delano, October 21 to December 9, 2026</p>',
    '<p class="amx-trip__k">From Delano, October 21 to December 10, 2026</p>')
rep('Its 2026 season ends December 9; watch for it again next fall.</p><p class="amx-trip__fare">1877 parlor seats $45 (14 and up); observation cars $50; 9410 dome $60.</p>',
    'Its last 2026 trips are December 9 and 10 (the 10th by phone only); watch for it again next fall.</p><p class="amx-trip__fare"><b>$45 to $60</b> projected price, the 2026 fares: 1877 parlor seats $45 (14 and up); observation cars $50; 9410 dome $60.</p>')
# Hiwassee Loop: two December trips are on sale on FareHarbor (Fridays, 9:30 am to about 1:30 pm)
rep('A 50-mile round trip up the lower gorge and around the famous loop near Farner, best in late summer and fall color. When we checked in October 2026, fares started at $62.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="hiwassee">Email me when dates post</button></div>',
    'A 50-mile round trip up the lower gorge and around the famous loop near Farner, best in late summer and fall color. Two winter trips are on sale: Fridays, December 11 and 18, 2026, leaving at 9:30 am and back about 1:30 pm.</p><p class="amx-trip__fare"><b>$40 to $105</b> projected price a seat on the December trips: coach $55 adults and $40 ages 2 to 12, a Family 4 Pack $170, the lounge $60, Crown Class in the 9410 $65 and $50, parlor and observation seats $85 and $90 (14 and up), and the 9410 and Algonquin Park domes $105. Select the button below to see live pricing.</p><div class="amx-trip__act">'
    + btn(257258, 'loop') + '<button type="button" class="amx-btn" data-amx-alert="hiwassee">Email me when 2027 dates post</button></div>')
rep('Ninety-four miles round trip over the loop and through Turtletown and Ducktown to Copperhill and McCaysville, with a 90-minute layover for lunch at the Tennessee and Georgia line. Fares started at $80 in October 2026.</p>',
    'Ninety-four miles round trip over the loop and through Turtletown and Ducktown to Copperhill and McCaysville, with a 90-minute layover for lunch at the Tennessee and Georgia line.</p><p class="amx-trip__fare"><b>From $80</b> projected price, the October 2026 fare. No 2027 dates are on sale yet; select the button below to hear when they are.</p>')
rep(' October 2026 fares started at $60 and $90.</p>',
    '</p><p class="amx-trip__fare"><b>From $60</b> projected price for the Chickamauga Turn and <b>from $90</b> for the Summerville Steam Special, the October 2026 fares. No 2027 dates are on sale yet; select the button below to hear when they are.</p>')
rep('<a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/tvrail/items/calendar/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="all">Every date on the museum calendar<span class="rtt-sr"> (opens in a new tab)</span></a>', '')
rep('<p class="amx-note">Trip lengths, times and 2027 dates from tvrail.com ride pages and FareHarbor descriptions, read December 8, 2026. Seasonal fares marked October 2026 are as we read them then; the museum sets new fares each season.</p>',
    f'<p class="amx-note">Seasonal fares marked October 2026 are as we read them then; the museum sets new fares each season. {DISC}</p>')

# 4. Fares: an anchor for the FAQ, the Hiwassee Holiday's real fares (no Family 4-Pack on FareHarbor or tvrail.com)
rep('<div class="amx-tbl"><table><caption class="rtt-sr">Tennessee Valley Railroad Museum fares as posted on tvrail.com, read December 8, 2026</caption>',
    '<h3 class="amx-h3" id="fares">Every fare in one table</h3><div class="amx-tbl"><table><caption class="rtt-sr">Tennessee Valley Railroad Museum fares from tvrail.com and the museum&rsquo;s FareHarbor booking pages, checked December 9, 2026</caption>')
rep('<td>Holly Class premium; 4-pack $120</td>', '<td>Holly Class dome, lounge or observation</td>')
rep('<p class="amx-note">Prices from tvrail.com ride pages, read December 8, 2026. Group rate as listed October 2026;',
    '<p class="amx-note">Prices from tvrail.com ride pages and the museum&rsquo;s FareHarbor booking pages, checked December 9, 2026; the buttons above have the live fares. Group rate as listed October 2026;')

# 5. Alerts: Summerville 2027 joins the list
rep('<label><input type="checkbox" name="s" value="georgia"><span>Chickamauga and Summerville trips</span></label>',
    '<label><input type="checkbox" name="s" value="summerville-2027"><span>Summerville Santa Special 2027</span></label><label><input type="checkbox" name="s" value="georgia"><span>Chickamauga and Summerville trips</span></label>')
rep('"georgia":"Chickamauga and Summerville trips",', '"summerville-2027":"Summerville Santa Special 2027","georgia":"Chickamauga and Summerville trips",')

# 6. FAQ: prices point at the fare table; every Christmas train answer names its ride page -----------------------------
rep('<p>Mostly. On December 8, 2026, the museum\'s page said most dates were sold out, and its booking calendar had only 7 of 79 remaining departures still taking bookings. Full trains keep a waitlist and seats do reopen. Santa\'s Hiwassee Holiday in Delano had every remaining train open. See the <a href="#npl-board">departure board</a>.</p>',
    f'<p>Mostly. On December 9, 2026, the museum\'s page said most dates were sold out, and its booking calendar had only 7 of 79 remaining departures still taking bookings. Full trains keep a waitlist and seats do reopen. Santa\'s Hiwassee Holiday in Delano had every remaining train open. See the <a href="#npl-board">departure board</a>, or our <a href="{NPL}">North Pole Limited in Chattanooga</a> guide.</p>')
rep('"text": "Mostly. On December 8, 2026, the museum\'s page said', '"text": "Mostly. On December 9, 2026, the museum\'s page said')
rep('and $230 to $280 in the evening, priced per party.</p>',
    f'and $230 to $280 in the evening, priced per party. The <a href="#fares">fare table</a> has every trip, and our <a href="{NPL}">North Pole Limited in Chattanooga</a> guide has the open dates.</p>')
rep('Each is about an hour with Santa on board. Check which station is on your ticket.</p>',
    f'Each is about an hour with Santa on board, and Summerville is sold out for 2026. Check which station is on your ticket. Our guides: <a href="{HIW}">Santa&rsquo;s Hiwassee Holiday in Delano</a> and <a href="{SUM}">Summerville Santa Special in Summerville</a>.</p>')
rep('Each is about an hour with Santa on board. Check which station is on your ticket."',
    'Each is about an hour with Santa on board, and Summerville is sold out for 2026. Check which station is on your ticket."')
rep('and in October 2026 the long Hiwassee and Georgia trips started at $60 to $90.</p>',
    'and in October 2026 the long Hiwassee and Georgia trips started at $60 to $90. The <a href="#fares">fare table</a> has every trip.</p>')
rep('at $280 to $450 a table. On December 8 only December 11 had space. There is also a Christmas Lunch Train and New Year\'s Eve lunch and dinner trains.</p>',
    f'at $280 to $450 a table. On December 9 only December 11 had space. There is also a Christmas Lunch Train and New Year\'s Eve lunch and dinner trains. See our <a href="{DIN}">Christmas Dinner Train in Chattanooga</a> guide.</p>')
rep('at $280 to $450 a table. On December 8 only December 11 had space.', 'at $280 to $450 a table. On December 9 only December 11 had space.')
rep('but no Santa. Adults $26, children $17.</p>',
    f'but no Santa. Adults $26, children $17. See our <a href="{LIG}">Holiday Lights Train in Chattanooga</a> guide.</p>')

# 7. Sources, dates, structured data -------------------------------------------------------------------------------
rep('<li>Tennessee Valley Railroad Museum booking calendar on FareHarbor (seat status), read December 8, 2026</li></ul><p>Dates, times, prices, policies and history come from the museum&rsquo;s own website and booking calendar, read December 8, 2026;',
    '<li>Tennessee Valley Railroad Museum booking calendar and booking pages on FareHarbor (seat status and fares), read December 9, 2026</li><li><a href="https://npgallery.nps.gov/GetAsset/a190f1d0-1ec7-465e-bcac-5af2e8a6724f" target="_blank" rel="noopener">National Register of Historic Places: Chattanooga, Harrison, Georgetown &amp; Charleston Railroad Tunnel (Missionary Ridge Tunnel), nomination and additional documentation<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul><p>Dates, times, prices, policies and history come from the museum&rsquo;s own website and booking calendar, read December 8 and 9, 2026, and for the tunnel&rsquo;s history its National Register nomination;')
rep('Chattanooga, Tennessee &middot; Updated December 8, 2026 &middot;', 'Chattanooga, Tennessee &middot; Updated December 9, 2026 &middot;')
rep('mostly sold out as of December 8, 2026"}', 'mostly sold out as of December 9, 2026"}')
rep('all remaining trains open as of December 8, 2026"}', 'all remaining trains open as of December 9, 2026"}')
rep('"value": "November 28 to December 13 from Summerville, GA; $24"}', '"value": "November 28 to December 13 from Summerville, GA; $24; sold out as of December 9, 2026"}')
rep('mostly sold out as of December 8.",', 'mostly sold out as of December 9.",')
rep(', {"@type": "Offer", "name": "Family 4-Pack", "price": 120, "priceCurrency": "USD", "url": "https://fareharbor.com/embeds/book/tvrail/items/262994/", "availability": "https://schema.org/InStock"}', '')
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}"')

# contrast: the breadcrumb's current page (axe, as on the Arcade & Attica and Lebanon pages)
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}</style><nav class="rtt-mp-crumb"')

# contrast (axe, Dec 9): the legend's open chip took the ink color from .amx-chip's !important rule (1.2 to 1 on pine),
# and struck sold-out times were 4.4 to 1; both now meet AA
rep('.rtt-post.rtt-post.amx-page .tvx-full s{text-decoration-thickness:1.5px}',
    '.rtt-post.rtt-post.amx-page .tvx-full s{text-decoration-thickness:1.5px}\n.rtt-post.rtt-post.amx-page .tvx-full{color:#5f554f}\n.rtt-post.rtt-post.amx-page .amx-chip.tvx-open{color:#fff!important}')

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
