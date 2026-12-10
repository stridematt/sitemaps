from ev_ny_all import pick
from reg_ny_base import NY, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('nyc-boroughs'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the borough town pages drew Staten Island 717 impressions (24 clicks), Brooklyn
# 684 (29), the Bronx 495 (26) and Queens 407 (19). Event pages: the Bronx Zoo lights 711 (6 clicks, position 10), Snug Harbor's
# lantern festival 366 (2, position 9.1), the NYBG Holiday Train Show 287 (2, 7.5; also a card on the New York City guide),
# the Grand Army Plaza menorah 222 (12, 6.0), Santa at the Staten Island Mall 210 (3, 7.6). The guide leads with the Bronx Zoo
# lights (its own page ranks at 10 with no clicks); the weekend page with Snug Harbor's lantern festival. The train show, the
# menorah and the mall Santa stay out of the description (guideSkip).
R = dict(NY, key='nyc-boroughs', lat=40.68, lng=-73.92, path=G.format('nyc-boroughs'), name='Brooklyn, Queens, the Bronx and Staten Island',
         short='NYC boroughs', say='Brooklyn, Queens, the Bronx and Staten Island', **{'in': 'in Brooklyn, Queens, the Bronx and Staten Island'},
         h1='Christmas Events in Brooklyn, Queens, the Bronx and Staten Island for Kids, Families and Couples (2026)',
         seo_title='Brooklyn, Queens, Bronx and Staten Island Christmas Events 2026',
         seo_desc='Christmas events in Brooklyn, Queens, the Bronx and Staten Island: Bronx Zoo Holiday Lights, Lightscape, Snug Harbor lanterns and Nutcrackers, checked with hosts.',
         towns=['Brooklyn', 'Bronx', 'Queens', 'Flushing', 'Elmhurst', 'Staten Island'],
         picks=['holiday-lights-at-the-bronx-zoo-ny', 'lightscape-at-brooklyn-botanic-garden-ny', 'winter-lantern-festival-at-snug-harbor-on-staten-island-ny',
                'holiday-train-show-bronx-ny', 'illuminate-the-farm-winter-lantern-festival-queens-ny', 'the-brooklyn-nutcracker-ny',
                'impossible-holiday-wonders-at-bam-brooklyn-ny', 'nutcracker-sweets-and-the-steadfast-tin-soldier-brooklyn-ny',
                'winter-wonderland-family-day-at-the-bronx-museum-ny', 'candlelight-tours-staten-island-ny',
                'the-christmas-show-at-st-george-theatre-staten-island-ny', 'skate-with-santa-at-lakeside-in-prospect-park-brooklyn-ny'],
         nb=nb('nyc-boroughs'),
         faq_events=['holiday-lights-at-the-bronx-zoo-ny', 'lightscape-at-brooklyn-botanic-garden-ny', 'winter-lantern-festival-at-snug-harbor-on-staten-island-ny',
                     'illuminate-the-farm-winter-lantern-festival-queens-ny', 'the-brooklyn-nutcracker-ny', 'winter-wonderland-family-day-at-the-bronx-museum-ny'])

LEDE = ('Manhattan gets the famous tree, but the other four boroughs is where a lot of New York families spend their December evenings. '
        'The Bronx Zoo lights hundreds of animal lanterns along six trails on select nights to January 3, Brooklyn Botanic Garden walks you through Lightscape, '
        'Snug Harbor on Staten Island fills its grounds with handmade lanterns nightly to January 10, and Queens County Farm Museum lights its fields too. '
        'Between them sit marionette Nutcrackers, colonial house tours and free museum family days, each checked against the page of the people who run it.')
WHO = [('With our kids', 'An evening at <a href="/christmas-events/holiday-lights-at-the-bronx-zoo-ny">Holiday Lights at the Bronx Zoo</a>, with the little Holiday Train at Fountain Circle.'),
       ('With the grandparents and cousins', 'The <a href="/christmas-events/winter-lantern-festival-at-snug-harbor-on-staten-island-ny">Winter Lantern Festival at Snug Harbor</a>, rain or shine, from $18.'),
       ('Just the two of us', '<a href="/christmas-events/lightscape-at-brooklyn-botanic-garden-ny">Lightscape at Brooklyn Botanic Garden</a>, with hot drinks along the trail.')]
HOW_H = 'How we&rsquo;d use this guide across the four boroughs'
HOW = ['<strong><a href="#find">Pick a borough in the town filter</a></strong>. The subway reaches the zoo, the Botanic Garden and Flushing; Staten Island means the free ferry and a bus or a short ride from St. George.',
       '<strong>Open a card</strong> for its hours, prices, ages, a map, a note from us and a calendar button.',
       '<strong>Buy the light walks for a weeknight.</strong> The zoo, Lightscape and the lantern festivals sell timed tickets, and the Saturdays before Christmas fill first.']
BIG_P = 'Twelve we would plan a December around in Brooklyn, Queens, the Bronx and Staten Island, from the zoo trails to a marionette theater in Brooklyn. Each date matches its host; tap a card for prices and our note.'
FOUND_WHERE = 'in Brooklyn, the Bronx, Queens and Staten Island'
DAYS_H = 'Our perfect Christmas day in the boroughs, three ways'
DAYS_P = 'A Saturday in the Bronx with our kids, a Staten Island Saturday with the whole family, and a Friday night in Brooklyn for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Art in the afternoon, then the zoo lights', lede='Saturday, December 12, the Bronx.',
      stops=[('1 pm', 'winter-wonderland-family-day-at-the-bronx-museum-ny', 'Winter Wonderland Family Day', 'Free at the Bronx Museum on the Grand Concourse, 1 to 4 pm.'),
             ('Evening', 'holiday-lights-at-the-bronx-zoo-ny', 'Holiday Lights at the Bronx Zoo', 'Timed tickets; December 12 is one of the zoo&rsquo;s open nights.')],
      x=f'In Brooklyn instead? <a href="#{cid("holidaytopia-with-brooklyn-bridge-parents-at-city-point-ny")}" data-card="">Holidaytopia at City Point</a> is free that morning from 11.'),
 dict(k='family', who='With the whole family', ti='A decorated house, then the lanterns', lede='Saturday, December 12, Staten Island.',
      stops=[('Noon', 'staten-island-holiday-events-at-conference-house-and-greenbelt-nature-center-ny', 'Conference House Holiday Splendor', 'Free tours of the decorated house, noon to 3 pm.'),
             ('5 pm', 'winter-lantern-festival-at-snug-harbor-on-staten-island-ny', 'Winter Lantern Festival at Snug Harbor', 'Open 5 to 10 pm, last entry at 9.')],
      x=f'Rather see a show? <a href="#{cid("the-christmas-show-at-st-george-theatre-staten-island-ny")}" data-card="">The Christmas Show at St. George Theatre</a> plays Sunday, December 13, at 2 pm.'),
 dict(k='couple', who='Just the two of us', ti='Lightscape, then a show at BAM', lede='Friday, December 11, Brooklyn. We&rsquo;d book the sitter early.',
      stops=[('Early evening', 'lightscape-at-brooklyn-botanic-garden-ny', 'Lightscape at Brooklyn Botanic Garden', 'Timed entry every 15 minutes; adults from $29.'),
             ('7 pm', 'impossible-holiday-wonders-at-bam-brooklyn-ny', 'I&rsquo;mPossible Holiday Wonders at BAM', 'About an hour and a quarter, in Fort Greene.')],
      x=f'A different weekend? <a href="#{cid("the-brooklyn-nutcracker-ny")}" data-card="">The Brooklyn Nutcracker</a> plays Saturday, December 12 at 7 pm.'),
]
TR_H = 'Christmas train rides near the boroughs'
TR_P = 'The Holiday Nostalgia Train runs vintage subway cars on regular tracks for the price of a fare, and the Polar Express leaves Calverton on Long Island. Inside the boroughs, the NYBG train show is on this page.'
TRAINS = trains([TRAIN_ROWS['nostalgia'], TRAIN_ROWS['calverton']], 'The subway and the East End of Long Island.', 'Christmas trains near the boroughs')
BREAK_H = 'Things to do in the boroughs with kids December 26 to 30, 2026'
BREAK_P = 'The Brooklyn Children&rsquo;s Museum celebrates Kwanzaa from December 26, the New York Aquarium runs Holiday Tides, and the zoo, Lightscape and Snug Harbor stay lit into January.'
BREAK = auto_break(E)
CALM_P = 'Small and short is easy here: library story times on Staten Island, a nature center craft morning, and a 55 minute marionette show at Puppetworks.'
CALM = auto_calm(E)
NEAR = nb('nyc-boroughs')
HIST = dict(h='The story of Christmas in the boroughs',
            lede='Each borough keeps its own December, from a botanical garden train show to colonial houses lit by candle.',
            steps=[('Garden', 'New York Botanical Garden', 'The Holiday Train Show runs model trains past close to 200 New York landmarks built from bark, pinecones and cinnamon sticks.'),
                   ('Zoo', 'Bronx Zoo', 'Holiday Lights lines six trails with animal lanterns on select nights through January 3.'),
                   ('Puppets', 'Puppetworks', 'Nicolas Coppola founded the Brooklyn marionette theater in 1980 and adapted its Nutcracker for puppets.'),
                   ('2026', 'This year', 'Snug Harbor&rsquo;s Winter Lantern Festival stays open nightly to January 10, 2027.')],
            today=[('Holiday Lights at the Bronx Zoo', 'select nights to January 3.'), ('Lightscape', 'Brooklyn Botanic Garden, evenings to January 3.'),
                   ('Winter Lantern Festival', 'Snug Harbor, nightly to January 10.'), ('Illuminate the Farm', 'Queens County Farm Museum, to December 27.'),
                   ('The Brooklyn Nutcracker', 'December 12 to 20.')],
            kid='At the Holiday Train Show, every building the trains pass, from bridges to famous towers, is made from parts of plants: bark, pinecones, cinnamon sticks and seeds.')
HIST_FAQ = [('When are the Bronx Zoo holiday lights in 2026?', 'On select nights from November 21, 2026 to January 3, 2027, including December 10 to 13, 17 to 23 and 26 to 31. Tickets are timed, and the zoo lists prices on its tickets page.'),
            ('How much is the Winter Lantern Festival at Snug Harbor?', 'Snug Harbor says tickets start at $18. It runs nightly from 5 to 10 pm, last entry 9 pm, through January 10, 2027, rain or shine.'),
            ('Which areas does this guide cover?', 'Brooklyn, Queens (Flushing and Elmhurst included), the Bronx and Staten Island. Manhattan has its own New York City guide, and Long Island and Westchester have region guides.'),
            ('What is free at Christmas in the boroughs?', 'The Bronx Museum family day, Holidaytopia at City Point, the Conference House holiday tour and the Joy to the Borough day at the Brooklyn Museum are free; check each card for times.')]
EXTRA_SQL = []
