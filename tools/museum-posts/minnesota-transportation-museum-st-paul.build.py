import json, re, html as H
SLUG='minnesota-transportation-museum-st-paul'
U='https://www.rallytakesthetrain.com/museums/'+SLUG
W='/home/claude/museum-work/'+SLUG+'/'
O=open(W+'orig.html').read()
AM=open(W+'am.html').read()
def between(s,a,b,start=0):
    i=s.index(a,start); j=s.index(b,i)+len(b); return s[i:j]
def one(s,old,new):
    assert s.count(old)==1,(s.count(old),old[:80]); return s.replace(old,new)
NT='<span class="rtt-sr"> (opens in a new tab)</span>'
FHQ='?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
def fh(item,label,k,cls='amx-btn amx-btn--go'):
    return f'<a class="{cls}" href="https://fareharbor.com/embeds/book/transportationmuseum/items/{item}/{FHQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{NT}</a>'
ext=lambda href,label,cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
al=lambda k,label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'
PH='https://trainride.org/wp-content/uploads/sites/7832/2025/05/'
def photo(f,alt,cap):
    return (f'<figure class="amx-ph"><img src="{PH}{f}?w=1400" width="1400" height="788" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: Minnesota Transportation Museum</span></figcaption></figure>')
SANTA_PAGE='/christmas-train-rides/minnesota/santas-train-shop-st-paul'

# ---------- pieces kept from the original ----------
badges=between(O,'<p class="rtt-mu-badges">','</p>')
hl=between(O,'<ul class="rtt-mp-hl"','</ul>')
glance=between(O,'<div class="rtt-route-facts rtt-mp-glance">','</dl>')
contact=between(O,'<div class="rtt-mp-contact" id="contact">','</div></div></div>')[:-len('</div></div>')]
prow=between(O,'<p class="rtt-mp-row">','</span></span></p>')
dm=between(O,'<div class="rtt-mp-dm">','</ol></div>')
only=between(O,'<aside class="rtt-mp-unique rtt-rv"','</aside>')
more=between(O,'<div class="rtt-route-more">','</ul></div>')
claim=between(O,'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">','</p></div>')
near=between(O,'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">','</section>')
XL=O[O.index('<!-- rtt-crosslinks -->'):]
crumb=between(O,'<nav class="rtt-mp-crumb"','</nav>')

# refresh dated facts
badges=one(badges,'Jackson Street Roundhouse open Wednesdays and Saturdays, 10 am to 4 pm','Roundhouse open Wednesdays and Saturdays, 10 am to 4 pm; Santa&rsquo;s Train Shop on December weekends')
glance=one(glance,'<dd>Tots and Trains, Pumpkin Express, Fall Colors Train, Monthly lecture series</dd>','<dd>Santa&rsquo;s Train Shop and a sensory friendly Santa day in December, Tots and Trains, Pumpkin Express, Fall Colors Train, Monthly lecture series</dd>')
glance=one(glance,'<dd>The museum has an accessibility page for the Jackson Street Roundhouse; check it or call before you go.</dd>',
 '<dd>The museum has an accessibility page for the Jackson Street Roundhouse. Exhibit areas and restrooms are wheelchair accessible and a free manual wheelchair is lent first come, first served; most historic cars and the caboose ride are not accessible.</dd>')
assert 'Santa&rsquo;s Train Shop' in glance
near=re.sub(r'(<h2 id="nearby">)[\s\S]*?(<ul class="rtt-mp-near")',r'''\1Other rail stops within a drive</h2><p>For a real line ride, the museum&rsquo;s own <a href="/museums/osceola-and-st-croix-valley-railway-minnesota">Osceola and St. Croix Valley Railway</a> boards in Wisconsin. Inside St. Paul, the <a href="/museums/twin-city-model-railroad-museum-st-paul-minnesota">Twin City Model Railroad Museum</a> sits roughly 4 miles off, and the <a href="/museums/minnesota-streetcar-museum-minneapolis">Minnesota Streetcar Museum</a>, spun off from MTM&rsquo;s trolley work, is about 11 miles away. Our <a href="/museums/train-museums-minnesota">Minnesota train museum map</a> has the rest.</p>\2''',near)
assert 'rtt-mp-near' in near and 'spun off' in near

# ---------- top ----------
pre=O[:O.index('<p class="rtt-mu-badges">')]
pre=one(pre,'Updated October 19, 2026 &middot; 13 min read','Updated December 8, 2026 &middot; 14 min read')
lede=('<p class="rtt-post__lede">Every Saturday a caboose rolls out behind the Jackson Street Roundhouse, the brick engine house James J. Hill&rsquo;s Great Northern built in St. Paul in 1907, '
      'and in December the same stalls fill with Santa, crafts and a Lego village for Santa&rsquo;s Train Shop.</p>')
top=pre+badges+lede+prow+'</div>\n'

