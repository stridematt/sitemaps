from ev_mo_all import pick
from reg_mo_base import MO, G, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('kcs'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the suburbs' town pages had Blue Springs 410 impressions, Lee's Summit 156,
# Smithville 138, Independence 63, Liberty 54. By name: "christmas in the park lee's summit" (219, position 10, no clicks;
# its older event page christmas-in-the-park-lees-summit-mo has 1,036 at position 8), Lane of Lights in Excelsior Springs
# (852 on its event page, position 5), "living windows independence" (64, past), the Blue Springs North Pole Trail (past).
# Since Dec 9 every event page is noindex (PR #984), so the guide leads with Christmas in the Park, the weekend page with
# the Powell Gardens Festival of Lights. The title uses "Lee's Summit", the town people type.
R = dict(MO, key='kansas-city-suburbs', lat=39.03, lng=-94.38, path=G.format('kansas-city-suburbs'),
         name='Lee&rsquo;s Summit and the Kansas City Suburbs', short='Lee&rsquo;s Summit', say='the Kansas City suburbs',
         **{'in': 'in Lee&rsquo;s Summit and the Kansas City suburbs'},
         h1='Christmas Events in Lee&rsquo;s Summit, Independence, Liberty and the Kansas City Suburbs for Kids, Families and Couples (2026)',
         seo_title='Lee&rsquo;s Summit Christmas Events 2026: Independence, Liberty, Blue Springs',
         seo_desc='Christmas in the Kansas City suburbs: free Christmas in the Park lights in Lee&rsquo;s Summit, Powell Gardens, Kearney&rsquo;s lighted parade and Excelsior Springs&rsquo; trolley.',
         towns=['Lee&rsquo;s Summit', 'Independence', 'Blue Springs', 'Raymore', 'Kingsville', 'Liberty', 'Kearney', 'Gladstone', 'Smithville', 'Excelsior Springs', 'Weston'],
         picks=['39th-annual-christmas-in-the-park-lees-summit-mo', 'evergy-festival-of-lights-at-powell-gardens-kingsville-mo', 'kearneys-magical-night-and-lighted-christmas-parade-mo',
                'lane-of-lights-excelsior-springs-mo', 'holly-jolly-lights-tour-on-the-excelsior-springs-trolley-mo', 'hall-of-trees-excelsior-springs-mo',
                'holiday-on-strings-the-littlest-angel-at-puppetry-arts-institute-independence-mo', 'cookies-and-cocoa-with-mrs-claus-at-bingham-waggoner-estate-independence-mo',
                'selfies-with-santa-lees-summit-mo', 'skate-with-santa-lees-summit-mo', 'wonder-light-swim-blue-springs-mo', 'raymore-christmas-tree-trail-at-t-b-hanna-station-mo'],
         nb=[(G.format('kansas-city'), 'Kansas City'), (G.format('st-louis'), 'St. Louis'), (G.format('springfield'), 'Springfield'), (STATE, 'Missouri')],
         faq_events=['39th-annual-christmas-in-the-park-lees-summit-mo', 'evergy-festival-of-lights-at-powell-gardens-kingsville-mo', 'kearneys-magical-night-and-lighted-christmas-parade-mo',
                     'holly-jolly-lights-tour-on-the-excelsior-springs-trolley-mo', 'holiday-on-strings-the-littlest-angel-at-puppetry-arts-institute-independence-mo', 'selfies-with-santa-lees-summit-mo'])

LEDE = ('Kansas City&rsquo;s suburbs keep their Christmas close to home. Jackson County lights Longview Lake every night for Christmas in the Park in Lee&rsquo;s Summit, free, and Powell Gardens out in Kingsville opens its Festival of Lights on select nights to January 3. '
        'North of the river, Kearney fills its downtown for a lighted parade with fireworks, and Excelsior Springs runs a trolley through its lights. In Independence there are marionettes and Mrs. Claus at a historic estate. '
        'Each listing here was checked against the organizer&rsquo;s own page, and the ones already over are gone.')
WHO = [('With our kids', 'A Saturday morning at the <a href="/christmas-events/holiday-on-strings-the-littlest-angel-at-puppetry-arts-institute-independence-mo">Puppetry Arts Institute</a> in Independence, where a marionette show is $5 a seat.'),
       ('With the grandparents and cousins', 'Everyone in one car through <a href="/christmas-events/39th-annual-christmas-in-the-park-lees-summit-mo">Christmas in the Park</a> at Longview Lake; it costs nothing and runs every night through December 31.'),
       ('Just the two of us', 'The late <a href="/christmas-events/holly-jolly-lights-tour-on-the-excelsior-springs-trolley-mo">Holly Jolly Lights trolley</a> in Excelsior Springs, $13 a seat, after an hour in the Hall of Trees.')]
HOW_H = 'How we&rsquo;d plan the Kansas City suburbs with this guide'
HOW = ['<strong><a href="#find">Pick your side of town</a></strong>. Lee&rsquo;s Summit, Raymore and Kingsville are south and east; Independence and Blue Springs are due east; Liberty, Kearney, Gladstone, Smithville and Excelsior Springs are north of the Missouri River.',
       '<strong>Open any card</strong> for its times, prices, ages and a map, plus our note and an add to calendar button.',
       '<strong>Save the lights for after dark.</strong> Christmas in the Park opens at 5:30 every night, Lane of Lights at 5:30 to Christmas, and Powell Gardens only on its listed nights, so check those dates first.']
BIG_P = 'Twelve we would plan a suburban Kansas City December around, from Longview Lake to Excelsior Springs. The dates come from each organizer; tap a card for prices and our note.'
FOUND_WHERE = 'in Lee&rsquo;s Summit, Independence, Blue Springs, Raymore, Kingsville, Liberty, Kearney, Gladstone, Smithville, Weston and Excelsior Springs'
DAYS_H = 'Our perfect Christmas day in the Kansas City suburbs, three ways'
DAYS_P = 'A Saturday in Independence, Blue Springs and Lee&rsquo;s Summit with our kids, the same Saturday up north in Kearney with the whole family, and a trolley night in Excelsior Springs for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Marionettes, the Grinch and Longview Lake', lede='Saturday, December 12, Independence, Blue Springs and Lee&rsquo;s Summit.',
      stops=[('11 am', 'holiday-on-strings-the-littlest-angel-at-puppetry-arts-institute-independence-mo', 'Holiday on Strings: The Littlest Angel', '$5 a person, 2 and under free.'),
             ('2 pm', 'christmas-cookies-with-the-mean-one-in-blue-springs-mo', 'Christmas Cookies with the Mean One', 'Free cookie decorating with the Grinch in Blue Springs; RSVP.'),
             ('5:30 pm', '39th-annual-christmas-in-the-park-lees-summit-mo', 'Christmas in the Park', 'Free; drive the lights at Longview Lake.')],
      x=f'Ages 3 to 8? Swap the morning for <a href="#{cid("cookies-and-cocoa-with-mrs-claus-at-bingham-waggoner-estate-independence-mo")}" data-card="">Cookies and Cocoa with Mrs. Claus</a> at the Bingham-Waggoner Estate, 10 am to noon, $15.'),
 dict(k='family', who='With the whole family', ti='Kearney&rsquo;s parade night, then Lane of Lights', lede='Saturday, December 12, Kearney and Excelsior Springs.',
      stops=[('3 pm', 'kearneys-magical-night-and-lighted-christmas-parade-mo', 'Downtown Kearney', 'Free crafts in the shops until 6, the tree lighting at 5.'),
             ('6 pm', 'kearneys-magical-night-and-lighted-christmas-parade-mo', 'The lighted Christmas parade', 'Fireworks follow at 7.'),
             ('After', 'lane-of-lights-excelsior-springs-mo', 'Lane of Lights', 'A drive-through in East Valley Park, about 20 minutes east.')],
      x=f'Sunday morning, <a href="#{cid("breakfast-with-santa-and-mrs-claus-at-uaw-local-249-liberty-mo")}" data-card="">Breakfast with Santa and Mrs. Claus</a> in Liberty runs 9 am to noon.'),
 dict(k='couple', who='Just the two of us', ti='The Hall of Trees and the late trolley', lede='Saturday, December 19, Excelsior Springs.',
      stops=[('Afternoon', 'hall-of-trees-excelsior-springs-mo', 'Hall of Trees at the Hall of Waters', 'Trees decorated by local businesses, on show through December 31.'),
             ('7:30 pm', 'holly-jolly-lights-tour-on-the-excelsior-springs-trolley-mo', 'Holly Jolly Lights Tour', 'The late route from the Chamber, $13 a seat.')],
      x=f'Rather a garden? <a href="#{cid("evergy-festival-of-lights-at-powell-gardens-kingsville-mo")}" data-card="">Powell Gardens&rsquo; Festival of Lights</a> is open December 18 to 23.'),
]
TR_H = 'Christmas train rides near the Kansas City suburbs'
TR_P = 'The closest is the Mini Holiday Express inside Holiday Reflections at Union Station in Kansas City. For a full Santa train, Branson&rsquo;s Polar Express and the Monett Holiday Express are a few hours south.'
TRAINS = trains('Santa trains from the Kansas City suburbs', [TRAIN_ROWS['kc'], TRAIN_ROWS['branson'], TRAIN_ROWS['monett']],
                'One small train in Kansas City and two longer rides in southwest Missouri.')
