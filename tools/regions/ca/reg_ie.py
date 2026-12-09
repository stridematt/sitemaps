from ev_ca_all import pick
from reg_ca_base import CA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('ie'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): Ontario's Reindeer Run (~250 impressions) and parade (~235, past),
# Rancho Cucamonga's Victoria Gardens lights and Santa, "polar express inland empire" (19). Rancho Cucamonga and Ontario
# are the names people use; "Inland Empire" is the region word, so the title leads with it.
R = dict(CA, key='inland-empire', lat=34.10, lng=-117.50, path=G.format('inland-empire'), name='Rancho Cucamonga and the Inland Empire',
         short='Inland Empire', say='Rancho Cucamonga and the Inland Empire', **{'in': 'in Rancho Cucamonga and the Inland Empire'},
         h1='Christmas Events in Rancho Cucamonga and the Inland Empire for Kids, Families and Couples (2026)',
         seo_title='Inland Empire Christmas Events 2026: Kids and Family Activities',
         seo_desc='Christmas events in the Inland Empire: the Ontario Reindeer Run, Snow Much Fun Day in Rancho Cucamonga and the Greenspot Farms hayride, each checked.',
         towns=['Rancho Cucamonga', 'Ontario', 'Chino Hills', 'Chino', 'Fontana', 'San Bernardino', 'Mentone', 'Lake Arrowhead', 'Montclair', 'Upland'],
         picks=['5k-reindeer-run-and-rudolphs-dash-ontario-ca', 'snow-much-fun-day-rancho-cucamonga-ca', 'lighted-christmas-hayride-and-santa-at-greenspot-farms-mentone-ca',
                'guasti-holiday-walk-of-lights-at-cucamonga-guasti-regional-park-ontario-ca', 'miracle-on-court-street-ice-skating-and-lights-san-bernardino-ca', 'festival-of-winter-fontana-ca',
                'santa-at-lake-arrowhead-village-ca', '34th-annual-chino-hills-boat-parade-ca', 'storytime-with-mrs-claus-at-victoria-gardens-rancho-cucamonga-ca', 'community-sing-along-on-euclid-avenue-ontario-ca'],
         nb=nb('inland-empire'),
         faq_events=['5k-reindeer-run-and-rudolphs-dash-ontario-ca', 'snow-much-fun-day-rancho-cucamonga-ca', 'lighted-christmas-hayride-and-santa-at-greenspot-farms-mentone-ca',
                     'guasti-holiday-walk-of-lights-at-cucamonga-guasti-regional-park-ontario-ca', 'festival-of-winter-fontana-ca', 'santa-at-lake-arrowhead-village-ca'])

LEDE = ('The Inland Empire packs a lot into one Saturday: on December 12 there is the Reindeer Run in Ontario in the morning, sledding at Snow Much Fun Day in Rancho Cucamonga, and a free Festival of Winter in Fontana. '
        'Most nights through December 23 Greenspot Farms in Mentone runs a lighted hayride with Santa, and San Bernardino has ice skating and lights on Court Street through December 20. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'Sledding at <a href="/christmas-events/snow-much-fun-day-rancho-cucamonga-ca">Snow Much Fun Day</a> in Rancho Cucamonga, with a $10 wristband, then storytime with Mrs. Claus at Victoria Gardens.'),
       ('With the grandparents and cousins', 'A lighted hayride with Santa at <a href="/christmas-events/lighted-christmas-hayride-and-santa-at-greenspot-farms-mentone-ca">Greenspot Farms</a> in Mentone; admission is free.'),
       ('Just the two of us', 'An evening walk through the <a href="/christmas-events/guasti-holiday-walk-of-lights-at-cucamonga-guasti-regional-park-ontario-ca">Guasti Holiday Walk of Lights</a> in Ontario.')]
HOW_H = 'How we&rsquo;d plan an Inland Empire Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. Pick a town: Rancho Cucamonga, Ontario and Chino to the west, Fontana and San Bernardino in the middle, the mountains above.',
       '<strong>Open an event</strong>. Tap an event for its times, prices, ages and map, plus our note for parents and a calendar button.',
       '<strong>Plan around Saturday, December 12.</strong> The Reindeer Run, Snow Much Fun Day and the Fontana festival all fall on that one day.']
