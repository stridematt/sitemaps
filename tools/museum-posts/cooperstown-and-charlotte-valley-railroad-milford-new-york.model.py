PUBLISH_AT = "2026-12-09T12:00:00-08:00"   # the lead sets the real moment, rebuilds and commits right before publishing
# Cooperstown & Charlotte Valley Railroad guide to the Colebrookdale standard (batch 7, museum agent B, Dec 9 2026).
# Every edit is a find and replace on the stored post body (cooperstown-and-charlotte-valley-railroad-milford-new-york
# .prev.html, the public ?format=json item.body stored part) that must match exactly as many times as given.
# Run: python3 tools/museum-posts/cooperstown-and-charlotte-valley-railroad-milford-new-york.model.py [publish moment]
#   (writes the .html beside it)
#
# Research, December 9 2026. FareHarbor: company cooperstownandcharlottevalleyrailroad (a commission company in
# fhdn.js), every item. The Santa Claus Express is five items, one per car: Gold Standard Coach 662648, Blue Standard
# Coach 762033, Purple Premium Coach 664500, Purple Lounge Seats 664502, Red Coach Tables 665263. The December calendar
# has 11 am and 3 pm on December 12, 13, 19 and 20 in every car (December 5 and 6 have passed). Seats left on December
# 9: Lounge Dec 12 11 am, Blue Dec 12 3 pm, Premium Dec 13 3 pm, Blue Dec 19 3 pm, Gold and Premium Dec 20 11 am; every
# other car and time, and every Red Car table, sold out (the same as the post's December 8 board). Fares scraped from
# the book pages: Gold and Blue $32 adults 13+, $27 seniors 62+ and kids 2 to 12; Premium and Lounge $40 and $35;
# infants under 2 free on a lap. 2027 items, every date from the calendar API: Easter Bunny Express 768163 (Mar 20, 21,
# 27 at 11 and 3), Dinosaur Express 775516 (May 1 and 2 at 11 and 3), Pirate Adventure 775549 (Jun 12 and 13 at 11 and
# 3), Train Robbery 775518 (noon: Jun 26, Jul 3, 24, 31, Aug 14, 21, Sep 4, 11, 25), Ice Cream Express 662583 (3 pm: Jul
# 3, 24, Aug 14, Sep 4, 25), Fall Foliage Express 775525 (10, 1 and 4: Oct 2, 3, 9, 10, 16, 17), Pumpkin Patch Express
# 665272 (11 and 3: Oct 23, 24, 30). The post still said Train Robbery ran only June 26 and July 3, the Ice Cream
# Express only July 3, and that fall dates were not posted. Fares (book pages): Easter, Dinosaur and Train Robbery
# Standard $25, Premium or Lounge $32, a Coach Table for up to four $135; Fall Foliage $19, $25, table $120, caboose for
# up to 10 $250; Pirate $25, Pumpkin Patch $25 and Ice Cream $19 a seat, ages 2 and up; infants free on a lap.
# History: cooperstowntrain.com, History of the CACV (1865 articles, first train July 14, 1869, six-foot gauge, the 16
# miles "narrowed up" on May 28, 1876 "the work being completed by 4 p.m.", the 1888 company formed because Thomas
# Cornell was "procrastinating", Davenport Center in February 1890, Cornell's death on March 30, 1890, NRHS purchase
# 1996, excursions 1999). William G. Pomeroy Foundation marker "Railroad Junction" (2025, a grant to the Leatherstocking
# Railway Historical Society): the wye at Cooperstown Junction, excursions on 8 miles of the northern portion, the
# southern half connecting to the former D&H line, now Norfolk Southern. The page is Museum Verified (November 2, 2026),
# so every reviewed fact stays; Wikipedia stays in Sources until Matt decides (playbook section 10).
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'cooperstown-and-charlotte-valley-railroad-milford-new-york'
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

