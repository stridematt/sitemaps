# Colorado Railroad Museum (Golden CO), Dec 8 2026 (agent 2): A&M (amx) design, RULE ZERO + RULE ONE.
# Original: no kids mode, not Museum Verified. Kept: crumb, badges, highlights, glance/contact panel, passport + share row,
# Don't miss, Only here, nearby (Como distance fixed), more links, claim, sources, crosslinks, every true fact.
# Removed: flip book, Bring Rally along, coloring box, Amazon.
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'colorado-railroad-museum-golden'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
S = 'https://coloradorailroadmuseum.org'
RIDE = '/christmas-train-rides/colorado/polar-express-train-ride-golden'
TAGS = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
fh = lambda pk, extra='': f'https://fareharbor.com/embeds/book/coloradorailroadmuseum/items/{pk}/{extra}?full-items=yes&amp;flow=no&amp;{TAGS}'
FH_STD, FH_FIRST = 334118, 334127
WPU = S + '/wp-content/uploads/'
PH_DANCE = 'https://cdn.filestackcontent.com/e9yFrpmTSOyHZ8VIrRhT'
PH_TABLE = 'https://cdn.filestackcontent.com/t5FrrUtWQIew4ZkWDLun'
PH_ROUND = WPU + '2021/04/three-engines.jpg'
PH_GOOSE = WPU + '2019/01/Untitled_HDR2.jpg'
PH_DINO = WPU + '2016/06/Mr.-Bones-and-191.jpg'
PH_RPO = WPU + '2020/07/31-CS-RPO-No.-254-scaled.jpg'
CREDIT = 'Photo: Colorado Railroad Museum.'
fhb = lambda u, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
bk = lambda u, label, k, cls='amx-btn': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me when 2027 dates are out', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'
def fig(src, alt, cap, w, h, credit=CREDIT):
    return (f'<figure class="amx-ph"><img src="{src}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>{credit}</span></figcaption></figure>')

# ---------------------------------------------------------------- head (kept pieces from the original top)
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
row = ORIG[ORIG.index('<p class="rtt-mp-row">'):]
row = row[:row.index('</p>') + 4]
assert 'rtt-mu-pass' in row and len(re.findall(r'<p[ >]', row)) == 1
badges = re.search(r'<p class="rtt-mu-badges">[\s\S]*?</p>', ORIG).group(0)
st = re.search(r'<span class="rtt-mu-tag rtt-mp-status">[\s\S]*?</span>', badges).group(0)
badges = badges.replace(st, '<span class="rtt-mu-tag rtt-mp-status">Open Tuesday to Sunday, 9 am to 5 pm; Polar Express sold out through December 23</span>')
hl = re.search(r'<ul class="rtt-mp-hl"[\s\S]*?</ul>', ORIG).group(0)
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="CO">\n' + crumb
 + '<p class="rtt-post__meta"><span>Golden, Colorado &middot; Updated December 8, 2026 &middot; 14 min read</span></p>'
 + badges
 + '<p class="rtt-post__lede">The Colorado Railroad Museum in Golden began as one man&rsquo;s refusal to let Colorado&rsquo;s narrow gauge railroads vanish. Today its 15-acre railyard holds more than 100 historic locomotives, passenger cars and cabooses around a 1959 depot and a working roundhouse, with Galloping Goose rides, steam-up weekends and, every November and December, THE POLAR EXPRESS Train Ride under coal smoke and stars.</p>'
 + hl + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
