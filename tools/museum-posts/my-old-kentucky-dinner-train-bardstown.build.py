# My Old Kentucky Dinner Train (Bardstown KY): Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Not Museum Verified, no kids mode, no custom coloring book of ours: flip book, Bring Rally along, Amazon card and the
# generic coloring pages box are dropped. Kept: crumb, meta, badges, highlights, glance, contact, passport row,
# don't miss, only here, nearby, more for train families, claim box, sources, cross-links.
import json, re, html as H
SLUG = 'my-old-kentucky-dinner-train-bardstown'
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
TAG = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHB = 'https://fareharbor.com/embeds/book/kydinnertrain/'
def fh(path, label, cls='amx-btn', key=''):
    return (f'<a class="{cls}" href="{FHB}{path}{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo'
            + (f' data-amx-book="{key}"' if key else '') + f'>{label}{NT}</a>')
SITE = 'https://www.kydinnertrain.com/'
WP = SITE + 'wp-content/uploads/sites/4088/'
FS = 'https://cdn.filestackcontent.com/'
def photo(src, w, h, alt, cap, credit='My Old Kentucky Dinner Train'):
    return (f'<figure class="amx-ph"><img src="{src}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>Photo: {credit}</span></figcaption></figure>')
P_SNOW = WP + '2020/04/001-RJC1940_snow7-hi-res-1.jpg'
P_CAR = FS + 'resize=width:1200/cN0MbgAQQzidMpadfmLs'
P_SANTA = FS + 'resize=width:1200/wQQgQ4QYuaV9SGZIfuqQ'
P_PJ = WP + '2020/04/NPE-1711-copy.jpg?w=1200'
P_ARMS = WP + '2026/04/IMG_9353.jpg?w=750'
XPAGE = '/christmas-train-rides/kentucky/north-pole-express-bardstown'
NPE, SSL = 351825, 721306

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
for piece in (hl, glance, contact, dm, only, more, claim, near):
    assert 'coloring' not in piece.lower() and 'amazon' not in piece.lower()

badges = one(badges, 'Excursions on scheduled dates; reservations required',
             'North Pole Express and Santa Streamliner in December 2026; dining trains most Fridays and Saturdays, reservations required')
hl = one(hl, '<li>Three 1940s dining cars</li>', '<li>Restored 1940s dining cars, tables of four</li>')
hl = one(hl, '<li>Two 1950s F-unit locomotives</li>', '<li>R. J. Corman locomotives up front</li>')
dm = one(dm, 'Three restored cars with linen tablecloths, the setting for every meal on board.', 'Restored cars with linen tablecloths and tables for four, the setting for every meal on board.')
dm = one(dm, '<li><b>The 1950s F-unit locomotives</b><span>Two streamlined diesels from the classic passenger era pull the train.</span></li>',
         '<li><b>The engines on both ends</b><span>Two R. J. Corman diesels, often split so one sits at each end of the train for the trip back.</span></li>')
glance = re.sub(r'(<dt>Hours</dt><dd>)[^<]*(</dd>)', r'\1No daily hours: dining trains run most Fridays and Saturdays all year, with special trains on other days. Reservations office Monday to Friday, 8 am to 5 pm Eastern. Check-in opens one hour before departure.\2', glance)
glance = re.sub(r'(<dt>Admission</dt><dd>)[^<]*(</dd>)', r'\1Adults 13 and up: lunch $96, dinner $116, murder mystery $149.50, bourbon (21+) $149.50, North Pole Express $89, Santa Streamliner $49. Children 5 to 12: lunch $63.50, dinner $76.50, North Pole Express $69, Santa Streamliner $39. Meal, soft drinks and tax included; tip and bar extra (posted December 8, 2026)\2', glance)
glance = re.sub(r'(<dt>Train rides</dt><dd>)[^<]*(</dd>)', r'\1Lunch (2 hours), dinner, bourbon and murder mystery (2.5 to 3 hours), Princess Tea Party and North Pole Express (1 hour 45 minutes), Santa Streamliner (about an hour, parked at the depot)\2', glance)
glance = re.sub(r'(<dt>Seasonal events</dt><dd>)[^<]*(</dd>)', r'\1North Pole Express, Santa Streamliner, Cozy Christmas trains, New Year&rsquo;s Eve, Valentine&rsquo;s and Galentine&rsquo;s, Princess Tea Party, Triwizard Trivia, Mother&rsquo;s Day and Father&rsquo;s Day\2', glance)
glance = re.sub(r'(<dt>Plan for</dt><dd>)[^<]*(</dd>)', r'\1About 3 to 3.5 hours with the hour of check-in the railroad asks for\2', glance)
glance = glance.replace('<dt>Best ages</dt>', '<dt>Accessibility</dt><dd>The railroad says it is happy to help guests who use a wheelchair or walker; tell staff when you book. Every dining car has a restroom.</dd><dt>Best ages</dt>')
assert '$116' in glance and 'wheelchair' in glance and 'Santa Streamliner' in glance
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
intro_old = near[near.index('<p>'):near.index('</p>') + 4]
near = one(near, intro_old, '<p>Bardstown pairs well with a second, very different train. The <a href="/museums/kentucky-railway-museum-new-haven">Kentucky Railway Museum</a> in New Haven, about 13 miles south, runs family excursions out of a depot museum. The <a href="/museums/la-grange-railroad-museum-kentucky">La Grange Railroad Museum</a>, about 41 miles away, costs nothing to visit and sits in a town where freight trains run down the middle of Main Street. The <a href="/museums/bluegrass-railroad-museum-versailles-kentucky">Bluegrass Railroad Museum</a> near Versailles is about 42 miles. Find the rest on our <a href="/museums/train-museums-kentucky">Kentucky train museum map</a>.</p>')
for s in ['kentucky-railway-museum-new-haven', 'la-grange-railroad-museum-kentucky', 'bluegrass-railroad-museum-versailles-kentucky', 'train-museums-kentucky']:
    assert ('href="/museums/' + s + '"') in O, s

