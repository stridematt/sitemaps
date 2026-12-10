from ev_wi_all import pick
from reg_wi_base import WI, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('md'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the Madison town page is the biggest Wisconsin town page (2,741 impressions,
# 150 clicks). Searches by name: Henry Vilas Zoo Lights (event page 577), Santa on State (213), Cabela&rsquo;s Santa (349),
# the New Glarus Christkindli market (207, over Dec 6), "madison christmas parade" (mostly Madison, Mississippi and
# Connecticut). The guide leads with Zoo Lights, the weekend page with Olbrich&rsquo;s Holiday Express.
R = dict(WI, key='madison', lat=43.07, lng=-89.40, path=G.format('madison'), name='Madison and Dane County',
         short='Madison', say='Madison', **{'in': 'in Madison and Dane County'},
         h1='Christmas Events in Madison and Dane County for Kids, Families and Couples (2026)',
         seo_title='Madison Christmas Events 2026: Zoo Lights, Olbrich, Santa',
         seo_desc='Christmas in Madison: Henry Vilas Zoo Lights, the Holiday Express at Olbrich, Santa on State, the Overture Nutcracker and free lights in Waunakee and Fitchburg.',
         towns=['Madison', 'Monona', 'Fitchburg', 'Verona', 'Middleton', 'Cross Plains', 'Waunakee', 'Sun Prairie', 'Mount Horeb', 'Blue Mounds', 'New Glarus', 'Spring Green'],
         picks=['zoo-lights-madison-wi', 'holiday-express-model-train-and-flower-show-at-olbrich-botanical-madison-wi', 'santa-on-state-madison-wi',
                'madison-ballets-the-nutcracker-at-overture-hall-wi', 'christkindlmarket-verona-at-century-school-park-wi', 'cave-of-lights-at-cave-of-the-mounds-blue-mounds-wi',
                'waunakee-rotary-lights-wi', 'fitchburg-holiday-lights-tour-and-jubilee-wi', 'the-pigeon-gets-a-big-time-holiday-extravaganza-at-childrens-theater-wi',
                'new-glarus-adventsfenster-life-size-advent-calendar-wi', 'mount-horeb-trollidays-wi', 'santas-wonderland-at-cabelas-cabelas-stores-in-sun-prairie-and-richfield-wi'],
         nb=nb('madison'),
         faq_events=['zoo-lights-madison-wi', 'holiday-express-model-train-and-flower-show-at-olbrich-botanical-madison-wi', 'santa-on-state-madison-wi',
                     'christkindlmarket-verona-at-century-school-park-wi', 'waunakee-rotary-lights-wi', 'cave-of-lights-at-cave-of-the-mounds-blue-mounds-wi'])

LEDE = ('Madison does December between the lakes and the Capitol. Henry Vilas Zoo lights its paths with Santa and the carousel thrown in, Olbrich&rsquo;s conservatory runs model trains through a flower show, '
        'and Santa takes a storefront window on State Street a few doors from Overture, where the ballet&rsquo;s Nutcracker and A Christmas Carol play the same weekends. '
        'Around the county there are free lights in Waunakee and Fitchburg, a German market in Verona, trolls in Mount Horeb&rsquo;s windows and a lit cave in Blue Mounds. We checked every listing with its host and left off what is over or sold out.')
WHO = [('With our kids', f'A Saturday afternoon on <a href="/christmas-events/santa-on-state-madison-wi">State Street with Santa</a>, then dinner and the <a href="/christmas-events/zoo-lights-madison-wi">Zoo Lights</a> carousel.'),
       ('With the grandparents and cousins', 'A slow morning at the <a href="/christmas-events/holiday-express-model-train-and-flower-show-at-olbrich-botanical-madison-wi">Holiday Express at Olbrich</a>: indoors, warm and $10.'),
       ('Just the two of us', 'An evening <a href="/christmas-events/madison-ballets-the-nutcracker-at-overture-hall-wi">Nutcracker at Overture Hall</a>, and a drive home past the Waunakee Rotary Lights.')]
HOW_H = 'How we&rsquo;d use this guide around Madison'
HOW = ['<strong><a href="#find">Start with a town</a></strong>. Most of the list is in Madison and Monona; Fitchburg and Verona are south, Middleton, Cross Plains and Waunakee north and west, and Mount Horeb, Blue Mounds and New Glarus make a southwest day trip.',
       '<strong>Open a card</strong> for its dates, prices, ages and a map, plus our note and a button that saves it to your calendar.',
       '<strong>Daylight indoors, evenings outdoors.</strong> Olbrich and the theaters fill the cold afternoons; the zoo, Waunakee and Fitchburg all light up after 4:30.']
BIG_P = 'The twelve we would build a Madison December around, from the zoo&rsquo;s lights to the troll windows in Mount Horeb. Dates are the hosts&rsquo; own; each card has the price and our note.'
FOUND_WHERE = 'in Madison, Monona, Fitchburg, Verona, Middleton, Waunakee, Sun Prairie, Mount Horeb, Blue Mounds, New Glarus and Spring Green'
DAYS_H = 'Three ways to spend a Christmas Saturday around Madison'
DAYS_P = 'A zoo and lights day with our kids, a southwest county loop with the whole family, and a theater evening for the two of us. Linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Trains, skates and the zoo after dark', lede='Saturday, December 12, Madison and Monona.',
      stops=[('10 am', 'holiday-express-model-train-and-flower-show-at-olbrich-botanical-madison-wi', 'Holiday Express at Olbrich', 'Model trains through the flower show; $10, 10 am to 4 pm.'),
             ('1 pm', 'skate-with-santa-at-lake-ridge-bank-river-rink-monona-wi', 'Skate with Santa in Monona', 'On the outdoor rink in Grand Crossing Park, 1 to 4 pm.'),
             ('4:30 pm', 'zoo-lights-madison-wi', 'Zoo Lights at Henry Vilas Zoo', '$12, with the carousel and Santa photos included.')],
      x=f'Rather an early start? <a href="#{cid("breakfast-with-santa-at-henry-vilas-zoo-madison-wi")}" data-card="">Breakfast with Santa at Henry Vilas Zoo</a> has seatings from 8:30 that morning.'),
 dict(k='family', who='With the whole family', ti='A cave, a market and the trolls', lede='Sunday, December 13, west and south of Madison.',
      stops=[('10 am', 'cave-of-lights-at-cave-of-the-mounds-blue-mounds-wi', 'Cave of Lights in Blue Mounds', 'Every regular tour has the lights this season.'),
             ('Midday', 'mount-horeb-trollidays-wi', 'Mount Horeb Trollidays', 'Troll scenes in the downtown windows, with a scavenger hunt map.'),
             ('3 pm', 'christkindlmarket-verona-at-century-school-park-wi', 'Christkindlmarket Verona', 'Reindeer, Santa and skating; $5 online, 3 to 6 pm.')],
      x=f'Short on time? <a href="#{cid("waunakee-rotary-lights-wi")}" data-card="">Waunakee Rotary Lights</a> is free and open nightly from 5.'),
 dict(k='couple', who='Just the two of us', ti='Santa&rsquo;s window and the ballet', lede='Saturday, December 19, downtown Madison.',
      stops=[('3 pm', 'santa-on-state-madison-wi', 'Santa on State', 'A walk past the storefront workshop, 3 to 6 pm.'),
             ('7 pm', 'madison-ballets-the-nutcracker-at-overture-hall-wi', 'The Nutcracker at Overture Hall', 'Madison Ballet with Tchaikovsky&rsquo;s score.')],
      x=f'Prefer Dickens? <a href="#{cid("a-christmas-carol-at-childrens-theater-of-madison-wi")}" data-card="">A Christmas Carol</a> plays the Capitol Theater next door at 7 the same night.'),
]
TR_H = 'Christmas train rides near Madison'
TR_P = 'The closest Santa trains run at Mid-Continent Railway Museum in North Freedom, near Baraboo, and on the old interurban line at East Troy; Olbrich&rsquo;s model trains are the in-town fix.'
TRAINS = trains('Santa trains within a drive of Madison', [TRAIN_ROWS['north-freedom'], TRAIN_ROWS['east-troy'], TRAIN_ROWS['green-bay']],
                'Mid-Continent near Baraboo, the East Troy Railroad Museum, and The Polar Express in Green Bay.')
