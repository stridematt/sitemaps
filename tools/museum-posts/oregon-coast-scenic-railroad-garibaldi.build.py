# Builds the Oregon Coast Scenic Railroad museum post body (Dec 8 2026).
# Inputs: the live post body saved from ?format=json (OLD, for the nearby list and the ld+json graph) and the FareHarbor
# Candy Cane Express calendar (CAL, /api/v1/companies/oregoncoastscenic/items/199564/calendar/2026/12/).
# Output: tools/museum-posts/oregon-coast-scenic-railroad-garibaldi.html
# Every fact comes from oregoncoastscenic.org, its FareHarbor pages or mccloudriverrailroad.com, read Dec 8 2026.
import json, re, sys, html as H
OLD = sys.argv[1] if len(sys.argv) > 1 else '/tmp/ocsr/old/code.html'
CAL = sys.argv[2] if len(sys.argv) > 2 else '/tmp/ocsr/ccx.json'
OUT = sys.argv[3] if len(sys.argv) > 3 else 'tools/museum-posts/oregon-coast-scenic-railroad-garibaldi.html'
SLUG = 'oregon-coast-scenic-railroad-garibaldi'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
AFF = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
FH_ITEM = 'https://fareharbor.com/embeds/book/oregoncoastscenic/items/{}/?' + AFF + '&amp;full-items=yes&amp;flow=no'
FH_DEP = 'https://fareharbor.com/embeds/book/oregoncoastscenic/items/199564/availability/{}/book/?' + AFF + '&amp;full-items=yes&amp;flow=no'
FH_GIFT = FH_ITEM.format(199572)
FH_PASS = FH_ITEM.format(524847)
XP = '/christmas-train-rides/oregon/candy-cane-express-garibaldi'
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
def fh(href, label, key, cls='ocx-btn ocx-btn--go'):
    return f'<a class="{cls}" href="{href}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-ocx-book="{key}">{label}{SR}</a>'
def alert(key, label):
    return f'<button type="button" class="ocx-btn" data-ocx-alert="{key}">{label}</button>'
def ext(href, label):
    return f'<a href="{href}" target="_blank" rel="noopener">{label}{SR}</a>'

head = f'''<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="OR">
<nav class="rtt-mp-crumb" aria-label="Breadcrumb"><ol><li><a href="/train-museums">Train museums</a></li><li><a href="/museums/train-museums-oregon">Oregon</a></li><li><a href="/museums/train-museums-oregon#city-garibaldi">Garibaldi</a></li><li aria-current="page">Oregon Coast Scenic Railroad</li></ol></nav><p class="rtt-post__meta"><span>Garibaldi, Oregon &middot; Updated December 8, 2026 &middot; 14 min read</span></p>'''
lede = '<p class="rtt-post__lede">The Oregon Coast Scenic Railroad is a nonprofit that runs a 1925 logging steam engine and a string of blue passenger cars along Tillamook Bay and the open Pacific, between three small depots in Garibaldi, Rockaway Beach and Wheeler.</p>'

# ---------------------------------------------------------------- the chart
def smooth(pts, closed=False):
    # Catmull-Rom through the points, written as cubic Beziers
    P = pts + ([pts[0], pts[1], pts[2]] if closed else [])
    if not closed: P = [pts[0]] + pts + [pts[-1]]
    d = f'M{P[1][0]} {P[1][1]}'
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f' C{c1[0]:.1f} {c1[1]:.1f} {c2[0]:.1f} {c2[1]:.1f} {p2[0]} {p2[1]}'
    return d
coast = [(236, -10), (240, 60), (246, 116), (282, 108), (332, 98), (380, 102), (406, 122), (396, 146), (352, 156), (300, 152), (260, 150),
         (256, 200), (260, 290), (266, 360), (272, 430), (276, 462), (312, 454), (372, 450), (432, 464), (480, 500), (502, 556), (488, 610),
         (432, 632), (372, 626), (330, 598), (300, 556), (286, 516), (281, 500), (284, 570), (288, 650)]
