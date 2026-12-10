from ev_az_all import pick
from reg_az_base import AZ, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('wv'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the West Valley's biggest search is the Desert Lights Festival in Surprise,
# whose own event page has 14,438 impressions and 71 clicks at 7.5 ("desert lights festival surprise az" 700): it keeps
# that search (guideSkip). The True Star Hometown Christmas Parade's page ranks too (667 impressions, 7 clicks at 7.7;
# "glendale christmas parade" ~160 together), as do World of Illumination Candy Rush and Maricopa Live Steamers (both
# Phoenix guide cards). By town page: Goodyear 258, Surprise 124 (its weekend page 238), Peoria 106; Glendale under 50.
# "peoria santa claus parade" is Peoria, Illinois, not ours. "Glendale" and "Peoria" lead the title; the guide leads with
# the Peoria Holiday Festival and Tree Lighting (December 12), the weekend page with Buckeye's Glow on Monroe parade.
R = dict(AZ, key='west-valley', lat=33.55, lng=-112.3, path=G.format('west-valley'), name='Glendale, Peoria and the West Valley',
         short='Glendale', say='Glendale, Peoria and the West Valley', **{'in': 'in Glendale, Peoria and the West Valley'},
         h1='Christmas Events in Glendale, Peoria and the West Valley for Kids, Families and Couples (2026)',
         seo_title='Glendale, Peoria and Surprise Christmas Events 2026',
         seo_desc='Christmas events in Glendale, Peoria, Surprise, Goodyear and Buckeye: the Peoria Holiday Festival, Glow on Monroe and free skating at The Rinq, each checked.',
         towns=['Glendale', 'Peoria', 'Surprise', 'Goodyear', 'Litchfield Park', 'Avondale', 'Buckeye', 'Wickenburg'],
         picks=['peoria-holiday-festival-and-tree-lighting-az', 'glow-on-monroe-electric-light-parade-buckeye-az', 'christmas-in-the-park-hometown-parade-litchfield-park-az',
                'holiday-lights-train-rides-at-maricopa-live-steamers-glendale-az', 'the-true-star-hometown-christmas-parade-glendale-az', 'the-rinq-free-ice-skating-goodyear-az',
                'candy-cane-lane-at-peoria-sports-complex-az', 'santa-and-the-holiday-market-at-glendale-glitters-az', 'the-nice-list-at-arizona-broadway-theatre-peoria-az',
                'wickenburg-christmas-parade-of-lights-az', 'christmas-in-the-park-at-mark-coronado-park-surprise-az', 'the-desert-lights-festival-formerly-desert-farm-lights-surprise-az'],
         nb=nb('west-valley'),
         faq_events=['peoria-holiday-festival-and-tree-lighting-az', 'glow-on-monroe-electric-light-parade-buckeye-az', 'christmas-in-the-park-hometown-parade-litchfield-park-az',
                     'the-rinq-free-ice-skating-goodyear-az', 'candy-cane-lane-at-peoria-sports-complex-az', 'christmas-in-the-park-at-mark-coronado-park-surprise-az'])

LEDE = ('Saturday, December 12 is the West Valley&rsquo;s busiest day of the season. Litchfield Park&rsquo;s Christmas in the Park parade steps off at 10 am with Santa riding in on Old Red, Glendale&rsquo;s True Star Hometown Christmas Parade follows at 11 with its marching band competition, Santa reaches downtown Peoria at 6:15 pm for the 7:20 tree lighting, and Buckeye&rsquo;s Glow on Monroe parade rolls at 6:30. '
        'On weekend evenings, Maricopa Live Steamers runs free holiday light train rides in Glendale through December 20, and The Rinq on Goodyear&rsquo;s Civic Square is free skating into January. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A free <a href="/christmas-events/holiday-lights-train-rides-at-maricopa-live-steamers-glendale-az">holiday lights train ride</a> at Maricopa Live Steamers, about 20 minutes to the North Pole and back.'),
       ('With the grandparents and cousins', 'The <a href="/christmas-events/christmas-in-the-park-hometown-parade-litchfield-park-az">Christmas in the Park parade</a> in Litchfield Park, then the petting zoo and Santa&rsquo;s Workshop.'),
       ('Just the two of us', 'A Friday night at the <a href="/christmas-events/wickenburg-christmas-parade-of-lights-az">Wickenburg Christmas Parade of Lights</a>, an hour out of the city.')]
HOW_H = 'How we&rsquo;d plan a West Valley Christmas with this guide'
HOW = ['<strong><a href="#find">Use the town filter</a></strong>. Glendale and Peoria sit along the Loop 101, Surprise is up Grand Avenue, and Goodyear, Avondale, Litchfield Park and Buckeye line I-10 heading west.',
       '<strong>Open any card</strong> for its times, cost, ages, a map and our note. Free means the host says free, and many West Valley events are.',
       '<strong>Split December 12 in two.</strong> A morning parade in Litchfield Park or Glendale, a nap, then an evening in Peoria or Buckeye: the two evening events are about 40 minutes apart.']
