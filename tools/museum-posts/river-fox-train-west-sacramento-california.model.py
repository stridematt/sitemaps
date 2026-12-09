PUBLISH_AT = "2026-12-09T08:57:00-08:00"   # the lead sets the real publishing moment, rebuilds and commits before publish.js
# River Fox Train (West Sacramento, CA) guide to the Colebrookdale standard, Dec 9 2026 (museum agent B, reviewed and
# finished by batch 6 agent A). The post
# already had the A&M design (Dec 8), so every edit is a find and replace on the stored body (<slug>.prev.html) that
# must match exactly as many times as given.
# Run: python3 tools/museum-posts/<slug>.model.py [publish moment]   (writes <slug>.html beside it)
#
# Research, December 9 2026:
#   FareHarbor company sacramentorivertrain: the item list and every item's calendar for December 2026 to December 2027.
#   The Christmas train (134604) board on the page matched the calendar departure for departure (waitlist December 9
#   10 am, 12 at 4 pm, 19 at 4 and 6 pm; phone only December 10 at 10 am and 12 at 6 pm; no 2 pm on December 9 and no
#   4 pm on December 16 and 17). The 2027 Christmas season is already on the calendar, November 26 to December 24.
#   Book pages read for fares: Christmas train December 15 10 am, December 21 6 pm and December 23 4 pm (standard
#   $79.95) and Saturday December 19 2 pm and Sunday December 20 6 pm (standard $89.95), child $30, VIP $129, VIP child $30; New Year's Eve Express $150 (21+), private car $8,000 for
#   up to 60; Yolo Explorer January 2 (Copper Fox $69, child $30, Golden Fox $84.95, child $30, pets $10); Railbikes
#   January 4 ($130 a bike for two, $65 a weekday single rider); Afternoon Tea January 2 ($94.95, child 3 to 12 $84.95);
#   Boba Tea Train January 16 ($69 for 6 and up, $35 under 6, VIP $99, VIP child $79).
#   History: riverfoxtrain.com Train Info (1911 Northern Electric, the 14-mile track, electric passenger service to 1941,
#   diesel freight, the 2003 Sierra Railroad and Yolo Short Line merger, the Sacramento River Train name, the Skunk
#   Train of 1885 and Mendocino Railway) and the Surface Transportation Board's notice in the Federal Register, April 8,
#   2020 (85 FR 19791, Docket AB 874 (Sub-No. 1X): Sierra Northern Railway, formerly the Yolo Shortline, bought the line
#   from Union Pacific in 1992; the 0.70 mile atop the Sacramento Weir, the flood safety valve for Sacramento and West
#   Sacramento, abandoned so the Corps of Engineers and SAFCA could widen the weir; its Woodland customers moved to
#   trucks). Lines the railroad and the notice do not confirm are cut (the Sacramento Northern sentence, "August",
#   "That December ... bought", the travel guide's description).
import hashlib, html as H, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'river-fox-train-west-sacramento-california'
URL = 'https://www.rallytakesthetrain.com/museums/' + slug
src = open(os.path.join(here, slug + '.prev.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else PUBLISH_AT   # publish moment, Pacific (step 10)


def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:140])
    s = s.replace(old, new)


FH = lambda pk: f"https://fareharbor.com/embeds/book/sacramentorivertrain/items/{pk}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no"
OLDQ = '?full-items=yes&amp;flow=no&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
def btn(pk, key, text='See live pricing', go=True, cls=None):
    c = cls or ('amx-btn amx-btn--go' if go else 'amx-btn')
    return f'<a class="{c}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{text}{SR}</a>'
def old(pk, key, text, cls, cal):
    return f'<a class="{cls}" href="https://fareharbor.com/embeds/book/sacramentorivertrain/items/{pk}/{cal}{OLDQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{text}{SR}</a>'
RIDE = '/christmas-train-rides/california/magical-christmas-train-west-sacramento'
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'

# 0. top ------------------------------------------------------------------------------------------------------------
rep('West Sacramento, California &middot; Updated December 8, 2026 &middot;', 'West Sacramento, California &middot; Updated December 9, 2026 &middot;')

