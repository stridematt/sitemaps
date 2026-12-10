from ev_oh_all import A, pick
from reg_oh_base import OH, G, COLUMBUS, CINCINNATI, CLEVELAND, AKRON, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# The state guide: Toledo and Findlay, Dayton and the Miami Valley, Mansfield, Marietta, Youngstown, Burton, New Philadelphia,
# Lancaster and the rest of the towns no city guide reaches (Dayton and Toledo are each under the 15-event floor for a region of
# their own after the Dec 10 host recheck), plus the biggest light shows of the Columbus, Cincinnati, Cleveland and Akron guides
# (the same event pages, rechecked on their hosts the same day).
E = pick('oh')
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): statewide searches are mostly Christmas trains ("north pole express lebanon
# ohio", "polar express dennison ohio", "polar express train ride ohio", about 2,000 together), which belong to the Ohio train
# guide and the ride pages. By place, the Toledo town page leads the towns this guide takes in (1,349 impressions, 53 clicks),
# then Dayton (618, plus 565 on its weekend page), Findlay (409), Marietta (373), Granville (368) and Youngstown (361); the
# /christmas-events/ohio page has 321 (13 clicks). The guide leads with Lights Before Christmas at the Toledo Zoo (its event
# page sits at 8.2 with 11 clicks, so no page of ours wins it at 8 or better) and the weekend page with Christmas at Kingwood
# in Mansfield. The city guides' own leads (the zoo light shows, Castle Noel) are cards here but stay out of the description
# (guideSkip), and so do the parades: Marietta's, Youngstown's and Perrysburg's are over.
NAV = dict(G=G, state='Ohio',
           regions=[('cleveland', 'Cleveland', 'Cleveland, Lakewood, Parma, Strongsville, Westlake, Avon, Lorain, Elyria, Mentor, Willoughby, Kirtland, Painesville and Chagrin Falls', []),
                    ('akron', 'Akron', 'Akron, Cuyahoga Falls, Stow, Hudson, Kent, Green, Canton, Medina and Brunswick', []),
                    ('columbus', 'Columbus', 'Columbus, Dublin, Hilliard, Upper Arlington, Powell, Delaware, New Albany, Gahanna, Reynoldsburg, Pickerington and Grove City', []),
                    ('cincinnati', 'Cincinnati', 'Cincinnati, Hamilton, Fairfield, Middletown, Lebanon and Northern Kentucky', [])],
           here=['Toledo', 'Findlay', 'Dayton', 'Kettering', 'Mansfield', 'Marietta', 'Youngstown', 'Burton'],
           here_name='Toledo, Dayton and the rest of Ohio',
           weekend='/ohio-events/best-christmas-activities/this-weekend',
           intro='Rally splits Ohio into the Cleveland, Akron, Columbus and Cincinnati city guides and this page. Pick your part of the state: each guide has every event we checked there, suburbs included.',
           foot='')
R = dict(OH, key='ohio', lat=40.25, lng=-82.8, path=STATE, name='Ohio',
         short='Ohio', say='Ohio', around='across Ohio', area='Ohio', state=True, nav=NAV, **{'in': 'in Ohio'},
         h1='Ohio Christmas Events for Kids, Families and Couples (2026): Toledo, Dayton and Every City Guide',
         seo_title='Ohio Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Ohio: Lights Before Christmas at the Toledo Zoo, Christmas at Kingwood, Woodland Lights near Dayton and every city guide.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + CLEVELAND + '">Cleveland</a>, '
                     '<a href="' + AKRON + '">Akron</a>, <a href="' + COLUMBUS + '">Columbus</a> and <a href="' + CINCINNATI + '">Cincinnati</a>, with their suburbs.</p>'),
         towns=['Toledo', 'Maumee', 'Findlay', 'Dayton', 'Kettering', 'Beavercreek', 'Sidney', 'Mansfield', 'Marietta', 'Youngstown', 'Burton', 'Lancaster'],
         picks=['lights-before-christmas-toledo-oh', 'christmas-at-kingwood-mansfield-oh', 'woodland-lights-at-countryside-park-dayton-oh',
                'memories-of-christmas-past-youngstown-oh', 'the-nativity-story-at-century-village-museum-burton-oh', 'christmas-with-the-claus-toledo-oh',
                'the-polar-express-pajama-matinee-and-teddy-bear-clinic-marietta-oh', 'a-christmas-carol-at-the-historic-sidney-theatre-oh',
                'candy-cane-hunts-kettering-oh', 'pnc-festival-of-lights-cincinnati-oh', 'wildlights-powell-oh', 'wild-winter-lights-presented-by-nopec-cleveland-oh'],
         nb=[(CLEVELAND, 'Cleveland'), (AKRON, 'Akron'), (COLUMBUS, 'Columbus'), (CINCINNATI, 'Cincinnati')],
         faq_events=['lights-before-christmas-toledo-oh', 'christmas-at-kingwood-mansfield-oh', 'woodland-lights-at-countryside-park-dayton-oh',
                     'memories-of-christmas-past-youngstown-oh', 'the-nativity-story-at-century-village-museum-burton-oh', 'paws-and-claus-photos-with-santa-at-twinkle-nights-findlay-oh'])

