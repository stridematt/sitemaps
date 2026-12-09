from ev_ca_all import pick
from reg_ca_base import CA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('oc'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): Orange County is searched by event and town: Irvine Park Railroad
# ("irvine christmas train" ~470 impressions and dozens of variants), the Huntington Beach Christmas market (~360, page
# 2), Anaheim's tree lighting (~130), Newport's boat parade and lights. The Irvine Park event pages already rank for the
# train, so this guide leads with the Newport Beach boat parade and the Huntington Harbour lights instead.
R = dict(CA, key='orange-county', lat=33.70, lng=-117.83, path=G.format('orange-county'), name='Orange County',
         short='Orange County', say='Orange County', **{'in': 'in Orange County'},
         h1='Christmas Events in Orange County for Kids, Families and Couples (2026)',
         seo_title='Orange County Christmas Events 2026 for Kids and Families',
         seo_desc='Christmas events in Orange County: the Newport Beach Boat Parade, Huntington Harbour lights, Hikari at Tanaka Farms and The Nutcracker, each checked.',
         towns=['Newport Beach', 'Irvine', 'Costa Mesa', 'Huntington Beach', 'Anaheim', 'Orange', 'Fullerton', 'Dana Point', 'San Juan Capistrano', 'Laguna Beach'],
         picks=['118th-newport-beach-christmas-boat-parade-and-ring-of-lights-ca', 'hikari-festival-of-lights-at-tanaka-farms-irvine-ca',
                'american-ballet-theatre-the-nutcracker-at-segerstrom-center-costa-mesa-ca', 'a-christmas-carol-at-south-coast-repertory-costa-mesa-ca',
                'huntington-harbour-boat-parade-huntington-beach-ca', 'cruise-of-lights-at-huntington-harbour-huntington-beach-ca',
                'merry-and-bright-nights-at-sherman-library-and-gardens-corona-del-mar-ca', 'holiday-festival-at-the-muckenthaler-fullerton-ca',
                'capistrano-lights-at-mission-san-juan-capistrano-ca', 'winter-fantasy-at-sawdust-art-festival-laguna-beach-ca',
                'train-of-lights-at-irvine-park-railroad-orange-ca', 'christmas-at-the-oc-zoo-orange-ca'],
         nb=nb('orange-county'),
         faq_events=['118th-newport-beach-christmas-boat-parade-and-ring-of-lights-ca', 'hikari-festival-of-lights-at-tanaka-farms-irvine-ca',
                     'american-ballet-theatre-the-nutcracker-at-segerstrom-center-costa-mesa-ca', 'huntington-harbour-boat-parade-huntington-beach-ca',
                     'holiday-festival-at-the-muckenthaler-fullerton-ca', 'train-of-lights-at-irvine-park-railroad-orange-ca'])

LEDE = ('Orange County does Christmas on the water. The 118th Newport Beach Christmas Boat Parade sails five nights from December 16, Huntington Harbour has its own parade on December 12 and 13, '
        'and Tanaka Farms in Irvine lights its fields for Hikari. Inland there is The Nutcracker at Segerstrom Center, A Christmas Carol at South Coast Repertory and the Train of Lights at Irvine Park Railroad after Christmas. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', f'A free afternoon at the <a href="/christmas-events/holiday-festival-at-the-muckenthaler-fullerton-ca">Muckenthaler Holiday Festival</a> in Fullerton, then Santa at the Fullerton Train Museum the next Saturday.'),
       ('With the grandparents and cousins', 'Find a spot along the water for the <a href="/christmas-events/118th-newport-beach-christmas-boat-parade-and-ring-of-lights-ca">Newport Beach Boat Parade</a>; it is free to watch from Marina Park.'),
       ('Just the two of us', 'An evening at <a href="/christmas-events/merry-and-bright-nights-at-sherman-library-and-gardens-corona-del-mar-ca">Merry &amp; Bright Nights at Sherman Gardens</a> in Corona del Mar, then dinner nearby.')]
HOW_H = 'How we&rsquo;d plan an Orange County Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. Orange County is big, so pick a town first: the coast (Newport, Huntington, Laguna, Dana Point) or inland (Irvine, Anaheim, Orange, Fullerton).',
       '<strong>Open an event</strong>. Tap an event for its times, prices, ages and map, plus our note for parents and a calendar button.',
       '<strong>Watch the boat parades from the shore.</strong> Newport&rsquo;s parade is free to watch from Marina Park, and the Huntington Harbour parade runs Saturday and Sunday, December 12 and 13.']
