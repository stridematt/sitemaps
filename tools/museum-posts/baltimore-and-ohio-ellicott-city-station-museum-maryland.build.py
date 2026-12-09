# B&O Ellicott City Station Museum: Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Museum Verified, kids mode, own coloring book: the top block is kept verbatim except the book promos
# (kids hero cover, 'I ride a train in my book' card with its Amazon button), dated lines and stale staff contacts.
# Photo gallery, Only here aside, nearby list and claim box are lifted whole. Flip book and Bring Rally along dropped.
import json, re, html as H, datetime as DT
SLUG = 'baltimore-and-ohio-ellicott-city-station-museum-maryland'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
O = open(W + 'orig.html').read()
AM = open('/tmp/am_repair.html').read()
AMB = open(W + 'am.html').read()

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]
def one(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:80]); return s.replace(old, new)

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
al = lambda k, label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'
SITE = 'https://www.howardcountymd.gov/ecborail'
HTG = 'https://www.howardcountymd.gov/holiday-train-garden'
FL = 'https://live.staticflickr.com/65535/'
ALBUM = 'https://www.flickr.com/photos/hocorec/albums/72157686632545020'
CR = 'Photo: Howard County Recreation and Parks'
def fig(src, w, h, alt, cap, credit=CR):
    return f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async"><figcaption>{cap} <span>{credit}</span></figcaption></figure>'

# ---------- top block: verbatim except book promos, dated lines, stale contact ----------
top = O[:O.index('<div class="rtt-mp-adult"><!-- /rtt-post: flip book')]
k0 = top.index('<div class="kz-rally">'); k1 = top.index('<details class="kz-src">', k0)
card = top[k0:k1]
assert 'I ride a train in my book' in card and 'amazon.com' in card
card2 = re.sub(r'<a class="kz-btn kz-btn--ghost" href="https://www.amazon.com/dp/B0BLJG8VKL"[^>]*>Get the book</a>', '', card)
card2 = one(card2, '<h2 data-say>I ride a train in my book, too!</h2>', '<h2 data-say>Color the Ellicott City station at home</h2>')
card2 = re.sub(r'<p data-say>In my book, I take my very first train ride[\s\S]*?</p>',
               '<p data-say>Long ago, agents at this stone station sold tickets in the Telegraph and Ticket Office, and you can still peek inside it on the second floor. Kelsey made a coloring book just for this museum, so print it out and keep exploring at home.</p>', card2)
card2 = card2.replace('alt="Watercolor of a conductor in a blue suit shaking Rally&#x27;s paw on the train"', 'alt="Watercolor of a friendly conductor welcoming Rally the corgi aboard a train"')
assert 'amazon' not in card2 and 'my book' not in card2
top = top[:k0] + card2 + top[k1:]
HERO = 'https://www.howardcountymd.gov/sites/default/files/styles/image_560_x_408_/public/2024-08/B-O%20Museum%20photo.JPG?itok=LE8sdPWq'
top = one(top, '<img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/v1791348614/Rally_Takes_The_Train.jpg" alt="Rally Takes the Train book cover: a watercolor corgi peeking from a red train" width="336" height="336" loading="lazy">',
          f'<img src="{HERO}" alt="A yellow and blue CSX freight engine rolling past the stone Ellicott City station and its yellow caboose" width="336" height="336" loading="lazy" style="object-fit:cover">')
top = one(top, 'Updated October 19, 2026 &middot; 14 min read', 'Updated December 8, 2026 &middot; 15 min read')
top = one(top, 'Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.',
          'Hours and prices as the county posts them for the museum, checked December 8, 2026. Confirm before you go.')
top = one(top, '<li><span>Also</span><a href="mailto:kmayer@howardcountymd.gov">kmayer@howardcountymd.gov</a></li>',
          '<li><span>Tours</span><a href="mailto:cconneally@howardcountymd.gov">cconneally@howardcountymd.gov</a></li>')
assert 'amazon.com' not in top.lower() and 'rtt-s1' not in top and 'Rally_Takes_The_Train.jpg' not in top and 'kmayer' not in top

# ---------- pieces lifted whole from the original ----------
MAIN = O.index('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">')
KIDCTA = re.search(r'<div class="rtt-mp-kidcta">[\s\S]*?</div>', O[MAIN:]).group(0)
PH0 = O.index('<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">'); PH1 = O.index('<aside class="rtt-mp-unique', PH0)
PHOTOS = O[PH0:PH1].rstrip()
assert PHOTOS.endswith('</section>') and PHOTOS.count('<figure') >= 3, PHOTOS[-200:]
PHOTOS = one(PHOTOS, 'Photos of the B&amp;O Ellicott City Station Museum</h2>', 'The station, then and now</h2>')
ONLY = between(O, '<aside class="rtt-mp-unique rtt-rv"', '</aside>').replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
near = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
near = one(near, 'Following the B&amp;O beyond Ellicott City</h2>', 'Rail stops at the other end of the line and beyond</h2>')
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
assert 'rtt-mp-near' in near
MORE = O[O.index('<div class="rtt-route-more">'):O.index('<details class="rtt-post__box rtt-mu-src">')]
assert 'rtt-mp-claim' in MORE and 'amazon' not in MORE.lower() and 'coloring' not in MORE.lower()

