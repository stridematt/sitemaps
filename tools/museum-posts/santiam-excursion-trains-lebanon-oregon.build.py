# Santiam Excursion Trains (Lebanon, Oregon): Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# No kids mode or Museum Verified on the original. Top block (crumb, meta, lede, badges, glance/contact panel, passport, share row)
# kept with dated lines refreshed; flip book, Bring Rally along and the generic coloring box are dropped.
import json, re, html as H
SLUG = 'santiam-excursion-trains-lebanon-oregon'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
O = open(W + 'orig.html').read()
AM = open('/tmp/am_repair.html').read()
AMB = open('/home/claude/museum-work/sacramento-valley-live-steamers-railroad-museum-rancho-cordova-california/am.html').read()

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]
def one(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:80]); return s.replace(old, new)

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
SITE = 'https://santiamexcursions.com/'
XO = 'https://checkout.xola.com/index.html#seller/6220ce6b4333fd42cf401cb8/experiences/'
X = {'cce': '62e19526342bca3bdb283e07', 'vip': '63475cb4d35e630fdf2ad37e', 'pj': '63472a612baf93597b0dc1c7', 'grouch': '653ab46bc5bfa23b370fa0e5',
     'steamhol': '637e7254d76a1452f4043414', 'brunch': '6220d8cd69237c48997ca805', 'steam': '623b6922f4d71065574ebde7', 'caboose': '6220d9bbab981e2ca23bb47f',
     'sweater': '63475923069b202f4418e1b2', 'nye': '638f87458df6575f8310fa1c', 'cab': '6220d967a50af642a72ab26c', 'bike': '65c3fc93f91437905c02108c'}
def bk(k, label, cls='amx-btn amx-btn--go'):
    return f'<a class="{cls}" href="{XO}{X[k]}" target="_blank" rel="noopener" data-amx-book="{k}">{label}{NT}</a>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
al = lambda k, label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'
JP = 'https://i0.wp.com/santiamexcursions.com/wp-content/uploads/'
def fig(src, w, h, alt, cap, credit='Photo: Santiam Excursion Trains'):
    return f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async"><figcaption>{cap} <span>{credit}</span></figcaption></figure>'

# ---------- top block ----------
top = O[:O.index('<!-- /rtt-post: flip book')]
top = one(top, 'Updated October 19, 2026 &middot; 11 min read', 'Updated December 8, 2026 &middot; 14 min read')
top = one(top, '<li>Sunday Brunch train, 2.5 hours</li>', '<li>Sunday Brunch train, about 2 hours</li>')
top = one(top, 'Varies by ride and service class; Sunday Brunch is $52 per person', 'Varies by ride; Candy Cane Express $29 adults, $24 children 4 to 16, 3 and under free; Sunday Brunch $62 adults')
top = one(top, 'Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.',
          'Dates and fares from santiamexcursions.com and its Xola booking calendar, checked December 8, 2026. Confirm before you go.')
assert 'rtt-s1' not in top and 'amazon' not in top.lower()

near = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
near = re.sub(r'(<h2 id="nearby">)[\s\S]*?(</h2>)', r'\1More rails in the mid valley\2', near, count=1)
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
assert 'rtt-mp-near' in near
MORE = O[O.index('<div class="rtt-route-more">'):O.index('<details class="rtt-post__box rtt-mu-src">')]
assert 'rtt-mp-claim' in MORE and 'amazon' not in MORE.lower() and 'coloring' not in MORE.lower()
ONLY = between(O, '<aside class="rtt-mp-unique rtt-rv"', '</aside>').replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')

# ---------- 1. Christmas ----------
# Xola availability API, December 8, 2026: seats left per departure (0 = sold out).
cce = [('Sat Dec 12', [('11 am', 0), ('1 pm', 0), ('3 pm', 1)]), ('Sun Dec 13', [('11 am', 9), ('1 pm', 8), ('3 pm', 0)]),
       ('Sat Dec 19', [('11 am', 33), ('1 pm', 0), ('3 pm', 0)]), ('Mon Dec 21', [('11 am', 129), ('1 pm', 122), ('3 pm', 121)]),
       ('Tue Dec 22', [('11 am', 138), ('1 pm', 168), ('3 pm', 113)]), ('Wed Dec 23', [('11 am', 167), ('1 pm', 158), ('3 pm', 60)])]
def seat(t, n):
    if n == 0: return f'<s>{t}</s>'
    tag = 'last seat' if n == 1 else (f'{n} left' if n < 40 else 'open')
    return f'<a href="{XO}{X["cce"]}" target="_blank" rel="noopener" data-amx-book="cce">{t} <i>{tag}</i>{NT}</a>'
