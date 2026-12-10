from ev_ct_all import pick
from reg_ct_base import CT, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('nh'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the New Haven town page had 886 impressions (37 clicks at 6.6) and East Haven 77.
# The area's events that already rank keep their searches (guideSkip): the North Pole Express (its event page 6,863 impressions,
# 57 clicks at 8.2, and its ride page 2,549; "polar express essex" and its variants are the biggest train searches in the state),
# Winterfair (362, 13 clicks at 6.9), the American Flyer train show (110, 9 clicks at 5.5), the Chapel Street ice carving (72, 5
# clicks at 4.8) and Next Stop, Santa (174, 7 clicks at 7.0; its ride page 195). The title names New Haven; the guide leads with
# the New Haven Symphony&rsquo;s Holiday Extravaganza (25 impressions at 8.2: nothing of ours wins it), the weekend page with New
# Haven Ballet&rsquo;s Nutcracker (December 11 to 13).
R = dict(CT, key='new-haven-shoreline', lat=41.32, lng=-72.85, path=G.format('new-haven-shoreline'), name='New Haven and the Shoreline',
         short='New Haven', say='New Haven and the Shoreline', **{'in': 'in New Haven and along the Shoreline'},
         h1='Christmas Events in New Haven and the Shoreline for Kids, Families and Couples (2026)',
         seo_title='New Haven Christmas Events for Kids and Families 2026',
         seo_desc='Christmas events in New Haven, East Haven, Hamden, West Haven, Wallingford and Essex: the Symphony&rsquo;s Holiday Extravaganza, two Nutcrackers and free Saturdays downtown.',
         towns=['New Haven', 'East Haven', 'West Haven', 'Hamden', 'Wallingford', 'Shelton', 'Essex'],
         picks=['holiday-extravaganza-new-haven-symphony-orchestra-ct', 'the-nutcracker-new-haven-ballet-ct', 'the-hip-hop-nutcracker-new-haven-ct',
                'north-pole-express-at-essex-steam-train-ct', 'next-stop-santa-trolley-rides-east-haven-ct', 'twas-the-night-before-wallingford-ct',
                'saturdays-of-holiday-cheer-community-choral-concert-and-baby-toy-new-haven-ct', 'winterfair-new-havens-holiday-market-ct', 'a-c-gilberts-american-flyer-train-show-hamden-ct',
                'chapel-street-ice-carving-demonstrations-new-haven-ct', 'storytelling-and-selfies-with-santa-and-mrs-claus-new-haven-ct', 'christmastime-family-day-at-the-mcgivney-pilgrimage-center-new-haven-ct'],
         nb=nb('new-haven-shoreline'),
         faq_events=['holiday-extravaganza-new-haven-symphony-orchestra-ct', 'the-nutcracker-new-haven-ballet-ct', 'the-hip-hop-nutcracker-new-haven-ct',
                     'saturdays-of-holiday-cheer-community-choral-concert-and-baby-toy-new-haven-ct', 'twas-the-night-before-wallingford-ct', 'christmastime-family-day-at-the-mcgivney-pilgrimage-center-new-haven-ct'])

LEDE = ('New Haven keeps its Christmas within walking distance of the Green. The Shops at Yale fill Chapel Street and Broadway with free Saturdays: ice carvers, strolling carolers in old costume, a crafts room, and Santa and Mrs. Claus on a throne for free photos on December 12. '
        'The Shubert has New Haven Ballet&rsquo;s Nutcracker on December 11 to 13 and The Hip Hop Nutcracker on December 22, and the New Haven Symphony plays its Holiday Extravaganza at Woolsey Hall on the 20th. '
        'Out from the city there are trolleys to Santa in East Haven, American Flyer trains to run yourself at the Eli Whitney Museum in Hamden, Cirque du Soleil in Wallingford and the North Pole Express up the river in Essex. '
        'Every event here was checked on its host&rsquo;s site, and past dates are gone from the page.')
WHO = [('With our kids', 'A ride on <a href="/christmas-events/next-stop-santa-trolley-rides-east-haven-ct">Next Stop, Santa</a>, a heated trolley to Santa at the Shore Line Trolley Museum in East Haven.'),
       ('With the grandparents and cousins', 'A Sunday matinee of the New Haven Symphony&rsquo;s <a href="/christmas-events/holiday-extravaganza-new-haven-symphony-orchestra-ct">Holiday Extravaganza</a> at Woolsey Hall, sing-alongs included.'),
       ('Just the two of us', 'Cirque du Soleil&rsquo;s <a href="/christmas-events/twas-the-night-before-wallingford-ct">&rsquo;Twas the Night Before</a> at the Toyota Oakdale Theatre in Wallingford, about 85 minutes.')]
HOW_H = 'How we&rsquo;d plan a New Haven Christmas with this guide'
HOW = ['<strong><a href="#find">Start with downtown</a></strong>. The Shubert, Woolsey Hall, Chapel Street and Broadway are a few blocks apart, so a December Saturday in New Haven can be done on foot from one garage.',
       '<strong>Save the trains for a weekend morning.</strong> The trolley museum in East Haven is 15 minutes from the Green, the Eli Whitney Museum in Hamden about the same, and Essex about 40 minutes east on I-95.',
       '<strong>Open a card</strong> for its times, the price or free when the host says so, ages, a map and a note from us.']
BIG_P = 'Twelve to plan a New Haven December around, from the Shubert to the shoreline trolleys. Dates are the ones each host posted; open a card for the rest.'
FOUND_WHERE = 'in New Haven, East Haven, West Haven, Hamden, Wallingford, Shelton and Essex'
DAYS_H = 'Our perfect Christmas day in New Haven, three ways'
DAYS_P = 'December 12 and 13 has the most on: trolleys, trains and free Santa photos with our kids, a ballet matinee with everyone, and Cirque du Soleil for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Pancakes on the trolley line, model trains, Santa on Broadway', lede='Saturday, December 12, East Haven, Hamden and New Haven.',
      stops=[('8:30 am', 'pancake-breakfast-with-santa-east-haven-ct', 'Pancake Breakfast with Santa', 'At the Shore Line Trolley Museum, with a trolley ride after; reservations required.'),
             ('11 am', 'a-c-gilberts-american-flyer-train-show-hamden-ct', 'American Flyer Train Show', 'At the Eli Whitney Museum, where kids can drive a train on the layout.'),
             ('1 pm', 'saturdays-of-holiday-cheer-community-choral-concert-and-baby-toy-new-haven-ct', 'Saturdays of Holiday Cheer', 'Free photos with Santa and Mrs. Claus on Broadway Island, a craft and kettle corn, noon to 4.')],
      x=f'Missed the breakfast? <a href="#{cid("next-stop-santa-trolley-rides-east-haven-ct")}" data-card="">Next Stop, Santa</a> runs the trolley to Santa 11 am to 6 pm that day.'),
 dict(k='family', who='With the whole family', ti='Ice, carols and the Nutcracker', lede='Sunday, December 13, downtown New Haven.',
      stops=[('11 am', 'winterfair-new-havens-holiday-market-ct', 'Winterfair at Union Station', 'More than 30 local makers in the Great Hall, 11 to 4; come by train.'),
             ('Noon', 'strolling-connecticut-yuletide-carolers-new-haven-ct', 'Strolling Yuletide Carolers', 'On Sundays they sing along Broadway, noon to 3, free.'),
             ('1 pm', 'the-nutcracker-new-haven-ballet-ct', 'New Haven Ballet&rsquo;s Nutcracker', 'The 1 pm matinee at the Shubert, about two hours with an intermission.')],
      x=f'Little ones not ready for a ballet? <a href="#{cid("storytelling-and-selfies-with-santa-and-mrs-claus-new-haven-ct")}" data-card="">Storytelling with Santa and Mrs. Claus</a> at the Yale Bookstore runs 1 to 3 pm, free.'),
 dict(k='couple', who='Just the two of us', ti='Cirque du Soleil in Wallingford', lede='Saturday, December 12, Wallingford. We&rsquo;d book the sitter early.',
      stops=[('Evening', 'twas-the-night-before-wallingford-ct', '&rsquo;Twas the Night Before', 'Cirque du Soleil at the Toyota Oakdale Theatre; check the showtime when you pick seats.')],
      x=f'Rather stay downtown? Mike Rose&rsquo;s <a href="#{cid("mike-roses-one-man-a-christmas-carol-in-new-haven-ct")}" data-card="">one man A Christmas Carol</a> plays Lyric Hall on Sunday, December 13 at 7 pm.'),
]
TR_H = 'Christmas train and trolley rides near New Haven'
TR_P = 'Two of the state&rsquo;s best are close: the Shore Line Trolley Museum in East Haven runs Next Stop, Santa on December weekends, and the Essex Steam Train&rsquo;s North Pole Express leaves from Essex, about 40 minutes east. Thomaston&rsquo;s Naugatuck line is about 45 minutes north.'
TRAINS = trains('Santa trains and trolleys within an hour', ['trolley', 'essex', 'thomaston', 'northern', 'danbury'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in New Haven with kids December 26 to 30, 2026'
BREAK_P = 'The Shore Line Trolley Museum runs school vacation rides December 26 to 30, the American Flyer layout in Hamden opens December 28 to 30, and the McGivney Pilgrimage Center holds a free Christmastime Family Day on January 2.'
BREAK = auto_break(E)
CALM_P = 'For a quieter hour, the West Haven library storytimes are small, and the Holiday Craft Room on Chapel Street is drop-in, so you can leave when you need to.'
CALM = auto_calm(E) or [('Small and short', [('holiday-craft-room-pop-up-new-haven-ct', 'a drop-in craft room, free.')])]
NEAR = nb('new-haven-shoreline')
HIST = dict(h='The story of Christmas in New Haven',
            lede='New Haven&rsquo;s holiday traditions grew up around its trains, its theater and the Green, and you can still find all three in December.',
            steps=[('Hamden', 'American Flyer', 'The A.C. Gilbert Company made its American Flyer toy trains in New Haven; the Eli Whitney Museum sets up a four track layout every winter.'),
                   ('East Haven', 'The trolley line', 'The Shore Line Trolley Museum runs historic streetcars along the salt marsh, and in December they carry families to Santa.'),
                   ('College Street', 'The Shubert', 'New Haven Ballet dances The Nutcracker at the Shubert Theatre on College Street, December 11 to 13.'),
                   ('2026', 'This year', 'Cirque du Soleil brings &rsquo;Twas the Night Before to the Toyota Oakdale Theatre in Wallingford, December 10 to 13.')],
            today=[('Holiday Extravaganza', 'Woolsey Hall, Sunday, December 20, 3 pm.'), ('The Nutcracker', 'Shubert Theatre, December 11 to 13.'),
                   ('The Hip Hop Nutcracker', 'Shubert Theatre, Tuesday, December 22, 7 pm.'), ('Next Stop, Santa', 'East Haven, weekends to December 20.'),
                   ('Saturdays of Holiday Cheer', 'Broadway Island, Saturday, December 12, noon to 4, free.')],
            kid='At the American Flyer show in Hamden, one engine carries a tiny camera: watch the screen and you can see the trip from the engineer&rsquo;s seat.')
HIST_FAQ = [('When is the New Haven Symphony&rsquo;s Holiday Extravaganza in 2026?', 'Sunday, December 20, 2026, at 3 pm at Woolsey Hall in New Haven, with a guest from the North Pole. The orchestra also plays it at Shelton High School on Saturday, December 19 at 3 pm, where adult tickets start at $15 and kids under 18 go free with an adult ticket.'),
            ('When is New Haven Ballet&rsquo;s Nutcracker?', 'At the Shubert Theatre on Friday, December 11 at 7 pm, Saturday, December 12 at 1 and 5 pm, and Sunday, December 13 at 1 pm. It runs about 1 hour 55 minutes with a 20 minute intermission.'),
            ('Which towns does this guide cover?', 'New Haven, East Haven, West Haven, Hamden, Wallingford, Shelton and Essex. Meriden, Middletown and Mystic are on our Connecticut state guide, and Stamford and Hartford have guides of their own.'),
            ('Is there a Christmas train near New Haven?', 'Yes. The Shore Line Trolley Museum in East Haven runs Next Stop, Santa on December weekends through December 20, and the Essex Steam Train runs the North Pole Express about 40 minutes east. Our Connecticut train guide has every ride.')]
EXTRA_SQL = []
