from ev_or_all import pick
from reg_or_base import OR, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('eugene'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): Eugene is searched for the Festival of Trees (past), the Oakway Center tree
# lighting (its event page wins at position 4.8 with clicks, so it stays out of the description), the Saturday Market's
# Holiday Market (its event page at 7.0 with clicks) and "eugene christmas events". The guide leads with Eugene Ballet's
# Nutcracker at the Hult Center; the weekend page with the Cottage Grove Speedway lights.
R = dict(OR, key='eugene-springfield', lat=44.00, lng=-123.03, path=G.format('eugene'), name='Eugene and Springfield',
         short='Eugene', say='Eugene and Springfield', **{'in': 'in Eugene and Springfield'},
         h1='Christmas Events in Eugene, Springfield and Cottage Grove for Kids, Families and Couples (2026)',
         seo_title='Eugene Christmas Events 2026 for Kids and Families',
         seo_desc='Christmas events in Eugene and Springfield: Eugene Ballet&rsquo;s Nutcracker, candlelight tours, Cottage Grove&rsquo;s speedway lights and free Santa visits.',
         towns=['Eugene', 'Springfield', 'Cottage Grove', 'Creswell', 'Pleasant Hill', 'Veneta', 'Crescent Lake'],
         picks=['eugene-ballet-the-nutcracker-or', 'walking-in-a-winter-wonderland-at-cottage-grove-speedway-or',
                'candlelight-tours-at-shelton-mcmurphey-johnson-house-eugene-or', 'photos-with-santa-and-snow-shows-at-5th-street-public-market-eugene-or',
                'the-heart-of-christmas-christmas-at-the-shedd-eugene-or', 'miss-bennet-christmas-at-pemberley-at-cottage-theatre-cottage-grove-or',
                'choose-and-cut-christmas-trees-at-northern-lights-christmas-pleasant-hill-or', 'elf-the-musical-jr-at-east-side-baptist-church-springfield-or',
                'creswell-winter-lights-festival-or', 'winter-solstice-celebration-springfield-or',
                'family-musical-adventures-holiday-rhythms-of-the-winter-wonderland-eugene-or', 'a-magical-cirque-christmas-eugene-or'],
         nb=nb('eugene'),
         faq_events=['eugene-ballet-the-nutcracker-or', 'walking-in-a-winter-wonderland-at-cottage-grove-speedway-or',
                     'candlelight-tours-at-shelton-mcmurphey-johnson-house-eugene-or', 'photos-with-santa-and-snow-shows-at-5th-street-public-market-eugene-or',
                     'choose-and-cut-christmas-trees-at-northern-lights-christmas-pleasant-hill-or', 'santas-wonderland-at-bass-pro-shops-springfield-or'])

LEDE = ('Eugene&rsquo;s December runs from the Hult Center to the hills. Eugene Ballet dances The Nutcracker with Orchestra Next from December 19 to Christmas Eve, the Shelton McMurphey Johnson House opens by candlelight on December 15 and 22, '
        'and 5th Street Public Market has Santa photos and snow shows on weekend evenings. South of town, Cottage Grove Speedway lights up Walking in a Winter Wonderland every night from December 17 to 31. '
        'Each card was checked against its organizer&rsquo;s own page, and past dates are off.')
WHO = [('With our kids', 'Santa photos and the snow show at <a href="/christmas-events/photos-with-santa-and-snow-shows-at-5th-street-public-market-eugene-or">5th Street Public Market</a>, free.'),
       ('With the grandparents and cousins', 'A hayride and a tree at <a href="/christmas-events/choose-and-cut-christmas-trees-at-northern-lights-christmas-pleasant-hill-or">Northern Lights Christmas Tree Farm</a> in Pleasant Hill.'),
       ('Just the two of us', 'A <a href="/christmas-events/candlelight-tours-at-shelton-mcmurphey-johnson-house-eugene-or">candlelight tour of the Shelton McMurphey Johnson House</a>, then dinner downtown.')]
HOW_H = 'How we&rsquo;d plan a Eugene Christmas with this guide'
HOW = ['<strong><a href="#find">Narrow it by town</a></strong>. Eugene and Springfield run together across the river; Cottage Grove and Creswell are 20 minutes south on the 5, and Willamette Pass is up in the Cascades.',
       '<strong>Tap through to a card</strong> for its times, prices and ages, a map, our parent tip and a button for your calendar.',
       '<strong>Pick the Nutcracker date first.</strong> Eugene Ballet plays six times from December 19 to 24, and the matinees suit younger kids.']
