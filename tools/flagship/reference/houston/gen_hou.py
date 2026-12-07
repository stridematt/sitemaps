import json, html, re, urllib.parse
H = '/home/claude/hou/'
C = json.load(open(H + 'hou_cards.json'))
BY = {c['id']: c for c in C}
PAGE = 'https://www.rallytakesthetrain.com/texas-events/houston/best-christmas-activities'
SVG = '<svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>'
esc = lambda s: html.escape(s, quote=False)

# ---------------- new cards ----------------
NEW = [
 dict(id='ev-galveston-holiday-in-the-gardens', slug='holiday-in-the-gardens-galveston-tx', town='Galveston', ty='lights outing', fl='weekend',
      n='Holiday in the Gardens at Moody Gardens', tag='Christmas lights', l='Moody Gardens, 1 Hope Blvd, Galveston, TX 77554',
      u='https://www.moodygardens.com/holiday-season', d=[['2026-11-21', '18:00', '', '2027-01-02']],
      when='Saturday, November 21, 2026 to Saturday, January 2, 2027 (nightly; the lights open at dusk, about 6 pm)',
      cost='Lights trail from $24, ICE LAND from $29, Holiday Pass from $55 (after 4 pm); parking is free', ages='All ages',
      body=['Moody Gardens on Galveston Island runs Holiday in the Gardens from November 21, 2026 to January 2, 2027. The main draw is a mile-long walk under more than two million lights timed to holiday music, opening at dusk, about 6 pm. ICE LAND is a timed indoor exhibit of ice sculptures kept at 9 degrees, and Moody Gardens hands out parkas.',
            'There is also a live show, A Very Electric Christmas, 3D and 4D holiday films, Arctic slides, an ice rink and a kiddie train. Prices depend on age and date: the lights trail starts at $24, ICE LAND at $29 and the Holiday Pass, good after 4 pm, at $55. Skate rental costs extra. Value Nights, Sunday to Thursday from November 30 to December 17, are the cheapest, and parking is free all festival.'],
      tip='Go on a Value Night in early December, and bring warm layers for the outdoor trail.', host='Moody Gardens', hosturl='https://www.moodygardens.com/', signup='Tickets required', checked='2026-11-04'),
 dict(id='ev-galveston-dickens-on-the-strand', slug='dickens-on-the-strand-galveston-tx', town='Galveston', ty='market parade', fl='weekend',
      n='Dickens on The Strand', tag='Holiday festival', l='The Strand Historic District, 2300 Strand, Galveston, TX 77550',
      u='https://www.galvestonhistory.org/events/dickens-on-the-strand', d=[['2026-12-04', '', '', '2026-12-06']],
      when='Friday, December 4 to Sunday, December 6, 2026', cost='Ticketed; buy through Galveston Historical Foundation', ages='All ages',
      body=['Galveston Historical Foundation holds the 53rd Dickens on The Strand from Friday, December 4 to Sunday, December 6, 2026. The Strand becomes Victorian London, with parades, entertainment on four stages and costumed characters in the crowd, and vendors in costume sell food, crafts and gifts from stalls and carts.',
            'For kids, the foundation lists Tiny Tim’s Play Land and a Shopkeeper Skills Village. Entry is ticketed through the foundation’s website. Pets and ice chests are not allowed, and neither are scooters, skateboards or skates.'],
      tip='Leave the scooter at home, and call 409-765-7834 ahead if your family needs accessibility help.', host='Galveston Historical Foundation', hosturl='https://www.galvestonhistory.org/', signup='Tickets required', checked='2026-11-04'),
 dict(id='ev-galveston-the-polar-express-train-ride', slug='the-polar-express-train-ride-galveston-tx', town='Galveston', ty='trains santa', fl='weekend',
      n='The Polar Express Train Ride at Galveston Railroad Museum', tag='Christmas train', l='Galveston Railroad Museum, 2602 Santa Fe Pl, Galveston, TX 77550',
      u='https://galvestonrrmuseum.org/event/the-polar-express/', d=[['2026-11-13', '', '', '2026-12-23']],
      when='November 13 to December 23, 2026 (departure dates and times on the museum’s ticket page); sensory-friendly rides Tuesday, December 15 at 5:30 and 7:15 pm',
      cost='Tickets required; Coach and First Class, prices on the museum’s ticket page', ages='All ages; pajamas encouraged',
      body=['The Galveston Railroad Museum runs THE POLAR EXPRESS Train Ride from November 13 to December 23, 2026. Families board at the 1932 Union Depot for an hour-long round trip to the North Pole, with hot chocolate and a cookie, the story read aloud, carols, and Santa handing each child the first gift of Christmas, a silver bell.',
            'The museum plans sensory-friendly rides on Tuesday, December 15 at 5:30 and 7:15 pm in a dedicated railcar. Pajamas are encouraged for everyone.'],
      tip='Allow about two hours and arrive an hour before departure; final boarding is 10 minutes before the train leaves.', host='Galveston Railroad Museum', hosturl='https://galvestonrrmuseum.org/', signup='Tickets required', checked='2026-11-13'),
 dict(id='ev-kemah-christmas-boat-parade-on-clear-lake', slug='christmas-boat-parade-on-clear-lake-kemah-tx', town='Kemah', ty='parade lights', fl='weekend',
      n='Christmas Boat Parade on Clear Lake', tag='Holiday parade', l='Kemah Boardwalk, 215 Kipp Ave, Kemah, TX 77565',
      u='https://clearlakearea.com/christmas-boat-parade/', d=[['2026-12-12', '18:00', '', '']],
      when='Saturday, December 12, 2026, 6 pm (boats reach the Kemah Boardwalk at about 7:30 pm)', cost='No ticket listed for shore viewing', ages='All ages',
      body=['The Clear Lake Area Chamber of Commerce runs the 65th Christmas Boat Lane Parade on Saturday, December 12, 2026. Fireworks over Nassau Bay start it at 6 pm, and more than 60 lit-up power and sail boats leave from the Nassau Bay Lagoon and South Shore Harbour Marina.',
            'They sail the length of Clear Lake and through the Kemah Channel, reaching the front of the Kemah Boardwalk at about 7:30 pm. Clear Lake Shores, Kemah, League City, Nassau Bay, Seabrook and Webster present the parade.'],
      tip='Claim a spot along the channel early, and bundle up for a late night by the water.', host='Clear Lake Area Chamber of Commerce', hosturl='https://clearlakearea.com/', signup='No sign-up', checked='2026-11-04'),
 dict(id='ev-the-woodlands-market-street-in-lights', slug='market-street-in-lights-the-woodlands-tx', town='The Woodlands', ty='lights', fl='weekend',
      n='Market Street in Lights', tag='Christmas lights', l='Market Street, 9595 Six Pines Dr, The Woodlands, TX 77380',
      u='https://www.visitthewoodlands.com/events/holiday/market-street-in-lights/', d=[['2026-11-19', '17:30', '21:30', '2026-12-31']],
      when='Thursday, November 19 to Thursday, December 31, 2026; a three-minute light show every hour from 5:30 to 9:30 pm', cost='No admission price listed', ages='All ages',
      body=['Market Street in The Woodlands lights up from November 19 to December 31, 2026. Every hour from 5:30 to 9:30 pm, the lights play a three-minute show set to holiday songs around the 70-foot tree in Central Park.',
            'It is a shopping and dining street, so the show fits around dinner. Visit The Woodlands also lists the Market Street Sing-Off, a cappella carols by area high school groups in Central Park, and suggests bringing a blanket.'],
      tip='The shows are on the half hour, so get there a few minutes early for a spot near the tree.', host='Visit The Woodlands', hosturl='https://www.visitthewoodlands.com/', signup='No sign-up', checked='2026-11-04'),
]

