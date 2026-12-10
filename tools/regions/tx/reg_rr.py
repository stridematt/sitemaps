import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fin'))
from ev_fin import pick
from reg_tx2_base import TX, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('round-rock-georgetown'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): north of Austin, the Round Rock town page had 508 impressions (15 clicks) and
# Hutto's 409; Leander's sat at 22. By event: the Hutto tree lighting (354, past), the Georgetown Lighting of the Square (past),
# Light Up the Lake in Round Rock (past), "cedar park christmas events" (13 impressions, 6 clicks). Most "georgetown christmas
# train" searches are for Colorado's Georgetown Loop, not this Georgetown. Santa's Wonderland at Bass Pro in Round Rock wins its
# own name (307 impressions, 15 clicks at 6.5) and stays out of the description (guideSkip), as do the past lightings. "Round
# Rock" leads the title; the guide leads with The Light Park at Dell Diamond, the weekend page with the Trail of Cheer in Cedar Park.
R = dict(TX, key='round-rock-georgetown', lat=30.55, lng=-97.70, path=G.format('round-rock-georgetown'), name='Round Rock, Georgetown and Cedar Park',
         short='Round Rock', say='Round Rock, Georgetown and Cedar Park', **{'in': 'in Round Rock, Georgetown and Cedar Park'},
         h1='Christmas Events in Round Rock, Georgetown and Cedar Park for Kids, Families and Couples (2026)',
         seo_title='Round Rock, Georgetown and Cedar Park Christmas Events 2026',
         seo_desc='Christmas events in Round Rock, Georgetown, Cedar Park, Hutto, Leander and Lakeway: The Light Park at Dell Diamond, carriage rides and free trails, each checked.',
         towns=['Round Rock', 'Georgetown', 'Cedar Park', 'Leander', 'Hutto', 'Pflugerville', 'Manor', 'Lakeway'],
         picks=['the-light-park-at-dell-diamond-round-rock-tx', 'trail-of-cheer-at-the-fieldhouse-at-the-crossover-cedar-park-tx', 'hometown-holiday-lights-in-downtown-round-rock-tx',
                'rock-carriage-rides-on-the-square-georgetown-tx', 'christmas-at-the-farm-at-sweet-eats-adventure-farm-georgetown-tx', 'sky-trail-of-lights-at-twin-lakes-ymca-cedar-park-tx',
                'light-up-your-night-at-adam-orgain-park-hutto-tx', 'trail-of-lights-at-lakeway-city-hall-tx', 'holiday-market-and-drone-show-at-fritz-park-hutto-tx',
                'candlelight-christmas-at-old-settlers-association-round-rock-tx', 'holidays-with-the-horses-at-open-my-world-therapeutic-riding-center-leander-tx', 'movies-in-the-park-elf-at-san-gabriel-park-georgetown-tx'],
         nb=nb('round-rock-georgetown'),
         faq_events=['the-light-park-at-dell-diamond-round-rock-tx', 'trail-of-cheer-at-the-fieldhouse-at-the-crossover-cedar-park-tx', 'rock-carriage-rides-on-the-square-georgetown-tx',
                     'light-up-your-night-at-adam-orgain-park-hutto-tx', 'trail-of-lights-at-lakeway-city-hall-tx', 'christmas-at-the-farm-at-sweet-eats-adventure-farm-georgetown-tx'])

LEDE = ('North of Austin, the suburbs split their Christmas between big light shows and small-town squares. The Light Park at Dell Diamond in Round Rock is a drive-through every night to January 3, '
        'the Trail of Cheer at The Crossover in Cedar Park is free and open daily to January 10, and Lakeway lights its City Hall trail to New Year&rsquo;s Day. '
        'In Georgetown, carriage rides leave the courthouse square every twenty minutes through December 20, and Sweet Eats Adventure Farm keeps Santa on the farm to Christmas Eve. '
        'Hutto adds a market and drone show on December 12. We checked each listing on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A free evening on the <a href="/christmas-events/trail-of-cheer-at-the-fieldhouse-at-the-crossover-cedar-park-tx">Trail of Cheer</a> in Cedar Park.'),
       ('With the grandparents and cousins', 'One car pass covers everyone at <a href="/christmas-events/the-light-park-at-dell-diamond-round-rock-tx">The Light Park at Dell Diamond</a>.'),
       ('Just the two of us', 'A wagonette seat on the <a href="/christmas-events/rock-carriage-rides-on-the-square-georgetown-tx">ROCK Carriage Rides</a> around Georgetown&rsquo;s square.')]
HOW_H = 'How we&rsquo;d use this guide north of Austin'
HOW = ['<strong><a href="#find">Filter by town first</a></strong>. Round Rock, Georgetown and Hutto line up along I-35 and the 130, Cedar Park and Leander are up the 183, Pflugerville and Manor are to the east, and Lakeway is out by Lake Travis.',
       '<strong>Tap a card</strong> for the hours, the price or the word free when the host says so, a map and our note for parents.',
       '<strong>Book the timed ones early.</strong> The Jingle House sessions, the Kalahari breakfast and the carriage rides sell by the slot, and several December slots were already sold out when we checked.']
