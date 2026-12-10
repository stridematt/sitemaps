import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fin'))
from ev_fin import pick
from reg_tx2_base import TX, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('galveston-pearland'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): south of Houston the big search is The Polar Express in Galveston ("polar express
# galveston" 1,537 impressions and many variants); our ride page holds it (2,403 impressions at 9.5, 5 clicks), so the guide keeps
# the train out of its description (guideSkip) and points at the ride page. Then the Pearland parade and tree lighting (both past;
# the Pearland Town Center page wins "pearland tree lighting" at 3.7 with clicks), the Galveston parade (56) and the Baytown parade.
# "Galveston" leads the title; the guide leads with Holiday in the Gardens at Moody Gardens, the weekend page with the Clear Lake
# Christmas Boat Parade (December 12).
R = dict(TX, key='galveston-pearland', lat=29.45, lng=-95.25, path=G.format('galveston-pearland'), name='Galveston, Pearland and Sugar Land',
         short='Galveston', say='Galveston, Pearland and Sugar Land', **{'in': 'in Galveston, Pearland and Sugar Land'},
         h1='Christmas Events in Galveston, Pearland and Sugar Land for Kids, Families and Couples (2026)',
         seo_title='Galveston, Pearland and Sugar Land Christmas Events 2026',
         seo_desc='Christmas events in Galveston, Pearland, Sugar Land, League City, Kemah and Baytown: Moody Gardens, the Clear Lake boat parade and free light parks, each checked.',
         towns=['Galveston', 'Kemah', 'League City', 'Webster', 'Dickinson', 'Texas City', 'Pearland', 'Friendswood', 'Pasadena', 'Deer Park', 'La Porte', 'Baytown', 'Lake Jackson', 'Sugar Land', 'Stafford', 'Richmond', 'Rosenberg'],
         picks=['holiday-in-the-gardens-galveston-tx', 'christmas-boat-parade-on-clear-lake-kemah-tx', 'galveston-christmas-parade-tx',
                'jingle-on-the-boardwalk-at-kemah-boardwalk-tx', 'dickinson-festival-of-lights-at-paul-hopkins-park-tx', 'sugar-land-holiday-lights-tx',
                'baytowns-holiday-hangout-tx', 'tour-de-lites-bike-ride-and-hayride-at-independence-park-pearland-tx', 'smores-with-santa-at-the-george-ranch-historical-park-richmond-tx',
                '12-days-of-christmas-galveston-tx', 'christmas-in-the-park-at-texas-avenue-park-webster-tx', 'tour-the-lights-interactive-map-of-lake-jackson-tx'],
         nb=nb('galveston-pearland'),
         faq_events=['holiday-in-the-gardens-galveston-tx', 'christmas-boat-parade-on-clear-lake-kemah-tx', 'dickinson-festival-of-lights-at-paul-hopkins-park-tx',
                     'baytowns-holiday-hangout-tx', 'sugar-land-holiday-lights-tx', 'galveston-christmas-parade-tx'])

LEDE = ('South of Houston, Christmas comes with the water close by. Moody Gardens lights its Holiday in the Gardens trail in Galveston every evening to January 2, '
        'the Christmas Boat Parade sails Clear Lake to Kemah on Saturday, December 12, and the Galveston Christmas Parade rolls that same night. '
        'Inland, Dickinson&rsquo;s Festival of Lights is free most nights to December 30, Baytown turns its Holiday Hangout on to January 5, and Sugar Land, Stafford and Richmond fill the west side with Santa visits. '
        'We checked each listing on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A free walk through the <a href="/christmas-events/dickinson-festival-of-lights-at-paul-hopkins-park-tx">Dickinson Festival of Lights</a> at Paul Hopkins Park.'),
       ('With the grandparents and cousins', 'A spot on the shore for the <a href="/christmas-events/christmas-boat-parade-on-clear-lake-kemah-tx">Christmas Boat Parade on Clear Lake</a>; the host lists no ticket for watching from land.'),
       ('Just the two of us', 'An evening on the lit trail at <a href="/christmas-events/holiday-in-the-gardens-galveston-tx">Holiday in the Gardens</a>, Moody Gardens.')]
HOW_H = 'How we&rsquo;d use this guide south of Houston'
HOW = ['<strong><a href="#find">Start with your corner</a></strong>. Galveston is at the end of I-45, Kemah, League City and Webster are around Clear Lake, Pearland and Friendswood sit just south of the city, Baytown and La Porte are east on the ship channel, and Sugar Land and Richmond are out west on the 59.',
       '<strong>Open a card</strong> for the times, the price or the word free when the host says so, the ages and a map, with our note.',
       '<strong>Reserve the small ones early.</strong> The Deer Park and Pearland classes, the Rosenberg breakfast and the Galveston morning feasts need a reservation or a ticket ahead.']
