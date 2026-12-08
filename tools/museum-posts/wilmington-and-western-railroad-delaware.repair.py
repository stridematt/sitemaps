# Wilmington & Western v3 (Dec 8, 2026): A&M design system (amx), Christmas first, history, booking, then the rest.
# Keeps all researched Dec 8 content and booking links, and restores what the pre-upgrade page had:
# flip book, passport button, socials, Kelsey's Rally note + coloring pages + book CTA, claim box,
# More for train families, crosslinks, old sources, history facts and the extra FAQs.
import re, json, html as H
W = '/home/claude/museum-work/wilmington-and-western-railroad-delaware/'
SLUG = 'wilmington-and-western-railroad-delaware'
PAGE = 'https://www.rallytakesthetrain.com/museums/' + SLUG
cur = open(W + 'cur.html').read()
am = open('/home/claude/museum-work/ref/am.html').read()
du = open('/home/claude/museum-work/ref/du.html').read()

FH = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
def fh(item, label, key, go=True):
    cls = 'amx-btn amx-btn--go' if go else 'amx-link'
    return (f'<a class="{cls}" href="https://fareharbor.com/embeds/book/wwrr/items/{item}/{FH}" target="_blank" '
            f'rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{key}">{label}<span class="rtt-sr"> (opens in a new tab)</span></a>')
NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
def ext(href, label, cls='amx-link'):
    return f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'

# ---------- top wrapper (unchanged crumb, meta, lede) ----------
top_end = cur.find('<div class="rtt-post rtt-mu-page rtt-mp wwx-page">')
top = cur[:top_end]
top = top.replace('<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-', '<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top" id="rtt-mp-', 1)
top = top.replace('14 min read', '15 min read')

toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
 '<li><a href="#christmas">Santa and Holiday Lights trains, December 2026</a></li>'
 '<li><a href="#story">How the volunteers saved the line</a></li>'
 '<li><a href="#museum">Greenbank Station and its museum</a></li>'
 '<li><a href="#trips">Trains the rest of the year</a></li>'
 '<li><a href="#line">What you pass, Greenbank to Hockessin</a></li>'
 '<li><a href="#cars">Engines, coaches and private cars</a></li>'
 '<li><a href="#year">Ticket alerts for 2027</a></li>'
 '<li><a href="#kids">Which train for which kid</a></li>'
 '<li><a href="#before">Know before you go</a></li>'
 '<li><a href="#rally">A train book for the drive</a></li>'
 '<li><a href="#nearby">Nearby train museums</a></li>'
 '<li><a href="#faq">Questions riders ask</a></li></ol></nav>')

# ---------- 1. Christmas ----------
days = [
 ('10', 'Thu', '', '7:00, 8:30 pm'), ('11', 'Fri', '', '7:00, 8:30 pm'),
 ('12', 'Sat', '12:30 pm (waitlist), 2:00, 3:30 pm', '7:00, 8:30 pm'),
 ('13', 'Sun', '12:30, 2:00, 3:30 pm (waitlist)', '5:30, 7:00, 8:30 pm'),
 ('17', 'Thu', '', '5:30, 7:00, 8:30 pm'), ('18', 'Fri', '', '8:30 pm'),
 ('19', 'Sat', '12:30, 2:00, 3:30 pm', '7:00, 8:30 pm'), ('20', 'Sun', '12:30, 2:00, 3:30 pm', '5:30, 7:00, 8:30 pm'),
 ('23', 'Wed', '', '5:30, 7:00, 8:30 pm'), ('24', 'Thu', '10:30 am, 12:30, 2:00, 3:30, 5:30 pm', ''),
 ('25', 'Fri', 'No trains on Christmas Day', ''),
 ('26', 'Sat', '', '5:30, 7:00, 8:30 pm'), ('27', 'Sun', '', '5:30, 7:00, 8:30 pm'), ('28', 'Mon', '', '5:30, 7:00, 8:30 pm'),
 ('29', 'Tue', '', '5:30, 7:00 pm'), ('30', 'Wed', '', '5:30, 7:00 pm'), ('31', 'Thu', '', '5:30, 7:00, 8:30 pm')]
rows = ''
for d, wd, s, l in days:
    if d == '25':
        rows += f'<tr><th scope="row">Dec {d} <span>{wd}</span></th><td colspan="2">{s}</td></tr>'
    else:
        rows += f'<tr><th scope="row">Dec {d} <span>{wd}</span></th><td>{s or "&middot;"}</td><td>{l or "&middot;"}</td></tr>'

xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="amx-xmas-h"><h2 id="amx-xmas-h">Two Christmas trains from Greenbank</h2>
<p>December on the Wilmington &amp; Western means one train by daylight and one after dark, both from Greenbank Station and both about an hour out and back along Red Clay Creek. On the weekends before Christmas they run on the same day, so a family can meet Santa in the afternoon and come back for the lights at night.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>1</b><span>hour</span></div><div class="amx-trip__b"><h3>Santa Claus Special</h3><p class="amx-trip__k">December 12, 13, 19 and 20, plus Christmas Eve, in daylight</p><p>Santa rides along, stops at every seat with a treat for each child and poses for photos. The heated antique coaches fill fast on the two December weekends, and the 12:30 times were already waitlisted on some days when we looked.</p><p class="amx-trip__fare">Coach $29 adults 13 to 59, $28 seniors 60 and up, $25 children 2 to 12, under 2 free. The whole private parlor car is $700.</p><div class="amx-trip__act">{fh(707399, 'Book Santa coach seats', 'santa')}{fh(707400, 'Rent the parlor car', 'santa-parlor', False)}<a class="amx-link" href="/christmas-train-rides/delaware/santa-claus-special-wilmington">Our Santa Claus Special guide</a></div></div></li>
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>1</b><span>hour</span></div><div class="amx-trip__b"><h3>Holiday Lights Express</h3><p class="amx-trip__k">Most evenings December 10 to 31, at 5:30, 7:00 or 8:30 pm</p><p>Coaches strung inside and out with lights roll into the dark valley and back. Santa is not on this one, which makes it an easy pick for a date night or for families who already did their Santa visit. It keeps running after Christmas, right up to New Year&rsquo;s Eve.</p><p class="amx-trip__fare">Coach $20 adults 13 to 59, $19 seniors 60 and up, $18 children 2 to 12, a toddler on a lap free. A caboose for 15 to 20 people is $325 and the parlor car for 20 to 40 is $600.</p><div class="amx-trip__act">{fh(707402, 'Book Lights coach seats', 'lights')}{fh(707404, 'Caboose', 'lights-caboose', False)}{fh(707403, 'Parlor car', 'lights-parlor', False)}<a class="amx-link" href="/christmas-train-rides/delaware/holiday-lights-express-wilmington">Our Holiday Lights guide</a></div></div></li>
</ol>
<h3 class="amx-h3">Every December departure still on sale</h3>
<div class="amx-tbl amx-tbl--wwx"><table><caption class="rtt-sr">Wilmington and Western Christmas train departures, December 2026</caption><thead><tr><th scope="col">Day</th><th scope="col">Santa Claus Special</th><th scope="col">Holiday Lights Express</th></tr></thead><tbody>{rows}</tbody></table></div>
<p class="amx-note">Departures listed on the railroad&rsquo;s FareHarbor calendar on December 8, 2026; &ldquo;waitlist&rdquo; means that time was full that day. Fares from the same booking pages. A baby in a car seat on the Lights train needs its own free toddler seat. Times can change and seats sell out, so the booking page is the one to trust. Tickets are sold by the railroad through FareHarbor; Rally may earn a commission, at no cost to you.</p></section>'''

# ---------- 2. History ----------
tl = [('1867', 'Chartered to carry goods from the water-powered mills on Red Clay Creek down to the Port of Wilmington.'),
 ('1872', 'Opens October 19: three passenger trains and a mixed freight, six days a week, over nearly 20 miles from downtown Wilmington to Landenberg, Pennsylvania.'),
 ('1877', 'Construction debts bring foreclosure. Reorganized as the Delaware Western, it does well hauling kaolin clay, vulcanized fiber, snuff, iron and coal for the mills.'),
 ('1880s', 'The Baltimore &amp; Philadelphia, a Baltimore &amp; Ohio subsidiary, buys it. As the Landenberg Branch it is for a time the B&amp;O&rsquo;s most profitable branch.'),
 ('1923', 'The Brandywine Springs resort park, which filled summer trains with families escaping the heat, closes.'),
 ('1930', 'Passenger service ends September 28. As trucks take the freight, the branch is cut back to Southwood in the early 1940s and to Hockessin in the late 1950s.'),
 ('1966', 'Thomas C. Marshall Jr. and local rail fans, organized as Historic Red Clay Valley, Inc., lease the line from the B&amp;O on weekends and run steam trains between Greenbank and Mt. Cuba.'),
 ('1982', 'The Chessie System had filed to abandon the line in the mid-1970s; the group starts raising money at once and in August buys the remaining 10.2 miles.'),
 ('1999', 'Hurricane Floyd destroys two wooden bridges over the creek and damages eleven. Trains are back to Mt. Cuba on November 25, 2000.'),
 ('2003', 'On September 15 the remains of Tropical Storm Henri flood the creek, wash out six historic bridges and leave two miles of a ten-mile railroad.'),
 ('2007', 'June 30: the Royal Blue coaches roll into Hockessin behind engine 98 for the first time in almost four years.')]
story = '''<section class="rtt-mp-sec amx" id="story" aria-labelledby="amx-story-h"><h2 id="amx-story-h">A branch line its riders bought and rebuilt</h2>
<p>Plenty of tourist railroads run on borrowed track. This one belongs to the people who run it. Historic Red Clay Valley, Inc., a nonprofit, owns the railroad, and its members are the managers, conductors, engineers and shop mechanics; they also sell the tickets and keep up the track. Few heritage lines can say their volunteers bought the actual railroad, and this one still runs over the original 1867 route. Listings call it Delaware&rsquo;s only operating rail museum, and the line is on the National Register of Historic Places.</p>
<ul class="amx-cal amx-cal--tl" role="list">''' + ''.join(f'<li><b>{y}</b><span>{t}</span></li>' for y, t in tl) + '''</ul>
<p>Each rebuilt bridge was made to stand up to the next flood, and trains ran on whatever track was open while the work went on. Today regular steam and diesel trains use the full line again, and the railroad is now in its 59th year of tourist service.</p>
<h3 class="amx-h3">Historic Red Clay Valley and its volunteer crews</h3>
<p>The nonprofit&rsquo;s mission is to preserve and interpret the natural, cultural and railroad heritage of northern Delaware. Volunteers do everything from running the trains to fixing the track, and the railroad says it can always use more help; staff and volunteers give countless hours each year so that future generations can know the history, industry and beauty of the Red Clay Valley. You can support it by riding, becoming a member, donating or signing up to volunteer, and local businesses back it as corporate members. The gift shop at Greenbank is named for Bill Simpson, who grew up along the line and ran it as a volunteer for nearly 20 years.</p>
<div class="amx-show"><p><b>Help keep the valley&rsquo;s trains running</b><span>Sign up on the railroad&rsquo;s volunteer page, or tick the volunteering box on its contact form. Memberships and donations go through wwrr.com too.</span></p><a class="amx-btn" href="https://wwrr.com/volunteer/" target="_blank" rel="noopener">Volunteer with the W&amp;W<span class="rtt-sr"> (opens in a new tab)</span></a></div></section>'''

museum = '''<section class="rtt-mp-sec amx" id="museum" aria-labelledby="amx-mus-h"><h2 id="amx-mus-h">Greenbank Station and its museum</h2>
<p>Every trip starts at Greenbank, beside the tracks on Newport Gap Pike. Look up at the yellow and black arm on the tall pole by the platform: a restored semaphore signal from a B&amp;O branch in downtown Wilmington, rescued by a member, rebuilt by volunteers and put back to work here in 2012. It has given the signal for every departure since. The old Yorklyn station and a snuff cart from the Yorklyn mills were moved to Greenbank too.</p>
<p>The Red Clay Valley Visitor Center and Museum, inside that old Yorklyn station, has been closed for new exhibits since April 1, 2024, so for now the trains themselves are the museum. Many of the railroad&rsquo;s pieces are more than 100 years old, and its equipment pages tell the story behind each one. The railroad also keeps an Office and Education Center on Railroad Avenue, a sign that teaching kids about the valley is part of the job.</p></section>'''

# ---------- 3. Booking: rest of year, the line, cars, alerts ----------
trips = f'''<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="amx-trips-h"><h2 id="amx-trips-h">Trains the rest of the year</h2>
<p>The season starts in spring and runs to the end of December, with trains on nearly every weekend. Most event trips are about an hour and a half and a few run two and a half hours. Dates for 2027 were not posted when we checked on December 8, 2026; these are the trips on the railroad&rsquo;s booking list now.</p>
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>70</b><span>minutes</span></div><div class="amx-trip__b"><h3>Autumn Leaf Ramble</h3><p class="amx-trip__k">Fall, when the valley trees turn</p><p>Fall color along the creek, and one of the most popular ways to see the leaves near Wilmington. Dates are set each season and sell early; a picnic in the valley afterward rounds out the day.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="autumn">Email me when fall dates open</button></div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>75</b><span>minutes</span></div><div class="amx-trip__b"><h3>Ice Princess Express</h3><p class="amx-trip__k">Greenbank to just past Mt. Cuba and back</p><p>A themed ride that turns around past the Mt. Cuba grove without stopping there, a good length for small kids.</p></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>80</b><span>minutes</span></div><div class="amx-trip__b"><h3>Veterans Day train</h3><p class="amx-trip__k">November, 75 to 80 minutes</p><p>Veterans ride free. Steam engine 58 was dedicated as the Veteran&rsquo;s Locomotive in 1999.</p></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>3</b><span>hours</span></div><div class="amx-trip__b"><h3>Hockessin Breakfast Special</h3><p class="amx-trip__k">The whole line, aboard the 1929 Doodlebug</p><p>The long way to Hockessin in the self-propelled Pennsylvania Railroad car, with a stop in town. Trains that run this far stay about 30 minutes so you can walk to the shops and cafes.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="doodlebug">Email me about Doodlebug trips</button></div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>1&frac12;</b><span>hours, about</span></div><div class="amx-trip__b"><h3>Easter Bunny Express</h3><p class="amx-trip__k">Spring</p><p>The spring favorite with young riders and grandparents alike; a rider quoted on the railroad&rsquo;s homepage calls it adorable. Past summers have also brought Sunday picnic trains to the Mt. Cuba grove and craft beer evening trains for grown-ups.</p><div class="amx-trip__act"><button type="button" class="amx-btn" data-amx-alert="easter">Email me when Easter seats open</button></div></div></li>
</ol>
<p class="amx-note">Trip lengths from the railroad&rsquo;s FareHarbor booking list and Ask the Conductor page, checked December 8, 2026. Fares are posted with each run, and group fares are offered.</p></section>'''

stops = [
 ('Greenbank Station', 'Where every trip starts', 'The semaphore, the gift shop and the old Yorklyn station. Minutes out, the train makes its first crossing of Red Clay Creek.'),
 ('Greenbank Mills and Philips Farm', 'Right after the first creek crossing', 'The only mill left of the dozens that lined the line in the late 1800s; moving their goods to the Port of Wilmington is why the railroad was built. The community took its name from the mansion a mill owner&rsquo;s son built above it in 1852.'),
 ('Brandywine Springs Park', 'A lost amusement park', 'Families once rode this line to a resort with a fun house, pony rides, a dance hall, a lake and a bandstand. It closed in 1923; it is a county park now and only stone foundations remain.'),
 ('Faulkland', 'Backyards and waving neighbors', 'After another creek crossing the tracks run right behind the Brookmeade neighborhoods, and people often come out to wave. Oliver Evans built a grist mill here and changed milling with machines that took over the heaviest work. Next comes the old Hercules Research Center.'),
 ('Wooddale', 'The most dramatic mile', 'Across Lancaster Pike the train squeezes through the Wooddale Rock Cut, a tunnel without a roof where the stone comes within five feet of the cars. Then the Wooddale Covered Bridge, one of three in Delaware, and the 175-foot wall of the old quarry. The Delaware Rolling Mills here made every shovel used to dig the Chesapeake and Delaware Canal.'),
 ('Barley Mill', 'The one straight stretch', 'The woods open into fields and the track runs straight for half a mile, the longest straight piece on a line that otherwise follows every bend of the creek.'),
 ('Mt. Cuba Picnic Grove', 'Picnic stop on the creek bank', 'Much of the land belongs to the Mt. Cuba Center, 650 acres kept for native Piedmont plants. Some trips let you off at the grove for half an hour; there are no restrooms there. Leaving, the train crosses the creek again and threads the Mt. Cuba Rock Cut, dug by hand with picks and black powder at such cost that the first owners went bankrupt.'),
 ('Ashland', 'The iron bridge', 'Bridge 11A, an iron truss you can see from the coach windows, is the only iron bridge on the railroad. The line skirts the Ashland Nature Center, then runs beside Creek Road, where drivers and cyclists slow down to wave.'),
 ('Yorklyn', 'Snuff mills and the start of the climb', 'Home of what was the largest snuff mill in the world, and where the modern railroad was born: its first steam engine and coaches were delivered here. The creek and the tracks part ways, and the line curves west past the old vulcanized fiber plant and up Hockessin Hill, a 1.75 percent grade.'),
 ('Hockessin', 'End of the line', 'Kaolin, a fine white clay valued for china, was dug here from 1820 and went to port on this railroad; you pass one of the old open pits coming into town.')]
line = '''<section class="rtt-mp-sec amx" id="line" aria-labelledby="amx-line-h"><h2 id="amx-line-h">Ten miles up the Red Clay Valley</h2>
<p>The railroad owns 10.2 miles of track from Greenbank to Hockessin, and almost all of it follows Red Clay Creek, crossing it again and again on rebuilt bridges. The hour-long Christmas trains go out and back from Greenbank; the longer trips run on toward Hockessin. On most trips a narrator points things out. In order, here is what you pass.</p>
<dl class="amx-roster">''' + ''.join(f'<div><dt><b>{n}</b><span>{k}</span></dt><dd>{d}</dd></div>' for n, k, d in stops) + '''</dl>
<p class="amx-note">From the railroad&rsquo;s own route tour, read December 8, 2026.</p></section>'''

eng = [
 ('58', '0-6-0 steam switcher, Baldwin 1907. In service', 'Built in Philadelphia by the Baldwin Locomotive Works for a Georgia railroad, then the U.S. Army, a Virginia short line and a Lynchburg paper mill. A sturdy coal-burning yard engine, donated in 1997, back in steam in 1998 and dedicated as the Veteran&rsquo;s Locomotive in 1999.'),
 ('98', '4-4-0 American steam, Alco 1909. In federal inspection', 'The passenger-style engine of the steam pair, a Mississippi Central engine bought by the Marshall family in 1960 and running here from 1972. Off the line since 2017 while it is taken apart for its 1,472-day inspection. The railroad&rsquo;s photos often show it crossing Red Clay Creek with 58.'),
 ('92', '2-6-0 Mogul steam, Canadian Locomotive Co. 1910. Awaiting restoration', 'The group&rsquo;s first steam locomotive, bought in 1959. It waits in the yard for a large donation; its sisters run at Strasburg and Middletown.'),
 ('8408', 'SW1 diesel, Electro-Motive 1940. In service', 'Built for the B&amp;O, it worked Wilmington&rsquo;s Wilsmere Yard and this branch until 1982, the only engine here that has spent its whole working life in the valley. Back in B&amp;O blue after a $450,000 rebuild and in service again from May 26, 2016.'),
 ('114', 'SW1 diesel, Electro-Motive 1940. In service', 'A Lehigh Valley switcher found stored on a siding in Snow Hill, Maryland, restored by volunteers and pulling passengers here since September 26, 1993.'),
 ('9115', 'S2 diesel, Alco 1949. Bought back in 2023', 'Once this railroad&rsquo;s No. 3, traded away in 1992 and bought back in B&amp;O paint for the heavier trains. Its page last said it was being readied for the trip to Delaware.'),
 ('4662', 'Doodlebug railcar, Pullman and Brill 1929. In service', 'Part locomotive and part passenger coach, a Pennsylvania Railroad car with its own engines, 60 plush seats in a polished wood interior and a restroom. Named The Paul Revere in 1990 for the copper company grant that restored it. The railroad calls it its most unusual piece of equipment, and it is the one car with air conditioning.'),
 ('410, 571, 581, 603', 'Boonton coaches, Pullman 1914 and 1915. In service', 'Open-platform commuter cars from the Lackawanna&rsquo;s Boonton Branch in New Jersey, bought in the early 1960s, some for $700 each, and carrying passengers here since May 1966 on their original walkover seats.'),
 ('6795', 'Parlor car, Pullman 1930. In service', 'A Lackawanna electric commuter car with a top speed of 67 mph, bought in 1991 and turned into the private party car.'),
 ('Cabooses', 'The little red ones. Rentable', 'The railroad explains why cabooses mattered so much to the crews who once rode at the back of freight trains. Today you can rent one for your own group.')]
cars = '''<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="amx-cars-h"><h2 id="amx-cars-h">Engines, coaches and private cars</h2>
<p>Most trains go behind one of the 1940 diesels, and some behind coal-burning steam engine 58 or in the Doodlebug. The railroad does not promise a particular engine ahead of time and can swap engines and coaches when it has to, so if steam matters to your family, call the office before you book.</p>
<dl class="amx-roster">''' + ''.join(f'<div><dt><b>{n}</b><span>{k}</span></dt><dd>{d}</dd></div>' for n, k, d in eng) + '''</dl>
<h3 class="amx-h3">Riding as a group</h3>
<div class="amx-tbl"><table><caption class="rtt-sr">Private cars on the Wilmington and Western</caption><thead><tr><th scope="col">Car</th><th scope="col">People</th><th scope="col">Lights train</th><th scope="col">Santa train</th><th scope="col">Good to know</th></tr></thead><tbody>
<tr><th scope="row">Red caboose</th><td>15 to 20</td><td>$325</td><td>&middot;</td><td>Has its own restroom; no wheelchair lift</td></tr>
<tr><th scope="row">Parlor car 6795</th><td>20 to 40</td><td>$600</td><td>$700</td><td>Wheelchair lift boards here</td></tr>
</tbody></table></div>
<p>A caboose or the parlor car can be rented on most regular trains through the year, and whole trains can be chartered; the railroad posts no set birthday package, but call the office about a party. Adults 18 and up can also ride in a locomotive cab for an extra charge, booked ahead by phone.</p>
<p class="amx-note">Status as the railroad&rsquo;s equipment pages list it and December fares from FareHarbor, checked December 8, 2026.</p></section>'''

year = '''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="amx-year-h"><h2 id="amx-year-h">The Red Clay Valley year</h2>
<ul class="amx-cal" role="list"><li><b>Spring</b><span>Easter Bunny Express, the start of the regular season</span></li><li><b>Summer</b><span>Weekend trips, Doodlebug runs to Hockessin, picnic stops at Mt. Cuba</span></li><li><b>Fall</b><span>Autumn Leaf trains and the Veterans Day train</span></li><li><b>December</b><span>Santa Claus Special and Holiday Lights Express</span></li><li><b>Anytime</b><span>Caboose and parlor car rentals, charters, cab rides</span></li></ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="amx-alert-h"><h3 id="amx-alert-h">Get one email when 2027 tickets open</h3><p>Pick the trains you would ride. We check the railroad&rsquo;s calendar and write when seats go on sale.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend><label><input type="checkbox" name="s" value="easter" checked><span>Easter Bunny Express</span></label><label><input type="checkbox" name="s" value="autumn"><span>Autumn Leaf trains</span></label><label><input type="checkbox" name="s" value="doodlebug"><span>Doodlebug and Hockessin trips</span></label><label><input type="checkbox" name="s" value="santa-2027"><span>Santa Claus Special 2027</span></label><label><input type="checkbox" name="s" value="lights-2027"><span>Holiday Lights Express 2027</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Email me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Free, from Rally Takes the Train, not the railroad. Unsubscribe anytime. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>'''

# ---------- 4. Kids, before you go ----------
kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="amx-kids-h"><h2 id="amx-kids-h">Which train for which kid</h2>
<ul class="amx-age" role="list"><li><b>Under 2</b><span>Free on the Santa train. On the Lights train a toddler rides on a lap; a car seat needs its own free toddler seat.</span></li><li><b>2 to 5</b><span>An hour at Christmas, or the Easter Bunny Express. Long enough to feel like an adventure, short enough to end happy.</span></li><li><b>6 to 9</b><span>The 70 to 80 minute fall and themed trips, with the rock cuts and creek crossings to watch for.</span></li><li><b>10 and up</b><span>The three-hour Hockessin Breakfast Special in the Doodlebug, with a walk around town.</span></li></ul>
<p>Plan on about half a day once you count parking, ticket pickup and the ride. It suits toddlers to grandparents, and steam fans of every age. Riders keep mentioning the volunteers: friendly with kids, happy to help families find seats, and quick to snap a group photo. One review on the railroad&rsquo;s homepage calls it one of the best, friendliest railroads on the East Coast.</p>
<ul class="amx-dos" role="list"><li><b>Restrooms</b> are in every coach and caboose and at Greenbank Station, but not at the Mt. Cuba grove.</li><li><b>Snacks:</b> bring your own food and drinks aboard. The gift shop sells drinks and snacks, and food trucks come on some dates.</li><li><b>Steps:</b> the coaches are antique cars with steps up at boarding, so be ready to lift little ones and fold strollers first.</li><li><b>Warm and cool:</b> coaches are heated in cold months. They have no air conditioning but the windows open; only the Doodlebug is air conditioned.</li><li><b>What they will love:</b> the rock cuts, where the stone wall slides past a few feet from the window, and the neighbors in Faulkland who wave from their yards.</li><li><b>Pets</b> are not allowed aboard. Service dogs are welcome.</li></ul></section>'''

