from ev_ny2 import pick, STATE
from reg_ny_base import NY, G, cid_for, EVE, TR, auto_break, auto_calm
# The New York state guide (pass 2, Dec 10 2026; docs/new-york-regions.md): Rochester, Albany and the Capital Region, Utica,
# Rome and New Hartford, Binghamton and Endicott, Ithaca, Elmira and Morrisville, the towns no city or region guide reaches,
# plus the biggest events of the other six New York guides (the same event pages): Jones Beach, the Bronx Zoo, LEGOLAND,
# Lights on the Lake, the Gingerbread Gallery and Poinsettias After Dark.
# Pass 3 (Dec 10 2026): Albany and the Capital Region have their own guide (reg_cap.py); this page reuses its Festival of Trees
# and Nutcracker Notes and no longer leads with them (guideSkip).
E = pick('new-york-state')
cid = cid_for(E)
NYC, BO, LI, WH, SYR, BUF, CAP = (G.format(k) for k in ('new-york-city', 'nyc-boroughs', 'long-island', 'westchester-hudson-valley', 'syracuse', 'buffalo', 'albany'))

# Search Console (GW, 28 days to Dec 10 2026): upstate searches are mostly the Utica Polar Express (its event page 9,076 impressions
# and 184 clicks at 6.2, its ride page 2,643 at 6.8: both keep it, so it is no card here and the guide links the ride page), past
# parades (Elmira, Schenectady, Lockport, Endicott) and tree lightings (Oswego, Saratoga), and the Broome County Festival of Lights
# (its page 1,407 at 7.8 with 21 clicks: guideSkip). The town pages this guide takes in: Rochester 1,013 impressions (30 clicks),
# Albany 989 (36), Utica 781 (35), Saratoga Springs 210, Elmira 173. Rochester and Albany each have 13 upcoming events after the
# recheck, under the 15-event floor, so they lead this page instead of getting region guides. The guide leads with Bright Nights at
# the Utica Zoo (no page of ours ranks for it); the weekend page with the Christmas Village at Cider Mill in Endicott.
NAV = dict(G=G, state='New York',
           regions=[('new-york-city', 'New York City', 'Manhattan, from Rockefeller Center and Bryant Park to the Upper West Side', []),
                    ('nyc-boroughs', 'Brooklyn, Queens, the Bronx and Staten Island', 'Brooklyn, Queens, Flushing, the Bronx and Staten Island', []),
                    ('long-island', 'Long Island', 'Nassau and Suffolk: Wantagh, Uniondale, Mineola, Garden City, Port Jefferson, Riverhead and Greenport', []),
                    ('westchester-hudson-valley', 'Westchester and the Hudson Valley', 'Yonkers, New Rochelle, White Plains, Tarrytown, Sleepy Hollow, Rockland and Orange County', []),
                    ('syracuse', 'Syracuse', 'Syracuse, Liverpool, Baldwinsville, Fayetteville, Manlius, Auburn and Oswego', []),
                    ('buffalo', 'Buffalo', 'Buffalo, Cheektowaga, Lancaster, Orchard Park, Hamburg, Lockport and Niagara Falls', []),
                    ('albany', 'Albany and the Capital Region', 'Albany, Schenectady, Saratoga Springs, Clifton Park and Altamont', [])],
           here=['Rochester', 'Henrietta', 'Utica', 'Rome', 'New Hartford', 'Binghamton', 'Endicott', 'Ithaca', 'Elmira', 'Morrisville'],
           here_name='Rochester, Utica, Binghamton and the rest of upstate',
           weekend=STATE + '/this-weekend',
           intro='Rally splits New York into two city guides and the Capital Region upstate, four guides in and around New York City, and this page for everywhere else. Pick your corner of the state: each guide has every event we checked there.',
           foot='')