WEEKS = [('December 9 to 13', 'Wednesday to Sunday'), ('December 14 to 18', 'Monday to Friday'), ('December 19 to 23', 'Saturday to Wednesday, closing night')]
board = ('<div class="amx-tbl crm-board"><table><caption class="rtt-sr">THE POLAR EXPRESS Train Ride shows left in 2026 and their status on December 8, 2026</caption>'
 '<thead><tr><th scope="col">Nights</th><th scope="col">Showtimes</th><th scope="col">Standard and First Class on December 8</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{d}<small>{w}</small></th><td>5:00, 6:30 and 8:00 pm</td><td>Every listed show sold out</td></tr>' for d, w in WEEKS)
 + '</tbody></table></div>')
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="crm-xmas-h"><h2 id="crm-xmas-h">Cocoa in the pavilion, steam in the dark</h2>'
 '<p>The museum does not treat THE POLAR EXPRESS Train Ride as a train ride with a few extras. It is staged as a show in three acts, and the train is only the middle one. Act one happens indoors, in a heated pavilion, where families sit at tables for carols and a cabaret-style warm-up; at the posted showtime the cast breaks into the &ldquo;Hot Chocolate&rdquo; number, the cocoa and cookies come around, and the story from the book is acted out in front of you. Act two starts outside: a short walk to the track, Smokey and Steamer singing, and then a coal-fired steam locomotive rolling out of the dark with vintage coaches behind it while the Conductor calls for passengers.</p>'
 '<p>On the way to the North Pole the characters work the aisles. The elves dance, Santa hands out the first gift of Christmas, then boards for the return trip with a silver bell for every rider. Act three is back on the museum grounds, where each family gets its own moment with Santa and a photo. Allow 2 to 2&frac12; hours start to finish, and the museum changes the show a little every year.</p>'
 + fig(PH_DANCE, 'Performers in white chef hats and aprons dancing with raised trays of mugs on a stage during THE POLAR EXPRESS pre-show', 'The &ldquo;Hot Chocolate&rdquo; number in the pavilion opens every show.', 2560, 1440, 'Photo: Colorado Railroad Museum, via its FareHarbor booking page.')
 + '<ol class="amx-list" role="list">'
 + xtrip('3', 'shows a night', f'<a href="{RIDE}">Standard Seating</a>', 'November 6 to December 23, 2026 &middot; shows at 5:00, 6:30 and 8:00 pm &middot; 17155 W. 44th Avenue, Golden',
   '<p>Bought per person, so a party of any size can book. Your group shares a table in the pavilion, then rides in one of two coaches; staff assign the seats after purchase because the coaches hold different numbers. Each ticket brings cocoa, a cookie and a silver bell. Buy every ticket for your group in one order if you want to sit together; parties over 28 may be split between cars.</p>'
   '<p class="amx-trip__fare">2026 fares: $100 ages 16 and up, $80 ages 2 to 15, lap riders under 2 free with no seat of their own. Shows before Thanksgiving were 10% less.</p>',
   fhb(fh(FH_STD), 'Check Standard Seating', 'pe-standard') + f'<a class="amx-link" href="{RIDE}">Our Golden Polar Express guide</a>', 'amx-trip amx-trip--xmas')
 + xtrip('4', 'riders per table', 'First Class and First Class Preferred Viewing', 'Same nights and showtimes &middot; sold only as a whole table',
   '<p>First Class groups sit in the center of the pavilion and then get their own table in the parlor car. The new Preferred Viewing tables, added for 2026, sit nearer the stage and face the North Pole scene from the train. Each table also takes home four ceramic mugs, an ornament, a copy of the book and one First Class silver bell. The two First Class cars have a wide platform and end door, which is how wheelchair users board; accessible seating has to be chosen when you buy.</p>'
   '<p class="amx-trip__fare">2026 fares: $475 a table of four, $505 for Preferred Viewing, up to two lap riders under 2 free per table.</p>',
   fhb(fh(FH_FIRST), 'Check First Class tables', 'pe-first'), 'amx-trip amx-trip--xmas')
 + '</ol>'
 '<h3 class="amx-h3">Every December show is taken</h3>' + board
 + '<p class="amx-note">On December 8 the museum&rsquo;s FareHarbor calendar listed shows for December 9 to 23 and marked every listed show sold out, in Standard and First Class alike. The museum has sold out this event in advance every year since 2020. It does not refund tickets unless Travel Protection was bought, so returned seats are rare, but a canceled table can reappear on the booking calendar.</p>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Do not buy from a stranger.</b> The museum warns that fake tickets have been sold in past years. Its tickets are virtual, and a real transfer has to be reported to the museum with the new holder&rsquo;s name and email.</li>'
 '<li><b>Another steam-era Christmas 28 miles west.</b> On December 8 FareHarbor still showed open seats at <a href="/christmas-train-rides/colorado/santas-lighted-forest-georgetown">Santa&rsquo;s Lighted Forest at the Georgetown Loop</a> on a handful of evenings (December 9, 10, 16, 17 and 21) and at its daytime <a href="/christmas-train-rides/colorado/santas-rocky-mountain-adventure-georgetown">Santa&rsquo;s Rocky Mountain Adventure</a> on most days through December 18. The <a href="/christmas-train-rides/colorado/holiday-express-leadville">Leadville Holiday Express</a> and the walk-up <a href="/christmas-train-rides/colorado/christmas-trains-and-family-train-ride-granby">Moffat Road museum rides in Granby</a> are further up the mountains. Everything else is in <a href="/blog/christmas-train-ride-colorado">our Colorado Christmas train guide</a>.</li>'
 '<li><b>Be first in line for 2027.</b> Members got a week of early access in 2026 (September 22) before public sales opened on September 29. ' + al('christmas-2027', 'Email me when 2027 Polar Express dates post', 'amx-link') + '</li>'
 '<li><b>Daytime Christmas fun nearby.</b> Tree lightings and Santa visits around Denver are on <a href="/christmas-events/colorado">our Colorado Christmas events page</a>, and the museum&rsquo;s <a href="/christmas-events/the-polar-express-train-ride-golden-co">Polar Express event listing</a> is there too.</li></ul>'
 '<p class="amx-note">Show details, fares, seating rules and arrival times from the museum&rsquo;s Polar Express page and FAQ; seat status from its FareHarbor calendar. All checked December 8, 2026.</p></section>')

