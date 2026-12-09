from ev_tx_all import pick
from reg_tx_base import TX, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('fm'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): Frisco and McKinney are searched by event. Our Cowboys Christmas
# Extravaganza page (1,646 impressions, position 6.7, 33 clicks) and Santa on the Square in McKinney (629, position 6.7,
# 32 clicks) already win their names, and "christmas in the square frisco" (372) goes to its own page, so this guide leads
# with The Light Park at Riders Field and keeps those three out of its description (guideSkip).
R = dict(TX, key='frisco-mckinney', lat=33.17, lng=-96.70, path=G.format('frisco-mckinney'), name='Frisco, McKinney and Allen',
         short='Frisco', say='Frisco, McKinney and Allen', **{'in': 'in Frisco, McKinney and Allen'},
         h1='Christmas Events in Frisco, McKinney and Allen for Kids, Families and Couples (2026)',
         seo_title='Frisco and McKinney Christmas Events 2026 for Kids',
         seo_desc='Christmas events in Frisco, McKinney, Allen and Celina: The Light Park, Holidays at the Heard, Skate the Square and free Allen nights, each checked.',
         towns=['Frisco', 'McKinney', 'Allen', 'Celina', 'Prosper', 'Anna', 'Princeton', 'Farmersville'],
         picks=['the-light-park-at-riders-field-frisco-tx', 'holidays-at-the-heard-mckinney-tx', 'holidays-at-universal-kids-resort-frisco-tx',
                'skate-the-square-outdoor-ice-rink-at-frisco-square-tx', 'christmas-in-the-square-at-frisco-square-tx', 'del-webb-lights-at-legacy-hills-celina-tx',
                'christmas-at-old-celina-park-tx', 'north-pole-at-joe-farmer-recreation-center-allen-tx', 'saturyay-christmas-edition-at-kaleidoscope-park-frisco-tx',
                'santa-at-the-star-frisco-tx', 'mickey-and-minnie-christmas-brunch-at-the-wick-celina-tx', 'sweaters-santa-and-skating-allen-tx'],
         nb=nb('frisco-mckinney'),
         faq_events=['the-light-park-at-riders-field-frisco-tx', 'holidays-at-the-heard-mckinney-tx', 'skate-the-square-outdoor-ice-rink-at-frisco-square-tx',
                     'holidays-at-universal-kids-resort-frisco-tx', 'del-webb-lights-at-legacy-hills-celina-tx', 'north-pole-at-joe-farmer-recreation-center-allen-tx'])

LEDE = ('North of Plano, Christmas runs late into the evening. The Light Park at Riders Field in Frisco is a drive-through until January 3, Frisco Square has an outdoor rink and its free light show, '
        'and the Heard Natural Science Museum in McKinney opens at night on December 11 to 13. Allen fills December with free evenings for families, and Celina lights a whole neighborhood. '
        'Each listing was checked on the organizer&rsquo;s own site, and anything already over is gone from the page.')
WHO = [('With our kids', 'The <a href="/christmas-events/north-pole-at-joe-farmer-recreation-center-allen-tx">North Pole at Joe Farmer Recreation Center</a> in Allen is free on Saturday morning, December 12.'),
       ('With the grandparents and cousins', 'One car ticket covers everyone at <a href="/christmas-events/the-light-park-at-riders-field-frisco-tx">The Light Park at Riders Field</a>, so the whole family rides together.'),
       ('Just the two of us', 'An hour on the ice at <a href="/christmas-events/skate-the-square-outdoor-ice-rink-at-frisco-square-tx">Skate the Square</a>, then the free light show in Frisco Square.')]
HOW_H = 'How we&rsquo;d plan a Frisco and McKinney Christmas with this guide'
HOW = ['<strong><a href="#find">Narrow it by town</a></strong>. Frisco has the big ticketed nights, Allen the free city events, and McKinney, Celina and Prosper the smaller ones in between.',
       '<strong>Open any card</strong> for its times, cost, ages and map, with our note for parents and a calendar button.',
       '<strong>Watch the Saturdays.</strong> December 12 has something in almost every town here, from Celina&rsquo;s square to the Farmersville parade.']
