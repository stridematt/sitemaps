# Builds the Northern Central Railway of York museum post body (Dec 8 2026).
# Input: the live post body (public ?format=json item.body) saved to /tmp/ncry/work/body.html.
# Output: /tmp/ncry/work/new.html (the code block markup from the rtt-post wrapper through the end of the old
# cross-links block), /tmp/ncry/work/faq.json, and a copy in tools/museum-posts/<slug>.html.
# Kept from the old body: the wrapper, breadcrumbs, the grown-up/kids switch and the kids Train Explorer, the
# Museum Verified certificate, the passport button and the free coloring book. Everything else is new.
# Facts: northerncentralrailway.com pages and the railroad's FareHarbor calendar and booking pages, York County
# Parks (Heritage Rail Trail), PA DCNR greenways appendix; all read December 8, 2026.
import json, re, html as H, os, sys

SLUG = 'northern-central-railway-of-york-new-freedom-pennsylvania'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
XP = '/christmas-train-rides/pennsylvania/santa-express-new-freedom'
FH = 'https://fareharbor.com/embeds/book/northerncentralrailway/items/{}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
OLD = open('/tmp/ncry/work/body.html').read()

def bk(pk, label, k, main=True):
    return (f'<a class="ncx-go{" ncx-go--main" if main else ""}" href="{FH.format(pk)}" target="_blank" rel="noopener sponsored" '
            f'data-ke-skip data-no-rbo data-ncx-book="{k}">{label}{SR}</a>')
def al(k, label):
    return f'<button type="button" class="ncx-go" data-ncx-alert="{k}">{label}</button>'

