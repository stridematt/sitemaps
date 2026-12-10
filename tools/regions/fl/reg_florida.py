from ev_fin_all import pick
from reg_fin_base import FL, G, STATE, CITY, NAME, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# The state guide (Dec 10 2026, Florida finish): Tallahassee, Pensacola and the Panhandle, St. Augustine, Palm Coast, Ocala and
# Palatka, the towns no city or region guide reaches, plus the biggest events of the other guides: seven city guide light shows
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
NAV = dict(G=G, state='Florida',
           regions=[('jacksonville', 'Jacksonville', 'Jacksonville, Jacksonville Beach, Ponte Vedra, Fernandina Beach, Orange Park, Fleming Island, Green Cove Springs, Middleburg and Keystone Heights', []),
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
           here=['Tallahassee', 'Pensacola', 'Navarre', 'Fort Walton Beach', 'Panama City', 'St. Augustine', 'Palm Coast', 'Ocala'],
           here_name='Tallahassee, Pensacola, St. Augustine and the rest of Florida',
           weekend=STATE + '/this-weekend',
           intro='Rally splits Florida into eleven city guides, six region guides and this page. Pick your part of the state: each guide has every event we checked there, suburbs included.',
           foot='')
R = dict(FL, key='florida', lat=28.6, lng=-82.4, path=STATE, name='Florida',
         short='Florida', say='Florida', around='across Florida', area='Florida', state=True, nav=NAV, **{'in': 'in Florida'},
         h1='Florida Christmas Events for Kids, Families and Couples (2026): Tallahassee, Pensacola, St. Augustine and Every City and Region Guide',
         seo_title='Florida Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Florida: Tallahassee&rsquo;s Oven Park lights, Pensacola Winterfest, St. Augustine&rsquo;s bay regatta and every city guide, each checked.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our city guides cover <a href="' + CITY['orlando'] + '">Orlando</a>, <a href="' + CITY['jacksonville'] + '">Jacksonville</a>, '
                     '<a href="' + CITY['miami'] + '">Miami</a>, <a href="' + CITY['tampa'] + '">Tampa</a> and <a href="' + CITY['st-petersburg'] + '">St. Petersburg</a> with their suburbs, and our region guides cover '
                     '<a href="' + CITY['fort-lauderdale'] + '">Fort Lauderdale and Broward</a>, <a href="' + CITY['lakeland'] + '">Lakeland and Polk County</a> and <a href="' + CITY['spring-hill'] + '">Spring Hill and the Nature Coast</a>.</p>'),
         towns=['Tallahassee', 'Pensacola', 'Navarre', 'Fort Walton Beach', 'Panama City', 'St. Augustine', 'Palm Coast', 'Ocala'],
         picks=['holiday-light-display-at-dorothy-b-oven-park-tallahassee-fl', 'winterfest-christmas-special-stage-show-pensacola-fl', 'holiday-regatta-of-lights-st-augustine-fl',
                'winter-wonderland-ocala-fl', 'christmas-cruise-at-wakulla-springs-fl', '40th-annual-boat-parade-of-lights-and-holiday-village-panama-city-fl',
                'christmas-experience-at-ancient-city-farmstead-st-augustine-fl', 'st-augustine-nights-of-lights-fl', 'christmas-bricktacular-at-legoland-florida-resort-winter-haven-fl',
                'winterfest-boat-parade-viewing-area-fort-lauderdale-fl', 'christmas-town-tampa-fl', 'zoolights-jacksonville-fl'],
         nb=[(CITY[k], NAME[k]) for k in ('jacksonville', 'orlando', 'tampa', 'miami', 'fort-lauderdale', 'lakeland', 'spring-hill', 'gainesville')],
         faq_events=['holiday-light-display-at-dorothy-b-oven-park-tallahassee-fl', 'winterfest-christmas-special-stage-show-pensacola-fl', 'holiday-regatta-of-lights-st-augustine-fl',
                     'winter-wonderland-ocala-fl', 'christmas-cruise-at-wakulla-springs-fl', 'elf-night-at-dorothy-b-oven-park-tallahassee-fl'])

