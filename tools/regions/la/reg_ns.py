from ev_la_all import pick
from reg_la_base import LA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('ns'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Northshore is searched by town and by its parades. Town pages: Slidell 54
# impressions, Hammond 0 on the town page but its parade page 345 (9 clicks at 5.1; past), Mandeville's weekend page 21
# ("mandeville christmas parade 2026" 7 at 3.1), Covington's weekend page a few. Event pages that already win their searches
# keep them (guideSkip): Christmas Under the Stars in Slidell (91, 9 clicks at 6.5) and the Krewe of Kringle golf cart parade
# (29, 2 clicks at 5.9). The title names Slidell (the town with the most events and the most searched town page); the guide
# leads with A Christmas Story at Slidell Little Theatre, the weekend page with Old Mandeville's Christmas Past Festival (Madisonville's boat parade moved to December 19).
R = dict(LA, key='northshore', lat=30.40, lng=-89.95, path=G.format('northshore'), name='Slidell, Mandeville and the Northshore',
         short='Northshore', say='Slidell, Mandeville and the Northshore', **{'in': 'in Slidell, Mandeville and the Northshore'},
         h1='Christmas Events in Slidell, Mandeville and the Northshore for Kids, Families and Couples (2026)',
         seo_title='Slidell and Mandeville Christmas Events 2026: Parades, Lights, Santa',
         seo_desc='Christmas events in Slidell, Mandeville, Covington and Madisonville: Christmas Past in Old Mandeville, the Twinkle on the Tchefuncte boat parade and free Santa nights.',
         towns=['Slidell', 'Mandeville', 'Covington', 'Madisonville', 'Bogalusa'],
         picks=['christmas-under-the-stars-slidell-la', 'merry-madisonville-twinkle-on-the-tchefuncte-lighted-boat-parade-la', 'christmas-past-festival-on-girod-street-in-old-mandeville-la',
                'holiday-of-lights-at-the-tammany-trace-in-mandeville-la', 'christmas-in-covington-and-tree-lighting-at-covington-trailhead-la', 'krewe-of-kringle-golf-cart-parade-slidell-la',
                'a-christmas-story-the-musical-at-slidell-little-theatre-la', 'christmas-spectacular-with-vince-vance-and-the-valiants-at-slidell-municipal-la',
                'the-nutcracker-by-southern-youth-ballet-slidell-la', 'covington-by-candlelight-at-covington-trailhead-la', 'a-very-merry-grinch-spectacular-at-30-by-ninety-theatre-mandeville-la',
                'bogalusa-annual-lighted-christmas-parade-la'],
         nb=nb('northshore'),
         faq_events=['christmas-under-the-stars-slidell-la', 'merry-madisonville-twinkle-on-the-tchefuncte-lighted-boat-parade-la', 'christmas-past-festival-on-girod-street-in-old-mandeville-la',
                     'holiday-of-lights-at-the-tammany-trace-in-mandeville-la', 'a-christmas-story-the-musical-at-slidell-little-theatre-la', 'the-nutcracker-by-southern-youth-ballet-slidell-la'])

LEDE = ('Across the lake from New Orleans, the Northshore does Christmas in small downtowns and on the water, and most of it lands on two weekends. '
        'On Saturday, December 12, Old Mandeville closes Girod Street for its 22nd Christmas Past Festival and Covington&rsquo;s Lollipop Marching Group walks Santa to the Trailhead at 3 pm; on Sunday the golf carts of the Krewe of Kringle roll through Olde Towne Slidell at 5. A week later, on December 19, Madisonville&rsquo;s lit boats run the Tchefuncte with Santa arriving by boat. '
        'Slidell&rsquo;s Christmas Under the Stars, in its 39th year, fills Heritage Park four nights, with free photos with Santa and Mrs. Claus. Every date here came from the host&rsquo;s own page, and anything already over has been taken off.')
WHO = [('With our kids', 'A Friday night at <a href="/christmas-events/christmas-under-the-stars-slidell-la">Christmas Under the Stars</a> in Heritage Park, with free photos with Santa and Mrs. Claus from 6 to 8.'),
       ('With the grandparents and cousins', 'A spot on the Madisonville riverfront for <a href="/christmas-events/merry-madisonville-twinkle-on-the-tchefuncte-lighted-boat-parade-la">Twinkle on the Tchefuncte</a>, caroling first, then the boats at 6.'),
       ('Just the two of us', 'An evening seat for <a href="/christmas-events/a-christmas-story-the-musical-at-slidell-little-theatre-la">A Christmas Story, The Musical</a> at Slidell Little Theatre, Fridays and Saturdays to December 19.')]
HOW_H = 'How we&rsquo;d plan a Northshore Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Mandeville, Covington and Madisonville sit within 15 minutes of each other on the west side; Slidell is about 25 minutes east along I-12, and Bogalusa another 40 north.',
       '<strong>Plan around December 12 and 13.</strong> The festival, the Covington parade and the golf carts all fall on that weekend, so we would take Saturday in Mandeville and Covington and Sunday in Slidell, then save December 19 for the boats in Madisonville.',
       '<strong>Open a card</strong> for its hours, cost, ages, a map and our note for parents. We call an event free only when its host does.']
