# Royal Gorge Route Railroad, Dec 8 2026 (agent 8 run 4): A&M (amx) design, RULE ZERO + RULE ONE.
# Original had no kids mode, no Museum Verified block. Kept: crumb, passport + share row, glance/contact panel, nearby, more links,
# claim box, sources, crosslinks, every true fact. Removed: flip book, Bring Rally along, coloring box, Amazon card.
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'royal-gorge-route-railroad-ca-on-city-colorado'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
RG = 'https://royalgorgeroute.com'
SANTA = RG + '/product/santa-express/'
RIDE = '/christmas-train-rides/colorado/santa-express-train-ca-on-city'
bk = lambda u, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener" data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me about this', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
WP = RG + '/wp-content/uploads/'
def fig(src, w, hh, alt, cap, credit='Royal Gorge Route Railroad'):
    return f'<figure class="amx-ph"><img src="{WP}{src}" alt="{alt}" width="{w}" height="{hh}" loading="lazy" decoding="async"><figcaption>{cap} <span>Photo: {credit}.</span></figcaption></figure>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'

# ---------------------------------------------------------------- head
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
row = re.search(r'<p class="rtt-mp-row">[\s\S]*?</p>\n</div>', ORIG).group(0)[:-len('\n</div>')]
assert 'rtt-mu-pass' in row
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="CO">\n' + crumb
 + '<p class="rtt-post__meta"><span>Ca&ntilde;on City, Colorado &middot; Updated December 8, 2026 &middot; 14 min read</span></p>'
 + '<p class="rtt-post__lede">Two railroads once fought with rifles and lawyers for the right to lay track through the Royal Gorge. Today a dining train with glass domes and an open car runs that same canyon floor out of Ca&ntilde;on City, and every December it stops at a North Pole lit up between the granite walls.</p>'
 + '<p class="rtt-mu-badges"><span class="rtt-mu-tag rtt-mu-tag--hr">Heritage railroad</span><span class="rtt-mu-tag rtt-mu-tag--x">Train rides</span><span class="rtt-mu-tag rtt-mp-status">Santa Express and Holiday Train daily through December 30, 2026; scenic trains all year</span></p>'
 + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="rgx-xmas-h"><h2 id="rgx-xmas-h">Santa waits at a North Pole inside the canyon</h2>'
 '<p>The Santa Express started here in 2005, and the railroad says more than 40,000 people now ride it each season. Families come in matching pajamas. Elves walk the aisles with cocoa, cookies, sing-alongs and games while the train rolls up the gorge to the North Pole, a stretch of canyon dressed in hundreds of thousands of lights with Santa&rsquo;s workshops and a laser Aurora Borealis overhead. The train lingers there while Santa climbs aboard and walks through every car, stopping for photos and handing each ticketed child a Christmas bell. This year the whole 17-car train is outlined in about a mile and a half of white lights, so it glows along the river after dark.</p>'
 + fig('2022/11/RRRR-SantaExpress-14.jpg', 2048, 1365, 'Santa in red waves from the window of a blue rail car painted with white snowflakes', 'Santa on the Santa Express.')
 + '<ol class="amx-list" role="list">'
 + xtrip('22', 'December days left', 'Santa Express Train', 'Daily through December 30, 2026, Christmas Day included &middot; up to four departures: 9:00 am, 12:30, 4:00 and 7:00 pm &middot; about 1 to 1.5 hours &middot; Santa Fe Depot, 401 Water St.',
   '<p>Pick a class when you book. Coach has wide windows, Deluxe puts you at tables in historic club cars with warm wood paneling, and the Vista Dome gives booth seats under glass. Every class can step out onto the open-air car. The holiday grill menu and the bars are open on every departure, priced separately, and a $35 grill package (an entree, a drink and a pint glass to keep) can be added when you book.</p>'
   '<p class="amx-trip__fare">Non-peak: Coach $109 adults, $104 children 1 to 12; Deluxe $129 and $124; Vista Dome $139 and $134. Peak dates: Coach $124 and $114, Deluxe $144 and $134, Vista Dome $154 and $144. Under 1 rides free on a lap. Fees, food and gratuity are extra, and Santa Express tickets are not refundable.</p>',
   bk(SANTA, 'Check Santa Express dates', 'santa-express') + f'<a class="amx-link" href="{RIDE}">Our Santa Express guide</a>', 'amx-trip amx-trip--xmas')
 + xtrip('42', 'days, no Santa', 'Holiday Train', 'Daily, November 19 to December 30, 2026, on the same departure times',
   '<p>The grown-up version: the same decorated train, music and lights all the way to the North Pole and back, but no elves and no Santa visit, so it is quieter. A good pick for a date night or for teenagers who have outgrown the bell.</p>'
   '<p class="amx-trip__fare">$109 to $139 adults, $104 to $134 children 1 to 12, by class.</p>',
   bk(RG + '/product/holiday-train/', 'See Holiday Train dates', 'holiday-train'))
 + '</ol>'
 + fig('2022/11/RRRR-SantaExpressTrain-10.jpg', 2048, 1365, 'Two small girls in red plaid pajamas reach up toward a garland in a dome car while their parents watch', 'Pajamas and garland in the Vista Dome.')
 + '<div class="amx-show"><p><b>Before you book the Santa Express</b><span>Arrive one to one and a half hours early to collect your golden tickets and take the family photo; the photo folio is $30 ahead or $35 on the day, and there is a 2026 ornament to pre-order. Seats are assigned when you book, so arriving early does not change where you sit. Most tables and booths seat four, so a party of two, three or five usually shares with another family. The railroad warns that most dates sell out weeks or months ahead, so have a second date in mind.</span></p></div>'
 '<p class="amx-note">Dates, times, fares, what is included and the no-refund rule from royalgorgeroute.com&rsquo;s Santa Express, Holiday Train and FAQ pages, checked December 8, 2026. ' + al('santa-2027', 'Email me when Santa Express 2027 opens', 'amx-link') + '</p></section>')