CO = 'cooperstownandcharlottevalleyrailroad'
RIDE = '/christmas-train-rides/new-york/santa-claus-express-milford'
FHQ = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHQJ = FHQ.replace('&amp;', '&')
def fhu(pk): return f'https://fareharbor.com/embeds/book/{CO}/items/{pk}/{FHQ}'
def btn(pk, key, label, go=False):
    return (f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{fhu(pk)}" target="_blank" rel="noopener sponsored" '
            f'data-ke-skip data-no-rbo data-amx-book="{key}">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>')
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
HIST = 'https://www.cooperstowntrain.com/history-of-the-cooperstown-and-charlotte-valley/'
MARKER = 'https://www.wgpfoundation.org/historic-markers/railroad-junction/'
TIERS = 'Standard Coach $25, Premium Coach or Lounge Seats $32, a Coach Table for up to four $135; under 2 free on a lap'

# 1. Header line, glance panel ----------------------------------------------------------------------------------------
rep('Milford, New York &middot; Updated October 19, 2026 &middot;', 'Milford, New York &middot; Updated December 9, 2026 &middot;')
rep('<dd>Themed trains on posted dates only: the 2026 Santa Claus Express runs December 12, 13, 19 and 20 at 11 am and 3 pm; the 2027 season opens with the Easter Bunny Express on March 20</dd>',
    f'<dd>Themed trains on posted dates only: the 2026 <a href="{RIDE}">Santa Claus Express in Milford</a> runs December 12, 13, 19 and 20 at 11 am and 3 pm; the 2027 season opens with the Easter Bunny Express on March 20</dd>')
rep('<dd>Santa Claus Express: Standard Coach $32 adults 13+, $27 seniors 62+ and children 2 to 12; Premium Coach and Lounge Seats $40 and $35; under 2 free on a lap. Themed trains in 2027 from $19 to $25</dd>',
    '<dd>Santa Claus Express: Standard Coach $32 adults 13+, $27 seniors 62+ and children 2 to 12; Premium Coach and Lounge Seats $40 and $35; under 2 free on a lap. Themed trains in 2027 from $19 to $25 a seat</dd>')
rep('<p class="rtt-mp-checked">Dates and fares from the railroad&rsquo;s FareHarbor booking pages, checked December 8, 2026. Confirm before you go.</p>',
    '<p class="rtt-mp-checked">Dates and fares from the railroad&rsquo;s FareHarbor booking pages, checked December 9, 2026. Confirm before you go.</p>')

# 2. Christmas section: a trip card with the projected price, a button per car, the ride page by name, the disclosure ---
rep('<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/cooperstownandcharlottevalleyrailroad/items/662648/calendar/2026/12/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="santa-gold">Gold Car on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-btn" href="https://fareharbor.com/embeds/book/cooperstownandcharlottevalleyrailroad/items/664500/calendar/2026/12/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="santa-premium">Purple Car Premium<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-link" href="/christmas-train-rides/new-york/santa-claus-express-milford">Our Santa Claus Express ride page</a></div></div></div>\n<h3 class="amx-h3" id="seats">',
    '</div></div>\n'
    '<ol class="amx-list" role="list"><li class="amx-trip amx-trip--xmas" id="ride-santa-claus-express"><div class="amx-trip__n"><b>12</b><span>Dec</span></div><div class="amx-trip__b">'
    '<h3>Santa Claus Express</h3>'
    '<p class="amx-trip__k">Saturdays and Sundays, December 12, 13, 19 and 20, 2026, at 11 am and 3 pm from the Milford Depot. About two and a half hours, a 10-mile round trip with no stop to get off.</p>'
    '<p>Santa, Mrs. Claus and their helpers in decorated cars, holiday music and goodies, and the present you leave at the Reindeer Shack handed to your child on board. Each car is its own ticket, and a whole group bought in one order sits in the same car.</p>'
    '<p class="amx-trip__fare"><b>$27 to $40</b> projected price: Standard Coach in the Gold or Blue Car $32 ages 13 and up, $27 seniors 62+ and ages 2 to 12; Premium Coach or Lounge Seats in the Purple Car $40 and $35; under 2 free on a lap. The Red Car tables are sold out on every 2026 train. Select a button below to see live pricing.</p>'
    '<div class="amx-trip__act">' + btn(662648, 'santa-gold', 'Gold Car', True) + btn(762033, 'santa-blue', 'Blue Car')
    + btn(664500, 'santa-premium', 'Purple Car Premium') + btn(664502, 'santa-lounge', 'Purple Car Lounge')
    + f'<a class="amx-link" href="{RIDE}">Santa Claus Express in Milford: our full guide</a></div></div></li></ol>' + DISC + '\n'
    '<h3 class="amx-h3" id="seats">')