# ---------- top ----------
pre = O[:O.index('<p class="rtt-mu-badges">')]
pre = re.sub(r'Updated October 19, 2026 &middot; \d+ min read', 'Updated December 8, 2026 &middot; 14 min read', pre)
assert 'December 8, 2026' in pre
lede = ('<p class="rtt-post__lede">My Old Kentucky Dinner Train is a sit-down restaurant on rails in Bardstown: restored 1940s dining cars, tables of four with linen, and a meal cooked aboard while the train runs 17.5 miles down R. J. Corman&rsquo;s Bardstown Line through Bernheim Forest and back. '
        'It has served riders since 1988. In December it adds two ways to meet Santa, the North Pole Express lunch-or-supper ride and the shorter Santa Streamliner, which never leaves the depot.</p>')
top = pre + badges + lede + prow + '</div>\n'

# ---------- 1. Christmas ----------
ss_slots = [('Thu, Dec 10', 2066745439), ('Thu, Dec 17', 2066755817), ('Tue, Dec 22', 2066756075)]
ss_btns = ''.join(fh(f'items/{SSL}/availability/{pk}/book/', f'{d}, 6 pm', 'amx-chip', 'santa-streamliner') for d, pk in ss_slots)
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="ky-xmas-h"><h2 id="ky-xmas-h">Santa at the table, two ways</h2>
<p>Most Santa trains ask kids to sit in a coach and wait for him to walk the aisle. In Bardstown he comes to a dining table set with a cloth, sits down, and stays long enough to sing. The railroad runs two holiday trains for families, and they are easy to confuse because both end with a sleigh bell from Santa and a punch in a North Pole Express ticket. The difference is food and motion: one is a full meal on a moving train, the other is cocoa and a cookie in a parked car.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>7</b><span>departures left, all full</span></div><div class="amx-trip__b"><h3>North Pole Express</h3><p class="amx-trip__k">1 hour 45 minutes, a 3-course meal, all ages; remaining 2026 dates Dec 13 (11 am, 4 pm), Dec 19 (11 am), Dec 20 (11 am, 4 pm) and Dec 23 (11 am, 4 pm)</p><p>Families visit Santa in the decorated depot first, with a 12-foot tree, a scavenger hunt and room for matching pajamas. On board, each table gets a three-course meal (the 2026 menu lists a Cozy Christmas pot roast and a &ldquo;Merry Me&rdquo; chicken for grown-ups, pot roast or chicken tenders for kids), while Santa works his way down the cars to chat, sing carols and pose for pictures. Homemade hot chocolate and a giant chocolate chip cookie close the ride, and back in the depot Santa hands out a bell from his sleigh. Kids&rsquo; tickets add an activity bag, a souvenir ticket, the railroad&rsquo;s own coloring book and crayons at the place setting, and a souvenir cocoa cup. When we checked on December 8, 2026, every remaining departure showed full in FareHarbor with a waitlist open. The railroad refunds up to 14 days out, so the waitlist is worth joining.</p><div class="amx-trip__act">{fh(f"items/{NPE}/calendar/2026/12/", "Join the waitlist", "amx-btn amx-btn--go", "north-pole-express")}<a class="amx-btn" href="{XPAGE}">Our North Pole Express guide</a></div></div></li>
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>3</b><span>evenings with seats</span></div><div class="amx-trip__b"><h3>Santa Streamliner</h3><p class="amx-trip__k">6 to 7 pm on Thursday, Dec 10, Thursday, Dec 17 and Tuesday, Dec 22, 2026; the train stays parked at the depot</p><p>The newer, simpler option, and on December 8 the one still selling. Nothing rolls: guests take a seat in a vintage dining car at the Bardstown depot, children find a coloring book at their place, and the crew serves the chef&rsquo;s hot chocolate with a jumbo chocolate chip cookie while Santa and the Conductor visit each table to talk, sing carols and read a story. Santa greets everyone in the depot before and after, and kids leave with an activity bag, a souvenir cup and his sleigh bell. FareHarbor listed adults at $49, children at $39 and a private table for two at $99 a person. A good fit for toddlers, or for anyone who wants Santa without a two-hour meal.</p><div class="amx-trip__act amx-chips">{ss_btns}</div><div class="amx-trip__act">{fh(f"items/{SSL}/calendar/2026/12/", "Santa Streamliner calendar", "amx-btn amx-btn--go", "santa-streamliner")}{ext(SITE + "santa-streamliner/", "Railroad&rsquo;s Santa Streamliner page", "amx-btn")}</div></div></li>
</ol>
<div class="amx-depots"><div>{photo(P_SANTA, 1200, 837, "Santa in a red suit and hat leaning across a linen-covered dining table to share a chocolate chip cookie with a smiling young boy in a blue robe, inside a wood-paneled vintage dining car", "Cookie time with Santa in one of the 1940s diners.", "My Old Kentucky Dinner Train via FareHarbor")}</div>
<div><h3>The grown-up Christmas trains</h3><p>From November 12 to December 20 the regular lunch and dinner trains become Cozy Christmas trains: garland in the cars, wassail, a blanket waiting at your seat and a three- or four-course holiday meal, ages 5 and up. The December 11, 12, 18 and 19 trains showed full or phone-only on December 8. The New Year&rsquo;s Eve train on December 31 at 6 pm, with a live band, a mock-midnight countdown on the train horn and a champagne toast, was also sold out.</p><h3>If every Santa seat is gone</h3><p>Leave your email in the <a href="#ticket-alerts">ticket alert</a> below for the 2027 dates. Close by this month: the Kentucky Railway Museum&rsquo;s <a href="/christmas-train-rides/kentucky/brunch-with-santa-new-haven">Brunch with Santa</a> in New Haven, 13 miles south, and <a href="/christmas-train-rides/kentucky/polar-express-train-ride-on-the-big-south-fork-scenic-railway-stearns">The Polar Express on the Big South Fork Scenic Railway</a> in Stearns. Every option is on our <a href="/blog/christmas-train-ride-kentucky">Kentucky Christmas train list</a>.</p></div></div>
<p class="amx-note">Dates, seat status and Santa Streamliner prices from the railroad&rsquo;s FareHarbor calendar and booking page; North Pole Express prices, what is included and the 2026 menu from kydinnertrain.com; all read December 8, 2026. Our older guide gave the North Pole Express as $89 from; that is the adult fare, and children 5 to 12 pay $69.</p></section>
'''

# ---------- 2. History ----------
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="ky-story-h"><h2 id="ky-story-h">A freight line that learned to cook</h2>
<p>The track under the dinner train is older than the idea of a dinner train by more than a century. The branch was built for the Bardstown &amp; Louisville Railroad, whose Bardstown depot dates to 1860, and it later became part of the Louisville &amp; Nashville&rsquo;s network. Passenger trains on the branch eventually stopped, and by the 1980s the line into Nelson County belonged to CSX.</p>
<p>On January 1, 1987, R. J. Corman Railroad Company bought the branch from CSX to keep freight moving. Then it tried something new for a short line: it set tables. The first dinner trains ran in the late summer of 1988, before the planned equipment was ready, with a single GP9 and two passenger cars. Corman bought two EMD FP7 cab units from Norfolk Southern, built for the Southern Railway&rsquo;s CNO&amp;TP as Nos. 6138 and 6141, repainted them and numbered them 1941 and 1940. By August 1989 the train ran in the shape riders remember for decades: two FP7s and three dining cars.</p>
<ul class="amx-cal" role="list">
<li><b>1860</b><span>The Bardstown &amp; Louisville Railroad&rsquo;s depot goes up in Bardstown.</span></li>
<li><b>1987</b><span>January 1: R. J. Corman buys the Bardstown branch from CSX.</span></li>
<li><b>1988</b><span>Late summer: the first dinner trains, one GP9 and two cars. On September 17 a rail photographer catches it coming home to Bardstown.</span></li>
<li><b>1989</b><span>The FP7s, Nos. 1940 and 1941, take over with three dining cars.</span></li>
<li><b>2020</b><span>Trains pause for Covid-19, after more than three decades of service.</span></li>
<li><b>Today</b><span>Restored 1940s diners behind two R. J. Corman 50th anniversary EMD GP locomotives, with a depot bar stocking more than 35 bourbons.</span></li></ul>
{photo(P_SNOW, 800, 533, "Silver and red streamlined diesel locomotive number 1940 leading a string of dining cars along snowy track lined with frosted trees", "FP7 No. 1940 bringing the dining cars through a Kentucky snowfall.")}
<p>The ride itself has not changed much. The train leaves the depot on North Third Street and runs 17.5 miles down the Bardstown Line to Limestone Springs Junction. Nobody gets off there: the two engines uncouple from one end and run around to the other to pull the train home, or on some days the crew splits them at the depot so one sits at each end for the whole trip. Along the way riders see the Jim Beam distillery, Four Roses, the house locals call Jesse James&rsquo; safe house, and the Jackson Hollow Trestle, the wooden bridge in Bernheim Forest that is the trip&rsquo;s best view.</p>
<p>Meals are cooked in the train as it moves. The railroad&rsquo;s own ride pages now say four restored 1940s dining cars make up the train (older listings say two or three, depending on the season), and that is part of what keeps the place booked: Rand McNally and USA Today named Bardstown the Most Beautiful Small Town in America in 2012, and Fodor&rsquo;s called it America&rsquo;s Best Small Town in 2014, so the train draws visitors who came for bourbon and stay for supper. When we first wrote this guide in October 2026, the train rated 4.5 of 5 on Tripadvisor over more than 500 reviews and ranked first among Bardstown restaurants there; its FareHarbor page showed 4.6 stars from 1,607 Google reviews on December 8. Riders write about attentive servers and huge portions; one drove nine hours from Florida for it, and another waited five years before booking three months ahead finally landed seats.</p>
<p class="amx-note">History from R. J. Corman&rsquo;s page on the dinner train, a 1988 to 1989 photo history posted to TrainOrders.com, American-Rails.com and the railroad&rsquo;s FAQ and ride pages, read December 8, 2026. Our older guide said two 1950s F-units pull the train; the railroad&rsquo;s current pages name two 50th anniversary GP locomotives, so we moved the FP7s into the history.</p>
</section>
'''
only2 = only.replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
dm2 = '<aside class="amx amx-dm" aria-label="Don&rsquo;t miss on My Old Kentucky Dinner Train">' + dm + '</aside>\n'

