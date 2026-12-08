import json, re, html as H
D='/home/claude/museum-work/rochester-and-genesee-valley-railroad-museum-rush-new-york/'
AM='/home/claude/museum-work/_am/'
SLUG='rochester-and-genesee-valley-railroad-museum-rush-new-york'
U='https://www.rallytakesthetrain.com/museums/'+SLUG
XP='/christmas-train-rides/new-york/santa-trains-to-the-north-pole-rush'
EB='https://rochestertrainrides.com/event/santa-train-rides-to-the-north-pole/'
EV='https://rochestertrainrides.com/events/'
TK='https://rochestertrainrides.com/tickets/'
OLD=open(D+'orig.html').read()
ext=lambda href,label,cls="amx-link",k="": f'<a class="{cls}" href="{href}" target="_blank" rel="noopener"{f" data-amx-book=\"{k}\"" if k else ""}>{label}<span class="rtt-sr"> (opens in a new tab)</span></a>'
al=lambda k,label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'

# ---------- top wrapper: keep crumb, badges, lede, highlights, glance, contact, passport + share row
i2=OLD.index('<!-- /rtt-post: flip book')
top=OLD[:i2]
top=top.replace('<div class="rtt-post rtt-mu-page rtt-mp" id=','<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top" id=',1)
top=top.replace('Updated October 19, 2026 &middot; 12 min read','Updated December 8, 2026 &middot; 14 min read')
top=top.replace('Open to the public on monthly special event days','Open on posted event days')
top=top.replace("The Rochester & Genesee Valley Railroad Museum preserves Rochester's railroad story at the restored 1909 Industry Depot in Rush, where volunteers keep a large collection of vintage diesels in running order and give visitors a train ride through the grounds.",
 "At the Rochester &amp; Genesee Valley Railroad Museum you ride the exhibits: a vintage diesel pulls cabooses and a homemade open-air car a mile and a half from the 1909 Industry Depot in Rush, and in December the same little train carries kids to Santa.")
top=top.replace('<li>Run entirely by volunteers</li>','<li>Run entirely by volunteers</li><li>Santa Trains to the North Pole in December</li>')
g_old=re.search(r'<dl>[\s\S]*?</dl><p class="rtt-mp-checked">[\s\S]*?</p>',top).group(0)
g_new=('<dl><dt>Hours</dt><dd>Only on the event days posted at RochesterTrainRides.com, normally 10 am to 2 pm with a train every 30 minutes</dd>'
 '<dt>Admission</dt><dd>Adults $15, ages 5 to 17 and 65+ $10, age 4 and under free; some special events cost more</dd>'
 '<dt>Train rides</dt><dd>1.5-mile round trip in a caboose or the Open-Air Car, included with your ticket</dd>'
 '<dt>Christmas</dt><dd>Santa Trains to the North Pole, December 4, 5, 11 and 12, 2026 (sold out)</dd>'
 '<dt>Seasonal events</dt><dd>Diesel Days, Trains and Trolleys at Twilight</dd><dt>Plan for</dt><dd>About 1.5 to 2 hours</dd>'
 '<dt>Best for</dt><dd>Diesel fans and families with young train riders</dd><dt>Best ages</dt><dd>Ages 3 and up</dd></dl>'
 '<p class="rtt-mp-checked">Hours, fares and Santa dates from the museum&rsquo;s ticket and event pages, checked December 8, 2026. Trains run rain or shine.</p>')
top=top.replace(g_old,g_new)
assert 'December 8, 2026. Trains run' in top
# flip book (Look inside the book) kept verbatim
i3=OLD.index('<div class="rtt-post rtt-mu-page rtt-mp">',i2)
flip=OLD[i2:i3]

