# Western Pacific Railroad Museum (Portola): Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Museum Verified, kids mode, own coloring book: the top block (crumb, kids toggle, Rally's Train Explorer, meta, lede,
# certificate, badges, glance, contact, coloring book) is kept verbatim except the book promos and dated lines.
# Video, photo gallery, 'Only here' aside and the Halloween recap gallery lifted whole.
import json, re, html as H
SLUG = 'western-pacific-railroad-museum-portola-california'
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
SITE = 'https://wplives.org/'
MUS = 'https://museum.wplives.org/'
SANTA = SITE + 'news_items/santa_trains_2026.html'
RIDE = '/christmas-train-rides/california/santa-trains-portola'
SQ = 'https://images.squarespace-cdn.com/content/v1/6219161966192064132104f7/'
GAL = SITE + 'gallery/Santa_Trains_2025/'
def fig(src, w, h, alt, cap, credit):
    return f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async"><figcaption>{cap} <span>{credit}</span></figcaption></figure>'

# ---------- top block: verbatim except book promos and dated lines ----------
top = O[:O.index('<div class="rtt-mp-adult"><!-- /rtt-post: flip book')]
k0 = top.index('<div class="kz-rally">'); k1 = top.index('<details class="kz-src">', k0)
card = top[k0:k1]
assert 'I ride a train in my book' in card and 'amazon.com' in card
card2 = re.sub(r'<a class="kz-btn kz-btn--ghost" href="https://www.amazon.com/dp/B0BLJG8VKL"[^>]*>Get the book</a>', '', card)
card2 = one(card2, '<h2 data-say>I ride a train in my book, too!</h2>', '<h2 data-say>Color the Portola engines at home</h2>')
card2 = re.sub(r'<p data-say>In my book, I take my very first train ride[\s\S]*?</p>',
               '<p data-say>The engine steps in Portola were made for grown-up railroaders, so climb up only when the museum says it is OK, with your grown-up right behind you. The museum has its very own coloring book, so print it out and color the big diesels at home.</p>', card2)
card2 = re.sub(r'<img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/v1791839258/Rally_Takes_The_Train_Page_10.png"[^>]*>',
               f'<img src="{SQ}1792547264615-BF18T0MUGJ5YBZJI6WWZ/wprm-santa-train-lights-portola.jpg?format=750w" alt="The museum&#x27;s caboose train covered in holiday lights at night" width="300" height="300" loading="lazy" style="object-fit:cover">', card2)
assert 'amazon' not in card2 and 'my book' not in card2 and 'Page_10' not in card2
top = top[:k0] + card2 + top[k1:]
top = one(top, '<img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/v1791348614/Rally_Takes_The_Train.jpg" alt="Rally Takes the Train book cover: a watercolor corgi peeking from a red train" width="336" height="336" loading="lazy">',
          f'<img src="{SQ}1792547268116-U77WKD1VZKU97BY5MQEU/wprm-wp-165-steam-switcher.jpg?format=750w" alt="Steam switcher Western Pacific 165 with a red caboose in the Portola yard" width="336" height="336" loading="lazy" style="object-fit:cover">')
top = one(top, 'Updated October 19, 2026 &middot; 20 min read', 'Updated December 8, 2026 &middot; 19 min read')
top = one(top, '<li>Santa Trains, Dec 5 to 19, 2026</li>', '<li>Santa Trains Dec 11, 12, 18 and 19</li>')
top = one(top, 'Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.',
          'Hours and prices as the museum posts them, checked again December 8, 2026. The museum is closed for the winter apart from the Santa Trains. Confirm before you go.')
assert 'amazon.com' not in top.lower() and 'rtt-s1' not in top and 'Rally_Takes_The_Train' not in top

# ---------- pieces lifted whole from the original ----------
AD = O[O.index('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">'):]
KIDCTA = re.search(r'<div class="rtt-mp-kidcta">[\s\S]*?</div>', AD).group(0)
VIDEO = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="video">', '</section>')
PH0 = O.index('<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">'); PH1 = O.index('<aside class="rtt-mp-unique', PH0)
PHOTOS = O[PH0:PH1].rstrip()
assert PHOTOS.endswith('</section>'), PHOTOS[-200:]
ONLY = between(O, '<aside class="rtt-mp-unique rtt-rv"', '</aside>').replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
HW0 = O.index('<section class="rtt-mp-sec rtt-rv" aria-labelledby="halloween-2026">'); HW1 = O.index('<section class="rtt-mp-sec rtt-rv" aria-labelledby="events">')
HALLOWEEN = O[HW0:HW1].rstrip()
assert HALLOWEEN.endswith('</section>') and 'rtt-s1' not in HALLOWEEN and 'amazon' not in HALLOWEEN.lower()
near = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
near = re.sub(r'(<h2 id="nearby">)[\s\S]*?(</h2>)', r'\1Other Sierra rail stops for the same weekend\2', near, count=1)
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
assert 'rtt-mp-near' in near
MORE = O[O.index('<div class="rtt-route-more">'):O.index('<details class="rtt-post__box rtt-mu-src">')]
assert 'rtt-mp-claim' in MORE and 'amazon' not in MORE.lower() and 'coloring-pages' not in MORE