R = dict(NY, key='new-york-state', lat=42.75, lng=-75.5, path=STATE, name='New York State',
         short='New York State', say='New York State', around='across New York State', area='New York State', state=True, nav=NAV,
         **{'in': 'in New York State'},
         h1='Christmas Events in New York State for Kids, Families and Couples (2026): Rochester, Utica, Binghamton and Every Guide',
         seo_title='New York State Christmas Events 2026: Rochester, Utica, Endicott',
         seo_desc='Christmas events across New York State: Bright Nights at the Utica Zoo, A Christmas Story in Rochester, the Christmas Village at Cider Mill and every guide.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + NYC + '">New York City</a>, '
                     '<a href="' + BO + '">Brooklyn, Queens, the Bronx and Staten Island</a>, <a href="' + LI + '">Long Island</a>, '
                     '<a href="' + WH + '">Westchester and the Hudson Valley</a>, <a href="' + SYR + '">Syracuse</a>, <a href="' + BUF + '">Buffalo</a> and <a href="' + CAP + '">Albany and the Capital Region</a>.</p>'),
         towns=['Rochester', 'Henrietta', 'Utica', 'Rome', 'New Hartford', 'Binghamton', 'Endicott', 'Ithaca', 'Elmira', 'Morrisville', 'Schenectady', 'Saratoga Springs'],
         picks=['bright-nights-at-the-utica-zoo-ny', 'a-christmas-story-the-musical-rochester-ny', 'festival-of-trees-schenectady-ny',
                'christmas-village-at-cider-mill-market-endicott-ny', 'free-crafts-for-kids-in-the-gingerbread-house-rochester-ny', 'nutcracker-notes-with-mozart-for-munchkins-saratoga-springs-ny',
                'winter-family-festival-school-break-week-rochester-ny', 'osfl-holiday-concert-elmira-ny', 'the-nutcracker-endicott-ny',
                'lights-on-the-lake-liverpool-ny', 'magic-of-lights-drive-thru-holiday-lights-at-jones-beach-wantagh-ny', 'poinsettias-after-dark-buffalo-ny'],
         nb=[(NYC, 'New York City'), (BO, 'Brooklyn, Queens, the Bronx and Staten Island'), (LI, 'Long Island'), (WH, 'Westchester and the Hudson Valley'),
             (SYR, 'Syracuse'), (BUF, 'Buffalo'), (CAP, 'Albany and the Capital Region')],
         faq_events=['bright-nights-at-the-utica-zoo-ny', 'a-christmas-story-the-musical-rochester-ny', 'festival-of-trees-schenectady-ny',
                     'christmas-village-at-cider-mill-market-endicott-ny', 'the-nutcracker-endicott-ny', 'winter-wonderland-binghamton-ny'])

LEDE = ('Upstate, Christmas is a string of small cities a couple of hours apart, and each one has its own night out. '
        'The Utica Zoo holds Bright Nights, its holiday light evenings, Thursday to Saturday until December 19, Rochester&rsquo;s Roc Holiday Village fills King Memorial Park downtown, and a professional cast with a youth ensemble opens A Christmas Story The Musical at the OFC Creations Theatre Center on December 17. '
        'The Capital Region now has a guide of its own; its Festival of Trees in Schenectady and SPAC&rsquo;s Nutcracker Notes in Saratoga Springs are here too. '
        'Down in the Southern Tier, Endicott has a Christmas Village at the Cider Mill and a four-show Nutcracker. The biggest events of our other New York guides are here too, and we checked every listing on its host&rsquo;s own page.')
WHO = [('With our kids', 'A Thursday evening at <a href="/christmas-events/bright-nights-at-the-utica-zoo-ny">Bright Nights at the Utica Zoo</a>, with tickets bought online for less.'),
       ('With the grandparents and cousins', 'A Saturday at the <a href="/christmas-events/christmas-village-at-cider-mill-market-endicott-ny">Christmas Village at Cider Mill</a> in Endicott, then the ballet across town.'),
       ('Just the two of us', 'An evening show of <a href="/christmas-events/a-christmas-story-the-musical-rochester-ny">A Christmas Story The Musical</a> in Rochester; it is for ages 5 and up, so the matinees suit the kids.')]
HOW_H = 'How we&rsquo;d plan an upstate New York Christmas with this guide'
HOW = ['<strong>Pick your city first.</strong> Rochester is out west on the Thruway, Utica and Rome sit in the Mohawk Valley, and Binghamton and Endicott are on the Pennsylvania line; the region finder above sends Syracuse, Buffalo and Capital Region families to their own guides.',
       '<strong>Check the library calendars.</strong> A lot of upstate December happens in branch libraries in Rochester, Utica and Binghamton: an hour of crafts or carols, most with no sign-up, and plenty in Christmas break week.',
       '<strong>Book the ticketed evenings early.</strong> A Christmas Story, the Endicott Nutcracker and the SPAC concert have set seats, and Bright Nights is cheaper online than at the zoo&rsquo;s gate.']