# ---------- Christmas first
xmas=f'''<section class="rtt-mp-sec amx amx-trips" id="santa" aria-labelledby="rgv-santa-h"><h2 id="rgv-santa-h">Santa Trains to the North Pole at Industry</h2>
<p>Rochester&rsquo;s only Santa train runs on this museum&rsquo;s own mile and a half of track. It is short, warm and low key, which is exactly what a first train ride for a two-year-old should be. All four days of 2026 sold out by early November.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>1</b><span>hour</span></div><div class="amx-trip__b"><h3>Santa Trains to the North Pole, 2026</h3><p class="amx-trip__k">Fridays and Saturdays, December 4, 5, 11 and 12; trains at 3:00, 4:30, 6:00 and 7:30 pm</p><p>You pick up tickets from the agent inside the 1909 depot, where hot chocolate and cookies are waiting, and wait in the decorated station until the conductor calls the train. Everyone rides in restored cabooses out to the North Pole, where Santa and Mrs. Claus see every child and an elf hands out candy canes. The whole outing, ride and visit together, takes about an hour, so you can do it after daycare pickup and still make bedtime.</p><p class="amx-trip__fare">$28 per person. Children 4 and under ride free on a lap with no ticket. Every 2026 departure is sold out.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{XP}">Our Santa train page</a>{al("santa-2027","Email me when 2027 tickets open")}{ext(EB,"The museum&rsquo;s event page","amx-link","santa")}</div></div></li>
</ol>
<p class="amx-note">Dates, times and the fare are from the museum&rsquo;s Santa train page, checked December 8, 2026. Tickets are sold through Eventbrite; seats went on sale in the fall and were gone weeks before December. Missed out this year? See <a href="/blog/christmas-train-ride-new-york">every Christmas train in New York</a>, or check the <a href="/museums/new-york-museum-of-transportation-west-henrietta">New York Museum of Transportation</a> a mile up the line, which has run Christmas trolley rides on a few December days.</p></section>'''

# ---------- History next
story='''<section class="rtt-mp-sec amx" id="story" aria-labelledby="rgv-story-h"><h2 id="rgv-story-h">Ten railfans, one empty depot and a dollar</h2>
<p>The museum began as a club. On February 4, 1937, ten rail enthusiasts climbed the stairs of the old New York Central station on Central Avenue in Rochester and founded the sixth chapter of the National Railway Historical Society. Their day jobs read like a cast list: a baggage handler, a banker, two clerks, a printer, a ticket agent, a teacher, a bookkeeper, a retired tobacconist and Peter Barry, who would later become mayor of Rochester. One founder, John Woodbury, gathered so many railroad photographs and papers that his collection is still the core of the museum library. Twelve years in, in 1949, the Rochester chapter was big enough to host the national NRHS convention.</p>
<p>By the late 1960s the chapter had more equipment than places to keep it, and it found a home in the hamlet of Industry. The Erie Railroad had built a depot there around 1909, on a line chartered back in 1851 as the Rochester and Genesee Valley Railroad, and named the stop for a state school nearby. Inside, two waiting rooms flank the agent&rsquo;s office. The last passenger train called in 1941 and the building had stood empty since 1957. In 1971 the chapter paid the Erie Lackawanna one dollar for it, and volunteers brought it back to the way it looked in the 1930s.</p>
<p>Track came next, laid by hand. By 1979 there was enough rail to bring in the first piece of rolling stock, Buffalo, Rochester and Pittsburgh caboose 280, and in 1981 the first locomotive arrived, Eastman Kodak 6. In 1993 the museum&rsquo;s mile-long line was joined to the New York Museum of Transportation&rsquo;s track, and volunteers from both groups helped string wire so trolleys could run on it. Diesel Days started in 1998. The museum ran under the Rochester Chapter NRHS until 2011; since then it has been an independent nonprofit, still entirely volunteer, that keeps most of what it owns in working order.</p></section>
<section class="rtt-mp-sec amx" id="museum" aria-labelledby="rgv-mus-h"><h2 id="rgv-mus-h">What waits at each end of the line</h2>
<p>The museum calls itself the largest operating railroad museum in New York State, with the largest collection of historic trains and running vintage diesels in the state. Wikipedia counts more than 40 pieces: about 10 locomotives, 13 freight cars and 15 passenger cars, plus trolley and work equipment, and most of it served railroads around Rochester. Exhibits rotate with the seasons, so not every piece is out on every visit.</p>
<p><b>At Industry Depot,</b> the ticket agent checks you in, then the yard opens up: local history in the Baggage Car, a Sign Garden, Fairmont track cars that kids can climb on, and a freight train display with a red caboose. Two more survivors stand nearby, a Rochester, Lockport and Buffalo waiting shelter and a New York Central crossing watchman&rsquo;s shanty. The gift shop has snacks and souvenirs.</p>
<p><b>At the Upper Yard,</b> after the train reverses past the switch tender, you step off among the collection. The Restoration Shop shows volunteers at work. Some cabooses are open so you can see where a freight crew ate and slept. Inside the refrigerator car you learn about the Despatch Shops in East Rochester and how ice-cooled cars changed what the country ate, and inside the Mail Car you can work real signals. Picnic tables at the Overlook look down on the Hill Block, the steep grade the train climbs, and out over the Oatka Valley.</p>
<dl class="amx-roster">
<div><dt><b>Lehigh Valley 211</b><span>Alco RS-3m</span></dt><dd>A high-hood road switcher nicknamed the Hammerhead, one of the operating engines.</dd></div>
<div><dt><b>Eastman Kodak 6</b><span>GE 80-ton, arrived 1981</span></dt><dd>The museum&rsquo;s very first locomotive, a General Electric switcher from the Kodak plant.</dd></div>
<div><dt><b>Rochester Subway car 60</b><span>Returned 1998</span></dt><dd>The only car left from the Rochester Subway. Given to the chapter in 1956, it spent years on loan and in storage before coming home. Getting it running again is a long-term goal shared with the trolley museum next door.</dd></div>
<div><dt><b>Empire State Express coaches</b><span>Budd, 1941; here since 2007</span></dt><dd>Seven stainless steel coaches that have carried fall foliage trips on the Ontario Midland and on the Livonia, Avon and Lakeville.</dd></div>
<div><dt><b>The rest of the diesels</b><span>Roster</span></dt><dd>Rochester and Genesee Valley 54, Nickel Plate Road 79, Bath and Hammondsport 5, U.S. Army 1843, two Livonia, Avon and Lakeville Alcos, three General Electric switchers built for Rochester Gas and Electric and two Eastman Kodak units. Two small industrial steam engines are in the collection but not on display.</dd></div>
<div><dt><b>The signals</b><span>Rochester made them</span></dt><dd>Rochester was the home of General Railway Signal, so the museum gathered a deep signal collection: a working semaphore, searchlight signals, a Union Switch and Signal CTC machine and a Saxby and Farmer armstrong lever machine under restoration. Putting working signals along the line is a long-term goal.</dd></div>
</dl>
<p class="amx-note"><b>Only here:</b> most museums keep their trains behind a rope. Here the train you ride is part of the collection, and because the track reaches the New York Museum of Transportation, the two museums can share rides along one line.</p></section>'''

