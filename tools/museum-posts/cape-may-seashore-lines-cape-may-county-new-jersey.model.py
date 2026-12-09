PUBLISH_AT = "2026-12-09T11:17:00-08:00"   # the lead sets the real moment, rebuilds and commits right before publishing
# Cape May Seashore Lines guide to the Colebrookdale standard (batch 8, museum agent D, Dec 9 2026). Every edit is a find
# and replace on the stored post body (cape-may-seashore-lines-cape-may-county-new-jersey.prev.html, taken from the public
# ?format=json item.body stored part) that must match exactly as many times as given.
# Run: python3 tools/museum-posts/cape-may-seashore-lines-cape-may-county-new-jersey.model.py [publish moment]
#   (writes the .html beside it)
#
# Research, December 9 2026. FareHarbor: company capemayseashorelines, every item (Santa Express coach 171112 Tuckahoe and
# 171108 Richland; Santa Starlight Express coach 564844 Tuckahoe and 564841 Richland; Comet Lounge 597241 and 597240;
# Vista Valley lounge 578879 and 578883; Private Family Suite 329346 and 578872; Grown Ups Night 671700, no 2026 dates
# left; Valentine's, Easter Bunny, Fireworks and Veterans items with no 2027 dates through April). December calendars:
# Tuckahoe Dec 11 (Starlight 6:30 pm), Dec 12 and 19 (10:45, 1:30, 4:10, 6:30), Dec 23 (4:00, 6:30); Richland Dec 13
# and 20 (10:45, 1:30, 4:10), Dec 18 (Starlight 6:30). Coach Tuckahoe Dec 12 10:45 sold out; many lounge and suite
# departures sold out, every date still has coach seats. Fares scraped from book pages: Dec 11 to 13 coach $38.95 (13 and
# up) and $34.95 (2 to 12), Comet $65.95, Vista Valley $76.95, suite $325.95 (Dec 11 Starlight, Dec 12 coach, Comet and
# suite, Dec 13 Vista); Dec 18 to 23 coach $40.95 and $36.95, Comet $67.95, Vista Valley $79.95, suite $335.95 (Dec 18
# Starlight, Dec 19 coach, Comet, Vista and suite, Dec 20 suite, Dec 23 coach and Comet). The old page had the higher
# coach fare on Dec 23 only and the lower first class fares for every date; fixed. Each trip is about 35 minutes out,
# a stop of a few minutes and 35 minutes back (FareHarbor item text).
# Railroad pages read Dec 9: home, Stations, Rail Equipment, The Santa Express, FAQs, Charter, Railbiking, Staff
# Directory; cmsl.seashorelines.org (freight: interchange with CSX and Norfolk Southern at Winslow, alpha code CMSL).
# Historic Cold Spring Village, Woodbine Train Tower page (built about 1894 at Woodbine Junction on the Atlantic City
# Railroad; on the New Jersey and National Registers).
# Cut as unsupported by any current source (Wikipedia is never a source, Matt Dec 9): the 1927 Tuckahoe train counts, the
# Richland shanty and overpass abutment, the 2023 Engine 2000 stop at Weymouth, the "rail fan pages" route history and
# its "30-mile round trip"; "meets Conrail" at Winslow became CSX and Norfolk Southern (the freight site); the freight
# email is the one the staff directory lists for freight (alex@seashorelines.org). The "days left" countdowns became the
# season's dates; the BlogPosting and WebPage images were Rally's book art; the Sources link to FareHarbor had no tags.
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'cape-may-seashore-lines-cape-may-county-new-jersey'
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

RIDE = '/christmas-train-rides/new-jersey/seashore-lines-santa-express-richland-and-tuckahoe'
RNAME = 'The Seashore Lines Santa Express in Richland and Tuckahoe'
FHQ = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHQJ = FHQ.replace('&amp;', '&')
def fhu(pk): return f'https://fareharbor.com/embeds/book/capemayseashorelines/items/{pk}/{FHQ}'
def fhj(pk): return f'https://fareharbor.com/embeds/book/capemayseashorelines/items/{pk}/{FHQJ}'
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
def bk(pk, label, key, go=False):
    return (f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{fhu(pk)}" target="_blank" rel="noopener sponsored" '
            f'data-ke-skip data-no-rbo data-amx-book="{key}">{label}{SR}</a>')
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
HERO = 'https://cdn.filestackcontent.com/crop=dim:[0,180,2560,1097]/fpmLt1nZSjGpEMKK3rmv'
HCSV = 'https://hcsv.org/woodbinetraintower.php'
MAP_T = 'https://www.google.com/maps/search/?api=1&amp;query=31%20Mill%20Road%2C%20Woodbine%2C%20NJ%2008270'
MAP_R = 'https://www.google.com/maps/search/?api=1&amp;query=1272%20Harding%20Highway%2C%20Richland%2C%20NJ%2008350'

