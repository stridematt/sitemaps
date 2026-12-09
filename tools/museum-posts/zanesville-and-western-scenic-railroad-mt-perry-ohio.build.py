# Zanesville & Western Scenic Railroad (Mt. Perry OH): Dec 8 2026 upgrade into the A&M (amx) design, RULE ZERO + RULE ONE.
# Not Museum Verified, no kids mode, no custom coloring book: flip book, Bring Rally along, Amazon cards and the generic
# coloring box are dropped. Kept: crumb, meta, badges, highlights, glance, contact, socials, passport row, Don't miss,
# Only here, nearby, more for train families, claim box, sources, cross-links.
import json, re, html as H
SLUG = 'zanesville-and-western-scenic-railroad-mt-perry-ohio'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
O = open(W + 'orig.html').read()
AM = open('/tmp/am_repair.html').read()
CAL = json.load(open(W + 'cal12.json'))

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]
def one(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:80]); return s.replace(old, new)

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
TAG = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHB = 'https://fareharbor.com/embeds/book/zwsr/items/'
def fh(path, label, cls='amx-btn', key=''):
    return (f'<a class="{cls}" href="{FHB}{path}{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
            + (f' data-amx-book="{key}"' if key else '') + f'>{label}{NT}</a>')
SITE = 'https://zwsr.org/'
CDN = 'https://zwsr-cdn.s3.us-east-2.amazonaws.com/images/events/christmas-train/'
FS = 'https://cdn.filestackcontent.com/'
def photo(src, w, h, alt, cap, credit='Zanesville &amp; Western Scenic Railroad'):
    return (f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')
fsimg = lambda hdl, w=1200: f'{FS}rotate=deg:exif/resize=width:{w}/{hdl}'
RIDE_PAGE = '/christmas-train-rides/ohio/santa-train-mount-perry'
I = {'santa': 539852, 'ride': 254401, 'wine': 451275, 'rob': 529138, 'pumpkin': 529141, 'coal': 529150, 'gift': 254415,
     'hobo': 539849, 'dog': 609527, 'school': 610154, 'vets': 719110, 'open': 719113, 'family': 719115}

# ---------- pieces kept from the original ----------
badges = between(O, '<p class="rtt-mu-badges">', '</p>')
hl = between(O, '<ul class="rtt-mp-hl"', '</ul>')
glance = between(O, '<div class="rtt-route-facts rtt-mp-glance">', '</dl>')
contact = between(O, '<div class="rtt-mp-contact" id="contact">', '</div></div></div>')[:-len('</div></div>')]
prow = between(O, '<p class="rtt-mp-row">', '</span></span></p>')
dm = between(O, '<div class="rtt-mp-dm">', '</ol></div>')
only = between(O, '<aside class="rtt-mp-unique rtt-rv"', '</aside>')
more = between(O, '<div class="rtt-route-more">', '</ul></div>')
claim = between(O, '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', '</p></div>')
near = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
XL = O[O.index('<!-- rtt-crosslinks -->'):]
for bad in ['coloring-pages', 'amazon.com']:
    assert bad not in more + claim + near + XL + dm + only, bad

hl = one(hl, '<li>Adults $10, kids 3 to 13 $7</li>', '<li>Santa Train Dec 12, 13, 19, 20</li><li>Adults $10, kids 3 to 13 $7</li>')
glance = re.sub(r'(<dt>Hours</dt><dd>)[^<]*(</dd>)', r'\1No set open hours: trains run on scheduled dates only. Summer and fall weekends, August to October, leave hourly from noon to 4 pm; Santa Trains leave hourly from 1 to 6 pm on December 12, 13, 19 and 20, 2026\2', glance)
glance = re.sub(r'(<dt>Admission</dt><dd>)[^<]*(</dd>)', r'\1Adults 14 and up $10, ages 3 to 13 $7, 2 and under free. Santa Train $7 and $4 with a new toy or food pantry donation; wine evenings $50, or $95 for two\2', glance)
glance = re.sub(r'(<dt>Seasonal events</dt><dd>)[^<]*(</dd>)', r'\1Opening Weekend, Dog Daze of Summer, Back to School Daze, Hobo Camp, Family Weekend, Wine Tasting, Pumpkin Train, Veterans Day, A Coal Miner&rsquo;s Story, Train Robbery, Santa Train\2', glance)
glance = re.sub(r'(<dt>Plan for</dt><dd>)[^<]*(</dd>)', r'\1About an hour: a 40-minute ride plus 15 to 20 minutes to park, cross the road and check in\2', glance)
glance = re.sub(r'(<dt>Accessibility</dt><dd>)[^<]*(</dd>)', r'\1A ramp handles most walkers, but narrow aisles limit wheelchair access; call or use the contact form first. Porta-Potty on the boarding platform, no restroom on the train.\2', glance)
assert 'Santa Trains leave hourly' in glance and 'Porta-Potty' in glance and 'Train Robbery' in glance
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
near = one(near, '<h2 id="nearby">More rail stops in Southeast Ohio</h2>', '<h2 id="nearby">Other trains within an hour of Mt. Perry</h2>')
intro_old = near[near.index('<p>'):near.index('</p>') + 4]
near = one(near, intro_old, '<p>Mt. Perry sits in the hill country between Columbus and Zanesville, so a second train stop is never far. The nearest is the <a href="/museums/buckeye-lake-museum-ohio">Buckeye Lake Museum</a>, roughly 14 miles northwest, for railroad exhibits rather than a ride. If the kids want a longer train after this short one, the <a href="/museums/hocking-valley-scenic-railway-nelsonville-ohio">Hocking Valley Scenic Railway</a> in Nelsonville is about 29 miles south and the <a href="/museums/byesville-scenic-railway-ohio">Byesville Scenic Railway</a> about 36 miles east; both run their own holiday trains. The whole state is mapped on <a href="/museums/train-museums-ohio">our Ohio train museums page</a>.</p>')

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 13 min read', pre)
assert 'December 8, 2026' in pre
badges = re.sub(r'Weekends August to October, 12 to 4 pm, plus select November and December dates', 'Santa Train December 12, 13, 19 and 20, hourly 1 to 6 pm; weekends August to October', badges)
assert 'Santa Train December 12' in badges, badges
lede = ('<p class="rtt-post__lede">The Zanesville &amp; Western Scenic Railroad is a volunteer-run train in Mt. Perry, Ohio, that rolls 40 minutes out and back on the Glass Rock Spur, '
        'an old coal and silica-sand branch in the woods of Perry County. Four December days are left for its Santa Train in 2026, with a departure every hour from 1 to 6 pm.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
slots = {}
for wk in CAL['calendar']['weeks']:
    for d in wk['days']:
        for a in d.get('availabilities', []):
            if a.get('is_bookable') and not a.get('is_sold_out'):
                slots.setdefault(a['start_at'][:10], []).append((a['start_at'][11:16], a['pk']))
DAY = {'2026-12-12': 'Sat, Dec 12', '2026-12-13': 'Sun, Dec 13', '2026-12-19': 'Sat, Dec 19', '2026-12-20': 'Sun, Dec 20'}
HR = {'13:00': '1 pm', '14:00': '2 pm', '15:00': '3 pm', '16:00': '4 pm', '17:00': '5 pm', '18:00': '6 pm'}
assert sorted(slots) == sorted(DAY), sorted(slots)
def board():
    out = []
    for d in sorted(slots):
        note = 'after dark' if True else ''
        btns = ''.join(fh(f'{I["santa"]}/availability/{pk}/book/', HR[t], 'amx-chip', f'santa-{d[8:]}-{t[:2]}') for t, pk in slots[d])
        out.append(f'<li><b>{DAY[d]}</b><span>Six trains, the last two in the dark<br>{btns}</span></li>')
    return '<ul class="amx-cal zws-board" role="list">' + ''.join(out) + '</ul>'
NSLOT = sum(len(v) for v in slots.values())

xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="zws-xmas-h"><h2 id="zws-xmas-h">Santa rides the Glass Rock Spur</h2>
<p>For three weekends each December the little Perry County train gets strung with lights inside and out and Santa and Mrs. Claus ride along. It is the same unhurried 40-minute trip the railroad runs all fall, only now there are candy canes and carols, Santa makes his way down the coach, and every child walks off the train with a present. The December 5 and 6 trains have already run. Below is every departure still on the 2026 calendar, {NSLOT} in all, read from the railroad&rsquo;s FareHarbor calendar on December 8, 2026, when every one of them still showed open seats. Tap a time to go straight to that train.</p>
{board()}
<p class="amx-note">December sunset in Mt. Perry comes a little after 5 pm, so the 5 and 6 pm trains are the ones that show off the lights. The train runs rain or shine and the open-air car is open air in December too: bundle up or pick the inside coach.</p>
<div class="amx-depots"><div>{photo(CDN + "santa-with-kids.jpeg", 750, 1000, "Santa in a red suit and white beard sitting among excited children in a passenger coach strung with lights and Christmas garland", "Santa and young riders inside the decorated coach.")}</div><div>{photo(CDN + "train-full-of-people.jpeg", 720, 480, "Families bundled in coats and hats on the benches of the open-air car, its railings wrapped in garland and lights, waving at the camera", "The open-air car on a Santa Train, garland and all.")}</div></div>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>40</b><span>minutes, all ages</span></div><div class="amx-trip__b"><h3>Santa Train Ride</h3><p class="amx-trip__k">Saturdays and Sundays, December 12, 13, 19 and 20, 2026, leaving at 1, 2, 3, 4, 5 and 6 pm</p><p>You board at 5700 State Route 204 and choose your seat: open-air benches or padded vintage coach seats inside. The railroad promises treats and gifts from Santa; families who have ridden describe Santa and Mrs. Claus coming around the train, candy handed out along the way, and a present for each child on the way off. One Columbus family who came with a 3 year old and a 1 year old called it &ldquo;an older, unassuming train&rdquo; that the volunteers had decorated nicely, and a fun and different way for small kids to meet Santa. FareHarbor holds each seat for a one-hour slot, so plan the hour, not just the ride.</p><div class="amx-trip__act">{fh(f"{I['santa']}/calendar/2026/12/", "See every Santa Train seat", "amx-btn amx-btn--go", "santa")}<a class="amx-btn" href="{RIDE_PAGE}">Our Mt. Perry Santa Train guide</a></div></div></li>
</ol>
<h3 class="amx-h3">What the Santa Train costs</h3>
<div class="amx-tbl zws-tbl"><table><caption class="rtt-sr">Santa Train fares as posted December 8, 2026</caption><thead><tr><th scope="col">Rider</th><th scope="col">Ticket</th><th scope="col">With a donation</th><th scope="col">Good to know</th></tr></thead><tbody>
<tr><th scope="row">Adults, 14 and up</th><td>$10</td><td>$7</td><td>Same price inside or in the open-air car</td></tr>
<tr><th scope="row">Children 3 to 13</th><td>$7</td><td>$4</td><td>Sold as Youth seats on FareHarbor</td></tr>
<tr><th scope="row">Children 2 and under</th><td>Free</td><td>Free</td><td>Add them to your booking so they have a place</td></tr>
</tbody></table></div>
<p>The donation is a new, unwrapped children&rsquo;s toy in its original packaging or something for the local food pantry. If you book online, you pay the full fare and the discount comes off at check-in when you hand the donation over. The railroad says all proceeds go to charity. That makes it one of the least expensive Santa trains in the state, and families keep saying so in their reviews.</p>
{photo(CDN + "train-at-night.jpeg", 896, 474, "The Zanesville and Western train at night, its coaches outlined in blue, red and white Christmas lights beside a dark country road", "The Santa Train lit up after dark along Route 204.")}
<p class="amx-note">Dates, times and fares from zwsr.org (home page schedule and Santa Train page) and the railroad&rsquo;s FareHarbor calendar, checked December 8, 2026. More holiday rides around the state are in our <a href="/blog/christmas-train-ride-ohio">Ohio Christmas train rides</a> list.</p></section>
'''

# ---------- 2. History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="zws-story-h"><h2 id="zws-story-h">From Zigzag &amp; Wobble to a volunteer Sunday line</h2>
<p>The tracks behind the Mt. Perry boarding platform belong to a railroad that first went into the ground as the Columbus and Eastern, chartered in 1882, and later became the Zanesville &amp; Western Railway, which by 1902 reached across southeastern Ohio from Columbus to the area&rsquo;s coal and clay mines. Locals had their own name for it: the Zigzag &amp; Wobble. Its trains carried coal mined around the region and silica sand dug at Glass Rock to the factories that made glass, pottery, dinnerware and fire brick. The branch toward Glass Rock, the one today&rsquo;s train still rides, is known as the Glass Rock Spur.</p>
<p>By the 2000s the spur was abandoned and owned by the State of Ohio. In 2006 Bill and Pat Ratz heard about it from a friend, Ron Jedlicka, who had helped found the Buckeye Central Scenic Railroad. That line had run out of Hebron from 1982, then loaned its train to Byesville in 2003 until the Byesville Scenic Railway bought its own equipment in 2006. When the Ratzes drove down to look, the track was so overgrown that in places they could not see it. They decided to bring passenger trains back anyway.</p>
<ul class="amx-cal" role="list">
<li><b>1882</b><span>The Columbus and Eastern Railroad is chartered; it becomes part of the Zanesville &amp; Western Railway.</span></li>
<li><b>1902</b><span>The Z&amp;W reaches across southeastern Ohio, hauling coal and Glass Rock silica sand.</span></li>
<li><b>2006</b><span>Bill and Pat Ratz find the abandoned, state-owned spur under the brush near Mt. Perry.</span></li>
<li><b>2008</b><span>The Zanesville and Western Scenic Railroad begins, a few miles off Interstate 70 on State Route 204.</span></li>
<li><b>Today</b><span>A full calendar of themed weekends from August to December, crewed entirely by volunteers.</span></li></ul>
{photo(fsimg("xGAsZfAwQnar8QvwLrpn", 1200), 1200, 632, "A red open-air car, a green and cream coach and a red caboose rolling along the track beside a country road on a sunny fall day", "Open-air car, coach and caboose on a bright fall afternoon.")}
<p>The first thing Bill bought was a locomotive built for the U.S. Navy in 1941. Next came a 1920 coach from Indiana, fitted with seats from the Long Island Rail Road that the volunteers have been re-covering as time allows, and then a transfer caboose. All three came to Mt. Perry by highway. Equipment from the old Buckeye Central came down by rail, including the flat car that became the open-air car, and volunteer Scott Dunbar, who met Ron at a train meeting, brought the mechanical skills to keep everything running. A 2021 profile by the travel writer Gypsy Bev describes the route as about three and a half miles from Mt. Perry toward East Fultonham, along Jonathan Creek, and the crew&rsquo;s long-term hope of 12 miles of track and 13 bridges.</p>
<p>The trains still run because people keep showing up to work. Every spring the track is sprayed so the train rides smoothly, branches are trimmed back from the open car, and the volunteers, from conductor to ticket agent, are the ones riders single out in nearly every review on the railroad&rsquo;s site.</p>
{photo(fsimg("CUkGxresQ4iSXxIGCKYf", 1200), 1200, 631, "A rusty steel truss railroad bridge at the end of a straight track running through thick green summer woods", "A truss bridge on the line through the Perry County woods.")}
</section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at the Zanesville &amp; Western">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
def trip(n, unit, title, when, body, btns, xm=False):
    return (f'<li class="amx-trip{" amx-trip--xmas" if xm else ""}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p><div class="amx-trip__act">{btns}</div></div></li>')
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="zws-ways-h"><h2 id="zws-ways-h">Eleven reasons to come back before Santa</h2>'
        '<p>Outside December, every trip is the same 40-minute run on the Glass Rock Spur; what changes from weekend to weekend is what happens on board or at the stop. The 2026 dates below come from the operating schedule on zwsr.org, read December 8, 2026. The next season&rsquo;s dates had not been posted yet, so treat them as the pattern to expect.</p><ol class="amx-list" role="list">'
 + trip(12, 'to 4 pm, hourly', 'The regular train ride', 'Saturdays and Sundays, early August to late October; in 2026 also every plain weekend between the events',
        'The basic trip: board on the hour, ride out through woods and farmland, come back. $10 for adults, $7 for ages 3 to 13, under 3 free. Tickets can be bought ahead or when you arrive.',
        fh(f"{I['ride']}/calendar/", 'Book a train ride', 'amx-btn amx-btn--go', 'ride'))
 + trip(1, 'weekend in August', 'Opening Weekend', 'August 1 and 2, 2026, noon to 4 pm',
        'The first rides of the summer. Kids get free goodie bags with small surprises such as pull-back cars, blowers and sticky hands.',
        fh(f"{I['open']}/calendar/", 'Opening Weekend', 'amx-btn', 'open'))
 + trip(2, 'weekends for dogs and kids', 'Dog Daze of Summer and Back to School Daze', 'Dog Daze August 8 and 9; Back to School Daze August 15 and 16, 2026',
        'Dog Daze invites you to bring the family dog out of the hot doghouse for a ride. On Back to School Daze, one last summer ride before classes start, kids 13 and under ride free.',
        fh(f"{I['dog']}/calendar/", 'Dog Daze', 'amx-btn', 'dog') + fh(f"{I['school']}/calendar/", 'Back to School Daze', 'amx-btn', 'school'))
 + trip(2, 'Hobo Camp weekends', 'Hobo Camp', 'August 29 and 30 and September 26 and 27, 2026',
        'Riders step off into a recreated Depression-era hobo camp, where volunteers in character serve wienies and beans heated over the campfire, with water, and explain the code of ethics, signs and symbols that rail-riding hobos used.',
        fh(f"{I['hobo']}/calendar/", 'Book Hobo Camp', 'amx-btn amx-btn--go', 'hobo'))
 + trip(1, 'Labor Day weekend', 'Family Weekend', 'September 5 and 6, 2026',
        'Bring your own picnic lunch to make a day of it; the railroad supplies a treat for the kids.',
        fh(f"{I['family']}/calendar/", 'Family Weekend', 'amx-btn', 'family'))
 + trip(21, 'and over only', 'Wine Tasting', 'September 11, 12, 18 and 19, 2026, 6 to 8 pm, inside seating only',
        'An evening ride for grown-ups at $50 a person or $95 for two. On the Saturdays with a wine train, the family rides that afternoon stop at 2 pm.',
        fh(f"{I['wine']}/calendar/", 'Wine Tasting', 'amx-btn', 'wine'))
 + trip(4, 'October weekends', 'Pumpkin Train', 'October 3 and 4, 10 and 11, 17 and 18, 24 and 25, 2026, noon to 4 pm',
        'The ride runs out to a pumpkin patch through the fall color. Earlier seasons let each child walk into the field to pick a pumpkin; check the event page for what the current year includes. Regular fares apply.',
        fh(f"{I['pumpkin']}/calendar/", 'Book the Pumpkin Train', 'amx-btn amx-btn--go', 'pumpkin') + '<a class="amx-btn" href="/blog/halloween-train-ride-ohio">Ohio fall and Halloween trains</a>')
 + trip(2, 'November days', 'Veterans Day and A Coal Miner&rsquo;s Story', 'Veterans Day ride November 7; A Coal Miner&rsquo;s Story November 14, 2026 (inside seating only)',
        'Veterans ride free on the Veterans Day train, a thank-you ride along the Glass Rock line. A Coal Miner&rsquo;s Story brings aboard Dave Adair, a coal mining and railroad historian, with stories of the miners of the Little Cities of Black Diamonds; each rider gets a diamond in the rough.',
        fh(f"{I['vets']}/calendar/", 'Veterans Day', 'amx-btn', 'vets') + fh(f"{I['coal']}/calendar/", 'A Coal Miner&rsquo;s Story', 'amx-btn', 'coal'))
 + trip(1, 'old-time holdup', 'Train Robbery', 'On the event list, with no date on the 2026 schedule',
        'An 1800s-style robbery with horses and masked riders, mixing drama and comedy, at regular fares. Watch the schedule for when it returns.',
        fh(f"{I['rob']}/calendar/", 'Train Robbery', 'amx-btn', 'rob'))
 + '</ol>' + '<div class="amx-depots"><div>' + photo(fsimg("RDzJOfhlTdW3XjJ14vWy", 999), 999, 526, "Children sitting in a harvested field with pumpkins they picked, smiling at the camera", "The pumpkin patch stop in October.")
 + '</div><div>' + photo(fsimg("Ag06H8QuRYui7gJmcn26", 1200), 1200, 1023, "Volunteers dressed as Depression-era hobos in patched coats and shawls standing beside the train with two children holding bowls", "Hobo Camp volunteers in costume beside the coach.") + '</div></div>'
 + '<p>Groups are welcome too: school and church groups, bus tours, birthday parties, family reunions, retirement parties and even weddings. The railroad prices group events one by one, so ' + ext(SITE + '#contact', 'use its contact form') + ' with the event and the dates you want. FareHarbor also sells gift cards good on any ride.</p></section>\n')

seats = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="zws-cars-h"><h2 id="zws-cars-h">Bench or coach: picking your seat</h2>'
 '<p>The train is short, a diesel switcher with an open-air car, the coach and a caboose, and the railroad sells two kinds of seat at the same price. Most events let you choose; wine evenings and A Coal Miner&rsquo;s Story are inside only.</p>'
 '<dl class="amx-roster">'
 '<div><dt><b>Open-air car</b><span>Bench seats</span></dt><dd>Built on a flat car that came from the Buckeye Central and freshened with bright paint. Wind, the sound of the engine and nothing between you and the trees: the seat most kids want, and the coldest one in December.</dd></div>'
 '<div><dt><b>Vintage coach</b><span>Indiana, 1920</span></dt><dd>Padded seats from the Long Island Rail Road. The better pick for babies, rain or a Santa Train after dark, and the car Santa works his way through.</dd></div>'
 '<div><dt><b>Locomotive</b><span>Built 1941</span></dt><dd>A diesel built for the U.S. Navy, the railroad&rsquo;s first purchase. On a 2021 visit, engineer Scott had diesel No. 4541 at the head of the train.</dd></div>'
 '<div><dt><b>Transfer caboose</b><span>Red</span></dt><dd>The last of Bill Ratz&rsquo;s three purchases, trucked in like the others, and the red car at the end of the train.</dd></div></dl>'
 '<h3 class="amx-h3">Fares outside December</h3>'
 '<div class="amx-tbl zws-tbl zws-t3"><table><caption class="rtt-sr">Zanesville and Western fares as posted December 8, 2026</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Price</th><th scope="col">Applies to</th><th scope="col">Note</th></tr></thead><tbody>'
 '<tr><th scope="row">Adult, 14 and up</th><td>$10</td><td>Regular and themed rides</td><td>Inside or open-air</td></tr>'
 '<tr><th scope="row">Child, 3 to 13</th><td>$7</td><td>Regular and themed rides</td><td>Free on Back to School Daze</td></tr>'
 '<tr><th scope="row">Child, 2 and under</th><td>Free</td><td>Every family ride</td><td>No ticket price</td></tr>'
 '<tr><th scope="row">Veteran</th><td>Free</td><td>Veterans Day ride</td><td>Each November</td></tr>'
 '<tr><th scope="row">Wine Tasting</th><td>$50</td><td>Per person, 21 and up</td><td>$95 for two</td></tr>'
 '</tbody></table></div>'
 + '<div class="amx-depots"><div>' + photo(CDN + "train-in-snow.jpeg", 1500, 948, "A long blue heritage passenger coach with a cream roof parked on snowy track beside bare winter trees", "A coach in the snow at Mt. Perry.")
 + '</div><div>' + photo(CDN + "santa-on-train.jpeg", 640, 960, "Santa standing on the front platform of the green diesel locomotive, waving, with a wreath on the engine", "Santa arriving on the front of the engine.") + '</div></div>'
 + '<p class="amx-note">Equipment history from Gypsy Bev&rsquo;s 2021 visit with Bill Ratz; seating and fares from zwsr.org, read December 8, 2026. FareHarbor shows your final total before you pay.</p></section>\n')

ycal = [('August', 'Opening Weekend, Dog Daze of Summer, Back to School Daze, Hobo Camp'),
        ('September', 'Family Weekend over Labor Day, four Wine Tasting evenings, a second Hobo Camp'),
        ('October', 'Pumpkin Train every weekend'),
        ('November', 'Veterans Day ride, A Coal Miner&rsquo;s Story'),
        ('December', 'Santa Train on three weekends, 1 to 6 pm'),
        ('January to July', 'No public trains; the volunteers work on track and cars and post the next schedule')]
opts = [('santa-2027', 'Santa Train 2027', True), ('opening-2027', 'Opening Weekend', False), ('pumpkin', 'Pumpkin Train', False),
        ('hobo', 'Hobo Camp', False), ('wine', 'Wine Tasting evenings', False), ('schedule-2027', 'The 2027 schedule', True)]
FINE_OLD = None
year_alert_tail = None
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="zws-year-h"><h2 id="zws-year-h">Perry County&rsquo;s train year and seat alerts</h2>
<p>The season is short and predictable: weekends from the first Saturday in August to the end of October, then a handful of dates in November and December. Here is how 2026 ran.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
{photo(CDN + "train-coming-to-station.jpeg", 1500, 903, "The green locomotive, trimmed with Christmas lights, pulling into the snowy boarding area at night past a crossing sign", "The Santa Train easing back into the boarding area.")}
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="zws-alert-h"><h3 id="zws-alert-h">Hear when Mt. Perry posts the next dates</h3><p>The 2027 schedule usually appears before summer. Tick what you would ride and we will send one short note when the railroad opens it.</p>
<fieldset><legend class="rtt-sr">Rides to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This note comes from Rally Takes the Train, a family train guide with no tie to the Zanesville &amp; Western. Every email has a one-click unsubscribe. <a href="/privacy">How we handle email</a></p><p class="amx-alert__ok" role="status" hidden></p></form>
</section>
'''

# ---------- 4. Kids, before you go ----------
kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="zws-kids-h"><h2 id="zws-kids-h">Which Mt. Perry ride fits your child</h2>
<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>Any ride works: 40 minutes is short, under 3 rides free, and a reviewer who brought a 1 year old to the Santa Train called it a cute little getaway. Sit inside the coach and bring a change of clothes; the only restroom is a Porta-Potty on the platform.</span></li>
<li><b>3 to 7</b><span>Santa Train, Pumpkin Train or Opening Weekend, the ones with something to take home. Try the open-air benches when the weather is mild.</span></li>
<li><b>8 to 12</b><span>Hobo Camp, A Coal Miner&rsquo;s Story or the Train Robbery, when the ride comes with a story and characters. Back to School Daze is free for them.</span></li>
<li><b>Dog lovers</b><span>Dog Daze of Summer in August, though leashed, friendly dogs are welcome on any ride.</span></li></ul>
{photo(CDN + "santa-train-aisle.jpeg", 563, 1000, "Santa walking down the aisle of the crowded coach under blue lights as children in winter coats turn to watch him", "Santa coming down the aisle.")}
<p>A game for the ride: the railroad says the train passes woods and farmland, so give each child a job before you leave, counting cows, barns or bridges, and compare totals on the way back.</p></section>
'''

MAP = 'https://www.google.com/maps/search/?api=1&amp;query=5705%20State%20Route%20204%2C%20Mt.%20Perry%2C%20OH%2043760'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="zws-before-h"><h2 id="zws-before-h">Before you cross State Route 204</h2>
<div class="amx-depots"><div><h3>Where to park</h3><p>Park across the road at 5705 State Route 204, Mt. Perry, OH 43760, then walk over to the train. Earlier visitors knew it as the Mt. Perry Foods lot. {ext(MAP, "Open in Maps")}</p></div>
<div><h3>Where to board</h3><p>The train boards at 5700 State Route 204, which is the address the railroad gives for itself. From Interstate 70, Exit 142 is a few miles north. Columbus is roughly an hour west and Zanesville about half an hour east.</p></div></div>
<ul class="amx-dos" role="list"><li><b>Arrive 15 to 20 minutes early.</b> The website asks for 15 minutes or more; the FareHarbor booking notes say 20. Aim for 20, especially with a donation to hand in.</li><li><b>Rain or shine.</b> The train runs in any weather, so dress for the open car if you want it.</li><li><b>One restroom, on the ground.</b> A Porta-Potty on the boarding platform, serviced weekly; none on the train.</li><li><b>Limited access.</b> A ramp handles most walkers, but narrow aisles limit wheelchairs. Get in touch before you come.</li><li><b>Dogs are fine.</b> Leashed, sociable and cleaned up after.</li><li><b>Buy ahead or at the train.</b> Both work; buying ahead holds a seat on busy Santa and pumpkin weekends.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Times, fares and policies as the railroad posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}</section>
'''

support = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="zws-people-h"><h2 id="zws-people-h">Who runs the train</h2>
<p>The Zanesville &amp; Western Scenic Railroad, Inc. has no paid crew. Volunteers drive the engine, punch tickets, play hobos and robbers, guide riders and keep the track clear, and the railroad says there are openings for conductors, engineers, train guides and ticket agents. Its five-star reviews read like thank-you notes to them: knowledgeable, friendly, kind, and generous with candy. The best ways to help are to ride, bring a group, and follow the railroad on Facebook, where new dates show up first.</p>
<div class="amx-trip__act">{ext(SITE + "#contact", "Volunteer or ask a question", "amx-btn")}{ext("https://www.facebook.com/ZanesvilleWestern/", "Zanesville &amp; Western on Facebook", "amx-btn")}{fh(f"{I['gift']}/", "Gift cards", "amx-btn", "gift")}</div></section>
'''

share = '''<aside class="amx amx-share" aria-labelledby="zws-share-h" data-ke-skip><img src="https://zwsr-cdn.s3.us-east-2.amazonaws.com/images/events/christmas-train/train-full-of-people.jpeg" alt="" width="720" height="480" loading="lazy" decoding="async"><div><h2 id="zws-share-h">Rounding up cousins for Santa?</h2><p>Send the family the Mt. Perry times, the toy-donation discount and the parking tip in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native">Share this page</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
srcs = [(SITE, 'home page, 2026 operating schedule, pricing and FAQ'), (SITE + 'events/santa-train', 'Santa Train'), (SITE + 'events/hobo-camp', 'Hobo Camp'),
        (SITE + 'events/coal-miner', 'A Coal Miner&rsquo;s Story'), (SITE + 'events/train-robbery', 'Train Robbery'), (SITE + 'events/opening-day-celebration', 'Opening Weekend')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis)
       + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">Zanesville &amp; Western: {t}{NT}</a></li>' for h, t in srcs)
       + f'<li><a href="{FHB}{I["santa"]}/calendar/2026/12/{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>Zanesville &amp; Western on FareHarbor{NT}</a></li>'
       + '<li><a href="https://gypsyroadtrip.com/2021/10/09/ride-the-rails-to-the-pumpkin-patch-on-zanesville-and-western-scenic-railroad/" target="_blank" rel="noopener">Gypsy Road Trip: Ride the Rails to the Pumpkin Patch (October 9, 2021)' + NT + '</a></li>'
       + '<li><a href="https://ocj.com/2022/05/a-ride-through-history-of-southern-ohios-scenic-railways/" target="_blank" rel="noopener">Ohio&rsquo;s Country Journal: A ride through history of Southern Ohio&rsquo;s scenic railways (May 18, 2022)' + NT + '</a></li>'
       + '<li><a href="https://archive.org/details/pastpresentofcit00suto" target="_blank" rel="noopener">Past and Present of the City of Zanesville and Muskingum County, Ohio (1905)' + NT + '</a></li>'
       + '</ul><p>Dates, fares and policies come from the railroad&rsquo;s own website and FareHarbor calendar, read December 8, 2026. The railroad&rsquo;s founding story comes from Gypsy Bev&rsquo;s 2021 interview with founder Bill Ratz and Ohio&rsquo;s Country Journal; the 1882 charter from the 1905 county history. Photos are the railroad&rsquo;s own, from zwsr.org and its FareHarbor listing.</p></details>')

FAQ = [
 ("When is the Zanesville &amp; Western Santa Train in 2026?", f"On Saturdays and Sundays December 5 and 6, 12 and 13, and 19 and 20, 2026, with trains leaving every hour from 1 to 6 pm. December 5 and 6 have passed; on December 8 every remaining departure still showed seats on FareHarbor. See our <a href=\"{RIDE_PAGE}\">Mt. Perry Santa Train guide</a>."),
 ("How much is the Santa Train in Mt. Perry?", "$10 for ages 14 and up, $7 for ages 3 to 13, and free for 2 and under. Bring a new, unwrapped toy in its original packaging or a food pantry donation and it drops to $7 and $4. If you buy online, the discount is given at check-in when you bring the donation."),
 ("What happens on the Santa Train?", "It is a 40-minute ride on a train decorated inside and out. Santa and Mrs. Claus come through the cars, kids get treats along the way, and each child gets a gift from Santa. You can sit in the open-air car or the heated vintage coach."),
 ("Where is the Zanesville &amp; Western Scenic Railroad?", "At 5700 State Route 204, Mt. Perry, Ohio 43760, in Perry County southwest of Zanesville and a few miles south of Interstate 70. You park across the street at 5705 State Route 204."),
 ("How long is the Zanesville train ride?", "About 40 minutes round trip, out and back on the Glass Rock Spur through woods and farmland. With parking and check-in, plan about an hour."),
 ("When does the Mt. Perry train run?", "Saturdays and Sundays from early August through the end of October, leaving every hour from noon to 4 pm, plus a few November dates and the December Santa Train weekends. There are no public trains from January to July."),
 ("How much are Zanesville &amp; Western tickets?", "Regular rides are $10 for adults 14 and up, $7 for children 3 to 13, and free for 2 and under. Wine Tasting evenings are $50 per person or $95 for two, and veterans ride free on the Veterans Day ride. You can buy online or when you arrive."),
 ("What do reviews say about the Zanesville &amp; Western Scenic Railroad?", "Riders praise the volunteers above all: friendly, knowledgeable and kind. Families say small kids love it and that it is a good time for the price. A few note that the train goes slowly and the ride is short, which most count in its favor."),
 ("Where can I see photos of the Zanesville &amp; Western?", "The railroad's event pages on zwsr.org carry photos of the Santa Train, Hobo Camp and the Pumpkin Train, and its Facebook page posts current ones. This page shows several of the railroad's own photos, with credit."),
 ("What is the Glass Rock Spur?", "The branch the train runs on, part of the old Zanesville &amp; Western Railway, nicknamed the Zigzag &amp; Wobble. It carried coal and silica sand from Glass Rock to glass, pottery, dinnerware and fire brick makers. It was abandoned and state-owned when the volunteers began restoring it in 2006."),
 ("Who started the Zanesville &amp; Western Scenic Railroad?", "Bill and Pat Ratz, after their friend Ron Jedlicka, a founder of the Buckeye Central Scenic Railroad, told them about the abandoned track in 2006. With volunteer Scott Dunbar and others, they began running trains in 2008."),
 ("Can I bring my dog on the train?", "Yes. The railroad calls itself pet friendly: well-behaved dogs can ride if they are leashed, comfortable around people, and cleaned up after. Dog Daze of Summer in August is built around them."),
 ("Is the train wheelchair accessible?", "Only partly. A ramp works for most walkers, but narrow aisles limit wheelchair access. Contact the railroad with your needs before you visit."),
 ("Is there a bathroom on the train?", "No. There is a Porta-Potty on the boarding platform, serviced weekly."),
 ("Does the Zanesville &amp; Western have a Pumpkin Train?", "Yes, every October weekend from noon to 4 pm at regular fares. In 2026 it ran October 3 and 4, 10 and 11, 17 and 18, and 24 and 25, out to a pumpkin patch."),
 ("Can we book a birthday party or group ride?", "Yes. The railroad hosts school, church and bus groups, birthday parties, reunions, retirement parties and weddings, and quotes group prices one by one. Use the contact form on zwsr.org with your dates."),
 ("What other trains are near Mt. Perry?", "The Hocking Valley Scenic Railway in Nelsonville is about 29 miles south and the Byesville Scenic Railway about 36 miles east; both run holiday trains. The Buckeye Lake Museum, about 14 miles away, has railroad exhibits."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Mt. Perry train rides: <em>{len(FAQ)} questions families ask</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "Santa Train"), ("story", "The Glass Rock story"), ("trips", "Other rides"), ("cars", "Seats and fares"),
    ("year", "Calendar and alerts"), ("kids", "Rides by age"), ("before", "Before you go"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
MUS = {"@id": U + '#museum'}
def tt(idk, name, desc, low, high, url, dur, extra=None):
    n = {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": MUS, "touristType": "Families",
         "offers": {"@type": "AggregateOffer", "lowPrice": low, "highPrice": high, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/InStock"}}
    if dur: n["duration"] = dur
    if extra: n.update(extra)
    return n
trips = [
 tt('santa-train', 'Santa Train Ride', '40-minute decorated train ride on the Glass Rock Spur with Santa and Mrs. Claus, treats and a gift for each child. December 12, 13, 19 and 20, 2026, hourly 1 to 6 pm; $7 and $4 with a toy or food donation.', 0, 10, SITE + 'events/santa-train', 'PT40M'),
 tt('train-ride', 'Glass Rock Spur train ride', '40-minute out-and-back ride through Perry County woods and farmland, weekends August to October, hourly noon to 4 pm.', 0, 10, SITE, 'PT40M'),
 tt('pumpkin-train', 'Pumpkin Train', '40-minute October weekend ride to a pumpkin patch.', 0, 10, SITE + 'events/pumpkin-train', 'PT40M'),
 tt('hobo-camp', 'Hobo Camp', 'Train ride with a stop at a recreated Depression-era hobo camp with campfire wienies and beans.', 0, 10, SITE + 'events/hobo-camp', 'PT40M')]
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        n['description'] = 'Volunteer-run heritage railroad in Mt. Perry, Ohio, offering 40-minute excursions on the Glass Rock Spur of the old Zanesville & Western Railway, with themed weekends from August to October and a Santa Train each December.'
        n['priceRange'] = '$7 to $10; under 3 free'
        n['isAccessibleForFree'] = False
        n['foundingDate'] = '2008'
        n['founder'] = [{"@type": "Person", "name": "Bill Ratz"}, {"@type": "Person", "name": "Pat Ratz"}]
        n['petsAllowed'] = True
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("Santa Train 2026", "December 5, 6, 12, 13, 19, 20; hourly 1 to 6 pm; $10 ages 14+, $7 ages 3 to 13, $7 and $4 with a new toy or food donation"),
            ("Regular fares", "Adults 14+ $10; ages 3 to 13 $7; 2 and under free"),
            ("Ride length", "About 40 minutes round trip"),
            ("Season", "Saturdays and Sundays August to October, noon to 4 pm hourly, plus select November and December dates"),
            ("Parking", "Across the street at 5705 State Route 204"),
            ("Accessibility", "Ramp for most walkers; narrow aisles limit wheelchairs; Porta-Potty on platform")]]
        n['image'] = [fsimg("xGAsZfAwQnar8QvwLrpn", 1600), CDN + "train-in-snow.jpeg", CDN + "train-at-night.jpeg"]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k", "#christmas .zws-tbl"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Zanesville and Western Scenic Railroad, Zanesville train ride, Mt. Perry train ride, Santa Train Zanesville Ohio, Glass Rock Spur, Zanesville Western Scenic Railroad reviews, Pumpkin Train Mt. Perry, Ohio Santa train"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += trips
assert not any(n.get('@type') == 'Event' for n in ld['@graph'])
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- CSS / JS from A&M ----------
FONT = between(AM, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
CSS = between(AM, '<style id="amx-css">', '</style>')
REP = between(AM, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
JS = between(AM, '<script id="amx-js">', '</script>')
REP = '\n'.join(l for l in REP.split('\n') if not any(k in l for k in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'rtt-free', 'rtt-book')))
NM = json.dumps({v: H.unescape(l) for v, l, c in opts}, ensure_ascii=False, separators=(',', ':'))
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}', 'NAMES=' + NM),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Zanesville & Western Scenic Railroad: Santa Train times, fares and rides in Mt. Perry"'),
             ('"arkansas-missouri"', '"zanesville-western"'), ('"amx-1"', '"amx-zwsr-1"'), ('"ar-springdale"', '"oh-mount-perry-santa-train"'),
             ('"Arkansas & Missouri Railroad"', '"Zanesville & Western Scenic Railroad"'), ('"Springdale"', '"Mt. Perry"'), ('"Arkansas"', '"Ohio"'),
             ('"Pick at least one trip."', '"Tick at least one ride."'),
             ('"The trips, cars and fares for the A&M train: "', '"Santa Train times and fares for the Zanesville & Western in Mt. Perry: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-zws">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
.rtt-post.rtt-post.amx-page .zws-board>li>span .amx-chip{display:inline-flex;margin:8px 8px 0 0}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img{width:100%;height:auto}
.rtt-post.rtt-post.amx-page .zws-tbl table{table-layout:fixed;min-width:0;width:100%}
.rtt-post.rtt-post.amx-page .zws-tbl td,.rtt-post.rtt-post.amx-page .zws-tbl th{overflow-wrap:anywhere}
.rtt-post.rtt-post.amx-page .zws-tbl td:last-child,.rtt-post.rtt-post.amx-page .zws-t3 td:nth-child(3){font:600 13.5px/1.4 "Nunito",sans-serif!important;font-stretch:100%!important;white-space:normal!important;color:var(--mute)}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + dm2 + ways + seats + year + kids + before + support + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-ohio"><span aria-hidden="true">&larr;</span> All train museums in Ohio</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com/dp', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), NEW.count('asn=fhdn'), NSLOT)