before = '''<section class="rtt-mp-sec amx" id="before" aria-labelledby="amx-before-h"><h2 id="amx-before-h">Know before you go</h2>
<div class="amx-depots"><div><h3>Greenbank Station</h3><p>2201 Newport Gap Pike, Wilmington, DE 19808, on Delaware Route 41 North near Greenbank Park and Prices Corner, about 1,000 feet north of Route 2, Kirkwood Highway. Free parking. From I-95, take Exit 5B to Route 141 North, then Exit 6B to Route 2 West, and turn right onto Route 41 North at the third light; the station is at the bottom of the hill on the right.</p><a class="amx-link" href="https://www.google.com/maps/search/?api=1&amp;query=Greenbank%20Station%2C%202201%20Newport%20Gap%20Pike%2C%20Wilmington%2C%20DE%2019808" target="_blank" rel="noopener">Directions to Greenbank<span class="rtt-sr"> (opens in a new tab)</span></a></div><div><h3>Office and Education Center</h3><p>1601 Railroad Avenue, Wilmington, DE 19808. The business office, open Monday to Friday, 10 am to 4 pm, and closed on weekends and holidays. You do not board here.</p><a class="amx-link" href="tel:+13029981930">Call (302) 998-1930</a></div></div>
<ul class="amx-dos" role="list"><li><b>When you book:</b> seats are assigned. To sit with another family, name them in the Seat With box or ask at least 5 days ahead; to add people to a reservation later, call the office so your group stays together.</li><li><b>Arrive 30 minutes early.</b> The station opens an hour before the first train of the day.</li><li><b>Collect paper tickets</b> at the counter under your last name at least 15 minutes before departure; they are not mailed or emailed. Seats not claimed 5 minutes before departure can go to walk-ups, and unclaimed tickets are not refunded.</li><li><b>Trains leave on time</b> and run rain or shine.</li><li><b>Changing plans:</b> call at least 48 hours before the day of your ride, on a weekday.</li><li><b>Wheelchairs:</b> a lift boards wheelchairs into the coaches and parlor car, not the cabooses. Doorways are 24 inches wide, and there is no lift at Mt. Cuba or Hockessin.</li><li><b>Gift shop:</b> opens about an hour before the first daytime train on Fridays, Saturdays and Sundays, and for the Holiday Lights Express. Toys, whistles, engineer hats, ornaments and Thomas the Tank Engine things. No ATM and no cash back.</li><li><b>Questions:</b> the ticket email and contact form are not read evenings or weekends, so ask early in the week, and read the Ask the Conductor page first.</li></ul>
<div class="amx-follow"><p><b>Wilmington &amp; Western Railroad</b><span>Follow along for new dates and photos of the trains on the creek, or join the railroad&rsquo;s email list at wwrr.com to hear about new trains before they sell out.</span></p><div class="amx-share__b">''' + \
 ext('https://wwrr.com/', 'wwrr.com', 'amx-chip') + \
 ext('https://www.facebook.com/WilmingtonWestern', 'Facebook', 'amx-chip') + \
 ext('https://www.instagram.com/wilmingtonwestern/', 'Instagram', 'amx-chip') + \
 ext('https://www.tripadvisor.com/Attraction_Review-g34059-d286198-Reviews-Wilmington_and_Western_Railroad-Wilmington_Delaware.html', 'Tripadvisor', 'amx-chip') + \
 '''</div><p class="rtt-mp-row amx-pass"><button type="button" class="rtt-mu-pass" data-pass="DE:wilmington-and-western-railroad-delaware" aria-pressed="false"><span class="rtt-mu-pass__ic" aria-hidden="true"></span><span class="rtt-mu-pass__t">We&rsquo;ve been here</span></button></p></div></section>'''

