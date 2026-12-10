from ev_il_all import pick
from reg_il_base import IL, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('fv'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the Fox Valley's searches are mostly for the St. Charles Electric Christmas
# Parade (5,557 page impressions, past) and the Geneva Christmas Walk (1,982 and 928, past). Still to come and searched by
# name: Winter Wonder Lights at Peck Farm Park in Geneva (435), Santa&rsquo;s Rock n&rsquo; Lights in Geneva (351), the
# Crystal Lake luminaria walk (past). The guide leads with Peck Farm, the weekend page with the Geneva carriage rides.
R = dict(IL, key='fox-valley', lat=42.05, lng=-88.32, path=G.format('fox-valley'), name='St. Charles and the Fox Valley',
         short='Fox Valley', say='the Fox Valley', **{'in': 'in St. Charles and the Fox Valley'},
         h1='Christmas Events in St. Charles, Geneva and the Fox Valley for Kids, Families and Couples (2026)',
         seo_title='Fox Valley Christmas Events 2026: Geneva, St. Charles, Elgin',
         seo_desc='Christmas in the Fox Valley: free Winter Wonder Lights at Peck Farm Park, Geneva carriage rides, Santa&rsquo;s Cottage in St. Charles and Woodstock&rsquo;s square.',
         towns=['St. Charles', 'Geneva', 'Elgin', 'West Dundee', 'Carpentersville', 'Algonquin', 'Lake in the Hills', 'Huntley', 'Crystal Lake', 'Woodstock', 'McHenry'],
         picks=['winter-wonder-lights-at-peck-farm-park-geneva-il', 'santas-rock-n-lights-geneva-il', 'horse-drawn-carriage-rides-in-downtown-geneva-il',
                'santas-cottage-on-the-1st-street-plaza-st-charles-il', 'geneva-giving-trees-and-18th-century-creche-il', 'the-nutcracker-at-raue-center-crystal-lake-il',
                'saint-lucia-a-swedish-holiday-tea-crystal-lake-il', 'santa-hut-visits-woodstock-il', 'christmas-tree-walk-at-the-woodstock-opera-house-il',
                'annual-gingerbread-house-walk-woodstock-il', 'caroling-to-the-animals-at-randall-oaks-zoo-west-dundee-il', 'merry-magical-moments-at-algonquin-commons-il'],
         nb=nb('fox-valley'),
         faq_events=['winter-wonder-lights-at-peck-farm-park-geneva-il', 'santas-rock-n-lights-geneva-il', 'horse-drawn-carriage-rides-in-downtown-geneva-il',
                     'santas-cottage-on-the-1st-street-plaza-st-charles-il', 'santa-hut-visits-woodstock-il', 'the-nutcracker-at-raue-center-crystal-lake-il'])

LEDE = ('The river towns west of Chicago keep an old-fashioned Christmas. Geneva runs free horse-drawn carriage rides downtown on December weekends and lights Peck Farm Park every night, '
        'St. Charles puts Santa in a cottage on the 1st Street Plaza, and Woodstock fills its square with a Santa hut, a gingerbread house walk and a tree walk at the Opera House. '
        'Farther north there is The Nutcracker at Raue Center in Crystal Lake and caroling at Randall Oaks Zoo. We checked every listing with its host and dropped anything already past.')
WHO = [('With our kids', f'A Saturday on the square in Woodstock: the <a href="/christmas-events/santa-hut-visits-woodstock-il">Santa Hut</a> in the morning and the gingerbread houses at the Old Courthouse.'),
       ('With the grandparents and cousins', 'A carload through <a href="/christmas-events/santas-rock-n-lights-geneva-il">Santa&rsquo;s Rock n&rsquo; Lights</a> in Geneva; the price covers up to six in one car.'),
       ('Just the two of us', 'A late morning <a href="/christmas-events/horse-drawn-carriage-rides-in-downtown-geneva-il">carriage ride through downtown Geneva</a>, and back at dusk for Peck Farm Park&rsquo;s lights.')]
HOW_H = 'How we&rsquo;d use this guide in the Fox Valley'
HOW = ['<strong><a href="#find">Choose a town</a></strong>. St. Charles, Geneva and Elgin line the Fox River; Algonquin, Lake in the Hills and Huntley are to the north, and Crystal Lake, Woodstock and McHenry farther up in McHenry County.',
       '<strong>Tap an event card</strong> for its hours, prices, ages and map, with our tip and a calendar button.',
       '<strong>Pair a downtown with the lights.</strong> Geneva&rsquo;s carriage rides run weekend mornings, St. Charles&rsquo;s Santa Cottage opens at 1, and Peck Farm lights at 5.']
BIG_P = 'Our twelve for a Fox Valley December, from Geneva&rsquo;s carriages to Woodstock&rsquo;s square. Each date is the organizer&rsquo;s own; tap a card for prices and our note.'
FOUND_WHERE = 'in St. Charles, Geneva, Elgin, West Dundee, Algonquin, Lake in the Hills, Huntley, Crystal Lake and Woodstock'
DAYS_H = 'Our perfect Fox Valley Christmas day, three ways'
DAYS_P = 'A Saturday in St. Charles and Geneva with our kids, a weekend afternoon in Woodstock with the family, and a show night in Crystal Lake for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Carriages, Santa&rsquo;s cottage and lights', lede='Saturday, December 12, Geneva and St. Charles.',
      stops=[('10:30 am', 'horse-drawn-carriage-rides-in-downtown-geneva-il', 'Horse-Drawn Carriage Rides in Geneva', 'Free, 10:30 am to 1 pm on December weekends.'),
             ('1 pm', 'santas-cottage-on-the-1st-street-plaza-st-charles-il', 'Santa&rsquo;s Cottage on the 1st Street Plaza', 'Free, 1 to 4 pm on weekends to December 20.'),
             ('5 pm', 'winter-wonder-lights-at-peck-farm-park-geneva-il', 'Winter Wonder Lights at Peck Farm Park', 'Free, nightly 5 to 10 pm.')],
      x=f'Rather a craft? <a href="#{cid("gingerbread-house-creations-at-baker-community-center-st-charles-il")}" data-card="">Gingerbread House Creations</a> at Baker Community Center is that morning at 10.'),
 dict(k='family', who='With the whole family', ti='Woodstock&rsquo;s square', lede='Saturday, December 19, Woodstock.',
      stops=[('10 am', 'santa-hut-visits-woodstock-il', 'Santa Hut on the Woodstock Square', 'Free; Saturday mornings to December 23.'),
             ('Late morning', 'annual-gingerbread-house-walk-woodstock-il', 'Annual Gingerbread House Walk', 'Free, 10 am to 5 pm at the Old Courthouse.'),
             ('Afternoon', 'christmas-tree-walk-at-the-woodstock-opera-house-il', 'Christmas Tree Walk at the Opera House', 'Free, 10 am to 4 pm.')],
      x=f'That evening, <a href="#{cid("caroling-to-the-animals-at-randall-oaks-zoo-west-dundee-il")}" data-card="">Caroling to the Animals</a> at Randall Oaks Zoo in West Dundee has 5 and 6:30 pm slots.'),
 dict(k='couple', who='Just the two of us', ti='A Swedish tea and the ballet', lede='December 12 to 20, Crystal Lake.',
      stops=[('2 pm', 'saint-lucia-a-swedish-holiday-tea-crystal-lake-il', 'Saint Lucia: A Swedish Holiday Tea', 'December 12 and 13 at the Colonel Palmer House.'),
             ('Evening', 'the-nutcracker-at-raue-center-crystal-lake-il', 'The Nutcracker at Raue Center', 'December 18 to 20; adults $36.')],
      x=f'Rather a drive-thru? <a href="#{cid("santas-rock-n-lights-geneva-il")}" data-card="">Santa&rsquo;s Rock n&rsquo; Lights</a> in Geneva is open most nights to January 2.'),
]
TR_H = 'Christmas train rides in the Fox Valley'
TR_P = 'Santa&rsquo;s Trolley Express runs at the Fox River Trolley Museum in South Elgin, and the Illinois Railway Museum&rsquo;s Happy Holiday Railway is in Union, north of Huntley.'
TRAINS = trains('Santa trains in the Fox Valley', [TRAIN_ROWS['elgin'], TRAIN_ROWS['union'], TRAIN_ROWS['wheaton']],
                'The trolley in South Elgin, the Illinois Railway Museum in Union and the Metra Santa Express from Wheaton.')
