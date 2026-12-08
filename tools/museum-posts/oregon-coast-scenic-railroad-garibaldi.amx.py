# Oregon Coast Scenic Railroad, Dec 8 2026 v3: A&M (amx) design, Christmas first, history, booking, then practical.
# Keeps the Dec 8 research and booking links, and adds back what the October page had (glance, contact, socials,
# passport, flip book, Bring Rally along with coloring pages, claim box, more box, cross-links, history facts).
import re, json, html as H
W = '/home/claude/museum-work/oregon-coast-scenic-railroad-garibaldi/'
R = lambda n: open(W + n).read()
SLUG = 'oregon-coast-scenic-railroad-garibaldi'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
TAG = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FH = lambda pk: f'https://fareharbor.com/embeds/book/oregoncoastscenic/items/{pk}/?{TAG}'
XP = '/christmas-train-rides/oregon/candy-cane-express-garibaldi'
TL = '/christmas-train-rides/oregon/rockaway-beach-tree-lighting-train-garibaldi'
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
bk = lambda pk, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'

# ---------- top (site wrapper, kept from the October page) ----------
badges = R('raw_badges').replace('Fall Splendor trains to November 15, 2026; Candy Cane Express from November 27', 'Candy Cane Express to December 23, 2026; 2027 season coming soon')
hl = R('raw_hl')
top = f'''<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="OR">
<nav class="rtt-mp-crumb" aria-label="Breadcrumb"><ol><li><a href="/train-museums">Train museums</a></li><li><a href="/museums/train-museums-oregon">Oregon</a></li><li><a href="/museums/train-museums-oregon#city-garibaldi">Garibaldi</a></li><li aria-current="page">Oregon Coast Scenic Railroad</li></ol></nav><p class="rtt-post__meta"><span>Garibaldi, Oregon &middot; Updated December 8, 2026 &middot; 15 min read</span></p>{badges}<p class="rtt-post__lede">The Oregon Coast Scenic Railroad is a nonprofit that runs a 1925 logging steam engine and a string of blue passenger cars along Tillamook Bay and the open Pacific, between three small depots in Garibaldi, Rockaway Beach and Wheeler.</p>{hl}{R('raw_row')}</p>
</div>'''

toc = '''<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol><li><a href="#christmas">The Candy Cane Express</a></li><li><a href="#story">A logging railroad museum that moves</a></li><li><a href="#engine-25">Engine No. 25</a></li><li><a href="#trips">Three ways to ride the coast</a></li><li><a href="#cars">Pick your car and fares</a></li><li><a href="#year">The OCSR year and ticket alerts</a></li><li><a href="#kids">Which train for which kid</a></li><li><a href="#before">Know before you go</a></li><li><a href="#nearby">Nearby train museums</a></li><li><a href="#rally">A train book for the drive</a></li><li><a href="#faq">Questions riders ask</a></li></ol></nav>'''

