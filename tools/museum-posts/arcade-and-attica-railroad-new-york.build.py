# Arcade & Attica Railroad: Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Museum Verified, kids mode, own coloring book: the whole top block (crumb, kids toggle, Rally's Train Explorer,
# meta, badges, lede, certificate, glance, contact, passport, coloring book button) is kept verbatim except the
# book promos (kids hero cover, 'I ride a train in my book' card with its Amazon button) and dated lines.
# Video and photo gallery sections are lifted whole from the original. Flip book and Bring Rally along are dropped.
import json, re, html as H
SLUG = 'arcade-and-attica-railroad-new-york'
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
FH = lambda pk: f'https://fareharbor.com/embeds/book/arcadeandatticarailroad/items/{pk}/' + FHQ
def fh(pk, label, k, cls='amx-btn amx-btn--go'):
    return f'<a class="{cls}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{NT}</a>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
al = lambda k, label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'
SITE = 'https://www.aarailroad.com/'
RIDE = '/christmas-train-rides/new-york/santas-wonderland-express-arcade'
CDN = 'https://cdn.filestackcontent.com/'
SQ = 'https://images.squarespace-cdn.com/content/v1/6219161966192064132104f7/'
def fig(src, w, h, alt, cap, credit='Photo: Arcade &amp; Attica Railroad'):
    return f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async"><figcaption>{cap} <span>{credit}</span></figcaption></figure>'

# ---------- top block: verbatim except book promos and dated lines ----------
top = O[:O.index('<div class="rtt-mp-adult"><!-- /rtt-post: flip book')]
k0 = top.index('<div class="kz-rally">'); k1 = top.index('<details class="kz-src">', k0)
card = top[k0:k1]
assert 'I ride a train in my book' in card and 'amazon.com' in card
card2 = re.sub(r'<a class="kz-btn kz-btn--ghost" href="https://www.amazon.com/dp/B0BLJG8VKL"[^>]*>Get the book</a>', '', card)
card2 = one(card2, '<h2 data-say>I ride a train in my book, too!</h2>', '<h2 data-say>Color the Arcade &amp; Attica trains at home</h2>')
card2 = re.sub(r'<p data-say>In my book, I take my very first train ride[\s\S]*?</p>',
               '<p data-say>At Curriers, the Arcade &amp; Attica crew welcomes your questions while they move the engine around the train. The railroad has its very own coloring book, so print it out and keep exploring at home.</p>', card2)
assert 'amazon' not in card2 and 'my book' not in card2
top = top[:k0] + card2 + top[k1:]
top = one(top, '<img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/v1791348614/Rally_Takes_The_Train.jpg" alt="Rally Takes the Train book cover: a watercolor corgi peeking from a red train" width="336" height="336" loading="lazy">',
          f'<img src="{SQ}fb91feb4-77cb-428e-9ada-83f7e381fba3/aa-steam-field.jpg?format=750w" alt="Steam engine 18 pulling orange coaches past green farm fields near Arcade" width="336" height="336" loading="lazy" style="object-fit:cover">')
top = one(top, 'Updated October 19, 2026 &middot; 22 min read', 'Updated December 8, 2026 &middot; 19 min read')
top = one(top, 'Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.',
          'Hours and prices from the railroad&rsquo;s ride pages and booking calendar, checked December 8, 2026. Confirm before you go.')
assert 'amazon.com' not in top.lower() and 'rtt-s1' not in top and 'Rally_Takes_The_Train.jpg' not in top

# ---------- pieces lifted whole from the original ----------
KIDCTA = re.search(r'<div class="rtt-mp-kidcta">[\s\S]*?</div>', O[O.index('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">'):]).group(0)
VIDEO = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="video">', '</section>')
PH0 = O.index('<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">'); PH1 = O.index('<aside class="rtt-mp-unique', PH0)
PHOTOS = O[PH0:PH1].rstrip()
assert PHOTOS.endswith('</section>'), PHOTOS[-200:]
ONLY = between(O, '<aside class="rtt-mp-unique rtt-rv"', '</aside>').replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
near = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
near = one(near, 'More rail stops in Western New York</h2>', 'Make a day of Western New York railroading</h2>')
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
assert 'rtt-mp-near' in near
MORE = O[O.index('<div class="rtt-route-more">'):O.index('<details class="rtt-post__box rtt-mu-src">')]
assert 'rtt-mp-claim' in MORE and 'amazon' not in MORE.lower()

# ---------- 1. Christmas ----------
days = [('Thu Dec 10', [], ['5', '6']), ('Fri Dec 11', [], ['5', '6']), ('Sat Dec 12', ['10', '11'], ['5', '6'], ['1:30', '2:30']),
        ('Sun Dec 13', ['10', '11'], ['5', '6'], ['1:30', '2:30']), ('Thu Dec 17', [], ['5', '6']), ('Fri Dec 18', [], ['5', '6']),
        ('Sat Dec 19', ['10', '11'], ['5', '6'], ['1:30', '2:30']), ('Sun Dec 20', ['10', '11'], ['5', '6'], ['1:30', '2:30'])]
def cell(ts, suf): return '<s>' + ' &amp; '.join(ts) + f' {suf}</s>' if ts else '<span class="aax-none">no train</span>'
rows = ''
NS = 0
for d in days:
    name, am, pm = d[0], d[1], d[2]; mid = d[3] if len(d) > 3 else []
    NS += len(am) + len(pm) + len(mid)
    rows += f'<tr><th scope="row">{name}</th><td class="amx-tm">{cell(am, "am")}</td><td class="amx-tm">{cell(mid, "pm")}</td><td class="amx-tm">{cell(pm, "pm")}</td><td>Sold out</td></tr>'
