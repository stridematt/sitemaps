from ev_ca_all import pick
from reg_ca_base import CA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('sgv'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): "pasadena christmas parade 2026" (~230, past), "pasadena tree lighting"
# (~120, past), "glendale glitters" (~90), the Glendale parade (past) and the San Gabriel tree lighting (past). Still
# ahead: Luminaria Nights in Claremont, Pomona's parade, Glendale's Nutcrackers and a Dickens Christmas in Brand Park.
R = dict(CA, key='san-gabriel-valley', lat=34.10, lng=-117.95, path=G.format('san-gabriel-valley'), name='Pasadena and the San Gabriel Valley',
         short='Pasadena', say='Pasadena and the San Gabriel Valley', **{'in': 'in Pasadena and the San Gabriel Valley'},
         h1='Christmas Events in Pasadena and the San Gabriel Valley for Kids, Families and Couples (2026)',
         seo_title='Pasadena Christmas Events 2026: San Gabriel Valley Activities',
         seo_desc='Christmas events in Pasadena and the San Gabriel Valley: Luminaria Nights in Claremont, the Pomona Holiday Parade and a Dickens Christmas in Glendale, each checked.',
         towns=['Pasadena', 'Glendale', 'Claremont', 'Pomona', 'La Verne', 'Arcadia', 'Monterey Park', 'La Puente'],
         picks=['luminaria-nights-at-california-botanic-garden-claremont-ca', 'downtown-pomona-holiday-parade-and-holiday-at-the-plaza-ca', 'a-dickens-christmas-at-the-doctors-house-in-brand-park-glendale-ca',
                'the-nutcracker-by-red-chair-productions-at-the-alex-theatre-glendale-ca', 'the-living-nativity-at-granite-creek-community-church-claremont-ca', 'a-crescendo-christmas-at-the-dailey-theater-la-verne-ca',
                'photos-with-santa-at-one-colorado-pasadena-ca', 'santa-snacks-and-stories-at-one-colorado-pasadena-ca', 'santas-jolly-journey-monterey-park-ca', 'storytime-with-santa-arcadia-ca'],
         nb=nb('san-gabriel-valley'),
         faq_events=['luminaria-nights-at-california-botanic-garden-claremont-ca', 'downtown-pomona-holiday-parade-and-holiday-at-the-plaza-ca', 'a-dickens-christmas-at-the-doctors-house-in-brand-park-glendale-ca',
                     'the-living-nativity-at-granite-creek-community-church-claremont-ca', 'photos-with-santa-at-one-colorado-pasadena-ca', 'santa-snacks-and-stories-at-one-colorado-pasadena-ca'])

LEDE = ('The San Gabriel Valley keeps Christmas close to home. Claremont&rsquo;s botanic garden glows for Luminaria Nights through December 19, Pomona holds its holiday parade on Saturday, December 12, '
        'and Glendale has a Dickens Christmas in Brand Park and two Nutcrackers at the Alex Theatre. In Pasadena, Santa sits for photos at One Colorado until Christmas Eve. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'Santa, snacks and stories at <a href="/christmas-events/santa-snacks-and-stories-at-one-colorado-pasadena-ca">One Colorado in Pasadena</a> on Sunday, December 20, free.'),
       ('With the grandparents and cousins', 'The free <a href="/christmas-events/downtown-pomona-holiday-parade-and-holiday-at-the-plaza-ca">Pomona Holiday Parade</a>, with the plaza open from 3 pm.'),
       ('Just the two of us', 'An evening walk at <a href="/christmas-events/luminaria-nights-at-california-botanic-garden-claremont-ca">Luminaria Nights</a> in Claremont, then dinner in the Village.')]
HOW_H = 'How we&rsquo;d plan a San Gabriel Valley Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. Pick a town: Pasadena and Glendale to the west, Claremont, La Verne and Pomona to the east.',
       '<strong>Open an event</strong>. Tap an event for its times, prices, ages and map, plus our note for parents and a calendar button.',
       '<strong>Book Luminaria Nights early.</strong> It runs only on Fridays and Saturdays, and the last night is December 19.']