# ---------- Booking: ways to ride, fares, cars, the year
ride=f'''<section class="rtt-mp-sec amx amx-trips" id="ride" aria-labelledby="rgv-ride-h"><h2 id="rgv-ride-h">Three ways to ride the museum line</h2>
<p>There is one line and one train, but the day you choose changes the feel. The museum opens only on dates it posts, because everyone who runs it is a volunteer. When we checked on December 8, 2026 the only date on the calendar was the sold-out Santa train; 2027 dates had not been posted yet.</p>
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>30</b><span>min trains</span></div><div class="amx-trip__b"><h3>An open day at the museum</h3><p class="amx-trip__k">Normally 10 am to 2 pm, a train every half hour, rain or shine</p><p>The standard visit. Board at Industry Depot, ride up the Hill Block to the Upper Yard, look around the shop and the cars, and catch any later train back. Your ticket covers the round trip and both ends of the line.</p><p class="amx-trip__fare">Adults $15, ages 5 to 17 and seniors 65+ $10, age 4 and under free with no ticket.</p><div class="amx-trip__act">{ext(TK,"Tickets and booking","amx-btn amx-btn--go","tickets")}{al("open-days","Email me when 2027 dates post")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>2</b><span>museums</span></div><div class="amx-trip__b"><h3>Trains and Trolleys at Twilight</h3><p class="amx-trip__k">An evening shared with the New York Museum of Transportation</p><p>On these joint nights you get a train ride here, a trolley ride on the transportation museum&rsquo;s electric line, music and ice cream. It is the easiest way to see both museums in one outing.</p><div class="amx-trip__act">{al("twilight","Email me about Twilight nights")}{ext(EV,"Events calendar","amx-link","events")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>1</b><span>weekend</span></div><div class="amx-trip__b"><h3>Diesel Days</h3><p class="amx-trip__k">A weekend for the operating diesel roster</p><p>Started in 1998 to show off the running diesels, this is the weekend rail fans circle. More of the roster moves than on a normal open day, so it is the best time to see something other than your train&rsquo;s locomotive under power.</p><div class="amx-trip__act">{al("diesel-days","Email me about Diesel Days")}</div></div></li>
</ol>
<h3 class="amx-h3">Fares, from the museum&rsquo;s ticket page</h3>
<div class="amx-tbl"><table><caption class="rtt-sr">Rochester and Genesee Valley Railroad Museum fares, checked December 8, 2026</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Price</th><th scope="col">Notes</th></tr></thead><tbody>
<tr><th scope="row">Adults 18+</th><td>$15</td><td>Open days; some special events cost more</td></tr>
<tr><th scope="row">Youth 5 to 17, seniors 65+</th><td>$10</td><td>Same train, same round trip</td></tr>
<tr><th scope="row">Age 4 and under</th><td>Free</td><td>No ticket needed</td></tr>
<tr><th scope="row">Cab Pass upgrade</th><td>+$5</td><td>One round trip up front with the engineer; sold only at the ticket window that day, four per departure</td></tr>
<tr><th scope="row">Santa Train</th><td>$28</td><td>Per person; 4 and under free on a lap</td></tr>
</tbody></table></div>
<h3 class="amx-h3">Pick your car</h3>
<dl class="amx-roster">
<div><dt><b>Restored caboose</b><span>Enclosed, bench seats</span></dt><dd>The freight crew&rsquo;s home on the road, with bunks, a stove and an icebox in its working days. The conductor did paperwork here and the brakeman watched the train from the cupola. On cold days the stove may be lit. The steps up are steep and narrow, so skip it if anyone in your group has trouble with stairs.</dd></div>
<div><dt><b>Open-Air Car</b><span>Built on a 1944 Army flatcar</span></dt><dd>Volunteers built this car on top of a flatcar made for the U.S. Army in 1944. Long benches, a roof for shade, open sides for the sounds of the engine, and wide steps with handrails that are easier for anyone with mobility concerns.</dd></div>
</dl>
<p>Neither car has a restroom, but there are facilities at both ends of the ride. The museum strongly suggests buying ahead online. Track car rides, once part of a visit here, ended in 2010.</p></section>
<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="rgv-year-h"><h2 id="rgv-year-h">The Industry Depot year</h2>
<p>The museum posts its season a few dates at a time, and the best-known events come around every year. Older listings described a public season of select weekends from May or June through October, and more recently the museum has described opening monthly on special event days.</p>
<ul class="amx-cal" role="list"><li><b>Spring to fall</b><span>Open days with trains every half hour</span></li><li><b>Summer evenings</b><span>Trains and Trolleys at Twilight with the transportation museum</span></li><li><b>Diesel Days</b><span>The operating roster on show</span></li><li><b>December</b><span>Santa Trains to the North Pole</span></li></ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="amx-alert-h"><h3 id="amx-alert-h">Get the 2027 dates by email</h3><p>Santa seats were gone by early November this year. Tell us what you want to ride and we will write once when the museum posts it.</p>
<fieldset><legend class="rtt-sr">Events to hear about</legend><label><input type="checkbox" name="s" value="santa-2027" checked><span>Santa Trains 2027</span></label><label><input type="checkbox" name="s" value="open-days"><span>Open days</span></label><label><input type="checkbox" name="s" value="twilight"><span>Twilight trains and trolleys</span></label><label><input type="checkbox" name="s" value="diesel-days"><span>Diesel Days</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Email me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a family train site; the museum does not run this list. One click to leave. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>'''