assert NS == 32
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="aax-xmas-h"><h2 id="aax-xmas-h">Curriers becomes the North Pole</h2>
<p>The Arcade &amp; Attica&rsquo;s Christmas train is Santa&rsquo;s Wonderland Express, not a Polar Express (many people search for one here; the licensed Polar Express nearest Arcade is in Medina, below). The heated vintage coaches leave the Arcade station on Main Street and roll about 40 minutes north through snowy farm country to Curriers Station, the halfway point, which the railroad dresses up as its North Pole. The whole outing takes 2 hours 20 minutes.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>6</b><span>trains a day</span></div><div class="amx-trip__b"><h3>Santa&rsquo;s Wonderland Express 2026</h3><p class="amx-trip__k">Weekends and Thursday and Friday evenings, November 21 to December 20, 2026. Departures at 10 am, 11 am, 1:30 pm, 2:30 pm, 5 pm and 6 pm</p><p>On the way out, one of Santa&rsquo;s elves hands every child a wish list to fill in. At Curriers there is face painting, family photos, a mailbox for the lists, the Elf House and live reindeer, and each family gets time with Santa in his house with almost no line. Cocoa, cookies and chili are sold at the Elf House and the Pavilion. On the ride home every child gets a gift from Santa and the railroad. Pajamas are encouraged; it is partly an outdoor event, so dress for the weather.</p><p class="amx-trip__fare">Adults 13 to 61 $40 &middot; children 2 to 12 $33 &middot; seniors 62 and up and military with ID $38 &middot; under 2 free on a lap</p><div class="amx-trip__act">{fh(283227, "Check for returned seats", "wonderland-2026")}<a class="amx-link" href="{RIDE}">Our Wonderland Express ride page</a></div></div></li>
</ol>
<h3 class="amx-h3">Every December seat is spoken for</h3>
<p>All 32 departures left after December 8 showed no seats on the railroad&rsquo;s FareHarbor calendar, and its Wonderland Express banner now reads Sold Out. Seats are sold one by one and every seat gets filled, so a returned ticket is the only way on. Check the calendar now and then, or call the office at (585) 492-3100.</p>
<div class="amx-tbl amx-tbl--times"><table><caption class="rtt-sr">Santa&rsquo;s Wonderland Express departures still on the 2026 calendar, all sold out as of December 8, 2026</caption><thead><tr><th scope="col">Day</th><th scope="col">Morning</th><th scope="col">Afternoon</th><th scope="col">Evening</th><th scope="col">Seats</th></tr></thead><tbody>{rows}</tbody></table></div>
{fig(CDN + "resize=width:1200/O4D4K5QySgKhEZ65QRIc", 1200, 900, "The orange Arcade and Attica depot with a lit Christmas tree and string lights while snow falls at night", "The Arcade station on a Wonderland Express evening.")}
<h3 class="amx-h3">Still hoping for a Christmas train this year</h3>
<ul class="amx-dos" role="list"><li><b>THE POLAR EXPRESS at Medina, about 48 miles north.</b> The Medina Railroad Museum runs the licensed Polar Express through December 27. {'<a class="amx-link" href="/christmas-train-rides/new-york/polar-express-train-ride-medina">Medina dates and tickets</a>'}</li><li><b>Santa Express at Gowanda, about 26 miles west.</b> The New York &amp; Lake Erie Railroad&rsquo;s Santa train runs through December 13. {'<a class="amx-link" href="/christmas-train-rides/new-york/santa-express-train-ride-gowanda">Gowanda dates and tickets</a>'}</li><li><b>Next year at Arcade.</b> The 2027 Wonderland Express is not on sale yet. {al("wonderland-2027", "Tell me when it opens")}</li></ul>
<p class="amx-note">Dates, times and seat status from the Arcade &amp; Attica FareHarbor calendar; fares and what happens at Curriers from the railroad&rsquo;s Wonderland Express page. Checked December 8, 2026. Booking through our FareHarbor button may earn Rally Takes the Train a small commission from FareHarbor at no cost to you.</p></section>
'''

# ---------- 2. Story ----------
ledger = [('1880', 'The Buffalo, Attica &amp; Arcade opens between Attica and Curriers Corners, today&rsquo;s excursion stop. It was a narrow gauge line the Pennsylvania Railroad stitched together from small unfinished railroads to reach Buffalo, meant to run from Attica through Arcade to the Pennsylvania line and on to Pittsburgh.'),
          ('1881', 'The rails you ride today are first spiked down.'),
          ('1895', 'The track is widened to standard gauge to connect with the Pennsylvania Railroad.'),
          ('1917', 'The Buffalo &amp; Susquehanna, then running the line, plans to close it. 365 farmers, merchants and neighbors raise $79,000 and form the Arcade and Attica Railroad Corporation, which still owns it.'),
          ('1920s', 'The longest train in A&amp;A history: 50 cars of &ldquo;New Improved Michigan Limestone&rdquo; out of Attica behind engine No. 5, dropping cars at each station until two engines brought 25 into Arcade. Conductor Gus Berwanger, engineer Simeon Kilton, fireman Rube Roblie.'),
          ('1930s', 'Boom years, and through the Depression the company keeps going without laying off a single employee.'),
          ('1941', 'No. 110, a 44-ton General Electric diesel and the first new locomotive the company ever owned, cuts costs so sharply that the railroad says it saved the A&amp;A.'),
          ('1957', 'In January, Tonawanda Creek floods and carries away several hundred feet of track. The $72,000 repair is beyond the stockholders, so on January 25 the board suspends service between North Java and Attica, and the line north of North Java is abandoned.'),
          ('1962', 'With freight sliding, the railroad buys steam engine No. 18 from the Boyne City Railroad in Michigan with two Delaware, Lackawanna &amp; Western coaches. The first run for officials and press is July 27; that first 27-day season carries 17,000 paying riders in two cars.'),
          ('1963', 'Baldwin 4-6-0 No. 14 comes from the Escanaba &amp; Lake Superior, more DL&amp;W coaches follow, and the line becomes known as the Grand Scenic Route.'),
          ('1988', 'Diesel No. 112, built in 1945 for the U.S. Navy, arrives from the City of Colorado Springs to back up No. 111.')]
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="aax-story-h"><h2 id="aax-story-h">A railroad its customers bought</h2>
<p>In 1917 this line was about to be shut. The Buffalo &amp; Susquehanna, which operated it, was ready to give up on the section through Arcade, and the people along it could not afford to lose it. The biggest was the Merrell-Soule Company, whose Arcade milk processing plant later became Borden&rsquo;s. So stock went on sale to farmers, merchants and anyone else who wanted in, and 365 people raised $79,000 to buy the railroad themselves. That small corporation, the Arcade and Attica Railroad Corp., still owns it.</p>
<p>It was never a lucky railroad. Bankruptcies and washouts came and went. Yet it hauled milk, cheese, grain, cattle, gasoline, coal and mail, bought 13 boxcars just to carry Borden&rsquo;s Cremora creamer across the country while the Arcade plant ran, and even switched the Attica State prison, where the Erie Railroad&rsquo;s engines were too big to fit inside the walls. The railroad likes to add that no extra passengers ever rode out, thanks to the inspectors.</p>
<p>It still hauls freight today. The A&amp;A is one of the last common carriers among short lines, running freight and passenger trains every week, and its main freight business is farm products between Arcade and North Java. The line is listed on the National Register of Historic Places.</p>
<h3 class="amx-h3">Where the line stops short</h3>
<figure class="amx-prof" aria-labelledby="aax-line-c"><svg viewBox="0 0 440 170" role="img" aria-labelledby="aax-line-t aax-line-d"><title id="aax-line-t">The Arcade &amp; Attica line today</title><desc id="aax-line-d">A sketch, not to scale. The working railroad runs north from Arcade through Curriers, where excursions turn around, to North Java. The old route on to Attica, abandoned after the 1957 flood, is drawn dashed.</desc>
<path d="M30 85 H300" stroke="#231c19" stroke-width="5"/><path d="M300 85 H420" stroke="#8c1005" stroke-width="3" stroke-dasharray="7 7"/><path d="M30 85 H170" stroke="#b8862a" stroke-width="9" stroke-opacity=".45"/>
<circle cx="30" cy="85" r="9" fill="#1f3326"/><circle cx="170" cy="85" r="8" fill="#b8862a" stroke="#231c19" stroke-width="2"/><circle cx="300" cy="85" r="8" fill="#1f3326"/><circle cx="420" cy="85" r="7" fill="#f8f4ee" stroke="#8c1005" stroke-width="2.5"/>
<g class="amx-svg-l"><text x="22" y="58">Arcade</text><text x="170" y="58" text-anchor="middle">Curriers</text><text x="300" y="58" text-anchor="middle">North Java</text><text x="426" y="58" text-anchor="end">Attica</text>
<text x="100" y="122" text-anchor="middle">excursion route</text><text x="360" y="122" text-anchor="middle">gone since 1957</text><text x="230" y="152" text-anchor="middle">freight runs the whole solid line</text></g></svg>
<figcaption id="aax-line-c">Excursions use the gold stretch from Arcade to Curriers and back. Freight continues to North Java. Sketch, not to scale.</figcaption></figure>
<h3 class="amx-h3">One diesel paid the bills, one steam engine drew the crowds</h3>
<p>The A&amp;A survived twice by changing what pulled its trains. In 1941 it became one of the first railroads in the country to run on diesel power, and the little GE diesel saved so much money that it starred in trade paper ads. Two decades later, with freight falling off, the company went the other way and brought back steam for passengers. The crowds in 1962 kept trains running from morning to night.</p>
<dl class="amx-roster"><div><dt><b>No. 18</b><span>Steam, 2-8-0, 1920</span></dt><dd>Built by the American Locomotive Company and bought from the Boyne City Railroad in 1962. It burns soft coal and pulls the regular excursions, which the railroad says makes the A&amp;A the only steam railroad in New York State running regular passenger trips. If No. 18 is down, a diesel takes the run.</dd></div>
<div><dt><b>No. 111</b><span>GE 44-ton diesel, 1947</span></dt><dd>A center cab diesel built at General Electric&rsquo;s plant in Erie, Pennsylvania, and delivered new to the A&amp;A. Works the weekly freight and some special event trains.</dd></div>
<div><dt><b>No. 112</b><span>GE 44-ton diesel, 1945</span></dt><dd>Also from Erie, built for the U.S. Navy and bought from the City of Colorado Springs in 1988 to support No. 111.</dd></div>
<div><dt><b>No. 110 and No. 14</b><span>The history makers</span></dt><dd>No. 110 was the 1941 diesel that saved the company; No. 14, a Baldwin 4-6-0, joined the steam program in 1963.</dd></div>
<div><dt><b>The coaches</b><span>World War II era</span></dt><dd>Former Delaware, Lackawanna &amp; Western coaches with reversible seat backs, heated in cold weather, plus an open gondola for fresh air on the way home.</dd></div></dl>
<h3 class="amx-h3">The A&amp;A ledger</h3>
<ul class="amx-time" role="list">{''.join(f'<li><b>{y}</b><span>{t}</span></li>' for y, t in ledger)}</ul>
{fig(CDN + "resize=width:1400/2iJ75fQdQyqanljOAAyu", 1400, 736, "Black steam engine 18 leading orange coaches along a wooded cut with autumn leaves", "No. 18 in October, the railroad&rsquo;s busiest steam month.")}
</section>
'''

