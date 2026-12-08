# Builds the Colebrookdale Railroad museum post body (Dec 8 2026). Facts from colebrookdalerailroad.com (excursions,
# train cars, FAQ, history, our impact, kids zone, Polar Bear, Snowflake and Winter Wonderland pages) and the
# railroad's FareHarbor calendars and booking pages, all read December 8, 2026.
# Usage: python3 build.py <old body.html> <out.html>
import json, re, sys, html as H, os
HERE = os.path.dirname(os.path.abspath(__file__))
SLUG = 'colebrookdale-railroad-boyertown-pennsylvania'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
AFF = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FH = lambda pk: f'https://fareharbor.com/embeds/book/colebrookdalerailroad/items/{pk}/?{AFF}'
RAW = lambda pk: FH(pk).replace('&amp;', '&')
XP = '/christmas-train-rides/pennsylvania/santas-polar-bear-express-boyertown'
XT = '/christmas-train-rides/pennsylvania/twas-the-night-before-christmas-boyertown'
NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
def bk(pk, label, k, cls='cbx-btn'):
    return f'<a class="{cls}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-cbx-book="{k}">{label}{NT}</a>'

head = f'''<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-{SLUG}" data-slug="{SLUG}" data-st="PA">
<nav class="rtt-mp-crumb" aria-label="Breadcrumb"><ol><li><a href="/train-museums">Train museums</a></li><li><a href="/museums/train-museums-pennsylvania">Pennsylvania</a></li><li><a href="/museums/train-museums-pennsylvania#city-boyertown">Boyertown</a></li><li aria-current="page">Colebrookdale Railroad</li></ol></nav><p class="rtt-post__meta"><span>Boyertown, Pennsylvania &middot; Updated December 8, 2026 &middot; {{MIN}} min read</span></p>'''
lede = '<p class="rtt-post__lede">The Colebrookdale runs restored, century-old passenger cars out of Boyertown into the Secret Valley, along the Ironstone and Manatawny creeks where Pennsylvania&rsquo;s iron industry began. Every trip goes out and comes back the same way, in one to two hours.</p>'

