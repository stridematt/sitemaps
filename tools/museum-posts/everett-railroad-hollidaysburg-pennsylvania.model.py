PUBLISH_AT = "2026-12-09T12:00:00-08:00"   # publish moment, Pacific (the lead sets the real one before publishing)
# Everett Railroad guide to the Colebrookdale standard (Dec 9 2026, batch 8, museum agent E). Every edit is a find and
# replace on the stored post body (everett-railroad-hollidaysburg-pennsylvania.prev.html, built from the public
# ?format=json item.body stored part) that must match exactly as many times as given. Run:
#   python3 tools/museum-posts/everett-railroad-hollidaysburg-pennsylvania.model.py [publish moment]
# (writes the .html beside it)
#
# Research, December 9 2026. FareHarbor company everettrailroad, every item's calendar December 2026 to December 2027:
# Santa Express (329746) has its 22 remaining departures, Fridays December 11 and 18 at 5:00 and 6:30 pm, Saturdays
# December 12 and 19 at 10:00, 11:30, 1:00, 3:00 and 4:30, Sundays December 13 and 20 at 12:00, 1:30, 3:00 and 4:30,
# all bookable (the ride data's dates and times match). Spots shown that morning: Dec 12 10 am 28, 11:30 8, 1 pm 2, 3 pm 9;
# Dec 13 noon 8, 1:30 12, 3 pm 12; Dec 19 11:30 50, 1 pm 20; Dec 20 1:30 36; the rest show no count (plenty). Fares from
# its book page (Dec 12, 10 am): coach adults 13 to 64 $32, seniors 65+ $28, youth 2 to 12 $24, under 2 free on a lap;
# First Class Lehigh 100 parlor seat $49, alcove or tables for two $98, Car 1183 tables $98, $147, $196, Car 205 tables
# $98 and $196. Romance on the Rails (599283): February 12 (6 and 8 pm), 13 and 14 (2, 4 and 6 pm), 2027; book page
# (Feb 13, 2 pm): Lehigh 100 parlor seat $49, Lehigh 100 tables for two $90, other tables and alcove for two $98, tables
# for four and the Lehigh 100 private room for two $196. No other item has a 2027 date yet. 2026 fares from the
# railroad's trip pages (projected for 2027): Easter EggSpress adult $25, senior $23, youth $19, First Class $39; Ice
# Cream Special $26, $24, $19, First Class $40 (2026 dates May 24 to September 19, 1 pm); Pumpkin Patch $25, $23, $19,
# First Class $40 (8 miles round trip, 20 minute layover); Steam into the Cove and Steam into the Sunset general $45,
# First Class $79; Autumn Adventure general $47, First Class $79; Picnic at the Spring coach $14 to $24, First Class $48
# diesel, $53 steam; Morrison's Cove Parade coach $13 to $23, First Class $45.
# FareHarbor Santa notes: pick up physical boarding tickets at the ticket window (the QR code is for check-in only);
# coach groups of 16 or more get reserved seating; doorways about 24 to 25 inches.
# History: everettrailroad.com History and Equipment pages (H&BT abandoned March 1954 after 102 years, No. 38 its last
# operable engine used by the scrap contractor; April 1954 the new Everett Railroad Company bought four miles in and
# around Everett and meant to buy No. 38; dormant since 1982; Maples, 21, bought it in 1983 with his college fund;
# August 1984 bauxite train; 1985, 1995, 2015, nearly 35,000 riders in 2023; No. 38 bought at auction in fall 2008).
# ExplorePAHistory.com, Corning and Blossburg Railroad [Bituminous Coal] marker history (WITF and the PHMC): the
# Huntingdon and Broad Top Railroad was completed through the western Broad Top field in 1856, connecting with the
# Pennsylvania Railroad's main line at Huntingdon; a Huntingdon paper: "there is no end to the demand for Broad Top coal."
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'everett-railroad-hollidaysburg-pennsylvania'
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

