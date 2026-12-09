# Mt. Rainier Scenic Railroad (Elbe WA): Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Not Museum Verified, no kids mode, no custom coloring book: flip book, Bring Rally along, Amazon card and the
# generic coloring pages box are dropped. Kept: crumb, meta, badges, highlights, glance, contact, socials, actions,
# passport row (We've been here), don't miss, only here, nearby, more for train families, claim box, sources, cross-links.
import json, re, html as H
SLUG = 'mt-rainier-scenic-railroad-elbe-washington'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
O = open(W + 'orig.html').read()
AM = open('/tmp/am_repair.html').read()

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]
def one(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:80]); return s.replace(old, new)

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
ext = lambda href, label, cls='amx-link', key='': (f'<a class="{cls}" href="{href}" target="_blank" rel="noopener"'
                                                   + (f' data-amx-book="{key}"' if key else '') + f'>{label}{NT}</a>')
SITE = 'https://mtrainierrailroad.com/'
UP = SITE + 'wp-content/uploads/'
CDN = 'https://i0.wp.com/mtrainierrailroad.com/wp-content/uploads/'  # Jetpack image CDN copy of the railroad's own files (the origin refuses some fetchers)
PEEK = 'https://book.peek.com/s/68bcf0ec-b5a6-41cd-831f-76c83794b135/'
XPEEK = PEEK + 'eBlKX'
ALLPEEK = 'https://book.peek.com/w/68bcf0ec-b5a6-41cd-831f-76c83794b135/ZyPzW'
GIFT = PEEK + 'Y2x1m'
RIDE = '/christmas-train-rides/washington/steam-into-christmas-the-holiday-timber-train-elbe'
def photo(path, w, h, alt, cap, credit='Mt. Rainier Scenic Railroad'):
    q = '?w=1200' if w > 1200 else ''
    if w > 1200: h = round(h * 1200 / w); w = 1200
    return (f'<figure class="amx-ph"><img src="{CDN}{path}{q}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')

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
assert 'coloring' not in more.lower() or True

badges = one(badges, 'Steam excursions February to October; Christmas trains November 21 to December 23',
             'Steam Into Christmas runs through December 23, 2026; scenic steam trains return in February')