BIG_P = 'The twelve we would build an Orange County December around, from the harbors to the hills. Each date matches the organizer&rsquo;s site; tap a card for prices and our note.'
FOUND_WHERE = 'in Newport Beach, Irvine, Costa Mesa, Huntington Beach, Anaheim, Orange, Fullerton, Dana Point and San Juan Capistrano'
DAYS_H = 'Our perfect Christmas day in Orange County, three ways'
DAYS_P = 'Two Saturdays and a weeknight: Fullerton and Orange with our kids, the Newport harbor with the whole family, and Corona del Mar for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='The zoo, then the harbor parade', lede='Saturday, December 12, Orange and Huntington Beach.',
      stops=[('10 am', 'christmas-at-the-oc-zoo-orange-ca', 'Christmas at the OC Zoo', '$2 a person; ages 2 and under free.'),
             ('6 pm', 'huntington-harbour-boat-parade-huntington-beach-ca', 'Huntington Harbour Boat Parade', 'Lit boats through the harbour on Saturday and Sunday.')],
      x=f'Rather stay inland? The <a href="#{cid("holiday-lights-at-heritage-hill-historical-park-lake-forest-ca")}" data-card="">Heritage Hill lights</a> in Lake Forest are free, December 11 to 13.'),
 dict(k='family', who='With the whole family', ti='Santa at the train museum, then the boat parade', lede='Saturday, December 19, Fullerton and Newport Beach.',
      stops=[('9 am', 'santa-claus-at-the-fullerton-train-museum-ca', 'Santa at the Fullerton Train Museum', 'Free, 9 am to noon.'),
             ('6:30 pm', '118th-newport-beach-christmas-boat-parade-and-ring-of-lights-ca', 'Newport Beach Christmas Boat Parade', 'Free to watch from Marina Park; it starts about 6:30.')],
      x=f'Short on time? <a href="#{cid("country-christmas-in-san-juan-capistrano-ca")}" data-card="">Country Christmas</a> in San Juan Capistrano is free that evening, 4 to 9.'),
 dict(k='couple', who='Just the two of us', ti='Gardens by night and a show', lede='Any evening through December 22. We&rsquo;d book the sitter early.',
      stops=[('Evening', 'merry-and-bright-nights-at-sherman-library-and-gardens-corona-del-mar-ca', 'Merry &amp; Bright Nights at Sherman Gardens', 'Timed entry; tickets $45 to $65.'),
             ('Later', 'a-christmas-carol-at-south-coast-repertory-costa-mesa-ca', 'A Christmas Carol at South Coast Repertory', 'In Costa Mesa through December 27.')],
      x=f'Rather ballet? <a href="#{cid("american-ballet-theatre-the-nutcracker-at-segerstrom-center-costa-mesa-ca")}" data-card="">The Nutcracker at Segerstrom Center</a> runs to December 24.'),
]
TR_H = 'Christmas train rides near Orange County'
TR_P = 'Irvine Park Railroad in Orange runs its Train of Lights after Christmas; the Christmas Train itself was sold out when we checked. The Polar Express in Perris is an hour inland.'
TRAINS = trains([TRAIN_ROWS['irvine'], TRAIN_ROWS['perris'], TRAIN_ROWS['travel']], 'Irvine Park Railroad in Orange, The Polar Express in Perris and the North Pole Railway in Los Angeles.')
BREAK_H = 'Things to do in Orange County with kids December 26 to 30, 2026'
BREAK_P = 'Most of the shows end by Christmas Eve, but the lights carry on into the week after.'
BREAK = auto_break(E)
CALM_P = 'A few hosts plan quieter visits: the La Habra breakfast has a sensory friendly session at 8 am, and the OC Autism breakfast in Garden Grove is free with an RSVP.'
CALM = auto_calm(E)
NEAR = nb('orange-county')
HIST = dict(h='The story of Christmas in Orange County',
            lede='The Newport Beach boat parade is in its 118th year, and the harbors and missions still set the season&rsquo;s tone.',
            steps=[('118 years', 'The Newport Beach Christmas Boat Parade', 'The parade and its Ring of Lights sail Newport Harbor five nights each December.'),
                   ('Mission days', 'Capistrano Lights', 'Mission San Juan Capistrano lights its grounds for the season.'),
                   ('Tradition', 'Christmas at Irvine Park Railroad', 'The park&rsquo;s railroad runs a Christmas Train and, after Christmas, the Train of Lights.'),
                   ('2026', 'This year', 'Hikari at Tanaka Farms lights the Irvine farm fields from late November to December 27.')],
            today=[('Newport Beach Christmas Boat Parade', 'free to watch, December 16 to 20.'), ('Hikari at Tanaka Farms', 'a festival of lights in Irvine.'),
                   ('The Nutcracker at Segerstrom Center', 'American Ballet Theatre through December 24.'), ('Huntington Harbour Boat Parade', 'December 12 and 13.'),
                   ('Train of Lights at Irvine Park Railroad', 'December 26 to 30.')],
            kid='At the Fullerton Train Museum, Santa waits by the trains on Saturday morning, December 19.')
HIST_FAQ = [('When is the Newport Beach Christmas Boat Parade in 2026?', 'Wednesday, December 16 to Sunday, December 20, 2026, starting about 6:30 pm each night. It is free to watch from Marina Park and other public viewing spots around the harbor.'),
            ('Is the Irvine Park Railroad Christmas Train sold out?', 'When we checked on December 9, the railroad said Christmas Train tickets were sold out. The Train of Lights runs December 26 to 30, 5 to 9 pm, with tickets from $11 to $17 depending on the hour.'),
            ('Which towns does this guide cover?', 'Every town in Orange County, from Fullerton and Anaheim to Irvine, Newport Beach, Huntington Beach, Laguna Beach, Dana Point and San Juan Capistrano. Long Beach and Los Angeles have their own guides.'),
            ('What is free at Christmas in Orange County?', 'The Newport and Huntington Harbour boat parades are free to watch, and the Muckenthaler Holiday Festival in Fullerton, the Heritage Hill lights in Lake Forest and Santa at the Fullerton Train Museum are free.')]
EXTRA_SQL = []