# ---------------------------------------------------------------- trains on sale
ROWS = [
 dict(k='winter-wonderland', cls='cbx-row--xmas', when='Dec 9 to 17', sub='6 dates, evenings', name='Winter Wonderland Adventure',
      p='A two-hour evening train with dinner served in the Lounge, Dining and Beaver cars, and Santa walking through every car with a gift for each child. Younger riders get to sit with him and take home a coloring book. Coach seats come without dinner; you can order snacks.',
      times='December 9, 10, 14, 15, 16 and 17, 6 to 8 pm. Dinner seats have to be booked at least 24 hours ahead.',
      fare=('$65 to $102', 'the range the railroad lists'), acts=[(567240, 'See dates and book')]),
 dict(k='twas', cls='cbx-row--xmas', when='Dec 11 and 18', sub='Friday nights', name='&rsquo;Twas the Night Before Christmas',
      p='Kids come in pajamas and one of Santa&rsquo;s helpers reads the poem on a 90-minute ride in the dark. The railroad says Santa himself may turn up with a gift for every child. No meals; first class is the Parlor Car only, for ages 13 and up.',
      times='5:00 and 8:00 pm each night. Pick the 5:00 train for small children.',
      fare=('$65', 'adults in coach, $55 ages 2 to 12'), acts=[(519379, 'See seats and book')], ours=(XT, 'Our full guide to this train')),
 dict(k='polar-bear', cls='cbx-row--xmas', when='Dec 12 to 24', sub='10 days, hourly', name='Santa&rsquo;s Polar Bear Express',
      p='The railroad&rsquo;s most popular train: one hour, Santa visiting each car with a gift for every child, letters to hand him, and a Colebrookdale coloring book with crayons. Free cocoa and Christmas cookies in the decorated yard before you board. This is not the licensed Polar Express.',
      times='December 12, 13, 19 and 20: 9 am, 11 am, 1, 3 and 5 pm, plus 7 pm on the Saturdays. December 21, 22 and 23: 10 am, noon, 2 and 5 pm. December 24: 10 am and noon.',
      fare=('$55 to $70', 'adults in coach, by date'), acts=[(519872, 'See seats and book')], ours=(XP, 'Our full guide to this train')),
 dict(k='snowflake', cls='', when='Dec 27 to 30', sub='Afternoons', name='Snowflake Special',
      p='The quiet week after Christmas: a 90-minute afternoon run through the valley in heated cars, no Santa and no meal, with drinks and light snacks to buy. Children under 13 ride anywhere except the Parlor Car.',
      times='Every day December 27 to 30 at 1:00 and 4:00 pm.',
      fare=('$50', 'adults, $25 ages 2 to 12'), acts=[(519876, 'See seats and book')]),
 dict(k='nye-dinner', cls='', when='Dec 31', sub='5 to 7 pm', name='New Year&rsquo;s Eve Dinner Celebration',
      p='A two-hour dinner train to see the old year out early enough that children can come. Dinner is served in the Dining, Lounge and Beaver cars; coach riders can buy snacks.',
      times='December 31, 5:00 to 7:00 pm.',
      fare=('$130', 'adults with dinner; coach $50'), acts=[(519867, 'See seats and book')]),
 dict(k='nye-champagne', cls='cbx-row--adult', when='Dec 31', sub='8:30 to 10 pm', name='New Year&rsquo;s Eve Hors d&rsquo;Oeuvres and Champagne',
      p='The grown-up one: 90 minutes with butler-passed hors d&rsquo;oeuvres and a champagne toast, for ages 13 and up.',
      times='December 31, 8:30 to 10:00 pm.',
      fare=('from $45', 'as the railroad lists it'), acts=[(776910, 'See seats and book')]),
 dict(k='snowflake-meals', cls='', when='Jan 15 to Mar 14', sub='Weekends, 2027', name='Snowflake Special with lunch, brunch or dinner',
      p='Winter&rsquo;s dining trains. Lunch runs most Saturdays at noon, brunch most Sundays at 10:30, both 90 minutes; the two-hour dinner trains leave Friday and Saturday evenings. The meal is served in the Dining, Lounge and Beaver cars; a coach seat is the cheapest way to simply ride.',
      times='Lunch: January 16, 23 and 30, February 6, 20 and 27, March 6 and 13. Brunch: January 17, 24 and 31, February 7, 21 and 28, March 7 and 14. Dinner: January 15, 16, 23, 29 and 30, February 6, 20, 26 and 27, March 6 and 12.',
      fare=('$35', 'adults in coach; from $70 with lunch'), acts=[(590699, 'Lunch'), (590474, 'Brunch'), (532038, 'Dinner')]),
 dict(k='valentine', cls='cbx-row--adult', when='Feb 11 to 14', sub='2027', name='Once Upon a Valentine',
      p='Valentine&rsquo;s week dining trains: dinner on four nights, a lunch on Saturday the 13th and a brunch on Sunday the 14th. Brunch and dinner are for ages 13 and up.',
      times='Dinner February 11 and 12 at 6 pm, February 13 and 14 at 5 pm. Lunch February 13 at 1 pm. Brunch February 14 at 10:30 am.',
      fare=('$10 to $140', 'the range the railroad lists'), acts=[(590662, 'Dinner'), (682678, 'Lunch'), (593786, 'Brunch')]),
 dict(k='secret-valley', cls='', when='Mar 13 to May 30', sub='Spring, 2027', name='Secret Valley Expedition',
      p='The everyday ride, back with the spring: brunch, lunch or dinner in the dining cars, or a plain seat in coach. Dinner runs are two hours; brunch and lunch are 90 minutes.',
      times='Dinner: March 13 and 26, April 3, 9, 10, 16, 17 and 23. Lunch: April 3, 10 and 17 at noon. Brunch: Sundays April 11 to May 30 at 10:30 am.',
      fare=('from $25', 'the no-meal trip, as listed'), acts=[(559523, 'Dinner'), (559517, 'Lunch'), (559546, 'Brunch')]),
 dict(k='cab', cls='cbx-row--adult', when='Jan 23 to May 1', sub='Saturdays, 18+', name='Ride or run the locomotive',
      p='Two for adults only, 18 and over. The Locomotive Express Cab Ride gives you a seat in the cab of the diesel; Engineer for a Day is an hour of hands-on lessons in the basics of running one. The railroad lists its cab rides from $250 and Engineer for a Day from $600.',
      times='Cab rides: Saturdays at noon and 5 pm. Engineer for a Day: Saturdays at 3 pm, and December 14 at 2:30 pm.',
      fare=('from $250', 'as the railroad lists cab rides'), acts=[(519800, 'Cab ride'), (519432, 'Engineer for a Day')]),
]
def row(r):
    acts = ''.join(bk(pk, lab, r['k'] + ('' if i == 0 else f'-{i}'), 'cbx-btn' if i == 0 else 'cbx-btn cbx-btn--line') for i, (pk, lab) in enumerate(r['acts']))
    ours = f'<a class="cbx-link" href="{r["ours"][0]}">{r["ours"][1]}</a>' if r.get('ours') else ''
    return (f'<li class="cbx-row {r["cls"]}" id="ride-{r["k"]}"><div class="cbx-when">{r["when"]}<small>{r["sub"]}</small></div>'
            f'<div><h3>{r["name"]}</h3><p>{r["p"]}</p><p class="cbx-times">{r["times"]}</p></div>'
            f'<div class="cbx-go"><p class="cbx-from"><b>{r["fare"][0]}</b>{r["fare"][1]}</p>{acts}{ours}</div></li>')
now = f'''<section class="rtt-mp-sec cbx" id="on-sale" aria-labelledby="cbx-now-h"><h2 id="cbx-now-h">Every Colebrookdale train you can book right now</h2>
<p>This is the whole list from the railroad&rsquo;s ticket calendar as of December 8, 2026, from this week&rsquo;s Christmas trains through the spring dining trains. All of them leave from and come back to the Boyertown yard. Fares are per person; senior fares (65 and over) are the same as adult fares or $5 to $10 less, and anyone under 2 needs a toddler ticket.</p>
<ol class="cbx-ledger" role="list">{''.join(row(r) for r in ROWS)}</ol>
<p class="cbx-fine">Tickets are sold by the railroad through FareHarbor, and the buttons open its booking page in a new tab. Rally may earn a commission, at no cost to you. Gift cards for train tickets are sold on the <a href="{FH(520195)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-cbx-book="gift-card">same ticket page{NT}</a>.</p></section>'''

