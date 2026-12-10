from ev_co_all import A, pick
from reg_co_base import CO, G, NAMES, DENVER, AURORA, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# The state guide: Pueblo, Canon City, Florence and Grand Junction (its own cards; Pueblo and Canon City together have
# under 15 upcoming events, the floor for a region) and the biggest events of the region guides (the same cards, the same
# checks). The Denver and Aurora city guides keep their own cards; the weekend pool counts them.
REUSE = ['garden-of-lights-fort-collins-co', 'christmas-walk-in-the-woods-loveland-co', 'estes-park-winter-lights-and-illuminated-wildlife-in-bond-park-co',
         'lights-of-december-parade-boulder-co', 'longmont-lights-holiday-parade-co', 'winterfest-at-chautauqua-boulder-co',
         'electric-safari-colorado-springs-co', 'old-colorado-city-christkindlmarket-colorado-springs-co', 'christmas-at-flying-w-ranch-cowboy-christmas-jubilee-colorado-springs-co',
         'golden-holiday-parade-western-winter-wonderland-co', 'thornton-winterfest-co',
         'original-dickens-carolers-and-santa-on-main-street-littleton-co', 'highlands-ranch-hometown-holiday-co']
E = pick('co') + [e for s in REUSE for e in A if e['slug'] == s]
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): statewide searches are Christmas trains ("polar express colorado", "christmas
# train colorado", ~1,500 together over 28 days and most of the last 7), which belong to the Colorado train guide
# (/blog/christmas-train-ride-colorado: 10,490 impressions, 205 clicks). By place, Grand Junction (742 impressions) and
# Pueblo (486) are the state guide's own town pages, and /christmas-events/colorado had 97. The Santa Express (7.6, 11
# clicks) and the Pueblo Express trains (7.0, 5 clicks) rank on their own pages (guideSkip), and every region's lead stays
# with its region. The guide leads with ElectriCritters at the Pueblo Zoo; the weekend page with the Estes Park Winter
# Lights in Bond Park (no other page leads with it).
NAV = dict(G=G, state='Colorado',
           regions=[('denver', 'Denver', 'Denver, Lakewood, Wheat Ridge, Englewood and Commerce City', []),
                    ('aurora', 'Aurora', 'Aurora, Centennial and Brighton', []),
                    ('boulder-county', 'Boulder and Longmont', 'Boulder, Longmont, Louisville, Superior, Lafayette, Erie, Broomfield, Firestone and Frederick', []),
                    ('northern-colorado', 'Fort Collins and Northern Colorado', 'Fort Collins, Loveland, Greeley, Estes Park, Windsor and Johnstown', []),
                    ('south-metro', 'Littleton and the South Metro', 'Littleton, Highlands Ranch, Lone Tree, Parker and Castle Rock', []),
                    ('west-metro', 'Golden and the West Metro', 'Golden, Evergreen, Arvada, Westminster and Thornton', []),
                    ('pikes-peak', 'Colorado Springs and Pikes Peak', 'Colorado Springs, Manitou Springs, Fountain, Monument and Palmer Lake', [])],
           here=['Pueblo', 'Ca&ntilde;on City', 'Florence', 'Grand Junction'],
           here_name='Pueblo, Ca&ntilde;on City and Grand Junction',
           weekend='/colorado-events/best-christmas-activities/this-weekend',
           intro='Rally splits Colorado into five region guides, the Denver and Aurora city guides and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(CO, key='colorado', lat=39.0, lng=-105.5, path=STATE, name='Colorado',
         short='Colorado', say='Colorado', around='across Colorado', area='Colorado', state=True, nav=NAV, **{'in': 'in Colorado'},
         h1='Colorado Christmas Events for Kids, Families and Couples (2026): Pueblo, Ca&ntilde;on City, Grand Junction and Every Region',
         seo_title='Colorado Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Colorado: ElectriCritters at the Pueblo Zoo, Christmas at Cross in Grand Junction and the biggest events of every region.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + DENVER + '">Denver</a>, <a href="' + AURORA + '">Aurora</a>, '
                     + ', '.join(f'<a href="{G.format(k)}">{n}</a>' for k, n in list(NAMES.items())[:4]) + f' and <a href="{G.format("pikes-peak")}">Colorado Springs and Pikes Peak</a>.</p>'),
         towns=['Pueblo', 'Pueblo West', 'Colorado City', 'Ca&ntilde;on City', 'Florence', 'Grand Junction', 'Fort Collins', 'Loveland', 'Estes Park', 'Boulder', 'Longmont',
                'Colorado Springs', 'Golden', 'Thornton', 'Littleton', 'Highlands Ranch'],
         picks=['electricritters-holiday-lights-at-the-pueblo-zoo-co', 'christmas-at-cross-grand-junction-co', 'model-train-open-house-at-the-florence-pioneer-museum-co',
                'christmas-light-tours-with-colorado-jeep-tours-canon-city-co', 'estes-park-winter-lights-and-illuminated-wildlife-in-bond-park-co',
                'garden-of-lights-fort-collins-co', 'lights-of-december-parade-boulder-co', 'electric-safari-colorado-springs-co',
                'old-colorado-city-christkindlmarket-colorado-springs-co', 'golden-holiday-parade-western-winter-wonderland-co',
                'original-dickens-carolers-and-santa-on-main-street-littleton-co', 'christmas-walk-in-the-woods-loveland-co'],
         nb=[(DENVER, 'Denver'), (AURORA, 'Aurora')] + [(G.format(k), n) for k, n in NAMES.items()],
         faq_events=['electricritters-holiday-lights-at-the-pueblo-zoo-co', 'christmas-at-cross-grand-junction-co', 'model-train-open-house-at-the-florence-pioneer-museum-co',
                     'christmas-light-tours-with-colorado-jeep-tours-canon-city-co', 'grinchmas-at-the-library-at-rawlings-library-pueblo-co',
                     'pictures-with-santa-and-mrs-claus-at-canon-city-public-library-co'])
