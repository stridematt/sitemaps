# Lehigh Gorge Scenic Railway (Jim Thorpe, PA): A&M design (RULE ONE), no Rally ads (RULE ZERO), railroad photos with credit.
import re, json
W = '/home/claude/museum-work/lehigh-gorge-scenic-railway-jim-thorpe-pennsylvania/'
SLUG = 'lehigh-gorge-scenic-railway-jim-thorpe-pennsylvania'
PU = 'https://www.rallytakesthetrain.com/museums/' + SLUG
org = open(W + 'orig.html').read()
am = open(W + 'am.html').read()

def cut(s, a, b, inc=True):
    i = s.find(a); assert i >= 0, a
    j = s.find(b, i); assert j >= 0, b
    return s[i:j + (len(b) if inc else 0)]

LG = 'https://www.lgsry.com'
RB = 'https://www.rbmnrr-passenger.com'
CAL = 'https://tickets.rbmnrr-passenger.com/client/eventcalendar.aspx?rrid=d07a26d4-ad64-4287-825a-6d272f8c91b2&amp;events=LGSR'
def ext(href, label, cls='amx-link'):
    return '<a class="%s" href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a>' % (cls, href, label)
def btn(href, label, go=True):
    return ext(href, label, 'amx-btn amx-btn--go' if go else 'amx-btn')
SQ = 'https://images.squarespace-cdn.com/content/v1/5894b36315d5db25b46d0c88/'
def photo(path, h, alt, cap, credit='Lehigh Gorge Scenic Railway'):
    return ('<figure class="amx-ph"><img src="%s%s?format=1500w" width="1500" height="%d" alt="%s" loading="lazy" decoding="async">'
            '<figcaption>%s <span>Photo: %s</span></figcaption></figure>') % (SQ, path, h, alt, cap, credit)
P_SNOW = ('1666914000645-N1OU36L4I4ORM7WTFX4O/IMG_7457.jpg', 1000)
P_NIGHT = ('1666914002979-A3X9ZCM9F9TM6CP27HI1/JimThorpeNightKen%2BGear.jpg', 973)
P_SANTA = ('1700156159858-GJKTEJHL48FLMECEKWP9/20221202_103546.jpg', 817)
P_REIN = ('1666913944304-HYQ5VB1KA9NTJDY3MKFA/DSC_4917.jpg', 1001)
P_DOG = ('1666914124810-R6F2QI08SPZO1LN1NTXV/Dog+Christmas+1.jpg', 1000)
P_GREEN = ('b458f8a3-9124-4082-8abf-66b1d45b3a3a/Website+home+page+Spring+2026+-+option+2a+-+4032+x+2000.png', 744)
P_LOUNGE = ('1708452116762-VNIEPST4YCGNTJAYM3GQ/Car8+Interior+1.jpg', 844)
P_BIKE = ('11cf3f4c-4edd-417f-a637-5258d3f14a63/Bike+Train.jpg', 1035)
P_COACH = ('1596039876499-HY0FTL56USLDQ5CO1ZP3/20200723_192128.jpg', 732)
def ph(p, alt, cap, credit='Lehigh Gorge Scenic Railway'):
    return photo(p[0], p[1], alt, cap, credit)

# ---------- pieces kept from the original page ----------
crumb = cut(org, '<nav class="rtt-mp-crumb"', '</nav>')
badges = cut(org, '<p class="rtt-mu-badges">', '</p>')
badges = badges.replace('Operating daily in fall 2026; Autumn Leaf schedule through November 15', 'Santa trains to December 24; regular trains daily through January 3, 2027')
passrow = cut(org, '<p class="rtt-mp-row">', '</span></span></p>')
assert 'rtt-mu-pass' in passrow
acts = cut(org, '<div class="rtt-mp-acts">', 'Email</a></div>').replace('>Museum website<', '>Railroad website<')
socs = cut(org, '<p class="rtt-mu-k rtt-mp-k2">', '</a></div>')
near = org[org.rindex('<section', 0, org.index('id="nearby"')):]
near = near[:near.index('</section>') + 10]
assert 'rtt-mp-near' in near
more = cut(org, '<div class="rtt-route-more">', '</ul></div>')
claim = cut(org, '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', '</p></div>')
xl = cut(org, '<section class="rtt-xl"', '</section>')
xl_style = org[org.rfind('<style>', 0, org.find('<section class="rtt-xl"')):org.find('<section class="rtt-xl"')]
assert xl_style.startswith('<style>') and '.rtt-xl{' in xl_style
ld = json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', org, re.S).group(1))

