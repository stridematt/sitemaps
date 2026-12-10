from ev_mi_p2 import pick
from reg_mi_base import MI, G, cid_for, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
# The Michigan state guide (Dec 10 2026, state autopilot pass 2; docs/michigan-regions.md "Pass 2"): Flint, Fenton, Frankenmuth,
# Battle Creek, Marshall, Kalamazoo, Richland, Portage, Hickory Corners, Howell, Hartland, Brighton and Monroe, the towns no city or
# region guide reaches, plus the biggest events of the other five Michigan guides (the same event pages).
E = pick('mi'); cid = cid_for(E)
STATE = '/michigan-events/best-christmas-activities'
DETROIT, GR, LANSING, OM, WC = G.format('detroit'), G.format('grand-rapids'), G.format('lansing'), G.format('oakland-macomb'), G.format('wayne-county')

# Search Console (GW, 28 days to Dec 10 2026): statewide searches are mostly Christmas trains ("christmas train michigan" 1,076,
# "polar express owosso" 935 and their variants, several thousand together), which belong to the Michigan train guide, the ride
# pages and the Owosso museum page. /christmas-events/michigan has 498 impressions (21 clicks at 6.1); its head term
# "christmas events michigan" goes to this page. The parades people searched (Marshall 2,373 on its page, Holland, Battle Creek
# 1,230, Brighton) are over. Christmas at Crossroads in Flint is the most searched event this page holds (its event page 2,230
# impressions, 35 clicks at 7.0; "crossroads village christmas" and variants about 600, split between the event page and the
# ride page at 8 to 9 with a click or two): every event page is noindex since Dec 9, so this page leads with it. The weekend page
# leads with the Gilmore Car Museum's Winter Wonderland. The other guides' leads (the Rochester light show, the Detroit Zoo,
# Greenfield Village, LightFest, Wonderland of Lights, the Comstock Park Lite Show) stay out of the description (guideSkip).
NAV = dict(G=G, state='Michigan',
           regions=[('detroit', 'Detroit', 'Detroit, Midtown, Corktown, Eastern Market and the riverfront', []),
                    ('oakland-macomb', 'Oakland and Macomb Counties', 'Rochester, Royal Oak, Birmingham, Troy, Holly, Milford, Mount Clemens, Sterling Heights and Armada', []),
                    ('wayne-county', 'Dearborn and Wayne County', 'Dearborn, Westland, Livonia, Northville, Plymouth, Canton, Lincoln Park, Wyandotte and the Grosse Pointes', []),
                    ('grand-rapids', 'Grand Rapids', 'Grand Rapids, Rockford, Ada, Comstock Park, Wyoming, Byron Center, Holland, Allendale and Muskegon', []),
                    ('lansing', 'Lansing', 'Lansing, East Lansing, Okemos, Mason and Williamston', [])],
           here=['Flint', 'Frankenmuth', 'Battle Creek', 'Marshall', 'Kalamazoo', 'Howell', 'Hartland', 'Monroe'],
           here_name='Flint, Kalamazoo, Battle Creek and the rest of Michigan',
           weekend=STATE + '/this-weekend',
           intro='Rally splits Michigan into three city guides, two metro Detroit region guides and this page. Pick your part of the state: each guide has every event we checked there, suburbs included.',
           foot='')
