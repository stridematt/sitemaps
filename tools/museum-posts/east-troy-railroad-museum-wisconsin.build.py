# East Troy Railroad Museum, Dec 8 2026 (agent 3 run 5): A&M (amx) design, RULE ZERO + RULE ONE.
# Original had no kids mode, no Museum Verified block. Kept: crumb, badges, highlights, passport (rtt-mu-pass) + share row,
# glance/contact panel, nearby, more links, claim box, sources, crosslinks, every true fact.
# Removed: flip book (rtt-s1), Bring Rally along section, coloring box, Amazon card.
import json, re, html as H, os
D = os.path.dirname(os.path.abspath(__file__))
R = lambda f: open(os.path.join(D, f)).read()
ORIG = R('orig.html')
SLUG = 'east-troy-railroad-museum-wisconsin'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
ET = 'https://www.easttroyrr.org'
IMG = ET + '/uploads/3/0/9/2/30927825/'
BG = IMG + 'background-images/'
DAY = 'https://www.etix.com/ticket/e/1061269/2026-daytime-christmas-trains-east-troy-east-troy-electric-railroad'
EVE = 'https://www.etix.com/ticket/e/1054381/2026-santas-special-evening-train-east-troy-east-troy-electric-railroad'
RIDE = '/christmas-train-rides/wisconsin/christmas-trains-east-troy'
EVPAGE = '/christmas-events/daytime-christmas-trains-at-east-troy-railroad-museum-wi'
bk = lambda u, label, k, cls='amx-btn amx-btn--go': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener" data-amx-book="{k}">{label}{SR}</a>'
al = lambda k, label='Email me when 2027 dates open', cls='amx-btn': f'<button type="button" class="{cls}" data-amx-alert="{k}">{label}</button>'
ext = lambda u, t, cls='amx-link': f'<a class="{cls}" href="{u}" target="_blank" rel="noopener">{t}{SR}</a>'
def fig(src, w, hh, alt, cap):
    return f'<figure class="amx-ph"><img src="{src}" alt="{alt}" width="{w}" height="{hh}" loading="lazy" decoding="async"><figcaption>{cap} <span>Photo: East Troy Railroad Museum.</span></figcaption></figure>'
def xtrip(n, unit, h, k, body, act, cls='amx-trip'):
    return f'<li class="{cls}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{h}</h3><p class="amx-trip__k">{k}</p>{body}<div class="amx-trip__act">{act}</div></div></li>'

# ---------------------------------------------------------------- head
crumb = re.search(r'<nav class="rtt-mp-crumb"[\s\S]*?</nav>', ORIG).group(0)
badges = re.search(r'<p class="rtt-mu-badges">[\s\S]*?</p>', ORIG).group(0)
OLDST = '<span class="rtt-mu-tag rtt-mp-status">Regular trains April to August; Harvest Fest, Halloween and Christmas trains in fall and winter</span>'
assert OLDST in badges
badges = badges.replace(OLDST, '<span class="rtt-mu-tag rtt-mp-status">Christmas Trains through December 20, 2026; summer trolleys from April</span>')
hl = re.search(r'<ul class="rtt-mp-hl" role="list">[\s\S]*?</ul>', ORIG).group(0)
assert '<li>Depot on the National Register</li>' in hl
hl = hl.replace('<li>Depot on the National Register</li>', '<li>National Register historic district, listed 2026</li>')
row = re.search(r'<p class="rtt-mp-row">[\s\S]*?</p>\n</div>', ORIG).group(0)[:-len('\n</div>')]
assert 'rtt-mu-pass' in row
head = (f'<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="WI">\n' + crumb
 + '<p class="rtt-post__meta"><span>East Troy, Wisconsin &middot; Updated December 8, 2026 &middot; 14 min read</span></p>'
 + badges
 + '<p class="rtt-post__lede">In 1939 the people of East Troy voted 321 to 11 to buy the last seven miles of their interurban line rather than lose it, and volunteers still run it under 600-volt wire: summer trolleys to The Elegant Farmer and Lower Phantom Lake, and in December, heated cars to Santa&rsquo;s Workshop.</p>'
 + hl + row + '</div>\n')

# ---------------------------------------------------------------- 1. Christmas
LEFT = [('Fri, Dec 11', [], ['5:00']), ('Sat, Dec 12', ['9:00', '10:30', '12:00', '1:30', '3:00'], ['5:00']), ('Sun, Dec 13', ['9:00', '10:30', '12:00', '1:30', '3:00'], []),
        ('Fri, Dec 18', [], ['5:00']), ('Sat, Dec 19', ['9:00', '10:30', '12:00', '1:30', '3:00'], ['5:00']), ('Sun, Dec 20', ['9:00', '10:30', '12:00', '1:30', '3:00'], [])]
board = ('<div class="amx-tbl etx-board"><table><caption class="rtt-sr">East Troy Christmas Train departures left after December 8, 2026</caption><thead><tr><th scope="col">Day</th><th scope="col">Daytime train</th><th scope="col">Evening train</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{d}</th><td>{", ".join(a) if a else "none"}</td><td>{(b[0] + " pm") if b else "none"}</td></tr>' for d, a, b in LEFT)
 + '</tbody></table></div>')