LEDE = ('Most of Florida&rsquo;s Christmas happens in its big metros, and our city and region guides cover those; this page is for the rest of the state and for the drive between them. '
        'In Tallahassee, Dorothy B. Oven Park switches on its free light display every night to New Year&rsquo;s Day. Pensacola&rsquo;s Winterfest stages a free Christmas show on Palafox Place, and on Saturday, December 12 the boats light up Matanzas Bay in St. Augustine and St. Andrews Bay in Panama City. '
        'Ocala&rsquo;s World Equestrian Center runs Winter Wonderland most nights to December 27. The biggest light shows from our other guides are here too, from LEGOLAND to ZooLights. Each listing was read on its organizer&rsquo;s own page.')
WHO = [('With our kids', 'A free evening at <a href="/christmas-events/holiday-light-display-at-dorothy-b-oven-park-tallahassee-fl">Dorothy B. Oven Park</a> in Tallahassee, then Elf Night there on December 13.'),
       ('With the grandparents and cousins', 'The <a href="/christmas-events/christmas-cruise-at-wakulla-springs-fl">Christmas Cruise at Wakulla Springs</a>: a 45 minute boat tour, then cocoa on the lodge terrace.'),
       ('Just the two of us', 'A walk under the white lights of <a href="/christmas-events/st-augustine-nights-of-lights-fl">Nights of Lights</a> in St. Augustine, free and lit every evening into January.')]
HOW_H = 'How we&rsquo;d plan a Florida Christmas with this guide'
HOW = ['<strong>Start with the region finder.</strong> If you live in or near one of Florida&rsquo;s metros, its guide has every event we checked there; this page keeps the Panhandle, Tallahassee, the First Coast south of Jacksonville and Ocala.',
       '<strong>Open a card before you drive</strong>. Each one holds the hours, the price or the word free when the host says so, the ages, a map and our note for parents.',
       '<strong>Plan around the water.</strong> Saturday, December 12 has lighted boat parades in St. Augustine and Panama City, and Wakulla Springs runs its Christmas cruise on three evenings.']