# 0. Page styles: the breadcrumb's current page at the mute ink (playbook 9c), 24px button links -----------------------
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}</style><nav class="rtt-mp-crumb"')

# 1. Header line and contents ----------------------------------------------------------------------------------------
rep('Richland and Tuckahoe, New Jersey &middot; Updated December 8, 2026 &middot;', 'Richland and Tuckahoe, New Jersey &middot; Updated December 9, 2026 &middot;')
rep('<li><a href="#santa">Santa Express departures left</a></li>', '<li><a href="#santa">Santa Express stations and departures</a></li>')

# 2. Christmas: the season's dates in place of the countdowns, projected prices, the Starlight items, the ride page ----
rep('<div class="amx-trip__n"><b>4</b><span>days left</span></div><div class="amx-trip__b"><h3>From Tuckahoe</h3>',
    '<div class="amx-trip__n"><b>85</b><span>minute round trip</span></div><div class="amx-trip__b"><h3>From Tuckahoe</h3>')
rep('<div class="amx-trip__n"><b>3</b><span>days left</span></div><div class="amx-trip__b"><h3>From Richland Village</h3>',
    '<div class="amx-trip__n"><b>85</b><span>minute round trip</span></div><div class="amx-trip__b"><h3>From Richland Village</h3>')
T_OLD = ('<p class="amx-trip__fare">31 Mill Road at Railroad Avenue, Tuckahoe. Off County Routes 557 and 659, near Routes 49 and 50; your GPS may want Woodbine, NJ 08270 as the town. Free parking and restrooms.</p><div class="amx-trip__act">'
         + bk(171112, 'Book coach from Tuckahoe', 'santa-tuckahoe', True).replace('</a>', '</a>', 1)
         + bk(597241, 'First class', 'santa-tuckahoe-first')
         + f'<a class="amx-link" href="{MAP_T}" target="_blank" rel="noopener">Directions{SR}</a></div>')
T_NEW = ('<p>31 Mill Road at Railroad Avenue, Tuckahoe. Off County Routes 557 and 659, near Routes 49 and 50; your GPS may want Woodbine, NJ 08270 as the town. Free parking and restrooms.</p>'
         '<p class="amx-trip__fare"><b>$34.95 to $40.95</b> projected price in coach: $38.95 ages 13 and up and $34.95 ages 2 to 12 on December 11 and 12, '
         '$40.95 and $36.95 on December 19 and 23; under 2 ride free. First class is $65.95 to $79.95 a seat, or $325.95 to $335.95 for a family suite. '
         'Select a button below to see live pricing.</p><div class="amx-trip__act">'
         + bk(171112, 'Coach, Dec 12 to 23', 'santa-tuckahoe', True)
         + bk(564844, 'Starlight coach, Dec 11', 'starlight-tuckahoe')
         + bk(597241, 'Comet Lounge first class', 'santa-tuckahoe-first')
         + f'<a class="amx-link" href="{MAP_T}" target="_blank" rel="noopener">Directions{SR}</a>'
         + f'<a class="amx-link" href="{RIDE}">{RNAME}: our full guide</a></div>')
rep(T_OLD, T_NEW)
R_OLD = ('<p class="amx-trip__fare">1272 Harding Highway, Richland, NJ 08350, three miles east of Route 54 and eight miles west of Route 50. Free parking and restrooms.</p><div class="amx-trip__act">'
         + bk(171108, 'Book coach from Richland', 'santa-richland', True)
         + bk(597240, 'First class', 'santa-richland-first')
         + f'<a class="amx-link" href="{MAP_R}" target="_blank" rel="noopener">Directions{SR}</a></div>')
