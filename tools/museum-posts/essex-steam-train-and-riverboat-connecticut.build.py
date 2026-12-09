# Essex Steam Train & Riverboat (Essex, CT), Dec 8 2026 (agent 3 run 6): A&M (amx) design, RULE ZERO + RULE ONE.
# Original had no kids mode, no Museum Verified block. Kept: crumb, badges, highlights, passport + share row, glance/contact panel,
# nearby, more links, claim box, sources, crosslinks, every true fact. Removed: flip book, Bring Rally along, coloring box, Amazon card.
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'essex-steam-train-and-riverboat-connecticut'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
ES = 'https://essexsteamtrain.com'
UP = ES + '/wp-content/uploads/'
SHOP = 'https://essex-steam-train-riverboat.myshopify.com/collections/'
NPE_SHOP = SHOP + '2026-special-events'
TB_SHOP = SHOP + '2026-train-riverboat'
DIN_SHOP = SHOP + '2027-essex-clipper-dinner-train'
BWS_SHOP = SHOP + 'holiday-princess-breakfast-with-santa'
XMAS = ES + '/christmas-2025/'
RIDE = '/christmas-train-rides/connecticut/north-pole-express-essex'
EVPAGE = '/christmas-events/north-pole-express-at-essex-steam-train-ct'
bk = lambda u, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener" data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me when 2027 dates open', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
def fig(src, w, hh, alt, cap, credit='Essex Steam Train &amp; Riverboat'):
    return f'<figure class="amx-ph"><img src="{src}" alt="{alt}" width="{w}" height="{hh}" loading="lazy" decoding="async"><figcaption>{cap} <span>Photo: {credit}.</span></figcaption></figure>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'
P_COND = UP + '2022/08/20211113-102023001432-3Z2A3469-PRE_NR-clear-scaled.jpg'   # 2560x1707 conductor with lantern by steam at night
P_WAVE = UP + '2022/08/20211113-102023001432-3Z2A2750-PRE_NR-clear-scaled.jpg'   # 2560x1707 child waving at a coach window
P_PLAT = UP + '2022/08/20211113-042011000892-IMG_2827-PRE_NR-clear-scaled.jpg'   # 2560x1707 lit station platform, TICKETS sign
P_ELF = UP + '2022/08/WBC_6467-scaled.jpg'                                       # 2560x1707 costumed cast member singing in a lit coach
P_RIVER = UP + '2026/06/DT3-scaled.jpeg'                                          # 2560x999 river view from the train at dusk
P_BOAT = UP + '2019/06/steam.jpg'                                                 # 844x453 Becky Thatcher riverboat
P_LOCO = UP + '2019/06/ESTR_TrainBoat_Train.jpg'                                  # 494x364 steam locomotive
P_COACH = UP + '2019/06/ESTR_TrainBoat_Coach.jpg'                                 # 360x225 coach interior

# ---------------------------------------------------------------- head
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
badges = re.search(r'<p class="rtt-mu-badges">[\s\S]*?</p>', ORIG).group(0)
OLDST = '<span class="rtt-mu-tag rtt-mp-status">Operating days and times are posted on the railroad&#x27;s website</span>'
assert OLDST in badges
badges = badges.replace(OLDST, '<span class="rtt-mu-tag rtt-mp-status">North Pole Express nights through December 23, 2026</span>')
hl = re.search(r'<ul class="rtt-mp-hl" role="list">[\s\S]*?</ul>', ORIG).group(0)
hl = hl.replace('</ul>', '<li>North Pole Express in December</li></ul>')
row = re.search(r'<p class="rtt-mp-row">[\s\S]*?</p>', ORIG).group(0)
assert 'rtt-mu-pass' in row
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="CT">\n' + crumb
 + '<p class="rtt-post__meta"><span>Essex, Connecticut &middot; Updated December 8, 2026 &middot; 13 min read</span></p>'
 + badges
 + '<p class="rtt-post__lede">The Essex Steam Train is the railroad people mean when they search for the Polar Express in Connecticut, though its Christmas trip has its own name: the North Pole Express, a 90-minute night ride with Santa, cocoa and pajamas from the 1892 Essex Station, running until December 23, 2026. The rest of the year the same Valley Railroad pairs a steam train with a Connecticut River riverboat, the only connection of its kind in the country.</p>'
 + hl + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
DAYS = [('Tue, Wed, Thu', 'Dec 9 to 10, 15 to 17', '4:00 to 8:00 pm, every half hour', '$60 coach, $95 first class'),
        ('Friday', 'Dec 11 and 18', '4:00 to 8:00 pm, every half hour', '$70 coach, $105 first class'),
        ('Sat and Sun', 'Dec 12 to 13, 19 to 20', '2:00 to 8:00 pm, every half hour', '$70 coach, $105 first class'),
        ('Monday', 'Dec 21, added train', '5:00 pm only', '$70 coach, $105 first class'),
        ('Tuesday', 'Dec 22', '4:00 to 8:00 pm, every half hour', '$70 coach, $105 first class'),
        ('Wednesday', 'Dec 23, last night', '2:00 to 8:00 pm, every half hour', '$70 coach, $105 first class')]
board = ('<div class="amx-tbl esx-board"><table><caption class="rtt-sr">North Pole Express departure pattern after December 8, 2026, from essexsteamtrain.com</caption><thead><tr><th scope="col">Day</th><th scope="col">Dates left</th><th scope="col">Departures</th><th scope="col">Per seat</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td><td>{d}</td></tr>' for a, b, c, d in DAYS) + '</tbody></table></div>')
SEATS = [('Coach', 'Padded bench seat, assigned by car', '$60', '$70'),
         ('First Class', 'Your own seat; drinks for sale', '$95', '$105'),
         ('Premium First Class', 'Upgraded bar and a gift for every passenger; sold by the full or half car on select departures', '$120', '$120')]
