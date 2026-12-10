from ev_ga_all import pick
from reg_ga_base import GA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('nw'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): Marietta's town page had 494 impressions (18 clicks), Villa Rica 324, Kennesaw
# 220; "marietta christmas parade 2026" 278 and "kennesaw christmas parade 2026" 78 (both already over), "canton christmas
# parade 2026" 60, "kennesaw tree lighting" 59 (over). Lights of Life's own page had 2,096 impressions but 8 clicks at 8.7,
# so a guide may lead with it (state-autopilot 5); it is also an Atlanta guide card, and the Atlanta guide leads with Garden
# Lights. The title names Marietta and Kennesaw; the guide leads with Lights of Life, the weekend page with the Canton
# Christmas Parade (December 12). The Southern Museum's train day and the drone show carry Kennesaw.
R = dict(GA, key='northwest-metro', lat=33.98, lng=-84.62, path=G.format('northwest-metro'), name='Marietta, Kennesaw and Canton',
         short='Marietta', say='Marietta, Kennesaw and Canton', **{'in': 'in Marietta, Kennesaw and Canton'},
         h1='Christmas Events in Marietta, Kennesaw and Canton for Kids, Families and Couples (2026)',
         seo_title='Marietta, Kennesaw and Canton Christmas Events 2026',
         seo_desc='Christmas events in Marietta, Kennesaw, Canton, Hiram and Villa Rica: Lights of Life, the Canton Christmas Parade and a free drone show in Kennesaw, each checked.',
         towns=['Marietta', 'Kennesaw', 'Canton', 'Hiram', 'Villa Rica'],
         picks=['lights-of-life-at-life-university-marietta-ga', 'canton-merry-market-and-christmas-parade-ga', 'glimmer-and-glee-drone-show-in-kennesaw-ga',
                'all-aboard-for-holiday-fun-at-the-southern-museum-kennesaw-ga', 'rink-on-the-river-at-the-mill-on-etowah-canton-ga', 'christmas-in-canton-ga',
                'mistletoe-on-main-free-wagon-rides-and-santa-in-downtown-canton-ga', 'free-community-christmas-party-at-kennesaw-recreation-center-ga',
                'breakfast-with-santa-in-villa-rica-ga', 'santa-storytime-villa-rica-ga', 'beau-and-bucks-cozy-christmas-cabin-at-new-ground-farm-canton-ga',
                'matinee-monday-the-polar-express-hiram-ga'],
         nb=nb('northwest-metro'),
         faq_events=['lights-of-life-at-life-university-marietta-ga', 'canton-merry-market-and-christmas-parade-ga', 'glimmer-and-glee-drone-show-in-kennesaw-ga',
                     'all-aboard-for-holiday-fun-at-the-southern-museum-kennesaw-ga', 'rink-on-the-river-at-the-mill-on-etowah-canton-ga', 'breakfast-with-santa-in-villa-rica-ga'])

LEDE = ('Northwest of Atlanta, the drive-through at Life University is the light show families plan around: Lights of Life is on every night through New Year&rsquo;s Eve, priced by the car, with places to park and walk. '
        'Kennesaw gives the weekend of December 12 and 13 to its Holly Days, with a train day at the Southern Museum on Saturday and a free drone show over Depot Park on Sunday night. Up in Canton, Christmas in Canton fills Cannon Park on Friday, December 11, the Merry Market and parade follow on Saturday, and Rink on the River stays open to January 18. '
        'Out west, Villa Rica and the Hiram library keep smaller, cheaper mornings going all month. Every listing was checked on its organizer&rsquo;s page, and past events are gone.')
WHO = [('With our kids', 'A morning at the <a href="/christmas-events/all-aboard-for-holiday-fun-at-the-southern-museum-kennesaw-ga">Southern Museum&rsquo;s holiday train day</a> in Kennesaw, model layouts first and Santa after.'),
       ('With the grandparents and cousins', 'One car through <a href="/christmas-events/lights-of-life-at-life-university-marietta-ga">Lights of Life</a>, since the price is per vehicle.'),
       ('Just the two of us', 'A skate at <a href="/christmas-events/rink-on-the-river-at-the-mill-on-etowah-canton-ga">Rink on the River</a> in Canton, then dinner at The Mill on Etowah.')]
HOW_H = 'How we&rsquo;d plan a northwest metro Christmas with this guide'
HOW = ['<strong><a href="#find">Use the town filter</a></strong>. Marietta and Kennesaw sit together on I-75 in Cobb County, Canton is about half an hour north on I-575, and Hiram and Villa Rica are west toward Alabama.',
       '<strong>Tap a card</strong> for hours, cost, ages, a map and our parent note. A card says free only when its host does.',
       '<strong>Save Sunday night for Kennesaw.</strong> The Glimmer and Glee drones lift off over Depot Park at 7:30 pm on December 13, and the music starts at 6, so a chair and a blanket are the plan.']