LEDE = ('Outside the four big cities, an Ohio December is a drive between small lit places. The Toledo Zoo stays open after dark every night through December 31 for Lights Before Christmas, with Santa in his lodge and reindeer in the Broadway Pavilion. '
        'Kingwood Hall in Mansfield is dressed on three floors for Mr. King&rsquo;s Christmas, Washington Township lights Woodland Lights for the 35th time near Dayton, and Youngstown&rsquo;s Arms Family Museum fills its rooms with costumes from White Christmas. '
        'The biggest zoo light shows from our Cleveland, Akron, Columbus and Cincinnati guides are here too. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'An evening at <a href="/christmas-events/lights-before-christmas-toledo-oh">Lights Before Christmas</a> at the Toledo Zoo, with a stop at Santa&rsquo;s Lodge before 8 pm.'),
       ('With the grandparents and cousins', 'A timed walk through <a href="/christmas-events/christmas-at-kingwood-mansfield-oh">Christmas at Kingwood</a>, free for kids 6 and under.'),
       ('Just the two of us', '<a href="/christmas-events/a-christmas-carol-at-the-historic-sidney-theatre-oh">A Christmas Carol</a> at the Historic Sidney Theatre on a Friday night.')]
HOW_H = 'How we&rsquo;d plan an Ohio Christmas with this guide'
HOW = ['<strong><a href="#find">Start with the town filter</a></strong>. From Toledo to Marietta is close to four hours, so we would pick the corner of the state first and let Weekend narrow it to Saturday and Sunday.',
       '<strong>Open a card before you go</strong>. Each one holds the hours, the price or the word free when the host says so, the ages, a map and our note for parents.',
       '<strong>Use the city guides for the metros.</strong> Cleveland, Akron, Columbus and Cincinnati each keep every event we checked there, suburbs included; this page carries a few of their biggest light shows.']
