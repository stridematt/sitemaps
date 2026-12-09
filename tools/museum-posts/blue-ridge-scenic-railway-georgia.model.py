# Blue Ridge Scenic Railway guide to the Colebrookdale standard (Dec 9 2026). Every edit is a find and replace on the
# stored post body (blue-ridge-scenic-railway-georgia.prev.html) that must match exactly as many times as given.
# Run: python3 tools/museum-posts/blue-ridge-scenic-railway-georgia.model.py [publish moment]   (writes the .html beside it)
#
# Research, December 9 2026: FareHarbor company brscenic, every item's calendar for December 2026 to December 2027.
# Holiday Express: Closed Coach (668055) had seats on 7 departures (Dec 12 10 am, Dec 19 2 and 4 pm, Dec 21 10 am,
# Dec 22 noon, Dec 23 noon and 2 pm); the board's Dec 13 10 am Closed chip is gone; Open Air (668058) matched the board
# (20 departures, Dec 13 and 19 to 24); every private caboose (776540) departure sold out. 2-hour train Dec 10, 11, 14,
# 17, 18 at 3 pm (open air also Dec 29); 4-hour train only Jan 2 to 4, 2027 so far; Holiday Pavilion, Firecracker and
# Trick or Treat items have no dates. Booking pages read for fares: Holiday Express Closed (Dec 21) and Open Air
# (Dec 20), $56.99 and $46.99 in both; 2-hour closed ($46.99, $43.99, $36.99); 4-hour closed ($60.99, $55.99, $46.99).
# brscenic.com banner: while McCaysville and Copperhill recover from flooding, only 2-hour trips and the Holiday Express
# run through the end of 2026. History: brscenic.com/about and the New Georgia Encyclopedia, "Fannin County". Two
# notes carried over from an earlier page (Blue Ridge as a mineral-water health resort; the Southern Living fall color
# ranking, with a 70,000 visitor count) are on neither the railway's pages nor the encyclopedia, so they are cut.
import hashlib, json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
slug = 'blue-ridge-scenic-railway-georgia'
src = open(os.path.join(here, slug + '.prev.html')).read()
s = src
PUB = sys.argv[1] if len(sys.argv) > 1 else '2026-12-09T01:56:00-08:00'   # publish moment, Pacific (step 10)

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

HX = '/christmas-train-rides/georgia/holiday-express-blue-ridge'
HXA = f'<a href="{HX}">Holiday Express</a>'
DISC = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'

# 1. Header line, lede, glance panel ------------------------------------------------------------------------------
rep('Blue Ridge, Georgia &middot; Updated December 8, 2026 &middot;', 'Blue Ridge, Georgia &middot; Updated December 9, 2026 &middot;')
rep('and on December 8, 2026 open seats remained on most remaining days, mostly in the open air coaches.</p>',
    'and on December 9, 2026 open seats remained on most remaining days, mostly in the open air coaches.</p>')
rep('seniors, military, first responders and teachers get lower fares. As listed on FareHarbor December 8, 2026.</dd>',
    'seniors, military, first responders and teachers get lower fares. As listed on FareHarbor December 9, 2026.</dd>')
rep('<p class="rtt-mp-checked">Fares, schedules and policies as the railway posts them, checked December 8, 2026.',
    '<p class="rtt-mp-checked">Fares, schedules and policies as the railway posts them, checked December 9, 2026.')

# 2. Christmas section: the seat board as of today, and each car type as a card with a projected price ---------------
i = s.index('data-amx-book="closed-13-10"'); a = s.rindex('<a class="amx-chip"', 0, i); b = s.index('</a>', i) + 4
assert s.count('data-amx-book="closed-13-10"') == 1
s = s[:a] + '<s class="brs-gone">Closed</s>' + s[b:]
rep('Departures and seat status from the railway&rsquo;s FareHarbor calendars, checked December 8, 2026.',
    'Departures and seat status from the railway&rsquo;s FareHarbor calendars, checked December 9, 2026.')

rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>1</b><span>hour, no layover</span></div><div class="amx-trip__b"><h3>Holiday Express, closed coach</h3><p class="amx-trip__k">$56.99 ages 13 and up, $46.99 ages 2 to 12, under 2 free on a lap</p>',
    '<li class="amx-trip amx-trip--xmas" id="ride-holiday-express-closed"><div class="amx-trip__n"><b>12</b><span>Dec</span></div><div class="amx-trip__b"><h3>Holiday Express, closed coach</h3><p class="amx-trip__k">December 12, 19 and 21 to 23, 2026; seven departures with seats</p>')
rep('This car type sold out first; on December 8 it had seats only on eight departures.</p>',
    'This car type sold out first. On December 9 it had seats on seven departures: December 12 at 10 am, December 19 at 2 and 4 pm, December 21 at 10 am, December 22 at noon and December 23 at noon and 2 pm.</p>'
    '<p class="amx-trip__fare"><b>$46.99 to $56.99</b> projected price: $56.99 ages 13 and up, $46.99 ages 2 to 12, under 2 free on a lap. Select the button below to see live pricing.</p>')
rep('data-amx-book="closed-cal">Closed coach calendar<span', 'data-amx-book="closed-cal">See live pricing<span')
rep(f'<a class="amx-btn" href="{HX}">Our Holiday Express ride guide</a>', f'<a class="amx-link" href="{HX}">Holiday Express in Blue Ridge: our full guide</a>')

rep('<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>20</b><span>departures open</span></div><div class="amx-trip__b"><h3>Holiday Express, open air coach</h3><p class="amx-trip__k">Same fares; bench seats facing out toward the windows</p>',
    '<li class="amx-trip amx-trip--xmas" id="ride-holiday-express-open"><div class="amx-trip__n"><b>13</b><span>Dec</span></div><div class="amx-trip__b"><h3>Holiday Express, open air coach</h3><p class="amx-trip__k">December 13 and 19 to 24, 2026; 20 departures with seats</p>')
rep('Most of the seats still for sale on December 8 were in these cars.</p>',
    'Bench seats face out toward the windows. Most of the seats still for sale on December 9 were in these cars, on every remaining day but December 12.</p>'
    '<p class="amx-trip__fare"><b>$46.99 to $56.99</b> projected price, the same fares as the closed coach. Select the button below to see live pricing.</p>')
rep('data-amx-book="open-cal">Open air calendar<span', 'data-amx-book="open-cal">See live pricing<span')

rep('<p class="amx-trip__k">$500 for a group of up to 10; sold out for 2026</p>', '<p class="amx-trip__k">Up to 10 riders; sold out for 2026</p>')
rep('Every caboose departure through December 24 showed sold out on December 8. It is worth asking the ticket office about cancellations, and worth booking early next fall.</p>',
    'Every caboose departure through December 24 showed sold out on December 9. It is worth asking the ticket office about cancellations, and worth booking early next fall.</p>'
    '<p class="amx-trip__fare"><b>$500</b> projected price for the whole caboose, up to 10 riders. Select the button below to check for returned seats.</p>')
rep('data-amx-book="caboose-cal">Check for cancellations<span', 'data-amx-book="caboose-cal">Check for returned seats<span')
rep('<button type="button" class="amx-btn" data-amx-alert="holiday-2027">Alert me for 2027</button></div></div></li>\n</ol>',
    '<button type="button" class="amx-btn" data-amx-alert="holiday-2027">Alert me for 2027</button></div></div></li>\n</ol>\n' + DISC)
rep('fares from the FareHarbor booking pages, read December 8, 2026. The Worker block above',
    'fares from the FareHarbor booking pages, read December 9, 2026. The Worker block above')