rows = ''.join(f'<li><b>{d}</b><span class="set-slots">{" ".join(seat(t, n) for t, n in sl)}</span></li>' for d, sl in cce)
RP = '/christmas-train-rides/oregon/'
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="set-xmas-h"><h2 id="set-xmas-h">Candy canes, a grouch and pajamas: December on the Santiam</h2>
<p>Lebanon&rsquo;s short line turns into a holiday train for most of December, and it is not one ride but five. The everyday pick for families is the one hour Candy Cane Express with Santa and Mrs. Claus walking the cars. Around it sit a dinner version with the velvet rope treatment, a grumpy green Sunday afternoon, a steam evening, and the Christmas Eve Pajama Train the railroad calls a new family tradition. Everything boards at the depot on South 3rd Street in Lebanon and heads west toward Sweet Home.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>6</b><span>days left</span></div><div class="amx-trip__b"><h3>Candy Cane Express</h3><p class="amx-trip__k">December 12, 13, 19, 21, 22 and 23, 2026 at 11 am, 1 pm and 3 pm. About 1 hour.</p><p>Hot cocoa, a candy cane and a crafts table in the luggage car, with Santa, Mrs. Claus and an elf or two moving through the train for photos and wish lists. Six cars, two of them open-top, and seating is open, so most families wander from car to car. It runs rain or shine; dress for an open car in December.</p><p class="amx-trip__fare">Adults $29 &middot; children 4 to 16 $24 &middot; seniors $22 &middot; military $7 (the service member only, with ID) &middot; 3 and under free</p><div class="amx-trip__act">{bk("cce", "Book the Candy Cane Express")}<a class="amx-link" href="{RP}candy-cane-express-lebanon">Our Candy Cane Express ride page</a></div></div></li>
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>3</b><span>VIP nights left</span></div><div class="amx-trip__b"><h3>VIP Candy Cane Express</h3><p class="amx-trip__k">December 18, 22 and 23 at 6 pm (December 11 is sold out). About 2 and a half hours.</p><p>The after-dark version: a catered dinner, a hot cocoa bar, cookie decorating as a family, story time with Mrs. Claus and a gift from the railroad. After the ride children drop their letters into Santa&rsquo;s giant mailbox and hand them over in person. Tickets are kept few on purpose; tell the railroad about dietary needs when you book.</p><p class="amx-trip__fare">Adults $80 &middot; children 4 to 16 $55 &middot; seniors $60 &middot; military $30 &middot; toddlers on a lap free</p><div class="amx-trip__act">{bk("vip", "Book a VIP evening")}</div></div></li>
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>20</b><span>December, one day</span></div><div class="amx-trip__b"><h3>A Very Grouchy Christmas Ride</h3><p class="amx-trip__k">Sunday, December 20, 2026 at 2 pm and 4 pm. About 1 hour.</p><p>The railroad&rsquo;s nod to a certain green holiday grump. Green is the color of the day, costumes are welcome, and there are crafts, popcorn, free hot chocolate and a special guest. The railroad&rsquo;s own hint: it is not Santa. It takes the Candy Cane Express slot that Sunday.</p><p class="amx-trip__fare">Adults $30 &middot; children 4 to 16, seniors and military $23 &middot; toddlers on a lap $3</p><div class="amx-trip__act">{bk("grouch", "Book the Grouchy ride")}<a class="amx-link" href="{RP}a-very-grouchy-christmas-ride-lebanon">Our Grouchy ride page</a></div></div></li>
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>24</b><span>Christmas Eve</span></div><div class="amx-trip__b"><h3>Christmas Eve Pajama Train</h3><p class="amx-trip__k">Thursday, December 24, 2026 at 2 pm and 4:30 pm. About 1 and a half hours.</p><p>Wear your Christmas pajamas, all of you. The fourth year of this ride, with popcorn, hot chocolate and treats on a longer run than the Candy Cane Express. On December 8 the 2 pm train had far more room than the 4:30.</p><p class="amx-trip__fare">Adults $32 &middot; children 4 to 16 and seniors $25 &middot; military $18 &middot; toddlers on a lap $5</p><div class="amx-trip__act">{bk("pj", "Book the Pajama Train")}</div></div></li>
</ol>
<h3 class="amx-h3">Which Candy Cane Express trains still have room</h3>
<p>We read the railroad&rsquo;s Xola booking calendar on December 8, 2026. The weekends are nearly gone; the weekday trains in Christmas week, December 21 to 23, were still wide open. Struck times were sold out.</p>
<ul class="amx-time set-board" role="list" aria-label="Candy Cane Express seats by departure on December 8, 2026">{rows}</ul>
<h3 class="amx-h3">For the grown-ups, and for steam fans</h3>
<ul class="amx-dos" role="list"><li><b>Steam Powered Holiday, December 22 at 5 pm and December 23 at 6 pm.</b> Porky, the railroad&rsquo;s 1924 steam engine, pulls an evening ride with appetizers, a glass of champagne and a hot cocoa bar. Both nights showed no seats left on December 8; watch for it next year. {al("steam-2027", "Tell me about steam rides")}</li><li><b>Ugly Sweater Express, Saturday, December 19 at 6 pm.</b> Two hours, heavy appetizers, music and the full bar, adults 21 and over with photo ID, $45. {bk("sweater", "Ugly Sweater tickets", "amx-link")}</li><li><b>New Year&rsquo;s Celebration on the Train, December 31, 8 to 10 pm.</b> A 21 and over ride timed to the New York ball drop, $45. {bk("nye", "New Year&rsquo;s tickets", "amx-link")}</li><li><b>Want the caboose for your family?</b> The heated private caboose (10 to 12 people, its own restroom, $325) rides along on some Christmas trains; on December 8 it was still free on December 19, 21, 22 and 23 at one or two times each and on both Grouchy rides. {bk("caboose", "Check caboose times", "amx-link")}</li></ul>
{fig(JP + "2022/05/DSC02125-1-1-scaled.jpg?w=1400", 1400, 1194, "Steam locomotive 205 working hard with a tall plume of smoke on straight track between autumn trees", "Porky, Santa Maria Valley 205, at work on the Albany and Eastern.")}
<p class="amx-note">Dates, times, fares and seats from the Santiam Excursion Trains ride list and its Xola booking calendar, checked December 8, 2026. Military tickets cover the veteran or active service member only, not family. The railroad sets fares; Rally Takes the Train earns nothing on these bookings.</p></section>
'''

# ---------- 2. Story ----------
ledger = [('1880', 'The Albany and Lebanon Railroad builds 11 miles of track between the two towns. The Oregon and California soon buys it.'),
          ('1887', 'Southern Pacific takes over the O&amp;C, and Lebanon becomes the end of one of its Willamette Valley branches.'),
          ('1910', 'A 36 mile branch climbs northeast from Lebanon to the lumber town of Mill City.'),
          ('1924', 'Baldwin in Philadelphia builds engine 205 for California&rsquo;s San Joaquin and Eastern.'),
          ('1930', 'The Spokane, Portland and Seattle builds the 17 mile Lebanon to Sweet Home line as a spur of its Oregon Electric.'),
          ('1998', 'In May, BNSF spins off the Sweet Home branch and the Albany and Eastern Railroad is born in Lebanon.'),
          ('2003', 'The A&amp;E buys the Albany and Mill City lines from the Willamette Valley Railway, joining all three.'),
          ('2014', 'Passenger excursions begin under the Santiam Excursion Trains name.'),
          ('2021', 'George Lavacot sells the restored 205 to the Albany and Eastern so the public can ride behind it.')]
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="set-story-h"><h2 id="set-story-h">Three old branch lines meet in Lebanon</h2>
<p>Santiam Excursion Trains is the passenger side of the Albany and Eastern Railroad, a freight short line headquartered in Lebanon that switches cars for the mills and farms of the mid Willamette Valley. The A&amp;E is younger than it looks. It was put together from the leftovers of three bigger railroads: an 1880 line from Albany, a 1910 logging branch to Mill City and a 1930 spur to Sweet Home, about 64 miles in all. Before the highways reached every small town, lines like these carried the valley&rsquo;s timber, crops, mail and passengers.</p>
<p>The excursions run on the Sweet Home branch. That piece was built in 1930 by the Spokane, Portland and Seattle as an offshoot of its Oregon Electric, passed to BNSF, and in May 1998 became the first track the Albany and Eastern owned. In 2003 the A&amp;E bought the Albany and Mill City lines too, and from 2007 to 2011 it rebuilt all three with new rail, ties and crossings. Passenger trips started in 2014. Today a ride heads west from the Lebanon depot toward Sweet Home, and the longer the trip, the farther it goes.</p>
<h3 class="amx-h3">The Lebanon junction ledger</h3>
<ul class="amx-time" role="list">{''.join(f'<li><b>{y}</b><span>{t}</span></li>' for y, t in ledger)}</ul>
<h3 class="amx-h3">Porky, the Baldwin pig</h3>
<p>The engine everyone asks about is Santa Maria Valley 205, a 2-6-2 built by the Baldwin Locomotive Works in 1924 for the San Joaquin and Eastern, which ran it until the line shut down in 1933. The Santa Maria Valley Railroad bought it next and used it until 1950, when it was donated to the city of Santa Maria and put on display.</p>
<p>In 1983 George Lavacot bought the 205 and moved it to Independence, Oregon. He and a group of friends met regularly for the next 38 years to bring it back to life. Partway through, a friend who helped maintain the big mainline SP 4449 teased that the 205 was nothing but a &ldquo;Baldwin pig of a locomotive,&rdquo; a dig at its humble short line career in California. The crew took the joke and kept it: the engine became Porky, and a pig mascot sometimes rides on its headlight. With the restoration done in 2021, George sold it to the Albany and Eastern, where it runs on select weekends. On steam days an open car is coupled right behind it.</p>
{fig(JP + "2022/01/Oregon-Working-Steam-Engine.jpg", 960, 640, "Black steam locomotive X-205 with a round herald on its smokebox, parked inside a wood-lined engine house", "Engine 205 in the engine house.")}
<h3 class="amx-h3">Rolling stock you will ride behind</h3>
<dl class="amx-roster"><div><dt><b>Santa Maria Valley 205</b><span>Baldwin 2-6-2, 1924</span></dt><dd>The steam engine, nicknamed Porky. The railroad says it steams at least one weekend each month.</dd></div>
<div><dt><b>Southern Pacific 5399</b><span>EMD SD9, 1955</span></dt><dd>Ran for SP until the 1990s and now wears SP&rsquo;s famous Black Widow paint. Unless a ride says steam, a diesel like this one pulls it.</dd></div>
<div><dt><b>The six-car train</b><span>Antique cars</span></dt><dd>A bar car with seating, a luggage car with a movie station, crafts and the popcorn counter, two open-top cars and a dining car with big windows.</dd></div>
<div><dt><b>The caboose</b><span>Private, heated</span></dt><dd>Holds 10 to 12 people with its own restroom; there is no walkway to the rest of the train, so the party stays put.</dd></div></dl>
{ONLY}
<p>Riders often mention how people along the route wave and honk as the train goes by. Another Baldwin, the 1912 logging Mikado Polson Logging Co. 2, was sold to the A&amp;E by the Lichter family in 2022.</p>
</section>
'''