seats = ('<div class="amx-tbl esx-seats"><table><caption class="rtt-sr">North Pole Express 2026 seat classes and fares</caption><thead><tr><th scope="col">Car</th><th scope="col">What you get</th><th scope="col">Tue to Thu</th><th scope="col">Fri to Sun, Dec 21 to 23</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td><td>{d}</td></tr>' for a, b, c, d in SEATS) + '</tbody></table></div>')
KK = [('Hot dog', '$6'), ('Hot jumbo pretzel', '$8'), ('Macaroni and cheese', '$10'), ('Quesadilla (chicken +$4, specialty +$5)', '$10'),
      ('Turkey or Buffalo chicken wrap', '$12'), ('Chicken tenders and tots', '$16'), ('Cookie bundle or gummy candy bag', '$6'),
      ('Hot chocolate', '$4'), ('Soda, seltzer or bottled water', '$3')]
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="esx-xmas-h"><h2 id="esx-xmas-h">North Pole Express nights at Essex Station</h2>'
 '<p>From the week before Thanksgiving until two days before Christmas, the Valley Railroad turns its excursion train into what it calls a locomotive-powered sleigh. Each trip lasts about 90 minutes round trip and leaves after dark or close to it. Santa and Mrs. Claus walk the cars, there are sing-alongs, hot chocolate and sugar cookies, and every child goes home with a small gift from Santa. Kids are invited to wear pajamas, and the railroad adds a practical note: make them warm ones, because the platform is cold.</p>'
 + fig(P_COND, 1600, 1067, 'A conductor holding a lantern raises his arm beside a vintage coach as steam billows across a lit station platform at night', 'Boarding call on a North Pole Express night at Essex.')
 + '<ol class="amx-list" role="list">'
 + xtrip('21', 'December, Monday', 'The added Monday train', 'Monday, December 21, 2026 &middot; one departure at 5:00 pm',
   '<p>The railroad added a single Monday night departure late in the season, the only Monday on the 2026 calendar. On December 8 its Christmas page carried exactly one purchase button, for this train, at the Friday to Sunday fare.</p>'
   '<p class="amx-trip__fare">$70 coach, $105 first class per seat. Children under 1 riding on a lap need no ticket.</p>',
   bk(NPE_SHOP, 'Buy Dec 21 seats in the railroad&rsquo;s shop', 'npe-dec21') + f'<a class="amx-link" href="{RIDE}">Our North Pole Express ride guide</a>', 'amx-trip amx-trip--xmas')
 + xtrip('14', 'nights left after Dec 8', 'The rest of the 2026 run', 'December 9 to 23, 2026 &middot; Tuesday to Sunday, plus Monday, Dec 21',
   '<p>Every departure was sold online only, first come, first served, and when we checked in early November most weekend trains were already full. Seats still on offer, if any, appear only in the railroad&rsquo;s Shopify store; a seat sitting in your cart is not held until payment goes through. There is no phone or walk-up sale at Essex Station.</p>'
   '<p class="amx-trip__fare">Tuesday to Thursday $60 coach, $95 first class; Fridays, weekends and December 21 to 23 $70 coach, $105 first class.</p>',
   bk(NPE_SHOP, 'Check remaining North Pole Express seats', 'npe-shop') + f'<a class="amx-link" href="{EVPAGE}">Event page with dates</a>', 'amx-trip amx-trip--xmas')
 + '</ol>'
 '<h3 class="amx-h3" id="pattern">The departure pattern, day by day</h3>' + board
 + '<p class="amx-note">Trains leave on the hour and the half hour within each window. Weekday trains start at 4 pm; Saturday, Sunday and Wednesday, December 23 trains start at 2 pm, so the early ones are the gentlest option for small children who melt down after dark.</p>'
 '<h3 class="amx-h3" id="seats">Bench, armchair or premium car</h3>' + seats
 + '<p>Seating is assigned by car, in both coach and first class, so a family or a group of friends has to buy every ticket on one order to land in the same car. Before individual sales opened on August 5, the railroad sold some full, half and quarter cars and four-seat sections to groups; it says it never lets those block sales sell out a departure.</p>'
 + fig(P_WAVE, 1600, 1067, 'A small child in a reindeer sweater presses both hands to a coach window, smiling, with Christmas lights inside the car', 'Waving from a coach on the North Pole Express.')
 + '<div class="amx-show"><p><b>Tickets come by mail</b><span>The railroad mails North Pole Express tickets to the address on your order from the first week of November; open the envelope, because event updates ride along with them. Orders placed close to the trip are held at the ticket window at the station instead. All sales are final: no refunds, exchanges or credits.</span></p></div>'
 '<div class="amx-show"><p><b>Arrive 30 minutes early</b><span>Park at 1 Railroad Avenue, Essex. Boarding begins about 10 minutes before departure, everyone must be seated five minutes before the train leaves, and the train does not wait for late arrivals or traffic. The trains run in all weather; any postponement or cancellation goes up on the railroad&rsquo;s Facebook page and home page by noon that day.</span></p></div>'
 '<div class="amx-show"><p><b>Questions go by email</b><span>Because the call center is busy with excursion bookings, the railroad does not take North Pole Express questions by phone. Use the email address on its Christmas page and a customer care representative writes back.</span></p></div>'
 '<h3 class="amx-h3" id="kringle">A Kringle Kitchen bite before boarding</h3>'
 '<p>The railroad posted a Christmas menu called Kringle Kitchen, &ldquo;great eats from the North Pole,&rdquo; with its 2026 pages. Handy if your departure lands at supper time:</p>'
 '<ul class="amx-cal esx-menu" role="list">' + ''.join(f'<li><b>{p}</b><span>{n}</span></li>' for n, p in KK) + '</ul>'
 '<h3 class="amx-h3" id="atrium">Santa without the train: two Atrium mornings</h3>'
 '<p>The railroad also runs two Christmas mornings in The Atrium at 6 Main, in the old Witch Hazel Works building at 6 Main Street, Centerbrook. Neither includes a train or riverboat ride.</p>'
 '<ul class="amx-dos" role="list"><li><b>Breakfast with Santa, December 12 and 13.</b> Check in at 9:00 am; breakfast buffet and Santa from 9 to 11. Santa reads a story, each table gets its own moment with him for letters, wishes and photos, Mrs. Claus brings her homemade sugar cookies, Rudolph may drop in, and each child leaves with a small gift. $74.99 per person, ages 2 and up. ' + ext(BWS_SHOP, 'Breakfast tickets') + '</li>'
 '<li><b>Holiday Princess Jubilee, December 5 and 6.</b> The third annual princess brunch already ran for 2026 (Elsa&rsquo;s Ice Crystal Station, snowflake ornaments, Santa&rsquo;s Magic Mailbox, storytime, $89.99 ages 2 and up). Watch for it again next December.</li></ul>'
 '<p class="amx-note">North Pole Express dates, times, fares, seat classes, ticket, arrival and weather policies from essexsteamtrain.com (Christmas 2026 and North Pole Express FAQ pages), Kringle Kitchen menu and Atrium event pages, checked December 8, 2026. We could not read live seat counts from the ticket store. ' + al('npe-2027', 'Email me when the 2027 North Pole Express goes on sale', 'amx-link') + '</p></section>')

