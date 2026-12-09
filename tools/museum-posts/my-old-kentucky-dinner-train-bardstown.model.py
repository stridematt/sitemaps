# My Old Kentucky Dinner Train (Bardstown) to the Colebrookdale standard, Dec 9 2026 (museum agent 1).
# Find and replace edits on the stored post body (<slug>.prev.html); every replacement must match exactly once.
# Usage: python3 my-old-kentucky-dinner-train-bardstown.model.py <prev.html> <out.html> <publish ISO time, Pacific> (published with 2026-12-08T23:59:00-08:00)
import sys, hashlib
src = open(sys.argv[1]).read(); s = src
PUB = sys.argv[3]  # e.g. 2026-12-09T00:30:00-08:00
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:120]); s = s.replace(a, b)

FH = 'https://fareharbor.com/embeds/book/kydinnertrain/items/{}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
A = ' target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
def live(pk, key, label='See live pricing'):
    return f'<a class="amx-btn amx-btn--go" href="{FH.format(pk)}"{A} data-amx-book="{key}">{label}{NT}</a>'
NOTE = '<p class="amx-note">Dates checked December 9, 2026. The buttons open the railroad&rsquo;s FareHarbor booking page in a new tab, and Rally may earn a commission at no cost to you.</p>'
NPE = '/christmas-train-rides/kentucky/north-pole-express-bardstown'

# 1. Christmas: one card per train by date (the Santa Streamliner on Dec 10 has seats; the North Pole Express is sold
#    out, so its card keeps the projected price, checks for returned seats and offers the 2027 alert, playbook 9b)
i = s.find('<ol class="amx-list" role="list">\n<li class="amx-trip amx-trip--xmas">'); j = s.find('</ol>', i) + 5
assert i > 0 and s.count('<li class="amx-trip amx-trip--xmas">') == 2
ol = f'''<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas" id="ride-santa-streamliner"><div class="amx-trip__n"><b>10</b><span>Dec</span></div><div class="amx-trip__b"><h3>Santa Streamliner</h3><p class="amx-trip__k">6 to 7 pm on Thursday, Dec 10, Thursday, Dec 17 and Tuesday, Dec 22, 2026; the train stays parked at the depot</p><p>The newer, simpler option, and the one still selling. Nothing rolls: guests take a seat in a vintage dining car at the Bardstown depot, children find a coloring book at their place, and the crew serves the chef&rsquo;s hot chocolate with a jumbo chocolate chip cookie while Santa and the Conductor visit each table to talk, sing carols and read a story. Santa greets everyone in the depot before and after, and kids leave with an activity bag, a souvenir cup and his sleigh bell. A good fit for toddlers, or for anyone who wants Santa without a two-hour meal.</p><p class="amx-times">All three evenings had seats on FareHarbor on December 9. Pick an evening to book it directly:</p><div class="amx-trip__act amx-chips"><a class="amx-chip" href="https://fareharbor.com/embeds/book/kydinnertrain/items/721306/availability/2066745439/book/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no"{A} data-amx-book="santa-streamliner">Thu, Dec 10, 6 pm{NT}</a><a class="amx-chip" href="https://fareharbor.com/embeds/book/kydinnertrain/items/721306/availability/2066755817/book/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no"{A} data-amx-book="santa-streamliner">Thu, Dec 17, 6 pm{NT}</a><a class="amx-chip" href="https://fareharbor.com/embeds/book/kydinnertrain/items/721306/availability/2066756075/book/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no"{A} data-amx-book="santa-streamliner">Tue, Dec 22, 6 pm{NT}</a></div><p class="amx-trip__fare"><b>$39 to $49</b> projected price (adults $49, children $39, a private table for two $99 a person). Select the button below to see live pricing.</p><div class="amx-trip__act">{live(721306, "santa-streamliner")}<a class="amx-link" href="https://www.kydinnertrain.com/santa-streamliner/" target="_blank" rel="noopener">Railroad&rsquo;s Santa Streamliner page{NT}</a></div></div></li>
<li class="amx-trip amx-trip--xmas" id="ride-north-pole-express"><div class="amx-trip__n"><b>13</b><span>Dec</span></div><div class="amx-trip__b"><h3>North Pole Express</h3><p class="amx-trip__k">1 hour 45 minutes, a 3-course meal, all ages; remaining 2026 dates Dec 13 (11 am, 4 pm), Dec 19 (11 am), Dec 20 (11 am, 4 pm) and Dec 23 (11 am, 4 pm), every one full</p><p>Families visit Santa in the decorated depot first, with a 12-foot tree, a scavenger hunt and room for matching pajamas. On board, each table gets a three-course meal (the 2026 menu lists a Cozy Christmas pot roast and a &ldquo;Merry Me&rdquo; chicken for grown-ups, pot roast or chicken tenders for kids), while Santa works his way down the cars to chat, sing carols and pose for pictures. Homemade hot chocolate and a giant chocolate chip cookie close the ride, and back in the depot Santa hands out a bell from his sleigh. Kids&rsquo; tickets add an activity bag, a souvenir ticket, the railroad&rsquo;s own coloring book and crayons at the place setting, and a souvenir cocoa cup. When we checked on December 9, 2026, every remaining departure showed full in FareHarbor with a waitlist open. The railroad refunds up to 14 days out, so seats do come back.</p><p class="amx-trip__fare"><b>$69 to $89</b> projected price (adults $89, children 5 to 12 $69, a private table for two $158 a person; under 2 free on a lap). Every 2026 seat is taken, so select the button below to check for returned seats.</p><div class="amx-trip__act">{live(351825, "north-pole-express", "Check for returned seats")}<button type="button" class="amx-btn" data-amx-alert="north-pole-2027">Alert me for 2027</button><a class="amx-link" href="{NPE}">North Pole Express in Bardstown: our full guide</a></div></div></li>
</ol>'''
s = s[:i] + ol + s[j:]
rep('<p class="amx-note">Dates, seat status and Santa Streamliner prices from the railroad&rsquo;s FareHarbor calendar and booking page; North Pole Express prices, what is included and the 2026 menu from kydinnertrain.com; all read December 8, 2026. Our older guide gave the North Pole Express as $89 from; that is the adult fare, and children 5 to 12 pay $69.</p></section>',
    NOTE + '</section>')
