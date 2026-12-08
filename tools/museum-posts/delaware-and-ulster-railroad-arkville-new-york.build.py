# Delaware & Ulster Railroad (Arkville, NY), Dec 8 2026: A&M design system (amx).
# Order: Christmas status first, then history, then the Saturday ride / cars / season, then kids, before you go, Rally, nearby, share, FAQ.
# Keeps from the original: top panel (contact, socials, passport, share), flip book, Kelsey's Rally section, more links, claim box, nearby list, sources, xl crosslinks.
import re, json, html as H
W = '/home/claude/museum-work/delaware-and-ulster-railroad-arkville-new-york/'
SLUG = 'delaware-and-ulster-railroad-arkville-new-york'
PAGE = 'https://www.rallytakesthetrain.com/museums/' + SLUG
o = open(W + 'orig.html').read()
am = open('/home/claude/museum-work/ref/am.html').read()
NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
def ext(href, label, cls='amx-link'):
    return f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
FHB = 'https://fareharbor.com/embeds/book/delawareandulsterrailroad/?full-items=yes'

# ---------- top (original template, facts refreshed) ----------
fb_s = o.find('<!-- /rtt-post: flip book sits outside the article styles -->')
top = o[:fb_s]
top = top.replace('<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-', '<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top" id="rtt-mp-', 1)
def rep1(s, a, b):
    assert s.count(a) == 1, a[:80]
    return s.replace(a, b)
top = rep1(top, 'Updated October 19, 2026 &middot; 9 min read', 'Updated December 8, 2026 &middot; 12 min read')
top = rep1(top, 'Saturday train rides in summer 2026; check the website for current trains', 'Saturday rides July to October 2026; no Christmas train listed this year')
top = re.sub(r'<p class="rtt-post__lede">.*?</p>', '<p class="rtt-post__lede">The Delaware &amp; Ulster Railroad runs 45-minute Saturday rides from its Arkville depot along the East Branch of the Delaware, on track its own crews spent years rebuilding tie by tie; for December 2026 it has posted no Santa train, so this guide points you to the closest ones that are running.</p>', top, 1, re.S)
top = re.sub(r'<ul class="rtt-mp-hl" role="list">.*?</ul>', '<ul class="rtt-mp-hl" role="list"><li>Depot on Route 28 in Arkville</li><li>45-minute round trip toward Halcottsville</li><li>Open-air car or vintage coach</li><li>Rides since 1983, back in 2025</li><li>No 2026 Santa train posted</li></ul>', top, 1, re.S)
glance = ('<dl><dt>Hours</dt><dd>Four departures every Saturday from 10:30 am, July 4 through the end of October 2026. Nothing is on the booking calendar for December.</dd>'
          '<dt>Admission</dt><dd>Adults 13 to 64 $25, seniors 65 and up $20, kids 5 to 12 $15, veterans and military $15, ages 4 and under free</dd>'
          '<dt>Train rides</dt><dd>A 45-minute out-and-back ride west from Arkville toward Halcottsville, in a historic coach or an open-air car</dd>'
          '<dt>Best for</dt><dd>Young kids, leaf peepers and anyone who wants a short train ride in the western Catskills</dd></dl>')
top = re.sub(r'<dl><dt>Hours</dt>.*?</dl>', glance, top, 1, re.S)
top = rep1(top, 'Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.', 'Season and fares from durr.org, its FareHarbor booking page and a September 2026 newyorkupstate.com report, checked December 8, 2026.')
assert 'rtt-mu-pass' in top and 'rtt-hx-share' in top

fb_e = o.find('<div class="rtt-post rtt-mu-page rtt-mp">')
# RULE ZERO: flip book removed

toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
 '<li><a href="#christmas">Christmas trains near Arkville, 2026</a></li>'
 '<li><a href="#story">From Rondout to Roxbury</a></li>'
 '<li><a href="#ties">Ten thousand ties later</a></li>'
 '<li><a href="#trips">The Saturday ride toward Halcottsville</a></li>'
 '<li><a href="#cars">Coach, open car and charters</a></li>'
 '<li><a href="#year">The Arkville season and ticket alerts</a></li>'
 '<li><a href="#kids">Which ride for which kid</a></li>'
 '<li><a href="#before">Arkville station basics</a></li>'
  '<li><a href="#nearby">Rail history up and down Route 28</a></li>'
 '<li><a href="#faq">Questions before you ride</a></li></ol></nav>')

