# Saratoga Corinth & Hudson Railway: Dec 8 2026 upgrade into the A&M (amx) design under RULE ZERO and RULE ONE.
# Museum Verified, kids mode, own coloring book. Top block kept verbatim except book promos and dated lines.
# Photo gallery and Only here aside lifted whole. Flip book, Bring Rally along and Amazon card dropped.
import json, re, html as H
SLUG = 'saratoga-corinth-and-hudson-railway-new-york'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
W = '/home/claude/museum-work/' + SLUG + '/'
O = open(W + 'orig.html').read()
AM = open('/tmp/am_repair.html').read()
AMB = open(W + 'am.html').read()
CAL = json.load(open(W + 'cal12.json'))

def between(s, a, b, start=0):
    i = s.index(a, start); j = s.index(b, i) + len(b); return s[i:j]
def one(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:80]); return s.replace(old, new)

NT = '<span class="rtt-sr"> (opens in a new tab)</span>'
FHQ = '?asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FHB = 'https://fareharbor.com/embeds/book/corinthtrain/items/'
def fhu(pk, avail=None):
    return FHB + f'{pk}/' + (f'availability/{avail}/book/' if avail else 'calendar/2026/12/') + FHQ
def fh(pk, label, k, cls='amx-btn amx-btn--go', avail=None):
    return f'<a class="{cls}" href="{fhu(pk, avail)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{NT}</a>'
def fhi(pk, label, k, cls='amx-link'):
    return f'<a class="{cls}" href="{FHB}{pk}/{FHQ}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="{k}">{label}{NT}</a>'
ext = lambda href, label, cls='amx-link': f'<a class="{cls}" href="{href}" target="_blank" rel="noopener">{label}{NT}</a>'
al = lambda k, label: f'<button type="button" class="amx-btn" data-amx-alert="{k}">{label}</button>'
SITE = 'https://corinthtrain.com/'
RIDE = '/christmas-train-rides/new-york/candy-cane-express-corinth'
CDN = 'https://cdn.filestackcontent.com/'
CR = 'Photo: Saratoga Corinth &amp; Hudson Railway'
def fig(h, w, hh, alt, cap, width=1200):
    return (f'<figure class="amx-ph"><img src="{CDN}resize=width:{width}/rotate=deg:exif/{h}" width="{w}" height="{hh}" alt="{alt}" loading="lazy" decoding="async">'
            f'<figcaption>{cap} <span>{CR}</span></figcaption></figure>')

# ---------- top block: verbatim except book promos and dated lines ----------
top = O[:O.index('<div class="rtt-mp-adult"><!-- /rtt-post: flip book')]
k0 = top.index('<div class="kz-rally">'); k1 = top.index('<details class="kz-src">', k0)
card = top[k0:k1]
assert 'I ride a train in my book' in card and 'amazon.com' in card
card2 = re.sub(r'<a class="kz-btn kz-btn--ghost" href="https://www.amazon.com/dp/B0BLJG8VKL"[^>]*>Get the book</a>', '', card)
card2 = one(card2, '<h2 data-say>I ride a train in my book, too!</h2>', '<h2 data-say>Color the Corinth trains at home</h2>')
card2 = re.sub(r'<p data-say>In Rally Takes the Train, I take my very first train ride[\s\S]*?</p>',
               '<p data-say>In Corinth the trains roll past marshes and deep woods, and in December Santa rides along with candy canes and cocoa. The railway has its very own coloring book with its engines in it, so print it out and keep exploring at home.</p>', card2)
assert 'amazon' not in card2 and 'my book' not in card2, card2
top = top[:k0] + card2 + top[k1:]
top = one(top, '<img src="https://res.cloudinary.com/hxoymedx/image/upload/f_auto,q_auto,c_limit,w_800/v1791348614/Rally_Takes_The_Train.jpg" alt="Rally Takes the Train book cover: a watercolor corgi peeking from a red train" width="336" height="336" loading="lazy">',
          f'<img src="{CDN}resize=width:800/rotate=deg:exif/3Mqh6cJuQWm5lvNiucoC" alt="A green and yellow Alco diesel pulling the Christmas train through fresh snow near Corinth" width="336" height="336" loading="lazy" style="object-fit:cover">')
top = one(top, 'Updated October 19, 2026 &middot; 15 min read', 'Updated December 8, 2026 &middot; 17 min read')
top = one(top, '<dd>Autumn Explorer from $15, Pumpkin Picker from $30, Candy Cane Express adults $40, kids 12 and under $30</dd>',
          '<dd>Candy Cane Express from $40 adults and $30 kids 12 and under in standard coach; scenic and fall rides from $15</dd>')
top = one(top, 'Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.',
          'Fares from the railway&rsquo;s ride pages and FareHarbor booking calendar, checked December 8, 2026. Confirm before you go.')
assert 'amazon.com' not in top.lower() and 'rtt-s1' not in top and 'Rally_Takes_The_Train.jpg' not in top

# ---------- pieces lifted whole from the original ----------
ADULT0 = O.index('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">')
KIDCTA = re.search(r'<div class="rtt-mp-kidcta">[\s\S]*?</div>', O[ADULT0:]).group(0)
PH0 = O.index('<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">'); PH1 = O.index('<aside class="rtt-mp-unique', PH0)
PHOTOS = O[PH0:PH1].rstrip()
assert PHOTOS.endswith('</section>'), PHOTOS[-200:]
ONLY = between(O, '<aside class="rtt-mp-unique rtt-rv"', '</aside>').replace('class="rtt-mp-unique rtt-rv"', 'class="rtt-mp-unique amx-only"')
near = between(O, '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>')
near = re.sub(r'(<h2 id="nearby">)[\s\S]*?(</h2>)', r'\1Up the branch and over the mountains\2', near, count=1)
near = near.replace('class="rtt-mp-sec rtt-rv" aria-labelledby="nearby"', 'class="rtt-mp-sec amx" id="nearby-sec" aria-labelledby="nearby"', 1)
assert 'rtt-mp-near' in near
MORE = O[O.index('<div class="rtt-route-more">'):O.index('<details class="rtt-post__box rtt-mu-src">')]
assert 'rtt-mp-claim' in MORE and 'amazon' not in MORE.lower()