# ---------- 1. Christmas ----------
tide = R('frag_tide')
tide = tide.replace('<div class="ocx-tide">', '<div class="amx-tbl amx-deps">').replace('class="ocx-dep is-peak"', 'class="amx-chip amx-dep is-peak"').replace('class="ocx-dep"', 'class="amx-chip amx-dep"').replace('data-ocx-book=', 'data-amx-book=')
assert 'ocx' not in tide
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="amx-xmas-h"><h2 id="amx-xmas-h">The Candy Cane Express, Garibaldi to Rockaway Beach</h2>
<p>December on this railroad means one train: an hour behind the steam engine, out along the mouth of Tillamook Bay to Rockaway Beach and straight back, with Santa working his way down the cars. Below is every departure still on sale. Each time opens that exact train in the railroad&rsquo;s own FareHarbor checkout, where you pick a car and seats from the seat map.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>1</b><span>hour</span></div><div class="amx-trip__b"><h3>Candy Cane Express</h3><p class="amx-trip__k">November 27 to December 23, 2026, from the Garibaldi depot</p><p>Every ticket brings cocoa and locally baked cookies to your seat, paper to write a letter to Santa, a visit and a candy cane from Santa himself, a live musician playing Christmas songs and a small gift shop on board. The train lights up for the season. There is no stop at the far end, so it suits toddlers who are done after an hour.</p><p class="amx-trip__fare">Indoor cars $42 ages 13 and up, $32 ages 3 to 12 (peak trains $48 and $38). Covered outdoor car $33 and $23 (peak $37 and $27); dogs ride here. The caboose $500 for up to 10 people, $600 on peak trains, with a private Santa visit. Children 2 and under ride free on a lap, booked with an adult.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{XP}">Seat tips and the full guide</a>{bk(199564, "All Christmas dates", "candy-cane", "amx-link")}</div></div></li>
</ol>
<h3 class="amx-h3">Departures still on sale</h3>
{tide}</div>
<p class="amx-note amx-deps__key"><span class="amx-chip amx-dep is-peak" aria-hidden="true">4 pm</span> peak price <span class="amx-chip amx-dep" aria-hidden="true">5 pm</span> regular price</p>
<p class="amx-deps__gone" hidden>The 2026 Candy Cane Express has finished. <button type="button" class="amx-btn" data-amx-alert="candy-cane-2027">Email me when 2027 seats open</button></p>
<p>The season opened on November 27 with the <a href="{TL}">Rockaway Beach Tree Lighting Train</a>: a decorated steam train from Garibaldi at 5:30 pm to the town tree lighting, back by 7:30 pm, so families skipped the parking. No cocoa or cookies on that one. Want more December rides in the state? See <a href="/blog/christmas-train-ride-oregon">Christmas train rides in Oregon</a>.</p>
<p class="amx-note">21 departures on sale when we read the railroad&rsquo;s FareHarbor calendar on December 8, 2026. Tickets are sold by the railroad through FareHarbor; Rally may earn a commission, at no cost to you.</p></section>'''

# ---------- 2. History ----------
story = '''<section class="rtt-mp-sec amx" id="story" aria-labelledby="amx-story-h"><h2 id="amx-story-h">A logging railroad museum that moves</h2>
<p>Most railroad museums keep their engines behind a rope. The Oregon Coast Scenic Railroad is a 501(c)(3) nonprofit whose stated mission is to educate about, preserve and restore the logging railroad heritage of the Pacific Northwest. Rare logging equipment is lost every year, so the crews go looking for it, repair it with hard-won skill and run it where you can ride behind it. Static displays of engines and artifacts are part of it, but the real exhibit hall is a train rolling along the coast while car hosts talk about the history of the area, its wildlife and why conservation matters on the North Coast.</p>
<blockquote class="amx-pull"><p>Few places let you ride behind restored logging steam power within sight of the Pacific.</p></blockquote>
<p>The rails are Tillamook County&rsquo;s historic railroad line, once the Southern Pacific&rsquo;s Tillamook Branch. It runs from the Tillamook Air Museum blimp hangar south of Tillamook up through Garibaldi, Rockaway Beach and Wheeler, where the tracks turn east into the Coast Range. In steam days that was hard going: past Wheeler the branch climbs the Salmonberry River canyon, and at Salmonberry, mile post 815.7, the Southern Pacific kept helper engines to shove trains over the mountains. The railroad has been reopening track up that canyon and has run steam there again, along with special trips to the Nehalem River.</p>
<p>One bridge on that stretch is older than the branch itself. The second crossing of the Nehalem River was built in 1896 by the Phoenix Bridge Company for the Central Pacific, the western half of the first transcontinental railroad, as a bridge over the Truckee River at Verdi, California. When heavier trains outgrew it, the Southern Pacific moved it here in 1930.</p>
<p>The collection grew when the railroad bought the engines of Fred Kepner, who was born December 20, 1947, founded the Great Western Railroad Museum in the late 1970s and saved more than a dozen steam locomotives and other equipment. Some of his pieces went on to new homes. The ones that stayed form the Kepner Memorial Collection, kept at the railroad&rsquo;s shops in Garibaldi and Tillamook.</p>
<h3 class="amx-h3">What to look for on the day</h3>
<ul class="amx-dos" role="list"><li><b>The steam fleet.</b> The railroad describes a large historic steam fleet of rare logging engines brought back to running order by its own crews.</li><li><b>The Kepner Memorial Collection.</b> The locomotives Fred Kepner saved, now at the Garibaldi and Tillamook shops.</li><li><b>The open air cars.</b> The best seats for the coastline and the sound of the locomotive up front.</li><li><b>The bay window caboose.</b> A former freight caboose that small groups rent for a private ride.</li><li><b>The Rockaway Beach depot.</b> Next to the red Visitor Information caboose, and the start for the Halloween train.</li></ul>
<h3 class="amx-h3">Volunteers who learn to fire and run steam</h3>
<p>Day to day, the railroad runs on volunteers. It takes newcomers with no experience and trains them as car hosts, conductors, firemen and engineers; the volunteer form is on its contact page. You can also help by buying a season pass or gift card, shopping its online store, or donating toward a second wheelchair lift and the upkeep of the line.</p></section>'''

log = [('1925', 'Delivered new to the McCloud River Railroad and put to work in logging service.'),
       ('1953', 'Pulls its first rail fan excursion, three cabooses of riders out to Pondosa and back.'),
       ('1955', 'Painted up to lead the Golden Spike excursion marking the line&rsquo;s new extension to Burney, then sent straight back to the woods.'),
       ('1962 to 1975', 'Its first long run as an excursion engine.'),
       ('1982 to 1986', 'Excursions again, in a partnership with the Great Western Railway Museum.'),
       ('1997 to 2001', 'Back once more, with a last few trips in November 2008.'),
       ('2012', 'Running on the Oregon Coast Scenic Railroad out of Garibaldi.'),
       ('2025', 'Turns 100 in September, still pulling trains along Tillamook Bay.')]
engine = f'''<section class="rtt-mp-sec amx" id="engine-25" aria-labelledby="amx-25-h"><h2 id="amx-25-h">No. 25, a logging engine that turned 100</h2>
<p>The engine at the front of most steam trips here was the last new steam locomotive the McCloud River Railroad bought, for its lumber line in Northern California. It spent about thirty years hauling logs out of the woods, carrying fire pumps and firefighting tools on its tender, before it became the best-known engine the McCloud ever owned, the one rail fans came to ride behind.</p>
<dl class="amx-roster"><div><dt><b>Built</b><span>by Alco</span></dt><dd>September 1925</dd></div><div><dt><b>Type</b><span>wheel arrangement</span></dt><dd>2-6-2, called a Prairie</dd></div><div><dt><b>Driving wheels</b><span>diameter</span></dt><dd>46 inches</dd></div><div><dt><b>Weight</b><span>engine</span></dt><dd>144,000 pounds</dd></div></dl>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{y}</b><span>{t}</span></li>' for y, t in log)}</ul>
<p>With equipment this old, the railroad notes, the locomotive on any given day can change without notice. If steam matters to your family, check the dates listed on each excursion&rsquo;s page; the Christmas and Halloween trains are billed as steam.</p></section>'''

# ---------- 3. Booking ----------
profile = '''<figure class="amx-prof" aria-labelledby="amx-prof-c"><svg viewBox="0 0 720 230" role="img" aria-labelledby="amx-prof-t amx-prof-d"><title id="amx-prof-t">The passenger line from Garibaldi to Wheeler</title><desc id="amx-prof-d">A sketch of the line. From Garibaldi on Tillamook Bay the track runs north past the bay mouth and along the ocean to Rockaway Beach, then through coastal forest to Wheeler on Nehalem Bay, where the old Southern Pacific branch turns east toward the Salmonberry River canyon. The Coastal Excursion covers Garibaldi to Rockaway Beach, the Splendor trains cover Rockaway Beach to Wheeler, and the Wheeler Limited covers both.</desc>
<defs><linearGradient id="amx-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f4a35" stop-opacity=".28"/><stop offset="1" stop-color="#2f4a35" stop-opacity="0"/></linearGradient></defs>
<path d="M30 170 C 90 168 120 160 170 150 S 260 128 330 128 C 400 128 430 120 480 104 S 570 70 620 66 L 690 40 L 690 196 L 30 196 Z" fill="url(#amx-g)"/>
<path d="M30 170 C 90 168 120 160 170 150 S 260 128 330 128 C 400 128 430 120 480 104 S 570 70 620 66" fill="none" stroke="#231c19" stroke-width="3"/>
<path d="M620 66 L 690 40" fill="none" stroke="#231c19" stroke-width="3" stroke-dasharray="6 6"/>
<g stroke="#231c19" stroke-width="2"><path d="M596 70v18M606 68v18"/></g>
<g class="amx-svg-dot"><circle cx="30" cy="170" r="7"/><circle cx="330" cy="128" r="7"/><circle cx="620" cy="66" r="7"/></g>
<g class="amx-svg-l"><text x="22" y="154" text-anchor="start">Garibaldi</text><text x="330" y="154" text-anchor="middle">Rockaway Beach</text><text x="612" y="104" text-anchor="end">Wheeler</text><text x="690" y="30" text-anchor="end">to Salmonberry canyon</text><text x="190" y="184" text-anchor="middle">Tillamook Bay mouth, then ocean</text><text x="470" y="140" text-anchor="middle">Nehalem Bay</text></g>
<g class="amx-svg-trip"><path d="M30 222H330" stroke="#8c1005" stroke-width="6"/><text x="40" y="214">Coastal Excursion</text><path d="M330 12H620" stroke="#c99a2e" stroke-width="6"/><text x="612" y="8" text-anchor="end">Spring and Fall Splendor</text></g></svg>
<figcaption id="amx-prof-c">A sketch, not to scale. The Wheeler Limited and the grown-up evening trains run the whole way, Garibaldi to Wheeler. Only the Garibaldi depot has a wheelchair lift.</figcaption></figure>'''

trips = f'''<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="amx-trips-h"><h2 id="amx-trips-h">Three ways to ride the coast</h2>
<p>Every regular train uses some part of one stretch of shoreline, and the railroad has over 30 miles of active track in all. Garibaldi to Rockaway Beach hugs the mouth of Tillamook Bay and then the open ocean. Rockaway Beach to Wheeler runs through coastal forest and along the estuaries of Nehalem Bay. The 2027 season is not on sale yet; the railroad says tickets are coming soon, so what follows is how each train ran in 2026. Ticket prices always include the ride out and the ride back.</p>
{profile}
<ol class="amx-list" role="list">
<li class="amx-trip" id="coastal-excursion"><div class="amx-trip__n"><b>1</b><span>hour aboard</span></div><div class="amx-trip__b"><h3>Oregon Coastal Excursion</h3><p class="amx-trip__k">Garibaldi or Rockaway Beach, 30 minutes each way, at least 30 minutes ashore</p><p>The railroad&rsquo;s signature trip and its most popular. You board at either end, ride half an hour along the bay mouth and the ocean, get off, and come back on the train of your choice. The minimum layover is 30 minutes, but you can book a later return and make a beach afternoon of it in Rockaway Beach, or lunch in Garibaldi. In summer No. 25 usually pulls it; in spring it is one of the vintage diesels.</p><p>One booking quirk catches people out: you book the outbound ride, then, before paying, tap the banner to book your return trip. The return costs nothing extra, but it is required.</p><p class="amx-trip__fare">2026: $36 adults 13 to 64, $27 children 2 to 12, $32 seniors 65 and up, veterans and first responders.</p><div class="amx-trip__act">{al("coastal-excursion", "Email me when 2027 tickets open")}</div></div></li>
<li class="amx-trip" id="splendor"><div class="amx-trip__n"><b>2.5</b><span>hours</span></div><div class="amx-trip__b"><h3>Spring Splendor and Fall Splendor</h3><p class="amx-trip__k">Rockaway Beach to Wheeler and back, with 45 minutes in Wheeler</p><p>The longer, quieter run, north past the beach towns and then inland along Nehalem Bay with the Coast Range ahead. In Wheeler you have about 45 minutes to shop or grab a bite. In 2026 Spring Splendor ran April 18 to May 17, and Fall Splendor October 2 to November 15, with steam on most fall weekends through November 1 and diesel after that.</p><p>These trains board at Rockaway Beach, which has no wheelchair lift yet. The railroad has a Travel Oregon grant to add lifts at Rockaway Beach and Wheeler; call before you book if you need one.</p><p class="amx-trip__fare">2026: Fall Splendor $36, $27 and $32; Spring Splendor $33.92 adults, $25.44 children, $28.62 seniors.</p><div class="amx-trip__act">{al("splendor", "Email me when Splendor dates open")}</div></div></li>
<li class="amx-trip" id="wheeler-limited"><div class="amx-trip__n"><b>4</b><span>hours</span></div><div class="amx-trip__b"><h3>Wheeler Limited</h3><p class="amx-trip__k">Summer evenings: 4 hours from Garibaldi or 2.5 hours from Rockaway Beach, with an hour in Wheeler</p><p>New in 2026, and the only regular way to ride the whole line. Engine No. 25 pulls it in the late afternoon light, Wheeler&rsquo;s shops and restaurants stay open late for the hour-long stop, and the ride back runs right through golden hour. Garibaldi riders see Tillamook Bay too; Rockaway Beach riders save time and money.</p><p class="amx-trip__fare">2026: from Garibaldi $44 adults, $35 children, $40 seniors 55 and up; from Rockaway Beach $37, $29 and $33.</p><div class="amx-trip__act">{al("wheeler-limited", "Email me about the 2027 Wheeler Limited")}</div></div></li>
</ol>
<p class="amx-note">Fares as listed on oregoncoastscenic.org and its FareHarbor pages for 2026, checked December 8, 2026; the excursion pages say their prices include processing fees. 2027 fares were not posted yet.</p></section>'''

fares_tbl = re.search(r'<div class="ocx-tbl">.*?</table></div>', R('frag_fares'), re.S).group(0).replace('ocx-tbl', 'amx-tbl amx-fares')
cars_tbl = re.search(r'<div class="ocx-tbl ocx-cars">.*?</table></div>', R('frag_cars'), re.S).group(0).replace('ocx-tbl ocx-cars', 'amx-tbl amx-cars-t')
cars = f'''<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="amx-cars-h"><h2 id="amx-cars-h">Pick your car</h2>
<p>On the coast the right car matters more than the right train. You choose the car when you book, and on busy trains the railroad cannot move you on the day, so decide with the forecast in mind. The outdoor cars are where you hear the engine and smell the salt air; they are also where the rain finds you. Trains are pulled by one of the historic steam locomotives or a vintage diesel, and the cars run from historic coaches to table cars and open air cars.</p>
{cars_tbl}
<p>Dogs and other small pets such as cats may ride only in the outdoor cars; only task-trained service animals go in the indoor cars. The railroad&rsquo;s advice for the open cars is short: bundle up.</p>
<h3 class="amx-h3">What a seat cost in 2026</h3>
{fares_tbl}
<p>Infants ride free on regular excursions if they are under 2, and on the Candy Cane Express at 2 and under, booked with an adult. Caboose rentals were $410 on the Coastal Excursion and Fall Splendor, $477 on the Wheeler Limited and $500 to $600 at Christmas. Steam cab rides ran $150 to $159 and diesel cab rides $120 to $126 on regular trips, and the Wheeler Limited cab ride from Garibaldi was $265.</p>
<h3 class="amx-h3">Ride up front, or have a car to yourselves</h3>
<p><b>Locomotive cab rides</b> put you in the cab with the engineer on select days, steam or diesel. Riders 10 to 18 must come with an adult, and under 10 is not allowed. The <b>bay window caboose</b>, once used on freight trains, rents to a group of up to 10, booked at least 24 hours ahead; it suits a small birthday party or a couple. It has no restroom, is not wheelchair accessible and is closed off from the rest of the train while moving. Groups of 20 or more get 10% off their whole order, and whole passenger cars, which hold 40 to 90 people, or an entire train with your choice of steam or diesel, can be chartered by calling the office.</p></section>'''

year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="amx-year-h"><h2 id="amx-year-h">The OCSR year</h2>
<p>Around the regular excursions the railroad runs short themed trains for families and evening trains for grown-ups. Here is how 2026 went.</p>
<ul class="amx-cal" role="list"><li><b>Spring</b><span>Easter Eggstravaganza: an hour with the Easter Bunny hopping between cars and a giant egg of toys and candy for each child, wheelchair accessible from Garibaldi. School Days in May bring classes out for a steam ride and a talk from an engineer.</span></li><li><b>March</b><span>St. Patrick&rsquo;s Pub Train, 21 and over: Saturday, March 13, 2027, 5:30 to 7:30 pm from Rockaway Beach, steam powered, with live Irish folk music and two drink tickets. From $67; not on sale yet.</span></li><li><b>Summer</b><span>Fourth of July Fireworks Spectacular, about three hours from Garibaldi to Rockaway Beach; watch from the train or on the ground and head back when the five-minute whistle sounds. It sells out every year and pulls every car the railroad has. Plus the Garibaldi Days Parade Shuttle, so you skip the traffic.</span></li><li><b>Evenings</b><span>Moonlight Excursion, 21 and over: about three hours from Garibaldi to Wheeler at sunset and back in the dark, two drink tickets for Pelican Brewing beer or Nehalem Bay Winery wine, and a cupcake halfway. From $57.</span></li><li><b>Fall</b><span>Oktoberfest Excursion, an evening steam train toward Wheeler with an accordionist, local beer or wine, and a homemade pretzel or German chocolate cupcake. The Halloween Coast Train ran October 24 to 30, from $25: an hour from Rockaway Beach with trick or treating as children board, a gift bag with every child ticket and apple cider for everyone. More in <a href="/blog/halloween-train-ride-oregon">Halloween train rides in Oregon</a>.</span></li><li><b>Holidays</b><span>The Tree Lighting Train and the Candy Cane Express, <a href="#christmas">above</a>.</span></li></ul>
<div class="amx-trip__act">{al("holiday", "Email me when holiday trains open")}{al("adult", "Email me about the St. Patrick&rsquo;s train")}</div>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="amx-alert-h"><h3 id="amx-alert-h">Hear the day 2027 tickets open</h3><p>The railroad says 2027 tickets are coming soon, and its Fourth of July train sells out every year. Pick the trains you would ride and we will send one email when tickets go on sale.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend><label><input type="checkbox" name="s" value="coastal-excursion" checked><span>Coastal Excursion</span></label><label><input type="checkbox" name="s" value="splendor"><span>Spring and Fall Splendor</span></label><label><input type="checkbox" name="s" value="wheeler-limited"><span>Wheeler Limited</span></label><label><input type="checkbox" name="s" value="holiday"><span>Halloween, Easter and Fourth of July</span></label><label><input type="checkbox" name="s" value="adult"><span>St. Patrick&rsquo;s and other 21+ trains</span></label><label><input type="checkbox" name="s" value="candy-cane-2027"><span>Candy Cane Express 2027</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">One email per season, sent by Rally Takes the Train rather than the railroad. Unsubscribe whenever you like. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form>
<h3 class="amx-h3" id="passes">Coming back often? The season pass and gift cards</h3>
<p>A season pass gives unlimited rides for a year from the day you buy it on the regular excursions: Spring Break, Spring Splendor, the Coastal Excursion and Fall Splendor, though not the special event trains. It comes as an individual pass, an individual plus one guest, or a family pass for 2 adults and up to 4 children. You book each ride online with your pass code, one ride a day when there is space; passholders get 10% off merchandise and hear early about special event trains. Digital gift cards work on any train, regular or special, an easy present when you do not know the date yet.</p>
<div class="amx-trip__act">{bk(524847, "Season pass options", "season-pass", "amx-btn")}{bk(199572, "Buy a gift card", "gift-card", "amx-link")}</div></section>'''

