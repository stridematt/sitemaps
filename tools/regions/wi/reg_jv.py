from ev_wi_all import pick
from reg_wi_base import WI, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('jv'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): Home Run Holiday Lights in Beloit (event page 1,777 impressions, 32 clicks),
# "janesville christmas lights" (201, the Rotary Botanical Gardens show), past parades (Lake Geneva 393 + 309, Beloit,
# Edgerton, Elkhorn) and the East Troy Christmas trains (their ride page). The guide leads with Rotary Botanical Gardens,
# the weekend page with Home Run Holiday Lights. ("hamilton" and "milton keynes" rows are other places.)
R = dict(WI, key='janesville', lat=42.68, lng=-88.83, path=G.format('janesville'), name='Janesville, Beloit and Lake Geneva',
         short='Janesville', say='Janesville, Beloit and Lake Geneva', **{'in': 'in Janesville, Beloit and Lake Geneva'},
         h1='Christmas Events in Janesville, Beloit and Lake Geneva for Kids, Families and Couples (2026)',
         seo_title='Janesville Christmas Events 2026: Beloit, Lake Geneva, Edgerton',
         seo_desc='Christmas around Janesville: the Rotary Botanical Gardens light show, Home Run Holiday Lights in Beloit, free lights in Whitewater and Edgerton, and Santa breakfasts.',
         towns=['Janesville', 'Beloit', 'Edgerton', 'Milton', 'Whitewater', 'Lake Geneva'],
         picks=['holiday-light-show-at-rotary-botanical-gardens-janesville-wi', 'home-run-holiday-lights-at-abc-supply-stadium-beloit-wi', 'christmas-at-cravath-light-display-at-cravath-lakefront-park-whitewater-wi',
                'lights-of-central-park-drive-through-display-in-edgerton-wi', 'morning-with-santa-rotary-botanical-gardens-janesville-wi', 'christmas-traditions-twilight-tours-at-the-milton-house-museum-wi',
                'gingerbread-house-walk-at-grand-geneva-resort-lake-geneva-wi', 'breakfast-with-santa-at-timber-ridge-lodge-in-lake-geneva-wi', 'real-reindeer-for-christmas-at-cravath-lakefront-park-whitewater-wi',
                'santas-stories-at-the-lincoln-tallman-house-janesville-wi', 'swim-with-santa-at-whitewater-aquatic-and-fitness-center-wi', 'little-stars-big-countdown-new-years-eve-kids-ball-drop-at-abc-supply-beloit-wi'],
         nb=nb('janesville'),
         faq_events=['holiday-light-show-at-rotary-botanical-gardens-janesville-wi', 'home-run-holiday-lights-at-abc-supply-stadium-beloit-wi', 'christmas-at-cravath-light-display-at-cravath-lakefront-park-whitewater-wi',
                     'gingerbread-house-walk-at-grand-geneva-resort-lake-geneva-wi', 'christmas-traditions-twilight-tours-at-the-milton-house-museum-wi', 'little-stars-big-countdown-new-years-eve-kids-ball-drop-at-abc-supply-beloit-wi'])

LEDE = ('Rock County and the lakes south of it make a small-town December with two big light shows. '
        'Rotary Botanical Gardens in Janesville lights its gardens on select nights to January 2, and ABC Supply Stadium in Beloit puts over a million lights on the ballpark, with train rides and a kids&rsquo; ball drop on New Year&rsquo;s Eve. '
        'Around them: free lights in Whitewater and Edgerton, candlelit rooms at the Milton House, Santa stories at the Lincoln-Tallman House and a gingerbread walk at Grand Geneva. We checked every listing with its host and left off what is over or sold out.')
WHO = [('With our kids', f'<a href="/christmas-events/morning-with-santa-rotary-botanical-gardens-janesville-wi">Morning with Santa at Rotary Botanical Gardens</a> on December 12, then back the same night for the lights.'),
       ('With the grandparents and cousins', 'A carload through the free <a href="/christmas-events/lights-of-central-park-drive-through-display-in-edgerton-wi">Lights of Central Park</a> in Edgerton, then the ballpark lights in Beloit.'),
       ('Just the two of us', 'An afternoon at the <a href="/christmas-events/gingerbread-house-walk-at-grand-geneva-resort-lake-geneva-wi">Grand Geneva gingerbread walk</a> in Lake Geneva.')]
HOW_H = 'How we&rsquo;d use this guide around Janesville'
HOW = ['<strong><a href="#find">Choose a town</a></strong>. Janesville, Milton and Edgerton are close together on I-39; Beloit is 15 minutes south on the state line, and Whitewater and Lake Geneva are east toward Walworth County.',
       '<strong>Tap a card</strong> for hours, prices, ages and a map, plus our note and a calendar button.',
       '<strong>Lights at night, history by day.</strong> The Milton House and the Lincoln-Tallman House run daytime and twilight programs; the gardens, the ballpark and Cravath Lakefront Park light up after dark.']
