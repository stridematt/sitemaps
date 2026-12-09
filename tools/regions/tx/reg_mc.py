from ev_tx_all import pick
from reg_tx_base import TX, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('mc'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): Grapevine is the most searched town between Dallas and Fort Worth, almost
# all of it for the train ("polar express grapevine" 1,502 impressions, "north pole express grapevine" 684) and the drone
# show and parade (both over). The North Pole Express event page wins those (12,427 impressions, position 8, 44 clicks),
# so this guide leads with Christmas at Gaylord Texan and keeps the train out of its description (guideSkip).
R = dict(TX, key='mid-cities', lat=32.84, lng=-97.07, path=G.format('mid-cities'), name='Grapevine, Arlington and the Mid-Cities',
         short='Mid-Cities', say='the Mid-Cities', **{'in': 'in Grapevine, Arlington and the Mid-Cities'},
         h1='Christmas Events in Grapevine, Arlington and the Mid-Cities for Kids, Families and Couples (2026)',
         seo_title='Grapevine and Arlington Christmas Events 2026 for Kids',
         seo_desc='Christmas events in Grapevine, Arlington, Grand Prairie and Irving: Gaylord Texan, Prairie Lights, the Christkindl Market and free days, each checked.',
         towns=['Grapevine', 'Arlington', 'Grand Prairie', 'Irving', 'Coppell', 'Mansfield', 'Keller'],
         picks=['christmas-at-gaylord-texan-grapevine-tx', 'prairie-lights-grand-prairie-tx', 'texas-christkindl-market-arlington-tx',
                'santas-north-pole-express-grapevine-tx', '34th-annual-holiday-tree-exhibition-at-irving-arts-center-tx', 'victorian-christmas-at-nash-farm-grapevine-tx',
                'sights-and-sounds-of-the-holidays-at-heritage-park-irving-tx', 'holiday-lights-in-the-park-coppell-tx', 'merry-and-bright-nights-on-the-mandalay-canal-irving-tx',
                'h2olidays-at-epic-waters-indoor-waterpark-grand-prairie-tx', 'santa-saturdays-at-irving-arts-center-tx', 'santas-station-63-mansfield-tx'],
         nb=nb('mid-cities'),
         faq_events=['christmas-at-gaylord-texan-grapevine-tx', 'prairie-lights-grand-prairie-tx', 'texas-christkindl-market-arlington-tx',
                     'santas-north-pole-express-grapevine-tx', '34th-annual-holiday-tree-exhibition-at-irving-arts-center-tx', 'holiday-lights-in-the-park-coppell-tx'])

LEDE = ('Between Dallas and Fort Worth, the season is big and close together. Christmas at Gaylord Texan in Grapevine runs from November 13 to January 3, Prairie Lights in Grand Prairie is a drive-through every night to December 31, '
        'and the Texas Christkindl Market in Arlington is free to walk in through December 23. Irving adds a free holiday tree exhibition at its arts center, and Coppell lights its park every evening. '
        'We checked each listing on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', f'Santa Saturdays at the <a href="/christmas-events/santa-saturdays-at-irving-arts-center-tx">Irving Arts Center</a> are free, with the holiday trees on show in the same building.'),
       ('With the grandparents and cousins', 'One car pass covers everyone at <a href="/christmas-events/prairie-lights-grand-prairie-tx">Prairie Lights</a> in Grand Prairie, so it is an easy night out with a full car.'),
       ('Just the two of us', 'An evening at <a href="/christmas-events/christmas-at-gaylord-texan-grapevine-tx">Christmas at Gaylord Texan</a>, then a walk along the Mandalay Canal in Las Colinas on a Saturday.')]
HOW_H = 'How we&rsquo;d use this guide for a Mid-Cities Christmas'
HOW = ['<strong><a href="#find">Filter by town first</a></strong>. Grapevine and Coppell sit by the airport, Irving and Las Colinas to the east, and Arlington, Grand Prairie and Mansfield to the south.',
       '<strong>Tap a card</strong> for the times, price, ages and a map, our note for parents and a button to add it to your calendar.',
       '<strong>Book the ticketed ones early.</strong> The North Pole Express sells by the bench and Gaylord Texan prices by activity; the market, the tree exhibition and most city events are free.']