# ---------------------------------------------------------------- 2. History
TL = [
 ('1878', 'April 19: Santa Fe graders get to the mouth of the gorge a few hours ahead of the Denver &amp; Rio Grande, whose railhead was only three quarters of a mile from Ca&ntilde;on City. The Royal Gorge War begins: stone forts upstream, rocks rolled onto crews, armed guards on both sides.'),
 ('1879', 'April 21: the U.S. Supreme Court gives the D&amp;RG the prior right to build through the gorge. The D&amp;RG is pushed into leasing its line to the Santa Fe anyway, and the Santa Fe builds the track through the canyon. In June a court order sets off an armed retaking by D&amp;RG crews, and a few men die.'),
 ('1880', 'March 27: the &ldquo;Treaty of Boston&rdquo; ends the war. The D&amp;RG pays the Santa Fe $1.8 million for its work in the gorge, and D&amp;RG rails reach Leadville on July 20.'),
 ('1882', 'The route becomes a transcontinental link between Denver and Salt Lake. In the 1890s four transcontinental passenger trains a day pass through the gorge.'),
 ('1967', 'July 27: the last Rio Grande trains, No. 1 and No. 2 between Denver and Salida, run through the gorge after the mail contract is cancelled.'),
 ('1996', 'Union Pacific takes control of the Southern Pacific, and with it the old Rio Grande line, and plans to abandon most of it. Governor Roy Romer agrees, provided the 12 miles from Ca&ntilde;on City to Parkdale stay intact.'),
 ('1998', 'July 6: Royal Gorge Express buys 11.92 miles of line from Union Pacific, with the Georgetown Loop&rsquo;s operators on the passenger side. Passenger trains return that fall.'),
 ('2005', 'The first Santa Express runs.'),
]
bridge = ('<figure class="amx-ph rgx-sq"><img src="' + WP + '2020/07/history2-resz.jpg" alt="Black and white photo of men in suits standing on the tracks under the frame of the hanging bridge in the narrow gorge" width="800" height="800" loading="lazy" decoding="async"><figcaption>The hanging bridge in its early years. <span>Photo: Royal Gorge Route Railroad archive.</span></figcaption></figure>')
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="rgx-story-h"><h2 id="rgx-story-h">Two railroads fought for this canyon</h2>'
 '<p>It started with silver. Late in the 1870s miners poured into the upper Arkansas Valley around what became Leadville, more than 100 miles upstream, and both the Santa Fe, at Pueblo, and the Denver &amp; Rio Grande, near Ca&ntilde;on City, wanted to haul the ore. West of Ca&ntilde;on City the Arkansas River cuts a gorge more than a thousand feet deep, and in places there was room on the canyon floor for one track and no more. Whoever held the gorge held the road to Leadville.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{y}</b></dt><dd>{t}</dd></div>' for y, t in TL) + '</dl>'
 '<h3 class="amx-h3">The bridge that hangs from the walls</h3>'
 '<p>At its narrowest the gorge is 30 feet wide, with sheer rock straight into the river on both sides and walls rising about 2,600 feet above the track. Kansas engineer C. Shallor Smith solved it in 1879 with a 175-foot plate girder hung from A-frame girders braced across the river and anchored into the rock. It cost $11,759. Strengthened over the years, the hanging bridge still carries the train, and it is where Theodore Roosevelt is said to have remarked that the gorge &ldquo;bankrupts the English language.&rdquo; The train stops there and at the halfway point.</p>'
 + bridge +
 '<h3 class="amx-h3">From last passenger train to dinner train</h3>'
 '<p>The day before the last run in 1967, more than 300 people rode. On the final day 104 passengers boarded at Ca&ntilde;on City for the trip through the gorge; Head Start children got their first train ride as far as Littleton. Thirty years of freight only followed. Then Union Pacific, after inheriting the Rio Grande through the Southern Pacific, chose to abandon about 160 miles from Ca&ntilde;on City to Sage, near Gypsum, for a trail. The state held a bidding process for the 12 miles Romer had kept, six bids came in, and the winning group split into today&rsquo;s Ca&ntilde;on City &amp; Royal Gorge Railroad, LLC for passengers and Rock &amp; Rail for freight.</p>'
 '<p>The company that runs the trains is independent and family owned. It says it was the first train in Colorado to offer first-class dining and service when it launched in 1998, and it has grown to more than 300 employees, a 17-car train with 6 classes of service, 4 full bars and 5 on-board kitchens, about 50,000 miles a year and something over 200,000 riders, by its own counts. Chefs, engineers, mechanics and track crews all get credit on its pages, guests often name the staff who looked after them, and the railroad hires seasonally and year round.</p>'
 '</section>')