ride = f'''<section class="rtt-mp-sec amx" id="ride" aria-labelledby="aax-ride-h"><h2 id="aax-ride-h">What happens between Arcade and Curriers</h2>
<p>The day starts inside the old Arcade station, where the walls hold antique railroad lanterns, switch locks, an old switch stand and original photographs. You collect tickets at the ticket office, and there is a small gift shop and snack bar while you wait. Then comes the all aboard, the whistle and the hiss of the air brakes letting go.</p>
<p>The run to Curriers takes about 40 minutes through farmland that has barely changed since the 1880s. At Curriers the engine uncouples, pulls onto a siding and runs around the train; you can walk up to it, take pictures and talk with the crew while they work and the conductor throws the switch. The stop lasts 30 to 60 minutes depending on the trip, with restrooms, food and, reviewers say, a small model train for kids to play with. Coming home, the open gondola sits right in front of the engine, the spot for hearing a steam locomotive work up the grade out of Curriers.</p>
{ONLY}
</section>
'''

# ---------- 3. Booking: other trips, fares, year ----------
trips = f'''<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="aax-rides-h"><h2 id="aax-rides-h">What else runs out of Arcade</h2>
<p>Almost every trip is the same 2 hour 20 minute round trip to Curriers; what changes is who is on board and what waits at the stop. Here is the line-up from the railroad&rsquo;s ride pages.</p>
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>18</b><span>steam engine</span></div><div class="amx-trip__b"><h3>Season Opener and summer steam trips</h3><p class="amx-trip__k">Every weekend, Memorial Day weekend to the last full weekend of September</p><p>The plain steam ride behind No. 18, the one most families start with. A Family of 4 Pass is sold with a Clipp code.</p><p class="amx-trip__fare">Adults $29 &middot; children 2 to 12 $22 &middot; seniors and military $27</p><div class="amx-trip__act">{al("opener", "Alert me for the 2027 opener")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>2</b><span>trains each weekend day</span></div><div class="amx-trip__b"><h3>Fall Foliage steam</h3><p class="amx-trip__k">October, plus Senior Fall Foliage rides on Wednesdays</p><p>The railroad&rsquo;s most popular run, through the Western New York hills as the leaves turn. Local cider and homemade doughnuts are sold at Curriers, along with Sahlen&rsquo;s hot dogs and nachos. Steam is planned for every foliage trip, with a diesel standing in if No. 18 is down.</p><p class="amx-trip__fare">Adults $29 &middot; seniors and military $27</p><div class="amx-trip__act">{fh(283222, "Foliage calendar", "foliage")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>11</b><span>and 2 pm trains</span></div><div class="amx-trip__b"><h3>Haunted Halloween</h3><p class="amx-trip__k">Late October; in 2026 it ran October 24 and 25</p><p>Ride in costume to the Haunted Curriers Station and walk through the A&amp;A haunted house if you dare. Kids get a treat bag; cider and doughnuts are for sale.</p><p class="amx-trip__fare">Adults $31 &middot; children $24 &middot; seniors and military $29</p></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>12</b><span>noon or 1 pm</span></div><div class="amx-trip__b"><h3>Easter Bunny Express and the character trains</h3><p class="amx-trip__k">Spring and summer specials</p><p>An egg hunt, goodie bags and face painting with the Easter Bunny; three princesses on the Royal Princess train; superhero training with Emmalee&rsquo;s Memories; Wild West outlaws on the Great Train Robbery; a Father&rsquo;s Day ride where fathers ride free with one other paid fare; and Soul 2 Sole dance performances. Most are $31, $24 and $29.</p></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>3</b><span>hour trips</span></div><div class="amx-trip__b"><h3>WWII Weekend and Train to the Stars</h3><p class="amx-trip__k">History and science for older kids</p><p>WWII Weekend brings military displays, camps and reenactors who talk with riders, a good match for the 1940s coaches. Train to the Stars is an evening ride with speakers from the Buffalo Astronomical Association. Both from $31.</p></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>21</b><span>and up evenings</span></div><div class="amx-trip__b"><h3>Grown-up trains</h3><p class="amx-trip__k">Mystery, brunch and tastings</p><p>The Murder Mystery Dinner Train is about three hours of live theater with dinner off the train at Curriers by Catered Creations, from $78. Wine on the Rails (Ten Thousand Vines), Whiskey on Wheels (Ellicottville Distillery) and Ale on the Rails (Beer Justice Brewing Co.) are 21 and up from $48. The Mother&rsquo;s Day Brunch train and Maple Weekend, with a tour of Kibler&rsquo;s Sugar Shanty in North Java and a pancake brunch by Wayne Abbott of the Flipside at Curriers, start at $48. There is also a train and bicycle Picnic and Cycle Tour from $29.</p></div></li>
</ol>
<h3 class="amx-h3">Seat prices ride by ride</h3>
<div class="amx-tbl"><table><caption class="rtt-sr">Arcade &amp; Attica Railroad fares as posted December 8, 2026</caption><thead><tr><th scope="col">Ride</th><th scope="col">Adult 13 to 61</th><th scope="col">Child 2 to 12</th><th scope="col">Senior 62+, military</th><th scope="col">Notes</th></tr></thead><tbody>
<tr><th scope="row">Wonderland Express</th><td>$40</td><td>$33</td><td>$38</td><td>Under 2 free on a lap; sold out for 2026</td></tr>
<tr><th scope="row">Steam excursion, Season Opener</th><td>$29</td><td>$22</td><td>$27</td><td>Family of 4 Pass with a Clipp code</td></tr>
<tr><th scope="row">Fall Foliage</th><td>$29</td><td>$22</td><td>$27</td><td>The 2026 foliage page lists adult and senior fares only</td></tr>
<tr><th scope="row">Halloween, Easter, theme trains</th><td>$31</td><td>$24</td><td>$29</td><td>Father&rsquo;s Day: fathers ride free with another fare</td></tr>
<tr><th scope="row">Murder Mystery Dinner</th><td>$78</td><td>&nbsp;</td><td>&nbsp;</td><td>From $78, dinner at Curriers included</td></tr>
</tbody></table></div>
<p class="amx-note">Military fares need a valid ID at pickup. Groups of 20 or more get $2 off each ticket on regular rides (not special events) by calling (585) 492-3100. Gift cards in any amount work on every ride. Fares from aarailroad.com ride pages, checked December 8, 2026.</p>
</section>
'''

