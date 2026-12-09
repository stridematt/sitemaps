# East Broad Top Railroad: Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Museum Verified, kids mode, own coloring book: the top block (crumb, kids toggle, Rally's Train Explorer, meta, lede,
# certificate, glance, contact, passport, coloring book) is kept verbatim except the book promos and dated lines.
# Video, photo gallery, 'Only here' aside, nearby list and claim box are lifted whole. Flip book and Bring Rally along dropped.
import json, re, html as H
SLUG = 'east-broad-top-railroad-rockhill-furnace-pennsylvania'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
O = open(W + 'orig.html').read()
AM = open('/tmp/am_repair.html').read()
AMB = open('/home/claude/museum-work/arcade-and-attica-railroad-new-york/am.html').read()

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]
def one(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:80]); return s.replace(old, new)

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
FHQ = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHB = 'https://fareharbor.com/embeds/book/eastbroadtop/items/'
FH = lambda pk: FHB + f'{pk}/' + FHQ
FHA = lambda pk, av: FHB + f'{pk}/availability/{av}/book/' + FHQ
def fh(pk, label, k, cls='amx-btn amx-btn--go'):
    return f'<a class="{cls}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{NT}</a>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
al = lambda k, label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'
SITE = 'https://eastbroadtop.com/'
RIDE = '/christmas-train-rides/pennsylvania/christmas-in-coal-country-rockhill-furnace'
CDN = 'https://cdn.filestackcontent.com/'
def fig(h, w, hh, alt, cap, credit='Photo: East Broad Top Railroad'):
    return f'<figure class="amx-ph"><img src="{CDN}resize=width:{w}/{h}" width="{w}" height="{hh}" alt="{alt}" loading="lazy" decoding="async"><figcaption>{cap} <span>{credit}</span></figcaption></figure>'

# ---------- top block: verbatim except book promos and dated lines ----------
top = O[:O.index('<div class="rtt-mp-adult"><!-- /rtt-post: flip book')]
k0 = top.index('<div class="kz-rally">'); k1 = top.index('<details class="kz-src">', k0)
card = top[k0:k1]
assert 'I ride a train in my book' in card and 'amazon.com' in card
card2 = re.sub(r'<a class="kz-btn kz-btn--ghost" href="https://www.amazon.com/dp/B0BLJG8VKL"[^>]*>Get the book</a>', '', card)
card2 = one(card2, '<h2 data-say>I ride a train in my book, too!</h2>', '<h2 data-say>Color the East Broad Top trains at home</h2>')
card2 = re.sub(r'<p data-say>In my book, I take my very first train ride[\s\S]*?</p>',
               '<p data-say>At the East Broad Top, you can pick your seat: a cozy coach, an open air car, the roofless cinder car right behind the engine, or a caboose like the train crew. The railroad has its very own coloring book, so print it out and keep exploring at home.</p>', card2)
card2 = card2.replace('Watercolor of a conductor in a blue suit shaking Rally&#x27;s paw on the train', 'Watercolor of Rally the corgi shaking hands with a conductor')
assert 'amazon' not in card2 and 'my book' not in card2
top = top[:k0] + card2 + top[k1:]
top = one(top, '<img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/v1791348614/Rally_Takes_The_Train.jpg" alt="Rally Takes the Train book cover: a watercolor corgi peeking from a red train" width="336" height="336" loading="lazy">',
          f'<img src="{CDN}resize=width:700/82si2VKrQjOYOwM0sgX7" alt="Green East Broad Top coaches curving behind a steam engine puffing black smoke in the Aughwick Valley" width="336" height="336" loading="lazy" style="object-fit:cover">')
top = one(top, 'Updated November 2, 2026 &middot; 16 min read', 'Updated December 8, 2026 &middot; 18 min read')
top = one(top, 'Hours and prices as the railroad posts them, checked October 19, 2026. Confirm before you go.',
          'Hours, fares and departures from the railroad&rsquo;s ride pages and FareHarbor calendar, checked December 8, 2026. Confirm before you go.')
assert 'amazon.com' not in top.lower() and 'rtt-s1' not in top and 'Rally_Takes_The_Train.jpg' not in top

# ---------- pieces lifted whole from the original ----------
KIDCTA = re.search(r'<div class="rtt-mp-kidcta">[\s\S]*?</div>', O[O.index('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">'):]).group(0)
VIDEO = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="video">', '</section>')
PH0 = O.index('<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">'); PH1 = O.index('<aside class="rtt-mp-unique', PH0)
PHOTOS = O[PH0:PH1].rstrip()
assert PHOTOS.endswith('</section>'), PHOTOS[-200:]
ONLY = between(O, '<aside class="rtt-mp-unique rtt-rv"', '</aside>').replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
near = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
near = one(near, 'More rail history in central Pennsylvania</h2>', 'Two railroads in one town, and more within an hour</h2>')
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
assert 'rtt-mp-near' in near
MORE = O[O.index('<div class="rtt-route-more">'):O.index('<details class="rtt-post__box rtt-mu-src">')]
assert 'rtt-mp-claim' in MORE and 'amazon' not in MORE.lower()

# ---------- 1. Christmas ----------
CAL = json.load(open(W + 'cal12.json'))
AV = {a['start_at'][:16]: a for w in CAL['calendar']['weeks'] for d in w['days'] for a in d['availabilities']}
def tlabel(hm):
    h, m = int(hm[:2]), hm[3:]
    return f'{h % 12 or 12}' + ('' if m == '00' else ':' + m) + (' am' if h < 12 else ' pm')
days = [('2026-12-11', 'Fri Dec 11'), ('2026-12-12', 'Sat Dec 12'), ('2026-12-13', 'Sun Dec 13'),
        ('2026-12-18', 'Fri Dec 18'), ('2026-12-19', 'Sat Dec 19'), ('2026-12-20', 'Sun Dec 20')]
def slot(key):
    a = AV[key]; t = tlabel(key[11:])
    if not a['is_bookable'] or a['is_sold_out']:
        return f'<s title="Sold out">{t}</s>'
    return f'<a class="ebx-t" href="{FHA(358097, a["pk"])}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="coal-country-slot">{t}{NT}</a>'
rows = ''; NOPEN = 0; NSOLD = 0
for dk, name in days:
    ks = sorted(k for k in AV if k.startswith(dk))
    day = [k for k in ks if int(k[11:13]) < 13]; mid = [k for k in ks if 13 <= int(k[11:13]) < 17]; eve = [k for k in ks if int(k[11:13]) >= 17]
    for k in ks:
        if AV[k]['is_bookable'] and not AV[k]['is_sold_out']: NOPEN += 1
        else: NSOLD += 1
    cell = lambda L: ' '.join(slot(k) for k in L) if L else '<span class="ebx-none">none</span>'
    rows += f'<tr><th scope="row">{name}</th><td class="amx-tm">{cell(day)}</td><td class="amx-tm">{cell(mid)}</td><td class="amx-tm">{cell(eve)}</td><td>{"Open" if all(AV[k]["is_bookable"] for k in ks) else "One sold out"}</td></tr>'