R_NEW = ('<p>1272 Harding Highway, Richland, NJ 08350, three miles east of Route 54 and eight miles west of Route 50. Free parking and restrooms.</p>'
         '<p class="amx-trip__fare"><b>$34.95 to $40.95</b> projected price in coach: $38.95 ages 13 and up and $34.95 ages 2 to 12 on December 13, '
         '$40.95 and $36.95 on December 18 and 20; under 2 ride free. First class is $65.95 to $79.95 a seat, or $325.95 to $335.95 for a family suite. '
         'Select a button below to see live pricing.</p><div class="amx-trip__act">'
         + bk(171108, 'Coach, Dec 13 and 20', 'santa-richland', True)
         + bk(564841, 'Starlight coach, Dec 18', 'starlight-richland')
         + bk(597240, 'Comet Lounge first class', 'santa-richland-first')
         + f'<a class="amx-link" href="{MAP_R}" target="_blank" rel="noopener">Directions{SR}</a>'
         + f'<a class="amx-link" href="{RIDE}">{RNAME}: our full guide</a></div>')
rep(R_OLD, R_NEW)
rep('<p class="amx-note">Departures as the railroad&rsquo;s FareHarbor calendar listed them on December 8, 2026; seats sell out by the hour close to Christmas, and the booking page shows what is left. '
    'Starlight trains are the evening runs, and the railroad suggests pajamas. Tickets are sold by the railroad through FareHarbor; Rally may earn a commission, at no cost to you. '
    f'Our <a href="{RIDE}">Santa Express page</a> keeps the live dates.</p></section>',
    '<p class="amx-note">Departures as the railroad&rsquo;s FareHarbor calendar listed them on December 9, 2026; seats sell out by the hour close to Christmas, and the booking page shows what is left. '
    'Starlight trains are the evening runs, sold on their own booking page, and the railroad suggests pajamas. '
    f'<a href="{RIDE}">{RNAME}: dates and tickets</a> keeps the live dates.</p>\n' + DISC + '</section>')

# 3. Fares by class: the date-dependent fares, the fare table's id, a projected price line, the disclosure ------------
rep('<div class="amx-tbl" role="region" aria-label="Santa Express fares by class" tabindex="0">',
    '<div class="amx-tbl" id="fares" role="region" aria-label="Santa Express fares by class" tabindex="0">')
rep('The only class with a children&rsquo;s fare. On Dec 23, $40.95 and $36.95.</td>',
    'The only class with a children&rsquo;s fare. From Dec 18, $40.95 and $36.95.</td>')
rep('Good for a group that wants to spread out.</td>', 'Good for a group that wants to spread out. From Dec 18, $67.95.</td>')
rep('with windows on the sides and the end of the car. Cookies and hot chocolate included.</td>',
    'with windows on the sides and the end of the car. Cookies and hot chocolate included. From Dec 18, $79.95.</td>')
rep('Santa still comes to you. Cookies and hot chocolate included.</td>', 'Santa still comes to you. Cookies and hot chocolate included. From Dec 18, $335.95.</td>')
rep('</tbody></table></div><div class="amx-trip__act">',
    '</tbody></table></div><p class="amx-trip__fare"><b>$65.95 to $335.95</b> projected price in first class: $65.95 to $79.95 a seat in a lounge, the same for every rider 2 and up, '
    'or $325.95 to $335.95 for a family suite of four; the higher fares are for December 18 to 23. Select a button below to see live pricing.</p><div class="amx-trip__act">')
rep('<p class="amx-note">Santa Express fares for December 2026 on the railroad&rsquo;s FareHarbor pages, checked December 8, 2026. Children under 2 ride free on a lap in every class.',
    DISC + '\n<p class="amx-note">Santa Express fares for December 2026 on the railroad&rsquo;s FareHarbor pages, checked December 9, 2026. Children under 2 ride free on a lap in every class.')

