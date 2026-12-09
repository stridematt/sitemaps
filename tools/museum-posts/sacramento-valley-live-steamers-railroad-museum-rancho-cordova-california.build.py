# Sacramento Valley Live Steamers: Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Museum Verified, kids mode, own coloring book: the top block (crumb, kids toggle, Rally's Train Explorer, meta,
# lede, certificate, glance, contact, coloring book button) is kept verbatim except the book promos and dated lines.
# Video and photo gallery lifted whole. Flip book, Bring Rally along and generic coloring pages dropped.
import json, re, html as H
SLUG = 'sacramento-valley-live-steamers-railroad-museum-rancho-cordova-california'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
O = open(W + 'orig.html').read()
AM = open('/tmp/am_repair.html').read()
AMB = open(W + 'am.html').read()

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]
def one(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:80]); return s.replace(old, new)

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
FHQ = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FH = lambda pk: f'https://fareharbor.com/embeds/book/svlsrm/items/{pk}/' + FHQ
def fh(pk, label, k, cls='amx-btn amx-btn--go'):
    return f'<a class="{cls}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{NT}</a>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
al = lambda k, label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'
SITE = 'https://www.svlsrm.org/'
RIDE = '/christmas-train-rides/california/santa-train-rancho-cordova'
CDN = 'https://cdn.filestackcontent.com/'
def fig(src, w, h, alt, cap, credit='Photo: Sacramento Valley Live Steamers Railroad Museum'):
    return f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async"><figcaption>{cap} <span>{credit}</span></figcaption></figure>'

# ---------- top block: verbatim except book promos and dated lines ----------
top = O[:O.index('<div class="rtt-mp-adult"><!-- /rtt-post: flip book')]
k0 = top.index('<div class="kz-rally">'); k1 = top.index('<details class="kz-src">', k0)
card = top[k0:k1]
assert 'I ride a train in my book' in card and 'amazon.com' in card
card2 = re.sub(r'<a class="kz-btn kz-btn--ghost" href="https://www.amazon.com/dp/B0BLJG8VKL"[^>]*>Get the book</a>', '', card)
card2 = one(card2, '<h2 data-say>I ride a train in my book, too!</h2>', '<h2 data-say>Color the Hagan Park trains at home</h2>')
card2 = re.sub(r'<p data-say>In my book, I take my very first train ride[\s\S]*?</p>',
               '<p data-say>Here the riding cars are just the right size, so you sit at kid height and roll past the twin waterfalls with the crew. The club has its very own coloring book, so print it out and keep exploring at home.</p>', card2)
assert 'amazon' not in card2 and 'my book' not in card2
top = top[:k0] + card2 + top[k1:]
top = one(top, '<img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/v1791348614/Rally_Takes_The_Train.jpg" alt="Rally Takes the Train book cover: a watercolor corgi peeking from a red train" width="336" height="336" loading="lazy">',
          f'<img src="{CDN}resize=width:800/OmJ4OBaqSqiV6VrnQ4ag" alt="Santa rides behind scale steam engine 1425 with a family on the club&#x27;s riding cars in Hagan Park" width="336" height="336" loading="lazy" style="object-fit:cover">')
top = one(top, 'Updated October 19, 2026 &middot; 15 min read', 'Updated December 8, 2026 &middot; 16 min read')
top = one(top, 'Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.',
          'Hours from the club&rsquo;s schedule page and Santa Train details from its FareHarbor listing, checked December 8, 2026. Confirm before you go.')
assert 'amazon.com' not in top.lower() and 'rtt-s1' not in top and 'Rally_Takes_The_Train.jpg' not in top

# ---------- pieces lifted whole from the original ----------
KIDCTA = re.search(r'<div class="rtt-mp-kidcta">[\s\S]*?</div>', O[O.index('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">'):]).group(0)
VIDEO = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="video">', '</section>')
PH0 = O.index('<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">'); PH1 = O.index('<aside class="rtt-mp-unique', PH0)
PHOTOS = O[PH0:PH1].rstrip()
assert PHOTOS.endswith('</section>'), PHOTOS[-200:]
ONLY = between(O, '<aside class="rtt-mp-unique rtt-rv"', '</aside>').replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
near = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
near = re.sub(r'(<h2 id="nearby">)[\s\S]*?(</h2>)', r'\1More rails around Folsom and Sacramento\2', near, count=1)
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
assert 'rtt-mp-near' in near
MORE = O[O.index('<div class="rtt-route-more">'):O.index('<details class="rtt-post__box rtt-mu-src">')]
assert 'rtt-mp-claim' in MORE and 'amazon' not in MORE.lower()

