# Griffith Park & Southern Railroad (Los Angeles): A&M design (RULE ONE), no Rally ads or coloring (RULE ZERO; not Museum Verified), railroad photos with credit.
import re, json
W = '/home/claude/museum-work/griffith-park-and-southern-railroad-los-angeles-california/'
SLUG = 'griffith-park-and-southern-railroad-los-angeles-california'
PU = 'https://www.rallytakesthetrain.com/museums/' + SLUG
org = open(W + 'orig.html').read()
am = open(W + 'am.html').read()

def cut(s, a, b, inc=True):
    i = s.find(a); assert i >= 0, a
    j = s.find(b, i); assert j >= 0, b
    return s[i:j + (len(b) if inc else 0)]

G = 'https://www.griffithparktrainrides.com'
TAG = 'asn=fhdn&amp;asn-ref=rallytakesthetrain-usd&amp;ref=rallytakesthetrain-usd'
FH = 'https://fareharbor.com/embeds/book/griffithparktrainrides/items/501055/?' + TAG + '&amp;full-items=yes&amp;flow=no'
FH_CAL = lambda y, m: 'https://fareharbor.com/embeds/book/griffithparktrainrides/items/501055/calendar/%d/%02d/?%s&amp;full-items=yes&amp;flow=no' % (y, m, TAG)
FH_PARTY = 'https://fareharbor.com/embeds/book/griffithparktrainrides/?' + TAG + '&amp;full-items=yes'
def fh(href, label, cls='amx-btn amx-btn--go'):
    return '<a class="%s" href="%s" target="_blank" rel="noopener sponsored" data-ke-skip data-no-rbo>%s<span class="rtt-sr"> (opens in a new tab)</span></a>' % (cls, href, label)
def ext(href, label, cls='amx-link'):
    return '<a class="%s" href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a>' % (cls, href, label)
UP = 'https://i0.wp.com/www.griffithparktrainrides.com/wp-content/uploads/'
def photo(path, w, h, alt, cap, credit='Griffith Park Train Rides'):
    return ('<figure class="amx-ph"><img src="%s?w=1200" width="%d" height="%d" alt="%s" loading="lazy" decoding="async">'
            '<figcaption>%s <span>Photo: %s</span></figcaption></figure>') % (UP + path, w, h, alt, cap, credit)
P_LASER = '2020/03/E4771397-1A8D-498D-BED9-2FB4E8167BEB-scaled.jpeg'   # 2560x1702 track through laser-lit trees
P_PLAT = '2022/11/IMG_9428_cropped.jpeg'                                  # 1536x1229 station under lights
P_BRIDGE = '2020/03/EFAF3D9B-CFB1-48D0-BB6E-66705DD9F1BB.jpeg'           # 2255x1158 lit bridge at night
P_SLEIGH = '2020/03/2842F997-B6F8-4CA4-8045-801C66E9494E.jpeg'           # 2311x1537 Santa sleigh lights
P_FREEDOM = '2020/03/DSC_0277_small-scaled.jpg'                          # 2560x1702 Freedom Train by day
P_1948 = '2023/04/1948-train-GPS.jpg'                                     # 1440x1202 early photo
P_TOWN = '2021/08/old_town.png'                                           # 1500x1125 Western Old Town
P_LONG = '2021/08/long_view.png'                                          # 1500x1125 blue train in trees
P_YARD = '2023/01/IMG_4205-scaled.jpg'                                    # 2560x1920 station, two engines

# ---------- pieces kept from the original page ----------
crumb = cut(org, '<nav class="rtt-mp-crumb"', '</nav>')
badges = cut(org, '<p class="rtt-mu-badges">', '</p>')
badges = badges.replace('Open daily except Thanksgiving and Christmas', 'Holiday Lights nightly to January 3, 2027')
assert 'Holiday Lights nightly' in badges
row = cut(org, '<p class="rtt-mp-row">', '</p>')
passbtn = cut(row, '<button type="button" class="rtt-mu-pass"', '</button>')
sharebtn = cut(row, '<span class="rtt-hx-share">', '</span></span>')
passrow = '<p class="rtt-mp-row">' + passbtn + sharebtn + '</p>'
acts = cut(org, '<div class="rtt-mp-acts">', '</div>').replace('>Museum website<', '>Railroad website<')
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

old_intro = re.search(r'<h2 id="nearby">.*?</h2><p>.*?</p>', near, re.S).group(0)
near = near.replace(old_intro,
 '<h2 id="nearby">Three more train stops in the same park</h2><p>Griffith Park holds more railroading than most counties. On the far side of the park, by the zoo, the same family runs the little train that circles <a href="/museums/travel-town-museum-los-angeles-california">Travel Town Museum</a>, where the full-size engines are free to climb around and the North Pole Railway runs in December. '
 'Next door to Travel Town, the volunteer <a href="/museums/los-angeles-live-steamers-railroad-museum-california">Los Angeles Live Steamers</a> pull riders behind live steam on Sundays (a separate club, not part of this railroad), and Walt Disney&rsquo;s Carolwood Barn is close by. '
 'Out of the park, the <a href="/museums/lomita-railroad-museum-california">Lomita Railroad Museum</a> is about 24 miles south. Our <a href="/museums/train-museums-california">California train museum list</a> has every other stop.</p>', 1)
near = near.replace('rtt-rv"', 'rtt-rv" id="near-sec"', 1)

# ---------- top ----------
top = ('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top" id="rtt-mp-%s" data-slug="%s" data-st="CA">\n' % (SLUG, SLUG) + crumb +
 '<p class="rtt-post__meta"><span>Los Angeles, California &middot; Updated December 8, 2026 &middot; 13 min read</span></p>'
 '<p class="rtt-post__lede">On Crystal Springs Drive, at the east edge of Griffith Park, a family-owned miniature railroad has run since 1948: a mile-long loop over a box girder bridge, through an 80-foot tunnel and past a little Western town. Every evening from November 21, 2026 to January 3, 2027, that same loop is strung with thousands of lights for the Holiday Lights Train Ride, a ten-minute trip that is one of the least expensive Christmas outings in Los Angeles.</p>'
 + badges + passrow + '</div>\n')

toc = ('<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'
 '<li><a href="#xmas">Ten minutes of lights on Crystal Springs Drive</a></li>'
 '<li><a href="#story">From a Kansas City showman to the Gustavsons</a></li>'
 '<li><a href="#engines">Three engines on 18.5-inch track</a></li>'
 '<li><a href="#rides">A dollar-scale day ride</a></li>'
 '<li><a href="#party">Picnic pens with a western front</a></li>'
 '<li><a href="#year">The Crystal Springs calendar</a></li>'
 '<li><a href="#kids">Which Griffith Park ride for which child</a></li>'
 '<li><a href="#before">Lines, lots and the 8-inch step</a></li>'
 '<li><a href="#nearby">More trains in the park</a></li><li><a href="#faq">Questions, answered</a></li></ol></nav>')