# ---------- 1. Christmas ----------
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="amx-xmas-h"><h2 id="amx-xmas-h">Is there a Christmas train in Arkville this year?</h2>
<p>Not so far. When we checked on December 8, 2026, the railroad&rsquo;s booking page offered only its Scenic Train Rides and a gift card, the ride calendar had no December dates, and the events page listed nothing for the holidays. In 2025, the first season back after the long shutdown, the railroad announced Santa&rsquo;s Silver Sleigh on Instagram, with Santa aboard from November 28. If it returns, it will show up on durr.org and the railroad&rsquo;s mailing list first, and we will tell you if you leave your email below.</p>
<div class="amx-show"><p><b>Santa&rsquo;s Silver Sleigh</b><span>Ran from the Arkville depot in past Decembers. Not on sale for 2026. Our ride page keeps its history and will change the day a date is posted.</span></p><a class="amx-btn" href="/christmas-train-rides/new-york/santas-silver-sleigh-in-the-catskills-arkville">Santa&rsquo;s Silver Sleigh guide</a></div>
<h3 class="amx-h3">Santa trains running within an hour or so of Arkville</h3>
<p>Both have a link to the old Ulster and Delaware. The Catskill Mountain Railroad uses another surviving piece of the same line at its Hudson River end, and the Cooperstown &amp; Charlotte Valley is the road the U&amp;D used to meet at West Davenport.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>30</b><span>Dec, last ride</span></div><div class="amx-trip__b"><h3>The Polar Express, Kingston</h3><p class="amx-trip__k">Catskill Mountain Railroad, November 13 to December 30, 2026</p><p>About an hour out and back from Westbrook Lane Station, at the Thruway end of the Route 28 drive: golden tickets, a read-along of the book, hot chocolate and cookies, and Santa with the first gift of Christmas. It runs right up to December 30, handy for the week after Christmas, and Ulster County and Kingston residents get a discount.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="/christmas-train-rides/new-york/polar-express-train-ride-kingston">See Kingston dates</a></div></div></li>
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>20</b><span>Dec, last ride</span></div><div class="amx-trip__b"><h3>Santa Claus Express, Milford</h3><p class="amx-trip__k">Cooperstown &amp; Charlotte Valley Railroad, weekends to December 20, 2026</p><p>The Leatherstocking Railway Historical Society runs it from the old Milford depot to Cooperstown and back, about two and a half hours, with Santa, Mrs. Claus and their helpers working the cars. Leave a small wrapped gift in the Reindeer Shack before you board and Santa hands it to your child on the train.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="/christmas-train-rides/new-york/santa-claus-express-milford">See Milford dates</a></div></div></li>
</ol>
<p class="amx-note">Delaware &amp; Ulster status from durr.org and its FareHarbor booking page, checked December 8, 2026. Kingston and Milford dates from our own ride pages, checked against those railroads in early December 2026. More choices: <a href="/christmas-train-rides/new-york">every Christmas train ride in New York</a>.</p></section>'''

# ---------- 2. History ----------
tl = [('1866', 'The Ulster and Delaware Railroad Company is founded, headquartered in Rondout on the Hudson. It sells itself as &ldquo;The Only All-Rail Route to the Catskill Mountains.&rdquo;'),
 ('1870s', 'Early in the decade the line first ties the Catskills to the rest of the world. At its longest it runs from Kingston Point through Ulster, Delaware, Schoharie and Otsego counties to Oneonta, with branches to Kaaterskill and Hunter in Greene County.'),
 ('1976', 'The last commercial freight runs through the Catskills. By then the worn track allowed less than 10 miles per hour between Kingston and Stamford, when trains could get through at all.'),
 ('1983', 'Backed by the A. Lindsay &amp; Olive B. O&rsquo;Connor Foundation, the Catskill Rail Committee buys the right of way and launches the &ldquo;Delaware &amp; Ulster Rail Ride&rdquo; in vintage cars from Arkville to Fleischmanns and Highmount. It quickly becomes the biggest single tourist draw in Delaware County.'),
 ('1986', 'The group incorporates as the Catskill Revitalization Corporation, a 501(c)(3) nonprofit. Over three decades it adds equipment and a second direction, west to Halcottsville and Roxbury, until almost 19 miles are active.'),
 ('2000s', 'Washouts and rotting ties end trips to Fleischmanns and Highmount early in the decade; only the Arkville to Roxbury run carries on.'),
 ('2020', 'Covid and badly needed track work stop the trains. Spot repairs toward Halcottsville turn into a full rebuild.'),
 ('2025', 'Trains move again, run by an outside Pennsylvania contractor east from Arkville toward Fleischmanns, for about 11,000 riders.'),
 ('2026', 'Longtime D&amp;U engineer Vic Stevens, now general manager, and the crew that rebuilt the track bring back the classic westward ride on July 4.')]
story = '''<section class="rtt-mp-sec amx" id="story" aria-labelledby="amx-story-h"><h2 id="amx-story-h">From Rondout to Roxbury</h2>
<p>The Delaware &amp; Ulster is what is left of a railroad that built its business on getting city people into the mountains. The old Ulster and Delaware was a small company with a big reputation: it carried summer crowds to elegant Catskill hotels, some of which it sponsored or built itself, and it promoted itself as the all-rail gateway to the resorts, boarding houses and villages between the Hudson Valley and Oneonta. The rest of the year it hauled milk and goods from Delaware County farms and creameries, plus coal, stone, ice and wood products.</p>
<figure class="amx-ph"><img src="https://cdn.filestackcontent.com/resize=width:800/29BrgpfSN2m0bEpbdJ3s" srcset="https://cdn.filestackcontent.com/resize=width:800/29BrgpfSN2m0bEpbdJ3s 800w, https://cdn.filestackcontent.com/resize=width:1600/29BrgpfSN2m0bEpbdJ3s 1600w" sizes="(min-width: 760px) 680px, 100vw" width="800" height="533" alt="A blue, gray and yellow Delaware and Ulster diesel locomotive, number 5017, on the tracks in the Catskills" loading="lazy" decoding="async"><figcaption>A D&amp;U diesel in the railroad&rsquo;s blue and yellow. <span>Photo: Delaware &amp; Ulster Railroad</span></figcaption></figure>
<p>It connected with six other railroads: the West Shore, the Wallkill and the O&amp;W in Kingston, the Delaware &amp; Northern right here in Arkville, the Cooperstown &amp; Charlotte Valley at West Davenport and the Delaware &amp; Hudson in Oneonta. Today a section from Highmount to Roxbury survives as the D&amp;U, owned by the Catskill Revitalization Corporation, while the Catskill Mountain Railroad runs on another piece of the same corridor near Kingston. They are separate operations.</p>
<ul class="amx-cal amx-cal--tl" role="list">''' + ''.join(f'<li><b>{y}</b><span>{t}</span></li>' for y, t in tl) + '''</ul>
<p>The nonprofit&rsquo;s stated purposes go beyond running a train: teaching people why the Catskill Mountain Branch mattered, providing recreation and park land, and helping commerce and tourism in the towns along the line. It also manages the 26-mile Catskill Scenic Trail, the rail trail on the old right of way from Roxbury to Bloomville.</p>
<h3 class="amx-h3" id="ties">Ten thousand ties later</h3>
<p>Most heritage railroads that go quiet for five years never come back. This one did, the slow way. By 2018 the railroad knew patching was no longer enough: the average tie between Arkville and Roxbury was 60 to 80 years old, and three major highway crossings within three miles of the station, installed in the 1990s, were wearing out. The plan, called the Highmount Project, was to rebuild 6.7 miles east toward the Ulster County line, about 7,000 ties, with a $462,300 matching grant from the state Department of Transportation.</p>
<p>Then 2020 emptied the line, and crews started on the especially bad track toward Halcottsville instead. One repair led to the next. By the end of 2023 almost 10,000 new ties were in between Arkville and Halcottsville, close to $2 million spent over four years on 5 miles of track. That year executive director Todd Pascarella hired back Vic Stevens, a longtime D&amp;U engineer who lives nearby, to lead the work. The state has since awarded another $795,000 to replace the Route 30 crossing by Hanah Country Club, the biggest single investment in the line in years.</p>
<figure class="amx-prof" aria-labelledby="amx-durr-c"><svg viewBox="0 0 720 170" role="img" aria-labelledby="amx-durr-t amx-durr-d"><title id="amx-durr-t">The Delaware and Ulster line from Highmount to Roxbury</title><desc id="amx-durr-d">A straight-line sketch. Highmount and Fleischmanns are east of Arkville, along the Bush Kill; Halcottsville and Roxbury are west, along the East Branch of the Delaware. The 2026 Saturday ride runs west from Arkville part of the way toward Halcottsville on the rebuilt track. The 2025 rides ran east toward Fleischmanns. Beyond Roxbury the old line is the Catskill Scenic Trail to Bloomville.</desc>
<path d="M40 86H680" stroke="#231c19" stroke-width="3" fill="none"/>
<path d="M40 86H300" stroke="#b8862a" stroke-width="9" fill="none" opacity=".55"/>
<path d="M300 86H470" stroke="#1f3326" stroke-width="9" fill="none"/>
<path d="M470 86H590" stroke="#231c19" stroke-width="3" stroke-dasharray="6 6" fill="none"/>
<path d="M590 86H680" stroke="#231c19" stroke-width="2" stroke-dasharray="2 5" fill="none"/>
<g class="amx-svg-dot"><circle cx="40" cy="86" r="6"/><circle cx="170" cy="86" r="6"/><circle cx="300" cy="86" r="9"/><circle cx="470" cy="86" r="6"/><circle cx="590" cy="86" r="6"/></g>
<g class="amx-svg-l"><text x="40" y="66" text-anchor="start">Highmount</text><text x="170" y="66" text-anchor="middle">Fleischmanns</text><text x="300" y="60" text-anchor="middle">Arkville depot</text><text x="470" y="66" text-anchor="middle">Halcottsville</text><text x="590" y="66" text-anchor="middle">Roxbury</text><text x="680" y="116" text-anchor="end">trail to Bloomville</text></g>
<g class="amx-svg-trip"><path d="M300 136H420" stroke="#8c1005" stroke-width="6"/><text x="306" y="158">2026 Saturday ride, west</text><path d="M170 136H300" stroke="#c99a2e" stroke-width="6"/><text x="176" y="128">2025 rides, east</text></g></svg>
<figcaption id="amx-durr-c">Not to scale. Solid green: rebuilt track the 2026 trains use. Gold: the eastern Highmount Project section. Dashed: track still waiting for crossings, drainage and ballast before trains can reach Halcottsville and Roxbury again.</figcaption></figure>
<p>The 2025 reopening ran east toward Fleischmanns under a contractor called Delaware &amp; Ulster Railroad LLC. People were glad to see a train move again, Pascarella wrote, but by year&rsquo;s end the railroad decided it would be better served by its own people, made Stevens general manager and built the crew from the men who had spent four years rebuilding the track. &ldquo;It is all worth it when you see the smiles on those faces,&rdquo; he said of the 2026 return.</p>
<div class="amx-show"><p><b>Help the D&amp;U keep going</b><span>Donations go straight to a railroad that is still rebuilding. You can also join its mailing list, apply to join the team, or simply buy a ticket, the most direct help of all.</span></p><a class="amx-btn" href="https://durr.org/donate/" target="_blank" rel="noopener">Donate to the D&amp;U<span class="rtt-sr"> (opens in a new tab)</span></a></div></section>'''

# ---------- 3. Booking ----------
trips = f'''<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="amx-trips-h"><h2 id="amx-trips-h">The Saturday ride toward Halcottsville</h2>
<p>There is one public trip on the 2026 timetable, and it is a gentle one. The train leaves the Arkville depot, heads west on the newly tied track beside the East Branch of the Delaware River, and comes back in about 45 minutes. It follows part of the route the D&amp;U ran every weekend in its busiest years, and the railroad says the ride will get slightly longer as track work continues.</p>
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>45</b><span>minutes</span></div><div class="amx-trip__b"><h3>Scenic Train Ride</h3><p class="amx-trip__k">Saturdays, four departures from 10:30 am, July 4 to late October</p><p>Pick a seat in a historic coach or out in the open-air car. The crew does not run a constant commentary; they let the river and the hills do the talking and will point things out if you ask, and printed trip guides are available. The railroad says riders see deer and bald eagles, and now and then a black bear. The fall Saturdays, when the valley turns color, are the busiest, and the railroad expected to add trains then.</p><p class="amx-trip__fare">Adults 13 to 64 $25, seniors 65 and up $20, kids 5 to 12 $15, veterans and military $15, ages 4 and under free.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{FHB}" target="_blank" rel="noopener" data-ke-skip data-no-rbo data-amx-book="scenic">Check open dates{NT}</a><button type="button" class="amx-btn" data-amx-alert="summer-2027">Email me when 2027 rides open</button></div></div></li>
</ol>
<figure class="amx-ph"><img src="https://cdn.filestackcontent.com/resize=width:800/AknIU0vTeSTzP3rj9oMd" srcset="https://cdn.filestackcontent.com/resize=width:800/AknIU0vTeSTzP3rj9oMd 800w, https://cdn.filestackcontent.com/resize=width:1600/AknIU0vTeSTzP3rj9oMd 1600w" sizes="(min-width: 760px) 680px, 100vw" width="800" height="599" alt="A short passenger train crossing far side of a wide pond in fall color, with a small stone waterfall in front" loading="lazy" decoding="async"><figcaption>A train beyond the millpond in fall, the busiest season for the Saturday ride. <span>Photo: Delaware &amp; Ulster Railroad</span></figcaption></figure>
<p class="amx-note">Departure times and ride length from the railroad&rsquo;s May 25, 2026 status report and FAQ; fares as newyorkupstate.com reported them on September 16, 2026, matching the $15 to $25 range on the railroad&rsquo;s FareHarbor page. Checked December 8, 2026, when no rides were on sale.</p></section>'''

cars = f'''<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="amx-cars-h"><h2 id="amx-cars-h">Coach, open car and charters</h2>
<p>The excursion train usually runs with open-air cars from spring through fall, and they are the riders&rsquo; favorite for the views. There is no air conditioning beyond the breeze, and there are no restrooms on the train, so everyone should use the ones at the station first.</p>
<figure class="amx-ph"><img src="https://cdn.filestackcontent.com/resize=width:800/8ln3O6drQ8uTxpOfaOpN" srcset="https://cdn.filestackcontent.com/resize=width:800/8ln3O6drQ8uTxpOfaOpN 800w, https://cdn.filestackcontent.com/resize=width:1600/8ln3O6drQ8uTxpOfaOpN 1600w" sizes="(min-width: 760px) 680px, 100vw" width="800" height="600" alt="Riders standing and sitting in a green open-air car behind a vintage coach, with summer trees behind them" loading="lazy" decoding="async"><figcaption>The open-air car, where most kids want to ride. <span>Photo: Delaware &amp; Ulster Railroad</span></figcaption></figure>
<div class="amx-tbl"><table><caption class="rtt-sr">Ways to ride the Delaware and Ulster</caption><thead><tr><th scope="col">Option</th><th scope="col">Group size</th><th scope="col">Adult fare</th><th scope="col">Child fare</th><th scope="col">Good to know</th></tr></thead><tbody>
<tr><th scope="row">Open-air car</th><td>Any</td><td>$25</td><td>$15</td><td>Leashed dogs may ride here at the owner&rsquo;s risk</td></tr>
<tr><th scope="row">Historic coach</th><td>Any</td><td>$25</td><td>$15</td><td>Shelter on a cool or damp Saturday</td></tr>
<tr><th scope="row">Group rate</th><td>20 or more</td><td>Discount</td><td>&middot;</td><td>Everyone at adult fare, reserved ahead as a group</td></tr>
<tr><th scope="row">Private charter</th><td>30 or more</td><td>Ask</td><td>&middot;</td><td>Special trains for weddings, schools, camps and retreats</td></tr>
</tbody></table></div>
<p>For charters the railroad has offered its classic 1940s streamliner, the Rip Van Winkle Flyer, and its charter page describes streamlined cars with air conditioning and restrooms, plus a red caboose that could carry a birthday party of up to 12 behind the excursion train. Those pages are older than the 2026 restart, so email the station to ask what is available now. Group arrivals by bus get barrier-free ramps and a high-level platform at Arkville, and there is parking for motor coaches.</p>
<p class="amx-note">From the railroad&rsquo;s FAQ and Charter A Train pages, read December 8, 2026.</p></section>'''

year = '''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="amx-year-h"><h2 id="amx-year-h">The Arkville season</h2>
<ul class="amx-cal" role="list"><li><b>July</b><span>Opening day was July 4 in 2026, then every Saturday</span></li><li><b>Fall</b><span>Foliage Saturdays through October, the busiest weeks</span></li><li><b>Nov to Dec</b><span>Santa&rsquo;s Silver Sleigh ran from November 28 in 2025; nothing listed for 2026</span></li><li><b>Winter</b><span>No trains; the crews keep working on the track</span></li><li><b>Anytime</b><span>Gift cards online, charters by request, donations</span></li></ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="amx-alert-h"><h3 id="amx-alert-h">Hear the day Arkville tickets go on sale</h3><p>Tick what you would ride. We watch the railroad&rsquo;s calendar and send one note when seats open.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend><label><input type="checkbox" name="s" value="santa" checked><span>A Santa train, if one is added</span></label><label><input type="checkbox" name="s" value="summer-2027"><span>Summer 2027 Saturday rides</span></label><label><input type="checkbox" name="s" value="fall-2027"><span>Fall foliage rides 2027</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the date</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">A free note from Rally Takes the Train; the railroad does not send it. One click unsubscribes. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>'''

