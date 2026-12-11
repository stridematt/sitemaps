from ev_tn_all import A, pick
from reg_tn_base import TN, G, NASHVILLE, MEMPHIS, KNOXVILLE, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# The state guide: Chattanooga, Clarksville, Columbia and the Tri-Cities (its own cards; each is under the 15-event floor for a
# region of its own after the Dec 9 host recheck), plus a few of the biggest events from the Nashville, Memphis and Knoxville
# city guides (the same event pages, rechecked on their hosts the same day).
# Pass 3 (Dec 10 2026): Clarksville has its own guide (reg_cv.py); its two light shows stay here as reused cards
REUSE = ['christmas-on-the-cumberland-clarksville-tn', 'drive-thru-christmas-light-show-clarksville-tn']
E = pick('tn') + [e for s in REUSE for e in A if e['slug'] == s]
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): statewide searches are mostly Christmas trains ("chattanooga christmas train",
# "polar express chattanooga", ~3,000 together), which belong to the train guide and the North Pole Limited event page (7.5,
# 81 clicks). By place, the Chattanooga town page leads (1,651 impressions, 55 clicks), then Clarksville (673), Johnson City
# (342) and the Tennessee state page (358, 19 clicks). The events people search by name that already rank on their own pages
# with clicks stay out of the description (guideSkip): the North Pole Limited, the Dancing Lights of Christmas (7.4, 23
# clicks), Starry Nights (8.2, 11), Christmas on the Cumberland (7.2, 6) and the Enchanted Forest. The guide leads with the
# Chattanooga Zoo's Asian Lantern Festival (its page sits at 8.6 with 2 clicks); the weekend page with Clarksville's drive
# through light show. Parade searches are large but every parade on this guide is over.
# Pass 3 (Dec 10 2026): Clarksville moved to its own guide (reg_cv.py), which takes the Clarksville town page and leads with
# the drive through light show; this page reuses that show and Christmas on the Cumberland, and its weekend page now leads with
# Holidays at Ruby Falls. Its H1 now starts "Christmas Events in Tennessee" (the state guide title rule).
NAV = dict(G=G, state='Tennessee',
           regions=[('nashville', 'Nashville', 'Nashville, Franklin, Brentwood, Murfreesboro, Mt. Juliet, Lebanon, Hendersonville and Gallatin', []),
                    ('memphis', 'Memphis', 'Memphis, Germantown, Collierville, Bartlett and Arlington', []),
                    ('knoxville', 'Knoxville', 'Knoxville, Farragut, Maryville, Oak Ridge and Pigeon Forge', []),
                    ('clarksville', 'Clarksville', 'Clarksville, on the Cumberland River northwest of Nashville', [])],
           here=['Chattanooga', 'Columbia', 'Johnson City', 'Kingsport'],
           here_name='Chattanooga, Columbia and the Tri-Cities',
           weekend='/tennessee-events/best-christmas-activities/this-weekend',
           intro='Rally splits Tennessee into the Nashville, Memphis, Knoxville and Clarksville city guides and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(TN, key='tennessee', lat=35.86, lng=-86.35, path=STATE, name='Tennessee',
         short='Tennessee', say='Tennessee', around='across Tennessee', area='Tennessee', state=True, nav=NAV, **{'in': 'in Tennessee'},
         h1='Christmas Events in Tennessee for Kids, Families and Couples (2026): Chattanooga, the Tri-Cities and Every City Guide',
         seo_title='Tennessee Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Tennessee: the Asian Lantern Festival in Chattanooga, Holidays at Ruby Falls, Rock City’s lights and every city guide.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + NASHVILLE + '">Nashville</a>, '
                     '<a href="' + MEMPHIS + '">Memphis</a>, <a href="' + KNOXVILLE + '">Knoxville</a> and <a href="' + G.format('clarksville') + '">Clarksville</a>, with their suburbs.</p>'),
         towns=['Chattanooga', 'Lookout Mountain', 'Columbia', 'Johnson City', 'Kingsport', 'Oak Ridge', 'Pigeon Forge', 'Lebanon', 'Memphis', 'Clarksville'],
         picks=['asian-lantern-festival-wildlife-wonderland-chattanooga-tn', 'enchanted-garden-of-lights-lookout-mountain-ga', 'holidays-at-ruby-falls-on-lookout-mountain-chattanooga-tn',
                'drive-thru-christmas-light-show-clarksville-tn', 'christmas-on-the-cumberland-clarksville-tn', 'jolly-holly-days-ice-skating-rink-columbia-tn',
                'harry-connick-jr-s-the-happy-elf-chattanooga-tn', 'christmas-in-the-cave-oak-ridge-tn', 'dollywoods-smoky-mountain-christmas-pigeon-forge-tn',
                'the-dancing-lights-of-christmas-lebanon-tn', 'memphis-zoo-lantern-festival-tn', 'starry-nights-memphis-tn'],
         nb=[(NASHVILLE, 'Nashville'), (MEMPHIS, 'Memphis'), (KNOXVILLE, 'Knoxville'), (G.format('clarksville'), 'Clarksville')],
         faq_events=['asian-lantern-festival-wildlife-wonderland-chattanooga-tn', 'enchanted-garden-of-lights-lookout-mountain-ga', 'drive-thru-christmas-light-show-clarksville-tn',
                     'christmas-on-the-cumberland-clarksville-tn', 'christmas-in-the-cave-oak-ridge-tn', 'jolly-holly-days-ice-skating-rink-columbia-tn'])

