PUBLISH_AT = "2026-12-09T10:03:00-08:00"   # the lead sets the real moment, rebuilds and commits right before publishing
# Berkshire Scenic Railway Museum guide to the Colebrookdale standard (batch 7, museum agent C, Dec 9 2026). Every edit
# is a find and replace on the stored post body (berkshire-scenic-railway-museum-lenox-massachusetts.prev.html, taken
# from the public ?format=json item.body stored part) that must match exactly as many times as given.
# Run: python3 tools/museum-posts/berkshire-scenic-railway-museum-lenox-massachusetts.model.py [publish moment]
#   (writes the .html beside it)
#
# Research, December 9 2026. FareHarbor: company berkshiretrains, every item (memberships 666024, gift cards 666247,
# The Tinseliner 668665, Mistletoe Magic 764096, Silent Night on the Rails 764103; no summer or fall ride item). Calendars
# December 2026 to May 2027: the Tinseliner on December 13 (11:30 am, 1:30, 3:30 pm) and December 19 (1, 3, 5 pm);
# Mistletoe Magic and Silent Night on December 12 at 3 and 5 pm; nothing after December 19. All bookable, none sold
# out, exactly the post's board and the ride data. Fares scraped from the book pages (Tinseliner December 19 at 5 pm,
# Mistletoe and Silent Night December 12 at 5 pm), fees included, unchanged from Dec 8: Tinseliner Coach $26.50 /
# $19.08 / $4.24 lap, First Class $37.10 / $21.20 / $5.30 lap, Table for Four $127.20; Mistletoe Adult First Class
# $42.40, Table for Four $148.40; Silent Night Adult Coach $26.50.
# History: the Adams Historical Society and ProAdams marker beside Adams Station, "The Railroad Solved A Problem / The
# Railroad Changed Everything" (transcribed on hmdb.org, marker 232704): cotton by oxcart over the Taconic Hills, a
# $20,000 guaranteed-profit fund, the Pittsfield-North Adams Railroad completed in 1846, six new mills in seven years,
# property values tripled, breakfast in Adams and dinner in Boston, the 1854 passenger station a tavern since passenger
# service ended in 1953. berkshiretrains.org Our History, About (2013 plan, 4 miles rebuilt, a new mile, 2016 from North
# Adams, the 2018 high level platform, more than 10,000 visitors a year, the 2008 Boston Globe list), Lenox Station (the
# old depot burned January 24, 1902; James Clifford & Sons of Lenox, about $13,000, finished July 1903; donated in 1986 by
# George Taylor and Joseph Consolini of Restorations, Inc.; the history page says 1987, both kept and attributed),
# Collection & Artifacts (the roster) and FAQs. The old Sources note said some history first came from Wikipedia: every
# history fact on the page is now on the museum's own pages or the marker, so that line is replaced.
# "Mistletoe Magic" is the train's own name; the house rules keep "magic" off the page, so visible text calls it the
# Mistletoe cabaret train (the FareHarbor button opens the item under its own name). Reported to the lead.
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'berkshire-scenic-railway-museum-lenox-massachusetts'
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

TINS = '/christmas-train-rides/massachusetts/tinseliner-adams'
MIST = '/christmas-train-rides/massachusetts/mistletoe-magic-adams'
SILENT = '/christmas-train-rides/massachusetts/silent-night-on-the-rails-adams'
FHQ = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHQJ = FHQ.replace('&amp;', '&')
CO = 'berkshiretrains'
def fhu(pk): return f'https://fareharbor.com/embeds/book/{CO}/items/{pk}/{FHQ}'
def btn(pk, key, label, go=False):
    return (f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{fhu(pk)}" target="_blank" rel="noopener sponsored" '
            f'data-ke-skip data-no-rbo data-amx-book="{key}">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>')
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
MARKER = 'https://www.hmdb.org/m.asp?m=232704'
TINS_FARE = ('<p class="amx-trip__fare"><b>$19.08 to $127.20</b> projected price: Coach $26.50 ages 13 and up, $19.08 ages 3 to 12 '
             'and $4.24 under 3 on a lap; First Class $37.10 and $21.20; a Table for Four $127.20 for up to four riders. Fees '
             'included. Select the button below to see live pricing.</p>')