# 1. Christmas: projected price lines, See live pricing on each item, the ride page by the train's name ---------------
rep('<p class="amx-trip__fare">Standard ticket, ages 13 and up: $89.95. Child ticket, ages 3 to 12: $30 (an adult ticket has to be in the booking first). Lap infants: no charge. VIP adult $129 and VIP child $30. FareHarbor&rsquo;s checkout totals with fees came to $100.35, $31.80 and $141.74. A family of two adults and two children pays $239.90 before fees, about $264 after.</p>'
    + '<div class="amx-trip__act">' + old(134604, 'xmas', 'Book Christmas Train seats', 'amx-btn amx-btn--go', 'calendar/2026/12/') + '<a class="amx-btn" href="/christmas-train-rides/california/magical-christmas-train-west-sacramento">Our West Sacramento Santa train guide</a></div>',
    '<p class="amx-trip__fare"><b>$30 to $129</b> projected price: standard tickets for ages 13 and up were $79.95 on the weekday trains we checked (December 15, 21 and 23) and $89.95 on the weekend trains (Saturday, December 19 and Sunday, December 20); children 3 to 12 $30, with an adult ticket in the booking; VIP adults $129 and VIP children $30; lap infants free. FareHarbor adds its fees at checkout. Select the button below to see live pricing.</p>'
    + f'<div class="amx-trip__act">{btn(134604, "xmas")}<a class="amx-link" href="{RIDE}">River Fox Christmas Train in West Sacramento: our full guide</a></div>')
rep('<p class="amx-trip__fare">From $164 a person on the railroad&rsquo;s trains page, checked December 8, 2026.</p><div class="amx-trip__act">' + old(677649, 'nye', 'New Year&rsquo;s Eve seats', 'amx-btn', 'calendar/2026/12/') + '</div>',
    '<p class="amx-trip__fare"><b>$150</b> projected price per person, 21 and up, with passed hors d&rsquo;oeuvres, live music, a welcome glass of sparkling wine and a midnight toast; a private car for up to 60 is $8,000. FareHarbor adds its fees ($164 a person in all). Select the button below to see live pricing.</p>'
    + f'<div class="amx-trip__act">{btn(677649, "nye")}</div>')
rep('This is every Christmas Train departure from December 9 to Christmas Eve as River Fox&rsquo;s FareHarbor calendar showed it on the evening of December 8, 2026.',
    'This is every Christmas Train departure from December 9 to Christmas Eve as River Fox&rsquo;s FareHarbor calendar showed it on the evening of December 8, 2026; we read it again on December 9 and nothing had changed.')
rep('fares and seat status from the FareHarbor booking calendar, all read December 8, 2026. FareHarbor links on this page earn Rally Takes the Train a small commission at no cost to you.</p>',
    f'fares and seat status from the FareHarbor booking calendar and booking pages, read December 8 and 9, 2026.</p>\n{DISC}')

# 2. History: the railroad's Train Info page and the Surface Transportation Board's 2020 notice -----------------------
rep(' Northern Electric later became the north end of the Sacramento Northern Railway, the big interurban that once reached Chico and the East Bay.', '')
rep('<p>In August 2003 the Sierra Railroad and the Yolo Shortline Railroad merged into the Sierra Northern Railway. The combined company kept the freight going and brought passengers back with excursions called the Sacramento River Train, the name half of Sacramento still types into search as the Sacramento RiverTrain. That December the same group bought the Skunk Train&rsquo;s line on the Mendocino Coast, which dates to 1885, and set up Mendocino Railway to run it. Today the River Fox calls itself the Skunk Train&rsquo;s sister and operates under Mendocino Railway.</p>',
    '<p>In 1992 the Yolo Shortline Railroad bought the line from Union Pacific. In 2003 the Sierra Railroad and the Yolo Shortline merged, and the combined company, Sierra Northern Railway, kept the freight going and brought passengers back with excursions called the Sacramento River Train, the name half of Sacramento still types into search as the Sacramento RiverTrain. Today the River Fox calls itself the sister train of the Skunk Train on the Mendocino Coast, built in 1885, and operates under Mendocino Railway.</p>')
