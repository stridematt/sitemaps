from ev_wa_all import A, pick
from reg_wa_base import WA, G, NAMES, SEATTLE, TACOMA, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# The state guide: Olympia, Vancouver and Clark County, Longview and Spokane (its own cards; Southwest Washington and Spokane
# each have under 15 upcoming events, the floor for a region of their own) and the biggest events of the region guides (the
# same cards, the same checks).
REUSE = ['snowflake-lane-nightly-holiday-parade-bellevue-wa', 'garden-dlights-bellevue-wa', 'holiday-hooves-12-days-of-reindeer-at-port-of-everett-wa',
         'a-winter-to-imagine-at-imagine-childrens-museum-everett-wa', 'clam-lights-at-gene-coulon-memorial-beach-park-renton-wa',
         'christmastown-at-the-festhalle-kids-crafts-story-time-leavenworth-wa', 'village-of-lights-christmastown-leavenworth-wa',
         '7th-annual-drive-thru-holiday-light-fest-yakima-wa', 'toy-train-christmas-at-the-northern-pacific-railway-museum-toppenish-wa']
E = pick('wa') + [e for s in REUSE for e in A if e['slug'] == s]
cid = cid_for(E)
GUIDES = [('seattle', 'Seattle'), ('tacoma', 'Tacoma')] + list(NAMES.items())[:4]

# Search Console (GW, 28 days to Dec 9 2026): statewide searches are mostly Christmas trains ("polar express washington state",
# "christmas train ride washington state", ~400 together; the Washington train guide's). By place, the Vancouver (1,261
# impressions) and Spokane (1,241) town pages lead, then Olympia (942), Longview's parade (past) and the Washington state
# page (118). The events people search by name already rank on their own pages with clicks: the Christmas Ships Parade, the
# Kendall Yards Night Market, Winter Wonderland at Orchard Park and River Park Square's Santa, so the guide leaves them out
# of its description (guideSkip). It leads with Christmas Tree Elegance in Spokane (its page sits at 8.8); the weekend page
# with Ballet Northwest's Nutcracker in Olympia.
NAV = dict(G=G, state='Washington',
           regions=[('seattle', 'Seattle', 'Seattle, Shoreline, Burien, Tukwila and SeaTac', []),
                    ('tacoma', 'Tacoma', 'Tacoma, Puyallup, Lakewood, Federal Way, Bonney Lake and Gig Harbor', []),
                    ('eastside', 'Bellevue and the Eastside', 'Bellevue, Redmond, Kirkland, Bothell, Woodinville, Issaquah, Mercer Island, Snoqualmie and North Bend', []),
                    ('north-sound', 'Everett and the North Sound', 'Everett, Edmonds, Lynnwood, Mukilteo, Snohomish, Lake Stevens, Monroe, Arlington and Oak Harbor', []),
                    ('south-king-county', 'Kent and South King County', 'Kent, Auburn, Renton, Covington, Maple Valley and Des Moines', []),
                    ('central-washington', 'Leavenworth and Central Washington', 'Leavenworth, Wenatchee, Yakima, Toppenish and the Tri-Cities', [])],
           here=['Olympia', 'Vancouver', 'Spokane', 'Longview'],
           here_name='Olympia, Vancouver and Spokane',
           weekend='/washington-events/best-christmas-activities/this-weekend',
           intro='Rally splits Washington into four region guides, the Seattle and Tacoma city guides and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(WA, key='washington', lat=47.3, lng=-120.8, path=STATE, name='Washington',
         short='Washington', say='Washington', around='across Washington', area='Washington', state=True, nav=NAV, **{'in': 'in Washington'},
         h1='Washington State Christmas Events for Kids, Families and Couples (2026): Olympia, Vancouver, Spokane and Every Region',
         seo_title='Washington State Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Washington State: Christmas Tree Elegance in Spokane, The Nutcracker in Olympia, Holidays in the Hills and every region.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + SEATTLE + '">Seattle</a>, <a href="' + TACOMA + '">Tacoma</a>, '
                     + ', '.join(f'<a href="{G.format(k)}">{n}</a>' for k, n in list(NAMES.items())[:3]) + f' and <a href="{G.format("central-washington")}">Leavenworth and Central Washington</a>.</p>'),
         towns=['Olympia', 'Vancouver', 'Spokane', 'Liberty Lake', 'Washougal', 'Battle Ground', 'Longview', 'Bellevue', 'Everett', 'Renton', 'Leavenworth', 'Yakima', 'Toppenish'],
         picks=['christmas-tree-elegance-spokane-wa', 'the-nutcracker-by-ballet-northwest-olympia-wa', 'holidays-in-the-hills-drive-through-christmas-lights-at-washougal-mx-park-wa',
                'snowfest-spokane-wa', 'christmas-ships-parade-vancouver-wa', 'winter-wonderland-at-orchard-park-liberty-lake-wa',
                'snowflake-lane-nightly-holiday-parade-bellevue-wa', 'garden-dlights-bellevue-wa', 'holiday-hooves-12-days-of-reindeer-at-port-of-everett-wa',
                'clam-lights-at-gene-coulon-memorial-beach-park-renton-wa', 'christmastown-at-the-festhalle-kids-crafts-story-time-leavenworth-wa',
                'toy-train-christmas-at-the-northern-pacific-railway-museum-toppenish-wa'],
         nb=[(SEATTLE, 'Seattle'), (TACOMA, 'Tacoma')] + [(G.format(k), n) for k, n in list(NAMES.items())[:4]],
         faq_events=['christmas-tree-elegance-spokane-wa', 'the-nutcracker-by-ballet-northwest-olympia-wa', 'holidays-in-the-hills-drive-through-christmas-lights-at-washougal-mx-park-wa',
                     'snowfest-spokane-wa', 'yelm-hot-cocoa-trail-wa', 'elf-the-musical-jr-battle-ground-wa'])

