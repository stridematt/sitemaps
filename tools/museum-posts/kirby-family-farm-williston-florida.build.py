import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'kirby-family-farm-williston-florida'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
K = 'https://www.kirbyfarm.com'
IT = 'https://www.itickets.com/events/486796'
WIX = 'https://static.wixstatic.com/media/'
P_LOCO = '74b7a4_a3872d2af1e0471085e260a1db96668a.jpg'
P_TRACK = '74b7a4_96fce91a6097441b93b32224954f04ce.jpg'
bk = lambda u, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener" data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me when 2027 dates open', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
RIDE = '/christmas-train-rides/florida/christmas-train-williston'
def fig(pid, w, h, alt, cap):
    return f'<figure class="amx-ph"><img src="{WIX}{pid}" alt="{alt}" width="{w}" height="{h}" style="object-position:50% 85%" loading="lazy" decoding="async"><figcaption>{cap} Photo: Kirby Family Farm.</figcaption></figure>'

# ---------------------------------------------------------------- head
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
row = re.search(r'<p class="rtt-mp-row">[\s\S]*?</p>\n</div>', ORIG).group(0)[:-len('\n</div>')]
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="FL">\n' + crumb
 + '<p class="rtt-post__meta"><span>Williston, Florida &middot; Updated December 8, 2026 &middot; 13 min read</span></p>'
 + '<p class="rtt-post__lede">As a boy, Daryl Kirby saved $500 to bid on a train at the Six Gun Territory auction and was not allowed to go. Thirty years later he and his wife Tracy laid 1.3 miles of narrow gauge track on a Levy County farm, and every December families ride it through thousands of Christmas lights while the money goes to kids who need a friend.</p>'
 + '<p class="rtt-mu-badges"><span class="rtt-mu-tag rtt-mu-tag--hr">Heritage railroad with a museum</span><span class="rtt-mu-tag rtt-mu-tag--x">Train rides</span><span class="rtt-mu-tag rtt-mp-status">Christmas Train nights through December 26, 2026; otherwise open for themed events and arranged visits</span></p>'
 + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
def xtrip(n, unit, h, k, body, act, cls='amx-trip amx-trip--xmas'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'
NIGHTS = [('Thanksgiving weekend', 'Friday November 27 and Saturday November 28 (already run)'),
          ('December 4 and 5', 'Friday and Saturday (already run)'),
          ('December 11 to 13', 'Friday, Saturday and Sunday'),
          ('December 18 to 23', 'Six nights in a row, Friday through Wednesday, the last ones with Santa'),
          ('December 26', 'The Saturday after Christmas: every activity except the visit with Santa')]
COVERS = [('The train', 'About 20 minutes around the farm behind one of its century-old narrow gauge locomotives, through thousands of lights.'),
          ('Santa&rsquo;s Cottage', 'A visit with the farm&rsquo;s own Santa. Photos on your phone or camera are free.'),
          ('Elf Gift Surprise', 'Children 10 and under get a new, preselected gift from an elf. For foster and special needs youth the age goes up to 17.'),
          ('Tractor wagon ride', 'Out to a town that seems to have lost its Christmas spirit, for a short Christmas story.'),
          ('Carousel and Ferris wheel', 'The Kirbys&rsquo; imported Italian carousel, an antique Ferris wheel and a few extra rides from corporate partners.'),
          ('Shows', 'A Christmas magic show on the depot stage, the Christmas Buddies mascots and their dance party, and movies again this year, so bring folding chairs.')]
xmas = ('<section class="rtt-mp-sec amx amx-trips amx-xmas" id="christmas" aria-labelledby="amx-xmas-h"><h2 id="amx-xmas-h">Christmas Train nights on the farm</h2>'
 '<p>The 2026 Christmas Train is the farm&rsquo;s fifteenth, by its own count. It is put on by volunteers, and the teens from the farm&rsquo;s programs help set it up and greet guests. Every ticket is collected as a donation to the farm and its programs for at-risk and special needs children, which is why the farm calls the price a contribution. When we checked iTickets on December 8, all nine remaining nights still had advance tickets.</p>'
 '<ol class="amx-list" role="list">'
 + xtrip('20', 'minutes', 'The Christmas Train at Kirby Family Farm', 'Select nights, November 27 to December 26, 2026. Gates 6:00 p.m., first train 6:30, then about every half hour',
   '<p>The ride is a loop of the farm property in open-air coaches, pulled by a narrow gauge engine that dates to the 1800s, with lights on both sides most of the way. After the train there is a whole evening on the grounds: Santa, the elves, a carousel and a hayride, so plan on two or three hours. Advance ticket holders may be let in first. The last train leaves at 9:00 if the line calls for it, the activities stop taking guests at 9:00, and the gates close at 10:00.</p>'
   '<p class="amx-trip__fare">Ages 10 and up: $23.59 online, which is the farm&rsquo;s $19.99 contribution plus iTickets fees, or $25 at the gate. Ages 3 to 9: $15.33 online ($12.99 plus fees) or $15 at the gate. Two and under free, on a lap if seats are short. Fast Pass add-on $11.80 online.</p>'
   '<p>Online sales close at 5:00 p.m. on the night itself. The gate sells only what is left, and the farm warns that many nights sell out, so check before you drive.</p>',
   bk(IT, 'Get Christmas Train tickets', 'christmas-train') + f'<a class="amx-link" href="{RIDE}">Our Williston Christmas Train guide</a>')
 + '</ol>'
 '<h3 class="amx-h3">The 2026 nights</h3><ul class="amx-cal" role="list">' + ''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in NIGHTS) + '</ul>'
 + fig(P_LOCO, 1650, 1275, 'A red narrow gauge steam-style locomotive and open-air passenger cars at Kirby Family Farm, with volunteers in period costume in front', 'One of the farm&rsquo;s locomotives with its open-air coaches on an event day.')
 + '<h3 class="amx-h3">What one ticket covers</h3><dl class="amx-roster">' + ''.join(f'<div><dt><b>{a}</b></dt><dd>{b}</dd></div>' for a, b in COVERS) + '</dl>'
 '<p class="amx-note">Food and souvenirs cost extra. The Fast Pass moves you to the front of the line for the train, the tractor ride and the amusement rides, but not for Santa or the Elf Shoppe, and only a few are sold each night. Dates, times and contributions from kirbyfarm.com and the farm&rsquo;s iTickets page, checked December 8, 2026. Rally earns nothing on these tickets. '
 + al('christmas-2027', 'Email me when the 2027 Christmas Train opens', 'amx-link') + '</p></section>')

