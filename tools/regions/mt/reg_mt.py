from ev_mt_all import A
from reg_mt_base import MT, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break
# One state guide takes every Montana town page (30 cards after the recheck: Billings 7, Great Falls 7, Missoula 7 with Huson,
# Bozeman 5 and Belgrade 3; no town near the 15-event floor). Its weekend page is a plain one (no other Montana guide).
E = A
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): statewide searches are Christmas trains (the Montana train guide, 3,283
# impressions, 73 clicks). Town pages: Missoula 814 (37 clicks), Billings 780 (34), Great Falls 718 (19), Helena 621 (28),
# Bozeman 226; /christmas-events/montana 103. The most searched event pages are over (the Great Falls Christmas Stroll 2,643,
# the Billings parade 2,283, the Belgrade truck convoy 2,188). Pages that rank at 8 or better with clicks keep them (guideSkip):
# Holiday Nights at ZooMontana (236, 4 clicks at 7.6), Christmasville (107, 13 at 6.5), the Garden City Ballet Nutcracker (152,
# 4 at 7.9), the Belgrade Holiday Market (100, 4 at 4.9), the Missoula carriage rides (28, 6 at 4.8), the Enchanted Christmas
# Village (39, 5 at 5.3). The guide leads with the Holiday Lantern Tours at Fort Missoula, the weekend page with the Bozeman
# Symphony Holiday Spectacular.
R = dict(MT, key='montana', lat=46.9, lng=-110.4, path=STATE, name='Montana',
         short='Montana', say='Montana', around='across Montana', area='Montana', state=True, nav=None, **{'in': 'in Montana'},
         h1='Christmas Events in Montana for Kids, Families and Couples (2026): Missoula, Billings, Great Falls and Bozeman',
         seo_title='Montana Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Montana: lantern tours at Fort Missoula, the Bozeman Symphony, Belgrade&rsquo;s light park and Great Falls, each checked.',
         state_line=('<p class="rb-q">Looking for a Santa train? Our <a href="/blog/christmas-train-ride-montana">Montana Christmas train rides</a> guide has the North Pole Adventure Train in Lewistown and every other ride in the state.</p>'),
         towns=['Missoula', 'Huson', 'Billings', 'Great Falls', 'Bozeman', 'Belgrade'],
         picks=['holiday-lantern-tours-missoula-mt', 'bozeman-symphony-holiday-spectacular-mt', 'belgrade-holiday-light-park-mt',
                'holiday-nights-at-zoomontana-billings-mt', 'disneys-frozen-the-musical-missoula-mt', 'tiann-lubkemans-electric-christmas-great-falls-mt',
                'christmas-on-ice-holiday-figure-skating-show-bozeman-mt', 'a-christmas-carol-billings-mt', 'holiday-pops-missoula-mt',
                'raising-readers-holiday-party-with-santa-and-mrs-claus-great-falls-mt', 'holiday-playapalooza-billings-mt', 'bozeman-yule-festival-mt'],
         nb=[('/colorado-events/best-christmas-activities', 'Colorado'), ('/washington-events/best-christmas-activities', 'Washington'), ('/utah-events/salt-lake-city/best-christmas-activities', 'Salt Lake City')],
         faq_events=['holiday-lantern-tours-missoula-mt', 'bozeman-symphony-holiday-spectacular-mt', 'belgrade-holiday-light-park-mt',
                     'holiday-nights-at-zoomontana-billings-mt', 'holiday-playapalooza-billings-mt', 'great-falls-symphony-christmas-concert-mt'])

LEDE = ('Montana&rsquo;s Christmas is spread across four towns a few hours apart, and each has its own big night. Fort Missoula leads lantern tours through its old buildings on December 11 to 13, the Bozeman Symphony plays its Holiday Spectacular the same weekend, and Great Falls has Tiann Lubkeman&rsquo;s Electric Christmas at the Mansfield Theater on Saturday. '
        'For lights, ZooMontana runs Holiday Nights in Billings and Belgrade keeps its Holiday Light Park lit to January 8, and downtown Missoula has free carriage rides on December weekend afternoons. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A free <a href="/christmas-events/holiday-playapalooza-billings-mt">Holiday Playapalooza</a> morning at the Western Heritage Center, with zoo animals and Santa.'),
       ('With the grandparents and cousins', 'The Saturday matinee of the <a href="/christmas-events/bozeman-symphony-holiday-spectacular-mt">Bozeman Symphony Holiday Spectacular</a>.'),
       ('Just the two of us', 'A lantern-lit walk through the <a href="/christmas-events/holiday-lantern-tours-missoula-mt">Holiday Lantern Tours at Fort Missoula</a>, cocoa at the end.')]
