from ev_ca_all import pick
from reg_ca_base import CA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('vc'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): Oxnard's Christmas Tree Lane (~530 on its event page), Santa at The
# Collection in Oxnard (~400 impressions, 137 clicks at position 2: that page keeps it), Moorpark's Wild Lights (~380),
# Thousand Oaks and Santa Barbara by name. The guide leads with Oxnard's 60th Parade of Lights and Santa Barbara.
R = dict(CA, key='ventura-county', lat=34.30, lng=-119.10, path=G.format('ventura-county'), name='Ventura County and Santa Barbara',
         short='Ventura County', say='Ventura County and Santa Barbara', **{'in': 'in Ventura County and Santa Barbara'},
         h1='Christmas Events in Ventura County and Santa Barbara for Kids, Families and Couples (2026)',
         seo_title='Ventura County Christmas Events 2026: Oxnard to Santa Barbara',
         seo_desc='Christmas events in Ventura County and Santa Barbara: Oxnard&rsquo;s 60th Parade of Lights, Wild Lights in Moorpark and the Santa Barbara Parade of Lights, each checked.',
         towns=['Oxnard', 'Ventura', 'Camarillo', 'Thousand Oaks', 'Simi Valley', 'Moorpark', 'Santa Barbara', 'Goleta'],
         picks=['60th-annual-parade-of-lights-and-holiday-market-oxnard-ca', 'wild-lights-moorpark-ca', 'santa-barbara-parade-of-lights-and-winter-wonderland-ca',
                'illumanature-california-coastin-santa-barbara-ca', 'christmas-on-the-farm-moorpark-ca', 'camarillo-christmas-parade-and-santas-village-ca',
                'night-in-bethlehem-thousand-oaks-ca', 'all-aboard-for-the-holidays-festival-of-trains-santa-barbara-ca', 'annual-gingerbread-house-exhibit-at-heritage-square-oxnard-ca',
                'a-christmas-carol-on-air-simi-valley-ca', 'conejo-familyfest-winter-holiday-edition-thousand-oaks-ca', 'an-american-christmas-with-santa-visits-simi-valley-ca'],
         nb=nb('ventura-county'),
         faq_events=['60th-annual-parade-of-lights-and-holiday-market-oxnard-ca', 'wild-lights-moorpark-ca', 'santa-barbara-parade-of-lights-and-winter-wonderland-ca',
                     'illumanature-california-coastin-santa-barbara-ca', 'christmas-on-the-farm-moorpark-ca', 'camarillo-christmas-parade-and-santas-village-ca'])

LEDE = ('Saturday, December 12 is parade day in Ventura County: Camarillo&rsquo;s Christmas Parade and Santa&rsquo;s Village in the morning, Oxnard&rsquo;s 60th Parade of Lights and holiday market from noon. '
        'Santa Barbara has its own Parade of Lights on Sunday, December 13, and IllumaNature lights up its coast through January 10. Moorpark has Wild Lights and Christmas on the Farm, and Simi Valley stages A Christmas Carol live on air. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'The free <a href="/christmas-events/camarillo-christmas-parade-and-santas-village-ca">Camarillo Christmas Parade and Santa&rsquo;s Village</a>, 10 am to 2 pm on December 12.'),
       ('With the grandparents and cousins', 'An evening at <a href="/christmas-events/wild-lights-moorpark-ca">Wild Lights</a> in Moorpark, $17 for adults and $14 for ages 3 to 12.'),
       ('Just the two of us', 'A night out in Santa Barbara for <a href="/christmas-events/illumanature-california-coastin-santa-barbara-ca">IllumaNature</a>, 5 to 9 pm.')]
HOW_H = 'How we&rsquo;d plan a Ventura County Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. Pick a town: Oxnard, Ventura and Camarillo on the coast, Thousand Oaks, Moorpark and Simi Valley inland, Santa Barbara up the 101.',
       '<strong>Open an event</strong>. Tap an event for its times, prices, ages and map, plus our note for parents and a calendar button.',
       '<strong>Pick one parade a day.</strong> Camarillo and Oxnard are both on Saturday, December 12; Santa Barbara&rsquo;s is Sunday, December 13.']