# ---------- 1. Christmas ----------
sched = json.load(open(W + 'sched.json'))
sched = [x for x in sched if x[0] <= '2027-01-03']
WD = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
import datetime
MN = {12: 'Dec', 1: 'Jan'}
def hr(t):
    h = int(t[:2]); return '%d pm' % (h - 12)
rows = []; nslot = 0; nsold = 0
for d, slots in sched:
    dt = datetime.date.fromisoformat(d)
    lab = '%s %s %d' % (WD[dt.weekday()], MN[dt.month], dt.day)
    if not slots:
        why = {24: 'Closed for Christmas Eve.', 25: 'Closed on Christmas Day.', 31: 'Closed on New Year&rsquo;s Eve.'}.get(dt.day, 'No rides.')
        rows.append('<li class="gpx-d gpx-d--off"><b>%s</b><span>%s</span></li>' % (lab, why)); continue
    chips = []
    for st, en, pk, so in slots:
        nslot += 1
        if so:
            nsold += 1
            chips.append('<s class="gpx-t">%s<span class="rtt-sr"> window sold out</span></s>' % hr(st))
        else:
            chips.append('<span class="gpx-t gpx-t--open">%s<span class="rtt-sr"> window open</span></span>' % hr(st))
    wk = 'gpx-d--wkend' if dt.weekday() >= 4 or dt.day == 1 and dt.month == 1 else ''
    rows.append('<li class="gpx-d %s"><b>%s</b><span>%s</span></li>' % (wk, lab, ' '.join(chips)))
dec = [r for r, (d, s) in zip(rows, sched) if d.startswith('2026-12')]
jan = [r for r, (d, s) in zip(rows, sched) if d.startswith('2027')]
board = ('<ul class="amx-cal gpx-board" role="list" aria-label="Holiday Lights Train Ride entry windows from December 8, 2026 to January 3, 2027, as FareHarbor listed them on December 8">'
 + ''.join(dec + jan) + '</ul>')

xmas = ('<section class="rtt-mp-sec amx amx-trips amx-xmas" id="xmas" aria-labelledby="gpx-xmas-h"><h2 id="gpx-xmas-h">Ten minutes of lights on Crystal Springs Drive</h2>'
 '<p>After dark the whole mile of track turns into a tunnel of color: trees washed in laser dots, a lit sleigh and reindeer, the bridge outlined in bulbs, the station roof hung with strands. The railroad brought back this evening ride in 2015 and has run it every winter since, and it is a lights ride only. Santa is not part of it, though the railroad says surprise guests often turn up. Beside the station there are open-air winter photo spots and a holiday gift kiosk, both included with your ticket.</p>'
 '<ol class="amx-list" role="list">'
 '<li class="amx-trip amx-trip--xmas"><div class="amx-trip__n"><b>10</b><span>minutes around the lit mile</span></div><div class="amx-trip__b"><h3>Holiday Lights Train Ride</h3>'
 '<p class="amx-trip__k">Nightly from November 21, 2026 to January 3, 2027, weather permitting, from the station at 4400 Crystal Springs Dr. Monday to Thursday 5 to 8 pm, Friday to Sunday 5 to 9 pm. Closed November 26, December 24, December 25 and December 31. Trains leave about every 20 minutes; the first goes at 5 pm and the last at 8 pm on weeknights or 9 pm on weekend nights.</p>'
 '<p class="amx-trip__fare">General Entry is listed at $10 a person on the railroad&rsquo;s 2026 flyer and came to $17.17 a person at checkout with every fee and tax included (FareHarbor, December 8, 2026). Babies 18 months and younger need no ticket and ride free with a paying adult.</p>'
 '<p>Tickets are sold online only this season, for a chosen night and hour window, and a day-ride ticket does not count. Each ticket carries its own barcode that is scanned at the gate, so bring them printed or on a phone; a receipt is not accepted. The tickets are nonrefundable, but if a storm closes the ride or your plans fall apart, the &ldquo;Change booking&rdquo; link in your confirmation email lets you move to another night when there is room.</p>'
 '<div class="amx-trip__act">' + fh(FH, 'Pick a night on FareHarbor') +
 '<a class="amx-link" href="/christmas-train-rides/california/holiday-lights-train-ride-los-angeles">Our Holiday Lights ride page</a>'
 + ext(G + '/holiday-lights-train-ride/', 'Railroad&rsquo;s Holiday Lights page') + '</div></div></li></ol>'
 '<h3 class="amx-h3">Every night left, and which hour windows were still open</h3>'
 '<p>FareHarbor sells the ride in one-hour entry windows, three on weeknights and four on Friday to Sunday and New Year&rsquo;s Day. On December 8, 2026, %d of the %d remaining windows were open and %d had sold out (struck through). The railroad warns that December weekends sell out most nights and that the closer it gets to Christmas, the faster they go.</p>' % (nslot - nsold, nslot, nsold)
 + board +
 '<div class="amx-trip__act gpx-cal-act">' + fh(FH_CAL(2026, 12), 'December nights on FareHarbor', 'amx-btn') + fh(FH_CAL(2027, 1), 'January 1 to 3 on FareHarbor', 'amx-btn') + '</div>'
 '<div class="gpx-pair">' + photo(P_PLAT, 1536, 1229, 'The covered station platform at night, its roof edged in white string lights, with a small train waiting and families walking past glowing blue light displays', 'The station on a Holiday Lights night.')
 + photo(P_SLEIGH, 2311, 1537, 'A glowing Santa in a red sleigh pulled by lit reindeer beside a bank of blue and white lights in the dark', 'One of the lit scenes along the loop.') + '</div>'
 '<aside class="amx amx-dm" aria-label="How to skip the worst of the wait"><div class="rtt-mp-dm"><p class="rtt-mu-k">How to skip the worst of the wait</p><ol class="rtt-mp-dm__list" role="list">'
 '<li><b>Go on a weeknight</b><span>The railroad says weekdays are much quieter; Friday to Sunday the boarding line can run 20 to 90 minutes.</span></li>'
 '<li><b>Aim past 7 pm</b><span>Peak hours are 5 to 7 pm every night, whatever the day. As long as you are in line with tickets before the last train, you ride.</span></li>'
 '<li><b>Come with tickets and the whole party</b><span>Ticket holders skip the ticket line and go straight to boarding, but the group has to be complete to board.</span></li>'
 '<li><b>Watch the sky</b><span>Heavy rain or high wind can shut the ride for the night; the railroad posts closures on its Instagram and Facebook first.</span></li></ol></div></aside>'
 '<aside class="amx amx-dm" aria-label="Want Santa too"><div class="rtt-mp-dm"><p class="rtt-mu-k">Want Santa too?</p><ol class="rtt-mp-dm__list" role="list">'
 '<li><b>North Pole Railway at Travel Town</b><span>Across the park by the zoo, the <a href="/christmas-train-rides/california/north-pole-railway-at-travel-town-los-angeles">North Pole Railway</a> pairs an effects-filled ride with Santa visits on select nights to December 24. It is a different operator and ticket; people often mix the two up.</span></li>'
 '<li><b>A real Polar Express</b><span>There is no Polar Express in Griffith Park. The nearest is the <a href="/christmas-train-rides/california/polar-express-train-ride-perris">Southern California Railway Museum</a> in Perris; Orange County has the <a href="/christmas-train-rides/california/christmas-train-irvine-regional-park">Irvine Park Railroad Christmas Train</a>, and our <a href="/blog/christmas-train-ride-california">California Christmas train guide</a> lists the rest.</span></li></ol></div></aside>'
 '<p class="amx-note">Dates, hours, closures, ticket rules and policies from the railroad&rsquo;s Holiday Lights page, its 2026 flyer and its FareHarbor listing; open and sold-out windows from FareHarbor&rsquo;s public calendar. All checked December 8, 2026. Booking through our FareHarbor links may earn Rally Takes the Train a small commission at no cost to you.</p></section>')

