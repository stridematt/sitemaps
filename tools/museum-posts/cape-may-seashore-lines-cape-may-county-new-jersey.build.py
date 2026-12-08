# Builds the Cape May Seashore Lines post body (Dec 8 2026). Reads the old body (for the nearby list and the
# structured data graph) from /tmp/cmsl/old/body.html, writes the new body next to this file.
# Every fact comes from seashorelines.org (home, Passenger, stations, Richland, Tuckahoe, rail equipment, Santa
# Express and its FAQ, group sales, contact, railbike) and the railroad's FareHarbor items and booking pages,
# all read December 8, 2026.
import json, re, html as H, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = 'cape-may-seashore-lines-cape-may-county-new-jersey'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
FH = 'https://fareharbor.com/embeds/book/capemayseashorelines/items/{}/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHALL = 'https://fareharbor.com/embeds/book/capemayseashorelines/items/?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
XP = '/christmas-train-rides/new-jersey/seashore-lines-santa-express-richland-and-tuckahoe'
NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
def bk(pk, label, k, go=True):
    return f'<a class="cmx-btn{" cmx-btn--go" if go else ""}" href="{FH.format(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-cmx-book="{k}">{label}{NT}</a>'
def al(k, label):
    return f'<a class="cmx-btn" href="#ticket-alerts" data-cmx-alert="{k}">{label}</a>'
def maps(q):
    return 'https://www.google.com/maps/search/?api=1&amp;query=' + q.replace(' ', '%20').replace(',', '%2C')

head = f'''<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="NJ">
<nav class="rtt-mp-crumb" aria-label="Breadcrumb"><ol><li><a href="/train-museums">Train museums</a></li><li><a href="/museums/train-museums-new-jersey">New Jersey</a></li><li><a href="/museums/train-museums-new-jersey#city-cape-may">Cape May</a></li><li aria-current="page">Cape May Seashore Lines</li></ol></nav><p class="rtt-post__meta"><span>Richland and Tuckahoe, New Jersey &middot; Updated December 8, 2026 &middot; 11 min read</span></p>'''
lede = '<p class="rtt-post__lede">The Seashore Lines is a working short line that has run freight and passenger trains on the old Reading Company route to Cape May since 1996, and it boards its trains at two country stations: Richland Village in Atlantic County and Tuckahoe in Cape May County.</p>'

toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("stations", "Richland or Tuckahoe: Santa Express departures left"),
    ("seats", "Coach, Comet Lounge, Vista Valley or a suite"),
    ("line", "The Cape May Branch, station by station"),
    ("cars", "The cars you ride in"),
    ("kids", "The 85 minutes, with small children"),
    ("seasons", "Trains the rest of the year and ticket alerts"),
    ("go", "Parking, check-in and the day around it"),
    ("nearby", "Rail stops nearby"),
    ("faq", "Questions families ask")]) + '</ol></nav>'

# Santa Express departures still to come, as FareHarbor listed them on Dec 8 2026 (coach items 171108, 171112,
# 564841, 564844). The 10:45 coach train on Dec 12 from Tuckahoe was sold out in coach.
def runs(rows):
    return '<ul class="cmx-l cmx-runs" role="list">' + ''.join(f'<li><b>{d}</b><span>{t}</span></li>' for d, t in rows) + '</ul>'
tuck = runs([("Fri, Dec 11", "<em>Starlight</em> 6:30 pm"),
             ("Sat, Dec 12", "<s>10:45 am</s> (coach full), 1:30, 4:10 and 6:30 pm"),
             ("Sat, Dec 19", "10:45 am, 1:30, 4:10 and 6:30 pm"),
             ("Wed, Dec 23", "4:00 and 6:30 pm")])
rich = runs([("Sun, Dec 13", "10:45 am, 1:30 and 4:10 pm"),
             ("Fri, Dec 18", "<em>Starlight</em> 6:30 pm"),
             ("Sun, Dec 20", "10:45 am, 1:30 and 4:10 pm")])
