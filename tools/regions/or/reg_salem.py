from ev_or_all import pick
from reg_or_base import OR, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('salem'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the Salem town page is Oregon's busiest (2,392 impressions, 117 clicks).
# Searches are mostly the past Salem parade and tree lighting ("salem christmas parade 2026" 1,058), then Lebanon's
# trains ("lebanon christmas train", "candy cane express lebanon": the Candy Cane Express ride page wins them at
# position 3), Storybook Land in Albany (its event page at position 7.6 with clicks) and the Mt. Angel and Silverton
# markets. The guide leads with the Silverton Christmas Market (its event page sits at 8.7); the weekend page with the
# Keizer Holiday Lights Parade.
R = dict(OR, key='salem-mid-valley', lat=44.80, lng=-123.03, path=G.format('salem'), name='Salem and the Mid-Valley',
         short='Salem', say='Salem and the Mid-Valley', **{'in': 'in Salem and the Mid-Valley'},
         h1='Christmas Events in Salem, Albany and Corvallis for Kids, Families and Couples (2026)',
         seo_title='Salem Christmas Events 2026 for Kids and Families',
         seo_desc='Christmas events around Salem, Oregon: the Silverton Christmas Market, the Keizer lights parade, Albany&rsquo;s carousel and Lebanon&rsquo;s Santa trains.',
         towns=['Salem', 'Keizer', 'Silverton', 'Albany', 'Corvallis', 'Lebanon', 'McMinnville', 'Newberg', 'Philomath', 'Woodburn'],
         picks=['silverton-christmas-market-or', 'glow-oregon-glow-around-the-world-in-keizer-or', 'christmas-storybook-land-at-the-linn-county-expo-center-albany-or',
                'candy-cane-express-at-santiam-excursion-trains-lebanon-or', 'keizer-holiday-lights-parade-on-river-road-or', 'the-north-pole-at-eagle-crest-in-newberg-or',
                'american-ballet-academy-a-childrens-nutcracker-salem-or', 'silver-falls-winter-festival-at-silver-falls-state-park-sublimity-or',
                'santa-visits-at-the-historic-carousel-albany-or', 'corvallis-nutcracker-at-ashbrook-independent-school-or',
                'breakfast-with-santa-at-mcmenamins-hotel-oregon-mcminnville-or', 'philomath-parade-of-lights-or'],
         nb=nb('salem'),
         faq_events=['silverton-christmas-market-or', 'glow-oregon-glow-around-the-world-in-keizer-or', 'christmas-storybook-land-at-the-linn-county-expo-center-albany-or',
                     'keizer-holiday-lights-parade-on-river-road-or', 'candy-cane-express-at-santiam-excursion-trains-lebanon-or', 'the-north-pole-at-eagle-crest-in-newberg-or'])

LEDE = ('Salem&rsquo;s Christmas spreads across the whole mid-valley. The Silverton Christmas Market fills The Oregon Garden every night through New Year&rsquo;s Eve, Keizer has Glow Oregon and a lights parade on River Road on December 12, '
        'and Albany turns the Linn County Expo Center into Christmas Storybook Land, free. Lebanon&rsquo;s Santiam trains, Newberg&rsquo;s North Pole at Eagle Crest and two Nutcrackers round it out. '
        'Each listing comes from its host&rsquo;s own page, and the ones already over are gone.')
WHO = [('With our kids', 'A free evening walk through <a href="/christmas-events/christmas-storybook-land-at-the-linn-county-expo-center-albany-or">Christmas Storybook Land</a> in Albany, then Santa at the carousel downtown.'),
       ('With the grandparents and cousins', 'The <a href="/christmas-events/keizer-holiday-lights-parade-on-river-road-or">Keizer Holiday Lights Parade</a> along River Road; it costs nothing to watch.'),
       ('Just the two of us', 'An evening at the <a href="/christmas-events/silverton-christmas-market-or">Silverton Christmas Market</a> in The Oregon Garden.')]
HOW_H = 'How we&rsquo;d use this guide for a mid-valley Christmas'
HOW = ['<strong><a href="#find">Filter by town first</a></strong>. Salem, Keizer and Silverton sit close together; Albany, Corvallis and Lebanon are 30 to 45 minutes south, and McMinnville and Newberg are up in Yamhill County.',
       '<strong>Tap any card</strong> for its hours, prices and ages, a map, our note for parents and an add-to-calendar button.',
       '<strong>Book the trains and timed tickets early.</strong> The Candy Cane Express in Lebanon and Glow Oregon in Keizer sell by the time slot, and the December weekends go first.']
BIG_P = 'Twelve we would plan a mid-valley December around, from Silverton to Philomath. Each date matches its host&rsquo;s site; open a card for prices and our note.'
FOUND_WHERE = 'in Salem, Keizer, Silverton, Albany, Corvallis, Lebanon, McMinnville and Newberg'
DAYS_H = 'Our perfect Christmas day around Salem, three ways'
DAYS_P = 'Two Saturdays and a weeknight: Albany and Keizer with our kids, Lebanon and Silverton with the whole family, and the garden market for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa at the carousel, then the lights parade', lede='Saturday, December 12, Albany and Keizer.',
      stops=[('11 am', 'santa-visits-at-the-historic-carousel-albany-or', 'Santa at the Historic Carousel', 'Free; Santa is in during carousel opening hours.'),
             ('7 pm', 'keizer-holiday-lights-parade-on-river-road-or', 'Keizer Holiday Lights Parade', 'Free, along River Road.')],
      x=f'Rather stay south? <a href="#{cid("christmas-storybook-land-at-the-linn-county-expo-center-albany-or")}" data-card="">Christmas Storybook Land</a> is free most evenings in Albany.'),
 dict(k='family', who='With the whole family', ti='A Santa train, then the garden market', lede='Saturday, December 19, Lebanon and Silverton.',
      stops=[('11 am', 'candy-cane-express-at-santiam-excursion-trains-lebanon-or', 'Candy Cane Express', 'Book the time slot ahead; prices on the card.'),
             ('5 pm', 'silverton-christmas-market-or', 'Silverton Christmas Market', 'Nightly from 5 to 9 pm; ticket prices vary by date.')],
      x=f'Short on time? The <a href="#{cid("philomath-parade-of-lights-or")}" data-card="">Philomath Parade of Lights</a> is free that evening at 6.'),
 dict(k='couple', who='Just the two of us', ti='Lights at Eagle Crest and a show in Salem', lede='A weeknight before Christmas. We&rsquo;d book the sitter early.',
      stops=[('Evening', 'the-north-pole-at-eagle-crest-in-newberg-or', 'The North Pole at Eagle Crest', 'Seven nights from December 11 to 24.'),
             ('7:30 pm', 'oregon-symphony-holiday-brass-salem-or', 'Oregon Symphony: Holiday Brass', 'Thursday, December 17, in Salem.')],
      x=f'Rather a movie? <a href="#{cid("holiday-film-series-home-alone-2-with-santa-at-elsinore-theatre-salem-or")}" data-card="">Home Alone 2 at the Elsinore</a> is the same night, $10.'),
]
TR_H = 'Christmas train rides near Salem'
TR_P = 'Santiam Excursion Trains runs the Candy Cane Express and A Very Grouchy Christmas Ride out of Lebanon. The Holiday Express in Portland is about an hour north.'
TRAINS = trains([TRAIN_ROWS['lebanon'], TRAIN_ROWS['grouchy'], TRAIN_ROWS['holiday']], 'Two Santa trains in Lebanon and the steam trains in Portland.', 'Santa trains near Salem')
BREAK_H = 'Things to do around Salem with kids December 26 to 30, 2026'
BREAK_P = 'The shows end before Christmas, but the lights in Silverton, Keizer, Albany and Philomath stay on into the week after.'
BREAK = auto_break(E)
CALM_P = 'A few events here are small and short: library gingerbread mornings in McMinnville and a storytime with cocoa in Woodburn.'
CALM = auto_calm(E)
NEAR = nb('salem')
HIST = dict(h='The story of Christmas around Salem',
            lede='The mid-valley keeps small-town Christmases: carousels, lighted parades on country roads and a market in a botanical garden.',
            steps=[('Carousels', 'Albany and Salem', 'Both towns have a carousel, and Santa visits each one in December.'),
                   ('Rails', 'Santiam Excursion Trains', 'The Lebanon line runs the Candy Cane Express on set days through December 23.'),
                   ('Gardens', 'The Oregon Garden', 'Silverton&rsquo;s garden hosts the Christmas Market every night into the new year.'),
                   ('2026', 'This year', 'Keizer has Glow Oregon, a timed-ticket light show, through December 31.')],
            today=[('Silverton Christmas Market', 'nightly through December 31.'), ('Christmas Storybook Land', 'free, in Albany.'),
                   ('Glow Oregon in Keizer', 'timed tickets through December 31.'), ('Candy Cane Express', 'Santa trains in Lebanon.'),
                   ('Keizer Holiday Lights Parade', 'Saturday, December 12, 7 pm.')],
            kid='On Saturday, December 19, the Albany carousel holds a Polar Express pajama party from 5:30 to 7 pm.')
HIST_FAQ = [('When is the Keizer Holiday Lights Parade in 2026?', 'Saturday, December 12, 2026, at 7 pm, along River Road in Keizer. It is free to watch.'),
            ('Is Christmas Storybook Land in Albany free?', 'Yes. The host lists it as free, open on set evenings from December 5 to December 31 at the Linn County Expo Center. The dates are on its card.'),
            ('Which towns does this guide cover?', 'Salem, Keizer, Silverton, Woodburn, Dallas, McMinnville and Newberg, and the mid-valley towns of Albany, Corvallis, Philomath and Lebanon. Portland, Beaverton and Eugene have their own guides.'),
            ('What is free at Christmas around Salem?', 'Christmas Storybook Land in Albany, the Keizer and Philomath lights parades, Santa at the Albany carousel, the Winter Dreams concert in Corvallis and the Silver Falls Winter Festival activities are free.')]
EXTRA_SQL = []
