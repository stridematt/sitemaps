from ev_wi_all import pick_state
from reg_wi_base import WI, G, NAMES, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
# The Wisconsin state guide (pass 2, Dec 10 2026; docs/wisconsin-regions.md): its own towns are every town page pass 1 left
# (Eau Claire with Chippewa Falls, Menomonie, Altoona and Elk Mound; Hudson and Hammond; La Crosse and Onalaska; Baraboo,
# North Freedom and the Dells; Kenosha and Racine; Watertown and Beaver Dam), plus the lead events of the Madison, Green Bay
# and Janesville guides (the same cards, the same checks). The Milwaukee city guide keeps its own cards; the weekend pool
# counts them.
E = pick_state()
cid = cid_for(E)
STATE_GUIDE = '/wisconsin-events/best-christmas-activities'
MKE, MAD, GB, JV = (G.format(k) for k in ('milwaukee', 'madison', 'green-bay', 'janesville'))

# Search Console (GW, 28 days to Dec 10 2026): statewide searches are Christmas trains ("christmas train wisconsin" 543 and its
# variants, about 1,200 together), which belong to the Wisconsin train guide (10,883 impressions) and the ride pages; the
# North Freedom train has its own ride page and museum page. Town pages: Watertown 1,006, Kenosha 646 (25 clicks), Racine 595,
# Beaver Dam 556, Eau Claire 492, La Crosse 316, Hudson 108; /christmas-events/wisconsin 285 (17 clicks). The place queries
# are parades that are over (Chippewa Falls 195, Altoona 153, Watertown 121, Hammond 114, Eau Claire 84, Beaver Dam 51), so
# no parade word. Event pages that already win with clicks keep their queries (guideSkip): Christmas Village in Irvine Park
# (955 impressions, 7 clicks, position 8.0), Photos with Santa at Oakwood Mall (246, 11 clicks, 5.5), the Carnival of Lights
# in Caledonia (1,628, 13 clicks, 7.7; a Milwaukee card), and the leads of the other Wisconsin guides. The guide leads with the
# Tree of Light in Wisconsin Dells (its event page sits at 9.8 with 2 clicks), the weekend page with the Schoolhouse
# Christmas Trolley in Eau Claire (no page of ours ranks for it).
NAV = dict(G=G, state='Wisconsin',
           regions=[('milwaukee', 'Milwaukee', 'Milwaukee, Wauwatosa, West Allis, Brookfield, Menomonee Falls, Waukesha, Oconomowoc, Cedarburg and West Bend', []),
                    ('madison', 'Madison and Dane County', 'Madison, Middleton, Fitchburg, Verona, Waunakee, Sun Prairie, Stoughton, Mount Horeb and New Glarus', []),
                    ('green-bay', 'Green Bay and the Fox Cities', 'Green Bay, De Pere, Appleton, Neenah, Oshkosh and Manitowoc', []),
                    ('janesville', 'Janesville, Beloit and Lake Geneva', 'Janesville, Beloit, Edgerton, Milton, Whitewater, Lake Geneva and East Troy', [])],
           here=['Eau Claire', 'Chippewa Falls', 'Menomonie', 'Hudson', 'Onalaska', 'Baraboo', 'Wisconsin Dells', 'Kenosha', 'Watertown'],
           here_name='Eau Claire, the Dells, Kenosha and the rest of Wisconsin',
           weekend=STATE_GUIDE + '/this-weekend',
           intro='Rally splits Wisconsin into the Milwaukee city guide, three region guides and this page. Pick your part of the state: each guide has every event we checked there, suburbs included.',
           foot='')
