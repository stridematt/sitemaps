from ev_ca_all import pick
from reg_ca_base import CA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('lb'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): "long beach tree lighting 2026" (~730 impressions, past), Torrance's
# Santa Takes Flight (~120, past), the Long Beach and Belmont Shore parades (past), Redondo's boat parade. What is still
# ahead: the Queen Mary, the Long Beach Nutcracker and Christmas Carol, the South Bay Santa stroll and pier concert.
R = dict(CA, key='long-beach', lat=33.85, lng=-118.20, path=G.format('long-beach'), name='Long Beach and the South Bay',
         short='Long Beach', say='Long Beach and the South Bay', **{'in': 'in Long Beach and the South Bay'},
         h1='Christmas Events in Long Beach and the South Bay for Kids, Families and Couples (2026)',
         seo_title='Long Beach Christmas Events 2026: South Bay Kids Activities',
         seo_desc='Christmas events in Long Beach and the South Bay: the Queen Mary gingerbread workshop, the Hermosa Santa Stroll, pier concerts and Nutcrackers, each checked.',
         towns=['Long Beach', 'Hermosa Beach', 'Redondo Beach', 'Manhattan Beach', 'Lakewood', 'Lomita', 'Rancho Palos Verdes', 'San Pedro', 'Gardena'],
         picks=['gingerbread-house-holiday-workshop-at-the-queen-mary-long-beach-ca', 'california-great-santa-stroll-hermosa-beach-ca', 'holiday-concert-on-the-redondo-pier-redondo-beach-ca',
                'manhattan-beach-holiday-fireworks-ca', 'the-nutcracker-long-beach-ballet-ca', 'a-christmas-carol-long-beach-ca', 'the-nutcracker-by-san-pedro-city-ballet-ca',
                'meet-santa-at-the-bembridge-house-long-beach-ca', 'santa-claus-park-visits-lakewood-ca', 'amadeus-christmas-candlelight-concert-rancho-palos-verdes-ca'],
         nb=nb('long-beach'),
         faq_events=['gingerbread-house-holiday-workshop-at-the-queen-mary-long-beach-ca', 'california-great-santa-stroll-hermosa-beach-ca', 'holiday-concert-on-the-redondo-pier-redondo-beach-ca',
                     'manhattan-beach-holiday-fireworks-ca', 'the-nutcracker-long-beach-ballet-ca', 'meet-santa-at-the-bembridge-house-long-beach-ca'])

LEDE = ('Long Beach and the South Bay keep Christmas on the beach towns&rsquo; piers and boardwalks. Hermosa Beach has a free Santa Stroll on Saturday morning, December 12, Redondo has a free concert on its pier that afternoon, '
        'and Manhattan Beach sets off holiday fireworks on Sunday, December 13. In Long Beach the Queen Mary runs a gingerbread house workshop, and there are two Nutcrackers and A Christmas Carol on stage. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A morning at the free <a href="/christmas-events/california-great-santa-stroll-hermosa-beach-ca">Santa Stroll in Hermosa Beach</a>, then the pier concert in Redondo.'),
       ('With the grandparents and cousins', 'Gingerbread houses on board at the <a href="/christmas-events/gingerbread-house-holiday-workshop-at-the-queen-mary-long-beach-ca">Queen Mary workshop</a>, December 19 and 20.'),
       ('Just the two of us', 'An evening at <a href="/christmas-events/a-christmas-carol-long-beach-ca">A Christmas Carol in Long Beach</a>, then dinner downtown.')]
HOW_H = 'How we&rsquo;d plan a Long Beach and South Bay Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. Pick a town: Long Beach and Lakewood, or the beach cities from Manhattan Beach down to Palos Verdes and San Pedro.',
       '<strong>Open an event</strong>. Tap an event for its times, prices, ages and map, plus our note for parents and a calendar button.',
       '<strong>Make December 12 a beach day.</strong> The Hermosa Santa Stroll is at 9 am and the Redondo pier concert runs 1 to 4, both free.']