xmas = ('<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="etx-xmas-h"><h2 id="etx-xmas-h">Heated cars to Santa&rsquo;s new workshop at the Castle</h2>'
 '<p>East Troy&rsquo;s Christmas Trains do something most Santa rides cannot: they are electric. The same century-old interurban cars that carry summer riders to the farm market are heated, trimmed and sent east from the depot on Church Street to Santa&rsquo;s Workshop. For 2026 the workshop moved. It is now in the building everyone calls the Castle, at the Salvation Army Camp along the line, and the museum says the walk from its North Pole platform to the Castle door is shorter than the old one, with more room for family photos with Mr. and Mrs. Claus and a separate Grand Hall full of games.</p>'
 + fig(BG + '391913784.jpg', 2000, 1500, 'An interurban car outlined in blue and white Christmas lights glowing on the track at night', 'A car dressed in lights for the December trains.')
 + '<ol class="amx-list" role="list">'
 + xtrip('2', 'hours, start to finish', 'Daytime Christmas Trains', 'Saturdays and Sundays, December 12, 13, 19 and 20 still ahead &middot; 9:00, 10:30, noon, 1:30 and 3:00 &middot; East Troy Depot only',
   '<p>About 25 minutes out on a heated car, roughly an hour at the Castle, then a 15 minute ride home. At the workshop, children see Santa and get their photo, the onsite kitchen pours hot chocolate with cookies, and The Elegant Farmer sells holiday food upstairs. On the way back an elf hands every toddler and child a gift. Restrooms are in the depot and at the workshop.</p>'
   '<p class="amx-trip__fare">Sundays: adults (15 and up) $41, children 3 to 14 $36, infants 0 to 2 $13. Saturdays: $43, $39 and $16. Members pay less (table below). Prices include the convenience fee.</p>',
   bk(DAY, 'Pick a daytime train on Etix', 'daytime-christmas') + f'<a class="amx-link" href="{RIDE}">Our East Troy Christmas Trains guide</a>' + ext(ET + '/daytime-christmas-trains1.html', 'Museum&rsquo;s daytime page'), 'amx-trip amx-trip--xmas')
 + xtrip('5', 'pm, in the dining cars', 'Santa&rsquo;s Special Evening Trains', 'Fridays and Saturdays, December 11, 12, 18 and 19 still ahead &middot; 5:00 pm &middot; East Troy Depot only',
   '<p>The grown-up version rides the two art deco dining cars, Nos. 24 and 25, which have their own heat and restrooms. Cookies and hot chocolate come around on the way to the Castle, and each adult ticket includes one drink: a shot of Baileys or peppermint schnapps for the cocoa, or a beer. Children get the same visit with Santa plus kid activities, and on the ride back each child and toddler receives a holiday book and a stuffed animal. About two hours in all.</p>'
   '<p class="amx-trip__fare">Fridays: adults $69, children $59, infants and toddlers $49. Saturdays: $79, $72 and $53. Prices include the convenience fee.</p>',
   bk(EVE, 'Pick an evening train on Etix', 'evening-santa') + ext(ET + '/santas-special-evening-trains.html', 'Museum&rsquo;s evening page'), 'amx-trip amx-trip--xmas')
 + '</ol>'
 '<h3 class="amx-h3" id="left">Departures still ahead this month</h3>' + board
 + '<div class="amx-show"><p><b>The rules that trip people up</b><span>Every rider needs an advance online reservation, babies included. Trains board only at the East Troy Depot, never at The Elegant Farmer. Tickets wait at the Will Call window and are final sale: no refunds, no exchanges, no transfers. Buy your whole party in one order if you want to sit together; a member can book up to 40 people in one order, with member prices for the people on the membership and standard prices for the rest.</span></p></div>'
 '<div class="amx-show"><p><b>Already happened: the Parade Train, December 5</b><span>The museum&rsquo;s lit-up Christmas Parade Train carried Santa from The Elegant Farmer to Division Street, stopping at Army Lake Road, St. Peters Road and Byrnes Street crossings so he could greet the crowds, before a fire truck took him to the village square to light the Bob Barutha Memorial Christmas Tree. It is a spectator event, not a ride, presented with the East Troy and Mukwonago chambers of commerce. ' + al('parade-2027', 'Remind me about the 2027 Parade Train', 'amx-link') + '</span></p></div>'
 '<p class="amx-note">Dates, times, fares and policies from easttroyrr.org (Christmas Trains, Daytime Christmas Trains, Santa&rsquo;s Special Evening Trains and Christmas Parade Train pages), checked December 8, 2026. Tickets are sold through Etix, which we could not read, so we cannot tell you how many seats are left; the earlier November 28 and 29 and December 4 to 6 trains have already run. No 3:00 train ran on December 5. ' + al('christmas-2027', 'Email me when Christmas Trains 2027 go on sale', 'amx-link') + '</p></section>')

# ---------------------------------------------------------------- 2. History
TL = [
 ('1890', 'Milwaukee&rsquo;s first electric streetcar line opens. By 1920 the city&rsquo;s population has more than doubled, and Wisconsin has nearly 400 miles of interurban track.'),
 ('1907', 'The Milwaukee Electric Railway and Light Company finishes its 36-mile interurban to East Troy on December 13. The trip takes a little over an hour.'),
 ('1910', 'The neo-Egyptian substation on Church Street is completed. It fed the railway and the village, and the museum calls it the first automated substation in America. It is the depot today.'),
 ('1939', 'The transit company files to abandon the line. East Troy buys the Mukwonago to East Troy piece for $10,000 after a 321 to 11 referendum.'),
 ('1950', 'The village hires its own crews, and the Municipality of East Troy Wisconsin Railroad (reporting mark METW) becomes the only municipally operated electric railroad in the country.'),
 ('1972', 'The Wisconsin Electric Railway Historical Society, which had moved its electric cars to East Troy in 1967, starts public trolley rides and revives the Christmas Parade Train.'),
 ('1985', 'The Wisconsin Trolley Museum moves seven trolleys from North Prairie and takes over the line on a 25-year lease.'),
 ('1995', 'The Friends of the East Troy Railroad Museum buy the railroad from the village on January 13.'),
 ('2026', 'The East Troy Electric Railroad Historic District joins the National Register of Historic Places.'),
]
story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="etx-story-h"><h2 id="etx-story-h">321 to 11: the village that bought its interurban</h2>'
 '<p>Before paved roads, the fastest way from East Troy to Milwaukee was an electric car that left every few hours. The Milwaukee Electric Railway and Light Company, TMER&amp;L to railroaders, finished its 36-mile line here in 1907, the same year Henry Ford&rsquo;s Model T arrived. The interurban hauled mail, express and carloads of freight cheaply, and businesses followed the wire: a Standard Oil distribution center, East Troy Lumber, a United Milk Products plant and the Equity Co-op feed and fuel plant. From 1911 the company sold electricity along the route too, and small farm towns got modern power.</p>'
 '<p>The Model T won anyway. By 1930 six in ten families owned a car, and by the late 1930s the lines to Watertown, Burlington and East Troy were losing money. In 1939 the transport company filed to abandon the East Troy branch. The village, worried about its freight customers, fought it, and after several hearings got the right to buy the Mukwonago to East Troy section for $10,000, with an interchange to the Soo Line at Mukwonago. Voters approved the purchase 321 to 11. The tracks east of Mukwonago to Hales Corners were pulled up after 1949.</p>'
 '<p>From 1950 East Troy ran its own railroad with its own employees, two gift locomotives from the old company (box motor M15, later rebuilt as a line car with an office inside, and dump car D13) and 800 to 1,000 freight cars a year, enough to turn a small profit. It was the only municipally owned electric freight railway in the nation, and the village kept it until 1985.</p>'
 '<p>The preservationists arrived before the freight left. The Wisconsin Electric Railway Historical Society brought its electric cars to East Troy in 1967 and began carrying riders in 1972. When the village ended that lease in 1984, it invited the Wisconsin Trolley Museum, a crew led by Paul Averdung that had been restoring trolleys at the old Milwaukee Road depot in North Prairie. They came in spring 1985 with seven cars, built a new carbarn and installed a new substation for the overhead wire. The Friends of the East Troy Railroad Museum bought the whole line on January 13, 1995, and over the following years acquired Averdung&rsquo;s collection too. Freight is gone, but the interchange with the Canadian National, successor to the Soo Line, is still kept up.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{y}</b></dt><dd>{t}</dd></div>' for y, t in TL) + '</dl>'
 + fig(BG + '234850496.jpg', 2048, 1234, 'Aerial view of the cream-colored East Troy depot beside the tracks, with trolleys in the yard and village streets around it', 'The 1910 substation, now the depot and museum, from above.')
 + '<h3 class="amx-h3" id="depot">Inside the old substation</h3>'
 '<p>The depot museum fills the room where five rotary converters once turned alternating current into the direct current fast interurbans needed. One converter, the original 500-kilowatt machine, survives with its control panel and transformer, restored for viewing. Around it are detailed O-scale trolley and interurban models, many built by the late volunteer Tom Matola, an original Milwaukee Northern newspaper cart, the stories and artwork of several Wisconsin streetcar systems, a spot where kids can play motorman, and a scavenger hunt. The gift shop sells shirts, hats, toys, Car 26 Christmas ornaments, wooden snowflakes made in the museum&rsquo;s own maintenance shop and, new for 2026, shirts and HO-scale freight cars celebrating the 100-year-old South Shore Line cars. The depot opens an hour before the first train.</p>'
 '<h3 class="amx-h3" id="crew">The volunteers in the vests</h3>'
 '<p>The East Troy Electric Railroad is a 501(c)(3) nonprofit with no paid train crews. About 110 active volunteers run the cars, restore them and keep up the track, wire and buildings, backed by more than 500 members around the world and close to 25,000 visitors a year. Much of the rail is original, the railbed was rebuilt in the mid-1990s, and the wire still carries 600 volts as it did in 1907. Members ride regular trains free; memberships run from $50 for one person to $120 for a family of four, with presale access to Bunny and Christmas tickets. Volunteers sign up through the museum&rsquo;s Volunteer With Us page, and the answering service at (262) 642-3263 has a volunteer call back within 24 hours.</p>'
 '</section>')

