from ev_ia_all import A, pick
from reg_ia_base import IA, G, NAMES, DSM, OMAHA, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# The state guide: Dubuque (8 upcoming events after the recheck, under the 15-event floor for a guide of its own), Cedar Falls
# and Waterloo, Council Bluffs and Honey Creek, plus the town pages with no upcoming events (Ames, Sioux City, Newton,
# Ottumwa), and the biggest events of the two region guides (the same cards, the same checks). The Des Moines city guide
# keeps its own cards; the weekend pool counts them.
REUSE = ['nostalgic-holiday-displays-and-train-mountain-bettendorf-ia', 'fejervary-holiday-lights-davenport-ia', 'the-polar-express-pajama-party-davenport-ia',
         'holiday-nights-cedar-rapids-ia', 'christmas-in-his-light-cedar-rapids-ia', 'breakfast-with-santa-at-hyatt-regency-coralville-ia']
E = pick('ia') + [e for s in REUSE for e in A if e['slug'] == s]
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): statewide searches are Christmas trains ("christmas train iowa" 353, "polar express
# iowa" 288, "polar express boone iowa" 367), which belong to the Iowa train guide and the Boone, Mount Pleasant and Hawarden
# ride pages. By place, the state guide's own towns: Dubuque (566 impressions, 21 clicks on its town page, the most of any Iowa
# town page), Waterloo (412, though "marche de noel waterloo" is Waterloo, Ontario), Sioux City (337), Ames (278), Council
# Bluffs (114); /christmas-events/iowa had 326 (16 clicks). Event pages that rank with clicks keep their names (guideSkip):
# Santa Photos at Kennedy Mall (35, 8 clicks at 4.3), Reindeer Games in Cedar Falls (14, 5 at 4.2), the Des Moines guide's
# Holiday Promenade (1,901, 13 at 8.1) and Jingle in the Junction (1,856, 16 at 6.7), and every region lead. The guide leads with
# The Nutcracker: Symphony of Lights in Dubuque; the weekend page with A Christmas Carol at the Five Flags Theater.
NAV = dict(G=G, state='Iowa',
           regions=[('des-moines', 'Des Moines', 'Des Moines, West Des Moines, Urbandale, Ankeny, Johnston and Waukee', []),
                    ('quad-cities', 'Davenport and the Quad Cities', 'Davenport, Bettendorf and Rock Island', []),
                    ('cedar-rapids-iowa-city', 'Cedar Rapids and Iowa City', 'Cedar Rapids, Marion, Iowa City and Coralville', [])],
           here=['Dubuque', 'Cedar Falls', 'Council Bluffs', 'Honey Creek', 'Asbury', 'Peosta', 'Holy Cross'],
           here_name='Dubuque, Cedar Falls and Council Bluffs',
           weekend='/iowa-events/best-christmas-activities/this-weekend',
           intro='Rally splits Iowa into a Des Moines city guide, two region guides and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='<p class="rg-dc">In Council Bluffs? Our <a href="' + OMAHA + '">Omaha guide</a> covers the Nebraska side of the river.</p>')
R = dict(IA, key='iowa', lat=42.0, lng=-93.5, path=STATE, name='Iowa',
         short='Iowa', say='Iowa', around='across Iowa', area='Iowa', state=True, nav=NAV, **{'in': 'in Iowa'},
         h1='Christmas Events in Iowa for Kids, Families and Couples (2026): Dubuque, Cedar Falls, Council Bluffs and Every Region',
         seo_title='Iowa Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Iowa: a Nutcracker of lights in Dubuque, ice carving in Cedar Falls, Santa in Council Bluffs and the biggest events of every region.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + DSM + '">Des Moines</a>, '
                     + f'<a href="{G.format("quad-cities")}">Davenport and the Quad Cities</a> and <a href="{G.format("cedar-rapids-iowa-city")}">Cedar Rapids and Iowa City</a>.</p>'),
         towns=['Dubuque', 'Asbury', 'Peosta', 'Holy Cross', 'Cedar Falls', 'Council Bluffs', 'Honey Creek', 'Davenport', 'Bettendorf', 'Cedar Rapids', 'Coralville'],
         picks=['the-nutcracker-symphony-of-lights-dubuque-ia', 'a-christmas-carol-dubuque-ia', 'baby-its-cold-outside-cedar-falls-ia', 'syrup-with-santa-at-crescent-hill-at-hitchcock-honey-creek-ia',
                'free-community-christmas-party-at-js-coffee-and-donuts-council-bluffs-ia', 'a-nutcracker-storytime-at-firefly-council-bluffs-ia', 'the-polar-express-dubuque-ia',
                'santa-photos-at-kennedy-mall-dubuque-ia', 'nostalgic-holiday-displays-and-train-mountain-bettendorf-ia', 'fejervary-holiday-lights-davenport-ia',
                'holiday-nights-cedar-rapids-ia', 'christmas-in-his-light-cedar-rapids-ia'],
         nb=[(DSM, 'Des Moines')] + [(G.format(k), n) for k, n in NAMES.items()] + [(OMAHA, 'Omaha')],
         faq_events=['the-nutcracker-symphony-of-lights-dubuque-ia', 'a-christmas-carol-dubuque-ia', 'baby-its-cold-outside-cedar-falls-ia',
                     'syrup-with-santa-at-crescent-hill-at-hitchcock-honey-creek-ia', 'free-community-christmas-party-at-js-coffee-and-donuts-council-bluffs-ia', 'holiday-nights-cedar-rapids-ia'])

LEDE = ('Outside the three metros, an Iowa Christmas is a small-city affair, and the river towns lead it. Dubuque&rsquo;s Five Flags Theater stages A Christmas Carol on December 12 and a Nutcracker in light-up costumes on December 27, and the Dubuque County libraries spend December on candy houses and ornaments. '
        'Cedar Falls carves ice downtown on December 17 with trolleys and s&rsquo;mores on River Place Plaza, and in Council Bluffs Santa turns up at a donut shop, a trampoline park and, two days before Christmas, a pancake breakfast on the old ski hill at Hitchcock. '
        'The biggest events from our Quad Cities and Cedar Rapids guides are here too. Every listing was checked on the organizer&rsquo;s own site, and anything already over or cancelled is off the page.')
WHO = [('With our kids', 'The <a href="/christmas-events/free-community-christmas-party-at-js-coffee-and-donuts-council-bluffs-ia">free Christmas party at J&rsquo;s Coffee &amp; Donuts</a> in Council Bluffs: cookies, ornaments, cocoa and Santa.'),
       ('With the grandparents and cousins', '<a href="/christmas-events/the-nutcracker-symphony-of-lights-dubuque-ia">The Nutcracker: Symphony of Lights</a> at the Five Flags Theater, a matinee in the week after Christmas.'),
       ('Just the two of us', 'An evening downtown at <a href="/christmas-events/baby-its-cold-outside-cedar-falls-ia">Baby It&rsquo;s Cold Outside</a> in Cedar Falls, with an ice carver and a horse-drawn trolley.')]
HOW_H = 'How we&rsquo;d plan an Iowa Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town in the filters</a></strong>. Dubuque and its library branches are on the Mississippi in the northeast, Cedar Falls sits beside Waterloo in the middle of the state, and Council Bluffs faces Omaha across the Missouri in the west.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents. Free only means free when the host says so.',
       '<strong>Use the city and region guides.</strong> Des Moines, the Quad Cities and Cedar Rapids with Iowa City each have their own guide; this page carries the biggest of their events.']
