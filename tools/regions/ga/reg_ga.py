from ev_ga_all import A, pick
from reg_ga_base import GA, G, NAMES, ATL, SAV, ATH, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# The state guide: Augusta, Columbus, Valdosta, Gainesville and the south metro (McDonough, Hampton, Stockbridge, Conyers,
# Newnan: 14 upcoming events after the recheck, under the 15-event floor for a region), plus Royston, Franklin and Bowdon
# (no live events), and the biggest events of the three region guides (the same cards, the same checks). The Atlanta,
# Savannah and Athens city guides keep their own cards; the weekend pool counts them.
REUSE = ['macon-christmas-light-extravaganza-ga', 'lockerly-in-lights-at-lockerly-arboretum-milledgeville-ga', 'festival-of-trees-at-the-museum-of-aviation-robins-afb-ga',
         'city-of-cumming-christmas-parade-ga', 'deck-the-square-in-roswell-ga', 'roswell-christkindlmarket-at-bulloch-hall-ga',
         'lights-of-life-at-life-university-marietta-ga', 'canton-merry-market-and-christmas-parade-ga', 'glimmer-and-glee-drone-show-in-kennesaw-ga']
E = pick('ga') + [e for s in REUSE for e in A if e['slug'] == s and e['g'] != 'ga']
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): statewide searches are mostly Christmas trains ("christmas train ride
# georgia", "polar express train ride georgia"), which belong to the Georgia train guide and the ride pages; /christmas-events/
# georgia had 392 impressions (14 clicks). By place, the state guide's own towns: Columbus 776 impressions on its town page
# (22 clicks), Augusta 673 (23), Valdosta 311, Newnan 274, Gainesville 178, McDonough 103; "winterfest columbus 2026" and
# "wanderlights columbus" are Columbus, Ohio. A Christmas Carol in Valdosta (117 impressions, 10 clicks at 5.6), the Augusta
# Holiday Market at the Marina (132, 4 at 6.6) and Santa's Magic Forest (139, 6 at 6.4) keep their own pages (guideSkip), as
# does every region's lead. The guide leads with Wild Adventures Christmas in Valdosta (its page: 104 impressions, 3 clicks at
# 9); the weekend page with the Newnan Christmas Parade (December 12).
NAV = dict(G=G, state='Georgia',
           regions=[('atlanta', 'Atlanta', 'Atlanta, Decatur, Sandy Springs, Brookhaven and Stone Mountain', []),
                    ('north-metro', NAMES['north-metro'], 'Roswell, Alpharetta, Milton, Johns Creek, Cumming, Dunwoody, Duluth, Norcross and Lilburn', []),
                    ('northwest-metro', NAMES['northwest-metro'], 'Marietta, Kennesaw, Canton, Hiram and Villa Rica', []),
                    ('athens', 'Athens', 'Athens, Bogart, Watkinsville and Commerce', []),
                    ('middle-georgia', NAMES['middle-georgia'], 'Macon, Warner Robins, Perry, Milledgeville, Eatonton and Dublin', []),
                    ('savannah', 'Savannah', 'Savannah, Pooler, Tybee Island and Richmond Hill', [])],
           here=['Augusta', 'Columbus', 'Valdosta', 'Gainesville', 'Newnan', 'McDonough', 'Hampton', 'Stockbridge'],
           here_name='Augusta, Columbus, Valdosta, Gainesville and the south metro',
           weekend='/georgia-events/best-christmas-activities/this-weekend',
           intro='Rally splits Georgia into three city guides, three region guides and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(GA, key='georgia', lat=32.9, lng=-83.4, path=STATE, name='Georgia',
         short='Georgia', say='Georgia', around='across Georgia', area='Georgia', state=True, nav=NAV, **{'in': 'in Georgia'},
         h1='Georgia Christmas Events for Kids, Families and Couples (2026): Augusta, Columbus, Valdosta and Every Region',
         seo_title='Georgia Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Georgia: Wild Adventures Christmas in Valdosta, the Columbus Gingerbread Village, the Newnan parade and every region&rsquo;s biggest.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + ATL + '">Atlanta</a>, <a href="' + SAV + '">Savannah</a>, '
                     + '<a href="' + ATH + '">Athens</a>, '
                     + f'<a href="{G.format("north-metro")}">{NAMES["north-metro"]}</a>, <a href="{G.format("northwest-metro")}">{NAMES["northwest-metro"]}</a> and <a href="{G.format("middle-georgia")}">{NAMES["middle-georgia"]}</a>.</p>'),
         towns=['Augusta', 'Columbus', 'Valdosta', 'Gainesville', 'Newnan', 'McDonough', 'Hampton', 'Stockbridge', 'Conyers',
                'Macon', 'Milledgeville', 'Robins AFB', 'Cumming', 'Roswell', 'Marietta', 'Canton', 'Kennesaw'],
         picks=['wild-adventures-christmas-wild-and-bright-valdosta-ga', 'gingerbread-village-columbus-ga', 'newnan-christmas-parade-ga',
                'henry-county-christmas-festival-at-nash-farm-park-hampton-ga', 'stockbridge-festival-of-trees-ga', 'artrageous-family-sunday-very-merry-morris-augusta-ga',
                'cirque-musica-holiday-wonderland-augusta-ga', 'movie-night-the-grinch-valdosta-ga',
                'macon-christmas-light-extravaganza-ga', 'lights-of-life-at-life-university-marietta-ga', 'city-of-cumming-christmas-parade-ga', 'lockerly-in-lights-at-lockerly-arboretum-milledgeville-ga'],
         nb=[(ATL, 'Atlanta'), (SAV, 'Savannah'), (ATH, 'Athens')] + [(G.format(k), n) for k, n in NAMES.items()],
         faq_events=['wild-adventures-christmas-wild-and-bright-valdosta-ga', 'gingerbread-village-columbus-ga', 'newnan-christmas-parade-ga',
                     'henry-county-christmas-festival-at-nash-farm-park-hampton-ga', 'braindeers-scavenger-hunt-and-campfire-and-cheer-at-panola-stockbridge-ga', 'sensory-friendly-santa-columbus-ga-2'])