R = dict(WI, key='wisconsin', lat=44.5, lng=-89.6, path=STATE_GUIDE, name='Wisconsin',
         short='Wisconsin', say='Wisconsin', around='across Wisconsin', area='Wisconsin', state=True, nav=NAV, **{'in': 'in Wisconsin'},
         h1='Christmas Events in Wisconsin for Kids, Families and Couples (2026): Eau Claire, the Dells, Kenosha and Every Region',
         seo_title='Wisconsin Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Wisconsin: the Tree of Light in the Dells, the Schoolhouse Christmas Trolley in Eau Claire, Santa in Baraboo and every region.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + MKE + '">Milwaukee</a> and its suburbs, '
                     '<a href="' + MAD + '">Madison and Dane County</a>, <a href="' + GB + '">Green Bay and the Fox Cities</a> and '
                     '<a href="' + JV + '">Janesville, Beloit and Lake Geneva</a>.</p>'),
         towns=['Eau Claire', 'Chippewa Falls', 'Menomonie', 'Elk Mound', 'Hudson', 'Onalaska', 'Baraboo', 'North Freedom', 'Wisconsin Dells', 'Kenosha', 'Watertown',
                'Madison', 'Blue Mounds', 'Green Bay', 'Appleton', 'Oshkosh', 'Janesville', 'Beloit'],
         picks=['tree-of-light-in-downtown-wisconsin-dells-wi', 'schoolhouse-christmas-trolley-express-eau-claire-wi', 'christmas-village-in-irvine-park-chippewa-falls-wi',
                'saturdays-with-santa-and-free-wagon-rides-in-downtown-baraboo-wi', 'wakanda-wonderland-at-the-russell-j-rassbach-heritage-museum-menomonie-wi',
                'history-for-the-holiday-self-guided-christmas-tours-at-the-octagon-watertown-wi', 'rudolph-the-red-nosed-reindeer-the-musical-eau-claire-childrens-theatre-wi',
                'seasonal-train-exhibit-at-l-e-phillips-memorial-public-library-eau-claire-wi', 'zoo-lights-madison-wi', 'garden-of-lights-green-bay-wi',
                'holiday-light-show-at-rotary-botanical-gardens-janesville-wi', 'cave-of-lights-at-cave-of-the-mounds-blue-mounds-wi'],
         nb=[(MKE, 'Milwaukee'), (MAD, 'Madison and Dane County'), (GB, 'Green Bay and the Fox Cities'), (JV, 'Janesville, Beloit and Lake Geneva')],
         faq_events=['tree-of-light-in-downtown-wisconsin-dells-wi', 'schoolhouse-christmas-trolley-express-eau-claire-wi', 'christmas-village-in-irvine-park-chippewa-falls-wi',
                     'saturdays-with-santa-and-free-wagon-rides-in-downtown-baraboo-wi', 'santa-at-kenosha-history-center-wi', 'skate-with-santa-at-the-omni-center-onalaska-wi'])

LEDE = ('Away from Milwaukee and Madison, a Wisconsin December runs on small-town traditions and long drives between them. '
        'In Wisconsin Dells a 55-foot silver maple carries 65,000 lights off the River Walk every night until 11, and in Chippewa Falls the Christmas Village in Irvine Park lights its Victorian scenes nightly to January 1. '
        'Eau Claire has a trolley out to a one-room schoolhouse where Santa waits, Baraboo puts Santa in the Al. Ringling Theatre on Saturdays with free wagon rides around the square, and Watertown opens the Octagon House for its Christmas tours. '
        'The biggest light shows from our Madison, Green Bay and Janesville guides are here too. Every listing was checked on the organizer&rsquo;s own site, and anything over or sold out is off the page.')
WHO = [('With our kids', 'The <a href="/christmas-events/schoolhouse-christmas-trolley-express-eau-claire-wi">Schoolhouse Christmas Trolley Express</a> in Eau Claire, built for ages 2 to 9.'),
       ('With the grandparents and cousins', 'A slow walk or drive through the free <a href="/christmas-events/christmas-village-in-irvine-park-chippewa-falls-wi">Christmas Village in Irvine Park</a> after supper.'),
       ('Just the two of us', 'An afternoon in the decorated <a href="/christmas-events/history-for-the-holiday-self-guided-christmas-tours-at-the-octagon-watertown-wi">Octagon House</a> in Watertown.')]