stations = f'''<section class="rtt-mp-sec cmx cmx-pick" id="stations" aria-labelledby="cmx-st-h"><div class="cmx-pick__hd"><span class="cmx-lamps" aria-hidden="true"><i></i><i></i></span><h2 id="cmx-st-h">Pick your station before you pick a time</h2></div>
<p>For the rest of this December, no day has trains from both stations: Saturdays and the Wednesday before Christmas leave from Tuckahoe, Sundays from Richland. The railroad asks you to note your station and departure time carefully before you pay, because tickets cannot be moved to another station without its say-so.</p>
<div class="cmx-two">
<div class="cmx-st"><p class="cmx-route"><b>CR 557</b><b>CR 659</b><b>near NJ 49 and 50</b></p><h3>Tuckahoe</h3><p class="cmx-st__who">The Cape May County side. About 15 minutes from Ocean City, Marmora, Beesley&rsquo;s Point, Woodbine, Dennisville and Somers Point.</p>{tuck}<div class="cmx-st__go">{bk(171112, "Book coach from Tuckahoe", "santa-tuckahoe")}{bk(597241, "First class", "santa-tuckahoe-first", False)}</div><p class="cmx-st__addr">31 Mill Road at Railroad Avenue. Your GPS may want Woodbine, NJ 08270 as the town. Free parking and restrooms. <a class="cmx-a" href="{maps("31 Mill Road, Woodbine, NJ 08270")}" target="_blank" rel="noopener">Directions{NT}</a></p></div>
<div class="cmx-st"><p class="cmx-route"><b>US 40</b><b>Harding Highway</b></p><h3>Richland Village</h3><p class="cmx-st__who">The Atlantic County side. About 15 minutes from Hammonton, Vineland and Mays Landing, and the easier drive from Gloucester and Camden counties.</p>{rich}<div class="cmx-st__go">{bk(171108, "Book coach from Richland", "santa-richland")}{bk(597240, "First class", "santa-richland-first", False)}</div><p class="cmx-st__addr">1272 Harding Highway, Richland, NJ 08350, three miles east of Route 54 and eight miles west of Route 50. Free parking and restrooms. <a class="cmx-a" href="{maps("1272 Harding Highway, Richland, NJ 08350")}" target="_blank" rel="noopener">Directions{NT}</a></p></div>
</div>
<p class="cmx-note">Departures as the railroad&rsquo;s FareHarbor calendar listed them on December 8, 2026; seats sell out by the hour close to Christmas, and the booking page shows what is left. Starlight trains are the evening runs, and the railroad suggests pajamas. Tickets are sold by the railroad through FareHarbor; Rally may earn a commission, at no cost to you. Our <a class="cmx-a" href="{XP}">Santa Express page</a> keeps the live dates.</p></section>'''

seat_rows = [
    ("Coach", "Two seats each side of the aisle", "Seats face forward but flip around so a family can sit facing each other. You can bring modest snacks and soft drinks, and there are trash and recycling bins in coach. The only class with a children&rsquo;s fare.", "$38.95", "adults 13 and up; $34.95 ages 2 to 12. On Dec 23, $40.95 and $36.95"),
    ("Comet Lounge", "First class, deluxe lounge chairs for up to 38", "Cookies and hot chocolate come to your seat, and you may bring your own light snacks. Good for a group that wants to spread out.", "$65.95", "each, one price from age 2"),
    ("Vista Valley observation lounge", "First class, 12 lounge chairs in a 1947 Pullman car", "The smallest public space on the train, with windows on the sides and the end of the car. Cookies and hot chocolate included.", "$76.95", "each, one price from age 2"),
    ("Private Family Suite", "First class, one of the Vista Valley&rsquo;s drawing rooms", "A room of your own for four, with the option to pay for a fifth. Santa still comes to you. Cookies and hot chocolate included.", "$325.95", "per suite of four"),
]
seats = f'''<section class="rtt-mp-sec cmx" id="seats" aria-labelledby="cmx-seats-h"><h2 id="cmx-seats-h">Coach, Comet Lounge, Vista Valley or a suite</h2>
<p>Every class rides the same train for the same 85 minutes, and Santa makes his way through the whole train to see each child. What you are choosing is how much room you have and whether someone brings you hot chocolate.</p>
<ul class="cmx-l cmx-seats" role="list">''' + ''.join(f'<li><div><h3>{n}</h3><p class="cmx-seat__car">{c}</p><p class="cmx-seat__p">{d}</p></div><p class="cmx-fare"><b>{p}</b><span>{w}</span></p></li>' for n, c, d, p, w in seat_rows) + f'''</ul>
<p class="cmx-note">Santa Express fares for December 2026 on the railroad&rsquo;s FareHarbor pages, checked December 8, 2026. Children under 2 ride free on a lap in every class. Online tickets are non-refundable; a change of date or station, if the railroad can make it, costs a $25 service fee.</p>
<div class="cmx-st__go">{bk(578879, "Vista Valley from Tuckahoe", "vista-tuckahoe", False)}{bk(578883, "Vista Valley from Richland", "vista-richland", False)}{bk(329346, "Suite from Tuckahoe", "suite-tuckahoe", False)}{bk(578872, "Suite from Richland", "suite-richland", False)}</div></section>'''

