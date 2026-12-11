from ev_fin_all import pick
from reg_fin_base import FL, G, STATE, CITY, NAME, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# The state guide (Dec 10 2026, Florida finish; pass 2 moved Tallahassee, Pensacola and St. Augustine to region guides): Ocala, the towns no city or region guide reaches, plus the biggest events of the other guides: seven city guide light shows
# and the leads of the three new region guides (the same event pages).
E = pick('florida')
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): /christmas-events/florida has 269 impressions (3 clicks), many of them "when is
# the next christmas in florida"; statewide searches are mostly Christmas trains ("christmas train ride florida" 344, "polar
# express florida" 153), which belong to the train guide and the North Pole Express page (8,024 impressions, 128 clicks). Of this
# page's towns, Pensacola (838 on its town page), Tallahassee (716) and Ocala (292) are searched most; the Ocala parade's page wins
# its query (5 clicks at 8.0) and the St. Augustine parade is past. The city guides' leads (Nights of Lights on the Jacksonville
# guide, Enchant, Christmas Town, Gaylord Palms, ZooLights) stay out of the description (guideSkip). The guide leads with the free
# Holiday Light Display at Dorothy B. Oven Park in Tallahassee; the weekend page with Pensacola Winterfest.
# Pass 2 (Dec 10 2026, Matt approved at 18:05): Tallahassee, Pensacola and the Emerald Coast, and St. Augustine have their own
# guides (reg_tlh.py, reg_pns.py, reg_sta.py), which lead with the Oven Park lights, Winterfest and the Ancient City Farmstead. This
# page keeps Ocala and the leads of every other guide; it leads with Winter Wonderland at the World Equestrian Center ("winter
# wonderland ocala" 22 at 11.5, no page of ours wins it) and its weekend page with the World Equestrian Center's Breakfast with Santa.
NAV = dict(G=G, state='Florida',
           regions=[('pensacola', 'Pensacola and the Emerald Coast', 'Pensacola, Gulf Breeze, Pace, Navarre, Fort Walton Beach, Miramar Beach and Panama City', []),
                    ('tallahassee', 'Tallahassee and the Big Bend', 'Tallahassee, Wakulla Springs and Crawfordville', []),
                    ('jacksonville', 'Jacksonville', 'Jacksonville, Jacksonville Beach, Ponte Vedra, Fernandina Beach, Orange Park, Fleming Island, Green Cove Springs, Middleburg and Keystone Heights', []),
                    ('st-augustine', 'St. Augustine and Palm Coast', 'St. Augustine, St. Augustine Beach, Hastings, Palm Coast, Bunnell and East Palatka', []),
                    ('gainesville', 'Gainesville', 'Gainesville, Newberry, Alachua, High Springs, Micanopy and Williston', []),
                    ('port-orange', 'Port Orange and Daytona', 'Port Orange, Daytona Beach, Ormond Beach, New Smyrna Beach and Edgewater', []),
                    ('orlando', 'Orlando', 'Orlando, Winter Park, Maitland, Apopka, Ocoee, Kissimmee, St. Cloud, Celebration and Davenport', []),
                    ('sanford', 'Sanford and Seminole County', 'Sanford, Lake Mary, Oviedo, Longwood, Altamonte Springs, DeLand, Deltona and DeBary', []),
                    ('lake-county', 'Clermont and Lake County', 'Clermont, Winter Garden, Groveland, Leesburg, Mount Dora, Eustis, Tavares and The Villages', []),
                    ('space-coast', 'Melbourne and the Space Coast', 'Melbourne, Palm Bay, Cocoa, Rockledge, Cocoa Beach and Titusville', []),
                    ('spring-hill', 'Spring Hill and the Nature Coast', 'Spring Hill, Weeki Wachee, Brooksville, New Port Richey, Zephyrhills and Inverness', []),
                    ('tampa', 'Tampa', 'Tampa, Brandon, Riverview, Plant City and Wesley Chapel', []),
                    ('st-petersburg', 'St. Petersburg', 'St. Petersburg, Clearwater, Largo, Dunedin, Pinellas Park, Gulfport, Safety Harbor, Palm Harbor and Tarpon Springs', []),
                    ('lakeland', 'Lakeland and Polk County', 'Lakeland, Winter Haven, Bartow, Auburndale, Haines City and Lake Wales', []),
                    ('sarasota', 'Sarasota', 'Sarasota, Bradenton, Holmes Beach, Venice, North Port and Englewood', []),
                    ('fort-myers', 'Fort Myers', 'Fort Myers, Cape Coral, Bonita Springs, Naples, Punta Gorda and Port Charlotte', []),
                    ('port-saint-lucie', 'Port Saint Lucie', 'Port St. Lucie, Fort Pierce, Stuart and Palm City', []),
                    ('west-palm-beach', 'West Palm Beach', 'West Palm Beach, Palm Beach, Jupiter, Palm Beach Gardens, Wellington, Boynton Beach and Boca Raton', []),
                    ('fort-lauderdale', 'Fort Lauderdale and Broward County', 'Fort Lauderdale, Pompano Beach, Coral Springs, Plantation, Davie, Pembroke Pines and Hollywood', []),
                    ('miami', 'Miami', 'Miami, Coral Gables, Miami Beach, Doral, Hialeah, Kendall, Pinecrest and Homestead', [])],
           here=['Ocala'],
           here_name='Ocala and the rest of Florida',
           weekend=STATE + '/this-weekend',
           intro='Rally splits Florida into eleven city guides, nine region guides and this page. Pick your part of the state: each guide has every event we checked there, suburbs included.',
           foot='')
