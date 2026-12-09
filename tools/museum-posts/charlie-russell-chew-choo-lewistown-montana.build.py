# Charlie Russell Chew Choo (Lewistown MT), Dec 8 2026 (agent 2): A&M (amx) design, RULE ZERO + RULE ONE.
# Original: no kids mode, not Museum Verified. Kept: crumb, badges, highlights, passport + share row, glance/contact panel,
# nearby, more links, claim box, sources, crosslinks, every true fact. Removed: flip book, Bring Rally along, coloring box, Amazon card.
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'charlie-russell-chew-choo-lewistown-montana'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
SITE = 'https://montanadinnertrain.com'
NPA = SITE + '/north-pole-train'
PEEK = 'https://book.peek.com/s/e326e256-a749-4a2e-bd19-bcbc274733cc/JR2N1'
SWAG = 'https://www.cognitoforms.com/LewistownAreaChamberOfCommerce/NPASwag'
MAP = SITE + '/images/MDT-CRCCmap.pdf'
RIDE = '/christmas-train-rides/montana/north-pole-adventure-train-lewistown'
PHOTO = SITE + '/images/feature/feature3.jpg'
bk = lambda u, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me when 2027 seats open', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'

# ---------------------------------------------------------------- head (kept pieces from the original)
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
row = re.search(r'<p class="rtt-mp-row">[\s\S]*?</p>\n</div>', ORIG).group(0)[:-len('\n</div>')]
assert 'rtt-mu-pass' in row
HL = ('<ul class="rtt-mp-hl" role="list"><li>56-mile round trip to Denton</li><li>Three historic trestles, up to 163 feet tall</li><li>Half-mile Hoosac Tunnel</li>'
      '<li>Former Milwaukee Road line, built 1912 to 1913</li><li>Prime rib dinner and live music</li><li>North Pole Adventure each holiday season</li></ul>')
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="MT">\n' + crumb
 + '<p class="rtt-post__meta"><span>Lewistown, Montana &middot; Updated December 8, 2026 &middot; 13 min read</span></p>'
 + '<p class="rtt-post__lede">Since July 4, 1994, the Lewistown Area Chamber of Commerce has run its own train: five stainless steel cars from the 1950s that roll 56 miles out and back across the old Milwaukee Road to Denton, over three tall trestles and through a half-mile tunnel, with prime rib in summer and Santa and Mrs. Claus in December.</p>'
 + '<p class="rtt-mu-badges"><span class="rtt-mu-tag rtt-mu-tag--hr">Heritage railroad with a museum</span><span class="rtt-mu-tag rtt-mu-tag--x">Train rides</span><span class="rtt-mu-tag rtt-mp-status">North Pole Adventure 2026 sold out (waitlist open); dinner train tickets for 2027 go on sale in March</span></p>'
 + HL + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
DATES = [('Friday, November 27', True), ('Saturday, November 28', True), ('Friday, December 4', True), ('Saturday, December 5', True),
         ('Friday, December 11', False), ('Saturday, December 12', False), ('Friday, December 18', False), ('Saturday, December 19', False)]
board = ('<div class="amx-tbl crx-board"><table><caption class="rtt-sr">North Pole Adventure 2026 departures and their status on December 8, 2026</caption>'
 '<thead><tr><th scope="col">Night</th><th scope="col">Early train</th><th scope="col">Late train</th><th scope="col">Status on December 8</th></tr></thead><tbody>'
 + ''.join(f'<tr{" class=crx-past" if past else ""}><th scope="row">{d}</th><td>5:00 pm<small>boards 4:30</small></td><td>7:30 pm<small>boards 7:00</small></td><td>{"Already ran" if past else "Sold out; waitlist on Peek"}</td></tr>' for d, past in DATES)
 + '</tbody></table></div>')
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="crx-xmas-h"><h2 id="crx-xmas-h">Cocoa, Santa and Mrs. Claus out on Hanover Road</h2>'
 '<p>From the Friday after Thanksgiving until the weekend before Christmas, the dinner train puts away the steak knives and becomes the North Pole Adventure Train. It is a short evening ride of about an hour and a half, built for families: cocoa and cookies, Christmas stories, songs and games on the way to the North Pole, and then Santa and Mrs. Claus coming through the cars to see the children in person. The cars are climate-controlled coaches, so you ride warm while the prairie outside sits under snow and dark.</p>'
 '<ol class="amx-list" role="list">'
 + xtrip('90', 'minutes, after dark', f'<a href="{RIDE}">North Pole Adventure Train</a>', 'Fridays and Saturdays, November 27 to December 19, 2026 &middot; 5:00 and 7:30 pm Mountain &middot; Hanover Boarding Station, 10 miles from Lewistown',
   '<p>Two trains a night, each boarding half an hour before it leaves. The early train suits little ones who are asleep by eight; the later one is the better pick for older kids who want to see the lights of farmsteads in the dark. Tickets are $80 a person, children 12 months and under ride free, and every ticket is non-refundable. Buy your whole party in one order, because only seats bought together sit together.</p>'
   '<p class="amx-trip__fare">Status on December 8, 2026: every 2026 departure sold out. The ticket page now offers only a waitlist.</p>',
   bk(PEEK, 'Join the North Pole waitlist', 'npa-waitlist') + f'<a class="amx-link" href="{RIDE}">Our North Pole Adventure guide</a>', 'amx-trip amx-trip--xmas')
 + '</ol>'
 '<h3 class="amx-h3">Sixteen departures, all spoken for</h3>' + board
 + '<div class="amx-show"><p><b>How the 2026 tickets went</b><span>The railroad announced the $80 fare and opened sales on October 5, and by early December the booking page offered only a waitlist. The home page still says tickets are offered on fourteen trains; the posted 2026 schedule lists sixteen (eight nights, two trains each).</span></p></div>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Order North Pole swag ahead.</b> The chamber takes orders for North Pole Adventure merchandise on an online form, and your order is packed and waiting for you on the train. ' + ext(SWAG, 'Swag order form') + '</li>'
 '<li><b>Leave Lewistown early.</b> The ramp is 20 to 25 minutes from Main Street on a dry road. December drives in the dark on Hanover Road take longer, so give yourself slack.</li>'
 '<li><b>Plan to stay over?</b> The Christmas page points families to Lewistown&rsquo;s hotels for the night. ' + ext('https://lewistownhotels.com/', 'Lewistown hotels') + '</li></ul>'
 '<p class="amx-note">Schedule, fare, infant rule and refund policy from the railroad&rsquo;s North Pole Adventure page and its Peek booking page (showing Sold Out with a waitlist), checked December 8, 2026. More holiday trains across the state are in <a href="/blog/christmas-train-ride-montana">our guide to Christmas train rides in Montana</a>, and there are tree lightings and Santa visits on <a href="/christmas-events/montana">our Montana Christmas events page</a>. '
 + al('christmas-2027', 'Email me when 2027 North Pole tickets open', 'amx-link') + '</p></section>')