# ---------- 4. Kids, before you go, nearby, share, Rally, sources, FAQ ----------
kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="amx-kids-h"><h2 id="amx-kids-h">Which train for which kid</h2>
<ul class="amx-age" role="list"><li><b>Toddlers</b><span>An hour is plenty. The Candy Cane Express, the Halloween Coast Train and the Easter train are all about an hour with no stop, and something happens every few minutes: cocoa, a costume parade, Santa or the Bunny.</span></li><li><b>Ages 4 to 8</b><span>The Coastal Excursion. Thirty minutes on the train, then off at Rockaway Beach for the sand, then thirty minutes back. Book a later return if you want a real beach stop.</span></li><li><b>8 and up</b><span>Fall or Spring Splendor, or the Wheeler Limited. Longer rides, a new town at the far end, and for a train-mad kid of 10 or more, a cab ride with the engineer.</span></li></ul>
<p>Children 2 and under ride on a lap for free, but still need a ticket booked with an adult. The historic cars have restrooms on board, though they are not wheelchair accessible, and the caboose has none.</p></section>'''

dep = R('frag_depots')
dep = re.sub(r'</ul></section>$', '</ul>', dep).replace('class="ocx-depots"', 'class="amx-depots"').replace('class="ocx-dos"', 'class="amx-dos"')
dep = dep.replace('No wheelchair lift, for boarding or for getting off on a layover.', 'The railroad gives nearby addresses of 103 S First St and 125 Oregon Coast Hwy, so look for the caboose. No wheelchair lift, for boarding or for getting off on a layover.')
dep = dep.replace('The layover stop for the Splendor trains and the Wheeler Limited. No wheelchair lift.', 'Nearby addresses the railroad gives are 580 Marine Drive and 495 N Hwy 101, Wheeler, OR 97147. The layover stop for the Splendor trains and the Wheeler Limited. No wheelchair lift.')
dep = re.sub(r'<p><a href="(https://goo\.gl[^"]+)" target="_blank" rel="noopener">([^<]+)<span class="rtt-sr"> \(opens in a new tab\)</span></a></p>', r'<a class="amx-link" href="\1" target="_blank" rel="noopener">\2<span class="rtt-sr"> (opens in a new tab)</span></a>', dep)
assert 'ocx' not in dep and dep.count('amx-link') == 3
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=Oregon%20Coast%20Scenic%20Railroad%2C%20306%20American%20Avenue%2C%20Garibaldi%2C%20OR%2097118'
contact = f'''<div class="amx-glance amx-contact" id="contact"><h3>Contact and directions</h3><dl><div><dt>Address</dt><dd><a href="{MAP}" target="_blank" rel="noopener">306 American Avenue, Garibaldi, OR 97118{SR}</a></dd></div><div><dt>Phone</dt><dd><a href="tel:+15038427972">(503) 842-7972</a></dd></div><div><dt>Email</dt><dd><a href="mailto:info@oregoncoastscenic.org">info@oregoncoastscenic.org</a></dd></div><div><dt>Website</dt><dd><a href="https://oregoncoastscenic.org/" target="_blank" rel="noopener">oregoncoastscenic.org{SR}</a></dd></div><div><dt>Follow</dt><dd><a href="https://www.facebook.com/OregonCoastScenicRR" target="_blank" rel="noopener">Facebook{SR}</a> &middot; <a href="https://www.instagram.com/oregoncoast_scenicrailroad" target="_blank" rel="noopener">Instagram{SR}</a></dd></div></dl><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://oregoncoastscenic.org/" target="_blank" rel="noopener">Railroad website{SR}</a><a class="amx-btn" href="{MAP}" target="_blank" rel="noopener">Directions{SR}</a><a class="amx-btn" href="tel:+15038427972">Call</a><a class="amx-btn" href="mailto:info@oregoncoastscenic.org">Email</a></div></div>'''
glance = '''<div class="amx-glance"><h3>Oregon Coast Scenic Railroad at a glance</h3><dl><div><dt>Office hours</dt><dd>Monday to Friday, 9 am to 4 pm in summer, 10 am to 4 pm in winter; train dates vary by season</dd></div><div><dt>Fares</dt><dd>Vary by trip; in 2026 the Candy Cane Express started at $23 for a child in the covered outdoor car and the Halloween Coast Train at $25</dd></div><div><dt>Train rides</dt><dd>Steam or vintage diesel, from Garibaldi, Rockaway Beach and Wheeler; the ride back is in the fare</dd></div><div><dt>Seasonal trains</dt><dd>Spring and Fall Splendor, Halloween Coast Train, Candy Cane Express, School Days</dd></div><div><dt>Plan for</dt><dd>1 to 4 hours depending on the trip</dd></div><div><dt>Best for</dt><dd>Families on a North Coast getaway and logging railroad fans</dd></div><div><dt>Best ages</dt><dd>All ages; the one-hour trains suit toddlers best</dd></div><div><dt>Accessibility</dt><dd>Wheelchair lift at the Garibaldi depot only, not at Rockaway Beach or Wheeler</dd></div></dl><p class="amx-note">Hours and fares as the railroad posts them, checked December 8, 2026. Confirm before you go.</p></div>'''
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="amx-before-h"><h2 id="amx-before-h">Know before you go</h2>
<div class="amx-twin">{glance}{contact}</div>
<h3 class="amx-h3">The three depots</h3>
{dep}</section>'''

near = R('frag_near')

share = '''<aside class="amx amx-share amx-share--plain" aria-labelledby="amx-share-h" data-ke-skip><div><h2 id="amx-share-h">Planning a coast weekend with someone?</h2><p>Send them the Christmas departures, the three rides and the fares in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button><a class="amx-chip" data-amx-share="sms" data-ke-skip data-no-rbo href="#">Text</a><a class="amx-chip" data-amx-share="whatsapp" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">WhatsApp</a><a class="amx-chip" data-amx-share="facebook" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Facebook</a><a class="amx-chip" data-amx-share="pinterest" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Pinterest</a><a class="amx-chip" data-amx-share="email" data-ke-skip data-no-rbo href="#">Email</a><a class="amx-chip" data-amx-share="x" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">X</a><a class="amx-chip" data-amx-share="threads" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Threads</a><a class="amx-chip" data-amx-share="bluesky" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Bluesky</a><a class="amx-chip" data-amx-share="reddit" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Reddit</a></div></div></aside>'''