# 1. Header line, breadcrumb contrast and 24px link buttons ------------------------------------------------------------
rep('Lenox and Adams, Massachusetts &middot; Updated December 8, 2026 &middot;', 'Lenox and Adams, Massachusetts &middot; Updated December 9, 2026 &middot;')
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link,.rtt-post.rtt-post .amx-page button.amx-link{min-height:24px}</style><nav class="rtt-mp-crumb"')

# 2. Christmas section: no countdown, the train named and linked, a card per day with its projected price, See live
#    pricing to the Tinseliner's own item, the ride page by name, the disclosure; the fare table is #fares ------------
rep('data-teaser="Santa stops at every seat with a gift on the Tinseliner, and only two December days are left to ride."',
    'data-teaser="Santa stops at every seat with a gift on the Tinseliner, which runs from Adams Station through December 19."')
rep('<h2 id="bsr-xmas-h">Tinseliner seats left for December 13 and 19</h2>', '<h2 id="bsr-xmas-h">The Tinseliner: Santa&rsquo;s train from Adams</h2>')
rep('<p>The Tinseliner is the museum&rsquo;s holiday train out of Adams, and it has run since the day after Thanksgiving.',
    f'<p><a href="{TINS}">The Tinseliner</a> is the museum&rsquo;s holiday train out of Adams, and it has run since the day after Thanksgiving.')
rep('The trip runs about 75 minutes, Adams to North Adams and back through the Hoosac Valley. Two Tinseliner days are left. Every departure below was open on the museum&rsquo;s FareHarbor calendar when we checked; tap a time to pick seats.</p>',
    'The trip runs about 75 minutes, Adams to North Adams and back through the Hoosac Valley, and the season ends on December 19. Every departure below was open on the museum&rsquo;s FareHarbor calendar when we checked; tap a time to pick seats.</p>')
rep('<li><b>Sat, Dec 12</b><span>Mistletoe Magic, adults only, about 60 minutes<br>',
    f'<li><b>Sat, Dec 12</b><span><a href="{MIST}">Mistletoe cabaret train</a>, adults only, about 60 minutes<br>')
rep('<br>Silent Night on the Rails, adults only, about 60 minutes<br>', f'<br><a href="{SILENT}">Silent Night on the Rails</a>, adults only, about 60 minutes<br>')
rep('<li><b>Sun, Dec 13</b><span>The Tinseliner, all ages, about 75 minutes<br>', f'<li><b>Sun, Dec 13</b><span><a href="{TINS}">The Tinseliner</a>, all ages, about 75 minutes<br>')
rep('<li><b>Sat, Dec 19</b><span>The Tinseliner, all ages, about 75 minutes<br>', f'<li><b>Sat, Dec 19</b><span><a href="{TINS}">The Tinseliner</a>, all ages, about 75 minutes<br>')
rep('Times and seat status from the museum&rsquo;s FareHarbor calendars, checked December 8, 2026.', 'Times and seat status from the museum&rsquo;s FareHarbor calendars, checked December 9, 2026.')
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>3</b><span>trains Sun, Dec 13</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-tinseliner"><div class="amx-trip__n"><b>13</b><span>Dec</span></div>')
rep('so the 3:30 pm train comes back to the platform just as the winter light goes.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/berkshiretrains/items/668665/calendar/2026/12/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="tins-cal">Tinseliner calendar<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-btn" href="/christmas-train-rides/massachusetts/tinseliner-adams">Our Tinseliner ride guide</a></div>',
    'so the 3:30 pm train comes back to the platform just as the winter light goes.</p>' + TINS_FARE
    + '<div class="amx-trip__act">' + btn(668665, 'tins-13', 'See live pricing', True)
    + f'<a class="amx-link" href="{TINS}">The Tinseliner in Adams: our full guide</a></div>')
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>3</b><span>trains Sat, Dec 19</span></div>',
    '<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>19</b><span>Dec</span></div>')
