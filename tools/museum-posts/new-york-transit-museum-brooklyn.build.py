import json, re, html as H
SLUG='new-york-transit-museum-brooklyn'
W=f'/home/claude/museum-work/{SLUG}/'; AM='/home/claude/museum-work/am/'
U='https://www.rallytakesthetrain.com/museums/'+SLUG
XP='/christmas-train-rides/new-york/holiday-nostalgia-train-on-the-subway-new-york-city'
SR='<span class="rtt-sr"> (opens in a new tab)</span>'
TIX='https://51281.blackbaudhosting.com/51281/tickets?tab=3&amp;txobjid=24c63d91-9fb5-4162-b66b-f6f662487c1b'
def ext(href,label,k,cls="amx-btn amx-btn--go"): return f'<a class="{cls}" href="{href}" target="_blank" rel="noopener" data-amx-book="{k}">{label}{SR}</a>'
al=lambda k,label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'

OLD=open(W+'orig.html').read()
iS1=OLD.find('<!-- /rtt-post: flip book'); iMain=OLD.find('<div class="rtt-post rtt-mu-page rtt-mp">',iS1)
head=OLD[:iS1]; s1=OLD[iS1:iMain]
assert 'rtt-look-inside' in s1 and 'rtt-mu-pass' in head and 'rtt-mp-glance' in head
tail=OLD[OLD.find('<!-- rtt-crosslinks -->'):]
head=head.replace('<div class="rtt-post rtt-mu-page rtt-mp" id=','<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top" id=',1)
for a,b in [
 ('Updated October 19, 2026 &middot; 13 min read','Updated December 8, 2026 &middot; 14 min read'),
 ('<dd>Posted on the museum&#x27;s Hours and Admission page; check before you go</dd>','<dd>Brooklyn museum: Wednesday to Sunday, 10 am to 4 pm. Grand Central Gallery: weekdays 10 am to 7:30 pm, weekends 10 am to 6 pm. Closed Juneteenth, Thanksgiving, Christmas Day and New Year&rsquo;s Day.</dd>'),
 ('<dd>Ticketed in Brooklyn, advance booking recommended; Grand Central Gallery is free</dd>','<dd>Brooklyn: adults $15, children 2 to 17 $10, seniors 62+ $10, visitors with disabilities $10, members free. Book timed tickets ahead. Grand Central Gallery is free.</dd>'),
 ('<dd>Nostalgia Rides on vintage trains run on select dates; see the museum&#x27;s calendar</dd>','<dd>Holiday Nostalgia Train on Sundays from Thanksgiving to New Year&rsquo;s, for the price of a subway fare; ticketed Nostalgia Rides on select dates through the year</dd>'),
 ('<dd>Nostalgia Rides, Bus Festival, Transit Tots, Movers and Makers</dd>','<dd>Holiday Nostalgia Rides, Holiday Train Show at Grand Central, Parade of Trains, Bus Festival, Transit Tots, Movers and Makers</dd>'),
 ('Hours and prices as the museum posts them, checked October 19, 2026.','Hours and prices as the museum posts them, checked December 8, 2026.'),
]:
    assert head.count(a)==1,a; head=head.replace(a,b)

toc='<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'+''.join(f'<li><a href="#{a}">{b}</a></li>' for a,b in [("xmas","Christmas: the 1930s holiday train"),("story","A station nobody used"),("platform","On the platform"),("visit","Tickets and hours in Brooklyn"),("rides","Vintage rides through the year"),("kids","Which visit for which kid"),("rally","Bring Rally along"),("before","Know before you go"),("nearby","Nearby train museums"),("faq","Questions families ask")])+'</ol></nav>'

