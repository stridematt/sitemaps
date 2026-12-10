from ev_oh_all import pick
from reg_oh_base import OH, G, CLEVELAND, DAYTON, TOLEDO, STATE, cid_for, EVE, TR_X, trains, auto_break, auto_calm, TP
# Toledo and Northwest Ohio (Ohio pass 2, Dec 10 2026; docs/ohio-regions.md): Toledo, Maumee, Perrysburg, Sylvania, Findlay and
# Bellevue (closer to Findlay and Toledo than to any other guide), plus Archbold (Sauder Village). Matt approved it as a region on
# Dec 10 although it is under the 15-event floor; two flagship events it was missing are new event pages.
E = pick('toledo')
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Toledo town page had 1,349 impressions (53 clicks at 8.0), the most of any Ohio
# town no city guide reached, and the Findlay town page 409 (19 at 7.3); both now point here. By query the area is Lights Before
# Christmas (its event page 1,320 impressions, 11 clicks at 8.2: no page of ours wins it at 8 or better, so the guide leads with it),
# the Findlay North Pole Express (its ride page 1,057 at 5.2 with 55 clicks: guideSkip), the Toledo, Findlay and Perrysburg tree
# lightings and parade (over) and "manor house christmas 2026". The weekend page leads with Holidays at the Manor House.
R = dict(OH, key='toledo-area', lat=41.45, lng=-83.75, path=TOLEDO, name='Toledo and Northwest Ohio',
         short='Toledo', say='Toledo and Northwest Ohio', **{'in': 'in Toledo and Northwest Ohio'},
         h1='Christmas Events in Toledo, Findlay and Northwest Ohio for Kids, Families and Couples (2026)',
         seo_title='Toledo Christmas Events 2026: Zoo Lights, Manor House, Findlay',
         seo_desc='Christmas in Toledo for kids: Lights Before Christmas at the zoo to December 31, the Manor House at Wildwood, Sauder Village, Findlay and free library days.',
         towns=['Toledo', 'Maumee', 'Findlay', 'Archbold'],
         picks=['lights-before-christmas-toledo-oh', 'holidays-at-the-manor-house-toledo-oh', 'merry-and-bright-holiday-nights-at-sauder-village-archbold-oh',
                'christmas-with-the-claus-toledo-oh', 'gingerbread-houses-workshop-toledo-oh', 'paws-and-claus-photos-with-santa-at-twinkle-nights-findlay-oh',
                'north-pole-hang-out-findlay-oh', 'winter-wonderland-with-santa-clause-toledo-oh', 'handmade-holiday-cards-maumee-oh',
                'winter-celebration-toledo-oh', 'wee-ones-the-christmas-pickle-findlay-oh', 'movie-and-a-snack-the-polar-express-toledo-oh'],
         nb=[(STATE, 'Ohio'), (CLEVELAND, 'Cleveland'), (DAYTON, 'Dayton and the Miami Valley')],
         faq_events=['lights-before-christmas-toledo-oh', 'holidays-at-the-manor-house-toledo-oh', 'merry-and-bright-holiday-nights-at-sauder-village-archbold-oh',
                     'christmas-with-the-claus-toledo-oh', 'gingerbread-houses-workshop-toledo-oh', 'paws-and-claus-photos-with-santa-at-twinkle-nights-findlay-oh'],
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Every event we checked in Toledo, Findlay and Northwest Ohio is below; '
                     'for the rest of the state, start with our <a href="' + STATE + '">Ohio Christmas events guide</a> or the <a href="' + CLEVELAND + '">Cleveland guide</a>.</p>'))

LEDE = ('Toledo&rsquo;s December runs on two old institutions. The Toledo Zoo reopens at 3 pm every day for Lights Before Christmas, through December 31, with Santa in his lodge until the 23rd and a breakfast with the Clauses on the weekend of the 12th. '
        'Out at Wildwood Preserve, volunteers have decorated the Manor House for 50 years, free to walk through until December 13, with model trains in Metroparks Hall. '
        'Down I-75, Findlay keeps things small: a drop-in afternoon at Oakwoods, Santa photos for kids and pets at Twinkle Nights. '
        'West of the city, Sauder Village opens its 1920s Main Street for one more evening. We checked every listing on its host&rsquo;s own page.')
