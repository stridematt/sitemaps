from ev_fl_all import pick
from reg_fl_base import FL, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('sanford'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): parades lead ("sanford christmas parade 2026" 252 impressions, DeLand 154,
# DeBary 108, Deltona 86, Oviedo 64, Orange City 40), then tree lightings that are already over. The Sanford Parade of
# Lights was canceled by the city (flooding at Lake Monroe), so this guide leads with the DeLand light show and its weekend
# page with the Deltona parade.
# The key is seminole-county (base /christmas-events/seminole-county-fl, a placeholder) because /christmas-events/sanford-fl is a
# real town page that this guide takes in; the address keeps the name people search, Sanford. Event pages that already win with clicks stay out of the description (guideSkip in
# wk-cities/seminole-county-fl.js): Light Up the Holidays in Altamonte Springs, Holiday in the Park in Lake Mary, Butler Express.
R = dict(FL, key='seminole-county', lat=28.85, lng=-81.22, path=G.format('sanford'), name='Sanford and Seminole County',
         short='Sanford', say='Sanford and Seminole County', **{'in': 'in Sanford and Seminole County'},
         h1='Christmas Events in Sanford and Seminole County for Kids, Families and Couples (2026)',
         seo_title='Sanford Christmas Events 2026: Seminole County and DeLand',
         seo_desc='Christmas events around Sanford: the free DeLand Christmas Light Show, DeBary Winter Walk of Lights, Oviedo Winterfest and the Deltona parade, each checked.',
         towns=['Sanford', 'Oviedo', 'Lake Mary', 'Longwood', 'Casselberry', 'Winter Springs', 'Altamonte Springs', 'DeLand', 'Deltona', 'DeBary'],
         picks=['the-deland-christmas-light-show-fl', 'winter-walk-of-lights-debary-fl', 'holiday-candlelight-tours-at-debary-hall-fl', 'winterfest-oviedo-fl',
                'deltona-holiday-parade-fl', 'orange-city-christmas-parade-lights-camera-christmas-fl', 'debary-christmas-parade-fl',
                'st-lucia-festival-at-the-museum-of-seminole-county-history-sanford-fl', 'campfire-christmas-at-university-carillon-oviedo-fl', 'oviedo-santa-run-fl',
                'parrandas-at-deltona-regional-library-amphitheatre-fl', 'casselberry-holiday-art-and-music-in-the-park-and-berry-bazaar-fl'],
         nb=nb('sanford'),
         faq_events=['the-deland-christmas-light-show-fl', 'winter-walk-of-lights-debary-fl', 'holiday-candlelight-tours-at-debary-hall-fl', 'winterfest-oviedo-fl',
                     'deltona-holiday-parade-fl', 'campfire-christmas-at-university-carillon-oviedo-fl'])

LEDE = ('North of Orlando, Christmas comes in small town doses. DeLand has a free light show set to music every night through December 31, DeBary lights a walk through Gateway Park, '
        'and the historic DeBary Hall opens its mansion for candlelight tours on December 11 and 12. Oviedo, Deltona, Orange City and DeBary all hold their own parades and festivals, '
        'and Oviedo ends the run with Campfire Christmas at the University Carillon on December 21. We checked every one on its host&rsquo;s page, and anything already over is off the page.')
WHO = [('With our kids', 'A morning at <a href="/christmas-events/winterfest-oviedo-fl">Winterfest in Oviedo</a>, where one $25 wristband covers every ride, then the free St. Lucia Festival in Sanford that afternoon.'),
       ('With the grandparents and cousins', 'The <a href="/christmas-events/debary-christmas-parade-fl">DeBary Christmas Parade</a> on Sunday afternoon, then the Winter Walk of Lights once it is dark.'),
       ('Just the two of us', 'A candlelight tour of <a href="/christmas-events/holiday-candlelight-tours-at-debary-hall-fl">DeBary Hall</a>, then the music and lights at the DeLand Christmas Light Show.')]
HOW_H = 'How we&rsquo;d use this guide for a Christmas around Sanford'
HOW = ['<strong><a href="#find">Start with the filters</a></strong>. The guide runs from Altamonte Springs and Lake Mary up through Sanford to Deltona, DeBary and DeLand, so pick your side of Lake Monroe first.',
       '<strong>Tap a card</strong> for its hours, price, ages and a map, with our note for parents and an add to calendar button.',
       '<strong>Keep an eye on the Santa runs.</strong> Oviedo, Casselberry, Winter Springs and DeBary send Santa through the neighborhoods on set nights, and each card has its route days.']
BIG_P = 'Twelve we would plan a Seminole and West Volusia December around, from the DeLand lights to the Oviedo carillon. Dates match each host&rsquo;s page; open a card for prices and our note.'
FOUND_WHERE = 'in Sanford, Oviedo, Lake Mary, Longwood, Casselberry, Winter Springs, Altamonte Springs, DeLand, Deltona and DeBary'
DAYS_H = 'Three Christmas days around Sanford, the way we would plan them'
DAYS_P = 'A Saturday in Oviedo and Sanford with our kids, a Sunday in DeBary with the whole family, and a Friday night of candlelight for the two of us. Tap a stop to open its card.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Rides in Oviedo, then a Swedish festival in Sanford', lede='Saturday, December 12, Oviedo and Sanford.',
      stops=[('10 am', 'winterfest-oviedo-fl', 'Winterfest in Oviedo', 'Center Lake Park; a $25 wristband covers every ride and activity.'),
             ('Noon', 'st-lucia-festival-at-the-museum-of-seminole-county-history-sanford-fl', 'St. Lucia Festival', 'Free at the Museum of Seminole County History, noon to 4.')],
      x=f'Rather start with pancakes? <a href="#{cid("breakfast-with-santa-and-mrs-claus-at-texas-roadhouse-in-sanford-fl")}" data-card="">Breakfast with Santa and Mrs. Claus</a> at the Sanford Texas Roadhouse runs 8 to 11 that morning.'),
 dict(k='family', who='With the whole family', ti='A parade, then a walk of lights', lede='Sunday, December 13, DeBary.',
      stops=[('3 pm', 'debary-christmas-parade-fl', 'DeBary Christmas Parade', 'Along U.S. Highway 17-92.'),
             ('6 pm', 'winter-walk-of-lights-debary-fl', 'Winter Walk of Lights', 'Free at Gateway Park, with free cocoa on Friday to Sunday nights while it lasts.')],
      x=f'Need a quieter hour first? <a href="#{cid("sensory-friendly-photos-with-santa-at-success-on-the-spectrum-sanford-fl")}" data-card="">Sensory friendly photos with Santa</a> run 2 to 5 that afternoon in Sanford.'),
 dict(k='couple', who='Just the two of us', ti='Candlelight at DeBary Hall, then the DeLand lights', lede='Friday, December 11. Advance tickets for the tour are required.',
      stops=[('5:30 pm', 'holiday-candlelight-tours-at-debary-hall-fl', 'Holiday Candlelight Tours at DeBary Hall', '$10 adults; tours last about 30 minutes.'),
             ('After', 'the-deland-christmas-light-show-fl', 'The DeLand Christmas Light Show', 'Free; shows repeat through the evening until about 9:30.')],
      x=f'Later in the month? <a href="#{cid("campfire-christmas-at-university-carillon-oviedo-fl")}" data-card="">Campfire Christmas at the University Carillon</a> in Oviedo is free on December 21.'),
]
TR_H = 'Christmas train rides near Sanford'
TR_P = 'We did not find a Santa train in Seminole County itself. The pages below have the nearest train outings, and our Florida Christmas train guide has every ride in the state.'
TRAINS = trains([TRAIN_ROWS['tavares'], TRAIN_ROWS['wgarden'], TRAIN_ROWS['parrish']], 'The Orange Blossom Cannonball in Tavares, the railroad museum in Winter Garden and the North Pole Express in Parrish.')
BREAK_H = 'Things to do around Sanford with kids December 26 to 30, 2026'
BREAK_P = 'Most of the festivals end before Christmas, but the DeLand light show runs every night to December 31.'
BREAK = auto_break(E)
CALM_P = 'A few hosts plan quieter visits: Success On The Spectrum in Sanford holds sensory friendly photos with Santa, and the DeBary library runs short holiday programs.'
CALM = auto_calm(E)
NEAR = nb('sanford')
HIST = dict(h='The story of Christmas around Sanford and DeBary',
            lede='The towns on Lake Monroe and the St. Johns River keep their Christmas close to home: a historic house by candlelight, hometown parades and Santa on a fire truck.',
            steps=[('History', 'DeBary Hall', 'The county says DeBary Hall was the winter retreat of Frederick deBary, a European born champagne merchant; it opens by candlelight each December.'),
                   ('Tradition', 'The St. Lucia Festival', 'The Museum of Seminole County History in Sanford holds a St. Lucia Festival, with a processional, crafts and choirs.'),
                   ('Every year', 'Santa in the neighborhoods', 'Oviedo, Casselberry, Winter Springs and DeBary send Santa down their streets on set nights in December.'),
                   ('2026', 'This year', 'The DeLand Christmas Light Show plays every night from December 1 to 31, with shows from 5:30 pm.')],
            today=[('The DeLand Christmas Light Show', 'free, nightly through December 31.'), ('Winter Walk of Lights', 'free at Gateway Park in DeBary, to December 20.'),
                   ('Holiday Candlelight Tours at DeBary Hall', 'December 11 and 12.'), ('Winterfest in Oviedo', 'Saturday, December 12.'),
                   ('Campfire Christmas at the University Carillon', 'Oviedo, December 21.')],
            kid='In DeBary, Santa rides through the north side of town on December 15 and the south side on December 17, starting at 5:30 pm.')
HIST_FAQ = [('Is the Sanford Christmas parade still on in 2026?', 'No. The City of Sanford canceled its Parade of Lights, set for December 12, because flooding around Lake Monroe and the St. Johns River took over the staging areas. Deltona and Orange City hold their parades that evening, and DeBary&rsquo;s is on Sunday, December 13.'),
            ('When is the DeLand Christmas Light Show?', 'Every night from December 1 to 31, 2026, at 1025 West Minnesota Avenue. Shows start at 5:30 pm, last about 30 minutes and repeat until about 9:30 pm. It is free.'),
            ('Which towns does this guide cover?', 'Sanford, Lake Mary, Longwood, Altamonte Springs, Casselberry, Winter Springs and Oviedo in Seminole County, plus DeLand, Deltona, DeBary and Orange City across the river in West Volusia. Orlando and Port Orange have their own guides.'),
            ('What is free at Christmas around Sanford?', 'The DeLand Christmas Light Show, the Winter Walk of Lights in DeBary, the St. Lucia Festival in Sanford, the Oviedo Santa Run and Campfire Christmas at the University Carillon are all free.')]
EXTRA_SQL = []