rep('<p>On December 8 the railroad&rsquo;s FareHarbor calendar showed only 6 car and time combinations still open; everything struck through is sold out. Each open chip goes straight to that car on that train. FareHarbor&rsquo;s own count that day was down to a few seats on each, so if one is open, book it rather than waiting.</p>',
    '<p>On December 9, 2026 the railroad&rsquo;s FareHarbor calendar still had seats in only a few car and time combinations; everything struck through was sold out that day. Each open chip goes straight to that car on that train. FareHarbor showed only a few seats left on each, so if one is open, book it rather than waiting.</p>')
rep('<div class="amx-tbl"><table><caption class="rtt-sr">Santa Claus Express fares by car, 2026</caption>',
    '<div class="amx-tbl" id="fares" role="region" aria-label="Santa Claus Express fares by car" tabindex="0"><table><caption class="rtt-sr">Santa Claus Express fares by car, 2026</caption>')
rep('<p class="amx-note">Standard fares from the Gold Car listing; Premium and Lounge fares from their booking pages. Lap babies under 2 ride free in every car.</p>',
    f'<p class="amx-note">Fares from each car&rsquo;s FareHarbor booking page on December 9, 2026 (the Gold and Blue Cars cost the same). Lap babies under 2 ride free in every car. Every date is in our <a href="{RIDE}">Santa Claus Express in Milford guide</a>.</p>')
rep('<li><b>If every chip is gone:</b> Santa trains still running within a long drive include the <a href="/museums/saratoga-corinth-and-hudson-railway-new-york">Saratoga Corinth &amp; Hudson Railway&rsquo;s Candy Cane trains in Corinth</a> and the <a href="/museums/catskill-mountain-railroad-kingston-new-york">Catskill Mountain Railroad&rsquo;s Polar Express in Kingston</a>; our',
    '<li><b>If every chip is gone:</b> Christmas trains within a long drive include the Saratoga Corinth &amp; Hudson Railway&rsquo;s <a href="/christmas-train-rides/new-york/candy-cane-express-corinth">Candy Cane Express in Corinth</a>, which runs through December 20, and the Catskill Mountain Railroad&rsquo;s <a href="/christmas-train-rides/new-york/polar-express-train-ride-kingston">Polar Express train ride in Kingston</a>, through December 30; our')
rep('as reviewed by the Leatherstocking Railway Historical Society. Checked December 8, 2026.</p></section>',
    'as reviewed by the Leatherstocking Railway Historical Society. Checked December 9, 2026.</p></section>')
# the chips that are sold out keep their line-through but lose the 55% fade (contrast); targets and the breadcrumb
rep('.rtt-post.rtt-post.amx-page .amx-chip.ccv-full{opacity:.55;text-decoration:line-through;cursor:default;background:#e9e2d8!important;color:#6b5f55!important;border-color:#e9e2d8!important}',
    '.rtt-post.rtt-post.amx-page .amx-chip.ccv-full{text-decoration:line-through;cursor:default;background:#efe9e1!important;color:#5f554f!important;border-color:#e2d9cc!important}')
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}</style><nav class="rtt-mp-crumb"')