# 3. History: what the railroad did to the town (the hook's facts), and cut the two notes no source supports ---------
rep(' Blue Ridge itself became a health resort, and visitors rode in by train for its mineral waters.</p>',
    '</p>\n<p>The town itself is the railroad&rsquo;s doing. The Marietta and North Georgia reached Fannin County in the summer of 1886, and Blue Ridge was incorporated on October 24, 1887, at the end of its track. The county seat was still at Morganton, and judges and lawyers found it hard to get from the train station in Blue Ridge to the courthouse there, so a referendum proposed moving it. Two thirds of the voters agreed, the legislature approved the move on December 13, 1895, and Blue Ridge has been the county seat ever since.</p>')
rep('Southern Living has named it one of the top five attractions for fall color, and the train is the reason many families find McCaysville and Copperhill at all: the railway&rsquo;s own count is over 70,000 visitors a year brought to Blue Ridge and its two sister towns.</p>',
    'The train still runs its original 26-mile round trip beside the Toccoa River to the sister towns of McCaysville, Georgia and Copperhill, Tennessee.</p>')

# 4. The other trips: projected price, See live pricing on each trip's own item ------------------------------------
rep('and on December 8 FareHarbor showed weekday 2-hour trains in mid December and 4-hour trains on January 2, 3 and 4. Both cover the same 26 miles; the difference is what happens at the far end.</p>',
    'and on December 9 FareHarbor showed weekday 2-hour trains in mid December and 4-hour trains on January 2, 3 and 4. Both cover the same 26 miles; the difference is what happens at the far end. While McCaysville and Copperhill recover from recent flooding, the railway says it runs only 2-hour trips and the Holiday Express through the end of 2026, and the rail bikes keep their schedule.</p>')
rep('The railway runs it only on select dates.</p>', 'The railway runs it only on select dates.</p><p class="amx-trip__fare"><b>$36.99 to $46.99</b> projected price in the closed coach, by rider. Select the button below to see live pricing.</p>')
rep('data-amx-book="two">Book the 2-hour ride<span', 'data-amx-book="two">See live pricing<span')
rep('Closed coach is $60.99 for adults, $55.99 for seniors and the discounted groups, $46.99 for ages 2 to 12.</p>',
    'Closed coach is $60.99 for adults, $55.99 for seniors and the discounted groups, $46.99 for ages 2 to 12.</p><p class="amx-trip__fare"><b>$46.99 to $60.99</b> projected price in the closed coach, by rider; Premier Class, ages 18 and up, $114.99. Select the button below to see live pricing.</p>')
rep('data-amx-book="four">Book a January trip<span', 'data-amx-book="four">See live pricing<span')
rep('Check in at the red caboose on the depot deck.</p><div class="amx-trip__act"><a class="amx-btn" href=',
    'Check in at the red caboose on the depot deck.</p><p class="amx-trip__fare"><b>$59.99 to $66.99</b> projected price per rider. Select the button below to see live pricing.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href=')
rep('data-amx-book="bike">Book rail bikes<span', 'data-amx-book="bike">See live pricing<span')
rep('<a class="amx-btn" href="https://brscenic.com/locomotive-cab-rides/" target="_blank" rel="noopener">Cab ride details<span class="rtt-sr"> (opens in a new tab)</span></a></div></div></li></ol>',
    '<a class="amx-btn" href="https://brscenic.com/locomotive-cab-rides/" target="_blank" rel="noopener">Cab ride details<span class="rtt-sr"> (opens in a new tab)</span></a></div></div></li></ol>' + DISC)

# 5. Fare table: the FAQ price answer links here ---------------------------------------------------------------------
rep('<h3 class="amx-h3">What the 2026 seats cost</h3>', '<h3 class="amx-h3" id="fares">What the 2026 seats cost</h3>')
rep('fares by train and rider, as listed on FareHarbor December 8, 2026</caption>', 'fares by train and rider, as listed on FareHarbor December 9, 2026</caption>')
rep('Fares as FareHarbor listed them on December 8, 2026, for the dates shown above;', 'Fares as FareHarbor listed them on December 9, 2026, for the dates shown above;')
rep('the 2027 calendar had not been posted on December 8, 2026 beyond a few January dates.', 'the 2027 calendar had not been posted on December 9, 2026 beyond a few January dates.')