# ---------- 1. Christmas ----------
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="svl-xmas-h"><h2 id="svl-xmas-h">Santa waits at the Oasis behind the petting barn</h2>
<p>Each December the club turns its own little railroad into a Santa run. Families board the riding cars at Cordova Station, the club&rsquo;s depot at the back of Hagan Community Park, and roll through the park to Santa&rsquo;s Oasis, where Santa is waiting for photos. When every family on the train has had its turn, the train carries everyone back to Cordova Station. It is a short, low-key outing that suits toddlers who are not ready for a long evening train, and the money it raises goes into the track and the locomotives.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>2</b><span>days left</span></div><div class="amx-trip__b"><h3>Santa Train 2026</h3><p class="amx-trip__k">Saturday December 12 and Sunday December 13, 10:30 am to 2:30 pm, weather permitting (the first weekend ran December 5 and 6)</p><p>This year the club takes the Santa photo with your own phone, so pick one phone to hand over and you have the picture before you leave. Bring your child&rsquo;s letter to Santa with a return address on it. Tickets are timed, so check in at Cordova Station 15 minutes before your departure; trains leave on time. Children 10 and younger must ride with an adult.</p><p class="amx-trip__fare">Ages 11 and up $12.72 &middot; children 3 to 10 $12.72 &middot; 2 and under free (fees included)</p><div class="amx-trip__act">{fh(679535, "Look for open departures", "santa-2026")}<a class="amx-link" href="{RIDE}">Our Rancho Cordova Santa Train page</a></div></div></li>
</ol>
<h3 class="amx-h3">No tickets at the gate</h3>
<p>Every Santa Train ticket has to be bought ahead online; the club sells none on the day. When we checked the FareHarbor calendar on December 8, it showed no open departures left for December 12 or 13. Seats can come back when a family moves its booking to another time, so it is worth a look the evening before. Unused tickets count as a donation to the club, refunds are given only if the club cancels the event, and a booking can be moved to another date and time if space allows.</p>
{fig(CDN + "resize=width:1200/OmJ4OBaqSqiV6VrnQ4ag", 1200, 632, "A family and Santa riding the yellow cars behind black scale steam locomotive 1425, a wreath on its smokebox, under oak trees", "Santa riding behind Missouri Pacific 1425 on a Santa Train day.")}
<h3 class="amx-h3">If the Oasis is full this year</h3>
<ul class="amx-dos" role="list"><li><b>THE POLAR EXPRESS in Old Sacramento, about 13 miles west.</b> The California State Railroad Museum runs the licensed Polar Express through December 21, 2026. <a class="amx-link" href="/christmas-train-rides/california/polar-express-train-ride-sacramento">Sacramento dates and tickets</a></li><li><b>River Fox Train in West Sacramento, about 17 miles.</b> Its Christmas train runs through December 24, 2026. <a class="amx-link" href="/christmas-train-rides/california/magical-christmas-train-west-sacramento">West Sacramento ride page</a></li><li><b>Next December at Hagan Park.</b> The 2027 Santa Train is not on sale yet. {al("santa-2027", "Email me when it opens")}</li></ul>
<p class="amx-note">The club also set up portable track at the City of Rancho Cordova&rsquo;s Christmas tree lighting at Village Green Park, off Zinfandel Drive, on November 29, 2026, with trains from 4 to 7 pm before the fireworks. Santa Train dates from the club&rsquo;s schedule page; times, rules and fares from its FareHarbor listing (fares read December 7). Checked December 8, 2026. Booking through our FareHarbor button may earn Rally Takes the Train a small commission from FareHarbor at no cost to you.</p></section>
'''

# ---------- 2. Story ----------
ledger = [('1965', 'The club&rsquo;s own home page dates the start of the organization to around this year.'),
          ('1968', 'Late in the year, David Hall begins gathering people who want to build a live steam railroad near Sacramento. Fewer than a dozen meet in one another&rsquo;s homes.'),
          ('1971', 'Membership passes 25.'),
          ('1972', 'In spring, after a long hunt for money, materials and land, members start laying track in what is now Hagan Community Park.'),
          ('1973', 'May 20: the Golden Spike. A solid gold spike goes into a polished walnut tie, a 2-8-2 and a diamond-stacked American touch pilots, and the railroad opens on 2,000 feet of dual gauge track.'),
          ('1992', 'The club acquires more land and stretches the main line past a mile.'),
          ('2026', 'The main line runs over 6,300 feet, with many sidings and several yards. Pumpkin Trains are cancelled for the year; the Santa Train goes ahead.')]
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="svl-story-h"><h2 id="svl-story-h">Laid by hand, toasted with chocolate milk</h2>
<p>Nobody handed this railroad to the people who run it. Late in 1968 David Hall started gathering a handful of Sacramento people who wanted a live steam railroad of their own, meaning scale locomotives that really boil water and make steam. There were fewer than a dozen of them at first, meeting around kitchen tables, pooling tools and money and arguing about plans. By 1971 they were past 25 members, and in the spring of 1972, after a long stretch of scrounging for materials and a place to put them, they began spiking rails into the ground in what is now Hagan Community Park in Rancho Cordova.</p>
<p>The line opened on May 20, 1973, with the club&rsquo;s own Promontory moment. Members drove a solid gold spike into a polished walnut tie while a 2-8-2 and a diamond-stacked American locomotive nosed up pilot to pilot. Instead of champagne they poured cold chocolate milk out of a long-spouted oil can. That first railroad was 2,000 feet of dual gauge track for 4.75 and 7.5 inch equipment.</p>
<p>In 1992 the club acquired more land and pushed the main line past a mile. Today it runs over 6,300 feet, with many sidings and several yards, wooden trestles, a 40-foot truss bridge and a girder deck bridge, rising, falling and twisting through woods and grassland like a gentle roller coaster, in the members&rsquo; own description. The Sacramento Valley Live Steamers Railroad Museum is a 501(c)(3) nonprofit that calls itself a hobby club for the whole family, and its purpose is to keep the lore and history of American steam railroading alive by letting children and adults ride behind fully working scale engines.</p>
<h3 class="amx-h3">Two track widths on one railroad</h3>
<dl class="amx-roster"><div><dt><b>7.5 inch</b><span>The riding gauge</span></dt><dd>The wider rails carry the riding cars families sit on and the bigger scale engines that pull them on public days and at the Santa Train.</dd></div>
<div><dt><b>4.75 inch</b><span>The second gauge</span></dt><dd>A narrower rail laid on the same line for smaller equipment. The railroad was built dual gauge from its first 2,000 feet in 1973.</dd></div>
<div><dt><b>Steam and diesel</b><span>Members&rsquo; own engines</span></dt><dd>Live steam locomotives share the rails with scale diesels such as a red, silver and yellow Santa Fe 3471. During meets, visiting hobbyists bring their own trains, so the line-up changes from one visit to the next.</dd></div></dl>
<h3 class="amx-h3">The Hagan Park ledger</h3>
<ul class="amx-time" role="list">{''.join(f'<li><b>{y}</b><span>{t}</span></li>' for y, t in ledger)}</ul>
</section>
'''