# ---------- 1. Christmas ----------
xmas=f'''<section class="rtt-mp-sec amx amx-trips amx-xmas" id="christmas" aria-labelledby="mtx-xmas-h"><h2 id="mtx-xmas-h">Santa&rsquo;s Train Shop in the roundhouse</h2>
<p>December is the busiest month inside the old engine house. On four remaining weekend days the museum turns the roundhouse into Santa&rsquo;s Train Shop, and on the Monday after, it runs a quieter version for children who find crowds and noise hard. One ticket covers the whole day from 10 am to 4 pm, with a caboose ride at a time you pick when you book.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>4</b><span>days left</span></div><div class="amx-trip__b"><h3>Santa&rsquo;s Train Shop and Caboose Rides</h3><p class="amx-trip__k">Saturday and Sunday, December 12 and 13, and December 19 and 20, 2026</p><p>Kids climb aboard the North Pole Mail Train to sit with Santa for pictures, ride a Christmas caboose out back, make a holiday craft to take home, hunt for hidden surprises around the museum, hear a story and look over a Lego village built by local makers. You do not have to wait for your ride time to arrive; come at 10 and stay all day. Food is sold in a tent out the back door, down the ramp, which is also the way to the caboose and the restrooms.</p><p class="amx-trip__fare">Adults 16 and up $21.40, children 4 to 15 $12.84, family of four $58.85, infants 0 to 3 on a lap free. Ride slots run from 10:30 am to 3:30 pm, and the earliest Sunday ones are already gone.</p><div class="amx-trip__act">{fh(661363,"Pick a caboose time","santa")}<a class="amx-link" href="{SANTA_PAGE}">Our Santa&rsquo;s Train Shop guide</a></div></div></li>
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>21</b><span>Dec</span></div><div class="amx-trip__b"><h3>Santa&rsquo;s Sensory Friendly Train Shop</h3><p class="amx-trip__k">Monday, December 21, 2026, from noon to 4 pm</p><p>The same Santa, crafts and caboose ride with the lights and sound turned down, for guests of all ages and abilities who need a calmer visit. Families get unhurried time with Santa and warm drinks, and food is for sale in the museum.</p><p class="amx-trip__fare">Adults 16 and up $21.40, children 4 to 15 $12.84, toddlers 3 to 5 $10.70, family of four $58.85.</p><div class="amx-trip__act">{fh(678451,"Book the sensory day","sensory")}</div></div></li>
</ol>
<p class="amx-note">Dates, ride slots and fares from the museum&rsquo;s Santa pages and its FareHarbor calendar, checked December 8, 2026. December 5 and 6 have passed. Booked online and cannot make it? The confirmation email lets you move to another day, or call (651) 228-0263. The caboose is not wheelchair accessible. Our <a href="/blog/christmas-train-ride-minnesota">Minnesota Christmas train guide</a> lists every other Santa train in the state.</p></section>
'''

