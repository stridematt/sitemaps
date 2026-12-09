from ev_ca_all import pick
from reg_ca_base import CA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('eb'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): "train of lights niles canyon railway fremont" (~360 impressions, the
# ride page wins it), Oakland and Berkeley town pages with little else. The guide leads with the Tilden steam train and
# the USS Hornet rink; the weekend page leads with Jack London Square and the Laurel Santa Stroll.
R = dict(CA, key='east-bay', lat=37.80, lng=-122.25, path=G.format('east-bay'), name='Oakland, Berkeley and the East Bay',
         short='East Bay', say='Oakland, Berkeley and the East Bay', **{'in': 'in Oakland, Berkeley and the East Bay'},
         h1='Christmas Events in Oakland, Berkeley and the East Bay for Kids, Families and Couples (2026)',
         seo_title='East Bay Christmas Events 2026: Oakland and Berkeley Kids Activities',
         seo_desc='Christmas events in Oakland, Berkeley and the East Bay: the Tilden steam train, skating on the USS Hornet, Fairy Winterland and Santa strolls, each checked.',
         towns=['Oakland', 'Berkeley', 'Alameda', 'San Leandro', 'Castro Valley', 'Hayward', 'Fremont', 'Richmond', 'San Pablo', 'Hercules'],
         picks=['tilden-steam-train-holiday-rides-at-redwood-valley-railway-berkeley-ca', 'skating-on-the-bay-at-the-uss-hornet-alameda-ca', 'fairy-winterland-oakland-ca',
                'winterfest-frosty-science-at-chabot-space-and-science-center-oakland-ca', 'winter-weeks-at-the-lawrence-hall-of-science-berkeley-ca',
                'selfies-with-santa-at-jack-london-square-oakland-ca', 'laurel-santa-stroll-oakland-ca', 'santa-on-solano-berkeley-ca',
                'midwinter-revels-at-douglas-morrisson-theatre-hayward-ca', 'graham-lustigs-the-nutcracker-oakland-ca'],
         nb=nb('east-bay'),
         faq_events=['tilden-steam-train-holiday-rides-at-redwood-valley-railway-berkeley-ca', 'skating-on-the-bay-at-the-uss-hornet-alameda-ca', 'fairy-winterland-oakland-ca',
                     'selfies-with-santa-at-jack-london-square-oakland-ca', 'laurel-santa-stroll-oakland-ca', 'snow-day-richmond-ca'])

LEDE = ('The East Bay keeps Christmas small and close to home. In the Berkeley hills the little Tilden steam train runs holiday rides for $5, '
        'and in Alameda you can skate on the deck of the USS Hornet. Oakland has Fairy Winterland on December weekends, free selfies with Santa at Jack London Square '
        'and the Laurel Santa Stroll on Saturday, December 12, and Chabot and the Lawrence Hall of Science fill the school break with winter science. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A $5 ride on the <a href="/christmas-events/tilden-steam-train-holiday-rides-at-redwood-valley-railway-berkeley-ca">Tilden steam train</a>, then Santa on Solano Avenue.'),
       ('With the grandparents and cousins', 'Free <a href="/christmas-events/selfies-with-santa-at-jack-london-square-oakland-ca">selfies with Santa at Jack London Square</a>, then lunch by the water.'),
       ('Just the two of us', 'An evening at <a href="/christmas-events/midwinter-revels-at-douglas-morrisson-theatre-hayward-ca">Midwinter Revels in Hayward</a>, December 11 to 20.')]
HOW_H = 'How we&rsquo;d plan an East Bay Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. Pick a town: Oakland and Berkeley, Alameda, or the towns south to Hayward and Fremont and north to Richmond.',
       '<strong>Open an event</strong>. Tap an event for its times, prices, ages and map, plus our note for parents and a calendar button.',
       '<strong>Make Saturday, December 12 an Oakland day.</strong> The Laurel Santa Stroll and Santa at Jack London Square both run noon to 4, and both are free.']
