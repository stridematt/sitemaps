from ev_wa_all import pick
from reg_wa_base import WA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('sk'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): South King County is searched by town: the Auburn parade (~400 impressions
# across its wordings, past), the Maple Valley town page (522), Renton's tree lighting and Clam Lights (~130; the Clam Lights
# event page sits at position 8.1 with 2 clicks), Kent Station's Santa (~60, with clicks at position 1 to 6 on its event page:
# that page keeps it, guideSkip) and the Kent festival of lights. "Kent, Auburn and Renton" is how the area is searched. The
# guide leads with Clam Lights; the weekend page with Battle of the Badges in Renton.
R = dict(WA, key='south-king-county', lat=47.40, lng=-122.2, path=G.format('south-king-county'), name='Kent and South King County',
         short='Kent area', say='Kent and South King County', **{'in': 'in Kent and South King County'},
         h1='Christmas Events in Kent and South King County for Kids, Families and Couples (2026)',
         seo_title='Kent, Auburn and Renton Christmas Events for Kids 2026',
         seo_desc='Christmas events in Kent, Auburn and Renton: Clam Lights at Coulon Park, Battle of the Badges and free Santa photos at the Renton Civic Theatre, each checked.',
         towns=['Kent', 'Auburn', 'Renton', 'Covington', 'Maple Valley', 'Des Moines'],
         picks=['clam-lights-at-gene-coulon-memorial-beach-park-renton-wa', 'battle-of-the-badges-holiday-lights-at-renton-technical-college-wa',
                'the-santa-house-at-kent-station-wa', 'santa-house-at-renton-civic-theatre-wa', 'gingerbread-contest-display-auburn-wa',
                'evergreen-city-ballets-the-nutcracker-at-auburn-performing-arts-center-wa', 'wade-walthalls-the-nutcracker-at-renton-ikea-performing-arts-center-wa',
                'santa-at-carpinito-brothers-christmas-trees-kent-wa', 'yeti-scavenger-hunt-kent-wa', 'jerry-woods-holiday-engine-kent-and-covington-routes-wa',
                'breakfast-with-santa-auburn-wa', 'hollydaze-lights-out-swim-at-covington-aquatic-center-wa'],
         nb=nb('south-king-county'),
         faq_events=['clam-lights-at-gene-coulon-memorial-beach-park-renton-wa', 'battle-of-the-badges-holiday-lights-at-renton-technical-college-wa',
                     'santa-house-at-renton-civic-theatre-wa', 'gingerbread-contest-display-auburn-wa', 'yeti-scavenger-hunt-kent-wa',
                     'jerry-woods-holiday-engine-kent-and-covington-routes-wa'])

LEDE = ('South of Seattle, the Christmas lights are on the water and on fire engines. Clam Lights glows along the beach at Gene Coulon Memorial Beach Park in Renton every night into January, '
        'and on December 12 public safety agencies turn their vehicles into light displays for Battle of the Badges at Renton Technical College. '
        'Kent Station has its Santa House, the Renton Civic Theatre takes free Santa photos on Saturdays, Auburn puts its gingerbread contest on show, and two Nutcrackers play Auburn and Renton. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A walk along <a href="/christmas-events/clam-lights-at-gene-coulon-memorial-beach-park-renton-wa">Clam Lights</a> at Coulon Park, lit from 4 to 9 pm every night.'),
       ('With the grandparents and cousins', 'Free photos with Santa at the <a href="/christmas-events/santa-house-at-renton-civic-theatre-wa">Renton Civic Theatre</a>, and the dog is welcome too.'),
       ('Just the two of us', 'An evening at <a href="/christmas-events/wade-walthalls-the-nutcracker-at-renton-ikea-performing-arts-center-wa">Wade Walthall&rsquo;s The Nutcracker</a> in Renton.')]
HOW_H = 'How we&rsquo;d plan a South King County Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. The guide covers six towns, from Renton and Des Moines down to Auburn, so pick one town a day.',
       '<strong>Open an event</strong>. Every card has times, prices, ages and the map, plus our note for parents and a calendar button.',
       '<strong>Book the ones that fill.</strong> Kent Station asks for Santa House reservations, and Breakfast with Santa in Auburn needs every guest registered ahead.']