# ---------- 4. Kids, before you go ----------
kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="amx-kids-h"><h2 id="amx-kids-h">Which ride for which kid</h2>
<p>With one 45-minute ride on the timetable, the question is less which trip than which seat. Small children usually love the open-air car, where they can hear the engine and feel the wind; a cold or drizzly morning is a good reason to sit in the coach.</p>
<ul class="amx-age" role="list"><li><b>4 and under</b><span>Ride free. Forty-five minutes is about right for a toddler&rsquo;s attention span.</span></li><li><b>5 to 12</b><span>$15. Give them the job of spotting eagles and deer along the river.</span></li><li><b>Teens</b><span>Adult fare. The rebuilt-track story makes this a good ride for kids into how things work.</span></li><li><b>Grandparents</b><span>Senior fare from 65, and no steps to climb at the Arkville platform.</span></li></ul>
<ul class="amx-dos" role="list"><li><b>Restrooms</b> are at the Arkville station only. Go before you board.</li><li><b>Boarding</b> at the Arkville depot needs no steps, which helps with strollers and wobbly walkers.</li><li><b>Rain or snow:</b> trains run on most rainy days and on early snowy ones; call the stationmaster at (845) 586-3877 if the weather looks wild.</li><li><b>Dogs:</b> service dogs ride on all trains. Other dogs are welcome in the open-air seating on a leash, at the owner&rsquo;s liability.</li><li><b>Food:</b> the railroad&rsquo;s Attractions page lists places nearby for lunch, a snack or a drink.</li><li><b>No smoking</b> on the trains, platforms or station grounds, under state law.</li></ul></section>'''

before = '''<section class="rtt-mp-sec amx" id="before" aria-labelledby="amx-before-h"><h2 id="amx-before-h">Arkville station basics</h2>
<div class="amx-depots"><div><h3>Arkville depot</h3><p>43510 State Highway 28, Arkville, NY 12406, the former Ulster &amp; Delaware freight station, about an hour west of Thruway Exit 19 at Kingston. Turn at the D&amp;U sign and drive over the tracks to the big parking area. General parking is on the lower field, a short walk away; a few spaces near the depot are kept for people with mobility needs.</p><a class="amx-link" href="https://www.google.com/maps/search/?api=1&amp;query=Delaware%20%26%20Ulster%20Railroad%2C%2043510%20State%20Highway%2028%2C%20Arkville%2C%20NY%2012406" target="_blank" rel="noopener">Directions to the depot<span class="rtt-sr"> (opens in a new tab)</span></a></div><div><h3>Reaching the railroad</h3><p>Stationmaster (845) 586-3877, email station@durr.org. For upcoming events the railroad also lists (800) 225-4132. Station hours are posted on durr.org, and some map listings put the depot in the Town of Shandaken, so use the full Route 28 address in your GPS.</p><a class="amx-link" href="mailto:station@durr.org">Email the station</a></div></div>
<ul class="amx-dos" role="list"><li><b>From New York City:</b> Thruway north to Exit 19, follow Route 28 west 43 miles; the D&amp;U is on your left as you reach the hamlet.</li><li><b>From Albany:</b> I-88 west to Exit 23, Route 30 south about 50 miles, then County Route 38 to Route 28 and left; the depot is on your right.</li><li><b>From Binghamton:</b> I-88 east to Exit 14 at Oneonta, then Route 28 about 47 miles through Delhi and Andes.</li><li><b>From Route 17:</b> Exit 94 at Roscoe, Route 206 toward Downsville, Route 30 around the reservoir, then Route 28 through Margaretville to Arkville.</li><li><b>Arrive 20 to 30 minutes early,</b> and book ahead: trains can sell out, and they leave on time.</li><li><b>Make a day of it:</b> the railroad points visitors to visitarkville.com and greatwesterncatskills.com for places to eat, stay and explore.</li></ul>
<div class="amx-follow"><p><b>Delaware &amp; Ulster Railroad</b><span>News of new dates usually reaches the mailing list and Facebook first.</span></p><div class="amx-share__b">''' + \
 ext('https://durr.org/', 'durr.org', 'amx-chip') + ext('http://eepurl.com/idOofX', 'Mailing list', 'amx-chip') + \
 ext('https://www.facebook.com/delawareandulsterrailroad', 'Facebook', 'amx-chip') + ext('https://www.instagram.com/delaware.and.ulster.railroad', 'Instagram', 'amx-chip') + \
 ext('https://www.catskillscenictrail.org/', 'Catskill Scenic Trail', 'amx-chip') + '</div></div></section>'

# ---------- Rally (Kelsey's words kept), nearby, more, claim, sources ----------
rs = o.find('<section class="rtt-mp-sec rtt-mp-rally rtt-rv" aria-labelledby="rally">'); re_ = o.find('<div class="rtt-route-more">')
rally = o[rs:re_].replace('<section class="rtt-mp-sec rtt-mp-rally rtt-rv" aria-labelledby="rally">', '<section class="rtt-mp-sec amx amx-rally rtt-mp-rally" id="rally-sec" aria-labelledby="rally">', 1)
ns = o.find('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">'); ne = o.find('</section>', ns) + 10
near = o[ns:ne]
more = o[re_:o.find('<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">')]
cs = o.find('<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">'); claim = o[cs:o.find('</div>', cs) + 6]
ss = o.find('<details class="rtt-post__box rtt-mu-src">'); se = o.find('</details>', ss) + 10
src = o[ss:se]
add = ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}<span class="rtt-sr"> (opens in a new tab)</span></a></li>' for u, t in [
 ('https://durr.org/rail-road-update/', 'Delaware &amp; Ulster Railroad status report, May 25, 2026'),
 ('https://durr.org/about/', 'Delaware &amp; Ulster Railroad: About and history of the railroad'),
 ('https://durr.org/about/crc-background/', 'Catskill Revitalization Corporation background'),
 ('https://durr.org/about/faq/', 'Delaware &amp; Ulster Railroad FAQ'),
 ('https://durr.org/contact/directions/', 'Delaware &amp; Ulster Railroad driving directions'),
 ('https://durr.org/trains/rip-van-winkle-flyer/', 'Delaware &amp; Ulster Railroad: Charter a Train'),
 (FHB.replace('&', '&amp;'), 'Delaware &amp; Ulster Railroad booking page on FareHarbor'),
 ('https://www.newyorkupstate.com/travel/2026/09/one-of-upstate-nys-favorite-fall-train-rides-is-back-after-a-7-year-hiatus.html', 'newyorkupstate.com: fall train ride returns, September 16, 2026'),
 ('https://www.instagram.com/p/DP9KUWEj2R7/', 'Delaware &amp; Ulster Railroad on Instagram: Santa&rsquo;s Silver Sleigh 2025')])
assert src.count('</ul>') == 1
src = src.replace('</ul>', add + '</ul>')
src = re.sub(r'Everything on this page comes from[^<]*', 'Trains, fares, policies and the railroad&rsquo;s recent history come from durr.org, its FareHarbor booking page and a September 2026 newyorkupstate.com report, checked December 8, 2026. Earlier history also from Wikipedia, first checked October 19, 2026.', src, 1)
assert 'December 8, 2026' in src

share = '''<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="https://cdn.filestackcontent.com/resize=width:800/rJgzxWTpTGq4ztcibpNz" alt="Delaware and Ulster coaches and an open car in the Arkville yard at sunset" width="800" height="598" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Going to the Catskills with someone?</h2><p>Send them the Arkville ride, the fares and this year&rsquo;s nearest Santa trains in one link.</p><p class="amx-note">Photo: Delaware &amp; Ulster Railroad</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + \
 ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{" target=\"_blank\" rel=\"noopener\"" if k not in ("sms","email") else ""} href="#">{l}</a>' for k, l in
   [('sms','Text'),('whatsapp','WhatsApp'),('facebook','Facebook'),('pinterest','Pinterest'),('email','Email'),('x','X'),('threads','Threads'),('bluesky','Bluesky'),('reddit','Reddit')]) + '</div></div></aside>'

