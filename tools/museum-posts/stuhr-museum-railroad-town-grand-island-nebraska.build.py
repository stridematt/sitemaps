# Stuhr Museum Railroad Town: Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Not Museum Verified, no kids mode, no custom coloring book: flip book, Bring Rally along, Amazon card and the
# generic coloring pages box are dropped. Kept: crumb, meta, badges, highlights, glance, contact, socials, actions,
# passport row, don't miss, only here, nearby, more for train families, claim box, sources (extended), cross-links.
import json, re, html as H
SLUG = 'stuhr-museum-railroad-town-grand-island-nebraska'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
O = open(W + 'orig.html').read()
AM = open('/tmp/am_repair.html').read()

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]
def one(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:80]); return s.replace(old, new)

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
al = lambda k, label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'
SITE = 'https://stuhrmuseum.org/'
UP = SITE + 'wp-content/uploads/'
def photo(path, w, h, alt, cap):
    return (f'<figure class="amx-ph"><img src="{UP}{path}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: Stuhr Museum</span></figcaption></figure>')
NPE_PAGE = '/christmas-train-rides/nebraska/north-pole-express-grand-island'
CPP = SITE + 'visit/calendar/christmas-past-and-present/'

# ---------- pieces kept from the original ----------
badges = between(O, '<p class="rtt-mu-badges">', '</p>')
hl = between(O, '<ul class="rtt-mp-hl"', '</ul>')
glance = between(O, '<div class="rtt-route-facts rtt-mp-glance">', '</dl>')
contact = between(O, '<div class="rtt-mp-contact" id="contact">', '</div></div></div>')[:-len('</div></div>')]
prow = between(O, '<p class="rtt-mp-row">', '</span></span></p>')
dm = between(O, '<div class="rtt-mp-dm">', '</ol></div>')
only = between(O, '<aside class="rtt-mp-unique rtt-rv"', '</aside>')
more = between(O, '<div class="rtt-route-more">', '</ul></div>')
claim = between(O, '<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">', '</p></div>')
near = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
XL = O[O.index('<!-- rtt-crosslinks -->'):]

badges = one(badges, 'Open daily March to October; Tuesday to Sunday November to February',
             'Christmas Past &amp; Present December 11 and 12; winter hours Tuesday to Sunday')
