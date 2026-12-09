#!/usr/bin/env python3
"""Stourbridge Line museum page: A&M (amx) design, Christmas first, no Rally book ads (RULE ZERO)."""
import re, json, html as H
SLUG = 'stourbridge-line-honesdale-pennsylvania'
W = '/home/claude/museum-work/' + SLUG + '/'
P = 'https://www.rallytakesthetrain.com/museums/' + SLUG
o = open(W + 'orig.html').read()
am = open(W + 'am.html').read()
def cut(a, b, start=0):
    i = o.index(a, start); j = o.index(b, i) + len(b); return o[i:j]

# ---- top panel, kept, dated facts refreshed ----
top = o[:o.index('<!-- /rtt-post: flip book sits outside the article styles -->')]
R = [('Updated October 19, 2026 &middot; 10 min read', 'Updated December 8, 2026 &middot; 13 min read'),
 ('<span class="rtt-mu-tag rtt-mp-status">Excursions run on scheduled dates from Honesdale or Hawley; check the calendar</span>',
  '<span class="rtt-mu-tag rtt-mp-status">Santa Christmas Tree Express from Honesdale and Hawley through December 24; winter river trains December 26 to January 2</span>'),
 ('<li>Fall foliage and dinner trains</li>', '<li>Santa trains with a tree lot stop</li>'),
 ('<dd>Ticket prices vary by excursion; book online</dd>', '<dd>Varies by excursion; Santa trains $40 adults and $35 children 3 to 12, infants free on a lap (December 2026)</dd>'),
 ('<dd>Fall foliage trains, Dinner trains, Lunch trains, Beer tasting trains</dd>', '<dd>Santa Christmas Tree Express, Krampusnacht, Pocono Winter Wonderland Express, fall foliage trains, dinner trains, lunch trains, beer and wine tasting trains</dd>'),
 ('Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.', 'Dates and fares from the railroad&rsquo;s booking pages, checked December 8, 2026. Confirm before you go.')]
for a, b in R:
    assert top.count(a) == 1, a; top = top.replace(a, b)
old_lede = re.search(r'<p class="rtt-post__lede">[\s\S]*?</p>', top).group(0)
top = top.replace(old_lede, '<p class="rtt-post__lede">In December the Stourbridge Line runs heated vintage coaches out of Honesdale, the birthplace of America&rsquo;s commercial railroad, and out of Hawley to a trackside Christmas venue where kids meet Santa and families can pick out a real tree that rides home on the train, all along the Lackawaxen River in the northern Poconos.</p>')

