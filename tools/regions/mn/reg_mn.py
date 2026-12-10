from ev_mn_all import A, pick
from reg_mn_base import MN, G, NAMES, MPLS, STP, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# The state guide: Duluth and the North Shore, Rochester, Saint Cloud and Kimball, Faribault, Northfield, Austin and the rest of
# greater Minnesota, with no one cluster near the 15-event floor (Duluth has 4 upcoming, Rochester 4), plus the biggest events
# of the two region guides (the same cards, the same checks). The Minneapolis and Saint Paul city guides keep their own
# cards; the weekend pool and the counts include them.
REUSE = ['northern-lights-chaska-mn', 'black-family-light-show-minnetonka-mn', 'santa-and-grinch-train-rides-and-photos-at-everly-farms-minnetrista-mn',
         'trista-lights-at-severs-drive-thru-holiday-light-show-shakopee-mn', 'magic-of-lights-at-viking-lakes-eagan-mn',
         'christmas-in-the-village-at-dakota-city-heritage-village-farmington-mn', 'cpkc-holiday-train-at-depot-park-in-hastings-mn']
E = pick('mn') + [e for s in REUSE for e in A if e['slug'] == s]
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): statewide searches are mostly Christmas trains ("christmas train mn" 380,
# "duluth christmas train" 295, "christmas train minnesota" 197), which belong to the Minnesota train guide (8,618 impressions,
# 169 clicks at 8.1) and the Duluth ride pages. By place, the state guide's own towns: Saint Cloud (508 impressions, 37
# clicks), Rochester (307), Austin (279), Duluth (266), Faribault's weekend page (97); /christmas-events/minnesota had 143.
# By event: Bentleyville's own page has 2,331 impressions and 10 clicks at 10.8 (past position 8, so the guide may lead with
# it: "bentleyville 2026", "when does bentleyville open 2026" and the AI-style "bentleyville duluth" prompts); the Rochester
# parade (766, 7 clicks at 8.0) and Here Comes Santa Claus are past. The weekend page leads with The Nutcracker: A Duluth Tale.
NAV = dict(G=G, state='Minnesota',
           regions=[('minneapolis', 'Minneapolis', 'Minneapolis, its theaters, markets and the Holly Trolley', []),
                    ('saint-paul', 'Saint Paul', 'Saint Paul, Roseville, Shoreview, White Bear Lake, Woodbury, Stillwater and Blaine', []),
                    ('west-metro', 'Minnetonka, Chaska and the West Metro', 'Minnetonka, Excelsior, Chanhassen, Chaska, Waconia, Maple Grove, Elk River and Coon Rapids', []),
                    ('south-metro', 'Eagan, Bloomington and the South Metro', 'Eagan, Bloomington, Burnsville, Apple Valley, Lakeville, Farmington, Shakopee and Hastings', [])],
           here=['Duluth', 'Rochester', 'Saint Cloud', 'Kimball'],
           here_name='Duluth, Rochester and Saint Cloud',
           weekend='/minnesota-events/best-christmas-activities/this-weekend',
           intro='Rally splits Minnesota into the Minneapolis and Saint Paul city guides, two Twin Cities region guides and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(MN, key='minnesota', lat=46.0, lng=-94.3, path=STATE, name='Minnesota',
         short='Minnesota', say='Minnesota', around='across Minnesota', area='Minnesota', state=True, nav=NAV, **{'in': 'in Minnesota'},
         h1='Christmas Events in Minnesota for Kids, Families and Couples (2026): Duluth, Rochester, Saint Cloud and Every Region',
         seo_title='Minnesota Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Minnesota: Bentleyville Tour of Lights in Duluth, the Holiday Train, Northern Lights at the Arboretum and the biggest events of every region.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + MPLS + '">Minneapolis</a>, <a href="' + STP + '">Saint Paul</a>, '
                     + f'<a href="{G.format("west-metro")}">Minnetonka, Chaska and the West Metro</a> and <a href="{G.format("south-metro")}">Eagan, Bloomington and the South Metro</a>.</p>'),
         towns=['Duluth', 'Rochester', 'Saint Cloud', 'Kimball', 'Chaska', 'Minnetonka', 'Minnetrista', 'Shakopee', 'Eagan', 'Farmington', 'Hastings'],
         picks=['bentleyville-tour-of-lights-duluth-mn', 'the-nutcracker-a-duluth-tale-mn', 'stroia-dance-studios-presents-the-nutcracker-saint-cloud-mn',
                'cpkc-holiday-train-kimball-mn', 'a-charlie-brown-christmas-live-on-stage-duluth-mn', 'wild-santa-5k-and-reindeer-run-duluth-mn',
                'northern-lights-chaska-mn', 'trista-lights-at-severs-drive-thru-holiday-light-show-shakopee-mn', 'magic-of-lights-at-viking-lakes-eagan-mn',
                'christmas-in-the-village-at-dakota-city-heritage-village-farmington-mn', 'santa-and-grinch-train-rides-and-photos-at-everly-farms-minnetrista-mn',
                'cpkc-holiday-train-at-depot-park-in-hastings-mn'],
         nb=[(MPLS, 'Minneapolis'), (STP, 'Saint Paul')] + [(G.format(k), n) for k, n in NAMES.items()],
         faq_events=['bentleyville-tour-of-lights-duluth-mn', 'the-nutcracker-a-duluth-tale-mn', 'stroia-dance-studios-presents-the-nutcracker-saint-cloud-mn',
                     'snow-globe-dance-party-rochester-mn', 'cpkc-holiday-train-kimball-mn', 'northern-lights-chaska-mn'])