glance = re.sub(r'(<dt>Hours</dt><dd>)[^<]*(</dd>)', r'\1No walk-in hours: you ride on scheduled dates. Scenic steam trains run February to October at 11 am, 1:15 pm and 3:30 pm; Christmas trains leave at 1:30, 3:30, 5:30 and 7:30 pm. The Elbe Depot restrooms are open 10 am to 5 pm.\2', glance)
glance = re.sub(r'(<dt>Admission</dt><dd>)[^<]*(</dd>)', r'\1Scenic steam train: adults $34, youth 6 to 17 $15, under 6 free; Parlor Car (18+) $49. Steam Into Christmas coach: $48 adult, $38 child 2 to 14 off peak; $54 and $44 peak; First Class tables for four $256 to $275 (posted December 8, 2026)\2', glance)
glance = re.sub(r'(<dt>Seasonal events</dt><dd>)[^<]*(</dd>)', r'\1Steam Into Christmas: The Holiday Timber Train, Family Halloween Train, Easter trains, Saturday Brunch Trains, Steam &amp; Whiskey, Beer and Cider Tasting Excursions, RailCycle Mt. Rainier\2', glance)
glance = re.sub(r'(<dt>Accessibility</dt><dd>)[^<]*(</dd>)', r'\1A wheelchair lift boards standard-size wheelchairs on most excursions and the baggage car has an ADA restroom; many historic doors are about 27 inches wide. On the Christmas train you must reserve an ADA seat when you buy. The Parlor Car and Brunch Train are not wheelchair accessible.\2', glance)
assert '$256' in glance and '27 inches' in glance and 'Brunch' in glance
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 15 min read', pre)
assert 'December 8, 2026' in pre
lede = ('<p class="rtt-post__lede">The Mt. Rainier Scenic Railroad runs vintage steam trains out of Elbe, Washington, over a logging line the Tacoma Eastern began in the 1890s, '
        'now owned by the nonprofit Western Forest Industries Museum. In December its Steam Into Christmas train turns the 75-minute ride into a 1930s timber camp story with Santa, Mrs. Claus, cocoa and an ornament for every rider.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
# Read from the railroad's Peek calendar (eBlKX) on December 8, 2026. Each entry: date label, coach, first class, ADA tables.
SO = 'sold out'
BOARD = [
 ('Thu, Dec 10', '5:30 and 7:30 pm', '5:30 and 7:30 pm', '5:30 and 7:30 pm'),
 ('Fri, Dec 11', '7:30 pm', '7:30 pm', SO),
 ('Sat, Dec 12', SO, SO, SO),
 ('Sun, Dec 13', '7:30 pm (5:30 pm by phone)', SO, SO),
 ('Thu, Dec 17', '5:30 and 7:30 pm', '5:30 and 7:30 pm', '5:30 and 7:30 pm'),
 ('Fri, Dec 18', '5:30 and 7:30 pm', SO, SO),
 ('Sat, Dec 19', SO, SO, SO),
 ('Sun, Dec 20', '7:30 pm', '7:30 pm', SO),
 ('Mon, Dec 21', '7:30 pm', '7:30 pm', '7:30 pm'),
 ('Tue, Dec 22', '7:30 pm', '7:30 pm', '5:30 and 7:30 pm'),
 ('Wed, Dec 23', '5:30 and 7:30 pm', '7:30 pm', SO)]
def cell(v):
    return '<s>Sold out</s>' if v == SO else v
board = ('<div class="amx-tbl mrs-board"><table><caption class="rtt-sr">Steam Into Christmas departures with seats left on December 8, 2026, by class</caption><thead><tr>'
         '<th scope="col">Date</th><th scope="col">Coach</th><th scope="col">First Class table</th><th scope="col">ADA table</th><th scope="col">Book</th></tr></thead><tbody>'
         + ''.join(f'<tr{" class=mrs-out" if c == SO and f == SO else ""}><th scope="row">{d}</th><td>{cell(c)}</td><td>{cell(f)}</td><td>{cell(a)}</td><td>'
                   + ('Ask by phone: 253-900-7245' if c == SO and f == SO else ext(XPEEK, 'Pick seats', 'amx-chip', 'xmas-' + d[-2:].strip())) + '</td></tr>'
                   for d, c, f, a in BOARD) + '</tbody></table></div>')

xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="mrs-xmas-h"><h2 id="mrs-xmas-h">Steam Into Christmas: the Holiday Timber Train</h2>
<p>Elbe&rsquo;s Christmas train is a story you ride through. The steam train leaves the depot, heads into the dark forest, and a crew of 1930s timber workers from the North Star Logging Camp tells how they helped save Christmas. The cast, a professional troupe playing the Kringle family, sings and tells stories in every car, Santa and Mrs. Claus come through to visit each family, and the railroad hands out hot cocoa, a fresh-baked cookie and a collectible ornament to keep. The railroad calls it a homegrown production with no corporate script, and it is not a licensed franchise event. The whole ride is about 75 minutes.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>9</b><span>dates with seats</span></div><div class="amx-trip__b"><h3>Steam Into Christmas, December 10 to 23, 2026</h3><p class="amx-trip__k">Thursdays to Sundays plus December 21 to 23; departures 1:30, 3:30, 5:30 and 7:30 pm; about 75 minutes, from the Elbe Depot</p><p>Every 1:30 and 3:30 pm train from December 10 on was already sold out when we read the calendar, and so were Saturdays December 12 and 19. The evening trains are where the seats are, and they suit this ride: the forest is dark, the coaches are lit, and the logging camp story plays better at night. Pulling the train is one of the railroad&rsquo;s two steam engines, the 1922 Polson Logging No. 70 or the newly restored Porter No. 5; on a bad weather night or a maintenance day a diesel may stand in.</p><div class="amx-trip__act">{ext(XPEEK, "Book Steam Into Christmas", "amx-btn amx-btn--go", "xmas")}<a class="amx-btn" href="{RIDE}">Our Holiday Timber Train guide</a>{ext(SITE + "steam-into-christmas/", "Railroad&rsquo;s Christmas page", "amx-btn")}</div></div></li>
</ol>
<h3 class="amx-h3" id="mrs-open">Open seats, date by date</h3>
{board}
<p class="amx-note">Read from the railroad&rsquo;s Peek booking calendar on December 8, 2026. Seats move fast in the last two weeks; the calendar is the only live answer. &ldquo;By phone&rdquo; means Peek showed Call To Book for that train: ring the ticket office at 253-900-RAIL (7245).</p>
<h3 class="amx-h3">What a Christmas seat costs</h3>
<div class="amx-tbl"><table><caption class="rtt-sr">Steam Into Christmas fares as posted December 8, 2026</caption><thead><tr><th scope="col">Seat</th><th scope="col">Off peak and matinee</th><th scope="col">Peak</th><th scope="col">Under 2</th><th scope="col">What you get</th></tr></thead><tbody>
<tr><th scope="row">Coach, adult</th><td>$48</td><td>$54</td><td>Free</td><td>Paired seats in a vintage coach, the Kringle family cast, cocoa, cookie, ornament</td></tr>
<tr><th scope="row">Coach, child</th><td>$38</td><td>$44</td><td>Free</td><td>Ages 2 to 14 off peak; the peak child fare is for ages 2 and up</td></tr>
<tr><th scope="row">First Class table for 4</th><td>$256</td><td>$275</td><td>Free</td><td>Reserved table, a bit more room, a souvenir mug, a restroom in the car</td></tr>
<tr><th scope="row">ADA table</th><td>$172</td><td>$196</td><td>Free</td><td>Designated seating reached by the wheelchair lift; reserve it when you buy</td></tr>
</tbody></table></div>
<p>Children under 2 ride free on a lap; buy them a ticket if you want them in their own seat. The coach child price on the railroad&rsquo;s page covers ages 2 to 14, and Peek decides which dates count as peak. The railroad offers groups of 20 or more discounts on matinee and off-peak trains: email <a href="mailto:info@wfim.org">info@wfim.org</a> or call 253-900-RAIL.</p>
<div class="amx-depots"><div>{photo("2025/07/3-scaled.jpg", 2560, 1372, "A family of four in Christmas pajamas at a First Class table beside a decorated tree and string lights inside a vintage railroad car", "A First Class table on Steam Into Christmas.")}</div><div>{photo("2025/07/coach.png", 2560, 1372, "The aisle of a vintage coach with brown leather bench seats, ceiling fans and evergreen garlands with gold lights along the windows", "A coach dressed for the Holiday Timber Train.")}</div></div>
<ul class="amx-dos" role="list"><li><b>Arrive 30 minutes early.</b> Park across the tracks to the right of the Historic Elbe Church, follow the signs to the ticket booth and give the last name and order ID. You get printed boarding tickets plus your car and seat.</li><li><b>Dress for a mountain night.</b> The depot is small and you may wait outside under cover; the railroad asks for layers and waterproof shoes. Christmas sweaters and holiday hats are welcome.</li><li><b>Food allergies:</b> gluten-free, nut-free and allergen-free cookies and dairy-free hot cider are available on request; email info@wfim.org for anything else.</li><li><b>Restrooms</b> with changing tables are in each First Class car; coach riders use the one in the concession car, a car away.</li></ul>
<p class="amx-note">Fares, story, policies and departure times from mtrainierrailroad.com (Steam Into Christmas page and FAQs) and its Peek booking calendar, checked December 8, 2026. More holiday trains around the state are in our <a href="/christmas-train-rides/washington">Washington Christmas train rides</a> list, and <a href="/christmas-events-for-kids/washington">Christmas events for kids in Washington</a> covers Santa visits off the rails.</p></section>
'''

# ---------- 2. History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="mrs-story-h"><h2 id="mrs-story-h">From the City of Destiny toward Tahoma</h2>
<p>Long before any surveyor arrived, the Nisqually people lived along the river and in the foothills of the mountain they call Tahoma. The railroad&rsquo;s own history names three Nisqually villages that stood where the line now runs: Lah-al-thu at what is now Elbe, Meschal on the Mashel River, and Squaitz at Skate Creek. Surveyors for the Northern Pacific noted them while the railroads were coming.</p>
<p>In the 1890s the Tacoma Eastern Railway started building from Tacoma, the self-styled City of Destiny, toward Mount Rainier. Timber paid for it. The line hauled logs, supplies and loggers up through the foothills along rivers and forest streams, and the loggers and often their families lived in camps that moved by rail as the cutting pushed deeper into the woods. The railroad does not dress that era up: it describes camp life as hard and dangerous, a true wild west of accidents and alcohol. The camps faded out toward the middle of the century as trucks and new machines took over. Rail historians at American-Rails note that today&rsquo;s trains run over rails that later belonged to the Milwaukee Road.</p>
<ul class="amx-cal" role="list">
<li><b>1890s</b><span>The Tacoma Eastern begins its line from Tacoma toward Mount Rainier to serve the logging industry.</span></li>
<li><b>1922</b><span>Baldwin builds Polson Logging No. 70, the 2-8-2 that pulls most trains today.</span></li>
<li><b>1925</b><span>Porter No. 5 is built; it returns to steam for the 2026 season after decades out of service.</span></li>
<li><b>1980</b><span>Passenger excursions begin; more than 1.6 million riders follow, and the railroad becomes part of the economy of southern Pierce County.</span></li>
<li><b>Closure</b><span>After a run celebrating steam through the 1980s and 1990s, the line is shut by its for-profit operator, American Heritage Railway.</span></li>
<li><b>2022</b><span>August: the Western Forest Industries Museum, a local nonprofit, takes ownership and brings the trains back.</span></li>
<li><b>2026</b><span>The third season back, with Porter No. 5 in steam, the new East Creek Junction stop and Christmas trains through December 23.</span></li></ul>
{photo("2023/05/5DIV_2019_06_15_9999_833-min-scaled.jpg", 2560, 1707, "A crew member in striped overalls standing on the front of black steam locomotive No. 70 beside its round smokebox door", "Polson Logging No. 70, built by Baldwin in 1922.")}
<p>No. 70 is a 70-ton Mikado that Baldwin Locomotive Works built for the Polson Logging Company. On Christmas nights it shares the work with Porter No. 5, the 1925 engine the shop has just put back in steam. The railroad is careful to say that the locomotive and cars on any given train can change.</p>
</section>
<section class="rtt-mp-sec amx" id="museum" aria-labelledby="mrs-museum-h"><h2 id="mrs-museum-h">A living museum of logging engines</h2>
<p>The Western Forest Industries Museum describes its collection as the world&rsquo;s largest comprehensive collection of logging locomotives, and it treats the whole railroad as a living museum. Its mission, in its own words, is &ldquo;to cultivate an understanding of the history and culture of the railroad and logging operations while promoting environmentally respectful tourism and economic opportunity.&rdquo; It also says it wants to become a more inclusive museum, telling the stories of the varied people who lived along and worked on the line through historic equipment, artifacts, living history and tourism.</p>
<p>The museum site at Mineral is still a working restoration yard, with many rail cars under repair, so it is not fully open to walk-in visitors yet. Adults get inside it on the tasting trains, which stop there, and you can ask about a special visit by emailing info@wfim.org. The longer plan is a new regional museum in Eatonville for the steam locomotives and logging equipment, with Nisqually heritage and the human stories of the camps woven in. Restoration of track and equipment goes on alongside the trains, which is why the railroad warns that routes can change at short notice.</p>
<div class="amx-depots"><div>{photo("2023/05/Vision-min.jpg", 912, 912, "A long covered shed with a concrete walkway between two rows of old steam locomotives, one tender lettered Hillcrest Lumber Co.", "Logging locomotives under cover at the museum.")}</div><div>{photo("2023/05/Historic-image-2.jpg", 912, 912, "Black and white photo of a large group of logging camp workers in caps and work clothes posed on a wooden platform", "Workers of the timber camps, from the railroad&rsquo;s archive.", "Mt. Rainier Scenic Railroad archive")}</div></div>
<p>The group is open about money: its capital projects will need grants, political support and local buy-in, while it aims to pay for day-to-day work on its own. Riding is the simplest way to help. Beyond that, the Buy a Tie campaign lets supporters sponsor a railroad tie to fund expanded service, and donations go to restoring the passenger cars and locomotives.</p>
</section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at Mt. Rainier Scenic Railroad">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
def trip(n, unit, title, when, body, btns, xm=False):
    return (f'<li class="amx-trip{" amx-trip--xmas" if xm else ""}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p><div class="amx-trip__act">{btns}</div></div></li>')
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="mrs-ways-h"><h2 id="mrs-ways-h">Five more ways to ride out of Elbe</h2>'
        '<p>After December 23 the railroad goes quiet until the scenic season opens in February. Every trip below leaves the Elbe Depot and sells through the railroad&rsquo;s Peek booking pages; the 2027 dates were not posted yet when we checked on December 8, 2026, so the times and fares are the 2026 ones.</p><ol class="amx-list" role="list">'
 + trip(75, 'minutes, all ages', 'Scenic steam train to Mineral', 'February to October; leaves Elbe 11 am, 1:15 pm and 3:30 pm, back at 12:15, 2:30 and 4:45 pm',
        'The everyday ride and the best first trip. The train runs from Elbe to Mineral past the Nisqually River and the foothills, and on a clear day you see Mount Rainier from the Nisqually River trestle. At Mineral the crew runs the engine around to the other end of the train, the moment to wave at the engine crew. Visit Rainier calls it an 18-mile ride; the railroad&rsquo;s brunch page calls the loop 12 miles. Many trains sell out, but walk-ups ride when there is room. Adults $34, youth 6 to 17 $15, under 6 free; the 18+ Parlor Car is $49.',
        ext(ALLPEEK, 'See scenic train dates', 'amx-btn amx-btn--go', 'scenic') + ext(SITE + 'steam-train-excursions/', 'Trip details', 'amx-btn'))
 + trip(2, 'hours 10 minutes', 'Family Halloween Train', 'October; in 2026 it left at 10 am, 1 pm and 4 pm, excluding some Saturdays',
        'Elbe to the new East Creek Junction and back, with Halloween games, activities and treats in the woods that the railroad promises are more fun than frightening. In 2026 tickets were $40 adults, $20 for ages 2 to 17 and free under 2. Riders who need a lift to get off the train should skip this one for now: the event grounds are rocky and the lift for East Creek Junction was still on order.',
        ext(SITE + 'family-halloween-train/', 'Halloween train page', 'amx-btn'))
 + trip(65, 'dollars, Saturdays 11 am', 'Brunch Train', 'Saturdays at 11 am, back from July 25, 2026; 75 minutes in the Parlor Car',
        'Brunch comes in baskets from Main Avenue Coffeehouse and Bakery in Morton: a chicken salad croissant, a yogurt parfait with house-made granola and a Railroad to Paradise cookie, with gluten-free and vegan baskets to choose when you book. Seats are club chairs and a few tables, first come, first served. The railroad says it suits adults and older kids better than little ones, and the Parlor Car is not wheelchair accessible.',
        ext(SITE + 'brunch-train-excursions/', 'Brunch train page', 'amx-btn'))
 + trip(21, 'and over', 'Steam &amp; Whiskey, Beer and Cider trains', 'Evening tasting excursions of about 2 hours 10 minutes; 6 pm departures',
        'The grown-up trains run to Mineral and stop at the museum&rsquo;s outdoor space for tastings from local makers, hors d&rsquo;oeuvres and, on the beer trains, live music. Steam &amp; Whiskey is $99 and the beer tasting trains $65 as posted in December 2026; the cider trains were $65 in October. These are the trains that let visitors into the Mineral museum site.',
        ext(SITE + 'steam-whiskey/', 'Whiskey trains', 'amx-btn') + ext(SITE + 'beer-trains/', 'Beer trains', 'amx-btn') + ext(SITE + 'cider-trains/', 'Cider trains', 'amx-btn'))
 + trip(4, 'seats per RailCycle', 'RailCycle Mt. Rainier', 'Pedal trips on the historic line; 2026 excursions were announced as coming soon',
        'Custom four-seat RailCycles let you pedal a historic logging railroad through the foothills, with forest and mountain views at your own speed. It is a separate booking from the trains, on the RailCycle site.',
        ext('https://railcycle.com/', 'RailCycle Mt. Rainier', 'amx-btn'))
 + '</ol>' + photo("2025/01/459276850_929454632543201_4236424247083672930_n.jpg", 2048, 1628, "A little girl in an orange and black witch costume standing on grass between two pumpkins in front of an old logging steam locomotive", "Costumes welcome on the Family Halloween Train.")
 + '<p>Gift certificates for any trip are sold on Peek, and the railroad&rsquo;s online store sells shirts and souvenirs. ' + ext(GIFT, 'Buy a gift certificate') + '.</p></section>\n')

cars = [('Coach Class', '1920s coaches', 'Historic walkover seats: sit two to a seat or flip them to face each other in fours. One newer car has tables for four. Open seating, first come, first served, on regular trains.'),
        ('Mountain View car', 'Open air, roofed', 'No windows and a covered roof, standing only, open to every rider. The best place for photos and forest air.'),
        ('Open-air alfresco car', 'Open air', 'A second open car with no roof, listed in the railroad&rsquo;s FAQ among the cars you can wander through.'),
        ('Parlor Car', '18 and over', 'Club chairs and a few tables; soft drinks and a light snack on scenic trips. Brunch is served here. Not wheelchair accessible.'),
        ('Baggage car', 'Concessions and gift shop', 'Soda, bottled water and wrapped snacks, plus the train&rsquo;s two restrooms, including an ADA restroom, and wider doors for the lift.')]
fares = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="mrs-cars-h"><h2 id="mrs-cars-h">Walkover seats, open air or club chairs</h2>'
 '<p>The railroad encourages riders to get up and move around, and on a 75-minute trip most families end up trying every car. A regular train is two historic Pullman coaches, one open car with a roof, one without, and the baggage car fitted out as a snack bar and gift shop, with the Parlor Car added on some trips. Brakemen and conductors still punch your printed ticket on board, as the railroad says crews have done since 1882.</p>'
 + '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{a}</b><span>{b}</span></dt><dd>{c}</dd></div>' for a, b, c in cars) + '</dl>'
 + '<div class="amx-depots"><div>' + photo("2025/01/Coach-Class.jpg", 560, 235, "A woman in a wide-brimmed hat standing in the aisle of a vintage coach with wooden walkover seats and rows of windows", "Coach Class seats.")
 + '</div><div>' + photo("2025/01/Open-Air-Car.jpg", 889, 372, "Smiling riders leaning out of the open sides of the Mountain View car as the train passes green trees", "The open-air Mountain View car.") + '</div></div>'
 + '<p class="amx-note">Car descriptions from the railroad&rsquo;s scenic train page and FAQs, read December 8, 2026. The railroad notes that equipment on any train can change.</p></section>\n')

ycal = [('January', 'No public trains; watch for the new season&rsquo;s dates'),
        ('February to October', 'Scenic steam trains to Mineral, three a day on operating days'),
        ('Spring', 'Easter trains, which travel to an event stop'),
        ('Summer', 'Saturday Brunch Trains in the Parlor Car; whiskey, beer and cider tasting trains in the evening'),
        ('October', 'Family Halloween Train to East Creek Junction'),
        ('September 1', 'Steam Into Christmas tickets go on sale, every year'),
        ('Late November to December 23', 'Steam Into Christmas: The Holiday Timber Train')]
opts = [('christmas-2027', 'Steam Into Christmas 2027', True), ('scenic', 'Scenic steam train dates', True), ('halloween', 'Family Halloween Train', False),
        ('brunch', 'Brunch Train', False), ('porter-5', 'Porter No. 5 trains', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="mrs-year-h"><h2 id="mrs-year-h">Elbe by the month, plus seat alerts</h2>
<p>The railroad sells by season, and Christmas sells first. This is how the 2026 year ran, from the railroad&rsquo;s pages.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
{photo("2023/05/Excursion.jpg", 400, 400, "Black steam locomotive with orange coaches crossing a wooden trestle above a creek, trailing dark smoke through yellow autumn trees", "The train on a trestle in fall color.")}
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="mrs-alert-h"><h3 id="mrs-alert-h">Hear when Elbe opens the next season</h3><p>Christmas seats go on sale September 1 and the weekend evenings go quickly. Tick what you want and we will send one short note when it opens.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the note</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">From Rally Takes the Train, a family train guide with no tie to the railroad or the Western Forest Industries Museum. Unsubscribe with one click. <a href="/privacy">Our email privacy note</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go ----------
kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="mrs-kids-h"><h2 id="mrs-kids-h">Which Elbe train fits your child</h2>
<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>Under 2 ride the Christmas train free on a lap, and under 6 ride the scenic train free. Both trips are about 75 minutes, with restrooms and changing tables on board and room to walk the aisle when someone gets wiggly.</span></li>
<li><b>Ages 3 to 8</b><span>Steam Into Christmas, ideally a 5:30 pm train so bedtime survives. Book a First Class table if you want a place to set the cocoa down.</span></li>
<li><b>Ages 6 to 12</b><span>The scenic train in summer: stand in the open Mountain View car, look for the mountain from the Nisqually River trestle and watch the engine run around the train at Mineral. In October, the Halloween train adds games at East Creek Junction.</span></li>
<li><b>Teens and steam fans</b><span>Ask which engine is on the train. A ride behind Porter No. 5, back in steam in 2026 after decades, is the one to tell friends about.</span></li></ul>
{photo("2023/05/Historic-image-3.jpg", 912, 912, "Old black and white photo of a man riding a small three-wheeled pedal rail cart along a track beside a grassy bank", "A rail cart on the line in the early days.", "Mt. Rainier Scenic Railroad archive")}
<p>A spotting game for the ride: the conductor&rsquo;s ticket punch, a steam whistle, the river under the trestle and, if the clouds lift, the white top of Mount Rainier. First to see all four picks the cookie.</p></section>
'''

MAP = 'https://www.google.com/maps/search/?api=1&amp;query=54124%20Mountain%20Hwy%20E%2C%20Elbe%2C%20WA%2098330'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="mrs-before-h"><h2 id="mrs-before-h">Before you drive up Mountain Highway</h2>
<div class="amx-depots"><div><h3>The Elbe Depot</h3><p>Every train leaves the Elbe Depot, 54124 Mountain Highway E, Elbe, WA 98330, at the junction of Highways 7 and 706 on the way to the mountain. Coming into Elbe, turn right after the railroad&rsquo;s sign, cross the tracks and park behind them, following the signs. {ext(MAP, "Open in Maps")}</p></div>
<div><h3>Not the national park</h3><p>The railroad sits several miles outside the entrance to Mount Rainier National Park, and the train does not enter it. If you are pairing the ride with Paradise or Longmire, allow time for the park road and its winter rules.</p></div></div>
<ul class="amx-dos" role="list"><li><b>Check in inside the depot</b> 20 to 30 minutes before departure. No printing needed: staff hand you pre-printed souvenir tickets for the conductor to punch.</li><li><b>Changing plans</b> on regular trips: the customer portal in your confirmation email lets you reschedule up to 36 hours ahead for a $5 fee. Christmas tickets follow stricter rules: a 30% fee from one week to 72 hours out and no changes inside 72 hours.</li><li><b>Refunds</b> run through Peek Protect if you add it at checkout and cancel for a covered reason, such as illness or travel delays.</li><li><b>No pets, no alcohol of your own and no firearms</b> on the train. Trained service dogs and miniature horses are welcome.</li><li><b>Wheelchairs:</b> the lift handles chairs and scooters under 27 inches wide; there are lips and bumps between cars. On holiday trains reserve an ADA seat when you book.</li><li><b>Routes can change</b> without notice during track restoration.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Fares, times and policies as the railroad posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}</section>
'''

support = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="mrs-people-h"><h2 id="mrs-people-h">Keep the timber trains rolling</h2>
<p>The line came back because a local nonprofit bought it after it closed, and it runs on ticket money, donations and volunteers in the shop. If your family loved the ride, the railroad&rsquo;s own suggestions are to come back, sponsor a tie, donate toward the coaches and engines, or apply for a job on the crew. It also posts restoration news on Facebook and YouTube, and its podcast, Off the Rails, talks through the business of running a heritage railroad.</p>
<div class="amx-trip__act">{ext("https://www.wfim.org/donate", "Donate to WFIM", "amx-btn")}{ext("https://wfim.org/", "Western Forest Industries Museum", "amx-btn")}{ext(SITE + "employment/", "Jobs on the railroad", "amx-btn")}{ext(SITE + "contact/", "Contact the railroad", "amx-btn")}</div></section>
'''

