# Chehalis-Centralia Railroad & Museum (Chehalis WA), Dec 8 2026 (agent 2): A&M (amx) design, RULE ZERO + RULE ONE.
# Original: no kids mode, not Museum Verified, no passport? (has passport button in row: kept). Kept: crumb, badges, highlights,
# panel (glance/contact/acts), passport + share row, Don't miss, Only here, volunteers, nearby, more links, claim, sources, crosslinks.
# Removed: flip book (rtt-s1), Bring Rally along, coloring box, Amazon card.
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'chehalis-centralia-railroad-and-museum-washington'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
SITE = 'https://steamtrainride.com'
PX = SITE + '/the-polar-express/'
RIDE = '/christmas-train-rides/washington/polar-express-train-ride-chehalis'
TAGS = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
def fh(pk, extra=''):
    return f'https://fareharbor.com/embeds/book/steamtrainride/items/{pk}/{extra}?full-items=yes&amp;flow=no&amp;{TAGS}'
FS = lambda h, w=1600: f'https://cdn.filestackcontent.com/resize=width:{w}/rotate=deg:exif/{h}'
PH_HEAD = 'DHGqyPytSNCBBaMIJYBN'; PH_DEPOT = 'hcw0NoYMRfaZBRHtsRlF'; PH_SANTA = 'YhkCGEQ6QUWDN3jtOzam'; PH_COND = 'KdLR4OzTD2yGQADpI6Mg'; PH_RIVER = 't4pdJhrtTUy5kQh8afjn'
CREDIT = 'Photo: Chehalis-Centralia Railroad &amp; Museum.'
fhb = lambda u, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me when 2027 seats open', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'
def fig(h, alt, cap, w, hgt, cls='amx-ph'):
    return (f'<figure class="{cls}"><img src="{FS(h)}" alt="{alt}" width="1600" height="{round(1600 * hgt / w)}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>{CREDIT}</span></figcaption></figure>')

# ---------------------------------------------------------------- head (kept pieces from the original)
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
row = ORIG[ORIG.index('<p class="rtt-mp-row">'):]
row = row[:row.index('</p>') + 4]
assert 'rtt-mu-pass' in row and len(re.findall(r'<p[ >]', row)) == 1
HL = ('<ul class="rtt-mp-hl" role="list"><li>Founded by local citizens in 1986</li><li>1916 Baldwin Mikado No. 15, under restoration</li><li>Rides over former Milwaukee Road track</li>'
      '<li>1920s coaches, an open-air car and the SP&amp;S 99 business car</li><li>Washington&rsquo;s licensed Polar Express since 2012</li><li>2 miles off I-5 at exit 77</li></ul>')
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="WA">\n' + crumb
 + '<p class="rtt-post__meta"><span>Chehalis, Washington &middot; Updated December 8, 2026 &middot; 14 min read</span></p>'
 + '<p class="rtt-mu-badges"><span class="rtt-mu-tag rtt-mu-tag--hr">Heritage railroad with a museum</span><span class="rtt-mu-tag rtt-mu-tag--x">Train rides</span><span class="rtt-mu-tag rtt-mp-status">Polar Express runs to December 20 (sold out, a few single seats reopen); 2027 dinner and Easter trains from February</span></p>'
 + '<p class="rtt-post__lede">In 1986 a group of Chehalis neighbors set out to bring one retired logging engine back from a city park. Forty years on, their nonprofit runs vintage trains west along the Chehalis River on old Milwaukee Road rails, hosts Washington&rsquo;s licensed Polar Express every November and December, and is restoring that same engine, No. 15, again.</p>'
 + HL + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
# FareHarbor calendar Dec 8 2026 (item 665169): only departures with seats are listed; each showed 1 or 2 seats.
OPEN = {('Dec 11', '7:00'): 2, ('Dec 12', '4:30'): 1, ('Dec 13', '4:30'): 1, ('Dec 13', '7:00'): 2, ('Dec 18', '4:30'): 1,
        ('Dec 20', '2:00'): 1, ('Dec 20', '4:30'): 1, ('Dec 20', '7:00'): 1}
DAYS = [('Dec 11', 'Friday, December 11', True), ('Dec 12', 'Saturday, December 12', False), ('Dec 13', 'Sunday, December 13', False),
        ('Dec 18', 'Friday, December 18', True), ('Dec 19', 'Saturday, December 19', False), ('Dec 20', 'Sunday, December 20', False)]
PXCAL = fh(665169, 'calendar/2026/12/')
def cell(d, t, fri):
    if fri and t == '2:00':
        return '<td class="cc-none">No 2:00 train on Fridays</td>'
    n = OPEN.get((d, t))
    if n:
        return f'<td class="cc-open"><a href="{PXCAL}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="polar-{d.replace(" ", "").lower()}-{t.replace(":", "")}">{n} seat{"s" if n > 1 else ""} open{SR}</a></td>'
    return '<td>Sold out</td>'