TPL = open(H + 'tpl_card_hou.html', encoding='utf-8').read()
SV = re.findall(r'<svg[\s\S]*?</svg>', TPL)  # when, where, cost, (alc), (share)
ICON = {'When': SV[0], 'Where': SV[1], 'Cost': SV[2]}
AGES_ICON = None
MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

def a(s): return html.escape(s, quote=True)

def card_html(e, ages_svg):
    cid = e['id']; key = cid[3:]
    mq = 'https://www.google.com/maps/search/?api=1&query=' + urllib.parse.quote(e['l'])
    cal = {'n': e['n'], 'l': e['l'], 'u': e['u'], 'm': mq, 'd': e['d']}
    calj = a(json.dumps(cal, ensure_ascii=False, separators=(',', ':')))
    d0 = e['d'][0]; y, m, dd = d0[0].split('-'); end = d0[3]
    sub = ''
    if end:
        ey, em, ed = end.split('-'); sub = f'<span class="rtt-xt__s">to {MON[int(em)-1]} {int(ed)}</span>'
    maplink = f'<a class="rtt-map" href="{a(mq)}" target="_blank" rel="noopener" data-map data-ke-skip data-map-n="{a(e["n"])}">{esc(e["l"])}<span class="rtt-map__sr"> (opens in maps)</span></a>'
    li = lambda k, v, ic: f'<li><span class="rtt-xc__i" title="{k}">{ic}</span><span class="rtt-xc__sr">{k}: </span><span class="rtt-xc__v">{v}</span></li>'
    facts = li('When', esc(e['when']), ICON['When']) + li('Where', maplink, ICON['Where']) + li('Cost', esc(e['cost']), ICON['Cost']) + li('Ages', esc(e['ages']), ages_svg)
    cy, cm, cd = e['checked'].split('-')
    body = ''.join(f'<p>{esc(p)}</p>' for p in e['body'])
    tipx = (f'<details class="rtt-xd rtt-xd--tip"><summary><span class="rtt-xd__sp" aria-hidden="true">&#10022;</span><span>Expand to see the parent tip</span><span class="rtt-xd__sp rtt-xd__sp--2" aria-hidden="true">&#10022;</span></summary><div class="rtt-xd__b">'
            f'{body}<p class="rtt-ev__tip"><b>Parent tip:</b> {esc(e["tip"])}</p><dl><dt>Host</dt><dd><a href="{a(e["hosturl"])}" target="_blank" rel="noopener">{esc(e["host"])}<span class="rtt-sr"> (opens in a new tab)</span></a></dd>'
            f'<dt>Address</dt><dd>{maplink}</dd><dt>Sign-up</dt><dd>{esc(e["signup"])}</dd><dt>Confirmed</dt><dd>On the host&rsquo;s page, checked <time datetime="{e["checked"]}">{MONL[int(cm)-1]} {int(cd)}, {cy}</time></dd></dl></div></details>')
    # tail (book link, alerts, share) from the template, with ids swapped
    tail = TPL[TPL.find('<a class="rtt-pe-ride__book"'):]
    old = 'houston-uptown-houston-holiday-lights-on-post-oak-boulevard'
    tail = tail.replace('uptown-houston-holiday-lights-on-post-oak-boulevard-tx', e['slug']).replace(old, key).replace('Uptown Houston Holiday Lights on Post Oak Boulevard', a(e['n']))
    return (f'<section class="rtt-pe-ride" id="{cid}" aria-labelledby="{cid}-h" data-xf-ty="{e["ty"]}" data-xf-fl="{e["fl"]}" data-xf-town="{a(e["town"])}" data-cal="{calj}">\n'
            f'  <div class="rtt-xh"><div class="rtt-xt" aria-hidden="true"><span class="rtt-xt__m">{MON[int(m)-1]}</span><span class="rtt-xt__d">{int(dd)}</span>{sub}</div><div><p class="rtt-pe-ride__op"><span class="rtt-pe-tag rtt-pe-tag--lic">{esc(e["tag"])}</span></p>\n'
            f'  <h3 id="{cid}-h"><a class="rtt-evp-h" href="/christmas-events/{e["slug"]}" data-rtt-evp="{e["slug"]}">{esc(e["n"])}</a></h3></div></div>\n'
            f'  <ul class="rtt-xc" role="list">{facts}</ul>\n  {tipx}\n  {tail}')

for e in NEW: BY[e['id']] = {'id': e['id'], 'slug': e['slug'], 'n': e['n']}

def card(cid, text):
    assert cid in BY, cid
    return f'<a href="#{cid}" data-card="">{esc(text)}</a>'
def evp(cid, text):
    return f'<a href="/christmas-events/{BY[cid]["slug"]}">{esc(text)}</a>'
def stop(t, title_html, p):
    return f'<li><span class="rtt-pl__t">{t}</span><div><b>{title_html}</b><p>{esc(p)}</p></div></li>'
def gli(cid, label, span):
    return f'<li>{card(cid, label)} <span>{esc(span)}</span></li>'

