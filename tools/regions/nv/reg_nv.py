"""The Nevada state guide (Dec 10 2026, state autopilot, one pass; docs/nevada-regions.md).
Nevada on the site: the Las Vegas and Reno city guides (built earlier; they keep their cards and weekend pages) and 7 town
pages (Henderson, North Las Vegas, Boulder City, Mesquite, Pahrump, Carson City, Sparks) with about 45 live events, 22 of
them still to come and confirmed on their hosts' pages. Henderson with Boulder City is the one cluster near the 15-event
floor (12 after the recheck: the Boulder City holiday trains are sold out), so one state guide takes every town page and
/christmas-events/nevada. Its weekend page pools the Las Vegas and Reno guides.
Pass 2 (Dec 10 2026, Matt: "all in las vegas"): Henderson, North Las Vegas and Boulder City moved onto the Las Vegas city guide as
suburb cards (flagship_cards.py); this page keeps Mesquite, Moapa Valley, Pahrump and Carson City and reuses three Henderson cards."""
import os, re, html as _H
from ev_nv_all import A, pick
NV = dict(st='NV', state_name='Nevada', state_hub='/nevada-events/best-christmas-activities', folder='nevada-events',
          tz='America/Los_Angeles', off='-08:00', checked='2026-12-10', today='2026-12-10',
          train=('/blog/christmas-train-ride-nevada', 'Nevada Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/nevada-events/{}/best-christmas-activities'
LV, RENO = G.format('las-vegas'), G.format('reno')
STATE = '/nevada-events/best-christmas-activities'
E = pick('nv')

_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 10 2026): statewide searches are trains ("santa train boulder city" 574, "boulder city
# santa train" 309, the Nevada train guide 3,590 impressions), the Boulder City train pages (2,347 and 1,387 impressions; the
# museum says every holiday train is sold out, so they are off this guide) and the Las Vegas and Reno guides' events. Town
# pages this guide takes in: Henderson (560 impressions, 24 clicks; its weekend page 234), Boulder City (151; weekend page 490),
# Carson City (166), Pahrump (132), North Las Vegas (104); /christmas-events/nevada (19). "ethel m christmas lights" and its
# variants about 140; "mesquite christmas in the park" (172) and the Sparks and Boulder City parades are past for 2026. Pages
# that win their names stay out of the description (guideSkip): Santa photos at Galleria at Sunset (582 impressions, 84 clicks
# at 4.2), Santa's Electric Night Parade (266, 19 at 5.1), the trains, and the city guides' leads. The guide leads with the
# Ethel M cactus garden lights in Henderson (its page: 251 impressions at 9.9, 1 click; the Las Vegas guide does not lead with
# it); the weekend page with Christmas at the Farm in Moapa Valley. Pass 2: the Henderson cards are Las Vegas guide cards now; the
# Ethel M lights, Cowboy Christmas and the elf hunt stay here as reused cards (the Las Vegas guide does not lead with them).
NAV = dict(G=G, state='Nevada',
           regions=[('las-vegas', 'Las Vegas', 'Las Vegas, the Strip, Summerlin, Downtown, Henderson, North Las Vegas and Boulder City', []),
                    ('reno', 'Reno', 'Reno, Sparks, Virginia City, Carson City rides and Lake Tahoe&rsquo;s north shore', [])],
           here=['Mesquite', 'Logandale', 'Pahrump', 'Carson City'],
           here_name='Mesquite, Moapa Valley, Pahrump and Carson City',
           weekend='/nevada-events/best-christmas-activities/this-weekend',
           intro='Rally covers Nevada with a Las Vegas guide, a Reno guide and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(NV, key='nevada', lat=38.5, lng=-117.0, path=STATE, name='Nevada',
         short='Nevada', say='Nevada', around='across Nevada', area='Nevada', state=True, nav=NAV, **{'in': 'in Nevada'},
         h1='Christmas Events in Nevada for Kids, Families and Couples (2026): Mesquite, Moapa Valley, Pahrump and Carson City',
         seo_title='Nevada Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Nevada: the Ethel M cactus garden lights in Henderson, Christmas at the Farm in Moapa Valley, the Carson City Santa Train and more.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event we checked in <a href="' + LV + '">Las Vegas</a>, with Henderson, North Las Vegas and Boulder City, '
                     'and <a href="' + RENO + '">Reno</a>, from the Strip to Virginia City.</p>'),
         towns=['Mesquite', 'Logandale', 'Pahrump', 'Carson City', 'Henderson'],
         picks=['33rd-annual-holiday-cactus-garden-lights-at-ethel-m-chocolates-henderson-nv', 'christmas-at-the-farm-at-moapa-valley-corn-maze-logandale-nv',
                'santa-train-carson-city-nv', 'cowboy-christmas-at-firelight-barn-henderson-nv', 'the-great-migratory-elf-hunt-at-henderson-bird-viewing-preserve-nv',
                'karaoke-christmas-with-santa-and-mrs-claus-photos-mesquite-nv', 'winter-wonder-slam-at-mccullough-rodeo-arena-pahrump-nv',
                'bah-humbug-a-century-of-cinema-the-muppet-christmas-carol-carson-city-nv', 'cookies-with-santa-at-the-nye-communities-coalition-campus-pahrump-nv',
                'free-community-christmas-dinner-with-the-pahrump-holiday-task-force-nv', 'holiday-programs-at-mesquite-library-winter-craft-buffet-gingerbread-nv'],
         nb=[(LV, 'Las Vegas'), (RENO, 'Reno')],
         faq_events=['33rd-annual-holiday-cactus-garden-lights-at-ethel-m-chocolates-henderson-nv', 'christmas-at-the-farm-at-moapa-valley-corn-maze-logandale-nv',
                     'santa-train-carson-city-nv', 'cowboy-christmas-at-firelight-barn-henderson-nv', 'the-great-migratory-elf-hunt-at-henderson-bird-viewing-preserve-nv',
                     'free-community-christmas-dinner-with-the-pahrump-holiday-task-force-nv'])

LEDE = ('Away from the Strip, a Nevada Christmas is a cactus garden in lights, a farm in Moapa Valley and a museum train in Carson City. '
        'The Ethel M cactus garden in Henderson is lit every night to January 3 for $3 a person, with Santa there daily through December 23, and the Moapa Valley Corn Maze runs Christmas at the Farm on Friday and Saturday nights to December 19, with reindeer-dressed pig races at 6 and 8 pm. '
        'Up north, the Nevada State Railroad Museum&rsquo;s Santa Train leaves every 30 minutes on December weekends. Every listing was checked on the organizer&rsquo;s own site, and anything already over or sold out is off the page.')
WHO = [('With our kids', 'A morning on the <a href="/christmas-events/the-great-migratory-elf-hunt-at-henderson-bird-viewing-preserve-nv">Great Migratory Elf Hunt</a> at the Henderson Bird Viewing Preserve, map and stickers in hand.'),
       ('With the grandparents and cousins', 'Hayrides, pig races and a firepit at <a href="/christmas-events/christmas-at-the-farm-at-moapa-valley-corn-maze-logandale-nv">Christmas at the Farm</a> in Logandale.'),
       ('Just the two of us', 'A dinner show at <a href="/christmas-events/cowboy-christmas-at-firelight-barn-henderson-nv">Cowboy Christmas at the Firelight Barn</a>, about 20 minutes from the Strip.')]
HOW_H = 'How we&rsquo;d plan a Nevada Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town in the filters</a></strong>. Henderson, North Las Vegas and Boulder City are on our Las Vegas guide now; Mesquite and Logandale are about an hour northeast of Las Vegas, Pahrump an hour west, and Carson City is seven hours north near Reno, so we would plan each end of the state on its own.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Use the Las Vegas and Reno guides.</strong> The Strip, Summerlin, the speedway lights, Reno and Virginia City are on those guides; this page covers the rest of the state.']
BIG_P = 'Twelve to build a Nevada December around, from the cactus garden in Henderson to the railroad museum in Carson City. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Mesquite, Moapa Valley, Pahrump and Carson City, plus the biggest Henderson events of our Las Vegas guide'
DAYS_H = 'Our perfect Christmas day in Nevada, three ways'
DAYS_P = 'A Henderson Saturday with our kids, a Moapa Valley night with the whole family, and a Henderson dinner show for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Elves by day, cactus lights by night', lede='Saturday, December 12, Henderson.',
      stops=[('8 am', 'the-great-migratory-elf-hunt-at-henderson-bird-viewing-preserve-nv', 'The Great Migratory Elf Hunt', 'Register first; the preserve opens at 7 am and the hunt is self-paced.'),
             ('5 pm', '33rd-annual-holiday-cactus-garden-lights-at-ethel-m-chocolates-henderson-nv', 'Holiday Cactus Garden Lights at Ethel M', '$3 a person; Santa is there from 5 pm through December 23.')],
      x=f'Our <a href="{LV}">Las Vegas guide</a> has the rest of Henderson that day, from Santa at the Village at Lake Las Vegas to the Galleria.'),
 dict(k='family', who='With the whole family', ti='A Christmas night on the farm', lede='Friday, December 18, Logandale.',
      stops=[('4 pm', 'christmas-at-the-farm-at-moapa-valley-corn-maze-logandale-nv', 'Christmas at the Farm', 'Moapa Valley Corn Maze, 4 to 9 pm; $12 admission, hayrides $8, and a Santa time slot booked with the tickets.'),
             ('6 pm', 'christmas-at-the-farm-at-moapa-valley-corn-maze-logandale-nv', 'Pig races dressed as reindeer', 'The first race; the second is at 8.')],
      x=f'In Mesquite on the 12th? <a href="#{cid("karaoke-christmas-with-santa-and-mrs-claus-photos-mesquite-nv")}" data-card="">Karaoke Christmas</a> at the community theatre has free photos with Santa and Mrs. Claus at 5 pm.'),
 dict(k='couple', who='Just the two of us', ti='A Western dinner show', lede='Saturday, December 19, Henderson. We&rsquo;d book the sitter early.',
      stops=[('6 pm', 'cowboy-christmas-at-firelight-barn-henderson-nv', 'Cowboy Christmas at the Firelight Barn', 'Dinner at 6 and the show at 7; adults $47.')],
      x=f'Up north instead? <a href="#{cid("bah-humbug-a-century-of-cinema-the-muppet-christmas-carol-carson-city-nv")}" data-card="">The Muppet Christmas Carol</a> plays at the Brewery Arts Center in Carson City on Thursday, December 17.'),
]
TR_H = 'Christmas train rides in Nevada'
TR_P = 'Nevada&rsquo;s Santa trains run from the railroad museums in Carson City and Ely and up the hill in Virginia City. Each ride page on our train guide has its dates and seats.'
TP = '/christmas-train-rides/nevada/'
TRAINS = [dict(k='near', who='Still running', ti='Santa trains in Nevada', lede='Each ride page has its dates, prices and seats.',
               rows=[('Dates on its page', TP + 'santa-train-carson-city', 'Santa Train', 'Carson City', 'The Nevada State Railroad Museum&rsquo;s short Santa rides on December weekends to the 20th.'),
                     ('Dates on its page', TP + 'polar-express-train-ride-carson-city', 'THE POLAR EXPRESS Train Ride', 'Carson City', 'Night departures from the Eastgate Depot to December 23.'),
                     ('Dates on its page', TP + 'electric-holiday-train-o-lights-virginia-city', 'Electric Holiday Train O&rsquo; Lights', 'Virginia City', 'The V&amp;T&rsquo;s evening rides, to December 19.'),
                     ('Dates on its page', TP + 'santas-reindeer-flyer-ely', 'Santa&rsquo;s Reindeer Flyer', 'Ely', 'Nevada Northern Railway&rsquo;s Santa trains, to December 26.')]),
          dict(k='gone', who='Sold out for 2026', ti='Sold out this year', lede='The Nevada State Railroad Museum in Boulder City says every holiday train is sold out.',
               rows=[('Sold out', TP + 'santa-train-boulder-city', 'Santa Train', 'Boulder City', 'Sold out for 2026.'),
                     ('Sold out', TP + 'north-pole-express-boulder-city', 'North Pole Express', 'Boulder City', 'Sold out for 2026.')])]
