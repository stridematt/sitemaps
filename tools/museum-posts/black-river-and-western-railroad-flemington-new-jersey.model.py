# Black River & Western Railroad guide to the Colebrookdale standard (Dec 9 2026). Every edit is a find and replace on
# the stored post body (black-river-and-western-railroad-flemington-new-jersey.prev.html) that must match exactly as many
# times as given. Run: python3 tools/museum-posts/black-river-and-western-railroad-flemington-new-jersey.model.py
# [publish moment] (writes the .html beside it)
#
# Research, December 9 2026: FareHarbor company blackriverandwesternrailroad, every item's calendar for December 2026 to
# November 2027. Only the Santa Express (403022) has bookable trains: Friday, December 18 at 11:45 am and 6:30 pm (the
# 2:00 pm train open on December 8 had filled). No other ride has 2027 dates on sale. Booking pages read for fares: the
# 11:45 am train (coach $45.99 and $42.99, Premium Coach tables $103.98 and $207.96, caboose $649.99) and the 6:30 pm
# train ($48.99, $45.99, $109.98, $219.96, $675); the railroad's "starting at" fares ($36.99 and $33.99) were the
# earliest dates'. This page is Museum Verified (October 22, 2026): its facts stay, the kids section is untouched.
# History: the Hunterdon County Cultural and Heritage Commission marker "Flemington Railroad Company" and the National
# Register nomination for the Lambertville Historic District.
import hashlib, os, re, sys, json
here = os.path.dirname(os.path.abspath(__file__))
slug = 'black-river-and-western-railroad-flemington-new-jersey'
src = open(os.path.join(here, slug + '.prev.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else '2026-12-09T01:50:00-08:00'   # publish moment, Pacific (step 10)

def rep(old, new, count=1):
    global s
    n = s.count(old)
    assert n == count, (n, old[:140])
    s = s.replace(old, new)

CO = 'blackriverandwesternrailroad'
TAGS = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FH = lambda pk: f"https://fareharbor.com/embeds/book/{CO}/items/{pk}/{TAGS}"
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
A = 'target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
def btn(pk, key, text='See live pricing', go=True):
    return f'<a class="amx-btn{" amx-btn--go" if go else ""}" href="{FH(pk)}" {A} data-amx-book="{key}">{text}{SR}</a>'
def oldbtn(pk, key, text):
    return f'<a class="amx-btn amx-btn--go" href="{FH(pk)}" {A} data-amx-book="{key}">{text}{SR}</a>'
RIDE = '/christmas-train-rides/new-jersey/santa-express-flemington'
DISC = 'Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.'
NOSALE = 'No 2027 dates were on sale on December 9; select the alert button to hear when they are, or the calendar button to see live pricing once they post.'

rep('Flemington and Ringoes, New Jersey &middot; Updated December 8, 2026 &middot;', 'Flemington and Ringoes, New Jersey &middot; Updated December 9, 2026 &middot;')

# 1. Christmas: the December 9 seats, the projected price, See live pricing, the ride page by name ------------------
rep(f'<a class="amx-chip" href="https://fareharbor.com/embeds/book/{CO}/items/403022/availability/2115523825/book/{TAGS}" {A} data-amx-book="santa-express">2:00 pm{SR}</a>', '')
rep('<p>On December 8 the FareHarbor calendar showed open seats only on <b>Friday, December 18</b>, and the railroad&rsquo;s own banner points families to that day too. Tap a time to go straight to that train. The other remaining days showed nothing to book; the railroad keeps no tickets back for the station, but cancellations do come back online.</p>',
    '<p>On December 9 the FareHarbor calendar showed open seats only on <b>Friday, December 18</b>, at 11:45 am and 6:30 pm; the 2:00 pm train had filled the day before, and the evening train was down to its last places. Tap a time to go straight to that train. The other remaining days showed nothing to book; the railroad keeps no tickets back for the station, but cancellations do come back online.</p>'
    '<p class="amx-trip__fare"><b>$42.99 to $675</b> projected price on the December 18 trains: coach $45.99 for ages 12 and up and $42.99 for ages 3 to 11 at 11:45 am, $48.99 and $45.99 at 6:30 pm; Premium Coach tables $103.98 to $109.98 for two and $207.96 to $219.96 for four; a private caboose for up to 14, $649.99 to $675. Under 3 ride free on a lap. Select the button below to see live pricing.</p>')
rep(f'<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/{CO}/items/403022/calendar/{TAGS}" {A} data-amx-book="santa-express">Santa Express calendar on FareHarbor{SR}</a><a class="amx-link" href="/christmas-train-rides/new-jersey/santa-express-flemington">Our Santa Express ride page</a><button type="button" class="amx-link" data-amx-alert="santa">Email me when 2027 tickets open</button></div></div></div>',
    '<div class="amx-trip__act">' + btn(403022, 'santa-express') + f'<a class="amx-link" href="{RIDE}">Santa Express in Flemington: our full guide</a><button type="button" class="amx-link" data-amx-alert="santa">Email me when 2027 tickets open</button></div>\n<p class="amx-note">{DISC}</p></div></div>')
rep('<caption class="rtt-sr">Santa Express 2026 starting fares</caption><thead><tr><th scope="col">Seat</th><th scope="col">From</th><th scope="col">Good to know</th></tr></thead>',
    '<caption class="rtt-sr">Santa Express 2026 fares on the December 18 trains, from the railroad&rsquo;s FareHarbor booking pages</caption><thead><tr><th scope="col">Seat</th><th scope="col">December 18</th><th scope="col">Good to know</th></tr></thead>')
rep('<tr><th scope="row">Coach, ages 12 and up</th><td>$36.99</td><td>Reserved, flip-over seats</td></tr>',
    '<tr><th scope="row">Coach, ages 12 and up</th><td>$45.99 at 11:45 am, $48.99 at 6:30 pm</td><td>Reserved, flip-over seats; $36.99 on the earliest dates</td></tr>')
rep('<tr><th scope="row">Coach, ages 3 to 11</th><td>$33.99</td><td>Every child 3 or older needs a ticket</td></tr>',
    '<tr><th scope="row">Coach, ages 3 to 11</th><td>$42.99 at 11:45 am, $45.99 at 6:30 pm</td><td>Every child 3 or older needs a ticket; $33.99 on the earliest dates</td></tr>')
rep('<tr><th scope="row">Premium Coach</th><td>$85.98 for 2, $171.96 for 4</td>',
    '<tr><th scope="row">Premium Coach</th><td>$103.98 to $109.98 for 2, $207.96 to $219.96 for 4</td>')
rep('<tr><th scope="row">Private caboose</th><td>$599.99</td>',
    '<tr><th scope="row">Private caboose</th><td>$649.99 to $675</td>')
rep('<p class="amx-note">Dates and seats from the FareHarbor calendar; inclusions, car visits, fares and rules from the railroad&rsquo;s Santa Express page. Checked December 8, 2026.</p>',
    '<p class="amx-note">Dates, seats and the December 18 fares from the FareHarbor calendar and booking pages, checked December 9, 2026; inclusions, car visits, the Club Car and rules from the railroad&rsquo;s Santa Express page, checked December 8, 2026.</p>')

# 2. History: the 1854 line, from the county marker and the Lambertville National Register nomination -----------------
rep('<h3 class="amx-h3">Friends with a steam habit</h3>',
    '<h3 class="amx-h3">The first railroad into Flemington</h3>\n<p>The track you ride is more than a century older than the company that runs it. The Flemington Railroad opened it in 1854, running south from Flemington through Ringoes to Lambertville, where it met the Belvidere Delaware Railroad along the Delaware River. A Hunterdon County Cultural and Heritage Commission marker on Church Street in Flemington calls it the first of the town&rsquo;s three railroads. In Lambertville, the National Register nomination for the town&rsquo;s historic district records, railroad shops grew up soon after the branch was finished and built locomotives as well as freight and passenger cars; when the Pennsylvania Railroad took over the Belvidere Delaware in 1871, the shops turned to maintenance and repairs.</p>\n<h3 class="amx-h3">Friends with a steam habit</h3>')

# 3. Every trip: a projected price line; with no 2027 dates on sale, the alert first and the calendar second (9b) ------
rep(f'<div class="amx-trip__act">{oldbtn(303071, "limited", "Black River Limited on FareHarbor")}<button type="button" class="amx-link" data-amx-alert="limited">Tell me when summer dates post</button></div>',
    f'<p class="amx-trip__fare"><b>$16 to $18</b> projected price, the 2026 starting coach fares: $18 for ages 12 and up, $16 for ages 3 to 11, under 3 free on a lap. {NOSALE}</p><div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="limited">Tell me when summer dates post</button>' + btn(303071, 'limited', 'See the booking calendar', go=False) + '</div>')
rep(f'<div class="amx-trip__act">{oldbtn(285620, "easter", "Easter Bunny Express on FareHarbor")}<button type="button" class="amx-link" data-amx-alert="easter">Alert me for Easter tickets</button></div>',
    f'<p class="amx-trip__fare"><b>$21.99 to $399</b> projected price, the 2026 fares: coach $22.99 for ages 12 and up and $21.99 for ages 3 to 11, a caboose for up to 14 at $399. {NOSALE}</p><div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="easter">Alert me for Easter tickets</button>' + btn(285620, 'easter', 'See the booking calendar', go=False) + '</div>')
rep(f'<div class="amx-trip__act">{oldbtn(258930, "pumpkin", "Pumpkin Train on FareHarbor")}<button type="button" class="amx-link" data-amx-alert="pumpkin">Alert me for pumpkin season</button></div>',
    f'<p class="amx-trip__fare"><b>$16.99 to $22.99</b> projected price, the 2026 starting coach fares: $22.99 for ages 12 and up, $16.99 for ages 3 to 11. {NOSALE}</p><div class="amx-trip__act"><button type="button" class="amx-btn amx-btn--go" data-amx-alert="pumpkin">Alert me for pumpkin season</button>' + btn(258930, 'pumpkin', 'See the booking calendar', go=False) + '</div>')
rep(f'<div class="amx-trip__act">{oldbtn(475942, "historic-tour", "Historic Tour on FareHarbor")}</div>',
    '<p class="amx-trip__fare"><b>$24.99 to $29.95</b> projected price, the 2026 starting fares: $29.95 for ages 12 and up, $24.99 for ages 3 to 11. No 2027 dates were on sale on December 9; select the button below to see live pricing once they post.</p><div class="amx-trip__act">' + btn(475942, 'historic-tour') + '</div>')
rep(f'<div class="amx-trip__act">{oldbtn(541867, "fathers-day", "Father&rsquo;s Day Special on FareHarbor")}</div>',
    '<p class="amx-trip__fare"><b>$16 to $18</b> projected price, the 2026 coach fares, with Dad free. No 2027 dates were on sale on December 9; select the button below to see live pricing once they post.</p><div class="amx-trip__act">' + btn(541867, 'fathers-day') + '</div>')
# the company's whole item list is not a booking link (playbook 3: every train to its own item)
rep(f'<div class="amx-trip__act"><a class="amx-link" href="https://fareharbor.com/embeds/book/{CO}/items/{TAGS}" {A} data-amx-book="all">Every BR&amp;W ride on FareHarbor{SR}</a><button type="button" class="amx-link" data-amx-alert="photo">',
    '<div class="amx-trip__act"><button type="button" class="amx-link" data-amx-alert="photo">')
rep('<p class="amx-note">Ride descriptions from each ride page on blackriverrailroad.com; ride lengths from those pages and FareHarbor listings. Checked December 8, 2026.</p>',
    f'<p class="amx-note">Ride descriptions from each ride page on blackriverrailroad.com; ride lengths from those pages and FareHarbor listings. Fares are the 2026 ones; the railroad sets new fares each season. {DISC}</p>')

# 4. Fares section -----------------------------------------------------------------------------------------------------
rep('<tr><th scope="row">Santa Express</th><td>$36.99</td><td>$33.99</td></tr>',
    '<tr><th scope="row">Santa Express</th><td>$36.99 to $48.99</td><td>$33.99 to $45.99</td></tr>')
rep('<p class="amx-note">Fares are the &ldquo;starting at&rdquo; coach prices on each ride page; policies from the railroad&rsquo;s FAQ and ticket policy pages. Checked December 8, 2026.</p>',
    '<p class="amx-note">Fares are the &ldquo;starting at&rdquo; coach prices on each ride page, and for the Santa Express the range up to the December 18 trains on FareHarbor; policies from the railroad&rsquo;s FAQ and ticket policy pages. Checked December 8 and 9, 2026.</p>')

# 5. FAQ: the December 9 seats and fares, links to the fare table and the ride page by name ----------------------------
rep('In 2026 it runs on select days from November 21 to December 20.</p>',
    f'In 2026 it runs on select days from November 21 to December 20. See our <a href="{RIDE}">Santa Express in Flemington</a> guide.</p>')
rep('<p>On December 8, FareHarbor showed open seats only on Friday, December 18, at 11:45 am, 2 pm and 6:30 pm.',
    f'<p>On December 9, FareHarbor showed open seats only on Friday, December 18, at 11:45 am and 6:30 pm; our <a href="{RIDE}">Santa Express in Flemington</a> guide keeps the open times current.')
rep('"text": "On December 8, FareHarbor showed open seats only on Friday, December 18, at 11:45 am, 2 pm and 6:30 pm.',
    '"text": "On December 9, FareHarbor showed open seats only on Friday, December 18, at 11:45 am and 6:30 pm.')
rep('<p>Starting fares in 2026 are $36.99 for coach riders 12 and up and $33.99 for ages 3 to 11. Children under 3 ride free on a lap. Premium Coach tables start at $85.98 for two and $171.96 for four, a private caboose for up to 14 is $599.99, and the Club Car is $1,699.99.</p>',
    '<p>Starting fares in 2026 were $36.99 for coach riders 12 and up and $33.99 for ages 3 to 11; the December 18 trains cost $45.99 and $42.99 at 11:45 am and $48.99 and $45.99 at 6:30 pm. Children under 3 ride free on a lap. On December 18, Premium Coach tables are $103.98 to $109.98 for two and $207.96 to $219.96 for four and a private caboose for up to 14 is $649.99 to $675; the Club Car is $1,699.99. See the <a href="#fares">fare table</a>.</p>')
rep('"text": "Starting fares in 2026 are $36.99 for coach riders 12 and up and $33.99 for ages 3 to 11. Children under 3 ride free on a lap. Premium Coach tables start at $85.98 for two and $171.96 for four, a private caboose for up to 14 is $599.99, and the Club Car is $1,699.99."',
    '"text": "Starting fares in 2026 were $36.99 for coach riders 12 and up and $33.99 for ages 3 to 11; the December 18 trains cost $45.99 and $42.99 at 11:45 am and $48.99 and $45.99 at 6:30 pm. Children under 3 ride free on a lap. On December 18, Premium Coach tables are $103.98 to $109.98 for two and $207.96 to $219.96 for four and a private caboose for up to 14 is $649.99 to $675; the Club Car is $1,699.99."')
rep('Themed trains cost more, up to $36.99 and $33.99 for the Santa Express. There are no senior or veteran discounts; groups of 20 or more can ask about a group rate.</p>',
    'Themed trains cost more, up to $48.99 and $45.99 for the Santa Express. There are no senior or veteran discounts; groups of 20 or more can ask about a group rate. The <a href="#fares">fare table</a> has every ride.</p>')
rep('Themed trains cost more, up to $36.99 and $33.99 for the Santa Express. There are no senior or veteran discounts; groups of 20 or more can ask about a group rate."',
    'Themed trains cost more, up to $48.99 and $45.99 for the Santa Express. There are no senior or veteran discounts; groups of 20 or more can ask about a group rate."')

# 6. Sources, dates, structured data -----------------------------------------------------------------------------------
rep(f'<li><a href="https://fareharbor.com/embeds/book/{CO}/{TAGS}" {A}>All rides on FareHarbor{SR}</a></li>',
    '<li><a href="https://www.hmdb.org/m.asp?m=16688" target="_blank" rel="noopener">Hunterdon County Cultural and Heritage Commission marker: Flemington Railroad Company (text as recorded by the Historical Marker Database)' + SR + '</a></li>'
    '<li><a href="https://npshistory.com/publications/lode/nr-lambertville-hd.pdf" target="_blank" rel="noopener">National Register of Historic Places nomination: Lambertville Historic District' + SR + '</a></li>')
rep('The page was reviewed by the railroad on October 22, 2026, and updated by us on December 8, 2026.</p>',
    'The 1854 line&rsquo;s early history comes from the Hunterdon County marker and the Lambertville Historic District nomination. The page was reviewed by the railroad on October 22, 2026, and updated by us on December 9, 2026.</p>')
OLD_OFF = [("Coach, ages 12+", "36.99"), ("Coach, ages 3 to 11", "33.99"), ("Premium Coach table for 2", "85.98"), ("Premium Coach table for 4", "171.96"), ("Private caboose, up to 14", "599.99")]
NEW_OFF = [("Coach, ages 12+", "45.99"), ("Coach, ages 3 to 11", "42.99"), ("Premium Coach table for 2", "103.98"), ("Premium Coach table for 4", "207.96"), ("Private caboose, up to 14", "649.99")]
CAL = f'https://fareharbor.com/embeds/book/{CO}/items/403022/calendar/'
for (n, p), (n2, p2) in zip(OLD_OFF, NEW_OFF):
    rep(f'{{"@type": "Offer", "name": "{n}", "price": "{p}", "priceCurrency": "USD", "availability": "https://schema.org/LimitedAvailability", "url": "{CAL}"}}',
        f'{{"@type": "Offer", "name": "{n2}", "price": "{p2}", "priceCurrency": "USD", "availability": "https://schema.org/LimitedAvailability", "url": "https://fareharbor.com/embeds/book/{CO}/items/403022/", "validThrough": "2026-12-18"}}')
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}"')

# contrast: the breadcrumb's current page (axe, as on the Arcade & Attica and Lebanon pages)
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}</style><nav class="rtt-mp-crumb"')