BREAK_H = 'Things to do in the Fox Valley with kids December 26 to 30, 2026'
BREAK_P = 'Peck Farm Park and Santa&rsquo;s Rock n&rsquo; Lights stay lit to the new year, and the Woodstock Opera House tree walk is open through December 26.'
BREAK = auto_break(E)
CALM_P = 'Algonquin books private 10 minute sensory friendly photo sessions with Santa and Mrs. Claus on December 12, and the Geneva History Museum&rsquo;s Giving Trees are a quiet indoor stop.'
CALM = auto_calm(E)
NEAR = nb('fox-valley')
HIST = dict(h='The story of Christmas in the Fox Valley',
            lede='The Fox Valley&rsquo;s Christmas leans on its history museums and its old downtowns along the river.',
            steps=[('18th century', 'The Geneva crèche', 'The Geneva History Museum shows an 18th century crèche with its Giving Trees each December.'),
                   ('Woodstock', 'The Opera House and the square', 'Woodstock decorates its Opera House for a tree walk and puts a Santa hut on the square.'),
                   ('Crystal Lake', 'The Colonel Palmer House', 'The park district hosts a Saint Lucia tea and Victorian ornament making in the historic house.'),
                   ('2026', 'This year', 'Winter Wonder Lights at Peck Farm Park in Geneva shines nightly from November 28 to January 1, free.')],
            today=[('Winter Wonder Lights', 'Peck Farm Park, nightly to January 1.'), ('Santa&rsquo;s Rock n&rsquo; Lights', 'Geneva, most nights to January 2.'),
                   ('Carriage rides in Geneva', 'December weekends to the 20th.'), ('Santa Hut', 'Woodstock Square, to December 23.'),
                   ('The Nutcracker at Raue Center', 'Crystal Lake, December 18 to 20.')],
            kid='In Elgin, Centro de Información helps kids make their own piñata for Las Posadas on December 11, free.')
HIST_FAQ = [('Are the Peck Farm Park lights in Geneva free?', 'Yes. Winter Wonder Lights at Peck Farm Park is free with no registration, nightly from November 28, 2026 to January 1, 2027, 5 to 10 pm.'),
            ('How much is Santa&rsquo;s Rock n&rsquo; Lights in Geneva?', 'The host lists $49.99 a carload of up to six. It is open most nights from November 20, 2026 to January 2, 2027, from 5 pm.'),
            ('Which towns does this guide cover?', 'St. Charles, Geneva, Batavia, Elgin, South Elgin, West Dundee, Carpentersville, Algonquin, Lake in the Hills, Huntley, Crystal Lake, Woodstock and McHenry. Naperville and Aurora have their own guide.'),
            ('What is free at Christmas in the Fox Valley?', 'Peck Farm Park&rsquo;s lights, the Geneva carriage rides, Santa&rsquo;s Cottage in St. Charles, the Woodstock Santa Hut, gingerbread walk and Opera House tree walk are free.')]
EXTRA_SQL = []