BIG_P = 'The ten we would build an Inland Empire December around, from Ontario to Lake Arrowhead. Each date matches the organizer&rsquo;s site; tap a card for prices and our note.'
FOUND_WHERE = 'in Rancho Cucamonga, Ontario, Chino, Chino Hills, Fontana, San Bernardino, Mentone and Lake Arrowhead'
DAYS_H = 'Our perfect Christmas day in the Inland Empire, three ways'
DAYS_P = 'Two Saturdays and a weeknight: Rancho Cucamonga with our kids, Ontario with the whole family, and Mentone for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Snow and Mrs. Claus', lede='Saturday, December 12, Rancho Cucamonga.',
      stops=[('11 am', 'storytime-with-mrs-claus-at-victoria-gardens-rancho-cucamonga-ca', 'Storytime with Mrs. Claus at Victoria Gardens', 'Free, 11 am to 1 pm.'),
             ('1 pm', 'snow-much-fun-day-rancho-cucamonga-ca', 'Snow Much Fun Day', 'Sledding and snow play with a $10 wristband, until 3.')],
      x=f'Rather run? The <a href="#{cid("5k-reindeer-run-and-rudolphs-dash-ontario-ca")}" data-card="">Reindeer Run and Rudolph&rsquo;s Dash</a> in Ontario is that morning.'),
 dict(k='family', who='With the whole family', ti='Carols on Euclid Avenue', lede='Saturday, December 19, Ontario.',
      stops=[('Breakfast', 'breakfast-with-santa-at-dave-and-busters-ontario-ca', 'Breakfast with Santa at Dave and Buster&rsquo;s', 'In Ontario.'),
             ('6 pm', 'community-sing-along-on-euclid-avenue-ontario-ca', 'Community Sing-Along on Euclid Avenue', 'Free.')],
      x=f'Rather lights? The <a href="#{cid("guasti-holiday-walk-of-lights-at-cucamonga-guasti-regional-park-ontario-ca")}" data-card="">Guasti Walk of Lights</a> is open that evening.'),
 dict(k='couple', who='Just the two of us', ti='A hayride under the lights', lede='Any night through December 23.',
      stops=[('Evening', 'lighted-christmas-hayride-and-santa-at-greenspot-farms-mentone-ca', 'Lighted Christmas Hayride at Greenspot Farms', 'Free admission; hayride $20 adults.'),
             ('After', '', 'Dinner in Redlands', 'Our pick, a short drive from Mentone.')],
      x=f'Rather skate? <a href="#{cid("miracle-on-court-street-ice-skating-and-lights-san-bernardino-ca")}" data-card="">Miracle on Court Street</a> in San Bernardino runs to December 20.'),
]
TR_H = 'Christmas train rides near the Inland Empire'
TR_P = 'The Polar Express runs at the Southern California Railway Museum in Perris, south of Riverside; Irvine Park Railroad in Orange is the other close one.'
TRAINS = trains([TRAIN_ROWS['perris'], TRAIN_ROWS['irvine'], TRAIN_ROWS['travel']], 'Perris, Orange and Los Angeles.')
BREAK_H = 'Things to do in the Inland Empire with kids December 26 to 30, 2026'
BREAK_P = 'A few things run past Christmas; the rest of the list ends on Christmas Eve.'
BREAK = auto_break(E)
CALM_P = 'Montclair Place has a sensory Santa session, and the library programs are small and short.'
CALM = auto_calm(E)
NEAR = nb('inland-empire')
HIST = dict(h='The story of Christmas in the Inland Empire',
            lede='Chino Hills holds its 34th annual Boat Parade this year, and Ontario gathers on Euclid Avenue to sing.',
            steps=[('34 years', 'The Chino Hills Boat Parade', 'The 34th annual parade is on Friday, December 11.'),
                   ('Euclid Avenue', 'Christmas on Euclid', 'Ontario holds a free community sing-along on Euclid Avenue on December 19.'),
                   ('Mentone', 'Greenspot Farms', 'The farm runs a lighted Christmas hayride with Santa every night from December 1 to 23.'),
                   ('2026', 'This year', 'San Bernardino turns Court Street into an ice rink with lights, December 9 to 20.')],
            today=[('Reindeer Run', 'December 12 in Ontario.'), ('Snow Much Fun Day', 'December 12 in Rancho Cucamonga.'), ('Greenspot Farms hayride', 'nightly to December 23.'),
                   ('Guasti Walk of Lights', 'in Ontario to December 24.'), ('Miracle on Court Street', 'to December 20.')],
            kid='At Victoria Gardens in Rancho Cucamonga, Mrs. Claus reads stories on Saturday, December 12, and it is free.')
HIST_FAQ = [('When is the Ontario Reindeer Run in 2026?', 'Saturday, December 12, 2026, 7 am to noon. The city lists the 5K Reindeer Run and Rudolph&rsquo;s Dash as free.'),
            ('How much is Snow Much Fun Day in Rancho Cucamonga?', 'A $10 wristband per person covers sledding and snow play on Saturday, December 12, 2026, 11 am to 3 pm.'),
            ('Which towns does this guide cover?', 'Rancho Cucamonga, Ontario, Upland, Montclair, Chino, Chino Hills, Fontana, Rialto, Colton, San Bernardino, Redlands, Yucaipa and the mountain towns. Riverside has its own guide.'),
            ('Is the Greenspot Farms hayride free?', 'Admission is free. The lighted hayride is $20 for adults and $15 for children, every night from December 1 to 23, 2026.')]
EXTRA_SQL = []