# ---------------------------------------------------------------- 2. History
TL = [
 ('October 1903', 'The first train reaches Lewistown, on the Montana Railroad Company line from Harlowton that locals called the Jawbone.'),
 ('1908 to 1910', 'The Chicago, Milwaukee, St. Paul &amp; Pacific, the Milwaukee Road, buys the Jawbone as it pushes toward the Pacific Northwest (accounts give both years).'),
 ('1912 to 1913', 'The Milwaukee builds 137 miles from Lewistown to Great Falls, the line the Chew Choo rides today: five big steel viaducts and six tunnels, including the Hoosac Tunnel near Denton. The trestles on the dinner run date from 1913. Lewistown&rsquo;s Milwaukee depot also goes up in 1913.'),
 ('1912 to 1917', 'In all, the Milwaukee lays 332 miles of branch lines out of Lewistown, which becomes the hub of its 394-mile Northern Montana Division.'),
 ('1955', 'Daily Milwaukee passenger trains between Harlowton, Lewistown and Great Falls end, and the last steam is gone. The Great Northern&rsquo;s own Lewistown to Great Falls passenger train lasts until 1966.'),
 ('March 28, 1980', 'The bankrupt Milwaukee&rsquo;s last train leaves Lewistown. Burlington Northern takes over some of the abandoned branches.'),
 ('1984', 'The non-profit Central Montana Railway is organized to haul grain between Geraldine and Spring Creek Junction on track the State of Montana acquired.'),
 ('July 4, 1994', 'The Charlie Russell Chew Choo makes its first run, with two leased cars.'),
 ('1995', 'Hollywood comes to the Sage Creek Trestle: the movie <i>Broken Arrow</i> films its train sequences there with a 150-person crew over six weeks.'),
 ('1996', 'The chamber buys the five cars still in service.'),
 ('April 10, 2003', 'BNSF&rsquo;s last train leaves Lewistown, after ninety-nine and a half years of service to the town.'),
 ('2011 to 2014', 'Spring floods badly damage the Judith River Trestle in 2011; a $5 million grant pays for its repair in 2014.'),
 ('2025', 'The Montana Department of Commerce names the train its Tourism Destination of the Year.'),
 ('2026', 'The Montana Cowboy Hall of Fame inducts the Charlie Russell Chew Choo as a Legacy Inductee for District 6.'),
]
TR = [('Judith River', 138, 1953, 33, 'the first one out'), ('Indian Creek', 150, 1303, 22, 'seen from the Danvers road'), ('Sage Creek', 163, 1698, 27, 'the tallest, and the movie one')]
bars = ''
for i, (n, ht, ln, sp, note) in enumerate(TR):
    x = 60 + i * 130; y = 210 - ht
    bars += (f'<rect x="{x}" y="{y}" width="70" height="{ht}" fill="url(#crx-tr)" stroke="#231c19" stroke-width="2"/>'
             f'<text class="crx-v" x="{x + 35}" y="{y - 8}" text-anchor="middle">{ht} ft</text>'
             f'<text x="{x + 35}" y="232" text-anchor="middle">{n}</text><text class="crx-s" x="{x + 35}" y="248" text-anchor="middle">{ln:,} ft long, {sp} spans</text>')