# ---------- departure board from the FareHarbor calendar (read Dec 8) ----------
DOW = {'09': 'Wed', '11': 'Fri', '12': 'Sat', '13': 'Sun', '16': 'Wed', '18': 'Fri', '19': 'Sat', '20': 'Sun'}
def tl(t):
    h = int(t[:2]); return f'{h - 12 if h > 12 else h} pm'
rows, nslots, slots_ld = [], 0, []
for wk in CAL['calendar']['weeks']:
    for d in wk['days']:
        av = [a for a in d['availabilities'] if a['start_at'][:10] >= '2026-12-09']
        if not av: continue
        day = d['at'][8:]
        chips = ''.join(f'<a class="amx-chip" href="{fhu(406203, a["pk"])}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-amx-book="ccx-{d["at"]}-{a["start_at"][11:13]}">{tl(a["start_at"][11:16])}{NT}</a>' for a in av)
        nslots += len(av)
        rows.append(f'<li><b>{DOW[day]} {int(day)}</b><span class="scx-chips">{chips}</span></li>')
board = ''.join(rows)

# ---------- 1. Christmas ----------
cars = [('Polar Palace', 'Standard coach, bus style two-by-two seats, winter wonderland theme, no open air access', '$40', '$30', '$18'),
        ('Adirondack Lodge', 'Standard coach with an Adirondack Christmas theme, new this year, no open air access', '$40', '$30', '$18'),
        ('Deluxe Coach McCoy Hicks', 'Big, roomy lounge style coach seats, general seating', '$45', '$35', '$18'),
        ('Lounge Car Spier Falls', 'Barrel chairs, general seating for about 45, good for big groups', '$45', '$35', '$18'),
        ('First Class', 'Tables for four with chosen seats; book all four as a private table for $200', '$50', '$40', 'not sold'),
        ('Private caboose', 'The whole vintage caboose for up to 15, with a coal stove and open air car access', '$890 for the car', '', ''),
        ('Private lounge, Adirondack Lodge', 'A heated lounge at the rear of the train for up to 15', '$850 for the lounge', '', ''),
        ('Locomotive cab seat', 'One VIP seat per trip, beside the crew', '$200', '', '')]
trs = ''.join(f'<tr><th scope="row">{n}<span>{d}</span></th>' + (f'<td>{a}</td><td>{c}</td>' if c else f'<td colspan="2">{a}</td>') + '</tr>' for n, d, a, c, l in cars)
xmas = f'''<section class="rtt-mp-sec amx amx-trips" id="christmas" aria-labelledby="scx-xmas-h"><h2 id="scx-xmas-h">Peppermint runs out of Corinth Station</h2>
<p>The railway&rsquo;s busiest month belongs to one train. The Candy Cane Express is a 60 minute Christmas ride into the Southern Adirondacks and back, in heated cars dressed with lights and garland, with elves aboard and Santa walking the aisle. Candy canes, cookies and hot chocolate come around for the kids. Every Candy Cane departure leaves from Corinth Station at 9 Railroad Place, and the trains run in all weather, snow included.</p>
<ol class="amx-list" role="list">
<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>8</b><span>days left</span></div><div class="amx-trip__b"><h3>The Candy Cane Express 2026</h3><p class="amx-trip__k">Season November 27 to December 20; still to run: Wednesday December 9 through Sunday December 20, with 5 and 7 pm trains on Wednesdays and Fridays and 1, 3, 5 and 7 pm trains on Saturdays and Sundays</p><p>You choose a car, not just a seat, so look at the table below before you click a time. Any child older than one needs a ticket on this train, because seats are limited; babies under one ride free on a grown-up&rsquo;s lap. The railway says the trains fill quickly.</p><p class="amx-trip__fare">Standard coach $40 adults 13 and up, $30 children 12 and under, $18 lap child 1 to 3 &middot; under 1 free</p><div class="amx-trip__act">{fh(406203, "See every Candy Cane time", "ccx-calendar")}<a class="amx-link" href="{RIDE}">Our Candy Cane Express ride page</a></div></div></li>
</ol>
<h3 class="amx-h3">Departures you can still book</h3>
<p>Every time below was open for booking on the railway&rsquo;s FareHarbor calendar when we checked on December 8, 2026. Tap a time to go straight to that train, where each car shows whether it still has room.</p>
<ul class="amx-time scx-board" role="list" aria-label="Candy Cane Express departures open on December 8, 2026">{board}</ul>
{fig("YzHgNinBTdulfgri5YGW", 1200, 800, "A dark green observation car trimmed with Christmas lights and wreaths, standing in snow at dusk with Santa at the window", "A lit observation car waits in the snow on a Candy Cane Express evening.")}
<h3 class="amx-h3" id="cars">Pick a car before you pick a time</h3>
<div class="amx-tbl scx-tbl"><table><caption class="rtt-sr">Candy Cane Express fares by car from the railway&#x27;s FareHarbor booking page, checked December 8, 2026</caption><thead><tr><th scope="col">Car</th><th scope="col">Adult 13+</th><th scope="col">Child 12 and under</th></tr></thead><tbody>{trs}</tbody></table></div>
<p class="amx-note">Lap children 1 to 3 ride for $18 in the standard coaches, the Deluxe Coach and the lounge car; First Class has no lap fare. Standard coaches have no door to the open air car. First Class, the coach and the lounge car do, so a bundled-up child can step out for cold air and a sip of cocoa. The Deluxe Coach price is the one on the booking page, $45 and $35, which is $5 more than the railway&rsquo;s ride page shows.</p>
<div class="amx-ph2">{fig("YBlSkZxDTuNyvJcBOx0u", 800, 600, "Santa leaning over a First Class table to talk with two small boys holding cookies and cocoa", "Santa visits the First Class tables.", 800)}{fig("v7dMPz4bQQuGETXaaKcS", 800, 600, "The conductor in his cap giving a thumbs up beside Santa on the snowy open air car", "The conductor and Santa on the open air car.", 800)}</div>
<p class="amx-note">Dates, times and open departures from the railway&rsquo;s FareHarbor calendar; fares by car from its FareHarbor booking page; car descriptions and the snow rule from its Candy Cane Express page and FAQ. Checked December 8, 2026. Booking through our FareHarbor buttons may earn Rally Takes the Train a small commission from FareHarbor at no cost to you.</p></section>
'''

