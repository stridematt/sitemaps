# Granite State Railway (Lincoln, NH): A&M design (RULE ONE), no Rally ads (RULE ZERO), railroad photos with credit.
import re, json
W = '/home/claude/museum-work/granite-state-railway-lincoln-new-hampshire/'
SLUG = 'granite-state-railway-lincoln-new-hampshire'
PU = 'https://www.rallytakesthetrain.com/museums/' + SLUG
org = open(W + 'orig.html').read()
am = open(W + 'am.html').read()

def cut(s, a, b, inc=True):
    i = s.find(a); assert i >= 0, a
    j = s.find(b, i); assert j >= 0, b
    return s[i:j + (len(b) if inc else 0)]

TAG = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
def fh(pk): return 'https://fareharbor.com/embeds/book/gsscenic/items/%s/?' % pk + TAG
FH_SANTA = 'https://fareharbor.com/embeds/book/gsscenic/items/?flow=1489290&amp;full-items=yes&amp;asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
FH_ALL = 'https://fareharbor.com/embeds/book/gsscenic/?' + TAG
def book(href, key, label, go=True):
    return ('<a class="amx-btn%s" href="%s" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="%s">%s'
            '<span class="rtt-sr"> (opens in a new tab)</span></a>') % (' amx-btn--go' if go else '', href, key, label)
def ext(href, label, cls='amx-link'):
    return '<a class="%s" href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a>' % (cls, href, label)
FS = 'https://cdn.filestackcontent.com/resize=width:1200/'
def photo(h, hh, alt, cap):
    return ('<figure class="amx-ph"><img src="%s%s" width="1200" height="%d" alt="%s" loading="lazy" decoding="async">'
            '<figcaption>%s <span>Photo: Granite State Railway</span></figcaption></figure>') % (FS, h, hh, alt, cap)

# ---------- pieces kept from the original page ----------
crumb = cut(org, '<nav class="rtt-mp-crumb"', '</nav>')
badges = cut(org, '<p class="rtt-mu-badges">', '</p>')
passrow = cut(org, '<p class="rtt-mp-row">', '</p>\n</div>', inc=False) + '</p>'
assert 'rtt-mu-pass' in passrow and len(re.findall(r'<p[ >]', passrow)) == 1
socs = cut(org, '<div class="rtt-mp-socs">', '</a></div>')
acts = cut(org, '<div class="rtt-mp-acts">', 'Email</a></div>').replace('>Museum website<', '>Railway website<')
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

# nearby: fix the Meredith distance (it is not in Lincoln) and write a fresh intro
old_intro = re.search(r'<h2 id="nearby">More to ride near Lincoln</h2><p>.*?</p>', near, re.S).group(0)
near = near.replace(old_intro,
 '<h2 id="nearby">Rail stops within an hour of Lincoln</h2><p>The closest is a mile down the road: Clark&rsquo;s Bears runs its own <a href="/museums/white-mountain-central-railroad-at-clarks-bears-lincoln-new-hampshire">White Mountain Central Railroad</a> in Lincoln, so a morning there and an afternoon Santa Express make an easy one-town day. The sister <a href="/museums/winnipesaukee-railway-meredith-new-hampshire">Winnipesaukee Railway</a> works the lake end of the same 1848 line, and the <a href="/museums/mount-washington-cog-railway-bretton-woods-new-hampshire">Mount Washington Cog Railway</a> is about 24 miles away. Every stop in the state is on our <a href="/museums/train-museums-new-hampshire">New Hampshire train museums and rides</a> list.</p>', 1)
assert near.count('Meredith, NH &middot; same town') == 1
near = near.replace('Meredith, NH &middot; same town', 'Meredith, NH &middot; about 28 mi')

# ---------- top ----------
top = ('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top" id="rtt-mp-%s" data-slug="%s" data-st="NH">\n' % (SLUG, SLUG) + crumb +
 '<p class="rtt-post__meta"><span>Lincoln, New Hampshire &middot; Updated December 8, 2026 &middot; 13 min read</span></p>'
 '<p class="rtt-post__lede">The Hobo Railroad that Ed and Brenda Clark opened in 1987 now runs as the Granite State Railway, and in December its Lincoln depot sends out two kinds of Christmas train: the one-hour Santa Express at noon and 2 pm, and Journey to the North Pole after dark.</p>'
 + badges + passrow + '</div>\n')

toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
 '<li><a href="#xmas">Two Christmas trains from one Lincoln platform</a></li>'
 '<li><a href="#classes">Four cars, four kinds of Santa visit</a></li>'
 '<li><a href="#story">A paper-mill branch two neighbors leased</a></li>'
 '<li><a href="#line">Fifty-four miles, four stations</a></li>'
 '<li><a href="#rides">Riverside rides and rail bikes</a></li>'
 '<li><a href="#year">The Lincoln calendar and ticket alerts</a></li>'
 '<li><a href="#kids">Matching the trip to your child</a></li>'
 '<li><a href="#before">Before you pull into Railroad Street</a></li>'
 '<li><a href="#nearby">Rail stops nearby</a></li><li><a href="#faq">Questions families ask</a></li></ol></nav>')

# ---------- 1. Christmas ----------
board = ('<ul class="amx-cal gsx-board" role="list" aria-label="Christmas departures left from Lincoln, as of December 8, 2026">'
 '<li><b>Fri 11</b><span>Santa Express 2 pm. Journey to the North Pole 4:30 and 7:10 pm.</span></li>'
 '<li><b>Sat 12</b><span>Santa Express noon and 2 pm; Coach is down to a waitlist on both, and Premier on the noon train. North Pole 4:30 and 7:10 pm.</span></li>'
 '<li><b>Sun 13</b><span>Santa Express noon and 2 pm (Premier waitlist at 2). North Pole early show only, 4:30 pm.</span></li>'
 '<li><b>Fri 18</b><span>Santa Express 2 pm. North Pole 4:30 and 7:10 pm.</span></li>'
 '<li><b>Sat 19</b><span>Santa Express noon and 2 pm (Premier waitlist at noon). North Pole 4:30 and 7:10 pm.</span></li>'
 '<li><b>Sun 20</b><span>Santa Express noon and 2 pm. North Pole 4:30 pm only.</span></li>'
 '<li><b>Tue 22</b><span>Santa Express 2 pm. North Pole 4:30 pm only.</span></li>'
 '<li><b>Wed 23</b><span>The last day: Santa Express 2 pm, North Pole 4:30 pm.</span></li></ul>')