BIG_P = 'Twelve we would plan a Gulf Coast December around, from the island to Sugar Land. Every date matches the host&rsquo;s own page; open a card for prices and our note.'
FOUND_WHERE = 'in Galveston, Kemah, League City, Webster, Dickinson, Texas City, Pearland, Friendswood, Pasadena, Deer Park, La Porte, Baytown, Lake Jackson, Sugar Land, Stafford, Richmond and Rosenberg'
DAYS_H = 'Our perfect Christmas day south of Houston, three ways'
DAYS_P = 'Boats on Clear Lake with our kids, the island with the whole family, and a Sugar Land evening for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa in the park, then the boats', lede='Saturday, December 12, Friendswood and Kemah.',
      stops=[('3 pm', 'santa-in-the-park-at-stevenson-park-friendswood-tx', 'Santa in the Park', 'Stevenson Park in Friendswood, 3 to 8 pm.'),
             ('5 pm', 'christmas-in-the-park-at-texas-avenue-park-webster-tx', 'Christmas in the Park in Webster', 'Texas Avenue Park, 5 to 9 pm.'),
             ('6 pm', 'christmas-boat-parade-on-clear-lake-kemah-tx', 'Christmas Boat Parade on Clear Lake', 'Find a spot along the water toward Kemah.')],
      x=f'Rather a quieter evening? The <a href="#{cid("dickinson-festival-of-lights-at-paul-hopkins-park-tx")}" data-card="">Dickinson Festival of Lights</a> is free and open 6 to 8:30 pm.'),
 dict(k='family', who='With the whole family', ti='Moody Gardens, then the island parade', lede='Saturday, December 12, Galveston.',
      stops=[('Afternoon', 'holiday-in-the-gardens-galveston-tx', 'Holiday in the Gardens', 'Moody Gardens; the lights trail opens at dusk.'),
             ('6:30 pm', 'galveston-christmas-parade-tx', 'Galveston Christmas Parade', '6:30 to 8:30 pm.')],
      x=f'A week later? <a href="#{cid("grinch-family-night-galveston-tx")}" data-card="">Grinch Family Night</a> in Galveston is Saturday, December 19, 5 to 7:30 pm.'),
 dict(k='couple', who='Just the two of us', ti='A ranch morning and the Sugar Land lights', lede='Saturday, December 12, Richmond and Sugar Land. We&rsquo;d book the sitter early.',
      stops=[('10 am', 'smores-with-santa-at-the-george-ranch-historical-park-richmond-tx', 'S&rsquo;mores with Santa at George Ranch', '$5 a person, 10 am to noon.'),
             ('Evening', 'sugar-land-holiday-lights-tx', 'Sugar Land Holiday Lights', 'Nightly through January 3.')],
      x=f'Rather the water? <a href="#{cid("jingle-on-the-boardwalk-at-kemah-boardwalk-tx")}" data-card="">Jingle on the Boardwalk</a> in Kemah runs Saturdays and Sundays from 2 pm.'),
]
TR_H = 'Christmas train rides near Galveston'
TR_P = 'The Polar Express leaves from the Galveston Railroad Museum on the Strand through December 23, and Alvin runs its own Christmas train between Pearland and the coast. The Rosenberg Railroad Museum adds Santa breakfasts and a fun day after Christmas.'
TRAINS = trains(['galveston', 'alvin'], 'Each ride&rsquo;s page has its dates, prices and seats.', ti='Santa trains near the coast')
BREAK_H = 'Things to do south of Houston with kids December 26 to 30, 2026'
BREAK_P = 'Moody Gardens, the Sugar Land lights, Baytown&rsquo;s Holiday Hangout and Lake Jackson&rsquo;s lights map all run past Christmas.'
BREAK = auto_break(E)
CALM_P = 'The La Porte and Deer Park library story times are short and small, and the Lake Jackson StoryWalk at MacLean Park can be done at your own pace.'
CALM = auto_calm(E)
NEAR = nb('galveston-pearland')
HIST = dict(h='The story of Christmas on the upper Texas coast',
            lede='Galveston is an old port city, and Clear Lake is where Houston goes boating; both bring Christmas to the water.',
            steps=[('The Strand', 'The Polar Express', 'The Galveston Railroad Museum runs The Polar Express from its depot on the Strand through December 23.'),
                   ('Clear Lake', 'The Christmas Boat Parade', 'Decorated boats sail Clear Lake toward Kemah on Saturday, December 12, at 6 pm.'),
                   ('Paul Hopkins Park', 'Dickinson Festival of Lights', 'Dickinson&rsquo;s light park is free, with donations welcome, open nightly to December 30.'),
                   ('2026', 'This year', 'Holiday in the Gardens at Moody Gardens runs November 21 to January 2.')],
            today=[('Holiday in the Gardens', 'Galveston, to January 2.'), ('Christmas Boat Parade', 'Clear Lake and Kemah, December 12.'),
                   ('Dickinson Festival of Lights', 'Dickinson, to December 30.'), ('Baytown&rsquo;s Holiday Hangout', 'Baytown, to January 5.'),
                   ('Sugar Land Holiday Lights', 'Sugar Land, to January 3.')],
            kid='At the Clear Lake boat parade, every boat is decorated by the people who sail it. Try to spot one with Santa on board.')
HIST_FAQ = [('When is the Christmas Boat Parade on Clear Lake?', 'Saturday, December 12, 2026, at 6 pm, sailing toward Kemah. The host lists no ticket for watching from the shore.'),
            ('Is the Dickinson Festival of Lights free?', 'Yes. Paul Hopkins Park is free, with donations welcome, open 6 to 8:30 pm on most nights from November 28 to December 30, 2026.'),
            ('Which towns does this guide cover?', 'Galveston, Kemah, League City, Webster, Dickinson, Texas City, Pearland, Friendswood, Pasadena, Deer Park, La Porte, Baytown, Lake Jackson, Sugar Land, Stafford, Richmond and Rosenberg. Houston has its own city guide.'),
            ('Where is The Polar Express near Houston?', 'In Galveston, from the Galveston Railroad Museum, through December 23. Our ride page has the dates, prices and seats.')]
EXTRA_SQL = []
