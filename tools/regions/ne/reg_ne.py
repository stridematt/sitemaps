from ev_ne_all import A, pick
from reg_ne_base import NE, G, OMA, LIN, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# The state guide: Grand Island, Kearney, North Platte, Fremont and Nebraska City, no cluster of them near the 15-event floor,
# plus the biggest events of the Lincoln guide and of the Omaha suburbs (the same cards, the same checks). The Omaha city
# guide keeps its own cards; the weekend pool and the counts take them in.
REUSE = ['nebraska-christmas-lights-show-lincoln-ne', 'zoo-lights-powered-by-les-lincoln-ne', 'the-nutcracker-lincoln-midwest-ballet-company-ne',
         'falconwood-frosty-nights-christmas-village-and-lights-bellevue-ne', 'santas-rock-n-lights-at-werner-park-papillion-ne',
         'christmas-in-olde-towne-holiday-lights-and-music-show-bellevue-ne']
E = pick('ne') + [dict(e, new=False) for s in REUSE for e in A if e['slug'] == s]
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): statewide searches are Christmas trains (the Nebraska train guide, 2,482
# impressions, 104 clicks). By town, the state guide's own: Grand Island (town page 1,045 impressions, 30 clicks at 7.7;
# Christmas Past and Present at Stuhr 455, 10 clicks at 9.2; "downtown christmas grand island ne" 120), Kearney (town page
# 430; the Yanney Holiday Light Festival's own page 358, 7 clicks at 6.7, keeps its page: guideSkip), North Platte (Cody Park
# 49, Christmas at the Cody's 35), Fremont (town page 49), Nebraska City (50); /christmas-events/nebraska had 112. The guide
# leads with Christmas Past and Present at Stuhr Museum, the weekend page with Christmas at the Cody's in North Platte. Zoo
# Lights in Lincoln (its own page 1,254 at 7.8 with clicks) and Omaha's Holiday Lights Festival stay out (guideSkip).
NAV = dict(G=G, state='Nebraska',
           regions=[('omaha', 'Omaha', 'Omaha, Bellevue, Papillion, La Vista, Elkhorn, Ralston and Gretna', []),
                    ('lincoln', 'Lincoln', 'Lincoln and Raymond', [])],
           here=['Grand Island', 'Kearney', 'North Platte', 'Fremont', 'Nebraska City'],
           here_name='Grand Island, Kearney, North Platte, Fremont and Nebraska City',
           weekend=STATE + '/this-weekend',
           intro='Rally splits Nebraska into the Omaha guide, the Lincoln guide and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(NE, key='nebraska', lat=41.0, lng=-98.0, path=STATE, name='Nebraska',
         short='Nebraska', say='Nebraska', around='across Nebraska', area='Nebraska', state=True, nav=NAV, **{'in': 'in Nebraska'},
         h1='Christmas Events in Nebraska for Kids, Families and Couples (2026): Grand Island, Kearney, North Platte and Every Region',
         seo_title='Nebraska Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Nebraska: Christmas Past and Present at Stuhr Museum, Christmas at the Cody&rsquo;s and the biggest events of every region.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + OMA + '">Omaha</a> '
                     + f'and <a href="{LIN}">Lincoln</a>.</p>'),
         towns=['Grand Island', 'Kearney', 'North Platte', 'Fremont', 'Nebraska City', 'Lincoln', 'Bellevue', 'Papillion'],
         picks=['christmas-past-and-present-grand-island-ne', 'christmas-at-the-codys-north-platte-ne', 'christmas-at-cody-park-north-platte-ne',
                'holiday-light-festival-at-yanney-heritage-park-kearney-ne', 'the-best-christmas-pageant-ever-kearney-ne', 'jolly-jamboree-at-king-of-kings-fremont-campus-ne',
                'winterpalooza-at-the-veterans-memorial-building-nebraska-city-ne', 'christmas-at-cody-park-kids-costume-parade-north-platte-ne',
                'nebraska-christmas-lights-show-lincoln-ne', 'the-nutcracker-lincoln-midwest-ballet-company-ne',
                'falconwood-frosty-nights-christmas-village-and-lights-bellevue-ne', 'santas-rock-n-lights-at-werner-park-papillion-ne'],
         nb=[(OMA, 'Omaha'), (LIN, 'Lincoln')],
         faq_events=['christmas-past-and-present-grand-island-ne', 'christmas-at-the-codys-north-platte-ne', 'christmas-at-cody-park-north-platte-ne',
                     'the-best-christmas-pageant-ever-kearney-ne', 'breakfast-with-santa-at-the-fremont-city-auditorium-ne', 'falconwood-frosty-nights-christmas-village-and-lights-bellevue-ne'])

