from ev_nj_all import pick
from reg_nj_base import NJ, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('south-jersey'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the Vineland (936) and Cherry Hill (533) town pages lead, with Pitman (299); by
# event, the past Collingswood and Vineland parades, the Medford Dickens Festival (past), Boro in Lights in Glassboro (past),
# Night of Lights at Creamy Acres (past) and Christmas Underwater at Adventure Aquarium (154, position 12.6, no clicks). The
# guide leads with Christmas Underwater; the weekend page with the North Pole at Harbaugh Village.
R = dict(NJ, key='south-jersey', lat=39.80, lng=-75.05, path=G.format('south-jersey'), name='Cherry Hill and South Jersey',
         short='South Jersey', say='South Jersey', **{'in': 'in South Jersey'},
         h1='Christmas Events in Cherry Hill, Camden and Mullica Hill for Kids, Families and Couples (2026)',
         seo_title='South Jersey Christmas Events 2026: Camden, Cherry Hill, Pitman',
         seo_desc='Christmas events in South Jersey: Christmas Underwater at Adventure Aquarium, the North Pole at Harbaugh Village, a lights train in Hammonton and Pitman shows.',
         towns=['Camden', 'Gloucester City', 'Collingswood', 'Voorhees', 'Mount Laurel', 'Clementon', 'Sewell', 'Pitman', 'Mullica Hill', 'Hammonton', 'Bridgeton'],
         picks=['christmas-underwater-at-adventure-aquarium-camden-nj', 'north-pole-at-harbaugh-village-mullica-hill-nj', 'didonatos-magical-holiday-express-hammonton-nj',
                'free-santa-visits-at-extraordinary-ed-in-collingswood-nj', 'dr-seusss-how-the-grinch-stole-christmas-pitman-nj', 'gloucester-township-christmas-village-at-veterans-park-clementon-nj',
                'winter-wonderland-at-the-camden-county-police-department-nj', 'the-magic-of-christmas-at-olde-stone-house-historic-village-sewell-nj',
                'christmas-village-at-duffields-farm-market-sewell-nj', 'twas-the-night-before-christmas-pitman-nj', 'winter-wonderland-at-proprietors-park-in-gloucester-city-nj',
                'cookies-with-santa-at-the-voorhees-fire-station-nj'],
         nb=nb('south-jersey'),
         faq_events=['christmas-underwater-at-adventure-aquarium-camden-nj', 'north-pole-at-harbaugh-village-mullica-hill-nj', 'didonatos-magical-holiday-express-hammonton-nj',
                     'free-santa-visits-at-extraordinary-ed-in-collingswood-nj', 'dr-seusss-how-the-grinch-stole-christmas-pitman-nj',
                     'gloucester-township-christmas-village-at-veterans-park-clementon-nj'])

LEDE = ('South Jersey&rsquo;s Christmas is a mix of the Camden waterfront and farm country. Adventure Aquarium runs Christmas Underwater through Christmas Eve, included with admission, '
        'Harbaugh Village in Mullica Hill opens its North Pole on set nights to December 23, and DiDonato&rsquo;s in Hammonton sends a train through the lights every night from December 4 to 23. '
        'Collingswood has free Santa visits every December weekend, and the Broadway Theatre of Pitman stages the Grinch and a sing-along for little ones. Every date is from the organizer&rsquo;s own page, and past events are gone.')
WHO = [('With our kids', 'A morning sing-along at <a href="/christmas-events/twas-the-night-before-christmas-pitman-nj">Twas the Night Before Christmas</a> in Pitman, $10 a seat.'),
       ('With the grandparents and cousins', 'A night at the <a href="/christmas-events/north-pole-at-harbaugh-village-mullica-hill-nj">North Pole at Harbaugh Village</a>; tickets are cheaper online.'),
       ('Just the two of us', 'The Grinch musical at the <a href="/christmas-events/dr-seusss-how-the-grinch-stole-christmas-pitman-nj">Broadway Theatre of Pitman</a> on a Friday at 8 pm.')]
HOW_H = 'How we&rsquo;d use this guide for a South Jersey Christmas'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Camden, Gloucester City, Collingswood and Voorhees sit just across the river from Philadelphia; Sewell, Pitman and Mullica Hill are in Gloucester County, and Hammonton and Bridgeton are farther south.',
       '<strong>Open a card</strong> for hours, prices, ages, a map, our note for parents and an add-to-calendar button.',
       '<strong>Buy the lights tickets online.</strong> Harbaugh Village and DiDonato&rsquo;s both charge more at the door, and DiDonato&rsquo;s sells door tickets only if any are left.']