TLH, PNS, STA = G.format('tallahassee'), G.format('pensacola'), G.format('st-augustine')
R = dict(FL, key='florida', lat=28.6, lng=-82.4, path=STATE, name='Florida',
         short='Florida', say='Florida', around='across Florida', area='Florida', state=True, nav=NAV, **{'in': 'in Florida'},
         h1='Christmas Events in Florida for Kids, Families and Couples (2026): Ocala and Every City and Region Guide',
         seo_title='Florida Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Florida: Winter Wonderland in Ocala, Breakfast with Santa at the World Equestrian Center and every city and region guide we checked.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our city guides cover <a href="' + CITY['orlando'] + '">Orlando</a>, <a href="' + CITY['jacksonville'] + '">Jacksonville</a>, '
                     '<a href="' + CITY['miami'] + '">Miami</a>, <a href="' + CITY['tampa'] + '">Tampa</a> and <a href="' + CITY['st-petersburg'] + '">St. Petersburg</a> with their suburbs, and our region guides cover '
                     '<a href="' + PNS + '">Pensacola and the Emerald Coast</a>, <a href="' + TLH + '">Tallahassee</a>, <a href="' + STA + '">St. Augustine and Palm Coast</a>, '
                     '<a href="' + CITY['fort-lauderdale'] + '">Fort Lauderdale and Broward</a>, <a href="' + CITY['lakeland'] + '">Lakeland and Polk County</a> and <a href="' + CITY['spring-hill'] + '">Spring Hill and the Nature Coast</a>.</p>'),
         towns=['Ocala', 'Tallahassee', 'Wakulla Springs', 'Pensacola', 'St. Augustine'],
         picks=['winter-wonderland-ocala-fl', 'ocala-world-equestrian-center-breakfast-with-santa-fl', 'holiday-light-display-at-dorothy-b-oven-park-tallahassee-fl',
                'winterfest-christmas-special-stage-show-pensacola-fl', 'holiday-regatta-of-lights-st-augustine-fl', 'christmas-cruise-at-wakulla-springs-fl',
                'st-augustine-nights-of-lights-fl', 'christmas-bricktacular-at-legoland-florida-resort-winter-haven-fl', 'winterfest-boat-parade-viewing-area-fort-lauderdale-fl',
                'christmas-town-tampa-fl', 'zoolights-jacksonville-fl', 'ocala-christmas-parade-fl'],
         nb=[(PNS, 'Pensacola and the Emerald Coast'), (TLH, 'Tallahassee and the Big Bend'), (STA, 'St. Augustine and Palm Coast')]
            + [(CITY[k], NAME[k]) for k in ('jacksonville', 'orlando', 'tampa', 'miami', 'gainesville')],
         faq_events=['winter-wonderland-ocala-fl', 'ocala-world-equestrian-center-breakfast-with-santa-fl', 'holiday-light-display-at-dorothy-b-oven-park-tallahassee-fl',
                     'winterfest-christmas-special-stage-show-pensacola-fl', 'holiday-regatta-of-lights-st-augustine-fl', 'christmas-cruise-at-wakulla-springs-fl'])