BIG_P = 'The twelve we would plan a Mid-Cities December around, from Grapevine down to Mansfield. Every date matches the organizer&rsquo;s site; open a card for the price and our note.'
FOUND_WHERE = 'in Grapevine, Arlington, Grand Prairie, Irving, Coppell, Mansfield and Keller'
DAYS_H = 'Our perfect Christmas day in the Mid-Cities, three ways'
DAYS_P = 'Two Saturdays and an evening: Grand Prairie and Irving with our kids, Irving and Arlington with the whole family, and Grapevine for the two of us. Each linked stop opens its card.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A craft fair, Santa and a drive through the lights', lede='Saturday, December 12, Grand Prairie and Irving.',
      stops=[('10 am', 'grand-holiday-craft-fair-with-santa-photos-grand-prairie-tx', 'Grand Holiday Craft Fair', 'Free, with Santa photos, 10 am to 2 pm.'),
             ('2 pm', 'santa-saturdays-at-irving-arts-center-tx', 'Santa Saturdays at Irving Arts Center', 'Free, 2 to 4 pm.'),
             ('6 pm', 'prairie-lights-grand-prairie-tx', 'Prairie Lights', 'A drive-through; one pass per car.')],
      x=f'Rather a farm? <a href="#{cid("victorian-christmas-at-nash-farm-grapevine-tx")}" data-card="">Victorian Christmas at Nash Farm</a> in Grapevine runs 1 to 4 pm the same day.'),
 dict(k='family', who='With the whole family', ti='Santa in the park, then the market', lede='Saturday, December 19, Irving and Arlington.',
      stops=[('10 am', 'photos-with-santa-at-heritage-park-irving-tx', 'Photos with Santa at Heritage Park', 'Free, 10 am to 1 pm.'),
             ('Afternoon', 'texas-christkindl-market-arlington-tx', 'Texas Christkindl Market', 'Free to walk in; open from 11 am.')],
      x=f'With a dog in the family? <a href="#{cid("paws-on-the-prairie-holiday-edition-grand-prairie-tx")}" data-card="">Paws on the Prairie</a> in Grand Prairie is free, 2 to 6 pm.'),
 dict(k='couple', who='Just the two of us', ti='A resort Christmas and a lit canal', lede='A Saturday evening in December. We&rsquo;d book the sitter early.',
      stops=[('Afternoon', 'christmas-at-gaylord-texan-grapevine-tx', 'Christmas at Gaylord Texan', 'Ticketed by activity, through January 3.'),
             ('6 pm', 'merry-and-bright-nights-on-the-mandalay-canal-irving-tx', 'Merry and Bright Nights on the Mandalay Canal', 'December 12 and 19, 6 to 9 pm.')],
      x=f'Rather stay close to home? <a href="#{cid("holiday-lights-in-the-park-coppell-tx")}" data-card="">Holiday Lights in the Park</a> in Coppell is lit every evening to December 31.'),
]
TR_H = 'Christmas train rides near the Mid-Cities'
TR_P = 'Santa&rsquo;s North Pole Express leaves from Grapevine on the vintage railroad. Christmas at the Depot in Denison is about an hour north, and The Polar Express in Palestine is a longer drive.'
TRAINS = trains([TRAIN_ROWS['grapevine'], TRAIN_ROWS['denison'], TRAIN_ROWS['palestine']], 'The Grapevine train, the Denison depot and The Polar Express in Palestine.')
BREAK_H = 'Things to do in the Mid-Cities with kids December 26 to 30, 2026'
BREAK_P = 'Gaylord Texan, Prairie Lights and the North Pole Express all keep going in the week after Christmas.'
BREAK = auto_break(E)
CALM_P = 'For a shorter, quieter outing, the Arlington library&rsquo;s pajama storytime and Noon Year&rsquo;s Eve are an hour each, and the Irving tree exhibition is indoors and free.'
CALM = auto_calm(E)
NEAR = nb('mid-cities')
HIST = dict(h='The story of Christmas in the Mid-Cities',
            lede='Grapevine calls itself the Christmas Capital of Texas, and the towns around it have built their own traditions.',
            steps=[('34 years', 'The Holiday Tree Exhibition', 'The Irving Arts Center shows decorated trees each December; this is the 34th year, free through December 31.'),
                   ('Vintage rails', 'Santa&rsquo;s North Pole Express', 'The Grapevine Vintage Railroad runs Santa&rsquo;s train through December, priced by the bench.'),
                   ('Market days', 'Texas Christkindl Market', 'Arlington&rsquo;s market is free to walk in, open through December 23.'),
                   ('2026', 'This year', 'Christmas at Gaylord Texan runs November 13 to January 3.')],
            today=[('Christmas at Gaylord Texan', 'Grapevine, through January 3.'), ('Prairie Lights', 'Grand Prairie, nightly through December 31.'),
                   ('Texas Christkindl Market', 'Arlington, free, through December 23.'), ('Holiday Tree Exhibition', 'Irving, free, through December 31.'),
                   ('Holiday Lights in the Park', 'Coppell, every evening to December 31.')],
            kid='At Santa&rsquo;s Station 63 in Mansfield on Friday, December 18, Santa waits at the fire station from 6 to 9 pm.')
HIST_FAQ = [('When is Prairie Lights open in 2026?', 'Every night from November 26 to December 31, 2026, opening at 6 pm. A general admission car pass is $50, per the City of Grand Prairie.'),
            ('Is the Texas Christkindl Market free?', 'Yes. The organizer lists it as free to walk in, from November 20 to December 23, 2026, opening at 11 am.'),
            ('Which towns does this guide cover?', 'Grapevine, Arlington, Grand Prairie, Irving and Las Colinas, Coppell, Mansfield and Keller. Dallas, Fort Worth and Plano have their own city guides.'),
            ('What is free at Christmas in the Mid-Cities?', 'The Christkindl Market, the Irving Arts Center tree exhibition and Santa Saturdays, Sights and Sounds at Heritage Park in Irving, and the Grand Prairie craft fair, Strummin&rsquo; Through the Snow and Winter Wonderland at City Hall.')]
EXTRA_SQL = []