# ---------------------------------------------------------------- 2. History
TL = [('Jul 17, 1868', 'James C. Walkley, president of the Charter Oak Life Insurance Company, and partners get a state charter for the Connecticut Valley Railroad.'),
      ('1868 to 1870', 'Surveyors map a line from Hartford to Saybrook Point; construction starts in 1870, at Higganum.'),
      ('Jul 29, 1871', 'First ceremonial train over the 45-mile line. Regular trains from July 31; official opening August 24, with fifteen stops.'),
      ('1876', 'The company defaults on its second mortgage bonds and goes into receivership.'),
      ('1880 to 1892', 'The Hartford &amp; Connecticut Valley Railroad takes over, the New Haven Railroad buys control in 1882, and the line becomes part of the New Haven system in 1892, the year Essex Station opens.'),
      ('1917 to 1933', 'Passenger service ends in stages as cars and trucks take the traffic; by the late 1950s there is only weekday local service at 30 mph.'),
      ('1961 to 1968', 'The New Haven goes bankrupt; two slow freights a week use rusting rail. The last New Haven train runs on the Valley in March 1968.'),
      ('1969 to 1970', 'Volunteers win a temporary lease from Penn Central. Penn Central hands the branch to the state on August 15, 1969; the Valley Railroad Company gets its formal lease on June 1, 1970.'),
      ('Jul 29, 1971', 'A hundred years to the day after the first ceremonial run, the first train of the new Valley Railroad steams from Essex to Deep River.')]
LOCOS = [('40', 'Steam, 2-8-2', '1920, American Locomotive Company', 'Operating'),
         ('97', 'Steam, 2-8-0', '1923, American Locomotive Company', 'Operating; seen in Indiana Jones and the Kingdom of the Crystal Skull'),
         ('3025', 'Steam, 2-8-2', '1989, Tangshan works, China', 'In its 1,472-day inspection and overhaul'),
         ('0901, 0902, 0904, 0905', 'Diesel, GE 80-ton', '1940 to 1953, General Electric', 'Operating; 0901 pulls the Essex Clipper'),
         ('Becky Thatcher', 'Riverboat', '1961', 'Carries the Deep River Landing cruise')]
CARS = [('Wallingford', 'Pullman, 1927', 'A 36-seat parlor car for the New Haven&rsquo;s Merchants Limited, later on the Kansas City Southern; bought in 1978, first-class car on the steam train until 1991, then a diner.'),
        ('Meriden', 'Pullman, 1924', 'Built as the parlor car Provincetown (later Plymouth) for the Merchants Limited between New York and Boston; arrived a gutted hulk and was rebuilt as a dining car.'),
        ('Goodspeed', 'Pennsylvania Railroad, 1927', 'Christened DaCosta for the PRR&rsquo;s Congressional between New York and Washington; bought rusted in 1988, a holiday and fall parlor car, in the dinner train since 2022 with its own air conditioning.'),
        ('Colonial Hearth', 'St. Louis Car Company, 1953', 'U.S. Army kitchen car 89643 from the troop train era; acquired in 1986 for the dinner train.')]