amx_css = cut(am, '<style id="amx-css">', '</style>')
amx_js = cut(am, '<script id="amx-js">', '</script>')
amx_font = cut(am, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
rep_css = cut(am, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
rep_css = re.sub(r'[^{}]*(rtt-s1|rtt-mp-rally|look-inside|rtt-book)[^{}]*\{[^{}]*\}', '', rep_css)

old_intro = re.search(r'<h2 id="nearby">More trains within an hour of Jim Thorpe</h2><p>.*?</p>', near, re.S).group(0)
near = near.replace(old_intro,
 '<h2 id="nearby">Other rails within a drive of Jim Thorpe</h2><p>The company behind this train has more of them: the '
 '<a href="/museums/reading-and-northern-railroad-port-clinton-pennsylvania">Reading &amp; Northern&rsquo;s passenger department</a> runs its own Santa Claus Specials from '
 '<a href="/christmas-train-rides/pennsylvania/santa-claus-special-in-minersville">Minersville</a>, <a href="/christmas-train-rides/pennsylvania/santa-claus-special-in-pittston">Pittston</a> and '
 '<a href="/christmas-train-rides/pennsylvania/santa-claus-special-in-reading">Reading</a> this month, plus all-day steam and diesel trips into Jim Thorpe the rest of the year. '
 'The <a href="/museums/wanamaker-kempton-and-southern-railroad-pennsylvania">Wanamaker, Kempton &amp; Southern</a> is the nearest volunteer line, though its 2026 season ended on December 6, and the '
 '<a href="/museums/reading-railroad-heritage-museum-hamburg-pennsylvania">Reading Railroad Heritage Museum</a> in Hamburg is the place for a rainy day indoors. '
 'Everything else in the state is on our <a href="/museums/train-museums-pennsylvania">Pennsylvania train museums</a> map.</p>', 1)

# ---------- top ----------
top = ('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top" id="rtt-mp-%s" data-slug="%s" data-st="PA">\n' % (SLUG, SLUG) + crumb +
 '<p class="rtt-post__meta"><span>Jim Thorpe, Pennsylvania &middot; Updated December 8, 2026 &middot; 15 min read</span></p>'
 + badges +
 '<p class="rtt-post__lede">Out of the 1888 Jersey Central station in downtown Jim Thorpe, the Reading &amp; Northern runs a narrated 16-mile round trip up the Lehigh River into Lehigh Gorge State Park, and until Christmas Eve three of those trains a day carry Santa and his elves.</p>'
 + passrow + '</div>\n')

toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
 '<li><a href="#xmas">Santa aboard the river train</a></li>'
 '<li><a href="#story">Coal rolled downhill here first</a></li>'
 '<li><a href="#line">Sixteen miles to Old Penn Haven</a></li>'
 '<li><a href="#cars">Five seats, five prices</a></li>'
 '<li><a href="#year">Winter weekends and the year ahead</a></li>'
 '<li><a href="#kids">Matching a car to a child</a></li>'
 '<li><a href="#before">County lots, ticket stubs and other rules</a></li>'
 '<li><a href="#nearby">Other rails nearby</a></li><li><a href="#faq">Questions riders ask</a></li></ol></nav>')

# ---------- 1. Christmas ----------
RIDE = '/christmas-train-rides/pennsylvania/santa-claus-specials-jim-thorpe'
board = ('<ul class="amx-cal lgx-board" role="list" aria-label="Santa Claus Specials 2026 dates left after December 8">'
 '<li><b>Dec 5 and 6</b><span>The first weekend of Santa trains. Already run.</span></li>'
 '<li><b>Fri Dec 11 to Sun Dec 13</b><span>Three trains each day: 10:30 am, 1:00 pm and 3:30 pm.</span></li>'
 '<li><b>Fri Dec 18 to Sun Dec 20</b><span>The last weekend before Christmas, same three departures, usually the busiest for parking.</span></li>'
 '<li><b>Mon Dec 21 to Wed Dec 23</b><span>School break weekdays, a calmer choice if your children are already off.</span></li>'
 '<li><b>Thu Dec 24</b><span>Christmas Eve, the final Santa day, three trains as usual.</span></li></ul>')

xmas = ('<section class="rtt-mp-sec amx amx-trips amx-xmas" id="xmas" aria-labelledby="lgx-xmas-h"><h2 id="lgx-xmas-h">Santa aboard the river train</h2>'
 '<p>In December the regular gorge trip picks up two extra passengers in red and a few elves. The railroad calls them Santa Claus Specials: Santa walks the aisles, talks with the children and with the grown-ups too, and his helpers hand out small treats while the train runs north through the snowy state park and back. '
 'The railroad does not advertise a stage show or a stop at a pretend North Pole. The draw is the gorge itself in winter, seen from a warm coach, with Santa taking his time down the aisle and plenty of chances for photos.</p>'
 '<ol class="amx-list" role="list">'
 '<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>80</b><span>minutes, round trip</span></div><div class="amx-trip__b"><h3>Santa Claus Specials from Jim Thorpe</h3>'
 '<p class="amx-trip__k">December 5, 6, 11, 12, 13 and 18 to 24, 2026, at 10:30 am, 1:00 pm and 3:30 pm, from the station at 1 Susquehanna Street. The holiday run is ten minutes longer than a regular trip.</p>'
 '<p class="amx-trip__fare">Standard coach $25 adults, $9 children 3 to 12. Crown class $27 and $10. Vista dome $35 and $21. First class lounge $54 and $45, with a snack and a drink included. Children 2 and under get a free ticket in any class.</p>'
 '<p>Within each class, seats are not assigned: whoever boards first sits first, so a big family that wants one row should be near the front of the line. Book online by midnight the night before or by phone until 5 pm the day before; on the day, only the ticket booth in Jim Thorpe sells what is left.</p>'
 '<div class="amx-trip__act">' + btn(CAL, 'Buy Santa train tickets') + ext(LG + '/holiday-trains', 'Holiday trains page') +
 '<a class="amx-link" href="' + RIDE + '">Our Jim Thorpe Santa ride page</a>'
 '<a class="amx-link" href="/christmas-events/santa-claus-specials-on-the-lehigh-gorge-scenic-railway-jim-thorpe-pa">Event listing</a></div></div></li>'
 '<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>4</b><span>more towns</span></div><div class="amx-trip__b"><h3>The same Santa trains elsewhere on the Reading &amp; Northern</h3>'
 '<p class="amx-trip__k">If Jim Thorpe is a long drive, the parent railroad runs the identical 80-minute Santa Claus Special, same three departure times, from four other stations.</p>'
 '<ul class="amx-dos lgx-towns" role="list">'
 '<li><b>Minersville</b> December 12 and 13. <a href="/christmas-train-rides/pennsylvania/santa-claus-special-in-minersville">Ride page</a></li>'
 '<li><b>Pittston</b> December 19 to 22. <a href="/christmas-train-rides/pennsylvania/santa-claus-special-in-pittston">Ride page</a></li>'
 '<li><b>Reading</b> December 19 to 24. <a href="/christmas-train-rides/pennsylvania/santa-claus-special-in-reading">Ride page</a></li>'
 '<li><b>Wilkes-Barre</b> December 23 and 24, new this year. ' + ext(RB + '/santa-claus-special-wilkesbarre', 'Railroad page') + '</li></ul>'
 '<div class="amx-trip__act">' + ext(RB + '/santa-claus-special', 'All Reading &amp; Northern Santa trains') + '</div></div></li></ol>'
 '<h3 class="amx-h3">What is left of the 2026 Santa season</h3>' + board +
 ph(P_SANTA, 'Santa in his red suit waves from the aisle of a coach trimmed with green garland while riders sit in rows of seats', 'Santa working his way down a garland-trimmed coach.') +
 '<aside class="amx amx-dm" aria-label="Santa train tips from the railroad"><div class="rtt-mp-dm"><p class="rtt-mu-k">Before your Santa train</p><ol class="rtt-mp-dm__list" role="list">'
 '<li><b>Leave an hour</b><span>The railroad asks for an hour before departure to park, and December weekends are one of the two times it singles out as crowded.</span></li>'
 '<li><b>Pick up real tickets</b><span>Your email confirmation is not a ticket. Show it at the booth beside the station and you get paper tickets to board with.</span></li>'
 '<li><b>The dog can come</b><span>Well-behaved pets ride the holiday trains with their own free ticket. Mention them when you book.</span></li>'
 '<li><b>Two buttons, two calendars</b><span>The Santa ticket button shows only Santa dates; the regular schedule button shows only regular trains. If one is full, check the other.</span></li></ol></div></aside>'
 + ph(P_REIN, 'A person in a reindeer costume leans over a seat to greet children in a decorated coach full of riders, some in Santa hats', 'One of the holiday helpers making the rounds.') +
 '<p class="amx-note">Dates, times, fares and seating rules from the railroad&rsquo;s holiday trains page, other Santa towns from the Reading &amp; Northern passenger site, both checked December 8, 2026. The Santa trains and the regular trains both board in downtown Jim Thorpe again: the early November move to Nesquehoning after the rock slide is over.</p></section>')

# ---------- 2. History ----------
def roster(rows):
    return '<dl class="amx-roster">' + ''.join('<div><dt><b>%s</b><span>%s</span></dt><dd>%s</dd></div>' % r for r in rows) + '</dl>'

story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="lgx-story-h"><h2 id="lgx-story-h">Coal rolled downhill here first</h2>'
 '<p>Jim Thorpe spent most of its life as Mauch Chunk, a Lenape name usually translated as Bear Mountain. It was the first wide spot on the Lehigh River beside Broad Mountain, and because the anthracite in the hills above had to reach Philadelphia and New York somehow, it grew first into a canal town and then into a railroad town. '
 'Steep hillsides, narrow streets and terraced gardens earned it a nickname the excursion trains later sold hard: the Switzerland of America.</p>'
 '<p>The first railroad here did not use engines at all. In 1827 the Lehigh Coal and Navigation Company built a gravity line from the mines at Summit Hill down to the canal at Mauch Chunk in three months and twenty-six days: about nine miles of main track and nearly four more of branches, laid with twenty-foot wooden rails strapped with iron. '
 'Loaded cars of about a ton and a half rolled down on their own, and mules hauled the empties back up. In the 1840s the company added planes and nine more miles of return track, and stationary steam engines on Mount Pisgah and Mount Jefferson pulled cars up past 2,300 feet, so the mules could retire.</p>'
 '<p>When the Nesquehoning Tunnel opened in the early 1870s, coal stopped needing the Switchback, and it reinvented itself as a ride. For seventy-five cents visitors coasted along the mountainside with the gorge below them, an early cousin of the roller coaster, and the Lehigh &amp; Susquehanna (later the Jersey Central) and the Lehigh Valley brought day-trippers in by the thousand. '
 'In 1873 it carried 30,478 passengers. The Molly Maguire trials of 1875 to 1877 and the Great Railroad Strike of July 1877 scared visitors off for a while, but they came back; Nellie White of New York and John Longley of Philadelphia were even married aboard a Switchback car on August 10, 1889. '
 'Cars, the First World War, road paving that cut the town off for a year in 1932 and the Depression finished it. On Independence Day 1932 only 139 people rode, the last cars ran in October 1933, and the line was sold for scrap in 1937.</p>'
 '<p>Mauch Chunk&rsquo;s best-remembered Fourth of July came earlier, in 1898, when rail excursions were at their peak. After the battleship Maine sank, the town strung the largest American flag flown up to then across the Lehigh between Flagstaff and Bear Mountains: 75 feet 8 inches by 57 feet, 265 pounds, on a 3,000-foot cable, while ten thousand people cheered. '
 'Flagstaff Mountain, about 1,600 feet above sea level and nearly 1,000 above town, had taken its name at the start of the Civil War, when Unionists flew a flag from a dead hemlock on the summit.</p>'
 + roster([
  ('1827', 'The Switchback', 'Lehigh Coal and Navigation finishes the gravity railroad from Summit Hill in under four months.'),
  ('1840s', 'Planes and engines', 'Stationary engines on Mount Pisgah and Mount Jefferson replace the mules.'),
  ('1855', 'Lehigh Valley', 'Asa Packer&rsquo;s railroad reaches Easton from Mauch Chunk.'),
  ('1873', 'Peak excursion years', 'The Switchback carries 30,478 riders as a scenic ride.'),
  ('1888', 'The station', 'The Jersey Central builds the Queen Anne depot trains still leave from.'),
  ('1933', 'Last Switchback run', 'Service ends in October; the line is scrapped in 1937.'),
  ('1985', 'Blue Mountain &amp; Reading', 'The future Reading &amp; Northern starts passenger trains on a short piece of Berks County track.'),
  ('2005', 'Lehigh River bridge', 'A new bridge in Jim Thorpe lets trains reach the gorge; the Lehigh Gorge Scenic Railway begins.'),
  ('Oct 31, 2026', 'Rock slide', 'A slide by Route 209 sends trains out of Nesquehoning until the line reopens.'),
 ]) +
 '<h3 class="amx-h3">A station, a judge and a mansion</h3>'
 '<p>The depot you board from is the Central Railroad of New Jersey station, designed by Wilson Brothers &amp; Company of Philadelphia and built in 1888: a red brick, five-bay Queen Anne building with a round tower three and a half stories tall on its corner. It went on the National Register of Historic Places on January 1, 1976. '
 'The Jersey Central once ran its Pennsylvania Division from Mauch Chunk; its freight house at the north end of the station, where crews bunked and kept their lockers, came down when the railroad left town.</p>'
 '<p>The other railroad name all over town is Asa Packer. Born in 1805 and raised in Connecticut, he started in canals, took control in 1851 of what became the Lehigh Valley Railroad, pushed it to Easton by 1855 and on into New York State and the New York to Buffalo market. '
 'He also sat as a Carbon County judge, in the Pennsylvania House and in the U.S. House, and founded Lehigh University, which he first wanted in Mauch Chunk before choosing South Bethlehem. His mansion on the hill beside the courthouse passed to his daughter Mary Packer Cummings when he died in 1879; it opened for tours in 1956 and became a National Historic Landmark in 1985.</p>'
 + ph(P_NIGHT, 'The brick Jersey Central station with its round corner tower lit at dusk beneath a dark blue mountain, a train waiting at the platform', 'The 1888 station at dusk, with Bear Mountain behind it.', 'Ken Gear, via Lehigh Gorge Scenic Railway') +
 '<h3 class="amx-h3">The freight railroad behind the tickets</h3>'
 '<p>The Lehigh Gorge Scenic Railway is a trademark of the Reading Blue Mountain &amp; Northern Railroad, a privately held freight carrier headquartered in Port Clinton. It began in 1985 as the Blue Mountain &amp; Reading, running passenger trains on a short stretch of Berks County track; it kept buying lines, including the old Reading Company&rsquo;s Shamokin Division, and took the longer name. '
 'In 2005 a new railroad bridge across the Lehigh River in Jim Thorpe made a gorge train possible, and this sister operation was born. The railroad&rsquo;s history page dates the current daily trips into the park from the old Jersey Central station to August 2020.</p>'
 '<p>The parent company now runs freight plus steam and diesel excursions over more than 400 miles of track in nine counties, owns almost 2,000 freight cars, employs over 400 people and says its passenger department carried more than 410,000 riders in 2025. Railway Age named it Regional Railroad of the Year in 2020. '
 'Jim Thorpe trains are diesel unless a trip says otherwise; the company owns only two steam engines and keeps no spare, so even a steam trip can run with a diesel if one breaks down.</p></section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">A gorge ride from the town that sold scenery by rail</h2><p>Mauch Chunk was selling train rides with a view a century and a half ago, on a coal line turned thrill ride. Today a working freight railroad carries on the same trade from the same 1888 station, and in December it hands the aisle to Santa.</p></aside>')

