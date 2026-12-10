from ev_wa_all import pick
from reg_wa_base import WA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('ns'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the North Sound is searched by town and event: Trail Lights at Cedar Springs in
# Lake Stevens (~1,800 impressions and 121 clicks at position 3.7 on its event page: that page keeps it, guideSkip), the Edmonds
# tree lighting (~700, past), the Marysville parade (~470, past), Light Up Monroe and the Snohomish tree lighting (past),
# Everett's railroad Santa express (~110) and "everett christmas events". "Everett" is the biggest town and the name searchers
# use, so it leads the title. The guide leads with Holiday Hooves at the Port of Everett; the weekend page with the Arlington
# Nativity Festival.
R = dict(WA, key='north-sound', lat=47.95, lng=-122.2, path=G.format('north-sound'), name='Everett and the North Sound',
         short='North Sound', say='Everett and the North Sound', **{'in': 'in Everett and the North Sound'},
         h1='Christmas Events in Everett and the North Sound for Kids, Families and Couples (2026)',
         seo_title='Everett and North Sound Christmas Events for Kids 2026',
         seo_desc='Christmas events in Everett and the North Sound: reindeer at the Port of Everett, indoor snow at Imagine Children&rsquo;s Museum and Arlington&rsquo;s Nativity Festival.',
         towns=['Everett', 'Edmonds', 'Lynnwood', 'Mukilteo', 'Snohomish', 'Lake Stevens', 'Monroe', 'Arlington', 'Marysville', 'Oak Harbor'],
         picks=['holiday-hooves-12-days-of-reindeer-at-port-of-everett-wa', 'a-winter-to-imagine-at-imagine-childrens-museum-everett-wa',
                'deck-the-boughs-at-evergreen-arboretum-and-gardens-everett-wa', 'arlington-nativity-festival-wa',
                'holiday-carousel-and-ferris-wheel-at-legion-park-arlington-wa', 'trail-lights-at-cedar-springs-lake-stevens-wa',
                'santa-at-christmas-at-the-farm-at-dairyland-snohomish-wa', 'olympic-ballet-theatres-the-nutcracker-at-everett-performing-arts-center-wa',
                'mukilteo-holiday-lights-wa', 'winterfest-at-north-cove-park-lake-stevens-wa', 'free-holiday-movies-at-the-edmonds-theater-wa',
                'christmas-at-cliffside-oak-harbor-wa'],
         nb=nb('north-sound'),
         faq_events=['holiday-hooves-12-days-of-reindeer-at-port-of-everett-wa', 'a-winter-to-imagine-at-imagine-childrens-museum-everett-wa',
                     'arlington-nativity-festival-wa', 'deck-the-boughs-at-evergreen-arboretum-and-gardens-everett-wa',
                     'santa-at-christmas-at-the-farm-at-dairyland-snohomish-wa', 'winterfest-at-north-cove-park-lake-stevens-wa'])

LEDE = ('North of Seattle, Christmas runs from the Everett waterfront to the farm towns up the valley. Live reindeer come to the Port of Everett for twelve days from December 13, '
        'snow falls indoors every afternoon at Imagine Children&rsquo;s Museum, and Evergreen Arboretum hangs its Wishing Trees for the whole month. '
        'Arlington has a free carousel and Ferris wheel and more than 500 nativity sets, Snohomish brings Santa to its shops and to the farm at Dairyland, and Lake Stevens drives you through its trail of lights. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'Indoor snow at 3:30 pm at <a href="/christmas-events/a-winter-to-imagine-at-imagine-childrens-museum-everett-wa">A Winter to Imagine</a>, with half price on Tuesdays and Wednesdays.'),
       ('With the grandparents and cousins', 'Free photos with real reindeer at <a href="/christmas-events/holiday-hooves-12-days-of-reindeer-at-port-of-everett-wa">Holiday Hooves</a> on the Port of Everett waterfront.'),
       ('Just the two of us', 'An evening at <a href="/christmas-events/olympic-ballet-theatres-the-nutcracker-at-everett-performing-arts-center-wa">Olympic Ballet Theatre&rsquo;s The Nutcracker</a> in Everett.')]
HOW_H = 'How we&rsquo;d plan a North Sound Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. The North Sound spreads from Edmonds and Lynnwood up to Arlington and across to Oak Harbor, so choose a town and use Weekend for Saturday and Sunday.',
       '<strong>Open an event</strong>. Tap a card for its times, prices, ages and map, our note for parents and a calendar button.',
       '<strong>Pair a free stop with a paid one.</strong> Most of the North Sound&rsquo;s Santa visits, gardens and festivals are free, so a museum or a show is the one ticket of the day.']
