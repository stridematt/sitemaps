from ev_nc_all import pick
from reg_nc_base import NC, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('wc'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the Wake County towns are searched for their parades ("cary christmas parade
# 2026" 1,235 impressions, apex 785, knightdale 409, holly springs 351, smithfield 149) and tree lightings; Cary's parade on
# December 12 is still to come. The Cary Jaycees parade page sits at position 9.5 with one click, so the guide may lead with
# it. The NC Chinese Lantern Festival page (position 8.7) and the Raleigh guide already carry the lantern festival, so it
# stays out of this guide's description (guideSkip). Parades are well over 14% of the area's impressions: GUIDE_PARADE.
R = dict(NC, key='wake-county', lat=35.72, lng=-78.75, path=G.format('wake-county'), name='Cary and Wake County',
         short='Cary', say='Cary and Wake County', **{'in': 'in Cary and Wake County'},
         h1='Christmas Events in Cary and Wake County for Kids, Families and Couples (2026)',
         seo_title='Cary Christmas Events 2026: Parades, Lights and Santa',
         seo_desc='Christmas in Cary, Apex, Holly Springs and Wake County: the Cary Christmas Parade on December 12, Santa trains, farm lights and free Santa visits.',
         towns=['Cary', 'Apex', 'Holly Springs', 'Fuquay-Varina', 'Morrisville', 'Wake Forest', 'Knightdale', 'Clayton', 'Smithfield'],
         picks=['cary-jaycees-christmas-parade-nc', 'nc-chinese-lantern-festival-cary-nc', 'santa-express-new-hope-valley-railway-new-hill-nc',
                'christmas-on-the-farm-at-naylor-family-farm-fuquay-varina-nc', 'happy-holly-days-parade-holly-springs-nc', 'tea-with-santa-at-the-umstead-hotel-and-spa-cary-nc',
                'the-nutcracker-suite-at-cary-arts-center-nc', 'skate-the-square-at-fenton-cary-nc', 'lights-on-the-neuse-christmas-hayride-at-boyette-family-farms-clayton-nc',
                'selma-santa-train-to-wilson-from-selma-union-depot-nc', 'christmas-carriage-rides-in-downtown-smithfield-nc', 'knightdale-christmas-parade-nc'],
         nb=nb('wake-county'),
         faq_events=['cary-jaycees-christmas-parade-nc', 'nc-chinese-lantern-festival-cary-nc', 'santa-express-new-hope-valley-railway-new-hill-nc',
                     'happy-holly-days-parade-holly-springs-nc', 'christmas-on-the-farm-at-naylor-family-farm-fuquay-varina-nc', 'skate-the-square-at-fenton-cary-nc'])

LEDE = ('The towns around Raleigh keep their own Christmas calendars, and most of them land on one Saturday. On December 12 the Cary Jaycees parade rolls through downtown Cary at 2 pm, '
        'Holly Springs and Knightdale march in the morning, and the Santa Express runs out of New Hill. Between parades there are farm nights in Fuquay-Varina and Clayton, skating at Fenton and the lantern festival at Koka Booth. '
        'We confirmed each listing with whoever runs it, and anything already past is gone from the page.')
WHO = [('With our kids', f'Morning at the <a href="/christmas-events/happy-holly-days-parade-holly-springs-nc">Happy Holly Days Parade</a> in Holly Springs, then the free Santa&rsquo;s Workshop in Cary.'),
       ('With the grandparents and cousins', 'A cold night with cocoa at <a href="/christmas-events/christmas-on-the-farm-at-naylor-family-farm-fuquay-varina-nc">Christmas on the Farm in Fuquay-Varina</a>, where Santa is on site each evening.'),
       ('Just the two of us', 'An evening walk through the <a href="/christmas-events/nc-chinese-lantern-festival-cary-nc">NC Chinese Lantern Festival</a> at Koka Booth, then dinner in downtown Cary.')]
HOW_H = 'How we&rsquo;d use this guide for Christmas around Cary'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Cary, Apex and Holly Springs sit close together; Wake Forest and Knightdale are north and east of Raleigh, and Clayton and Smithfield are down I-40.',
       '<strong>Tap any card</strong> for the hours, price, ages and map, with a tip from us and a button to add it to your calendar.',
       '<strong>Plan around December 12.</strong> Four towns hold parades that Saturday, so pick one in the morning and Cary&rsquo;s at 2 pm.']
BIG_P = 'Our twelve for a December around Cary and Wake County, from the parades to the farm lights. Each date matches the organizer&rsquo;s own listing; open a card for prices and our tip.'
FOUND_WHERE = 'in Cary, Apex, Holly Springs, Fuquay-Varina, Morrisville, Wake Forest, Knightdale, Clayton and Smithfield'
DAYS_H = 'Our perfect Christmas day around Cary, three ways'
DAYS_P = 'Parade Saturday with our kids, a farm evening with the whole family, and a quiet night for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Two parades and Santa&rsquo;s workshop', lede='Saturday, December 12, Holly Springs and Cary.',
      stops=[('10 am', 'happy-holly-days-parade-holly-springs-nc', 'Happy Holly Days Parade', 'Free to watch in Holly Springs.'),
             ('Late morning', 'santas-workshop-cary-nc', 'Santa&rsquo;s Workshop in Cary', 'Free, 10 am to 1:30 pm.'),
             ('2 pm', 'cary-jaycees-christmas-parade-nc', 'Cary Jaycees Christmas Parade', 'Downtown Cary, 2 to 4 pm.')],
      x=f'Need a calmer spot for the parade? The <a href="#{cid("sensory-friendly-winter-fest-and-cary-christmas-parade-watch-party-nc")}" data-card="">sensory friendly watch party</a> runs noon to 4.'),
 dict(k='family', who='With the whole family', ti='A train ride, then a farm night', lede='Saturday, December 19, New Hill and Fuquay-Varina.',
      stops=[('Morning', 'santa-express-new-hope-valley-railway-new-hill-nc', 'Santa Express', 'Most departures were sold out on December 9; check for seats.'),
             ('Evening', 'christmas-on-the-farm-at-naylor-family-farm-fuquay-varina-nc', 'Christmas on the Farm', 'Select nights through December 22.')],
      x=f'No train seats? <a href="#{cid("lights-on-the-neuse-christmas-hayride-at-boyette-family-farms-clayton-nc")}" data-card="">Lights on the Neuse</a> in Clayton is a hayride through the lights, $11 a person.'),
 dict(k='couple', who='Just the two of us', ti='Lanterns and skating', lede='Any evening through December 31. We&rsquo;d book the sitter early.',
      stops=[('Dusk', 'nc-chinese-lantern-festival-cary-nc', 'NC Chinese Lantern Festival', 'Koka Booth Amphitheatre, nightly into January.'),
             ('Later', 'skate-the-square-at-fenton-cary-nc', 'Skate the Square at Fenton', '$18 a skate ticket plus tax and fees.')],
      x=f'Rather a show? <a href="#{cid("the-nutcracker-suite-at-cary-arts-center-nc")}" data-card="">The Nutcracker Suite</a> plays the Cary Arts Center December 17 to 19.'),
]
TR_H = 'Christmas train rides near Cary'
TR_P = 'The Santa Express runs from New Hill, just southwest of Apex, and the Selma Santa Train runs to Wilson on December 12. The Polar Express in Spencer is two hours west.'
TRAINS = trains('Santa trains near Cary', [TRAIN_ROWS['newhill'], TRAIN_ROWS['spencer'], TRAIN_ROWS['aberdeen']],
                'The New Hope Valley Railway in New Hill, the Polar Express in Spencer and the Carolina Christmas Train in Aberdeen.')