# ---------- 2. History ----------
def roster(rows):
    return '<dl class="amx-roster">' + ''.join('<div><dt><b>%s</b><span>%s</span></dt><dd>%s</dd></div>' % r for r in rows) + '</dl>'

story = ('<section class="rtt-mp-sec amx" id="story" aria-labelledby="gpx-story-h"><h2 id="gpx-story-h">From a Kansas City showman to the Gustavsons</h2>'
 '<p>Samuel Borstein had already run a train ride in Kansas City when he opened the Griffith Park &amp; Southern in 1948. Apart from a few years in the 1950s it has carried riders ever since, which lets its operators claim more than 75 years of trains in the park. The layout most families know dates from a 1960s rebuild that laid the original figure-8 track and put up the barn, the station and the bridge. In 1972 the Railroad Supply Company, a firm that built small-scale track and live steam engines, began working the line, and the clothing chain Miller&rsquo;s Outpost donated the false-front Old Town the train still rolls past.</p>'
 '<p>The same crew went on to build and run the 16-inch gauge train at Travel Town Museum, so the two rides grew up as siblings. Railroad Supply split its ride business off as GP Recreations in 1989, and in 1999 the Gustavson family, who had worked inside GP Recreations for years, bought it and set up GP Rah Enterprises, LLC that December. The company counts its stewardship of this line from 1972 and of the Travel Town Railroad from 1978, and runs both under concession contracts with the City of Los Angeles Department of Recreation and Parks. In 2022 more Gustavson family members and longtime staff member Luis Saludes joined the ownership.</p>'
 '<p>A few decisions show the kind of operator it is. In 1994 the family converted every locomotive from gasoline to propane, voluntarily, as its small part in cleaning up Los Angeles air. The holiday evening ride came back in 2015. The pandemic shut both trains from 2020 until April 2021. Today the two railroads keep five locomotives and 21 passenger coaches ready year round, run 364 days a year weather permitting, and together carry nearly 500,000 riders a year.</p>'
 + photo(P_1948, 1440, 1202, 'A black and white photograph of the early miniature railroad yard in Griffith Park, with a small station, a water tower and several tracks below the hills', 'An early view of the line, from the railroad&rsquo;s own collection.')
 + roster([
  ('1948', 'Opening day', 'Samuel Borstein, late of a Kansas City train ride, opens the Griffith Park &amp; Southern.'),
  ('1950s', 'A short pause', 'The only years the line has not run.'),
  ('1960s', 'The rebuild', 'The figure-8 track, barn, station and bridge go in.'),
  ('1972', 'Railroad Supply Company', 'The track and live-steam builders take over the ride; Miller&rsquo;s Outpost donates the Old Town.'),
  ('1975 to 1978', 'A sister line', 'The 16-inch gauge Travel Town track is built; the company runs that ride from 1978.'),
  ('1989', 'GP Recreations', 'The ride business splits from Railroad Supply.'),
  ('1994', 'Propane', 'Every locomotive is converted from gasoline.'),
  ('December 1999', 'GP Rah Enterprises', 'The Gustavson family buys the business.'),
  ('2015', 'Lights return', 'The evening holiday ride is revived.'),
  ('2020 to 2021', 'Closed', 'Shut for COVID-19 until April 2021.'),
  ('2022', 'New partners', 'More Gustavsons and Luis Saludes join the ownership.'),
 ]) + '</section>'
 '<aside class="rtt-mp-unique amx-only" aria-labelledby="only-here"><p class="rtt-mp-unique__k">Only here</p><h2 id="only-here">The oldest small train in the city&rsquo;s biggest park</h2><p>Plenty of parks have a kiddie train. This one has kept running on the same patch of Griffith Park for more than 75 years, under one family-run company since 1972, and with its Travel Town sibling it carries close to half a million riders a year, for a few dollars a ticket.</p></aside>')

engines = ('<section class="rtt-mp-sec amx amx-cars" id="engines" aria-labelledby="gpx-eng-h"><h2 id="gpx-eng-h">Three engines on 18.5-inch track</h2>'
 '<p>The trains here are 1/4 and 1/3 scale models of real locomotives and cars, which the operators like to call miniature antiques. The Griffith Park &amp; Southern runs on 18.5-inch gauge track (Travel Town&rsquo;s is 16-inch), and three locomotives work it. On the mile, the train crosses several bridges, including a 60-foot wood and steel box girder span, ducks through the 80-foot tunnel and passes the Western Old Town.</p>'
 + roster([
  ('Colonel Griffith', '2-8-0, 1983', 'Built by Severn Lamb Ltd., a British firm that has made models for the Smithsonian. The power is hidden in the tender: a four-cylinder Wisconsin engine on propane drives a hydraulic pump, which turns a hydraulic motor on the locomotive.'),
  ('Freedom Train', 'Streamliner, 1950s', 'An A and B unit pair from All American Streamliner Co. of Los Angeles, styled after EMC F units. The engineer sits in the B unit. It is the lightest engine, repainted red, white and blue in 1976 to match the bicentennial Freedom Train.'),
  ('Stanley Diamond', '2-6-0 Mogul, 1993', 'Built in Oregon by Gerry Bowden to a design by the railroad&rsquo;s chief engineer, Gene Gustavson, after the narrow gauge engines of Western mining and timber lines. Its twin, the Courage, works Travel Town.'),
  ('The cars', 'Coaches and gondolas', 'Five-seat steel Pullman-style coaches from All American Streamliner in the 1950s, and six-seat wood gondolas built by Skeets Simpson in 1993 to an Erik Thomsen design from the Redwood Valley Railway.'),
 ]) + '<div class="gpx-pair">'
 + photo(P_FREEDOM, 2560, 1702, 'A small red, white and blue streamliner locomotive pulling open passenger cars along a dirt-lined track past a cactus and pine trees', 'The Freedom Train on the loop.')
 + photo(P_TOWN, 1500, 1125, 'A row of red and weathered wooden false-front buildings, including a blacksmith shop, beside the miniature track under shade trees', 'The Western Old Town, donated by Miller&rsquo;s Outpost in 1972.') + '</div></section>')