SVG = ('<figure class="amx-prof esx-line" aria-labelledby="esx-line-c"><svg viewBox="0 0 720 200" role="img" aria-labelledby="esx-line-t esx-line-d"><title id="esx-line-t">The Essex Steam Train and riverboat route</title>'
 '<desc id="esx-line-d">A sketch of the trip. The train leaves Essex Station, runs north past Pratt Cove to Deep River Landing, where riverboat passengers change to the Becky Thatcher, and continues to Chester before turning back. The riverboat cruises the Connecticut River past Selden Neck, Gillette Castle and the Goodspeed Opera House toward the Haddam Swing Bridge.</desc>'
 '<path d="M20 150 C 160 160 260 120 380 132 S 600 150 700 120" fill="none" stroke="#9fb7c4" stroke-width="16" stroke-linecap="round" opacity=".55"/>'
 '<text x="610" y="168" class="amx-svg-l" text-anchor="middle">Connecticut River</text>'
 '<path d="M40 92 L 300 80 L 470 66" fill="none" stroke="#231c19" stroke-width="3"/>'
 '<g stroke="#231c19" stroke-width="1.5">' + ''.join(f'<path d="M{x} {y-5}v10"/>' for x, y in [(70, 91), (110, 89), (150, 87), (190, 86), (230, 84), (270, 82), (330, 78), (370, 75), (410, 71), (450, 68)]) + '</g>'
 '<g class="amx-svg-dot"><circle cx="40" cy="92" r="7"/><circle cx="300" cy="80" r="6"/><circle cx="470" cy="66" r="6"/></g>'
 '<g class="amx-svg-l"><text x="40" y="70" text-anchor="start">Essex Station</text><text x="300" y="58" text-anchor="middle">Deep River Landing</text><text x="470" y="46" text-anchor="middle">Chester</text><text x="160" y="118" text-anchor="middle">Pratt Cove</text></g>'
 '<path d="M300 88 C 330 120 380 136 430 136 S 560 140 640 128" fill="none" stroke="#8c1005" stroke-width="3" stroke-dasharray="7 6"/>'
 '<g class="amx-svg-l"><text x="520" y="112" text-anchor="middle">riverboat: Selden Neck, Gillette Castle,</text><text x="560" y="96" text-anchor="middle">Goodspeed Opera House, Haddam Swing Bridge</text></g>'
 '</svg><figcaption id="esx-line-c">Not to scale. The train covers a 12-mile round trip; the riverboat leg from Deep River Landing lasts about 1 hour 15 minutes.</figcaption></figure>')
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="esx-story-h"><h2 id="esx-story-h">Volunteers who would not let the Valley line go</h2>'
 '<p>The Valley Railroad Company, reporting mark VALE, is unusual among tourist lines: in one form or another the company has existed since 1868. It was chartered that July to run trains down the Connecticut River from Hartford to Saybrook Point, and because the valley needed no tunnels and no major bridges, the 45-mile line was finished by the summer of 1871. It never grew into more than a busy branch, carrying passengers and delivering supplies and merchandise to the river towns and their factories, and it slowly faded as roads improved after World War I.</p>'
 '<p>By the late 1960s the New Haven Railroad was gone and Penn Central owned a rusted branch it had no use for. A group of rail enthusiasts worried it would be torn up and got a temporary lease, then the State of Connecticut took the line and leased it back to them. After thousands of hours of mostly volunteer work, the first steam train of the new Valley Railroad left Essex for Deep River on July 29, 1971, a century to the day after the first ceremonial run. It has been running ever since, and today it leases about 21.67 miles of state-owned track running from Old Saybrook to Middletown, with the trains using the restored southern part.</p>'
 '<p>The company sums up its job as keeping alive Connecticut&rsquo;s mechanical, industrial and transportation heritage by running vintage steam and diesel locomotives and passenger coaches, and maintaining everything behind them. The not-for-profit Friends of the Valley Railroad lets members work on real track, rolling stock and engines.</p>'
 '<h3 class="amx-h3" id="ledger">Valley line ledger, 1868 to 1971</h3>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{y}</b></dt><dd>{t}</dd></div>' for y, t in TL) + '</dl>'
 + fig(P_PLAT, 1600, 1067, 'The lit wooden platform of Essex Station at night, with garland and string lights, a TICKETS sign and vintage coaches alongside', 'Essex Station, built in 1892, dressed for December.')
 + '<h3 class="amx-h3" id="fleet">Two Alcos, a Tangshan Mikado and a riverboat</h3>'
 '<div class="amx-tbl esx-fleet"><table><caption class="rtt-sr">Valley Railroad steam and diesel locomotives and the riverboat</caption><thead><tr><th scope="col">Number</th><th scope="col">Type</th><th scope="col">Built</th><th scope="col">Today</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td><td>{d}</td></tr>' for a, b, c, d in LOCOS) + '</tbody></table></div>'
 '<p>The railroad says it has two operating steam locomotives, and on any given day the engine on your train can be steam or one of the vintage GE diesels. The line has also been a film set: Amistad, Ragtime, Malcolm X and the Hallmark movie Next Stop, Christmas were partly shot here.</p>'
 '<h3 class="amx-h3" id="parlors">Parlor cars with Merchants Limited pedigrees</h3>'
 '<ul class="amx-dos" role="list">' + ''.join(f'<li><b>{n}</b> ({b}). {t}</li>' for n, b, t in CARS) + '</ul>'
 + SVG +
 '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">Steam train out, riverboat on, steam train home</h2><p>Essex Steam Train &amp; Riverboat calls itself the only steam train and riverboat connection in the country. The train drops you at Deep River Landing, the Becky Thatcher takes you up the Connecticut River, and the train is waiting when the boat comes back.</p></aside>')

# ---------------------------------------------------------------- 3. Booking
FARES = [('Steam Train &amp; Riverboat, coach', '$49'), ('Steam Train &amp; Riverboat, first class', '$65'), ('Steam Train &amp; Riverboat, caboose', '$54'),
         ('Steam Train only, coach', '$29'), ('Steam Train only, caboose', '$34'), ('Essex Clipper Dinner Train, 18 and up', '$129.99')]
