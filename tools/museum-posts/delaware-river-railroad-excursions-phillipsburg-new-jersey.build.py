# Delaware River Railroad Excursions (Phillipsburg, NJ), Dec 8 2026: A&M design system (amx), RULE ZERO + RULE ONE.
import re, json, html as H
W = '/home/claude/museum-work/delaware-river-railroad-excursions-phillipsburg-new-jersey/'
SLUG = 'delaware-river-railroad-excursions-phillipsburg-new-jersey'
PAGE = 'https://www.rallytakesthetrain.com/museums/' + SLUG
o = open(W + 'orig.html').read()
am = open('/home/claude/museum-work/ref/am.html').read()
NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
def ext(href, label, cls='amx-link'):
    return f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
IMG = 'https://877trainride.com/assets/img/'
TW = 'https://www.ticketweb.com/venue/delaware-river-railroad-excursions-polar-express-train-ride-phillipsburg-nj/419105?pl=delaware'
SITE = 'https://877trainride.com/'
def ph(src, w, h, alt, cap):
    return (f'<figure class="amx-ph"><img src="{IMG}{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: Delaware River Railroad Excursions</span></figcaption></figure>')
def rep1(s, a, b):
    assert s.count(a) == 1, a[:80]
    return s.replace(a, b)

# ---------- top (original panel kept, facts refreshed) ----------
fb_s = o.find('<!-- /rtt-post: flip book sits outside the article styles -->')
top = o[:fb_s]
top = rep1(top, '<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-', '<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top" id="rtt-mp-')
top = rep1(top, 'Updated October 19, 2026 &middot; 12 min read', 'Updated December 8, 2026 &middot; 14 min read')
top = rep1(top, 'Weekend trips May 2 to November 1, 2026; Polar Express in the holiday season', 'The Polar Express through December 20, 2026; river trains again in spring')
top = re.sub(r'<p class="rtt-post__lede">.*?</p>', '<p class="rtt-post__lede">Delaware River Railroad Excursions is the volunteer railroad of the New York, Susquehanna &amp; Western Technical &amp; Historical Society: Polar Express trains out of Lehigh Junction in Phillipsburg every December weekend through the 20th, and the rest of the year a river ride south to Riegelsville with a gem mine and a pumpkin patch along the way.</p>', top, count=1, flags=re.S)
top = re.sub(r'<ul class="rtt-mp-hl" role="list">.*?</ul>', '<ul class="rtt-mp-hl" role="list"><li>Polar Express to December 20</li><li>Boards at 38 Market Street</li><li>River Train to Riegelsville</li><li>Gem panning at Snyders Station</li><li>Volunteer-run since 1988</li></ul>', top, count=1, flags=re.S)
glance = ('<dl><dt>Hours</dt><dd>The Polar Express runs Fridays at 6 and 8 pm, Saturdays at 2, 4, 6 and 8 pm and Sundays at 2, 4 and 6 pm on its dates, last trains December 20, 2026. Regular trips ran Saturdays and Sundays at 10 am, noon, 2 and 4 pm, May 2 to November 1, 2026.</dd>'
          '<dt>Admission</dt><dd>Polar Express $48 adults, $38 children. Winery Train $45. River Train and fall trains around $20 adults and $14 to $15 children, with a $6 mine and $5 maze add-on</dd>'
          '<dt>Train rides</dt><dd>River Train to Riegelsville, Mine Train to Snyders Station, Warren County Winery Train, plus themed trains in season</dd>'
          '<dt>Seasonal events</dt><dd>The Polar Express, The Great Pumpkin Train, Day Out With Thomas, Dino Days, Easter Bunny Train, Corn Maze Train, Birthday Trains</dd>'
          '<dt>Plan for</dt><dd>About 90 minutes for the Polar Express; 2 hours for a river round trip, 3 to 4 with the mine stop</dd>'
          '<dt>Best for</dt><dd>Families with young kids</dd><dt>Best ages</dt><dd>Ages 2 to 12</dd>'
          '<dt>Parking</dt><dd>Pay Lot A by the ticket booth, pay Lot B by the free bridge, free Lot C on South Main Street; shuttles from B and C on Polar Express nights</dd></dl>')
top = re.sub(r'<dl><dt>Hours</dt>.*?</dl>', glance, top, count=1, flags=re.S)
top = rep1(top, 'Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.', 'Dates, times and fares from 877trainride.com, checked December 8, 2026. Fares can change at booking.')
assert 'rtt-mu-pass' in top and 'rtt-hx-share' in top

toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
 '<li><a href="#christmas">The Polar Express leaves Lehigh Junction</a></li>'
 '<li><a href="#story">A historical society with a railroad to run</a></li>'
 '<li><a href="#engines">From Lehigh coal to a Chinese-built Mikado</a></li>'
 '<li><a href="#trips">Four trains a weekend, three ways to spend the day</a></li>'
 '<li><a href="#cars">Add-ons, fares and the fine print</a></li>'
 '<li><a href="#year">The Phillipsburg year and ticket alerts</a></li>'
 '<li><a href="#kids">Matching the stop to the child</a></li>'
 '<li><a href="#before">Parking lots A, B and C</a></li>'
 '<li><a href="#nearby">Rail history around Phillipsburg</a></li>'
 '<li><a href="#faq">Questions riders ask</a></li></ol></nav>')

# ---------- 1. Christmas ----------
wk = [('Dec 11 to 13', '6, 8', '2, 4, 6, 8', '2, 4, 6', 'Second to last weekend'),
      ('Dec 18 to 20', '6, 8', '2, 4, 6, 8', '2, 4, 6', 'Final weekend of 2026')]
