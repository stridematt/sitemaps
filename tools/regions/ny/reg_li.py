from ev_ny_all import pick
from reg_ny_base import NY, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('long-island'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): Long Island searches are led by "polar express long island" (502, 404 for the 2026
# form, 269 for "train ride"); the Calverton ride page wins them (514 impressions, 17 clicks, position 6.1), so the trolley ride is
# not a card here and the guide links the ride page. Then Jones Beach's light show ("jones beach light show" 232, "magic of lights
# jones beach" 182 and a dozen forms; its event page 3,746 impressions, 15 clicks, position 8.6), LuminoCity in East Meadow (its page
# 1,168, 19 clicks, 7.5), the past Port Jefferson Dickens Festival and Freeport boat parade, and the Lindenhurst town page (634).
# The guide leads with Magic of Lights at Jones Beach (its page sits past 8); the weekend page with the Nassau Coliseum drive-through.
# LuminoCity and the Polar Express stay out of the description (guideSkip).
R = dict(NY, key='long-island', lat=40.78, lng=-73.25, path=G.format('long-island'), name='Long Island',
         short='Long Island', say='Long Island', **{'in': 'on Long Island'},
         h1='Christmas Events in Nassau and Suffolk on Long Island for Kids, Families and Couples (2026)',
         seo_title='Long Island Christmas Events 2026: Jones Beach Lights and More',
         seo_desc='Christmas events on Long Island: Magic of Lights at Jones Beach, the Nassau Coliseum light show, Old Bethpage by candlelight and Port Jefferson, checked with hosts.',
         towns=['Wantagh', 'Uniondale', 'East Meadow', 'Old Bethpage', 'Old Westbury', 'Westbury', 'Mineola', 'Garden City', 'Hempstead', 'Long Beach', 'Deer Park', 'Port Jefferson', 'Calverton', 'Riverhead', 'Greenport', 'East Islip', 'West Islip'],
         picks=['magic-of-lights-drive-thru-holiday-lights-at-jones-beach-wantagh-ny', 'nassau-county-holiday-light-show-at-nassau-coliseum-uniondale-ny',
                'candlelight-evenings-at-old-bethpage-village-restoration-ny', 'christmas-at-westbury-house-at-old-westbury-gardens-ny',
                'christmasland-indoor-christmas-experience-at-tanger-outlets-deer-park-ny', 'riverhead-holiday-light-show-in-calverton-ny',
                'a-christmas-carol-at-theatre-three-port-jefferson-ny', 'port-jefferson-festival-of-trees-at-the-village-center-ny',
                'the-pigeon-gets-a-big-time-holiday-extravaganza-at-long-island-garden-city-ny', 'pictures-with-santa-and-animated-christmas-story-at-hicks-nurseries-westbury-ny',
                'mineola-village-holiday-festival-at-memorial-park-ny', 'lirr-holiday-lights-train-mineola-ny'],
         nb=nb('long-island'),
         faq_events=['magic-of-lights-drive-thru-holiday-lights-at-jones-beach-wantagh-ny', 'nassau-county-holiday-light-show-at-nassau-coliseum-uniondale-ny',
                     'candlelight-evenings-at-old-bethpage-village-restoration-ny', 'christmas-at-westbury-house-at-old-westbury-gardens-ny',
                     'christmasland-indoor-christmas-experience-at-tanger-outlets-deer-park-ny', 'pictures-with-santa-and-animated-christmas-story-at-hicks-nurseries-westbury-ny'])

LEDE = ('Christmas on Long Island happens a lot from the car. Magic of Lights runs its drive-through along Jones Beach every night to January 3, '
        'Nassau Coliseum has a new mile of animated lights in Uniondale, and Riverhead&rsquo;s show plays out in Calverton. '
        'Off the road, Old Bethpage lights its village by lantern for Candlelight Evenings, Old Westbury Gardens opens a decorated Westbury House on December weekends, and Port Jefferson fills its Village Center with trees. '
        'Every card here was matched to its organizer&rsquo;s page, and anything already over came off.')
WHO = [('With our kids', 'The <a href="/christmas-events/nassau-county-holiday-light-show-at-nassau-coliseum-uniondale-ny">Nassau County Holiday Light Show</a>: a mile of animated lights, about 20 to 25 minutes from the car.'),
       ('With the grandparents and cousins', '<a href="/christmas-events/candlelight-evenings-at-old-bethpage-village-restoration-ny">Candlelight Evenings at Old Bethpage</a>, with Victorian carolers in the lantern light.'),
       ('Just the two of us', '<a href="/christmas-events/christmas-at-westbury-house-at-old-westbury-gardens-ny">Christmas at Westbury House</a> on a weekend morning, then lunch on the North Shore.')]
HOW_H = 'How we&rsquo;d plan Long Island at Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Nassau runs from Long Beach and Wantagh up to Old Westbury; Suffolk stretches from Deer Park and the Islips out to Port Jefferson, Riverhead and Greenport.',
       '<strong>Open a card</strong> for its hours, prices, ages, a map, our note for parents and an add-to-calendar button.',
       '<strong>Book the drive-throughs by night.</strong> Jones Beach, the Coliseum and Riverhead price by the car, and weeknights cost less at Jones Beach.']
