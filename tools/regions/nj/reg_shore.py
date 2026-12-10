from ev_nj_all import pick
from reg_nj_base import NJ, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('jersey-shore'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the Atlantic City town page is New Jersey's busiest (1,029 impressions, 34 clicks);
# then the past Ship Bottom (530 on its event page) and Ocean City parades, the Red Bank parade (past), the Smithville light show
# (602 on its event page, "smithville light show"), the Manahawkin market (451) and Santa at Ocean County Mall (469). Pine Creek's
# Santa trains have a ride page. The guide leads with the Smithville light show; the weekend page with the Manahawkin market.
R = dict(NJ, key='jersey-shore', lat=39.90, lng=-74.25, path=G.format('jersey-shore'), name='Atlantic City and the Jersey Shore',
         short='Jersey Shore', say='the Jersey Shore', **{'in': 'on the Jersey Shore'},
         h1='Christmas Events in Atlantic City, Toms River and Red Bank for Kids, Families and Couples (2026)',
         seo_title='Jersey Shore Christmas Events 2026: Atlantic City to Red Bank',
         seo_desc='Christmas on the Jersey Shore: the Smithville light show, Storybook Land, Santa at Longstreet Farm, Nutcrackers in Red Bank and the Atlantic City parade.',
         towns=['Atlantic City', 'Smithville', 'Egg Harbor City', 'Egg Harbor Township', 'Beach Haven', 'Manahawkin', 'Toms River', 'Freehold', 'Holmdel', 'Red Bank', 'Long Branch'],
         picks=['holiday-light-show-on-the-lake-at-historic-smithville-nj', 'christmas-fantasy-with-lights-at-storybook-land-egg-harbor-township-nj',
                'vintner-wonderland-at-renault-winery-egg-harbor-city-nj', 'atlantic-city-holiday-parade-and-market-nj', 'holiday-wonderland-and-christmas-market-manahawkin-nj',
                'visit-with-santa-at-historic-longstreet-farm-holmdel-nj', 'the-nutcracker-red-bank-nj', 'jolly-trolley-rides-in-downtown-freehold-nj',
                'holiday-inn-at-surflight-theatre-beach-haven-nj', 'cirque-dreams-holidaze-atlantic-city-nj', 'broadway-for-the-holidays-at-the-grunin-center-toms-river-nj',
                'santa-photos-at-ocean-county-mall-toms-river-nj'],
         nb=nb('jersey-shore'),
         faq_events=['holiday-light-show-on-the-lake-at-historic-smithville-nj', 'christmas-fantasy-with-lights-at-storybook-land-egg-harbor-township-nj',
                     'vintner-wonderland-at-renault-winery-egg-harbor-city-nj', 'atlantic-city-holiday-parade-and-market-nj',
                     'holiday-wonderland-and-christmas-market-manahawkin-nj', 'visit-with-santa-at-historic-longstreet-farm-holmdel-nj'])

LEDE = ('Christmas at the shore is quieter than summer, and that is the appeal. Historic Smithville lights its lake every night through January 6, Storybook Land in Egg Harbor Township runs Christmas Fantasy with Lights, '
        'and Renault Winery keeps Vintner Wonderland going on weekends with free admission. Atlantic City parades to a holiday market on December 12, Manahawkin holds its Christmas market the same day, '
        'and Monmouth County has Santa on a working farm in Holmdel and two Nutcrackers in Red Bank. We checked every listing with the people who run it, and the ones already over are off the page.')
WHO = [('With our kids', 'Santa in the farmhouse at <a href="/christmas-events/visit-with-santa-at-historic-longstreet-farm-holmdel-nj">Historic Longstreet Farm</a> in Holmdel, December 12 and 13.'),
       ('With the grandparents and cousins', 'An evening walk around the lake for the <a href="/christmas-events/holiday-light-show-on-the-lake-at-historic-smithville-nj">Smithville light show</a>, then dinner in the village.'),
       ('Just the two of us', '<a href="/christmas-events/cirque-dreams-holidaze-atlantic-city-nj">Cirque Dreams Holidaze</a> at Ocean Casino Resort on December 20.')]
HOW_H = 'How we&rsquo;d plan a Christmas at the Jersey Shore'
HOW = ['<strong><a href="#find">Pick a stretch of coast in the filters</a></strong>. Red Bank, Holmdel, Long Branch and Freehold are in Monmouth County; Toms River, Manahawkin and Beach Haven are an hour south; Atlantic City, Smithville and Egg Harbor are another 45 minutes down the Parkway.',
       '<strong>Tap a card</strong> for hours, prices, ages, a map, our note for parents and a calendar link.',
       '<strong>Buy Storybook Land tickets for a set date.</strong> The park sells Christmas Fantasy tickets online only, by the day, and Santa is in his house only until December 23.']
BIG_P = 'Twelve we would plan a shore December around, from Red Bank down to Atlantic City. Each date matches the host&rsquo;s own site; open a card for prices and our note.'
FOUND_WHERE = 'in Atlantic City, Smithville, Egg Harbor, Beach Haven, Manahawkin, Toms River, Freehold, Holmdel, Red Bank and Long Branch'
DAYS_H = 'Our perfect Christmas day on the Jersey Shore, three ways'
DAYS_P = 'A Saturday in Monmouth County with our kids, a Sunday near Atlantic City with everyone, and a Friday night in Red Bank for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa on the farm, then a trolley downtown', lede='Saturday, December 12, Holmdel and Freehold.',
      stops=[('Noon', 'visit-with-santa-at-historic-longstreet-farm-holmdel-nj', 'Santa at Historic Longstreet Farm', 'Noon to 3 pm; no appointment needed.'),
             ('4 pm', 'jolly-trolley-rides-in-downtown-freehold-nj', 'Jolly Trolley Rides in Downtown Freehold', 'Hourly from 3 to 8 pm; tickets from the downtown store online.')],
      x=f'Farther south? The <a href="#{cid("holiday-wonderland-and-christmas-market-manahawkin-nj")}" data-card="">Manahawkin Christmas market</a> runs that day from 11 to 5.'),
 dict(k='family', who='With the whole family', ti='The winery lights, then a holiday circus', lede='Sunday, December 20, Egg Harbor City and Atlantic City.',
      stops=[('Midday', 'vintner-wonderland-at-renault-winery-egg-harbor-city-nj', 'Vintner Wonderland at Renault Winery', 'Free admission and parking; skating costs extra.'),
             ('4 pm', 'cirque-dreams-holidaze-atlantic-city-nj', 'Cirque Dreams Holidaze', 'Ovation Hall at Ocean Casino Resort.')],
      x=f'Rather stay outside? The <a href="#{cid("holiday-light-show-on-the-lake-at-historic-smithville-nj")}" data-card="">Smithville light show</a> is on every night from 5:30.'),
 dict(k='couple', who='Just the two of us', ti='A walk downtown, then the ballet', lede='Friday, December 11, Red Bank. We&rsquo;d book the sitter early.',
      stops=[('Late afternoon', 'red-bank-elf-scavenge-hunt-nj', 'Red Bank Elf Scavenge Hunt', 'Self-guided downtown, any day through December 18.'),
             ('7 pm', 'the-nutcracker-red-bank-nj', 'The Nutcracker in Red Bank', 'At the Count Basie Center; more shows December 12 and 13.')],
      x=f'A week later? <a href="#{cid("broadway-for-the-holidays-at-the-grunin-center-toms-river-nj")}" data-card="">Broadway for the Holidays</a> plays the Grunin Center in Toms River on December 19 at 7:30 pm.'),
]
TR_H = 'Christmas train rides near the Jersey Shore'
TR_P = 'Pine Creek Railroad runs small Santa trains in Allaire State Park, in Wall Township, and Cape May Seashore Lines runs its Santa Express from Richland and Tuckahoe.'
TRAINS = trains([TRAIN_ROWS['pinecreek'], TRAIN_ROWS['seashore']], 'Allaire State Park and the Seashore Lines.', 'Santa trains near the shore')
BREAK_H = 'Things to do on the Jersey Shore with kids December 26 to 30, 2026'
BREAK_P = 'Storybook Land reopens for Christmas Fantasy after Christmas, Smithville&rsquo;s lake stays lit to January 6, and Vintner Wonderland runs weekends into January.'
BREAK = auto_break(E)
CALM_P = 'A few stops here are small and easy: Santa at Longstreet Farm and the photo hour at the Long Branch Arts and Cultural Center.'
CALM = auto_calm(E)
NEAR = nb('jersey-shore')
HIST = dict(h='The story of Christmas on the Jersey Shore',
            lede='The shore&rsquo;s Christmas is built around old villages, small farms and the boardwalk towns.',
            steps=[('Village', 'Historic Smithville', 'The village by the lake in Galloway lights its water every night into January.'),
                   ('Storybook', 'Storybook Land', 'The Egg Harbor Township park turns into Christmas Fantasy with Lights each December.'),
                   ('Farm', 'Historic Longstreet Farm', 'Monmouth County&rsquo;s living history farm in Holmdel hosts Santa in December.'),
                   ('2026', 'This year', 'Atlantic City&rsquo;s Holiday Parade ends at a market in O&rsquo;Donnell Memorial Park on December 12.')],
            today=[('Smithville light show', 'nightly to January 6.'), ('Christmas Fantasy at Storybook Land', 'set dates, tickets by the day.'),
                   ('Vintner Wonderland', 'Renault Winery, weekends to January 18.'), ('Atlantic City Holiday Parade', 'December 12, 4 pm.'),
                   ('Santa at Longstreet Farm', 'December 12 and 13.')],
            kid='At Historic Longstreet Farm in Holmdel, children can bring a letter for Santa, and he reads them there.')
HIST_FAQ = [('When is the Smithville light show in 2026?', 'Every night from November 27, 2026, to January 6, 2027, 5:30 to 8:30 pm, on the lake at Historic Smithville. The village does not list a price for it.'),
            ('When is the Atlantic City Holiday Parade in 2026?', 'Saturday, December 12, 2026, at 4 pm. It ends at the Holiday Market in O&rsquo;Donnell Memorial Park.'),
            ('Which towns does this guide cover?', 'Atlantic City, Smithville, Egg Harbor, Beach Haven, Manahawkin, Barnegat, Toms River, Brick, Point Pleasant Beach, Freehold, Holmdel, Middletown, Red Bank and Long Branch. North Jersey and South Jersey have their own guides.'),
            ('What is free at Christmas on the Jersey Shore?', 'Vintner Wonderland at Renault Winery has free admission and parking, and watching the Atlantic City parade costs nothing. Most other events list a price or tickets on their cards.')]
EXTRA_SQL = []
