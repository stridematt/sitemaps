from ev_in_all import pick
from reg_in_base import IN, G, LOU, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('si'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): Southern Indiana is searched by its towns and their (past) lightings and
# parades. The Clarksville town page had 122 impressions plus 133 on its weekend page, Corydon 239, Jeffersonville 113 plus 11,
# New Albany almost none; "clarksville christmas parade 2026" 268, "new albany tree lighting 2026" 453 and "light up corydon"
# 71 are over for 2026 (Light Up Clarksville's own page: 189 impressions, 5 clicks at 4.2). Christmas in Charlestown's page sits
# at 8.3 (283 impressions, 5 clicks) and may be led. The Louisville guide's own events (Derby Dinner Playhouse is in
# Clarksville but its two Christmas shows are sold out) stay off the description (guideSkip). "Clarksville" leads the title;
# the guide leads with Charlestown's Christmas City, the weekend page with White Christmas at the Clark County museum.
R = dict(IN, key='southern-indiana', lat=38.33, lng=-85.8, path=G.format('southern-indiana'), name='Clarksville and Southern Indiana',
         short='Clarksville', say='Clarksville and Southern Indiana', **{'in': 'in Clarksville and Southern Indiana'},
         h1='Christmas Events in Clarksville and Southern Indiana for Kids, Families and Couples (2026)',
         seo_title='Clarksville, New Albany and Jeffersonville Christmas Events 2026',
         seo_desc='Christmas events in Clarksville, New Albany, Jeffersonville, Charlestown and Corydon: Charlestown&rsquo;s Christmas City, hayrides and free Santa visits, each checked.',
         towns=['Clarksville', 'New Albany', 'Jeffersonville', 'Charlestown', 'Corydon', 'Sellersburg'],
         picks=['christmas-in-charlestown-charlestowns-christmas-city-in', 'white-christmas-at-the-clark-county-indiana-museum-jeffersonville-in', 'santas-wonderland-at-bass-pro-shops-clarksville-in',
                'merry-country-christmas-hayrides-at-hayswood-nature-reserve-corydon-in', 'treats-from-santa-at-vintage-fire-museum-jeffersonville-in', 'gingerbread-extraveganza-new-albany-in',
                'the-best-christmas-pageant-ever-at-clarksville-little-theatre-in', 'breakfast-with-santa-at-lapping-park-clarksville-in',
                'polar-express-party-and-santa-meet-n-greet-at-floyd-county-library-new-albany-in', 'sellersburg-christmas-craft-market-new-albany-in',
                'christmas-programs-at-harrison-county-public-library-corydon-in', 'georgetown-last-minute-gift-show-new-albany-in'],
         nb=nb('southern-indiana'),
         faq_events=['christmas-in-charlestown-charlestowns-christmas-city-in', 'white-christmas-at-the-clark-county-indiana-museum-jeffersonville-in', 'santas-wonderland-at-bass-pro-shops-clarksville-in',
                     'treats-from-santa-at-vintage-fire-museum-jeffersonville-in', 'gingerbread-extraveganza-new-albany-in', 'polar-express-party-and-santa-meet-n-greet-at-floyd-county-library-new-albany-in'])

LEDE = ('Across the Ohio River from Louisville, the Indiana side keeps its own Christmas, and much of it is free. Charlestown calls itself the Christmas City, with a light show on the City Square every night into the new year and free Santa visits and a little train at its Family Activities Park on December evenings. '
        'Jeffersonville&rsquo;s Clark County museum dresses its rooms for White Christmas through December 13, Santa rolls up to the Vintage Fire Museum on a fire truck on December 12, and Bass Pro Shops in Clarksville books free Santa photos until Christmas Eve. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over or sold out is off the page.')
WHO = [('With our kids', 'An evening in <a href="/christmas-events/christmas-in-charlestown-charlestowns-christmas-city-in">Charlestown&rsquo;s Christmas City</a>, for the free Santa visit and the light show on the square.'),
       ('With the grandparents and cousins', '<a href="/christmas-events/white-christmas-at-the-clark-county-indiana-museum-jeffersonville-in">White Christmas</a> at the Clark County Indiana Museum, where admission is whatever you wish to give.'),
       ('Just the two of us', '<a href="/christmas-events/the-best-christmas-pageant-ever-at-clarksville-little-theatre-in">The Best Christmas Pageant Ever</a> at Clarksville Little Theatre on a Saturday night.')]
HOW_H = 'How we&rsquo;d plan a Southern Indiana Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Jeffersonville, Clarksville and New Albany sit side by side on the river, Sellersburg and Charlestown are about 15 minutes north on I-65 and IN 62, and Corydon is about 25 minutes west on I-64.',
       '<strong>Open a card</strong> for its times, cost, ages, a map and our note. Free means the host says free; &ldquo;no price listed&rdquo; means the host did not say.',
       '<strong>Keep Louisville in reach.</strong> The bridges put downtown Louisville ten minutes away, so our Louisville guide is the other half of the same December.']
