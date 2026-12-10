from ev_ct_all import pick
from reg_ct_base import CT, G, NAMES, STATE, HARTFORD, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# The state guide: Meriden and Middletown, Woodbury, and southeastern Connecticut (Mystic, New London, Norwich, Waterford), none
# of them near the 15-event floor once the past events were taken off (8 upcoming together), plus the lead events of the two
# region guides (the same cards, the same checks). Its title, H1 and weekend page count every guide in the state, the Hartford
# city guide included, through the weekend pool.
E = pick('ct')
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): /christmas-events/connecticut had 291 impressions (13 clicks at 8.1); Meriden's
# town page 356, Windsor 303, New London 113, Norwich 97. Statewide searches are Christmas trains ("polar express connecticut"
# 623, "polar express ct" 126), which belong to the Connecticut train guide (4,876 impressions, 110 clicks) and the Essex ride
# page. The events people search here keep their own pages (guideSkip): Hubbard Park&rsquo;s Festival of Silver Lights (its
# event page 7,780 impressions, 151 clicks at 6.8), Middletown&rsquo;s past tree lighting ("light up middletown" 1,109), the
# Mystic Festival of Lights (818, 15 clicks at 8.1), Meet Santa in the Meeting House (132, 9 clicks at 6.4), and every region
# guide&rsquo;s lead. The guide leads with Lantern Lights at Mystic Seaport (7 impressions: nothing of ours wins it); the weekend
# page with Olde Mistick Village&rsquo;s Holiday Lights Spectacular (125 at 8.1, 2 clicks).
NAV = dict(G=G, state='Connecticut',
           regions=[('hartford', 'Hartford', 'Hartford with West Hartford, East Hartford, Glastonbury, Manchester, Windsor, Farmington and Simsbury', []),
                    ('fairfield-county', NAMES['fairfield-county'], 'Stamford, Greenwich, Norwalk, Fairfield, Bridgeport and Danbury', []),
                    ('new-haven-shoreline', NAMES['new-haven-shoreline'], 'New Haven, East Haven, West Haven, Hamden, Wallingford and Essex', [])],
           here=['Mystic', 'Meriden', 'Middletown', 'Woodbury'],
           here_name='Mystic, Meriden, Middletown and Woodbury',
           weekend=STATE + '/this-weekend',
           intro='Rally splits Connecticut into the Hartford guide, two region guides and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(CT, key='connecticut', lat=41.55, lng=-72.75, path=STATE, name='Connecticut',
         short='Connecticut', say='Connecticut', around='across Connecticut', area='Connecticut', state=True, nav=NAV, **{'in': 'in Connecticut'},
         h1='Christmas Events in Connecticut for Kids, Families and Couples (2026)',
         seo_title='Connecticut Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Connecticut: Lantern Lights at Mystic Seaport, Olde Mistick Village&rsquo;s lights, Middletown&rsquo;s Holiday on Main and every region&rsquo;s biggest events.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in '
                     + f'<a href="{HARTFORD}">Hartford</a>, <a href="{G.format("fairfield-county")}">Stamford and Fairfield County</a> '
                     + f'and <a href="{G.format("new-haven-shoreline")}">New Haven and the Shoreline</a>.</p>'),
         towns=['Mystic', 'Meriden', 'Middletown', 'Woodbury', 'Bridgeport', 'Stamford', 'Greenwich', 'New Haven', 'Essex'],
         picks=['lantern-lights-a-mystic-holiday-ct', 'holiday-lights-spectacular-mystic-ct', 'holiday-on-main-street-paws-and-claus-day-middletown-ct',
                'dashing-through-downtown-holiday-parade-middletown-ct', 'hubbard-park-festival-of-silver-lights-meriden-ct', 'meet-santa-in-the-meeting-house-mystic-ct',
                'glow-wild-at-connecticuts-beardsley-zoo-bridgeport-ct', '18th-annual-greenwich-reindeer-festival-and-santas-workshop-ct', 'the-holiday-wish-express-stamford-ct',
                'north-pole-express-at-essex-steam-train-ct', 'the-hip-hop-nutcracker-new-haven-ct', 'winterfair-new-havens-holiday-market-ct'],
         nb=[(HARTFORD, 'Hartford')] + [(G.format(k), n) for k, n in NAMES.items()],
         faq_events=['lantern-lights-a-mystic-holiday-ct', 'holiday-lights-spectacular-mystic-ct', 'holiday-on-main-street-paws-and-claus-day-middletown-ct',
                     'dashing-through-downtown-holiday-parade-middletown-ct', 'meet-santa-in-the-meeting-house-mystic-ct', 'ugly-sweater-and-gingerbread-party-woodbury-ct'])

