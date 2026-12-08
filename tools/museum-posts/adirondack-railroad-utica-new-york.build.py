# Builds the Squarespace post body for /museums/adirondack-railroad-utica-new-york (Dec 8 2026).
# Input: the post body as it stood (python3 build.py <old body.html> <out.html>). The crumb, date line, lede, the
# shared timetable and ticket panel and the nearby list are kept from the old body; everything else is new.
# Facts come from adirondackrr.com (trip pages, FAQ, history, contact, Nov 9 2026 news post) and the railroad's
# FareHarbor ticket system (company adirondackrr), all checked December 8, 2026.
import json, re, sys, html as H, os
HERE = os.path.dirname(os.path.abspath(__file__))
OLD = open(sys.argv[1]).read()
OUT = sys.argv[2]
SLUG = 'adirondack-railroad-utica-new-york'
U = 'https://www.rallytakesthetrain.com/museums/' + SLUG
AFF = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd&amp;full-items=yes&amp;flow=no'
FH = lambda pk: f'https://fareharbor.com/embeds/book/adirondackrr/items/{pk}/?{AFF}'
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
def book(pk, label, key, cls='adk-btn adk-btn--go'):
    return f'<a class="{cls}" href="{FH(pk)}" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo data-adk-book="{key}">{label}{SR}</a>'
def alert(key, label='Email me when 2027 dates open', cls='adk-btn'):
    return f'<button type="button" class="{cls}" data-adk-alert="{key}">{label}</button>'
X = {  # our Christmas ride pages for this railroad
    'polar': '/christmas-train-rides/new-york/polar-express-train-ride-utica',
    'return': '/christmas-train-rides/new-york/return-santa-to-the-north-pole-utica',
    'xmas': '/christmas-train-rides/new-york/adirondack-christmas-train-utica',
    'santa': '/christmas-train-rides/new-york/santa-train-thendara',
    'tupper': '/christmas-train-rides/new-york/tupper-lakes-adirondack-christmas-train',
}

# ---------------------------------------------------------------- the head, kept from the old body
i0 = OLD.index('<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-' + SLUG + '"')
i1 = OLD.index('<!-- /rtt-post: flip book sits outside the article styles -->')
head = OLD[i0:i1]
head = head.replace('<li>Bikes ride free</li>', '<li>Bikes and canoes welcome</li>')
assert head.count('12 min read') == 1
head = head.replace('12 min read', '18 min read')
assert '<li>Bikes and canoes welcome</li>' in head
old_park = '<dt>Parking</dt><dd>Easy-access parking at stations</dd>'
assert head.count(old_park) == 1
head = head.replace(old_park, '<dt>Parking</dt><dd>Several lots around Utica&rsquo;s Union Station, which fill on Polar Express nights; parking at Thendara and Tupper Lake stations</dd>')
fonts = '<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&amp;family=Nunito:wght@400;600;700&amp;family=Overpass:wght@500;700;800;900&amp;display=swap" rel="stylesheet">'

# ---------------------------------------------------------------- the strip map
ST = [  # north at the top
    ('tupper', 'Tupper Lake', '37 Depot Street'),
    ('sabattis', 'Sabattis', 'The wetland'),
    ('bigmoose', 'Big Moose', 'Near the top, 2,035 ft'),
    ('carter', 'Carter Station', 'Pumpkin patch'),
    ('thendara', 'Thendara', 'Old Forge, 52 miles up'),
    ('otter', 'Otter Lake', 'Moose River'),
    ('remsen', 'Remsen', 'Where Webb began'),
    ('holland', 'Holland Patent', 'Halloween train'),
    ('utica', 'Utica', 'Union Station'),
]
IDX = {k: n for n, (k, _, _) in enumerate(ST)}
LANES = [  # (label, from, to, kind) kind: out = time off the train, ab = out and back aboard, ev = holiday or evening
    ('High Peaks Limited', 'utica', 'tupper', 'out'),
    ('The Gateway', 'utica', 'thendara', 'out'),
    ('Fall Gateway', 'utica', 'thendara', 'ab'),
    ('Mountaineer', 'thendara', 'tupper', 'out'),
    ('Big Moose Explorer', 'thendara', 'bigmoose', 'ab'),
    ('Pumpkin Train', 'thendara', 'carter', 'ev'),
    ('Otter Lake Explorer', 'thendara', 'otter', 'ab'),
    ('Tupper Lake Explorer', 'tupper', 'sabattis', 'ab'),
    ('Halloween Train', 'holland', 'remsen', 'ev'),
    ('Polar Express', 'utica', 'holland', 'ev'),
]
TOP, GAP, X0, LW = 178, 62, 152, 22
def map_svg():
    W = X0 + 26 + LW * len(LANES)
    Hh = TOP + GAP * (len(ST) - 1) + 30
    y = lambda k: TOP + GAP * IDX[k]
    s = [f'<svg viewBox="0 0 {W} {Hh}" role="img" aria-labelledby="adk-map-t adk-map-d" class="adk-map__svg">',
         '<title id="adk-map-t">The Adirondack Railroad line and the trips on it</title>',
         '<desc id="adk-map-d">A strip map of the line with north at the top. From the bottom: Utica, Holland Patent, Remsen, Otter Lake, Thendara near Old Forge, Carter Station, Big Moose, Sabattis and Tupper Lake. '
         'Beside it, a bar for each trip shows the stretch it covers: the High Peaks Limited runs the whole line from Utica to Tupper Lake; the Gateway and the Fall Gateway run Utica to Thendara; the Mountaineer runs Thendara to Tupper Lake; '
         'the Big Moose Explorer, Pumpkin Train and Otter Lake Explorer start at Thendara; the Tupper Lake Explorer runs Tupper Lake to Sabattis; the Halloween train runs Holland Patent to Remsen; and the Polar Express leaves Utica.</desc>']
    # the track: a double rail with ties
    y0, y1 = y('tupper'), y('utica')
    s.append(f'<g class="adk-trk"><path d="M{X0-5} {y0-14}V{y1+14}M{X0+5} {y0-14}V{y1+14}"/>' + ''.join(f'<path d="M{X0-9} {yy}h18"/>' for yy in range(y0 - 10, y1 + 14, 9)) + '</g>')
    for k, name, note in ST:
        yy = y(k)
        big = k in ('utica', 'thendara', 'tupper')
        s.append(f'<g class="adk-st{" adk-st--big" if big else ""}"><circle cx="{X0}" cy="{yy}" r="{9 if big else 6}"/>'
                 f'<text x="{X0-20}" y="{yy-2}" text-anchor="end" class="adk-st__n">{name}</text>'
                 f'<text x="{X0-20}" y="{yy+15}" text-anchor="end" class="adk-st__d">{note}</text></g>')
    for n, (lab, a, b, kind) in enumerate(LANES):
        x = X0 + 30 + LW * n
        ya, yb = sorted((y(a), y(b)))
        s.append(f'<g class="adk-ln adk-ln--{kind}"><path d="M{x} {ya}V{yb}"/><circle cx="{x}" cy="{ya}" r="4.5"/><circle cx="{x}" cy="{yb}" r="4.5"/>'
                 f'<text transform="translate({x+4} {TOP-22}) rotate(-90)">{lab}</text></g>')
    s.append('</svg>')
    return ''.join(s)