BREAK_H = 'Things to do in the Kansas City suburbs with kids December 26 to 30, 2026'
BREAK_P = 'Christmas in the Park stays lit to New Year&rsquo;s Eve, Powell Gardens reopens December 26 to 29, and the Raymore tree trail is up to January 1.'
BREAK = auto_break(E)
CALM_P = 'None of the hosts here bill an event as sensory friendly. The drive-through lights are seen from your own car, and the library storytimes are an hour or less.'
CALM = [('From the car', [('39th-annual-christmas-in-the-park-lees-summit-mo', 'free, and you never leave the car.'),
                          ('lane-of-lights-excelsior-springs-mo', 'a short drive through East Valley Park.')])] + auto_calm(E)
NEAR = R['nb']
HIST = dict(h='The story of Christmas in the Kansas City suburbs',
            lede='Some of the suburbs&rsquo; Christmas traditions have run for decades, and the old buildings in Independence and Excelsior Springs carry the rest.',
            steps=[('39 seasons', 'Christmas in the Park', 'Jackson County Parks and Rec runs its 39th Christmas in the Park at Longview Lake this year.'),
                   ('Independence', 'A historic estate', 'The Bingham-Waggoner Estate dresses its mansion for the season and hosts Mrs. Claus for cookies and cocoa.'),
                   ('Excelsior Springs', 'The Hall of Waters', 'The old mineral water hall fills with trees decorated by local businesses, and volunteers set up Lane of Lights in East Valley Park.'),
                   ('2026', 'This year', 'Powell Gardens&rsquo; Festival of Lights runs on select nights from November 19 to January 3, with Santa in the Children&rsquo;s Garden on Fridays and Saturdays through December 19.')],
            today=[('Christmas in the Park', 'Lee&rsquo;s Summit, nightly to December 31.'), ('Festival of Lights', 'Powell Gardens, select nights to January 3.'),
                   ('Lane of Lights', 'Excelsior Springs, nightly to December 25.'), ('Holly Jolly Lights Tour', 'Excelsior Springs, December 11 and 19.'),
                   ('Selfies with Santa', 'Lee&rsquo;s Summit History Museum, Saturdays to December 19.')],
            kid='At the Puppetry Arts Institute in Independence a Christmas story is told with marionettes, and the tickets are $5.')
HIST_FAQ = [('Is Christmas in the Park in Lee&rsquo;s Summit free?', 'Yes. Jackson County Parks and Rec lists free admission. The lights at Longview Lake are on nightly from November 25 to December 31, 2026, 5:30 to 10 pm Sunday to Thursday and to 11 pm Friday and Saturday.'),
            ('When is the Festival of Lights at Powell Gardens?', 'On select nights from November 19, 2026 to January 3, 2027; in December, the 10th to 12th, 18th to 23rd and 26th to 29th, then January 2 and 3. Prices are on the garden&rsquo;s page.'),
            ('Which towns does this guide cover?', 'Lee&rsquo;s Summit, Raymore, Kingsville, Independence, Blue Springs, Liberty, Kearney, Gladstone, Smithville, Parkville, Weston and Excelsior Springs. Kansas City itself has its own guide.'),
            ('What is free at Christmas in the Kansas City suburbs?', 'Christmas in the Park in Lee&rsquo;s Summit, Kearney&rsquo;s downtown night and lighted parade on December 12, Selfies with Santa at the Lee&rsquo;s Summit History Museum, and the Grinch cookie afternoon in Blue Springs are free.')]
EXTRA_SQL = []