LEDE = ('Up north, Minnesota&rsquo;s Christmas is Bentleyville: Bayfront Festival Park in Duluth lit every night to December 26, free to walk, with Santa there nightly to December 23 and cocoa and cookies on the house. '
        'The same weekend in Duluth brings Minnesota Ballet&rsquo;s The Nutcracker: A Duluth Tale and the Wild Santa 5K, and Saint Cloud&rsquo;s Paramount Center has its own Nutcracker from December 11 to 13. The CPKC Holiday Train stops in Kimball at 9 pm on December 16, and the Rochester library fills the week before Christmas with short, free-standing kids&rsquo; mornings. '
        'The biggest events from the Twin Cities suburbs are here too, from Northern Lights in Chaska to Trista Lights in Shakopee. We checked every listing on its host&rsquo;s page, and anything already over is gone.')
WHO = [('With our kids', 'An early evening at <a href="/christmas-events/bentleyville-tour-of-lights-duluth-mn">Bentleyville</a> in Duluth, free, with Santa there from 5 to 9 pm.'),
       ('With the grandparents and cousins', 'A matinee of <a href="/christmas-events/stroia-dance-studios-presents-the-nutcracker-saint-cloud-mn">The Nutcracker</a> at the Paramount Center in Saint Cloud.'),
       ('Just the two of us', '<a href="/christmas-events/a-charlie-brown-christmas-live-on-stage-duluth-mn">A Charlie Brown Christmas Live on Stage</a> in Duluth on December 23.')]