WHO = [('With our kids', 'A timed evening at <a href="/christmas-events/lights-before-christmas-toledo-oh">Lights Before Christmas</a>, with a stop at Santa&rsquo;s Lodge before the 23rd.'),
       ('With the grandparents and cousins', 'A free afternoon at <a href="/christmas-events/holidays-at-the-manor-house-toledo-oh">Holidays at the Manor House</a>, then the model trains next door.'),
       ('Just the two of us', '<a href="/christmas-events/merry-and-bright-holiday-nights-at-sauder-village-archbold-oh">Merry and Bright Holiday Nights</a> at Sauder Village, where the Speakeasy opens for guests 21 and up.')]
HOW_H = 'How we&rsquo;d plan a Toledo Christmas with this guide'
HOW = ['<strong><a href="#find">Start with the town filter</a></strong>. Toledo and Maumee are next door to each other, Findlay is about 45 minutes south on I-75, and Archbold is the drive west for Sauder Village.',
       '<strong>Reserve the zoo before anything else.</strong> Lights Before Christmas needs a timed reservation for everyone, and Christmas with the Claus is a breakfast that closes the zoo to the public that morning.',
       '<strong>Mind the short runs.</strong> The Manor House closes for the season on December 13 and Sauder&rsquo;s last holiday night is December 12, while the Toledo Lucas County Public Library&rsquo;s free programs carry on through Christmas week.']
BIG_P = 'Our twelve for a Maumee Valley December, from the zoo&rsquo;s lights to a nature center afternoon in Findlay. Every date is the host&rsquo;s own; open a card for prices, ages and our note.'
FOUND_WHERE = 'in Toledo, Maumee, Findlay and Archbold'
DAYS_H = 'Our Christmas weekend in Toledo, three ways'
DAYS_P = 'The zoo, a museum workshop and the library with our kids, a breakfast and the Manor House with the whole family, and an evening at Sauder Village for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Cards, gingerbread, then the zoo after dark', lede='Saturday, December 12, Maumee and Toledo.',
      stops=[('10 am', 'handmade-holiday-cards-maumee-oh', 'Handmade Holiday Cards at the Maumee Branch Library', 'Free, no sign-up, for ages 6 to 10.'),
             ('2 pm', 'gingerbread-houses-workshop-toledo-oh', 'Gingerbread Houses Workshop at Imagination Station', 'Each date is ticketed on its own; book it first.'),
             ('Evening', 'lights-before-christmas-toledo-oh', 'Lights Before Christmas at the Toledo Zoo', 'Lights until 9 pm on Saturdays; a timed reservation is required.')],
      x=f'Littler kids? <a href="#{cid("wee-ones-the-christmas-pickle-findlay-oh")}" data-card="">Wee Ones: The Christmas Pickle</a> at Oakwoods in Findlay is a free hour for ages 3 and under on Monday, December 14.'),
 dict(k='family', who='With the whole family', ti='Breakfast with the Clauses, then the Manor House', lede='Sunday, December 13, Toledo.',
      stops=[('9 am', 'christmas-with-the-claus-toledo-oh', 'Christmas with the Claus at the Toledo Zoo', 'A buffet breakfast and a photo with Santa; every child leaves with a gift.'),
             ('Noon', 'holidays-at-the-manor-house-toledo-oh', 'Holidays at the Manor House', 'Its last day; free, with s&rsquo;mores from noon while they last and the model trains in Metroparks Hall.')],
      x=f'The next weekend? <a href="#{cid("paws-and-claus-photos-with-santa-at-twinkle-nights-findlay-oh")}" data-card="">Paws and Claus</a> in Findlay has free Santa photos for kids and pets on December 19 and 20, 6 to 9 pm.'),
 dict(k='couple', who='Just the two of us', ti='Christmas past on Main Street', lede='Saturday, December 12, Archbold. We&rsquo;d book the sitter early.',
      stops=[('6 pm', 'merry-and-bright-holiday-nights-at-sauder-village-archbold-oh', 'Merry and Bright Holiday Nights at Sauder Village', 'The 1920s Main Street decorated, the Soda Fountain and a holiday train ride; the Speakeasy for 21 and up.')],
      x=f'Stay in town instead? <a href="#{cid("lights-before-christmas-toledo-oh")}" data-card="">Lights Before Christmas</a> runs until 9 pm Friday to Sunday.'),
]
TR_H = 'Christmas train rides near Toledo'
TR_P = 'Findlay&rsquo;s North Pole Express runs small-gauge rides on weekends, and the Mad River and NKP Railroad Museum in Bellevue runs a Holiday Train. Both ride pages have the dates and seats.'
TRAIN_LINKS = [('/blog/christmas-train-ride-ohio', 'Ohio Christmas train rides'),
               (TP + 'north-pole-express-findlay', 'North Pole Express, Findlay'),
               (TP + 'holiday-train-bellevue', 'Holiday Train, Bellevue'),
               ('/museums/mad-river-and-nkp-railroad-museum-bellevue-ohio', 'Mad River and NKP Railroad Museum')]