# ---------- 2. History ----------
story=f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="mtx-story-h"><h2 id="mtx-story-h">Where the Great Northern turned its engines</h2>
<p>Railroads have used this patch of St. Paul since the first line reached Minnesota in the 1860s. In 1907 the Great Northern Railway replaced an older engine house here with the Jackson Street Roundhouse, one of the last working roundhouses built by James J. Hill for his railroad. It is on the National Register of Historic Places, and the museum says the building had a direct part in the region&rsquo;s growth and in the push of the railroads west. It has never stopped doing its old job: locomotives still swing around on the turntable, and in winter the stalls go back to being a shop where volunteers are welding and grinding on museum equipment much as railroaders did a century ago.</p>
{photo("JSR-Exterior-with-Wagon-IMG_6368.jpeg","The brick Jackson Street Roundhouse with its Minnesota Transportation Museum sign and an old baggage wagon out front","The 1907 Jackson Street Roundhouse on Pennsylvania Avenue.")}
<p>The museum itself is older than its home here. It formed in 1962 with one aim, saving a streetcar that Twin City Rapid Transit had built and run. Many of the founders came from the Minnesota Railfans Association, which had been running rail outings since the 1940s. With car No. 1300 restored, the group took on the Minnehaha Depot, the 1875 Milwaukee Road station people call &ldquo;The Princess&rdquo; for its lacy trim. Finished in 1967, it was the museum&rsquo;s first building restoration, and MTM still operates it for the Minnesota Historical Society.</p>
<p>The collection spread over streetcars, buses and railroads for decades. In 2004 and 2005 the streetcar side became its own group, the Minnesota Streetcar Museum, and in 2019 the 1940s and 1950s buses went to a private owner. What remains is a railroad museum with two homes: the roundhouse in St. Paul and the Osceola and St. Croix Valley Railway across the river in Wisconsin, run together with the Historical Society of Osceola. Its stated mission is to tell how rail shaped life, work and culture in the Upper Midwest.</p></section>
'''
only2=only.replace('class="rtt-mp-unique rtt-rv"','class="rtt-mp-unique amx-only"')

roster=[("NP 328","4-6-0 Ten Wheeler, delivered 1907","Built by Alco&rsquo;s Rogers works for a railroad that went broke, then bought by the Northern Pacific for $14,500. Light enough for the flimsy St. Croix bridge on the Grantsburg branch, it pulled the last train to Taylors Falls on July 1, 1948, and retired in 1950. Saved for a Stillwater park, restored by MTM, it ran its first excursion in 1981 and pulled Osceola trains from 1992 to 1999. On display at Jackson Street now."),
 ("NP 2156","4-6-2 Pacific, built 1909","A Baldwin Q-3 that could cruise at 95 mph and once worked the North Coast Limited in Montana. It sat in Como Park until 1980. Kids of the 1960s and 1970s knew it as Casey Jones&rsquo;s engine from the TV show &ldquo;Lunch With Casey.&rdquo; It is being stabilized for a planned Steam Bay exhibit on how steam works."),
 ("NP 2153","4-6-2 Pacific, sister of 2156","Built for the North Coast Limited, shown for years in an East Grand Forks park, given to MTM in 2000 and trucked to Jackson Street in 2002. Cosmetically restored to its first look so it can stand beside 2156 in the Steam Bay."),
 ("GN 558","EMD SD7, donated 2017","An original-condition six-motor road switcher that Cargill gave the museum in November 2017."),
 ("BN 6327","EMD SDP40, built 1966","Built as Great Northern 325 for passenger trains from St. Paul to the Pacific Northwest; BNSF donated it in 2009."),
 ("BN 6234","EMD SD9","Donated by BNSF on September 12, 2003, and delivered to the roundhouse that October 16."),
 ("GP7","EMD road switcher, chosen 1997","When ridership grew in 1997 the museum went looking for an early GP to take over from switch engine NP 105, an SW1200."),
 ("And more","Cars and work equipment","Pullman coaches, Northern Pacific mail and baggage cars, an F7A freight engine under long-term restoration, a rare Brill car, the Rock Island business car &ldquo;Gritty Palace&rdquo; (a 2022 gift from Art Pew&rsquo;s family), the 200-ton Great Northern X1735 derrick crane, Northern Pacific No. 30 Russell snow plow, and cabooses Soo Line No. 31 and Great Northern X71.")]
museum=('<section class="rtt-mp-sec amx" id="museum" aria-labelledby="mtx-mus-h"><h2 id="mtx-mus-h">What&rsquo;s parked in the stalls</h2>'
 '<p>More than 50 vintage cars sit in and around the roundhouse, many open for children to walk through, alongside hands-on exhibits about rail and road transportation in Minnesota and the upper Midwest. Restoration happens in plain sight, behind-the-scenes tours show how a roundhouse works, schools and community groups can book field trips, and there is a Kids&rsquo; Zone and the Depot Store. Outside, the 115-foot turntable is among the last still in service in the country. An online collection guide is still being built; these are the engines the museum writes about itself.</p>'
 '<dl class="amx-roster">'+''.join(f'<div><dt><b>{a}</b><span>{b}</span></dt><dd>{c}</dd></div>' for a,b,c in roster)+'</dl>'
 '<p class="amx-note">None of the museum&rsquo;s three Northern Pacific steam engines still has its original tender; 2156 pulls one built by Alco in 1920. Engine histories from the museum&rsquo;s About page, read December 8, 2026.</p></section>\n')
dm2='<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at Jackson Street">'+dm+'</aside>\n'

# ---------- 3. Rides ----------
sketch='''<figure class="amx-prof" aria-labelledby="mtx-prof-c"><svg viewBox="0 0 720 230" role="img" aria-labelledby="mtx-prof-t mtx-prof-d"><title id="mtx-prof-t">The museum&rsquo;s two places to ride</title><desc id="mtx-prof-d">On the left, the Jackson Street Roundhouse in St. Paul with its turntable and a short half-mile loop out back for the Saturday caboose ride. On the right, across the St. Croix River in Wisconsin, the Osceola depot sits in the middle of a line that runs south to Marine on St. Croix and north to Dresser. The two sites are not joined by rail.</desc>
<circle cx="120" cy="120" r="46" fill="none" stroke="#231c19" stroke-width="3"/><g stroke="#231c19" stroke-width="2"><path d="M120 74v-30M156 92l22-20M84 92l-22-20M166 120h30"/></g><circle cx="120" cy="120" r="8" fill="#8c1005"/>
<path d="M196 120 C 230 120 240 170 200 180 C 170 188 150 176 150 166" fill="none" stroke="#c99a2e" stroke-width="6" stroke-linecap="round"/>
<path d="M330 30 C 345 80 335 150 350 210" fill="none" stroke="#7aa6b5" stroke-width="10" opacity=".55"/><text x="300" y="20" class="amx-svg-l" text-anchor="start">St. Croix River</text>
<path d="M430 196 C 480 170 520 130 560 112 S 640 70 690 44" fill="none" stroke="#231c19" stroke-width="3"/>
<path d="M430 196 C 480 170 520 130 560 112" fill="none" stroke="#8c1005" stroke-width="7" stroke-linecap="round" opacity=".85"/><path d="M560 112 C 600 92 640 70 690 44" fill="none" stroke="#1f3326" stroke-width="7" stroke-linecap="round" opacity=".75"/>
<g class="amx-svg-dot"><circle cx="430" cy="196" r="6"/><circle cx="560" cy="112" r="8"/><circle cx="690" cy="44" r="6"/></g>
<g class="amx-svg-l"><text x="110" y="214" text-anchor="middle">Jackson Street, St. Paul</text><text x="120" y="30" text-anchor="middle">115-foot turntable</text><text x="236" y="168" text-anchor="start">Caboose loop</text><text x="446" y="222" text-anchor="start">Marine on St. Croix</text><text x="572" y="132" text-anchor="start">Osceola depot</text><text x="690" y="30" text-anchor="end">Dresser</text></g>
<g class="amx-svg-trip"><text x="590" y="168">South: 90 min</text><text x="560" y="70">North: 50 min</text></g></svg>
<figcaption id="mtx-prof-c">A sketch, not to scale. Every Osceola trip comes back to Osceola; the two museum sites are a drive apart, not a train ride.</figcaption></figure>'''
rides=f'''<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="mtx-trips-h"><h2 id="mtx-trips-h">Two railroads, one museum</h2>
<p>People are sometimes surprised that the museum&rsquo;s longer trains do not leave St. Paul. The roundhouse gives a short ride in its backyard; the real line runs from a depot in Osceola, Wisconsin, and you drive there. Little children are usually happy with the first.</p>
{sketch}
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>15</b><span>minutes</span></div><div class="amx-trip__b"><h3>The Saturday caboose ride at Jackson Street</h3><p class="amx-trip__k">Every Saturday, all year, with your admission</p><p>About half a mile out and back behind the roundhouse, in any weather, with a heated caboose in winter. Trains leave at least every 30 minutes, so you can ride more than once. There is no ride on Wednesdays, when an admission ticket covers the exhibits only, and in December the Saturdays belong to Santa&rsquo;s Train Shop. There are no restrooms on this train.</p><p class="amx-trip__fare">Included in admission: adults $10.70, students 6 to 15 $8.56, ages 3 to 5 $5.35, under 3 free.</p><div class="amx-trip__act">{fh(630794,"Buy roundhouse admission","admission")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>90</b><span>minutes</span></div><div class="amx-trip__b"><h3>Osceola to Marine on St. Croix</h3><p class="amx-trip__k">Weekends and some Thursdays or Fridays, May to the third weekend of October</p><p>A 20-mile round trip south through the St. Croix River Valley and back. The train turns around above the village of Marine, which sits down a steep hill half a mile away, so nobody gets off. The same run carries the museum&rsquo;s themed trains: the Pizza Train with pies from local restaurants, a Wine Tasting train for ages 21 and up, and the Fall Colors Train in autumn.</p>{photo("325-in-Dresser-IMG_4600.jpeg","Orange and green Great Northern diesel 325 beside the small depot at Dresser, Wisconsin","Great Northern 325 at the Dresser depot on the Osceola line.")}<div class="amx-trip__act">{fh(630756,"See Marine excursion dates","marine")}{al("osceola","Alert me for the 2027 season")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>50</b><span>minutes</span></div><div class="amx-trip__b"><h3>Osceola to Dresser</h3><p class="amx-trip__k">The shorter run north, same season</p><p>A 10-mile round trip, and here you are encouraged to step off at Dresser for an ice cream and a look around, which is the whole idea of the Ice Cream Train. In October this is the route of the Pumpkin Express, which goes to a festival at Dresser.</p><div class="amx-trip__act">{fh(630784,"Ice Cream Train dates","ice-cream")}{al("pumpkin","Tell me when Pumpkin Express opens")}</div></div></li>
</ol>
<p class="amx-note">In 2026 the Fall Colors Train and Pumpkin Express started at $42.80, and fall seats sold out. Osceola trips are will call: give your name at the depot window and you get a boarding pass that is punched once you sit, a free souvenir. Small coolers are allowed, the train sells snacks, soft drinks, beer and wine, and concession car 265 has the one accessible restroom aboard. A lift reaches certain doors, but the gaps between cars are narrow and uneven. Season details from the museum&rsquo;s FAQ, checked December 8, 2026; see our <a href="/blog/halloween-train-ride-minnesota">Minnesota Halloween train guide</a> for more fall rides.</p></section>
'''

fares='''<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="mtx-cars-h"><h2 id="mtx-cars-h">What a day here costs</h2>
<p>The roundhouse prices tickets by age, and the family bundle covers two adults and two children. Fees are already in these figures.</p>
<div class="amx-tbl"><table><caption class="rtt-sr">Jackson Street Roundhouse ticket prices, December 2026</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Adults</th><th scope="col">Kids</th><th scope="col">Ages 3 to 5</th><th scope="col">Family of four, notes</th></tr></thead><tbody>
<tr><th scope="row">Roundhouse admission, Wed or Sat</th><td>$10.70</td><td>$8.56</td><td>$5.35</td><td>$37.45. Adults are 18 and up, kids 6 to 15, under 3 free</td></tr>
<tr><th scope="row">Santa&rsquo;s Train Shop</th><td>$21.40</td><td>$12.84</td><td>Lap</td><td>$58.85. Adults 16 and up, kids 4 to 15, 0 to 3 ride on a lap</td></tr>
<tr><th scope="row">Sensory friendly Santa day</th><td>$21.40</td><td>$12.84</td><td>$10.70</td><td>$58.85. Monday, December 21</td></tr>
</tbody></table></div>
<p>Tots and Trains mornings cost the same as admission, from $10.70. Two-hour birthday parties in the roundhouse start at $267.50 and are booked by phone; more than 25 guests costs extra, and pinatas and confetti are not allowed. Gift cards in any amount work for admission, rides and events. Museums for All tickets are sold only at the ticket window with an EBT card and photo ID.</p>
<p class="amx-note">Prices from the museum&rsquo;s admission and Santa pages and FareHarbor checkout, checked December 8, 2026. Sales are non-refundable, but you may pass tickets to someone else or reschedule by calling (651) 228-0263.</p></section>
'''

year='''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="mtx-year-h"><h2 id="mtx-year-h">Around the calendar at Jackson Street</h2>
<p>The roundhouse is open year round on Wednesdays and Saturdays, and the Osceola line runs in the warm months. Special days come and go on the museum&rsquo;s events page; these are the ones it has sold tickets for.</p>
<ul class="amx-cal" role="list"><li><b>Winter</b><span>Roundhouse open Wednesdays and Saturdays with the heated caboose; a Love Train around Valentine&rsquo;s Day and a Shamrock Express in March</span></li><li><b>Twice a month</b><span>Tots and Trains on the first and third Wednesday, 10 am to noon, ages 0 to 6</span></li><li><b>May to October</b><span>Osceola trains: Marine excursions, Ice Cream, Pizza and Wine Tasting trains</span></li><li><b>Fall</b><span>Fall Colors Train, Pumpkin Express, Oktoberfest and a Haunted Roundhouse</span></li><li><b>December</b><span>Santa&rsquo;s Train Shop weekends and the sensory friendly Santa day</span></li><li><b>Monthly</b><span>A lecture series at the roundhouse</span></li></ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="mtx-alert-h"><h3 id="mtx-alert-h">One email when the next season opens</h3><p>Santa tickets and fall trains are the ones that vanish. Tick what you would book and we will write when it goes on sale.</p>
<fieldset><legend class="rtt-sr">Seasons to hear about</legend><label><input type="checkbox" name="s" value="santa-2027" checked><span>Santa&rsquo;s Train Shop 2027</span></label><label><input type="checkbox" name="s" value="osceola"><span>Osceola summer trains</span></label><label><input type="checkbox" name="s" value="pumpkin"><span>Pumpkin Express</span></label><label><input type="checkbox" name="s" value="fall-colors"><span>Fall Colors Train</span></label><label><input type="checkbox" name="s" value="tots"><span>Tots and Trains</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Keep me posted</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">A free note from Rally Takes the Train, a family train guide; the museum does not send it. Leave the list in one click. <a href="/privacy">Our privacy page</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

kids='''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="mtx-kids-h"><h2 id="mtx-kids-h">Matching the visit to your youngest</h2>
<ul class="amx-age" role="list"><li><b>Under 4</b><span>A Tots and Trains Wednesday for stories and crafts, or a Saturday when the caboose loop is short and the next one is never far off.</span></li><li><b>4 to 8</b><span>Santa&rsquo;s Train Shop in December, or any Saturday to climb through the old cars and play conductor.</span></li><li><b>9 and up</b><span>The 90-minute Osceola run, or a behind-the-scenes tour to see the turntable and the shop at work.</span></li></ul>
<p>Children here go from car to car pretending to be passengers, engineers and conductors, and the Kids&rsquo; Zone is where the little ones burn off what energy is left. Families with a child who struggles with noise have the December 21 sensory day. Most families need two to three hours at the roundhouse; admission lasts all day, so a second caboose ride is easy.</p></section>
'''

before=f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="mtx-before-h"><h2 id="mtx-before-h">Getting to Pennsylvania Avenue</h2>
<div class="amx-depots"><div><h3>Jackson Street Roundhouse</h3><p>193 Pennsylvania Avenue East, St. Paul, MN 55130. The museum, the Saturday caboose ride, Tots and Trains, birthday parties and Santa&rsquo;s Train Shop. The museum posts no parking details, so call ahead for a group.</p>{ext("https://www.google.com/maps/search/?api=1&amp;query=193%20Pennsylvania%20Avenue%20East%2C%20St.%20Paul%2C%20MN%2055130","Directions")}</div><div><h3>Osceola depot</h3><p>114 Depot Rd, Osceola, Wisconsin. Every Osceola and St. Croix Valley Railway train, with plenty of parking beside and below the depot and accessible restrooms inside.</p>{ext("https://www.google.com/maps/search/?api=1&amp;query=114%20Depot%20Rd%2C%20Osceola%2C%20WI","Directions")}</div></div>
<ul class="amx-dos" role="list"><li><b>Tickets are will call.</b> Say your name at the window; nothing is mailed.</li><li><b>Saturday is ride day.</b> Wednesday tickets do not include the train.</li><li><b>Wheelchair users</b> can borrow a free manual chair at the window; exhibits and restrooms are accessible, but most historic cars and the caboose are not.</li><li><b>Museums for All</b> visitors buy at the window with an EBT card and photo ID; questions go to kaylak@trainride.org.</li><li><b>Bring a camera</b> for the turntable and the cars kids can walk through.</li><li><b>Food allergies on Osceola trains?</b> Riders who cannot eat the standard pizza may bring their own, but still need a ticket.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Hours and prices as the museum posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}</div></div></section>
'''

people=f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="mtx-people-h"><h2 id="mtx-people-h">The people with grease on their sleeves</h2>
<p>The museum likes to say its trains may run on diesel but the place runs on people. Volunteers, interns and trade students keep the locomotives going, greet visitors and staff the events, and nobody needs to know trains to start; call (651) 228-0263. Teens 14 to 17 can join as apprentice members and volunteer with a parent or guardian. Memberships start at $26.75, donations go toward restoring and upgrading cars, and the Depot Store sells railroad gifts.</p>
{photo("Gary-and-Wayne-IMG_4248.jpeg","Two museum volunteers in orange shirts beside a dark green Northern Pacific railway post office car","Volunteers beside a Northern Pacific mail car.")}</section>
'''

share='''<aside class="amx amx-share" aria-labelledby="mtx-share-h" data-ke-skip><img src="https://trainride.org/wp-content/uploads/sites/7832/2025/05/Nick-On-Board-IMG_7056.jpeg?w=800" alt="" width="800" height="450" loading="lazy" decoding="async"><div><h2 id="mtx-share-h">Going with cousins or a playgroup?</h2><p>Pass along the Santa dates, ticket prices and caboose details in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'''+''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms","email") else " target=\"_blank\" rel=\"noopener\""} href="#">{n}</a>' for k,n in [("sms","Text"),("whatsapp","WhatsApp"),("facebook","Facebook"),("pinterest","Pinterest"),("email","Email"),("x","X"),("threads","Threads"),("bluesky","Bluesky"),("reddit","Reddit")])+'</div></div></aside>'