line = ('<section class="rtt-mp-sec amx" id="line" aria-labelledby="lgx-line-h"><h2 id="lgx-line-h">Sixteen miles to Old Penn Haven</h2>'
 '<p>The regular trip rides the Reading &amp; Northern main line north out of Jim Thorpe, crosses the river and passes Glen Onoko, the southern gateway to Lehigh Gorge State Park, then follows the Lehigh round curve after curve between high cliffs and forest to Old Penn Haven, where it reverses for home. The whole trip is narrated and about 16 miles round trip. '
 'It lasts 70 minutes most of the year, 45 minutes in October when crowds are heaviest, and 80 minutes on the Santa trains.</p>'
 '<figure class="amx-prof lgx-line" aria-labelledby="lgx-line-c"><svg viewBox="0 0 440 400" role="img" aria-labelledby="lgx-line-t lgx-line-d"><title id="lgx-line-t">The Lehigh Gorge trips from Jim Thorpe</title>'
 '<desc id="lgx-line-d">A sketch of the route north from Jim Thorpe station along the Lehigh River, past Glen Onoko, to Old Penn Haven, where the regular and Santa trains turn back. The bike train continues to White Haven, 25 miles from Jim Thorpe.</desc>'
 '<path d="M80 370 C 120 320 110 280 160 240 S 230 190 250 150 S 330 80 370 30" fill="none" stroke="#231c19" stroke-width="3"/>'
 '<path d="M80 370 C 120 320 110 280 160 240 S 230 190 250 150" fill="none" stroke="#8c1005" stroke-width="9" stroke-linecap="round"/>'
 '<g class="amx-svg-dot"><circle cx="80" cy="370" r="9"/><circle cx="128" cy="292" r="5"/><circle cx="250" cy="150" r="7"/><circle cx="370" cy="30" r="7"/></g>'
 '<g class="amx-svg-l"><text x="100" y="376">Jim Thorpe station</text><text x="100" y="394" style="font-size:13px">1 Susquehanna Street</text>'
 '<text x="146" y="296">Glen Onoko</text>'
 '<text x="268" y="156">Old Penn Haven</text><text x="268" y="174" style="font-size:13px">regular and Santa trains turn</text>'
 '<text x="352" y="28" text-anchor="end">White Haven</text><text x="352" y="46" text-anchor="end" style="font-size:13px">bike train, 25 miles</text></g></svg>'
 '<figcaption id="lgx-line-c">Not to scale. Red: the 16-mile round trip every regular and Santa train makes. Black: the bike train&rsquo;s extra miles to White Haven.</figcaption></figure>'
 + ph(P_SNOW, 'A green and yellow diesel leads a line of maroon coaches around a snowy curve in a wooded gorge while two hikers walk beside the track', 'Winter in the gorge, the view Santa riders get.') +
 '<aside class="amx amx-dm" aria-label="Look for these from the window"><div class="rtt-mp-dm"><p class="rtt-mu-k">From the window</p><ol class="rtt-mp-dm__list" role="list">'
 '<li><b>The river</b><span>The Lehigh is beside you most of the way, with the state park bike trail along the bank; in warm months you may spot cyclists.</span></li>'
 '<li><b>Glen Onoko</b><span>The park&rsquo;s southern entrance, near the falls that regional visitor guides name among the sights.</span></li>'
 '<li><b>Wildlife and cliffs</b><span>The railroad promises high cliffs, mountain scenery and wildlife on the forested run to Old Penn Haven.</span></li>'
 '<li><b>The tower</b><span>On the way back, watch for the station&rsquo;s round brick tower as the train rolls into town.</span></li></ol></div></aside>'
 '<p class="amx-note">Route 209 is still closed between Nesquehoning and Jim Thorpe after the October 31, 2026 rock slide, though the railroad says its tracks are no longer affected. Drivers coming from the west should use the detour directions on lgsry.com. While the slide was being cleared, trains ran from the Nesquehoning Regional Railroad Station at 1 Iron Horse Way, with free parking, through about November 8.</p></section>')

