from ev_ca_all import pick
from reg_ca_base import CA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('mb'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the Salinas Parade of Lights (~1,400 impressions, position 4 to 5, past),
# "ice skating monterey" (~230), Pacific Grove tree lighting (past), "christmas train santa cruz" and "polar express
# santa cruz" (the ride pages). The guide leads with Winter Wonderfest and the Monterey rink; the weekend page with the wharves.
R = dict(CA, key='monterey-bay', lat=36.75, lng=-121.85, path=G.format('monterey-bay'), name='Monterey Bay and Santa Cruz',
         short='Monterey', say='Monterey Bay and Santa Cruz', **{'in': 'around Monterey Bay and Santa Cruz'},
         h1='Christmas Events in Monterey, Santa Cruz and Carmel for Kids, Families and Couples (2026)',
         seo_title='Monterey Christmas Events 2026: Santa Cruz and Carmel Kids Activities',
         seo_desc='Christmas events around Monterey Bay: Winter Wonderfest, ice skating by the bay, Christmas in the Adobes, Candy Cane Lane and toy trains in Santa Cruz, each checked.',
         towns=['Monterey', 'Pacific Grove', 'Carmel-by-the-Sea', 'Pebble Beach', 'Seaside', 'Salinas', 'Santa Cruz', 'Aptos', 'Watsonville', 'Gilroy', 'Morgan Hill', 'Hollister'],
         picks=['winter-wonderfest-monterey-ca', 'ice-skating-by-the-bay-monterey-ca', '42nd-annual-christmas-in-the-adobes-monterey-ca', '10th-annual-christmas-on-the-wharf-monterey-ca',
                'candy-cane-lane-pacific-grove-ca', 'the-nutcracker-by-monterey-peninsula-ballet-theatre-carmel-by-the-sea-ca', 'toy-trains-at-the-santa-cruz-museum-of-art-and-history-ca',
                'winter-on-the-wharf-santa-cruz-ca', 'sparkys-holiday-lights-watsonville-ca', 'first-night-monterey-ca'],
         nb=nb('monterey-bay'),
         faq_events=['winter-wonderfest-monterey-ca', 'ice-skating-by-the-bay-monterey-ca', '42nd-annual-christmas-in-the-adobes-monterey-ca',
                     'candy-cane-lane-pacific-grove-ca', 'toy-trains-at-the-santa-cruz-museum-of-art-and-history-ca', 'first-night-monterey-ca'])

LEDE = ('Around Monterey Bay, Christmas is lights by the water and old adobes by candlelight. Winter Wonderfest runs on select nights through December 27, '
        'the rink by the bay is open daily into January, and Christmas in the Adobes opens Monterey&rsquo;s historic houses on December 11 and 12. '
        'Pacific Grove has Candy Cane Lane every night through December 31, Santa Cruz brings toy trains to its art and history museum for free, '
        'and Monterey ends the year with First Night. Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A skate at <a href="/christmas-events/ice-skating-by-the-bay-monterey-ca">Ice Skating by the Bay</a>, then the free Christmas on the Wharf.'),
       ('With the grandparents and cousins', 'The free <a href="/christmas-events/toy-trains-at-the-santa-cruz-museum-of-art-and-history-ca">toy trains at the Santa Cruz museum</a>, December 17 to 28.'),
       ('Just the two of us', 'An evening at <a href="/christmas-events/42nd-annual-christmas-in-the-adobes-monterey-ca">Christmas in the Adobes</a>, December 11 and 12.')]
HOW_H = 'How we&rsquo;d plan a Monterey Bay Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. Pick a town: Monterey, Pacific Grove and Carmel, Seaside and Salinas, Santa Cruz and Aptos, or Watsonville, Gilroy and Morgan Hill.',
       '<strong>Open an event</strong>. Tap an event for its times, prices, ages and map, plus our note for parents and a calendar button.',
       '<strong>Make Saturday, December 12 a wharf day.</strong> Santa Cruz has Winter on the Wharf from 2 to 5 pm, free, and Monterey&rsquo;s wharf lights up from 5 pm.']