# ---------------------------------------------------------------- 2. History
TL = [
 ('Boyhood', 'Daryl Kirby, born in Lakeland, spends every spare day with his grandfather Lincoln Phillips, an engineer, on his farm in Seffner, and plays in the rail yard &ldquo;bone yard&rdquo; of old train parts. When Six Gun Territory at Silver Springs auctions its equipment, he has $500 saved for a train. His mother says no.'),
 ('2003', 'Daryl marries Tracy, a Williston native he met when she rented videos at his store in town. Together they raise five children. Tracy finishes a teaching degree and teaches at Williston Elementary from 2007 to 2013, where she sees how many children need lessons a classroom cannot give.'),
 ('2011', 'The Kirbys buy 110 acres in Levy County to build an outreach farm. First they rescue an abandoned locomotive from the late 1800s, converted from steam to diesel hydraulic for a theme park in the 1970s. Squirrels were living in the engine.'),
 ('2012', 'Volunteers, from a 120-ton crane operator to a police escort, bring No. 19 home, and diesel mechanic Neal Frisbie helps get it running in just under a year. The first train ride on the farm takes place in December, and that same month a small Christmas Express runs for family and friends.'),
 ('2013', 'The first full year. The Kirbys hoped for 10,000 visitors and got more than 25,000, over 10,000 of them at the Christmas Express, which ended up turning people away. That year brought a Rock-n-Roll Easter Train with 125,000 plastic eggs, Dad&rsquo;s Day, The Lost Railroad at Halloween and the first outreach programs.'),
 ('2014', 'On June 23 the farm receives its 501(c)(3) status. Ocala Style magazine reports that No. 19 and its five cars, once boxcars, came from the Denver &amp; Rio Grande, and that the 1.3 miles of track make it the largest railroad on private property in Florida.'),
 ('Today', 'Five locomotives, six open-air coaches and a calendar of themed weekends that pay for free programs. The farm says it is fully donation funded with no government money, and that less than 9 percent of its program effort goes to the public events.'),
]
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="amx-story-h"><h2 id="amx-story-h">Thirty years waiting for a train</h2>'
 '<p>Kirby Family Farm calls itself a history, educational and railroad museum, and its motto is to help children stay on track, or get back on track, in life. The trains are the teaching tool. Old engines that were rescued and restored become the example: with love and care, things written off can be saved, children included. Its main audience is at-risk, foster, medically needy, terminally ill and special needs kids, referred by hospitals, counselors, guardians ad litem, police, foster agencies and social workers.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{y}</b></dt><dd>{t}</dd></div>' for y, t in TL) + '</dl>'
 + fig(P_TRACK, 1650, 1275, 'A volunteer in overalls walks beside a red and yellow narrow gauge locomotive on weedy track at the farm while a man watches from a red pickup', 'Bringing a locomotive along the farm&rsquo;s own track.')
 + '<p>Ocala Style also quoted an appraiser who put the old engine and cars at over $3 million, one of three trains like it still operating, and ranked the farm&rsquo;s narrow gauge line third in Florida behind only Disney World and Busch Gardens. Those are the 2014 article&rsquo;s figures, kept on the farm&rsquo;s own &ldquo;Meet the Kirbys&rdquo; page.</p>'
 '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">A railroad museum built around mentoring</h2><p>Few rail sites anywhere put youth outreach first the way this one does. The trains and exhibits exist mainly to teach and encourage kids who are struggling, and the teens the farm mentors help host the public nights, practicing how to talk with strangers in a supervised setting.</p></aside>')