trips = ('<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="esx-rides-h"><h2 id="esx-rides-h">May to October: steam, river and caboose</h2>'
 '<p>The everyday Essex trip starts at the 1892 station and makes a narrated 12-mile round trip into a stretch of the lower Connecticut River Valley that The Nature Conservancy has named one of the last great places on Earth. The train rolls through the New England towns of Deep River and Chester and past Selden Neck State Park, which you can otherwise reach only by boat, and the tidal wetlands of Pratt Cove and Chester Creek, where riders spot cormorants, swans, herons, egrets and red-winged blackbirds.</p>'
 + fig(P_RIVER, 1600, 624, 'A wide view of the Connecticut River at dusk, still water and wooded shoreline seen from beside the train', 'The river valley from the train.')
 + '<ol class="amx-list" role="list">'
 + xtrip('1', 'hour', 'Steam Train only', '2026: weekends in May, Thursday to Sunday June 4 to September 27, Thursday to Monday in October &middot; 11:00, 12:30, 2:00',
   '<p>The out-and-back train ride on its own, the easier pick for toddlers and preschoolers. Coach cars have flip-back padded benches where every seat is a window seat.</p>'
   '<p class="amx-trip__fare">2026: $29 coach, $34 caboose.</p>', bk(TB_SHOP, 'Train tickets', 'trainboat'))
 + xtrip('2.5', 'hours', 'Steam Train &amp; Riverboat', 'Same days and times &middot; train to Deep River Landing, 1 hour 15 minutes on the river, train back',
   '<p>At Deep River Landing the crew walks you onto the Becky Thatcher, whose decks look over coves, marshes, rocky shore, Gillette Castle, the Goodspeed Opera House and the Haddam Swing Bridge. Riverboat seats are capped at a Coast Guard limit, so advance tickets matter more here. Snacks and drinks are sold on the boat.</p>'
   '<p class="amx-trip__fare">2026: $49 coach, $65 first class, $54 caboose.</p>', bk(TB_SHOP, 'Train and riverboat tickets', 'trainboat-combo'))
 + xtrip('6', 'caboose weekends', 'Ride in the caboose', 'First Saturday and Sunday of each month, May to October',
   '<p>The Friends of the Valley Railroad caboose rides along once a month with a host aboard: cushioned benches, raised lookout seats and only a few windows. It costs $5 more than coach and seats are limited. A seasonal open air car and a cabin car are other options on some trains.</p>', al('trainboat-2027', 'Alert me for 2027 caboose weekends'))
 + xtrip('2', 'to 2.5 hours', 'Essex Clipper Dinner Train', 'Weekends in spring, summer and fall, plus a 2027 Valentine and winter schedule',
   '<p>A four-course meal in restored 1920s Pullman diners behind a vintage GE diesel, a feature in USA Today&rsquo;s Memorable Meals. Adults only: passengers must be 18 or older and infants are not allowed. Summer lunch and Sunday brunch trains run on set dates.</p>'
   '<p class="amx-trip__fare">$129.99 per person including the ride, meal, coffee or tea, tax and meal gratuity; drinks extra.</p>', bk(DIN_SHOP, 'Dinner train tickets', 'dinner'))
 + '</ol>'
 '<h3 class="amx-h3" id="fares">Fares from the 2026 season</h3>'
 '<div class="amx-tbl esx-fares"><table><caption class="rtt-sr">Essex Steam Train 2026 fares per ticket from the Schedules and Fares page</caption><thead><tr><th scope="col">Ticket</th><th scope="col">2026 fare</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td></tr>' for a, b in FARES) + '</tbody></table></div>'
 '<p>Day excursion tickets are not mailed or emailed: check in at the Essex Station ticket window 30 minutes before departure. They are non-refundable, but can be moved to another date with 48 hours&rsquo; notice for $10 a ticket; late arrivals and no-shows lose the ticket. Walk-up sales happen only if seats are left. Gift cards and complimentary passes work only for phone and walk-up purchases. No outside alcohol on the property, train or boat. The railroad also runs Hand on the Throttle sessions, where you learn to run and whistle a steam or diesel locomotive, spring school field trips, and Passengers from the Past in August, when historical characters ride and talk with guests.</p>'
 '<p class="amx-note">2026 schedule and fares from essexsteamtrain.com Schedules &amp; Fares, Train &amp; Boat, FAQ, About and Dinner Train pages, checked December 8, 2026. The 2027 day schedule was not posted yet.</p></section>')
NAMES = {'npe-2027': 'North Pole Express 2027', 'npe-dec21': 'North Pole Express Dec 21 2026', 'npe-shop': 'North Pole Express 2026', 'trainboat-2027': 'Steam Train & Riverboat 2027',
         'trainboat': 'Steam Train only', 'trainboat-combo': 'Steam Train & Riverboat', 'dinner': 'Essex Clipper Dinner Train'}
SEASONS = [('npe-2027', 'North Pole Express 2027 sale dates', True), ('trainboat-2027', 'Steam Train &amp; Riverboat 2027 season', False), ('dinner-2027', 'Essex Clipper dinner and brunch trains', False)]
NAMES['dinner-2027'] = 'Essex Clipper Dinner Train 2027'
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="esx-year-h"><h2 id="esx-year-h">The Essex year and ticket alerts</h2>'
 '<ul class="amx-cal" role="list"><li><b>Feb and Mar</b><span>Bald eagles migrate down from Canada and Maine; the railroad calls them the star of the show.</span></li>'
 '<li><b>Winter</b><span>Valentine and winter Essex Clipper dinners (2027 schedule posted).</span></li>'
 '<li><b>May</b><span>Train and riverboat season opens on weekends (May 9 in 2026), with the first caboose weekend.</span></li>'
 '<li><b>Jun to Sep</b><span>Thursday to Sunday trips; summer lunch trains; Passengers from the Past in August.</span></li>'
 '<li><b>October</b><span>Thursday to Monday foliage trips to October 25 in 2026.</span></li>'
 '<li><b>Early August</b><span>North Pole Express tickets go on sale online: group cars first, single seats two days later (August 3 and 5 in 2026).</span></li>'
 '<li><b>Nov and Dec</b><span>North Pole Express, from the weekend before Thanksgiving to December 23.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="esx-alert-h"><h3 id="esx-alert-h">Beat the August rush</h3><p>North Pole Express seats go fast once they open. Tell us what you care about and we send one short email when the railroad posts dates.</p>'
 '<fieldset><legend class="rtt-sr">Essex trains to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Add me</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a family train guide with no link to the Valley Railroad. One click unsubscribes you. <a href="/privacy">Privacy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="esx-kids-h"><h2 id="esx-kids-h">Which Essex trip for which child</h2>'
 + fig(P_ELF, 1600, 1067, 'A costumed holiday performer in a red dress sings to riders in a coach strung with colorful Christmas lights', 'Sing-along time aboard the North Pole Express.')
 + '<ul class="amx-age" role="list"><li><b>Under 1</b><span>Rides free on a lap on the North Pole Express. Pick a 2 pm weekend or 4 pm weekday train so the ride ends near bedtime, not after it.</span></li>'
 '<li><b>2 to 5</b><span>North Pole Express in pajamas; in summer the 1-hour Steam Train only ride, which fits short attention spans better than the 2.5-hour combination.</span></li>'
 '<li><b>6 to 11</b><span>The full train and riverboat trip, a caboose weekend for the lookout seats, or watching for eagles on a late-winter dinner-free trip.</span></li>'
 '<li><b>Teens and adults</b><span>Hand on the Throttle for would-be engineers; the Essex Clipper for grown-ups only, 18 and older.</span></li></ul>'
 '<p>The narration gives kids things to look for out the window, and the coaches have small restrooms, though the railroad suggests using the station&rsquo;s first. Trains have steam heat when it is cold and no air conditioning in summer, just the breeze.</p>'
 '</section>')
panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">', ORIG.index('<div class="rtt-mp-panel">'))]
assert panel.count('<div') == panel.count('</div>'), (panel.count('<div'), panel.count('</div>'))
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>Seasonal; check the railroad&#x27;s website for the current schedule</dd>', '<dd>North Pole Express to December 23, 2026 (weekdays 4 to 8 pm, weekends 2 to 8 pm); day trips May to October (2026: 11:00, 12:30 and 2:00)</dd>'),
             ('<dd>Check the railroad&#x27;s website for current fares</dd>', '<dd>North Pole Express 2026: $60 to $120 a seat; 2026 day trips $29 to $65</dd>'),
             ('checked October 19, 2026. Confirm before you go.</p>', 'first checked October 19, 2026, and again December 8, 2026. Confirm before you go.</p>'),
             ('Essex Station, Railroad Avenue, Essex, CT 06426', '1 Railroad Avenue, Essex, CT 06426')]:
    assert a in panel, a
    panel = panel.replace(a, b)
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="esx-before-h"><h2 id="esx-before-h">Before you take Route 9 Exit 3</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Address.</b> Essex Station, 1 Railroad Avenue, Essex, CT 06426, in the Centerbrook section of town; the main entrance and parking are off Route 154.</li>'
 '<li><b>Getting there.</b> From I-95 take Exit 69 to Route 9 North, then Exit 3 and left at the end of the ramp; the station is about an eighth of a mile on the left. From I-91 take Exit 22S to Route 9 South, Exit 3, and turn right. The railroad puts the drive at 45 minutes from Hartford or New Haven, about 1 hour 25 minutes from Providence and about 2 hours 30 minutes from New York City.</li>'
 '<li><b>Parking.</b> At the station. On North Pole Express nights arrive at least 30 minutes ahead so you are parked, through the door and seated before the 5-minute cutoff.</li>'
 '<li><b>Accessibility.</b> The station campus, buildings and grounds are ADA compliant and wheelchair accessible. The historic trains and riverboat are not: tall boarding steps, narrow aisles, small restroom doors, a possibly steep gangway and a gravel platform at Deep River Landing. Guests must be able to board without help, and there is no room to store wheelchairs or walkers while moving. Call 860-767-0103 to talk through options.</li>'
 '<li><b>Rain or snow.</b> Trains run in all weather; the company can delay, postpone or cancel in extreme conditions.</li>'
 '<li><b>Contact.</b> 860-767-0103; gift certificates at 800-377-3987 extension 70. North Pole Express questions by email only.</li></ul>'
 + panel + '</section>')
near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
near = near.replace('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '<section class="rtt-mp-sec rtt-rv" id="nearby-sec" aria-labelledby="nearby">', 1)
A = '<span>Riverhead / Greenport, NY &middot; about 17 mi</span>'
assert A in near
near = near.replace(A, '<span>Greenport, NY &middot; about 17 mi across Long Island Sound (a ferry or long drive)</span>')
near = near.replace('</section>', '<p>More Christmas trains within an hour or so: <a href="/christmas-train-rides/connecticut/next-stop-santa-east-haven">Next Stop, Santa at the Shore Line Trolley Museum</a> in East Haven, the <a href="/christmas-train-rides/connecticut/winterfest-and-the-tunnel-of-lights-east-windsor">Tunnel of Lights at the Connecticut Trolley Museum</a> in East Windsor, and the Naugatuck Railroad&rsquo;s <a href="/christmas-train-rides/connecticut/santa-express-thomaston">Santa Express</a> and <a href="/christmas-train-rides/connecticut/northern-lights-limited-thomaston">Northern Lights Limited</a> in Thomaston. Compare them all on <a href="/blog/christmas-train-ride-connecticut">Christmas train rides in Connecticut</a>.</p></section>', 1)
share = (f'<aside class="amx amx-share" aria-labelledby="esx-share-h" data-ke-skip><img src="{P_BOAT}" alt="The white Becky Thatcher riverboat with passengers on its decks cruising the Connecticut River" width="844" height="453" loading="lazy" decoding="async"><div><h2 id="esx-share-h">Planning Essex with the cousins?</h2><p>North Pole Express times, every fare and the riverboat details in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (XMAS, 'Christmas 2026: North Pole Express'), (ES + '/experiences-2/north-pole-express-faqs/', 'North Pole Express FAQs'), (ES + '/kringle-kitchen/', 'Kringle Kitchen menu'),
    (ES + '/experiences-2/breakfast-with-santa/', 'Breakfast with Santa'), (ES + '/holiday-princess-jubilee/', 'Holiday Princess Jubilee'),
    (ES + '/train-boat/', 'Train &amp; Boat'), (ES + '/train-boat/schedules-fares/', 'Schedules &amp; Fares'), (ES + '/about/', 'About'), (ES + '/about/history/', 'History'),
    (ES + '/dinner-train/', 'Essex Clipper Dinner Train'), (ES + '/dinner-train/historic-train/', 'Our Historic Train'), (ES + '/about/faqs/', 'FAQs'),
    (ES + '/about/directions/', 'Directions'), (ES + '/about/handicap-access/', 'Handicap Access'),
    ('https://en.wikipedia.org/wiki/Valley_Railroad_(Connecticut)', 'Wikipedia: Valley Railroad (Connecticut)')]) + '</ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src
src = src.replace(OLD, 'Facts come from the Valley Railroad&rsquo;s own website and, for the locomotive roster, track and film history, Wikipedia. First written October 19, 2026; Christmas dates, fares, policies, history and the car roster checked again December 8, 2026. Photos are the railroad&rsquo;s own, from essexsteamtrain.com.')