# ---------- 2. Story ----------
posts = [('A-54.4', 'Corinth Station', 'Where every ride begins. The first station here went up in the 1890s and was replaced by a bigger one in 1911. That building came down in the early 2000s, on the spot where today&rsquo;s station stands.'),
         ('A-54.3', 'Palmer Falls Branch', 'A track drops down the hill to the old Corinth paper mill, built in 1869. The International Paper mill closed in 2003, and hundreds of jobs went with it.'),
         ('A-54', 'The old switching yard', 'Mill cars were sorted and stored here, and steam engines took on water and coal. A train collision happened on this spot in 1910.'),
         ('A-52.5', 'Sand loading docks', 'A side track let Corinth sand be loaded into rail cars. The wooden frame you pass is what is left of the docks.'),
         ('A-50.5', 'South Corinth', 'Site of the South Corinth station at Depot Road. The building was moved away and still stands as a private home.'),
         ('A-48.80', 'Greg&rsquo;s Bench', 'A bench for Greg Mackey, a neighbor who sat here to watch the trains. The engineer blows the whistle for him on every trip.'),
         ('A-47.39', 'King&rsquo;s Station', 'A little station moved down from farther up the line, now in a park owned by the Town of Greenfield, with a Delaware &amp; Hudson caboose built in the 1920s and restored by volunteers.')]
ledger = [('1864', 'The railway&rsquo;s own date for Dr. Thomas Durant&rsquo;s Adirondack Company line from Saratoga Springs toward North Creek; Wikipedia gives the building years as 1865 to 1871.'),
          ('1889', 'The Delaware &amp; Hudson takes control of the line, and formally merges the Adirondack Railway in 1902. It becomes the Adirondack Branch.'),
          ('1996', 'Warren County buys the part of the line inside its borders.'),
          ('1998', 'The Upper Hudson River Railroad starts the first tourist trains on the branch, running until 2010.'),
          ('2006', 'The Town of Corinth buys the southern end.'),
          ('2011', 'The Saratoga &amp; North Creek Railway begins service; it shuts down in 2018.'),
          ('2022', 'After several quiet years, the Saratoga Corinth &amp; Hudson starts excursions between Corinth and Greenfield behind Alco No. 5.'),
          ('2025', 'The D&amp;H Railway Historical Society saves RS3 No. 4085 and it moves to Corinth for restoration.'),
          ('2026', 'Albany Port SW9 No. 12 arrives in August, and an EMD GP38-2, No. 7309, joins the roster.')]
story = f'''<section class="rtt-mp-sec amx" id="story" aria-labelledby="scx-story-h"><h2 id="scx-story-h">Reading the line one milepost at a time</h2>
<p>Look out the right side of the train as it heads south and you will see small signs every mile with an A and a number. The railway&rsquo;s own mile post guide explains them: the A stands for Albany, and the number is the distance in miles from the old Delaware &amp; Hudson headquarters in Albany. Corinth Station sits at A-54.4. Everything you pass on the way to Greenfield is a piece of the town&rsquo;s working past, and the crew will point much of it out.</p>
<dl class="amx-roster scx-posts">{''.join(f'<div><dt><b>{a}</b><span>{b}</span></dt><dd>{c}</dd></div>' for a, b, c in posts)}</dl>
<p class="amx-note">Mileposts and their stories from the railway&rsquo;s Mile Post Guide on its Learn More page.</p>
<h3 class="amx-h3">Many hands on one roadbed from Durant&rsquo;s day</h3>
<p>The Adirondack Company, led by Dr. Thomas Durant, built this line to run from Saratoga Springs north to North Creek; the railway dates it to 1864. The Delaware &amp; Hudson later took it over and ran it for about a century as its Adirondack Branch, which is how the mileposts came to count from Albany. Ownership then split: Warren County bought its stretch in 1996 and the Town of Corinth bought the southern end in 2006. Two tourist railroads came and went first, the Upper Hudson River Railroad from 1998 to 2010 and the Saratoga &amp; North Creek Railway from 2011 to 2018.</p>
<p>Then the line went quiet until a family stepped in. The Saratoga Corinth &amp; Hudson Railway started as a family owned and operated railroad; with help from friends and relatives they rehabilitated the track and equipment and began offering rides in 2022, between Corinth and Greenfield, with the 1947 Alco plant switcher No. 5 up front. They have kept adding cars and engines since, and the schedule now runs from scenic trips to holiday trains, dinner rides, special events and weddings. Riders tend to remember the owner, who also works as conductor, and a crew that clearly enjoys sharing the train. The railway runs over a portion of the former branch, in the upper Hudson River region of the Adirondacks.</p>
<ul class="amx-time" role="list">{''.join(f'<li><b>{y}</b><span>{t}</span></li>' for y, t in ledger)}</ul>
<h3 class="amx-h3">The engines on the point</h3>
<p>The railway rotates its locomotives through the year&rsquo;s trains, and most of them came out of the American Locomotive Company plant in Schenectady.</p>
<dl class="amx-roster"><div><dt><b>Alco 5</b><span>1947 S-1, 660 hp</span></dt><dd>Built at Schenectady and completely original. The railway says it was the last locomotive to leave the factory, in 1989. It is the engine the cab ride is sold in.</dd></div>
<div><dt><b>D&amp;H 3021</b><span>1943 Alco S2</span></dt><dd>Built for the US Army.</dd></div>
<div><dt><b>SC&amp;H 3501</b><span>1951 Alco RS1, 1,000 hp</span></dt><dd>Worked for Dupont and the Department of Energy before Corinth.</dd></div>
<div><dt><b>D&amp;H 4085, 4103, 4118</b><span>1952 Alco RS3s, 1,600 hp</span></dt><dd>A matched trio of Delaware &amp; Hudson road switchers back at work on a former D&amp;H branch. No. 4085 was saved by the D&amp;H Railway Historical Society in 2025 after years of neglect; it is getting an extensive overhaul and the classic Lightning Stripe paint, with the railway hoping to run it by late 2026.</dd></div>
<div><dt><b>Albany Port 12</b><span>1953 EMD SW9</span></dt><dd>Built by General Motors for the Pennsylvania Railroad as No. 9122; the railway bought it in June 2026 and it arrived in August.</dd></div>
<div><dt><b>No. 7309</b><span>EMD GP38-2</span></dt><dd>Built for the Lehigh Valley as No. 322, then Delaware &amp; Hudson and Canadian Pacific 7309; reported acquired in August 2026.</dd></div></dl>
{fig("3Mqh6cJuQWm5lvNiucoC", 1200, 900, "A green and yellow striped Alco switcher leading a passenger train through deep snow in the woods", "A winter run behind one of the railway&#x27;s Alcos.")}
{ONLY}
</section>
'''