# ---------- kept blocks ----------
s = OLD.find('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top"')
m = OLD.find('<p class="rtt-post__meta">')
end = OLD.find('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
top = OLD[s:m]
v0 = OLD.find('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rye')
v1 = OLD.find('<ul class="rtt-mp-hl"', v0)
verified = OLD[v0:v1]
r0 = OLD.find('<p class="rtt-mp-row">'); r1 = OLD.find('<span class="rtt-hx-share">', r0)
passrow = OLD[r0:r1] + '</p>'
near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', OLD).group(0)
assert all(x > 0 for x in (s, m, v0, v1, r0, r1)) and end > 100

# ---------- header pieces ----------
badges = ('<p class="rtt-mu-badges"><a class="rtt-mu-tag rtt-mu-tag--vf" href="#verified"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.3l2.3 2.2L9.6 3.6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Museum verified</a>'
          '<span class="rtt-mu-tag rtt-mu-tag--hr">Heritage railroad</span><span class="rtt-mu-tag rtt-mu-tag--x">Steam and diesel train rides</span>'
          '<span class="rtt-mu-tag rtt-mp-status">Santa Express through December 23, 2026</span></p>')
lede = ('<p class="rtt-post__lede">The Northern Central Railway of York runs 1800s style coaches out of New Freedom, just north of the Maryland line, '
        'over the same track that carried Abraham Lincoln toward Gettysburg in November 1863. Its replica Civil War era steam engine, No. 17, '
        'came home from a full rebuild in November 2025 and pulls most of this December&rsquo;s Santa trains.</p>')

# ---------- the line: turnaround diagram ----------
# positions on a 0..14 mile scale (half of each round trip the railroad lists in its FAQ)
STOPS = [(0, 'New Freedom', 'Board here'), (2.5, 'Glen Rock', ''), (5, '', ''), (10, 'Hanover Junction', ''), (11, 'Seven Valleys', ''), (14, 'Howard Tunnel', '')]
RIDES = [
 dict(k='glen-rock', mi=5, rt=10, hrs='1', unit='hour', name='Glen Rock Express',
      sub='10 miles round trip, turning at Glen Rock',
      body='The short one, and the one to pick with toddlers. The train runs north up the Codorus valley to Glen Rock, a mill town that grew up around the railroad, and comes straight back. Most of the holiday and character trains, the Santa Express included, use this same hour.',
      fare='$32.99 adults 13 and up, $19.99 children 2 to 12, as listed for 2027 dates. Children under 2 ride on a lap.',
      act=lambda: bk(374698, 'See Glen Rock dates', 'glen-rock')),
 dict(k='hanover-junction', mi=10, rt=20, hrs='2&frac12;', unit='hours', name='Hanover Junction Flyer',
      sub='20 miles round trip, with a stop at Lincoln&rsquo;s junction',
      body='The trip with the history stop. At Hanover Junction you usually get off for about 20 minutes to look around the rebuilt station, which York County Parks runs as a small railroad museum. This is where Lincoln changed trains for Gettysburg. On the railroad&rsquo;s Lincoln trip, held on select dates, living historian Bob Gleason rides along as Lincoln and recites the Gettysburg Address.',
      fare='Fares are posted with each date; the 2027 Flyer dates were not up yet when we checked.',
      act=lambda: al('history', 'Email me when dates open') + bk(374792, 'Check the Flyer page', 'hanover-junction', False)),
 dict(k='seven-valleys', mi=11, rt=22, hrs='2&frac12;', unit='hours', name='Seven Valleys trains',
      sub='22 miles round trip, mostly the grown-up trains',
      body='One mile past Hanover Junction. The railroad uses this turnaround for its trains for adults: cocktail and happy hour runs in the two heavyweight coaches it calls the Trail Sisters, and murder mystery nights. Most are 21 and over, so this is the date night option rather than the family one.',
      fare='Prices vary by event.',
      act=lambda: ''),
 dict(k='howard-tunnel', mi=14, rt=28, hrs='3&frac12;', unit='hours', name='Howard Tunnel Special',
      sub='28 miles round trip, through an 1830s tunnel',
      body='The longest regular trip goes all the way through the Howard Tunnel, a 275 foot bore that the railroad calls the second oldest active passenger rail tunnel in the country. There is no road to it; you reach it on this train or on foot or bike along the rail trail. Plan for three and a half hours, which is a long sit for small children.',
      fare='$64.99 adults and $39.99 children 5 to 12 behind a diesel; $69.99 and $48.99 behind No. 17. Two 2027 dates were already on sale: May 19 with No. 17 and July 13 with a diesel.',
      act=lambda: bk(613397, 'Book May 19 with No. 17', 'howard-tunnel-17') + bk(374804, 'Diesel dates', 'howard-tunnel', False)),
]
SC = 14.0
def pct(x): return f'{x / SC * 100:.2f}%'
line_svg = ('<div class="ncx-line" aria-hidden="true"><div class="ncx-rail"></div>'
            + ''.join(f'<span class="ncx-stop" style="left:{pct(x)}"><i></i><b>{n}</b></span>' for x, n, _ in [(0, 'New Freedom', ''), (5, 'Glen Rock', ''), (10, 'Hanover Jct.', ''), (11, 'Seven Valleys', ''), (14, 'Howard Tunnel', '')])
            + '<span class="ncx-md">Maryland line</span><span class="ncx-york">toward York</span></div>')
rows = ''.join(
 f'<li class="ncx-ride" id="ride-{r["k"]}"><div class="ncx-reach" aria-hidden="true"><span style="width:{pct(r["mi"])}"></span></div>'
 f'<div class="ncx-ride__t"><p class="ncx-hrs"><b>{r["hrs"]}</b> {r["unit"]}</p><h3>{r["name"]}</h3><p class="ncx-sub">{r["sub"]}</p></div>'
 f'<div class="ncx-ride__b"><p>{r["body"]}</p><p class="ncx-fare">{r["fare"]}</p>{("<div class=\"ncx-acts\">" + r["act"]() + "</div>") if r["act"]() else ""}</div></li>'
 for r in RIDES)
rides = f'''<section class="rtt-mp-sec ncx ncx-rides" id="rides" aria-labelledby="ncx-rides-h"><h2 id="ncx-rides-h">How far down the line do you want to go?</h2>
<p>Every regular trip starts at the yellow station in New Freedom, runs north toward York and turns back at one of four places. The farther the turnaround, the longer the ride. The bars below are drawn to the same scale as the line.</p>
{line_svg}
<ol class="ncx-list" role="list">{rows}</ol>
<p class="ncx-note">Ride lengths and distances are the railroad&rsquo;s own. Fares as the railroad&rsquo;s FareHarbor ticket pages listed them, checked December 8, 2026; tickets include a $3 preservation fee that goes to the upkeep of the engines and cars. Groups of 15 or more can ask for group rates. Tickets are sold by the railroad through FareHarbor; Rally may earn a commission, at no cost to you.</p></section>'''

# ---------- Christmas ----------
SANTA = [
 ('Fri', 'December 11', ['6:00 pm'], 'Diesel'),
 ('Sat', 'December 12', ['10:00', '11:30', '1:00', '2:30', '4:00', '5:30'], 'No. 17'),
 ('Sun', 'December 13', ['10:00', '11:30', '1:00', '2:30', '4:00', '5:30'], 'No. 17'),
 ('Fri', 'December 18', ['6:00 pm'], 'Diesel'),
 ('Sat', 'December 19', ['10:00', '11:30', '1:00', '2:30', '4:00', '5:30'], 'No. 17'),
 ('Sun', 'December 20', ['10:00', '11:30', '1:00', '2:30', '4:00', '5:30'], 'No. 17'),
 ('Tue', 'December 22', ['3:00', '5:00'], 'No. 17'),
 ('Wed', 'December 23', ['3:00', '5:00'], 'No. 17'),
]
sched = ''.join(f'<tr><th scope="row"><span>{d}</span> {dt}</th><td>{"".join(f"<span class=\"ncx-t\">{t}</span>" for t in ts)}</td><td class="ncx-pw{" is-steam" if e.startswith("No") else ""}">{e}</td></tr>' for d, dt, ts, e in SANTA)
xmas = f'''<section class="rtt-mp-sec ncx ncx-xmas" id="santa" aria-labelledby="ncx-santa-h"><h2 id="ncx-santa-h">Santa Express: every departure left this year</h2>
<p>The Santa Express is the Glen Rock hour with Kris Kringle on board. He walks the train on the way and visits every child, with a gift for the ones on the nice list. Back in New Freedom, your ticket includes hot chocolate and a cookie in the NCR engine house, where the model train room is open (it only runs during the Santa trains) and fiddler Keith Engle plays as he strolls.</p>
<div class="ncx-tbl"><table><caption>Santa Express departures still to come, December 2026. Weekend and pre-Christmas trains are pulled by steam engine No. 17; the two Friday evening trains by a diesel.</caption><thead><tr><th scope="col">Day</th><th scope="col">Departs (pm unless noted)</th><th scope="col">Engine</th></tr></thead><tbody>{sched}</tbody></table></div>
<p class="ncx-fare">$44.99 adults 13 and up, $29.99 children 2 to 12; children under 2 ride on a lap, or buy a ticket if they need their own seat. The 10:00 and 11:30 trains are morning departures.</p>
<div class="ncx-acts">{bk(407206, "Book the Santa Express", "santa")}<a class="ncx-go" href="{XP}">Our Santa Express guide</a></div>
<p class="ncx-note">Departures and engines read from the railroad&rsquo;s FareHarbor calendar on December 8, 2026, when every one listed still had seats. There is no train on Christmas Eve or Christmas Day.</p></section>'''

# ---------- engines ----------
loco = '''<svg class="ncx-loco" viewBox="0 0 320 130" role="img" aria-labelledby="ncx-loco-t"><title id="ncx-loco-t">Outline of an 1860s American type steam locomotive like No. 17: balloon smokestack, oil headlamp, cowcatcher, four small leading wheels and two tall driving wheels, and a cab with a tender behind</title>
<g fill="none" stroke="#1d2329" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
<path d="M48 40 L40 14 H70 L62 40"/><path d="M28 48 h28 v14 h-28z"/><path d="M14 98 L30 74 H44 V98Z"/>
<path d="M44 58 H160 V94 H44Z"/><path d="M88 58 V46 Q96 40 104 46 V58"/><path d="M160 34 H204 V94 H160Z"/><path d="M164 40 H198 V60 H164Z"/><path d="M154 30 H210"/>
<path d="M212 56 H300 V96 H212Z"/></g>
<g fill="#9e2b25"><rect x="44" y="58" width="116" height="10"/><rect x="212" y="56" width="88" height="10"/></g>
<g fill="none" stroke="#1d2329" stroke-width="3"><circle cx="58" cy="108" r="11"/><circle cx="86" cy="108" r="11"/><circle cx="128" cy="98" r="22"/><circle cx="180" cy="98" r="22"/><circle cx="234" cy="110" r="10"/><circle cx="278" cy="110" r="10"/></g>
<path d="M128 98 H180" stroke="#b4862b" stroke-width="5" stroke-linecap="round"/><path d="M0 121 H320" stroke="#1d2329" stroke-width="3"/></svg>'''
engines = f'''<section class="rtt-mp-sec ncx ncx-eng" id="engines" aria-labelledby="ncx-eng-h"><h2 id="ncx-eng-h">Steam or diesel: who pulls your train</h2>
<p>The railroad has three engines, and its ticket calendar names the one on each departure. If seeing steam matters to your kids, check that line before you pay.</p>
{loco}
<dl class="ncx-roster">
<div class="is-steam"><dt><b>No. 17, William H. Simpson</b><span>Steam, replica of an 1860s engine, delivered 2013</span></dt><dd>Built new by Kloke Locomotive Works in Elgin, Illinois, as a replica of an 1863 locomotive, and named for one of the railroad&rsquo;s two founders. It burns oil, not coal. In November 2024 it went to the Strasburg Railroad for the federal 1,472 day overhaul and came back to New Freedom exactly a year later, on November 19, 2025. In a normal year it makes its season debut over Memorial Day weekend.</dd></div>
<div><dt><b>No. 6076, the Workhorse</b><span>Diesel, EMD GP9, built 1957</span></dt><dd>Built for the Pennsylvania Railroad, which ran this line for most of the 20th century, so it is back on home rails. It came from the Adirondack Scenic Railroad and has 1,750 horsepower.</dd></div>
<div><dt><b>No. 32</b><span>Diesel, GE 80 ton, center cab</span></dt><dd>Rebuilt for the US Army in 1991 and used at Letterkenny Army Depot in Chambersburg until 2013; it joined the railroad in September 2024. Listen for it: it toots a steam whistle.</dd></div>
</dl></section>'''

# ---------- cars ----------
CARS = [
 ('New Freedom', 50, 'coach', '1860s style coach', 'Plush red seats you can flip to face forward, named for the railroad&rsquo;s home town.'),
 ('Abraham Lincoln', 54, 'coach', '1870s style coach', 'The biggest car, Victorian trim and green seats. The name remembers Lincoln&rsquo;s 1863 ride and his funeral train, which passed over these rails on April 21, 1865.'),
 ('D. Reed Anderson', 26, 'combine', '1880s style combine', 'Restored 1920s Hale and Kilburn walkover seats and the train&rsquo;s two restrooms, which riders in every car can reach. The station&rsquo;s wheelchair lift serves this car.'),
 ('South Branch', 35, 'open', 'Open-air style coach', 'Cushioned seats run down the middle facing out at the big windows, plus wicker chairs. Named for the south branch of Codorus Creek, which the track follows.'),
 ('Caboose 613', 12, 'caboose', 'Restored caboose', 'Air-conditioned, with its own restroom and cupola seats up top. Often booked for birthday parties.'),
 ('Gondola 8146', 40, 'gondola', 'Open gondola, built 1906', 'Rebuilt by the railroad&rsquo;s mechanics in 2022 for Bike Aboard trips; 8 bench seats and room for 32 standing.'),
]
consist = '<div class="ncx-consist" aria-hidden="true">' + ''.join(f'<span class="ncx-car ncx-car--{t}" style="flex-grow:{n}"><b>{n}</b><i>{name}</i></span>' for name, n, t, _, _ in CARS) + '</div>'
cars = f'''<section class="rtt-mp-sec ncx ncx-cars" id="cars" aria-labelledby="ncx-cars-h"><h2 id="ncx-cars-h">Pick your car, then your seat</h2>
<p>When you book online, FareHarbor shows a seat map of the train and you choose your own seats, car by car. The coaches are replicas built to look like the 1860s to 1880s, with coal stoves for winter and windows that open in summer. The strip below shows each car sized by how many people it seats.</p>
{consist}
<dl class="ncx-cars__l">{"".join(f'<div><dt><b>{n}</b><span>{k}, {"carries " + str(c) + ", 8 of them seated" if t == "gondola" else "seats " + str(c)}</span></dt><dd>{d}</dd></div>' for n, c, t, k, d in CARS)}</dl>
<p>Two heavyweight coaches nicknamed the Trail Sisters, the Pacific Trail and the Overland Trail, joined in December 2023. They run on the trips listed as Aboard the Trail Sisters and on the High Tea and cocktail trains, and each has a restroom. The Santa Express seat map lists the four 1800s style coaches.</p>
<p class="ncx-tip"><b>For a wheelchair or walker,</b> book seats in the D. Reed Anderson car. It takes a chair up to 23 inches wide that stays on board (there are no straps to lock it), or the crew will store a folding chair for the ride. The lift is only at New Freedom, and the onboard restrooms are not accessible; the station&rsquo;s are. If that car shows no seats, call and the railroad will work it out with you.</p></section>'''

# ---------- story ----------
TL = [
 ('1838', 'The line reaches York from Baltimore, and the Howard Tunnel is dug south of the city through solid slate.'),
 ('1855', 'Several early lines become the Northern Central Railway, which takes over on January 1 and links Baltimore with the Susquehanna.'),
 ('1857', 'James Buchanan rides it from York to Baltimore on the way to his inauguration, the first president to use the line.'),
 ('1863', 'In June, Confederate troops burn more than 24 railroad bridges in York County. In November, Lincoln rides the line to Hanover Junction and changes there for Gettysburg, where he gives his address.'),
 ('1865', 'On April 21, Lincoln&rsquo;s nine-car funeral train comes back over the same track, stopping in York on its way to Harrisburg.'),
 ('1914', 'The Pennsylvania Railroad, already in control, leases the Northern Central for 999 years.'),
 ('1972', 'Tropical Storm Agnes wrecks bridges and roadbed. The line south of the Maryland border is abandoned and its rails pulled up by 1976.'),
 ('1985', 'The Stewartstown Railroad runs the first train over the reopened Pennsylvania section on January 14.'),
 ('1999', 'The rail trail beside the track is finished, and a new New Freedom station rises on the site of the original.'),
 ('2013', 'Bill Simpson and Reed Anderson&rsquo;s nonprofit, then called Steam into History, opens on June 1 with No. 17 running to Hanover Junction.'),
 ('2020', 'The group renames itself the Northern Central Railway of York. Trips reach the Howard Tunnel the next year.'),
 ('2025', 'No. 17 returns from its rebuild in time for the Christmas trains.'),
]
story = f'''<section class="rtt-mp-sec ncx ncx-story" id="story" aria-labelledby="ncx-story-h"><h2 id="ncx-story-h">The railroad Lincoln rode, year by year</h2>
<p>The Northern Central was a main line between Baltimore and Harrisburg for more than a century, which is why so much American history passed through these small York County towns. The railroad you ride today is a nonprofit that has been bringing trains back to the old line since 2013.</p>
<ol class="ncx-tl" role="list">{"".join(f'<li><b>{y}</b><p>{t}</p></li>' for y, t in TL)}</ol>
<p>The railroad&rsquo;s own history pages have the full chronology, from the Penn Central bankruptcy to York County buying the line in 1990. The <a href="/museums/stewartstown-railroad-pennsylvania">Stewartstown Railroad</a>, whose train reopened this stretch in 1985, has its own page with us.</p></section>'''

# ---------- trail ----------
trail = f'''<section class="rtt-mp-sec ncx ncx-trail" id="trail" aria-labelledby="ncx-trail-h"><h2 id="ncx-trail-h">The rail trail that runs beside the track</h2>
<p>The train shares its corridor with the Heritage Rail Trail County Park, 27 miles of trail from the Mason-Dixon Line just south of New Freedom, through Glen Rock, Hanover Junction, Seven Valleys and the Howard Tunnel, to the Colonial Courthouse in York. Across the state line it keeps going about 20 more miles into Maryland. You will see walkers and cyclists along almost the whole ride, and kids love waving to them.</p>
<ul class="ncx-pair" role="list">
<li><h3>Bike one way, ride the train back</h3><p>From May through October the railroad runs monthly Bike Aboard trips, carrying you and your bike in the open gondola for one direction. Only Class 1 e-bikes are allowed on the trail and on these trips.</p></li>
<li><h3>Pedal the rails yourself</h3><p>American Rail Bike Adventures, a separate company, runs rail bikes on the line Friday through Sunday: a 7 mile round trip through the Howard Tunnel, about 1&frac12; to 2 hours, from the trail parking lot at 101 Church Street in Seven Valleys.</p></li>
</ul></section>'''

# ---------- kids ----------
kids = '''<section class="rtt-mp-sec ncx ncx-kids" id="kids" aria-labelledby="ncx-kids-h"><h2 id="ncx-kids-h">Bringing small children</h2>
<ul class="ncx-ages" role="list"><li><b>Under 5</b><span>The one hour Glen Rock trips: the Santa Express or the Easter bunny run. Under 2 ride on a lap.</span></li><li><b>5 to 9</b><span>Hanover Junction, where the 20 minute stop breaks up the ride, or a No. 17 day for engine fans.</span></li><li><b>10 and up</b><span>The Howard Tunnel Special, or a Lincoln trip if they are studying the Civil War.</span></li></ul>
<p>Strollers stay at the station; infant carriers can come on board unless the train is full. You can bring snacks and drinks with lids, and the gift shop sells both. It opens an hour before departure, and the small New Freedom freight museum next door is worth a look while you wait. The windows really open, so keep little hands and heads inside: the train passes close to branches and rock.</p>
<p>For train obsessed kids aged 6 to 12 there is a week-long S.T.E.A.M. summer camp in New Freedom, split into Junior Engineers (6 to 8) and Senior Engineers (9 to 12), ending with a chartered train ride and graduation. It was $235 a camper in 2026. The railroad also hosts birthday parties in a private car.</p></section>'''

# ---------- year + alerts ----------
year = '''<section class="rtt-mp-sec ncx ncx-year" id="year" aria-labelledby="ncx-year-h"><h2 id="ncx-year-h">What runs when</h2>
<p>The railroad posts its calendar a few months at a time, and its ticket catalog lists the trains it brings back each year. Here is what that list holds, grouped by who it suits. Dates for 2027 were mostly not posted on December 8, 2026.</p>
<dl class="ncx-cal"><div><dt>Little kids</dt><dd>The Eggspecially Fun Bunny Run, Pirates and Pixies, princess trains, ice cream trains and the Pumpkin Patch Express</dd></div><div><dt>History</dt><dd>The Lincoln trip to Hanover Junction, the Great Northern Central Train Raid with live actors as Union and Confederate soldiers, and Memorial Day trains</dd></div><div><dt>Scenery</dt><dd>Fall foliage trips to Glen Rock, Hanover Junction and the Howard Tunnel, and Bike Aboard from May through October</dd></div><div><dt>Holidays</dt><dd>The Halloween Express, A Cowboy Christmas, the Christmas Elves Express, the Santa Express, a Glen Rock Carolers special and the High Tea Express to the Glen Rock Mill Inn ($82.99, ages 13 and up)</dd></div><div><dt>Dogs</dt><dd>Tails on the Rails, one of the few trains where pets ride along</dd></div><div><dt>Grown-ups</dt><dd>Ales on the Rails, cocktail and mimosa trains and murder mysteries; bar service runs on select trips, and you cannot bring your own alcohol</dd></div></dl>
<form class="ncx-alert" id="ticket-alerts" novalidate aria-labelledby="ncx-alert-h"><h3 id="ncx-alert-h">Get one email when 2027 tickets go on sale</h3><p>Tell us which trains you would ride. We check the railroad&rsquo;s calendar and write when seats open.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend><label><input type="checkbox" name="s" value="steam" checked><span>No. 17 steam days</span></label><label><input type="checkbox" name="s" value="spring"><span>Easter and spring</span></label><label><input type="checkbox" name="s" value="history"><span>Lincoln and Hanover Junction</span></label><label><input type="checkbox" name="s" value="fall"><span>Fall foliage and pumpkins</span></label><label><input type="checkbox" name="s" value="howard-tunnel"><span>Howard Tunnel</span></label><label><input type="checkbox" name="s" value="santa-2027"><span>Santa Express 2027</span></label></fieldset>
<div class="ncx-alert__row"><label class="rtt-sr" for="ncx-email">Your email</label><input id="ncx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="ncx-go ncx-go--main"><span>Email me the dates</span></button></div><p class="ncx-alert__err" role="alert"></p><p class="ncx-alert__fine">Free, from Rally Takes the Train, not the railroad. Unsubscribe anytime. <a href="/privacy">Privacy policy</a></p><p class="ncx-alert__ok" role="status" hidden></p></form></section>'''

# ---------- visit ----------
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=Northern%20Central%20Railway%20of%20York%2C%20117%20N%20Front%20St%2C%20New%20Freedom%2C%20PA%2017349'
visit = f'''<section class="rtt-mp-sec ncx ncx-visit" id="visit" aria-labelledby="ncx-visit-h"><h2 id="ncx-visit-h">On the day</h2>
<div class="ncx-addr"><p><b>Historic New Freedom Train Station</b>117 North Front Street, New Freedom, PA 17349. The yellow building beside the tracks, about 4 miles from I-83 at the Shrewsbury exit.</p><div class="ncx-acts"><a class="ncx-go ncx-go--main" href="{MAP}" target="_blank" rel="noopener">Directions{SR}</a><a class="ncx-go" href="tel:+17179422370">Call (717) 942-2370</a><a class="ncx-go" href="mailto:info@northerncentralrailway.com">Email the railroad</a></div></div>
<ol class="ncx-steps" role="list"><li><b>Arrive 30 minutes early.</b> Parking is in a few small lots near the station and on Front Avenue and North Front Street, with marked accessible spaces right behind the station.</li><li><b>Check in at the gift shop</b> for your boarding passes; your online booking is only an email confirmation.</li><li><b>Board when called.</b> Trains run rain or shine and leave on time. If the railroad cancels, it contacts you to rebook.</li><li><b>Can&rsquo;t make it?</b> There are no refunds, but the railroad will move your tickets to another date or trip. Email or call before your train.</li></ol>
<p>Only service dogs ride regular trains, though the railroad runs dog-friendly specials like Tails on the Rails. No smoking or vaping on the property. Annual memberships include unlimited rides: $150 for one person, $250 with a guest, $400 for a family of two adults and two children, though some busy trains are excluded.</p></section>'''

# ---------- nearby (old list kept) ----------
near = re.sub(r'(<h2 id="nearby">)[\s\S]*?(<ul class="rtt-mp-near")', r'\1Make a day of it in York County</h2><p>Glen Rock&rsquo;s carolers have sung through the town every Christmas Eve since 1848, and the Stewartstown Railroad, whose rescue of this line made today&rsquo;s trains possible, is about 6 miles east. Baltimore&rsquo;s rail museums are about 30 miles south.</p>\2', near)
near = near.replace('<section class="rtt-mp-sec rtt-rv"', '<section class="rtt-mp-sec rtt-rv ncx"')

# ---------- share ----------
share = '''<aside class="ncx ncx-share" aria-labelledby="ncx-share-h" data-ke-skip><h2 id="ncx-share-h">Send this to whoever is coming along</h2><p>The rides, Santa times, fares and parking in one link.</p><div class="ncx-share__b"><button type="button" class="ncx-go ncx-go--main" data-ncx-share="native" hidden>Share</button><button type="button" class="ncx-go" data-ncx-share="copy">Copy link</button>''' + ''.join(
 f'<a class="ncx-chip" data-ncx-share="{k}" data-ke-skip data-no-rbo{" target=\"_blank\" rel=\"noopener\"" if k not in ("sms", "email") else ""} href="#">{l}</a>'
 for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")]) + '</div></aside>'

src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'
 + ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
   ('https://northerncentralrailway.com/faqs/', 'Northern Central Railway of York: FAQ, accessibility and trip lengths'),
   ('https://northerncentralrailway.com/santa-express/', 'Santa Express'),
   ('https://northerncentralrailway.com/coach-accommodations/', 'Coach cars and locomotive power'),
   ('https://northerncentralrailway.com/ncr-rail-line-history/', 'Rail line history'),
   ('https://northerncentralrailway.com/ncr-organization-history/', 'Organization history'),
   ('https://northerncentralrailway.com/restoration-projects/william-h-simpson-no-17/', 'No. 17 rebuild'),
   ('https://fareharbor.com/embeds/book/northerncentralrailway/items/', 'The railroad&rsquo;s FareHarbor ticket pages and calendar'),
   ('https://yorkcountypa.gov/1004/York-County-Heritage-Rail-Trail-Park', 'York County Parks: Heritage Rail Trail County Park')])
 + '</ul><p>Rides, schedules, fares and policies checked December 8, 2026.</p></details>')