ROSTER = [
 ('Sheboygan No. 26', '1908 wooden interurban', 'From Sheboygan Light, Power and Railway, restored in 2005. One of the oldest cars you can ride here, and the one on the Christmas ornament. No heat, so it is a warm-weather car.'),
 ('Dining cars 24 and 25', '1927 South Shore, rebuilt 1947', 'The Ravenswood and Beverly Shores, art deco diners seating 50 each at tables for two and four, with heat, air conditioning and working restrooms.'),
 ('South Shore Nos. 9, 13, 30 and 33', '1926 to 1929 steel interurbans', 'The workhorses of regular days. Car 33 came in 2010 and was back in service in 2016. The 1926 cars turned 100 this year.'),
 ('North Shore Line No. 761', '1930 steel interurban', 'From the Chicago North Shore and Milwaukee, which raced between the two cities; restored in 2021.'),
 ('North Shore box motor 228', '1922', 'Acquired in 1988, finished at last when it rolled out under its own power in April 2024 for the first time in more than 50 years.'),
 ('Chicago L cars 4420, 4439 and 4453', '1924 rapid transit', 'Elevated cars from Chicago. No. 4439 wears its final colors from November 1973 and was dedicated on August 13, 2022.'),
 ('Streetcars 846, 1583 and 21', '1920, 1913 and a replica', 'A Milwaukee streetcar, a Twin City Rapid Transit car from Minneapolis and St. Paul, and an East Troy replica built from 1975 to 1985.'),
 ('Line car D23 and steeplecabs L8 and L9', '1907 to 1944', 'Work equipment of the old Milwaukee system: D23 is a 1907 line car, L8 a 1935 steeplecab locomotive.'),
 ('In the shop', 'restoration', 'North Shore No. 162 (Brill, 1915, the oldest surviving North Shore passenger car, once good for 80 miles an hour) and South Shore combine No. 107, which will become a mobile classroom and spare dining car.'),
 ('Waiting their turn', 'stored', 'The 1880s Milwaukee Street Railway horse car No. 17, a 1916 Mississippi Valley streetcar (No. 56) and a 1929 TMER&amp;L streetcar, No. 978.'),
]
roster = ('<section class="rtt-mp-sec amx" id="cars" aria-labelledby="etx-cars-h"><h2 id="etx-cars-h">From Chicago L cars to a Sheboygan wooden coach</h2>'
 '<p>The collection is about 30 pieces, more than 15 of them in service, and every passenger car was built between 1908 and 1930 for a line in Wisconsin or a neighboring state. In many cases East Troy runs one of the few cars, or the only one, still carrying riders from a Midwest system that no longer exists. Which car comes up to the platform depends on the day and the weather, and the dining cars and Car 26 aside, the cars have heat.</p>'
 '<dl class="amx-roster">' + ''.join(f'<div><dt><b>{n}</b><span>{c}</span></dt><dd>{d}</dd></div> ' for n, c, d in ROSTER) + '</dl>'
 + fig(BG + '752857922.jpg', 2048, 1420, 'A green Chicago elevated car numbered 4420 with a red, white and blue bunting sign on its front, in the East Troy yard in autumn', 'Chicago L car 4420 in the yard.')
 + '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">The last piece of Milwaukee&rsquo;s interurban web, still under wire</h2><p>Every other mile of the old TMER&amp;L system is gone. These seven are the last interurban railroad in Wisconsin, once the only city-owned electric freight line in the country, and the museum bills its dining cars as North America&rsquo;s only electric dinner train.</p></aside>')