# 3. History: the railroad's own history and the Pomeroy Foundation marker -------------------------------------------
rep('In May 1876 crews narrowed all 16 miles to standard gauge.',
    'On May 28, 1876 crews narrowed all 16 miles to standard gauge, and the railroad&rsquo;s own history notes the work was finished by 4 p.m. that day.')
rep('Today the railroad is run by the Leatherstocking Railway Historical Society, a 501(c)(3) nonprofit educational corporation, and every job on it, from the throttle to the Facebook inbox, is done by volunteers.</p>',
    'Today the railroad is run by the Leatherstocking Railway Historical Society, a 501(c)(3) nonprofit educational corporation, and every job on it, from the throttle to the Facebook inbox, is done by volunteers.</p>\n'
    '<p>A William G. Pomeroy Foundation historic marker, put up with the society in 2025, tells the junction end of the story. The 1869 line met the Albany and Susquehanna at a hamlet that came to be called Cooperstown Junction, on a wye: three tracks joined by switches, so a train could turn around and head back. The excursions use the northern 8 miles of the 16, and the southern half still connects to the old Delaware and Hudson main line, now run by Norfolk Southern.</p>')
rep('<p class="amx-note">History from Wikipedia&rsquo;s Cooperstown and Charlotte Valley Railroad article and the D&amp;H corporate history it cites; equipment from the railroad&rsquo;s site and the page the Leatherstocking Railway Historical Society reviewed in November 2026. Read December 8, 2026.</p>',
    f'<p class="amx-note">History from the railroad&rsquo;s own <a href="{HIST}" target="_blank" rel="noopener">history of the line<span class="rtt-sr"> (opens in a new tab)</span></a>, the William G. Pomeroy Foundation&rsquo;s Railroad Junction marker, and Wikipedia&rsquo;s Cooperstown and Charlotte Valley Railroad article with the D&amp;H corporate history it cites; equipment from the railroad&rsquo;s site and the page the Leatherstocking Railway Historical Society reviewed in November 2026. Read December 9, 2026.</p>')
rep('<li><b>May 1876</b><span>All 16 miles are regauged to standard gauge.</span></li>',
    '<li><b>May 28, 1876</b><span>All 16 miles are regauged to standard gauge in one day, the work finished by 4 p.m.</span></li>')

# 4. 2027 trains: every date on sale, a projected price line and See live pricing on every card, the disclosure ------
rep('<p>Outside December the railroad runs a string of themed weekends rather than a daily timetable, all from the Milford Depot and all booked ahead on FareHarbor. These are the 2027 trains already listed on December 8, plus the fall trips that come back every year.</p>',
    '<p>Outside December the railroad runs a string of themed weekends rather than a daily timetable, all from the Milford Depot and all booked ahead on FareHarbor. Every 2027 train below, the fall trips included, was on sale on December 9, 2026.</p>')
def card(old_act, fare, pk, key, go=False):
    rep(old_act, f'<p class="amx-trip__fare">{fare} Select the button below to see live pricing.</p><div class="amx-trip__act">' + btn(pk, key, 'See live pricing', go) + '</div>')
rep('<h3>Easter Bunny Express</h3><p class="amx-trip__k">11 am and 3 pm, from $25</p><p>The season opener, with the Easter Bunny aboard. FareHarbor lists seats from $25 to $135 depending on the car.</p>',
    '<h3>Easter Bunny Express</h3><p class="amx-trip__k">March 20, 21 and 27, 2027, at 11 am and 3 pm</p><p>The season opener, with the Easter Bunny aboard.</p>')
card('<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/cooperstownandcharlottevalleyrailroad/items/768163/calendar/2027/03/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="easter">Easter Bunny Express<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
     f'<b>$25 to $135</b> projected price: {TIERS}.', 768163, 'easter', True)
