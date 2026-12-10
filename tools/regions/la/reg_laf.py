from ev_la_all import pick
from reg_la_base import LA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('laf'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Lafayette town page had 607 impressions (21 clicks at 7.7), Lake Charles
# 370 (9 clicks), Houma 187 and its weekend page 59, Morgan City 16. By query the area is searched for its parades, nearly all
# past ("lafayette christmas parade 2026" 197, "houma christmas parade 2026" 146, "rayne christmas parade 2026"), and the
# Lake Charles mall Santa ("prien lake mall", its event page 129 impressions, 12 clicks at 4.1: guideSkip), "mistletoe and moss
# lake charles" (past) and "christmas under the oaks sulphur" (past). The region is under the 15-event floor by Lafayette alone
# (11 cards plus Noel Acadien), so it takes in the Acadiana parishes around it with town pages: New Iberia, the Cajun Coast
# (Morgan City), Bayou Country (Houma) and Lake Charles: 19 cards, 17 still on by the first weekend. The title names Lafayette;
# the guide leads with Noel Acadien au Village (a new page, nothing of ours ranks for it), the weekend page with the Very Berry
# Christmas Quest in New Iberia.
R = dict(LA, key='acadiana', lat=30.05, lng=-91.6, path=G.format('acadiana'), name='Lafayette and Acadiana',
         short='Acadiana', say='Lafayette and Acadiana', **{'in': 'in Lafayette and Acadiana'},
         h1='Christmas Events in Lafayette and Acadiana for Kids, Families and Couples (2026)',
         seo_title='Lafayette Christmas Events 2026: Noel Acadien, Santa and Parades',
         seo_desc='Christmas events in Lafayette, New Iberia, Morgan City, Houma and Lake Charles: Noel Acadien au Village, the Very Berry Christmas Quest and bayou boat parades.',
         towns=['Lafayette', 'Scott', 'Youngsville', 'New Iberia', 'Morgan City', 'Berwick', 'Patterson', 'Thibodaux', 'Golden Meadow', 'Lake Charles'],
         picks=['noel-acadien-au-village-lafayette-la', 'very-berry-christmas-quest-new-iberia-la', 'golden-meadow-christmas-boat-parade-la', 'patterson-christmas-parade-la',
                'pancakes-and-pjs-with-the-north-pole-crew-morgan-city-la', 'rudolph-the-red-nosed-reindeer-at-berwick-civic-center-la', 'cookies-and-cocoa-with-santa-at-rocknbowl-lafayette-la',
                'santa-photos-at-prien-lake-mall-lake-charles-la', 'holiday-bop-main-library-lafayette-la', 'gingerbread-house-workshop-main-library-lafayette-la',
                'santa-claus-is-coming-to-town-east-regional-library-youngsville-la', 'merry-grinchmas-main-library-lafayette-la'],
         nb=nb('acadiana'),
         faq_events=['noel-acadien-au-village-lafayette-la', 'very-berry-christmas-quest-new-iberia-la', 'golden-meadow-christmas-boat-parade-la',
                     'patterson-christmas-parade-la', 'cookies-and-cocoa-with-santa-at-rocknbowl-lafayette-la', 'santa-claus-is-coming-to-town-east-regional-library-youngsville-la'])

LEDE = ('Acadiana&rsquo;s biggest Christmas night out is a village: LARC&rsquo;s Acadian Village on the south side of Lafayette lights its old Cajun houses and chapel for Noel Acadien au Village every night to December 23, with carnival rides, local food and Santa, now in its 45th year. '
        'Around it the season is small-town and bayou-side. New Iberia&rsquo;s chamber sends families on the Very Berry Christmas Quest on Saturday, December 12, Morgan City serves pancakes in pajamas that morning, Patterson&rsquo;s parade rolls down Main Street on Sunday, and Golden Meadow&rsquo;s lit boats run Bayou Lafourche on December 19. '
        'The Lafayette libraries fill the school break with Santa mornings and gingerbread nights. We checked each one on its host&rsquo;s own page, and anything already over is gone.')
WHO = [('With our kids', 'An evening at <a href="/christmas-events/noel-acadien-au-village-lafayette-la">Noel Acadien au Village</a>, choirs on the pavilion and a carnival ride before Santa.'),
       ('With the grandparents and cousins', 'The <a href="/christmas-events/very-berry-christmas-quest-new-iberia-la">Very Berry Christmas Quest</a> around New Iberia, seven stickers and a prize drawing.'),
       ('Just the two of us', 'An evening on Bayou Lafourche for the <a href="/christmas-events/golden-meadow-christmas-boat-parade-la">Golden Meadow Christmas Boat Parade</a> at 6:30.')]
HOW_H = 'How we&rsquo;d plan a Christmas in Acadiana with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Lafayette, Scott and Youngsville are one trip and New Iberia is 30 minutes south; Morgan City and Patterson are about an hour down US 90, Houma and Golden Meadow further east, and Lake Charles an hour and a quarter west on I-10.',
       '<strong>Use the library nights.</strong> The Lafayette Public Library runs Santa, gingerbread and Grinch hours all through the week before Christmas, most with sign-up on its event pages.',
       '<strong>Open a card</strong> for times, the price (or free, when the host says so), ages, a map and our note for parents.']