src='<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'+''.join(f'<li><a href="{h}" target="_blank" rel="noopener">{t}{NT}</a></li>' for h,t in [
 ("https://trainride.org/","Minnesota Transportation Museum official website"),
 ("https://trainride.org/santas-train-shop/","Santa&rsquo;s Train Shop and Caboose Rides"),
 ("https://trainride.org/sensory-friendly-santa/","Santa&rsquo;s Sensory Friendly Train Shop"),
 ("https://trainride.org/collections/admission/","Museum admission"),
 ("https://trainride.org/about/","About us and locomotive histories"),
 ("https://trainride.org/faq/","Museum and railroad FAQ"),
 ("https://fareharbor.com/embeds/book/transportationmuseum/","Minnesota Transportation Museum on FareHarbor"),
 ("https://www.facebook.com/transportationmuseum","Minnesota Transportation Museum on Facebook"),
 ("https://www.instagram.com/mntrainride","Minnesota Transportation Museum on Instagram"),
 ("https://www.youtube.com/channel/UCE-LNNcbTwrJD0f0KLU13TA","Minnesota Transportation Museum on YouTube"),
 ("https://en.wikipedia.org/wiki/Minnesota_Transportation_Museum","Minnesota Transportation Museum on Wikipedia")])+'</ul><p>Dates, prices and policies from the museum&rsquo;s own pages and booking calendar, read December 8, 2026; older history also from Wikipedia.</p></details>'