# ---------------------------------------------------------------- 2. History
ERAS = [('1948 to 1958', 'The Alamosa years', 'Robert W. Richardson starts saving rolling stock, records and parts as Colorado&rsquo;s narrow gauge companies shut down.'),
        ('1959', 'A depot in Golden', 'Richardson and Cornelius W. Hauck open the museum in a replica narrow gauge station; volunteers lay track for 50 pieces of equipment.'),
        ('1964', 'A foundation takes over', 'The nonprofit Colorado Railroad Historical Foundation forms to own and run the museum.'),
        ('1979 to 1990', 'Growing the collection', 'More than twenty full-size cars arrive, including the Bob and Julie Shank collection from Durango with Geese No. 6 and No. 7.'),
        ('1991 to 2000', 'The expansion years', 'Richardson retires in 1991; full-time staff, the Robert W. Richardson Railroad Library (1997), the track loop (1999) and the roundhouse and turntable (2000) follow.'),
        ('2025', 'A merger', 'The Rocky Mountain Railroad Club, founded in the late 1930s and known for its excursions, joins the museum.')]
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="crm-story-h"><h2 id="crm-story-h">A collector who would not let the narrow gauge die</h2>'
 '<p>In the late 1940s Colorado&rsquo;s mountain railroads were closing one after another. Falling ore prices and rising costs had already finished the Uintah Railway in 1939, the Rio Grande Junction in 1941 and the Silverton Northern in 1942; the Midland Terminal went in 1949 and the Rio Grande Southern in 1951. Robert W. Richardson decided somebody had to keep the pieces. He began gathering cars, railway paperwork and equipment for a small museum in Alamosa, and it filled up fast.</p>'
 '<p>In 1958, with his friend Cornelius Hauck, Richardson moved the whole effort to Golden, onto the former Colorado and Southern line where Clear Creek runs between North and South Table Mountains, a few minutes from downtown Denver. The two opened the Colorado Railroad Museum in 1959. Its main building, finished that year, was built as a replica of a small-town narrow gauge depot of the 1880s: wide eaves to keep waiting passengers dry, bay windows for the station agent to watch the platforms, and the yellow and brown that the Denver &amp; Rio Grande painted its own stations.</p>'
 '<h3 class="amx-h3">From the Iron Horse Motel to a roundhouse</h3>'
 '<p>Money was always tight. Volunteers laid track for the first 50 pieces of equipment, and Richardson built a motel to help pay the bills; the Iron Horse Motel stood where the roundhouse is now. In 1964 the nonprofit Colorado Railroad Historical Foundation took over ownership and operation. The mission has not changed: to preserve and share the history of railroading in the Rocky Mountain region, and especially its pioneering narrow gauge mountain lines, through collecting, research, exhibits and education.</p>'
 '<dl class="amx-roster crm-era">' + ''.join(f'<div><dt><b>{y}</b><span>{n}</span></dt><dd>{t}</dd></div>' for y, n, t in ERAS) + '</dl>'
 + fig(PH_GOOSE, 'A silver Rio Grande Southern Galloping Goose motorcar, No. 7, with riders inside, on track in front of a red caboose and a yellow water tank', 'Galloping Goose No. 7, one of the two Geese that came from the Shank collection in Durango.', 1282, 854)
 + '<p>The two Geese are the museum&rsquo;s best-known treasures. A Galloping Goose is part automobile and part railcar, a Depression-era machine the Rio Grande Southern built because it could not afford to keep running full trains, and the Geese helped keep that railroad out of bankruptcy. The museum still runs Geese on its own track, hosts the Goose Fest gatherings that bring several of the surviving motorcars together, and its staff revised and reissued Stan Rhine&rsquo;s history of them, <i>Tin Feathers, Wooden Trestles and Iron Men</i>.</p>'
 '<p>Steam is the other headline. The museum&rsquo;s Denver &amp; Rio Grande Western No. 491 is, the museum says, the largest coal-burning narrow gauge steam locomotive operating in North America, and it is the engine families meet in the dark on Polar Express nights. Rio Grande Southern No. 20 and D&amp;RGW No. 318, both built for the Florence &amp; Cripple Creek in the 1890s, are in the collection too; No. 20 starred at the 2026 Colorado Crossings weekend. Much of what runs depends on the restoration crew in the roundhouse, and much of what visitors learn comes from guides, storytellers and craft leaders. In 2025 the Rocky Mountain Railroad Club merged with the museum, adding decades of excursion history to its own.</p>'
 '</section>'
 + re.search(r'<aside class="rtt-mp-unique rtt-rv"[\s\S]*?</aside>', ORIG).group(0).replace('rtt-mp-unique rtt-rv', 'rtt-mp-unique amx-only'))

dm = re.search(r'<div class="rtt-mp-dm">[\s\S]*?</ol></div>', ORIG).group(0)
OLDDM = 'The museum gives rides on a Goose on scheduled Sundays and Tuesdays.'
assert OLDDM in dm, 'dm'
dm = dm.replace(OLDDM, 'The museum runs Goose rides on set dates each season; in 2026 that meant summer Fridays and a final weekend on October 24 and 25.')
museum = ('<section class="rtt-mp-sec amx" id="museum" aria-labelledby="crm-yard-h"><h2 id="crm-yard-h">Fifteen acres behind the yellow depot</h2>'
 '<p>Start inside the Depot Museum. Upstairs, the Upper Gallery plays videos the museum has made; downstairs, the Lower Gallery holds hands-on activities and changing exhibits, most recently the bilingual <i>Traqueros: Mexican Trackworkers and the American Railroad</i>, about the Mexican and Mexican American crews who built and maintained the nation&rsquo;s track. The hallway and staircase are hung with sixteen prize-winning and honored images from the Center for Railroad Photography &amp; Art contest, on show into 2027. Look for the telegrapher&rsquo;s office diorama, and the HO model railroad in the basement.</p>'
 '<p>Out the back door is the railyard: more than 100 locomotives, passenger cars and cabooses on 15 acres, many from the narrow gauge lines that once threaded Colorado&rsquo;s mountains and plenty of Denver &amp; Rio Grande Western equipment among them. Paved walkways and ramps reach the depot, the library and the roundhouse, where an observation gallery lets you watch restoration work, and the turntable is a working one. The grounds behave like a real railyard, with bells, whistles and heavy equipment, so keep small hands held. Finish at the Depot Store, where every purchase helps the museum.</p>'
 + fig(PH_ROUND, 'A black narrow gauge steam locomotive numbered 346 with steam rising, standing in front of the open doors of a brick roundhouse', 'A narrow gauge steamer outside the roundhouse, which opened in 2000 on the site of the old Iron Horse Motel.', 1814, 1299)
 + '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at the Colorado Railroad Museum">' + dm + '</aside>'
 '<p>The Robert W. Richardson Railroad Library, built in 1997, is a respected research collection for modelers, historians and anyone tracing a railroader in the family tree. Each Friday two guided walking tours start at 10:30 am (Highlights) and 1:30 pm (a themed tour, such as the Railroad Post Office or freight trains), for $3 on top of admission; members and children under 2 go free.</p>'
 + fig(PH_RPO, 'A dark green Colorado and Southern railway post office car lettered American Railway Express parked beside a platform under trees', 'Colorado &amp; Southern Railway Post Office car No. 254, the star of some Friday tours.', 2560, 1707)
 + '</section>')

