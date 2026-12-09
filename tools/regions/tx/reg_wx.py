from ev_tx_all import pick
from reg_tx_base import TX, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('wx'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): "waxahachie christmas parade 2026" (578 impressions, position 4.8) and the
# Midlothian, Lancaster, Ennis and Duncanville parades lead, nearly all already over. Our Bethlehem Revisited page wins
# its name (position 6.3, with clicks), so it stays out of the descriptions (guideSkip). This guide leads with the
# Historic Waxahachie Christmas Tour of Homes; its weekend page with Christmas on the Farm at Penn Farm in Cedar Hill.
R = dict(TX, key='waxahachie-cedar-hill', lat=32.52, lng=-96.85, path=G.format('waxahachie-cedar-hill'), name='Waxahachie, Cedar Hill and Ellis County',
         short='Waxahachie', say='Waxahachie and Cedar Hill', **{'in': 'in Waxahachie, Cedar Hill and Ellis County'},
         h1='Christmas Events in Waxahachie, Cedar Hill and Ellis County for Kids, Families and Couples (2026)',
         seo_title='Waxahachie and Cedar Hill Christmas Events 2026 for Kids',
         seo_desc='Christmas events in Waxahachie, Cedar Hill, Midlothian, Lancaster and Ennis: the Tour of Homes, Penn Farm, a Wonka Land parade and free nights, checked.',
         towns=['Waxahachie', 'Cedar Hill', 'Midlothian', 'Lancaster', 'DeSoto', 'Duncanville', 'Ennis'],
         picks=['historic-waxahachie-christmas-tour-of-homes-tx', 'bethlehem-revisited-waxahachie-tx', '71st-annual-christmas-festival-and-parade-wonka-land-lancaster-tx',
                'christmas-on-the-farm-at-cedar-hill-state-park-penn-farm-tx', 'downtown-christmas-carriage-rides-for-casa-waxahachie-tx', 'christmas-path-of-lights-at-newman-international-academy-cedar-hill-tx',
                'merry-and-bright-santa-photos-and-carriage-rides-at-midlothian-city-hall-tx', 'rudolph-the-red-nosed-reindeer-jr-at-back-porch-theatre-midlothian-tx', 'christmas-candlelight-string-quartet-in-downtown-ennis-tx',
                'ennis-jingle-jump-and-putt-at-north-plaza-tx', 'an-evening-of-elegance-sounds-of-the-season-chamber-music-concert-desoto-tx', 'cookies-with-santa-at-the-duncanville-recreation-center-tx'],
         nb=nb('waxahachie-cedar-hill'),
         faq_events=['historic-waxahachie-christmas-tour-of-homes-tx', 'bethlehem-revisited-waxahachie-tx', '71st-annual-christmas-festival-and-parade-wonka-land-lancaster-tx',
                     'christmas-on-the-farm-at-cedar-hill-state-park-penn-farm-tx', 'christmas-path-of-lights-at-newman-international-academy-cedar-hill-tx', 'downtown-christmas-carriage-rides-for-casa-waxahachie-tx'])

LEDE = ('South of Dallas, Christmas is old houses, courthouse squares and a lot of free evenings. Historic Waxahachie opens five private homes for its Christmas Tour on December 12 and 13, '
        'Bethlehem Revisited walks families through a recreated village on its last weekend, and Lancaster turns its 71st Christmas parade into Wonka Land on December 12. '
        'In Cedar Hill there is Christmas on the Farm at Penn Farm and a free Path of Lights, and Midlothian has Santa and carriage rides at city hall. We checked every event on its organizer&rsquo;s page; past ones are gone.')
WHO = [('With our kids', 'Free <a href="/christmas-events/merry-and-bright-santa-photos-and-carriage-rides-at-midlothian-city-hall-tx">Santa photos and carriage rides</a> at Midlothian City Hall on December 12, 18 or 19.'),
       ('With the grandparents and cousins', 'The <a href="/christmas-events/historic-waxahachie-christmas-tour-of-homes-tx">Christmas Tour of Homes</a> in Waxahachie, five houses over an afternoon.'),
       ('Just the two of us', 'A candlelit string quartet in <a href="/christmas-events/christmas-candlelight-string-quartet-in-downtown-ennis-tx">downtown Ennis</a> on Saturday, December 12.')]
HOW_H = 'How we&rsquo;d plan a Christmas south of Dallas with this guide'
HOW = ['<strong><a href="#find">Choose a town to start</a></strong>. Cedar Hill, DeSoto, Duncanville and Lancaster are the Best Southwest cities; Waxahachie, Midlothian and Ennis are farther south in Ellis County.',
       '<strong>Open an event</strong> for the times, the price, the ages and a map, with our parent note and a calendar button.',
       '<strong>Keep December 12 free.</strong> The Tour of Homes, the Lancaster parade, Penn Farm, Midlothian&rsquo;s Santa and the Ennis quartet all fall on that Saturday.']