stops='2 Av&ndash;Houston St, Broadway&ndash;Lafayette St, West 4 St&ndash;Washington Sq, 34 St&ndash;Herald Sq, 42 St&ndash;Bryant Park, 47&ndash;50 Sts&ndash;Rockefeller Center, 57 St&ndash;6 Av, Lexington Av&ndash;63 St, 72 St, 86 St and 96 St on Second Avenue'.replace('&ndash;','-')
xmas=f'''<section class="rtt-mp-sec amx amx-trips" id="xmas" aria-labelledby="amx-xmas-h"><h2 id="amx-xmas-h">Christmas: the 1930s holiday train</h2>
<p>December is when this museum leaves the building. Its old subway cars go out on the real system for anyone with a fare, and a model train layout fills its free gallery at Grand Central. Neither needs a ticket.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>3</b><span>Sundays left</span></div><div class="amx-trip__b"><h3>Holiday Nostalgia Train</h3><p class="amx-trip__k">Sundays, December 13, 20 and 27, 2026, 10 am to 5 pm</p><p>Eight R1/9 cars from the 1930s, built for the city&rsquo;s own Independent Subway System and kept running on the lettered lines into the late 1970s. Inside: rattan seats, paddle fans turning overhead, bare incandescent bulbs, roll signs and period ads, including Miss Subways. These are the cars that inspired Billy Strayhorn&rsquo;s &ldquo;Take the A Train.&rdquo; The run goes between 2 Av-Houston St on the uptown F and 96 St-2 Av on the Q, and you can get on at any stop.</p>
<div class="amx-tbl"><table><caption class="rtt-sr">Holiday Nostalgia Train departures, 2026</caption><thead><tr><th scope="col">Leaves from</th><th scope="col">First</th><th scope="col">Then</th><th scope="col">Last</th><th scope="col">Board on</th></tr></thead><tbody><tr><th scope="row">2 Av-Houston St, uptown</th><td>10 am</td><td>12, 2 pm</td><td>4 pm</td><td>F platform for stops up to Lexington Av-63 St</td></tr><tr><th scope="row">96 St-2 Av, downtown</th><td>11 am</td><td>1, 3 pm</td><td>5 pm</td><td>Q platform for stops down to Lexington Av-63 St</td></tr></tbody></table></div>
<p class="amx-trip__fare">The ride costs one regular subway fare: tap in with OMNY or a MetroCard. No tickets, no reservations.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{XP}">Holiday train stops and times</a>{ext("https://www.nytransitmuseum.org/holiday-nostalgia-rides/","The museum&rsquo;s route page","nostalgia-holiday","amx-link")}</div></div></li>
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>0</b><span>dollars</span></div><div class="amx-trip__b"><h3>Holiday Train Show at Grand Central</h3><p class="amx-trip__k">November 13, 2026 to February 21, 2027, in the museum&rsquo;s Gallery</p><p>The museum&rsquo;s holiday model train layout, in its free Gallery and Store just off the Main Concourse, in the Shuttle Passage beside the Station Master&rsquo;s Office. It pairs well with a Nostalgia Train Sunday: ride uptown, get off at 42 St-Bryant Park and walk over.</p><p class="amx-trip__fare">Free. Weekdays 10 am to 7:30 pm, weekends 10 am to 6 pm. Closed Christmas Day and New Year&rsquo;s Day. Strollers are not allowed in the Gallery.</p></div></li>
</ol>
<p>New this year, the museum made a scavenger hunt for the holiday train: download the free New York Transit Museum app, then spot and photograph the old details on board, from the rattan to the roll signs. Find them all and you earn a prize. Every holiday ride depends on the weather, and the museum can change timing, route or cars.</p>
<p class="amx-note">Holiday train schedule, stops and fare from the museum&rsquo;s Holiday Nostalgia Rides page; train show dates from the museum&rsquo;s own 2026 program; all checked December 8, 2026. The step-free stations on the route are Broadway-Lafayette St, West 4 St, 34 St-Herald Sq, 47-50 Sts-Rockefeller Center, 57 St-6 Av, Lexington Av-63 St, and 72, 86 and 96 Sts on Second Avenue; check MTA elevator status before you travel.</p></section>'''