rally = R('raw_rally')
more = R('raw_more')
claim = R('raw_claim')
src = R('frag_src').replace('<li><a href="https://fareharbor.com/embeds/book/oregoncoastscenic/items/"',
  '<li><a href="https://www.facebook.com/OregonCoastScenicRR" target="_blank" rel="noopener">Oregon Coast Scenic Railroad on Facebook<span class="rtt-sr"> (opens in a new tab)</span></a></li><li><a href="https://www.instagram.com/oregoncoast_scenicrailroad" target="_blank" rel="noopener">Oregon Coast Scenic Railroad on Instagram<span class="rtt-sr"> (opens in a new tab)</span></a></li><li><a href="https://fareharbor.com/embeds/book/oregoncoastscenic/items/"').replace('href="https://fareharbor.com/embeds/book/oregoncoastscenic/items/" target="_blank" rel="noopener"', f'href="https://fareharbor.com/embeds/book/oregoncoastscenic/items/?{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo')
assert src.count('instagram') == 1

faq_old = re.findall(r'<summary>(.*?)</summary><p>(.*?)</p></details>', R('frag_faq'), re.S)
faq = list(faq_old) + [
 ('Is the Oregon Coast Scenic Railroad wheelchair accessible?', 'Partly. The Garibaldi depot has a wheelchair lift, but the Rockaway Beach and Wheeler depots do not yet. Board at Garibaldi, arrive 30 minutes early and note it in your booking comments; wheelchairs must be 28 inches wide or less for the historic cars. The railroad is raising money for a second lift and has a Travel Oregon grant toward lifts at the other two depots.'),
 ('How can I volunteer with the Oregon Coast Scenic Railroad?', 'The railroad welcomes volunteers with no experience and trains them as car hosts, conductors, firemen and engineers. Fill out the volunteer form on the contact page at oregoncoastscenic.org or call the office at (503) 842-7972.'),
]
assert len(faq) == 12
faq_html = '<h2 id="faq">Oregon Coast Scenic Railroad: <em>12 questions riders ask</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(faq, 1)) + '</div>'