# ---------- 1. Christmas ----------
nights = [('11', 'Fri', 'December 11'), ('12', 'Sat', 'December 12'), ('18', 'Fri', 'December 18'), ('19', 'Sat', 'December 19')]
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="wp-xmas-h"><h2 id="wp-xmas-h">Cabooses in lights, paid for by the carload</h2>
<p>For one month the museum wakes up from its winter shutdown and strings lights over a train of cabooses. On a Santa Train night the gates open at 4 pm, the lighted caboose train starts rolling at 5 pm, and the crew keeps it going until every family has had a ride, which the museum says is usually around 8 pm. Between rides there are free homemade cookies, hot cider, coffee and hot chocolate, and Santa and Mrs. Claus are there to meet the children. The museum store stays open and docents walk the shop floor to answer questions about the engines.</p>
<p>The price is the part families in Plumas County talk about. Admission is charged per car, not per person: $20 a carload, or $15 if you hand over four non-perishable canned goods for EPCAN, Portola&rsquo;s food bank. Members of the Feather River Rail Society get in free. You pay when you arrive; the museum does not sell Santa Train tickets ahead of time.</p>
<h3 class="amx-h3">Four Santa nights still to come</h3>
<ul class="amx-nights" role="list">{''.join(f'<li><b>{d}</b><span>{w}</span><em>Gates 4 pm, train from 5 pm</em></li>' for d, w, t in nights)}</ul>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>4</b><span>nights left</span></div><div class="amx-trip__b"><h3>Santa Trains 2026</h3><p class="amx-trip__k">Fridays and Saturdays, December 11, 12, 18 and 19, 4 pm to about 8 pm, weather permitting</p><p>The season opened on Saturday, December 5, with a special day: the West Coast Railroaders Group brought its historic motorcars, the little track inspection cars that ride like go-karts on railroad wheels, and gave rides from 11 am while collecting toys and money for the Plumas County Sheriff&rsquo;s Association Helping Hands program. The four nights left are the classic version, with the lighted cabooses from 5 pm. Keep an eye out for Santasquatch; the museum hints he turns up when you least expect it.</p><p class="amx-trip__fare">$20 per carload &middot; $15 with 4 canned goods for EPCAN &middot; FRRS members free</p><div class="amx-trip__act">{ext(SANTA, "Santa Trains on the museum&rsquo;s site", "amx-btn amx-btn--go")}<a class="amx-link" href="{RIDE}">Our Portola Santa Train page</a></div></div></li>
</ol>
{fig(SQ + "1792547264615-BF18T0MUGJ5YBZJI6WWZ/wprm-santa-train-lights-portola.jpg?format=1500w", 1500, 1125, "The museum&#x27;s caboose train outlined in colored holiday lights after dark at the Portola platform", "The Santa Train lit up beside the Diesel Shop.", "Photo: Feather River Rail Society")}
<h3 class="amx-h3">December in the Sierra</h3>
<p>Portola sits at nearly 4,900 feet, and every Santa night is weather permitting. If snow is falling or the forecast looks doubtful, call the museum at 530-832-4131 before you drive up, and check the live webcam on wplives.org. Dress for standing outside on gravel after dark: boots, hats, gloves and a blanket for the caboose.</p>
{fig(GAL + "251213000000_Michael_Clawson_Santa_Train_05.jpg", 3000, 1688, "Santa and Mrs. Claus waving beside a Western Pacific hopper car at a crossing on the museum grounds", "Santa and Mrs. Claus on the museum grounds, Santa Trains 2025.", "Photo: Michael Clawson, Feather River Rail Society")}
<h3 class="amx-h3">If you cannot make a Portola night</h3>
<ul class="amx-dos" role="list"><li><b>Santa Train at the Nevada State Railroad Museum, Carson City, about 60 miles.</b> Weekend trains every 30 minutes from 10 am to 3 pm, December 12 and 13 and 19 and 20, 2026. <a class="amx-link" href="/christmas-train-rides/nevada/santa-train-carson-city">Carson City Santa Train</a></li><li><b>Virginia &amp; Truckee Train-O-Lights, Virginia City, about 56 miles.</b> Friday and Saturday evening trains through December 19. <a class="amx-link" href="/christmas-train-rides/nevada/electric-holiday-train-o-lights-virginia-city">Virginia City holiday train</a></li><li><b>THE POLAR EXPRESS in Old Sacramento, about 3 hours.</b> Through December 21, 2026. <a class="amx-link" href="/christmas-train-rides/california/polar-express-train-ride-sacramento">Sacramento dates and tickets</a></li><li><b>Next December in Portola.</b> The 2027 Santa Train dates are not posted yet. {al("santa-2027", "Email me when they are")}</li></ul>
<p class="amx-note">Dates, hours, prices and the December 5 motorcar day from the museum&rsquo;s Santa Trains 2026 page (updated November 18, 2026). Checked December 8, 2026. Nearby rides from our own Christmas train pages.</p></section>
'''

# ---------- 2. Story ----------
ledger = [('1919', 'ALCO&rsquo;s Schenectady Works builds 0-6-0 No. 165 for the United Verde Copper Company in Jerome, Arizona. The Western Pacific buys it in 1927.'),
          ('1954', 'The WP opens its Portola diesel shop, 16,000 square feet. It stays in railroad use until 1974.'),
          ('1957', 'WP 165 is retired after working yards from Stockton and Sacramento to Portola. Years on display in San Leandro and at the Alameda County Fairgrounds follow.'),
          ('1976', 'WP engineer Norman Holmes and friends finish the Feather River &amp; Western, a small line on his Portola property, in time for the Bicentennial.'),
          ('1982', 'In December the Western Pacific is approved for merger into the Union Pacific.'),
          ('1983', 'Union Pacific donates F7 No. 921 to the City of Portola. Holmes rallies his volunteers again and the Feather River Rail Society is founded, leasing the empty diesel shop.'),
          ('1984', 'In September members pose with No. 921, their first acquisition, inside the shop.'),
          ('2006', 'On January 1 the Portola Railroad Museum becomes the Western Pacific Railroad Museum. On March 1, WP 165 comes home on a flatcar, the first WP steam in Plumas County in nearly 50 years.'),
          ('2022', 'May 15: WP 165 makes its first public runs after restoration.'),
          ('2026', 'Union Pacific Big Boy 4014 returns to Portola in April. On September 7, Labor Day, GP7 No. 707 goes back into passenger service.')]
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="wp-story-h"><h2 id="wp-story-h">The last transcontinental keeps its own shop</h2>
<p>Most railroad museums collect a little of everything. This one set out to save one railroad, and it did it inside that railroad&rsquo;s own building. The Western Pacific was the last of the transcontinental lines to be built, running from Oakland over the Sierra through the Feather River Canyon to Salt Lake City, and it had a reputation as a frugal, inventive company. It was early to diesel power and turbocharging, centralized traffic control, roller bearing freight cars, computers and concrete ties. In December 1982 it was approved for merger into the Union Pacific, and the WP name was gone.</p>
<p>The people who kept it alive were already in Portola. In the mid 1970s a WP engineer named Norman Holmes had gathered co-workers and rail fans to build a short line on his own property, with a tiny gas mechanical switcher, a couple of freight cars and an old wooden WP caboose. They called it the Feather River &amp; Western, finished it for the 1976 Bicentennial, and used it for barbecues, stories and running trains. When the merger came, Union Pacific gave F7 No. 921 to the City of Portola in 1983, Holmes called his volunteers together again, and the Feather River Rail Society was born with a lease on the empty WP diesel shop.</p>
<p>That shop is still the heart of the museum: 16,000 square feet, built in 1954 and used by the WP until 1974, on a site of about 37 acres with two and a half miles of track. It was known as the Portola Railroad Museum until January 1, 2006. By the late 1990s the volunteers had pulled together one of the leading collections devoted to a single railroad family, more than 30 locomotives and 128 pieces of rolling stock, and today the roster counts 159 pieces in all, alongside WP corporate records, photographs and films.</p>
{fig(SQ + "1792547268116-U77WKD1VZKU97BY5MQEU/wprm-wp-165-steam-switcher.jpg?format=1500w", 1500, 789, "Black 0-6-0 steam switcher Western Pacific 165 under steam with a red caboose, pines behind", "WP 165, built in 1919, back under steam in Portola.", "Photo: Feather River Rail Society")}
<h3 class="amx-h3">A Western Pacific ledger</h3>
<ul class="amx-time" role="list">{''.join(f'<li><b>{y}</b><span>{t}</span></li>' for y, t in ledger)}</ul>
<h3 class="amx-h3">The paper railroad</h3>
<p>Behind the shop floor the society keeps one of North America&rsquo;s largest archives about a single railroad family, including Western Pacific and California Zephyr records. Some of it is open to anyone online: the WP employee magazines, <i>The Headlight</i> from 1941 into 1949 and <i>Mileposts</i> from 1949 to 1983, and Sacramento Northern Online, a deep history of the WP&rsquo;s electric interurban subsidiary. {ext(SITE + "archives.html", "Historical and archive department")}</p>
</section>
'''