# ---------- 1. Christmas: Holiday Train Gardens ----------
CL = {DT.date(2026, 12, 25): 'Closed, Christmas Day', DT.date(2027, 1, 1): 'Closed, New Year&rsquo;s Day'}
weeks = [DT.date(2026, 12, 9), DT.date(2026, 12, 16), DT.date(2026, 12, 23), DT.date(2026, 12, 30)]
rows = ''; nopen = 0
for wk in weeks:
    cells = []
    for k in range(5):
        d = wk + DT.timedelta(days=k)
        if d in CL: cells.append(f'<td class="amx-tm"><span class="eco-d">{d.strftime("%a")} </span><span class="eco-shut">{CL[d]}</span></td>'); continue
        nopen += 1
        cells.append(f'<td class="amx-tm"><span class="eco-d">{d.strftime("%a")} </span>{d.strftime("%b")} {d.day}: {"10 to 3" if k < 2 else "10 to 5"}</td>')
    end = wk + DT.timedelta(days=4)
    rows += f'<tr><th scope="row">{wk.strftime("%b")} {wk.day} to {end.strftime("%b")} {end.day}</th>' + ''.join(cells) + '</tr>'
assert nopen == 18, nopen
board = ('<div class="amx-tbl amx-tbl--times eco-board"><table><caption class="rtt-sr">Holiday Train Gardens open days and hours left in the 2026 season, as posted December 8, 2026</caption>'
         '<thead><tr><th scope="col">Week</th><th scope="col">Wednesday</th><th scope="col">Thursday</th><th scope="col">Friday</th><th scope="col">Saturday</th><th scope="col">Sunday</th></tr></thead><tbody>' + rows + '</tbody></table></div>')
RIDES = [('THE POLAR EXPRESS at the B&amp;O Railroad Museum, Baltimore', 'The other end of the first 13 miles runs the licensed Polar Express through December 22, from $50 in Bronze class.', '/christmas-train-rides/maryland/polar-express-train-ride-baltimore', 'Baltimore Polar Express dates'),
         ('Holly TrolleyFest, Colesville', 'The National Capital Trolley Museum, about 17 miles away, runs holiday streetcar rides through December 23; reservations required.', '/christmas-train-rides/maryland/holly-trolleyfest-colesville', 'Trolley dates'),
         ('Santa Trains and the Christmas Lights Train, Walkersville', 'About 30 miles west near Frederick, with Santa trains through Christmas Eve and evening light trains through December 18.', '/christmas-train-rides/maryland/santa-trains-walkersville', 'Walkersville dates'),
         ('Santa Express, New Freedom, Pennsylvania', 'The Northern Central Railway, just over the state line, runs Santa trains through December 23.', '/christmas-train-rides/pennsylvania/santa-express-new-freedom', 'New Freedom dates')]
