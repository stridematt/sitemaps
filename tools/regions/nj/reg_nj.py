from ev_nj_all import A, pick
from reg_nj_base import NJ, G, GUIDES, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
# The state guide: Central Jersey (Bridgewater, Warren, North Plainfield, New Brunswick, Edison, Woodbridge, Princeton) as its own
# cards, plus the biggest events of the three region guides (the same cards, the same checks).
REUSE = ['holiday-lights-at-turtle-back-zoo-west-orange-nj', 'christmas-festival-at-the-morristown-green-nj', 'holiday-pajama-party-jersey-city-nj',
         'bergen-countys-winter-wonderland-at-van-saun-county-park-paramus-nj', 'holiday-light-show-on-the-lake-at-historic-smithville-nj',
         'christmas-fantasy-with-lights-at-storybook-land-egg-harbor-township-nj', 'vintner-wonderland-at-renault-winery-egg-harbor-city-nj',
         'christmas-underwater-at-adventure-aquarium-camden-nj', 'north-pole-at-harbaugh-village-mullica-hill-nj', 'didonatos-magical-holiday-express-hammonton-nj']
E = pick('new-jersey') + [e for s in REUSE for e in A if e['slug'] == s]
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): statewide searches are Christmas trains ("polar express nj", Whippany, Phillipsburg,
# Flemington: the train guide and ride pages win them), the Turtle Back Zoo lights (the North Jersey guide's lead) and the past
# Princeton tree lighting (1,125). "a christmas carol princeton" reached McCarter's event page (225, position 6.9, 1 click). The
# state guide leads with McCarter Theatre's A Christmas Carol, which only it carries; the weekend page with the Barron Arts
# Center model train show in Woodbridge. Every region guide's lead stays out of its description (guideSkip).
NAV = dict(G=G, state='New Jersey',
           regions=[('north-jersey', 'Newark, Jersey City and North Jersey', 'Newark, Jersey City, Hoboken, Elizabeth, Rahway, West Orange, Paramus, Bergenfield and Morristown', []),
                    ('jersey-shore', 'Atlantic City and the Jersey Shore', 'Atlantic City, Smithville, Manahawkin, Toms River, Freehold, Red Bank and Long Branch', []),
                    ('south-jersey', 'Cherry Hill and South Jersey', 'Camden, Cherry Hill, Collingswood, Voorhees, Sewell, Pitman, Mullica Hill and Hammonton', [])],
           here=['Bridgewater', 'New Brunswick', 'North Plainfield', 'Princeton', 'Warren Township', 'Woodbridge'],
           here_name='Central Jersey',
           weekend='/new-jersey-events/best-christmas-activities/this-weekend',
           intro='Rally splits New Jersey into three region guides and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(NJ, key='new-jersey', lat=40.30, lng=-74.50, path=STATE, name='New Jersey',
         short='New Jersey', say='New Jersey', around='across New Jersey', area='New Jersey', state=True, nav=NAV, **{'in': 'in New Jersey'},
         h1='Christmas Events in New Jersey for Kids, Families and Couples (2026)',  # the Worker reads the place from "Christmas Events in <place>" and adds the whole-state count
         seo_title='New Jersey Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across New Jersey: A Christmas Carol at McCarter in Princeton, a model train show in Woodbridge and the best of every NJ region.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in '
                     + ', '.join(f'<a href="{G.format(k)}">{n}</a>' for k, n in GUIDES[:-1]) + f' and <a href="{G.format(GUIDES[-1][0])}">{GUIDES[-1][1]}</a>.</p>'),
         towns=['Princeton', 'New Brunswick', 'Bridgewater', 'Warren Township', 'North Plainfield', 'Woodbridge', 'West Orange', 'Morristown', 'Jersey City', 'Paramus', 'Smithville', 'Egg Harbor Township', 'Camden', 'Mullica Hill', 'Hammonton'],
         picks=['a-christmas-carol-princeton-nj', 'the-nutcracker-at-state-theatre-new-jersey-new-brunswick-nj', 'bac-holiday-model-train-show-woodbridge-nj',
                'santa-the-commons-at-bridgewater-commons-nj', 'winter-wonders-at-nicholas-music-center-new-brunswick-nj',
                'holiday-lights-at-turtle-back-zoo-west-orange-nj', 'christmas-festival-at-the-morristown-green-nj', 'holiday-pajama-party-jersey-city-nj',
                'holiday-light-show-on-the-lake-at-historic-smithville-nj', 'christmas-fantasy-with-lights-at-storybook-land-egg-harbor-township-nj',
                'christmas-underwater-at-adventure-aquarium-camden-nj', 'north-pole-at-harbaugh-village-mullica-hill-nj'],
         nb=[(G.format(k), n) for k, n in GUIDES],
         faq_events=['a-christmas-carol-princeton-nj', 'the-nutcracker-at-state-theatre-new-jersey-new-brunswick-nj', 'bac-holiday-model-train-show-woodbridge-nj',
                     'santa-the-commons-at-bridgewater-commons-nj', 'winter-wonders-at-nicholas-music-center-new-brunswick-nj', 'holidays-around-the-world-at-new-brunswick-free-public-library-nj'])