assert 'wikipedia' in O.lower()

FAQ=[
("Where is the Minnesota Transportation Museum?","In the Jackson Street Roundhouse, 193 Pennsylvania Avenue East, St. Paul, MN 55130. That is where the exhibits, the Saturday caboose ride and Santa&rsquo;s Train Shop are. The museum&rsquo;s longer excursions leave from a different depot, 114 Depot Rd in Osceola, Wisconsin."),
("What are the Jackson Street Roundhouse hours?","Wednesdays and Saturdays, 10 am to 4 pm, all year. It is closed the rest of the week except for special events such as Santa&rsquo;s Train Shop, which also runs on December Sundays and one Monday."),
("How much are Minnesota Transportation Museum tickets?","Admission is $10.70 for adults 18 and up, $8.56 for ages 6 to 15, $5.35 for ages 3 to 5, and free under 3. A family of four bundle is $37.45. Santa&rsquo;s Train Shop costs more: $21.40 for adults, $12.84 for children 4 to 15, $58.85 for a family of four."),
("Is there a train ride at the Minnesota Transportation Museum?","Yes, on Saturdays. Admission includes a caboose ride of about half a mile and 15 minutes behind the roundhouse, rain, snow or shine, leaving at least every half hour. Wednesday tickets cover the museum only."),
("What is Santa&rsquo;s Train Shop?","The museum&rsquo;s Christmas event. On December 12, 13, 19 and 20, 2026, families get photos with Santa on the North Pole Mail Train, a Christmas caboose ride at a time picked when booking, crafts, story time, a scavenger hunt and a Lego village, with the museum open 10 am to 4 pm."),
("Is there a sensory friendly Santa in St. Paul?","Yes. The museum&rsquo;s Santa&rsquo;s Sensory Friendly Train Shop is Monday, December 21, 2026, from noon, with softer lighting and sound, a caboose ride, crafts and time with Santa. Tickets match the regular Santa event, plus a $10.70 toddler price for ages 3 to 5."),
("Is the Jackson Street Roundhouse the same as the Minnesota Transportation Museum?","The roundhouse is the building, and the museum is the nonprofit that owns the exhibits inside it. The same group runs the Osceola and St. Croix Valley Railway in Wisconsin and operates the Minnehaha Depot."),
("Can you ride a train from St. Paul to Osceola?","No. The two sites are not connected by rail. You drive to the Osceola depot for any Osceola and St. Croix Valley Railway trip, and every trip there returns to Osceola."),
("How long are the Osceola train rides?","The run south to Marine on St. Croix is about 20 miles round trip and 90 minutes, with no stop to get off. The run north to Dresser is about 10 miles and 50 minutes, and riders may step off at Dresser. Trains run from May through the third weekend of October."),
("When was the Jackson Street Roundhouse built?","In 1907, by James J. Hill&rsquo;s Great Northern Railway, replacing an older roundhouse on ground railroads had used since the 1860s. It is listed on the National Register of Historic Places."),
("Is the Minnesota Transportation Museum wheelchair accessible?","Exhibit areas and restrooms are, and a free manual wheelchair can be borrowed at the ticket window. Most historic cars and the caboose ride are not accessible. On the Osceola trains a lift reaches certain doors."),
("Is the museum good for toddlers?","Yes. Tots and Trains runs on the first and third Wednesday, 10 am to noon, for ages 0 to 6, and Saturdays add the short caboose ride. Children under 3 get in free."),
("Can I have a birthday party at the Jackson Street Roundhouse?","Yes. Two-hour parties start at $267.50 and are booked by phone at (651) 228-0263. Groups over 25 pay extra admissions, and you may decorate but not with pinatas or confetti."),
("Does the museum take part in Museums for All?","Yes. Museums for All tickets are sold only at the roundhouse ticket window; bring an EBT card and photo ID."),
]
strip=lambda s: H.unescape(re.sub(r'<[^>]+>','',s))
faq='<h2 id="faq">Minnesota Transportation Museum: <em>14 questions before you go</em></h2><div class="rtt-post__faq">'+''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i,(q,a) in enumerate(FAQ))+'</div>'

