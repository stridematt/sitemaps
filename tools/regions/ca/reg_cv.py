from ev_ca_all import pick
from reg_ca_base import CA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('cv'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): Gaylord Pacific's Christmas in Chula Vista (~3,100 impressions on its
# event page, past), the Coronado light show (~130) and parade (past), the Chula Vista parade (past) and Santee's
# Starlight Circle (past). Still ahead: the EastLake light show and snowfall, the Hotel del Coronado, Santee Lakes.
R = dict(CA, key='chula-vista', lat=32.70, lng=-117.00, path=G.format('chula-vista'), name='Chula Vista and East County',
         short='Chula Vista', say='Chula Vista and East County', **{'in': 'in Chula Vista and East County'},
         h1='Christmas Events in Chula Vista, Coronado and East County for Kids, Families and Couples (2026)',
         seo_title='Chula Vista Christmas Events 2026: Coronado and East County',
         seo_desc='Christmas events in Chula Vista, Coronado and East County: the EastLake light show, Santa at the Hotel del Coronado and lanterns at Santee Lakes, each checked.',
         towns=['Chula Vista', 'Coronado', 'El Cajon', 'La Mesa', 'Santee', 'Lakeside', 'National City', 'Spring Valley'],
         picks=['dazzling-holiday-light-show-and-snowfall-at-village-walk-chula-vista-ca', 'photos-with-santa-at-the-hotel-del-coronado-ca', 'water-lantern-festival-holiday-edition-at-santee-lakes-ca',
                'holiday-in-the-village-la-mesa-ca', 'xmas-posada-at-chula-vista-center-ca', 'construction-christmas-at-omas-family-farm-lakeside-ca',
                'san-diego-ballet-the-nutcracker-el-cajon-ca', 'yuletide-medieval-festival-lakeside-ca', 'childrens-choice-candyland-christmas-el-cajon-ca', 'holiday-light-stroll-la-mesa-ca'],
         nb=nb('chula-vista'),
         faq_events=['dazzling-holiday-light-show-and-snowfall-at-village-walk-chula-vista-ca', 'photos-with-santa-at-the-hotel-del-coronado-ca', 'water-lantern-festival-holiday-edition-at-santee-lakes-ca',
                     'holiday-in-the-village-la-mesa-ca', 'xmas-posada-at-chula-vista-center-ca', 'san-diego-ballet-the-nutcracker-el-cajon-ca'])

LEDE = ('South of San Diego and out to East County, Christmas is free and close by. Village Walk at EastLake in Chula Vista puts on a light show with snowfall on select nights to December 20, Chula Vista Center has a free Posada on December 12, '
        'and La Mesa&rsquo;s Holiday in the Village fills La Mesa Boulevard that same Saturday. Santa sits for photos at the Hotel del Coronado, and Santee Lakes holds a Water Lantern Festival on December 12 and 13. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'The free <a href="/christmas-events/dazzling-holiday-light-show-and-snowfall-at-village-walk-chula-vista-ca">light show and snowfall at Village Walk</a> in EastLake, with shows at 6 pm.'),
       ('With the grandparents and cousins', 'Santa at the <a href="/christmas-events/photos-with-santa-at-the-hotel-del-coronado-ca">Hotel del Coronado</a>, then a walk on the beach.'),
       ('Just the two of us', 'An afternoon at the <a href="/christmas-events/water-lantern-festival-holiday-edition-at-santee-lakes-ca">Water Lantern Festival</a> at Santee Lakes, December 12 or 13.')]
HOW_H = 'How we&rsquo;d plan a Chula Vista and East County Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. Pick a town: Chula Vista, National City and Coronado on the bay, or El Cajon, La Mesa, Santee and Lakeside inland.',
       '<strong>Open an event</strong>. Tap an event for its times, prices, ages and map, plus our note for parents and a calendar button.',
       '<strong>Saturday, December 12 is the busy day.</strong> The Posada, Holiday in the Village and the lantern festival all fall on it.']