legend = ('<ul class="adk-key" role="list">'
          '<li><i class="adk-key__sw adk-key__sw--out"></i>A day out: you get off and spend hours in Old Forge or Tupper Lake</li>'
          '<li><i class="adk-key__sw adk-key__sw--ab"></i>Out and back: you stay aboard while the train turns around</li>'
          '<li><i class="adk-key__sw adk-key__sw--ev"></i>Holiday trains with a stop, or the Polar Express</li></ul>')
line = f'''<section class="rtt-mp-sec adk adk-line" id="line" aria-labelledby="adk-line-h"><h2 id="adk-line-h">One line, three front doors</h2>
<div class="adk-line__g"><div class="adk-line__t"><p>The Adirondack Railroad is a single track that starts in the Mohawk Valley at Utica&rsquo;s Union Station and climbs north into the Adirondack Park. Every trip runs out and back on some stretch of it. So the planning comes down to two questions: which station is closest to you, and how much of the line your crew can sit through.</p>
<p><b>Utica</b> is the front door for people coming off the Thruway, and the only station for the Polar Express. <b>Thendara</b>, a mile south of Old Forge and 52 miles up the line, is where the short family trips begin. <b>Tupper Lake</b>, at the top, has its own Sunday Explorer and the far end of the two long day trips.</p>
<p>The map shows which stretch each trip covers. Long bars are long days.</p>{legend}</div>
<figure class="adk-map"><div class="adk-map__board">{map_svg()}</div><figcaption>Not to scale. Stations and trips as the railroad listed them for its 2026 season.</figcaption></figure></div></section>'''

# ---------------------------------------------------------------- which trip is right for us
# (key, name, page, boards, length, off, fare, runs, wheel, tags, action)
P = 'https://adirondackrr.com'
TRIPS = [
 ('otter', 'Otter Lake Explorer', '/thendara/otter-lake-explorer/', 'Thendara', '1 hour', 'No. The crew moves the engine to the other end for the ride back', '$22 / $15', 'Spring to fall; 12:30 p.m., 2:30 p.m. in foliage season', True, 'little short wheel', 131299),
 ('bigmoose', 'Big Moose Explorer', '/the-big-moose-explorer/', 'Thendara', '1 hour', 'No', '$22 / $15', 'Spring to fall; 2:30 p.m., 12:30 p.m. in foliage season', True, 'little short wheel', 375653),
 ('tupper-explorer', 'Tupper Lake Explorer', '/tupper-lake-explorer/', 'Tupper Lake', '1.5 hours', 'No', '$22 / $15', 'Summer and fall, Sundays at noon and 2 p.m.', True, 'little short wheel', 461073),
 ('pumpkin', 'Pumpkin Train', '/thendara/pumpkin-train/', 'Thendara', '1.5 hours', 'Yes, at Wally&rsquo;s pumpkin patch by Carter Station', '$20 / $15', 'Fall, several departures a day', False, 'little short', 131295),
 ('halloween', 'Family Halloween Train', '/utica/family-halloween-train/', 'Holland Patent', '1.5 hours', 'Yes, at Remsen Depot: pumpkin patch and hay ride', '$22 / $15', 'Fall', False, 'little short', 131281),
 ('fall-gateway', 'Fall Gateway', '/utica/the-fall-gateway/', 'Utica', '5.5 hours', 'No. You turn around at Thendara', '$55 / $40', 'Foliage season, Fridays at 10:30 a.m. and Sundays at 11:30 a.m.', True, 'wheel', 371142),
 ('gateway', 'The Gateway', '/utica/gateway/', 'Utica', 'About 9 hours on Thursdays, 10 on Saturdays', 'Yes, 4.5 to 6 hours in Old Forge, with a shuttle bus', '$55 / $40', 'Summer and fall, Thursdays at 9:30 a.m. and Saturdays at 8:30 a.m.', True, 'day town wheel', 369056),
 ('mountaineer', 'Adirondack Mountaineer', '/adirondack-mountaineer/', 'Thendara', '9.5 hours', 'Yes, 4 to 5 hours in Tupper Lake, with a shuttle bus', '$55 / $40', 'Summer and fall, 9 a.m.', True, 'day town wheel', 461778),
 ('high-peaks', 'High Peaks Limited', '/utica/the-high-peaks-limited/', 'Utica or Thendara', '11 hours from Utica', 'Yes, about an hour in Tupper Lake', '$80 / $65 from Utica; $55 / $40 from Thendara', 'Summer and fall; 8:30 a.m. from Utica, 11 a.m. from Thendara', True, 'day town wheel', 411003),
 ('polar', 'The Polar Express', '/utica/polar-express/', 'Utica', 'About 2 hours with the opening show', 'No', '$47 / $39', 'Christmas season; 2026 trains run through December 21', True, 'little short wheel', 371547),
 ('return-santa', 'Return Santa to the North Pole', '/return-santa-to-the-north-pole/', 'Utica', '1 hour', 'No', '$28 / $20 (kids 3 to 12)', 'December 26 and 27, 2026, at 11 a.m. and 1:30 p.m.', None, 'little short', 776061),
]
ON_SALE = {'polar', 'return-santa'}
FILTERS = [('little', 'Kids under 6'), ('short', 'Two hours or less'), ('day', 'A whole day out'), ('town', 'Time to explore a town'), ('wheel', 'Wheelchair users')]
def row(t):
    key, name, page, boards, length, off, fare, runs, wheel, tags, pk = t
    w = 'Yes, standard chairs' if wheel else ('No' if wheel is False else 'Ask the railroad')
    act = book(pk, 'Book', key, 'adk-btn adk-btn--go adk-btn--s') if key in ON_SALE else alert(key, '2027 alert', 'adk-btn adk-btn--s')
    return (f'<tr data-tags="{tags}" id="trip-{key}"><th scope="row"><a href="{P}{page}" target="_blank" rel="noopener">{name}{SR}</a></th>'
            f'<td data-l="Boards at">{boards}</td><td data-l="Round trip">{length}</td><td data-l="Off the train?">{off}</td>'
            f'<td data-l="Coach, adult / child" class="adk-num">{fare}</td><td data-l="When">{runs}</td><td data-l="Wheelchair">{w}</td><td class="adk-act">{act}</td></tr>')
