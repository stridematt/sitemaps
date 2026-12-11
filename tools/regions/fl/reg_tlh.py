from ev_fin_all import pick
from reg_fin_base import FL, G, STATE, CITY, NAME, cid_for, EVE, TRAIN_LINKS, TR_X, trains
# Tallahassee and the Big Bend (Florida pass 2, Dec 10 2026; docs/florida-regions.md "Pass 2"; Matt approved at 18:05):
# Tallahassee, Wakulla Springs and Crawfordville. 14 cards on December 11 (12 by Saturday), 8 free.
E = pick('tallahassee-area'); cid = cid_for(E)
TLH = G.format('tallahassee')

# Search Console (GW, 28 days to Dec 10 2026): the Tallahassee town page had 660 impressions (16 clicks); it now points here.
# Event pages that win their own names keep them (guideSkip): Elf Night at Oven Park ("elf night tallahassee 2026" 64, 6 clicks
# at 2.9) and the 40th anniversary Nutcracker ("tallahassee nutcracker 2026" 84, 4 clicks at 4.4). The Winter Festival and its
# parade (about 600 across variants) are past. "dorothy b oven park christmas lights" (37 at 9.9, no clicks) has no page of ours
# winning it, so the guide leads with the Oven Park lights (the state guide no longer does); the weekend page with Candy Cane Lane.
R = dict(FL, key='tallahassee-area', lat=30.44, lng=-84.28, path=TLH, name='Tallahassee and the Big Bend',
         short='Tallahassee', say='Tallahassee and the Big Bend', **{'in': 'in Tallahassee and the Big Bend'},
         h1='Christmas Events in Tallahassee and the Big Bend for Kids, Families and Couples (2026)',
         seo_title='Tallahassee Christmas Events 2026: Oven Park Lights, Candy Cane Lane',
         seo_desc='Christmas in Tallahassee for kids: the free Oven Park lights to January 1, Candy Cane Lane in McCarty Park, the Cascades Park stroll and a Wakulla cruise.',
         towns=['Tallahassee', 'Wakulla Springs', 'Crawfordville'],
         picks=['holiday-light-display-at-dorothy-b-oven-park-tallahassee-fl', 'candy-cane-lane-tallahassee-fl', 'holiday-stroll-at-cascades-park-tallahassee-fl',
                'christmas-cruise-at-wakulla-springs-fl', 'the-living-christmas-story-at-killearn-methodist-church-tallahassee-fl', 'elf-night-at-dorothy-b-oven-park-tallahassee-fl',
                'yuletide-at-union-bank-tallahassee-fl', 'the-nutcracker-40th-anniversary-tallahassee-fl', 'brunch-with-santa-at-the-lodge-at-wakulla-springs-fl',
                'soul-santa-at-leverne-payne-community-center-tallahassee-fl', 'christmas-kidtown-with-santa-claus-at-midtown-reader-tallahassee-fl', 'christmas-for-kids-at-faith-lutheran-church-tallahassee-fl'],
         nb=[(STATE, 'Florida'), (G.format('pensacola'), 'Pensacola and the Emerald Coast'), (CITY['gainesville'], NAME['gainesville']), (CITY['jacksonville'], NAME['jacksonville'])],
         faq_events=['holiday-light-display-at-dorothy-b-oven-park-tallahassee-fl', 'candy-cane-lane-tallahassee-fl', 'holiday-stroll-at-cascades-park-tallahassee-fl',
                     'christmas-cruise-at-wakulla-springs-fl', 'the-living-christmas-story-at-killearn-methodist-church-tallahassee-fl', 'yuletide-at-union-bank-tallahassee-fl'],
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Every event we checked in Tallahassee, Wakulla Springs and Crawfordville is below; '
                     'Pensacola and the Emerald Coast have <a href="' + G.format('pensacola') + '">a guide of their own</a>, and the rest of the state is in our '
                     '<a href="' + STATE + '">Florida Christmas events guide</a>.</p>'))

