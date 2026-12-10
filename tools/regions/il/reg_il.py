from ev_il_all import pick_state
from reg_il_base import IL, G, NAMES, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm, TR
# The Illinois state guide (pass 2, Dec 10 2026; docs/illinois-regions.md "Pass 2"): its own towns are every town page pass 1
# left, downstate and in the Metro East: Rockford, Belvidere, Freeport and DeKalb; Peoria, East Peoria, Pekin and Hanna City;
# Champaign, Urbana, Mahomet and Monticello; Bloomington and Normal; Springfield, Chatham, Pleasant Plains and Decatur; Kankakee,
# Bradley and Bourbonnais; Moline; Belleville, Edwardsville, Collinsville and Alton; Carbondale. Plus the lead events of the
# Chicagoland guides (the same cards, rechecked Dec 10). The Chicago, Naperville and Waukegan city guides keep their own cards;
# the weekend pool counts every guide, so the live title, H1 and description count the whole state.
E = pick_state()
cid = cid_for(E)
SG = '/illinois-events/best-christmas-activities'

# Search Console (GW, 28 days to Dec 10 2026): statewide and downstate searches are Christmas trains ("polar express
# monticello" 1,110 and its variants, about 3,000 together; the ride page and the Monticello Railway Museum page own them) and
# parades that are over (Peoria's Santa Claus Parade 566 and variants, Rockford, Belleville, Champaign, East Peoria). Town
# pages: Peoria 914 impressions (32 clicks), Springfield 642 (19), Decatur 639 (23), Rockford 532 (18), Bloomington 241 (23),
# Belleville 221, Alton 166, Champaign 160, Normal 83, DeKalb 71; /christmas-events/illinois 472 (23 clicks). The events people
# search by name that are still to come: Holiday GLOW at Allerton Park (883 on its event page, 10 clicks, and "allerton glow"
# queries), Light Up the Park in Chatham (413), the Riggs market, Folepi's in East Peoria. Event pages are noindex since Dec 9,
# so the guide leads with Allerton's GLOW and the weekend page with Chatham's Light Up the Park; the Chicagoland guides' leads
# (Romeoville, Lightscape, Oak Brook, Peck Farm, Willow Hill, Aurora's market), parades and train rides stay out (guideSkip).
NAV = dict(G=G, state='Illinois',
           regions=[('chicago', 'Chicago', 'Chicago, from the Loop and Lincoln Park to Navy Pier, Wrigleyville and the neighborhoods', []),
                    ('north-shore', 'Evanston and the North Shore', 'Evanston, Skokie, Wilmette, Glenview, Northbrook, Niles, Park Ridge, Highland Park, Deerfield and Lake Forest', []),
                    ('northwest-suburbs', 'Schaumburg and the Northwest Suburbs', 'Schaumburg, Hoffman Estates, Arlington Heights, Palatine, Mount Prospect, Wheeling, Buffalo Grove and Lake Zurich', []),
                    ('dupage-county', 'Wheaton and DuPage County', 'Wheaton, Glen Ellyn, Elmhurst, Lombard, Oak Brook, Downers Grove, Hinsdale, Oak Park, Berwyn and Cicero', []),
                    ('naperville', 'Naperville', 'Naperville, Aurora, Lisle, Woodridge, Bolingbrook, Plainfield, Oswego and Yorkville', []),
                    ('fox-valley', 'St. Charles and the Fox Valley', 'St. Charles, Geneva, Batavia, Elgin, Algonquin, Huntley, Crystal Lake, Woodstock and McHenry', []),
                    ('joliet-southwest-suburbs', 'Joliet and the Southwest Suburbs', 'Joliet, Romeoville, Lockport, New Lenox, Frankfort, Orland Park, Tinley Park and Oak Lawn', []),
                    ('waukegan', 'Waukegan', 'Waukegan, Gurnee, Libertyville, Mundelein, Grayslake and Vernon Hills', [])],
           here=['Rockford', 'Peoria', 'Champaign', 'Monticello', 'Springfield', 'Normal', 'Decatur', 'DeKalb', 'Kankakee', 'Belleville', 'Edwardsville'],
           here_name='Rockford, Peoria, Champaign, Springfield and the rest of Illinois',
           weekend=SG + '/this-weekend',
           intro='Rally splits Chicagoland into three city guides and five region guides; this page holds the rest of Illinois. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(IL, key='illinois', lat=40.6, lng=-89.4, path=SG, name='Illinois', state_hub=SG,
         short='Illinois', say='Illinois', around='across Illinois', area='Illinois', state=True, nav=NAV, checked='2026-12-10', today='2026-12-11', **{'in': 'in Illinois'},
         h1='Christmas Events in Illinois for Kids, Families and Couples (2026): Rockford, Peoria, Champaign, Springfield and Every Chicagoland Guide',
         seo_title='Illinois Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Illinois: Holiday GLOW at Allerton Park, All Aglow in Rockford, Folepi&rsquo;s in East Peoria, Chatham&rsquo;s lights and every guide.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + G.format('chicago') + '">Chicago</a>, '
                     '<a href="' + G.format('naperville') + '">Naperville</a> and <a href="' + G.format('waukegan') + '">Waukegan</a>, and in five Chicagoland regions: '
                     '<a href="' + G.format('north-shore') + '">the North Shore</a>, <a href="' + G.format('northwest-suburbs') + '">the Northwest Suburbs</a>, '
                     '<a href="' + G.format('dupage-county') + '">DuPage County</a>, <a href="' + G.format('fox-valley') + '">the Fox Valley</a> and '
                     '<a href="' + G.format('joliet-southwest-suburbs') + '">Joliet and the Southwest Suburbs</a>.</p>'),
         towns=['Rockford', 'Belvidere', 'DeKalb', 'Peoria', 'East Peoria', 'Champaign', 'Urbana', 'Monticello', 'Mahomet', 'Normal', 'Decatur', 'Springfield', 'Chatham',
                'Kankakee', 'Moline', 'Belleville', 'Edwardsville', 'Carbondale'],
         picks=['holiday-glow-at-allerton-park-monticello-il', 'all-aglow-at-nicholas-conservatory-and-gardens-rockford-il', 'folepis-winter-wonderland-east-peoria-il',
                'light-up-the-park-chatham-il', 'illuminated-at-anderson-japanese-gardens-rockford-il', 'christmas-town-at-summerfield-zoo-belvidere-il',
                'zoo-lights-at-the-henson-robinson-zoo-springfield-il', 'santas-station-normal-il', 'santa-at-the-transfer-house-decatur-il',
                'belleville-christkindlmarkt-il', 'romeoville-festival-of-lights-il', 'lightscape-at-chicago-botanic-garden-glencoe-il'],
         nb=[(G.format(k), NAMES[k]) for k in ('chicago', 'north-shore', 'northwest-suburbs', 'dupage-county', 'naperville', 'fox-valley', 'joliet-southwest-suburbs', 'waukegan')],
         faq_events=['holiday-glow-at-allerton-park-monticello-il', 'all-aglow-at-nicholas-conservatory-and-gardens-rockford-il', 'folepis-winter-wonderland-east-peoria-il',
                     'light-up-the-park-chatham-il', 'christmas-town-at-summerfield-zoo-belvidere-il', 'santas-station-normal-il'])

