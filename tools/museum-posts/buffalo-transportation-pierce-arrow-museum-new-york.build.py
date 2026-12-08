# Buffalo Transportation Pierce-Arrow Museum, Dec 8 2026: A&M (amx) design, Christmas first, history, ways in, practical.
# Keeps everything from the October page (top panel, passport, flip book, rally + coloring pages, claim, more, sources,
# nearby list, 20 FAQs, cross-links) and corrects hours (now Friday and Saturday) and the 2002 filling station date.
import re, json, html as H
W = '/home/claude/museum-work/buffalo-transportation-pierce-arrow-museum-new-york/'
R = lambda n: open(W + n).read()
SLUG = 'buffalo-transportation-pierce-arrow-museum-new-york'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
o = R('orig.html')

def cut(a, b, s=o):
    i = s.index(a); j = s.index(b, i); return s[i:j]

# ---------- pieces from the original ----------
top_end = o.index('\n<!-- /rtt-post: flip book')
top_old = o[:top_end]
s1 = cut('<!-- /rtt-post: flip book', '\n\n\n<div class="rtt-post rtt-mu-page rtt-mp">')
xl = o[o.index('<!-- rtt-crosslinks -->'):]
badges = cut('<p class="rtt-mu-badges">', '<p class="rtt-post__lede">')
hl = cut('<ul class="rtt-mp-hl"', '<div class="rtt-mp-panel">')
row = cut('<p class="rtt-mp-row">', '\n</div>', top_old)
near_old = cut('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '<section class="rtt-mp-sec rtt-mp-rally')
rally = cut('<section class="rtt-mp-sec rtt-mp-rally', '<div class="rtt-route-more">')
more = cut('<div class="rtt-route-more">', '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">')
claim = cut('<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', '<details class="rtt-post__box rtt-mu-src">')
src_old = cut('<details class="rtt-post__box rtt-mu-src">', '<h2 id="faq">')
faq_old = re.findall(r'<details id="faq-\d+"><summary>(.*?)</summary><p>(.*?)</p></details>', o, re.S)
assert len(faq_old) == 20
crumb_back = cut('<nav class="rtt-route-crumb"', '</nav>') + '</nav>'
ldm = re.search(r'<script type="application/ld\+json">(.*?)</script>', o, re.S)

badges = badges.replace('Open Thursday to Saturday; winter hours can change', 'Open Friday and Saturday; winter hours can change')
assert 'Friday and Saturday' in badges
hl = hl.replace('<li>Over 70 Western New York vehicles</li>', '<li>Stories of 70+ Western New York makes</li>')

LEDE = ('The Buffalo Transportation Pierce-Arrow Museum preserves the story of the cars, bicycles and vehicles made in Western New York, '
        'with Buffalo&#x27;s Pierce-Arrow and Thomas Flyer automobiles at its heart and a Frank Lloyd Wright filling station built inside its walls.')
lede_old = cut('<p class="rtt-post__lede">', '</p>') + '</p>'
top = f'''<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="NY">
{cut('<nav class="rtt-mp-crumb"', '</nav>')}</nav><p class="rtt-post__meta"><span>Buffalo, New York &middot; Updated December 8, 2026 &middot; 14 min read</span></p>{badges}{lede_old}{hl}{row}
</div>'''

toc = '''<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol><li><a href="#christmas">Christmas trains an hour from the museum</a></li><li><a href="#story">From bird cages to the White House garage</a></li><li><a href="#station">The filling station Wright drew</a></li><li><a href="#made">Made in Western New York</a></li><li><a href="#ways">Three ways in</a></li><li><a href="#year">The museum year and alerts</a></li><li><a href="#kids">Which room for which kid</a></li><li><a href="#before">Before you drive downtown</a></li><li><a href="#nearby">Rail stops nearby</a></li><li><a href="#rally">A train book for the drive</a></li><li><a href="#faq">Questions visitors ask</a></li></ol></nav>'''

al = lambda k, label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{SR}</a>'

# ---------- 1. Christmas ----------
radial = '''<figure class="amx-prof" aria-labelledby="pam-rad-c"><svg viewBox="0 0 720 270" role="img" aria-labelledby="pam-rad-t pam-rad-d"><title id="pam-rad-t">Holiday trains around downtown Buffalo</title><desc id="pam-rad-d">A sketch with the museum on Michigan Avenue at the eastern tip of Lake Erie. Gowanda lies about 29 miles south, Arcade about 33 miles southeast, Medina about 34 miles northeast and Rush, near Rochester, about 61 miles east.</desc>
<path d="M196 118 L0 150 L0 270 L34 270 L60 238 L120 186 L196 128 Z" fill="#1f3326" fill-opacity=".14"/>
<g stroke="#231c19" stroke-width="2.5" stroke-dasharray="7 6" fill="none"><path d="M200 125 L188 229"/><path d="M200 125 L283 211"/><path d="M200 125 L288 40"/><path d="M200 125 L420 103"/></g>
<circle cx="200" cy="125" r="11" fill="#8c1005"/><circle cx="200" cy="125" r="4" fill="#fff"/>
<g class="amx-svg-dot"><circle cx="188" cy="229" r="7"/><circle cx="283" cy="211" r="7"/><circle cx="288" cy="40" r="7"/><circle cx="420" cy="103" r="7"/></g>
<g class="amx-svg-l"><text x="186" y="106" text-anchor="end">Pierce-Arrow Museum</text><text x="200" y="250">Gowanda, 29 mi</text><text x="298" y="216">Arcade, 33 mi</text><text x="300" y="38">Medina, 34 mi</text><text x="432" y="100">Rush, 61 mi</text><text x="40" y="200">Lake Erie</text></g>
<g class="amx-svg-trip"><text x="300" y="56">Polar Express train ride</text><text x="298" y="234">steam Santa train</text><text x="200" y="268">Santa Express</text><text x="432" y="120">Holly Trolley</text></g></svg>
<figcaption id="pam-rad-c">A sketch, not to scale. Straight-line miles from 263 Michigan Avenue; the drives are longer.</figcaption></figure>'''

xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="pam-xmas-h"><h2 id="pam-xmas-h">Christmas trains an hour from the Pierce-Arrow</h2>
<p>The Pierce-Arrow Museum is a car museum, and it does not run a train of its own, at Christmas or any other time. What it does make is a good warm-up: a Friday or Saturday morning among the Pierce-Arrows downtown, then a Santa train the same weekend. Four December rides sit within about an hour of Michigan Avenue, and here is how they compare for a family coming from Buffalo.</p>
{radial}
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas" id="xmas-gowanda"><div class="amx-trip__n"><b>29</b><span>miles</span></div><div class="amx-trip__b"><h3>Santa Express, Gowanda</h3><p class="amx-trip__k">New York &amp; Lake Erie Railroad, one hour out and back through farm country</p><p>The shortest and cheapest of the four, so it is the easy pick for toddlers. Santa works his way through the cars handing out small gifts, the coaches are decorated, and there is a cash snack counter on board. Parents may know the line from the film Planes, Trains and Automobiles.</p><p class="amx-trip__fare">Adults $24, seniors 62 and up $22, children 3 to 12 $20, 2 and under free; a table for four $88. Our ride page showed seats on every remaining date through December 13 when we last checked.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="/christmas-train-rides/new-york/santa-express-train-ride-gowanda">Dates and tips for the Santa Express</a>{ext("https://nylerailroad.com/train-rides/santa-express/", "Railroad site")}</div></div></li>
<li class="amx-trip amx-trip--xmas" id="xmas-arcade"><div class="amx-trip__n"><b>33</b><span>miles</span></div><div class="amx-trip__b"><h3>Santa&rsquo;s Wonderland Express, Arcade</h3><p class="amx-trip__k">Arcade &amp; Attica Railroad, about 2 hours 20 minutes, the steam choice</p><p>Wyoming County&rsquo;s working short line pulls this one with a real steam engine to Currier&rsquo;s Station, where kids hand their lists to the elves, get faces painted, meet live reindeer and then Santa. It is the longest outing of the four, better for preschoolers and up.</p><p class="amx-trip__fare">Adults 13 to 61 $40, seniors 62 and up and military $38, children 2 to 12 $33, under 2 free on a lap. Close to sold out: on December 7 the only seats left were on the 6:00 pm train on Friday, December 11, and an evening train on Sunday, December 13.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="/christmas-train-rides/new-york/santas-wonderland-express-arcade">Check the last Arcade seats</a><a class="amx-link" href="/museums/arcade-and-attica-railroad-new-york">Our Arcade &amp; Attica guide</a></div></div></li>
<li class="amx-trip amx-trip--xmas" id="xmas-medina"><div class="amx-trip__n"><b>34</b><span>miles</span></div><div class="amx-trip__b"><h3>THE POLAR EXPRESS&trade; Train Ride, Medina</h3><p class="amx-trip__k">Medina Railroad Museum, a 1&frac14; hour round trip from an old freight house</p><p>The licensed version of the story, with hot cocoa and a treat on the way to the North Pole, where Santa boards and hands every child a silver bell. The museum building holds one of the biggest model train layouts in the country, so leave time inside. It runs rain or shine, seats are assigned at checkout and tickets cannot be refunded. The train has no wheelchair accommodations.</p><p class="amx-trip__fare">Coach from $49 and First Class from $65, plus fees, as the museum lists them.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="/christmas-train-rides/new-york/polar-express-train-ride-medina">Medina dates and seat tips</a><a class="amx-link" href="/museums/medina-railroad-museum-new-york">Our Medina guide</a></div></div></li>
<li class="amx-trip amx-trip--xmas" id="xmas-rush"><div class="amx-trip__n"><b>61</b><span>miles</span></div><div class="amx-trip__b"><h3>Holly Trolley Rides, Rush</h3><p class="amx-trip__k">New York Museum of Transportation, near Rochester; a different museum from this one</p><p>If your family likes this museum&rsquo;s mix of road vehicles, this is its closest cousin at Christmas: a transportation museum south of Rochester with trolley cars, buses and a model railroad. Santa visits in the decorated museum, you ride a vintage electric trolley, the model trains run, and hot chocolate and cookies are on the house. Two dates are left, Saturday, December 12, and Sunday, December 13, and the museum closes for the season on December 14.</p><p class="amx-trip__fare">Reservations are required. On December 8 the museum&rsquo;s events page still said reservations would open in the future, with no fares posted.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="/christmas-train-rides/new-york/holly-trolley-rides-rush">Holly Trolley details</a>{ext("http://nymtmuseum.org/Events.php", "Museum events page")}</div></div></li>
</ol>
<p>Want the full list for the state? See <a href="/blog/christmas-train-ride-new-york">Christmas train rides in New York</a> and <a href="/christmas-events-for-kids">Christmas events for kids</a>.</p>
<p class="amx-note">Fares and details from each operator&rsquo;s own site, checked December 8, 2026; seat counts for Arcade and Gowanda come from our ride pages, last checked December 7 and December 4. None of these trains is run by the Pierce-Arrow Museum.</p></section>'''

# ---------- 2. History ----------
log = [('1870s', 'The George N. Pierce Company makes bird cages and ice chests in Buffalo, known for careful craftsmanship.'),
       ('Next', 'Bicycles, then motorcycles and small one-cylinder cars such as the Pierce Motorette.'),
       ('1901', 'Buffalo hosts the Pan-American Exposition, a world&rsquo;s fair; the museum marks its 125th anniversary in 2026.'),
       ('1906', 'Ground is broken on April 26 for a factory of 1,500,000 square feet on Elmwood Avenue, on the old exposition grounds.'),
       ('1912', 'The Boyce MotoMeter is patented, a radiator cap gauge that told drivers how hot the engine was running.'),
       ('1914', 'Herbert Dawley, hired after a public design contest, gives the cars their headlights set in the fenders; he also shaped the Helmeted Archer mascot.'),
       ('1915', 'More than 10,000 men and women work for Pierce-Arrow in Buffalo, and the company boasts it uses more aluminum than any country in the world.'),
       ('WWI', 'Over 12,500 Pierce-Arrow trucks go to Allied troops.'),
       ('1927', 'Frank Lloyd Wright draws his Buffalo filling station.'),
       ('2002', 'Jim Sandoro and architect Patrick Mahoney find Wright&rsquo;s drawings at Taliesin West and secure the rights to build.'),
       ('2014', 'The finished station wins a North American Copper in Architecture Award.')]
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="pam-story-h"><h2 id="pam-story-h">From bird cages to the White House garage</h2>
<p>Around the turn of the twentieth century, Buffalo was a city of industry, and two of its car makers earned a worldwide name for quality, style and power: Pierce-Arrow and the makers of the Thomas Flyer. The museum exists to remind the world of that, and its mission is to preserve and show the legacy.</p>
<p>Pierce-Arrow did not start with cars. In the 1870s the George N. Pierce Company built household goods, bird cages and ice chests among them, then moved on to bicycles, motorcycles and one-cylinder automobiles. By the time it moved into its huge Elmwood Avenue plant, it was building luxury cars for an affluent market: powerful, ornate and artistic. Pierce-Arrows were the official White House cars for presidents from William Howard Taft to Franklin D. Roosevelt, and the car of choice for John D. Rockefeller, J. Edgar Hoover, Orville Wright and Babe Ruth.</p>
<blockquote class="amx-pull"><p>A Buffalo company that began with bird cages ended up driving presidents.</p></blockquote>
<p>The company also built Travelodge trailers, complete with gas stoves, ice chests, water tanks and a dining area, an early version of the camper. Motometers started as add-ons and later came standard or optional, until dashboard temperature gauges made them unnecessary around 1930; the museum keeps a large collection of them along with car mascots.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{y}</b><span>{t}</span></li>' for y, t in log)}</ul></section>'''

station = '''<section class="rtt-mp-sec amx" id="station" aria-labelledby="pam-st-h"><h2 id="pam-st-h">The filling station Wright drew for a world after trains</h2>
<p>Here is the part that surprises train families. By the 1920s Frank Lloyd Wright had designed several well-known homes and buildings in Western New York, and he was sure the automobile would replace the train as the way people got around each day. So he went looking for a commission from Larkin Company executives Darwin Martin and William R. Heath to design a gas station that would change how people filled their tanks. He meant it for the corner of Michigan Avenue and Cherry Street, downtown.</p>
<p>It was never built in his lifetime. The plans sat on a shelf until 2002, when museum founder Jim Sandoro and architect Patrick Mahoney traveled to Taliesin West in Scottsdale, Arizona, found Wright&rsquo;s drawings and notes, and secured the rights to build from them. The station now stands full scale inside the museum, in a 30,000 square foot atrium with a ceiling tall enough for its posts.</p>
<dl class="amx-roster"><div><dt><b>Designed</b><span>Wright called it</span></dt><dd>1927, &ldquo;an ornament to the pavement&rdquo;</dd></div><div><dt><b>Totems</b><span>two posts</span></dt><dd>37 feet tall, a neon TYDOL sign in Wright&rsquo;s lettering between them</dd></div><div><dt><b>Fuel</b><span>no pumps</span></dt><dd>Raised to the roof, then gravity fed through glass and copper &ldquo;bells&rdquo;</dd></div><div><dt><b>Upstairs</b><span>second story</span></dt><dd>Observation room with a fireplace, restrooms, attendant quarters with a second fireplace</dd></div></dl>
<p>Under its copper roof, the station won a 2014 North American Copper in Architecture Award for its unusual use of the metal. Most days a Pierce-Arrow or two is parked beneath it, which makes it the best photo in the building. Patrick Mahoney&rsquo;s 2016 presentation on how the station came about is on the museum&rsquo;s site, and Visit Buffalo Niagara keeps an itinerary of other Wright sites between Buffalo and Western Pennsylvania.</p></section>'''

made = '''<section class="rtt-mp-sec amx" id="made" aria-labelledby="pam-made-h"><h2 id="pam-made-h">Made in Western New York, and a lot more besides</h2>
<p>More than 70 different vehicles were built in Western New York, including early electric cars and machines from small makers such as Automatic Transportation, Buffalo Electric, Lippard-Stewart trucks, Motorette, Playboy and the Lad&rsquo;s Car, also called the Motorbob. Inside the downtown building you walk among Pierce-Arrow automobiles and Thomas Flyers, a Buffalo Electric carriage, the very rare 1948 Playboy, the light little Motorette and the streamlined 1938 Thomas Rocket Car. A 1902 Buffalo Electric shows why electric cars once appealed to drivers who did not want to crank an engine or deal with gas and oil; the museum notes they were popular with women for exactly that reason.</p>
<h3 class="amx-h3">What to look for</h3>
<ul class="amx-dos" role="list"><li><b>Frank Lloyd Wright&rsquo;s Buffalo Filling Station.</b> The centerpiece, indoors at full scale.</li><li><b>Pierce-Arrow automobiles.</b> The namesake collection, including a 1903 Motorette, a 1911 open car, a 1918 seven-passenger car, a 1919 Town Car, a 1919 Arrow Bus Lines bus that seated 20 and an orange 1931 Pierce-Arrow.</li><li><b>The Jell-O wagon.</b> An original advertising wagon from about 1900, acquired from the television show American Pickers; a museum photo shows Rob Wolfe and Jim Sandoro at the pickers&rsquo; warehouse.</li><li><b>1938 Thomas Rocket Car.</b> A futuristic Western New York design that shows how far local builders pushed car styling.</li><li><b>1901 Packard race car and 1904 Arrow rear entry tonneau.</b> Two of the museum&rsquo;s unique and special pieces.</li><li><b>National Women&rsquo;s Transportation Hall of Fame.</b> A gallery honoring women in transportation, housed here.</li><li><b>Hood ornaments and motometers.</b> Helmeted and kneeling archers in silver, plus a deep shelf of auto memorabilia and a TRICO exhibit.</li><li><b>Vintage bicycles and motorcycles.</b> Antique cycles and memorabilia from the region, from the same Pierce family story.</li></ul>
<h3 class="amx-h3">A collector couple&rsquo;s gift to Buffalo</h3>
<p>Much of the collection came from founders James and Mary Ann Sandoro, who spent more than 45 years gathering cars, parts and memorabilia. The museum is a nonprofit educational institution in New York State that acquires, preserves, displays and documents Western New York&rsquo;s automotive history in whatever form it survives, and keeps archives to share with researchers, other museums and teachers. A volunteer board that includes James T. Sandoro keeps it going, with local sponsors and donors who share pieces of their own family transportation stories. You can help by visiting, shopping the gift shop, donating online through PayPal, or offering a story or artifact about Western New York transportation history, which the museum actively asks for.</p></section>'''

# ---------- 3. Ways in ----------
ways = f'''<section class="rtt-mp-sec amx amx-trips" id="ways" aria-labelledby="pam-ways-h"><h2 id="pam-ways-h">Three ways in</h2>
<p>There are no timed tickets and nothing to book ahead for an ordinary visit. Pay at the door, park free next to the entrance, and stay an hour or the whole afternoon.</p>
<ol class="amx-list" role="list">
<li class="amx-trip" id="visit"><div class="amx-trip__n"><b>1</b><span>to 1.5 hours</span></div><div class="amx-trip__b"><h3>A Friday or Saturday visit</h3><p class="amx-trip__k">Open Friday and Saturday, 11 am to 4 pm</p><p>Most people spend an hour to an hour and a half. Car fans and anyone studying the Wright station closely can easily fill an afternoon, and the museum invites you to stay as long as you like within opening hours. Hours change in winter and with the weather, so check the museum&rsquo;s Facebook page or call before a December trip.</p><p class="amx-trip__fare">Adults $20, seniors 65 and up $20, children 12 and under $10. No senior, military or reciprocal discounts. Parking free.</p><div class="amx-trip__act">{ext("https://www.pierce-arrow.com/plan-your-visit/", "Plan your visit on the museum site", "amx-btn amx-btn--go")}<a class="amx-link" href="tel:+17168530084">Call (716) 853-0084</a></div></div></li>
<li class="amx-trip" id="group-tours"><div class="amx-trip__n"><b>30</b><span>people minimum</span></div><div class="amx-trip__b"><h3>A guided group tour</h3><p class="amx-trip__k">Any day of the week, even when the museum is closed to the public</p><p>Bus groups, car clubs, school classes and family reunions can book a guided tour on any day. Call to reserve a date.</p><p class="amx-trip__fare">$30 per person, at least 30 paid participants.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="tel:+17168530084">Call to book a tour</a></div></div></li>
<li class="amx-trip" id="events"><div class="amx-trip__n"><b>1</b><span>private evening</span></div><div class="amx-trip__b"><h3>An event among the cars</h3><p class="amx-trip__k">Museum event rental</p><p>The museum rents its galleries for private events, with the cars and the filling station as the backdrop. Send your date, group size and the kind of event through its contact form or call, and staff will tell you what is possible.</p><div class="amx-trip__act">{ext("https://www.pierce-arrow.com/book-an-event/", "Event rental details", "amx-btn")}</div></div></li>
</ol>
<div class="amx-tbl amx-fares"><table><caption class="rtt-sr">Admission at the Buffalo Transportation Pierce-Arrow Museum</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Adults</th><th scope="col">Seniors 65+</th><th scope="col">Kids 12 and under</th><th scope="col">Good to know</th></tr></thead><tbody><tr><th scope="row">General admission</th><td>$20</td><td>$20</td><td>$10</td><td>Pay at the door on Fridays and Saturdays; no discounts</td></tr><tr><th scope="row">Guided group tour</th><td>$30</td><td>$30</td><td>$30</td><td>Per person, 30 paid minimum, any day, by phone</td></tr></tbody></table></div>
<p class="amx-note">Prices and hours from pierce-arrow.com, checked December 8, 2026. In October the museum listed Thursdays too; it now lists Friday and Saturday only.</p></section>'''

year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="pam-year-h"><h2 id="pam-year-h">The museum year</h2>
<p>The museum&rsquo;s calendar is built around Buffalo anniversaries more than seasons. These are the events it lists; the two 2026 anniversaries still show no date.</p>
<ul class="amx-cal" role="list"><li><b>2026</b><span>Pierce-Arrow 125th Anniversary, listed as coming soon.</span></li><li><b>2026</b><span>125th Anniversary of the Pan-American Exposition, the 1901 world&rsquo;s fair whose grounds later held the Pierce-Arrow plant. Listed as coming soon.</span></li><li><b>2025</b><span>Still on the calendar from last year: the 200th Anniversary of the Erie Canal, posted for October 1, 2025.</span></li><li><b>Winter</b><span>Hours can change with the season and the weather; the museum posts changes on Facebook.</span></li></ul>
<div class="amx-trip__act">{al("pierce-125", "Email me the Pierce-Arrow 125th dates")}{al("christmas-2027", "Email me about 2027 Santa trains near Buffalo")}</div>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="pam-alert-h"><h3 id="pam-alert-h">Hear when the anniversary dates go up</h3><p>Tick what you would come back for and we will send one short note when the museum posts a date, or when next year&rsquo;s Christmas trains around Buffalo open for booking.</p>
<fieldset><legend class="rtt-sr">What to hear about</legend><label><input type="checkbox" name="s" value="pierce-125" checked><span>Pierce-Arrow 125th events</span></label><label><input type="checkbox" name="s" value="pan-am-125"><span>Pan-American Exposition 125th</span></label><label><input type="checkbox" name="s" value="christmas-2027"><span>2027 Christmas trains near Buffalo</span></label></fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, not by the museum. One note per event, and you can opt out from any of them. <a href="/privacy">How we handle your email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>'''

# ---------- 4. Kids, before, nearby, share ----------
kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="pam-kids-h"><h2 id="pam-kids-h">Which room for which kid</h2>
<ul class="amx-age" role="list"><li><b>Under 5</b><span>A quick loop is plenty. Head straight for the filling station with a car parked under it, the bright orange 1931 Pierce-Arrow and the Jell-O wagon, then out. These are valuable cars to look at, not climb on, so a stroller helps small hands.</span></li><li><b>Ages 6 to 10</b><span>Make it a hunt: find the archer on the hood, a motometer, a bicycle older than great-grandma, and the car shaped like a rocket. The bus that seated 20 passengers is a good one to count seats on.</span></li><li><b>10 and up</b><span>The stories land: presidents riding in Buffalo cars, a factory making trucks for a world war, and an architect who bet that cars would beat trains. Ask them whether Wright was right.</span></li></ul>
<p>The museum suits children who can keep their hands to themselves better than toddlers who need to climb, and the Jell-O wagon tends to get a laugh from parents who remember American Pickers. There is no cafe inside, so plan a snack stop downtown. Photos are allowed for personal use.</p></section>'''

MAP = 'https://www.google.com/maps/search/?api=1&amp;query=Buffalo%20Transportation%20Pierce-Arrow%20Museum%2C%20263%20Michigan%20Avenue%20at%20201%20Seneca%2C%20Buffalo%2C%20NY%2014203'
TA = 'https://www.tripadvisor.com/Attraction_Review-g60974-d257922-Reviews-Pierce_Arrow_Museum-Buffalo_Erie_County_New_York.html'
glance = '''<div class="amx-glance"><h3>Buffalo Transportation Pierce-Arrow Museum at a glance</h3><dl><div><dt>Hours</dt><dd>Friday and Saturday 11 am to 4 pm; winter and weather changes possible</dd></div><div><dt>Admission</dt><dd>Adults $20, seniors (65+) $20, children 12 and under $10</dd></div><div><dt>Seasonal events</dt><dd>Pierce-Arrow 125th Anniversary (2026), Pan American Exposition 125th Anniversary (2026)</dd></div><div><dt>Plan for</dt><dd>1 to 1.5 hours</dd></div><div><dt>Best for</dt><dd>Car lovers, architecture fans and families with older kids</dd></div><div><dt>Best ages</dt><dd>Ages 6 and up</dd></div><div><dt>Parking</dt><dd>Free on-site lot; enter at 201 Seneca, at Seneca St. and Michigan Ave.</dd></div><div><dt>Accessibility</dt><dd>Handicap accessible; one or two wheelchairs available to borrow.</dd></div></dl><p class="amx-note">Hours and prices as the museum posts them, checked December 8, 2026. Confirm before you go.</p></div>'''
contact = f'''<div class="amx-glance amx-contact" id="contact"><h3>Contact and directions</h3><dl><div><dt>Address</dt><dd><a href="{MAP}" target="_blank" rel="noopener">263 Michigan Avenue at 201 Seneca, Buffalo, NY 14203{SR}</a></dd></div><div><dt>Phone</dt><dd><a href="tel:+17168530084">(716) 853-0084</a></dd></div><div><dt>Email</dt><dd><a href="mailto:piercearrowmuseum@gmail.com">piercearrowmuseum@gmail.com</a></dd></div><div><dt>Website</dt><dd><a href="https://www.pierce-arrow.com/" target="_blank" rel="noopener">pierce-arrow.com{SR}</a></dd></div><div><dt>Follow</dt><dd><a href="https://www.facebook.com/PierceArrowMuseum" target="_blank" rel="noopener">Facebook{SR}</a> &middot; <a href="https://www.instagram.com/buffalocarmuseum" target="_blank" rel="noopener">Instagram{SR}</a> &middot; <a href="{TA}" target="_blank" rel="noopener">Tripadvisor{SR}</a></dd></div></dl><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="https://www.pierce-arrow.com/" target="_blank" rel="noopener">Museum website{SR}</a><a class="amx-btn" href="{MAP}" target="_blank" rel="noopener">Directions{SR}</a><a class="amx-btn" href="tel:+17168530084">Call</a><a class="amx-btn" href="mailto:piercearrowmuseum@gmail.com">Email</a></div></div>'''
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="pam-before-h"><h2 id="pam-before-h">Before you drive downtown</h2>
<div class="amx-twin">{glance}{contact}</div>
<h3 class="amx-h3">Getting there and getting fed</h3>
<ul class="amx-dos" role="list"><li><b>Where it is.</b> Downtown Buffalo between Seneca Street and Exchange Street, just off the I-190 expressway.</li><li><b>Parking.</b> Free, with plenty of spaces beside the entry and across the street. Pull in at 201 Seneca, at the corner of Seneca Street and Michigan Avenue, rather than hunting for a meter.</li><li><b>Food.</b> No cafe inside. The museum points visitors to Hofbr&auml;uhaus, Chef&rsquo;s, Ballyhoo, Public Espresso, Tim Hortons, Pearl Street Grill and Union Pub nearby.</li><li><b>Wheelchairs.</b> The building is accessible and lends one or two wheelchairs; call ahead if you need one.</li><li><b>Winter.</b> Hours can change in snow. Check Facebook or call before you set out, especially in December.</li></ul></section>'''

near = near_old.replace('<h2 id="nearby">Add some trains to your Buffalo car day</h2>', '<h2 id="nearby">Rail stops nearby</h2>').replace('<p>For rail history,', '<p>This is a road vehicle museum, so pair it with the rails. For rail history,')
assert 'Rail stops nearby' in near and 'rtt-mp-near' in near

share = '''<aside class="amx amx-share amx-share--plain" aria-labelledby="pam-share-h" data-ke-skip><div><h2 id="pam-share-h">Sending this to the car person in your family?</h2><p>One link with the hours, the Wright station story and the Santa trains near Buffalo.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button><a class="amx-chip" data-amx-share="sms" data-ke-skip data-no-rbo href="#">Text</a><a class="amx-chip" data-amx-share="whatsapp" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">WhatsApp</a><a class="amx-chip" data-amx-share="facebook" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Facebook</a><a class="amx-chip" data-amx-share="pinterest" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Pinterest</a><a class="amx-chip" data-amx-share="email" data-ke-skip data-no-rbo href="#">Email</a><a class="amx-chip" data-amx-share="x" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">X</a><a class="amx-chip" data-amx-share="threads" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Threads</a><a class="amx-chip" data-amx-share="bluesky" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Bluesky</a><a class="amx-chip" data-amx-share="reddit" data-ke-skip data-no-rbo target="_blank" rel="noopener" href="#">Reddit</a></div></div></aside>'''

li = lambda href, t: f'<li><a href="{href}" target="_blank" rel="noopener">{t}<span class="rtt-sr">(opens in a new tab)</span></a></li>'
src = src_old.replace('</ul><p>Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.</p>',
  li('https://www.pierce-arrow.com/plan-your-visit/', 'Plan Your Visit: hours, admission, parking, tours and FAQ')
  + li('https://www.pierce-arrow.com/collections/pierce-arrow-automobiles/', 'Pierce-Arrow Automobiles exhibit history')
  + li('https://www.pierce-arrow.com/collections/buffalo-filling-station/', 'The Buffalo Filling Station by Frank Lloyd Wright')
  + li('https://www.pierce-arrow.com/calendar/', 'Museum events calendar')
  + li('http://nymtmuseum.org/Events.php', 'New York Museum of Transportation events (Holly Trolley Rides)')
  + li('https://nylerailroad.com/train-rides/santa-express/', 'New York &amp; Lake Erie Railroad: Santa Express')
  + li('https://medinarailroadmuseum.org/the-polar-express/', 'Medina Railroad Museum: THE POLAR EXPRESS Train Ride')
  + li('https://www.aarailroad.com/', 'Arcade &amp; Attica Railroad')
  + '</ul><p>Museum facts come from its own website and social pages and, for some history, Wikipedia, first checked October 19, 2026 and checked again December 8, 2026, along with the Christmas train operators&rsquo; own pages.</p>')
assert 'December 8, 2026' in src

# ---------- FAQ ----------
fix = {
 'As of October 2026, admission is $20': 'As of December 2026, admission is $20',
 'As of October 2026, the museum is open Thursday, Friday and Saturday from 11:00 am to 4:00 pm.': 'As of December 2026, the museum is open Friday and Saturday from 11:00 am to 4:00 pm; it listed Thursdays as well until this fall.',
 'The museum constructed it in 2002 as a full scale exhibit, and the station has won awards for its unusual use of copper.': 'In 2002 museum founder Jim Sandoro and architect Patrick Mahoney found the drawings at Taliesin West and secured the rights to build them. The museum built it as a full scale exhibit indoors, and the station won a 2014 North American Copper in Architecture Award for its unusual use of copper.',
 'As of October 2026, groups need at least 30': 'As of December 2026, groups need at least 30',
}
faq = []
for q, a in faq_old:
    for k, v in fix.items(): a = a.replace(k, v)
    faq.append((q, a))
assert 'Thursday, Friday' not in ''.join(a for q, a in faq) and 'October 2026' not in ''.join(a for q, a in faq)
faq[3:3] = [
 ('Does the Pierce-Arrow Museum have a Christmas train?', 'No. It is a car and transportation museum and runs no trains. The closest Santa trains are the Santa Express in Gowanda, Santa&rsquo;s Wonderland Express in Arcade and THE POLAR EXPRESS Train Ride in Medina, each about 30 to 35 miles away, and Holly Trolley Rides at the New York Museum of Transportation in Rush, a separate museum near Rochester.'),
 ('Is the Pierce-Arrow Museum open in December?', 'Its posted hours are Friday and Saturday, 11 am to 4 pm, but hours change in winter and during snow, so check the museum&rsquo;s Facebook page or call (716) 853-0084 before a December visit.'),
]
assert len(faq) == 22
faq_html = '<h2 id="faq">Pierce-Arrow Museum Buffalo: <em>22 questions visitors ask</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(faq, 1)) + '</div>'

# ---------- structured data ----------
g = json.loads(ldm.group(1))
txt = lambda h: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', h))).strip()
for n in g['@graph']:
    t = n.get('@type')
    if t == 'FAQPage':
        n['mainEntity'] = [{'@type': 'Question', 'name': txt(q), 'acceptedAnswer': {'@type': 'Answer', 'text': txt(a)}} for q, a in faq]
    if t in ('WebPage', 'BlogPosting'):
        n['dateModified'] = '2026-12-08'
        if t == 'WebPage': n['lastReviewed'] = '2026-12-08'
        if 'speakable' in n: n['speakable']['cssSelector'] = ['.rtt-post__lede', '#christmas .amx-trip__k', '#ways .amx-trip__fare']
    if isinstance(t, list) and 'Museum' in t:
        n['openingHoursSpecification'] = [{'@type': 'OpeningHoursSpecification', 'dayOfWeek': ['https://schema.org/Friday', 'https://schema.org/Saturday'], 'opens': '11:00', 'closes': '16:00'}]
        n['priceRange'] = '$10 to $20'
        n['isAccessibleForFree'] = False
        ap = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Adult admission', 'Senior admission', 'Child admission', 'Group tour')]
        ap += [{'@type': 'PropertyValue', 'name': 'Adult admission', 'value': '20', 'unitText': 'USD'},
               {'@type': 'PropertyValue', 'name': 'Senior admission', 'value': '20', 'unitText': 'USD', 'description': 'Ages 65 and up'},
               {'@type': 'PropertyValue', 'name': 'Child admission', 'value': '10', 'unitText': 'USD', 'description': 'Ages 12 and under'},
               {'@type': 'PropertyValue', 'name': 'Group tour', 'value': '30', 'unitText': 'USD per person', 'description': 'Minimum 30 paid participants, any day, by phone'}]
        n['additionalProperty'] = ap
        n['offers'] = [{'@type': 'Offer', 'name': nm, 'price': p, 'priceCurrency': 'USD', 'url': 'https://www.pierce-arrow.com/plan-your-visit/'} for nm, p in (('General admission, adults', '20'), ('Seniors 65+', '20'), ('Children 12 and under', '10'), ('Guided group tour, per person', '30'))]
        n['description'] = txt(LEDE)
g['@graph'].append({'@type': 'ExhibitionEvent', '@id': U + '#filling-station', 'name': 'Frank Lloyd Wright Buffalo Filling Station', 'description': 'Full scale build of Frank Lloyd Wright’s 1927 Buffalo filling station design, inside the museum atrium.', 'location': {'@id': U + '#museum'}, 'eventStatus': 'https://schema.org/EventScheduled', 'eventAttendanceMode': 'https://schema.org/OfflineEventAttendanceMode', 'startDate': '2014-01-01', 'organizer': {'@id': U + '#operator'}, 'isAccessibleForFree': False})
assert not any(n.get('@type') == 'Event' for n in g['@graph'])
ld = '<script type="application/ld+json">' + json.dumps(g, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- css / js ----------
amx_css = R('amref/style.css'); font = R('amref/font.html')
ext_css = '''<style id="amx-pam">
.rtt-post.rtt-post .amx-pull{margin:22px 0!important;padding:4px 0 4px 18px!important;border-left:6px solid var(--brass)!important;background:none!important}
.rtt-post.rtt-post .amx-pull p{margin:0!important;font:800 clamp(22px,3.2vw,28px)/1.15 "Archivo",sans-serif!important;font-stretch:72%!important;color:var(--pine)!important;font-style:normal!important}
.amx-fares td:last-child{font:600 15px/1.4 "Nunito",sans-serif!important;white-space:normal!important;color:var(--ink)!important}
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
#christmas .amx-trip__n span{font-size:12px}
@media (max-width:560px){.amx-glance dl>div{grid-template-columns:1fr;gap:2px}}
</style>'''
js = R('amref/script.js')
NAMES = {"pierce-125": "Pierce-Arrow 125th events", "pan-am-125": "Pan-American Exposition 125th", "christmas-2027": "2027 Christmas trains near Buffalo"}
js = re.sub(r'NAMES=\{.*?\};', 'NAMES=' + json.dumps(NAMES) + ';', js, count=1)
js = js.replace('var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares";',
                f'var U="{U}",T="Buffalo Transportation Pierce-Arrow Museum: hours, the Wright filling station and Santa trains nearby";')
js = js.replace('museum:"arkansas-missouri"', 'museum:"pierce-arrow-buffalo"').replace('item_id:"arkansas-missouri"', 'item_id:"pierce-arrow-buffalo"')
js = js.replace('city:"Springdale"', 'city:"Buffalo"').replace('state:"Arkansas"', 'state:"New York"').replace('b.set("city","Springdale")', 'b.set("city","Buffalo")')
js = js.replace('"amx-1"', '"pam-amx-1"').replace('"ar-springdale"', '"ny-buffalo-pierce-arrow"').replace('"Arkansas & Missouri Railroad"', '"Buffalo Transportation Pierce-Arrow Museum"').replace('b.set("town","Springdale");b.set("state","Arkansas")', 'b.set("town","Buffalo");b.set("state","New York")')
js = js.replace('Pick at least one trip.', 'Tick at least one box.').replace('The trips, cars and fares for the A&M train: ', 'Hours, the Wright filling station and Santa trains near the Pierce-Arrow Museum: ')
js = js.replace('window.__amx', 'window.__amxPAM')
for bad in ('Springdale', 'Arkansas', 'A&M', 'arkansas'):
    assert bad not in js, bad

adult = f'''<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">{toc}{xmas}{story}{station}{made}{ways}{year}{kids}{before}{near}{share}{rally}{more}{claim}{src}{faq_html}{crumb_back}{ld}</div>'''
body = top + '\n' + adult + font + amx_css + ext_css + js + '\n' + s1 + '\n' + xl
vis = re.sub(r'<(script|style)\b.*?</\1>', '', body, flags=re.S)
for bad in ('—', '–', '&mdash;', '&ndash;', 'magical', 'Magical'):
    assert bad not in vis, bad
assert '!' not in re.sub(r'<[^>]+>', '', re.sub(r'<!--.*?-->', '', vis)), [m for m in re.findall(r'.{30}!.{10}', re.sub(r'<[^>]+>', '', vis))][:5]
open(W + 'body.html', 'w').write(body)
print('ok', len(body))
