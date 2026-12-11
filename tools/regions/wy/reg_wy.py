from ev_wy_all import A
from reg_wy_base import WY, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break
# One state guide takes every Wyoming town page (26 cards after the recheck: Cheyenne 8 with Burns and Pine Bluffs 6 more,
# Casper 8, Rock Springs 3, Laramie 1). Its weekend page is a plain one (no other Wyoming guide).
E = A
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): statewide searches are Christmas trains (the Wyoming train guide, 890
# impressions, 52 clicks). Town pages: Casper 368 (12 clicks), Cheyenne 244 (18), Rock Springs 62; /christmas-events/wyoming 41.
# The most searched event pages are over (the Cheyenne Christmas Parade 2,514, the Casper parade 1,261). Pages that rank at 8
# or better with clicks keep them (guideSkip): Holiday on the Homestead (16, 5 clicks at 4.2), Christmas in the Park at Bunning
# Park (50, 3 at 7.3), the Whipple House Santa photos (16, 3 at 5.3), the Rising Star Nutcracker (23, 1 at 6.7), Kringle Ranch,
# the letter writing and Santa Saturdays. The guide leads with Once Upon A Skate in Casper (a Santa Send-Off or show landmark loses its
# kind's slot in mdTopPicks to the Whipple House and the skipped Nutcracker), the weekend page with Skate with Santa in Casper and Laramie.
R = dict(WY, key='wyoming', lat=42.9, lng=-107.5, path=STATE, name='Wyoming',
         short='Wyoming', say='Wyoming', around='across Wyoming', area='Wyoming', state=True, nav=None, **{'in': 'in Wyoming'},
         h1='Christmas Events in Wyoming for Kids, Families and Couples (2026): Cheyenne, Casper, Rock Springs and Laramie',
         seo_title='Wyoming Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Wyoming: Once Upon A Skate in Casper, the Santa Send-Off at the Cheyenne airport and Rock Springs&rsquo; park lights, each checked.',
         state_line=('<p class="rb-q">Looking for a Christmas train? Our <a href="/blog/christmas-train-ride-wyoming">Wyoming Christmas train rides</a> guide has the holiday trains nearest the state.</p>'),
         towns=['Cheyenne', 'Burns', 'Pine Bluffs', 'Casper', 'Laramie', 'Rock Springs'],
         picks=['santa-send-off-at-the-airport-cheyenne-wy', 'skate-with-santa-at-david-street-station-casper-wy', 'christmas-in-the-park-at-bunning-park-rock-springs-wy',
                'the-nutcracker-by-rising-star-casper-wy', 'holiday-on-the-homestead-casper-wy', 'meet-santas-horses-at-kringle-ranch-cheyenne-wy',
                'photos-with-santa-and-mrs-claus-at-the-whipple-house-cheyenne-wy', 'mannheim-steamroller-christmas-by-chip-davis-casper-wy', 'once-upon-a-skate-casper-wy',
                'skate-with-santa-laramie-wy', 'santa-saturdays-at-the-downtown-gazebo-rock-springs-wy', 'holiday-open-house-at-the-nicolaysen-art-museum-casper-wy'],
         nb=[('/colorado-events/best-christmas-activities', 'Colorado'), ('/colorado-events/northern-colorado/best-christmas-activities', 'Northern Colorado'), ('/utah-events/salt-lake-city/best-christmas-activities', 'Salt Lake City')],
         faq_events=['santa-send-off-at-the-airport-cheyenne-wy', 'skate-with-santa-at-david-street-station-casper-wy', 'christmas-in-the-park-at-bunning-park-rock-springs-wy',
                     'the-nutcracker-by-rising-star-casper-wy', 'meet-santas-horses-at-kringle-ranch-cheyenne-wy', 'once-upon-a-skate-casper-wy'])

LEDE = ('Wyoming&rsquo;s Christmas happens on December Saturdays. In Cheyenne, the Old West Holiday trail puts Santa&rsquo;s horses at Kringle Ranch, Mr. and Mrs. Claus at the Whipple House and a Pony Express rider collecting letters to Santa downtown, and the season ends with a Santa Send-Off at the airport on December 20. '
        'Casper skates with Santa at David Street Station and has its own Nutcracker on December 12, Rock Springs lights Bunning Park every night to January 1, and Laramie&rsquo;s ice center has Santa on the ice. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A Saturday on the Old West Holiday trail: <a href="/christmas-events/meet-santas-horses-at-kringle-ranch-cheyenne-wy">Santa&rsquo;s horses at Kringle Ranch</a>, then a letter to Santa.'),
       ('With the grandparents and cousins', '<a href="/christmas-events/the-nutcracker-by-rising-star-casper-wy">The Nutcracker by Rising Star</a> at Kelly Walsh High School on December 12.'),
       ('Just the two of us', 'An evening walk through <a href="/christmas-events/christmas-in-the-park-at-bunning-park-rock-springs-wy">Christmas in the Park</a> in Rock Springs.')]