BIG_P = 'Twelve we would cross the state for, from Oven Park&rsquo;s lights to the Winterfest boats in Fort Lauderdale. Every date is the host&rsquo;s own; open one for prices and our note.'
FOUND_WHERE = 'in Tallahassee, Pensacola, Navarre, Fort Walton Beach, Panama City, St. Augustine, Palm Coast and Ocala, plus the biggest events of our city and region guides'
DAYS_H = 'Our perfect Christmas day in Florida, three ways'
DAYS_P = 'A Tallahassee Saturday with our kids, a St. Augustine day with the whole family, and an evening on the springs for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A holiday stroll, then the park lights', lede='Saturday, December 12, Tallahassee.',
      stops=[('10 am', 'yuletide-at-union-bank-tallahassee-fl', 'Yuletide at Union Bank', 'Free, drop in to 3 pm: snacks, crafts and the history of gift giving.'),
             ('6 pm', 'holiday-stroll-at-cascades-park-tallahassee-fl', 'Holiday Stroll at Cascades Park', 'About a dozen acts along the trails, free cocoa, to 7:30.'),
             ('8 pm', 'holiday-light-display-at-dorothy-b-oven-park-tallahassee-fl', 'Holiday Light Display at Dorothy B. Oven Park', 'Free; weekend hours run to 11 pm.')],
      x=f'Out west? The <a href="#{cid("cox-pensacola-christmas-parade-fl")}" data-card="">Pensacola Christmas Parade</a> rolls down Palafox Street that evening.'),
 dict(k='family', who='With the whole family', ti='A farmstead, then boats on the bay', lede='Saturday, December 12, St. Augustine.',
      stops=[('4:30 pm', 'christmas-experience-at-ancient-city-farmstead-st-augustine-fl', 'Christmas Experience at Ancient City Farmstead', 'Opening time; Santa&rsquo;s Workshop and the tree over 50 feet tall, then on to the bay.'),
             ('6 pm', 'holiday-regatta-of-lights-st-augustine-fl', 'Holiday Regatta of Lights', 'Free, on Matanzas Bay, to 7:30.'),
             ('After', 'st-augustine-nights-of-lights-fl', 'Nights of Lights', 'Downtown&rsquo;s white lights, free, on every evening.')],
      x=f'On the Gulf instead? The <a href="#{cid("40th-annual-boat-parade-of-lights-and-holiday-village-panama-city-fl")}" data-card="">Panama City Boat Parade of Lights</a> has a drone show at 5 and boats from 5:30.'),
 dict(k='couple', who='Just the two of us', ti='A Christmas cruise on the springs', lede='Thursday, December 17, Wakulla Springs. We&rsquo;d book the sitter early.',
      stops=[('4:30 pm', 'christmas-cruise-at-wakulla-springs-fl', 'Christmas Cruise at Wakulla Springs', 'A 45 minute boat tour, then cocoa and treats on the lodge terrace.'),
             ('Evening', 'holiday-light-display-at-dorothy-b-oven-park-tallahassee-fl', 'Oven Park lights on the way back', 'Weekday hours are 6 to 10 pm.')],
      x=f'In Ocala? <a href="#{cid("winter-wonderland-ocala-fl")}" data-card="">Winter Wonderland</a> at the World Equestrian Center runs 5 to 9 pm, Wednesday to Sunday.'),
]
TR_H = 'Christmas train rides in Florida'
TR_P = 'Florida&rsquo;s Santa trains are spread out: the Santa Express in Milton near Pensacola, the Kirby Family Farm train in Williston near Ocala, the North Pole Express in Parrish and the Santa Express in Sebring. Each ride&rsquo;s page has its dates and seats.'
TRAINS = trains('Santa trains across Florida', ['milton', 'williston', 'parrish', 'sebring', 'clewiston', 'goldcoast'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Florida with kids December 26 to 30, 2026'
BREAK_P = 'Oven Park stays lit to January 1, Nights of Lights to January 18, and Ocala&rsquo;s Winter Wonderland has bonus nights on December 26 and 27.'
BREAK = auto_break(E)
CALM_P = 'The library Saturdays with Santa in Navarre, Gulf Breeze and Pace are short and free, a quieter pick for little ones.'
CALM = auto_calm(E) or [('Small and short', [('saturday-with-santa-at-navarre-library-fl', 'a library morning with Santa.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Florida',
            lede='Florida&rsquo;s oldest Christmas traditions are in its oldest towns, from St. Augustine&rsquo;s lights to Pensacola&rsquo;s downtown.',
            steps=[('33 seasons', 'Nights of Lights', 'St. Augustine has lit its historic downtown with more than 3 million white lights for 33 years.'),
                   ('40 years', 'Panama City&rsquo;s boats', 'Panama City holds its 40th annual Boat Parade of Lights on St. Andrews Bay this year.'),
                   ('Winterfest Plaza', 'Pensacola', 'Winterfest&rsquo;s Christmas show plays on the front steps of the Artel Gallery on Palafox Place.'),
                   ('2026', 'This year', 'Florida now has eleven city guides and six region guides on Rally; this page keeps the towns between them and the biggest events from each.')],
            today=[('Holiday Light Display at Dorothy B. Oven Park', 'Tallahassee, nightly to January 1.'), ('Nights of Lights', 'St. Augustine, nightly to January 18.'),
                   ('Winterfest Christmas Special', 'Pensacola, select nights to December 23.'), ('Holiday Regatta of Lights', 'St. Augustine, December 12.'),
                   ('Winter Wonderland', 'Ocala, to December 27.')],
            kid='At Wakulla Springs the Christmas boat tour lasts 45 minutes. Watch the water for the springs&rsquo; wildlife before the cocoa bar.')
HIST_FAQ = [('Is the Dorothy B. Oven Park light display free?', 'Yes. It runs nightly, weather permitting, from Thanksgiving evening to January 1, 2027: weekdays 6 to 10 pm and weekends 5:30 to 11 pm. The city lists it as free and open to the public.'),
            ('When is the Holiday Regatta of Lights in St. Augustine?', 'Saturday, December 12, 2026, from 6 to 7:30 pm on Matanzas Bay. The St. Augustine Yacht Club lists it as a free public parade.'),
            ('Which areas does this guide cover?', 'Tallahassee and Wakulla, Pensacola, Navarre, Fort Walton Beach and Panama City in the Panhandle, St. Augustine and Palm Coast, Ocala and Palatka, plus the biggest events from our eleven city guides and six region guides.'),
            ('Is there a Christmas train in Florida?', 'Yes, several: the Santa Express in Milton and in Sebring, the Kirby Family Farm train in Williston, the North Pole Express in Parrish and the Sugar Express in Clewiston. Each ride&rsquo;s page has its dates and seats.')]
EXTRA_SQL = []