BIG_P = 'Twelve we would plan a Eugene December around, from the Hult Center to Cottage Grove. Dates come from each host; open a card for the price and our tip.'
FOUND_WHERE = 'in Eugene, Springfield, Cottage Grove, Creswell and Pleasant Hill'
DAYS_H = 'Our perfect Christmas day in Eugene, three ways'
DAYS_P = 'Two Saturdays and a Tuesday: downtown Eugene with our kids, the tree farm and the speedway lights with the whole family, and a candlelit house for the two of us. Linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Music in the morning, Santa at the market', lede='Saturday, December 12, downtown Eugene.',
      stops=[('10 am', 'family-musical-adventures-holiday-rhythms-of-the-winter-wonderland-eugene-or', 'Holiday Rhythms of the Winter Wonderland', 'Free, no ticket needed.'),
             ('4 pm', 'photos-with-santa-and-snow-shows-at-5th-street-public-market-eugene-or', 'Santa and snow shows at 5th Street Public Market', 'Free; the snow show is at 6 pm.')],
      x=f'Up early? <a href="#{cid("breakfast-with-santa-eugene-or")}" data-card="">Breakfast with Santa</a> starts at 8:30 that morning, by donation.'),
 dict(k='family', who='With the whole family', ti='A tree farm, then the speedway lights', lede='Saturday, December 19, Pleasant Hill and Cottage Grove.',
      stops=[('10 am', 'choose-and-cut-christmas-trees-at-northern-lights-christmas-pleasant-hill-or', 'Northern Lights Christmas Tree Farm', 'Hayrides are included; open 10 to 5.'),
             ('5 pm', 'walking-in-a-winter-wonderland-at-cottage-grove-speedway-or', 'Walking in a Winter Wonderland', 'Open 5 to 10 pm that Saturday.')],
      x=f'Rather a show? <a href="#{cid("eugene-ballet-the-nutcracker-or")}" data-card="">Eugene Ballet&rsquo;s Nutcracker</a> has a 2 pm matinee that day.'),
 dict(k='couple', who='Just the two of us', ti='Candlelight and carols', lede='Tuesday, December 15. We&rsquo;d book the sitter early.',
      stops=[('5:30 pm', 'candlelight-tours-at-shelton-mcmurphey-johnson-house-eugene-or', 'Candlelight Tour of the Shelton McMurphey Johnson House', 'Tours at 5:30 and 6:30 pm.'),
             ('Later', '', 'Dinner downtown', 'The house is at 303 Willamette Street, close to downtown.')],
      x=f'Rather a concert? <a href="#{cid("the-heart-of-christmas-christmas-at-the-shedd-eugene-or")}" data-card="">The Heart of Christmas at The Shedd</a> is on December 18 and 20.'),
]
TR_H = 'Christmas train rides near Eugene'
TR_P = 'The closest Santa trains are the Candy Cane Express and A Very Grouchy Christmas Ride in Lebanon, about an hour north. Portland&rsquo;s Holiday Express is two hours up the 5.'
TRAINS = trains([TRAIN_ROWS['lebanon'], TRAIN_ROWS['grouchy'], TRAIN_ROWS['holiday']], 'Lebanon&rsquo;s two Santa trains and the steam trains in Portland.', 'Santa trains north of Eugene')
BREAK_H = 'Things to do in Eugene with kids December 26 to 30, 2026'
BREAK_P = 'The speedway lights run every night to December 31, the escape room runs into January, and A Magical Cirque Christmas plays the Hult Center on December 29.'
BREAK = auto_break(E)
CALM_P = 'For a quieter outing, the candlelight tours go room by room in hour-long time slots, and the Holiday Rhythms music morning is short and free.'
CALM = auto_calm(E)
NEAR = nb('eugene')
HIST = dict(h='The story of Christmas in Eugene',
            lede='Eugene keeps its Christmas close to its stages, its markets and the farms on the edge of town.',
            steps=[('1888', 'The Shelton McMurphey Johnson House', 'The Victorian on Willamette Street opens by candlelight in December.'),
                   ('Stage', 'Eugene Ballet', 'The company dances The Nutcracker at the Hult Center with live music by Orchestra Next.'),
                   ('Market', '5th Street Public Market', 'The market lights its tree and runs snow shows through December.'),
                   ('2026', 'This year', 'Creswell holds its 23rd Winter Lights Festival on December 12.')],
            today=[('Eugene Ballet: The Nutcracker', 'December 19 to 24.'), ('Walking in a Winter Wonderland', 'Cottage Grove, to December 31.'),
                   ('Candlelight Tours', 'December 15 and 22.'), ('Santa at 5th Street Public Market', 'weekend evenings to December 20.'),
                   ('Northern Lights Christmas Tree Farm', 'daily to December 24.')],
            kid='At 5th Street Public Market, the snow show falls at 6 pm on Fridays and Saturdays through December 19.')
HIST_FAQ = [('When is Eugene Ballet&rsquo;s Nutcracker in 2026?', 'Six performances at the Hult Center: December 19 at 2 and 7:30 pm, December 20 at 1 and 5:30 pm, December 23 at 7:30 pm and December 24 at 2 pm. Tickets start at $32.'),
            ('When is Walking in a Winter Wonderland at Cottage Grove Speedway open?', 'From 5 to 9 pm on the speedway&rsquo;s listed nights, every night from December 17 to 31, with Saturday, December 19 open until 10 pm. The host lists no price.'),
            ('Which towns does this guide cover?', 'Eugene and Springfield, with Cottage Grove, Creswell, Veneta, Pleasant Hill and the McKenzie and Willamette Pass areas. Salem and Corvallis have their own guide.'),
            ('What is free at Christmas in Eugene?', 'Santa photos and snow shows at 5th Street Public Market, Santa&rsquo;s Wonderland at Bass Pro Shops, the Holiday Rhythms music morning and Stained Glass and Candlelight at the Cottage Grove Museum are free.')]
EXTRA_SQL = []