BIG_P = 'The ten we would build a San Gabriel Valley December around, from Pasadena to Claremont. Each date matches the organizer&rsquo;s site; tap a card for prices and our note.'
FOUND_WHERE = 'in Pasadena, Glendale, Claremont, Pomona, La Verne, Arcadia and Monterey Park'
DAYS_H = 'Our perfect Christmas day in the San Gabriel Valley, three ways'
DAYS_P = 'Three weekend days: Pasadena with our kids, Pomona with the whole family, and Claremont for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Stories with Santa in Pasadena', lede='Sunday, December 20, Pasadena.',
      stops=[('Morning', 'santa-snacks-and-stories-at-one-colorado-pasadena-ca', 'Santa Snacks and Stories at One Colorado', 'Free.'),
             ('Later', 'photos-with-santa-at-one-colorado-pasadena-ca', 'Photos with Santa at One Colorado', '$25 to $35.')],
      x=f'Closer to Arcadia? <a href="#{cid("storytime-with-santa-arcadia-ca")}" data-card="">Storytime with Santa</a> there is free on December 12.'),
 dict(k='family', who='With the whole family', ti='The Pomona parade and the plaza', lede='Saturday, December 12, Pomona.',
      stops=[('3 pm', 'downtown-pomona-holiday-parade-and-holiday-at-the-plaza-ca', 'Holiday at the Plaza', 'Free; the plaza opens at 3.'),
             ('6 pm', 'downtown-pomona-holiday-parade-and-holiday-at-the-plaza-ca', 'Downtown Pomona Holiday Parade', 'Starts near Centennial Park.')],
      x=f'Rather a show? <a href="#{cid("a-crescendo-christmas-at-the-dailey-theater-la-verne-ca")}" data-card="">A Crescendo Christmas</a> in La Verne runs December 11 to 13.'),
 dict(k='couple', who='Just the two of us', ti='Luminaria Nights in Claremont', lede='A Friday or Saturday evening through December 19.',
      stops=[('Evening', 'luminaria-nights-at-california-botanic-garden-claremont-ca', 'Luminaria Nights at California Botanic Garden', '$23 adults.'),
             ('After', '', 'Dinner in Claremont', 'Our pick for after the garden.')],
      x=f'Rather Dickens? <a href="#{cid("a-dickens-christmas-at-the-doctors-house-in-brand-park-glendale-ca")}" data-card="">A Dickens Christmas</a> in Glendale is Sunday, December 13, $10.'),
]
TR_H = 'Christmas train rides near the San Gabriel Valley'
TR_P = 'There is no Christmas train in the valley itself. The closest are the North Pole Railway at Travel Town and the Holiday Lights Train in Los Angeles.'
TRAINS = trains([TRAIN_ROWS['travel'], TRAIN_ROWS['lights'], TRAIN_ROWS['perris']], 'Two in Los Angeles and The Polar Express in Perris.')
BREAK_H = 'Things to do in the San Gabriel Valley with kids December 26 to 30, 2026'
BREAK_P = 'Everything here ends by Christmas Eve; the Los Angeles guide has more for the week after.'
BREAK = auto_break(E)
CALM_P = 'The library storytimes and the One Colorado story hour are short and small.'
CALM = auto_calm(E) or [('Small and short', [('storytime-with-santa-arcadia-ca', 'a free storytime with Santa, December 12.')])]
NEAR = nb('san-gabriel-valley')
HIST = dict(h='The story of Christmas in the San Gabriel Valley',
            lede='The valley&rsquo;s Christmas is a town-by-town affair: parades in Pomona, lanterns in Claremont, Dickens in Glendale.',
            steps=[('Claremont', 'Luminaria Nights', 'California Botanic Garden lights its paths with luminarias on December weekends.'),
                   ('Pomona', 'The Downtown Holiday Parade', 'Pomona&rsquo;s parade sets off near Centennial Park on a Saturday evening.'),
                   ('Glendale', 'A Dickens Christmas', 'The Doctors House in Brand Park is dressed for a Dickens Christmas.'),
                   ('2026', 'This year', 'Two companies dance The Nutcracker at the Alex Theatre in Glendale.')],
            today=[('Luminaria Nights', 'Fridays and Saturdays through December 19.'), ('Pomona Holiday Parade', 'free, December 12.'),
                   ('A Dickens Christmas', 'December 13 in Brand Park.'), ('The Living Nativity', 'free, December 18 to 20 in Claremont.'), ('Santa at One Colorado', 'through December 24.')],
            kid='At One Colorado in Pasadena, Santa reads stories and shares snacks on Sunday, December 20.')
HIST_FAQ = [('When is Luminaria Nights in 2026?', 'Fridays and Saturdays from December 4 to December 19, 2026, at California Botanic Garden in Claremont. Adult tickets are $23.'),
            ('When is the Pomona Holiday Parade?', 'Saturday, December 12, 2026. Holiday at the Plaza runs 3 to 9 pm, and the parade starts at 6 pm near Centennial Park. It is free.'),
            ('Which towns does this guide cover?', 'Pasadena, Glendale, Arcadia, Monterey Park, Claremont, La Verne, Pomona, Covina, West Covina, La Puente and the towns around them. Los Angeles has its own guide.'),
            ('Where can we see Santa in Pasadena?', 'At One Colorado: photos with Santa through December 24 ($25 to $35), and a free Santa Snacks and Stories on December 20.')]
EXTRA_SQL = []
