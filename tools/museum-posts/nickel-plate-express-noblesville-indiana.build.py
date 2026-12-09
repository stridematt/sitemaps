import json, re, html as H
SLUG='nickel-plate-express-noblesville-indiana'
W=f'/home/claude/museum-work/{SLUG}/'; AM=W+'am/'
U='https://www.rallytakesthetrain.com/museums/'+SLUG
XP='/christmas-train-rides/indiana/reindeer-express-noblesville'
SR='<span class="rtt-sr"> (opens in a new tab)</span>'
FHQ='asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
def fh(pk): return f'https://fareharbor.com/embeds/book/nickelplateexpress/items/{pk}/?{FHQ}'
def fhb(pk,label,k,cls="amx-btn amx-btn--go"): return f'<a class="{cls}" href="{fh(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
def ext(href,label,cls="amx-link"): return f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{SR}</a>'
al=lambda k,label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'
IMG='https://nickelplateexpress.com/wp-content/uploads/sites/7908/'
def ph(path,w,h,alt,cap,credit="Nickel Plate Express"):
    return f'<figure class="amx-ph"><img src="{IMG}{path}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async"><figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>'

OLD=open(W+'orig.html').read()
iS1=OLD.find('<!-- /rtt-post: flip book'); iMain=OLD.find('<div class="rtt-post rtt-mu-page rtt-mp">',iS1)
assert iS1>0 and iMain>0
head=OLD[:iS1]
assert 'rtt-mu-pass' in head and 'rtt-mp-glance' in head and 'coloring' not in head
tail=OLD[OLD.find('<!-- rtt-crosslinks -->'):]
assert 'coloring' not in tail.lower() and 'amazon' not in tail.lower()
head=head.replace('<div class="rtt-post rtt-mu-page rtt-mp" id=','<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top" id=',1)
for a,b in [
 ('Updated October 19, 2026 &middot; 13 min read','Updated December 8, 2026 &middot; 14 min read'),
 ('<dd>Rides run on scheduled dates; see the online calendar</dd>','<dd>No walk-up hours. Each ride runs on set dates, with times on the railroad&rsquo;s booking calendar (Eastern Time)</dd>'),
 ('<dd>Varies by ride, from about $20 (Fall Foliage Express) to $95 (Reindeer Express) as of October 2026</dd>','<dd>Set by the ride. December 2026: Reindeer Express from $95 for two Standard seats, Holiday Lights Railbike from $24.95. Early 2027: Read and Ride from $20</dd>'),
 ('<dd>Fall Foliage Express, Trick or Treat on the Rails, Reindeer Express, Bourbon n&#x27; Blues, Terror in Transylvania, Holiday Cheers, Ho Ho Homicide Express</dd>','<dd>Reindeer Express and Holiday Lights Railbike Adventure in December; Valentine&rsquo;s Express in February; Fall Foliage Express and Trick or Treat on the Rails in autumn; adult nights such as Holiday Cheers, Ho Ho Homicide Express, Bourbon n&#x27; Blues and Terror in Transylvania</dd>'),
 ('Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.','Dates and prices as the railroad posts them, checked December 8, 2026. Confirm before you go.'),
]:
    assert head.count(a)==1,a; head=head.replace(a,b)

toc='<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'+''.join(f'<li><a href="#{a}">{b}</a></li>' for a,b in [("xmas","Santa rides upstairs: the Reindeer Express"),("story","A heritage railroad younger than its riders"),("line","Up the old Nickel Plate from Forest Park"),("roster","Four engines and a Budd double-decker"),("after","Rides after the holidays"),("calendar","The Nickel Plate calendar"),("kids","Matching the ride to your kids"),("before","Before you drive to Forest Park"),("nearby","More rail history near Noblesville"),("faq","Questions from parents")])+'</ol></nav>'