HOW_H = 'How we&rsquo;d plan a Montana Christmas with this guide'
HOW = ['<strong><a href="#find">Pick your town first</a></strong>. Missoula, Bozeman, Billings and Great Falls are two to three hours apart on winter roads, so we would plan a weekend in one of them, not a loop.',
       '<strong>Open a card</strong> for its hours, prices, ages, a map and our note. Free means the organizer says free; the library concerts say &ldquo;no fee listed&rdquo; because the library page does not say.',
       '<strong>Book the small-capacity things early.</strong> The Fort Missoula tours take 20 people at a time, and the Bozeman Symphony&rsquo;s Sunday show has already sold out.']
BIG_P = 'Twelve we would plan a Montana December around, from Fort Missoula&rsquo;s lanterns to the zoo lights in Billings. Each date comes from its organizer; open a card for prices and our note.'
FOUND_WHERE = 'in Missoula, Huson, Billings, Great Falls, Bozeman and Belgrade'
DAYS_H = 'Our perfect Christmas day in Montana, three ways'
DAYS_P = 'A Billings Saturday with our kids, a Bozeman weekend day with the whole family, and a Missoula night for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Playapalooza, then a concert', lede='Saturday, December 19, Billings.',
      stops=[('10 am', 'holiday-playapalooza-billings-mt', 'Holiday Playapalooza', 'Free at the Western Heritage Center until 2: stories, crafts, ZooMontana animals and Santa.'),
             ('11 am', 'winter-concert-with-slainte-billings-mt', 'Winter Concert with Slainte', 'Irish tunes at the Billings Public Library, a few blocks away.')],
      x=f'After dark? <a href="#{cid("holiday-nights-at-zoomontana-billings-mt")}" data-card="">Holiday Nights at ZooMontana</a> opens its gates at 5.'),
 dict(k='family', who='With the whole family', ti='The symphony, then the light park', lede='Saturday, December 12, Bozeman and Belgrade.',
      stops=[('2:30 pm', 'bozeman-symphony-holiday-spectacular-mt', 'Bozeman Symphony Holiday Spectacular', 'The matinee at Willson Auditorium, with the Bozeman Symphonic Choir.'),
             ('5 pm', 'belgrade-holiday-hoopla-mt', 'Belgrade Holiday Hoopla', 'Free on Main Street until 7:30, carolers and food trucks for dinner.'),
             ('After', 'belgrade-holiday-light-park-mt', 'Belgrade Holiday Light Park', 'Lit until midnight at the Senior Center Park.')],
      x=f'Rather skate? <a href="#{cid("christmas-on-ice-holiday-figure-skating-show-bozeman-mt")}" data-card="">Christmas on Ice</a> at Gallatin Ice is free on Sunday afternoon.'),
 dict(k='couple', who='Just the two of us', ti='Pops, then the fort by lantern', lede='Friday, December 11, Missoula. We&rsquo;d book the sitter early.',
      stops=[('6 pm', 'holiday-lantern-tours-missoula-mt', 'Holiday Lantern Tours at Fort Missoula', 'An early tour, then cocoa in the main building; $20 a person.'),
             ('7:30 pm', 'holiday-pops-missoula-mt', 'Holiday Pops', 'The Missoula Symphony at the Dennison Theatre.')],
      x=f'In Great Falls instead? <a href="#{cid("tiann-lubkemans-electric-christmas-great-falls-mt")}" data-card="">Electric Christmas</a> plays the Mansfield Theater on Saturday at 7.'),
]
TR_H = 'Christmas train rides in Montana'
TR_P = 'Montana&rsquo;s Santa train is the Charlie Russell Chew Choo&rsquo;s North Pole Adventure Train out of Lewistown, in the middle of the state, on Friday and Saturday evenings into December.'
TRAINS = trains('Santa trains in Montana', 'The ride page has the dates, prices and seats.')
BREAK_H = 'Things to do in Montana with kids December 26 to 31, 2026'
BREAK_P = 'Belgrade&rsquo;s light park stays lit to January 8 and Christmasville in Billings to January 3, the Gibson Park story walk in Great Falls runs to January 5, and Missoula on Main fills downtown Missoula from December 30.'
BREAK = auto_break(E)
CALM_P = 'For a gentler outing, the Great Falls library&rsquo;s Guess the Snowman game and its story walk in Gibson Park go at your own pace, with no crowd and no clock.'
CALM = [('Small and short', [('guess-the-snowman-at-the-library-great-falls-mt', 'a quiet library game, at your own pace.'),
                             ('holiday-story-walk-in-gibson-park-great-falls-mt', 'a story read page by page around the duck pond.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Montana',
            lede='Montana keeps Christmas in its old places: a frontier fort in Missoula, a ranch-country fairgrounds in Bozeman and theaters that have been staging shows for generations.',
            steps=[('Fort Missoula', 'Lantern tours', 'The Historical Museum at Fort Missoula opens its historic buildings by lantern light, a few nights each December.'),
                   ('Bozeman', 'The Holiday Spectacular', 'The Bozeman Symphony and the Bozeman Symphonic Choir play their Christmas concert at Willson Auditorium.'),
                   ('Belgrade', 'The Holiday Light Park', 'The Belgrade Community Coalition lights the Senior Center Park, with Memorial Lights Tunnels.'),
                   ('2026', 'This year', 'Tiann Lubkeman brings her Electric Christmas, violin with dancers and aerialists, to the Mansfield Theater in Great Falls.')],
            today=[('Holiday Lantern Tours', 'Fort Missoula, December 11 to 13.'), ('Bozeman Symphony Holiday Spectacular', 'December 11 and 12.'),
                   ('Belgrade Holiday Light Park', 'Nightly to January 8.'), ('Holiday Nights at ZooMontana', 'Billings, select nights.'),
                   ('Downtown Carriage Rides', 'Missoula, weekend afternoons to December 20, free.')],
            kid='At Fort Missoula, count the lanterns on the way between the buildings, then guess which one is the oldest.')
HIST_FAQ = [('When are the Holiday Lantern Tours at Fort Missoula in 2026?', 'Friday and Saturday, December 11 and 12, with tours at 6, 6:30, 7 and 7:30 pm, and Sunday, December 13, at 5:30, 6 and 6:30 pm. Tickets are $20, free for museum members, and each tour takes 20 people.'),
            ('When is the Bozeman Symphony Holiday Spectacular?', 'Friday, December 11 at 7:30 pm and Saturday, December 12 at 2:30 and 7:30 pm, 2026, at Willson Auditorium. The Sunday matinee is sold out.'),
            ('Which towns does this guide cover?', 'All of Montana: Missoula and Huson, Billings, Great Falls, Bozeman and Belgrade have events this season.'),
            ('Is there a Christmas train in Montana?', 'Yes. The Charlie Russell Chew Choo runs the North Pole Adventure Train from Lewistown, and our Montana train guide lists every ride.')]
EXTRA_SQL = []
