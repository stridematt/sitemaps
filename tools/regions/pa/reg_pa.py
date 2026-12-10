from ev_pa_all import pick2
from reg_pa_base import PA2, G, STATE_G, cid_for, EVE, TRAIN_LINKS, TR_X, trains, RIDES2, auto_break, auto_calm
# The state guide (Dec 10 2026, Pennsylvania pass 2): Greensburg, Latrobe, Washington, New Castle, Ellwood City, Ambridge and
# the rest of western Pennsylvania outside the Pittsburgh guide, Lock Haven, Pottsville, Reading, Altoona, Erie, Meadville and
# Scranton, plus the biggest events of every other Pennsylvania guide (the same event pages): the Pittsburgh Zoo and Kennywood
# lights, Philadelphia's Christmas Village and Morris Arboretum, Ironstone Ranch, Longwood, Elmwood Park Zoo, Christkindlmarkt,
# Coca-Cola Park, Candylane and Hershey Gardens. Two flagship events were missing from the site and are new event pages
# (ev_new2.py): Koziar's Christmas Village (Bernville, near Reading) and Holiday Lights on the Lake (Lakemont Park, Altoona).
E = pick2('pa')
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): /christmas-events/pennsylvania has 403 impressions and 16 clicks at 7.0; the
# Altoona town page 1,371 (18 clicks; "altoona christmas parade" is over), Scranton 489, Reading 450, Washington 226 ("santa
# trolley washington pa" 92 at 7.3), Latrobe 203, Erie 195, Meadville 188, New Castle 147. "lights on the lake altoona" (113 +
# 36) points at Lakemont's old event page, now gone, so the new page takes it. Statewide searches are mostly trains (the train
# guide's). The city and region guides lead with Zoo Lights, the Christmas Village, Strasburg, Elmwood Park Zoo, Coca-Cola Park
# and Candylane, so this page leaves those out of its description (guideSkip) and leads with Koziar's Christmas Village; its
# weekend page leads with Overly's Country Christmas.
NAV = dict(G=G, state='Pennsylvania',
           regions=[('philadelphia', 'Philadelphia', 'Philadelphia, Center City, Chestnut Hill, Manayunk and the city&rsquo;s neighborhoods', []),
                    ('philadelphia-suburbs', 'Philadelphia Suburbs', 'West Chester, Kennett Square, Media, Wayne, King of Prussia, Norristown, Doylestown, New Hope and Bucks County', []),
                    ('lehigh-valley', 'Allentown and the Lehigh Valley', 'Allentown, Bethlehem, Easton and Jim Thorpe', []),
                    ('lancaster', 'Lancaster', 'Lancaster, Strasburg, Lititz, Ephrata, Elizabethtown, Adamstown and New Holland', []),
                    ('harrisburg-hershey', 'Harrisburg, Hershey and York', 'Harrisburg, Hershey, Mechanicsburg, Camp Hill, Shippensburg, York and Hanover', []),
                    ('pittsburgh', 'Pittsburgh', 'Pittsburgh, Bethel Park, Mount Lebanon, Carnegie, Monroeville, Sewickley, Cranberry Township and the North Hills', [])],
           here=['Greensburg', 'Latrobe', 'Washington', 'New Castle', 'Ambridge', 'Altoona', 'Reading', 'Lock Haven'],
           here_name='Greensburg, Washington, Altoona, Reading and the rest of Pennsylvania',
           weekend=STATE_G + '/this-weekend',
           intro='Rally splits Pennsylvania into three city guides, three region guides and this page. Pick your part of the state: each guide has every event we checked there, suburbs included.',
           foot='')