LEDE = ('Away from the three big cities, Tennessee&rsquo;s Christmas runs along its rivers and up its mountains. In Chattanooga the zoo hangs silk lanterns up to 16 feet tall, Ruby Falls trims its castle, '
        'and Rock City&rsquo;s Enchanted Garden of Lights ends at a 1930s holiday home where Santa waits. Clarksville lights more than a million bulbs along the Cumberland Riverwalk for free and runs a drive through show at the speedway into January (the rest of Clarksville is on its own guide now). '
        'The biggest events from our Nashville, Memphis, Knoxville and Clarksville guides are here too, from Dollywood to the Memphis Zoo. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'An evening at the <a href="/christmas-events/asian-lantern-festival-wildlife-wonderland-chattanooga-tn">Asian Lantern Festival</a> at the Chattanooga Zoo, with Santa photos on four nights.'),
       ('With the grandparents and cousins', 'A free walk along <a href="/christmas-events/christmas-on-the-cumberland-clarksville-tn">Christmas on the Cumberland</a> in Clarksville, open until 11 on Fridays and Saturdays.'),
       ('Just the two of us', 'Rock City&rsquo;s <a href="/christmas-events/enchanted-garden-of-lights-lookout-mountain-ga">Enchanted Garden of Lights</a> on Lookout Mountain, booked for a later entry time.')]
HOW_H = 'How we&rsquo;d plan a Tennessee Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. Tennessee is about eight hours end to end, so we would choose a town before anything else, then let Weekend trim the list to Saturday and Sunday.',
       '<strong>Open a card</strong>. Inside are the hours, prices, ages and a map, a note from us written for parents, and a link that puts the event in your calendar.',
       '<strong>Lean on the city guides.</strong> Nashville, Memphis, Knoxville and Clarksville each keep every event we checked in and around them, suburbs included; this page carries a few of their biggest.']