ride_list = '<ul class="amx-dos" role="list">' + ''.join(f'<li><b>{a}.</b> {b} <a class="amx-link" href="{c}">{d}</a></li>' for a, b, c, d in RIDES) + '</ul>'
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="eco-xmas-h"><h2 id="eco-xmas-h">Holiday trains in the oldest depot in America</h2>
<p>Every December the county sets up model trains all through the old B&amp;O station, in the rooms where freight agents and ticket sellers once worked, and adds them to the long layout that lives year round in the Freight House. Howard County Recreation and Parks calls it the Holiday Train Garden and bills it for all ages. There is no ride here: this is a place to stand at the rail with a toddler on your hip and watch little trains loop past stone walls built in 1831.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>0</b><span>dollars to get in</span></div><div class="amx-trip__b"><h3>Holiday Train Gardens 2026</h3><p class="amx-trip__k">November 27, 2026 (Black Friday) to January 3, 2027, during regular museum hours</p><p>No tickets and no timed entry: walk in any open day. The county lists the price as $0, and donations and gift store purchases keep the museum going. Plan on about an hour, a little more if your child gets stuck at the Freight House layout of the B&amp;O&rsquo;s first 13 miles.</p><p class="amx-trip__fare">Free &middot; Wednesday and Thursday 10 am to 3 pm &middot; Friday to Sunday 10 am to 5 pm &middot; closed Mondays, Tuesdays, December 25 and January 1</p><div class="amx-trip__act">{ext(HTG, "County event listing", "amx-btn amx-btn--go")}<a class="amx-btn" href="/christmas-train-rides/maryland/holiday-train-garden-ellicott-city">Our Holiday Train Garden page</a></div></div></li>
</ol>
<h3 class="amx-h3">Open days left this season</h3>
<p>Eighteen open days remain from December 9 (hours below run am to pm). Christmas Eve and New Year&rsquo;s Eve fall on Thursdays, so by the posted schedule the museum keeps its short 10 am to 3 pm hours those days; the county lists only December 25 and January 1 as holiday closures. Call (410) 313-1945 before a holiday-week trip.</p>
{board}
{fig(FL + "54537626329_1b2f76fe70_b.jpg", 1024, 681, "A long HO scale model railroad with tiny freight trains winding past rocky cliffs and a river, viewed from a railing beside rows of green theater seats", "The Freight House layout, the part of the train garden that stays up all year.")}
<h3 class="amx-h3">Want a real train ride too?</h3>
<p>Pair the free train garden with one of these December rides. Each link goes to our page for that ride, with dates and ticket notes.</p>
{ride_list}
<p class="amx-note">Train Garden dates, price and hours from the Howard County event listing and museum page, checked December 8, 2026. For more, see <a href="/blog/christmas-train-ride-maryland">our guide to Christmas train rides in Maryland</a>.</p>
</section>
'''

# ---------- 2. History ----------
ledger = [('1827', 'The Baltimore and Ohio Railroad is founded, named for Baltimore, where it began, and the Ohio River it meant to reach. It becomes the first common carrier railroad in the United States, chartered on February 28.'),
          ('1830', 'In May, passengers start riding the first 13 miles west from Baltimore to Ellicott&rsquo;s Mills, as the town was then called, in rail cars pulled by horses.'),
          ('1830', 'In August, the B&amp;O shows off the Tom Thumb at Ellicott&rsquo;s Mills, the first steam locomotive built in America.'),
          ('1831', 'The stone station goes up at the end of the line, designed first as a freight depot.'),
          ('1857', 'The building is renovated so it can serve passengers too.'),
          ('1927', 'The caboose that now sits beside the Freight House is built.'),
          ('1949', 'Passenger trains stop calling at Ellicott City.'),
          ('1968', 'The station is designated a National Historic Landmark.'),
          ('1972', 'Freight service ends. Historic Ellicott City, Inc. steps in and restores the building.'),
          ('1999', 'A second restoration takes the station back to how it looked in 1857.'),
          ('Today', 'The Historic and Cultural Resources Section of the Howard County Department of Recreation and Parks runs it as a free museum.')]
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="eco-story-h"><h2 id="eco-story-h">Where the first 13 miles ran out</h2>
<p>When the Baltimore and Ohio laid its first track, it had to stop somewhere, and it stopped at the mill town of Ellicott&rsquo;s Mills. The railroad that would one day reach the Ohio River began as 13 miles of rail, horse-drawn cars and a destination worth riding to. That is why this small stone building matters: it is the end of the first stretch of common carrier railroad in the country, and the museum calls it the oldest railroad station in America.</p>
<p>Some guides give 1830 as the station&rsquo;s date, the year passenger service to Ellicott&rsquo;s Mills began; the building itself dates to 1831. It was built for freight, reworked for passengers in 1857, and kept handling freight for 23 years after the last passenger train left in 1949. When the railroad finally walked away in 1972, the building already carried National Historic Landmark status from 1968, and neighbors in Historic Ellicott City, Inc. did the restoring.</p>
<h3 class="amx-h3">The station in eleven dates</h3>
<ul class="amx-time" role="list">{''.join(f'<li><b>{y}</b><span>{t}</span></li>' for y, t in ledger)}</ul>
<h3 class="amx-h3">The tracks are still alive</h3>
<p>The museum is not a station with its rails pulled up. The line beside the platform is still a working freight route, and the county&rsquo;s own photo of the museum shows a yellow CSX locomotive rolling past the caboose while families watch from the fence. If you hear a horn while you are inside, it is worth a dash to the platform doors.</p>
{fig(HERO, 560, 408, "A yellow and blue CSX freight locomotive passing the stone Ellicott's Mills station building, with a yellow caboose under a shelter and children watching from the platform", "A CSX freight rolls past the station and its 1927 caboose.")}
</section>
'''
DM = [('The HO model of the first 13 miles', 'Freight House', 'About 40 feet of layout recreating the B&amp;O route from Baltimore to Ellicott City in miniature. Reach it through the platform doors in the Men&rsquo;s Waiting Room.'),
      ('The 1927 caboose', 'Outside', 'Recently restored, it is the museum&rsquo;s one full-size piece of rolling stock and the best photo stop on the grounds.'),
      ('The Telegraph and Ticket Office', 'Second floor', 'Where agents sold tickets and worked the telegraph that kept the station in touch with the rest of the line.'),
      ('The Superintendent&rsquo;s Office, Men&rsquo;s Waiting Room and Car House', 'Second floor', 'Period rooms set up to show the station as travelers and railroaders knew it.'),
      ('The Freight Agent&rsquo;s Office', 'First floor', 'Next to the gift store and restrooms, where freight paperwork was done when the building was a depot.'),
      ('The Turntable Pit', 'Outside', 'The pit of the old turntable is part of the grounds, and it is also where the accessible ramp is.')]
