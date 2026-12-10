from ev_fin_all import pick
from reg_fin_base import FL, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('broward'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Fort Lauderdale town page (513 impressions) and its weekend page (602, 12
# clicks) carry the area's demand, searched as "christmas events fort lauderdale", "fort lauderdale boat parade 2026" and
# "polar express fort lauderdale". The Snowman Experience at Dania Pointe (276 impressions, 45 clicks at 4.1) and the Coral
# Springs parade page win their own queries, so they stay out of the description (guideSkip). The guide leads with the
# Winterfest Boat Parade (its page sits at 11.2 with no lead); the weekend page with Flamingo Gardens' Winter Wonderland.
R = dict(FL, key='broward', lat=26.12, lng=-80.20, path=G.format('fort-lauderdale'), name='Fort Lauderdale and Broward County',
         short='Broward', say='Fort Lauderdale and Broward County', **{'in': 'in Fort Lauderdale and Broward County'},
         h1='Christmas Events in Fort Lauderdale and Broward County for Kids, Families and Couples (2026)',
         seo_title='Fort Lauderdale Christmas Events 2026 for Families',
         seo_desc='Christmas events in Fort Lauderdale and Broward: the Winterfest Boat Parade, Flamingo Gardens, Symphony in Lights and free Santa nights, each checked.',
         towns=['Fort Lauderdale', 'Wilton Manors', 'Pompano Beach', 'Deerfield Beach', 'Coconut Creek', 'Coral Springs', 'Plantation', 'Sunrise', 'Davie', 'Weston',
                'Pembroke Pines', 'Miramar', 'Hollywood', 'Dania Beach', 'Hallandale Beach'],
         picks=['winterfest-boat-parade-viewing-area-fort-lauderdale-fl', 'hoffmans-chocolates-winter-wonderland-at-flamingo-gardens-davie-fl',
                'symphony-in-lights-at-gulfstream-park-hallandale-beach-fl', 'holiday-fantasy-of-lights-drive-thru-coconut-creek-fl',
                'greater-pompano-beach-holiday-boat-parade-fl', 'christmas-near-the-beach-festival-at-artspark-hollywood-fl',
                'the-christmas-drive-in-laser-light-show-at-markham-park-sunrise-fl', 'winter-wonderland-at-plantation-historical-museum-fl',
                'christmas-at-the-oasis-at-oasis-church-pembroke-pines-fl', 'downtown-in-december-holiday-lights-coral-springs-fl',
                'santas-wonderland-at-bass-pro-shops-dania-beach-fl', 'the-nutcracker-ballet-by-fort-lauderdale-youth-ballet-at-sunrise-civic-center-fl'],
         nb=nb(['miami', 'west-palm-beach', 'port-saint-lucie', 'orlando']),
         faq_events=['winterfest-boat-parade-viewing-area-fort-lauderdale-fl', 'hoffmans-chocolates-winter-wonderland-at-flamingo-gardens-davie-fl',
                     'symphony-in-lights-at-gulfstream-park-hallandale-beach-fl', 'holiday-fantasy-of-lights-drive-thru-coconut-creek-fl',
                     'greater-pompano-beach-holiday-boat-parade-fl', 'the-christmas-drive-in-laser-light-show-at-markham-park-sunrise-fl'])

LEDE = ('Broward does Christmas on the water and in the warm night air. On Saturday, December 12 the Winterfest Boat Parade sails about 12 miles from the New River up the Intracoastal to Pompano Beach, a night after Pompano&rsquo;s own boat parade. '
        'Inland, Flamingo Gardens in Davie lights its paths most nights to December 30, Tradewinds Park runs three miles of drive-through lights into January, and Gulfstream Park in Hallandale Beach plays a free light show on the hour, every night to New Year&rsquo;s Eve. '
        'We read every listing on its organizer&rsquo;s own page and left off what has already happened.')
WHO = [('With our kids', 'A free hour at <a href="/christmas-events/symphony-in-lights-at-gulfstream-park-hallandale-beach-fl">Symphony in Lights</a> in Hallandale Beach: the show starts at the top of every hour.'),
       ('With the grandparents and cousins', 'An evening at <a href="/christmas-events/hoffmans-chocolates-winter-wonderland-at-flamingo-gardens-davie-fl">Flamingo Gardens</a>, where kids 2 and under are free and Santa is there nightly to December 23.'),
       ('Just the two of us', 'Seats on the Las Olas promenade for the <a href="/christmas-events/winterfest-boat-parade-viewing-area-fort-lauderdale-fl">Winterfest Boat Parade</a>, with the boats passing for about two and a half hours.')]
HOW_H = 'How we&rsquo;d plan a Broward County Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. The guide runs from Fort Lauderdale and the beaches to Pompano, Deerfield and Coral Springs in the north and Plantation, Davie, Weston and Pembroke Pines in the west.',
       '<strong>Open a card</strong> for the hours, the price (or the word free, only when the host says so), the ages and a map, with our note for parents.',
       '<strong>Pick one light show for each weekend.</strong> Flamingo Gardens wants timed tickets, the Coconut Creek drive-through wants a full tank and patience, and Gulfstream Park just wants you there before the hour.']
BIG_P = 'Twelve we would plan a Broward December around, from the Winterfest boats to the lasers in Markham Park. Each date is the organizer&rsquo;s own; open a card for prices and our note.'
FOUND_WHERE = 'in Fort Lauderdale, Wilton Manors, Pompano Beach, Deerfield Beach, Coconut Creek, Coral Springs, Plantation, Sunrise, Davie, Weston, Pembroke Pines, Miramar, Hollywood, Dania Beach and Hallandale Beach'
DAYS_H = 'Three Broward Christmas days we would plan'
DAYS_P = 'Boat parade Saturday with our kids, a west Broward day with the whole family, and a night of lights for the two of us. Linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Breakfast with Santa, then the boats', lede='Saturday, December 12, Plantation and Fort Lauderdale.',
      stops=[('9 am', 'breakfast-with-santa-at-volunteer-park-plantation-fl', 'Breakfast with Santa at Volunteer Park', 'Plantation&rsquo;s breakfast, $15 a person.'),
             ('4 pm', 'winterfest-boat-parade-viewing-area-fort-lauderdale-fl', 'Winterfest Boat Parade viewing area', 'Gates open at 4 for Santa photos and games; the boats reach Las Olas around 6:30.')],
      x=f'Rather a free spot by the water? The <a href="#{cid("greater-pompano-beach-holiday-boat-parade-fl")}" data-card="">Pompano Beach Holiday Boat Parade</a> is the night before, Friday at 6.'),
 dict(k='family', who='With the whole family', ti='A festival near the beach, then a light show', lede='Saturday, December 12, Hollywood and Hallandale Beach.',
      stops=[('Noon', 'art-of-the-season-with-santa-and-holiday-express-train-rides-sunrise-fl', 'Art of the Season with Santa', 'Free activities and holiday train rides in Sunrise.'),
             ('4 pm', 'christmas-near-the-beach-festival-at-artspark-hollywood-fl', 'Christmas Near the Beach Festival', 'Free at ArtsPark at Young Circle, 4 to 9, with St. Nick and a lighted tree.'),
             ('7 pm', 'symphony-in-lights-at-gulfstream-park-hallandale-beach-fl', 'Symphony in Lights at Gulfstream Park', 'Ten minutes on the hour, free, a short drive south.')],
      x=f'Out west instead? <a href="#{cid("symphony-in-the-park-holiday-favorites-at-weston-regional-park-fl")}" data-card="">Symphony in the Park</a> plays holiday favorites at Weston Regional Park that evening.'),
 dict(k='couple', who='Just the two of us', ti='Gardens at night', lede='Friday, December 18, Davie and Sunrise. We&rsquo;d book the sitter early.',
      stops=[('5:30 pm', 'hoffmans-chocolates-winter-wonderland-at-flamingo-gardens-davie-fl', 'Winter Wonderland at Flamingo Gardens', 'Timed tickets; last admission at 8:30.'),
             ('9 pm', 'the-christmas-drive-in-laser-light-show-at-markham-park-sunrise-fl', 'The Christmas Drive-in Laser Light Show', 'The late classic rock show, $35 a carload in advance.')],
      x=f'Another night? The <a href="#{cid("holiday-fantasy-of-lights-drive-thru-coconut-creek-fl")}" data-card="">Holiday Fantasy of Lights</a> in Coconut Creek runs nightly to January 2.'),
]
TR_H = 'Christmas train rides near Broward'
TR_P = 'Broward has no Santa train of its own that we found. The Gold Coast Railroad Museum in Miami, the Sugar Express in Clewiston and the North Pole Express in Parrish are on our Florida train guide.'
TRAINS = trains('Santa trains a drive from Fort Lauderdale', ['goldcoast', 'clewiston', 'parrish'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Broward with kids December 26 to 30, 2026'
BREAK_P = 'Flamingo Gardens stays lit to December 30, and the Coconut Creek drive-through and the Gulfstream Park show run into the new year.'
BREAK = auto_break(E)
CALM_P = 'For a quieter outing, Deerfield Beach holds sensory friendly Santa photos, and the library story times in Dania Beach and Pembroke Pines are short and small.'
CALM = auto_calm(E)
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Broward County',
            lede='In Broward the biggest Christmas tradition floats: two lighted boat parades run up the Intracoastal on back-to-back nights.',
            steps=[('The Winterfest Boat Parade', 'Up the Intracoastal', 'The parade leaves the New River at Stranahan House and runs about 12 miles to Lake Santa Barbara in Pompano Beach.'),
                   ('64 years', 'Pompano&rsquo;s own parade', 'The Greater Pompano Beach Chamber of Commerce runs its 64th Holiday Boat Parade this year, the night before Winterfest.'),
                   ('Since 2007', 'Christmas Near the Beach', 'The Authentic Love Movement has run its free festival at ArtsPark in Hollywood since 2007.'),
                   ('2026', 'This year', 'Winterfest&rsquo;s theme, Party In The U.S.A., marks America&rsquo;s 250th anniversary, and Pompano&rsquo;s boats follow the same theme.')],
            today=[('Winterfest Boat Parade', 'Fort Lauderdale to Pompano Beach, December 12.'), ('Winter Wonderland at Flamingo Gardens', 'Davie, nightly to December 30.'),
                   ('Symphony in Lights', 'Hallandale Beach, nightly to December 31.'), ('Holiday Fantasy of Lights', 'Coconut Creek, nightly to January 2.'),
                   ('Pompano Beach Holiday Boat Parade', 'December 11.')],
            kid='At Gulfstream Park, more than 250,000 lights flash in time to the music for ten minutes at the top of every hour. Count how many colors you see before the song ends.')
HIST_FAQ = [('When is the Winterfest Boat Parade in 2026?', 'Saturday, December 12, 2026. The boats leave the New River at Stranahan House at 6 pm and head north up the Intracoastal to Pompano Beach; Winterfest says they take about two and a half hours to pass any one spot. Seats in its viewing area are $40 for adults and $30 for kids.'),
            ('Which towns does this guide cover?', 'Fort Lauderdale, Wilton Manors, Pompano Beach, Deerfield Beach, Coconut Creek, Coral Springs, Tamarac, Plantation, Sunrise, Davie, Weston, Cooper City, Pembroke Pines, Miramar, Hollywood, Dania Beach and Hallandale Beach. Miami and West Palm Beach have their own guides.'),
            ('What is free at Christmas in Broward?', 'Symphony in Lights at Gulfstream Park, the Pompano Beach Holiday Boat Parade, the Christmas Near the Beach Festival in Hollywood, Downtown in December in Coral Springs and Winter Wonderland at the Plantation Historical Museum are free, by their hosts&rsquo; own pages.'),
            ('Where are the Christmas lights in Broward?', 'Flamingo Gardens in Davie (ticketed, nightly to December 30), the Holiday Fantasy of Lights drive-through at Tradewinds Park in Coconut Creek (to January 2), and the free hourly show at Gulfstream Park in Hallandale Beach (to December 31).')]
EXTRA_SQL = []