stops = [
    ("", "Winslow", "The north end of the railroad", "Where the Seashore Lines hands freight cars to and from Conrail. Passenger trains do not come this far north; this is the railroad&rsquo;s link to the rest of the country."),
    ("is-board seg-r", "Richland Village", "Buena Vista Township, Atlantic County. Boarding station", "Three railroads once ran through this crossroads: the Pennsylvania Railroad&rsquo;s electrified line to Atlantic City, the Reading&rsquo;s line to Cape May, and after 1933 the merged Pennsylvania-Reading Seashore Lines. Local trains stopped calling in 1935, and the last scheduled passenger train passed in October 1981. When the Seashore Lines opened its Richland to Tuckahoe excursions on October 8, 2005, it was the first passenger stop here in 70 years. The station and the crossing watchman&rsquo;s shanty stand where the originals stood, and a concrete abutment of the old Pennsylvania overpass is still just north of the platform."),
    ("seg-r", "Weymouth Township", "A short ride from Richland", "A stop you only make on special trains. The Fireworks Express drops riders at the Weymouth Township Municipal Commons for the Weymouth Township and Estell Manor fireworks each July, and in 2023 the excursions for the returning Engine 2000 paused at the township&rsquo;s municipal building so riders could photograph it."),
    ("is-board", "Tuckahoe", "Upper Township, Cape May County. Boarding station", "For more than a century this was the busiest junction on the branch, where the Ocean City line split from the Cape May line. In the summer of 1927 eleven Reading and nine Pennsylvania through round trips ran past on weekdays, bound for Ocean City, Strathmere, Sea Isle City, Avalon, Stone Harbor, Wildwood and Cape May. Three Reading buildings survive and are restored: the 1897 station, the 1906 interlocking tower that worked the switches and signals, and the 1922 steel tank that watered the steam engines."),
    ("seg-d", "Woodbine", "Borough of Woodbine, Cape May County", "Scene of the Woodbine Diamond War. Before dawn on May 17, 1894, a Reading crew arrived from Tuckahoe with 75 men to lay a crossing over the rival West Jersey and Seashore line, locking the rival&rsquo;s night watchman in a boxcar first. The West Jersey sent 200 men from Belleplain, parked a locomotive on the spot, and the two gangs threw ballast, spikes and tools until the sheriff broke it up. A court let the crossing go ahead, and the steel bridge that replaced it in 1898 still carries the line over Dehirsch Avenue."),
    ("is-off", "Rio Grande to Cape May City", "The south end of the line", "The branch runs on to Cape May, over the Seashore Lines&rsquo; moveable bridge across the Cape May Canal. Trains cannot use it for now: the railroad says thieves stripped tie plates and spikes and wrecked crossties over a 15-mile stretch, leaving the track impassable, and Rio Grande to Cape May City service is suspended while it works on a fix."),
]
line = f'''<section class="rtt-mp-sec cmx" id="line" aria-labelledby="cmx-line-h"><h2 id="cmx-line-h">The Cape May Branch, station by station</h2>
<p>This is the Reading Company&rsquo;s old &ldquo;steel speedway to the shore,&rdquo; built to carry trains from Camden down to Cape May City. Commuter trains stopped in October 1981 and freight in 1983. On May 1, 1996 the Seashore Lines started running both again, which makes 2026 its 30th year. Read it top to bottom as if you were riding south.</p>
<p class="cmx-key"><span><i class="r"></i>Santa Express and most excursions</span><span><i></i>Freight and special trains</span><span><i class="d"></i>Out of service for now</span></p>
<div class="cmx-line"><ol class="cmx-l" role="list">''' + ''.join(f'<li class="{c}"><span class="cmx-stop" aria-hidden="true"></span><h3>{n}</h3><p class="cmx-line__w">{w}</p><p>{p}</p></li>' for c, n, w, p in stops) + '''</ol></div>
<p class="cmx-note">Not to scale, and stations without a story are left out. The Santa Express runs out from your station for about half an hour, pauses a few minutes and comes back the same way.</p></section>'''