HOW_H = 'How we&rsquo;d plan a Minnesota Christmas with this guide'
HOW = ['<strong><a href="#find">Choose a town in the filters</a></strong>. Duluth is about two and a half hours north of the Twin Cities, Rochester about 90 minutes south and Saint Cloud about an hour northwest, so we would give each one its own day.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Use the city and region guides.</strong> Minneapolis and Saint Paul have their own guides, and so do the west and south metro; this page carries the biggest of the suburban events.']
BIG_P = 'Twelve to plan a Minnesota December around, from the lights on the Duluth harbor to the drive-thru shows south of the Twin Cities. Each was confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Duluth, Rochester and Saint Cloud and the biggest events of our Twin Cities guides'
DAYS_H = 'Our perfect Christmas day in Minnesota, three ways'
DAYS_P = 'A Duluth Saturday with our kids, a Saint Cloud afternoon with the whole family, and a Duluth evening for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa suits in the morning, Bentleyville at night', lede='Saturday, December 12, Duluth.',
      stops=[('9 am', 'wild-santa-5k-and-reindeer-run-duluth-mn', 'Wild Santa 5K and Reindeer Run', 'Kids 8 and under can run the quarter-mile Reindeer Run for $5; 5K runners get a Santa suit.'),
             ('5 pm', 'bentleyville-tour-of-lights-duluth-mn', 'Bentleyville Tour of Lights', 'Free to walk, with cocoa and cookies; parking is $12 a car.')],
      x=f'Rather a show? <a href="#{cid("the-nutcracker-a-duluth-tale-mn")}" data-card="">The Nutcracker: A Duluth Tale</a> has a 3 pm matinee that day.'),
 dict(k='family', who='With the whole family', ti='A Nutcracker matinee in Saint Cloud', lede='Sunday, December 13, Saint Cloud.',
      stops=[('2 pm', 'stroia-dance-studios-presents-the-nutcracker-saint-cloud-mn', 'Stroia Dance Studios presents The Nutcracker', 'At the Paramount Center; $18 for children 12 and under, plus fees.')],
      x=f'Midweek instead? The <a href="#{cid("cpkc-holiday-train-kimball-mn")}" data-card="">Holiday Train in Kimball</a> stops at Willow Creek Park at 9 pm on December 16.'),
 dict(k='couple', who='Just the two of us', ti='Peanuts on stage, then the harbor lights', lede='Wednesday, December 23, Duluth. We&rsquo;d book the sitter early.',
      stops=[('6:30 pm', 'a-charlie-brown-christmas-live-on-stage-duluth-mn', 'A Charlie Brown Christmas Live on Stage', 'At the DECC on Harbor Drive.'),
             ('After', 'bentleyville-tour-of-lights-duluth-mn', 'Bentleyville Tour of Lights', 'Open until 9 pm Sunday to Thursday.')],
      x=f'In the Twin Cities? <a href="#{cid("northern-lights-chaska-mn")}" data-card="">Northern Lights</a> at the Arboretum in Chaska is open that night until 9:30.'),
]
TR_H = 'Christmas train rides in Minnesota'
TR_P = 'Minnesota&rsquo;s Christmas trains run from the Duluth Depot to the Jackson Street Roundhouse in St. Paul, and the CPKC Holiday Train stops across the state from December 12 to 17. Each ride&rsquo;s page on our train guide has its dates and seats.'
TRAINS = trains('Santa trains across Minnesota', ['cce', 'trainshop', 'nighttrains'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Minnesota with kids December 26 to 30, 2026'
BREAK_P = 'Bentleyville&rsquo;s last night is December 26, and the suburban light shows keep going into January. The Rochester library&rsquo;s Noon Year&rsquo;s Eve Party is the morning of December 31.'
BREAK = auto_break(E)
CALM_P = 'The Rochester Public Library&rsquo;s holiday mornings are short and small: a Snow Globe Dance Party on December 21 and a Cozy Family Storytime on December 23, each about half an hour.'
CALM = auto_calm(E) or [('Small and short', [('snow-globe-dance-party-rochester-mn', 'a half-hour library dance party.'), ('cozy-family-storytime-rochester-mn', 'a half-hour library storytime.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Minnesota',
            lede='Minnesota keeps Christmas outdoors in the cold: a lit park on the Duluth harbor, a train of lights stopping at small-town crossings, and light shows across the Twin Cities suburbs.',
            steps=[('23 years', 'Bentleyville', 'What its organizers call America&rsquo;s largest free walk-through holiday lighting display fills Bayfront Festival Park in Duluth.'),
                   ('The Holiday Train', 'A train of lights', 'CPKC&rsquo;s Holiday Train stops at Minnesota towns with free concerts and collects food for local food shelves.'),
                   ('Duluth', 'A Duluth Nutcracker', 'Minnesota Ballet sets The Nutcracker in Duluth for its December run.'),
                   ('2026', 'This year', 'Northern Lights opens at the Minnesota Landscape Arboretum in Chaska with 18 new installations.')],
            today=[('Bentleyville Tour of Lights', 'Nightly to December 26, free.'), ('The Nutcracker: A Duluth Tale', 'December 11 to 13.'),
                   ('CPKC Holiday Train', 'Kimball, Wednesday, December 16, 9 pm.'), ('Stroia Nutcracker', 'Saint Cloud, December 11 to 13.'),
                   ('Noon Year&rsquo;s Eve Party', 'Rochester, Thursday, December 31, 11:30 am.')],
            kid='At Bentleyville, find Santa, then see if you can spot Lake Superior beyond the lights.')
HIST_FAQ = [('When is Bentleyville open in 2026?', 'Nightly from November 21 to December 26, 2026, 5 to 9 pm Sunday to Thursday and 5 to 10 pm on Fridays and Saturdays, at Bayfront Festival Park in Duluth. Admission is free; parking is $12 a car. Santa is there nightly to December 23, 5 to 9 pm.'),
            ('Is Bentleyville free?', 'Yes. Bentleyville says admission is free for every guest, with free hot cocoa, coffee, cookies and popcorn, and a free visit with Santa. Onsite parking is $12 a vehicle, $2 less in cash.'),
            ('Which areas does this guide cover?', 'Duluth and the North Shore, Rochester, Saint Cloud, Kimball, Faribault, Northfield, Austin and the rest of greater Minnesota, plus the biggest events from our Minneapolis, Saint Paul, west metro and south metro guides.'),
            ('Is there a Christmas train in Minnesota?', 'Yes. The North Shore Scenic Railroad runs the Christmas City Express from the Duluth Depot, the Minnesota Transportation Museum holds Santa&rsquo;s Train Shop at the Jackson Street Roundhouse in St. Paul, and the CPKC Holiday Train stops across the state. Our Minnesota train guide has every ride.')]
EXTRA_SQL = []