rep('<p>Then came 2020. Freight service on the Woodland branch ended when the weir the line crossed in West Sacramento was widened, and that piece of track was abandoned. The branch was left cut off from the rest of the rail network, a railroad with no way out. It survived on people instead of boxcars: excursion trains and Railbikes now keep the remaining miles in use. Round trips cover a 10-mile stretch through rural Yolo County, past ivy-covered woods, wide farm acreage, sunflower fields in season and stretches of riverfront, and one travel guide describes the run as heading toward the outskirts of Woodland before it turns back.</p>',
    '<p>Then came 2020. About 0.7 mile of the line ran on top of the Sacramento Weir, the flood safety valve that lets high water spill out of the river system and away from Sacramento and West Sacramento. When the U.S. Army Corps of Engineers and the Sacramento Area Flood Control Agency set out to widen the weir, the railroad asked the Surface Transportation Board to let it abandon that stretch, and its seven freight customers said they would switch to trucks or move elsewhere: three took rail service at their own sites in Woodland, and four used the line to store or repair rail cars. The branch was left cut off from the rest of the rail network, a railroad with no way out. It survived on people instead of boxcars: excursion trains and Railbikes now keep the remaining miles in use, round trips over a 10-mile stretch through rural Yolo County, past ivy-covered woods, wide farm acreage, sunflower fields in season and stretches of riverfront.</p>')

# 3. The rest of the year: projected price lines and See live pricing on each trip's own item -------------------------
rep('<p class="amx-trip__fare">From $95.05 a person on riverfoxtrain.com.</p><div class="amx-trip__act">' + old(504517, 'yolo', 'Yolo Explorer dates', 'amx-btn amx-btn--go', 'calendar/2027/01/') + '</div>',
    '<p class="amx-trip__fare"><b>$30 to $84.95</b> projected price: Copper Fox open seating $69 for adults and $30 for children 3 to 12, Golden Fox $84.95 and $30, under 3 free, and $10 for a dog in the outdoor cars. Select the button below to see live pricing.</p>'
    + f'<div class="amx-trip__act">{btn(504517, "yolo")}</div>')
rep('<p class="amx-trip__fare">Priced per bike, and one bike holds two people.</p><div class="amx-trip__act">' + old(233202, 'bike', 'Railbike dates', 'amx-btn', 'calendar/2027/01/'),
    '<p class="amx-trip__fare"><b>$65 to $130</b> projected price: $130 a bike for two, or $65 for a single weekday rider, who may share a bike with another single rider. Select a button below to see live pricing.</p>'
    + f'<div class="amx-trip__act">{btn(233202, "bike", "Railbikes: see live pricing")}')
rep('<a class="amx-btn" href="https://fareharbor.com/embeds/book/sacramentorivertrain/items/709462/' + OLDQ + '" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="sunrise">Sunrise Railbikes' + SR + '</a>',
    btn(709462, 'sunrise', 'Sunrise Railbikes: see live pricing', go=False))
rep('<p class="amx-trip__fare">From $78.14 a person on riverfoxtrain.com.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="family">Email me when dates post</button></div>',
    '<p class="amx-trip__fare">Fares show on the booking page with the dates; riverfoxtrain.com lists it from $78.14 a person with fees. The 2027 dates are not posted yet.</p>'
    + f'<div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="family">Email me when dates post</button>{btn(573283, "family", "Family Fun Day booking calendar", cls="amx-link")}</div>')
rep('<p class="amx-trip__fare">Afternoon Tea from $105.65, Boba Tea Train from $78.14.</p><div class="amx-trip__act">' + old(614467, 'tea', 'Afternoon Tea dates', 'amx-btn', 'calendar/2027/01/') + old(375196, 'boba', 'Boba Tea Train', 'amx-btn', 'calendar/2027/01/') + '</div>',
    '<p class="amx-trip__fare"><b>$35 to $99</b> projected price: Afternoon Tea $94.95 for ages 13 and up and $84.95 for children 3 to 12; Boba Tea Train $69 for ages 6 and up, $35 under 6 (no boba tasting), VIP $99 and VIP child $79. Select a button below to see live pricing.</p>'
    + f'<div class="amx-trip__act">{btn(614467, "tea", "Afternoon Tea: see live pricing")}{btn(375196, "boba", "Boba Tea Train: see live pricing", go=False)}</div>')
rep('<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/sacramentorivertrain/items/calendar/' + OLDQ + '" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="all">Every date on the River Fox calendar' + SR + '</a><a class="amx-btn" href="https://www.riverfoxtrain.com/trains/" target="_blank" rel="noopener">',
    '<div class="amx-trip__act"><a class="amx-btn" href="https://www.riverfoxtrain.com/trains/" target="_blank" rel="noopener">')