roster = [('UP 6946', 'DDA40X Centennial', 'The largest diesel locomotive ever built, more than 98 feet long. You can sit in the engineer&rsquo;s seat.'),
          ('WP 805-A', 'The Belle of the fleet', 'Built to pull the California Zephyr, and the last operating locomotive built for that train.'),
          ('WP 2001', 'First of its kind', 'The first turbocharged locomotive in America.'),
          ('WP 921', 'Where it started', 'The F7 that Union Pacific donated in 1983, the society&rsquo;s first acquisition.'),
          ('WP 501', 'The first WP diesel', 'A 1939 EMC SW-1, now under restoration.'),
          ('WP 165', 'Steam at home', 'A 1919 ALCO 0-6-0, one of only five surviving WP steam engines.'),
          ('CCT 24', 'The Little Red Caboose', 'A 1927 steel cupola caboose from the Central California Traction, under restoration.'),
          ('Red Cross car', 'Blood on the rails', 'A WP passenger car that collected blood for the Red Cross in wartime, the Military Blood Procurement Car.')]
see = f'''<section class="rtt-mp-sec amx" id="collection" aria-labelledby="wp-see-h"><h2 id="wp-see-h">A roster built to be climbed</h2>
<p>You will rarely see a no climbing sign here. The volunteers lay the grounds out like a working 1950s railyard and expect you to get into the cabs; the museum manager likes to say that if you leave with clean hands, you have not seen enough. The collection is one of the largest museum collections of diesel locomotives in the country, with a 200-ton rail crane and one of the biggest caboose collections around. Buy admission wristbands in the museum store at the Diesel Shop entrance, then use your phone as a guide with the museum&rsquo;s web tour or its original audio tour book.</p>
<dl class="amx-roster">{''.join(f'<div><dt><b>{a}</b><span>{b}</span></dt><dd>{c}</dd></div>' for a, b, c in roster)}</dl>
<p>The summer caboose train usually runs with Union Pacific 24592, a CA-13 bay window caboose, Missouri Pacific 13878 and Union Pacific cupola cabooses 25283 and 25732, boarding from the passenger platform on track 3 beside the Diesel Shop. {ext("https://tour.wplives.org", "Museum web tour")} {ext(SITE + "collection.html", "Full rolling stock list")}</p>
{ONLY}
</section>
'''

