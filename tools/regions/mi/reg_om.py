from ev_mi_all import pick
from reg_mi_base import MI, G, nb, cid_for, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('om'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the most searched Michigan event page is the Big Bright Light Show in
# downtown Rochester (3,501 impressions, 16 clicks, position 8; "rochester light show", "rochester lights" and "when do the
# rochester lights turn on" add a few hundred more). Then HollyDazzle in Holly ("hollydazzle", "holly dazzle" about 300),
# Wild Lights at the Detroit Zoo, Winter Wonder Lights at Meadow Brook Hall (854) and the Birmingham Santa House. The past
# tree lightings and parades (Birmingham, Lake Orion, Milford, Clarkston, Sterling Heights, Roseville) are over. Since Dec 9
# every event page is noindex, so the guide leads with the Big Bright Light Show and the weekend page with HollyDazzle.
R = dict(MI, key='oakland-macomb', lat=42.62, lng=-83.15, path=G.format('oakland-macomb'), name='Oakland and Macomb Counties',
         short='Oakland-Macomb', say='Oakland and Macomb Counties', **{'in': 'in Oakland and Macomb Counties'},
         h1='Christmas Events in Oakland and Macomb Counties for Kids, Families and Couples (2026)',
         seo_title='Oakland County Christmas Events 2026: Rochester Lights, Holly',
         seo_desc='Christmas in Oakland and Macomb Counties: the Big Bright Light Show in Rochester, Wild Lights at the Detroit Zoo, HollyDazzle and free Santa visits.',
         towns=['Rochester', 'Rochester Hills', 'Royal Oak', 'Birmingham', 'Troy', 'Auburn Hills', 'Lake Orion', 'Clarkston', 'Holly', 'Milford',
                'Novi', 'Farmington Hills', 'Waterford', 'Commerce Township', 'Clinton Township', 'Mount Clemens', 'Sterling Heights', 'Warren', 'Armada'],
         picks=['the-big-bright-light-show-rochester-mi', 'wild-lights-at-the-detroit-zoo-royal-oak-mi', 'winter-wonder-lights-rochester-mi',
                'hollydazzle-at-the-michigan-renaissance-festival-mi', 'holly-dickens-festival-mi', 'mi-bright-lights-at-camp-dearborn-milford-mi',
                'santa-house-birmingham-mi', 'glenlore-trails-aurora-winter-wizards-commerce-township-mi', 'holiday-stroll-lake-orion-mi',
                'royal-oak-holiday-tree-garden-mi', 'santa-experience-at-blakes-orchard-and-cider-mill-armada-mi', 'downtown-light-parade-in-mount-clemens-downtown-mount-clemens-mi'],
         nb=nb('oakland-macomb'),
         faq_events=['the-big-bright-light-show-rochester-mi', 'wild-lights-at-the-detroit-zoo-royal-oak-mi', 'winter-wonder-lights-rochester-mi',
                     'hollydazzle-at-the-michigan-renaissance-festival-mi', 'santa-house-birmingham-mi', 'polar-party-troy-mi'])

LEDE = ('North of Eight Mile, December runs on lights. Downtown Rochester wraps its buildings in bulbs every night until January 17, the Detroit Zoo in Royal Oak '
        'opens Wild Lights on select evenings, and Meadow Brook Hall lights its estate grounds a few miles away. Out past the lakes, Holly has a Dickens festival '
        'by day and HollyDazzle by night, and Camp Dearborn in Milford runs a drive through. On the Macomb side there is a light parade in Mount Clemens and Santa '
        'at Blake&rsquo;s in Armada. We checked each one on its organizer&rsquo;s page, and anything already over is off the list.')
WHO = [('With our kids', f'Saturday story time and Santa at <a href="/christmas-events/story-time-and-santa-at-the-caboose-sidetrack-bookshop-for-kids-royal-oak-mi">the Caboose in Royal Oak</a>, then the free Polar Party in Troy that evening.'),
       ('With the grandparents and cousins', 'One car, one price: <a href="/christmas-events/mi-bright-lights-at-camp-dearborn-milford-mi">MI Bright Lights at Camp Dearborn</a> charges by the vehicle, not the person.'),
       ('Just the two of us', 'An afternoon on the Holiday Walk at <a href="/christmas-events/holiday-walk-at-meadow-brook-hall-rochester-mi">Meadow Brook Hall</a>, then dinner on Main Street under the Rochester lights.')]
HOW_H = 'How we&rsquo;d use this guide for an Oakland or Macomb County Christmas'
HOW = ['<strong><a href="#find">Pick a corner of the map</a></strong>. Royal Oak, Birmingham and Troy sit closest to Detroit; Rochester and Lake Orion are up M-24 and Rochester Road; Holly, Milford and Clarkston are lake country to the northwest; Mount Clemens, Sterling Heights and Armada are across in Macomb.',
       '<strong>Tap an event</strong> to see its hours, what it costs, the ages it suits and a map, plus our tip and a button to add it to your calendar.',
       '<strong>Buy the walk-through lights ahead.</strong> Wild Lights, Winter Wonder Lights and Glenlore Trails sell tickets by night online, and the Detroit Zoo charges more at the gate.']
BIG_P = 'Twelve we would plan an Oakland and Macomb December around, from the Rochester light show to the Mount Clemens parade. Dates come from each organizer; tap a card for prices and our note.'
FOUND_WHERE = 'in Rochester, Rochester Hills, Royal Oak, Birmingham, Troy, Auburn Hills, Lake Orion, Clarkston, Holly, Milford, Novi, Mount Clemens, Sterling Heights and Armada'
DAYS_H = 'Three ways we&rsquo;d spend a December day north of Detroit'
DAYS_P = 'A Saturday built around our kids, a Sunday with the whole family in tow, and an evening for the two of us. Tap a linked stop to open its card.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Story time, Santa, then a Polar Party', lede='Saturday, December 12, Royal Oak and Troy.',
      stops=[('12:30 pm', 'story-time-and-santa-at-the-caboose-sidetrack-bookshop-for-kids-royal-oak-mi', 'Story Time and Santa at the Caboose', 'Free, at Sidetrack Bookshop for Kids.'),
             ('2 pm', 'visits-with-santa-at-royal-oak-holidays-mi', 'Royal Oak Holidays', 'Santa is downtown noon to 4 pm.'),
             ('5 pm', 'polar-party-troy-mi', 'Polar Party in Troy', 'Free, 5 to 8 pm; skate rental extra.')],
      x=f'Rather stay in Macomb? The <a href="#{cid("downtown-light-parade-in-mount-clemens-downtown-mount-clemens-mi")}" data-card="">Mount Clemens light parade</a> is free that night at 7.'),
 dict(k='family', who='With the whole family', ti='A Dickens street fair, then lights at Meadow Brook', lede='Sunday, December 13, Holly and Rochester.',
      stops=[('Noon', 'holly-dickens-festival-mi', 'Holly Dickens Festival', 'Free; its last weekend, noon to 5 pm on Sunday.'),
             ('6 pm', 'family-nights-at-winter-wonder-lights-meadow-brook-hall-rochester-mi', 'Family Night at Winter Wonder Lights', 'Sunday Family Night, 6 to 9 pm.')],
      x=f'Rather stay out west? <a href="#{cid("hollydazzle-at-the-michigan-renaissance-festival-mi")}" data-card="">HollyDazzle</a> opens at 5 on the Renaissance Festival grounds, a few minutes from downtown Holly.'),
 dict(k='couple', who='Just the two of us', ti='An estate by day, Main Street by night', lede='Saturday, December 19, Rochester.',
      stops=[('Afternoon', 'holiday-walk-at-meadow-brook-hall-rochester-mi', 'Holiday Walk at Meadow Brook Hall', 'Open most dates to December 30; check the day&rsquo;s hours.'),
             ('After dark', 'the-big-bright-light-show-rochester-mi', 'The Big Bright Light Show', 'Downtown Rochester, lit from 5 pm to midnight.')],
      x=f'Rather a zoo night? <a href="#{cid("wild-lights-at-the-detroit-zoo-royal-oak-mi")}" data-card="">Wild Lights</a> stays open to 10:30 pm on Fridays and Saturdays.'),
]
TR_H = 'Christmas trains within a drive of Oakland and Macomb'
TR_P = 'The closest Santa train is Christmas at Crossroads in Flint, about an hour up I-75. The steam North Pole Express in Owosso and the Santa Express in Clinton were sold out when we checked; the Rochester Hills Museum runs model trains on December weekends.'
TRAINS = trains('Santa trains north and west of Detroit', [TRAIN_ROWS['flint'], TRAIN_ROWS['owosso'], TRAIN_ROWS['clinton']],
                'Crossroads Village in Flint, the Steam Railroading Institute in Owosso and the Southern Michigan Railroad in Clinton.')