HOW_H = 'How we&rsquo;d plan a Wisconsin Christmas with this guide'
HOW = ['<strong>Start with the map in your head.</strong> Eau Claire, Chippewa Falls and Menomonie sit close together on I-94 in the west, Hudson is on the Minnesota line, the Dells and Baraboo are an hour north of Madison, and Kenosha is on the lake below Milwaukee. The region finder above sends you to the right guide.',
       '<strong>Tap an event</strong> for its hours, the price or the word free when the host says so, the ages, a map and our note for parents.',
       '<strong>Lean on the other guides near the cities.</strong> Milwaukee, Madison, Green Bay and Janesville each keep every event we checked there; this page carries only their biggest light shows.']
BIG_P = 'Twelve worth the drive, from the Dells&rsquo; lit maple to the Chippewa Valley&rsquo;s schoolhouse trolley and the light shows near the cities. Each date is the host&rsquo;s own; open one for prices and our note.'
FOUND_WHERE = 'in Eau Claire, Chippewa Falls, Menomonie, Hudson, Onalaska, Baraboo, the Dells, Kenosha and Watertown, plus the biggest events of our Madison, Green Bay and Janesville guides'
DAYS_H = 'Our perfect Christmas day in Wisconsin, three ways'
DAYS_P = 'A Chippewa Valley Saturday with our kids, Baraboo and the Dells with the whole family, and Watertown for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa&rsquo;s House, a museum of trees, then the village lights', lede='Saturday, December 12, Chippewa Falls and Menomonie.',
      stops=[('10 am', 'santas-house-in-downtown-chippewa-falls-wi', 'Santa&rsquo;s House in Chippewa Falls', 'Santa and Mrs. Claus in the Rutledge Charities Building, 10 am to 2 pm.'),
             ('1 pm', 'wakanda-wonderland-at-the-russell-j-rassbach-heritage-museum-menomonie-wi', 'Wakanda Wonderland in Menomonie', 'Free, with make-and-take crafts in Fulton&rsquo;s Workshop until 7 pm.'),
             ('5 pm', 'christmas-village-in-irvine-park-chippewa-falls-wi', 'Christmas Village in Irvine Park', 'Back in Chippewa Falls for the lights, free, 5 to 10 pm.')],
      x=f'In Eau Claire instead? The <a href="#{cid("schoolhouse-christmas-trolley-express-eau-claire-wi")}" data-card="">Schoolhouse Christmas Trolley Express</a> runs noon to 3 pm that day, though seats were nearly gone when we checked.'),
 dict(k='family', who='With the whole family', ti='Santa at the theater, then a lit maple', lede='Saturday, December 19, Baraboo and Wisconsin Dells.',
      stops=[('11 am', 'saturdays-with-santa-and-free-wagon-rides-in-downtown-baraboo-wi', 'Saturdays with Santa in Baraboo', 'Santa in the Al. Ringling Theatre and free wagon rides around Courthouse Square, 11 am to 2 pm.'),
             ('4:30 pm', 'tree-of-light-in-downtown-wisconsin-dells-wi', 'Tree of Light in Wisconsin Dells', 'About 20 minutes north; the lights come on at 4:30, and parking downtown is free.')],
      x=f'Nearer the Twin Cities? <a href="#{cid("skate-with-santa-at-the-omni-center-onalaska-wi")}" data-card="">Skate with Santa</a> at the Omni Center in Onalaska is free that night, 6:30 to 8:30 pm.'),
 dict(k='couple', who='Just the two of us', ti='A Victorian house dressed for Christmas', lede='Sunday, December 13, Watertown. We&rsquo;d book the sitter early.',
      stops=[('11 am', 'history-for-the-holiday-self-guided-christmas-tours-at-the-octagon-watertown-wi', 'History for the Holiday at the Octagon House', 'Self-guided, $13 a person; a new tour starts every 15 minutes until 3 pm.')],
      x=f'Then drive 45 minutes west to Madison for the <a href="#{cid("holiday-express-model-train-and-flower-show-at-olbrich-botanical-madison-wi")}" data-card="">Holiday Express at Olbrich</a>, open until 4 pm.'),
]
TR_H = 'Christmas train rides in Wisconsin'
TR_P = 'Wisconsin&rsquo;s Christmas trains run from North Freedom near Baraboo to Green Bay and East Troy, with a wine train in Trego up north. Mid-Continent&rsquo;s Santa Express runs its last day on December 12; each ride&rsquo;s page has the dates and seats.'
TRAINS = trains('Santa trains across Wisconsin', [TRAIN_ROWS['north-freedom'], TRAIN_ROWS['green-bay'], TRAIN_ROWS['east-troy']],
                'Mid-Continent near Baraboo, the Polar Express in Green Bay and the East Troy trains.')
