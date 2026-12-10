from ev_ca_all import A, pick
from reg_ca_base import CA, G, NAMES, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm, LA, SD, RIV, SF, SJ, SR, SAC
# The California state guide (pass 3, Dec 9 2026): its own towns (Bakersfield, Chico, the Antelope Valley, the
# Coachella Valley, San Luis Obispo County, Truckee, Eureka) and the biggest events of the region guides (the same
# cards, the same checks). Its counts and weekend page take in every California guide through pool (mk_wk.py).
STATE = '/california-events/best-christmas-activities'
FRESNO, STOCKTON = G.format('fresno'), G.format('stockton')
REUSE = ['winter-fest-oc-at-oc-fair-and-event-center-costa-mesa-ca', 'santas-village-at-irvine-park-railroad-orange-ca',
         'a-very-furry-christmas-celebration-at-sesame-place-san-diego-chula-vista-ca', 'tilden-steam-train-holiday-rides-at-redwood-valley-railway-berkeley-ca',
         'garden-of-dlights-at-the-ruth-bancroft-garden-walnut-creek-ca', 'winter-wonderfest-monterey-ca', 'luminaria-nights-at-california-botanic-garden-claremont-ca',
         '118th-newport-beach-christmas-boat-parade-and-ring-of-lights-ca', 'coastal-christmas-holiday-light-spectacular-at-the-del-mar-fairgrounds-ca',
         'gingerbread-house-holiday-workshop-at-the-queen-mary-long-beach-ca', 'wild-lights-moorpark-ca']
E = pick('ca') + [e for s in REUSE for e in A if e['slug'] == s]
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): statewide queries are trains ("polar express california", the train
# guide's); by town, the Bakersfield Christmas parade (~1,500 impressions, over), the Paso Robles parade (over), the
# Chico Parade of Lights (over), "magic of lights coachella valley" (~130), La Quinta and Lancaster tree lightings
# (over), "vine street paso robles" (~120) and "chico ice rink". The state guide leads with Bakersfield's Christmas
# Town; the weekend page with the Vine Street Victorian Showcase.
REG = [(LA, 'Los Angeles', 'Los Angeles, Hollywood, Burbank, Santa Monica and the city&rsquo;s neighborhoods'),
       (G.format('orange-county'), NAMES['orange-county'], 'Anaheim, Irvine, Newport Beach, Huntington Beach, Costa Mesa and Laguna'),
       (G.format('long-beach'), NAMES['long-beach'], 'Long Beach, Lakewood and the beach cities to Palos Verdes'),
       (G.format('san-gabriel-valley'), NAMES['san-gabriel-valley'], 'Pasadena, Glendale, Arcadia, Claremont and Pomona'),
       (G.format('inland-empire'), NAMES['inland-empire'], 'Rancho Cucamonga, Ontario, San Bernardino, Redlands and Big Bear'),
       (RIV, 'Riverside', 'Riverside, Corona, Temecula, Moreno Valley and Perris'),
       (G.format('ventura-county'), NAMES['ventura-county'], 'Oxnard, Ventura, Thousand Oaks, Moorpark and Santa Barbara'),
       (SD, 'San Diego', 'San Diego and its neighborhoods'),
       (G.format('north-county-san-diego'), NAMES['north-county-san-diego'], 'Oceanside, Carlsbad, Escondido, Del Mar and Julian'),
       (G.format('chula-vista'), NAMES['chula-vista'], 'Chula Vista, Coronado, El Cajon, Santee and La Mesa'),
       (SF, 'San Francisco', 'San Francisco, Marin and the towns just south of the city'),
       (G.format('east-bay'), NAMES['east-bay'], 'Oakland, Berkeley, Alameda, Hayward, Fremont and Richmond'),
       (G.format('tri-valley'), NAMES['tri-valley'], 'Walnut Creek, Concord, Danville, San Ramon, Pleasanton and Livermore'),
       (SJ, 'San Jose', 'San Jose and the Peninsula and South Bay towns'),
       (G.format('monterey-bay'), NAMES['monterey-bay'], 'Monterey, Carmel, Santa Cruz, Salinas and Gilroy'),
       (SR, 'Santa Rosa', 'Santa Rosa, Sonoma, Napa, Petaluma and Solano County'),
       (SAC, 'Sacramento', 'Sacramento, Roseville, Folsom, Davis, Elk Grove and the foothills'),
       (STOCKTON, 'Stockton', 'Stockton, Modesto, Lodi, Manteca and Tracy'),
       (FRESNO, 'Fresno', 'Fresno, Clovis, Visalia, Hanford, Merced and the Yosemite foothills')]
NAV = dict(G=G, state='California',
           regions=[(p.split('/')[2], n, t, []) for p, n, t in REG],
           here=['Bakersfield', 'Chico', 'Lancaster', 'Palmdale', 'Palm Springs', 'Paso Robles'],
           here_name='Bakersfield, Chico, the Antelope Valley, the desert and the Central Coast',
           weekend=STATE + '/this-weekend',
           intro='Rally splits California into region and city guides and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(CA, key='california', lat=36.8, lng=-119.8, path=STATE, name='California',
         short='California', say='California', around='across California', area='California', state=True, nav=NAV, **{'in': 'in California'},
         h1='Christmas Events in California for Kids, Families and Couples (2026): Every Region and City',
         seo_title='California Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across California: Christmas Town in Bakersfield, Wildlights in Palm Desert, the Chico ice rink and every region and city guide.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in '
                     + ', '.join(f'<a href="{p}">{n}</a>' for p, n, _ in REG[:-1]) + f' and <a href="{REG[-1][0]}">{REG[-1][1]}</a>.</p>'),
         towns=['Bakersfield', 'Chico', 'Lancaster', 'Palmdale', 'Palm Springs', 'Palm Desert', 'La Quinta', 'Paso Robles', 'Atascadero', 'Santa Clarita', 'Truckee', 'Eureka'],
         picks=['bakersfield-christmas-town-ca', 'wildlights-at-the-living-desert-palm-desert-ca', 'chico-ice-rink-in-the-plaza-ca', 'garden-lights-and-winter-nights-atascadero-ca',
                'vine-street-christmas-victorian-showcase-paso-robles-ca', 'snowtopia-at-the-palm-springs-air-museum-ca', 'winter-fest-oc-at-oc-fair-and-event-center-costa-mesa-ca',
                'santas-village-at-irvine-park-railroad-orange-ca', 'tilden-steam-train-holiday-rides-at-redwood-valley-railway-berkeley-ca', 'winter-wonderfest-monterey-ca',
                'garden-of-dlights-at-the-ruth-bancroft-garden-walnut-creek-ca', 'a-very-furry-christmas-celebration-at-sesame-place-san-diego-chula-vista-ca'],
         nb=[(p, n) for p, n, _ in REG],
         faq_events=['bakersfield-christmas-town-ca', 'wildlights-at-the-living-desert-palm-desert-ca', 'chico-ice-rink-in-the-plaza-ca',
                     'vine-street-christmas-victorian-showcase-paso-robles-ca', 'santas-village-at-irvine-park-railroad-orange-ca', 'winter-wonderfest-monterey-ca'])