board = ('<div class="amx-tbl cc-board"><table><caption class="rtt-sr">The Polar Express at Chehalis: departures left in 2026 and the seats FareHarbor showed on December 8, 2026</caption>'
 '<thead><tr><th scope="col">Date</th><th scope="col">2:00 pm</th><th scope="col">4:30 pm</th><th scope="col">7:00 pm</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{lab}</th>' + ''.join(cell(d, t, fri) for t in ('2:00', '4:30', '7:00')) + '</tr>' for d, lab, fri in DAYS)
 + '</tbody></table></div>')
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="cc-xmas-h"><h2 id="cc-xmas-h">Golden tickets on Sylvenus Street</h2>'
 '<p>Chehalis has hosted THE POLAR EXPRESS since 2012, and it is the only licensed version of the ride in Washington. The 1920s coaches are trimmed in garland, the soundtrack from the film plays, and chefs walk the aisles with hot chocolate and a freshly baked chocolate peppermint cookie while the book by Chris Van Allsburg is read aloud. Hot chocolate dancers and characters from the story keep the cars busy on the way out. At the North Pole, Santa and his elves climb aboard, and on the ride back Santa stops at every seat to hand out the first gift of Christmas, a silver sleigh bell, while the chefs lead carols all the way to the depot.</p>'
 + fig(PH_SANTA, 'Santa waving beside a red sleigh and a lit Christmas tree at the North Pole set beside the tracks, with two costumed helpers', 'The North Pole stop, where Santa and his helpers board the train.', 2048, 1366)
 + '<ol class="amx-list" role="list">'
 + xtrip('75', 'minutes, round trip', f'<a href="{RIDE}">THE POLAR EXPRESS Train Ride</a>', 'Weekends November 14 to December 20, 2026, plus Fridays December 4, 11 and 18 &middot; 2:00, 4:30 and 7:00 pm (no 2:00 pm train on Fridays) &middot; Chehalis Depot, 1101 SW Sylvenus St',
   '<p>Coach seats are $69 each for everyone 3 and up; children 2 and under ride free on a lap. You pick your own seats at tables for four, so a family of three can buy the fourth seat or share the table with strangers. First class rides in the SP&amp;S 99 business car and is sold by the room: the parlor for six or seven at $498 and the dining room for eight at $664, each passenger with a souvenir mug, plus a tote bag for every four mugs.</p>'
   '<p class="amx-trip__fare">December 8, 2026: the railroad&rsquo;s site lists every 2026 train as sold out. The FareHarbor calendar still showed one or two single seats on eight departures, shown in the board below.</p>',
   fhb(PXCAL, 'Check the last seats', 'polar-calendar') + f'<a class="amx-link" href="{RIDE}">Our Chehalis Polar Express guide</a>', 'amx-trip amx-trip--xmas')
 + '</ol>'
 '<h3 class="amx-h3">The last loose seats</h3>' + board
 + '<p class="amx-note">A loose seat here is one chair at a table that other riders already hold, so it suits one adult or one older child, not a family. FareHarbor hides a departure once it is full, which is why most cells read sold out. The calendar changes as seats sell, so check it again right before you plan around one.</p>'
 '<h3 class="amx-h3">Coach table or the 99 car</h3>'
 '<div class="amx-depots"><div><h3>General reserved coach</h3><p>The livelier car: tables close together, dancers in the aisle, Santa working his way down the rows. Everyone gets cocoa, a cookie and the bell, and the golden ticket is yours to keep. An RV-style portable toilet is in this coach.</p></div>'
 '<div><h3>Premier first class, SP&amp;S 99</h3><p>A 1950s-furnished business car where your party has its own room. Caribou cross the tracks just before the North Pole, and every room has windows to watch Santa board. The railroad recommends this car for riders with sensory processing concerns, since it is calmer and private.</p></div></div>'
 + fig(PH_COND, 'A conductor in a black cap punching tickets for children at tables in a garland-trimmed vintage coach', 'Ticket punching in a decorated 1920s coach.', 2048, 1365)
 + '<ul class="amx-dos" role="list">'
 '<li><b>Dress for an old car.</b> The coaches have limited heat, as in the 1950s. Pajamas, blankets and scarves are welcome, and the depot gift shop sells Polar Express blankets, socks and scarves you will not find in ordinary stores.</li>'
 '<li><b>Leave the stroller in the car.</b> Strollers and infant car seats must stay at the depot, and holiday trains cannot take wheelchairs or walkers because the doorways and aisles are too narrow. Pre-boarding is available for anyone who needs help.</li>'
 '<li><b>Check in half an hour early.</b> Get your boarding pass and golden ticket at the ticket counter, then line up on the deck for the conductor.</li>'
 '<li><b>Ask for the right cookie.</b> Note non-dairy, vegan or gluten-free needs in the comment box when you book.</li>'
 '<li><b>Every sale is final.</b> No refunds or date changes. You can give your tickets to someone else, as long as they bring the transaction number and the buyer&rsquo;s last name.</li></ul>'
 '<p class="amx-note">Dates, times, fares, seating and rules from the railroad&rsquo;s Polar Express page and its FareHarbor calendar, checked December 8, 2026. If Chehalis is full, look at the <a href="/christmas-train-rides/washington/steam-into-christmas-the-holiday-timber-train-elbe">Holiday Timber Train in Elbe</a>, the <a href="/christmas-train-rides/washington/christmas-santa-train-yacolt">Christmas Santa train in Yacolt</a> and the rest of <a href="/blog/christmas-train-ride-washington">our Washington Christmas train guide</a>, or tree lightings and Santa visits on <a href="/christmas-events/washington">our Washington Christmas events page</a>. '
 + al('polar-2027', 'Email me when 2027 Polar Express tickets open', 'amx-link') + '</p></section>')

# ---------------------------------------------------------------- 2. History
ENG = [('No. 15', 'Baldwin 2-8-2 Mikado, 1916', 'Bought by the Cowlitz, Chehalis &amp; Cascade in 1928 to haul timber; about 30 years in the lumber trade', 'Chehalis Recreation Park, 33 years', 'Under a three-year restoration contract; no return date yet'),
       ('No. 25, Big Jack', 'Baldwin 2-8-0, 1917', 'Whitney Company logging lines near Tillamook and Garibaldi, Oregon; then Tideport Logging, Astoria Southern and the CC&amp;C', 'Fort Borst Park, Centralia, 1956 to 2007', 'Donated by the City of Centralia in July 2007; in very poor condition, waiting for a long and costly rebuild'),
       ('No. 6', 'GE 65-ton diesel, mid-1940s, rebuilt 1965', 'U.S. Navy 65-00606 at Puget Sound Naval Shipyard, Bremerton', 'Bought February 11, 2016 for $10,000', 'Pulls every excursion today; cosmetically restored in 2023')]
eng = ('<div class="amx-tbl cc-eng"><table><caption class="rtt-sr">Three locomotives at the Chehalis-Centralia Railroad &amp; Museum and where each one waited</caption>'
 '<thead><tr><th scope="col">Engine</th><th scope="col">Built</th><th scope="col">First job</th><th scope="col">Where it waited</th><th scope="col">Today</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td><td>{d}</td><td>{e}</td></tr>' for a, b, c, d, e in ENG) + '</tbody></table></div>')