ride = f'''<section class="rtt-mp-sec amx" id="ride" aria-labelledby="svl-ride-h"><h2 id="svl-ride-h">Down the trestle and along the American River</h2>
<p>On a run day you buy a ticket, climb onto a riding car and sit behind a scale locomotive driven by a club member. The ride starts by dropping down a descending trestle, then winds through trees and fields and swings out to the American River, which comes within about 100 feet of the track. Along the way you cross several bridges and trestles, pass over a hill with twin waterfalls, and come back around a long curve to the yard. A ride lasts about 10 to 15 minutes.</p>
<figure class="amx-prof" aria-labelledby="svl-line-c"><svg viewBox="0 0 440 190" role="img" aria-labelledby="svl-line-t svl-line-d"><title id="svl-line-t">A ride on the Sacramento Valley Live Steamers line</title><desc id="svl-line-d">A sketch, not to scale. The train leaves the yard at Cordova Station, goes down the descending trestle, through trees and fields, out to the American River, over bridges and the hill with twin waterfalls, and back around a long curve to the yard.</desc>
<path d="M60 150 C20 150 20 40 90 40 H330 C420 40 420 150 340 150 Z" fill="none" stroke="#231c19" stroke-width="5"/>
<path d="M90 40 H330" stroke="#b8862a" stroke-width="9" stroke-opacity=".4"/>
<circle cx="60" cy="150" r="9" fill="#1f3326"/><circle cx="105" cy="40" r="7" fill="#8c1005"/><circle cx="210" cy="40" r="7" fill="#b8862a" stroke="#231c19" stroke-width="2"/><circle cx="400" cy="95" r="7" fill="#1f3326"/><circle cx="250" cy="150" r="7" fill="#8c1005"/>
<g class="amx-svg-l"><text x="60" y="180" text-anchor="middle">Cordova Station</text><text x="105" y="25" text-anchor="middle">trestle</text><text x="230" y="25" text-anchor="middle">American River side</text><text x="384" y="99" text-anchor="end">bridges</text><text x="250" y="180" text-anchor="middle">twin waterfalls</text></g></svg>
<figcaption id="svl-line-c">The order of sights on a public ride as the club describes it. Sketch, not to scale.</figcaption></figure>
<p>Between rides, stand by the yard and watch engines being readied, or catch members&rsquo; locomotives coming off the turntable. Walkers and cyclists on the river path nearby often hear the whistles before they see the trains.</p>
{ONLY}
</section>
'''