rows = ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td><td>{d}</td><td>{e}</td></tr>' for a, b, c, d, e in wk)
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="amx-xmas-h"><h2 id="amx-xmas-h">The Polar Express leaves Lehigh Junction</h2>
<p>Phillipsburg calls its train the Northeast&rsquo;s original Polar Express, and the society has run it here for more than 20 years. The decorated train pulls out of Lehigh Junction in the Historic Main Street district for a 90-minute round trip beside the Delaware while Liam Neeson&rsquo;s reading of Chris Van Allsburg&rsquo;s story plays through the cars. Conductors punch tickets, hot chocolate and cookies come down the aisle, and Santa walks through on the way back.</p>
<div class="amx-show"><p><b>Two weekends left in 2026</b><span>Adults $48, children $38, sold online only through TicketWeb. Several trains sold out weeks ago, so look at every time on your date before giving up.</span></p><a class="amx-btn amx-btn--go" href="{TW}" target="_blank" rel="noopener" data-ke-skip data-no-rbo data-amx-book="polar">Check Polar Express seats{NT}</a></div>
<div class="amx-tbl"><table><caption class="rtt-sr">Remaining Polar Express departures in Phillipsburg, December 2026</caption><thead><tr><th scope="col">Weekend</th><th scope="col">Friday, pm</th><th scope="col">Saturday, pm</th><th scope="col">Sunday, pm</th><th scope="col">Note</th></tr></thead><tbody>{rows}</tbody></table></div>
{ph('collection_04.jpg', 550, 650, 'Holiday lights strung along the side of the excursion train on a snowy evening beside the Delaware River', 'Lights along the cars on a snowy Polar Express night.')}
<p>Riders who have done it say the box office is a small booth, there is no station building, and on Polar Express nights a large white tent near the booth keeps people warm until boarding. Christmas pajamas are welcome on the train, each child gets a silver bell, there is a restroom aboard and portable toilets near the booth, and a food truck sets up on the lower level. Lot A is closed to parking on these nights; free shuttles run from Lots B and C, and the railroad asks special-event riders to allow 45 to 60 minutes to park and walk in.</p>
<div class="amx-show"><p><b>Our Phillipsburg Polar Express page</b><span>Every 2026 date and time on one page, with how this ride compares to the other licensed Polar Express in New Jersey.</span></p><a class="amx-btn" href="/christmas-train-rides/new-jersey/polar-express-train-ride-phillipsburg">See all dates</a></div>
<p class="amx-note">Dates, times, fares and the 90-minute length from 877trainride.com/polarexpress.htm; parking and arrival advice from its Parking and FAQ pages; checked December 8, 2026. Rider details from reviews the railroad publishes. Tickets went on sale July 1, 2026 at midnight. More choices: <a href="/blog/christmas-train-ride-new-jersey">every Christmas train ride in New Jersey</a>.</p></section>'''

# ---------- 2. History ----------
tl = [('1836', 'The Belvidere Delaware Railroad, the Bel-Del, is chartered on March 2 to build up the New Jersey bank of the Delaware from Trenton through Phillipsburg to Belvidere.'),
 ('1856', 'Built between 1850 and 1855, the line starts carrying Lehigh Valley coal trains in January, fed across the river bridge at Phillipsburg.'),
 ('1871', 'The Pennsylvania Railroad takes over operation as its Belvidere Division. Passenger trains are gone by 1960.'),
 ('1988', 'Longtime watchers of the Susquehanna railroad form the New York, Susquehanna &amp; Western Technical &amp; Historical Society in the fall.'),
 ('1995', 'The Black River Railroad System buys Conrail&rsquo;s Delaware Secondary and forms the Belvidere &amp; Delaware River Railway.'),
 ('2002', 'Phillipsburg partners with the railway to start excursions to Carpentersville.'),
 ('2004', 'The society, which joined in 2003 looking for a home for steam engine No. 142, brings it from Utica in April. On May 1 it pulls the first excursion train.'),
 ('2023', 'In May, after years of clearing brush south of Carpentersville, trains reach Riegelsville again, stopping at a replica Pennsylvania Railroad station on the old site.'),
 ('2026', 'The excursions&rsquo; 22nd year: more than 10 events and over 100,000 riders a year.')]
story = '''<section class="rtt-mp-sec amx" id="story" aria-labelledby="amx-story-h"><h2 id="amx-story-h">A historical society with a railroad to run</h2>
<p>The people in conductor caps here are not railroad employees. They belong to the New York Susquehanna &amp; Western Technical &amp; Historical Society, formed in the fall of 1988 by several longtime observers of the Susquehanna who thought somebody ought to save the story of that railroad, its ancestor companies and New Jersey railroading in general. The society grew past 500 members from 25 states, and at times has counted members in Canada, England, Germany and New Zealand. It is a New Jersey nonprofit educational corporation and a 501(c)(3), and it calls its trains a living museum of steam railroading.</p>
<p>What makes it unusual is the training. Members come from every line of work, mechanics, college professors and corporate executives among them, and the society says you can arrive knowing nothing about railroads and leave a train engineer. New volunteers start as car hosts and move up to trainman, conductor or fireman; the operations program is administered with partner Black River &amp; Western Railroad and runs to federal (FRA) rules, under general manager Chris Cotty. Many volunteers have gone on to railroad careers. Some of the crew have worked together for more than 30 years, and in season they end every Saturday with a barbecue in the picnic grove.</p>
<ul class="amx-cal amx-cal--tl" role="list">''' + ''.join(f'<li><b>{y}</b><span>{t}</span></li>' for y, t in tl) + '''</ul>
<p>The track itself is the old Bel-Del, as Phillipsburg&rsquo;s tourism office still calls it. Today it belongs to the Belvidere &amp; Delaware River Railway, a small freight line that also hauls for a lumberyard in Phillipsburg and a quarry in Carpentersville, so the excursion trains share their river with working freight. The society also runs the Maywood Station museum in Bergen County, which it holds up as its model of historical restoration.</p>
<p>The railroad has had a second career in film, which helps pay the bills for a nonprofit. Its trains appear in <i>The Cider House Rules</i>, in HBO&rsquo;s 2020 series <i>The Plot Against America</i>, in <i>Figs for Italo</i> and in <i>The Broken Ones</i>.</p>
<h3 class="amx-h3" id="engines">From Lehigh coal to a Chinese-built Mikado</h3>
<p>The star is New York Susquehanna &amp; Western No. 142, a Class SY 2-8-2 Mikado built in 1989 by the Tangshan works in China, which until 2000 was the last place in the world building steam locomotives for production. It was ordered for the Valley Railroad in Essex, Connecticut, as No. 1647, sold to the Susquehanna in late 1991 and renumbered. With its tender it weighs about 154 tons, including 13 tons of coal and 6,600 gallons of water, stands 14 feet 6 inches high and runs 75 feet 3 inches long, and it is hand-fired: someone shovels every ton of that coal.</p>
''' + ph('video_01.jpg', 1920, 800, 'Steam locomotive No. 142 pulling red coaches through yellow fall trees', 'No. 142 working through autumn woods.') + '''
<p>On many days a diesel does the work instead. The railroad&rsquo;s photos often show No. 811, a 1959 GP9 that came from the Nickel Plate Road, in black with yellow stripes. The coaches came from the Long Island Rail Road in the 1950s and have been restored by volunteers; there is no air conditioning, so summer riders rely on fans and open windows.</p>
<div class="amx-show"><p><b>Volunteer or join</b><span>Car host is the entry job and needs little training; steam and mechanical classes run through the year. Membership is handled through the society&rsquo;s own site.</span></p><a class="amx-btn" href="https://nyswths.wildapricot.org/" target="_blank" rel="noopener">Join the NYS&amp;W society<span class="rtt-sr"> (opens in a new tab)</span></a></div></section>'''

# ---------- strip sketch ----------
sketch = '''<figure class="amx-prof" aria-labelledby="amx-drre-c"><svg viewBox="0 0 720 180" role="img" aria-labelledby="amx-drre-t amx-drre-d"><title id="amx-drre-t">The line from Phillipsburg to Riegelsville</title><desc id="amx-drre-d">A straight-line sketch running south along the New Jersey bank of the Delaware River. Lehigh Junction in Phillipsburg, across from Easton, is the boarding point. About four miles south are the Carpentersville Lime Kilns with the pumpkin patch and Easter egg glade. Next is Snyders Station with the Susquehanna Mining Company and the corn maze. The line ends at the Riegelsville station, where the Roebling bridge crosses to Riegelsville, Pennsylvania.</desc>
<path d="M30 70H690" stroke="#8fb0c4" stroke-width="14" fill="none" opacity=".45"/>
<path d="M40 96H680" stroke="#231c19" stroke-width="3" fill="none"/>
<path d="M40 96H680" stroke="#1f3326" stroke-width="9" fill="none" opacity=".85"/>
<g class="amx-svg-dot"><circle cx="40" cy="96" r="9"/><circle cx="300" cy="96" r="6"/><circle cx="470" cy="96" r="6"/><circle cx="680" cy="96" r="7"/></g>
<g class="amx-svg-l"><text x="40" y="128" text-anchor="start">Lehigh Junction</text><text x="300" y="128" text-anchor="middle">Carpentersville kilns</text><text x="470" y="128" text-anchor="middle">Snyders Station</text><text x="680" y="128" text-anchor="end">Riegelsville</text><text x="360" y="62" text-anchor="middle">Delaware River</text></g>
<g class="amx-svg-trip"><text x="40" y="156">board here</text><text x="300" y="156" text-anchor="middle">pumpkins, Easter eggs</text><text x="470" y="156" text-anchor="middle">gem mine, maze</text><text x="680" y="156" text-anchor="end">bridge to PA</text></g></svg>
<figcaption id="amx-drre-c">Not to scale. Phillipsburg is at the north end, across the river from Easton, Pennsylvania; the trains run south and come back the same way.</figcaption></figure>'''

# ---------- 3. Booking ----------
trips = f'''<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="amx-trips-h"><h2 id="amx-trips-h">Four trains a weekend, three ways to spend the day</h2>
<p>From May to the start of November the railroad works like a little shuttle. Trains leave Phillipsburg at 10 am, noon, 2 pm and 4 pm on Saturdays and Sundays, every one makes the full trip, and you can step off at a stop and catch a later train home, because the next one is always two hours behind. Which ticket you buy decides where you spend those two hours.</p>
{sketch}
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>2</b><span>hours round trip</span></div><div class="amx-trip__b"><h3>The River Train to Riegelsville</h3><p class="amx-trip__k">Weekends, May 2 to November 1, 2026; 10 am, noon, 2 and 4 pm</p><p>The plain ride, and still the one the railroad calls its signature. The train runs south on the river bank to its restored station in Riegelsville, New Jersey. Get off if you like: the Roebling suspension bridge, opened April 18, 1904 after the Pumpkin Flood of October 10, 1903 swept the old wooden bridge away, starts about 200 feet from the platform and takes you on foot to Riegelsville, Pennsylvania. Hootz Bar &amp; Grille is next door to the station, and the Riegelsville Inn, built in 1838 by town founder Benjamin Riegel, is just over the bridge. The railroad suggests telling the restaurant which train you need to catch.</p><p class="amx-trip__fare">The railroad&rsquo;s River Train page lists $20 adults and $14 children; the exact fare shows at booking.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{SITE}rivertrain.htm" target="_blank" rel="noopener" data-amx-book="river">River Train details{NT}</a><button type="button" class="amx-btn" data-amx-alert="river-2027">Email me when 2027 trips open</button></div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>110</b><span>minutes at the mine</span></div><div class="amx-trip__b"><h3>The Mine Train to Snyders Station</h3><p class="amx-trip__k">The 10 am, noon and 2 pm trains only, same season</p><p>On the way back north the train drops you at the Susquehanna Mining Company, a placer mine, and the next northbound train collects you 1 hour and 50 minutes later. A short, tragic and funny tour of the &ldquo;ol&rsquo; Susquehanna Mine&rdquo; ends with one lucky rider pushing the plunger to blow the mine. Then everyone gets a bag of mining rough and a lesson at the sluice boxes, and keeps whatever turns up: amethyst, rubies, emeralds, crystals. Bigger bags (the 10-pound Mother Lode, the 20-pound Mega Strike), fossil bags and geodes to crack are sold at the mine store, and the picnic grove under giant pines has free checkers, tetherball, horseshoes and cornhole.</p><p class="amx-trip__fare">River Train ticket plus a $6 mine add-on, bought with your ticket or on site.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{SITE}mine.htm" target="_blank" rel="noopener" data-amx-book="mine">Mine Train details{NT}</a></div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>1</b><span>hour at the vineyard</span></div><div class="amx-trip__b"><h3>The Warren County Winery Train</h3><p class="amx-trip__k">Same weekends and departures; for grown-ups</p><p>At Riegelsville a free shuttle bus climbs the hill to Villa Milagro Vineyards, on a ridge above the Delaware and Musconetcong rivers, for a tour with the owners and a tasting with light hors d&rsquo;oeuvres. You may carry bottles home, and the only alcohol allowed on the train is wine bought there. On the way back you can hop off at the mine grove for a picnic and catch a later train; the last one heads north around 4:30 pm.</p><p class="amx-trip__fare">$45 per person. Gift certificates never expire.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{SITE}winery.htm" target="_blank" rel="noopener" data-amx-book="winery">Winery Train details{NT}</a></div></div></li>
</ol>
{ph('mine_mine2.jpg', 1667, 938, 'Children and parents panning for gems at long wooden sluice boxes under the trees at the mine stop', 'Panning at the Susquehanna Mining Company sluices.')}
<p class="amx-note">Trips, times, add-ons and fares from the River Train, Mine Train, Winery Train and FAQ pages at 877trainride.com, checked December 8, 2026. Bridge and inn history from the railroad&rsquo;s River Train page. The 2026 regular season has ended; tickets for 2027 are not on sale yet.</p></section>'''

cars = f'''<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="amx-cars-h"><h2 id="amx-cars-h">Add-ons, fares and the fine print</h2>
<div class="amx-tbl"><table><caption class="rtt-sr">Delaware River Railroad Excursions fares as posted on its pages</caption><thead><tr><th scope="col">Trip</th><th scope="col">Adult</th><th scope="col">Child</th><th scope="col">Add-on</th><th scope="col">Good to know</th></tr></thead><tbody>
<tr><th scope="row">The Polar Express</th><td>$48</td><td>$38</td><td>&middot;</td><td>90 minutes, sells out every year</td></tr>
<tr><th scope="row">River Train</th><td>$20</td><td>$14</td><td>&middot;</td><td>Walk-up seats usually exist except in October</td></tr>
<tr><th scope="row">Mine stop</th><td>&middot;</td><td>&middot;</td><td>$6</td><td>10 am, noon and 2 pm trains</td></tr>
<tr><th scope="row">Corn maze</th><td>&middot;</td><td>&middot;</td><td>$5</td><td>Late August through October</td></tr>
<tr><th scope="row">Great Pumpkin Train</th><td>$21</td><td>$15</td><td>&middot;</td><td>About; free pumpkin for each child</td></tr>
<tr><th scope="row">Winery Train</th><td>$45</td><td>$45</td><td>&middot;</td><td>Per person, tasting included</td></tr>
<tr><th scope="row">Easter Bunny Train</th><td>$20</td><td>$14</td><td>&middot;</td><td>Lap sitters 2 and under $4</td></tr>
</tbody></table></div>
<ul class="amx-dos" role="list"><li><b>Online only.</b> The railroad does not take card orders by phone. You get two emails, a receipt and a confirmation; show the confirmation at the ticket booth and collect paper tickets before boarding.</li><li><b>No refunds.</b> All sales are final, partial refunds are not given, and the railroad will try to rebook you on another date if seats exist.</li><li><b>Card declined but charged?</b> That is usually an address or security-code mismatch, and the pending charge drops off in two or three days; call between noon and 6 pm on weekdays rather than retrying.</li><li><b>No group rates</b> and no public discount code. Gift certificates are bought without a date and redeemed online later.</li><li><b>Late?</b> The 10 am train leaves at 10 am. If you miss it, the ticket agent may put you on the next one if there is room.</li></ul>
<p class="amx-note">From the railroad&rsquo;s FAQ and event pages, checked December 8, 2026. Pumpkin Train fares are given by the railroad as approximate base fares.</p></section>'''

year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="amx-year-h"><h2 id="amx-year-h">The Phillipsburg year</h2>
<ul class="amx-cal" role="list"><li><b>Mar to Apr</b><span>Easter Bunny Train to an egg-filled glade at the lime kilns; 2026 dates were March 28, 29 and April 4, 5</span></li><li><b>May to Oct</b><span>River, Mine and Winery trains every weekend, and Birthday Trains</span></li><li><b>August</b><span>Day Out With Thomas: the Let&rsquo;s Rock, Let&rsquo;s Roll tour ran August 7 to 9, 2026; Dino Days at the mine</span></li><li><b>Sep to Nov 1</b><span>Every train is The Great Pumpkin Train, with the corn maze from late August</span></li><li><b>Nov to Dec</b><span>The Polar Express, November 27 to December 20 in 2026</span></li></ul>
{ph('pumpkin_2.jpg', 1200, 840, 'A small girl in a blue jacket holding an orange pumpkin in front of hay bales and a red passenger coach', 'Picking a pumpkin beside the train in the Carpentersville glade.')}
<p>The fall patch sits in a glade in front of the Carpentersville Lime Kilns, which the railroad says are the oldest and largest lime kilns left in New Jersey, older than the Revolutionary War. Every train in the pumpkin season stops there on the way home and every child picks a free pumpkin; the same glade fills with candy eggs for the Easter Bunny Train. Thomas is not a one-off here: the railroad&rsquo;s gallery shows him at Lehigh Junction in earlier years, and in 2026 he came back for three days of 25-minute rides with Sir Topham Hatt, live music and lawn games, with strollers welcome at that event. Dino Days turn the mine stop into a dinosaur afternoon, with a show by field paleontologists Mike and Roberta Straka (a real Triceratops skull they dug up in 1996 comes along), ventriloquist Scot Wagstaff and his talking animals, fossil panning and three corn mazes. Birthday Trains, May through October, give a party of up to 20 its own car when possible, the mine tour and plunger for the birthday child, the picnic pavilion and a Mother Lode bag.</p>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="amx-alert-h"><h3 id="amx-alert-h">Hear when Phillipsburg puts seats on sale</h3><p>Pick the trains you care about. We check the railroad&rsquo;s pages and send one short email when tickets open.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend><label><input type="checkbox" name="s" value="polar-2027" checked><span>The Polar Express 2027</span></label><label><input type="checkbox" name="s" value="river-2027"><span>River and Mine trains 2027</span></label><label><input type="checkbox" name="s" value="thomas-2027"><span>Day Out With Thomas 2027</span></label><label><input type="checkbox" name="s" value="pumpkin-2027"><span>Great Pumpkin Train 2027</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, not by the railroad or the society. Unsubscribe with one click. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>'''