BREAK_H = 'Things to do in Wisconsin with kids December 26 to 30, 2026'
BREAK_P = 'The Tree of Light and Irvine Park stay lit after Christmas, the Eau Claire library&rsquo;s toy trains run December 26 and 29, and the light shows in Madison&rsquo;s caves, Appleton, Janesville and Beloit run into the new year.'
BREAK = auto_break(E)
CALM_P = 'The Baraboo Children&rsquo;s Museum holds a Santa evening for kids with sensory sensitivities, and the Eau Claire library&rsquo;s train room and Noon Year&rsquo;s Eve party are small and short.'
CALM = auto_calm(E) or [('Small and short', [('noon-years-eve-party-at-l-e-phillips-memorial-public-library-eau-claire-wi', 'two hours in the morning, over by noon.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in small-town Wisconsin',
            lede='Outside the cities, Wisconsin&rsquo;s December traditions grew up around old parks, theaters and houses.',
            steps=[('Chippewa Falls', 'Christmas Village in Irvine Park', 'Life-size Victorian Christmas scenes and replicas of local landmarks, lit by more than 125,000 lights, fill the city park every night to January 1.'),
                   ('Watertown', 'The Octagon House', 'The eight-sided house and America&rsquo;s first kindergarten on its grounds are decorated for History for the Holiday, two days of self-guided tours.'),
                   ('Baraboo', 'Santa at the Al. Ringling', 'On Saturdays Santa sits in the historic Al. Ringling Theatre while free horse-drawn wagons circle Courthouse Square.'),
                   ('2026', 'This year', 'Wisconsin now has four region and city guides on Rally; this page keeps the towns between them and the biggest light shows from each.')],
            today=[('Tree of Light', 'Wisconsin Dells, every night through mid-January.'), ('Christmas Village in Irvine Park', 'Chippewa Falls, nightly to January 1.'),
                   ('Schoolhouse Christmas Trolley Express', 'Eau Claire, weekends through December 20.'), ('Saturdays with Santa', 'Baraboo, December 12 and 19.'),
                   ('Seasonal Train Exhibit', 'Eau Claire library, to December 29.')],
            kid='At the Eau Claire library&rsquo;s train exhibit, pick up the scavenger hunt sheet at the door and look for the hidden objects among trains built between 1906 and 1940.')
HIST_FAQ = [('When is the Tree of Light in Wisconsin Dells lit?', 'Every night from 4:30 to 11 pm, from November 20, 2026 through mid-January 2027, off the River Walk downtown. It is free, and parking downtown is free.'),
            ('How much is the Schoolhouse Christmas Trolley Express in Eau Claire?', 'The host lists $28 for adults and $19 for kids 2 to 12. Tours run on weekends through December 20, 2026, from noon to 3 pm, and are geared for ages 2 to 9; children under 2 may not ride.'),
            ('Which areas does this guide cover?', 'Eau Claire, Chippewa Falls, Menomonie, Altoona and Elk Mound; Hudson, Hammond and River Falls; La Crosse and Onalaska; Baraboo, North Freedom and Wisconsin Dells; Kenosha and Racine; Watertown and Beaver Dam, plus the biggest events from our Milwaukee, Madison, Green Bay and Janesville guides.'),
            ('Is there a Christmas train in Wisconsin?', 'Yes. Mid-Continent Railway Museum in North Freedom runs its Santa Express through December 12, the Polar Express at the National Railroad Museum in Green Bay was sold out when we checked on December 9, and the East Troy Railroad Museum runs Christmas trains. Our Wisconsin train guide has every ride.')]
EXTRA_SQL = []