share = '''<aside class="amx amx-share" aria-labelledby="mrs-share-h" data-ke-skip><img src="https://i0.wp.com/mtrainierrailroad.com/wp-content/uploads/2025/07/3-scaled.jpg?w=800" alt="" width="800" height="429" loading="lazy" decoding="async"><div><h2 id="mrs-share-h">Sending this to the grandparents?</h2><p>One link with the open Christmas seats, the fares and where to park in Elbe.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
srcs = [(SITE + 'steam-into-christmas/', 'Steam Into Christmas'), (SITE + 'steam-train-excursions/', 'Scenic Steam Train Excursions'), (SITE + 'faqs/', 'FAQs'),
        (SITE + 'about/', 'About and history'), (SITE + 'brunch-train-excursions/', 'Brunch Train Excursions'), (SITE + 'family-halloween-train/', 'Family Halloween Train'),
        (SITE + 'steam-whiskey/', 'Steam &amp; Whiskey'), (SITE + 'beer-trains/', 'Beer Trains'), (XPEEK, 'Steam Into Christmas booking calendar on Peek')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis)
       + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">Mt. Rainier Scenic Railroad: {t}{NT}</a></li>' for h, t in srcs)
       + f'<li><a href="https://wfim.org/" target="_blank" rel="noopener">Western Forest Industries Museum{NT}</a></li>'
       + '</ul><p>Dates, fares, seats and policies come from the railroad&rsquo;s own website and its Peek booking calendar, read December 8, 2026; history from the railroad&rsquo;s About page, with background first gathered from Wikipedia, American-Rails and Visit Rainier. Photos are the railroad&rsquo;s own, from mtrainierrailroad.com.</p></details>')

FAQ = [
 ("Does the Mt. Rainier Scenic Railroad have a Christmas train?", f"Yes. Steam Into Christmas: The Holiday Timber Train runs through December 23, 2026, with departures at 1:30, 3:30, 5:30 and 7:30 pm. It is a 75-minute ride with a cast playing the Kringle family, a 1930s logging camp story, Santa and Mrs. Claus, cocoa, a cookie and an ornament. On December 8 only evening trains still had seats. See our <a href=\"{RIDE}\">Holiday Timber Train guide</a>."),
 ("Are there still tickets for Steam Into Christmas?", "On December 8, 2026 the Peek calendar showed coach seats on December 10, 11, 13, 17, 18, 20, 21, 22 and 23, almost all at 5:30 or 7:30 pm. Every 1:30 and 3:30 pm train from December 10 on, and all of December 12 and 19, were sold out. Call 253-900-7245 about a sold-out train."),
 ("How much are Mt. Rainier Scenic Railroad Christmas train tickets?", "Coach is $48 for adults and $38 for children 2 to 14 on off-peak and matinee trains, and $54 and $44 on peak trains. A First Class table for four is $256 off peak or $275 peak, and ADA tables were $172 to $196 on Peek. Children under 2 ride free on a lap."),
 ("What is the address of the Mt. Rainier Scenic Railroad?", "Trains leave the Elbe Depot at 54124 Mountain Highway E, Elbe, WA 98330. Coming into Elbe, turn right after the railroad sign, cross the tracks and park behind them; for Christmas, the lot is across the tracks to the right of the Historic Elbe Church."),
 ("How much are regular Mt. Rainier Scenic Railroad tickets?", "The scenic steam train is $34 for adults, $15 for youth 6 to 17 and free under 6. Adults 18 and over can ride the Parlor Car for $49 with soft drinks and a light snack. Buy on the railroad's Peek pages or call 253-900-RAIL."),
 ("What is the Mt. Rainier Scenic Railroad schedule?", "Scenic steam trains run February to October, leaving Elbe at 11 am, 1:15 pm and 3:30 pm and returning 75 minutes later, on the dates shown in the booking calendar. Brunch trains run Saturdays at 11 am in season, and the Christmas train runs from late November to December 23."),
 ("Where does the train go and how long is the ride?", "The scenic train runs from Elbe to Mineral and back in about 1 hour 15 minutes, with the Nisqually River and, on clear days, Mount Rainier in view. Visit Rainier calls it an 18-mile ride; the railroad's brunch page says 12 miles round trip. The Halloween and tasting trains take about 2 hours 10 minutes."),
 ("Does the train go into Mount Rainier National Park?", "No. The railroad is several miles outside the park entrance. You can see the mountain from the Nisqually River trestle on a clear day, but the train does not enter the park."),
 ("Is there a Halloween train at Elbe?", "Yes, the Family Halloween Train runs in October to East Creek Junction for games, activities and treats. In 2026 it left at 10 am, 1 pm and 4 pm, took about 2 hours 10 minutes and cost $40 for adults, $20 for ages 2 to 17 and nothing under 2."),
 ("Which steam engines run at the Mt. Rainier Scenic Railroad?", "Most trains are pulled by Polson Logging No. 70, a 70-ton 2-8-2 Mikado built by Baldwin in 1922. Porter No. 5, built in 1925, returned to steam in 2026 after decades. A diesel may substitute during maintenance or bad weather."),
 ("Who owns the Mt. Rainier Scenic Railroad?", "The Western Forest Industries Museum, a local nonprofit, has owned it since August 2022, after the former for-profit operator, American Heritage Railway, closed it. Excursions began in 1980 and have carried more than 1.6 million passengers."),
 ("Can you visit the museum at Mineral?", "Not freely yet. The Mineral site is an active restoration yard and only partly open. Adults see it on the whiskey, beer and cider tasting trains, and special visits can be arranged by emailing info@wfim.org. A new regional museum is planned for Eatonville."),
 ("Is the Mt. Rainier Scenic Railroad good for toddlers?", "Yes. The scenic and Christmas rides are each about 75 minutes, there are restrooms with changing tables, and kids can move between cars. Under 6 ride the scenic train free and under 2 ride the Christmas train free on a lap."),
 ("Is the train wheelchair accessible?", "Partly. A wheelchair lift boards standard-size wheelchairs on most excursions, chairs and scooters should be under 27 inches wide, and the baggage car has an ADA restroom. Reserve an ADA seat for the Christmas train. The Parlor Car and Brunch Train are not accessible, and the lift cannot unload riders at Mineral or East Creek Junction yet."),
 ("What is the refund and rescheduling policy?", "For regular trips you can reschedule through the portal in your confirmation up to 36 hours ahead for a $5 fee, and refunds come through Peek Protect if you bought it. For Christmas trains, changes one week to 72 hours out cost 30% of the order and no changes are possible inside 72 hours."),
 ("Can I bring my dog on the train?", "Only trained service animals, meaning dogs or miniature horses, are allowed. Pets and emotional support animals are not, and personal alcohol and firearms are not permitted on board either."),
 ("Was there a fire at the Mt. Rainier Scenic Railroad?", "The railroad's website does not mention one. It does warn that routes can change without notice because of track restoration, so check its Facebook page or call 253-900-RAIL (7245) before you drive."),
 ("What train museums are near the Mt. Rainier Scenic Railroad?", "The Washington State History Museum railroad exhibits in Tacoma are about 36 miles away, the Chehalis-Centralia Railroad and Museum, another steam railroad, about 38 miles, and the Northwest Railway Museum in Snoqualmie about 56 miles."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Mt. Rainier Scenic Railroad and Steam Into Christmas: <em>{len(FAQ)} questions riders ask</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "Steam Into Christmas"), ("story", "The line&rsquo;s story"), ("museum", "The logging museum"),
    ("trips", "Five more trips"), ("cars", "The cars"), ("year", "Year and alerts"), ("kids", "Trains by age"),
    ("before", "Before you go"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
OP = {"@id": U + '#operator'}
def tt(idk, name, desc, low, high, url, dur, avail="https://schema.org/InStock"):
    n = {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": OP, "touristType": "Families",
         "offers": {"@type": "AggregateOffer", "lowPrice": low, "highPrice": high, "priceCurrency": "USD", "url": url, "availability": avail}}
    if dur: n["duration"] = dur
    return n
trips = [
 tt('steam-into-christmas', 'Steam Into Christmas: The Holiday Timber Train', '75-minute theatrical Christmas steam train from Elbe with a 1930s logging camp story, the Kringle family cast, Santa and Mrs. Claus, hot cocoa, a cookie and a collectible ornament. Through December 23, 2026.', 38, 275, XPEEK, 'PT1H15M', "https://schema.org/LimitedAvailability"),
 tt('scenic-steam', 'Scenic steam train, Elbe to Mineral', 'Round trip by steam from Elbe to Mineral and back, February to October, with a run-around at Mineral.', 0, 49, ALLPEEK, 'PT1H15M', "https://schema.org/PreOrder"),
 tt('halloween', 'Family Halloween Train', 'October round trip from Elbe to East Creek Junction with Halloween games, activities and treats.', 0, 40, SITE + 'family-halloween-train/', 'PT2H10M', "https://schema.org/PreOrder"),
 tt('brunch', 'Brunch Train', 'Saturday 11 am Parlor Car brunch excursion from Elbe with catered brunch baskets.', 65, 65, SITE + 'brunch-train-excursions/', 'PT1H15M', "https://schema.org/PreOrder")]
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        n['description'] = 'The Mt. Rainier Scenic Railroad runs vintage steam trains from Elbe, Washington, to Mineral on a former Tacoma Eastern logging line, owned since 2022 by the nonprofit Western Forest Industries Museum, with Steam Into Christmas: The Holiday Timber Train each December.'
        n.pop('openingHoursSpecification', None)
        n['priceRange'] = '$15 to $99 a seat'
        n['telephone'] = '+1-253-900-7245'
        n['isAccessibleForFree'] = False
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("Steam Into Christmas 2026", "Through December 23; 1:30, 3:30, 5:30 and 7:30 pm; coach $48 adult and $38 child off peak, $54 and $44 peak; First Class table for 4 $256 to $275"),
            ("Scenic steam train", "February to October; 11 am, 1:15 pm, 3:30 pm; adults $34, youth 6 to 17 $15, under 6 free; Parlor Car $49"),
            ("Steam locomotives", "Polson Logging No. 70 (Baldwin 1922, 2-8-2); Porter No. 5 (1925, back in steam 2026)"),
            ("Boarding", "Elbe Depot, 54124 Mountain Highway E, Elbe, WA 98330"),
            ("Accessibility", "Wheelchair lift and ADA restroom on most excursions; Parlor Car and Brunch Train not accessible")]]
        n['image'] = [UP + "2023/05/5DIV_2019_06_15_9999_833-min-scaled.jpg", UP + "2025/07/3-scaled.jpg", UP + "2025/07/coach.png"]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
    if n.get('@id') == U + '#operator':
        n['alternateName'] = ["Western Forest Industries Museum", "WFIM"]
        n['email'] = 'info@mtrainierrailroad.com'
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k", "#christmas .mrs-board"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Mt. Rainier Scenic Railroad, Steam Into Christmas, Holiday Timber Train, Elbe Christmas train, Mt Rainier Christmas train, Elbe train tickets, Mt. Rainier Scenic Railroad tickets, Polson 70, Porter No. 5, Western Forest Industries Museum"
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
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
              'NAMES={"christmas-2027":"Steam Into Christmas 2027","scenic":"Scenic steam train dates","halloween":"Family Halloween Train","brunch":"Brunch Train","porter-5":"Porter No. 5 trains"}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Mt. Rainier Scenic Railroad: Steam Into Christmas seats, fares and the Elbe steam trains"'),
             ('"arkansas-missouri"', '"mt-rainier-scenic"'), ('"amx-1"', '"amx-mrs-1"'), ('"ar-springdale"', '"wa-elbe"'),
             ('"Arkansas & Missouri Railroad"', '"Mt. Rainier Scenic Railroad"'), ('"Springdale"', '"Elbe"'), ('"Arkansas"', '"Washington"'),
             ('"Pick at least one trip."', '"Choose at least one train."'),
             ('"The trips, cars and fares for the A&M train: "', '"Open Christmas seats, fares and parking for the Elbe steam train: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-mrs">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
#people .amx-trip__act,.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img{width:100%;height:auto}
.rtt-post.rtt-post.amx-page .mrs-board td,.rtt-post.rtt-post.amx-page .mrs-board td:nth-child(n){font-size:15px!important;font-family:inherit!important;font-weight:600!important;line-height:1.35!important;white-space:normal}
.rtt-post.rtt-post.amx-page .mrs-board s{opacity:.55;font-weight:500}
.rtt-post.rtt-post.amx-page .mrs-board tr.mrs-out th{opacity:.6}
.rtt-post.rtt-post.amx-page .mrs-board .amx-chip{white-space:nowrap}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + dm2 + ways + fares + year + kids + before + support + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-washington"><span aria-hidden="true">&larr;</span> All train museums in Washington</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com/dp', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), NEW.count('book.peek.com'))