LEDE = ('Away from Atlanta and Savannah, a Georgia Christmas is a theme park in Valdosta, a gingerbread village in Columbus and a Saturday night of parades. Wild Adventures turns its park over to Christmas: Wild &amp; Bright on select nights, with Santa&rsquo;s Outpost and a tree lighting every night. '
        'In Columbus, RiverCenter&rsquo;s Gingerbread Village fills the lobby on Broadway, free, to December 18. On Saturday, December 12, Newnan&rsquo;s parade comes through downtown at 6 pm and Henry County&rsquo;s Christmas Festival at Nash Farm Park ends with a drone show; Augusta has the Morris Museum&rsquo;s free family afternoon the next day. '
        'The biggest events from our region guides are here too, from the Macon lights to Lights of Life in Marietta. Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A night at <a href="/christmas-events/wild-adventures-christmas-wild-and-bright-valdosta-ga">Wild Adventures Christmas</a>, with Santa&rsquo;s Outpost and the nightly tree lighting.'),
       ('With the grandparents and cousins', 'The free <a href="/christmas-events/gingerbread-village-columbus-ga">Gingerbread Village</a> in the RiverCenter lobby in Columbus.'),
       ('Just the two of us', '<a href="/christmas-events/cirque-musica-holiday-wonderland-augusta-ga">Cirque Musica Holiday Wonderland</a> at the Miller Theater in Augusta.')]