TRAINS = trains(['findlay', 'bellevue', 'wellington'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Toledo with kids December 26 to 30, 2026'
BREAK_P = 'Lights Before Christmas runs to December 31, Imagination Station holds a gingerbread workshop on December 26, and the Main Library shows The Polar Express that afternoon.'
BREAK = auto_break(E)
CALM_P = 'The Toledo Lucas County Public Library&rsquo;s branch programs and the Oakwoods hours in Findlay are an hour or so, most with no sign-up.'
CALM = auto_calm(E) or [('Small and short', [('handmade-holiday-cards-maumee-oh', 'an hour at the library, free.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Toledo',
            lede='Two of Toledo&rsquo;s December traditions are older than most of the parents who bring their kids to them.',
            steps=[('50 years', 'Holidays at the Manor House', 'Volunteers have decorated the Manor House at Wildwood Preserve as a holiday gift to the community for 50 years, more than 30 rooms and spaces across three floors.'),
                   ('The zoo', 'Lights Before Christmas', 'The Toledo Zoo opens its grounds after dark from November 20 to December 31, with Santa&rsquo;s Lodge and the Big Tree.'),
                   ('1920s', 'Sauder Village', 'The living history village in Archbold decorates its 1920s Main Street and historic homes for Christmas past.'),
                   ('2026', 'This year', 'The zoo opened Lights Before Christmas with a drone show and the Big Tree lighting, and the Manor House adds free s&rsquo;mores on its last weekends.')],
            today=[('Lights Before Christmas', 'Toledo Zoo, nightly through December 31.'), ('Holidays at the Manor House', 'Wildwood Preserve, through December 13.'),
                   ('Merry and Bright Holiday Nights', 'Sauder Village, December 12.'), ('Gingerbread Houses Workshop', 'Imagination Station, December 12, 19 and 26.'),
                   ('Paws and Claus', 'Twinkle Nights, Findlay, December 19 and 20.')],
            kid='At Oakwoods in Findlay, the Wee Ones hour reads The Christmas Pickle, sends the littlest kids on a pickle scavenger hunt, then has them make an ornament to hide on the tree at home.')
HIST_FAQ = [('When is Lights Before Christmas at the Toledo Zoo in 2026?', 'Nightly from November 20 through December 31, 2026. The zoo opens at 3 pm and the lights run until 8 pm Monday to Thursday and 9 pm Friday to Sunday. Admission is $32 for adults and $29 for children 2 to 11 and seniors, children under 2 are free, and everyone needs a reservation.'),
            ('Is Holidays at the Manor House free?', 'Yes. Metroparks Toledo says admission is free and no reservations are needed; it runs through December 13, 2026, 10 am to 8 pm, at Wildwood Preserve Metropark, 5100 W Central Ave.'),
            ('Which towns does this guide cover?', 'Toledo, Maumee, Perrysburg, Sylvania, Findlay, Bellevue and Archbold.'),
            ('Is there a Christmas train near Toledo?', 'Yes. Findlay&rsquo;s North Pole Express runs on weekends and Bellevue&rsquo;s Mad River and NKP Railroad Museum runs a Holiday Train; Sauder Village&rsquo;s holiday night includes a ride on its decorated train. Each ride page has its dates and seats.')]
EXTRA_SQL = []