# ---------- 3. Booking ----------
cars = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="lgx-cars-h"><h2 id="lgx-cars-h">Five seats, five prices</h2>'
 '<p>You choose a class when you buy, and the railroad rotates its cars for maintenance, so any car can turn up on any train. The fares are the same on the regular trains and the Santa trains. Children 2 and under always get a free ticket.</p>'
 '<div class="amx-tbl" role="region" aria-label="Seating classes and fares" tabindex="0"><table><thead><tr><th scope="col">Class</th><th scope="col">Adult</th><th scope="col">Ages 3 to 12</th><th scope="col">2 and under</th><th scope="col">What you sit in</th></tr></thead><tbody>'
 '<tr><th scope="row">Standard coach</th><td>$25</td><td>$9</td><td>$0</td><td>Many built by Bethlehem Steel in 1932: opening windows, padded flip-over seats that face the direction of travel, a restroom, heat in winter.</td></tr>'
 '<tr><th scope="row">Crown class</th><td>$27</td><td>$10</td><td>$0</td><td>Big plush seats like a charter bus, a restroom and winter heat. Back in service since November 21, 2026.</td></tr>'
 '<tr><th scope="row">Vista dome</th><td>$35</td><td>$21</td><td>$0</td><td>Padded seats up under the glass with the widest view, full heating and air conditioning, restrooms.</td></tr>'
 '<tr><th scope="row">First class lounge</th><td>$54</td><td>$45</td><td>$0</td><td>The Mauch Chunk Club, a management car with armchairs, booths and a wood-paneled snack bar; snacks and soft drinks included. Weekends and select holidays.</td></tr>'
 '<tr><th scope="row">Open air car</th><td>$28</td><td>$10</td><td>$0</td><td>Benches down the middle facing out through open sides, and you may stand at the rail. Back in spring 2027.</td></tr>'
 '</tbody></table></div>'
 '<p>A sixth option returns in spring 2027: the private caboose, $260 for the whole car and up to six people, with two benches, a booth, cupola seats and a back balcony. A uniformed car host rides along. It is booked by phone only.</p>'
 + ph(P_LOUNGE, 'Green armchairs and booth tables along both sides of a wood-paneled lounge car with large windows', 'Inside the Mauch Chunk Club, the first class lounge.') +
 '<p class="amx-note">Fares and car descriptions from the railroad&rsquo;s regular schedule and Our Trains pages, checked December 8, 2026. The homepage describes the fleet as vintage coaches built as early as 1917.</p></section>')

