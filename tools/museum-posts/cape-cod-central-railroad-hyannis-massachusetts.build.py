# Cape Cod Central Railroad, Dec 8 2026: A&M (amx) design. Christmas first, then history, then the other trips.
# Keeps from the Oct 22 Museum Verified page: kids toggle + Rally's Train Explorer, verified certificate, glance/contact panel,
# passport, the custom Cape Cod Central coloring book, photo gallery, nearby, claim, more links, sources, 20 FAQs, crosslinks.
# Removes (RULE ZERO): look-inside flip book and the "Bring Rally along" section (book ad + generic coloring pages).
import re, json, html as H
W = '/home/claude/museum-work/cape-cod-central-railroad-hyannis-massachusetts/'
R = lambda n: open(W + n).read()
SLUG = 'cape-cod-central-railroad-hyannis-massachusetts'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
o = R('orig.html')

def cut(a, b, s=o):
    i = s.index(a); j = s.index(b, i); return s[i:j]

# ---------- pieces from the original ----------
top_end = o.index('\n<div class="rtt-mp-adult"><!-- /rtt-post: flip book')
top = o[:top_end]
rep = [
 ('Updated October 19, 2026 &middot; 17 min read', 'Updated December 8, 2026 &middot; 18 min read'),
 ('<span class="tag rtt-mp-status">', '<span class="tag rtt-mp-status">'),
 ('Regular trains February through October; THE POLAR EXPRESS Train Ride in November and December</span></p>', 'Regular trains February through October; THE POLAR EXPRESS Train Ride November and December; New Year&rsquo;s Eve dinner train</span></p>'),
 ('<dd>THE POLAR EXPRESS Train Ride, Myths and Legends', '<dd>THE POLAR EXPRESS Train Ride, New Year&rsquo;s Eve Dinner Train (new for 2026), Cape Cod Railfan Day (August), Myths and Legends'),
 ('Hours and prices as the railroad posts them, checked October 19, 2026.', 'Hours and prices as the railroad posts them, checked December 8, 2026.'),
]
rep.append(('<h2 data-say>I ride a train in my book, too!</h2><p data-say>In my book, I take my very first train ride to visit my grand-paw-rents, and Dad gives me a boost up the big train steps. On THE POLAR EXPRESS here, Standard Class seats are on double-decker cars, so little riders might need a boost up the steps too! Download my Cape Cod Central Railroad coloring book to keep exploring at home!</p>', '<h2 data-say>Color the Cape Cod Central trains at home</h2><p data-say>On THE POLAR EXPRESS here, Standard Class seats are on double-decker cars, so little riders might need a boost up the steps. Here is a coloring book made just for this railroad, so print it out and keep exploring at home.</p>'))
rep.append(('<a class="kz-btn kz-btn--ghost" href="https://www.amazon.com/dp/B0BLJG8VKL" target="_blank" rel="noopener">Get the book</a>', ''))
for a, b in rep:
    assert top.count(a) == 1 or a == b, a
    top = top.replace(a, b)