assert NOPEN == 25 and NSOLD == 1, (NOPEN, NSOLD)

xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="ebx-xmas-h"><h2 id="ebx-xmas-h">Coal stoves, Santa and a motorcar turning 100</h2>
<p>The East Broad Top calls its holiday train Christmas in Coal Country, and it leans on the valley&rsquo;s own memory of the season. In the mining towns, Christmas was one of the few times a year the mines shut and families had a whole day together, with homemade presents under the tree and an orange in the stocking if you were lucky. The railroad keeps that feel: wooden coaches warmed by real coal stoves, a decorated Orbisonia Station, and a steam engine up front.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>6</b><span>departure days left</span></div><div class="amx-trip__b"><h3>Christmas in Coal Country 2026</h3><p class="amx-trip__k">Fridays, Saturdays and Sundays, November 27 to December 20, 2026. One hour round trip from Orbisonia Station</p><p>Santa walks the train and stops at every family, and each child gets a coal-themed gift from him. Every rider, grown-ups included, gets a cookie and a hot chocolate. Come early or stay late to write a letter to Santa inside the station and watch the model trains; food trucks and outdoor seating are set up behind the station, with food sold separately.</p><p class="amx-trip__fare">Coach: adults 13 and up $28, children 2 to 12 $22 &middot; Caboose: adults $32, children $26 &middot; under 2 free on the lap of a paying adult 18 or older</p><div class="amx-trip__act">{fh(358097, "Pick a Christmas departure", "coal-country-2026")}<a class="amx-link" href="{RIDE}">Our Christmas in Coal Country ride page</a></div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>4</b><span>M-1 runs left</span></div><div class="amx-trip__b"><h3>M-1 Centennial All-Line Excursions</h3><p class="amx-trip__k">Saturday December 12 and Sunday December 13, 2026. About 1 hour 15 minutes</p><p>On December 9, 1926, men from Brill and Westinghouse arrived in Mount Union to test the EBT&rsquo;s new gas-electric motorcar, the M-1; after about two weeks of trials it went into regular service on the Shade Gap Branch. The railroad&rsquo;s archivists found the paperwork, and it is marking 100 years with heated M-1 runs over every mile of track now open, north to Colgate Grove and then south toward Southern Huntingdon County High School, with cocoa and a cookie aboard. The railroad says plainly that this is a history trip, not a Santa train. Eight runs were scheduled; on December 8 the booking calendar still listed Saturday at 6:15 pm and Sunday at 12:15, 3:15 and 4:45 pm. Up to 20 riders, ages 2 and up, and the M-1 is not ADA accessible.</p><p class="amx-trip__fare">$32 a rider, ages 2 and up</p><div class="amx-trip__act">{fh(772496, "M-1 centennial seats", "m1-centennial")}</div></div></li>
</ol>
<h3 class="amx-h3">Departures still on the board</h3>
<p>Each time below opens that exact train on the railroad&rsquo;s FareHarbor calendar. Saturdays carry six trains, Fridays only the three late ones, and Sundays start at 1 pm (the booking calendar runs Sunday trains at 1, 2:30, 4 and 5:30 pm, a little different from the general list on the railroad&rsquo;s home page, so go by the calendar). Coach seats are assigned.</p>
<div class="amx-tbl amx-tbl--times"><table><caption class="rtt-sr">Christmas in Coal Country departures left after December 8, 2026, from the East Broad Top FareHarbor calendar</caption><thead><tr><th scope="col">Day</th><th scope="col">Late morning</th><th scope="col">Afternoon</th><th scope="col">After dark</th><th scope="col">Seats</th></tr></thead><tbody>{rows}</tbody></table></div>
<p class="amx-note">Struck through: the Saturday December 12 4 pm train, which the calendar shows as sold out. The other {NOPEN} departures were open for booking on December 8, 2026; the calendar does not show how many seats each has left.</p>
{fig("cdM6tFkQXaiszpPZj4Ds", 1200, 631, "Santa in his red suit waving beside dark green East Broad Top coaches on a curve of narrow gauge track at dusk", "Santa meets the Christmas in Coal Country train.")}
<h3 class="amx-h3">Getting the Christmas ride right</h3>
<ul class="amx-dos" role="list"><li><b>Dress for a real winter evening.</b> The coaches are heated by their stoves, but you walk outside to board, the station grounds are outdoors, and trains run rain, snow or shine.</li><li><b>Caboose or coach.</b> The cabooses were built from scratch by the EBT itself in the 1920s; you ride the way the crew did. Coaches have big windows and padded seats.</li><li><b>Wheelchairs.</b> One coach has a hydraulic lift rated to 600 pounds. Book the &ldquo;Wheelchair&rdquo; ticket type for the rider who needs it, and the rest of the party is seated in the same car. Boarding otherwise means several steep, narrow steps, and the ticket office asks you to call with questions before you buy.</li><li><b>No refunds.</b> Ticket value can be moved to a credit instead. Groups of 20 or more book by phone at (814) 447-3285.</li></ul>
<h3 class="amx-h3">If the weekend you want is gone</h3>
<ul class="amx-dos" role="list"><li><b>Santa&rsquo;s Trolley, right next door.</b> The Rockhill Trolley Museum runs its own Santa ride in the same village through December 12. <a class="amx-link" href="/christmas-train-rides/pennsylvania/santas-trolley-rockhill-furnace">Santa&rsquo;s Trolley dates</a></li><li><b>Santa Express on the Everett Railroad.</b> About 29 miles west, through December 20. <a class="amx-link" href="/christmas-train-rides/pennsylvania/santa-express-hollidaysburg">Everett Santa Express</a></li><li><b>Candy Cane Express at Bellefonte.</b> About 47 miles north as the crow flies, through December 20. <a class="amx-link" href="/christmas-train-rides/pennsylvania/candy-cane-express-bellefonte">Bellefonte dates</a></li><li><b>Next year in Rockhill Furnace.</b> The 2027 Coal Country dates are not posted yet. {al("coal-country-2027", "Email me when they are")}</li></ul>
<p class="amx-note">Christmas details, fares and policies from the railroad&rsquo;s Christmas in Coal Country page; departure times and the M-1 centennial from its FareHarbor listings. Checked December 8, 2026. Booking through our FareHarbor buttons may earn Rally Takes the Train a small commission from FareHarbor, at no extra cost to you.</p></section>
'''

# ---------- 2. Story ----------
ledger = [('1856', 'The East Broad Top Railroad and Coal Company is chartered to bring semi-bituminous coal down off the Broad Top Mountain plateau. Money troubles and then the Civil War stall it.'),
          ('1872', 'New investors start building it as a three-foot narrow gauge line, one of the earliest railroads in America to try the idea.'),
          ('1873', 'Trains reach Orbisonia; Robertsdale follows in 1874. Coal first feeds the iron furnaces of a sister company at Rockhill, later the Pennsylvania Railroad at Mount Union, along with ganister rock for the silica brick plants there.'),
          ('1882', 'The roundhouse goes up, with a coal cleaning plant and a full shop complex to follow.'),
          ('1926', 'December 9: the home-built M-1 motorcar is tested for the first time.'),
          ('1956', 'April 14: with coal demand falling and the brick plants switching to oil and gas, the railroad shuts. The crews go home and leave everything where it stands.'),
          ('1960', 'The Kovalchick family, who bought the line for scrap, instead puts two engines and four miles of track back to work for the twin boroughs&rsquo; bicentennial. Tourist trains then run every summer through 2011.'),
          ('1964', 'The railroad is named a National Historic Landmark.'),
          ('2020', 'After nine quiet years, the nonprofit EBT Foundation buys the railroad; regular trains return in 2021.'),
          ('2023', 'February 1: No. 16 steams again for the first time since early 1956.'),
          ('2026', 'Southbound trains run toward Pogue on track that had been silent for almost 70 years.')]
roster = [('No. 12', '1911', 'The first and smallest of the six Mikados (2-8-2), good for 15 loaded hoppers. Nick Kovalchick named her Millie in 1960, after his daughter. Last ran October 2000.'),
          ('No. 14', '1912', 'Heavier and stronger than No. 12. Last ran October 2005.'),
          ('No. 15', '1914', 'Bought as coal and passenger traffic grew; like No. 14 it could drag 18 empty hoppers back up the mountain. Returned in September 2005 after a four-year overhaul and last ran in December 2011.'),
          ('No. 16', '1916', 'The first big, modern Mikado, with superheaters, piston valves and Southern valve gear. One story has it hauling 60 empty hoppers from Mount Union to Rockhill in a single train. Overhauled in 1955, it made only a handful of trips before the 1956 shutdown, and has been back in service since February 1, 2023. This is the engine on today&rsquo;s steam trains and cab rides.'),
          ('No. 17', '1918', 'The only one of the three big Mikados used on tourist trains after 1960. Last ran October 2001.'),
          ('No. 18', '1920', 'The last narrow gauge engine the EBT ever bought, completing the set of six. Last ran April 1956.')]
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="ebx-story-h"><h2 id="ebx-story-h">Switched off in 1956, never torn up</h2>
<p>Most railroads that die get scrapped. The East Broad Top just stopped. On April 14, 1956, after the coal trade faded and the brick plants it served changed over to oil and gas, the last coal train ran and the men walked home, leaving tools on benches, engines in the roundhouse and hoppers on the sidings. The Smithsonian later called what they left one of the most intact 19th-century industrial sites in the country.</p>
<p>That stillness is why the place matters. The EBT had been a rich little railroad from the 1880s into the 1940s, and it spent that money modernizing: Baldwin locomotives from Philadelphia, a coal cleaning plant, a roundhouse and a self-contained shop complex, because a three-foot gauge line could not borrow parts or help from the standard gauge railroads around it. At its peak it ran more than 60 miles of track, about 33 of them main line from Mount Union through Orbisonia to Robertsdale, with later extensions to Woodvale and Alvan. Almost all of that main line is still in place, though Wikipedia notes only about 8 miles have been usable in recent years.</p>
<p>The salvage family that bought it, the Kovalchicks, chose not to cut it up. Nick Kovalchick ran tourist trains from 1960, and the railroad became a National Historic Landmark in 1964. Today it is the oldest narrow gauge railroad in the United States and the last original narrow gauge common carrier east of the Rocky Mountains, owned since 2020 by the nonprofit EBT Foundation and worked on by its crews and the volunteers of the Friends of the East Broad Top.</p>
<h3 class="amx-h3">What the line looks like now</h3>
<figure class="amx-prof" aria-labelledby="ebx-line-c"><svg viewBox="0 0 440 170" role="img" aria-labelledby="ebx-line-t ebx-line-d"><title id="ebx-line-t">East Broad Top trains today</title><desc id="ebx-line-d">A sketch, not to scale. From Orbisonia Station in Rockhill Furnace, northbound trains run 4.5 miles to Colgate Grove and back; southbound trains run 2.5 miles toward Pogue, to the PA 994 crossing near Southern Huntingdon County High School.</desc>
<path d="M30 85 H410" stroke="#231c19" stroke-width="5"/><path d="M200 85 H410" stroke="#b8862a" stroke-width="9" stroke-opacity=".45"/><path d="M30 85 H200" stroke="#8c1005" stroke-width="9" stroke-opacity=".35"/>
<circle cx="30" cy="85" r="8" fill="#1f3326"/><circle cx="200" cy="85" r="10" fill="#b8862a" stroke="#231c19" stroke-width="2"/><circle cx="410" cy="85" r="8" fill="#1f3326"/>
<g class="amx-svg-l"><text x="22" y="58">Pogue</text><text x="200" y="58" text-anchor="middle">Orbisonia</text><text x="418" y="58" text-anchor="end">Colgate Grove</text>
<text x="115" y="122" text-anchor="middle">2.5 mi south</text><text x="305" y="122" text-anchor="middle">4.5 mi north</text><text x="220" y="152" text-anchor="middle">shops and roundhouse at Rockhill</text></g></svg>
<figcaption id="ebx-line-c">The open railroad in 2026: about 7 miles from end to end, with Orbisonia Station in between. Sketch, not to scale.</figcaption></figure>
<h3 class="amx-h3">Six Mikados under one roof</h3>
<p>The EBT ran nothing but steam in its common carrier years, and all six of its last coal engines survive in the 1882 roundhouse where they were kept, along with well over 150 hoppers. All six came from the Baldwin Locomotive Works.</p>
<dl class="amx-roster">{''.join(f'<div><dt><b>{a}</b><span>Built {b}</span></dt><dd>{c}</dd></div>' for a, b, c in roster)}
<div><dt><b>M-1</b><span>Gas-electric motorcar</span></dt><dd>Built in the EBT&rsquo;s own Rockhill shops on a Brill and Westinghouse design, first tested December 9, 1926; the roster says construction and testing were finished in 1927. The railroad calls it the only original narrow gauge gas-electric motorcar still in existence in the United States, and it is heated for winter runs.</dd></div></dl>
<h3 class="amx-h3">The Rockhill Furnace timeline</h3>
<ul class="amx-time" role="list">{''.join(f'<li><b>{y}</b><span>{t}</span></li>' for y, t in ledger)}</ul>
{fig("t8OLoowKTZGGOgrFqYtV", 1400, 737, "Inside the East Broad Top roundhouse: a steam locomotive with its smokebox open beside an old green passenger car under wooden rafters", "In the 1882 roundhouse, restoration work goes on in the stalls.")}
{ONLY}
</section>
'''