toc='<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'+''.join(f'<li><a href="#{a}">{b}</a></li>' for a,b in [("christmas","Santa&rsquo;s Train Shop"),("story","Where the Great Northern turned its engines"),("museum","What&rsquo;s parked in the stalls"),("trips","Two railroads, one museum"),("cars","What a day here costs"),("year","Around the calendar and ticket alerts"),("kids","Matching the visit to your youngest"),("before","Getting to Pennsylvania Avenue"),("people","Volunteers and members"),("nearby","Other rail stops"),("faq","Questions before you go")])+'</ol></nav>'

# ---------- structured data ----------
ld=json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>',O).group(1))
JSR={"@type":"Place","name":"Jackson Street Roundhouse","address":{"@type":"PostalAddress","streetAddress":"193 Pennsylvania Avenue East","addressLocality":"St. Paul","addressRegion":"MN","postalCode":"55130","addressCountry":"US"}}
OSC={"@type":"TrainStation","name":"Osceola depot","address":{"@type":"PostalAddress","streetAddress":"114 Depot Rd","addressLocality":"Osceola","addressRegion":"WI","addressCountry":"US"}}
FHU=lambda i: f"https://fareharbor.com/embeds/book/transportationmuseum/items/{i}/"
it=lambda *p: {"@type":"ItemList","itemListElement":[{"@type":"ListItem","position":i+1,"item":x} for i,x in enumerate(p)]}
trips=[
 {"@type":"TouristTrip","@id":U+"#trip-santa","name":"Santa's Train Shop and Caboose Rides","description":"All-day admission to the Jackson Street Roundhouse with photos with Santa on the North Pole Mail Train, a Christmas caboose ride, crafts, story time, a scavenger hunt and a Lego village. December 12, 13, 19 and 20, 2026, 10 am to 4 pm.","touristType":["Families with young children"],"itinerary":it(JSR),
  "offers":[{"@type":"Offer","name":n,"price":p,"priceCurrency":"USD","url":FHU(661363),"availability":"https://schema.org/InStock","validThrough":"2026-12-20"} for n,p in [("Adult 16+",21.40),("Child 4 to 15",12.84),("Family of 4 bundle",58.85)]],"provider":{"@id":U+"#operator"},"subjectOf":{"@type":"WebPage","url":"https://www.rallytakesthetrain.com"+SANTA_PAGE}},
 {"@type":"TouristTrip","@id":U+"#trip-sensory-santa","name":"Santa's Sensory Friendly Train Shop","description":"A calmer Santa day with adjusted lighting and sound, a caboose ride, crafts and time with Santa. Monday, December 21, 2026, from noon.","touristType":["Families","Sensory sensitive visitors"],"itinerary":it(JSR),
  "offers":{"@type":"AggregateOffer","priceCurrency":"USD","lowPrice":10.70,"highPrice":58.85,"url":FHU(678451)},"provider":{"@id":U+"#operator"}},
 {"@type":"TouristTrip","@id":U+"#trip-caboose","name":"Saturday caboose ride at Jackson Street","description":"A half-mile, 15-minute ride behind the roundhouse every Saturday, included with admission, in a heated caboose in winter.","itinerary":it(JSR),"offers":{"@type":"AggregateOffer","priceCurrency":"USD","lowPrice":0,"highPrice":37.45,"url":FHU(630794)},"provider":{"@id":U+"#operator"}},
 {"@type":"TouristTrip","@id":U+"#trip-marine","name":"Osceola to Marine on St. Croix excursion","description":"A 20-mile, 90-minute round trip from Osceola, Wisconsin, through the St. Croix River Valley, May to October.","itinerary":it(OSC,{"@type":"Place","name":"Marine on St. Croix, Minnesota"}),"provider":{"@id":U+"#operator"}},
 {"@type":"TouristTrip","@id":U+"#trip-dresser","name":"Osceola to Dresser train","description":"A 10-mile, 50-minute round trip from Osceola to Dresser, Wisconsin, used by the Ice Cream Train and the Pumpkin Express.","itinerary":it(OSC,{"@type":"Place","name":"Dresser, Wisconsin"}),"provider":{"@id":U+"#operator"}},
]
for n in ld['@graph']:
    t=n.get('@type'); ts=t if isinstance(t,list) else [t]
    if 'Museum' in ts:
        n['description']="The Minnesota Transportation Museum fills the 1907 Great Northern Jackson Street Roundhouse in St. Paul with more than 50 vintage rail cars, a working 115-foot turntable and Saturday caboose rides, and hosts Santa's Train Shop in December. It also runs the Osceola and St. Croix Valley Railway in Wisconsin."
        n['telephone']="+1-651-228-0263"; n['email']="office@trainride.org"; n['priceRange']="Free to $58.85"; n['currenciesAccepted']="USD"; n['isAccessibleForFree']=False
        n['openingHoursSpecification']=[{"@type":"OpeningHoursSpecification","dayOfWeek":["https://schema.org/Wednesday","https://schema.org/Saturday"],"opens":"10:00","closes":"16:00"},
          {"@type":"OpeningHoursSpecification","dayOfWeek":["https://schema.org/Saturday","https://schema.org/Sunday"],"opens":"10:00","closes":"16:00","validFrom":"2026-12-12","validThrough":"2026-12-20","description":"Santa's Train Shop weekends"}]
        n['additionalProperty']=[{"@type":"PropertyValue","name":k,"value":v} for k,v in [
          ("Admission","Adults 18+ $10.70, students 6 to 15 $8.56, ages 3 to 5 $5.35, under 3 free, family of four $37.45"),
          ("Santa's Train Shop 2026","December 12, 13, 19 and 20; adults 16+ $21.40, children 4 to 15 $12.84, family of four $58.85"),
          ("Train ride","15-minute, half-mile caboose ride on Saturdays, included with admission"),
          ("Roundhouse built","1907, Great Northern Railway; National Register of Historic Places"),
          ("Museum founded","1962"),("Time to plan","About 2 to 3 hours")]]
        n['amenityFeature']=[{"@type":"LocationFeatureSpecification","name":x,"value":True} for x in ["Working 115-foot turntable","Walk-through historic rail cars","Kids' Zone","Depot Store gift shop","Wheelchair accessible exhibit areas and restrooms","Heated caboose in winter"]]
        n['makesOffer']=[{"@type":"Offer","itemOffered":{"@id":x["@id"]}} for x in trips[:3]]
        n['image']=PH+"JSR-Exterior-with-Wagon-IMG_6368.jpeg"
    if 'Organization' in ts and n.get('@id','').endswith('#operator'):
        n['foundingDate']="1962"; n['alternateName']=["MTM","Jackson Street Roundhouse"]
    if 'WebPage' in ts:
        n['dateModified']='2026-12-08'; n['lastReviewed']='2026-12-08'
        n['speakable']={"@type":"SpeakableSpecification","cssSelector":[".rtt-post__lede","#christmas .amx-trip__k",".amx-tbl"]}
    if 'BlogPosting' in ts:
        n['dateModified']='2026-12-08'; n['keywords']="Minnesota Transportation Museum, Jackson Street Roundhouse, Santa's Train Shop St. Paul, St. Paul train museum, Minnesota Transportation Museum tickets, caboose ride, Osceola and St. Croix Valley Railway, sensory friendly Santa"
    if 'FAQPage' in ts:
        n['mainEntity']=[{"@type":"Question","@id":f"{U}#faq-{i+1}","url":f"{U}#faq-{i+1}","name":strip(q),"answerCount":1,"acceptedAnswer":{"@type":"Answer","url":f"{U}#faq-{i+1}","text":strip(a)}} for i,(q,a) in enumerate(FAQ)]