rep('The December 11, 12, 18 and 19 trains showed full or phone-only on December 8.',
    'The December 11, 12, 18 and 19 trains showed full or phone-only on December 9.')

# 2. Story: the town that voted down the main line, and the dry-stone depot (Kentucky Heritage Council, State Rail
#    Plan, Bullitt County History Museum)
rep('data-teaser="R. J. Corman bought this branch from CSX in 1987 to keep freight moving, then tried something new: it set tables."',
    'data-teaser="Bardstown voted down the L&amp;N main line, then built its own branch and a depot of dry-laid stone that still stands."')
rep('<p>The track under the dinner train is older than the idea of a dinner train by more than a century. The branch was built for the Bardstown &amp; Louisville Railroad, whose Bardstown depot dates to 1860, and it later became part of the Louisville &amp; Nashville&rsquo;s network. Passenger trains on the branch eventually stopped, and by the 1980s the line into Nelson County belonged to CSX.</p>',
    '''<p>The track under the dinner train is older than the idea of a dinner train by more than a century. The branch was built for the Bardstown &amp; Louisville Railroad, whose Bardstown depot dates to 1860, and it later became part of the Louisville &amp; Nashville&rsquo;s network. Passenger trains on the branch eventually stopped, and by the 1980s the line into Nelson County belonged to CSX.</p>
<h3>The town that said no to the main line</h3>
<p>Bardstown could have been on the main line. The Louisville &amp; Nashville was chartered in March 1850 and weighed two routes over Muldraugh&rsquo;s Hill: one through Elizabethtown and Bowling Green, the other through Bardstown and Glasgow. The railroad would take the route whose towns raised the most money for its stock. In Bardstown two leading citizens, the farmer Isaac Stone and the lawyer and former Kentucky secretary of state Ben Hardin, fought the bond issue, and it narrowly lost. Elizabethtown, promoted by Governor John L. Helm, got the line; Helm, Hardin&rsquo;s son-in-law, became the L&amp;N&rsquo;s president in 1854.</p>
<p>Bardstown changed its mind and voted bonds for a line of its own, about 20 miles to the L&amp;N at a place that became Bardstown Junction, near Shepherdsville. It was finished in March 1860, and the Louisville &amp; Nashville bought it in 1864. The depot it built is the one you board at today, and it is unusual: the Kentucky Heritage Council&rsquo;s survey of the building calls it the only known dry-stone railroad station in Kentucky. The stones are laid in even courses with tooled edges and solid stone lintels, and the freight room sits three feet above the ground so wagons could load straight off the floor, where the railroad&rsquo;s original scales still stood when the survey was made in 1983.</p>''')
rep('<li><b>1860</b><span>The Bardstown &amp; Louisville Railroad&rsquo;s depot goes up in Bardstown.</span></li>',
    '<li><b>1850s</b><span>Bardstown narrowly votes down the bonds for the L&amp;N main line, which goes through Elizabethtown.</span></li>\n<li><b>1860</b><span>March: the Bardstown &amp; Louisville Railroad reaches the L&amp;N at Bardstown Junction; its stone depot goes up in Bardstown.</span></li>\n<li><b>1864</b><span>The Louisville &amp; Nashville buys the line.</span></li>')