# ---------------------------------------------------------------- 3. Other rides and fares
trips = ('<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="crm-rides-h"><h2 id="crm-rides-h">Saturday coaches, Goose days and steam-ups</h2>'
 '<p>Outside the Polar Express season the museum runs short trains on its own loop of track. Rides leave every half hour from 10 am to 3 pm, with the crew taking a lunch break at 12:30. Which train you get depends on the day.</p>'
 '<ol class="amx-list" role="list">'
 + xtrip('30', 'minutes between trains', 'Diesel coach rides', 'Saturdays mid January to mid May, late August and October &middot; Thursday to Sunday mid May to mid August',
   '<p>Historic coaches behind one of the museum&rsquo;s diesel-electric locomotives, and the easiest ride for little ones and wheelchair users, since the coaches are accessible by chair lift. The 2026 rides have finished; the museum says they return in mid January 2027, schedule to come. Early January has no Saturday trains, though the depot and yard stay open.</p>'
   '<p class="amx-trip__fare">Ride tickets $5 adults and seniors, $2 ages 2 to 17, on top of admission; online admission and ride together $17, $15 seniors 60+, $7 ages 2 to 17. Members and under 2 free.</p>',
   bk(S + '/timetable/train-rides/', 'Train ride dates', 'diesel') + al('diesel', 'Email me when 2027 rides post', 'amx-link'))
 + xtrip('2', 'Geese, No. 6 and No. 7', 'Galloping Goose rides', 'Set dates each season; 2026 ended October 24 and 25',
   '<p>A ride in one of the Rio Grande Southern&rsquo;s odd little motorcars, the thing train fans travel here for. In summer 2026 the Friday rides were on the Goose while Thursday, Saturday and Sunday stayed with the diesel. The Goose is not wheelchair accessible because of how it was originally built.</p>'
   '<p class="amx-trip__fare">2026 admission and ride: $17 adults, $15 seniors, $7 ages 2 to 17.</p>', al('goose'))
 + xtrip('6', 'steam-up events in 2026', 'Steam-up events', 'Spring to fall &middot; 2027 dates to be announced',
   '<p>Days when a coal-fired steam locomotive pulls the coaches, each with its own theme and activities from 10 am to 3 pm. In 2026 that meant Small Wonders Weekend (toy and scale trains, with steam rides both days), Colorado Crossings on May 16 and 17 (Denver&rsquo;s largest rail enthusiast event, a Florence &amp; Cripple Creek reunion with No. 20 and visiting D&amp;RGW No. 315 running double-headed), the Dinosaur Express Train on May 30 and 31, Colorado Power Days, Wild West Days with gold panning and Spike the Railroad Dog, and the Harvest Haunt Express in October with costumes, trick-or-treating, a hay bale maze and not-so-spooky haunted railcars.</p>'
   '<p class="amx-trip__fare">Busy event days are combo tickets only: online $17 adults, $15 seniors, $7 ages 2 to 17; at the gate $5 more each ($22, $20, $12).</p>',
   al('steam', 'Email me when steam-up dates post', 'amx-btn'))
 + xtrip('27', 'dollars, ages 1 and up', 'Day Out With Thomas', 'Three September weekends; in 2026 September 12 and 13, 19 and 20, 26 and 27',
   '<p>A ride behind a life-size Thomas the Tank Engine, Sir Topham Hatt photos, live entertainment and lawn games, for the event&rsquo;s 30th year in 2026. Advance tickets only, no walk-ups, and the museum closes to regular admission on those weekends. Members could buy a week early (July 21 in 2026, public July 28).</p>'
   '<p class="amx-trip__fare">2026: $27 for everyone 1 and up, plus service fees.</p>', al('thomas', 'Email me when Thomas tickets open'))
 + '</ol>'
 + fig(PH_DINO, 'A life-size dinosaur skeleton model posed beside the black steam locomotive No. 191 in front of the yellow depot', 'Dinosaurs and steam: Golden is near the ridge where the first Stegosaurus and Apatosaurus fossils were found, hence the Dinosaur Express Train.', 2000, 1500)
 + '<h3 class="amx-h3">What a regular day costs</h3>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Colorado Railroad Museum 2026 admission and ride prices</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Adult</th><th scope="col">Senior 60+</th><th scope="col">Ages 2 to 17</th><th scope="col">Notes</th></tr></thead><tbody>'
 '<tr><th scope="row">Admission</th><td>$12</td><td>$10</td><td>$5</td><td>Under 2 and members free</td></tr>'
 '<tr><th scope="row">Train ride add-on</th><td>$5</td><td>$5</td><td>$2</td><td>Regular ride days</td></tr>'
 '<tr><th scope="row">Combo, online</th><td>$17</td><td>$15</td><td>$7</td><td>Only option on busy event days</td></tr>'
 '<tr><th scope="row">Combo, at the gate</th><td>$22</td><td>$20</td><td>$12</td><td>Event days, $5 more each</td></tr>'
 '</tbody></table></div>'
 '<p>These are the museum&rsquo;s first increases in nearly a decade. Admission is free on SCFD Free Days on select Thursdays (reserve online; ride add-on $5 and $2) and for Boulder County residents with proof on Boulder County Free Days, which are booked by phone at (303) 279-4591. It is a Blue Star Museum, and groups call (800) 365-6263 to reserve.</p></section>')

