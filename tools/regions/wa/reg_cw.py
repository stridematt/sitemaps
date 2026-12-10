from ev_wa_all import pick
from reg_wa_base import WA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('cw'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): Central Washington is searched for Leavenworth above all: the Village of Lights
# event page (~740 impressions, 8 clicks at position 7.3: that page keeps it, guideSkip), the Leavenworth town page (~690),
# "christmas train to leavenworth" and its wordings (~300, no such train on our list), Leavenworth lights and tree lighting
# (~130); then the Yakima and Selah parades (~150, past), the Mid-Columbia Ballet Nutcracker in Richland (~490 on its event
# page) and the Tri-Cities boat parade (past). "Leavenworth" leads the title. The guide leads with Christmastown at the
# Festhalle; the weekend page with Leavenworth Village Voices.
R = dict(WA, key='central-washington', lat=46.9, lng=-120.3, path=G.format('central-washington'), name='Leavenworth and Central Washington',
         short='Leavenworth', say='Leavenworth and Central Washington', **{'in': 'in Leavenworth and Central Washington'},
         h1='Christmas Events in Leavenworth and Central Washington for Kids, Families and Couples (2026)',
         seo_title='Leavenworth Christmas Events 2026: Yakima to the Tri-Cities',
         seo_desc='Christmas events in Leavenworth and Central Washington: Christmastown at the Festhalle, the Yakima drive-thru lights and Toy Train Christmas in Toppenish.',
         towns=['Leavenworth', 'Wenatchee', 'Yakima', 'Union Gap', 'Toppenish', 'Richland', 'Kennewick', 'Pasco', 'Benton City'],
         picks=['village-of-lights-christmastown-leavenworth-wa', 'christmastown-at-the-festhalle-kids-crafts-story-time-leavenworth-wa',
                'photos-with-santa-and-mrs-claus-at-christmastown-leavenworth-wa', 'live-holiday-music-at-the-gazebo-and-strolling-carolers-leavenworth-wa',
                'leavenworth-village-voices-christmas-in-the-mountains-wa', '7th-annual-drive-thru-holiday-light-fest-yakima-wa',
                'toy-train-christmas-at-the-northern-pacific-railway-museum-toppenish-wa', 'yakima-valley-museum-holiday-lights-extravaganza-wa',
                'old-town-lighted-christmas-parade-union-gap-wa', 'mid-columbia-ballet-the-nutcracker-richland-wa', 'benton-city-winterfest-wa',
                'santa-and-mrs-claus-cruises-richland-wa'],
         nb=nb('central-washington'),
         faq_events=['christmastown-at-the-festhalle-kids-crafts-story-time-leavenworth-wa', 'live-holiday-music-at-the-gazebo-and-strolling-carolers-leavenworth-wa',
                     '7th-annual-drive-thru-holiday-light-fest-yakima-wa', 'toy-train-christmas-at-the-northern-pacific-railway-museum-toppenish-wa',
                     'mid-columbia-ballet-the-nutcracker-richland-wa', 'benton-city-winterfest-wa'])

LEDE = ('Over the mountains, Leavenworth is the Christmas town of Washington: Christmastown runs from November 27 to December 24 around the Front Street Park gazebo and the Festhalle, with free music, carolers, Santa and Mrs. Claus, and crafts and story time for the kids. '
        'Further south, Yakima has a drive-thru light fest and a museum full of decorated trees, Toppenish fills its 1911 depot with toy trains, and the Tri-Cities have the Mid-Columbia Ballet&rsquo;s Nutcracker and Santa on a Columbia River cruise. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'Crafts, letters to Santa and story time at 1 and 3 pm at <a href="/christmas-events/christmastown-at-the-festhalle-kids-crafts-story-time-leavenworth-wa">Christmastown at the Festhalle</a>, free entry.'),
       ('With the grandparents and cousins', 'Toy trains in the old depot at <a href="/christmas-events/toy-train-christmas-at-the-northern-pacific-railway-museum-toppenish-wa">Toy Train Christmas</a> in Toppenish.'),
       ('Just the two of us', 'An evening concert by <a href="/christmas-events/leavenworth-village-voices-christmas-in-the-mountains-wa">Leavenworth Village Voices</a>, the choir in its 44th year.')]
HOW_H = 'How we&rsquo;d plan a Central Washington Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. This guide covers Leavenworth and Wenatchee, the Yakima Valley and the Tri-Cities, which are far apart, so pick one area for the day.',
       '<strong>Open an event</strong>. Each card carries times, prices, ages and the map, plus our note for parents and a calendar button.',
       '<strong>Go to Leavenworth on a weekday if you can.</strong> The Chamber says weekdays are easier for parking, and the gazebo music, Santa and the Festhalle crafts run every day until Christmas Eve.']