chart = ('<figure class="amx-prof" aria-labelledby="crx-tr-c"><svg viewBox="0 0 440 262" role="img" aria-labelledby="crx-tr-t crx-tr-d"><title id="crx-tr-t">The three trestles on the Chew Choo run, by height</title>'
 '<desc id="crx-tr-d">Judith River Trestle, 138 feet high and 1,953 feet long with 33 spans. Indian Creek Trestle, 150 feet high and 1,303 feet long with 22 spans. Sage Creek Trestle, 163 feet high and 1,698 feet long with 27 spans.</desc>'
 '<defs><pattern id="crx-tr" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#f8f4ee"/><path d="M0 14L14 0M0 0L14 14" stroke="#8c1005" stroke-width="1.4"/></pattern></defs>'
 '<path d="M30 210H420" stroke="#1f3326" stroke-width="3"/>'
 '<g class="amx-svg-l">' + bars + '</g></svg>'
 '<figcaption id="crx-tr-c">Heights and lengths as published by the Montana Cowboy Hall of Fame and Treasure State Lifestyles. The 2,014-foot tunnel near Sage Creek lies 300 feet underground.</figcaption></figure>')
fig1 = (f'<figure class="amx-ph"><img src="{PHOTO}" alt="The silver Chew Choo cars and a blue diesel crossing a tall steel trestle above a wide prairie valley at sunset" width="1400" height="550" loading="lazy" decoding="async">'
        '<figcaption>The Chew Choo high above the prairie on one of its three trestles. <span>Photo: Charlie Russell Chew Choo.</span></figcaption></figure>')
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="crx-story-h"><h2 id="crx-story-h">A chamber of commerce with its own train</h2>'
 '<p>Most chambers of commerce print maps and cut ribbons. Lewistown&rsquo;s runs a railroad. Its train director takes the reservations at the chamber office on East Main Street, the train has carried riders every season for more than 25 years, and the diesels that pull the cars belong to Central Montana Rail, the grain railroad that works the same line. The town sits at the geographic center of Montana; it began as a mining town and is mostly farming and ranching country now, and the ride shows you exactly that: wheat, cattle, coulees and almost no highways or power lines.</p>'
 '<p>The train is named for Charles M. Russell, America&rsquo;s Cowboy Artist, who first worked as a wrangler in the Judith Basin around here and painted these same plains. His paintings are displayed throughout the cars. The rails themselves are a piece of the Chicago, Milwaukee, St. Paul &amp; Pacific, better known as the Milwaukee Road, and of its most ambitious branch: the line from Lewistown to Great Falls built in 1912 and 1913. The dinner run uses the stretch between Kingston Junction and the little town of Denton, 56 miles there and back.</p>'
 + fig1 +
 '<h3 class="amx-h3">Three timber-and-steel giants and a tunnel</h3>'
 '<p>The reason people drive hours for this train is what the Milwaukee built to cross the breaks of the Judith River country. Before you even board, the abandoned Hanover Trestle, 78 feet high and 1,391 feet long, all milled timber except two steel firebreak bents, stands beside Hanover Road just before the loading dock; the railroad&rsquo;s map tells drivers to pass the wooden trestle and go about half a mile more. Then the train itself crosses three steel trestles, each taller than the last, and runs through the Hoosac Tunnel, about half a mile long and 300 feet under the hill near Sage Creek. The dark of the tunnel is the moment kids talk about afterward.</p>'
 + chart +
 '<h3 class="amx-h3">Railroad years around Lewistown</h3>'
 '<dl class="amx-roster crx-time">' + ''.join(f'<div><dt><b>{y}</b></dt><dd>{t}</dd></div>' for y, t in TL) + '</dl>'
 '<p>When the last BNSF freight left in 2003, it looked as if Lewistown&rsquo;s railroad story was over. The grain trains of Central Montana Rail and this dinner train are why it is not. The chamber and CMR run it together, and local musicians, cowboys and outlaws make up the rest of the crew.</p>'
 '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">A dinner train with a Hall of Fame plaque and a movie trestle</h2><p>Few excursion trains anywhere put you 163 feet over a creek on the trestle from <i>Broken Arrow</i>, run you through a half-mile tunnel and stage a western holdup before dessert, and fewer still are run by the town&rsquo;s own chamber of commerce.</p></aside>')

CARS = [('Five Budd Rail Diesel Cars', '1950s, stainless steel', 'Built by the Budd Company as self-propelled RDCs, so each car once ran on its own engine. They weigh about sixty tons apiece. The chamber bought them in 1996.'),
        ('Central Montana Rail diesels', 'Today&rsquo;s power', 'The RDCs no longer move themselves; CMR&rsquo;s locomotives pull the train, the same company that hauls grain on the line.'),
        ('Inside the cars', 'Climate controlled', 'Non-smoking coaches with restrooms, where Charlie Russell&rsquo;s paintings of central Montana are displayed throughout.')]