BIG_P = 'Twelve we would plan an Ohio December around, from the Maumee River to the Mahoning Valley. Every date matches the host&rsquo;s own page; open one for prices and our note.'
FOUND_WHERE = 'in Toledo, Findlay, Dayton and its suburbs, Sidney, Mansfield, Marietta, Youngstown, Burton, New Philadelphia and Lancaster, plus the biggest events of our Cleveland, Akron, Columbus and Cincinnati guides'
DAYS_H = 'Our perfect Christmas day in Ohio, three ways'
DAYS_P = 'The big weekend and one Friday night: Toledo with our kids, the Dayton suburbs with the whole family, and Mansfield for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Cards at the library, gingerbread, then the zoo lights', lede='Saturday, December 12, Maumee and Toledo.',
      stops=[('10 am', 'handmade-holiday-cards-maumee-oh', 'Handmade Holiday Cards at the Maumee Branch Library', 'Free, no sign-up, for ages 6 to 10.'),
             ('2 pm', 'gingerbread-houses-workshop-toledo-oh', 'Gingerbread Houses Workshop at Imagination Station', 'Each Saturday is ticketed on its own; book the date first.'),
             ('Evening', 'lights-before-christmas-toledo-oh', 'Lights Before Christmas at the Toledo Zoo', 'Lights until 9 pm on Saturdays; a timed reservation is required.')],
      x=f'An earlier start? <a href="#{cid("christmas-with-the-claus-toledo-oh")}" data-card="">Christmas with the Claus</a> is a 9 am breakfast at the zoo that morning, reservations only.'),
 dict(k='family', who='With the whole family', ti='A candy cane hunt, then Woodland Lights', lede='Sunday, December 13, Kettering and Washington Township.',
      stops=[('5 pm', 'candy-cane-hunts-kettering-oh', 'Twilight Candy Cane Hunt in Kettering', 'For ages 5 and under; the flashlight hunt for older kids is at 6.'),
             ('6:30 pm', 'woodland-lights-at-countryside-park-dayton-oh', 'Woodland Lights at Countryside Park', 'A shorter path this year while the park is rebuilt; the gate closes at 8:30.')],
      x=f'Up north instead? The <a href="#{cid("childrens-gingerbread-house-decorating-mansfield-oh")}" data-card="">Children&rsquo;s Gingerbread House Workshop at Kingwood</a> in Mansfield is at 2 pm that day.'),
 dict(k='couple', who='Just the two of us', ti='A mansion by night', lede='Friday, December 18, Mansfield. We&rsquo;d book the sitter early.',
      stops=[('Early evening', '', 'Dinner in downtown Mansfield', 'Kingwood is about ten minutes west of downtown, so dinner first works.'),
             ('After dinner', 'christmas-at-kingwood-mansfield-oh', 'Christmas at Kingwood', 'Three decorated floors of Kingwood Hall, the lit greenhouse and the gardens, open until 9 pm.')],
      x=f'Closer to Dayton? <a href="#{cid("a-christmas-carol-at-the-historic-sidney-theatre-oh")}" data-card="">A Christmas Carol</a> opens at the Historic Sidney Theatre at 7 pm that night.'),
]
TR_H = 'Christmas train rides in Ohio'
TR_P = 'Ohio has more Santa trains than any one weekend can hold. Near Toledo, Findlay runs its small North Pole Express and Bellevue&rsquo;s museum runs a Holiday Train; the Polar Express in Dennison has its last weekend, and the Lebanon and Nelsonville trains run closer to Christmas.'
TRAINS = trains(['findlay', 'bellevue', 'dennison', 'lebanon', 'nelsonville', 'mtperry', 'wellington', 'orrville'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Ohio with kids December 26 to 30, 2026'
BREAK_P = 'The zoo light shows run into the new year, Kingwood stays open to December 30, and Toledo&rsquo;s Main Library shows The Polar Express on December 26.'
BREAK = auto_break(E)
CALM_P = 'The library hours in Dayton, Huber Heights, Toledo and Findlay are short and small, and most need no sign-up.'
CALM = auto_calm(E) or [('Small and short', [('handmade-holiday-cards-maumee-oh', 'an hour at the library, free.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Ohio',
            lede='Some of the places on this page have been part of an Ohio December for a long time, from a gardens estate in Mansfield to a light walk near Dayton now in its 35th year.',
            steps=[('Kingwood Hall', 'Mr. King&rsquo;s Christmas', 'The old Kingwood mansion in Mansfield is decorated across three floors, with a Community Tree Walk in Roost Hall and the Carriage House.'),
                   ('35 years', 'Woodland Lights', 'Washington Township&rsquo;s light walk at Countryside Park marks its 35th season on a shorter path while the park is rebuilt.'),
                   ('18 seasons', 'Memories of Christmas Past', 'Youngstown&rsquo;s Arms Family Museum has dressed its rooms for Christmas for 18 seasons; this year&rsquo;s centerpiece is White Christmas: The Exhibition.'),
                   ('2026', 'This year', 'The Toledo Zoo opened Lights Before Christmas with a drone show and the Big Tree lighting, and keeps Santa in his lodge through December 23.')],
            today=[('Lights Before Christmas', 'Toledo Zoo, nightly through December 31.'), ('Christmas at Kingwood', 'Mansfield, most evenings through December 30.'),
                   ('Woodland Lights', 'Countryside Park, December 11 to 13 and 18 to 23.'), ('Memories of Christmas Past', 'Youngstown, Tuesday to Sunday through December 31.'),
                   ('The Nativity Story', 'Century Village Museum, Burton, December 11 to 13.')],
            kid='At the Arms Family Museum in Youngstown, look for Santa&rsquo;s Village and Workshop and the Jack Frost winter scene, then count the nativities from around the world.')
HIST_FAQ = [('When is Lights Before Christmas at the Toledo Zoo in 2026?', 'Nightly from November 20 through December 31, 2026. The zoo opens at 3 pm and the lights run until 8 pm Monday to Thursday and 9 pm Friday to Sunday. Admission is $32 for adults and $29 for children 2 to 11 and seniors, children under 2 are free, and everyone needs a reservation.'),
            ('How much is Christmas at Kingwood?', 'Advance timed tickets are $12 for ages 19 and up and $6 for ages 7 to 18; kids 6 and under are free. It runs most evenings from 4 to 9 pm through December 30, closed December 14, 15, 24 and 25.'),
            ('Which areas does this guide cover?', 'Toledo and Findlay, Dayton and its suburbs, Sidney, Mansfield, Marietta, Youngstown, Burton, New Philadelphia and Lancaster, plus the biggest events from our Cleveland, Akron, Columbus and Cincinnati guides.'),
            ('Is there a Christmas train in Ohio?', 'Yes, several. Findlay&rsquo;s North Pole Express and Bellevue&rsquo;s Holiday Train run on weekends near Toledo, the Polar Express in Dennison has its last dates December 10 to 13, and the North Pole Express in Lebanon runs to December 23. Each ride&rsquo;s page has its dates and seats.')]
EXTRA_SQL = []