# ---------- 1. Christmas ----------
tiers=[("Standard, group of 2","$95","2","3 and up","Coach seats in pairs facing the seat ahead. Chocolate milk and a cookie. Under 2 rides free on a lap, Standard only."),
("Standard, group of 4","$180","4","3 and up","Two pairs facing each other, so the family can see each other the whole ride."),
("Platinum table for 4","$210","4","Own seat","Reporter Lounge car, sold by the table. Hot chocolate. No lap children."),
("Diamond table for 2","$142","2","Own seat","Duke Dining Car: priority boarding, hot chocolate in a souvenir mug. No lap children."),
("Diamond table for 4","$284","4","Own seat","Same car and perks for four, directly across the aisle from the tables for two."),
("Private caboose","$800","20","All","A decorated caboose behind the train. Santa visits it just before departure, so come early.")]
tbl='<div class="amx-tbl"><table><caption class="rtt-sr">Reindeer Express seat classes and prices, December 2026</caption><thead><tr><th scope="col">Seat</th><th scope="col">Price</th><th scope="col">Seats</th><th scope="col">Ages</th><th scope="col">What you get</th></tr></thead><tbody>'+''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td><td>{d}</td><td>{e}</td></tr>' for a,b,c,d,e in tiers)+'</tbody></table></div>'
adult=[("Holiday Cheers","December 10","21 and over. Holiday music, a sweet treat and a wine glass to keep; the bar takes cards only. From $55."),
("Holiday Trivia","December 10","21 and over. Ninety minutes of holiday movie and music questions with popcorn and cookies. From $64."),
("Ho Ho Homicide Express","December 16 and 17","21 and over. A three-hour holiday murder mystery with dinner. From $85."),
("Murder at Gatsby&rsquo;s Gala","December 31","21 and over. A three-hour New Year&rsquo;s Eve mystery in 1920s dress that runs past midnight. From $89.")]
xmas=f'''<section class="rtt-mp-sec amx amx-trips" id="xmas" aria-labelledby="npx-xmas-h"><h2 id="npx-xmas-h">Santa rides upstairs: the Reindeer Express</h2>
<p>December is the busiest month on this railroad, and the Reindeer Express is why. Santa walks the aisle of a 1950s double-deck streamliner while it rolls north out of Noblesville, every child gets a cookie, and the letters kids write on board go off to the North Pole post office.</p>
{ph("2022/08/F-Unit-Xmas--scaled.jpg",2560,1920,"The Nickel Plate Express diesel at night with a headlight and Christmas lights along its nose, trees lit on both sides of the track","The Reindeer Express engine dressed for December.")}
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>75</b><span>minutes</span></div><div class="amx-trip__b"><h3>Reindeer Express</h3><p class="amx-trip__k">Remaining 2026 dates: December 11, 12, 13 and 18 to 23, at noon, 2:00, 4:30, 5:30, 6:30 or 7:30 pm depending on the day</p><p>A round trip from Hobbs Station in Forest Park through Cicero toward Arcadia, where the train reverses without letting anyone off. On the way: seasonal music, a holiday cookie for each rider, a letter to Santa, and Santa himself coming through the cars. Standard seats come with chocolate milk; the table classes and the caboose get hot chocolate. The railroad can swap in gluten-free and dairy-free treats if you ask a crew member.</p>
<p class="amx-trip__fare">From $95 for a pair of Standard seats. Tickets are only sold in groups of two or four, or by the table.</p>
<div class="amx-trip__act">{fhb(389428,"See open Reindeer Express seats","reindeer-express")}<a class="amx-btn" href="{XP}">Our Reindeer Express guide</a></div></div></li>
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>1</b><span>hour</span></div><div class="amx-trip__b"><h3>Holiday Lights Railbike Adventure</h3><p class="amx-trip__k">Evenings December 10 to 13, 17 to 23 and 26 to 30, 2026, starting at 5:15, 6:30, 7:45 or 9:00 pm</p><p>Pedal yourselves along the same Nickel Plate track, past holiday lights, with a stop for a warm drink. Each four-seat Rail Glider bike is built in Pennsylvania and adjusts while you sit in it; toddlers get a harness, and babies under 2 can ride strapped to an adult in a carrier you bring. The train does not run while the bikes are out.</p>
<p class="amx-trip__fare">From $24.95. Most evening slots were already full on December 8, with a handful still open.</p>
<div class="amx-trip__act">{fhb(749161,"Book a holiday railbike","holiday-railbike")}</div></div></li>
</ol>
<h3 class="amx-h3">Choosing a seat class</h3>
<p>Each class rides in its own car, so a family cannot mix ticket types and sit together. All seats are assigned when you buy. A family of five buys a group of four plus a group of two, or a Diamond table for four plus one for two across the aisle; capacities are enforced, so nobody can squeeze onto a table that was sold for fewer.</p>
{tbl}
{ph("2022/08/20241113_161937-rotated.jpg",2992,2992,"Inside the dining car: booths and tables with garland and ornaments hung along the windows and ceiling","Diamond Class tables in the dining car at Christmas.")}
<h3 class="amx-h3">Grown-up December nights</h3>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{n}</b><span>{d}, 2026. {w}</span></li>' for n,d,w in adult)}</ul>
<p class="amx-note">When we read the railroad&rsquo;s FareHarbor calendar on December 8, 2026, the Reindeer Express had seats on some departures (among them December 11 at 7:30 pm, December 13 and 19 at noon, December 20 at noon and 4:30 pm, and afternoon trains December 21 to 23) while the rest showed waitlist only. All four adult trains were waitlist only. Seats open and close daily, so check the live calendar. Prices from the railroad&rsquo;s Reindeer Express and Train Rides pages; November rides cost less than December ones, and peak pricing shows at checkout. Rally earns a small commission on bookings made through our FareHarbor buttons, at no extra cost to you.</p></section>'''