BIG_P = 'The twelve we would plan around from Cedar Hill down to Ennis. The dates match each organizer&rsquo;s page; open a card for the price and our note.'
FOUND_WHERE = 'in Waxahachie, Cedar Hill, Midlothian, Lancaster, DeSoto, Duncanville and Ennis'
DAYS_H = 'Our perfect Christmas day south of Dallas, three ways'
DAYS_P = 'The big Saturday with our kids, an Ellis County afternoon with the whole family, and an evening in Ennis for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A farm, a Wonka parade and Santa', lede='Saturday, December 12, Cedar Hill, Lancaster and Midlothian.',
      stops=[('10 am', 'christmas-on-the-farm-at-cedar-hill-state-park-penn-farm-tx', 'Christmas on the Farm at Penn Farm', 'Free with the state park entry, 10 am to 2 pm.'),
             ('1 pm', '71st-annual-christmas-festival-and-parade-wonka-land-lancaster-tx', 'Lancaster Wonka Land parade', 'Free; the parade starts at 1 pm.'),
             ('Afternoon', 'merry-and-bright-santa-photos-and-carriage-rides-at-midlothian-city-hall-tx', 'Santa and carriage rides in Midlothian', 'Free, 1 to 4 pm.')],
      x=f'Closer to Duncanville? <a href="#{cid("cookies-with-santa-at-the-duncanville-recreation-center-tx")}" data-card="">Cookies with Santa</a> is free there from 10 am to 1 pm.'),
 dict(k='family', who='With the whole family', ti='Old houses, then Bethlehem', lede='Saturday, December 12 or Sunday, December 13, Waxahachie.',
      stops=[('1 pm', 'historic-waxahachie-christmas-tour-of-homes-tx', 'Christmas Tour of Homes', 'Tickets from $12.51; 1 to 7 pm.'),
             ('6 pm', 'bethlehem-revisited-waxahachie-tx', 'Bethlehem Revisited', 'Free, 6 to 9 pm, its last weekend.')],
      x=f'Rather a ride? The <a href="#{cid("downtown-christmas-carriage-rides-for-casa-waxahachie-tx")}" data-card="">downtown carriage rides</a> run Friday and Saturday evenings for CASA.'),
 dict(k='couple', who='Just the two of us', ti='Candlelight music downtown', lede='Saturday, December 12, Ennis.',
      stops=[('7 pm', 'christmas-candlelight-string-quartet-in-downtown-ennis-tx', 'Christmas Candlelight String Quartet', 'Downtown Ennis, 7 to 8:30 pm.')],
      x=f'Another night? <a href="#{cid("an-evening-of-elegance-sounds-of-the-season-chamber-music-concert-desoto-tx")}" data-card="">An Evening of Elegance</a> in DeSoto is a free chamber concert on December 18.'),
]
TR_H = 'Christmas train rides near Waxahachie and Cedar Hill'
TR_P = 'The nearest Santa train is Grapevine&rsquo;s North Pole Express, about 45 minutes north. The Polar Express in Palestine is a longer drive southeast.'
TRAINS = trains([TRAIN_ROWS['grapevine'], TRAIN_ROWS['palestine'], TRAIN_ROWS['denison']], 'The Santa trains within a drive of Ellis County.', ti='Santa trains within a drive of Waxahachie')
BREAK_H = 'Things to do around Waxahachie with kids December 26 to 30, 2026'
BREAK_P = 'Most events here end before Christmas, so the week after is a good time for the Dallas and Fort Worth guides.'
BREAK = auto_break(E)
CALM_P = 'Short and quiet: the pajama storytime at O&rsquo;Brien&rsquo;s Bookshop in Midlothian is an hour on December 21, and the Sims Library in Waxahachie has its Winterfest on December 15.'
CALM = auto_calm(E)
NEAR = nb('waxahachie-cedar-hill')
HIST = dict(h='The story of Christmas south of Dallas',
            lede='The county seats and old downtowns here make the most of their buildings in December.',
            steps=[('8th tour', 'Christmas Tour of Homes', 'Historic Waxahachie, Inc. opens five private homes on December 12 and 13.'),
                   ('Village', 'Bethlehem Revisited', 'A recreated Bethlehem behind Central Presbyterian Church, free, December 11 to 13.'),
                   ('71st parade', 'Lancaster Christmas Festival', 'This year the parade is Wonka Land, on Saturday, December 12.'),
                   ('2026', 'This year', 'Penn Farm at Cedar Hill State Park holds Christmas on the Farm on December 12.')],
            today=[('Christmas Tour of Homes', 'Waxahachie, December 12 and 13.'), ('Bethlehem Revisited', 'Waxahachie, December 11 to 13.'),
                   ('Christmas Path of Lights', 'Cedar Hill, December 15 to 17.'), ('Rudolph the Red-Nosed Reindeer JR.', 'Midlothian, December 16 to 18.'),
                   ('12 Days Till Christmas', 'Lancaster, December 14 to 24.')],
            kid='At the Alan E. Sims Recreation Center in Cedar Hill on Friday, December 18, the Candy Cane and Cocoa celebration is free from 6 to 7:30 pm.')
HIST_FAQ = [('When is the Waxahachie Christmas Tour of Homes in 2026?', 'Saturday and Sunday, December 12 and 13, 2026, from 1 to 7 pm both days. Tickets are sold on Eventbrite from $12.51, per Historic Waxahachie, Inc.'),
            ('When is the Lancaster Christmas parade?', 'Saturday, December 12, 2026. The 71st Christmas Festival and Parade has a Wonka Land theme; the parade starts at 1 pm and it is free to attend.'),
            ('Which towns does this guide cover?', 'Waxahachie, Midlothian and Ennis in Ellis County, and Cedar Hill, DeSoto, Duncanville and Lancaster in southern Dallas County. Dallas and Fort Worth have their own city guides.'),
            ('What is free at Christmas around Waxahachie?', 'Bethlehem Revisited, the Lancaster parade, the Cedar Hill Path of Lights and Candy Cane and Cocoa, Santa and carriage rides in Midlothian, and the Ennis Jingle, Jump and Putt.')]
EXTRA_SQL = []
