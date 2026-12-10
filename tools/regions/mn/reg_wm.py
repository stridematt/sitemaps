from ev_mn_all import pick
from reg_mn_base import MN, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('wm'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the west and northwest metro is searched by town. Town pages: Chaska 258
# impressions (13 clicks), Delano 222 (10), Minnetonka 157 (6), Maple Grove 129 (6), Elk River's weekend page 114 (10),
# Coon Rapids 45, Anoka 46, Andover 31, Brooklyn Park 21. By event: Meet Santa and Pet Night at Ridgedale Center ranks on its
# own page (379 impressions, 9 clicks at 5.3) and stays its own (guideSkip); the Black Family Light Show page has 151 and
# 16 clicks at 10.3, Everly Farms 143 and 10 at 8.3 (both past position 8, so a guide may lead with them). "Minnetonka" leads
# the title (the region's biggest town with live events); the guide leads with Northern Lights at the Minnesota Landscape
# Arboretum, the weekend page with the Black Family Light Show.
R = dict(MN, key='west-metro', lat=44.98, lng=-93.55, path=G.format('west-metro'), name='Minnetonka, Chaska and the West Metro',
         short='Minnetonka', say='Minnetonka, Chaska and the West Metro', **{'in': 'in Minnetonka, Chaska and the West Metro'},
         h1='Christmas Events in Minnetonka, Chaska and the West Metro for Kids, Families and Couples (2026)',
         seo_title='Minnetonka, Chaska and West Metro Christmas Events 2026',
         seo_desc='Christmas events in Minnetonka, Chaska, Waconia, Maple Grove and Elk River: Northern Lights at the Arboretum, the Holiday Train and free Santa visits, each checked.',
         towns=['Minnetonka', 'Excelsior', 'Minnetrista', 'Chanhassen', 'Chaska', 'Waconia', 'Eden Prairie', 'St. Louis Park', 'Golden Valley',
                'New Hope', 'Brooklyn Park', 'Rogers', 'Loretto', 'Elk River', 'Otsego', 'Ramsey', 'Coon Rapids'],
         picks=['northern-lights-chaska-mn', 'black-family-light-show-minnetonka-mn', 'spirit-of-winter-festival-of-lights-at-sovereign-estate-waconia-mn',
                'santa-and-grinch-train-rides-and-photos-at-everly-farms-minnetrista-mn', 'chanhassen-tour-of-lights-mn',
                'farmers-christmas-celebration-at-oliver-h-kelley-farm-elk-river-mn', 'canadian-pacific-holiday-train-in-st-louis-park-mn',
                'santa-day-at-the-otsego-fire-station-mn', 'santas-wonderland-at-riverdale-village-coon-rapids-mn', 'skate-with-santa-at-new-hope-ice-arena-mn',
                'holiday-open-house-at-goldfish-swim-school-minnetonka-mn', 'sensory-friendly-photos-with-santa-at-northern-starz-in-ramsey-mn'],
         nb=nb('west-metro'),
         faq_events=['northern-lights-chaska-mn', 'black-family-light-show-minnetonka-mn', 'canadian-pacific-holiday-train-in-golden-valley-mn',
                     'santa-and-grinch-train-rides-and-photos-at-everly-farms-minnetrista-mn', 'chanhassen-tour-of-lights-mn', 'santa-day-at-the-otsego-fire-station-mn'])

LEDE = ('West of Minneapolis, Christmas happens after dark on lakes and farm fields. The Minnesota Landscape Arboretum in Chaska is lit for Northern Lights, a new one-way walk past 18 light installations every night but Christmas Eve and Christmas Day, Sovereign Estate puts its Spirit of Winter lights on the lakeshore in Waconia, and a Minnetonka family has built the Black Family Light Show one prop at a time for six years. '
        'On Monday, December 14 the CPKC Holiday Train stops in Golden Valley at 5 pm and St. Louis Park at 6:15, and it returns to Loretto on December 16. North of the river, Everly Farms runs a Santa and Grinch train on weekends to December 19 and the Oliver H. Kelley Farm in Elk River holds its Farmer&rsquo;s Christmas on Saturdays. '
        'We checked each listing on the host&rsquo;s own page, and the ones already over are gone.')
WHO = [('With our kids', 'A weekend ride on the Everly Express at <a href="/christmas-events/santa-and-grinch-train-rides-and-photos-at-everly-farms-minnetrista-mn">Everly Farms</a>, with Santa and the Grinch at the end of the line.'),
       ('With the grandparents and cousins', 'A slow drive through the <a href="/christmas-events/chanhassen-tour-of-lights-mn">Chanhassen Tour of Lights</a>, free and lit 5 to 9 every night.'),
       ('Just the two of us', 'A timed evening walk through <a href="/christmas-events/northern-lights-chaska-mn">Northern Lights</a> at the Arboretum, open until 9:30 pm.')]
HOW_H = 'How we&rsquo;d plan a west metro Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Minnetonka, Excelsior and Chanhassen ring Lake Minnetonka, Chaska and Waconia sit farther southwest, and Elk River, Otsego, Ramsey and Coon Rapids are up the Mississippi River to the northwest, so we would pair towns that share a highway.',
       '<strong>Tap a card</strong> for its hours, price, ages, a map and our note. We only say free when the host does; &ldquo;no price listed&rdquo; means the host left it out.',
       '<strong>Book the timed tickets first.</strong> Northern Lights, the Everly Express and Santa&rsquo;s Wonderland in Coon Rapids all sell set times, so we fill in the free light tours around them.']