# ---------- 3. Booking ----------
trips = f'''<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="set-rides-h"><h2 id="set-rides-h">After Christmas: brunch, steam and the bar car</h2>
<p>Once the holidays are over, the calendar settles into a rhythm of brunch trains, themed rides for kids and grown-ups, and steam weekends. Only some 2027 dates are posted so far.</p>
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>6</b><span>brunch dates posted</span></div><div class="amx-trip__b"><h3>Sunday Brunch Train</h3><p class="amx-trip__k">10 am on January 10 and 24, February 7 and 21, March 14 and 28, 2027. About 2 hours.</p><p>A brunch buffet with coffee, tea and water included; mimosas, Bloody Marys and craft beer from the bar car are extra. It runs rain or shine. January 24 was already sold out on December 8. One rider remembers the 10 am departure and a two and a half hour trip.</p><p class="amx-trip__fare">Adults $62 &middot; children 4 to 16 $47 &middot; seniors 62 and up $54 &middot; military $22 &middot; toddlers on a lap free</p><div class="amx-trip__act">{bk("brunch", "Book a brunch train")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>1</b><span>weekend a month</span></div><div class="amx-trip__b"><h3>Santa Maria Steam Rides</h3><p class="amx-trip__k">Select weekends; no 2027 dates posted yet. 1 and a half hours, with longer steam lunch trips.</p><p>The ride to choose if your child wants to see a working steam engine. The open car right behind Porky is as close as you can get; snacks and drinks are sold aboard. A private ride in the cab with the engineer is sold separately.</p><p class="amx-trip__fare">Listed from $22 per adult; discounts for children 4 to 16, seniors 65 and up and military</p><div class="amx-trip__act">{al("steam-2027", "Email me steam dates")}{bk("cab", "Cab ride details", "amx-link")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>8</b><span>themed family rides</span></div><div class="amx-trip__b"><h3>Holiday rides for kids</h3><p class="amx-trip__k">Little Loves and the Hearts and Hugs Express for Valentine&rsquo;s, the Hippity Hop Express at Easter, the Lunch Box Express, the Runaway Pumpkin Express in October, then December&rsquo;s Christmas trains.</p><p>The family rides run about an hour to an hour and a half. Easter, Valentine&rsquo;s Day, Mother&rsquo;s Day and the Fourth of July have had rides of their own. Dates appear on the ride list a season ahead.</p><div class="amx-trip__act">{al("family-2027", "Alert me to kids&rsquo; rides")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>21</b><span>and over rides</span></div><div class="amx-trip__b"><h3>Dinner trains and 21+ evenings</h3><p class="amx-trip__k">Valentine&rsquo;s and Fall Harvest dinner trains, a St. Patrick&rsquo;s ride, summer theme nights and tasting trips.</p><p>The adult rides last about two hours with beer, wine and cocktails from the bar car; dinner trains run up to three hours with a catered meal. A valid photo ID is needed to board a 21+ train.</p><div class="amx-trip__act">{ext(SITE + "all-rides/", "Every upcoming ride")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>2</b><span>hours on a railbike</span></div><div class="amx-trip__b"><h3>Rail Bike Adventures</h3><p class="amx-trip__k">From 1501 18th Street in Sweet Home, toward the lake. About 2 hours. Listed from $30.</p><p>Pedal the rails yourself, with motor assist if you want it. Riders must be at least 48 inches tall, children cannot ride on laps, single riders must be 18, and the limit is 250 pounds per rider.</p><div class="amx-trip__act">{ext(SITE + "railbikes/", "Railbike page")}</div></div></li>
</ol>
<h3 class="amx-h3">Fares side by side</h3>
<div class="amx-tbl"><table><caption class="rtt-sr">Santiam Excursion Trains fares per person from its Xola booking calendar, checked December 8, 2026</caption><thead><tr><th scope="col">Ride</th><th scope="col">Adult</th><th scope="col">Child 4 to 16</th><th scope="col">Senior</th><th scope="col">Notes</th></tr></thead><tbody>
<tr><th scope="row">Candy Cane Express</th><td>$29</td><td>$24</td><td>$22</td><td>3 and under free; military $7</td></tr>
<tr><th scope="row">VIP Candy Cane Express</th><td>$80</td><td>$55</td><td>$60</td><td>Dinner included; military $30</td></tr>
<tr><th scope="row">Grouchy Christmas Ride</th><td>$30</td><td>$23</td><td>$23</td><td>Lap toddlers $3; military $23</td></tr>
<tr><th scope="row">Christmas Eve Pajama Train</th><td>$32</td><td>$25</td><td>$25</td><td>Lap toddlers $5; military $18</td></tr>
<tr><th scope="row">Sunday Brunch Train</th><td>$62</td><td>$47</td><td>$54</td><td>Seniors 62+; military $22</td></tr>
</tbody></table></div>
<p class="amx-note">Military fares are for the veteran or active service member only, with ID. The railroad also offers group discounts for parties of 10 or more, and tickets for rides without a meal can be bought at the depot. Fares from the Xola booking calendar, checked December 8, 2026. The home page still shows an older $52 brunch price; the booking calendar is current.</p>
</section>
'''