BIG_P = 'The ten we would build a South Bay December around, from Long Beach to the beach cities. Each date matches the organizer&rsquo;s site; tap a card for prices and our note.'
FOUND_WHERE = 'in Long Beach, Lakewood, Hermosa Beach, Redondo Beach, Manhattan Beach, Lomita, Rancho Palos Verdes and San Pedro'
DAYS_H = 'Our perfect Christmas day in Long Beach and the South Bay, three ways'
DAYS_P = 'Two weekend days and a weeknight: the beach cities with our kids, the Queen Mary with the whole family, and the theater for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa on the Strand, music on the pier', lede='Saturday, December 12, Hermosa Beach and Redondo Beach.',
      stops=[('9 am', 'california-great-santa-stroll-hermosa-beach-ca', 'California Great Santa Stroll', 'Free, in Hermosa Beach.'),
             ('1 pm', 'holiday-concert-on-the-redondo-pier-redondo-beach-ca', 'Holiday Concert on the Redondo Pier', 'Free, 1 to 4 pm.')],
      x=f'Staying in Long Beach? <a href="#{cid("santa-claus-park-visits-lakewood-ca")}" data-card="">Santa visits Lakewood&rsquo;s parks</a> free on December 19.'),
 dict(k='family', who='With the whole family', ti='Gingerbread on the Queen Mary', lede='Saturday, December 19, Long Beach.',
      stops=[('1 pm', 'gingerbread-house-holiday-workshop-at-the-queen-mary-long-beach-ca', 'Gingerbread House Workshop at the Queen Mary', 'Hourly afternoon sessions; tickets from $36.98.'),
             ('Evening', 'the-nutcracker-long-beach-ballet-ca', 'The Nutcracker, Long Beach Ballet', 'On stage December 12 to 20.')],
      x=f'Rather fireworks? <a href="#{cid("manhattan-beach-holiday-fireworks-ca")}" data-card="">Manhattan Beach&rsquo;s holiday fireworks</a> are on Sunday, December 13.'),
 dict(k='couple', who='Just the two of us', ti='A Christmas Carol and dinner downtown', lede='An evening in Long Beach. We&rsquo;d book the sitter early.',
      stops=[('8 pm', 'a-christmas-carol-long-beach-ca', 'A Christmas Carol', 'At the Playhouse; no one under 5 is admitted.'),
             ('After', '', 'Dinner in Long Beach', 'Our pick for after the show.')],
      x=f'Rather candlelight? The <a href="#{cid("amadeus-christmas-candlelight-concert-rancho-palos-verdes-ca")}" data-card="">Amadeus Candlelight Concert</a> in Rancho Palos Verdes is on December 19.'),
]
TR_H = 'Christmas train rides near Long Beach'
TR_P = 'Paramount&rsquo;s free Santa Train rolls through town December 7 to 10 from 3 pm, and the North Pole Railway at Travel Town in Los Angeles is a short drive north.'
TRAINS = trains([TRAIN_ROWS['travel'], TRAIN_ROWS['lights'], TRAIN_ROWS['irvine']], 'Travel Town and the Holiday Lights Train in Los Angeles, and Irvine Park Railroad in Orange.')
BREAK_H = 'Things to do in Long Beach and the South Bay with kids December 26 to 30, 2026'
BREAK_P = 'Almost everything here ends by Christmas; the Los Angeles and Orange County guides have more for the week after.'
BREAK = auto_break(E)
CALM_P = 'The Lomita workshops are small classes, and the Bembridge House Santa visits are two quiet evenings.'
CALM = auto_calm(E) or [('Small and short', [('meet-santa-at-the-bembridge-house-long-beach-ca', 'Santa in a historic house, December 14 and 16.')])]
NEAR = nb('long-beach')
HIST = dict(h='The story of Christmas in Long Beach and the South Bay',
            lede='The South Bay&rsquo;s Christmas happens by the water: a stroll on the Strand, music on the pier and fireworks at the Manhattan Beach Pier.',
            steps=[('The Queen Mary', 'Christmas on board', 'The old liner docked in Long Beach hosts a gingerbread house workshop on December 19 and 20.'),
                   ('Beach cities', 'The Santa Stroll', 'The California Great Santa Stroll is a free Saturday morning walk in Hermosa Beach each December.'),
                   ('Stage', 'Two Nutcrackers', 'Long Beach Ballet and San Pedro City Ballet both dance The Nutcracker this December.'),
                   ('2026', 'This year', 'Manhattan Beach sets off holiday fireworks on Sunday, December 13.')],
            today=[('Queen Mary Gingerbread Workshop', 'December 19 and 20.'), ('California Great Santa Stroll', 'free, December 12.'),
                   ('Redondo Pier concert', 'free, December 12.'), ('Manhattan Beach fireworks', 'December 13.'), ('The Nutcracker, Long Beach Ballet', 'December 12 to 20.')],
            kid='In Lomita, kids can drop a letter for Santa in the mailbox at City Hall through December 17 and get a reply.')
HIST_FAQ = [('When is the Queen Mary gingerbread workshop in 2026?', 'Saturday, December 19 and Sunday, December 20, 2026, with hourly afternoon sessions from 1 pm. Tickets start at $36.98 on the Queen Mary&rsquo;s booking calendar.'),
            ('Is the Hermosa Beach Santa Stroll free?', 'Yes. The California Great Santa Stroll is free and starts at 9 am on Saturday, December 12, 2026.'),
            ('Which towns does this guide cover?', 'Long Beach, Lakewood, Paramount, Norwalk, Pico Rivera, La Mirada, Gardena, Carson, Lomita, Rancho Palos Verdes and the beach cities. Los Angeles and Orange County have their own guides.'),
            ('What is free at Christmas in the South Bay?', 'The Hermosa Santa Stroll, the Redondo pier concert, Santa&rsquo;s park visits in Lakewood and Holidays at Hargitt in Norwalk are free.')]
EXTRA_SQL = []