rides = ('<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="lgx-rides-h"><h2 id="lgx-rides-h">Winter weekends and the year ahead</h2>'
 '<p>The gorge train does not stop for winter. It runs every day through January 3, 2027, then Fridays, Saturdays and Sundays plus Martin Luther King Jr. Day and Presidents Day through March 14, 2027, the last date posted so far. Departure times for each day are on the ticket calendar.</p>'
 '<ol class="amx-list" role="list">'
 '<li class="amx-trip"><div class="amx-trip__n"><b>70</b><span>minutes, all year</span></div><div class="amx-trip__b"><h3>The regular Lehigh Gorge trip</h3>'
 '<p class="amx-trip__k">Jim Thorpe to Old Penn Haven and back, narrated, in the class you choose from the table above.</p>'
 '<p>Same-day tickets are sold only at the Jim Thorpe booth; advance online sales stop at midnight the night before and phone sales at 5 pm the day before. You can bring a bike on a regular train and ride the 8 miles back from Old Penn Haven for an extra charge, the railroad&rsquo;s Ride &amp; Bike option.</p>'
 '<div class="amx-trip__act">' + btn(CAL, 'Regular schedule tickets') + ext(LG + '/regular-schedule', 'Regular schedule page') + '</div></div></li>'
 '<li class="amx-trip"><div class="amx-trip__n"><b>25</b><span>miles by train, then pedal</span></div><div class="amx-trip__b"><h3>White Haven Bike Train</h3>'
 '<p class="amx-trip__k">Run with Pocono Biking. Your bike rides in a gondola car for the hour-long trip to White Haven, about 30 minutes to unload, then a gentle downhill 25 miles back to Jim Thorpe on the state park trail; most people take three to four hours.</p>'
 '<p class="amx-trip__fare">One way with your own bike $39; one way with a rental bike $66. Round trip on the train without biking: $39 adults, $19 children 3 to 12, about two and a half to three hours. Phone sales only, and 2027 dates are not posted yet.</p>'
 '<div class="amx-trip__act">' + ext(LG + '/biketrains', 'Bike train details', 'amx-btn') + '</div></div></li>'
 '<li class="amx-trip"><div class="amx-trip__n"><b>45</b><span>minutes in October</span></div><div class="amx-trip__b"><h3>Autumn Leaf season</h3>'
 '<p class="amx-trip__k">October is the busiest month, so trips are shortened to 45 minutes and run back to back.</p>'
 '<p>Trains leaving at 4 pm or later in fall foliage season are sold only on the day, in person, first come first served, and there are no group discounts in foliage season. The Reading &amp; Northern also runs all-day Autumn Leaf excursions into Jim Thorpe from Reading, Port Clinton and Tamaqua.</p></div></li></ol>'
 + ph(P_BIKE, 'Rows of bicycles packed into an open gondola car beside the Lehigh River, with green hills rising behind', 'Bikes loaded for the run to White Haven.') + '</section>')

year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="lgx-yr-h"><h2 id="lgx-yr-h">The Lehigh Gorge calendar</h2>'
 '<ul class="amx-cal" role="list">'
 '<li><b>Jan to mid-Mar</b><span>Daily to January 3, then Friday to Sunday plus MLK and Presidents Days through March 14, 2027.</span></li>'
 '<li><b>Spring</b><span>Open air cars and the private caboose return; daily service usually resumes in March (it did on March 17 in 2026).</span></li>'
 '<li><b>Summer</b><span>White Haven bike trains, open air weather and the King Coal Express caf&eacute; car on weekends.</span></li>'
 '<li><b>October</b><span>Autumn Leaf season: 45-minute trips, late trains sold same day only.</span></li>'
 '<li><b>November</b><span>The regular 70-minute schedule returns after foliage season.</span></li>'
 '<li><b>December</b><span>Santa Claus Specials on select dates up to Christmas Eve, plus daily regular trains.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="lgx-al-h"><h3 id="lgx-al-h">Hear when the next Lehigh Gorge season opens</h3><p>Tick what you are waiting for and we will send one short email when the railroad posts dates or tickets.</p>'
 '<fieldset><legend class="rtt-sr">Trips to hear about</legend>'
 '<label><input type="checkbox" name="s" value="santa-2027" checked><span>Santa Claus Specials 2027</span></label>'
 '<label><input type="checkbox" name="s" value="bike-2027"><span>White Haven Bike Train 2027</span></label>'
 '<label><input type="checkbox" name="s" value="openair-2027"><span>Open air cars and caboose, spring 2027</span></label>'
 '<label><input type="checkbox" name="s" value="autumn-2027"><span>Autumn Leaf 2027</span></label></fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Notify me</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Rally Takes the Train keeps this list, not the Reading &amp; Northern. Your address stays with us, and each email carries a one-click unsubscribe. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')
NAMES = {'santa-2027': 'Santa Claus Specials 2027', 'bike-2027': 'White Haven Bike Train 2027', 'openair-2027': 'Open air cars and caboose, spring 2027', 'autumn-2027': 'Autumn Leaf 2027'}

# ---------- 4. kids, before ----------
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="lgx-kids-h"><h2 id="lgx-kids-h">Matching a car to a child</h2>'
 '<p>This is one of the easier first train rides in Pennsylvania: about an hour on board, restrooms in every car, food from home allowed, and a ticket price that drops to $9 for a school-age child in a standard coach. The harder part for small children is the hour before, so plan it.</p>'
 '<ul class="amx-age" role="list">'
 '<li><b>Under 3</b><span>Free in any class, including the dome. Standard coach or crown class has a restroom close by and heat in winter.</span></li>'
 '<li><b>3 to 5</b><span>The Santa train is the one to pick: 80 minutes with a visit in the middle keeps attention better than scenery alone.</span></li>'
 '<li><b>6 to 9</b><span>The Vista dome, for the view down the gorge and the feeling of riding up top. In warm months, the open air car.</span></li>'
 '<li><b>10 and up</b><span>The bike train to White Haven, if they can handle 25 downhill miles on the trail.</span></li></ul>'
 '<p>While you wait, the King Coal Caf&eacute; at the station sells hot dogs, burgers, snacks and drinks (8 am to 5 pm weekdays, 7 am to 6 pm weekends), and the trains coming and going at the station keep most toddlers busy. Smoking and alcohol are not allowed aboard.</p>'
 + ph(P_DOG, 'A smiling man in a Santa hat sits in a coach seat with a large spotted dog wearing a red bow on his lap', 'Pets get a free ticket on the holiday trains too.') + '</section>')