rep('dates and times from the FareHarbor calendar, read December 8, 2026. Schedules and prices can change without notice.</p></section>',
    f'dates and times from the FareHarbor calendar and fares from its booking pages, read December 9, 2026. Schedules and prices can change without notice.</p>\n{DISC}</section>')

# 3b. Railbike times from FareHarbor's January 2027 calendar (233202): weekend rides are Saturday and Sunday, not Friday
rep('Daily in January 2027; weekday rides at 9:30 and 11:30 am, 1, 2:30 and 4:30 pm, Friday and Saturday rides from 8 am',
    'Daily in January 2027; weekday rides at 9:30 and 11:30 am, 1, 2:30 and 4:30 pm; Saturday and Sunday rides at 8 and 10 am and noon (8 and 11 am on January 16); New Year&rsquo;s Day at 10:30 am and 12:30 pm')

# 3c. Yolo Explorer and Afternoon Tea run on Saturdays and Sundays only (FareHarbor 504517 and 614467, every 2027 date),
# not Fridays: January 2, 3, 9, 10, 17, 23, 24, 30 and 31 are weekends (no Yolo Explorer on Saturday, January 16)
rep('<p class="amx-trip__k">Fridays, Saturdays and some Sundays in January 2027 at 2 pm (January 2',
    '<p class="amx-trip__k">Weekends in January 2027 at 2 pm (January 2')
rep('Yolo Explorer and Afternoon Tea on Fridays and weekends at 2 pm;', 'Yolo Explorer and Afternoon Tea on weekends at 2 pm;')
rep('and the Yolo Explorer and Afternoon Tea leave at 2 pm on Fridays and weekends.', 'and the Yolo Explorer and Afternoon Tea leave at 2 pm on Saturdays and Sundays.', 2)   # the page and the old FAQPage text

# 3d. The glance panel's admission line: the weekday and weekend fares read December 9; the Yolo Explorer starts at $69
rep('Christmas Train adults 13 and up $89.95, children 3 to 12 $30, VIP $129, before fees; year-round family trips from about $78</dd>',
    'Christmas Train adults 13 and up $79.95 on weekdays and $89.95 on weekends, children 3 to 12 $30, VIP $129, before fees; year-round family trips from $69 for adults before fees</dd>')

# 4. Fare table: the fares read on December 9, before fees; the table is the #fares target -----------------------------
rep('<div class="amx-tbl"><table><caption class="rtt-sr">River Fox Train fares, checked December 8, 2026</caption>',
    '<div class="amx-tbl" id="fares"><table><caption class="rtt-sr">River Fox Train fares, checked December 9, 2026</caption>')
rep('<tr><th scope="row">Christmas Train</th><td>$89.95</td><td>13+</td><td>1</td><td>Child 3 to 12 $30, VIP $129, lap infants free</td></tr><tr><th scope="row">Yolo Explorer</th><td>$95.05</td><td>All</td><td>2</td><td>Golden Fox VIP costs more; Pet Ticket for dogs</td></tr>',
    '<tr><th scope="row">Christmas Train</th><td>$79.95</td><td>13+</td><td>1</td><td>$89.95 on weekend trains; child 3 to 12 $30, VIP $129, lap infants free</td></tr><tr><th scope="row">Yolo Explorer</th><td>$69</td><td>All</td><td>2</td><td>Child $30; Golden Fox VIP $84.95; $10 Pet Ticket for dogs</td></tr>')
rep('<tr><th scope="row">Boba Tea Train</th><td>$78.14</td><td>All</td><td>1.5</td><td>January 16</td></tr><tr><th scope="row">Afternoon Tea</th><td>$105.65</td><td>All</td><td>1.5</td><td>Fridays and weekends in January</td></tr>',
    '<tr><th scope="row">Boba Tea Train</th><td>$69</td><td>All</td><td>1.5</td><td>January 16; under 6 $35, VIP $99</td></tr><tr><th scope="row">Afternoon Tea</th><td>$94.95</td><td>All</td><td>1.5</td><td>Weekends in January; child 3 to 12 $84.95</td></tr>')
rep('<tr><th scope="row">New Year&rsquo;s Eve Express</th><td>$164</td><td>21+</td><td>3</td><td>December 31</td></tr>',
    '<tr><th scope="row">New Year&rsquo;s Eve Express</th><td>$150</td><td>21+</td><td>3</td><td>December 31; private car for 60, $8,000</td></tr>')