rep('History from R. J. Corman&rsquo;s page on the dinner train, a 1988 to 1989 photo history posted to TrainOrders.com, American-Rails.com and the railroad&rsquo;s FAQ and ride pages, read December 8, 2026.',
    'History from the Kentucky Heritage Council&rsquo;s inventory form for the depot (in its National Register file), the Kentucky State Rail Plan, the Bullitt County History Museum&rsquo;s history of the L&amp;N, R. J. Corman&rsquo;s page on the dinner train, a 1988 to 1989 photo history posted to TrainOrders.com, American-Rails.com and the railroad&rsquo;s FAQ and ride pages, read December 9, 2026.')

# 3. Trips: projected price lines, See live pricing to each item, the short disclosure
rep('Dates below are what FareHarbor listed for early 2027 on December 8, 2026; December is essentially full.',
    'Dates below are what FareHarbor listed for early 2027 on December 9, 2026; December is essentially full.')
def trip(old_desc, new_desc, fare, pk, key, old_label, month):
    rep(old_desc, new_desc)
    rep(f'<div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://fareharbor.com/embeds/book/kydinnertrain/items/{pk}/calendar/{month}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{old_label}<span class="rtt-sr"> (opens in a new tab)</span></a></div>',
        f'<p class="amx-trip__fare">{fare}</p><div class="amx-trip__act">{live(pk, key)}</div>')
SEL = ' Select the button below to see live pricing.'
trip('Adults $96, children 5 to 12 $63.50; January 2027 dates included the 16th, 23rd, 27th and 30th.</p>',
     'The first 2027 dates are January 16, 23, 27 and 30.</p>',
     '<b>$63.50 to $96</b> projected price, from a child 5 to 12 to an adult; a private table for two costs more.' + SEL,
     351539, 'lunch', 'Lunch dates', '2027/01')
trip('with kids&rsquo; plates for 5 to 12. Adults $116, children $76.50. Flowers',
     'with kids&rsquo; plates for 5 to 12. Flowers',
     '<b>$76.50 to $116</b> projected price, from a child 5 to 12 to an adult; a private table for two costs more. The January 16 dinner is full; the next is Friday, January 22.' + SEL,
     350343, 'dinner', 'Dinner dates', '2027/01')
trip('ask the tables to solve it. Adults $149.50, children $96. Early 2027 shows:',
     'ask the tables to solve it. Early 2027 shows:',
     '<b>$96 to $149.50</b> projected price, from a child 5 to 12 to an adult; a private table for two costs more.' + SEL,
     351812, 'murder-mystery', 'Mystery dates', '2027/01')
trip('plus souvenirs. $149.50 a person. A Wine Excursion',
     'plus souvenirs. A Wine Excursion',
     '<b>$149.50</b> projected price a person, ages 21 and up; a private table for two costs more.' + SEL,
     351814, 'bourbon', 'Bourbon dates', '2027/01')
trip('Each child&rsquo;s ticket includes a princess wand. Adults $116, children $76.50.</p>',
     'Each child&rsquo;s ticket includes a princess wand.</p>',
     '<b>$76.50 to $116</b> projected price, from a child 5 to 12 to an adult; a private table for two costs more.' + SEL,
     411511, 'princess', 'Tea Party dates', '2027/03')
rep('<a class="amx-btn" href="https://www.kydinnertrain.com/groups/" target="_blank" rel="noopener">Group events<span class="rtt-sr"> (opens in a new tab)</span></a></div></section>',
    '<a class="amx-btn" href="https://www.kydinnertrain.com/groups/" target="_blank" rel="noopener">Group events<span class="rtt-sr"> (opens in a new tab)</span></a></div>' + NOTE + '</section>')

# 4. Fares: the table the FAQ links to
rep('<div class="amx-tbl"><table><caption class="rtt-sr">My Old Kentucky Dinner Train fares per person, as posted December 8, 2026</caption>',
    '<div class="amx-tbl"><table><caption class="rtt-sr">My Old Kentucky Dinner Train fares per person, as posted December 9, 2026</caption>')