story='''<section class="rtt-mp-sec amx" id="story" aria-labelledby="amx-story-h"><h2 id="amx-story-h">A station nobody used</h2>
<p>The museum&rsquo;s home began as a mistake. Court Street station opened on April 9, 1936 as the end of the line for local trains on the IND Fulton Street Line, built for through service that never came. Only a short shuttle to Hoyt-Schermerhorn ever stopped here, and with other stations a few blocks away, riders ignored it. It closed on June 1, 1946, and most of its street entrances were sealed.</p>
<p>For three decades the empty platform worked mostly for Hollywood. Crews shot scenes for <i>Guilty Bystander</i>, <i>The FBI Story</i> and <i>The Taking of Pelham One Two Three</i> down here, among dozens of other films, and the museum still hosts filming.</p>
<p>Then, on July 4, 1976, for the national Bicentennial, the New York City Transit Exhibit opened on the old platform, and it cost one subway token to get in. It was supposed to close in September. So many people came that it never did, and the exhibit became a permanent museum; it marked its 50th anniversary in July 2026 with shuttle rides between the museum and Hoyt-Schermerhorn. In the mid-1990s the Metropolitan Transportation Authority took it over from the New York City Transit Authority and widened the story to Metro-North, the Long Island Rail Road, the Staten Island Railway and MTA Bridges and Tunnels.</p>
<h3 class="amx-h3">Owned by the MTA, paid for by visitors</h3>
<p>The museum is a self-supporting division of the MTA, so tickets, memberships and shop sales keep it open. Friends of the New York Transit Museum, a nonprofit set up in 1995, raises money for exhibits, operations and education, from toddler story hours to school tours. You can help by joining as a member, giving a gift, or shopping in Brooklyn, at Grand Central, at 2 Broadway or in the online store. Looking for work? Openings are on the Jobs and Internships page of the museum&rsquo;s website.</p></section>'''

rows=[
 ("The vintage car lineup","Platform level","About twenty subway and elevated cars from the IRT, BMT and IND companies and later fleets, some from 1904. Walk them oldest to newest and you watch a century of riding change. Most can still run."),
 ("The yellow gap boards","Platform edge","Hinged yellow boards let visitors step safely from the wide platform into the narrower IRT cars."),
 ("Court Street signal tower","Still working","This control room once watched the Fulton Street and Crosstown lines; its lights and levers still work when cars move in and out. Look in through the window."),
 ("The 1904 mosaic plaque","From the first year","An original plaque from the 137th Street station, from the subway&rsquo;s opening year."),
 ("The bus driver&rsquo;s seat","Hands on","Kids can sit behind the wheel of a real city bus."),
 ("The turnstile gallery","Mezzanine","About a hundred years of turnstiles, and of how the city collected fares, token by token."),
]
platform=f'''<section class="rtt-mp-sec amx amx-cars" id="platform" aria-labelledby="amx-plat-h"><h2 id="amx-plat-h">On the platform</h2>
<p>The museum is the station itself, not a building with a train parked outside. It still connects to the subway, and display cars come and go through the tunnel toward Hoyt-Schermerhorn. You walk in at Boerum Place and Schermerhorn Street and down to the mezzanine: changing exhibits on subways, buses, commuter rail, bridges and tunnels, old signs and car cards, models and dioramas, the restrooms and the biggest of the museum&rsquo;s shops. One more flight down, the platform runs a full city block along two live tracks, with a big wheel truck and motor and history panels along the way.</p>
<dl class="amx-roster">{''.join(f'<div><dt><b>{n}</b><span>{c}</span></dt><dd>{d}</dd></div>' for n,c,d in rows)}</dl></section>'''

visit=f'''<section class="rtt-mp-sec amx" id="visit" aria-labelledby="amx-visit-h"><h2 id="amx-visit-h">Tickets and hours in Brooklyn</h2>
<p>The Brooklyn museum sells timed tickets that open three weeks ahead, on a rolling basis. A few are kept for walk-ups each day, first come, first served, but on weekends and school breaks that is a gamble.</p>
<div class="amx-tbl"><table><caption class="rtt-sr">New York Transit Museum admission and hours, December 2026</caption><thead><tr><th scope="col">Where</th><th scope="col">Adults</th><th scope="col">Ages 2 to 17</th><th scope="col">Seniors 62+</th><th scope="col">Hours</th></tr></thead><tbody>
<tr><th scope="row">Museum in Brooklyn</th><td>$15</td><td>$10</td><td>$10</td><td>Wednesday to Sunday, 10 am to 4 pm</td></tr>
<tr><th scope="row">Gallery at Grand Central</th><td>free</td><td>free</td><td>free</td><td>Weekdays 10 am to 7:30 pm, weekends 10 am to 6 pm</td></tr>
<tr><th scope="row">Shop at 2 Broadway, Store Front 3</th><td>free</td><td>free</td><td>free</td><td>Weekdays 10 am to 4 pm, across from Bowling Green station</td></tr>
</tbody></table></div>
<p>Visitors with disabilities pay $10 (not for groups of five or more). Members get in free, and so do MTA employees with the code the museum lists on its visit page. Cool Culture Family Pass holders and members of ASTC and Time Travelers museums book separate affiliate tickets. Some public libraries lend a museum membership card that admits two adults and up to four children. Tickets are not refundable, but if someone is sick you can move them to another date as space allows; call at least 24 hours before your time slot.</p>
<div class="amx-trip__act">{ext(TIX,"Buy Brooklyn tickets","brooklyn")}<a class="amx-link" href="tel:+17186941600">Call (718) 694-1600</a></div>
<p class="amx-note">Prices and hours from the museum&rsquo;s Know Before You Visit page, checked December 8, 2026. Tickets are sold by the museum; Rally earns nothing from them.</p></section>'''

