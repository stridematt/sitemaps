from ev_fl_all import pick
from reg_fl_base import FL, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('space-coast'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the Space Coast is searched by town (Melbourne, Palm Bay, Cocoa, Titusville)
# and by parade, and no event page of ours wins a query here with clicks. The guide leads with Holiday Lights at Brevard
# Zoo (on until January 2) and the weekend page with the Cocoa Beach Christmas Boat Parade.
R = dict(FL, key='space-coast', lat=28.20, lng=-80.68, path=G.format('space-coast'), name='Melbourne and the Space Coast',
         short='Space Coast', say='Melbourne and the Space Coast', **{'in': 'in Melbourne and the Space Coast'},
         h1='Christmas Events in Melbourne and the Space Coast for Kids, Families and Couples (2026)',
         seo_title='Melbourne and Space Coast Christmas Events 2026 for Families',
         seo_desc='Christmas events on the Space Coast: Holiday Lights at Brevard Zoo, the Cocoa Beach boat parade, Melbourne&rsquo;s parade and Surfing Santas, each checked.',
         towns=['Melbourne', 'Viera', 'Palm Bay', 'Cocoa', 'Rockledge', 'Cocoa Beach', 'Titusville'],
         picks=['holiday-lights-melbourne-fl', 'cocoa-beach-christmas-boat-parade-fl', 'a-very-american-christmas-parade-in-downtown-melbourne-fl',
                'cocoa-rockledge-holiday-parade-and-festival-fl', 'jolly-days-melbourne-fl', 'surfing-santas-of-cocoa-beach-fl', 'hot-cocoa-crawl-in-historic-cocoa-village-fl',
                'carols-in-the-park-at-the-avenue-viera-melbourne-fl', 'holiday-gnome-scavenger-hunt-at-rockledge-gardens-fl', 'holly-jolly-brunch-melbourne-fl',
                'family-christmas-extravaganza-palm-bay-fl', 'titusville-christmas-parade-fl'],
         nb=nb('space-coast'),
         faq_events=['holiday-lights-melbourne-fl', 'cocoa-beach-christmas-boat-parade-fl', 'a-very-american-christmas-parade-in-downtown-melbourne-fl',
                     'jolly-days-melbourne-fl', 'surfing-santas-of-cocoa-beach-fl', 'family-christmas-extravaganza-palm-bay-fl'])

LEDE = ('On the Space Coast, Christmas happens on the water and at the zoo. Brevard Zoo lights up for Holiday Lights on select nights through January 2, and Santa and Mrs. Claus visit its Jolly Days from December 19 to 23. '
        'Saturday, December 12 is parade day: Melbourne and Cocoa with Rockledge in the morning, Cocoa Beach&rsquo;s boats and Titusville&rsquo;s floats after dark. '
        'On Christmas Eve morning the Surfing Santas paddle out at Cocoa Beach. We checked all of it on the hosts&rsquo; own pages and took off anything already past.')
WHO = [('With our kids', 'The free <a href="/christmas-events/holiday-gnome-scavenger-hunt-at-rockledge-gardens-fl">gnome scavenger hunt at Rockledge Gardens</a>: ask for a map at the front entrance and find every gnome.'),
       ('With the grandparents and cousins', 'The <a href="/christmas-events/family-christmas-extravaganza-palm-bay-fl">Family Christmas Extravaganza</a> in Palm Bay, free right down to the hot dogs and parking.'),
       ('Just the two of us', 'An evening at <a href="/christmas-events/carols-in-the-park-at-the-avenue-viera-melbourne-fl">Carols in the Park</a> at The Avenue Viera, sets at 6 and 7, then dinner nearby.')]
HOW_H = 'How we&rsquo;d plan a Space Coast Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. The guide covers Melbourne, Viera and Palm Bay in the south and Cocoa, Rockledge, Cocoa Beach and Titusville to the north.',
       '<strong>Open a card</strong> to see the hours, the price, the ages and a map, plus our note for parents and a calendar button.',
       '<strong>Plan the evenings around the zoo.</strong> Holiday Lights at Brevard Zoo runs on select nights from 6 to 9 pm, with its own tickets, separate from a daytime visit.']