LEDE = ('California is too big for one weekend, so this page does two jobs. It lists every event we checked in the towns no other guide covers, from Bakersfield&rsquo;s Christmas Town '
        'and the Chico ice rink to Wildlights in Palm Desert and Garden Lights in Atascadero, and it carries the biggest events from every region and city guide, '
        'from Santa&rsquo;s Village at Irvine Park Railroad to the Tilden steam train in Berkeley. '
        'We verified every event with the people who run it, so the page holds only dates still to come.')
WHO = [('With our kids', 'An evening at <a href="/christmas-events/bakersfield-christmas-town-ca">Christmas Town in Bakersfield</a>, open into January.'),
       ('With the grandparents and cousins', 'A night at <a href="/christmas-events/wildlights-at-the-living-desert-palm-desert-ca">Wildlights at the Living Desert</a> in Palm Desert.'),
       ('Just the two of us', 'The <a href="/christmas-events/vine-street-christmas-victorian-showcase-paso-robles-ca">Vine Street Victorian Showcase in Paso Robles</a>, free, December 12.')]
HOW_H = 'How we&rsquo;d plan a California Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. California is a long state, so pick a town first; Weekend shows what runs on Saturday and Sunday.',
       '<strong>Open an event</strong>. Every card expands with hours, prices, ages and a map, along with a line of advice from us and a calendar link.',
       '<strong>Use the region and city guides.</strong> Each part of the state has its own guide with every event we checked there; this page carries the biggest of them.']
