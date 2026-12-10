from ev_ar_all import pick
from reg_ar_base import AR, G, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('nwa'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Springdale (373 impressions, 9 clicks), Rogers (337, 9), Fayetteville (138)
# and Bentonville (43) town pages. By name: Lights of the Ozarks ("lights of the ozarks 2026" 363 and "lights of the ozarks" 339
# at about 9, almost no clicks; its event pages 1,176 and 1,162), the Stewart Family lights (dropped: sold out on Eventbrite),
# the Bentonville square lighting and the Springdale and Rogers parades (over), and the Springdale Holiday Express (its own ride
# page and the train guide). Since Dec 9 every event page is noindex (PR #984), so the guide leads with Lights of the Ozarks and
# the weekend page with the Bentonville Christmas Parade (December 12, still to come; "bentonville christmas parade 2026" 53).
# Parade searches are mostly for parades already over, so no parade title word.
R = dict(AR, key='northwest-arkansas', lat=36.2, lng=-94.18, path=G.format('northwest-arkansas'),
         name='Fayetteville and Northwest Arkansas', short='NW Arkansas', say='Fayetteville and Northwest Arkansas',
         **{'in': 'in Fayetteville and Northwest Arkansas'},
         h1='Christmas Events in Fayetteville and Northwest Arkansas for Kids, Families and Couples (2026)',
         seo_title='Northwest Arkansas Christmas Events 2026: Fayetteville, Bentonville, Rogers',
         seo_desc='Christmas in Fayetteville, Bentonville, Rogers and Springdale: Lights of the Ozarks, the Bentonville parade, the Nutcracker and Santa visits, each checked.',
         towns=['Fayetteville', 'Springdale', 'Rogers', 'Bentonville'],
         picks=['lights-of-the-ozarks-fayetteville-ar', 'bentonville-christmas-parade-ar', 'the-light-show-nwa-fayetteville-ar',
                'the-nutcracker-by-ozark-ballet-theater-springdale-ar', 'a-very-sona-christmas-fayetteville-ar', 'every-christmas-story-ever-told-and-then-some-family-edition-fayetteville-ar',
                'visits-with-santa-on-the-downtown-square-fayetteville-ar', 'holiday-movie-nights-at-lights-of-the-ozarks-fayetteville-ar', 'rogers-historical-museum-holiday-open-house-ar',
                'zing-in-the-new-year-at-the-amazeum-bentonville-ar', 'the-snowman-a-family-concert-fayetteville-ar', 'holiday-express-pajama-train-springdale-ar'],
         nb=[(G.format('little-rock'), 'Little Rock'), (STATE, 'Arkansas'), ('/oklahoma-events/tulsa/best-christmas-activities', 'Tulsa')],
         faq_events=['lights-of-the-ozarks-fayetteville-ar', 'bentonville-christmas-parade-ar', 'the-light-show-nwa-fayetteville-ar',
                     'the-nutcracker-by-ozark-ballet-theater-springdale-ar', 'rogers-historical-museum-holiday-open-house-ar', 'zing-in-the-new-year-at-the-amazeum-bentonville-ar'])

LEDE = ('Northwest Arkansas is four towns strung along I-49, and each one keeps a different piece of Christmas. Fayetteville wraps its Downtown Square in the Lights of the Ozarks every night to New Year&rsquo;s Day, with Santa on the Square on Friday evenings and a free movie on Saturdays. '
        'Bentonville parades downtown on December 12, Rogers opens the decorated Hawkins House the same morning, and Springdale has its pajama train, a 110-dancer Nutcracker and an elf hunt in the downtown shops. '
        'Out at the fairgrounds, The Light Show NWA is a drive-through for a cold night. We checked every listing here with the people who run it, and the ones that sold out or ended are gone.')
WHO = [('With our kids', 'A Friday on the Square: the <a href="/christmas-events/lights-of-the-ozarks-fayetteville-ar">Lights of the Ozarks</a>, then <a href="/christmas-events/visits-with-santa-on-the-downtown-square-fayetteville-ar">Santa from 6 to 8</a>.'),
       ('With the grandparents and cousins', 'The <a href="/christmas-events/the-nutcracker-by-ozark-ballet-theater-springdale-ar">Ozark Ballet Theater Nutcracker</a> on a Saturday or Sunday afternoon in Springdale.'),
       ('Just the two of us', 'The evening show of <a href="/christmas-events/a-very-sona-christmas-fayetteville-ar">A Very SoNA Christmas</a> at the Walton Arts Center, then a walk around the lit Square.')]
HOW_H = 'How we&rsquo;d plan a Northwest Arkansas Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town first</a></strong>. Fayetteville is at the south end of I-49, Springdale and Rogers in the middle, and Bentonville at the top; none is more than half an hour from another.',
       '<strong>Open a card</strong> for the times, the price, the ages and a map, with our note for parents. Free only shows where the host says so.',
       '<strong>Build around the Square.</strong> The Fayetteville lights are on every night to January 1, so we would book the ticketed things (the Nutcracker, SoNA, TheatreSquared) first and drop the lights in on any free evening.']