R = dict(MI, key='michigan', lat=42.75, lng=-84.6, path=STATE, name='Michigan', state_hub=STATE,
         short='Michigan', say='Michigan', around='across Michigan', area='Michigan', state=True, nav=NAV, **{'in': 'in Michigan'},
         h1='Christmas Events in Michigan for Kids, Families and Couples (2026): Flint, Kalamazoo, Battle Creek and Every City and Region Guide',
         seo_title='Michigan Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Michigan: Christmas at Crossroads Village in Flint, Merry Mile in Marshall, Gilmore&rsquo;s Winter Wonderland and every guide.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + DETROIT + '">Detroit</a>, '
                     '<a href="' + OM + '">Oakland and Macomb Counties</a>, <a href="' + WC + '">Dearborn and Wayne County</a>, <a href="' + GR + '">Grand Rapids</a> '
                     'and <a href="' + LANSING + '">Lansing</a>, with their suburbs.</p>'),
         towns=['Flint', 'Fenton', 'Byron', 'Frankenmuth', 'Battle Creek', 'Marshall', 'Kalamazoo', 'Richland', 'Portage', 'Hickory Corners', 'Howell', 'Hartland', 'Brighton', 'Monroe'],
         picks=['christmas-at-crossroads-holiday-magic-flint-mi', 'winter-wonderland-at-gilmore-car-museum-hickory-corners-mi', 'merry-mile-drive-through-lights-marshall-mi',
                'walk-through-the-lights-richland-mi', 'battle-creek-winter-wanderland-mi', 'christmas-train-to-santa-at-spicer-orchards-fenton-mi',
                'monroe-holiday-tree-walk-at-river-raisin-veterans-park-mi', 'holiday-pops-flint-mi', 'the-big-bright-light-show-rochester-mi',
                'wild-lights-at-the-detroit-zoo-royal-oak-mi', 'holiday-nights-in-greenfield-village-dearborn-mi', 'wonderland-of-lights-lansing-mi'],
         nb=[(DETROIT, 'Detroit'), (OM, 'Oakland and Macomb Counties'), (WC, 'Dearborn and Wayne County'), (GR, 'Grand Rapids'), (LANSING, 'Lansing')],
         faq_events=['christmas-at-crossroads-holiday-magic-flint-mi', 'winter-wonderland-at-gilmore-car-museum-hickory-corners-mi', 'merry-mile-drive-through-lights-marshall-mi',
                     'walk-through-the-lights-richland-mi', 'an-old-fashioned-christmas-hartland-mi', 'monroe-holiday-tree-walk-at-river-raisin-veterans-park-mi'],
         afield=('<p>Looking further afield? Our <a href="/blog/christmas-train-ride-michigan">Michigan Christmas train rides guide</a> lists every Santa train in the state, '
                 'and the <a href="/christmas-events-for-kids">national search</a> sorts every event by distance from your town.</p>'))

LEDE = ('Away from Detroit and Grand Rapids, a Michigan December is a drive between small traditions. '
        'Crossroads Village outside Flint opens its old streets and the Huckleberry Railroad on select nights to December 27, and in the southwest the Gilmore Car Museum, Gull Meadow Farms and the Merry Mile at the Marshall fairgrounds each light up their own corner of Kalamazoo and Calhoun counties. '
        'Monroe lines River Raisin Veterans Park with about 250 lit trees, and the libraries in Howell and Hartland bring Santa and small concerts to Livingston County. '
        'The biggest events from our city and region guides are here too, from the Rochester light show to Wonderland of Lights at Potter Park Zoo. Every listing was checked on the organizer&rsquo;s own site.')
WHO = [('With our kids', 'An <a href="/christmas-events/an-old-fashioned-christmas-hartland-mi">Old Fashioned Christmas</a> at the Hartland library: crafts while you wait, then Santa on the third floor.'),
       ('With the grandparents and cousins', 'One price for the whole van: the <a href="/christmas-events/merry-mile-drive-through-lights-marshall-mi">Merry Mile</a> in Marshall is $10 a vehicle for up to eight.'),
       ('Just the two of us', 'The Flint Symphony&rsquo;s <a href="/christmas-events/holiday-pops-flint-mi">Holiday Pops</a> at the Whiting on December 19, with no one under 5 admitted.')]
