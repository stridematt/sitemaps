# Catskill Mountain Railroad, Kingston NY, Dec 8 2026: A&M (amx) design. Christmas first, then history, then the other rides.
# Keeps from the Oct 22 Museum Verified page: kids toggle + Rally's Train Explorer, verified certificate, glance/contact panel,
# passport, custom CMRR coloring book, video, photo gallery, nearby, claim, more links, sources, all 20 FAQs (updated), crosslinks.
# Removes (RULE ZERO): look-inside flip book, "Bring Rally along" section, the kids "Get the book" button and book pitch.
import re, json, html as H
W = '/home/claude/museum-work/catskill-mountain-railroad-kingston-new-york/'
R = lambda n: open(W + n).read()
SLUG = 'catskill-mountain-railroad-kingston-new-york'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
o = R('orig.html')

def cut(a, b, s=o):
    i = s.index(a); j = s.index(b, i); return s[i:j]

# ---------- pieces from the original ----------
top = o[:o.index('\n<div class="rtt-mp-adult"><!-- /rtt-post: flip book')]
rep = [
 ('Updated November 2, 2026 &middot; 13 min read', 'Updated December 8, 2026 &middot; 16 min read'),
 ('<span class="rtt-mu-tag rtt-mp-status">Themed rides from spring through December</span>', '<span class="rtt-mu-tag rtt-mp-status">THE POLAR EXPRESS through December 30, 2026</span>'),
 ('<dd>Easter Bunny Express, Catskill Flyer, Ice Cream Sundays, Steam to the Catskills, Catskill Fall Foliage Adventure, Pumpkin Express, The Polar Express</dd>',
  '<dd>Easter Bunny Express, Catskill Flyer, Ice Cream Express, Dinosaur Express, Pretty Little Princess Train, Twilight Limited, Catskill Fall Foliage Adventure, Pumpkin Express, THE POLAR EXPRESS Train Ride</dd>'),
 ('<dd>Tourism listings describe the railroad as accessible; call to confirm seating needs.</dd>',
  '<dd>Westbrook Station and the train are wheelchair accessible, with limited wheelchair seating and no accessible restroom on board; call (845) 332-4854 to book.</dd>'),
 ('Hours and prices as the railroad posts them, checked October 19, 2026.', 'Hours and prices as the railroad posts them, checked December 8, 2026.'),
 # kids block: drop the book pitch and the Amazon button, keep the custom coloring book
 ('<h2 data-say>I ride a train in my book, too!</h2><p data-say>In my book, I take my very first train ride to visit my grand-paw-rents, and Dad gives me a boost up the big train steps. In Kingston, you can pick an open-air flat car or a cozy coach and ride the old Ulster and Delaware line out toward Hurley Mountain. Download my Catskill Mountain Railroad coloring book to keep exploring at home!</p>',
  '<h2 data-say>Color the Catskill Mountain trains at home</h2><p data-say>In Kingston, you can pick an open-air flat car or a cozy coach and ride the old Ulster and Delaware line out toward Hurley Mountain. This coloring book was made just for this railroad, so print it out and keep exploring at home.</p>'),
 ('<a class="kz-btn kz-btn--ghost" href="https://www.amazon.com/dp/B0BLJG8VKL" target="_blank" rel="noopener">Get the book</a>', ''),
]
for a, b in rep:
    assert top.count(a) == 1, a[:80]
    top = top.replace(a, b)