LEDE = ('Out along I-80, a Nebraska Christmas is built around history. Stuhr Museum in Grand Island lights its 1890s Railroad Town by lantern for Christmas Past and Present on Friday and Saturday, December 11 and 12, and in North Platte, Buffalo Bill Cody&rsquo;s mansion opens for Christmas at the Cody&rsquo;s with cider, carolers and horse-drawn rides on two weekends. '
        'Cody Park in North Platte stays lit every night through December, Kearney&rsquo;s Yanney Heritage Park runs its free light festival to December 19, and Fremont and Nebraska City each have a Santa morning. '
        'The biggest events of our Lincoln and Omaha guides are here too, from the Lincoln Nutcracker to Falconwood Frosty Nights in Bellevue. Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'The free <a href="/christmas-events/christmas-at-cody-park-kids-costume-parade-north-platte-ne">kids costume parade</a> at Cody Park, then the lights after dark.'),
       ('With the grandparents and cousins', 'A lantern walk through Railroad Town at <a href="/christmas-events/christmas-past-and-present-grand-island-ne">Christmas Past and Present</a>.'),
       ('Just the two of us', 'Carolers and roasted chestnuts at <a href="/christmas-events/christmas-at-the-codys-north-platte-ne">Christmas at the Cody&rsquo;s</a> on a Sunday evening.')]