ycal = [('January to March', 'Sunday Brunch twice a month, Valentine&rsquo;s rides and dinners, St. Patrick&rsquo;s'), ('April and May', 'Hippity Hop Express at Easter, Mother&rsquo;s Day rides'),
        ('June to August', 'Summer theme nights, lunch rides, railbikes'), ('September and October', 'Fall Harvest dinner, Runaway Pumpkin Express, BOOzy Express for adults'),
        ('November', 'Veterans Day steam dinner, Candy Cane Express begins'), ('December', 'Candy Cane Express, VIP evenings, Grouchy ride, Pajama Train, New Year&rsquo;s Eve')]
opts = [('xmas-2027', 'Christmas trains 2027', True), ('steam-2027', 'Steam rides with Porky', False), ('family-2027', 'Kids&rsquo; holiday rides', False),
        ('pumpkin-2027', 'Runaway Pumpkin Express', False), ('brunch', 'Sunday Brunch dates', False), ('adult', '21 and over rides', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="set-year-h"><h2 id="set-year-h">A Santiam calendar from January to December</h2>
<p>A rough guide from the rides the railroad has run, not a promise of 2027 dates. Exact days appear on the ride list as each season opens. The office answers (541) 619-0342 on weekdays, 9 am to 5 pm.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="set-alert-h"><h3 id="set-alert-h">Tell me when Santiam posts new rides</h3><p>Weekend Christmas trains in Lebanon were nearly sold out by early December. Choose what you want to hear about and we will send one email when the dates go up.</p>
<fieldset><legend class="rtt-sr">Rides to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Email me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This reminder comes from Rally Takes the Train, not from the railroad, and every email has an unsubscribe link. <a href="/privacy">How we handle email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="set-kids-h"><h2 id="set-kids-h">Matching a ride to your kid</h2>
<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>The one hour Candy Cane Express, free for 3 and under. Pick an 11 am train and you are home for nap time.</span></li><li><b>4 to 8</b><span>The Grouchy ride or the Pajama Train, both built around crafts, popcorn and dressing up. In spring, the Hippity Hop Express.</span></li><li><b>Engine-mad kids</b><span>A Santa Maria steam ride, sitting in the open car right behind Porky. Book the cab ride for a grown-up and a big kid who will never forget it.</span></li><li><b>Big kids and teens</b><span>The VIP Candy Cane Express dinner, or a railbike morning near Sweet Home once they are 48 inches tall.</span></li></ul>
<p>One grandparent who rode a Christmas train with children aged 6, 3 and 1 remembered Santa and Mrs. Claus greeting everyone while student elves handed out free popcorn and hot cocoa. Kids are welcome in the bar car, too; the crew jokes that they will be asked for ID if they order a mimosa. Some rides are 21 and over, so read the title before you book.</p></section>
'''
MAPL = 'https://www.google.com/maps/search/?api=1&amp;query=750%20S%203rd%20Street%2C%20Lebanon%2C%20OR%2097355'
MAPS = 'https://www.google.com/maps/search/?api=1&amp;query=1501%2018th%20Street%2C%20Sweet%20Home%2C%20OR%2097386'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="set-before-h"><h2 id="set-before-h">Boarding at South 3rd Street</h2>
<div class="amx-depots"><div><h3>Lebanon depot</h3><p>750 S 3rd Street, Lebanon, OR 97355. Every train ride boards here, with parking at the depot and on the street.</p>{ext(MAPL, "Directions to the depot")}</div><div><h3>Sweet Home railbike start</h3><p>1501 18th Street, Sweet Home, OR. Railbike Adventures leave from here, not from Lebanon.</p>{ext(MAPS, "Directions to the railbikes")}</div></div>
<ul class="amx-dos" role="list"><li><b>Doors open 30 minutes before each trip, and the train leaves on time.</b> You board as soon as your whole party has checked in.</li><li><b>No paper tickets needed.</b> Bring your ID or a photo of the confirmation on your phone; if you cannot find your ticket, your ID is enough.</li><li><b>Seating is open.</b> There is always an inside seat, and most riders roam between the inside cars and the open-top cars. If someone in your group must have a seat, call ahead and the crew will try to arrange it.</li><li><b>Accessibility.</b> The antique cars are not ADA compliant, but a ramp runs from the parking lot to the train door. Restrooms on the train are too small for most wheelchairs; the depot&rsquo;s are larger.</li><li><b>Only service dogs.</b> Add a booking note or call ahead.</li><li><b>Food and payment.</b> Rides without a meal still have a snack bar with snacks, popcorn and hot dogs. Cards and cash are both taken.</li><li><b>Refunds and changes.</b> There are generally no refunds if the train runs. You can ask to move a ticket to the same kind of ride within six months for a small fee, by calling or emailing the office on a weekday; no changes on the day of the ride.</li></ul>
</section>
'''
people = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="set-people-h"><h2 id="set-people-h">Who keeps the trains running</h2>
<p>The trains are run by the Albany and Eastern Railroad, whose freight locomotives pull most trips, and the steam engine owes its second life to George Lavacot and the friends who restored it over almost four decades. Local students have helped out as elves on the holiday rides. You can support the railroad by riding, by booking the train for a birthday, wedding, reunion or corporate event, or by giving a train ride as a gift. Whole-train rentals are a specialty; email for current pricing.</p>
<div class="amx-trip__act">{ext(SITE + "train-rentals/", "Train rental packages")}{ext(SITE + "faq/", "The railroad&rsquo;s FAQ")}</div></section>
'''
share = f'''<aside class="amx amx-share" aria-labelledby="set-share-h" data-ke-skip><img src="{JP}2021/12/train-25-2.jpg" alt="" width="960" height="640" loading="lazy" decoding="async"><div><h2 id="set-share-h">Riding with cousins this Christmas?</h2><p>Send the family every Candy Cane Express time, the Pajama Train details and the fares in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

srcs = [(SITE, 'Santiam Excursion Trains official website'), (SITE + 'all-rides/', 'Upcoming train rides and tickets'), (SITE + 'faq/', 'Santiam Excursion Trains FAQ'),
        (SITE + 'steam-train-rides/', 'Steam train rides and the story of Santa Maria Valley 205'), (SITE + 'railbikes/', 'Railbike Adventures'),
        (XO + X['cce'], 'Candy Cane Express on the Xola booking calendar'), ('https://en.wikipedia.org/wiki/Albany_and_Eastern_Railroad', 'Albany and Eastern Railroad on Wikipedia'),
        ('https://www.facebook.com/santiamexcursiontrain', 'Santiam Excursion Trains on Facebook'), ('https://www.instagram.com/santiamexcursions', 'Santiam Excursion Trains on Instagram')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">{t}{NT}</a></li>' for h, t in srcs)
       + '</ul><p>Christmas dates, times, fares and seat counts come from the railroad&rsquo;s ride list and Xola booking calendar; boarding, accessibility and ticket policies from its FAQ and ride descriptions; the story of engine 205 from its steam page. All checked December 8, 2026. The history of the branch lines is from Wikipedia&rsquo;s Albany and Eastern article.</p></details>')

FAQ = [
("Does Santiam Excursion Trains have a Christmas train in 2026?", "Yes, several. The Candy Cane Express runs December 12, 13, 19, 21, 22 and 23 at 11 am, 1 pm and 3 pm; the VIP Candy Cane Express dinner ride runs December 18, 22 and 23 at 6 pm; A Very Grouchy Christmas Ride is December 20 at 2 and 4 pm; and the Christmas Eve Pajama Train is December 24 at 2 and 4:30 pm."),
("How much are Candy Cane Express tickets in Lebanon, Oregon?", "Adults $29, children 4 to 16 $24, seniors $22 and military $7 for the service member with ID. Children 3 and under ride free. The VIP Candy Cane Express with dinner is $80 for adults and $55 for children."),
("Is the Candy Cane Express sold out?", "Not every train. On December 8, 2026 the weekend trains were nearly full, with the 3 pm on December 12 down to its last seat, while the December 21, 22 and 23 trains still had more than 100 seats at most times. Check the booking calendar for live numbers."),
("What happens on the Candy Cane Express?", "It is a one hour ride with hot cocoa, a candy cane and an arts and crafts station. Santa, Mrs. Claus and an elf or two visit each car for photos and wish lists. Popcorn is sold in the luggage car, and there are two open-top cars."),
("What is the Christmas Eve Pajama Train?", "A 1 and a half hour ride on December 24 at 2 pm and 4:30 pm where everyone is invited to wear Christmas pajamas, with popcorn, hot chocolate and treats. 2026 is its fourth year. Adults are $32, children 4 to 16 and seniors $25, and lap toddlers $5."),
("What is A Very Grouchy Christmas Ride?", "A one hour family ride on Sunday, December 20 at 2 and 4 pm with a green, grumpy holiday theme, crafts, popcorn, free hot chocolate and a special guest who is not Santa. Adults are $30 and children $23."),
("How do I buy Santiam Excursion Trains tickets?", "Book online from the ride list at santiamexcursions.com, which opens the railroad's Xola checkout. Tickets for rides without a meal can also be bought at the depot. For questions or private events call (541) 619-0342."),
("Where do Santiam Excursion Trains leave from?", "Train rides depart the depot at 750 S 3rd Street in Lebanon, Oregon, which has its own parking plus street parking. Railbike Adventures start in Sweet Home at 1501 18th Street."),
("How early should I arrive for the Santiam train?", "The depot doors open 30 minutes before each trip and the train leaves on time. You do not need paper tickets; bring ID or the confirmation on your phone."),
("Where does the Santiam train go?", "Rides head west from Lebanon on the Albany and Eastern's Sweet Home branch, a 17 mile line built in 1930. The longer the ride, the farther toward Sweet Home it travels."),
("How long is the Santiam Excursion train ride?", "The Candy Cane Express and Grouchy ride last about an hour, the Pajama Train and steam rides about an hour and a half, the brunch and 21+ rides about two hours, and dinner trains up to three hours."),
("How much is the Santiam Sunday Brunch train?", "On the booking calendar for 2027 dates, adults are $62, children 4 to 16 $47, seniors 62 and up $54 and military $22, with lap toddlers free. The buffet, coffee and tea are included; bar drinks are extra. Posted dates run January 10 to March 28, 2027."),
("Can you ride behind a steam engine in Lebanon, Oregon?", "Yes. Santa Maria Steam Rides are pulled by Santa Maria Valley 205, a 1924 Baldwin, on select weekends, with an open car right behind the engine. No 2027 steam dates were posted on December 8, 2026."),
("Why is the Santiam steam engine called Porky?", "During its 38 year restoration a friend of owner George Lavacot, who worked on the big SP 4449, called the 205 a Baldwin pig of a locomotive. The nickname stuck, and a pig mascot sometimes rides on its headlight."),
("Are Santiam Excursion Trains wheelchair accessible?", "The antique cars are not ADA compliant, but there is a ramp from the parking lot to the train door. The restrooms on the train are too small for most wheelchairs; the depot restrooms are larger."),
("Can I bring my dog on the Santiam train?", "Only service dogs are allowed, and the railroad prefers a note on your booking or a call ahead."),
("Are kids allowed in the bar car?", "Yes, on family rides children can visit the bar car. Some rides, like the Ugly Sweater Express and New Year's ride, are 21 and over only and need a valid photo ID."),
("Can I get a refund on Santiam train tickets?", "Generally no refund is given if the train runs. You can ask to move your ticket to the same type of ride within six months for a small fee by calling (541) 619-0342 or emailing on a weekday. Same day changes are not allowed."),
("Can I rent the caboose for a birthday?", "Yes. The heated private caboose holds 10 to 12 people, has its own restroom and costs $325 for the ride it is attached to. You may bring your own food, drinks and decorations. The railroad also rents whole trains."),
("Is there a Polar Express train near Salem, Oregon?", "Santiam Excursion Trains does not run The Polar Express. Its Candy Cane Express and Pajama Train are the Christmas rides in Lebanon. The licensed Polar Express in Oregon runs at the Mount Hood Railroad in Hood River."),
("What is the Albany and Eastern Railroad?", "A freight short line based in Lebanon, formed in May 1998 when BNSF spun off the Sweet Home branch. It added the Albany and Mill City lines in 2003, operates about 64 miles of track, and runs passenger trips as Santiam Excursion Trains."),
("What train museums are near Santiam Excursion Trains?", "The Albany Historic Carousel and Museum is about 12 miles away. Powerland Heritage Park and the Oregon Electric Railway Museum in Brooks are about 35 miles, the Willow Creek Railroad Museum about 36 miles, and the Yaquina Pacific Railroad Historical Society in Toledo about 51 miles."),
]
esc = lambda s: s.replace('&', '&amp;').replace("'", '&#x27;')
faq = (f'<h2 id="faq">Santiam Excursion Trains: <em>{len(FAQ)} things families ask</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Christmas trains 2026'), ('story', 'The branch lines and Porky'), ('rides', 'Brunch, steam and other rides'),
    ('year', 'The year and ride alerts'), ('kids', 'Matching a ride to your kid'), ('before', 'Boarding and policies'),
    ('nearby', 'Nearby rail stops'), ('faq', 'Questions families ask')]) + '</ol></nav>'