# the anchor sits on the paragraph above: the Worker stacks the table into cards on phones only when its wrapper is
# exactly <div class="amx-tbl"> (lead, Dec 9)
rep('<p>The price on the ticket covers the ride', '<p id="fares">The price on the ticket covers the ride')
# breadcrumb contrast (axe, 3.9 to 1), scoped as the lead asked on the board
rep('.rtt-post.rtt-post.amx-page .amx-chips{margin-top:10px}\n</style>',
    '.rtt-post.rtt-post.amx-page .amx-chips{margin-top:10px}\n.rtt-post.rtt-post .rtt-mp-crumb li[aria-current="page"]{color:#5f554f!important}\n</style>')
rep('<p class="amx-note">Fares from each ride page on kydinnertrain.com and, for the Santa Streamliner, its FareHarbor booking page; policies from the railroad&rsquo;s FAQ; all read December 8, 2026. Our older guide quoted &ldquo;from&rdquo; prices that were really the children&rsquo;s fares for lunch, dinner and the mystery train.</p>',
    '<p class="amx-note">Fares from each ride page on kydinnertrain.com and, for the Santa Streamliner, its FareHarbor booking page; policies from the railroad&rsquo;s FAQ; all read December 9, 2026. They are projected prices: the booking page has the live ones.</p>')
rep('tip and bar extra (posted December 8, 2026)', 'tip and bar extra (posted December 9, 2026)')
rep('Times, prices and policies as the railroad posts them, checked December 8, 2026.', 'Times, prices and policies as the railroad posts them, checked December 9, 2026.')

# 5. FAQ: the Christmas answer names the train in its link; the price answer links to the fare table
rep('and still had seats. See our <a href="/christmas-train-rides/kentucky/north-pole-express-bardstown">North Pole Express guide</a>.</p>',
    'and still had seats. Our guide to the <a href="/christmas-train-rides/kentucky/north-pole-express-bardstown">North Pole Express in Bardstown</a> has its dates and the waitlist.</p>')
rep('its remaining 2026 dates (December 13, 19, 20 and 23) were full with a waitlist on December 8. The Santa',
    'its remaining 2026 dates (December 13, 19, 20 and 23) were full with a waitlist on December 9. The Santa', 2)
rep('Santa Streamliner $49 and $39. Meal, soft drinks and tax are included; tips and bar drinks are not.</p></details>',
    'Santa Streamliner $49 and $39. Meal, soft drinks and tax are included; tips and bar drinks are not. Every train is in the <a href="#fares">fare table</a>, with private tables.</p></details>')
rep('In 2026 it ran December 10, 17 and 22; adults $49, children $39.</p></details>',
    'In 2026 it runs December 10, 17 and 22; adults $49, children $39. The <a href="#fares">fare table</a> has the private table price.</p></details>')

# 6. Sources
rep('American-Rails.com: Kentucky dinner train rides from Bardstown<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul>',
    'American-Rails.com: Kentucky dinner train rides from Bardstown<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://npgallery.nps.gov/AssetDetail/NRIS/87002613" target="_blank" rel="noopener">National Register of Historic Places: Old L &amp; N Station, Bardstown (Kentucky Heritage Council inventory form NE-B-126)<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://transportation.ky.gov/MultimodalFreight/STAQS%202019%20Images/Chapter%202.pdf" target="_blank" rel="noopener">Kentucky Transportation Cabinet: State Rail Plan, Kentucky&rsquo;s existing rail system<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
    '<li><a href="https://bullittcountyhistory.org/memories/rrstory.html" target="_blank" rel="noopener">Bullitt County History Museum: Louisville &amp; Nashville Railroad<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul>')
rep('read December 8, 2026; history from R. J. Corman, rail history sites and, first, Wikipedia.',
    'read December 9, 2026; history from the Kentucky Heritage Council&rsquo;s survey of the depot, the Kentucky State Rail Plan, the Bullitt County History Museum, R. J. Corman and two rail history sites.')

# 7. Dates: header and the article's structured data (playbook step 10)
rep('Updated December 8, 2026 &middot;', 'Updated December 9, 2026 &middot;')
rep('"datePublished": "2026-10-19T08:00:00-07:00", "dateModified": "2026-12-08"', f'"datePublished": "{PUB}", "dateModified": "{PUB}"')
rep('"dateModified": "2026-12-08", "lastReviewed": "2026-12-08"', f'"dateModified": "{PUB}", "lastReviewed": "2026-12-09"')

open(sys.argv[2], 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest()[:12], len(src), 'new', len(s))