BIG_P = 'Twelve to build a Northshore December around, from the riverfront in Madisonville to Heritage Park in Slidell. Every date matches its host; open a card for prices and our tip.'
FOUND_WHERE = 'in Slidell, Mandeville, Covington, Madisonville and Bogalusa'
DAYS_H = 'Our perfect Christmas day on the Northshore, three ways'
DAYS_P = 'A festival and a parade with our kids, a parade and a concert in Slidell with the whole family, and a ballet night for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Christmas Past, then Santa at the Trailhead', lede='Saturday, December 12, Old Mandeville and Covington.',
      stops=[('10 am', 'christmas-past-festival-on-girod-street-in-old-mandeville-la', 'Christmas Past Festival', 'On Girod Street; photos with Santa and Mrs. Claus are 10 to noon, and the Snowzone and scavenger hunts run to 3.'),
             ('3 pm', 'christmas-in-covington-and-tree-lighting-at-covington-trailhead-la', 'Christmas in Covington', 'Free; the Lollipop Marching Group parades Santa in at 3, then crafts and the tree lighting until 6. Bring canned goods for the food bank.')],
      x=f'Still going after dark? <a href="#{cid("christmas-under-the-stars-slidell-la")}" data-card="">Christmas Under the Stars</a> in Slidell is on that night from 6 to 9.'),
 dict(k='family', who='With the whole family', ti='Golf carts and a concert in Slidell', lede='Sunday, December 13, Olde Towne Slidell.',
      stops=[('5 pm', 'krewe-of-kringle-golf-cart-parade-slidell-la', 'Krewe of Kringle Golf Cart Parade', 'Decorated golf carts through the historic district; costumes welcome on the curb too.'),
             ('7 pm', 'christmas-spectacular-with-vince-vance-and-the-valiants-at-slidell-municipal-la', 'Christmas Spectacular with Vince Vance and the Valiants', 'A free family concert at the Slidell Municipal Auditorium.')],
      x=f'Earlier in the day? <a href="#{cid("jingle-and-paint-kids-christmas-paint-party-at-kj-slumbers-slidell-la")}" data-card="">Jingle and Paint</a> has kids&rsquo; canvas sessions at noon, 2 and 4.'),
 dict(k='couple', who='Just the two of us', ti='Candlelight, then the ballet', lede='Friday, December 18, Covington and Slidell. We&rsquo;d book the sitter early.',
      stops=[('6 pm', 'covington-by-candlelight-at-covington-trailhead-la', 'Covington by Candlelight', 'A free sing-along at the Trailhead pavilion until 7:30; bring lawn chairs.'),
             ('7 pm', 'the-nutcracker-by-southern-youth-ballet-slidell-la', 'The Nutcracker by Southern Youth Ballet', 'In its 29th year, at the Slidell High School auditorium; $30 through December 12, $40 at the door.')],
      x=f'Around the next night? <a href="#{cid("merry-madisonville-twinkle-on-the-tchefuncte-lighted-boat-parade-la")}" data-card="">Twinkle on the Tchefuncte</a> brings the lit boats to Madisonville on Saturday, December 19, from 6 pm.'),
]
TR_H = 'Christmas trains near the Northshore'
TR_P = 'The closest Christmas train rides are across the lake in New Orleans, about 45 minutes over the Causeway or I-10: the Polar Express from the Union Passenger Terminal and the miniature train at Celebration in the Oaks in City Park.'
TRAINS = trains('Christmas trains across the lake', ['pe', 'oaks'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do on the Northshore with kids December 26 to 30, 2026'
BREAK_P = 'Most Northshore events end before Christmas. The Tammany Trace lights switch to a drive-through from December 21 to January 1, dusk to dawn, and New Orleans&rsquo; big light shows are a short drive across the lake.'
BREAK = auto_break(E) or [('December 26 to 30', [('holiday-of-lights-at-the-tammany-trace-in-mandeville-la', 'the parish lists a drive-through of the lights on Koop Drive from December 21 to January 1, dusk to dawn.')])]
CALM_P = 'For a quieter outing, the Covington by Candlelight sing-along is 90 minutes in an open-air pavilion, and the Holiday of Lights forest can be done on the tram.'
CALM = auto_calm(E) or [('Quieter visits', [('covington-by-candlelight-at-covington-trailhead-la', 'a 90 minute sing-along outdoors; bring your own chairs.'),
                                             ('holiday-of-lights-at-the-tammany-trace-in-mandeville-la', 'free, with a tram through the lights for small legs.')])]
NEAR = nb('northshore')
HIST = dict(h='The story of Christmas on the Northshore',
            lede='St. Tammany Parish keeps its Christmas in its old downtowns and along its rivers and the lakefront, and most of its traditions have been running for decades.',
            steps=[('39 years', 'Christmas Under the Stars', 'Slidell&rsquo;s Heritage Park fills with lights, life-size Christmas cottages and the Community Christmas Tree.'),
                   ('27 years', 'The Holiday of Lights', 'St. Tammany Parish lights Santa&rsquo;s Enchanted Forest by the Tammany Trace on Koop Drive in Mandeville.'),
                   ('22 years', 'Christmas Past', 'The Old Mandeville Business Association closes Girod Street for a day of Santa, shopping and games.'),
                   ('2026', 'This year', 'The Krewe of Kringle golf carts roll on December 13, and Madisonville&rsquo;s Twinkle on the Tchefuncte moves to December 19.')],
            today=[('Christmas Under the Stars', 'Slidell, December 11, 12, 18 and 19, 6 to 9 pm.'), ('Twinkle on the Tchefuncte', 'Madisonville, Saturday, December 19, boats at 6 pm.'),
                   ('Christmas Past Festival', 'Old Mandeville, Saturday, December 12, 10 am to 3 pm.'), ('Krewe of Kringle Golf Cart Parade', 'Olde Towne Slidell, Sunday, December 13, 5 pm.'),
                   ('A Christmas Story, The Musical', 'Slidell Little Theatre, to December 20.')],
            kid='At the Madisonville boat parade, watch the river for the last boat: Santa arrives by boat to lead the procession.')
HIST_FAQ = [('When is the Madisonville boat parade in 2026?', 'Twinkle on the Tchefuncte is Saturday, December 19, 2026 (moved from December 12). The riverfront evening runs 5 to 8 pm, and the lighted boats start at 6 pm from Maritime Museum Louisiana. Visit The Northshore lists it as free.'),
            ('When is Christmas Under the Stars in Slidell?', 'Fridays and Saturdays, December 11, 12, 18 and 19, 2026, from 6 to 9 pm in Heritage Park. Admission is free, and photos with Santa and Mrs. Claus are free from 6 to 8 pm.'),
            ('Which towns does this guide cover?', 'Slidell, Mandeville, Covington, Madisonville and Bogalusa, and the Hammond town page. New Orleans and Baton Rouge have guides of their own.'),
            ('Is there a Christmas train near the Northshore?', 'Not on the Northshore itself this year. The nearest are in New Orleans: the Polar Express from the Union Passenger Terminal and the miniature train at Celebration in the Oaks in City Park. Our Louisiana train guide lists them.')]
EXTRA_SQL = []