shops = f'''<section class="rtt-mp-sec amx" id="shops" aria-labelledby="ebx-shops-h"><h2 id="ebx-shops-h">Inside the shops the Smithsonian praised</h2>
<p>The railroad likes to say it is a living museum: there is no exhibit hall, the whole property is the museum, and the only way into the railyard is on a guided tour, with at least one every operating day. Tours start at the old Freight Office, with a few displays and artifacts, then walk through the roundhouse and into the machine shop, the largest and most intact belt-driven shop of its kind in the country. Overhead line shafts, wood and iron pulleys and leather belts once powered every machine tool, foundry tool and woodworking machine in the building, a setup the Smithsonian has called an incomparable national treasure.</p>
<dl class="amx-roster">
<div><dt><b>Guided Tour</b><span>About 1 hour</span></dt><dd>Freight Office, roundhouse stalls 1 to 3 and the machine shop. Adults 13 and up $18, children 2 to 12 $8. Not recommended for children under 8; anyone under 18 needs an adult along. Tours run at 10:15 am, 11:45 am, 1:15 pm and 2:45 pm on regular season days, timed to meet the trains. A wheelchair accessible golf cart can shuttle visitors between stops on request.</dd></div>
<div><dt><b>Extended Guided Tour</b><span>About 3 hours</span></dt><dd>Nearly every building in the shop complex you can safely enter, from the storehouse to the blacksmith shop and foundry, with a demonstration of the belt-driven shop running on compressed air. Adults $50.</dd></div>
<div><dt><b>Master Mechanic&rsquo;s Tour</b><span>About 2 hours</span></dt><dd>Led by the foundation&rsquo;s Master Mechanic into roundhouse stalls the public never sees and the old bus garage that now holds the modern air brake shop. Photos are not allowed in some areas.</dd></div>
<div><dt><b>Hostling Tour</b><span>Starts at 7 am</span></dt><dd>Stand with the crew while they inspect, oil and fire No. 16 for the day, with a tour of the cab. Long pants and closed-toe shoes are required.</dd></div>
<div><dt><b>Archivist&rsquo;s Tour</b><span>About 1 hour</span></dt><dd>Up a very steep flight of stairs to the old Engineer&rsquo;s Office on the second floor of Orbisonia Station, where the vaults hold an estimated 5,000 linear feet of maps, drawings and records. Not wheelchair accessible.</dd></div></dl>
<h3 class="amx-h3">The pieces people remember</h3>
<ul class="amx-dos" role="list"><li><b>The cinder car.</b> An open, roofless car right behind the engine, where you hear and feel it work. Soot and cinders come with it, so wear safety glasses.</li><li><b>Colgate Grove.</b> A wooded picnic grove at the north end of the line that you can only reach by train, with pavilions, tables and restrooms. On the early trains you can step off for a 1.5-hour layover and catch a later train back (tick the Colgate Grove Layover box when you book). There is no layover off the day&rsquo;s last northbound train.</li><li><b>A cab ride on No. 16.</b> Adults 18 and over can ride in the cab with the engineer and fireman on selected steam days. One cab rider at a time, closed-toe shoes and full-length pants, a signed waiver, and you must be able to climb steep ladder steps; photos are at the engineer&rsquo;s and conductor&rsquo;s discretion.</li><li><b>The M-1.</b> Ordinary M-1 excursions run to Colgate Grove on selected dates. There are very few seats, so a ticket guarantees space aboard, not a chair, with standing room in the baggage compartment.</li><li><b>Rail bikes.</b> Allegheny Rail Riders runs pedal rail bikes on EBT track, a 3-mile, one-hour round trip for ages 2 and up, booked separately.</li></ul>
</section>
'''