LEDE = ('Connecticut is small enough that a Christmas Saturday can start on the shore and end in the hills. In Mystic, the Seaport Museum holds Lantern Lights on 15 December dates, with period performances, caroling and carriage rides as the light goes, and Olde Mistick Village keeps its free Holiday Lights Spectacular on every evening into January. '
        'In Middletown, Holiday on Main Street brings the Dashing Through Downtown parade on Friday, December 11 and Paws and Claus Day the next morning, with Santa photos that pets can join and free wagon rides; Meriden&rsquo;s Hubbard Park is lit every night to January 3. '
        'The biggest events from our Hartford, Fairfield County and New Haven guides are here too. Each listing was checked on its organizer&rsquo;s own page, and anything already over is off.')
WHO = [('With our kids', 'An evening walk through the free <a href="/christmas-events/holiday-lights-spectacular-mystic-ct">Holiday Lights Spectacular</a> at Olde Mistick Village, leashed dogs welcome.'),
       ('With the grandparents and cousins', '<a href="/christmas-events/holiday-on-main-street-paws-and-claus-day-middletown-ct">Paws and Claus Day</a> on Main Street in Middletown, with wagon rides and a gnome hunt.'),
       ('Just the two of us', 'A late timed entry to <a href="/christmas-events/lantern-lights-a-mystic-holiday-ct">Lantern Lights</a> at Mystic Seaport, when the tree on the quadrangle is lit.')]
HOW_H = 'How we&rsquo;d plan a Connecticut Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Mystic is about an hour from New Haven and Hartford, Middletown and Meriden sit in the middle of the state, so we keep each day to one corner.',
       '<strong>Use the other guides.</strong> Hartford, Fairfield County and New Haven have guides of their own with every event there; this page carries their biggest.',
       '<strong>Open any card</strong> for times, cost, ages, a map and a note from us. We say free only when the host does.']