# ---------------------------------------------------------------- 2b. The collection and the programs
LOCOS = [('Tracy Lynn, No. 19', 'The farm&rsquo;s first locomotive, the 1800s engine that started it all.'),
         ('Elizabeth, No. 3', 'Last ran at Opryland USA in Nashville.'),
         ('Beatrice, No. 4', 'Also from Opryland USA. The farm&rsquo;s page says it was being restored to pull the 2017 Christmas train.'),
         ('Ernest', 'A Plymouth mining locomotive that last worked at Busch Gardens Williamsburg.'),
         ('Sarge', 'A 1954 Baldwin donated by the US Air Force in 2016. At retirement the Air Force told the farm it was the oldest active locomotive at any Air Force installation in the world.')]
PROGS = [('Friends of a Hero, 2013', 'Free after-school help for ages 7 to 17 living through a hard situation or a recent loss: homework, farm chores, fun and one-on-one time with a leader.'),
         ('Foster the Future, 2013', 'Mentoring and group visits. Foster children come free to every family event with preregistration, and about 2,900 were invited to the first Big Birthday Bonanza in May 2017.'),
         ('Medically needy and special needs, 2013', 'Private visits planned one child at a time, sometimes learning to run the train itself.'),
         ('Street Camp, 2014', 'Summer camp brought into low income neighborhoods, starting with a street cleanup.'),
         ('Brave Girls, 2016', 'Mentoring for girls 12 to 18. Any girl can join; email info@kirbyfarm.com.'),
         ('Children of incarcerated parents, 2017', 'Help for kids to choose a healthier path, and where right, to rebuild a bridge to the parent.'),
         ('Field trips, 2013', 'Railroad history and farm lessons for classes, from building track to picking peanuts and cotton.')]
museum = ('<section class="rtt-mp-sec amx" id="museum" aria-labelledby="amx-mus-h"><h2 id="amx-mus-h">Five locomotives, six open cars</h2>'
 '<p>The farm describes a living museum of railroad, agriculture, industry and science exhibits spread over more than 110 acres. Its railroad page lists five locomotives and six open-air passenger cars, and riders pass ghost boxcars and what the farm calls the world&rsquo;s largest intact display of the Circus Train. The page is marked as under construction, so there is no full roster online yet.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{a}</b></dt><dd>{b}</dd></div>' for a, b in LOCOS) + '</dl>'
 '<h3 class="amx-h3">Where the ticket money goes</h3>'
 '<p>The railroad page says more than 3,000 children took part in the outreach programs and events last year at no cost; the outreach page puts the number invited each year at over 10,000, and so does the Heritage Rail Alliance listing. These are the programs the farm names, with the year each began.</p>'
 '<ul class="amx-dos" role="list">' + ''.join(f'<li><b>{a}.</b> {b}</li>' for a, b in PROGS) + '</ul></section>')