ROSTER = [
 ('F7s 402 and 403', '1949, EMD', 'Built for the Chicago &amp; North Western as 4075A and 4079C, renumbered twice, rescued by the new railroad in June 1998 and painted in Rio Grande colors. The orange face you see in most photos.'),
 ('Locomotive V20', 'GP40 rebuild', 'A diesel that worked in the Southeast as Seaboard System 6648 and later hauled Virginia Railway Express commuters near Washington before coming to Colorado.'),
 ('Four full-length domes', 'bought 2005 and 2006', 'Only 30 full-length domes were ever built. The railroad&rsquo;s four came from Holland America Westours, which ran them through Denali under contract with the Alaska Railroad and named each for a river.'),
 ('Two Budd Big Domes', '1954, Santa Fe', 'From the Santa Fe&rsquo;s fleet of 14 for the San Francisco Chief and El Capitan, later on the Texas Chief and then Auto-Train before reaching Ca&ntilde;on City.'),
 ('The open-air car', 'standing room', 'Free to every ticket holder for the whole trip, with the river at track level. A host on the open car often tells the history as you go.'),
]
cars = ('<section class="rtt-mp-sec amx" id="cars" aria-labelledby="rgx-cars-h"><h2 id="rgx-cars-h">Domes, F7s and an open car</h2>'
 '<p>Dome cars were born on a ride through Colorado: GM&rsquo;s Cyrus Osborn thought up the idea in Glenwood Canyon in 1944, annoyed at the view through ordinary side windows. The railroad notes that equipment changes with maintenance and seasons, so no particular locomotive or car is promised on any trip.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{n}</b><span>{c}</span></dt><dd>{d}</dd></div>' for n, c, d in ROSTER) + '</dl>'
 + fig('2026/04/RGRR-GC-_-HERO-FINAL-scaled.jpg', 2560, 1677, 'An orange and silver F7 locomotive numbered 403 leads the train under towering granite walls beside the river', 'F7 No. 403 in the gorge.')
 + '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">Dinner on the canyon floor of a railroad war</h2><p>The train runs on the old Denver &amp; Rio Grande Western Tennessee Pass main line, across a bridge hung from the canyon walls in 1879, with the Arkansas River at window level and granite more than 1,000 feet overhead.</p></aside>')

