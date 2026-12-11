from ev_in_all import A, pick
from reg_in_base import IN, G, NAMES, INDY, SB, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# The state guide: Evansville, Lafayette and West Lafayette, Kokomo, Anderson, Muncie, Bloomington, Nashville, Terre Haute and
# Greensburg, and Northwest Indiana (Gary, Hammond, Crown Point, Valparaiso, Michigan City: 11 upcoming events after the
# recheck, under the 15-event floor for a region of its own), plus the biggest events of the three region guides (the same
# cards, the same checks). The Indianapolis and South Bend city guides keep their own cards; the weekend pool counts them.
REUSE = ['wild-lights-at-the-fort-wayne-zoo-in', 'festival-of-gingerbread-fort-wayne-in', 'carmel-christkindlmarkt-at-carter-green-in',
         'gaylor-electric-forest-of-lights-at-forest-park-noblesville-in', 'christmas-in-charlestown-charlestowns-christmas-city-in',
         'white-christmas-at-the-clark-county-indiana-museum-jeffersonville-in',
         # Pass 3 (Dec 10 2026): Evansville has its own guide (reg_ev.py); its two leads stay here as reused cards
         'ritzys-fantasy-of-lights-evansville-in', 'santa-land-evansville-in']
E = pick('in') + [e for s in REUSE for e in A if e['slug'] == s]
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): statewide searches are Christmas trains ("polar express train ride indiana" 541,
# the Indiana train guide 10,279 impressions), which belong to the train guide and the French Lick ride page. By place, the
# state guide's own towns: Evansville (734 impressions, 27 clicks on its town page), Terre Haute (638), Bloomington (418),
# Kokomo (317), Valparaiso (278), Muncie (268), Crown Point (176 and 203 on its weekend page), Lafayette (172), Anderson (145),
# Gary (100); /christmas-events/indiana had 190. Event pages that rank with clicks keep their names (guideSkip): Ritzy's
# Fantasy of Lights (7.6), the Michigan City Festival of Lights (7.2), Kokomo's City of Lights (7.1), the Christmas Story house
# in Hammond (6.5), the Lafayette Living Nativity (6.2), Christmas at the Seiberling (7.5) and Santa Land (3.4), plus every
# region guide's lead. The guide leads with Nights of Lights in Anderson (its page 11.4); the weekend page with Skate with
# Santa in Bloomington. The parades of Evansville, Kokomo, Lafayette, Anderson and Chesterton are over for 2026.
# Pass 3 (Dec 10 2026): Evansville moved to its own guide (reg_ev.py), which takes the Evansville town page; this page keeps
# Ritzy's Fantasy of Lights and Santa Land as reused cards and no longer names Evansville in its H1 or description.
NAV = dict(G=G, state='Indiana',
           regions=[('indianapolis', 'Indianapolis', 'Indianapolis, Greenwood, Avon, Plainfield, Brownsburg, Danville, Greenfield, Franklin and Lebanon', []),
                    ('hamilton-county', 'Carmel, Fishers and Hamilton County', 'Carmel, Fishers, Noblesville, Westfield and Zionsville', []),
                    ('fort-wayne', 'Fort Wayne and Northeast Indiana', 'Fort Wayne, New Haven and Pleasant Lake', []),
                    ('south-bend', 'South Bend', 'South Bend, Mishawaka, Notre Dame, Elkhart and Goshen', []),
                    ('southern-indiana', 'Clarksville and Southern Indiana', 'Clarksville, New Albany, Jeffersonville, Charlestown and Corydon', []),
                    ('evansville', 'Evansville', 'Evansville, on the Ohio River in the southwest corner', [])],
           here=['Lafayette', 'Kokomo', 'Anderson', 'Bloomington', 'Terre Haute', 'Crown Point', 'Valparaiso', 'Hammond'],
           here_name='Lafayette, Kokomo, Bloomington and Northwest Indiana',
           weekend='/indiana-events/best-christmas-activities/this-weekend',
           intro='Rally splits Indiana into two city guides, four area guides (Hamilton County, Fort Wayne, Southern Indiana and Evansville) and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(IN, key='indiana', lat=39.9, lng=-86.3, path=STATE, name='Indiana',
         short='Indiana', say='Indiana', around='across Indiana', area='Indiana', state=True, nav=NAV, **{'in': 'in Indiana'},
         h1='Christmas Events in Indiana for Kids, Families and Couples (2026): Lafayette, Kokomo, Bloomington and Every Region',
         seo_title='Indiana Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Indiana: Nights of Lights in Anderson, Skate with Santa in Bloomington, Christmas at the Seiberling and every region.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + INDY + '">Indianapolis</a>, <a href="' + SB + '">South Bend</a>, '
                     + f'<a href="{G.format("hamilton-county")}">Carmel, Fishers and Hamilton County</a>, <a href="{G.format("fort-wayne")}">Fort Wayne and Northeast Indiana</a> '
                     + f'<a href="{G.format("southern-indiana")}">Clarksville and Southern Indiana</a> and <a href="{G.format("evansville")}">Evansville</a>.</p>'),
         towns=['Lafayette', 'West Lafayette', 'Battle Ground', 'Delphi', 'Kokomo', 'Anderson', 'Bloomington', 'Terre Haute', 'Greensburg',
                'Crown Point', 'Valparaiso', 'Hammond', 'Gary', 'Merrillville', 'Lowell', 'Michigan City', 'Fort Wayne', 'Carmel', 'Noblesville', 'Charlestown', 'Jeffersonville', 'Evansville'],
         picks=['nights-of-lights-anderson-in', 'ritzys-fantasy-of-lights-evansville-in', 'christmas-at-the-seiberling-kokomo-in', 'lafayette-living-nativity-at-faith-church-in',
                'skate-with-santa-bloomington-in', 'santa-land-evansville-in', 'a-christmas-story-comes-home-hammond-in', 'festival-of-lights-celebration-and-parade-michigan-city-in',
                'wild-lights-at-the-fort-wayne-zoo-in', 'carmel-christkindlmarkt-at-carter-green-in', 'gaylor-electric-forest-of-lights-at-forest-park-noblesville-in',
                'christmas-in-charlestown-charlestowns-christmas-city-in'],
         nb=[(INDY, 'Indianapolis'), (SB, 'South Bend')] + [(G.format(k), n) for k, n in NAMES.items()] + [(G.format('evansville'), 'Evansville')],
         faq_events=['nights-of-lights-anderson-in', 'ritzys-fantasy-of-lights-evansville-in', 'christmas-at-the-seiberling-kokomo-in',
                     'lafayette-living-nativity-at-faith-church-in', 'santa-land-evansville-in', 'a-christmas-story-comes-home-hammond-in'])