FAQ = [
 ('How long is the New Freedom train ride?', 'It depends on the trip. The Glen Rock Express and the Santa Express take one hour for 10 miles round trip. The Hanover Junction Flyer and the Seven Valleys trains take two and a half hours, and the Howard Tunnel Special takes three and a half hours for 28 miles.'),
 ('How much are Northern Central Railway tickets?', 'The one hour Glen Rock Express is $32.99 for adults 13 and up and $19.99 for children 2 to 12, as listed for 2027. The Santa Express is $44.99 and $29.99. The Howard Tunnel Special is $64.99 for adults and $39.99 for children 5 to 12, or $69.99 and $48.99 behind steam engine No. 17. Every ticket includes a $3 preservation fee.'),
 ('What is the New Freedom train schedule?', 'For the rest of 2026 only the Santa Express runs: December 11 at 6:00 pm, December 12, 13, 19 and 20 at 10:00, 11:30, 1:00, 2:30, 4:00 and 5:30, December 18 at 6:00 pm, and December 22 and 23 at 3:00 and 5:00. The railroad posts the 2027 calendar a few months at a time; on December 8, 2026 only a handful of 2027 dates were listed.'),
 ('When does the No. 17 steam engine run?', 'No. 17 came back from its 1,472 day federal overhaul at the Strasburg Railroad on November 19, 2025, and pulls the weekend and pre-Christmas Santa Express trains this December. In a normal year it makes its season debut over Memorial Day weekend. The ticket calendar names the engine on every departure.'),
 ('Where do you board the Northern Central Railway?', 'At the Historic New Freedom Train Station, 117 North Front Street, New Freedom, PA 17349, about 4 miles from the Shrewsbury exit of I-83. Park in the small lots nearby or on Front Avenue and North Front Street, check in at the gift shop and arrive 30 minutes before boarding.'),
 ('Is there a railroad museum in New Freedom?', 'There is a small New Freedom freight museum next to the railroad&rsquo;s gift shop, and the Hanover Junction station, a stop on the longer trips, houses a railroad museum run by York County Parks. The model train room in the NCR engine house is open during the Santa Express.'),
 ('Did Abraham Lincoln ride this railroad?', 'Yes. In November 1863 Lincoln rode the Northern Central to Hanover Junction and changed there for Gettysburg to give the Gettysburg Address. On April 21, 1865, his funeral train passed over the same track, stopping in York. The Hanover Junction Flyer stops at that junction.'),
 ('Is the Northern Central Railway the same as Steam into History?', 'Yes. The nonprofit was founded as Steam into History by Bill Simpson and Reed Anderson, began running trains in 2013 and renamed itself the Northern Central Railway of York in February 2020.'),
 ('Is the Northern Central Railway wheelchair accessible?', 'Partly. A wheelchair lift at the New Freedom station serves the D. Reed Anderson car, which takes chairs up to 23 inches wide without tie-down straps. There are no lifts at layover stops, and the onboard restrooms are not accessible, though the station&rsquo;s are.'),
 ('Can I get a refund on Northern Central Railway tickets?', 'No, all sales are final. The railroad will move your tickets to another date or trip if you cannot come; email info@northerncentralrailway.com or call (717) 942-2370. If the railroad cancels a train, it contacts you to rebook.'),
]
faq = '<h2 id="faq">Northern Central Railway of York: 10 questions riders ask</h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i + 1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc ncx-toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{t}</a></li>' for a, t in [
 ('rides', 'Rides and fares'), ('santa', 'Santa Express times'), ('engines', 'Steam or diesel'), ('cars', 'Cars and seats'), ('story', 'Lincoln&rsquo;s railroad'), ('trail', 'The rail trail'), ('kids', 'With small children'), ('year', 'What runs when, and alerts'), ('visit', 'On the day'), ('nearby', 'Nearby'), ('faq', 'Questions')]) + '</ol></nav>'