# ---------- 3. Booking: other trips, fares, year ----------
trips = f'''<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="ebx-rides-h"><h2 id="ebx-rides-h">North to Colgate Grove or south toward Pogue</h2>
<p>Outside December, every regular train leaves Orbisonia Station and you choose a direction, a seat and whether to add a shop tour. The 2026 regular season ran May 1 to October 31, Fridays to Sundays, and Wednesdays to Sundays from Memorial Day to Labor Day. Fridays, Saturdays and Sundays are scheduled for a century-old steam engine; Wednesday and Thursday trains get one of the vintage diesels, and any diesel substitute is labeled on the railroad&rsquo;s site.</p>
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>9</b><span>mile round trip</span></div><div class="amx-trip__b"><h3>Northbound Colgate Grove Excursion</h3><p class="amx-trip__k">One hour. Departures at 10:30 am, noon and 1:30 pm, plus 3 pm on selected dates</p><p>The classic run: 4.5 miles north through fields, hills and woods to the picnic grove, where the train turns completely around. On the way back it pauses briefly at the Rockhill Trolley Museum, then turns again and rolls past the shop complex before stopping at the station.</p><p class="amx-trip__fare">Coach, open air or cinder car: adults $25, children $15 &middot; caboose: $30 and $20</p><div class="amx-trip__act">{fh(349910, "Northbound calendar", "northbound")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>5</b><span>mile round trip</span></div><div class="amx-trip__b"><h3>Southbound Pogue Excursion</h3><p class="amx-trip__k">30 to 45 minutes. In 2026, at 3 pm on eight dates from May 2 to October 3</p><p>New track for riders: the first passenger trains south of Rockhill Furnace in almost 70 years, 2.5 miles to the PA 994 crossing, with selected trips running past Southern Huntingdon County High School.</p><p class="amx-trip__fare">Same fares as northbound</p><div class="amx-trip__act">{fh(650643, "Southbound calendar", "southbound")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>3</b><span>ways to combine</span></div><div class="amx-trip__b"><h3>Combo tickets</h3><p class="amx-trip__k">Train and tour, both directions, or the whole day</p><p>Train plus a one-hour shop tour; north plus south (the railroad says you save up to $10 a ticket); or the all-day ticket with both trains and a tour. Plan at least 2.5 hours on the property for a train and a tour.</p><p class="amx-trip__fare">Train and tour from $30 adults, $20 children &middot; north and south from $40 and $25 &middot; all day from $45 and $30</p></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>2</b><span>hour twilight trip</span></div><div class="amx-trip__b"><h3>Special trains through the year</h3><p class="amx-trip__k">Listed on the railroad&rsquo;s booking calendar</p><p>Mountain Twilight Excursions, a Morning Freight Train and a Diesel Freight Train, Ice Cream Trains, the Trackside Tastes &amp; Tunes and Broad Top Brews evening trains with a catered meal and live music, a Ragtime Festival, a Heritage Steam-Power Workshop, Easter on the Rails, the Pumpkin Patch Express and the EBT Goes to War living history weekend. Fares vary by event.</p></div></li>
</ol>
<figure class="amx-ph"><img src="https://eastbroadtop.com/wp-content/uploads/2023/04/IMG_2309-scaled.webp" width="1920" height="1238" alt="A family group gathered on an open air car of the East Broad Top train" loading="lazy" decoding="async"><figcaption>Open air seats: walls open from the waist up, a sunshade overhead. <span>Photo: East Broad Top Railroad</span></figcaption></figure>
{fig("lPdzQjyQVWKSWK7sjmZh", 1400, 933, "East Broad Top steam engine pouring black smoke as it passes Southern Huntingdon County High School on the southbound line", "A southbound train passes Southern Huntingdon County High School.")}
<h3 class="amx-h3">Fares, seat by seat</h3>
<div class="amx-tbl"><table><caption class="rtt-sr">East Broad Top fares posted on the railroad&rsquo;s ride pages, checked December 8, 2026</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Adult 13+</th><th scope="col">Child 2 to 12</th><th scope="col">Caboose adult</th><th scope="col">Notes</th></tr></thead><tbody>
<tr><th scope="row">Christmas in Coal Country</th><td>$28</td><td>$22</td><td>$32</td><td>Coach fares; caboose child $26</td></tr>
<tr><th scope="row">Northbound or southbound</th><td>$25</td><td>$15</td><td>$30</td><td>Coach, open air or cinder car; caboose child $20</td></tr>
<tr><th scope="row">Train and guided tour</th><td>$30</td><td>$20</td><td>&nbsp;</td><td>Coach or open air prices</td></tr>
<tr><th scope="row">North and south combo</th><td>$40</td><td>$25</td><td>$50</td><td>Caboose child $30; add a tour for $5</td></tr>
<tr><th scope="row">Guided shop tour only</th><td>$18</td><td>$8</td><td>&nbsp;</td><td>About an hour, walking</td></tr>
<tr><th scope="row">M-1 Centennial</th><td>$32</td><td>$32</td><td>&nbsp;</td><td>Ages 2 and up, December 12 and 13</td></tr>
</tbody></table></div>
<p class="amx-note">Children 1 and under ride free on a lap. With valid ID, the railroad&rsquo;s discounts page lists $3 off for active and retired military and veterans, $1 off for seniors 65 and up and AAA or AARP members, and $2 off for Huntingdon County residents; discounts do not stack. Groups of 20 or more get group rates by calling (814) 447-3285. A season pass covers unlimited coach, open air or cinder rides on regular trains for the calendar year, with blackout dates, plus $2 off most special events. Fares from eastbroadtop.com, checked December 8, 2026.</p>
</section>
'''