# ---------------------------------------------------------------- 3. Other trains
TRIPS = [
 ('4', 'departures a day', 'Coach, Deluxe or Vista Dome', RG + '/product/vista-dome/', 'Every day of the year &middot; 9:00 am, 12:30 and 3:30 pm, plus 6:30 pm on select evenings',
  'The everyday ride, round trip from the Santa Fe Depot through the gorge without turning around, because the train runs push-pull. Day trips take about 1 hour 50 minutes and evening trains 2 to 2.5. The 403 Grill cooks breakfast, lunch or dinner to order in every class, with vegetarian and gluten-free choices, and there are several restrooms aboard. The 12:30 runs daily; the 9:00 and 3:30 run daily with some exceptions.',
  'Coach from $109 adults, $104 children 2 to 12; Deluxe from $129 and $124; Vista Dome from $139 and $134. Peak journeys are $15 higher. Under 2 ride free on a lap.', 'scenic'),
 ('3', 'courses', 'First Class Lunch and Dinner', RG + '/product/first-class-dinner-train/', 'Select departures &middot; ages 12 and up',
  'A glass of sparkling wine, salad, warm French rolls, your choice of entree and the chef&rsquo;s dessert. From December to February the dinner train runs in the dark, and the railroad lights the canyon with lasers and high-intensity lamps.',
  'From $199 per person.', 'first-class'),
 ('13', 'and older', 'Ride with the Engineer', RG + '/product/ride-with-the-engineer/', 'Select departures',
  'A seat in the locomotive cab, with commemorative merchandise and a photo folio. Riders 13 to 17 need an adult with them in the cab; closed-toe shoes are required and there is no restroom up front.',
  'From $299 per person, plus a historic preservation fee.', 'engineer'),
 ('20', 'riders or more', 'Groups and charters', RG + '/product/group-trips/', 'Corporate events, weddings, reunions, birthdays, schools',
  'Groups of 20 or more save about $10 a person on each class. Whole cars or the whole train can be chartered, and a private open-air car with an evening laser light show can be added.',
  'Group rates from $109 Coach, $129 Deluxe, $139 Vista Dome and $189 First Class per person on non-peak dates.', 'groups'),
]
trips = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="rgx-trips-h"><h2 id="rgx-trips-h">Pick a car, pick a meal</h2>'
 '<p>Unlike most heritage railroads, this one runs every day of the year, so outside December the question is which car and which meal, not whether a train is running. For same-day seats call (719) 276-4000 or go to the depot ticket office at least an hour and a half before departure.</p>'
 '<ol class="amx-list" role="list">'
 + ''.join(xtrip(n, u, f'<a href="{link}" target="_blank" rel="noopener" data-amx-book="{key}">{name}{SR}</a>', k, f'<p>{body}</p><p class="amx-trip__fare">{fare}</p>', bk(link, 'Check dates', key, 'amx-btn')) for n, u, name, link, k, body, fare, key in TRIPS)
 + '</ol>'
 + fig('2020/06/RoyalGorgeRouteVistaDome-1-scaled.jpg', 2560, 1707, 'A woman and two children look out the curved glass of a dome car at red canyon walls', 'The view from the Vista Dome.')
 + '<p class="amx-note">Departures, durations, classes and fares from royalgorgeroute.com, checked December 8, 2026. The railroad has also run Twilight Trains, an Oktoberfest Train, Wine Dinners, Valentine&rsquo;s, Easter and Mother&rsquo;s Day trains; check its calendar for dates.</p></section>')

fares = ('<section class="rtt-mp-sec amx amx-cars" id="fares" aria-labelledby="rgx-fares-h"><h2 id="rgx-fares-h">What a seat costs</h2>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Royal Gorge Route Railroad starting fares, checked December 8, 2026</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Adult</th><th scope="col">Child</th><th scope="col">Peak adult</th><th scope="col">Notes</th></tr></thead><tbody>'
 '<tr><th scope="row">Santa Express, Coach</th><td>$109</td><td>$104</td><td>$124</td><td>Children 1 to 12; cocoa, cookies and a bell</td></tr>'
 '<tr><th scope="row">Santa Express, Vista Dome</th><td>$139</td><td>$134</td><td>$154</td><td>14 steps up, not wheelchair accessible</td></tr>'
 '<tr><th scope="row">Coach</th><td>$109</td><td>$104</td><td>$124</td><td>Children 2 to 12; food extra</td></tr>'
 '<tr><th scope="row">Deluxe</th><td>$129</td><td>$124</td><td>$144</td><td>Tables in historic club cars</td></tr>'
 '<tr><th scope="row">Vista Dome</th><td>$139</td><td>$134</td><td>$154</td><td>Booth seats under glass</td></tr>'
 '<tr><th scope="row">First Class</th><td>$199</td><td>n/a</td><td>$199+</td><td>Ages 12 and up, three courses</td></tr>'
 '</tbody></table></div>'
 '<p>Fares cover the ride only; meals, drinks, fees and gratuity are added. Cancel more than 48 hours out for a $20-a-ticket fee; inside 48 hours you can only reschedule, for $10 a ticket. Special events, the Santa Express among them, are never refunded but can be rescheduled with a fee if there is room. Military discounts go through the Fort Carson, Colorado R&amp;R and Peterson ticket offices, and other deals reach the newsletter first. Gift certificates are sold online if the ride is a present.</p></section>')