BIG_P = 'The ten we would build a Monterey Bay December around, from Santa Cruz to Carmel. Each date matches the organizer&rsquo;s site; tap a card for prices and our note.'
FOUND_WHERE = 'in Monterey, Pacific Grove, Carmel, Pebble Beach, Seaside, Salinas, Santa Cruz, Aptos, Watsonville, Gilroy, Morgan Hill and Hollister'
DAYS_H = 'Our perfect Christmas day around Monterey Bay, three ways'
DAYS_P = 'Two weekend days and a weeknight: the wharves with our kids, Monterey with the whole family, and the adobes for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Two wharves in one day', lede='Saturday, December 12, Santa Cruz and Monterey.',
      stops=[('2 pm', 'winter-on-the-wharf-santa-cruz-ca', 'Winter on the Wharf, Santa Cruz', 'Free, 2 to 5 pm.'),
             ('5 pm', '10th-annual-christmas-on-the-wharf-monterey-ca', 'Christmas on the Wharf, Monterey', 'Free.')],
      x=f'Starting early? <a href="#{cid("breakfast-with-santa-at-asilomar-pacific-grove-ca")}" data-card="">Breakfast with Santa at Asilomar</a> is 7:30 to 9 am.'),
 dict(k='family', who='With the whole family', ti='A rink by the bay, then Wonderfest', lede='A December weekend in Monterey.',
      stops=[('11 am', 'ice-skating-by-the-bay-monterey-ca', 'Ice Skating by the Bay', 'Adults $20, children 12 and under $18, skate rental $5.'),
             ('5 pm', 'winter-wonderfest-monterey-ca', 'Winter Wonderfest', 'Select nights, 5 to 9 pm; children 5 and under free.')],
      x=f'After dark in Pacific Grove? <a href="#{cid("candy-cane-lane-pacific-grove-ca")}" data-card="">Candy Cane Lane</a> is lit 5 to 10 pm.'),
 dict(k='couple', who='Just the two of us', ti='Christmas in the Adobes', lede='Friday, December 11, Monterey. We&rsquo;d book the sitter early.',
      stops=[('5 pm', '42nd-annual-christmas-in-the-adobes-monterey-ca', 'Christmas in the Adobes', 'Adult single night $30.'),
             ('After', '', 'Dinner in Old Monterey', 'Our pick for after the walk.')],
      x=f'Rather ballet? <a href="#{cid("the-nutcracker-by-monterey-peninsula-ballet-theatre-carmel-by-the-sea-ca")}" data-card="">The Nutcracker</a> is on stage December 11 to 13.'),
]
TR_H = 'Christmas train rides near Monterey Bay'
TR_P = 'Santa Cruz has a Holiday Lights Train, and the Holiday Train in Los Gatos is over the hill. Each ride page has its dates and prices.'
TRAINS = trains([TRAIN_ROWS['santacruz'], TRAIN_ROWS['losgatos'], TRAIN_ROWS['niles']], 'Santa Cruz, Los Gatos and Niles Canyon.', ti='Santa trains near the bay')
BREAK_H = 'Things to do around Monterey Bay with kids December 26 to 30, 2026'
BREAK_P = 'The Monterey rink, Candy Cane Lane and the Santa Cruz toy trains stay on after Christmas, and First Night Monterey closes the year on December 31.'
BREAK = auto_break(E)
CALM_P = 'The Watsonville library craft hour is free and small, and Candy Cane Lane is a quiet walk on a weeknight.'
CALM = auto_calm(E) or [('Small and short', [('homemade-holiday-make-the-night-bright-at-watsonville-library-ca', 'a free library craft hour.')])]
NEAR = nb('monterey-bay')
HIST = dict(h='The story of Christmas around Monterey Bay',
            lede='Monterey was California&rsquo;s first capital, and its Christmas leans on that: the adobes open their doors, and the wharf lights up.',
            steps=[('Monterey', 'Christmas in the Adobes', 'The historic adobes open by candlelight for two evenings; 2026 is the 42nd year.'),
                   ('The wharf', 'Christmas on the Wharf', 'Monterey&rsquo;s wharf celebration is in its 10th year.'),
                   ('Pacific Grove', 'Candy Cane Lane', 'A lit lane every night from December 5 to December 31.'),
                   ('2026', 'This year', 'Santa Cruz brings toy trains to its Museum of Art and History, free, December 17 to 28.')],
            today=[('Winter Wonderfest', 'select nights through December 27.'), ('Ice Skating by the Bay', 'into January.'),
                   ('Christmas in the Adobes', 'December 11 and 12.'), ('Candy Cane Lane', 'nightly through December 31.'), ('First Night Monterey', 'December 31.')],
            kid='Kids can see the Santa Cruz museum&rsquo;s toy trains for free from noon to 8 pm on the first days.')
HIST_FAQ = [('When is Winter Wonderfest in Monterey in 2026?', 'On select nights from November 21 to December 27, 2026, 5 to 9 pm. Advance tickets are $27.50 for adults (13 and up) and $11 for children 6 to 12; children 5 and under are free.'),
            ('Is there ice skating in Monterey?', 'Yes. Ice Skating by the Bay runs November 26, 2026, to January 3, 2027, 11 am to 10 pm. Adults $20, children 12 and under $18, skate rental $5.'),
            ('Which towns does this guide cover?', 'Monterey, Pacific Grove, Carmel-by-the-Sea, Pebble Beach, Seaside, Salinas, Santa Cruz, Aptos, Watsonville, Gilroy, Morgan Hill and Hollister. San Jose has its own guide.'),
            ('What is free at Christmas around Monterey Bay?', 'Christmas on the Wharf in Monterey, Winter on the Wharf in Santa Cruz, the toy trains at the Santa Cruz museum, Old Town Monterey Navidad and Christmas in Closter Park in Salinas are free.')]
EXTRA_SQL = []