museum = ('<section class="rtt-mp-sec amx amx-cars" id="museum" aria-labelledby="crx-cars-h"><h2 id="crx-cars-h">The train you ride</h2>'
 '<p>Riders sometimes expect a steam engine. The Chew Choo is a different kind of old: a string of shiny 1950s Budd cars of the type railroads once used for branch line passenger service, the same era as the last Milwaukee passenger trains through Lewistown.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{n}</b><span>{c}</span></dt><dd>{d}</dd></div>' for n, c, d in CARS) + '</dl></section>'
 '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss on the Chew Choo"><div class="rtt-mp-dm"><p class="rtt-mu-k">Don&rsquo;t miss</p><ol class="rtt-mp-dm__list" role="list">'
 + ''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in [
   ('The Hoosac Tunnel', 'About half a mile of total dark, and a cheer from every car when the light comes back.'),
   ('Sage Creek Trestle', '163 feet up on 27 spans, the tallest crossing of the trip and the one used in <i>Broken Arrow</i>.'),
   ('The holdup', 'On the way home, masked riders stop the train, there is a shootout, and the robbers make off with the passengers&rsquo; $7 bills.'),
   ('Russell on the walls', 'Look at the paintings in your car, then out the window at the same country he painted.'),
   ('Wildlife by the tracks', 'Animals are often close to the line in this open country, and the sunsets on the summer runs are long.')])
 + '</ol></div></aside>')

# ---------------------------------------------------------------- 3. Other rides
TRIPS = [
 ('4&frac12;', 'hours', 'dinner', 'Montana Dinner Train', 'Eight general trains, spring to fall &middot; boards one hour before departure',
  'The classic: a full course prime rib dinner with dessert (a Central Montana tourism listing calls it the best full course prime rib dinner east of the Rockies), a no-host cash bar and music from local entertainers as the train rolls to Denton and back. Cowboys, saloon girls and train robbers stage the western show. VIP tickets add a T-shirt, priority boarding and a complimentary drink with dinner. In 2026, summer trains left between 4:30 and 5:30 pm, and every 2026 date sold out.',
  '2026: adults 14 and over $151, children 13 and under $129; VIP $181 and $159. 2027 tickets go on sale in March 2027.'),
 ('1', 'October night', 'harvest', 'Harvest Dinner Train', 'October 2 in 2026 &middot; boarded 2:30 pm, left 3:30 pm',
  'A farm-to-table run that celebrates Fergus County. The show starts in the parking lot with local grain to handle and livestock up close, and each car has its own Harvest Ambassador narrating the trip and explaining where every item on your plate was raised, down to locally brewed beer.',
  '2026: $160 a person, sold out.'),
 ('3', 'specialty trains', 'specialty', 'Specialty and themed trains', 'Spring, summer and fall',
  'Besides the general dinner trains the railroad runs a handful of specialty trips each year. The Wandering Wizard Train and the Harvest Dinner Train are on the 2026 site; earlier seasons included the MT Cowboy Poetry Dinner Train and the Chokecherry Festival Dinner Train.',
  'The railroad&rsquo;s 2026 price list covers dinner and specialty trains alike; some, like the Harvest Train, post their own price.'),
 ('56', 'miles, chartered', 'charter', 'Charters and group rates', 'By arrangement',
  'Reunions, company outings and big birthdays can charter the whole train, and groups on a scheduled train can ask for group rates. Call the train director at the chamber.',
  'Quoted per group: (406) 535-5436 or crcc@midrivers.com.')]
trips = ('<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="crx-rides-h"><h2 id="crx-rides-h">Spring to October on the Chew Choo</h2>'
 '<p>The rest of the year the train is a grown-up night out more than a kids&rsquo; outing, though children are welcome and have their own fare. The 2027 dates were not posted on December 8, 2026; the railroad says dinner and specialty tickets go on sale in March 2027.</p>'
 '<ol class="amx-list" role="list">'
 + ''.join(xtrip(n, u, name, k, f'<p>{body}</p><p class="amx-trip__fare">{fare}</p>', al(key) if key != 'charter' else f'<a class="amx-btn" href="tel:+14065355436">Call (406) 535-5436</a>') for n, u, key, name, k, body, fare in TRIPS)
 + '</ol></section>')

cars = ('<section class="rtt-mp-sec amx" id="fares" aria-labelledby="crx-fares-h"><h2 id="crx-fares-h">What the 2026 seats cost</h2>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Charlie Russell Chew Choo posted 2026 fares, checked December 8, 2026</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Adult</th><th scope="col">Child</th><th scope="col">Baby</th><th scope="col">Notes</th></tr></thead><tbody>'
 '<tr><th scope="row">North Pole Adventure</th><td>$80</td><td>$80</td><td>$0</td><td>12 months and under free; non-refundable</td></tr>'
 '<tr><th scope="row">Dinner train, regular</th><td>$151</td><td>$129</td><td>n/a</td><td>Adult 14 and over, child 13 and under</td></tr>'
 '<tr><th scope="row">Dinner train, VIP</th><td>$181</td><td>$159</td><td>n/a</td><td>T-shirt, priority boarding, a drink with dinner</td></tr>'
 '<tr><th scope="row">Harvest Dinner Train</th><td>$160</td><td>$160</td><td>n/a</td><td>One October run, per person</td></tr>'
 '</tbody></table></div>'
 '<p>Dinner is part of the ticket, so there is no menu with prices to order from; you pay on board only for drinks at the no-host bar, and the railroad does not post bar prices. Dinner and specialty trains carry a 21-day cancellation, no show, no refund policy that includes a $10 processing fee, so cancel more than three weeks out if plans change. North Pole tickets cannot be refunded at all.</p></section>')