rep('Prices from riverfoxtrain.com&rsquo;s trains page and the FareHarbor checkout, read December 8, 2026. Fees are added at checkout; prices can change without notice.',
    'Christmas, Yolo Explorer, tea, boba and New Year&rsquo;s Eve fares from the FareHarbor booking pages, read December 9, 2026, before fees; Family Fun Day, Pumpkin Patch Express and Old Vine Express from riverfoxtrain.com&rsquo;s trains page with fees, read December 8. They are projected prices: the booking page has the live ones.')

# 5. FAQ ------------------------------------------------------------------------------------------------------------
rep('<p>It depends on the trip. On December 8, 2026 the Christmas Train was $89.95 for ages 13 and up, $30 for ages 3 to 12 and $129 for VIP, before fees; family trips like the Boba Tea Train and Family Fun Day start at $78.14, the Yolo Explorer at $95.05 and the Pumpkin Patch Express at $109.94.</p>',
    f'<p>It depends on the trip. On December 9, 2026 the <a href="{RIDE}">River Fox Christmas Train</a> was $79.95 to $89.95 for ages 13 and up, $30 for ages 3 to 12 and $129 for VIP, before fees; the Yolo Explorer starts at $69 for adults and $30 for children, the Boba Tea Train at $69 and the Pumpkin Patch Express at $109.94 with fees. Every trip is in the <a href="#fares">fare table</a>.</p>')
rep('<p>Not all of it. On December 8, 2026 the booking calendar showed 70 departures between December 9 and 24 still taking bookings and 4 full with a waitlist, mostly Saturday afternoons; 2 more could be booked by phone at (800) 866-1690. See the <a href="#xmas-board">departure board</a> for each day.</p>',
    f'<p>Not all of it. On December 8 and again on December 9, 2026 the booking calendar showed 70 departures between December 9 and 24 still taking bookings and 4 full with a waitlist, mostly Saturday afternoons; 2 more could be booked by phone at (800) 866-1690. See the <a href="#xmas-board">departure board</a> for each day, or our <a href="{RIDE}">River Fox Christmas Train in West Sacramento</a> guide.</p>')

# 6. Sources ---------------------------------------------------------------------------------------------------------
rep('Dates, times, prices, policies and history come from River Fox Train&rsquo;s own website and FareHarbor booking pages, read December 8, 2026, with the company history checked against Wikipedia.',
    'Dates, times, prices, policies and history come from River Fox Train&rsquo;s own website and FareHarbor booking pages, read December 8 and 9, 2026, with the line&rsquo;s 1992 sale and the 2020 Sacramento Weir abandonment petition from the Surface Transportation Board&rsquo;s notice in the Federal Register (85 FR 19791, April 8, 2020), and the company history checked against Wikipedia.')