ride_rows=[("Mets home opener","March 26","From 34 St-Hudson Yards to Mets-Willets Point"),("Yankees home opener","April 3","Grand Central-42 St nonstop to 161 St-Yankee Stadium"),("Parade of Trains","June 6 and 7","Vintage trains between Brighton Beach and Kings Highway on the B/Q"),("50th anniversary shuttle","July 4 and 5","The museum (old Court Street) to Hoyt-Schermerhorn and back"),("Beach Bound: Coney Island","July 18","Coney Island-Stillwell Av to 96 St-2 Av"),("To the Rockaways by Rail","August 16","96 St-2 Av to Rockaway Park-Beach 116 St"),("Green-Wood Cemetery","October 3","96 St-2 Av to 25 St in Brooklyn"),("Fly Away Redbirds","November 7","A round trip to the Old South Ferry Loop")]
rides=f'''<section class="rtt-mp-sec amx amx-year" id="rides" aria-labelledby="amx-rides-h"><h2 id="amx-rides-h">Vintage rides through the year</h2>
<p>Outside December, the museum runs ticketed Nostalgia Rides on its old trains, usually announced one to two months ahead. This is what the 2026 season looked like, to give you a feel for 2027.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{n}</b><span>{d}, 2026. {w}.</span></li>' for n,d,w in ride_rows)}</ul>
<p>Ticketed rides last about one to two hours, some with a stop at the far end. They go rain or shine, children 2 and up need their own ticket, sales are final, there are no restrooms on the trains, and many of the old cars have no air conditioning. Food and drink stay off the cars. The museum also lists a Bus Festival with its vintage buses, and tours of the closed Old City Hall station; dates change every year.</p>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="amx-alert-h"><h3 id="amx-alert-h">Hear when the next vintage rides are announced</h3><p>New rides usually post only a month or two before they run. Pick the ones you care about and we will send one note when the dates are out.</p>
<fieldset><legend class="rtt-sr">Rides to hear about</legend><label><input type="checkbox" name="s" value="nostalgia" checked><span>Nostalgia Rides 2027</span></label><label><input type="checkbox" name="s" value="parade" checked><span>Parade of Trains</span></label><label><input type="checkbox" name="s" value="holiday"><span>Holiday Nostalgia Train 2027</span></label><label><input type="checkbox" name="s" value="trainshow"><span>Holiday Train Show 2027</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">A free note from Rally Takes the Train; the museum does not send it. One click unsubscribes you. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form>
<p class="amx-note">2026 rides from the museum&rsquo;s Nostalgia Rides page, checked December 8, 2026.</p></section>'''

kids='''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="amx-kids-h"><h2 id="amx-kids-h">Which visit for which kid</h2>
<ul class="amx-age" role="list"><li><b>18 months to 3</b><span>Transit Tots on select Sunday mornings: story time, crafts and play, $40 for one child and up to two adults, museum entry included.</span></li><li><b>Any age</b><span>Creation Station, Saturdays 11 am to 2 pm and on city school breaks, free with admission. Or a Sunday on the holiday train.</span></li><li><b>5 to 14</b><span>Movers and Makers, the second Sunday of each month, 2 to 3:30 pm: a tour plus a makerspace project, $20 per adult and $10 per child.</span></li></ul>
<p>Little ones mostly want to walk through the old cars and find the oldest one on the platform, then take a turn at the bus wheel. Transit Tots meets in the Education Center at 9:30 and 11:30 am on its Sundays; check the calendar for the next date, and note that Family level members and up get 10 percent off the workshops. For school holidays there is Junior Conductors, a day camp for grades 2 to 6, and train-loving birthday kids can have a Birthday Experience; ask at familyprograms@nytransitmuseum.org. Children 15 and under need an adult with them at all times. The museum posts a social narrative for Movers and Makers, and one for Nostalgia Rides, if your child likes to know what is coming.</p></section>'''

