from ev_ny_all import pick
from reg_ny_base import NY, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('westchester-hudson-valley'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Yonkers town page leads (937 impressions, 16 clicks), then event pages that
# already win their own names: Santa at Ridge Hill (920, 42 clicks, position 6.4), Watt Christmas Wonderland in Goshen (546, 5,
# 7.2), Untermyer Gardens' illumination (536, 7, 8.0), Muscoot Farm's holiday nights (129, 5, 7.4). LEGOLAND New York's Holiday
# Bricktacular (393, 6 clicks, position 8.0 on the 28 days, 8.3 for its own name) and the Tarrytown and Sleepy Hollow Winter Stroll
# (224, 4, 8.3) sit past 8. The guide leads with LEGOLAND's Holiday Bricktacular; the weekend page with the Sleepy Hollow Winter
# Stroll. Ridge Hill, Watt, Untermyer and Muscoot stay out of the description (guideSkip).
R = dict(NY, key='westchester-hudson-valley', lat=41.10, lng=-73.90, path=G.format('westchester-hudson-valley'), name='Westchester and the Hudson Valley',
         short='Westchester', say='Westchester and the Hudson Valley', **{'in': 'in Westchester and the Hudson Valley'},
         h1='Christmas Events in Yonkers, Tarrytown and the Hudson Valley for Kids, Families and Couples (2026)',
         seo_title='Westchester and Hudson Valley Christmas Events 2026',
         seo_desc='Christmas events in Westchester and the Hudson Valley: LEGOLAND Holiday Bricktacular, the Sleepy Hollow Winter Stroll, train shows in Katonah and Chappaqua.',
         towns=['Yonkers', 'New Rochelle', 'Mamaroneck', 'White Plains', 'Tarrytown', 'Sleepy Hollow', 'Chappaqua', 'Katonah', 'Orangeburg', 'Monroe', 'Goshen'],
         picks=['holiday-bricktacular-at-legoland-new-york-goshen-ny', 'grand-holiday-illumination-at-untermyer-gardens-yonkers-ny', 'tarrytown-and-sleepy-hollow-winter-stroll-ny',
                'dickenss-christmas-carol-at-old-dutch-church-sleepy-hollow-ny', 'christmas-at-sunnyside-tarrytown-ny', 'holidays-on-the-hill-train-show-at-lasdon-park-katonah-ny',
                'the-great-holiday-train-show-at-the-new-castle-historical-society-chappaqua-ny', 'watt-christmas-wonderland-drive-through-lights-goshen-ny',
                'the-santa-claus-experience-and-tree-lighting-at-harbor-island-park-mamaroneck-ny', 'holiday-nights-on-the-farm-at-muscoot-farm-katonah-ny',
                'orangeburg-holiday-parade-ny', 'new-rochelle-holiday-market-ny'],
         nb=nb('westchester-hudson-valley'),
         faq_events=['holiday-bricktacular-at-legoland-new-york-goshen-ny', 'grand-holiday-illumination-at-untermyer-gardens-yonkers-ny', 'tarrytown-and-sleepy-hollow-winter-stroll-ny',
                     'dickenss-christmas-carol-at-old-dutch-church-sleepy-hollow-ny', 'holidays-on-the-hill-train-show-at-lasdon-park-katonah-ny',
                     'the-great-holiday-train-show-at-the-new-castle-historical-society-chappaqua-ny'])

LEDE = ('North of the city line, December slows down a little. Untermyer Gardens in Yonkers lights its Walled Garden every evening to January 3, free and with no reservation, '
        'Tarrytown and Sleepy Hollow run free trolleys between the two villages for their Winter Stroll, and Historic Hudson Valley stages Dickens inside the Old Dutch Church. '
        'Up in Katonah and Chappaqua, two model train shows run through the holidays, and across the river LEGOLAND New York in Goshen dresses the park for Holiday Bricktacular. '
        'We checked every listing on the host&rsquo;s own site.')
WHO = [('With our kids', 'A day at <a href="/christmas-events/holiday-bricktacular-at-legoland-new-york-goshen-ny">Holiday Bricktacular at LEGOLAND New York</a>, with LEGO Santa and the Glice rink.'),
       ('With the grandparents and cousins', 'The free <a href="/christmas-events/grand-holiday-illumination-at-untermyer-gardens-yonkers-ny">Grand Holiday Illumination at Untermyer Gardens</a>, with hot chocolate most evenings.'),
       ('Just the two of us', '<a href="/christmas-events/dickenss-christmas-carol-at-old-dutch-church-sleepy-hollow-ny">Dickens&rsquo;s Christmas Carol at the Old Dutch Church</a>, then dinner in Tarrytown.')]
HOW_H = 'How we&rsquo;d use this guide for a Westchester and Hudson Valley Christmas'
HOW = ['<strong><a href="#find">Start with the town filter</a></strong>. Yonkers, New Rochelle and Mamaroneck sit just above the Bronx; Tarrytown, Chappaqua and Katonah are up the Hudson and Harlem Metro-North lines; Orangeburg, Monroe and Goshen are across the river.',
       '<strong>Open any card</strong> for times, prices, ages, a map, our note for parents and a calendar link.',
       '<strong>Get the historic site tickets ahead.</strong> Sunnyside and the Old Dutch Church sell by date and time, and the Lasdon train show sells timed slots.']
BIG_P = 'Our twelve for a December north of the city, from the gardens in Yonkers to the LEGO park in Goshen. Each date was matched to its organizer; tap any card for prices and our note.'
FOUND_WHERE = 'in Yonkers, New Rochelle, Tarrytown, Sleepy Hollow, Chappaqua, Katonah, Orangeburg and Goshen'
DAYS_H = 'Our perfect Christmas day in Westchester and the Hudson Valley, three ways'
DAYS_P = 'A Saturday of trains and garden lights with our kids, a Sleepy Hollow Saturday with the whole family, and a Friday night in Yonkers for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A glasshouse train show, then the garden lights', lede='Saturday, December 12, Katonah and Yonkers.',
      stops=[('10 am', 'holidays-on-the-hill-train-show-at-lasdon-park-katonah-ny', 'Holidays on the Hill Train Show', 'Timed slots in the Glass House Conservatory at Lasdon Park.'),
             ('4:30 pm', 'grand-holiday-illumination-at-untermyer-gardens-yonkers-ny', 'Grand Holiday Illumination', 'Free, no reservation; open to 8 pm.')],
      x=f'In Rockland instead? The <a href="#{cid("orangeburg-holiday-parade-ny")}" data-card="">Orangeburg Holiday Parade</a> steps off at 6 pm, free.'),
 dict(k='family', who='With the whole family', ti='Saint Nicholas, then Dickens in a church', lede='Saturday, December 19, Tarrytown and Sleepy Hollow.',
      stops=[('10 am', 'christmas-at-sunnyside-tarrytown-ny', 'Christmas at Sunnyside', 'Crafts, stories and Saint Nicholas at Washington Irving&rsquo;s home; $30 in advance.'),
             ('2 pm', 'dickenss-christmas-carol-at-old-dutch-church-sleepy-hollow-ny', 'Dickens&rsquo;s Christmas Carol', 'In the Old Dutch Church; more shows at 3:30 and 5.')],
      x=f'Rather a train show? <a href="#{cid("the-great-holiday-train-show-at-the-new-castle-historical-society-chappaqua-ny")}" data-card="">The Great Holiday Train Show</a> in Chappaqua is open 11 am to 3 pm.'),
 dict(k='couple', who='Just the two of us', ti='Opening night at Untermyer', lede='Friday, December 11, Yonkers.',
      stops=[('5:30 pm', 'grand-holiday-illumination-at-untermyer-gardens-yonkers-ny', 'Grand Holiday Illumination opening', 'The lighting ceremony with the Mayor of Yonkers; free.'),
             ('Later', '', 'Dinner nearby', 'Downtown Yonkers is a short drive south along North Broadway.')],
      x=f'A different Friday? <a href="#{cid("holiday-nights-on-the-farm-at-muscoot-farm-katonah-ny")}" data-card="">Holiday Nights on the Farm at Muscoot</a> is December 18, 5 to 8 pm.'),
]
TR_H = 'Christmas train rides near Westchester and the Hudson Valley'
TR_P = 'The Polar Express runs from Kingston on the Catskill Mountain Railroad, up the Hudson in Ulster County. Closer in, the train shows in Katonah and Chappaqua are on this page.'
TRAINS = trains([TRAIN_ROWS['kingston'], TRAIN_ROWS['nostalgia']], 'Kingston and the city subway.', 'Christmas trains near the Hudson Valley')
BREAK_H = 'Things to do in Westchester and the Hudson Valley with kids December 26 to 30, 2026'
BREAK_P = 'Untermyer stays lit to January 3, the Lasdon and Chappaqua train shows run through the holiday week, and LEGOLAND keeps Holiday Bricktacular going to January 2.'
BREAK = auto_break(E)
CALM_P = 'For a quieter outing, the Chappaqua train show is in the rooms of a historic house, and Santa&rsquo;s mailbox at White Plains City Hall takes letters to December 13.'
CALM = auto_calm(E)
NEAR = nb('westchester-hudson-valley')
HIST = dict(h='The story of Christmas in Westchester and the Hudson Valley',
            lede='The valley&rsquo;s December leans on its history: Washington Irving&rsquo;s home, an old Dutch church and the walled garden at Untermyer.',
            steps=[('Author', 'Sunnyside', 'Historic Hudson Valley opens Washington Irving&rsquo;s home in Tarrytown for Christmas weekends with Saint Nicholas.'),
                   ('Church', 'Old Dutch Church', 'Dickens&rsquo;s Christmas Carol is staged inside the Sleepy Hollow church, three shows a day.'),
                   ('Gardens', 'Untermyer Gardens', 'The Grand Holiday Illumination lights the Walled Garden in Yonkers, free, every night but Christmas.'),
                   ('2026', 'This year', 'The Tarrytown and Sleepy Hollow Winter Stroll is in its 6th year, with free trolleys between the villages.')],
            today=[('Grand Holiday Illumination', 'Yonkers, to January 3.'), ('Holiday Bricktacular', 'LEGOLAND New York, to January 2.'),
                   ('Holidays on the Hill', 'Katonah, to December 31.'), ('The Great Holiday Train Show', 'Chappaqua, to January 3.'),
                   ('Watt Christmas Wonderland', 'Goshen, nightly to December 27.')],
            kid='At the Chappaqua train show, look for the Pere Marquette 1225 going around the North Pole and a Metro-North engine rolling through a holiday village.')
HIST_FAQ = [('Is the Untermyer Gardens holiday illumination free?', 'Yes. The conservancy says the Grand Holiday Illumination is free with no tickets or reservations, nightly December 11, 2026 to January 3, 2027, 4:30 to 8 pm, closed December 25.'),
            ('When is the Tarrytown and Sleepy Hollow Winter Stroll?', 'Saturday, December 12, 2026, 1 to 5 pm, in both villages. Two free trolleys loop between Tarrytown Music Hall, Beekman Avenue and the Morse School craft pop-up.'),
            ('Which towns does this guide cover?', 'Yonkers, New Rochelle, Mamaroneck, White Plains, Tarrytown, Sleepy Hollow, Chappaqua and Katonah in Westchester, Orangeburg in Rockland, and Monroe and Goshen in Orange County.'),
            ('What is free at Christmas in Westchester?', 'The Untermyer illumination, the Orangeburg Holiday Parade and the Winter Stroll trolleys are free; check each card for times and anything extra.')]
EXTRA_SQL = []