BIG_P = 'Our twelve for a northwest metro December, from the Life University lights in Marietta to the river rink in Canton. The hosts gave us every date; tap a card for costs and our note.'
FOUND_WHERE = 'in Marietta, Kennesaw, Canton, Hiram and Villa Rica'
DAYS_H = 'Our perfect Christmas day in Marietta, Kennesaw and Canton, three ways'
DAYS_P = 'A Kennesaw Saturday with our kids, a Canton evening with the whole family, and a Marietta night for two. Tap a stop to open its card.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Trains in the morning, a party after lunch', lede='Saturday, December 12, Kennesaw.',
      stops=[('9:30 am', 'all-aboard-for-holiday-fun-at-the-southern-museum-kennesaw-ga', 'All Aboard for Holiday Fun', 'Model trains, Victorian crafts and Santa, included with museum admission.'),
             ('1 pm', 'free-community-christmas-party-at-kennesaw-recreation-center-ga', 'Free Community Christmas Party', 'Pick one timed session; every adult and child needs a free ticket.')],
      x=f'Farther west? <a href="#{cid("santa-storytime-villa-rica-ga")}" data-card="">Santa Storytime</a> at the Villa Rica library is free that morning, 10 to noon, with registration.'),
 dict(k='family', who='With the whole family', ti='Market, parade and a skate', lede='Saturday, December 12, Canton.',
      stops=[('3 pm', 'canton-merry-market-and-christmas-parade-ga', 'Canton Merry Market', 'Vendors and Santa in Cannon Park until 6, then the parade steps off downtown.'),
             ('After', 'rink-on-the-river-at-the-mill-on-etowah-canton-ga', 'Rink on the River', '$15 a skater with rentals; Saturdays it is open until 9 pm.')],
      x=f'Rather go Friday? <a href="#{cid("christmas-in-canton-ga")}" data-card="">Christmas in Canton</a> has a petting zoo, wagon rides and s&rsquo;mores in Cannon Park, 6 to 9 pm.'),
 dict(k='couple', who='Just the two of us', ti='Lights by car, drones by night', lede='Sunday, December 13, Marietta and Kennesaw. We&rsquo;d book the sitter early.',
      stops=[('5:30 pm', 'lights-of-life-at-life-university-marietta-ga', 'Lights of Life', 'Drive the campus route as the lights come on, then park for the train rides and petting zoo; $15 a car.'),
             ('7:30 pm', 'glimmer-and-glee-drone-show-in-kennesaw-ga', 'Glimmer and Glee Drone Show', 'Free over Depot Park, about 15 minutes up I-75.')],
      x=f'Rather stay in Canton? The <a href="#{cid("mistletoe-on-main-free-wagon-rides-and-santa-in-downtown-canton-ga")}" data-card="">Mistletoe on Main wagon rides</a> are free on Thursday, December 17.'),
]
TR_H = 'Christmas train rides near Marietta and Kennesaw'
TR_P = 'Kennesaw is a train town: the Southern Museum is built around a real Civil War locomotive, and its holiday day adds model layouts across Cherokee Street from the depot. For a ride, the Blue Ridge Holiday Express is about an hour and a half north and Stone Mountain&rsquo;s train is east of Atlanta.'
TRAINS = trains('Santa trains near Marietta and Kennesaw', ['blueridge', 'stonemountain', 'cordele'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Marietta, Kennesaw and Canton with kids December 26 to 30, 2026'
BREAK_P = 'Lights of Life runs through New Year&rsquo;s Eve, and the Canton rink keeps holiday hours through the break.'
BREAK = auto_break(E)
CALM_P = 'For a small, quiet hour, the Hiram and Villa Rica libraries run Christmas storytimes and a Polar Express matinee in the week before Christmas.'
CALM = auto_calm(E)
NEAR = nb('northwest-metro')
HIST = dict(h='The story of Christmas northwest of Atlanta',
            lede='The northwest suburbs gather their Christmas downtown and by the river: Depot Park in Kennesaw, Cannon Park in Canton and the rink at The Mill on Etowah.',
            steps=[('Kennesaw', 'The Southern Museum', 'A museum built around a real Civil War locomotive, which gives a December Saturday to model trains, Victorian crafts and Santa.'),
                   ('Marietta', 'Lights of Life', 'Life University lights its campus every night from Thanksgiving to New Year&rsquo;s Eve.'),
                   ('39 years', 'Canton&rsquo;s parade', 'The Canton Optimist Club presents the downtown Christmas Parade after the Merry Market in Cannon Park.'),
                   ('2026', 'This year', 'Kennesaw ends its Holly Days with Glimmer and Glee, a free drone show over Depot Park on December 13.')],
            today=[('Lights of Life', 'Nightly through December 31, $15 a car.'), ('Canton Christmas Parade', 'Saturday, December 12, 6 pm.'),
                   ('Glimmer and Glee Drone Show', 'Sunday, December 13, drones at 7:30 pm.'), ('All Aboard for Holiday Fun', 'Saturday, December 12, 9:30 am to 5 pm.'),
                   ('Rink on the River', 'Canton, to January 18, 2027.')],
            kid='At the Southern Museum, count the wheels on the big Civil War locomotive, then look for the smallest train on the model layouts.')
HIST_FAQ = [('When is Lights of Life at Life University in 2026?', 'Every night from Thanksgiving Day, November 26, through New Year&rsquo;s Eve, December 31, 2026. The lights come on around sunset and stay lit until about 9 or 10 pm; admission is $15 for a car or truck.'),
            ('When is the Canton Christmas Parade?', 'Saturday, December 12, 2026, at 6 pm downtown, right after the Merry Market in Cannon Park (noon to 6 pm). The Canton Optimist Club presents it.'),
            ('Which towns does this guide cover?', 'Marietta, Kennesaw, Canton, Hiram and Villa Rica. Atlanta has its own guide, and Roswell, Alpharetta and Cumming are on our north metro guide.'),
            ('Is there a Christmas train near Kennesaw?', 'The Southern Museum in Kennesaw holds All Aboard for Holiday Fun with model trains and Santa on December 12. For a ride, the Blue Ridge Holiday Express and the Stone Mountain Christmas Scenic Railroad are the closest; our Georgia train guide has every ride.')]
EXTRA_SQL = []