# ---------- 2. History ----------
story=f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="npx-story-h"><h2 id="npx-story-h">A heritage railroad younger than its riders</h2>
<p>Plenty of heritage railroads were started by preservation clubs generations ago. This one is a newcomer. The Nickel Plate Heritage Railroad was organized in 2017 as a 501(c)(3) nonprofit for the rail history of Hamilton County and beyond, and its first excursions carried passengers in the fall of 2018. The track is far older: about 12 miles of the former Nickel Plate Road, the line that once linked the farm towns north of Noblesville to the rest of the railroad map. Forest Park, where the trains now board, was also home to the Indiana Transportation Museum before this railroad began.</p>
<p>The new operator grew fast. Between the trains and Nickel Plate Railbikes it now carries more than 35,000 riders a year by its own count, and it treats that traffic as a job for the community: visitors who come for a ride stay for lunch on the Noblesville square and spend money in the small towns up the line. Visit Hamilton County, the county tourism office, lists the railroad among the area&rsquo;s regional draws.</p>
<p>The organization looks after two stations. Hobbs Station at the Forest Park depot is where everyone checks in and keeps warm before boarding. Up the line, the restored Arcadia Depot, about 150 years old and once a stop on the Nickel Plate Road, is run as the Arcadia Heritage Center for tours and community events. In 2023 the crew brought a 1954 diesel back to life, and that work goes on with every engine and car the railroad keeps.</p>
<p>Its mission, in its own words: the Nickel Plate Heritage Railroad &ldquo;uses immersive experiences to celebrate the history of railroads and to foster curiosity about the past, present and future.&rdquo; Gifts are tax deductible and pay for track upkeep, restoration and school programs. Local businesses can sponsor a class field trip and get a public thank you, gift cards are sold online, and crew openings are on the Apply page of the railroad&rsquo;s website.</p>
<figure class="amx-prof" id="line" aria-labelledby="npx-line-c"><svg viewBox="0 0 720 200" role="img" aria-labelledby="npx-line-t npx-line-d"><title id="npx-line-t">The Nickel Plate Express line north of Noblesville</title><desc id="npx-line-d">A strip sketch of the line. Trains board at Hobbs Station in Forest Park, Noblesville, cross the White River, pass Cicero beside Morse Reservoir, and continue to Arcadia and its restored depot, with the line going on to Atlanta. The Reindeer Express turns back toward Noblesville in the Arcadia area without letting passengers off.</desc>
<path d="M30 120 C 140 120, 170 100, 260 104 S 420 118, 500 112 S 640 96, 690 100" fill="none" stroke="#231c19" stroke-width="5"/>
<path d="M30 120 C 140 120, 170 100, 260 104 S 420 118, 500 112 S 640 96, 690 100" fill="none" stroke="#f8f4ee" stroke-width="1.5" stroke-dasharray="6 8"/>
<path d="M118 70 q 10 40 -6 90" fill="none" stroke="#5b8ca0" stroke-width="10" stroke-linecap="round" opacity=".55"/>
<ellipse cx="300" cy="150" rx="70" ry="22" fill="#5b8ca0" opacity=".35"/>
<g class="amx-svg-dot"><circle cx="30" cy="120" r="8"/><circle cx="300" cy="108" r="5"/><circle cx="500" cy="112" r="6"/><circle cx="690" cy="100" r="5"/></g>
<g class="amx-svg-l"><text x="30" y="150" text-anchor="start">Noblesville</text><text x="30" y="168" text-anchor="start">Forest Park</text><text x="128" y="62" text-anchor="middle">White River</text><text x="300" y="88" text-anchor="middle">Cicero</text><text x="300" y="186" text-anchor="middle">Morse Reservoir</text><text x="500" y="92" text-anchor="middle">Arcadia</text><text x="690" y="80" text-anchor="end">Atlanta</text></g>
<g class="amx-svg-trip"><path d="M30 24H500" stroke="#8c1005" stroke-width="6"/><text x="40" y="16">Reindeer Express, out and back</text></g></svg>
<figcaption id="npx-line-c">Up the old Nickel Plate from Forest Park. A sketch, not to scale. Every ride is a round trip from Noblesville; nobody gets off at the far end.</figcaption></figure>
{ph("2022/08/FB_IMG_1698016971449.jpg",1080,810,"The silver double-deck coaches and a red caboose crossing a low steel bridge over still water, with orange and yellow autumn trees on the far shore","Autumn on the line north of Noblesville.","Michael Berry, via Nickel Plate Express")}
</section>'''

rows=[("4214","1956 F9","The road engine on nearly every excursion. Built for the Erie Mining Company and now painted silver, black and yellow in a Nickel Plate inspired scheme."),
("426","1953 GP7","A Nickel Plate Road original, built in La Grange, Illinois, and run in freight service out of Frankfort for most of its life. Still in its first paint, it pulls weekend caboose and passenger trains over the White River and Morse Reservoir."),
("200","1954 GP9","Built for Union Pacific, later at work on the Great Smoky Mountains Railway, restored here in 2023 as the backup engine. Black and yellow, still waiting for its cosmetic makeover."),
("The Critter","1950s 50-tonner","A small switcher whose builder nobody can trace. The crew&rsquo;s favorite; it powers caboose trains and stands in for the big engines."),
("El Capitan Hi-Levels","Budd, 1956","Three two-story Santa Fe coaches built in Philadelphia for the Chicago to Los Angeles El Capitan, among the tallest and heaviest passenger cars of their day. Seats are upstairs, which means better views and a quieter ride. Santa Fe liked them enough to order more in 1964."),
("Named cars","Coach, lounge, diner","Standard seats ride in the Gaylor Electric and Shucks Welding coaches, Platinum in the Reporter Lounge, Diamond in the Duke Dining Car (cozier than the coaches, so tall riders may prefer Standard)."),
("The red caboose","Field trips and parties","Kids hear and feel a working caboose on 30-minute school trips, and families can book it privately.")]
roster=f'''<section class="rtt-mp-sec amx amx-cars" id="roster" aria-labelledby="npx-roster-h"><h2 id="npx-roster-h">Four engines and a Budd double-decker</h2>
<p>Few excursion trains anywhere in the Midwest put riders in Santa Fe Hi-Level cars, and fewer still pull them with a diesel that spent its working years on the very railroad you are riding.</p>
<dl class="amx-roster">{''.join(f'<div><dt><b>{n}</b><span>{c}</span></dt><dd>{d}</dd></div>' for n,c,d in rows)}</dl>
{ph("2022/08/50-tonner-green-.jpg",1920,1280,"A small switcher locomotive leading tall silver passenger cars along a grassy track under big green trees","The Santa Fe El Capitan cars head toward Noblesville behind the 50-tonner.")}
</section>'''

# ---------- 3. Booking: rest of the year ----------
after=f'''<section class="rtt-mp-sec amx amx-trips" id="after" aria-labelledby="npx-after-h"><h2 id="npx-after-h">Rides after the holidays</h2>
<p>The train keeps running through winter, mostly with quieter, longer rides. These 2027 trips were already on the booking calendar on December 8, 2026.</p>
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>14</b><span>February</span></div><div class="amx-trip__b"><h3>Valentine&rsquo;s Express</h3><p class="amx-trip__k">February 14, 2027, at 1:30 and 3:30 pm</p><p>A family-friendly Valentine&rsquo;s ride through Hamilton County. Standard seats come with a themed treat and drink; in the table cars, adults get a charcuterie cup and a glass of champagne.</p><div class="amx-trip__act">{fhb(421339,"Valentine&rsquo;s Express tickets","valentines")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>2</b><span>hours</span></div><div class="amx-trip__b"><h3>Read and Ride</h3><p class="amx-trip__k">Several dates in February 2027, the first on February 6</p><p>Bring a book and read upstairs while the countryside goes by. Open to all ages, so a good pick for a kid who likes chapter books and trains equally.</p><p class="amx-trip__fare">From $20.</p><div class="amx-trip__act">{fhb(674419,"Read and Ride dates","read-and-ride")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>4</b><span>courses</span></div><div class="amx-trip__b"><h3>A Taste of Italy</h3><p class="amx-trip__k">February 6, 20 and 27, 2027, at 6:30 pm</p><p>A two-hour dinner train with four courses from Matteo&rsquo;s Ristorante, served at the premium tables. The Galentine&rsquo;s Gilmore Girls trivia trains run February 12 and 13.</p><p class="amx-trip__fare">From $95.</p><div class="amx-trip__act">{fhb(716610,"Dinner train seats","italy")}</div></div></li>
</ol>
<h3 class="amx-h3">Private trains, cabooses and railbikes</h3>
<div class="amx-tbl"><table><caption class="rtt-sr">Private rides on the Nickel Plate Express, as posted December 2026</caption><thead><tr><th scope="col">Rental</th><th scope="col">From</th><th scope="col">Guests</th><th scope="col">Hours</th><th scope="col">Good for</th></tr></thead><tbody>
<tr><th scope="row">Little Red Caboose</th><td>$400</td><td>25</td><td>1</td><td>Birthdays and small family parties</td></tr>
<tr><th scope="row">Private railbike rental</th><td>$1,200</td><td>50</td><td>1.5 to 3</td><td>Reunions, youth groups, team outings</td></tr>
<tr><th scope="row">Full train charter</th><td>$3,000</td><td>250</td><td>2</td><td>Company events and big celebrations</td></tr>
</tbody></table></div>
<p>Private trips depend on the operating schedule, so dates are limited; write to <a href="mailto:info@nickelplateexpress.net">info@nickelplateexpress.net</a> to start. Schools work with director Emily Reynolds at <a href="mailto:ereynolds@nickelplateexpress.org">ereynolds@nickelplateexpress.org</a>: weekday field trips run March to December, normally from Hobbs Station (Cicero, Arcadia or Atlanta can be arranged), for up to 250 students. A caboose ride is $15 a person, chaperones included, for up to 20 students and two adults at a time; renting the whole train for a field trip is $2,500. STEM trips add a 45-minute session where the engineers teach hand and flag signals, radio etiquette and rail safety, and the December Reindeer Ride field trip brings carols, a craft and story time with Santa and the crew. Teachers can ask for lessons built around Indiana standards.</p>
<p class="amx-note">2027 dates from the railroad&rsquo;s FareHarbor calendar; private and field trip prices from its Private Events and Field Trips pages; checked December 8, 2026.</p></section>'''

yr=[("February","Valentine&rsquo;s Express, Read and Ride, Galentine&rsquo;s trivia, A Taste of Italy dinners"),
("Spring and summer","Themed train rides and daytime and twilight railbike tours; field trips from March"),
("Autumn","Fall Foliage Express, 65 minutes through farm country, from $20 in 2026; Bourbon n&#x27; Blues, two hours, 21 and over, from $76"),
("October 31","Trick or Treat on the Rails, a 65-minute costume ride for all ages, from $25 in 2026; for adults, Terror in Transylvania, a three-hour mystery at Dracula&rsquo;s birthday party, from $92"),
("November and December","Reindeer Express, with the lowest prices on the November trains, plus Holiday Cheers and the Ho Ho Homicide Express")]
calendar=f'''<section class="rtt-mp-sec amx amx-year" id="calendar" aria-labelledby="npx-cal-h"><h2 id="npx-cal-h">The Nickel Plate calendar</h2>
<p>The railroad posts its rides a season at a time, and the popular ones fill early. This is how a year usually goes, using 2026 as the guide; autumn prices are the ones posted in October 2026.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}.</span></li>' for a,b in yr)}</ul>
<div class="amx-trip__act">{al("reindeer-2027","Alert me for Reindeer Express 2027")}{al("fall","Alert me for the fall trains")}</div>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="npx-alert-h"><h3 id="npx-alert-h">Get a note when Nickel Plate tickets open</h3><p>Choose the rides you want and we will write once, when the railroad puts them on sale.</p>
<fieldset><legend class="rtt-sr">Rides to hear about</legend><label><input type="checkbox" name="s" value="reindeer-2027" checked><span>Reindeer Express 2027</span></label><label><input type="checkbox" name="s" value="fall"><span>Fall Foliage Express</span></label><label><input type="checkbox" name="s" value="halloween"><span>Trick or Treat on the Rails</span></label><label><input type="checkbox" name="s" value="railbike"><span>Railbike tours</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me when</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, not by the railroad. Unsubscribe any time with one click. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form>
</section>'''

kids='''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="npx-kids-h"><h2 id="npx-kids-h">Matching the ride to your kids</h2>
<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>Reindeer Express in Standard, where under 2 rides free on a lap. Pick a noon or 2:00 train, before naps fall apart and while it is still light.</span></li><li><b>Ages 3 to 8</b><span>Any Santa departure, a Standard group of four so everyone faces each other, or Trick or Treat on the Rails in costume.</span></li><li><b>Older kids and train fans</b><span>A holiday railbike night, Read and Ride, or a weekend train behind No. 426. Ask the crew about the engines; they like the questions.</span></li></ul>
<p>An hour or a little more is the sweet spot for small children, and that is what most family rides here last. Riders quoted on the railroad&rsquo;s site remember the kind, knowledgeable crew and the farm country, lemonade and apple hand pie on summer trips, and an evening stop for s&rsquo;mores and cider by a fire. One rider came because both grandfathers had worked on the railroad. After dark the windows mostly show your own reflection, so for kids who want to watch fields and rivers go by, ride in daylight.</p></section>'''

dos=[("Arrive 30 minutes early.","Check in inside Hobbs Station, then walk out to the platform. Doors close five minutes before departure, and late arrivals are not rebooked or refunded."),
("Plan for stairs.","Every seat is on the upper level, up a narrow staircase, and the historic cars are not wheelchair accessible."),
("Leave the snacks in the car.","No outside food or drink without the railroad&rsquo;s approval; drinks are bought ahead at checkout."),
("Restrooms.","Use the ones at Hobbs Station before boarding; the small ones on the train are for emergencies."),
("Pets stay home.","Service dogs are welcome under the ADA; other animals are not allowed."),
("Refunds need Trip Protection.","With it, cancel 72 hours ahead for a full ticket refund or 24 to 72 hours ahead for half, through the claim form; the protection fee itself is not returned. Without it, plan on no refund."),
("Times are Eastern.","Every train runs on Eastern Time."),
("Message them on Facebook.","The railroad says that is the quickest way to get an answer.")]
before=f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="npx-before-h"><h2 id="npx-before-h">Before you drive to Forest Park</h2>
<div class="amx-depots"><div><h3>Hobbs Station, Forest Park</h3><p>825 Forest Park Drive, Noblesville, IN 46060, about five minutes from the town square. Drive in and look just north of the three-way stop. Parking in the park is free: use the depot lot or pull over along the main road.</p>{ext("https://www.google.com/maps/search/?api=1&amp;query=Nickel%20Plate%20Express%2C%20825%20Forest%20Park%20Drive%2C%20Noblesville%2C%20IN%2046060","Directions")}</div><div><h3>Ask the railroad</h3><p>Call <a href="tel:+13176743840">(317) 674-3840</a> or email <a href="mailto:info@nickelplateexpress.net">info@nickelplateexpress.net</a>. For dinner before or after, the Noblesville square has dozens of restaurants and shops; <a href="https://www.visithamiltoncounty.com/cities/noblesville/" target="_blank" rel="noopener">Visit Hamilton County<span class="rtt-sr"> (opens in a new tab)</span></a> keeps a list.</p></div></div>
<ul class="amx-dos" role="list">{''.join(f'<li><b>{a}</b> {b}</li>' for a,b in dos)}</ul></section>'''

i=OLD.find('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">'); j=OLD.find('</section>',i)+10
near=OLD[i:j].replace('<h2 id="nearby">Other rail history around central Indiana</h2>','<h2 id="nearby">More rail history near Noblesville</h2>',1)
assert 'rtt-mp-near' in near and 'More rail history near' in near
i=OLD.find('<div class="rtt-route-more">'); j=OLD.find('<details class="rtt-post__box rtt-mu-src">')
more_claim=OLD[i:j]; assert 'Work or volunteer' in more_claim and 'coloring' not in more_claim
src='''<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'''+''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u,t in [
("https://nickelplateexpress.com/train-rides/reindeer-express/","Nickel Plate Express: Reindeer Express"),("https://nickelplateexpress.com/train-rides/","Nickel Plate Express: train rides and holiday 2026 lineup"),("https://fareharbor.com/embeds/book/nickelplateexpress/items/","Nickel Plate Express booking calendar on FareHarbor"),("https://nickelplateexpress.com/equipment/","Equipment: locomotives and passenger cars"),("https://nickelplateexpress.com/what-we-do/","What We Do: mission, history and the Arcadia Depot"),("https://nickelplateexpress.com/faqs/","FAQs: boarding, seating, accessibility and Trip Protection"),("https://nickelplateexpress.com/railbike-rides/","Railbike rides"),("https://nickelplateexpress.com/field-trips/","Field trips"),("https://nickelplateexpress.com/private-events/","Private events"),("https://www.facebook.com/NickelPlateExpress","Nickel Plate Express on Facebook")])+'''</ul><p>History first gathered from the railroad&rsquo;s own pages and Wikipedia on October 19, 2026. Christmas trains, seats, prices, availability, equipment and policies checked again on the railroad&rsquo;s site and booking calendar on December 8, 2026.</p></details>'''