BIG_P = 'Twelve we would plan a west metro December around, from the Arboretum lights to a fire station North Pole in Otsego. Dates are the hosts&rsquo; own; open a card for prices and our note.'
FOUND_WHERE = 'in Minnetonka, Chaska, Waconia, Elk River and Coon Rapids'
DAYS_H = 'Our perfect Christmas day in the west metro, three ways'
DAYS_P = 'A farm Saturday up north with our kids, a Holiday Train Monday with the whole family, and an Arboretum evening for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A farm Christmas and a fire station North Pole', lede='Saturday, December 12, Elk River and Otsego.',
      stops=[('10 am', 'farmers-christmas-celebration-at-oliver-h-kelley-farm-elk-river-mn', 'Farmer&rsquo;s Christmas at the Oliver H. Kelley Farm', 'Cookies in the farm kitchen and an ornament to make; Mr. and Mrs. Claus are in the visitor center from 1 to 4.'),
             ('3 pm', 'santa-day-at-the-otsego-fire-station-mn', 'Santa Day at the Otsego Fire Station', 'Free with pre-registration, 3 to 5:30 pm, and the tree lighting at 6.')],
      x=f'Need a quieter visit? <a href="#{cid("sensory-friendly-photos-with-santa-at-northern-starz-in-ramsey-mn")}" data-card="">Sensory-friendly photos with Santa</a> in Ramsey run 10 am to noon the same day, free.'),
 dict(k='family', who='With the whole family', ti='Two Holiday Train stops in one evening', lede='Monday, December 14, Golden Valley and St. Louis Park.',
      stops=[('5 pm', 'canadian-pacific-holiday-train-in-golden-valley-mn', 'CPKC Holiday Train in Golden Valley', 'On Golden Hills Drive; bring a food donation.'),
             ('6:15 pm', 'canadian-pacific-holiday-train-in-st-louis-park-mn', 'CPKC Holiday Train in St. Louis Park', 'Lake Street and Library Lane, with the city&rsquo;s activities from 6.')],
      x=f'On a weekend instead? <a href="#{cid("santa-and-grinch-train-rides-and-photos-at-everly-farms-minnetrista-mn")}" data-card="">The Everly Express</a> in Minnetrista runs Saturdays and Sundays to December 19.'),
 dict(k='couple', who='Just the two of us', ti='Lights by the lake, then the Arboretum', lede='Friday, December 18, Waconia and Chaska. We&rsquo;d book the sitter early.',
      stops=[('5 pm', 'spirit-of-winter-festival-of-lights-at-sovereign-estate-waconia-mn', 'Spirit of Winter at Sovereign Estate', 'The winery&rsquo;s lights by the lake; $10 a person plus the fee the host lists.'),
             ('7:30 pm', 'northern-lights-chaska-mn', 'Northern Lights at the Arboretum', 'A timed ticket, $35 for adults; the last walk ends at 9:30.')],
      x=f'Closer to home? The <a href="#{cid("black-family-light-show-minnetonka-mn")}" data-card="">Black Family Light Show</a> in Minnetonka runs to 10 pm on Fridays.'),
]
TR_H = 'Christmas train rides near Minnetonka and Chaska'
TR_P = 'The CPKC Holiday Train makes three west metro stops this year, and Everly Farms runs its own Santa train in Minnetrista. For a real railroad, Santa&rsquo;s Train Shop at the Jackson Street Roundhouse in St. Paul is about 30 minutes east.'
TRAINS = trains('Santa trains near the west metro', ['trainshop', 'nighttrains'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Minnetonka and Chaska with kids December 26 to 30, 2026'
BREAK_P = 'The light shows keep going after Christmas: Northern Lights to January 3, the Black Family Light Show to January 10 and the Chanhassen tour to December 31.'
BREAK = auto_break(E)
CALM_P = 'For a calmer visit, Northern Starz in Ramsey holds free sensory-friendly photos with Santa on December 12, and Otsego&rsquo;s Santa Day opens with a quiet hour at 2 pm.'
CALM = auto_calm(E)
NEAR = nb('west-metro')
HIST = dict(h='The story of Christmas in the west metro',
            lede='The west metro&rsquo;s Christmas grew up around Lake Minnetonka&rsquo;s towns and the farms beyond them, and it still mixes the two: lights on lakeshores and Santa in barns.',
            steps=[('1860s', 'The Kelley Farm', 'Oliver H. Kelley&rsquo;s farm in Elk River is kept as a working 1860s farm, and its Farmer&rsquo;s Christmas shows a holiday from that time.'),
                   ('Excelsior', 'A lake town Christmas', 'The Excelsior Lions Club brings Santa to the Masonic Lodge for photos on Water Street.'),
                   ('Six years', 'The Black Family Light Show', 'A Minnetonka family built its display one prop at a time and now asks visitors for a food shelf donation.'),
                   ('2026', 'This year', 'Northern Lights opens at the Minnesota Landscape Arboretum with 18 new installations.')],
            today=[('Northern Lights', 'Nightly to January 3, 4:30 to 9:30 pm, closed December 24 and 25.'), ('CPKC Holiday Train', 'Golden Valley and St. Louis Park, December 14; Loretto, December 16.'),
                   ('Everly Express', 'Saturdays and Sundays to December 19.'), ('Chanhassen Tour of Lights', 'Nightly to December 31, 5 to 9 pm, free.'),
                   ('Farmer&rsquo;s Christmas', 'Elk River, Saturdays December 12 and 19.')],
            kid='At the Kelley Farm, look for what a farm family in the 1860s used to decorate, then count how many things on your own tree they would not have had.')
HIST_FAQ = [('When is Northern Lights at the Minnesota Landscape Arboretum?', 'Nightly from November 20, 2026 to January 3, 2027, 4:30 to 9:30 pm, closed November 26, December 24 and December 25. Tickets are timed: $35 for adults and $25 for members, and the Arboretum says kids 15 and under are free with a reserved ticket.'),
            ('When does the Holiday Train stop in the west metro?', 'Monday, December 14, 2026: Golden Valley at 5 pm on Golden Hills Drive and St. Louis Park at 6:15 pm at Lake Street and Library Lane. Wednesday, December 16: Loretto at 4:30 pm at the County Road 19 crossing. Each stop is free; bring a food donation.'),
            ('Which towns does this guide cover?', 'Minnetonka, Excelsior, Minnetrista, Chanhassen, Chaska, Waconia, Eden Prairie, St. Louis Park, Golden Valley, New Hope, Brooklyn Park, Maple Grove, Rogers, Loretto, Elk River, Otsego, Ramsey, Anoka and Coon Rapids. Minneapolis and Saint Paul have their own guides.'),
            ('Is there a Christmas train near Minnetonka?', 'Everly Farms in Minnetrista runs the Everly Express with Santa and the Grinch on weekends to December 19, and the CPKC Holiday Train stops in Golden Valley, St. Louis Park and Loretto. Our Minnesota train guide has the rest.')]
EXTRA_SQL = []