LEDE = ('Washington&rsquo;s Christmas stretches from the Columbia River to the Inland Northwest. In Spokane, River Park Square fills its second level with decorated trees for Christmas Tree Elegance and downtown throws Snowfest on December 12, '
        'Olympia has Ballet Northwest&rsquo;s Nutcracker for two weekends, and Washougal drives you through a mile of lights in its motocross hills. '
        'The biggest events from every region are here too, from Snowflake Lane in Bellevue to Christmastown in Leavenworth. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A loop through <a href="/christmas-events/holidays-in-the-hills-drive-through-christmas-lights-at-washougal-mx-park-wa">Holidays in the Hills</a> in Washougal, $20 a car.'),
       ('With the grandparents and cousins', 'The decorated trees of <a href="/christmas-events/christmas-tree-elegance-spokane-wa">Christmas Tree Elegance</a> at River Park Square in Spokane.'),
       ('Just the two of us', 'An evening at <a href="/christmas-events/the-nutcracker-by-ballet-northwest-olympia-wa">Ballet Northwest&rsquo;s The Nutcracker</a> in Olympia.')]
HOW_H = 'How we&rsquo;d plan a Washington Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. Washington is a big state, from Vancouver on the Columbia to Spokane in the east, so pick a town first and let Weekend show Saturday and Sunday.',
       '<strong>Open an event</strong>. Each card opens to hours, prices, ages and a map, with a parent note from us and a calendar link.',
       '<strong>Use the region guides.</strong> Seattle, Tacoma, the Eastside, the North Sound, South King County and Central Washington each have their own guide with every event we checked; this page carries the biggest of them.']
