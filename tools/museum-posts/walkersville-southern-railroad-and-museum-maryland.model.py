# Walkersville Southern Railroad & Museum guide to the Colebrookdale standard (Dec 9 2026). Every edit is a find and
# replace on the stored post body (walkersville-southern-railroad-and-museum-maryland.prev.html) that must match
# exactly as many times as given. Run: python3 tools/museum-posts/walkersville-southern-railroad-and-museum-maryland.model.py
# [publish moment]   (writes the .html beside it)
#
# Research, December 9 2026: FareHarbor company wsrr, every item's calendar for December 2026 to December 2027.
# Santa Train (667804): Dec 12 1:30 pm (the 11 am and 4 pm no longer listed), Dec 13, 19 and 20 at 11, 1:30 and 4,
# Dec 24 at 11 and 2, as the card already said. Christmas Lights Train (751583): Dec 11 and 18 at 6 pm. No other item
# has a date posted through December 2027. Booking pages read for fares: Santa Train Dec 19 11 am (coach $30 and $28,
# but only table car spaces were left on that train) and Lights Train Dec 11 (one coach seat of each kind left, tables
# open); private spaces $150 to $850 on both. Other fares from wsrr.org/train-fares. History: the Maryland Historical
# Trust's 2017 Determination of Eligibility for the Walkersville Railroad Station (F-8-39) and wsrr.org. The old
# sources note named Wikipedia; the page's history facts are on wsrr.org, in the MHT review or in the museum's own
# October 2026 review of this guide (Museum Verified), so the note now names those.
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'walkersville-southern-railroad-and-museum-maryland'
src = open(os.path.join(here, slug + '.prev.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else '2026-12-09T02:12:00-08:00'   # publish moment, Pacific (step 10)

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

SANTA = '/christmas-train-rides/maryland/santa-trains-walkersville'
LIGHTS = '/christmas-train-rides/maryland/christmas-lights-train-walkersville'
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'

# 1. Header line and glance panel ---------------------------------------------------------------------------------
rep('Walkersville, Maryland &middot; Updated December 8, 2026 &middot;', 'Walkersville, Maryland &middot; Updated December 9, 2026 &middot;')
rep('Hours and prices from the railroad&rsquo;s fare page and booking calendar, checked December 8, 2026.',
    'Hours and prices from the railroad&rsquo;s fare page and booking calendar, checked December 9, 2026.')

# 2. Christmas section: date numerals, projected prices, See live pricing, ride page links named for the train ------
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>12</b><span>Santa trains left</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-santa-train"><div class="amx-trip__n"><b>12</b><span>Dec</span></div>')
rep('on December 12 only the 1:30 pm train still showed seats when we checked.',
    'on December 12 only the 1:30 pm train was still listed on December 9. Coach benches go first: on December 9 the 11 am train on December 19 had only table car spaces left, so book the space you want early.')
rep('<p class="amx-trip__fare">Coach $30 for ages 13 and up and $28 for ages 2 to 12; children under 2 ride free on a lap, otherwise they need a ticket.</p>',
    '<p class="amx-trip__fare"><b>$28 to $30</b> projected price in coach: $30 ages 13 and up, $28 ages 2 to 12; children under 2 ride free on a lap. A table for four is $150, a private caboose $500 or $600 and the lounge car $850. Select the button below to see live pricing.</p>')
rep('data-amx-book="santa">Pick a Santa Train<span', 'data-amx-book="santa">See live pricing<span')
rep(f'<a class="amx-btn" href="{SANTA}">Our Santa Train guide</a>', f'<a class="amx-link" href="{SANTA}">Santa Trains in Walkersville: our full guide</a>')

rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>6</b><span>pm departure</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-christmas-lights-train"><div class="amx-trip__n"><b>11</b><span>Dec</span></div>')
rep('<p class="amx-trip__fare">Same prices as the Santa Train: coach $30 (13 and up) and $28 (2 to 12), under 2 free on a lap.</p>',
    '<p class="amx-trip__fare"><b>$28 to $30</b> projected price in coach, the same fares as the Santa Train: $30 ages 13 and up, $28 ages 2 to 12, under 2 free on a lap; tables and private spaces $150 to $850. Select the button below to see live pricing.</p>')
rep('data-amx-book="lights">Book the Lights Train<span', 'data-amx-book="lights">See live pricing<span')
rep(f'<a class="amx-btn" href="{LIGHTS}">Our Lights Train guide</a>', f'<a class="amx-link" href="{LIGHTS}">Christmas Lights Train in Walkersville: our full guide</a>')
rep('</div></div></li>\n</ol>\n<figure class="amx-ph">', '</div></div></li>\n</ol>\n' + DISC + '\n<figure class="amx-ph">')
rep('Dates, times and seating from the railroad&rsquo;s FareHarbor booking calendar, checked December 8, 2026.',
    'Dates, times and seating from the railroad&rsquo;s FareHarbor booking calendar, checked December 9, 2026.')
rep(' Booking through these buttons supports Rally Takes the Train at no extra cost to you. Missed this year?', ' Missed this year?')

# order the cards by date: the Christmas Lights Train (December 11) before the Santa Train (December 12)
i = s.index('<li class="amx-trip amx-trip--xmas" id="ride-santa-train">'); j = s.index('<li class="amx-trip amx-trip--xmas" id="ride-christmas-lights-train">')
k = s.index('</li>', j) + 5
assert i < j and s[j - 1] == '\n'
s = s[:i] + s[j:k] + '\n' + s[i:j - 1] + s[k:]

# 3. History: the depot's own story from the Maryland Historical Trust (the hook's facts, in more depth) -------------
rep('The station itself dates from about 1880.</p>',
    'The station itself dates from about 1880, in the railroad&rsquo;s history.</p>\n'
    '<h3 class="amx-h3">A depot in a village called Georgetown</h3>\n'
    '<p>The Maryland Historical Trust looked closely at the station in 2017, and its review tells a fuller story. The Maryland legislature chartered the Frederick and Pennsylvania Line Railroad in March 1867, building started in the summer of 1869, and the line opened in October 1872; the Pennsylvania Railroad leased it in 1875 and built the tool shed that still stands behind the station. The review dates the frame depot itself to about 1872, and in that year a local newspaper, and the next year&rsquo;s county atlas, put it in a village called Georgetown. The older settlement of Walkersville lay to the southeast, the two grew together along what is now Main Street, and they took the name Walkersville because it had a post office and Georgetown did not. The town incorporated in 1892.</p>\n'
    '<p>The depot was, in a 1904 newspaper&rsquo;s words, &ldquo;a great shipping point for grain and agricultural implements, fertilizers, etc.,&rdquo; and it also held public auctions and at least one funeral. A fire in the early 1900s badly damaged it, and the roof was most likely lowered when it was rebuilt; recent repairs found the charred studs, and in 2010 a concrete slab replaced its old foundation of railroad ties. The 2017 review recommended the station as eligible for the National Register of Historic Places.</p>')

# 4. The other trips: projected price lines, See live pricing on their own items -------------------------------------
rep('<p class="amx-trip__fare">Coach $22 adults, $21 seniors 55 and up, $20 ages 2 to 12; Parlor Car $38; private caboose for up to 20, $450 (reserve by phone or email).</p>',
    '<p class="amx-trip__fare"><b>$20 to $22</b> projected price in coach: $22 adults, $21 seniors 55 and up, $20 ages 2 to 12; Parlor Car $38; private caboose for up to 20, $450 (reserve by phone or email). No 2027 dates were on the booking calendar on December 9; select the button below to see live pricing when they post.</p>')
rep('data-amx-book="scenic">See excursion dates<span', 'data-amx-book="scenic">See live pricing<span')
rep('<a class="amx-btn" href="https://fareharbor.com/embeds/book/wsrr/items/667708/', '<a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/wsrr/items/667708/')
rep('<p class="amx-trip__fare">Coach $25 adults, $24 seniors, $23 ages 2 to 12; Parlor Car $50; private caboose $500.</p>',
    '<p class="amx-trip__fare"><b>$23 to $25</b> projected price in coach: $25 adults, $24 seniors, $23 ages 2 to 12; Parlor Car $50; private caboose $500. Dates post on the booking calendar a season at a time.</p>')
rep('A cab ride puts you in the locomotive next to the engineer for a 30-minute slot, $99; riders are 18 and up, or younger with a parent or guardian. Hand on the Throttle, $175 for 30 minutes, lets a licensed driver 18 or older run the engine.</p>',
    'A cab ride puts you in the locomotive next to the engineer for a 30-minute slot, $99; riders are 18 and up, or younger with a parent or guardian. Hand on the Throttle, $175 for 30 minutes, lets a licensed driver 18 or older run the engine.</p><p class="amx-trip__fare"><b>$99 to $175</b> projected price for a 30-minute slot. Select the button below to see live pricing.</p>')
rep('data-amx-book="cab">Cab ride dates<span', 'data-amx-book="cab">See live pricing<span')
rep('<a class="amx-btn" href="https://fareharbor.com/embeds/book/wsrr/items/667821/', '<a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/wsrr/items/667821/')
rep('</div></div></li>\n</ol>\n<h3 class="amx-h3">Passes, parties and charters</h3>', '</div></div></li>\n</ol>\n' + DISC + '\n<h3 class="amx-h3">Passes, parties and charters</h3>')

# 5. FAQ: the price answers link to the fares (the Christmas seating table carries id="fares"); Christmas trains by name
rep('<h3 class="amx-h3">Where you sit at Christmas</h3>', '<h3 class="amx-h3" id="fares">Where you sit at Christmas, and what it costs</h3>')
faq(1, 'Santa Trains ran on Black Friday', f'<a href="{SANTA}">Santa Trains</a> ran on Black Friday')
faq(1, 'On December 8 these were still open:', 'On December 9 these were still listed:')
faq(2, 'and the lounge car $850 for up to 20.</p>', f'and the lounge car $850 for up to 20. The <a href="#fares">seating and fare table</a> compares them, and our <a href="{SANTA}">Santa Trains in Walkersville guide</a> has every date.</p>')
faq(3, 'It is a 70-minute ride on a decorated train', f'The <a href="{SANTA}">Santa Train</a> is a 70-minute ride on a decorated train')
faq(4, 'A new evening train for 2026 at 6 pm on Fridays, December 4, 11 and 18.', f'The <a href="{LIGHTS}">Christmas Lights Train</a> is a new evening train for 2026 at 6 pm on Fridays, December 4, 11 and 18; the last two are December 11 and 18.')
faq(5, 'it runs both the Santa Trains and the Christmas Lights Train in December.', f'it runs both the <a href="{SANTA}">Santa Trains</a> and the <a href="{LIGHTS}">Christmas Lights Train</a> in December.')
faq(8, 'with Parlor Car seats at $50.</p>', 'with Parlor Car seats at $50. Christmas fares are in the <a href="#fares">seating and fare table</a>.</p>')
rep('On December 8 these were still open:', 'On December 9 these were still listed:')   # the FAQPage structured data

# 6. Sources ---------------------------------------------------------------------------------------------------------
rep('<li><a href="https://wsrr.org/support-our-museum/renovation-campaign/" target="_blank" rel="noopener">Museum renovation campaign<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    '<li><a href="https://wsrr.org/support-our-museum/renovation-campaign/" target="_blank" rel="noopener">Museum renovation campaign<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://wsrr.org/category/historic-sites/" target="_blank" rel="noopener">Walkersville Southern: historic sites along the line<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://apps.mht.maryland.gov/Medusa/PDF/Frederick/F-8-39.pdf" target="_blank" rel="noopener">Maryland Historical Trust: Walkersville Railroad Station, F-8-39 (PDF)<span class="rtt-sr"> (opens in a new tab)</span></a></li>')
rep('Dates, fares and policies from the railroad&rsquo;s website and booking calendar, checked December 8, 2026. History from the railroad&rsquo;s site and Wikipedia.',
    'Dates, fares and policies from the railroad&rsquo;s website and booking calendar, checked December 9, 2026. History from the railroad&rsquo;s site and the Maryland Historical Trust&rsquo;s 2017 eligibility review of the station.')

# 7. Publish date, breadcrumb contrast, alert buttons at least 24px --------------------------------------------------
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"', f'"datePublished": "{PUB}", "dateModified": "{PUB}"')
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}</style><nav class="rtt-mp-crumb"')

for m in re.finditer(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', s):
    json.loads(m.group(1))
assert 'December 8' not in re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', s), 'a December 8 date is left'

def vis(x):
    x = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', x)
    return re.sub(r'<[^>]+>', ' ', x)
for bad in ['—', '–', ' - ', '!', 'magical', 'Magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of']:
    assert vis(s).count(bad) <= vis(src).count(bad), bad
open(os.path.join(here, slug + '.html'), 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest()[:16], len(src), 'new', hashlib.sha256(s.encode()).hexdigest()[:16], len(s))
