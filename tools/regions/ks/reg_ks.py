from ev_ks_all import pick
from reg_ks_base import KS, G, STATE, CITY, REGIONS, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_calm
# The state guide: McPherson and Manhattan (its own cards; Emporia and Hays have no upcoming events), plus the lead events of
# the Wichita, Topeka and Johnson County guides (their own event pages, read again on Dec 10). Its title, H1 and weekend page
# count every Kansas guide through `pool` (wk-cities/kansas-ks.js).
E = pick('ks'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): /christmas-events/kansas had 344 impressions and 20 clicks at 6.8. Statewide
# searches are mostly trains ("christmas train kansas" 37 at position 2 with 8 clicks, "polar express kansas" 20, "kansas
# christmas train" 19); those belong to the train guide, so no train word. The Wichita guide (2,284 impressions, 44 clicks) leads
# with Illuminations at Botanica, Topeka with Zoo Lights and Johnson County with the Farmstead Lane lights, so the state guide
# leads with Winfield Isle of Lights, which no guide leads with, and its weekend page with the Hutchinson Zoo's Holiday Lights.
NAV = dict(G=G, state='Kansas',
           regions=[('wichita', 'Wichita', 'Wichita, Derby, Andover, Towanda, Newton, Hutchinson and Winfield', []),
                    ('topeka', 'Topeka', 'Topeka and Lawrence', []),
                    ('johnson-county', 'Overland Park and Johnson County', 'Overland Park, Olathe, Lenexa, Shawnee, Leawood, Kansas City, Kansas, Bonner Springs and Leavenworth', [])],
           here=['McPherson', 'Manhattan', 'Emporia', 'Hays'],
           here_name='McPherson, Manhattan and the rest of the state',
           weekend='/kansas-events/best-christmas-activities/this-weekend',
           intro='Rally splits Kansas into the Wichita and Topeka city guides, the Overland Park and Johnson County guide, and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
GUIDES = [(k, n) for k, n in CITY] + [('johnson-county', 'Overland Park and Johnson County')]
R = dict(KS, key='kansas', lat=38.5, lng=-97.6, path=STATE, name='Kansas',
         short='Kansas', say='Kansas', around='across Kansas', area='Kansas', state=True, nav=NAV, **{'in': 'in Kansas'},
         h1='Christmas Events in Kansas for Kids, Families and Couples (2026): Wichita, Topeka, Overland Park and Every Region',
         seo_title='Kansas Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Kansas: Winfield Isle of Lights, the Hutchinson Zoo lights, Illuminations at Botanica, Topeka Zoo Lights and every region.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in '
                     + ', '.join(f'<a href="{G.format(k)}">{n}</a>' for k, n in GUIDES[:-1]) + f' and <a href="{G.format(GUIDES[-1][0])}">{GUIDES[-1][1]}</a>.</p>'),
         towns=['McPherson', 'Manhattan', 'Hutchinson', 'Winfield', 'Towanda', 'Wichita', 'Topeka', 'Lawrence', 'Overland Park', 'Bonner Springs', 'Kansas City'],
         picks=['winfield-isle-of-lights-at-island-park-ks', 'holiday-lights-at-hutchinson-zoo-ks', 'illuminations-at-botanica-wichita-ks',
                'wild-lights-at-sedgwick-county-zoo-wichita-ks', 'a-country-christmas-at-fulton-valley-farms-towanda-ks', 'zoo-lights-joy-to-the-world-topeka-ks',
                'winter-wonderland-a-celebration-of-lights-benefitting-tarc-topeka-ks', 'topeka-bible-church-christmas-light-show-ks', 'the-nutcracker-a-kansas-ballet-lawrence-ks',
                'luminary-walk-overland-park-ks', 'knights-of-lights-at-the-kansas-city-renaissance-festival-bonner-springs-ks', 'cookies-with-santa-in-mcpherson-ks'],
         nb=[(G.format(k), n) for k, n in GUIDES],
         faq_events=['winfield-isle-of-lights-at-island-park-ks', 'holiday-lights-at-hutchinson-zoo-ks', 'illuminations-at-botanica-wichita-ks',
                     'zoo-lights-joy-to-the-world-topeka-ks', 'a-country-christmas-at-fulton-valley-farms-towanda-ks', 'cookies-with-santa-in-mcpherson-ks'])