# ---------- 3. Booking: the rest of the year ----------
trips = f'''<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="scx-rides-h"><h2 id="scx-rides-h">Spring maple to October pumpkins</h2>
<p>Outside December the railway runs a long list of themed trains. These are the ones families ask about most, with the starting fares the railway lists. Most head about 6 to 12 miles south toward Greenfield and back; rides last 45 minutes to 1.5 hours.</p>
<ol class="amx-list" role="list">
<li class="amx-trip"><div class="amx-trip__n"><b>1</b><span>hour</span></div><div class="amx-trip__b"><h3>Scenic Express and the 1.5 hour Scenic Train Ride</h3><p class="amx-trip__k">Select days June to October; from $15</p><p>The plain ride, and the best first trip. The one hour Scenic Express goes to King&rsquo;s Station and back and is pitched at families with young children. The longer Scenic Train Ride runs to Greenfield, and some dates include a stop at King&rsquo;s Station that makes the outing about 2.5 hours. Pick First Class tables, coach, the lounge car, the caboose or the open air car right behind the engine, which is the loudest seat and the favorite of engine fans.</p><div class="amx-trip__act">{fhi(692326, "Scenic Express", "scenic-express")}{al("scenic", "Alert me for summer 2027")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>45</b><span>minutes</span></div><div class="amx-trip__b"><h3>Greenfield Flyer</h3><p class="amx-trip__k">From $10; boards at the Greenfield Caboose and King&rsquo;s Station, 4000 Route 9N, Greenfield</p><p>A short ride from the Greenfield end with the chance to sit in a real caboose. Good for toddlers and for anyone who wants to see King&rsquo;s Station and the 1920s D&amp;H caboose up close.</p><div class="amx-trip__act">{fhi(474111, "Greenfield Flyer", "greenfield-flyer")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>3</b><span>spring rides</span></div><div class="amx-trip__b"><h3>Leprechaun Limited, Cottontail Express and Maple in April</h3><p class="amx-trip__k">March weekends from $15; Cottontail from $25; the Hadley Express from $10</p><p>The Leprechaun Limited is a 1.5 hour winter ride to LaMothe Landing and back, with music and a sneaky leprechaun called Diesel McGreedy. The Cottontail Express rolls past the spring marshes and swamps. Once a year the railway runs north instead, the Maple in April Hadley Express to the Hadley-Luzerne maple festival, from either end.</p><div class="amx-trip__act">{fhi(429595, "Leprechaun Limited", "leprechaun")}{al("spring", "Alert me for spring 2027")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>90</b><span>minutes</span></div><div class="amx-trip__b"><h3>Autumn Explorer, Pumpkin Picker and Sasquatch Express</h3><p class="amx-trip__k">October; Autumn Explorer from $15, Pumpkin Picker from $30</p><p>The Autumn Explorer is the foliage ride to Greenfield; bring binoculars for the marsh birds. On the Pumpkin Picker every child picks a pumpkin at the patch and decorates it. The Sasquatch Express is a newer 1.5 hour family ride built around the legend.</p><div class="amx-trip__act">{fhi(404071, "Pumpkin Picker", "pumpkin")}{al("fall", "Alert me for fall 2027")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>1</b><span>seat per train</span></div><div class="amx-trip__b"><h3>Locomotive Ride</h3><p class="amx-trip__k">From $200; 1.5 hours</p><p>One rider sits beside the engineer in the cab of Alco 5, after a job briefing and with safety gear the crew issues. Cab riders arrive an hour before departure. Riders must be at least 10, or ride with an adult rider; children 13 and under can be accompanied by an adult for an added fee. It is loud in the cab.</p><div class="amx-trip__act">{fhi(357314, "Locomotive Ride", "cab")}</div></div></li>
<li class="amx-trip"><div class="amx-trip__n"><b>21</b><span>and over evenings</span></div><div class="amx-trip__b"><h3>Dinner and grown-up trains</h3><p class="amx-trip__k">LaMothe Landing Limited dinner train from $95 (13+, 3.5 hours); Moonlight Moonshine Express from $35 (21+)</p><p>The dinner train runs to LaMothe Landing, a 1790s farmhouse in Greenfield Center built by Revolutionary War veteran Noah Weed, for a catered dinner, music and lawn games. Sunset Limited beer and wine trains, a wine and chocolate ride and a Train to Oktoberfest round out the adult list.</p><div class="amx-trip__act">{ext(SITE + "all-activities/", "Every upcoming ride")}</div></div></li>
</ol>
<h3 class="amx-h3">Private cars and whole trains</h3>
<ul class="amx-dos" role="list"><li><b>Private cars start at $900 for up to 40 guests.</b> Birthdays, reunions, engagements and company outings; the railway can add trains for an event.</li><li><b>Up to 250 guests.</b> Weddings can ride to LaMothe Landing, which hosts up to 130 for a reception, and the railway works with venues such as Fossil Stone Vineyards.</li><li><b>Stationary rentals.</b> The cars can be rented for a meeting without moving.</li><li><b>Ask by email.</b> info@corinthtrain.com or (518) 222-9590.</li></ul>
<p class="amx-note">Ride names, starting fares and durations from the railway&rsquo;s activity pages and FareHarbor listings, checked December 8, 2026. Starting fares can change by date and car.</p>
</section>
'''

