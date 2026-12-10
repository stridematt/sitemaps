from ev_fin_all import pick
from reg_fin_base import FL, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('nature-coast'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Spring Hill town page has 822 impressions and 26 clicks, mostly "christmas
# events near me" from the area, and the parades lead the named searches ("brooksville christmas parade 2026" 293, "hernando
# christmas parade 2026" 108, "spring hill christmas parade 2026" 94, "zephyrhills christmas parade 2026" 26). The Brooksville
# Christmas Parade's own page wins its query (391 impressions, 3 clicks at 5.4), so it stays out of the description (guideSkip).
# The guide leads with Winter Waterland at Weeki Wachee Springs; the weekend page with the Weeki Wachee Christmas Boat Parade.
R = dict(FL, key='nature-coast', lat=28.50, lng=-82.45, path=G.format('spring-hill'), name='Spring Hill and the Nature Coast',
         short='Spring Hill', say='Spring Hill and the Nature Coast', **{'in': 'in Spring Hill and the Nature Coast'},
         h1='Christmas Events in Spring Hill and the Nature Coast for Kids, Families and Couples (2026)',
         seo_title='Spring Hill Christmas Events 2026: Brooksville and Pasco',
         seo_desc='Christmas events around Spring Hill: Winter Waterland at Weeki Wachee Springs, boat parades, Pasco&rsquo;s drive-through lights and Brooksville&rsquo;s stroll, each checked.',
         towns=['Spring Hill', 'Weeki Wachee', 'Brooksville', 'Hernando Beach', 'Shady Hills', 'Holiday', 'Zephyrhills', 'Inverness'],
         picks=['winter-waterland-spring-hill-fl', 'weeki-wachee-christmas-boat-parade-at-rogers-park-spring-hill-fl', 'pasco-celebration-of-lights-at-the-concourse-shady-hills-fl',
                'country-christmas-at-harvestmoon-fun-farm-brooksville-fl', 'the-fifth-annual-south-brooksville-avenue-christmas-stroll-fl',
                'breakfast-with-santa-at-weeki-wachee-springs-spring-hill-fl', 'annual-hernando-beach-christmas-boat-parade-supporting-toys-for-tots-fl',
                'inverness-christmas-parade-fl', 'night-of-lights-victorian-christmas-party-brooksville-fl', 'family-sensory-christmas-celebration-brooksville-fl',
                'inclusive-breakfast-with-santa-spring-hill-fl', 'yule-ball-brooksville-fl'],
         nb=nb(['tampa', 'st-petersburg', 'lakeland', 'gainesville']),
         faq_events=['winter-waterland-spring-hill-fl', 'weeki-wachee-christmas-boat-parade-at-rogers-park-spring-hill-fl', 'pasco-celebration-of-lights-at-the-concourse-shady-hills-fl',
                     'country-christmas-at-harvestmoon-fun-farm-brooksville-fl', 'the-fifth-annual-south-brooksville-avenue-christmas-stroll-fl', 'inverness-christmas-parade-fl'])

LEDE = ('North of Tampa, the Nature Coast keeps Christmas small and outdoors, and one of its venues has mermaids. '
        'Weeki Wachee Springs State Park holds Winter Waterland on four Friday and Saturday evenings, with a Polar Express mermaid show, a North Pole Village of lights and a live nativity, and Santa comes to breakfast there on two Saturday mornings. '
        'Saturday, December 12 brings two lighted boat parades on the Gulf, at Rogers Park and Hernando Beach, after Inverness&rsquo;s noon parade; Pasco&rsquo;s drive-through lights in Shady Hills run to December 27. '
        'We read each listing on its host&rsquo;s own page and took off anything already past.')
WHO = [('With our kids', 'A free spot in front of Rogers Park for the <a href="/christmas-events/weeki-wachee-christmas-boat-parade-at-rogers-park-spring-hill-fl">Weeki Wachee Christmas Boat Parade</a>, boats from 6 pm.'),
       ('With the grandparents and cousins', 'An evening at <a href="/christmas-events/winter-waterland-spring-hill-fl">Winter Waterland</a>, $12 a person and free for kids 2 and under, with mermaid shows at 6:30, 7:30 and 8:30.'),
       ('Just the two of us', 'The <a href="/christmas-events/night-of-lights-victorian-christmas-party-brooksville-fl">Victorian Christmas party</a> at the May-Stringer House in Brooksville, $10 at the door.')]
HOW_H = 'How we&rsquo;d plan a Nature Coast Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Spring Hill, Weeki Wachee and Hernando Beach sit on the Gulf side of Hernando County, Brooksville is its inland county seat, Shady Hills, Holiday and Zephyrhills are in Pasco, and Inverness is up in Citrus County.',
       '<strong>Open a card</strong> for the hours, the price (free only when the host says so), the ages and a map, with our note for parents.',
       '<strong>Book the state park early.</strong> Winter Waterland and the Weeki Wachee breakfasts have set nights and limited spots; the cards list each date.']