LEDE = ('Tallahassee keeps a free, neighborly Christmas built around its city parks. '
        'Dorothy B. Oven Park switches on its holiday light display every night to New Year&rsquo;s Day, McCarty Park lights Candy Cane Lane nightly to December 20, and on December 12 about a dozen acts line the trails of Cascades Park for the Holiday Stroll, with free cocoa. '
        'Killearn Methodist Church stages The Living Christmas Story with live actors and animals, by car or by hayride, on December 11 to 13, and the Tallahassee Ballet&rsquo;s Nutcracker marks its 40th year at Ruby Diamond Concert Hall. '
        'South of town, the Lodge at Wakulla Springs runs Christmas cruises on the river and Brunch with Santa. Every listing was read on its organizer&rsquo;s own page.')
WHO = [('With our kids', 'A free evening at <a href="/christmas-events/candy-cane-lane-tallahassee-fl">Candy Cane Lane</a> in McCarty Park, then the Oven Park lights on the way home.'),
       ('With the grandparents and cousins', 'A hayride through <a href="/christmas-events/the-living-christmas-story-at-killearn-methodist-church-tallahassee-fl">The Living Christmas Story</a> at Killearn Methodist Church.'),
       ('Just the two of us', 'The <a href="/christmas-events/christmas-cruise-at-wakulla-springs-fl">Christmas Cruise at Wakulla Springs</a>: a 45 minute boat tour, then cocoa on the lodge terrace.')]
HOW_H = 'How we&rsquo;d plan a Tallahassee Christmas with this guide'
HOW = ['<strong><a href="#find">Use the town filter</a></strong>. Oven Park, McCarty Park and Cascades Park are all in town, Wakulla Springs is about 30 minutes south, and Crawfordville a little past it.',
       '<strong>Lean on the free nights.</strong> Most of the parks&rsquo; events are free; only the Nutcracker, the Wakulla cruise and the Santa brunch sell tickets, and those we would book first.',
       '<strong>Sign up where the city asks.</strong> Soul Santa needs registration for kids 10 and under, and Elf Night hands out numbered tickets on arrival until it fills.']