water = smooth(coast) + ' L-10 650 L-10 -10 Z'
shore = smooth(coast)
river = smooth([(402, 132), (452, 120), (512, 96), (574, 72), (642, 46), (730, 30)])
seg_canyon = smooth([(730, 44), (650, 62), (586, 96), (524, 124), (468, 154), (412, 172), (378, 178)])
seg_rw = smooth([(378, 178), (322, 186), (284, 220), (280, 296)])
seg_gr = smooth([(280, 296), (284, 362), (292, 420), (312, 446)])
seg_tl = smooth([(312, 446), (362, 442), (424, 452), (474, 482), (514, 534), (530, 592), (536, 650)])
def rail(d, color, w=5, cls=''):
    return (f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{w}" stroke-linecap="round"{cls}/>'
            f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{w + 9}" stroke-dasharray="2 11" opacity=".85"/>')
def dep(x, y, lift=False):
    return f'<circle cx="{x}" cy="{y}" r="10" fill="#fff" stroke="#11303a" stroke-width="3.5"/>' + (f'<circle cx="{x}" cy="{y}" r="4.2" fill="#11303a"/>' if lift else '')
chart_svg = f'''<svg class="ocx-chart__svg" viewBox="0 0 720 640" role="img" aria-labelledby="ocx-chart-t ocx-chart-d">
<title id="ocx-chart-t">Route map of the Oregon Coast Scenic Railroad, Tillamook Bay to Nehalem Bay</title>
<desc id="ocx-chart-d">A sketch map, north at the top. The track leaves Garibaldi on the north shore of Tillamook Bay and runs north along the Pacific to Rockaway Beach, about 30 minutes by train. It carries on north to Wheeler on Nehalem Bay, 45 to 50 minutes more, then turns east up the Nehalem River toward the Salmonberry canyon, where only special trains go. South of Garibaldi the line continues around the bay to the railroad's shops in Tillamook. Garibaldi is the only depot with a wheelchair lift.</desc>
<defs><clipPath id="ocx-w"><path d="{water}"/></clipPath>
<pattern id="ocx-hatch" width="14" height="7" patternUnits="userSpaceOnUse"><path d="M0 3.5 Q3.5 1 7 3.5 T14 3.5" fill="none" stroke="#9fc3c9" stroke-width="1"/></pattern></defs>
<rect width="720" height="640" fill="#ebe2c3"/>
<path d="{water}" fill="#f6f8f4"/>
<g clip-path="url(#ocx-w)"><path d="{shore}" fill="none" stroke="#dcebec" stroke-width="96"/><path d="{shore}" fill="none" stroke="#bcd9dd" stroke-width="44"/><path d="{shore}" fill="none" stroke="#7fb0ba" stroke-width="58" stroke-dasharray="1 7" opacity=".55"/><rect x="0" y="180" width="200" height="300" fill="url(#ocx-hatch)" opacity=".7"/></g>
<path d="{shore}" fill="none" stroke="#11303a" stroke-width="1.6"/>
<path d="{river}" fill="none" stroke="#7fb0ba" stroke-width="5" stroke-linecap="round"/>
<path d="{seg_canyon}" fill="none" stroke="#11303a" stroke-width="2.5" stroke-dasharray="7 6"/>
<path d="{seg_tl}" fill="none" stroke="#11303a" stroke-width="2.5" stroke-dasharray="7 6"/>
{rail(seg_rw, "#2f5245")}{rail(seg_gr, "#235d72")}
{dep(378, 178)}{dep(280, 296)}{dep(312, 446, True)}
<g class="ocx-t-town"><text x="396" y="206">Wheeler</text><text x="300" y="302">Rockaway Beach</text><text x="330" y="424">Garibaldi</text><text x="546" y="628">Tillamook</text></g>
<g class="ocx-t-note"><text x="302" y="244">45 to 50 min</text><text x="306" y="372">30 min</text><text x="552" y="604">to the shops</text><text x="548" y="140">to Salmonberry,</text><text x="548" y="160">special trains only</text></g>
<g class="ocx-t-water"><text x="40" y="330" class="ocx-t-big">Pacific</text><text x="40" y="366" class="ocx-t-big">Ocean</text><text x="352" y="560">Tillamook Bay</text><text x="286" y="134" class="ocx-t-sm">Nehalem Bay</text><text x="560" y="60" transform="rotate(-21 560 60)" class="ocx-t-sm">Nehalem River</text></g>
<text x="470" y="330" class="ocx-t-range">Coast Range</text>
<g transform="translate(70 70)" class="ocx-north"><circle r="28" fill="none" stroke="#11303a" stroke-width="1.4"/><path d="M0 -24 L7 6 L0 0 L-7 6 Z" fill="#11303a"/><text y="-34" text-anchor="middle">N</text></g>
<text x="24" y="622" class="ocx-t-sm ocx-t-roman">Sketch, not to scale</text>
</svg>'''
chart = f'''<section class="ocx ocx-chart" id="route-map" aria-labelledby="ocx-chart-h"><h2 id="ocx-chart-h">The route map: Tillamook Bay to Nehalem Bay</h2>
<p>Every regular train on this railroad uses some part of one stretch of coast. The trick to choosing a ride is knowing which part. Garibaldi to Rockaway Beach hugs the mouth of Tillamook Bay and then the open ocean. Rockaway Beach to Wheeler runs through coastal forest and along the estuaries of Nehalem Bay. In all, the railroad has over 30 miles of active track.</p>
<figure class="ocx-chart__fig">{chart_svg}<figcaption><ul class="ocx-key" role="list"><li><i class="ocx-sw ocx-sw--gr" aria-hidden="true"></i><span><b>Garibaldi to Rockaway Beach</b>, 30 minutes each way: the Coastal Excursion, the Candy Cane Express and most holiday trains.</span></li><li><i class="ocx-sw ocx-sw--rw" aria-hidden="true"></i><span><b>Rockaway Beach to Wheeler</b>, 45 to 50 minutes each way: Spring Splendor and Fall Splendor.</span></li><li><i class="ocx-sw ocx-sw--both" aria-hidden="true"></i><span><b>Both together</b>, Garibaldi to Wheeler: the Wheeler Limited and the grown-up evening trains.</span></li><li><i class="ocx-sw ocx-sw--lift" aria-hidden="true"></i><span>A depot with a wheelchair lift. Only Garibaldi has one.</span></li></ul></figcaption></figure></section>'''

# ---------------------------------------------------------------- the Christmas tide table
rows = json.load(open(CAL))
by = {}
for d, pk, t, hl, cap, so in rows: by.setdefault(d, []).append((t, pk, 'Peak' in hl, so))
import datetime
def hm(t):
    h, m = map(int, t.split(':')); s = 'pm' if h >= 12 else 'am'; h = h - 12 if h > 12 else h
    return f'{h}:{m:02d} {s}' if m else f'{h} {s}'
trs = ''
for d in sorted(by):
    dt = datetime.date.fromisoformat(d)
    cells = ''.join(
        f'<a class="ocx-dep{" is-peak" if pk_ else ""}" href="{FH_DEP.format(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-ocx-book="candy-cane">{hm(t)}<span class="rtt-sr">, {"peak" if pk_ else "regular"} price, book (opens in a new tab)</span></a>'
        for t, pk, pk_, so in sorted(by[d]))
    trs += f'<tr data-d="{d}"><th scope="row"><b>{dt.strftime("%a")}</b><span>{dt.strftime("%b")} {dt.day}</span></th><td>{cells}</td></tr>'
ndep = len(rows)
xmas = f'''<section class="ocx ocx-xmas" id="candy-cane-schedule" aria-labelledby="ocx-xmas-h"><h2 id="ocx-xmas-h">Candy Cane Express departures, read like a tide table</h2>
<p>On a coast where people plan their day around the tide, here is the Christmas train laid out the same way: every departure still on sale, by day. Each time opens that exact train in the railroad&rsquo;s FareHarbor checkout, where you pick a car and seats from the seat map.</p>
<div class="ocx-tide"><table><caption class="rtt-sr">Candy Cane Express departures from Garibaldi still on sale, December 2026</caption><thead><tr><th scope="col">Day</th><th scope="col">Departs Garibaldi</th></tr></thead><tbody>{trs}</tbody></table>
<p class="ocx-tide__key"><span class="ocx-dep is-peak" aria-hidden="true">4 pm</span> peak price <span class="ocx-dep" aria-hidden="true">5 pm</span> regular price</p></div>
<p class="ocx-tide__gone" hidden>The 2026 Candy Cane Express has finished. {alert("candy-cane-2027", "Email me when 2027 seats open")}</p>
<div class="ocx-fare2"><div><h3>Indoor cars</h3><p><b>$42</b> ages 13 and up, <b>$32</b> ages 3 to 12</p><p class="ocx-peak">Peak trains $48 and $38</p></div><div><h3>Covered outdoor car</h3><p><b>$33</b> ages 13 and up, <b>$23</b> ages 3 to 12</p><p class="ocx-peak">Peak trains $37 and $27. Dogs ride here.</p></div><div><h3>The caboose</h3><p><b>$500</b> for up to 10 people</p><p class="ocx-peak">Peak trains $600. Private Santa visit.</p></div></div>
<p>Children 2 and under ride free on a lap, booked with an adult. Every ticket brings cocoa and locally baked cookies to your seat, paper to write a letter to Santa, a visit and a candy cane from Santa himself, a live musician playing Christmas songs and a small gift shop on board. It is a straight hour out to Rockaway Beach and back, with no stop at the far end. The full guide, with seat tips and photos, is on our <a href="{XP}">Candy Cane Express page</a>.</p>
<p class="ocx-src">{ndep} departures on sale when we read the railroad&rsquo;s FareHarbor calendar on December 8, 2026. Tickets are sold by the railroad through FareHarbor; Rally may earn a commission, at no cost to you.</p></section>'''

# ---------------------------------------------------------------- the rides
def strip(a, b, color):
    X = {'G': 18, 'R': 110, 'W': 202}
    seg = f'<path d="M{X[a]} 14H{X[b]}" stroke="{color}" stroke-width="7" stroke-linecap="round"/>'
    dots = ''.join(f'<circle cx="{x}" cy="14" r="6" fill="#fff" stroke="#11303a" stroke-width="2.5"/>' for x in X.values())
    lab = ''.join(f'<text x="{x}" y="38" text-anchor="middle">{n}</text>' for n, x in (('Garibaldi', 18), ('Rockaway', 110), ('Wheeler', 202)))
    return f'<svg class="ocx-strip" viewBox="-14 0 248 44" aria-hidden="true"><path d="M18 14H202" stroke="#b9c8c8" stroke-width="3"/>{seg}{dots}{lab}</svg>'
leg = lambda key, a, b, color, h, sub, body, acts: f'<li class="ocx-leg" id="{key}">{strip(a, b, color)}<div><h3>{h}</h3><p class="ocx-leg__k">{sub}</p>{body}<div class="ocx-acts">{acts}</div></div></li>'
rides = f'''<section class="ocx" id="rides" aria-labelledby="ocx-rides-h"><h2 id="ocx-rides-h">Every train they run, by stretch of track</h2>
<p>The 2027 season is not on sale yet; the railroad says tickets are coming soon. What follows is how each train ran in 2026, which is the best guide to next year. Tap an email button and we will tell you the day tickets open.</p>
<ol class="ocx-legs" role="list">
{leg("coastal-excursion", "G", "R", "#235d72", "Oregon Coastal Excursion", "Garibaldi or Rockaway Beach, 30 minutes each way, at least 30 minutes ashore", f"<p>The railroad&rsquo;s signature trip and its most popular. You board at either end, ride half an hour along the bay mouth and the ocean, get off, and come back on the train of your choice. The minimum layover is 30 minutes, but you can book a later return and make a beach afternoon of it in Rockaway Beach, or lunch in Garibaldi.</p><p>One booking quirk catches people out: you book the outbound ride, then, before paying, tap the banner to book your return trip. The return costs nothing extra, but it is required. In summer the 100-year-old steam engine No. 25 usually pulls this train; in spring it is one of the vintage diesels.</p>", alert("coastal-excursion", "Email me when 2027 tickets open"))}
{leg("splendor", "R", "W", "#2f5245", "Spring Splendor and Fall Splendor", "From Rockaway Beach to Wheeler and back, about 2.5 hours with 45 minutes in Wheeler", f"<p>The longer, quieter run, north past the beach towns and then inland along Nehalem Bay with the Coast Range ahead. In Wheeler you have about 45 minutes to shop or grab a bite, then ride back. In 2026 Spring Splendor ran April 18 to May 17, and Fall Splendor October 2 to November 15, with steam on most fall weekends through November 1 and diesel after that.</p><p>These trains board at Rockaway Beach, which has no wheelchair lift yet. The railroad has a Travel Oregon grant to add lifts at Rockaway Beach and Wheeler; call before you book if you need one.</p>", alert("splendor", "Email me when Splendor dates open"))}
{leg("wheeler-limited", "G", "W", "#11303a", "Wheeler Limited", "Summer evenings: 4 hours from Garibaldi or 2.5 hours from Rockaway Beach, with an hour in Wheeler", f"<p>New in 2026, and the only regular way to ride the whole line. Engine No. 25 pulls it in the late afternoon light, Wheeler&rsquo;s shops and restaurants stay open late for the hour-long stop, and the ride back runs right through golden hour. Garibaldi riders see Tillamook Bay too; Rockaway Beach riders save time and money.</p>", alert("wheeler-limited", "Email me about the 2027 Wheeler Limited"))}
</ol>
<h3 class="ocx-h3">Short holiday trains, best with little kids</h3>
<ul class="ocx-rows" role="list">
<li><b>Candy Cane Express</b><span>About an hour from Garibaldi to Rockaway Beach and back, late November to December 23. Cocoa, cookies, Santa and carols. <a href="#candy-cane-schedule">Departures above</a>.</span></li>
<li><b>Halloween Coast Train</b><span>An hour behind the steam engine from Rockaway Beach toward Garibaldi and back. Children in costume trick or treat as they board, every child ticket comes with a gift bag, and everyone gets apple cider. No wheelchair lift at Rockaway Beach.</span></li>
<li><b>Easter Eggstravaganza</b><span>An hour with the Easter Bunny hopping between cars, and a giant egg of toys and candy for each child. Wheelchair accessible from Garibaldi.</span></li>
<li><b>Rockaway Beach Tree Lighting Train</b><span>A decorated steam train from Garibaldi at 5:30 pm to the town tree lighting, back by 7:30 pm, so you skip the parking. No cocoa or cookies on this one. It ran November 27 in 2026.</span></li>
<li><b>Fourth of July Fireworks Spectacular</b><span>About three hours: from Garibaldi to Rockaway Beach for the fireworks, which you can watch from the train or on the ground. Head back when the five-minute whistle sounds. The railroad says it sells out every year and pulls every car it has.</span></li>
<li><b>Garibaldi Days Parade Shuttle</b><span>A shuttle train to the Garibaldi Days parade, so you can skip the traffic.</span></li>
</ul>
<div class="ocx-acts">{alert("holiday", "Email me when holiday trains open")}</div>
<h3 class="ocx-h3">For grown-ups, 21 and over</h3>
<ul class="ocx-rows" role="list">
<li><b>Moonlight Excursion</b><span>About three hours from Garibaldi to Wheeler at sunset and back in the dark. Two drink tickets for Pelican Brewing beer or Nehalem Bay Winery wine, and a cupcake at the halfway point. From $57.</span></li>
<li><b>St. Patrick&rsquo;s Pub Train</b><span>Saturday, March 13, 2027, 5:30 to 7:30 pm from Rockaway Beach, steam powered, with live Irish folk music and two drink tickets. From $67; tickets are not on sale yet.</span></li>
<li><b>Oktoberfest Excursion</b><span>An evening steam train from Garibaldi toward Wheeler with an accordionist, local beer or wine, and a homemade pretzel or German chocolate cupcake.</span></li>
</ul>
<div class="ocx-acts">{alert("adult", "Email me about the St. Patrick&rsquo;s train")}</div>
<h3 class="ocx-h3">Ride up front, or have a car to yourselves</h3>
<p><b>Locomotive cab rides</b> put you in the cab with the engineer on select days, steam or diesel. Riders 10 to 18 must come with an adult, and under 10 is not allowed. <b>The bay window caboose</b>, once used on freight trains, rents to a group of up to 10. It has no restroom, is not wheelchair accessible and is closed off from the rest of the train while moving. Groups of 20 or more get 10% off their whole order, and whole passenger cars, which hold 40 to 90 people, can be chartered by calling the office. In May, School Days bring classes out for a steam ride and a talk from an engineer.</p></section>'''

fares = '''<section class="ocx" id="fares" aria-labelledby="ocx-fares-h"><h2 id="ocx-fares-h">What a seat cost in 2026</h2>
<div class="ocx-tbl"><table><caption class="rtt-sr">Oregon Coast Scenic Railroad fares as posted for 2026, per person, round trip</caption><thead><tr><th scope="col">Train</th><th scope="col">Adult</th><th scope="col">Child</th><th scope="col">Senior, veteran, first responder</th></tr></thead><tbody>
<tr><th scope="row">Coastal Excursion<small>adults 13 to 64, children 2 to 12, seniors 65+</small></th><td>$36</td><td>$27</td><td>$32</td></tr>
<tr><th scope="row">Fall Splendor<small>same ages</small></th><td>$36</td><td>$27</td><td>$32</td></tr>
<tr><th scope="row">Spring Splendor<small>same ages</small></th><td>$33.92</td><td>$25.44</td><td>$28.62</td></tr>
<tr><th scope="row">Wheeler Limited from Garibaldi<small>seniors 55+</small></th><td>$44</td><td>$35</td><td>$40</td></tr>
<tr><th scope="row">Wheeler Limited from Rockaway Beach<small>adults 13 to 54, children 3 to 12, seniors 55+</small></th><td>$37</td><td>$29</td><td>$33</td></tr>
<tr><th scope="row">Candy Cane Express, indoor<small>adults 13+, children 3 to 12; peak trains in brackets</small></th><td>$42 ($48)</td><td>$32 ($38)</td><td>Adult fare</td></tr>
<tr><th scope="row">Candy Cane Express, covered outdoor car</th><td>$33 ($37)</td><td>$23 ($27)</td><td>Adult fare</td></tr>
</tbody></table></div>
<p>Infants ride free on regular excursions if they are under 2, and on the Candy Cane Express at 2 and under, booked with an adult. The excursion pages say their prices include processing fees. Caboose rentals were $410 on the Coastal Excursion and Fall Splendor, $477 on the Wheeler Limited and $500 to $600 at Christmas. Steam cab rides ran $150 to $159 and diesel cab rides $120 to $126 on regular trips, and the Wheeler Limited cab ride from Garibaldi was $265.</p>
<p class="ocx-src">Fares as listed on oregoncoastscenic.org and its FareHarbor pages, checked December 8, 2026. 2027 fares were not posted yet.</p></section>'''

cars = f'''<section class="ocx" id="cars" aria-labelledby="ocx-cars-h"><h2 id="ocx-cars-h">Inside, outside or open to the sky</h2>
<p>On the coast the right car matters more than the right train. You choose the car when you book, and on busy trains the railroad cannot move you on the day, so decide with the forecast in mind. The outdoor cars are where you hear the engine and smell the salt air; they are also where the rain finds you.</p>
<div class="ocx-tbl ocx-cars"><table><caption class="rtt-sr">The railroad&rsquo;s passenger cars compared</caption><thead><tr><th scope="col">Car</th><th scope="col">Roof</th><th scope="col">Windows</th><th scope="col">Dogs</th><th scope="col">What it is</th></tr></thead><tbody>
<tr><th scope="row">Wilson River coach</th><td>Yes</td><td>Slide open</td><td>No</td><td>A 1920s passenger car with cushioned seats</td></tr>
<tr><th scope="row">Neahkahnie table car</th><td>Yes</td><td>Slide open</td><td>No</td><td>A 1910 dining car with two and four seat tables</td></tr>
<tr><th scope="row">1950s table cars</th><td>Yes</td><td>Fixed picture windows</td><td>No</td><td>Dining cars with tables, added when the other cars fill and used at Christmas</td></tr>
<tr><th scope="row">Covered open car</th><td>Yes</td><td>None</td><td>Yes</td><td>Bench seats under a roof, open at the sides</td></tr>
<tr><th scope="row">Open top car</th><td>No</td><td>None</td><td>Yes</td><td>Bench seats in the open air</td></tr>
<tr><th scope="row">Bay window caboose</th><td>Yes</td><td>Yes</td><td>No</td><td>A private car for up to 10, booked at least 24 hours ahead</td></tr>
</tbody></table></div>
<p>Dogs and other small pets such as cats may ride only in the outdoor cars; only task-trained service animals go in the indoor cars. The railroad&rsquo;s advice for the open cars is short: bundle up.</p></section>'''

engine = '''<section class="ocx ocx-25" id="engine-25" aria-labelledby="ocx-25-h"><h2 id="ocx-25-h">No. 25, a logging engine that turned 100</h2>
<div class="ocx-25__spec"><p class="ocx-25__num" aria-hidden="true">25</p><dl><div><dt>Built</dt><dd>September 1925, by Alco</dd></div><div><dt>Type</dt><dd>2-6-2, called a Prairie</dd></div><div><dt>Driving wheels</dt><dd>46 inches</dd></div><div><dt>Weight</dt><dd>144,000 pounds</dd></div></dl></div>
<p>The engine at the front of most steam trips here was the last new steam locomotive the McCloud River Railroad bought, for its lumber line in Northern California. It spent about thirty years hauling logs out of the woods, carrying fire pumps and firefighting tools on its tender, before it became the best-known engine the McCloud ever owned, the one rail fans came to ride behind.</p>
<ol class="ocx-log" role="list">
<li><b>1925</b><span>Delivered new to the McCloud River Railroad and put to work in logging service.</span></li>
<li><b>1953</b><span>Pulls its first rail fan excursion, three cabooses of riders out to Pondosa and back.</span></li>
<li><b>1955</b><span>Painted up to lead the Golden Spike excursion marking the line&rsquo;s new extension to Burney, then sent straight back to the woods.</span></li>
<li><b>1962 to 1975</b><span>Its first long run as an excursion engine.</span></li>
<li><b>1982 to 1986</b><span>Excursions again, in a partnership with the Great Western Railway Museum.</span></li>
<li><b>1997 to 2001</b><span>Back once more, with a last few trips in November 2008.</span></li>
<li><b>2012</b><span>Running on the Oregon Coast Scenic Railroad out of Garibaldi.</span></li>
<li><b>2025</b><span>Turns 100 in September, still pulling trains along Tillamook Bay.</span></li>
</ol>
<p>The railroad notes that, with equipment this old, the locomotive on any given day can change without notice. If steam matters to your family, check the dates listed on each excursion&rsquo;s page, and know that the Christmas and Halloween trains are billed as steam.</p></section>'''

story = '''<section class="ocx" id="story" aria-labelledby="ocx-story-h"><h2 id="ocx-story-h">A logging railroad museum that moves</h2>
<p>Most railroad museums keep their engines behind a rope. The Oregon Coast Scenic Railroad is a 501(c)(3) nonprofit whose stated mission is to educate about, preserve and restore the logging railroad heritage of the Pacific Northwest, and its way of doing that is to find rare logging equipment before it is lost, repair it and run it where you can ride behind it. Car hosts narrate as you go, about the history of the coast, its wildlife and why conservation matters here. Day to day, it runs on volunteers.</p>
<p>The rails are Tillamook County&rsquo;s old railroad line, once the Southern Pacific&rsquo;s Tillamook Branch. In steam days the branch was hard work: past Wheeler it climbs the Salmonberry River canyon, and at Salmonberry, mile post 815.7, the Southern Pacific kept helper engines to shove trains over the Coast Range. The railroad has been reopening track up that canyon and has run steam there again for special trains.</p>
<p>One bridge on that stretch is older than the branch itself. The second crossing of the Nehalem River was built in 1896 by the Phoenix Bridge Company for the Central Pacific, the western half of the first transcontinental railroad, as a bridge over the Truckee River at Verdi, California. When heavier trains outgrew it, the Southern Pacific moved it here in 1930.</p>
<p>The collection grew when the railroad bought the engines of Fred Kepner, who was born December 20, 1947, founded the Great Western Railroad Museum in the late 1970s and saved more than a dozen steam locomotives. Some went on to new homes. The ones that stayed form the Kepner Memorial Collection, kept at the railroad&rsquo;s shops in Garibaldi and Tillamook. The railroad is also raising money for a second wheelchair lift, to go with the one in Garibaldi.</p></section>'''

kids = '''<section class="ocx" id="kids" aria-labelledby="ocx-kids-h"><h2 id="ocx-kids-h">Matching the train to the kid</h2>
<dl class="ocx-age"><div><dt>Toddlers and preschoolers</dt><dd>An hour is plenty. The Candy Cane Express, the Halloween Coast Train and the Easter train are all about an hour with no stop, and something happens every few minutes: cocoa, a costume parade, Santa or the Bunny.</dd></div><div><dt>Ages 4 to 8</dt><dd>The Coastal Excursion. Thirty minutes on the train, then off at Rockaway Beach for the sand, then thirty minutes back. Book a later return if you want a real beach stop.</dd></div><div><dt>8 and up</dt><dd>Fall or Spring Splendor, or the Wheeler Limited. Longer rides, a new town at the far end, and for a train-mad kid of 10 or more, a cab ride with the engineer.</dd></div></dl>
<p>Children 2 and under ride on a lap for free, but still need a ticket booked with an adult. The historic cars have restrooms on board, though they are not wheelchair accessible, and the caboose has none.</p></section>'''

depots = '''<section class="ocx" id="depots" aria-labelledby="ocx-dep-h"><h2 id="ocx-dep-h">The three depots, and the day itself</h2>
<div class="ocx-depots">
<div><h3>Garibaldi</h3><p>306 American Avenue, Garibaldi, OR 97118, on the southbound side of Highway 101 across from the Dairy Queen and next to Lumberman&rsquo;s Park. The main depot and the only one with a wheelchair lift. Check in at the yellow depot shed; the agent sends you to a numbered boarding gate for your car.</p><p><a href="https://goo.gl/maps/uJJBYPodaXN2" target="_blank" rel="noopener">Garibaldi depot on the map<span class="rtt-sr"> (opens in a new tab)</span></a></p></div>
<div><h3>Rockaway Beach</h3><p>Beside the red Visitor Information caboose on Highway 101. Boarding point for the Splendor trains, the Halloween train and the St. Patrick&rsquo;s train. No wheelchair lift, for boarding or for getting off on a layover.</p><p><a href="https://goo.gl/maps/g8MhbNvEELF2" target="_blank" rel="noopener">Rockaway Beach depot on the map<span class="rtt-sr"> (opens in a new tab)</span></a></p></div>
<div><h3>Wheeler</h3><p>On the Nehalem Bay side of Highway 101, across from the Old Wheeler Hotel. The layover stop for the Splendor trains and the Wheeler Limited. No wheelchair lift.</p><p><a href="https://goo.gl/maps/vB4vnFJyWku92hKR8" target="_blank" rel="noopener">Wheeler depot on the map<span class="rtt-sr"> (opens in a new tab)</span></a></p></div></div>
<ul class="ocx-dos" role="list">
<li><b>Be there 30 minutes early.</b> Trains leave on time, boarding starts 15 to 20 minutes before, and late riders can lose their seats.</li>
<li><b>Dress for the outside car you booked.</b> Rain is frequent on this coast, and seats cannot be switched on the day.</li>
<li><b>Need the lift?</b> Board at Garibaldi, arrive 30 minutes early and note it in the booking comments. Wheelchairs must be 28 inches wide or less to fit the historic cars.</li>
<li><b>Sitting with friends on another booking?</b> Pick seats in the same car from the seat map and put their name in the comments.</li>
<li><b>Tickets are non-refundable.</b> The railroad will move you to another date of the same train or give you a gift code for what you paid.</li>
<li><b>Call or write with questions.</b> The office is open Monday to Friday, 10 am to 4 pm in winter and 9 am to 4 pm in summer, at <a href="tel:+15038427972">(503) 842-7972</a> or <a href="mailto:info@oregoncoastscenic.org">info@oregoncoastscenic.org</a>.</li>
</ul></section>'''

alerts = '''<section class="ocx ocx-alerts" aria-labelledby="ocx-alert-h"><form class="ocx-alert" id="ticket-alerts" novalidate aria-labelledby="ocx-alert-h"><h2 id="ocx-alert-h">Hear the day 2027 tickets open</h2><p>The railroad says 2027 tickets are coming soon, and its Fourth of July train sells out every year. Pick the trains you would ride and we will send one email when tickets go on sale.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>
<label><input type="checkbox" name="s" value="coastal-excursion" checked><span>Coastal Excursion</span></label>
<label><input type="checkbox" name="s" value="splendor"><span>Spring and Fall Splendor</span></label>
<label><input type="checkbox" name="s" value="wheeler-limited"><span>Wheeler Limited</span></label>
<label><input type="checkbox" name="s" value="holiday"><span>Halloween, Easter and Fourth of July</span></label>
<label><input type="checkbox" name="s" value="adult"><span>St. Patrick&rsquo;s and other 21+ trains</span></label>
<label><input type="checkbox" name="s" value="candy-cane-2027"><span>Candy Cane Express 2027</span></label></fieldset>
<div class="ocx-alert__row"><label class="rtt-sr" for="ocx-email">Your email</label><input id="ocx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="ocx-btn ocx-btn--go"><span>Send me the dates</span></button></div>
<p class="ocx-alert__err" role="alert"></p><p class="ocx-alert__fine">Free, from Rally Takes the Train, not the railroad. Unsubscribe anytime. <a href="/privacy">Privacy policy</a></p><p class="ocx-alert__ok" role="status" hidden></p></form></section>'''

passes = f'''<section class="ocx" id="passes" aria-labelledby="ocx-pass-h"><h2 id="ocx-pass-h">Coming back often? The season pass and gift cards</h2>
<p>A season pass gives unlimited rides for a year from the day you buy it on the regular excursions: Spring Break, Spring Splendor, the Coastal Excursion and Fall Splendor, though not the special event trains. It comes as an individual pass, an individual plus one guest, or a family pass for 2 adults and up to 4 children. You book each ride online with your pass code, one ride a day when there is space, and passholders get 10% off merchandise. Digital gift cards work on any train, regular or special, which makes them an easy present when you do not know the date yet.</p>
<div class="ocx-acts">{fh(FH_PASS, "Season pass options", "season-pass", "ocx-btn")}{fh(FH_GIFT, "Buy a gift card", "gift-card", "ocx-btn")}</div></section>'''

FAQ = [
 ("Where is the Oregon Coast Scenic Railroad depot in Rockaway Beach?", "Beside the red Visitor Information caboose on Highway 101 in Rockaway Beach. The main depot is in Garibaldi at 306 American Avenue, across Highway 101 from the Dairy Queen. A third depot is in Wheeler, across from the Old Wheeler Hotel. Only Garibaldi has a wheelchair lift."),
 ("What is the Garibaldi to Rockaway Beach train schedule?", "The Coastal Excursion takes 30 minutes each way, with at least 30 minutes in the other town and later returns you can choose. Its 2027 dates were not posted when we checked on December 8, 2026. At Christmas, the Candy Cane Express leaves Garibaldi at times between noon and 6 pm on its December dates; the full list is in the departures table on this page."),
 ("How much are Oregon Coast Scenic Railroad tickets?", "In 2026 the Coastal Excursion and Fall Splendor were $36 for adults, $27 for children 2 to 12 and $32 for seniors 65 and up, veterans and first responders. The Candy Cane Express is $42 adult and $32 child in the indoor cars, or $33 and $23 in the covered outdoor car, a few dollars more on peak trains. Infants ride free on a lap."),
 ("Is there an Oregon Coast Scenic Railroad promo code?", "We did not find a public promo code. The railroad&rsquo;s own discounts are lower fares for seniors, veterans and first responders on regular excursions, 10% off for groups of 20 or more, and a season pass with unlimited regular rides for a year."),
 ("Is there a train ride in Tillamook?", "The trains board in Garibaldi, on the north shore of Tillamook Bay, and in Rockaway Beach, a short drive north of Tillamook. The railroad&rsquo;s shops are in Garibaldi and Tillamook, but the passenger trains do not start in Tillamook."),
 ("When does the Candy Cane Express run in 2026?", "From November 27 to December 23, 2026. On December 8 the trains still on sale ran December 11 to 13 and 18 to 23. Our <a href=\"/christmas-train-rides/oregon/candy-cane-express-garibaldi\">Candy Cane Express page</a> has seat tips and the full guide."),
 ("Is the Oregon Coast Scenic Railroad a steam train?", "Often. McCloud River Railroad No. 25, a 1925 steam engine, usually pulls the summer trains, the Wheeler Limited and the Christmas and Halloween trains. Spring trains and some fall weekends use a vintage diesel, and the railroad can change the engine without notice."),
 ("Can dogs ride the Oregon Coast Scenic Railroad?", "Yes, dogs and other small pets can ride in the outdoor cars, the covered open car and the open top car. Only task-trained service animals are allowed in the indoor cars."),
 ("Can you get off the train at Rockaway Beach?", "On the Coastal Excursion, yes: you get at least 30 minutes in Rockaway Beach and can book a later train back. On the Candy Cane Express, no: it turns around at Rockaway Beach and comes straight back to Garibaldi."),
 ("Can I get a refund on Oregon Coast Scenic Railroad tickets?", "Tickets are non-refundable. The railroad will rebook you on another date of the same excursion or give you a gift code for what you paid. On the Candy Cane Express, moving from a regular to a peak train costs the difference."),
]
strip_tags = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = '<h2 id="faq">Oregon Coast Scenic Railroad: <em>10 questions riders ask</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i + 1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'

toc = '<nav class="rtt-post__toc ocx-toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
 ("route-map", "Route map"), ("candy-cane-schedule", "Candy Cane Express departures"), ("rides", "Every train, by stretch of track"), ("fares", "2026 fares"),
 ("cars", "Choosing a car"), ("engine-25", "Engine No. 25"), ("story", "The railroad&rsquo;s story"), ("kids", "Which train for which kid"),
 ("depots", "Depots and tips"), ("ticket-alerts", "2027 ticket alerts"), ("nearby", "Nearby"), ("faq", "10 questions riders ask")]) + '</ol></nav>'