xmas = ('<section class="rtt-mp-sec amx amx-trips amx-xmas" id="xmas" aria-labelledby="gsx-xmas-h"><h2 id="gsx-xmas-h">Two Christmas trains from one Lincoln platform</h2>'
 '<p>The railroad calls the Santa Express its most popular trip of the whole year. It is an hour out along the Pemigewasset River and back, in cars hung with garland, with Christmas music playing and elves working the aisles. Santa and Mrs. Claus walk through every car, so each child gets a turn to tell Santa what they are hoping for, a candy cane, a sleigh bell to keep and a letter to Santa to write on board. After dark the same depot hosts a different show: Journey to the North Pole, a themed evening train to Santa&rsquo;s Workshop run by its own organizers, who also stage it out of North Conway.</p>'
 '<ol class="amx-list" role="list">'
 '<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>60</b><span>minutes with Santa aboard</span></div><div class="amx-trip__b"><h3>Santa Express</h3>'
 '<p class="amx-trip__k">Noon and 2 pm on weekends, 2 pm only on Fridays and on Tuesday and Wednesday, December 22 and 23. The season started November 27 and ends December 23.</p>'
 '<p class="amx-trip__fare">From $29.79 for adults and $26.96 for children 3 to 12 in Coach, up to $54.99 and $50.80 in Premier. Toddlers ride Coach free. Four classes, compared just below.</p>'
 '<div class="amx-trip__act">' + book(FH_SANTA, 'santa-all', 'Compare all four classes and book') +
 '<a class="amx-link" href="/christmas-train-rides/new-hampshire/santa-express-lincoln">Our Santa Express ride page</a></div></div></li>'
 '<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>2</b><span>evening shows</span></div><div class="amx-trip__b"><h3>Journey to the North Pole</h3>'
 '<p class="amx-trip__k">Early show 4:30 pm (boarding from 4:15) and late show 7:10 pm (boarding from 6:55). Sundays and December 22 and 23 are early show only.</p>'
 '<p class="amx-trip__fare">Coach $75, First Class $90, Premier $95 and Presidential $105 a seat. Premier and Presidential are sold only in Lincoln and come with priority seating at Santa&rsquo;s Workshop; every level above Coach gives children a coloring book.</p>'
 '<p>Seats are assigned when you buy and cannot be moved afterward, so buy your whole party together. Single seats are sold too, which means a family of three in a four-seat group may share it unless they buy the fourth seat. An optional Santa gift set ($29.95 plus $5.95 shipping) is mailed to your home before the trip.</p>'
 '<div class="amx-trip__act">' + ext('https://www.journeytothenorthpole.org/ticketlevels', 'Seats and tickets', 'amx-btn') +
 '<a class="amx-link" href="/christmas-train-rides/new-hampshire/journey-to-the-north-pole-lincoln">Our Journey to the North Pole page</a></div></div></li></ol>'
 '<h3 class="amx-h3">What is left this December</h3>' + board +
 photo('QTldA2e5TriDpcbzw4mR', 801, 'Santa and Mrs. Claus in red suits wave beside a red passenger car on a snowy platform', 'Santa and Mrs. Claus climb aboard in Lincoln.') +
 '<p class="amx-note">Santa Express times and seat status from the railroad&rsquo;s FareHarbor calendar, and fares from its booking pages, checked December 8, 2026 (fares shown include fees). Journey to the North Pole levels, prices and dates from journeytothenorthpole.org, checked the same day; its organizers say 2026 dates and times can change. The Santa Express runs in snow, needs a reservation, and does not allow pets.</p></section>')

classes = ('<section class="rtt-mp-sec amx amx-cars" id="classes" aria-labelledby="gsx-cls-h"><h2 id="gsx-cls-h">Four cars, four kinds of Santa visit</h2>'
 '<p>Every Santa Express ticket gets the same hour, the same river and the same Santa. What changes is where you sit and what lands on the table. Coach is the classic bench seat; the three upper classes give you a table, and the top two add a cookie.</p>'
 '<div class="amx-tbl" role="region" aria-label="Santa Express fares by class" tabindex="0"><table><thead><tr><th scope="col">Class</th><th scope="col">Adult 13+</th><th scope="col">Child</th><th scope="col">Under 3</th><th scope="col">What you get</th></tr></thead><tbody>'
 '<tr><th scope="row">Coach</th><td>$29.79</td><td>$26.96</td><td>Free</td><td>Bench seats, a candy cane, a novelty sleigh bell, a letter to Santa and his visit. Snacks and drinks are extra. Children 3 to 12.</td></tr>'
 '<tr><th scope="row">First Class</th><td>$45.53</td><td>$40.30</td><td>Child fare</td><td>A table seat in a climate-controlled car, plus the bell and candy cane. Child fare covers 12 and under.</td></tr>'
 '<tr><th scope="row">Crown</th><td>$49.73</td><td>$43.24</td><td>Child fare</td><td>New for 2026: a car fully redone this fall, with single chairs around tables for four, a holiday cookie, the letter, bell and candy cane. Hot cocoa is for sale.</td></tr>'
 '<tr><th scope="row">Premier</th><td>$54.99</td><td>$50.80</td><td>Child fare</td><td>The 103 car, called Determination, with couch seating, a free cookie and hot chocolate, and a wristband that puts you first in line for photos with Santa.</td></tr>'
 '</tbody></table></div>'
 '<div class="amx-trip__act">' + book(fh(672306), 'santa-coach', 'Coach') + book(fh(672311), 'santa-first', 'First Class', False) +
 book(fh(761816), 'santa-crown', 'Crown', False) + book(fh(672314), 'santa-premier', 'Premier', False) + '</div>'
 '<p class="amx-note">Prices as FareHarbor showed them on December 8, 2026, for Friday December 11 (Coach and Crown) and Saturday December 12 (First Class and Premier). Coach lists toddlers under 3 as free; the other three classes list only adult and child (12 and under) tickets, so ask the railroad at (603) 745-2135 about a lap baby before you buy.</p>'
 + photo('HqLHscNnR3WgfcHq9vfu', 800, 'Four women talk in leather armchairs inside a wood-paneled railroad car decorated with a wreath', 'Couch and armchair seating in Premier, the 103 car.')
 + photo('Ex9hu8b9Qq2SpH2eG5aQ', 631, 'A long dining car with wooden tables, blue chairs and evergreen garland above the windows', 'The renovated Crown Class car, tables set for four.') +
 '</section>')