# ---------- 3. Booking ----------
def trip(n, unit, title, when, body, btns, xm=False):
    return (f'<li class="amx-trip{" amx-trip--xmas" if xm else ""}"><div class="amx-trip__n"><b>{n}</b><span>{unit}</span></div><div class="amx-trip__b"><h3>{title}</h3>'
            f'<p class="amx-trip__k">{when}</p><p>{body}</p><div class="amx-trip__act">{btns}</div></div></li>')
ways = ('<section class="rtt-mp-sec amx amx-trips" id="trips" aria-labelledby="ky-ways-h"><h2 id="ky-ways-h">Lunch, supper, a whodunit and a bourbon pour</h2>'
        '<p>Every regular trip is the same 35-mile run to Limestone Springs Junction and back; what changes is the meal, the show and who can come. The regular schedule is Fridays and Saturdays all year, with extra days for holidays and special trains. Dates below are what FareHarbor listed for early 2027 on December 8, 2026; December is essentially full.</p><ol class="amx-list" role="list">'
 + trip(3, 'courses', 'Lunch Train', 'Most Saturdays at 11 or 11:30 am, plus some Wednesdays at noon; ages 5 and up',
        'A three-course lunch with seafood, meat and vegetarian choices. The daylight trip is the one for scenery, since you cross the Jackson Hollow Trestle with the sun up. Adults $96, children 5 to 12 $63.50; January 2027 dates included the 16th, 23rd, 27th and 30th.',
        fh('items/351539/calendar/2027/01/', 'Lunch dates', 'amx-btn amx-btn--go', 'lunch'))
 + trip(4, 'courses', 'Dinner Excursion', 'Fridays at 6 pm, Saturdays at 4:30 or 5 pm; ages 5 and up',
        'The railroad&rsquo;s most popular trip: a four-course dinner from a seasonal menu (riders mention prime rib and Derby pie), with kids&rsquo; plates for 5 to 12. Adults $116, children $76.50. Flowers, desserts and premium appetizers can be ordered ahead for an anniversary.',
        fh('items/350343/calendar/2027/01/', 'Dinner dates', 'amx-btn amx-btn--go', 'dinner'))
 + trip(4, 'courses and a crime', 'Murder Mystery Dinner Train', 'Usually Friday 6 pm and Saturday 4:30 pm, a few weekends a month; ages 5 and up',
        'A four-course dinner while actors from a murder mystery theater company play out a crime through the cars and ask the tables to solve it. Adults $149.50, children $96. Early 2027 shows: January 22, 23, 29 and 30, February 19 and 20, March 5, 6, 26 and 27.',
        fh('items/351812/calendar/2027/01/', 'Mystery dates', 'amx-btn amx-btn--go', 'murder-mystery'))
 + trip(21, 'and up only', 'Bourbon Excursion', 'A few evenings a season: January 16 and March 19 and 20 in early 2027',
        'The bestseller: a four-course dinner paired with a bourbon tasting led by a guide the railroad bills as a master distiller or bourbon expert, plus souvenirs. $149.50 a person. A Wine Excursion with a local winery runs on the same pattern on some dates.',
        fh('items/351814/calendar/2027/01/', 'Bourbon dates', 'amx-btn amx-btn--go', 'bourbon'))
 + trip(3, 'course brunch', 'Princess Tea Party', 'March 13, 2027 at 10:30 am and 4 pm; all ages',
        'Kids come in gowns, meet the princesses (six of them, says the railroad&rsquo;s ride page) in the depot for face painting and activities, then board for a three-course brunch with a princess dining in their car, singing and reading a story. Each child&rsquo;s ticket includes a princess wand. Adults $116, children $76.50.',
        fh('items/411511/calendar/2027/03/', 'Tea Party dates', 'amx-btn amx-btn--go', 'princess'))
 + '</ol>' + photo(P_CAR, 1200, 800, "Long view down the aisle of a vintage dining car with dark wood paneling, brass lamps, red curtains and tables of four set with black cloths, red napkins and glassware", "Inside a dining car before boarding: every table seats four.", "My Old Kentucky Dinner Train via FareHarbor")
 + '<p>Holiday trains fill the rest of the year: Galentine&rsquo;s Girl&rsquo;s Night Out (February 5, 2027), Valentine&rsquo;s dinners on February 12 and 13 with a bottle of wine and two glasses for each couple, Mother&rsquo;s Day and Father&rsquo;s Day trains, Triwizard Trivia for wizard fans, and Thanksgiving dinner. For 24 or more guests paying together, the group liaison can reserve a whole car or the whole train for up to 240 people; call (502) 348-7300 or use the groups form.</p>'
 + '<div class="amx-trip__act">' + fh('items/351820/calendar/2027/02/', 'Valentine&rsquo;s dates', 'amx-btn', 'valentines') + fh('items/351832/calendar/2027/02/', 'Galentine&rsquo;s', 'amx-btn', 'galentines') + fh('items/205783/', 'Gift card', 'amx-btn', 'gift') + ext(SITE + 'groups/', 'Group events', 'amx-btn') + '</div></section>\n')