# ---------- FAQ ----------
faq = [
 ('Does the Delaware &amp; Ulster Railroad have a Christmas train in 2026?', '<p>Not that it has listed. On December 8, 2026 its booking page showed only the Scenic Train Rides and gift cards, with no December dates, and the events page had no holiday trains. In 2025 it ran Santa&rsquo;s Silver Sleigh from November 28. The nearest Santa trains this year are the Polar Express in Kingston, through December 30, and the Santa Claus Express in Milford, through December 20.</p>'),
 ('What is the Delaware &amp; Ulster Railroad schedule?', '<p>In 2026 trains ran every Saturday from July 4 through the end of October, with four departures starting at 10:30 am, and the railroad expected to add trains in the busy fall weeks. Nothing is scheduled for winter. Check the Trains and Fares page at durr.org, or email station@durr.org, for 2027 dates.</p>'),
 ('How much are Delaware &amp; Ulster Railroad tickets?', '<p>For the 2026 Scenic Train Ride: $25 for ages 13 to 64, $20 for seniors 65 and up, $15 for kids 5 to 12, $15 for veterans and military, and free for children 4 and under. Groups of 20 or more paying adult fare get a discount when they reserve together.</p>'),
 ('How do I buy Delaware &amp; Ulster Railroad tickets?', '<p>Online, through the Buy Tickets button on durr.org, which opens the railroad&rsquo;s FareHarbor booking page. The railroad asks riders to book ahead so the train can leave on time and so you have a seat if it sells out. Gift cards are sold on the same page.</p>'),
 ('How long is the Delaware &amp; Ulster train ride?', '<p>About 45 minutes, out and back from Arkville. The 2026 trains run west toward Halcottsville on part of the D&amp;U&rsquo;s old weekend route, and the railroad says the ride will get a little longer as track work continues.</p>'),
 ('Where is the Delaware &amp; Ulster Railroad?', '<p>At its Arkville station, 43510 State Highway 28, Arkville, NY 12406, in the western Catskills, about an hour west of Thruway Exit 19 at Kingston. Some map listings place it in the Town of Shandaken, so use the full Route 28 address in your GPS.</p>'),
 ('Is the Delaware &amp; Ulster Railroad running again?', '<p>Yes. It stopped in 2020 for Covid and track repairs, came back in 2025 with trains run by an outside contractor east toward Fleischmanns, and in 2026 ran its own Saturday trains west toward Halcottsville from July 4 through October.</p>'),
 ('What is the phone number for the Delaware &amp; Ulster Railroad?', '<p>The stationmaster&rsquo;s number is (845) 586-3877, also written (845) 586-DURR, and the railroad lists (800) 225-4132 for upcoming events. Email station@durr.org is a reliable way to reach it when the station is quiet in the off-season.</p>'),
 ('What will I see on a Delaware &amp; Ulster ride?', '<p>The East Branch of the Delaware River and the Catskill hills around it, changing color in fall. The railroad says riders often see deer and bald eagles and occasionally a black bear. Rides are not narrated nonstop, but the crew will point things out and trip guides are available.</p>'),
 ('Is the Delaware &amp; Ulster Railroad good for kids?', '<p>Very. The ride is a manageable 45 minutes, children 4 and under ride free, boarding at Arkville needs no steps, and the open-air car lets kids hear and feel the train. Use the station restrooms before boarding, because there are none on the train.</p>'),
 ('Is there parking at the Delaware &amp; Ulster Railroad?', '<p>Yes, on the lower field beside the depot, a short walk to the station; drive over the tracks at the D&amp;U sign to reach it. A few spaces near the depot are kept for people with mobility needs, and there is room for motor coaches.</p>'),
 ('Is the Delaware &amp; Ulster Railroad wheelchair accessible?', '<p>Boarding at the Arkville depot needs no steps, and group pages describe barrier-free ramps and a high-level platform. Accessible parking spaces sit near the depot. Ask station@durr.org about wheelchair space aboard the car you plan to ride before you book.</p>'),
 ('Can I bring my dog on the Delaware &amp; Ulster Railroad?', '<p>Yes, in the open-air seating, on a leash and at the owner&rsquo;s liability. Service dogs are welcome on all trains.</p>'),
 ('Does the Delaware &amp; Ulster train have restrooms?', '<p>Not on the excursion train. There are restrooms at the Arkville station, so stop there before you board.</p>'),
 ('Does the Delaware &amp; Ulster train run in the rain?', '<p>On most rainy days and early snowy ones, yes. In stormy weather check durr.org or call the stationmaster at (845) 586-3877 for schedule changes.</p>'),
 ('Does the Delaware &amp; Ulster Railroad have a gift shop or museum?', '<p>The railroad&rsquo;s group pages describe a depot museum and gift shop area at Arkville and railroad equipment to look at in the yard. What is open varies on ride days, so ask station@durr.org if it matters for your visit.</p>'),
 ('Can I book a group or private trip on the Delaware &amp; Ulster?', '<p>Yes. Groups of 20 or more paying adult fare get a group discount with a reservation, and special trains can be chartered for groups of 30 or more, including weddings, school and camp trips and retreats. Email station@durr.org well ahead of your date.</p>'),
 ('Who owns the Delaware &amp; Ulster Railroad?', '<p>The Catskill Revitalization Corporation, a nonprofit formed from the Catskill Rail Committee that started the Delaware &amp; Ulster Rail Ride in 1983 and incorporated in 1986. It also manages the 26-mile Catskill Scenic Trail. Todd Pascarella is executive director and Vic Stevens is general manager of the railroad.</p>'),
 ('How can I support the Delaware &amp; Ulster Railroad?', '<p>Ride a train, donate through the Donate page on durr.org, join the mailing list, or apply on its Join the Team page. The railroad is still rebuilding its track, so every ticket and gift helps.</p>'),
 ('Is the Delaware &amp; Ulster Railroad connected to the Catskill Mountain Railroad?', '<p>Both run on surviving parts of the old Ulster and Delaware corridor, but they are separate operations. The Catskill Mountain Railroad is based in Kingston, about 28 miles away, while the Delaware &amp; Ulster runs from Arkville in the western Catskills.</p>'),
 ('What rail attractions are near the Delaware &amp; Ulster Railroad?', '<p>The Empire State Railway Museum in Phoenicia is about 10 miles away. The Catskill Mountain Railroad in Kingston is about 28 miles, the Trolley Museum of New York about 30 miles, and the Cooperstown and Charlotte Valley Railroad in Milford about 39 miles.</p>')]