# ---------------------------------------------------------------- fare finder
# per person: [adult 13-64, senior 65+, child 2-12, under 2]; None = ages 13 and up only
COACH = 'Coach: Deluxe Coach, Diplomat, Valhalla or Woodland'
RIDES = [
 dict(k='polar', n="Santa's Polar Bear Express", book=RAW(519872), cls=[
   dict(k='c', n=COACH, d='Snacks to buy'), dict(k='f', n='Family class: Dining Car or Beaver Car', d='Table service from the snack menu'), dict(k='p', n='First class: Parlor Car', d='Beer, wine or soda and dessert; all ages welcome. The Lounge Car is first class too, except on December 24')],
   tiers=[dict(d='December 12, 13, 19 or 20', c=[60,60,50,20], f=[65,65,55,30], p=[105,105,105,105]),
          dict(d='December 21, 22 or 23', c=[70,70,60,20], f=[80,80,65,30], p=[130,130,130,130]),
          dict(d='December 24', c=[55,55,45,20], f=[60,60,50,25], p=[105,105,105,105])]),
 dict(k='twas', n="'Twas the Night Before Christmas", book=RAW(519379), cls=[
   dict(k='c', n=COACH, d='Snacks to buy'), dict(k='f', n='Family class: Dining, Beaver or Lounge Car', d='Tables, snacks to buy'), dict(k='p', n='First class: Parlor Car', d='Ages 13 and up')],
   tiers=[dict(d='December 11 or 18', c=[65,65,55,20], f=[75,75,65,25], p=[105,105,None,None])]),
 dict(k='snow', n='Snowflake Special (Dec 27 to 30)', book=RAW(519876), cls=[
   dict(k='c', n='Coach or the Dining, Lounge and Beaver cars', d='No meal; snacks to buy'), dict(k='p', n='First class: Parlor Car', d='Champagne toast, hors d’oeuvres and dessert; ages 13 and up')],
   tiers=[dict(d='December 27 to 30', c=[50,45,25,15], p=[100,95,None,None])]),
 dict(k='nye', n="New Year's Eve Dinner Celebration", book=RAW(519867), cls=[
   dict(k='c', n='Coach: Deluxe Coach', d='No dinner; snacks to buy'), dict(k='f', n='Dinner: Dining, Lounge or Beaver Car', d='Dinner served at your table'), dict(k='p', n='First class: Parlor Car', d='Ages 13 and up')],
   tiers=[dict(d='December 31, 5 pm', c=[50,45,20,15], f=[130,125,80,20], p=[140,135,None,None])]),
 dict(k='lunch', n='Snowflake Special with lunch (Saturdays)', book=RAW(590699), cls=[
   dict(k='c', n='Coach: Deluxe Coach', d='No lunch'), dict(k='f', n='Lunch: Dining, Lounge or Beaver Car', d='Lunch served at your table'), dict(k='p', n='First class: Parlor Car', d='Ages 13 and up')],
   tiers=[dict(d='January 16 to March 13', c=[35,30,15,10], f=[70,65,40,20], p=[100,95,None,None])]),
 dict(k='brunch', n='Snowflake Special with brunch (Sundays)', book=RAW(590474), cls=[
   dict(k='c', n='Coach: Deluxe Coach', d='No brunch'), dict(k='f', n='Brunch: Dining, Lounge or Beaver Car', d='Brunch served at your table'), dict(k='p', n='First class: Parlor Car', d='Ages 13 and up')],
   tiers=[dict(d='January 17 to March 14', c=[35,25,15,10], f=[80,75,50,20], p=[100,95,None,None])]),
 dict(k='dinner', n='Snowflake Special with dinner (evenings)', book=RAW(532038), cls=[
   dict(k='c', n='Coach: Deluxe Coach', d='No dinner'), dict(k='f', n='Dinner: Dining, Lounge or Beaver Car', d='Dinner served at your table'), dict(k='p', n='First class: Parlor Car', d='No dinner; first-class offerings; ages 13 and up')],
   tiers=[dict(d='January 15 to March 12', c=[35,30,15,10], f=[100,95,60,20], p=[120,115,None,None])]),
]
def step(k, label, sub):
    mi = '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14"><path d="M2 7h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
    pl = '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14"><path d="M2 7h10M7 2v10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
    return (f'<div class="cbx-step" data-k="{k}"><span>{label}<small>{sub}</small></span><div><button type="button" data-d aria-label="One fewer {label.lower()}">{mi}</button>'
            f'<output aria-live="polite">0</output><button type="button" data-u aria-label="One more {label.lower()}">{pl}</button></div></div>')
money = lambda v: '13+ only' if v is None else f'${v}'
def cell(p):
    if not p: return ''
    if p[2] is None: return f'${p[0]} / ${p[1]}, ages 13 and up only'
    return ' / '.join(money(v) for v in p)
sheet_rows = []
for r in RIDES:
    for t in r['tiers']:
        sheet_rows.append(f'<tr><th scope="row">{H.escape(r["n"]).replace("&#x27;","&rsquo;")}<small>{t["d"]}</small></th><td>{cell(t.get("c"))}</td><td>{cell(t.get("f")) or "Same as coach"}</td><td>{cell(t.get("p"))}</td></tr>')
fares = f'''<section class="rtt-mp-sec cbx" id="fares" aria-labelledby="cbx-fares-h"><h2 id="cbx-fares-h">What your group will pay, car by car</h2>
<p>Colebrookdale prices every seat by the car you sit in, and the Polar Bear Express also changes price with the date. Pick a train and say who is coming, and the totals for each class of car appear side by side.</p>
<div class="cbx-ff" id="cbx-ff" hidden><h3>Fare finder</h3><p>Fares read from the railroad&rsquo;s ticket pages on December 8, 2026. The railroad notes its fares can vary, so the booking page has the final word.</p>
<div class="cbx-ff__grid"><div class="cbx-ff__sel"><div><label for="cbx-ride">Train</label><select id="cbx-ride"></select></div><div id="cbx-day-w"><label for="cbx-day">Day</label><select id="cbx-day"></select></div></div>
<fieldset><legend>Who is riding</legend><div class="cbx-pax">{step("a","Adults","13 to 64")}{step("s","Seniors","65 and over")}{step("c","Children","2 to 12")}{step("t","Toddlers","under 2")}</div></fieldset></div>
<div class="cbx-res" aria-live="polite"></div>
<div class="cbx-ff__act"><a class="cbx-btn" id="cbx-ff-go" href="{FH(519872)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo><span>Book this train</span>{NT}</a><p class="cbx-fine">Opens the railroad&rsquo;s FareHarbor page, where you pick your exact seats.</p></div></div>
<p id="cbx-ff-ns" class="cbx-fine">Turn on JavaScript for the fare finder; every fare is in the sheet below.</p>
<div class="cbx-sheet"><table><caption>Per person, in this order: adult 13 to 64 / senior 65+ / child 2 to 12 / under 2. Checked December 8, 2026, on the railroad&rsquo;s FareHarbor booking pages.</caption><thead><tr><th scope="col">Train and dates</th><th scope="col">Coach</th><th scope="col">Family or dining class</th><th scope="col">First class</th></tr></thead><tbody>{''.join(sheet_rows)}</tbody></table></div>
<p>Two worked examples. Two adults and two children on the Polar Bear Express pay $220 in coach on December 12, $260 on December 22 and $200 on Christmas Eve. The same family at a dinner table on New Year&rsquo;s Eve pays $420, or $140 in coach without dinner. The Winter Wonderland, Valentine and spring trains do not show per-seat fares until you choose seats, so they are not in the finder.</p>
<script type="application/json" id="cbx-fares">{json.dumps({"rides": RIDES}).replace("</", "<\\/")}</script></section>'''