SEASONS = [('christmas-2027', 'North Pole Adventure 2027', True), ('dinner', 'Montana Dinner Train 2027', False), ('harvest', 'Harvest Dinner Train 2027', False), ('specialty', 'Specialty trains 2027', False)]
NAMES = {'christmas-2027': 'Chew Choo North Pole Adventure 2027', 'npa-waitlist': 'Chew Choo North Pole Adventure waitlist', 'dinner': 'Chew Choo Montana Dinner Train 2027',
         'harvest': 'Chew Choo Harvest Dinner Train 2027', 'specialty': 'Chew Choo specialty trains 2027'}
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="crx-year-h"><h2 id="crx-year-h">How a Chew Choo year runs</h2>'
 '<p>The pattern from the railroad&rsquo;s own pages. Seats for every train usually sell out, so the day sales open matters more than the day you ride.</p>'
 '<ul class="amx-cal" role="list"><li><b>March</b><span>Dinner and specialty train tickets for the year go on sale (March 2027 for next season).</span></li>'
 '<li><b>Spring to summer</b><span>General dinner trains on select weekends, eight in all, with summer departures in the late afternoon.</span></li>'
 '<li><b>Fall</b><span>The Harvest Dinner Train in early October and other specialty runs.</span></li>'
 '<li><b>Early October</b><span>North Pole Adventure tickets go on sale; in 2026 the date was October 5.</span></li>'
 '<li><b>Thanksgiving to mid-December</b><span>North Pole Adventure, Friday and Saturday evenings, two trains a night.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="crx-alert-h"><h3 id="crx-alert-h">Hear the day Chew Choo tickets open</h3><p>The North Pole seats went within weeks in 2026. Pick the trains you care about and we send one short email when sales start.</p>'
 '<fieldset><legend class="rtt-sr">Trains to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me when</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, not by the chamber or the railroad, and only about the trains you tick. One click unsubscribes you. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="crx-kids-h"><h2 id="crx-kids-h">Which Chew Choo trip suits which child</h2>'
 '<ul class="amx-age" role="list"><li><b>Babies</b><span>Free on the North Pole Adventure at 12 months and under. The dinner train has no infant fare posted, and four and a half hours plus boarding is a long evening for a baby.</span></li>'
 '<li><b>Ages 2 to 10</b><span>The North Pole Adventure is made for them: ninety minutes, cocoa and cookies, songs and Santa. Pick the 5:00 pm train for an early bedtime.</span></li>'
 '<li><b>Older kids and teens</b><span>The dinner train, with a child fare through age 13. The tunnel, the trestles and the holdup hold their attention; bring a book for the stretch after dessert.</span></li>'
 '<li><b>Farm kids and food lovers</b><span>The Harvest Dinner Train, with livestock and grain to touch before you board and a guide in every car.</span></li></ul>'
 '<ul class="amx-dos" role="list"><li><b>Warn them about the tunnel.</b> It is properly dark for a minute or two; a small flashlight or a hand to hold helps.</li>'
 '<li><b>Talk about the robbers first.</b> The holdup on the dinner train comes with a staged shootout. Most kids love it; a sensitive child does better knowing it is coming.</li>'
 '<li><b>Seats bought together sit together,</b> so book the whole family in one order.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
assert panel.count('<div') == panel.count('</div>')
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>Scheduled trains only; boarding opens one hour before departure at the Hanover Boarding Station</dd>', '<dd>Scheduled trains only; boarding one hour before dinner trains and 30 minutes before North Pole trains, at the Hanover Boarding Station</dd>'),
             ('<dd>2026 dinner train: adults $151, children 13 and under $129; VIP $181 and $159</dd>', '<dd>2026 dinner train: adults $151, children 13 and under $129; VIP $181 and $159. North Pole Adventure $80, 12 months and under free</dd>'),
             ('<dd>Montana Dinner Train spring to fall; North Pole Adventure on 14 holiday trains; charters available</dd>', '<dd>Montana Dinner Train spring to fall; North Pole Adventure on 16 holiday departures in 2026 (sold out); charters available</dd>'),
             ('checked October 19, 2026. Confirm before you go.', 'checked December 8, 2026. Confirm before you go.')]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="crx-before-h"><h2 id="crx-before-h">Before the drive up Highway 191</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>You do not board in town.</b> The chamber office at 408 East Main Street is where reservations live, but every train boards at the Hanover Boarding Station, about 10 miles northwest. From Main Street take 1st Avenue to Highway 191 North, go about 2 miles past the fairgrounds and Central Montana Propane, crest a hill and turn left on Hanover Road (Highway 426). Drive 8 miles, pass a wooden trestle on your left, and about half a mile on the passenger boarding sign is on the left at Kingston Junction, with the large grey ramp. ' + ext(MAP, 'The railroad&rsquo;s map to the boarding station') + '</li>'
 '<li><b>Arrive with time to spare.</b> Dinner trains board an hour before departure and North Pole trains 30 minutes before. Allow 20 to 25 minutes from Main Street, longer on winter roads.</li>'
 '<li><b>Park in the gravel lot</b> at the boarding station. Blue portable toilets stand by the ramp, and the cars have restrooms.</li>'
 '<li><b>Bring a card or cash</b> for drinks at the no-host bar.</li>'
 '<li><b>Need help boarding?</b> The railroad does not publish accessibility details, so call the train director at (406) 535-5436 before you buy.</li>'
 '<li><b>Make a day of it.</b> In town, the Central Montana Railroad Heritage Site sits on the trail system by the swimming pool at Frank Day Park, and the old Milwaukee depot of 1913 survives as part of the Yogo Inn.</li></ul>'
 + panel + '</section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
