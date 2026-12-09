# Tennessee Central Railway Museum (Nashville TN): Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Not Museum Verified, no kids mode, no custom coloring book: flip book, Bring Rally along, Amazon card and the generic
# coloring pages box are dropped. Kept: crumb, meta, badges, highlights, glance, contact, passport row, don't miss,
# only here, photo gallery (verbatim with lightbox), volunteers text, nearby, more for train families, claim box, sources,
# cross-links, and every fact from the old story, seats, see, kids, events and plan sections.
import json, re, html as H
SLUG = 'tennessee-central-railway-museum-nashville'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
O = open(W + 'orig.html').read()
AM = open('/tmp/am_repair.html').read()

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]
def one(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:80]); return s.replace(old, new)

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
SITE = 'https://www.tcry.org/'
ETIX = 'https://www.etix.com/ticket/v/16708/tennessee-central-railway-museum'
SQ = 'https://images.squarespace-cdn.com/content/v1/5e704e9d9fc3e82f87aba533/'
def photo(src, w, h, alt, cap, credit='Tennessee Central Railway Museum'):
    return (f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')
P_DOME = SQ + '30dee152-95e1-446a-ace9-7bd910d2a2a8/north-pole-express_51711448992_o.jpg'
P_COACH = SQ + 'c33bc602-aca2-415c-85bf-43a31e374668/north-pole-express_51711449877_o.jpg'
P_SHOP = SQ + '5ce6e55c-accd-471a-b717-a1d5f841c00c/IMG_1066.jpg'
P_CAB = SQ + 'e09c3615-4d6a-4842-a4e2-bec18c0621c5/IMG_5005.jpg'
P_BAR = SQ + '0f695ab6-9d9f-455e-a7e2-8ef9659b0d8e/Joey.jpg'
XPAGE = '/christmas-train-rides/tennessee/santa-express-nashville'
FLY = SITE + 's/Flyer-for-Santa-Trains-2026.pdf'

# ---------- pieces kept from the original ----------
badges = between(O, '<p class="rtt-mu-badges">', '</p>')
hl = between(O, '<ul class="rtt-mp-hl"', '</ul>')
glance = between(O, '<div class="rtt-route-facts rtt-mp-glance">', '</dl>')
contact = between(O, '<div class="rtt-mp-contact" id="contact">', '</div></div></div>')[:-len('</div></div>')]
prow = between(O, '<p class="rtt-mp-row">', '</span></span></p>')
dm = between(O, '<div class="rtt-mp-dm">', '</ol></div>')
only = between(O, '<aside class="rtt-mp-unique rtt-rv"', '</aside>')
gal = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">', '</script></section>')
more = between(O, '<div class="rtt-route-more">', '</ul></div>')
claim = between(O, '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', '</p></div>')
near = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
people_old = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="people">', '</section>')
XL = O[O.index('<!-- rtt-crosslinks -->'):]
for piece in (hl, glance, contact, dm, only, gal, more, claim, near):
    assert 'coloring' not in piece.lower() and 'amazon' not in piece.lower()

badges = one(badges, 'Santa Express Saturdays, November 28 to December 19, 2026; hobby shop open Saturdays 10 am to 2 pm',
             'Santa Express 2026 sold out; 2027 excursions start February 13; hobby shop open Saturdays 10 am to 2 pm')
glance = re.sub(r'(<dt>Admission</dt><dd>)[^<]*(</dd>)', r'\1No admission charge to visit the hobby shop. Train fares vary by trip: the 2026 Santa Express flyer lists $70 coach and dining car seats, $38 for children under 12 and $120 dome seats, plus a convenience fee ($75.60, $42.64 and up to $127.10 with fees at checkout)\2', glance)
glance = re.sub(r'(<dt>Seasonal events</dt><dd>)[^<]*(</dd>)', r'\1Santa Express (Saturdays, November 28 to December 19, 2026, sold out), Fall Open House (held November 7, 2026), DelMonaco Valentine&rsquo;s Wine Train, Heroes and Villains Super Train, Murder, Mystery and Market, Easter Bunny Express, Spring Mile Long Yard Sale Train, Ice Cream Express, Train Robbery Express, Fall Foliage trips, Mardi Gras train, wine tasting trains (21 and up)\2', glance)
glance = re.sub(r'(<dt>Plan for</dt><dd>)[^<]*(</dd>)', r'\1About 2 hours for the Santa Express with boarding (the ride is 1.5 hours); 7 to 8 hours for a Watertown day with boarding at 9 am\2', glance)
glance = glance.replace('<dt>Best for</dt>', '<dt>Accessibility</dt><dd>Boarding is up five steps into each car, and the train is over 1,000 feet long. Riders in wheelchairs or needing help should email tickets@tcry.org before buying. Restrooms on several cars; every car has heat and air</dd><dt>Best for</dt>')
assert '$120' in glance and 'five steps' in glance and 'sold out' in glance
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
intro_old = near[near.index('<p>'):near.index('</p>') + 4]
near = one(near, intro_old, '<p>Nashville sits in the middle of a ring of small railroad museums, most of them a pleasant hour or two up the interstates. The <a href="/museums/historic-railpark-and-train-museum-bowling-green-kentucky">Historic RailPark &amp; Train Museum</a> in Bowling Green is about 61 miles north; the <a href="/museums/cowan-railroad-museum-tennessee">Cowan Railroad Museum</a>, at the foot of the famous Cowan tunnel grade, is about 80 miles southeast. The <a href="/museums/monterey-depot-museum-tennessee">Historic Monterey Depot Museum</a>, about 83 miles east, stands at what was once the end of track for the Nashville and Knoxville, one of the towns the museum&rsquo;s trains have visited. <a href="/museums/train-museums-tennessee">Every Tennessee train museum</a> is on one map.</p>')
for s in ['historic-railpark-and-train-museum-bowling-green-kentucky', 'cowan-railroad-museum-tennessee', 'monterey-depot-museum-tennessee', 'train-museums-tennessee']:
    assert ('href="/museums/' + s + '"') in O, s
gal = gal.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="photos"', 'class="rtt-mp-sec amx" id="photos-sec" aria-labelledby="photos"', 1)
dm = one(dm, '<li><b>Fall Open House</b><span>Listed for November 7, 2026, a good chance to see the equipment and meet the volunteers without a long ride.</span></li>',
         '<li><b>Fall Open House</b><span>Held November 7, 2026, a good chance to see the equipment and meet the volunteers without a long ride. Watch tcry.org for the next one.</span></li>')

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 15 min read', pre)
assert 'December 8, 2026' in pre
lede = ('<p class="rtt-post__lede">The Tennessee Central Railway Museum is an all-volunteer, nonprofit living history museum in Nashville. From the old Master Mechanic&rsquo;s office on Willow Street it runs a 1,000-foot train of 1940s and 1950s stainless steel streamliners east over the former Tennessee Central main line, '
        'on themed Saturday trips to Watertown and Lebanon and on its December Santa Express.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
def trip(n, unit, title, when, body, btns, xm=False, fare=''):
    return (f'<li class="amx-trip{" amx-trip--xmas" if xm else ""}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p>' + (f'<p class="amx-trip__fare">{fare}</p>' if fare else '') + f'<div class="amx-trip__act">{btns}</div></div></li>')
alts = [('/christmas-train-rides/tennessee/north-pole-limited-chattanooga', 'North Pole Limited', 'Tennessee Valley Railroad Museum, Chattanooga', 'select dates to December 23', 112),
        ('/christmas-train-rides/tennessee/santas-hiwassee-holiday-delano', 'Santa&rsquo;s Hiwassee Holiday', 'Tennessee Valley Railroad Museum, Delano', 'December 12, 13 and 19 to 22', 137),
        ('/christmas-train-rides/alabama/santa-train-huntsville', 'Santa Train', 'North Alabama Railroad Museum, Huntsville', 'Saturday, December 12', 100),
        ('/christmas-train-rides/kentucky/brunch-with-santa-new-haven', 'Brunch with Santa', 'Kentucky Railway Museum, New Haven', 'Sundays, December 13 and 20', 122),
        ('/christmas-train-rides/kentucky/polar-express-train-ride-on-the-big-south-fork-scenic-railway-stearns', 'THE POLAR EXPRESS Train Ride', 'Big South Fork Scenic Railway, Stearns', 'to December 22', 131),
        ('/christmas-train-rides/tennessee/holiday-lights-train-chattanooga', 'Holiday Lights Train', 'Tennessee Valley Railroad Museum, Chattanooga', 'after Christmas, December 26 to January 3', 112)]
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="tc-xmas-h"><h2 id="tc-xmas-h">Santa Express 2026: every Saturday seat is taken</h2>
<p>Nashville&rsquo;s own Santa train is the museum&rsquo;s busiest day of the year, and for 2026 it is already full. The excursions page on tcry.org marks all three remaining Saturdays, December 5, 12 and 19, &ldquo;Sold Out,&rdquo; and the opening run on November 28 has come and gone. So this year the useful things to know are how the ride works, how to get on the list for 2027, and where else a family can still find Santa on a train within a couple of hours of Nashville.</p>
<ol class="amx-list" role="list">
{trip(12, 'departures', 'Santa Express from Willow Street', 'Saturdays, November 28 and December 5, 12 and 19, 2026; 9:00 am, 12:30 pm and 4:00 pm; about 1.5 hours with no layover',
  'Santa and his elves ride the restored stainless steel streamliner the whole way, so there is time for pictures at your seat; the flyer tells families to bring their cameras. The train goes out and comes straight back with no stop. Boarding starts 30 minutes before departure at the museum, 220 Willow Street, where parking is free and attendants wave you into the museum&rsquo;s neighbors&rsquo; lots or onto the street. Every seat is reserved. One detail parents ask about: on trips without a layover, the crew does not turn seats around, so some seats ride backward and some face each other in groups of four; the seating charts at checkout show which. Snacks, drinks and souvenirs are sold on board, outside food is not allowed, and all sales are final.',
  ext(FLY, 'The 2026 Santa flyer', 'amx-btn') + f'<a class="amx-btn amx-btn--go" href="{XPAGE}">Our Nashville Santa Express guide</a>' + '<button type="button" class="amx-btn" data-amx-alert="santa-2027">Email me when 2027 seats open</button>',
  True, 'Flyer prices: coach and dining car seats $70, children under 12 $38, dome seats $120, all plus a convenience fee. With fees, the Etix checkout showed $75.60, $42.64 and up to $127.10 when we checked in October. Children under 2 on a lap ride free; dome seats have no child price.')}
</ol>
<div class="amx-depots"><div>{photo(P_DOME, 1500, 937, "The museum&rsquo;s stainless steel passenger train with a glass-topped dome car lettered Tennessee Central rolling past a hillside farmhouse under a clear blue sky", "Dome car 9400, the seats that sell out first, out on the line east of Nashville.")}</div>
<div><h3>How to be first in line next year</h3><p>The museum posts each new season on its excursions page and sells through Etix or by phone at <a href="tel:+16152410436">(615) 241-0436</a>. Santa tickets tend to appear in the fall, and the 20 dome seats go first. Leave your email in the <a href="#ticket-alerts">ticket alert</a> below and we will send one note when the 2027 Santa Express is on sale.</p>
<h3>The ride itself</h3><p>Every car has heat, several have restrooms, and the big windows, up to 5 feet wide, make the December fields easy to watch from any seat. With boarding, plan on about two hours door to door at Willow Street.</p></div></div>
<h3 class="amx-h3">Santa trains still running this December</h3><p>None is in Nashville, but each is a day trip. Distances are straight-line miles from Willow Street.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{m} mi</b><span><a href="{h}">{n}</a>, {w}: {d}</span></li>' for h, n, w, d, m in alts)}</ul><p>See every option in <a href="/blog/christmas-train-ride-tennessee">Christmas train rides in Tennessee</a>.</p>
<p class="amx-note">Sold-out status from the tcry.org excursions page and departure times, prices and policies from the museum&rsquo;s 2026 Santa Express flyer, both read December 8, 2026. Seats and seat direction from the museum&rsquo;s FAQ. Dates for the other trains come from our ride guides; check each one for seats.</p></section>
'''

# ---------- 2. History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="tc-story-h"><h2 id="tc-story-h">Jere Baxter&rsquo;s line, still carrying passengers</h2>
<p>The railroad the museum is named for was always the underdog of Middle Tennessee. It began in March 1884, when Alexander Crawford, a wealthy Pennsylvania iron baron, chartered the Nashville and Knoxville Railroad to run east from Lebanon toward Glen Alice. Crawford died in 1890 with the track ended at Cookeville, and his sons pushed it on to Monterey. Then Jere Baxter took up the dream of a line from the Tennessee River through Nashville to Knoxville, lost his own fortune in the Panic of 1893, and kept building anyway on receiver&rsquo;s certificates. He finished the Nashville to Lebanon section in April 1902 and the Western Division to Hopkinsville, Kentucky, in February 1904, the year he died. At its longest the Tennessee Central ran 248 miles, from Harriman, Tennessee, to Hopkinsville.</p>
<ul class="amx-cal" role="list">
<li><b>1884</b><span>March: the Nashville and Knoxville Railroad is chartered. Lebanon to Gordonsville opens August 11, 1888.</span></li>
<li><b>1902</b><span>April: Baxter&rsquo;s Nashville to Lebanon line is complete, joining the city to the old N&amp;K.</span></li>
<li><b>1904</b><span>February: the Western Division reaches Hopkinsville and the Illinois Central; the east end reaches Harriman and the Southern.</span></li>
<li><b>1922</b><span>January 10: after a decade in receivership, a new syndicate buys the road and names it the Tennessee Central Railway Company.</span></li>
<li><b>1939</b><span>The TC buys No. 50, the first diesel-electric used in regular service in Nashville.</span></li>
<li><b>1955</b><span>Passenger service on the Eastern Division ends; the Western Division lost its trains in 1930.</span></li>
<li><b>1968</b><span>August 31: the last Tennessee Central train runs, and the line is sold off in three pieces.</span></li>
<li><b>1989</b><span>The museum begins running passenger excursions east from Nashville; its home page dates its Nashville rail experiences to 1991.</span></li>
<li><b>2019</b><span>March: Nashville Steam moves NC&amp;StL No. 576 from Centennial Park to the museum for a full rebuild.</span></li></ul>
<p>The end came slowly. After World War II traffic sagged, a federal loan of almost $5 million in the 1950s was never repaid, and by 1968 the bankrupt road owed about $10 million. The trustee, A. Battle Rodes, set May 31, 1968, as its death date, but the Louisville and Nashville bought ten locomotives and 25 freight cars and leased them back, buying a few more months. Then the TC was carved up: the Illinois Central paid $600,000 for Hopkinsville to Nashville, the L&amp;N $525,000 for Nashville to Crossville, and the Southern $340,000 for Crossville to Harriman. The belt line around Nashville had already gone to the state in 1965 for the I-440 loop.</p>
<p>The piece east of Nashville survived as a working railroad. Today it is the Nashville and Eastern, and that is the line the museum&rsquo;s trains use, carrying riders to towns such as Lebanon, Watertown, Baxter, Cookeville and Monterey over the years. The museum publicly thanks the Nashville and Eastern and the R.J. Corman Railroad Group for their continued support. Because freight traffic is heavy on weekdays, the excursions run only on select Saturdays.</p>
<p class="amx-note">Railroad history from &ldquo;A Brief History of the Tennessee Central Railway Company&rdquo; by J. Allen Hicks on tcry.org; museum dates from its About and home pages, read December 8, 2026.</p></section>
<section class="rtt-mp-sec amx" id="museum" aria-labelledby="tc-yard-h"><h2 id="tc-yard-h">Willow Street and the cars with famous pasts</h2>
<p>The museum&rsquo;s mission is to preserve, restore, interpret and operate historic railroad equipment so guests can learn about America&rsquo;s railroads, and it says plainly that running trains is its specialty, not standing still. Its headquarters is a piece of the old railroad itself: the former Tennessee Central Master Mechanic&rsquo;s office at 220 Willow Street, near downtown, a 1920s brick building with offices, a library and what the museum calls the largest collection of Tennessee Central Railway artifacts found anywhere. The old warehouse next door, badly damaged by storms in the spring of 2021, has been restored as an event space for weddings, birthdays and reunions.</p>
{photo(P_SHOP, 1500, 1125, "Two-story red brick office building with white trimmed windows and a flagpole on Willow Street, with the long brick warehouse and museum sign behind it", "The former Master Mechanic&rsquo;s office, now the museum&rsquo;s headquarters.")}
<p>The passenger cars all date from the Silver Age of American rail travel, the late 1940s and early 1950s, and they once ran on name trains such as the Chief, the Super Chief, the California Zephyr, the North Coast Limited, the Sunset Limited and the Congressional. Vintage diesel-electric locomotives from the same era pull them, and now and then a caboose rides on the end. Freight cars serve as storage. Most cars have 48 seats; one coach has 76. The museum&rsquo;s car pages tell where three favorites came from.</p>
<dl class="amx-roster">
<div><dt><b>Dome coach 9400</b><span>Northern Pacific No. 551</span></dt><dd>Built for the North Coast Limited between Chicago and Seattle, where its 24 dome seats looked out on the Rockies and the Cascades. Amtrak renumbered it 9478, then 9400, and cut the dome to 20 seats so they could turn. A private owner bought it at auction and brought it here in 1996; it was donated to the museum in 2025. East of Watertown it shows riders the Cumberland Plateau.</dd></div>
<div><dt><b>Coach 4717</b><span>Santa Fe No. 2833, Budd, 1953</span></dt><dd>Built in Philadelphia for the Chicago to Los Angeles El Capitan, then pooled for any Santa Fe train that needed it. Amtrak made it 4825 and rebuilt it with head end power in 1980. The Tennessee Southern Railway ran it on excursions before it came to the museum in 1995. First Class seating.</dd></div>
<div><dt><b>Dining car 3119</b><span>Pennsylvania RR No. 7140, Budd, 1951</span></dt><dd>Named &ldquo;Miles Standish&rdquo; and assigned to electrified Northeast Corridor trains such as the Congressional and the Senator, it passed to Penn Central and then Amtrak&rsquo;s Heritage Fleet. The museum bought it in 1995. Regular seating at booth tables.</dd></div>
<div><dt><b>NC&amp;StL No. 576</b><span>Steam, 1942, under restoration</span></dt><dd>Nashville Steam&rsquo;s project, not a museum engine, and a locomotive the museum calls a Nashville legend: a Nashville, Chattanooga &amp; St. Louis locomotive that ran Nashville to Atlanta, sat in Centennial Park from 1953, and has been in the museum&rsquo;s shop since March 2019. Its rebuild was estimated at about $2.5 million and three to four years.</dd></div>
<div><dt><b>The model railroads</b><span>N and HO</span></dt><dd>Nashville N-Trak, the museum&rsquo;s N scale club, keeps a permanent layout here and takes modules to shows around Middle Tennessee; the HO club has a modular layout for members.</dd></div></dl>
<p>On Saturdays from 10 am to 2 pm the railroad hobby shop at Willow Street sells HO and N scale trains and supplies, and volunteers on hand often show visitors around, except on days when an excursion is running. The museum has no regular weekday hours. It has also become a film location: country group Old Dominion shot scenes for their single &ldquo;Memory Lane&rdquo; in and around the museum in 2023.</p>
<p class="amx-note">Equipment histories from the museum&rsquo;s rolling stock and car pages, read December 8, 2026.</p></section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at the Tennessee Central Railway Museum">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
btk = lambda label='Tickets on Etix': ext(ETIX, label, 'amx-btn')
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="tc-ways-h"><h2 id="tc-ways-h">Watertown, Lebanon and the short no-layover rides</h2>'
        '<p>Every trip leaves the museum on Willow Street on a Saturday, and they come in three lengths. The long ones run about 45 miles east to Watertown, a 90-mile round trip with a layover for lunch and shopping around the historic square; Lebanon trips are a little shorter; and a few family trains go out and back with no stop at all. On the layover trips every passenger must leave the train at the destination. These are the dates the museum lists for early 2027, as posted December 8, 2026.</p><ol class="amx-list" role="list">'
 + trip(2, 'hour ride', 'Heroes and Villains Super Train', 'Saturday, February 27, 2027; departs 10:00 am; no layover',
        'The family pick of the winter. Kids and grown-ups come dressed as a favorite hero or villain, and the flyer warns there may be nefarious characters on board. Food, beer and wine are sold on the train. The excursions list calls it two hours; the flyer says a 90-minute ride.',
        btk(), fare='Adults $65, children $40, dome $100, plus a convenience fee.')
 + trip(6, 'hours', 'DelMonaco Valentine&rsquo;s Wine Train', 'Saturday, February 13, 2027; board 9:00 am, depart 10:00 am, back about 5:00 pm; Watertown',
        'DelMonaco Winery and Vineyards pours tastings in every car on the way to Watertown, and each rider gets a complimentary wine glass. Riders must be 21 or older with valid ID.',
        btk(), fare='Coach $80, Premier Coach $120, dome $160, plus a convenience fee.')
 + trip(5, 'hours', 'Murder, Mystery and Market', 'Saturday, March 6, 2027; board 9:00 am, depart 10:00 am, back about 4:00 pm; Lebanon',
        'A mystery in two acts performed in every car, five to seven minutes each, Act I on the way out and Act II on the way home, with Lebanon&rsquo;s spring market around the public square in between.',
        btk(), fare='Children under 12 $35, coach or dining car $70, Premier Coach $110, dome $140, plus a convenience fee.')
 + trip(6, 'hours', 'Easter Bunny Express', 'Saturday, March 27, 2027; Watertown; tickets coming soon',
        'The Easter Bunny rides along to Watertown and back, a full day best for kids who handle long outings well.',
        '<button type="button" class="amx-btn" data-amx-alert="easter">Email me when it opens</button>')
 + trip(6, 'hours', 'Yard sale and spring trains', 'Spring Mile Long Yard Sale Train April 10; Train Robbery Express May 15, 2027; Watertown; tickets coming soon',
        'The yard sale train rides to one of Middle Tennessee&rsquo;s biggest multi-yard sales in Watertown, spring and fall, and it sells out quickly. The Train Robbery Express is a themed Watertown day for older kids.',
        '<button type="button" class="amx-btn" data-amx-alert="yard-robbery">Email me when they open</button>')
 + trip(45, 'minutes', 'Ice Cream Express', 'Saturday, May 1, 2027; no layover; tickets coming soon',
        'The shortest ride of the year and the easiest first train for toddlers.',
        '<button type="button" class="amx-btn" data-amx-alert="ice-cream">Email me when it opens</button>')
 + '</ol>'
 + '<p>The rest of the 2027 list is for grown-ups: Grinders Switch Wine Train to Watertown on March 20, DelMonaco Wine Train on April 24, the Grinders Switch Mother&rsquo;s Day Wine Train to Lebanon on May 8 and the Grinders Switch Wine Excursion on June 12, all 21 and up. On wine trips, winery staff pour tastings into a complimentary glass you keep, wine is also sold on board, and the train stops in Watertown for lunch and shopping. Other years have brought Fall Foliage trains to Watertown (both October 2026 runs sold out), a Mardi Gras train with a live Dixieland band and a cash bar that takes cards, and murder mystery trips. The museum also charters private cars, attached to a scheduled excursion or as a whole private train, and rents static cars for events; write to Bjones@tcry.org.</p>'
 + '<div class="amx-trip__act">' + ext(ETIX, 'All trips on Etix', 'amx-btn amx-btn--go') + ext(SITE + 'train-rides', 'The excursions page', 'amx-btn') + '<a class="amx-btn" href="tel:+16152410436">Buy by phone</a></div>'
 + '<p class="amx-note">Dates and trip lengths from the tcry.org excursions page; times and fares from the museum&rsquo;s flyers for each trip, read December 8, 2026. Buy only through the museum&rsquo;s Etix page or the phone line; the museum warns against unofficial resellers. Rally earns nothing from these links.</p></section>\n')

rows = [('Coach or dining car', '$70', '$38', '$120', 'Santa Express 2026; plus a convenience fee'),
        ('Coach or dining car', '$70', '$35', '$140', 'Murder, Mystery and Market, March 6; Premier Coach $110'),
        ('Coach', '$65', '$40', '$100', 'Heroes and Villains, February 27'),
        ('Coach', '$80', '21+ only', '$160', 'Valentine&rsquo;s Wine Train, February 13; Premier Coach $120')]
fares = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="tc-cars-h"><h2 id="tc-cars-h">Coach, dining car, Premier or the dome</h2>'
 '<p>Every seat is reserved, and the choice of car matters more here than on most heritage trains. <b>Regular seating</b> means a booth table for up to four in a dining car, or a seat in a regular coach. <b>Coach seating</b> is the motor-coach style choice, with spacious reclining seats; seats come in pairs, and some turn to make groups of four. Both have windows up to 5 feet wide on each side. The best view is in the 20 seats of the ex-Northern Pacific <b>dome</b>, up above the roofline with a 360-degree view of the countryside; dome seats are one price for everyone, can face forward, and always sell out first. Many trains also offer adults-only <b>Premier Service</b> coaches with unlimited soft drinks, a catered snack box, fresh-baked cookies and an onboard bar.</p>'
 + '<div class="amx-tbl"><table><caption class="rtt-sr">Tennessee Central Railway Museum fares from its posted flyers, read December 8, 2026</caption><thead><tr><th scope="col">Seat</th><th scope="col">Adult</th><th scope="col">Child</th><th scope="col">Dome</th><th scope="col">Trip</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td><td>{d}</td><td>{e}</td></tr>' for a, b, c, d, e in rows) + '</tbody></table></div>'
 + photo(P_BAR, 1500, 1125, "A smiling crew member in a vest and bow tie holding two bottles of beer on a tray inside a vintage car with red striped booth seats and round silver wall medallions", "Premier Service and the dining car keep the drinks coming on the long trips.")
 + '<p>Child fares are for kids under 12 and apply only to Regular and Coach seats. Children under 2 who sit on a lap ride free; from 2 up, a child needs a seat at the reduced fare. Every trip has a vintage 1950s dining car with quick meals: hamburgers, cheeseburgers, hot dogs, brats and fries, plus chips, cookies, candy, coffee, bottled water, Coca-Cola products, beer and wine. Cards are accepted on board (Visa, Mastercard, Discover and American Express). The museum warns that its kitchen handles egg, milk, wheat, shellfish, fish, soy, peanuts and tree nuts.</p>'
 + '<p class="amx-note">Fares from the museum&rsquo;s trip flyers; seating, dining and children&rsquo;s rules from its excursions page and FAQ, read December 8, 2026. Etix adds its convenience fee at checkout.</p></section>\n')

ycal = [('February', 'Valentine&rsquo;s wine train and the Heroes and Villains Super Train'),
        ('March', 'Murder, Mystery and Market to Lebanon, a wine train, the Easter Bunny Express'),
        ('April', 'Spring Mile Long Yard Sale Train and a DelMonaco wine train'),
        ('May', 'Ice Cream Express, Mother&rsquo;s Day wine train, Train Robbery Express'),
        ('June', 'A Grinders Switch wine excursion to Watertown'),
        ('Fall', 'Fall Foliage trains and a fall yard sale train, plus the Fall Open House at Willow Street'),
        ('December', 'Santa Express on four Saturdays, 9 am, 12:30 and 4 pm')]
opts = [('santa-2027', 'Santa Express 2027', True), ('heroes', 'Heroes and Villains', False), ('easter', 'Easter Bunny Express', False),
        ('ice-cream', 'Ice Cream Express', True), ('yard-robbery', 'Yard sale and Train Robbery trips', False), ('fall', 'Fall Foliage trains', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="tc-year-h"><h2 id="tc-year-h">The TCRM calendar from February to June</h2>
<p>There are no trains in January, and no summer season the way a resort railroad has one; the museum runs one themed Saturday at a time, usually a couple a month. Here is how the year is laid out, from the 2027 list and the trips the museum ran in 2026.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="tc-alert-h"><h3 id="tc-alert-h">Get a note when Willow Street opens new trips</h3><p>Several 2027 trains still say coming soon, and the Santa Express will not go on sale until next fall. Pick the ones you care about and we will write once when tickets open.</p>
<fieldset><legend class="rtt-sr">Trips to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a family train guide that is not part of the museum. Unsubscribe with one click from any note. <a href="/privacy">How we handle your email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go ----------
kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="tc-kids-h"><h2 id="tc-kids-h">Matching a Nashville train to your child</h2>
<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>The Ice Cream Express, 45 minutes and back. Under 2 rides free on a lap.</span></li>
<li><b>3 to 7</b><span>The Santa Express or the Heroes and Villains Super Train: about 90 minutes, no layover, costumes welcome on the hero train.</span></li>
<li><b>8 and up</b><span>A full Watertown day, such as the Easter Bunny Express or the Train Robbery Express, with lunch on the square during the layover.</span></li>
<li><b>Grown-ups only</b><span>The wine trains are 21 and over with ID, and Premier Service coaches are adults only.</span></li></ul>
<p>Two things make the long days easier. Restrooms on the train stay locked until it is underway because water is limited, so plan a stop at the museum before boarding. And on a no-layover trip your seat stays facing whichever way it was set, so ask a child who gets queasy riding backward to take the seat that faces east. Spotting game for the ride: find the glass dome on car 9400, then count how many cars long the train is (it runs over 1,000 feet).</p></section>
'''
plan_old = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="plan">', '</section>')
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=Tennessee%20Central%20Railway%20Museum%2C%20220%20Willow%20Street%2C%20Nashville%2C%20TN%2037210'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="tc-before-h"><h2 id="tc-before-h">Boarding day on Willow Street</h2>
<div class="amx-depots"><div><h3>Where to go</h3><p>220 Willow Street, Nashville, TN 37210, just east of downtown. Boarding begins about 30 minutes before departure (an hour ahead on the long trips, which board at 9 for a 10 am start). {ext(MAP, "Open in Maps")}</p></div>
<div><h3>Parking</h3><p>Free. On excursion days attendants stand in front of the museum and direct you to spaces in neighboring lots or on the street.</p></div></div>
<ul class="amx-dos" role="list"><li><b>Buy ahead.</b> Tickets are sold in advance only, online or at (615) 241-0436; popular trips sell out.</li><li><b>Expect five steps.</b> You climb into each car from the ground, and you may walk through several cars to your seat.</li><li><b>Leave food and drink at home.</b> Outside food is not allowed; the dining car sells meals and snacks.</li><li><b>Pets stay home.</b> Only service animals as defined under Title III of the ADA may ride; comfort animals are not allowed.</li><li><b>Rain or shine.</b> Trips run in any weather, there are no refunds or exchanges, and all trips and times can change.</li><li><b>No speakers, no tobacco.</b> Personal speakers and every kind of tobacco are banned on board.</li><li><b>Need help boarding?</b> Email tickets@tcry.org or call (615) 241-0436 before you buy.</li><li><b>Raffle requests.</b> The museum does not donate tickets for fundraisers.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Hours, prices and policies as the museum posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}
<p class="amx-note">The museum&rsquo;s main phone, (615) 244-9001, is not staffed; email terry.bebout@tcry.org or use the ticket line. Mailing address 220 Willow Street, Nashville, TN 37210-2159.</p></section>
'''
support = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="people"><h2 id="people">Saturdays with the volunteers</h2>
<p>Volunteers run the trains, restore the cars and staff the Saturday hobby shop. Most Saturdays they are out restoring and maintaining the passenger cars, cabooses, freight cars and diesel locomotives, and the same people crew the excursions. The museum is a 501(c)(3) nonprofit, so donations are tax deductible, and it welcomes anyone interested in railroads to join. Riding an excursion, donating online or coming out on a Saturday to get your hands dirty as a volunteer all help keep the equipment on the rails.</p>
<div class="amx-trip__act">{ext(SITE + "volunteer", "Volunteer", "amx-btn")}{ext(SITE + "donate", "Donate", "amx-btn")}{ext(SITE + "576", "About No. 576", "amx-btn")}</div></section>
'''

share = f'''<aside class="amx amx-share" aria-labelledby="tc-share-h" data-ke-skip><img src="{P_COACH}?format=750w" alt="" width="750" height="469" loading="lazy" decoding="async"><div><h2 id="tc-share-h">Planning a Nashville train day with friends?</h2><p>Send them the 2027 dates, the seat guide and the Willow Street parking tips in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
srcs = [(SITE + 'train-rides', 'Excursions, seating and trip rules'), (FLY, '2026 Santa Express flyer'), (SITE + 'faqs', 'FAQs'), (SITE + 'about-the-museum', 'About the museum'),
        (SITE + 'tcry-history', 'A Brief History of the Tennessee Central Railway Company'), (SITE + 'rolling-stock', 'Equipment'), (SITE + 'dome-9400', 'Dome coach 9400'),
        (SITE + 'coach-4717', 'Coach 4717'), (SITE + 'buffetdinnerlounge-3119', 'Dining car 3119'), (SITE + '576', 'NC&amp;StL No. 576'), (SITE + 'contact-us', 'Contact'),
        (SITE + 'special-events', 'Events and charters'), (SITE + 'clubs', 'Model railroad clubs'), (SITE + 'photo-video-shoots', 'Photo and video shoots')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis)
       + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">Tennessee Central Railway Museum: {t}{NT}</a></li>' for h, t in srcs)
       + '</ul><p>Dates, times, fares, policies and history come from the museum&rsquo;s own website and trip flyers, read December 8, 2026; some background was first gathered from Wikipedia. Photos are the museum&rsquo;s own, from its website.</p></details>')

FAQ = [
 ("Is the Nashville Santa Express sold out?", f"Yes. The museum's excursions page lists all three remaining 2026 Santa Express Saturdays, December 5, 12 and 19, as sold out, and the November 28 run is past. Watch tcry.org in the fall for 2027, or see our <a href=\"{XPAGE}\">Nashville Santa Express guide</a> and the Tennessee Christmas trains still running."),
 ("When is the Santa Express in Nashville?", "In 2026 it ran on Saturdays, November 28 and December 5, 12 and 19, with departures at 9:00 am, 12:30 pm and 4:00 pm from the museum at 220 Willow Street. Each ride is about an hour and a half with no layover, and boarding starts 30 minutes before departure."),
 ("How much is the Tennessee Central Santa Express?", "The 2026 flyer lists coach and dining car seats at $70, children under 12 at $38 and dome seats at $120, plus a convenience fee. With fees, checkout showed $75.60, $42.64 and up to $127.10. Children under 2 on a lap ride free."),
 ("Where does the Tennessee Central train leave from?", "Every excursion boards at the museum, 220 Willow Street, Nashville, TN 37210, just east of downtown. Parking is free, with attendants directing cars to neighboring lots and street spaces on train days."),
 ("Where does the Tennessee Central Railway Museum train go?", "East from Nashville on the Nashville and Eastern Railroad, the former Tennessee Central. Most long trips go to Watertown, a 90-mile round trip with a layover on the square, and some go to Lebanon. Over the years the museum has also run to Baxter, Cookeville and Monterey."),
 ("What upcoming events does the Tennessee Central Railway Museum have?", "The 2027 list starts with the DelMonaco Valentine's Wine Train on February 13, the Heroes and Villains Super Train on February 27 and Murder, Mystery and Market on March 6, then a wine train, the Easter Bunny Express, a yard sale train, the Ice Cream Express on May 1, the Train Robbery Express and more wine trips into June."),
 ("How do I buy Tennessee Central Railway Museum tickets?", "Online through the Book a Trip button on tcry.org, which uses Etix, or by phone at (615) 241-0436. Tickets are sold in advance only, all sales are final, and the museum warns against unofficial resellers."),
 ("What are the Tennessee Central Railway Museum hours?", "There are no regular weekday hours. The railroad hobby shop at 220 Willow Street opens Saturdays from 10 am to 2 pm, and volunteers often give tours then, except on excursion days. Trains run only on select Saturdays because of weekday freight traffic."),
 ("What is dome seating on the Tennessee Central train?", "Twenty seats up in the glass dome of car 9400, a former Northern Pacific North Coast Limited car, with a 360-degree view. Dome seats are one price with no child fare, can face forward, and usually sell out first."),
 ("Is the Tennessee Central Railway Museum good for kids?", "Yes, on the right trip. The Ice Cream Express is 45 minutes, and the Santa Express and Heroes and Villains train are about 90 minutes with no layover. Six-hour Watertown days suit older kids, and wine trains are 21 and over."),
 ("Is there food on the Tennessee Central train?", "Yes. A vintage 1950s dining car sells hamburgers, hot dogs, brats, fries, snacks, coffee, soft drinks, beer and wine, and cards are accepted. You cannot bring your own food or drink. On Watertown and Lebanon trips you can also eat in town during the layover."),
 ("Are there restrooms on the Tennessee Central train?", "Yes, on several cars. They are usually locked until the train is moving because the water supply is limited. Every car also has heat and air conditioning."),
 ("Is the Tennessee Central train wheelchair accessible?", "Boarding is up five steps into each car, and you may walk through several cars to your seat on a train over 1,000 feet long. Riders in wheelchairs or needing assistance should email tickets@tcry.org or call (615) 241-0436 before buying."),
 ("Can I bring my dog on the Tennessee Central Railway Museum train?", "No. Only service animals as defined under Title III of the Americans with Disabilities Act may ride. Pets and comfort animals are not allowed."),
 ("What passenger cars does the Tennessee Central Railway Museum have?", "Streamlined cars from the late 1940s and early 1950s that once ran on the Chief, Super Chief, California Zephyr, North Coast Limited, Sunset Limited and Congressional. They include dome coach 9400, ex-Santa Fe coach 4717 and ex-Pennsylvania dining car 3119."),
 ("What was the Tennessee Central Railway?", "A Middle Tennessee railroad that grew from the 1884 Nashville and Knoxville charter and Jere Baxter's lines into a 248-mile road from Harriman, Tennessee, to Hopkinsville, Kentucky. It ran its last train on August 31, 1968, and was split among the Illinois Central, the L&N and the Southern."),
 ("Is NC&StL 576 at the Tennessee Central Railway Museum?", "Yes. Nashville Steam moved the 1942 steam locomotive from Centennial Park to the museum in March 2019 for a full rebuild aimed at special events and excursions. It is Nashville Steam's project, supported by the museum and Metro Parks."),
 ("Can I rent the Tennessee Central Railway Museum for an event?", "Yes. The restored 1920s warehouse is an event space, static rail cars can be rented, and private cars can be added to a scheduled excursion or a whole private train arranged. Contact Bjones@tcry.org."),
 ("How do I contact the Tennessee Central Railway Museum?", "Email terry.bebout@tcry.org; the museum phone, (615) 244-9001, is not regularly answered. For tickets call (615) 241-0436. The mailing address is 220 Willow Street, Nashville, TN 37210-2159."),
 ("How can I volunteer at the Tennessee Central Railway Museum?", "The museum is all volunteer and welcomes anyone interested in railroads. Volunteers work most Saturdays restoring cars and locomotives and crew the excursions. Use the volunteer link on tcry.org or email terry.bebout@tcry.org."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Tennessee Central Railway Museum: <em>{len(FAQ)} things families ask</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "Santa Express"), ("story", "The Tennessee Central story"), ("museum", "Willow Street and the cars"), ("photos", "Photos"),
    ("trips", "2027 trips"), ("cars", "Seats and fares"), ("year", "Calendar and alerts"), ("kids", "Trains by age"),
    ("before", "Boarding day"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
OP = {"@id": U + '#operator'}
def tt(idk, name, desc, dur, offers=None, url=ETIX):
    n = {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": OP, "touristType": "Families", "url": url}
    if dur: n["duration"] = dur
    if offers: n["offers"] = offers
    return n
def ofr(p, name, avail='InStock', cat=None):
    o = {"@type": "Offer", "name": name, "price": p, "priceCurrency": "USD", "url": ETIX, "availability": "https://schema.org/" + avail}
    return o
trips = [
 tt('santa-express', 'Santa Express', 'A 1.5-hour round trip from 220 Willow Street, Nashville, with Santa and his elves aboard a restored stainless steel streamliner, no layover. Saturdays November 28 and December 5, 12 and 19, 2026, at 9:00 am, 12:30 pm and 4:00 pm. Sold out for 2026.', 'PT1H30M',
    [ofr(70, 'Coach or dining car seat, plus convenience fee', 'SoldOut'), ofr(38, 'Child under 12, plus convenience fee', 'SoldOut'), ofr(120, 'Dome seat, plus convenience fee', 'SoldOut')], SITE + 'train-rides'),
 tt('heroes-villains', 'Heroes and Villains Super Train', 'A costume-friendly no-layover ride from Nashville on February 27, 2027, departing 10:00 am.', 'PT1H30M',
    [ofr(65, 'Adult, plus convenience fee'), ofr(40, 'Child, plus convenience fee'), ofr(100, 'Dome seat, plus convenience fee')]),
 tt('murder-mystery-market', 'Murder, Mystery and Market', 'Nashville to Lebanon and back on March 6, 2027, with a two-act mystery in every car and a layover at the Lebanon spring market.', 'PT6H',
    [ofr(35, 'Child under 12'), ofr(70, 'Coach or dining car'), ofr(110, 'Premier Coach'), ofr(140, 'Dome seat')]),
 tt('watertown', 'Watertown excursions', 'Six-hour themed trips from Nashville to historic Watertown, a 90-mile round trip with a lunch and shopping layover, including the Easter Bunny Express, yard sale trains, the Train Robbery Express and wine tasting trains (21 and up).', 'PT6H'),
 tt('ice-cream-express', 'Ice Cream Express', 'A 45-minute no-layover ride from Nashville on May 1, 2027.', 'PT45M')]
found = False
def scrub(x):
    if isinstance(x, dict):
        return {k: scrub(v) for k, v in x.items() if not (k == 'event')}
    if isinstance(x, list):
        return [scrub(v) for v in x if not (isinstance(v, dict) and '#event-' in str(v.get('@id', '')) and len(v) == 1)]
    return x
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        found = True
        n.pop('event', None)
        n['description'] = 'The Tennessee Central Railway Museum is an all-volunteer nonprofit living history museum at 220 Willow Street in Nashville, in the former Tennessee Central Master Mechanic\'s office, that runs 1940s and 1950s streamlined passenger trains east over the old Tennessee Central main line to Watertown and Lebanon on select Saturdays, plus the Santa Express each December.'
        n['telephone'] = '+1-615-241-0436'
        n['email'] = 'terry.bebout@tcry.org'
        n['priceRange'] = '$35 to $160 per seat by trip and car, plus a convenience fee'
        n['isAccessibleForFree'] = False
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "name": "Railroad hobby shop", "dayOfWeek": "https://schema.org/Saturday", "opens": "10:00", "closes": "14:00"}]
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("Hours as posted", "No regular weekday hours. Hobby shop Saturdays 10 am to 2 pm; excursions on select Saturdays"),
            ("Santa Express 2026", "Saturdays November 28 and December 5, 12 and 19 at 9:00 am, 12:30 pm and 4:00 pm; 1.5 hours, no layover; sold out as of December 8, 2026"),
            ("Santa Express fares", "Coach and dining car $70, children under 12 $38, dome $120, plus a convenience fee ($75.60, $42.64 and up to $127.10 with fees)"),
            ("Children", "Under 2 free on a lap; child fares for Regular and Coach seats only"),
            ("Dome seats", "20 seats in ex-Northern Pacific dome coach 9400; one price, no child fare"),
            ("Boarding", "Begins 30 minutes before departure at 220 Willow Street; free parking with attendants"),
            ("Accessibility", "Five steps up into each car; riders needing assistance email tickets@tcry.org before buying"),
            ("Pets", "Service animals only, as defined under Title III of the ADA"),
            ("Time to plan", "About 2 hours for the Santa Express with boarding; 7 to 8 hours for a Watertown trip")]]
        n['image'] = [P_DOME, P_COACH, P_SHOP]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k", "#trips .amx-trip__k"]}
    if 'BlogPosting' in ts or 'Article' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Tennessee Central Railway Museum, Santa Express Nashville, Nashville Christmas train, Nashville train rides, TCRY, Watertown train, Tennessee Central Railway, dome car 9400, Nashville train museum, Willow Street"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
assert found
ld['@graph'] = [scrub(n) for n in ld['@graph'] if n.get('@type') != 'Event'] + trips
assert '#event-' not in json.dumps(ld)
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- CSS / JS from A&M ----------
FONT = between(AM, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
CSS = between(AM, '<style id="amx-css">', '</style>')
REP = between(AM, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
JS = between(AM, '<script id="amx-js">', '</script>')
REP = '\n'.join(l for l in REP.split('\n') if not any(k in l for k in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'rtt-free', 'rtt-book')))
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
              'NAMES={' + ','.join(f'"{v}":"{H.unescape(l)}"' for v, l, c in opts) + '}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Tennessee Central Railway Museum: Santa Express, Watertown trips and dome seats in Nashville"'),
             ('"arkansas-missouri"', '"tennessee-central"'), ('"amx-1"', '"amx-tcry-1"'), ('"ar-springdale"', '"tn-nashville"'),
             ('"Arkansas & Missouri Railroad"', '"Tennessee Central Railway Museum"'), ('"Springdale"', '"Nashville"'), ('"Arkansas"', '"Tennessee"'),
             ('"Pick at least one trip."', '"Choose at least one trip first."'),
             ('"The trips, cars and fares for the A&M train: "', '"Santa Express, Watertown trips and dome seats at the Tennessee Central Railway Museum: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-tcry">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img{width:100%;height:auto}
.rtt-post.rtt-post.amx-page .amx-depots h3{margin-top:0}
.rtt-post.rtt-post.amx-page #photos-sec .rtt-gal figcaption{font-family:inherit}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + gal + '\n' + dm2 + ways + fares + year + kids + before + support + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-tennessee"><span aria-hidden="true">&larr;</span> All train museums in Tennessee</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com/dp', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), len(FAQ))