BIG_P = 'The ten we would build an East Bay December around, from the Berkeley hills to the Alameda waterfront. Each date matches the organizer&rsquo;s site; tap a card for prices and our note.'
FOUND_WHERE = 'in Oakland, Berkeley, Alameda, San Leandro, Castro Valley, Hayward, Fremont, Richmond, San Pablo and Hercules'
DAYS_H = 'Our perfect Christmas day in the East Bay, three ways'
DAYS_P = 'Two weekend days and a weeknight: Oakland with our kids, the Berkeley hills with the whole family, and the theater for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa by the water, then a stroll', lede='Saturday, December 12, Oakland.',
      stops=[('Noon', 'selfies-with-santa-at-jack-london-square-oakland-ca', 'Selfies with Santa at Jack London Square', 'Free, noon to 4 pm.'),
             ('2 pm', 'laurel-santa-stroll-oakland-ca', 'Laurel Santa Stroll', 'Free, noon to 4 pm along MacArthur Boulevard.')],
      x=f'Rather fairies? <a href="#{cid("fairy-winterland-oakland-ca")}" data-card="">Fairy Winterland</a> opens the same weekend.'),
 dict(k='family', who='With the whole family', ti='A steam train in the hills', lede='A December weekend in Berkeley.',
      stops=[('11 am', 'tilden-steam-train-holiday-rides-at-redwood-valley-railway-berkeley-ca', 'Tilden Steam Train Holiday Rides', '$5 per ride, on weekends through January 1.'),
             ('Afternoon', 'santa-on-solano-berkeley-ca', 'Santa on Solano', 'Free, on three December weekends.')],
      x=f'After Christmas? <a href="#{cid("winter-weeks-at-the-lawrence-hall-of-science-berkeley-ca")}" data-card="">Winter Weeks at the Lawrence Hall of Science</a> runs December 19 to January 3.'),
 dict(k='couple', who='Just the two of us', ti='Revels in Hayward', lede='An evening south of Oakland. We&rsquo;d book the sitter early.',
      stops=[('7:30 pm', 'midwinter-revels-at-douglas-morrisson-theatre-hayward-ca', 'Midwinter Revels', 'At the Douglas Morrisson Theatre; adult tickets $55.'),
             ('After', '', 'Dinner in Hayward or Castro Valley', 'Our pick for after the show.')],
      x=f'Rather ice? <a href="#{cid("skating-on-the-bay-at-the-uss-hornet-alameda-ca")}" data-card="">Skating on the USS Hornet</a> in Alameda opens at noon.'),
]
TR_H = 'Christmas train rides near the East Bay'
TR_P = 'The Tilden steam train is on this page; the Train of Lights runs through Niles Canyon near Fremont, and the Napa Valley Wine Train has a Santa Train.'
TRAINS = trains([TRAIN_ROWS['niles'], TRAIN_ROWS['napa'], TRAIN_ROWS['losgatos']], 'Niles Canyon, the Napa Valley Wine Train and Los Gatos.', ti='Santa trains around the Bay Area')
BREAK_H = 'Things to do in the East Bay with kids December 26 to 30, 2026'
BREAK_P = 'The rink on the USS Hornet, the Tilden train, Chabot and the Lawrence Hall of Science all stay open after Christmas; check the closed days on each card.'
BREAK = auto_break(E)
CALM_P = 'The library storytimes in Alameda and Fremont are short and small, and the Hayward Area Historical Society craft morning is free.'
CALM = auto_calm(E) or [('Small and short', [('holiday-story-times-at-alameda-free-library-ca', 'a short storytime at the library.')])]
NEAR = nb('east-bay')
HIST = dict(h='The story of Christmas in the East Bay',
            lede='The East Bay does Christmas by neighborhood: a stroll in Laurel, a village night in Montclair and Santa on Solano Avenue.',
            steps=[('Tilden', 'The little steam train', 'The Redwood Valley Railway in Tilden Regional Park runs holiday rides on weekends into the new year.'),
                   ('Alameda', 'Ice on a carrier', 'The USS Hornet in Alameda puts a skating rink on its deck for the season.'),
                   ('Science', 'Winter at Chabot and the Lawrence Hall', 'Both hill museums plan winter programs for the school break.'),
                   ('2026', 'This year', 'Richmond plans a free Snow Day on December 21 or 22; the city will confirm which day.')],
            today=[('Tilden steam train', '$5 per ride.'), ('Skating on the USS Hornet', 'through January 11.'),
                   ('Fairy Winterland', 'December weekends.'), ('Selfies with Santa, Jack London Square', 'free.'), ('Laurel Santa Stroll', 'free, December 12.')],
            kid='Kids can take free photos with Santa at the San Leandro fire house on Sunday, December 13.')
HIST_FAQ = [('How much is the Tilden steam train at Christmas?', 'Holiday rides on the Redwood Valley Railway are $5 per ride, on the dates listed on its card through January 1, 2027.'),
            ('Is there ice skating in the East Bay?', 'Yes. Skating on the Bay at the USS Hornet in Alameda runs through January 11, 2027, at $18 for ages 13 and up.'),
            ('Which towns does this guide cover?', 'Oakland, Berkeley, Alameda, San Leandro, Castro Valley, Hayward, Fremont, Newark, Union City, Richmond, San Pablo, Pinole and Hercules. Walnut Creek, Concord and the Tri-Valley have their own guide.'),
            ('What is free at Christmas in the East Bay?', 'Selfies with Santa at Jack London Square, the Laurel Santa Stroll, Santa on Solano, the Montclair Village stroll and Richmond&rsquo;s Snow Day are free.')]
EXTRA_SQL = []