BIG_P = 'The twelve we would build a North Sound December around, from Edmonds to Oak Harbor. Each date matches the organizer&rsquo;s site; tap a card for prices and our note.'
FOUND_WHERE = 'in Everett, Edmonds, Lynnwood, Mukilteo, Snohomish, Lake Stevens, Monroe, Arlington, Marysville and Oak Harbor'
DAYS_H = 'Our perfect Christmas day in the North Sound, three ways'
DAYS_P = 'A Sunday, a Saturday and an evening: Everett with our kids, Arlington and Snohomish with the whole family, and an Everett night for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Indoor snow, then real reindeer', lede='Sunday, December 13, Everett.',
      stops=[('10 am', 'a-winter-to-imagine-at-imagine-childrens-museum-everett-wa', 'A Winter to Imagine at Imagine Children&rsquo;s Museum', 'Santa at the Lodge from 10 to 2; sock skating and foam snow blocks.'),
             ('Noon', 'holiday-hooves-12-days-of-reindeer-at-port-of-everett-wa', 'Holiday Hooves at the Port of Everett', 'Free; the reindeer are out noon to 3 pm on the first day.')],
      x=f'Rather a garden walk? <a href="#{cid("deck-the-boughs-at-evergreen-arboretum-and-gardens-everett-wa")}" data-card="">Deck the Boughs</a> at Evergreen Arboretum is free from dawn to dusk.'),
 dict(k='family', who='With the whole family', ti='Nativity sets, a carousel and Santa on the farm', lede='Saturday, December 12, Arlington and Snohomish.',
      stops=[('Noon', 'holiday-carousel-and-ferris-wheel-at-legion-park-arlington-wa', 'Holiday Carousel and Ferris Wheel', 'Free rides next to Legion Park, noon to 7 pm.'),
             ('Afternoon', 'arlington-nativity-festival-wa', 'Arlington Nativity Festival', 'Free; more than 500 nativity sets, noon to 9 pm.')],
      x=f'Closer to Snohomish? <a href="#{cid("santa-at-christmas-at-the-farm-at-dairyland-snohomish-wa")}" data-card="">Santa at Dairyland</a> takes free photos on your own phone, 11 am to 3 pm.'),
 dict(k='couple', who='Just the two of us', ti='The Nutcracker in Everett', lede='Saturday, December 12, at 7 pm. We&rsquo;d book the sitter early.',
      stops=[('Evening', '', 'Dinner in downtown Everett', 'Pick a place near the Everett Performing Arts Center on Wetmore Avenue.'),
             ('7 pm', 'olympic-ballet-theatres-the-nutcracker-at-everett-performing-arts-center-wa', 'Olympic Ballet Theatre&rsquo;s The Nutcracker', '$31 to $50.')],
      x=f'Missed that weekend? The same company dances <a href="#{cid("olympic-ballet-theatres-the-nutcracker-at-edmonds-center-for-the-arts-wa")}" data-card="">The Nutcracker in Edmonds</a> from December 18.'),
]
TR_H = 'Christmas train rides near the North Sound'
TR_P = 'The Christmas trains on our Washington list with seats left this year are south of Seattle, on the Mt. Rainier Scenic Railroad in Elbe and the Chehalis-Centralia Railroad.'
TRAINS = trains(['elbe', 'chehalis'], ['northbend'], 'Both a drive south of Seattle.')
BREAK_H = 'Things to do in the North Sound with kids December 26 to 30, 2026'
BREAK_P = 'The museum, the arboretum and the light shows stay open into the week after Christmas.'
BREAK = auto_break(E)
CALM_P = 'Arlington&rsquo;s carousel has a sensory friendly hour with no music on Sunday mornings, and the arboretum walk has no fixed schedule at all.'
CALM = auto_calm(E) or [('Quieter hours', [('holiday-carousel-and-ferris-wheel-at-legion-park-arlington-wa', 'Sundays 11 am to noon are sensory friendly, with no music.'),
                                           ('deck-the-boughs-at-evergreen-arboretum-and-gardens-everett-wa', 'come and go from dawn to dusk.')])]
NEAR = nb('north-sound')
HIST = dict(h='The story of Christmas in the North Sound',
            lede='The Arlington Nativity Festival is in its 15th year, and Lake Stevens holds its 9th WinterFest at North Cove Park.',
            steps=[('15 years', 'The Arlington Nativity Festival', 'More than 500 nativity sets from around the world, shown free for three days.'),
                   ('9 years', 'WinterFest in Lake Stevens', 'The city&rsquo;s free WinterFest at North Cove Park, rain or shine.'),
                   ('Wishing Trees', 'Deck the Boughs', 'Evergreen Arboretum invites visitors to add a wish to its trees, and this year adds trees decorated by local artists.'),
                   ('2026', 'This year', 'The Port of Everett brings live reindeer to its waterfront for twelve days, December 13 to 24.')],
            today=[('Holiday Hooves', 'reindeer at the Port of Everett, December 13 to 24.'), ('A Winter to Imagine', 'indoor snow at Imagine Children&rsquo;s Museum through December 31.'),
                   ('Arlington Nativity Festival', 'free, December 11 to 13.'), ('Santa at Dairyland', 'free photos outside Snohomish through December 20.'),
                   ('Deck the Boughs', 'free at Evergreen Arboretum all December.')],
            kid='At Imagine Children&rsquo;s Museum, Frosty leads a parade at 3 pm and snow starts falling indoors at 3:30.')
HIST_FAQ = [('When are the reindeer at the Port of Everett?', 'December 13 to 24, 2026, at Pacific Rim Plaza on the south side of Hotel Indigo: noon to 3 pm on December 13, 19, 20 and 24, and 1 to 4 pm on the weekdays between. The Port calls it free.'),
            ('Is the Arlington Nativity Festival free?', 'Yes. It runs December 11 (4 to 9 pm), 12 (noon to 9 pm) and 13 (4 to 9 pm), 2026, at the Arlington building of The Church of Jesus Christ of Latter-day Saints on 43rd Avenue NE.'),
            ('Which towns does this guide cover?', 'Everett, Edmonds, Lynnwood, Mill Creek, Mountlake Terrace, Mukilteo, Snohomish, Lake Stevens, Monroe, Marysville, Arlington, Oak Harbor and Bellingham. Seattle has its own guide.'),
            ('How much is A Winter to Imagine?', 'It comes with museum admission at Imagine Children&rsquo;s Museum: $22.50 general admission, children under 2 free, and half price on Tuesdays and Wednesdays.')]
EXTRA_SQL = []
