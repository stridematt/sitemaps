from ev_oh_all import A, pick
from reg_oh_base import OH, G, COLUMBUS, CINCINNATI, CLEVELAND, AKRON, DAYTON, TOLEDO, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# The state guide (rebuilt in Ohio pass 2, Dec 10 2026): Mansfield, Marietta, Youngstown, Burton, New Philadelphia, Lancaster and
# the rest of the towns no city or region guide reaches, plus the biggest events of every other Ohio guide: the light shows of the
# Columbus, Cincinnati, Cleveland and Akron guides, and the leads of the new Dayton and Toledo region guides (the same event pages).
E = pick('oh')
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): statewide searches are mostly Christmas trains ("north pole express lebanon
# ohio", "polar express dennison ohio", "polar express train ride ohio", about 2,000 together), which belong to the Ohio train
# guide and the ride pages; the /christmas-events/ohio page has 321 impressions (13 clicks). Pass 2 gives Toledo (its town page
# 1,349 impressions) and Dayton (618, plus 565 on its weekend page) region guides of their own, which lead with Lights Before
# Christmas and A Carillon Christmas; this page keeps those as cards but no longer leads with them (guideSkip), and leads with
# Christmas at Kingwood in Mansfield (the guide) and Memories of Christmas Past in Youngstown (the weekend page). The city guides'
# zoo light shows and Castle Noel stay out of the description too, and so does every parade (all over).
NAV = dict(G=G, state='Ohio',
           regions=[('cleveland', 'Cleveland', 'Cleveland, Lakewood, Parma, Strongsville, Westlake, Avon, Lorain, Elyria, Mentor, Willoughby, Kirtland, Painesville and Chagrin Falls', []),
                    ('akron', 'Akron', 'Akron, Cuyahoga Falls, Stow, Hudson, Kent, Green, Canton, Medina and Brunswick', []),
                    ('columbus', 'Columbus', 'Columbus, Dublin, Hilliard, Upper Arlington, Powell, Delaware, New Albany, Gahanna, Reynoldsburg, Pickerington and Grove City', []),
                    ('cincinnati', 'Cincinnati', 'Cincinnati, Hamilton, Fairfield, Middletown, Lebanon and Northern Kentucky', []),
                    ('dayton', 'Dayton and the Miami Valley', 'Dayton, Kettering, Centerville, Beavercreek, Fairborn, Vandalia, Huber Heights, Englewood, Sidney, Piqua and Clifton', []),
                    ('toledo', 'Toledo and Northwest Ohio', 'Toledo, Maumee, Perrysburg, Sylvania, Findlay, Bellevue and Archbold', [])],
           here=['Mansfield', 'Youngstown', 'Marietta', 'Burton', 'New Philadelphia', 'Lancaster', 'Rock Creek'],
           here_name='Mansfield, Youngstown, Marietta and the rest of Ohio',
           weekend='/ohio-events/best-christmas-activities/this-weekend',
           intro='Rally splits Ohio into four city guides, two region guides and this page. Pick your part of the state: each guide has every event we checked there, suburbs included.',
           foot='')
R = dict(OH, key='ohio', lat=40.25, lng=-82.8, path=STATE, name='Ohio',
         short='Ohio', say='Ohio', around='across Ohio', area='Ohio', state=True, nav=NAV, **{'in': 'in Ohio'},
         h1='Ohio Christmas Events for Kids, Families and Couples (2026): Mansfield, Youngstown and Every City and Region Guide',
         seo_title='Ohio Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Ohio: Christmas at Kingwood in Mansfield, Memories of Christmas Past in Youngstown, Burton&rsquo;s Nativity Story and every guide.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + CLEVELAND + '">Cleveland</a>, '
                     '<a href="' + AKRON + '">Akron</a>, <a href="' + COLUMBUS + '">Columbus</a> and <a href="' + CINCINNATI + '">Cincinnati</a>, with their suburbs, '
                     'and in <a href="' + DAYTON + '">Dayton and the Miami Valley</a> and <a href="' + TOLEDO + '">Toledo and Northwest Ohio</a>.</p>'),
         towns=['Mansfield', 'Youngstown', 'Marietta', 'Burton', 'New Philadelphia', 'Lancaster', 'Rock Creek'],
         picks=['christmas-at-kingwood-mansfield-oh', 'memories-of-christmas-past-youngstown-oh', 'the-nativity-story-at-century-village-museum-burton-oh',
                'lights-before-christmas-toledo-oh', 'a-carillon-christmas-dayton-oh', 'legendary-lights-of-historic-clifton-mill-clifton-oh',
                'the-polar-express-pajama-matinee-and-teddy-bear-clinic-marietta-oh', 'childrens-gingerbread-house-decorating-mansfield-oh', 'pioneer-trails-tree-farm-youngstown-oh',
                'holidays-at-the-manor-house-toledo-oh', 'pnc-festival-of-lights-cincinnati-oh', 'wild-winter-lights-presented-by-nopec-cleveland-oh'],
         nb=[(CLEVELAND, 'Cleveland'), (AKRON, 'Akron'), (COLUMBUS, 'Columbus'), (CINCINNATI, 'Cincinnati'), (DAYTON, 'Dayton and the Miami Valley'), (TOLEDO, 'Toledo and Northwest Ohio')],
         faq_events=['christmas-at-kingwood-mansfield-oh', 'memories-of-christmas-past-youngstown-oh', 'the-nativity-story-at-century-village-museum-burton-oh',
                     'the-polar-express-pajama-matinee-and-teddy-bear-clinic-marietta-oh', 'childrens-gingerbread-house-decorating-mansfield-oh', 'santa-at-the-burton-log-cabin-oh'])