# ---------------------------------------------------------------- 3. Rest of the year
line = '''<figure class="amx-prof" aria-labelledby="amx-prof-c"><svg viewBox="0 0 720 220" role="img" aria-labelledby="amx-prof-t amx-prof-d"><title id="amx-prof-t">The farm loop</title><desc id="amx-prof-d">A sketch of the 1.3 miles of narrow gauge track that circle the Kirby Family Farm property, starting and ending at the depot stage, passing the boxcars and Circus Train display and running out through the woods.</desc>
<path d="M120 150 C 60 120 70 50 170 44 S 420 30 540 52 S 690 110 620 160 S 360 196 230 182 S 150 168 120 150 Z" fill="none" stroke="#231c19" stroke-width="4"/>
<path d="M120 150 C 60 120 70 50 170 44" fill="none" stroke="#8c1005" stroke-width="7"/>
<g class="amx-svg-dot"><circle cx="230" cy="182" r="8"/><circle cx="170" cy="44" r="5"/><circle cx="540" cy="52" r="5"/><circle cx="620" cy="160" r="5"/></g>
<g class="amx-svg-l"><text x="230" y="210" text-anchor="middle">Depot stage</text><text x="170" y="30" text-anchor="middle">Boxcars</text><text x="540" y="38" text-anchor="middle">The woods</text><text x="640" y="190" text-anchor="middle">Circus Train</text><text x="360" y="118" text-anchor="middle">110 acres of farm</text></g></svg>
<figcaption id="amx-prof-c">A sketch, not a map: one loop of about 1.3 miles, so every ride starts and ends where you boarded. The labels name what riders pass, not exactly where.</figcaption></figure>'''
EVENTS = [
 ('21', 'March', 'cornDog', 'National Corn Dog Day', K + '/corn-dog-festival', 'One Saturday, March 21 in 2026, gates 10:00 a.m. to 4:00 p.m.',
  'A train ride with a conductor who tells &ldquo;corny&rdquo; jokes, the Corn Dog Clash wrestling, a live show called The Great Corn Dog Caper, a trolley to BloomTown, an eating contest, the Fort Kirby Playground for ages 9 and under, and a free corn dog plushie for the first 200 kids.',
  'Advance $23.99 ages 10 and up, $12.99 ages 3 to 9; gate $25 and $15 if any are left. Free day parking.', 'corn-dog'),
 ('7', 'attractions', 'scary', 'ScaryTrain', K + '/scarytrain', 'Fall weekend nights; in 2026, September 26 to October 30. Gates 7:00 p.m., first train about 7:30 and every half hour',
  'Conductor Clydeen tells tales of life and death along the tracks on the train ride itself, rated mild to moderate. Then come the haunts: Clown Woods, The Trailer Park, The Not-So-Funhouse, the Hearse Hunt, Outlaw Junction and Danowski&rsquo;s Dungeon, a garage haunt made from the late Tim Danowski&rsquo;s own decorations. Actors never touch guests, and costumes are not allowed.',
  'All-inclusive combo pass $20 in advance plus fees; Fast Pass $10 more. The farm says it is not recommended for small children.', 'scarytrain'),
 ('2', 'days', 'sixgun', 'Six Gun Territory Wild West Weekend', K + '/six-gun-territory-wild-west-weekend', 'A November weekend; November 7 and 8 in 2026, 10:00 a.m. to 4:00 p.m.',
  'A reunion of gunfighters, can-can dancers and cast from the old Six Gun Territory park at Silver Springs, the same park whose train Daryl tried to buy as a boy. Outlaws hold up the train, and there is bluegrass, a village and things on display from Six Gun.',
  'Advance $19.99 ages 10 and up, $10.99 ages 3 to 9; gate $25 and $15.', 'six-gun'),
 ('110', 'acres', 'field', 'Field trips and group outings', 'mailto:info@kirbyfarm.com', 'Any time of year, when space allows',
  'Private field trips, group outings and special occasions for supporters, kept limited so they do not crowd out the outreach work. Classes learn railroad history and farm life hands on.',
  'No charge; the farm asks for a reasonable donation to cover the visit.', 'field-trips'),
]
def etrip(n, u, key, name, link, k, body, fare, alk):
    a = f'<a href="{link}">{name}</a>' if link.startswith('mailto') else f'<a href="{link}" target="_blank" rel="noopener">{name}{SR}</a>'
    act = al(alk) if alk != 'field-trips' else '<a class="amx-btn" href="mailto:info@kirbyfarm.com?subject=Field%20trip%20request">Email the farm</a>'
    return xtrip(n, u, a, k, f'<p>{body}</p><p class="amx-trip__fare">{fare}</p>', act, 'amx-trip')
trips = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="amx-trips-h"><h2 id="amx-trips-h">The farm&rsquo;s year beyond December</h2>'
 '<p>The farm is busy all year with its programs, but the public comes in through a handful of themed events, each with a train ride. None of the 2027 dates were posted on December 8, so each card can send you one email when they are.</p>' + line
 + '<ol class="amx-list" role="list">' + ''.join(etrip(*e) for e in EVENTS) + '</ol>'
 '<p class="amx-note">Dates, times and contributions are the 2026 ones from each event page on kirbyfarm.com, checked December 8, 2026. All tickets are donations: no refunds or exchanges, and lost tickets cannot be replaced.</p></section>')

