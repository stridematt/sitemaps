from ev_co_all import pick
from reg_co_base import CO, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('pp'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the Colorado Springs town page is the state's most searched (2,028
# impressions, 56 clicks) and its weekend page has 641. By event: "magic of lights colorado springs" (~800; its event page
# sits at 7.7 with 7 clicks, so it keeps the query: guideSkip), "parade of lights colorado springs" (~130, past), Christmas
# in Magic Town (3.4, 17 clicks: guideSkip), The Christmas Stroll (5.8, past), Electric Safari (8.3, 1 click), the
# Christkindlmarket in Old Colorado City (9.6) and the Flying W Ranch (8.6). "Colorado Springs" leads the title; the guide
# leads with Electric Safari at Cheyenne Mountain Zoo, the weekend page with the Old Colorado City Christkindlmarket.
R = dict(CO, key='pikes-peak', lat=38.85, lng=-104.85, path=G.format('pikes-peak'), name='Colorado Springs and Pikes Peak',
         short='the Springs', say='Colorado Springs and Pikes Peak', **{'in': 'in Colorado Springs and Pikes Peak'},
         h1='Christmas Events in Colorado Springs and the Pikes Peak Region for Kids, Families and Couples (2026)',
         seo_title='Colorado Springs Christmas Events for Kids 2026',
         seo_desc='Christmas events in Colorado Springs, Manitou Springs, Monument and Fountain: Electric Safari, the Old Colorado City Christkindlmarket and Flying W Ranch, each checked.',
         towns=['Colorado Springs', 'Manitou Springs', 'Fountain', 'Monument', 'Palmer Lake', 'Cascade', 'Cripple Creek'],
         picks=['electric-safari-colorado-springs-co', 'old-colorado-city-christkindlmarket-colorado-springs-co', 'christmas-at-flying-w-ranch-cowboy-christmas-jubilee-colorado-springs-co',
                'magic-of-lights-colorado-springs-fountain-co', 'the-north-pole-santas-workshop-holiday-season-cascade-co', 'christmas-at-the-ranch-at-colorado-kids-ranch-monument-co',
                'christmas-on-the-farm-at-forest-bend-farm-colorado-springs-co', 'holiday-evening-at-rock-ledge-ranch-colorado-springs-co', 'skate-in-the-park-at-acacia-park-colorado-springs-co',
                'strolling-holiday-brass-in-downtown-manitou-springs-co', 'lights-on-bennett-christmas-parade-in-cripple-creek-co', 'a-colorado-nutcracker-at-pikes-peak-center-colorado-springs-co'],
         nb=nb('pikes-peak'),
         faq_events=['electric-safari-colorado-springs-co', 'old-colorado-city-christkindlmarket-colorado-springs-co', 'christmas-at-flying-w-ranch-cowboy-christmas-jubilee-colorado-springs-co',
                     'the-north-pole-santas-workshop-holiday-season-cascade-co', 'christmas-at-the-ranch-at-colorado-kids-ranch-monument-co', 'holiday-evening-at-rock-ledge-ranch-colorado-springs-co'])

LEDE = ('Colorado Springs does Christmas against the mountain. Electric Safari lights Cheyenne Mountain Zoo for its 35th year with more than 85 light sculptures, the Christkindlmarket fills Bancroft Park in Old Colorado City with vendors like Stein Haven and free entry, '
        'and the Flying W Ranch serves a chuckwagon dinner with a Western Christmas show through December 23. Up Ute Pass, The North Pole: Santa&rsquo;s Workshop is open until Christmas Eve, and Monument&rsquo;s Colorado Kids Ranch walks families through a lit farm. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'An evening at <a href="/christmas-events/electric-safari-colorado-springs-co">Electric Safari</a>, staying for the drone show at about 7:30.'),
       ('With the grandparents and cousins', 'Chuckwagon dinner and the show at <a href="/christmas-events/christmas-at-flying-w-ranch-cowboy-christmas-jubilee-colorado-springs-co">Flying W Ranch</a>.'),
       ('Just the two of us', 'A cold evening at the <a href="/christmas-events/old-colorado-city-christkindlmarket-colorado-springs-co">Old Colorado City Christkindlmarket</a>, free to walk in.')]
HOW_H = 'How we&rsquo;d plan a Colorado Springs Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Most of it is in Colorado Springs, with Manitou Springs and Cascade up Ute Pass, Monument and Palmer Lake to the north and Fountain to the south.',
       '<strong>Tap a card open</strong> for its times, prices, ages, a map and our note. We only call an event free when its host does.',
       '<strong>Pair a day stop with a night one.</strong> The North Pole closes at 4:30 pm and the zoo lights and farm walks start around dark, so one day holds both.']