LEDE = ('Between the big cities, an Ohio December is a road trip through small towns that each keep one tradition. '
        'In Mansfield, Kingwood Hall is dressed on three floors for Mr. King&rsquo;s Christmas, lit until 9 most evenings to December 30. '
        'Youngstown&rsquo;s Arms Family Museum fills its rooms with costumes from White Christmas for its 18th Memories of Christmas Past, Burton&rsquo;s Century Village stages The Nativity Story in an old church, and Marietta&rsquo;s theater pairs The Polar Express with a teddy bear clinic. '
        'The biggest events from our six city and region guides are here as well, from the Toledo Zoo&rsquo;s lights to Carillon Park in Dayton. Every listing was checked on the organizer&rsquo;s own site.')
WHO = [('With our kids', 'The <a href="/christmas-events/the-polar-express-pajama-matinee-and-teddy-bear-clinic-marietta-oh">Polar Express pajama matinee</a> in Marietta, teddy bear clinic first.'),
       ('With the grandparents and cousins', 'A timed walk through <a href="/christmas-events/christmas-at-kingwood-mansfield-oh">Christmas at Kingwood</a>, free for kids 6 and under.'),
       ('Just the two of us', 'An afternoon at <a href="/christmas-events/memories-of-christmas-past-youngstown-oh">Memories of Christmas Past</a> in Youngstown, on a December Saturday, when it stays open until 7.')]
HOW_H = 'How we&rsquo;d plan an Ohio Christmas with this guide'
HOW = ['<strong>Pick your corner first.</strong> Mansfield sits between Cleveland and Columbus on I-71, Youngstown and Burton are in the northeast, and Marietta and Lancaster are in the southeast hills; the region finder above sends you to the right guide.',
       '<strong>Open a card before you drive</strong>. Each one holds the hours, the price or the word free when the host says so, the ages, a map and our note for parents.',
       '<strong>Use the city and region guides for the metros.</strong> Cleveland, Akron, Columbus, Cincinnati, Dayton and Toledo each keep every event we checked there; this page carries only their biggest few.']