# ---------------------------------------------------------------- the cars
cars = '''<section class="rtt-mp-sec cbx" id="cars" aria-labelledby="cbx-cars-h"><h2 id="cbx-cars-h">The cars, and which one to book</h2>
<p>The train is made of named cars, each restored on its own, and all of them are around a century old. You choose a car when you buy, and you get a numbered seat in it. Every car has big windows and access to the open car, and the railroad says no side of the train is the bad side. If you are booking a table, keep everyone&rsquo;s seat numbers on the same table number.</p>
<ul class="cbx-cars" role="list">
<li><div class="cbx-cls">First class<small>Usually ages 13 and up</small></div><dl>
<dt>Parlor Car <em>Storm King</em></dt><dd>Tables for two or four, a free glass of beer, wine or soda, small plates and dessert on most trips, and on some trips music from an 1898 player piano. Adults only except on some Christmas trains; on the one-hour Polar Bear Express children are welcome. No lunch or dinner is served here, even on dining trains.</dd>
<dt>Lounge Car <em>Maine Central</em></dt><dd>Tables for two. It works as a first-class car on some trains and a dining car on others, so check what your trip says.</dd></dl></li>
<li><div class="cbx-cls">Family and dining class<small>The cars with tables</small></div><dl>
<dt>Dining Car <em>Lion Gardiner</em></dt><dd>Tables for four. On brunch, lunch and dinner trains this is where the meal is served; on the Christmas trains without meals it becomes family class, with table service from the snack menu.</dd>
<dt>Beaver Car</dt><dd>Built in 1928 by the Pullman Company for the Pennsylvania Railroad, and the newest car in the train. Tables for two or four depending on the trip.</dd></dl></li>
<li><div class="cbx-cls">Coach<small>The cheapest seats</small></div><dl>
<dt>Deluxe Coach <em>Dawn Treader</em></dt><dd>Seats that flip so your group can face each other, and a steward in a white coat selling drinks and snacks.</dd>
<dt>Diplomat</dt><dd>An observation car Pullman built for the Wabash Cannonball, with large picture windows. You can watch its restoration progress over the seasons. It is not wheelchair accessible.</dd>
<dt>Valhalla</dt><dd>Still being restored, but dressed as the Christmas car for the holidays, with tables for four.</dd>
<dt>Woodland</dt><dd>A coach-class car used on the busy Christmas trains.</dd></dl></li>
</ul>
<p class="cbx-quiet">Up front is usually No. 7236, a diesel built by General Motors&rsquo; Electro-Motive Division in October 1959 as a GP9 for the Pennsylvania Railroad. It later worked for Penn Central and Conrail, spent years in a rock quarry, and reached Boyertown on January 19, 2016. Its partner, No. 5128, was built for the Southern Railway in 1974 and arrived in 2017. Heat in the cars comes from wood pellet stoves.</p></section>'''

# ---------------------------------------------------------------- kids
kids = f'''<section class="rtt-mp-sec cbx" id="kids" aria-labelledby="cbx-kids-h"><h2 id="cbx-kids-h">Riding with children</h2>
<p>For a first train ride with a toddler, the one-hour Polar Bear Express is the easy choice: short, busy, and Santa comes to your seat. School-age kids who can sit for longer do well on the 90-minute trains, and the 5:00 pm &rsquo;Twas the Night Before Christmas gets pajama-clad children home at a sane hour.</p>
<ul class="cbx-kid" role="list">
<li><b>Every child needs a ticket.</b> Ages 2 to 12 pay the child fare, and there is a toddler fare for anyone under 2.</li>
<li><b>First class is mostly grown-ups.</b> The Parlor Car is 13 and up on most trips; the Polar Bear Express is the exception, with all ages welcome in the Parlor and Lounge cars.</li>
<li><b>Use the restroom before you board.</b> The yard has restrooms; the ones on the train are limited.</li>
<li><b>No outside food.</b> A bottle of water is fine, and every car sells snacks and drinks.</li>
<li><b>Look out the window together.</b> The railroad lists eagles, red-tailed hawks, deer, turtles, foxes, turkeys, geese and ducks as regular sights, and the gift shop has a seek-and-find of things to spot along the tracks.</li>
<li><b>The train turns around.</b> It runs out for half the trip and back the same way, so if someone gets restless, the second half is the view they already liked.</li>
</ul></section>'''