# ---------------------------------------------------------------- 3. Booking the rest of the year
TRIPS = [
 ('7', 'miles of 1907 wire', 'summer', 'Summer trolley rides', 'Saturdays April 18 to August 29 and October 31, Sundays May 31 to August 30, Fridays June 5 to August 28 (2026) &middot; first car 10:00 (11:00 Sundays)',
  'The everyday ride. Board at the depot or at The Elegant Farmer Station, 1545 Main Street, Mukwonago. Cars from East Troy pause at the farm, known for apple pie baked in a paper bag, then run on around Lower Phantom Lake, where the crew turns the train. Some cross Highway ES into Indianhead Park, with its beach. The ticket is a day pass, so step off at the farm and catch a later car. Starting at the farm? Ride to the depot first to pick up or buy your paper ticket before heading back.',
  '2026: adults 15 to 64 $17, seniors 65 and up and military $14.50, children 3 to 14 $11, 2 and under and members free, plus 5.5% sales tax. Groups of 10 to 29 on regular days: $14 an adult, $7 a child. No trains July 4.', 'summer-2027'),
 ('6', 'fall weekends of shuttles', 'harvest', 'Harvest Fest trains', 'Saturdays and Sundays, September 12 to October 25 (2026) &middot; hourly 10:00 to 3:00 from the depot',
  'Shuttle cars between the depot and The Elegant Farmer&rsquo;s Autumn Harvest Festival, all day. The next departure shows on monitors at both stations; the last car leaves the farm at 4:00. You can carry your farm purchases back on the train.',
  '2026, fee included: adults $19, seniors and military $16.50, children 3 to 14 $13, 2 and under and members free, plus tax. Tickets went on sale August 17.', 'harvest-2027'),
 ('4', 'Friday nights in October', 'halloween', 'Trick or Treat Trains', 'Fridays October 9, 16, 23 and 30 (2026) &middot; 5:00 and 6:00 pm',
  'Come in costume. A 25-minute ride to Jim Byrnes Memorial Park (once Town Hall Park) for trick-or-treating, games and the new playground, then back to the depot, where each child picks a pumpkin. About an hour and 20 minutes.',
  '2026, fee included: adults $32.50, children $29, infants $12; members $24, $22 and $11. Sale opened September 14.', 'halloween-2027'),
 ('4', 'spring days with the Bunny', 'bunny', 'Bunny Trains', 'March 28 and 29, Good Friday April 3, April 4 (2026) &middot; 9:00, 10:30, noon, 1:30, 3:00',
  'A scavenger hunt out the windows on the 30-minute ride to The Elegant Farmer, an hour at the Bunny Hutch with photos, and a gift for every child and toddler on the way back.',
  '2026: Sunday and Good Friday $26 adult, $21 child, $12 infant; Saturday $31, $26, $12. Members presale opened February 23, public sale March 2.', 'bunny-2027'),
 ('2', 'hours at the table', 'dining', 'Dinner, lunch and brunch trains', 'Themed dates through the year; October 2026 dinners left at 5:00 pm',
  'Courses served in the 1927 dining cars beside Lower Phantom Lake, a 10-minute stretch in Indianhead Park, dessert on the way back, and a cash bar. Dinners are for adults with a business casual dress code; brunch and lunch are casual. The family option is Picnic in the Park in July: a trolley to Jim Byrnes Memorial Park, a boxed lunch, the playground and an ice cream coupon, $40 a person in 2026.',
  'Reservations required, non-refundable, exchanges requested at least 7 days ahead. Most 2026 dinners sold out.', 'dining-2027'),
]
trips = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="etx-trips-h"><h2 id="etx-trips-h">Day passes, pumpkins and the Easter Bunny</h2>'
 '<p>Once Christmas is over, the line rests until spring. Here is how the rest of 2026 ran, so you know what to watch for; the museum posts each season&rsquo;s dates and sale days on its site, and the alert buttons below will tell you when 2027 opens. Bunny, Trick or Treat, dinner and Christmas trains have reserved seats good only for the train you booked; summer and Harvest Fest tickets are all-day passes.</p>'
 '<ol class="amx-list" role="list">'
 + ''.join(xtrip(n, u, name, k, f'<p>{body}</p><p class="amx-trip__fare">{fare}</p>', al(akey)) for n, u, key, name, k, body, fare, akey in TRIPS)
 + '</ol>'
 + fig(BG + '185283947.jpg', 1100, 730, 'Riders on the benches of an open-sided trolley signed East Troy Electric Railway, crossing a field of tall autumn grass', 'The open car on a warm day.')
 + '<p class="amx-note">Schedules, fares and sale dates from the museum&rsquo;s Summer Schedule, Harvest Fest, Trick or Treat, Bunny, Dinner, Lunch and Brunch, Picnic in the Park and FAQ pages, checked December 8, 2026. Charters run on weekdays and some weekend times from April through October, usually two to two and a half hours.</p></section>')

fares = ('<section class="rtt-mp-sec amx amx-cars" id="fares" aria-labelledby="etx-fares-h"><h2 id="etx-fares-h">What a ride on the East Troy line costs</h2>'
 '<div class="amx-tbl"><table><caption class="rtt-sr">East Troy Railroad Museum fares, checked December 8, 2026</caption><thead><tr><th scope="col">Ticket</th><th scope="col">Adult 15+</th><th scope="col">Child 3 to 14</th><th scope="col">Infant 0 to 2</th><th scope="col">Notes</th></tr></thead><tbody>'
 '<tr><th scope="row">Christmas daytime, Sunday</th><td>$41</td><td>$36</td><td>$13</td><td>Members $31, $27, $12</td></tr>'
 '<tr><th scope="row">Christmas daytime, Saturday</th><td>$43</td><td>$39</td><td>$16</td><td>Members $35, $30, $14</td></tr>'
 '<tr><th scope="row">Santa evening, Friday</th><td>$69</td><td>$59</td><td>$49</td><td>Members $59, $49, $39; one adult drink</td></tr>'
 '<tr><th scope="row">Santa evening, Saturday</th><td>$79</td><td>$72</td><td>$53</td><td>Members $69, $62, $53</td></tr>'
 '<tr><th scope="row">Summer day pass</th><td>$17</td><td>$11</td><td>$0</td><td>Seniors and military $14.50; members free; plus tax</td></tr>'
 '<tr><th scope="row">Harvest Fest day pass</th><td>$19</td><td>$13</td><td>$0</td><td>Seniors and military $16.50; members free</td></tr>'
 '<tr><th scope="row">Trick or Treat Train</th><td>$32.50</td><td>$29</td><td>$12</td><td>Members $24, $22, $11</td></tr>'
 '</tbody></table></div>'
 + fig(BG + '769755704.jpg', 2000, 1500, 'A set table with wine glasses inside a dining car, its curtained window looking out on a lake at sunset', 'Lower Phantom Lake from a dining car.')
 + '<p>Christmas, Trick or Treat and Harvest Fest prices above already include the Etix convenience fee (Harvest Fest still adds 5.5% sales tax); summer fares get the fee and the tax on top. The museum takes Visa, Mastercard and Discover. Gift certificates are sold on its website, and a membership pays for itself fast if your family rides twice in a summer.</p></section>')

SEASONS = [('christmas-2027', 'Christmas Trains 2027', True), ('summer-2027', 'Summer trolley season 2027', True), ('bunny-2027', 'Bunny Trains 2027', False),
           ('harvest-2027', 'Harvest Fest 2027', False), ('halloween-2027', 'Trick or Treat Trains 2027', False), ('dining-2027', 'Dinner and brunch trains', False), ('parade-2027', 'Christmas Parade Train 2027', False)]
