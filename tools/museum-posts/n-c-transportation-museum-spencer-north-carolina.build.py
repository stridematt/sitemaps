# N.C. Transportation Museum (Spencer NC): Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Not Museum Verified, no kids mode, no custom coloring book: flip book, Bring Rally along, Amazon card and the generic
# coloring box are dropped. Kept: crumb, meta, badges, highlights, glance, contact, passport row, don't miss, only here,
# nearby, more for train families, claim box, sources, cross-links.
import json, re, html as H
SLUG = 'n-c-transportation-museum-spencer-north-carolina'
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
SITE = 'https://www.nctransportationmuseum.org/'
UP = SITE + 'wp-content/uploads/'
ETA = 'https://www.etix.com/ticket/e/1059283/2026-the-polar-expresstrain-ride-train-a-spencer-north-carolina-transportation-museum-foundation'
ETB = 'https://www.etix.com/ticket/e/1059292/2026-the-polar-expresstrain-ride-train-b-spencer-north-carolina-transportation-museum-foundation'
ETADM = 'https://www.etix.com/ticket/e/1052395/2025-museum-admission-spencer-north-carolina-transportation-museum'
PE = SITE + 'the-polar-express-train-ride/'
PEFAQ = SITE + 'polar-express-faq/'
HRS = SITE + 'hours-admission/'
def photo(src, w, h, alt, cap, credit='N.C. Transportation Museum'):
    return (f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')
P_6133 = UP + '2025/06/Southern_Railway_6133_Night_Image.webp'
P_542 = UP + '2026/07/542-2-scaled.jpeg'
P_HOP = UP + '2025/05/Big-John-1.jpg'
P_FAM = UP + '2025/02/DSC08702.jpg'
P_KIDS = UP + '2025/02/00553972.jpg'
XPAGE = '/christmas-train-rides/north-carolina/polar-express-train-ride-spencer'
EVPAGE = '/christmas-events/the-polar-express-train-ride-spencer-nc'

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
for piece in (hl, glance, contact, dm, only, more, claim, near):
    assert 'coloring' not in piece.lower() and 'amazon' not in piece.lower()

badges = re.sub(r'(<span[^>]*>)Open Tuesday to Sunday most of the year; hours change on Polar Express days(</span>)',
                r'\1Polar Express nights through December 23, 2026; daytime train rides return December 26\2', badges)
assert 'December 26' in badges, badges
glance = re.sub(r'(<dt>Hours</dt><dd>)[^<]*(</dd>)', r'\1December 10 to 23, 2026: Tuesday to Saturday 9 am to 2 pm, Sunday noon to 2 pm, closed Monday (exhibits close at 2 pm for The Polar Express). December 26 to 31: Monday to Thursday and Saturday 9 am to 5 pm, Sunday noon to 5 pm. January and February: Tuesday to Saturday 9 am to 5 pm, closed Sunday and Monday\2', glance)
glance = re.sub(r'(<dt>Admission</dt><dd>)[^<]*(</dd>)', r'\1Admission only: adults 13 to 64 $10, seniors 65 and up and military $9, ages 3 to 12 $8. With the train ride: $20, $18 and $16. Under 3 and members free. N.C. sales tax added; no refunds or exchanges\2', glance)
glance = re.sub(r'(<dt>Train rides</dt><dd>)[^<]*(</dd>)', r'\1About 25 minutes around the 60-acre site behind a vintage diesel, boarding at Barber Junction. Not running October 26 to December 25; back December 26 to 31 and on Saturdays in January and February. Cab rides $20 standing or $25 seated, caboose $15, plus admission; turntable rides in the roundhouse\2', glance)
glance = re.sub(r'(<dt>Seasonal events</dt><dd>)[^<]*(</dd>)', r'\1THE POLAR EXPRESS Train Ride (November and December), Winter Train Rides, Wine &amp; Dine on the Rails, St. Patrick&rsquo;s Day Train Ride, Summer Fun Days, Scouting Events, Legends by Lantern in late October\2', glance)
glance = re.sub(r'(<dt>Parking</dt><dd>)[^<]*(</dd>)', r'\1Free on site: follow the entrance drive to the main lot by Barber Junction, with an overflow lot you pass on the way in. Paid parking in marked spaces at Park Plaza across the street on busy nights\2', glance)
glance = re.sub(r'(<dt>Accessibility</dt><dd>)[^<]*(</dd>)', r'\1The museum posts an Accessibility page. On The Polar Express only two cars take wheelchairs, Jingle on Train A and Noel on Train B, each with a lift; chairs up to 30 inches wide. Locomotive cabs and cabooses are not accessible\2', glance)
assert 'Jingle' in glance and 'Park Plaza' in glance and 'December 26 to 31' in glance and '$25 seated' in glance
for dt in ('Hours', 'Admission', 'Train rides', 'Seasonal events', 'Parking', 'Accessibility'):
    assert f'<dt>{dt}</dt>' in glance, dt
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
intro_old = near[near.index('<p>'):near.index('</p>') + 4]
near = one(near, intro_old, '<p>Spencer sits in the middle of the state, so most of North Carolina&rsquo;s other rail stops make a day trip. <a href="/museums/hamlet-depot-and-museums-north-carolina">Hamlet Depot and Museums</a>, in the old Seaboard junction town, is about 69 miles southeast as the crow flies. <a href="/museums/tweetsie-railroad-blowing-rock-north-carolina">Tweetsie Railroad</a>, the narrow gauge steam park in the mountains, is about 76 miles northwest, and the <a href="/museums/new-hope-valley-railway-north-carolina-railway-museum-bonsal">New Hope Valley Railway</a> near Bonsal about 82 miles east. The full list with a map is on our <a href="/museums/train-museums-north-carolina">North Carolina train museum guide</a>.</p>')
for s in ['hamlet-depot-and-museums-north-carolina', 'tweetsie-railroad-blowing-rock-north-carolina', 'new-hope-valley-railway-north-carolina-railway-museum-bonsal', 'train-museums-north-carolina']:
    assert ('href="/museums/' + s + '"') in O, s

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 15 min read', pre)
assert 'December 8, 2026' in pre
lede = ('<p class="rtt-post__lede">The N.C. Transportation Museum fills the old Southern Railway Spencer Shops, 60 acres where steam locomotives were taken apart and rebuilt from 1896 until the diesel age, just off I-85 between Charlotte and Greensboro. '
        'By day you walk a 37-stall roundhouse, ride the turntable and take a 25-minute train around the grounds. Through December 23 the whole place turns into the stage for THE POLAR EXPRESS Train Ride, two trains of themed coaches running a live show every evening.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
# Seat status read from the museum's own availability charts, updated 12/8/2026 (Train A and Train B PDFs).
board = [
 ('Thu, Dec 10', 'A 4:45, 6:15, 7:45 &middot; B 5:30, 7:00', 'Coach seats left on Train A at 7:45 (Deluxe cars)', True),
 ('Fri to Sun, Dec 11 to 13', 'Weekend timetable, peak pricing most shows', 'Full or single seats only', False),
 ('Mon, Dec 14', 'A 4:45, 6:15, 7:45 &middot; B 5:30, 7:00', 'Seats on A 4:45 and 7:45, B 7:00; ASL interpreter in Donner car on A 4:45 and 7:45', True),
 ('Tue, Dec 15', 'A 4:45, 6:15, 7:45 &middot; B 5:30, 7:00', 'Seats on A 4:45 and 7:45, B 5:30 and 7:00; ASL in Donner car on A 4:45 and 7:45', True),
 ('Wed, Dec 16', 'A 4:45, 6:15, 7:45 &middot; B 5:30, 7:00', 'Seats on A 4:45 and 7:45, B 7:00', True),
 ('Thu, Dec 17', 'A 4:00, 5:30, 7:00, 8:30 &middot; B 4:45, 6:15, 7:45', 'Seats on A 4:00 and 8:30, B 4:45', True),
 ('Fri to Wed, Dec 18 to 23', 'Up to nine shows a day from 2:30 pm', 'Full or single seats only', False)]
board_html = ('<ul class="amx-cal amx-pe" role="list">' + ''.join(
    f'<li class="{"is-open" if op else "is-full"}"><b>{d}</b><span><strong>{t}</strong> {s}</span></li>' for d, t, s, op in board) + '</ul>')
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="nc-xmas-h"><h2 id="nc-xmas-h">A theater on rails after dark</h2>
<p>Spencer&rsquo;s Polar Express is more stage play than train trip. The show opens on the platform at Barber Junction as the train pulls in, with actors playing out the start of Chris Van Allsburg&rsquo;s story; then everyone boards, the chefs pour hot cocoa, the car sings and someone reads the book aloud. The train rolls through the old shop yard to a North Pole scene staged at the roundhouse, Santa climbs aboard to hand every child the first gift of Christmas, a silver sleigh bell, and the ride ends at Candy Cane Lane behind the Gift Station. All of it, two performances plus the ride, takes about 70 minutes and never leaves museum property.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>2</b><span>trains, same show</span></div><div class="amx-trip__b"><h3>THE POLAR EXPRESS Train Ride, Train A and Train B</h3><p class="amx-trip__k">Through Wednesday, December 23, 2026; shows from 2:30 pm on weekends and late December, from 4:00 or 4:45 pm on weeknights, last departure 8:30 pm</p><p>Two trains run the same performance on staggered times. Train A carries the museum&rsquo;s only Parlor car plus First Class cars Holly, Clarice and Comet, Deluxe cars Donner, Blitzen and Rudolph, and Standard car Jingle. Train B runs First Class cars Cupid and Mistletoe, Deluxe cars Noel, North Star, St. Nick and Sugarplum, and Standard cars Olive and Peppermint. Seats are assigned when you buy, so check the seating chart for which way your row faces. Everyone 2 and up needs a ticket; one child under 2 may ride free on each paying adult&rsquo;s lap.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{ETA}" target="_blank" rel="noopener">Book Train A{NT}</a><a class="amx-btn amx-btn--go" href="{ETB}" target="_blank" rel="noopener">Book Train B{NT}</a><a class="amx-btn" href="{XPAGE}">Our Spencer Polar Express guide</a></div></div></li>
</ol>
<h3>Where seats were left on December 8</h3>
<p>The museum posts a color-coded seat chart for each train every few days. On the version dated December 8, every First Class and Parlor table was gone, weekends and December 18 to 23 showed full or single seats only, and the open coach seats were on the quieter weeknights below. The museum is also running 15 percent off the December 10 show at 7:45 pm and every show December 14 to 17 with the code BELIEVE26, good through December 17.</p>
{board_html}
<div class="amx-trip__act">{ext(UP + "2026/12/PE-TicketAvailability-TrainA-Dec8-2026.pdf", "Train A seat chart", "amx-btn")}{ext(UP + "2026/12/PE-TicketAvailability-TrainB-Dec8-2026.pdf", "Train B seat chart", "amx-btn")}{ext(UP + "2026/05/Polar-TrainA-2026-SeatingChart.pdf", "Train A seating plan", "amx-btn")}{ext(UP + "2026/05/Polar-TrainB-2026-SeatingChart.pdf", "Train B seating plan", "amx-btn")}</div>
<div class="amx-tbl"><table><caption class="rtt-sr">Polar Express fares in Spencer by class, regular and peak, including handling fees, as posted December 8, 2026</caption><thead><tr><th scope="col">Seat</th><th scope="col">Regular</th><th scope="col">Peak</th><th scope="col">Per</th><th scope="col">What comes with it</th></tr></thead><tbody>
<tr><th scope="row">Standard coach, adult</th><td>$51.75</td><td>$56.75</td><td>seat</td><td>Cocoa in a paper cup, cookie, bell, golden ticket; padded seats, no table</td></tr>
<tr><th scope="row">Standard coach, 2 to 12</th><td>$45.50</td><td>$48.50</td><td>seat</td><td>Same as above</td></tr>
<tr><th scope="row">Deluxe coach, adult</th><td>$66</td><td>$71</td><td>seat</td><td>Cocoa in a keepsake tumbler plus a special treat</td></tr>
<tr><th scope="row">Deluxe coach, 2 to 12</th><td>$59.50</td><td>$64.50</td><td>seat</td><td>Same as above</td></tr>
<tr><th scope="row">First Class table</th><td>$79</td><td>$84</td><td>seat</td><td>Tables of 2, 4 or 6 (sold as a whole table), ceramic mug; sold out</td></tr>
<tr><th scope="row">Parlor table of 4</th><td>$429</td><td>$439</td><td>table</td><td>Train A only, ceramic mugs, a hardcover Polar Express signed by Santa; sold out</td></tr>
</tbody></table></div>
<div class="amx-depots"><div>{photo(P_6133, 2048, 1306, "Green and white Southern Railway passenger diesel number 6133 lit up at night in front of a long brick shop building with the words Be Careful painted near its roofline", "Southern FP7 No. 6133 under the lights in front of the Back Shop and its painted warning.")}</div>
<div><h3>Small print that matters</h3><p>Prices include Etix handling fees; North Carolina sales tax is added at checkout. Peak shows (most Friday, Saturday and late December slots after 3:15 pm) cost a few dollars more; the 2:30 and 3:15 pm shows never do. Tickets cannot be refunded or exchanged, the show runs rain or shine, and tickets bought for another railroad&rsquo;s Polar Express are not honored here. Phone orders go to the call center at 704-469-5231. Staying over? Rowan County Tourism&rsquo;s Stay &amp; Play package gives Standard Class tickets with a night at a participating hotel (1-800-332-2343).</p>
<h3>If your night is full</h3><p>Two other Christmas trains run close by: the <a href="/christmas-train-rides/north-carolina/country-christmas-train-denton">Country Christmas Train at Denton FarmPark</a> in neighboring Davidson County and the <a href="/christmas-train-rides/north-carolina/carolina-christmas-train-aberdeen">Carolina Christmas Train</a> in Aberdeen. Our <a href="/blog/christmas-train-ride-north-carolina">North Carolina Christmas train list</a> has the rest, and the <a href="{EVPAGE}">event page</a> keeps this year&rsquo;s dates.</p></div></div>
<p class="amx-note">Dates, times, prices, class details and the December 8 seat charts from the museum&rsquo;s Polar Express page and FAQ, read December 8, 2026. Seat status changes daily; the color chart is a snapshot, and red on it can still hide a single seat.</p></section>
'''

# ---------- 2. History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="nc-story-h"><h2 id="nc-story-h">Bought quietly, built loudly</h2>
<p>The museum&rsquo;s own history of Spencer Shops starts not with a locomotive but with a farmer. After the Panic of 1893, J.P. Morgan rolled a string of failing lines into the Southern Railway in 1894 and put his associate Samuel Spencer at the head of it. Steam engines of the day ran about 150 miles before they needed to be swapped and serviced, and Southern wanted one big repair works roughly halfway between Washington and Atlanta. Charlotte looked like the obvious pick, but surveys showed Rowan County, about 50 miles north, sat closer to the true middle.</p>
<p>John Steele Henderson, a Salisbury lawyer who had just lost his seat after five terms in Congress, offered to buy the land for Southern quietly, before prices could climb. The first and largest tract belonged to Robert Partee, a farmer of mixed race born in 1847 who had bought more than 100 acres from Henderson in 1880 for $712. On February 8, 1896, Partee and his wife Margaret sold 101.8 acres back at $24.50 an acre, more than triple what he had paid. Henderson passed the Partee Tract to the railroad at cost, added 40 acres of his own, and in the end sold Southern more than 160 acres. When Charlotte businessmen went to plead with Samuel Spencer, he reportedly told them he would not take shops in Charlotte even if the city built them for free.</p>
<ul class="amx-cal" role="list">
<li><b>1894</b><span>Southern Railway is formed under Samuel Spencer.</span></li>
<li><b>1896</b><span>Partee sells his farm in February; ground is broken in March and the first boiler, woodworking and blacksmith shops open that August. Storehouse No. 3, the oldest building left, dates from this year.</span></li>
<li><b>1905</b><span>The 600-foot Back Shop opens, able to strip and rebuild 15 locomotives at a time in two to three weeks. The town of Spencer incorporates the same year.</span></li>
<li><b>1911</b><span>The Master Mechanic&rsquo;s Office goes up; it now holds the Gift Station.</span></li>
<li><b>1924</b><span>The roundhouse and the Flue Shop are built. Steam engines are repaired in the roundhouse until 1953.</span></li>
<li><b>1944</b><span>The Wheel Balance Shed is added to balance driving wheels, the only one known to survive in the United States.</span></li>
<li><b>Late 1940s</b><span>Employment peaks at about 3,000 people.</span></li>
<li><b>1977</b><span>With its diesel work moved elsewhere, Southern deeds 4 acres to the state for a museum; 53 more follow two years later.</span></li>
<li><b>1983</b><span>The first exhibit, People, Places and Time, opens.</span></li>
<li><b>1996</b><span>Barber Junction, an 1898 depot moved about 30 miles, becomes the visitor center, and the renovated Bob Julian Roundhouse opens.</span></li>
<li><b>2005 to 2017</b><span>The Back Shop is repaired, first opens to visitors in 2009 and opens fully in 2017.</span></li>
<li><b>2026</b><span>The shops turn 130, and in August the museum hosts the three-day America 250 Locomotive Celebration of engines painted for the nation&rsquo;s 250th birthday.</span></li></ul>
{photo(P_542, 2560, 2060, "Black steam locomotive number 542 lit at night with a plume of steam rising from its stack while a crowd of visitors in jackets gathers in front of it", "Southern 2-8-0 No. 542 steaming up for an evening crowd.")}
<p>Wikipedia puts the finished shop site at roughly 300 acres between Salisbury and the Yadkin River; the museum today holds the 57 acres at its heart, about 60 with later additions. Much of the rail collection was restored by volunteers, and they still work in the roundhouse restoration stalls repairing equipment and making parts by hand.</p>
<p class="amx-note">History from the museum&rsquo;s article on how Spencer Shops came to Rowan County, its Plan Your Visit building notes, and Wikipedia, read December 8, 2026. Older accounts, including our first version of this page, date the start of construction to 1895; the museum&rsquo;s history gives the groundbreaking as March 1896.</p>
</section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at the N.C. Transportation Museum">' + dm + '</aside>\n'

# ---------- 3. Daytime visit and booking ----------
def trip(n, unit, title, when, body, btns, xm=False):
    return (f'<li class="amx-trip{" amx-trip--xmas" if xm else ""}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p><div class="amx-trip__act">{btns}</div></div></li>')
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="nc-ways-h"><h2 id="nc-ways-h">Seven buildings, one walking loop</h2>'
        '<p>Every daytime visit starts at Barber Junction, the 1898 depot that holds the ticket desk, check-in and the boarding platform. From there the site map leads you around in a loop: roundhouse, Wheel Balance Shed, Back Shop, Flue Shop, Storehouse No. 3 and the Master Mechanic&rsquo;s Office. A free self-guided audio tour plays on your phone through the museum&rsquo;s app; bring earbuds.</p><ol class="amx-list" role="list">'
 + trip(37, 'stalls', 'Bob Julian Roundhouse and turntable', 'Built 1924; open whenever the museum is',
        'About 100,000 square feet of open stalls with locomotives, passenger cars and cabooses around a working turntable you can ride. Walk through a World War II and Korean War era Army hospital car, a Railway Post Office car and a caboose, climb into the cab of Atlantic Coast Line No. 1031, and see the enclosed gallery with a full-size Wright Flyer replica and Piedmont Airlines displays.',
        ext(HRS, 'Site map and buildings', 'amx-btn'))
 + trip(2, 'football fields long', 'The Back Shop', 'Built 1905; railroad, trucking and aviation exhibits',
        'Nearly three stories tall, with the giant painted &ldquo;Be Careful&rdquo; still on the wall. Inside: rail cars, Old Dominion Freight Line trucks, a 1928 Cheerwine delivery vehicle, a Brockway ladder truck, fire engines and a Piedmont Airlines DC-3 under restoration.',
        '')
 + trip(25, 'minutes', 'The museum train ride', 'December 26 to 31: Monday to Thursday and Saturday at 10 am, 11 am, 1 pm and 2 pm, Sunday at 1, 2 and 3 pm; January and February: Saturdays at 11 am, 1 pm and 2 pm',
        'A vintage diesel pulls passenger cars around the whole 60-acre site from Barber Junction, past the shop buildings. It is sold with admission: $20 adults, $18 seniors and military, $16 ages 3 to 12. When the crew allows, you can upgrade to the locomotive cab ($20 standing, $25 seated) or the caboose at the back ($15), each on top of admission; riders must climb in and out on their own. The day train does not run October 26 to December 25 while the Polar Express has the tracks.',
        f'<a class="amx-btn amx-btn--go" href="{ETADM}" target="_blank" rel="noopener">Admission and train tickets{NT}</a>')
 + trip(3, 'more buildings', 'Flue Shop, Storehouse and the Gift Station', 'Flue Shop 1924; Storehouse No. 3 open select days',
        'The Bumper to Bumper auto exhibit fills the Flue Shop: Model Ts, a Model A, a 1907 Ford Model R and a 1935 Highway Patrol car. The Gift Station in the Master Mechanic&rsquo;s Office sells toys, apparel and souvenirs plus chips, cookies, candy and ice cream.',
        ext('https://shopnctrans.com/', 'Gift Station online', 'amx-btn'))
 + '</ol>' + photo(P_HOP, 1710, 1139, "Silver covered hopper car with red Southern lettering and the words Big John, number 7993, parked on museum track under a blue sky", "Southern&rsquo;s Big John covered hopper, one of the freight cars on the grounds.")
 + '</section>\n')

price_rows = [('Adults 13 to 64', '$10', '$20'), ('Seniors 65+ and military', '$9', '$18'), ('Children 3 to 12', '$8', '$16'), ('Under 3 and members', 'Free', 'Free')]
fares = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="nc-cars-h"><h2 id="nc-cars-h">Admission and add-ons</h2>'
 '<p>General admission and the daytime train are one ticket on Etix, bought online or at Barber Junction. Tax is added, and like the Polar Express, nothing is refundable or exchangeable. The military rate needs an approved military ID at the gate, one ticket per ID.</p>'
 + '<div class="amx-tbl amx-tbl--3"><table><caption class="rtt-sr">N.C. Transportation Museum admission prices, as posted December 8, 2026</caption><thead><tr><th scope="col">Visitor</th><th scope="col">Admission</th><th scope="col">With train ride</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>' for a, b, c in price_rows) + '</tbody></table></div>'
 + '<ul class="amx-dos" role="list"><li><b>Members</b> get in free on regular days and book the Polar Express first: Lifetime, Family Platinum and Family Premium members on the first presale day in June, other members the next.</li><li><b>ASTC passport holders</b> from science centers more than 90 miles away get a free admission and train ride, bought in person at Barber Junction only; call ahead to confirm.</li><li><b>Museums for All</b>: the museum says it does not take part, so it cannot offer SNAP or EBT rates.</li><li><b>Polar Express tickets do not include the museum.</b> The show runs after closing, so a daytime visit is a separate ticket.</li></ul>'
 + '<p class="amx-note">Prices, hours and policies from the museum&rsquo;s Hours and Admission page, read December 8, 2026.</p></section>\n')

ycal = [('January and February', 'Open Tuesday to Saturday; train rides Saturdays at 11, 1 and 2; Winter Train Rides'),
        ('Late winter and spring', 'Wine &amp; Dine on the Rails and the St. Patrick&rsquo;s Day Train Ride; school Group Activity Days from March 1'),
        ('Summer', 'Summer Fun Days for groups (Firefighting, Farming, Caboose Days, Ice Cream Days) and big weekend shows'),
        ('Late October', 'Legends by Lantern tours of the grounds after dark'),
        ('November and December', 'THE POLAR EXPRESS Train Ride; tickets go on sale in early June, members first'),
        ('December 26 to 31', 'The daytime train returns four times a day')]
opts = [('polar-express-2027', 'Polar Express 2027 on sale', True), ('winter-train-rides', 'Winter Train Rides', False), ('wine-dine', 'Wine &amp; Dine on the Rails', False),
        ('st-patricks', 'St. Patrick&rsquo;s Day train', False), ('summer-fun', 'Summer Fun Days', False), ('legends-lantern', 'Legends by Lantern', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="nc-year-h"><h2 id="nc-year-h">The Spencer year</h2>
<p>The museum calendar swings between quiet weekday visits and a handful of huge event weekends. Roughly, it goes like this.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="nc-alert-h"><h3 id="nc-alert-h">Know the day 2027 Polar Express seats go on sale</h3><p>In 2026 public sales opened June 4 and the table seats were gone long before December. Pick what you want to hear about and we will send one short email when tickets open.</p>
<fieldset><legend class="rtt-sr">Events to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Email me once</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">From Rally Takes the Train, an independent guide for train-loving families; we are not part of the N.C. Transportation Museum or its foundation. One click unsubscribes. <a href="/privacy">Our email policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go ----------
kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="nc-kids-h"><h2 id="nc-kids-h">Little legs on sixty acres</h2>
<p>The grounds are big and the walks between buildings are real walks, and the roundhouse stalls are partly open to the air, so dress for the weather and plan a snack stop at the Gift Station. Children under 3 get in free without a ticket.</p>
<ul class="amx-age" role="list"><li><b>Toddlers</b><span>The turntable ride and the train ride are the hits, then the fire engines in the Back Shop. On the Polar Express, under 2 rides free on a lap; strollers and car seats stay off the train (there is stroller parking).</span></li>
<li><b>3 to 6</b><span>Climb into the cab of No. 1031, walk through the hospital car and the mail car, and count the bays in the roundhouse. The museum&rsquo;s sensory friendly social story helps first-timers know what the Polar Express show will be like.</span></li>
<li><b>7 to 12</b><span>Ask about a caboose or cab ride on the day train, and look for the 1907 Ford and the Wright Flyer replica. A birthday? The Birthday Caboose party has its own FAQ on the museum site.</span></li>
<li><b>Teens</b><span>The Back Shop&rsquo;s scale and the volunteer restoration stalls, where real parts are still made, land better than the toys.</span></li></ul>
<div class="amx-depots"><div>{photo(P_FAM, 1800, 1200, "Smiling mother with two young daughters holding a paper site map, seated on a wooden bench inside a vintage passenger car", "Riding the museum train around the shops.")}</div>
<div><h3>A Polar Express plan for little ones</h3><p>Arrive 45 minutes early, use the restrooms with changing tables beside Barber Junction (the train&rsquo;s are few and the North Pole has none), and come in warm pajamas with closed-toe, non-slip shoes, since two scenes are watched outdoors. The cars are heated but cold nights still feel cold. Kids with food allergies can bring their own treat to hand to the chef; the museum posts its cocoa, cookie and whipped cream ingredient list. Professional Santa photos by Carolina Portrait Designs are at Candy Cane Lane before and after the ride, with no obligation to buy.</p></div></div></section>
'''

MAP = 'https://www.google.com/maps/search/?api=1&amp;query=N.C.%20Transportation%20Museum%2C%201%20Samuel%20Spencer%20Dr%2C%20Spencer%2C%20NC%2028159'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="nc-before-h"><h2 id="nc-before-h">Parking, gates and the 2 pm switch</h2>
<div class="amx-depots"><div><h3>Getting there</h3><p>1 Samuel Spencer Drive, Spencer, NC 28159; the museum says GPS finds that address better than its physical one. It is about five minutes off I-85 at Exit 79, roughly an hour from Charlotte, Greensboro or Winston-Salem: follow the brown signs to Salisbury Avenue, turn left, and the entrance is at the bottom of the hill on your left. Without a car, ride Amtrak to the Salisbury depot and take the Salisbury bus or trolley over. {ext(MAP, "Open in Maps")}</p></div>
<div><h3>The 2 pm switch</h3><p>From December 10 to 23 the museum closes at 2 pm, asks everyone to leave, and reopens the gates at 3 pm for Polar Express ticket holders only, with the exhibit buildings shut. Want both? Tour in the morning, leave by 2, eat in Spencer or downtown Salisbury and come back for the show. During the day, the museum suggests skipping the roundhouse area with small children so the North Pole scene stays a surprise.</p></div></div>
<ul class="amx-dos" role="list"><li><b>Check the train schedule first.</b> The day train runs on set dates and times only.</li><li><b>No refunds or exchanges</b> on any ticket; for the Polar Express, someone else may use yours.</li><li><b>Polar Express night:</b> line up by your car name at Barber Junction, show printed or phone tickets, and expect to walk or take the trolley shuttle back from Candy Cane Lane to the lot.</li><li><b>Food on show nights</b> comes from vendors (kettle corn, hot dogs, burgers) and s&rsquo;mores kits at the fire pits; no meals on the train.</li><li><b>Only service animals</b> are allowed in the buildings and on the train.</li><li><b>Wheelchairs:</b> book the Jingle (Train A) or Noel (Train B) wheelchair seats for the chair user and ADA companion seats for up to four others; chairs over 30 inches wide or motorized devices cannot be guaranteed, and nobody unloads at the North Pole.</li><li><b>ASL:</b> an interpreter rides in the Donner car on Train A on December 14 and 15 at 4:45 and 7:45 pm.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Hours, prices and policies as the museum posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}</section>
'''

support = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="nc-people-h"><h2 id="nc-people-h">Hands that keep the shops running</h2>
<p>The N.C. Transportation Museum is a state historic site, and much of what you climb on was brought back by volunteers who still work in the roundhouse restoration stalls, repairing equipment and machining parts. You can help by joining as a member, volunteering, donating, booking a group or shopping at the Gift Station; the contact form handles volunteer, membership and donation questions. Adult and senior groups can ask for guided tours built around their interests, including the private cars, and schools can book hands-on Group Activity Days on most weekdays from March 1 to October 31, with train rides extra. Group contact: Meghan DeLapp, 980-305-6298, meghan.delapp@dncr.nc.gov.</p>
<div class="amx-trip__act">{ext(SITE + "membership/", "Membership", "amx-btn")}{ext(SITE + "events-calendar/", "Events calendar", "amx-btn")}{ext(PEFAQ, "Polar Express FAQ", "amx-btn")}</div></section>
'''

share = f'''<aside class="amx amx-share" aria-labelledby="nc-share-h" data-ke-skip><img src="{P_KIDS}" alt="" width="1700" height="1133" loading="lazy" decoding="async"><div><h2 id="nc-share-h">Going to Spencer with another family?</h2><p>Send them the open Polar Express nights, the 2 pm rule and the admission prices in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
srcs = [(PE, 'THE POLAR EXPRESS Train Ride'), (PEFAQ, 'Polar Express FAQ'), (HRS, 'Hours and admission, train rides, audio tour'),
        (SITE + 'history/', 'How Spencer Shops came to Rowan County'), (SITE + 'events-calendar/', 'Events calendar')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis)
       + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">N.C. Transportation Museum: {t}{NT}</a></li>' for h, t in srcs)
       + f'<li>{ext(UP + "2026/12/PE-TicketAvailability-TrainA-Dec8-2026.pdf", "Train A ticket availability, updated December 8, 2026", "")}</li>'
       + f'<li>{ext(UP + "2026/12/PE-TicketAvailability-TrainB-Dec8-2026.pdf", "Train B ticket availability, updated December 8, 2026", "")}</li>'
       + f'<li>{ext("https://www.visitrowancountync.com/polar-express/", "Rowan County Tourism: Polar Express Stay and Play", "")}</li>'
       + '</ul><p>Dates, prices, seat status and policies come from the museum&rsquo;s own pages and ticket charts, read December 8, 2026; history from the museum and, first, Wikipedia. Photos are the museum&rsquo;s own, from its website.</p></details>')

FAQ = [
 ("Is the Polar Express in Spencer sold out for 2026?", f"Mostly. On the museum's December 8 seat charts every First Class and Parlor table was gone, and weekends plus December 18 to 23 showed full or single seats only. Coach seats remained on weeknights: December 10 at 7:45 pm, and several shows December 14 to 17 on both trains. The code BELIEVE26 takes 15 percent off those nights through December 17. See our <a href=\"{XPAGE}\">Spencer Polar Express guide</a>."),
 ("How much are Polar Express tickets at the N.C. Transportation Museum?", "Including handling fees, Standard coach is $51.75 for adults and $45.50 for ages 2 to 12; Deluxe coach is $66 and $59.50. Peak shows run $56.75 and $48.50 Standard, $71 and $64.50 Deluxe. First Class is $79 a seat ($84 peak) sold by the whole table, and Parlor is $429 for a table of four. Sales tax is added."),
 ("What is the address for the Polar Express in Spencer, NC?", "The Polar Express boards at Barber Junction inside the N.C. Transportation Museum, 1 Samuel Spencer Drive, Spencer, NC 28159, off I-85 at Exit 79 between Charlotte and Greensboro. Parking is free on site. Tickets for other Polar Express venues are not honored here."),
 ("What is the difference between Train A and Train B?", "Both run the same 70-minute show at different times. Train A has the only Parlor car plus First Class, Deluxe and the Standard car Jingle; Train B has First Class, Deluxe and two Standard cars. Wheelchair seating is only in Jingle on Train A and Noel on Train B."),
 ("How much are North Carolina Transportation Museum tickets?", "General admission is $10 for adults 13 to 64, $9 for seniors 65 and up and military, and $8 for ages 3 to 12. With the train ride it is $20, $18 and $16. Under 3 and members are free. Sales tax is added and tickets cannot be refunded or exchanged."),
 ("What are the North Carolina Transportation Museum hours?", "From December 10 to 23, 2026 the museum is open Tuesday to Saturday 9 am to 2 pm and Sunday noon to 2 pm, closed Monday, because of The Polar Express. December 26 to 31 it is open Monday to Thursday and Saturday 9 am to 5 pm and Sunday noon to 5 pm. In January and February it opens Tuesday to Saturday, 9 am to 5 pm. Normal hours most of the year are Tuesday to Saturday 9 to 5 and Sunday noon to 5."),
 ("Can you ride a train at the North Carolina Transportation Museum?", "Yes. A vintage diesel pulls a 25-minute ride around the 60-acre site from Barber Junction, sold with admission. It pauses October 26 to December 25 for The Polar Express, then runs December 26 to 31 (10 am, 11 am, 1 pm and 2 pm; Sundays 1, 2 and 3 pm) and on Saturdays in January and February at 11 am, 1 pm and 2 pm. Cab rides cost $20 standing or $25 seated and caboose rides $15, plus admission."),
 ("Does Polar Express admission include the museum?", "No. The show runs after the museum closes at 2 pm, and exhibit buildings stay closed for the evening. Buy a separate admission ticket if you want to tour in the morning; members get in free but still check in at Barber Junction."),
 ("How long is the Polar Express in Spencer?", "About 70 minutes, including two stage performances and the train ride, all on museum grounds. Arrive 45 minutes before your show to park and find your car's boarding line; trains cannot wait for late passengers."),
 ("Is there a Polar Express promo code for Spencer?", "The museum is publishing one: BELIEVE26 takes 15 percent off the December 10 show at 7:45 pm and the December 14 to 17 shows, valid through December 17, 2026. Rowan County Tourism's Stay and Play package also gives Standard Class tickets with a hotel stay."),
 ("How big is the roundhouse at the North Carolina Transportation Museum?", "The Bob Julian Roundhouse has 37 bays and about 100,000 square feet, and the museum calls it the largest remaining roundhouse in North America. It was built in 1924 and repaired steam locomotives until 1953; today it holds most of the rail collection around a turntable visitors can ride."),
 ("What was Spencer Shops?", "Southern Railway's big steam locomotive repair works, opened in 1896 on farmland north of Salisbury, roughly halfway between Washington and Atlanta. The largest first tract was Robert Partee's farm, bought quietly through former congressman John Steele Henderson. It employed about 3,000 people at its late-1940s peak, and the town of Spencer grew up around it."),
 ("What is in the Back Shop at the North Carolina Transportation Museum?", "The 1905 Back Shop, two football fields long, holds rail cars, Old Dominion Freight Line trucks, a 1928 Cheerwine delivery vehicle, a Brockway ladder truck, fire engines and a Piedmont Airlines DC-3 under restoration. Its painted &ldquo;Be Careful&rdquo; sign still shows on the wall."),
 ("What locomotives are at the North Carolina Transportation Museum?", "Steam engines include Atlantic Coast Line 4-6-0 No. 1031, Southern 2-8-0 No. 542, Seaboard Air Line 2-10-0 No. 544 and a Graham County Railroad Shay. Diesels include Southern E8A No. 6900, Atlantic Coast Line E3 No. 501, Southern FP7 No. 6133, Southern GP30 No. 2601, Norfolk and Western GP9 No. 620 and Amtrak F40PHR No. 307."),
 ("When did the North Carolina Transportation Museum open?", "Southern Railway deeded the first 4 acres to the state in 1977 and 53 more two years later. The first exhibit, People, Places and Time, opened in 1983; Barber Junction and the renovated roundhouse opened in 1996, and the Back Shop opened to visitors in 2009 and fully in 2017."),
 ("Does the North Carolina Transportation Museum offer tours?", "Yes. A free self-guided audio tour runs on the museum's app. Adult and senior groups can request guided tours, including the private cars Doris and Loretto, and schools can book Group Activity Days on most weekdays from March 1 to October 31. Contact Meghan DeLapp at 980-305-6298 or meghan.delapp@dncr.nc.gov."),
 ("Is the North Carolina Transportation Museum the same as the Salisbury transportation museum?", "Yes, people often call it that. The museum is in Spencer, which borders Salisbury in Rowan County, and Amtrak riders can get off at the Salisbury depot and take the Salisbury bus or trolley to the museum."),
 ("Can you have a birthday party at the North Carolina Transportation Museum?", "Yes, with the Birthday Caboose option, which has its own FAQ page on the museum's website. Read that first, then call 704-636-2889 or email info@nctransportationmuseum.org to book."),
 ("What was the America 250 event at the North Carolina Transportation Museum?", "In August 2026 the museum hosted the America 250 Locomotive Celebration, a three-day gathering of locomotives painted for the nation's 250th anniversary, in the same year Spencer Shops turned 130."),
 ("What train museums are near the North Carolina Transportation Museum?", "Hamlet Depot and Museums is about 69 miles southeast, Tweetsie Railroad about 76 miles northwest and the New Hope Valley Railway near Bonsal about 82 miles east. The Old Fort Railroad Museum and Raleigh's Pullen Park Train are each roughly 100 miles away."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">N.C. Transportation Museum: <em>{len(FAQ)} questions before you go</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "Polar Express nights"), ("story", "How Spencer Shops began"), ("trips", "The buildings and day train"), ("cars", "Admission"),
    ("year", "Calendar and alerts"), ("kids", "With kids"), ("before", "Before you go"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
OP = {"@id": U + '#operator'}
def tt(idk, name, desc, url, dur, offers=None):
    n = {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": OP, "touristType": "Families"}
    if dur: n["duration"] = dur
    if offers: n["offers"] = offers
    else: n["url"] = url
    return n
def offs(url, avail, rows):
    return [{"@type": "Offer", "name": nm, "price": p, "priceCurrency": "USD", "availability": avail, "url": url} for nm, p in rows]
trips = [
 tt('polar-express', 'THE POLAR EXPRESS Train Ride, Spencer', 'A 70-minute live show and train ride on the N.C. Transportation Museum grounds, with cocoa, a cookie, a reading of the book and a silver sleigh bell from Santa. Train A and Train B, through December 23, 2026.', PE, 'PT1H10M',
    offs(PE, 'https://schema.org/LimitedAvailability', [("Standard coach adult", "51.75"), ("Standard coach child 2 to 12", "45.50"), ("Deluxe coach adult", "66"), ("Deluxe coach child 2 to 12", "59.50")])),
 tt('museum-train', 'N.C. Transportation Museum train ride', 'A 25-minute train ride behind a vintage diesel around the 60-acre Spencer Shops site, sold with museum admission.', HRS, 'PT25M',
    offs(ETADM, 'https://schema.org/InStock', [("Admission and train, adult", "20"), ("Admission and train, senior or military", "18"), ("Admission and train, child 3 to 12", "16")]))]
found = False
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        found = True
        n['description'] = 'The N.C. Transportation Museum occupies the former Southern Railway Spencer Shops, opened in 1896 as the railroad\'s steam locomotive repair works between Washington and Atlanta, with a 37-bay roundhouse, the 1905 Back Shop, a 25-minute train ride and THE POLAR EXPRESS Train Ride each holiday season.'
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], "opens": "09:00", "closes": "14:00", "validFrom": "2026-12-10", "validThrough": "2026-12-23"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "12:00", "closes": "14:00", "validFrom": "2026-12-10", "validThrough": "2026-12-23"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Saturday"], "opens": "09:00", "closes": "17:00", "validFrom": "2026-12-26", "validThrough": "2026-12-31"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": "Sunday", "opens": "12:00", "closes": "17:00", "validFrom": "2026-12-26", "validThrough": "2026-12-31"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], "opens": "09:00", "closes": "17:00", "validFrom": "2027-01-01", "validThrough": "2027-02-28"}]
        n['telephone'] = '+1-704-636-2889'
        n['email'] = 'info@nctransportationmuseum.org'
        n['priceRange'] = '$8 to $20 admission; Polar Express from $45.50'
        n['isAccessibleForFree'] = False
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("Admission", "Adults 13 to 64 $10, seniors 65+ and military $9, ages 3 to 12 $8, under 3 and members free; plus N.C. sales tax"),
            ("Admission with train ride", "Adults $20, seniors and military $18, ages 3 to 12 $16"),
            ("Locomotive cab and caboose rides", "Standing cab $20, seated cab $25, caboose $15, plus admission"),
            ("Train ride schedule", "December 26 to 31, 2026 at 10, 11, 1 and 2 (Sundays 1, 2, 3); January and February Saturdays at 11, 1 and 2"),
            ("THE POLAR EXPRESS Train Ride 2026", "November 6 to December 23; Standard from $45.50, Deluxe from $59.50, First Class $79 a seat, Parlor $429 a table, fees included"),
            ("Site", "60 acres, seven historic shop buildings, 37-bay Bob Julian Roundhouse")]]
        n['image'] = [P_6133, P_542, P_HOP]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k", "#cars caption"]}
    if 'BlogPosting' in ts or 'Article' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "N.C. Transportation Museum, North Carolina Transportation Museum tickets, Spencer NC train ride, Polar Express Spencer NC, Bob Julian Roundhouse, Spencer Shops, 1 Samuel Spencer Drive, Back Shop, Salisbury train museum"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
assert found
ld['@graph'] = [n for n in ld['@graph'] if n.get('@type') != 'Event'] + trips
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- CSS / JS from A&M ----------
FONT = between(AM, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
CSS = between(AM, '<style id="amx-css">', '</style>')
REP = between(AM, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
JS = between(AM, '<script id="amx-js">', '</script>')
REP = '\n'.join(l for l in REP.split('\n') if not any(k in l for k in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'rtt-free', 'rtt-book')))
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
              'NAMES={"polar-express-2027":"Polar Express 2027 on sale","winter-train-rides":"Winter Train Rides","wine-dine":"Wine & Dine on the Rails","st-patricks":"St. Patrick\'s Day train","summer-fun":"Summer Fun Days","legends-lantern":"Legends by Lantern"}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"N.C. Transportation Museum: Polar Express nights, day train and admission in Spencer"'),
             ('"arkansas-missouri"', '"nc-transportation-museum"'), ('"amx-1"', '"amx-ncspencer-1"'), ('"ar-springdale"', '"nc-spencer"'),
             ('"Arkansas & Missouri Railroad"', '"N.C. Transportation Museum"'), ('"Springdale"', '"Spencer"'), ('"Arkansas"', '"North Carolina"'),
             ('"Pick at least one trip."', '"Tick at least one event."'),
             ('"The trips, cars and fares for the A&M train: "', '"Polar Express seats, the day train and admission in Spencer: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-ncsp">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.amx-trip__act:empty{display:none}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img{width:100%;height:auto}
.rtt-post.rtt-post.amx-page .amx-depots h3{margin-top:0}
.rtt-post.rtt-post.amx-page .amx-pe>li.is-open>b{color:var(--pine)}
.rtt-post.rtt-post.amx-page .amx-pe>li.is-full{opacity:.72}
.rtt-post.rtt-post.amx-page .amx-pe>li span strong{display:block;font-weight:700}
.rtt-post.rtt-post.amx-page .amx-tbl--3 table{table-layout:fixed;min-width:0}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + dm2 + ways + fares + year + kids + before + support + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-north-carolina"><span aria-hidden="true">&larr;</span> All train museums in North Carolina</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com/dp', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), len(FAQ))