LEDE = ('Past the Chicago suburbs, an Illinois December runs on park districts and light loops. '
        'Allerton Park outside Monticello lights a mile of its gardens for Holiday GLOW, Rockford has free lights at Nicholas Conservatory and Sinnissippi Park and the Anderson Japanese Gardens by lantern, '
        'and East Peoria drives its old parade floats through Folepi&rsquo;s Winter Wonderland every night into January. '
        'Springfield adds zoo lights and Chatham&rsquo;s drive-through, Belvidere a reindeer barn, and Normal and Decatur keep Santa downtown until Christmas Eve. '
        'The biggest events from our Chicagoland guides are here too. We checked every listing on its organizer&rsquo;s own site.')
WHO = [('With our kids', 'A drive through <a href="/christmas-events/folepis-winter-wonderland-east-peoria-il">Folepi&rsquo;s Winter Wonderland</a> in pajamas, radio on, $10 for the whole car.'),
       ('With the grandparents and cousins', 'The free <a href="/christmas-events/poinsettia-show-peoria-il">Poinsettia Show</a> in Peoria in the afternoon, warm and indoors, then the lights after dark.'),
       ('Just the two of us', 'An evening walk at <a href="/christmas-events/illuminated-at-anderson-japanese-gardens-rockford-il">Illuminated at Anderson Japanese Gardens</a>, with a Sunday fireside reading.')]
