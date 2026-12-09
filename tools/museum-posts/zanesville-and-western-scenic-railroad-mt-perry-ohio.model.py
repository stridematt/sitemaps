# Zanesville & Western Scenic Railroad guide to the Colebrookdale standard (Dec 9 2026). Every edit is a find and
# replace on the stored post body (zanesville-and-western-scenic-railroad-mt-perry-ohio.prev.html) that must match
# exactly as many times as given. Run: python3 tools/museum-posts/zanesville-and-western-scenic-railroad-mt-perry-ohio.model.py
# [publish moment]   (writes the .html beside it)
#
# Research, December 9 2026: FareHarbor company zwsr, every item's calendar for December 2026 to December 2027. Santa
# Train Ride (539852): every hour 1 to 6 pm on December 12, 13, 19 and 20, all 24 departures open, matching the seat
# board. No other item has a 2027 date yet. Fares from zwsr.org (home page pricing and the Santa Train page): $10 and
# $7, $7 and $4 with a toy or food donation, Wine Tasting $50 or $95 for two. History: the Interstate Commerce
# Commission's valuation report on the Zanesville and Western Railway (Valuation Reports, vol. 28). The railroad has
# no history page of its own; the founding story on the page comes from a 2021 travel profile and a 2022 Ohio's
# Country Journal article, both cited in Sources (flagged to the lead).
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'zanesville-and-western-scenic-railroad-mt-perry-ohio'
src = open(os.path.join(here, slug + '.prev.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else '2026-12-09T02:33:00-08:00'   # publish moment, Pacific (step 10)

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

SANTA = '/christmas-train-rides/ohio/santa-train-mount-perry'
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
ICC = 'https://books.google.com/books?id=aOxDAAAAIAAJ'

# 1. Header line and glance panel ---------------------------------------------------------------------------------
rep('Mt. Perry, Ohio &middot; Updated December 8, 2026 &middot;', 'Mt. Perry, Ohio &middot; Updated December 9, 2026 &middot;')
rep('<p class="rtt-mp-checked">Times, fares and policies as the railroad posts them, checked December 8, 2026.',
    '<p class="rtt-mp-checked">Times, fares and policies as the railroad posts them, checked December 9, 2026.')

# 2. Christmas section ------------------------------------------------------------------------------------------------
rep('read from the railroad&rsquo;s FareHarbor calendar on December 8, 2026, when every one of them still showed open seats.',
    'read from the railroad&rsquo;s FareHarbor calendar on December 9, 2026, when every one of them still showed open seats.')
rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>40</b><span>minutes, all ages</span></div>',
    '<li class="amx-trip amx-trip--xmas" id="ride-santa-train"><div class="amx-trip__n"><b>12</b><span>Dec</span></div>')
rep('FareHarbor holds each seat for a one-hour slot, so plan the hour, not just the ride.</p>',
    'FareHarbor holds each seat for a one-hour slot, so plan the hour, not just the ride.</p>'
    '<p class="amx-trip__fare"><b>$7 to $10</b> projected price: $10 ages 14 and up, $7 ages 3 to 13, 2 and under free; $7 and $4 with a new toy or food donation, taken off at check-in. Select the button below to see live pricing.</p>')
rep('data-amx-book="santa">See every Santa Train seat<span', 'data-amx-book="santa">See live pricing<span')
rep(f'<a class="amx-btn" href="{SANTA}">Our Mt. Perry Santa Train guide</a></div></div></li>\n</ol>',
    f'<a class="amx-link" href="{SANTA}">Santa Train in Mt. Perry: our full guide</a></div></div></li>\n</ol>\n' + DISC)
rep('<h3 class="amx-h3">What the Santa Train costs</h3>', '<h3 class="amx-h3" id="fares">What the Santa Train costs</h3>')
rep('Santa Train fares as posted December 8, 2026</caption>', 'Santa Train fares as posted December 9, 2026</caption>')
rep('and the railroad&rsquo;s FareHarbor calendar, checked December 8, 2026. More holiday rides', 'and the railroad&rsquo;s FareHarbor calendar, checked December 9, 2026. More holiday rides')

# 3. History: the coal road from the ICC valuation report (the hook's facts, in more depth) --------------------------
rep('The branch toward Glass Rock, the one today&rsquo;s train still rides, is known as the Glass Rock Spur.</p>',
    'The branch toward Glass Rock, the one today&rsquo;s train still rides, is known as the Glass Rock Spur.</p>\n'
    '<h3 class="amx-h3">A coal road sold at foreclosure</h3>\n'
    '<p>The Interstate Commerce Commission&rsquo;s valuation report on the railroad, made when the government was running it in 1918, sets out how the Zanesville &amp; Western came to be. Predecessors of the Columbus, Sandusky and Hocking built its lines between 1884 and 1890: Thurston south through Fultonham to Drakes, and Fultonham east to Cannelville. When the Columbus, Sandusky and Hocking was sold at foreclosure, the buyer, Paul D. Cravath, deeded about 75 miles of it on October 16, 1902 to a company incorporated the next day, The Zanesville and Western Railway. The New York Central controlled it through the Toledo and Ohio Central, and the Commission called its lines an important link in that system&rsquo;s reach into the coal-mining region of southeastern Ohio. On January 1, 1918, during World War I, the United States Railroad Administration took over running it.</p>')

# 4. The other trips: projected price lines and See live pricing ------------------------------------------------------
rep('The 2026 dates below come from the operating schedule on zwsr.org, read December 8, 2026. The next season&rsquo;s dates had not been posted yet,',
    'The 2026 dates below come from the operating schedule on zwsr.org, read December 9, 2026. The next season&rsquo;s dates were not on zwsr.org or the FareHarbor calendar yet,')
rep('$10 for adults, $7 for ages 3 to 13, under 3 free. Tickets can be bought ahead or when you arrive.</p>',
    'Tickets can be bought ahead or when you arrive.</p><p class="amx-trip__fare"><b>$7 to $10</b> projected price: $10 ages 14 and up, $7 ages 3 to 13, 2 and under free. Select the button below to see live pricing.</p>')
rep('data-amx-book="ride">Book a train ride<span', 'data-amx-book="ride">See live pricing<span')
rep('the code of ethics, signs and symbols that rail-riding hobos used.</p>',
    'the code of ethics, signs and symbols that rail-riding hobos used.</p><p class="amx-trip__fare"><b>$7 to $10</b> projected price at regular fares. Select the button below to see live pricing.</p>')
rep('data-amx-book="hobo">Book Hobo Camp<span', 'data-amx-book="hobo">See live pricing<span')
rep('An evening ride for grown-ups at $50 a person or $95 for two. On the Saturdays with a wine train, the family rides that afternoon stop at 2 pm.</p>',
    'An evening ride for grown-ups. On the Saturdays with a wine train, the family rides that afternoon stop at 2 pm.</p><p class="amx-trip__fare"><b>$50</b> projected price a person, or $95 for two, ages 21 and up. Select the button below to see live pricing.</p>')
rep('<a class="amx-btn" href="https://fareharbor.com/embeds/book/zwsr/items/451275/', '<a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/zwsr/items/451275/')
rep('data-amx-book="wine">Wine Tasting<span', 'data-amx-book="wine">See live pricing<span')
rep('check the event page for what the current year includes. Regular fares apply.</p>',
    'check the event page for what the current year includes.</p><p class="amx-trip__fare"><b>$7 to $10</b> projected price at regular fares. Select the button below to see live pricing.</p>')
rep('data-amx-book="pumpkin">Book the Pumpkin Train<span', 'data-amx-book="pumpkin">See live pricing<span')
rep('</div></div></li></ol><div class="amx-depots">', '</div></div></li></ol>' + DISC + '<div class="amx-depots">')
rep('Zanesville and Western fares as posted December 8, 2026</caption>', 'Zanesville and Western fares as posted December 9, 2026</caption>')
rep('seating and fares from zwsr.org, read December 8, 2026.', 'seating and fares from zwsr.org, read December 9, 2026.')

# 5. FAQ ----------------------------------------------------------------------------------------------------------
faq(1, 'December 5 and 6 have passed; on December 8 every remaining departure still showed seats on FareHarbor.',
    'December 5 and 6 have passed; on December 9 every remaining departure still showed seats on FareHarbor.')
rep('December 5 and 6 have passed; on December 8 every remaining departure still showed seats on FareHarbor.',
    'December 5 and 6 have passed; on December 9 every remaining departure still showed seats on FareHarbor.')   # FAQPage text
faq(1, f'See our <a href="{SANTA}">Mt. Perry Santa Train guide</a>.', f'See our <a href="{SANTA}">Santa Train in Mt. Perry guide</a>.')
faq(2, 'the discount is given at check-in when you bring the donation.</p>', 'the discount is given at check-in when you bring the donation. The <a href="#fares">fare table</a> has every rider.</p>')
faq(3, 'It is a 40-minute ride on a train decorated inside and out.', f'The <a href="{SANTA}">Santa Train</a> is a 40-minute ride on a train decorated inside and out.')
faq(6, 'plus a few November dates and the December Santa Train weekends.', f'plus a few November dates and the December <a href="{SANTA}">Santa Train</a> weekends.')
faq(7, 'You can buy online or when you arrive.</p>', 'You can buy online or when you arrive; the Santa Train prices are in the <a href="#fares">fare table</a>.</p>')
faq(10, 'The branch the train runs on, part of the old Zanesville &amp; Western Railway,', 'The branch the train runs on, part of the old Zanesville &amp; Western Railway, a coal road formed in 1902,')

# 6. Sources ------------------------------------------------------------------------------------------------------
rep('<li><a href="https://archive.org/details/pastpresentofcit00suto" target="_blank" rel="noopener">Past and Present of the City of Zanesville and Muskingum County, Ohio (1905)<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    '<li><a href="https://archive.org/details/pastpresentofcit00suto" target="_blank" rel="noopener">Past and Present of the City of Zanesville and Muskingum County, Ohio (1905)<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    f'<li><a href="{ICC}" target="_blank" rel="noopener">Interstate Commerce Commission, Valuation Reports, vol. 28: The Zanesville and Western Railway<span class="rtt-sr"> (opens in a new tab)</span></a></li>')
rep('Dates, fares and policies come from the railroad&rsquo;s own website and FareHarbor calendar, read December 8, 2026.',
    'Dates, fares and policies come from the railroad&rsquo;s own website and FareHarbor calendar, read December 9, 2026. The Zanesville &amp; Western&rsquo;s corporate history comes from the Interstate Commerce Commission&rsquo;s valuation report.')

# 7. Publish date, breadcrumb contrast, 24px alert buttons --------------------------------------------------------------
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