share = (f'<aside class="amx amx-share" aria-labelledby="crx-share-h" data-ke-skip><img src="{PHOTO}" alt="Stainless steel passenger cars crossing a steel trestle over the central Montana prairie" width="1400" height="550" loading="lazy" decoding="async"><div><h2 id="crx-share-h">Riding with family next year?</h2><p>The North Pole schedule, the trestle facts and the fares, in one link for whoever is buying the tickets.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

# ---------------------------------------------------------------- kept from the original
more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (NPA, 'Charlie Russell Chew Choo: North Pole Adventure'), (SITE + '/montana-dinner-train', 'Charlie Russell Chew Choo: Montana Dinner Train'),
    (SITE + '/harvest-train', 'Charlie Russell Chew Choo: Harvest Train'), (SITE + '/contact', 'Charlie Russell Chew Choo: Contact'),
    (PEEK, 'North Pole Adventure Train on Peek'),
    ('https://montanacowboyfame.org/inductees/2026/6/charlie-russell-chew-choo', 'Montana Cowboy Hall of Fame: Charlie Russell Chew Choo, 2026 Legacy Inductee'),
    ('https://treasurestatelifestyles.com/railroading-in-central-montana/', 'Treasure State Lifestyles: Railroading in Central Montana (Jerry Hanley)'),
    ('https://www.enjoylewistown.com/charlie-russell-chew-choo', 'Enjoy Lewistown: Charlie Russell Chew Choo')]) + '</ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src
src = src.replace(OLD, 'Rides, fares, schedules and policies come from the railroad&rsquo;s own website and booking page, checked December 8, 2026. History, trestle and car facts come from the Montana Cowboy Hall of Fame, Jerry Hanley&rsquo;s railroad history in Treasure State Lifestyles and Enjoy Lewistown. First written October 19, 2026. The photo is the railroad&rsquo;s own.')