pick = f'''<section class="rtt-mp-sec adk adk-pick" id="pick" aria-labelledby="adk-pick-h"><h2 id="adk-pick-h">Which trip is right for us?</h2>
<p>Eleven trips, from a one-hour ride over the Moose River to an eleven-hour day that runs the whole line. Tap what matters to your family and the table will show the trips that fit.</p>
<div class="adk-filt" role="group" aria-label="Show trips for">{''.join(f'<button type="button" class="adk-chip" aria-pressed="false" data-adk-f="{k}">{l}</button>' for k, l in FILTERS)}<button type="button" class="adk-chip adk-chip--x" data-adk-f="" hidden>Show all trips</button></div>
<p class="adk-filt__n" role="status" aria-live="polite"></p>
<div class="adk-tbl"><table><caption class="rtt-sr">Adirondack Railroad trips compared: where each boards, how long it takes, whether you get off, coach fares, when it runs and wheelchair access</caption>
<thead><tr><th scope="col">Trip</th><th scope="col">Boards at</th><th scope="col">Round trip</th><th scope="col">Off the train?</th><th scope="col">Coach, adult / child 2 to 12</th><th scope="col">When</th><th scope="col">Wheelchair</th><th scope="col"><span class="rtt-sr">Tickets</span></th></tr></thead>
<tbody>{''.join(row(t) for t in TRIPS)}</tbody></table></div>
<p class="adk-note">Fares and times are the railroad&rsquo;s own for its 2026 season, from each trip&rsquo;s page, checked December 8, 2026. Seniors (62 and up) and military pay a few dollars less on most trips. When we checked the railroad&rsquo;s ticket system that day, only the two Christmas trains had dates on sale; nothing for 2027 was posted yet. The 2027 alert buttons send you one email from us when dates open.</p>
<h3 class="adk-h3">If you want to sit somewhere nicer</h3>
<p>On the long Utica trips, coach is standard seating in climate-controlled cars, and there is a caf&eacute; car for snacks, lunch, and beer and wine for grown-ups. <b>First Class</b> gives you a table and your own car attendant; on the Gateway that comes with a continental breakfast going north and hors d&rsquo;oeuvres coming home, about $80 for adults and $65 for kids. <b>Diamond Class</b> puts you in the dome car, upstairs under the glass with a view all the way around, or in the lounge seats downstairs; it is $150 for adults on the Gateway and is not wheelchair accessible. On the Fall Gateway there is also a 1950s lounge car, the Overland Trail, with its own bar and a barber shop built into the car.</p></section>'''

# ---------------------------------------------------------------- Christmas this year
xmas = f'''<section class="rtt-mp-sec adk adk-xmas" id="christmas" aria-labelledby="adk-xmas-h"><h2 id="adk-xmas-h">Christmas on the line this year</h2>
<div class="adk-xmas__g">
<article class="adk-xt"><h3>The Polar Express</h3><p class="adk-xt__k">Utica, through December 21, 2026</p>
<p>It starts inside the station, not on the train. The opening scene plays in the lobby of Union Station at 4:30 and 7:00 p.m., and at 1:30 p.m. on select weekends. When it ends, everyone boards, and the train pulls out half an hour after the show began. On the ride north there is hot chocolate and sugar cookies, the story is read aloud, and everyone sings carols. At the North Pole, Santa climbs aboard, visits each family and hands every child the first gift of Christmas, a silver bell. The ride itself is an hour to an hour and a half; plan on about two hours start to finish.</p>
<ul class="adk-facts" role="list"><li><b>Coach</b> $47 adults, $39 kids 2 to 12</li><li><b>First Class</b> $68 and $58: a table for four, a ceramic mug for each ticket holder and a bag per booking</li><li><b>Lounge Class</b> $72 and $62, new this year, in the historic Overland Trail lounge car, mugs included</li><li><b>Under 2</b> ride free on a lap</li></ul>
<p>Seats are assigned and the railroad no longer takes requests to sit with another party, so book your whole group on one reservation. When we checked on December 8, coach was sold out on most 4:30 departures, while first class and lounge seats were still open on several nights.</p>
<div class="adk-xt__act">{book(371547, 'See Polar Express dates and seats', 'polar')}<a class="adk-link" href="{X['polar']}">Our Polar Express guide</a></div></article>
<article class="adk-xt"><h3>Return Santa to the North Pole</h3><p class="adk-xt__k">Utica, December 26 and 27, 2026</p>
<p>The day after Christmas, Santa needs a ride home. On this one-hour round trip each child gets a contract to fill out and hand to Santa to help him get ready for next year, and he stops at every table on the way. Tables and booths seat four, so a family of three will share with another party.</p>
<ul class="adk-facts" role="list"><li><b>Times</b> 11 a.m. and 1:30 p.m. both days</li><li><b>Fares</b> $28 adults 13 to 61, $26 seniors 62 and up, $23 military and first responders, $20 kids 3 to 12</li></ul>
<div class="adk-xt__act">{book(776061, 'Book Return Santa', 'return-santa')}<a class="adk-link" href="{X['return']}">Our Return Santa guide</a></div></article></div>
<p class="adk-xmas__past">Three more Christmas trains ran in late November and are done for 2026: the all-day <a href="{X['xmas']}">Adirondack Christmas Train</a> from Utica to Old Forge&rsquo;s Christmas on Main Street, with carriage rides, carillon bells and the tree lighting before the trip home; the <a href="{X['santa']}">Santa Train</a> from Thendara to Otter Lake with Santa and Mrs. Claus; and <a href="{X['tupper']}">Tupper Lake&rsquo;s Adirondack Christmas Train</a>, where woodland creatures lead the way to the Clauses and everyone gets a cookie and an ornament. {alert('christmas-2027', 'Tell me when 2027 Christmas trains go on sale', 'adk-link adk-link--btn')}</p></section>'''