cars_rows = [
    ("Vista Valley", "Pullman, 1947", "Built for the Santa Fe&rsquo;s Super Chief and run at the back of that train until 1974, with a rounded end that was squared off in 1955. It still has its four drawing rooms (now the family suites) and the big art deco lounge. The railroad likes to point out that this is the kind of car Cary Grant and Eva Marie Saint rode in <i>North by Northwest</i>."),
    ("Comet I coaches 1786, 1753 and 1737", "Pullman-Standard, 1970 and 1971", "Commuter cars from the Erie Lackawanna and New Jersey DOT push-pull trains in north Jersey, later NJ Transit, retired in 2006. Car 1786 was rebuilt for first class and repainted in 2025 in its original midnight blue window band and red stripe; 1753 followed. Car 1737, bought in December 2025, wears red, white and blue for the railroad&rsquo;s 30th year."),
    ("Budd cars M-407 and M-410", "Budd Company, 1950 and 1951", "Two of the twelve stainless steel Rail Diesel Cars the Pennsylvania-Reading Seashore Lines ran to Atlantic City, Wildwood, Ocean City and Cape May. On June 30, 1982, M-410 ran alone as train 129, the last train into Atlantic City before that service stopped. The Seashore Lines restored both in 1996."),
    ("GP38 locomotives 2000, 2011 and 2012", "General Motors EMD, 1967 to 1970", "Three of the fifteen diesels bought new by the Pennsylvania-Reading Seashore Lines. They went to Conrail in 1976 and came home to south Jersey in 2022 to pull Seashore Lines freight and passenger trains."),
]
cars = '''<section class="rtt-mp-sec cmx" id="cars" aria-labelledby="cmx-cars-h"><h2 id="cmx-cars-h">The cars you ride in</h2>
<p>Almost everything on this railroad worked in New Jersey before. Ask a crew member which car you are in; there is usually a story.</p>
<div class="cmx-cars">''' + ''.join(f'<div class="cmx-car"><h3>{n}</h3><p class="cmx-car__y">{y}</p><p>{d}</p></div>' for n, y, d in cars_rows) + '''</div>
<p>One more credit: the railroad lent its crews, cars and track in Atlantic and Cape May counties to Universal Studios for Steven Spielberg&rsquo;s <i>Disclosure Day</i>, rehearsed in February 2025 and filmed in March 2025.</p></section>'''

kids = f'''<section class="rtt-mp-sec cmx" id="kids" aria-labelledby="cmx-kids-h"><h2 id="cmx-kids-h">The 85 minutes, with small children</h2>
<div class="cmx-kid"><div><p>Santa comes to the children, not the other way around. He walks through each car with his helpers and stops at every seat, and riders on the railroad&rsquo;s own review page keep mentioning how patient he is with toddlers who are not sure about him yet. That makes this an easy first Santa visit for a shy two-year-old: nobody has to wait in a line or be carried up to a stranger.</p>
<p>The cars are heated, there is a restroom on board and at both stations, and strollers are welcome but the conductor stows them as you board. Children under 2 ride free on your lap. The evening Starlight trains are the same ride after dark, and pajamas are encouraged.</p>
<p>The trains do run in snow. If the railroad cancels for weather it posts the notice on its Facebook page and website, and that is the only case in which tickets are refunded.</p></div>
<ol class="cmx-l cmx-kid__ride" role="list" aria-label="How the ride goes"><li><b>40 min before</b>Arrive, park free, and one adult checks in at the ticket window for the whole group.</li><li><b>Departure</b>The train leaves on time; it does not wait for late parties.</li><li><b>First half hour</b>Out along the old Reading line, with Santa and his helpers making their way down the aisle.</li><li><b>Turnaround</b>A short pause of a few minutes before heading back.</li><li><b>Last half hour</b>Back to the same station. Photos with Santa happen at your seat, so keep the phone handy.</li></ol></div></section>'''