# ---------- 4. Kids, before you go ----------
kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="amx-kids-h"><h2 id="amx-kids-h">Matching the stop to the child</h2>
<p>The trip is the same rails every time; what changes is where you get off. A plain river ride suits a toddler who just wants to look at water. A child who needs something to do with their hands will remember the mine far longer than the train.</p>
<ul class="amx-age" role="list"><li><b>Under 3</b><span>The River Train or the Polar Express. Strollers cannot come aboard, so bring a carrier.</span></li><li><b>3 to 6</b><span>Mine Train: blowing the mine and a bag of gems is the whole story they will tell later.</span></li><li><b>7 to 12</b><span>Mine plus the corn maze in fall, or Dino Days for fossil fans.</span></li><li><b>Teens and up</b><span>Ask about steam days, or the volunteer program: car hosts start young-adult friendly.</span></li></ul>
<ul class="amx-dos" role="list"><li><b>Strollers</b> are not allowed on the train, and the ground at the boarding area is not stroller friendly. The Thomas event is the exception.</li><li><b>The hill:</b> it is a walk down from the ticket booth to the train. A golf cart can carry anyone who has trouble walking; ask the ticket agent or a trainman.</li><li><b>Food:</b> chips, cookies, candy, soda and water are sold in the gift or snack car when it runs, and a food vendor comes for Easter, Thomas and the Polar Express. Your own food is fine; alcohol is not.</li><li><b>Picnics:</b> there are groves at the station and at the mine. Picnic at the mine and you stay until the next train, about two hours.</li><li><b>Hot days:</b> the coaches have fans and windows, not air conditioning.</li><li><b>Gift car:</b> riders mention a gift shop car on the train where kids can buy train whistles.</li><li><b>Gem bag:</b> bring a zip bag for the stones the kids pan.</li></ul></section>'''

before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="amx-before-h"><h2 id="amx-before-h">Parking lots A, B and C</h2>
<div class="amx-depots"><div><h3>Ticket booth and boarding</h3><p>38 Market Street, Phillipsburg, NJ 08865, at Lehigh Junction in the Historic Main Street district, across the Delaware from Easton; some riders look for it by nearby Elizabeth Street. There is no station building: the small ticket booth sits in the far corner of Lot A, and the train waits down the hill. Arrive at least 30 minutes early on a regular day, 45 to 60 minutes on Polar Express and Thomas days.</p>{ext('https://goo.gl/maps/MZnVQSTFJt63qnjbA', 'Map to the ticket booth')}</div><div><h3>Where to park</h3><p>Lot A is the pay lot on Market Street by the booth and fills fast. Lot B, the biggest, is a pay lot off Union Square behind Jimmy&rsquo;s Hot Dog Stand by the free bridge, an 850-foot walk up the street. Lot C is the free transit lot on South Main Street across from Joe&rsquo;s Steak Shop. Meters on South Main cost $1 an hour. On Polar Express and Thomas days Lot A is closed and free shuttles run from B and C.</p>{ext(SITE + 'parking.htm', 'Railroad parking map')}</div></div>
<ul class="amx-dos" role="list"><li><b>Phone:</b> (877) 872-4674, which is where the website name 877trainride comes from. Email info@nyswths.org.</li><li><b>Kiosk broken?</b> If the pay kiosk is down and you tried to pay, the railroad says to park anyway; it tells the town.</li><li><b>Stay over:</b> the railroad points visitors to a hotel partner in Easton and lists restaurants in town on its site.</li><li><b>Rain:</b> trains run on their schedule; dress for the weather in open-window coaches.</li></ul>
<div class="amx-follow"><p><b>Delaware River Railroad Excursions</b><span>New dates appear first on the website, the email list and Facebook.</span></p><div class="amx-share__b">''' + \
 ext(SITE, '877trainride.com', 'amx-chip') + ext('https://visitor.r20.constantcontact.com/d.jsp?llr=huprzzbab&amp;p=oi&amp;m=huprzzbab&amp;sit=lzfjwc8bb&amp;f=ead115d8-4cba-4604-a73d-5f66e2bfcc27', 'Email list', 'amx-chip') + \
 ext('https://www.facebook.com/delawareriverrailroadexcursions', 'Facebook', 'amx-chip') + ext('https://www.instagram.com/delaware.river.railroad/', 'Instagram', 'amx-chip') + \
 ext('https://www.youtube.com/channel/UCFiC19mxDOVBFnlIny9nrjg', 'YouTube', 'amx-chip') + ext('http://maywoodstation.com/', 'Maywood Station', 'amx-chip') + '</div></div></section>'