BIG_P = 'Twelve we would plan an Acadiana December around, from the Acadian Village to the bayou parades. Dates come from each host; open a card for prices and our note.'
FOUND_WHERE = 'in Lafayette, Scott, Youngsville, New Iberia, Morgan City, Berwick, Patterson, Thibodaux, Golden Meadow and Lake Charles'
DAYS_H = 'Our perfect Christmas day in Acadiana, three ways'
DAYS_P = 'A quest and the village lights with our kids, a Cajun Coast Saturday with the whole family, and a gingerbread afternoon then a bayou parade. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='The berry quest, then the village lights', lede='Saturday, December 12, New Iberia and Lafayette.',
      stops=[('9 am', 'very-berry-christmas-quest-new-iberia-la', 'Very Berry Christmas Quest', 'Seven business stops around New Iberia until 4 pm; $12 a child 4 to 17 and $5 an adult.'),
             ('5:30 pm', 'noel-acadien-au-village-lafayette-la', 'Noel Acadien au Village', 'The village opens at 5:30; tickets are $11 online and $12 at the gate.')],
      x=f'Little ones? <a href="#{cid("holiday-bop-main-library-lafayette-la")}" data-card="">Holiday-Bop</a> at the Main Library is a sing-along hour for ages 2 to 6 on Friday, December 18.'),
 dict(k='family', who='With the whole family', ti='Pancakes in pajamas and Rudolph', lede='Saturday, December 12, Morgan City and Berwick.',
      stops=[('8 am', 'pancakes-and-pjs-with-the-north-pole-crew-morgan-city-la', 'Pancakes and PJs with the North Pole Crew', '$10 at the Morgan City Municipal Auditorium; pajamas welcome.'),
             ('6 pm', 'rudolph-the-red-nosed-reindeer-at-berwick-civic-center-la', 'Rudolph at the Berwick Civic Center', 'Free to attend, with hot dogs, chips and drinks, until 8:30.')],
      x=f'Staying over? The <a href="#{cid("patterson-christmas-parade-la")}" data-card="">Patterson Christmas Parade</a> rolls down Main Street at 2 pm on Sunday.'),
 dict(k='couple', who='Just the two of us', ti='A bayou boat parade', lede='Saturday, December 19, Golden Meadow. We&rsquo;d book the sitter early.',
      stops=[('Afternoon', '', 'The church day in Golden Meadow', 'Our Lady of Prompt Succor opens at 10 am with food and music.'),
             ('6:30 pm', 'golden-meadow-christmas-boat-parade-la', 'Golden Meadow Christmas Boat Parade', 'The lit boats on Bayou Lafourche, from the church up the bayou.')],
      x=f'Closer to Lafayette? <a href="#{cid("noel-acadien-au-village-lafayette-la")}" data-card="">Noel Acadien au Village</a> is on that night too, 5:30 to 9.'),
]
TR_H = 'Christmas trains from Acadiana'
TR_P = 'There is no Christmas train ride in Acadiana this year. The nearest are in New Orleans, about two hours east on I-10: the Polar Express from the Union Passenger Terminal and the miniature train at Celebration in the Oaks.'
TRAINS = trains('The nearest Christmas trains, in New Orleans', ['pe', 'oaks'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Acadiana with kids December 26 to 30, 2026'
BREAK_P = 'Noel Acadien au Village closes on December 23 and most of the library programs end that day too, so the week after Christmas is quiet here. Baton Rouge&rsquo;s lights run to December 30, about an hour east.'
BREAK = auto_break(E)
CALM_P = 'For a calmer outing, the Lafayette library hours are short and small, most with sign-up, and the Acadian Village is open by day at regular admission if the night crowd is too much.'
CALM = auto_calm(E)
NEAR = nb('acadiana')
HIST = dict(h='The story of Christmas in Acadiana',
            lede='Acadiana is the Cajun and Creole heart of south Louisiana, and its Christmas mixes a village fundraiser, small-town parades and boats on the bayous.',
            steps=[('45 years', 'Noel Acadien au Village', 'LARC&rsquo;s Acadian Village has held its Christmas festival for 45 years, a fundraiser for people with intellectual and developmental disabilities.'),
                   ('New Iberia', 'The Very Berry Christmas Quest', 'The Greater Iberia Chamber of Commerce sends families from business to business for stickers and a prize drawing.'),
                   ('Bayou Lafourche', 'Boats on the bayou', 'Golden Meadow&rsquo;s lighted boat parade runs on the bayou after a day at the church.'),
                   ('2026', 'This year', 'The Cajun Coast&rsquo;s Christmas on the Coast calendar runs from Morgan City to Patterson, with a parade on December 13.')],
            today=[('Noel Acadien au Village', 'Lafayette, nightly to December 23, 5:30 to 9 pm.'), ('Very Berry Christmas Quest', 'New Iberia, Saturday, December 12, 9 am to 4 pm.'),
                   ('Patterson Christmas Parade', 'Sunday, December 13, 2 pm.'), ('Golden Meadow Christmas Boat Parade', 'Saturday, December 19, 6:30 pm.'),
                   ('Santa at Prien Lake Mall', 'Lake Charles, to December 24.')],
            kid='At Noel Acadien au Village, find the little chapel in the village: some nights it has music inside, and the Cajun Nativity story is read there too.')
HIST_FAQ = [('When is Noel Acadien au Village in 2026?', 'Nightly from December 1 to 23, 2026, 5:30 to 9 pm, weather permitting, at LARC&rsquo;s Acadian Village, 200 Greenleaf Drive in Lafayette. Tickets are $12 at the gate, $11 online and $10 in advance at area Shoprite stores.'),
            ('What is the Very Berry Christmas Quest?', 'A Christmas scavenger hunt around New Iberia run by the Greater Iberia Chamber of Commerce on Saturday, December 12, 2026, 9 am to 4 pm. Kids collect a sticker at each business stop; it costs $12 for children 4 to 17 and $5 for adults.'),
            ('Which towns does this guide cover?', 'Lafayette, Scott, Youngsville, New Iberia, Morgan City, Berwick, Patterson, Thibodaux, Golden Meadow and Lake Charles. Baton Rouge and New Orleans have guides of their own.'),
            ('Is there a Christmas train near Lafayette?', 'Not in Acadiana this year. The nearest rides are in New Orleans, about two hours east: the Polar Express and the Celebration in the Oaks train in City Park, on our Louisiana train guide.')]
EXTRA_SQL = []