# 6. FAQ ----------------------------------------------------------------------------------------------------------------
faq(1, 'Yes. The Holiday Express runs', f'Yes. The {HXA} runs')
faq(1, 'On December 8, open seats remained', 'On December 9, open seats remained')
faq(1, f'<a href="{HX}">Our Holiday Express guide</a> has more.', f'Our <a href="{HX}">Holiday Express in Blue Ridge guide</a> has more.')
faq(2, 'On December 8, 2026 FareHarbor listed the Holiday Express at', f'On December 9, 2026 FareHarbor listed the {HXA} at')
faq(2, 'Prices vary by season and car.</p>', 'Prices vary by season and car; every fare is in the <a href="#fares">fare table</a>.</p>')
faq(4, 'In December 2026 the Holiday Express runs', f'In December 2026 the {HXA} runs')
faq(5, 'The Holiday Express is a separate one-hour ride.', f'The {HXA} is a separate one-hour ride.')
faq(9, 'The Holiday Express private caboose costs', f'The {HXA} private caboose costs')
faq(9, 'showed sold out on December 8, so call', 'showed sold out on December 9, so call')
faq(14, 'is its own Holiday Express,', f'is its own {HXA},')
faq(16, ' Southern Living named the railway one of the top five attractions for fall color.</p>', '</p>')
# the FAQPage and trip structured data carry the same facts as text
rep('On December 8, open seats remained on December 12, 13', 'On December 9, open seats remained on December 12, 13')
rep('"text": "On December 8, 2026 FareHarbor listed the Holiday Express at', '"text": "On December 9, 2026 FareHarbor listed the Holiday Express at')
rep('showed sold out on December 8, so call', 'showed sold out on December 9, so call')
rep(' Southern Living named the railway one of the top five attractions for fall color."', '"')
rep('Sold out for 2026 as of December 8.', 'Sold out for 2026 as of December 9.')

# 7. Sources --------------------------------------------------------------------------------------------------------
rep('<li><a href="https://brscenic.com/about/" target="_blank" rel="noopener">Blue Ridge Scenic Railway: About and history<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
    '<li><a href="https://brscenic.com/about/" target="_blank" rel="noopener">Blue Ridge Scenic Railway: About and history<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://www.georgiaencyclopedia.org/articles/counties-cities-neighborhoods/fannin-county/" target="_blank" rel="noopener">&ldquo;Fannin County,&rdquo; New Georgia Encyclopedia<span class="rtt-sr"> (opens in a new tab)</span></a></li>')
rep('read December 8, 2026. History is from the railway&rsquo;s About page; the mineral springs and Southern Living notes carry over from our earlier page.',
    'read December 9, 2026. History is from the railway&rsquo;s About page and the New Georgia Encyclopedia&rsquo;s Fannin County article.')

# 8. Publish date, breadcrumb contrast --------------------------------------------------------------------------------
rep('"datePublished": "2026-10-19", "dateModified": "2026-12-08", "lastReviewed": "2026-12-08"',
    f'"datePublished": "{PUB}", "dateModified": "{PUB}", "lastReviewed": "2026-12-09"')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"', f'"datePublished": "{PUB}", "dateModified": "{PUB}"')
rep('<nav class="rtt-mp-crumb"', '<style>.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}.rtt-post.rtt-post.amx-page button.amx-link{min-height:24px}</style><nav class="rtt-mp-crumb"')

# contrast: the seat board's struck car types were #8a7f78 on white, 3.9 to 1 (axe, Dec 9); mute ink
rep('.rtt-post.rtt-post.amx-page .brs-gone{color:#8a7f78;', '.rtt-post.rtt-post.amx-page .brs-gone{color:#5f554f;')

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