# ---------- 2. History ----------
def roster(rows):
    return '<dl class="amx-roster">' + ''.join('<div><dt><b>%s</b><span>%s</span></dt><dd>%s</dd></div>' % r for r in rows) + '</dl>'

story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="gsx-story-h"><h2 id="gsx-story-h">A paper-mill branch two neighbors leased from the state</h2>'
 '<p>The rails under the Santa Express went down in 1848, when crews laid 54 miles of track between Tilton and Lincoln and Zachary Taylor was in the White House. Under the Boston, Concord &amp; Montreal the line was a summer road: city families from Boston, Hartford and New York rode it north to the lakes and the mountains, and some kept going to Vermont&rsquo;s Northeast Kingdom and Montreal. In the early 1900s the Boston &amp; Maine took it over and leaned on it for the paper mills and other businesses along the way, running freight and passengers side by side.</p>'
 '<p>Highways took the passengers in the 1950s. When the last of the paper mills closed in the mid-1970s, the freight went too, and the State of New Hampshire bought the idle line and later put it up for lease. Ed and Brenda Clark, who lived in Lincoln, took the state up on it in the mid-1980s and opened the Hobo Railroad on June 15, 1987: the old mill branch, reborn as a scenic ride through the woods. In 1991 they added the Winnipesaukee Railway on the lake end, which gave one family the whole route from Tilton to Lincoln. The company that runs the trains on this stretch has also gone by the Plymouth &amp; Lincoln Railroad.</p>'
 '<p>The Clarks ran it for more than 35 years. In 2024 the railroad joined Patriot Rail&rsquo;s scenic excursion family and took the name Granite State Railway, though plenty of people still call it the Hobo Railroad and search for it that way. Rail bikes came to Laconia in 2021 and to Lincoln in 2025, the newest way to ride a line that is now more than 175 years old.</p>'
 + roster([
  ('1848', 'Track to Lincoln', '54 miles laid between Tilton and Lincoln; the Boston, Concord &amp; Montreal carries summer visitors north.'),
  ('Early 1900s', 'Boston &amp; Maine', 'The B&amp;M takes over and serves the paper mills with freight and passenger trains.'),
  ('1950s to 1970s', 'The line goes quiet', 'Passenger trains fade with the highways; freight ends when the last mills close in the mid-1970s. The state buys the line.'),
  ('June 15, 1987', 'Hobo Railroad', 'Ed and Brenda Clark of Lincoln open their tourist railroad under a lease from the state.'),
  ('1991', 'The lake end', 'The Clarks open the Winnipesaukee Railway from Meredith and Weirs Beach, covering all 54 miles.'),
  ('June 25, 2021', 'Rail Bike Adventures', 'Rail bikes start from the historic Laconia Railroad Station along Lake Winnisquam to Belmont.'),
  ('2024', 'A new name', 'The railroad joins Patriot Rail&rsquo;s scenic excursion group and becomes the Granite State Railway.'),
  ('2025', 'Rail bikes in Lincoln', 'Electric, motor-assisted four-seat rail bikes start running from the Lincoln depot.'),
 ]) + '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">The north end of the 1848 line</h2><p>Lincoln is the last stop on the old Tilton to Lincoln railroad and the only place on it where you can board a train or a rail bike right at the edge of the White Mountains. The depot sits in the middle of town, a short hop off I-93.</p></aside>')

line = ('<section class="rtt-mp-sec amx" id="line" aria-labelledby="gsx-line-h"><h2 id="gsx-line-h">Fifty-four miles, four stations</h2>'
 '<p>Two railroads, one track. The Granite State Railway works the mountain end out of Lincoln; its sister, the Winnipesaukee Railway, works the lake end out of Meredith and a ticket booth on the Weirs Beach boardwalk; and Rail Bike Adventures pedals out of the old Laconia station. All of them are booked through gsscenic.com.</p>'
 '<figure class="amx-prof gsx-line" aria-labelledby="gsx-line-c"><svg viewBox="40 0 370 400" role="img" aria-labelledby="gsx-line-t gsx-line-d"><title id="gsx-line-t">The Tilton to Lincoln line and where each ride starts</title>'
 '<desc id="gsx-line-d">A sketch of the 54-mile line from Lincoln in the north to Tilton in the south. Lincoln trains and Lincoln rail bikes run out and back along the Pemigewasset River. Farther south, the fall foliage train from Meredith runs north through Ashland and Plymouth. Meredith and Weirs Beach host the lake trains, and Laconia rail bikes ride along Lake Winnisquam to Belmont.</desc>'
 '<path d="M70 30 C 90 110 60 170 80 230 S 70 330 90 380" fill="none" stroke="#231c19" stroke-width="3"/>'
 '<path d="M70 30 C 78 62 80 86 78 104" fill="none" stroke="#8c1005" stroke-width="8" stroke-linecap="round"/>'
 '<path d="M80 252 C 78 280 74 300 76 318" fill="none" stroke="#b8862a" stroke-width="8" stroke-linecap="round"/>'
 '<g class="amx-svg-dot"><circle cx="70" cy="30" r="8"/><circle cx="80" cy="132" r="4"/><circle cx="76" cy="172" r="4"/><circle cx="80" cy="226" r="7"/><circle cx="79" cy="262" r="7"/><circle cx="76" cy="302" r="7"/><circle cx="90" cy="380" r="5"/></g>'
 '<g class="amx-svg-l"><text x="98" y="36">Lincoln depot, 64 Railroad St.</text><text x="98" y="58" style="font-size:13px">Santa Express, 60-minute trains, rail bikes</text>'
 '<text x="98" y="92" style="font-size:13px">along the Pemigewasset River</text>'
 '<text x="98" y="137">Plymouth</text><text x="98" y="177">Ashland, 1869 station</text>'
 '<text x="104" y="231">Meredith, 154 Main St.</text><text x="104" y="267">Weirs Beach boardwalk</text>'
 '<text x="104" y="307">Laconia station, rail bikes</text><text x="104" y="329" style="font-size:13px">along Lake Winnisquam to Belmont</text>'
 '<text x="104" y="385">Tilton, south end</text></g></svg>'
 '<figcaption id="gsx-line-c">Not to scale. Red: the Lincoln rides. Gold: the lake towns. The five-hour fall foliage train from Meredith rides north through Ashland and Plymouth.</figcaption></figure>'
 + photo('uK4463UqRamOIff9GC5L', 674, 'An aerial view of the Lincoln depot and its rail yard, with I-93 and forested mountains behind', 'The Lincoln depot and yard, with the White Mountains behind it.') +
 '<aside class="amx amx-dm" aria-label="Worth watching for in Lincoln"><div class="rtt-mp-dm"><p class="rtt-mu-k">Worth watching for</p><ol class="rtt-mp-dm__list" role="list">'
 '<li><b>The depot itself</b><span>Every Lincoln trip starts and ends at the historic station in the middle of town.</span></li>'
 '<li><b>The river side of the car</b><span>The Pemigewasset runs beside the track for most of the ride; it is the view to fight over.</span></li>'
 '<li><b>The trestles</b><span>The rail bikes cross trestle bridges over the river, the same ones the trains use.</span></li>'
 '<li><b>The 103 car</b><span>Determination, the Premier car, with couches instead of benches.</span></li></ol></div></aside></section>')