LEDE = ('Kansas Christmas is a state of light shows strung along the highways. Winfield lights Island Park every night to December 30, the Hutchinson Zoo opens its Holiday Lights on December 12, and around Wichita there are Botanica&rsquo;s Illuminations, the zoo&rsquo;s Wild Lights and a farm full of reindeer in Towanda. '
        'Up north, the Topeka Zoo and a drive-through display for TARC light Topeka, and Lawrence dances The Nutcracker the weekend of December 12. In McPherson, Santa makes the rounds of downtown businesses for cookies and the opera house shows a free Christmas movie. '
        'This page also carries the biggest nights from our Wichita, Topeka and Johnson County guides, and every event here was checked with its host.')
WHO = [('With our kids', 'An evening at the <a href="/christmas-events/holiday-lights-at-hutchinson-zoo-ks">Hutchinson Zoo&rsquo;s Holiday Lights</a>, $10 a person, after Cookies with Santa in McPherson that morning.'),
       ('With the grandparents and cousins', 'One night at <a href="/christmas-events/a-country-christmas-at-fulton-valley-farms-towanda-ks">A Country Christmas</a> in Towanda for the reindeer and the live Nativity at 7:30.'),
       ('Just the two of us', 'An evening performance of <a href="/christmas-events/the-nutcracker-a-kansas-ballet-lawrence-ks">The Nutcracker, A Kansas Ballet</a> at the Lawrence Arts Center, then dinner on Massachusetts Street.')]
HOW_H = 'How we&rsquo;d plan a Kansas Christmas with this guide'
HOW = ['<strong><a href="#find">Narrow it by town</a></strong>. Kansas takes about six hours to cross on I-70, so pick the corner you are in; the Weekend filter keeps Saturday and Sunday.',
       '<strong>Open a card</strong> for its hours, prices, ages and map, our note for parents and a calendar link.',
       '<strong>Use the city guides for Wichita, Topeka and Overland Park.</strong> Each has its own guide with every event we checked there; this page covers the rest of the state and their headline nights.']
BIG_P = 'The twelve we would plan a Kansas December around, most of them light shows between Topeka and Winfield. The hosts set the dates; open any card for prices and our note.'
FOUND_WHERE = 'in McPherson and Manhattan, and the biggest events of our Wichita, Topeka and Overland Park guides'
DAYS_H = 'Our perfect Christmas day in Kansas, three ways'
DAYS_P = 'A McPherson and Hutchinson Saturday with our kids, a farm night in Towanda with the whole family, and the ballet in Lawrence for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Cookies with Santa, a free movie, the zoo lights', lede='Saturday, December 12, McPherson and Hutchinson.',
      stops=[('9:30 am', 'cookies-with-santa-in-mcpherson-ks', 'Cookies with Santa', 'Santa visits a different downtown business each session; check the address for the day.'),
             ('3 pm', 'free-holiday-movies-at-mcpherson-opera-house-ks', 'A Christmas Story at the Opera House', 'Free; concessions are sold separately.'),
             ('6 pm', 'holiday-lights-at-hutchinson-zoo-ks', 'Holiday Lights at the Hutchinson Zoo', 'Opening night, 6 to 9 pm, $10 a person; about half an hour from McPherson.')],
      x=f'Near Manhattan instead? <a href="#{cid("breakfast-with-santa-at-the-flint-hills-discovery-center-manhattan-ks")}" data-card="">Breakfast with Santa at the Flint Hills Discovery Center</a> is that morning, with registration.'),
 dict(k='family', who='With the whole family', ti='Reindeer, lights and a live Nativity', lede='Saturday, December 19, Towanda, east of Wichita.',
      stops=[('5:30 pm', 'a-country-christmas-at-fulton-valley-farms-towanda-ks', 'A Country Christmas at Fulton Valley Farms', 'Gates at 5:30, last entry 8:30; Santa and the reindeer are on site.'),
             ('7:30 pm', 'a-country-christmas-at-fulton-valley-farms-towanda-ks', 'The live Nativity', 'On the farm, included with admission.')],
      x=f'Closer to town? <a href="#{cid("wild-lights-at-sedgwick-county-zoo-wichita-ks")}" data-card="">Wild Lights at the Sedgwick County Zoo</a> is open that night from 6.'),
 dict(k='couple', who='Just the two of us', ti='The Nutcracker in Lawrence', lede='Saturday, December 12, Lawrence.',
      stops=[('7 pm', 'the-nutcracker-a-kansas-ballet-lawrence-ks', 'The Nutcracker, A Kansas Ballet', 'About 90 minutes with an intermission; $30 in person.')],
      x=f'Rather a drive? <a href="#{cid("zoo-lights-joy-to-the-world-topeka-ks")}" data-card="">Zoo Lights at the Topeka Zoo</a> is open to 10 pm that Saturday, half an hour west.'),
]
TR_H = 'Christmas train rides in Kansas'
TR_P = 'The Abilene and Smoky Valley Railroad runs the Cowtown Santa Express from Abilene, and Watson&rsquo;s Christmas Express is a small park train in Wichita. Kansas City&rsquo;s Union Station, across the state line, has a mini train inside Holiday Reflections.'
TRAINS = trains('Santa trains in Kansas', [TRAIN_ROWS['abilene'], TRAIN_ROWS['watson'], TRAIN_ROWS['kcmo']], 'A Santa train in Abilene, a park train in Wichita and a mini train in Kansas City.')
BREAK_H = 'Things to do in Kansas with kids December 26 to 30, 2026'
BREAK_P = 'Most of the big light shows keep going after Christmas: Botanica into January, Winfield and Towanda to December 30, and the Hutchinson and Topeka zoos to December 27.'
BREAK = [('Lights after Christmas', [('illuminations-at-botanica-wichita-ks', 'nightly through January 2, 2027.'),
                                     ('winfield-isle-of-lights-at-island-park-ks', 'nightly to December 30, 6 to 10 pm.'),
                                     ('a-country-christmas-at-fulton-valley-farms-towanda-ks', 'December 26 to 30, 5:30 to 9 pm.'),
                                     ('holiday-lights-at-hutchinson-zoo-ks', 'December 25 to 27, 6 to 9 pm.'),
                                     ('zoo-lights-joy-to-the-world-topeka-ks', 'to December 27, 5 to 10 pm that week.')])]