SEASONS = [('santa-2027', 'Santa Express 2027', True), ('holiday-2027', 'Holiday Train 2027', False), ('deals', 'Fare deals and special trains', True), ('engineer', 'Ride with the Engineer dates', False)]
NAMES = {'santa-2027': 'Royal Gorge Santa Express 2027', 'holiday-2027': 'Royal Gorge Holiday Train 2027', 'deals': 'Royal Gorge Route fare deals and special trains', 'engineer': 'Royal Gorge Ride with the Engineer',
         'santa-express': 'Royal Gorge Santa Express 2026', 'holiday-train': 'Royal Gorge Holiday Train 2026', 'scenic': 'Royal Gorge scenic train', 'first-class': 'Royal Gorge First Class train', 'groups': 'Royal Gorge group trips'}
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="rgx-year-h"><h2 id="rgx-year-h">A year of departures from the Santa Fe Depot</h2>'
 '<ul class="amx-cal" role="list"><li><b>Dec to Feb</b><span>Dinner trains run after dark under the canyon lights; the Santa Express wraps up December 30.</span></li>'
 '<li><b>February</b><span>Valentine&rsquo;s trains.</span></li>'
 '<li><b>Spring</b><span>Easter and Mother&rsquo;s Day weekend trains alongside the daily departures.</span></li>'
 '<li><b>Summer</b><span>Long light: evening trains see much of the gorge before sunset.</span></li>'
 '<li><b>Fall</b><span>Oktoberfest Train and Twilight Trains.</span></li>'
 '<li><b>Nov 19 on</b><span>Santa Express and Holiday Train, up to four a day, Christmas Day included.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="rgx-alert-h"><h3 id="rgx-alert-h">Get a heads-up before Santa Express sells out</h3><p>December dates go weeks or months ahead. Tick what you want and we will write once when booking opens or a deal is posted.</p>'
 '<fieldset><legend class="rtt-sr">Royal Gorge trains to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Keep me posted</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, which has no tie to the railroad, and only about what you choose. Leave the list with one click. <a href="/privacy">Privacy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="rgx-kids-h"><h2 id="rgx-kids-h">Which seat for which kid</h2>'
 + fig('2026/03/Family-on-openair-car-HR-copy-scaled-1.jpeg', 2560, 1313, 'A smiling family of four takes a selfie at the rail of the open-air car with the canyon behind', 'On the open-air car.')
 + '<ul class="amx-age" role="list"><li><b>Babies</b><span>Under 1 ride on a lap on the Santa Express and Holiday Train; under 2 on other trains. No strollers or car seats on board, so bring a carrier.</span></li>'
 '<li><b>2 to 6</b><span>The Santa Express, at about an hour and a half, is the right length. Coach or Deluxe is easier than the dome stairs with small legs.</span></li>'
 '<li><b>7 to 12</b><span>The open-air car is the main event: river noise, the hanging bridge, maybe bighorn sheep, elk or an eagle. The Vista Dome is worth it at this age.</span></li>'
 '<li><b>13 and up</b><span>Old enough to ride in the cab with the engineer, with a parent along until 18.</span></li></ul>'
 '<ul class="amx-dos" role="list"><li><b>Dress for the open car.</b> It is outdoors in winter wind; hats and gloves, even in sunny Ca&ntilde;on City.</li>'
 '<li><b>Food rules.</b> No outside food or drink except one bottle of water each; snacks bought at the depot or caboose cafe are fine.</li>'
 '<li><b>Small bags only.</b> Purses up to about 10.75 by 7.5 inches and backpack purses; bags are checked at the gate.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
HL = '<ul class="rtt-mp-hl" role="list"><li>Passenger trains back since 1998</li><li>About 2 hours through the gorge</li><li>Vista Dome and open-air cars</li><li>Meals cooked on board</li><li>Runs every day of the year</li><li>Santa Express since 2005</li></ul>'
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>Up to four departures daily, year round, at 9:00 am, 12:30 pm, 3:30 pm and 6:30 pm (times vary by date)</dd>', '<dd>365 days a year, up to four departures: 9:00 am, 12:30 and 3:30 pm, 6:30 pm on select evenings; Santa Express 9:00, 12:30, 4:00 and 7:00 through December 30, 2026</dd>'),
             ('<dd>As of October 2026: Coach from $109, Deluxe from $129, Vista Dome from $139, First Class Lunch or Dinner $199</dd>', '<dd>Coach from $109, Deluxe from $129, Vista Dome from $139, First Class from $199; Santa Express from $104 per child and $109 per adult; food and fees extra</dd>'),
             ('<dd>Santa Express Train, Holiday Train, Oktoberfest Train, Twilight Train, Wine Dinners</dd>', '<dd>Santa Express, Holiday Train, Valentine&rsquo;s, Easter, Mother&rsquo;s Day, Oktoberfest, Twilight Train, Wine Dinners</dd>'),
             ('checked October 19, 2026. Confirm before you go.</p>', 'checked December 8, 2026. Confirm before you go.</p>' + HL)]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="rgx-before-h"><h2 id="rgx-before-h">Before the 3rd Street light</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Finding the depot.</b> Ca&ntilde;on City is about two hours south of Denver and 45 minutes southwest of Colorado Springs. Take Royal Gorge Boulevard (US 50) to the west end of town and turn south at the light on 3rd Street; the Santa Fe Depot is at 401 Water St., across the tracks.</li>'
 '<li><b>Parking</b> is free and plentiful beside the depot.</li>'
 '<li><b>Arrive early.</b> 60 to 90 minutes for the Santa Express and Holiday Train; tickets left uncollected on the day are forfeited.</li>'
 '<li><b>Accessibility.</b> A lift raises riders who cannot manage the 5 to 7 outside steps, and a limited number of wheelchairs (24 inches at the base at most) fit each departure. The Vista Dome needs 14 steps and is not accessible. Some restrooms aboard are accessible, and the depot&rsquo;s are. Book these parties by phone at (719) 276-4000.</li>'
 '<li><b>Animals.</b> Service animals only; pets and emotional support animals are not allowed under health rules.</li>'
 '<li><b>Payment.</b> Cash and physical Visa, Mastercard, Discover or American Express; no tap-to-pay, because the gorge has little signal.</li>'
 '<li><b>Weather.</b> Trains run in rain and snow. If the railroad cancels for weather, you can reschedule within a year at no charge.</li>'
 '<li><b>Before or after.</b> The Happy Endings Caboose Cafe beside the depot serves coffee and ice cream, and the Trackside Mercantile and depot shop are open for gifts.</li></ul>'
 + panel + '</section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