BIG_P = 'Twelve to build an Iowa December around, from a Dubuque Nutcracker in lights to Santa on a ski hill near Council Bluffs. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Dubuque, Cedar Falls and Council Bluffs and the biggest events of our region guides'
DAYS_H = 'Our perfect Christmas day in Iowa, three ways'
DAYS_P = 'A Dubuque Saturday with our kids, a Council Bluffs Sunday with the whole family, and a Cedar Falls evening for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa at the mall, then Scrooge on stage', lede='Saturday, December 12, Dubuque.',
      stops=[('Morning', 'santa-photos-at-kennedy-mall-dubuque-ia', 'Santa Photos at Kennedy Mall', 'Santa&rsquo;s hours change by day, so check the mall&rsquo;s calendar first.'),
             ('3 pm', 'a-christmas-carol-dubuque-ia', 'A Christmas Carol', 'The only performance at the Five Flags Theater; outer doors open at 2.')],
      x=f'Rather see a movie? <a href="#{cid("the-polar-express-dubuque-ia")}" data-card="">The Polar Express</a> plays Phoenix Theatres in the same mall through December 16.'),
 dict(k='family', who='With the whole family', ti='Cookies, cocoa and Santa on Broadway', lede='Sunday, December 13, Council Bluffs.',
      stops=[('2 pm', 'free-community-christmas-party-at-js-coffee-and-donuts-council-bluffs-ia', 'Free Community Christmas Party', 'Cookie and ornament decorating and a hot cocoa bar at J&rsquo;s Coffee &amp; Donuts, with a visit from Santa.')],
      x=f'Kids with energy to burn? The <a href="#{cid("santa-and-mrs-claus-jump-event-at-the-hub-trampoline-park-council-bluffs-ia")}" data-card="">Santa and Mrs. Claus Jump Event</a> runs at the same time, $25, with photos from 3 to 4.'),
 dict(k='couple', who='Just the two of us', ti='Ice carving and a trolley downtown', lede='Thursday, December 17, Cedar Falls. We&rsquo;d book the sitter early.',
      stops=[('6 pm', 'baby-its-cold-outside-cedar-falls-ia', 'Baby It&rsquo;s Cold Outside', 'Free: an ice carver at work, s&rsquo;mores on River Place Plaza and the horse-drawn trolley, 6 to 8 pm.')],
      x=f'In eastern Iowa that night? <a href="#{cid("holiday-nights-cedar-rapids-ia")}" data-card="">Holiday Nights at Brucemore</a> in Cedar Rapids is open 5 to 8 pm.'),
]
TR_H = 'Christmas train rides in Iowa'
TR_P = 'Iowa&rsquo;s Santa trains leave from Boone, north of Des Moines, and Mount Pleasant in the southeast; the Hawarden Holiday Express in the northwest ran its two days in early December. Each ride&rsquo;s page on our train guide has its dates and seats.'
TRAINS = trains(['boone', 'mtpleasant'], 'Each ride&rsquo;s page has its dates, prices and seats.', gone=['hawarden'])
BREAK_H = 'Things to do in Iowa with kids December 26 to 30, 2026'
BREAK_P = 'The Dubuque Nutcracker in lights is December 27, the Carnegie-Stout Library&rsquo;s scavenger hunt runs to the end of the month, and the Quad Cities and Cedar Rapids light shows keep going after Christmas.'
BREAK = auto_break(E)
CALM_P = 'The Dubuque County library programs in Asbury, Peosta and Holy Cross are under an hour and small, and the Carnegie-Stout scavenger hunt goes at your own pace.'
CALM = auto_calm(E)
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Iowa',
            lede='Iowa keeps Christmas in its downtowns and on its rivers: a restored theater in Dubuque, a plaza on the Cedar River in Cedar Falls and a Broadway donut shop in Council Bluffs.',
            steps=[('Dubuque', 'The Five Flags Theater', 'The restored downtown theater stages A Christmas Carol on December 12 and a Nutcracker in light-up costumes on December 27.'),
                   ('Cedar Falls', 'Baby It&rsquo;s Cold Outside', 'Community Main Street fills the downtown with ice carving, trolleys and Santa&rsquo;s Workshop.'),
                   ('Honey Creek', 'Syrup with Santa', 'The Pottawattamie Conservation Foundation serves a free pancake breakfast at the old Mt. Crescent ski area.'),
                   ('2026', 'This year', 'Dubuque County libraries run their Ornament Extravaganza at branch after branch through December.')],
            today=[('A Christmas Carol', 'Five Flags Theater, Dubuque, Saturday, December 12, 3 pm.'), ('Free Community Christmas Party', 'Council Bluffs, Sunday, December 13, 2 to 4 pm.'),
                   ('Baby It&rsquo;s Cold Outside', 'Cedar Falls, Thursday, December 17, 6 to 8 pm.'), ('Syrup with Santa', 'Honey Creek, Wednesday, December 23, 9:30 am.'),
                   ('The Nutcracker: Symphony of Lights', 'Dubuque, Sunday, December 27, 3 pm.')],
            kid='At the Dubuque Nutcracker, count how many costumes light up when the stage goes dark.')
HIST_FAQ = [('When is The Nutcracker: Symphony of Lights in Dubuque?', 'Sunday, December 27, 2026, at 3 pm at the Five Flags Theater, 405 Main Street. Outer doors open at 2 pm and seating starts at 2:30; tickets are at the Five Flags box office and on Ticketmaster.'),
            ('When is Baby It&rsquo;s Cold Outside in Cedar Falls?', 'Thursday, December 17, 2026, from 6 to 8 pm downtown, with ice carving, s&rsquo;mores on River Place Plaza, the Holly Trolley and a horse-drawn trolley, and Santa&rsquo;s Workshop. Community Main Street lists it as free.'),
            ('Which areas does this guide cover?', 'Dubuque and its library branches in Asbury, Peosta and Holy Cross, Cedar Falls and Waterloo, Council Bluffs and Honey Creek, and the rest of Iowa outside the metros, plus the biggest events from our Quad Cities and Cedar Rapids guides. Des Moines has its own guide.'),
            ('Is there a Christmas train in Iowa?', 'Yes. The Santa Express runs from Boone and the North Pole Express from Mount Pleasant, both through December 20. Our Iowa train guide has every ride.')]
EXTRA_SQL = []