HOW_H = 'How we&rsquo;d plan a Wyoming Christmas with this guide'
HOW = ['<strong><a href="#find">Pick your town</a></strong>. Cheyenne and Laramie are 45 minutes apart on I-80, Casper is about three hours north of Cheyenne, and Rock Springs is out west on I-80.',
       '<strong>Open a card</strong> for its hours, prices, ages, a map and our note. Free means the organizer says free; the library programs say &ldquo;no fee listed&rdquo; because the library page does not say.',
       '<strong>Plan around Saturdays.</strong> Cheyenne&rsquo;s Old West Holiday stops, Casper&rsquo;s skating with Santa and the Rock Springs gazebo Santa all run on December Saturdays.']
BIG_P = 'Twelve we would plan a Wyoming December around, from Santa&rsquo;s horses in Cheyenne to a park of lights in Rock Springs. Each date comes from its organizer; open a card for prices and our note.'
FOUND_WHERE = 'in Cheyenne, Burns, Pine Bluffs, Casper, Laramie and Rock Springs'
DAYS_H = 'Our perfect Christmas day in Wyoming, three ways'
DAYS_P = 'A Cheyenne Saturday with our kids, a Casper Saturday with the whole family, and a Rock Springs evening for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa&rsquo;s horses and a letter to the North Pole', lede='Saturday, December 19, Cheyenne.',
      stops=[('10 am', 'meet-santas-horses-at-kringle-ranch-cheyenne-wy', 'Meet Santa&rsquo;s Horses', 'Kringle Ranch, 15th Street and Pioneer Avenue, until 3.'),
             ('Noon', 'letter-writing-with-santas-elves-and-pony-express-pick-up-cheyenne-wy', 'Letter Writing with Santa&rsquo;s Elves', 'Write it at Chronicles Post and Station, then watch the Pony Express pick it up at noon or 2.'),
             ('2 pm', 'photos-with-santa-and-mrs-claus-at-the-whipple-house-cheyenne-wy', 'Photos at the Whipple House', 'Santa and Mrs. Claus until 4.')],
      x=f'The next morning? The <a href="#{cid("santa-send-off-at-the-airport-cheyenne-wy")}" data-card="">Santa Send-Off</a> at the airport starts at 9:30.'),
 dict(k='family', who='With the whole family', ti='A skate with Santa, then the ballet', lede='Saturday, December 12, Casper.',
      stops=[('1 pm', 'skate-with-santa-at-david-street-station-casper-wy', 'Skate with Santa', 'David Street Station&rsquo;s rink until 3; ugly sweaters encouraged.'),
             ('7 pm', 'the-nutcracker-by-rising-star-casper-wy', 'The Nutcracker by Rising Star', 'Kelly Walsh High School Auditorium; the 1:30 matinee is the other option.')],
      x=f'Earlier that morning? <a href="#{cid("holiday-on-the-homestead-casper-wy")}" data-card="">Holiday on the Homestead</a> at the trails center is free from 9:30.'),
 dict(k='couple', who='Just the two of us', ti='Santa at the gazebo, lights after dark', lede='Saturday, December 19, Rock Springs.',
      stops=[('11 am', 'santa-saturdays-at-the-downtown-gazebo-rock-springs-wy', 'Santa Saturdays', 'Free at the Downtown Gazebo, D Street and Broadway, until 2.'),
             ('Evening', 'christmas-in-the-park-at-bunning-park-rock-springs-wy', 'Christmas in the Park', 'About 100,000 lights in Bunning Park, with entertainment on Fridays and Saturdays.')],
      x=f'In Casper that week? <a href="#{cid("mannheim-steamroller-christmas-by-chip-davis-casper-wy")}" data-card="">Mannheim Steamroller</a> plays the Ford Wyoming Center on December 17.'),
]
TR_H = 'Christmas train rides near Wyoming'
TR_P = 'Wyoming has no Santa train this year. Union Pacific&rsquo;s Big Boy, which lives in Cheyenne, ran its first holiday tour in Colorado in November; our train guide has the rides nearest the state.'
TRAINS = trains('Christmas trains near Wyoming', 'The ride pages have the dates and prices.')
BREAK_H = 'Things to do in Wyoming with kids December 26 to 31, 2026'
BREAK_P = 'Bunning Park in Rock Springs stays lit to January 1, and the Burns and Pine Bluffs library branches keep their Monday and Tuesday crafts going through the week after Christmas.'
BREAK = auto_break(E)
CALM_P = 'For a gentler outing, the Laramie County Library branches run small, drop-in holiday crafts and films, and the Rock Springs museum takes letters to Santa all month.'
CALM = [('Small and short', [('tuesday-crafternoon-holiday-tree-crafts-pine-bluffs-wy', 'a drop-in craft any Tuesday afternoon.'),
                             ('letters-to-santa-at-the-rock-springs-historical-museum-wy', 'drop a letter off, get an elf&rsquo;s postcard back.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Wyoming',
            lede='Wyoming dresses its Christmas in its own history: a Pony Express rider in Cheyenne, a pioneer homestead in Casper and a town park in Rock Springs.',
            steps=[('Cheyenne', 'Old West Holiday', 'Visit Cheyenne&rsquo;s Old West Holiday trail sets Santa stops through downtown on December Saturdays, from Kringle Ranch to the Whipple House.'),
                   ('Casper', 'Holiday on the Homestead', 'The National Historic Trails Interpretive Center holds a free holiday day with model trains and hands-on activities.'),
                   ('Rock Springs', 'Christmas in the Park', 'Bunning Park goes up in about 100,000 lights, switched on at First Light in late November.'),
                   ('2026', 'This year', 'Cheyenne ends its season with a Santa Send-Off at the airport, with pancakes before Santa leaves at 11.')],
            today=[('Santa Send-Off at the Airport', 'Cheyenne, Sunday, December 20, 9:30 am.'), ('Skate with Santa', 'Casper, Saturdays to December 19, 1 to 3 pm.'),
                   ('Christmas in the Park', 'Rock Springs, nightly to January 1.'), ('Old West Holiday', 'Cheyenne, Saturdays to December 19.'),
                   ('The Nutcracker by Rising Star', 'Casper, Saturday, December 12.')],
            kid='In Cheyenne, watch for the Pony Express rider who carries the letters to Santa away.')
HIST_FAQ = [('When is the Santa Send-Off at the Cheyenne airport in 2026?', 'Sunday, December 20, 2026, from 9:30 am at Cheyenne Regional Airport, with pancakes, treats and cocoa. Santa leaves at 11 sharp.'),
            ('When is Skate with Santa in Casper?', 'Saturdays, December 12 and 19, 2026, from 1 to 3 pm at the David Street Station ice rink in downtown Casper.'),
            ('Which towns does this guide cover?', 'All of Wyoming: Cheyenne, Burns, Pine Bluffs, Casper, Laramie and Rock Springs have events this season.'),
            ('Is there a Christmas train in Wyoming?', 'Not this year. Union Pacific&rsquo;s Big Boy ran a holiday tour in Colorado in November; our Wyoming train guide lists the rides nearest the state.')]
EXTRA_SQL = []