N = len(faq)
faqh = (f'<h2 id="faq">Delaware &amp; Ulster Railroad: <em>{N} questions before you ride</em></h2><div class="rtt-post__faq">' +
        ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary>{a}</details>' for i, (q, a) in enumerate(faq)) + '</div>')
cr_s = o.find('<nav class="rtt-route-crumb"'); crumb = o[cr_s:o.find('</nav>', cr_s) + 6]

# ---------- JSON-LD ----------
ls = o.find('<script type="application/ld+json">'); le = o.find('</script>', ls)
g = json.loads(o[ls + len('<script type="application/ld+json">'):le].replace('<\\/', '</'))
def txt(h): return re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', h))).strip()
fares = [('Adult (13 to 64)', 25), ('Senior (65 and up)', 20), ('Child (5 to 12)', 15), ('Veteran or military', 15), ('Child (4 and under)', 0)]
for n in g['@graph']:
    t = n.get('@type')
    if t == 'FAQPage':
        n['mainEntity'] = [{"@type": "Question", "@id": f"{PAGE}#faq-{i+1}", "url": f"{PAGE}#faq-{i+1}", "name": txt(q), "answerCount": 1,
            "acceptedAnswer": {"@type": "Answer", "url": f"{PAGE}#faq-{i+1}", "text": txt(a)}} for i, (q, a) in enumerate(faq)]
    elif isinstance(t, list) and 'Museum' in t:
        n['description'] = ('Heritage railroad in Arkville, New York, on the surviving Highmount to Roxbury section of the old Ulster and Delaware Railroad. '
                            'Owned by the Catskill Revitalization Corporation, it runs 45-minute Saturday scenic rides west toward Halcottsville in summer and fall; '
                            'no Christmas train was listed for 2026.')
        n['priceRange'] = '$15 to $25'
        n['telephone'] = '+1-845-586-3877'
        n['isAccessibleForFree'] = False
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": f"Scenic Train Ride fare, {k}", "value": v, "unitCode": "USD"} for k, v in fares]
    elif t in ('WebPage', 'BlogPosting'):
        n['dateModified'] = '2026-12-08'
        if 'lastReviewed' in n: n['lastReviewed'] = '2026-12-08'
g['@graph'].append({"@type": "TouristTrip", "@id": PAGE + "#scenic-ride", "name": "Delaware & Ulster Railroad Scenic Train Ride",
  "description": "A 45-minute round trip from the Arkville depot west along the East Branch of the Delaware River toward Halcottsville, in a historic coach or an open-air car. Saturdays, July to October 2026.",
  "touristType": ["Families", "Rail enthusiasts", "Fall foliage visitors"],
  "provider": {"@id": PAGE + "#operator"},
  "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": {"@type": "Place", "name": "Arkville station", "address": "43510 State Highway 28, Arkville, NY 12406"}}, {"@type": "ListItem", "position": 2, "item": {"@type": "Place", "name": "Toward Halcottsville, NY"}}]},
  "offers": [{"@type": "Offer", "name": k, "price": v, "priceCurrency": "USD", "url": FHB, "validFrom": "2026-07-04", "availability": "https://schema.org/SoldOut"} for k, v in fares]})