TL = [('1916', 'Baldwin builds No. 15 in Philadelphia, an oil-burning 2-8-2 Mikado.'),
      ('1928', 'No. 15 arrives in Washington, bought by the Cowlitz, Chehalis &amp; Cascade Railway to move logs to Lewis County mills, working out of the old Chehalis depot at 3rd Street and Williams Avenue.'),
      ('May 9, 1954', 'The Cowlitz, Chehalis &amp; Cascade disbands. Its No. 25 goes to the City of Centralia, and No. 15 later goes on display in Chehalis Recreation Park.'),
      ('1986', 'Local citizens form the Chehalis-Centralia Railroad Association, a 501(c)(3) nonprofit, to restore No. 15.'),
      ('1987', 'The City of Chehalis releases the engine, and restoration starts in Mineral, Washington.'),
      ('1989', 'After two years and five months of mostly volunteer work, No. 15 pulls scheduled passenger trains over former Milwaukee Road track west of Chehalis.'),
      ('2006', 'The association becomes the Chehalis-Centralia Railroad &amp; Museum.'),
      ('July 2007', 'Centralia donates No. 25, its park engine since 1956.'),
      ('December 2007', 'Floods hit the line; volunteers and the Port of Chehalis help bring it back.'),
      ('2012', 'THE POLAR EXPRESS comes to Chehalis.'),
      ('2016 to 2017', 'Diesel No. 6 arrives from the Navy, and in October 2017 Puget Sound Naval Shipyard donates an 85-foot turntable.'),
      ('2022 to 2024', 'Trains pause in 2022; the line is rebuilt in 2023 and excursions return in April 2024.'),
      ('June 10, 2023', 'Harold Borovec, the founder who pushed No. 15&rsquo;s first restoration, dies at 96.'),
      ('August 2026', 'A 1950s Pullman coach built for the Santa Fe joins the collection, and a three-year contract to resume restoring No. 15 is under way.')]
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="cc-story-h"><h2 id="cc-story-h">One engine in a city park</h2>'
 '<p>No. 15 is a Baldwin 2-8-2, the wheel arrangement railroaders called a Mikado and the closest thing to an all-purpose American steam engine: a big firebox, real pulling power and enough speed for a log train. Built in Philadelphia in 1916, it came to Washington in 1928 when the Cowlitz, Chehalis &amp; Cascade bought it for the timber boom, and it spent about thirty years hauling logs through Lewis County to the mills and to the main line. When trucks and changing mills ended that work, the engine was parked in Chehalis Recreation Park, where children climbed on it for 33 years.</p>'
 '<p>One of the people who never stopped looking at it was Harold Borovec. His first railroad job, in the 1940s at age 16, was on the Cowlitz, Chehalis &amp; Cascade itself. In 1986 he and his wife Alberta joined other Chehalis and Centralia residents to found a nonprofit with a single goal: make No. 15 run again. The city let the engine go, it was moved to Mineral in 1987, and volunteers spent two years and five months on it, machining by hand the parts nobody sold anymore. When it was done, supporters drove north just to ride the refurbished coaches home behind it, and in 1989 scheduled trips began on former Milwaukee Road track west of town. Harold ran the engine as an engineer for nearly three decades, received the South Sound Heritage Association&rsquo;s Heritage Award in 2013, served on the board until 2019 and died in June 2023 at 96. Alberta, his childhood sweetheart and wife of 67 years, died in 2013.</p>'
 '<p>The name changed to the Chehalis-Centralia Railroad &amp; Museum in 2006 to fit a wider job: keeping the region&rsquo;s railroad history, not just one engine. That job has had hard years. The December 2007 floods damaged the line until volunteers and the Port of Chehalis helped rebuild it, and trains stopped in 2022 before a 2023 rebuild brought them back in April 2024. No. 15 itself now needs specialized repairs, so a diesel does the pulling while a three-year restoration contract works toward steam again. The railroad has not set a return date.</p>'
 + fig(PH_DEPOT, 'The white Chehalis depot with its covered wooden boarding deck, a red coach and a yellow diesel locomotive beside it', 'The Chehalis Depot and its boarding deck, with diesel No. 6 at the right.', 2000, 1333)
 + '<h3 class="amx-h3">Engines that waited in parks</h3>'
 '<p>No. 15 is not the only locomotive here that spent decades as a park display. Its sister No. 25, a 1917 Baldwin from the same logging railroad, stood in Centralia&rsquo;s Fort Borst Park from 1956 to 2007. Moving it there in the 1950s took track laid along Old Highway 99 one section at a time, picked up behind the engine and set down again in front. The Centralia Eagles gave it a cosmetic restoration in 1969 after vandalism, and in 2007 the city handed it to the railroad on one condition: once restored, it carries the Centralia name and, if possible, runs between the two towns again.</p>'
 + eng +
 '<p>The Navy supplied the rest. Diesel No. 6 and its stablemate No. 9 came from Puget Sound Naval Shipyard; Webb Rhodes organized the purchase of No. 6. The shipyard also gave the railroad an 85-foot working turntable in October 2017 after the association had waited six years for it to be surplused; it is stored on a flatcar in the Chehalis yard until there is a site plan and money to install it.</p>'
 '<h3 class="amx-h3">Railroad years in Chehalis</h3>'
 '<dl class="amx-roster cc-time">' + ''.join(f'<div><dt><b>{y}</b></dt><dd>{t}</dd></div>' for y, t in TL) + '</dl>'
 '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">A railroad that exists because of one engine</h2><p>The whole organization was founded to rescue a single locomotive: No. 15, a 1916 logging Mikado that sat in a city park for over 30 years before volunteers restored it by hand and built an excursion railroad around it. Four decades later they are raising money to restore it a second time.</p></aside>')

CARS = [('SP&amp;S 99 business car', 'Built 1915, business car from 1926', 'A sleeping car the Spokane, Portland &amp; Seattle turned into a rolling office for its officials. Climate controlled, with a parlor of six armchairs and a rear observation platform, a dining room for eight and two staterooms for three. Groups up to 20 can reserve it.'),
        ('Coaches 601 and 602', '1920s', 'Restored coaches with tables and chairs, about 50 seats each. Windows open and ceiling fans turn in summer; there is no heat.'),
        ('Open-air car 801', 'Outside seating', 'Mostly uncovered, the favorite on a dry day, and the car that handles wider wheelchairs best when it runs.'),
        ('Santa Fe Pullman coach', 'Built in the 1950s', 'The newest arrival, delivered in August 2026.')]
museum = ('<section class="rtt-mp-sec amx amx-cars" id="museum" aria-labelledby="cc-cars-h"><h2 id="cc-cars-h">The depot and the cars you ride</h2>'
 '<p>Start at the Chehalis Depot on Sylvenus Street, open Saturday and Sunday from 10 am to 5 pm. Inside are artifacts and the story of the steam train, a small gift counter with snacks, drinks and train gifts, and, in season, Polar Express keepsakes sold only at licensed hosts. The museum&rsquo;s collection is mostly out in the yard, and the cars below are the ones that carry passengers.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{n}</b><span>{c}</span></dt><dd>{d}</dd></div>' for n, c, d in CARS) + '</dl></section>'
 '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at Chehalis"><div class="rtt-mp-dm"><p class="rtt-mu-k">Don&rsquo;t miss</p><ol class="rtt-mp-dm__list" role="list">'
 + ''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in [
   ('Cowlitz, Chehalis &amp; Cascade No. 15', 'The 1916 Baldwin Mikado that started it all, known locally as Ol&rsquo; 15, now being cared for while funds are raised for its return to steam.'),
   ('Diesel No. 6', 'The locomotive pulling today&rsquo;s excursions, cosmetically restored during the 2023 rebuild of the line.'),
   ('SP&amp;S 99 Business Car', 'A private car with a dining room, parlor and staterooms that groups of up to 20 can reserve.'),
   ('The Chehalis River trestles', 'Wooden trestles over the river and its tributaries are the scenic high points of the ride.'),
   ('The Chehalis Depot', 'Artifacts, steam train history and a gift counter, open on weekends.')])
 + '</ol></div></aside>')