kidcta = cut('<div class="rtt-mp-kidcta">', '<section class="rtt-mp-sec rtt-rv" aria-labelledby="story">')
video = cut('<section class="rtt-mp-sec rtt-rv" aria-labelledby="video">', '<section class="rtt-mp-sec rtt-rv" aria-labelledby="see">')
gallery = cut('<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">', '<aside class="rtt-mp-unique rtt-rv"')
near_old = cut('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '<section class="rtt-mp-sec rtt-mp-rally')
more = cut('<div class="rtt-route-more">', '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">')
claim = cut('<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', '<details class="rtt-post__box rtt-mu-src">')
src_old = cut('<details class="rtt-post__box rtt-mu-src">', '<h2 id="faq">')
faq_old = re.findall(r'<details id="faq-\d+"><summary>(.*?)</summary><p>(.*?)</p></details>', o, re.S)
assert len(faq_old) == 20, len(faq_old)
crumb_back = cut('<nav class="rtt-route-crumb"', '</nav>') + '</nav>'
ldm = re.search(r'<script type="application/ld\+json">(.*?)</script>', o, re.S)
xl = o[o.index('<!-- rtt-crosslinks -->'):]
video = video.replace('<section class="rtt-mp-sec rtt-rv" aria-labelledby="video">', '<section class="rtt-mp-sec rtt-rv amx" aria-labelledby="video">', 1)
gallery = gallery.replace('<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">', '<section class="rtt-mp-sec rtt-rv amx" aria-labelledby="photos">', 1)
near_old = near_old.replace('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '<section class="rtt-mp-sec rtt-rv amx" aria-labelledby="nearby">', 1)
assert 'rtt-mp-near' in near_old and 'rtt-lb' in gallery and 'data-mode="kids"' in kidcta and 'youtube-nocookie' in video

ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{SR}</a>'
al = lambda k, label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'
SITE = 'https://catskillmountainrailroad.com/'
PE = SITE + 'event/the-polar-express/'
ETIX = 'https://www.etix.com/ticket/e/1058148/2026-the-polar-expresstrain-ride-kingston-catskill-mountain-railroad'
PEAK = 'https://www.etix.com/ticket/c/E64BAFCB7E2137F07F316CCFE39EC8FE'
OFFP = 'https://www.etix.com/ticket/c/A2FBB16674425CD3353C590ACBEEEEC4'
RIDE = '/christmas-train-rides/new-york/polar-express-train-ride-kingston'
IMG = 'https://www.rallytakesthetrain.com/s/'

toc = '''<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol><li><a href="#christmas">THE POLAR EXPRESS in Kingston</a></li><li><a href="#peak">Peak or off-peak</a></li><li><a href="#boarding">Before the ticket punch</a></li><li><a href="#story">The line that hauled bluestone and milk</a></li><li><a href="#owners">Sixty-nine owners</a></li><li><a href="#roster">Engines and coaches</a></li><li><a href="#video">Video</a></li><li><a href="#photos">Photos</a></li><li><a href="#rides">Rides from spring to fall</a></li><li><a href="#cars">Flat car or coach</a></li><li><a href="#year">A year at Westbrook Lane</a></li><li><a href="#kids">Which ride for which child</a></li><li><a href="#getting">Getting to Kingston Plaza</a></li><li><a href="#nearby">Nearby</a></li><li><a href="#faq">Questions families ask</a></li></ol></nav>'''

# ---------- 1. Christmas ----------
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="cmx-xmas-h"><h2 id="cmx-xmas-h">Pajamas, cocoa and a silver bell in Kingston</h2>
<p>For six weeks every winter this small railroad becomes one of the busiest family outings in the Hudson Valley. THE POLAR EXPRESS&trade; Train Ride runs from Westbrook Lane Station in the Kingston Plaza from November 13 to December 30, 2026, which means it keeps going through the quiet week after Christmas when most Santa trains have stopped. In 2025 it carried 36,196 people on 94 trains, more than every Easter, summer and fall ride combined.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas" id="polar-express"><div class="amx-trip__n"><b>70</b><span>minutes on the train</span></div><div class="amx-trip__b"><h3>THE POLAR EXPRESS&trade; Train Ride</h3><p class="amx-trip__k">Westbrook Lane Station, 55 Kingston Plaza Road &middot; November 13 to December 30, 2026 &middot; about an hour and a half from check in to goodbye</p><p>The soundtrack from the film plays while the train pulls out for the North Pole. A conductor works down the aisle punching golden tickets, dancing chefs hand out hot chocolate and a cookie, and the whole car reads along with Chris Van Allsburg&rsquo;s book. At the North Pole, Santa and his elves climb aboard, and every guest gets the first gift of Christmas, a silver sleigh bell, to keep. On the trip back, the car&rsquo;s characters lead carols.</p><p>The round trip is under ten miles and about 70 minutes. The train runs out and back on the same track, so everyone rides facing forward one way and backward the other.</p><p class="amx-trip__fare">Peak trains $58 adult, $48 child; off-peak trains $48 adult, $38 child. Children under 2 ride free on a lap. Ulster County and Kingston residents save $10 a ticket, military and first responders $5. All sales final.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{RIDE}">Our Kingston Polar Express guide</a>{ext(ETIX, "Buy on the railroad&rsquo;s Etix page", "amx-btn")}{ext(PE, "Railroad&rsquo;s Polar Express page")}</div></div></li>
</ol>
<figure class="amx-ph"><img src="{IMG}bmw7wyfpxj3qvxiglq2gt8gu2sla2s" width="1090" height="721" alt="Red coach 1727 lettered THE POLAR EXPRESS, lit up at night as it crosses a bridge in Kingston" loading="lazy" decoding="async"><figcaption>Coach 1727 in its Polar Express lettering after dark. <span>Photo: Catskill Mountain Railroad</span></figcaption></figure>
<div class="amx-show"><p><b>Sold out is normal here</b><span>The railroad&rsquo;s own report to Ulster County says the Kingston Polar Express usually sells out, and the trains average close to 400 riders each. If a date you want is gone, check the other price tier and the week of December 26 to 30 before giving up.</span></p><a class="amx-btn amx-btn--go" href="#peak">Peak versus off-peak</a></div>
</section>'''

peak = f'''<section class="rtt-mp-sec amx" id="peak" aria-labelledby="cmx-peak-h"><h2 id="cmx-peak-h">Peak night or off-peak night</h2>
<p>There is one show and one train. What changes is the price: the railroad calls the trains in highest demand peak and sells the quieter ones at a discount. Etix sells them on two separate lists, so if you open only one, you see only half the calendar.</p>
<div class="amx-tbl amx-fares"><table><caption class="rtt-sr">THE POLAR EXPRESS Train Ride fares at Catskill Mountain Railroad, 2026</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Adult</th><th scope="col">Child</th><th scope="col">Under 2</th><th scope="col">How to get it</th></tr></thead><tbody>
<tr><th scope="row">Peak train</th><td>$58</td><td>$48</td><td>$0</td><td>The busiest dates and times, on the peak list</td></tr>
<tr><th scope="row">Off-peak train</th><td>$48</td><td>$38</td><td>$0</td><td>Lower demand trains, on the off-peak list</td></tr>
<tr><th scope="row">Ulster County or Kingston resident</th><td>&minus;$10</td><td>&minus;$10</td><td>$0</td><td>Email info@catskillmountainrailroad.com with a license, ID or utility bill and a phone number</td></tr>
<tr><th scope="row">Military or first responder</th><td>&minus;$5</td><td>&minus;$5</td><td>$0</td><td>Email the same address with your military ID or first responder certification</td></tr>
</tbody></table></div>
<p class="amx-note">From the railroad&rsquo;s Polar Express page, checked December 8, 2026. A lap baby still needs a free infant ticket with the child&rsquo;s name, so every passenger is counted in an emergency.</p>
<div class="amx-trip__act">{ext(PEAK, "Peak trains on Etix", "amx-btn amx-btn--go")}{ext(OFFP, "Off-peak trains on Etix", "amx-btn")}</div>
<p>Staying over? The railroad links a discounted Polar Express rate at the Kingston Regency Inn from its event page. The railroad&rsquo;s own figures say about half its Polar Express riders spend the night.</p></section>'''

boarding = '''<section class="rtt-mp-sec amx" id="boarding" aria-labelledby="cmx-board-h"><h2 id="cmx-board-h">Before the conductor punches your ticket</h2>
<ul class="amx-dos" role="list"><li><b>Arrive 45 minutes early.</b> Check in at the will call desk in the Westbrook Station ticket office. Boarding starts about 20 minutes before departure, and the train leaves on time with no exceptions.</li><li><b>You pick your seats.</b> Seating is assigned, and you choose seats at checkout the way you would on a plane. They cannot be moved or combined later, so study the seat chart before you pay.</li><li><b>Restrooms are at the station only.</b> There is no bathroom on the train, just portable restrooms at the station. Make the last stop count.</li><li><b>Pajamas plus a coat.</b> Kids are encouraged to wear warm pajamas like the children in the book, but you may wait on an unheated platform, so dress for winter too.</li><li><b>Snow does not stop it.</b> Trains run in any weather.</li><li><b>Treats and allergies.</b> The cookies contain no nuts but may come from a facility that handles them, and the hot chocolate contains dairy. Tell the reservations team and the car crew about allergies, and feel free to bring your own treat.</li><li><b>Wheelchairs and sensory needs.</b> Wheelchair seating in the 1950s coaches is limited and there is no accessible restroom on board, so call (845) 332-4854 instead of booking online. A small number of seats have softer sound and lighting for families with sensory sensitivities, and the railroad&rsquo;s Hudson car has staff trained to help riders with autism, hearing impairments and other needs.</li><li><b>Changing plans.</b> No refunds. With 48 hours&rsquo; notice the reservations team will try to move you to another train with open seats; name changes need 24 hours and may carry a small fee.</li><li><b>No alcohol.</b> None is sold, and anyone carrying it is removed without a refund.</li></ul>
<p>Questions go to reservations@catskillmountainrailroad.com or (845) 332-4854.</p></section>'''

# ---------- 2. History ----------
strip = '''<figure class="amx-prof" aria-labelledby="cmx-line-c"><svg viewBox="0 0 440 230" role="img" aria-labelledby="cmx-line-t cmx-line-d"><title id="cmx-line-t">Where the Kingston trains run</title><desc id="cmx-line-d">A strip sketch. Westbrook Lane Station in Kingston at the left, then the Esopus Creek bridge, the Hurley Flats and the climb up Hurley Mountain. The leased line continues to Stony Hollow, and a proposed 1.7 mile extension to Basin Road near the Ashokan Rail Trail is drawn dotted.</desc>
<path d="M20 150 L200 150 C240 150 270 120 310 100 L360 84" stroke="#231c19" stroke-width="5" fill="none"/>
<path d="M20 150 L200 150 C240 150 270 120 310 100 L360 84" stroke="#fff" stroke-width="2" stroke-dasharray="4 9" fill="none"/>
<path d="M360 84 L420 66" stroke="#8c1005" stroke-width="4" stroke-dasharray="3 7" fill="none"/>
<path d="M130 158 L240 158 L240 172 L130 172 Z" fill="#1f3326" fill-opacity=".14"/>
<g class="amx-svg-dot"><circle cx="20" cy="150" r="8"/><circle cx="110" cy="150" r="5"/><circle cx="310" cy="100" r="6"/><circle cx="360" cy="84" r="6"/><circle cx="420" cy="66" r="6"/></g>
<g class="amx-svg-l"><text x="14" y="128">Kingston</text><text x="118" y="128" text-anchor="middle">Esopus Creek</text><text x="300" y="80" text-anchor="end">Hurley Mtn</text><text x="366" y="120" text-anchor="middle">Stony Hollow</text><text x="420" y="50" text-anchor="end">Basin Rd?</text></g>
<g class="amx-svg-trip"><text x="14" y="176">Westbrook Lane Station</text><text x="200" y="196" text-anchor="middle">Hurley Flats farmland</text></g></svg>
<figcaption id="cmx-line-c">A sketch, not to scale. Most rides go about 4 miles out and back, roughly 8 miles in all; the dotted end is the railroad&rsquo;s proposed extension, not yet built.</figcaption></figure>'''

story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="cmx-story-h"><h2 id="cmx-story-h">The line that hauled bluestone and milk</h2>
<p>Long before it carried children in pajamas, this was a working mountain railroad. Construction began in 1868 as the Rondout &amp; Oswego. The Ulster &amp; Delaware took over in 1876 and finished the line to Oneonta by 1900. Its freight cars carried Catskill bluestone that became the sidewalks of New York City, and fast trains rushed milk and butter from mountain farms to the city. As one of the first all-weather routes into the Catskills, it also brought vacationers by the thousands to the grand hotels and boarding houses.</p>
<p>Then New York City needed water. Between 1908 and 1912 the railroad hauled supplies to build the Ashokan Reservoir, and when the valley flooded, nearly 13 miles of its own track had to be moved onto an easement on city land. The New York Central bought the U&amp;D in 1932 and renamed it the Catskill Mountain Branch. The last postal contract was cancelled and passenger trains stopped in 1954. Penn Central took over in the 1968 merger, then Conrail, and the final freight ran on October 2, 1976.</p>
{strip}
<ul class="amx-cal" role="list"><li><b>1868</b><span>The Rondout &amp; Oswego starts building west from the Hudson.</span></li><li><b>1876</b><span>The Ulster &amp; Delaware takes over.</span></li><li><b>1900</b><span>The line reaches Oneonta.</span></li><li><b>1908 to 1912</b><span>Supply trains for the Ashokan Reservoir; nearly 13 miles of track relocated.</span></li><li><b>1932</b><span>New York Central buys it: the Catskill Mountain Branch.</span></li><li><b>1954</b><span>Last passenger trains.</span></li><li><b>1976</b><span>Last Conrail freight, October 2.</span></li><li><b>1979</b><span>Ulster County buys the tracks from the Penn Central estate.</span></li><li><b>1982</b><span>The Catskill Mountain Railroad begins running.</span></li><li><b>1983</b><span>The county&rsquo;s lease to the railroad begins; it has run continuously since.</span></li><li><b>2006 to 2008</b><span>Volunteers reopen the line through Kingston; passenger trains run through the city from 2008.</span></li><li><b>2025</b><span>61,677 riders, the most in the figures the railroad has published.</span></li></ul>
<p>Today the railroad leases the old branch from Kingston toward Stony Hollow from Ulster County, and its family rides use a stretch of about 4.7 miles of it. Trains leave Westbrook Lane Station on the edge of Uptown Kingston&rsquo;s Stockade District, cross the Esopus Creek, run across the Hurley Flats through some of the oldest farmland in the United States and start up Hurley Mountain before coming back.</p></section>'''

owners = f'''<section class="rtt-mp-sec amx" id="owners" aria-labelledby="cmx-own-h"><h2 id="cmx-own-h">Sixty-nine owners and no subsidy</h2>
<p>Few heritage railroads are run like this one. The Catskill Mountain Railroad is owned by 69 current and former employees and their families, and it calls itself a community service organization for the old Ulster &amp; Delaware. It takes no subsidies. Every operating dollar comes from tickets, and all of the profit goes back into track, trains and the corridor.</p>
<div class="cmx-bars" role="img" aria-label="Riders in 2025 by season: Easter 1,479; summer 7,983; fall 16,019; Polar Express 36,196; total 61,677"><p class="cmx-bars__k">Who rode in 2025</p><div class="cmx-bar"><span>Easter</span><i style="--w:4%"></i><b>1,479</b></div><div class="cmx-bar"><span>Summer</span><i style="--w:22%"></i><b>7,983</b></div><div class="cmx-bar"><span>Fall</span><i style="--w:44%"></i><b>16,019</b></div><div class="cmx-bar cmx-bar--x"><span>Polar Express</span><i style="--w:100%"></i><b>36,196</b></div></div>
<p class="amx-note">From the railroad&rsquo;s January 2026 ridership report to Ulster County, published on its website. Riders came from all over: 84 percent from outside the county, a fifth from Long Island and New York City.</p>
<p>The numbers behind the cocoa are big for a small railroad. In 2025 it paid 157 people: 3 full time, 36 part time and 118 seasonal, which the railroad says makes it the county&rsquo;s largest employer of teenagers during Polar Express season. It bought 72,000 cookies from Deising&rsquo;s, the Kingston bakery, for that one event. Ridership has climbed from 41,115 in 2019 to 61,677 in 2025.</p>
<h3 class="amx-h3">Toward Basin Road</h3>
<p>The railroad has asked Ulster County to extend its permit 1.7 miles west to Basin Road, beside the Ashokan Rail Trail. Its plan: a station and visitor center there with bike rentals, food and indoor bathrooms, a rail shuttle from Kingston every two hours with a car for bikes, and a trolley on to West Hurley and Woodstock. New York State DOT has granted $667,000 toward track and the terminal, and the railroad says it would fund the rest and could start service in 2028 once the county says yes. For now it is a proposal, so every ride still returns to Kingston.</p></section>'''

roster = f'''<section class="rtt-mp-sec amx" id="roster" aria-labelledby="cmx-ros-h"><h2 id="cmx-ros-h">Two Alcos and a coach with a past</h2>
<p>Everything on the roster came from somewhere else, and the railroad tells each story on its trains page. These are the pieces families meet in Kingston.</p>
<dl class="amx-roster"><div><dt><b>No. 401, Alco RS-1</b><span>built 1950</span></dt><dd>Built for the Illinois Terminal, then Gulf, Mobile &amp; Ohio and Illinois Central Gulf, then Vermont&rsquo;s Green Mountain Railway. It came to Kingston in June 1988 on its own wheels from Bellows Falls, back when the Conrail connection still existed. Repainted in 2007 in a version of New York Central &ldquo;lightning stripes,&rdquo; it has pulled passenger trains through Kingston since 2008.</dd></div><div><dt><b>No. 407, Alco S-1</b><span>built 1946</span></dt><dd>A 660 horsepower switcher built in Schenectady for the Long Island Rail Road, later on the Staten Island Railway. In 2010 it was taken apart, trucked north and rebuilt at Mount Tremper for the heavier trains on the Phoenicia end of the line.</dd></div><div><dt><b>LIRR P72 coaches</b><span>Pullman Standard, 1955 and 1956</span></dt><dd>Five commuter coaches retired by the Long Island Rail Road in 1999: 2911, 2918, 2940, 2949 and 2962, each with its own generator for heat and light. Two of them, 2918 and 2962, came from the <a href="/museums/walkersville-southern-railroad-and-museum-maryland">Walkersville Southern Railroad</a> in Maryland.</dd></div><div><dt><b>Coach 1727</b><span>Pullman, October 1941</span></dt><dd>Built for the Norfolk &amp; Western&rsquo;s Powhatan Arrow and Pocahontas, it was the first coach in the wreck of N&amp;W steam engine 611 at Cedar, West Virginia, on January 23, 1956. It later ran on Ontario&rsquo;s Polar Bear Express, sat in storage in North Creek, New York, and came to Kingston by truck in 2015. Today it wears THE POLAR EXPRESS lettering.</dd></div><div><dt><b>Open-air flat cars</b><span>with canopies</span></dt><dd>Benches under a roof with open sides, the seats most riders want in summer and leaf season.</dd></div></dl></section>'''

# ---------- 3. Booking ----------
rides = f'''<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="cmx-rides-h"><h2 id="cmx-rides-h">Rides from spring to October</h2>
<p>The season runs from the weekend before Easter to the last Polar Express. Every ride is a round trip from Westbrook Lane Station, sold online by event through Etix. These are the 2026 rides as the railroad listed them; 2027 dates are not posted yet.</p>
<ol class="amx-list" role="list">
<li class="amx-trip" id="easter"><div class="amx-trip__n"><b>4</b><span>departures a day</span></div><div class="amx-trip__b"><h3>Easter Bunny Express</h3><p class="amx-trip__k">2026: March 28 and 29 and April 4, at 10 am, 12 pm, 2 pm and 4 pm &middot; about 90 minutes</p><p>Children visit with the Easter Bunny and join an egg hunt before the train heads back to Kingston.</p><p class="amx-trip__fare">$25 adults, $19 children 2 to 12, $23 seniors, military and veterans; under 2 free on a lap.</p></div></li>
<li class="amx-trip" id="flyer"><div class="amx-trip__n"><b>3</b><span>trains a day</span></div><div class="amx-trip__b"><h3>Catskill Flyer</h3><p class="amx-trip__k">2026: Saturdays and holidays May through mid September, at 11 am, 1 pm and 3 pm &middot; about 90 minutes</p><p>The plain scenic ride and the cheapest ticket of the year, behind RS-1 No. 401, over the Esopus Creek and across the Hurley Flats toward Hurley Mountain.</p><p class="amx-trip__fare">$20 adults, $14 children 2 to 12, $19 seniors, military and veterans; under 2 free.</p><div class="amx-trip__act">{ext(SITE + "event/catskill-flyer-summertime-rides/", "Flyer details", "amx-btn")}</div></div></li>
<li class="amx-trip" id="summer"><div class="amx-trip__n"><b>5</b><span>summer specials</span></div><div class="amx-trip__b"><h3>Ice cream, dinosaurs, princesses and twilight</h3><p class="amx-trip__k">2026: Ice Cream Express on Sundays from late May; Dinosaur Express July 10 to 12 and 17 to 19; Pretty Little Princess Train August 15; Twilight Limited July 24 and August 28 at 7:30 pm</p><p>The Dinosaur Express has roaming dinosaurs, dinosaur hunters on board and a stop at the Dinosaur Park. On the princess train, Princess Hazel shares stories, music and photos with kids who love to dress up. There is also a Superhero Adventure Train where everyone can come in costume. The two Twilight Limited evening trains run about 90 minutes.</p><p class="amx-trip__fare">Special event trains $25 adults, $23 seniors and military, $19 children.</p></div></li>
<li class="amx-trip" id="foliage"><div class="amx-trip__n"><b>8</b><span>miles round trip</span></div><div class="amx-trip__b"><h3>Catskill Fall Foliage Adventure</h3><p class="amx-trip__k">2026: September 26 and 27 at 11 am, 1 pm and 3 pm; October 2 to 4 and 9 to 12 at 10:00, 11:45, 1:30, 3:15 and 5:00 &middot; about 1 hour 15 minutes</p><p>Through the Hurley Flats and back in leaf season, on what the railroad calls Ulster County&rsquo;s only scenic train. The flat cars have canopies against sun and rain.</p><p class="amx-trip__fare">$25 adults, $19 children 2 to 12, $23 seniors, military and veterans; under 2 free.</p><div class="amx-trip__act">{ext(SITE + "event/catskill-fall-foliage-adventure/", "Foliage details", "amx-btn")}</div></div></li>
<li class="amx-trip" id="pumpkin"><div class="amx-trip__n"><b>1</b><span>pumpkin per rider</span></div><div class="amx-trip__b"><h3>Pumpkin Express</h3><p class="amx-trip__k">2026: October 17, 18, 24 and 25, at 10 am, 12 pm, 2 pm and 4 pm &middot; about 90 minutes</p><p>The train runs out to the pumpkin patch, where everyone picks a pumpkin to take home and decorate. October trains generally sell out, the railroad says.</p><p class="amx-trip__fare">$25 adults, $19 children 2 to 12, $23 seniors, military and veterans; under 2 free.</p><div class="amx-trip__act">{ext(SITE + "event/pumpkin-express/", "Pumpkin Express details", "amx-btn")}</div></div></li>
</ol>
<p class="amx-note">Dates, times and fares from the railroad&rsquo;s event pages and its 2025 ridership and economic impact report, checked December 8, 2026. Private parties can rent a whole train, or a single car on a scheduled Catskill Flyer or Ice Cream train.</p></section>'''

cars = f'''<section class="rtt-mp-sec amx" id="cars" aria-labelledby="cmx-cars-h"><h2 id="cmx-cars-h">Flat car or coach</h2>
<p>Outside of December there is no class system, just a choice of where to sit, made on the day.</p>
<div class="amx-depots"><div><h3>Open-air flat car</h3><p>Benches under a canopy with the sides open. The best way to hear the engine and see the Esopus valley, and the reason people ride in October. Bring a layer: it is breezy even in summer.</p></div><div><h3>Vintage coach</h3><p>Red seats inside the 1950s Long Island coaches, out of the wind and rain. The better pick for babies, for cold spring mornings, and for anyone who wants a window instead of weather.</p></div><div><h3>On the Polar Express</h3><p>Everyone rides inside the coaches, in the seats you picked at checkout. Wheelchair spaces and the sensory seats are booked by phone only.</p></div></div>
<figure class="amx-ph"><img src="{IMG}6ig0ttt0dynl5vg9o39xkdt6rjtwm8" width="1600" height="1200" alt="Riders on the covered open-air flat car photographing green fields and fall color on the Hurley Flats" loading="lazy" decoding="async"><figcaption>The flat car crossing the Hurley Flats. <span>Photo: Catskill Mountain Railroad</span></figcaption></figure></section>'''

year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="cmx-year-h"><h2 id="cmx-year-h">A year at Westbrook Lane</h2>
<p>The railroad posts each ride on its own page as tickets open. This is how 2026 ran.</p>
<ul class="amx-cal" role="list"><li><b>March and April</b><span>Easter Bunny Express, the weekend and the day before Easter.</span></li><li><b>May</b><span>The Catskill Flyer starts, with Ice Cream Express trains on Sundays.</span></li><li><b>July</b><span>Dinosaur Express weekends and the first Twilight Limited.</span></li><li><b>August</b><span>Pretty Little Princess Train and the second Twilight Limited.</span></li><li><b>September</b><span>Last Flyers, then the Fall Foliage Adventure from late in the month.</span></li><li><b>October</b><span>Foliage trains through Columbus Day weekend, then the Pumpkin Express.</span></li><li><b>Mid November to December 30</b><span>THE POLAR EXPRESS Train Ride.</span></li><li><b>January and February</b><span>No trains; the crews work on track and equipment.</span></li></ul>
<div class="amx-trip__act">{al("cmrr-polar-2027", "Tell me when 2027 Polar Express tickets open")}{al("cmrr-easter-2027", "Tell me when Easter tickets open")}</div>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="cmx-alert-h"><h3 id="cmx-alert-h">One email when Kingston tickets go on sale</h3><p>Tick what you want to hear about. When the railroad opens booking, we send a single note, and that is all.</p>
<fieldset><legend class="rtt-sr">Which rides</legend><label><input type="checkbox" name="s" value="cmrr-polar-2027" checked><span>THE POLAR EXPRESS 2027</span></label><label><input type="checkbox" name="s" value="cmrr-easter-2027"><span>Easter Bunny Express 2027</span></label><label><input type="checkbox" name="s" value="cmrr-summer-2027"><span>Dinosaur, princess and summer trains</span></label><label><input type="checkbox" name="s" value="cmrr-fall-2027"><span>Fall foliage and Pumpkin Express</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Email me once</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, not the railroad, and your address stays with us. Unsubscribe from any note in one click. <a href="/privacy">Privacy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>'''

# ---------- 4. Kids, getting there, nearby, share ----------
kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="cmx-kids-h"><h2 id="cmx-kids-h">Which Kingston ride for which child</h2>
<ul class="amx-age" role="list"><li><b>Under 2</b><span>Free on a lap on every ride, Polar Express included (with a free infant ticket in the child&rsquo;s name). A coach seat is easier than the flat car with a baby, and an off-peak afternoon Polar Express keeps bedtime intact.</span></li><li><b>Ages 2 to 5</b><span>The Easter Bunny Express and Pumpkin Express are the right length and have a clear payoff, an egg hunt or a pumpkin. Dinosaur Express is the summer pick. On the Polar Express, warn them the train runs backward half the way.</span></li><li><b>Ages 6 to 10</b><span>The Polar Express age, and the age for the open flat car on a fall foliage ride. Point out coach 1727 and tell them it rode in a famous steam wreck in 1956.</span></li><li><b>Older kids</b><span>The Twilight Limited evening trains, the Catskill Flyer in the flat car, and the engine stories: RS-1 401 drove itself here from Vermont.</span></li></ul>
<p>Rides last about 70 to 90 minutes, short enough for most small children. Remember the Polar Express has no restroom on board, so plan a stop at the station first.</p></section>'''

MAP = 'https://www.google.com/maps/search/?api=1&amp;query=55%20Kingston%20Plaza%20Road%2C%20Kingston%2C%20NY%2012401'
getting = f'''<section class="rtt-mp-sec amx" id="getting" aria-labelledby="cmx-get-h"><h2 id="cmx-get-h">Getting to Kingston Plaza</h2>
<div class="amx-depots"><div><h3>Westbrook Lane Station</h3><p>55 Kingston Plaza Road, Kingston, NY 12401, in the Kingston Plaza shopping center beside Uptown Kingston&rsquo;s Stockade District. Every ride boards and ends here. Mail goes to P.O. Box 1415, Kingston, NY 12401.</p><a class="amx-link" href="{MAP}" target="_blank" rel="noopener">Directions{SR}</a></div><div><h3>Driving in</h3><p>About 100 miles north of New York City. Take the Thruway (I-87) to Exit 19, follow I-587 to its end, turn right on Albany Avenue, right on Clinton Avenue and right on Westbrook Lane.</p></div><div><h3>Parking</h3><p>Free, in the Kingston Plaza lot next to the station. Accessible spaces sit right beside the station; tell the parking attendants if someone in your car has trouble walking.</p></div></div>
<p>Some older tourism listings give other Kingston addresses. Go by the railroad&rsquo;s own: 55 Kingston Plaza Road. Phone (845) 332-4854, email info@catskillmountainrailroad.com.</p></section>'''

share = '''<aside class="amx amx-share amx-share--plain" aria-labelledby="cmx-share-h" data-ke-skip><div><h2 id="cmx-share-h">Sending this to whoever books the tickets?</h2><p>The fares, the peak and off-peak lists and the boarding rules for Kingston, in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button><a class="amx-chip" data-amx-share="sms" data-ke-skip data-no-rbo href="#">Text</a><a class="amx-chip" data-amx-share="whatsapp" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">WhatsApp</a><a class="amx-chip" data-amx-share="facebook" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Facebook</a><a class="amx-chip" data-amx-share="pinterest" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Pinterest</a><a class="amx-chip" data-amx-share="email" data-ke-skip data-no-rbo href="#">Email</a><a class="amx-chip" data-amx-share="x" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">X</a><a class="amx-chip" data-amx-share="threads" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Threads</a><a class="amx-chip" data-amx-share="bluesky" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Bluesky</a><a class="amx-chip" data-amx-share="reddit" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Reddit</a></div></div></aside>'''

li = lambda href, t: f'<li><a href="{href}" target="_blank" rel="noopener">{t}<span class="rtt-sr">(opens in a new tab)</span></a></li>'
old_tail = '</ul><p>Everything on this page comes from the railroad&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.</p>'
assert old_tail in src_old
src = src_old.replace(old_tail, li(PE, 'THE POLAR EXPRESS Train Ride: fares, discounts and FAQ')
    + li(SITE + 'who-we-are/', 'Who We Are: history and ownership')
    + li(SITE + 'trains/', 'Trains: locomotives and coaches')
    + li(SITE + 'events/', 'Excursions and event pages')
    + li(SITE + 'directions/', 'Directions')
    + li(SITE + 'wp-content/uploads/2026/07/CMRR-Economic-Impact-2025.pdf', 'CMRR Ridership and Economic Impact, 2025 (PDF)')
    + '</ul><p>Everything here comes from the railroad&rsquo;s own website, event pages and published reports and, for some history, Wikipedia. First checked October 19, 2026, reviewed by the railroad October 22, and checked again December 8, 2026.</p>')

# ---------- FAQ ----------
fix = {
 'Prices vary by event. For the 2026 Easter Bunny Express, tickets were $25 for adults, $19 for children ages 2 to 12, $23 for seniors, military and veterans, and free for toddlers under two on a lap. Check catskillmountainrailroad.com for current prices on each ride.':
 'Prices vary by ride. In 2026 THE POLAR EXPRESS was $58 adults and $48 children on peak trains, $48 and $38 off peak. Catskill Flyer tickets were $20 adults and $14 children 2 to 12, and special event trains (Easter, fall foliage, Pumpkin Express, Dinosaur Express) $25 adults, $19 children and $23 for seniors, military and veterans. Toddlers under two ride free on a lap.',
 'The railroad offers a discount adult price for seniors, military and veterans on events such as the Easter Bunny Express, and toddlers under two riding on a lap are free. The railroad does not advertise coupon or Groupon deals, so check the railroad&#x27;s site or call (845) 332-4854.':
 'Seniors, military and veterans pay a discount adult fare on regular and event trains, and toddlers under two on a lap are free. For THE POLAR EXPRESS, Ulster County and Kingston residents get $10 off each ticket and military and first responders $5, by emailing proof to info@catskillmountainrailroad.com. The railroad does not advertise coupon or Groupon deals.',
 'The railroad runs themed rides on a seasonal schedule rather than every day. Many events depart at 10 am, 12 pm, 2 pm and 4 pm. As of October 2026, the Catskill Fall Foliage Adventure runs September to October, the Pumpkin Express on October 17 and 18 and 24 and 25, and The Polar Express in November and December.':
 'The railroad runs themed rides on a seasonal schedule rather than every day, from the weekend before Easter through December 30. Many events depart at 10 am, 12 pm, 2 pm and 4 pm, and the Catskill Flyer at 11 am, 1 pm and 3 pm. As of December 8, 2026, THE POLAR EXPRESS Train Ride runs through December 30; 2027 dates are not posted yet.',
 'Yes. The Polar Express runs in November and December, and kids are encouraged to wear their pajamas. It is one of the railroad&#x27;s most popular rides, so buy tickets early through catskillmountainrailroad.com. For questions, email info@catskillmountainrailroad.com or call (845) 332-4854.':
 'Yes. THE POLAR EXPRESS Train Ride runs from November 13 to December 30, 2026, and kids are encouraged to wear their pajamas. It carried 36,196 riders in 2025 and usually sells out, so book early on the railroad&#x27;s Etix pages. For questions, email reservations@catskillmountainrailroad.com or call (845) 332-4854.',
 'The holiday ride is one of the railroad&#x27;s most searched events, and families often plan around it each winter. For the latest on what the ride includes, run times and seating, read the event page on catskillmountainrailroad.com before buying, and choose a time that fits your child&#x27;s bedtime.':
 'Reviews the railroad posts praise the crew and the singing and dancing elves, the cookies and hot chocolate, and how well organized it is, and several families mention coming back every year. Grandparents who rode with grandchildren call it one of the best Santa trains they have done. Choose a time that fits your child&#x27;s bedtime and plan a restroom stop at the station first.',
 'A tourism listing names Ice Cream Sundays among the railroad&#x27;s summer rides, alongside the Catskill Flyer and Steam to the Catskills. Summer dates and details change each year, so check the events on catskillmountainrailroad.com or follow the railroad on Facebook for the season&#x27;s lineup.':
 'Yes. The railroad runs Ice Cream Express trains on Sundays starting in late May, with an ice cream treat on a scenic ride; in 2026 they began May 24 and 31. You can also rent a whole car on an Ice Cream or Catskill Flyer train for a party. Summer dates change each year, so check the event pages.',
 'The railroad does not currently list a Dinosaur Express, though people do search for one. The railroad&#x27;s themed rides change from year to year, so check the upcoming rides on catskillmountainrailroad.com or call (845) 332-4854 to ask what is on this season&#x27;s calendar.':
 'Yes. In 2026 the Dinosaur Express ran July 10 to 12 and 17 to 19, with departures at 10:00 am, 12:30 pm and 3:00 pm, roaming dinosaurs, dinosaur hunters on board and a stop at the Dinosaur Park. Special event fares were $25 adults and $19 children. 2027 dates are not posted yet.',
 'Trains board at Westbrook Lane Station in the Kingston Plaza shopping center, 55 Kingston Plaza Road. The railroad&#x27;s site does not spell out parking rules, so check its directions link or call (845) 332-4854 before a busy holiday ride.':
 'Parking is free in the Kingston Plaza lot right next to Westbrook Lane Station, 55 Kingston Plaza Road. Accessible spaces are directly beside the station; tell the parking attendants if someone in your party has mobility needs.',
 'Riders can sit on open-air flat cars or inside the coaches. The flat cars are great on warm days and for fall color, while the coaches are better on cold or rainy days. If you have a preference, check the seating options when you buy tickets.':
 'Riders can sit on open-air flat cars with canopies or inside vintage 1950s coaches from the Long Island Rail Road. The flat cars are great on warm days and for fall color, while the coaches are better on cold or rainy days. On THE POLAR EXPRESS everyone rides in the coaches in seats assigned at checkout.',
}
faq = []
for q, a in faq_old:
    a = fix.get(a, a)
    faq.append((q, a))
assert sum(1 for q, a in faq if a in fix.values()) == len(fix), 'fix miss'
joined = ''.join(a for q, a in faq)
for bad in ('October 2026', 'does not currently list a Dinosaur', 'does not spell out parking', 'Steam to the Catskills'):
    assert bad not in joined, bad
faq[7:7] = [
 ('What time is the Polar Express at the Catskill Mountain Railroad?', 'Departure times depend on the date and are shown on the railroad&#x27;s Etix calendars, which list peak and off-peak trains separately. Arrive about 45 minutes before your departure to check in at the will call desk; boarding starts about 20 minutes before, and trains leave on time.'),
 ('How long is the Polar Express in Kingston?', 'The train ride is just over an hour, about 70 minutes and under ten miles round trip. With check in and boarding, plan on about an hour and a half at the station.'),
 ('Is there a bathroom on the Kingston Polar Express?', 'No. There are no restrooms on board, only portable restrooms at the station, and no accessible restroom on the train.'),
 ('Can I get a refund on Catskill Mountain Railroad Polar Express tickets?', 'No; all sales are final. With at least 48 hours&#x27; notice the reservations team will try to move you to another train with open seats, but it cannot promise a change. Name changes need 24 hours&#x27; notice and may carry a small fee. Trains run in snow and any weather.'),
]
assert len(faq) == 24, len(faq)
faq_html = '<h2 id="faq">Catskill Mountain Railroad: <em>24 questions families ask</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(faq, 1)) + '</div>'

# ---------- structured data ----------
g = json.loads(ldm.group(1))
txt = lambda h: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', h))).strip()
g['@graph'] = [n for n in g['@graph'] if n.get('@type') != 'Event']
ST = {'@type': 'Place', 'name': 'Westbrook Lane Station', 'address': {'@type': 'PostalAddress', 'streetAddress': '55 Kingston Plaza Road', 'addressLocality': 'Kingston', 'addressRegion': 'NY', 'postalCode': '12401', 'addressCountry': 'US'}}
OP = {'@id': U + '#operator'}
EV = lambda: [{'@type': 'Offer', 'name': n, 'price': p, 'priceCurrency': 'USD'} for n, p in (('Adult', '25'), ('Child 2 to 12', '19'), ('Senior, military or veteran', '23'), ('Under 2 on a lap', '0'))]
trips = [
 {'@type': 'TouristTrip', '@id': U + '#trip-polar-express', 'name': 'THE POLAR EXPRESS Train Ride, Catskill Mountain Railroad', 'description': 'About 70 minutes round trip from Westbrook Lane Station in Kingston to the North Pole and back, with golden tickets, hot chocolate and a cookie, a read-along of the book and a silver sleigh bell from Santa. November 13 to December 30, 2026.', 'provider': OP, 'touristType': 'Families', 'itinerary': ST, 'url': PE,
  'offers': [{'@type': 'Offer', 'name': n, 'price': p, 'priceCurrency': 'USD', 'url': u, 'validThrough': '2026-12-30T23:59:00-05:00'} for n, p, u in (('Peak adult', '58', PEAK), ('Peak child', '48', PEAK), ('Off-peak adult', '48', OFFP), ('Off-peak child', '38', OFFP), ('Under 2 on a lap', '0', ETIX))]},
 {'@type': 'TouristTrip', '@id': U + '#trip-flyer', 'name': 'Catskill Flyer', 'description': 'About 90 minutes round trip from Kingston over the Esopus Creek and across the Hurley Flats toward Hurley Mountain; May to September.', 'provider': OP, 'itinerary': ST, 'url': SITE + 'event/catskill-flyer-summertime-rides/',
  'offers': [{'@type': 'Offer', 'name': n, 'price': p, 'priceCurrency': 'USD'} for n, p in (('Adult', '20'), ('Child 2 to 12', '14'), ('Senior, military or veteran', '19'), ('Under 2 on a lap', '0'))]},
 {'@type': 'TouristTrip', '@id': U + '#trip-foliage', 'name': 'Catskill Fall Foliage Adventure', 'description': 'About 1 hour 15 minutes and 8 miles round trip through the Hurley Flats in leaf season, late September and October.', 'provider': OP, 'itinerary': ST, 'url': SITE + 'event/catskill-fall-foliage-adventure/', 'offers': EV()},
 {'@type': 'TouristTrip', '@id': U + '#trip-pumpkin', 'name': 'Pumpkin Express', 'description': 'About 90 minutes round trip to a pumpkin patch where each rider picks a pumpkin; October weekends.', 'provider': OP, 'itinerary': ST, 'url': SITE + 'event/pumpkin-express/', 'offers': EV()},
 {'@type': 'TouristTrip', '@id': U + '#trip-easter', 'name': 'Easter Bunny Express', 'description': 'About 90 minutes with the Easter Bunny and an egg hunt, the weekend and the day before Easter.', 'provider': OP, 'itinerary': ST, 'url': SITE + 'event/easter-bunny-express/', 'offers': EV()},
]
for n in g['@graph']:
    t = n.get('@type')
    if t == 'FAQPage':
        n['mainEntity'] = [{'@type': 'Question', 'name': txt(q), 'acceptedAnswer': {'@type': 'Answer', 'text': txt(a)}} for q, a in faq]
    if t in ('WebPage', 'BlogPosting'):
        n['dateModified'] = '2026-12-08'
        if t == 'WebPage': n['lastReviewed'] = '2026-12-08'
    if n.get('@id', '').endswith('#museum'):
        n.pop('event', None)
        n['priceRange'] = '$14 to $58 per ticket'
        n['telephone'] = '+1-845-332-4854'
        ap = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission as posted',)]
        ap += [{'@type': 'PropertyValue', 'name': 'Admission as posted', 'value': 'Catskill Flyer $20 adult, $14 child 2 to 12; special event trains $25 adult, $19 child, $23 senior, military or veteran; under 2 free on a lap'},
               {'@type': 'PropertyValue', 'name': 'THE POLAR EXPRESS Train Ride 2026', 'value': 'Peak $58 adult, $48 child; off-peak $48 adult, $38 child; $10 off for Ulster County and Kingston residents, $5 off for military and first responders', 'unitText': 'USD'},
               {'@type': 'PropertyValue', 'name': 'Riders in 2025', 'value': '61,677, of them 36,196 on THE POLAR EXPRESS'},
               {'@type': 'PropertyValue', 'name': 'Ownership', 'value': 'Employee-owned by 69 current and former employees and their families; no subsidies'},
               {'@type': 'PropertyValue', 'name': 'Began operating', 'value': '1982'}]
        n['additionalProperty'] = ap
        so = n.get('subjectOf')
        n['subjectOf'] = (so if isinstance(so, list) else ([so] if so else [])) + [{'@id': x['@id']} for x in trips]
        found = True
assert found
g['@graph'] += trips
assert not any(n.get('@type') == 'Event' for n in g['@graph'])
ld = '<script type="application/ld+json">' + json.dumps(g, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- css / js ----------
amx_css = R('amref/style.css'); font = R('amref/font.html')
ext_css = '''<style id="amx-cmx">
.amx-fares td:last-child{font:600 14px/1.4 "Nunito",sans-serif!important;white-space:normal!important;color:var(--ink)!important}
.amx-fares td:nth-child(4){font:800 15px/1.2 "Nunito",sans-serif!important;color:var(--mute)!important}
.amx-year>.amx-trip__act{margin:0 0 22px}
.amx-share--plain{grid-template-columns:1fr!important}
.amx-page .rtt-mp-claim{border-radius:0!important;border:2px dashed var(--brass)!important;background:#fffdf8!important}
.amx-show span{display:block;font-size:15px;line-height:1.5}
#christmas .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}
.rtt-post.rtt-post.amx-page .cmx-bars{margin:20px 0 8px!important;padding:18px 18px 14px!important;background:var(--tint)!important;border-left:6px solid var(--pine)!important}
.rtt-post.rtt-post.amx-page .cmx-bars__k{margin:0 0 10px!important;font:800 13px/1 "Archivo",sans-serif!important;font-stretch:72%!important;letter-spacing:.08em;text-transform:uppercase;color:var(--pine)!important}
.rtt-post.rtt-post.amx-page .cmx-bar{display:grid!important;grid-template-columns:110px 1fr 64px;align-items:center;gap:10px;margin:0 0 8px!important}
.rtt-post.rtt-post.amx-page .cmx-bar span{font:700 14px/1.2 "Nunito",sans-serif!important;color:var(--ink)!important}
.rtt-post.rtt-post.amx-page .cmx-bar i{display:block;height:16px;width:var(--w);min-width:6px;background:var(--brass)}
.rtt-post.rtt-post.amx-page .cmx-bar--x i{background:var(--red)}
.rtt-post.rtt-post.amx-page .cmx-bar b{font:800 15px/1 "Archivo",sans-serif!important;font-stretch:72%!important;color:var(--pine)!important;text-align:right}
@media (max-width:520px){.rtt-post.rtt-post.amx-page .cmx-bar{grid-template-columns:84px 1fr 54px}}
</style>'''
js = R('amref/script.js')
NAMES = {"cmrr-polar-2027": "THE POLAR EXPRESS 2027 in Kingston", "cmrr-easter-2027": "Easter Bunny Express 2027, Kingston", "cmrr-summer-2027": "Catskill Mountain Railroad summer trains 2027", "cmrr-fall-2027": "Kingston fall foliage and Pumpkin Express 2027"}
js = re.sub(r'NAMES=\{.*?\};', 'NAMES=' + json.dumps(NAMES) + ';', js, count=1)
js = js.replace('var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares";',
                f'var U="{U}",T="Catskill Mountain Railroad: Polar Express in Kingston, fares and rides";')
js = js.replace('museum:"arkansas-missouri"', 'museum:"catskill-mountain"').replace('item_id:"arkansas-missouri"', 'item_id:"catskill-mountain"')
js = js.replace('city:"Springdale"', 'city:"Kingston"').replace('state:"Arkansas"', 'state:"New York"').replace('b.set("city","Springdale")', 'b.set("city","Kingston")')
js = js.replace('"amx-1"', '"cmx-amx-1"').replace('"ar-springdale"', '"ny-kingston"').replace('"Arkansas & Missouri Railroad"', '"Catskill Mountain Railroad"').replace('b.set("town","Springdale");b.set("state","Arkansas")', 'b.set("town","Kingston");b.set("state","New York")')
js = js.replace('Pick at least one trip.', 'Pick at least one ride.').replace('The trips, cars and fares for the A&M train: ', 'Polar Express fares, rides and boarding tips for the Catskill Mountain Railroad: ')
js = js.replace('window.__amx', 'window.__amxCMRR')
for bad in ('Springdale', 'Arkansas', 'A&M', 'arkansas'):
    assert bad not in js, bad

adult = f'''<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">{toc}{kidcta}{xmas}{peak}{boarding}{story}{owners}{roster}{video}{gallery}{rides}{cars}{year}{kids}{getting}{near_old}{share}{more}{claim}{src}{faq_html}{crumb_back}{ld}</div>'''
body = top + '\n' + adult + font + amx_css + ext_css + js + '\n' + xl
vis = re.sub(r'<(script|style)\b.*?</\1>', '', adult, flags=re.S)
for bad in ('—', '–', '&mdash;', '&ndash;', 'magical', 'Magical'):
    assert bad not in vis, bad
assert '!' not in re.sub(r'<[^>]+>', '', re.sub(r'<!--.*?-->', '', vis)), [m for m in re.findall(r'.{30}!.{10}', re.sub(r'<[^>]+>', '', vis))][:5]
for gone in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'Get the book', 'Buy on Amazon', 'I ride a train'):
    assert gone not in body, gone
open(W + 'body.html', 'w').write(body)
print('ok', len(body))