# ---------------------------------------------------------------- the valley
YR = [
 ('1716', '', 'James Lewis &amp; Co. builds Poole Forge on the Manatawny Creek to refine pig iron from the Colebrook Dale furnace. The Potts family later owns it, and it closes in 1765.'),
 ('1720', '', 'Thomas Rutter builds the Colebrook Dale Furnace near Boyertown, Pennsylvania&rsquo;s first cold blast furnace, named after Abraham Darby&rsquo;s Coalbrookdale furnace in Shropshire, England. The same year his bloomery, the first ironworks in the colony, becomes Rutter&rsquo;s Forge. The railroad takes its name from the furnace.'),
 ('1745', '', 'The Potts family buys Rutter&rsquo;s Forge and renames it Pine Forge. It refines iron for more than a hundred years. At Pine Forge the railroad leaves the Manatawny and follows the Ironstone Creek north to Boyertown.'),
 ('1752', '', 'John Potts builds Pottsgrove Forge and his mansion, Pottsgrove Manor, at the Pottstown end of the line. Samuel McCall dams the Manatawny for Glasgow Forge, where a water-powered trip hammer was first worked by enslaved Africans.'),
 ('1835', '', 'The Colebrookdale Iron Company opens just south of Boyertown on Farmington Avenue. Its founder, Joseph Bailey, is the man who pushed hardest for a railroad.'),
 ('1860s', '', 'Civil War veterans dig the line&rsquo;s deep rock cuts by hand and go on strike at the size of the job. The cuts expose an ancient sea floor beside an ancient mountaintop from the supercontinent Pangaea; Temple University still sends geology classes to see them.'),
 ('1877', 'December 3', 'The Gable Brothers&rsquo; gristmill beside the track burns down, apparently set alight by a spark from a Colebrookdale locomotive.'),
 ('1917', '', 'Pullman builds the Loretto II, steel tycoon Charles M. Schwab&rsquo;s private car, for $150,000. Damaged by fire in 1983, it came to Boyertown on January 31, 2024, and is being restored.'),
 ('2012', '', 'The Colebrookdale Railroad Preservation Trust is founded to bring the forgotten line back. Today the trains carry more than 30,000 passengers a year.'),
]
valley = f'''<section class="rtt-mp-sec cbx" id="valley" aria-labelledby="cbx-valley-h"><h2 id="cbx-valley-h">What the Secret Valley has seen</h2>
<p>Few short rides pass this much history. The corridor runs past the sites of Pennsylvania&rsquo;s first ironworks, its first blast furnace and its first refinery forge, most of them owned at one time by the Potts family of Pottstown. The ore here was magnetic, which made it easy to find, and Thomas Edison rode the line every week for six years hunting for a particular ore for an invention.</p>
<ol class="cbx-yr" role="list">{''.join(f'<li><div class="cbx-yr__y">{y}{f"<small>{s}</small>" if s else ""}</div><p>{t}</p></li>' for y, s, t in YR)}</ol>
<p class="cbx-quiet">The Trust calls the land along the track the Secret Valley Natural, Recreation, and Heritage Area and is planning a trail so people can one day travel between Pottstown and Boyertown on foot, by bike and by canoe as well as by train. For now, trains leave only from Boyertown; the railroad says the rare train that starts in Pottstown is announced in its trip description.</p></section>'''

# ---------------------------------------------------------------- the year + alerts
SEASONS = [
 ('autumn', 'Autumn trains', 'Fall foliage tours, the Autumn Cider and Donut Express and Autumn Splendor dining trains'),
 ('easter', 'Easter Egg-Spress', 'Brunch, lunch, dinner or no-meal Easter trains'),
 ('family-days', 'Mother&rsquo;s Day and Father&rsquo;s Day', 'Mother&rsquo;s Day tea and brunch, Father&rsquo;s Day breakfast and beef and beer'),
 ('july4', 'July 4th Fireworks Express', 'The Independence Day evening train'),
 ('christmas-2027', 'Christmas 2027', 'Santa&rsquo;s Polar Bear Express and &rsquo;Twas the Night Before Christmas'),
 ('railbikes', 'Railbikes', 'Pedal rail bikes on the line, now leaving from Glasgow Grove in Pottstown'),
]
year = f'''<section class="rtt-mp-sec cbx" id="year" aria-labelledby="cbx-year-h"><h2 id="cbx-year-h">Through the year, and what is not on sale yet</h2>
<p>The railroad&rsquo;s ticket system keeps a train for nearly every season, but most of 2027 has no dates yet. Tick the ones you would ride and we will send a single email when their tickets open.</p>
<div class="cbx-year"><div><h3>Booking now</h3><ul class="cbx-sea" role="list">
<li><b>Christmas, through December 24</b><span>Winter Wonderland, &rsquo;Twas the Night Before Christmas, Polar Bear Express</span></li>
<li><b>Between the holidays</b><span>Snowflake Special, December 27 to 30; New Year&rsquo;s Eve dinner and champagne trains</span></li>
<li><b>Winter weekends</b><span>Snowflake Special lunch, brunch and dinner, January 15 to March 14</span></li>
<li><b>Valentine&rsquo;s week</b><span>Once Upon a Valentine, February 11 to 14</span></li>
<li><b>Spring</b><span>Secret Valley Expedition dining trains, March 13 to May 30</span></li>
<li><b>Saturdays, adults</b><span>Locomotive cab rides and Engineer for a Day, January 23 to May 1</span></li></ul></div>
<form class="cbx-alert" id="ticket-alerts" novalidate aria-labelledby="cbx-alert-h"><h3 id="cbx-alert-h">Not on sale yet</h3>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>{''.join(f'<label class="cbx-ck"><input type="checkbox" name="s" value="{k}" data-name="{H.unescape(n)}"{" checked" if k == "autumn" else ""}><span>{n}<small>{d}</small></span></label>' for k, n, d in SEASONS)}</fieldset>
<div class="cbx-alert__row"><label class="rtt-sr" for="cbx-email">Your email</label><input id="cbx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="cbx-btn"><span>Email me the dates</span></button></div>
<p class="cbx-alert__err" role="alert"></p><p class="cbx-fine" style="margin:10px 0 0">Free, from Rally Takes the Train, not the railroad. Unsubscribe anytime. <a href="/privacy">Privacy policy</a></p><p class="cbx-alert__ok" role="status" hidden></p></form></div></section>'''