i=OLD.find('<section class="rtt-mp-sec rtt-mp-rally rtt-rv"'); j=OLD.find('</section>',i)+10
rally=OLD[i:j].replace('<section class="rtt-mp-sec rtt-mp-rally rtt-rv" aria-labelledby="rally">','<section class="rtt-mp-sec amx rtt-mp-rally" id="rally" aria-labelledby="rally">',1)
assert 'coloring-pages' in rally

before='''<section class="rtt-mp-sec amx" id="before" aria-labelledby="amx-before-h"><h2 id="amx-before-h">Know before you go</h2>
<div class="amx-depots"><div><h3>Museum in Brooklyn</h3><p>99 Schermerhorn Street, Brooklyn, NY 11201, in the old Court Street station. Main entrance at Boerum Place and Schermerhorn Street, down two flights of stairs. Borough Hall (2, 3, 4, 5), Jay St-MetroTech (A, C, F, R) and Hoyt-Schermerhorn (A, C, G) are each about 0.2 miles away, and more than 20 subway and bus lines come close. There is no museum parking lot.</p><a class="amx-link" href="https://www.google.com/maps/search/?api=1&amp;query=New%20York%20Transit%20Museum%2C%2099%20Schermerhorn%20Street%2C%20Brooklyn%2C%20NY%2011201" target="_blank" rel="noopener">Directions<span class="rtt-sr"> (opens in a new tab)</span></a></div><div><h3>Gallery at Grand Central</h3><p>89 East 42nd Street, in the Shuttle Passage off the Main Concourse, next to the Station Master&rsquo;s Office. Free. Step-free from the Lexington Avenue and 42nd Street entrances, not from Vanderbilt Avenue. Phone (212) 878-0106.</p><a class="amx-link" href="https://www.google.com/maps/search/?api=1&amp;query=Grand%20Central%20Terminal%2C%2089%20E%2042nd%20St%2C%20New%20York%2C%20NY%2010017" target="_blank" rel="noopener">Directions<span class="rtt-sr"> (opens in a new tab)</span></a></div></div>
<ul class="amx-dos" role="list"><li><b>Arrive on your time slot, not early.</b> Come no more than five minutes before it; you then have a 30-minute window to enter, and once you leave you cannot come back in.</li><li><b>Leave the big stroller home.</b> There is no elevator. A wheelchair lift at Schermerhorn and Court Streets takes one person at a time, up to 450 pounds, and cannot carry strollers. There is an unattended stroller parking spot at the back. Email reservations@nytransitmuseum.org ahead if you need the lift.</li><li><b>Eat before or after.</b> No food or drink anywhere in the museum, and no lunch tables. Columbus Park and Cadman Plaza Park are close for a picnic.</li><li><b>Pack light.</b> No bag or coat check, and big bags are discouraged.</li><li><b>Plan to meet up.</b> There is no cell service underground; ask at the admission booth for the WiFi login.</li><li><b>Dress for the weather.</b> A few mezzanine exhibits have heat and air conditioning, but the whole platform level with the trains has neither.</li><li><b>Photos are fine, photoshoots are not.</b> Personal pictures are welcome.</li><li><b>Groups need a tour.</b> Larger groups, school and camp groups, and birthday parties of any size must book a staff-led program; the museum&rsquo;s pages set the line at eight or nine people.</li><li><b>Check the closures.</b> All three locations close Juneteenth, Thanksgiving, Christmas Day and New Year&rsquo;s Day.</li></ul></section>'''