panel = ('<div class="rtt-mp-panel amx-glance"><div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Lehigh Gorge Scenic Railway at a glance</p><dl>'
 '<dt>Trains</dt><dd>Daily through January 3, 2027; then Friday to Sunday plus MLK and Presidents Days through March 14</dd>'
 '<dt>Christmas</dt><dd>Santa Claus Specials December 11 to 13 and 18 to 24, 2026, at 10:30, 1:00 and 3:30</dd>'
 '<dt>Fares</dt><dd>Standard coach $25 adults, $9 ages 3 to 12; other classes $27 to $54; 2 and under free</dd>'
 '<dt>Ride length</dt><dd>70 minutes (45 in October, 80 on Santa trains), 16 miles round trip</dd>'
 '<dt>Phone office</dt><dd>8:30 am to 5 pm daily, (570) 325-8485, option 1</dd>'
 '<dt>Parking</dt><dd>Carbon County lots; main entrance a block west of the ticket booth; (570) 325-3611</dd>'
 '<dt>Accessibility</dt><dd>ADA lift at Jim Thorpe station; most wheelchairs fit in standard coaches</dd></dl>'
 '<p class="rtt-mp-checked">Schedules, fares and policies as the railroad posts them, checked December 8, 2026. Confirm before you go.</p>'
 '<ul class="rtt-mp-hl" role="list"><li>Departs downtown Jim Thorpe</li><li>Rides into Lehigh Gorge State Park</li><li>Vintage coaches from as early as 1917</li><li>Open air, dome and lounge cars</li><li>Kids 2 and under ride free</li><li>A Reading &amp; Northern operation</li></ul></div>'
 '<div class="rtt-mp-contact" id="contact"><p class="rtt-mu-k">Contact and directions</p><ul class="rtt-mp-contact__list">'
 '<li><span>Station</span><a href="https://www.google.com/maps/search/?api=1&amp;query=Lehigh%20Gorge%20Scenic%20Railway%2C%201%20Susquehanna%20Street%2C%20Jim%20Thorpe%2C%20PA%2018229" target="_blank" rel="noopener">1 Susquehanna Street, Jim Thorpe, PA 18229<span class="rtt-sr">(opens in a new tab)</span></a></li>'
 '<li><span>Tickets</span><a href="tel:+15703258485">(570) 325-8485</a></li>'
 '<li><span>Other R&amp;N trains</span><a href="tel:+16105622102">(610) 562-2102</a></li>'
 '<li><span>Email</span><a href="mailto:mcarannante@readingnorthern.com">mcarannante@readingnorthern.com</a></li>'
 '<li><span>Website</span><a href="https://www.lgsry.com/" target="_blank" rel="noopener">lgsry.com<span class="rtt-sr">(opens in a new tab)</span></a></li></ul>'
 + socs + acts + '</div></div>')

before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="lgx-bf-h"><h2 id="lgx-bf-h">County lots, ticket stubs and other rules</h2>'
 '<p>The GPS address is 1 Susquehanna Street in downtown Jim Thorpe. The station building, the ticket booth and the caf&eacute; are together on the river side of town, with shops and restaurants a short walk away.</p>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Parking is the county&rsquo;s, not the railroad&rsquo;s.</b> Every lot in Jim Thorpe is owned and run by Carbon County; the main lot&rsquo;s entrance is one block west of the ticket booth. Call the parking authority at (570) 325-3611 or look up Jim Thorpe Municipal Parking for lots and maps. One rider review mentions a parking ticket issued during a ride, so read the posted rules.</li>'
 '<li><b>Arrive an hour early,</b> more in fall foliage and holiday season, when the railroad says lots fill.</li>'
 '<li><b>Collect paper tickets.</b> Bought ahead? Show your confirmation email at the Jim Thorpe ticket booth to get the actual tickets before boarding.</li>'
 '<li><b>No refunds, but no expiry.</b> Tickets are treated as cash and are good forever. Exchange them free for another date by phone (have your invoice number) or at the booth, paying only the difference for a pricier trip. The whole ticket with its stub is needed; a ticket with one stub left is not accepted. Exchanges cannot be made online, and foliage-season exchanges are same day at the booth only.</li>'
 '<li><b>Rain, snow or shine.</b> Trains run in any weather. If you cannot make it because of the weather, exchange your tickets for a later trip.</li>'
 '<li><b>Food is fine, alcohol is not.</b> Bring whatever you like to eat and drink except alcohol; there is a snack and souvenir car aboard, and the King Coal Express caf&eacute; car on weekends.</li>'
 '<li><b>Groups of 10 or more</b> save 5 percent (10 to 45 riders), 8 percent (46 to 100) or 10 percent (101 and up) on standard coach and open air seats, by phone at least 24 hours ahead with a final head count. Not online, not same day, not in foliage season. Visa, Mastercard, Discover, American Express and checks accepted.</li>'
 '<li><b>Wheelchairs.</b> Jim Thorpe station has an ADA certified lift and most wheelchairs fit inside the standard coaches; ask at the booth when you collect tickets. Other Reading &amp; Northern stations do not have lifts.</li>'
 '<li><b>Questions.</b> The contact form on lgsry.com is answered within one or two business days; for anything urgent, call (570) 325-8485 between 8:30 am and 5 pm. The railroad&rsquo;s Facebook page posts schedule news first.</li></ul>'
 + panel + '</section>')

share = ('<aside class="amx amx-share lgx-share" aria-labelledby="amx-share-h" data-ke-skip><div><h2 id="amx-share-h">Riding Jim Thorpe with family?</h2><p>Pass along the Santa dates, the five fares and the parking warning before anyone books.</p><div class="amx-share__b">'
 '<button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join('<a class="amx-chip" data-amx-share="%s" data-ke-skip data-no-rbo%s href="#">%s</a>' % (k, '' if k in ('sms', 'email') else ' target="_blank" rel="noopener"', n)
           for k, n in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) +
 '</div></div></aside>')

def S(href, label): return '<li><a href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a></li>' % (href, label)
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'
 + S(LG + '/', 'Lehigh Gorge Scenic Railway home page')
 + S(LG + '/holiday-trains', 'Santa Claus Specials')
 + S(LG + '/regular-schedule', 'Regular schedule, seating and fares')
 + S(LG + '/trains', 'Our trains')
 + S(LG + '/faqs', 'Frequently asked questions')
 + S(LG + '/group-discounts', 'Group discounts')
 + S(LG + '/biketrains', 'Bike trains')
 + S(LG + '/king-coal-cafe', 'King Coal Caf&eacute;')
 + S(LG + '/history', 'The history of Jim Thorpe')
 + S(LG + '/news-2026/lgsr-operations-to-nes', 'November 2, 2026: trains temporarily operate from Nesquehoning')
 + S(RB + '/santa-claus-special', 'Reading &amp; Northern Santa Claus Specials')
 + S('https://www.facebook.com/LehighGorgeScenicRailway', 'Lehigh Gorge Scenic Railway on Facebook')
 + '</ul><p>Schedules, fares, policies and history from the railroad&rsquo;s own pages and press release, checked December 8, 2026. Photos courtesy of the Lehigh Gorge Scenic Railway. An earlier version of this page, from October 19, 2026, also drew on Wikipedia.</p></details>')