LEDE = ('Florida&rsquo;s Christmas is spread over twenty guides on Rally, from Pensacola to Miami, and this page is the map between them. '
        'In the middle of the state, the World Equestrian Center in Ocala runs Winter Wonderland on Wednesday to Sunday evenings to December 23, with bonus nights on December 26 and 27, and serves Breakfast with Santa on December Saturdays. '
        'From the newest guides, we kept the headliners here too: the free Oven Park lights in Tallahassee, the Winterfest Christmas show on Palafox in Pensacola, the Holiday Regatta of Lights in St. Augustine and the Christmas cruise at Wakulla Springs. '
        'The biggest light shows of the city guides follow, from LEGOLAND to ZooLights. Each listing was read on its organizer&rsquo;s own page.')
WHO = [('With our kids', 'An evening at <a href="/christmas-events/winter-wonderland-ocala-fl">Winter Wonderland</a> at the World Equestrian Center: Santa, the Grinch&rsquo;s lair and the lit Grand Plaza.'),
       ('With the grandparents and cousins', 'A Saturday <a href="/christmas-events/ocala-world-equestrian-center-breakfast-with-santa-fl">Breakfast with Santa</a> in Ocala: the buffet at 9, Santa&rsquo;s story at 10.'),
       ('Just the two of us', 'The <a href="/christmas-events/christmas-cruise-at-wakulla-springs-fl">Christmas Cruise at Wakulla Springs</a>: a 45 minute boat tour, then cocoa on the lodge terrace.')]
HOW_H = 'How we&rsquo;d plan a Florida Christmas with this guide'
HOW = ['<strong>Start with the region finder.</strong> Every metro and region has a guide of its own, from Pensacola and Tallahassee to Miami; this page keeps Ocala and the biggest events from each.',
       '<strong>Open a card before you drive</strong>. Each one holds the hours, the price or the word free when the host says so, the ages, a map and our note for parents.',
       '<strong>Mind the distances.</strong> Pensacola to Miami is a day and a half by car, so we would pick one guide for a weekend and use this page for the road between.']