SEASONS = [('christmas-2027', 'THE POLAR EXPRESS 2027', True), ('diesel', 'Train rides from January 2027', False), ('goose', 'Galloping Goose rides', False), ('steam', 'Steam-up weekends', False), ('thomas', 'Day Out With Thomas', False)]
NAMES = {'christmas-2027': 'Golden POLAR EXPRESS 2027', 'pe-standard': 'Golden Polar Express Standard 2026', 'pe-first': 'Golden Polar Express First Class 2026',
         'diesel': 'Colorado Railroad Museum train rides 2027', 'goose': 'Colorado Railroad Museum Goose rides 2027', 'steam': 'Colorado Railroad Museum steam-ups 2027',
         'thomas': 'Golden Day Out With Thomas 2027'}
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="crm-year-h"><h2 id="crm-year-h">The Golden year, month by month</h2>'
 '<ul class="amx-cal" role="list"><li><b>January</b><span>Grounds open, no Saturday trains early in the month; diesel rides return mid January.</span></li>'
 '<li><b>Spring</b><span>Saturday rides, Small Wonders Weekend, Colorado Crossings and the Dinosaur Express Train in May.</span></li>'
 '<li><b>Summer</b><span>Rides Thursday to Sunday, Goose Fridays, Colorado Power Days and Wild West Days.</span></li>'
 '<li><b>September</b><span>Three weekends of Day Out With Thomas; Polar Express tickets go on sale.</span></li>'
 '<li><b>October</b><span>Saturday rides, the last Goose weekend and the Harvest Haunt Express.</span></li>'
 '<li><b>November and December</b><span>THE POLAR EXPRESS in the evenings, daily after Thanksgiving.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="crm-alert-h"><h3 id="crm-alert-h">A heads-up before Golden tickets go</h3><p>Tick the trains you want. We send one short email as each goes on sale, which matters most for the Polar Express.</p>'
 '<fieldset><legend class="rtt-sr">Trains to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Watch these for me</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">These notes come from Rally Takes the Train, not from the museum, and cover only what you ticked. One click stops them. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before, people, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="crm-kids-h"><h2 id="crm-kids-h">Matching the day to the child</h2>'
 '<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>Under 2 get in and ride free. A Saturday diesel ride is short and the coaches have lifts; the Polar Express runs late and outdoors in December, so the 5:00 show suits the smallest.</span></li>'
 '<li><b>Ages 3 to 6</b><span>Day Out With Thomas, the Dinosaur Express Train, Story Time and Craft mornings (a storyteller reads a train book, such as a recent Thomas&rsquo;s Brave Adventure, and kids make a craft), and the turntable.</span></li>'
 '<li><b>Ages 6 to 12</b><span>The Galloping Goose, a steam-up weekend, the Harvest Haunt Express in costume, and the HO layout in the depot basement.</span></li>'
 '<li><b>Teens and grown rail fans</b><span>Friday guided tours, the library, cab tours of No. 491 on Colorado Crossings weekend, and Rails &amp; Cocktails evening lectures for adults.</span></li></ul>'
 '<ul class="amx-dos" role="list"><li><b>Pajamas are welcome</b> at the Polar Express, but coats are not optional: riders wait outside 10 to 15 minutes for the train, and the line to Santa can be outdoors too.</li>'
 '<li><b>Food notes.</b> The show cookies contain wheat and the cocoa contains milk; tell the museum about gluten at checkout for a substitute, or bring your own treat.</li>'
 '<li><b>No restrooms on the train.</b> Use the accessible restrooms by the pavilion and depot before boarding.</li>'
 '<li><b>Social stories</b> for a museum visit, a train ride and Day Out With Thomas are posted on the museum&rsquo;s accessibility page for kids who like to preview a new place.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