# ---------- 3. Booking (day rides, parties, calendar) ----------
rides = ('<section class="rtt-mp-sec amx amx-trips" id="rides" aria-labelledby="gpx-rides-h"><h2 id="gpx-rides-h">A dollar-scale day ride</h2>'
 '<p>By day there is nothing to book. You walk up, buy at the window and ride, and the ticket is good any time the day ride is open that day. Trains go about every 20 minutes and each ride lasts about ten minutes.</p>'
 '<ol class="amx-list" role="list">'
 '<li class="amx-trip"><div class="amx-trip__n"><b>1</b><span>mile loop, about 10 minutes</span></div><div class="amx-trip__b"><h3>Griffith Park &amp; Southern day train</h3>'
 '<p class="amx-trip__k">Opens at 10 am every day except Thanksgiving and Christmas Day. In spring and summer it runs to 4:30 pm on weekdays and 5 pm on weekends; in fall and winter to 4 pm and 4:30 pm, and from November 1 to mid January it closes earlier, around 3:45 pm, to make room for the evening lights. On weekdays the trains stop for a 45-minute lunch break sometime between 12:30 and 1 pm, depending on the crowd. It closes early on Christmas Eve and New Year&rsquo;s Eve and keeps its regular schedule on other holidays.</p>'
 '<p class="amx-trip__fare">Posted fares: $4 adults; $3 for ages 17 and under and seniors over 60; children 18 months and younger free with a paying adult. A value pack of 20 or more tickets is $3 each ($60 minimum) and never expires. Sold at the window only; there are no online sales.</p>'
 '<div class="amx-trip__act">' + ext(G + '/hours/', 'Hours and fares', 'amx-btn amx-btn--go') + '</div></div></li>'
 '<li class="amx-trip"><div class="amx-trip__n"><b>2</b><span>years and up for the simulator</span></div><div class="amx-trip__b"><h3>Doron T-6 Simulator</h3>'
 '<p class="amx-trip__k">A motion ride next to the station: the seats sit on a hydraulic platform that rocks and dips with the film on the screen. The railroad lists two shows, &ldquo;Roller Coaster&rdquo; and &ldquo;Rats Race.&rdquo;</p>'
 '<p class="amx-trip__fare">$5 a rider. Riders must be at least 2, and under 5 must ride with a paying adult. A 10-pass value pack is $40.</p></div></li>'
 '<li class="amx-trip"><div class="amx-trip__n"><b>2</b><span>loops of Travel Town</span></div><div class="amx-trip__b"><h3>Travel Town Railroad, the sister line</h3>'
 '<p class="amx-trip__k">The same company runs the 16-inch gauge train at Travel Town Museum, 5200 Zoo Dr., a two-lap ride around the outdoor collection of full-size locomotives and cars. It is a separate stop across the park with its own ticket window, and it keeps different days and hours, so check the railroad&rsquo;s hours page before driving over.</p>'
 '<p class="amx-trip__fare">Same posted fares as the Griffith Park train.</p>'
 '<div class="amx-trip__act"><a class="amx-link" href="/museums/travel-town-museum-los-angeles-california">Our Travel Town Museum guide</a></div></div></li></ol>'
 + photo(P_LONG, 1500, 1125, 'A long blue miniature train curving along a shaded track below tall pines and ivy, with a small station shelter ahead', 'The loop runs under the trees for much of the mile.')
 + '<p class="amx-note">Hours and fares from the railroad&rsquo;s Hours &amp; Prices page and FAQ, checked December 8, 2026. The railroad itself says fares run $3 to $5 by age, so confirm at the window.</p></section>')

party = ('<section class="rtt-mp-sec amx" id="party" aria-labelledby="gpx-party-h"><h2 id="gpx-party-h">Picnic pens with a western front</h2>'
 '<p>For birthdays, the railroad rents two fenced outdoor enclosures beside the trains. Every rental includes 20 train tickets that never expire, an attendant to help set up and clean up, a 20-foot square canopy and two picnic tables seating about 20.</p>'
 '<div class="amx-tbl" role="region" aria-label="Party area rental rates" tabindex="0"><table><thead><tr><th scope="col">Area</th><th scope="col">2 hours</th><th scope="col">3 hours</th><th scope="col">4 hours</th><th scope="col">What it is like</th></tr></thead><tbody>'
 '<tr><th scope="row">Coyote Meadow</th><td>$200</td><td>$275</td><td>$325</td><td>Hand-painted western facade, close to the station and the cafe, room for a bounce house on the grass next door. Nearer the road. All day $400.</td></tr>'
 '<tr><th scope="row">Oak Grove</th><td>$250</td><td>$300</td><td>$350</td><td>Bigger, painted with trains and a ticket booth, shaded by a big California oak, past the old pony corrals. All day $425.</td></tr>'
 '</tbody></table></div>'
 '<ul class="amx-dos" role="list"><li><b>Add-ons.</b> The Little Engineer&rsquo;s Birthday Package ($75) adds a gift table, 10 more train tickets, a train play table and an engineer cap, wooden whistle, bandana and button for the birthday child; the cap set alone is $20. Cornhole, ring toss and a pi&ntilde;ata stand rent separately, and extra train passes are $3.</li>'
 '<li><b>Booking.</b> Reserve online through FareHarbor; its checkout shows the price with fees. Two-hour slots are mostly weekdays, and the four-hour 10 am to 2 pm slot is the most popular.</li>'
 '<li><b>Travel Town parties</b> are booked through the city at reg.laparks.org, not through this railroad.</li></ul>'
 '<div class="amx-trip__act">' + fh(FH_PARTY, 'Check party dates on FareHarbor', 'amx-btn') + ext(G + '/picnic-party-area-rentals/', 'Party area details') + '</div>'
 '<p class="amx-note">Rates as posted on the railroad&rsquo;s party page, checked December 8, 2026, before fees.</p></section>')