rep('so pack a snack.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/berkshiretrains/items/668665/calendar/2026/12/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="tins-19">Book December 19<span class="rtt-sr"> (opens in a new tab)</span></a></div></div></li>\n</ol>',
    'so pack a snack.</p>' + TINS_FARE
    + '<div class="amx-trip__act">' + btn(668665, 'tins-19', 'See live pricing', True)
    + f'<a class="amx-link" href="{TINS}">Tinseliner dates and times in Adams</a></div></div></li>\n</ol>\n' + DISC)
rep('<div class="amx-tbl"><table><caption class="rtt-sr">Tinseliner fares by seat, fees included, as posted December 8, 2026</caption>',
    '<div class="amx-tbl" id="fares" role="region" aria-label="Tinseliner fares by seat" tabindex="0"><table><caption class="rtt-sr">Tinseliner fares by seat, fees included, as posted December 9, 2026</caption>')
rep('<p class="amx-note">Fares, ages, run times and policies from the Tinseliner booking page and the museum&rsquo;s FAQ, read December 8, 2026. The Worker block above links every Massachusetts Santa train; our <a href="/christmas-train-rides/massachusetts">Massachusetts Christmas train guide</a> compares them.</p>',
    f'<p class="amx-note">Fares, ages, run times and policies from the Tinseliner booking page and the museum&rsquo;s FAQ, read December 9, 2026. Every date and time is in our <a href="{TINS}">Tinseliner in Adams guide</a>, and our <a href="/christmas-train-rides/massachusetts">Massachusetts Christmas train guide</a> compares every Santa train in the state.</p>')

# 3. History: the 1846 railroad the Hoosac Valley trains ride, from the Adams Historical Society's marker ----------------
rep('Public agencies have put several million dollars into the project, and the ride now brings more than 10,000 visitors a year to northern Berkshire County.</p>',
    'Public agencies have put several million dollars into the project, the Adams platform went up in 2018, and the ride now brings more than 10,000 visitors a year to northern Berkshire County.</p>\n'
    '<h3 class="amx-h3">The 1846 railroad under the Adams platform</h3>\n'
    '<p>The track the Hoosac Valley trains ride is far older than the museum. The Adams Historical Society tells its story on a marker beside Adams Station. Mill owners in the valley once hauled their cotton over or around the Taconic Hills by oxcart from the Hudson River ports and sent the finished cloth back the same way, and bankruptcies were common. Businessmen in North Berkshire talked the railroad into building north from Pittsfield by promising it a guaranteed profit from a $20,000 fund of their own, and in 1846 the Pittsfield and North Adams Railroad was finished.</p>\n'
    '<p>It changed the town. Six new mills went up in seven years and property values tripled; a traveler could eat breakfast in Adams and have dinner in Boston, at about 10 miles an hour. The trains also brought new mill workers, starting with immigrants from Ireland, and in the 1930s ski trains brought city people to the new trails on Mount Greylock. The passenger station, built in 1854, has been a tavern since passenger service ended in 1953. The museum&rsquo;s 1955 Budd car is, in the museum&rsquo;s words, historically accurate for this route.</p>')
rep('<li><b>1983</b><span>John W. Herbert writes &ldquo;Steam Dreams.&rdquo;</span></li>',
    '<li><b>1846</b><span>The Pittsfield and North Adams Railroad is finished through Adams.</span></li>\n'
    '<li><b>1953</b><span>Passenger service through Adams ends.</span></li>\n'
    '<li><b>1983</b><span>John W. Herbert writes &ldquo;Steam Dreams.&rdquo;</span></li>')
rep('<li><b>2015</b><span>Fall: the first Hoosac Valley train ride.</span></li>',
    '<li><b>2015</b><span>Fall: the first Hoosac Valley train ride.</span></li>\n<li><b>2018</b><span>The new high level platform opens in Adams.</span></li>')
rep('data-teaser="It began as a 1983 proposal called Steam Dreams, then sold its first tickets from a card table at Lee."',
    'data-teaser="It began as a 1983 proposal called Steam Dreams, and today it runs on an 1846 railroad that made Adams a mill town."')