BIG_P = 'The ten we would build a December around, from Chula Vista and Coronado to Santee and Lakeside. Each date matches the organizer&rsquo;s site; tap a card for prices and our note.'
FOUND_WHERE = 'in Chula Vista, Coronado, National City, El Cajon, La Mesa, Santee, Lakeside and Spring Valley'
DAYS_H = 'Our perfect Christmas day in Chula Vista and East County, three ways'
DAYS_P = 'Three days: Chula Vista with our kids, La Mesa with the whole family, and Santee Lakes for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A Posada and the EastLake snowfall', lede='Saturday, December 12, Chula Vista.',
      stops=[('3 pm', 'xmas-posada-at-chula-vista-center-ca', 'Xmas Posada at Chula Vista Center', 'Free, 3 to 6 pm.'),
             ('6 pm', 'dazzling-holiday-light-show-and-snowfall-at-village-walk-chula-vista-ca', 'Light Show and Snowfall at Village Walk', 'Free; two 15-minute shows.')],
      x=f'In El Cajon instead? <a href="#{cid("childrens-choice-candyland-christmas-el-cajon-ca")}" data-card="">Candyland Christmas</a> is free that day.'),
 dict(k='family', who='With the whole family', ti='Holiday in the Village', lede='Saturday, December 12, La Mesa.',
      stops=[('Noon', 'holiday-in-the-village-la-mesa-ca', 'Holiday in the Village', 'Free, noon to 9 pm on La Mesa Boulevard.')],
      x=f'Rather a farm? <a href="#{cid("construction-christmas-at-omas-family-farm-lakeside-ca")}" data-card="">Construction Christmas</a> at Oma&rsquo;s Family Farm runs to December 12.'),
 dict(k='couple', who='Just the two of us', ti='Lanterns on the lake', lede='Saturday or Sunday, December 12 or 13, Santee.',
      stops=[('2 pm', 'water-lantern-festival-holiday-edition-at-santee-lakes-ca', 'Water Lantern Festival at Santee Lakes', 'Gates open at 2; tickets from $36.99.')],
      x=f'Rather ballet? <a href="#{cid("san-diego-ballet-the-nutcracker-el-cajon-ca")}" data-card="">San Diego Ballet&rsquo;s Nutcracker</a> is in El Cajon December 19 and 20.'),
]
TR_H = 'Christmas train rides near Chula Vista and East County'
TR_P = 'The North Pole Limited runs in Campo, out past East County; it is the closest Christmas train.'
TRAINS = trains([TRAIN_ROWS['campo'], TRAIN_ROWS['perris']], 'Campo and Perris.')
BREAK_H = 'Things to do in Chula Vista and East County with kids December 26 to 30, 2026'
BREAK_P = 'A few things carry on past Christmas.'
BREAK = auto_break(E)
CALM_P = 'The library programs in Lemon Grove, Lakeside and Coronado are short and small.'
CALM = auto_calm(E)
NEAR = nb('chula-vista')
HIST = dict(h='The story of Christmas in Chula Vista and East County',
            lede='South Bay and East County mix Posadas, village streets and lakeside lanterns.',
            steps=[('Las Posadas', 'Xmas Posada', 'Chula Vista Center holds a free Posada on December 12.'),
                   ('La Mesa', 'Holiday in the Village', 'La Mesa Boulevard turns into a holiday street fair for a day.'),
                   ('Coronado', 'Santa at the Del', 'Santa sits for photos at the Hotel del Coronado through Christmas Eve.'),
                   ('2026', 'This year', 'Santee Lakes holds a holiday edition of the Water Lantern Festival.')],
            today=[('Village Walk light show', 'free to December 20.'), ('Xmas Posada', 'free, December 12.'), ('Holiday in the Village', 'free, December 12.'),
                   ('Santa at the Hotel del Coronado', 'to December 24.'), ('Water Lantern Festival', 'December 12 and 13.')],
            kid='At Village Walk in EastLake, snow falls during the free light shows on select nights until December 20.')
HIST_FAQ = [('When is the EastLake light show in Chula Vista?', 'Village Walk at EastLake runs two free 15-minute light shows with snowfall on select nights from November 29 to December 20, 2026.'),
            ('Where can we see Santa in Coronado?', 'At the Hotel del Coronado, on select days from December 4 to 24, 2026. One printed 5x7 photo is included; the hotel lists the details on its page.'),
            ('Which towns does this guide cover?', 'Chula Vista, National City, Imperial Beach, Coronado, Spring Valley, Lemon Grove, La Mesa, El Cajon, Santee and Lakeside. San Diego has its own guide.'),
            ('What is free at Christmas here?', 'The Village Walk light show, the Chula Vista Posada, Holiday in the Village in La Mesa, the La Mesa light stroll and Candyland Christmas in El Cajon are free.')]
EXTRA_SQL = []