ral = f'''<section class="rtt-mp-sec amx" id="ral" aria-labelledby="wp-ral-h"><h2 id="wp-ral-h">Rent the throttle by the hour</h2>
<p>Run-A-Locomotive is what people drive across the country for. You rent a vintage diesel, a private instructor climbs in with you, and you run it yourself on museum track. No experience is needed. The money goes into restoring the historic equipment.</p>
<dl class="amx-roster"><div><dt><b>WP 707</b><span>$500 an hour, members $400</span></dt><dd>An EMD GP7 road freight engine of about 126 tons with seats for 3, back in passenger service since September 7, 2026.</dd></div><div><dt><b>WP 1503</b><span>$500 an hour, members $400</span></dt><dd>A 134-ton EMD SW1500 switcher with seats for 2.</dd></div></dl>
<ul class="amx-dos" role="list"><li><b>Bring a group.</b> Up to 6 friends and family can share a session, as many in the cab at once as the engine has seats. Everyone gets a certificate suitable for framing.</li><li><b>Admission is included.</b> Each participant gets same-day museum admission, plus free caboose rides on a train day.</li><li><b>Under 18 at the controls?</b> An adult has to come along and sign a release of liability.</li><li><b>Book ahead.</b> Rentals run by appointment from mid-spring to mid-October, weather permitting. A 50 percent deposit holds the date, summer slots fill fast, so aim for two weeks out; the museum needs at least 24 hours to line up an instructor and takes walk-ins only if the schedule allows.</li><li><b>Changing plans.</b> You can reschedule up to 48 hours before your slot. Deposits and payments are not refunded unless the museum has to cancel for weather, equipment or staffing.</li><li><b>As a gift.</b> Gift certificates are sold through the WP online store. For rental questions call 530-832-4532.</li></ul>
<p class="amx-note">A third rental engine, Quincy Railroad TR6 No. 1100, has been out of service since October 5, 2025. Rates and rules from the museum&rsquo;s Run-A-Locomotive page, checked December 8, 2026. {ext(MUS + "ral/", "Run-A-Locomotive details")}</p></section>
'''

# ---------- 3. Booking: the rest of the year ----------
trips = f'''<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="wp-rides-h"><h2 id="wp-rides-h">Summer weekends behind a caboose</h2>
<p>When the museum is open, a visit is admission plus as many rides as you like. Buy wristbands and ride tickets together in the museum store.</p>
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>6</b><span>trains a day</span></div><div class="amx-trip__b"><h3>The caboose train</h3><p class="amx-trip__k">Weekends from Memorial Day to Labor Day, plus both holiday Mondays: 11:00, 11:30, noon, 1:00, 1:30 and 2:00</p><p>A loop of about a mile around the grounds, roughly 10 minutes, riding in cabooses the way a brakeman would. One ride ticket is good all day.</p><p class="amx-trip__fare">Adults $5 &middot; youth 5 to 18 $4 &middot; 4 and under free &middot; family pass $14</p><div class="amx-trip__act">{ext(MUS + "Train%20Rides/", "Train ride page")}{al("caboose-2027", "Alert me for summer 2027")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>1</b><span>cab ride</span></div><div class="amx-trip__b"><h3>Locomotive cab ride</h3><p class="amx-trip__k">On train days, for riders 4 and up</p><p>One trip in the cab with the engineer. Riders stay seated while the locomotive moves and hand the engineer a signed release before departure.</p><p class="amx-trip__fare">Adults $20 &middot; youth $12 &middot; member discount</p></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>2</b><span>October weekends</span></div><div class="amx-trip__b"><h3>Pumpkin Patch Express and Super Spooky Night Trains</h3><p class="amx-trip__k">In 2026: October 17 and 18 and 24 and 25</p><p>Hourly trains to the Pumpkin Patch in the afternoon and caboose trains after dark, priced by the carload like Christmas. The recap and photos are just below.</p><div class="amx-trip__act">{al("pumpkin-2027", "Alert me for October 2027")}</div></div></li>
</ol>
<h3 class="amx-h3">Museum admission</h3>
<ul class="amx-age" role="list"><li><b>Admission</b><span>Adults $10, youth 5 to 18 $6, seniors and active military $8, 4 and under free, family pass $25.</span></li><li><b>Caboose rides</b><span>Adults $5, youth $4, 4 and under free, family pass $14, ride all day.</span></li><li><b>Cab ride</b><span>Adults $20, youth $12, one trip with the engineer.</span></li></ul>
<p class="amx-note">The family pass covers 2 adults and their related children 18 and under. FRRS members get admission and train rides free. Fares from the museum&rsquo;s Visit Us and Train Rides pages, checked December 8, 2026.</p>
</section>
'''