ycal = [('Presidents Day', 'A winter special event weekend'), ('Spring', 'Easter on the Rails: a diesel train ride, an egg hunt at the halfway point and photos with the Easter Bunny'),
        ('May', 'Regular trains begin (May 1 in 2026), plus the EBT Goes to War living history weekend with Civil War, World War I and World War II camps and a 1940s swing dance'),
        ('Summer', 'Trains Wednesday to Sunday from Memorial Day to Labor Day, Ice Cream Trains, twilight runs and evening food and music trains'),
        ('October', 'The Pumpkin Patch Express, a 2.5-hour outing behind steam to a fall festival at Colgate Grove with a pumpkin patch and decorating, hay bale wagon rides, mini-golf, cornhole, a bounce house, fire pits, a free photo booth, food trucks and a costume contest on every departure (October 24, 25 and 31 in 2026); regular trains end October 31'),
        ('Late Nov to Dec', 'Christmas in Coal Country from Black Friday weekend, Fridays to Sundays')]
opts = [('coal-country-2027', 'Christmas in Coal Country 2027', True), ('season-2027', 'Regular steam season 2027', False), ('easter', 'Easter on the Rails', False),
        ('pumpkin', 'Pumpkin Patch Express', False), ('m1', 'M-1 motorcar trips', False), ('goes-to-war', 'The EBT Goes to War', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="ebx-year-h"><h2 id="ebx-year-h">An Orbisonia year</h2>
<p>The EBT is busiest from May to October, and its special events fall at the same points in the calendar each year, with exact dates posted a season at a time.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="ebx-alert-h"><h3 id="ebx-alert-h">Get a note when Rockhill Furnace tickets go on sale</h3><p>Choose the trains you care about and we will send one short email when those dates open.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Watch these dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a family train guide, not by the East Broad Top. One click takes you off the list. <a href="/privacy">How we handle email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go, people, share ----------
kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="ebx-kids-h"><h2 id="ebx-kids-h">Which car for which child</h2>
<ul class="amx-age" role="list"><li><b>Under 2</b><span>Free on a lap. The coaches are the calm choice, and there are no restrooms on the train, so change at the station first.</span></li><li><b>3 to 7</b><span>Christmas in Coal Country, Easter on the Rails or the Pumpkin Patch Express, in a coach or caboose; a picnic layover at Colgate Grove if they need to run around.</span></li><li><b>8 to 12</b><span>The open air car or the cinder car behind the engine (with safety glasses), plus the one-hour shop tour, which the railroad recommends for ages 8 and up.</span></li><li><b>Teens</b><span>The north and south combo, the Archivist&rsquo;s Tour, and a cab ride on No. 16 once they turn 18.</span></li></ul>
<p>An hour on the train is about right for most small riders, and the trolley museum next door makes a good second ride on the same day. Food, drinks and snacks are allowed on board (no glass and no alcohol), so a snack bag helps.</p></section>
'''
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=421%20Meadow%20Street%2C%20Rockhill%20Furnace%2C%20PA%2017249'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="ebx-before-h"><h2 id="ebx-before-h">Checking in at Orbisonia Station</h2>
<div class="amx-depots"><div><h3>Orbisonia Station</h3><p>421 Meadow Street, Rockhill Furnace, PA 17249, in Huntingdon County&rsquo;s Aughwick Valley, near the Raystown Lake region. Every train, tour and event starts with check-in at the ticket window inside.</p>{ext(MAP, "Directions")}</div><div><h3>Questions and groups</h3><p>Call (814) 447-3285 or email info@eastbroadtop.com. Motorcoach groups are welcome (the railroad is a member of the Pennsylvania Bus Association); call the group sales office ahead.</p>{ext(SITE + "ride/faq/", "Policies and FAQ")}</div></div>
<ul class="amx-dos" role="list"><li><b>Arrive half an hour early.</b> Tickets are not emailed; you pick up paper tickets with your car and seat number at the window. You must be checked in 15 minutes before your first train or tour, or your seats can go to people waiting.</li><li><b>Book ahead, but walk-ups are possible.</b> The window sells seats on the day if any are left.</li><li><b>No refunds.</b> Make changes before your trip and the full value can become an online gift card credit (the policy page says at least five days ahead), with a fee of up to $6 a ticket. Tickets are not transferable.</li><li><b>Restrooms are off the train.</b> They are at Orbisonia Station and at Colgate Grove.</li><li><b>Wear real shoes.</b> Tours cross gravel, grass, wooden floors and many tracks, and nothing in the shop complex is heated or cooled. Closed-toe shoes are strongly recommended for tours and required for cab riders.</li><li><b>Service animals only.</b> Pets and emotional support animals are not allowed on trains or tours.</li><li><b>Smoking</b> only in designated areas, never on trains or tours, and no firearms on trains, tours or trolleys.</li><li><b>Photos from safe places.</b> Never on active track; give it ten feet. No climbing on equipment, and drones only with permission.</li></ul>
</section>
'''
people = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="ebx-people-h"><h2 id="ebx-people-h">Who keeps the EBT running</h2>
<p>The EBT Foundation has owned the railroad since 2020; its staff and contract crews restore and run it, and the same professional crews take outside preservation jobs through the railroad&rsquo;s contract services. Volunteers with the Friends of the East Broad Top do hands-on work in the shops and around the property. Riding, booking a tour or combo, buying a season pass or something from the online store, or joining the Friends all go back into the work. The railroad also publishes a free online magazine, Full Steam Ahead.</p>
<div class="amx-trip__act">{ext("https://www.febt.org/", "Join the Friends")}{ext("https://eastbroadtop.square.site/", "Online store")}{ext(SITE + "2026-full-steam-ahead/", "Full Steam Ahead")}</div></section>
'''
share = '''<aside class="amx amx-share" aria-labelledby="ebx-share-h" data-ke-skip><img src="https://cdn.filestackcontent.com/resize=width:800/CgetrNJqR2moKTCD7qp1" alt="" width="800" height="533" loading="lazy" decoding="async"><div><h2 id="ebx-share-h">Planning Coal Country with the grandparents?</h2><p>Send them the departure board, the fares and the check-in rules in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

srcs = [(SITE, 'East Broad Top Railroad official website'), (SITE + 'events/christmas-coal-country/', 'Christmas in Coal Country: dates, fares and accessibility'),
        (SITE + 'ride/northbound-train-ride/', 'Northbound Colgate Grove Excursion'), (SITE + 'ride/southbound-train-excursions/', 'Southbound Pogue Excursion and combo fares'),
        (SITE + 'guided-tours/', 'Guided tours'), (SITE + 'ride/faq/', 'Policies and FAQ'), (SITE + 'ride/discounts/', 'Discounts and deals'),
        (SITE + 'about/equipment/steamlocomotives/', 'Steam locomotive roster'), (SITE + 'about/equipment/gasmotorcars/', 'Gas motorcars (M-1)'),
        ('https://fareharbor.com/embeds/book/eastbroadtop/items/358097/?full-items=yes&amp;flow=no', 'Christmas in Coal Country booking calendar on FareHarbor'),
        ('https://fareharbor.com/embeds/book/eastbroadtop/items/772496/?full-items=yes&amp;flow=no', 'M-1 Centennial Celebration Excursions on FareHarbor'),
        ('https://www.facebook.com/ebtrr', 'East Broad Top Railroad on Facebook'), ('https://www.instagram.com/east_broad_top', 'East Broad Top Railroad on Instagram'),
        ('https://www.youtube.com/channel/UCThIQRcjehBadzUddSeItqg', 'East Broad Top Railroad on YouTube'), ('https://www.tiktok.com/@eastbroadtop', 'East Broad Top Railroad on TikTok'),
        ('https://en.wikipedia.org/wiki/East_Broad_Top_Railroad_and_Coal_Company', 'Wikipedia: East Broad Top Railroad and Coal Company')]
OLD_SRC = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">{t}{NT}</a></li>' for h, t in srcs)
       + '</ul><p>Fares, departures and policies come from the railroad&rsquo;s own pages and its FareHarbor calendar, checked December 8, 2026; history from the railroad&rsquo;s history and roster pages and Wikipedia. The East Broad Top Railroad team reviewed this guide on October 22, 2026.</p></details>')

FAQ = [
("Does the East Broad Top have a Christmas train?", "Yes. Christmas in Coal Country runs Fridays, Saturdays and Sundays from November 27 to December 20, 2026: a one-hour steam train ride from a decorated Orbisonia Station in coaches heated by coal stoves. Santa visits every family with a gift for each child, and every rider gets hot chocolate and a cookie."),
("How much are East Broad Top Railroad tickets?", "Regular northbound or southbound excursions are $25 for adults 13 and up and $15 for children 2 to 12 in a coach, open air car or cinder car, or $30 and $20 in a caboose. Christmas in Coal Country is $28 and $22 in coach, $32 and $26 in the caboose. Children 1 and under ride free on a lap."),
("Are there senior or military discounts at the East Broad Top?", "Yes, with valid ID. The railroad's discounts page lists $1 off for seniors 65 and up and AAA or AARP members, $3 off for active and retired military and veterans, and $2 off for Huntingdon County residents. Discounts cannot be combined, and groups of 20 or more get group rates by phone."),
("What is the East Broad Top Railroad schedule?", "In 2026 regular trains ran May 1 to October 31, Fridays to Sundays, and Wednesdays to Sundays from Memorial Day to Labor Day, leaving at 10:30 am, noon and 1:30 pm with an occasional 3 pm train. Christmas in Coal Country departures run Fridays to Sundays from Black Friday weekend to December 20; the booking calendar shows each date."),
("Which Christmas in Coal Country trains are left?", "As of December 8, 2026: Friday December 11 and 18 at 4, 5:30 and 7 pm; Saturday December 12 and 19 at 11 am, 12:30, 2, 4, 5:30 and 7 pm (December 12 at 4 pm is sold out); Sunday December 13 and 20 at 1, 2:30, 4 and 5:30 pm."),
("How long is the East Broad Top train ride?", "The northbound Colgate Grove trip is a 9-mile round trip of about one hour, the southbound Pogue trip takes 30 to 45 minutes, and Christmas in Coal Country lasts one hour. With a shop tour added, plan at least 2.5 hours at the railroad."),
("Is the East Broad Top a steam train?", "Usually. Friday, Saturday and Sunday trains and special events are scheduled behind a century-old steam engine, No. 16, built by Baldwin in 1916 and back in service since February 1, 2023. Wednesday and Thursday trains use a vintage diesel, and diesel substitutes are labeled on the website."),
("What is East Broad Top No. 15?", "No. 15 is a Baldwin Mikado (2-8-2) built in 1914, one of the six original EBT steam engines still in the Rockhill Furnace roundhouse. It returned to service in September 2005 after a four-year overhaul and last ran in December 2011."),
("Can you tour the East Broad Top machine shop?", "Yes, by guided tour only. The one-hour tour covers the Freight Office, the roundhouse and the belt-driven machine shop for $18 adults and $8 children 2 to 12, and is not recommended under age 8. Extended, Master Mechanic's, Hostling and Archivist's tours go deeper."),
("Can you ride in the locomotive at the East Broad Top?", "Yes, if you are 18 or older. Cab rides on No. 16 run on selected steam days, one rider at a time, round trip from Orbisonia. You need closed-toe shoes and full-length pants, must sign a waiver and climb steep ladder steps, and photos are up to the engineer and conductor."),
("What is the M-1 Centennial on the East Broad Top?", "The M-1 gas-electric motorcar was first tested on December 9, 1926. On December 12 and 13, 2026 the railroad runs M-1 Centennial All-Line Excursions over all its open track, north to Colgate Grove and south toward Pogue, with cocoa and a cookie, for $32 a rider ages 2 and up. It is not a Santa train."),
("Is the East Broad Top Railroad wheelchair accessible?", "Partly. At least one coach on most trains has a hydraulic lift rated to 600 pounds; book the Wheelchair ticket type and call first. Shop tours cross uneven ground but a golf cart shuttle is available on request. Cab rides, the M-1 and the Archivist's Tour are not accessible."),
("Where do you go for the East Broad Top Railroad?", "Orbisonia Station, 421 Meadow Street, Rockhill Furnace, PA 17249, in Huntingdon County. Everyone checks in at the ticket window inside to collect paper tickets with a car and seat number, at least 15 minutes before departure."),
("Can you bring food on the East Broad Top train?", "Yes. Food, drinks and snacks are allowed aboard, but no glass containers and no alcohol. There are no restrooms on the train; use the ones at Orbisonia Station or Colgate Grove, where you can also picnic on a layover from the early trains."),
("Can I get a refund on East Broad Top tickets?", "No. All sales are final, but the full ticket value can be moved to an online gift card credit if you change plans before your trip, with a fee of up to $6 a ticket. Trains run rain, snow or shine."),
("How long is the East Broad Top Railroad line?", "At its peak the EBT had more than 60 miles of track, about 33 of them main line from Mount Union to Robertsdale. Almost all of the main line is still in place; today trains run 4.5 miles north to Colgate Grove and 2.5 miles south toward Pogue."),
("Is the East Broad Top Railroad narrow gauge?", "Yes. Its rails are 3 feet apart instead of the standard 4 feet 8.5 inches. It is the oldest narrow gauge railroad in the United States and the last original narrow gauge common carrier east of the Rocky Mountains."),
("What else is near the East Broad Top Railroad?", "The Rockhill Trolley Museum shares the village and the northbound trains stop briefly beside it. Huntingdon County railroad history exhibits are about 18 miles away, the Everett Railroad about 29 miles, and Altoona's Railroaders Memorial Museum and Horseshoe Curve about 32 miles."),
]
esc = lambda s: s.replace('&', '&amp;').replace("'", '&#x27;')
faq = (f'<h2 id="faq">East Broad Top Railroad: <em>{len(FAQ)} questions before you ride</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Christmas in Coal Country and the M-1'), ('story', 'Switched off in 1956'), ('shops', 'Shop tours'),
    ('video', 'Video'), ('photos', 'Photos'), ('rides', 'Trains and fares'), ('year', 'The year and ticket alerts'), ('kids', 'Which car for which child'),
    ('before', 'Before you go'), ('nearby', 'Nearby rail stops'), ('faq', 'Questions before you ride')]) + '</ol></nav>'