share=f'''<aside class="amx amx-share" aria-labelledby="npx-share-h" data-ke-skip><img src="{IMG}2022/08/F-Unit-Xmas--scaled.jpg" alt="" width="2560" height="1920" loading="lazy" decoding="async"><div><h2 id="npx-share-h">Send this to the family group chat</h2><p>Seat classes, open Santa trains and the stair warning, all in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'''+''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{" target=\"_blank\" rel=\"noopener\"" if k not in ("sms","email") else ""} href="#">{l}</a>' for k,l in [("sms","Text"),("whatsapp","WhatsApp"),("facebook","Facebook"),("pinterest","Pinterest"),("email","Email"),("x","X"),("threads","Threads"),("bluesky","Bluesky"),("reddit","Reddit")])+'</div></div></aside>'

FAQ=[
("How much are Nickel Plate Express tickets?","It depends on the ride. For the 2026 Reindeer Express, two Standard seats are $95 and four are $180, a Platinum table for four is $210, Diamond tables are $142 for two or $284 for four, and a private caboose for 20 is $800. Holiday Lights railbikes start at $24.95, and the 2027 Read and Ride starts at $20. Prices checked December 8, 2026."),
("Is there a Nickel Plate Express promo code?","The railroad does not publish a standing promo code or discount program. The cheapest Reindeer Express tickets are the November departures, and any special offers tend to appear first on its Facebook page."),
("What is the Nickel Plate Express Christmas train?","The Reindeer Express: a 75-minute round trip from Forest Park in Noblesville toward Arcadia with holiday music, a cookie for everyone, a letter to Santa that goes to the North Pole post office, and a visit from Santa. Our <a href=\"/christmas-train-rides/indiana/reindeer-express-noblesville\">Reindeer Express page</a> tracks this year&rsquo;s dates."),
("Is the Reindeer Express sold out?","Not entirely. On December 8, 2026 some departures on December 11, 13 and 19 to 23 still took bookings and the others were waitlist only. The calendar changes every day, so check it before you plan around a date."),
("How do Reindeer Express seats work for a family of five?","Seats are sold only in pairs, fours or whole tables, and each class sits in its own car. The railroad suggests a group of four plus a group of two, or a Diamond table for four plus a table for two across the aisle. One seat stays empty."),
("Can babies ride the Reindeer Express?","Yes. Children 2 and under ride free on a lap, but only in Standard seating. In the Platinum and Diamond table cars there are no lap children: a little one needs a ticket and must sit safely in their own seat."),
("What is the Ho Ho Homicide Express?","A three-hour holiday murder mystery with dinner for ages 21 and up, on December 16 and 17, 2026, from $85. Both nights were waitlist only on December 8."),
("Where does the Nickel Plate Express leave from?","Hobbs Station at the Forest Park depot, 825 Forest Park Drive, Noblesville, IN 46060, just north of the three-way stop inside the park. Parking is free in Forest Park."),
("Where does the train go and how long is the ride?","North over the former Nickel Plate Road through Cicero toward Arcadia, and on some trips Atlanta, then back the same way. Family rides last about 65 to 75 minutes; adult evening trains run two to three hours. Nobody gets off at the far end."),
("Is the Nickel Plate Express wheelchair accessible?","No. All seats are on the upper floor of the historic cars, reached by a narrow staircase, and the railroad says the cars are not accessible. Service dogs are welcome."),
("What are the Nickel Plate Railbikes?","Four-seat pedal bikes built to ride on the rails, run by the same nonprofit on the Nickel Plate track. In December the Holiday Lights Railbike Adventure runs in the evening for about an hour from $24.95, and groups up to 50 can rent the bikes privately."),
("What locomotives and cars does the Nickel Plate Express use?","Three 1956 Santa Fe El Capitan Hi-Level coaches built by Budd, plus a lounge and a dining car, behind 1956 F9 No. 4214. Original Nickel Plate Road GP7 No. 426 pulls weekend trains, and GP9 No. 200 and the 50-ton Critter are the backups."),
("Can you rent the Nickel Plate Express?","Yes. The Little Red Caboose starts at $400 for up to 25 guests, a private railbike outing at $1,200 for up to 50, and a two-hour full train charter at $3,000 for up to 250. Email info@nickelplateexpress.net about dates."),
("Does the Nickel Plate Express do field trips?","Yes, on weekdays from March to December: train rides for kindergarten to fourth grade, $15 caboose rides, STEM sessions with the engineers, and fall and Reindeer Ride trips. Renting the full train for a school is $2,500. Contact ereynolds@nickelplateexpress.org."),
("Can I get a refund on Nickel Plate Express tickets?","Only with Trip Protection: a full ticket refund if you file the claim form at least 72 hours before departure, half between 24 and 72 hours, nothing after that. Reindeer Express riders who arrive late are not rebooked or refunded."),
("Is the Nickel Plate Express hiring?","Openings for crew and staff are on the Apply page of the railroad&rsquo;s website, under Who We Are. You can also call (317) 674-3840 to ask."),
("What train museums are near the Nickel Plate Express?","The story of the Indiana Transportation Museum, once based in Forest Park, is about a mile away. The Linden Depot Museum is about 48 miles away, the Whitewater Valley Railroad in Connersville about 54 miles, and the Monon Connection Museum about 73 miles. The Wabash Valley Railroaders Museum in Terre Haute is about 85 miles southwest."),
]
faq=f'<h2 id="faq">Nickel Plate Express: <em>questions from parents</em></h2><div class="rtt-post__faq">'+''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i,(q,a) in enumerate(FAQ))+'</div>'
back=re.search(r'<nav class="rtt-route-crumb"[\s\S]*?</nav>',OLD).group(0)