# ---------------------------------------------------------------- visiting
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=Colebrookdale%20Railroad%2C%2064%20South%20Washington%20Street%2C%20Boyertown%2C%20PA%2019512'
MAP2 = 'https://www.google.com/maps/search/?api=1&amp;query=20%20E%20Philadelphia%20Ave%2C%20Boyertown%2C%20PA%2019512'
visit = f'''<section class="rtt-mp-sec cbx" id="visit" aria-labelledby="cbx-visit-h"><h2 id="cbx-visit-h">Boyertown on the day</h2>
<p>Boyertown is about an hour west of Philadelphia, and driving is the only practical way in; no train or bus goes there directly.</p>
<div class="cbx-addr"><div><h3>The yard and ticket station</h3><p>64 South Washington Street, Boyertown, PA 19512. Free parking in the main lot here.</p><a class="cbx-link" href="{MAP}" target="_blank" rel="noopener">Directions{NT}</a></div>
<div><h3>When the main lot fills</h3><p>At the busy fall and Christmas weekends, use the borough lot at 20 East Philadelphia Avenue, a short walk from the yard. The railroad posts a parking map.</p><a class="cbx-link" href="{MAP2}" target="_blank" rel="noopener">Directions{NT}</a></div></div>
<ul class="cbx-tips" role="list">
<li><b>Arrive 30 minutes early.</b> Tickets are held at will call in the yellow ticket station: give your name, with your booking email on your phone. Boarding starts about 15 minutes before departure, and trains leave on the minute.</li>
<li><b>Running late?</b> Call 610-367-0200 and press 3.</li>
<li><b>Bad weather.</b> Trains run rain or shine. In nasty weather the crew asks you to wait in your car after picking up tickets until the locomotive sounds its horn. Schedule changes go on the railroad&rsquo;s Facebook page.</li>
<li><b>Dining trains close early.</b> Meals are catered and chosen at checkout, so dining-class seats are not sold on the day; the railroad&rsquo;s pages say 24 to 48 hours ahead. Special diets are hard to meet, and the railroad does not promise against cross-contact with allergens.</li>
<li><b>Changing plans.</b> Call or email at least 24 hours before and the railroad will try to move you to another date. Inside 48 hours you get a credit, minus any meal. Once tickets are picked up they cannot be moved or refunded.</li>
<li><b>Wheelchairs and scooters.</b> The accessible car is being restored, so some wheelchairs and scooters cannot be carried for now. The platform has a ramp; mention anyone who needs help boarding when you book, or call 610-367-0200.</li>
<li><b>Pets.</b> Certified service dogs only.</li>
<li><b>Tips and the station.</b> Tips are welcome in cash. The station opens about an hour before each train for tickets, gift cards and the gift shop, and the office answers the phone Monday to Friday, 9 am to 4 pm.</li>
<li><b>Bring a toy.</b> This season the yellow ticket station is a Toys for Tots drop-off, before and after every train.</li>
</ul></section>'''

share = '''<aside class="cbx cbx-share" aria-labelledby="cbx-share-h" data-ke-skip><h2 id="cbx-share-h">Planning this with someone?</h2><p>Send them every train on sale and the fares by car in one link.</p><div class="cbx-share__b"><button type="button" class="cbx-btn" data-cbx-share="native" hidden>Share</button><button type="button" class="cbx-chip" data-cbx-share="copy">Copy link</button>''' + ''.join(f'<a class="cbx-chip" data-cbx-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms","email") else " target=\"_blank\" rel=\"noopener\""} href="#">{l}</a>' for k, l in [("sms","Text"),("whatsapp","WhatsApp"),("facebook","Facebook"),("pinterest","Pinterest"),("email","Email"),("x","X"),("threads","Threads"),("bluesky","Bluesky"),("reddit","Reddit")]) + '</div></aside>'