Z = 'ev-houston-txu-energy-presents-zoo-lights'; HPR = 'ev-houston-holiday-train-on-the-hermann-park-railroad'; HIHP = 'ev-houston-holidays-in-hermann-park'
NUT = 'ev-houston-the-nutcracker-houston-ballet'; ALLEY = 'ev-houston-a-christmas-carol-at-alley-theatre'; DG = 'ev-houston-ice-rink-at-discovery-green'
BB = 'ev-houston-christmas-village-at-bayou-bend'; WWL = 'ev-houston-winter-wonderlawn-at-post-houston'; UP = 'ev-houston-uptown-houston-holiday-lights-on-post-oak-boulevard'
DECK = 'ev-houston-deck-the-hall-mayors-holiday-tree-lighting-and-concert-at-hermann-square'; GAL = 'ev-houston-galaxy-lights-at-space-center-houston'
SB = 'ev-houston-christmas-trains-at-second-baptist-woodway'; CMH = 'ev-houston-polar-palooza-real-snow-days-at-childrens-museum-houston'
MG = 'ev-galveston-holiday-in-the-gardens'; DK = 'ev-galveston-dickens-on-the-strand'; PX = 'ev-galveston-the-polar-express-train-ride'; BOAT = 'ev-kemah-christmas-boat-parade-on-clear-lake'
MS = 'ev-the-woodlands-market-street-in-lights'; RAD = 'ev-houston-radiant-nature-at-houston-botanic-garden'; DAI = 'ev-houston-astros-light-up-the-park-at-daikin-park'
MCM = 'ev-houston-photos-with-santa-at-memorial-city-mall'; AQ = 'ev-houston-breakfast-with-santa-at-the-downtown-aquarium'; HMNS = 'ev-houston-holly-jolly-santa-events-and-polar-express-movie-party-at-hmns'
POPS = 'ev-houston-very-merry-pops-at-jones-hall'; JUNIE = 'ev-houston-junie-b-in-jingle-bells-batman-smells-at-main-street-theater'; LITH = 'ev-houston-lights-in-the-heights-in-woodland-heights'
HAY = 'ev-houston-lith-holiday-hayride-in-woodland-heights'; FLURRY = 'ev-houston-snow-flurry-at-the-houston-museum-of-natural-science'; LEVY = 'ev-houston-holiday-festival-at-levy-park'

S = {}
# ---------- own lede ----------
S['lede'] = ('<p class="rtt-post__lede" data-own>Houston does Christmas without the cold: lights you walk through in a T-shirt, a zoo that glows until 10:30 at night, '
             'and a ballet that has played The Nutcracker in this city since 1972. We put every Houston event we could confirm on one page, from Zoo Lights and the '
             'Hermann Park holiday train to the Polar Express in Galveston, checked each date on the host’s own site, and sorted them by what your family needs tonight.</p>')

# ---------- How box ----------
S['how'] = (
'<section class="rtt-how rtt-how--own" data-own aria-labelledby="rtt-how-h"><ul class="rtt-how__who">'
f'<li><strong>With our kids:</strong> we keep a Houston December day to one part of town, because traffic decides how much you see. Hermann Park is the easy one: ride the {evp(HPR, "Hermann Park Railroad holiday train")} in the morning and stay for {evp(Z, "Zoo Lights")} next door after dark (ages 2 and under are free). '
'If crowds are hard for your kids, the sensory-friendly list further down has the quiet sessions.</li>'
f'<li><strong>With the whole family:</strong> when the grandparents are in town, we want a seat for everyone. Houston Ballet’s {evp(NUT, "Nutcracker")} at the Wortham runs about two hours with one intermission, and '
f'{evp(BB, "Christmas Village at Bayou Bend")} lights up a 14-acre estate, with a model train circling a 15-foot tree, free for kids 4 and under.</li>'
f'<li><strong>Just the two of us:</strong> skate at {evp(DG, "Discovery Green")}, walk to the Alley for {evp(ALLEY, "A Christmas Carol")} (no one under 6 is admitted, so it really is a date night), then drive the {evp(UP, "Uptown lights on Post Oak Boulevard")}. '
f'Our no-ticket version is {evp(DECK, "Deck the Hall")} at City Hall on Saturday, December 5, with a fireworks finale.</li></ul>'
'<h2 class="rtt-how__h" id="rtt-how-h">How we’d plan a Houston Christmas with this guide</h2><ol class="rtt-how__steps">'
'<li class="rtt-how__f"><strong><a href="#find">Use the filters</a></strong> to cut the list down to what works tonight: tap Free, Little ones or This weekend, or pick Santa, Lights, Trains or Shows.</li>'
'<li><strong>Open any event</strong> for times, prices, ages and directions, plus the parent tip we’d give a friend, and add it to your calendar in one tap.</li>'
'<li><strong>Book the ones that sell out.</strong> Zoo Lights sells tickets by date, The Polar Express in Galveston and the Nutcracker weekend matinees go first, while Deck the Hall, Holidays in Hermann Park and the Clear Lake boat parade are free to watch.</li></ol>'
'<p class="rtt-how__more">Written by Matt and Kelsey Cecil, the husband and wife behind Rally Takes the Train.</p></section>'
)