assert panel.count('<div') == panel.count('</div>')
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>9 am to 5 pm, Tuesday to Sunday; closed Mondays and major winter holidays</dd>', '<dd>9 am to 5 pm, Tuesday to Sunday; closed Mondays, Thanksgiving, December 24 and 25, December 31 and January 1; closes 2 pm the day before Thanksgiving</dd>'),
             ('<dd>Adults $12, seniors 60+ $10, ages 2 to 17 $5, under 2 and members free (as of October 2026)</dd>', '<dd>Adults $12, seniors 60+ $10, ages 2 to 17 $5, under 2 and members free; no general admission during Polar Express evening shows or Thomas weekends</dd>'),
             ('Goose rides on select Sundays and Tuesdays</dd>', 'Goose rides on set dates (summer Fridays in 2026); diesel rides return mid January 2027</dd>'),
             ('checked October 19, 2026. Confirm before you go.', 'checked December 8, 2026. Confirm before you go.')]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="crm-before-h"><h2 id="crm-before-h">Off McIntyre, onto 44th</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Getting there.</b> From Denver take I-70 to Colorado 58, exit at McIntyre Street, turn right, then immediately left onto West 44th Avenue. The museum is a little over a mile west, on the north side of the road, at 17155 W. 44th Avenue.</li>'
 '<li><b>Parking is free and on site,</b> but it fills on event days, which is why the museum pushes online tickets and asks riders to arrive 30 minutes before their train.</li>'
 '<li><b>Polar Express timing.</b> The time on your ticket is when the main show begins. Come 30 to 45 minutes early for the pre-show (suggested 4:30, 6:00 or 7:30 pm), but not more than an hour early. Check-in is opposite the main driveway gate into the parking lot; the Depot Store is the exit. The show runs in rain or snow.</li>'
 '<li><b>Dress for a railyard.</b> Most of the museum is outdoors. Wear real walking shoes or boots and layers; after a big snow, call (303) 279-4591 before you drive out.</li>'
 '<li><b>Field trips</b> run by reservation Tuesday to Friday, 9 am to 2 pm, booked at least two weeks ahead.</li></ul>'
 + panel + '</section>')
people = ('<section class="rtt-mp-sec amx" id="help" aria-labelledby="crm-help-h"><h2 id="crm-help-h">Members, guides and a roundhouse crew</h2>'
 '<p>The museum is a nonprofit, kept going by its staff, restoration crew, guides and volunteers. Membership starts at $50 (Hostler, one senior) and $60 (Brakeman, one adult); the Engineer level at $100 covers two adults and their children or grandchildren, and Conductor at $150 adds two guests and reciprocal admission at more than 1,000 museums through NARM. Every level brings free admission and free regular train rides, members-only equipment rides on appreciation days, early access to Thomas and Polar Express tickets, the <i>Iron Horse News</i> magazine and 10% off most Depot Store purchases. Members register their account online to use the discounts. The contact form handles membership, volunteering, sponsorship and party planning questions.</p></section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
COMO = '<li><a href="/museums/south-park-rail-society-como-roundhouse-colorado"><b>South Park Rail Society / Como Roundhouse</b><span>Como, CO &middot; about 25 mi</span></a></li>'
BRK = '<li><a href="/museums/high-line-railroad-park-breckenridge-colorado">'
assert COMO in near and BRK in near
near = near.replace(COMO, '').replace(BRK, COMO.replace('about 25 mi', 'about 48 mi') + BRK)
share = (f'<aside class="amx amx-share" aria-labelledby="crm-share-h" data-ke-skip><img src="{PH_TABLE}" alt="Children in Santa hats at a parlor car table looking out the window at a lit-up North Pole village" width="2442" height="1536" loading="lazy" decoding="async"><div><h2 id="crm-share-h">Planning Golden with someone?</h2><p>Send them the Polar Express status, the ride days and the fares in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (S + '/polar-express/', 'Colorado Railroad Museum: THE POLAR EXPRESS Train Ride'), (S + '/polar-express/faq/', 'Colorado Railroad Museum: Polar Express FAQ'),
    (S + '/plan-your-visit/', 'Colorado Railroad Museum: Plan Your Visit, hours and 2026 prices'), (S + '/timetable/train-rides/', 'Colorado Railroad Museum: Train Rides and events'),
    (S + '/museum-history/', 'Colorado Railroad Museum: History and Timeline'), (S + '/membership/', 'Colorado Railroad Museum: Memberships'),
    (S + '/accessibility/', 'Colorado Railroad Museum: Accessibility'), ('https://fareharbor.com/embeds/book/coloradorailroadmuseum/items/334118/?full-items=yes&amp;flow=no', 'FareHarbor booking calendar for the Polar Express')]) + '</ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src
src = src.replace(OLD, 'Hours, prices, ride days, Polar Express details and the museum&rsquo;s history come from its own website, and seat status from its FareHarbor calendar, checked December 8, 2026. Background from Wikipedia. First written October 19, 2026. Photos are the museum&rsquo;s own, from its website and booking page.')

