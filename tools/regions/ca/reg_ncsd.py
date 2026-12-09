from ev_ca_all import pick
from reg_ca_base import CA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('ncsd'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): Poway's Christmas in the Park (~270 impressions, our event page at
# position 6.6 with clicks, so it keeps the name), the Escondido and Encinitas parades (past), the Oceanside boat parade
# (~130) and the Coaster Holiday Express. "Oceanside" is the biggest name people type, so it leads the title.
R = dict(CA, key='north-county-san-diego', lat=33.13, lng=-117.20, path=G.format('north-county-san-diego'), name='North County San Diego',
         short='North County', say='North County San Diego', **{'in': 'in North County San Diego'},
         h1='Christmas Events in North County San Diego for Kids, Families and Couples (2026)',
         seo_title='Oceanside and North County Christmas Events 2026 for Kids',
         seo_desc='Christmas events in North County San Diego: the Oceanside Harbor Parade of Lights, Del Mar&rsquo;s Coastal Christmas lights and the Bethlehem Walk, each checked.',
         towns=['Oceanside', 'Carlsbad', 'Escondido', 'Del Mar', 'Poway', 'San Marcos', 'Vista', 'Solana Beach', 'Julian', 'Fallbrook'],
         picks=['oceanside-harbor-parade-of-lights-ca', 'coastal-christmas-holiday-light-spectacular-at-the-del-mar-fairgrounds-ca', 'bethlehem-walk-of-escondido-ca',
                'boat-ride-with-santa-in-oceanside-harbor-ca', 'lakehouse-winter-wonderland-at-lake-san-marcos-ca', 'christmas-under-the-stars-at-magee-park-carlsbad-ca',
                'city-ballet-the-nutcracker-escondido-ca', 'teddy-bear-tea-at-park-hyatt-aviara-carlsbad-ca', 'light-up-the-night-christmas-festival-in-oceanside-ca',
                'a-christmas-carol-at-julian-high-school-little-theater-ca', 'rancho-christmas-at-rancho-guajome-adobe-vista-ca', 'holiday-tree-lighting-at-la-colonia-park-solana-beach-ca'],
         nb=nb('north-county-san-diego'),
         faq_events=['oceanside-harbor-parade-of-lights-ca', 'coastal-christmas-holiday-light-spectacular-at-the-del-mar-fairgrounds-ca', 'bethlehem-walk-of-escondido-ca',
                     'boat-ride-with-santa-in-oceanside-harbor-ca', 'lakehouse-winter-wonderland-at-lake-san-marcos-ca', 'light-up-the-night-christmas-festival-in-oceanside-ca'])

LEDE = ('North County&rsquo;s big Christmas Saturday is December 12: Santa gives $5 boat rides in Oceanside Harbor from 11 am and the Harbor Parade of Lights sails that evening, while Carlsbad holds a free Christmas Under the Stars at Magee Park. '
        'Del Mar&rsquo;s fairgrounds light up for Coastal Christmas on select nights to December 26, Escondido stages its Bethlehem Walk December 11 to 13, and Julian puts on A Christmas Carol. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A $5 <a href="/christmas-events/boat-ride-with-santa-in-oceanside-harbor-ca">boat ride with Santa</a> in Oceanside Harbor on December 12, then the parade of lights that night.'),
       ('With the grandparents and cousins', 'The <a href="/christmas-events/bethlehem-walk-of-escondido-ca">Bethlehem Walk of Escondido</a>, December 11 to 13.'),
       ('Just the two of us', 'A night at <a href="/christmas-events/coastal-christmas-holiday-light-spectacular-at-the-del-mar-fairgrounds-ca">Coastal Christmas</a> at the Del Mar Fairgrounds.')]
HOW_H = 'How we&rsquo;d plan a North County Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. Pick a town: the coast from Oceanside to Del Mar, or inland Escondido, San Marcos, Poway and Julian.',
       '<strong>Open an event</strong>. Tap an event for its times, prices, ages and map, plus our note for parents and a calendar button.',
       '<strong>Make Saturday, December 12 a harbor day.</strong> Santa&rsquo;s boat rides run 11 am to 2:30 pm and the Harbor Parade of Lights is 7 to 9 pm.']