BIG_P = 'The twelve we would hang a Northwest Arkansas December on, from the Square in Fayetteville to the Amazeum in Bentonville. The hosts set the dates; each card has the prices and our note.'
FOUND_WHERE = 'in Fayetteville, Springdale, Rogers and Bentonville'
DAYS_H = 'Our perfect Christmas day in Northwest Arkansas, three ways'
DAYS_P = 'A Saturday of Santa, a museum and a parade with our kids, a ballet afternoon with the whole family, and the symphony for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='The Grinch, Santa in a Victorian house and a parade', lede='Saturday, December 12, Bentonville and Rogers.',
      stops=[('9:30 am', 'whoville-holiday-whobilation-with-the-grinch-bentonville-ar', 'Whoville Whobilation', 'Free with an RSVP: the Grinch, a bounce house and games at Infiniti Athletics.'),
             ('11 am', 'rogers-historical-museum-holiday-open-house-ar', 'Rogers Historical Museum open house', 'Free; Santa reads Twas the Night Before Christmas at 11 and 1.'),
             ('6 pm', 'bentonville-christmas-parade-ar', 'Bentonville Christmas Parade', 'About two hours downtown; bring chairs and come early.')],
      x=f'Closer to Springdale? The <a href="#{cid("winter-mini-festival-at-springdale-public-library-ar")}" data-card="">Winter Mini Festival</a> at the library has Anna and Elsa that morning, 10:30 to noon.'),
 dict(k='family', who='With the whole family', ti='The Nutcracker, then the lights on the Square', lede='Saturday, December 19, Springdale and Fayetteville.',
      stops=[('11 am', 'gingerbread-house-decorating-at-ricks-bakery-fayetteville-ar', 'Gingerbread houses at Rick&rsquo;s Bakery', 'An hour-long class; book the 11 am.'),
             ('2 pm', 'the-nutcracker-by-ozark-ballet-theater-springdale-ar', 'The Nutcracker', 'About 100 minutes with an intermission; reserved seats.'),
             ('6 pm', 'holiday-movie-nights-at-lights-of-the-ozarks-fayetteville-ar', 'Movie night on the Square', 'The last Saturday screening, under the Lights of the Ozarks.')],
      x=f'Rather stay in the car? <a href="#{cid("the-light-show-nwa-fayetteville-ar")}" data-card="">The Light Show NWA</a> at the fairgrounds is priced by the car.'),
 dict(k='couple', who='Just the two of us', ti='The symphony and the Square', lede='Saturday, December 12, Fayetteville.',
      stops=[('7:30 pm', 'a-very-sona-christmas-fayetteville-ar', 'A Very SoNA Christmas', 'The evening show at the Walton Arts Center.'),
             ('After', 'lights-of-the-ozarks-fayetteville-ar', 'Lights of the Ozarks', 'A short walk from Dickson Street; the lights stay on to 1 am.')],
      x=f'Another night? <a href="#{cid("every-christmas-story-ever-told-and-then-some-family-edition-fayetteville-ar")}" data-card="">Every Christmas Story Ever Told</a> plays at TheatreSquared to December 24.'),
]
TR_H = 'Christmas train rides in Northwest Arkansas'
TR_P = 'The Arkansas and Missouri Railroad runs its Holiday Express pajama train from the Springdale depot through December 19, and the Eureka Springs and North Arkansas Railway has one Christmas Express afternoon in Eureka Springs, about an hour east.'
TRAINS = trains('Santa trains near Fayetteville', [TRAIN_ROWS['springdale'], TRAIN_ROWS['eureka']], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Northwest Arkansas with kids December 26 to 30, 2026'
BREAK_P = 'After Christmas the Lights of the Ozarks stay on to January 1, The Light Show NWA runs to January 2, and the Amazeum counts down to a noon-friendly New Year on December 31.'
BREAK = [('After Christmas', [('lights-of-the-ozarks-fayetteville-ar', 'nightly to January 1, 5 pm to 1 am, free.'),
                             ('the-light-show-nwa-fayetteville-ar', 'to January 2, from your car.'),
                             ('zing-in-the-new-year-at-the-amazeum-bentonville-ar', 'December 31, 10 am to 3 pm, with a 3 pm countdown.')])]
CALM_P = 'None of the hosts here bill an event as sensory friendly. The drive-through at the fairgrounds is seen from your own car, and the library&rsquo;s Winter Mini Festival is a short drop-in morning. Our Fort Smith listings on the Arkansas guide include a sensory-friendly Santa.'
CALM = [('From the car', [('the-light-show-nwa-fayetteville-ar', 'drive-through only; you stay in your vehicle.')]),
        ('Short and small', [('winter-mini-festival-at-springdale-public-library-ar', 'a drop-in hour and a half at the library.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Northwest Arkansas',
            lede='The best known traditions here are run by a downtown, a railroad, a ballet company and a symphony, and the oldest is the one on the Square.',
            steps=[('The Square', 'Lights of the Ozarks', 'Fayetteville lights its historic Downtown Square every night from Light Night in November to New Year&rsquo;s Day.'),
                   ('The railroad', 'The Holiday Express', 'The Arkansas and Missouri, a freight short line, runs a December pajama train out of the Springdale depot.'),
                   ('The stage', 'The Nutcracker', 'Ozark Ballet Theater dances it in Springdale with a cast of 110.'),
                   ('2026', 'This year', 'Bentonville&rsquo;s parade takes Lights, Camera, Christmas as its theme, with floats built around Christmas movies.')],
            today=[('Lights of the Ozarks', 'Nightly to January 1, free.'), ('Bentonville Christmas Parade', 'December 12, 6 pm.'),
                   ('The Nutcracker', 'December 18 to 20, Springdale.'), ('The Light Show NWA', 'To January 2, by the car.'),
                   ('Zing in the New Year', 'December 31 at the Amazeum.')],
            kid='The Holiday Express runs on a real freight railroad, so the train you ride in December shares its tracks with freight trains the rest of the year.')
HIST_FAQ = [('When are the Lights of the Ozarks in 2026?', 'Every night from November 20, 2026 to January 1, 2027, from 5 pm to 1 am, on Fayetteville&rsquo;s historic Downtown Square. Experience Fayetteville says it is free and open to the public.'),
            ('When is the Bentonville Christmas Parade?', 'Saturday, December 12, 2026, at 6 pm in downtown Bentonville. The theme is Lights, Camera, Christmas, and it runs about two hours.'),
            ('Which towns does this guide cover?', 'Fayetteville, Springdale, Rogers and Bentonville. Little Rock has its own guide, and our Arkansas guide covers Fort Smith, Hot Springs, Jonesboro and the rest of the state.'),
            ('Is there a Christmas train in Northwest Arkansas?', 'Yes: the Arkansas and Missouri Railroad&rsquo;s Holiday Express runs from the Springdale depot through December 19. Its ride page has the dates and prices.')]
EXTRA_SQL = []