# 4. Lenox Station: the 1902 fire and the 1903 depot, from the museum's Lenox Station page --------------------------------
rep('tickets are sold on site.</p>\n<div class="amx-depots">',
    'tickets are sold on site.</p>\n'
    '<p>The depot itself is a replacement. The first Lenox station, from about 1850, stood at Housatonic and Crystal Streets and burned to the ground on January 24, 1902. That fall James Clifford &amp; Sons of Lenox began a new one of fieldstone and stucco, estimated at $13,000, and it was finished in July 1903. After the trains stopped in the 1950s it served as a repair shop, a carpentry shop and a warehouse. The museum&rsquo;s Lenox Station page says George Taylor and Joseph Consolini of Restorations, Inc. gave it to the museum in 1986 (its history page says 1987), and volunteers have since put in more than ten thousand hours and $100,000 to bring the outside back to 1903.</p>\n'
    '<div class="amx-depots">')

# 5. The adults-only trains and the other trips: projected prices, See live pricing, the ride pages by name, alerts -----
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>2</b><span>shows Sat, Dec 12</span></div><div class="amx-trip__b"><h3>Mistletoe Magic cabaret train</h3>',
    '<li class="amx-trip amx-trip--xmas" id="ride-mistletoe"><div class="amx-trip__n"><b>12</b><span>Dec</span></div><div class="amx-trip__b"><h3>Mistletoe cabaret train</h3>')
rep('singing as the train rolls through the valley. Seats are sold as Adult First Class at $42.40 or a Table for Four at $148.40, fees included.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/berkshiretrains/items/764096/calendar/2026/12/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="mist">Book Mistletoe Magic<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    'singing as the train rolls through the valley.</p>'
    '<p class="amx-trip__fare"><b>$42.40 to $148.40</b> projected price: Adult First Class $42.40 a seat, or $148.40 for a Table for Four. Fees included. Select the button below to see live pricing.</p>'
    '<div class="amx-trip__act">' + btn(764096, 'mist', 'See live pricing', True)
    + f'<a class="amx-link" href="{MIST}">Mistletoe cabaret train in Adams: our full guide</a></div>')
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>2</b><span>trips Sat, Dec 12</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-silent-night"><div class="amx-trip__n"><b>12</b><span>Dec</span></div>')
rep('just conversation while the Berkshires get dark outside. Adult Coach seats are $26.50, and the museum keeps the numbers small.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/berkshiretrains/items/764103/calendar/2026/12/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="silent">Book Silent Night<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    'just conversation while the Berkshires get dark outside.</p>'
    '<p class="amx-trip__fare"><b>$26.50</b> projected price, Adult Coach, fees included. Select the button below to see live pricing.</p>'
    '<div class="amx-trip__act">' + btn(764103, 'silent', 'See live pricing', True)
    + f'<a class="amx-link" href="{SILENT}">Silent Night on the Rails in Adams: our full guide</a></div>')
rep('Late September to late October is the usual leaf season.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="summer-2027">Alert me for 2027</button></div>',
    'Late September to late October is the usual leaf season.</p>'
    '<p class="amx-trip__fare">Fares are posted with the 2027 dates; no 2027 ride was on sale on December 9, 2026. Select the alert button to hear when the season opens.</p>'
    '<div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="summer-2027">Alert me for 2027</button></div>')
rep('Expect a similar mix next fall. See <a href="/halloween-train-rides/massachusetts">Halloween train rides in Massachusetts</a>.</p>',
    'Expect a similar mix next fall. See <a href="/halloween-train-rides/massachusetts">Halloween train rides in Massachusetts</a>.</p>'
    '<p class="amx-trip__fare">Fall fares are posted with the dates, usually late in the summer. Select the alert button to hear when they go on sale.</p>')
rep('<p>Groups of 20 or more get a discount on summer excursion and fall foliage trains;', DISC + '<p>Groups of 20 or more get a discount on summer excursion and fall foliage trains;')

# 6. Other copy: dates checked, no countdowns, the cabaret train's name, a claim no source supports -----------------------
rep('read December 8, 2026. FareHarbor shows the final price before you pay.</p>', 'read December 9, 2026. FareHarbor shows the final price before you pay.</p>')
rep('<span>Ride on a lap for $4.24 in coach. Pick the 11:30 am Tinseliner on December 13 so the ride ends before nap time,',
    '<span>Ride on a lap for $4.24 in coach. Pick a late-morning Tinseliner when one runs so the ride ends before nap time,')
