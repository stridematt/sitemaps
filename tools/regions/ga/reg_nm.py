from ev_ga_all import pick
from reg_ga_base import GA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('nm'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the north suburbs are searched by town and by their parades. Town pages:
# Cumming 541 impressions (20 clicks), Roswell 256, Alpharetta 213, Milton 113, Dunwoody 99, Lawrenceville 97, Duluth 94.
# By query: "cumming christmas parade" (72 with the 2026 form), "alpharetta christmas events", "lilburn tree lighting" (past),
# "duluth christmas train" 295 and "lawrenceville cookie tour 2026" 469 (both past or on the Atlanta guide). Dunwoody Holiday
# Lights' own page ranks (414 impressions, 8 clicks at 7.2) and Avalon on Ice is an Atlanta guide card: both stay their own
# (guideSkip). The title names Roswell, Alpharetta and Cumming; the guide leads with the Alpharetta Winter Parade (the guide
# description names one parade, and Alpharetta's scores first), the weekend page with the City of Cumming Christmas Parade
# (December 12, checked on the city's page).
R = dict(GA, key='north-metro', lat=34.03, lng=-84.25, path=G.format('north-metro'), name='Roswell, Alpharetta and Cumming',
         short='Roswell', say='Roswell, Alpharetta and Cumming', **{'in': 'in Roswell, Alpharetta and Cumming'},
         h1='Christmas Events in Roswell, Alpharetta and Cumming for Kids, Families and Couples (2026)',
         seo_title='Roswell, Alpharetta and Cumming Christmas Events 2026',
         seo_desc='Christmas events in Roswell, Alpharetta, Cumming, Milton and Norcross: the Cumming Christmas Parade, Deck the Square and free carriage rides, each checked.',
         towns=['Roswell', 'Alpharetta', 'Cumming', 'Milton', 'Johns Creek', 'Dunwoody', 'Duluth', 'Norcross', 'Lilburn', 'Peachtree Corners', 'Sugar Hill'],
         picks=['city-of-cumming-christmas-parade-ga', 'alpharetta-winter-parade-ga', 'deck-the-square-in-roswell-ga', 'roswell-christkindlmarket-at-bulloch-hall-ga',
                'neighborhood-christmas-train-experience-norcross-ga', 'free-holiday-carriage-rides-in-downtown-norcross-ga', 'dunwoody-holiday-lights-at-brook-run-park-ga',
                'holiday-celebration-sugar-hill-ga', 'pancake-breakfast-with-santa-milton-ga', 'jingle-jog-and-nutcracker-holiday-brunch-at-the-hotel-at-avalon-alpharetta-ga',
                'the-nutcracker-presented-by-gwinnett-ballet-theatre-duluth-ga', 'lilburn-christmas-parade-ga'],
         nb=nb('north-metro'),
         faq_events=['city-of-cumming-christmas-parade-ga', 'alpharetta-winter-parade-ga', 'deck-the-square-in-roswell-ga', 'roswell-christkindlmarket-at-bulloch-hall-ga',
                     'neighborhood-christmas-train-experience-norcross-ga', 'santa-at-avalon-alpharetta-ga'])

LEDE = ('North of the Perimeter, Saturday, December 12 is parade day twice over. The Alpharetta Winter Parade comes down Canton Street at 5:30 pm, and half an hour earlier the City of Cumming&rsquo;s parade leaves Forsyth Central High School for the Fairgrounds, rain or shine. Lilburn marches that morning at 10. '
        'Between parades, Roswell keeps two free stops going all month: Deck the Square, with 50 community trees on Town Square into January, and the Christkindlmarket on the lawn at Bulloch Hall to December 23. In Norcross, kids run the trains themselves at the Neighborhood Christmas Train Experience, and the city&rsquo;s carriage rides are free on Thursday and Friday nights to December 18. '
        'We checked every listing on the host&rsquo;s own page, and anything already over has come off.')
WHO = [('With our kids', 'A curb spot on Canton Street for the <a href="/christmas-events/alpharetta-winter-parade-ga">Alpharetta Winter Parade</a>, then hot cocoa in downtown Alpharetta.'),
       ('With the grandparents and cousins', 'An evening at the <a href="/christmas-events/roswell-christkindlmarket-at-bulloch-hall-ga">Roswell Christkindlmarket</a>, where entry is free and Santa sits Fridays to Sundays from 4.'),
       ('Just the two of us', 'A <a href="/christmas-events/free-holiday-carriage-rides-in-downtown-norcross-ga">carriage ride through downtown Norcross</a> on a Thursday night, then dinner on the square.')]
HOW_H = 'How we&rsquo;d plan a north metro Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Roswell, Alpharetta and Milton sit along GA 400 in north Fulton, Cumming is farther up 400 in Forsyth County, and Duluth, Norcross and Lilburn are across in Gwinnett, so we would keep one side of the map per evening.',
       '<strong>Open a card</strong> for the hours, the cost, the ages, a map and our note. We only say free when the host says free.',
       '<strong>Watch the traffic on parade night.</strong> Cumming closes its route roads from about 4:30 pm on December 12, and Alpharetta&rsquo;s parade starts an hour later, so pick one parade and park early.']