OLDS = open(OLD).read()
near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', OLDS).group(0)
near = re.sub(r'(<h2 id="nearby">)[\s\S]*?(<ul class="rtt-mp-near")', r'\1Nearby rail stops</h2><p>The Port of Tillamook Bay Railroad historic collection is about 8 miles away, and the Astoria Riverfront Trolley about 44 miles up the coast, an easy pairing for a weekend on the north coast.</p>\2', near)

src = '<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(f'<li>{ext(h, t)}</li>' for h, t in [
 ("https://oregoncoastscenic.org/train-rides/", "Oregon Coast Scenic Railroad: train rides and depots"),
 ("https://oregoncoastscenic.org/train-rides/oregon-coast-excursion/", "Oregon Coastal Excursion"),
 ("https://oregoncoastscenic.org/train-rides/fall-splendor-excursion/", "Fall Splendor Excursion"),
 ("https://oregoncoastscenic.org/train-rides/spring-splendor-excursion/", "Spring Splendor Excursion"),
 ("https://oregoncoastscenic.org/train-rides/wheelerlimited/", "Wheeler Limited Excursion"),
 ("https://oregoncoastscenic.org/train-rides/candy-cane-express/", "Candy Cane Express"),
 ("https://oregoncoastscenic.org/groups-charters/", "Groups and charters"),
 ("https://oregoncoastscenic.org/about/", "About the railroad"),
 ("https://oregoncoastscenic.org/kepner-memorial-collection/", "Kepner Memorial Collection"),
 ("https://oregoncoastscenic.org/former-central-pacific-bridge-still-sees-steam-on-ocsr/", "Former Central Pacific bridge still sees steam"),
 ("https://oregoncoastscenic.org/contact/", "Office hours"),
 ("https://fareharbor.com/embeds/book/oregoncoastscenic/items/", "The railroad&rsquo;s FareHarbor ticket pages and calendar"),
 ("http://mccloudriverrailroad.com/LocomotiveRoster/MR25.htm", "McCloud River Railroad locomotive roster: No. 25")]) + '</ul><p>Trains, fares, schedules and policies checked December 8, 2026.</p></details>'