R = dict(PA2, key='pennsylvania', lat=40.6, lng=-77.6, path=STATE_G, name='Pennsylvania',
         short='Pennsylvania', say='Pennsylvania', around='across Pennsylvania', area='Pennsylvania', state=True, nav=NAV, **{'in': 'in Pennsylvania'},
         h1='Christmas Events in Pennsylvania for Kids, Families and Couples (2026): Greensburg, Altoona, Reading and Every City and Region Guide',
         seo_title='Pennsylvania Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Pennsylvania: Koziar&rsquo;s Christmas Village near Reading, Lakemont&rsquo;s Lights on the Lake, Overly&rsquo;s and every guide.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + G.format('philadelphia') + '">Philadelphia</a>, '
                     '<a href="' + G.format('pittsburgh') + '">Pittsburgh</a> and <a href="' + G.format('lancaster') + '">Lancaster</a>, with their suburbs, and in '
                     '<a href="' + G.format('philadelphia-suburbs') + '">the Philadelphia Suburbs</a>, <a href="' + G.format('lehigh-valley') + '">Allentown and the Lehigh Valley</a> '
                     'and <a href="' + G.format('harrisburg-hershey') + '">Harrisburg, Hershey and York</a>.</p>'),
         towns=['Greensburg', 'Latrobe', 'Washington', 'New Castle', 'Ambridge', 'Altoona', 'Bernville', 'Lock Haven'],
         picks=['koziars-christmas-village-bernville-pa', 'holiday-lights-on-the-lake-at-lakemont-park-altoona-pa', 'overlys-country-christmas-at-westmoreland-fairgrounds-greensburg-pa',
                'christmas-at-the-village-at-old-economy-village-ambridge-pa', 'compass-inn-museum-by-candlelight-celebrating-the-yuletide-laughlintown-pa',
                'christmas-in-the-park-at-ewing-park-ellwood-city-pa', 'santa-trolley-washington-pa', 'zoo-lights-drive-thru-pittsburgh-pa',
                'christmas-village-in-philadelphia-pa', 'a-longwood-christmas-kennett-square-pa', 'christkindlmarkt-bethlehem-pa', 'hersheypark-christmas-candylane-pa'],
         nb=[(G.format('philadelphia'), 'Philadelphia'), (G.format('pittsburgh'), 'Pittsburgh'), (G.format('lancaster'), 'Lancaster'), (G.format('philadelphia-suburbs'), 'Philadelphia Suburbs'),
             (G.format('lehigh-valley'), 'Allentown and the Lehigh Valley'), (G.format('harrisburg-hershey'), 'Harrisburg, Hershey and York')],
         faq_events=['koziars-christmas-village-bernville-pa', 'holiday-lights-on-the-lake-at-lakemont-park-altoona-pa', 'overlys-country-christmas-at-westmoreland-fairgrounds-greensburg-pa',
                     'christmas-at-the-village-at-old-economy-village-ambridge-pa', 'compass-inn-museum-by-candlelight-celebrating-the-yuletide-laughlintown-pa', 'santa-trolley-washington-pa'])

LEDE = ('Outside the big cities, Pennsylvania keeps its Christmas in light shows people have driven to for generations. '
        'Koziar&rsquo;s Christmas Village outside Reading is in its 79th season, Lakemont Park in Altoona runs its 30th Holiday Lights on the Lake, '
        'and Overly&rsquo;s Country Christmas in Greensburg has been run by volunteers since 1956. '
        'West of the mountains there is Belsnickel at Old Economy Village in Ambridge, a candlelit inn in Laughlintown and a Santa trolley in Washington, '
        'and the biggest events from our six city and region guides are here too. Every listing was checked on the organizer&rsquo;s own site.')
WHO = [('With our kids', 'A drive through <a href="/christmas-events/holiday-lights-on-the-lake-at-lakemont-park-altoona-pa">Holiday Lights on the Lake</a> in Altoona, $18 for the whole car, with Santa in his village.'),
       ('With the grandparents and cousins', 'A Saturday walk through <a href="/christmas-events/koziars-christmas-village-bernville-pa">Koziar&rsquo;s Christmas Village</a>, open until 10, with the indoor trains.'),
       ('Just the two of us', '<a href="/christmas-events/compass-inn-museum-by-candlelight-celebrating-the-yuletide-laughlintown-pa">Compass Inn by candlelight</a> in Laughlintown, then dinner in Ligonier.')]