ycal = [('January to April', 'Closed to the public; crews train in spring'), ('May', 'Museum reopens; caboose trains from Memorial Day weekend'),
        ('June', 'Open Cab Day'), ('July and August', 'Caboose trains every weekend, Run-A-Locomotive by appointment'),
        ('September', 'Western Pacific Celebration; last caboose trains on Labor Day'), ('October', 'WP Historical Convention early in the month, then the Pumpkin Patch Express'),
        ('December', 'Santa Trains on Friday and Saturday nights')]
opts = [('santa-2027', 'Santa Trains 2027', True), ('caboose-2027', 'Summer caboose trains', False), ('pumpkin-2027', 'Pumpkin Patch Express', False), ('ral-2027', 'Run-A-Locomotive season', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="wp-year-h"><h2 id="wp-year-h">From Open Cab Day to the final Santa night</h2>
<p>The museum keeps a days and hours calendar on wplives.org and posts events on Facebook. In a normal year it opens in May with Friday noon to 4 pm and weekend 10 am to 5 pm hours (Thursdays too in summer) and closes in early October.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="wp-alert-h"><h3 id="wp-alert-h">Know when Portola posts its dates</h3><p>The museum announces each season a few weeks ahead. Tick what you would come for and we will send one short email when the dates go up.</p>
<fieldset><legend class="rtt-sr">Dates to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Email me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This note comes from Rally Takes the Train, a family train guide, not from the Feather River Rail Society. Leave the list with one click. <a href="/privacy">Our email privacy page</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go, people, share ----------
kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="wp-kids-h"><h2 id="wp-kids-h">Which Portola visit fits which kid</h2>
<ul class="amx-age" role="list"><li><b>Under 5</b><span>Free admission and free caboose rides. A Santa night is perfect: one lighted ride, cookies, Santa, home to bed.</span></li><li><b>5 to 8</b><span>A summer weekend. They can climb into the cab of the giant UP 6946, then ride the caboose train again and again on one all-day ticket.</span></li><li><b>9 to 12</b><span>Add a locomotive cab ride with the engineer, or come for Open Cab Day. Scouts can work on the Railroading merit badge, with a scavenger hunt on the grounds.</span></li><li><b>Teens</b><span>Run-A-Locomotive with a parent signing the release, or join a train crew: training starts at 16 with parental consent.</span></li></ul>
<p>This is a working railyard. Trains may move at any time, on any track, in either direction, so keep little ones close and hold hands around the rails. Leashed, friendly dogs are welcome on the grounds. Plan on two to three hours in summer; a Santa night takes as long as the cookie line.</p></section>
'''
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=700%20Western%20Pacific%20Way%2C%20Portola%2C%20CA%2096122'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="wp-before-h"><h2 id="wp-before-h">Up Highway 70 to Western Pacific Way</h2>
<div class="amx-depots"><div><h3>The museum</h3><p>700 Western Pacific Way, Portola, CA 96122, just west of Old Town Portola. From Highway 70 cross the Gulling Street bridge, then follow Commercial Street, Pacific Street and Western Pacific Way and park on the museum grounds.</p>{ext(MAP, "Directions")}</div><div><h3>How far it is</h3><p>About an hour from Reno, Lake Tahoe, Truckee and Carson City, a scenic 3 hours from Sacramento and about 4 and a half hours from the San Francisco Bay Area. Plenty of families make a weekend of it.</p>{ext(SITE + "webcam.html", "Live webcams")}</div></div>
<ul class="amx-dos" role="list"><li><b>Call if the weather turns.</b> October and December events and Run-A-Locomotive are weather permitting: 530-832-4131.</li><li><b>Bring four cans.</b> Four non-perishable canned goods for EPCAN take $5 off a Pumpkin or Santa Train carload.</li><li><b>Wear closed-toe shoes.</b> Expect gravel, ladders and cab steps, and clothes that can get a little grease on them. In summer add a hat and sunscreen.</li><li><b>Start at the store.</b> Wristbands and ride tickets are sold in the museum store at the Diesel Shop entrance.</li><li><b>Questions by email.</b> info@wplives.org reaches the museum; the full contact list is in the panel near the top of this page.</li></ul>
</section>
'''
people = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="wp-people-h"><h2 id="wp-people-h">The crews of the Feather River Rail Society</h2>
<p>The Feather River Rail Society owns and runs the museum. It is a California 501(c)(3) nonprofit founded in 1983 (EIN 68-0002774) and takes no taxpayer money, living on admissions, locomotive rentals, store sales, memberships and donations. Every crew member is a volunteer: they restore equipment, run the trains, sort the archives and keep the grounds. Members get free admission and train rides and the <i>Train Sheet</i> newsletter, and working volunteers can sleep on site in Edenwold, a 1954 Pullman Standard sleeping car. New members are welcome in the Operating, Mechanical, Historical and Archive, and Restoration departments with no experience needed; train crew attend a rules class and pass a written exam every season.</p>
<div class="amx-trip__act">{ext("https://www.wplives.org/membership.html", "Join the society")}{ext("https://www.wplives.org/donate.html", "Donate")}{ext(SITE + "subscribe.html", "WPRM News by email")}</div></section>
'''
share = f'''<aside class="amx amx-share" aria-labelledby="wp-share-h" data-ke-skip><img src="{SQ}1792547264615-BF18T0MUGJ5YBZJI6WWZ/wprm-santa-train-lights-portola.jpg?format=750w" alt="" width="750" height="562" loading="lazy" decoding="async"><div><h2 id="wp-share-h">Planning a Portola run with friends?</h2><p>One link with the Santa nights, the carload price and the way to Western Pacific Way.</p><div class="amx-share__b"><button type="button" class="amx-chip amx-chip--go" data-amx-share="native">Share</button><button type="button" class="amx-chip" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

srcs = [('https://www.wplives.org/', 'Western Pacific Railroad Museum official website'), (SANTA, 'Santa Trains 2026 (museum page)'),
        (SITE + 'museum_days_and_hours.html', 'Museum days and hours 2026'), (MUS + 'Visit%20Us/', 'Visit Us: admission'), (MUS + 'Train%20Rides/', 'Train rides and caboose train timetable'),
        (MUS + 'ral/', 'Run-A-Locomotive'), (SITE + 'collection.html', 'Museum rolling stock'), (SITE + 'frrs.html', 'Feather River Rail Society'),
        ('https://www.facebook.com/Western-Pacific-Railroad-Museum-Steam-Program-169224687334', 'Western Pacific Railroad Museum on Facebook'),
        ('https://www.instagram.com/westernpacificlives', 'Western Pacific Railroad Museum on Instagram')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">{t}{NT}</a></li>' for h, t in srcs)
       + '</ul><p>Santa Train dates and prices, admission, ride fares, the caboose timetable and Run-A-Locomotive rules come from the museum&rsquo;s own pages, checked December 8, 2026. The history and collection details come from our earlier guide, which the Western Pacific Railroad Museum team reviewed and approved on October 20, 2026.</p></details>')

FAQ = [
("Is there a Santa Train in Portola this year?", "Yes. The Western Pacific Railroad Museum runs its Santa Trains on Friday December 11, Saturday December 12, Friday December 18 and Saturday December 19, 2026. Gates open at 4 pm and the lighted caboose train runs from 5 pm until everyone has had a ride, usually about 8 pm, weather permitting."),
("How much is the Portola Santa Train?", "Admission is by the carload: $20 per car, or $15 if you bring 4 non-perishable canned goods for EPCAN, Portola's food bank. Feather River Rail Society members get in free. Cookies, cider, coffee and hot chocolate are free."),
("Do I need tickets in advance for the Portola Christmas train?", "No. The museum charges admission per carload when you arrive and does not sell Santa Train tickets ahead of time. If the weather looks doubtful, call 530-832-4131 before you drive up."),
("Is the Western Pacific Railroad Museum open in winter?", "Only for special events. The museum closes for the winter after early October, opens for the Santa Trains in December, and is closed to the public in January. Regular hours return in May."),
("How much is admission to the Portola train museum?", "Adults $10, youth 5 to 18 $6, seniors and active military $8, children 4 and under free, and a $25 family pass for 2 adults and their related children 18 and under. FRRS members get in free."),
("Can you ride a train at the Western Pacific Railroad Museum?", "Yes. On weekends from Memorial Day to Labor Day a caboose train makes a loop of about a mile around the grounds at 11:00, 11:30, noon, 1:00, 1:30 and 2:00. Rides are $5 for adults, $4 for youth, free for 4 and under, or $14 for a family, and one ticket is good all day."),
("Can you drive a locomotive in Portola?", "Yes. Run-A-Locomotive lets anyone rent a vintage diesel and run it on museum track with a private instructor, with no experience needed. GP7 No. 707 and SW1500 No. 1503 rent for $500 an hour, or $400 for members, including same-day admission, by appointment from mid-spring to mid-October."),
("Can kids run the locomotive on Run-A-Locomotive?", "Drivers under 18 must be accompanied by an adult and have a signed release of liability. Up to 6 people can share a session, and each gets a certificate."),
("What is the biggest locomotive at the Portola train museum?", "Union Pacific 6946, a DDA40X Centennial and the largest diesel locomotive ever built at more than 98 feet long. Visitors can sit in its engineer's seat."),
("What is Western Pacific 165?", "An 0-6-0 steam switcher built by ALCO in November 1919 for the United Verde Copper Company in Jerome, Arizona, bought by the Western Pacific in 1927 and retired in 1957. It came home to Portola on March 1, 2006 and made its first public runs after restoration on May 15, 2022."),
("What happened to the Western Pacific Railroad?", "The WP, the last transcontinental railroad built, was approved for merger into the Union Pacific in December 1982. In 1983 Union Pacific donated F7 No. 921 to Portola and the Feather River Rail Society formed to save the railroad's history in its old diesel shop."),
("Is the Feather River Rail Society the same as the Portola railroad museum?", "Yes. The Feather River Rail Society, a 501(c)(3) nonprofit founded in 1983, owns and operates the museum. It was called the Portola Railroad Museum until January 1, 2006, when it became the Western Pacific Railroad Museum."),
("Does the Portola museum have a pumpkin train?", "Yes, in October. In 2026 the Pumpkin Patch Express ran October 17 and 18 and 24 and 25, with hourly trains from 1 pm to 5 pm and Super Spooky Night Trains from 7 pm to 9 pm, at $20 a carload or $15 with 4 canned goods."),
("Is the Western Pacific Railroad Museum good for kids?", "Very. Kids can climb into real locomotive cabs, ride the caboose train all day on one ticket, and children 4 and under get in and ride free. Wear closed-toe shoes and keep little ones close, because trains can move on any track at any time."),
("Are dogs allowed at the Western Pacific Railroad Museum?", "Leashed, friendly dogs are welcome on the museum grounds."),
("Where is the Western Pacific Railroad Museum?", "At 700 Western Pacific Way, Portola, CA 96122, just west of Old Town Portola, about an hour from Reno, Lake Tahoe and Truckee. From Highway 70 cross the Gulling Street bridge and follow Commercial Street and Pacific Street to Western Pacific Way."),
("What other train museums are near Portola?", "The Truckee Railroad Museum and the Truckee Donner Railroad Society are about 36 miles away, the Nevada County Narrow Gauge Railroad Museum about 48 miles, the Virginia & Truckee Railroad about 56 miles and the Nevada State Railroad Museum in Carson City about 59 miles."),
("How can I volunteer at the Western Pacific Railroad Museum?", "Join the Feather River Rail Society and pick a department: Operating, Mechanical, Historical and Archive, or Restoration. No experience is needed, and train crew training starts at age 16 with parental consent."),
]
esc = lambda s: s.replace('&', '&amp;').replace("'", '&#x27;')
faq = (f'<h2 id="faq">Western Pacific Railroad Museum: <em>{len(FAQ)} questions before Portola</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Santa Trains 2026'), ('story', 'How the WP was saved'), ('collection', 'The engines'), ('ral', 'Run-A-Locomotive'),
    ('video', 'Video'), ('photos', 'Photos'), ('rides', 'Rides and fares'), ('halloween-2026', 'Halloween 2026 recap'), ('year', 'The year and date alerts'),
    ('kids', 'Which visit for which kid'), ('before', 'Getting there'), ('people', 'The volunteers'), ('nearby', 'Nearby rail stops'), ('faq', 'Questions families ask')]) + '</ol></nav>'