price_rows = [('Lunch Train', '$96', '$63.50', '$192', 'Three courses, about 2 hours, ages 5+'),
              ('Dinner Excursion', '$116', '$76.50', '$232', 'Four courses, about 2.5 hours, ages 5+'),
              ('Murder Mystery', '$149.50', '$96', '$299', 'Four courses and a live show, about 3 hours'),
              ('Bourbon Excursion', '$149.50', '21+ only', '$299', 'Four courses with a guided bourbon tasting'),
              ('Princess Tea Party', '$116', '$76.50', '$192.50', 'Brunch, princesses and a wand for each child'),
              ('North Pole Express', '$89', '$69', '$158', 'Three courses with Santa; under 2 on a lap free'),
              ('Santa Streamliner', '$49', '$39', '$99', 'Parked car, cocoa and a cookie with Santa'),
              ('New Year&rsquo;s Eve, Valentine&rsquo;s', '$149.50', '21+ only', '$299', 'Holiday dinners for adults')]
fares = ('<section class="rtt-mp-sec amx amx-cars" id="cars" aria-labelledby="ky-cars-h"><h2 id="ky-cars-h">What a seat costs, meal included</h2>'
 '<p>The price on the ticket covers the ride, the meal, every non-alcoholic drink and tax. What it leaves out is the tip for your server (parties of eight or more have a gratuity added when they book) and anything from the bar. A private table for two is priced per person and keeps a couple from sharing a four-top with strangers.</p>'
 + '<div class="amx-tbl"><table><caption class="rtt-sr">My Old Kentucky Dinner Train fares per person, as posted December 8, 2026</caption><thead><tr><th scope="col">Train</th><th scope="col">Adult 13+</th><th scope="col">Child 5 to 12</th><th scope="col">Private table, each</th><th scope="col">Notes</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td><td>{d}</td><td>{e}</td></tr>' for a, b, c, d, e in price_rows) + '</tbody></table></div>'
 + '<p>The only standing discount is for active military and veterans; the railroad does not offer senior or group discounts and does not post promo codes, so its email list is the place to watch for offers. Gift cards are good for five years. Payment is in advance by MasterCard, Visa, American Express or Discover. Refunds are full up to 14 days before the trip; inside 13 days you can reschedule or take a gift certificate instead, with a 35% fee inside 48 hours. Trip Protection, sold at checkout, lets you cancel for any reason until an hour before departure.</p>'
 + '<p class="amx-note">Fares from each ride page on kydinnertrain.com and, for the Santa Streamliner, its FareHarbor booking page; policies from the railroad&rsquo;s FAQ; all read December 8, 2026. Our older guide quoted &ldquo;from&rdquo; prices that were really the children&rsquo;s fares for lunch, dinner and the mystery train.</p></section>\n')