BIG_P = 'Twelve we would plan a Nature Coast December around, from mermaids at Weeki Wachee to a lit stroll down South Brooksville Avenue. The dates are the hosts&rsquo; own; open a card for prices and our note.'
FOUND_WHERE = 'in Spring Hill, Weeki Wachee, Brooksville, Hernando Beach, Shady Hills, Holiday, Zephyrhills and Inverness'
DAYS_H = 'Three Nature Coast Christmas days we would plan'
DAYS_P = 'Parade Saturday with our kids, a farm night with the whole family, and an evening in old Brooksville for the two of us. Linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Mermaids at breakfast, boats at night', lede='Saturday, December 12, Weeki Wachee and Spring Hill.',
      stops=[('7:30 am', 'breakfast-with-santa-at-weeki-wachee-springs-spring-hill-fl', 'Breakfast with Santa at Weeki Wachee Springs', 'Two mermaids join Santa; check in at the front gate 15 minutes early.'),
             ('6 pm', 'weeki-wachee-christmas-boat-parade-at-rogers-park-spring-hill-fl', 'Weeki Wachee Christmas Boat Parade', 'Free to watch from Rogers Park on Shoal Line Boulevard.')],
      x=f'Up in Citrus County? The <a href="#{cid("inverness-christmas-parade-fl")}" data-card="">Inverness Christmas Parade</a> rolls at noon; roads close around 10:45.'),
 dict(k='family', who='With the whole family', ti='A jumping pillow, then drive-through lights', lede='Saturday, December 19, Brooksville and Shady Hills.',
      stops=[('6 pm', 'country-christmas-at-harvestmoon-fun-farm-brooksville-fl', 'Country Christmas at HarvestMoon Fun Farm', 'The 70-foot jumping pillow; tickets cost less online than at the gate.'),
             ('Later', 'pasco-celebration-of-lights-at-the-concourse-shady-hills-fl', 'Pasco Celebration of Lights', 'Santa and the holiday train on a weekend night, open to 9.')],
      x=f'Rather stay on the Gulf side? <a href="#{cid("winter-waterland-spring-hill-fl")}" data-card="">Winter Waterland</a> runs 6 to 10 pm the same night.'),
 dict(k='couple', who='Just the two of us', ti='A Victorian house, then a lit street', lede='Friday, December 18, Brooksville.',
      stops=[('5:30 pm', 'the-fifth-annual-south-brooksville-avenue-christmas-stroll-fl', 'South Brooksville Avenue Christmas Stroll', 'Lit historic homes, free cocoa and s&rsquo;mores; carriage rides by reservation.'),
             ('Evening', '', 'Dinner downtown', 'Brooksville&rsquo;s historic district is a short walk from the stroll.')],
      x=f'A week earlier? <a href="#{cid("night-of-lights-victorian-christmas-party-brooksville-fl")}" data-card="">Night of Lights at the May-Stringer House</a> is Friday, December 11, 6 to 9 pm.'),
]
TR_H = 'Christmas train rides near the Nature Coast'
TR_P = 'There is no Santa train in Hernando or Pasco that we found, though Pasco Celebration of Lights and Brooksville&rsquo;s holiday movie night each run a small holiday train. The North Pole Express in Parrish and the Kirby Family Farm train in Williston are the closest rides on our Florida train guide.'
TRAINS = trains('Santa trains a drive from Spring Hill', ['parrish', 'williston', 'plantcity'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do on the Nature Coast with kids December 26 to 30, 2026'
BREAK_P = 'HarvestMoon Fun Farm&rsquo;s Country Christmas has its last night on December 26, and Pasco Celebration of Lights has drive-through nights on December 26 and 27.'
BREAK = auto_break(E)
CALM_P = 'Brooksville&rsquo;s Family Sensory Christmas Celebration and the inclusive Breakfast with Santa in Spring Hill are planned for kids who need a calmer visit.'
CALM = auto_calm(E)
NEAR = R['nb']
HIST = dict(h='The story of Christmas on the Nature Coast',
            lede='Hernando, Pasco and Citrus counties are springs and Gulf country, and their Christmas traditions follow the water.',
            steps=[('Weeki Wachee Springs', 'Mermaids at Christmas', 'The state park&rsquo;s Friends group stages Winter Waterland with a Polar Express mermaid show and a live nativity.'),
                   ('52 years', 'The Brooksville parade', 'Brooksville holds its 52nd annual Christmas Parade this year, on the theme 250 Years of Christmas in America.'),
                   ('Five years', 'South Brooksville Avenue', 'The historic avenue&rsquo;s Christmas Stroll, with lit homes and a Christmas tree forest, is in its fifth year.'),
                   ('2026', 'This year', 'Inverness&rsquo;s parade theme is Nature Coast Christmas: manatees in Santa hats and decorated fishing boats.')],
            today=[('Winter Waterland', 'Weeki Wachee Springs, December 11, 12, 18 and 19.'), ('Weeki Wachee Christmas Boat Parade', 'December 12.'),
                   ('Pasco Celebration of Lights', 'Shady Hills, to December 27.'), ('South Brooksville Avenue Christmas Stroll', 'December 18 and 19.'),
                   ('Inverness Christmas Parade', 'December 12.')],
            kid='At Winter Waterland the mermaid shows start at 6:30, 7:30 and 8:30. Pick one, then go find Mrs. Claus for a story.')
HIST_FAQ = [('When is Winter Waterland at Weeki Wachee Springs in 2026?', 'Friday and Saturday, December 11 and 12, and Friday and Saturday, December 18 and 19, 2026, from 6 to 10 pm. Tickets are $12 a person; kids 2 and under are free.'),
            ('When is the Weeki Wachee Christmas Boat Parade?', 'Saturday, December 12, 2026, at 6 pm, in front of Rogers Park on Shoal Line Boulevard. The county tourism calendar says there is no cost to watch.'),
            ('Which towns does this guide cover?', 'Spring Hill, Weeki Wachee, Hernando Beach and Brooksville in Hernando County, Shady Hills, Holiday, New Port Richey and Zephyrhills in Pasco County, and Inverness in Citrus County. Tampa and St. Petersburg have their own guides.'),
            ('Are there Christmas events for kids with sensory needs near Spring Hill?', 'Yes. Brooksville&rsquo;s Family Sensory Christmas Celebration at Hernando Park (December 18) has a quiet Santa visit and low-sensory play, and the inclusive Breakfast with Santa in Spring Hill (December 13) is set up to be sensory friendly. Both are free.')]
EXTRA_SQL = []