LEDE = ('New Jersey&rsquo;s Christmas fits a lot into a small state. In Princeton, McCarter Theatre stages A Christmas Carol through December 27; New Brunswick has the American Repertory Ballet Nutcracker with a live orchestra at State Theatre New Jersey; '
        'and the Barron Arts Center in Woodbridge fills a gallery with a model train layout, free, through December 30. '
        'The biggest events from our region guides are here too, from the Turtle Back Zoo lights in West Orange to the lake at Smithville and Christmas Underwater in Camden. '
        'Each date comes from the people who run the event, and what has passed is off the page.')
WHO = [('With our kids', 'A weekday afternoon at the <a href="/christmas-events/bac-holiday-model-train-show-woodbridge-nj">BAC Holiday Model Train Show</a> in Woodbridge; admission is free.'),
       ('With the grandparents and cousins', '<a href="/christmas-events/a-christmas-carol-princeton-nj">A Christmas Carol at McCarter Theatre</a>; every child needs a ticket of their own.'),
       ('Just the two of us', '<a href="/christmas-events/the-nutcracker-at-state-theatre-new-jersey-new-brunswick-nj">The Nutcracker at State Theatre New Jersey</a>, with the live orchestra and choir.')]
HOW_H = 'How we&rsquo;d plan a New Jersey Christmas with this guide'
HOW = ['<strong><a href="#find">Choose a town in the filters</a></strong>. This page carries Central Jersey in full, from Princeton up to Woodbridge; the region guides carry the north, the shore and the south.',
       '<strong>Open any card</strong> for hours, prices, ages, a map, our note for parents and a calendar link.',
       '<strong>Check the ages before you book a show.</strong> McCarter recommends A Christmas Carol for 5 and up, and State Theatre lists its Nutcracker for 12 and up.']