BIG_P = 'Our twelve for a December in Frisco, McKinney, Allen and Celina. Each date matches the organizer&rsquo;s page; tap a card for prices and our note.'
FOUND_WHERE = 'in Frisco, McKinney, Allen, Celina, Prosper, Anna and Princeton'
DAYS_H = 'Our perfect Christmas day around Frisco and McKinney, three ways'
DAYS_P = 'Two Saturdays and one evening: Allen and Celina with our kids, Frisco and Allen with the whole family, and Frisco again for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='The North Pole in Allen, then a park party in Celina', lede='Saturday, December 12, Allen and Celina.',
      stops=[('9:30 am', 'north-pole-at-joe-farmer-recreation-center-allen-tx', 'North Pole at Joe Farmer Recreation Center', 'Free, 9:30 am to 2:30 pm.'),
             ('4:30 pm', 'christmas-at-old-celina-park-tx', 'Christmas at Old Celina Park', 'Free; food trucks extra.')],
      x=f'Closer to Frisco? <a href="#{cid("saturyay-christmas-edition-at-kaleidoscope-park-frisco-tx")}" data-card="">SaturYay at Kaleidoscope Park</a> is free that morning from 10.'),
 dict(k='family', who='With the whole family', ti='A park morning, Santa on skates and the lights', lede='Saturday, December 19, Frisco and Allen.',
      stops=[('10 am', 'saturyay-christmas-edition-at-kaleidoscope-park-frisco-tx', 'SaturYay: Christmas Edition', 'Free, 10 am to noon.'),
             ('1 pm', 'sweaters-santa-and-skating-allen-tx', 'Sweaters, Santa and Skating', '$7 admission, 1 to 4 pm.'),
             ('Evening', 'the-light-park-at-riders-field-frisco-tx', 'The Light Park at Riders Field', 'One ticket per car; from 5:30 pm.')],
      x=f'Rather a brunch? <a href="#{cid("mickey-and-minnie-christmas-brunch-at-the-wick-celina-tx")}" data-card="">The Mickey and Minnie brunch</a> in Celina has 8 am and 2 pm seatings.'),
 dict(k='couple', who='Just the two of us', ti='The rink, then the square', lede='Any evening into January. We&rsquo;d book the sitter early.',
      stops=[('Evening', 'skate-the-square-outdoor-ice-rink-at-frisco-square-tx', 'Skate the Square', '$25 a person for an hour.'),
             ('Later', 'christmas-in-the-square-at-frisco-square-tx', 'Christmas in the Square', 'The free light show, from 6 pm.')],
      x=f'Rather the museum at night? <a href="#{cid("holidays-at-the-heard-mckinney-tx")}" data-card="">Holidays at the Heard</a> in McKinney runs December 11 to 13, 6 to 9 pm.'),
]
TR_H = 'Christmas trains and train museums near Frisco'
TR_P = 'The Museum of the American Railroad is in Frisco and the Interurban Railway Museum in Plano. For a Santa train, Christmas at the Depot in Denison is about 45 minutes north and Grapevine&rsquo;s North Pole Express is across the metro.'
TRAINS = trains([TRAIN_ROWS['frisco'], TRAIN_ROWS['plano'], TRAIN_ROWS['denison'], TRAIN_ROWS['grapevine']], 'Two train museums close by and two Santa trains a drive away.', ti='Trains near Frisco and McKinney')
BREAK_H = 'Things to do in Frisco and McKinney with kids December 26 to 30, 2026'
BREAK_P = 'The Light Park, the Frisco Square rink and the Universal Kids Resort holidays all run past New Year&rsquo;s.'
BREAK = auto_break(E)
CALM_P = 'For a short and quiet visit, the Allen events run two or three hours on weeknights, and Letters to Santa at Allen&rsquo;s city hall is a quick stop through December 12.'
CALM = auto_calm(E)
NEAR = nb('frisco-mckinney')
HIST = dict(h='The story of Christmas in Frisco and McKinney',
            lede='Frisco&rsquo;s big nights are new; McKinney and Allen keep the small-town ones on their squares and depots.',
            steps=[('Square', 'Frisco Square', 'An outdoor rink and a free nightly light show, November 20 to January 4.'),
                   ('Ballpark', 'The Light Park at Riders Field', 'A drive-through at the ballpark, November 6 to January 3.'),
                   ('Museum', 'Holidays at the Heard', 'The Heard Natural Science Museum opens three nights, December 11 to 13.'),
                   ('2026', 'This year', 'The Universal Kids Resort in Frisco runs its holidays November 20 to January 3, with a theme park ticket.')],
            today=[('The Light Park at Riders Field', 'Frisco, through January 3.'), ('Skate the Square', 'Frisco, through January 4.'),
                   ('Holidays at the Heard', 'McKinney, December 11 to 13.'), ('Del Webb Lights at Legacy Hills', 'Celina, free, December 1 to 31.'),
                   ('Kringle&rsquo;s Corner', 'Allen, free crafts at Watters Creek.')],
            kid='At the Allen Depot on Thursday, December 10, Santa Paws has photos for the family dog from 5:30 to 7:30 pm, free.')
HIST_FAQ = [('When is The Light Park at Riders Field open in 2026?', 'November 6, 2026 to January 3, 2027, from 5:30 to 10 pm. It is one ticket per car; the organizer lists $39.99 on its Best Value nights.'),
            ('How much is Skate the Square in Frisco?', 'The organizer lists $25 a person for one hour on the outdoor rink at Frisco Square, open November 20 to January 4.'),
            ('Which towns does this guide cover?', 'Frisco, McKinney, Allen, Celina, Prosper, Anna, Princeton and Farmersville. Plano and Dallas have their own city guides.'),
            ('What is free at Christmas around Frisco and McKinney?', 'Christmas in the Square in Frisco, SaturYay at Kaleidoscope Park, the Del Webb lights in Celina, Christmas at Old Celina Park, and Allen&rsquo;s North Pole, Santa Paws and Reinsteer nights.')]
EXTRA_SQL = []