ycal = [('January to March', 'Lunch, dinner and murder mystery weekends, a bourbon night or two, and the Princess Tea Party in March'),
        ('February', 'Galentine&rsquo;s night out and Valentine&rsquo;s dinners on the 12th and 13th'),
        ('May', 'Mother&rsquo;s Day trains'),
        ('June to August', 'Father&rsquo;s Day, a Triwizard Trivia evening in August and the regular Friday and Saturday trains'),
        ('November', 'Thanksgiving dinner on the train; Cozy Christmas trains begin November 12'),
        ('December', 'North Pole Express, Santa Streamliner, Cozy Christmas and the New Year&rsquo;s Eve party train')]
opts = [('north-pole-2027', 'North Pole Express 2027', True), ('santa-streamliner-2027', 'Santa Streamliner 2027', True), ('princess', 'Princess Tea Party', False),
        ('murder-mystery', 'Murder mystery dates', False), ('bourbon', 'Bourbon nights', False), ('valentines', 'Valentine&rsquo;s dinners', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="ky-year-h"><h2 id="ky-year-h">The Bardstown dining calendar</h2>
<p>The train runs year-round, which is rare among Kentucky excursion railroads. The special trains rotate through the seasons like this.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="ky-alert-h"><h3 id="ky-alert-h">Get a nudge when Santa&rsquo;s 2027 seats open</h3><p>The North Pole Express filled every 2026 seat before December. Choose the trains you care about and we will send one short email when the railroad puts them on sale.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Tell me first</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a family train guide that is not part of My Old Kentucky Dinner Train or R. J. Corman. Unsubscribe from any note in one click. <a href="/privacy">How we handle email</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go ----------
kids = f'''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="ky-kids-h"><h2 id="ky-kids-h">Who fits which train: the age-5 rule</h2>
<p>This is a restaurant first, and the railroad keeps children under 5 off its regular lunch, dinner and mystery trains. Only the family trains, the North Pole Express, the Santa Streamliner, the Princess Tea Party and the occasional superhero ride, welcome every age. Trains billed 21 and up admit nobody 20 or younger.</p>
<ul class="amx-age" role="list"><li><b>Babies and toddlers</b><span>The Santa Streamliner: an hour, a parked train, cocoa and Santa. Under 2 can ride a lap on the North Pole Express without a ticket, but then gets no meal or souvenirs.</span></li>
<li><b>3 to 4</b><span>North Pole Express or the Princess Tea Party only. Kids&rsquo; tickets cover ages 3 to 12, and 2-year-olds who want their own seat and plate.</span></li>
<li><b>5 to 12</b><span>Everything except the 21-plus nights. The lunch train is the easiest start: two hours, daylight and a kids&rsquo; menu chosen at booking.</span></li>
<li><b>Teens</b><span>Adult fares from 13. The murder mystery is the one they talk about afterward.</span></li></ul>
<div class="amx-depots"><div>{photo(P_PJ, 1200, 800, "Smiling girl with glasses in green reindeer pajamas resting her arms on a dining car table by the window", "Pajamas are welcome on the North Pole Express.")}</div>
<div><h3>A game for the window seat</h3><p>Give the kids two jobs on the way out: count the warehouses of the distilleries you pass, and shout when the train starts across the Jackson Hollow Trestle. On the way back, watch for the moment at Limestone Springs Junction when the engines change ends.</p></div></div></section>
'''

MAP = 'https://www.google.com/maps/search/?api=1&amp;query=602%20North%203rd%20Street%2C%20Bardstown%2C%20KY%2040004'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="ky-before-h"><h2 id="ky-before-h">Check-in, dress and the table of four</h2>
<div class="amx-depots"><div><h3>The depot</h3><p>602 North Third Street, Bardstown, KY 40004, in the Eastern time zone. Pick up tickets at the counter inside an hour before departure; boarding is from the same building, which has a gift shop and a full bar. Trains leave right on time. {ext(MAP, "Open in Maps")}</p></div>
<div><h3>How seating works</h3><p>Every table seats four, as railroad diners always did. A party of two may share with another couple unless you buy a private table. Five splits three and two across the aisle; six fills a four-top and joins another pair. Larger guests can ask for tables 59 or 60 in the renovated 007 car, where two chairs slide farther from the table.</p></div></div>
<ul class="amx-dos" role="list"><li><b>Arrive 45 to 60 minutes early.</b> Check-in opens an hour ahead.</li><li><b>Dress up a little.</b> The railroad asks for business casual or dressy casual; it is not enforced at the door. Pajamas belong on the North Pole Express.</li><li><b>Pick your menu when you book.</b> Changes close 7 days before the trip; email reservations to change.</li><li><b>No outside food or drinks</b>, including birthday cakes; order flowers or desserts through the railroad.</li><li><b>Bring a light jacket.</b> The cars are climate controlled but can run cool.</li><li><b>Restrooms in every car.</b> Smoking, vaping and all tobacco are banned on the train and the property.</li><li><b>Wheelchairs and walkers.</b> Tell the staff when you book so they can help.</li><li><b>Service animals</b> under the ADA are welcome; read the service animal policy first.</li></ul>
<div class="rtt-mp-panel amx-glance">{glance}<p class="rtt-mp-checked">Times, prices and policies as the railroad posts them, checked December 8, 2026. Confirm before you go.</p>{hl}</div>{contact}</section>
'''

support = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="ky-people-h"><h2 id="ky-people-h">The servers, the chef and the kitchen car</h2>
<p>Reviews of this train tend to be about people: the server who remembered an anniversary, the kitchen crew turning out four courses in a moving car, the executive chef behind the seasonal menus. The railroad posts open jobs on its careers page. The best ways to support it are to ride, bring a group, tip well, and leave a review when you get home.</p>
<div class="amx-trip__act">{ext(SITE + "menu", "Current menu", "amx-btn")}{ext(SITE + "careers/", "Careers", "amx-btn")}{ext(SITE + "faq/", "Railroad FAQ", "amx-btn")}</div></section>
'''

share = f'''<aside class="amx amx-share" aria-labelledby="ky-share-h" data-ke-skip><img src="{P_ARMS}" alt="" width="750" height="563" loading="lazy" decoding="async"><div><h2 id="ky-share-h">Planning a Bardstown weekend with family?</h2><p>Send them the fares, the age rules and the Santa dates in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

osrc = between(O, '<details class="rtt-post__box rtt-mu-src">', '</details>')
olis = re.findall(r'<li>.*?</li>', osrc)
srcs = [(SITE + 'train-rides/north-pole-express/', 'North Pole Express'), (SITE + 'santa-streamliner/', 'Santa Streamliner'), (SITE + 'cozy-christmas/', 'Cozy Christmas'),
        (SITE + 'calendar/', 'Calendar and fares'), (SITE + 'faq/', 'FAQ'), (SITE + 'groups/', 'Group events'), (SITE + 'contact-us/', 'Contact and office hours')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(olis) + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">My Old Kentucky Dinner Train: {t}{NT}</a></li>' for h, t in srcs)
       + f'<li><a href="{FHB}{TAG}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>My Old Kentucky Dinner Train on FareHarbor{NT}</a></li>'
       + f'<li>{ext("https://www.rjcorman.com/companies/my-old-kentucky-dinner-train-0", "R. J. Corman: My Old Kentucky Dinner Train", "")}</li>'
       + f'<li>{ext("https://www.trainorders.com/discussion/read.php?11,5110660", "TrainOrders.com: Beginnings of one of the longest operating dinner trains", "")}</li>'
       + f'<li>{ext("https://www.american-rails.com/kytuckbardsdins.html", "American-Rails.com: Kentucky dinner train rides from Bardstown", "")}</li>'
       + '</ul><p>Dates, seat status, fares and policies come from the railroad&rsquo;s website and FareHarbor listings, read December 8, 2026; history from R. J. Corman, rail history sites and, first, Wikipedia. Photos are the railroad&rsquo;s own, from its website and FareHarbor.</p></details>')

FAQ = [
 ("Does My Old Kentucky Dinner Train have a Christmas train?", f"Yes, two. The North Pole Express is a 1 hour 45 minute ride with a three-course meal and Santa at every table; its remaining 2026 dates (December 13, 19, 20 and 23) were full with a waitlist on December 8. The Santa Streamliner is a one-hour visit with Santa in a parked dining car on December 10, 17 and 22 at 6 pm, and still had seats. See our <a href=\"{XPAGE}\">North Pole Express guide</a>."),
 ("Is there a Polar Express in Bardstown?", "Not by that name. The Bardstown train's Santa ride is the North Pole Express, with Santa visiting each table, cocoa, a cookie and a sleigh bell. The nearest licensed The Polar Express Train Ride in Kentucky runs on the Big South Fork Scenic Railway in Stearns."),
 ("How much does My Old Kentucky Dinner Train cost?", "Posted December 8, 2026, per person: lunch $96 adults and $63.50 children 5 to 12; dinner $116 and $76.50; murder mystery $149.50 and $96; bourbon $149.50 (21 and up); North Pole Express $89 and $69; Santa Streamliner $49 and $39. Meal, soft drinks and tax are included; tips and bar drinks are not."),
 ("What is the My Old Kentucky Dinner Train schedule?", "Regular trains run Fridays and Saturdays all year, usually lunch at 11 or 11:30 am and dinner at 6 pm Friday or 4:30 to 5 pm Saturday, with special trains on other days. The live calendar is on kydinnertrain.com, and the reservations office answers Monday to Friday, 8 am to 5 pm Eastern, at 502-348-7300."),
 ("How long is the My Old Kentucky Dinner Train ride?", "Lunch is about two hours; dinner and bourbon trains about two and a half; the murder mystery about three. The North Pole Express and Princess Tea Party run about 1 hour 45 minutes. The route is 17.5 miles each way to Limestone Springs Junction. Plan to arrive 45 to 60 minutes early."),
 ("Is there a dress code on My Old Kentucky Dinner Train?", "The railroad recommends business casual or dressier: collared shirts, polos or sweaters with slacks or khakis for men, dresses, skirts or dress slacks with a blouse for women, and dress shoes, loafers, sandals or boots. It is a request, not a boarding rule. Pajamas are welcome on the North Pole Express."),
 ("Is there a promo code for My Old Kentucky Dinner Train?", "The railroad does not publish promo codes. Its only standing discount is for active military and veterans; it does not offer senior or group discounts. Join its email list for special offers, and note that gift cards stay valid for five years."),
 ("Can kids ride My Old Kentucky Dinner Train?", "Children 5 and up can ride the lunch, dinner and murder mystery trains, with a kids' menu for ages 5 to 12. Under 5 are welcome only on family trains such as the North Pole Express, Santa Streamliner and Princess Tea Party. Bourbon, Valentine's and New Year's Eve trains are 21 and up."),
 ("What is the Santa Streamliner?", "A one-hour Santa visit in a vintage dining car that stays parked at the Bardstown depot, from 6 to 7 pm. Santa and the Conductor visit each table to chat, sing and read a story while the crew serves hot chocolate and a jumbo cookie. In 2026 it ran December 10, 17 and 22; adults $49, children $39."),
 ("Do you share a table on My Old Kentucky Dinner Train?", "Possibly. All tables seat four, so a couple may be seated across from another couple. To keep the table to yourselves, buy a private table for two, priced per person ($232 each at dinner, $158 each on the North Pole Express, as posted December 8, 2026)."),
 ("What is the My Old Kentucky Dinner Train cancellation policy?", "Full refunds up to 14 days before the trip. From 13 days out, tickets are not refundable but can be moved to a later date or a gift certificate, with a 35% fee inside 48 hours. Trip Protection, bought at checkout, allows a full refund, reschedule or gift card until one hour before departure."),
 ("Is My Old Kentucky Dinner Train wheelchair accessible?", "The railroad says it is happy to assist guests who use a wheelchair or walker; let staff know when you book. Each dining car has a restroom, and the cars are heated and air-conditioned. Service animals are welcome under the ADA."),
 ("What is the Bourbon Excursion?", "The railroad's bestseller: about two and a half hours, a four-course dinner and a bourbon tasting paired with the meal and led by a bourbon expert, plus souvenirs. Ages 21 and up, $149.50 a person as posted December 8, 2026; early 2027 dates included January 16 and March 19 and 20."),
 ("What will you see from My Old Kentucky Dinner Train?", "Kentucky countryside on R. J. Corman's Bardstown Line, the Jim Beam and Four Roses distilleries, the house known as Jesse James' safe house, and the wooden Jackson Hollow Trestle in Bernheim Forest. At Limestone Springs Junction the engines run around the train for the trip back."),
 ("Who owns My Old Kentucky Dinner Train?", "R. J. Corman Railroad Company, which bought the Bardstown branch from CSX on January 1, 1987 and started the dinner train in 1988. The first trains used one GP9 and two cars; FP7s Nos. 1940 and 1941 and three diners followed in 1989."),
 ("Can I book My Old Kentucky Dinner Train for a group?", "Yes. Groups of 24 or more paying together work with a group liaison on a contract, and the train can hold up to 240 guests, by the car or the whole train. Smaller parties book separately and ask to sit together under one name. Parties of eight or more have gratuity added."),
 ("How far is My Old Kentucky Dinner Train from Louisville?", "Bardstown is about 40 miles southeast of Louisville, roughly an hour's drive. The depot is at 602 North Third Street in Bardstown, and the train runs in Eastern time like Louisville."),
 ("What train attractions are near My Old Kentucky Dinner Train?", "The Kentucky Railway Museum in New Haven is about 13 miles south and runs family excursions, including Christmas trains. The La Grange Railroad Museum is about 41 miles away and the Bluegrass Railroad Museum near Versailles about 42."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = (f'<h2 id="faq">My Old Kentucky Dinner Train: <em>{len(FAQ)} questions riders ask</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ("christmas", "Santa trains"), ("story", "The railroad&rsquo;s story"), ("trips", "Lunch, dinner, specials"), ("cars", "Fares"),
    ("year", "Calendar and alerts"), ("kids", "Age rules"), ("before", "Before you go"), ("nearby", "Nearby"), ("faq", "Questions")]) + '</ol></nav>'

# ---------- JSON-LD ----------
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O).group(1))
OPID = None
for n in ld['@graph']:
    if n.get('@id', '').endswith('#operator'): OPID = n['@id']
OP = {"@id": OPID or (U + '#operator')}
def tt(idk, name, desc, url, dur, offers=None):
    n = {"@type": "TouristTrip", "@id": U + '#trip-' + idk, "name": name, "description": desc, "provider": OP, "touristType": "Families"}
    if dur: n["duration"] = dur
    if offers: n["offers"] = offers
    else: n["url"] = url
    return n
def offs(url, avail, rows):
    return [{"@type": "Offer", "name": nm, "price": p, "priceCurrency": "USD", "availability": avail, "url": url} for nm, p in rows]
trips = [
 tt('north-pole-express', 'North Pole Express', 'A 1 hour 45 minute Christmas ride from the Bardstown depot with a three-course meal, Santa at each table, hot chocolate, a cookie and a sleigh bell. Remaining 2026 dates December 13, 19, 20 and 23.', SITE + 'train-rides/north-pole-express/', 'PT1H45M',
    offs(FHB + f'items/{NPE}/', 'https://schema.org/SoldOut', [("Adult 13+", "89"), ("Child", "69"), ("Private table for two, per person", "158")])),
 tt('santa-streamliner', 'Santa Streamliner', 'A one-hour visit with Santa and the Conductor in a vintage dining car parked at the Bardstown depot, with hot chocolate and a jumbo cookie. December 10, 17 and 22, 2026 at 6 pm.', SITE + 'santa-streamliner/', 'PT1H',
    offs(FHB + f'items/{SSL}/', 'https://schema.org/InStock', [("Adult 13+", "49"), ("Child 5 to 12", "39"), ("Private table for two, per person", "99")])),
 tt('lunch', 'Lunch Train Excursion', 'Two-hour round trip with a three-course lunch cooked on board, ages 5 and up.', SITE + 'train-rides/lunch-excursion/', 'PT2H',
    offs(FHB + 'items/351539/', 'https://schema.org/InStock', [("Adult 13+", "96"), ("Child 5 to 12", "63.50")])),
 tt('dinner', 'Dinner Excursion', 'Two and a half hour round trip with a four-course dinner, ages 5 and up.', SITE + 'train-rides/dinner-excursion/', 'PT2H30M',
    offs(FHB + 'items/350343/', 'https://schema.org/InStock', [("Adult 13+", "116"), ("Child 5 to 12", "76.50")])),
 tt('murder-mystery', 'Murder Mystery Dinner Train', 'Four-course dinner with a live murder mystery show, about three hours.', SITE + 'train-rides/murder-mystery-train/', 'PT3H',
    offs(FHB + 'items/351812/', 'https://schema.org/InStock', [("Adult 13+", "149.50"), ("Child 5 to 12", "96")])),
 tt('bourbon', 'Bourbon Excursion', 'Four-course dinner with a guided bourbon tasting, ages 21 and up.', SITE + 'train-rides/bourbon-excursion/', 'PT2H30M',
    offs(FHB + 'items/351814/', 'https://schema.org/InStock', [("Adult 21+", "149.50")]))]
found = False
for n in ld['@graph']:
    ts = n.get('@type'); ts = ts if isinstance(ts, list) else [ts]
    if n.get('@id') == U + '#museum':
        found = True
        n['description'] = 'My Old Kentucky Dinner Train serves lunch and dinner in restored 1940s dining cars on R. J. Corman\'s Bardstown Line, a 17.5-mile run each way from the Bardstown depot through Bernheim Forest to Limestone Springs Junction, operating since 1988, with the North Pole Express and Santa Streamliner each December.'
        n.pop('openingHoursSpecification', None)
        n['telephone'] = '+1-502-348-7300'
        n['email'] = 'reservations@kydinnertrain.com'
        n['priceRange'] = '$39 to $149.50 per person'
        n['isAccessibleForFree'] = False
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": a, "value": b} for a, b in [
            ("North Pole Express 2026", "December 13 at 11 am and 4 pm, December 19 at 11 am, December 20 at 11 am and 4 pm, December 23 at 11 am and 4 pm; sold out with waitlist as of December 8, 2026; adults $89, children $69"),
            ("Santa Streamliner 2026", "December 10, 17 and 22 at 6 pm, stationary, about one hour; adults $49, children $39"),
            ("Lunch Train", "About 2 hours; adults $96, children 5 to 12 $63.50"),
            ("Dinner Excursion", "About 2.5 hours; adults $116, children 5 to 12 $76.50"),
            ("Murder Mystery Dinner Train", "About 3 hours; adults $149.50, children $96"),
            ("Bourbon Excursion", "Ages 21 and up; $149.50"),
            ("Ages", "5 and up on regular trains; all ages on family trains; 21 and up on bourbon, Valentine's and New Year's Eve"),
            ("Route", "17.5 miles each way on R. J. Corman's Bardstown Line to Limestone Springs Junction"),
            ("Reservations office", "Monday to Friday, 8 am to 5 pm Eastern")]]
        n['image'] = [FS + 'cN0MbgAQQzidMpadfmLs', FS + 'wQQgQ4QYuaV9SGZIfuqQ', P_SNOW]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": t["@id"]}} for t in trips]
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#christmas .amx-trip__k", "#cars caption"]}
    if 'BlogPosting' in ts or 'Article' in ts:
        n['dateModified'] = '2026-12-08'
        n['keywords'] = "My Old Kentucky Dinner Train, Bardstown dinner train schedule and prices, Bardstown Christmas train, North Pole Express Bardstown, Santa Streamliner, Bardstown dinner train dress code, KY dinner train promo code, bourbon train Kentucky, R. J. Corman Bardstown Line"
        n.pop('wordCount', None)
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
assert found
ld['@graph'] = [n for n in ld['@graph'] if n.get('@type') != 'Event'] + trips
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- CSS / JS from A&M ----------
FONT = between(AM, '<link rel="preconnect" href="https://fonts.googleapis.com">', 'display=swap">')
CSS = between(AM, '<style id="amx-css">', '</style>')
REP = between(AM, '<style id="amx-repair-css">', '</style>').replace('#rtt-mp-arkansas-and-missouri-railroad-springdale', '#rtt-mp-' + SLUG)
JS = between(AM, '<script id="amx-js">', '</script>')
REP = '\n'.join(l for l in REP.split('\n') if not any(k in l for k in ('rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'rtt-free', 'rtt-book')))
for a, b in [('NAMES={"fall":"Fall foliage trains","van-buren-winslow":"Van Buren to Winslow","springdale-van-buren":"Springdale to Van Buren","spring":"Spring trains and holidays","holiday-express":"Holiday Express 2027"}',
              'NAMES={"north-pole-2027":"North Pole Express 2027","santa-streamliner-2027":"Santa Streamliner 2027","princess":"Princess Tea Party","murder-mystery":"Murder mystery dates","bourbon":"Bourbon nights","valentines":"Valentine\'s dinners"}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"My Old Kentucky Dinner Train: Santa trains, fares and age rules in Bardstown"'),
             ('"arkansas-missouri"', '"ky-dinner-train"'), ('"amx-1"', '"amx-kydinner-1"'), ('"ar-springdale"', '"ky-bardstown"'),
             ('"Arkansas & Missouri Railroad"', '"My Old Kentucky Dinner Train"'), ('"Springdale"', '"Bardstown"'), ('"Arkansas"', '"Kentucky"'),
             ('"Pick at least one trip."', '"Choose at least one train."'),
             ('"The trips, cars and fares for the A&M train: "', '"Fares, Santa dates and the age rules for the Bardstown dinner train: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-kydt">
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
.amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-post.rtt-post .amx .amx-trip__n b{font-size:clamp(30px,6vw,44px)}
.rtt-post.rtt-post.amx-page .amx-depots .amx-ph img{width:100%;height:auto}
.rtt-post.rtt-post.amx-page .amx-depots h3{margin-top:0}
.rtt-post.rtt-post.amx-page .amx-chips{margin-top:10px}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp amx-page">' + toc + xmas + story + only2 + dm2 + ways + fares + year + kids + before + support + near + share + '</div>\n'
       + '<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">' + more + claim + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-kentucky"><span aria-hidden="true">&larr;</span> All train museums in Kentucky</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com/dp', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book']:
    assert bad not in NEW.replace(LD, ''), bad
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
open(W + 'body.html', 'w').write(NEW)
print(len(NEW), NEW.count('asn=fhdn'), len(FAQ))