BIG_P = 'Twelve to build a Colorado Springs December around, from Old Colorado City to Monument and up to Cripple Creek. Each date matches the host; tap a card for prices and our note.'
FOUND_WHERE = 'in Colorado Springs, Manitou Springs, Fountain, Monument, Palmer Lake, Cascade and Cripple Creek'
DAYS_H = 'Our perfect Christmas day in Colorado Springs, three ways'
DAYS_P = 'Saturday with our kids from the ranch to the zoo, Sunday in Manitou and Old Colorado City with the whole family, and a dinner show for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A homestead afternoon, then the zoo lights', lede='Saturday, December 12, Colorado Springs.',
      stops=[('3 pm', 'holiday-evening-at-rock-ledge-ranch-colorado-springs-co', 'Holiday Evening at Rock Ledge Ranch', 'Wagon rides, old-time music and St. Nicholas, 3 to 8 pm, $8 to $12.'),
             ('After dark', 'electric-safari-colorado-springs-co', 'Electric Safari at Cheyenne Mountain Zoo', 'More than 85 light sculptures; a drone show at about 7:30, weather permitting.')],
      x=f'Rather a farm? <a href="#{cid("christmas-at-the-ranch-at-colorado-kids-ranch-monument-co")}" data-card="">Christmas at the Ranch</a> in Monument is lit 4 to 9 pm, $18 a person.'),
 dict(k='family', who='With the whole family', ti='Brass on Manitou Avenue, then the market', lede='Sunday, December 13, Manitou Springs and Old Colorado City.',
      stops=[('Noon', 'strolling-holiday-brass-in-downtown-manitou-springs-co', 'Strolling Holiday Brass', 'Free carols on Manitou Avenue on Sunday afternoons.'),
             ('Afternoon', 'old-colorado-city-christkindlmarket-colorado-springs-co', 'Old Colorado City Christkindlmarket', 'Free entry, noon to 8 pm, in Bancroft Park.')],
      x=f'With police-escorted Santa? <a href="#{cid("holiday-on-the-hill-colorado-springs-co")}" data-card="">Holiday on the Hill</a> starts at 3 pm that day.'),
 dict(k='couple', who='Just the two of us', ti='Dinner and a Broadmoor show', lede='Friday, December 18 or Saturday, December 19. We&rsquo;d book the sitter early.',
      stops=[('6 pm', 'classic-broadmoor-holiday-show-colorado-springs-co', 'Classic Broadmoor Holiday Show', 'Doors at 6, dinner at 7 and the show at 8.')],
      x=f'Rather a concert? The <a href="#{cid("christmas-symphony-colorado-springs-co")}" data-card="">Christmas Symphony</a> plays the Pikes Peak Center December 19 and 20.'),
]
TR_H = 'Christmas train rides near Colorado Springs'
TR_P = 'The closest Santa train is the Royal Gorge Route&rsquo;s Santa Express out of Ca&ntilde;on City, about an hour southwest, and the Pueblo Railway Museum runs short Christmas rides on a few evenings. Both are on our Colorado train guide.'
TRAINS = trains('Santa trains south of the Springs', ['canon', 'leadville', 'gtn-night', 'antonito'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Colorado Springs with kids December 26 to 30, 2026'
BREAK_P = 'Electric Safari runs into the new year, Skate in the Park stays open into January, and Forest Bend Farm and Colorado Kids Ranch both open on December 26.'
BREAK = auto_break(E)
CALM_P = 'For a quieter outing, the Fine Arts Center&rsquo;s Santa visits are free and small, and the Elf on the Shelf hunt in Manitou Springs goes at your own pace.'
CALM = auto_calm(E) or [('Quieter visits', [('elf-on-the-shelf-hunt-in-downtown-manitou-springs-co', 'a free hunt through the shops at your own pace.')])]
NEAR = nb('pikes-peak')
HIST = dict(h='The story of Christmas in the Pikes Peak region',
            lede='Some Pikes Peak traditions are older than anyone in line for them. Electric Safari is in its 35th year, and Palmer Lake has hunted its Yule Log 93 times.',
            steps=[('93rd year', 'The Palmer Lake Yule Log', 'Palmer Lake holds its 93rd Yule Log Potluck and Hunt in 2026; the hunt is Sunday, December 13.'),
                   ('35 years', 'Electric Safari', 'Cheyenne Mountain Zoo has lit Electric Safari for 35 winters, with a centennial drone show this year.'),
                   ('Ute Pass', 'The North Pole', 'Santa&rsquo;s Workshop in Cascade runs its holiday season until Christmas Eve.'),
                   ('2026', 'This year', 'The Old Colorado City Christkindlmarket runs three stretches in December, ending on the 23rd.')],
            today=[('Electric Safari', 'nightly through January 1, except December 24.'), ('Old Colorado City Christkindlmarket', 'December 9 to 13 and 16 to 23, noon to 8 pm.'),
                   ('Flying W Ranch Cowboy Christmas Jubilee', 'through December 23.'), ('Christmas at the Ranch', 'select nights through December 26, Monument.'),
                   ('Lights on Bennett Christmas Parade', 'Saturday, December 12, 6 pm, Cripple Creek.')],
            kid='Palmer Lake has held its Yule Log Potluck and Hunt 93 times. Ask a grown-up to count back and work out the year the first one was.')
HIST_FAQ = [('When is Electric Safari in 2026?', 'Nightly from December 4, 2026 through January 1, 2027, except December 24, at Cheyenne Mountain Zoo. Children 3 to 11 pay $15.75 to $20.75, adults $19.75 to $24.75.'),
            ('When is the Christkindlmarket in Old Colorado City?', 'December 4 to 6, 9 to 13 and 16 to 23, 2026, from noon to 8 pm in Bancroft Park. The market says admission is free.'),
            ('Which towns does this guide cover?', 'Colorado Springs, Manitou Springs, Fountain, Security-Widefield, Monument, Palmer Lake, Woodland Park, Cascade and Cripple Creek. Pueblo and Ca&ntilde;on City are on our Colorado state guide.'),
            ('Is there a drive through light show near Colorado Springs?', 'Yes. Magic of Lights runs at the raceway in Fountain through January 2, 2027, with more than a mile of displays you watch from your car.')]
EXTRA_SQL = []
