from ev_co_all import pick
from reg_co_base import CO, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('bc'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): Boulder County is searched by town parade: "longmont parade of lights 2026"
# and "longmont christmas parade" (~650 together; the Longmont Lights event page sits at 8.4 with 3 clicks), "lafayette
# christmas parade" (~230, past), "erie parade of lights" (~170, past), "niwot christmas parade" (past) and Boulder's
# Chautauqua Winterfest. The town pages: Longmont 621 impressions, Lafayette 521, Broomfield 351, Boulder 343. "Lights
# under Louisville" is Louisville, Kentucky. The title names Boulder and Longmont; the guide leads with Boulder's Lights of
# December Parade, the weekend page with the Longmont Lights Holiday Parade (both December 12). Parades are past for most
# towns, so no parade title word.
R = dict(CO, key='boulder-county', lat=40.07, lng=-105.15, path=G.format('boulder-county'), name='Boulder and Longmont',
         short='Boulder', say='Boulder and Longmont', **{'in': 'in Boulder and Longmont'},
         h1='Christmas Events in Boulder and Longmont for Kids, Families and Couples (2026)',
         seo_title='Boulder and Longmont Christmas Events for Kids 2026',
         seo_desc='Christmas events in Boulder, Longmont, Louisville and Broomfield: the Lights of December Parade, Winterfest at Chautauqua and free carriage rides, each checked.',
         towns=['Boulder', 'Longmont', 'Louisville', 'Superior', 'Broomfield', 'Lafayette', 'Firestone', 'Frederick', 'Berthoud'],
         picks=['lights-of-december-parade-boulder-co', 'longmont-lights-holiday-parade-co', 'winterfest-at-chautauqua-boulder-co',
                'free-horse-drawn-carriage-rides-in-downtown-louisville-co', 'polar-express-storytime-at-the-depot-broomfield-co',
                'tebo-trains-snowflake-express-in-downtown-boulder-co', 'st-nick-on-the-bricks-boulder-co', 'superior-winter-festival-co',
                'the-nutcracker-at-longmont-performing-arts-center-co', 'christmas-candlelight-festival-boulder-co',
                'holiday-tours-at-historic-hoverhome-in-longmont-co', 'once-upon-a-holiday-princess-ball-and-concert-broomfield-co'],
         nb=nb('boulder-county'),
         faq_events=['lights-of-december-parade-boulder-co', 'longmont-lights-holiday-parade-co', 'winterfest-at-chautauqua-boulder-co',
                     'free-horse-drawn-carriage-rides-in-downtown-louisville-co', 'polar-express-storytime-at-the-depot-broomfield-co',
                     'the-nutcracker-at-longmont-performing-arts-center-co'])

LEDE = ('Saturday, December 12 is the night to be in Boulder County. Downtown Boulder&rsquo;s Lights of December Parade steps off at 6 pm with Santa as its finale, Longmont&rsquo;s lighted parade comes down Main Street an hour earlier, '
        'and Winterfest fills Chautauqua with a Fairy Forest and Santa in the Missions House Lodge that same day. Between them, Louisville runs free Clydesdale carriage rides on Front Street, and the Broomfield Depot reads The Polar Express to kids in pajamas. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A free <a href="/christmas-events/free-horse-drawn-carriage-rides-in-downtown-louisville-co">carriage ride in downtown Louisville</a>, then hot cocoa on Main Street.'),
       ('With the grandparents and cousins', 'Saturday at <a href="/christmas-events/winterfest-at-chautauqua-boulder-co">Winterfest at Chautauqua</a>, under the Flatirons.'),
       ('Just the two of us', 'The candlelit <a href="/christmas-events/christmas-candlelight-festival-boulder-co">Christmas Candlelight Festival</a>, Vivaldi&rsquo;s Gloria by candlelight.')]
HOW_H = 'How we&rsquo;d plan a Boulder County Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town first</a></strong>. Boulder, Longmont, Louisville and Broomfield are each 15 to 25 minutes apart, and most Saturdays have something in all four.',
       '<strong>Tap a card to open it</strong>. You get the times, the price or the word free when the host says so, the ages, a map and our note for parents.',
       '<strong>Pick one parade on December 12.</strong> Longmont starts at 5 pm and Boulder at 6 pm, so with small kids we would choose the closer one and finish the night at the park lights.']