HOW_H = 'How we&rsquo;d plan a Nebraska Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a stop along I-80</a></strong>. Grand Island is about 90 minutes west of Lincoln, Kearney 40 minutes past it, and North Platte another 90 minutes on, so we would give each one its own evening; Fremont and Nebraska City sit near Omaha.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Use the city guides.</strong> Omaha and Lincoln have their own guides with every event there; this page carries the biggest of them.']
BIG_P = 'Twelve to build a Nebraska December around, from a lantern-lit pioneer town to a ranch mansion and two cities of lights. Each one is confirmed with its organizer; open it for hours, prices and our advice.'
FOUND_WHERE = 'in Grand Island, Kearney, North Platte, Fremont and Nebraska City and the biggest events of our Lincoln and Omaha guides'
DAYS_H = 'Our perfect Christmas day in Nebraska, three ways'
DAYS_P = 'A North Platte Saturday with our kids, a Grand Island evening with the whole family, and a Kearney night for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A costume parade, then a ranch Christmas', lede='Saturday, December 12, North Platte.',
      stops=[('4 pm', 'christmas-at-cody-park-kids-costume-parade-north-platte-ne', 'Kids Costume Parade', 'Free at Cody Park; elves and reindeer welcome, coats underneath.'),
             ('5:30 pm', 'christmas-at-the-codys-north-platte-ne', 'Christmas at the Cody&rsquo;s', 'Cider, cookies and horse-drawn rides at the Buffalo Bill Ranch; kids 4 to 12 are $5.')],
      x=f'Staying in the park? <a href="#{cid("christmas-at-cody-park-north-platte-ne")}" data-card="">Christmas at Cody Park</a> keeps its lights on until 10 pm.'),
 dict(k='family', who='With the whole family', ti='Railroad Town by lantern', lede='Friday, December 11, Grand Island.',
      stops=[('6 pm', 'christmas-past-and-present-grand-island-ne', 'Christmas Past and Present', 'Stuhr Museum, 6 to 9 pm: Railroad Town by lantern, Father Christmas, then the Fantasy of Trees indoors.')],
      x=f'Closer to Omaha? The <a href="#{cid("jolly-jamboree-at-king-of-kings-fremont-campus-ne")}" data-card="">Jolly Jamboree</a> in Fremont runs 5 to 7 pm the same night.'),
 dict(k='couple', who='Just the two of us', ti='A pageant and the park lights', lede='Friday, December 18, Kearney. We&rsquo;d book the sitter early.',
      stops=[('5:30 pm', 'holiday-light-festival-at-yanney-heritage-park-kearney-ne', 'Holiday Light Festival', 'A free walk through Yanney Heritage Park before the show; it runs to December 19.'),
             ('7 pm', 'the-best-christmas-pageant-ever-kearney-ne', 'The Best Christmas Pageant Ever', 'The Merryman Performing Arts Center; adult seats are $25 to $45.')],
      x=f'Near Lincoln instead? The <a href="#{cid("nebraska-christmas-lights-show-lincoln-ne")}" data-card="">Nebraska Christmas Lights Show</a> is a walk-through village to December 27.'),
]
TR_H = 'Christmas train rides in Nebraska'
TR_P = 'Stuhr Museum&rsquo;s North Pole Express in Grand Island ran on two Saturdays in November this year. Our Nebraska train guide has the rides still running in and near the state.'
TRAINS = trains('Santa trains in Nebraska', 'The ride pages have the dates and prices.')
BREAK_H = 'Things to do in Nebraska with kids December 26 to 30, 2026'
BREAK_P = 'Cody Park in North Platte keeps its lights on to December 31, the Lincoln lights show runs to December 27 and Zoo Lights to December 30, and Santa&rsquo;s Rock n&rsquo; Lights in Papillion goes into January.'
BREAK = auto_break(E)
CALM_P = 'For a calmer evening, the drive-through lights at Werner Park and in Olde Towne Bellevue let little ones watch from their car seats, and Kearney&rsquo;s park lights are a short, free walk.'
CALM = [('Small and short', [('holiday-light-festival-at-yanney-heritage-park-kearney-ne', 'a short, free walk in the park.'),
                             ('christmas-in-olde-towne-holiday-lights-and-music-show-bellevue-ne', 'lights to music, watched from the car.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Nebraska',
            lede='Outside Omaha and Lincoln, Nebraska&rsquo;s Christmas leans on its pioneer and railroad history: a restored railroad town in Grand Island and a showman&rsquo;s ranch in North Platte.',
            steps=[('1890s', 'Railroad Town', 'Stuhr Museum&rsquo;s Railroad Town recreates an 1890s Nebraska town, lit by lanterns for Christmas Past and Present.'),
                   ('North Platte', 'The Cody mansion', 'Buffalo Bill Cody and his wife Louisa entertained for the holidays at their ranch; North Platte keeps the tradition with Christmas at the Cody&rsquo;s.'),
                   ('Cody Park', 'A park of lights', 'North Platte lights Cody Park every night through December, with live reindeer on two days.'),
                   ('2026', 'This year', 'Kearney&rsquo;s Yanney Heritage Park adds theme nights to its free light festival.')],
            today=[('Christmas Past and Present', 'Grand Island, December 11 and 12, 6 to 9 pm.'), ('Christmas at the Cody&rsquo;s', 'North Platte, December 11 to 13 and 18 to 20.'),
                   ('Christmas at Cody Park', 'North Platte, nightly to December 31.'), ('Holiday Light Festival', 'Kearney, to December 19, free.'),
                   ('The Best Christmas Pageant Ever', 'Kearney, December 17 to 22.')],
            kid='In Railroad Town, look for the decorated windows on the way to the log cabin, and count the lanterns lighting the path.')
HIST_FAQ = [('When is Christmas Past and Present at Stuhr Museum in 2026?', 'On Friday and Saturday evenings, December 4, 5, 11 and 12, 2026, from 6 to 9 pm at Stuhr Museum in Grand Island. Admission is $15 a person for ages 6 and up.'),
            ('When is Christmas at the Cody&rsquo;s in North Platte?', 'The evenings of December 11, 12, 13, 18, 19 and 20, 2026, from 5:30 to 8 pm. Adults are $10, kids 4 to 12 are $5, and ages 3 and under are free; a Nebraska Game and Parks permit is needed to park.'),
            ('Which areas does this guide cover?', 'Grand Island, Kearney, North Platte, Fremont and Nebraska City, plus the biggest events from our Lincoln and Omaha guides. Omaha and Lincoln have their own guides.'),
            ('Is there a Christmas train in Nebraska?', 'Stuhr Museum&rsquo;s North Pole Express in Grand Island ran on November 21 and 28 this year. Our Nebraska train guide lists the rides still running in and near the state.')]
EXTRA_SQL = []