rep('<li><b>Grown-ups only</b><span>Mistletoe Magic and Silent Night on the Rails on December 12, and the fall ghost tour train.</span></li>',
    f'<li><b>Grown-ups only</b><span>The <a href="{MIST}">Mistletoe cabaret train</a> and <a href="{SILENT}">Silent Night on the Rails</a> on December 12, and the fall ghost tour train.</span></li>')
rep('table for four $127.20 (posted December 8, 2026, fees included).', 'table for four $127.20 (posted December 9, 2026, fees included).')
rep('<dd>The Tinseliner Santa train, Mistletoe Magic cabaret trains and Silent Night on the Rails (adults only) in December;',
    f'<dd>The <a href="{TINS}">Tinseliner</a> Santa train, the <a href="{MIST}">Mistletoe cabaret train</a> and <a href="{SILENT}">Silent Night on the Rails</a> (adults only) in December;')
rep('<p class="rtt-mp-checked">Fares, hours and policies as the museum posts them, checked December 8, 2026.', '<p class="rtt-mp-checked">Fares, hours and policies as the museum posts them, checked December 9, 2026.')
rep(', it has Tripadvisor listings for Lenox and the Hoosac Valley rides, and its Hoosac Valley Facebook page has thousands of followers.</p>',
    ', and it has Tripadvisor listings for Lenox and the Hoosac Valley rides.</p>')

# 7. Sources --------------------------------------------------------------------------------------------------------------
rep('<li><a href="https://fareharbor.com/embeds/book/berkshiretrains/items/668665/calendar/2026/12/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>The Tinseliner on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul>',
    '<li><a href="https://www.berkshiretrains.org/about" target="_blank" rel="noopener">Berkshire Scenic Railway Museum: About<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://www.berkshiretrains.org/lenox-station" target="_blank" rel="noopener">Berkshire Scenic Railway Museum: Lenox Station<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://www.berkshiretrains.org/artifacts" target="_blank" rel="noopener">Berkshire Scenic Railway Museum: Collection and Artifacts<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{fhu(668665)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>The Tinseliner on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{fhu(764096)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>The Mistletoe cabaret train on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{fhu(764103)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Silent Night on the Rails on FareHarbor<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{MARKER}" target="_blank" rel="noopener">Adams Historical Society and ProAdams: &ldquo;The Railroad Solved A Problem&rdquo; marker at Adams Station (text on the Historical Marker Database)<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul>')
rep('read December 8, 2026; the fire and the B&amp;M 6126 appeal are from the museum&rsquo;s home page. Some history first came from Wikipedia and was checked against the museum&rsquo;s own history page. Photos are the museum&rsquo;s own.</p>',
    'read December 9, 2026; the fire and the B&amp;M 6126 appeal are from the museum&rsquo;s home page. The museum&rsquo;s history comes from its Our History, About and Lenox Station pages, and the story of the 1846 railroad through Adams from the Adams Historical Society&rsquo;s marker beside the platform. Photos are the museum&rsquo;s own.</p>')

# 8. FAQ (and the FAQPage text that mirrors it) -----------------------------------------------------------------------------
faq(1, 'all open on December 8, 2026.', 'all open on December 9, 2026.')
faq(1, f'<a href="{TINS}">Our Tinseliner guide</a> has more.', f'Our <a href="{TINS}">Tinseliner in Adams guide</a> has every date.')
faq(2, 'Group discounts do not apply to the Tinseliner.</p>', 'Group discounts do not apply to the Tinseliner. The <a href="#fares">fare table</a> has every seat.</p>')
faq(6, 'The 2027 dates were not posted on December 8, 2026;', 'The 2027 dates were not posted on December 9, 2026;')
faq(11, '<summary>What are Mistletoe Magic and Silent Night on the Rails?</summary>', '<summary>What are the Mistletoe cabaret train and Silent Night on the Rails?</summary>')
faq(11, 'Mistletoe Magic is a cabaret with vocalists Samantha Talora and Ron Ramsay,',
    f'The <a href="{MIST}">Mistletoe cabaret train</a> has vocalists Samantha Talora and Ron Ramsay,')