BIG_P = 'Twelve we would plan a West Valley December around, from the parades along I-10 to the rail yard in north Glendale. Dates come from each host; tap a card for prices and our note.'
FOUND_WHERE = 'in Glendale, Peoria, Surprise, Goodyear, Litchfield Park and Buckeye'
DAYS_H = 'Our perfect Christmas day in Glendale, Peoria and the West Valley, three ways'
DAYS_P = 'A parade and a train with our kids, a Peoria Saturday with the whole family, and a small-town Friday night for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A hometown parade, then a train to the North Pole', lede='Saturday, December 12, Litchfield Park and Glendale.',
      stops=[('10 am', 'christmas-in-the-park-hometown-parade-litchfield-park-az', 'Christmas in the Park Hometown Parade', 'Free, with more than 75 entries; Santa photos from 11:30.'),
             ('6 pm', 'holiday-lights-train-rides-at-maricopa-live-steamers-glendale-az', 'Holiday Lights Train Rides', 'Free with a suggested $5 a rider; fill in the online waiver first.')],
      x=f'Rather a shorter morning? <a href="#{cid("santa-meet-and-greet-at-mera-westgate-glendale-az")}" data-card="">Santa Meet and Greet at Mera Westgate</a> is free from 11 to 1.'),
 dict(k='family', who='With the whole family', ti='A show in the morning, the tree at night', lede='Saturday, December 12, Peoria.',
      stops=[('10 am', 'the-nice-list-at-arizona-broadway-theatre-peoria-az', 'The Nice List', 'An hour-long holiday show for children at Arizona Broadway Theatre.'),
             ('5 pm', 'peoria-holiday-festival-and-tree-lighting-az', 'Peoria Holiday Festival and Tree Lighting', 'Free; Santa arrives at 6:15 pm and the tree lights at 7:20.')],
      x=f'On Friday instead? <a href="#{cid("candy-cane-lane-at-peoria-sports-complex-az")}" data-card="">Candy Cane Lane</a> at the Peoria Sports Complex is $5, 4 to 10 pm, Friday and Saturday.'),
 dict(k='couple', who='Just the two of us', ti='A small-town parade of lights', lede='Friday, December 11, Wickenburg. We&rsquo;d book the sitter early.',
      stops=[('6:30 pm', 'wickenburg-christmas-parade-of-lights-az', 'Wickenburg Christmas Parade of Lights', 'Free downtown, with hot cocoa and cookies along the route.'),
             ('After', '', 'Santa by the train', 'Photos on Frontier Street after the parade.')],
      x=f'Rather a play? <a href="#{cid("a-christmas-carol-at-theater-works-peoria-az")}" data-card="">A Christmas Carol</a> plays Theater Works in Peoria through December 20.'),
]
TR_H = 'Christmas train rides near Glendale and Peoria'
TR_P = 'Maricopa Live Steamers in Glendale is the West Valley&rsquo;s own holiday train, free on weekend evenings. For a Santa train, Scottsdale&rsquo;s railroad park runs nightly and the Grand Canyon Railway&rsquo;s Polar Express leaves Williams, about two and a half hours north.'
TRAINS = trains('Santa trains near the West Valley', ['scottsdale', 'mesa', 'williams', 'cottonwood'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Glendale, Peoria and the West Valley with kids December 26 to 30, 2026'
BREAK_P = 'The West Valley&rsquo;s light displays keep going after Christmas, and The Rinq in Goodyear skates on the last weekend of December.'
BREAK = auto_break(E)
CALM_P = 'For a calmer visit, the morning shows of The Nice List in Peoria run about an hour, and Westgate&rsquo;s Santa photos come on several Saturdays, so there is no need to pick the busiest one.'
CALM = auto_calm(E)
NEAR = nb('west-valley')
HIST = dict(h='The story of Christmas in the West Valley',
            lede='The West Valley keeps a hometown Christmas: a parade in almost every town on the same Saturday, and a model railroad club that runs a train to the North Pole.',
            steps=[('Litchfield Park', 'Christmas in the Park', 'More than 75 parade entries, with Santa and Mrs. Claus riding in on Old Red.'),
                   ('Glendale', 'The True Star Hometown Christmas Parade', 'A downtown parade with a marching band competition and an award for the most Christmas spirit.'),
                   ('North Glendale', 'Maricopa Live Steamers', 'The club&rsquo;s 1.5 mile holiday ride passes a 50-foot Mega Tree with 16,000 pixels this year.'),
                   ('2026', 'This year', 'Peoria&rsquo;s Holiday Festival fills Osuna Park and the downtown stage on December 12, with more than 85 craft vendors.')],
            today=[('Christmas in the Park parade', 'Saturday, December 12, 10 am, Litchfield Park.'), ('True Star Hometown Christmas Parade', 'Saturday, December 12, 11 am, Glendale.'),
                   ('Peoria Holiday Festival', 'Saturday, December 12, 5 to 9 pm.'), ('Glow on Monroe', 'Saturday, December 12, parade at 6:30 pm, Buckeye.'),
                   ('The Rinq', 'Fridays to Sundays into January 3, free, Goodyear.')],
            kid='On the Live Steamers train, look for the Mega Tree, then count the stops before the North Pole.')
HIST_FAQ = [('When is the Peoria Holiday Festival and Tree Lighting in 2026?', 'Saturday, December 12, 2026, from 5 to 9 pm in downtown Peoria. Santa arrives at 6:15 pm and the tree lighting is at 7:20 pm. Admission and parking are free.'),
            ('When is Glow on Monroe in Buckeye?', 'Saturday, December 12, 2026. The event runs 6 to 9 pm and the electric light parade starts at 6:30 pm on Monroe Avenue from 2nd Street to Apache Road. It is free.'),
            ('Which towns does this guide cover?', 'Glendale, Peoria, Surprise, Goodyear, Avondale, Litchfield Park, Buckeye and Wickenburg. Phoenix and Scottsdale have their own guides.'),
            ('Is there a Christmas train in the West Valley?', 'Maricopa Live Steamers in Glendale runs free holiday light train rides on Friday and Saturday evenings through December 19, plus Sunday, December 20, with a suggested $5 donation a rider.')]
EXTRA_SQL = []