strip=lambda s: H.unescape(re.sub(r'<[^>]+>','',s))
ld=json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>',OLD).group(1))
op={"@id":U+"#operator"}
def trip(k,name,desc,pk,offers):
    return {"@type":"TouristTrip","@id":U+"#"+k,"name":name,"description":desc,"touristType":["Families","Rail fans"],"provider":op,"offers":offers}
def off(name,price,pk,avail="https://schema.org/LimitedAvailability"):
    return {"@type":"Offer","name":name,"price":price,"priceCurrency":"USD","availability":avail,"url":fh(pk).replace('&amp;','&')}
T1=trip("reindeer-express","Reindeer Express","A 75-minute Christmas train from Hobbs Station in Forest Park, Noblesville, through Cicero toward Arcadia and back, with holiday music, a cookie, a letter to Santa and a visit from Santa. December 2026 departures on the 11th, 12th, 13th and 18th to 23rd.",389428,[off(n,float(p.strip('$').replace(',','')),389428) for n,p,_,_,_ in tiers])
T2=trip("holiday-lights-railbike","Holiday Lights Railbike Adventure","A one-hour evening railbike ride past holiday lights on the Nickel Plate track in Noblesville with a warm drink stop, December 10 to 30, 2026.",749161,[off("Railbike seat",24.95,749161)])
T3=trip("valentines-express","Valentine's Express","A family Valentine's Day train ride through Hamilton County on February 14, 2027.",421339,[{"@type":"Offer","url":fh(421339).replace('&amp;','&'),"priceCurrency":"USD","availability":"https://schema.org/InStock"}])
DOW=lambda ds:[f"https://schema.org/{d}" for d in ds]
for n in ld['@graph']:
    t=n.get('@type'); ts=t if isinstance(t,list) else [t]
    if 'Museum' in ts:
        n['priceRange']="$20 to $284"; n['currenciesAccepted']="USD"; n['isAccessibleForFree']=False; n['telephone']="+1-317-674-3840"
        n['additionalProperty']=[{"@type":"PropertyValue","name":"Reindeer Express 2026 fares","value":"Standard group of 2 $95, group of 4 $180; Platinum table for 4 $210; Diamond table for 2 $142, for 4 $284; private caboose for 20 $800; 2 and under free on a lap in Standard"},
          {"@type":"PropertyValue","name":"Schedule","value":"No daily hours; rides on set dates listed on the booking calendar, Eastern Time"},
          {"@type":"PropertyValue","name":"Accessibility","value":"All seating is upstairs in historic bi-level cars; the cars are not wheelchair accessible"},
          {"@type":"PropertyValue","name":"Track","value":"About 12 miles of the former Nickel Plate Road, Noblesville to Atlanta, Indiana"},
          {"@type":"PropertyValue","name":"Private rentals","value":"Little Red Caboose from $400 (25 guests); private railbikes from $1,200 (50); full train charter from $3,000 (250)"}]
        n['makesOffer']=[{"@type":"Offer","itemOffered":{"@id":x["@id"]}} for x in (T1,T2,T3)]
        n.pop('openingHoursSpecification',None)
    if 'WebPage' in ts: n['dateModified']='2026-12-08'; n['lastReviewed']='2026-12-08'
    if 'BlogPosting' in ts: n['dateModified']='2026-12-08'
    if 'FAQPage' in ts: n['mainEntity']=[{"@type":"Question","@id":f"{U}#faq-{i+1}","url":f"{U}#faq-{i+1}","name":strip(q),"answerCount":1,"acceptedAnswer":{"@type":"Answer","url":f"{U}#faq-{i+1}","text":strip(a)}} for i,(q,a) in enumerate(FAQ)]