TR_X = 'Our <a href="/blog/christmas-train-ride-nevada">Nevada Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
TRAIN_LINKS = [('/blog/christmas-train-ride-nevada', 'Nevada Christmas train rides'),
               (TP + 'santa-train-carson-city', 'Santa Train, Carson City'),
               (TP + 'polar-express-train-ride-carson-city', 'The Polar Express, Carson City'),
               (TP + 'santas-reindeer-flyer-ely', 'Santa&rsquo;s Reindeer Flyer, Ely')]
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
BREAK_H = 'Things to do in Nevada with kids December 26 to 30, 2026'
BREAK_P = 'After Christmas, the Ethel M cactus garden stays lit to January 3 and the Firelight Barn has a Cowboy Christmas show on December 26; on Christmas Eve, Pahrump&rsquo;s holiday task force serves a free community dinner.'
BREAK = [('December 24 to 30', [('free-community-christmas-dinner-with-the-pahrump-holiday-task-force-nv', 'December 24, 11 am to 2 pm, free.'),
                                 ('33rd-annual-holiday-cactus-garden-lights-at-ethel-m-chocolates-henderson-nv', 'lit nightly to January 3, 5 to 10 pm.'),
                                 ('cowboy-christmas-at-firelight-barn-henderson-nv', 'the last show is Saturday, December 26.')])]