FAQ = [
 ('What is the Charlie Russell Chew Choo?', 'It is Montana&rsquo;s dinner train, run by the Lewistown Area Chamber of Commerce with Central Montana Rail since July 4, 1994. Five 1950s Budd cars make a 56-mile round trip from the Hanover Boarding Station near Lewistown to Denton on the old Milwaukee Road, over three trestles and through the half-mile Hoosac Tunnel. In December it becomes the North Pole Adventure.'),
 ('Is there a Polar Express train in Lewistown, Montana?', 'Not under that name. Lewistown&rsquo;s Christmas train is the Charlie Russell Chew Choo&rsquo;s North Pole Adventure, a 90-minute evening ride with cocoa and cookies, stories, songs and a visit from Santa and Mrs. Claus. In 2026 it ran Friday and Saturday nights from November 27 to December 19, and every seat sold out.'),
 ('Are North Pole Adventure tickets still available for 2026?', 'No. As of December 8, 2026 the railroad&rsquo;s Peek booking page shows every North Pole Adventure departure sold out and offers a waitlist instead. For 2027, tickets went on sale in early October in 2026 (October 5), so watch for that window.'),
 ('How much are Charlie Russell Chew Choo tickets?', 'For 2026 the dinner train was $151 for adults 14 and over and $129 for children 13 and under, or $181 and $159 for VIP. The North Pole Adventure is $80 a person with children 12 months and under free. The October Harvest Dinner Train was $160 a person.'),
 ('When do Charlie Russell Chew Choo tickets go on sale?', 'The railroad says 2027 dinner and specialty train tickets go on sale in March 2027. North Pole Adventure tickets go on sale in the fall; for 2026 that was October 5. Both sell out, so book as soon as sales open.'),
 ('Where is the Hanover Boarding Station?', 'About 10 miles northwest of Lewistown, 20 to 25 minutes from Main Street. Take Highway 191 north for 3 miles, turn left on Hanover Road (Highway 426) and go 8 miles to the signs and the big grey boarding ramp. Parking is there. The chamber office at 408 E Main St handles reservations but no train boards in town.'),
 ('Is there a Charlie Russell Chew Choo menu with prices?', 'Dinner is included in the ticket, so there is no priced menu: you get a full course prime rib dinner with dessert. Drinks come from a no-host cash bar that you pay on board, and the railroad does not post bar prices. The Harvest Train serves a farm-to-table meal sourced from Fergus County, with local beer.'),
 ('What happens during the Chew Choo train robbery?', 'On the return trip masked outlaws stop the train, there is a staged shootout, and the robbers collect passengers&rsquo; $7 bills before making their getaway. Cowboys and saloon girls are part of the same western show. It is loud and played for laughs, so tell sensitive children ahead of time.'),
 ('How long is the Charlie Russell Chew Choo ride?', 'The Montana Dinner Train lasts about four and a half hours, and you board an hour before departure, so plan on five and a half hours. The North Pole Adventure takes about an hour and a half and boards 30 minutes before it leaves.'),
 ('What time does the Charlie Russell Chew Choo leave?', 'North Pole Adventure trains leave at 5:00 and 7:30 pm, boarding at 4:30 and 7:00. In 2026 the summer dinner trains left between 4:30 and 5:30 pm, and the October Harvest Train boarded at 2:30 and left at 3:30 pm. Check your ticket for your exact time.'),
 ('Is the Charlie Russell Chew Choo good for kids?', 'For young children, the North Pole Adventure is the easy choice at 90 minutes, with babies 12 months and under free. The dinner train has a child fare through age 13 and older kids enjoy the tunnel, trestles and holdup, but four and a half hours is long for toddlers.'),
 ('Why is it called the Charlie Russell Chew Choo?', 'It is named for Charles M. Russell, America&rsquo;s Cowboy Artist, who got his start as a wrangler in the Judith Basin of central Montana and painted its landscapes. His paintings are displayed throughout the train, and the country outside the windows still looks much as it did when he painted it.'),
 ('How long is the Hoosac Tunnel?', 'About half a mile. Local sources give 2,014 feet and say it lies 300 feet underground near Sage Creek; it was built in 1912 and 1913 for the Milwaukee Road&rsquo;s Lewistown to Great Falls line. Every Chew Choo trip runs through it.'),
 ('Which trestles does the Chew Choo cross?', 'Three steel trestles built in 1913: the Judith River Trestle (138 feet high, 1,953 feet long), the Indian Creek Trestle (150 feet high, 1,303 feet long) and the Sage Creek Trestle (163 feet high, 1,698 feet long), where the movie Broken Arrow filmed its train scenes in 1995.'),
 ('What specialty trains does the Charlie Russell Chew Choo run?', 'Besides eight general dinner trains a year, the railroad runs specialty trains: the Wandering Wizard Train and the Harvest Dinner Train in 2026, and in earlier seasons the MT Cowboy Poetry Dinner Train and the Chokecherry Festival Dinner Train, plus the North Pole Adventure at Christmas.'),
 ('Can you charter the Charlie Russell Chew Choo?', 'Yes. The train can be chartered for reunions, company outings and celebrations, and group rates are available on scheduled trains. Contact the train director at the Lewistown Area Chamber of Commerce, (406) 535-5436 or crcc@midrivers.com.'),
 ('What is the Charlie Russell Chew Choo cancellation policy?', 'Dinner and specialty trains have a 21-day cancellation, no show, no refund policy that includes a $10 processing fee. North Pole Adventure tickets are non-refundable. Call (406) 535-5436 with questions about a booking.'),
 ('What train museums are near the Charlie Russell Chew Choo?', 'In Lewistown, the Central Montana Railroad Heritage Site is at Frank Day Park. The Central Montana Rail and Judith Basin railroad heritage exhibits are about 38 miles away, the free Montana Museum of Railroad History in Great Falls about 93 miles, and the Livingston Depot Center about 111 miles.'),
]
strip = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">Charlie Russell Chew Choo: <em>{len(FAQ)} questions riders ask</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'North Pole Adventure'), ('story', 'The chamber&rsquo;s railroad'), ('museum', 'The cars'), ('rides', 'Dinner and specialty trains'),
    ('fares', '2026 fares'), ('year', 'The year and ticket alerts'), ('kids', 'Trips by age'), ('before', 'Before you go'), ('nearby', 'Nearby'), ('faq', 'Questions')]) + '</ol></nav>'

# ---------------------------------------------------------------- structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = 'The Charlie Russell Chew Choo is the Lewistown Area Chamber of Commerce dinner train: 1950s Budd cars on a 56-mile round trip over three trestles and through the Hoosac Tunnel, plus the North Pole Adventure at Christmas.'
PL = {"@type": "Place", "name": "Hanover Boarding Station", "address": {"@type": "PostalAddress", "streetAddress": "Hanover Road (Highway 426)", "addressLocality": "Lewistown", "addressRegion": "MT", "postalCode": "59457", "addressCountry": "US"}}
def trip(key, name, desc, offers, dur, url):
    return {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "itinerary": PL, "url": url, "duration": dur,
            "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": url, **({"availability": "https://schema.org/SoldOut"} if so else {})} for n, p, so in offers]}