# ---------- structured data ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', OLD).group(1))
strip = lambda x: H.unescape(re.sub(r'<[^>]+>', '', x))
STATION = {"@type": "TrainStation", "@id": U + "#station", "name": "Historic New Freedom Train Station", "address": {"@type": "PostalAddress", "streetAddress": "117 North Front Street", "addressLocality": "New Freedom", "addressRegion": "PA", "postalCode": "17349", "addressCountry": "US"}, "geo": {"@type": "GeoCoordinates", "latitude": 39.74027, "longitude": -76.7007}}
pl = lambda n: {"@type": "Place", "name": n + ", Pennsylvania"}
def offer(lo, hi, pk, avail="https://schema.org/InStock"):
    return {"@type": "AggregateOffer", "priceCurrency": "USD", "lowPrice": lo, "highPrice": hi, "url": FH.format(pk).replace('&amp;', '&'), "availability": avail}
def trip(k, name, desc, stops, dur, off=None):
    t = {"@type": "TouristTrip", "@id": f"{U}#trip-{k}", "name": name, "description": desc, "touristType": ["Families", "Rail fans", "History lovers"],
         "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "item": x} for i, x in enumerate([{"@id": U + "#station"}] + [pl(s) for s in stops])]},
         "provider": {"@id": U + "#operator"}, "additionalProperty": [{"@type": "PropertyValue", "name": "Duration", "value": dur}]}
    if off: t["offers"] = off
    return t