HOW_H = 'How we&rsquo;d plan a Michigan Christmas with this guide'
HOW = ['<strong>Pick your corner first.</strong> Flint, Fenton and Frankenmuth are up I-75 north of Detroit; Kalamazoo, Battle Creek and Marshall are strung along I-94 in the southwest; Howell, Hartland and Brighton sit between Lansing and Detroit on I-96; Monroe is just off I-75 near Ohio. The region finder above sends you to the right guide.',
       '<strong>Open a card before you drive</strong>. Each one holds the hours, the price or the word free when the host says so, the ages, a map and our note for parents.',
       '<strong>Use the city and region guides for the metros.</strong> Detroit, Oakland and Macomb, Wayne County, Grand Rapids and Lansing each keep every event we checked there; this page carries only their biggest few.']
BIG_P = 'Twelve we would drive across the state for, from Crossroads Village to the light shows of Marshall, Richland and Hickory Corners. Every date matches the host&rsquo;s own page; open one for prices and our note.'
FOUND_WHERE = 'in Flint, Fenton, Byron, Frankenmuth, Battle Creek, Marshall, Kalamazoo, Richland, Portage, Hickory Corners, Howell, Hartland, Brighton and Monroe, plus the biggest events of our Detroit, Oakland and Macomb, Wayne County, Grand Rapids and Lansing guides'
DAYS_H = 'Our perfect Christmas day in Michigan, three ways'
DAYS_P = 'A Saturday along I-94 with our kids, a Sunday in Flint with the whole family, and an evening of lights near Kalamazoo for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Cookies, a winter fair, then a mile of lights', lede='Saturday, December 12, Marshall and Battle Creek.',
      stops=[('11 am', 'mommy-and-me-cookie-class-at-turkeyville-marshall-mi', 'Mommy and Me Cookie Class at Turkeyville', 'Roll, bake and decorate; reserve by phone, with a second class at 2 pm.'),
             ('3 pm', 'battle-creek-winter-wanderland-mi', 'Battle Creek Winter Wanderland', 'Santa, the Grinch, wagon rides and a mini train downtown, 2 to 8 pm.'),
             ('6 pm', 'merry-mile-drive-through-lights-marshall-mi', 'Merry Mile Drive Through Lights', 'Santa is there on Saturdays; $10 a vehicle.')],
      x=f'Starting in Kalamazoo instead? <a href="#{cid("breakfast-with-santa-at-the-morning-dish-kalamazoo-mi")}" data-card="">Breakfast with Santa at The Morning Dish</a> has seatings at 9 and 11 that morning.'),
 dict(k='family', who='With the whole family', ti='A planetarium show, then Crossroads Village lit up', lede='Sunday, December 13, Flint.',
      stops=[('4 pm', 'cosmic-christmas-flint-mi', 'Cosmic Christmas at Longway Planetarium', 'The 4 pm show; the planetarium lists it for ages 6 and up.'),
             ('5:30 pm', 'christmas-at-crossroads-holiday-magic-flint-mi', 'Christmas at Crossroads Village', 'Open 4 to 9 pm; ticket sales end at 8:30.')],
      x=f'Rather an orchard? The <a href="#{cid("christmas-train-to-santa-at-spicer-orchards-fenton-mi")}" data-card="">Christmas Train to Santa at Spicer Orchards</a> in Fenton runs by booked time slot through December 23.'),
 dict(k='couple', who='Just the two of us', ti='Old cars in lights, then greenhouses aglow', lede='Saturday, December 19, Hickory Corners and Richland. We&rsquo;d book the sitter early.',
      stops=[('5 pm', 'winter-wonderland-at-gilmore-car-museum-hickory-corners-mi', 'Gilmore Car Museum Winter Wonderland', 'Lights from 5 to 9 pm, with tickets sold by date.'),
             ('7:30 pm', 'walk-through-the-lights-richland-mi', 'Walk Through the Lights at Gull Meadow Farms', 'Six heated greenhouses and an outdoor loop, about 15 minutes west; pick a time online.')],
      x=f'In Flint that night? The <a href="#{cid("holiday-pops-flint-mi")}" data-card="">Holiday Pops</a> starts at 7 pm at the Whiting.'),
]
TR_H = 'Christmas train rides in Michigan'
TR_P = 'The Huckleberry Railroad at Crossroads Village in Flint still had seats when we checked. The steam North Pole Express in Owosso, the Santa Express in Clinton and the Coopersville Santa Train were sold out for 2026; returned seats sometimes reappear on their own sites.'
TRAINS = trains('Santa trains across Michigan', [TRAIN_ROWS['flint'], TRAIN_ROWS['owosso'], TRAIN_ROWS['clinton'], TRAIN_ROWS['coopersville']],
                'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Michigan with kids December 26 to 30, 2026'
BREAK_P = 'Crossroads Village opens again on December 26 and 27, the Gilmore Car Museum and the Merry Mile run into Christmas week, and the Monroe trees stay lit to January 2.'
BREAK = auto_break(E, 'still on after Christmas; the dates are on its card.')
CALM_P = 'The library mornings in Howell and Brighton are short, small and free or close to it, a quieter pick for little ones than the big light shows.'
CALM = auto_calm(E) or [('Small and short', [('childrens-christmas-concert-howell-mi', 'forty-five minutes at the library, with cookies at the end.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in small-town Michigan',
            lede='The places on this page keep old habits: a village of restored buildings outside Flint, a car museum on farmland near Kalamazoo, a park of decorated trees in Monroe.',
            steps=[('Almost 50 years', 'Christmas at Crossroads', 'Genesee County Parks has dressed Crossroads Village for Christmas for almost 50 years, with the Huckleberry Railroad running on its evenings.'),
                   ('34th year', 'Wonderland of Lights', 'Potter Park Zoo in Lansing lights its paths for the 34th time this season.'),
                   ('250 trees', 'Monroe Holiday Tree Walk', 'The Rotary Club of Monroe and the City of Monroe fill River Raisin Veterans Park with about 250 decorated, lit trees.'),
                   ('2026', 'This year', 'Michigan now has three city guides and two metro Detroit region guides on Rally; this page keeps the towns between them and the biggest events from each.')],
            today=[('Christmas at Crossroads Village', 'Flint, select nights to December 27.'), ('Gilmore Car Museum Winter Wonderland', 'Hickory Corners, select nights to January 3.'),
                   ('Merry Mile Drive Through Lights', 'Marshall, Thursday to Sunday, then nightly December 21 to 27.'), ('Walk Through the Lights', 'Gull Meadow Farms, Richland, to December 27.'),
                   ('Monroe Holiday Tree Walk', 'River Raisin Veterans Park, nightly to January 2.')],
            kid='At Gull Meadow Farms, the light walk winds through six heated greenhouses, past friendly goats and a train table, and ends in a tunnel of lights.')
HIST_FAQ = [('When is Christmas at Crossroads Village in 2026?', 'Select nights from November 27 to December 27, 2026, 4 to 9 pm: December 11 to 13, 16 to 20, 26 and 27. December 14, 21 and 24 are drive-through only nights, 5 to 9 pm, at $10 a vehicle. Village-only tickets are $15 for children and $17 for adults.'),
            ('How much is the Merry Mile in Marshall?', 'Merry Mile at the Calhoun County Fairgrounds is $10 a vehicle for up to eight people and $20 for nine to fifteen. It runs Thursday to Sunday to December 20, then nightly December 21 to 27 except Christmas Day, 5:30 to 9 pm.'),
            ('Which areas does this guide cover?', 'Flint, Fenton, Byron and Frankenmuth; Battle Creek, Marshall, Kalamazoo, Richland, Portage and Hickory Corners; Howell, Hartland and Brighton; and Monroe, plus the biggest events from our Detroit, Oakland and Macomb, Wayne County, Grand Rapids and Lansing guides.'),
            ('Is there a Christmas train in Michigan?', 'Yes. The Huckleberry Railroad runs at Christmas at Crossroads in Flint through December 27. The North Pole Express in Owosso, the Santa Express in Clinton and the Coopersville Santa Train were sold out for 2026 when we checked. Each ride&rsquo;s page has its dates and seats.')]
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
EXTRA_SQL = []