# ---------- FAQ ----------
faqs = [
 ('How much are Lehigh Gorge Scenic Railway tickets?', 'Checked December 8, 2026: standard coach $25 for adults and $9 for ages 3 to 12, crown class $27 and $10, Vista dome $35 and $21, and the first class lounge $54 and $45 with snacks and soft drinks. Children 2 and under ride free in any class. Open air seats ($28 and $10) and the $260 private caboose return in spring 2027. Santa trains cost the same as regular trains.'),
 ('How do I buy Lehigh Gorge Scenic Railway tickets online?', 'Use the purchase buttons on lgsry.com, which open the Reading &amp; Northern ticket calendar. Santa trains and regular trains have separate buttons and calendars. Online sales close at midnight the night before your trip and phone sales at 5 pm the day before; on the day itself, tickets are sold only at the booth in Jim Thorpe.'),
 ('Does the Jim Thorpe train have a Christmas train in 2026?', 'Yes. The Santa Claus Specials run December 5, 6, 11, 12, 13 and 18 to 24, 2026, at 10:30 am, 1:00 pm and 3:30 pm from downtown Jim Thorpe. Santa and his elves walk the train, talk with families and hand out small treats on the 80-minute round trip. Details are on <a href="' + RIDE + '">our Jim Thorpe Santa train page</a>.'),
 ('How much is the Jim Thorpe Santa train?', 'The same as a regular ride: $25 adults and $9 children in standard coach, $27 and $10 in crown class, $35 and $21 in the Vista dome, $54 and $45 in the first class lounge. Children 2 and under are free.'),
 ('What is the Lehigh Gorge train schedule this winter?', 'Regular trains run daily through January 3, 2027, then on Fridays, Saturdays and Sundays plus Martin Luther King Jr. Day and Presidents Day through March 14, 2027. Departure times for each date are on the ticket calendar at lgsry.com.'),
 ('How long is the Jim Thorpe train ride?', 'About 70 minutes and 16 miles round trip most of the year. October trips are cut to 45 minutes because of foliage crowds, and the December Santa trains run 80 minutes. Allow an hour before departure to park and pick up tickets.'),
 ('Where do you park for the Lehigh Gorge Scenic Railway?', 'In the Carbon County lots in Jim Thorpe; the railroad does not own any parking. The main lot&rsquo;s entrance is one block west of the ticket booth. Call the parking authority at (570) 325-3611 for lots, maps and rules, and arrive at least an hour early in December.'),
 ('Where does the Lehigh Gorge train leave from?', 'The 1888 Jersey Central station at 1 Susquehanna Street, Jim Thorpe, PA 18229. For about a week after the October 31, 2026 rock slide, trains left from the Nesquehoning station at 1 Iron Horse Way instead, but they are back in Jim Thorpe. Route 209 is still closed between Nesquehoning and Jim Thorpe, so drivers from the west should follow the detour on lgsry.com.'),
 ('Is the open air car running?', 'Not this winter. The open air cars and the private caboose ran through November 20, 2026 and return in spring 2027. Open air seats are $28 for adults and $10 for ages 3 to 12.'),
 ('Is the Lehigh Gorge Scenic Railway part of the Reading &amp; Northern?', 'Yes. Lehigh Gorge Scenic Railway is a trademark of the Reading Blue Mountain &amp; Northern Railroad, the privately held freight railroad based in Port Clinton, which started the gorge trains in 2005 after building a new bridge over the Lehigh in Jim Thorpe. Its passenger department, (610) 562-2102, runs trips from other towns.'),
 ('Are there discounts on Lehigh Gorge train tickets?', 'Only for groups of 10 or more, booked by phone at (570) 325-8485 at least 24 hours ahead: 5, 8 or 10 percent off depending on group size, on standard coach and open air seats. There are no group discounts online, on the day, or in fall foliage season.'),
 ('Can dogs ride the Jim Thorpe train?', 'Yes. Well-behaved pets may ride the 45, 70 and 80-minute Lehigh Gorge trips, holiday trains included, with their own free ticket. Tell the ticket agent when you book.'),
 ('Can I get a refund on Lehigh Gorge train tickets?', 'No, but tickets never expire. Exchange them free for another date or time by phone or at the Jim Thorpe booth, paying the difference if you move to a pricier class or trip. Keep the whole ticket with its stub, and note that exchanges cannot be done online.'),
 ('Does the train run in rain or snow?', 'Yes, every train runs rain, snow or shine. Standard coaches and crown class are heated, and the dome and lounge are fully climate controlled. If weather keeps you home, exchange your tickets for a later trip.'),
 ('Is the Lehigh Gorge Scenic Railway good for toddlers?', 'Yes. Under 3 rides free, every train has restrooms, and you may bring your own snacks. The trickiest part is the wait before boarding, so use the station caf&eacute; and the platform to fill the hour.'),
 ('Is the Lehigh Gorge train wheelchair accessible?', 'Jim Thorpe station has an ADA certified lift, and most wheelchairs fit inside the standard coaches. Ask for details when you pick up your tickets. Other Reading &amp; Northern stations do not have lifts.'),
 ('Is the Jim Thorpe train a steam train?', 'Usually not. Lehigh Gorge trains are pulled by diesels unless a trip is advertised as steam. The Reading &amp; Northern owns two steam engines with no backup, so even an advertised steam trip can switch to diesel if one fails.'),
 ('What will we see on the Lehigh Gorge train?', 'The Lehigh River almost the whole way, bridges, Glen Onoko at the park&rsquo;s southern edge, high cliffs and forest, and sometimes wildlife, on the way to Old Penn Haven, where the train turns back. A guide narrates the trip.'),
]
faq_html = '<div class="rtt-post__faq">' + ''.join('<details id="faq-%d"><summary>%s</summary><p>%s</p></details>' % (i + 1, q, a) for i, (q, a) in enumerate(faqs)) + '</div>'
nf = len(faqs)
faq = '<h2 id="faq">Lehigh Gorge Scenic Railway: <em>%d questions riders ask</em></h2>' % nf + faq_html
route = '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-pennsylvania">Back to train museums in Pennsylvania</a></nav>'

# ---------- structured data ----------
def plain(s):
    s = re.sub(r'<[^>]+>', '', s)
    for k, v in (('&rsquo;', '’'), ('&ldquo;', '“'), ('&rdquo;', '”'), ('&amp;', '&'), ('&eacute;', 'é')): s = s.replace(k, v)
    return s
g = ld['@graph']
OP = PU + '#operator'
CALU = CAL.replace('&amp;', '&')
def offer(name, price, url):
    return {'@type': 'Offer', 'name': name, 'price': '%.2f' % price, 'priceCurrency': 'USD', 'url': url}