rep('<h3>Dinosaur Express</h3><p class="amx-trip__k">11 am and 3 pm</p><p>Dinosaur themed fun that the railroad calls its toddler and young kid favorite every year. FareHarbor lists seats from $25 to $135 depending on the car.</p>',
    '<h3>Dinosaur Express</h3><p class="amx-trip__k">May 1 and 2, 2027, at 11 am and 3 pm</p><p>Dinosaur themed fun that the railroad calls its toddler and young kid favorite every year.</p>')
card('<div class="amx-trip__act"><a class="amx-btn" href="https://fareharbor.com/embeds/book/cooperstownandcharlottevalleyrailroad/items/775516/calendar/2027/05/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="dino">Dinosaur Express<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
     f'<b>$25 to $135</b> projected price: {TIERS}.', 775516, 'dino')
rep('<h3>Pirate Adventure Express</h3><p class="amx-trip__k">New for 2027, from $25</p><p>A new pirate-themed ride for the 2027 season, 11 am and 3 pm each day.</p>',
    '<h3>Pirate Adventure Express</h3><p class="amx-trip__k">New for 2027: June 12 and 13 at 11 am and 3 pm</p><p>A new pirate-themed ride for the 2027 season.</p>')
card('<div class="amx-trip__act"><a class="amx-btn" href="https://fareharbor.com/embeds/book/cooperstownandcharlottevalleyrailroad/items/775549/calendar/2027/06/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="pirate">Pirate Adventure<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
     '<b>$25</b> projected price a seat, ages 2 and up; under 2 free on a lap.', 775549, 'pirate')
rep('<li class="amx-trip"><div class="amx-trip__n"><b>Jun</b><span>26 and July 3</span></div><div class="amx-trip__b"><h3>Train Robbery</h3><p class="amx-trip__k">Noon, from $25</p><p>Wild West fun, as the railroad puts it, on the old D&amp;H branch. Seats run from $25 to $135 by car.</p>',
    '<li class="amx-trip"><div class="amx-trip__n"><b>Jun</b><span>26 to Sept 25</span></div><div class="amx-trip__b"><h3>Train Robbery</h3><p class="amx-trip__k">Noon on June 26, July 3, 24 and 31, August 14 and 21, and September 4, 11 and 25, 2027; about 90 minutes</p><p>Wild West fun, as the railroad puts it, on the old D&amp;H branch.</p>')
card('<div class="amx-trip__act"><a class="amx-btn" href="https://fareharbor.com/embeds/book/cooperstownandcharlottevalleyrailroad/items/775518/calendar/2027/06/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="robbery">Train Robbery<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
     f'<b>$25 to $135</b> projected price: {TIERS}.', 775518, 'robbery')
rep('<li class="amx-trip"><div class="amx-trip__n"><b>2</b><span>hours</span></div><div class="amx-trip__b"><h3>Ice Cream Express</h3><p class="amx-trip__k">July 3 at 3 pm, from $19</p><p>A two-hour summer ride for all ages with ice cream for every passenger.</p>',
    '<li class="amx-trip"><div class="amx-trip__n"><b>Jul</b><span>3 to Sept 25</span></div><div class="amx-trip__b"><h3>Ice Cream Express</h3><p class="amx-trip__k">3 pm on July 3 and 24, August 14, and September 4 and 25, 2027</p><p>A summer ride for all ages with ice cream for every passenger; the railroad&rsquo;s listing calls it two hours.</p>')
card('<div class="amx-trip__act"><a class="amx-btn" href="https://fareharbor.com/embeds/book/cooperstownandcharlottevalleyrailroad/items/662583/calendar/2027/07/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="icecream">Ice Cream Express<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
     '<b>$19</b> projected price a seat, ages 2 and up; under 2 free on a lap.', 662583, 'icecream')