near = near.replace('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '<section class="rtt-mp-sec rtt-rv" id="nearby-sec" aria-labelledby="nearby">', 1)
share = (f'<aside class="amx amx-share" aria-labelledby="rgx-share-h" data-ke-skip><img src="{WP}2024/10/RRRR-Train-EWM-4-copy-scaled.jpeg" alt="A red and orange diesel leads a long train of orange cars beside the river under dark canyon walls" width="2560" height="996" loading="lazy" decoding="async"><div><h2 id="rgx-share-h">Booking with the whole family?</h2><p>Santa Express fares, departure times and the depot tips, all in one place to pass along.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (SANTA, 'Santa Express Train'), (RG + '/product/holiday-train/', 'Holiday Train'), (RG + '/about/faq/', 'FAQ'), (RG + '/about/royal-gorge-history/', 'Royal Gorge history'),
    (RG + '/about/train-car-history/', 'Train car history'), (RG + '/about/directions/', 'Directions'), (RG + '/product/group-trips/', 'Group trips'), (RG + '/product/ride-with-the-engineer/', 'Ride with the Engineer')]) + '</ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src
src = src.replace(OLD, 'Facts come from the railroad&rsquo;s own website, including its history, train car history, FAQ and fare pages, and, for the line, Wikipedia. First written October 19, 2026; Christmas trains, fares and policies checked again December 8, 2026. Photos are the railroad&rsquo;s own.')