BREAK_H = 'Things to do around Cary with kids December 26 to 30, 2026'
BREAK_P = 'The lanterns and the skating rink stay open after Christmas.'
BREAK = auto_break(E)
CALM_P = 'Cary plans a sensory friendly winter fest during the parade, Holly Springs has a sensory friendly Santa visit, and Santa calls kids at home from Wake Forest.'
CALM = auto_calm(E)
NEAR = nb('wake-county')
HIST = dict(h='The story of Christmas around Cary',
            lede='Cary&rsquo;s parade still follows its downtown loop to the Cary Arts Center, and the New Hope Valley Railway puts Santa on board its trains out of Bonsal and New Hill.',
            steps=[('Downtown', 'The Cary Jaycees Christmas Parade', 'The parade steps off on East Chatham Street and finishes in front of the Cary Arts Center.'),
                   ('Rail line', 'The Santa Express', 'An hour-long round trip from Bonsal to New Hill and back, with Santa greeting every passenger.'),
                   ('Farm nights', 'Christmas on the farms', 'Naylor Family Farm in Fuquay-Varina and Boyette Family Farms in Clayton open for Christmas evenings.'),
                   ('2026', 'This year', 'The NC Chinese Lantern Festival lights Koka Booth Amphitheatre from November 21 to January 10.')],
            today=[('Cary Jaycees Christmas Parade', 'Saturday, December 12, 2 pm.'), ('NC Chinese Lantern Festival', 'nightly into January.'),
                   ('Santa Express', 'New Hill, December 12, 13 and 19.'), ('Christmas on the Farm', 'Fuquay-Varina, select nights to December 22.'),
                   ('Skate the Square', 'Fenton in Cary, through December 31.')],
            kid='In Wake Forest, Santa calls kids at home on the evening of December 10; the forms are on the town&rsquo;s page.')
HIST_FAQ = [('When is the Cary Christmas Parade in 2026?', 'Saturday, December 12, 2026, from 2 to 4 pm in downtown Cary. The Cary Jaycees run it, and roads on the route close beforehand.'),
            ('Is the Santa Express in New Hill sold out?', 'When we checked on December 9, 12 of its 15 departures were sold out, with a few seats left at 11 am and 2:15 pm. Tickets are $18.61 a rider on the railway&rsquo;s ticket page.'),
            ('Which towns does this guide cover?', 'Cary, Apex, Holly Springs, Fuquay-Varina, Morrisville, Wake Forest, Knightdale, Clayton and Smithfield. Raleigh and Durham have their own guides.'),
            ('What is free at Christmas around Cary?', 'The Holly Springs, Knightdale and Smithfield parades are free to watch, and Santa&rsquo;s Workshop and the photos with Santa in Cary are free.')]
EXTRA_SQL = []