BIG_P = 'The twelve we would plan a north Austin December around, from Lakeway to Hutto. Every date matches the host&rsquo;s own page; open a card for the price and our note.'
FOUND_WHERE = 'in Round Rock, Georgetown, Cedar Park, Leander, Hutto, Pflugerville, Manor and Lakeway'
DAYS_H = 'Our perfect Christmas day north of Austin, three ways'
DAYS_P = 'A Saturday in Round Rock and Hutto with our kids, Georgetown with the whole family, and an evening by the lake for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A park party, a craft and a drone show', lede='Saturday, December 12, Round Rock and Hutto.',
      stops=[('Noon', 'holiday-in-the-park-at-cat-hollow-park-round-rock-tx', 'Holiday in the Park at Cat Hollow', 'Free, noon to 3 pm.'),
             ('3 pm', 'the-craft-squad-deck-the-stocking-at-hutto-public-library-tx', 'Deck the Stocking at Hutto Public Library', 'Free, no registration, 3 to 4:30 pm.'),
             ('Evening', 'holiday-market-and-drone-show-at-fritz-park-hutto-tx', 'Holiday Market and Drone Show', 'Fritz Park, 3 to 7 pm; the drone show closes the night.')],
      x=f'Rather a drive? <a href="#{cid("the-light-park-at-dell-diamond-round-rock-tx")}" data-card="">The Light Park at Dell Diamond</a> opens at 5:30 pm.'),
 dict(k='family', who='With the whole family', ti='Donkeys, a farm and the lit square', lede='Saturday, December 12, Georgetown.',
      stops=[('11 am', 'christmas-photos-with-the-donkeys-at-berry-springs-park-georgetown-tx', 'Christmas Photos with the Donkeys', 'Berry Springs Park, 11 am to 1 pm.'),
             ('2 pm', 'christmas-at-the-farm-at-sweet-eats-adventure-farm-georgetown-tx', 'Christmas at the Farm at Sweet Eats', 'Santa is on the farm 11 am to 5 pm.'),
             ('6 pm', 'rock-carriage-rides-on-the-square-georgetown-tx', 'ROCK Carriage Rides on the Square', 'Rides leave every 20 minutes.')],
      x=f'A free concert instead? The <a href="#{cid("holiday-homecoming-concert-at-the-klett-performing-arts-center-georgetown-tx")}" data-card="">Holiday Homecoming Concert</a> at the Klett Center is 7 pm; reserve the free tickets.'),
 dict(k='couple', who='Just the two of us', ti='A Nutcracker and a trail by the lake', lede='Sunday, December 13, Lakeway. We&rsquo;d book the sitter early.',
      stops=[('4 pm', 'the-nutcracker-with-metamorphosis-dance-at-lakeway-activity-center-tx', 'The Nutcracker with Metamorphosis Dance', 'Free, at the Lakeway Activity Center.'),
             ('Evening', 'trail-of-lights-at-lakeway-city-hall-tx', 'Trail of Lights at Lakeway City Hall', 'Free, to January 1.')],
      x=f'Closer to Cedar Park? The <a href="#{cid("sky-trail-of-lights-at-twin-lakes-ymca-cedar-park-tx")}" data-card="">Sky Trail of Lights</a> at Twin Lakes YMCA is free to walk, 5 to 8 pm.'),
]
TR_H = 'Christmas train rides near Round Rock'
TR_P = 'The Austin Steam Train runs the North Pole Flyer from Bertram, out in the Hill Country west of Georgetown and Leander. Further south, Santa&rsquo;s Railroad Wonderland is at the Texas Transportation Museum in San Antonio.'
TRAINS = trains(['bertram', 'sanantonio'], 'Each ride&rsquo;s page has its dates, prices and seats.', ti='Santa trains in Central Texas')
BREAK_H = 'Things to do north of Austin with kids December 26 to 30, 2026'
BREAK_P = 'The Light Park, the Trail of Cheer, the Lakeway trail and Round Rock&rsquo;s downtown lights all keep going after Christmas.'
BREAK = auto_break(E)
CALM_P = 'Holidays with the Horses at Open My World in Leander is a therapeutic riding center&rsquo;s evening, and the Hutto library craft hour is small and short.'
CALM = auto_calm(E)
NEAR = nb('round-rock-georgetown')
HIST = dict(h='The story of Christmas north of Austin',
            lede='Georgetown and Round Rock are old Williamson County towns with downtown squares, and the squares still carry the season.',
            steps=[('The square', 'Carriage rides in Georgetown', 'ROCK runs carriage rides around the courthouse square, leaving every 20 minutes, through December 20.'),
                   ('Dell Diamond', 'The Light Park', 'The Round Rock ballpark turns into a drive-through light show every night from November 6 to January 3.'),
                   ('The Crossover', 'Trail of Cheer', 'Cedar Park&rsquo;s free trail at The Fieldhouse runs to January 10.'),
                   ('2026', 'This year', 'Hutto lights Adam Orgain Park on most nights to December 23, free, with canned food donations welcome.')],
            today=[('The Light Park at Dell Diamond', 'Round Rock, nightly to January 3.'), ('Trail of Cheer', 'Cedar Park, daily to January 10.'),
                   ('ROCK Carriage Rides', 'Georgetown, to December 20.'), ('Trail of Lights', 'Lakeway City Hall, to January 1.'),
                   ('Light Up Your Night', 'Hutto, to December 23.')],
            kid='Georgetown&rsquo;s carriage rides leave the square every 20 minutes. Count the horses, then count the lit windows on the way round.')
HIST_FAQ = [('How much is The Light Park at Dell Diamond?', 'The host lists $39.99 a car on Best Value nights and $49.99 a car on its busier nights. It is open nightly from 5:30 pm to January 3, 2027.'),
            ('Is the Trail of Cheer in Cedar Park free?', 'Yes. The host lists it as free, open daily from November 20, 2026 to January 10, 2027, at The Fieldhouse at The Crossover.'),
            ('Which towns does this guide cover?', 'Round Rock, Georgetown, Cedar Park, Leander, Hutto, Pflugerville, Manor and Lakeway. Austin has its own city guide.'),
            ('Is there a Christmas train near Round Rock?', 'The Austin Steam Train runs the North Pole Flyer from Bertram, about forty minutes west of Georgetown. Its ride page has the dates and seats.')]
EXTRA_SQL = []