BIG_P = 'Twelve north metro events we would plan the month around, from Canton Street in Alpharetta to the trains in Norcross. Every date comes from its host; tap a card for prices and our tip.'
FOUND_WHERE = 'in Roswell, Alpharetta, Cumming, Milton, Duluth, Norcross and Lilburn'
DAYS_H = 'Our perfect Christmas day in Roswell, Alpharetta and the north suburbs, three ways'
DAYS_P = 'A parade Saturday with our kids, a Roswell afternoon with the whole family, and a Norcross evening for two. Each linked stop opens its card.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Pancakes, ornaments and a parade', lede='Saturday, December 12, Milton, Roswell and Alpharetta.',
      stops=[('8 am', 'pancake-breakfast-with-santa-milton-ga', 'Pancake Breakfast with Santa', 'At Milton Fire Station 44; bring a new, unwrapped toy for the city&rsquo;s drive and come before the 9 am line.'),
             ('1 pm', 'kids-holiday-corner-at-mimosa-hall-roswell-ga', 'Kid&rsquo;s Holiday Corner at Mimosa Hall', 'Free ornaments and a story, ages 4 to 10, until 4 pm.'),
             ('5:30 pm', 'alpharetta-winter-parade-ga', 'Alpharetta Winter Parade', 'Floats and marching bands along Canton Street to the Community Center.')],
      x=f'Closer to Forsyth? The <a href="#{cid("city-of-cumming-christmas-parade-ga")}" data-card="">City of Cumming Christmas Parade</a> runs 5 to 7 pm the same night.'),
 dict(k='family', who='With the whole family', ti='Trees on the square, a market on the lawn', lede='Sunday, December 13, Roswell.',
      stops=[('Noon', 'deck-the-square-in-roswell-ga', 'Deck the Square', 'Fifty trees decorated by Roswell groups on Town Square, free to walk.'),
             ('4 pm', 'roswell-christkindlmarket-at-bulloch-hall-ga', 'Roswell Christkindlmarket', 'Free entry at Bulloch Hall; Santa photos from 4 to 7 pm and a children&rsquo;s train.')],
      x=f'Want a morning outing first? The <a href="#{cid("jingle-jog-and-nutcracker-holiday-brunch-at-the-hotel-at-avalon-alpharetta-ga")}" data-card="">Jingle Jog</a> at Avalon runs a one-mile family loop with Santa from 9 am.'),
 dict(k='couple', who='Just the two of us', ti='Carriages and lights in Norcross', lede='Thursday, December 17, Norcross. We&rsquo;d book the sitter early.',
      stops=[('6:30 pm', 'free-holiday-carriage-rides-in-downtown-norcross-ga', 'Free Holiday Carriage Rides', 'Board at Skin Alley behind 45 South Cafe; Thursdays tend to be quieter than Fridays.')],
      x=f'Rather a show? <a href="#{cid("the-nutcracker-presented-by-gwinnett-ballet-theatre-duluth-ga")}" data-card="">Gwinnett Ballet Theatre&rsquo;s Nutcracker</a> plays the Gas South Theater in Duluth.'),
]
TR_H = 'Christmas train rides near Roswell and Alpharetta'
TR_P = 'The closest real train is the Stone Mountain Christmas Scenic Railroad, about 45 minutes east, and the Blue Ridge Holiday Express is about an hour and a half up GA 400 and GA 515. For a small one, the Neighborhood Christmas Train Experience in Norcross lets kids run the layouts.'
TRAINS = trains('Santa trains near the north suburbs', ['stonemountain', 'blueridge', 'cordele'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Roswell, Alpharetta and Cumming with kids December 26 to 30, 2026'
BREAK_P = 'Deck the Square stays up in Roswell until January 2, the Dunwoody lights run to New Year&rsquo;s Eve, and the Norcross train layouts open again on December 31.'
BREAK = auto_break(E)
CALM_P = 'For a quieter outing, the Forsyth County library programs in Cumming are short and free to drop into, and Mimosa Hall&rsquo;s holiday corner in Roswell is planned for ages 4 to 10.'
CALM = auto_calm(E)
NEAR = nb('north-metro')
HIST = dict(h='The story of Christmas in the north suburbs',
            lede='The towns along GA 400 keep their Christmas on their old main streets: Canton Street in Alpharetta, Town Square and Bulloch Hall in Roswell, and Tribble Gap Road in Cumming.',
            steps=[('Roswell', 'Bulloch Hall', 'Historic Bulloch Hall on Bulloch Avenue hosts a German-style Christmas market on its front lawn, run with the City of Roswell.'),
                   ('Alpharetta', 'The Winter Parade', 'The Rotary Club of Alpharetta runs the parade along Canton Street with a focus on the city&rsquo;s young people.'),
                   ('Cumming', 'A parade to the Fairgrounds', 'The city&rsquo;s parade runs from Forsyth Central High School down Tribble Gap and Castleberry Road.'),
                   ('2026', 'This year', 'Roswell sets 50 community trees on Town Square for Deck the Square, through January 2.')],
            today=[('City of Cumming Christmas Parade', 'Saturday, December 12, 5 to 7 pm.'), ('Alpharetta Winter Parade', 'Saturday, December 12, 5:30 pm.'),
                   ('Roswell Christkindlmarket', 'Daily to December 23, free entry.'), ('Deck the Square', 'Roswell Town Square, to January 2.'),
                   ('Neighborhood Christmas Train Experience', 'Norcross, December 12, 13, 18, 19, 20 and 31.')],
            kid='At Deck the Square, try to find the tree decorated by the Chattahoochee Nature Center, then pick your own favorite of the 50.')
HIST_FAQ = [('When is the Cumming Christmas Parade in 2026?', 'Saturday, December 12, 2026, from 5 to 7 pm, rain or shine. It leaves Forsyth Central High School, travels down Tribble Gap and Castleberry Road through downtown Cumming and finishes at the Cumming Fairgrounds.'),
            ('When is the Alpharetta Winter Parade?', 'Saturday, December 12, 2026, starting at 5:30 pm on Canton Street, from Innovation Academy to the Alpharetta Community Center. The Rotary Club of Alpharetta hosts it.'),
            ('Which towns does this guide cover?', 'Roswell, Alpharetta, Milton, Johns Creek, Cumming, Dunwoody, Duluth, Norcross, Lilburn, Peachtree Corners and Sugar Hill. Atlanta, Sandy Springs and Brookhaven are on our Atlanta guide.'),
            ('Is there a Christmas train near Alpharetta?', 'The Stone Mountain Christmas Scenic Railroad and the Blue Ridge Holiday Express are the closest Santa trains, and the Neighborhood Christmas Train Experience in Norcross has model trains kids can run. Our Georgia train guide has every ride.')]
EXTRA_SQL = []