rep('<li class="amx-trip"><div class="amx-trip__n"><b>90</b><span>minutes</span></div><div class="amx-trip__b"><h3>Fall Foliage and Pumpkin Patch trains</h3><p class="amx-trip__k">Autumn, dates post later</p><p>The Fall Foliage Express is a 90-minute run through the Susquehanna River Valley (from $19 to $250 depending on the seat), and the Pumpkin Patch Express, from $25, is the one the railroad bills as great for kids.</p><div class="amx-trip__act"><button type="button" class="amx-link" data-amx-alert="fall">Tell me when fall dates post</button></div></div></li>',
    '<li class="amx-trip"><div class="amx-trip__n"><b>Oct</b><span>2 to 17</span></div><div class="amx-trip__b"><h3>Fall Foliage Express</h3><p class="amx-trip__k">10 am, 1 pm and 4 pm on October 2, 3, 9, 10, 16 and 17, 2027</p><p>A 90-minute run through the Susquehanna River Valley at the height of the color, with the caboose to rent for a group.</p>'
    '<p class="amx-trip__fare"><b>$19 to $250</b> projected price: Standard Coach $19, Premium Coach or Lounge Seats $25, a Coach Table for up to four $120, the caboose for up to 10 $250; under 2 free on a lap. Select the button below to see live pricing.</p>'
    '<div class="amx-trip__act">' + btn(775525, 'foliage', 'See live pricing') + '</div></div></li>\n'
    '<li class="amx-trip"><div class="amx-trip__n"><b>Oct</b><span>23 to 30</span></div><div class="amx-trip__b"><h3>Pumpkin Patch Express</h3><p class="amx-trip__k">11 am and 3 pm on October 23, 24 and 30, 2027</p><p>The fall train the railroad bills as great for kids.</p>'
    '<p class="amx-trip__fare"><b>$25</b> projected price a seat, ages 2 and up; under 2 free on a lap. Select the button below to see live pricing.</p>'
    '<div class="amx-trip__act">' + btn(665272, 'pumpkin', 'See live pricing') + '</div></div></li>')
rep('<p class="amx-note">2027 dates from the railroad&rsquo;s FareHarbor calendars; &ldquo;from&rdquo; prices from its FareHarbor ride list. Checked December 8, 2026.</p></section>',
    DISC + '<p class="amx-note">2027 dates from the railroad&rsquo;s FareHarbor calendars and fares from each train&rsquo;s booking page, checked December 9, 2026.</p></section>')

# 5. Calendar, alerts, FAQ ---------------------------------------------------------------------------------------------
rep('<p>The railroad runs by themed weekends from March to December. Here is how 2027 is shaping up from what is on sale now, with the rest of the pattern from this year.</p>',
    '<p>The railroad runs by themed weekends from March to December. Here is 2027 as it was on sale on December 9, 2026, with the Santa trains following this year&rsquo;s pattern.</p>')
rep('<li><b>June and July</b><span>Pirate Adventure Express June 12 and 13, Train Robbery June 26 and July 3, Ice Cream Express July 3</span></li><li><b>Fall</b><span>Fall Foliage Express and Pumpkin Patch Express; 2027 dates not posted yet</span></li>',
    '<li><b>June</b><span>Pirate Adventure Express June 12 and 13; Train Robbery starts June 26</span></li><li><b>July to September</b><span>Train Robbery at noon on July 3, 24 and 31, August 14 and 21, and September 4, 11 and 25; Ice Cream Express at 3 pm on July 3 and 24, August 14, and September 4 and 25</span></li><li><b>October</b><span>Fall Foliage Express October 2, 3, 9, 10, 16 and 17; Pumpkin Patch Express October 23, 24 and 30</span></li>')
rep('<label><input type="checkbox" name="s" value="fall"><span>Fall Foliage and Pumpkin Patch</span></label>',
    '<label><input type="checkbox" name="s" value="fall"><span>Fall Foliage and Pumpkin Patch reminders</span></label>')