FAQ = [
 ('Is the Polar Express in Golden sold out?', 'Yes, for 2026. On December 8 the museum&rsquo;s booking calendar showed every remaining show from December 9 to 23, Standard and First Class, as sold out. The event has sold out in advance every year since 2020. Tickets for 2027 should go on sale in late September, a week earlier for members.'),
 ('How much are Colorado Railroad Museum Polar Express tickets?', 'In 2026 Standard Seating was $100 for ages 16 and up and $80 for ages 2 to 15, with lap riders under 2 free. First Class was $475 per table of four and First Class Preferred Viewing $505 per table. Shows before Thanksgiving were 10% off, and members got a discount during their early access week.'),
 ('How long is the Polar Express at the Colorado Railroad Museum?', 'About 2 to 2&frac12; hours in all. It starts with a pre-show, the Hot Chocolate song and a re-enactment of the story in a heated pavilion, then a steam train ride to the North Pole with a silver bell from Santa, then a personal visit and photo with Santa back at the museum.'),
 ('What time should I arrive for the Polar Express in Golden?', 'Thirty to 45 minutes before your showtime, which is when the main show starts. Shows begin at 5:00, 6:30 and 8:00 pm, so arrive about 4:30, 6:00 or 7:30. Do not come more than an hour early. Check-in is opposite the main driveway gate into the parking lot, and parking is free.'),
 ('How much are Colorado Railroad Museum tickets?', 'For 2026 admission is $12 for adults, $10 for seniors 60 and up and $5 for ages 2 to 17; members and children under 2 are free. A train ride adds $5 for adults and seniors and $2 for kids. On busy event days only combo tickets are sold: $17, $15 and $7 online, or $5 more each at the gate.'),
 ('What are the Colorado Railroad Museum hours?', 'Tuesday to Sunday, 9 am to 5 pm, closed Mondays. It is also closed Thanksgiving, December 24 and 25, December 31 and January 1, and closes at 2 pm the day before Thanksgiving. General admission is not sold during Polar Express evening shows or Day Out With Thomas weekends.'),
 ('When does the Colorado Railroad Museum train ride run?', 'Diesel-pulled coach rides run Saturdays from mid January to mid May, in late August and in October, and Thursday to Sunday from mid May to mid August, leaving every 30 minutes from 10 am to 3 pm. The 2026 rides have ended; the museum says they return in mid January 2027.'),
 ('Can you ride the Galloping Goose in Golden?', 'Yes, on set dates. The museum owns Rio Grande Southern Geese No. 6 and No. 7 and runs Goose rides on its own track; in 2026 summer Friday rides were on the Goose and the last Goose weekend was October 24 and 25. The Goose is not wheelchair accessible.'),
 ('Is the Colorado Railroad Museum train ride wheelchair accessible?', 'The historic coaches behind the diesel locomotives are, by chair lift, and so are Day Out With Thomas and the Polar Express, where wheelchair users ride in the First Class cars and must buy accessible seating. The Galloping Goose is not. Paved walkways reach the depot, library and roundhouse gallery.'),
 ('Does the Colorado Railroad Museum do Day Out With Thomas?', 'Yes, on three September weekends; in 2026 they were September 12 and 13, 19 and 20, and 26 and 27, the event&rsquo;s 30th year. Tickets were $27 for ages 1 and up, advance only, and the museum closes to regular admission those weekends.'),
 ('What is the Harvest Haunt Express?', 'The museum&rsquo;s Halloween steam-up in October: a coal-burning steam locomotive pulls the trains, kids come in costume to trick-or-treat, and there is a silly graveyard, not-so-spooky haunted railcars, a hay bale maze and a pumpkin patch photo spot. Activities run 10 am to 3 pm, and advance tickets are recommended.'),
 ('Who founded the Colorado Railroad Museum?', 'Robert W. Richardson and Cornelius W. Hauck opened it in Golden in 1959, after Richardson outgrew his first museum in Alamosa, which he ran from 1948 to 1958. The nonprofit Colorado Railroad Historical Foundation has owned and run it since 1964.'),
 ('How long should we spend at the Colorado Railroad Museum?', 'Plan on two to three hours for the depot galleries, the 15-acre railyard and the roundhouse, more with a train ride, a Friday guided tour or a busy event day. Rail fans who want to see every one of the 100-plus cars can easily stay all day.'),
 ('Is the Colorado Railroad Museum the same as the Colorado Model Railroad Museum?', 'No. The Colorado Railroad Museum in Golden is about full-size trains on a 15-acre railyard, though its depot has an HO layout. The Colorado Model Railroad Museum is a separate museum in Greeley, about 52 miles north, built around a large model railroad.'),
 ('Is there a train museum near Denver?', 'Yes. The Colorado Railroad Museum is in Golden, a few minutes west of downtown Denver, and the Forney Museum of Transportation is in Denver itself, about 12 miles away. The Georgetown Loop Railroad is about 28 miles up I-70.'),
 ('How much is a Colorado Railroad Museum membership?', 'Levels run from $50 for one senior and $60 for one adult up to $100 for a family (two adults and their children or grandchildren under 18) and $150 for Conductor, which adds two guests and NARM reciprocal admission. Members get free admission and regular rides and early access to Polar Express and Thomas tickets.'),
 ('Can you have a birthday party at the Colorado Railroad Museum?', 'Yes, it takes party inquiries through the Plan a Party option on its contact form, and family memberships include $50 off a party rental. Package details are not posted online, so ask by form or at (303) 279-4591 about dates and group size.'),
 ('Are there free days at the Colorado Railroad Museum?', 'Yes. SCFD Free Days on select Thursdays give free admission with an online reservation, and train rides on those days cost $5 for adults and $2 for kids. Boulder County residents get free admission and rides on Boulder County Free Days with proof of residency. 2027 dates are to be announced.'),
]
strip_t = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">Colorado Railroad Museum: <em>{len(FAQ)} things families ask</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Polar Express'), ('story', 'Richardson&rsquo;s museum'), ('museum', 'The depot and yard'), ('rides', 'Rides and prices'),
    ('year', 'Calendar and alerts'), ('kids', 'By age'), ('before', 'Getting there'), ('nearby', 'Nearby'), ('faq', 'Questions')]) + '</ol></nav>'

ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = H.unescape('Colorado Railroad Museum in Golden: 100-plus historic railcars on a 15-acre railyard, Galloping Goose and diesel rides, and THE POLAR EXPRESS Train Ride each November and December.')
PL = {"@type": "Place", "name": "Colorado Railroad Museum, Golden", "address": {"@type": "PostalAddress", "streetAddress": "17155 W. 44th Avenue", "addressLocality": "Golden", "addressRegion": "CO", "postalCode": "80403", "addressCountry": "US"}}
def trip(key, name, desc, offers, dur, url):
    t = {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "itinerary": PL, "url": url,
         "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": url, **({"availability": "https://schema.org/SoldOut"} if so else {})} for n, p, so in offers]}
    if dur: t['duration'] = dur
    return t