HOW_H = 'How we&rsquo;d plan a Pennsylvania Christmas with this guide'
HOW = ['<strong>Start with the region finder.</strong> Philadelphia, Pittsburgh and Lancaster have city guides with their suburbs, and the Philadelphia Suburbs, the Lehigh Valley and Harrisburg each have one too; this page holds the rest of the state.',
       '<strong>Most of these are drives.</strong> Koziar&rsquo;s, Lakemont, Overly&rsquo;s, Ellwood City and New Castle are light shows you see from the car or on a short walk, so we would plan the evening around one of them.',
       '<strong>Open a card</strong> for the hours, the price or the word free when the host says so, the ages and our note for parents.']
BIG_P = 'Twelve we would cross the state for, from Koziar&rsquo;s valley of lights to Longwood and Candylane. Every date was read on the host&rsquo;s own page; open one for prices and our note.'
FOUND_WHERE = 'in Greensburg, Latrobe, Laughlintown, Washington, New Castle, Ellwood City, Pulaski, Ambridge, Monaca, Kittanning, Lock Haven, Altoona and Bernville, plus the biggest events of our Philadelphia, Pittsburgh, Lancaster, Philadelphia Suburbs, Lehigh Valley and Harrisburg guides'
DAYS_H = 'Our perfect Christmas day in Pennsylvania, three ways'
DAYS_P = 'A western Pennsylvania Saturday with our kids, Koziar&rsquo;s with the whole family, and a candlelit evening for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A Santa trolley, then the Washington parade', lede='Saturday, December 12, Washington.',
      stops=[('Morning', 'santa-trolley-washington-pa', 'Santa Trolley at the Pennsylvania Trolley Museum', 'The ticket covers the ride, the Festival of Trees and the toy trains.'),
             ('7 pm', 'downtown-washington-christmas-parade-pa', 'Downtown Washington Christmas Parade', 'Free, downtown.')],
      x=f'Near Pittsburgh&rsquo;s north side instead? The free <a href="#{cid("ohio-valley-lines-model-railroad-holiday-open-house-in-monaca-pa")}" data-card="">Ohio Valley Lines open house</a> in Monaca runs noon to 5.'),
 dict(k='family', who='With the whole family', ti='A village of lights near Reading', lede='Saturday, December 19, Bernville.',
      stops=[('5 pm', 'koziars-christmas-village-bernville-pa', 'Koziar&rsquo;s Christmas Village', 'Open 5 to 10 pm on Saturdays; pay at the gate, parking is free.')],
      x=f'West of the mountains? <a href="#{cid("overlys-country-christmas-at-westmoreland-fairgrounds-greensburg-pa")}" data-card="">Overly&rsquo;s Country Christmas</a> in Greensburg is open until 10 that night.'),
 dict(k='couple', who='Just the two of us', ti='A candlelit inn and Overly&rsquo;s', lede='Saturday, December 12, Laughlintown and Greensburg. We&rsquo;d book the sitter early.',
      stops=[('4 pm', 'compass-inn-museum-by-candlelight-celebrating-the-yuletide-laughlintown-pa', 'Compass Inn Museum by Candlelight', 'Docent tours room by room, 4 to 8 pm; book a start time.'),
             ('7 pm', 'overlys-country-christmas-at-westmoreland-fairgrounds-greensburg-pa', 'Overly&rsquo;s Country Christmas', 'Fridays and Saturdays until 10 pm; the $5 Park and Walk skips the car line.')],
      x=f'Rather a Friday? <a href="#{cid("winter-nights-at-the-westmoreland-museum-of-american-art-greensburg-pa")}" data-card="">Winter Nights at the Westmoreland Museum</a> are free, 5 to 8 pm.'),
]
TR_H = 'Christmas train rides in Pennsylvania'
TR_P = 'Pennsylvania has Santa trains in every corner of the state. Near this page&rsquo;s towns: the Everett Railroad&rsquo;s Santa Express from Hollidaysburg, near Altoona; the Santa Trolley in Washington; the North Pole Limited in Scranton; and the Reading and Northern&rsquo;s Santa Claus Special from Reading.'
TRAINS = trains('Santa trains across Pennsylvania', [RIDES2['hollidaysburg'], RIDES2['washington'], RIDES2['scranton'], RIDES2['reading'], RIDES2['rockhill'], RIDES2['bellefonte'],
                RIDES2['strasburg'], RIDES2['jimthorpe'], RIDES2['newhope']], 'Each ride&rsquo;s page has its dates, fares and seats.')