assert not any(x.get('@type') == 'Event' for x in g['@graph'])
ld = '<script type="application/ld+json">' + json.dumps(g, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- CSS / JS from A&M ----------
cs_ = am.find('<link rel="preconnect" href="https://fonts.googleapis.com">'); ce = am.find('<script id="amx-js">')
amcss = am[cs_:ce]
js = am[ce:am.find('</script>', ce) + 9]
reps = [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
        'NAMES={"santa":"A Santa train in Arkville","summer-2027":"Summer 2027 Saturday rides","fall-2027":"Fall foliage rides 2027"}'),
 ('var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"',
  'var U="https://www.rallytakesthetrain.com/museums/delaware-and-ulster-railroad-arkville-new-york",T="Delaware & Ulster Railroad: the Saturday ride from Arkville and Christmas trains nearby"'),
 ('museum:"arkansas-missouri"', 'museum:"delaware-ulster"'), ('item_id:"arkansas-missouri"', 'item_id:"delaware-ulster"'),
 ('city:"Springdale"', 'city:"Arkville"'), ('b.set("city","Springdale")', 'b.set("city","Arkville")'),
 ('state:"Arkansas"', 'state:"New York"'), ('b.set("gate_version","amx-1")', 'b.set("gate_version","durr-amx-1")'),
 ('b.set("ride_id","ar-springdale")', 'b.set("ride_id","ny-arkville")'), ('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","Delaware & Ulster Railroad")'),
 ('b.set("town","Springdale")', 'b.set("town","Arkville")'), ('b.set("state","Arkansas")', 'b.set("state","New York")'),
 ('ride:"ar-springdale"', 'ride:"ny-arkville"'), ('encodeURIComponent("The trips, cars and fares for the A&M train: ")', 'encodeURIComponent("The Delaware & Ulster ride from Arkville and the Santa trains nearby: ")')]