i=OLD.find('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">'); j=OLD.find('</section>',i)+10
near=OLD[i:j]
i=OLD.find('<div class="rtt-route-more">'); j=OLD.find('<details class="rtt-post__box rtt-mu-src">')
more_claim=OLD[i:j]; assert 'Work or volunteer' in more_claim
i=j; j=OLD.find('</details>',i)+10
src=OLD[i:j]
extra=''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}<span class="rtt-sr">(opens in a new tab)</span></a></li>' for u,t in [("https://www.nytransitmuseum.org/holiday-nostalgia-rides/","Holiday Nostalgia Rides: route and schedule"),("https://www.nytransitmuseum.org/know-before-you-visit/","Know Before You Visit: hours, admission and FAQs"),("https://www.nytransitmuseum.org/nostalgia-rides/","Nostalgia Rides and policies"),("https://www.nytransitmuseum.org/family-programs/","Family programs"),("https://www.nytransitmuseum.org/wp-content/uploads/2026/10/2026-New-York-Transit-Museum-Holiday-Train-Show-Sponsorship-Deck.pdf","Holiday Train Show 2026 program (PDF)")])
src=src.replace('<ul>','<ul>'+extra,1)
src=re.sub(r'<p>Everything on this page[\s\S]*?</p>','<p>History from the museum&rsquo;s own pages and Wikipedia, checked October 19, 2026. The holiday train, train show, hours, prices, rides and visitor rules were checked again on the museum&rsquo;s site on December 8, 2026.</p>',src)

SHIMG='https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_fill,ar_4:3,w_800/Rally_Takes_The_Train_Page_8.png'
share=f'''<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="{SHIMG}" alt="" width="800" height="600" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Got a subway kid in the family?</h2><p>Send them the holiday train times, ticket prices and stroller tips.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'''+''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{" target=\"_blank\" rel=\"noopener\"" if k not in ("sms","email") else ""} href="#">{l}</a>' for k,l in [("sms","Text"),("whatsapp","WhatsApp"),("facebook","Facebook"),("pinterest","Pinterest"),("email","Email"),("x","X"),("threads","Threads"),("bluesky","Bluesky"),("reddit","Reddit")])+'</div></div></aside>'

FAQ=[
("How much are New York Transit Museum tickets?","In Brooklyn, adults pay $15, children 2 to 17 pay $10, seniors 62 and older pay $10 and visitors with disabilities pay $10. Members get in free. The Gallery and Store at Grand Central and the shop at 2 Broadway are free. Prices checked December 8, 2026."),
("What are the New York Transit Museum hours?","The Brooklyn museum is open Wednesday to Sunday, 10 am to 4 pm. The Grand Central Gallery is open weekdays 10 am to 7:30 pm and weekends 10 am to 6 pm, and the 2 Broadway shop weekdays 10 am to 4 pm. All three close on Juneteenth, Thanksgiving, Christmas Day and New Year&rsquo;s Day."),
("Do I need to buy Transit Museum tickets in advance?","The museum strongly encourages it. Timed tickets open three weeks ahead, and only a limited number are sold at the door each day. Arrive no more than five minutes early; you have 30 minutes from your time to go in."),
("When does the Holiday Nostalgia Train run in 2026?","Every Sunday between Thanksgiving and New Year&rsquo;s, 10 am to 5 pm, which leaves December 13, 20 and 27. It leaves 2 Av-Houston St on the uptown F at 10, 12, 2 and 4, and 96 St-2 Av on the Q at 11, 1, 3 and 5. Our <a href=\"/christmas-train-rides/new-york/holiday-nostalgia-train-on-the-subway-new-york-city\">holiday train page</a> lists every stop."),
("How much does the Holiday Nostalgia Train cost?","Nothing beyond a normal subway fare. Tap in with OMNY or a MetroCard at any station on the route and wait for the vintage train; there are no tickets or reservations."),
("Is there a holiday train show at Grand Central?","Yes. The museum&rsquo;s Holiday Train Show runs November 13, 2026 to February 21, 2027 in its free Gallery off the Main Concourse. Strollers are not allowed inside the Gallery."),
("Is the New York Transit Museum good for toddlers?","Yes. Toddlers love walking through the old cars, and Transit Tots on select Sunday mornings is made for ages 18 months to 3, at $40 for one child and up to two adults with admission included. Leave a heavy stroller at home: there are stairs and no elevator."),
("Is the New York Transit Museum wheelchair accessible?","Through a separate entrance. The main entrance is down two flights of stairs, but a wheelchair lift at Schermerhorn and Court Streets takes one person at a time, up to 450 pounds. Let the museum know ahead at reservations@nytransitmuseum.org; access questions go to access@nytransitmuseum.org."),
("Can you eat at the New York Transit Museum?","No. Food and drink are not allowed anywhere in the museum and there are no lunch tables. The museum suggests nearby parks such as Columbus Park and Cadman Plaza Park for a meal."),
("Where do you park for the Transit Museum?","The museum has no parking lot. It is easiest by subway: Borough Hall, Jay St-MetroTech and Hoyt-Schermerhorn are each about 0.2 miles away. Drivers should look for a garage in Downtown Brooklyn."),
("Is the New York Transit Museum air conditioned?","Only partly. A few mezzanine exhibits have heat and air conditioning, but the whole platform level with the trains has no climate control, so dress for the weather."),
("When did the New York Transit Museum open?","On July 4, 1976, as the New York City Transit Exhibit for the Bicentennial, with a one-token admission. It was meant to close that September and became permanent instead. Its station opened in 1936 and closed to riders in 1946."),
]
faq='<h2 id="faq">New York Transit Museum: <em>12 questions families ask</em></h2><div class="rtt-post__faq">'+''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i,(q,a) in enumerate(FAQ))+'</div>'
back=re.search(r'<nav class="rtt-route-crumb"[\s\S]*?</nav>',OLD).group(0)