LEDE = ('Away from Indianapolis, an Indiana Christmas is a drive-through light show in almost every county seat. Nights of Lights winds past more than 60 community displays at Mounds State Park near Anderson on weekend nights, Ritzy&rsquo;s Fantasy of Lights fills Evansville&rsquo;s Garvin Park, and Kokomo&rsquo;s City of Lights glows in Highland Park until Christmas Eve. '
        'Indoors, the Seiberling Mansion in Kokomo dresses 20 rooms in trees, the Indiana Welcome Center in Hammond hosts &ldquo;A Christmas Story&rdquo; Comes Home, and Lafayette&rsquo;s Living Nativity opens six December evenings. The biggest events from our Fort Wayne, Hamilton County, Southern Indiana and Evansville guides are here too. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over or sold out is off the page.')
WHO = [('With our kids', 'A slow Friday or Saturday drive through <a href="/christmas-events/nights-of-lights-anderson-in">Nights of Lights</a> at Mounds State Park, $10 a car, with the music on.'),
       ('With the grandparents and cousins', 'A free sponsored evening at <a href="/christmas-events/christmas-at-the-seiberling-kokomo-in">Christmas at the Seiberling</a> in Kokomo, room after room of trees.'),
       ('Just the two of us', 'A late Friday drive through <a href="/christmas-events/ritzys-fantasy-of-lights-evansville-in">Ritzy&rsquo;s Fantasy of Lights</a> in Evansville&rsquo;s Garvin Park, open until 10.')]
