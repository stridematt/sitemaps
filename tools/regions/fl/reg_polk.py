from ev_fin_all import pick
from reg_fin_base import FL, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('polk-county'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): Polk County is searched by its parades ("lakeland christmas parade 2026" 815
# impressions, "bartow christmas parade 2026" 86, "winter haven christmas parade 2026" 69), all over by publishing day, and by
# town (the Lakeland town page 571 impressions, Bartow 463). The Lakeland Christmas Parade and SnowFest pages are past. The guide
# leads with Christmas Bricktacular at LEGOLAND (on to January 3, no page of ours ranks for it); the weekend page with the Fort
# Meade Christmas Parade. Disney's Frozen at Lakeland Community Theatre wins its query (18 clicks at 3.3): guideSkip.
R = dict(FL, key='polk-county', lat=27.98, lng=-81.80, path=G.format('lakeland'), name='Lakeland and Polk County',
         short='Polk County', say='Lakeland and Polk County', **{'in': 'in Lakeland and Polk County'},
         h1='Christmas Events in Lakeland and Polk County for Kids, Families and Couples (2026)',
         seo_title='Lakeland Christmas Events 2026: Polk County for Families',
         seo_desc='Christmas events in Lakeland and Polk County: LEGOLAND&rsquo;s Christmas Bricktacular, Light Up BSP, snowfall at Lakeside Village and small-town parades, each checked.',
         towns=['Lakeland', 'Winter Haven', 'Bartow', 'Lake Alfred', 'Haines City', 'Lake Wales', 'Fort Meade'],
         picks=['christmas-bricktacular-at-legoland-florida-resort-winter-haven-fl', 'light-up-bsp-lakeland-fl', 'snowfall-and-sparkle-at-lakeside-village-lakeland-fl',
                'winter-haven-winter-wonderland-fl', 'fort-meade-christmas-parade-candy-cane-lane-fl', 'light-up-lake-alfred-christmas-parade-and-tree-lighting-at-gardner-park-fl',
                'jingle-and-mingle-at-the-polk-county-history-center-festival-bartow-fl', 'santas-toy-bag-workshop-at-bok-tower-gardens-lake-wales-fl',
                'christmas-cinema-with-santa-at-oakley-park-lake-wales-fl', 'lakeland-symphony-orchestra-christmas-carols-at-florida-southern-college-fl',
                'the-nutcracker-ballet-by-international-ballet-of-florida-lakeland-fl', 'breakfast-with-santa-haines-city-fl'],
         nb=nb(['tampa', 'orlando', 'lake-county', 'spring-hill']),
         faq_events=['christmas-bricktacular-at-legoland-florida-resort-winter-haven-fl', 'light-up-bsp-lakeland-fl', 'snowfall-and-sparkle-at-lakeside-village-lakeland-fl',
                     'winter-haven-winter-wonderland-fl', 'fort-meade-christmas-parade-candy-cane-lane-fl', 'santas-toy-bag-workshop-at-bok-tower-gardens-lake-wales-fl'])

LEDE = ('Polk County sits between Tampa and Orlando, and in December it keeps its own kind of Christmas: lakes, citrus towns and one very large brick Santa. '
        'LEGOLAND in Winter Haven runs Christmas Bricktacular on select dates into January, with a LEGO Santa drone show and a LEGO tree over 30 feet tall. '
        'In Lakeland, snow falls on the lawn at Lakeside Village on the hour three evenings a week until December 19, and Bonnet Springs Park turns on Light Up BSP, free to walk from December 18. '
        'Saturday, December 12 belongs to the small towns: Lake Alfred and Fort Meade hold their parades and Bartow&rsquo;s history center has Santa. Every listing was checked on its host&rsquo;s own page.')
WHO = [('With our kids', 'The free <a href="/christmas-events/snowfall-and-sparkle-at-lakeside-village-lakeland-fl">Snowfall and Sparkle</a> at Lakeside Village, where the flurries start at the top of each hour.'),
       ('With the grandparents and cousins', 'A day at <a href="/christmas-events/christmas-bricktacular-at-legoland-florida-resort-winter-haven-fl">LEGOLAND&rsquo;s Christmas Bricktacular</a>, included with a park ticket on event days.'),
       ('Just the two of us', 'An evening under the canopy of lights at <a href="/christmas-events/light-up-bsp-lakeland-fl">Light Up BSP</a>, free entry from December 18.')]
HOW_H = 'How we&rsquo;d plan a Polk County Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Lakeland is the biggest, Winter Haven and LEGOLAND are about 25 minutes east, and Bartow, Lake Wales, Haines City and Fort Meade fill out the rest of the county.',
       '<strong>Open a card</strong> for the hours, the price, the ages and a map, with our note for parents and a calendar button.',
       '<strong>Match LEGOLAND to its calendar.</strong> Christmas Bricktacular runs on select dates only; the card lists them, and the drone show is the reason to stay late.']