NAMES = {'christmas-2027': 'East Troy Christmas Trains 2027', 'summer-2027': 'East Troy summer trolley rides 2027', 'bunny-2027': 'East Troy Bunny Trains 2027',
         'harvest-2027': 'East Troy Harvest Fest trains 2027', 'halloween-2027': 'East Troy Trick or Treat Trains 2027', 'dining-2027': 'East Troy dinner, lunch and brunch trains',
         'parade-2027': 'East Troy Christmas Parade Train 2027', 'daytime-christmas': 'East Troy Daytime Christmas Trains 2026', 'evening-santa': "East Troy Santa's Special Evening Trains 2026"}
year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="etx-year-h"><h2 id="etx-year-h">The East Troy calendar, Bunny to Santa</h2>'
 '<p>This is the shape of 2026. Sale days matter here: popular trains go fast once they open, and members get a week&rsquo;s head start on Bunny and Christmas tickets.</p>'
 '<ul class="amx-cal" role="list"><li><b>Late Mar</b><span>Bunny Trains (sale opened March 2; members February 23).</span></li>'
 '<li><b>Apr to Aug</b><span>Summer trolleys: Saturdays from April 18, Sundays from May 31, Fridays from June 5 (sale opened April 6). East Troy Day, Milwaukee Day, Chicago Day, Railfan Day and a night photo shoot fall in this stretch.</span></li>'
 '<li><b>Jul</b><span>Picnic in the Park, July 19; no trains July 4.</span></li>'
 '<li><b>Sep to Oct</b><span>Harvest Fest weekends September 12 to October 25 (sale opened August 17); Trick or Treat Fridays (sale opened September 14).</span></li>'
 '<li><b>Oct</b><span>Themed dinner trains, the Harvest Colors lunch and an adult Halloween dinner on October 31.</span></li>'
 '<li><b>Nov to Dec</b><span>Christmas Trains from Thanksgiving weekend to just before Christmas, plus the Parade Train on the first Saturday of December (sale opened October 12; members October 5).</span></li></ul>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="etx-alert-h"><h3 id="etx-alert-h">Get a note when East Troy opens sales</h3><p>Choose the trains you care about. We send a short email when the museum posts dates, nothing else.</p>'
 '<fieldset><legend class="rtt-sr">East Troy trains to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a family train guide, not by the museum. One click unsubscribes you. <a href="/privacy">How we handle your email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- 4. Kids, before, nearby, share
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="etx-kids-h"><h2 id="etx-kids-h">Which run for which rider</h2>'
 + fig(BG + '738055054.jpg', 2000, 1500, 'A smiling conductor in a cap and vest punches a ticket at the door of a red interurban car while a rider climbs aboard', 'The conductor punches every ticket.')
 + '<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>A summer day pass is free for 2 and under, and you can ride one short leg to the farm and stop. At Christmas every baby needs a ticket ($13 or $16), but the visit is short and the cars are warm.</span></li>'
 '<li><b>3 to 7</b><span>The daytime Christmas Train is the sweet spot: Santa, cocoa, a gift from an elf. In summer, the play-motorman corner in the depot and the scavenger hunt come first.</span></li>'
 '<li><b>8 to 12</b><span>Old enough to count the stops, watch the trolley pole on the wire and spot the difference between a Chicago L car and a South Shore interurban. Trick or Treat night is a hit at this age.</span></li>'
 '<li><b>Grown-ups</b><span>The Santa evening train, with a drink in a 1927 diner, or a themed dinner by the lake.</span></li></ul>'
 '<ul class="amx-dos" role="list"><li><b>Bathrooms first.</b> Only the dining cars have working restrooms; on other cars, go at the depot or the workshop.</li>'
 '<li><b>No snacks aboard.</b> Eating is not allowed except in the dining cars. Picnic tables outside the depot work well before or after.</li>'
 '<li><b>Rain is fine, lightning is not.</b> Trains run rain or shine but stop for storms with nearby lightning.</li></ul></section>')

panel = ORIG[ORIG.index('<div class="rtt-mp-panel">'):ORIG.index('<p class="rtt-mp-row">')]
panel = panel[:panel.rindex('</div>') + 6] if panel.count('<div') != panel.count('</div>') else panel
assert panel.count('<div') == panel.count('</div>'), (panel.count('<div'), panel.count('</div>'))
for a, b in [('<div class="rtt-mp-panel">', '<div class="rtt-mp-panel amx-glance">'),
             ('<dd>2026 regular trains: Saturdays April 18 to August 29, Fridays June 5 to August 28, Sundays May 31 to August 30; departures from 10 am. Harvest Fest weekends September 12 to October 25</dd>',
              '<dd>Christmas Trains through December 20, 2026 (daytime 9 am to 3 pm weekends, evening 5 pm Fridays and Saturdays). 2026 regular trains: Saturdays April 18 to August 29, Fridays June 5 to August 28, Sundays May 31 to August 30; departures from 10 am (11 am Sundays). Harvest Fest weekends September 12 to October 25. The depot opens an hour before the first train</dd>'),
             ('<dt>Parking</dt><dd>Free parking</dd>', '<dt>Parking</dt><dd>Free lot two doors north of the depot on Church Street</dd>'),
             ('checked October 19, 2026. Confirm before you go.</p>', 'first checked October 19, 2026, and again December 8, 2026. Confirm before you go.</p>')]:
    assert a in panel, a
    panel = panel.replace(a, b, 1)
before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="etx-before-h"><h2 id="etx-before-h">Before you pull into the Church Street lot</h2>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Where to board.</b> East Troy Depot, 2002 Church Street, East Troy, WI 53120. Christmas, Bunny, dinner and Halloween trains board only here. The Elegant Farmer platform (1545 Main Street, Mukwonago, WI 53146) is for summer and Harvest Fest trains.</li>'
 '<li><b>Parking.</b> Free, in the lot two doors north of the depot. The village square, with its shops and restaurants, is about three blocks away.</li>'
 '<li><b>Getting there.</b> From Milwaukee, I-43 south to Highway 120, right at the ramp; the depot is on 120 (Church Street) two blocks past the square, about 25 minutes from the I-894 junction. From Chicago, I-94 to Highway 20 west, then left on Fremont Street, which becomes Church Street, about 90 minutes from O&rsquo;Hare. Lake Geneva is about 20 minutes, Madison about 75.</li>'
 '<li><b>Accessibility.</b> The cars are original historic equipment built long before the ADA, so they are not wheelchair accessible. The museum says many people with limited mobility manage the few steps with help and time; call ahead to talk it through.</li>'
 '<li><b>Smoke-free.</b> Trains and buildings are 100% smoke-free, even in the old smoking compartments.</li>'
 '<li><b>Phone.</b> (262) 642-3263, an answering service when no one is in; mail to PO Box 943, East Troy, WI 53120.</li>'
 '<li><b>Food nearby.</b> The museum suggests Gus&rsquo;s drive-in, the East Troy House with its railroad memorabilia, Lulabell&rsquo;s Dockside on Lake Beulah, East Troy Brewery, LD&rsquo;s BBQ, Culver&rsquo;s and the Princess Caf&eacute;. Old World Wisconsin, Ten Chimneys, Yerkes Observatory and Lake Geneva are close by.</li></ul>'
 + panel + '</section>')