BIG_P = 'Twelve we would build a Tennessee December around, from Lookout Mountain to the Cumberland. Every date matches the host&rsquo;s own page; open one for prices and our note.'
FOUND_WHERE = 'in Chattanooga, Columbia, Johnson City and Kingsport, plus the biggest events of our Nashville, Memphis, Knoxville and Clarksville guides'
DAYS_H = 'Our perfect Christmas day in Tennessee, three ways'
DAYS_P = 'Two Saturdays and a Friday: Chattanooga with our kids, Clarksville&rsquo;s lights with the whole family, and Lookout Mountain for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Library crafts, then the zoo lanterns', lede='Saturday, December 12, Chattanooga.',
      stops=[('3:30 pm', 'make-and-play-saturdays-decorate-a-gingerbread-man-chattanooga-tn', 'Decorate a Gingerbread Man at Eastgate Library', 'An hour of crafting for ages 6 to 11.'),
             ('Evening', 'asian-lantern-festival-wildlife-wonderland-chattanooga-tn', 'Asian Lantern Festival at the Chattanooga Zoo', 'Lanterns from 5:30 pm, and Santa photos in the Education Building that night.')],
      x=f'Little ones too? <a href="#{cid("family-day-out-holiday-storytime-chattanooga-tn")}" data-card="">Holiday Storytime at Northgate Library</a> runs 10 am to noon that morning.'),
 dict(k='family', who='With the whole family', ti='Two ways to see Clarksville&rsquo;s lights', lede='Saturday, December 19, Clarksville.',
      stops=[('5:30 pm', 'drive-thru-christmas-light-show-clarksville-tn', 'Drive Thru Christmas Light Show', 'One price a carload of seven at the speedway, open until 10 on Saturdays.'),
             ('After', 'christmas-on-the-cumberland-clarksville-tn', 'Christmas on the Cumberland', 'Free, more than a million lights along the Riverwalk, open until 11 pm on Saturdays.')],
      x=f'Earlier in the day? Our <a href="{G.format("clarksville")}">Clarksville guide</a> has the Customs House Museum&rsquo;s model trains and the rest of the city.'),
 dict(k='couple', who='Just the two of us', ti='A show downtown, then the mountain', lede='Friday, December 18, Chattanooga. We&rsquo;d book the sitter early.',
      stops=[('7:30 pm', 'harry-connick-jr-s-the-happy-elf-chattanooga-tn', 'The Happy Elf at Chattanooga Theatre Centre', 'A Friday curtain in its last full week.'),
             ('Another night', 'enchanted-garden-of-lights-lookout-mountain-ga', 'Enchanted Garden of Lights at Rock City', 'Timed tickets online only; Santa is at Carter Cliffs through December 23.')],
      x=f'Under the mountain instead? <a href="#{cid("holidays-at-ruby-falls-on-lookout-mountain-chattanooga-tn")}" data-card="">Holidays at Ruby Falls</a> pairs the lit castle with a cave walk.'),
]
TR_H = 'Christmas train rides in Tennessee'
TR_P = 'The Tennessee Valley Railroad Museum still has seats: a few North Pole Limited trains in Chattanooga, Santa&rsquo;s Hiwassee Holiday out of Delano, and the Holiday Lights Train after Christmas. Knoxville&rsquo;s Christmas Lantern Express and Nashville&rsquo;s Santa Express are sold out.'
TRAINS = trains(['npl', 'hiwassee', 'lights', 'dinner'], ['knox', 'nash'], 'All four from the Tennessee Valley Railroad Museum, in and near Chattanooga.')
BREAK_H = 'Things to do in Tennessee with kids December 26 to 30, 2026'
BREAK_P = 'The big light shows run into the new year, and Chattanooga&rsquo;s Holiday Lights Train starts the day after Christmas.'
BREAK = auto_break(E)
CALM_P = 'The library hours in Chattanooga and Kingsport are short and small, and the Clarksville speedway lights are seen from your own car.'
CALM = auto_calm(E) or [('From the car', [('drive-thru-christmas-light-show-clarksville-tn', 'a drive through show at the speedway.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Tennessee',
            lede='Some of the places on this page have been part of a Tennessee December for generations, from a 1929 castle under Lookout Mountain to a 1930s holiday home on top of it.',
            steps=[('1929', 'Ruby Falls Castle', 'The limestone castle at the cave entrance dates to 1929; at Christmas it is decorated inside and lit outside.'),
                   ('1930s', 'Carter Cliffs at Rock City', 'The Enchanted Garden of Lights ends at a 1930s holiday home, where Santa and his workshop wait.'),
                   ('Over a million lights', 'Christmas on the Cumberland', 'Clarksville lights McGregor Park and the Riverwalk every night from November into January, free.'),
                   ('2026', 'This year', 'The Chattanooga Zoo&rsquo;s Asian Lantern Festival has an all new Wildlife Wonderland theme.')],
            today=[('Asian Lantern Festival', 'Chattanooga Zoo, Wednesday to Sunday evenings.'), ('Enchanted Garden of Lights', 'Rock City, nightly through December 31, closed December 24.'),
                   ('Christmas on the Cumberland', 'Clarksville, nightly through January 2.'), ('Christmas in the Cave', 'Oak Ridge, Fridays to Sundays through December 20.'),
                   ('Jolly Holly Days ice rink', 'Columbia, through December 12.')],
            kid='In the Forest of Wishes at Ruby Falls, every paper wish hanging in the trees was written by a visitor.')
HIST_FAQ = [('When is the Asian Lantern Festival at the Chattanooga Zoo?', 'Wednesday to Sunday evenings from 5:30 to 9:30 pm, from November 18, 2026 into January 2027. Santa photos are on December 11, 12, 18 and 19. Non-members pay $23.50 for adults and $17.50 for children 3 to 12.'),
            ('How much is Rock City&rsquo;s Enchanted Garden of Lights?', 'Adults $35 to $52 and children 3 to 12 $25 to $42, by date and entry time, online only. It runs nightly through December 31, closed December 24, with Santa nightly through December 23.'),
            ('Which areas does this guide cover?', 'Chattanooga and Lookout Mountain, Columbia, Johnson City, Kingsport and Bristol, plus the biggest events from our Nashville, Memphis, Knoxville and Clarksville guides.'),
            ('Is there a Christmas train in Tennessee?', 'Yes. The Tennessee Valley Railroad Museum runs the North Pole Limited in Chattanooga to December 23 (only a few seats left), Santa&rsquo;s Hiwassee Holiday from Delano to December 22, and the Holiday Lights Train from December 26. Knoxville&rsquo;s and Nashville&rsquo;s Santa trains are sold out.')]
EXTRA_SQL = []