# ---------------------------------------------------------------- 3. Other rides
STOPS = [(55, 'Depot', 'you board'), (175, 'Spooner Rd', 'bike drop'), (295, 'Milburn', 'school trips'), (415, 'Ruth', 'turn back')]
dots = ''.join(f'<circle cx="{x}" cy="60" r="8" fill="{"#8c1005" if i in (0, 3) else "#f8f4ee"}" stroke="#231c19" stroke-width="2"/><text x="{x}" y="34" text-anchor="middle" class="cc-n">{n}</text><text x="{x}" y="92" text-anchor="middle" class="cc-s">{s}</text>' for i, (x, n, s) in enumerate(STOPS))
strip = ('<figure class="amx-prof" aria-labelledby="cc-rt-c"><svg viewBox="0 0 470 110" role="img" aria-labelledby="cc-rt-t cc-rt-d"><title id="cc-rt-t">The Chehalis Valley route, depot to Ruth</title>'
 '<desc id="cc-rt-d">Trains leave the Chehalis Depot and head west past Spooner Road, where the Willapa Hills Trail crosses, and the old stop at Milburn, to the turn point at Ruth, then come back the same way.</desc>'
 '<path d="M55 60H415" stroke="#1f3326" stroke-width="5"/><path d="M55 60H415" stroke="#f8f4ee" stroke-width="1.5" stroke-dasharray="6 8"/><g class="amx-svg-l">' + dots + '</g></svg>'
 '<figcaption id="cc-rt-c">Schematic, not to scale. Spooner Road is where the Willapa Hills Trail crosses. The regular ride is an 18-mile round trip to Ruth; School Days trips turn at Milburn, about 15 miles round trip.</figcaption></figure>')
route = ('<section class="rtt-mp-sec amx" id="route" aria-labelledby="cc-route-h"><h2 id="cc-route-h">Out to Ruth and back</h2>'
 '<p>Every trip is a there-and-back run west through the upper Chehalis River Valley, with nowhere to get off along the way. The locomotive pulls the train out, runs around it and pulls it home. You roll past dairy pasture, forest and rolling hills, along the riverbank and over wooden trestles; the railroad&rsquo;s own route map flags a Mount Rainier vista, Twin Oaks Road, a tree farm and two river viewpoints. The regular coach ride lasts about two hours with boarding, and dinner trains take a two-hour round trip to Ruth.</p>'
 + strip + fig(PH_RIVER, 'A calm river channel with lily pads and green fields, seen from the side of an open-air train car', 'The view from the open-air car west of Chehalis.', 2000, 1333) + '</section>')

TRIPS = [
 ('2', 'hours', 'valley', 'Chehalis Valley Train', 'Saturdays and Sundays, May to early October &middot; 11:00 am and 2:00 pm',
  'The everyday ride and the one most families start with: 18 miles out to Ruth and back in the 1920s coaches or the open car, with seats you can change while the train moves. In 2026 it ran May 2 to October 3. Two summer weekends carried the Chehalis Valley Special at 2:00 pm, a three-hour version with food and an added stop at Milburn at the same fares. The site now reads &ldquo;See you in 2027.&rdquo;',
  '2026: adults $26, children 5 to 12 $16, seniors 62+ $24, 4 and under free. First class in the 99 car (14 seats): $36, $26 and $34.', fh(665077)),
 ('$10', 'per bike', 'bike', 'Bike &rsquo;n&rsquo; Ride', 'Add-on to any valley excursion',
  'Bring your bicycle aboard and the train stops on the way home at the Willapa Hills Trail crossing on Spooner Road. Race the train back to the depot, or head west on the trail toward Raymond.',
  'A $10 storage fee per bike on top of the ride ticket.', fh(665084)),
 ('4', 'trains in a day', 'easter', 'Easter Eggspress', 'Saturday, March 27, 2027 &middot; 10:00 am, noon, 2:00 and 4:00 pm',
  'A 75-minute ride with indoor and outdoor seats, then an egg hunt on the grass at the depot for kids up to 12, with the Easter Bunny and friends. Bring your own basket; it runs rain or shine. Some hidden candy may contain nuts, dairy, soy or wheat.',
  'Posted fares: $19 ages 6 and up, $16 ages 3 to 5, 2 and under free. 2027 tickets were listed as coming soon on December 8, 2026.', None),
 ('2', 'hours to Ruth', 'valentine', 'Valentine&rsquo;s Sweetheart Dinner Train', 'February 13, 2027 &middot; 5:00 pm',
  'A three-course dinner at tables for four in the 1920s dining cars, 100 seats in all, or the whole 99 car for one party of six. The parlor serves a drink first, then dinner is called in the dining room. Leave heels at home: you board along a gravel path.',
  '$94 a person; the 99 car is $690 for up to six.', fh(697337)),
 ('2', 'hours to Ruth', 'stpat', 'St. Patrick&rsquo;s Dinner Train', 'March 13, 2027 &middot; 5:00 pm',
  'Irish stew (or a portobello mushroom stew), salad, an artisan roll and a green-frosted cupcake, with music and a lot of green. The cars are not heated, so dress warm.',
  '$84 a person; the private 99 car upgrade is $630 for one party of six.', fh(700168)),
 ('12', 'theme trains a year', 'themes', 'Pumpkins, wizards, bingo and mysteries', 'Spring to fall',
  'The 2026 calendar also had a Mother&rsquo;s Day Brunch, a BINGO train in June, a Father&rsquo;s Day BBQ, a Roaring 20s Dinner Train in July, the Wild West Adventure in August, Murder Mystery Adventures in August and September, the Wizard Express in September and Pumpkin Trains on October 10 and 11. The 2027 calendar was not posted on December 8.',
  'Fares vary by event and appear when each one goes on sale.', None)]