assert 'id="video"' in VIDEO and 'id="photos"' in PHOTOS and 'id="halloween-2026"' in HALLOWEEN

# ---------- JSON-LD ----------
OLD_LD = re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O)
ld = json.loads(OLD_LD.group(1))
ld['@graph'] = [n for n in ld['@graph'] if n.get('@type') != 'Event']
ST = {"@type": "Place", "name": "Western Pacific Railroad Museum", "address": {"@type": "PostalAddress", "streetAddress": "700 Western Pacific Way", "addressLocality": "Portola", "addressRegion": "CA", "postalCode": "96122", "addressCountry": "US"}}
def off(p, name, url, av='InStock'): return {"@type": "Offer", "name": name, "price": p, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/" + av}
prov = {"@id": U + "#operator"}
has_op = any(n.get('@id') == U + '#operator' for n in ld['@graph'])
trips_ld = [
 {"@type": "TouristTrip", "@id": U + "#trip-santa-trains", "name": "Santa Trains 2026 at the Western Pacific Railroad Museum", "description": "Lighted caboose train rides with Santa and Mrs. Claus and free cookies, cider, coffee and hot chocolate. December 5, 11, 12, 18 and 19, 2026; gates 4 pm, trains from 5 pm until about 8 pm, weather permitting. Admission per carload, paid on arrival.", "touristType": ["Families", "Children"], "itinerary": ST,
  "offers": [off(20, "Per carload", SANTA), off(15, "Per carload with 4 canned goods for EPCAN", SANTA), off(0, "Feather River Rail Society members", SANTA)]},
 {"@type": "TouristTrip", "@id": U + "#trip-caboose-train", "name": "Summer caboose train", "description": "About a mile and 10 minutes around the museum grounds, weekends Memorial Day to Labor Day at 11:00, 11:30, 12:00, 1:00, 1:30 and 2:00; ride ticket good all day.", "touristType": ["Families", "Railfans"], "itinerary": ST,
  "offers": [off(5, "Adult ride", MUS + "Train%20Rides/"), off(4, "Youth 5 to 18 ride", MUS + "Train%20Rides/"), off(14, "Family ride pass", MUS + "Train%20Rides/")]},
 {"@type": "TouristTrip", "@id": U + "#trip-run-a-locomotive", "name": "Run-A-Locomotive", "description": "Rent a vintage diesel (WP GP7 707 or WP SW1500 1503) and run it on museum track with a private instructor; up to 6 participants; mid-spring to mid-October by appointment.", "touristType": ["Railfans", "Adults"], "itinerary": ST,
  "offers": [off(500, "One hour, retail", MUS + "ral/"), off(400, "One hour, FRRS member", MUS + "ral/")]}]
if has_op:
    for t in trips_ld: t['provider'] = prov
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'Museum' in ts or 'TouristAttraction' in ts:
        n['telephone'] = "+1-530-832-4131"; n['priceRange'] = "Admission $10 adults; Santa Trains $20 per carload"
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Friday", "https://schema.org/Saturday"], "opens": "16:00", "closes": "20:00", "validFrom": "2026-12-11", "validThrough": "2026-12-19", "description": "Santa Trains on December 11, 12, 18 and 19, 2026 only; weather permitting"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": "https://schema.org/Friday", "opens": "12:00", "closes": "16:00", "description": "Regular season, May to early October"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Saturday", "https://schema.org/Sunday"], "opens": "10:00", "closes": "17:00", "description": "Regular season, May to early October"}]
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": "Admission", "value": "Adults $10, youth 5 to 18 $6, seniors and active military $8, 4 and under free, family pass $25"},
                                   {"@type": "PropertyValue", "name": "Caboose train rides", "value": "Adults $5, youth $4, 4 and under free, family $14, all-day riding"},
                                   {"@type": "PropertyValue", "name": "Santa Trains 2026", "value": "$20 per carload, $15 with 4 canned goods for EPCAN, FRRS members free"},
                                   {"@type": "PropertyValue", "name": "Run-A-Locomotive", "value": "$500 per hour, $400 for members"}]
    if 'WebPage' in ts: n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
    if 'BlogPosting' in ts: n['dateModified'] = '2026-12-08T08:00:00-08:00'
    if 'FAQPage' in ts: n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": q, "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": a}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += trips_ld