FAQ = [
 ('Is there a Polar Express in Essex, Connecticut?', 'Not under that name. The Essex Steam Train runs its own Christmas train, the North Pole Express: a 90-minute night trip from Essex Station with Santa and Mrs. Claus, sing-alongs, hot chocolate, sugar cookies and a small gift for each child, with kids welcome in pajamas. We know of no licensed THE POLAR EXPRESS ride in Connecticut in 2026; the nearest ones we list are on Long Island in Calverton and in Woonsocket, Rhode Island.'),
 ('When does the Essex North Pole Express run in 2026?', 'From November 20 to December 23, 2026. After December 8 it runs Tuesday to Sunday through December 20, then Monday, December 21 at 5 pm only, Tuesday, December 22 and Wednesday, December 23. Weekday trains leave every half hour from 4 to 8 pm; Saturdays, Sundays and December 23 from 2 to 8 pm.'),
 ('How long is the Essex North Pole Express ride?', 'About 90 minutes round trip from Essex Station. Plan on arriving 30 minutes before departure for parking and boarding, so the whole outing takes about two hours.'),
 ('How much are North Pole Express tickets at Essex?', 'For 2026: Tuesday to Thursday $60 for a coach seat and $95 for first class; Friday to Sunday and December 21 to 23 $70 coach and $105 first class. Premium First Class is $120 a seat, sold by the full or half car on select departures. Children under 1 on a parent&rsquo;s lap ride free.'),
 ('How do I buy Essex Steam Train Christmas tickets?', 'Online only, through the railroad&rsquo;s Shopify store linked from essexsteamtrain.com. There are no phone sales and no tickets at the station window. Buy your whole party on one order, since seats are assigned by car. In 2026 sales opened August 3 for group cars and August 5 for single seats, so set a reminder for early August.'),
 ('Is the North Pole Express sold out?', 'Most popular departures sell out soon after the August sale. On December 8, 2026 the railroad&rsquo;s Christmas page offered a purchase button only for the added Monday, December 21 train at 5 pm; check the ticket store for anything else that may be left.'),
 ('Can I get a refund on North Pole Express tickets?', 'No. All sales are final, with no refunds, exchanges or credits, and the train cannot wait for late arrivals. Trains run in all weather; postponements are posted on the railroad&rsquo;s Facebook page and home page by noon on the day.'),
 ('Do kids wear pajamas on the Essex Christmas train?', 'Yes, the railroad invites children to wear their favorite pajamas, and asks that they be warm ones with a coat on top, since you wait outside on the platform.'),
 ('Is there food on the North Pole Express?', 'Hot chocolate and sugar cookies are part of the ride. The railroad&rsquo;s Kringle Kitchen menu for 2026 also lists hot dogs ($6), pretzels, mac and cheese, wraps, chicken tenders and tots ($16), candy and $4 hot chocolate. First class seats can buy drinks on board.'),
 ('Where do you park for the Essex Steam Train?', 'At Essex Station, 1 Railroad Avenue, Essex, CT 06426, reached from Route 9 Exit 3. Arrive at least 30 minutes before departure; boarding starts about 10 minutes before and you must be seated 5 minutes before the train leaves.'),
 ('Is Breakfast with Santa at Essex on the train?', 'No. Breakfast with Santa on December 12 and 13, 2026 is held in The Atrium at 6 Main, 6 Main Street, Centerbrook, from 9 to 11 am, at $74.99 for everyone 2 and older. No train or riverboat ride is included.'),
 ('How long is the regular Essex Steam Train ride?', 'The Steam Train only trip is 1 hour; the Steam Train and Riverboat trip is about 2.5 hours, including about 1 hour 15 minutes on the Becky Thatcher from Deep River Landing. Both use the same 12-mile narrated round trip by rail from Essex Station through Deep River and Chester.'),
 ('How much is the Essex Steam Train and Riverboat?', 'The 2026 fares were $49 coach, $65 first class and $54 caboose for train and riverboat, and $29 coach or $34 caboose for the train only. The 2026 day season ran May 9 to October 25; the 2027 schedule was not posted on December 8.'),
 ('Is the Essex Steam Train wheelchair accessible?', 'The station grounds and buildings are ADA compliant, but the historic train and riverboat have tall steps, narrow aisles, small restrooms, a possibly steep gangway and a gravel platform at Deep River Landing. Guests need to board without help and wheelchairs cannot be stored aboard. Call 860-767-0103 to discuss options.'),
 ('What locomotives does the Essex Steam Train use?', 'Two operating Alco steam engines, No. 40 (a 2-8-2 from 1920) and No. 97 (a 2-8-0 from 1923, seen in an Indiana Jones film), plus vintage GE diesels. No. 3025, a 2-8-2 built in China in 1989, is in a long inspection and overhaul. The engine on any trip can be steam or diesel.'),
 ('How old is the Valley Railroad in Connecticut?', 'The company traces back to a charter of July 17, 1868; the original Connecticut Valley line opened in 1871. Today&rsquo;s Valley Railroad Company, reporting mark VALE, began running on July 29, 1971, exactly 100 years after the first ceremonial train, and has served the lower Connecticut River Valley ever since.'),
 ('Can kids ride the Essex Clipper Dinner Train?', 'No. The dinner train is for passengers 18 and older, with no infants. Families do better on the day trips or the North Pole Express.'),
 ('What else is near the Essex Steam Train?', 'The Connecticut River Museum is about a mile away in Essex. The Shore Line Trolley Museum in East Haven is about 24 miles west, and the Connecticut Eastern Railroad Museum in Willimantic about 27 miles north.'),
]
strip = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">Essex trains: <em>{len(FAQ)} answers for families</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'North Pole Express 2026'), ('story', 'The Valley line story'), ('rides', 'Day trips and fares'), ('year', 'The year and alerts'),
    ('kids', 'Which trip for which child'), ('before', 'Before you go'), ('nearby-sec', 'Nearby'), ('faq', 'Questions')]) + '</ol></nav>'