faq(11, 'Silent Night is a quiet decorated car with holiday music for couples, $26.50 a seat.</p>',
    f'<a href="{SILENT}">Silent Night on the Rails</a> is a quiet decorated car with holiday music for couples, $26.50 a seat.</p>')
rep('all open on December 8, 2026. Each trip is about 75 minutes with decorations, music, letters to Santa and a gift for every child. Our Tinseliner guide has more."}',
    'all open on December 9, 2026. Each trip is about 75 minutes with decorations, music, letters to Santa and a gift for every child. Our Tinseliner in Adams guide has every date."}')
rep('Group discounts do not apply to the Tinseliner."}', 'Group discounts do not apply to the Tinseliner. The fare table has every seat."}')
rep('The 2027 dates were not posted on December 8, 2026; the ticket alert on this page will tell you when they are."}',
    'The 2027 dates were not posted on December 9, 2026; the ticket alert on this page will tell you when they are."}')
rep('"name": "What are Mistletoe Magic and Silent Night on the Rails?"', '"name": "What are the Mistletoe cabaret train and Silent Night on the Rails?"')
rep('Mistletoe Magic is a cabaret with vocalists Samantha Talora and Ron Ramsay, from $42.40 a seat or $148.40 for a table of four. Silent Night is a quiet decorated car with holiday music for couples, $26.50 a seat."}',
    'The Mistletoe cabaret train has vocalists Samantha Talora and Ron Ramsay, from $42.40 a seat or $148.40 for a table of four. Silent Night on the Rails is a quiet decorated car with holiday music for couples, $26.50 a seat."}')

# 9. Structured data: offers point at each train's own FareHarbor item with the commission tags; publish date; the
#    page image is the header photo, not the book's watercolor ------------------------------------------------------------
for pk in (668665, 764096, 764103):
    rep(f'"url": "https://fareharbor.com/embeds/book/berkshiretrains/items/{pk}/calendar/2026/12/"',
        f'"url": "https://fareharbor.com/embeds/book/berkshiretrains/items/{pk}/{FHQJ}"')
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"', f'"datePublished": "{PUB}", "dateModified": "{PUB}"')
RALLY_URL = 'https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_1200/Rally_Takes_The_Train_Page_4.png'
m = re.search(r'\{"@type": "ImageObject", "url": "' + re.escape(RALLY_URL) + r'", "width": 1200, "height": 1200, "caption": "[^"]*"\}', s)
RALLY = m.group(0)
HERO = 'https://static.wixstatic.com/media/190f49_36e614f7638b471b93ee971a7f2b8efe~mv2.jpg'
HERO_IMG = f'{{"@type": "ImageObject", "url": "{HERO}", "width": 2700, "height": 1340, "caption": "The Roger Williams Budd cars at Lenox Station. Photo: Berkshire Scenic Railway Museum"}}'
rep(f'"primaryImageOfPage": {RALLY}', f'"primaryImageOfPage": {HERO_IMG}')
rep(f'"image": {RALLY}, "thumbnailUrl": "{RALLY_URL}"', f'"image": {HERO_IMG}, "thumbnailUrl": "{HERO}"')

# checks ----------------------------------------------------------------------------------------------------------------
for m in re.finditer(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', s):
    json.loads(m.group(1))
assert 'December 8' not in s, 'a December 8 date is left'
assert 'Rally_Takes_The_Train_Page' not in s
for u in re.findall(r'https://fareharbor\.com/[^"\s<]*', s):
    assert 'asn-ref=rallytakesthetrain-usd' in u and 'ref=rallytakesthetrain-usd' in u.replace('asn-ref=', ''), u[:160]
for a in re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', s):
    assert all(x in a for x in ('asn=fhdn', '_blank', 'sponsored')), a[:160]

def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
V = vis(s)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic', 'Magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of', '&mdash;', '&ndash;', 'Worker', 'Wikipedia']:
    assert V.count(bad) <= (vis(src).count(bad) if bad in ('!',) else 0), (bad, V.count(bad))
assert not re.search(r'\b(seats|days|dates|trains|runs|departures) (are )?left\b', V, re.I), 'a countdown is left'
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest(), len(src))
print('new ', hashlib.sha256(s.encode()).hexdigest(), len(s))