BIG_P = 'The twelve we would build a South King County December around, from Renton to Auburn. Each date matches the organizer&rsquo;s site; tap a card for prices and our note.'
FOUND_WHERE = 'in Kent, Auburn, Renton, Covington, Maple Valley and Des Moines'
DAYS_H = 'Our perfect Christmas day in South King County, three ways'
DAYS_P = 'One Saturday three ways: Auburn with our kids, Renton with the whole family, and Renton again for the two of us a week later. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Breakfast with Santa and the gingerbread vote', lede='Saturday, December 12, Auburn.',
      stops=[('8:30 am', 'breakfast-with-santa-auburn-wa', 'Breakfast with Santa in Auburn', 'Two seatings; every guest registers ahead.'),
             ('After', 'gingerbread-contest-display-auburn-wa', 'Gingerbread Contest Display', 'Free to view and vote, in the same building; last day.')],
      x=f'Rather a ballet? <a href="#{cid("evergreen-city-ballets-the-nutcracker-at-auburn-performing-arts-center-wa")}" data-card="">Evergreen City Ballet&rsquo;s The Nutcracker</a> plays Auburn at 1:30 pm.'),
 dict(k='family', who='With the whole family', ti='Santa photos, then lights on the badges and the lake', lede='Saturday, December 12, Renton.',
      stops=[('1 pm', 'santa-house-at-renton-civic-theatre-wa', 'Santa House at Renton Civic Theatre', 'Free photos with Santa, 1 to 4 pm.'),
             ('5:30 pm', 'battle-of-the-badges-holiday-lights-at-renton-technical-college-wa', 'Battle of the Badges: Holiday Lights', 'Free; walk the lot and vote, admission until 8 pm.')],
      x=f'Still going? <a href="#{cid("clam-lights-at-gene-coulon-memorial-beach-park-renton-wa")}" data-card="">Clam Lights</a> at Coulon Park stays lit until 9.'),
 dict(k='couple', who='Just the two of us', ti='The Nutcracker in Renton', lede='Saturday, December 19, at 7 pm. We&rsquo;d book the sitter early.',
      stops=[('Evening', '', 'Dinner in downtown Renton', 'The Renton IKEA Performing Arts Center is at 400 South 2nd Street.'),
             ('7 pm', 'wade-walthalls-the-nutcracker-at-renton-ikea-performing-arts-center-wa', 'Wade Walthall&rsquo;s The Nutcracker', 'Adults $44 to $45.50.')],
      x=f'Rather the lights? <a href="#{cid("clam-lights-at-gene-coulon-memorial-beach-park-renton-wa")}" data-card="">Clam Lights</a> is free and lit until 9 pm.'),
]
TR_H = 'Christmas train rides near South King County'
TR_P = 'The closest Christmas trains with seats are south, on the Mt. Rainier Scenic Railroad in Elbe and the Chehalis-Centralia Railroad, both an easy drive down from Kent and Auburn.'
TRAINS = trains(['elbe', 'chehalis'], ['northbend'], 'Both a drive south of Auburn.')
BREAK_H = 'Things to do in South King County with kids December 26 to 30, 2026'
BREAK_P = 'Clam Lights and the Yeti Scavenger Hunt both run past Christmas.'
BREAK = auto_break(E)
CALM_P = 'The library hour in Des Moines and the storytime in Covington are short and small, and Clam Lights is quiet on a weeknight.'
CALM = auto_calm(E) or [('Small and short', [('family-gingerbread-cookie-decorating-des-moines-wa', 'a one-hour library program.')])]
NEAR = nb('south-king-county')
HIST = dict(h='The story of Christmas in South King County',
            lede='Clam Lights, sponsored by Ivar&rsquo;s, opens each December with Santa, a singalong and a parade of boats.',
            steps=[('Opening night', 'Clam Lights', 'Santa lights Coulon Park, the Rainier Yacht Club&rsquo;s boats parade and the Argosy Christmas Ship sails past.'),
                   ('26 agencies', 'Battle of the Badges', 'The Renton Police Department lists 26 public safety agencies competing with their lit vehicles this year.'),
                   ('Fire engines', 'The Jerry Woods Holiday Engine', 'Santa rides the fire engine through Kent and Covington neighborhoods on December Fridays and Saturdays, collecting food for local food banks.'),
                   ('2026', 'This year', 'Two Nutcrackers by Evergreen City Ballet: Auburn on December 12 and 13, Renton on December 18 to 20.')],
            today=[('Clam Lights', 'Coulon Park, nightly through January 3.'), ('Battle of the Badges', 'Renton, December 12.'), ('Santa House at Kent Station', 'through December 23.'),
                   ('Santa House at Renton Civic Theatre', 'free, December 12 and 19.'), ('Yeti Scavenger Hunt', 'downtown Kent shops through December 31.')],
            kid='In downtown Kent, tiny yetis hide in the shops, and eight stamps on your passport enters you in the drawing.')
HIST_FAQ = [('When is Clam Lights in Renton?', 'Nightly from 4 to 9 pm through January 3, 2027, at Gene Coulon Memorial Beach Park. The City of Renton lists it as free.'),
            ('When is Battle of the Badges in 2026?', 'Saturday, December 12, 2026, from 5:30 to 8 pm at Renton Technical College. It is free, and parking is free in RTC Lots P1 to P7 or P15.'),
            ('Which towns does this guide cover?', 'Kent, Auburn, Renton, Covington, Maple Valley and Des Moines. Seattle and Tacoma have their own guides.'),
            ('Where can we see Santa for free near Kent?', 'The Renton Civic Theatre&rsquo;s Santa House has free photos on December 12 and 19, 1 to 4 pm, and Carpinito Brothers in Kent has free photos with Santa on your own camera.')]
EXTRA_SQL = []