# ---------- Perfect days ----------
kids = (
'<details class="rtt-pl__d" data-plan="kids" open><summary><span class="rtt-pl__who">With the kids</span><span class="rtt-pl__ti">The park train, a rest and Zoo Lights</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b">'
'<p class="rtt-pl__lede">A whole day in Hermann Park, so nobody spends it in the car. Pick a weekday if you can: the train line is shorter and Zoo Lights is calmer.</p><ol class="rtt-pl__l">'
+ stop('10 am', card(HPR, 'Holiday train on the Hermann Park Railroad'), 'The little train is decorated for the season and loops the park. A day pass is $6 on weekdays and $7 on weekends for riders 1 and older, and it runs daily except Thanksgiving and Christmas Day through January 3.')
+ stop('11:30 am', 'Play and lunch in the park', 'Ride the decorated Lott Family Carousel by Kinder Station, then picnic in the park. A train day pass is good all day, so you can hop off at a station and ride again later.')
+ stop('1:30 pm', 'Go home and rest', 'Zoo Lights doesn’t open until 5:30 pm and stays open until 10:30. A rested kid lasts the whole loop.')
+ stop('5:30 pm', card(Z, 'Zoo Lights at the Houston Zoo'), 'Tickets are sold for a date and you can enter any time after your ticket’s arrival time, with last entry at 9:30 pm. Santa is in his workshop at the zoo through December 23, and Fridays the first 2,000 guests get an animal ornament. Closed December 9 and Christmas Eve.')
+ '</ol><p class="rtt-pl__x">On Saturday, December 5, swap the morning for '
+ card(HIHP, 'Holidays in Hermann Park') + ': a free festival from 10 am with a free outdoor showing of The Muppet Christmas Carol on the lawn at 6:30 pm.</p></div></details>'
)
family = (
'<details class="rtt-pl__d" data-plan="family"><summary><span class="rtt-pl__who">With the whole family</span><span class="rtt-pl__ti">The Nutcracker, the rink and Bayou Bend</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b">'
'<p class="rtt-pl__lede">For the cousins-and-grandparents day: a matinee with a seat for everyone, a few laps downtown, and an evening walk among lit gardens. Best on a weekend, when the ballet plays matinees.</p><ol class="rtt-pl__l">'
+ stop('Matinee', card(NUT, 'Houston Ballet’s The Nutcracker'), 'At the Brown Theater in the Wortham Theater Center, November 27 to December 28. Stanton Welch’s production premiered here in 2016 and runs about two hours with one 25-minute intermission. Look for the Value Day performances on Houston Ballet’s calendar.')
+ stop('After the show', card(DG, 'Skate at Discovery Green'), 'Houston’s only outdoor ice rink, a short drive east. Admission is $18 plus tax with skates for 75 minutes, bought online, and Cheap Skate Mondays (December 7 and 14) are $9.')
+ stop('After dark', card(BB, 'Christmas Village at Bayou Bend'), 'The Museum of Fine Arts, Houston lights the 14-acre Bayou Bend estate on Memorial Drive on 21 evenings, December 4 to 30, with faux-snow sledding and a model train around a 15-foot tree. Tickets start at $18 for 13 and up and $12 for ages 5 to 12, kids 4 and under are free, and on-site parking is $20, card only.')
+ '</ol><p class="rtt-pl__x">With kids in kindergarten and up, '
+ card(JUNIE, 'Junie B. in Jingle Bells, Batman Smells!') + ' at Main Street Theater is a gentler first show: Saturday mornings, $26 to $38.</p></div></details>'
)
date = (
'<details class="rtt-pl__d" data-plan="date"><summary><span class="rtt-pl__who">Just the two of us</span><span class="rtt-pl__ti">A rooftop, Scrooge and Post Oak</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b">'
'<p class="rtt-pl__lede">Book the sitter. Everything here is downtown or a short drive west.</p><ol class="rtt-pl__l">'
+ stop('5 pm', card(WWL, 'Winter Wonderlawn on the POST Houston rooftop'), 'Skylawn, the five-acre rooftop park at POST Houston, with thousands of lights and the downtown skyline behind them. It is ticketed after 5 pm: $12 Monday to Thursday and $19 Friday to Sunday.')
+ stop('7 pm', card(ALLEY, 'A Christmas Carol at the Alley Theatre'), 'A short drive to Texas Avenue. It runs 2 hours 15 minutes with one intermission, and children under 6 aren’t admitted. The production uses strobe and flashing lights.')
+ stop('After the show', card(UP, 'Drive the Uptown lights on Post Oak Boulevard'), 'Uptown Houston lines Post Oak Boulevard with lit trees and stars through December 31. It’s on public streets, so park and walk a block or just drive it slowly.')
+ '</ol><p class="rtt-pl__x">Our free version: '
+ card(DECK, 'Deck the Hall at City Hall') + ' on Saturday, December 5 (gates at 4 pm, show at 6 pm, fireworks to finish), then a walk past the downtown tree.</p></div></details>'
)
S['days'] = ('<section class="h rtt-plan" id="rtt-days" aria-labelledby="rtt-days-h"><p class="rtt-plan__k">Plan your day</p><h2 id="rtt-days-h">Our perfect Christmas day in Houston, three ways</h2>'
             '<p class="rtt-plan__lede">Three days we’d actually plan, each built around one part of town so you spend the day out of the car. Tap any stop for times and prices.</p>'
             + kids + family + date + '</section>')

# ---------- Trains ----------
def tli(t, href, title, where, p):
    return f'<li><span class="rtt-pl__t">{t}</span><div><b><a href="{href}">{esc(title)}</a></b><span class="rtt-tr__w">{esc(where)}</span><p>{esc(p)}</p></div></li>'
