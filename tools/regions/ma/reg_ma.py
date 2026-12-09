from ev_ma_all import A, pick
from reg_ma_base import MA, G, GUIDES, BOSTON, STATE, cid_for, EVE, TRAIN_LINKS, TRAINS_ALL, TR_X
# The state guide: Springfield, Worcester and the Berkshires (its own cards) and the biggest events of the region guides
# (the same cards, the same checks).
REUSE = ['la-salette-christmas-festival-of-lights-attleboro-ma', 'merrimack-valley-celebration-of-lights-at-mann-orchards-methuen-ma', 'edavilles-winter-wonderland-carver-ma',
         'festival-of-trees-wellesley-ma', 'a-christmas-carol-on-the-salem-trolley-ma', 'zoolights-at-stone-zoo-stoneham-ma', 'south-shore-celebration-of-lights-at-the-marshfield-fairgrounds-ma',
         'family-trees-a-celebration-of-childrens-literature-concord-ma', 'an-artful-christmas-at-castle-hill-on-the-crane-estate-ipswich-ma']
E = pick('ma') + [e for s in REUSE for e in A if e['slug'] == s]
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): statewide searches are trains (the Massachusetts train guide's) and
# "christmas events near me" style queries; by name, Bright Nights at Forest Park (~180 across "bright nights tickets",
# "bright nights hours", "big y bright nights tickets"; its event page sits at position 8 to 9 with no clicks), the
# Springfield Festival of Trees (~90), "polar express worcester" (63) and Night Lights in Boylston (not searched by name
# yet). The state guide leads with Bright Nights, which only it carries; the weekend page with La Salette.
NAV = dict(G=G, state='Massachusetts',
           regions=[('boston', 'Boston', 'Boston, Cambridge, Somerville, Brookline, Newton and the inner suburbs', []),
                    ('north-shore', 'Salem and the North Shore', 'Salem, Beverly, Peabody, Ipswich, Gloucester and Newburyport', []),
                    ('merrimack-valley', 'Lowell and the Merrimack Valley', 'Lowell, Methuen, Haverhill, Andover, Tewksbury, Westford and Stoneham', []),
                    ('metrowest', 'MetroWest', 'Wellesley, Natick, Framingham, Concord, Sudbury, Weston and Waltham', []),
                    ('south-shore', 'Quincy and the South Shore', 'Quincy, Weymouth, Hingham, Scituate, Marshfield, Duxbury and Plymouth', []),
                    ('southeastern-massachusetts', 'Southeastern Massachusetts', 'Attleboro, Foxborough, Easton, Taunton, New Bedford and Norwood', [])],
           here=['Springfield', 'Worcester', 'Boylston', 'Pittsfield'],
           here_name='Springfield, Worcester and the Berkshires',
           weekend='/massachusetts-events/best-christmas-activities/this-weekend',
           intro='Rally splits Massachusetts into five region guides, the Boston city guide and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(MA, key='massachusetts', lat=42.3, lng=-71.8, path=STATE, name='Massachusetts',
         short='Massachusetts', say='Massachusetts', around='across Massachusetts', area='Massachusetts', state=True, nav=NAV, **{'in': 'in Massachusetts'},
         h1='Massachusetts Christmas Events for Kids, Families and Couples (2026): Springfield, Worcester and Every Region',
         seo_title='Massachusetts Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Massachusetts: Bright Nights in Springfield, Night Lights in Boylston, the Hanover Theatre&rsquo;s Christmas Carol and every region guide, each checked.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + BOSTON + '">Boston</a>, '
                     + ', '.join(f'<a href="{G.format(k)}">{n}</a>' for k, n in GUIDES[:-1]) + f' and <a href="{G.format(GUIDES[-1][0])}">{GUIDES[-1][1]}</a>.</p>'),
         towns=['Springfield', 'Worcester', 'Boylston', 'Pittsfield', 'Attleboro', 'Methuen', 'Carver', 'Wellesley', 'Salem', 'Stoneham', 'Marshfield', 'Concord', 'Ipswich'],
         picks=['bright-nights-at-forest-park-springfield-ma', 'night-lights-fantastical-forest-boylston-ma', 'a-christmas-carol-worcester-ma', 'festival-of-trees-at-the-massmutual-center-springfield-ma',
                'la-salette-christmas-festival-of-lights-attleboro-ma', 'edavilles-winter-wonderland-carver-ma', 'merrimack-valley-celebration-of-lights-at-mann-orchards-methuen-ma',
                'festival-of-trees-wellesley-ma', 'a-christmas-carol-on-the-salem-trolley-ma', 'zoolights-at-stone-zoo-stoneham-ma', 'festival-of-trees-lets-play-pittsfield-ma',
                'worcester-wonderland-festival-ma'],
         nb=[(BOSTON, 'Boston')] + [(G.format(k), n) for k, n in GUIDES],
         faq_events=['bright-nights-at-forest-park-springfield-ma', 'night-lights-fantastical-forest-boylston-ma', 'a-christmas-carol-worcester-ma', 'festival-of-trees-at-the-massmutual-center-springfield-ma',
                     'la-salette-christmas-festival-of-lights-attleboro-ma', 'edavilles-winter-wonderland-carver-ma'])