# contrast (axe, Dec 9): the passed days were faded with opacity .7 (3.6 to 1); keep them readable in the mute ink
rep('.rtt-post.rtt-post.amx-page .brw-days>li.brw-d--past{background:transparent;border-style:dashed;opacity:.7}',
    '.rtt-post.rtt-post.amx-page .brw-days>li.brw-d--past{background:transparent;border-style:dashed}\n.rtt-post.rtt-post.amx-page .brw-days>li.brw-d--past :is(b,span){color:#5f554f}')

# checks ---------------------------------------------------------------------------------------------------------------
for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
    json.loads(m.group(1))
def vis(x):
    x = re.sub(r'<div class="rtt-kz"[\s\S]*?<p class="rtt-post__meta">', ' ', x)   # the kids section keeps its own voice
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic ', 'unforgettable', 'nestled', 'boasts', 'in the heart of']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
for a in re.findall(r'<a [^>]*href="https://fareharbor\.com/[^"]*"[^>]*>', s):
    assert all(x in a for x in ('asn=fhdn', 'ref=rallytakesthetrain-usd', '_blank', 'sponsored')), a[:120]
    assert re.search(r'/items/\d+/', a), a[:120]
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest()[:16], len(src), 'new', hashlib.sha256(s.encode()).hexdigest()[:16], len(s))