BIG_P = 'Twelve we would build a Southern Indiana December around, from Charlestown&rsquo;s square to a hayride in Corydon. Dates come from each host; tap a card for prices and our note.'
FOUND_WHERE = 'in Clarksville, New Albany, Jeffersonville, Charlestown and Corydon'
DAYS_H = 'Our perfect Christmas day in Clarksville, Jeffersonville and Charlestown, three ways'
DAYS_P = 'A Santa Saturday on the river with our kids, a museum afternoon with the whole family, and an evening out for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa on a fire truck, then gingerbread', lede='Saturday, December 12, Jeffersonville and New Albany.',
      stops=[('10 am', 'treats-from-santa-at-vintage-fire-museum-jeffersonville-in', 'Treats from Santa', 'Santa arrives on a fire truck at 10 at the Vintage Fire Museum; $9 adults, $4 kids 3 to 15.'),
             ('After', 'gingerbread-extraveganza-new-albany-in', 'Gingerbread Extraveganza', 'Free at the New Albany Main Library until noon, with crafts and games through the building.')],
      x=f'Rather a sit-down breakfast? <a href="#{cid("breakfast-with-santa-at-lapping-park-clarksville-in")}" data-card="">Breakfast with Santa at Lapping Park</a> in Clarksville runs 9 to 10:30.'),
 dict(k='family', who='With the whole family', ti='White Christmas and Charlestown&rsquo;s lights', lede='Sunday, December 13, Jeffersonville and Charlestown.',
      stops=[('Noon', 'white-christmas-at-the-clark-county-indiana-museum-jeffersonville-in', 'White Christmas', 'The museum&rsquo;s last day for its White Christmas rooms, noon to 5; pay what you wish.'),
             ('6 pm', 'christmas-in-charlestown-charlestowns-christmas-city-in', 'Christmas in Charlestown', 'The City Square light show runs nightly 6 to 10 pm.')],
      x=f'Out west instead? The <a href="#{cid("merry-country-christmas-hayrides-at-hayswood-nature-reserve-corydon-in")}" data-card="">Merry Country Christmas hayrides</a> roll through Hayswood Nature Reserve in Corydon on weekend evenings.'),
 dict(k='couple', who='Just the two of us', ti='A pageant and the lights', lede='Saturday, December 12, Clarksville and Charlestown. We&rsquo;d book the sitter early.',
      stops=[('Afternoon', 'sellersburg-christmas-craft-market-new-albany-in', 'Sellersburg Christmas Craft Market', 'Free admission and parking, 9 to 2, for a few gifts before the evening.'),
             ('7:30 pm', 'the-best-christmas-pageant-ever-at-clarksville-little-theatre-in', 'The Best Christmas Pageant Ever', 'Clarksville Little Theatre&rsquo;s Saturday night show; tickets $12 to $20.')],
      x=f'Want a later night? <a href="#{cid("christmas-in-charlestown-charlestowns-christmas-city-in")}" data-card="">Charlestown&rsquo;s light show</a> stays on until 10.'),
]
TR_H = 'Christmas train rides near Clarksville and New Albany'
TR_P = 'The Polar Express at French Lick is the closest big Santa train, a little over an hour northwest. It is on our Indiana train guide with the other rides in the state.'
TRAINS = trains(['frenchlick', 'snowfall', 'noblesville'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Clarksville and New Albany with kids December 26 to 30, 2026'
BREAK_P = 'Charlestown&rsquo;s light show on the City Square runs nightly into January 1, and the Clarksville library has a cookie decorating party on December 21.'
BREAK = auto_break(E)
CALM_P = 'For a short, small outing, the Clarksville and New Albany libraries hold Christmas storytimes and a Polar Express party with Santa, free and over in an hour or two.'
CALM = auto_calm(E)
NEAR = nb('southern-indiana')
HIST = dict(h='The story of Christmas in Southern Indiana',
            lede='Southern Indiana&rsquo;s Christmas is river towns and a Christmas City: a museum full of a 1954 film, a fire museum&rsquo;s Santa and a town square lit every night.',
            steps=[('1954', 'White Christmas', 'The Clark County Indiana Museum shows artifacts from the film beside vintage trees and toys.'),
                   ('Charlestown', 'The Christmas City', 'A light show on the City Square nightly through January 1, with Santa at the Family Activities Park.'),
                   ('Jeffersonville', 'Santa on a fire truck', 'The Vintage Fire Museum&rsquo;s Santa arrives by engine, with Mrs. Claus and an elf.'),
                   ('2026', 'This year', 'Bass Pro Shops in Clarksville takes free Santa reservations up to seven days ahead.')],
            today=[('Christmas in Charlestown', 'Nightly light show 6 to 10 pm to January 1, 2027.'), ('White Christmas', 'Fridays to Sundays to December 13.'),
                   ('Santa&rsquo;s Wonderland', 'Daily to December 24, Bass Pro Shops Clarksville.'), ('Treats from Santa', 'Saturday, December 12, 10 am to 1 pm.'),
                   ('Merry Country Christmas hayrides', 'Weekend evenings to December 20, Corydon.')],
            kid='In Charlestown, count the lit displays on the square, then find the one the Grinch would like best.')
HIST_FAQ = [('When is Christmas in Charlestown in 2026?', 'The City Square light show runs nightly from 6 to 10 pm through January 1, 2027, and the Family Activities Park, with free Santa visits, the Charlestown Express train and a holiday market, is open Thursdays to Sundays from 6 to 10 pm through December 20.'),
            ('Is Santa free at Bass Pro Shops in Clarksville?', 'Yes. Santa&rsquo;s Wonderland gives a free 4 by 6 photo with Santa, a free video and free crafts through December 24, 2026, with free reservations up to seven days ahead.'),
            ('Which towns does this guide cover?', 'Clarksville, New Albany, Jeffersonville, Sellersburg, Charlestown and Corydon. Louisville, across the river, has its own guide.'),
            ('Is there a Christmas train near New Albany?', 'The Polar Express at French Lick is the nearest big Santa train, and Charlestown&rsquo;s Family Activities Park has its own small Charlestown Express. Both are linked here.')]
EXTRA_SQL = []