S['trains'] = (
'<section class="h rtt-plan rtt-plan--train" id="rtt-trains" aria-labelledby="rtt-trains-h"><p class="rtt-plan__k">Christmas trains</p><h2 id="rtt-trains-h">Christmas train rides and train shows in and near Houston</h2>'
'<p class="rtt-plan__lede">Rally is a corgi who rides the train, so every city we cover gets a trains section. Houston grew up on the railroads, and at Christmas you can ride a little park train in the city, watch model trains wind through a Christmas village, and take The Polar Express from Galveston’s 1932 depot. Here they are by how far you have to go.</p>'
'<details class="rtt-pl__d" data-tr="city" open><summary><span class="rtt-pl__who">In the city</span><span class="rtt-pl__ti">The park train and two model railroads</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b"><p class="rtt-pl__lede">No long drive. Both are easy with toddlers.</p><ol class="rtt-pl__l rtt-tr__l">'
+ tli('Nov 20 to Jan 3', '/christmas-events/' + BY[HPR]['slug'], 'Holiday train on the Hermann Park Railroad', 'Hermann Park', 'A decorated park train, $6 weekdays and $7 weekends, a short walk from Zoo Lights.')
+ tli('Nov 29 to Dec 27', '/christmas-events/' + BY[SB]['slug'], 'Christmas Trains at Second Baptist Woodway', 'Memorial', 'Model trains winding through miniature Christmas villages, daily 9 am to 1 pm, with a few evening openings.')
+ tli('Dec 4 to 30', '/christmas-events/' + BY[BB]['slug'], 'Model train at Christmas Village, Bayou Bend', 'Memorial Drive', 'A handcrafted model train circles a 15-foot tree inside the lit gardens; tickets from $12 for ages 5 to 12.')
+ tli('All year', '/museums/houston-railroad-museum-texas', 'Houston Railroad Museum', 'Houston', 'Our guide to the city’s railroad museum, for a train day any time of year.')
+ '</ol></div></details>'
'<details class="rtt-pl__d" data-tr="near"><summary><span class="rtt-pl__who">Under an hour</span><span class="rtt-pl__ti">The Polar Express on the island</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b"><p class="rtt-pl__lede">Book early: weekend departures go first.</p><ol class="rtt-pl__l rtt-tr__l">'
+ tli('Nov 13 to Dec 23', '/christmas-events/' + BY[PX]['slug'], 'The Polar Express Train Ride at Galveston Railroad Museum', 'Galveston', 'An hour-long ride from the 1932 Union Depot with cocoa, the story and Santa’s silver bell. Sensory-friendly rides December 15.')
+ tli('All year', '/museums/galveston-railroad-museum-texas', 'Galveston Railroad Museum', 'Galveston', 'Our guide to the museum behind the ride, with its depot and rail yard.')
+ tli('All year', '/museums/rosenberg-railroad-museum-texas', 'Rosenberg Railroad Museum', 'Rosenberg', 'Our guide to the railroad museum southwest of the city.')
+ tli('All year', '/museums/mkt-depot-museum-katy-texas', 'MKT Depot Museum', 'Katy', 'Our guide to Katy’s restored depot.')
+ '</ol></div></details>'
'<details class="rtt-pl__d" data-tr="far"><summary><span class="rtt-pl__who">Worth the drive</span><span class="rtt-pl__ti">A steam train in the East Texas pines</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b"><p class="rtt-pl__lede">About three hours north. Make it an overnight.</p><ol class="rtt-pl__l rtt-tr__l">'
+ tli('Nov 13 to Dec 28', '/christmas-train-rides/texas/polar-express-train-ride-palestine', 'The Polar Express Train Ride at Texas State Railroad', 'Palestine', 'Six classes from Coach up; Coach has been listed from about $40 for adults and $20 for children.')
+ '</ol></div></details>'
'<p class="rtt-plan__x">Every Christmas train in the state is in our <a href="/blog/christmas-train-ride-texas">guide to Christmas train rides in Texas</a>.</p></section>'
)

# ---------- Christmas break ----------
S['break'] = (
'<section class="h rtt-plan rtt-plan--break" id="rtt-break" aria-labelledby="rtt-break-h"><p class="rtt-plan__k">Christmas break</p><h2 id="rtt-break-h">Things to do in Houston with kids December 26 to 30, 2026</h2>'
'<p class="rtt-plan__lede">School’s out and the relatives are still here. Here’s what on this page is still running from Saturday, December 26 to Wednesday, December 30, day-specific things first. Two warnings: the big shows finish on Sunday the 27th and Monday the 28th, and Bayou Bend and the Botanic Garden end their holiday nights on the 30th.</p>'
'<div class="rtt-plan__cols"><div class="rtt-plan__g rtt-plan__g--day"><h3>Saturday, December 26 and Sunday, December 27</h3><ul>'
+ gli(ALLEY, 'A Christmas Carol at the Alley', 'last performances through Sunday, December 27.')
+ gli(HAY, 'Holiday hayride in Woodland Heights', 'the last ride night is Saturday, December 26; rides leave at 6, 6:50 and 7:40 pm, $20 a person.')
+ gli(SB, 'Christmas Trains at Second Baptist', 'last day Sunday, December 27, 9 am to 1 pm.')
+ '</ul></div><div class="rtt-plan__g rtt-plan__g--day"><h3>Monday, December 28 to Wednesday, December 30</h3><ul>'
+ gli(NUT, 'The Nutcracker', 'final performances through Monday, December 28.')
+ gli(CMH, 'Polar Palooza real snow days', 'snow in the Children’s Museum Playscape December 26 to 29; the museum is open Monday the 28th. Included with admission.')
+ gli(BB, 'Christmas Village at Bayou Bend', 'open through Wednesday, December 30; Tuesday the 29th is a sensory-friendly night.')
+ gli(RAD, 'Radiant Nature at Houston Botanic Garden', 'holiday nights through December 30.')
+ '</ul></div></div><h3 class="rtt-plan__sub">Open all week</h3><div class="rtt-plan__cols"><div class="rtt-plan__g"><h3>After dark</h3><ul>'
+ gli(Z, 'Zoo Lights', 'nightly through January 3, 5:30 to 10:30 pm')
+ gli(GAL, 'Galaxy Lights at Space Center Houston', 'select nights through January 3, 6 to 10 pm')
+ gli(DAI, 'Astros Light Up the Park at Daikin Park', 'select dates through January 3')
+ gli(MG, 'Holiday in the Gardens at Moody Gardens', 'nightly through January 2 in Galveston')
+ gli(MS, 'Market Street in Lights', 'hourly shows through December 31 in The Woodlands')
+ '</ul></div><div class="rtt-plan__g"><h3>Daytime and outdoors</h3><ul>'
+ gli(HPR, 'Hermann Park Railroad holiday train', 'daily through January 3, 10 am to 7 pm in holiday weeks')
+ gli(DG, 'Ice rink at Discovery Green', 'through January 18; Saturday-style hours on HISD school holidays')
+ gli(WWL, 'Winter Wonderlawn at POST Houston', 'through January 10, ticketed after 5 pm')
+ '</ul></div></div></section>'
)

# ---------- Calm ----------
S['calm'] = (
'<section class="h rtt-plan rtt-plan--calm" id="rtt-calm" aria-labelledby="rtt-calm-h"><p class="rtt-plan__k">Sensory-friendly</p><h2 id="rtt-calm-h">Sensory-friendly and calmer Christmas events in Houston</h2>'
'<p class="rtt-plan__lede">For kids who find crowds, noise and flashing lights hard. These are the Houston events that hold a quiet session, plus the ones we’d pick because they’re short, early or easy to step away from.</p>'
'<div class="rtt-plan__cols"><div class="rtt-plan__g"><h3>Made for sensory needs</h3><ul>'
+ gli(NUT, 'Sensory-friendly Nutcracker', 'Friday, December 18 at 1 pm at the Wortham Theater Center.')
+ gli(PX, 'Sensory-friendly Polar Express', 'Tuesday, December 15 at 5:30 and 7:15 pm in Galveston, in a dedicated railcar.')
+ gli(MCM, 'Sensory-friendly Santa photos at Memorial City Mall', 'Sunday, December 6 and Sunday, December 13, 9 to 10:30 am, before the mall opens.')
+ gli(BB, 'Sensory-friendly nights at Bayou Bend', 'Sunday, December 6 and Tuesday, December 29 at Christmas Village, with an earlier 4:30 pm start.')
+ gli(DG, 'Special skaters nights at Discovery Green', 'Sunday nights the rink is reserved for skaters with physical or developmental challenges; Inclusive Skater Night tickets can be bought at the window.')
+ '</ul></div><div class="rtt-plan__g"><h3>Calmer by design</h3><ul>'
+ gli(HPR, 'Hermann Park Railroad holiday train', 'a short, gentle loop in daylight, weekday mornings are quietest.')
+ gli(SB, 'Christmas Trains at Second Baptist', 'model trains indoors, daily 9 am to 1 pm, easy to leave when you need to.')
+ gli(FLURRY, 'Snow Flurry at the Houston Museum of Natural Science', 'Sunday, December 20, with timed entry every 15 minutes, which spreads the crowd out.')
+ gli(Z, 'Zoo Lights', 'the zoo is a Certified Autism Center, and weeknights early in the evening are the calmest.')
+ '</ul></div></div></section>'
)