FH = 'https://fareharbor.com/embeds/book/everettrailroad/items/{}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
def btn(pk, key, label='See live pricing', go=True):
    return (f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{FH.format(pk)}" target="_blank" rel="noopener sponsored" '
            f'data-ke-skip data-no-rbo data-amx-book="{key}">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>')
def fare(lo_hi, detail='', several=False):
    d = f': {detail}' if detail else ''
    return f'<p class="amx-trip__fare"><b>{lo_hi}</b> projected price{d}. Select {"a button" if several else "the button"} below to see live pricing.</p>'

RIDE = '/christmas-train-rides/pennsylvania/santa-express-hollidaysburg'
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
EPH = 'https://explorepahistory.com/hmarker.php?markerId=1-A-2C4'
HERO = 'https://cdn.filestackcontent.com/resize=width:1200/KNZbiEqTQqKFJgp9kbDC'

# 1. Christmas section: no counts that go stale, the date numeral, projected price, See live pricing, the ride page by
#    name, the two-sentence disclosure ---------------------------------------------------------------------------
rep('<h2 id="evx-xmas-h">Santa Express: the last two weekends on Pullman Drive</h2>',
    '<h2 id="evx-xmas-h">Santa Express: December weekends on Pullman Drive</h2>')
rep(' Every child goes home with a small gift. Thanksgiving weekend and the first December weekend have already run; six days are left.</p>',
    ' Every child goes home with a small gift. The 2026 run began Thanksgiving weekend and ends Sunday, December 20.</p>')
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>22</b><span>trains left</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-hollidaysburg"><div class="amx-trip__n"><b>11</b><span>Dec</span></div>')
rep('<p class="amx-trip__k">Fridays December 11 and 18 at 5:00 and 6:30 pm; Saturdays December 12 and 19 from 10 am; Sundays December 13 and 20 from noon; about 1 hour; 244 Pullman Drive</p>',
    '<p class="amx-trip__k">December 11 to 13 and 18 to 20, 2026: Fridays at 5:00 and 6:30 pm; Saturdays at 10:00 and 11:30 am, 1:00, 3:00 and 4:30 pm; Sundays at noon, 1:30, 3:00 and 4:30 pm; about 1 hour; boards at 244 Pullman Drive, Hollidaysburg</p>')
rep('On the morning of December 8 every one of the 22 remaining departures would still take a booking, though some Saturday trains were down to single digits on the railroad&rsquo;s calendar. The railroad itself warns that the Santa Express often sells out well before Christmas.</p>',
    'On the morning of December 9 every one of the 22 remaining departures would still take a booking, though the midday Saturday trains on December 12 showed only a few spots on the railroad&rsquo;s calendar. The railroad itself warns that the Santa Express often sells out well before Christmas.</p>')
rep('<p class="amx-trip__fare">Coach: adults 13 to 64 $32, seniors 65 and up $28, youth 2 to 12 $24, under 2 free on a lap. First Class: $49 a seat in the Lehigh 100 parlor, or tables at $98 for two, $147 for three and $196 for four.</p>',
    fare('$24 to $196', 'coach $32 adults 13 to 64, $28 seniors 65 and up, $24 ages 2 to 12, under 2 free on a lap; First Class $49 a Lehigh 100 parlor seat, or $98 for a table or alcove for two, $147 for a table for three (Car 1183) and $196 for a table for four'))
rep('<a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/everettrailroad/items/329746/calendar/2026/12/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="santa">Pick a Santa Express train<span class="rtt-sr"> (opens in a new tab)</span></a><a class="amx-btn" href="/christmas-train-rides/pennsylvania/santa-express-hollidaysburg">Our Santa Express ride guide</a></div></div></li>\n</ol>',
    btn(329746, 'santa') + f'<a class="amx-link" href="{RIDE}">Santa Express in Hollidaysburg: our full guide</a></div></div></li>\n</ol>\n' + DISC)