HOW_H = 'How we&rsquo;d plan an Indiana Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town in the filters</a></strong>. Evansville has a guide of its own now, Lafayette and Kokomo are an hour north of Indianapolis, and Crown Point and Valparaiso are on Chicago&rsquo;s side of the state, an hour behind on Central Time.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Use the city and region guides.</strong> Indianapolis, South Bend, Hamilton County, Fort Wayne, Southern Indiana and Evansville each have their own guide; this page carries the biggest of their events.']
BIG_P = 'Twelve to build an Indiana December around, from a drive through Garvin Park to the Christmas Story house in Hammond. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Lafayette, Kokomo, Anderson, Bloomington and Northwest Indiana and the biggest events of our city and area guides'
DAYS_H = 'Our perfect Christmas day in Indiana, three ways'
DAYS_P = 'A Kokomo Saturday with our kids, an Evansville weekend with the whole family, and a Lafayette evening for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A mansion of trees, then a reindeer', lede='Saturday, December 12, Kokomo.',
      stops=[('1 pm', 'christmas-at-the-seiberling-kokomo-in', 'Christmas at the Seiberling', 'Trees in 20 rooms of the mansion, open 1 to 4 pm; $10 adults, $5 students.'),
             ('Evening', 'christmas-at-kirkendall-kokomo-in', 'Christmas at Kirkendall', 'Free activities at the nature center, with a real reindeer; children under 12 come with an adult.')],
      x=f'On the way home, <a href="#{cid("city-of-lights-in-highland-park-kokomo-in")}" data-card="">City of Lights in Highland Park</a> is a free drive, with Santa there most evenings from 6 to 10.'),
 dict(k='family', who='With the whole family', ti='Santa Land and a drive through the lights', lede='Sunday, December 13, Evansville.',
      stops=[('3 pm', 'santa-land-evansville-in', 'Santa Land', 'The West Side Nut Club&rsquo;s free Santa photos, hot chocolate and cookies at Acorn Plaza, 3 to 6 pm.'),
             ('After dark', 'ritzys-fantasy-of-lights-evansville-in', 'Ritzy&rsquo;s Fantasy of Lights', '$7 a car for more than 90 lit displays.')],
      x=f'Want a show first? Our <a href="{G.format("evansville")}">Evansville guide</a> has Ballet Indiana&rsquo;s Nutcracker at the Victory Theatre and the rest of the city.'),
 dict(k='couple', who='Just the two of us', ti='A nativity under the stars', lede='Friday, December 11, Lafayette. We&rsquo;d book the sitter early.',
      stops=[('Evening', 'lafayette-living-nativity-at-faith-church-in', 'Lafayette Living Nativity', 'Free, outdoors on the Faith Church campus east of Lafayette; dress warm.')],
      x=f'In Kokomo instead? <a href="#{cid("christmas-at-the-seiberling-kokomo-in")}" data-card="">Christmas at the Seiberling</a> is free that evening from 4 to 8.'),
]
TR_H = 'Christmas train rides in Indiana'
TR_P = 'Indiana&rsquo;s Santa trains run from French Lick in the south to North Judson and Hesston in the northwest, Pleasant Lake near Fort Wayne and Noblesville north of Indianapolis. Each ride&rsquo;s page on our train guide has its dates and seats.'
TRAINS = trains(['frenchlick', 'noblesville', 'pleasantlake', 'northjudson', 'hesston', 'snowfall'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Indiana with kids December 26 to 30, 2026'
BREAK_P = 'Ritzy&rsquo;s lights in Evansville run to January 1, the Christmas Story house in Hammond is open to December 30, and Delphi holds a free canal walk the day after Christmas.'
BREAK = auto_break(E)
CALM_P = 'The library hours in Anderson and Greensburg are short and small, and the Seiberling&rsquo;s weekday afternoons are rarely busy.'
CALM = auto_calm(E)
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Indiana',
            lede='Indiana&rsquo;s Christmas is a county seat tradition: lights in the city park, a mansion full of trees, a nativity on a church lawn and a Santa who keeps the same corner every year.',
            steps=[('Garvin Park', 'Ritzy&rsquo;s Fantasy of Lights', 'Evansville&rsquo;s drive-through show of more than 90 lit displays, to January 1.'),
                   ('Kokomo', 'Christmas at the Seiberling', 'The Howard County Historical Society fills the mansion&rsquo;s three floors with trees.'),
                   ('1993', 'City of Lights', 'Kokomo&rsquo;s drive through Highland Park began with eight displays and now has more than 50.'),
                   ('2026', 'This year', 'Anderson&rsquo;s Nights of Lights lines its route with more than 60 displays, each hosted by a community group.')],
            today=[('Nights of Lights', 'Mounds State Park, Fridays to Sundays to December 27, $10 a car.'), ('Ritzy&rsquo;s Fantasy of Lights', 'Evansville, to January 1, 2027.'),
                   ('Christmas at the Seiberling', 'Kokomo, Tuesday to Sunday to December 30.'), ('Lafayette Living Nativity', 'Six evenings, December 11 to 20.'),
                   ('A Christmas Story Comes Home', 'Hammond, to December 30.')],
            kid='At Nights of Lights, guess which community group made each display before the sign tells you.')
HIST_FAQ = [('When is Nights of Lights at Mounds State Park in 2026?', 'Friday, Saturday and Sunday evenings from 6 to 9 pm, November 27 to December 27, 2026, at Mounds State Park, along a route of more than 60 light exhibits set to music. Admission is $10 a vehicle.'),
            ('When is Ritzy&rsquo;s Fantasy of Lights in Evansville?', 'From November 26, 2026 to January 1, 2027, a drive-through show of more than 90 lit displays. It is $7 a car for up to six people.'),
            ('Which areas does this guide cover?', 'Lafayette, West Lafayette, Kokomo, Anderson, Bloomington, Terre Haute, Greensburg and Northwest Indiana (Crown Point, Valparaiso, Hammond, Gary and Michigan City), plus the biggest events from our Indianapolis, South Bend, Hamilton County, Fort Wayne, Southern Indiana and Evansville guides.'),
            ('Is there a Christmas train in Indiana?', 'Yes. The Polar Express runs from French Lick to December 23, the Reindeer Express leaves Noblesville, and the Indiana Christmas Train runs from Pleasant Lake near Fort Wayne. Our Indiana train guide has every ride.')]
EXTRA_SQL = []