FAQ1_OLD = 'Almost. On December 8, 2026 the FareHarbor calendar had only 6 open car and time combinations left across December 12, 13, 19 and 20, each with a few seats; every Red Car table was gone. The seat board on this page links straight to the open ones.'
FAQ1_NEW = 'Almost. On December 9, 2026 the FareHarbor calendar still had a few seats in some cars on December 12, 13, 19 and 20, and every Red Car table was gone. The seat board on this page links straight to the open ones.'
faq(1, FAQ1_OLD, FAQ1_NEW)
rep(f'"text": "{FAQ1_OLD}"', f'"text": "{FAQ1_NEW}"')
faq(2, 'at 11 am and 3 pm from the Milford Depot.</p>', f'at 11 am and 3 pm from the Milford Depot. Every date and car is in our <a href="{RIDE}">Santa Claus Express in Milford guide</a>.</p>')
faq(3, 'Children under 2 ride free on a lap. Prices as listed on FareHarbor on December 8, 2026.</p>',
    'Children under 2 ride free on a lap. Prices as listed on FareHarbor on December 9, 2026; the <a href="#fares">fare table</a> has every car.</p>')
rep('Children under 2 ride free on a lap. Prices as listed on FareHarbor on December 8, 2026."', 'Children under 2 ride free on a lap. Prices as listed on FareHarbor on December 9, 2026."')
FAQ7_OLD = 'Already on sale: the Easter Bunny Express March 20, 21 and 27, the Dinosaur Express May 1 and 2, the new Pirate Adventure Express June 12 and 13, Train Robbery June 26 and July 3 and the Ice Cream Express July 3. Fall Foliage and Pumpkin Patch dates post later.'
FAQ7_NEW = 'Already on sale: the Easter Bunny Express March 20, 21 and 27, the Dinosaur Express May 1 and 2, the new Pirate Adventure Express June 12 and 13, Train Robbery on nine Saturdays from June 26 to September 25, the Ice Cream Express on five from July 3 to September 25, the Fall Foliage Express October 2 to 17 and the Pumpkin Patch Express October 23, 24 and 30.'
faq(7, FAQ7_OLD, FAQ7_NEW + ' Fares are in the 2027 trains section above.')
rep(f'"text": "{FAQ7_OLD}"', f'"text": "{FAQ7_NEW}"')