# ---------- 3. Booking ----------
rides = ('<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="gsx-rides-h"><h2 id="gsx-rides-h">Riverside rides and rail bikes after Christmas</h2>'
 '<p>Lincoln runs from late May through late October and again from Thanksgiving until just before Christmas. Outside the Santa season there are two ways onto the rails, plus group trips.</p>'
 '<ol class="amx-list" role="list">'
 '<li class="amx-trip"><div class="amx-trip__n"><b>60</b><span>minutes, round trip</span></div><div class="amx-trip__b"><h3>Lincoln Train Excursion</h3>'
 '<p class="amx-trip__k">Restored vintage coaches out of the Lincoln depot, through the woods along the Pemigewasset and back. Summer greens, then fall color.</p>'
 '<p>The railroad pitches it as an hour to switch off: read, talk or just watch the river. A wheelchair lift is available. Older travel guides described an 80-minute, 15-mile trip; the railroad&rsquo;s own pages now list 60 minutes. The 2027 dates and fares were not on the calendar yet when we checked.</p>'
 '<div class="amx-trip__act">' + book(fh(672144), 'lincoln-train', 'Lincoln train calendar') + '</div></div></li>'
 '<li class="amx-trip"><div class="amx-trip__n"><b>4</b><span>seats per bike</span></div><div class="amx-trip__b"><h3>Lincoln Rail Bikes</h3>'
 '<p class="amx-trip__k">Custom four-seat electric rail bikes, made in the USA, about 2 hours and nearly 10 miles round trip along the river and over trestle bridges. Shorter 80-minute Zip Trips run on select dates.</p>'
 '<p>The motor helps, so nobody has to be a cyclist, and the guide stops halfway for photos. You rent the whole bike (all four seats); Zip Trips sell single seats. Riders must be at least 48 inches tall and under 250 pounds, wear closed-toe shoes, and every bike needs one rider 18 or older. No children under 4 and no pets or service animals. A parent signs the waiver for anyone under 18. Season: spring through fall.</p>'
 '<div class="amx-trip__act">' + book(fh(703655), 'lincoln-bikes', 'Rail bike calendar', False) + ext('https://gsscenic.com/lincoln-rail-bikes/', 'About the rail bikes') + '</div></div></li>'
 '<li class="amx-trip"><div class="amx-trip__n"><b>20</b><span>riders for group rates</span></div><div class="amx-trip__b"><h3>Groups and the lake trains</h3>'
 '<p class="amx-trip__k">Group rates start at 20 paid guests, for motorcoach tours, school trips, reunions and company outings. Lincoln group trains leave at 12:30 pm on select September and October dates.</p>'
 '<p>Groups give a final count 14 days out, pay a 50% deposit 30 days before and the balance 14 days before. If you want water views, the Winnipesaukee Railway&rsquo;s two-hour trains leave Meredith and one-hour trains leave Weirs Beach; the Turkey Dinner Train from Meredith pairs a two-hour lake ride with a Hart&rsquo;s Turkey Farm dinner on select dates in September and October.</p>'
 '<div class="amx-trip__act">' + ext('https://gsscenic.com/group-sales/', 'Group sales') + book(FH_ALL, 'all-rides', 'Every ride on one calendar', False) + '</div></div></li></ol>'
 + photo('SMOOipxMRDS4bYxQ2eDx', 800, 'An orange and black diesel locomotive pulls green coaches through a tunnel of summer trees', 'A summer train in the woods outside Lincoln.')
 + photo('gUuRB9AfT2yRuLMClQmk', 808, 'Three riders on a four-seat rail bike cross an old steel truss bridge over a river', 'A Lincoln rail bike on one of the river trestles.') +
 '</section>')