# ---------- kept pieces ----------
re_ = o.find('<div class="rtt-route-more">')
ns = o.find('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">'); ne = o.find('</section>', ns) + 10
near = o[ns:ne]
more = o[re_:o.find('<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">')]
cs = o.find('<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">'); claim = o[cs:o.find('</div>', cs) + 6]
ss = o.find('<details class="rtt-post__box rtt-mu-src">'); se = o.find('</details>', ss) + 10
src = o[ss:se]
add = ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}<span class="rtt-sr"> (opens in a new tab)</span></a></li>' for u, t in [
 (SITE + 'polarexpress.htm', 'The Polar Express Train Ride, 2026 dates, times and fares'),
 (SITE + 'about.html', 'About the NYS&amp;W Technical &amp; Historical Society'),
 (SITE + 'faq.html', 'Delaware River Railroad Excursions FAQ'),
 (SITE + 'parking.htm', 'Parking lots and shuttles'),
 (SITE + 'rivertrain.htm', 'The River Train to Riegelsville'),
 (SITE + 'mine.htm', 'The Mine Train'), (SITE + 'winery.htm', 'The Warren County Winery Train'),
 (SITE + 'pumpkintrain.htm', 'The Great Pumpkin Train'), (SITE + 'thomas.htm', 'A Day Out With Thomas 2026'),
 (SITE + 'operations.html', 'Train operations and volunteer training'), (SITE + 'movies.html', 'The railroad in the movies'),
 ('https://en.wikipedia.org/wiki/Belvidere_and_Delaware_River_Railway', 'Wikipedia: Belvidere and Delaware River Railway'),
 ('https://en.wikipedia.org/wiki/Belvidere_Delaware_Railroad', 'Wikipedia: Belvidere Delaware Railroad')])