# ---------- History ----------
hist = (
'<section class="h rtt-hist"><p class="rtt-hist__k">A little Christmas history</p><h2>The story of Christmas in Houston</h2>'
'<p class="rtt-hist__lede">We like telling our kids why a city does Christmas the way it does. In Houston the answer runs through a tree that has moved all over downtown, a Santa who arrived by train, and a ballet that brought live music to the city’s Nutcracker.</p>'
'<details class="rtt-hist__d" data-open-ad><summary><span class="rtt-hist__y0">1919</span><span class="rtt-hist__y0">1949</span><span class="rtt-hist__y0">1972</span><span class="rtt-hist__y0">2026</span>'
'<span class="rtt-hist__go"><span class="rtt-hist__more"></span>' + SVG + '</span></summary><div class="rtt-hist__body">'
'<h3 data-y="1919">The Tree of Light, 1919</h3>'
'<p>Houston’s oldest holiday tradition is a tree. The Tree of Light first glowed downtown in 1919 and moved many times over the years: to City Hall when it stood on Market Square, then to the Julia Ideson Building, Hermann and Sam Houston parks and Miller Outdoor Theatre. Today the city tree stands in Hermann Square at City Hall. In 2025 it was 48 feet tall, with nearly 100,000 LED lights and 4,000 ornaments.</p>'
'<p data-ad-after>In the 1920s and 1930s, theater owner Will Horwitz threw Christmas parties for poor children at City Auditorium. Each child went home with toys, candy and fruit, often the only presents they got that year. The parties ended when he died in 1941.</p>'
'<h3 data-y="1949">Santa arrives by train, 1949</h3>'
'<p>Houston’s Thanksgiving Day Parade began in 1949, when Santa arrived at Union Station and rode his sleigh through downtown to the new Foley’s department store on Main Street. Foley’s ran the parade for decades, other Houston groups took it on, and the Mayor’s Office of Special Events has produced it since 2013. It is now the H-E-B Thanksgiving Day Parade, and the 2026 parade was on November 26.</p>'
'<h3 data-y="1972">The Nutcracker with a live orchestra, 1972</h3>'
'<p>Houston Ballet’s first full-length Nutcracker, staged by Frederic Franklin, opened at Jones Hall in December 1972, and it was the company’s first performance with a live orchestra, the Houston Symphony. The version on stage now is Stanton Welch’s, which premiered at the Wortham Theater Center on November 25, 2016. The <a href="#' + NUT + '">2026 run</a> is November 27 to December 28.</p>'
'<p>Down on the coast, Galveston Historical Foundation started Dickens on The Strand in 1974 as a community potluck, to draw attention to saving the old buildings on The Strand. In 1981 Houston Ballet started its Nutcracker Market, a holiday bazaar to pay for the dancers and their scholarships; it now fills NRG Center for four days every November.</p>'
'<h3 data-y="Trains">Two railroad museums within an easy drive</h3>'
'<p>The Rosenberg Railroad Museum, southwest of Houston, sits beside working tracks where 30 to 60 trains roll by every day, with real rail cars, an outdoor garden railroad and a train toy room. The Galveston Railroad Museum fills the 1932 Santa Fe Union Station near The Strand, and at Christmas it runs <a href="#' + PX + '">The Polar Express</a> from that depot.</p>'
'<ul class="rtt-hist__cards"><li><a href="/museums/rosenberg-railroad-museum-texas">Rosenberg Railroad Museum</a>: Rally’s guide to the museum beside the busy tracks.</li><li><a href="/museums/galveston-railroad-museum-texas">Galveston Railroad Museum</a>: Rally’s guide to the 1932 depot and its rail cars.</li><li><a href="/museums/houston-railroad-museum-texas">Houston Railroad Museum</a>: Rally’s guide to the city’s own railroad museum.</li></ul>'
'<h3 data-y="Today">Traditions today</h3><ul class="rtt-hist__cards">'
'<li><b>Deck the Hall:</b> The Mayor’s Holiday Tree Lighting and concert at City Hall, free, <a href="#' + DECK + '">Saturday, December 5, 2026</a>, with a fireworks finale.</li>'
'<li><b>Zoo Lights:</b> Nightly at the Houston Zoo from November 19, 2026 to January 3, 2027, closed December 9 and 24.</li>'
'<li><b>The Nutcracker:</b> Houston Ballet at the Wortham, November 27 to December 28, with a sensory-friendly performance on December 18.</li>'
'<li><b>Uptown lights:</b> Lit trees and stars along Post Oak Boulevard through December 31.</li>'
'<li><b>Dickens on The Strand:</b> Galveston turns The Strand into Victorian London, <a href="#' + DK + '">December 4 to 6, 2026</a>.</li></ul>'
'<h3 data-y="For kids">A fact for kids</h3><p class="kid">Houston’s first Thanksgiving parade started with Santa getting off a train. That’s why we think it counts as a Christmas train story.</p>'
'</div></details>'
)
QA = [
("When is the Houston Christmas tree lighting in 2026?", "Deck the Hall, the Mayor’s Holiday Tree Lighting and concert, is on Saturday, December 5, 2026 in Hermann Square at City Hall. Gates open at 4 pm, the show starts at 6 pm, and it ends with fireworks."),
("Is Deck the Hall free?", "Yes. The city lists it as a free event for all ages."),
("How old is the Tree of Light at Houston City Hall?", "The Tree of Light first lit up downtown in 1919, which makes it Houston’s oldest holiday tradition. It moved between several spots over the years before landing in Hermann Square at City Hall."),
("How tall is the Christmas tree at Houston City Hall?", "In 2025 it was 48 feet tall, with nearly 100,000 LED lights and 4,000 ornaments."),
("When did the Houston Thanksgiving parade start?", "In 1949, when Santa arrived at Union Station and rode his sleigh to the downtown Foley’s department store. It is now the H-E-B Thanksgiving Day Parade, produced by the city."),
("Who was Will Horwitz in Houston Christmas history?", "A Houston theater owner who threw Christmas parties for poor children at City Auditorium in the 1920s and 1930s. Each child went home with toys, candy and fruit. The parties ended when he died in 1941."),
("How long has Houston Ballet performed The Nutcracker?", "Since December 1972, when it opened at Jones Hall with the Houston Symphony playing live. The current version by Stanton Welch premiered in 2016."),
("When is The Nutcracker in Houston in 2026?", "November 27 to December 28, 2026, at the Brown Theater in the Wortham Theater Center, with a sensory-friendly performance on Friday, December 18 at 1 pm."),
("How long is Houston Ballet’s Nutcracker?", "About two hours, with one 25-minute intermission."),
("What is the Nutcracker Market?", "A holiday market Houston Ballet has run since 1981 to raise money for the company. It fills NRG Center for four days in November."),
("When is Zoo Lights in 2026?", "November 19, 2026 to January 3, 2027, 5:30 to 10:30 pm with last entry at 9:30 pm. It is closed December 9 and Christmas Eve."),
("Do kids need a ticket for Zoo Lights?", "Children 3 and older need a ticket; ages 2 and under are free."),
("Can young kids see A Christmas Carol at the Alley Theatre?", "No one under 6 is admitted. The show runs 2 hours 15 minutes with one intermission and uses strobe and flashing lights."),
("Where can kids ride a Christmas train near Houston?", "The holiday train on the Hermann Park Railroad in the city, The Polar Express from the Galveston Railroad Museum, about an hour away, or The Polar Express at the Texas State Railroad in Palestine, about three hours north."),
("Which railroad museums near Houston let kids see real rail cars?", "The Rosenberg Railroad Museum, southwest of Houston, has real rail cars, a garden railroad and a toy room beside tracks where 30 to 60 trains pass a day. The Galveston Railroad Museum fills the 1932 Santa Fe Union Station near The Strand."),
("When is Dickens on The Strand in 2026?", "Friday, December 4 to Sunday, December 6, 2026, in Galveston’s Strand Historic District. It is the 53rd year."),
("How did Dickens on The Strand start?", "In 1974, as a community potluck Galveston Historical Foundation organized to draw attention to saving the old buildings on The Strand."),
("Where is there ice skating in Houston at Christmas?", "Discovery Green downtown has Houston’s only outdoor ice rink, open through January 18, 2027. Admission is $18 plus tax with skates for 75 minutes, or $9 on Cheap Skate Mondays."),
("Are there Christmas Eve services for families in Houston?", "Yes. Our Christmas Eve services page lists services and Masses at Houston churches for 2026, with times and denominations.", '<a href="/christmas-eve-services/houston-tx">Christmas Eve services in Houston</a>'),
("What are the best Christmas activities for kids in Houston?", "Pick by mood. For the big classics, Zoo Lights and The Nutcracker. For something free, Deck the Hall and Holidays in Hermann Park on December 5. For trains, the Hermann Park Railroad and The Polar Express in Galveston. For a day trip, Moody Gardens and Dickens on The Strand."),
]
def qa_html(x):
    q, a_ = x[0], x[1]; extra = (' ' + x[2]) if len(x) > 2 else ''
    return f'<details><summary>{esc(q)}</summary><p>{esc(a_)}{extra}</p></details>'