LEDE = ('Massachusetts does Christmas from the Berkshires to the South Shore. Springfield drives through Bright Nights at Forest Park, half a million lights fill the New England Botanic Garden in Boylston, '
        'and the Hanover Theatre in Worcester stages A Christmas Carol with a free winter festival outside. The biggest events from every region are here too, from La Salette&rsquo;s million lights in Attleboro to Edaville&rsquo;s trains in Carver. '
        'We checked every event here on its host&rsquo;s page, so this guide lists only what is still to come.')
WHO = [('With our kids', 'An evening walk through <a href="/christmas-events/night-lights-fantastical-forest-boylston-ma">Night Lights at the New England Botanic Garden</a>.'),
       ('With the grandparents and cousins', 'One car through <a href="/christmas-events/bright-nights-at-forest-park-springfield-ma">Bright Nights at Forest Park</a>, priced by the car.'),
       ('Just the two of us', '<a href="/christmas-events/a-christmas-carol-worcester-ma">A Christmas Carol at the Hanover Theatre</a>, then dinner in downtown Worcester.')]
HOW_H = 'How we&rsquo;d plan a Massachusetts Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. Massachusetts is three hours end to end, so pick a town first; Weekend shows what runs on Saturday and Sunday.',
       '<strong>Open an event</strong> for times, prices, ages and a map. A short note for parents from us sits inside each one, with a calendar button below it.',
       '<strong>Use the region guides.</strong> Each region near Boston has its own guide with every event we checked there; this page carries the biggest of them.']
BIG_P = 'The twelve we would build a Massachusetts December around, from Springfield to Carver. Every date is confirmed on the host&rsquo;s own page. Tap one for times, cost and a parent tip.'
FOUND_WHERE = 'in Springfield, Worcester, Boylston and Pittsfield and the biggest events of our region guides'
DAYS_H = 'Our perfect Christmas day in Massachusetts, three ways'
DAYS_P = 'A Saturday, a Sunday and a Friday: Worcester and Boylston with our kids, Springfield with the whole family, and the Hanover Theatre for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Worcester Wonderland, then Night Lights', lede='Saturday, December 12, Worcester and Boylston.',
      stops=[('4 pm', 'worcester-wonderland-festival-ma', 'Worcester Wonderland Festival', 'Santa, caroling and a free kids&rsquo; craft table.'),
             ('6 pm', 'night-lights-fantastical-forest-boylston-ma', 'Night Lights at the New England Botanic Garden', 'Half a million lights, open until 10.')],
      x=f'In Springfield instead? The <a href="#{cid("festival-of-trees-at-the-massmutual-center-springfield-ma")}" data-card="">Festival of Trees</a> is open until 8 that day.'),
 dict(k='family', who='With the whole family', ti='The Festival of Trees, then Bright Nights', lede='Sunday, December 13, Springfield.',
      stops=[('Morning', 'festival-of-trees-at-the-massmutual-center-springfield-ma', 'Festival of Trees at the MassMutual Center', 'The last day, 10 am to 5 pm.'),
             ('5 pm', 'bright-nights-at-forest-park-springfield-ma', 'Bright Nights at Forest Park', 'One car for everyone; buy tickets ahead.')],
      x=f'In the Berkshires? <a href="#{cid("festival-of-trees-lets-play-pittsfield-ma")}" data-card="">Festival of Trees: Let&rsquo;s Play</a> runs into January in Pittsfield.'),
 dict(k='couple', who='Just the two of us', ti='A Christmas Carol and the winter festival in Worcester', lede='Friday, December 18. We&rsquo;d book the sitter early.',
      stops=[('Before the show', 'a-christmas-carol-worcester-ma', 'Free Family Winter Festival', 'Ice sculpting and local artists on the plaza.'),
             ('Show time', 'a-christmas-carol-worcester-ma', 'A Christmas Carol at the Hanover Theatre', 'Eight performances, December 17 to 23.')]),
]
TR_H = 'Christmas train rides in Massachusetts'
TR_P = 'Three Santa trains still run this season: Edaville in Carver, THE POLAR EXPRESS on the Cape Cod Central from Buzzards Bay, and the Tinseliner in Adams in the Berkshires.'
TRAINS = [TRAINS_ALL]
BREAK_H = 'Things to do in Massachusetts with kids December 26 to 30, 2026'
BREAK_P = 'The biggest light shows stay open into the new year.'
BREAK = [('Every night into January', [('bright-nights-at-forest-park-springfield-ma', '$20 a car from December 28 to January 3.'),
                                       ('night-lights-fantastical-forest-boylston-ma', '4 to 10 pm through January 3.'),
                                       ('la-salette-christmas-festival-of-lights-attleboro-ma', 'free, 5 to 9 pm through January 3.')]),
         ('Weekend of December 26 and 27', [('edavilles-winter-wonderland-carver-ma', 'the last weekend of Edaville&rsquo;s season.')])]