BIG_P = 'Twelve we would cross the state for, from Kingwood&rsquo;s greenhouse to the Mahoning Valley and the zoo lights. Every date matches the host&rsquo;s own page; open one for prices and our note.'
FOUND_WHERE = 'in Mansfield, Youngstown, Burton, Marietta, New Philadelphia, Lancaster and Rock Creek, plus the biggest events of our Cleveland, Akron, Columbus, Cincinnati, Dayton and Toledo guides'
DAYS_H = 'Our perfect Christmas day in Ohio, three ways'
DAYS_P = 'A small-town Saturday in the northeast with our kids, Mansfield with the whole family, and an afternoon in Youngstown for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A village Santa, then a nativity play', lede='Saturday, December 12, Burton.',
      stops=[('11 am', 'santa-at-the-burton-log-cabin-oh', 'Santa at the Burton Log Cabin', 'On the village square; the chamber recommends a reservation by phone.'),
             ('6 pm', 'the-nativity-story-at-century-village-museum-burton-oh', 'The Nativity Story at Century Village Museum', 'About 45 minutes in the historic Auburn Church; $10 a person, with a second show at 7:30.')],
      x=f'Further south? The <a href="#{cid("christmas-workshop-for-kids-new-philadelphia-oh")}" data-card="">Christmas Workshop for Kids</a> in New Philadelphia runs 1 to 4 pm that day, and the gifts go home wrapped.'),
 dict(k='family', who='With the whole family', ti='Gingerbread, then the mansion lit up', lede='Sunday, December 13, Mansfield.',
      stops=[('2 pm', 'childrens-gingerbread-house-decorating-mansfield-oh', 'Children&rsquo;s Gingerbread House Workshop at Kingwood', 'One ticket covers a house for up to two children and one adult.'),
             ('4 pm', 'christmas-at-kingwood-mansfield-oh', 'Christmas at Kingwood', 'Kingwood Hall, the lit greenhouse and the gardens, open until 9 pm.')],
      x=f'In the southeast? The <a href="#{cid("the-polar-express-pajama-matinee-and-teddy-bear-clinic-marietta-oh")}" data-card="">Polar Express pajama matinee</a> in Marietta is the next Saturday, December 19, doors at 1 pm.'),
 dict(k='couple', who='Just the two of us', ti='A tree farm, then White Christmas costumes', lede='Saturday, December 19, Youngstown. We&rsquo;d book the sitter early.',
      stops=[('11 am', 'pioneer-trails-tree-farm-youngstown-oh', 'Pioneer Trails Tree Farm', 'Open 10 to 5 on weekends; cut your own tree, or pick up a wreath. Dogs are welcome.'),
             ('2 pm', 'memories-of-christmas-past-youngstown-oh', 'Memories of Christmas Past at the Arms Family Museum', 'December Saturdays it stays open until 7 pm; the White Christmas costumes are the centerpiece.')],
      x=f'Rather an evening out? <a href="#{cid("christmas-at-kingwood-mansfield-oh")}" data-card="">Christmas at Kingwood</a> is open until 9 pm that night.'),
]
TR_H = 'Christmas train rides in Ohio'
TR_P = 'Ohio has more Santa trains than any one weekend can hold. Near this page&rsquo;s towns, the Zanesville and Western runs from Mount Perry and the Hocking Valley train from Nelsonville; the Polar Express in Dennison has its last weekend, and our Dayton and Toledo guides list the trains near them.'
TRAINS = trains(['dennison', 'mtperry', 'nelsonville', 'orrville', 'wellington', 'lebanon', 'findlay', 'bellevue'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Ohio with kids December 26 to 30, 2026'
BREAK_P = 'Kingwood stays open to December 30, Memories of Christmas Past runs to December 31, and the zoo light shows in Toledo, Cincinnati and Powell run into the new year.'
BREAK = auto_break(E)
CALM_P = 'The library story times in Rock Creek and the small workshops in New Philadelphia and Mansfield are short and capped, a quieter pick for little ones.'
CALM = auto_calm(E) or [('Small and short', [('story-time-holly-jolly-christmas-party-rock-creek-oh', 'forty-five minutes at the library.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in small-town Ohio',
            lede='The places on this page are old ones: a gardens estate in Mansfield, a museum house in Youngstown, a village of restored buildings in Burton.',
            steps=[('Kingwood Hall', 'Mr. King&rsquo;s Christmas', 'The old Kingwood mansion in Mansfield is decorated across three floors, with a Community Tree Walk in Roost Hall and the Carriage House.'),
                   ('18 seasons', 'Memories of Christmas Past', 'Youngstown&rsquo;s Arms Family Museum has dressed its rooms for Christmas for 18 seasons; this year&rsquo;s centerpiece is White Christmas: The Exhibition.'),
                   ('Auburn Church', 'The Nativity Story', 'Century Village Museum in Burton stages the nativity as a live performance in its historic Auburn Church, on three nights this December.'),
                   ('2026', 'This year', 'Ohio now has six city and region guides on Rally; this page keeps the towns between them and the biggest event from each.')],
            today=[('Christmas at Kingwood', 'Mansfield, most evenings through December 30.'), ('Memories of Christmas Past', 'Youngstown, Tuesday to Sunday through December 31.'),
                   ('The Nativity Story', 'Century Village Museum, Burton, December 11 to 13.'), ('Santa at the Burton Log Cabin', 'Burton, weekends through December 20.'),
                   ('Pioneer Trails Tree Farm', 'Youngstown, daily to December 22.')],
            kid='At the Arms Family Museum in Youngstown, look for Santa&rsquo;s Village and Workshop and the Jack Frost winter scene, then count the nativities from around the world.')
HIST_FAQ = [('How much is Christmas at Kingwood?', 'Advance timed tickets are $12 for ages 19 and up and $6 for ages 7 to 18; kids 6 and under are free. It runs most evenings from 4 to 9 pm through December 30, closed December 14, 15, 24 and 25.'),
            ('When is Memories of Christmas Past in Youngstown?', 'November 14 to December 31, 2026, Tuesday to Sunday from noon to 4 pm, and until 7 pm on December Saturdays. Admission is $10 for adults and $8 for ages 3 to 18; under 3 are free.'),
            ('Which areas does this guide cover?', 'Mansfield, Youngstown and Boardman, Burton, Marietta, New Philadelphia, Lancaster, Granville, Rock Creek and Milan, plus the biggest events from our Cleveland, Akron, Columbus, Cincinnati, Dayton and Toledo guides.'),
            ('Is there a Christmas train in Ohio?', 'Yes, several. The Polar Express in Dennison has its last dates December 10 to 13, the Zanesville and Western runs from Mount Perry on weekends to December 20, and the North Pole Express in Lebanon runs to December 23. Each ride&rsquo;s page has its dates and seats.')]
EXTRA_SQL = []