assert not any(n.get('@type') == 'Event' for n in ld['@graph'])
assert any('FAQPage' in (n.get('@type') if isinstance(n.get('@type'), list) else [n.get('@type')]) for n in ld['@graph'])
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'
XL = O[OLD_LD.end():]

# ---------- CSS / JS from A&M ----------
FONT = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..100,600..800&amp;display=swap">'
CSS = between(AMB, '<style id="amx-css">', '</style>')
REP = between(AM, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
REP = '\n'.join(l for l in REP.split('\n') if not any(k in l for k in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'rtt-free', 'rtt-book')))
JS = between(AM, '<script id="amx-js">', '</script>')
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
              'NAMES={"santa-2027":"Santa Trains 2027","caboose-2027":"Summer caboose trains 2027","pumpkin-2027":"Pumpkin Patch Express 2027","ral-2027":"Run-A-Locomotive 2027"}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Western Pacific Railroad Museum: Santa Trains, caboose rides and Run-A-Locomotive in Portola"'),
             ('"arkansas-missouri"', '"western-pacific-portola"'), ('"amx-1"', '"amx-wprm-1"'), ('"ar-springdale"', '"ca-portola"'),
             ('"Arkansas & Missouri Railroad"', '"Western Pacific Railroad Museum"'), ('"Springdale"', '"Portola"'), ('"Arkansas"', '"California"'),
             ('"Pick at least one trip."', '"Tick at least one box."'),
             ('"The trips, cars and fares for the A&M train: "', '"Santa Train nights and summer rides at the Western Pacific Railroad Museum: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-wprm">
.rtt-post.rtt-post .amx ul.amx-time{list-style:none!important;margin:18px 0 8px!important;padding:0!important;border-left:4px solid var(--red)}
.rtt-post.rtt-post .amx .amx-time>li{display:grid;grid-template-columns:64px minmax(0,1fr);gap:0 14px;margin:0!important;padding:9px 0 9px 16px!important;border-bottom:1px solid var(--rule)}
.rtt-post.rtt-post .amx .amx-time>li::before,.rtt-post.rtt-post .amx .amx-time>li::marker,.rtt-post.rtt-post .amx .amx-nights>li::before,.rtt-post.rtt-post .amx .amx-nights>li::marker{content:none!important;display:none!important}
.amx-time b{font:800 23px/1.05 "Archivo",sans-serif!important;font-stretch:66%!important;color:var(--red);font-variant-numeric:tabular-nums}
.amx-time span{font-size:15.5px;line-height:1.5}
.rtt-post.rtt-post .amx ul.amx-nights{list-style:none!important;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0 18px!important;padding:0!important}
.rtt-post.rtt-post .amx .amx-nights>li{margin:0!important;padding:12px 10px!important;background:var(--pine);color:#f8f4ee;border-radius:10px;text-align:center;display:flex;flex-direction:column;gap:2px}
.amx-nights b{font:800 40px/1 "Archivo",sans-serif!important;font-stretch:66%!important;color:#f3d48a}
.rtt-post.rtt-post .amx .amx-nights>li>span{font:700 13px/1.2 "Archivo",sans-serif!important;letter-spacing:.08em;text-transform:uppercase;color:#f8f4ee!important}
.rtt-post.rtt-post .amx .amx-nights>li>em{font-style:normal;font-size:13px;line-height:1.35;color:#e9dfcf!important}
@media (max-width:620px){.rtt-post.rtt-post .amx ul.amx-nights{grid-template-columns:repeat(2,minmax(0,1fr))}}
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
#people .amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.amx-dos .amx-link,.amx-dos .amx-btn{margin-top:8px}
.rtt-post.rtt-post .amx-only{margin:22px 0 0}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult amx-page">\n' + toc + KIDCTA + '\n' + xmas + story + see + ral + VIDEO + PHOTOS + trips + HALLOWEEN + year + kids + before + people + near + share
       + MORE + src + faq
       + '\n\n<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-california"><span aria-hidden="true">&larr;</span> All train museums in California</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book', 'Bring Rally']:
    assert bad not in NEW.replace(LD, ''), bad
mine = xmas + story + see + ral + trips + year + kids + before + people + share + src + faq
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', mine)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
open(W + 'body.html', 'w').write(NEW)
allv = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
print('words', len(allv.split()), 'bytes', len(NEW), 'faq', len(FAQ))