BIG_P = 'The twelve we would build a New Jersey December around, from Princeton to the shore and back up to West Orange. Each date matches its organizer; tap a card for prices and our note.'
FOUND_WHERE = 'in Princeton, New Brunswick, Bridgewater, Warren and Woodbridge and the biggest events of our region guides'
DAYS_H = 'Our perfect Christmas day in New Jersey, three ways'
DAYS_P = 'Two Saturdays and a Friday night in Central Jersey: Santa and a library afternoon with our kids, a Nutcracker with the whole family, and a chamber concert for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa at the mall, then holidays around the world', lede='Saturday, December 12, Bridgewater and New Brunswick.',
      stops=[('Morning', 'santa-the-commons-at-bridgewater-commons-nj', 'Santa @ The Commons', 'Center Court, Lower Level; reserve a photo time online.'),
             ('2 pm', 'holidays-around-the-world-at-new-brunswick-free-public-library-nj', 'Holidays Around the World', 'New Brunswick Free Public Library, grades K to 6, 2 to 4 pm.')],
      x=f'Little train fans? The <a href="#{cid("bac-holiday-model-train-show-woodbridge-nj")}" data-card="">BAC Holiday Model Train Show</a> in Woodbridge is open on weekends from 2 to 4 pm.'),
 dict(k='family', who='With the whole family', ti='The Nutcracker with a live orchestra', lede='Saturday, December 19, New Brunswick.',
      stops=[('2 pm', 'the-nutcracker-at-state-theatre-new-jersey-new-brunswick-nj', 'The Nutcracker at State Theatre New Jersey', 'From $40 with fees; listed for ages 12 and up.'),
             ('Later', '', 'Dinner on George Street', 'Downtown New Brunswick has restaurants within walking distance of the theatre.')],
      x=f'Younger children? <a href="#{cid("a-christmas-carol-princeton-nj")}" data-card="">A Christmas Carol at McCarter</a> in Princeton is recommended for 5 and up.'),
 dict(k='couple', who='Just the two of us', ti='A chamber orchestra Christmas', lede='Friday, December 11, New Brunswick.',
      stops=[('7:30 pm', 'winter-wonders-at-nicholas-music-center-new-brunswick-nj', 'Winter Wonders at Nicholas Music Center', 'The New Brunswick Chamber Orchestra, with choirs.'),
             ('Later', '', 'A late dinner downtown', 'New Brunswick&rsquo;s restaurants are a short drive from the music center.')],
      x=f'A different night? <a href="#{cid("a-christmas-carol-princeton-nj")}" data-card="">A Christmas Carol at McCarter Theatre</a> runs to December 27; show times are with its box office.'),
]
TR_H = 'Christmas train rides in New Jersey'
TR_P = 'New Jersey has Santa trains in Flemington, Phillipsburg, Whippany, Wayne, Allaire State Park, Woodstown and on the Cape May Seashore Lines. Each ride page has its dates and prices.'
TRAINS = trains([TRAIN_ROWS['flemington'], TRAIN_ROWS['phillipsburg'], TRAIN_ROWS['whippany'], TRAIN_ROWS['pinecreek'], TRAIN_ROWS['woodstown']], 'Flemington, Phillipsburg, Whippany, Allaire and Woodstown.')
BREAK_H = 'Things to do in New Jersey with kids December 26 to 30, 2026'
BREAK_P = 'The Woodbridge train show runs to December 30, McCarter&rsquo;s A Christmas Carol to December 27, and the zoo and Smithville lights into the new year.'
BREAK = auto_break(E)
CALM_P = 'Some events are small and short: library craft mornings in Warren and North Plainfield and the Grinch watch party on December 23.'
CALM = auto_calm(E)
NEAR = [(G.format(k), n) for k, n in GUIDES]
HIST = dict(h='The story of Christmas in New Jersey',
            lede='New Jersey&rsquo;s Christmas mixes old theaters, county parks and shore villages within a couple of hours&rsquo; drive.',
            steps=[('Stage', 'McCarter Theatre', 'Princeton&rsquo;s theater stages A Christmas Carol each December, with Cameron Knight as Scrooge this year.'),
                   ('Ballet', 'State Theatre New Jersey', 'American Repertory Ballet&rsquo;s Nutcracker has been a New Brunswick tradition for more than 60 years.'),
                   ('Trains', 'Barron Arts Center', 'Woodbridge&rsquo;s model train show is in its 36th year at the arts center.'),
                   ('2026', 'This year', 'The Turtle Back Zoo lights in West Orange stay on nightly to December 31.')],
            today=[('A Christmas Carol at McCarter', 'Princeton, to December 27.'), ('The Nutcracker at State Theatre', 'New Brunswick, December 17 to 20.'),
                   ('BAC Holiday Model Train Show', 'Woodbridge, free, to December 30.'), ('Holiday Lights at Turtle Back Zoo', 'West Orange, to December 31.'),
                   ('Smithville light show', 'nightly to January 6.')],
            kid='At the Barron Arts Center in Woodbridge, the model train layout is built by one man, Mike Gelesky, and it has been set up there for 36 years.')
HIST_FAQ = [('When is A Christmas Carol at McCarter Theatre in 2026?', 'December 8 to December 27, 2026, in Princeton. McCarter recommends it for ages 5 and up, and every person, children included, needs a ticket.'),
            ('Is the Woodbridge model train show free?', 'Yes. The Barron Arts Center lists free admission, with donations welcome, through December 30, 2026 (closed December 24 and 25): weekdays 11 am to 4 pm, weekends 2 to 4 pm.'),
            ('Which parts of New Jersey does this guide cover?', 'Central Jersey in full (Princeton, New Brunswick, Edison, Woodbridge, Bridgewater, Warren and North Plainfield) and the biggest events of the North Jersey, Jersey Shore and South Jersey guides.'),
            ('Where are the Christmas trains in New Jersey?', 'Flemington, Phillipsburg, Whippany, Wayne, Allaire State Park in Wall Township, Woodstown and the Cape May Seashore Lines. Our New Jersey train guide has every ride.')]
EXTRA_SQL = []