# ---------- 3. Booking: the rest of the year ----------
trips = f'''<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="svl-rides-h"><h2 id="svl-rides-h">Ways to ride the rest of the year</h2>
<p>The Santa Train is only one of the ways onto these riding cars. Here is what the club offers across its season, from its own pages.</p>
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>11</b><span>am to 3 pm</span></div><div class="amx-trip__b"><h3>Public run days</h3><p class="amx-trip__k">The first full weekend of each month, March through September, weather permitting</p><p>The everyday way in: come during the run hours, climb aboard behind a member&rsquo;s engine and ride the full loop. Tickets for public run days are sold online through the club&rsquo;s website, with the current price shown at checkout.</p><div class="amx-trip__act">{ext(SITE + "schedule.php", "Club schedule")}{al("public-runs", "Alert me for March 2027")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>2</b><span>hour parties</span></div><div class="amx-trip__b"><h3>Birthday parties, school trips and company picnics</h3><p class="amx-trip__k">Reserved through the club&rsquo;s event coordinator</p><p>Volunteers run a train just for your group, and you get the covered picnic area with tables and restroom access. Rides are about 10 to 15 minutes each, so a two hour party fits about four rides with cake and games in between. Schools can book train rides with lessons on steam engines and railroading. You bring the decorations, food and drinks.</p><div class="amx-trip__act">{ext(SITE + "parties.php", "Party details")}{ext("https://fareharbor.com/embeds/book/svlsrm/items/343638/?full-items=yes&amp;flow=651770", "Reserve a diesel party")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>3</b><span>day meets</span></div><div class="amx-trip__b"><h3>Spring and Fall Meets</h3><p class="amx-trip__k">For live steam hobbyists; the 2026 Fall Meet ran October 16 to 18</p><p>Hobbyists haul their own engines in from around the region to run on the club&rsquo;s rails for a long weekend. They are aimed at owners, not riders, so families looking for a ride should plan on a public run day.</p></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>0</b><span>pumpkin trains in 2026</span></div><div class="amx-trip__b"><h3>Pumpkin Patch Express</h3><p class="amx-trip__k">The October special, cancelled this year</p><p>The club made the hard call to skip its Pumpkin Trains in 2026 because of rising costs, uncertain weather and how many volunteers it takes to set up and host them. Watch for word on 2027.</p><div class="amx-trip__act">{al("pumpkin", "Tell me if it returns")}</div></div></li>
</ol>
<h3 class="amx-h3">What a private party costs</h3>
<ul class="amx-dos" role="list"><li><b>$250 for two hours with a diesel locomotive.</b> Train, crew, covered picnic tables and restrooms are included.</li><li><b>$100 for a second train.</b> Recommended once your group is over 50 guests.</li><li><b>$75 for each extra hour.</b> Setup can start 30 minutes before your time, and everyone needs to be gone 30 minutes after it ends; the last ride is a good moment to start cleaning up.</li><li><b>Pay in full two weeks ahead.</b> Refunds for bad weather or cancellations at least 48 hours out, with a $50 cancellation fee.</li><li><b>Park parking, April to September.</b> Prepay guest parking with the Cordova Recreation and Park District before the Thursday of your party week ($3 a car, $5 at the gate): 916-369-9844 or rentals@crpd.org.</li></ul>
<p class="amx-note">Party prices and rules from the club&rsquo;s Parties page; call Steve, the event coordinator, at 530-559-2472 or email events@svlsrm.org. Checked December 8, 2026.</p>
</section>
'''

ycal = [('January', 'The New Year&rsquo;s run, moved to January 10, 2027'), ('March', 'Public run days return on the first full weekend'),
        ('Spring to summer', 'First full weekend of each month through September, 11 am to 3 pm, plus parties and school trips'),
        ('October', 'Fall Meet for hobbyists; the Pumpkin Patch Express in years it runs'),
        ('Late November', 'Trains around the tree at the Rancho Cordova tree lighting'), ('December', 'Santa Train on two weekends')]