# ---------- flip book (raw site template, outside the article styles, as on the original page) ----------
fb = du[du.find('<link href="https://fonts.googleapis.com/css2?family=Fraunces'):du.find('<div class="rtt-post rtt-mu-page rtt-mp">')]
fb = fb.replace('Taking the kids to Delaware &amp; Ulster Railroad?', 'Taking the kids to Wilmington &amp; Western Railroad?').replace('for the drive to Arkville.', 'for the drive to Wilmington.')
assert 'Wilmington' in fb and 'Ulster' not in fb and 'Arkville' not in fb
o = open(W + 'orig.html').read()
assert re.findall(r'<figure class="rtt-pg".*?</figure>', fb, re.S) == re.findall(r'<figure class="rtt-pg".*?</figure>', o, re.S)

# ---------- Rally section (Kelsey's words kept), more links, claim ----------
rally = o[o.find('<section class="rtt-mp-sec rtt-mp-rally rtt-rv" aria-labelledby="rally">'):o.find('<div class="rtt-route-more">')]
rally = rally.replace('<section class="rtt-mp-sec rtt-mp-rally rtt-rv" aria-labelledby="rally">', '<section class="rtt-mp-sec amx amx-rally rtt-mp-rally" id="rally-sec" aria-labelledby="rally">')
rally = rally.replace('The Wilmington & Western follows', 'The Wilmington &amp; Western follows')
assert 'I made a <a href="/coloring-pages">coloring page</a>' in rally
more = o[o.find('<div class="rtt-route-more">'):o.find('<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">')]
claim = ('<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim"><p class="rtt-post__box-k">Work or volunteer at Wilmington &amp; Western Railroad?</p>'
 '<p>We want this page to be the best introduction to your museum on the web. Send new hours, event dates, corrections or photos to '
 '<a href="mailto:kelsey@rallytakesthetrain.com?subject=Update%20for%20Wilmington%20%26%20Western%20Railroad%20page">kelsey@rallytakesthetrain.com</a>'
 ' and we will update it. You are welcome to share this page with your members.</p></div>')