share = '''<aside class="ocx ocx-share" aria-labelledby="ocx-share-h" data-ke-skip><h2 id="ocx-share-h">Planning a coast weekend with someone?</h2><p>Send them the route map, the trains and the fares in one link.</p><div class="ocx-share__b"><button type="button" class="ocx-btn ocx-btn--go" data-ocx-share="native" hidden>Share</button><button type="button" class="ocx-btn" data-ocx-share="copy">Copy link</button>''' + ''.join(
 f'<a class="ocx-chip" data-ocx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=\"_blank\" rel=\"noopener\""} href="#">{l}</a>'
 for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")]) + '</div></aside>'

# ---------------------------------------------------------------- structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', OLDS).group(1))
def stn(n, desc, lat=None, lng=None, addr=None):
    s = {"@type": "TrainStation", "name": n, "description": desc}
    if addr: s["address"] = {"@type": "PostalAddress", "streetAddress": addr[0], "addressLocality": addr[1], "addressRegion": "OR", "postalCode": addr[2], "addressCountry": "US"}
    else: s["address"] = {"@type": "PostalAddress", "addressLocality": n.split(" depot")[0], "addressRegion": "OR", "addressCountry": "US"}
    if lat: s["geo"] = {"@type": "GeoCoordinates", "latitude": lat, "longitude": lng}
    return s
GAR = stn("Garibaldi depot", "Main depot, southbound side of Highway 101 across from Dairy Queen, next to Lumberman's Park. Wheelchair lift.", 45.56078, -123.91135, ("306 American Avenue", "Garibaldi", "97118"))
ROC = stn("Rockaway Beach depot", "Next to the red Visitor Information caboose on Highway 101. No wheelchair lift.")
WHE = stn("Wheeler depot", "Nehalem Bay side of Highway 101, across from the Old Wheeler Hotel. No wheelchair lift.")
def il(*p): return {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "item": x} for i, x in enumerate(p)]}
def off(lo, hi, url, avail="https://schema.org/InStock"): return {"@type": "AggregateOffer", "priceCurrency": "USD", "lowPrice": lo, "highPrice": hi, "url": url.replace('&amp;', '&'), "availability": avail}
PRE = "https://schema.org/PreOrder"
trips = [
 {"@type": "TouristTrip", "@id": U + "#trip-coastal-excursion", "name": "Oregon Coastal Excursion, Garibaldi and Rockaway Beach", "description": "A 90-minute minimum round trip between Garibaldi and Rockaway Beach along Tillamook Bay and the Pacific: 30 minutes each way with at least 30 minutes ashore. Pulled by steam engine No. 25 in summer or a vintage diesel in spring. 2027 tickets not yet on sale as of December 8, 2026.", "touristType": ["Families", "Rail fans"], "itinerary": il(GAR, ROC), "offers": off(27, 36, FH_ITEM.format(283864), PRE), "provider": {"@id": U + "#operator"}},
 {"@type": "TouristTrip", "@id": U + "#trip-splendor", "name": "Spring Splendor and Fall Splendor Excursions", "description": "About 2.5 hours round trip from Rockaway Beach to Wheeler along Nehalem Bay, with a 45-minute layover in Wheeler. 2026 seasons: April 18 to May 17 and October 2 to November 15.", "itinerary": il(ROC, WHE), "offers": off(25.44, 36, FH_ITEM.format(199552), PRE), "provider": {"@id": U + "#operator"}},
 {"@type": "TouristTrip", "@id": U + "#trip-wheeler-limited", "name": "Wheeler Limited Excursion", "description": "A summer evening steam train to Wheeler with a one-hour layover: 4 hours round trip from Garibaldi or 2.5 hours from Rockaway Beach.", "itinerary": il(GAR, ROC, WHE), "offers": off(29, 44, FH_ITEM.format(706935), PRE), "provider": {"@id": U + "#operator"}},
 {"@type": "TouristTrip", "@id": U + "#trip-candy-cane-express", "name": "Candy Cane Express", "description": "A one-hour steam-powered Christmas round trip from Garibaldi to Rockaway Beach with cocoa, cookies, letters to Santa, a visit from Santa and live music. November 27 to December 23, 2026.", "touristType": ["Families"], "itinerary": il(GAR, ROC), "offers": off(23, 48, FH_ITEM.format(199564)), "provider": {"@id": U + "#operator"}, "url": "https://www.rallytakesthetrain.com" + XP},
]
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'Museum' in ts:
        n['description'] = "The Oregon Coast Scenic Railroad is a nonprofit heritage railroad and museum in Garibaldi, Oregon, dedicated to the logging railroads of the Pacific Northwest. It runs narrated steam and vintage diesel excursions on over 30 miles of the former Southern Pacific Tillamook Branch between Garibaldi, Rockaway Beach and Wheeler, usually behind McCloud River Railroad No. 25, built in 1925."
        n['telephone'] = "+1-503-842-7972"; n['email'] = "info@oregoncoastscenic.org"
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Monday", "https://schema.org/Tuesday", "https://schema.org/Wednesday", "https://schema.org/Thursday", "https://schema.org/Friday"], "opens": "10:00", "closes": "16:00", "description": "Main office, winter hours (summer hours 9 am to 4 pm). Train times vary by excursion."}]
        n['priceRange'] = "$23 to $48 per seat"; n['currenciesAccepted'] = "USD"; n['isAccessibleForFree'] = False
        n['additionalProperty'] = [
         {"@type": "PropertyValue", "name": "Excursions", "value": "Oregon Coastal Excursion, Garibaldi and Rockaway Beach (30 minutes each way, 30-minute minimum layover); Spring and Fall Splendor, Rockaway Beach to Wheeler (about 2.5 hours); Wheeler Limited (4 hours from Garibaldi or 2.5 from Rockaway Beach); Candy Cane Express (1 hour); Halloween Coast Train, Easter Eggstravaganza, Rockaway Beach Tree Lighting Train, Fourth of July Fireworks Spectacular; 21+ Moonlight, Oktoberfest and St. Patrick's Pub trains"},
         {"@type": "PropertyValue", "name": "Fares as posted for 2026", "value": "Coastal Excursion and Fall Splendor: adults $36, children 2 to 12 $27, seniors 65+, veterans and first responders $32. Candy Cane Express: indoor $42 adult, $32 child ($48 and $38 peak); covered outdoor $33 and $23 ($37 and $27 peak); under 3 free on a lap"},
         {"@type": "PropertyValue", "name": "Steam locomotive", "value": "McCloud River Railroad No. 25, Alco 2-6-2 built September 1925"},
         {"@type": "PropertyValue", "name": "Wheelchair access", "value": "Portable lift at the Garibaldi depot only; wheelchairs 28 inches wide or less; onboard restrooms not accessible"},
         {"@type": "PropertyValue", "name": "Pets", "value": "Dogs and small pets in the outdoor cars only"},
         {"@type": "PropertyValue", "name": "Ticket policy", "value": "Non-refundable; rebooking or a gift code for the amount paid"}]
        n['amenityFeature'] = [{"@type": "LocationFeatureSpecification", "name": x, "value": True} for x in ["Steam train rides", "Open air cars", "Dog friendly outdoor cars", "Wheelchair lift at Garibaldi", "Caboose rental", "Locomotive cab rides", "Onboard gift shop at Christmas", "Season pass"]]
        n['containsPlace'] = [GAR, ROC, WHE]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": x["@id"]}} for x in trips]
    if 'Organization' in ts and n.get('@id', '').endswith('#operator'):
        n['telephone'] = "+1-503-842-7972"; n['nonprofitStatus'] = "https://schema.org/Nonprofit501c3"
        n['description'] = "Nonprofit heritage railroad dedicated to educating about, preserving and restoring the logging railroad heritage of the Pacific Northwest, with depots in Garibaldi, Rockaway Beach and Wheeler, Oregon."
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#route-map .ocx-key", "#fares .ocx-tbl"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Oregon Coast Scenic Railroad, Garibaldi train, Rockaway Beach train depot, Garibaldi to Rockaway Beach train schedule, Tillamook train ride, Candy Cane Express, Fall Splendor, Wheeler Limited, McCloud River Railroad 25, Oregon coast steam train"
        n['mentions'] = (n.get('mentions') or []) + [{"@type": "Thing", "name": "McCloud River Railroad No. 25", "sameAs": "https://en.wikipedia.org/wiki/McCloud_Railway_25"}]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i + 1}", "url": f"{U}#faq-{i + 1}", "name": strip_tags(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i + 1}", "text": strip_tags(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += trips
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'
assert '"Event"' not in LD