FAQ = [
 ('When is the Royal Gorge Santa Express in 2026?', 'Daily from November 19 to December 30, 2026, Christmas Day included, with up to four departures a day at 9:00 am, 12:30 pm, 4:00 pm and 7:00 pm. The railroad says most dates sell out weeks or months ahead.'),
 ('How much is the Santa Express at Royal Gorge?', 'On non-peak dates, Coach is $109 for adults and $104 for children 1 to 12, Deluxe $129 and $124, and the Vista Dome $139 and $134. Peak dates add $10 to $15. Babies under 1 ride free on a lap. Fees, food and gratuity are extra, and Santa Express tickets are not refundable.'),
 ('What happens on the Royal Gorge Christmas train?', 'Elves serve cocoa and cookies and lead songs and games while the train runs up the gorge to the North Pole, lit with hundreds of thousands of lights and a laser Aurora Borealis. Santa boards there, walks through every car and gives each ticketed child a Christmas bell. The trip takes about an hour and a half.'),
 ('What is the difference between the Santa Express and the Holiday Train?', 'The Holiday Train runs the same decorated route to the North Pole and back, November 19 to December 30, but without Santa or elves. It is quieter and aimed more at adults, at $109 to $139 for adults and $104 to $134 for children.'),
 ('How much are Royal Gorge Route Railroad tickets?', 'Regular fares start at $109 for adults and $104 for children 2 to 12 in Coach, $129 and $124 in Deluxe and $139 and $134 in the Vista Dome, with peak dates $15 higher. First Class Lunch and Dinner start at $199 for ages 12 and up, and Ride with the Engineer at $299. Prices cover the ride only.'),
 ('Can you get Royal Gorge train tickets through Costco or a discount?', 'The railroad does not list Costco or Groupon tickets. It says it rarely discounts and announces any deals to newsletter subscribers. Groups of 20 or more save about $10 a person, and military discounts go through local base ticket offices.'),
 ('What are the Royal Gorge Route Railroad departure times?', 'Year round, trains leave at 9:00 am, 12:30 pm and 3:30 pm, with a 6:30 pm train on select evenings. The 12:30 runs daily and the 9:00 and 3:30 daily with some exceptions. In the holiday season the Santa Express runs at 9:00, 12:30, 4:00 and 7:00.'),
 ('How long is the Royal Gorge train ride?', 'Morning and afternoon trains take about 1 hour 50 minutes round trip, evening trains 2 to 2.5 hours, and the Santa Express and Holiday Train about an hour and a half. The train runs out and back without turning, because it is push-pull.'),
 ('Does the Royal Gorge train stop?', 'Yes, at the halfway point and at the historic hanging bridge, where the gorge narrows to 30 feet. Other stops are brief operating pauses, a good moment to step onto the open-air car for photos.'),
 ('Where does the Royal Gorge train leave from?', 'The Santa Fe Depot at 401 Water St., Ca&ntilde;on City, CO 81212. Take US 50 to the west end of town and turn south at the light on 3rd Street. Parking beside the depot is free.'),
 ('Is the Vista Dome worth it on the Royal Gorge train?', 'For most families, yes: booth seats under a partly glass roof let you look up at the canyon walls. It is up 14 steps and not wheelchair accessible. Every ticket, in any class, includes the open-air car.'),
 ('Can you bring a stroller or car seat on the Royal Gorge train?', 'No. Strollers, car seats and booster seats are not allowed for safety reasons. Outside food and drink are not allowed either, except one bottle of water per person, and bags must be small.'),
 ('Is the Royal Gorge train good for kids?', 'Yes. The Santa Express is built around children, and on regular trains the open-air car, the river and wildlife such as bighorn sheep keep kids busy. Children of all ages can ride Coach, Deluxe and the Vista Dome; First Class is for ages 12 and up.'),
 ('Is the Royal Gorge Route Railroad wheelchair accessible?', 'Partly. A lift raises riders who cannot climb the outside steps, and a limited number of wheelchairs up to 24 inches wide at the base fit each departure. The Vista Dome is not accessible. Call (719) 276-4000 to book the whole party.'),
 ('What is the refund policy for the Royal Gorge train?', 'Cancellations more than 48 hours before departure cost $20 a ticket. Inside 48 hours you can reschedule for $10 a ticket but not get a refund. Santa Express, Holiday Train and other special events are not refundable but can be rescheduled with a fee if seats are available.'),
 ('Can dogs ride the Royal Gorge Route Railroad?', 'Only service animals. Pets and emotional support animals are not allowed, because the train follows restaurant health codes.'),
 ('What was the Royal Gorge War?', 'A fight from 1878 to 1880 between the Santa Fe and the Denver &amp; Rio Grande over the only route through the gorge to the Leadville silver mines. It included stone forts, sabotage, armed crews and a U.S. Supreme Court ruling, and ended with the Treaty of Boston on March 27, 1880.'),
 ('When did the Royal Gorge Route Railroad start?', 'Passenger service through the gorge ended on July 27, 1967. The Royal Gorge Express group bought 11.92 miles of line from Union Pacific on July 6, 1998, and the Royal Gorge Route Railroad began carrying riders that fall. The Santa Express followed in 2005.'),
 ('What is the Royal Gorge Route Railroad phone number?', 'Call (719) 276-4000 for reservations and questions, or email info@royalgorgeroute.com. Same-day tickets are by phone or at the depot ticket office at least an hour and a half before departure.'),
 ('What other train rides are near the Royal Gorge Route Railroad?', 'The Cripple Creek &amp; Victor Narrow Gauge Railroad is about 22 miles away, the Manitou &amp; Pikes Peak Cog Railway about 33 miles and the Pueblo Railway Museum about 36 miles. Leadville, the town the railroads fought to reach, has the Leadville, Colorado &amp; Southern about 80 miles away.'),
]
strip = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">Royal Gorge Route: <em>{len(FAQ)} answers before you board</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Santa Express and Holiday Train'), ('story', 'The Royal Gorge War'), ('cars', 'Locomotives and domes'), ('trips', 'Trains the rest of the year'),
    ('fares', 'Fares and refunds'), ('year', 'The year and alerts'), ('kids', 'Which seat for which kid'), ('before', 'Before you go'),
    ('nearby-sec', 'Nearby'), ('faq', 'Questions families ask')]) + '</ol></nav>'