strip=lambda s: H.unescape(re.sub(r'<[^>]+>','',s))
ld=json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>',OLD).group(1))
DOW=lambda ds:[f"https://schema.org/{d}" for d in ds]
trip={"@type":"TouristTrip","@id":U+"#holiday-nostalgia-train","name":"Holiday Nostalgia Train","description":"Vintage 1930s R1/9 subway cars run by the New York Transit Museum and MTA New York City Transit between 2 Av-Houston St (uptown F) and 96 St-2 Av (Q) every Sunday from Thanksgiving to New Year's, 10 am to 5 pm, for the price of a subway fare.","touristType":["Families","Rail fans"],"itinerary":{"@type":"ItemList","itemListElement":[{"@type":"ListItem","position":1,"item":{"@type":"TrainStation","name":"2 Av-Houston St"}},{"@type":"ListItem","position":2,"item":{"@type":"TrainStation","name":"96 St-2 Av"}}]},"offers":{"@type":"Offer","description":"Regular subway fare","url":"https://www.nytransitmuseum.org/holiday-nostalgia-rides/"},"provider":{"@id":U+"#operator"}}
show={"@type":"ExhibitionEvent","@id":U+"#holiday-train-show-2026","name":"Holiday Train Show 2026","startDate":"2026-11-13","endDate":"2027-02-21","eventStatus":"https://schema.org/EventScheduled","eventAttendanceMode":"https://schema.org/OfflineEventAttendanceMode","isAccessibleForFree":True,"organizer":{"@id":U+"#operator"},"location":{"@type":"Place","name":"New York Transit Museum Gallery & Store at Grand Central Terminal","address":{"@type":"PostalAddress","streetAddress":"89 East 42nd Street","addressLocality":"New York","addressRegion":"NY","postalCode":"10017","addressCountry":"US"}},"offers":{"@type":"Offer","price":0,"priceCurrency":"USD","availability":"https://schema.org/InStock","url":"https://www.nytransitmuseum.org/know-before-you-visit/"}}
for n in ld['@graph']:
    t=n.get('@type'); ts=t if isinstance(t,list) else [t]
    if 'Museum' in ts:
        n['openingHoursSpecification']=[{"@type":"OpeningHoursSpecification","dayOfWeek":DOW(["Wednesday","Thursday","Friday","Saturday","Sunday"]),"opens":"10:00","closes":"16:00","description":"Museum in Brooklyn"}]
        n['priceRange']="$10 to $15"; n['currenciesAccepted']="USD"; n['isAccessibleForFree']=False
        n['additionalProperty']=[{"@type":"PropertyValue","name":"Hours as posted","value":"Brooklyn: Wednesday to Sunday 10 am to 4 pm; Grand Central Gallery: Monday to Friday 10 am to 7:30 pm, Saturday and Sunday 10 am to 6 pm; closed Juneteenth, Thanksgiving, Christmas Day, New Year's Day"},{"@type":"PropertyValue","name":"Admission as posted","value":"Adults $15, children 2 to 17 $10, seniors 62+ $10, visitors with disabilities $10, members free; Grand Central Gallery free"},{"@type":"PropertyValue","name":"Holiday Nostalgia Train 2026","value":"Sundays from Thanksgiving to New Year's, 10 am to 5 pm, 2 Av-Houston St to 96 St-2 Av, subway fare"},{"@type":"PropertyValue","name":"Time to plan","value":"About 2 hours"}]
        n['makesOffer']=[{"@type":"Offer","itemOffered":{"@id":trip["@id"]}}]
        n['event']=[{"@id":show["@id"]}]
    if 'WebPage' in ts: n['dateModified']='2026-12-08'; n['lastReviewed']='2026-12-08'
    if 'BlogPosting' in ts: n['dateModified']='2026-12-08'
    if 'FAQPage' in ts: n['mainEntity']=[{"@type":"Question","@id":f"{U}#faq-{i+1}","url":f"{U}#faq-{i+1}","name":strip(q),"answerCount":1,"acceptedAnswer":{"@type":"Answer","url":f"{U}#faq-{i+1}","text":strip(a)}} for i,(q,a) in enumerate(FAQ)]