year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="gsx-yr-h"><h2 id="gsx-yr-h">The Lincoln calendar</h2>'
 '<ul class="amx-cal" role="list">'
 '<li><b>Spring</b><span>Rail bikes start the season.</span></li>'
 '<li><b>Late May</b><span>The one-hour Lincoln train returns and runs through late October.</span></li>'
 '<li><b>Sep and Oct</b><span>Foliage season: Lincoln group trains at 12:30 pm, the five-hour foliage train and Turkey Dinner Train from Meredith.</span></li>'
 '<li><b>Thanksgiving</b><span>The Santa Express starts the Friday after Thanksgiving, with Journey to the North Pole the same weekend.</span></li>'
 '<li><b>Dec 23</b><span>The last Christmas trains of the year.</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="gsx-al-h"><h3 id="gsx-al-h">Tell me when Lincoln posts 2027</h3><p>Pick the seasons you care about. We send one short email when the railroad opens booking.</p>'
 '<fieldset><legend class="rtt-sr">Seasons to hear about</legend>'
 '<label><input type="checkbox" name="s" value="santa-2027" checked><span>Santa Express 2027</span></label>'
 '<label><input type="checkbox" name="s" value="lincoln-train-2027"><span>Summer and foliage trains</span></label>'
 '<label><input type="checkbox" name="s" value="railbikes-2027"><span>Lincoln Rail Bikes season</span></label>'
 '<label><input type="checkbox" name="s" value="northpole-2027"><span>Journey to the North Pole 2027</span></label></fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Email me</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, not the railroad, and your address stays with us. One click unsubscribes. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')
NAMES = {'santa-2027': 'Santa Express 2027', 'lincoln-train-2027': 'Summer and foliage trains', 'railbikes-2027': 'Lincoln Rail Bikes season', 'northpole-2027': 'Journey to the North Pole 2027'}

# ---------- 4. kids, before, nearby ----------
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="gsx-kids-h"><h2 id="gsx-kids-h">Matching the Lincoln trip to your child</h2>'
 '<p>An hour is the sweet spot for small riders: long enough for Santa to work through the cars, short enough that nobody melts down before the depot comes back into view.</p>'
 '<ul class="amx-age" role="list">'
 '<li><b>Under 3</b><span>Coach is the one class that lists toddlers as free. Strollers cannot be used on the train, so leave it in the car and bring a carrier.</span></li>'
 '<li><b>3 to 6</b><span>The noon Santa Express fits around a nap better than an evening show. Coach benches let a small child sit on a lap or squeeze in next to you for Santa&rsquo;s visit.</span></li>'
 '<li><b>7 to 12</b><span>Old enough to enjoy the table cars and write a proper letter to Santa. Journey to the North Pole suits this age best: later, longer and more of a show.</span></li>'
 '<li><b>48 inches and up</b><span>Tall enough for the rail bikes in spring, summer and fall, as long as an adult rides on the same bike.</span></li></ul>'
 '<p>Restrooms are on the cars, but the railroad suggests using the ones in the station first. Coaches are enclosed and heated in cold weather, and the upper-class cars are climate-controlled all year.</p>'
 + photo('7eeZqOhMTF6X3MvxIYbX', 800, 'Red seats and tables run down a railroad car hung with red ornaments and green garland', 'A Santa Express car decked out for the season.') +
 '</section>')

panel = ('<div class="rtt-mp-panel amx-glance"><div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Granite State Railway (Hobo Railroad) at a glance</p><dl>'
 '<dt>Season</dt><dd>Late May to late October, then Thanksgiving to December 23</dd>'
 '<dt>Station hours</dt><dd>Lincoln depot open most days 8:30 am to 5 pm; phone team seven days a week, 8:30 to 5</dd>'
 '<dt>Santa Express</dt><dd>Noon and 2 pm through December 23, 2026; from $29.79 adults and $26.96 children in Coach</dd>'
 '<dt>Regular train</dt><dd>60-minute round trip along the Pemigewasset River</dd>'
 '<dt>Plan for</dt><dd>About 1.5 hours with check-in for a train; about 3 hours for rail bikes</dd>'
 '<dt>Best for</dt><dd>Families with toddlers to age 10 visiting the White Mountains</dd>'
 '<dt>Accessibility</dt><dd>Wheelchair lift in Lincoln; chairs up to 24 inches wide; no scooters</dd></dl>'
 '<p class="rtt-mp-checked">Times, fares and policies as the railroad posts them, checked December 8, 2026. Confirm before you go.</p>'
 '<ul class="rtt-mp-hl" role="list"><li>Opened June 15, 1987 as the Hobo Railroad</li><li>Track laid in 1848</li><li>Restored vintage coaches</li><li>Rides along the Pemigewasset River</li><li>Santa Express in winter</li><li>Electric rail bikes since 2025</li></ul></div>'
 '<div class="rtt-mp-contact" id="contact"><p class="rtt-mu-k">Contact and directions</p><ul class="rtt-mp-contact__list">'
 '<li><span>Address</span><a href="https://www.google.com/maps/search/?api=1&amp;query=Granite%20State%20Railway%2C%2064%20Railroad%20Street%2C%20Lincoln%2C%20NH%2003251" target="_blank" rel="noopener">64 Railroad Street, Lincoln, NH 03251<span class="rtt-sr">(opens in a new tab)</span></a></li>'
 '<li><span>Phone</span><a href="tel:+16037452135">(603) 745-2135</a></li>'
 '<li><span>Email</span><a href="mailto:info@gsscenic.com">info@gsscenic.com</a></li>'
 '<li><span>Website</span><a href="https://gsscenic.com/granite-state-railway/" target="_blank" rel="noopener">gsscenic.com/granite-state-railway<span class="rtt-sr">(opens in a new tab)</span></a></li></ul>'
 '<p class="rtt-mu-k rtt-mp-k2">Follow Granite State Railway (Hobo Railroad)</p>' + socs + acts + '</div></div>')

before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="gsx-bf-h"><h2 id="gsx-bf-h">Before you pull into Railroad Street</h2>'
 '<p>The depot is at 64 Railroad Street in downtown Lincoln; travel guides put it just off Exit 32 of I-93. Search for Granite State Railway rather than Hobo Railroad when you book, since that is the name on the tickets now.</p>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Arrive 30 minutes early</b> for a train and 45 for rail bikes (waivers and a safety talk). Trains leave on time and are not usually held; if you are running late, call (603) 745-2135 and keep driving.</li>'
 '<li><b>Parking is free</b> right in front of the Lincoln station, with room for cars, RVs and tour buses. No overnight parking or camping.</li>'
 '<li><b>Bring your confirmation</b> on your phone or on paper; the ticket agent swaps it for your tickets.</li>'
 '<li><b>Snacks are allowed.</b> Small coolers that fit under the seat are fine, and the Lincoln gift shop sells snacks, ice cream and drinks. No alcohol, no smoking or vaping.</li>'
 '<li><b>Need the lift?</b> Call ahead. Wheelchairs must be 24 inches wide or less, and motorized scooters cannot ride. For Journey to the North Pole, the accessible seats in Lincoln are in the Winnepesauke car, Premium class only.</li>'
 '<li><b>Only trained service dogs.</b> Pets and emotional support animals stay home.</li>'
 '<li><b>Changing plans:</b> up to 48 hours before, a $5 per rider change fee or a refund less $10 per ticket. Inside 48 hours there is no refund unless you bought Trip Protection, which stretches both to 2 hours before departure.</li></ul>'
 + panel + '</section>')