for a, b in reps:
    assert js.count(a) >= 1, a; js = js.replace(a, b)
assert 'Springdale' not in js and 'arkansas' not in js.lower()
extra = '''<style id="durr-amx-extra">
.rtt-post.rtt-post .amx ul.amx-cal--tl>li{padding-right:18px!important}
.amx-follow{margin:22px 0 0;padding:18px 20px;border:2px solid var(--ink);background:var(--tint)}
.rtt-post.rtt-post .amx-follow>p{margin:0!important;font-size:15px;line-height:1.5}
.amx-follow>p>b{display:block;font:800 22px/1.1 "Archivo",sans-serif;font-stretch:72%}
.amx-follow .amx-share__b{margin-top:12px}
.rtt-post.rtt-post .amx-rally>h2{font-size:clamp(30px,4.8vw,42px)!important;line-height:1.02!important;margin:0 0 14px!important;padding-top:18px!important;border-top:6px solid var(--red)}
.rtt-post.rtt-post .amx-rally>h2 em{font-style:normal!important;color:var(--red)!important}
.amx-page .rtt-free{border-radius:3px;border:2px dashed var(--brass);background:#fffdf8}
.amx-page .rtt-free__btn,.amx-page .rtt-post__cta .rtt-post__btn{border-radius:3px!important;background:var(--red)!important;border-color:var(--red)!important;color:#fff!important}
.amx-page .rtt-post__cta{border-radius:3px;border:2px solid var(--ink)}
.amx-page .rtt-mp-claim{border-radius:3px!important;border:2px solid var(--ink)!important;background:var(--tint)!important}
.amx-page .rtt-route-more{border-top:6px solid var(--red)}
.rtt-post.rtt-post .amx-page>h2#faq,.rtt-post.rtt-post.amx-page>h2#faq{font-family:"Archivo","Nunito",sans-serif!important;font-stretch:72%!important;font-weight:800!important}
.rtt-post.rtt-post .amx .amx-h3[id]{scroll-margin-top:80px}
</style>'''

xs = o.find('<section class="rtt-xl"'); xl = o[o.rfind('<style', 0, xs):]
assert xl.count('<section class="rtt-xl"') == 1

A = '<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">'
body = (top + A + toc + xmas + story + trips + cars + year + kids + before + near + share + more + claim + src + faqh + crumb + ld + '</div>' + amcss + extra + js + '\n' + xl)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', '', body)
vis = re.sub(r'<!--[\s\S]*?-->', '', vis)
vis = H.unescape(re.sub(r'<[^>]+>', ' ', vis))
for bad in ['—', '–', '!', 'magical', 'Magical']:
    assert bad not in vis, (bad, vis[max(0, vis.find(bad)-80):vis.find(bad)+40])
open(W + 'body.html', 'w').write(body)
print('ok', len(body), 'faq', N, 'words', len(vis.split()))
