import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fin'))
from ev_fin import pick
from reg_tx2_base import TX, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('woodlands-katy'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): north of Houston, the searches are for the Humble parade (about 1,600
# impressions across "humble christmas parade 2026" and its variants; the event page wins at 6.3 with 70 clicks, and the parade
# is over), the Conroe tree lighting (past) and The Light Park (its Katy page 97 impressions at 7.8, no clicks). No town page
# here ranks well. "The Woodlands" leads the title; the guide leads with Holiday on The Waterway (nightly to January 3), the
# weekend page with the Tomball German Christmas Market (December 11 to 13). The Humble parade stays out (guideSkip).
R = dict(TX, key='woodlands-katy', lat=30.05, lng=-95.55, path=G.format('woodlands-katy'), name='The Woodlands, Katy and Spring',
         short='Woodlands', say='The Woodlands, Katy and Spring', **{'in': 'in The Woodlands, Katy and Spring'},
         h1='Christmas Events in The Woodlands, Katy and Spring for Kids, Families and Couples (2026)',
         seo_title='The Woodlands, Katy and Spring Christmas Events 2026',
         seo_desc='Christmas events in The Woodlands, Katy, Spring, Tomball, Conroe and Humble: Holiday on The Waterway, The Light Park and free Santa visits, each checked.',
         towns=['The Woodlands', 'Spring', 'Tomball', 'Conroe', 'Montgomery', 'Magnolia', 'Humble', 'Cypress', 'Katy'],
         picks=['holiday-on-the-waterway-the-woodlands-tx', 'market-street-in-lights-the-woodlands-tx', 'tomball-german-christmas-market-tx',
                'the-light-park-spring-drive-thru-christmas-lights-tx', 'the-light-park-drive-thru-christmas-lights-in-katy-tx', 'christmas-in-historic-montgomery-and-candlelight-home-tour-tx',
                'christmas-at-the-park-katy-tx', 'waterway-winter-nights-the-woodlands-tx', 'christmas-train-rides-and-santa-at-old-time-christmas-tree-farm-spring-tx',
                'sensory-santa-at-the-woodlands-childrens-museum-tx', 'homestead-for-the-holidays-at-jesse-h-jones-park-and-nature-center-humble-tx', 'downtown-conroe-christmas-parade-tx'],
         nb=nb('woodlands-katy'),
         faq_events=['holiday-on-the-waterway-the-woodlands-tx', 'tomball-german-christmas-market-tx', 'the-light-park-spring-drive-thru-christmas-lights-tx',
                     'christmas-in-historic-montgomery-and-candlelight-home-tour-tx', 'sensory-santa-at-the-woodlands-childrens-museum-tx', 'christmas-at-the-park-katy-tx'])

LEDE = ('North and west of Houston, December runs on lights you can walk to. Holiday on The Waterway lights The Woodlands from November 21 to January 3, with free fireworks on Friday nights, and Market Street in Lights '
        'plays a three-minute show every hour from 5:30 pm. Tomball closes its streets for the German Christmas Market December 11 to 13, Montgomery opens its old houses by candlelight on December 12, '
        'and The Light Park runs drive-through lights in both Spring and Katy until January 3. We checked each listing on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', f'The free Friday fireworks of <a href="/christmas-events/waterway-winter-nights-the-woodlands-tx">Waterway Winter Nights</a>, then a slow walk along the lit Waterway.'),
       ('With the grandparents and cousins', 'A Saturday at the <a href="/christmas-events/tomball-german-christmas-market-tx">Tomball German Christmas Market</a>, where admission and parking are free.'),
       ('Just the two of us', 'An evening on the <a href="/christmas-events/christmas-in-historic-montgomery-and-candlelight-home-tour-tx">Candlelight Home Tour</a> in historic Montgomery.')]
HOW_H = 'How we&rsquo;d use this guide north and west of Houston'
HOW = ['<strong><a href="#find">Pick your side of town first</a></strong>. The Woodlands, Spring, Tomball and Conroe sit along I-45 and the 249, Montgomery and Magnolia are further out to the northwest, Humble and Atascocita to the east, and Cypress and Katy to the west.',
       '<strong>Open a card</strong> for the hours, the price or the word free when the host says so, the ages and a map, with our note for parents.',
       '<strong>Book the car passes early.</strong> The Light Park prices by the car and by the night, and its Monday to Thursday nights cost less than the weekend.']