BIG_P = 'The twelve we would build a December around, from Thousand Oaks to Santa Barbara. Each date matches the organizer&rsquo;s site; tap a card for prices and our note.'
FOUND_WHERE = 'in Oxnard, Ventura, Camarillo, Thousand Oaks, Simi Valley, Moorpark, Santa Barbara and Goleta'
DAYS_H = 'Our perfect Christmas day in Ventura County, three ways'
DAYS_P = 'A Saturday, a Sunday and an evening: Camarillo and Oxnard with our kids, Santa Barbara with the whole family, and Moorpark for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Two parades in one Saturday', lede='Saturday, December 12, Camarillo and Oxnard.',
      stops=[('10 am', 'camarillo-christmas-parade-and-santas-village-ca', 'Camarillo Christmas Parade and Santa&rsquo;s Village', 'Free, 10 am to 2 pm.'),
             ('Afternoon', '60th-annual-parade-of-lights-and-holiday-market-oxnard-ca', 'Oxnard Parade of Lights and Holiday Market', 'Noon to 9 pm; free pictures with Santa.')],
      x=f'In Thousand Oaks? <a href="#{cid("conejo-familyfest-winter-holiday-edition-thousand-oaks-ca")}" data-card="">Conejo FamilyFEST</a> is free that morning.'),
 dict(k='family', who='With the whole family', ti='Trains and the parade in Santa Barbara', lede='Sunday, December 13, Santa Barbara.',
      stops=[('10 am', 'all-aboard-for-the-holidays-festival-of-trains-santa-barbara-ca', 'All Aboard for the Holidays: Festival of Trains', '10 am to 5 pm.'),
             ('2 pm', 'santa-barbara-parade-of-lights-and-winter-wonderland-ca', 'Santa Barbara Parade of Lights and Winter Wonderland', '2 to 7:30 pm.')],
      x=f'Staying south? <a href="#{cid("night-in-bethlehem-thousand-oaks-ca")}" data-card="">Night in Bethlehem</a> in Thousand Oaks is free that evening.'),
 dict(k='couple', who='Just the two of us', ti='Wild Lights in Moorpark', lede='Select evenings to December 23.',
      stops=[('Evening', 'wild-lights-moorpark-ca', 'Wild Lights', '$17 adults.'),
             ('After', '', 'Dinner nearby', 'Our pick for after the lights.')],
      x=f'Rather theater? <a href="#{cid("a-christmas-carol-on-air-simi-valley-ca")}" data-card="">A Christmas Carol, On Air</a> plays in Simi Valley December 11 to 20.'),
]
TR_H = 'Christmas train rides near Ventura County'
TR_P = 'There is no Christmas train in Ventura County. The closest are in Los Angeles, and Santa Barbara&rsquo;s Festival of Trains is a train show on December 12 and 13.'
TRAINS = trains([TRAIN_ROWS['travel'], TRAIN_ROWS['lights']], 'Two in Los Angeles.')
BREAK_H = 'Things to do in Ventura County with kids December 26 to 30, 2026'
BREAK_P = 'The lights in Santa Barbara and the gingerbread houses in Oxnard carry on into January.'
BREAK = auto_break(E)
CALM_P = 'The Simi Valley library workshop and the Camarillo party for ages 0 to 6 are short and small.'
CALM = auto_calm(E) or [('Small and short', [('holiday-family-workshop-at-the-simi-valley-library-ca', 'a free family workshop, December 17.'), ('cozy-winter-party-ages-0-to-6-camarillo-ca', 'for ages 0 to 6, December 21.')])]
NEAR = nb('ventura-county')
HIST = dict(h='The story of Christmas in Ventura County',
            lede='Oxnard&rsquo;s Parade of Lights is in its 60th year, and Heritage Square holds an annual gingerbread house exhibit.',
            steps=[('60 years', 'Oxnard&rsquo;s Parade of Lights', 'The 60th annual parade and holiday market are on December 12.'),
                   ('Heritage Square', 'The gingerbread house exhibit', 'Oxnard&rsquo;s annual gingerbread exhibit is free, December 6 to January 10.'),
                   ('Moorpark', 'Wild Lights', 'Wild Lights runs on select evenings through December 23.'),
                   ('2026', 'This year', 'Santa Barbara&rsquo;s IllumaNature runs through January 10, 2027.')],
            today=[('Oxnard Parade of Lights', 'December 12.'), ('Santa Barbara Parade of Lights', 'December 13.'), ('Wild Lights', 'Moorpark to December 23.'),
                   ('IllumaNature', 'Santa Barbara to January 10.'), ('Christmas on the Farm', 'Moorpark to December 24.')],
            kid='At Heritage Square in Oxnard, the gingerbread house exhibit is free and stays up until January 10.')
HIST_FAQ = [('When is the Oxnard Parade of Lights in 2026?', 'Saturday, December 12, 2026, with the holiday market from noon to 9 pm. The 60th annual parade comes with free pictures with Santa.'),
            ('When is the Santa Barbara Parade of Lights?', 'Sunday, December 13, 2026, with the Winter Wonderland from 2 to 7:30 pm.'),
            ('Which towns does this guide cover?', 'Oxnard, Ventura, Camarillo, Thousand Oaks, Westlake Village, Moorpark, Simi Valley, Santa Barbara, Goleta and Santa Maria. Los Angeles has its own guide.'),
            ('How much is Wild Lights in Moorpark?', '$17 for adults and $14 for ages 3 to 12; under 3 free. It runs on select evenings through December 23, 2026.')]
EXTRA_SQL = []