ld['@graph']+=trips
assert not any(n.get('@type')=='Event' for n in ld['@graph'])
LD='<script type="application/ld+json">'+json.dumps(ld,ensure_ascii=False).replace('</','<\\/')+'</script>'

# ---------- CSS / JS from A&M ----------
FONT=between(AM,'<link rel="preconnect" href="https://fonts.googleapis.com">','display=swap">')
CSS=between(AM,'<style id="amx-css">','</style>')
REP=between(AM,'<style id="amx-repair-css">','</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale','#rtt-mp-'+SLUG)
JS=between(AM,'<script id="amx-js">','</script>')
for a,b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
             'NAMES={"santa-2027":"Santa\'s Train Shop 2027","osceola":"Osceola summer trains","pumpkin":"Pumpkin Express","fall-colors":"Fall Colors Train","tots":"Tots and Trains"}'),
            ('arkansas-and-missouri-railroad-springdale',SLUG),
            ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"','"Minnesota Transportation Museum: Santa\'s Train Shop, caboose rides and tickets at the Jackson Street Roundhouse"'),
            ('"arkansas-missouri"','"mn-transportation-museum"'),('"amx-1"','"amx-mtm-1"'),('"ar-springdale"','"mn-st-paul"'),
            ('"Arkansas & Missouri Railroad"','"Minnesota Transportation Museum"'),('"Springdale"','"St. Paul"'),('"Arkansas"','"Minnesota"'),
            ('"The trips, cars and fares for the A&M train: "','"Santa dates, tickets and caboose rides at the Jackson Street Roundhouse: "')]:
    assert a in JS,(a[:40]); JS=JS.replace(a,b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()

NEW=(top+'<div class="rtt-post rtt-mu-page rtt-mp amx-page">'+toc+xmas+story+only2+museum+dm2+rides+fares+year+kids+before+people+near+share+'</div>\n'
     +'<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">'+more+claim+src+faq
     +'<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-minnesota"><span aria-hidden="true">&larr;</span> All train museums in Minnesota</a></nav>\n</div>\n'
     +LD+'\n'+FONT+CSS+JS+REP+'\n'+XL)
open(W+'body.html','w').write(NEW)
txt=H.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>',' ',NEW)))
print('words',len(txt.split()),'bytes',len(NEW))
print('bad',[w for w in ['—','–','!','magical','Magical',' - '] if w in txt])
print('banned blocks',[k for k in ['rtt-s1','rtt-mp-rally','coloring','amazon.com','Buy on Amazon'] if k in NEW])
