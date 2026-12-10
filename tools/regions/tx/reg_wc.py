import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fin'))
from ev_fin import pick
from reg_tx2_base import TX, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('waco-killeen'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): in Central Texas the Waco town page had 810 impressions (21 clicks) and its weekend
# page ranks too; Killeen's had 574 (17), Temple's 301. By event: Nature in Lights at Fort Hood (its page 2,536 impressions, 12
# clicks at 7.3) and the Salado Trail of Lights (513 impressions, 48 clicks at 6.2) win their own names and stay out of the
# description (guideSkip), as do the parades (Temple's is over; Killeen's page wins "killeen christmas parade 2026" at 3.8).
# "waco christmas parade" and "waco wonderland" are past. "Waco" leads the title; the guide leads with Wild Lights at the Cameron
# Park Zoo, the weekend page with Christmas at the Silos.
R = dict(TX, key='waco-killeen', lat=31.30, lng=-97.40, path=G.format('waco-killeen'), name='Waco, Temple and Killeen',
         short='Waco', say='Waco, Temple and Killeen', **{'in': 'in Waco, Temple and Killeen'},
         h1='Christmas Events in Waco, Temple and Killeen for Kids, Families and Couples (2026)',
         seo_title='Waco, Temple and Killeen Christmas Events 2026 for Kids',
         seo_desc='Christmas events in Waco, Temple, Killeen, Salado and Harker Heights: Wild Lights at the zoo, Christmas at the Silos and the Temple ice rink, each checked.',
         towns=['Waco', 'Woodway', 'McGregor', 'Hewitt', 'Salado', 'Temple', 'Killeen', 'Harker Heights', 'Nolanville', 'Fort Hood', 'Gatesville', 'Lampasas', 'Cameron'],
         picks=['wild-lights-waco-tx', 'christmas-at-the-silos-waco-tx', 'rink-on-the-rails-downtown-temple-tx',
                'nature-in-lights-fort-hood-tx', 'christmas-trail-of-lights-at-tablerock-park-in-salado-tx', '66th-annual-salado-christmas-stroll-tx',
                'christmas-with-the-critters-at-cameron-park-zoo-waco-tx', '63rd-annual-christmas-parade-killeen-tx', 'the-nutcracker-ballet-at-the-cultural-activities-center-temple-tx',
                'christmas-at-the-mayborn-waco-tx', 'christmas-in-mcgregor-tx', 'a-christmas-carol-at-tablerocks-goodnight-amphitheater-salado-tx'],
         nb=nb('waco-killeen'),
         faq_events=['wild-lights-waco-tx', 'christmas-at-the-silos-waco-tx', 'rink-on-the-rails-downtown-temple-tx',
                     '66th-annual-salado-christmas-stroll-tx', 'christmas-with-the-critters-at-cameron-park-zoo-waco-tx', 'acw-family-day-winter-wonderland-at-art-center-waco-tx'])

LEDE = ('Along I-35 between Dallas and Austin, Central Texas keeps a full December. Wild Lights fills the Cameron Park Zoo in Waco every night to December 30, and Christmas at the Silos runs its last weekends through December 19. '
        'Temple opens Rink on the Rails downtown on December 11, Salado walks its 66th Christmas Stroll and lights the Tablerock trail to New Year&rsquo;s Eve, and Killeen&rsquo;s 63rd Christmas parade steps off at 6 pm on December 12. '
        'We checked each listing on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'An evening walk through <a href="/christmas-events/wild-lights-waco-tx">Wild Lights</a> at the Cameron Park Zoo; last entry is 8 pm.'),
       ('With the grandparents and cousins', 'A slow afternoon on the <a href="/christmas-events/66th-annual-salado-christmas-stroll-tx">Salado Christmas Stroll</a>, shops and Santa along Main Street.'),
       ('Just the two of us', 'An evening skate at <a href="/christmas-events/rink-on-the-rails-downtown-temple-tx">Rink on the Rails</a> in downtown Temple.')]
HOW_H = 'How we&rsquo;d use this guide in Central Texas'
HOW = ['<strong><a href="#find">Pick your town first</a></strong>. Waco, Woodway, Hewitt and McGregor are at the north end, Salado and Temple in the middle, and Killeen, Harker Heights, Nolanville, Fort Hood and Gatesville to the west.',
       '<strong>Open a card</strong> for the hours, the price or the word free when the host says so, the ages and a map, with our note.',
       '<strong>Buy zoo and theater tickets ahead.</strong> Christmas with the Critters at the zoo is ticketed by the evening, and the Nutcracker runs in Temple and Killeen sell by the seat.']