CALM_P = 'None of the hosts on this page bill an event as sensory friendly. The drive-through lights in Topeka are seen from your own car, and the McPherson movie afternoon is short and indoors. The Overland Park guide has a sensory-friendly Santa.'
CALM = [('From the car', [('winter-wonderland-a-celebration-of-lights-benefitting-tarc-topeka-ks', 'drive-through only, a suggested donation at the gate.'),
                          ('topeka-bible-church-christmas-light-show-ks', 'watched from your car.')]),
        ('Short and indoors', [('free-holiday-movies-at-mcpherson-opera-house-ks', 'a free afternoon movie in the opera house.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Kansas',
            lede='Many of Kansas&rsquo;s best-known Christmas nights are run by zoos, gardens, churches and volunteers, and some go back decades.',
            steps=[('Winfield', 'Isle of Lights', 'The Winfield Arts and Humanities Council hosts the light display in Island Park, open nightly to December 30.'),
                   ('Topeka', 'Winter Wonderland', 'The drive-through display has lit up Topeka since 1997, and every donation at the gate goes to TARC.'),
                   ('Towanda', 'A Country Christmas', 'Fulton Valley Farms lists 2 million lights set to music and a live Nativity every open night.'),
                   ('2026', 'This year', 'The Hutchinson Zoo&rsquo;s lights, once called Nights Before Christmas, open on December 12.')],
            today=[('Winfield Isle of Lights', 'Nightly to December 30.'), ('Holiday Lights at the Hutchinson Zoo', 'December 12 to 27, select nights.'),
                   ('Illuminations at Botanica', 'Nightly through January 2.'), ('Zoo Lights at the Topeka Zoo', 'To December 27.'),
                   ('The Nutcracker, A Kansas Ballet', 'Lawrence, December 11 to 13.')],
            kid='At Fulton Valley Farms in Towanda, you can meet real reindeer, the kind people picture pulling Santa&rsquo;s sleigh.')
HIST_FAQ = [('When is Winfield Isle of Lights in 2026?', 'Nightly from 6 to 10 pm through December 30, 2026, in Island Park, Winfield. The Winfield Arts and Humanities Council hosts it; call (620) 221-2161 for more.'),
            ('When are the Holiday Lights at the Hutchinson Zoo?', 'Weekends in December from December 12, 2026; the Visit Hutch calendar lists December 12, 18, 19 and 25 to 27, 6 to 9 pm. Tickets are $10 a person, with a buy three, get one free offer in advance.'),
            ('Which areas does this guide cover?', 'McPherson, Manhattan, Emporia and Hays, plus the biggest events from our Wichita, Topeka and Overland Park and Johnson County guides. Those three have every event we checked in their areas.'),
            ('Is there a Christmas train in Kansas?', 'Yes: the Cowtown Santa Express runs from Abilene on the Abilene and Smoky Valley Railroad, and Watson&rsquo;s Christmas Express is a small train in Wichita. Dates and prices are on each ride&rsquo;s page.')]
EXTRA_SQL = []