# ---------------------------------------------------------------- 3b. Fares
fares = ('<section class="rtt-mp-sec amx amx-cars" id="fares" aria-labelledby="amx-fares-h"><h2 id="amx-fares-h">What each night costs</h2>'
 '<p>The farm posts its prices as suggested contributions, and iTickets adds its fees on top for advance tickets. Children 2 and under are free at every event.</p>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">Kirby Family Farm event prices, checked December 8, 2026</caption><thead><tr><th scope="col">Event</th><th scope="col">Ages 10 and up</th><th scope="col">Ages 3 to 9</th><th scope="col">Fast Pass</th><th scope="col">Notes</th></tr></thead><tbody>'
 '<tr><th scope="row">Christmas Train 2026</th><td>$23.59</td><td>$15.33</td><td>$11.80</td><td>Online, fees included. Gate $25 and $15 if left</td></tr>'
 '<tr><th scope="row">ScaryTrain</th><td>$20</td><td>$20</td><td>$10</td><td>One 2026 advance price for everyone, plus fees; not for small children</td></tr>'
 '<tr><th scope="row">Corn Dog Day</th><td>$23.99</td><td>$12.99</td><td>None</td><td>2026 advance; gate $25 and $15</td></tr>'
 '<tr><th scope="row">Wild West Weekend</th><td>$19.99</td><td>$10.99</td><td>None</td><td>2026 advance; gate $25 and $15</td></tr>'
 '</tbody></table></div>'
 '<p><b>On a tight budget?</b> The farm&rsquo;s &ldquo;Give a Day, Get a Day&rdquo; program trades a day of volunteering for an all-inclusive pass you can use yourself or give away. Groups of 20 or more can ask for custom packages with meal vouchers; 50 or more can have their own railroad car, and 200 or more their own train.</p></section>')

# ---------------------------------------------------------------- 3c. Alerts
SEASONS = [('christmas-2027', 'Christmas Train 2027', True), ('corn-dog', 'National Corn Dog Day', False), ('scarytrain', 'ScaryTrain (teens and adults)', False), ('six-gun', 'Six Gun Territory Wild West Weekend', False)]
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="amx-year-h"><h2 id="amx-year-h">Hear when the next tickets go up</h2>'
 '<p>The farm posts each event a few weeks or months ahead and asks people to register early, because busy nights fill. In 2026 the order ran like this:</p>'
 '<ul class="amx-cal" role="list"><li><b>March</b><span>National Corn Dog Day</span></li><li><b>Late September and October</b><span>ScaryTrain weekend nights</span></li><li><b>Early November</b><span>Six Gun Territory Wild West Weekend and reunion</span></li><li><b>Thanksgiving to December 26</b><span>The Christmas Train</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="amx-alert-h"><h3 id="amx-alert-h">One email when the dates you want are posted</h3><p>Tick what your family would go to.</p>'
 '<fieldset><legend class="rtt-sr">Events to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Let me know</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This comes from Rally Takes the Train, not from the farm, and only once tickets for your picks are on sale. You can unsubscribe whenever you like. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids and before you go
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="amx-kids-h"><h2 id="amx-kids-h">Which night for which kid</h2>'
 '<ul class="amx-age" role="list"><li><b>Toddlers</b><span>The Christmas Train, before Christmas so Santa is there. Under 3 is free, and a 20-minute ride fits a short attention span. Go on an early train.</span></li><li><b>5 to 10</b><span>Christmas, Corn Dog Day or the Wild West weekend. Kids 10 and under get the elf gift at Christmas, and the train robbery is a hit with cowboys of any size.</span></li><li><b>Teens</b><span>ScaryTrain, if they like a real fright, and the volunteer program, whose hours count as community service for most programs.</span></li></ul>'
 '<p>The old Christmas Express of 2013 had a live nativity and an outdoor cinema; the movies are back this year. Earlier years also brought a family-friendly Halloween train called The Lost Railroad and a Rock-n-Roll Easter Train, so ask the farm what is planned for spring.</p></section>')
panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
assert panel.count('<div') == panel.count('</div>'), (panel.count('<div'), panel.count('</div>'))
HL = re.search(r'<ul class="rtt-mp-hl" role="list">[\s\S]*?</ul>', ORIG).group(0)
HL = HL.replace('Christmas, Easter and Halloween events', 'Christmas, Halloween, Wild West and Corn Dog Day events')
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('Train rides during ScaryTrain and the Christmas event; ScaryTrain trains leave about every half hour from about 7:30 pm', 'Train rides at every themed event; Christmas trains every half hour from 6:30 pm, ScaryTrain trains from about 7:30 pm'),
             ('Event tickets vary; field trips and group outings are free with a suggested donation', 'Christmas Train $19.99 ages 10 and up and $12.99 ages 3 to 9 before fees, under 3 free; field trips and group outings are free with a suggested donation'),
             ('ScaryTrain, Christmas train, Easter event, Six Gun Territory Reunion', 'Christmas Train, ScaryTrain, Six Gun Territory Wild West Weekend and Reunion, National Corn Dog Day'),
             ('Christmas and Easter events for all ages; ScaryTrain for older kids and teens', 'Christmas Train and daytime events for all ages; ScaryTrain for older kids and teens'),
             ('checked October 19, 2026. Confirm before you go.</p>', 'checked December 8, 2026. Confirm before you go.</p>' + HL)]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="amx-before-h"><h2 id="amx-before-h">Before you head to Williston</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Finding it.</b> 19650 NE 30th Street, Williston, about twenty minutes off Interstate 75 and between Ocala and Gainesville. The farm says it is &ldquo;in the middle of nowhere, but close to everywhere&rdquo;, under two hours from Orlando, Tampa and Jacksonville. Use the farm&rsquo;s Map and Directions page at night.</li>'
 '<li><b>Arrive at 6:00.</b> No one is admitted, and no food is served, before the gates open. Groups should be there by 5:30 to make the first train.</li>'
 '<li><b>Will call.</b> If your passes are at the kiosks, bring photo ID and your confirmation number.</li>'
 '<li><b>Food.</b> Boiled peanuts, hot dogs, hamburgers, nachos, ribbon fries, funnel cakes, cotton candy and kettle popcorn, with picnic tables. Some vendors take cash only. Coolers and outside food or drink are not allowed.</li>'
 '<li><b>Bring</b> folding chairs or blankets and a camera; it is a big place.</li>'
 '<li><b>Not allowed:</b> pets, alcohol, drugs, firearms and profanity. Smoking only in the marked area.</li>'
 '<li><b>Weather.</b> Rain or shine. High wind can close some activities, and there are no refunds for weather. Any cancellation is posted online and on the farm&rsquo;s phone message at 352-812-7435.</li>'
 '<li><b>Wheelchairs and strollers.</b> The farm says the train is wheelchair accessible and it has hosted many guests in wheelchairs and strollers, but the ground is farm ground, so use your judgment.</li>'
 '<li><b>Where to stay.</b> Comfort Suites Rainbow River in Dunnellon is a farm partner, and Ocala is a short drive east.</li></ul>'
 + panel + '</section>')

people = ('<section class="rtt-mp-sec amx" id="people" aria-labelledby="amx-people-h"><h2 id="amx-people-h">The volunteers behind every night</h2>'
 '<p>The people parking cars, greeting you, running the train, playing the mascots and acting in the shows are volunteers, and the farm calls them family members. Individuals, families, clubs and businesses can serve one day or regularly, internships exist, and hours count as community service for most programs. Hungry Howie&rsquo;s is the official ScaryTrain sponsor, and CSX and Comfort Suites Rainbow River are among the farm partners. The farm suggests that anyone thinking about giving or helping come to an event first; email info@kirbyfarm.com to start. Gifts are tax deductible.</p></section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
share = (f'<aside class="amx amx-share" aria-labelledby="amx-share-h" data-ke-skip><img src="{WIX}{P_LOCO}" alt="Kirby Family Farm locomotive and open coaches under a blue sky" width="1650" height="1275" loading="lazy" decoding="async"><div><h2 id="amx-share-h">Planning a farm night with others?</h2><p>Send them the Christmas Train nights, prices and arrival tips in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (K + '/the-christmas-express', 'The Christmas Train page and FAQ'), (IT, 'Christmas Train 2026 on iTickets'), (K + '/who-we-are-1', 'Who we are'),
    (K + '/hours-directions', 'Meet the Kirbys (Ocala Style, April 30, 2014, by Cynthia McFarland)'), (K + '/copy-of-outreach', 'Our historic railroad collection'),
    (K + '/copy-of-rock-n-roll-easter-train', 'Outreach programs'), (K + '/scarytrain', 'ScaryTrain'), (K + '/volunteer', 'Volunteer')]) + '</ul>', 1)
old = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert old in src
src = src.replace(old, 'Facts come from the farm&rsquo;s own website, including the 2014 Ocala Style profile it republishes, its iTickets page and its social pages. First written October 19, 2026; dates, prices and policies rechecked December 8, 2026. Photos are the farm&rsquo;s own.')

FAQ = [
 ('Does Kirby Family Farm have a Christmas train?', 'Yes. The Christmas Train runs on select nights from November 27 to December 26, 2026, its fifteenth year. It is a 20-minute ride around the farm through thousands of lights, and the ticket also covers Santa, an elf gift for kids 10 and under, a tractor wagon story ride, the carousel, a Ferris wheel and shows.'),
 ('What nights is the Kirby Farm Christmas Train in 2026?', 'November 27 and 28; December 4, 5, 11, 12, 13, 18, 19, 20, 21, 22 and 23; and December 26. On December 26 everything runs except the visit with Santa.'),
 ('What time does the Kirby Farm Christmas Train start?', 'Gates open at 6:00 p.m. and the first train leaves at 6:30, then about every half hour. The last ride is at 9:00 if needed, activities stop taking guests at 9:00, and the gates close at 10:00.'),
 ('How much are Kirby Family Farm Christmas Train tickets?', 'As of December 8, 2026: $23.59 online for ages 10 and up and $15.33 for ages 3 to 9, iTickets fees included, or $25 and $15 at the gate if any are left. Children 2 and under are free. A Fast Pass is $11.80 online.'),
 ('Are Kirby Farm Christmas Train tickets sold out?', 'Not on December 8, 2026: iTickets showed advance tickets in stock for all nine remaining nights. Online sales close at 5:00 p.m. each night, and the farm says many nights sell out, so check before you drive.'),
 ('Can you get refunds on Kirby Farm tickets?', 'No. Every ticket is a donation to the nonprofit, so there are no refunds or exchanges, including for weather, and lost tickets cannot be replaced.'),
 ('Where is Kirby Family Farm?', 'At 19650 NE 30th Street, Williston, Florida 32696, in Levy County about twenty minutes from Interstate 75, between Ocala and Gainesville. The phone is (352) 812-7435 and the email is info@kirbyfarm.com.'),
 ('Is Kirby Family Farm open every day?', 'No. The farm runs its outreach programs year round, but the public comes during themed events or on arranged field trips, group outings and special occasions, which are free with a requested donation.'),
 ('What is ScaryTrain at Kirby Farm?', 'The farm&rsquo;s fall haunt, on weekend nights from late September through October in 2026. Conductor Clydeen tells ghost stories on a train ride rated mild to moderate, and then come haunts such as Clown Woods, The Trailer Park, the Hearse Hunt, Outlaw Junction and Danowski&rsquo;s Dungeon. Gates open at 7:00 and the first train leaves about 7:30.'),
 ('Is ScaryTrain too scary for young kids?', 'The farm says it is not recommended for small children, and several haunts are rated wild. Most families save it for teens; younger children do better at the Christmas Train or the daytime events.'),
 ('What trains does Kirby Family Farm have?', 'Five locomotives and six open-air passenger cars: No. 19 Tracy Lynn, an 1800s engine linked to the Denver &amp; Rio Grande; Elizabeth and Beatrice from Opryland USA; Ernest, a Plymouth from Busch Gardens Williamsburg; and Sarge, a 1954 Baldwin from the US Air Force.'),
 ('How long is the Kirby Farm railroad?', 'About 1.3 miles of narrow gauge track, which a 2014 Ocala Style profile called the largest railroad on private property in Florida. The Christmas ride around it takes about 20 minutes.'),
 ('Who started Kirby Family Farm?', 'Daryl and Tracy Kirby, who bought 110 acres in 2011. Daryl grew up loving trains with his engineer grandfather, and Tracy taught at Williston Elementary. The first train ran in December 2012, and the farm became a 501(c)(3) on June 23, 2014.'),
 ('Who does Kirby Family Farm help?', 'At-risk, foster, medically needy, terminally ill and special needs children, through free programs such as Friends of a Hero, Foster the Future, Street Camp and Brave Girls for girls 12 to 18. The farm says it is fully donation funded.'),
 ('Is Kirby Family Farm wheelchair accessible?', 'The farm says the train is wheelchair accessible and it has hosted many guests in wheelchairs and strollers, but the grounds are farm terrain. Call (352) 812-7435 with questions.'),
 ('Can I bring food to the Christmas Train?', 'No coolers or outside food and drink. Vendors sell hot dogs, hamburgers, nachos, boiled peanuts, funnel cakes, cotton candy and popcorn, and some take cash only. Folding chairs and blankets are welcome; pets and alcohol are not.'),
 ('Can I volunteer at Kirby Family Farm?', 'Yes. Roles range from greeters and train crew to mascots, actors and mechanics. A day of volunteering through Give a Day, Get a Day earns an all-inclusive pass, and hours count as community service. Email info@kirbyfarm.com.'),
 ('What train museums are near Kirby Family Farm?', 'The Orange Blossom Cannonball in Tavares is about 59 miles away, the Central Florida Railroad Museum in Winter Garden about 77 miles, the old Jacksonville Terminal about 81 miles, and the Historic Plant City Union Depot about 97 miles.'),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = f'<h2 id="faq">Kirby Family Farm: <em>{len(FAQ)} questions before your night out</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Christmas Train 2026'), ('story', 'How the farm got its train'), ('museum', 'Locomotives and programs'), ('trips', 'Events the rest of the year'),
    ('fares', 'Prices'), ('year', 'Ticket alerts'), ('kids', 'Which night for which kid'), ('before', 'Before you go'), ('people', 'Volunteers'),
    ('nearby', 'Nearby train museums'), ('faq', 'Questions')]) + '</ol></nav>'