ld['@graph']+=[trip,show]
LD='<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False).replace('</','<\\/')+'</script>'

CSS=open(AM+'style.css').read().strip()
EXTRA='''<style id="amx-nytm">
.rtt-post.rtt-post .amx-trip .amx-tbl{margin:12px 0 14px}
.rtt-post.rtt-post .amx-trip .amx-tbl td:nth-child(2),.rtt-post.rtt-post .amx-trip .amx-tbl td:nth-child(3),.rtt-post.rtt-post .amx-trip .amx-tbl td:nth-child(4){font-size:16px}
</style>'''
JS=open(AM+'script.js').read()
rep=[('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}','NAMES={"nostalgia":"Nostalgia Rides 2027","parade":"Parade of Trains","holiday":"Holiday Nostalgia Train 2027","trainshow":"Holiday Train Show 2027"}'),
 ('museums/arkansas-and-missouri-railroad-springdale"','museums/'+SLUG+'"'),
 ('T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"','T="New York Transit Museum: Holiday Nostalgia Train, tickets, hours and tips"'),
 ('museum:"arkansas-missouri"','museum:"ny-transit"'),('city:"Springdale"','city:"New York City"'),('state:"Arkansas"','state:"New York"'),
 ('b.set("city","Springdale")','b.set("city","New York City")'),('"gate_version","amx-1"','"gate_version","amx-nytm-1"'),
 ('"ride_id","ar-springdale"','"ride_id","ny-nyc"'),('"railroad","Arkansas & Missouri Railroad"','"railroad","New York Transit Museum"'),
 ('b.set("town","Springdale")','b.set("town","Brooklyn")'),('b.set("state","Arkansas")','b.set("state","New York")'),
 ('ride:"ar-springdale"','ride:"ny-nyc"'),('item_id:"arkansas-missouri"','item_id:"ny-transit"'),
 ('"The trips, cars and fares for the A&M train: "','"Holiday train times, tickets and tips for the Transit Museum: "'),
]
for a,b in rep:
    assert JS.count(a)>=1,a; JS=JS.replace(a,b)
JS=JS.replace('if(window.__amx)return;window.__amx=1;','if(window.__amxNy)return;window.__amxNy=1;')
font='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..100,600..800&amp;display=swap">'
NEW=(head+'<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">'+toc+xmas+story+platform+visit+rides+kids+rally+before+near+more_claim+share+src+faq+back+LD+'</div>\n'
     +s1+'\n'+font+CSS+'\n'+EXTRA+'\n'+JS+'\n'+tail)
open(W+'new.html','w').write(NEW)
txt=re.sub(r'<(script|style|svg|template)\b[\s\S]*?</\1>',' ',NEW);txt=H.unescape(re.sub(r'<[^>]+>',' ',txt))
print('words',len(txt.split()),'bytes',len(NEW))
b=re.sub(r'<!--[\s\S]*?-->','',re.sub(r'<(script|style|template)\b[\s\S]*?</\1>','',NEW))
print('bad',[w for w in ['—','–','!',' magical','Magical'] if w in b])