# the departure board: today's calendar, every chip without a spots-left count (it goes stale within the hour)
rep('<p>This is the Everett&rsquo;s own FareHarbor calendar as it stood on the morning of December 8, 2026: 22 of 22 remaining trains open. Where the calendar printed a count of spots left, it is shown; those counts move every hour in December, so treat them as a hint, not a promise.</p>',
    f'<p>This is the Everett&rsquo;s own FareHarbor calendar as it stood on the morning of December 9, 2026: 22 of 22 remaining trains open. Seats move every hour in December, so tap a time to see what is left on it. Our <a href="{RIDE}">Santa Express in Hollidaysburg guide</a> has the dates and times too.</p>')
rep(' &middot; <span class="amx-chip evx-open">time <small>9 left</small></span> the calendar showed how many spots were left at that moment</p>', '</p>')
n = len(re.findall(r' <small>\d+ left</small>', s)); assert n == 10, n
s = re.sub(r' <small>\d+ left</small>', '', s)
rep('<div class="amx-depots"><div><h3>Coach</h3>', '<div class="amx-depots" id="fares"><div><h3>Coach</h3>')
rep('or the <b>Lehigh 100</b>, a 1925 office car, with single parlor seats at $49, an alcove for two or tables for two and four.</p></div>',
    f'or the <b>Lehigh 100</b>, a 1925 office car, with single parlor seats at $49, an alcove for two or tables for two and four. Every class books on the same page; our <a href="{RIDE}">Santa Express in Hollidaysburg guide</a> compares them with other Pennsylvania Santa trains.</p></div>')
rep('Boarding starts about 15 minutes before departure and the train leaves on time. Check in at the ticket window with the tickets page on your phone or the name on the booking.</li>',
    'Boarding starts about 15 minutes before departure and the train leaves on time. Check in at the ticket window, where your booking&rsquo;s QR code is exchanged for paper boarding tickets.</li>')
rep('<li><b>Three steps into every car.</b> The Everett is not ADA accessible; each car has three steps with handrails and narrow aisles. If someone needs help boarding, call before you buy.</li>',
    '<li><b>Three steps into every car.</b> The Everett is not ADA accessible; each car has three steps with handrails, narrow aisles and doorways about 24 to 25 inches wide. If someone needs help boarding, call before you buy.</li>\n<li><b>Booking a group?</b> Put everyone on one reservation; coach groups of 16 or more get reserved seating.</li>')
rep('<p class="amx-note">Dates, times and seat status from the Everett Railroad&rsquo;s FareHarbor calendar; fares and seat types from its FareHarbor booking page; inclusions and rules from everettrailroad.com and the FareHarbor booking notes; all read December 8, 2026. Booking buttons open the railroad&rsquo;s own checkout, and Rally earns a small commission at no cost to you.</p></section>',
    '<p class="amx-note">Dates, times and seat status from the Everett Railroad&rsquo;s FareHarbor calendar; fares and seat types from its FareHarbor booking page; inclusions and rules from everettrailroad.com and the FareHarbor booking notes; all read December 9, 2026.</p></section>')

# 2. History: only what the railroad's pages and ExplorePAHistory support, plus the Broad Top coal story ----------------
rep('The Huntingdon &amp; Broad Top Mountain Railroad had hauled coal out of the Broad Top for 102 years when it gave up in March 1954, and the scrap crews started pulling up its rails. That April a new company bought roughly four miles of it around Everett, in Bedford County, so the town would keep its rail service. The Everett Railroad Company ran there for almost three decades, until the business dried up in 1982.</p>',
    'The Huntingdon &amp; Broad Top Mountain Railroad had served the Broad Top for 102 years when it gave up in March 1954, and its last working steam engine, No. 38, was put to work for the scrap contractor pulling up the line. That April a new company bought four miles of it in and around the borough of Everett, in Bedford County, and kept serving its namesake town. The Everett Railroad Company ran there until it went dormant in 1982.</p>\n'
    '<p>The coal had made the line. According to the history behind the state&rsquo;s bituminous coal marker, the Huntingdon and Broad Top was completed through the western part of the isolated Broad Top coal field in 1856, connecting with the Pennsylvania Railroad&rsquo;s main line at Huntingdon, and a Huntingdon paper soon reported that &ldquo;there is no end to the demand for Broad Top coal.&rdquo;</p>')