trips = ('<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="cc-rides-h"><h2 id="cc-rides-h">Riding the Chehalis Valley the rest of the year</h2>'
 '<p>After Christmas the railroad goes quiet until its winter dinner trains, then the spring egg hunt, then regular weekend trips from May. Here is each one, with what the railroad posts about it on December 8, 2026.</p>'
 '<ol class="amx-list" role="list">'
 + ''.join(xtrip(n, u, name, k, f'<p>{body}</p><p class="amx-trip__fare">{fare}</p>', (fhb(link, 'See dates on FareHarbor', key, 'amx-btn') + al(key, 'Email me when it opens', 'amx-link')) if link else al(key)) for n, u, key, name, k, body, fare, link in TRIPS)
 + '</ol>'
 '<h3 class="amx-h3">Groups, charters and school trips</h3>'
 '<ul class="amx-dos" role="list"><li><b>Groups of 20 to 100</b> get 20 percent off regular weekend rides, paid in one transaction and booked 14 days ahead; reservations close 4 days before. Box lunches can be arranged for extra.</li>'
 '<li><b>The SP&amp;S 99 car</b> can be reserved for a group of up to 20 on a regular trip for $800.</li>'
 '<li><b>Charters</b> of the coaches, open car and 99 car run weekdays or weekends between 9 am and 5 pm, about 1.5 hours: $2,000 for up to 50 people and $2,500 for 50 to 100, arranged 30 days ahead.</li>'
 '<li><b>School Days</b> run Monday to Friday in late May and early June at 10 am and 12:30 pm: a short tour of the grounds and cars, then the trip to Milburn, at $15 a person including chaperones, for up to about 200 riders. The railroad has also given special rides to local school district students and Boys and Girls Clubs members.</li></ul>'
 '<p>Group and charter rates do not apply to events, dinner trains or holiday trains. Call (360) 748-9593 to book.</p></section>')

fares = ('<section class="rtt-mp-sec amx" id="fares" aria-labelledby="cc-fares-h"><h2 id="cc-fares-h">Prices for the 2027 rides, as posted now</h2>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Chehalis-Centralia Railroad fares posted on its website, checked December 8, 2026</caption><thead><tr><th scope="col">Ride</th><th scope="col">Adult</th><th scope="col">Child</th><th scope="col">Senior</th><th scope="col">Notes</th></tr></thead><tbody>'
 '<tr><th scope="row">Chehalis Valley, coach</th><td>$26</td><td>$16</td><td>$24</td><td>Child 5 to 12, senior 62+, 4 and under free (2026)</td></tr>'
 '<tr><th scope="row">Chehalis Valley, 99 car</th><td>$36</td><td>$26</td><td>$34</td><td>14 seats a trip, climate controlled (2026)</td></tr>'
 '<tr><th scope="row">Easter Eggspress</th><td>$19</td><td>$16</td><td>$19</td><td>Adult is 6 and up, youth 3 to 5, 2 and under free</td></tr>'
 '<tr><th scope="row">Valentine&rsquo;s dinner</th><td>$94</td><td>$94</td><td>$94</td><td>Per person; 99 car $690 for six</td></tr>'
 '<tr><th scope="row">St. Patrick&rsquo;s dinner</th><td>$84</td><td>$84</td><td>$84</td><td>Per person; 99 car $630 for six</td></tr>'
 '<tr><th scope="row">The Polar Express</th><td>$69</td><td>$69</td><td>$69</td><td>Ages 3 and up; parlor $498, dining room $664</td></tr>'
 '</tbody></table></div>'
 '<p>Refunds outside the Polar Express follow a sliding scale: everything back up to 30 days before your train, half back from 30 to 7 days, nothing within 6 days. Handling fees are never refunded, and a date change may be possible if seats are free. Polar Express tickets cannot be refunded or moved at all. Buying tickets directly supports the nonprofit&rsquo;s upkeep of the line.</p></section>')

SEASONS = [('polar-2027', 'The Polar Express 2027', True), ('valentine', 'Valentine&rsquo;s dinner train', False), ('stpat', 'St. Patrick&rsquo;s dinner train', False),
           ('easter', 'Easter Eggspress', False), ('valley', 'Chehalis Valley Train', False), ('themes', 'Pumpkin and theme trains', False)]
NAMES = {'polar-2027': 'Chehalis Polar Express 2027', 'polar-calendar': 'Chehalis Polar Express 2026 last seats', 'valley': 'Chehalis Valley Train 2027', 'bike': 'Chehalis Bike n Ride 2027',
         'easter': 'Chehalis Easter Eggspress 2027', 'valentine': 'Chehalis Valentine Sweetheart Dinner Train 2027', 'stpat': "Chehalis St. Patrick's Dinner Train 2027", 'themes': 'Chehalis theme trains 2027'}
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="cc-year-h"><h2 id="cc-year-h">The Chehalis calendar</h2>'
 '<p>Built from the railroad&rsquo;s 2026 planning calendar and its posted 2027 dates. The Polar Express sells out first, months ahead, so its sale date matters most.</p>'
 '<ul class="amx-cal" role="list"><li><b>February</b><span>Valentine&rsquo;s Sweetheart Dinner Train (February 13, 2027).</span></li>'
 '<li><b>March</b><span>St. Patrick&rsquo;s Dinner Train (March 13) and the Easter Eggspress (March 27, 2027).</span></li>'
 '<li><b>May to early October</b><span>Chehalis Valley Train on weekends at 11 and 2, with Mother&rsquo;s Day Brunch, BINGO, Father&rsquo;s Day BBQ and School Days in late spring.</span></li>'
 '<li><b>Summer to September</b><span>Roaring 20s dinner, Wild West Adventure, Murder Mystery Adventures and the Wizard Express.</span></li>'
 '<li><b>October</b><span>Pumpkin Trains on the second weekend.</span></li>'
 '<li><b>Mid-November to December 20</b><span>THE POLAR EXPRESS, weekends plus three Fridays.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="cc-alert-h"><h3 id="cc-alert-h">Hear the day Chehalis tickets go on sale</h3><p>Tick the trains you want. We send one short note when each goes on sale, nothing else.</p>'
 '<fieldset><legend class="rtt-sr">Trains to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Watch for me</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This list belongs to Rally Takes the Train, not to the railroad, and covers only the rides you pick. Leave any time with one click. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="cc-kids-h"><h2 id="cc-kids-h">Which Chehalis ride for which child</h2>'
 '<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>Free on a lap on the Polar Express and the Eggspress (2 and under) and on the valley train (4 and under). Remember the stroller stays at the depot at Christmas.</span></li>'
 '<li><b>Ages 3 to 8</b><span>The Polar Express if you can get seats; otherwise the Easter Eggspress, 75 minutes plus an egg hunt, is the best short outing.</span></li>'
 '<li><b>Ages 8 and up</b><span>The two-hour Chehalis Valley Train in the open car, watching for the trestles and the mountain. Teens who ride bikes will like Bike &rsquo;n&rsquo; Ride.</span></li>'
 '<li><b>Kids who find noise hard</b><span>Book a room in the 99 car, which the railroad itself suggests for sensory concerns.</span></li></ul>'
 '<ul class="amx-dos" role="list"><li><b>Pack a box lunch.</b> There is no food service on board, so bring lunch to eat inside or in the open car, and buy snacks at the depot.</li>'
 '<li><b>Use the depot restrooms first.</b> Both have baby changing stations; the train has only a small portable toilet.</li>'
 '<li><b>Bring a layer.</b> The coaches are unheated even in May.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