nearby = cut('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
more = cut('<div class="rtt-route-more">', '</ul></div>')
claim = cut('<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', '</div>')
xl = o[o.index('<!-- rtt-crosslinks -->'):]
ld_s = o.index('<script type="application/ld+json">'); ld_e = o.index('</script>', ld_s)
graph = json.loads(o[ld_s + 35:ld_e])
crumb = cut('<nav class="rtt-route-crumb"', '</nav>')
for bad in ('amazon.com', 'barnesandnoble', 'coloring'):
    assert bad not in (more + claim + nearby + xl).lower(), bad

amx_fonts = am[am.index('<link rel="preconnect" href="https://fonts.googleapis.com">'):am.index('<style id="amx-css">')]
amx_css = am[am.index('<style id="amx-css">'):am.index('</style>', am.index('<style id="amx-css">')) + 8]

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
EXT = ' target="_blank" rel="noopener"'
def ext(href, text, cls='amx-link'):
    return f'<a class="{cls}" href="{href}"{EXT}>{text}{NT}</a>'
FHQ = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHB = 'https://fareharbor.com/embeds/book/thestourbridgeline/items/'
def fh(path, text, key, cls='amx-link', aria=''):
    a = f' aria-label="{aria}"' if aria else ''
    return f'<a class="{cls}" href="{FHB}{path}{FHQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}"{a}>{text}{NT if cls!="amx-chip" else ""}</a>'
def img(src, alt, w, h, cap):
    return f'<figure class="amx-ph"><img src="{src}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async"><figcaption>{cap} <span>Photo: The Stourbridge Line</span></figcaption></figure>'
FS = 'https://cdn.filestackcontent.com/'
WS = 'https://img1.wsimg.com/isteam/ip/b62fb450-2aba-4138-8b70-48c94085a058/'

HON = [('2026-12-19T10:00', 'Sat Dec 19', '10 am', 1980024441), ('2026-12-19T13:00', 'Sat Dec 19', '1 pm', 1980024446), ('2026-12-19T16:00', 'Sat Dec 19', '4 pm', 1980024459),
       ('2026-12-20T10:00', 'Sun Dec 20', '10 am', 1980024442), ('2026-12-20T13:00', 'Sun Dec 20', '1 pm', 1980024445),
       ('2026-12-24T10:00', 'Thu Dec 24', '10 am', 1980024443), ('2026-12-24T13:00', 'Thu Dec 24', '1 pm', 1980024444)]
HAW = [('2026-12-12T10:00', 'Sat Dec 12', '10 am'), ('2026-12-12T13:00', 'Sat Dec 12', '1 pm'), ('2026-12-12T16:00', 'Sat Dec 12', '4 pm'),
       ('2026-12-13T10:00', 'Sun Dec 13', '10 am'), ('2026-12-13T13:00', 'Sun Dec 13', '1 pm')]
WIN = [('2026-12-26T13:00', 'Sat Dec 26', '1 pm', 1980024475), ('2026-12-27T13:00', 'Sun Dec 27', '1 pm', 1980024477), ('2026-12-28T13:00', 'Mon Dec 28', '1 pm', 1980024478),
       ('2026-12-30T13:00', 'Wed Dec 30', '1 pm', 1980024480), ('2027-01-02T13:00', 'Sat Jan 2', '1 pm', 1980024482)]
def chips(rows, item, key):
    days = {}
    for r in rows: days.setdefault(r[1], []).append(r)
    out = '<div class="sbl-deps">'
    for day, items in days.items():
        out += f'<p class="sbl-day"><b>{day}</b>'
        for r in items:
            path = f'{item}/availability/{r[3]}/book/' if len(r) > 3 else f'{item}/calendar/2026/12/'
            a = fh(path, r[2], key, 'amx-chip', f'{day}, {r[2]} tickets (opens in a new tab)')
            out += a.replace('<a class="amx-chip"', f'<a class="amx-chip" data-sbl-d="{r[0]}"', 1)
        out += '</p>'
    return out + '</div>'
RIDE = '/christmas-train-rides/pennsylvania/santa-christmas-tree-express-honesdale'

toc = '''<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol><li><a href="#christmas">Santa and the tree train</a></li><li><a href="#story">Where railroading began</a></li><li><a href="#coaches">The three coaches</a></li><li><a href="#trips">Winter and spring trips</a></li><li><a href="#year">The calendar and ticket alerts</a></li><li><a href="#kids">Picking a trip by age</a></li><li><a href="#before">Station day checklist</a></li><li><a href="#nearby">Nearby train museums</a></li><li><a href="#faq">Questions riders ask</a></li></ol></nav>'''

xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="sbl-xmas-h"><h2 id="sbl-xmas-h">Ride out to Santa, ride home with a tree</h2>
<p>The Stourbridge Line&rsquo;s Christmas train is really two trains with one destination. Both run about two hours round trip in heated coaches to the railroad&rsquo;s private Christmas venue along the river, where everyone steps off for roughly an hour: Santa and friends, free hot chocolate, holiday activities, a fire, and a lot full of cut Christmas trees. Buy one and the crew bales it, tags it and loads it onto the train while you watch, then unloads it at the station so you can carry it to the car. The only real choice is which station you start from.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas" id="ev-honesdale"><div class="amx-trip__n"><b>7</b><span>trains left</span></div><div class="amx-trip__b"><h3>Santa Christmas Tree Express from Honesdale</h3><p class="amx-trip__k">Saturday, December 19, Sunday, December 20 and Thursday, December 24, 2026. Boards at Honesdale Station, 46 Brown Street.</p><p>The original version, leaving from the old canal basin track in front of the visitor&rsquo;s center. Christmas Eve morning is on the schedule this year, at 10 am and 1 pm. The 4 pm train on December 19 is the late one, so expect dusk at the venue in mid December.</p><p class="amx-trip__fare">$40 adults (13 and up), $35 children 3 to 12, infants 0 to 2 free on a lap. Trees, wreaths and potted trees cost extra.</p>{chips(HON, 208833, 'honesdale')}<div class="amx-trip__act">{fh('208833/', 'Book from Honesdale', 'amx-btn amx-btn--go', '', )}<a class="amx-link" href="{RIDE}">Our Santa Christmas Tree Express guide</a></div></div></li>
<li class="amx-trip amx-trip--xmas" id="ev-hawley"><div class="amx-trip__n"><b>12</b><span>December</span></div><div class="amx-trip__b"><h3>Santa Christmas Tree Express from Hawley</h3><p class="amx-trip__k">Saturday, December 12 and Sunday, December 13, 2026. Boards at Hawley Station, 4 Columbus Avenue, Hawley.</p><p>The same trip run from the other end of the line, a good pick if you are staying near Lake Wallenpaupack. Trees and decor at the venue this year come from Adam&rsquo;s Hardscape of Honesdale, and when you get back the crew lines the trees up by the platform for loading.</p><p class="amx-trip__fare">$40 adults, $35 children 3 to 12, infants free.</p>{chips(HAW, 209087, 'hawley')}<div class="amx-trip__act">{fh('209087/calendar/2026/12/', 'Book from Hawley', 'amx-btn amx-btn--go', 'hawley')}</div></div></li>
<li class="amx-trip" id="ev-krampus"><div class="amx-trip__n"><b>5</b><span>December</span></div><div class="amx-trip__b"><h3>Christmas Tree Express: Krampusnacht</h3><p class="amx-trip__k">Ran once, Saturday, December 5, 2026, at 4 pm from Honesdale. It has already gone.</p><p>The railroad&rsquo;s &ldquo;Merry Creepmas&rdquo; night, when Krampus waits at the North Pole instead of the usual welcome. The railroad itself warns it may not suit small children. If it comes back next year we can email you.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="holiday-2027">Email me about 2027 holiday trains</button></div></div></li>
</ol>
<div class="sbl-pair">{img(FS + 'ZvopoB9RXmrxsyu0XzMW', 'Families gathered around a fire pit at the Christmas venue at dusk, with string lights and a white tent', 1981, 1522, 'The trackside Christmas venue at dusk.')}{img(FS + 'DMbKGMbUTM2EZv9QhrRT', 'Cut Christmas trees standing under string lights at the tree lot', 2560, 1347, 'The tree lot where the train stops.')}</div>
<p class="amx-note">Dates, times and fares from the railroad&rsquo;s FareHarbor booking pages, checked December 8, 2026; the November 27 to 29 and December 5 and 6 runs are past. Seats are assigned. The food stand at the venue is cash only, while trees can be paid for with cash or card. Dress for standing outside, and bring your own straps or rope to tie a tree to the car. Booking through our links supports this guide at no extra cost to you.</p></section>'''

svg = '''<figure class="amx-prof" aria-labelledby="sbl-line-c"><svg viewBox="0 0 720 190" role="img" aria-labelledby="sbl-line-t sbl-line-d"><title id="sbl-line-t">The Stourbridge Line between Honesdale and Hawley</title><desc id="sbl-line-d">A sketch of the passenger route. Trains board at Honesdale Station on the old Delaware and Hudson canal basin track, follow the Lackawaxen River past White Mills, where the railroad's private Christmas venue sits, and reach Hawley Station on Columbus Avenue. The railroad's track continues beyond Hawley toward Lackawaxen.</desc>
<path d="M40 70 C 130 80 170 120 260 118 S 400 96 470 112 S 600 136 680 124" fill="none" stroke="#2f5d7a" stroke-width="10" stroke-opacity=".22" stroke-linecap="round"/>
<path d="M40 60 C 130 70 170 110 260 108 S 400 86 470 102 S 600 126 680 114" fill="none" stroke="#231c19" stroke-width="3"/>
<g class="amx-svg-dot"><circle cx="40" cy="60" r="7"/><circle cx="360" cy="95" r="6"/><circle cx="680" cy="114" r="7"/></g>
<g class="amx-svg-l"><text x="40" y="36" text-anchor="start">Honesdale Station</text><text x="40" y="94" text-anchor="start" style="font-size:11.5px;font-weight:600">46 Brown St, old canal basin</text><text x="360" y="72" text-anchor="middle">White Mills</text><text x="360" y="128" text-anchor="middle" style="font-size:11.5px;font-weight:600">Christmas venue and tree lot</text><text x="680" y="90" text-anchor="end">Hawley Station</text><text x="680" y="150" text-anchor="end" style="font-size:11.5px;font-weight:600">4 Columbus Ave</text><text x="210" y="160" text-anchor="middle" style="font-size:11.5px;font-weight:600">Lackawaxen River</text></g>
<g class="amx-svg-trip"><path d="M40 12H360" stroke="#8c1005" stroke-width="6"/><path d="M360 22H680" stroke="#b8862a" stroke-width="6"/><text x="200" y="8" text-anchor="middle" style="font-size:11px">Santa trains from Honesdale</text><text x="520" y="36" text-anchor="middle" style="font-size:11px">Santa trains from Hawley</text></g></svg>
<figcaption id="sbl-line-c">A sketch, not to scale. Both Santa trains run to the venue near White Mills and back to the station they left from; the Pocono Express runs from Honesdale to the outskirts of Hawley.</figcaption></figure>'''

story = f'''<section class="rtt-mp-sec amx" aria-labelledby="story"><h2 id="story">Where American railroading took its first breath</h2>
<p>Honesdale calls itself the birthplace of America&rsquo;s commercial railroad, and the railroad you ride today is named for the reason why. In 1827 the Delaware &amp; Hudson Canal Company began looking at steam engines to pull coal on its gravity railroad, a chain of inclined planes that carried cars from the mines at Carbondale down to Honesdale, where the coal went onto canal boats bound for New York City. Inclined planes like these were barely known in America then, though Europe already used them.</p>
<p>The Stourbridge Lion, an English-built locomotive, reached Honesdale in July 1829. About three miles of wooden track waited for it, faced with wrought iron strips held on by stout wood screws, crossing the Lackawaxen River on a trestle some thirty feet high. On August 8, 1829, crowds came to watch the &ldquo;Iron Lion&rdquo; fail. No one would ride with engineer Horatio Allen, so he climbed aboard alone to jeers, crossed the bridge and disappeared from sight. Many assumed he was gone for good. Then the Lion came screeching back into town, Allen at the throttle and riding backwards, and the jeers turned to cheers. That run was the first time a locomotive ran on commercial track in the United States.</p>
{svg}
<p>The track you board on has its own story. It sits in front of the visitor&rsquo;s center on what was once the Delaware &amp; Hudson&rsquo;s Honesdale branch, and before that it was the canal basin of the D&amp;H Canal Company, where boats were loaded with coal for the 108-mile trip to Kingston, New York.</p>
<h3 class="amx-h3">One line, many owners</h3>
<ul class="amx-cal sbl-owners" role="list"><li><b>Erie Railroad</b><span>The track the excursions use today is former Erie Railroad line through the river valley.</span></li><li><b>Erie Lackawanna</b><span>The Erie merged into the Erie Lackawanna in the 1960s.</span></li><li><b>LASB, then Stourbridge RR</b><span>Short line owners that followed, as listed in the railroad&rsquo;s own history.</span></li><li><b>M&amp;E</b><span>The last owner before today&rsquo;s company.</span></li><li><b>Delaware, Lackawaxen &amp; Stourbridge</b><span>Today&rsquo;s owner and operator, reporting mark DLS, which runs the passenger trains as The Stourbridge Line and still has a freight department.</span></li></ul>
<p>Today the DL&amp;S is a Class III short line with about 25 miles of former Erie track between Honesdale and Lackawaxen in Wayne and Pike counties, with a station at Hawley along the way. Passenger trains run between Honesdale and Hawley, and some special event trains stop at the railroad&rsquo;s private venue in White Mills. A railbike operation also leases time on the line.</p>
<aside class="amx-show sbl-only" aria-labelledby="only-here"><p><b id="only-here">A train ride from where it all started</b><span>Few excursion railroads can say they leave from the town where the first locomotive ran on commercial track in the United States. Coach No. 1203 even carries the name &ldquo;Horatio Allen&rdquo; in honor of the engineer who rode the Lion alone. A full-size Stourbridge Lion replica is about a mile away at the Wayne County Historical Society.</span></p></aside>
<h3 class="amx-h3" id="coaches">Three heritage coaches</h3>
<p>All seats are assigned. If you want a particular car, or to sit with a party on another reservation, say so in the comment box when you book; the railroad honors requests in the order they come in, when it can.</p>
<dl class="amx-roster">
<div><dt><b>Standard coach No. 1993</b><span>Former Central Railroad of New Jersey</span></dt><dd>A classic coach with a vintage feel and flip-back seats, which the railroad recommends for taking in every bit of the scenery.</dd></div>
<div><dt><b>Table car No. 1805</b><span>Former AMT commuter coach</span></dt><dd>Rebuilt as a table car for the Copper King Express in Montana before it came here, and now the railroad&rsquo;s most popular car. Booth seating for school groups, birthday parties, the beer tasting trips and the dinner trains. Tables for two sit on the forest side; tables for four face the river.</dd></div>
<div><dt><b>Standard coach No. 1203, &ldquo;Horatio Allen&rdquo;</b><span>Former Central Railroad of New Jersey</span></dt><dd>Smooth vinyl seats and an early 20th century feel, named for the engineer who ran the first steam locomotive in the United States.</dd></div>
</dl>
<div class="sbl-pair">{img(WS + '105A7623.jpg', 'Inside coach No. 1993, rows of blue flip-back seats under a curved ceiling', 2048, 1365, 'Coach No. 1993 and its flip-back seats.')}{img(WS + '105A7624.jpg', 'Inside coach No. 1203, rows of orange vinyl seats and wooden window frames', 2048, 1365, 'Coach No. 1203, the &ldquo;Horatio Allen.&rdquo;')}</div>
{img(FS + 'rkAqnN12SVKvVW6WrWBK', 'Black and gold FP7A No. 9880 with Pennsylvania lettering speeding past green trees', 1387, 780, 'FP7A No. 9880, which the railroad photographed coming into White Mills on a summer day.')}
</section>'''

rides = f'''<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="sbl-trips-h"><span id="see" class="sbl-anchor"></span><span id="plan" class="sbl-anchor"></span><h2 id="sbl-trips-h">Winter and spring trips from Honesdale</h2>
<p>After Christmas the railroad keeps going with a plain river ride, and from spring through fall it mixes scenery trips with tastings and meal trains. Every regular trip below leaves from Honesdale Station; check each ticket, because some event trains start in Hawley.</p>
<ol class="amx-list" role="list">
<li class="amx-trip" id="ev-winter"><div class="amx-trip__n"><b>90</b><span>minutes</span></div><div class="amx-trip__b"><h3>Pocono Winter Wonderland Express</h3><p class="amx-trip__k">December 26, 27, 28 and 30, 2026, and January 2, 2027, at 1 pm</p><p>No Santa and no stop, just a quiet round trip along the Lackawaxen in heated cars with restrooms on board. In winter the bare trees open up the view, and the railroad asks riders to watch for bald eagles along the river. A calm choice for the week after Christmas when the kids need to get out of the house.</p><p class="amx-trip__fare">$35 adults, $30 children 3 to 12, infants free on a lap.</p>{chips(WIN, 176842, 'winter')}<div class="amx-trip__act">{fh('176842/', 'All winter dates', 'amx-btn amx-btn--go', 'winter')}</div></div></li>
<li class="amx-trip" id="ev-pocono"><div class="amx-trip__n"><b>6</b><span>months a year</span></div><div class="amx-trip__b"><h3>Pocono Express</h3><p class="amx-trip__k">April to September, 1.5 hours round trip from Honesdale to the outskirts of Hawley</p><p>The railroad&rsquo;s everyday scenic trip and the best first ride for small children: short, in heated cars with restrooms aboard and eagles and other wildlife along the river. Arrive 20 minutes early to pick up your souvenir tickets at the ticket office.</p><p class="amx-trip__fare">2026 listing: $35 adults, $30 children, infants free.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="pocono">Email me when 2027 dates open</button></div></div></li>
<li class="amx-trip" id="ev-beer"><div class="amx-trip__n"><b>21</b><span>and up</span></div><div class="amx-trip__b"><h3>Runaway Train Beer Tasting Experience</h3><p class="amx-trip__k">Spring, summer and November to December; next run Saturday, December 26, 2026, at 1 pm</p><p>Grown-ups only. Two pints from Runaway Train Brewery on a river ride in the table car, with brewery staff explaining the beers, then a private behind-the-scenes tour at the brewery in downtown Honesdale, a souvenir and a sit-down lunch.</p><p class="amx-trip__fare">$75 per adult, ages 21 and over.</p><div class="amx-trip__act">{fh('504447/', 'Beer tasting tickets', 'amx-btn', 'beer')}</div></div></li>
<li class="amx-trip" id="ev-wine"><div class="amx-trip__n"><b>3</b><span>fall months</span></div><div class="amx-trip__b"><h3>Wine &amp; Cheese Experience</h3><p class="amx-trip__k">September to November, about 1.75 hours</p><p>A fall river ride with Calkins Creamery charcuterie and a souvenir glass. Because of Pennsylvania liquor rules, the wine itself is bought on board from a licensed vendor, in cash at ticket pickup. Ages 21 and up with ID, and no outside alcohol.</p><p class="amx-trip__fare">2026: $55, plus two 6 oz glasses at $15 sweet or $17 dry.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="fall">Email me about fall 2027</button></div></div></li>
</ol>
<p>Fall foliage season is the railroad&rsquo;s busiest stretch, when foliage rides, dinner trains and lunch trains join the mix, so book October early. Private charters for weddings, corporate events and other occasions are offered too; ask the railroad about group sales.</p>
<h3 class="amx-h3">Fares at a glance</h3>
<div class="amx-tbl"><table><caption class="rtt-sr">The Stourbridge Line fares, December 2026</caption><thead><tr><th scope="col">Trip</th><th scope="col">Adults</th><th scope="col">Kids 3 to 12</th><th scope="col">Under 3</th><th scope="col">Length and station</th></tr></thead><tbody>
<tr><th scope="row">Santa Christmas Tree Express</th><td>$40</td><td>$35</td><td>Free</td><td>About 2 hours with an hour at the venue; Honesdale or Hawley</td></tr>
<tr><th scope="row">Pocono Winter Wonderland Express</th><td>$35</td><td>$30</td><td>Free</td><td>1.5 hours; Honesdale</td></tr>
<tr><th scope="row">Pocono Express (2026 listing)</th><td>$35</td><td>$30</td><td>Free</td><td>1.5 hours; Honesdale</td></tr>
<tr><th scope="row">Runaway Train Beer Tasting</th><td>$75</td><td>No</td><td>No</td><td>Ages 21 and up, lunch included; Honesdale</td></tr>
</tbody></table></div>
</section>
<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="sbl-year-h"><h2 id="sbl-year-h">The Stourbridge Line calendar</h2>
<p>The railroad runs from March through the holiday season. Here is how the year fell in 2026, which is the best guide to 2027.</p>
<ul class="amx-cal" role="list"><li><b>March to May</b><span>The season opens; the Pocono Express starts in April and the beer tastings return</span></li><li><b>Summer</b><span>Pocono Express river rides and summer tastings</span></li><li><b>September to November</b><span>Wine and cheese trains, fall foliage rides, dinner and lunch trains</span></li><li><b>Late November to Christmas Eve</b><span>Santa Christmas Tree Express from Honesdale and Hawley, plus one Krampusnacht night</span></li><li><b>December 26 to early January</b><span>Pocono Winter Wonderland Express</span></li></ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="sbl-alert-h"><h3 id="sbl-alert-h">Hear from us when 2027 Stourbridge Line tickets open</h3><p>The Christmas tree trains and October weekends fill fastest. Choose the trips you care about and we will send a single email the day they go on sale.</p>
<fieldset><legend class="rtt-sr">Trips to hear about</legend><label><input type="checkbox" name="s" value="holiday-2027" checked><span>Santa tree trains 2027</span></label><label><input type="checkbox" name="s" value="pocono"><span>Pocono Express</span></label><label><input type="checkbox" name="s" value="fall"><span>Fall foliage and wine trains</span></label><label><input type="checkbox" name="s" value="winter"><span>Winter Wonderland trains</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me when</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This note comes from Rally Takes the Train, not The Stourbridge Line, and every email has an unsubscribe link. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form>
</section>'''

kids = '''<section class="rtt-mp-sec amx" aria-labelledby="kids"><h2 id="kids">Picking a trip by age</h2>
<ul class="amx-age" role="list"><li><b>Under 3</b><span>Free on a lap. The Winter Wonderland or Pocono Express is only 90 minutes, which suits a nap schedule better than the two-hour Santa trip.</span></li><li><b>3 to 6</b><span>The Santa Christmas Tree Express. Getting off the train in the middle, a fire and Santa make the two hours go fast. Skip Krampusnacht, which the railroad says may not suit small children.</span></li><li><b>7 to 12</b><span>Any trip. Ask for coach No. 1203 and tell them about Horatio Allen and the Lion, then see the replica at the historical society after the ride.</span></li><li><b>Grown-ups</b><span>The beer tasting and wine and cheese trains are 21 and up, and the October dinner trains make a good date.</span></li></ul>
<p>The railroad pitches itself as a family day trip, and a ride along the river is an easy way to give a train-loving child the real thing. Pick a sightseeing or holiday trip rather than a tasting, and check how long each excursion lasts so little ones are not aboard longer than they enjoy.</p></section>'''

maps = 'https://www.google.com/maps/search/?api=1&amp;query='
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="sbl-before-h"><h2 id="sbl-before-h">Station day checklist</h2>
<div class="amx-depots"><div><h3>Honesdale Station</h3><p>46 Brown Street, Honesdale, PA 18431. Trains board on the track in front of the visitor&rsquo;s center. Most trips leave from here.</p>{ext(maps + 'The%20Stourbridge%20Line%2C%2046%20Brown%20St%2C%20Honesdale%2C%20PA%2018431', 'Directions to Honesdale')}</div><div><h3>Hawley Station</h3><p>4 Columbus Avenue, Hawley, PA. Used for the December 12 and 13 Santa trains and some other event trains.</p>{ext(maps + '4%20Columbus%20Ave%2C%20Hawley%2C%20PA', 'Directions to Hawley')}</div></div>
<ul class="amx-dos" role="list"><li><b>Read your ticket for the station.</b> The railroad runs from both Honesdale and Hawley, and it does not want to leave anyone behind.</li><li><b>Arrive 20 to 30 minutes early.</b> Pick up souvenir tickets at the ticket office; the winter trips ask for 30 minutes.</li><li><b>Dress for outside.</b> The coaches are heated, but the Santa trip includes about an hour standing at the venue.</li><li><b>Bring cash.</b> The venue food stand is cash only, and so is wine bought on the wine trains.</li><li><b>Pets stay home.</b> Trained service animals are welcome; emotional support animals are not treated as service animals.</li><li><b>Cancellations.</b> All sales are final, but with a day&rsquo;s notice (a week for dinner and brewery trains) you get a gift card with no expiration. If the railroad cancels for weather, you get a refund or credit.</li><li><b>Questions?</b> Call (570) 470-2697 or email info@thestourbridgeline.net.</li></ul>
<p>Honesdale is about 2.5 hours from both New York City and Philadelphia, according to the railroad. Planning more December rides? See our guide to <a href="/blog/christmas-train-ride-pennsylvania">Christmas train rides in Pennsylvania</a>.</p></section>
<section class="rtt-mp-sec amx" aria-labelledby="people"><h2 id="people">Keeping Honesdale trains running</h2>
<p>The Stourbridge Line is a working short line that carries freight as well as visitors, and its excursion trains keep the river line busy. The best ways to support it are to ride, bring friends, buy a gift card for someone who loves trains, and follow the railroad on {ext('https://www.facebook.com/thestourbridgeline', 'Facebook', '')}, {ext('https://www.instagram.com/thestourbridgelinerr/', 'Instagram', '')} and {ext('https://www.tiktok.com/@thestourbridgeline', 'TikTok', '')} for new excursions and announcements.</p></section>'''

share = '''<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="''' + FS + '''lFmAEMU6RCeMxBl3mcP2" alt="" width="2048" height="1365" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Coming with cousins this year?</h2><p>Send them the tree train dates, both station addresses and the fares in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{EXT if k not in ("sms","email") else ""} href="#">{t}</a>'
    for k, t in [('sms','Text'),('whatsapp','WhatsApp'),('facebook','Facebook'),('pinterest','Pinterest'),('email','Email'),('x','X'),('threads','Threads'),('bluesky','Bluesky'),('reddit','Reddit')]) + '</div></div></aside>'

sources = f'''<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>
<li>{ext(FHB.replace('/items/', '/') + '?full-items=yes', 'The Stourbridge Line booking pages on FareHarbor (dates, fares, policies)', 'sbl-src')}</li>
<li>{ext('https://thestourbridgeline.net/excursions', 'The Stourbridge Line excursions, coaches and pet policy', 'sbl-src')}</li>
<li>{ext('https://thestourbridgeline.net/about-us', 'The Stourbridge Line: about us and history', 'sbl-src')}</li>
<li>{ext('https://thestourbridgeline.net/', 'The Stourbridge Line official website', 'sbl-src')}</li>
<li>{ext('https://www.facebook.com/thestourbridgeline', 'The Stourbridge Line on Facebook', 'sbl-src')}</li>
<li>{ext('https://www.instagram.com/thestourbridgelinerr/', 'The Stourbridge Line on Instagram', 'sbl-src')}</li>
<li>{ext('https://www.tiktok.com/@thestourbridgeline', 'The Stourbridge Line on TikTok', 'sbl-src')}</li></ul>
<p>Built from the railroad&rsquo;s own website, booking pages and social accounts; the reporting mark, mileage and railbike lease come from Wikipedia. Trains, fares and policies checked December 8, 2026. Photos courtesy of The Stourbridge Line.</p></details>'''

FAQ = [
("Does the Stourbridge Line run a Christmas train?", "Yes. The Santa Christmas Tree Express runs about two hours round trip in heated coaches to the railroad's private Christmas venue, where you get roughly an hour with Santa and friends, free hot chocolate and activities, and can buy a cut tree that rides home on the train. In 2026 it runs from Hawley on December 12 and 13 and from Honesdale on December 19, 20 and 24."),
("How much is the Santa Christmas Tree Express?", "For December 2026 the railroad's booking page lists $40 for adults 13 and up and $35 for children 3 to 12. Infants up to 2 ride free on an adult's lap. Christmas trees, wreaths and potted trees are extra and priced by size."),
("What time does the Honesdale Santa train leave?", "In 2026 the remaining Honesdale departures are 10 am and 1 pm on December 19, 20 and 24, plus a 4 pm train on December 19. Arrive at Honesdale Station, 46 Brown St, about 20 minutes early to pick up tickets."),
("Can you buy a Christmas tree on the Stourbridge Line train?", "Yes. At the venue you can choose a cut tree; the crew bales and tags it, loads it on the train while you watch and unloads it at the station so you can take it to your car. Trees cost extra, cash or card. Bring your own equipment to tie it to your vehicle."),
("What is the Stourbridge Line schedule?", "The railroad runs scheduled excursions, not daily trains, from March through the holiday season. The Pocono Express runs April to September, wine and cheese trains September to November, Santa trains late November to December 24, and the Pocono Winter Wonderland Express from December 26, 2026 to January 2, 2027 at 1 pm."),
("Where does the Stourbridge Line train leave from?", "Most trips board at Honesdale Station, 46 Brown St, Honesdale, PA 18431, on the track in front of the visitor's center. Some event trains, including the December 12 and 13, 2026 Santa trains, leave from Hawley Station at 4 Columbus Ave in Hawley. Check your ticket."),
("Is there a winter train ride in Honesdale?", "Yes. The Pocono Winter Wonderland Express is a 1.5 hour round trip from Honesdale along the Lackawaxen River in heated cars with restrooms aboard. It runs December 26, 27, 28 and 30, 2026, and January 2, 2027, at 1 pm, for $35 adults and $30 children."),
("What is the Stourbridge Line?", "It is the passenger service of the Delaware, Lackawaxen and Stourbridge Railroad, reporting mark DLS, a Class III short line with about 25 miles of former Erie Railroad track between Honesdale and Lackawaxen in Wayne and Pike counties, with a station at Hawley. It runs scenic and themed trips along the Lackawaxen River in the northern Poconos."),
("Why is it called the Stourbridge Line?", "It is named for the Stourbridge Lion, the locomotive Horatio Allen drove on its trial run in Honesdale on August 8, 1829, the first run of a locomotive on commercial track in the United States. That run is why Honesdale calls itself the birthplace of America's commercial railroad."),
("Does the Stourbridge Line have a dinner train?", "Dinner trains are part of the mix, mostly in fall foliage season, and they are served in table car No. 1805. They were not on the booking calendar on December 8, 2026; watch the railroad's site in late summer. Dinner and brewery trains need a week's notice to cancel for a gift card."),
("What is the Stourbridge Line beer train?", "The Runaway Train Beer Tasting Experience is a 1.5 hour river ride from Honesdale with two pints from Runaway Train Brewery, then a private brewery tour in downtown Honesdale, a souvenir and a sit-down lunch. It is 21 and up, $75, and the next one runs December 26, 2026 at 1 pm."),
("Is the Stourbridge Line good for kids?", "Yes. The railroad calls itself a great family day trip, and the Santa train with its stop at the venue is built for children. For toddlers the 90-minute Pocono Express or Winter Wonderland trip is shorter. Avoid the tasting trains, which are adults only, and Krampusnacht, which may not suit small children."),
("Are dogs allowed on the Stourbridge Line?", "No. The railroad has a no pet policy. Trained service animals are permitted, but emotional support animals are not treated as service animals."),
("Can I get a refund on Stourbridge Line tickets?", "All sales are final. If you call at least a day ahead, or a week ahead for dinner and brewery trains, you get a gift card for any other excursion with no expiration date. Full refunds or credit come only when the railroad cancels for weather or other reasons. No-shows pay full price."),
("How far is the Stourbridge Line from New York City?", "The railroad says Honesdale is about 2.5 hours from both New York City and Philadelphia, which makes it a day trip or part of a longer Pocono vacation. Check whether your train leaves from Honesdale or Hawley before you plan the drive."),
("Is there a Stourbridge Line rail bike?", "Yes. A railbike operation leases use of the railroad's tracks, according to Wikipedia. Railbikes are pedal-powered vehicles that ride on the rails, and they are booked separately from the train excursions."),
("Is the Stourbridge Line the same as the Stourbridge line in the UK?", "No. This page is about the Stourbridge Line in Honesdale, Pennsylvania, an American short line running tourist trains in the Poconos. The Stourbridge line in England, and any rail user group there, is a different railway with no connection to these excursions."),
("How can I contact the Stourbridge Line?", "Call (570) 470-2697 or email info@thestourbridgeline.net. The railroad's address is 46 Brown St, Honesdale, PA 18431, and it posts updates on Facebook, Instagram and TikTok. Tickets are sold online through its FareHarbor booking pages."),
("What is near the Stourbridge Line in Honesdale?", "The Wayne County Historical Society, with its full-size Stourbridge Lion replica, is about a mile away. Steamtown National Historic Site, the Electric City Trolley Museum and the Lackawanna County Coal Mine Tour are about 24 miles away in Scranton, and the Lehigh Gorge Scenic Railway is about 55 miles away in Jim Thorpe."),
]
faq_html = f'<h2 id="faq">The Stourbridge Line: <em>{len(FAQ)} questions riders ask</em></h2><div class="rtt-post__faq">' + ''.join(
    f'<details id="faq-{i}"><summary>{H.escape(q, quote=False)}</summary><p>{H.escape(a, quote=False)}</p></details>' for i, (q, a) in enumerate(FAQ, 1)) + '</div>'

# ---- JSON-LD ----
def place(name, street, town, zip_=None):
    a = {"@type": "PostalAddress", "streetAddress": street, "addressLocality": town, "addressRegion": "PA", "addressCountry": "US"}
    if zip_: a["postalCode"] = zip_
    return {"@type": "TrainStation", "name": name, "address": a}
HS = place("Honesdale Station", "46 Brown St", "Honesdale", "18431"); HW = place("Hawley Station", "4 Columbus Ave", "Hawley")
def trip(i, name, desc, url, lo, hi, st, avail="InStock", img_=None):
    n = {"@type": "TouristTrip", "@id": P + "#trip-" + i, "name": name, "description": desc, "touristType": "Families with children", "provider": {"@id": P + "#operator"},
         "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": st}]},
         "offers": {"@type": "AggregateOffer", "url": url, "priceCurrency": "USD", "lowPrice": lo, "highPrice": hi, "availability": "https://schema.org/" + avail}}
    if img_: n["image"] = img_
    return n
fhu = lambda pk: FHB + pk + FHQ.replace('&amp;', '&')
new = []
for n in graph['@graph']:
    t = n.get('@type')
    if t == 'Event': continue
    if t == ['TouristAttraction', 'Museum']:
        n['priceRange'] = '$30 to $75'; n['isAccessibleForFree'] = False; n['telephone'] = '+1-570-470-2697'
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": k, "value": v} for k, v in [
            ("Santa Christmas Tree Express fare, December 2026", "$40 adults 13 and up, $35 children 3 to 12, infants free on a lap"),
            ("Pocono Winter Wonderland Express fare", "$35 adults, $30 children, infants free"),
            ("Runaway Train Beer Tasting fare", "$75, ages 21 and up"),
            ("Boarding stations", "Honesdale Station, 46 Brown St; Hawley Station, 4 Columbus Ave"),
            ("Pets", "No pets; trained service animals allowed")]]
        n['hasOfferCatalog'] = {"@type": "OfferCatalog", "name": "The Stourbridge Line excursions", "itemListElement": [{"@id": P + "#trip-" + k} for k in ("santa-honesdale", "santa-hawley", "winter", "pocono", "beer")]}
        n['image'] = FS + 'lFmAEMU6RCeMxBl3mcP2'
    if t == 'WebPage': n['dateModified'] = '2026-12-08'
    if t == 'BlogPosting': n['dateModified'] = '2026-12-08T16:30:00-08:00'
    if t == 'FAQPage':
        n['mainEntity'] = [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]
    new.append(n)
new += [
 trip("santa-honesdale", "Santa Christmas Tree Express from Honesdale", "Two hours round trip in heated coaches to a trackside Christmas venue with Santa, hot chocolate and a Christmas tree lot; trees ride home on the train. December 19, 20 and 24, 2026.", fhu('208833/'), 35, 40, HS, img_=FS + 'DMbKGMbUTM2EZv9QhrRT'),
 trip("santa-hawley", "Santa Christmas Tree Express from Hawley", "The Santa tree train from Hawley Station, December 12 and 13, 2026, at 10 am and 1 pm, plus 4 pm on December 12.", fhu('209087/'), 35, 40, HW, img_=FS + 'ZvopoB9RXmrxsyu0XzMW'),
 trip("winter", "Pocono Winter Wonderland Express", "A 1.5 hour round trip from Honesdale along the Lackawaxen River in heated cars, December 26, 2026 to January 2, 2027, at 1 pm.", fhu('176842/'), 30, 35, HS, img_=FS + 'lFmAEMU6RCeMxBl3mcP2'),
 trip("pocono", "Pocono Express", "A 1.5 hour round trip from Honesdale to the outskirts of Hawley, April to September. 2027 dates not yet posted.", fhu('136757/'), 30, 35, HS, avail="PreSale", img_=FS + 'rkAqnN12SVKvVW6WrWBK'),
 trip("beer", "Runaway Train Beer Tasting Experience", "Ages 21 and up: two pints from Runaway Train Brewery on a river ride, then a brewery tour and lunch in Honesdale.", fhu('504447/'), 75, 75, HS),
]
assert not any(n.get('@type') == 'Event' for n in new)
graph['@graph'] = new
ld = '<script type="application/ld+json">' + json.dumps(graph, ensure_ascii=False).replace('</', '<\\/') + '</script>\n'

# ---- JS (stewartstown amx script retargeted) ----
js = open(W + 'ssr.js').read()
JR = [('ssr-js', 'sbl-js'), ('window.__ssr', 'window.__sbl'), ('data-ssr-d', 'data-sbl-d'), ('ssr-gone', 'sbl-gone'),
 ('{"holiday-2027":"Santa and Grinch trains 2027","family":"Spring and character trains","fall":"Fall Foliage Express","motor-car":"Motor car to New Freedom","hott-seat":"HOTT Seat"}',
  '{"holiday-2027":"Santa tree trains 2027","pocono":"Pocono Express","fall":"Fall foliage and wine trains","winter":"Winter Wonderland trains"}'),
 ('stewartstown-railroad-pennsylvania', SLUG), ('Stewartstown Railroad: Santa and Grinch trains, the motor car trip and tips for families', 'The Stourbridge Line: Santa tree trains from Honesdale and Hawley, fares and tips'),
 ('museum:"stewartstown"', 'museum:"stourbridge"'), ('item_id:"stewartstown"', 'item_id:"stourbridge"'), ('"ssr-1"', '"sbl-1"'), ('pa-stewartstown', 'pa-honesdale'),
 ('b.set("railroad","Stewartstown Railroad")', 'b.set("railroad","The Stourbridge Line")'), ('"Stewartstown"', '"Honesdale"'),
 ('The Stewartstown Railroad Christmas trains and tips: ', 'The Stourbridge Line Santa tree trains and tips: ')]
for a, b in JR:
    assert a in js, a; js = js.replace(a, b)
assert 'tewartstown' not in js and 'ssr' not in js, re.findall(r'.{20}(?:tewartstown|ssr).{20}', js)

css = '''<style id="sbl-css">
.rtt-post.rtt-post .amx .sbl-deps{margin:4px 0 14px}
.rtt-post.rtt-post .amx p.sbl-day{display:flex!important;flex-wrap:wrap;align-items:center;gap:6px 8px;margin:0 0 8px!important}
.rtt-post.rtt-post .amx p.sbl-day b{min-width:96px;font:800 14px/1.2 "Nunito",sans-serif;color:var(--ink)}
.rtt-post.rtt-post .amx .sbl-day .amx-chip.sbl-gone{opacity:.45;text-decoration:line-through;pointer-events:none}
.rtt-post.rtt-post .amx .sbl-pair{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:22px 0}
.rtt-post.rtt-post .amx .sbl-pair .amx-ph{margin:0!important}
.rtt-post.rtt-post .amx .amx-ph img{width:100%;height:auto;display:block}
.rtt-post.rtt-post .amx .sbl-pair .amx-ph img{aspect-ratio:3/2;object-fit:cover}
@media (max-width:600px){.rtt-post.rtt-post .amx p.sbl-day b{flex-basis:100%}.rtt-post.rtt-post .amx .sbl-pair{grid-template-columns:1fr}}
.sbl-anchor{display:block;height:0;scroll-margin-top:110px}
.rtt-post.rtt-post .amx .sbl-only{margin:26px 0!important}
.rtt-post.rtt-post.amx-page .amx-share img{object-fit:cover}
</style>'''

body = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">\n' + toc + xmas + story + rides + kids + before + nearby + share + more + claim + sources + '\n' + faq_html + '\n' + crumb + '\n</div>\n' + ld + xl + amx_fonts + amx_css + css + js)
open(W + 'body.html', 'w').write(body)
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', body)))
print('words', len(vis.split()), 'bytes', len(body))
print('bad', [w for w in ['—', '–', '!', 'agical', 'rtt-s1', 'rtt-mp-rally', 'amazon', 'coloring'] if w in (vis if w in ('!',) else body)])