year = ('<section class="rtt-mp-sec amx amx-year" id="year" aria-labelledby="gpx-yr-h"><h2 id="gpx-yr-h">The Crystal Springs calendar</h2>'
 '<ul class="amx-cal" role="list">'
 '<li><b>Every day</b><span>The day train and simulator, except Thanksgiving and Christmas Day.</span></li>'
 '<li><b>Spring</b><span>An Easter train ride with Easter Bunny visits, nostalgic carnival games and photos (April 3 to 5 in 2025).</span></li>'
 '<li><b>October</b><span>The I-Spy Halloween Train Ride: an I-Spy map of hidden pumpkins along a decorated track and a treat for every rider. In 2026 it ran on the last two October weekends, $8 a rider.</span></li>'
 '<li><b>Nov to Jan</b><span>The Holiday Lights Train Ride, November 21, 2026 to January 3, 2027.</span></li></ul>'
 '<p class="amx-note">The railroad posts each event first on its Instagram and special events page. The 2027 Easter and Halloween dates had not been announced on December 8, 2026.</p>'
 '<form class="amx-alert" id="ticket-alerts" novalidate aria-labelledby="gpx-al-h"><h3 id="gpx-al-h">Get a heads-up when Griffith Park tickets open</h3><p>Choose the events you want to catch. We send a single email when booking opens, then nothing else.</p>'
 '<fieldset><legend class="rtt-sr">Events to hear about</legend>'
 '<label><input type="checkbox" name="s" value="lights-2027" checked><span>Holiday Lights 2027</span></label>'
 '<label><input type="checkbox" name="s" value="easter-2027"><span>Easter train 2027</span></label>'
 '<label><input type="checkbox" name="s" value="halloween-2027"><span>I-Spy Halloween 2027</span></label></fieldset>'
 '<div class="amx-alert__row"><label class="rtt-sr" for="amx-email">Your email</label><input id="amx-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required><button type="submit" class="amx-btn amx-btn--go"><span>Email me once</span></button></div>'
 '<p class="amx-alert__err" role="alert"></p><p class="amx-alert__fine">Sent by Rally Takes the Train, a small family-run site; we do not work for the railroad. We keep your address to ourselves, and any email can be unsubscribed in one click. <a href="/privacy">Privacy policy</a></p><p class="amx-alert__ok" role="status" hidden></p></form></section>')
NAMES = {'lights-2027': 'Holiday Lights 2027', 'easter-2027': 'Easter train 2027', 'halloween-2027': 'I-Spy Halloween 2027'}

# ---------- 4. kids, before ----------
kids = ('<section class="rtt-mp-sec amx" id="kids" aria-labelledby="gpx-kids-h"><h2 id="gpx-kids-h">Which Griffith Park ride for which child</h2>'
 '<p>This railroad is built for the youngest train fans. Ten minutes is short enough for a two-year-old, the tunnel gets a cheer every lap, and a day ticket costs less than a coffee. The night ride is the same length, so the hard part is the line, not the train.</p>'
 '<ul class="amx-age" role="list">'
 '<li><b>Under 2</b><span>Free up to 18 months, day or night, riding with a paying adult.</span></li>'
 '<li><b>2 to 5</b><span>The day train, maybe twice. For the lights, pick a weeknight and the first hour to beat both the line and bedtime. Children 5 and under must ride with an adult.</span></li>'
 '<li><b>6 to 9</b><span>Ride the train and the T-6 Simulator, then drive over to the big engines at Travel Town.</span></li>'
 '<li><b>10 and up</b><span>The Holiday Lights at their prettiest, after 7 pm, or a Sunday at the Live Steamers next to Travel Town.</span></li></ul>'
 + photo(P_YARD, 2560, 1920, 'Two small steam-style locomotives, one green and one red, side by side under the covered platform of the miniature station', 'Two trains at the station platform.') + '</section>')

panel = ('<div class="rtt-mp-panel amx-glance"><div class="rtt-route-facts rtt-mp-glance"><p class="rtt-route-facts__k">Griffith Park &amp; Southern at a glance</p><dl>'
 '<dt>Boards at</dt><dd>The station at 4400 Crystal Springs Dr., Los Angeles, CA 90027, by Griffith Park Cafe</dd>'
 '<dt>Christmas</dt><dd>Holiday Lights Train Ride, November 21, 2026 to January 3, 2027, about 10 minutes, $17.17 a person all in online</dd>'
 '<dt>Day train</dt><dd>Daily from 10 am, about 10 minutes, posted fares $4 adult and $3 child or senior, in person only</dd>'
 '<dt>Track</dt><dd>About one mile, 18.5-inch gauge, 80-foot tunnel, 60-foot box girder bridge</dd>'
 '<dt>Operator</dt><dd>GP Rah Enterprises, LLC, family owned</dd>'
 '<dt>Accessibility</dt><dd>Wheelchairs go to the platform; riders must step up 8 inches into the car. Accessible parking by the station.</dd></dl>'
 '<p class="rtt-mp-checked">Hours, fares and policies as the railroad posts them, checked December 8, 2026. Confirm before you go.</p>'
 '<ul class="rtt-mp-hl" role="list"><li>Running since 1948</li><li>About one mile of track</li><li>80-foot tunnel</li><li>1/4 and 1/3 scale trains</li><li>Propane since 1994</li><li>Holiday Lights Train Ride</li></ul></div>'
 '<div class="rtt-mp-contact" id="contact"><p class="rtt-mu-k">Contact and directions</p><ul class="rtt-mp-contact__list">'
 '<li><span>Station</span><a href="https://www.google.com/maps/search/?api=1&amp;query=4400%20Crystal%20Springs%20Dr%2C%20Los%20Angeles%2C%20CA%2090027" target="_blank" rel="noopener">4400 Crystal Springs Dr., Los Angeles, CA 90027<span class="rtt-sr">(opens in a new tab)</span></a></li>'
 '<li><span>Phone (voicemail)</span><a href="tel:+18188812586">(818) 881-2586</a></li>'
 '<li><span>Email</span><a href="mailto:info@griffithparktrains.com">info@griffithparktrains.com</a></li>'
 '<li><span>Holiday tickets</span><a href="mailto:bookings@griffithparktrains.com">bookings@griffithparktrains.com</a></li>'
 '<li><span>Website</span><a href="https://www.griffithparktrainrides.com/" target="_blank" rel="noopener">griffithparktrainrides.com<span class="rtt-sr">(opens in a new tab)</span></a></li></ul>'
 + acts + '</div></div>')