share = ('<aside class="amx amx-share gsx-share" aria-labelledby="amx-share-h" data-ke-skip><div><h2 id="amx-share-h">Sorting out a Lincoln weekend?</h2><p>Send the Santa Express classes, the North Pole show times and the depot tips to whoever is driving.</p><div class="amx-share__b">'
 '<button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join('<a class="amx-chip" data-amx-share="%s" data-ke-skip data-no-rbo%s href="#">%s</a>' % (k, '' if k in ('sms', 'email') else ' target="_blank" rel="noopener"', n)
           for k, n in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) +
 '</div></div></aside>')

def S(href, label): return '<li><a href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a></li>' % (href, label)
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'
 + S('https://gsscenic.com/granite-state-railway/', 'Granite State Railway: Lincoln')
 + S('https://gsscenic.com/santa-trains/', 'Santa Express trains')
 + S('https://gsscenic.com/our-history/', 'The history of our train')
 + S('https://gsscenic.com/frequently-asked-questions/', 'Frequently asked questions')
 + S('https://gsscenic.com/lincoln-rail-bikes/', 'Lincoln Rail Bikes')
 + S('https://gsscenic.com/group-sales/', 'Group sales')
 + '<li><a href="%s" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>The railroad&rsquo;s FareHarbor booking calendar<span class="rtt-sr"> (opens in a new tab)</span></a></li>' % FH_ALL
 + S('https://www.journeytothenorthpole.org/ticketlevels', 'Journey to the North Pole: ticket levels and dates')
 + S('https://www.facebook.com/GSScenicRailway', 'Granite State Railway on Facebook')
 + S('https://www.instagram.com/granitestaterailway', 'Granite State Railway on Instagram')
 + '</ul><p>Schedules, fares, policies and history from the railroad&rsquo;s own pages and FareHarbor listings, checked December 8, 2026. Photos courtesy of Granite State Railway. Earlier notes from Wikipedia and travel guides, first checked October 19, 2026.</p></details>')

# ---------- FAQ ----------
faqs = [
 ('Is the Hobo Railroad still running?', 'Yes, as the Granite State Railway. Ed and Brenda Clark opened the Hobo Railroad on June 15, 1987; in 2024 it joined Patriot Rail&rsquo;s scenic excursion group and was renamed. Trains still leave the Lincoln depot, and tickets are sold at gsscenic.com.'),
 ('Where is the Hobo Railroad in Lincoln, NH?', 'At 64 Railroad Street, Lincoln, NH 03251, in downtown Lincoln at the gateway to the White Mountains, just off Exit 32 of I-93. There is free parking in front of the station. The depot is open most days from 8:30 am to 5 pm.'),
 ('How much are Hobo Railroad tickets?', 'For the Santa Express, checked December 8, 2026: Coach $29.79 for adults 13 and up, $26.96 for children 3 to 12 and free for toddlers; First Class $45.53 and $40.30; Crown $49.73 and $43.24; Premier $54.99 and $50.80, fees included. Fares for the 2027 summer train were not posted yet. Groups of 20 or more get special rates.'),
 ('How long is the Hobo Railroad train ride?', 'The Lincoln train and the Santa Express are both 60-minute round trips from the Lincoln depot along the Pemigewasset River. Plan on about an hour and a half with check-in, since the railroad asks you to arrive 30 minutes early. Older travel guides listed 80 minutes; the railroad&rsquo;s own pages now say 60.'),
 ('When does the Santa Express run in Lincoln?', 'From November 27 to December 23 in 2026: noon and 2 pm on Saturdays and Sundays, 2 pm on Fridays in December, and 2 pm on Tuesday December 22 and Wednesday December 23. Reservations are required and the train runs in snow.'),
 ('Which Santa Express class should we book?', 'Coach is the cheapest and the only class with free toddlers. First Class adds a table. Crown, new for 2026, adds a cookie and single chairs at tables for four. Premier, in the 103 car, has couches, a cookie and hot chocolate, and a wristband for first access to photos with Santa. Everyone sees Santa and gets a bell and a candy cane.'),
 ('What is Journey to the North Pole in Lincoln?', 'A separate evening Christmas train to Santa&rsquo;s Workshop that uses the Lincoln depot, with shows at 4:30 pm and 7:10 pm through December 23. Seats cost $75 in Coach, $90 First Class, $95 Premier and $105 Presidential, and are bought at journeytothenorthpole.org, not through the railroad.'),
 ('What do reviews say about the Hobo Railroad?', 'The railroad&rsquo;s booking page showed 4.3 stars from 1,615 Google reviews on December 8, 2026. Family travel sites describe it as an easy outing with river views and a long-time stop on I-93; newer reviews mostly use the Granite State Railway name.'),
 ('Can you bring a stroller on the Hobo Railroad?', 'Not onto the train. Strollers cannot be used aboard, and the railroad suggests leaving them in your car. Coach steps can be tall, so expect to lift small children aboard, and bring a carrier for babies.'),
 ('Is the Granite State Railway wheelchair accessible?', 'Yes, Lincoln has a wheelchair lift. Wheelchairs must be no wider than 24 inches, and motorized scooters are not allowed on the trains. Call (603) 745-2135 ahead of your visit so staff can help with boarding.'),
 ('What are the Lincoln Rail Bikes?', 'Four-seat electric rail bikes, added in 2025, that ride nearly 10 miles round trip along the river and over trestle bridges in about two hours, with 80-minute Zip Trips on select dates. You rent the whole bike. Riders must be at least 48 inches tall and under 250 pounds, and children under 4 cannot ride.'),
 ('Does the Hobo Railroad go to Weirs Beach or Meredith?', 'Not from Lincoln. The lake rides belong to the sister Winnipesaukee Railway, which the Clarks opened in 1991: two-hour trains from 154 Main Street in Meredith and one-hour trains from the boardwalk booth at 211 Lakeside Avenue in Weirs Beach. Both are booked on gsscenic.com.'),
 ('Is there a Hobo Railroad turkey train?', 'The Turkey Dinner Train runs from Meredith on the sister Winnipesaukee Railway, not from Lincoln. It is a two-hour Lake Winnipesaukee ride with a turkey dinner catered by Hart&rsquo;s Turkey Farm on select dates in September and October.'),
 ('Is there mini golf at the Hobo Railroad?', 'The railroad does not list mini golf among its current activities. In Lincoln it runs the scenic train, the Santa Express and the Lincoln Rail Bikes. Clark&rsquo;s Bears, with its own White Mountain Central Railroad, is about a mile away.'),
 ('What is the Plymouth &amp; Lincoln Railroad?', 'A name the shortline running trains on this stretch has also used. The track is the northern part of the 54-mile Tilton to Lincoln line laid in 1848, later Boston &amp; Maine, bought by the State of New Hampshire after freight ended and leased out for tourist trains since 1987.'),
 ('Can I change or cancel Granite State Railway tickets?', 'Up to 48 hours before your train you can move to another date for $5 per rider, or cancel for a refund less $10 per ticket. Within 48 hours tickets are non-refundable unless you added Trip Protection at checkout, which allows changes or cancellation up to 2 hours before departure.'),
]
faq_html = '<div class="rtt-post__faq">' + ''.join('<details id="faq-%d"><summary>%s</summary><p>%s</p></details>' % (i + 1, q, a) for i, (q, a) in enumerate(faqs)) + '</div>'
nf = len(faqs)
faq = '<h2 id="faq">Hobo Railroad and Granite State Railway: <em>%d questions families ask</em></h2>' % nf + faq_html
route = '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-new-hampshire">Back to train museums in New Hampshire</a></nav>'