IMG = [SQ + P_SNOW[0], SQ + P_NIGHT[0], SQ + P_SANTA[0]]
for x in g:
    t = x.get('@type')
    if t == 'FAQPage':
        x['mainEntity'] = [{'@type': 'Question', '@id': PU + '#faq-%d' % (i + 1), 'name': plain(q), 'acceptedAnswer': {'@type': 'Answer', 'text': plain(a)}} for i, (q, a) in enumerate(faqs)]
    elif x.get('@id') == PU + '#museum':
        x['description'] = plain(re.search(r'<p class="rtt-post__lede">(.*?)</p>', top).group(1))
        x['priceRange'] = '$9 to $54'
        x['telephone'] = '+1-570-325-8485'
        x['openingHoursSpecification'] = [
            {'@type': 'OpeningHoursSpecification', 'name': 'Phone reservations', 'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], 'opens': '08:30', 'closes': '17:00'}]
        x['amenityFeature'] = [{'@type': 'LocationFeatureSpecification', 'name': n, 'value': v} for n, v in [
            ('Restrooms on every train', True), ('ADA lift at Jim Thorpe station', True), ('Pets ride free', True), ('Outside food allowed', 'No alcohol')]]
        x['additionalProperty'] = [{'@type': 'PropertyValue', 'name': n, 'value': v} for n, v in [
            ('Operator', 'Reading Blue Mountain & Northern Railroad'),
            ('Standard coach', 'Adults $25, ages 3 to 12 $9'),
            ('Crown class', 'Adults $27, ages 3 to 12 $10'),
            ('Vista dome', 'Adults $35, ages 3 to 12 $21'),
            ('First class lounge', 'Adults $54, ages 3 to 12 $45, snacks and soft drinks included; weekends and select holidays'),
            ('Open air car', 'Adults $28, ages 3 to 12 $10; returns spring 2027'),
            ('Children 2 and under', 'Free in any class'),
            ('Santa Claus Specials 2026', 'December 5, 6, 11 to 13 and 18 to 24 at 10:30 am, 1:00 pm and 3:30 pm, 80 minutes')]]
        x['image'] = IMG
    elif x.get('@id') == OP:
        x['parentOrganization'] = {'@type': 'Organization', 'name': 'Reading Blue Mountain & Northern Railroad', 'url': 'https://www.rbmnrr.com'}
    elif t == 'WebPage':
        x['dateModified'] = '2026-12-08'; x['lastReviewed'] = '2026-12-08'
    elif t == 'BlogPosting':
        x['dateModified'] = '2026-12-08'
assert any(x.get('@id') == PU + '#museum' for x in g)
SANTA_OFFERS = [offer('Standard coach adult', 25, CALU), offer('Standard coach child 3 to 12', 9, CALU), offer('Crown class adult', 27, CALU), offer('Crown class child', 10, CALU),
                offer('Vista dome adult', 35, CALU), offer('Vista dome child', 21, CALU), offer('First class lounge adult', 54, CALU), offer('First class lounge child', 45, CALU), offer('Child 2 and under', 0, CALU)]
g.append({'@type': 'TouristTrip', '@id': PU + '#santa-claus-specials', 'name': 'Santa Claus Specials on the Lehigh Gorge Scenic Railway',
          'description': 'An 80-minute round trip from Jim Thorpe into Lehigh Gorge State Park with Santa and his elves visiting every family and handing out small treats. December 5, 6, 11 to 13 and 18 to 24, 2026, at 10:30 am, 1:00 pm and 3:30 pm.',
          'provider': {'@id': OP}, 'touristType': 'Families with young children', 'image': SQ + P_SANTA[0], 'offers': SANTA_OFFERS})
g.append({'@type': 'TouristTrip', '@id': PU + '#lehigh-gorge-trip', 'name': 'Lehigh Gorge regular trip', 'description': 'A narrated 70-minute, 16-mile round trip from Jim Thorpe along the Lehigh River to Old Penn Haven in Lehigh Gorge State Park.',
          'provider': {'@id': OP}, 'touristType': 'Families', 'image': SQ + P_SNOW[0], 'offers': [o for o in SANTA_OFFERS]})
g.append({'@type': 'TouristTrip', '@id': PU + '#bike-train', 'name': 'White Haven Bike Train', 'description': 'A one-hour train ride with your bike to White Haven, then 25 miles back to Jim Thorpe on the Lehigh Gorge State Park trail. Booked by phone; 2027 dates to come.',
          'provider': {'@id': OP}, 'touristType': 'Cyclists and families with older children', 'offers': [offer('One way with own bike', 39, LG + '/biketrains'), offer('One way with rental bike', 66, LG + '/biketrains')]})
assert not any(x.get('@type') == 'Event' for x in g)
ldj = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- css / js ----------
css = amx_css.replace('</style>',
 '.rtt-post.rtt-post.amx-page .amx-tbl td:last-child{white-space:normal;min-width:180px}'
 '.amx-share.lgx-share{grid-template-columns:1fr!important}'
 '.rtt-post.rtt-post.amx-page .amx-ph img{width:100%;height:auto}'
 '.rtt-post.rtt-post.amx-page .lgx-board>li>b{min-width:120px}.rtt-post.rtt-post.amx-page .lgx-line svg text{font-size:16px}.rtt-post.rtt-post.amx-page .lgx-line svg{max-width:560px;margin:0 auto;display:block}'
 '</style>')
js = amx_js
js = re.sub(r'NAMES=\{[^}]*\}', lambda m: 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), js, count=1)
old_ut = 'var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"'
assert old_ut in js
js = js.replace(old_ut, 'var U="%s",T="Lehigh Gorge Scenic Railway, Jim Thorpe: Santa train dates, fares by class and parking"' % PU)
for a_, b_ in [('museum:"arkansas-missouri"', 'museum:"lehigh-gorge-scenic-railway"'), ('item_id:"arkansas-missouri"', 'item_id:"lehigh-gorge-scenic-railway"'),
               ('city:"Springdale"', 'city:"Jim Thorpe"'), ('b.set("city","Springdale")', 'b.set("city","Jim Thorpe")'),
               ('state:"Arkansas"', 'state:"Pennsylvania"'), ('b.set("state","Arkansas")', 'b.set("state","Pennsylvania")'),
               ('b.set("gate_version","amx-1")', 'b.set("gate_version","lgsr-jimthorpe-amx-1")'),
               ('b.set("ride_id","ar-springdale")', 'b.set("ride_id","pa-jimthorpe")'), ('ride:"ar-springdale"', 'ride:"pa-jimthorpe"'),
               ('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","Lehigh Gorge Scenic Railway")'), ('b.set("town","Springdale")', 'b.set("town","Jim Thorpe")'),
               ('"Pick at least one trip."', '"Tick at least one season."'), ('"The trips, cars and fares for the A&M train: "', '"Jim Thorpe Santa train dates, fares and parking: "'),
               ('if(window.__amx)return;window.__amx=1;', 'if(window.__lgx)return;window.__lgx=1;')]:
    assert a_ in js, a_
    js = js.replace(a_, b_)
for bad in ('arkansas', 'Arkansas', 'Springdale', 'A&M', 'ar-springdale', '"amx-1"'):
    assert bad not in js, bad

body = (top +
 '<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">' + toc + xmas + story + line + cars + rides + year + kids + before + near + share
 + '</div>\n<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail rtt-mp-adult">' + more + claim + src + faq + route + ldj + '</div>'
 + amx_font + css + js + '\n' + rep_css + '\n<!-- rtt-crosslinks -->\n' + xl_style + xl + '\n')
assert body.count('<details id="faq-') == nf
txt = re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>', '', body)
for bad in ('—', '–', '&mdash;', '&ndash;', 'agical', 'rtt-s1', 'rtt-mp-rally', 'amazon.com', 'Buy on', 'coloring', 'barnesandnoble'):
    assert bad not in txt, bad
vis = re.sub(r'<[^>]+>', '', txt.replace('<!--', ''))
assert '!' not in vis, re.findall(r'.{30}!.{10}', vis)
open(W + 'body.html', 'w').write(body)
print('ok', len(body), 'faq', nf)