opts = [('santa-2027', 'Santa Train 2027', True), ('public-runs', 'Public run days 2027', False), ('pumpkin', 'Pumpkin Patch Express', False), ('parties', 'Party and school trip dates', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="svl-year-h"><h2 id="svl-year-h">Twelve months at the end of Chase Drive</h2>
<p>The club posts dates a few months out on its schedule page, which it updates often, and on its Facebook page.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="svl-alert-h"><h3 id="svl-alert-h">Hear when Hagan Park tickets open</h3><p>Santa Train seats go fast and are sold only ahead of time. Tick what your family would ride and we will send one short email when the dates are posted.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a family train guide, not by the club. One click takes you off the list. <a href="/privacy">How we handle your email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go, people, share ----------
kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="svl-kids-h"><h2 id="svl-kids-h">Which visit suits which child</h2>
<ul class="amx-age" role="list"><li><b>Under 3</b><span>Free at the Santa Train. A short ride on a lap, at kid height, with no long wait in a dark coach.</span></li><li><b>3 to 6</b><span>The Santa Train and a first public run day: the trestle, the waterfalls and a whistle they can hear up close.</span></li><li><b>7 to 10</b><span>A public run day with time by the yard and turntable, watching members fire up their engines. Under 11, they ride with a grown-up.</span></li><li><b>Older kids</b><span>Ask about family membership. Members build, run and repair their own engines and help on work days.</span></li></ul>
<p>Everything is outdoors and the rides run weather permitting, so dress for the day and bring sun protection in summer. Plan on about one to two hours, enough for a ride or two, some time at the yard and a picnic or walk in Hagan Community Park.</p></section>
'''
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=2197%20Chase%20Dr%2C%20Rancho%20Cordova%2C%20CA%2095670'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="svl-before-h"><h2 id="svl-before-h">Before you drive into Hagan Park</h2>
<div class="amx-depots"><div><h3>Cordova Station</h3><p>2197 Chase Dr., Rancho Cordova, CA 95670. Chase Drive leads straight into Hagan Community Park; follow the park road to its end. The track is at the back of the park, behind the petting barn.</p>{ext(MAP, "Directions")}</div><div><h3>From Sacramento</h3><p>Highway 50 east toward Lake Tahoe, exit at Mather Field Road and turn left, right on Folsom Boulevard, left on Coloma Road, left on Chase Drive.</p>{ext(SITE + "directions.php", "Club directions page")}</div></div>
<ul class="amx-dos" role="list"><li><b>Check the weather the morning of.</b> Every ride day is weather permitting. The club links a forecast on its home page and posts changes on Facebook.</li><li><b>Santa Train tickets are online only.</b> Buy ahead, arrive 15 minutes before your time, and have one phone ready for the Santa photo.</li><li><b>Bring the letter.</b> Santa takes letters at the Oasis; write a return address on the envelope.</li><li><b>Park fees in the warm months.</b> The park district charges for parking from April to September ($5 a car at the gate, per the club&rsquo;s party page).</li><li><b>Plan for the line.</b> Busy public run days can mean a wait at the station, so build in extra time.</li><li><b>Contact.</b> info@svlsrm.org or (916) 361-7140 for general questions; events@svlsrm.org for parties.</li></ul>
</section>
'''
people = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="svl-people-h"><h2 id="svl-people-h">The members behind the throttle</h2>
<p>Every engineer you see on a run day is a volunteer, and many of them built the engine they are driving. Members hold monthly work days on the track, run their own trains on member days, staff the public runs, the meets and the Santa Train, and meet monthly as a board. Families are welcome to join. Riding, booking a party and donating all help: the club is a 501(c)(3), so gifts to the Sacramento Valley Live Steamers Railroad Museum, Inc. are tax deductible as the law allows. The club also thanks the City of Rancho Cordova for its support, and running trains at the city&rsquo;s tree lighting is one way members give back.</p>
<div class="amx-trip__act">{ext(SITE + "membership.php", "Membership")}{ext(SITE + "parties.php", "Book a party")}</div></section>
'''
share = '''<aside class="amx amx-share" aria-labelledby="svl-share-h" data-ke-skip><img src="https://cdn.filestackcontent.com/resize=width:800/OmJ4OBaqSqiV6VrnQ4ag" alt="" width="800" height="421" loading="lazy" decoding="async"><div><h2 id="svl-share-h">Know a little engineer in Sacramento?</h2><p>Send the Santa Train rules, the run days and the way to the end of Chase Drive in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

srcs = [(SITE, 'Sacramento Valley Live Steamers Railroad Museum official website'), (SITE + 'schedule.php', 'Club schedule'),
        (SITE + 'parties.php', 'Parties and hosted events'), (SITE + 'directions.php', 'Directions to SVLSRM'), (SITE + 'SVLSRM_story.php', 'Introduction to the club'),
        ('https://fareharbor.com/embeds/book/svlsrm/items/679535/?full-items=yes&amp;flow=no', 'Santa Train 2026 on FareHarbor'),
        ('http://www.facebook.com/pages/Sacramento-Valley-Live-Steamers-Railroad-Museum/113737061990623', 'Sacramento Valley Live Steamers Railroad Museum on Facebook'),
        ('https://www.youtube.com/@sacramentovalleylivesteame7350', 'Sacramento Valley Live Steamers on YouTube'),
        ('https://en.wikipedia.org/wiki/Los_Angeles_Live_Steamers_Railroad_Museum', 'Los Angeles Live Steamers Railroad Museum on Wikipedia, for background on live steam clubs')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">{t}{NT}</a></li>' for h, t in srcs)
       + '</ul><p>Dates, party prices and directions come from the club&rsquo;s own pages, and Santa Train rules and fares from its FareHarbor listing, checked December 8, 2026. History is from the club&rsquo;s pages and our earlier guide, which the Sacramento Valley Live Steamers team reviewed and approved on October 28, 2026.</p></details>')

FAQ = [
("Is the Sacramento Valley Live Steamers Santa Train still running in 2026?", "Yes. The last two Santa Train days are Saturday December 12 and Sunday December 13, 2026, 10:30 am to 2:30 pm, weather permitting. Tickets are sold only online ahead of time, and on December 8 the FareHarbor calendar showed no open departures, so look for returned seats."),
("Can I buy Santa Train tickets at the track?", "No. The club sells every Santa Train ticket in advance through its website and FareHarbor, and no tickets are sold on the day of the event."),
("How much is the Santa Train in Rancho Cordova?", "The 2026 FareHarbor listing showed $12.72 for riders 11 and up and $12.72 for children 3 to 10, fees included, with children 2 and under free. The ride is a fundraiser for the club's track and locomotives."),
("What happens on the Santa Train?", "You board at Cordova Station and ride through Hagan Park to Santa's Oasis, where Santa poses for a photo that the club takes with your own phone. After every family has visited, the train returns to Cordova Station. Bring letters to Santa with a return address."),
("Is there a Santa train in Sacramento besides Rancho Cordova?", "Yes. THE POLAR EXPRESS runs at the California State Railroad Museum in Old Sacramento through December 21, 2026, about 13 miles away, and the River Fox Train runs a Christmas train in West Sacramento through December 24."),
("When are the Sacramento Valley Live Steamers public ride days?", "Public run days are the first full weekend of each month from March through September, with rides from 11 am to 3 pm, weather permitting. The 2026 schedule also listed public runs on October 3 and 4. Check svlsrm.org for the current dates."),
("How much are Sacramento Valley Live Steamers ride tickets?", "Public run day tickets are sold online through the club's website, with the price shown at checkout. Santa Train tickets in 2026 were $12.72 for ages 3 and up, and private parties start at $250 for two hours."),
("Where is the Sacramento Valley Live Steamers track?", "In Hagan Community Park in Rancho Cordova, at 2197 Chase Dr. Follow Chase Drive into the park and the park road to its end; the track is at the back of the park behind the petting barn, near the American River."),
("What is live steam?", "Live steam means scale locomotives that run on real steam, made by burning fuel to boil water, like full-size engines. The club's members run working scale steam engines and scale diesels on 7.5 and 4.75 inch gauge track."),
("How long is the ride at Hagan Park?", "A ride takes about 10 to 15 minutes over a main line of more than 6,300 feet, with trestles, a 40-foot truss bridge, a girder deck bridge, twin waterfalls and a stretch within about 100 feet of the American River."),
("Can I have a birthday party at the Sacramento Valley Live Steamers?", "Yes. A two hour party with a diesel locomotive and crew is $250, a second train for groups over 50 is $100 and an extra hour is $75. You get the covered picnic area and restrooms; bring your own food and decorations. Email events@svlsrm.org or call 530-559-2472."),
("Are school field trips offered at the Sacramento Valley Live Steamers?", "Yes. Schools can reserve the facility for train rides and lessons about steam engines, trains and railroading. Contact the event coordinator at events@svlsrm.org to check dates."),
("Is the Sacramento Valley Live Steamers good for toddlers?", "Yes. The riding cars sit at kid height, the rides are short and the pace is gentle, which makes it an easy first train ride. Children 10 and younger ride with an adult, and the Santa Train is free for ages 2 and under."),
("Is there a pumpkin train at the Sacramento Valley Live Steamers?", "Not in 2026. The club cancelled its Pumpkin Trains this year because of rising costs, uncertain weather and the number of volunteers needed. The Santa Trains in December went ahead."),
("Do the rides run in the rain?", "Rides are weather permitting, so rain can cancel a run day. Check the forecast and the club's Facebook page the morning of your visit. For the Santa Train, refunds are given only if the club cancels the event."),
("When was the Sacramento Valley Live Steamers railroad built?", "David Hall gathered the first members in late 1968, track laying began in spring 1972 and the line opened with a Golden Spike ceremony on May 20, 1973. The club's home page says the organization started around 1965. The track was greatly expanded in 1992."),
("How do I join the Sacramento Valley Live Steamers?", "The club welcomes new members, including whole families. Members help on work days, run their own trains on member days and take part in meets. See the membership page on svlsrm.org, email info@svlsrm.org or call (916) 361-7140."),
("What train attractions are near the Sacramento Valley Live Steamers?", "The Placerville & Sacramento Valley Railroad, the Folsom Railroad Museum and the Folsom Valley Railway are about 8 to 9 miles away. The Central Pacific Railroad Passenger Station and the California State Railroad Museum in Sacramento are about 11 to 12 miles."),
]
esc = lambda s: s.replace('&', '&amp;').replace("'", '&#x27;')
faq = (f'<h2 id="faq">Sacramento Valley Live Steamers: <em>{len(FAQ)} questions families ask</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Santa Train 2026'), ('story', 'How the members built it'), ('ride', 'The ride, trestle to river'),
    ('video', 'Video'), ('photos', 'Photos'), ('rides', 'Run days, parties and meets'), ('year', 'The year and ticket alerts'), ('kids', 'Which visit for which child'),
    ('before', 'Before you go'), ('nearby', 'Nearby rail stops'), ('faq', 'Questions families ask')]) + '</ol></nav>'