CALM_P = 'The Mesquite library&rsquo;s holiday programs are short and small, and Cookies with Santa in Pahrump is an hour.'
CALM = [('Small and short', [('holiday-programs-at-mesquite-library-winter-craft-buffet-gingerbread-nv', 'a library craft hour, two Saturdays.'),
                             ('cookies-with-santa-at-the-nye-communities-coalition-campus-pahrump-nv', 'an hour with Santa, free.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Nevada',
            lede='Nevada&rsquo;s Christmas outside its two big cities grew from its railroads, its desert gardens and its small farm valleys: museum trains in Carson City and Ely, a cactus garden in Henderson and a corn maze farm in Moapa Valley.',
            steps=[('33 years', 'Holiday Cactus Garden Lights', 'Ethel M lights its cactus garden in Henderson each season; entry proceeds go to Help of Southern Nevada and Three Square.'),
                   ('Carson City', 'The Santa Train', 'The Nevada State Railroad Museum runs short Santa rides from its depot on December weekends.'),
                   ('Moapa Valley', 'Christmas at the Farm', 'The Moapa Valley Corn Maze turns its fields over to hayrides, a firepit and pig races dressed as reindeer.'),
                   ('2026', 'This year', 'The Boulder City holiday trains sold out before mid-December; the Carson City, Virginia City and Ely trains still list dates.')],
            today=[('Holiday Cactus Garden Lights', 'Henderson, nightly to January 3, 2027.'), ('Christmas at the Farm', 'Logandale, Fridays and Saturdays to December 19.'),
                   ('Santa Train', 'Carson City, December weekends to the 20th.'), ('Cowboy Christmas', 'Firelight Barn, Henderson, to December 26.'),
                   ('Free Community Christmas Dinner', 'Pahrump, December 24, 11 am to 2 pm.')],
            kid='At the Henderson Bird Viewing Preserve, each hidden elf on the trail matches one of your stickers, so you can fill the whole map.')
HIST_FAQ = [('When are the Ethel M cactus garden holiday lights?', 'Nightly from November 5, 2026 to January 3, 2027, 5 to 10 pm (5 to 8 pm on December 24, December 31 and January 1; closed Christmas Day), at the Ethel M Chocolates cactus garden in Henderson. Entry is $3 a person, and Santa visits daily from 5 pm through December 23.'),
            ('When is Christmas at the Farm in Moapa Valley?', 'Fridays and Saturdays, December 4 and 5, 11 and 12, and 18 and 19, 2026, 4 to 9 pm, at the Moapa Valley Corn Maze in Logandale. Admission is $12; hayrides and Grinch Paintball are extra.'),
            ('Which areas does this guide cover?', 'Mesquite, Logandale in Moapa Valley, Pahrump and Carson City, plus the biggest Henderson events. Las Vegas (with Henderson, North Las Vegas and Boulder City) and Reno have their own guides.'),
            ('Is there a Christmas train in Nevada?', 'Yes. The Nevada State Railroad Museum runs a Santa Train in Carson City on December weekends, the Polar Express leaves Carson City&rsquo;s Eastgate Depot to December 23, and the Nevada Northern Railway runs Santa&rsquo;s Reindeer Flyer in Ely. The Boulder City holiday trains are sold out for 2026.')]
EXTRA_SQL = []