BIG_P = 'The twelve we would build a North County December around, from Oceanside to Julian. Each date matches the organizer&rsquo;s site; tap a card for prices and our note.'
FOUND_WHERE = 'in Oceanside, Carlsbad, Escondido, Del Mar, Poway, San Marcos, Vista, Solana Beach, Julian and Fallbrook'
DAYS_H = 'Our perfect Christmas day in North County, three ways'
DAYS_P = 'Two Saturdays and a weeknight: Oceanside with our kids, Escondido with the whole family, and Del Mar for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa by boat, then the parade', lede='Saturday, December 12, Oceanside.',
      stops=[('11 am', 'boat-ride-with-santa-in-oceanside-harbor-ca', 'Boat Ride with Santa', '20-minute rides, $5 a person; the last leaves at 2:30.'),
             ('7 pm', 'oceanside-harbor-parade-of-lights-ca', 'Oceanside Harbor Parade of Lights', '7 to 9 pm.')],
      x=f'In Carlsbad instead? <a href="#{cid("christmas-under-the-stars-at-magee-park-carlsbad-ca")}" data-card="">Christmas Under the Stars</a> at Magee Park is free that evening.'),
 dict(k='family', who='With the whole family', ti='The Bethlehem Walk', lede='Friday to Sunday, December 11 to 13, Escondido.',
      stops=[('Evening', 'bethlehem-walk-of-escondido-ca', 'Bethlehem Walk of Escondido', 'Friday 6 to 9 pm; Saturday and Sunday from 4 pm.'),
             ('Later in the month', 'city-ballet-the-nutcracker-escondido-ca', 'City Ballet&rsquo;s The Nutcracker', 'December 19 to 23, from $42.')],
      x=f'Rather a farm-style night? <a href="#{cid("lakehouse-winter-wonderland-at-lake-san-marcos-ca")}" data-card="">Lakehouse Winter Wonderland</a> in San Marcos runs to December 24.'),
 dict(k='couple', who='Just the two of us', ti='Coastal Christmas at the fairgrounds', lede='Select nights to December 26, Del Mar.',
      stops=[('From 4 pm', 'coastal-christmas-holiday-light-spectacular-at-the-del-mar-fairgrounds-ca', 'Coastal Christmas at the Del Mar Fairgrounds', 'Adults $27.'),
             ('After', '', 'Dinner in Del Mar', 'Our pick for after the lights.')],
      x=f'Rather a show? <a href="#{cid("a-christmas-carol-at-julian-high-school-little-theater-ca")}" data-card="">A Christmas Carol in Julian</a> plays December 11 to 19.'),
]
TR_H = 'Christmas train rides near North County'
TR_P = 'The North Pole Limited runs in Campo, in the backcountry east of San Diego; The Polar Express in Perris is about an hour north.'
TRAINS = trains([TRAIN_ROWS['campo'], TRAIN_ROWS['perris'], TRAIN_ROWS['irvine']], 'Campo, Perris and Orange.')
BREAK_H = 'Things to do in North County with kids December 26 to 30, 2026'
BREAK_P = 'A few things carry on into the week after Christmas.'
BREAK = auto_break(E)
CALM_P = 'The library programs in Escondido, Ramona and Solana Beach are short and small.'
CALM = auto_calm(E)
NEAR = nb('north-county-san-diego')
HIST = dict(h='The story of Christmas in North County San Diego',
            lede='North County&rsquo;s Christmas happens at the harbor, the fairgrounds and the old adobes.',
            steps=[('Oceanside', 'The Harbor Parade of Lights', 'Lit boats sail Oceanside Harbor on a December Saturday evening.'),
                   ('Escondido', 'The Bethlehem Walk', 'A walk-through Bethlehem over three December evenings.'),
                   ('Vista', 'Rancho Christmas', 'Rancho Guajome Adobe opens for a Rancho Christmas on December 12.'),
                   ('2026', 'This year', 'The Del Mar Fairgrounds light up for Coastal Christmas on select nights to December 26.')],
            today=[('Oceanside Harbor Parade of Lights', 'December 12.'), ('Coastal Christmas', 'Del Mar to December 26.'), ('Bethlehem Walk', 'December 11 to 13.'),
                   ('Lakehouse Winter Wonderland', 'San Marcos to December 24.'), ('City Ballet&rsquo;s The Nutcracker', 'December 19 to 23.')],
            kid='In Oceanside Harbor, Santa takes kids out on 20-minute boat rides on Saturday, December 12, for $5 a person.')
HIST_FAQ = [('When is the Oceanside Harbor Parade of Lights in 2026?', 'Saturday, December 12, 2026, 7 to 9 pm. Earlier that day, Santa gives 20-minute boat rides in the harbor from 11 am to 2:30 pm, $5 a person.'),
            ('How much is Coastal Christmas at the Del Mar Fairgrounds?', 'Adults (13 and up) are $27 and children 4 to 12 are $22, on select nights from December 11 to December 26, 2026, 4 to 9 pm.'),
            ('Which towns does this guide cover?', 'Oceanside, Carlsbad, Vista, San Marcos, Escondido, Encinitas, Solana Beach, Del Mar, Poway, Ramona, Fallbrook and Julian. San Diego has its own guide.'),
            ('What is free at Christmas in North County?', 'Christmas Under the Stars in Carlsbad, Poway&rsquo;s Christmas in the Park, the Solana Beach tree lighting and Oceanside&rsquo;s Light Up the Night festival are free.')]
EXTRA_SQL = []