BIG_P = 'Twelve we would drive across the state for, from the zoo lights in Utica to the drive-through at Jones Beach. Every date matches the host&rsquo;s own page; open one for prices and our note.'
FOUND_WHERE = 'in Rochester, Utica, Rome, Binghamton, Endicott, Elmira, Ithaca and Morrisville, plus the biggest events of our New York City, Long Island, Hudson Valley, Syracuse, Buffalo and Capital Region guides'
DAYS_H = 'Our perfect Christmas day upstate, three ways'
DAYS_P = 'Rochester with our kids, the Southern Tier with the whole family, and a Utica evening for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Gingerbread, then a storybook Santa', lede='Saturday, December 12, Rochester.',
      stops=[('9:30 am', 'story-time-with-santa-rochester-ny', 'Story Time With Santa at Roc Holiday Village', 'A story with Santa in the Triple-O Lodge before the village gets busy; $37 a person, booked ahead.'),
             ('11 am', 'free-crafts-for-kids-in-the-gingerbread-house-rochester-ny', 'Free Crafts for Kids in the Gingerbread House', 'Free crafts in the village from 11 am; village admission is free.')],
      x=f'Over Christmas break? The <a href="#{cid("winter-family-festival-school-break-week-rochester-ny")}" data-card="">Winter Family Festival</a> at The Strong runs daily from December 21 to January 3, with museum admission.'),
 dict(k='family', who='With the whole family', ti='A Christmas village, then the ballet', lede='Saturday, December 12, Endicott and Binghamton.',
      stops=[('10 am', 'christmas-village-at-cider-mill-market-endicott-ny', 'Christmas Village at Cider Mill', 'Its Christmas Carol weekend; open until 8 pm on Saturdays.'),
             ('2 pm', 'the-nutcracker-endicott-ny', 'The Nutcracker at the Endicott Performing Arts Center', 'The Saturday matinee, with reserved seats.'),
             ('3:30 pm', 'winter-wonderland-binghamton-ny', 'Winter Wonderland with the Binghamton Philharmonic', 'Or this instead of the ballet: The Snowman on screen and a singalong, free for kids 17 and under.')],
      x=f'The next Saturday? <a href="#{cid("deck-the-park-endicott-ny")}" data-card="">Deck the Park</a> in Endicott is free on December 19, 5 to 9 pm, with skate rentals included.'),
 dict(k='couple', who='Just the two of us', ti='The zoo after dark, then the museum another day', lede='Thursday, December 17, Utica. We&rsquo;d book the sitter early.',
      stops=[('5 pm', 'bright-nights-at-the-utica-zoo-ny', 'Bright Nights at the Utica Zoo', 'Thursday is the cheaper night at the gate; the lights run 5 to 8 pm.'),
             ('Evening', 'victorian-groove-tide-utica-ny', 'Victorian Groove-tide at Fountain Elms', 'Or a daytime stop on another day: Fountain Elms in 1960s holiday decor, through January 3.')],
      x=f'Rather a show? <a href="#{cid("capitol-classic-its-a-wonderful-life-rome-ny")}" data-card="">It&rsquo;s a Wonderful Life</a> plays the Rome Capitol Theatre on December 18 and 19.'),
]
TR_H = 'Christmas train rides upstate'
TR_P = 'The Polar Express leaves Utica Union Station with the Adirondack Railroad, the Candy Cane Express runs from Saratoga Springs to Corinth, and the Arcade and Attica Railroad runs Santa&rsquo;s Wonderland Express south of Rochester. Each ride page has its dates and seats.'
TRAIN_LINKS = [('/blog/christmas-train-ride-new-york', 'New York Christmas train rides'),
               (TR + 'polar-express-train-ride-utica', 'The Polar Express, Utica'),
               (TR + 'candy-cane-express-corinth', 'Candy Cane Express, Corinth'),
               (TR + 'santas-wonderland-express-arcade', 'Santa&rsquo;s Wonderland Express, Arcade')]