BIG_P = 'Twelve we would build a Long Island December around, from the Jones Beach causeway to the North Fork. Each date matches its host; open a card for prices and our note.'
FOUND_WHERE = 'in Wantagh, Uniondale, Old Bethpage, Old Westbury, Mineola, Deer Park, Port Jefferson and Riverhead'
DAYS_H = 'Our perfect Christmas day on Long Island, three ways'
DAYS_P = 'A Saturday in Nassau with our kids, a Sunday of brunch and beach lights with the whole family, and a Friday in Port Jefferson for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A village festival, then lights from the car', lede='Saturday, December 12, Mineola and Uniondale.',
      stops=[('3 pm', 'mineola-village-holiday-festival-at-memorial-park-ny', 'Mineola Village Holiday Festival', 'Free in Memorial Park, 3 to 8 pm.'),
             ('After dark', 'nassau-county-holiday-light-show-at-nassau-coliseum-uniondale-ny', 'Nassau County Holiday Light Show', 'From $35 a carload; about 20 to 25 minutes to drive.')],
      x=f'Closer to the North Shore? <a href="#{cid("holiday-tales-at-sands-point-preserve-ny")}" data-card="">Holiday Tales at Sands Point Preserve</a> starts at 1 pm.'),
 dict(k='family', who='With the whole family', ti='Brunch with Santa, then Jones Beach', lede='Sunday, December 13, Wantagh.',
      stops=[('11 am', 'brunch-with-santa-wantagh-ny', 'Brunch with Santa', 'At Mulcahy&rsquo;s; $55 adults, $30 children 12 and under.'),
             ('5 pm', 'magic-of-lights-drive-thru-holiday-lights-at-jones-beach-wantagh-ny', 'Magic of Lights at Jones Beach', 'Priced by the car; open 5 to 10 pm on Sundays.')],
      x=f'Out east? The <a href="#{cid("santa-brunch-at-long-island-aquarium-riverhead-ny")}" data-card="">Santa Brunch at Long Island Aquarium</a> still had its 2 pm seating when we checked.'),
 dict(k='couple', who='Just the two of us', ti='Kids Night Out, then the trees', lede='Friday, December 18, Port Jefferson.',
      stops=[('6 pm', 'kids-night-out-at-the-port-jefferson-village-center-ny', 'Kids Night Out', 'Winter crafts and pizza for ages 5 to 10, 6 to 8 pm.'),
             ('6:15 pm', 'port-jefferson-festival-of-trees-at-the-village-center-ny', 'Port Jefferson Festival of Trees', 'In the same Village Center, open to 8 pm.')],
      x=f'A different night? <a href="#{cid("candlelight-evenings-at-old-bethpage-village-restoration-ny")}" data-card="">Candlelight Evenings at Old Bethpage</a> opens that night, 5 to 9:30 pm.'),
]
TR_H = 'Christmas train rides on Long Island'
TR_P = 'The Polar Express leaves Calverton with the North Fork Trolley Company, and its ride page has the dates. The LIRR&rsquo;s Holiday Lights Train is a card here: it runs on the electric branches to January 3.'
TRAINS = trains([TRAIN_ROWS['calverton'], TRAIN_ROWS['nostalgia']], 'Calverton and the city subway.', 'Christmas trains near Long Island')
BREAK_H = 'Things to do on Long Island with kids December 26 to 30, 2026'
BREAK_P = 'Old Bethpage reopens its Candlelight Evenings on December 26 and 27, the Long Island Children&rsquo;s Museum runs its Pigeon show to December 30, and Freeport opens its rink and pool for school break.'
BREAK = auto_break(E)
CALM_P = 'Plenty is small: library gingerbread and STEM hours in Wantagh, a Grinch afternoon in Mineola and a craft hour at Greenport&rsquo;s Little Red Schoolhouse.'
CALM = auto_calm(E)
NEAR = nb('long-island')
HIST = dict(h='The story of Christmas on Long Island',
            lede='Long Island&rsquo;s December runs from a restored village and a Gold Coast mansion to drive-through lights by the ocean.',
            steps=[('Village', 'Old Bethpage', 'The restored village holds Candlelight Evenings, with Victorian carolers and lantern light.'),
                   ('Mansion', 'Old Westbury Gardens', 'Westbury House opens decorated for Christmas on three December weekends.'),
                   ('Shore', 'Jones Beach', 'Magic of Lights turns the state park into a drive-through show to January 3.'),
                   ('2026', 'This year', 'The Nassau County Holiday Light Show is new at Nassau Coliseum, a mile of animated scenes.')],
            today=[('Magic of Lights', 'Jones Beach, nightly to January 3.'), ('Nassau County Holiday Light Show', 'Uniondale, select nights to December 31.'),
                   ('Candlelight Evenings', 'Old Bethpage, December 18 to 27.'), ('ChristmasLand', 'Deer Park, to December 27.'),
                   ('Festival of Trees', 'Port Jefferson, to January 2.')],
            kid='The Long Island Rail Road sends a train covered in colored lights along its electric branches every December, so you can wave at it from a station platform.')
HIST_FAQ = [('When is Magic of Lights at Jones Beach in 2026?', 'Nightly to January 3, 2027: 5 to 10 pm Sunday to Thursday and 5 to 11 pm Friday and Saturday. From December, a car is $35.99 online Monday to Thursday or $40.99 any day.'),
            ('When are Candlelight Evenings at Old Bethpage Village?', 'December 18 to 23 and December 26 and 27, 2026, 5 to 9:30 pm, last entry 8:15 pm. Adult tickets are $20 on the Friends of Old Bethpage Village Restoration page.'),
            ('Which towns does this guide cover?', 'Nassau and Suffolk: Wantagh, Uniondale, East Meadow, Hempstead, Mineola, Garden City, the Westburys, Long Beach, Deer Park, the Islips, Port Jefferson, Riverhead and Greenport.'),
            ('What is free at Christmas on Long Island?', 'Santa photos and the animated Christmas story at Hicks Nurseries, the Mineola Village Holiday Festival, the Long Beach holiday house map and Hempstead&rsquo;s Winter Wonderland are free.')]
EXTRA_SQL = []