ycal = [('March', 'Leprechaun Limited weekends'), ('April', 'Cottontail Express and the Maple in April Hadley Express'),
        ('June to October', 'Scenic Express and scenic rides on select days, dinner and Moonlight Moonshine evenings'),
        ('October', 'Autumn Explorer, Pumpkin Picker and Sasquatch Express'), ('Thanksgiving weekend to Dec 20', 'The Candy Cane Express')]
opts = [('candy-2027', 'Candy Cane Express 2027', True), ('spring', 'Spring rides', False), ('scenic', 'Summer scenic rides', False), ('fall', 'Pumpkin and fall rides', False)]
year = f'''<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="scx-year-h"><h2 id="scx-year-h">The Corinth calendar</h2>
<p>The railway runs trains out of Corinth Station year round and posts each ride with its own dates on its booking calendar.</p>
<ul class="amx-cal" role="list">{''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a, b in ycal)}</ul>
<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="scx-alert-h"><h3 id="scx-alert-h">Hear when Corinth tickets open</h3><p>Candy Cane seats go first. Tick the trains your family would ride and we will send one short note when the dates go up.</p>
<fieldset><legend class="rtt-sr">Trains to hear about</legend>{''.join(f'<label><input type="checkbox" name="s" value="{v}"{" checked" if c else ""}><span>{l}</span></label>' for v, l, c in opts)}</fieldset>
<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Send me the dates</span></button></div><p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">This note comes from Rally Takes the Train, a family train guide, not from the railway. Unsubscribe with one click. <a href="/privacy">Our email privacy page</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>
'''

# ---------- 4. Kids, before you go, people, share ----------
kids = '''<section class="rtt-mp-sec amx" id="kids" aria-labelledby="scx-kids-h"><h2 id="scx-kids-h">Fitting the ride to the rider</h2>
<ul class="amx-age" role="list"><li><b>Under 1</b><span>Free on a lap. No car seats or strollers on board, so bring a carrier for the walk to the train.</span></li><li><b>1 to 3</b><span>A lap ticket on the Candy Cane Express ($18). One hour is about right for this age; pick a 1 or 3 pm train if bedtime matters.</span></li><li><b>4 to 9</b><span>Candy Cane in December, the Pumpkin Picker in October. Ask the crew about the mileposts and listen for the whistle at Greg&rsquo;s Bench.</span></li><li><b>10 and up</b><span>Old enough for the cab ride beside the engineer, and for the open air car on a cold night with a cocoa.</span></li></ul>
<p>Winter trains have no restroom on board, so a stop at the station before boarding saves trouble. On fall and summer rides there is one restroom on the train and a portable toilet at the station.</p></section>
'''
MAP = 'https://www.google.com/maps/search/?api=1&amp;query=9%20Railroad%20Place%2C%20Corinth%2C%20NY%2012822'
MAPG = 'https://www.google.com/maps/search/?api=1&amp;query=4000%20Route%209N%2C%20Greenfield%2C%20NY'
before = f'''<section class="rtt-mp-sec amx" id="before" aria-labelledby="scx-before-h"><h2 id="scx-before-h">Before you head up Route 9N</h2>
<div class="amx-depots"><div><h3>Corinth Station</h3><p>9 Railroad Place, Corinth, NY 12822. Candy Cane Express, scenic, holiday and dinner trains all board here. The railway describes Corinth as minutes from Saratoga and Lake George.</p>{ext(MAP, "Directions to Corinth Station")}</div><div><h3>King&rsquo;s Station, Greenfield</h3><p>4000 Route 9N, Greenfield, NY. Only the Greenfield Flyer boards here; every other ride passes it on the way.</p>{ext(MAPG, "Directions to King&rsquo;s Station")}</div></div>
<ul class="amx-dos" role="list"><li><b>Get there early.</b> The FAQ asks riders to arrive 45 minutes to an hour ahead; gates open an hour before departure, and Candy Cane trains board 15 minutes before. After check in you can wait in your warm car.</li><li><b>Late means missed.</b> The train leaves on time, in the railway&rsquo;s words you will literally miss it.</li><li><b>Snow does not stop it.</b> Trains run in all weather and there are no refunds for snow. Wear boots with grip, since surfaces can be slippery, and bring a hat and gloves for the open air car.</li><li><b>Snacks are fine.</b> On the Candy Cane Express you may bring your own drinks and snacks. On regular scenic trains a small cooler is allowed; specialty trains such as dinner and moonshine rides do not allow coolers.</li><li><b>Seats.</b> Coach and lounge seating is not assigned; arrive early if your group wants to sit together. First Class tables are assigned.</li><li><b>Mobility.</b> The crew can help riders with walking trouble and walkers; contact the railway ahead about other needs.</li><li><b>Gift shop.</b> The station shop sells hats and the railway&rsquo;s handmade wooden ornaments.</li><li><b>Contact.</b> (518) 222-9590 or info@corinthtrain.com.</li></ul>
</section>
'''
people = f'''<section class="rtt-mp-sec amx" id="people" aria-labelledby="scx-people-h"><h2 id="scx-people-h">The family behind the conductor&rsquo;s cap</h2>
<p>Saratoga Corinth &amp; Hudson Railway LLC is family owned and operated, and the line was put back in shape with help from friends and family. You support it by riding, by booking a private car or a charter for a birthday, wedding or company event, and by following the work on locomotive 4085 with the Delaware &amp; Hudson Railway Historical Society. Reviews on the railway&rsquo;s site keep coming back to the same thing: an owner who doubles as the conductor and tells the history of the area as you roll.</p>
<div class="amx-trip__act">{ext(SITE + "contact-us/", "Plan a private train")}{ext(SITE + "faqs/", "Railway FAQ")}</div></section>
'''
share = f'''<aside class="amx amx-share" aria-labelledby="scx-share-h" data-ke-skip><img src="{CDN}resize=width:800/rotate=deg:exif/ro3nWPoxREZKaUmTPGSw" alt="" width="800" height="600" loading="lazy" decoding="async"><div><h2 id="scx-share-h">Planning Candy Cane night with the cousins?</h2><p>Send the open times, the car prices and the arrive-early rule in one link.</p><div class="amx-share__b"><button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>''' + ''.join(
    f'<a class="amx-chip" data-amx-share="{k}" data-ke-skip data-no-rbo' + ('' if k in ('sms', 'email') else ' target="_blank" rel="noopener"') + f' href="#">{l}</a>'
    for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) + '</div></div></aside>\n'