TR_X = 'Our <a href="/blog/christmas-train-ride-new-york">New York Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
TRAINS = [dict(k='near', who='Christmas trains', ti='Santa trains with seats upstate', lede='Each ride&rsquo;s page has its dates, prices and seats.',
               rows=[('Dates on its page', TR + 'polar-express-train-ride-utica', 'THE POLAR EXPRESS Train Ride', 'Utica', 'Adirondack Railroad, from Utica Union Station; coach from $47 for adults and $39 for kids 2 to 12.'),
                     ('Dates on its page', TR + 'candy-cane-express-corinth', 'Candy Cane Express', 'Corinth', 'Saratoga, Corinth and Hudson Railway; standard coaches $40 for adults and $30 for kids 12 and under.'),
                     ('Dates on its page', TR + 'santas-wonderland-express-arcade', 'Santa&rsquo;s Wonderland Express', 'Arcade', 'Arcade and Attica Railroad; children 2 to 12 $33, under 2 free on a lap.'),
                     ('Dates on its page', TR + 'polar-express-train-ride-medina', 'THE POLAR EXPRESS Train Ride', 'Medina', 'Medina Railroad Museum, between Rochester and Buffalo.'),
                     ('Dates on its page', TR + 'santa-express-train-ride-gowanda', 'Santa Express Train Ride', 'Gowanda', 'New York and Lake Erie Railroad; adults $24, kids 3 to 12 $20.'),
                     ('Dates on its page', TR + 'santa-claus-express-milford', 'Santa Claus Express', 'Milford', 'Cooperstown and Charlotte Valley Railroad, weekends to December 20.')])]
BREAK_H = 'Things to do upstate with kids December 26 to 30, 2026'
BREAK_P = 'The Strong&rsquo;s Winter Family Festival runs all of Christmas break, A Christmas Story plays to January 3, and the Munson in Utica has a free family day on December 29.'
BREAK = auto_break(E)
CALM_P = 'The library hours in Rochester and across upstate are short and small, a quieter pick for little ones, and most of them need no sign-up.'
CALM = auto_calm([e for e in E if not e.get('reused')]) or [('Small and short', [('carol-d-simmons-storytime-club-holidays-around-the-world-rochester-ny', 'a short storytime at the library.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in upstate New York',
            lede='Several of the traditions on this page are older than the parents who bring their kids to them.',
            steps=[('Utica', 'Fountain Elms', 'The Munson in Utica dresses its historic house, Fountain Elms, for the holidays; for 2026 the theme is 1960s holiday decor.'),
                   ('Endicott', 'Christmas Village at Cider Mill', 'The Cider Mill in Endicott runs a Christmas Village on Fridays to Sundays from November 27 to December 20.'),
                   ('41st year', 'The Gingerbread Gallery', 'The Erie Canal Museum in Syracuse began its gingerbread show as a one-day event; it is now a seven-week exhibit.'),
                   ('2026', 'This year', 'New York now has seven city and region guides on Rally; this page keeps the cities between them and the biggest event from each.')],
            today=[('Bright Nights', 'Utica Zoo, Thursday to Saturday evenings through December 19.'), ('A Christmas Story The Musical', 'Rochester, December 17 to January 3.'),
                   ('The Nutcracker', 'Endicott Performing Arts Center, four shows.'), ('Christmas Village at Cider Mill', 'Endicott, Fridays to Sundays through December 20.'),
                   ('Winter Family Festival', 'The Strong, Rochester, December 21 to January 3.')],
            kid='Bright Nights runs from 5 to 8 pm, so an early start at the Utica Zoo gets little ones home in time for bed.')
HIST_FAQ = [('When is Bright Nights at the Utica Zoo in 2026?', 'Thursday, Friday and Saturday evenings through December 19, 2026, from 5 to 8 pm. The zoo&rsquo;s gate price is $10 on Fridays and Saturdays and $9 on Thursdays; tickets cost less online, and babies under 2 are free.'),
            ('When is A Christmas Story The Musical in Rochester?', 'December 17, 2026 to January 3, 2027 at the OFC Creations Theatre Center, 3450 Winton Place, with evening shows at 7:30 pm and matinees at 2 pm. Children under 5 are not admitted.'),
            ('Which areas does this guide cover?', 'Rochester and Henrietta, Utica, Rome and New Hartford, Binghamton and Endicott, Ithaca, Elmira and Morrisville, plus the biggest events from our New York City, Long Island, Hudson Valley, Syracuse, Buffalo and Capital Region guides.'),
            ('Is there a Christmas train upstate?', 'Yes, several. The Polar Express runs from Utica with the Adirondack Railroad, the Candy Cane Express from Saratoga Springs to Corinth, and Santa&rsquo;s Wonderland Express from Arcade. Each ride page has its dates and seats.')]
EXTRA_SQL = []
