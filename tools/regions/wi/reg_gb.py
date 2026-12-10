from ev_wi_all import pick
from reg_wi_base import WI, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('gb'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): "polar express green bay" and its variants lead by far, and the ride page wins
# them (guideSkip). Then past parades (the Green Bay Holiday Parade, A Very Neenah Christmas, the Menasha Santa float),
# Timber Rattlers Holiday Lights (event page 710, 19 clicks), "fox valley mall santa" and the Nutcracker in the Castle.
# The guide leads with the Green Bay Botanical Garden&rsquo;s Garden of Lights, the weekend page with the Timber Rattlers lights.
R = dict(WI, key='green-bay', lat=44.27, lng=-88.30, path=G.format('green-bay'), name='Green Bay and the Fox Cities',
         short='Green Bay', say='Green Bay and the Fox Cities', **{'in': 'in Green Bay and the Fox Cities'},
         h1='Christmas Events in Green Bay, Appleton and the Fox Cities for Kids, Families and Couples (2026)',
         seo_title='Green Bay Christmas Events 2026: Appleton, Oshkosh, De Pere',
         seo_desc='Christmas in Green Bay and the Fox Cities: Garden of Lights, Timber Rattlers Holiday Lights, Nutcracker in the Castle in Oshkosh and free lights in De Pere.',
         towns=['Green Bay', 'Suamico', 'De Pere', 'Appleton', 'Neenah', 'Oshkosh', 'Two Rivers'],
         picks=['garden-of-lights-green-bay-wi', 'timber-rattlers-holiday-lights-appleton-wi', 'merry-and-bright-canopy-lights-suamico-wi',
                'de-pere-holiday-lights-display-at-voyageur-park-wi', 'nutcracker-in-the-castle-oshkosh-wi', 'victorian-christmas-evenings-at-hearthstone-appleton-wi',
                'children-only-shop-green-bay-wi', 'bruce-the-spruce-green-bay-wi', 'oshkosh-food-co-op-skyway-to-santa-wi',
                'cool-city-christmas-in-downtown-two-rivers-wi', 'kids-holiday-shopping-day-in-downtown-de-pere-wi', 'community-night-ice-skate-with-santa-oshkosh-wi'],
         nb=nb('green-bay'),
         faq_events=['garden-of-lights-green-bay-wi', 'timber-rattlers-holiday-lights-appleton-wi', 'merry-and-bright-canopy-lights-suamico-wi',
                     'de-pere-holiday-lights-display-at-voyageur-park-wi', 'nutcracker-in-the-castle-oshkosh-wi', 'children-only-shop-green-bay-wi'])

LEDE = ('Up the Fox River from Oshkosh to Green Bay, December is mostly about lights you walk through in the cold. '
        'The Green Bay Botanical Garden runs its Garden of Lights with wagon rides, the Timber Rattlers turn their Appleton ballpark into a light walk with s&rsquo;mores pits, and the NEW Zoo lights its canopy tour in Suamico. '
        'In the daytime the Neville Public Museum brings back the Prange&rsquo;s Children Only Shop and Bruce the Spruce, and the Paine in Oshkosh fills its rooms with the Nutcracker. We checked every listing with its host and left off what is over or sold out.')
WHO = [('With our kids', f'A Saturday at the Neville for the <a href="/christmas-events/children-only-shop-green-bay-wi">Children Only Shop</a>, then the <a href="/christmas-events/garden-of-lights-green-bay-wi">Garden of Lights</a> after dark.'),
       ('With the grandparents and cousins', 'An evening at <a href="/christmas-events/victorian-christmas-evenings-at-hearthstone-appleton-wi">Hearthstone</a> in Appleton, a Victorian house with carols on an 1875 square grand piano.'),
       ('Just the two of us', 'A candlelight tour of <a href="/christmas-events/nutcracker-in-the-castle-oshkosh-wi">Nutcracker in the Castle</a> at the Paine in Oshkosh.')]
HOW_H = 'How we&rsquo;d use this guide in Green Bay and the Fox Cities'
HOW = ['<strong><a href="#find">Pick a town</a></strong>. Green Bay, De Pere and Suamico sit at the top of the bay; Appleton and Neenah are about 30 minutes south, Oshkosh 20 minutes past them, and Two Rivers is over on the lakeshore.',
       '<strong>Tap any card</strong> for hours, prices, ages and a map, with our tip and a calendar button.',
       '<strong>Most of the lights are not nightly.</strong> The Garden of Lights, the NEW Zoo canopy and the De Pere drive-thru each keep their own nights, so check the dates on the card before you drive.']