BIG_P = 'The twelve we would build a California December around, from Bakersfield and Palm Desert to Orange County and Berkeley. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Bakersfield, Chico, the Antelope Valley, the Coachella Valley, San Luis Obispo County, Truckee and Eureka, and the biggest events of our region and city guides'
DAYS_H = 'Our perfect Christmas day in California, three ways'
DAYS_P = 'Three days in three parts of the state: Bakersfield with our kids, the desert with the whole family, and Paso Robles for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='The parade, then Christmas Town', lede='Saturday, December 12, Bakersfield and Oildale.',
      stops=[('10 am', '53rd-annual-nor-christmas-parade-oildale-ca', 'The 53rd North of the River Christmas Parade', 'Free, in Oildale.'),
             ('5:30 pm', 'bakersfield-christmas-town-ca', 'Bakersfield Christmas Town', '$25 on green days, $30 on red days.')],
      x=f'In Chico instead? <a href="#{cid("a-very-merry-meriam-park-christmas-at-the-barn-chico-ca")}" data-card="">A Very Merry Meriam Park Christmas</a> is free that evening.'),
 dict(k='family', who='With the whole family', ti='Gingerbread Lane, then Wildlights', lede='Saturday, December 19, the Coachella Valley.',
      stops=[('11 am', 'gingerbread-lane-la-quinta-ca', 'Gingerbread Lane, La Quinta', 'Free.'),
             ('6 pm', 'wildlights-at-the-living-desert-palm-desert-ca', 'Wildlights at the Living Desert', '$25 general, $20 ages 3 to 17, under 3 free.')],
      x=f'Rather snow? <a href="#{cid("snowtopia-at-the-palm-springs-air-museum-ca")}" data-card="">Snowtopia at the Palm Springs Air Museum</a> runs December 18 to 21.'),
 dict(k='couple', who='Just the two of us', ti='Victorian houses on Vine Street', lede='Saturday, December 12, Paso Robles. We&rsquo;d book the sitter early.',
      stops=[('6 pm', 'vine-street-christmas-victorian-showcase-paso-robles-ca', 'Vine Street Christmas Victorian Showcase', 'Free.'),
             ('After', '', 'Dinner in downtown Paso Robles', 'Our pick for after the walk.')],
      x=f'Rather lights? <a href="#{cid("garden-lights-and-winter-nights-atascadero-ca")}" data-card="">Garden Lights and Winter Nights</a> is in Atascadero, just south.'),
]
TR_H = 'Christmas train rides in California'
TR_P = 'Our California Christmas train rides guide has every ride in the state with dates and prices; these are a few of the biggest.'
TRAINS = trains([TRAIN_ROWS['perris'], TRAIN_ROWS['irvine'], TRAIN_ROWS['niles'], TRAIN_ROWS['sac'], TRAIN_ROWS['campo']],
                'Perris, Orange, Niles Canyon, Sacramento and Campo.', ti='Santa trains in California')
BREAK_H = 'Things to do in California with kids December 26 to 30, 2026'
BREAK_P = 'Christmas Town in Bakersfield, Wildlights in Palm Desert, the Chico ice rink and Garden Lights in Atascadero all run past Christmas.'
BREAK = auto_break(E)
CALM_P = 'The library programs in Lancaster and La Quinta are short and small, and the Chico Pet Night with Santa is a free, quiet visit.'
CALM = auto_calm(E) or [('Small and short', [('holiday-kids-programs-at-lancaster-library-ca', 'a short library program.')])]
NEAR = [(p, n) for p, n, _ in REG]
HIST = dict(h='The story of Christmas in California',
            lede='California&rsquo;s Christmas runs from the snow in Truckee to the palms in Palm Springs, and every part of the state does it differently.',
            steps=[('Bakersfield', 'Christmas Town', 'Bakersfield&rsquo;s Christmas Town runs from November into January.'),
                   ('The desert', 'Wildlights', 'The Living Desert in Palm Desert runs Wildlights on evenings through December 30.'),
                   ('Oildale', 'A 53rd parade', 'The North of the River Christmas Parade in Oildale is in its 53rd year.'),
                   ('2026', 'This year', 'Atascadero&rsquo;s Garden Lights and Winter Nights runs into January.')],
            today=[('Bakersfield Christmas Town', 'into January.'), ('Wildlights', 'Palm Desert, through December 30.'),
                   ('Chico Ice Rink in the Plaza', 'through January 17.'), ('Garden Lights and Winter Nights', 'Atascadero, into January.')],
            kid='In Chico, pets can visit Santa too, at Pet Night with Santa through December 15.')
HIST_FAQ = [('When is Bakersfield Christmas Town open in 2026?', 'From November 27, 2026, to January 2, 2027, evenings from 5:30 pm. Tickets are $25 on green days and $30 on red days.'),
            ('When is Wildlights at the Living Desert?', 'On evenings from November 24 to December 30, 2026, from 6 pm. Tickets are $25 general, $20 for ages 3 to 17, and under 3 free.'),
            ('Which areas does this guide cover?', 'Bakersfield and Kern County, Chico, the Antelope Valley and Santa Clarita, the Coachella Valley, San Luis Obispo County, Truckee and Eureka, plus the biggest events from our region and city guides.'),
            ('Is there a Christmas train in California?', 'Yes. Our California Christmas train rides guide lists every ride in the state, including The Polar Express in Perris and Sacramento and the Train of Lights in Niles Canyon.')]
EXTRA_SQL = []
