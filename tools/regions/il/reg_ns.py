from ev_il_all import pick
from reg_il_base import IL, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('ns'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the North Shore is searched for its tree lightings (Niles, Glenview, Des
# Plaines; all past) and, still to come, for "willow hill lights" (521 impressions plus "northbrook lights drive thru" and
# variants) and Lightscape at the Chicago Botanic Garden ("lightscape" and variants, about 200). Since Dec 9 every event page
# is noindex, so the guide leads with the events people search by name: Lightscape here, Willow Hill on the weekend page.
R = dict(IL, key='north-shore', lat=42.07, lng=-87.75, path=G.format('north-shore'), name='Evanston and the North Shore',
         short='North Shore', say='the North Shore', **{'in': 'in Evanston and the North Shore'},
         h1='Christmas Events in Evanston and the North Shore for Kids, Families and Couples (2026)',
         seo_title='North Shore Christmas Events 2026: Lightscape, Willow Hill',
         seo_desc='Christmas on Chicago&rsquo;s North Shore: Lightscape at the Botanic Garden, Willow Hill drive-thru lights, the CTA Holiday Train and Santa visits.',
         towns=['Evanston', 'Skokie', 'Wilmette', 'Winnetka', 'Glencoe', 'Glenview', 'Northbrook', 'Niles', 'Park Ridge', 'Des Plaines',
                'Morton Grove', 'Highland Park', 'Deerfield', 'Lake Forest', 'Rosemont'],
         picks=['lightscape-at-chicago-botanic-garden-glencoe-il', 'willow-hill-lights-drive-thru-holiday-show-northbrook-il',
                'cta-holiday-train-on-the-purple-line-in-evanston-il', 'evanston-symphony-holiday-concert-with-santa-il',
                'nutcracker-on-ice-at-robert-crown-center-evanston-il', 'christmas-past-candlelight-experience-at-the-grove-glenview-il',
                'iceland-santas-hollyday-follies-ice-show-niles-il', 'deerfield-winter-celebration-at-village-hall-il',
                'holiday-market-hooves-and-hugs-at-elawa-farm-lake-forest-il', 'the-nutcracker-by-wilmette-center-for-the-arts-il',
                'santa-trail-park-ridge-il', 'the-great-ornament-hunt-at-heller-nature-center-highland-park-il'],
         nb=nb('north-shore'),
         faq_events=['lightscape-at-chicago-botanic-garden-glencoe-il', 'willow-hill-lights-drive-thru-holiday-show-northbrook-il',
                     'cta-holiday-train-on-the-purple-line-in-evanston-il', 'deerfield-winter-celebration-at-village-hall-il',
                     'christmas-past-candlelight-experience-at-the-grove-glenview-il', 'the-great-ornament-hunt-at-heller-nature-center-highland-park-il'])

LEDE = ('Two light shows carry the North Shore&rsquo;s December. Lightscape fills the Chicago Botanic Garden in Glencoe on select evenings into January, and Willow Hill in Northbrook '
        'runs a drive-thru show every night from 5 pm. Around them are the small-town traditions: a candlelit Christmas past at The Grove in Glenview, Santa trails in Park Ridge, '
        'the CTA Holiday Train rolling into Evanston and Wilmette, and ice shows in Niles, Skokie and Winnetka. We checked each one with whoever runs it, and anything already over is gone.')
WHO = [('With our kids', f'Saturday morning on the <a href="/christmas-events/santa-trail-park-ridge-il">Santa Trail in Park Ridge</a>, then the Hollyday Follies ice show in Niles that evening.'),
       ('With the grandparents and cousins', 'Pile into one car for <a href="/christmas-events/willow-hill-lights-drive-thru-holiday-show-northbrook-il">Willow Hill Lights</a> in Northbrook; the price is by the vehicle.'),
       ('Just the two of us', 'A timed evening at <a href="/christmas-events/lightscape-at-chicago-botanic-garden-glencoe-il">Lightscape</a> in Glencoe, then dinner in Highland Park or Winnetka.')]
HOW_H = 'How we&rsquo;d plan a North Shore Christmas with this guide'
HOW = ['<strong><a href="#find">Start with a town</a></strong>. Evanston, Skokie and Wilmette are closest to the city; Glenview, Northbrook and Deerfield sit inland, and Highland Park and Lake Forest are up the lake.',
       '<strong>Open any event</strong> for its hours, price, ages and map, along with our parent tip and a calendar button.',
       '<strong>Book the lights early.</strong> Lightscape sells timed tickets that change in price by night, and Willow Hill sells by the car online.']
BIG_P = 'The twelve we would build a North Shore December around, from Glencoe&rsquo;s garden to the Park Ridge Santa Trail. Every date is the organizer&rsquo;s own; open a card for prices and our note.'
FOUND_WHERE = 'in Evanston, Skokie, Wilmette, Winnetka, Glencoe, Glenview, Northbrook, Niles, Park Ridge, Deerfield, Highland Park and Lake Forest'
DAYS_H = 'Our perfect North Shore Christmas day, three ways'
DAYS_P = 'A busy Saturday with our kids, a light show with the whole family, and an evening for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa Trail, then an ice show', lede='Saturday, December 12, Park Ridge and Niles.',
      stops=[('9 am', 'santa-trail-park-ridge-il', 'Santa Trail in Park Ridge', 'Time slots from 9 am; $20 a child for residents.'),
             ('3 pm', 'evanston-childrens-choir-winter-concert-il', 'Evanston Children&rsquo;s Choir Winter Concert', 'Free, at Alice Millar Chapel.'),
             ('6:30 pm', 'iceland-santas-hollyday-follies-ice-show-niles-il', 'Santa&rsquo;s Hollyday Follies Ice Show', '$12 plus a food or toy donation.')],
      x=f'Rather stay in Deerfield? The <a href="#{cid("deerfield-winter-market-with-santa-il")}" data-card="">Winter Market with Santa</a> is free that morning, 9 am to 2 pm.'),
 dict(k='family', who='With the whole family', ti='The Holiday Train, then the drive-thru lights', lede='Saturday, December 19, Wilmette and Northbrook.',
      stops=[('5 pm', 'santa-photos-at-the-cta-holiday-train-linden-station-wilmette-il', 'Santa Photos at the CTA Holiday Train', 'Free, at Linden station.'),
             ('Evening', 'willow-hill-lights-drive-thru-holiday-show-northbrook-il', 'Willow Hill Lights Drive-Thru', '$40 a standard vehicle online.')],
      x=f'Rather walk than drive? <a href="#{cid("holiday-nights-and-campfire-light-at-rosewood-beach-highland-park-il")}" data-card="">Holiday Nights at Rosewood Beach</a> in Highland Park is a campfire evening that night, $16 a person.'),
 dict(k='couple', who='Just the two of us', ti='Candlelight and a garden of lights', lede='Friday, December 11, Glenview and Glencoe.',
      stops=[('5:30 pm', 'christmas-past-candlelight-experience-at-the-grove-glenview-il', 'Christmas Past Candlelight Experience', 'Tours every 15 minutes at The Grove.'),
             ('Later', 'lightscape-at-chicago-botanic-garden-glencoe-il', 'Lightscape at Chicago Botanic Garden', 'Timed tickets; the price changes by date and time.')],
      x=f'Rather a concert? <a href="#{cid("peanuts-jazz-with-the-chris-white-trio-lake-forest-il")}" data-card="">Peanuts Jazz with the Chris White Trio</a> plays Gorton Center in Lake Forest on December 17.'),
]
TR_H = 'Christmas train rides near the North Shore'
TR_P = 'The CTA Holiday Train runs the Purple Line through Evanston and Wilmette and the Yellow Line to Skokie, and Glenview&rsquo;s park district rides Metra with Santa. The Happy Holiday Railway in Union is an hour west.'
TRAINS = trains('Santa trains near the North Shore', [TRAIN_ROWS['union'], TRAIN_ROWS['wheaton'], TRAIN_ROWS['elgin']],
                'The Illinois Railway Museum in Union, Metra out of Wheaton and the trolley museum in South Elgin.')