assert 'aria-labelledby="video"' in VIDEO

# ---------- JSON-LD ----------
OLD_LD = re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O)
ld = json.loads(OLD_LD.group(1))
ld['@graph'] = [n for n in ld['@graph'] if n.get('@type') != 'Event']
ST = {"@type": "TrainStation", "name": "Orbisonia Station, East Broad Top Railroad", "address": {"@type": "PostalAddress", "streetAddress": "421 Meadow Street", "addressLocality": "Rockhill Furnace", "addressRegion": "PA", "postalCode": "17249", "addressCountry": "US"}}
def off(p, name, url, av='InStock'): return {"@type": "Offer", "name": name, "price": p, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/" + av}
prov = {"@id": U + "#operator"}
CU = FHB + '358097/'
trips_ld = [
 {"@type": "TouristTrip", "@id": U + "#trip-christmas-in-coal-country", "name": "Christmas in Coal Country 2026", "description": "One-hour steam train ride from Orbisonia Station in coaches heated by coal stoves; Santa visits every family with a gift for each child, hot chocolate and a cookie for every rider. Fridays to Sundays, November 27 to December 20, 2026.", "touristType": ["Families", "Children"], "itinerary": ST, "provider": prov,
  "offers": [off(28, "Adult 13+ coach", CU), off(22, "Child 2 to 12 coach", CU), off(32, "Adult 13+ caboose", CU), off(26, "Child 2 to 12 caboose", CU)]},
 {"@type": "TouristTrip", "@id": U + "#trip-m1-centennial", "name": "M-1 Centennial All-Line Excursion", "description": "About 1 hour 15 minutes aboard the 1926 M-1 gas-electric motorcar over all open EBT track, December 12 and 13, 2026, with cocoa and a cookie. Not a Santa train.", "touristType": ["Railfans", "Families"], "itinerary": ST, "provider": prov,
  "offers": [off(32, "Rider ages 2+", FHB + '772496/')]},
 {"@type": "TouristTrip", "@id": U + "#trip-northbound", "name": "Northbound Colgate Grove Excursion", "description": "Nine-mile, one-hour round trip from Orbisonia Station to Colgate Grove picnic grove, steam on Fridays to Sundays.", "touristType": ["Families", "Railfans"], "itinerary": ST, "provider": prov,
  "offers": [off(25, "Adult 13+ coach, open air or cinder car", SITE + "ride/northbound-train-ride/"), off(15, "Child 2 to 12 coach, open air or cinder car", SITE + "ride/northbound-train-ride/"), off(30, "Adult 13+ caboose", SITE + "ride/northbound-train-ride/"), off(20, "Child 2 to 12 caboose", SITE + "ride/northbound-train-ride/")]},
 {"@type": "TouristTrip", "@id": U + "#trip-southbound", "name": "Southbound Pogue Excursion", "description": "30 to 45 minute, five-mile round trip south toward Pogue on track reopened for passengers.", "touristType": ["Families", "Railfans"], "itinerary": ST, "provider": prov,
  "offers": [off(25, "Adult 13+ coach, open air or cinder car", SITE + "ride/southbound-train-excursions/"), off(15, "Child 2 to 12", SITE + "ride/southbound-train-excursions/")]}]
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if n.get('@id') == U + '#museum':
        n['telephone'] = "+1-814-447-3285"; n['priceRange'] = "$8 to $50"
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Friday"], "opens": "16:00", "closes": "20:00", "validFrom": "2026-12-11", "validThrough": "2026-12-18", "description": "Christmas in Coal Country departures at 4, 5:30 and 7 pm"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Saturday"], "opens": "11:00", "closes": "20:00", "validFrom": "2026-12-12", "validThrough": "2026-12-19", "description": "Christmas in Coal Country, six departures from 11 am to 7 pm"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Sunday"], "opens": "13:00", "closes": "18:30", "validFrom": "2026-12-13", "validThrough": "2026-12-20", "description": "Christmas in Coal Country departures at 1, 2:30, 4 and 5:30 pm"}]
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": "Christmas in Coal Country 2026", "value": "Coach adults $28, children 2 to 12 $22; caboose $32 and $26; under 2 free on a lap"},
                                   {"@type": "PropertyValue", "name": "Regular excursion", "value": "Coach, open air or cinder car adults $25, children $15; caboose $30 and $20"},
                                   {"@type": "PropertyValue", "name": "Guided shop tour", "value": "Adults $18, children 2 to 12 $8"},
                                   {"@type": "PropertyValue", "name": "Track gauge", "value": "3 feet"}]
    if 'WebPage' in ts: n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
    if 'BlogPosting' in ts: n['dateModified'] = '2026-12-08'
    if 'FAQPage' in ts: n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": q, "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": a}} for i, (q, a) in enumerate(FAQ)]