import os
D = os.path.dirname(os.path.abspath(__file__))
CSS = open(os.path.join(D, SLUG + '.css')).read()
JS = open(os.path.join(D, SLUG + '.js')).read()
font = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;0,6..72,700;1,6..72,400;1,6..72,500&amp;family=Public+Sans:wght@500;700;800&amp;display=swap">'
NEW = (head + lede + '</div>\n<div class="rtt-post rtt-mu-page rtt-mp ocx-page">' + toc + chart + xmas + rides + fares + cars + engine + story + kids + depots + alerts + passes + near + share + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-oregon">Back to train museums in Oregon</a></nav>' + LD + '</div>' + font + '<style id="ocx-css">' + CSS + '</style><script id="ocx-js">' + JS + '</script>')
open(OUT, 'w').write(NEW)
vis = re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW); vis = H.unescape(re.sub(r'<[^>]+>', ' ', vis))
print('words', len(vis.split()), 'bytes', len(NEW))
body_only = re.sub(r'<(script|style)\b[\s\S]*?</\1>', '', NEW)
bad = [w for w in ['—', '–', '!', ' - ', 'magical', 'Magical', '&mdash;', '&ndash;'] if w in re.sub(r'<!--[\s\S]*?-->', '', body_only)]
print('bad', bad)