assert panel.count('<div') == panel.count('</div>')
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>Ticket prices are listed when you book; check steamtrainride.com</dd>', '<dd>2026 valley train $26 adults, $16 ages 5 to 12, $24 seniors, 4 and under free; Polar Express $69 a seat</dd>'),
             ('<dd>Chehalis Valley Train on select weekends May to early October; Countryside Ride to Milburn is 18 miles round trip</dd>', '<dd>Chehalis Valley Train on weekends May to early October, an 18-mile round trip to Ruth</dd>'),
             ('<dd>The Polar Express, Pumpkin Train, Easter Eggspress, Wizard Express, Valentine&#x27;s Sweetheart Dinner Train, Murder Mystery Adventure, Roaring 20s Dinner Train</dd>', '<dd>The Polar Express, Pumpkin Train, Easter Eggspress, Wizard Express, Valentine&#x27;s Sweetheart and St. Patrick&#x27;s dinner trains, Murder Mystery Adventure, Roaring 20s Dinner Train</dd>'),
             ('checked October 19, 2026. Confirm before you go.', 'checked December 8, 2026. Confirm before you go.')]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="cc-before-h"><h2 id="cc-before-h">Before you take exit 77</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Finding the depot.</b> From I-5 take exit 77 west to Riverside Drive, go south about a mile to Sylvenus Street, and the depot is at 1101 SW Sylvenus St. Chehalis is about two hours from both Seattle and Portland.</li>'
 '<li><b>Watch the clock.</b> Regular trains board 15 minutes before departure and leave no later than 5 minutes after. If you are stuck in I-5 traffic but close, call (360) 748-9593 and the crew will tell seated riders. Holiday and dinner trains ask you to arrive half an hour early.</li>'
 '<li><b>Parking</b> is free in a gravel lot, with ADA spaces.</li>'
 '<li><b>Wheelchairs.</b> A ramp reaches the platform and there are no steps onto the train, but the indoor cars cannot take chairs wider than 24 inches. The railroad has a narrower chair you can transfer to, and rollators work. The outdoor cars are easier but do not run on every trip. Holiday trains take no wheelchairs or walkers. Ask ticketing@steamtrainride.com before you buy.</li>'
 '<li><b>By train.</b> Amtrak stops at Centralia, about 6 miles from the depot; rent a car for the short drive.</li>'
 '<li><b>The railroad can change plans.</b> It may cancel or swap equipment for weather or breakdowns, with refunds at its discretion.</li>'
 '<li><b>Make a day of it.</b> The Veterans Memorial Museum is within walking distance, and the Lewis County Historical Museum is also in Chehalis. Recreation Park and Penny Playground, where No. 15 once stood, are off exit 76.</li></ul>'
 + panel + '</section>')

vol = ('<section class="rtt-mp-sec amx" id="help" aria-labelledby="cc-help-h"><h2 id="cc-help-h">Volunteers are the backbone</h2>'
 '<p>The Chehalis-Centralia Railroad &amp; Museum is a 501(c)(3) nonprofit, and it says plainly that volunteers are its backbone, from the crew that restored No. 15 in the 1980s to the conductors, engineers and brakemen running trains today. New crew members start as brakemen, throwing switches and coupling cars, and work up to conductor or, through fireman, to engineer. Families can help by riding, becoming a railroad sponsor, volunteering, or giving to the No. 15 restoration fund, and a monthly newsletter shares upcoming events and railroad history. '
 + ext(SITE + '/get-involved/', 'Ways to get involved') + '</p></section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
share = (f'<aside class="amx amx-share" aria-labelledby="cc-share-h" data-ke-skip><img src="{FS(PH_HEAD, 900)}" alt="Maroon vintage coaches at a railroad crossing beside the Chehalis depot under a blue sky" width="900" height="473" loading="lazy" decoding="async"><div><h2 id="cc-share-h">Planning this with someone?</h2><p>Send them the Polar Express seat board, the 2027 dates and the fares in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

# ---------------------------------------------------------------- kept from the original
more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (PX, 'Chehalis-Centralia Railroad: The Polar Express'), (SITE + '/chehalis-valley-train-rides/', 'Chehalis-Centralia Railroad: Chehalis Valley Train Rides'),
    (SITE + '/planning-calendar/', 'Chehalis-Centralia Railroad: Planning Calendar'), (SITE + '/groups-and-charters/', 'Chehalis-Centralia Railroad: Groups and Charters'),
    (SITE + '/visit-us/', 'Chehalis-Centralia Railroad: Visit Us and FAQs'), (SITE + '/about-our-history/', 'Chehalis-Centralia Railroad: Our History'),
    (SITE + '/15-steam-locomotive/', 'Chehalis-Centralia Railroad: No. 15 Locomotive History'), (SITE + '/engine-histories/', 'Chehalis-Centralia Railroad: Engine Histories'),
    (fh(665169), 'The Polar Express on FareHarbor')]) + '</ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src
src = src.replace(OLD, 'Rides, dates, fares, seating, accessibility and refund rules come from the railroad&rsquo;s own website and its FareHarbor booking pages, checked December 8, 2026. History and engine facts come from the railroad&rsquo;s history, No. 15 and engine pages, with Wikipedia for background. First written October 19, 2026. Photos are the railroad&rsquo;s own, from its FareHarbor listing.')