# ---------------------------------------------------------------- Union Station
station = '''<section class="rtt-mp-sec adk adk-us" id="union-station" aria-labelledby="adk-us-h"><h2 id="adk-us-h">Start in the marble hall</h2>
<p>If you board in Utica, give yourself time inside Union Station. The New York Central opened it in May 1914, the third station on the same spot, and it was built big: the architects, Allen H. Stem and Alfred Fellheimer, also designed Grand Central Terminal in New York. The inside is lined with marble. A local legend says eight of its columns came from the old Grand Central; the railroad itself notes that nobody has ever proved it.</p>
<p>Two details kids tend to like. To keep floods off the tracks, the Mohawk River was moved: between 1901 and 1907 crews dug it a new channel half a mile north. And when the county restored the station starting in 1978, heaters went in under the waiting room benches, so passengers could stay warm without heating the whole enormous room.</p>
<p>The station belongs to Oneida County now. Amtrak trains stop here too, and the Adirondack Railroad&rsquo;s gift shop is inside.</p>
<dl class="adk-us__k"><div><dt>Address</dt><dd>321 Main Street, Utica, NY 13501. The railroad&rsquo;s office at 330 Main Street is not where you board.</dd></div><div><dt>Parking</dt><dd>Several lots surround the station. On busy nights they fill, so leave time and watch for no parking zones.</dd></div><div><dt>Tickets</dt><dd>Picked up at the ticket window, which opens an hour before departure, or 90 minutes before for the Polar Express. Your confirmation email is not your ticket, and the reservation holder needs an ID.</dd></div><div><dt>Arrive</dt><dd>30 minutes early in summer, an hour early in fall and winter.</dd></div><div><dt>Gift shop</dt><dd>December hours: Thursday and Friday 3 to 7:30 p.m., Saturday and Sunday 12:30 to 7:30 p.m.</dd></div></dl></section>'''

# ---------------------------------------------------------------- the other stations
stations = '''<section class="rtt-mp-sec adk adk-sts" id="stations" aria-labelledby="adk-sts-h"><h2 id="adk-sts-h">Thendara, Tupper Lake and Holland Patent</h2>
<div class="adk-sts__g">
<div class="adk-sign"><h3><span>Thendara Station</span><small>for Old Forge</small></h3><p>2568 State Route 28, Thendara, NY 13472. Thendara is a small town a mile south of Old Forge, and this restored depot is where the one-hour Explorers, the Pumpkin Train and the Mountaineer begin. The gift shop sells souvenirs, toys, bottled water and candy bars, but no meals, and there is no ATM; cards work at the window and the shop. On the Gateway, a shuttle bus runs between the station and downtown Old Forge for your whole layover. It has no wheelchair lift.</p></div>
<div class="adk-sign"><h3><span>Tupper Lake Station</span><small>the north end</small></h3><p>37 Depot Street, Tupper Lake, NY 12986. A local group of railroad fans built a replica of the old depot in 2007 so there would be a station waiting when trains came back, and they did in 2022. The Mountaineer&rsquo;s shuttle stops at The Wild Center and Raquette River Brewing during the layover. The railroad warns that Tupper Lake schedules can shift around station construction.</p></div>
<div class="adk-sign"><h3><span>Holland Patent</span><small>Halloween only</small></h3><p>The Family Halloween Train boards here, a short drive north of Utica, and rides to the historic depot at Remsen. There is no wheelchair boarding at Holland Patent; if someone in your group can manage a few steps there, the crew can help at Remsen.</p></div></div></section>'''