# ---------- nearby, share, sources, FAQ ----------
ns = cur.find('<section class="rtt-mp-sec rtt-rv wwx-near" aria-labelledby="nearby">'); ne = cur.find('</section>', ns) + 10
near = cur[ns:ne].replace(' wwx-near', '')
share = f'''<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/Rally_Takes_The_Train_Page_8.png" alt="" width="800" height="800" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Send this to whoever is coming along</h2><p>The December departures, fares and what you pass on the way, in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + \
 ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{" target=\"_blank\" rel=\"noopener\"" if k not in ("sms","email") else ""} href="#">{l}</a>' for k, l in
   [('sms','Text'),('whatsapp','WhatsApp'),('facebook','Facebook'),('pinterest','Pinterest'),('email','Email'),('x','X'),('threads','Threads'),('bluesky','Bluesky'),('reddit','Reddit')]) + '</div></div></aside>'
ss = cur.find('<details class="rtt-post__box rtt-mu-src">'); se = cur.find('</details>', ss) + 10
src = cur[ss:se]
src = src.replace('</ul>', '<li><a href="https://wwrr.com/" target="_blank" rel="noopener">Wilmington &amp; Western Railroad official website<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
  '<li><a href="https://www.facebook.com/WilmingtonWestern" target="_blank" rel="noopener">Wilmington &amp; Western Railroad on Facebook<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
  '<li><a href="https://www.instagram.com/wilmingtonwestern/" target="_blank" rel="noopener">Wilmington &amp; Western Railroad on Instagram<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
  '<li><a href="https://www.tripadvisor.com/Attraction_Review-g34059-d286198-Reviews-Wilmington_and_Western_Railroad-Wilmington_Delaware.html" target="_blank" rel="noopener">Wilmington &amp; Western Railroad on Tripadvisor<span class="rtt-sr"> (opens in a new tab)</span></a></li>'
  '<li><a href="https://en.wikipedia.org/wiki/Wilmington_and_Western_Railroad" target="_blank" rel="noopener">Wikipedia: Wilmington and Western Railroad<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul>', 1)
src = src.replace('Schedule, fares, equipment status and policies checked December 8, 2026.', 'Schedule, fares, equipment status and policies checked December 8, 2026. Early history also from Wikipedia, first checked October 19, 2026.')

faq = json.load(open(W + 'faq_cur.json'))
faq[0][1] = faq[0][1].replace('The calendar near the top of this page shows each day', 'The departures table near the top of this page lists each day')
faq += [
 ('Is the Wilmington &amp; Western good for toddlers?', '<p>Yes. The Christmas trains and the Easter Bunny Express are about an hour and aimed at families, every coach has a restroom, and the crews are known for being patient with little ones. The antique coaches have steps at boarding, so be ready to lift small children and fold strollers before you climb aboard.</p>'),
 ('Can you have a birthday party on the Wilmington &amp; Western?', '<p>There is no set party package online, but you can rent a red caboose for 15 to 20 people or the parlor car for 20 to 40 on most regular trains, or charter a whole train. Call the office at (302) 998-1930, Monday to Friday from 10 am to 4 pm, to ask about your date.</p>'),
 ('Does the Wilmington &amp; Western run fall foliage trains?', '<p>Yes. The Autumn Leaf Ramble is 70 minutes of fall color along Red Clay Creek, and it is one of the most popular ways to see the leaves near Wilmington. Dates are set each season and sell early; you can get an email from us when the 2027 dates open.</p>'),
 ('What is the Doodlebug?', '<p>A self-propelled 1929 Pennsylvania Railroad railcar, part locomotive and part passenger coach, with 60 plush seats in a polished wood interior and its own restroom. The railroad calls it its most unusual piece of equipment. It runs on selected trips such as the Hockessin Breakfast Special.</p>'),
 ('How old is the Wilmington &amp; Western Railroad?', '<p>The line was chartered in 1867 and opened on October 19, 1872. It became the Baltimore &amp; Ohio&rsquo;s Landenberg Branch, carried tourists from 1966, and was bought by its volunteers in 1982. It is listed on the National Register of Historic Places.</p>'),
 ('Who runs the Wilmington &amp; Western Railroad?', '<p>Historic Red Clay Valley, Inc., a nonprofit formed in the 1960s by Thomas C. Marshall Jr. and local rail enthusiasts. Its mission is to preserve and interpret the natural, cultural and railroad heritage of northern Delaware, and its volunteers run the trains, keep up the equipment and repair the track.</p>'),
 ('How can I volunteer at the Wilmington &amp; Western?', '<p>Sign up through the volunteer page at wwrr.com or tick the volunteering box on its contact form. Becoming a member or donating are other ways to help, and local businesses can join as corporate members.</p>'),
 ('Where can I see photos of the Wilmington &amp; Western?', '<p>The railroad posts photos on its website, Facebook page and Instagram account, including engines crossing Red Clay Creek, and Tripadvisor reviewers share their own. For your own pictures, the fall foliage runs are the prettiest time in the valley.</p>'),
 ('What train museums are near the Wilmington &amp; Western?', '<p>The Marshall Steam Museum at Auburn Heights in Yorklyn is about 6 miles away, with Stanley steam cars and a miniature coal-fired railroad. In Pennsylvania the West Chester Railroad is about 16 miles off, and Strasburg, about 33 miles away, has the Railroad Museum of Pennsylvania, the Strasburg Rail Road and the National Toy Train Museum.</p>')]
N = len(faq)
faqh = (f'<h2 id="faq">Wilmington &amp; Western Railroad: <em>{N} questions riders ask</em></h2><div class="rtt-post__faq">' +
        ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary>{a}</details>' for i, (q, a) in enumerate(faq)) + '</div>')
crumb = '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-delaware">Back to train museums in Delaware</a></nav>'

# ---------- JSON-LD ----------
g = json.load(open(W + 'ld_cur.json'))
def txt(h): return re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', h))).strip()
for n in g['@graph']:
    if n.get('@type') == 'FAQPage':
        n['mainEntity'] = [{"@type": "Question", "@id": f"{PAGE}#faq-{i+1}", "url": f"{PAGE}#faq-{i+1}", "name": txt(q), "answerCount": 1,
            "acceptedAnswer": {"@type": "Answer", "url": f"{PAGE}#faq-{i+1}", "text": txt(a)}} for i, (q, a) in enumerate(faq)]
    if isinstance(n.get('@type'), list) and 'Museum' in n['@type']:
        n['description'] = n['description'].rstrip('.') + '. The line is listed on the National Register of Historic Places.'
assert not any(x.get('@type') == 'Event' for x in g['@graph'])
ld = '<script type="application/ld+json">' + json.dumps(g, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- CSS / JS from A&M ----------
cs = am.find('<link rel="preconnect" href="https://fonts.googleapis.com">'); ce = am.find('<script id="amx-js">')
amcss = am[cs:ce]
js = am[ce:am.find('</script>', ce) + 9]
rep = [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
        'NAMES={"easter":"Easter Bunny Express","autumn":"Autumn Leaf trains","doodlebug":"Doodlebug and Hockessin trips","santa-2027":"Santa Claus Special 2027","lights-2027":"Holiday Lights Express 2027"}'),
 ('var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"',
  'var U="https://www.rallytakesthetrain.com/museums/wilmington-and-western-railroad-delaware",T="Wilmington & Western Railroad: Santa train, Holiday Lights Express and the ride up the Red Clay Valley"'),
 ('museum:"arkansas-missouri"', 'museum:"wilmington-western"'), ('item_id:"arkansas-missouri"', 'item_id:"wilmington-western"'),
 ('city:"Springdale"', 'city:"Wilmington"'), ('b.set("city","Springdale")', 'b.set("city","Wilmington")'),
 ('state:"Arkansas"', 'state:"Delaware"'), ('b.set("gate_version","amx-1")', 'b.set("gate_version","wwx-amx-1")'),
 ('b.set("ride_id","ar-springdale")', 'b.set("ride_id","de-santa")'), ('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","Wilmington & Western Railroad")'),
 ('b.set("town","Springdale")', 'b.set("town","Wilmington")'), ('b.set("state","Arkansas")', 'b.set("state","Delaware")'),
 ('ride:"ar-springdale"', 'ride:"de-santa"'), ('encodeURIComponent("The trips, cars and fares for the A&M train: ")', 'encodeURIComponent("The Wilmington & Western Christmas trains, fares and route: ")')]
for a, b in rep:
    c = js.count(a); assert c >= 1, a; js = js.replace(a, b)
assert 'Springdale' not in js and 'arkansas' not in js.lower(), re.findall(r'.{30}(?:Springdale|rkansas).{30}', js)
extra = '''<style id="wwx-amx-extra">
.rtt-post.rtt-post .amx-tbl--wwx td{font:700 15px/1.4 "Nunito",sans-serif!important;white-space:normal!important;font-stretch:100%}
.amx-tbl--wwx table{min-width:0}
.amx-tbl--wwx tbody th span{display:block;font-weight:700;font-size:12.5px;color:var(--mute)}
.rtt-post.rtt-post .amx ul.amx-cal--tl>li{padding-right:18px!important}
.amx-follow{margin:22px 0 0;padding:18px 20px;border:2px solid var(--ink);background:var(--tint)}
.rtt-post.rtt-post .amx-follow>p{margin:0!important;font-size:15px;line-height:1.5}
.amx-follow>p>b{display:block;font:800 22px/1.1 "Archivo",sans-serif;font-stretch:72%}
.amx-follow .amx-share__b{margin-top:12px}
.rtt-post.rtt-post .amx-follow p.amx-pass{margin:14px 0 0!important}
.amx-page .rtt-mu-pass{border-radius:3px;border-color:var(--ink);font-family:"Nunito",sans-serif;font-weight:800}
.amx-page .rtt-mu-pass:hover{background:var(--tint)}
.rtt-post.rtt-post .amx-rally>h2{font-size:clamp(30px,4.8vw,42px)!important;line-height:1.02!important;margin:0 0 14px!important;padding-top:18px!important;border-top:6px solid var(--red)}
.rtt-post.rtt-post .amx-rally>h2 em{font-style:normal!important;color:var(--red)!important}
.amx-page .rtt-free{border-radius:3px;border:2px dashed var(--brass);background:#fffdf8}
.amx-page .rtt-free__btn,.amx-page .rtt-post__cta .rtt-post__btn{border-radius:3px!important;background:var(--red)!important;border-color:var(--red)!important;color:#fff!important}
.amx-page .rtt-post__cta{border-radius:3px;border:2px solid var(--ink)}
.amx-page .rtt-mp-claim{border-radius:3px!important;border:2px solid var(--ink)!important;background:var(--tint)!important}
.amx-page .rtt-route-more{border-top:6px solid var(--red)}
.rtt-post.rtt-post .amx-page>h2#faq,.rtt-post.rtt-post.amx-page>h2#faq{font-family:"Archivo","Nunito",sans-serif!important;font-stretch:72%;font-weight:800!important}
#rtt-look-inside{--coral-text:#8c1005}
#rtt-look-inside .rtt-s1__title{font-family:"Archivo","Nunito",sans-serif;font-stretch:72%;font-weight:800}
</style>'''

# xl crosslinks from the original
xs = o.find('<section class="rtt-xl"'); xl_style_s = o.rfind('<style', 0, xs)
xl = o[xl_style_s:]
assert xl.count('<section class="rtt-xl"') == 1

A = '<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">'
body = (top + A + toc + xmas + story + museum + trips + line + cars + year + kids + '</div>\n' + fb +
        A + before + rally + near + share + more + claim + src + faqh + crumb + ld + '</div>' + amcss + extra + js + '\n' + xl)
for bad in ['—', '–', '!', 'magical', 'Magical']:
    vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', '', body)
    vis = re.sub(r'<!--[\s\S]*?-->', '', vis)
    vis = H.unescape(re.sub(r'<[^>]+>', ' ', vis))
    assert bad not in vis, (bad, vis[max(0, vis.find(bad)-80):vis.find(bad)+40])
open(W + 'v3.html', 'w').write(body)
print('ok', len(body), 'faq', N)