BIG_P = 'Twelve we would build a Polk County December around, from LEGOLAND to a Polar Express night in Lake Wales. Every date is the host&rsquo;s own; tap a card for prices and our note.'
FOUND_WHERE = 'in Lakeland, Winter Haven, Bartow, Lake Alfred, Haines City, Lake Wales and Fort Meade'
DAYS_H = 'Three Polk County Christmas days we would plan'
DAYS_P = 'A small-town Saturday with our kids, a LEGOLAND day with the whole family, and an evening of lights for the two of us. Linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Breakfast, Santa&rsquo;s history, then a parade', lede='Saturday, December 12, Haines City, Bartow and Lake Alfred.',
      stops=[('9 am', 'breakfast-with-santa-haines-city-fl', 'Breakfast with Santa in Haines City', 'At the Lake Eva Event Center; admission comes with the meal.'),
             ('1 pm', 'jingle-and-mingle-at-the-polk-county-history-center-festival-bartow-fl', 'Jingle and Mingle in Bartow', 'Santa&rsquo;s History of Santa Claus talk at 1, during the Festival of Wreaths.'),
             ('6:30 pm', 'light-up-lake-alfred-christmas-parade-and-tree-lighting-at-gardner-park-fl', 'Light Up Lake Alfred', 'The parade, then the tree lighting at Gardner Park, free.')],
      x=f'South county instead? The <a href="#{cid("fort-meade-christmas-parade-candy-cane-lane-fl")}" data-card="">Fort Meade Christmas Parade</a> starts at 6 the same night.'),
 dict(k='family', who='With the whole family', ti='LEGOLAND, then snow in Lakeland', lede='Saturday, December 19, Winter Haven and Lakeland.',
      stops=[('10 am', 'christmas-bricktacular-at-legoland-florida-resort-winter-haven-fl', 'Christmas Bricktacular at LEGOLAND', 'Included with a park ticket on event days.'),
             ('8 pm', 'snowfall-and-sparkle-at-lakeside-village-lakeland-fl', 'Snowfall and Sparkle at Lakeside Village', 'Its last night of the season; snow on the hour, free.')],
      x=f'Rather stay in Lake Wales? <a href="#{cid("christmas-cinema-with-santa-at-oakley-park-lake-wales-fl")}" data-card="">Christmas Cinema with Santa</a> shows The Polar Express at Oakley Park that evening, free.'),
 dict(k='couple', who='Just the two of us', ti='The Nutcracker, then the canopy of lights', lede='Sunday, December 20, Lakeland.',
      stops=[('2 pm', 'the-nutcracker-ballet-by-international-ballet-of-florida-lakeland-fl', 'The Nutcracker at the Polk Theatre', 'International Ballet of Florida, 2 to 4 pm.'),
             ('Evening', 'light-up-bsp-lakeland-fl', 'Light Up BSP', 'Free entry at Bonnet Springs Park; entry closes at 8.')],
      x=f'Another night? The <a href="#{cid("lakeland-symphony-orchestra-christmas-carols-at-florida-southern-college-fl")}" data-card="">Lakeland Symphony Orchestra&rsquo;s Christmas carols</a> are Saturday, December 19 at 7 pm at Florida Southern College.'),
]
TR_H = 'Christmas train rides near Polk County'
TR_P = 'The Santa Express in Sebring is the closest ride, south of Lake Wales, and the North Pole Express runs at the Florida Railroad Museum in Parrish. Plant City&rsquo;s railroad museum is a short drive west of Lakeland.'
TRAINS = trains('Santa trains near Lakeland', ['sebring', 'parrish', 'plantcity'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Polk County with kids December 26 to 30, 2026'
BREAK_P = 'LEGOLAND&rsquo;s Christmas Bricktacular runs daily from December 18 to 31, and Light Up BSP stays lit to New Year&rsquo;s Eve.'
BREAK = auto_break(E)
CALM_P = 'For a quieter hour, Santa&rsquo;s Toy Bag Workshop at Bok Tower Gardens is small and seated, and Lakeland&rsquo;s holiday concert and Santa storytime is free.'
CALM = auto_calm(E) or [('Small and short', [('santas-toy-bag-workshop-at-bok-tower-gardens-lake-wales-fl', 'an hour and a half of painting and a film.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Polk County',
            lede='Polk County&rsquo;s Christmas mixes old Florida towns, a history center, a garden on a ridge and a LEGO theme park.',
            steps=[('16 years', 'The Festival of Wreaths', 'The Polk County History Center in Bartow holds its 16th Festival of Wreaths this year, with Santa on December 12.'),
                   ('Bok Tower Gardens', 'Lake Wales', 'Santa&rsquo;s Toy Bag Workshop at the gardens&rsquo; Alexander Discovery Center pairs a painted bag with The Polar Express.'),
                   ('LEGOLAND', 'Christmas Bricktacular', 'The Winter Haven resort runs a LEGO Santa drone show and a new Light Up LEGOLAND light trail this year.'),
                   ('2026', 'This year', 'Light Up BSP fills Bonnet Springs Park in Lakeland with millions of lights, free to walk from December 18.')],
            today=[('Christmas Bricktacular', 'LEGOLAND, select dates to January 3.'), ('Light Up BSP', 'Lakeland, December 18 to 31.'),
                   ('Snowfall and Sparkle', 'Lakeside Village, Thursdays to Saturdays to December 19.'), ('Fort Meade Christmas Parade', 'December 12.'),
                   ('Light Up Lake Alfred', 'December 12.')],
            kid='At Lakeside Village the snow falls for about 15 minutes at the top of each hour. Be on the lawn a few minutes before 6, 7 or 8 to catch it.')
HIST_FAQ = [('When is Christmas Bricktacular at LEGOLAND Florida in 2026?', 'On select dates from November 27, 2026 to January 3, 2027, including December 12, 13 and every day from December 18 to 31. LEGOLAND lists it as included with theme park tickets and annual passes.'),
            ('Is Light Up BSP free?', 'Yes, entry is free from December 18 to 31 (closed December 25), with entry closing at 8 pm. Parking on site is $10, card only, and there is free parking outside the gates. A ticketed preview night runs December 17.'),
            ('Which towns does this guide cover?', 'Lakeland, Winter Haven, Bartow, Lake Alfred, Auburndale, Haines City, Lake Wales and Fort Meade. Tampa and Orlando have their own guides.'),
            ('When does it snow at Lakeside Village?', 'On Thursday, Friday and Saturday evenings through December 19, from 6 to 9 pm, with about 15 minutes of snow at the top of each hour. Admission and parking are free.')]
EXTRA_SQL = []