glance = re.sub(r'(<dt>Admission</dt><dd>)[^<]*(</dd>)', r'\1Winter (November to February): adults $14, seniors 55+ $13, ages 5 to 15 $12, 4 and under free. March to October: $18, $15 and $12. Members free\2', glance)
glance = re.sub(r'(<dt>Seasonal events</dt><dd>)[^<]*(</dd>)', r'\1North Pole Express (November), Christmas Past &amp; Present (first two December weekends), Fantasy of Trees, the Glaciarium skating rink, Toddler Tuesdays, Summer Adventures, Homeschool Days\2', glance)
glance = re.sub(r'(<dt>Accessibility</dt><dd>)[^<]*(</dd>)', r'\1The Stuhr Building and Gus Fonner Memorial Rotunda are accessible; many 19th-century Railroad Town buildings are not. Wheelchairs are lent first come, first served. Call (308) 385-5316 to plan a route.\2', glance)
assert '$14' in glance and 'Gus Fonner' in glance
# nearby: the Railside Green Arboretum entry is the Jim Kluck Memorial arboretum in Schuyler, not Grand Island
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
near = one(near, '<span>Grand Island, NE &middot; about 76 mi</span>', '<span>Schuyler, NE &middot; about 76 mi</span>')
intro_old = near[near.index('<p>'):near.index('</p>') + 4]
near = one(near, intro_old, '<p>No other rail stop sits inside Grand Island, so a train-themed day out from here means a drive. The <a href="/museums/nebraska-prairie-museum-holdrege">Nebraska Prairie Museum</a> in Holdrege is the closest, about 63 miles southwest. East along the Platte, Schuyler has the <a href="/museums/jim-kluck-memorial-railside-green-arboretum-schuyler-nebraska">Railside Green Arboretum</a> and its historic railroad exhibits, about 76 miles off, and Fremont is about 102 miles. Go west about 127 miles on I-80 and North Platte has the <a href="/museums/cody-park-railroad-museum-north-platte-nebraska">Cody Park Railroad Museum</a> and the Union Pacific depot exhibits. <a href="/museums/train-museums-nebraska">Every Nebraska train museum</a> is on one map.</p>')
assert 'href="/museums/cody-park-railroad-museum-north-platte-nebraska"' in O, 'check cody slug'

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 13 min read', pre)
assert 'December 8, 2026' in pre
lede = ('<p class="rtt-post__lede">Railroad Town at Stuhr Museum is an 1890s prairie railroad town that never existed as one place: its bank, newspaper office, '
        'shops and homes were gathered from across Nebraska onto a 200-acre campus in Grand Island. On December 11 and 12 it opens after dark for Christmas Past &amp; Present, '
        'lantern-lit, with Father Christmas in the Town Hall.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="sth-xmas-h"><h2 id="sth-xmas-h">Lantern nights on Front Street</h2>
<p>Stuhr runs its holidays like a town would: a children&rsquo;s train program in November, two weekends of evening open house in December, a hall full of decorated trees and, once school lets out, an outdoor skating rink. The first weekend of Christmas Past &amp; Present (December 4 and 5) and both North Pole Express dates are behind us for 2026. This is what is still ahead, checked against the museum&rsquo;s pages on December 8, 2026.</p>
{photo("2022/08/IMG_2564-1024x683.jpg", 1024, 683, "Families in winter coats gathered around a small Christmas tree with candles on a porch at night during Christmas Past and Present", "A candlelit tree on a Railroad Town porch during Christmas Past &amp; Present.")}
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>2</b><span>nights left</span></div><div class="amx-trip__b"><h3>Christmas Past &amp; Present</h3><p class="amx-trip__k">Friday, December 11 and Saturday, December 12, 2026, 6 to 9 pm</p><p>The signature event, held the first two weekends of December. Lanterns mark the way through the dark grounds. In Railroad Town the 1890s homes wear wreaths, holly and red bows, and the shops are busy with last-minute orders: the blacksmith hammering, the tinsmith turning out &ldquo;tinsicles&rdquo; you can make yourself for $1, the planing mill selling little wooden train cars to build on the spot or take home as a kit for $5 each, and shoppers crowding the Mercantile. Father Christmas sits in the Town Hall. Past the town, the log cabin shows an 1860s Christmas and the Cleary Farm one from after 1900.</p><p>The &ldquo;present&rdquo; half is in the Leo B. Stuhr Building: the Fantasy of Trees, carols, cocoa, cookies, shopping and Santa listening to wishes. Admission is $15 a person from age 6, paid at the gate (there are no advance tickets), and members get in free.</p><div class="amx-trip__act">{ext(CPP, "Christmas Past &amp; Present details", "amx-btn amx-btn--go")}{al("cpp-2027", "Tell me the 2027 dates")}</div></div></li>
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>38</b><span>days on view</span></div><div class="amx-trip__b"><h3>Fantasy of Trees</h3><p class="amx-trip__k">November 27, 2026 to January 3, 2027, in the Stuhr Building</p><p>Grand Island businesses, clubs and families each decorate an artificial tree, up to eight feet tall, and together they make the biggest Christmas tree display in town. Judges hand out awards for the most traditional, most creative, best use of recycled materials and the tree that best represents its group. Visitors pick the People&rsquo;s Choice winner, and voting stays open through Sunday, December 20. Kids enjoy hunting for a favorite and casting the vote. It is on view during regular museum hours.</p><div class="amx-trip__act">{ext(SITE + "visit/current-exhibits/fantasy-of-trees/", "Fantasy of Trees", "amx-btn")}</div></div></li>
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>13</b><span>skating days</span></div><div class="amx-trip__b"><h3>The Glaciarium skating rink</h3><p class="amx-trip__k">December 18, 2026 to January 3, 2027, noon to 4 pm; closed Mondays, Christmas Day and New Year&rsquo;s Day</p><p>An outdoor rink on synthetic ice, named after the first artificial rink, opened in London in 1841. Skating alone costs $5 and needs no museum ticket; it is free with paid admission and free for members. Rental skates are included but sizes run out, so bring an extra pair of long socks (socks are required), and helmets rent for $2 or bring a bike helmet. Every skater needs a signed release form, and a parent signs for anyone under 18. The plastic ice grips more than real ice, so expect a few wobbly laps.</p><div class="amx-trip__act">{ext(SITE + "visit/ice-skating/", "Glaciarium hours and release form", "amx-btn")}</div></div></li>
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>75</b><span>minutes, ages 4 to 11</span></div><div class="amx-trip__b"><h3>North Pole Express (sold out for 2026)</h3><p class="amx-trip__k">Ran Saturdays, November 21 and 28, 2026, at 9 am, 11 am and 1 pm</p><p>The closest Stuhr comes to a train ride. Children 4 to 11 hear <em>The Polar Express</em> story inside a real passenger car that stays parked, with dancing, singing and hot chocolate, then move to the baggage car to help Santa build wooden train cars they keep. Each session runs about 1 hour 15 minutes. Only children hold tickets ($40, or $30 for members); grown-ups can drop off or sit in a section kept for adults. Every 2026 session sold out after sales opened October 5 at 9 am, and the museum says registration opens on the first Monday in October each year. A waitlist form is on the ticket page, and a ticket can be passed to another eligible child by calling the museum.</p><div class="amx-trip__act"><a class="amx-btn amx-btn--go" href="{NPE_PAGE}">Our North Pole Express guide</a>{ext(SITE + "north-pole-express-tickets/", "Ticket page and waitlist", "amx-btn")}{al("north-pole-2027", "Alert me for 2027")}</div></div></li>
</ol>
<h3 class="amx-h3">Holiday hours to know</h3>
<p>Winter hours are Tuesday to Sunday, 10 am to 4 pm, closed Mondays. The museum closes at 3 pm on Christmas Eve and New Year&rsquo;s Eve and is closed all day on Christmas Day and New Year&rsquo;s Day. The evening event runs on its own 6 to 9 pm schedule.</p>
{photo("2022/09/CPP-train-2021.jpg", 2048, 1365, "A costumed craftsman at a workbench helping teenagers and adults assemble small wooden toy train cars in the planing mill", "Building toy train cars at the planing mill during Christmas Past &amp; Present.")}
<p class="amx-note">Dates, times and prices from the museum&rsquo;s Christmas Past &amp; Present, Fantasy of Trees, Glaciarium, North Pole Express and Hours pages, read December 8, 2026. Weather changes go up on the Glaciarium page and the museum&rsquo;s social accounts.</p></section>
'''

# ---------- 2. History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="sth-story-h"><h2 id="sth-story-h">A town gathered, not founded</h2>
<p>The museum says it plainly: Railroad Town is not a real historic town. It is a careful collection of original buildings, plus a few newer ones built to fill gaps, arranged to look like the kind of community that sprang up beside the tracks across the plains in the late 1800s. The sign on the town page reads 1896. What makes it work is that the buildings are real and so is the work inside them.</p>
<p>The story starts with a farm family. Peter Stuhr, from Holstein in Germany, was one of the 32 German immigrants and five Americans who became the first permanent settlers of Hall County in July 1857, farming about half a mile east of today&rsquo;s Grand Island in Section 14 of Washington Township. His son Leo graduated from Grand Island High School in 1897 and from the University of Nebraska in 1901 with a chemistry major, worked as a chemist at the American Crystal Sugar beet factory in Grand Island, came home in 1908 to run the family farms, served in the Nebraska House in 1917 and 1918, became the state&rsquo;s first Secretary of Agriculture in 1918 and in 1930 joined President Hoover&rsquo;s Federal Farm Board.</p>
<ul class="amx-cal" role="list">
<li><b>1857</b><span>July: Peter Stuhr is among the first permanent settlers of Hall County.</span></li>
<li><b>1960</b><span>Leo Stuhr, a founder of the Hall County Historical Society, offers $25,000 and 35 acres for a county museum if the public raises $75,000 and voters approve a mill levy to keep it running. Both happen.</span></li>
<li><b>1961</b><span>The county board creates a museum board with Stuhr as president. He dies that year and leaves half a million dollars in cash and property to the project.</span></li>
<li><b>1962</b><span>May: a temporary museum opens downtown at Second and Wheeler Streets with donated objects. Architect Edward Durell Stone is hired to design the permanent building.</span></li>
<li><b>Site move</b><span>The plan to build on the old Stuhr farm is dropped when a meat-packing plant is announced nearby. The county buys land at Highways 34 and 281; part becomes Hall County Park and 200 acres become the museum.</span></li>
<li><b>2026</b><span>Railroad Town adds guided maker experiences and a mock 1896 presidential election, and the town&rsquo;s newspaper office prints a 10-cent weekly with real stories from 1896.</span></li></ul>
<p>Stone&rsquo;s credits include the Museum of Science at Rockefeller Center, the John F. Kennedy Center for the Performing Arts in Washington and the United States Embassy in New Delhi. His Grand Island building, the Leo B. Stuhr Building, is nicknamed the &ldquo;Gem of the Prairie&rdquo;, and the museum calls it one of the most important pieces of architecture between Lincoln and Denver.</p>
<p>Today Stuhr Museum of the Prairie Pioneer describes itself as a humanities organization with one mission: to share the collective human experience of community building along the Platte River Valley. Railroad Town is where that idea is easiest to see, because the living historians talk about how a whole town had to work together to get through a prairie year. Groups like the Railroad Town Sewing Society and a strong volunteer corps keep that spirit going off stage.</p></section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')

roster = [('Main street business', 'The places a town needed first', 'A bank, a post office, a general store (the General Mercantile Emporium sells souvenirs), the Silver Dollar Cafe, the Town Hall and a newspaper office.'),
          ('The newspaper', 'Platte Valley Independent', 'Based on a real paper that began in North Platte in 1869 and moved to Grand Island in 1870, the roots of today&rsquo;s Grand Island Independent. In season you can buy the weekly for 10 cents.'),
          ('Homes', 'Two famous front doors', 'Historic houses you can walk into, among them the boyhood home of Leo B. Stuhr and the birthplace of the actor Henry Fonda.'),
          ('Trades', 'Work you can watch', 'Blacksmithing, tinsmithing, woodworking and millinery, demonstrated by costumed living historians, plus household jobs such as laundry day.'),
          ('Beyond the town', 'Older and newer stories', 'The 1860s Log Cabin Road Ranche, the Pawnee Earth Lodge, Immanuel Evangelical Lutheran Church, the rural farm and the Cleary Farm (exteriors on ordinary days), reached on the walking trail through the Hornady Family Arbor.'),
          ('Indoors', 'For cold or rainy hours', 'The Stuhr Building with its gift shop, permanent history exhibits and rotating art; the wagon-wheel-shaped Gus Fonner Memorial Rotunda with the collection of Gus Fonner (1873 to 1959), The Arrow Maker sculpture, a Bartenbach Opera House exhibit and Jock, a life-size wooden horse. Touring shows rotate through the Stuhr Building; summer 2026 brought A Life in the Wild, wildlife photographs by Thomas D. Mangelsen (June 20 to September 7).')]
town = ('<section class="rtt-mp-sec amx" id="museum" aria-labelledby="sth-town-h"><h2 id="sth-town-h">What stands on Front Street</h2>'
        '<p>The museum does not publish a building-by-building map online, so this is the town as its own pages describe it. Wooden boardwalks link everything, and no cars are allowed inside the town; a parking lot sits right beside it.</p>'
        + photo("2026/04/Railroad-Town-Front-Street.jpg", 1773, 1182, "Railroad Town's Front Street on a sunny day: a row of false-front shops including the Mercantile, with a wide lawn and bare trees", "Front Street, with the Mercantile in the middle of the row.")
        + '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{a}</b><span>{b}</span></dt><dd>{c}</dd></div>' for a, b, c in roster) + '</dl>'
        + '<p>Railroad Town is fully staffed every day from May 1 through mid-September. The rest of the year you can still walk the streets and see the outsides at your own pace, but the buildings open only for special programs such as Christmas Past &amp; Present. The museum suggests about two hours for the town in spring and summer and about 30 minutes in fall and winter. The Farm Machinery &amp; Antique Auto Collection, with its huge steam tractors, is closed for the winter.</p>'
        + photo("2026/04/Dani-woodstove-scaled.jpg", 2560, 1707, "A living historian in an 1890s striped dress and apron cooking at a black iron wood stove in a Railroad Town kitchen", "Cooking on a wood stove the 1890s way.")
        + '</section>\n')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss at Stuhr Museum">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
ways = f'''<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="sth-ways-h"><h2 id="sth-ways-h">Four ways in this winter</h2>
<p>You do not need to book a regular visit: buy admission at the gate and go. The museum says most people stay at least four hours. Online tickets are also sold through its ticket link at the top of stuhrmuseum.org.</p>
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>4</b><span>hours, typical visit</span></div><div class="amx-trip__b"><h3>A regular day visit</h3><p class="amx-trip__k">November to February: Tuesday to Sunday, 10 am to 4 pm</p><p>The Stuhr Building (plan about an hour), the Rotunda (about 40 minutes), a self-paced walk through Railroad Town and the grounds, and a meal at the Prairie Caf&eacute; inside the Stuhr Building, which serves breakfast, coffee, sandwiches, soups and salads during museum hours. Through January 3 the Fantasy of Trees is part of it, and from December 18 your ticket also covers the Glaciarium.</p></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>6</b><span>pm start</span></div><div class="amx-trip__b"><h3>Christmas Past &amp; Present night</h3><p class="amx-trip__k">December 11 and 12, 6 to 9 pm, pay at the gate</p><p>The one time this winter the town&rsquo;s buildings are open, lit and full of people. Arrive early in the evening if you have small children, while they still have energy for the walk.</p></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>$5</b><span>skate only</span></div><div class="amx-trip__b"><h3>Just skating</h3><p class="amx-trip__k">December 18 to January 3, noon to 4 pm</p><p>Tell the gate you are there for the Glaciarium and you pay only the skating fee.</p></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>10</b><span>or more for group rates</span></div><div class="amx-trip__b"><h3>Groups, field trips and research</h3><p class="amx-trip__k">Book ahead</p><p>Groups of 10 or more get group rates with a reservation (events@stuhrmuseum.org). Schools choose structured classes or self-guided visits, in the school year or summer, or a virtual field trip (education@stuhrmuseum.org). The library and archives in the Edgar and Frances Reynolds Research Center are open by appointment Monday to Friday, 9 am to 4 pm, with Saturdays by appointment only; book at least 72 hours ahead at research@stuhrmuseum.org.</p></div></li>
</ol></section>
'''

fares = '''<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="sth-fare-h"><h2 id="sth-fare-h">Gate prices in two seasons</h2>
<p>Children 4 and under get in free on daily admission. Stuhr Museum members get in free every day; memberships start at $70 for one person and $100 for a family.</p>
<div class="amx-tbl"><table><caption class="rtt-sr">Stuhr Museum admission and holiday event prices as posted December 8, 2026</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Adults</th><th scope="col">Seniors 55+</th><th scope="col">Ages 5 to 15</th><th scope="col">Notes</th></tr></thead><tbody>
<tr><th scope="row">Winter daily admission</th><td>$14</td><td>$13</td><td>$12</td><td>November to February</td></tr>
<tr><th scope="row">Regular daily admission</th><td>$18</td><td>$15</td><td>$12</td><td>March to October</td></tr>
<tr><th scope="row">Christmas Past &amp; Present</th><td>$15</td><td>$15</td><td>$15</td><td>From age 6; pay at the gate, members free</td></tr>
<tr><th scope="row">Glaciarium, skating only</th><td>$5</td><td>$5</td><td>$5</td><td>Free with paid admission; helmet rental $2</td></tr>
<tr><th scope="row">North Pole Express</th><td>None</td><td>None</td><td>$40</td><td>Children 4 to 11 only; members $30; adults stay free</td></tr>
</tbody></table></div>
<p>Savings: veterans and AAA members take $1 off daily admission. Families on SNAP or WIC pay $3 a person (ages 5 and up) with their card and a photo ID, through Museums for All, during regular hours but not at special events. Active-duty military families get in free from Armed Forces Day to Labor Day as a Blue Star Museum, and Hastings Museum members get in free (the reciprocity works both ways).</p>
<p class="amx-note">Prices from the museum&rsquo;s Hours and Admission, Christmas Past &amp; Present, Glaciarium and North Pole Express pages, December 8, 2026. The museum notes that special event prices can differ from daily admission.</p></section>
'''

ycal = [('November', 'North Pole Express on two Saturdays; registration opens the first Monday in October'),
        ('First two December weekends', 'Christmas Past &amp; Present, 6 to 9 pm'),
        ('Late November to early January', 'Fantasy of Trees in the Stuhr Building'),
        ('Winter break', 'The Glaciarium outdoor rink'),
        ('Winter Saturdays', 'Stuhr-pendous Saturdays programs, and the Winter Learning Institute workshops for adults and teens 15 and up, from wood stove cooking to tin crafts'),
        ('May 1 to mid-September', 'Railroad Town fully open and staffed; Memorial Day programs, Toddler Tuesdays and Homeschool Days through the year'),
        ('June and July', 'Summer Adventures classes for kids; registration opens in March'),
        ('July 4', 'Independence Day for the whole family'),
        ('Late summer', 'Back to School in Railroad Town'),
        ('Fall', 'Fall Festival: the Railroad Town Agricultural Fair, the Nebraska State Hand Cornhusking Contest and a tractor show'),
        ('October', 'All Hallows&rsquo; Eve, with a Treat Trail and a haunted Railroad Town')]
opts = [('north-pole-2027', 'North Pole Express 2027', True), ('cpp-2027', 'Christmas Past &amp; Present 2027', True), ('railroad-town', 'Railroad Town summer season', False), ('summer-adventures', 'Summer Adventures registration', False), ('all-hallows', 'All Hallows&rsquo; Eve', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="sth-year-h"><h2 id="sth-year-h">Stuhr&rsquo;s year and ticket alerts</h2>
<p>The museum is open all year, but the big family days are spread out, and the ones with limited places (North Pole Express above all) sell quickly. Here is the usual rhythm from the museum&rsquo;s signature events page.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
{photo("2022/09/Visitors-on-Main-Street-1024x683.jpg", 1024, 683, "A family of four walking down a gravel street past white clapboard buildings in Railroad Town on a summer day", "Summer in Railroad Town, when every building is staffed.")}
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="sth-alert-h"><h3 id="sth-alert-h">Hear first when Grand Island opens registration</h3><p>North Pole Express seats went in a hurry this year. Tick what you would sign up for and we will send a single email when the museum posts the dates.</p>
<fieldset><legend class="rtt-sr">Events to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This note comes from Rally Takes the Train, an independent family train guide, not from Stuhr Museum. Unsubscribe in one click. <a href="/privacy">Our email privacy page</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go ----------
kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="sth-kids-h"><h2 id="sth-kids-h">Which Stuhr day for which kid</h2>
<ul class="amx-age" role="list"><li><b>Under 4</b><span>A daytime visit: they get in free, and the Fantasy of Trees and the boardwalks are the right size for them. Toddler Tuesdays are made for this age. Bring a stroller or carrier, since the grounds are big.</span></li>
<li><b>4 to 11</b><span>North Pole Express, if you can win a seat in October, and Christmas Past &amp; Present, where building a $5 train car at the planing mill and making a tinsicle are the highlights.</span></li>
<li><b>School age</b><span>Summer Adventures classes, Homeschool Days and, for kids who want to be part of the town, the Living History Apprentice Program (scholarships exist).</span></li>
<li><b>Teens</b><span>The Glaciarium, the 1896 mock election in summer, and the Winter Learning Institute, which takes students from age 15.</span></li></ul>
{photo("2026/04/Back-to-School-24-1.jpg", 2048, 1536, "Children at old wooden school desks in a one-room schoolhouse while a parent takes a picture", "Back to School in Railroad Town.")}
<p>A game for the walk: give each child one thing to find on every street, like a hitching post, a stove pipe or a shop sign with a price on it, and let them ask a living historian what it was for. They are happy to answer.</p></section>
'''

MAP = 'https://www.google.com/maps/search/?api=1&amp;query=Stuhr%20Museum%2C%203133%20W%20US%20Hwy%2034%2C%20Grand%20Island%2C%20NE%2068801'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="sth-before-h"><h2 id="sth-before-h">Before you leave I-80 at Exit 312</h2>
<div class="amx-depots"><div><h3>Getting there and parking</h3><p>3133 W US Hwy 34, Grand Island, NE 68801, at the corner of US Highways 281 and 34, about five minutes north of I-80 Exit 312. Parking is free all over the grounds, with a big lot for RVs (no overnight parking) and a lot right beside Railroad Town. {ext(MAP, "Open in Maps")}</p>
<ul class="amx-dos" role="list"><li><b>Dress for outside.</b> Railroad Town, the trails and the Glaciarium are all outdoors on a windy prairie; on lantern nights bring hats and gloves.</li><li><b>Mind the closures.</b> Closed Mondays in winter, on Christmas Day and New Year&rsquo;s Day, and at 3 pm on Christmas Eve and New Year&rsquo;s Eve.</li><li><b>Accessibility.</b> The Stuhr Building and the Rotunda are accessible; many 19th-century buildings in town are not. Wheelchairs are lent first come, first served, and visitor staff will suggest the best route if you call ahead.</li><li><b>Food.</b> The Prairie Caf&eacute; is open during museum hours; on summer days carry water for the walk.</li><li><b>Fridays.</b> From March through August the museum stays open to 8 pm on Fridays, a cooler time for the town in summer.</li></ul></div>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Hours and prices as the museum posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}</div></section>
'''

support = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="sth-people-h"><h2 id="sth-people-h">The people who keep the town lived in</h2>
<p>Living historians, educators and research staff run Railroad Town and the wider campus, and the Stuhr Museum Foundation raises money for the work. Visitors help by buying a membership or admission, donating, shopping the online store, booking a field trip, signing kids up for programs or volunteering; the museum relies on volunteers in the town, in research and at events. Local businesses and groups also sponsor the holiday traditions and decorate the trees.</p>
<div class="amx-trip__act">{ext(SITE + "donate/", "Donate", "amx-btn")}{ext(SITE + "membership-2-2/", "Membership", "amx-btn")}{ext(SITE + "join/volunteer/", "Volunteer", "amx-btn")}</div></section>
'''