adult_old = o[o.index('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">'):]
kidcta = cut('<div class="rtt-mp-kidcta">', '<section class="rtt-mp-sec rtt-rv" aria-labelledby="story">')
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
gallery = gallery.replace('<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">', '<section class="rtt-mp-sec rtt-rv amx" aria-labelledby="photos">', 1)
near_old = near_old.replace('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '<section class="rtt-mp-sec rtt-rv amx" aria-labelledby="nearby">', 1)
assert 'rtt-mp-near' in near_old and 'rtt-lb' in gallery and 'data-mode="kids"' in kidcta

ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{SR}</a>'
al = lambda k, label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'
PE = 'https://www.capetrain.com/rides/the-polar-express-train-ride/'
PEFH = 'https://fareharbor.com/embeds/book/capecodcentralrailroad/items/372396/calendar/'
NYE = 'https://www.capetrain.com/rides/new-years-eve-cape-cod-dinner-train/'
NYEFH = 'https://fareharbor.com/embeds/book/capecodcentralrailroad/items/778460/calendar/'
RIDE = '/christmas-train-rides/massachusetts/polar-express-train-ride-buzzards-bay'
IMG = 'https://www.rallytakesthetrain.com/s/'

toc = '''<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol><li><a href="#christmas">Pajama trains from Buzzards Bay</a></li><li><a href="#nye">New Year&rsquo;s Eve dinner train</a></li><li><a href="#story">Twenty-seven miles that survived</a></li><li><a href="#fl9">Two FL9s come home</a></li><li><a href="#photos">Photos</a></li><li><a href="#rides">Riding the rest of the year</a></li><li><a href="#cars">Which car, which seat</a></li><li><a href="#year">The Cape Train calendar</a></li><li><a href="#kids">Matching the train to the child</a></li><li><a href="#depot">Depot day on the Cape</a></li><li><a href="#nearby">Nearby</a></li><li><a href="#faq">Questions families ask</a></li></ol></nav>'''

# ---------- 1. Christmas ----------
# FareHarbor calendar for item 372396, read December 8, 2026 (railroad's own booking system)
deps = [('Thu, Dec 10', None, None, None, 'One train only, at 6:00 pm (seats open)'),
        ('Fri, Dec 11', None, 'seats', 'seats', ''),
        ('Sat, Dec 12', 'seats', 'seats', 'seats', 'Matinee day'),
        ('Sun, Dec 13', 'seats', 'seats', 'seats', 'Matinee day'),
        ('Mon, Dec 14', None, 'seats', 'seats', ''),
        ('Tue, Dec 15', None, 'seats', 'seats', ''),
        ('Thu, Dec 17', None, 'seats', 'seats', 'No train Wednesday the 16th'),
        ('Fri, Dec 18', None, 'seats', 'seats', ''),
        ('Sat, Dec 19', 'seats', 'sold out', 'seats', 'The 4:30 is gone'),
        ('Sun, Dec 20', 'seats', 'sold out', 'seats', 'The 4:30 is gone'),
        ('Mon, Dec 21', None, 'seats', 'seats', ''),
        ('Tue, Dec 22', None, 'seats', 'seats', ''),
        ('Wed, Dec 23', None, 'seats', 'seats', 'Last night of the season')]
cell = lambda v: '<td class="ccx-none">no train</td>' if v is None else (f'<td class="ccx-out">{v}</td>' if v == 'sold out' else f'<td>{v}</td>')
board = ('<div class="amx-tbl ccx-board"><table><caption class="rtt-sr">THE POLAR EXPRESS Train Ride departures left from Buzzards Bay, December 2026</caption><thead><tr><th scope="col">Date</th><th scope="col">2:00 pm matinee</th><th scope="col">4:30 pm</th><th scope="col">7:00 pm</th><th scope="col">Notes</th></tr></thead><tbody>'
         + ''.join(f'<tr><th scope="row">{d}</th>{cell(a)}{cell(b)}{cell(c)}<td>{n}</td></tr>' for d, a, b, c, n in deps) + '</tbody></table></div>')

xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="ccx-xmas-h"><h2 id="ccx-xmas-h">Pajama trains from the Buzzards Bay depot</h2>
<p>December on the Cape Cod Central belongs to THE POLAR EXPRESS&trade; Train Ride, the licensed version of Chris Van Allsburg&rsquo;s story. It does not leave from Hyannis like most of the railroad&rsquo;s trains. It boards at the 1911 depot at 70 Main Street in Buzzards Bay, beside the canal and its lift bridge, which keeps the drive short for families coming over from Boston, Providence or the South Coast. Thirteen nights of it are left this year.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas" id="polar-express"><div class="amx-trip__n"><b>90</b><span>minutes, round trip</span></div><div class="amx-trip__b"><h3>THE POLAR EXPRESS Train Ride</h3><p class="amx-trip__k">Buzzards Bay, through December 23, 2026 &middot; 2:00 pm matinees on weekends, 4:30 and 7:00 pm trains most nights</p><p>A cast in costume runs the show car by car. The conductor punches every golden ticket, dancing chefs and waiters bring hot chocolate and Walker&rsquo;s Shortbread, and the book is read aloud while the train heads north to a North Pole whose location the railroad keeps secret. Santa and his elves step aboard there, and on the way back Santa greets each child with a sleigh bell, the first gift of Christmas. Everyone goes home with a souvenir golden ticket.</p><p>The 2:00 pm matinee is the same show in daylight, priced a little lower because the North Pole lights are less dramatic before dark. The railroad pitches it to families with small children who want an early dinner and a normal bedtime.</p><p class="amx-trip__fare">Standard Class from $54 for a child and $64 for an adult at the matinee; evenings $69 and $79. Babe-in-arms under 3, $10. Tickets are nonrefundable.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{RIDE}">Our Polar Express ride guide</a>{ext(PEFH, "Pick a date on the railroad&rsquo;s calendar", "amx-btn")}{ext(PE, "Railroad&rsquo;s Polar Express page")}</div></div></li>
</ol>
<h3 class="amx-h3">What is left, night by night</h3>
<p>Read from the railroad&rsquo;s own booking calendar on December 8. Every train below still had seats except the two Saturday and Sunday 4:30 pm trains on December 19 and 20. Thursdays are the odd ones out: the 10th runs a single 6:00 pm train.</p>
{board}
<p class="amx-note">Departures and sold-out marks from the Cape Cod Central Railroad booking calendar, checked December 8, 2026. Seats move fast in the last two weeks, so treat &ldquo;seats&rdquo; as &ldquo;seats when we looked.&rdquo;</p>
<div class="amx-show"><p><b>The one rule that trips families up</b><span>Buy every ticket in your party in the same class. Mixing, say, Standard for the kids and First for the grandparents puts you in different cars, and seats are assigned several days ahead, so the depot cannot fix it on the night.</span></p><a class="amx-btn amx-btn--go" href="#cars">Compare the classes</a></div>
</section>'''

nye = f'''<section class="rtt-mp-sec amx amx-trips" id="nye" aria-labelledby="ccx-nye-h"><h2 id="ccx-nye-h">New Year&rsquo;s Eve, with dinner back by seven</h2>
<p>New for 2026, and posted only in the first week of December: the railroad&rsquo;s first New Year&rsquo;s Eve Dinner Train. It is the regular four-course dinner train, dressed for the holidays and timed so you are back in Hyannis with the whole night ahead of you. Children 3 to 12 are welcome in First Class.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas" id="nye-dinner"><div class="amx-trip__n"><b>4</b><span>pm departure, Dec 31</span></div><div class="amx-trip__b"><h3>New Year&rsquo;s Eve Cape Cod Dinner Train</h3><p class="amx-trip__k">Hyannis station, 252 Main Street &middot; Thursday, December 31, 2026 &middot; about 3 hours, back around 7:00 pm</p><p>A starter grazing board, a seafood cioppino with a lingui&ccedil;a crostini, a choice of mains (swordfish and scallop brochette, braised duck, beef osso buco, butternut squash ravioli or a stuffed pepper) and chocolate pound cake. Children 3 to 12 choose chicken Alfredo or baked chicken. Meal choices are due when you book. Cocktail or holiday dress is encouraged but not required.</p><p class="amx-trip__fare">First Class $99.99 (1937 dining car or lower dome), Premium Class $139.99 (upstairs in the dome), Platinum Class $169.99 (1917 lounge car, 21 and over). Children $79.99, First Class only. Meal tax included; gratuity and drinks are not.</p><div class="amx-trip__act">{ext(NYEFH, "Book New Year&rsquo;s Eve", "amx-btn amx-btn--go")}{ext(NYE, "Menu and details")}</div></div></li>
</ol>
<p class="amx-note">From the railroad&rsquo;s New Year&rsquo;s Eve page and booking calendar, checked December 8, 2026; the calendar showed the 4:00 pm train open.</p></section>'''

# ---------- 2. History ----------
strip = '''<figure class="amx-prof" aria-labelledby="ccx-line-c"><svg viewBox="0 0 720 210" role="img" aria-labelledby="ccx-line-t ccx-line-d"><title id="ccx-line-t">The Cape Cod Central line from Hyannis to Buzzards Bay</title><desc id="ccx-line-d">A strip sketch of about 27 miles of track. Hyannis at the east end, then West Barnstable, Sandwich, the Cape Cod Canal Railroad Bridge and Buzzards Bay at the west end. The Polar Express boards at Buzzards Bay; excursions, dinner and New Year&#x27;s Eve trains board at Hyannis; Saturday excursions also stop at West Barnstable.</desc>
<path d="M136 20 C144 80 140 130 154 200 L194 200 C180 130 184 80 176 20 Z" fill="#1f3326" fill-opacity=".16"/>
<path d="M40 96 L680 96" stroke="#231c19" stroke-width="5" fill="none"/>
<path d="M40 96 L680 96" stroke="#fff" stroke-width="2" stroke-dasharray="4 10" fill="none"/>
<g fill="none" stroke="#8c1005" stroke-width="3"><path d="M150 58 L150 96 M178 58 L178 96 M150 62 L178 62"/></g>
<g class="amx-svg-dot"><circle cx="680" cy="96" r="9"/><circle cx="470" cy="96" r="7"/><circle cx="270" cy="96" r="7"/><circle cx="40" cy="96" r="9"/></g>
<g class="amx-svg-l"><text x="680" y="76" text-anchor="end">Hyannis</text><text x="470" y="76" text-anchor="middle">West Barnstable</text><text x="270" y="76" text-anchor="middle">Sandwich</text><text x="164" y="44" text-anchor="middle">1935 lift bridge</text><text x="22" y="76">Buzzards Bay</text><text x="200" y="190">Cape Cod Canal</text></g>
<g class="amx-svg-trip"><text x="680" y="124" text-anchor="end">excursions, dinner, New Year&#x27;s Eve</text><text x="470" y="152" text-anchor="middle">Saturday excursions</text><text x="22" y="124">Polar Express, canal trips</text></g></svg>
<figcaption id="ccx-line-c">A sketch, not to scale. About 27 miles of former New Haven track; North Falmouth is a summer flag stop for a few Friday dinner trains.</figcaption></figure>'''

story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="ccx-story-h"><h2 id="ccx-story-h">Twenty-seven miles that survived</h2>
<p>Most of the Cape&rsquo;s railroad is gone. You can ride a bike down much of it, on the Cape Cod Rail Trail and the Shining Sea Bikeway, which is what became of the old right of way once the tracks came up. The Cape Cod Central runs on the piece that was left: about 27 miles of former New Haven Railroad main line between Hyannis and Buzzards Bay, owned today by the Massachusetts Department of Transportation.</p>
<p>The rails reached the Cape in 1848, when service was extended to Sandwich. Glass paid for it at first, since the Boston &amp; Sandwich Glass Company needed freight, but people wanted to ride too, and the line kept pushing east. By 1887, 39 years after that first train, it connected 14 of the Cape&rsquo;s 15 towns. From 1854 until 1959 the owners changed from the Cape Cod Railroad to the Old Colony Railroad to the New Haven Railroad. An earlier company called the Cape Cod Central Railroad ran from 1861 to 1868; today&rsquo;s railroad borrowed the name but has no connection to it.</p>
{strip}
<blockquote class="amx-pull"><p>The railroad&rsquo;s own line for it: parts of the Cape you can only reach by rail.</p></blockquote>
<p>After World War II the trains thinned out, and by 1959 year-round passenger service on the Cape was over. Forty years later, in 1999, the current Cape Cod Central Railroad was founded to put passengers back on the surviving main line. It belongs to Cape Rail, Inc., which also runs the Massachusetts Coastal Railroad, a freight line known as Mass Coastal; between them they cover about 100 miles of track.</p>
<ul class="amx-cal" role="list"><li><b>1848</b><span>Rail service reaches Sandwich, for the Boston &amp; Sandwich Glass Company.</span></li><li><b>1861 to 1868</b><span>The first, unrelated Cape Cod Central Railroad.</span></li><li><b>1887</b><span>The line links 14 of the Cape&rsquo;s 15 towns.</span></li><li><b>1892</b><span>Gray Gables Station is built for President Grover Cleveland&rsquo;s summer home; retired in 1940, it still stands as a museum.</span></li><li><b>1911</b><span>West Barnstable station and the Buzzards Bay dispatch tower and depot go up.</span></li><li><b>1935</b><span>The Cape Cod Canal Railroad Bridge opens, called by the railroad the second longest of its kind in the world.</span></li><li><b>1959</b><span>Year-round passenger service on the Cape ends.</span></li><li><b>1999</b><span>Today&rsquo;s Cape Cod Central Railroad is founded.</span></li><li><b>2014</b><span>The Cape Cod Canal turns 100.</span></li><li><b>2018</b><span>Two New Haven FL9 locomotives come back to the Cape.</span></li></ul>
<h3 class="amx-h3">The bridge, the bogs and the old stations</h3>
<p>The signature run is the narrated Cape Cod Excursion out of Hyannis and West Barnstable, about two hours through West Barnstable and Sandwich to the canal and back, past sand dunes, salt marshes, glimpses of the bay and cranberry bogs, while the narrator covers the canal&rsquo;s history and how cranberries are harvested. From Buzzards Bay the Canal Excursion crosses the 1935 lift bridge and follows the canal to Sandwich. Ships have the right of way there: if canal traffic keeps the bridge raised, a train may wait, and once in a while it skips the crossing.</p>
<dl class="amx-roster"><div><dt><b>Canal Railroad Bridge</b><span>1935, Buzzards Bay</span></dt><dd>The lift span carries dinner and canal trains across the Cape Cod Canal; the railroad calls it the second longest bridge of its kind in the world.</dd></div><div><dt><b>West Barnstable station</b><span>1911, Route 149</span></dt><dd>Doubles as the small West Barnstable Train Station and Museum, open on Saturdays in season, at 2469 Meetinghouse Way.</dd></div><div><dt><b>Buzzards Bay tower and depot</b><span>1911, 70 Main Street</span></dt><dd>Anchor the railroad&rsquo;s western end by the canal, and the tower gets wrapped in lights for the Polar Express.</dd></div><div><dt><b>Gray Gables Station</b><span>1892, retired 1940</span></dt><dd>Built for Grover Cleveland&rsquo;s summer home, retired in 1940 and kept standing as a museum.</dd></div><div><dt><b>Cranberry bogs and marsh</b><span>along the line</span></dt><dd>Stretches that the railroad says can only be seen by rail, which is half the reason to ride.</dd></div></dl></section>'''

fl9 = f'''<section class="rtt-mp-sec amx" id="fl9" aria-labelledby="ccx-fl9-h"><h2 id="ccx-fl9-h">Two FL9s come home</h2>
<p>The engines up front are part of the story. The railroad runs two New Haven FL9 locomotives, and these two pulled trains on this same line in the 1950s and 1960s. Cape Rail bought them in 2018 and brought them back, still in New Haven colors. Behind them, every car in the fleet was built between 1917 and 1990: double-decker coaches for Polar Express Standard Class, renovated 1937 dining cars, full-length dome cars numbered 508 and 1394 with panoramic upper windows, the Sandy Neck and Great Island table cars, and the 1917 club car called the Cape Codder with four booths, lounge chairs and a leather-wrapped bar.</p>
<figure class="amx-ph"><img src="{IMG}bk9zvlmh4gx67m63u1z4bs66yytu5x" width="1600" height="1200" alt="A locomotive in New Haven red, white and black with a holiday wreath on its nose, on the tracks at Buzzards Bay with the canal lift bridge behind it at sunset" loading="lazy" decoding="async"><figcaption>Wreath on the nose at Buzzards Bay, with the 1935 lift bridge behind. <span>Photo: Cape Cod Central Railroad</span></figcaption></figure>
<p>Once a year the yard opens to everyone. The fifth Cape Cod Railfan Day, on August 15, 2026, ran trains into the Hyannis yard from Bourne, Sandwich and West Barnstable, with the engine roster lined up for photos, caboose rides, a model train display and an ice cream truck. Adults paid $35 to $60 depending on class, and children 9 and under rode free. No 2027 date is posted yet.</p></section>'''

# ---------- 3. Booking ----------
rides = f'''<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="ccx-rides-h"><h2 id="ccx-rides-h">Riding the Cape the rest of the year</h2>
<p>Regular trains run from February&rsquo;s Valentine&rsquo;s trains through October, nearly all from Hyannis, with a few dinner and canal trains from Buzzards Bay. Every 2027 train on the list below says the same thing right now: tickets open in January, and Easter in late January.</p>
<ol class="amx-list" role="list">
<li class="amx-trip" id="excursion"><div class="amx-trip__n"><b>2</b><span>hours, narrated</span></div><div class="amx-trip__b"><h3>Cape Cod Excursion</h3><p class="amx-trip__k">Hyannis on Thursdays and Saturdays, plus summer Wednesdays (2&frac12; hours); West Barnstable on Saturdays (about 1 hour 10 minutes)</p><p>The best first ride with children: short, narrated, all ages, and the cheapest way onto the train. Upstairs dome seats cost more and are worth it for the marsh views.</p><p class="amx-trip__fare">Standard $29.99 adults, $24.99 children 3 to 12; First Class $39.99 and $34.99; Premium (dome) $54.99 and $49.99.</p><div class="amx-trip__act">{ext("https://www.capetrain.com/rides/cape-cod-excursion-hyannis-west-barnstable/", "Excursion details", "amx-btn amx-btn--go")}</div></div></li>
<li class="amx-trip" id="canal"><div class="amx-trip__n"><b>2</b><span>hours, over the bridge</span></div><div class="amx-trip__b"><h3>Canal Excursion from Buzzards Bay</h3><p class="amx-trip__k">Narrated, across the lift bridge and along the canal to Sandwich</p><p>For the bridge. A narrator walks through the history of the Cape Cod Canal while the train runs beside it.</p><p class="amx-trip__fare">From $39.99 as listed on the railroad&rsquo;s ride page.</p><div class="amx-trip__act">{ext("https://www.capetrain.com/rides/cape-cod-canal-excursion/", "Canal trip details", "amx-btn")}</div></div></li>
<li class="amx-trip" id="dinner"><div class="amx-trip__n"><b>4</b><span>courses, 3 hours</span></div><div class="amx-trip__b"><h3>Cape Cod Dinner Train</h3><p class="amx-trip__k">The railroad&rsquo;s most popular train &middot; 2026 ran Thursdays at 5:30 pm and Saturdays at 5:00 or 4:30 pm from Hyannis, Fridays at 6:00 pm from Buzzards Bay, and two Fridays from North Falmouth</p><p>A fresh four-course meal on white linens to soft music, with menus that change from late spring to summer to fall, and the train often crosses the canal bridge. Smart casual dress, a full bar with drinks sold separately, and children allowed in First Class only.</p><p class="amx-trip__fare">First Class $99.99, Premium $139.99, Platinum (21+) $169.99; children $79.99. A private table is $40 extra; parties of 8 or more get an automatic 18% gratuity.</p><div class="amx-trip__act">{ext("https://www.capetrain.com/rides/cape-cod-dinner-train/", "Dinner train details", "amx-btn amx-btn--go")}</div></div></li>
<li class="amx-trip" id="brunch"><div class="amx-trip__n"><b>3</b><span>courses, midday</span></div><div class="amx-trip__b"><h3>Lunch, Sunday brunch and Jazz brunch</h3><p class="amx-trip__k">2&frac12; to 3 hours from Hyannis, all ages</p><p>The weekday Luncheon Train, the Sunday Brunch Train and the Jazz Sunday Brunch Train with a live quartet, plus holiday brunches for Valentine&rsquo;s weekend, St. Patrick&rsquo;s, Easter, a May Fiesta for Cinco de Mayo, Mother&rsquo;s Day and Father&rsquo;s Day. Unlike dinner, children can sit upstairs in Premium here.</p><p class="amx-trip__fare">From $74.99. Private table option $30.</p><div class="amx-trip__act">{ext("https://www.capetrain.com/rides/cape-cod-sunday-brunch-train/", "Brunch details", "amx-btn")}{ext("https://www.capetrain.com/rides/jazz-brunch-train/", "Jazz brunch")}</div></div></li>
<li class="amx-trip" id="grownups"><div class="amx-trip__n"><b>21</b><span>and over</span></div><div class="amx-trip__b"><h3>Grown-up nights: beer, wine and a murder</h3><p class="amx-trip__k">Rails &amp; Ales and the Buzzards Bay wine tasting train are 21+; the Murder Mystery Dinner Train is 13+</p><p>The Rails &amp; Ales beer tasting train runs about three hours; the Gourmet Wine Tasting Train leaves Buzzards Bay at 5:30 pm. The Murder Mystery Dinner Train, new in 2026, serves four courses while a crime unfolds around you, with First Class in the 1937 dining car or lower dome, Premium upstairs and Platinum in the 1917 lounge car.</p><p class="amx-trip__fare">Rails &amp; Ales from $79.99, wine train $99.99, Murder Mystery from $114.99 (Premium $154.99, Platinum $184.99).</p><div class="amx-trip__act">{ext("https://www.capetrain.com/murder-mystery-dinner-train/", "Murder Mystery details", "amx-btn")}</div></div></li>
</ol>
<p class="amx-note">Fares and 2026 schedules from capetrain.com and the railroad&rsquo;s FareHarbor listings, checked December 8, 2026. 2027 dates are not posted yet.</p></section>'''

cars = f'''<section class="rtt-mp-sec amx" id="cars" aria-labelledby="ccx-cars-h"><h2 id="ccx-cars-h">Which car, which seat</h2>
<p>On this railroad the class you buy is the car you sit in, and on THE POLAR EXPRESS each class is its own car. Here is how the Christmas train&rsquo;s classes line up, child and adult, matinee against evening.</p>
<div class="amx-tbl amx-fares"><table><caption class="rtt-sr">THE POLAR EXPRESS Train Ride fares by class, Cape Cod Central Railroad, 2026</caption><thead><tr><th scope="col">Class</th><th scope="col">Matinee</th><th scope="col">Evening</th><th scope="col">Sold as</th><th scope="col">Where you sit</th></tr></thead><tbody>
<tr><th scope="row">Standard</th><td>$54 / $64</td><td>$69 / $79</td><td>child / adult</td><td>Rows of 2 and 3 seats in a double-decker car; stairs, no wheelchairs</td></tr>
<tr><th scope="row">First</th><td>$89 / $99</td><td>$104 / $114</td><td>child / adult</td><td>Groups of four by a window, no table; Polar Express tumbler; wheelchairs of any size, accessible restrooms</td></tr>
<tr><th scope="row">Deluxe 4-top</th><td>$390</td><td>$440</td><td>whole table</td><td>Table for four in a 1937 car or the lower dome; tumbler included</td></tr>
<tr><th scope="row">Premium 4-top</th><td>$435</td><td>$535</td><td>whole table</td><td>Booth upstairs in a dome car, 6 steps up; ceramic mug included</td></tr>
<tr><th scope="row">Premium 6-top</th><td>$695</td><td>$795</td><td>whole table</td><td>Only one per dome car, two dome cars in all</td></tr>
<tr><th scope="row">Lounge chair</th><td>$115 / $125</td><td>$115 / $125</td><td>child / adult</td><td>Open seating in the 1917 club car</td></tr>
<tr><th scope="row">Platinum 4-top</th><td>$550</td><td>$550</td><td>whole table</td><td>Fixed booths in the 1917 club car, snug</td></tr>
<tr><th scope="row">Babe-in-arms</th><td>$10</td><td>$10</td><td>under 3</td><td>On an adult&rsquo;s lap; gets a bell, cookie and cocoa, not the cup or mug</td></tr>
</tbody></table></div>
<p class="amx-note">From the railroad&rsquo;s Polar Express page, checked December 8, 2026. Child means 3 to 12, adult 13 and up. Tables hold at most four (or six) people not counting lap babies, so a party of five needs two tables or plain seats.</p>
<figure class="amx-ph"><img src="{IMG}d0w9eu1f9223yba54sv93xim0kv1jg" width="720" height="480" alt="Tables set with white linens on the upper level of a dome car under curved glass windows" loading="lazy" decoding="async"><figcaption>Upstairs in a dome car, where Premium Class sits. <span>Photo: Cape Cod Central Railroad</span></figcaption></figure>
<p>For dinner and brunch the classes are simpler. First Class is the renovated 1937 dining car or a booth downstairs in the dome; Premium is the upper level of a full-length dome; Platinum is the Cape Codder, the 1917 club car, for 21 and over. Every class gets the same meal. Tables seat four, and small parties may share unless they buy the private table option.</p></section>'''

year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="ccx-year-h"><h2 id="ccx-year-h">The Cape Train calendar</h2>
<p>The railroad releases each season in one go, and nearly all of 2027 goes on sale in January. This is how the year has run, from the railroad&rsquo;s own listings.</p>
<ul class="amx-cal" role="list"><li><b>February</b><span>Valentine&rsquo;s Day dinner (ages 12 and up) and a Valentine&rsquo;s weekend Sunday brunch from Hyannis.</span></li><li><b>March</b><span>St. Patrick&rsquo;s weekend Sunday brunch; in 2026 a special Saturday dinner train on March 21.</span></li><li><b>April</b><span>Easter Sunday brunch; tickets open in late January.</span></li><li><b>May and June</b><span>The May Fiesta brunch, Mother&rsquo;s Day and Father&rsquo;s Day brunches; Saturday dinner trains start in late May.</span></li><li><b>Summer</b><span>Excursions Thursday and Saturday, Wednesday excursions in June to August, dinner trains from Hyannis, Buzzards Bay and North Falmouth.</span></li><li><b>August</b><span>Cape Cod Railfan Day in the Hyannis yard (August 15 in 2026).</span></li><li><b>October</b><span>Last regular trains, then the <a href="https://www.capetrain.com/halloweenlegends/" target="_blank" rel="noopener">Myths and Legends of Cape Cod Halloween Train<span class="rtt-sr"> (opens in a new tab)</span></a>, a 2 to 2&frac12; hour folklore ride for all ages that started in 2026, and the Murder Mystery Dinner Train.</span></li><li><b>Nov and Dec</b><span>THE POLAR EXPRESS Train Ride from Buzzards Bay, then the New Year&rsquo;s Eve dinner.</span></li></ul>
<div class="amx-trip__act">{al("ccc-polar-2027", "Tell me when 2027 Polar Express tickets open")}{al("ccc-dinner-2027", "Tell me when dinner trains open")}</div>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="ccx-alert-h"><h3 id="ccx-alert-h">Get a note when the Cape Cod tickets drop</h3><p>Pick the trains you care about. We send one short email when the railroad opens booking, and nothing in between.</p>
<fieldset><legend class="rtt-sr">Which trains</legend><label><input type="checkbox" name="s" value="ccc-polar-2027" checked><span>THE POLAR EXPRESS 2027</span></label><label><input type="checkbox" name="s" value="ccc-dinner-2027"><span>2027 dinner trains</span></label><label><input type="checkbox" name="s" value="ccc-valentine-2027"><span>Valentine&rsquo;s and spring brunches</span></label><label><input type="checkbox" name="s" value="ccc-railfan-2027"><span>Railfan Day 2027</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the note</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This comes from Rally Takes the Train; the railroad does not see your address. Each note has a one-click way out. <a href="/privacy">Our privacy page</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>'''

# ---------- 4. Kids, depot, nearby, share ----------
kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="ccx-kids-h"><h2 id="ccx-kids-h">Matching the train to the child</h2>
<ul class="amx-age" role="list"><li><b>Under 3</b><span>Babe-in-arms on the Polar Express is $10, and the baby still gets a bell, cocoa and a cookie. The 2:00 pm matinee keeps naps and bedtime intact. Standard Class means carrying a sleeping toddler up double-decker stairs, so First Class is kinder.</span></li><li><b>Ages 3 to 7</b><span>The prime Polar Express age: they believe in the bell. Pajamas are the dress code, but closed-toe shoes, not slippers. In summer, the two-hour narrated excursion is the right length, and the Myths and Legends train in October is gentle enough for this age.</span></li><li><b>Ages 8 to 12</b><span>The canal bridge going up and down, the FL9s and a dome seat upstairs. Railfan Day in August, when kids 9 and under ride free, is the best day of the year for a child who wants to see engines up close.</span></li><li><b>Teens</b><span>The Murder Mystery Dinner Train takes 13 and up. Dinner trains allow children 3 to 12 in First Class only.</span></li></ul>
<p>All the railcars are heated and each Polar Express car has a bathroom. The cookies are not guaranteed nut free; you can bring your own treat and the dancing chefs will deliver it to your child so nobody feels left out.</p></section>'''

MAPB = 'https://www.google.com/maps/search/?api=1&amp;query=70%20Main%20Street%2C%20Buzzards%20Bay%2C%20MA%2002532'
MAPH = 'https://www.google.com/maps/search/?api=1&amp;query=252%20Main%20Street%2C%20Hyannis%2C%20MA%2002601'
depot = f'''<section class="rtt-mp-sec amx" id="depot" aria-labelledby="ccx-depot-h"><h2 id="ccx-depot-h">Depot day on the Cape</h2>
<div class="amx-depots"><div><h3>Buzzards Bay depot</h3><p>70 Main Street, Buzzards Bay, MA 02532. THE POLAR EXPRESS, canal excursions and summer Friday dinners. Free parking at the station, a ticket office and Will Call, a gift shop with official Polar Express merchandise, a Letters to Santa station and restrooms.</p><a class="amx-link" href="{MAPB}" target="_blank" rel="noopener">Directions{SR}</a></div><div><h3>Hyannis station</h3><p>252 Main Street, Hyannis, MA 02601. Excursions, lunch, brunch, dinner and the New Year&rsquo;s Eve train. Wheelchairs to the car and a ramp up to a high-level platform.</p><a class="amx-link" href="{MAPH}" target="_blank" rel="noopener">Directions{SR}</a></div><div><h3>West Barnstable and the rest</h3><p>West Barnstable station, 2469 Meetinghouse Way on Route 149, for Saturday excursions and the small museum. North Falmouth is a trackside flag stop at County Road for two summer dinner trains, with parking in the Shining Sea Bike Path lot. Sandwich station on Jarves Street is used for charters and Railfan Day.</p></div></div>
<h3 class="amx-h3">Polar Express night, step by step</h3>
<ul class="amx-dos" role="list"><li><b>Getting there.</b> From Boston take Route 3 south to Exit 1A before the Sagamore Bridge, then Route 6 west to the Buzzards Bay rotary and follow signs to Main Street; the depot is a mile down on the left. From Rhode Island or Connecticut take Route 25 to Exit 3 just before the Bourne Bridge.</li><li><b>When to arrive.</b> 45 to 60 minutes early. Boarding starts 30 minutes before departure and the train cannot wait. Do not come much earlier than that: the cars from the previous train are still in the lot.</li><li><b>Tickets.</b> Nothing is mailed. Give your name at Will Call, which opens two hours before the first train of the day, and have the confirmation email handy.</li><li><b>Weather.</b> It runs in rain or snow. If the railroad ever has to cancel, you get a refund or a new date; road trouble on your side is not covered.</li><li><b>Changing plans.</b> No refunds. Call at least four days ahead to reschedule; cancellations get a gift card good for seven years on any train.</li><li><b>Discounts.</b> 10% for military and first responders (bring ID) and 10% for groups of 25 or more on one payment, booked at (508) 771-0004.</li><li><b>Wheelchairs.</b> Choose &ldquo;First Class &ndash; Wheelchair&rdquo; at checkout; a lift is available and two First Class cars have ADA restrooms. Dining trains take chairs up to 26 inches wide and have no ADA restrooms; the ADA liaison is at (508) 817-5054.</li></ul>
<p>Reservations answers at (888) 797-7245 from 9 am to 5 pm, seven days a week; January to April the office is thinly staffed, so email info@capetrain.com or reservations@capetrain.com and allow two or three business days.</p></section>'''.replace('&ldquo;First Class &ndash; Wheelchair&rdquo;', '&ldquo;First Class, Wheelchair&rdquo;')

crew = '''<section class="rtt-mp-sec amx" id="people" aria-labelledby="ccx-crew-h"><h2 id="ccx-crew-h">Groups, charters and the crews</h2>
<p>Cape Rail, Inc. runs the passenger trains and the Mass Coastal freight line with the same people: train crews, narrators, chefs and a reservations team that keep things moving from Valentine&rsquo;s Day to the Polar Express. Groups of 25 or more get a discount and can hold receptions, birthdays, reunions, office parties and weddings on lunch, brunch, dinner or excursion trains through the group form. Wholesale tours, hospitality accounts and charters go to Kaylene Jablecki at (508) 771-0004 or kaylene@capetrain.com. The railroad posts job openings on its contact page and sets aside a fixed number of tickets each year for charity donation requests. For freight, Mass Coastal is at (508) 291-0685.</p></section>'''

near = near_old.replace('<h2 id="nearby">Off-Cape rail stops for another day</h2>', '<h2 id="nearby">Off-Cape rail stops for another day</h2>')
share = '''<aside class="amx amx-share amx-share--plain" aria-labelledby="ccx-share-h" data-ke-skip><div><h2 id="ccx-share-h">Planning this with the grandparents?</h2><p>Send them the Polar Express nights that are left, the class chart and the depot tips in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button><a class="amx-chip" data-amx-share="sms" data-ke-skip data-no-rbo href="#">Text</a><a class="amx-chip" data-amx-share="whatsapp" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">WhatsApp</a><a class="amx-chip" data-amx-share="facebook" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Facebook</a><a class="amx-chip" data-amx-share="pinterest" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Pinterest</a><a class="amx-chip" data-amx-share="email" data-ke-skip data-no-rbo href="#">Email</a><a class="amx-chip" data-amx-share="x" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">X</a><a class="amx-chip" data-amx-share="threads" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Threads</a><a class="amx-chip" data-amx-share="bluesky" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Bluesky</a><a class="amx-chip" data-amx-share="reddit" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Reddit</a></div></div></aside>'''

li = lambda href, t: f'<li><a href="{href}" target="_blank" rel="noopener">{t}<span class="rtt-sr">(opens in a new tab)</span></a></li>'
old_tail = '</ul><p>Everything on this page comes from the railroad&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.</p>'
assert old_tail in src_old
src = src_old.replace(old_tail, li(PE, 'THE POLAR EXPRESS Train Ride: classes, fares and policies')
    + li('https://www.capetrain.com/about/polar-express-frequently-asked-questions/', 'Polar Express frequently asked questions')
    + li(NYE, 'New Year&rsquo;s Eve Cape Cod Dinner Train')
    + li('https://www.capetrain.com/rides/cape-cod-dinner-train/', 'Cape Cod Dinner Train: fares and 2026 schedule')
    + li('https://www.capetrain.com/about/', 'About us and our history')
    + li('https://www.capetrain.com/railfan-day/', 'Cape Cod Railfan Day')
    + li('https://fareharbor.com/embeds/book/capecodcentralrailroad/items/calendar/', 'Booking calendar (FareHarbor)')
    + '</ul><p>Everything here comes from the railroad&rsquo;s own website, booking calendar and social pages and, for some history, Wikipedia. First checked October 19, 2026, reviewed by the railroad October 22, and checked again December 8, 2026.</p>')

# ---------- FAQ ----------
faq = []
for q, a in faq_old:
    a = a.replace('As of October 2026, the narrated', 'As of December 2026, the narrated')
    a = a.replace('As of October 2026, fares start at $99.99.', 'As of December 2026, fares start at $99.99 for First Class, $139.99 for Premium and $169.99 for the 21+ Platinum lounge car; children 3 to 12 are $79.99.')
    a = a.replace('Tickets for 2026 are on sale.', 'Tickets for the remaining 2026 dates, through December 23, are on sale.')
    a = a.replace('As of October 2026, regular Standard Class fares are $69 for children 3 to 12 and $79 for adults, with matinee Standard Class at $54 and $64 and cheaper opening weekend fares November 20 to 22.', 'As of December 2026, evening Standard Class fares are $69 for children 3 to 12 and $79 for adults, and the 2:00 pm matinee is $54 and $64; opening weekend, November 20 to 22, was cheaper.')
    a = a.replace('and Sandwich Depot at 38 Jarves Street is used for charters.', 'and Sandwich station on Jarves Street (42 Jarves Street on the railroad&rsquo;s 2026 Railfan Day page) is used for charters.')
    a = a.replace('The railroad does not post parking details on its main pages. Each ticket is tied to a departure depot, either Hyannis at 252 Main Street or Buzzards Bay at 70 Main Street, so check your confirmation and the ride&#x27;s page, or call (888) 797-7245, before you leave for the station.', 'For THE POLAR EXPRESS, parking is free at the Buzzards Bay depot, 70 Main Street; arrive 45 to 60 minutes early, but not much earlier, because the lot is still full from the previous train. Other trains board at Hyannis, 252 Main Street, or Buzzards Bay, so check which depot is on your confirmation, or call (888) 797-7245.')
    a = a.replace('As of October 2026, the reservations department', 'As of December 2026, the reservations department')
    a = a.replace('The railroad does not list a railfan day among its current rides. Its posted events focus on excursions, dining trains, Halloween trains and THE POLAR EXPRESS. For news of special events, check the upcoming rides on capetrain.com or follow the railroad&#x27;s Facebook page, or email info@capetrain.com to ask.', 'Yes. The fifth annual Cape Cod Railfan Day was August 15, 2026, with trains into the Hyannis yard from Bourne, Sandwich and West Barnstable, the locomotive roster on display and caboose rides. Adults 10 and up paid $35 to $60 by class and children 9 and under rode free. The 2027 date is not posted yet.')
    a = a.replace('As of October 2026, the fall lineup includes the new Myths and Legends of Cape Cod Halloween train, from $29.99, and a Murder Mystery Dinner Train on October 29 and 31. THE POLAR EXPRESS Train Ride starts November 20. Easter brunch opens the next regular season.', 'As of December 8, 2026, THE POLAR EXPRESS Train Ride runs from Buzzards Bay through December 23, and the first New Year&rsquo;s Eve Dinner Train leaves Hyannis at 4:00 pm on December 31. The 2027 season starts with Valentine&rsquo;s trains in February, and tickets open in January.')
    faq.append((q, a))
joined = ''.join(a for q, a in faq)
for bad in ('October 2026', '38 Jarves', 'does not list a railfan day', 'does not post parking'):
    assert bad not in joined, bad
faq[6:6] = [
 ('Which Polar Express dates are left at Cape Cod Central?', 'On December 8, 2026 the railroad&rsquo;s calendar showed trains on December 10 to 15 and 17 to 23, with 2:00 pm matinees on the weekends of December 12 and 13 and 19 and 20. Every train had seats except the 4:30 pm trains on December 19 and 20, which were sold out. December 23 is the last night.'),
 ('Is the Polar Express matinee worth it?', 'It is the same show at a lower fare; the only difference is daylight, so the North Pole lights look less dramatic. The railroad recommends it for families with young children who want an early dinner and bedtime. It runs at 2:00 pm on select weekend dates.'),
 ('Does the Cape Cod Central have a New Year&rsquo;s Eve train?', 'Yes, for the first time in 2026. The New Year&rsquo;s Eve Dinner Train leaves Hyannis station at 4:00 pm on December 31 and is back around 7:00 pm, with a four-course dinner. First Class is $99.99, Premium $139.99 and Platinum (21+) $169.99; children 3 to 12 ride in First Class for $79.99.'),
]
faq.insert(11, ('Can I cancel Cape Cod Central Polar Express tickets?', 'No refunds. Call (888) 797-7245, option 3, at least four days before your trip to reschedule; if you cancel, the railroad issues a gift card good for seven years on any excursion, dining or Polar Express train. If the railroad cannot run the train, you get a full refund or a new date.'))
assert len(faq) == 24, len(faq)
faq_html = '<h2 id="faq">Cape Cod Central Railroad: <em>24 questions before you ride</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(faq, 1)) + '</div>'

# ---------- structured data ----------
g = json.loads(ldm.group(1))
txt = lambda h: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', h))).strip()
g['@graph'] = [n for n in g['@graph'] if n.get('@type') != 'Event']
pe_offers = [('Standard Class matinee, child 3 to 12', '54'), ('Standard Class matinee, adult', '64'), ('Standard Class evening, child 3 to 12', '69'), ('Standard Class evening, adult', '79'),
             ('First Class matinee, child', '89'), ('First Class matinee, adult', '99'), ('First Class evening, child', '104'), ('First Class evening, adult', '114'),
             ('Deluxe Class 4-top table, matinee', '390'), ('Deluxe Class 4-top table, evening', '440'), ('Premium Class 4-top table, matinee', '435'), ('Premium Class 4-top table, evening', '535'),
             ('Premium Class 6-top table, matinee', '695'), ('Premium Class 6-top table, evening', '795'), ('Reserved lounge chair, child', '115'), ('Reserved lounge chair, adult', '125'),
             ('Platinum Class 4-top table', '550'), ('Babe-in-arms, under 3', '10')]
BB = {'@type': 'Place', 'name': 'Buzzards Bay depot', 'address': {'@type': 'PostalAddress', 'streetAddress': '70 Main Street', 'addressLocality': 'Buzzards Bay', 'addressRegion': 'MA', 'postalCode': '02532', 'addressCountry': 'US'}}
HY = {'@type': 'Place', 'name': 'Hyannis station', 'address': {'@type': 'PostalAddress', 'streetAddress': '252 Main Street', 'addressLocality': 'Hyannis', 'addressRegion': 'MA', 'postalCode': '02601', 'addressCountry': 'US'}}
OP = {'@id': U + '#operator'}
trips = [
 {'@type': 'TouristTrip', '@id': U + '#trip-polar-express', 'name': 'THE POLAR EXPRESS Train Ride, Cape Cod Central Railroad', 'description': 'A 90-minute round trip from Buzzards Bay to the North Pole with golden tickets, hot chocolate, Walker’s Shortbread, the story read aloud and a sleigh bell from Santa. 2026 departures through December 23 at 2:00 pm (select weekends), 4:30 pm and 7:00 pm.', 'provider': OP, 'touristType': 'Families', 'itinerary': BB, 'url': PE,
  'offers': [{'@type': 'Offer', 'name': n, 'price': p, 'priceCurrency': 'USD', 'url': PE, 'availability': 'https://schema.org/InStock', 'validThrough': '2026-12-23T19:00:00-05:00'} for n, p in pe_offers]},
 {'@type': 'TouristTrip', '@id': U + '#trip-new-years-eve', 'name': 'New Year’s Eve Cape Cod Dinner Train', 'description': 'Four-course dinner train from Hyannis at 4:00 pm on December 31, 2026, back around 7:00 pm.', 'provider': OP, 'itinerary': HY, 'url': NYE,
  'offers': [{'@type': 'Offer', 'name': n, 'price': p, 'priceCurrency': 'USD', 'url': NYE, 'availability': 'https://schema.org/InStock'} for n, p in (('First Class, 13+', '99.99'), ('Premium Class, 13+', '139.99'), ('Platinum Class, 21+', '169.99'), ('Child 3 to 12, First Class', '79.99'))]},
 {'@type': 'TouristTrip', '@id': U + '#trip-dinner', 'name': 'Cape Cod Dinner Train', 'description': 'Three-hour four-course dinner train from Hyannis, Buzzards Bay or North Falmouth, often crossing the Cape Cod Canal Railroad Bridge. 2027 tickets open in January.', 'provider': OP, 'itinerary': HY, 'url': 'https://www.capetrain.com/rides/cape-cod-dinner-train/',
  'offers': [{'@type': 'Offer', 'name': n, 'price': p, 'priceCurrency': 'USD', 'url': 'https://www.capetrain.com/rides/cape-cod-dinner-train/'} for n, p in (('First Class', '99.99'), ('Premium Class', '139.99'), ('Platinum Class, 21+', '169.99'), ('Child 3 to 12, First Class', '79.99'))]},
 {'@type': 'TouristTrip', '@id': U + '#trip-excursion', 'name': 'Cape Cod Excursion Train', 'description': 'Narrated two-hour round trip from Hyannis (Saturdays also West Barnstable) to the Cape Cod Canal past salt marshes, dunes and cranberry bogs.', 'provider': OP, 'itinerary': HY, 'url': 'https://www.capetrain.com/rides/cape-cod-excursion-hyannis-west-barnstable/',
  'offers': [{'@type': 'Offer', 'name': n, 'price': p, 'priceCurrency': 'USD'} for n, p in (('Standard Class adult', '29.99'), ('Standard Class child 3 to 12', '24.99'), ('First Class adult', '39.99'), ('Premium Class adult', '54.99'))]},
]
for n in g['@graph']:
    t = n.get('@type')
    if t == 'FAQPage':
        n['mainEntity'] = [{'@type': 'Question', 'name': txt(q), 'acceptedAnswer': {'@type': 'Answer', 'text': txt(a)}} for q, a in faq]
    if t in ('WebPage', 'BlogPosting'):
        n['dateModified'] = '2026-12-08'
        if t == 'WebPage': n['lastReviewed'] = '2026-12-08'
    if isinstance(t, list) and 'Museum' in t:
        n.pop('event', None)
        n['openingHoursSpecification'] = [{'@type': 'OpeningHoursSpecification', 'name': 'Reservations office', 'dayOfWeek': ['https://schema.org/' + d for d in ('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday')], 'opens': '09:00', 'closes': '17:00'}]
        n['priceRange'] = '$24.99 to $169.99 per seat'
        n.setdefault('telephone', '+1-888-797-7245')
        ap = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission as posted',)]
        ap += [{'@type': 'PropertyValue', 'name': 'Admission as posted', 'value': 'Excursions from $29.99 (children from $24.99); Canal Excursion from $39.99; lunch and brunch from $74.99; dinner from $99.99; THE POLAR EXPRESS from $54'},
               {'@type': 'PropertyValue', 'name': 'Polar Express Standard Class', 'value': 'Matinee $54 child, $64 adult; evening $69 child, $79 adult', 'unitText': 'USD'},
               {'@type': 'PropertyValue', 'name': 'Dinner train', 'value': 'First Class $99.99, Premium $139.99, Platinum (21+) $169.99, child $79.99', 'unitText': 'USD'},
               {'@type': 'PropertyValue', 'name': 'Founded', 'value': '1999'},
               {'@type': 'PropertyValue', 'name': 'Track', 'value': 'About 27 miles of former New Haven Railroad track, Hyannis to Buzzards Bay'}]
        n['additionalProperty'] = ap
        n['subjectOf'] = (n.get('subjectOf') if isinstance(n.get('subjectOf'), list) else ([n['subjectOf']] if n.get('subjectOf') else [])) + [{'@id': x['@id']} for x in trips]
g['@graph'] += trips
assert not any(n.get('@type') == 'Event' for n in g['@graph'])
ld = '<script type="application/ld+json">' + json.dumps(g, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- css / js ----------
amx_css = R('amref/style.css'); font = R('amref/font.html')
ext_css = '''<style id="amx-ccx">
.rtt-post.rtt-post .amx-pull{margin:22px 0!important;padding:4px 0 4px 18px!important;border-left:6px solid var(--brass)!important;background:none!important}
.rtt-post.rtt-post .amx-pull p{margin:0!important;font:800 clamp(22px,3.2vw,28px)/1.15 "Archivo",sans-serif!important;font-stretch:72%!important;color:var(--pine)!important;font-style:normal!important}
.amx-fares td:last-child,.ccx-board td:last-child{font:600 14px/1.4 "Nunito",sans-serif!important;white-space:normal!important;color:var(--ink)!important}
.amx-fares td:nth-child(4){font:800 13px/1.2 "Nunito",sans-serif!important;color:var(--mute)!important}
.ccx-board td:nth-child(2),.ccx-board td:nth-child(3),.ccx-board td:nth-child(4){font:800 15px/1.2 "Nunito",sans-serif!important;color:var(--pine)!important}
.rtt-post.rtt-post .ccx-board td.ccx-out{color:var(--red)!important;text-decoration:line-through;text-decoration-thickness:2px}
.rtt-post.rtt-post .ccx-board td.ccx-none{color:var(--mute)!important;font-weight:600!important}
.amx-year>.amx-trip__act{margin:0 0 22px}
.amx-share--plain{grid-template-columns:1fr!important}
.amx-page .rtt-mp-claim{border-radius:0!important;border:2px dashed var(--brass)!important;background:#fffdf8!important}
.amx-show span{display:block;font-size:15px;line-height:1.5}
#christmas .amx-trip__n span,#nye .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}
</style>'''
js = R('amref/script.js')
NAMES = {"ccc-polar-2027": "THE POLAR EXPRESS 2027 at Cape Cod Central", "ccc-dinner-2027": "2027 Cape Cod dinner trains", "ccc-valentine-2027": "Cape Cod Valentine's and spring brunch trains", "ccc-railfan-2027": "Cape Cod Railfan Day 2027"}
js = re.sub(r'NAMES=\{.*?\};', 'NAMES=' + json.dumps(NAMES) + ';', js, count=1)
js = js.replace('var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares";',
                f'var U="{U}",T="Cape Cod Central Railroad: Polar Express nights left, dinner trains and fares";')
js = js.replace('museum:"arkansas-missouri"', 'museum:"cape-cod-central"').replace('item_id:"arkansas-missouri"', 'item_id:"cape-cod-central"')
js = js.replace('city:"Springdale"', 'city:"Buzzards Bay"').replace('state:"Arkansas"', 'state:"Massachusetts"').replace('b.set("city","Springdale")', 'b.set("city","Buzzards Bay")')
js = js.replace('"amx-1"', '"ccx-amx-1"').replace('"ar-springdale"', '"ma-buzzards-bay"').replace('"Arkansas & Missouri Railroad"', '"Cape Cod Central Railroad"').replace('b.set("town","Springdale");b.set("state","Arkansas")', 'b.set("town","Buzzards Bay");b.set("state","Massachusetts")')
js = js.replace('Pick at least one trip.', 'Pick at least one train.').replace('The trips, cars and fares for the A&M train: ', 'Polar Express nights, dinner trains and fares on the Cape Cod Central: ')
js = js.replace('window.__amx', 'window.__amxCCC')
for bad in ('Springdale', 'Arkansas', 'A&M', 'arkansas'):
    assert bad not in js, bad

adult = f'''<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">{toc}{kidcta}{xmas}{nye}{story}{fl9}{gallery}{rides}{cars}{year}{kids}{depot}{crew}{near}{share}{more}{claim}{src}{faq_html}{crumb_back}{ld}</div>'''
body = top + '\n' + adult + font + amx_css + ext_css + js + '\n' + xl
vis = re.sub(r'<(script|style)\b.*?</\1>', '', adult, flags=re.S)
for bad in ('—', '–', '&mdash;', '&ndash;', 'magical', 'Magical'):
    assert bad not in vis, bad
assert '!' not in re.sub(r'<[^>]+>', '', re.sub(r'<!--.*?-->', '', vis)), [m for m in re.findall(r'.{30}!.{10}', re.sub(r'<[^>]+>', '', vis))][:5]
for gone in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'Get the book', 'Buy on Amazon', 'I ride a train'):
    assert gone not in body, gone
open(W + 'body.html', 'w').write(body)
print('ok', len(body))