srcs = [(SITE, 'Saratoga Corinth &amp; Hudson Railway official website'), (SITE + 'train-rides/the-candy-cane-express/', 'The Candy Cane Express'),
        (SITE + 'faqs/', 'Railway FAQs'), (SITE + 'learn-more/', 'Mile Post Guide (Learn More page)'), (SITE + 'about-us/', 'About the railway'),
        (SITE + 'lamothe-landing/', 'LaMothe Landing'), ('https://fareharbor.com/embeds/book/corinthtrain/items/406203/calendar/2026/12/?full-items=yes&amp;flow=no', 'Candy Cane Express on FareHarbor'),
        ('https://en.wikipedia.org/wiki/Saratoga_Corinth_and_Hudson_Railway', 'Saratoga Corinth and Hudson Railway on Wikipedia'),
        ('https://railpace.com/saratoga-corinth-hudson-railway/', 'Railpace Newsmagazine, February 2022 start-up report'),
        ('https://www.facebook.com/CorinthTrainRide', 'Saratoga Corinth &amp; Hudson Railway on Facebook')]
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>' + ''.join(f'<li><a href="{h}" target="_blank" rel="noopener">{t}{NT}</a></li>' for h, t in srcs)
       + '</ul><p>Christmas dates, open departures and fares by car come from the railway&rsquo;s FareHarbor calendar and booking page; rules from its ride pages and FAQ; mileposts from its Mile Post Guide; ownership dates from Wikipedia and Railpace. All checked December 8, 2026. The Saratoga Corinth &amp; Hudson team reviewed and approved our earlier guide on October 27, 2026.</p></details>')

FAQ = [
("Is the Candy Cane Express still running in 2026?", "Yes. The 2026 season runs to Sunday December 20. Trains still to run leave Corinth Station on December 9, 11, 12, 13, 16, 18, 19 and 20, at 5 and 7 pm on Wednesdays and Fridays and at 1, 3, 5 and 7 pm on weekends. All of them were open for booking on December 8."),
("How much is the Candy Cane Express in Corinth?", "It depends on the car. Standard coaches are $40 for adults 13 and up, $30 for children 12 and under and $18 for lap children 1 to 3. The Deluxe Coach and lounge car are $45 and $35, First Class tables $50 and $40, a private table of four $200, the private lounge $850, the private caboose $890 and the cab seat $200. Babies under 1 ride free on a lap."),
("Does my toddler need a ticket on the Candy Cane Express?", "Yes, any child older than 1 needs a ticket on the Candy Cane Express because seating is limited; lap tickets for ages 1 to 3 are $18. Under 1 rides free on an adult's lap. Car seats are only allowed with a purchased seat, and strollers are not allowed on board."),
("How long is the Candy Cane Express?", "About 60 minutes, from Corinth Station south into the Southern Adirondacks and back. Plan for arriving early too: gates open an hour before departure and the train boards 15 minutes before it leaves."),
("Is there a Christmas train near Saratoga Springs?", "Yes. The Candy Cane Express leaves from Corinth Station at 9 Railroad Place in Corinth, which the railway describes as minutes from Saratoga and Lake George. Santa, elves, candy canes, cookies and hot chocolate are part of the ride."),
("Does the Candy Cane Express run in the snow?", "Yes. The railway runs its trains in all weather, including snow, and it does not give refunds when it snows. Dress for cold and slippery footing."),
("Is there a Polar Express near Saratoga?", "The Saratoga Corinth & Hudson does not run THE POLAR EXPRESS. Its Christmas train is the Candy Cane Express, a one hour ride with Santa from Corinth."),
("Are there restrooms on the Candy Cane Express?", "No. The railway says winter trains have no restrooms on board, so use the facilities before boarding. Summer and fall trains have one restroom on board and a portable toilet at the station."),
("Can you ride in the locomotive?", "Yes. One VIP cab seat is sold per trip: $200 on the Candy Cane Express, and the Locomotive Ride in Alco 5 runs from $200 for 1.5 hours. Cab riders get a job briefing and safety gear, arrive an hour early and must be at least 10 or ride with an adult rider."),
("Where is the Saratoga Corinth & Hudson Railway?", "Trains board at Corinth Station, 9 Railroad Place, Corinth, NY 12822. The Greenfield Flyer is the exception; it boards at the Greenfield Caboose and King's Station, 4000 Route 9N in Greenfield. Call (518) 222-9590 with questions."),
("What locomotives does the Saratoga Corinth & Hudson run?", "Mostly Alcos: Alco 5, a 1947 S-1 built in Schenectady; D&H 3021, a 1943 S2 built for the US Army; SC&H 3501, a 1951 RS1 from Dupont and the Department of Energy; and Delaware & Hudson RS3s 4085, 4103 and 4118 from 1952. Albany Port SW9 No. 12, built in 1953 for the Pennsylvania Railroad, arrived in 2026, and an EMD GP38-2 No. 7309 was reported added that year."),
("What is the D&H 4085 project?", "D&H RS3 No. 4085, built in 1952, was saved by the Delaware & Hudson Railway Historical Society in 2025 after years of neglect and moved to Corinth. It is getting an extensive overhaul and the classic Lightning Stripe paint, and the railway hoped to have it running by late 2026."),
("What are the mileposts along the Corinth train line?", "Signs every mile on the right side heading south carry an A, for Albany, and the miles from the old Delaware & Hudson headquarters there. Corinth Station is A-54.4; the ride passes the Palmer Falls branch, old sand docks, South Corinth and Greg's Bench before King's Station at A-47.39."),
("Who owns the Saratoga Corinth & Hudson Railway?", "Saratoga Corinth & Hudson Railway LLC, which describes itself as family owned and operated. The family began rides in 2022 after rehabilitating the line and equipment with friends and relatives. The track itself is owned by the towns."),
("When was the Corinth railroad line built?", "The Adirondack Company, under Dr. Thomas Durant, built the line from Saratoga Springs to North Creek; the railway dates it to 1864. The Delaware & Hudson took control in 1889, and the route became its Adirondack Branch."),
("What other train rides does the railway offer?", "Scenic rides from $15 June to October, the Greenfield Flyer from $10, the Leprechaun Limited in March, the Cottontail Express and Maple in April Hadley Express in spring, the Autumn Explorer and Pumpkin Picker in October, plus dinner trains from $95 and 21+ evenings."),
("Can I book a private train in Corinth?", "Yes. Private cars start at $900 for up to 40 guests, the railway can host up to 250 and can run extra trains, and weddings can ride to LaMothe Landing in Greenfield Center. Email info@corinthtrain.com or call (518) 222-9590."),
("Can we bring food on the train?", "On the Candy Cane Express you may bring your own drinks and snacks. Regular scenic trains allow food and a small cooler; specialty runs such as dinner, Sunset Limited and Moonlight Moonshine trains do not allow coolers or outside food."),
("What train museums are near the Saratoga Corinth & Hudson Railway?", "The North Creek Depot Museum is about 33 miles north at the other end of Durant's line. The Rutland Railroad Museum in Vermont is about 48 miles away, the Cooperstown and Charlotte Valley Railroad about 72 miles and the Adirondack Railroad about 77 miles."),
]
esc = lambda s: s.replace('&', '&amp;').replace("'", '&#x27;')
faq = (f'<h2 id="faq">Corinth train questions, <em>{len(FAQ)} answered</em></h2><div class="rtt-post__faq">'
       + ''.join(f'<details id="faq-{i+1}"><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>')
toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('christmas', 'Candy Cane Express 2026'), ('cars', 'Cars and fares'), ('story', 'Mileposts and history'),
    ('photos', 'Photos'), ('rides', 'Rides the rest of the year'), ('year', 'Calendar and ticket alerts'), ('kids', 'Which ride for which child'),
    ('before', 'Before you go'), ('nearby', 'Nearby rail stops'), ('faq', 'Questions families ask')]) + '</ol></nav>'