FAQ = [
 ("How much are Colebrookdale Railroad tickets?", "It depends on the train and the car. On the trains on sale December 8, 2026, an adult coach seat runs from $35 on the winter lunch, brunch and dinner trains to $70 on the Polar Bear Express just before Christmas, and a child&rsquo;s coach seat (ages 2 to 12) from $15 to $60. A dinner seat is $100 to $130 for an adult, and first class is $100 to $140. The fare finder on this page totals any group."),
 ("Does the Colebrookdale Railroad have senior tickets?", "Yes. Seniors are 65 and over. On the winter and New Year&rsquo;s trains the senior fare is $5 to $10 less than the adult fare, for example $45 instead of $50 on the Snowflake Special; on the Christmas trains it is the same as the adult fare."),
 ("What is the Colebrookdale Railroad schedule this winter?", "Christmas trains run through December 24, the Snowflake Special runs December 27 to 30 at 1 and 4 pm, two New Year&rsquo;s Eve trains run December 31, the Snowflake Special lunch, brunch and dinner trains run on weekends from January 15 to March 14, Valentine trains run February 11 to 14, and the spring Secret Valley Expedition runs March 13 to May 30."),
 ("How long is the train ride in Boyertown?", "Between one and two hours. The Polar Bear Express is one hour, most others are 90 minutes, and the dinner trains are two hours. Every trip runs out for half the time and comes back on the same track."),
 ("Where do you board the Colebrookdale Railroad, and where do you park?", "Trains board at the Boyertown yard, 64 South Washington Street, Boyertown, PA 19512, with free parking in the main lot. When it is full, the borough lot at 20 East Philadelphia Avenue is a short walk away. Arrive 30 minutes before departure."),
 ("Which car should I book on the Colebrookdale Railroad?", "Coach (the Deluxe Coach, Diplomat, Valhalla and Woodland) is cheapest. The Dining Car and Beaver Car have tables and are where meals are served on dining trains. The Parlor Car is first class with a drink and small plates, usually for ages 13 and up. The Lounge Car is first class or dining, depending on the trip."),
 ("Is there a dinner train in Boyertown?", "Yes. This winter there is the Winter Wonderland Adventure through December 17, the New Year&rsquo;s Eve Dinner Celebration, and Snowflake Special dinner trains on Friday and Saturday evenings from January 15 to March 12, then Secret Valley Expedition dinners in the spring. Dinner is served in the Dining, Lounge and Beaver cars."),
 ("Can children ride in first class on the Colebrookdale Railroad?", "Only on some Christmas trains. On the one-hour Polar Bear Express all ages are welcome in the Parlor and Lounge cars. On other trips the Parlor Car is for ages 13 and up."),
 ("Is the Colebrookdale Railroad wheelchair accessible?", "Not fully right now. The accessible car is being restored, so some wheelchairs and scooters cannot be carried. The boarding platform has a ramp, and the railroad asks you to note anyone who needs help boarding when you book, or to call 610-367-0200."),
 ("Can I cancel Colebrookdale Railroad tickets?", "Call or email at least 24 hours before your train and the railroad will try to move you to another date. Within 48 hours you get a credit, minus the cost of any meal. Once tickets have been picked up at the station they cannot be moved or refunded."),
 ("Does the Colebrookdale Railroad go to Pottstown?", "The line runs between Boyertown and Pottstown, but the passenger trains start and end in Boyertown and turn back partway. The railroad says a rare train from Pottstown would be noted in its trip description. Its railbikes now leave from Glasgow Grove in Pottstown."),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = '<h2 id="faq">Colebrookdale Railroad: 11 questions riders ask</h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'

toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [("on-sale", "Every train you can book now"), ("fares", "Fare finder and fare sheet"), ("cars", "The cars, and which to book"), ("kids", "Riding with children"), ("valley", "What the Secret Valley has seen"), ("year", "Through the year and ticket alerts"), ("visit", "Boyertown on the day"), ("nearby", "Rail stops nearby"), ("faq", "11 questions riders ask")]) + '</ol></nav>'

SRC = [
 ('https://www.colebrookdalerailroad.com/excursions/', 'Colebrookdale Railroad: excursions'),
 ('https://www.colebrookdalerailroad.com/train-cars/', 'Train cars and locomotives'),
 ('https://www.colebrookdalerailroad.com/frequently-asked-questions/', 'Frequently asked questions'),
 ('https://www.colebrookdalerailroad.com/history-2/', 'History of the Colebrookdale corridor'),
 ('https://www.colebrookdalerailroad.com/ourimpact/', 'Our impact: the Trust&rsquo;s story'),
 ('https://www.colebrookdalerailroad.com/secret-valley/santas-polar-bear-express/', 'Santa&rsquo;s Polar Bear Express'),
 ('https://www.colebrookdalerailroad.com/excursions/winter-wonderland-adventure-dinner-in-dining-class/', 'Winter Wonderland Adventure'),
 ('https://www.colebrookdalerailroad.com/excursions/snowflake-special/', 'Snowflake Special'),
 ('https://fareharbor.com/embeds/book/colebrookdalerailroad/items/', 'The railroad&rsquo;s FareHarbor ticket calendars and booking pages'),
]
src = '<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{t}{NT}</a></li>' for u, t in SRC) + '</ul><p>Trains, dates, times, fares and policies checked December 8, 2026.</p></details>'

# ---------------------------------------------------------------- old body: nearby section and the JSON-LD graph
OLD = open(sys.argv[1]).read()
near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', OLD).group(0)
near = re.sub(r'(<h2 id="nearby">)[\s\S]*?(<ul class="rtt-mp-near")', r'\1Rail stops nearby</h2><p>Pennsylvania Live Steamers in Collegeville is the closest at about 13 miles, and the Reading Railroad Heritage Museum in Hamburg tells the story of the company that later ran this line.</p>\2', near)
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', OLD).group(1))
STN = {"@type": "TrainStation", "@id": U + "#boyertown-yard", "name": "Colebrookdale Railroad, Boyertown yard", "address": {"@type": "PostalAddress", "streetAddress": "64 South Washington Street", "addressLocality": "Boyertown", "addressRegion": "PA", "postalCode": "19512", "addressCountry": "US"}, "geo": {"@type": "GeoCoordinates", "latitude": 40.33095, "longitude": -75.63606}}
def trip(k, name, desc, lo, hi, pk, dur):
    o = {"@type": "TouristTrip", "@id": f"{U}#trip-{k}", "name": name, "description": desc, "touristType": ["Families", "Rail fans"], "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": 1, "item": {"@id": STN["@id"]}}]}, "provider": {"@id": U + "#operator"}, "timeRequired": dur}
    if lo is not None: o["offers"] = {"@type": "AggregateOffer", "priceCurrency": "USD", "lowPrice": lo, "highPrice": hi, "url": RAW(pk), "availability": "https://schema.org/InStock"}
    return o