before = ('<section class="rtt-mp-sec amx" id="before" aria-labelledby="gpx-bf-h"><h2 id="gpx-bf-h">Lines, lots and the 8-inch step</h2>'
 '<p>The station is on Crystal Springs Drive, on the east side of the park, between Griffith Park Cafe and the old pony ride corrals (the pony rides closed in December 2022). It is not the Travel Town train, which boards on Zoo Drive on the far side of the park, so check which address is in your map before you set off.</p>'
 '<ul class="amx-dos" role="list">'
 '<li><b>Parking is free</b> in the narrow lot beside the trains, with an overflow lot a short walk away. Accessible spaces are in the lot by the station. On light nights bring a flashlight or headlamp for the walk.</li>'
 '<li><b>The step.</b> The antique cars cannot take a wheelchair or walker. Chairs can come up to the train on the platform, but a rider must be able to step up, or be lifted by their own party, 8 inches into the car; staff are not allowed to lift guests.</li>'
 '<li><b>Dress warmly</b> at night; the railroad warns it gets cold once the train is moving.</li>'
 '<li><b>Food.</b> No food or drinks on the trains. Griffith Park Cafe next door opens most days at 8 am for breakfast, coffee, boba and sandwiches, and stays open for hot drinks on light nights; you can call ahead. It is a separate business from the railroad.</li>'
 '<li><b>Pets</b> are welcome in the park on a leash but not on the trains; only service animals ride.</li>'
 '<li><b>No smoking or vaping</b> anywhere on the property, lines included.</li>'
 '<li><b>Big groups.</b> There are no group discounts on the lights ride; a party of more than 20 should email the railroad first. By day, groups of 10 or more can call ahead, and the 20-ticket value pack is the group rate.</li>'
 '<li><b>Photos.</b> Personal photos are fine; commercial shoots need a City of Los Angeles permit.</li>'
 '<li><b>Supporting the railroad.</b> Riding, renting a party area and coming back for the seasonal events is how this family business stays on the track. Its website lists job openings, takes donation requests from community groups and has an email list for event news, discounts and party openings.</li>'
 '<li><b>Not the same people.</b> The railroad is not part of the Los Angeles Live Steamers, the old pony rides or the cafe, even though they are neighbors.</li></ul>'
 + panel + photo(P_BRIDGE, 2255, 1158, 'A miniature train crossing a bridge outlined in white and red lights in the dark', 'Crossing the lit bridge on the holiday loop.') + '</section>')

share = ('<aside class="amx amx-share gpx-share" aria-labelledby="amx-share-h" data-ke-skip><div><h2 id="amx-share-h">Planning a lights night with friends?</h2><p>Send them the open hour windows, the free-parking note and the 18-month rule before you all pick a night.</p><div class="amx-share__b">'
 '<button type="button" class="amx-btn amx-btn--go" data-amx-share="native" hidden>Share</button><button type="button" class="amx-btn" data-amx-share="copy">Copy link</button>'
 + ''.join('<a class="amx-chip" data-amx-share="%s" data-ke-skip data-no-rbo%s href="#">%s</a>' % (k, '' if k in ('sms', 'email') else ' target="_blank" rel="noopener"', n)
           for k, n in [('sms', 'Text'), ('whatsapp', 'WhatsApp'), ('facebook', 'Facebook'), ('pinterest', 'Pinterest'), ('email', 'Email'), ('x', 'X'), ('threads', 'Threads'), ('bluesky', 'Bluesky'), ('reddit', 'Reddit')]) +
 '</div></div></aside>')

def S(href, label): return '<li><a href="%s" target="_blank" rel="noopener">%s<span class="rtt-sr"> (opens in a new tab)</span></a></li>' % (href, label)
src = ('<details class="rtt-post__box rtt-mu-src"><summary class="rtt-post__box-k">Sources</summary><ul>'
 + S(G + '/', 'Griffith Park &amp; Southern Railroad official website')
 + S(G + '/holiday-lights-train-ride/', 'Holiday Lights Train Ride')
 + S('https://fareharbor.com/embeds/book/griffithparktrainrides/items/501055/', 'Holiday Light Festival tickets on FareHarbor')
 + S(G + '/hours/', 'Hours and prices')
 + S(G + '/faqs-2/', 'Frequently asked questions')
 + S(G + '/about-us/', 'About us and historical timeline')
 + S(G + '/our-trains/', 'Our trains')
 + S(G + '/picnic-party-area-rentals/', 'Picnic and party area rentals')
 + S(G + '/special-events/', 'Special events')
 + S('https://www.facebook.com/griffithparktrainrides', 'Griffith Park &amp; Southern Railroad on Facebook')
 + S('https://www.instagram.com/griffithparktrainrides/', 'Griffith Park &amp; Southern Railroad on Instagram')
 + '</ul><p>Everything here comes from the railroad&rsquo;s own pages, flyer and FareHarbor listing, checked December 8, 2026. Photos courtesy of Griffith Park Train Rides. Our October 19, 2026 version of this page also used Wikipedia for history.</p></details>')