rep('<p>What happened next is the part people in Blair County still tell. In 1983 a 21-year-old',
    '<p>In 1983 a 21-year-old')
rep('<li><b>1982</b><span>Traffic runs out and the railroad goes dormant. Over the next two years it is abandoned, sold and moved away from Everett.</span></li>',
    '<li><b>1982</b><span>The railroad goes dormant. Over the next two years it is abandoned, sold and moved away from Everett.</span></li>')
rep('<li><b>1954</b><span>In April, a month after',
    '<li><b>1856</b><span>The Huntingdon and Broad Top is completed through the western Broad Top coal field to the Pennsylvania Railroad at Huntingdon.</span></li><li><b>1954</b><span>In April, a month after')
rep('<li><b>2023</b><span>Excursion ridership reaches nearly 35,000 a year, on trains that now run from February to December.</span></li>',
    '<li><b>2008</b><span>Maples buys No. 38, the only Huntingdon &amp; Broad Top engine to survive, at the Knox &amp; Kane auction, bringing the old line&rsquo;s last engine back to the railroad that nearly bought it in 1954.</span></li><li><b>2015</b><span>No. 11 steams again, and the first steam excursion, a Pumpkin Patch Special from the new Hollidaysburg depot to Kladder, carries 7,246 people that year.</span></li><li><b>2023</b><span>Excursion ridership reaches nearly 35,000.</span></li>')
rep('<li><b>2015</b><span>No. 11 steams again, and the first steam excursion, a Pumpkin Patch Special from the new Hollidaysburg depot to Kladder, carries 7,246 people that year.</span></li><li><b>2008</b>',
    '<li><b>2008</b>')
rep('<p class="amx-note">History from the Everett Railroad&rsquo;s history and equipment pages, read December 8, 2026, and the facts on our earlier version of this page.</p></section>',
    f'<p class="amx-note">History from the Everett Railroad&rsquo;s history and equipment pages, read December 9, 2026, and the history behind the Corning and Blossburg Railroad [Bituminous Coal] marker on <a href="{EPH}" target="_blank" rel="noopener">ExplorePAHistory.com<span class="rtt-sr"> (opens in a new tab)</span></a> (the Broad Top coal field and the 1856 line).</p></section>')

# 3. The year's trips: projected price lines (2027 fares where posted, else the railroad's 2026 fares) and See live
#    pricing to each trip's own FareHarbor item; unscheduled seasons keep the alert button first ------------------------
rep('<p class="amx-trip__fare">From $49 a person; the railroad lists seating up to $196.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/everettrailroad/items/599283/calendar/2027/02/?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="romance">Romance on the Rails dates<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
    fare('$49 to $196', '$49 a Lehigh 100 parlor seat; $90 to $98 for a table or alcove for two; $196 for a table for four or the Lehigh 100 private room for two')
    + '<div class="amx-trip__act">' + btn(599283, 'romance') + '</div>')
rep('<p class="amx-trip__fare">The FareHarbor listing showed $19 to $39 for this trip.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="easter">Email me when dates post</button></div>',
    fare('$19 to $39', '2026 fares: $25 adults, $23 seniors, $19 youth, under 2 free, $39 First Class with a souvenir gift')
    + '<div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="easter">Email me when dates post</button>' + btn(357135, 'easter-book', go=False) + '</div>')