share = '''<aside class="amx amx-share" aria-labelledby="sth-share-h" data-ke-skip><img src="https://stuhrmuseum.org/wp-content/uploads/2026/04/Railroad-Town-Front-Street-1024x683.jpg" alt="" width="1024" height="683" loading="lazy" decoding="async"><div><h2 id="sth-share-h">Rounding up the cousins for a lantern night?</h2><p>Send them the dates, gate prices and holiday hours in a single link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

# sources: keep the original list (official site and socials) and add the pages read today
osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
srcs = [(CPP, 'Christmas Past &amp; Present 2026'), (SITE + 'north-pole-express-tickets/', 'North Pole Express tickets'), (SITE + 'visit/current-exhibits/fantasy-of-trees/', 'Fantasy of Trees'),
        (SITE + 'visit/ice-skating/', 'Glaciarium at Stuhr Museum'), (SITE + 'visit/hours-and-admission/', 'Hours and Admission'), (SITE + 'explore/railroad-town/', 'Railroad Town'),
        (SITE + 'our-story/', 'Our Story'), (SITE + 'visit/calendar/programs-events/', 'Signature Programs &amp; Events'), (SITE + 'visit/accessibility/', 'Accessibility'), (SITE + 'visit/food/', 'Food')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis) + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">Stuhr Museum: {t}{NT}</a></li>' for h, t in srcs)
       + '</ul><p>Dates, prices, hours and history come from Stuhr Museum&rsquo;s own website and social pages, read December 8, 2026, with some background first gathered from Wikipedia. Photos are the museum&rsquo;s own, from stuhrmuseum.org.</p></details>')

FAQ = [
 ("Does Stuhr Museum do anything for Christmas?", "Yes, several things. Christmas Past &amp; Present is an evening open house on the first two weekends of December; in 2026 the last nights are Friday December 11 and Saturday December 12, 6 to 9 pm. The Fantasy of Trees fills the Stuhr Building from November 27, 2026 to January 3, 2027, the Glaciarium rink opens December 18, and the North Pole Express for children ran on November 21 and 28."),
 ("How much is Christmas Past &amp; Present at Stuhr Museum?", "$15 a person for ages 6 and up, paid at the gate. There are no advance tickets, and Stuhr Museum members get in free."),
 ("What is the North Pole Express at Stuhr Museum?", "A program for children 4 to 11 in a real passenger car that stays parked: <em>The Polar Express</em> story, songs, dancing and hot chocolate, then building a wooden train car with Santa in the baggage car to take home. Sessions last about 1 hour 15 minutes. Tickets were $40, or $30 for members, and every 2026 session sold out; registration opens on the first Monday in October."),
 ("What is Railroad Town in Grand Island?", "The living history village at Stuhr Museum of the Prairie Pioneer, set in 1896. It is not a real town that grew on its own; the museum gathered original buildings, including a bank, post office, general store, newspaper office and homes such as Leo B. Stuhr&rsquo;s boyhood home and Henry Fonda&rsquo;s birthplace, and staffs them with costumed living historians who show the trades of a prairie railroad town."),
 ("When is Railroad Town open?", "Fully open with living historians every day from May 1 through mid-September. The rest of the year you can walk through and see the outsides of the buildings during museum hours, and the buildings open for special programs such as Christmas Past &amp; Present."),
 ("What are the Stuhr Museum hours?", "From November through February, Tuesday to Sunday, 10 am to 4 pm, closed Mondays. From March through October, every day 9 am to 4 pm, with Fridays open to 8 pm from March through August. It closes on New Year&rsquo;s Day, Easter, July 5, Thanksgiving and Christmas Day, and at 3 pm the day before Thanksgiving, on Christmas Eve and on New Year&rsquo;s Eve."),
 ("How much are Stuhr Museum tickets?", "Winter admission (November to February) is $14 for adults, $13 for seniors 55 and up and $12 for ages 5 to 15. From March to October it is $18, $15 and $12. Children 4 and under are free, and members get in free. Veterans and AAA members save $1, and SNAP or WIC families pay $3 a person through Museums for All."),
 ("Can you ride a train at Stuhr Museum?", "No. There are no train rides at Railroad Town. The closest thing is the North Pole Express in November, which takes place in a real passenger car that does not move. For moving Santa trains, see our list of <a href=\"/blog/christmas-train-ride-nebraska\">Christmas train rides in Nebraska</a>."),
 ("Is Stuhr Museum good for toddlers?", "Yes. Children 4 and under get in free, Toddler Tuesdays are planned for them, and little ones like the boardwalks, the decorated trees and peeking into old homes. The grounds are large and outdoors, so bring a stroller or carrier."),
 ("How long should I spend at Stuhr Museum?", "The museum says most visitors spend at least four hours. It suggests about an hour in the Stuhr Building, 40 minutes in the Rotunda, 45 minutes for the grounds, and two hours for Railroad Town in spring and summer (about 30 minutes in fall and winter)."),
 ("Is the Glaciarium real ice?", "No, it is synthetic ice, which grips a little more than real ice. The 2026 to 2027 season runs December 18 to January 3, noon to 4 pm, closed Mondays, Christmas Day and New Year&rsquo;s Day. Skating alone is $5 with skates included; it is free with paid admission and for members. Every skater needs a signed release form."),
 ("Is Stuhr Museum wheelchair accessible?", "The Stuhr Building and the Gus Fonner Memorial Rotunda are accessible, but many historic Railroad Town buildings are not, because they date from the 1800s. Wheelchairs are lent first come, first served. Call (308) 385-5316 and visitor staff will suggest the best places for your needs."),
 ("Is there food at Stuhr Museum?", "Yes, the Prairie Caf&eacute; inside the Leo B. Stuhr Building serves breakfast, coffee, sandwiches, soups, salads and drinks during museum hours. In summer, Railroad Town&rsquo;s Silver Dollar Cafe is another stop."),
 ("Who was Leo Stuhr?", "The son of Hall County pioneers, a chemist for the American Crystal Sugar Company, a Nebraska state representative, the state&rsquo;s first Secretary of Agriculture (1918) and a member of the Federal Farm Board from 1930. In 1960 he offered land and money for a county museum and left half a million dollars to it when he died in 1961."),
 ("Who designed the Stuhr Building?", "Edward Durell Stone, the architect of the Kennedy Center in Washington and the US Embassy in New Delhi. The building is known as the &ldquo;Gem of the Prairie&rdquo; and holds exhibits, the gift shop and the Prairie Caf&eacute;."),
 ("Does Stuhr Museum offer field trips and kids programs?", "Yes. Schools can choose structured classes or self-guided visits in the school year or summer, or a virtual field trip. Kids&rsquo; programs include Toddler Tuesdays, Homeschool Days, Summer Adventures (June and July, registration opens in March), the Living History Apprentice Program and scholarships. Contact education@stuhrmuseum.org."),
 ("Can I do research at Stuhr Museum?", "Yes. The library and archives are in the Edgar and Frances Reynolds Research Center, by appointment Monday to Friday from 9 am to 4 pm, with Saturdays by appointment only. Book at least 72 hours ahead at research@stuhrmuseum.org."),
 ("How do I contact Stuhr Museum?", "Call (308) 385-5316 or email info@stuhrmuseum.org. Use education@stuhrmuseum.org for schools, research@stuhrmuseum.org for the archives and events@stuhrmuseum.org for group rates. The address is 3133 W US Hwy 34, Grand Island, NE 68801. The museum&rsquo;s Facebook page also answers quick questions."),
 ("What train museums are near Stuhr Museum?", "The Nebraska Prairie Museum in Holdrege is about 63 miles away, the Railside Green Arboretum in Schuyler about 76 miles, the Nebraska Railroad Museum and the Fremont &amp; Elkhorn Valley Railroad in Fremont about 102 miles, and the Cody Park Railroad Museum and the Union Pacific depot exhibits in North Platte about 127 miles west on I-80."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">Stuhr Museum and Railroad Town: <em>{len(FAQ)} questions from families</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "Christmas at Stuhr"), ("story", "A town gathered, not founded"), ("museum", "What stands on Front Street"),
    ("trips", "Four ways in this winter"), ("cars", "Gate prices"), ("year", "The year and alerts"), ("kids", "Which day for which kid"),
    ("before", "Before you go"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
OP = {"@id": U + '#operator'}
trips = [
 {"@type": "ExhibitionEvent", "@id": U + '#cpp-2026', "name": "Christmas Past & Present at Stuhr Museum", "description": "Lantern-lit evening open house in Railroad Town and the Stuhr Building with 1890s Christmas traditions, Father Christmas, the Fantasy of Trees, music, treats and shopping.",
  "startDate": "2026-12-11T18:00:00-06:00", "endDate": "2026-12-12T21:00:00-06:00", "eventSchedule": {"@type": "Schedule", "byDay": ["https://schema.org/Friday", "https://schema.org/Saturday"], "startDate": "2026-12-11", "endDate": "2026-12-12", "startTime": "18:00", "endTime": "21:00", "scheduleTimezone": "America/Chicago"},
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode", "eventStatus": "https://schema.org/EventScheduled", "location": {"@id": U + '#museum'}, "organizer": OP,
  "image": [UP + "2022/08/IMG_2564-1024x683.jpg"], "offers": {"@type": "Offer", "price": 15, "priceCurrency": "USD", "url": CPP, "availability": "https://schema.org/InStock", "description": "Ages 6 and up, pay at the gate; members free"}},
 {"@type": "ExhibitionEvent", "@id": U + '#fantasy-of-trees', "name": "Fantasy of Trees", "description": "Annual display of Christmas trees decorated by area businesses and groups in the Leo B. Stuhr Building, with People's Choice voting through December 20.",
  "startDate": "2026-11-27", "endDate": "2027-01-03", "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode", "eventStatus": "https://schema.org/EventScheduled", "location": {"@id": U + '#museum'}, "organizer": OP},
 {"@type": "TouristTrip", "@id": U + '#trip-npe', "name": "North Pole Express", "description": "Polar Express story program for children 4 to 11 aboard a stationary passenger car, then building a wooden train car with Santa in the baggage car. About 1 hour 15 minutes; November 21 and 28, 2026, sold out.",
  "provider": OP, "touristType": "Children 4 to 11", "offers": {"@type": "AggregateOffer", "lowPrice": 30, "highPrice": 40, "priceCurrency": "USD", "url": SITE + "north-pole-express-tickets/", "availability": "https://schema.org/SoldOut"}}]
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        n['description'] = 'Railroad Town is the living history village at Stuhr Museum of the Prairie Pioneer in Grand Island, Nebraska: an 1896 prairie railroad town assembled from original buildings on a 200-acre campus, with costumed living historians, the Edward Durell Stone designed Leo B. Stuhr Building, Christmas Past & Present each December and the North Pole Express for children.'
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "10:00", "closes": "16:00", "validFrom": "2026-11-01", "validThrough": "2027-02-28"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Saturday", "Sunday"], "opens": "09:00", "closes": "16:00", "validFrom": "2027-03-01", "validThrough": "2027-10-31"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": "Friday", "opens": "09:00", "closes": "20:00", "validFrom": "2027-03-01", "validThrough": "2027-08-31"},
            {"@type": "OpeningHoursSpecification", "opens": "00:00", "closes": "00:00", "validFrom": "2026-12-25", "validThrough": "2026-12-25"},
            {"@type": "OpeningHoursSpecification", "opens": "00:00", "closes": "00:00", "validFrom": "2027-01-01", "validThrough": "2027-01-01"}]
        n['priceRange'] = '$12 to $18'
        n['telephone'] = '+1-308-385-5316'
        n['isAccessibleForFree'] = False
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("Winter admission (November to February)", "Adults $14, seniors 55+ $13, ages 5 to 15 $12, 4 and under free"),
            ("Regular admission (March to October)", "Adults $18, seniors 55+ $15, ages 5 to 15 $12, 4 and under free"),
            ("Christmas Past & Present 2026", "December 11 and 12, 6 to 9 pm; $15 ages 6 and up at the gate; members free"),
            ("Glaciarium 2026 to 2027", "December 18 to January 3, noon to 4 pm, closed Mondays and holidays; $5 skating only, free with admission"),
            ("Railroad Town season", "Fully staffed May 1 to mid-September; exteriors year-round"), ("Campus", "About 200 acres")]]
        n['image'] = [UP + "2026/04/Railroad-Town-Front-Street.jpg", UP + "2022/08/IMG_2564-1024x683.jpg"]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips if t['@type'] == 'TouristTrip']
        n['event'] = [{"@id": U + '#cpp-2026'}, {"@id": U + '#fantasy-of-trees'}]
    if n.get('@id') == U + '#operator':
        n['alternateName'] = ["Stuhr Museum of the Prairie Pioneer", "Stuhr Museum"]
        n['foundingDate'] = '1961'
        n['founder'] = {"@type": "Person", "name": "Leo B. Stuhr"}
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k", "#cars .amx-tbl"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "Stuhr Museum, Railroad Town Grand Island, Stuhr Museum tickets, Stuhr Museum hours, Christmas Past and Present, North Pole Express Grand Island, Fantasy of Trees, Glaciarium, Leo Stuhr, Grand Island Nebraska museum"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += trips
assert not any(n.get('@type') == 'Event' for n in ld['@graph'])
LDS = json.dumps(ld, ensure_ascii=False)
# nearby ItemList: Railside Green Arboretum is in Schuyler
LDS = re.sub(r'("name": "Railside Green Arboretum[^"]*"[^{}]*?"addressLocality": )"Grand Island"', r'\1"Schuyler"', LDS)
LD = '<script type="application/ld+json">' + LDS.replace('</', '<\\/') + '</script>'

# ---------- CSS / JS from A&M ----------
FONT = between(AM, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
CSS = between(AM, '<style id="amx-css">', '</style>')
REP = between(AM, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
JS = between(AM, '<script id="amx-js">', '</script>')
REP = '\n'.join(l for l in REP.split('\n') if not any(k in l for k in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'rtt-free', 'rtt-book')))
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
              'NAMES={"north-pole-2027":"North Pole Express 2027","cpp-2027":"Christmas Past & Present 2027","railroad-town":"Railroad Town summer season","summer-adventures":"Summer Adventures registration","all-hallows":"All Hallows\' Eve"}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Stuhr Museum Railroad Town: Christmas nights, hours and gate prices in Grand Island"'),
             ('"arkansas-missouri"', '"stuhr-museum"'), ('"amx-1"', '"amx-stuhr-1"'), ('"ar-springdale"', '"ne-grand-island"'),
             ('"Arkansas & Missouri Railroad"', '"Stuhr Museum Railroad Town"'), ('"Springdale"', '"Grand Island"'), ('"Arkansas"', '"Nebraska"'),
             ('"Pick at least one trip."', '"Tick at least one event."'),
             ('"The trips, cars and fares for the A&M train: "', '"Christmas nights, hours and gate prices at Stuhr Museum Railroad Town: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-sth">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
#people .amx-trip__act,.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + town + dm2 + ways + fares + year + kids + before + support + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-nebraska"><span aria-hidden="true">&larr;</span> All train museums in Nebraska</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com/dp', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
open(W + 'body.html', 'w').write(NEW)
print(len(NEW))