# ---------- FAQ ----------
faqs = [
 ('Does Griffith Park have a Christmas train in 2026?', 'Yes. The Holiday Lights Train Ride runs every evening from November 21, 2026 to January 3, 2027 at the Griffith Park &amp; Southern Railroad, 4400 Crystal Springs Dr., except November 26, December 24, December 25 and December 31. Hours are 5 to 8 pm Monday to Thursday and 5 to 9 pm Friday to Sunday.'),
 ('How much are Griffith Park Holiday Lights train tickets?', 'General Entry is $10 a person before fees on the railroad&rsquo;s 2026 flyer, which came to $17.17 a person with all fees and tax at checkout on December 8, 2026. Babies 18 months and younger ride free without a ticket. There are no group discounts.'),
 ('Where do you buy Griffith Park & Southern Railroad tickets?', 'Holiday Lights tickets are sold online only, through the railroad&rsquo;s FareHarbor store, for a chosen night and hour window. Everyday train and simulator tickets are the opposite: they are sold only in person at the ticket window and are good any time that day.'),
 ('Does the Griffith Park holiday train sell out?', 'Often, on weekends. The railroad says it sells out most December weekend nights and faster as Christmas gets closer. On December 8, 2026, FareHarbor still showed open windows on every remaining night; only the 6 pm window on December 12 and the 5 pm window on December 13 were sold out.'),
 ('How long is the Holiday Lights Train Ride?', 'The ride itself is about 10 minutes around the mile-long decorated loop. Trains leave about every 20 minutes. Allow extra time for the boarding line, which the railroad says runs from about 20 minutes to as long as 90 on the busiest Friday to Sunday nights.'),
 ('Is Santa on the Griffith Park Christmas train?', 'No. The railroad says Santa is not part of the Holiday Lights ride, though surprise guests sometimes appear. For a Santa visit in the same park, the North Pole Railway at Travel Town is a separate ticketed experience with Santa on select nights through December 24.'),
 ('Is the North Pole Railway at Griffith Park the same as the Holiday Lights train?', 'No. The North Pole Railway is at Travel Town Museum on Zoo Drive, on the other side of Griffith Park, and is sold on its own website. The Holiday Lights Train Ride is at the Griffith Park &amp; Southern station on Crystal Springs Drive.'),
 ('Is there a Polar Express in Griffith Park?', 'No. The nearest licensed Polar Express to Los Angeles runs at the Southern California Railway Museum in Perris. Griffith Park&rsquo;s Christmas rides are the Holiday Lights Train Ride and the North Pole Railway at Travel Town.'),
 ('What if it rains on our Holiday Lights night?', 'Heavy rain and high wind can close the ride; the railroad posts updates on Instagram and Facebook. Tickets are nonrefundable, but if the railroad closes, or you cannot come, it will help you move to another night when there is space, using the Change booking link in your confirmation.'),
 ('What are the Griffith Park train hours?', 'The day train opens at 10 am daily. It runs to 4:30 pm on weekdays and 5 pm on weekends in spring and summer, to 4 pm and 4:30 pm in fall and winter, and closes around 3:45 pm from November 1 to mid January. Weekday trains stop 45 minutes for lunch between about 12:30 and 1 pm.'),
 ('How much does the regular Griffith Park train ride cost?', 'The railroad posts $4 for adults and $3 for children 17 and under and seniors over 60, with children 18 months and under free. The T-6 Simulator is $5. Twenty or more tickets are $3 each.'),
 ('Is the Griffith Park train good for toddlers?', 'Yes. The ride is about 10 minutes, inexpensive, and full of things to point at: a tunnel, bridges and a little western town. Children 5 and under ride with an adult. Plan around the weekday lunch stop.'),
 ('Is parking free at the Griffith Park & Southern Railroad?', 'Yes. There is a free lot beside the trains and an overflow lot within walking distance, with accessible spaces by the station. Most parking in Griffith Park is free.'),
 ('Is the Griffith Park train wheelchair accessible?', 'Partly. Wheelchairs and walkers can come onto the platform, but the antique cars cannot hold them, and riders must step up, or be lifted by their own group, 8 inches into the car. Staff cannot lift guests.'),
 ('Can you have a birthday party at the Griffith Park train?', 'Yes. Coyote Meadow and Oak Grove are fenced party areas beside the trains, from $200 and $250 for two hours, each with 20 train tickets, a canopy, tables for about 20 and an attendant. Book them online.'),
 ('Who runs the Griffith Park & Southern Railroad?', 'GP Rah Enterprises, LLC, a family business owned by the Gustavson family since 1999, which traces its operation of the line to 1972 and also runs the Travel Town Railroad. Samuel Borstein opened the railroad in 1948. It is not connected to the Los Angeles Live Steamers.'),
 ('Are dogs allowed on the Griffith Park train?', 'No. Pets are not allowed on the trains, day or night; only service animals ride. Leashed dogs are fine elsewhere in the park.'),
]
faq_html = '<div class="rtt-post__faq">' + ''.join('<details id="faq-%d"><summary>%s</summary><p>%s</p></details>' % (i + 1, q.replace('&', '&amp;').replace('&amp;amp;', '&amp;'), a) for i, (q, a) in enumerate(faqs)) + '</div>'
nf = len(faqs)
faq = '<h2 id="faq">Griffith Park train questions, <em>answered</em></h2>' + faq_html
route = '<nav class="rtt-route-crumb" aria-label="Back"><a href="/museums/train-museums-california">Back to train museums in California</a></nav>'

# ---------- structured data ----------
def plain(s):
    s = re.sub(r'<[^>]+>', '', s)
    for k, v in (('&rsquo;', '’'), ('&ldquo;', '“'), ('&rdquo;', '”'), ('&amp;', '&'), ('&ntilde;', 'ñ')): s = s.replace(k, v)
    return s