faqhtml = ''.join(qa_html(x) for x in QA)
histfaq = ('<h2 id="history-faq">Questions about Christmas in Houston</h2><details class="rtt-faqbox" data-open-ad><summary><span class="rtt-faqbox__q">Looking for an answer?</span>'
           f'<span class="rtt-faqbox__n">{len(QA)} questions</span><span class="rtt-faqbox__go">{SVG}</span></summary><div class="rtt-post__faq">{faqhtml}</div></details>')
S['hist'] = hist + histfaq + '</section>'
S['histfaq_ld'] = [{"@type": "Question", "name": x[0], "acceptedAnswer": {"@type": "Answer", "text": x[1]}} for x in QA]

# ---------- Near ----------
near = json.load(open(H + 'hou_near.json'))
links = ', '.join(f'<a href="/christmas-events/{s}">{esc(n)}, TX</a>' for _, n, s, _c in near)
S['near_links'] = f'<p class="rb-n"><b>More Houston area towns:</b> {links}</p>'

# ---------- Sources ----------
SRC = [
("https://www.axios.com/local/houston/2025/11/26/your-guide-to-houston-s-76th-annual-thanksgiving-day-parade", "Your guide to Houston’s 76th annual Thanksgiving Day Parade", "Axios Houston"),
("https://www.easttexashistorical.org/ath/unique-texas-and-close-by-christmas-traditions-part-2-dec-3-2023-rs742", "Unique Texas (and Close By) Christmas Traditions", "East Texas Historical Association"),
("https://www.theleadernews.com/community/this-saturday-deck-the-hall-the-mayor-s-holiday-tree-lighting-concert-promises-bright-lights/article_1166445d-fcf3-4f9d-809e-cb8b11fcadc4.html", "Deck the Hall: the Mayor’s holiday tree lighting concert", "The Leader"),
("https://en.wikipedia.org/wiki/Dickens_on_the_Strand", "Dickens on the Strand", "Wikipedia"),
("https://mommypoppins.com/houston-kids/trains-dinos-heroes/historic-train-depots-and-museums-where-kids-can-see-real-trains", "Where Houston Kids Can See Real Trains", "Mommy Poppins"),
("https://www.houstonzoo.org/zoolights/", "TXU Energy presents Zoo Lights", "Houston Zoo"),
("https://www.houstonballet.org/seasontickets/2026-2027-season/the-nutcracker-2026/", "The Nutcracker 2026", "Houston Ballet"),
("https://www.houstonballet.org/seasontickets/2026-2027-season/the-nutcracker-sensory-friendly-performance/", "The Nutcracker Sensory-Friendly Performance", "Houston Ballet"),
("https://www.houstonballet.org/about/nutcracker-market/explore/nutcracker-market1/overview/", "Nutcracker Market overview", "Houston Ballet"),
("https://artsandculture.google.com/story/wAVBELigouDvCw", "Houston Ballet’s The Nutcracker Comes to Life", "Google Arts and Culture, Houston Ballet"),
("https://www.houstontx.gov/deckthehall/", "Reliant Presents Deck the Hall", "City of Houston"),
("https://abc13.com/post/houstons-75th-annual-thanksgiving-day-parade-what-should-know-before-go/15595615/", "What to know about the 75th annual H-E-B Thanksgiving Day Parade", "ABC13"),
("https://blog.chron.com/bayoucityhistory/?p=4009", "The Tree of Light outside City Hall", "Houston Chronicle, Bayou City History"),
("https://www.alleytheatre.org/plays/christmas-carol-2026/", "A Christmas Carol", "Alley Theatre"),
("https://www.discoverygreen.com/signature-experiences/ice-rink-at-discovery-green/", "Ice Rink at Discovery Green", "Discovery Green"),
("https://galvestonrrmuseum.org/event/the-polar-express/", "THE POLAR EXPRESS Train Ride", "Galveston Railroad Museum"),
("https://www.galvestonhistory.org/events/dickens-on-the-strand", "Dickens on The Strand", "Galveston Historical Foundation"),
]
S['src'] = ('<details class="rtt-src" style="margin:32px 0 12px;padding:10px 0 0;border-top:1px solid #ece6dc;color:#7a6f63"><summary style="cursor:pointer;font-size:13px;font-weight:600;color:#7a6f63;list-style-position:inside">Sources</summary><ol style="margin:8px 0 0 18px;padding:0;font-size:13px;line-height:1.55;color:#7a6f63">'
            + ''.join(f'<li><a href="{a(u)}" target="_blank" rel="noopener" style="color:#7a6f63">{esc(t)}</a>, {esc(o)}</li>' for u, t, o in SRC) + '</ol></details>')