# ---------------------------------------------------------------- the story
TL = [
 ('1890', 'A doctor wants to go hunting', 'Dr. William Seward Webb, a physician who ran the Wagner Palace Car Company and was married to Lila Vanderbilt, decided the best way to reach Nehasane, his hunting preserve deep in the woods, was by train. He paid for a railroad himself. Work began the next year and the line was finished in 18 months.'),
 ('1892', 'Up 1,135 feet', 'From Remsen the track climbs to its highest point at Big Moose Lake, 2,035 feet, crossing 17 bridges on the way. The Webbs, Morgans, Vanderbilts, Whitneys and Roosevelts rode it to their Great Camps, and freight went to the towns along the line.'),
 ('1914', 'Union Station opens', 'Utica had long been where travelers bound for the Adirondacks changed trains. In May the New York Central opened its marble Union Station there, and Webb&rsquo;s line in time became part of the Central&rsquo;s system.'),
 ('1965', 'The last scheduled train', 'Regular passenger service from Utica to Lake Placid ended in April. Freight hung on until 1972, and the state bought the line in 1975.'),
 ('1980', 'An Olympic encore', 'Trains ran from Utica to Lake Placid again for the Winter Olympics, but the operator&rsquo;s lease was ended in February 1981 and the rails went quiet.'),
 ('1992', 'Four miles on the Fourth of July', 'A group of rail fans got permission to run a short train south from Thendara toward Minnehaha. It left on July 4, 1992, and carried more than 55,000 people that first season. The whole line from Remsen to Lake Placid went on the National and State Registers of Historic Places the next year.'),
 ('2000', 'Back to Utica', 'Volunteers had rebuilt the track south to Snow Junction, where it meets a freight railroad, the Mohawk, Adirondack &amp; Northern, that carries the excursion trains the rest of the way into Union Station.'),
 ('2022', 'Tupper Lake again', 'In its 30th year the railroad returned to Tupper Lake, where no excursion train had run since 1980, and began calling itself the longest excursion scenic railroad east of the Mississippi.'),
]
story = ('<section class="rtt-mp-sec adk adk-story" id="story" aria-labelledby="adk-story-h"><h2 id="adk-story-h">How a doctor built a railroad into the woods</h2>'
         '<p>Before this was a scenic ride it was a private shortcut to the woods, then a main line, then nothing at all for eleven years. The people running it today are mostly volunteers.</p>'
         '<ol class="adk-tl" role="list">' + ''.join(f'<li><span class="adk-tl__y">{y}</span><div><h3>{h}</h3><p>{t}</p></div></li>' for y, h, t in TL) + '</ol>'
         '<p>The railroad is run by the Adirondack Railway Preservation Society, a nonprofit. Its volunteers have given more than 400,000 hours, and in November 2026 the railroad said it had carried more than 1.8 million passengers since 1992. Members can attend the monthly board meetings, and memberships, gift cards and donations all help keep the trains running.</p></section>')

# ---------------------------------------------------------------- with kids
kids = '''<section class="rtt-mp-sec adk adk-kids" id="kids" aria-labelledby="adk-kids-h"><h2 id="adk-kids-h">Riding with kids</h2>
<div class="adk-kids__g"><p class="adk-kids__lead">For a first train ride, start small. The one-hour Explorers out of Thendara are long enough to see the river and the woods and short enough to end before anyone is done. On the Otter Lake trip nobody gets off; the crew moves the engine to the other end of the train for the ride back, which is worth watching from the window. Now and then they push the train home instead.</p>
<ul class="adk-dos" role="list">
<li><b>Costumes pay off in October.</b> On the Pumpkin Train and the Family Halloween Train, every child who comes in costume gets a free pumpkin.</li>
<li><b>Pajamas are normal at Christmas.</b> The railroad says most kids and plenty of parents wear them on the Polar Express.</li>
<li><b>Pack a small cooler</b> for the long Gateway day if you like; the railroad allows food and drinks from home, but no alcohol. There is also a caf&eacute; car.</li>
<li><b>Restrooms are on board</b>, though they are small and not wheelchair accessible; every station has an accessible one. On the Polar Express the train restrooms are for emergencies, so go at the station.</li>
<li><b>Look for wildlife.</b> Deer are often near the tracks, bears get more active late in October, and geese fly over in the fall.</li>
<li><b>It is not fast.</b> The train averages 30 to 40 miles an hour, which is about right for spotting things.</li>
<li><b>Summer has an open-air car</b> at the end of the train. It is covered, and the train runs in the rain.</li>
<li><b>Leave the dog at home.</b> Only trained service dogs can ride.</li></ul></div></section>'''

# ---------------------------------------------------------------- tickets and changes
policy = '''<section class="rtt-mp-sec adk adk-pol" id="tickets" aria-labelledby="adk-pol-h"><h2 id="adk-pol-h">Tickets, changes and refunds</h2>
<p>All the railroad&rsquo;s tickets are sold through FareHarbor online, or by phone at 1-800-819-2291. Walk-up tickets are very limited in fall and winter, so buy ahead. The station takes cash and cards, not checks.</p>
<ul class="adk-dos adk-dos--2" role="list">
<li><b>Cancel 7 or more days out</b> and you get your money back less a 10% fee. Inside 7 days the fee is 30%, and online processing fees are not refunded.</li>
<li><b>Or take a ride credit</b> for the full ticket price, good for a year. No-shows lose the fare.</li>
<li><b>Staying over in Old Forge?</b> Book two one-way trips by calling the ticket office at (315) 724-0700. The railroad suggests the Water&rsquo;s Edge Hotel or the Old Forge Camping Resort.</li>
<li><b>Groups of 25 or more</b> book through the office at (315) 724-0700. There are no group discounts on the Polar Express.</li>
<li><b>Bikes, canoes, kayaks and camping gear</b> can come aboard, along with heavy luggage and backpacks. Arrive early to load them.</li>
<li><b>Using a wheelchair?</b> Pick &ldquo;A member of my party is in a wheelchair&rdquo; when you book so the crew can board you early. Standard chairs fit doors up to 26 inches; large scooters do not fit the aisles.</li></ul></section>'''

# ---------------------------------------------------------------- the ticket alert
SEASONS = [('summer', 'Summer day trips: Gateway, Mountaineer, High Peaks Limited', True), ('fall', 'Fall foliage trains', True), ('explorers', 'One-hour Explorer rides', False), ('october', 'Pumpkin and Halloween trains', False), ('christmas-2027', 'Polar Express and Christmas 2027', False)]
alertf = ('<section class="rtt-mp-sec adk adk-al" aria-labelledby="adk-al-h"><form class="adk-alert" id="ticket-alerts" novalidate aria-labelledby="adk-al-h">'
          '<h2 id="adk-al-h">Hear when 2027 tickets go on sale</h2><p>The railroad posts each season&rsquo;s dates a few months ahead, and the Polar Express goes on sale April 1 at 12:01 a.m. Pick what you would ride and we will send one email when tickets open.</p>'
          '<fieldset><legend class="rtt-sr">Trips to hear about</legend>' + ''.join(f'<label><input type="checkbox" name="s" value="{k}"{" checked" if c else ""}><span>{l}</span></label>' for k, l, c in SEASONS) + '</fieldset>'
          '<div class="adk-alert__row"><label class="rtt-sr" for="adk-email">Your email</label><input id="adk-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="adk-btn adk-btn--go"><span>Email me the dates</span></button></div>'
          '<p class="adk-alert__err" role="alert"></p><p class="adk-alert__fine">Free, from Rally Takes the Train, not the railroad. Unsubscribe anytime. <a href="/privacy">Privacy policy</a></p><p class="adk-alert__ok" role="status" hidden></p></form></section>')