FAQ = [
 ('Is the Chehalis Polar Express sold out for 2026?', 'The railroad lists every 2026 Polar Express train as sold out. On December 8, 2026 its FareHarbor calendar still showed one or two single seats on eight departures between December 11 and 20, each a lone chair at a shared table. Tickets are online only and all sales are final.'),
 ('Is the Chehalis-Centralia Railroad a real Polar Express?', 'Yes. It is a licensed host of THE POLAR EXPRESS Train Ride and has run it since 2012, the only licensed version in Washington. The 75-minute round trip includes the story read aloud, hot chocolate and a chocolate peppermint cookie, Santa boarding at the North Pole and a silver sleigh bell for every child.'),
 ('How much are Polar Express tickets in Chehalis?', 'Coach seats were $69 each in 2026 for everyone 3 and up, with children 2 and under free on a lap. First class in the SP&amp;S 99 business car is sold by the room: the parlor for six or seven at $498 and the dining room for eight at $664, with souvenir mugs.'),
 ('Is the Chehalis-Centralia Railroad still a steam train?', 'Not right now. Diesel No. 6 pulls every excursion. The 1916 Baldwin steam engine No. 15 needs specialized repairs, and a three-year contract to resume its restoration is under way. The railroad says no date has been set for its return.'),
 ('When does the Chehalis-Centralia Railroad run?', 'The Chehalis Valley Train runs Saturdays and Sundays from May to early October at 11 am and 2 pm (May 2 to October 3 in 2026). Themed trains run from February to October and the Polar Express from mid-November to December 20. For 2027 the railroad lists February 13, March 13 and March 27 dates first.'),
 ('How much does the Chehalis-Centralia train ride cost?', 'In 2026 the Chehalis Valley Train cost $26 for adults, $16 for ages 5 to 12 and $24 for seniors 62 and up, with 4 and under free. First class in the climate-controlled 99 car cost $36, $26 and $34. Bike &rsquo;n&rsquo; Ride adds $10 a bike.'),
 ('Where does the Chehalis-Centralia train go?', 'West from the Chehalis Depot through the Chehalis River Valley past farms, forest and river trestles, then back on the same line. Regular trips are an 18-mile round trip to the former stop at Ruth, about two hours with boarding. School trips turn at Milburn. You cannot get off along the way.'),
 ('Where is the Chehalis-Centralia Railroad depot?', 'At 1101 SW Sylvenus St, Chehalis, WA 98532, about 2 miles off I-5. Take exit 77 west to Riverside Drive, go south about 1 mile to Sylvenus Street. Parking is free in a gravel lot. The depot is open Saturday and Sunday from 10 am to 5 pm.'),
 ('Can I get to the Chehalis train by Amtrak?', 'Yes, with a short drive. Amtrak stops at Centralia, about 6 miles from the depot, and the railroad suggests renting a car there. It makes a full train day from Seattle or Portland, each about two hours away.'),
 ('Is the Chehalis-Centralia Railroad wheelchair accessible?', 'Partly. A ramp reaches the platform and there are no steps onto the train, but indoor cars take only chairs up to 24 inches wide. The railroad has a narrower chair to transfer to and accepts rollators, and outdoor cars are easier when they run. Holiday trains take no wheelchairs or walkers.'),
 ('Can you bring food on the Chehalis-Centralia train?', 'Yes. There are no concessions on board, so bring a box lunch to eat inside or in the open car. The depot sells a few snacks and drinks. On the Polar Express, cocoa and a cookie are included, and dietary needs can be noted when you book.'),
 ('Are the Chehalis train cars heated?', 'No. The 1920s coaches have no heat; windows open and ceiling fans are the only cooling. Dress warmly and bring a blanket in cold weather, especially for the Polar Express. The SP&amp;S 99 business car is the one climate-controlled car.'),
 ('What is the refund policy at the Chehalis-Centralia Railroad?', 'Polar Express tickets cannot be refunded or moved, though you may give them to another party with the transaction number. Other rides get a full refund up to 30 days before, half from 30 to 7 days, and nothing within 6 days. Handling fees are not refunded.'),
 ('What happens if we are late for the Chehalis train?', 'Trains leave no later than 5 minutes after the scheduled time, and regular boarding starts 15 minutes before. If you are close, call (360) 748-9593 and the crew will tell seated passengers. Seats are not held after that, so allow for I-5 traffic.'),
 ('Can I book a group, charter or school trip?', 'Yes. Groups of 20 to 100 get 20 percent off regular rides booked 14 days ahead, and the 99 car holds up to 20 for $800. Charters are $2,000 for up to 50 or $2,500 for 50 to 100, booked 30 days ahead. School Days in late May and early June cost $15 a person.'),
 ('What is the history of the No. 15 steam engine?', 'No. 15 is a Baldwin 2-8-2 Mikado built in Philadelphia in 1916. The Cowlitz, Chehalis &amp; Cascade bought it in 1928 to haul timber for about 30 years. It then sat in Chehalis Recreation Park for 33 years until volunteers restored it in Mineral from 1987 and it began pulling passenger trains in 1989.'),
 ('What is the No. 25 locomotive in Chehalis?', 'No. 25 is a 1917 Baldwin 2-8-0, a sister to No. 15 from the Cowlitz, Chehalis &amp; Cascade, that first worked Oregon logging lines as Whitney Company 2501, Big Jack. It stood in Centralia&rsquo;s Fort Borst Park from 1956 to 2007, when the city gave it to the railroad for an eventual restoration.'),
 ('When was the Chehalis-Centralia Railroad &amp; Museum founded?', 'It began in 1986 as the Chehalis-Centralia Railroad Association, a nonprofit formed by local citizens to restore No. 15. Passenger service started in 1989 over former Milwaukee Road track in Lewis County, and the group took its current name in 2006 to reflect a wider preservation mission.'),
 ('What train museums are near the Chehalis-Centralia Railroad?', 'The Mt. Rainier Scenic Railroad in Elbe is about 38 miles away. The Washington State History Museum railroad exhibits are about 49 miles away in Tacoma, the Astoria Riverfront Trolley in Oregon about 52 miles, and the Chelatchie Prairie Railroad in Yacolt about 61 miles.'),
]
strip_t = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">Chehalis-Centralia Railroad &amp; Museum: <em>{len(FAQ)} questions before you ride</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'The Polar Express'), ('story', 'How No. 15 started it'), ('museum', 'Depot and cars'), ('route', 'The route'), ('rides', 'Rides all year'),
    ('fares', 'Fares'), ('year', 'Calendar and alerts'), ('kids', 'Rides by age'), ('before', 'Before you go'), ('nearby', 'Nearby'), ('faq', 'Questions')]) + '</ol></nav>'