# 4. The line, station by station: only what the railroad's own pages support ---------------------------------------
rep('So passengers ride over working track in the state&rsquo;s southernmost counties, not a museum loop. The routes have shifted over the years: older rail fan pages describe trains over 13 miles between Cape May Court House and Cape May City, and later listings describe the 30-mile round trip between Richland and Tuckahoe on the Beesley&rsquo;s Point Secondary that the excursions use today. Read the line top to bottom as if you were riding south.</p>',
    'So passengers ride over working track in the state&rsquo;s southernmost counties, not a museum loop. Its excursions run between Richland, Tuckahoe and Woodbine; a Santa Express rides about 35 minutes out from your station, stops for a few minutes and comes back the same way. Read the line top to bottom as if you were riding south.</p>')
rep('The railroad drawn as one line running south from Winslow, where it meets Conrail, through',
    'The railroad drawn as one line running south from Winslow, where it meets the national rail network, through')
rep('<text x="36" y="232" style="font-size:11.5px">Conrail link</text>', '<text x="36" y="232" style="font-size:11.5px">CSX and NS link</text>')
rep('The Santa Express runs out from your station for about half an hour, pauses a few minutes and comes back the same way.</figcaption>',
    'The Santa Express runs out from your station for about 35 minutes, pauses a few minutes and comes back the same way.</figcaption>')
rep('<dd>Where the Seashore Lines hands freight cars to and from Conrail. Passenger trains do not come this far north;',
    '<dd>Where the Seashore Lines trades freight cars with CSX and Norfolk Southern. Passenger trains do not come this far north;')
rep(' The station and the crossing watchman&rsquo;s shanty stand where the originals stood, and a concrete abutment of the old Pennsylvania overpass is still just north of the platform.</dd>', '</dd>')
rep(', and in 2023 the excursions for the returning Engine 2000 paused at the township&rsquo;s municipal building so riders could photograph it.</dd>', '.</dd>')
rep('In the summer of 1927 eleven Reading and nine Pennsylvania through round trips ran past on weekdays, bound for Ocean City, Strathmere, Sea Isle City, Avalon, Stone Harbor, Wildwood and Cape May.',
    'Every Reading and Pennsylvania-Reading Seashore Lines train to Ocean City, Strathmere, Sea Isle City, Avalon, Stone Harbor, Wildwood and Cape May passed through. Through trains ran to Camden until January 14, 1966 and to Philadelphia until September 30, 1969; the last trains to Ocean City ran on August 13, 1981 and to Cape May on October 2, 1981. On October 8, 2005 a passenger train stopped here again for the first time in 24 years.')
rep('and the steel bridge that replaced it in 1898 still carries the line over Dehirsch Avenue.</dd>',
    'and the steel bridge that replaced it in 1898 still carries the line over Dehirsch Avenue. The Atlantic City Railroad&rsquo;s two-story signal tower from Woodbine Junction, built about 1894, now stands at Historic Cold Spring Village near Cape May, listed on the New Jersey and National Registers of Historic Places.</dd>')

# 5. Cars: the Don't miss box, from the railroad's equipment page -----------------------------------------------------
rep('<li><b>Budd car M-407</b><span>A self-propelled Budd Rail Diesel Car pictured as part of the Seashore Lines fleet.</span></li><li><b>The Richland to Tuckahoe line</b><span>The roughly 30-mile round trip route described in recent listings for the railroad\'s excursions.</span></li>',
    '<li><b>Budd car M-410</b><span>On June 30, 1982 it ran alone as train 129, the last passenger train into Atlantic City for seven years; the Seashore Lines restored it and M-407 in 1996.</span></li>'
    '<li><b>Tuckahoe&rsquo;s Reading buildings</b><span>The 1897 station, the 1906 interlocking tower and the 1922 water tank, all restored, at the junction where the Ocean City and Cape May lines split.</span></li>')

# 6. The rest of the year: checked date, booking pages for the event trains ------------------------------------------
rep('When we checked on December 8, 2026, the railroad&rsquo;s ticket system already had Valentine&rsquo;s and Easter trains set up for 2027 but no dates on sale.</p>',
    'When we checked on December 9, 2026, the railroad&rsquo;s ticket system already had Valentine&rsquo;s and Easter trains set up for 2027 but no dates on sale.</p>')