BIG_P = 'The twelve we would drive Central Texas for, from Waco down to Killeen. Every date matches the host&rsquo;s own page; open a card for the price and our note.'
FOUND_WHERE = 'in Waco, Woodway, McGregor, Hewitt, Salado, Temple, Killeen, Harker Heights, Nolanville, Fort Hood, Gatesville, Lampasas and Cameron'
DAYS_H = 'Our perfect Christmas day in Central Texas, three ways'
DAYS_P = 'A Waco Saturday with our kids, Salado and Temple with the whole family, and an evening in Killeen for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Art, a museum and the zoo lights', lede='Saturday, December 12, Waco.',
      stops=[('10 am', 'acw-family-day-winter-wonderland-at-art-center-waco-tx', 'ACW Family Day at Art Center Waco', 'Free, 10 am to 1 pm.'),
             ('Late morning', 'christmas-at-the-mayborn-waco-tx', 'Christmas at the Mayborn', 'Included with museum admission, 10 am to 2 pm.'),
             ('6 pm', 'wild-lights-waco-tx', 'Wild Lights at the Cameron Park Zoo', 'Last entry 8 pm.')],
      x=f'Also downtown: <a href="#{cid("christmas-at-central-national-bank-waco-tx")}" data-card="">Christmas at Central National Bank</a> is free that morning.'),
 dict(k='family', who='With the whole family', ti='Salado&rsquo;s stroll, then a Nutcracker', lede='Saturday, December 12, Salado and Temple.',
      stops=[('10 am', '66th-annual-salado-christmas-stroll-tx', 'Salado Christmas Stroll', 'Main Street, from 10 am.'),
             ('12:30 pm', 'the-nutcracker-ballet-at-the-cultural-activities-center-temple-tx', 'The Nutcracker in Temple', 'The matinee at the Cultural Activities Center; $20 a ticket.'),
             ('Evening', 'christmas-trail-of-lights-at-tablerock-park-in-salado-tx', 'Christmas Trail of Lights at Tablerock', 'Entry by donation, 6 to 9 pm.')],
      x=f'Rather skate? <a href="#{cid("rink-on-the-rails-downtown-temple-tx")}" data-card="">Rink on the Rails</a> in downtown Temple opened December 11.'),
 dict(k='couple', who='Just the two of us', ti='A comedy, then the parade', lede='Saturday, December 12, Killeen. We&rsquo;d book the sitter early.',
      stops=[('6 pm', '63rd-annual-christmas-parade-killeen-tx', '63rd Annual Christmas Parade', 'Free, 6 to 9 pm.'),
             ('7:30 pm', 'the-santa-switch-at-central-texas-theatre-killeen-tx', 'The Santa Switch', 'At Central Texas Theatre; $18 to $25.')],
      x=f'Rather drive the lights? <a href="#{cid("nature-in-lights-fort-hood-tx")}" data-card="">Nature In Lights</a> at Fort Hood is $25 a car.'),
]
TR_H = 'Christmas train rides near Waco and Temple'
TR_P = 'The closest Santa trains are the North Pole Flyer from Bertram, west of Georgetown, and Santa&rsquo;s North Pole Express in Grapevine, up I-35 toward Dallas.'
TRAINS = trains(['bertram', 'grapevine'], 'Each ride&rsquo;s page has its dates, prices and seats.', ti='Santa trains up and down I-35')
BREAK_H = 'Things to do in Central Texas with kids December 26 to 30, 2026'
BREAK_P = 'Wild Lights runs to December 30, Rink on the Rails to January 3, Nature In Lights to January 3 and the Salado trail to December 31.'
BREAK = auto_break(E)
CALM_P = 'The Harker Heights and Hewitt library crafts and the Salado library programs are small and short, a quieter pick for little ones.'
CALM = auto_calm(E)
NEAR = nb('waco-killeen')
HIST = dict(h='The story of Christmas in Central Texas',
            lede='Waco, Temple, Salado and Killeen sit within an hour of each other on I-35, and each keeps its own December tradition.',
            steps=[('66 years', 'The Salado Christmas Stroll', 'Salado holds its 66th Christmas Stroll this year, on December weekends along Main Street.'),
                   ('63 years', 'Killeen&rsquo;s parade', 'Killeen&rsquo;s 63rd annual Christmas parade steps off at 6 pm on December 12.'),
                   ('The zoo', 'Wild Lights', 'The Cameron Park Zoo in Waco lights its paths every night from November 27 to December 30.'),
                   ('2026', 'This year', 'Temple opens Rink on the Rails downtown from December 11 to January 3.')],
            today=[('Wild Lights', 'Waco, nightly to December 30.'), ('Christmas at the Silos', 'Waco, weekends to December 19.'),
                   ('Rink on the Rails', 'Temple, to January 3.'), ('Christmas Trail of Lights', 'Salado, to December 31.'),
                   ('Nature In Lights', 'Fort Hood, to January 3.')],
            kid='At Wild Lights, the zoo&rsquo;s animals are made of lights. See how many you can name before the last entry at 8 pm.')
HIST_FAQ = [('How much is Wild Lights at the Cameron Park Zoo?', '$13 for adults and $10 for children, or $11 and $8 for members, per the zoo. It runs nightly to December 30, 2026, with last entry at 8 pm.'),
            ('When is Christmas at the Silos in 2026?', 'On weekends through Saturday, December 19, 2026; the host lists the day and evening times and tickets for each date.'),
            ('Which towns does this guide cover?', 'Waco, Woodway, McGregor, Hewitt, Salado, Temple, Killeen, Harker Heights, Nolanville, Fort Hood, Gatesville, Lampasas and Cameron.'),
            ('Is there an ice rink in Temple at Christmas?', 'Yes. Rink on the Rails opens in downtown Temple from December 11, 2026 to January 3, 2027; prices are on the host&rsquo;s page.')]
EXTRA_SQL = []