BIG_P = 'Twelve we would plan a Boulder County December around, from Pearl Street to Main Street in Longmont. Every date is the one the host posted; tap any card for prices and our note.'
FOUND_WHERE = 'in Boulder, Longmont, Louisville, Superior, Broomfield, Lafayette, Firestone, Frederick and Berthoud'
DAYS_H = 'Our perfect Christmas day in Boulder County, three ways'
DAYS_P = 'Saturday and Sunday of the big weekend, and one evening for two: Broomfield and Boulder with our kids, Louisville and Longmont with the whole family, and Boulder by candlelight. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Pajama story time, then the Boulder parade', lede='Saturday, December 12, Broomfield and Boulder.',
      stops=[('10:30 am', 'polar-express-storytime-at-the-depot-broomfield-co', 'Polar Express Storytime at the Broomfield Depot', 'Free and no sign-up; the 10:30 session is in Spanish and English.'),
             ('11 am', 'st-nick-on-the-bricks-boulder-co', 'St. Nick on the Bricks', 'Free visits with Santa outside the visitor center at 1303 Pearl Street, until 2 pm.'),
             ('6 pm', 'lights-of-december-parade-boulder-co', 'Lights of December Parade', 'Free; floats from 15th and Walnut with Santa at the end.')],
      x=f'Closer to Longmont? The <a href="#{cid("longmont-lights-holiday-parade-co")}" data-card="">Longmont Lights Holiday Parade</a> starts at 5 pm the same night.'),
 dict(k='family', who='With the whole family', ti='Carriages in Louisville, a train on Pearl Street', lede='Sunday, December 13, Louisville and Boulder.',
      stops=[('11 am', 'tebo-trains-snowflake-express-in-downtown-boulder-co', 'Tebo Train&rsquo;s Snowflake Express', 'An electric train on Pearl Street for kids 10 and under, $5 suggested donation a group; last ride at 2 pm.'),
             ('Afternoon', 'free-horse-drawn-carriage-rides-in-downtown-louisville-co', 'Free carriage rides in Louisville', 'Pickup on Front Street across from the rink; a carriage leaves about every 20 minutes.')],
      x=f'Rather a princess concert? <a href="#{cid("once-upon-a-holiday-princess-ball-and-concert-broomfield-co")}" data-card="">Once Upon a Holiday</a> is in Broomfield at 10 am and 3 pm that day.'),
 dict(k='couple', who='Just the two of us', ti='Dinner, then Gloria by candlelight', lede='Friday, December 18, Boulder. We&rsquo;d book the sitter early.',
      stops=[('Early evening', '', 'Dinner near the Pearl Street Mall', 'The downtown lights are up all month, so a short walk after dinner is part of the night.'),
             ('5 pm', 'christmas-candlelight-festival-boulder-co', 'Christmas Candlelight Festival', 'Two hours of choral music by candlelight, from $25.')],
      x=f'A weekend instead? <a href="#{cid("the-nutcracker-at-longmont-performing-arts-center-co")}" data-card="">The Nutcracker</a> plays Longmont December 18 to 20.'),
]
TR_H = 'Christmas train rides near Boulder'
TR_P = 'The closest Santa trains run in the mountains: the Georgetown Loop, about an hour from Boulder up I-70, and Leadville further on. In town, the Snowflake Express on Pearl Street and the Broomfield Depot story hour are the little-kid versions.'
TRAINS = trains('Santa trains within a drive', ['gtn-night', 'gtn-day', 'leadville', 'golden'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Boulder County with kids December 26 to 30, 2026'
BREAK_P = 'Louisville keeps its carriages running after Christmas, Longmont&rsquo;s Hoverhome opens for holiday tours, and both towns throw a Noon Year&rsquo;s party for kids who will not make it to midnight.'
BREAK = auto_break(E)
CALM_P = 'For a quieter outing, the library story hours are short and small, and the Broomfield Depot&rsquo;s 9 am and 2 pm story times are its quietest.'
CALM = auto_calm(E) or [('Quieter visits', [('polar-express-storytime-at-the-depot-broomfield-co', 'the host says the first and last sessions are the quietest.')])]
NEAR = nb('boulder-county')
HIST = dict(h='The story of Christmas in Boulder County',
            lede='Boulder County&rsquo;s Christmas is built on downtowns: Pearl Street, Main Street in Longmont, Front Street in Louisville. Each has a parade, a Santa and a reason to walk around after dark.',
            steps=[('Chautauqua', 'Winterfest under the Flatirons', 'The Colorado Chautauqua lights its tree on a Friday evening and holds Winterfest the next day, with a Fairy Forest and life-sized bears decorated by local artists.'),
                   ('Pearl Street', 'The Lights of December Parade', 'Floats built by local businesses, churches, schools and nonprofits, ending with Santa, on the second Saturday of December.'),
                   ('Front Street', 'Louisville&rsquo;s Clydesdales', 'The Louisville Downtown Business Association brings back free carriage rides with the Kodiak Ranch Clydesdales.'),
                   ('2026', 'This year', 'Longmont calls its parade Merry Memories, and Broomfield&rsquo;s Depot Museum reads The Polar Express in Spanish and English.')],
            today=[('Lights of December Parade', 'Saturday, December 12, 6 pm, downtown Boulder.'), ('Longmont Lights Holiday Parade', 'Saturday, December 12, 5 pm, Main Street.'),
                   ('Winterfest at Chautauqua', 'Saturday, December 12, 10 am to 4 pm.'), ('Louisville carriage rides', 'free, through December 31.'),
                   ('The Nutcracker in Longmont', 'December 18 to 20 at the Longmont Performing Arts Center.')],
            kid='At Winterfest, look for the life-sized bears that local artists decorated and count how many you can find on the Chautauqua grounds.')
HIST_FAQ = [('When is the Lights of December Parade in Boulder in 2026?', 'Saturday, December 12, 2026, starting at 6 pm. The route starts at 15th and Walnut, runs west to Broadway, north on Broadway and east on Spruce, with the reviewing stand at Broadway and Pearl. It is free.'),
            ('When is the Longmont parade in 2026?', 'The Longmont Lights Holiday Parade comes down Main Street on Saturday, December 12, 2026, from 5 pm, and the holiday lights display is in Roosevelt Park at 700 Longs Peak Ave.'),
            ('Which towns does this guide cover?', 'Boulder, Longmont, Louisville, Superior, Lafayette, Erie, Niwot, Broomfield, Firestone and Frederick. Denver and Aurora have their own guides.'),
            ('Is there a Christmas train near Boulder?', 'The Snowflake Express runs on Pearl Street on Sunday, December 13, from 11 am to 2 pm for kids 10 and under. The nearest full Santa trains are on the Georgetown Loop, about an hour away.')]
EXTRA_SQL = []