# ---------------------------------------------------------------- structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = 'Volunteer-founded nonprofit railroad in Chehalis, Washington: vintage trains on former Milwaukee Road track, the licensed Polar Express, and the 1916 Baldwin No. 15 under restoration.'
PL = {"@type": "Place", "name": "Chehalis Depot", "address": {"@type": "PostalAddress", "streetAddress": "1101 SW Sylvenus St", "addressLocality": "Chehalis", "addressRegion": "WA", "postalCode": "98532", "addressCountry": "US"}}
def trip(key, name, desc, offers, dur, url):
    return {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "itinerary": PL, "url": url, "duration": dur,
            "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": url, **({"availability": "https://schema.org/SoldOut"} if so else {})} for n, p, so in offers]}
TT = [trip('polar-express', 'THE POLAR EXPRESS Train Ride, Chehalis', '75-minute round trip from the Chehalis Depot with the story read aloud, hot chocolate and a cookie, Santa at the North Pole and a silver sleigh bell; weekends November 14 to December 20, 2026 plus Fridays December 4, 11 and 18, at 2:00, 4:30 and 7:00 pm. Listed sold out; single seats reappear on FareHarbor.',
           [('Coach seat, ages 3 and up', 69, True), ('First class parlor, up to 7', 498, True), ('First class dining room, up to 8', 664, True)], 'PT1H15M', PX),
      trip('chehalis-valley', 'Chehalis Valley Train', 'Two-hour, 18-mile round trip west along the Chehalis River to Ruth in 1920s coaches and an open-air car; weekends May to early October at 11 am and 2 pm.',
           [('Adult, 2026', 26, False), ('Child 5 to 12, 2026', 16, False), ('Senior 62+, 2026', 24, False), ('First class adult, 2026', 36, False)], 'PT2H', SITE + '/chehalis-valley-train-rides/'),
      trip('easter-eggspress', 'Easter Eggspress', '75-minute train ride and egg hunt at the depot with the Easter Bunny; March 27, 2027 at 10 am, noon, 2 and 4 pm.',
           [('Ages 6 and up', 19, False), ('Ages 3 to 5', 16, False)], 'PT1H15M', SITE + '/eggspress-train-ride/')]
museum_id = None
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T17:00:00-08:00'; n['description'] = LEDE
    if n.get('@id', '').endswith('#museum') or 'Museum' in ts:
        museum_id = museum_id or n.get('@id')
        if n.get('@id') != museum_id: continue
        n['description'] = LEDE
        n['priceRange'] = '$16 to $664'
        n['telephone'] = '+1-360-748-9593'
        n['foundingDate'] = '1986'
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Saturday", "https://schema.org/Sunday"], "opens": "10:00", "closes": "17:00", "description": "Depot hours"}]
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares')] + [
            {"@type": "PropertyValue", "name": "Chehalis Valley Train 2026", "value": "$26 adults, $16 ages 5 to 12, $24 seniors 62+, 4 and under free; first class $36, $26, $34"},
            {"@type": "PropertyValue", "name": "The Polar Express 2026", "value": "$69 per coach seat ages 3 and up; parlor $498, dining room $664; sold out"},
            {"@type": "PropertyValue", "name": "Route", "value": "18-mile round trip west of Chehalis to Ruth on former Milwaukee Road track"},
            {"@type": "PropertyValue", "name": "Locomotives", "value": "Baldwin 2-8-2 No. 15 (1916, under restoration), Baldwin 2-8-0 No. 25 (1917), GE 65-ton diesel No. 6"}]
        n['subjectOf'] = (n.get('subjectOf') if isinstance(n.get('subjectOf'), list) else ([n['subjectOf']] if n.get('subjectOf') else [])) + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip_t(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip_t(a)}} for i, (q, a) in enumerate(FAQ)]
assert museum_id
for t in TT: t['provider'] = {"@id": museum_id}
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-ccr')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
P = '.rtt-post.rtt-post.amx-page '
EXTRA = ('<style id="amx-ccr-css">' + P + 'figure.amx-ph{margin:22px 0!important;padding:0!important}'
 + P + 'figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 + P + 'figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 + P + 'figure.amx-ph figcaption span{display:block;font-size:12px}'
 + P + '.amx-share img{object-fit:cover}' + P + 'button.amx-link{border:0!important;background:none!important;padding:0!important;cursor:pointer}'
 + ''.join(P + f'.{c} td,' + P + f'.{c} td:nth-child(2),' + P + f'.{c} td:nth-child(3),' + P + f'.{c} td:nth-child(4)' + ('' if c == 'cc-eng' else ',') for c in ['cc-board', 'cc-eng'])
 + '{font:600 14px/1.4 "Nunito",sans-serif!important;font-stretch:100%!important;white-space:normal!important;color:#231c19!important;text-align:left!important}'
 + P + '.cc-board thead th,' + P + '.cc-eng thead th{color:#f8f4ee!important}'
 + P + '.cc-board td.cc-open a{color:#8c1005!important;font-weight:800;text-decoration:underline}'
 + P + '.cc-board td.cc-none{color:#6b5f55!important;font-weight:400!important;font-size:13px!important}'
 + P + '.cc-eng td{font-weight:400!important;font-size:13.5px!important}'
 + P + '.cc-time dt b{white-space:nowrap}'
 + P + '.amx-prof svg text.cc-n{font-size:16px;font-weight:800;fill:#231c19}' + P + '.amx-prof svg text.cc-s{font-size:13px;fill:#6b5f55}'
 + P + '#christmas .amx-trip__n span,' + P + '#rides .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 + '@media (max-width:600px){' + P + '.cc-board th,' + P + '.cc-board td,' + P + '.cc-eng th,' + P + '.cc-eng td{padding:8px 6px!important}' + P + '.cc-eng{overflow-x:auto}}</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Chehalis-Centralia Railroad: Polar Express seats, No. 15 and the valley train'),
             ('"arkansas-missouri"', '"chehalis-centralia"'), ('"amx-1"', '"amx-ccr-1"'), ('"ar-springdale"', '"wa-chehalis"'),
             ('"Arkansas & Missouri Railroad"', '"Chehalis-Centralia Railroad"'), ('"Springdale"', '"Chehalis"'), ('"Arkansas"', '"Washington"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + museum + route + trips + fares + year + kids + before + vol + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-washington"><span aria-hidden="true">&larr;</span> All train museums in Washington</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'coloring', 'Barnes'] if w in txt], [w for w in ['rtt-s1', 'look-inside', 'rtt-mp-rally', 'amazon.com'] if w in NEW])