ycal = [('Late winter', 'Maple Weekend with a sugar shack tour in North Java'), ('Spring', 'Easter Bunny Express, then Mother&rsquo;s Day Brunch'),
        ('Memorial Day', 'Weekend steam excursions begin and run every weekend to the last full weekend of September'),
        ('Summer', 'Father&rsquo;s Day, princess and superhero trains, the Great Train Robbery, WWII Weekend, Train to the Stars, tasting evenings'),
        ('October', 'Fall Foliage month: two steam trains each weekend day, Senior rides on Wednesdays, Haunted Halloween'),
        ('Nov and Dec', 'Santa&rsquo;s Wonderland Express, six trains a day')]
opts = [('wonderland-2027', 'Wonderland Express 2027', True), ('opener', 'Season Opener and summer steam', False), ('foliage', 'Fall Foliage', False),
        ('halloween', 'Haunted Halloween', False), ('easter', 'Easter Bunny Express', False), ('mystery', 'Murder Mystery and tastings', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="aax-year-h"><h2 id="aax-year-h">How the Arcade year unfolds</h2>
<p>Dates go onto the railroad&rsquo;s calendar a season at a time. Office staff answer the phone Monday to Thursday, 9 am to 3 pm.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="aax-alert-h"><h3 id="aax-alert-h">Hear first when Arcade tickets open</h3><p>The Wonderland Express sold out this year. Tick the trains your family would ride and we will send one short email when those dates go on sale.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This note comes from Rally Takes the Train, a guide for train families, not from the railroad. Leaving the list takes one click. <a href="/privacy">Our email privacy page</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go, people, share ----------
kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="aax-kids-h"><h2 id="aax-kids-h">Matching the ride to your child</h2>
<ul class="amx-age" role="list"><li><b>Under 2</b><span>Free on a lap. Strollers stay off the coaches, so bring a carrier; changing stations are at both stations.</span></li><li><b>3 to 7</b><span>The Wonderland Express, the Easter Bunny egg hunt, the princess and superhero trains, and the engine run-around at Curriers.</span></li><li><b>8 to 12</b><span>The Great Train Robbery, WWII Weekend and a foliage steam trip, riding home in the open gondola right behind No. 18.</span></li><li><b>Teens</b><span>Train to the Stars, and a long talk with the crew about running a real freight railroad.</span></li></ul>
<p>The trip runs a little over two hours, with the long break at Curriers in the middle, so it suits most kids who can sit for 40 minutes at a time. Curriers is the place to stretch, explore and use the restrooms. Soft coal can send cinders out of the stack, so skip the white coat.</p></section>
'''
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=278%20Main%20Street%2C%20Arcade%2C%20NY%2014009'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="aax-before-h"><h2 id="aax-before-h">Before you type 278 Main Street</h2>
<div class="amx-depots"><div><h3>Arcade Station</h3><p>278 Main Street, Arcade, NY 14009, in Wyoming County. Type the street address into your GPS, not the railroad&rsquo;s name, which can send you somewhere else.</p>{ext(MAP, "Directions")}</div><div><h3>Free parking</h3><p>The Municipal Lot right across the street, behind the M&amp;T Bank, entered from Church Street; or the Liberty Street lot around the corner from the station.</p>{ext(SITE + "faqs-and-policies/", "Parking details")}</div></div>
<ul class="amx-dos" role="list"><li><b>Arrive 30 minutes early.</b> Park, then pick up tickets at the Arcade ticket window with your confirmation email. Be at the boarding area 15 minutes before departure; the train leaves on time and does not wait.</li><li><b>Buy every seat in one order.</b> Seats are assigned and every seat is sold, so a group bought in pieces can end up apart, and a single empty seat beside you will go to a stranger unless you buy it. Christmas tickets cannot be changed after purchase.</li><li><b>Leave the stroller in the car.</b> Luggage, strollers, coolers and backpacks are not allowed on the coaches, and outside food, drinks and alcohol are not permitted unless an event says otherwise. Snacks are sold at the station, on the train and at Curriers.</li><li><b>Restrooms are off the train.</b> Use them at Arcade or Curriers; both have changing stations.</li><li><b>Wheelchairs: call first.</b> The railroad is not ADA accessible. One designated coach has a lift for non-motorized wheelchairs, up to 300 pounds for rider and chair together, with limited space; aisles are about 20 inches wide, so walkers do not fit. That lift car grew out of J.T. Robertson&rsquo;s campaign, backed by Good Morning America and Extreme Makeover: Home Edition. Not every excursion can take a wheelchair, so call (585) 492-3100 before you buy.</li><li><b>Service dogs only.</b> Trained service dogs are welcome; emotional support animals are not allowed on board.</li><li><b>Refunds are limited.</b> Trains run in rain, snow or shine, and refunds are given if a train does not run (the railroad says it never has). Special event tickets can be cancelled up to 48 hours ahead, reservation-only events like the murder mystery two weeks ahead, with a $10 fee on card refunds.</li><li><b>Need a bed or a meal?</b> The railroad lists places to eat and stay within 35 miles on its accommodations page.</li></ul>
</section>
'''
people = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="aax-people-h"><h2 id="aax-people-h">The weekday freight crews</h2>
<p>The people who answer your questions at Curriers on a Saturday may be switching freight cars later in the week. The same company runs both, so riding, booking a charter or buying a shirt in the station shop helps keep a working short line in business. The railroad hosts private charters of one coach or a whole train, school field trips, bus tours, work parties, weddings, birthdays, and photo and film shoots.</p>
<div class="amx-trip__act">{ext(SITE + "contact/", "Ask about a charter")}{ext(SITE + "gift-card/", "Gift cards")}</div></section>
'''
share = '''<aside class="amx amx-share" aria-labelledby="aax-share-h" data-ke-skip><img src="https://cdn.filestackcontent.com/resize=width:800/tdaocsSfRy2418Szobrn" alt="" width="800" height="609" loading="lazy" decoding="async"><div><h2 id="aax-share-h">Riding with cousins next year?</h2><p>Send them the Wonderland Express times, the fares and the parking lots in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

srcs = [(SITE, 'Arcade &amp; Attica Railroad official website'), (SITE + 'train-rides/wonderland-express/', 'Santa&rsquo;s Wonderland Express page and fares'),
        (SITE + 'train-rides/', 'All train rides and starting fares'), (SITE + 'our-history/', 'Our History'), (SITE + 'about-us/', 'About us: the station, the ride and the diesels'),
        (SITE + 'faqs-and-policies/', 'FAQs, policies, accessibility and parking'), (SITE + 'jts-mission/', 'JT&rsquo;s Mission'),
        ('https://fareharbor.com/embeds/book/arcadeandatticarailroad/items/283227/?full-items=yes&amp;flow=no', 'Wonderland Express booking calendar on FareHarbor'),
        ('https://www.facebook.com/aarailroad/', 'Arcade &amp; Attica Railroad on Facebook'), ('https://www.instagram.com/arcadeandatticarailroad/', 'Arcade &amp; Attica Railroad on Instagram'),
        ('https://www.tripadvisor.com/Attraction_Review-g29826-d3194352-Reviews-Arcade_and_Attica_Railroad-Arcade_New_York.html', 'Arcade &amp; Attica Railroad on Tripadvisor'),
        ('https://en.wikipedia.org/wiki/Arcade_and_Attica_Railroad', 'Wikipedia: Arcade and Attica Railroad')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">{t}{NT}</a></li>' for h, t in srcs)
       + '</ul><p>Fares, schedules and policies come from the railroad&rsquo;s own pages and its FareHarbor calendar, checked December 8, 2026; history from the railroad&rsquo;s history and news pages and Wikipedia. The Arcade &amp; Attica Railroad reviewed this guide on October 21, 2026.</p></details>')

FAQ = [
("Is there a Polar Express in Arcade, NY?", "No. The Arcade & Attica Railroad's Christmas train is its own Santa's Wonderland Express, which goes to a North Pole at Curriers Station. The licensed THE POLAR EXPRESS nearest Arcade runs at the Medina Railroad Museum, about 48 miles north, through December 27, 2026."),
("Are Wonderland Express tickets still available for 2026?", "Not as of December 8, 2026. Every remaining departure from December 10 to December 20 showed no seats on the railroad's FareHarbor calendar, and its banner reads Sold Out. Returned seats sometimes reappear on the calendar, or call (585) 492-3100."),
("When does Santa's Wonderland Express run?", "In 2026 it ran on weekends and on Thursday and Friday evenings from November 21 to December 20, with up to six departures a day at 10 am, 11 am, 1:30 pm, 2:30 pm, 5 pm and 6 pm. Weekday evenings have only the 5 pm and 6 pm trains."),
("How much is the Arcade & Attica Santa train?", "Adults 13 to 61 are $40, children 2 to 12 are $33, and seniors 62 and up and military with ID are $38. Children under 2 ride free on a lap with an adult ticket. Cocoa, cookies and chili at the North Pole cost extra."),
("What happens on the Wonderland Express?", "Kids get a wish list from an elf on the way out. At Curriers Station there is face painting, family photos, a mailbox for wish lists, the Elf House, live reindeer and a visit with Santa in his house with almost no line. Every child gets a gift on the ride home."),
("How long is the Arcade & Attica train ride?", "Most trips, including the Wonderland Express, fall foliage and summer steam rides, take 2 hours 20 minutes: about 40 minutes each way plus 30 to 60 minutes at Curriers. The Murder Mystery Dinner Train and some specials run about three hours, and Maple Weekend about five and a half."),
("How much are Arcade & Attica Railroad tickets?", "Regular steam excursions are $29 for adults 13 to 61, $22 for children 2 to 12 and $27 for seniors and military. Halloween, Easter and other theme trains are $31, $24 and $29, the Wonderland Express is $40, $33 and $38, and the Murder Mystery Dinner Train starts at $78."),
("What is the Arcade & Attica Railroad schedule?", "Regular steam trips run every weekend from Memorial Day weekend to the last full weekend of September. October brings fall foliage trains twice each weekend day and Senior rides on Wednesdays, then Haunted Halloween, and the Wonderland Express runs in November and December. Trains do not run daily; the calendar at aarailroad.com shows each date."),
("Is the Arcade & Attica Railroad a real steam train?", "Yes. Engine No. 18, a 2-8-0 built in 1920 by the American Locomotive Company, pulls the regular excursions, and the railroad says it is the only steam railroad in New York State running regular passenger trips. If No. 18 is down, a GE diesel takes the run."),
("Does the Arcade & Attica still haul freight?", "Yes. It is one of the last common carrier short lines running both freight and passenger trains every week, mostly farm products between Arcade and North Java. Its 44-ton GE diesels No. 111 and No. 112 handle the freight."),
("Where do you park for the Arcade & Attica Railroad?", "Parking is free in the Municipal Lot across the street behind the M&T Bank, entered from Church Street, or in the Liberty Street lot around the corner. Set your GPS to 278 Main Street, Arcade, NY 14009, not the railroad's name."),
("Can families sit together on the train?", "Only if you buy all the tickets in one order. Seats are assigned and every seat is sold, so the railroad asks groups to purchase together, and to buy the seat next to them if they do not want to sit beside a stranger."),
("Is the Arcade & Attica Railroad wheelchair accessible?", "Partly. It is not ADA accessible, but one designated coach has a lift for non-motorized wheelchairs, up to 300 pounds for rider and chair. Walkers do not fit the 20-inch aisles and not every trip can take a wheelchair, so call (585) 492-3100 before buying."),
("Are there restrooms on the train?", "No. Restrooms with changing stations are at Arcade Station and at Curriers Station, and every trip stops at Curriers."),
("Can I bring a stroller or food on the train?", "No. Strollers, luggage, coolers and backpacks are not allowed on the coaches, and outside food and drinks are not permitted unless an event says so. Snacks, hot dogs and drinks are sold at the station and at Curriers."),
("Can I get a refund on Arcade & Attica tickets?", "Trains run in any weather, and refunds are given if a train does not run. Special event tickets can be cancelled at least 48 hours ahead and reservation-only events like the murder mystery two weeks ahead, with a $10 fee on card refunds. Christmas tickets cannot be changed after purchase."),
("When was the Arcade & Attica Railroad founded?", "The line opened between Attica and Curriers Corners in 1880 as the narrow gauge Buffalo, Attica & Arcade. The Arcade and Attica Railroad Corporation formed in 1917, when 365 local people raised $79,000 to buy the line, and steam excursions began on July 27, 1962."),
("What train museums are near the Arcade & Attica Railroad?", "The Buffalo, Rochester and Pittsburgh Railway Museum in Orchard Park is about 23 miles away, the Salamanca Rail Museum about 30 miles, the Buffalo Transportation Pierce-Arrow Museum about 33 miles and the Medina Railroad Museum about 47 miles."),
]
esc = lambda s: s.replace('&', '&amp;').replace("'", '&#x27;')
faq = (f'<h2 id="faq">Arcade &amp; Attica Railroad: <em>{len(FAQ)} questions riders ask</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Santa&rsquo;s Wonderland Express'), ('story', 'The railroad its customers bought'), ('ride', 'Arcade to Curriers and back'),
    ('video', 'Video'), ('photos', 'Photos'), ('rides', 'Other trains and fares'), ('year', 'The year and ticket alerts'), ('kids', 'Which ride for which child'),
    ('before', 'Before you go'), ('nearby', 'Nearby rail stops'), ('faq', 'Questions riders ask')]) + '</ol></nav>'