# ---------- structured data ----------
ldm = re.search(r'<script type="application/ld\+json">(.*?)</script>', R('frag_ld'), re.S)
g = json.loads(ldm.group(1))
txt = lambda h: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', h))).strip()
for n in g['@graph']:
    if n.get('@type') == 'FAQPage':
        n['mainEntity'] = [{'@type': 'Question', 'name': txt(q), 'acceptedAnswer': {'@type': 'Answer', 'text': txt(a)}} for q, a in faq]
    if n.get('@type') in ('WebPage', 'BlogPosting'):
        n['dateModified'] = '2026-12-08'
        if 'speakable' in n: n['speakable']['cssSelector'] = ['.rtt-post__lede', '#christmas .amx-trip__fare', '#trips .amx-trip__k']
assert not any(n.get('@type') == 'Event' for n in g['@graph'])
ld = '<script type="application/ld+json">' + json.dumps(g, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- css / js ----------
amx_css = R('amref/style.css')
font = R('amref/font.html')
ext_css = '''<style id="amx-ocsr">
.rtt-post.rtt-post .amx-pull{margin:22px 0!important;padding:4px 0 4px 18px!important;border-left:6px solid var(--brass)!important;background:none!important}
.rtt-post.rtt-post .amx-pull p{margin:0!important;font:800 clamp(22px,3.2vw,28px)/1.15 "Archivo",sans-serif!important;font-stretch:72%!important;color:var(--pine)!important;font-style:normal!important}
.amx-deps{margin-top:6px}.amx-deps table{min-width:0}
.amx-deps tbody th{width:96px;white-space:nowrap}.amx-deps tbody th b{display:block;font:800 17px/1.1 "Archivo",sans-serif;font-stretch:80%}.amx-deps tbody th span{display:block;font-size:13px;color:var(--mute);font-weight:700}
.amx-deps td{display:flex;flex-wrap:wrap;gap:7px}
.rtt-post.rtt-post .amx-deps td{font:800 15px/1.2 "Nunito",sans-serif!important;white-space:normal}
.amx-dep{min-height:40px;background:#fff}.amx-dep:hover{background:var(--ink);color:#fff!important;border-color:var(--ink)}
.amx-dep.is-peak{border-color:var(--brass);background:#fbf3e1}
.rtt-post.rtt-post .amx-deps__key{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 16px!important}.amx-deps__key .amx-dep{min-height:32px;padding:4px 10px}
.amx-cars-t td:nth-child(n+2){font:600 15px/1.4 "Nunito",sans-serif!important;white-space:normal!important;color:var(--ink)!important}
.amx-tbl tbody th small{display:block;margin-top:3px;font:600 12.5px/1.35 "Nunito",sans-serif;color:var(--mute)}
.amx-fares td:last-child{font:800 18px/1.2 "Archivo",sans-serif!important;font-stretch:80%;color:var(--ink)!important;white-space:nowrap}
.amx-year>.amx-trip__act{margin:0 0 22px}
.amx-twin{display:grid;grid-template-columns:1fr;gap:14px;margin:6px 0 8px}
.amx-glance{border:2px solid var(--ink);padding:16px 18px 14px;background:var(--tint)}
.rtt-post.rtt-post .amx-glance h3{font-size:22px!important;line-height:1.1!important;margin:0 0 8px!important}
.rtt-post.rtt-post .amx-glance dl{margin:0!important;padding:0!important}
.amx-glance dl>div{display:grid;grid-template-columns:150px minmax(0,1fr);gap:10px;padding:8px 0;border-top:1px solid var(--rule)}
.rtt-post.rtt-post .amx-glance dt{margin:0!important;font:800 14px/1.3 "Nunito",sans-serif;color:var(--red)}
.rtt-post.rtt-post .amx-glance dd{margin:0!important;font-size:14.5px;line-height:1.45}
.amx-contact{background:#fff!important}.rtt-post.rtt-post .amx-contact dd a{color:var(--red)!important;font-weight:800;text-decoration:underline!important;text-underline-offset:3px}
.amx-contact .amx-trip__act .amx-btn{min-height:42px;padding:8px 14px}
.amx-share--plain{grid-template-columns:1fr!important}
.amx-page .rtt-mp-rally h2{font-family:"Archivo","Nunito",sans-serif!important;font-stretch:72%;font-weight:800!important;color:var(--ink)!important;border-top:6px solid var(--red);padding-top:18px!important}
.amx-page .rtt-mp-rally h2 em{color:var(--red)!important}
.amx-page .rtt-mp-claim{border-radius:0!important;border:2px dashed var(--brass)!important;background:#fffdf8!important}
@media (max-width:560px){.amx-glance dl>div{grid-template-columns:1fr;gap:2px}.amx-deps tbody th{width:74px}}
</style>'''
js = R('amref/script.js')
NAMES = {"coastal-excursion": "Coastal Excursion", "splendor": "Spring and Fall Splendor", "wheeler-limited": "Wheeler Limited", "holiday": "Halloween, Easter and Fourth of July trains", "adult": "St. Patrick's and other 21+ trains", "candy-cane-2027": "Candy Cane Express 2027"}
js = re.sub(r'NAMES=\{.*?\};', 'NAMES=' + json.dumps(NAMES) + ';', js, count=1)
js = js.replace('var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares";',
                f'var U="{U}",T="Oregon Coast Scenic Railroad: Candy Cane Express, coast trains and fares";')
js = js.replace('museum:"arkansas-missouri"', 'museum:"oregon-coast-scenic"').replace('item_id:"arkansas-missouri"', 'item_id:"oregon-coast-scenic"')
js = js.replace('city:"Springdale"', 'city:"Garibaldi"').replace('state:"Arkansas"', 'state:"Oregon"').replace('b.set("city","Springdale")', 'b.set("city","Garibaldi")')
js = js.replace('"amx-1"', '"ocsr-amx-1"').replace('"ar-springdale"', '"or-garibaldi"').replace('"Arkansas & Missouri Railroad"', '"Oregon Coast Scenic Railroad"').replace('b.set("town","Springdale");b.set("state","Arkansas")', 'b.set("town","Garibaldi");b.set("state","Oregon")')
js = js.replace('Pick at least one trip.', 'Pick at least one train.').replace('The trips, cars and fares for the A&M train: ', 'Christmas departures, coast trains and fares for the Oregon Coast Scenic Railroad: ')
js = js.replace('window.__amx', 'window.__amxOC')
# hide past Candy Cane rows (Pacific time), show the 2027 prompt when none are left
dep_js = '''<script id="amx-ocsr-js">(function(){var t=new Date(new Date().toLocaleString("en-US",{timeZone:"America/Los_Angeles"})),k=t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+String(t.getDate()).padStart(2,"0"),n=0;[].forEach.call(document.querySelectorAll(".amx-deps tr[data-d]"),function(r){if(r.getAttribute("data-d")<k)r.hidden=true;else n++});if(!n){var w=document.querySelector(".amx-deps"),g=document.querySelector(".amx-deps__gone"),y=document.querySelector(".amx-deps__key");w&&(w.hidden=true);y&&(y.hidden=true);g&&(g.hidden=false)}})();</script>'''
for bad in ('Springdale', 'Arkansas', 'A&M', 'arkansas'):
    assert bad not in js, bad

adult = f'''<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">{toc}{xmas}{story}{engine}{trips}{cars}{year}{kids}{before}{near}{share}{rally}{more}{claim}{src}{faq_html}<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-oregon">Back to train museums in Oregon</a></nav>{ld}</div>'''
s1 = R('raw_s1')
xl = R('raw_xl')
body = top + '\n' + adult + font + amx_css + ext_css + js + dep_js + '\n' + s1 + '\n' + xl
for bad in ('—', '–', '!', 'magical', 'ocx'):
    pass
open(W + 'body.html', 'w').write(body)
print('ok', len(body))