assert 'aria-labelledby="video"' in VIDEO

# ---------- JSON-LD ----------
OLD_LD = re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O)
ld = json.loads(OLD_LD.group(1))
ld['@graph'] = [n for n in ld['@graph'] if n.get('@type') != 'Event']
ST = {"@type": "TrainStation", "name": "Cordova Station, Sacramento Valley Live Steamers", "address": {"@type": "PostalAddress", "streetAddress": "2197 Chase Dr.", "addressLocality": "Rancho Cordova", "addressRegion": "CA", "postalCode": "95670", "addressCountry": "US"}}
def off(p, name, url, av='InStock'): return {"@type": "Offer", "name": name, "price": p, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/" + av}
FHU = 'https://fareharbor.com/embeds/book/svlsrm/items/679535/'
prov = {"@id": U + "#operator"}
trips_ld = [
 {"@type": "TouristTrip", "@id": U + "#trip-santa-train", "name": "Santa Train 2026 at Sacramento Valley Live Steamers", "description": "Ride-on scale train from Cordova Station through Hagan Community Park to Santa's Oasis for a family photo with Santa, then back. December 5, 6, 12 and 13, 2026, 10:30 am to 2:30 pm; tickets sold online in advance only.", "touristType": ["Families", "Children"], "itinerary": ST, "provider": prov,
  "offers": [off(12.72, "Ages 11 and up", FHU, 'SoldOut'), off(12.72, "Children 3 to 10", FHU, 'SoldOut'), off(0, "Children 2 and under", FHU, 'SoldOut')]},
 {"@type": "TouristTrip", "@id": U + "#trip-public-run", "name": "Public run day rides", "description": "Ride-on 7.5 inch gauge trains over more than 6,300 feet of track, first full weekend of each month March through September, 11 am to 3 pm, weather permitting.", "touristType": ["Families", "Railfans"], "itinerary": ST, "provider": prov},
 {"@type": "TouristTrip", "@id": U + "#trip-party", "name": "Private train party", "description": "Two hour private party with a diesel locomotive, crew, covered picnic area and restrooms; about four 10 to 15 minute rides.", "touristType": ["Families", "Schools"], "itinerary": ST, "provider": prov,
  "offers": [off(250, "Two hour party with diesel locomotive", SITE + "parties.php"), off(100, "Additional train", SITE + "parties.php"), off(75, "Additional hour", SITE + "parties.php")]}]
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'Museum' in ts or 'TouristAttraction' in ts:
        n['telephone'] = "+1-916-361-7140"; n['priceRange'] = "Santa Train $12.72; parties from $250"
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Saturday", "https://schema.org/Sunday"], "opens": "10:30", "closes": "14:30", "validFrom": "2026-12-12", "validThrough": "2026-12-13", "description": "Santa Train, tickets in advance only"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Saturday", "https://schema.org/Sunday"], "opens": "11:00", "closes": "15:00", "description": "Public run days on the first full weekend of each month, March through September, weather permitting"}]
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": "Santa Train 2026", "value": "Ages 11 and up $12.72, children 3 to 10 $12.72, 2 and under free, fees included"},
                                   {"@type": "PropertyValue", "name": "Private party", "value": "$250 for two hours with a diesel locomotive; $100 extra train; $75 extra hour"},
                                   {"@type": "PropertyValue", "name": "Track", "value": "Over 6,300 feet of 7.5 and 4.75 inch gauge main line"}]
    if 'WebPage' in ts: n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
    if 'BlogPosting' in ts: n['dateModified'] = '2026-12-08T08:00:00-08:00'
    if 'FAQPage' in ts: n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": q, "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": a}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += trips_ld