TT = [trip('north-pole', 'North Pole Adventure Train', 'Ninety-minute evening Christmas train with cocoa, cookies, stories, songs, games and a visit from Santa and Mrs. Claus; Fridays and Saturdays November 27 to December 19, 2026, at 5:00 and 7:30 pm. Sold out for 2026; waitlist open.',
           [('Per person', 80, True), ('Child 12 months and under', 0, True)], 'PT1H30M', NPA),
      trip('dinner', 'Montana Dinner Train', 'Four and a half hour, 56-mile round trip to Denton with a full course prime rib dinner, dessert, live music and a staged western train robbery. 2027 tickets on sale March 2027.',
           [('Adult 14 and over, 2026', 151, False), ('Child 13 and under, 2026', 129, False), ('VIP adult, 2026', 181, False), ('VIP child, 2026', 159, False)], 'PT4H30M', SITE + '/montana-dinner-train')]
museum_id = None
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T17:00:00-08:00'; n['description'] = LEDE
    if 'Museum' in ts:
        museum_id = n.get('@id')
        n['description'] = LEDE
        n['priceRange'] = '$80 to $181'
        n['telephone'] = '+1-406-535-5436'
        n['foundingDate'] = '1994-07-04'
        n['award'] = ['Montana Department of Commerce Tourism Destination of the Year, 2025', 'Montana Cowboy Hall of Fame Legacy Inductee, District 6, 2026']
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares')] + [
            {"@type": "PropertyValue", "name": "Montana Dinner Train 2026", "value": "$151 adults 14 and over, $129 children 13 and under; VIP $181 and $159"},
            {"@type": "PropertyValue", "name": "North Pole Adventure 2026", "value": "$80 per person, 12 months and under free; sold out"},
            {"@type": "PropertyValue", "name": "Harvest Dinner Train 2026", "value": "$160 per person"},
            {"@type": "PropertyValue", "name": "Route", "value": "56-mile round trip, Kingston Junction to Denton, former Milwaukee Road Lewistown to Great Falls line"},
            {"@type": "PropertyValue", "name": "Equipment", "value": "Five 1950s Budd Rail Diesel Cars pulled by Central Montana Rail diesels"}]
        n['subjectOf'] = (n.get('subjectOf') if isinstance(n.get('subjectOf'), list) else ([n['subjectOf']] if n.get('subjectOf') else [])) + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
assert museum_id
for t in TT: t['provider'] = {"@id": museum_id}
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-crcc')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
P = '.rtt-post.rtt-post.amx-page '
EXTRA = ('<style id="amx-crcc-css">' + P + 'figure.amx-ph{margin:22px 0!important;padding:0!important}'
 + P + 'figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 + P + 'figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 + P + 'figure.amx-ph figcaption span{display:block;font-size:12px}'
 + P + '.amx-share img{object-fit:cover}'
 + P + '.crx-board td,' + P + '.crx-board td:nth-child(2),' + P + '.crx-board td:nth-child(3),' + P + '.crx-board td:nth-child(4){font:600 14px/1.4 "Nunito",sans-serif!important;white-space:normal!important;color:#231c19!important;text-align:left!important}'
 + P + '.crx-board td small{display:block;font-size:12px;color:#6b5f55;font-weight:400}'
 + P + '.crx-board thead th{color:#f8f4ee!important}'
 + P + '.crx-board tr.crx-past th,' + P + '.crx-board tr.crx-past td{opacity:.55}'
 + P + '.crx-board tr:not(.crx-past) td:nth-child(4){color:#8c1005!important}'
 + P + '.crx-time dt b{white-space:nowrap}'
 + P + '.amx-show span{display:block;font-size:15px;line-height:1.5;margin-top:6px}'
 + P + '#christmas .amx-trip__n span,' + P + '#rides .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 + P + '.amx-prof svg text{font-size:13px;fill:#231c19}' + P + '.amx-prof svg text.crx-v{font-weight:800;fill:#8c1005}' + P + '.amx-prof svg text.crx-s{font-size:11px;fill:#6b5f55}'
 + '@media (max-width:600px){' + P + '.crx-board th,' + P + '.crx-board td{padding:8px 6px!important}}</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Charlie Russell Chew Choo: North Pole Adventure, dinner train and the trestles near Lewistown'),
             ('"arkansas-missouri"', '"charlie-russell-chew-choo"'), ('"amx-1"', '"amx-crcc-1"'), ('"ar-springdale"', '"mt-lewistown"'),
             ('"Arkansas & Missouri Railroad"', '"Charlie Russell Chew Choo"'), ('"Springdale"', '"Lewistown"'), ('"Arkansas"', '"Montana"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + museum + trips + cars + year + kids + before + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-montana"><span aria-hidden="true">&larr;</span> All train museums in Montana</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'coloring', 'Barnes'] if w in txt], [w for w in ['rtt-s1', 'look-inside', 'rtt-mp-rally', 'amazon.com'] if w in NEW])