BIG_P = 'Twelve we would cross the state for, from Ocala&rsquo;s Grand Plaza to the boats in St. Augustine and Fort Lauderdale. Every date is the host&rsquo;s own; open one for prices and our note.'
FOUND_WHERE = 'in Ocala, plus the biggest events of our eleven city guides and nine region guides'
DAYS_H = 'Our perfect Christmas day in Florida, three ways'
DAYS_P = 'An Ocala Saturday with our kids, a St. Augustine evening with the whole family, and the springs for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Breakfast with Santa, a parade, then Winter Wonderland', lede='Saturday, December 12, Ocala.',
      stops=[('9 am', 'ocala-world-equestrian-center-breakfast-with-santa-fl', 'Breakfast with Santa', 'World Equestrian Center: breakfast at 9, storytime with Santa at 10.'),
             ('5:30 pm', 'ocala-christmas-parade-fl', 'Ocala Christmas Parade', 'Lit floats and bands on Silver Springs Boulevard; free to watch.'),
             ('After', 'winter-wonderland-ocala-fl', 'Winter Wonderland', 'Back at the World Equestrian Center, open to 9 pm.')],
      x=f'In Tallahassee that day? The <a href="#{cid("holiday-light-display-at-dorothy-b-oven-park-tallahassee-fl")}" data-card="">Oven Park lights</a> are free and on to 11 pm on weekends.'),
 dict(k='family', who='With the whole family', ti='Boats on the bay, then the lights', lede='Saturday, December 12, St. Augustine.',
      stops=[('6 pm', 'holiday-regatta-of-lights-st-augustine-fl', 'Holiday Regatta of Lights', 'Free, on Matanzas Bay, to 7:30.'),
             ('After', 'st-augustine-nights-of-lights-fl', 'Nights of Lights', 'Downtown&rsquo;s white lights, free, every evening.')],
      x=f'Out west? The <a href="#{cid("winterfest-christmas-special-stage-show-pensacola-fl")}" data-card="">Winterfest Christmas Special</a> plays on Palafox Place in Pensacola on select nights.'),
 dict(k='couple', who='Just the two of us', ti='A Christmas cruise on the springs', lede='Thursday, December 17, Wakulla Springs. We&rsquo;d book the sitter early.',
      stops=[('4:30 pm', 'christmas-cruise-at-wakulla-springs-fl', 'Christmas Cruise at Wakulla Springs', 'A 45 minute boat tour, then cocoa and treats on the lodge terrace.')],
      x=f'In Central Florida? <a href="#{cid("winter-wonderland-ocala-fl")}" data-card="">Winter Wonderland</a> in Ocala runs 5 to 9 pm, Wednesday to Sunday.'),
]
TR_H = 'Christmas train rides in Florida'
TR_P = 'Florida&rsquo;s Santa trains are spread out: the Santa Express in Milton near Pensacola, the Kirby Family Farm train in Williston near Ocala, the North Pole Express in Parrish and the Santa Express in Sebring. Each ride&rsquo;s page has its dates and seats.'
TRAINS = trains('Santa trains across Florida', ['milton', 'williston', 'parrish', 'sebring', 'clewiston', 'goldcoast'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Florida with kids December 26 to 30, 2026'
BREAK_P = 'Ocala&rsquo;s Winter Wonderland has bonus nights on December 26 and 27, Oven Park in Tallahassee stays lit to January 1, and Nights of Lights to January 18.'
BREAK = auto_break(E)
CALM_P = 'Ocala&rsquo;s Breakfast with Santa is a seated morning with a set storytime, a calmer way to meet him than a mall line.'
CALM = auto_calm(E) or [('Small and short', [('ocala-world-equestrian-center-breakfast-with-santa-fl', 'a seated breakfast, then Santa&rsquo;s story at 10.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Florida',
            lede='Florida&rsquo;s Christmas runs from old downtowns in the north to horse country in the middle and theme parks in the south.',
            steps=[('33 seasons', 'Nights of Lights', 'St. Augustine has lit its historic downtown with more than 3 million white lights for 33 years.'),
                   ('Ocala', 'Winter Wonderland', 'The World Equestrian Center lights its Grand Plaza, with Santa and the Grinch&rsquo;s lair, on Wednesday to Sunday evenings.'),
                   ('Winterfest Plaza', 'Pensacola', 'Winterfest&rsquo;s Christmas show plays on the front steps of the Artel Gallery on Palafox Place.'),
                   ('2026', 'This year', 'Florida now has eleven city guides and nine region guides on Rally; this page keeps the towns between them and the biggest events from each.')],
            today=[('Holiday Light Display at Dorothy B. Oven Park', 'Tallahassee, nightly to January 1.'), ('Nights of Lights', 'St. Augustine, nightly to January 18.'),
                   ('Winterfest Christmas Special', 'Pensacola, select nights to December 23.'), ('Holiday Regatta of Lights', 'St. Augustine, December 12.'),
                   ('Winter Wonderland', 'Ocala, to December 23, then December 26 and 27.')],
            kid='At Winter Wonderland in Ocala, find the Grinch&rsquo;s lair before you look for Santa.')
HIST_FAQ = [('When is Winter Wonderland in Ocala?', 'Wednesday to Sunday evenings from November 27 to December 23, 2026, 5 to 9 pm, plus December 26 and 27, at the World Equestrian Center, 1750 NW 80th Avenue. Admission is $8 to $16 a person, depending on the night and whether you buy ahead.'),
            ('When is the Holiday Regatta of Lights in St. Augustine?', 'Saturday, December 12, 2026, from 6 to 7:30 pm on Matanzas Bay. The St. Augustine Yacht Club lists it as a free public parade.'),
            ('Which areas does this guide cover?', 'Ocala, plus the biggest events from our eleven city guides and nine region guides. Pensacola, Tallahassee and St. Augustine each have their own guide now.'),
            ('Is there a Christmas train in Florida?', 'Yes, several: the Santa Express in Milton and in Sebring, the Kirby Family Farm train in Williston, the North Pole Express in Parrish and the Sugar Express in Clewiston. Each ride&rsquo;s page has its dates and seats.')]
EXTRA_SQL = []