rep('at <a href="mailto:curt@seashorelines.org">curt@seashorelines.org</a>.</span></li></ul><form class="amx-alert" id="ticket-alerts"',
    'at <a href="mailto:curt@seashorelines.org">curt@seashorelines.org</a>.</span></li></ul>'
    '<p class="amx-trip__fare">No 2027 dates or fares are posted yet. The alert below sends one email when they are, and each train keeps its booking page: '
    f'<a href="{fhu(600164)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="valentine">Valentine&rsquo;s Express{SR}</a>, '
    f'<a href="{fhu(611220)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="easter">Easter Bunny Express{SR}</a>, '
    f'<a href="{fhu(314893)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="fireworks">Fireworks Express{SR}</a> and '
    f'<a href="{fhu(491049)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="veterans">Veterans Express{SR}</a>.</p>\n'
    + DISC + '<form class="amx-alert" id="ticket-alerts"')

# 7. With small children: the railroad's 35 minutes each way ---------------------------------------------------------
rep('<li><b>First half hour</b><span>Out along the old Reading line,', '<li><b>First 35 minutes</b><span>Out along the old Reading line,')
rep('<li><b>Last half hour</b><span>Back to the same station.', '<li><b>Last 35 minutes</b><span>Back to the same station.')

# 8. Know before you go: Richland without the unsupported line; the glance and contact panel in the standard markup ---
rep('<p>1272 Harding Highway (US 40), Richland, NJ 08350, in Buena Vista Township. The station and watchman&rsquo;s shanty stand on their original spots. Free parking and restrooms.</p>',
    '<p>1272 Harding Highway (US 40), Richland, NJ 08350, in Buena Vista Township. In 2005 it became the first passenger stop here in 70 years. Free parking and restrooms.</p>')
i = s.index('<h3 class="amx-h3">At a glance, and who to ask</h3><div class="rtt-mp-panel cmx-panel">')
j = s.index('<div class="rtt-mp-acts">', i)
k = s.index('<p class="rtt-mu-k rtt-mp-k2">Follow Cape May Seashore Lines</p>', i)
assert s.count('<h3 class="amx-h3">At a glance, and who to ask</h3>') == 1 and k < j
PANEL = ('<div class="rtt-mp-panel cmx-panel"><div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Cape May Seashore Lines at a glance</p><dl>'
         '<dt>Hours</dt><dd>No daily timetable: event trains on set dates. The Santa Express runs through December 23, 2026, and 2027 trains go on sale a season at a time. The passenger office keeps Monday to Friday, 9:00 am to 4:00 pm hours in fall 2026 and is off-season January 1 to March 1</dd>'
         '<dt>Admission</dt><dd>Santa Express coach $34.95 to $40.95 by age and date; first class from $65.95; under 2 free on a lap</dd>'
         '<dt>Train rides</dt><dd>Diesel trains out and back from Richland Village or Tuckahoe on the old Reading line, with special trips to Weymouth and Woodbine</dd>'
         '<dt>Seasonal events</dt><dd>Santa Express (Thanksgiving weekend to Christmas); Valentine&rsquo;s Express (February, 21 and over); Easter Bunny Express (spring); Fireworks Express (July 3); Veterans Express (November)</dd>'
         '<dt>Plan for</dt><dd>About 2 hours: 30 to 40 minutes to check in, then 85 minutes on the train</dd>'
         '<dt>Best for</dt><dd>Shore vacationers, a first Santa visit and rail fans</dd>'
         '<dt>Best ages</dt><dd>All ages</dd>'
         '<dt>Parking</dt><dd>Free at both stations, which have restrooms</dd>'
         '</dl><p class="rtt-mp-checked">Dates, fares and office hours as the railroad posts them, checked December 9, 2026. Confirm before you go.</p></div>'
         '<div class="rtt-mp-contact" id="contact"><p class="rtt-mu-k">Contact and directions</p><ul class="rtt-mp-contact__list">'
         f'<li><span>Address</span><a href="{MAP_T}" target="_blank" rel="noopener">Tuckahoe station, 31 Mill Road, Tuckahoe, NJ 08250<span class="rtt-sr">(opens in a new tab)</span></a></li>'
         f'<li><span>Also</span><a href="{MAP_R}" target="_blank" rel="noopener">Richland Village station, 1272 Harding Highway, Richland, NJ 08350<span class="rtt-sr">(opens in a new tab)</span></a></li>'
         '<li><span>Phone</span><a href="tel:+16094050976">(609) 405-0976</a> (passenger services, Curt Hudson)</li>'
         '<li><span>Email</span><a href="mailto:curt@seashorelines.org">curt@seashorelines.org</a></li>'
         '<li><span>Also</span><a href="mailto:alex@seashorelines.org">alex@seashorelines.org</a> (Alex Chmelowitz, <a href="tel:+16094641258">(609) 464-1258</a>)</li>'
         '<li><span>Office</span><a href="tel:+16096021264">(609) 602-1264</a> (railroad office and freight)</li>'
         '<li><span>Website</span><a href="https://www.seashorelines.org/" target="_blank" rel="noopener">seashorelines.org<span class="rtt-sr">(opens in a new tab)</span></a></li>'
         '<li><span>Freight</span><a href="https://cmsl.seashorelines.org/" target="_blank" rel="noopener">cmsl.seashorelines.org<span class="rtt-sr">(opens in a new tab)</span></a></li>'
         '</ul>')