TRIPS = [
 trip('polar-bear', "Santa's Polar Bear Express", "A one-hour Christmas round trip from Boyertown with Santa visiting every car, a gift and a coloring book for each child, and cocoa and cookies in the yard.", 20, 130, 519872, "PT1H"),
 trip('twas', "'Twas the Night Before Christmas", "A 90-minute pajama train on Friday evenings with a reading of the poem.", 20, 105, 519379, "PT1H30M"),
 trip('winter-wonderland', "Winter Wonderland Adventure", "A two-hour Christmas dinner train with Santa in every car.", 65, 102, 567240, "PT2H"),
 trip('snowflake', "Snowflake Special", "A 90-minute afternoon ride between Christmas and New Year's.", 15, 100, 519876, "PT1H30M"),
 trip('nye-dinner', "New Year's Eve Dinner Celebration", "A two-hour New Year's Eve dinner train.", 15, 140, 519867, "PT2H"),
 trip('snowflake-meals', "Snowflake Special with lunch, brunch or dinner", "Winter weekend dining trains, January to March 2027.", 10, 120, 590699, "PT1H30M"),
 trip('secret-valley', "Secret Valley Expedition", "The spring brunch, lunch and dinner trains through the Secret Valley.", None, None, 559523, "PT2H"),
]
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'Museum' in ts:
        n['description'] = "The Colebrookdale Railroad is a nonprofit heritage railroad in Boyertown, Pennsylvania, running restored century-old passenger cars on round trips of one to two hours into the Secret Valley, the 1860s rail corridor along the Ironstone and Manatawny creeks through Pennsylvania's earliest ironworks."
        n['telephone'] = "+1-610-367-0200"
        n['openingHoursSpecification'] = [{"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Monday", "https://schema.org/Tuesday", "https://schema.org/Wednesday", "https://schema.org/Thursday", "https://schema.org/Friday"], "opens": "09:00", "closes": "16:00", "description": "Administration office by phone; the station opens about one hour before each train"}]
        n['priceRange'] = "$35 to $140 per adult"; n['currenciesAccepted'] = "USD"; n['isAccessibleForFree'] = False
        n['additionalProperty'] = [
          {"@type": "PropertyValue", "name": "Polar Bear Express fares, December 2026 (adult / senior / child 2-12 / under 2)", "value": "Coach $60/$60/$50/$20 on Dec 12, 13, 19, 20; $70/$70/$60/$20 on Dec 21 to 23; $55/$55/$45/$20 on Dec 24. First class $105 any age ($130 Dec 21 to 23)."},
          {"@type": "PropertyValue", "name": "'Twas the Night Before Christmas fares", "value": "Coach $65 adults and seniors, $55 children, $20 under 2; Dining, Beaver or Lounge $75/$75/$65/$25; Parlor $105, ages 13+"},
          {"@type": "PropertyValue", "name": "Snowflake Special fares, Dec 27 to 30", "value": "$50 adults, $45 seniors, $25 children, $15 under 2; Parlor $100/$95, ages 13+"},
          {"@type": "PropertyValue", "name": "Winter dining trains, Jan to Mar 2027", "value": "Coach $35 adults; lunch $70, brunch $80, dinner $100 adults in the dining cars; Parlor $100 to $120"},
          {"@type": "PropertyValue", "name": "Senior age", "value": "65 and over"},
          {"@type": "PropertyValue", "name": "Wheelchair access", "value": "Accessible car under restoration; some wheelchairs and scooters cannot be carried for now; ramp at the platform"},
          {"@type": "PropertyValue", "name": "Fares checked", "value": "2026-12-08"}]
        n['amenityFeature'] = [{"@type": "LocationFeatureSpecification", "name": x, "value": True} for x in ["Free parking", "Heated cars", "Dining cars", "First-class parlor car", "Snacks and drinks on board", "Restrooms in the rail yard", "Gift shop"]]
        n['containsPlace'] = [STN]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": x["@id"]}} for x in TRIPS]
    if n.get('@id', '').endswith('#operator'):
        n['foundingDate'] = "2012"; n['description'] = "The Colebrookdale Railroad Preservation Trust, a 501(c)(3) nonprofit founded in 2012, runs the Colebrookdale Railroad out of Boyertown, Pennsylvania."
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#on-sale .cbx-times", ".cbx-sheet table"]}
        n.pop('primaryImageOfPage', None)
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'; n.pop('image', None)
        n['keywords'] = "Colebrookdale Railroad tickets, Boyertown train ride, Boyertown Christmas train, Santa's Polar Bear Express, 'Twas the Night Before Christmas train, Boyertown dinner train, Snowflake Special, Secret Valley Expedition, Colebrookdale Railroad senior tickets, Parlor Car, Beaver Car, Woodland Car"
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
DROP = lambda n: n.get('@type') in ('Event', 'LearningResource', 'Quiz', 'VideoObject')
ld['@graph'] = [n for n in ld['@graph'] if not DROP(n)] + TRIPS
for n in ld['@graph']:
    for k in ('subjectOf',):
        pass
LDS = json.dumps(ld, ensure_ascii=False)
assert '"Event"' not in LDS, 'no exact Event type'
LD = '<script type="application/ld+json">' + LDS.replace('</', '<\\/') + '</script>'

CSS = open(os.path.join(HERE, SLUG + '.css')).read(); JS = open(os.path.join(HERE, SLUG + '.js')).read()
font = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&amp;display=swap">'
BODY = (toc + now + fares + cars + kids + valley + year + visit + near + share + src + faq
        + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-pennsylvania">Back to train museums in Pennsylvania</a></nav>' + LD)
txt = re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', head + lede + BODY); txt = H.unescape(re.sub(r'<[^>]+>', ' ', txt))
mins = max(1, round(len(txt.split()) / 230))
NEW = head.replace('{MIN}', str(mins)) + lede + '</div>\n<div class="rtt-post rtt-mu-page rtt-mp cbx-page">' + BODY + '</div>' + font + CSS + JS
open(sys.argv[2], 'w').write(NEW)
open(sys.argv[2] + '.faq.json', 'w').write(json.dumps(FAQ))
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', '', NEW)
bad = [w for w in ['—', '–', '!', 'magical', 'Magical'] if w in vis.replace('<!--', '')]
print('words', len(txt.split()), 'min', mins, 'bytes', len(NEW), 'bad', bad)