# ---------- JSON-LD ----------
OLD_LD = re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', O)
ld = json.loads(OLD_LD.group(1))
ld['@graph'] = [n for n in ld['@graph'] if n.get('@type') != 'Event']
ST = {"@type": "TrainStation", "name": "Corinth Station", "address": {"@type": "PostalAddress", "streetAddress": "9 Railroad Place", "addressLocality": "Corinth", "addressRegion": "NY", "postalCode": "12822", "addressCountry": "US"}}
def off(p, name, url, av='InStock'): return {"@type": "Offer", "name": name, "price": p, "priceCurrency": "USD", "url": url, "availability": "https://schema.org/" + av}
FHU = FHB + '406203/calendar/2026/12/'
prov = {"@id": U + "#operator"}
trips_ld = [
 {"@type": "TouristTrip", "@id": U + "#trip-candy-cane", "name": "The Candy Cane Express 2026", "description": "60 minute Christmas train from Corinth Station into the Southern Adirondacks with Santa, elves, candy canes, cookies and hot chocolate in heated cars. November 27 to December 20, 2026; runs in all weather.", "touristType": ["Families", "Children"], "itinerary": ST, "provider": prov,
  "offers": [off(40, "Standard coach adult 13+", FHU), off(30, "Standard coach child 12 and under", FHU), off(18, "Lap child 1 to 3", FHU), off(45, "Deluxe Coach or lounge car adult", FHU), off(50, "First Class adult", FHU), off(200, "First Class private table for 4", FHU), off(890, "Private caboose up to 15", FHU), off(850, "Private lounge up to 15", FHU), off(200, "Locomotive cab seat", FHU)]},
 {"@type": "TouristTrip", "@id": U + "#trip-scenic", "name": "Scenic train rides from Corinth", "description": "One hour Scenic Express to King's Station and 1.5 hour rides to Greenfield and back, select days June to October.", "touristType": ["Families", "Railfans"], "itinerary": ST, "provider": prov,
  "offers": [off(15, "Scenic Train Ride, from", SITE + "all-activities/scenic-train-ride/")]},
 {"@type": "TouristTrip", "@id": U + "#trip-cab", "name": "Locomotive Ride in Alco 5", "description": "One rider per trip in the cab of 1947 Alco S-1 No. 5 with the engineer, 1.5 hours.", "touristType": ["Railfans"], "itinerary": ST, "provider": prov,
  "offers": [off(200, "Cab seat", SITE + "all-activities/locomotive-ride/")]}]
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'Museum' in ts or 'TouristAttraction' in ts:
        n['telephone'] = "+1-518-222-9590"; n['priceRange'] = "$10 to $50 per seat; private cars from $850"
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Wednesday", "https://schema.org/Friday"], "opens": "17:00", "closes": "20:00", "validFrom": "2026-12-09", "validThrough": "2026-12-18", "description": "Candy Cane Express departures at 5 and 7 pm"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Saturday", "https://schema.org/Sunday"], "opens": "13:00", "closes": "20:00", "validFrom": "2026-12-12", "validThrough": "2026-12-20", "description": "Candy Cane Express departures at 1, 3, 5 and 7 pm"}]
        n['additionalProperty'] = [{"@type": "PropertyValue", "name": "Candy Cane Express 2026", "value": "Standard coach $40 adult, $30 child 12 and under, $18 lap 1 to 3; Deluxe and lounge $45/$35; First Class $50/$40; under 1 free"},
                                   {"@type": "PropertyValue", "name": "Private cars", "value": "From $900 for up to 40 guests; trains host up to 250"},
                                   {"@type": "PropertyValue", "name": "Route", "value": "Corinth Station (milepost A-54.4) south to Greenfield, about 6 to 12 miles"}]
    if 'WebPage' in ts: n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
    if 'BlogPosting' in ts: n['dateModified'] = '2026-12-08T08:00:00-05:00'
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
              'NAMES={"candy-2027":"Candy Cane Express 2027","spring":"Spring rides","scenic":"Summer scenic rides","fall":"Pumpkin and fall rides"}'),
             ('arkansas-and-missouri-railroad-springdale', SLUG),
             ('"Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"', '"Saratoga Corinth & Hudson Railway: Candy Cane Express times and cars"'),
             ('"arkansas-missouri"', '"saratoga-corinth-hudson"'), ('"amx-1"', '"amx-scx-1"'), ('"ar-springdale"', '"ny-corinth"'),
             ('"Arkansas & Missouri Railroad"', '"Saratoga Corinth & Hudson Railway"'), ('"Springdale"', '"Corinth"'), ('"Arkansas"', '"New York"'),
             ('"Pick at least one trip."', '"Tick at least one train."'),
             ('"The trips, cars and fares for the A&M train: "', '"Candy Cane Express times, cars and fares from Corinth: "')]:
    assert a in JS, a[:50]; JS = JS.replace(a, b)