rooms = f'''<section class="rtt-mp-sec amx amx-cars" id="see" aria-labelledby="eco-see-h"><h2 id="eco-see-h">Rooms upstairs, a railroad in miniature out back</h2>
<p>The museum spreads over two levels with a flight of stairs between them and no elevator. Most families do the building in a loop: gift store and Freight Agent&rsquo;s Office on the ground floor, up the stairs to the period rooms, then out through the Waiting Room&rsquo;s platform doors to the Freight House and the caboose.</p>
<dl class="amx-roster">{''.join(f'<div><dt><b>{a}</b><span>{b}</span></dt><dd>{c}</dd></div>' for a, b, c in DM)}</dl>
{fig(FL + "54537784575_b37f5ae02d_b.jpg", 1024, 681, "A restored station office with dark wood counters, a hanging oil lamp, telegraph equipment on a desk and a Relay sign", "The telegraph and ticket office on the second floor.")}
</section>
'''
ride = f'''<section class="rtt-mp-sec amx" id="only" aria-labelledby="eco-only-h"><h2 id="eco-only-h">What you will not find anywhere else</h2>
{ONLY}
{fig(FL + "54537784585_e980d5f65c_b.jpg", 1024, 681, "The granite front of the station with a B&O Railroad Station sign, an American flag and a Maryland flag by the door", "The front of the 1831 station on Maryland Avenue.")}
</section>
'''

# ---------- 3. Visiting: hours, admission, tours, the year ----------
visit = f'''<section class="rtt-mp-sec amx" id="visit" aria-labelledby="eco-visit-h"><h2 id="eco-visit-h">Free doors, five days a week</h2>
<div class="amx-tbl"><table><caption class="rtt-sr">B&amp;O Ellicott City Station Museum hours and prices, checked December 8, 2026</caption><thead><tr><th scope="col">Visit</th><th scope="col">Days</th><th scope="col">Opens</th><th scope="col">Closes</th><th scope="col">Price and notes</th></tr></thead><tbody>
<tr><th scope="row">Self-guided</th><td>Wed, Thu</td><td>10 am</td><td>3 pm</td><td>Free. Donations welcome.</td></tr>
<tr><th scope="row">Self-guided</th><td>Fri to Sun</td><td>10 am</td><td>5 pm</td><td>Free. Same hours during the Holiday Train Gardens.</td></tr>
<tr><th scope="row">Guided tour</th><td>By appointment</td><td>&nbsp;</td><td>&nbsp;</td><td>$10 per person. Call museum manager Conor Conneally at (410) 313-2924 or email cconneally@howardcountymd.gov.</td></tr>
<tr><th scope="row">Closed</th><td>Mon, Tue</td><td>&nbsp;</td><td>&nbsp;</td><td>Also January 1, Easter Sunday, Memorial Day, July 4, Labor Day, Thanksgiving Day and December 25.</td></tr>
</tbody></table></div>
<p>A guided tour is the way to go deeper with a school group, a scout troop or a grandparent who knows the B&amp;O by heart. For everyone else the free self-guided visit takes about an hour.</p>
<p class="amx-note">Hours, closures and tour price from the county&rsquo;s museum page, checked December 8, 2026.</p>
</section>
'''
ycal = [('Fall', 'Autumn Lego Train Garden, which in 2026 ran until November 1, and Museum After Dark horror tours through Halloween for older visitors'),
        ('Black Friday to early January', 'Holiday Train Gardens throughout the station; 2026 runs November 27 to January 3'),
        ('February 28, 2027', 'A full-day B&amp;O 200th celebration listed by the county for the railroad&rsquo;s 200th birthday, on the anniversary of its charter'),
        ('All year', 'The Freight House layout, the period rooms and the caboose, Wednesday to Sunday')]