s = s[:i] + PANEL + s[k:]

# 9. Share line, Sources -------------------------------------------------------------------------------------------------
rep('<p>One link with both stations, every departure left and what each seat costs.</p>', '<p>One link with both stations, every departure and what each seat costs.</p>')
rep('<a href="https://fareharbor.com/embeds/book/capemayseashorelines/items/" target="_blank" rel="noopener">',
    f'<a href="https://fareharbor.com/embeds/book/capemayseashorelines/items/{FHQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>')
rep('<p>Departures, fares, policies, contacts and history checked December 8, 2026. Earlier route history from rail fan pages and Wikipedia, first checked October 19, 2026.</p>',
    '<p>Departures, fares, policies, contacts and history checked December 9, 2026. Station and route history comes from the railroad&rsquo;s Stations and Rail Equipment pages, freight facts from its freight site, and the Woodbine Junction tower from Historic Cold Spring Village.</p>')
i = s.index('<details class="rtt-post__box rtt-mu-src">'); j = s.index('</ul>', i)
s = (s[:j] + '<li><a href="https://cmsl.seashorelines.org/" target="_blank" rel="noopener">Seashore Lines freight services: interchange at Winslow and the CMSL code<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
     f'<li><a href="{HCSV}" target="_blank" rel="noopener">Historic Cold Spring Village: the Woodbine Train Tower<span class="rtt-sr"> (opens in a new tab)</span></a></li>' + s[j:])

# 10. FAQ (visible answers, then the FAQPage text) --------------------------------------------------------------------
faq(1, 'Its freight line runs from Winslow, where it meets Conrail, to Cape May City;', 'Its freight line runs from Winslow, where it trades cars with CSX and Norfolk Southern, to Cape May City;')
faq(3, 'Your ticket is only good at the station you booked.</p>',
    f'Your ticket is only good at the station you booked. <a href="{RIDE}">{RNAME}: dates and tickets</a> has every departure.</p>')
faq(5, 'lounge chairs in the Comet Lounge ($65.95 each) or the Vista Valley observation lounge ($76.95 each), or a private family suite for four ($325.95). First class is one price for everyone 2 and up, and Santa visits every car.</p>',
    'lounge chairs in the Comet Lounge ($65.95 a seat, $67.95 from December 18) or the Vista Valley observation lounge ($76.95, $79.95 from December 18), or a private family suite for four ($325.95, $335.95 from December 18). First class is one price for everyone 2 and up, and Santa visits every car. The <a href="#fares">fare table</a> has every class.</p>')