g = ld['@graph']
OP = PU + '#operator'
FHP = 'https://fareharbor.com/embeds/book/griffithparktrainrides/items/501055/'
IMG = [UP + P_LASER, UP + P_PLAT, UP + P_FREEDOM]
for x in g:
    t = x.get('@type')
    if t == 'FAQPage':
        x['mainEntity'] = [{'@type': 'Question', '@id': PU + '#faq-%d' % (i + 1), 'name': plain(q), 'acceptedAnswer': {'@type': 'Answer', 'text': plain(a)}} for i, (q, a) in enumerate(faqs)]
    elif x.get('@id') == PU + '#museum':
        x['description'] = plain(re.search(r'<p class="rtt-post__lede">(.*?)</p>', top).group(1))
        x['priceRange'] = '$3 to $17.17'
        x['telephone'] = '+1-818-881-2586'
        x['openingHoursSpecification'] = [
            {'@type': 'OpeningHoursSpecification', 'name': 'Day train, November 1 to mid January', 'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], 'opens': '10:00', 'closes': '15:45'},
            {'@type': 'OpeningHoursSpecification', 'name': 'Holiday Lights Train Ride, Monday to Thursday', 'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], 'opens': '17:00', 'closes': '20:00', 'validFrom': '2026-11-21', 'validThrough': '2027-01-03'},
            {'@type': 'OpeningHoursSpecification', 'name': 'Holiday Lights Train Ride, Friday to Sunday', 'dayOfWeek': ['Friday', 'Saturday', 'Sunday'], 'opens': '17:00', 'closes': '21:00', 'validFrom': '2026-11-21', 'validThrough': '2027-01-03'}]
        x['additionalProperty'] = [{'@type': 'PropertyValue', 'name': n, 'value': v} for n, v in [
            ('Operator', 'GP Rah Enterprises, LLC (family owned)'),
            ('Track', 'About one mile, 18.5-inch gauge, 80-foot tunnel, 60-foot box girder bridge'),
            ('Day train fares', '$4 adults; $3 ages 17 and under and seniors over 60; 18 months and under free; in person only'),
            ('T-6 Simulator', '$5 per rider, ages 2 and up'),
            ('Holiday Lights Train Ride 2026', 'November 21, 2026 to January 3, 2027; General Entry $17.17 per person including fees online; closed Nov 26, Dec 24, 25 and 31')]]
        x['image'] = IMG
    elif x.get('@id') == OP:
        x['name'] = 'GP Rah Enterprises, LLC'
        x['alternateName'] = 'Griffith Park Train Rides'
    elif t == 'WebPage':
        x['dateModified'] = '2026-12-08'; x['lastReviewed'] = '2026-12-08'
    elif t == 'BlogPosting':
        x['dateModified'] = '2026-12-08'
assert any(x.get('@id') == PU + '#museum' and 'priceRange' in x for x in g)
g.append({'@type': 'TouristTrip', '@id': PU + '#holiday-lights', 'name': 'Holiday Lights Train Ride at Griffith Park & Southern Railroad',
          'description': 'A 10-minute evening train ride around a mile-long loop in Griffith Park decorated with thousands of lights, nightly November 21, 2026 to January 3, 2027 except Nov 26, Dec 24, 25 and 31.',
          'provider': {'@id': OP}, 'touristType': 'Families with young children', 'image': UP + P_LASER,
          'offers': [{'@type': 'Offer', 'name': 'General Entry, all ages (fees included)', 'price': '17.17', 'priceCurrency': 'USD', 'url': FHP, 'availability': 'https://schema.org/InStock', 'validThrough': '2027-01-03'}]})
g.append({'@type': 'TouristTrip', '@id': PU + '#day-train', 'name': 'Griffith Park & Southern day train ride', 'description': 'A 10-minute, mile-long ride over bridges, through an 80-foot tunnel and past the Western Old Town, daily from 10 am.',
          'provider': {'@id': OP}, 'touristType': 'Families',
          'offers': [{'@type': 'Offer', 'name': n, 'price': p, 'priceCurrency': 'USD'} for n, p in [('Adult', '4.00'), ('Child 17 and under or senior over 60', '3.00')]]})
assert not any(x.get('@type') == 'Event' for x in g)
ldj = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>'

# ---------- css / js ----------
css = amx_css.replace('</style>',
 '.rtt-post.rtt-post.amx-page .amx-tbl td:last-child{white-space:normal;min-width:200px}'
 '.amx-share.gpx-share{grid-template-columns:1fr!important}'
 '.rtt-post.rtt-post.amx-page .amx-ph img{width:100%;height:auto}'
 '.rtt-post.rtt-post.amx-page .gpx-pair{display:grid;grid-template-columns:1fr 1fr;gap:14px}'
 '@media(max-width:640px){.rtt-post.rtt-post.amx-page .gpx-pair{grid-template-columns:1fr}}'
 '.rtt-post.rtt-post.amx-page .gpx-board>li>b{min-width:104px}'
 '.rtt-post.rtt-post.amx-page .gpx-board>li.gpx-d--wkend>b{color:#8c1005}'
 '.rtt-post.rtt-post.amx-page .gpx-board>li.gpx-d--off>span{font-style:italic;color:#6b5f58}'
 '.rtt-post.rtt-post.amx-page .gpx-board>li>span{display:flex;flex-wrap:wrap;gap:6px;align-items:center}'
 '.rtt-post.rtt-post.amx-page .gpx-t{display:inline-block;padding:3px 9px;border-radius:999px;font:700 14px/1.4 "Nunito",sans-serif;border:1.5px solid #d9cfc4;color:#8a7f78;text-decoration:line-through}'
 '.rtt-post.rtt-post.amx-page .gpx-t--open{background:#1f3326;border-color:#1f3326;color:#fff;text-decoration:none}'
 '.rtt-post.rtt-post.amx-page .gpx-cal-act{margin:12px 0 18px}'
 '</style>')
js = amx_js
js = re.sub(r'NAMES=\{[^}]*\}', lambda m: 'NAMES=' + json.dumps(NAMES, ensure_ascii=False), js, count=1)
old_ut = 'var U="https://www.rallytakesthetrain.com/museums/arkansas-and-missouri-railroad-springdale",T="Arkansas & Missouri Railroad: train rides from Springdale and Van Buren, cars and fares"'
assert old_ut in js
js = js.replace(old_ut, 'var U="%s",T="Griffith Park & Southern Railroad: Holiday Lights Train Ride nights, day rides and parking"' % PU)
for a_, b_ in [('museum:"arkansas-missouri"', 'museum:"griffith-park-southern"'), ('item_id:"arkansas-missouri"', 'item_id:"griffith-park-southern"'),
               ('city:"Springdale"', 'city:"Los Angeles"'), ('b.set("city","Springdale")', 'b.set("city","Los Angeles")'),
               ('state:"Arkansas"', 'state:"California"'), ('b.set("state","Arkansas")', 'b.set("state","California")'),
               ('b.set("gate_version","amx-1")', 'b.set("gate_version","gpsr-la-amx-1")'),
               ('b.set("ride_id","ar-springdale")', 'b.set("ride_id","ca-griffith-park-holiday-lights")'), ('ride:"ar-springdale"', 'ride:"ca-griffith-park-holiday-lights"'),
               ('b.set("railroad","Arkansas & Missouri Railroad")', 'b.set("railroad","Griffith Park & Southern Railroad")'), ('b.set("town","Springdale")', 'b.set("town","Los Angeles")'),
               ('"Pick at least one trip."', '"Choose at least one event."'), ('"The trips, cars and fares for the A&M train: "', '"Griffith Park Holiday Lights nights, day rides and parking: "'),
               ('if(window.__amx)return;window.__amx=1;', 'if(window.__gpx)return;window.__gpx=1;')]:
    assert a_ in js, a_
    js = js.replace(a_, b_)
for bad in ('arkansas', 'Arkansas', 'Springdale', 'A&M', 'ar-springdale', '"amx-1"'):
    assert bad not in js, bad

body = (top +
 '<div class="rtt-post rtt-mu-page rtt-mp amx-page rtt-mp-adult">' + toc + xmas + story + engines + rides + party + year + kids + before + near + share
 + '</div>\n<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail rtt-mp-adult">' + more + claim + src + faq + route + ldj + '</div>'
 + amx_font + css + js + '\n' + rep_css + '\n<!-- rtt-crosslinks -->\n' + xl_style + xl + '\n')
assert body.count('<details id="faq-') == nf
txt = re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>', '', body)
for bad in ('—', '–', '&mdash;', '&ndash;', 'agical', 'rtt-s1', 'rtt-mp-rally', 'amazon.com', 'Buy on Amazon', 'oloring', 'barnesandnoble', 'I ride a train'):
    assert bad not in txt, bad
vis = re.sub(r'<[^>]+>', '', txt.replace('<!--', ''))
assert '!' not in vis, re.findall(r'.{30}!.{10}', vis)
open(W + 'body.html', 'w').write(body)
print('ok', len(body), 'faq', nf, 'slots', nslot, 'sold', nsold)