# ---------- structured data ----------
def plain(s):
    s = re.sub(r'<[^>]+>', '', s)
    for k, v in (('&rsquo;', '’'), ('&ldquo;', '“'), ('&rdquo;', '”'), ('&amp;', '&')): s = s.replace(k, v)
    return s
g = ld['@graph']
OP = PU + '#operator'
def offer(name, price, url):
    return {'@type': 'Offer', 'name': name, 'price': '%.2f' % price, 'priceCurrency': 'USD', 'availability': 'https://schema.org/InStock', 'url': url}
WK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
for x in g:
    t = x.get('@type')
    if t == 'FAQPage':
        x['mainEntity'] = [{'@type': 'Question', '@id': PU + '#faq-%d' % (i + 1), 'name': plain(q), 'acceptedAnswer': {'@type': 'Answer', 'text': plain(a)}} for i, (q, a) in enumerate(faqs)]
    elif t == ['TouristAttraction', 'Museum']:
        x['description'] = plain(re.search(r'<p class="rtt-post__lede">(.*?)</p>', top).group(1))
        x['priceRange'] = '$26.96 to $54.99'
        x['telephone'] = '+1-603-745-2135'
        x['alternateName'] = ['Hobo Railroad', 'Granite State Railway', 'Plymouth & Lincoln Railroad']
        x['openingHoursSpecification'] = [
            {'@type': 'OpeningHoursSpecification', 'name': 'Santa Express, Saturdays and Sundays', 'dayOfWeek': ['Saturday', 'Sunday'], 'opens': '12:00', 'closes': '15:00', 'validFrom': '2026-11-27', 'validThrough': '2026-12-23'},
            {'@type': 'OpeningHoursSpecification', 'name': 'Santa Express, Fridays and December 22 and 23', 'dayOfWeek': ['Friday', 'Tuesday', 'Wednesday'], 'opens': '14:00', 'closes': '15:00', 'validFrom': '2026-11-27', 'validThrough': '2026-12-23'},
            {'@type': 'OpeningHoursSpecification', 'name': 'Lincoln station (most days)', 'dayOfWeek': WK, 'opens': '08:30', 'closes': '17:00'}]
        x['amenityFeature'] = [{'@type': 'LocationFeatureSpecification', 'name': 'Train rides', 'value': True},
            {'@type': 'LocationFeatureSpecification', 'name': 'Wheelchair lift', 'value': 'Wheelchairs up to 24 inches wide'},
            {'@type': 'LocationFeatureSpecification', 'name': 'Free parking', 'value': True},
            {'@type': 'LocationFeatureSpecification', 'name': 'Rail bikes', 'value': True}]
        x['additionalProperty'] = [{'@type': 'PropertyValue', 'name': n, 'value': v} for n, v in [
            ('Season', 'Late May to late October; Thanksgiving to December 23'),
            ('Santa Express 2026', 'Noon and 2 pm weekends, 2 pm Fridays and December 22 and 23, November 27 to December 23'),
            ('Santa Express Coach fare', 'Adults 13 and up $29.79, children 3 to 12 $26.96, toddlers free'),
            ('Santa Express First Class fare', 'Adults $45.53, children 12 and under $40.30'),
            ('Santa Express Crown Class fare', 'Adults $49.73, children $43.24'),
            ('Santa Express Premier fare', 'Adults $54.99, children $50.80'),
            ('Lincoln Train Excursion', '60-minute round trip along the Pemigewasset River'),
            ('Lincoln Rail Bikes', 'About 2 hours, nearly 10 miles round trip; riders 48 inches and up')]]
        x['image'] = ['https://cdn.filestackcontent.com/zj4SIOZ4S2mk2yyBtuxR', 'https://cdn.filestackcontent.com/QTldA2e5TriDpcbzw4mR']
    elif x.get('@id') == OP:
        x['name'] = 'Granite State Railway'
        x['alternateName'] = 'Hobo Railroad'
        x['telephone'] = '+1-603-745-2135'
        x['email'] = 'info@gsscenic.com'
        x['foundingDate'] = '1987-06-15'
        x['parentOrganization'] = {'@type': 'Organization', 'name': 'Patriot Rail'}
    elif t == 'WebPage':
        x['dateModified'] = '2026-12-08'; x['lastReviewed'] = '2026-12-08'
    elif t == 'BlogPosting':
        x['dateModified'] = '2026-12-08'