year_rows = [
    ("February", "Valentine&rsquo;s Express", "A 75-minute first class trip for adults 21 and over, with hot and cold hors d&rsquo;oeuvres, desserts, chocolate, flowers and live music. Bring your own wine or beer."),
    ("Spring", "Easter Bunny Express", "A one-hour family ride from Richland or Tuckahoe. The Easter Bunny visits everyone on board, every child gets a small gift, and musicians play."),
    ("July 3", "Fireworks Express", "Park at Richland and ride to the Weymouth Township and Estell Manor fireworks. The train carries your strollers, lawn chairs and coolers, and brings you back after the show. 2026 was its sixth year."),
    ("November", "Veterans Express", "Two patriotic trips from Richland with a 1940s USO style show by the Satin Dollz. Veterans and three family members ride free with a reserved ticket; anyone else can buy a seat."),
    ("Dec, one night", "Grown-Ups Night", "The Santa Express for the 21 and over crowd in the Comet Lounge, with food, live music and bring your own beer or wine."),
    ("Any time", "Charters", "Birthday parties, Christmas parties, school trips, fundraisers and company events. Charter a section or a whole car and bring your own food. Ask Curt Hudson, the passenger services director, at curt@seashorelines.org."),
]
alerts = [("santa-2027", "Santa Express 2027", True), ("valentines", "Valentine&rsquo;s Express", False), ("easter", "Easter Bunny Express", False), ("fireworks", "Fireworks Express", False), ("specials", "Veterans Express and specials", False)]
seasons = f'''<section class="rtt-mp-sec cmx" id="seasons" aria-labelledby="cmx-yr-h"><h2 id="cmx-yr-h">Trains the rest of the year</h2>
<p>The Seashore Lines runs a handful of event trains a year rather than a daily timetable. When we checked on December 8, 2026, the railroad&rsquo;s ticket system already had Valentine&rsquo;s and Easter trains set up for 2027 but no dates on sale.</p>
<ul class="cmx-l cmx-yr" role="list">''' + ''.join(f'<li><b>{m}</b><span><strong>{n}.</strong> {d}</span></li>' for m, n, d in year_rows) + f'''</ul>
<form class="cmx-alert" id="ticket-alerts" novalidate aria-labelledby="cmx-al-h"><h3 id="cmx-al-h">Get one email when tickets go on sale</h3><p>Pick the trains you would ride. We send a note when the railroad opens booking, and nothing else.</p>
<fieldset><legend class="cmx-sr">Trains to hear about</legend>''' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{n}</span></label>' for k, n, c in alerts) + '''</fieldset>
<div class="cmx-alert__row"><label class="cmx-sr" for="cmx-email">Your email</label><input id="cmx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="cmx-btn cmx-btn--go"><span>Email me the dates</span></button></div><p class="cmx-alert__err" role="alert"></p><p class="cmx-alert__fine">Free, from Rally Takes the Train, not the railroad. Unsubscribe anytime. <a href="/privacy">Privacy policy</a></p><p class="cmx-alert__ok" role="status" hidden></p></form></section>'''