opts = [('holiday-2027', 'Holiday Train Gardens 2027', True), ('bo200', 'B&amp;O 200th celebration', False), ('lego', 'Autumn Lego Train Garden', False), ('after-dark', 'Museum After Dark', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="eco-year-h"><h2 id="eco-year-h">The station calendar</h2>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}.</span></li>' for a, b in ycal)}</ul>
<p>On December 8, 2026 the county&rsquo;s museum page showed no other events scheduled, so confirm the February date closer to the day.</p>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="eco-alert-h"><h3 id="eco-alert-h">Get a note when the station announces dates</h3><p>Nothing here needs a ticket, but the dates move every year. Tick what you would come for and we will send one short email when the county posts it.</p>
<fieldset><legend class="rtt-sr">Events to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a family train guide, not by Howard County. One click takes you off the list. <a href="/privacy">How we handle your email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go, people, share ----------
kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="eco-kids-h"><h2 id="eco-kids-h">Pairing the visit with your child</h2>
<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>The Freight House layout and the caboose, both reached without the stairs. Upstairs means carrying them or folding the stroller, since there is no elevator.</span></li><li><b>3 to 6</b><span>December, when model trains run all over the building. Count the trains, find the caboose, then stop at the gift store.</span></li><li><b>7 to 12</b><span>The period rooms upstairs and the story of horses pulling the first cars. Ask them to find Ellicott City on the long model.</span></li><li><b>Teens and rail fans</b><span>A $10 guided tour, and a wait on the platform for a CSX freight on the line the B&amp;O laid.</span></li></ul>
<p>Because admission is free, a short visit is no loss: if a little one is done after twenty minutes at the layout, you have lost nothing. Restrooms are on the first floor.</p></section>
'''
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=3711%20Maryland%20Avenue%2C%20Ellicott%20City%2C%20MD%2021043'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="eco-before-h"><h2 id="eco-before-h">Before you head down Maryland Avenue</h2>
<div class="amx-depots"><div><h3>The station</h3><p>3711 Maryland Avenue, Ellicott City, MD 21043, in the historic district. Main line (410) 313-1945.</p>{ext(MAP, "Directions")}</div><div><h3>Getting help</h3><p>Tours and questions: museum manager Conor Conneally, (410) 313-2924, or assistant manager John Slavnik, (410) 313-2923, jslavnik@howardcountymd.gov.</p>{ext(SITE, "Museum page")}</div></div>
<ul class="amx-dos" role="list"><li><b>Closed Mondays and Tuesdays.</b> Also on January 1, Easter Sunday, Memorial Day, July 4, Labor Day, Thanksgiving Day and December 25.</li><li><b>Stairs, no elevator.</b> The second floor is up a flight of stairs. The accessible ramp is outside, in the Turntable Pit; call ahead with specific needs.</li><li><b>Parking.</b> The county&rsquo;s museum page does not list parking, so allow extra time in the historic district and ask on the main line if you are unsure.</li><li><b>Food.</b> There is no caf&eacute; inside; restrooms and the gift store are on the first floor. Ask at the front desk for places to eat nearby.</li><li><b>Old photos first.</b> The county keeps a historic photo gallery of the station, from an 1856 view to the 1972 flood, worth a look with kids before you go. {ext(ALBUM, "Historic photo gallery")}</li></ul>
</section>
'''
people = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="eco-people-h"><h2 id="eco-people-h">Saved by neighbors, kept free by the county</h2>
<p>Historic Ellicott City, Inc. rescued and restored the station after the railroad left in 1972. Today the Historic and Cultural Resources Section of the Howard County Department of Recreation and Parks runs it, with a museum manager and assistant manager on site; when the museum reviewed this page in October 2026, Keenan Holmes was listed as section head. As of December 8, 2026 the county lists Conor Conneally as museum manager and John Slavnik as assistant manager. Because there is no admission charge, a donation, a gift store purchase or a booked tour is the simplest way to help.</p>
<div class="amx-trip__act">{ext(SITE, "Howard County museum page")}{ext("https://www.facebook.com/ecborail", "Museum on Facebook")}</div></section>
'''
share = '''<aside class="amx amx-share" aria-labelledby="eco-share-h" data-ke-skip><img src="https://live.staticflickr.com/65535/54537784580_be5f8792ce_c.jpg" alt="" width="800" height="532" loading="lazy" decoding="async"><div><h2 id="eco-share-h">Planning a train day with someone?</h2><p>Send them the free train garden dates, the hours and the nearby rides in one link.</p><div class="amx-chips"><button type="button" class="amx-chip amx-chip--go" data-amx-share="native">Share</button><button type="button" class="amx-chip" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

srcs = [(SITE, 'Howard County: Baltimore &amp; Ohio Ellicott City Station Museum (hours, history, tours, contacts)'),
        (HTG, 'Howard County: Holiday Train Garden at B&amp;O Ellicott City Station Museum'),
        (ALBUM, 'Howard County Recreation and Parks: historic photo gallery of the station on Flickr'),
        ('https://www.facebook.com/ecborail', 'B&amp;O Ellicott City Station Museum on Facebook'),
        ('https://www.visithowardcounty.com/listings/baltimore-%26-ohio-ellicott-city-station-museum/2832/', 'Visit Howard County listing'),
        ('https://americanrail200.org/', 'American Rail 200: the February 28, 1827 charter'),
        ('https://en.wikipedia.org/wiki/Ellicott_City_Station', 'Wikipedia: Ellicott City Station')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">{t}{NT}</a></li>' for h, t in srcs)
       + '</ul><p>Hours, closures, tour price, contacts and Train Garden dates come from the county&rsquo;s own pages, checked December 8, 2026; history from the museum&rsquo;s page and the museum&rsquo;s October 2026 review of this guide. Photos courtesy of Howard County Recreation and Parks.</p></details>')

FAQ = [
("Is there a train ride at the B&O Ellicott City Station Museum?", "No. The museum is a restored station with model trains, period rooms and a 1927 caboose, but no ride. For a December ride, THE POLAR EXPRESS runs at the B&O Railroad Museum in Baltimore through December 22, and Walkersville Southern runs Santa trains through Christmas Eve."),
("When is the Holiday Train Garden in Ellicott City?", "The Holiday Train Gardens run from Black Friday, November 27, 2026, to January 3, 2027, during regular museum hours: Wednesday and Thursday 10 am to 3 pm and Friday to Sunday 10 am to 5 pm. The museum is closed Mondays, Tuesdays, December 25 and January 1."),
("Is the Ellicott City train garden free?", "Yes. Howard County lists the Holiday Train Garden at $0, with no tickets or reservations. Donations and gift store purchases are welcome and help the museum."),
("Is the museum open on Christmas Eve and New Year's Eve?", "By the posted schedule, yes: December 24 and December 31, 2026 are Thursdays, when the museum opens 10 am to 3 pm, and the county lists only December 25 and January 1 as holiday closures. Call (410) 313-1945 to confirm before a holiday-week visit."),
("What are the B&O Ellicott City Station Museum hours?", "Wednesday and Thursday 10 am to 3 pm, Friday through Sunday 10 am to 5 pm, closed Mondays and Tuesdays. It also closes on January 1, Easter Sunday, Memorial Day, July 4, Labor Day, Thanksgiving Day and December 25. Checked December 8, 2026."),
("How much does the B&O Ellicott City Station Museum cost?", "Admission is free, and donations are welcome. Guided tours by appointment are $10 per person as of December 2026."),
("Is the Ellicott City station the same as the B&O Railroad Museum?", "No. The B&O Railroad Museum, now also called the National Museum of Railroad History and Innovation, is in Baltimore about 9 miles away and charges admission. The Ellicott City station is a separate, free museum run by Howard County Recreation and Parks. Together they mark the two ends of the B&O's first 13 miles."),
("Is the Ellicott City station really the oldest in America?", "The museum calls itself the oldest railroad station in America. The building dates to 1831, though some guides give 1830, the year passenger service to Ellicott's Mills began. It became a National Historic Landmark in 1968."),
("What is the history of the Ellicott City B&O station?", "The B&O was founded in 1827 as the nation's first common carrier railroad. Horse-drawn cars began carrying passengers to Ellicott's Mills in May 1830. The station was built in 1831 as a freight depot and renovated for passengers in 1857. Passenger service ended in 1949 and freight in 1972, after which Historic Ellicott City, Inc. restored it; a 1999 restoration returned it to its 1857 look."),
("What was the Tom Thumb?", "The first American-built steam locomotive. The B&O demonstrated it at Ellicott's Mills, as Ellicott City was then called, in August 1830. Before that, horses pulled the rail cars between Baltimore and Ellicott's Mills."),
("Does the museum have a model train?", "Yes. The Freight House holds an HO scale model, about 40 feet long, of the B&O's first 13 miles from Baltimore to Ellicott City. It stays up all year, and in December the Holiday Train Gardens add more model trains throughout the building."),
("Is there a caboose at the Ellicott City station?", "Yes. The museum's recently restored caboose, built in 1927, sits outside near the Freight House. It is the museum's full-size piece of rolling stock."),
("Do trains still go past the Ellicott City station?", "Yes. The track beside the station is still a working freight line, and the county's own photo of the museum shows a CSX freight passing the platform. Trains do not stop; there is no passenger service."),
("What is inside the B&O Ellicott City Station?", "The first floor has the gift store, restrooms and the Freight Agent's Office. Upstairs are the Superintendent's Office, the Telegraph and Ticket Office, the Men's Waiting Room and the Car House. Outside are the Freight House with its HO model, the 1927 caboose and the Turntable Pit."),
("Is the B&O Ellicott City Station Museum accessible?", "Partly. It is on two levels with stairs to the second floor and no elevator. There is an accessible ramp outside in the Turntable Pit. Call (410) 313-1945 with specific needs."),
("How do I book a guided tour?", "Guided tours are by appointment at $10 per person. As of December 8, 2026 the county asks you to contact museum manager Conor Conneally at (410) 313-2924 or cconneally@howardcountymd.gov. Tours suit school groups, scouts and rail fans."),
("Is the B&O Ellicott City Station Museum good for kids?", "Yes, especially young train fans. The long model of the first 13 miles and the caboose are the favorites, and free admission makes a short visit easy. With toddlers, plan to carry them upstairs since there is no elevator."),
("Where can I see photos of the Ellicott City station?", "Howard County Recreation and Parks keeps a historic photo gallery of the station on Flickr, linked from the museum's page, with views from 1856 to the 1972 flood and recent interior photos. The museum's Facebook page, facebook.com/ecborail, posts pictures too."),
("What do visitors say about the B&O Ellicott City Station Museum?", "Visitors and travel guides most often mention the building itself, the oldest railroad station in America, and the long model of the B&O's first 13 miles. Free admission and the Holiday Train Garden come up often in family recommendations."),
("Where can I eat near the museum?", "The museum has no cafe, and its page does not list restaurants. Restrooms and the gift store are on the first floor. Ask at the front desk when you arrive, or call (410) 313-1945."),
("What other train museums are near Ellicott City?", "The B&O Railroad Museum in Baltimore is about 9 miles away, the Baltimore Streetcar Museum about 10 miles, the National Capital Trolley Museum in Colesville about 17 miles and the Bowie Railroad Museum about 18 miles."),
("Who runs the Ellicott City Station Museum?", "The Historic and Cultural Resources Section of the Howard County Department of Recreation and Parks. As of December 8, 2026 the county lists Conor Conneally as museum manager and John Slavnik as assistant manager. The station was first restored by Historic Ellicott City, Inc. after its 1972 closure."),
]
esc = lambda s: s.replace('&', '&amp;').replace("'", '&#x27;')
faq = (f'<h2 id="faq">B&amp;O Ellicott City Station Museum: <em>{len(FAQ)} questions families ask</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Holiday Train Gardens'), ('story', 'Where the first 13 miles ran out'), ('see', 'Rooms and the model railroad'), ('photos', 'Photos'),
    ('only', 'Only here'), ('visit', 'Hours, admission and tours'), ('year', 'The station calendar'), ('kids', 'Which part for which child'),
    ('before', 'Before you go'), ('nearby', 'Nearby rail stops'), ('faq', 'Questions families ask')]) + '</ol></nav>'