CALM_P = 'None of the hosts here bill an event as sensory friendly. Bright Nights and the drive-through lights are seen from your own car.'
CALM = [('From the car', [('bright-nights-at-forest-park-springfield-ma', 'a drive-through with music on the radio.'),
                          ('merrimack-valley-celebration-of-lights-at-mann-orchards-methuen-ma', 'a drive-through in Methuen.')])]
NEAR = [(BOSTON, 'Boston')] + [(G.format(k), n) for k, n in GUIDES]
HIST = dict(h='The story of Christmas in Massachusetts',
            lede='Some of the state&rsquo;s biggest traditions have been running for decades. Bright Nights at Forest Park is in its 32nd season, and Springfield&rsquo;s Festival of Trees in its 26th.',
            steps=[('32 seasons', 'Bright Nights at Forest Park', 'Springfield has lit Forest Park for a drive-through every winter for 32 seasons.'),
                   ('26 years', 'The Springfield Festival of Trees', 'The Springfield Boys and Girls Club has filled the MassMutual Center with decorated trees for 26 years.'),
                   ('40 seasons', 'A Christmas Carol on the Salem Trolley', 'On the North Shore, the trolley&rsquo;s rolling Christmas Carol is in its 40th season.'),
                   ('2026', 'This year', 'Night Lights in Boylston is on the USA TODAY 10Best readers&rsquo; list for a second year, and the Berkshire Museum&rsquo;s trees return to its renovated building.')],
            today=[('Bright Nights at Forest Park', 'Springfield, through January 3.'), ('Night Lights', 'Boylston, through January 3.'),
                   ('A Christmas Carol', 'the Hanover Theatre in Worcester, December 17 to 23.'), ('La Salette', 'a million lights in Attleboro, free.')],
            kid='At La Salette in Attleboro the lights stay on even on Christmas night.')
HIST_FAQ = [('When is Bright Nights at Forest Park open in 2026?', 'Every night through January 3, 2027: Sunday to Thursday 5 to 9 pm, Friday and Saturday 5 to 10 pm. Tickets are bought in advance, $30 a car plus a $2 fee through December 27 and $20 a car from December 28.'),
            ('When is Night Lights at the New England Botanic Garden?', 'Every day through January 3, 2027, from 4 to 10 pm, in Boylston. Nonmember adults pay $26 on standard nights and $29 on peak nights, children 4 to 12 $16 and $19, and 3 and under are free.'),
            ('Which areas does this guide cover?', 'Springfield, Worcester, Boylston and the Berkshires, plus the biggest events from our Boston, North Shore, Merrimack Valley, MetroWest, South Shore and Southeastern Massachusetts guides.'),
            ('Is there a Christmas train in Massachusetts?', 'Yes: Edaville&rsquo;s Winter Wonderland in Carver runs weekends through December 27, THE POLAR EXPRESS on the Cape Cod Central runs through December 23, and the Tinseliner in Adams runs December 13 and 19.')]
EXTRA_SQL = []