go = f'''<section class="rtt-mp-sec cmx" id="go" aria-labelledby="cmx-go-h"><h2 id="cmx-go-h">Parking, check-in and the day around it</h2>
<ul class="cmx-l cmx-dos" role="list">
<li><i aria-hidden="true"></i><b>Screenshot your confirmation.</b> Every ticket is will call. One person per group shows the confirmation page or an ID at the station&rsquo;s ticket window and gets the paper tickets.</li>
<li><i aria-hidden="true"></i><b>Come 30 to 40 minutes early.</b> Missed trains are not refunded and the train will not hold for you. A reminder email arrives 24 to 36 hours before departure.</li>
<li><i aria-hidden="true"></i><b>Book a group of eight or more in one order</b> so you sit together in the same car, or add a note to your booking.</li>
<li><i aria-hidden="true"></i><b>No confirmation page after paying?</b> Email alex@seashorelines.org or curt@seashorelines.org with the name on the order. Your card statement will say FH* Cape May Seashore.</li>
<li><i aria-hidden="true"></i><b>Walk-up seats are rare.</b> A few may be sold at the station once every ticketed rider is seated, but the nearer it gets to Christmas, the less likely.</li>
<li><i aria-hidden="true"></i><b>Hold small hands on the platform.</b> These are working tracks with no fences between you and the rails.</li>
<li><i aria-hidden="true"></i><b>Only service animals ride.</b> Smoking is banned on trains, platforms and in stations, and bicycles go by reservation only.</li>
</ul>
<h3 style="margin-top:26px">Making a shore day of it</h3>
<p>If you are staying in Ocean City, Sea Isle, Avalon, Stone Harbor, the Wildwoods or Cape May, Tuckahoe is your station; it sits on the old junction those shore towns&rsquo; trains all passed through. There is no train into Cape May itself right now, so drive down after the ride for dinner or the Victorian streets. The railroad&rsquo;s site also lists a railbike trip run by Revolution Rail Co., a four-mile out-and-back on Seashore Lines track from behind 609 Lafayette Street in Cape May past the Garrett Family Preserve; check revrail.com for its season before you plan on it.</p>
<p>From Richland, Hammonton, Vineland and Mays Landing are each about 15 minutes away, which makes the Sunday trains an easy morning out for Atlantic and Cumberland County families.</p></section>'''

