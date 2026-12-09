from ev_tx_all import pick
from reg_tx_base import TX, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('rw'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the east side is searched for parades (Rockwall, Sachse, Terrell, Wylie,
# Richardson) and "mesquite christmas in the park" (172), nearly all already over. Santa's Village in Richardson ended
# December 10. Still ahead and searched: the Terrell parade ("terrell christmas parade 2026", position 3, 2 clicks, its
# own page wins) and the Sachse events. This guide leads with the Sachse Trail of Lights and its weekend page with the
# Royse City parade; the Terrell parade stays out of the descriptions (guideSkip).
R = dict(TX, key='rockwall-garland', lat=32.90, lng=-96.55, path=G.format('rockwall-garland'), name='Rockwall, Garland and Richardson',
         short='Rockwall', say='Rockwall, Garland and Richardson', **{'in': 'in Rockwall, Garland and Richardson'},
         h1='Christmas Events in Rockwall, Garland and Richardson for Kids, Families and Couples (2026)',
         seo_title='Rockwall, Garland and Richardson Christmas Events 2026',
         seo_desc='Christmas events in Rockwall, Garland, Richardson, Mesquite and Forney: the Sachse Trail of Lights, three Nutcrackers, parades and free library days.',
         towns=['Rockwall', 'Garland', 'Richardson', 'Mesquite', 'Rowlett', 'Sachse', 'Forney', 'Terrell', 'Royse City'],
         picks=['sachse-trail-of-lights-tx', 'dallas-repertoire-ballets-nutcracker-in-hill-performance-hall-richardson-tx', 'the-nutcracker-by-tuzer-ballet-at-the-eisemann-center-richardson-tx',
                'claras-dream-and-holiday-revue-by-contemporary-ballet-dallas-richardson-tx', 'a-christmas-story-at-mesquite-arts-theatre-tx', 'christmas-parade-of-lights-in-downtown-royse-city-tx',
                'terrell-christmas-parade-tx', 'breakfast-with-santa-at-the-center-in-rockwall-tx', 'christmas-at-the-ranch-mesquite-tx',
                'christmas-trees-on-main-rowlett-tx', 'flashlight-candy-cane-hunt-at-forney-community-park-tx', 'brunch-at-the-north-pole-at-the-rowlett-public-library-tx'],
         nb=nb('rockwall-garland'),
         faq_events=['sachse-trail-of-lights-tx', 'dallas-repertoire-ballets-nutcracker-in-hill-performance-hall-richardson-tx', 'a-christmas-story-at-mesquite-arts-theatre-tx',
                     'christmas-parade-of-lights-in-downtown-royse-city-tx', 'breakfast-with-santa-at-the-center-in-rockwall-tx', 'flashlight-candy-cane-hunt-at-forney-community-park-tx'])

LEDE = ('East of Dallas, December is parades, ballet and lights on people&rsquo;s own houses. Sachse maps its decorated homes for the Trail of Lights from December 11, '
        'the Eisemann Center in Richardson has three holiday ballets, and Mesquite Arts Theatre plays A Christmas Story through December 13. Royse City and Terrell hold their parades on Saturday, December 12, and Rockwall has breakfast with Santa the same morning. '
        'Each listing was checked on the organizer&rsquo;s own page, and anything already over has been taken off.')
WHO = [('With our kids', 'The free <a href="/christmas-events/flashlight-candy-cane-hunt-at-forney-community-park-tx">Flashlight Candy Cane Hunt</a> in Forney on Tuesday, December 15; bring a flashlight.'),
       ('With the grandparents and cousins', 'A matinee of the <a href="/christmas-events/dallas-repertoire-ballets-nutcracker-in-hill-performance-hall-richardson-tx">Dallas Repertoire Ballet Nutcracker</a> at the Eisemann Center in Richardson.'),
       ('Just the two of us', 'A Friday evening at <a href="/christmas-events/a-christmas-story-at-mesquite-arts-theatre-tx">A Christmas Story</a> in Mesquite, then a drive past the Sachse houses.')]
HOW_H = 'How we&rsquo;d plan an east side Christmas with this guide'
HOW = ['<strong><a href="#find">Pick your side of the lake</a></strong>. Garland, Richardson, Sachse and Mesquite are close to Dallas; Rockwall, Rowlett, Royse City, Forney and Terrell are east across Lake Ray Hubbard.',
       '<strong>Open a card</strong> to see the times, cost, ages and map, plus our note for parents and a calendar button.',
       '<strong>Choose your Nutcracker.</strong> Three ballets play the Eisemann Center in Richardson between December 12 and 20, at different prices.']
BIG_P = 'Twelve picks for December on the east side, from Richardson to Terrell. The dates match the organizers&rsquo; pages; tap a card for the price and our note.'
FOUND_WHERE = 'in Rockwall, Garland, Richardson, Mesquite, Rowlett, Sachse, Forney, Terrell and Royse City'
DAYS_H = 'Our perfect Christmas day east of Dallas, three ways'
DAYS_P = 'One big Saturday with our kids, a ballet weekend with the whole family, and a theater night for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Breakfast with Santa, a ranch and a night parade', lede='Saturday, December 12, Rockwall, Mesquite and Royse City.',
      stops=[('8:30 am', 'breakfast-with-santa-at-the-center-in-rockwall-tx', 'Breakfast with Santa at The Center', '8:30 or 10:30 am; $7 residents.'),
             ('11 am', 'christmas-at-the-ranch-mesquite-tx', 'Christmas at the Ranch', 'Florence Ranch Homestead, 10 am to 1 pm.'),
             ('6:30 pm', 'christmas-parade-of-lights-in-downtown-royse-city-tx', 'Royse City Parade of Lights', 'Downtown, 6:30 to 8:30 pm.')],
      x=f'Rather a morning parade? <a href="#{cid("terrell-christmas-parade-tx")}" data-card="">Terrell&rsquo;s parade</a> runs 10 to 11 am that day.'),
 dict(k='family', who='With the whole family', ti='The Nutcracker, then the Sachse houses', lede='Saturday, December 19 or Sunday, December 20, Richardson and Sachse.',
      stops=[('2 pm', 'the-nutcracker-by-tuzer-ballet-at-the-eisemann-center-richardson-tx', 'The Nutcracker by Tuzer Ballet', '$46 to $112 with fees.'),
             ('After dark', 'sachse-trail-of-lights-tx', 'Sachse Trail of Lights', 'Follow the city&rsquo;s map of decorated homes.')],
      x=f'Rather stay in Rowlett? <a href="#{cid("brunch-at-the-north-pole-at-the-rowlett-public-library-tx")}" data-card="">Brunch at the North Pole</a> at the library is free that Saturday at 11 am.'),
 dict(k='couple', who='Just the two of us', ti='A Christmas Story and a walk on Main', lede='Friday, December 11, Mesquite and Rowlett.',
      stops=[('Evening', 'a-christmas-story-at-mesquite-arts-theatre-tx', 'A Christmas Story at Mesquite Arts Theatre', '$25 adults; the run ends December 13.'),
             ('Later', 'christmas-trees-on-main-rowlett-tx', 'Christmas Trees on Main', 'On display in downtown Rowlett all month.')],
      x=f'Rather ballet? <a href="#{cid("claras-dream-and-holiday-revue-by-contemporary-ballet-dallas-richardson-tx")}" data-card="">Clara&rsquo;s Dream</a> plays the Eisemann Center December 12 and 13.'),
]
TR_H = 'Christmas train rides near Rockwall and Garland'
TR_P = 'There is no Santa train on the east side. Christmas at the Depot in Denison is about an hour and a quarter north, and Grapevine&rsquo;s North Pole Express is across the metro.'
TRAINS = trains([TRAIN_ROWS['denison'], TRAIN_ROWS['grapevine'], TRAIN_ROWS['palestine']], 'The nearest Santa trains, all a drive from the east side.', ti='Santa trains within a drive of Rockwall')
BREAK_H = 'Things to do around Rockwall and Garland with kids December 26 to 30, 2026'
BREAK_P = 'The Sachse Trail of Lights stays up to January 4, and Rowlett&rsquo;s Christmas Trees on Main through December 31.'
BREAK = auto_break(E)
CALM_P = 'Garland&rsquo;s Central Library holds a sensory friendly celebration on December 10, and its branch libraries have short, free family crafts on December 11 and 12.'
CALM = auto_calm(E)
NEAR = nb('rockwall-garland')
HIST = dict(h='The story of Christmas on the east side',
            lede='Lake Ray Hubbard divides this guide, and each side keeps its own December habits.',
            steps=[('3rd year', 'Sachse Trail of Lights', 'Residents send in their decorated houses and the city maps them, December 11 to January 4.'),
                   ('Ballet', 'Three Nutcrackers', 'The Eisemann Center in Richardson hosts three holiday ballets between December 12 and 20.'),
                   ('Downtowns', 'Parades', 'Royse City and Terrell both hold their parades on Saturday, December 12.'),
                   ('2026', 'This year', 'Mesquite Arts Theatre stages A Christmas Story from November 27 to December 13.')],
            today=[('Sachse Trail of Lights', 'December 11 to January 4.'), ('A Christmas Story', 'Mesquite, through December 13.'),
                   ('Dallas Repertoire Ballet Nutcracker', 'Richardson, December 12 and 13.'), ('Royse City Parade of Lights', 'December 12, 6:30 pm.'),
                   ('Christmas Trees on Main', 'Rowlett, all of December.')],
            kid='In Forney on Tuesday, December 15, kids hunt candy canes in the dark with flashlights at the community park, free, from 6:15 pm.')
HIST_FAQ = [('When is the Sachse Trail of Lights in 2026?', 'The city&rsquo;s interactive map of decorated homes launches on December 11, 2026, and the trail runs to January 4, 2027. No price is listed; it is a self-guided drive or walk.'),
            ('Which Nutcracker is in Richardson this year?', 'Three ballets play the Eisemann Center: the Dallas Repertoire Ballet Nutcracker and Clara&rsquo;s Dream by Contemporary Ballet Dallas on December 12 and 13, and Tuzer Ballet&rsquo;s Nutcracker on December 19 and 20.'),
            ('Which towns does this guide cover?', 'Rockwall, Heath, Royse City, Garland, Richardson, Mesquite, Rowlett, Sachse, Wylie, Murphy, Forney and Terrell. Dallas and Plano have their own city guides.'),
            ('What is free at Christmas east of Dallas?', 'The Terrell parade and tree lighting, the Forney candy cane hunt, the Garland library crafts and sensory friendly celebration, and Brunch at the North Pole at the Rowlett library.')]
EXTRA_SQL = []