# 6. Sources -----------------------------------------------------------------------------------------------------------
rep('<li><a href="https://en.wikipedia.org/wiki/Cooperstown_and_Charlotte_Valley_Railroad" target="_blank" rel="noopener">Cooperstown and Charlotte Valley Railroad on Wikipedia<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    f'<li><a href="{HIST}" target="_blank" rel="noopener">Cooperstown &amp; Charlotte Valley Railroad: History of the CACV<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{MARKER}" target="_blank" rel="noopener">William G. Pomeroy Foundation: Railroad Junction historic marker<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://en.wikipedia.org/wiki/Cooperstown_and_Charlotte_Valley_Railroad" target="_blank" rel="noopener">Cooperstown and Charlotte Valley Railroad on Wikipedia<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="https://www.cooperstowntrain.com/santa-claus-express/" target="_blank" rel="noopener">Santa Claus Express on the railroad&rsquo;s site<span class="rtt-sr"> (opens in a new tab)</span></a></li>')
rep('<li><a href="https://fareharbor.com/embeds/book/cooperstownandcharlottevalleyrailroad/items/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Every Cooperstown &amp; Charlotte Valley train on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    f'<li><a href="{fhu(662648)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Santa Claus Express on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://fareharbor.com/embeds/book/cooperstownandcharlottevalleyrailroad/items/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Every Cooperstown &amp; Charlotte Valley train on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a></li>')
rep('<p>Santa Claus Express seat status and fares come from the railroad&rsquo;s FareHarbor booking pages, the ride descriptions from its own site and the page its volunteers reviewed in November 2026, and the history from Wikipedia. Checked December 8, 2026.</p>',
    '<p>Santa Claus Express seat status and fares, and every 2027 date and fare, come from the railroad&rsquo;s FareHarbor booking pages; the ride descriptions from its own site and the page its volunteers reviewed in November 2026; the history from the railroad&rsquo;s own history of the line, the William G. Pomeroy Foundation&rsquo;s Railroad Junction marker and Wikipedia. Checked December 9, 2026.</p>')

# 7. Structured data: commission tags on every FareHarbor URL, the new dates and fares, publish date, photo ------------
n_fh = len(re.findall(r'"https://fareharbor\.com/embeds/book/cooperstownandcharlottevalleyrailroad/items/\d+/"', s))
assert n_fh == 11, n_fh
s = re.sub(r'"https://fareharbor\.com/embeds/book/cooperstownandcharlottevalleyrailroad/items/(\d+)/"',
           lambda m: f'"https://fareharbor.com/embeds/book/{CO}/items/{m.group(1)}/{FHQJ}"', s)
rep('"description": "Wild West themed ride, June 26 and July 3, 2027 at noon."',
    '"description": "Wild West themed ride at noon on June 26, July 3, 24 and 31, August 14 and 21, and September 4, 11 and 25, 2027."')
rep('"description": "Two-hour summer ride with ice cream for every passenger, July 3, 2027 at 3 pm."',
    '"description": "Summer ride with ice cream for every passenger at 3 pm on July 3 and 24, August 14, and September 4 and 25, 2027."')
rep('"name": "Seats from", "price": "25", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://fareharbor.com/embeds/book/cooperstownandcharlottevalleyrailroad/items/768163/',
    '"name": "Standard Coach", "price": "25", "priceCurrency": "USD", "availability": "https://schema.org/InStock", "url": "https://fareharbor.com/embeds/book/cooperstownandcharlottevalleyrailroad/items/768163/')
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"', f'"datePublished": "{PUB}", "dateModified": "{PUB}"')
rep('"description": "Cooperstown & Charlotte Valley Railroad rides from the restored 1869 depot in Milford, New York, with fares about $22 to $37. See schedule, map and tickets."',
    '"description": "Cooperstown train ride tickets for 2026: every Santa, Easter, dinosaur, pirate and fall train from the Milford depot, with dates, cars and live prices."', 2)
# the share card and the article's image: the header photo, not the book's watercolor
RALLY = '{"@type": "ImageObject", "url": "https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_1200/Rally_Takes_The_Train_Page_4.png", "width": 1200, "height": 1200, "caption": "Watercolor from Rally Takes the Train: Dad gives Rally the corgi a boost up the big train stairs"}'
HERO = 'https://www.rallytakesthetrain.com/s/nnxia7q03bmncja1pfo3scywtc7qe1'
HERO_IMG = f'{{"@type": "ImageObject", "url": "{HERO}", "width": 1600, "height": 1200, "caption": "A holiday evening at the Milford Depot. Photo: Cooperstown & Charlotte Valley Railroad"}}'
n_r = s.count(RALLY)
assert n_r == 3, n_r
s = s.replace(RALLY, HERO_IMG)
rep('"thumbnailUrl": "https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_1200/Rally_Takes_The_Train_Page_4.png"', f'"thumbnailUrl": "{HERO}"')

# checks ----------------------------------------------------------------------------------------------------------------
for m in re.finditer(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', s):
    json.loads(m.group(1))
assert 'December 8' not in s, 'a December 8 date is left'
assert '/calendar/2026/12/' not in s and '/calendar/2027/' not in s
assert 'Rally_Takes_The_Train_Page_4' not in s
for u in re.findall(r'https://fareharbor\.com/[^"\s<]*', s):
    assert 'asn-ref=rallytakesthetrain-usd' in u and 'ref=rallytakesthetrain-usd' in u.replace('asn-ref=', ''), u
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