BIG_P = 'The twelve we would plan a southern Wisconsin December around, from the botanical garden&rsquo;s lights to the ballpark in Beloit. Dates are the hosts&rsquo; own; open a card for prices and our note.'
FOUND_WHERE = 'in Janesville, Beloit, Edgerton, Milton, Whitewater and Lake Geneva'
DAYS_H = 'A Christmas day around Janesville, Beloit and Lake Geneva, three ways'
DAYS_P = 'A Janesville day with our kids, a lights loop through Whitewater and Beloit with the family, and a lake day for the two of us. Linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa in the gardens, history and lights', lede='Saturday, December 12, Janesville and Milton.',
      stops=[('9 am', 'morning-with-santa-rotary-botanical-gardens-janesville-wi', 'Morning with Santa at Rotary Botanical Gardens', 'Crafts, treats and a photo with Santa; $5 a person.'),
             ('10 am', 'santas-stories-at-the-lincoln-tallman-house-janesville-wi', 'Santa&rsquo;s Stories at the Lincoln-Tallman House', 'For kids under 10 with an adult; 10 or 11 am.'),
             ('4 pm', 'christmas-traditions-twilight-tours-at-the-milton-house-museum-wi', 'Twilight Tours at the Milton House', 'Rooms decorated the way Milton families did it from the 1850s; 4 to 7 pm.')],
      x=f'Or swim instead: <a href="#{cid("swim-with-santa-at-whitewater-aquatic-and-fitness-center-wi")}" data-card="">Swim with Santa in Whitewater</a> is 4:30 to 6:30 pm that evening, $5 a swimmer.'),
 dict(k='family', who='With the whole family', ti='Reindeer, then two light shows', lede='Thursday, December 17, Whitewater and Beloit.',
      stops=[('5 pm', 'real-reindeer-for-christmas-at-cravath-lakefront-park-whitewater-wi', 'Real Reindeer at Cravath Lakefront Park', 'Free to see them; 5 to 7 pm.'),
             ('After', 'christmas-at-cravath-light-display-at-cravath-lakefront-park-whitewater-wi', 'Christmas at Cravath', 'The free light display in the same park.'),
             ('7:30 pm', 'home-run-holiday-lights-at-abc-supply-stadium-beloit-wi', 'Home Run Holiday Lights in Beloit', 'Open 5 to 9 pm, about 40 minutes southwest.')],
      x=f'Closer to home? The <a href="#{cid("holiday-light-show-at-rotary-botanical-gardens-janesville-wi")}" data-card="">Rotary Botanical Gardens light show</a> is open that night too, 4:30 to 8:30 pm.'),
 dict(k='couple', who='Just the two of us', ti='Gingerbread by the lake', lede='Any day to December 31, Lake Geneva.',
      stops=[('Afternoon', 'gingerbread-house-walk-at-grand-geneva-resort-lake-geneva-wi', 'Gingerbread House Walk at Grand Geneva', 'Daily 8 am to 8 pm in the Brissago Foyer.')],
      x=f'With the kids on a Sunday morning, <a href="#{cid("breakfast-with-santa-at-timber-ridge-lodge-in-lake-geneva-wi")}" data-card="">Breakfast with Santa at Timber Ridge Lodge</a> runs 8 to 11:30 am on December 13 and 20.'),
]
TR_H = 'Christmas train rides near Janesville and Lake Geneva'
TR_P = 'The East Troy Railroad Museum runs daytime Christmas trains and Santa&rsquo;s evening trains in Walworth County, and the ballpark in Beloit has its own holiday train ride inside the light show.'
TRAINS = trains('Santa trains near southern Wisconsin', [TRAIN_ROWS['east-troy'], TRAIN_ROWS['north-freedom']],
                'East Troy&rsquo;s trains on the old interurban line, and Mid-Continent near Baraboo.')
BREAK_H = 'Things to do around Janesville with kids December 26 to 30, 2026'
BREAK_P = 'Rotary Botanical Gardens is open December 26 to 31 and January 2, the Beloit ballpark lights run to January 3, and Whitewater&rsquo;s Cravath lights stay up to January 6.'
BREAK = auto_break(E)
CALM_P = 'The library hours in Janesville, Beloit and Edgerton are short and small, and Santa&rsquo;s Stories at the Lincoln-Tallman House is for kids under 10.'
CALM = auto_calm(E)
NEAR = nb('janesville')
HIST = dict(h='Christmas in Rock County and around the lakes',
            lede='The region&rsquo;s December runs through its historic houses as much as its lights.',
            steps=[('1850s', 'The Milton House', 'The Milton House Museum decorates its rooms the way Milton families did from the 1850s on, for its new Christmas Traditions Twilight Tour.'),
                   ('Janesville', 'The Lincoln-Tallman House', 'The Rock County Historical Society holds Santa&rsquo;s Stories in the house on two December Saturdays.'),
                   ('Beloit', 'A ballpark of lights', 'ABC Supply Stadium has over one million lights, with walk-through paths on the field and the concourse.'),
                   ('2026', 'This year', 'Rotary Botanical Gardens&rsquo; light show opens on New Year&rsquo;s Eve for the first time.')],
            today=[('Holiday Light Show', 'Rotary Botanical Gardens, select nights to January 2.'), ('Home Run Holiday Lights', 'Beloit, to January 3.'),
                   ('Christmas at Cravath', 'Whitewater, to January 6.'), ('Lights of Central Park', 'Edgerton, to December 31.'),
                   ('Gingerbread House Walk', 'Grand Geneva, to December 31.')],
            kid='At Little Stars, Big Countdown in Beloit, kids count down to the new year at 7 pm, early enough for bedtime.')
HIST_FAQ = [('How much is the Rotary Botanical Gardens light show in Janesville?', 'The host lists $18 for adults and $5 for kids 3 to 12; 2 and under are free. Doors open at 4:30 pm, last admission is 8:30 and the lights go dark at 9.'),
            ('When is Home Run Holiday Lights in Beloit?', 'November 13, 2026 to January 3, 2027, 5 to 9 pm, at ABC Supply Stadium. The host&rsquo;s page has the prices.'),
            ('Which towns does this guide cover?', 'Janesville, Beloit, Edgerton, Milton, Whitewater, Lake Geneva and East Troy. Milwaukee&rsquo;s guide carries the East Troy Christmas trains.'),
            ('What is free at Christmas around Janesville?', 'Christmas at Cravath and the real reindeer in Whitewater, the Lights of Central Park in Edgerton and Santa at Dam Paradise.')]
EXTRA_SQL = []