BREAK_H = 'Things to do around Madison with kids December 26 to 30, 2026'
BREAK_P = 'Olbrich&rsquo;s Holiday Express runs to January 3, Cave of Lights to January 31, and the Waunakee lights and the New Glarus windows to New Year&rsquo;s Eve.'
BREAK = auto_break(E)
CALM_P = 'The Pigeon&rsquo;s December 12 matinee at 1 pm is sensory friendly, and the library programs in Madison and Spring Green are an hour or less.'
CALM = auto_calm(E)
NEAR = nb('madison')
HIST = dict(h='Christmas around Madison, the way the towns keep it',
            lede='Several of Dane County&rsquo;s December traditions come from the towns themselves: a Swiss village, a troll town and a Rotary club.',
            steps=[('20 years and more', 'Waunakee Rotary Lights', 'The Rotary Club of Waunakee has put on its display in Village Park for more than 20 years.'),
                   ('Mount Horeb', 'Trollidays', 'The town known for its troll statues puts trolls in its December shop windows, with a scavenger hunt map.'),
                   ('New Glarus', 'The Adventsfenster', 'The village becomes a life-size Advent calendar, one window revealed each evening at 6.'),
                   ('2026', 'This year', 'Olbrich&rsquo;s Holiday Express theme is &ldquo;Gnome for the Holidays,&rdquo; December 5 to January 3.')],
            today=[('Zoo Lights', 'Henry Vilas Zoo, weekend evenings.'), ('Holiday Express', 'Olbrich Botanical Gardens, to January 3.'),
                   ('Santa on State', 'State Street, December weekends.'), ('Waunakee Rotary Lights', 'Village Park, nightly to December 31.'),
                   ('Cave of Lights', 'Blue Mounds, to January 31.')],
            kid='At the New Glarus Adventsfenster, kids can count the windows: a new one opens every evening of December.')
HIST_FAQ = [('How much is Zoo Lights at Henry Vilas Zoo?', 'General admission is $12, and four tickets are $40. Every ticket includes unlimited carousel rides and pictures with Santa.'),
            ('When is the Olbrich Holiday Express?', 'December 5, 2026 to January 3, 2027, 10 am to 4 pm, with late nights to 8 pm on Thursdays, December 10 and 17. It closes at 2 pm on December 24 and is closed December 25. Admission is $10.'),
            ('Which towns does this guide cover?', 'Madison, Monona, Fitchburg, Verona, Middleton, Cross Plains, Waunakee, DeForest, Sun Prairie, Stoughton, Mount Horeb, Blue Mounds, New Glarus and Spring Green.'),
            ('What is free at Christmas around Madison?', 'Santa on State, Santa Saturdays in Sun Prairie, the Waunakee Rotary Lights, the Fitchburg lights tour and the free photo at Cabela&rsquo;s in Sun Prairie.')]
EXTRA_SQL = []