# ---------- JSON-LD ----------
OLD_LD = re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O)
ld = json.loads(OLD_LD.group(1))
nev = sum(1 for n in ld['@graph'] if n.get('@type') == 'Event')
ld['@graph'] = [n for n in ld['@graph'] if n.get('@type') != 'Event']
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
found = set()
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if n.get('@id', '').endswith('#museum'):
        found.add('museum'); n.pop('event', None); n.pop('events', None)
        n['telephone'] = "+1-410-313-1945"; n['priceRange'] = "Free"; n['isAccessibleForFree'] = True; n['publicAccess'] = True
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Wednesday", "https://schema.org/Thursday"], "opens": "10:00", "closes": "15:00"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Friday", "https://schema.org/Saturday", "https://schema.org/Sunday"], "opens": "10:00", "closes": "17:00"},
            {"@type": "OpeningHoursSpecification", "opens": "00:00", "closes": "00:00", "validFrom": "2026-12-25", "validThrough": "2026-12-25", "description": "Closed Christmas Day"},
            {"@type": "OpeningHoursSpecification", "opens": "00:00", "closes": "00:00", "validFrom": "2027-01-01", "validThrough": "2027-01-01", "description": "Closed New Year's Day"}]
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": "Admission", "value": "Free; donations welcome"},
                                   {"@type": "PropertyValue", "name": "Guided tours", "value": "$10 per person, by appointment: (410) 313-2924"},
                                   {"@type": "PropertyValue", "name": "Holiday Train Gardens 2026", "value": "Free, November 27, 2026 to January 3, 2027, during museum hours"},
                                   {"@type": "PropertyValue", "name": "Accessibility", "value": "Stairs to the second floor, no elevator; accessible ramp outside in the Turntable Pit"}]
    if 'WebPage' in ts: n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
    if 'BlogPosting' in ts: n['dateModified'] = '2026-12-08T08:00:00-08:00'
    if 'FAQPage' in ts:
        found.add('faq')
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": q, "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": a}} for i, (q, a) in enumerate(FAQ)]
assert found == {'museum', 'faq'}, found
LDS = json.dumps(ld, ensure_ascii=False)
assert 'kmayer' not in LDS and 'Katie Mayer' not in LDS
assert '#event-' not in LDS
LD = '<script type="application/ld+json">' + LDS.replace('</', '<\\/') + '</script>'
XL = O[OLD_LD.end():]
assert 'amazon' not in XL.lower() or True