# ---------------------------------------------------------------- structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = 'Essex Steam Train & Riverboat in Essex, Connecticut: the North Pole Express Christmas train through December 23, 2026, the steam train and riverboat trip, fares, history and tips.'
PL = {"@type": "Place", "name": "Essex Station", "address": {"@type": "PostalAddress", "streetAddress": "1 Railroad Avenue", "addressLocality": "Essex", "addressRegion": "CT", "postalCode": "06426", "addressCountry": "US"}}
def trip(key, name, desc, url, offers):
    return {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "itinerary": PL, "url": url,
            "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": url} for n, p in offers]}
TT = [trip('north-pole-express', 'North Pole Express', '90-minute night ride from Essex Station with Santa and Mrs. Claus, sing-alongs, hot chocolate, sugar cookies and a small gift for each child; November 20 to December 23, 2026.', NPE_SHOP,
           [('Coach, Tuesday to Thursday', 60), ('First Class, Tuesday to Thursday', 95), ('Coach, Friday to Sunday and Dec 21 to 23', 70), ('First Class, Friday to Sunday and Dec 21 to 23', 105), ('Premium First Class', 120)]),
      trip('train-riverboat', 'Steam Train & Riverboat', '2.5-hour trip: 12-mile narrated rail round trip from Essex Station with a 1 hour 15 minute Becky Thatcher cruise from Deep River Landing; May to October.', TB_SHOP,
           [('Coach', 49), ('First Class', 65), ('Caboose', 54)]),
      trip('train-only', 'Steam Train only', '1-hour narrated 12-mile round trip from Essex Station through Deep River and Chester; May to October.', TB_SHOP, [('Coach', 29), ('Caboose', 34)])]
mid = None
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T21:00:00-08:00'; n['description'] = LEDE
    if any(x in ts for x in ('Museum', 'TouristAttraction')) and n.get('@id', '').endswith('#museum'):
        mid = n.get('@id')
        n['description'] = LEDE
        n['address'] = PL['address']
        n['priceRange'] = '$29 to $120 per ticket'
        n['telephone'] = '+1-860-767-0103'
        D7 = lambda *d: ['https://schema.org/' + x for x in d]
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": D7('Tuesday', 'Wednesday', 'Thursday', 'Friday'), "opens": "16:00", "closes": "21:30", "validFrom": "2026-12-01", "validThrough": "2026-12-22"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": D7('Saturday', 'Sunday'), "opens": "14:00", "closes": "21:30", "validFrom": "2026-11-21", "validThrough": "2026-12-20"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": D7('Monday'), "opens": "17:00", "closes": "18:30", "validFrom": "2026-12-21", "validThrough": "2026-12-21"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": D7('Wednesday'), "opens": "14:00", "closes": "21:30", "validFrom": "2026-12-23", "validThrough": "2026-12-23"}]
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares')] + [
            {"@type": "PropertyValue", "name": "North Pole Express 2026", "value": "Coach $60 Tue to Thu, $70 Fri to Sun and Dec 21 to 23; First Class $95 / $105; Premium First Class $120; under 1 on a lap free"},
            {"@type": "PropertyValue", "name": "Steam Train & Riverboat 2026", "value": "Coach $49, First Class $65, Caboose $54"},
            {"@type": "PropertyValue", "name": "Steam Train only 2026", "value": "Coach $29, Caboose $34"},
            {"@type": "PropertyValue", "name": "Reporting mark", "value": "VALE"},
            {"@type": "PropertyValue", "name": "First train of the Valley Railroad Company", "value": "July 29, 1971, Essex to Deep River"}]
        n['subjectOf'] = (n.get('subjectOf') if isinstance(n.get('subjectOf'), list) else ([n['subjectOf']] if n.get('subjectOf') else [])) + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
assert mid
for x in TT: x['provider'] = {"@id": mid}
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-esx')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
P = '.rtt-post.rtt-post.amx-page '
TB = ['.esx-board', '.esx-seats', '.esx-fleet', '.esx-fares']
EXTRA = ('<style id="amx-esx-css">' + P + 'figure.amx-ph{margin:22px 0!important;padding:0!important}'
 + P + 'figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 + P + 'figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 + P + 'figure.amx-ph figcaption span{display:block;font-size:12px}'
 + P + '.amx-share img{object-fit:cover}'
 + P + '.amx-show span{display:block;font-size:15px;line-height:1.5;margin-top:6px}'
 + P + '#christmas .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 + P + '.esx-line figcaption{font-size:13px;color:#6b5f55}'
 + ','.join(P + t + ' td' for t in TB) + '{font:600 15px/1.4 "Nunito Sans","Archivo",sans-serif!important;font-stretch:100%!important;letter-spacing:0}'
 + ','.join(P + t + ' table' for t in TB) + '{min-width:0!important;width:100%!important;table-layout:fixed}'
 + ','.join(P + t + ' th,' + P + t + ' td' for t in TB) + '{white-space:normal!important;word-break:normal;overflow-wrap:anywhere}'
 + '@media (max-width:560px){' + ','.join(P + t + ' th,' + P + t + ' td' for t in TB) + '{padding:8px 6px!important;font-size:13px!important}}'
 + '</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Essex Steam Train: North Pole Express, riverboat trips, fares and history'),
             ('"arkansas-missouri"', '"essex-steam-train"'), ('"amx-1"', '"amx-essex-1"'), ('"ar-springdale"', '"ct-essex"'),
             ('"Arkansas & Missouri Railroad"', '"Essex Steam Train & Riverboat"'), ('"Springdale"', '"Essex"'), ('"Arkansas"', '"Connecticut"')]:
    assert a in JS, a
    JS = JS.replace(a, b)

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + trips + year + kids + before + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-connecticut"><span aria-hidden="true">&larr;</span> All train museums in Connecticut</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'coloring', 'rtt-s1', 'look-inside', 'rtt-mp-rally', 'Bring Rally'] if (w in txt) or (w.startswith('rtt') and w in NEW)])