# ---------- JSON-LD ----------
OLD_LD = re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O)
ld = json.loads(OLD_LD.group(1))
nev = sum(1 for n in ld['@graph'] if n.get('@type') == 'Event')
ld['@graph'] = [n for n in ld['@graph'] if n.get('@type') != 'Event']
DEP = {"@type": "TrainStation", "name": "Santiam Excursion Trains depot", "address": {"@type": "PostalAddress", "streetAddress": "750 S 3rd Street", "addressLocality": "Lebanon", "addressRegion": "OR", "postalCode": "97355", "addressCountry": "US"}}
def off(p, name, url, av='InStock'): return {"@type": "Offer", "name": name, "price": p, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/" + av}
prov = {"@type": "Organization", "name": "Santiam Excursion Trains", "url": SITE, "parentOrganization": {"@type": "Organization", "name": "Albany and Eastern Railroad"}}
def trip(k, name, desc, offers, tt=("Families", "Children")):
    return {"@type": "TouristTrip", "@id": U + "#trip-" + k, "name": name, "description": desc, "touristType": list(tt), "itinerary": DEP, "provider": prov, "offers": offers}
u = lambda k: XO + X[k]
trips_ld = [
 trip("candy-cane-express", "Candy Cane Express 2026", "One hour Christmas train from Lebanon with Santa, Mrs. Claus, hot cocoa, candy canes and crafts. December 12, 13, 19, 21, 22 and 23, 2026 at 11 am, 1 pm and 3 pm.",
      [off(29, "Adult", u('cce')), off(24, "Child, ages 4 to 16", u('cce')), off(22, "Senior", u('cce')), off(0, "Ages 3 and under", u('cce'))]),
 trip("vip-candy-cane-express", "VIP Candy Cane Express 2026", "Evening Christmas train with catered dinner, cocoa bar, cookie decorating and story time with Mrs. Claus. December 18, 22 and 23, 2026 at 6 pm.",
      [off(80, "Adult", u('vip')), off(55, "Child, ages 4 to 16", u('vip')), off(60, "Senior", u('vip'))]),
 trip("grouchy-christmas-ride", "A Very Grouchy Christmas Ride 2026", "One hour themed family ride with crafts, popcorn, hot chocolate and a special guest. December 20, 2026 at 2 and 4 pm.",
      [off(30, "Adult", u('grouch')), off(23, "Child, ages 4 to 16", u('grouch'))]),
 trip("christmas-eve-pajama-train", "Christmas Eve Pajama Train 2026", "One and a half hour Christmas Eve ride in pajamas with popcorn, hot chocolate and treats. December 24, 2026 at 2 and 4:30 pm.",
      [off(32, "Adult", u('pj')), off(25, "Child, ages 4 to 16", u('pj')), off(5, "Toddler on a lap", u('pj'))]),
 trip("sunday-brunch-train", "Sunday Brunch Train", "About two hours west from Lebanon with a brunch buffet, coffee and tea; bar car on board.",
      [off(62, "Adult", u('brunch')), off(47, "Child, ages 4 to 16", u('brunch')), off(54, "Senior 62 and up", u('brunch'))], ("Families", "Food lovers")),
 trip("santa-maria-steam-ride", "Santa Maria Steam Ride", "One and a half hour ride behind 1924 Baldwin steam locomotive Santa Maria Valley 205, with an open car behind the engine.",
      [off(22, "Adult", u('steam'))], ("Families", "Railfans")),
]
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'Museum' in ts or 'TouristAttraction' in ts:
        n['telephone'] = "+1-541-619-0342"; n['priceRange'] = "$22 to $80"
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Saturday", "https://schema.org/Sunday", "https://schema.org/Monday", "https://schema.org/Tuesday", "https://schema.org/Wednesday"], "opens": "10:30", "closes": "16:00", "validFrom": "2026-12-12", "validThrough": "2026-12-23", "description": "Candy Cane Express departures at 11 am, 1 pm and 3 pm on December 12, 13, 19, 21, 22 and 23, 2026; doors open 30 minutes before"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Thursday"], "opens": "13:30", "closes": "18:00", "validFrom": "2026-12-24", "validThrough": "2026-12-24", "description": "Christmas Eve Pajama Train at 2 and 4:30 pm"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Monday", "https://schema.org/Tuesday", "https://schema.org/Wednesday", "https://schema.org/Thursday", "https://schema.org/Friday"], "opens": "09:00", "closes": "17:00", "description": "Office hours for phone and email"}]
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": "Candy Cane Express 2026", "value": "Adults $29, children 4 to 16 $24, seniors $22, military $7, 3 and under free"},
                                   {"@type": "PropertyValue", "name": "Christmas Eve Pajama Train 2026", "value": "Adults $32, children 4 to 16 and seniors $25, military $18, lap toddlers $5"},
                                   {"@type": "PropertyValue", "name": "Sunday Brunch Train", "value": "Adults $62, children 4 to 16 $47, seniors 62 and up $54, military $22"},
                                   {"@type": "PropertyValue", "name": "Accessibility", "value": "Antique cars are not ADA compliant; ramp from parking lot to train; service dogs only"}]
    if 'WebPage' in ts: n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
    if 'BlogPosting' in ts or 'Article' in ts: n['dateModified'] = '2026-12-08T08:00:00-08:00'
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
              'NAMES={"xmas-2027":"Santiam Christmas trains 2027","steam-2027":"Steam rides with Porky","family-2027":"Kids holiday rides","pumpkin-2027":"Runaway Pumpkin Express","brunch":"Sunday Brunch Train","adult":"21 and over rides"}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Santiam Excursion Trains: Candy Cane Express, Pajama Train, Porky the steam engine and fares"'),
             ('"arkansas-missouri"', '"santiam-excursion"'), ('"amx-1"', '"amx-santiam-1"'), ('"ar-springdale"', '"or-lebanon"'),
             ('"Arkansas & Missouri Railroad"', '"Santiam Excursion Trains"'), ('"Springdale"', '"Lebanon"'), ('"Arkansas"', '"Oregon"'),
             ('"Pick at least one trip."', '"Choose at least one ride."'),
             ('"The trips, cars and fares for the A&M train: "', '"Christmas train times, steam rides and fares for Santiam Excursion Trains in Lebanon: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
SAMX = open('/tmp/s8_extra.txt').read()
EXTRA = SAMX[SAMX.index("<style id=\"amx-css-sam\">"):SAMX.rindex('</style>') + 8].replace('amx-css-sam', 'amx-css-santiam')
EXTRA = re.sub(r'\n\.sam-[\s\S]*?(?=</style>)', '\n', EXTRA).replace('.rtt-post.rtt-post .amx ul.sam-board>li{grid-template-columns:92px minmax(0,1fr)}\n', '')
EXTRA = EXTRA.replace('</style>', '''.set-slots a,.set-slots s{display:inline-block;margin:0 12px 5px 0;font-weight:800}
.set-slots a{color:var(--red)!important}
.set-slots s{color:#8a7f75;text-decoration-thickness:2px;font-weight:700}
.set-slots i{font-style:normal;font-weight:700;font-size:12.5px;color:var(--pine);text-transform:uppercase;letter-spacing:.04em}
.rtt-post.rtt-post .amx ul.set-board>li{grid-template-columns:104px minmax(0,1fr)}
.set-board b{font-size:19px!important}
@media (max-width:520px){.rtt-post.rtt-post .amx ul.set-board>li{grid-template-columns:1fr}}
</style>''')
assert 'sam' not in EXTRA.replace('amx-css-santiam', '')

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">\n' + toc + '\n' + xmas + story + trips + year + kids + before + people + near + share
       + MORE + src + faq
       + '\n\n<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-oregon"><span aria-hidden="true">&larr;</span> All train museums in Oregon</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book', 'Bring Rally', 'Get the book']:
    assert bad not in NEW.replace(LD, ''), bad
mine = xmas + story + trips + year + kids + before + people + share + src + faq
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', mine)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
open(W + 'body.html', 'w').write(NEW)
allv = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
print('words', len(allv.split()), 'bytes', len(NEW), 'faq', len(FAQ), 'removed Event nodes', nev)