BREAK_H = 'Things to do on the North Shore with kids December 26 to 30, 2026'
BREAK_P = 'Both light shows keep going after Christmas, and Heller Nature Center&rsquo;s ornament hunt runs into January.'
BREAK = auto_break(E)
CALM_P = 'For a quieter outing, the ornament hunt at Heller Nature Center is self-guided on the trails, and the library and park district hours are small and short.'
CALM = auto_calm(E)
NEAR = nb('north-shore')
HIST = dict(h='The story of Christmas on the North Shore',
            lede='The North Shore&rsquo;s Christmas still runs on its old landmarks: an 1856 house in Glenview, the lake beaches and the Chicago Botanic Garden.',
            steps=[('1856', 'The Kennicott House at The Grove', 'Glenview opens the Kennicott family&rsquo;s house by candlelight for its Christmas past tours.'),
                   ('Rail lines', 'The CTA Holiday Train', 'The Holiday Train runs the Purple Line through Evanston to Linden in Wilmette, with Santa riding along.'),
                   ('Garden', 'Lightscape in Glencoe', 'The Chicago Botanic Garden lights a walking trail on select evenings from November into January.'),
                   ('2026', 'This year', 'Willow Hill Golf Course in Northbrook runs its drive-thru show nightly from November 13 to January 3.')],
            today=[('Lightscape', 'select evenings to January 3.'), ('Willow Hill Lights', 'nightly from 5 pm to January 3.'),
                   ('CTA Holiday Train', 'Evanston, December 16, 18 and 19.'), ('Santa Trail in Park Ridge', 'Saturday, December 12.'),
                   ('Great Ornament Hunt', 'Heller Nature Center, December 19 to January 4.')],
            kid='At Mallinckrodt Park in Wilmette, Santa&rsquo;s mailbox sits in the gazebo, and the elves meet kids there on December 10.')
HIST_FAQ = [('When is Lightscape at the Chicago Botanic Garden in 2026?', 'Select evenings from November 13, 2026 to January 3, 2027, 4:30 to 10:30 pm, closed Thanksgiving Day and Christmas Day. Tickets are timed, and the price changes with the date and time.'),
            ('How much is Willow Hill Lights in Northbrook?', 'The host lists $40 a standard vehicle when bought online. The drive-thru runs seven days a week from November 13, 2026 to January 3, 2027, from 5 pm.'),
            ('Which towns does this guide cover?', 'Evanston, Skokie, Wilmette, Winnetka, Glencoe, Glenview, Northbrook, Niles, Park Ridge, Des Plaines, Morton Grove, Deerfield, Highland Park and Lake Forest. Chicago and Waukegan have their own guides.'),
            ('What is free at Christmas on the North Shore?', 'Watching the CTA Holiday Train, Santa photos at Linden station on December 19, the Deerfield Winter Celebration, the Evanston Children&rsquo;s Choir concert and the Heller ornament hunt are free.')]
EXTRA_SQL = []
