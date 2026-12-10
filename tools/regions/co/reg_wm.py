from ev_co_all import pick
from reg_co_base import CO, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('wm'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the west and north suburbs are searched by town and by Golden's events:
# "golden candlelight walk" (~530, past) and "golden christmas parade" (~140), the Evergreen (385 impressions), Westminster
# (351) and Golden (342) town pages, "thornton winterfest" (~100; its event page sits at 8.2 with 3 clicks) and "arvada tree
# lighting" (past). The Polar Express in Golden is the train guide's and the Denver guide's. "Golden" leads the title; the
# guide leads with the Golden Holiday Parade (December 12), the weekend page with Thornton WinterFest.
R = dict(CO, key='west-metro', lat=39.82, lng=-105.1, path=G.format('west-metro'), name='Golden and the West Metro',
         short='Golden', say='Golden and the West Metro', **{'in': 'in Golden and the West Metro'},
         h1='Christmas Events in Golden and the West Metro for Kids, Families and Couples (2026)',
         seo_title='Golden, Arvada and Westminster Christmas Events 2026',
         seo_desc='Christmas events in Golden, Arvada, Westminster, Thornton and Evergreen: the Golden Holiday Parade, free carriage rides and Frostival at Evergreen Lake, each checked.',
         towns=['Golden', 'Evergreen', 'Arvada', 'Westminster', 'Thornton'],
         picks=['golden-holiday-parade-western-winter-wonderland-co', 'thornton-winterfest-co', 'free-holiday-carriage-rides-in-downtown-golden-co',
                'frostival-at-evergreen-lake-house-and-dedisse-park-co', 'jingle-on-the-avenue-golden-co', 'the-story-of-the-nutcracker-at-miners-alley-golden-co',
                'cookies-with-santa-in-arvada-co', 'winter-wonderland-bash-in-arvada-co', 'santa-breakfast-with-the-evergreen-area-chamber-of-commerce-co',
                'breakfast-with-santa-at-thornton-active-adult-center-co', 'santa-visits-at-westminster-city-hall-co', 'santa-send-off-party-at-little-monkey-bizness-westminster-co'],
         nb=nb('west-metro'),
         faq_events=['golden-holiday-parade-western-winter-wonderland-co', 'thornton-winterfest-co', 'free-holiday-carriage-rides-in-downtown-golden-co',
                     'frostival-at-evergreen-lake-house-and-dedisse-park-co', 'jingle-on-the-avenue-golden-co', 'sensory-friendly-santa-visits-at-thornton-active-adult-center-co'])

LEDE = ('On the west side, December 12 is the day. Golden&rsquo;s Holiday Parade comes down Washington Avenue at 10:30 am with Buffalo Bill and the Grinch, free carriage rides start at noon, and Evergreen Lake holds Frostival with Santa from noon to 2. '
        'Up north, Thornton WinterFest fills Carpenter Park for three days with skating on the Village Pond, ice carvers and a lighted maze, and Westminster&rsquo;s Santa arrives at City Hall on an antique firetruck. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'The <a href="/christmas-events/golden-holiday-parade-western-winter-wonderland-co">Golden Holiday Parade</a>, then a free carriage ride down Washington Avenue.'),
       ('With the grandparents and cousins', 'An evening at <a href="/christmas-events/thornton-winterfest-co">Thornton WinterFest</a>, with skating and a lighted maze.'),
       ('Just the two of us', 'A morning by the lake at <a href="/christmas-events/frostival-at-evergreen-lake-house-and-dedisse-park-co">Frostival in Evergreen</a>, then lunch in town.')]
HOW_H = 'How we&rsquo;d plan a west metro Christmas with this guide'
HOW = ['<strong><a href="#find">Use the town filter</a></strong>. Golden and Evergreen are in the foothills, Arvada sits between, and Westminster and Thornton are north along US 36 and I-25.',
       '<strong>Open any card</strong> for its times, cost, ages, a map and our note. Free means the host says free.',
       '<strong>Make Saturday a Golden morning.</strong> The parade, the carriages and the Welcome Center&rsquo;s letters to Santa all happen within a few blocks, and Jingle on the Avenue comes back a week later.']
BIG_P = 'Twelve we would plan a west metro December around, from Washington Avenue in Golden to Carpenter Park in Thornton. Dates come from each host; tap a card for prices and our note.'
FOUND_WHERE = 'in Golden, Evergreen, Arvada, Westminster and Thornton'
DAYS_H = 'Our perfect Christmas day in Golden and the west metro, three ways'
DAYS_P = 'Saturday in Golden with our kids, Saturday night in Thornton with the whole family, and a foothills morning for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A parade, a carriage and a letter to Santa', lede='Saturday, December 12, Golden.',
      stops=[('10:30 am', 'golden-holiday-parade-western-winter-wonderland-co', 'Golden Holiday Parade', 'Free on Washington Avenue; bring a new toy to donate.'),
             ('Noon', 'free-holiday-carriage-rides-in-downtown-golden-co', 'Free holiday carriage rides', 'Through historic downtown Golden, noon to 2 pm.')],
      x=f'Closer to Arvada? <a href="#{cid("cookies-with-santa-in-arvada-co")}" data-card="">Cookies with Santa</a> runs at the Apex Center from 9 am to 1 pm.'),
 dict(k='family', who='With the whole family', ti='WinterFest after dark', lede='Saturday, December 12, Thornton.',
      stops=[('7:30 am', 'breakfast-with-santa-at-thornton-active-adult-center-co', 'Breakfast With Santa', '$4 for ages 0 to 12 and 62 and up, at the Active Adult Center.'),
             ('Evening', 'thornton-winterfest-co', 'Thornton WinterFest', 'Saturday runs 10 am to 9 pm at Carpenter Park, with skating and a lighted maze.')],
      x=f'On Sunday? <a href="#{cid("breakfast-with-santa-at-artistic-fusion-dance-academy-westminster-co")}" data-card="">Breakfast with Santa</a> in Westminster is 9 am to noon, $25.'),
 dict(k='couple', who='Just the two of us', ti='Evergreen Lake, then lunch in town', lede='Saturday, December 12, Evergreen. We&rsquo;d book the sitter early.',
      stops=[('11 am', 'frostival-at-evergreen-lake-house-and-dedisse-park-co', 'Frostival', 'Free at the Evergreen Lake House and Dedisse Park, 11 am to 3 pm.'),
             ('After', '', 'Lunch in downtown Evergreen', 'A short drive from the lake.')],
      x=f'Rather a show? <a href="#{cid("the-story-of-the-nutcracker-at-miners-alley-golden-co")}" data-card="">The Story of the Nutcracker</a> plays Miners Alley in Golden through December 18.'),
]
TR_H = 'Christmas train rides near Golden'
TR_P = 'Golden is home to the Colorado Railroad Museum&rsquo;s Polar Express, and the Georgetown Loop runs its Santa trains about 40 minutes up I-70. Both are on our Colorado train guide with their dates and seats.'
TRAINS = trains('Santa trains near Golden', ['golden', 'gtn-night', 'gtn-day', 'leadville'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Golden and the west metro with kids December 26 to 30, 2026'
BREAK_P = 'West metro events wrap up by Christmas this year; the Denver guide&rsquo;s light shows and the Georgetown Loop keep going.'
BREAK = auto_break(E)
CALM_P = 'For a calmer visit, Thornton runs a sensory friendly Santa on Friday, December 11, before WinterFest gets busy.'
CALM = auto_calm(E) or [('Quieter visits', [('sensory-friendly-santa-visits-at-thornton-active-adult-center-co', 'a calm Santa visit the city plans for kids who need one.')])]
NEAR = nb('west-metro')
HIST = dict(h='The story of Christmas in Golden and the west metro',
            lede='Golden keeps a Western Christmas. Its parade has Buffalo Bill in it, its carriages run on Washington Avenue, and its Welcome Center takes letters for Santa.',
            steps=[('Washington Avenue', 'The Golden Holiday Parade', 'Elves, marching bands, Victorian carolers, antique cars, the Grinch, Buffalo Bill and Santa, with a toy drive.'),
                   ('Olde Golden', 'Free carriage rides', 'The Olde Golden Holiday Committee runs free horse drawn carriage rides through the historic downtown.'),
                   ('Carpenter Park', 'Thornton WinterFest', 'Three days of skating, ice carving and a lighted maze, with a mini train on Saturday.'),
                   ('2026', 'This year', 'The parade&rsquo;s theme is Western Winter Wonderland.')],
            today=[('Golden Holiday Parade', 'Saturday, December 12, 10:30 am.'), ('Free carriage rides', 'December 12 and 19, downtown Golden.'),
                   ('Thornton WinterFest', 'December 11 to 13 at Carpenter Park.'), ('Frostival', 'Saturday, December 12, Evergreen Lake.'),
                   ('Jingle on the Avenue', 'Saturday, December 19, 11 am to 1 pm.')],
            kid='At the Golden parade, look for Buffalo Bill, then take your letter to Santa to the Golden Welcome Center.')
HIST_FAQ = [('When is the Golden Holiday Parade in 2026?', 'Saturday, December 12, 2026, from 10:30 to 11:30 am on Washington Avenue. It is free, and families can bring a new toy to donate.'),
            ('When is Thornton WinterFest in 2026?', 'Friday, December 11 from 6:30 to 9 pm, Saturday, December 12 from 10 am to 9 pm, and Sunday, December 13 from 5 to 9 pm, at Carpenter Park.'),
            ('Which towns does this guide cover?', 'Golden, Evergreen, Georgetown, Arvada, Westminster, Thornton and Northglenn. Lakewood and Wheat Ridge are on the Denver guide.'),
            ('Is there a Christmas train in Golden?', 'The Colorado Railroad Museum runs The Polar Express in Golden; its page on our train guide has the dates and seats. The Georgetown Loop&rsquo;s Santa trains are about 40 minutes west.')]
EXTRA_SQL = []