rep('<li><a href="https://www.riverfoxtrain.com/train-info/" target="_blank" rel="noopener">River Fox Train: Train info and history<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    '<li><a href="https://www.riverfoxtrain.com/train-info/" target="_blank" rel="noopener">River Fox Train: Train info and history<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://www.govinfo.gov/content/pkg/FR-2020-04-08/pdf/2020-07330.pdf" target="_blank" rel="noopener">Surface Transportation Board: Sierra Northern Railway, Abandonment Exemption in Yolo County (Federal Register, April 8, 2020)<span class="rtt-sr"> (opens in a new tab)</span></a></li>')

# 6b. Accessibility (playbook 9c): the struck-out sold departures were rgba(35,28,25,.6) on white, 4.43 to 1 (axe)
rep('border:1px dashed rgba(35,28,25,.3);color:rgba(35,28,25,.6)}', 'border:1px dashed rgba(35,28,25,.3);color:#5f554f}')

# 7. Structured data: dates to the publishing moment, FAQ answers as on the page, the history citations --------------
m = re.search(r'(<script type="application/ld\+json">)([\s\S]*?)(</script>)', s)
ld = json.loads(m.group(2))
byid = {n.get('@id'): n for n in ld['@graph']}
byid[URL].update({'dateModified': PUB, 'datePublished': PUB, 'lastReviewed': PUB[:10]})
byid[URL + '#post'].update({'dateModified': PUB, 'datePublished': PUB,
                            'citation': ['https://www.riverfoxtrain.com/train-info/', 'https://www.govinfo.gov/content/pkg/FR-2020-04-08/pdf/2020-07330.pdf']})
FHU = lambda pk: FH(pk).replace('&amp;', '&')
for n in ld['@graph']:
    for o in n.get('offers', []) if isinstance(n.get('offers'), list) else []:
        if 'fareharbor.com' in o.get('url', ''):
            o['url'] = FHU(int(o['url'].rstrip('/').rsplit('/', 1)[1]))
trip = lambda k: byid[URL + '#trip-' + k]
mu = byid[URL + '#museum']; ap = {p['name']: p for p in mu['additionalProperty']}
assert '$89.95' in ap['Christmas Train 2026']['value'] and '$164' in ap["New Year's Eve Express 2026"]['value'] and '$95.05' in ap['Yolo Explorer']['value']
ap['Christmas Train 2026']['value'] = ap['Christmas Train 2026']['value'].replace('standard 13+ $89.95', 'standard 13+ $79.95 on weekdays and $89.95 on weekends')
ap["New Year's Eve Express 2026"]['value'] = ap["New Year's Eve Express 2026"]['value'].replace('from $164', '$150 before fees')
ap['Yolo Explorer']['value'] = ap['Yolo Explorer']['value'].replace('from $95.05', 'from $69 for adults and $30 for children 3 to 12, before fees')
assert mu['priceRange'] == 'Park free; train trips from $78.14 per person'
mu['priceRange'] = 'Park free; train trips from $69 per adult before fees'

xo = trip('christmas-train')['offers']
assert xo[0]['price'] == 89.95
xo[0].update({'name': 'Standard ticket, ages 13+, weekday trains, before fees', 'price': 79.95})
xo.insert(1, dict(xo[0], name='Standard ticket, ages 13+, weekend trains, before fees', price=89.95))
o = trip('new-years-eve')['offers'][0]; assert o['price'] == 164; o.update({'name': 'Per person, 21+, before fees', 'price': 150})
o = trip('yolo-explorer')['offers'][0]; assert o['price'] == 95.05; o.update({'name': 'Copper Fox adult, before fees', 'price': 69})
trip('yolo-explorer')['offers'].append(dict(o, name='Golden Fox adult, before fees', price=84.95))
trip('yolo-explorer')['offers'].append(dict(o, name='Child, ages 3 to 12, before fees', price=30))
assert 'offers' not in trip('railbikes')
trip('railbikes')['offers'] = [{'@type': 'Offer', 'name': 'One bike for two riders, before fees', 'price': 130, 'priceCurrency': 'USD', 'url': FHU(233202), 'availability': 'https://schema.org/InStock'},
                               {'@type': 'Offer', 'name': 'Single weekday rider, before fees', 'price': 65, 'priceCurrency': 'USD', 'url': FHU(233202), 'availability': 'https://schema.org/InStock'}]
plain = lambda x: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', x))).strip()
faqs = {f'faq-{i}': (q, a) for i, q, a in re.findall(r'<details id="faq-(\d+)"><summary>([\s\S]*?)</summary><p>([\s\S]*?)</p></details>', s)}
for q in byid[URL + '#faq']['mainEntity']:
    k = q['@id'].split('#')[1]
    q['name'], q['acceptedAnswer']['text'] = plain(faqs[k][0]), plain(faqs[k][1])
s = s[:m.start(2)] + json.dumps(ld, ensure_ascii=False) + s[m.end(2):]
assert s.count('<script type="application/ld+json">') == 1

# house rules on the visible page (the train's own product name stays only inside URLs)
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', s)))
# Lead review: a fixed "16 days left" is only true on December 8; the last date stays true (playbook 9a, point 6).
rep('<div class="amx-trip__n"><b>16</b><span>days left</span></div>', '<div class="amx-trip__n"><b>24</b><span>Dec, last train</span></div>')
# Lead review (live QA): the breadcrumb's current page was 3.9 to 1 (playbook 9c).
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}</style><nav class="rtt-mp-crumb"')
for bad in ['—', '–', '!', 'magical', 'Magical', 'magic', 'Magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of', ' - ', 'travel guide']:
    assert bad not in vis, (bad, vis[max(0, vis.find(bad) - 80):vis.find(bad) + 30])
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('old', len(src), hashlib.sha256(src.encode()).hexdigest()[:12], 'new', len(s), hashlib.sha256(s.encode()).hexdigest()[:12])