rep('<p class="amx-trip__k">June to August, select dates; Sunset trains about 2.5 hours</p><p>The Ice Cream Special is a round trip behind No. 11 with ice cream on board, an easy first long ride for small kids.',
    '<p class="amx-trip__k">Ice Cream Special on select dates from May to September at 1 pm, about 2 hours; Steam into the Sunset June to August at 6 pm, about 2.5 hours</p><p>The Ice Cream Special is a round trip behind No. 11 to Roaring Spring station, where everyone picks chocolate or vanilla ice cream, an easy first long ride for small kids.')
rep('Steam into the Sunset leaves in the evening and is timed for golden hour over the farmland.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="summer">Email me when dates post</button></div>',
    'Steam into the Sunset leaves in the evening and is timed for golden hour over the farmland.</p>'
    + fare('$19 to $79', '2026 fares: Ice Cream Special $26 adults, $24 seniors, $19 youth, $40 First Class; Steam into the Sunset $45, $79 First Class', several=True)
    + '<div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="summer">Email me when dates post</button>'
    + btn(297013, 'icecream', 'Ice Cream Special', go=False) + btn(297015, 'sunset', 'Steam into the Sunset', go=False) + '</div>')
rep('Pick the steam or the diesel listing when you book.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="summer">Email me when dates post</button></div>',
    'Pick the steam or the diesel listing when you book; bring your own picnic or add a $15 boxed lunch.</p>'
    + fare('$14 to $53', '2026 fares: coach $14 to $24; First Class with a boxed meal $48 diesel, $53 steam', several=True)
    + '<div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="summer">Email me when dates post</button>'
    + btn(471840, 'picnic-diesel', 'Picnic, diesel', go=False) + btn(726412, 'picnic-steam', 'Picnic, steam', go=False) + '</div>')
rep('it is the trip for older kids and rail fans.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="fall">Email me when dates post</button></div>',
    'it is the trip for older kids and rail fans.</p>'
    + fare('$45 to $79', '2026 fares: Steam into the Cove $45, Autumn Adventure $47, First Class $79 on both with a boxed lunch', several=True)
    + '<div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="fall">Email me when dates post</button>'
    + btn(635791, 'cove', 'Steam into the Cove', go=False) + btn(401411, 'autumn', 'Autumn Adventure', go=False) + '</div>')
rep('<p>The trip that started the Everett&rsquo;s excursion era in 2015: a short ride with a stop to pick a pumpkin. Best for toddlers and preschoolers.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="fall">Email me when dates post</button></div>',
    '<p>The trip that started the Everett&rsquo;s excursion era in 2015: an 8-mile round trip with a 20-minute stop at the railroad&rsquo;s pumpkin patch, where every ticket includes a pumpkin, cider and a cookie. Best for toddlers and preschoolers.</p>'
    + fare('$19 to $40', '2026 fares: $25 adults, $23 seniors, $19 youth, under 2 free, $40 First Class')
    + '<div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="fall">Email me when dates post</button>' + btn(324311, 'pumpkin', go=False) + '</div>')
rep('a 4 to 6 hour day. Choose your boarding depot at checkout.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="fall">Email me when dates post</button></div>',
    'a 4 to 6 hour day behind a diesel, with reserved parade seating and a coupon for two slices of Martinsburg pizza. Choose your boarding depot at checkout.</p>'
    + fare('$13 to $45', '2026 fares: coach $13 to $23, First Class $45', several=True)
    + '<div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="fall">Email me when dates post</button>'
    + btn(313391, 'parade-holl', 'From Hollidaysburg', go=False) + btn(390906, 'parade-rs', 'From Roaring Spring', go=False) + '</div>')