kids='''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="rgv-kids-h"><h2 id="rgv-kids-h">Which visit for which kid</h2>
<ul class="amx-age" role="list"><li><b>Under 3</b><span>The Santa train. It lasts about an hour from cocoa to candy cane, and lap riders 4 and under are free.</span></li><li><b>3 to 7</b><span>An open day. Ride up in the Open-Air Car to hear the horn, then climb on the Fairmont track cars and peek inside a caboose.</span></li><li><b>8 and up</b><span>Diesel Days, or an open day with a $5 Cab Pass so they can ride in the locomotive with the engineer.</span></li></ul>
<p>The ride is the main event for small children, and it is short enough that nobody gets restless. Most of the museum is outdoors, so dress for the weather, and plan for about an hour and a half to two hours. Add the New York Museum of Transportation a mile away and you have most of a day.</p></section>'''

plan=f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="rgv-before-h"><h2 id="rgv-before-h">Know before you go</h2>
<div class="amx-depots"><div><h3>Industry Depot</h3><p>282 Rush Scottsville Road (Route 251), Rush, NY 14543, about 20 minutes south of downtown Rochester. From I-390 take exit 11, turn west on Route 251, keep straight through the blinking red light, and the museum and parking are on the right at the tracks, about half a mile on.</p>{ext("https://www.google.com/maps/search/?api=1&amp;query=282%20Rush%20Scottsville%20Road%2C%20Rush%2C%20NY%2014543","Directions")}</div><div><h3>Coming without a car</h3><p>The Amtrak station at 320 Central Avenue in Rochester, served by the Empire Service, Lake Shore Limited and Maple Leaf, is about 18 miles away. Greater Rochester International Airport is about 12 miles. From either, take a taxi or rideshare.</p>{ext("https://rochestertrainrides.com/directions/","The museum&rsquo;s directions page")}</div></div>
<ul class="amx-dos" role="list"><li><b>Check the calendar first.</b> The museum opens only on posted event days.</li><li><b>Buy ahead.</b> Advance tickets are strongly suggested, and Santa trains sell out.</li><li><b>Think about the steps.</b> Caboose stairs are steep; the Open-Air Car is the easy one to board.</li><li><b>Use the restroom before you board.</b> There is none on the train, only at each end.</li><li><b>Want a Cab Pass?</b> Get to the ticket window early; there are only four per train.</li><li><b>Calling ahead?</b> The depot line, (585) 533-1431, is not staffed all the time, and a callback can take a few days.</li></ul></section>
<section class="rtt-mp-sec amx" id="people" aria-labelledby="rgv-people-h"><h2 id="rgv-people-h">Volunteers since the first meeting</h2>
<p>From the ten founders in 1937 to the crews running Santa trains this December, the museum has been run by volunteers of every age and background. It is a nonprofit educational organization led by an elected board of officers and trustees. Volunteers laid the track, saved the depot, restore the cars and keep the diesels running. To join or become a member, use the volunteer page or the contact details on rgvrrm.org, call the depot, or write to R&amp;GV Railroad Museum, P.O. Box 23326, Rochester, NY 14692-3326.</p>
<p>{ext("https://rochestertrainrides.com/volunteer/","How to volunteer")}</p></section>'''

near=re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>',OLD).group(0)
rally=re.search(r'<section class="rtt-mp-sec rtt-mp-rally[\s\S]*?</section>',OLD).group(0)
more=re.search(r'<div class="rtt-route-more">[\s\S]*?</div>',OLD).group(0)
claim=re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>',OLD).group(0)

COVER='https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/v1791839259/Rally_Takes_The_Train_Page_2.png'
share=f'''<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="{COVER}" alt="" width="800" height="800" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Going with grandparents or friends?</h2><p>Send them the Santa train, the fares and the directions in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'''+''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{" target=\"_blank\" rel=\"noopener\"" if k not in ("sms","email") else ""} href="#">{l}</a>' for k,l in [("sms","Text"),("whatsapp","WhatsApp"),("facebook","Facebook"),("pinterest","Pinterest"),("email","Email"),("x","X"),("threads","Threads"),("bluesky","Bluesky"),("reddit","Reddit")])+'</div></div></aside>'

src='''<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>
<li><a href="https://rochestertrainrides.com/" target="_blank" rel="noopener">RochesterTrainRides.com: events, tickets, Santa trains, exhibits and directions<span class="rtt-sr"> (opens in a new tab)</span></a></li>
<li><a href="https://rgvrrm.org/" target="_blank" rel="noopener">Rochester &amp; Genesee Valley Railroad Museum official website<span class="rtt-sr"> (opens in a new tab)</span></a></li>
<li><a href="https://en.wikipedia.org/wiki/Rochester_%26_Genesee_Valley_Railroad_Museum" target="_blank" rel="noopener">Rochester &amp; Genesee Valley Railroad Museum on Wikipedia<span class="rtt-sr"> (opens in a new tab)</span></a></li></ul>
<p>Fares, hours, the Santa train schedule, the cars and the directions come from the museum&rsquo;s own pages, checked December 8, 2026. History comes from the museum and Wikipedia, first checked October 19, 2026.</p></details>'''

FAQ=[
("Does the Rochester &amp; Genesee Valley Railroad Museum have a Christmas train?","Yes. Santa Trains to the North Pole leave the 1909 Industry Depot at 3:00, 4:30, 6:00 and 7:30 pm on December 4, 5, 11 and 12, 2026, and every child meets Santa and Mrs. Claus. All 2026 trains are sold out. See <a href=\"/christmas-train-rides/new-york/santa-trains-to-the-north-pole-rush\">our Santa train page</a> or ask us to email you when 2027 tickets open."),
("How much is the Santa train in Rush, NY?","$28 per person, with hot chocolate and cookies at the depot, the caboose ride and a candy cane from Santa&rsquo;s elf. Children 4 and under ride free on a lap and do not need a ticket."),
("When is the Rochester &amp; Genesee Valley Railroad Museum open?","Only on the event days posted at RochesterTrainRides.com, usually 10 am to 2 pm with a train every 30 minutes, rain or shine. As of December 8, 2026 the 2027 season had not been posted."),
("How much does it cost to visit the Rochester &amp; Genesee Valley Railroad Museum?","Adults 18 and over are $15, ages 5 to 17 and seniors 65 and up are $10, and children 4 and under are free. Some special events cost more. A Cab Pass to ride in the locomotive is $5 extra at the ticket window."),
("Can you ride a train at the Rochester &amp; Genesee Valley Railroad Museum?","Yes. Every ticket includes a 1.5-mile round trip behind a vintage diesel from Industry Depot to the Upper Yard, in a restored caboose or the Open-Air Car. Track car rides were offered until 2010."),
("Is the train ride accessible?","The Open-Air Car was built with wide steps, handrails and smaller risers for riders with mobility concerns. Caboose steps are steep and narrow. There is no restroom on the train, but there are restrooms at both ends."),
("Where is the Rochester &amp; Genesee Valley Railroad Museum?","At 282 Rush Scottsville Road (Route 251) in Rush, NY 14543, in the hamlet of Industry, about 20 minutes south of downtown Rochester. Take exit 11 off I-390 and follow Route 251 west to the tracks."),
("What locomotives are at the museum?","Lehigh Valley 211, an Alco RS-3m, Eastman Kodak 6, Rochester and Genesee Valley 54, Nickel Plate Road 79, Bath and Hammondsport 5, U.S. Army 1843, two Livonia, Avon and Lakeville Alcos, three Rochester Gas and Electric GE switchers and a second Kodak unit. Two small industrial steam engines are not on display."),
("Does the museum have a Rochester Subway car?","Yes, car 60, the only surviving Rochester Subway car. It was donated to the Rochester Chapter in 1956 and came back to the museum in 1998 after years on loan and in storage."),
("When was the Rochester &amp; Genesee Valley Railroad Museum founded?","The museum dates to 1971, when the Rochester Chapter of the National Railway Historical Society bought the Industry depot for one dollar. The chapter itself was founded on February 4, 1937. The chapter ran the museum until 2011, when it became an independent nonprofit."),
("Is the museum connected to the New York Museum of Transportation?","Yes, by rail. The two lines were joined in 1993, and the museums share Trains and Trolleys at Twilight evenings with a train ride, a trolley ride, music and ice cream."),
("How long does a visit take?","Plan about an hour and a half to two hours for the ride, the Upper Yard and the depot. The Santa train takes about an hour. With the transportation museum added, allow most of a day."),
("Does the museum run fall foliage trains?","The museum owns seven 1941 Budd Empire State Express coaches that have carried fall foliage trips on the Ontario Midland and the Livonia, Avon and Lakeville. No foliage trip was listed when we checked; watch the events calendar."),
("How do I contact or volunteer at the museum?","Call the depot at (585) 533-1431, though it is not always staffed and replies can take a few days, or write to R&amp;GV Railroad Museum, P.O. Box 23326, Rochester, NY 14692-3326. Volunteer details are on RochesterTrainRides.com and rgvrrm.org."),
]
strip=lambda s: H.unescape(re.sub(r'<[^>]+>','',s))
faq=f'<h2 id="faq">Rochester &amp; Genesee Valley Railroad Museum: <em>{len(FAQ)} questions families ask</em></h2><div class="rtt-post__faq">'+''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i,(q,a) in enumerate(FAQ))+'</div>'
toc='<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'+''.join(f'<li><a href="#{a}">{b}</a></li>' for a,b in [("santa","Santa Trains to the North Pole"),("story","Ten railfans and a one-dollar depot"),("museum","What waits at each end of the line"),("ride","Three ways to ride, fares and cars"),("year","The Industry Depot year and alerts"),("kids","Which visit for which kid"),("before","Know before you go"),("people","Volunteers"),("nearby","Nearby train museums"),("rally","A train book for the drive"),("faq","Questions families ask")])+'</ol></nav>'

# ---------- structured data
ld=json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>',OLD).group(1))
DEP={"@type":"TrainStation","name":"Industry Depot","address":{"@type":"PostalAddress","streetAddress":"282 Rush Scottsville Road","addressLocality":"Rush","addressRegion":"NY","postalCode":"14543","addressCountry":"US"}}
trips_ld=[
 {"@type":"TouristTrip","@id":U+"#trip-santa","name":"Santa Trains to the North Pole","description":"About an hour: hot chocolate and cookies in the 1909 Industry Depot, a caboose ride to the North Pole, and a visit with Santa and Mrs. Claus. December 4, 5, 11 and 12, 2026, at 3:00, 4:30, 6:00 and 7:30 pm.","touristType":["Families with young children"],"itinerary":{"@type":"ItemList","itemListElement":[{"@type":"ListItem","position":1,"item":DEP}]},"offers":{"@type":"Offer","price":28,"priceCurrency":"USD","url":EB,"availability":"https://schema.org/SoldOut","validThrough":"2026-12-12"},"provider":{"@id":U+"#operator"}},
 {"@type":"TouristTrip","@id":U+"#trip-museum-line","name":"Museum train ride, Industry Depot to the Upper Yard","description":"A 1.5-mile round trip behind a vintage diesel in a restored caboose or the Open-Air Car, on posted event days, normally 10 am to 2 pm with trains every 30 minutes.","touristType":["Families","Rail fans"],"itinerary":{"@type":"ItemList","itemListElement":[{"@type":"ListItem","position":1,"item":DEP},{"@type":"ListItem","position":2,"item":{"@type":"Place","name":"Upper Yard"}}]},"offers":{"@type":"AggregateOffer","priceCurrency":"USD","lowPrice":0,"highPrice":15,"url":TK},"provider":{"@id":U+"#operator"}},
]
for n in ld['@graph']:
    t=n.get('@type'); ts=t if isinstance(t,list) else [t]
    if 'Museum' in ts:
        n['description']="Volunteer-run railroad museum at the restored 1909 Erie Railroad Industry Depot in Rush, New York, with New York State's largest collection of historic trains and operating vintage diesels, a 1.5-mile caboose and open-air car train ride, and Santa Trains to the North Pole in December."
        n['priceRange']="$10 to $28"; n['currenciesAccepted']="USD"; n['isAccessibleForFree']=False
        n['additionalProperty']=[{"@type":"PropertyValue","name":"Fares as posted, checked 2026-12-08","value":"Adults 18+ $15; youth 5 to 17 and seniors 65+ $10; age 4 and under free; Cab Pass upgrade $5; Santa Train $28 per person, 4 and under free on a lap"},{"@type":"PropertyValue","name":"Hours","value":"Open only on posted event days, normally 10:00 am to 2:00 pm with trains every 30 minutes, rain or shine"}]
        n['amenityFeature']=[{"@type":"LocationFeatureSpecification","name":x,"value":True} for x in ["Train rides","Open-air car with easier steps","Restrooms at both ends of the ride","Gift shop","Picnic tables at the Overlook","Free parking"]]
        n['makesOffer']=[{"@type":"Offer","itemOffered":{"@id":x["@id"]}} for x in trips_ld]
        n['foundingDate']="1971"
    if 'WebPage' in ts: n['dateModified']='2026-12-08'; n['lastReviewed']='2026-12-08'; n['description']="Santa Trains to the North Pole, fares, the caboose and open-air car ride, history from 1937, the diesel roster and visiting tips for the Rochester & Genesee Valley Railroad Museum in Rush, NY."
    if 'BlogPosting' in ts: n['dateModified']='2026-12-08'; n['keywords']="Rochester & Genesee Valley Railroad Museum, RGVRRM, Rochester train rides, Santa train Rochester NY, Santa Trains to the North Pole Rush, Industry Depot, train museum Rush NY, Diesel Days, Trains and Trolleys at Twilight"
    if 'FAQPage' in ts: n['mainEntity']=[{"@type":"Question","@id":f"{U}#faq-{i+1}","url":f"{U}#faq-{i+1}","name":strip(q),"answerCount":1,"acceptedAnswer":{"@type":"Answer","url":f"{U}#faq-{i+1}","text":strip(a)}} for i,(q,a) in enumerate(FAQ)]
ld['@graph']+=trips_ld
LD='<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False).replace('</','<\\/')+'</script>'
tail=OLD[OLD.index('<!-- rtt-crosslinks -->'):]   # Keep exploring block + its style, verbatim

CSS=open(AM+'style.css').read(); FONT=open(AM+'font.html').read()
JS=open(AM+'script.js').read()
REPL=[('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}','NAMES={"santa-2027":"Santa Trains to the North Pole 2027","open-days":"museum open days","twilight":"Trains and Trolleys at Twilight","diesel-days":"Diesel Days"}'),
 ('arkansas-and-missouri-railroad-springdale',SLUG),('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"','"Rochester & Genesee Valley Railroad Museum: Santa trains, caboose rides and fares in Rush, NY"'),
 ('museum:"arkansas-missouri"','museum:"rgv-rush"'),('item_id:"arkansas-missouri"','item_id:"rgv-rush"'),('city:"Springdale"','city:"Rush"'),('state:"Arkansas"','state:"New York"'),('b.set("city","Springdale")','b.set("city","Rush")'),
 ('"gate_version","amx-1"','"gate_version","rgv-rush-1"'),('"ride_id","ar-springdale"','"ride_id","ny-rush"'),('"railroad","Arkansas & Missouri Railroad"','"railroad","Rochester & Genesee Valley Railroad Museum"'),('b.set("town","Springdale")','b.set("town","Rush")'),('b.set("state","Arkansas")','b.set("state","New York")'),
 ('ride:"ar-springdale"','ride:"ny-rush"'),('"The trips, cars and fares for the A&M train: "','"The Santa train, fares and directions for the Rochester & Genesee Valley Railroad Museum: "'),('er.textContent="Pick at least one trip."','er.textContent="Pick at least one event."')]
for a,b in REPL:
    if a not in JS: print('MISSING JS',a[:60])
    JS=JS.replace(a,b)
assert 'Springdale' not in JS and 'Arkansas' not in JS, re.findall(r'.{30}(?:Springdale|Arkansas).{30}',JS)
NEW=(top+flip+'<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">'+toc+xmas+story+ride+kids+plan+near+rally+more+claim+share+src+faq
     +'<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-new-york"><span aria-hidden="true">&larr;</span> All train museums in New York</a></nav>\n</div>\n'+LD+FONT+CSS+JS+'\n'+tail)
open(D+'body.html','w').write(NEW)
vis=re.sub(r'<(script|style)\b[\s\S]*?</\1>','',NEW).replace('<!--','')
print('bytes',len(NEW),'bad',[w for w in ['—','–','!',' magical','Magical'] if w in vis])