# ---------------------------------------------------------------- share
share = ('<aside class="adk adk-share" aria-labelledby="adk-share-h" data-ke-skip><h2 id="adk-share-h">Planning this trip with someone?</h2><p>Send them the trip picker, the map and the Christmas dates in one link.</p><div class="adk-share__b">'
         '<button type="button" class="adk-btn adk-btn--go" data-adk-share="native" hidden>Share</button><button type="button" class="adk-btn" data-adk-share="copy">Copy link</button>'
         + ''.join(f'<a class="adk-chip adk-chip--a" data-adk-share="{k}" data-ke-skip data-no-rbo{"" if k in ("sms", "email") else " target=&quot;_blank&quot; rel=&quot;noopener&quot;".replace("&quot;", chr(34))} href="#">{l}</a>' for k, l in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')])
         + '</div></aside>')

# ---------------------------------------------------------------- nearby (kept), sources, FAQ
near = re.search(r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">[\s\S]*?</section>', OLD).group(0)
near = re.sub(r'(<h2 id="nearby">)[\s\S]*?(<ul class="rtt-mp-near")', r'\1More rail stops around the Adirondacks</h2><p>From the top of the line, the <a href="/museums/north-creek-depot-museum-new-york">North Creek Depot Museum</a> is about 45 miles away, and the <a href="/museums/saratoga-corinth-and-hudson-railway-new-york">Saratoga Corinth &amp; Hudson Railway</a> about 77. Across Lake Champlain, Vermont has a cluster of its own.</p>\2', near)
assert 'rtt-mp-near' in near
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'
       + ''.join(f'<li><a href="{u}" target="_blank" rel="noopener{" sponsored" if "fareharbor" in u else ""}"{" data-ke-skip data-no-rbo" if "fareharbor" in u else ""}>{t}{SR}</a></li>' for u, t in [
           ('https://adirondackrr.com/adironadck-railroad-stations/', 'Adirondack Railroad: every train ride, with the trip pages for fares and itineraries'),
           ('https://adirondackrr.com/history/', 'Adirondack Railroad: our history, with Utica Union Station history'),
           ('https://adirondackrr.com/faq-general/', 'Adirondack Railroad: general FAQ and refund policy'),
           ('https://adirondackrr.com/faq-utica/', 'Adirondack Railroad: Utica trains FAQ'),
           ('https://adirondackrr.com/utica/polar-express/', 'Adirondack Railroad: The Polar Express'),
           ('https://adirondackrr.com/2026/11/09/winter-season-trains/', 'Adirondack Railroad: winter season trains, November 9, 2026'),
           ('https://adirondackrr.com/contact/', 'Adirondack Railroad: stations and contact'),
           ('https://fareharbor.com/embeds/book/adirondackrr/items/?' + AFF, 'The railroad&rsquo;s FareHarbor ticket pages')])
       + '</ul><p>Trips, fares, times and policies checked December 8, 2026. Schedules can change; the railroad says it keeps to them as closely as it can.</p></details>')
FAQ = [
 ('Where does the Adirondack Railroad go?', 'It runs on the former New York Central Adirondack Division from Utica&rsquo;s Union Station north through Holland Patent, Remsen and Otter Lake to Thendara near Old Forge, then on past Carter Station, Big Moose and Sabattis to Tupper Lake. Trips board at Utica, Thendara or Tupper Lake, plus Holland Patent for the Halloween train.'),
 ('How much are Adirondack Railroad tickets?', 'For the 2026 season, coach on the one-hour Otter Lake and Big Moose Explorers and the Tupper Lake Explorer was $22 for adults and $15 for kids 2 to 12. The Gateway, Fall Gateway and Adirondack Mountaineer were $55 and $40, and the High Peaks Limited from Utica was $80 and $65. Seniors 62 and up and military pay a little less. First Class and the Diamond Class dome cost more.'),
 ('What is the Adirondack Railroad schedule?', 'Explorer rides run spring to fall, the long Utica trips in summer and fall, and the Christmas trains from late November into December. In 2026 the Gateway left Utica Thursdays at 9:30 a.m. and Saturdays at 8:30 a.m., and the High Peaks Limited left Utica at 8:30 a.m. When we checked on December 8, 2026, the railroad had not posted 2027 dates.'),
 ('Does the Adirondack Railroad leave from Old Forge?', 'Yes, from Thendara Station at 2568 State Route 28, a mile south of Old Forge. The Explorers, the Pumpkin Train and the Adirondack Mountaineer start there. Trains from Utica stop at Thendara, and on layover trips a shuttle bus takes you into downtown Old Forge.'),
 ('How long is the train ride from Utica to Old Forge?', 'About two hours each way to Thendara Station. On the Gateway you leave Utica in the morning, get 4.5 to 6 hours in Old Forge and are back in Utica around 6:30 or 6:45 p.m. The Fall Gateway turns right around at Thendara, 5.5 hours in all.'),
 ('Can you ride the train from Old Forge to Tupper Lake?', 'Yes. The Adirondack Mountaineer leaves Thendara at 9 a.m., reaches Tupper Lake at 11 and leaves again at 4:30, back by 6:30 p.m. The High Peaks Limited also stops at Thendara at 11 a.m. on its way from Utica to Tupper Lake.'),
 ('Where do you park for the Polar Express in Utica?', 'In the lots around Union Station at 321 Main Street. The railroad warns parking can be tight with so many passengers, so arrive about an hour early; the ticket window opens 90 minutes before departure and you must pick up your tickets in person.'),
 ('What is the best Adirondack Railroad trip for toddlers?', 'One of the one-hour Explorers from Thendara, to Otter Lake or Big Moose, or the Tupper Lake Explorer to Sabattis. In October the Pumpkin Train is also short, 1.5 hours, with a free pumpkin for kids in costume. Save the High Peaks Limited for older kids.'),
 ('Is the Adirondack Railroad wheelchair accessible?', 'Most trips are, for standard size chairs with doors up to 26 inches wide; large scooters do not fit. The dome car, the Pumpkin Train and the Family Halloween Train are not wheelchair accessible, the Old Forge shuttle has no lift, and train restrooms are not accessible, though every station has an accessible restroom.'),
 ('Can I bring a bike or canoe on the Adirondack Railroad?', 'Yes. The railroad allows bikes, canoes, kayaks, camping gear, backpacks and heavy luggage. Arrive early to load, and know that the railroad is not responsible for lost or stolen items.'),
]
strip = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
faq = '<h2 id="faq">Adirondack Railroad: 10 questions families ask</h2><div class="rtt-post__faq">' + ''.join(f'<details id="faq-{i+1}"><summary>{q}</summary><p>{a}</p></details>' for i, (q, a) in enumerate(FAQ)) + '</div>'

toc = '<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>' + ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [
    ('line', 'The line and its three stations'), ('pick', 'Which trip is right for us'), ('christmas', 'Christmas trains this year'), ('union-station', 'Utica&rsquo;s Union Station'),
    ('stations', 'Thendara, Tupper Lake and Holland Patent'), ('story', 'The story of the line'), ('kids', 'Riding with kids'), ('tickets', 'Tickets and refunds'),
    ('ticket-alerts', '2027 ticket alerts'), ('nearby', 'Nearby train museums'), ('faq', 'Questions families ask')]) + '</ol></nav>'