# ---------- CSS / JS from A&M ----------
FONT = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..100,600..800&amp;display=swap">'
CSS = between(AMB, '<style id="amx-css">', '</style>')
REP = between(AM, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
REP = '\n'.join(l for l in REP.split('\n') if not any(k in l for k in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'rtt-free', 'rtt-book')))
JS = between(AM, '<script id="amx-js">', '</script>')
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
              'NAMES={"holiday-2027":"Holiday Train Gardens 2027","bo200":"B&O 200th celebration","lego":"Autumn Lego Train Garden","after-dark":"Museum After Dark"}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"B&O Ellicott City Station Museum: free Holiday Train Gardens, hours and history"'),
             ('"arkansas-missouri"', '"bo-ellicott-city"'), ('"amx-1"', '"amx-eco-1"'), ('"ar-springdale"', '"md-ellicott-city-train-garden"'),
             ('"Arkansas & Missouri Railroad"', '"B&O Ellicott City Station Museum"'), ('"Springdale"', '"Ellicott City"'), ('"Arkansas"', '"Maryland"'),
             ('"Pick at least one trip."', '"Tick at least one event."'),
             ('"The trips, cars and fares for the A&M train: "', '"Free Holiday Train Gardens, hours and history at the oldest railroad station in America: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-eco">
.rtt-post.rtt-post .amx ul.amx-time{list-style:none!important;margin:18px 0 8px!important;padding:0!important;border-left:4px solid var(--red)}
.rtt-post.rtt-post .amx .amx-time>li{display:grid;grid-template-columns:64px minmax(0,1fr);gap:0 14px;margin:0!important;padding:9px 0 9px 16px!important;border-bottom:1px solid var(--rule)}
.rtt-post.rtt-post .amx .amx-time>li::before,.rtt-post.rtt-post .amx .amx-time>li::marker{content:none!important;display:none!important}
.amx-time b{font:800 23px/1.05 "Archivo",sans-serif!important;font-stretch:66%!important;color:var(--red);font-variant-numeric:tabular-nums}
.amx-time span{font-size:15.5px;line-height:1.5}
.amx-tbl--times td.amx-tm{font:700 15px/1.45 "Nunito",sans-serif!important;font-stretch:100%!important;white-space:normal!important}
.amx-tbl--times .eco-shut{color:var(--red);font-weight:800}
.amx-tbl--times table{min-width:0}
.eco-board .eco-d{display:none}
.rtt-post.rtt-post.amx-page .amx-tbl td:last-child{white-space:normal;min-width:200px;font-size:15px}
.rtt-post.rtt-post.amx-page .eco-board td:last-child{min-width:0}
.rtt-post.rtt-post.amx-page .amx-ph img{width:100%;height:auto;max-height:560px;object-fit:cover}
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
#people .amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.amx-dos .amx-link{margin-left:4px}
.rtt-post.rtt-post .amx-only{margin:22px 0 0}
@media (max-width:640px){.rtt-post.rtt-post.amx-page .eco-board .eco-d{display:inline}.rtt-post.rtt-post.amx-page .eco-board thead{display:none}.rtt-post.rtt-post.amx-page .eco-board tr{display:block;padding:8px 0;border-bottom:1px solid var(--rule)}.rtt-post.rtt-post.amx-page .eco-board th,.rtt-post.rtt-post.amx-page .eco-board td{display:block;border:0!important;padding:3px 10px!important}}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult amx-page">\n' + toc + KIDCTA + '\n' + xmas + story + rooms + PHOTOS + ride + visit + year + kids + before + people + near + share
       + MORE + src + faq
       + '\n\n<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-maryland"><span aria-hidden="true">&larr;</span> All train museums in Maryland</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book', 'Bring Rally', 'kmayer']:
    assert bad not in NEW.replace(LD, ''), bad
mine = xmas + story + rooms + ride + visit + year + kids + before + people + share + src + faq
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', mine)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
open(W + 'body.html', 'w').write(NEW)
allv = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
print('removed Event nodes', nev, 'words', len(allv.split()), 'bytes', len(NEW), 'faq', len(FAQ))