BIG_P = 'Our twelve for a December up the Fox River, from the botanical garden&rsquo;s lights to the Prange&rsquo;s shop at the Neville. Each date is the host&rsquo;s own; tap a card for prices and our note.'
FOUND_WHERE = 'in Green Bay, Suamico, De Pere, Appleton, Neenah, Oshkosh and Two Rivers'
DAYS_H = 'Our Christmas Saturday in Green Bay and the Fox Cities, three ways'
DAYS_P = 'A museum and lights day in Green Bay with our kids, a family loop through Oshkosh and Appleton, and a quiet evening for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='The Prange&rsquo;s shop and the garden lights', lede='Saturday, December 12, Green Bay and De Pere.',
      stops=[('11 am', 'kids-holiday-shopping-day-in-downtown-de-pere-wi', 'Kids&rsquo; Holiday Shopping Day in De Pere', 'Free; kids shop for the family on their own budget, 11 am to 2 pm.'),
             ('Noon', 'children-only-shop-green-bay-wi', 'Children Only Shop at the Neville', 'Gifts are $4 each; ages 4 to 12, noon to 3 pm.'),
             ('4:30 pm', 'garden-of-lights-green-bay-wi', 'Garden of Lights', 'Walking tickets are $17 for adults and $10 for ages 3 to 12.')],
      x=f'Rather a free light show? The <a href="#{cid("de-pere-holiday-lights-display-at-voyageur-park-wi")}" data-card="">De Pere drive-thru at Voyageur Park</a> is on that night from 5.'),
 dict(k='family', who='With the whole family', ti='The Paine, the co-op elevator and the ballpark', lede='Saturday, December 12, Oshkosh and Appleton.',
      stops=[('10 am', 'nutcracker-in-the-castle-oshkosh-wi', 'Nutcracker in the Castle', 'Self-guided tours from 10 am; $18 adults, $13 ages 5 to 17.'),
             ('Noon', 'oshkosh-food-co-op-skyway-to-santa-wi', 'Skyway to Santa', 'Free; ride the NOELevator to Santa, 11 am to 3:45 pm.'),
             ('5 pm', 'timber-rattlers-holiday-lights-appleton-wi', 'Timber Rattlers Holiday Lights', 'Walk the ballpark at your own pace; fire pits for s&rsquo;mores.')],
      x=f'On the lakeshore instead? <a href="#{cid("cool-city-christmas-in-downtown-two-rivers-wi")}" data-card="">Cool City Christmas</a> fills downtown Two Rivers that day, 10 am to 2 pm, free.'),
 dict(k='couple', who='Just the two of us', ti='A Victorian house by lamplight', lede='Friday, December 18, Appleton.',
      stops=[('6 pm', 'victorian-christmas-evenings-at-hearthstone-appleton-wi', 'Victorian Christmas Evening at Hearthstone', 'An open house with carols on the 1875 piano; adults $17.')],
      x=f'Another night: the <a href="#{cid("merry-and-bright-canopy-lights-suamico-wi")}" data-card="">Merry and Bright Canopy Lights</a> at the NEW Zoo run 4 to 8 pm on December 18 and 19.'),
]
TR_H = 'Christmas train rides in Green Bay'
TR_P = 'The Polar Express runs at the National Railroad Museum in Ashwaubenon, next to Green Bay; our ride page has its dates (2026 tickets were sold out when we checked on December 9).'
TRAINS = trains('Christmas trains from Green Bay', [TRAIN_ROWS['green-bay'], TRAIN_ROWS['north-freedom'], TRAIN_ROWS['east-troy']],
                'The Polar Express at the National Railroad Museum, plus the Santa trains near Baraboo and in East Troy.')
BREAK_H = 'Things to do in Green Bay and the Fox Cities with kids December 26 to 30, 2026'
BREAK_P = 'The Timber Rattlers lights run to January 2, the NEW Zoo canopy lights are on December 26 to 29, and the Paine&rsquo;s Nutcracker stays up to January 4.'
BREAK = auto_break(E)
CALM_P = 'The Brown County Central Library&rsquo;s gingerbread morning and the cocoa bingo in De Pere are small rooms with a set number of spots.'
CALM = auto_calm(E)
NEAR = nb('green-bay')
HIST = dict(h='Green Bay&rsquo;s Christmas, from Prange&rsquo;s to the ballpark',
            lede='Some of the region&rsquo;s best-loved December stops come straight out of an old Green Bay department store.',
            steps=[('Prange&rsquo;s', 'Bruce the Spruce', 'The tree once stood in the Prange&rsquo;s department store in Green Bay; the Neville Public Museum now holds the first Bruce.'),
                   ('The Neville', 'The Children Only Shop', 'A replica of the Prange&rsquo;s holiday shop where kids 4 to 12 pick presents for $4 each.'),
                   ('1875', 'Hearthstone&rsquo;s piano', 'Appleton&rsquo;s Hearthstone plays carols on its 1875 Kranich and Bach square grand piano on Victorian Christmas evenings.'),
                   ('2026', 'This year', 'The Paine Art Center&rsquo;s Nutcracker in the Castle runs November 20 to January 4.')],
            today=[('Garden of Lights', 'Green Bay Botanical Garden, select nights.'), ('Timber Rattlers Holiday Lights', 'Appleton, to January 2.'),
                   ('Children Only Shop', 'Neville Public Museum, December 12, 15 and 19.'), ('Nutcracker in the Castle', 'Oshkosh, to January 4.'),
                   ('De Pere Holiday Lights', 'Voyageur Park, select nights to December 26.')],
            kid='Bruce the Spruce is a Christmas tree who, the story goes, lives alongside Santa at the North Pole; kids can meet him at the Neville.')
HIST_FAQ = [('How much is the Garden of Lights in Green Bay?', 'Walking tickets are $17 for adults and $10 for ages 3 to 12; under 3 are free. Horse drawn wagon rides are a separate ticket.'),
            ('When are the Timber Rattlers Holiday Lights?', 'November 13, 2026 to January 2, 2027, 5 to 8:30 pm on open nights. Admission is $12 Sunday to Thursday and $13 Friday and Saturday, with free parking.'),
            ('Which towns does this guide cover?', 'Green Bay, Suamico, Howard, De Pere, Appleton, Neenah, Menasha, Oshkosh, Manitowoc and Two Rivers.'),
            ('What is free at Christmas in Green Bay and the Fox Cities?', 'The De Pere Holiday Lights at Voyageur Park, the Kids&rsquo; Holiday Shopping Day in De Pere, Skyway to Santa in Oshkosh, Skate with Santa at the 20th Avenue YMCA and Cool City Christmas in Two Rivers.')]
EXTRA_SQL = []