assert not any(n.get('@type') == 'Event' for n in ld['@graph'])
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'
XL = O[OLD_LD.end():]

# ---------- CSS / JS from A&M ----------
FONT = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..100,600..800&amp;display=swap">'
CSS = between(AMB, '<style id="amx-css">', '</style>')
REP = between(AM, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
REP = '\n'.join(l for l in REP.split('\n') if not any(k in l for k in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'rtt-free', 'rtt-book')))
JS = between(AM, '<script id="amx-js">', '</script>')
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
              'NAMES={"santa-2027":"Santa Train 2027","public-runs":"Public run days 2027","pumpkin":"Pumpkin Patch Express","parties":"Party and school trip dates"}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Sacramento Valley Live Steamers: Santa Train and ride days in Rancho Cordova"'),
             ('"arkansas-missouri"', '"sacramento-valley-live-steamers"'), ('"amx-1"', '"amx-svl-1"'), ('"ar-springdale"', '"ca-ranchocordova"'),
             ('"Arkansas & Missouri Railroad"', '"Sacramento Valley Live Steamers Railroad Museum"'), ('"Springdale"', '"Rancho Cordova"'), ('"Arkansas"', '"California"'),
             ('"Pick at least one trip."', '"Tick at least one."'),
             ('"The trips, cars and fares for the A&M train: "', '"Santa Train rules and run days at the Sacramento Valley Live Steamers: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-svl">
.rtt-post.rtt-post .amx ul.amx-time{list-style:none!important;margin:18px 0 8px!important;padding:0!important;border-left:4px solid var(--red)}
.rtt-post.rtt-post .amx .amx-time>li{display:grid;grid-template-columns:64px minmax(0,1fr);gap:0 14px;margin:0!important;padding:9px 0 9px 16px!important;border-bottom:1px solid var(--rule)}
.rtt-post.rtt-post .amx .amx-time>li::before,.rtt-post.rtt-post .amx .amx-time>li::marker{content:none!important;display:none!important}
.amx-time b{font:800 23px/1.05 "Archivo",sans-serif!important;font-stretch:66%!important;color:var(--red);font-variant-numeric:tabular-nums}
.amx-time span{font-size:15.5px;line-height:1.5}
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
#people .amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.amx-dos .amx-link,.amx-dos .amx-btn{margin-top:8px}
.rtt-post.rtt-post .amx-only{margin:22px 0 0}
#ride .amx-prof svg text{font-size:16px!important}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult amx-page">\n' + toc + KIDCTA + '\n' + xmas + story + ride + VIDEO + PHOTOS + trips + year + kids + before + people + near + share
       + MORE + src + faq
       + '\n\n<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-california"><span aria-hidden="true">&larr;</span> All train museums in California</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book', 'Bring Rally']:
    assert bad not in NEW.replace(LD, '').replace('magical-christmas-train-west-sacramento', ''), bad
mine = xmas + story + ride + trips + year + kids + before + people + share + src + faq
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', mine)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
open(W + 'body.html', 'w').write(NEW)
allv = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
print('words', len(allv.split()), 'bytes', len(NEW), 'faq', len(FAQ))