HOW_H = 'How we&rsquo;d plan a Georgia Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town in the filters</a></strong>. Augusta is on the South Carolina line, Columbus on the Alabama line, Valdosta near Florida, and Newnan, McDonough and Stockbridge ring the south side of Atlanta, so we would stay in one corner per day.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Use the city and region guides.</strong> Atlanta, Savannah and Athens have their own guides, and so do the north metro, the northwest suburbs and Middle Georgia; this page carries their biggest events.']
BIG_P = 'Twelve for a Georgia December, from the theme park in Valdosta to the lights in Macon. Every one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Augusta, Columbus, Valdosta, Gainesville and the south metro and the biggest events of our region guides'
DAYS_H = 'Our perfect Christmas day in Georgia, three ways'
DAYS_P = 'A south metro Saturday with our kids, a Columbus afternoon with the whole family, and an Augusta evening for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A farm festival, then the parade', lede='Saturday, December 12, Hampton and Newnan.',
      stops=[('5 pm', 'henry-county-christmas-festival-at-nash-farm-park-hampton-ga', 'Henry County Christmas Festival', 'Santa, sleigh rides and candy cane drops at Nash Farm Park; the tree lights at 6 and the drones fly at 7:45.')],
      x=f'Closer to Coweta County? The <a href="#{cid("newnan-christmas-parade-ga")}" data-card="">Newnan Christmas Parade</a> comes through downtown at 6 pm the same night.'),
 dict(k='family', who='With the whole family', ti='Gingerbread and songs in Columbus', lede='Tuesday, December 15, Columbus.',
      stops=[('10 am', 'gingerbread-village-columbus-ga', 'Gingerbread Village', 'Free in the RiverCenter lobby on Broadway, weekdays 10 to 5:30.'),
             ('6 pm', '12-days-of-christmas-sing-along-columbus-ga', '12 Days of Christmas Sing-Along', 'Free at the Terry Public Library; wear an ugly sweater or decorate one there.')],
      x=f'Little ones first? <a href="#{cid("santa-at-the-library-columbus-ga")}" data-card="">Santa at the Library</a> visits that morning, 10:30 to 11:30, free.'),
 dict(k='couple', who='Just the two of us', ti='An evening on Broad Street', lede='Thursday, December 17, Augusta. We&rsquo;d book the sitter early.',
      stops=[('7 pm', 'cirque-musica-holiday-wonderland-augusta-ga', 'Cirque Musica Holiday Wonderland', 'At the Miller Theater on Broad Street; tickets on the theater&rsquo;s page.')],
      x=f'In Middle Georgia instead? The <a href="#{cid("macon-christmas-light-extravaganza-ga")}" data-card="">Macon Christmas Light Extravaganza</a> has free shows on the hour from 6 to 9 pm.'),
]
TR_H = 'Christmas train rides in Georgia'
TR_P = 'Georgia&rsquo;s Santa trains run from Blue Ridge in the mountains to Stone Mountain near Atlanta, Cordele in the south and Kingsland on the coast. Each ride&rsquo;s page on our train guide has its dates and seats.'
TRAINS = trains('Santa trains across Georgia', ['blueridge', 'stonemountain', 'cordele', 'nashville', 'kingsland'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Georgia with kids December 26 to 30, 2026'
BREAK_P = 'The lights keep going after Christmas: Macon&rsquo;s run into January, Lockerly in Lights to January 2 and Lights of Life to New Year&rsquo;s Eve, and the Stockbridge Festival of Trees stays up to January 1.'
BREAK = auto_break(E)
CALM_P = 'For a calmer visit, the Terry Public Library in Columbus holds a sensory-friendly Santa by reservation, and the library programs in Augusta, Columbus and Gainesville are short and small.'
CALM = auto_calm(E)
NEAR = R['nb']
HIST = dict(h='The story of Christmas across Georgia',
            lede='Outside the big cities, Georgia keeps Christmas in its river towns and county seats: Broadway in Columbus, Broad Street in Augusta and the courthouse squares from Newnan to Valdosta.',
            steps=[('Columbus', 'The Gingerbread Village', 'RiverCenter&rsquo;s lobby on Broadway fills with gingerbread houses, free to see on weekdays.'),
                   ('Valdosta', 'Wild Adventures Christmas', 'The theme park opens on select December dates with Santa&rsquo;s Outpost and a tree lighting every night.'),
                   ('Henry County', 'Nash Farm Park', 'The county&rsquo;s Christmas Festival brings sleigh rides, candy cane drops and a drone show to the farm park.'),
                   ('2026', 'This year', 'The Stockbridge Festival of Trees, in its fourth year, stays up beside the Green Front Cafe to January 1.')],
            today=[('Wild Adventures Christmas', 'Valdosta, select dates in December.'), ('Gingerbread Village', 'Columbus, to December 18, free.'),
                   ('Newnan Christmas Parade', 'Saturday, December 12, 6 pm.'), ('Henry County Christmas Festival', 'Hampton, Saturday, December 12, 5 to 8 pm.'),
                   ('Artrageous Family Sunday', 'Augusta, Sunday, December 13, 2 to 4 pm, free.')],
            kid='At the Gingerbread Village in Columbus, pick the house you would most like to live in, then count its gumdrops.')
HIST_FAQ = [('When is Wild Adventures Christmas in 2026?', 'Wild Adventures in Valdosta holds Christmas: Wild &amp; Bright on select dates from November 21 through December 31, 2026; the park&rsquo;s operating calendar has the nights. Ticket prices are on the park&rsquo;s website.'),
            ('When is the Newnan Christmas Parade?', 'Saturday, December 12, 2026, at 6 pm in downtown Newnan, hosted by the City of Newnan.'),
            ('Which areas does this guide cover?', 'Augusta, Columbus, Valdosta, Gainesville, Newnan, McDonough, Hampton, Stockbridge and Conyers, plus the biggest events from our Atlanta, Savannah, Athens, north metro, northwest suburbs and Middle Georgia guides.'),
            ('Is there a Christmas train in Georgia?', 'Yes. The Blue Ridge Scenic Railway runs its Holiday Express, Stone Mountain Park runs a Christmas train, the SAM Shortline runs holiday trains from Cordele, and Kingsland has a Santa Special. Our Georgia train guide has every ride.')]
EXTRA_SQL = []