R['h1'] = R['h1'].replace('&ntilde;', 'ñ')

LEDE = ('Southern and western Colorado keep a smaller, closer Christmas. The Pueblo Zoo lights ElectriCritters on weekends into late December, the Florence Pioneer Museum runs its model trains on December 19, '
        'and Grand Junction&rsquo;s Cross Orchards has firetruck and train rides at Christmas at Cross the same day. In Ca&ntilde;on City, Colorado Jeep Tours runs a Christmas lights tour on December 14. '
        'The biggest events from every region are here too, from Garden of Lights in Fort Collins to Electric Safari in Colorado Springs. Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A weekend evening at <a href="/christmas-events/electricritters-holiday-lights-at-the-pueblo-zoo-co">ElectriCritters at the Pueblo Zoo</a>, $7.50 to $9.50 online.'),
       ('With the grandparents and cousins', 'The model trains at the <a href="/christmas-events/model-train-open-house-at-the-florence-pioneer-museum-co">Florence Pioneer Museum</a>, by donation.'),
       ('Just the two of us', 'A <a href="/christmas-events/christmas-light-tours-with-colorado-jeep-tours-canon-city-co">Christmas lights jeep tour</a> in Ca&ntilde;on City, $17 a person.')]
HOW_H = 'How we&rsquo;d plan a Colorado Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town in the filters</a></strong>. Colorado is a long drive end to end, from Grand Junction on the Western Slope to Pueblo in the south, so we would keep each day in one part of the state.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Use the region guides.</strong> Denver, Aurora, Boulder and Longmont, Fort Collins, Littleton, Golden and Colorado Springs each have a guide with every event we checked; this page carries the biggest of them.']
BIG_P = 'Twelve to build a Colorado December around, from the Pueblo Zoo to Estes Park. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Pueblo, Ca&ntilde;on City, Florence and Grand Junction and the biggest events of our region guides'
DAYS_H = 'Our perfect Christmas day in Colorado, three ways'
DAYS_P = 'Two Saturdays and a Monday: Pueblo with our kids, Florence and Ca&ntilde;on City with the whole family, and Grand Junction&rsquo;s orchards. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa at the library, then the zoo lights', lede='Saturday, December 12, Pueblo.',
      stops=[('Noon', 'santa-and-mrs-claus-christmas-event-at-pueblo-west-library-co', 'Santa and Mrs. Claus at Pueblo West Library', 'Noon to 2 pm.'),
             ('5:30 pm', 'electricritters-holiday-lights-at-the-pueblo-zoo-co', 'ElectriCritters at the Pueblo Zoo', 'Lights from 5:30 to 8:30 pm.')],
      x=f'In Ca&ntilde;on City instead? <a href="#{cid("pictures-with-santa-and-mrs-claus-at-canon-city-public-library-co")}" data-card="">Pictures with Santa and Mrs. Claus</a> are at the library 10 am to 2 pm.'),
 dict(k='family', who='With the whole family', ti='Model trains in Florence', lede='Saturday, December 19, Florence.',
      stops=[('10 am', 'model-train-open-house-at-the-florence-pioneer-museum-co', 'Model Train Open House', 'Moving layouts, cookies and cider, and train safety books for kids; by donation.')],
      x=f'On the Western Slope? <a href="#{cid("christmas-at-cross-grand-junction-co")}" data-card="">Christmas at Cross</a> in Grand Junction is the same day, 9 am to 3 pm, $5.'),
 dict(k='couple', who='Just the two of us', ti='A lights tour by jeep', lede='Monday, December 14, Ca&ntilde;on City. We&rsquo;d book the sitter early.',
      stops=[('6 pm', 'christmas-light-tours-with-colorado-jeep-tours-canon-city-co', 'Christmas Light Tours with Colorado Jeep Tours', 'About 90 minutes, $17 a person.')],
      x=f'Up north? <a href="#{cid("garden-of-lights-fort-collins-co")}" data-card="">Garden of Lights</a> in Fort Collins runs most nights through December 26.'),
]
TR_H = 'Christmas train rides in Colorado'
TR_P = 'Colorado has Santa trains from Georgetown and Leadville in the mountains to Ca&ntilde;on City and Antonito in the south, and two Polar Express rides, in Golden and Durango. Each ride&rsquo;s page on our train guide has its dates and seats.'
TRAINS = trains('Santa trains across Colorado', ['canon', 'gtn-night', 'leadville', 'durango', 'antonito', 'golden'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Colorado with kids December 26 to 30, 2026'
BREAK_P = 'The biggest light displays stay on after Christmas: ElectriCritters on December 26 and 27, Electric Safari into the new year, and the Santa Express rolls to December 30.'
BREAK = auto_break(E)
CALM_P = 'The library visits with Santa in Pueblo, Pueblo West and Ca&ntilde;on City are short and small, and the Florence model trains run all day, so you can come and go.'
CALM = auto_calm(E) or [('Small and short', [('santa-and-mrs-claus-christmas-event-at-pueblo-west-library-co', 'a two hour library visit with Santa.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Colorado',
            lede='Colorado&rsquo;s Christmas runs on rails and lights. The Royal Gorge Route takes Santa into the gorge, Cheyenne Mountain Zoo has lit Electric Safari for 35 years, and Pueblo calls its zoo show the brightest in Southern Colorado.',
            steps=[('35 years', 'Electric Safari', 'Cheyenne Mountain Zoo&rsquo;s light show in Colorado Springs, with more than 85 light sculptures.'),
                   ('Cross Orchards', 'Christmas at Cross', 'The Museums of Western Colorado open the historic orchard site in Grand Junction for firetruck and train rides.'),
                   ('Florence', 'The Model Train Open House', 'The Florence Pioneer Museum&rsquo;s annual day of moving layouts on East Front Street.'),
                   ('2026', 'This year', 'The Pueblo Zoo&rsquo;s ElectriCritters runs weekends to December 13, then daily December 17 to 23 and on December 26 and 27.')],
            today=[('ElectriCritters', 'Pueblo Zoo, select nights through December 27.'), ('Christmas at Cross', 'Grand Junction, Saturday, December 19.'),
                   ('Model Train Open House', 'Florence, Saturday, December 19.'), ('Electric Safari', 'Colorado Springs, through January 1.'),
                   ('Garden of Lights', 'Fort Collins, through December 26.')],
            kid='At the Florence Pioneer Museum, the model trains run all day, and kids get a free train safety book to take home.')
HIST_FAQ = [('When is ElectriCritters at the Pueblo Zoo in 2026?', 'Friday to Sunday from November 27 to December 13, then daily December 17 to 23 and on December 26 and 27, 2026, from 5:30 to 8:30 pm. Tickets are $7.50 to $9.50 online.'),
            ('When is Christmas at Cross in Grand Junction?', 'Saturday, December 19, 2026, from 9 am to 3 pm at the Cross Orchards Historic Site, 3073 Patterson Road. Admission is $5 a person and free for museum members.'),
            ('Which areas does this guide cover?', 'Pueblo, Pueblo West, Colorado City, Ca&ntilde;on City, Florence and Grand Junction, plus the biggest events from our Denver, Aurora, Boulder and Longmont, Fort Collins, Littleton, Golden and Colorado Springs guides.'),
            ('Is there a Christmas train in Colorado?', 'Yes. The Royal Gorge Route&rsquo;s Santa Express runs from Ca&ntilde;on City to December 30, the Georgetown Loop has Santa trains to December 24, and Leadville&rsquo;s Holiday Express runs into January. Our Colorado train guide has every ride.')]
EXTRA_SQL = []