BREAK_H = 'Things to do in Oakland and Macomb Counties with kids, December 26 to 30, 2026'
BREAK_P = 'The Rochester lights, Wild Lights and Meadow Brook keep going after Christmas, and SEA LIFE in Auburn Hills runs its Elf on the Shelf search to January 3.'
BREAK = auto_break(E, 'open after Christmas too; its card has the dates.')
CALM_P = 'For a gentler outing, the model trains at the Rochester Hills Museum and the library Santa visits in Warren are short, small and indoors.'
CALM = auto_calm(E, 'a short library visit with Santa.')
NEAR = nb('oakland-macomb')
HIST = dict(h='The story of Christmas in Oakland and Macomb Counties',
            lede='Christmas north of Detroit still gathers around a few old places: an estate on a college campus, a Victorian alley in Holly and the Main Streets of Rochester and Royal Oak.',
            steps=[('Estate', 'Meadow Brook Hall', 'The historic estate on the Oakland University campus opens its Holiday Walk by day and Winter Wonder Lights on its grounds by night.'),
                   ('Battle Alley', 'Holly', 'Downtown Holly and historic Battle Alley host the Dickens festival on three weekends, each with its own theme.'),
                   ('Main Street', 'Rochester', 'Downtown Rochester strings its buildings with lights for the Big Bright Light Show.'),
                   ('2026', 'This year', 'Royal Oak opens a new Holiday Tree Garden on the 5th Street Plaza, twenty decorated trees from December 5 to 28.')],
            today=[('The Big Bright Light Show', 'nightly from 5 pm to January 17.'), ('Wild Lights at the Detroit Zoo', 'select nights to January 3.'),
                   ('Winter Wonder Lights', 'Meadow Brook Hall, evenings to December 30.'), ('Holly Dickens Festival', 'December 12 and 13.'),
                   ('Santa House in Birmingham', 'Shain Park, free, to December 24.')],
            kid='In Birmingham, Santa keeps a small house in Shain Park, and kids can take a short horse-drawn carriage ride around the park after they visit.')
HIST_FAQ = [('When is the Big Bright Light Show in Rochester in 2026?', 'Every night from November 23, 2026 to January 17, 2027, from 5 pm to midnight, along Main Street in downtown Rochester. The host lists no admission price.'),
            ('How much is Wild Lights at the Detroit Zoo?', 'The zoo lists $17 to $25 online and $27 at the gate, for ages 2 and up, with parking $8 a vehicle. It runs select nights to January 3, 2027, from 5 pm.'),
            ('Which towns does this guide cover?', 'Rochester, Rochester Hills, Royal Oak, Birmingham, Troy, Auburn Hills, Lake Orion, Clarkston, Holly, Milford, Novi, Farmington Hills, Waterford and Commerce Township in Oakland County, and Clinton Township, Mount Clemens, Sterling Heights, Warren, Utica and Armada in Macomb. Detroit has its own guide.'),
            ('What is free at Christmas in Oakland and Macomb Counties?', 'The Santa House in Birmingham, the Holly Dickens Festival, the Polar Party in Troy, Santa and the reindeer at The Village of Rochester Hills and the Mount Clemens light parade are free.')]
EVE = ('Christmas Eve plans? Track <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> with the kids, and look up a service near you in '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
EXTRA_SQL = []