assert 'id="video"' in VIDEO or 'aria-labelledby="video"' in VIDEO

# ---------- JSON-LD ----------
OLD_LD = re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O)
ld = json.loads(OLD_LD.group(1))
ld['@graph'] = [n for n in ld['@graph'] if n.get('@type') != 'Event']
ST = {"@type": "TrainStation", "name": "Arcade & Attica Railroad, Arcade Station", "address": {"@type": "PostalAddress", "streetAddress": "278 Main Street", "addressLocality": "Arcade", "addressRegion": "NY", "postalCode": "14009", "addressCountry": "US"}}
def off(p, name, url, av='InStock'): return {"@type": "Offer", "name": name, "price": p, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/" + av}
FHU = 'https://fareharbor.com/embeds/book/arcadeandatticarailroad/items/283227/'
trips_ld = [
 {"@type": "TouristTrip", "@id": U + "#trip-wonderland-express", "name": "Santa's Wonderland Express 2026", "description": "2 hour 20 minute round trip in heated vintage coaches from Arcade to a North Pole at Curriers Station: Santa, live reindeer, the Elf House, wish lists, face painting, and a gift for every child. November 21 to December 20, 2026; sold out as of December 8.", "touristType": ["Families", "Children"], "itinerary": ST, "provider": {"@id": U + "#operator"} if any(n.get('@id') == U + '#operator' for n in ld['@graph']) else {"@type": "Organization", "name": "Arcade & Attica Railroad"},
  "offers": [off(40, "Adult 13 to 61", FHU, 'SoldOut'), off(33, "Child 2 to 12", FHU, 'SoldOut'), off(38, "Senior 62+ or military", FHU, 'SoldOut')]},
 {"@type": "TouristTrip", "@id": U + "#trip-steam-excursion", "name": "Steam train excursion to Curriers", "description": "2 hour 20 minute round trip behind 1920 steam engine No. 18, weekends Memorial Day weekend to the last full weekend of September.", "touristType": ["Families", "Railfans"], "itinerary": ST,
  "offers": [off(29, "Adult 13 to 61", SITE + "train-rides/steam-engine-train-ride/"), off(22, "Child 2 to 12", SITE + "train-rides/steam-engine-train-ride/"), off(27, "Senior 62+ or military", SITE + "train-rides/steam-engine-train-ride/")]},
 {"@type": "TouristTrip", "@id": U + "#trip-fall-foliage", "name": "Fall Foliage steam train", "description": "October steam excursions, two trains each weekend day, Senior Fall Foliage rides on Wednesdays.", "touristType": ["Families", "Seniors"], "itinerary": ST,
  "offers": [off(29, "Adult 13 to 61", SITE + "train-rides/fall-foliage/"), off(27, "Senior 62+ or military", SITE + "train-rides/fall-foliage/")]}]
prov = {"@type": "Organization", "name": "Arcade & Attica Railroad", "url": SITE}
for t in trips_ld: t["provider"] = prov
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'Museum' in ts or 'TouristAttraction' in ts:
        n['telephone'] = "+1-585-492-3100"; n['priceRange'] = "$22 to $78"
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Thursday", "https://schema.org/Friday"], "opens": "17:00", "closes": "20:20", "validFrom": "2026-12-10", "validThrough": "2026-12-18", "description": "Santa's Wonderland Express evening departures at 5 and 6 pm (sold out)"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Saturday", "https://schema.org/Sunday"], "opens": "10:00", "closes": "20:20", "validFrom": "2026-12-12", "validThrough": "2026-12-20", "description": "Santa's Wonderland Express, six departures a day (sold out)"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Monday", "https://schema.org/Tuesday", "https://schema.org/Wednesday", "https://schema.org/Thursday"], "opens": "09:00", "closes": "15:00", "description": "Office hours"}]
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": "Santa's Wonderland Express 2026", "value": "Adults $40, children 2 to 12 $33, seniors and military $38, under 2 free on a lap"},
                                   {"@type": "PropertyValue", "name": "Steam excursion", "value": "Adults $29, children 2 to 12 $22, seniors and military $27"},
                                   {"@type": "PropertyValue", "name": "Theme trains", "value": "Adults $31, children $24, seniors and military $29"},
                                   {"@type": "PropertyValue", "name": "Ride length", "value": "2 hours 20 minutes round trip, Arcade to Curriers"}]
    if 'WebPage' in ts: n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
    if 'BlogPosting' in ts: n['dateModified'] = '2026-12-08'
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
              'NAMES={"wonderland-2027":"Santa\'s Wonderland Express 2027","opener":"Season Opener and summer steam","foliage":"Fall Foliage","halloween":"Haunted Halloween","easter":"Easter Bunny Express","mystery":"Murder Mystery and tastings"}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Arcade & Attica Railroad: Wonderland Express, steam rides and fares in Arcade, NY"'),
             ('"arkansas-missouri"', '"arcade-attica"'), ('"amx-1"', '"amx-aa-1"'), ('"ar-springdale"', '"ny-arcade"'),
             ('"Arkansas & Missouri Railroad"', '"Arcade & Attica Railroad"'), ('"Springdale"', '"Arcade"'), ('"Arkansas"', '"New York"'),
             ('"Pick at least one trip."', '"Tick at least one train."'),
             ('"The trips, cars and fares for the A&M train: "', '"Wonderland Express times, steam rides and fares for the Arcade & Attica: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-aax">
.rtt-post.rtt-post .amx ul.amx-time{list-style:none!important;margin:18px 0 8px!important;padding:0!important;border-left:4px solid var(--red)}
.rtt-post.rtt-post .amx .amx-time>li{display:grid;grid-template-columns:64px minmax(0,1fr);gap:0 14px;margin:0!important;padding:9px 0 9px 16px!important;border-bottom:1px solid var(--rule)}
.rtt-post.rtt-post .amx .amx-time>li::before,.rtt-post.rtt-post .amx .amx-time>li::marker{content:none!important;display:none!important}
.amx-time b{font:800 23px/1.05 "Archivo",sans-serif!important;font-stretch:66%!important;color:var(--red);font-variant-numeric:tabular-nums}
.amx-time span{font-size:15.5px;line-height:1.5}
.amx-tbl--times td.amx-tm{font:700 15px/1.6 "Nunito",sans-serif!important;font-stretch:100%!important;white-space:normal!important}
.amx-tbl--times td.amx-tm s{color:#8a7f75;text-decoration-thickness:2px}
.amx-tbl--times .aax-none{color:#a99f96;font-weight:600}
.amx-tbl--times table{min-width:0}
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
#people .amx-trip__act,.amx-dos .amx-link,.amx-dos .amx-btn{margin-top:8px}
#people .amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx-only{margin:22px 0 0}
#story .amx-prof svg text{font-size:17px!important}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult amx-page">\n' + toc + KIDCTA + '\n' + xmas + story + ride + VIDEO + PHOTOS + trips + year + kids + before + people + near + share
       + MORE + src + faq
       + '\n\n<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-new-york"><span aria-hidden="true">&larr;</span> All train museums in New York</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book', 'Bring Rally']:
    assert bad not in NEW.replace(LD, ''), bad
mine = xmas + story + ride + trips + year + kids + before + people + share + src + faq
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', mine)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
open(W + 'body.html', 'w').write(NEW)
allv = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
print('words', len(allv.split()), 'bytes', len(NEW), 'faq', len(FAQ))