ld['@graph']+=[T1,T2,T3]
LD='<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False).replace('</','<\\/')+'</script>'

CSS=open(AM+'style.css').read().strip(); assert CSS.startswith('<style id="amx-css">')
EXTRA='''<style id="amx-npx">
.rtt-post.rtt-post.amx-page .amx-tbl td:last-child{white-space:normal;min-width:220px;font-size:15px}
.rtt-post.rtt-post.amx-page .amx-prof svg{max-width:100%;height:auto}
.rtt-post.rtt-post.amx-page .amx-ph img{width:100%;height:auto;max-height:560px;object-fit:cover}
</style>'''
JS=open(AM+'script.js').read()
NAMES={"reindeer-2027":"Reindeer Express 2027","fall":"Fall Foliage Express","halloween":"Trick or Treat on the Rails","railbike":"Railbike tours"}
JS=re.sub(r'NAMES=\{[^}]*\}',lambda m:'NAMES='+json.dumps(NAMES,ensure_ascii=False),JS,count=1)
rep=[('museums/arkansas-and-missouri-railroad-springdale"','museums/'+SLUG+'"'),
 ('T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"','T="Nickel Plate Express in Noblesville: Reindeer Express seats, rides and family tips"'),
 ('museum:"arkansas-missouri"','museum:"nickel-plate-express"'),('city:"Springdale"','city:"Noblesville"'),('state:"Arkansas"','state:"Indiana"'),
 ('b.set("city","Springdale")','b.set("city","Noblesville")'),('"gate_version","amx-1"','"gate_version","amx-npx-1"'),
 ('"ride_id","ar-springdale"','"ride_id","in-noblesville"'),('"railroad","Arkansas & Missouri Railroad"','"railroad","Nickel Plate Express"'),
 ('b.set("town","Springdale")','b.set("town","Noblesville")'),('b.set("state","Arkansas")','b.set("state","Indiana")'),
 ('ride:"ar-springdale"','ride:"in-noblesville"'),('item_id:"arkansas-missouri"','item_id:"nickel-plate-express"'),
 ('"The trips, cars and fares for the A&M train: "','"Santa train seats and tips for the Nickel Plate Express: "'),
 ('if(window.__amx)return;window.__amx=1;','if(window.__amxNpx)return;window.__amxNpx=1;')]
for a,b in rep:
    assert JS.count(a)>=1,a; JS=JS.replace(a,b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
font='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..100,600..800&amp;display=swap">'
NEW=(head+'<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">'+toc+xmas+story+roster+after+calendar+kids+before+near+more_claim+share+src+faq+back+LD+'</div>\n'
     +font+CSS+'\n'+EXTRA+'\n'+JS+'\n'+tail)
open(W+'new.html','w').write(NEW)
txt=re.sub(r'<(script|style|svg|template)\b[\s\S]*?</\1>',' ',NEW);txt=H.unescape(re.sub(r'<[^>]+>',' ',txt))
print('words',len(txt.split()),'bytes',len(NEW))
b=re.sub(r'<!--[\s\S]*?-->','',re.sub(r'<(script|style|template)\b[\s\S]*?</\1>','',NEW))
print('bad',[w for w in ['—','–','!',' magic','Magic','amazon.com','barnesandnoble','coloring','rtt-s1','rtt-mp-rally'] if w in b])