trips = [
 trip('glen-rock', 'Glen Rock Express', 'A one-hour, 10-mile round trip from New Freedom to Glen Rock and back in 1800s style coaches.', ['Glen Rock'], 'PT1H', offer(19.99, 32.99, 374698)),
 trip('hanover-junction', 'Hanover Junction Flyer', 'A two-and-a-half-hour, 20-mile round trip to Hanover Junction, where Lincoln changed trains for Gettysburg in 1863, usually with a 20-minute stop at the station museum.', ['Glen Rock', 'Hanover Junction'], 'PT2H30M'),
 trip('howard-tunnel', 'Howard Tunnel Special', 'A three-and-a-half-hour, 28-mile round trip through the 275-foot Howard Tunnel, dating to the 1830s.', ['Glen Rock', 'Hanover Junction', 'Seven Valleys', 'Howard Tunnel'], 'PT3H30M', offer(39.99, 69.99, 374804)),
]
santa = {"@type": "Event", "@id": U + "#santa-express-2026", "name": "Santa Express 2026 at Northern Central Railway of York",
 "description": "A one-hour Christmas train from New Freedom to Glen Rock and back with Santa visiting every child, then hot chocolate and a cookie in the NCR engine house. Weekend and pre-Christmas trains are pulled by steam engine No. 17.",
 "startDate": "2026-12-11T18:00:00-05:00", "endDate": "2026-12-23T18:00:00-05:00", "eventSchedule": {"@type": "Schedule", "startDate": "2026-12-11", "endDate": "2026-12-23", "scheduleTimezone": "America/New_York", "duration": "PT1H"},
 "eventStatus": "https://schema.org/EventScheduled", "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode", "isAccessibleForFree": False,
 "location": {"@id": U + "#station"}, "organizer": {"@id": U + "#operator"}, "performer": {"@id": U + "#operator"}, "typicalAgeRange": "0-",
 "offers": [{"@type": "Offer", "name": "Adult (13+)", "price": 44.99, "priceCurrency": "USD", "availability": "https://schema.org/InStock", "validFrom": "2026-10-01", "url": FH.format(407206).replace('&amp;', '&')},
            {"@type": "Offer", "name": "Child (2 to 12)", "price": 29.99, "priceCurrency": "USD", "availability": "https://schema.org/InStock", "validFrom": "2026-10-01", "url": FH.format(407206).replace('&amp;', '&')}],
 "subjectOf": {"@id": U}, "sameAs": "https://www.rallytakesthetrain.com" + XP}