SU = 'https://gsscenic.com/santa-trains/'
g.append({'@type': 'TouristTrip', '@id': PU + '#santa-express', 'name': 'Santa Express at Granite State Railway', 'description': 'A 60-minute Christmas train from the Lincoln depot along the Pemigewasset River, with Santa and Mrs. Claus visiting every car, candy canes, sleigh bells and a letter to Santa. November 27 to December 23, 2026.',
          'provider': {'@id': OP}, 'touristType': 'Families with young children',
          'offers': [offer('Coach adult 13+', 29.79, SU), offer('Coach child 3 to 12', 26.96, SU), offer('First Class adult', 45.53, SU), offer('First Class child', 40.30, SU),
                     offer('Crown Class adult', 49.73, SU), offer('Crown Class child', 43.24, SU), offer('Premier Class adult', 54.99, SU), offer('Premier Class child', 50.80, SU)]})
JU = 'https://www.journeytothenorthpole.org/ticketlevels'
g.append({'@type': 'TouristTrip', '@id': PU + '#journey-north-pole', 'name': 'Journey to the North Pole from Lincoln', 'description': 'An evening Christmas train to Santa’s Workshop from the Lincoln depot, early show 4:30 pm and late show 7:10 pm, run by the Journey to the North Pole organizers.',
          'touristType': 'Families with children',
          'offers': [offer('Coach seat', 75, JU), offer('First Class seat', 90, JU), offer('Premier seat', 95, JU), offer('Presidential seat', 105, JU)]})
g.append({'@type': 'TouristTrip', '@id': PU + '#lincoln-train', 'name': 'Lincoln Train Excursion', 'description': 'A 60-minute round trip in restored vintage coaches from the Lincoln depot through the woods along the Pemigewasset River, late May to late October.', 'provider': {'@id': OP}, 'touristType': 'Families'})
g.append({'@type': 'TouristTrip', '@id': PU + '#rail-bikes', 'name': 'Lincoln Rail Bikes', 'description': 'Four-seat electric rail bikes on a nearly 10-mile, two-hour round trip from Lincoln along the river and over trestle bridges. Riders 48 inches and taller.', 'provider': {'@id': OP}, 'touristType': 'Families with older children'})
assert not any(x.get('@type') == 'Event' for x in g)
ldj = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- css / js ----------
css = amx_css.replace('</style>',
 '.rtt-post.rtt-post.amx-page .amx-tbl td:last-child{white-space:normal;min-width:180px}'
 '.amx-share.gsx-share{grid-template-columns:1fr!important}'
 '.rtt-post.rtt-post.amx-page .amx-ph img{width:100%;height:auto}'
 '.rtt-post.rtt-post.amx-page .gsx-board>li>b{min-width:64px}.rtt-post.rtt-post.amx-page .gsx-line svg text{font-size:16px}.rtt-post.rtt-post.amx-page .gsx-line svg{max-width:560px;margin:0 auto;display:block}'
 '</style>')
js = amx_js
js = re.sub(r'NAMES=\{[^}]*\}', lambda m: 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), js, count=1)
old_ut = 'var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"'
assert old_ut in js
js = js.replace(old_ut, 'var U="%s",T="Granite State Railway (Hobo Railroad), Lincoln NH: Santa Express classes, North Pole shows and rail bikes"' % PU)
for a_, b_ in [('museum:"arkansas-missouri"', 'museum:"granite-state-railway"'), ('item_id:"arkansas-missouri"', 'item_id:"granite-state-railway"'),
               ('city:"Springdale"', 'city:"Lincoln"'), ('b.set("city","Springdale")', 'b.set("city","Lincoln")'),
               ('state:"Arkansas"', 'state:"New Hampshire"'), ('b.set("state","Arkansas")', 'b.set("state","New Hampshire")'),
               ('b.set("gate_version","amx-1")', 'b.set("gate_version","gsr-lincoln-amx-1")'),
               ('b.set("ride_id","ar-springdale")', 'b.set("ride_id","nh-lincoln-day")'), ('ride:"ar-springdale"', 'ride:"nh-lincoln-day"'),
               ('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","Granite State Railway")'), ('b.set("town","Springdale")', 'b.set("town","Lincoln")'),
               ('"Pick at least one trip."', '"Choose at least one season."'), ('"The trips, cars and fares for the A&M train: "', '"Lincoln Christmas trains, classes and depot tips: "'),
               ('if(window.__amx)return;window.__amx=1;', 'if(window.__gsr)return;window.__gsr=1;')]:
    assert a_ in js, a_
    js = js.replace(a_, b_)
for bad in ('arkansas', 'Arkansas', 'Springdale', 'A&M', 'ar-springdale', '"amx-1"'):
    assert bad not in js, bad

body = (top +
 '<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">' + toc + xmas + classes + story + line + rides + year + kids + before + near + share
 + '</div>\n<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail rtt-mp-adult">' + more + claim + src + faq + route + ldj + '</div>'
 + amx_font + css + js + '\n' + rep_css + '\n<!-- rtt-crosslinks -->\n' + xl_style + xl + '\n')
assert body.count('<details id="faq-') == nf
txt = re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>', '', body)
for bad in ('—', '–', '&mdash;', '&ndash;', 'agical', 'rtt-s1', 'rtt-mp-rally', 'amazon.com', 'Buy on', 'coloring-pages'):
    assert bad not in txt, bad
vis = re.sub(r'<[^>]+>', '', txt.replace('<!--', ''))
assert '!' not in vis, re.findall(r'.{30}!.{10}', vis)
open(W + 'body.html', 'w').write(body)
print('ok', len(body), 'faq', nf)