# ---------------------------------------------------------------- structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = 'Kirby Family Farm in Williston, Florida runs a Christmas Train through thousands of lights on 1.3 miles of narrow gauge track, with every ticket funding free programs for at-risk kids.'
CT = {"@type": "TouristTrip", "@id": f"{U}#trip-christmas", "name": "Christmas Train at Kirby Family Farm", "description": "A 20-minute narrow gauge train ride through Christmas lights, with Santa, elf gifts, a tractor story ride, carousel and shows, select nights November 27 to December 26, 2026.",
      "touristType": "Families", "provider": {"@id": f"{U}#operator"}, "duration": "PT20M",
      "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": IT, "availability": "https://schema.org/InStock"} for n, p in [("Ages 10 and up, advance", 23.59), ("Ages 3 to 9, advance", 15.33), ("Fast Pass add-on", 11.80)]]}
ST = {"@type": "TouristTrip", "@id": f"{U}#trip-scarytrain", "name": "ScaryTrain", "description": "Fall haunted train ride and haunts on weekend nights; not recommended for small children.", "touristType": "Teens and adults", "provider": {"@id": f"{U}#operator"},
      "offers": [{"@type": "Offer", "name": "All-inclusive combo pass, advance (2026)", "price": 20, "priceCurrency": "USD", "url": K + "/scarytrain"}]}
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k", ".amx-tbl"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T17:00:00-08:00'; n['description'] = LEDE
    if 'Museum' in ts:
        n['description'] = LEDE
        n['priceRange'] = 'Free to $25'
        n['foundingDate'] = '2011'
        n['email'] = 'info@kirbyfarm.com'
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Christmas Train 2026', 'Railroad')] + [
            {"@type": "PropertyValue", "name": "Christmas Train 2026", "value": "$19.99 ages 10 and up, $12.99 ages 3 to 9 in advance plus fees ($23.59 and $15.33 on iTickets); $25 and $15 at the gate; 2 and under free"},
            {"@type": "PropertyValue", "name": "Admission", "value": "No regular public hours; field trips free with a requested donation; themed events ticketed"},
            {"@type": "PropertyValue", "name": "Railroad", "value": "About 1.3 miles of narrow gauge track; five locomotives and six open-air passenger cars"}]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += [CT, ST]
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-kff')
EXTRA = ('<style id="amx-kff-css">.rtt-post.rtt-post.amx-page figure.amx-ph{margin:22px 0!important;padding:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 '.rtt-post.rtt-post.amx-page .amx-share img{object-fit:cover}</style>')
JS = R('amsrc/amx.js')
NAMES = {k: l for k, l, _ in SEASONS}
NAMES.update({'christmas-train': 'Christmas Train 2026', 'field-trips': 'Field trips'})
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'Kirby Family Farm: the Christmas Train in Williston, Florida, nights, prices and tips'),
             ('"arkansas-missouri"', '"kirby-family-farm"'), ('"amx-1"', '"amx-kff-1"'), ('"ar-springdale"', '"fl-williston"'),
             ('"Arkansas & Missouri Railroad"', '"Kirby Family Farm"'), ('"Springdale"', '"Williston"'), ('"Arkansas"', '"Florida"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + museum + trips + fares + year + kids + before + people + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-florida"><span aria-hidden="true">&larr;</span> All train museums in Florida</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'new.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'coloring', 'Rally Takes the Train is'] if w in txt])