graph = []
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]; nid = n.get('@id', '')
    if 'Event' in ts or nid == U + '#video': continue
    if 'Museum' in ts:
        n['description'] = "The Northern Central Railway of York is a nonprofit heritage railroad in New Freedom, Pennsylvania, running 1800s style coaches behind replica 1860s steam engine No. 17 and two diesels on the Civil War era Northern Central line, the route Lincoln took toward Gettysburg, with trips to Glen Rock, Hanover Junction, Seven Valleys and the Howard Tunnel."
        n['alternateName'] = ["Steam into History", "NCR"]
        n.pop('image', None); n.pop('event', None)
        n['priceRange'] = "$19.99 to $69.99"; n['currenciesAccepted'] = "USD"; n['isAccessibleForFree'] = False
        n['telephone'] = "+1-717-942-2370"; n['email'] = "info@northerncentralrailway.com"
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "dayOfWeek": d, "opens": o, "closes": c, "validFrom": vf, "validThrough": vt, "description": "Santa Express departures from New Freedom"}
            for d, o, c, vf, vt in [(["https://schema.org/Friday"], "18:00", "19:00", "2026-12-11", "2026-12-18"), (["https://schema.org/Saturday", "https://schema.org/Sunday"], "10:00", "18:30", "2026-12-12", "2026-12-20"), (["https://schema.org/Tuesday", "https://schema.org/Wednesday"], "15:00", "18:00", "2026-12-22", "2026-12-23")]]
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": "Excursions", "value": "Glen Rock Express (1 hour, 10 miles round trip); Hanover Junction Flyer (2.5 hours, 20 miles); Seven Valleys (2.5 hours, 22 miles); Howard Tunnel Special (3.5 hours, 28 miles)"},
            {"@type": "PropertyValue", "name": "Fares as posted", "value": "Glen Rock Express $32.99 adults 13+, $19.99 children 2 to 12; Santa Express $44.99 and $29.99; Howard Tunnel Special $64.99 adults, $39.99 children 5 to 12, or $69.99 and $48.99 with No. 17; each includes a $3 preservation fee"},
            {"@type": "PropertyValue", "name": "Santa Express 2026", "value": "December 11 and 18 at 6:00 pm (diesel); December 12, 13, 19 and 20 at 10:00, 11:30, 1:00, 2:30, 4:00 and 5:30 (No. 17); December 22 and 23 at 3:00 and 5:00 pm (No. 17)"},
            {"@type": "PropertyValue", "name": "Locomotives", "value": "No. 17 William H. Simpson (replica 1860s steam, Kloke Locomotive Works, 2013); No. 6076 (EMD GP9, 1957); No. 32 (GE 80-ton)"},
            {"@type": "PropertyValue", "name": "Refunds", "value": "No refunds; tickets can be rebooked to another date"},
            {"@type": "PropertyValue", "name": "Checked", "value": "2026-12-08"}]
        n['amenityFeature'] = [{"@type": "LocationFeatureSpecification", "name": x, "value": True} for x in ["Train rides", "Steam locomotive", "Restrooms on board (D. Reed Anderson car)", "Wheelchair lift at New Freedom station", "Accessible restrooms at the station", "Gift shop", "Free parking nearby", "Seat selection when booking"]]
        n['containsPlace'] = [STATION]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": x["@id"]}} for x in trips]
        n['event'] = [{"@id": santa["@id"]}]
        n['publicAccess'] = True
    if 'Organization' in ts and nid.endswith('#operator'):
        n['foundingDate'] = "2006"; n['alternateName'] = "Steam into History"; n['nonprofitStatus'] = "https://schema.org/Nonprofit501c3"
        n['description'] = "Nonprofit heritage railroad founded as Steam into History by Bill Simpson and Reed Anderson; running excursions from New Freedom, Pennsylvania since June 1, 2013."
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#rides .ncx-sub", "#santa .ncx-fare"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Northern Central Railway of York, New Freedom train ride, New Freedom PA train, New Freedom railroad tickets, New Freedom train schedule, Santa Express New Freedom, No. 17 William H. Simpson, Howard Tunnel train, Hanover Junction, Lincoln Gettysburg railroad, Heritage Rail Trail, Steam into History"
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i + 1}", "url": f"{U}#faq-{i + 1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i + 1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
    graph.append(n)