BIG_P = 'The twelve we would build a Central Washington December around, from Leavenworth to the Tri-Cities. Each date matches the organizer&rsquo;s site; tap a card for prices and our note.'
FOUND_WHERE = 'in Leavenworth, Wenatchee, Yakima, Union Gap, Toppenish, Richland, Kennewick, Pasco and Benton City'
DAYS_H = 'Our perfect Christmas day in Central Washington, three ways'
DAYS_P = 'A Saturday in Leavenworth with our kids, a Sunday in the Yakima Valley with the whole family, and a Leavenworth evening for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Christmastown from noon to dark', lede='Saturday, December 12, Leavenworth.',
      stops=[('Noon', 'photos-with-santa-and-mrs-claus-at-christmastown-leavenworth-wa', 'Santa and Mrs. Claus at Christmastown', 'No charge; Santa starts on Front Street near the gazebo.'),
             ('1 pm', 'christmastown-at-the-festhalle-kids-crafts-story-time-leavenworth-wa', 'Christmastown at the Festhalle', 'Story time at 1 and 3 pm, crafts and letters to Santa.')],
      x=f'Staying for the evening? The <a href="#{cid("live-holiday-music-at-the-gazebo-and-strolling-carolers-leavenworth-wa")}" data-card="">gazebo music</a> plays until 6 pm on weekends.'),
 dict(k='family', who='With the whole family', ti='Toy trains, a parade and the light fest', lede='Sunday, December 13, Toppenish, Union Gap and Yakima.',
      stops=[('10 am', 'toy-train-christmas-at-the-northern-pacific-railway-museum-toppenish-wa', 'Toy Train Christmas in Toppenish', '$10 adults, $7 kids 12 and under.'),
             ('6 pm', 'old-town-lighted-christmas-parade-union-gap-wa', 'Old Town Lighted Christmas Parade', 'Steps off at 6 pm and lasts about an hour.')],
      x=f'Rather stay in the car? The <a href="#{cid("7th-annual-drive-thru-holiday-light-fest-yakima-wa")}" data-card="">Drive-Thru Holiday Light Fest</a> in Yakima is $18 a car, 5 to 9 pm.'),
 dict(k='couple', who='Just the two of us', ti='A choir concert in Leavenworth', lede='Saturday, December 12, at 7 pm. We&rsquo;d book the sitter early.',
      stops=[('Evening', 'village-of-lights-christmastown-leavenworth-wa', 'A walk under the Village of Lights', 'Front Street Park and the Festhalle, free.'),
             ('7 pm', 'leavenworth-village-voices-christmas-in-the-mountains-wa', 'Leavenworth Village Voices: Christmas in the Mountains', '$20, with the Bavarian Brass quartet.')],
      x=f'Another night? <a href="#{cid("magical-strings-celtic-yuletide-leavenworth-wa")}" data-card="">Magical Strings: Celtic Yuletide</a> plays December 17 and 18.'),
]
TR_H = 'Christmas train rides near Central Washington'
TR_P = 'Many people search for a Christmas train to Leavenworth; none is on our Washington list this year. The closest Santa trains with seats are in Reardan, west of Spokane, and Elbe, near Mt. Rainier, and Toppenish has its toy trains.'
TRAINS = trains(['reardan', 'elbe'], [], 'One east of the mountains and one west.')
BREAK_H = 'Things to do in Central Washington with kids December 26 to 30, 2026'
BREAK_P = 'Most of Christmastown ends on Christmas Eve; the Yakima Valley Museum&rsquo;s decorated trees stay up until December 27.'
BREAK = auto_break(E)
CALM_P = 'The Mid-Columbia Ballet has a sensory friendly Nutcracker on December 13 at 4:30 pm, with pre-registration, and the Leavenworth Chamber says weekdays are easier for parking.'
CALM = auto_calm(E) or [('Sensory friendly', [('mid-columbia-ballet-the-nutcracker-richland-wa', 'a sensory friendly performance on December 13 at 4:30 pm.')])]
NEAR = nb('central-washington')
HIST = dict(h='The story of Christmas in Central Washington',
            lede='Leavenworth Village Voices is in its 44th year, and the Northern Pacific Railway Museum&rsquo;s depot in Toppenish dates from 1911.',
            steps=[('44 years', 'Leavenworth Village Voices', 'The choir sings sacred and secular Christmas music from around the globe, with the Bavarian Brass quartet.'),
                   ('1911', 'The Toppenish depot', 'Toy Train Christmas fills the Northern Pacific Railway Museum&rsquo;s depot with G, HO and S scale layouts.'),
                   ('7 years', 'The Yakima drive-thru', 'The Drive-Thru Holiday Light Fest is in its 7th year, with Candyland and a North Pole mailbox for letters.'),
                   ('2026', 'This year', 'Christmastown runs November 27 to December 24, with the 133rd National Guard Band among the gazebo musicians.')],
            today=[('Christmastown at the Festhalle', 'free, through December 24.'), ('Village of Lights', 'Leavenworth, through December 24.'),
                   ('Drive-Thru Holiday Light Fest', 'Yakima, December 10 to 20.'), ('Toy Train Christmas', 'Toppenish, weekends to December 20.'),
                   ('Mid-Columbia Ballet: The Nutcracker', 'Richland, December 10 to 14.')],
            kid='At the Festhalle in Leavenworth, there are Santa costumes from around the world to see, and you can mail your letter to Santa right there.')
HIST_FAQ = [('When is Christmastown in Leavenworth in 2026?', 'November 27 to December 24, 2026, around the Front Street Park gazebo and the Leavenworth Festhalle. The Festhalle is open noon to 4 pm Sunday to Thursday and noon to 6 pm Friday and Saturday, with free entry.'),
            ('When is the Yakima Drive-Thru Holiday Light Fest?', 'Nightly December 10 to 20, 2026, from 5 to 9 pm, with gates open at 4:30. General entry is $18 per car, truck or SUV through Gate 15 on Pacific Ave.'),
            ('Which towns does this guide cover?', 'Leavenworth, Cashmere, Wenatchee, Yakima, Union Gap, Selah, Toppenish, Richland, Kennewick, Pasco and Benton City. Spokane is on our Washington state guide.'),
            ('Is there a Christmas train to Leavenworth?', 'Not on our Washington Christmas train list this year. The closest Santa trains with seats are the Inland Northwest Rail Museum&rsquo;s in Reardan on December 12 and 19, and the Mt. Rainier Scenic Railroad in Elbe.')]
EXTRA_SQL = []