BIG_P = 'Twelve we would build a December around between Katy and Conroe. Every date matches the organizer&rsquo;s own site; open a card for the price and our note.'
FOUND_WHERE = 'in The Woodlands, Spring, Tomball, Conroe, Montgomery, Magnolia, Humble, Cypress and Katy'
DAYS_H = 'Our perfect Christmas day north of Houston, three ways'
DAYS_P = 'A Saturday in Tomball and The Woodlands with our kids, a Montgomery day with the whole family, and an evening in Katy for two. Every linked stop opens its card.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A German market, then the Waterway lights', lede='Saturday, December 12, Tomball and The Woodlands.',
      stops=[('10 am', 'tomball-german-christmas-market-tx', 'Tomball German Christmas Market', 'Free to walk in, open 10 am to 10 pm on Saturday.'),
             ('3 pm', 'christmas-train-rides-and-santa-at-old-time-christmas-tree-farm-spring-tx', 'Old Time Christmas Tree Farm', 'Santa and a train ride on the farm in Spring; free entry.'),
             ('Evening', 'holiday-on-the-waterway-the-woodlands-tx', 'Holiday on The Waterway', 'Walk the lit Waterway from Town Green Park.')],
      x=f'Little ones who need a quieter hour? <a href="#{cid("sensory-santa-at-the-woodlands-childrens-museum-tx")}" data-card="">Sensory Santa</a> at The Woodlands Children&rsquo;s Museum is Sunday, December 13, 1 to 4 pm.'),
 dict(k='family', who='With the whole family', ti='A small-town parade and candlelit houses', lede='Saturday, December 12, Montgomery.',
      stops=[('10 am', 'lone-star-christmas-parade-in-historic-downtown-montgomery-tx', 'Lone Star Christmas Parade', 'Through historic downtown Montgomery, 10 am to noon.'),
             ('11 am', 'kressmas-at-kresston-montgomery-tx', 'Kressmas at Kresston', 'Santa in Montgomery, 11 am to 2 pm.'),
             ('Afternoon', 'christmas-in-historic-montgomery-and-candlelight-home-tour-tx', 'Christmas in Historic Montgomery', 'The cookie walk, then the Candlelight Home Tour as it gets dark.')],
      x=f'Closer to Conroe? The <a href="#{cid("downtown-conroe-christmas-parade-tx")}" data-card="">Downtown Conroe Christmas Parade</a> steps off at noon the same day.'),
 dict(k='couple', who='Just the two of us', ti='A tuba concert and a lit farm park', lede='Saturday, December 12, Katy. We&rsquo;d book the sitter early.',
      stops=[('4 pm', '2nd-annual-tubachristmas-katy-tx', 'TubaChristmas in Katy', 'An hour and a half of carols on tubas.'),
             ('6 pm', 'christmas-at-the-park-katy-tx', 'Christmas at The Park', 'Tickets $12 online, $15 at the gate.')],
      x=f'Rather stay in the car? <a href="#{cid("the-light-park-drive-thru-christmas-lights-in-katy-tx")}" data-card="">The Light Park in Katy</a> runs nightly to January 3.'),
]
TR_H = 'Christmas train rides near Houston'
TR_P = 'The Polar Express leaves from the Galveston Railroad Museum, about an hour and a half south of The Woodlands. Closer in, the Old Time Christmas Tree Farm in Spring runs a farm train with Santa on its open weekends.'
TRAINS = trains(['galveston', 'alvin'], 'The Polar Express in Galveston and the Alvin Christmas train; each ride&rsquo;s page has its dates and seats.', ti='Santa trains south of Houston')
BREAK_H = 'Things to do north and west of Houston with kids December 26 to 30, 2026'
BREAK_P = 'Holiday on The Waterway, Market Street in Lights and both Light Parks keep going after Christmas.'
BREAK = auto_break(E)
CALM_P = 'Sensory Santa at the children&rsquo;s museum is planned for kids who need a calmer visit, and the county library story times in Katy and Atascocita are short and small.'
CALM = auto_calm(E)
NEAR = nb('woodlands-katy')
HIST = dict(h='The story of Christmas north of Houston',
            lede='The Woodlands is a planned town built around a waterway; Montgomery and Tomball are older, railroad and ranch towns, and each keeps its own December.',
            steps=[('The Waterway', 'Holiday on The Waterway', 'The Woodlands lights its Waterway and Town Green Park from November 21 to January 3, with fireworks on December Friday nights.'),
                   ('Old town', 'Christmas in Historic Montgomery', 'Montgomery opens its historic homes for a candlelight tour and runs a cookie walk the same Saturday.'),
                   ('German roots', 'Tomball German Christmas Market', 'Tomball&rsquo;s market fills its downtown for three days in December, with free admission and parking.'),
                   ('2026', 'This year', 'The Light Park runs in both Spring and Katy from November 6 to January 3.')],
            today=[('Holiday on The Waterway', 'The Woodlands, nightly to January 3.'), ('Market Street in Lights', 'The Woodlands, to December 31.'),
                   ('Tomball German Christmas Market', 'Tomball, December 11 to 13.'), ('The Light Park', 'Spring and Katy, nightly to January 3.'),
                   ('Christmas in Historic Montgomery', 'Montgomery, December 12.')],
            kid='On Market Street in The Woodlands, the lights put on a three-minute show at the top of every hour from 5:30 pm. Count how many colors you see.')
HIST_FAQ = [('When are the fireworks at Holiday on The Waterway?', 'Waterway Winter Nights runs on Friday nights, December 11 and 18, from 7 to 9 pm, and the host lists it as free. The Waterway lights stay up through January 3, 2027.'),
            ('Is the Tomball German Christmas Market free?', 'Yes. The organizer lists free admission and parking. It runs Friday, December 11, 6 to 10 pm, Saturday, December 12, 10 am to 10 pm, and Sunday, December 13, 10 am to 6 pm.'),
            ('Which towns does this guide cover?', 'The Woodlands, Spring, Tomball, Conroe, Montgomery, Magnolia, Humble and Atascocita, Cypress and Katy. Houston has its own city guide, and Galveston, Pearland and Sugar Land have theirs.'),
            ('Where are the drive-through Christmas lights near The Woodlands?', 'The Light Park has drive-through lights in Spring and in Katy, open nightly from 5:30 to 10 pm through January 3, priced by the car.')]
EXTRA_SQL = []