graph += trips + [santa]
ld['@graph'] = graph
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

D = os.path.dirname(os.path.abspath(__file__))
CSS = open(os.path.join(D, 'ncx.css')).read(); JS = open(os.path.join(D, 'ncx.js')).read()
font = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zilla+Slab:wght@500;700&amp;display=swap">'
body = (toc + rides + xmas + engines + cars + story + trail + kids + year + visit + near + share + src + faq)
words = len(H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', lede + body))).split())
mins = max(1, round(words / 220))
meta = f'<p class="rtt-post__meta"><span>New Freedom, Pennsylvania &middot; Updated December 8, 2026 &middot; {mins} min read</span></p>'
NEW = (top + meta + badges + lede + verified + passrow + '\n</div>\n<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult ncx-page">' + body
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-pennsylvania">Back to train museums in Pennsylvania</a></nav>' + LD + '</div>' + font + CSS + JS)
open('/tmp/ncry/work/new.html', 'w').write(NEW)
open('/tmp/ncry/work/faq.json', 'w').write(json.dumps(FAQ))
open(os.path.join(D, SLUG + '.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', '', NEW[NEW.find('<p class="rtt-post__meta">'):]).replace('<!--', '')
vis_txt = H.unescape(re.sub(r'<[^>]+>', ' ', vis))
bad = [w for w in ['—', '–', '!', 'magical', 'Magical'] if w in vis_txt]
print('words', words, 'min', mins, 'bytes', len(NEW), 'bad', bad)