HOW_H = 'How we&rsquo;d plan an Illinois Christmas with this guide'
HOW = ['<strong>Start with the region finder.</strong> Chicago and its suburbs have eight guides of their own; this page is for Rockford, Peoria, Champaign, Springfield, the Metro East and the towns between.',
       '<strong>Drive the lights on a weeknight.</strong> Folepi&rsquo;s, Chatham and Sinnissippi Park are drive-throughs, and the hosts say lines grow on Fridays and Saturdays closer to Christmas.',
       '<strong>Open a card before you go.</strong> Each one has the hours, the price or the word free when the host says so, the ages and our note for parents; Rockford&rsquo;s gardens close in deep cold.']
BIG_P = 'Twelve we would drive across the state for, from the Allerton gardens to Rockford&rsquo;s conservatory and the Chicagoland light shows. Every date matches the host&rsquo;s own page.'
FOUND_WHERE = 'in Rockford, Peoria, Champaign and Monticello, Bloomington and Normal, Springfield and Decatur, Kankakee, the Quad Cities, the Metro East and Carbondale, plus the biggest events of our Chicagoland guides'
DAYS_H = 'Our perfect Christmas day in Illinois, three ways'
DAYS_P = 'Peoria with our kids, Champaign and Monticello with the whole family, and an afternoon in Rockford for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A Polar Express breakfast, a laser show, then the floats', lede='Saturday, December 12, Peoria and East Peoria.',
      stops=[('8:30 am', 'holiday-family-breakfast-the-polar-express-peoria-il', 'Holiday Family Breakfast: The Polar Express', 'At the Peoria Riverfront Museum.'),
             ('12:15 pm', 'laser-nutcracker-fantasy-peoria-il', 'Laser Nutcracker Fantasy', 'The Nutcracker in laser light in the museum&rsquo;s planetarium.'),
             ('6 pm', 'folepis-winter-wonderland-east-peoria-il', 'Folepi&rsquo;s Winter Wonderland', 'Across the river; about half an hour by car, $10 a vehicle at the booth.')],
      x=f'Rather stay indoors? The free <a href="#{cid("poinsettia-show-peoria-il")}" data-card="">Poinsettia Show</a> is open 10 to 5 every day but Christmas Eve and Christmas Day.'),
 dict(k='family', who='With the whole family', ti='Whoville downtown, then a mile of lights', lede='Sunday, December 13, Champaign and Monticello.',
      stops=[('1 pm', 'holiday-in-whoville-champaign-il', 'Holiday in Whoville', 'Santa photos, hot chocolate, a trolley ride and a film at the Virginia Theatre, one ticket for all of it.'),
             ('5 pm', 'holiday-glow-at-allerton-park-monticello-il', 'Holiday GLOW at Allerton Park', 'Twenty-five minutes west; $10 a vehicle, and boots for the path.')],
      x=f'With a younger crowd? <a href="#{cid("sensory-hour-sweets-with-santa-at-allerton-monticello-il")}" data-card="">Sensory Hour Sweets with Santa</a> runs at Allerton that afternoon, 12:30 to 1:30.'),
 dict(k='couple', who='Just the two of us', ti='The symphony, then the conservatory lights', lede='Sunday, December 20, Rockford. We&rsquo;d book the sitter early.',
      stops=[('3 pm', 'holiday-pops-matinee-rockford-il', 'Holiday Pops Matinee', 'The Rockford Symphony Orchestra&rsquo;s holiday afternoon; tickets through the symphony.'),
             ('6:15 pm', 'illuminated-at-anderson-japanese-gardens-rockford-il', 'Illuminated at Anderson Japanese Gardens', 'Lit paths and a fireside reading of The Night Before Christmas.'),
             ('8 pm', 'all-aglow-at-nicholas-conservatory-and-gardens-rockford-il', 'All Aglow at Nicholas Conservatory', 'Free, and on until 11.')],
      x=f'Closer to Springfield? <a href="#{cid("zoo-lights-at-the-henson-robinson-zoo-springfield-il")}" data-card="">Zoo Lights at the Henson Robinson Zoo</a> is open that night too, with a fire pit for s&rsquo;mores.'),
]
TR_H = 'Christmas train rides in Illinois'
TR_P = 'The best known Christmas train downstate is the Polar Express at the Monticello Railway Museum, near Champaign, and the same railroad runs Lunch with Santa on the Train. Up north, the Illinois Railway Museum in Union and the trolley in South Elgin run Santa trips.'
TRAINS = trains('Christmas trains in Illinois',
                [(TR + 'polar-express-train-ride-monticello', 'THE POLAR EXPRESS Train Ride', 'Monticello', 'At the Monticello Railway Museum, near Champaign.'),
                 (TR + 'lunch-with-santa-on-the-train-monticello', 'Lunch with Santa on the Train', 'Monticello', 'From the Wabash Depot, December 12 and 13.'),
                 TRAIN_ROWS['union'][:3] + ('At the Illinois Railway Museum, about an hour west of Chicago.',), TRAIN_ROWS['elgin']],
                'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Illinois with kids December 26 to 30, 2026'
BREAK_P = 'Allerton&rsquo;s GLOW reopens on December 26, Folepi&rsquo;s and Rockford&rsquo;s lights run into January, and the Laser Nutcracker plays the Saturday after Christmas.'
BREAK = auto_break(E)
CALM_P = 'Sensory hours at Allerton and at Exploration Station in Bourbonnais, and the library story times in Rockford and East Peoria, are short and small, a quieter pick for little ones.'
CALM = auto_calm(E)
NEAR = R['nb']
HIST = dict(h='The story of Christmas in downstate Illinois',
            lede='Many of these traditions belong to old houses, gardens and depots that towns kept and now light up each December.',
            steps=[('Allerton Park', 'A garden estate', 'Allerton Park outside Monticello lights a one-mile path past its statues and gardens for Holiday GLOW, with work by light artists from around the country.'),
                   ('Ellwood House', 'A DeKalb mansion', 'Ellwood House in DeKalb opens the mansion and Ellcourt for guided holiday tours and an open house weekend with live music.'),
                   ('Clayville', 'A prairie stop', 'The Clayville Historic Site in Pleasant Plains lights its old buildings for a candlelight evening of music and tours.'),
                   ('2026', 'This year', 'Illinois now has three city guides and five region guides on Rally; this page keeps the rest of the state and the biggest event from each.')],
            today=[('Holiday GLOW at Allerton Park', 'Monticello, 5 to 9 pm through December 31, closed December 24 and 25.'), ('All Aglow', 'Nicholas Conservatory, Rockford, dusk to dawn to January 10.'),
                   ('Folepi&rsquo;s Winter Wonderland', 'East Peoria, nightly to January 3.'), ('Light Up the Park', 'Chatham, Thursday to Sunday to December 27.'),
                   ('Christmas Town at Summerfield Zoo', 'Belvidere, weekends to December 20 and December 21 to 23.')],
            kid='At Summerfield Zoo in Belvidere, find the reindeer barn first, then Santa&rsquo;s cottage and Mrs. Claus&rsquo; Kitchen, and count how many cold climate animals are out in the snow.')
HIST_FAQ = [('How much is Holiday GLOW at Allerton Park?', 'Allerton charges $10 a vehicle, paid on arrival, and $20 a vehicle on December 21, the Winter Solstice Bonfire night. GLOW runs 5 to 9 pm through December 31, closed December 24 and 25.'),
            ('Is All Aglow in Rockford free?', 'Yes. Entry to All Aglow at Nicholas Conservatory and Gardens is free, with donations welcome; the lights are on dusk to dawn through January 10, 2027.'),
            ('Which areas does this guide cover?', 'Rockford, Belvidere, Freeport and DeKalb; Peoria and East Peoria; Champaign, Urbana and Monticello; Bloomington and Normal; Springfield and Decatur; Kankakee; Moline; the Metro East and Carbondale, plus the biggest events of our Chicagoland guides.'),
            ('Is there a Christmas train in central Illinois?', 'Yes. THE POLAR EXPRESS Train Ride and Lunch with Santa on the Train both run at the Monticello Railway Museum near Champaign; their ride pages have the dates and seats.')]
EXTRA_SQL = []