# ---------------------------------------------------------------- structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = 'Royal Gorge Route Railroad runs dining trains from the Santa Fe Depot in Cañon City, Colorado through the Royal Gorge every day, with the Santa Express to a North Pole in the canyon through December 30.'
PL = {"@type": "Place", "name": "Santa Fe Depot", "address": {"@type": "PostalAddress", "streetAddress": "401 Water St.", "addressLocality": "Cañon City", "addressRegion": "CO", "postalCode": "81212", "addressCountry": "US"}}
def trip(key, url, name, desc, offers, dur):
    return {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "itinerary": PL, "url": url, "duration": dur,
            "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": url} for n, p in offers]}
TT = [trip('santa-express', SANTA, 'Santa Express Train', 'Train through the Royal Gorge to a lit North Pole where Santa boards and gives each ticketed child a bell; cocoa and cookies included; daily November 19 to December 30, 2026.',
           [('Coach adult non-peak', 109), ('Coach child 1 to 12 non-peak', 104), ('Deluxe adult non-peak', 129), ('Deluxe child non-peak', 124), ('Vista Dome adult non-peak', 139), ('Vista Dome child non-peak', 134), ('Coach adult peak', 124), ('Vista Dome adult peak', 154)], 'PT1H30M'),
      trip('holiday-train', RG + '/product/holiday-train/', 'Holiday Train', 'Decorated train through the Royal Gorge to the North Pole lights and back without a Santa visit; November 19 to December 30, 2026.', [('Adult', 109), ('Child 1 to 12', 104)], 'PT1H45M'),
      trip('scenic', RG + '/product/vista-dome/', 'Royal Gorge scenic train', 'Round trip from Cañon City through the Royal Gorge in Coach, Deluxe or Vista Dome with the open-air car, every day of the year.',
           [('Coach adult', 109), ('Coach child 2 to 12', 104), ('Deluxe adult', 129), ('Vista Dome adult', 139), ('First Class lunch or dinner', 199)], 'PT1H50M')]
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T17:20:00-08:00'; n['description'] = LEDE
    if 'Museum' in ts or 'TouristAttraction' in ts:
        n['description'] = LEDE
        n['priceRange'] = '$104 to $299 per rider'
        n['telephone'] = '+1-719-276-4000'
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "name": "Daily departures", "dayOfWeek": [f"https://schema.org/{d}" for d in ('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday')], "opens": "09:00", "closes": "21:30"}]
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares')] + [
            {"@type": "PropertyValue", "name": "Fares", "value": "Coach from $109, Deluxe from $129, Vista Dome from $139, First Class from $199, Ride with the Engineer from $299; food and fees extra"},
            {"@type": "PropertyValue", "name": "Santa Express 2026", "value": "Daily Nov 19 to Dec 30; non-peak $109 to $139 adults, $104 to $134 children 1 to 12; no refunds"},
            {"@type": "PropertyValue", "name": "Track", "value": "11.92 miles of the former Denver & Rio Grande Western line, bought from Union Pacific July 6, 1998"}]
        n['subjectOf'] = (n.get('subjectOf') if isinstance(n.get('subjectOf'), list) else ([n['subjectOf']] if n.get('subjectOf') else [])) + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
assert any('FAQPage' in (x.get('@type') if isinstance(x.get('@type'), list) else [x.get('@type')]) for x in ld['@graph'])
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-rgx')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
EXTRA = ('<style id="amx-rgx-css">.rtt-post.rtt-post.amx-page figure.amx-ph{margin:22px 0!important;padding:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph.rgx-sq img{max-width:420px;max-height:none}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption span{display:block;font-size:12px}'
 '.rtt-post.rtt-post.amx-page .amx-share img{object-fit:cover}'
 '.rtt-post.rtt-post.amx-page .amx-show span{display:block;font-size:15px;line-height:1.5;margin-top:6px}'
 '.rtt-post.rtt-post.amx-page .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Royal Gorge Route Railroad: Santa Express, fares and the Royal Gorge War'),
             ('"arkansas-missouri"', '"royal-gorge-route"'), ('"amx-1"', '"amx-royalgorge-1"'), ('"ar-springdale"', '"co-royalgorge"'),
             ('"Arkansas & Missouri Railroad"', '"Royal Gorge Route Railroad"'), ('"Springdale"', '"Cañon City"'), ('"Arkansas"', '"Colorado"')]:
    assert a in JS, a
    JS = JS.replace(a, b)

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + cars + trips + fares + year + kids + before + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-colorado"><span aria-hidden="true">&larr;</span> All train museums in Colorado</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'coloring', 'rtt-s1', 'look-inside', 'rtt-mp-rally', 'Bring Rally'] if (w in txt) or (w.startswith('rtt') and w in NEW)])