FHU = lambda pk: f'https://fareharbor.com/embeds/book/coloradorailroadmuseum/items/{pk}/?full-items=yes&flow=no&asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
TT = [trip('polar-express', 'THE POLAR EXPRESS Train Ride, Golden', 'Three-part evening: pavilion pre-show with the Hot Chocolate song and a re-enactment, a steam train ride to the North Pole with a silver bell from Santa, then a visit with Santa. About 2 to 2.5 hours; November 6 to December 23, 2026 at 5:00, 6:30 and 8:00 pm. Sold out for 2026.',
           [('Standard, ages 16 and up', 100, True), ('Standard, ages 2 to 15', 80, True), ('First Class, table of four', 475, True), ('First Class Preferred Viewing, table of four', 505, True)], 'PT2H30M', FHU(FH_STD)),
      trip('rides', 'Museum train ride, Golden', 'Short ride in historic coaches behind a diesel-electric locomotive, or a Galloping Goose or steam locomotive on set days, leaving every 30 minutes from 10 am to 3 pm.',
           [('Adult admission and ride, online', 17, False), ('Senior 60+ admission and ride, online', 15, False), ('Ages 2 to 17 admission and ride, online', 7, False)], None, S + '/timetable/train-rides/')]
museum_id = None
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T17:00:00-07:00'; n['description'] = LEDE
    if n.get('@id', '').endswith('#museum') or 'Museum' in ts:
        museum_id = museum_id or n.get('@id')
        if n.get('@id') != museum_id: continue
        n['description'] = LEDE; n['priceRange'] = '$5 to $505'; n['telephone'] = '+1-303-279-4591'
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "09:00", "closes": "17:00"}]
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares', 'Train rides')] + [
            {"@type": "PropertyValue", "name": "Admission 2026", "value": "$12 adults, $10 seniors 60+, $5 ages 2 to 17, under 2 and members free"},
            {"@type": "PropertyValue", "name": "Train ride add-on 2026", "value": "$5 adults and seniors, $2 ages 2 to 17"},
            {"@type": "PropertyValue", "name": "Event day combo 2026", "value": "$17 adults, $15 seniors, $7 ages 2 to 17 online; $5 more each on site"},
            {"@type": "PropertyValue", "name": "Founded", "value": "1959 in Golden by Robert W. Richardson and Cornelius W. Hauck"}]
        n['subjectOf'] = (n.get('subjectOf') if isinstance(n.get('subjectOf'), list) else ([n['subjectOf']] if n.get('subjectOf') else [])) + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip_t(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip_t(a)}} for i, (q, a) in enumerate(FAQ)]
assert museum_id
for t in TT: t['provider'] = {"@id": museum_id}
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-crm')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
P = '.rtt-post.rtt-post.amx-page '
EXTRA = ('<style id="amx-crm-css">' + P + 'figure.amx-ph{margin:22px 0!important;padding:0!important}'
 + P + 'figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 + P + 'figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 + P + 'figure.amx-ph figcaption span{display:block;font-size:12px}'
 + P + '.amx-share img{object-fit:cover}' + P + 'button.amx-link{border:0!important;background:none!important;padding:0!important;cursor:pointer}'
 + P + '.crm-board td,' + P + '.crm-board td:nth-child(2),' + P + '.crm-board td:nth-child(3){font:600 14px/1.4 "Nunito",sans-serif!important;font-stretch:100%!important;white-space:normal!important;color:#231c19!important;text-align:left!important}'
 + P + '.crm-board th small{display:block;font-size:12px;color:#6b5f55;font-weight:600}'
 + P + '.crm-board thead th{color:#f8f4ee!important}'
 + P + '.crm-era dt b{white-space:nowrap}'
 + P + '#christmas .amx-trip__n span,' + P + '#rides .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 + '@media (max-width:600px){' + P + '.crm-board th,' + P + '.crm-board td{padding:8px 6px!important}}</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Colorado Railroad Museum: Golden Polar Express, train rides and prices'),
             ('"arkansas-missouri"', '"colorado-railroad-museum"'), ('"amx-1"', '"amx-crm-1"'), ('"ar-springdale"', '"co-golden"'),
             ('"Arkansas & Missouri Railroad"', '"Colorado Railroad Museum"'), ('"Springdale"', '"Golden"'), ('"Arkansas"', '"Colorado"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + museum + trips + year + kids + before + people + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-colorado"><span aria-hidden="true">&larr;</span> All train museums in Colorado</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'coloring', 'Barnes'] if w in txt], [w for w in ['rtt-s1', 'look-inside', 'rtt-mp-rally', 'rtt-free'] if w in NEW])