near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', ORIG).group(0)
near = near.replace('<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '<section class="rtt-mp-sec rtt-rv" id="nearby-sec" aria-labelledby="nearby">', 1)
near = near.replace('</section>', '<p>Other Christmas rides within a drive: the Fox River Trolley Museum&rsquo;s <a href="/christmas-train-rides/illinois/santas-trolley-express-south-elgin">Santa&rsquo;s Trolley Express</a> in South Elgin, Illinois, another electric line, and the Wisconsin Great Northern&rsquo;s <a href="/christmas-train-rides/wisconsin/santa-pizza-train-trego">Santa Pizza Train</a> up north in Trego. See every <a href="/blog/christmas-train-ride-wisconsin">Christmas train ride in Wisconsin</a>.</p></section>', 1)
share = (f'<aside class="amx amx-share" aria-labelledby="etx-share-h" data-ke-skip><img src="{IMG}christmas-train-at-the-depot_orig.jpg" alt="A red interurban car lit up at night beside the East Troy depot platform" width="1100" height="734" loading="lazy" decoding="async"><div><h2 id="etx-share-h">Sending this to the cousins?</h2><p>The Santa train times, the fares and where to park, in a single link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join(f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=" + chr(34) + "_blank" + chr(34) + " rel=" + chr(34) + "noopener" + chr(34)} href="#">{l}</a>' for k, l in [("sms", "Text"), ("whatsapp", "WhatsApp"), ("facebook", "Facebook"), ("pinterest", "Pinterest"), ("email", "Email"), ("x", "X"), ("threads", "Threads"), ("bluesky", "Bluesky"), ("reddit", "Reddit")])
 + '</div></div></aside>')

# ---------------------------------------------------------------- kept from the original
more = re.search(r'<div class="rtt-route-more">[\s\S]*?</div>', ORIG).group(0)
claim = re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">[\s\S]*?</div>', ORIG).group(0)
x0 = ORIG.index('<!-- rtt-crosslinks -->'); x1 = ORIG.index('<!-- /rtt-crosslinks -->') + len('<!-- /rtt-crosslinks -->')
xl = ORIG[x0:x1]
src = re.search(r'<details class="rtt-post__box rtt-mu-src">[\s\S]*?</details>', ORIG).group(0)
src = src.replace('</ul>', ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{SR}</a></li>' for u, t in [
    (ET + '/christmas-trains.html', 'Christmas Trains'), (ET + '/daytime-christmas-trains1.html', 'Daytime Christmas Trains'), (ET + '/santas-special-evening-trains.html', 'Santa&rsquo;s Special Evening Trains'),
    (ET + '/christmas-parade-train.html', 'Christmas Parade Train'), (ET + '/our-history.html', 'Our History'), (ET + '/car-roster.html', 'Car Roster'),
    (ET + '/current-projects.html', 'Restoration Projects'), (ET + '/museum-and-gift-shop.html', 'Museum and Gift Shop'), (ET + '/summer-schedule-and-tickets.html', 'Summer Schedule and Tickets'),
    (ET + '/faqs.html', 'FAQs'), (ET + '/locate-us.html', 'Locate Us'), (ET + '/membership.html', 'Membership')]) + '</ul>', 1)
OLD = 'Everything on this page comes from the museum&rsquo;s own website and social pages and, for history, Wikipedia, checked October 19, 2026.'
assert OLD in src, 'src'
src = src.replace(OLD, 'Facts come from the museum&rsquo;s own website and social pages and, for a few history details, Wikipedia. First written October 19, 2026; Christmas dates, fares, policies and the car roster checked again December 8, 2026. Photos are the museum&rsquo;s own.')