rep('<a class="amx-btn" href="https://everettrailroad.com/charters-private-events/" target="_blank" rel="noopener">Charters and groups<span class="rtt-sr"> (opens in a new tab)</span></a></div><p class="amx-note">Trips, seasons and lengths from the railroad&rsquo;s excursions page and FareHarbor listings; Romance on the Rails dates from its FareHarbor calendar; read December 8, 2026. Only the Santa Express and Romance on the Rails had prices we could confirm for the coming season.</p></section>',
    '<a class="amx-btn" href="https://everettrailroad.com/charters-private-events/" target="_blank" rel="noopener">Charters and groups<span class="rtt-sr"> (opens in a new tab)</span></a></div><p class="amx-note">Trips, seasons and lengths from the railroad&rsquo;s excursion pages and FareHarbor listings; Romance on the Rails dates and fares from its FareHarbor calendar and booking page; the other fares are the railroad&rsquo;s 2026 prices, a guide until the 2027 dates post. Read December 9, 2026.</p>' + DISC + '</section>')

rep('Most trips are steam; Romance on the Rails and the diesel version of Picnic at the Spring are not.',
    'Most trips are steam; Romance on the Rails, the Ag Parade train and the diesel version of Picnic at the Spring are not.')

# 4. The company section: only what the railroad says ------------------------------------------------------------------
rep('data-teaser="The crews who switch freight cars all week are the same ones who restore the engines and run your train."',
    'data-teaser="The company that switches freight cars all week restored No. 11 in its own shop and runs your train."')
rep('The same crews who switch freight cars for Blair County businesses during the week restore the historic equipment in the Claysburg shop and run the excursions.',
    'The company that switches freight cars for Blair County businesses during the week finished No. 11&rsquo;s restoration in its Claysburg shop and runs the excursions.')

# 5. FAQ (and the FAQPage text) ---------------------------------------------------------------------------------------
OLD1 = "Not yet. On December 8, 2026, all 22 remaining departures, December 11 to 13 and 18 to 20, were open on the railroad's booking calendar, though several Saturday trains had fewer than ten spots left."
NEW1 = "Not yet. On December 9, 2026, all 22 remaining departures, December 11 to 13 and 18 to 20, were open on the railroad's booking calendar, though some midday trains had fewer than ten spots left."
rep(OLD1, NEW1, 2)
faq(1, '<p>Not yet.', f'<p>Not yet for the <a href="{RIDE}">Santa Express</a>.')
faq(2, 'in Car 1183, Car 205 or the Lehigh 100.</p>', 'in Car 1183, Car 205 or the Lehigh 100. The <a href="#fares">coach and First Class comparison</a> shows every seat.</p>')
faq(3, '<p>Fridays December 11 and 18', f'<p>The <a href="{RIDE}">Santa Express</a> runs Fridays December 11 and 18')
OLD3 = 'Fridays December 11 and 18 at 5:00 and 6:30 pm; Saturdays December 12 and 19'
assert s.count(OLD3) == 2, s.count(OLD3)  # page answer and FAQPage text
OLD9 = 'the Ice Cream Special, Picnic at the Spring and Steam into the Sunset from June to August'
rep(OLD9, 'the Ice Cream Special from May to September, Picnic at the Spring and Steam into the Sunset from June to August', 2)

# 6. Sources ----------------------------------------------------------------------------------------------------------
rep('<li>Everett Railroad booking calendar and booking page on FareHarbor (dates, seat status, fares), read December 8, 2026</li></ul><p>Dates, times, prices, policies and history come from the Everett Railroad&rsquo;s own website and FareHarbor booking pages, read December 8, 2026, plus facts kept from our October 2026 version.',
    '<li><a href="https://everettrailroad.com/contact/" target="_blank" rel="noopener">Everett Railroad: Contact (station, office and hours)<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{EPH}" target="_blank" rel="noopener">ExplorePAHistory.com: Corning and Blossburg Railroad [Bituminous Coal] marker, the Broad Top coal field<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{FH.format(329746)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Everett Railroad booking calendar and booking pages on FareHarbor (dates, seat status, fares), read December 9, 2026<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul>'
    '<p>Dates, times, prices, policies and history come from the Everett Railroad&rsquo;s own website and FareHarbor booking pages, read December 9, 2026, and the Broad Top coal history from ExplorePAHistory.com.')