# ---------- new cards + LD ----------
# Ages icon: borrow from an existing Houston card that has an Ages line
orig = open(H + 'hou_origin.html', encoding='utf-8').read()
m = re.search(r'<span class="rtt-xc__i" title="Ages">(<svg[\s\S]*?</svg>)</span>', orig)
ages_svg = m.group(1) if m else ICON['Cost']
S['newcards'] = {e['id']: card_html(e, ages_svg) for e in NEW}
S['newcards_first'] = {e['id']: e['d'][0][0] for e in NEW}

def ld_node(e, src_html):
    ev = None
    for b in re.findall(r'<script[^>]*ld\+json[^>]*>([\s\S]*?)</script>', src_html):
        try: j = json.loads(b)
        except Exception: continue
        for x in (j if isinstance(j, list) else j.get('@graph', [j])):
            if isinstance(x, dict) and x.get('@type') == 'Event': ev = x
    n = dict(ev); n['@id'] = PAGE + '#event-' + e['id'][3:]
    n['url'] = 'https://www.rallytakesthetrain.com/christmas-events/' + e['slug']; n['mainEntityOfPage'] = n['url']
    n['name'] = e['n'] + ', ' + e['town'] + ', TX'; n['alternateName'] = e['n']
    n.pop('typicalAgeRange', None)
    return n
S['newld'] = [ld_node(e, open(H + 'ev/' + e['slug'] + '.html', encoding='utf-8').read()) for e in NEW]

# offers fixes for existing nodes
S['fix_offers'] = {
  'ev-houston-ice-rink-at-discovery-green': {'cost': '$18 plus tax with skates, for 75 minutes; $9 on Cheap Skate Mondays (December 7 and 14)', 'price': 18},
}
json.dump(S, open(H + 'hou_sections.json', 'w'), ensure_ascii=False)
for k, v in S.items(): print(k, len(v) if not isinstance(v, (int,)) else v)
assert '<' not in json.dumps(S['newld'])

# ---------- planning LD ----------
def eid(cid): return PAGE + '#event-' + cid[3:]
def il(ids, name=None, lid=None):
    d = {"@type": "ItemList"}
    if lid: d["@id"] = PAGE + '#' + lid
    if name: d["name"] = name
    d["numberOfItems"] = len(ids)
    d["itemListElement"] = [{"@type": "ListItem", "position": i + 1, "item": {"@id": eid(c)}} for i, c in enumerate(ids)]
    return d
def trip(k, name, desc, who, ids):
    return {"@type": "TouristTrip", "@id": PAGE + '#trip-' + k, "name": name, "description": desc, "touristType": who, "itinerary": il(ids)}
G = [
 trip('kids', 'A Christmas day in Houston with kids', 'The holiday train on the Hermann Park Railroad in the morning and Zoo Lights at the Houston Zoo after dark.', 'Families with young children', [HPR, Z]),
 trip('family', 'A Christmas day in Houston with grandparents and cousins', 'Houston Ballet’s Nutcracker matinee, skating at Discovery Green and Christmas Village at Bayou Bend.', 'Multigenerational families', [NUT, DG, BB]),
 trip('date', 'A Christmas date night in Houston', 'Winter Wonderlawn on the POST Houston rooftop, A Christmas Carol at the Alley Theatre and the Uptown lights on Post Oak Boulevard.', 'Couples', [WWL, ALLEY, UP]),
 il([ALLEY, HAY, SB, NUT, CMH, BB, RAD, Z, GAL, DAI, MG, MS, HPR, DG, WWL], 'Things to do in Houston with kids December 26 to 30, 2026', 'list-christmas-break'),
 il([NUT, PX, MCM, BB, DG, HPR, SB, FLURRY, Z], 'Sensory-friendly and calmer Christmas events in Houston', 'list-sensory-friendly'),
 il([HPR, SB, BB, PX], 'Christmas train rides and train shows in and near Houston', 'christmas-trains'),
]
S['planld'] = '<script type="application/ld+json" id="rtt-plan-ld">' + json.dumps({"@context": "https://schema.org", "@graph": G}, ensure_ascii=False) + '</script>'
assert '<' not in json.dumps({"@graph": G}, ensure_ascii=False)
json.dump(S, open(H + 'hou_sections.json', 'w'), ensure_ascii=False)
print('planld', len(S['planld']))