FAQ = [
 ('When are the East Troy Christmas Trains in 2026?', 'Daytime Christmas Trains run Saturdays and Sundays, November 28 and 29 and December 5 and 6, 12 and 13, and 19 and 20, 2026, at 9:00, 10:30, noon, 1:30 and 3:00 (no 3:00 train on December 5). Santa&rsquo;s Special Evening Trains leave at 5:00 pm on November 28 and December 4, 11, 12, 18 and 19. From December 8, the dates left are December 11 to 13 and 18 to 20.'),
 ('How much are East Troy Christmas Train tickets?', 'Daytime trains: adults 15 and up $41 on Sundays and $43 on Saturdays, children 3 to 14 $36 or $39, infants 0 to 2 $13 or $16. Evening trains: $69, $59 and $49 on Fridays, $79, $72 and $53 on Saturdays. Members pay less. All prices include the convenience fee.'),
 ('Where do you buy East Troy Christmas Train tickets?', 'Online through Etix, linked from the museum&rsquo;s Daytime Christmas Trains and Santa&rsquo;s Special Evening Trains pages. Advance reservations are required and every rider needs a ticket, including babies. Tickets wait at Will Call in the depot. Questions go to (262) 642-3263.'),
 ('Where is Santa&rsquo;s Workshop on the East Troy train?', 'For 2026 it moved to the Castle, a building at the Salvation Army Camp along the line. The museum says the walk from the platform is shorter than before, with more space for photos with Mr. and Mrs. Claus, a Grand Hall with games, and hot chocolate and cookies from an onsite kitchen.'),
 ('How long is the East Troy Santa train?', 'About two hours: roughly 25 minutes out on a heated electric car (about 30 on the evening train), an hour at Santa&rsquo;s Workshop and a 15 minute ride back to the depot, when an elf gives every child a gift.'),
 ('What is the difference between the daytime and evening Christmas trains?', 'The evening train rides the art deco dining cars, which have restrooms, serves cookies and hot chocolate, and includes one adult drink (Baileys or peppermint schnapps for the cocoa, or a beer). Children get a holiday book and a stuffed animal on the way home. It costs more and runs only at 5:00 pm on Fridays and Saturdays.'),
 ('Can I get a refund on East Troy Christmas tickets?', 'No. The museum says Christmas tickets are non-refundable and non-transferable, and all sales are final.'),
 ('When is the East Troy Christmas Parade Train?', 'It ran Saturday, December 5, 2026, leaving The Elegant Farmer at 5:00 pm and reaching Division Street about 6:25 pm, with stops at road crossings so Santa could greet people, then the tree lighting on the village square at 6:30. It is for watching, not riding. The tradition began on Milwaukee streetcars with Schuster&rsquo;s department store in 1927 and returned at East Troy in 1972.'),
 ('Where is the East Troy Depot?', 'At 2002 Church Street (Highway 120), East Troy, WI 53120, about three blocks from the village square, with free parking two doors north. Summer and Harvest Fest trains also board at The Elegant Farmer, 1545 Main Street, Mukwonago. The mailing address is PO Box 943, East Troy.'),
 ('What is the East Troy Electric Railroad schedule?', 'In 2026 regular trolleys ran Saturdays April 18 to August 29 (and October 31), Sundays May 31 to August 30 and Fridays June 5 to August 28, leaving the depot from 10:00 (11:00 Sundays), with Harvest Fest shuttles on weekends September 12 to October 25. The 2027 schedule was not posted on December 8, 2026.'),
 ('How much does the East Troy trolley ride cost?', 'A 2026 summer day pass was $17 for adults 15 to 64, $14.50 for seniors and military, $11 for ages 3 to 14 and free for 2 and under and members, plus 5.5% sales tax and an Etix fee online. It is good on every train that day.'),
 ('Is the East Troy Railroad Museum the same as the East Troy Electric Railroad?', 'Yes. The nonprofit museum has run the East Troy Electric Railroad since 1985 and owned it since 1995, so people search for it by both names and as the East Troy trolley or train museum.'),
 ('Does East Troy have a dinner train?', 'Yes, in two 1927 art deco dining cars that seat 50 each, with a cash bar and restrooms, stopping by Lower Phantom Lake and Indianhead Park. Dinners are adults only and sell out; lunch, Sunday brunch, wine and cheese and beer tasting trains run on set dates, and Picnic in the Park is the family version.'),
 ('Can you get off at The Elegant Farmer?', 'On summer and Harvest Fest trains, yes: tickets are all-day passes, so you can shop the farm market and catch a later car. Christmas, Bunny and dinner trains board only at the East Troy Depot and do not let you hop off.'),
 ('Are the East Troy trains heated and do they have bathrooms?', 'All cars have heat except open-sided cars and Car 26, and the dining cars also have air conditioning. Only the dining cars have working restrooms; use the depot, the workshop at Christmas, The Elegant Farmer (portable toilets) or Indianhead Park.'),
 ('Is the East Troy Railroad Museum wheelchair accessible?', 'No. The cars are original historic equipment, built long before the ADA. The museum says many people with limited mobility can board with some help and patience; call (262) 642-3263 before you go.'),
 ('Is the East Troy Railroad Museum good for toddlers?', 'Yes. Rides are short, children 2 and under ride summer trains free, and the depot has a play motorman spot, model trolleys and a scavenger hunt. For Christmas, the daytime train fits little ones best.'),
 ('Can you charter a train at East Troy?', 'Yes. Trolleys, interurbans and the dining cars can be chartered on weekdays and at some weekend times from April through October for birthdays, school trips, reunions, weddings and office parties, usually for two to two and a half hours, with stops such as Jim Byrnes Memorial Park, The Elegant Farmer, Lower Phantom Lake and Indianhead Park. The museum mentions the lakeside stop at Indianhead Park, with its beach and bridge, as a favorite spot for proposals.'),
 ('Where can I see photos of the East Troy Railroad Museum?', 'The museum posts photos and news on its Facebook page, which has more than 15,000 followers, and on Instagram and YouTube, and its website has a live webcam. Travel Wisconsin and VISIT Milwaukee also list the museum and describe the round trip.'),
 ('What train museums are near East Troy?', 'The Milwaukee County Zoo Railway is about 25 miles away, the Kenosha Electric Streetcar about 33, the Wisconsin Automotive Museum in Hartford about 37 and the Illinois Railway Museum in Union, Illinois, about 39 miles south.'),
]
strip = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', '', s))).strip()
faq = f'<h2 id="faq">East Troy trolleys: <em>{len(FAQ)} questions families ask</em></h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Christmas Trains 2026'), ('story', 'How the village saved its line'), ('cars', 'The cars'), ('trips', 'Rides the rest of the year'),
    ('fares', 'Fares'), ('year', 'Calendar and sale alerts'), ('kids', 'Which run for which rider'), ('before', 'Before you go'),
    ('nearby-sec', 'Nearby'), ('faq', 'Questions families ask')]) + '</ol></nav>'

# ---------------------------------------------------------------- structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', ORIG).group(1))
LEDE = 'East Troy Railroad Museum runs Wisconsin&rsquo;s last interurban, a 1907 electric line the village bought in 1939, with heated Christmas Trains to Santa&rsquo;s Workshop each December.'
LEDE = H.unescape(LEDE)
PL = {"@type": "Place", "name": "East Troy Depot", "address": {"@type": "PostalAddress", "streetAddress": "2002 Church Street", "addressLocality": "East Troy", "addressRegion": "WI", "postalCode": "53120", "addressCountry": "US"}}
def trip(key, url, name, desc, offers, dur):
    t = {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": "Families", "provider": {"@id": f"{U}#museum"}, "itinerary": PL, "url": url,
         "offers": [{"@type": "Offer", "name": n, "price": p, "priceCurrency": "USD", "url": url} for n, p in offers]}
    if dur: t['duration'] = dur
    return t
TT = [trip('daytime-christmas', DAY, 'Daytime Christmas Trains', 'Heated electric interurban from the East Troy Depot to Santa\'s Workshop at the Castle (Salvation Army Camp), photo with Santa, cocoa and cookies, a gift from an elf on the ride back; weekends November 28 to December 20, 2026, 9:00 am to 3:00 pm.', [('Adult, Sunday', 41), ('Adult, Saturday', 43), ('Child 3 to 14, Sunday', 36), ('Child 3 to 14, Saturday', 39), ('Infant 0 to 2, Sunday', 13), ('Infant 0 to 2, Saturday', 16)], 'PT2H'),
      trip('evening-santa', EVE, "Santa's Special Evening Trains", 'First class art deco dining cars to Santa\'s Workshop with cookies, hot chocolate and one adult drink; a book and stuffed animal for each child; 5:00 pm on November 28 and December 4, 11, 12, 18 and 19, 2026.', [('Adult, Friday', 69), ('Adult, Saturday', 79), ('Child, Friday', 59), ('Child, Saturday', 72), ('Infant or toddler, Friday', 49), ('Infant or toddler, Saturday', 53)], 'PT2H'),
      trip('summer', ET + '/summer-schedule-and-tickets.html', 'Summer trolley rides', 'All-day pass on historic electric trolleys and interurbans between the East Troy Depot, The Elegant Farmer and Lower Phantom Lake in Mukwonago (2026 season April 18 to August 30).', [('Adult 15 to 64', 17), ('Senior or military', 14.5), ('Child 3 to 14', 11), ('2 and under', 0)], None)]