assert src.count('</ul>') == 1
src = src.replace('</ul>', add + '</ul>')
src = re.sub(r'Everything on this page comes from[^<]*', 'Trains, dates, fares and policies come from 877trainride.com and its trip pages, checked December 8, 2026. Line and locomotive history also from Wikipedia, checked the same day.', src, count=1)
assert 'December 8, 2026' in src

share = '''<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="https://877trainride.com/assets/img/pumpkin/7.jpg" alt="Red passenger coaches behind hay bales and orange pumpkins at the pumpkin patch stop" width="1667" height="938" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Planning Phillipsburg with family?</h2><p>One link with the Polar Express times, the mine stop and where to park.</p><p class="amx-note">Photo: Delaware River Railroad Excursions</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + \
 ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{" target=\"_blank\" rel=\"noopener\"" if k not in ("sms","email") else ""} href="#">{l}</a>' for k, l in
   [('sms','Text'),('whatsapp','WhatsApp'),('facebook','Facebook'),('pinterest','Pinterest'),('email','Email'),('x','X'),('threads','Threads'),('bluesky','Bluesky'),('reddit','Reddit')]) + '</div></div></aside>'

# ---------- FAQ ----------
faq = [
 ('Where do Delaware River Railroad Excursions trains leave from?', '<p>From Lehigh Junction at 38 Market Street, Phillipsburg, NJ 08865, in the Historic Main Street district across the river from Easton. There is no station building: you collect tickets at a small booth in the corner of the Market Street lot and walk down the hill to the train. On Polar Express nights a large white tent near the booth serves as a warming area.</p>'),
 ('When does the Polar Express run in Phillipsburg in 2026?', '<p>November 27, 28 and 29 and December 4 to 6, 11 to 13 and 18 to 20, 2026. Fridays at 6 and 8 pm, Saturdays at 2, 4, 6 and 8 pm, Sundays at 2, 4 and 6 pm. The round trip takes about 90 minutes.</p>'),
 ('How much are Polar Express tickets at Delaware River Railroad Excursions?', '<p>$48 for adults and $38 for children in 2026, with the railroad noting prices can change. Tickets are sold online through TicketWeb from the Polar Express page at 877trainride.com. They went on sale July 1 at midnight and many trains sell out.</p>'),
 ('What happens on the Phillipsburg Polar Express?', '<p>The decorated train runs along the Delaware while a reading of the book by Liam Neeson plays, conductors in costume punch tickets, hot chocolate and cookies are served, and Santa visits. Riders mention a silver bell for each child, music from the film and Christmas pajamas welcome on board.</p>'),
 ('Where do I park for the Polar Express in Phillipsburg?', '<p>In Lot B by the free bridge (the largest, paid) or free Lot C on South Main Street across from Joe&rsquo;s Steak Shop. Lot A by the booth is closed on Polar Express nights, and free shuttles run from B and C to the corner by Lot A. Allow 45 to 60 minutes to park and walk in.</p>'),
 ('What upcoming events does Delaware River Railroad Excursions run?', '<p>Through December 20, 2026, the Polar Express. In a typical year the calendar then picks up with the Easter Bunny Train in late March and April, weekend River, Mine and Winery trains from May to the start of November, Day Out With Thomas and Dino Days in summer, and The Great Pumpkin Train from mid September. 2027 dates are not posted yet.</p>'),
 ('Is there a Delaware River Railroad Excursions discount code?', '<p>The railroad does not publish one, and its FAQ says it has no group rates. Children pay less than adults on every trip except the Winery Train, and gift certificates, which never expire, are the usual way to give a ride as a present.</p>'),
 ('How do I get my Delaware River Railroad Excursions tickets?', '<p>Order online; the railroad does not take card orders by phone. Bring the order confirmation email to the ticket booth and the agent gives you paper tickets, which you must collect before boarding. For a regular River Train you can usually buy at the booth too, except in October.</p>'),
 ('Can I get a refund on Delaware River Railroad Excursions tickets?', '<p>No. All sales are final and partial refunds are not given. If you are sick or have a conflict, the railroad will try to move you to another date if seats are available.</p>'),
 ('What is the Susquehanna Mine at Delaware River Railroad Excursions?', '<p>The Susquehanna Mining Company at Snyders Station is the railroad&rsquo;s mine stop, a placer mine where you hear the mine&rsquo;s tragic and funny history, one rider pushes the plunger to blow the mine, and everyone pans a bag of rough for gems to keep. It is a $6 add-on on the 10 am, noon and 2 pm trains, and you stay 1 hour and 50 minutes until the next train.</p>'),
 ('Does Day Out With Thomas come to Phillipsburg?', '<p>Yes. In 2026 Thomas came to Lehigh Junction August 7, 8 and 9 for the Let&rsquo;s Rock, Let&rsquo;s Roll tour, with 25-minute rides behind a life-size Thomas, Sir Topham Hatt, music and games, 10 am to 5 pm. Watch 877trainride.com for 2027 dates.</p>'),
 ('How long is the Delaware River train ride?', '<p>The River Train to Riegelsville and back takes about 2 hours. Add the mine stop and you are out about 3 to 4 hours. The Polar Express is about 90 minutes and the Thomas ride about 25.</p>'),
 ('Is Delaware River Railroad Excursions a steam train?', '<p>Sometimes. Its steam engine is NYS&amp;W No. 142, a 2-8-2 built in China in 1989, which pulled the first excursion here on May 1, 2004. Many trips use a diesel such as No. 811, a 1959 GP9. Ask before you book if steam matters to you.</p>'),
 ('Can I bring a stroller on the train?', '<p>No, strollers block the aisles and vestibules and the ground is not stroller friendly, so bring a carrier. The Thomas event is the exception. A golf cart can take anyone who has trouble walking down the hill to the train.</p>'),
 ('Is there food on the train?', '<p>Snacks such as chips, cookies, candy, soda and water are sold in the gift or snack car when it runs, and a food vendor sets up for big events like the Polar Express. You may bring your own food and drinks, but no alcohol other than wine bought at the winery.</p>'),
 ('Who runs Delaware River Railroad Excursions?', '<p>The New York Susquehanna &amp; Western Technical &amp; Historical Society, a nonprofit formed in 1988 with more than 500 members. Volunteers crew the trains, trained to federal rules with partner Black River &amp; Western. The society also runs the Maywood Station museum.</p>'),
 ('Can I volunteer with Delaware River Railroad Excursions?', '<p>Yes, with or without railroad experience. Most people start as a car host and can work up to trainman, conductor, fireman or engineer, and there are classes in steam and locomotive maintenance through the year. Email info@nyswths.org.</p>'),
 ('Can I have a birthday party on the train?', '<p>Yes. Birthday Trains run May through October and include a private car when possible, up to 20 riders, the mine tour and gem panning, the plunger for the birthday child, use of the picnic area and a Mother Lode bag. Bring your own food and cake.</p>'),
 ('Where can I see Delaware River Railroad Excursions photos?', '<p>The railroad&rsquo;s website has a gallery with Polar Express night trains, the pumpkin train, steam and Thomas, and more on its Facebook, Instagram and YouTube pages. A few of the railroad&rsquo;s photos are on this page with credit.</p>'),
 ('What train museums are near Delaware River Railroad Excursions?', '<p>The Phillipsburg Railroad Historians Museum is in the same town. The Black River &amp; Western Railroad is about 25 miles away, the New Hope Railroad about 26 miles and the Lehigh Gorge Scenic Railway in Jim Thorpe, Pennsylvania about 31 miles.</p>')]
N = len(faq)
faqh = (f'<h2 id="faq">Delaware River Railroad Excursions: <em>{N} questions riders ask</em></h2><div class="rtt-post__faq">' +
        ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary>{a}</details>' for i, (q, a) in enumerate(faq)) + '</div>')
cr_s = o.find('<nav class="rtt-route-crumb"'); crumb = o[cr_s:o.find('</nav>', cr_s) + 6]

# ---------- JSON-LD ----------
ls = o.find('<script type="application/ld+json">'); le = o.find('</script>', ls)
g = json.loads(o[ls + len('<script type="application/ld+json">'):le].replace('<\\/', '</'))
def txt(h): return re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', h))).strip()
for n in g['@graph']:
    t = n.get('@type')
    if t == 'FAQPage':
        n['mainEntity'] = [{"@type": "Question", "@id": f"{PAGE}#faq-{i+1}", "url": f"{PAGE}#faq-{i+1}", "name": txt(q), "answerCount": 1,
            "acceptedAnswer": {"@type": "Answer", "url": f"{PAGE}#faq-{i+1}", "text": txt(a)}} for i, (q, a) in enumerate(faq)]
    elif isinstance(t, list) and 'Museum' in t:
        n['description'] = ('Volunteer-run heritage railroad of the New York Susquehanna & Western Technical & Historical Society, boarding at Lehigh Junction, 38 Market Street, Phillipsburg, New Jersey. '
                            'Runs the Polar Express in November and December, and River, Mine and Winery trains south to Riegelsville on weekends from May to early November.')
        n['priceRange'] = '$14 to $48'
        n['telephone'] = '+1-877-872-4674'
        n['isAccessibleForFree'] = False
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": k, "value": v, "unitCode": "USD"} for k, v in
            [('Polar Express adult fare', 48), ('Polar Express child fare', 38), ('River Train adult fare', 20), ('River Train child fare', 14), ('Winery Train fare', 45), ('Mine add-on', 6), ('Corn maze add-on', 5)]]
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Saturday", "https://schema.org/Sunday"], "opens": "10:00", "closes": "18:00", "validFrom": "2026-05-02", "validThrough": "2026-11-01"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": "https://schema.org/Friday", "opens": "18:00", "closes": "21:30", "validFrom": "2026-11-27", "validThrough": "2026-12-20"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": "https://schema.org/Saturday", "opens": "14:00", "closes": "21:30", "validFrom": "2026-11-27", "validThrough": "2026-12-20"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": "https://schema.org/Sunday", "opens": "14:00", "closes": "19:30", "validFrom": "2026-11-27", "validThrough": "2026-12-20"}]
    elif t in ('WebPage', 'BlogPosting'):
        n['dateModified'] = '2026-12-08'
        if 'lastReviewed' in n: n['lastReviewed'] = '2026-12-08'
op = next((n.get('@id') for n in g['@graph'] if isinstance(n.get('@type'), list) and 'Museum' in n['@type']), PAGE + '#museum')
board = {"@type": "Place", "name": "Lehigh Junction, Delaware River Railroad Excursions", "address": "38 Market Street, Phillipsburg, NJ 08865"}
g['@graph'] += [
 {"@type": "TouristTrip", "@id": PAGE + "#polar-express", "name": "The Polar Express Train Ride, Phillipsburg",
  "description": "A 90-minute round trip from Lehigh Junction along the Delaware River with the story read aloud, hot chocolate and cookies and a visit from Santa. November 27 to December 20, 2026.",
  "touristType": ["Families"], "provider": {"@id": op}, "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": board}]},
  "offers": [{"@type": "Offer", "name": k, "price": v, "priceCurrency": "USD", "url": TW, "validThrough": "2026-12-20"} for k, v in [('Adult', 48), ('Child', 38)]]},
 {"@type": "TouristTrip", "@id": PAGE + "#river-train", "name": "The River Train to Riegelsville",
  "description": "A two-hour round trip south along the Delaware River from Phillipsburg to Riegelsville, New Jersey, with optional stops at the Susquehanna Mining Company. Weekends, May 2 to November 1, 2026.",
  "touristType": ["Families", "Rail enthusiasts"], "provider": {"@id": op},
  "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": board}, {"@type": "ListItem", "position": 2, "item": {"@type": "Place", "name": "Snyders Station, Susquehanna Mining Company"}}, {"@type": "ListItem", "position": 3, "item": {"@type": "Place", "name": "Riegelsville station, Riegelsville, NJ"}}]},
  "offers": [{"@type": "Offer", "name": k, "price": v, "priceCurrency": "USD", "url": SITE + "rivertrain.htm", "availability": "https://schema.org/SoldOut"} for k, v in [('Adult', 20), ('Child', 14)]]},
 {"@type": "TouristTrip", "@id": PAGE + "#winery-train", "name": "The Warren County Winery Train",
  "description": "Train to Riegelsville, then a shuttle to Villa Milagro Vineyards for a tour and tasting. Weekends, May 2 to November 1, 2026.",
  "touristType": ["Adults"], "provider": {"@id": op},
  "offers": [{"@type": "Offer", "name": "Per person", "price": 45, "priceCurrency": "USD", "url": SITE + "winery.htm", "availability": "https://schema.org/SoldOut"}]}]
assert not any(x.get('@type') == 'Event' for x in g['@graph'])
ld = '<script type="application/ld+json">' + json.dumps(g, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- CSS / JS from A&M ----------
cs_ = am.find('<link rel="preconnect" href="https://fonts.googleapis.com">'); ce = am.find('<script id="amx-js">')
amcss = am[cs_:ce]
js = am[ce:am.find('</script>', ce) + 9]
reps = [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
        'NAMES={"polar-2027":"The Polar Express 2027, Phillipsburg","river-2027":"River and Mine trains 2027","thomas-2027":"Day Out With Thomas 2027","pumpkin-2027":"Great Pumpkin Train 2027"}'),
 ('var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"',
  'var U="https://www.rallytakesthetrain.com/museums/delaware-river-railroad-excursions-phillipsburg-new-jersey",T="Delaware River Railroad Excursions: Polar Express, the river train and the gem mine in Phillipsburg"'),
 ('museum:"arkansas-missouri"', 'museum:"delaware-river-excursions"'), ('item_id:"arkansas-missouri"', 'item_id:"delaware-river-excursions"'),
 ('city:"Springdale"', 'city:"Phillipsburg"'), ('b.set("city","Springdale")', 'b.set("city","Phillipsburg")'),
 ('state:"Arkansas"', 'state:"New Jersey"'), ('b.set("gate_version","amx-1")', 'b.set("gate_version","drre-amx-1")'),
 ('b.set("ride_id","ar-springdale")', 'b.set("ride_id","nj-phillipsburg")'), ('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","Delaware River Railroad Excursions")'),
 ('b.set("town","Springdale")', 'b.set("town","Phillipsburg")'), ('b.set("state","Arkansas")', 'b.set("state","New Jersey")'),
 ('ride:"ar-springdale"', 'ride:"nj-phillipsburg"'), ('encodeURIComponent("The trips, cars and fares for the A&M train: ")', 'encodeURIComponent("Polar Express times, the mine stop and parking for the Phillipsburg train: ")')]
for a, b in reps:
    assert js.count(a) >= 1, a; js = js.replace(a, b)
assert 'Springdale' not in js and 'arkansas' not in js.lower()
extra = '''<style id="drre-amx-extra">
.rtt-post.rtt-post .amx ul.amx-cal--tl>li{padding-right:18px!important}
.amx-follow{margin:22px 0 0;padding:18px 20px;border:2px solid var(--ink);background:var(--tint)}
.rtt-post.rtt-post .amx-follow>p{margin:0!important;font-size:15px;line-height:1.5}
.amx-follow>p>b{display:block;font:800 22px/1.1 "Archivo",sans-serif;font-stretch:72%}
.amx-follow .amx-share__b{margin-top:12px}
.amx-page .rtt-mp-claim{border-radius:3px!important;border:2px solid var(--ink)!important;background:var(--tint)!important}
.amx-page .rtt-route-more{border-top:6px solid var(--red)}
.rtt-post.rtt-post .amx-page>h2#faq,.rtt-post.rtt-post.amx-page>h2#faq{font-family:"Archivo","Nunito",sans-serif!important;font-stretch:72%!important;font-weight:800!important}
.rtt-post.rtt-post .amx .amx-h3[id]{scroll-margin-top:80px}
.rtt-post.rtt-post.amx-page .amx-ph img[width="550"]{max-width:360px!important;margin:0 auto;display:block}
</style>'''

xs = o.find('<section class="rtt-xl"'); xl = o[o.rfind('<style', 0, xs):]
assert xl.count('<section class="rtt-xl"') == 1

A = '<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">'
body = (top + A + toc + xmas + story + trips + cars + year + kids + before + near + share + more + claim + src + faqh + crumb + ld + '</div>' + amcss + extra + js + '\n' + xl)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'coloring-pages', 'amazon.com', 'barnesandnoble']:
    assert bad not in body.replace(ld, ''), bad
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', '', body)
vis = re.sub(r'<!--[\s\S]*?-->', '', vis)
vis = H.unescape(re.sub(r'<[^>]+>', ' ', vis))
for bad in ['—', '–', '!', 'magical', 'Magical']:
    assert bad not in vis, (bad, vis[max(0, vis.find(bad)-80):vis.find(bad)+40])
open(W + 'body.html', 'w').write(body)
print('ok', len(body), 'faq', N, 'words', len(vis.split()))