# 7. Dates checked, publish date, structured data, breadcrumb contrast and 24px buttons -------------------------------
rep('Hollidaysburg, Pennsylvania &middot; Updated December 8, 2026 &middot;', 'Hollidaysburg, Pennsylvania &middot; Updated December 9, 2026 &middot;')
s = s.replace('read December 8, 2026', 'read December 9, 2026').replace('checked December 8, 2026', 'checked December 9, 2026')
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"', f'"datePublished": "{PUB}", "dateModified": "{PUB}"')
# every FareHarbor URL in the structured data carries the commission tags
FHJ = FH.replace('&amp;', '&')
rep('"url": "https://fareharbor.com/embeds/book/everettrailroad/items/329746/"', f'"url": "{FHJ.format(329746)}"', 5)
rep('"url": "https://fareharbor.com/embeds/book/everettrailroad/items/599283/"', f'"url": "{FHJ.format(599283)}"', 1)
rep('"offers": [{"@type": "Offer", "name": "From", "price": 49, "priceCurrency": "USD"',
    '"offers": [{"@type": "Offer", "name": "Lehigh 100 parlor seat", "price": 49, "priceCurrency": "USD"')
rep('"url": "https://everettrailroad.com/excursions/autumn-adventure-train-ride/", "duration": "PT2H30M", "itinerary"',
    f'"url": "https://everettrailroad.com/excursions/autumn-adventure-train-ride/", "duration": "PT2H30M", "offers": {{"@type": "AggregateOffer", "lowPrice": 47, "highPrice": 79, "priceCurrency": "USD", "url": "{FHJ.format(401411)}", "description": "2026 fares: general admission $47, First Class $79"}}, "itinerary"')
# Rally's book art out of the post's images: the railroad's Santa Express photo (the header's first photo)
IMG = f'{{"@type": "ImageObject", "url": "{HERO}", "width": 1200, "height": 800, "caption": "Everett Railroad steam locomotive No. 11, a Christmas wreath on its smokebox, pulling the Santa Express. Photo: Everett Railroad"}}'
rep('{"@type": "ImageObject", "url": "https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_1200/Rally_Takes_The_Train_Page_4.png", "width": 1200, "height": 1200, "caption": "Watercolor from Rally Takes the Train: Dad gives Rally the corgi a boost up the big train stairs"}', IMG, 2)
rep('"thumbnailUrl": "https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_1200/Rally_Takes_The_Train_Page_4.png"', f'"thumbnailUrl": "{HERO}"')
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link,.rtt-post.rtt-post .amx-page button.amx-link{min-height:24px}</style><nav class="rtt-mp-crumb"')

for m in re.finditer(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', s):
    json.loads(m.group(1))
def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
assert 'December 8' not in vis(s), 'a December 8 date is left'
assert 'Rally_Takes_The_Train_Page' not in s
assert not re.search(r'\b\d+\s*(left|days left|trains left)\b', vis(s)), re.search(r'.{40}\b\d+\s*(left)\b.{20}', vis(s))
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of', 'ikipedia']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
for u in re.findall(r'https://fareharbor\.com/[^"\s<]*', s):
    u = u.replace('&amp;', '&')
    assert 'asn-ref=rallytakesthetrain-usd' in u and re.search(r'[?&]ref=rallytakesthetrain-usd', u), u
for a in re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', s):
    assert all(x in a for x in ('asn=fhdn', 'asn-ref=rallytakesthetrain-usd', 'ref=rallytakesthetrain-usd', '_blank', 'sponsored')), a[:160]
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest()[:16], len(src), 'new', hashlib.sha256(s.encode()).hexdigest()[:16], len(s))