BIG_P = 'Twelve we would build a Space Coast December around, from the zoo lights to the Surfing Santas. The dates are the hosts&rsquo; own; tap a card for prices and our note.'
FOUND_WHERE = 'in Melbourne, Viera, Palm Bay, Cocoa, Rockledge, Cocoa Beach and Titusville'
DAYS_H = 'Three Space Coast Christmas days we would plan'
DAYS_P = 'Parade Saturday two ways, with our kids in Palm Bay and with the family up in Cocoa, plus an evening for the two of us. Linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Pancakes with Santa, then a wonderland', lede='Saturday, December 12, Palm Bay.',
      stops=[('8:30 am', 'breakfast-with-santa-at-the-ted-whitlock-community-center-palm-bay-fl', 'Breakfast with Santa', 'Ted Whitlock Community Center; $5 a person.'),
             ('11 am', 'christmas-wonderland-in-palm-bay-fl', 'Christmas Wonderland', 'Free entry on Sportsman Lane, 11 to 4, with photos with Santa.')],
      x=f'In Melbourne instead? <a href="#{cid("a-very-american-christmas-parade-in-downtown-melbourne-fl")}" data-card="">A Very American Christmas Parade</a> fills downtown from 10 am to 1 pm, free.'),
 dict(k='family', who='With the whole family', ti='Two parades in one day', lede='Saturday, December 12, Rockledge and Cocoa Beach.',
      stops=[('10 am', 'cocoa-rockledge-holiday-parade-and-festival-fl', 'Cocoa and Rockledge Holiday Parade', 'Then the festival from 11 to 3, with free visits with Santa.'),
             ('Noon', 'hot-cocoa-crawl-in-historic-cocoa-village-fl', 'Hot Cocoa Crawl', 'A $15 cookie tin for the family at the Myrt Tharpe Square gazebo.'),
             ('6 pm', 'cocoa-beach-christmas-boat-parade-fl', 'Cocoa Beach Christmas Boat Parade', 'Lit boats through the canals off the Banana River.')],
      x=f'North of Cocoa? The <a href="#{cid("titusville-christmas-parade-fl")}" data-card="">Titusville Christmas Parade</a> starts at 6 the same night.'),
 dict(k='couple', who='Just the two of us', ti='Kids at the zoo, dinner for two', lede='Saturday, December 12, Melbourne. Book the zoo early.',
      stops=[('5 pm', 'kids-holiday-hangout-at-brevard-zoo-melbourne-fl', 'Kids&rsquo; Holiday Hangout at Brevard Zoo', 'A drop-off night with games, crafts and pizza, until 8; $40 for nonmembers.'),
             ('5:15 pm', '', 'Dinner out', 'Three hours on our own while the kids are at the zoo.')],
      x=f'Another evening? <a href="#{cid("jingle-mingle-at-rockledge-gardens-fl")}" data-card="">Jingle Mingle at Rockledge Gardens</a> on December 18 has carolers, a fire pit and a film at 7.'),
]
TR_H = 'Christmas train rides from the Space Coast'
TR_P = 'There is no Santa train on the Space Coast that we found. The North Pole Express in Parrish and the Santa Express in Sebring are the closest rides on our Florida train guide.'
TRAINS = trains([TRAIN_ROWS['sebring'], TRAIN_ROWS['parrish'], TRAIN_ROWS['tavares']], 'The Santa Express in Sebring, the North Pole Express in Parrish and the Orange Blossom Cannonball in Tavares.')
BREAK_H = 'Things to do on the Space Coast with kids December 26 to 30, 2026'
BREAK_P = 'Brevard Zoo&rsquo;s Holiday Lights run into January, and the Rockledge Gardens gnome hunt goes on to December 30.'
BREAK = auto_break(E)
CALM_P = 'For a quieter day, the gnome hunt at Rockledge Gardens goes at your own pace, and Palm Bay&rsquo;s Santa calls come by phone at home.'
CALM = auto_calm(E)
NEAR = nb('space-coast')
HIST = dict(h='The story of Christmas on the Space Coast',
            lede='On a coast better known for rocket launches, the Christmas traditions are about boats, bikes and surfboards.',
            steps=[('Since 1962', 'The Titusville Christmas Parade', 'Titusville&rsquo;s parade has run since 1962; this year&rsquo;s theme is Christmas Among the Stars.'),
                   ('Since 2009', 'The Surfing Santas', 'Surfers and paddleboarders in Santa suits have taken to the water at Cocoa Beach on Christmas Eve morning since 2009.'),
                   ('Every December', 'The Cocoa Beach boat parade', 'The Rotary Club of Cocoa Beach runs its boat parade on the second Saturday of December.'),
                   ('2026', 'This year', 'Brevard Zoo&rsquo;s Holiday Lights run from November 20 to January 2, 6 to 9 pm on select nights.')],
            today=[('Holiday Lights at Brevard Zoo', 'select nights to January 2.'), ('Cocoa Beach Christmas Boat Parade', 'Saturday, December 12.'),
                   ('A Very American Christmas Parade', 'Melbourne, December 12.'), ('Jolly Days at Brevard Zoo', 'December 19 to 23.'),
                   ('Surfing Santas', 'Cocoa Beach, Christmas Eve morning.')],
            kid='At Rockledge Gardens, kids get a map and a pencil at the front entrance and write down the name of every gnome they find.')
HIST_FAQ = [('When is the Cocoa Beach Christmas Boat Parade in 2026?', 'Saturday, December 12, 2026, at 6 pm. Boats leave Marker 101 near Centennial Park on State Road 520 and head south through the canals off the Banana River; the Rotary Club lists viewing spots along the route.'),
            ('When are Holiday Lights at Brevard Zoo?', 'On select nights from November 20, 2026 to January 2, 2027, 6 to 9 pm. It has its own tickets, separate from a daytime zoo visit; the zoo&rsquo;s page has the nights and prices.'),
            ('Which towns does this guide cover?', 'Melbourne, Viera and Palm Bay in south Brevard, and Cocoa, Rockledge, Merritt Island, Cocoa Beach and Titusville to the north. Orlando and Port Saint Lucie have their own guides.'),
            ('What is free at Christmas on the Space Coast?', 'Melbourne&rsquo;s Christmas parade, the Cocoa and Rockledge parade and festival, Christmas Wonderland and the Family Christmas Extravaganza in Palm Bay, and the Rockledge Gardens gnome hunt are free.')]
EXTRA_SQL = []