mid = None
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'; n['description'] = LEDE
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08T18:30:00-08:00'; n['description'] = LEDE
    if 'Museum' in ts:
        mid = n.get('@id')
        n['description'] = LEDE
        n['priceRange'] = '$11 to $79 per rider'
        n['telephone'] = '+1-262-642-3263'
        D7 = lambda *d: ['https://schema.org/' + x for x in d]
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "name": "Daytime Christmas Trains", "dayOfWeek": D7('Saturday', 'Sunday'), "opens": "09:00", "closes": "17:00", "validFrom": "2026-11-28", "validThrough": "2026-12-20"},
            {"@type": "OpeningHoursSpecification", "name": "Summer trains, Saturdays", "dayOfWeek": D7('Saturday'), "opens": "09:00", "closes": "17:00", "validFrom": "2026-04-18", "validThrough": "2026-08-29"},
            {"@type": "OpeningHoursSpecification", "name": "Summer trains, Sundays", "dayOfWeek": D7('Sunday'), "opens": "10:00", "closes": "17:00", "validFrom": "2026-05-31", "validThrough": "2026-08-30"},
            {"@type": "OpeningHoursSpecification", "name": "Summer trains, Fridays", "dayOfWeek": D7('Friday'), "opens": "09:00", "closes": "16:00", "validFrom": "2026-06-05", "validThrough": "2026-08-28"}]
        n['additionalProperty'] = [p for p in n.get('additionalProperty', []) if p.get('name') not in ('Admission', 'Train fares')] + [
            {"@type": "PropertyValue", "name": "Summer day pass 2026", "value": "Adults 15 to 64 $17, seniors 65+ and military $14.50, children 3 to 14 $11, 2 and under and members free, plus 5.5% sales tax"},
            {"@type": "PropertyValue", "name": "Daytime Christmas Trains 2026", "value": "Sunday $41 adult, $36 child, $13 infant; Saturday $43, $39, $16 (fee included)"},
            {"@type": "PropertyValue", "name": "Santa's Special Evening Trains 2026", "value": "Friday $69 adult, $59 child, $49 infant; Saturday $79, $72, $53 (fee included)"},
            {"@type": "PropertyValue", "name": "Line", "value": "7 miles of 1907 interurban track under 600-volt overhead wire, East Troy to Mukwonago"},
            {"@type": "PropertyValue", "name": "Village purchase", "value": "Bought by the Village of East Troy in 1939 for $10,000 after a 321 to 11 referendum; museum-owned since January 13, 1995"}]
        n['subjectOf'] = (n.get('subjectOf') if isinstance(n.get('subjectOf'), list) else ([n['subjectOf']] if n.get('subjectOf') else [])) + [{"@id": x['@id']} for x in TT]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
if mid:
    for x in TT: x['provider'] = {"@id": mid}
ld['@graph'] += TT
assert not [x for x in ld['@graph'] if x.get('@type') == 'Event']
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = R('amsrc/amx.css'); FONT = R('amsrc/font.html')
RCSS = R('amsrc/repair.css').replace('rtt-mp-arkansas-and-missouri-railroad-springdale', 'rtt-mp-' + SLUG).replace('amx-repair-css', 'amx-repair-css-etx')
RCSS = re.sub(r'[^{}]*(?:rtt-mp-rally|rtt-s1|rtt-look-inside)[^{}]*\{[^{}]*\}', '', RCSS)
EXTRA = ('<style id="amx-etx-css">.rtt-post.rtt-post.amx-page figure.amx-ph{margin:22px 0!important;padding:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph img{display:block;width:100%!important;height:auto!important;max-height:460px;object-fit:cover;border-radius:0!important;margin:0!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption{margin:6px 0 0!important;font-size:13px!important;color:#6b5f55!important}'
 '.rtt-post.rtt-post.amx-page figure.amx-ph figcaption span{display:block;font-size:12px}'
 '.rtt-post.rtt-post.amx-page .amx-share img{object-fit:cover}'
 '.rtt-post.rtt-post.amx-page .amx-show span{display:block;font-size:15px;line-height:1.5;margin-top:6px}'
 '.rtt-post.rtt-post.amx-page #christmas .amx-trip__n span{font-size:12px;max-width:110px;line-height:1.2}'
 '.rtt-post.rtt-post.amx-page .etx-board td{font:700 15px/1.35 "Archivo",sans-serif!important;font-stretch:80%!important;letter-spacing:.01em}'
 '</style>')
JS = R('amsrc/amx.js')
JS = re.sub(r'NAMES=\{[^}]*\}', 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), JS, count=1)
for a, b in [('https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale', U),
             ('Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares', 'East Troy Railroad Museum: Christmas Trains, trolley rides and fares'),
             ('"arkansas-missouri"', '"east-troy"'), ('"amx-1"', '"amx-east-troy-1"'), ('"ar-springdale"', '"wi-east-troy"'),
             ('"Arkansas & Missouri Railroad"', '"East Troy Railroad Museum"'), ('"Springdale"', '"East Troy"'), ('"Arkansas"', '"Wisconsin"')]:
    assert a in JS, a
    JS = JS.replace(a, b)
assert 'rkansas' not in JS and 'Springdale' not in JS

MAIN = '<div class="rtt-post rtt-mu-page rtt-mp amx-page">'
NEW = (head + MAIN + toc + xmas + story + roster + trips + fares + year + kids + before + near + share + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-wisconsin"><span aria-hidden="true">&larr;</span> All train museums in Wisconsin</a></nav>' + LD + '</div>\n' + xl + '\n' + FONT + CSS + RCSS + EXTRA + JS)
open(os.path.join(D, 'body.html'), 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<svg\b[\s\S]*?</svg>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW), 'faq', len(FAQ))
print('bad', [w for w in ['—', '–', '!', 'magical', 'Magical', ' - ', 'amazon', 'Amazon', 'coloring', 'rtt-s1', 'look-inside', 'rtt-mp-rally', 'Bring Rally'] if (w in txt) or (w.startswith('rtt') and w in NEW)])