BREAK_H = 'Things to do in Pennsylvania with kids December 26 to 30, 2026'
BREAK_P = 'Koziar&rsquo;s and Lakemont stay open every night into January, Overly&rsquo;s runs to December 30, and the Westmoreland Museum has free open days on December 28 and 29.'
BREAK = auto_break(E)
CALM_P = 'For a quieter outing, the Ohio Valley Lines model railroad in Monaca is a free weekend afternoon, and the drive-through lights in Ellwood City and New Castle never leave the car.'
CALM = auto_calm(E) or [('Small and short', [('ohio-valley-lines-model-railroad-holiday-open-house-in-monaca-pa', 'a free afternoon with the model trains.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in small-town Pennsylvania',
            lede='Some of the oldest Christmas light shows in the country are on this page, kept going by families and volunteers.',
            steps=[('79 seasons', 'Koziar&rsquo;s Christmas Village', 'The valley of lights at Koziar&rsquo;s in Bernville opens on the first Saturday in November, a tradition now in its 79th season.'),
                   ('Since 1956', 'Overly&rsquo;s Country Christmas', 'A nonprofit run mostly by volunteers keeps Overly&rsquo;s walk-around Christmas Village going at the Westmoreland Fairgrounds.'),
                   ('30 years', 'Holiday Lights on the Lake', 'Lakemont Park in Altoona, open since 1894, runs its 30th drive-through of more than 200 displays this year.'),
                   ('2026', 'This year', 'Pennsylvania now has three city guides and three region guides on Rally; this page keeps the towns between them and the biggest events of each.')],
            today=[('Koziar&rsquo;s Christmas Village', 'Bernville, every night to January 2.'), ('Holiday Lights on the Lake', 'Altoona, every night to January 3.'),
                   ('Overly&rsquo;s Country Christmas', 'Greensburg, select nights to December 30.'), ('Christmas in the Park', 'Ellwood City, free, nightly to December 23.'),
                   ('Parade of Lights', 'Pearson Park, New Castle, to January 1.')],
            kid='At Old Economy Village in Ambridge, ask about Belsnickel, the Pennsylvania Dutch Santa Claus who decides who is naughty and who is nice.')
HIST_FAQ = [('How much is Koziar&rsquo;s Christmas Village?', 'At the gate: free for ages 3 and under, $12 for ages 4 to 10, $14 for 11 to 64 and $13 for seniors and military, with $5 more a ticket on Prime Nights (Friday to Sunday and Christmas week). Parking is free.'),
            ('When is Holiday Lights on the Lake in Altoona?', 'Every night from November 13, 2026 to January 3, 2027, holidays included, at Lakemont Park. A standard car is $18, and Santa is in Santa&rsquo;s Village for photos every night through December 23.'),
            ('Which areas does this guide cover?', 'Greensburg, Latrobe, Washington, New Castle, Beaver County, Butler and Kittanning in the west, Lock Haven, Altoona, Pottsville, Reading, Erie, Meadville and Scranton, plus the biggest events from our Philadelphia, Pittsburgh, Lancaster, Philadelphia Suburbs, Lehigh Valley and Harrisburg guides.'),
            ('Is there a Christmas train in Pennsylvania?', 'Many. Strasburg Rail Road, the New Hope Railroad and the Lehigh Gorge Scenic Railway are the best known, and near this page&rsquo;s towns the Everett Railroad runs a Santa Express from Hollidaysburg and the Pennsylvania Trolley Museum runs its Santa Trolley in Washington. Each ride&rsquo;s page has its dates.')]
EXTRA_SQL = []