BIG_P = 'Twelve we would build a Tallahassee December around, from the Oven Park lights to the springs at Wakulla. Every date is the host&rsquo;s own; open a card for hours, prices and our note.'
FOUND_WHERE = 'in Tallahassee, Wakulla Springs and Crawfordville'
DAYS_H = 'Our Christmas days around Tallahassee, three ways'
DAYS_P = 'A downtown Saturday with our kids, a hayride Christmas story with the whole family, and an evening on the springs for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A museum morning, a park stroll, then the lights', lede='Saturday, December 12, Tallahassee.',
      stops=[('10 am', 'yuletide-at-union-bank-tallahassee-fl', 'Yuletide at Union Bank', 'Free, drop in to 3 pm: snacks, crafts and the history of gift giving.'),
             ('6 pm', 'holiday-stroll-at-cascades-park-tallahassee-fl', 'Holiday Stroll at Cascades Park', 'About a dozen acts along the trails, free cocoa, to 7:30.'),
             ('8 pm', 'holiday-light-display-at-dorothy-b-oven-park-tallahassee-fl', 'Oven Park Holiday Light Display', 'Free; weekend hours run to 11 pm.')],
      x=f'A church morning first? <a href="#{cid("christmas-for-kids-at-faith-lutheran-church-tallahassee-fl")}" data-card="">Christmas for Kids</a> at Faith Lutheran runs 9 to noon for 4K to 4th grade.'),
 dict(k='family', who='With the whole family', ti='Elf Night and a living nativity', lede='Sunday, December 13, Tallahassee.',
      stops=[('5:30 pm', 'elf-night-at-dorothy-b-oven-park-tallahassee-fl', 'Elf Night at Oven Park', 'Santa and Mrs. Claus on the front lawn; check in on arrival for a ticket number.'),
             ('7 pm', 'the-living-christmas-story-at-killearn-methodist-church-tallahassee-fl', 'The Living Christmas Story', 'Live actors and animals, by car or by hayride, on its last night.')],
      x=f'Earlier that day? <a href="#{cid("brunch-with-santa-at-the-lodge-at-wakulla-springs-fl")}" data-card="">Brunch with Santa</a> at the Lodge at Wakulla Springs has seatings at 10 and 12:30.'),
 dict(k='couple', who='Just the two of us', ti='A Christmas cruise on the springs', lede='Thursday, December 17, Wakulla Springs. We&rsquo;d book the sitter early.',
      stops=[('4:30 pm', 'christmas-cruise-at-wakulla-springs-fl', 'Christmas Cruise at Wakulla Springs', 'A 45 minute boat tour, then cocoa and treats on the lodge terrace.'),
             ('Evening', 'candy-cane-lane-tallahassee-fl', 'Candy Cane Lane on the way back', 'McCarty Park, free, most evenings 6 to 9 pm.')],
      x=f'A show instead? <a href="#{cid("the-nutcracker-40th-anniversary-tallahassee-fl")}" data-card="">The Nutcracker</a> plays Ruby Diamond Concert Hall on December 19 and 20.'),
]
TR_H = 'Christmas train rides near Tallahassee'
TR_P = 'There is no Santa train in the Big Bend. The nearest is the Santa Express from the West Florida Railroad Museum in Milton, about three hours west; its ride page has the dates and seats.'
TRAINS = trains('Santa trains in the Panhandle', ['milton'], 'The ride page has the dates, prices and seats.')
BREAK_H = 'Things to do in Tallahassee with kids December 26 to 30, 2026'
BREAK_P = 'The Oven Park lights stay on every night to January 1, weather permitting, with longer hours on the weekend.'
BREAK = [('December 26 to 31', [('holiday-light-display-at-dorothy-b-oven-park-tallahassee-fl', 'nightly to January 1, weather permitting.')])]
CALM_P = 'The Midtown Reader story with Santa is half an hour, and the church and library mornings are small, with sign-ups.'
CALM = [('Small and short', [('christmas-kidtown-with-santa-claus-at-midtown-reader-tallahassee-fl', 'half an hour of Santa reading a picture book.'),
                             ('christmas-for-kids-at-faith-lutheran-church-tallahassee-fl', 'a morning of crafts and music; register first.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Tallahassee',
            lede='The capital&rsquo;s Christmas is run largely by its parks department, in parks that families use all year.',
            steps=[('Oven Park', 'The holiday light display', 'Dorothy B. Oven Park premieres its display on Thanksgiving evening and keeps it on nightly to New Year&rsquo;s Day.'),
                   ('McCarty Park', 'Candy Cane Lane', 'Candy Cane Lane opened on December 5, the day of Tallahassee&rsquo;s 40th annual Winter Festival.'),
                   ('Cascades Park', 'Holiday Stroll', 'The Holiday Stroll includes the Smokey Hollow Commemoration and a show at Imagination Fountain every fifteen minutes.'),
                   ('2026', 'This year', 'The Tallahassee Ballet&rsquo;s Nutcracker marks its 40th anniversary with a live orchestra.')],
            today=[('Oven Park Holiday Light Display', 'Nightly to January 1.'), ('Candy Cane Lane', 'McCarty Park, nightly to December 20.'),
                   ('Holiday Stroll', 'Cascades Park, Saturday, December 12.'), ('The Living Christmas Story', 'Killearn Methodist Church, December 11 to 13.'),
                   ('Christmas Cruise', 'Wakulla Springs, December 17, 21 and 23.')],
            kid='At Cascades Park, find Imagination Fountain during the stroll: its show starts again every fifteen minutes.')
HIST_FAQ = [('Is the Oven Park light display free?', 'Yes. It runs nightly, weather permitting, from Thanksgiving evening to January 1, 2027: weekdays 6 to 10 pm and weekends 5:30 to 11 pm. The city lists it as free and open to the public.'),
            ('When is Candy Cane Lane in Tallahassee?', 'Nightly from December 5 to December 20, 2026 in McCarty Park, usually 6 to 9 pm. It is free.'),
            ('Which towns does this guide cover?', 'Tallahassee, Wakulla Springs and Crawfordville. Pensacola and the Emerald Coast have their own guide, and the rest of Florida is on our state guide.'),
            ('Is there a Christmas train near Tallahassee?', 'Not in the Big Bend. The nearest is the Santa Express in Milton, near Pensacola; its ride page has the dates and seats.')]
EXTRA_SQL = []