BIG_P = 'The twelve we would plan a South Jersey December around, from the Camden waterfront to Hammonton. Every date matches its organizer; tap a card for prices and our note.'
FOUND_WHERE = 'in Camden, Gloucester City, Collingswood, Voorhees, Clementon, Sewell, Pitman, Mullica Hill and Hammonton'
DAYS_H = 'Our perfect Christmas day in South Jersey, three ways'
DAYS_P = 'Two Saturdays and a Friday night: a sing-along and the North Pole with our kids, two Christmas villages with the whole family, and the lights train and the Grinch for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A sing-along, then the North Pole', lede='Saturday, December 19, Pitman and Mullica Hill.',
      stops=[('10 am', 'twas-the-night-before-christmas-pitman-nj', 'Twas the Night Before Christmas', '$10 a seat at the Broadway Theatre of Pitman.'),
             ('2 pm', 'north-pole-at-harbaugh-village-mullica-hill-nj', 'North Pole at Harbaugh Village', 'Saturdays 1 to 9 pm; $15.95 online.')],
      x=f'Closer to Cherry Hill? <a href="#{cid("cookies-with-santa-at-the-voorhees-fire-station-nj")}" data-card="">Cookies with Santa</a> at the Voorhees fire station runs 10 to 2 that day.'),
 dict(k='family', who='With the whole family', ti='Two Christmas villages in one day', lede='Saturday, December 12, Sewell and Clementon.',
      stops=[('11 am', 'christmas-village-at-duffields-farm-market-sewell-nj', 'Christmas Village at Duffield&rsquo;s Farm Market', 'Santa until 1:30 pm; $8 a family for the meet and greet.'),
             ('5 pm', 'gloucester-township-christmas-village-at-veterans-park-clementon-nj', 'Gloucester Township Christmas Village', 'The choir sings at 6 and the tree lights at 6:30.')],
      x=f'Rather a quieter night? <a href="#{cid("the-magic-of-christmas-at-olde-stone-house-historic-village-sewell-nj")}" data-card="">The Magic of Christmas at Olde Stone House</a> is free that evening, 5:30 to 8:30.'),
 dict(k='couple', who='Just the two of us', ti='A lights train, then the Grinch', lede='Friday, December 18, Hammonton and Pitman. We&rsquo;d book the sitter early.',
      stops=[('5 pm', 'didonatos-magical-holiday-express-hammonton-nj', 'DiDonato&rsquo;s Magical Holiday Express', 'First train at 4:45 pm; $22.95 a person online on a Friday.'),
             ('8 pm', 'dr-seusss-how-the-grinch-stole-christmas-pitman-nj', 'How the Grinch Stole Christmas', '$35 a ticket at the Broadway Theatre of Pitman.')],
      x=f'Rather stay in the city? <a href="#{cid("christmas-underwater-at-adventure-aquarium-camden-nj")}" data-card="">Christmas Underwater at Adventure Aquarium</a> is on through Christmas Eve.'),
]
TR_H = 'Christmas train rides near South Jersey'
TR_P = 'The Woodstown Central Railroad runs Christmas trains in Salem County, and Cape May Seashore Lines runs its Santa Express from Richland and Tuckahoe. DiDonato&rsquo;s lights train in Hammonton is on this page.'
TRAINS = trains([TRAIN_ROWS['woodstown'], TRAIN_ROWS['seashore']], 'Woodstown and the Seashore Lines.', 'Santa trains near South Jersey')
BREAK_H = 'Things to do in South Jersey with kids December 26 to 30, 2026'
BREAK_P = 'Most of the lights close before Christmas here, but the Calamari Sisters&rsquo; Christmas Carol plays Pitman on December 26 and 27.'
BREAK = auto_break(E)
CALM_P = 'A few events are small and short: the drop-in card table at the Mount Laurel Library and Cookies with Santa at the Voorhees fire station.'
CALM = auto_calm(E)
NEAR = nb('south-jersey')
HIST = dict(h='The story of Christmas in South Jersey',
            lede='South Jersey keeps its Christmas close to home: farm markets, fire stations, a small-town theater and the Camden waterfront.',
            steps=[('Waterfront', 'Adventure Aquarium', 'Camden&rsquo;s aquarium holds Christmas Underwater every December.'),
                   ('Farm', 'Harbaugh Village', 'Mullica Hill&rsquo;s farm village becomes the North Pole on set nights.'),
                   ('Lights', 'DiDonato&rsquo;s', 'Hammonton&rsquo;s family fun center runs a train through millions of lights.'),
                   ('2026', 'This year', 'Gloucester Township holds its fifth Christmas Village at Veterans Park on December 12.')],
            today=[('Christmas Underwater', 'Adventure Aquarium, to December 24.'), ('North Pole at Harbaugh Village', 'set nights to December 23.'),
                   ('DiDonato&rsquo;s Magical Holiday Express', 'nightly to December 23.'), ('Santa in Collingswood', 'free, weekends to December 20.'),
                   ('The Grinch in Pitman', 'December 11 to 20.')],
            kid='At Santa&rsquo;s Collingswood headquarters on Haddon Avenue, children can drop off a wish list and take a photo with him, and the borough says the visits are free.')
HIST_FAQ = [('Is Christmas Underwater at Adventure Aquarium extra?', 'No. The aquarium says the holiday program is included with general admission, through December 24, 2026.'),
            ('When is the North Pole at Harbaugh Village open in 2026?', 'Set nights to December 23: December 11 to 13 and December 17 to 23. Weekdays 4:30 to 9 pm, Saturdays 1 to 9 pm, Sundays 1 to 8 pm. Admission is $15.95 online or $19.95 on site.'),
            ('Which towns does this guide cover?', 'Camden, Gloucester City, Cherry Hill, Collingswood, Voorhees, Mount Laurel, Clementon, Sewell, Pitman, Mullica Hill, Hammonton, Bridgeton and Vineland. North Jersey and the Jersey Shore have their own guides.'),
            ('What is free at Christmas in South Jersey?', 'Santa&rsquo;s visits in Collingswood, the Camden County Police Winter Wonderland on December 17 and The Magic of Christmas at Olde Stone House are free.')]
EXTRA_SQL = []