BIG_P = 'Twelve to build a Connecticut December around, from Mystic to Greenwich, with the headline events of every guide. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Mystic, Meriden, Middletown and Woodbury, and the biggest events of our other Connecticut guides'
DAYS_H = 'Our perfect Christmas day in Connecticut, three ways'
DAYS_P = 'Middletown&rsquo;s Main Street with our kids, a Mystic afternoon with everyone, and the Seaport by lantern light for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa on Main Street, then the park lights', lede='Saturday, December 12, Middletown and Meriden.',
      stops=[('10:30 am', 'holiday-on-main-street-paws-and-claus-day-middletown-ct', 'Paws and Claus Day', 'Santa photos (bring the dog), free horse and wagon rides and a gnome scavenger hunt.'),
             ('After dark', 'hubbard-park-festival-of-silver-lights-meriden-ct', 'Festival of Silver Lights', 'Hubbard Park in Meriden, about 20 minutes away, lit from 5 pm.')],
      x=f'There the night before? The <a href="#{cid("dashing-through-downtown-holiday-parade-middletown-ct")}" data-card="">Dashing Through Downtown parade</a> comes down Main Street on Friday at 7 pm.'),
 dict(k='family', who='With the whole family', ti='Santa by the duck pond, lights after dark', lede='Sunday, December 13, Mystic.',
      stops=[('Noon', 'meet-santa-in-the-meeting-house-mystic-ct', 'Meet Santa in the Meeting House', 'Olde Mistick Village, noon to 4, next to the duck pond.'),
             ('5 pm', 'holiday-lights-spectacular-mystic-ct', 'Holiday Lights Spectacular', 'The village lights come on in the evening; admission and parking are free.')],
      x=f'Going the Saturday? <a href="#{cid("lantern-lights-a-mystic-holiday-ct")}" data-card="">Lantern Lights</a> at Mystic Seaport is open both days, 2 to 8:30 pm.'),
 dict(k='couple', who='Just the two of us', ti='The Seaport by lantern light', lede='Thursday, December 17, Mystic. We&rsquo;d book the sitter early.',
      stops=[('6:30 pm', 'lantern-lights-a-mystic-holiday-ct', 'Lantern Lights: A Mystic Holiday', 'A Thursday ticket is $42 for adults; last entry is 7 pm.')],
      x=f'Closer to the city? <a href="#{cid("the-hip-hop-nutcracker-new-haven-ct")}" data-card="">The Hip Hop Nutcracker</a> plays the Shubert in New Haven on Tuesday, December 22.'),
]
TR_H = 'Christmas train rides in Connecticut'
TR_P = 'Connecticut&rsquo;s Christmas rides on our train guide include the Essex Steam Train&rsquo;s North Pole Express, the Naugatuck line&rsquo;s two in Thomaston, the Danbury Railway Museum&rsquo;s Santa trains and two trolley museums, in East Haven and East Windsor.'
TRAINS = trains('Santa trains across Connecticut', ['essex', 'thomaston', 'northern', 'danbury', 'trolley', 'tunnel'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Connecticut with kids December 26 to 30, 2026'
BREAK_P = 'Olde Mistick Village keeps its lights on to the end of January, Hubbard Park to January 3, and the Woodbury library has a teen gingerbread party on December 22, just before the break.'
BREAK = auto_break(E)
CALM_P = 'For a calmer outing, the Mystic village lights are free and open-air, so you can leave whenever you like, and the Woodbury library party is small, with 20 seats.'
CALM = auto_calm(E) or [('Small and short', [('ugly-sweater-and-gingerbread-party-woodbury-ct', 'a library hour for teens, 20 seats.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Connecticut',
            lede='Connecticut&rsquo;s Christmas mixes a seafaring village, old mill-town main streets and a few long-running family traditions.',
            steps=[('Mystic', 'Lantern Lights', 'Mystic Seaport Museum opens its village by lantern light on December afternoons and evenings, with period performances and carriage rides.'),
                   ('Meriden', 'Silver Lights', 'Hubbard Park&rsquo;s Festival of Silver Lights runs nightly from late November to early January.'),
                   ('Middletown', 'Holiday on Main', 'The Middlesex Chamber fills Main Street with a parade and Santa days through December.'),
                   ('2026', 'This year', 'Olde Mistick Village keeps its Holiday Lights Spectacular on into January 2027.')],
            today=[('Lantern Lights', 'Mystic Seaport, 15 dates to December 23.'), ('Holiday Lights Spectacular', 'Olde Mistick Village, to the end of January, free.'),
                   ('Festival of Silver Lights', 'Hubbard Park, Meriden, nightly to January 3.'), ('Paws and Claus Day', 'Middletown, Saturday, December 12.'),
                   ('Meet Santa in the Meeting House', 'Mystic, December 12 and 13.')],
            kid='At Lantern Lights, watch for the moment at dusk when the big tree on the quadrangle lights up.')
HIST_FAQ = [('When is Lantern Lights at Mystic Seaport in 2026?', 'December 3 to 6, 10 to 13 and 17 to 23, 2026, 2 to 8:30 pm, with timed entry every 30 minutes and last entry at 7 pm. Non-member tickets are $42 for adults and $30 for youth on Thursdays and Sundays, $48 and $30 on Fridays and Saturdays; children 3 and under are free.'),
            ('Is the Olde Mistick Village light show free?', 'Yes. The Holiday Lights Spectacular is free, with free parking, every evening from November 20, 2026 to the end of January 2027.'),
            ('Which areas does this guide cover?', 'Mystic, Meriden, Middletown and Woodbury, plus the biggest events from our Hartford, Stamford and Fairfield County, and New Haven guides.'),
            ('Is there a Christmas train in Connecticut?', 'Yes. The Essex Steam Train runs the North Pole Express, the Railroad Museum of New England runs Santa trains in Thomaston, the Danbury Railway Museum runs the First Gift Express, and trolley museums in East Haven and East Windsor run Santa trolleys. Our Connecticut train guide has every ride.')]
EXTRA_SQL = []