faq(6, 'You ride out from your station for about half an hour,', 'You ride out from your station for about 35 minutes,')
faq(9, '2027 dates were not on sale when we checked on December 8, 2026.', '2027 dates were not on sale when we checked on December 9, 2026.')
faq(11, 'hauls freight for South Jersey businesses and hands cars to Conrail at Winslow.', 'hauls freight for South Jersey businesses and trades cars with CSX and Norfolk Southern at Winslow.')
rep('Its freight line runs from Winslow, where it meets Conrail, to Cape May City;', 'Its freight line runs from Winslow, where it trades cars with CSX and Norfolk Southern, to Cape May City;')
rep('Your ticket is only good at the station you booked."', f'Your ticket is only good at the station you booked. {RNAME}: dates and tickets has every departure."')
rep('lounge chairs in the Comet Lounge ($65.95 each) or the Vista Valley observation lounge ($76.95 each), or a private family suite for four ($325.95). First class is one price for everyone 2 and up, and Santa visits every car."',
    'lounge chairs in the Comet Lounge ($65.95 a seat, $67.95 from December 18) or the Vista Valley observation lounge ($76.95, $79.95 from December 18), or a private family suite for four ($325.95, $335.95 from December 18). First class is one price for everyone 2 and up, and Santa visits every car. The fare table has every class."')
rep('"text": "You ride out from your station for about half an hour,', '"text": "You ride out from your station for about 35 minutes,')
rep('2027 dates were not on sale when we checked on December 8, 2026."', '2027 dates were not on sale when we checked on December 9, 2026."')
rep('hauls freight for South Jersey businesses and hands cars to Conrail at Winslow.', 'hauls freight for South Jersey businesses and trades cars with CSX and Norfolk Southern at Winslow.')

# 11. Structured data: publish date, the railroad photo for Rally's book art, fares, contacts ------------------------
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"', f'"datePublished": "{PUB}", "dateModified": "{PUB}"')
RALLY = '{"@type": "ImageObject", "url": "https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_1200/Rally_Takes_The_Train_Page_4.png", "width": 1200, "height": 1200, "caption": "Watercolor from Rally Takes the Train: Dad gives Rally the corgi a boost up the big train stairs"}'
PHOTO = f'{{"@type": "ImageObject", "url": "{HERO}", "width": 2560, "height": 1097, "caption": "Santa beside the Seashore Lines Budd car M-407. Photo: Cape May Seashore Lines"}}'
rep(f'"primaryImageOfPage": {RALLY}', f'"primaryImageOfPage": {PHOTO}')
rep(f'"image": {RALLY}, "thumbnailUrl": "https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_1200/Rally_Takes_The_Train_Page_4.png"',
    f'"image": {PHOTO}, "thumbnailUrl": "{HERO}"')
rep('"lowPrice": 34.95, "highPrice": 325.95,', '"lowPrice": 34.95, "highPrice": 335.95,', 2)
rep('"priceRange": "$34.95 to $325.95"', '"priceRange": "$34.95 to $335.95"')
rep('(checked December 8, 2026)"', '(checked December 9, 2026)"')
rep('"contactType": "freight sales", "email": "acmacrie@seashorelines.org"', '"contactType": "freight sales", "email": "alex@seashorelines.org"')
rep('interchanging with Conrail at Winslow,', 'interchanging with CSX and Norfolk Southern at Winslow,')
rep('"#stations .cmx-st__who"', '"#santa .amx-trip__k"')

# checks ----------------------------------------------------------------------------------------------------------------
for m in re.finditer(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', s):
    json.loads(m.group(1))
for bad in ('December 8', 'Dec 8,', 'Rally_Takes_The_Train_Page_', 'ikipedia', 'rail fan pages', 'days left', 'Conrail link', 'acmacrie@seashorelines'):
    assert bad not in s, bad
for u in re.findall(r'https://fareharbor\.com/[^"\s<]*', s):
    assert 'asn-ref=rallytakesthetrain-usd' in u and 'ref=rallytakesthetrain-usd' in u, u
for a in re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', s):
    assert all(x in a for x in ('asn=fhdn', 'asn-ref=rallytakesthetrain-usd', 'ref=rallytakesthetrain-usd', '_blank', 'sponsored')), a[:160]

def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
# Dec 9 2026 lead QA: SVG labels under 12px failed qa.mjs "tiny"; set them to 12px
s = s.replace('style="font-size:11px">canal bridge', 'style="font-size:12px">canal bridge')
assert s.count('font-size:11.5px') == 3, s.count('font-size:11.5px')
s = s.replace('font-size:11.5px', 'font-size:12px')
assert not re.search(r'<(text|g)[^>]*font-size:1[01](\.\d+)?px', s)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of', '&mdash;', '&ndash;']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest(), len(src))
print('new ', hashlib.sha256(s.encode()).hexdigest(), len(s))