share = '''<aside class="cmx cmx-share" aria-labelledby="cmx-sh-h" data-ke-skip><h2 id="cmx-sh-h">Sending this to the grandparents?</h2><p>One link with both stations, every departure left and what each seat costs.</p><div class="cmx-share__b"><button type="button" class="cmx-btn cmx-btn--go" data-cmx-share="native" hidden>Share</button><button type="button" class="cmx-btn" data-cmx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="cmx-chip" data-cmx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=\"_blank\" rel=\"noopener\""} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")]) + '</div></aside>'

FAQ = [
    ("What is the Cape May Seashore Lines?", "A short line railroad in southern New Jersey that has run freight and passenger excursion trains on the former Reading Company Cape May Branch since May 1, 1996. Its freight line runs from Winslow, where it meets Conrail, to Cape May City; its passenger trains board at Richland Village and Tuckahoe."),
    ("Where is the Tuckahoe train station?", "At 31 Mill Road and Railroad Avenue in Tuckahoe, Upper Township, south of Route 49 and west of Route 50. GPS units sometimes need Woodbine, NJ 08270 as the town. Parking is free and there are restrooms. The 1897 station, 1906 tower and 1922 water tank are all original Reading Company buildings."),
    ("Does the Santa Express leave from Richland or Tuckahoe?", "Both, on different days. In December 2026 the Saturday trains and the December 23 trains leave from Tuckahoe, and the Sunday trains leave from Richland. The Starlight evening trains run from Tuckahoe on December 11 and Richland on December 18. Your ticket is only good at the station you booked."),
    ("Can you take the Seashore Lines train to Cape May?", "Not right now. The track continues to Cape May City, but the railroad says service between Rio Grande and Cape May City is suspended after thieves stripped tie plates and spikes from a 15-mile stretch. Its passenger trains run between Richland and Tuckahoe, with special trips to Woodbine and Weymouth."),
    ("What does first class include on the Santa Express?", "Cookies and hot chocolate brought to your seat, plus more room: lounge chairs in the Comet Lounge ($65.95 each) or the Vista Valley observation lounge ($76.95 each), or a private family suite for four ($325.95). First class is one price for everyone 2 and up, and Santa visits every car."),
    ("What happens on the Santa Express?", "You ride out from your station for about half an hour, stop for a few minutes and ride back, about 85 minutes in all. Santa and his helpers walk through the train and spend time with each child at their seat, so families take their photos without leaving their seats."),
    ("Can we bring food and a stroller?", "Yes. Coach riders may bring modest snacks and non-alcoholic drinks, and first class riders may bring light hors d&rsquo;oeuvres. Strollers of any size are allowed, but the conductor stows them in a set area of the train."),
    ("What is the Vista Valley car?", "A 1947 Pullman sleeper observation lounge built for the Santa Fe Railway&rsquo;s Super Chief, which it served until 1974. On the Seashore Lines its four drawing rooms are the private family suites and its art deco lounge seats 12 first class riders."),
    ("What other trains does the Seashore Lines run?", "A Valentine&rsquo;s Express for adults in February, the Easter Bunny Express in spring, the Fireworks Express to the Weymouth Township fireworks on July 3, the Veterans Express in November, a Grown-Ups Night Santa train and private charters. 2027 dates were not on sale when we checked on December 8, 2026."),
    ("Are Santa Express tickets refundable?", "No. Online tickets are non-refundable, and missed trains are not refunded. The railroad may move you to another train for a $25 service fee if you ask early enough, and it refunds tickets only if it cancels the train itself, for example for weather."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = '<h2 id="faq">Cape May Seashore Lines: 10 questions families ask</h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'

OLD = open('/tmp/cmsl/old/body.html').read()
near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', OLD).group(0)
near = re.sub(r'(<h2 id="nearby">)[\s\S]*?(<ul class="rtt-mp-near")', r'\1Rail stops across the bay</h2><p>The nearest train museums on our map are on the other side of Delaware Bay, which is shorter as the gull flies than by road. The Wilmington &amp; Western, with its own Santa trains, is the one to pair with a Christmas trip.</p>\2', near)
src = '<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">{t}{NT}</a></li>' for h, t in [
    ("https://www.seashorelines.org/", "The Seashore Lines: news, the Fireworks and Veterans Express, Disclosure Day"),
    ("https://www.seashorelines.org/Passenger/stations", "Passenger stations: Richland, Tuckahoe and Woodbine history and the Cape May City notice"),
    ("https://www.seashorelines.org/Passenger/rail-equipment", "Rail equipment: Vista Valley, Comet I cars, Budd cars and GP38s"),
    ("https://www.seashorelines.org/the-santa-express", "The Santa Express and its stations"),
    ("https://www.seashorelines.org/faqs-the-santa-express", "Santa Express FAQ and policies"),
    ("https://www.seashorelines.org/group-sales-and-charters", "Group sales and charters"),
    ("https://fareharbor.com/embeds/book/capemayseashorelines/items/", "The railroad&rsquo;s FareHarbor booking pages: departures, classes and fares")]) + '</ul><p>Departures, fares, policies and history checked December 8, 2026.</p></details>'

# structured data, from the old graph
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', OLD).group(1))
def stn(n, addr, city, z, county, lat=None, lng=None):
    return {"@type": "TrainStation", "name": n, "address": {"@type": "PostalAddress", "streetAddress": addr, "addressLocality": city, "addressRegion": "NJ", "postalCode": z, "addressCountry": "US"}, "containedInPlace": {"@type": "AdministrativeArea", "name": county}, **({"geo": {"@type": "GeoCoordinates", "latitude": lat, "longitude": lng}} if lat else {})}
RICH = stn("Richland Village Train Station", "1272 Harding Highway", "Richland", "08350", "Atlantic County, New Jersey", 39.49067, -74.88901)
TUCK = stn("Tuckahoe Train Station", "31 Mill Road", "Tuckahoe", "08250", "Cape May County, New Jersey")
def offer(lo, hi, pk):
    return {"@type": "AggregateOffer", "priceCurrency": "USD", "lowPrice": lo, "highPrice": hi, "url": FH.format(pk).replace('&amp;', '&'), "availability": "https://schema.org/InStock"}
trips_ld = [
    {"@type": "TouristTrip", "@id": U + "#trip-santa-tuckahoe", "name": "The Santa Express from Tuckahoe", "description": "An 85-minute round trip from Tuckahoe station with Santa visiting every child on board. Coach and first class.", "touristType": ["Families with young children"], "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": TUCK}]}, "offers": offer(34.95, 325.95, 171112), "provider": {"@id": U + "#operator"}},
    {"@type": "TouristTrip", "@id": U + "#trip-santa-richland", "name": "The Santa Express from Richland Village", "description": "An 85-minute round trip from Richland Village station with Santa visiting every child on board. Coach and first class.", "touristType": ["Families with young children"], "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": RICH}]}, "offers": offer(34.95, 325.95, 171108), "provider": {"@id": U + "#operator"}},
]
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'Museum' in ts:
        n['description'] = "Cape May Seashore Lines is a short line railroad in Atlantic and Cape May counties, New Jersey, running freight and passenger excursion trains on the former Reading Company Cape May Branch since 1996, with the Santa Express and other event trains boarding at Richland Village and Tuckahoe stations."
        n['address'] = TUCK['address']; n['geo'] = RICH['geo']
        n['hasMap'] = maps("31 Mill Road, Woodbine, NJ 08270").replace('&amp;', '&')
        n['email'] = "curt@seashorelines.org"
        n['telephone'] = "+1-609-602-1264"
        n['additionalProperty'] = [
            {"@type": "PropertyValue", "name": "Boarding stations", "value": "Richland Village, 1272 Harding Highway, Richland, NJ 08350; Tuckahoe, 31 Mill Road, Tuckahoe, NJ 08250"},
            {"@type": "PropertyValue", "name": "Santa Express fares as posted", "value": "December 2026: coach $38.95 ages 13 and up and $34.95 ages 2 to 12 ($40.95 and $36.95 on December 23); Comet Lounge $65.95; Vista Valley observation lounge $76.95; private family suite for four $325.95; under 2 free on a lap"},
            {"@type": "PropertyValue", "name": "Santa Express length", "value": "About 85 minutes round trip"},
            {"@type": "PropertyValue", "name": "Schedule", "value": "Event trains rather than daily service: Valentine's Express, Easter Bunny Express, Fireworks Express (July 3), Veterans Express (November), Santa Express (Thanksgiving to Christmas)"},
            {"@type": "PropertyValue", "name": "Cape May City service", "value": "Rio Grande to Cape May City service suspended after track material theft (checked December 8, 2026)"}]
        n['priceRange'] = "$34.95 to $325.95"; n['currenciesAccepted'] = "USD"; n['isAccessibleForFree'] = False
        n['amenityFeature'] = [{"@type": "LocationFeatureSpecification", "name": x, "value": True} for x in ["Train rides", "Free parking at both stations", "Restrooms on board and at stations", "Climate-controlled cars", "Strollers stowed by the conductor", "Private family suites", "Charters"]]
        n['containsPlace'] = [RICH, TUCK]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": x["@id"]}} for x in trips_ld]
        n['foundingDate'] = "1996-05-01"
        n.pop('touristType', None); n['touristType'] = [{"@type": "Audience", "audienceType": "Families with young children"}, {"@type": "Audience", "audienceType": "Railroad enthusiasts"}]
    if 'Organization' in ts and n.get('@id', '').endswith('#operator'):
        n['telephone'] = "+1-609-602-1264"; n['email'] = "curt@seashorelines.org"; n['foundingDate'] = "1996-05-01"
        n['description'] = "Short line railroad providing freight service between Winslow and Cape May City, New Jersey, interchanging with Conrail at Winslow, plus passenger excursions from Richland Village and Tuckahoe and railcar storage."
        n['alternateName'] = ["The Seashore Lines", "CMSL"]
        for cp in (n.get('contactPoint') if isinstance(n.get('contactPoint'), list) else [n.get('contactPoint')] if n.get('contactPoint') else []):
            cp['email'] = "curt@seashorelines.org"; cp.pop('telephone', None); cp['contactType'] = "passenger services"
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#stations .cmx-st__who", "#faq-3"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Cape May Seashore Lines, Seashore Lines railroad, Santa Express, Cape May Christmas train, Cape May Santa train, Tuckahoe train station, Richland Village train station, Cape May train ride, Vista Valley, Cape May Branch"
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += trips_ld
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = open(os.path.join(HERE, SLUG + '.css')).read(); JS = open(os.path.join(HERE, SLUG + '.js')).read()
font = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Overpass:wght@700;800&amp;display=swap">'
NEW = (head + lede + '</div>\n<div class="rtt-post rtt-mu-page rtt-mp cmx-page">' + toc + stations + seats + line + cars + kids + seasons + go + near + share + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-new-jersey">Back to train museums in New Jersey</a></nav>' + LD + '</div>' + font + CSS + JS)
open(os.path.join(HERE, SLUG + '.html'), 'w').write(NEW)
txt = re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW); txt = H.unescape(re.sub(r'<[^>]+>', ' ', txt))
print('words', len(txt.split()), 'bytes', len(NEW))
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', '', NEW)
bad = [w for w in ['—', '–', '!', 'agical', ' - '] if w in H.unescape(re.sub(r'<[^>]+>', ' ', vis))]
print('bad', bad)