BIG_P = 'The twelve we would build a Washington December around, from Spokane to Vancouver. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Olympia, Vancouver, Spokane and Longview and the biggest events of our region guides'
DAYS_H = 'Our perfect Christmas day in Washington, three ways'
DAYS_P = 'Three Saturdays: Spokane with our kids, Clark County with the whole family, and Olympia for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Trees at River Park Square, then Snowfest', lede='Saturday, December 12, Spokane.',
      stops=[('Morning', 'christmas-tree-elegance-spokane-wa', 'Christmas Tree Elegance', 'Second level of River Park Square; raffle tickets $1.'),
             ('1 pm', 'snowfest-spokane-wa', 'Snowfest in downtown Spokane', 'Snow machines, sing alongs and the Great Snow Summoning, 1 to 8 pm.')],
      x=f'Rather the lights? <a href="#{cid("winter-wonderland-at-orchard-park-liberty-lake-wa")}" data-card="">Winter Wonderland at Orchard Park</a> in Liberty Lake is free, 4 to 10 pm.'),
 dict(k='family', who='With the whole family', ti='Elf on stage, then a drive through the hills', lede='Saturday, December 12, Battle Ground and Washougal.',
      stops=[('1 pm', 'elf-the-musical-jr-battle-ground-wa', 'Elf the Musical Jr. in Battle Ground', 'Journey Theater&rsquo;s closing day; adults $22, youth $20.'),
             ('Evening', 'holidays-in-the-hills-drive-through-christmas-lights-at-washougal-mx-park-wa', 'Holidays in the Hills', 'A one mile loop, $20 a car, 5:30 to 10 pm.')],
      x=f'Near the river instead? The <a href="#{cid("christmas-ships-parade-vancouver-wa")}" data-card="">Christmas Ships Parade</a> passes the Vancouver Waterfront that evening.'),
 dict(k='couple', who='Just the two of us', ti='The Nutcracker in Olympia', lede='Saturday, December 19, evening. We&rsquo;d book the sitter early.',
      stops=[('Evening', '', 'Dinner in downtown Olympia', 'Tickets are sold through the Washington Center.'),
             ('7:30 pm', 'the-nutcracker-by-ballet-northwest-olympia-wa', 'Ballet Northwest&rsquo;s The Nutcracker', 'Two weekends, December 11 to 20.')],
      x=f'Earlier that day? The <a href="#{cid("yelm-hot-cocoa-trail-wa")}" data-card="">Yelm Hot Cocoa Trail</a> is free, 4 to 6 pm.'),
]
TR_H = 'Christmas train rides in Washington'
TR_P = 'Three Santa trains still have seats: THE POLAR EXPRESS in Chehalis, Steam Into Christmas in Elbe and the Inland Northwest Rail Museum&rsquo;s rides in Reardan. The North Bend, Snoqualmie and Yacolt trains are sold out.'
TRAINS = trains(['chehalis', 'elbe', 'reardan'], ['northbend', 'snoqualmie', 'yacolt'], 'Two near Mt. Rainier and one west of Spokane.')
BREAK_H = 'Things to do in Washington with kids December 26 to 30, 2026'
BREAK_P = 'The biggest light displays stay on into the new year.'
BREAK = auto_break(E)
CALM_P = 'Washougal&rsquo;s Holidays in the Hills and the Yakima light fest are seen from your own car, and the library hours are short and small.'
CALM = auto_calm(E) or [('From the car', [('holidays-in-the-hills-drive-through-christmas-lights-at-washougal-mx-park-wa', 'a one mile drive through.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Washington',
            lede='Some Washington traditions go back generations. The Christmas Ships have sailed the Columbia past Vancouver for nearly 70 years, and Garden d&rsquo;Lights in Bellevue is in its 32nd.',
            steps=[('Nearly 70 years', 'The Christmas Ships Parade', 'Dozens of lighted boats on the Columbia River, seen free from the Vancouver Waterfront.'),
                   ('32 years', 'Garden d&rsquo;Lights', 'Bellevue Botanical Garden lights its paths every night from late November to early January.'),
                   ('6 years', 'Holidays in the Hills', 'Washougal MX Park has turned its motocross hills into a drive through display for six seasons.'),
                   ('2026', 'This year', 'Christmas Tree Elegance at River Park Square raises money for the Spokane Symphony.')],
            today=[('Christmas Tree Elegance', 'Spokane, December 1 to 13.'), ('Snowfest', 'downtown Spokane, December 12.'),
                   ('The Nutcracker by Ballet Northwest', 'Olympia, December 11 to 20.'), ('Holidays in the Hills', 'Washougal, through December 24.'),
                   ('Christmastown', 'Leavenworth, through December 24.')],
            kid='At Snowfest in Spokane, everyone counts down together for the Great Snow Summoning, and the snow falls at once.')
HIST_FAQ = [('When is Christmas Tree Elegance in Spokane?', 'December 1 to 13, 2026, on the second level of River Park Square. Raffle tickets for each tree&rsquo;s prize package are $1, and the drawing is Sunday, December 13, at 5 pm.'),
            ('When is Holidays in the Hills in Washougal?', 'November 27 to December 24, 2026, 5:30 to 10 pm: Thursday to Sunday through December 20, then every night December 21 to 24. It is $20 per vehicle for one round trip.'),
            ('Which areas does this guide cover?', 'Olympia, Lacey, Vancouver, Camas, Washougal, Battle Ground, Longview and Spokane, plus the biggest events from our Seattle, Tacoma, Eastside, North Sound, South King County and Central Washington guides.'),
            ('Is there a Christmas train in Washington?', 'Yes: THE POLAR EXPRESS in Chehalis runs to December 20, Steam Into Christmas in Elbe to December 23, and the Inland Northwest Rail Museum in Reardan has Santa Train Rides on December 12 and 19.')]
EXTRA_SQL = []