# ---------------------------------------------------------------- structured data
ld = json.loads(re.search(r'<script type="application/ld\+json">([\s\S]*?)</script>', OLD).group(1))
def stn(n, a, c, z, la, lo):
    return {"@type": "TrainStation", "name": n, "address": {"@type": "PostalAddress", "streetAddress": a, "addressLocality": c, "addressRegion": "NY", "postalCode": z, "addressCountry": "US"}, "geo": {"@type": "GeoCoordinates", "latitude": la, "longitude": lo}}
UT = stn("Utica Union Station", "321 Main Street", "Utica", "13501", 43.10421, -75.22321)
TH = stn("Thendara Station (Old Forge)", "2568 State Route 28", "Thendara", "13472", 43.69885, -75.00534)
TL_ = stn("Tupper Lake Station", "37 Depot Street", "Tupper Lake", "12986", 44.24139, -74.47891)
PL = lambda n: {"@type": "Place", "name": n + ", New York"}
def offer(pk, lo, hi, avail=True):
    o = {"@type": "AggregateOffer", "priceCurrency": "USD", "lowPrice": lo, "highPrice": hi, "url": FH(pk).replace('&amp;', '&')}
    if avail: o["availability"] = "https://schema.org/InStock"
    return o
def trip(key, name, desc, stops, lo, hi, pk, dur, avail=False):
    return {"@type": "TouristTrip", "@id": f"{U}#trip-{key}", "name": name, "description": desc, "touristType": ["Families", "Rail fans"],
            "itinerary": {"@type": "ItemList", "itemListElement": [{"@type": "ListItem", "position": n + 1, "item": s} for n, s in enumerate(stops)]},
            "offers": offer(pk, lo, hi, avail), "provider": {"@id": U + "#operator"}, "duration": dur}
