from ev_or_all import pick
from reg_or_base import OR, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('bh'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the west side is searched by tree lightings and parades that are over
# ("beaverton tree lighting 2026" 181, "hillsboro holly days 2026" 284, "tigard tree lighting", "forest grove christmas
# parade"), the Hillsboro drone show and Orenco Station skating (both on the Portland city guide, whose cards stay there)
# and Washington Square's Santa (its event page at position 6.5 with clicks). The guide leads with A Christmas Story at
# Theatre in the Grove; the weekend page with the Winter Wonderland at Jackson Bottom.
R = dict(OR, key='beaverton-hillsboro', lat=45.49, lng=-122.84, path=G.format('beaverton-hillsboro'), name='Beaverton and Hillsboro',
         short='Beaverton', say='Beaverton and Hillsboro', **{'in': 'in Beaverton and Hillsboro'},
         h1='Christmas Events in Beaverton, Hillsboro and Tigard for Kids, Families and Couples (2026)',
         seo_title='Beaverton Christmas Events 2026 for Kids and Families',
         seo_desc='Christmas events in Beaverton, Hillsboro and Tigard: A Christmas Story in Forest Grove, Jackson Bottom&rsquo;s Winter Wonderland and Santa at Frog Pond Farm.',
         towns=['Beaverton', 'Hillsboro', 'Tigard', 'Forest Grove', 'Tualatin', 'Sherwood', 'Wilsonville'],
         picks=['a-christmas-story-the-musical-at-theatre-in-the-grove-forest-grove-or', 'winter-wonderland-at-jackson-bottom-wetlands-preserve-hillsboro-or',
                'santa-and-mrs-claus-at-frog-pond-farm-wilsonville-or', 'holiday-marquee-and-entertainment-at-bridgeport-village-tigard-or',
                'santas-christmas-cottage-front-porch-experience-sherwood-or', 'snow-much-fun-at-winter-village-hillsboro-or',
                'an-old-fashioned-christmas-at-tualatin-historical-society-or', 'tigard-holiday-lights-walk-on-avon-street-or',
                'breakfast-with-santa-at-villa-sport-beaverton-or', 'pacific-university-holiday-concert-forest-grove-or',
                'la-posada-navidena-at-tualatin-public-library-or', 'snowman-scavenger-hunt-at-cook-family-park-tigard-or'],
         nb=nb('beaverton-hillsboro'),
         faq_events=['a-christmas-story-the-musical-at-theatre-in-the-grove-forest-grove-or', 'winter-wonderland-at-jackson-bottom-wetlands-preserve-hillsboro-or',
                     'santa-and-mrs-claus-at-frog-pond-farm-wilsonville-or', 'santas-christmas-cottage-front-porch-experience-sherwood-or',
                     'snow-much-fun-at-winter-village-hillsboro-or', 'tigard-holiday-lights-walk-on-avon-street-or'])

LEDE = ('West of Portland, Christmas is a string of small, close-together outings. Theatre in the Grove stages A Christmas Story: The Musical in Forest Grove through December 20, '
        'Jackson Bottom Wetlands in Hillsboro holds a Winter Wonderland on December 12, and Santa and Mrs. Claus come to Frog Pond Farm in Wilsonville on seven days through December 19. '
        'Bridgeport Village in Tigard has music and a Santa set, and a Sherwood family opens Santa&rsquo;s Christmas Cottage front porch most days to December 23. '
        'We took every date from the host&rsquo;s page and left off what has passed.')
WHO = [('With our kids', 'Santa and Mrs. Claus at <a href="/christmas-events/santa-and-mrs-claus-at-frog-pond-farm-wilsonville-or">Frog Pond Farm</a> in Wilsonville, free to get in.'),
       ('With the grandparents and cousins', 'A morning at the <a href="/christmas-events/winter-wonderland-at-jackson-bottom-wetlands-preserve-hillsboro-or">Jackson Bottom Winter Wonderland</a>, $5 a person.'),
       ('Just the two of us', '<a href="/christmas-events/a-christmas-story-the-musical-at-theatre-in-the-grove-forest-grove-or">A Christmas Story: The Musical</a> at Theatre in the Grove, then dinner on Pacific Avenue.')]
HOW_H = 'How we&rsquo;d plan a west-side Christmas with this guide'
HOW = ['<strong><a href="#find">Start with the town filter</a></strong>. Beaverton and Tigard are 15 minutes apart; Hillsboro and Forest Grove sit farther west on the 26 and Highway 8, and Tualatin, Sherwood and Wilsonville are down the 5.',
       '<strong>Open a card</strong> for the times, the price, the ages, a map, a calendar button and one line of advice from us.',
       '<strong>Register for the library events.</strong> The gingerbread hour in Beaverton asks for registration; check each library card for the sign-up.']
BIG_P = 'The twelve we would build a west-side December around, from Forest Grove to Wilsonville. Every date is from the host; open a card for the price and our note.'
FOUND_WHERE = 'in Beaverton, Hillsboro, Tigard, Forest Grove, Tualatin, Sherwood and Wilsonville'
DAYS_H = 'Our perfect west-side Christmas day, three ways'
DAYS_P = 'Two Saturdays and a show night: Wilsonville and Tigard with our kids, Hillsboro with the whole family, and Forest Grove for the two of us. Linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa at the farm, then a lights walk', lede='Saturday, December 12, Wilsonville and Tigard.',
      stops=[('9 am', 'santa-and-mrs-claus-at-frog-pond-farm-wilsonville-or', 'Santa and Mrs. Claus at Frog Pond Farm', 'Free admission.'),
             ('6:30 pm', 'tigard-holiday-lights-walk-on-avon-street-or', 'Tigard Holiday Lights Walk on Avon Street', 'Start at Primo Espresso, 6:30 to 8:30 pm.')],
      x=f'Rather Beaverton? <a href="#{cid("breakfast-with-santa-at-villa-sport-beaverton-or")}" data-card="">Breakfast with Santa at Villa Sport</a> is that morning from 8:30.'),
 dict(k='family', who='With the whole family', ti='Wetlands, then the Tualatin museum', lede='Saturday, December 12, Hillsboro and Tualatin.',
      stops=[('11 am', 'winter-wonderland-at-jackson-bottom-wetlands-preserve-hillsboro-or', 'Winter Wonderland at Jackson Bottom', '$5 a person, 11 am to 4 pm.'),
             ('2 pm', 'an-old-fashioned-christmas-at-tualatin-historical-society-or', 'An Old Fashioned Christmas', 'At the Tualatin Historical Society, noon to 4 pm.')],
      x=f'A week later? <a href="#{cid("snow-much-fun-at-winter-village-hillsboro-or")}" data-card="">Snow Much Fun at Winter Village</a> in Hillsboro is free on December 19.'),
 dict(k='couple', who='Just the two of us', ti='A musical in Forest Grove', lede='Any show night through December 20. We&rsquo;d book the sitter early.',
      stops=[('Evening', 'a-christmas-story-the-musical-at-theatre-in-the-grove-forest-grove-or', 'A Christmas Story: The Musical', 'Theatre in the Grove; adults $22.'),
             ('Later', 'pacific-university-holiday-concert-forest-grove-or', 'Pacific University Holiday Concert', 'Saturday, December 12, 7:30 pm.')],
      x=f'Closer to Tigard? The <a href="#{cid("holiday-marquee-and-entertainment-at-bridgeport-village-tigard-or")}" data-card="">Bridgeport Village holiday entertainment</a> runs Fridays to Sundays.'),
]
TR_H = 'Christmas train rides near Beaverton'
TR_P = 'The Holiday Express steams along the Willamette from the Oregon Rail Heritage Center in Portland, about 20 minutes east. The Santa trains in Lebanon are about an hour and a half south.'
TRAINS = trains([TRAIN_ROWS['holiday'], TRAIN_ROWS['lebanon'], TRAIN_ROWS['garibaldi']], 'Portland&rsquo;s steam trains, Lebanon&rsquo;s Santa trains and the coast train at Garibaldi.', 'Santa trains near the west side')
BREAK_H = 'Things to do in Beaverton and Hillsboro with kids December 26 to 30, 2026'
BREAK_P = 'Most of the west side&rsquo;s events finish before Christmas. The snowman hunt in Tigard runs to December 31.'
BREAK = auto_break(E)
CALM_P = 'Library hours here are small and short: a holiday storytime in Beaverton, storytimes at Barnes &amp; Noble in Tigard and a kids&rsquo; dance party.'
CALM = auto_calm(E)
NEAR = nb('beaverton-hillsboro')
HIST = dict(h='The story of Christmas on the west side',
            lede='Washington County&rsquo;s Christmas lives in its farms, its wetlands and its small downtowns.',
            steps=[('Farms', 'Frog Pond Farm and David Hill Farm', 'Santa and Mrs. Claus visit farms in Wilsonville and Forest Grove.'),
                   ('Stage', 'Theatre in the Grove', 'Forest Grove&rsquo;s community theater stages a Christmas musical each December.'),
                   ('Wetlands', 'Jackson Bottom', 'Hillsboro&rsquo;s wetlands preserve holds a Winter Wonderland for a Saturday.'),
                   ('2026', 'This year', 'Tualatin&rsquo;s library holds La Posada Navide&ntilde;a on December 18.')],
            today=[('A Christmas Story: The Musical', 'Forest Grove, through December 20.'), ('Winter Wonderland at Jackson Bottom', 'Hillsboro, December 12.'),
                   ('Santa at Frog Pond Farm', 'Wilsonville, seven days to December 19.'), ('Santa&rsquo;s Christmas Cottage', 'Sherwood, to December 23.'),
                   ('Snow Much Fun at Winter Village', 'Hillsboro, December 19.')],
            kid='In Wilsonville, kids can write a letter at the Letters to Winter Wonderland station on weekdays through December 17, and Winter Wonderland writes back.')
HIST_FAQ = [('When is A Christmas Story: The Musical in Forest Grove?', 'Theatre in the Grove runs it on set dates through Sunday, December 20, 2026. Adult tickets are $22; the dates are on its card.'),
            ('Is Santa at Frog Pond Farm free?', 'The host lists free admission. Santa and Mrs. Claus are there on set days through Saturday, December 19.'),
            ('Which towns does this guide cover?', 'Beaverton, Hillsboro, Tigard, Forest Grove, Tualatin, Sherwood and Wilsonville. Portland and its east-side suburbs have their own city guide.'),
            ('What is free at Christmas in Beaverton and Hillsboro?', 'Santa at Frog Pond Farm, Santa&rsquo;s Christmas Cottage in Sherwood and Snow Much Fun at Winter Village in Hillsboro are free.')]
EXTRA_SQL = []