assert 'Springdale' not in JS and 'arkansas' not in JS.lower()
EXTRA = '''<style id="amx-css-scx">
.rtt-post.rtt-post .amx ul.amx-time{list-style:none!important;margin:18px 0 8px!important;padding:0!important;border-left:4px solid var(--red)}
.rtt-post.rtt-post .amx .amx-time>li{display:grid;grid-template-columns:64px minmax(0,1fr);gap:0 14px;margin:0!important;padding:9px 0 9px 16px!important;border-bottom:1px solid var(--rule)}
.rtt-post.rtt-post .amx .amx-time>li::before,.rtt-post.rtt-post .amx .amx-time>li::marker{content:none!important;display:none!important}
.amx-time b{font:800 23px/1.05 "Archivo",sans-serif!important;font-stretch:66%!important;color:var(--red);font-variant-numeric:tabular-nums}
.amx-time span{font-size:15.5px;line-height:1.5}
.rtt-post.rtt-post .amx ul.scx-board>li{grid-template-columns:86px minmax(0,1fr);align-items:center}
.scx-board b{font-size:20px!important}
.rtt-post.rtt-post .amx .scx-chips{display:flex;flex-wrap:wrap;gap:8px}
.rtt-post.rtt-post .amx .scx-posts>div dt b{font-variant-numeric:tabular-nums}
.rtt-post.rtt-post .amx .scx-tbl th span{display:block;font:400 13.5px/1.4 inherit;color:var(--ink);opacity:.8;margin-top:3px}
.rtt-post.rtt-post .amx .scx-tbl table{table-layout:fixed;width:100%;min-width:0}
.rtt-post.rtt-post .amx .scx-tbl td:last-child{font-size:18px;color:var(--ink)}
.rtt-post.rtt-post .amx .scx-tbl td[colspan]{font-size:15px;white-space:normal}
.rtt-post.rtt-post .amx .scx-tbl thead th:first-child{width:46%}
.rtt-post.rtt-post .amx .scx-tbl td,.rtt-post.rtt-post .amx .scx-tbl th{min-width:0;overflow-wrap:anywhere}
.rtt-post.rtt-post .amx .amx-ph2{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:18px 0}
.rtt-post.rtt-post .amx .amx-ph2 .amx-ph{margin:0}
@media (max-width:560px){.rtt-post.rtt-post .amx .amx-ph2{grid-template-columns:1fr}.rtt-post.rtt-post .amx ul.scx-board>li{grid-template-columns:1fr;gap:6px}.rtt-post.rtt-post .amx .scx-tbl thead th:first-child{width:52%}}
.rtt-post.rtt-post .amx a:not(.amx-btn):not(.amx-chip):not(.amx-link):not(.rtt-post__btn){color:var(--red)}
.rtt-post.rtt-post section.amx>h2 em,.rtt-post.rtt-post h2#faq em{font-style:normal}
#people .amx-trip__act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.amx-dos .amx-link,.amx-dos .amx-btn{margin-top:8px}
.rtt-post.rtt-post .amx-only{margin:22px 0 0}
</style>'''

NEW = (top + '<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult amx-page">\n' + toc + KIDCTA + '\n' + xmas + story + PHOTOS + trips + year + kids + before + people + near + share
       + MORE + src + faq
       + '\n\n<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-new-york"><span aria-hidden="true">&larr;</span> All train museums in New York</a></nav>\n</div>\n'
       + LD + '\n' + FONT + CSS + JS + REP + EXTRA + '\n' + XL)
for bad in ['rtt-s1', 'rtt-look-inside', 'rtt-mp-rally', 'amazon.com', '/coloring-pages', '—', '–', 'magical', 'Magical', 'I ride a train in my book', 'Bring Rally']:
    assert bad not in NEW.replace(LD, ''), bad
mine = xmas + story + trips + year + kids + before + people + share + src + faq
vis = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', mine)))
assert '!' not in vis, vis[vis.index('!') - 80: vis.index('!') + 20]
open(W + 'body.html', 'w').write(NEW)
allv = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', NEW)))
print('words', len(allv.split()), 'bytes', len(NEW), 'faq', len(FAQ), 'slots', nslots)