TRIPS_LD = [
    trip('otter', 'Otter Lake Explorer', 'A one-hour round trip from Thendara over the Moose River to Otter Lake; passengers stay aboard.', [TH, PL('Otter Lake')], 15, 22, 131299, 'PT1H'),
    trip('bigmoose', 'Big Moose Explorer', 'A one-hour round trip from Thendara to Big Moose; passengers stay aboard.', [TH, PL('Big Moose')], 15, 22, 375653, 'PT1H'),
    trip('tupper-explorer', 'Tupper Lake Explorer', 'A 1.5-hour Sunday round trip from Tupper Lake over the Raquette River past Piercefield Flow and Mt. Arab to the Sabattis wetland.', [TL_, PL('Sabattis')], 15, 22, 461073, 'PT1H30M'),
    trip('gateway', 'The Gateway', 'Utica to Thendara and back with 4.5 to 6 hours in Old Forge and a shuttle bus into town.', [UT, TH], 40, 150, 369056, 'PT10H'),
    trip('fall-gateway', 'The Fall Gateway', 'A 5.5-hour foliage round trip from Utica to Thendara with no layover.', [UT, TH], 40, 150, 371142, 'PT5H30M'),
    trip('mountaineer', 'Adirondack Mountaineer', 'Thendara to Tupper Lake and back with a 4 to 5 hour layover in Tupper Lake.', [TH, TL_], 40, 55, 461778, 'PT9H30M'),
    trip('high-peaks', 'High Peaks Limited', 'The whole line: Utica through Thendara to Tupper Lake and back, 11 hours round trip from Utica.', [UT, TH, TL_], 40, 199, 411003, 'PT11H'),
    trip('polar', 'The Polar Express Train Ride', 'An opening scene in Union Station, then a ride north with hot chocolate, cookies, the story, carols and Santa giving each child a silver bell; about two hours in all.', [UT, PL('Holland Patent')], 39, 72, 371547, 'PT2H', True),
    trip('return-santa', 'Return Santa to the North Pole', 'A one-hour round trip from Utica on December 26 and 27, 2026, with a contract for each child to give Santa.', [UT], 20, 28, 776061, 'PT1H', True),
]
for n in ld['@graph']:
    t = n.get('@type'); ts = t if isinstance(t, list) else [t]
    if 'Museum' in ts:
        n['description'] = "The Adirondack Railroad runs excursion trains on the former New York Central Adirondack Division from Utica's 1914 Union Station north through Thendara, near Old Forge, to Tupper Lake, on a line Dr. William Seward Webb built in 1892. It is operated by the Adirondack Railway Preservation Society, a volunteer nonprofit."
        n['geo'] = {"@type": "GeoCoordinates", "latitude": 43.10421, "longitude": -75.22321}
        n['priceRange'] = "$15 to $199"; n['currenciesAccepted'] = "USD"; n['paymentAccepted'] = "Cash, credit card"; n['isAccessibleForFree'] = False
        n['openingHoursSpecification'] = [
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Thursday", "https://schema.org/Friday"], "opens": "15:00", "closes": "19:30", "validFrom": "2026-12-01", "validThrough": "2026-12-31", "description": "Adirondack Railroad gift shop, Utica Union Station, December"},
            {"@type": "OpeningHoursSpecification", "dayOfWeek": ["https://schema.org/Saturday", "https://schema.org/Sunday"], "opens": "12:30", "closes": "19:30", "validFrom": "2026-12-01", "validThrough": "2026-12-31", "description": "Adirondack Railroad gift shop, Utica Union Station, December"}]
        n['amenityFeature'] = [{"@type": "LocationFeatureSpecification", "name": x, "value": v} for x, v in [
            ("Train rides", True), ("Dome car (Diamond Class)", True), ("Cafe car on long trips", True), ("Open-air car in summer", True), ("Restrooms on board", True),
            ("Wheelchair accessible on most trips, standard chairs up to 26 inches", True), ("Bikes, canoes and kayaks allowed on board", True), ("Gift shop at Utica Union Station", True), ("Pets allowed", False)]]
        n['additionalProperty'] = [
            {"@type": "PropertyValue", "name": "Stations", "value": "Utica Union Station, 321 Main Street, Utica; Thendara Station, 2568 State Route 28, Thendara (Old Forge); Tupper Lake Station, 37 Depot Street, Tupper Lake"},
            {"@type": "PropertyValue", "name": "Coach fares, 2026 season", "value": "Explorer rides $22 adults, $15 children 2 to 12; Gateway, Fall Gateway and Adirondack Mountaineer $55 and $40; High Peaks Limited from Utica $80 and $65; The Polar Express $47 and $39; Return Santa to the North Pole $28 and $20"},
            {"@type": "PropertyValue", "name": "Trip lengths", "value": "1 hour (Otter Lake and Big Moose Explorers) to 11 hours (High Peaks Limited from Utica)"},
            {"@type": "PropertyValue", "name": "Refund policy", "value": "10% fee 7 or more days out, 30% fee inside 7 days, or a full-value ride credit good for one year"},
            {"@type": "PropertyValue", "name": "2027 schedule", "value": "Not posted as of December 8, 2026"}]
        n['containsPlace'] = [UT, TH, TL_]
        n['makesOffer'] = [{"@type": "Offer", "itemOffered": {"@id": x["@id"]}} for x in TRIPS_LD]
        n['foundingDate'] = "1992"
    if 'Organization' in ts and n.get('@id', '').endswith('#operator'):
        n['name'] = "Adirondack Railroad"; n['legalName'] = "Adirondack Railway Preservation Society, Inc."; n['foundingDate'] = "1992"; n['nonprofitStatus'] = "https://schema.org/Nonprofit501c3"
        n['description'] = "Volunteer nonprofit that runs the Adirondack Railroad excursion trains between Utica, Thendara and Tupper Lake, New York."
        n['address'] = {"@type": "PostalAddress", "streetAddress": "330 Main Street, Suite 102", "addressLocality": "Utica", "addressRegion": "NY", "postalCode": "13502", "addressCountry": "US"}
    if 'WebPage' in ts:
        n['dateModified'] = '2026-12-08'; n['lastReviewed'] = '2026-12-08'
        n['speakable'] = {"@type": "SpeakableSpecification", "cssSelector": [".rtt-post__lede", "#adk-line-h ~ div .adk-line__t p:first-child", ".adk-tbl"]}
    if 'BlogPosting' in ts:
        n['dateModified'] = '2026-12-08'; n['wordCount'] = 4150; n['timeRequired'] = 'PT18M'
        n['keywords'] = "Adirondack Railroad, Adirondack Scenic Railroad, Polar Express Utica, Utica Union Station, Thendara Station, Old Forge train ride, Tupper Lake train ride, High Peaks Limited, Adirondack Mountaineer, Otter Lake Explorer, Return Santa to the North Pole"
        n['citation'] = [{"@type": "WebSite", "name": "Adirondack Railroad official website", "url": "https://adirondackrr.com/"}]
    if 'FAQPage' in ts:
        n['mainEntity'] = [{"@type": "Question", "@id": f"{U}#faq-{i+1}", "url": f"{U}#faq-{i+1}", "name": strip(q), "answerCount": 1, "acceptedAnswer": {"@type": "Answer", "url": f"{U}#faq-{i+1}", "text": strip(a)}} for i, (q, a) in enumerate(FAQ)]
ld['@graph'] += TRIPS_LD
EV = [x for x in ld['@graph'] if x.get('@type') == 'Event']
assert not EV, 'no plain Event type in the post'
LD = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

CSS = '<style id="adk-css">' + open(os.path.join(HERE, 'adirondack-railroad-utica-new-york.css')).read() + '</style>'
JS = '<script id="adk-js">' + open(os.path.join(HERE, 'adirondack-railroad-utica-new-york.js')).read() + '</script>'
NEW = (head + '</div>\n' + fonts + '\n<div class="rtt-post rtt-mu-page rtt-mp adk-page">' + toc + line + pick + xmas + station + stations + story + kids + policy + alertf + near + share + src + faq
       + '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-new-york">Back to train museums in New York</a></nav>' + LD + '</div>' + CSS + JS)
open(OUT, 'w').write(NEW)
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', NEW)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(svg)\b[\s\S]*?</\1>', ' ', vis)))
print('words', len(txt.split()), 'bytes', len(NEW))
bad = [w for w in ['—', '–', '!', 'magical', 'Magical', ' - '] if w in H.unescape(re.sub(r'<[^>]+>', ' ', vis))]
print('bad', bad)