assert any(n.get('@id') == U + '#museum' for n in ld['@graph']) and any(n.get('@id') == U + '#operator' for n in ld['@graph'])
ld['@graph'] += trips_ld
assert not any(n.get('@type') == 'Event' for n in ld['@graph'])
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'
XL = O[OLD_LD.end():]

# ---------- CSS / JS from A&M ----------
FONT = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..100,600..800&amp;display=swap">'
CSS = between(AMB, '<style id="amx-css">', '</style>')
REP = between(AM, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
REP = '\n'.join(l for l in REP.split('\n') if not any(k in l for k in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'rtt-free', 'rtt-book')))
JS = between(AM, '<script id="amx-js">', '</script>')
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
              'NAMES={"coal-country-2027":"Christmas in Coal Country 2027","season-2027":"Regular steam season 2027","easter":"Easter on the Rails","pumpkin":"Pumpkin Patch Express","m1":"M-1 motorcar trips","goes-to-war":"The EBT Goes to War"}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"East Broad Top Railroad: Christmas in Coal Country, steam trains and fares in Rockhill Furnace, PA"'),
             ('"arkansas-missouri"', '"east-broad-top"'), ('"amx-1"', '"amx-ebt-1"'), ('"ar-springdale"', '"pa-ebt"'),
             ('"Arkansas & Missouri Railroad"', '"East Broad Top Railroad"'), ('"Springdale"', '"Rockhill Furnace"'), ('"Arkansas"', '"Pennsylvania"'),
             ('"Pick at least one trip."', '"Choose at least one train."'),
             ('"The trips, cars and fares for the A&M train: "', '"Christmas in Coal Country times, seats and fares for the East Broad Top: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-ebx">
.rtt-post.rtt-post .amx ul.amx-time{list-style:none!important;margin:18px 0 8px!important;padding:0!important;border-left:4px solid var(--pine)}
.rtt-post.rtt-post .amx .amx-time>li{display:grid;grid-template-columns:64px minmax(0,1fr);gap:0 14px;margin:0!important;padding:9px 0 9px 16px!important;border-bottom:1px solid var(--rule)}
.rtt-post.rtt-post .amx .amx-time>li::before,.rtt-post.rtt-post .amx .amx-time>li::marker{content:none!important;display:none!important}
.amx-time b{font:800 23px/1.05 "Archivo",sans-serif!important;font-stretch:66%!important;color:var(--pine);font-variant-numeric:tabular-nums}
.amx-time span{font-size:15.5px;line-height:1.5}
.amx-tbl--times td.amx-tm{font:700 15px/1.9 "Nunito",sans-serif!important;font-stretch:100%!important;white-space:normal!important}
.amx-tbl--times td.amx-tm s{color:#8a7f75;text-decoration-thickness:2px;margin-right:6px}
.rtt-post.rtt-post .amx-tbl--times a.ebx-t{display:inline-block;margin:2px 6px 2px 0;padding:1px 9px;border:1.5px solid var(--red);border-radius:999px;color:var(--red)!important;text-decoration:none!important;white-space:nowrap}
.rtt-post.rtt-post .amx-tbl--times a.ebx-t:hover{background:var(--red);color:#fff!important}
.amx-tbl--times .ebx-none{color:#a99f96;font-weight:600}
.amx-tbl--times table{min-width:0}
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn):not(.ebx-t){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
#people .amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.amx-dos .amx-link,.amx-dos .amx-btn{margin-top:8px}
.rtt-post.rtt-post .amx-only{margin:22px 0 0}
#story .amx-prof svg text{font-size:17px!important}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult amx-page">\n' + toc + KIDCTA + '\n' + xmas + story + shops + VIDEO + PHOTOS + trips + year + kids + before + people + near + share
       + MORE + src + faq
       + '\n\n<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-pennsylvania"><span aria-hidden="true">&larr;</span> All train museums in Pennsylvania</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book', 'Bring Rally', 'barnesandnoble']:
    assert bad not in NEW.replace(LD, ''), bad
mine = xmas + story + shops + trips + year + kids + before + people + share + src + faq
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', mine)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
open(W + 'body.html', 'w').write(NEW)
allv = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
print('words', len(allv.split()), 'bytes', len(NEW), 'faq', len(FAQ))
