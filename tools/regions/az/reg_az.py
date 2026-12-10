from ev_az_all import A, pick
from reg_az_base import AZ, G, NAMES, PHX, MESA, SCOT, TUC, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# The state guide: Flagstaff, Cochise County (Sierra Vista, Tombstone, Bisbee, Benson, Douglas, Willcox, Sonoita), the Gila
# Valley (Safford, Thatcher) and Pinal County (Casa Grande, Coolidge), with no one cluster at the 15-event floor for a
# region, and the biggest events of the two region guides (the same cards, the same checks). The Phoenix, Mesa,
# Scottsdale and Tucson city guides keep their own cards; the weekend pool counts them.
REUSE = ['fantasy-of-lights-boat-parade-tempe-az', 'riparian-after-dark-holiday-light-trail-gilbert-az', 'christmas-at-schnepf-farms-queen-creek-az',
         'loop-of-lights-stv-san-tan-valley-az', 'peoria-holiday-festival-and-tree-lighting-az', 'glow-on-monroe-electric-light-parade-buckeye-az',
         'christmas-in-the-park-hometown-parade-litchfield-park-az', 'holiday-lights-train-rides-at-maricopa-live-steamers-glendale-az',
         'wickenburg-christmas-parade-of-lights-az']
E = pick('az') + [e for s in REUSE for e in A if e['slug'] == s]
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): statewide searches are Christmas trains ("christmas train arizona", "polar
# express arizona 2026", ~900 together), which belong to the Arizona train guide and the Williams ride page. By place, the
# state guide's own towns: Flagstaff (610 impressions on its town page, and the parade's own page 1,772 with 40 clicks at
# 5.6: "flagstaff christmas parade 2026" 441, "flagstaff light parade 2026" 317), Sierra Vista (406), Lake Havasu City (344),
# Safford (344), Casa Grande (279), Yuma (135), Bisbee (108); /christmas-events/arizona had 71. The Flagstaff parade and the
# Prescott courthouse lighting (past) keep their own pages (guideSkip), as does every region's lead. The guide leads with
# Old Frontier Christmas light tours in Benson (no other page leads with them: the Tombstone parade loses the description's one
# parade slot to Flagstaff's, which keeps its own page); the weekend page with Douglas on Ice.
NAV = dict(G=G, state='Arizona',
           regions=[('phoenix', 'Phoenix', 'Phoenix, Ahwatukee, Anthem and the Desert Ridge resorts', []),
                    ('scottsdale', 'Scottsdale', 'Scottsdale, Fountain Hills, Cave Creek and Carefree', []),
                    ('mesa', 'Mesa', 'Mesa and Merry Main Street', []),
                    ('east-valley', 'Chandler, Gilbert and the East Valley', 'Chandler, Gilbert, Tempe, Queen Creek, San Tan Valley, Maricopa and Apache Junction', []),
                    ('west-valley', 'Glendale, Peoria and the West Valley', 'Glendale, Peoria, Surprise, Goodyear, Avondale, Litchfield Park, Buckeye and Wickenburg', []),
                    ('tucson', 'Tucson', 'Tucson, Oro Valley, Marana, Sahuarita, Green Valley and Vail', [])],
           here=['Flagstaff', 'Sierra Vista', 'Tombstone', 'Bisbee', 'Benson', 'Douglas', 'Safford', 'Casa Grande'],
           here_name='Flagstaff, Cochise County, Safford and Casa Grande',
           weekend='/arizona-events/best-christmas-activities/this-weekend',
           intro='Rally splits Arizona into four city guides, two Valley region guides and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(AZ, key='arizona', lat=34.2, lng=-111.7, path=STATE, name='Arizona',
         short='Arizona', say='Arizona', around='across Arizona', area='Arizona', state=True, nav=NAV, **{'in': 'in Arizona'},
         h1='Arizona Christmas Events for Kids, Families and Couples (2026): Flagstaff, Tombstone, Sierra Vista and Every Region',
         seo_title='Arizona Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Arizona: the Tombstone Holiday Light Parade, Douglas on Ice, Safford&rsquo;s Christmas in Toyland and the biggest events of every region.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + PHX + '">Phoenix</a>, <a href="' + SCOT + '">Scottsdale</a>, '
                     + '<a href="' + MESA + '">Mesa</a>, <a href="' + TUC + '">Tucson</a>, '
                     + f'<a href="{G.format("east-valley")}">Chandler, Gilbert and the East Valley</a> and <a href="{G.format("west-valley")}">Glendale, Peoria and the West Valley</a>.</p>'),
         towns=['Flagstaff', 'Sierra Vista', 'Tombstone', 'Bisbee', 'Benson', 'Douglas', 'Willcox', 'Sonoita', 'Safford', 'Thatcher', 'Casa Grande', 'Coolidge',
                'Tempe', 'Gilbert', 'Queen Creek', 'Peoria', 'Buckeye', 'Litchfield Park', 'Glendale'],
         picks=['tombstone-annual-holiday-light-parade-az', 'douglas-on-ice-az', 'country-financial-light-parade-christmas-in-toyland-safford-az',
                'victorian-christmas-at-tombstone-courthouse-state-historic-park-az', 'old-frontier-christmas-light-tours-in-benson-az', 'winter-magic-ice-skating-rink-sierra-vista-az',
                'strolling-with-santa-and-christmas-twilight-tours-at-riordan-flagstaff-az', 'christmas-at-the-empire-ranch-sonoita-az',
                'fantasy-of-lights-boat-parade-tempe-az', 'peoria-holiday-festival-and-tree-lighting-az', 'christmas-at-schnepf-farms-queen-creek-az',
                'holiday-lights-train-rides-at-maricopa-live-steamers-glendale-az'],
         nb=[(PHX, 'Phoenix'), (SCOT, 'Scottsdale'), (MESA, 'Mesa'), (TUC, 'Tucson')] + [(G.format(k), n) for k, n in NAMES.items()],
         faq_events=['tombstone-annual-holiday-light-parade-az', 'douglas-on-ice-az', 'country-financial-light-parade-christmas-in-toyland-safford-az',
                     'old-frontier-christmas-light-tours-in-benson-az', 'noon-years-eve-flagstaff-az', 'christmas-holiday-bazaar-and-holiday-parade-willcox-az'])

LEDE = ('Outside the Valley, an Arizona Christmas is small towns and cold desert nights. Saturday, December 12 alone has light parades at 6 pm on Allen Street in Tombstone, in Historic Downtown Flagstaff and on Main Street in Safford, with a free Victorian Christmas at the Tombstone Courthouse that day and the Willcox bazaar and parade at Railroad Park. '
        'Douglas on Ice skates by donation on December weekends, Sierra Vista&rsquo;s rink at Veterans Memorial Park stays open into January, and Benson&rsquo;s free light tours leave City Hall by bus at 6 pm. '
        'The biggest events from the Phoenix suburbs are here too, from the Fantasy of Lights Boat Parade in Tempe to Peoria&rsquo;s Holiday Festival. Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'The <a href="/christmas-events/tombstone-annual-holiday-light-parade-az">Tombstone Holiday Light Parade</a> on Allen Street at 6 pm, after a day of pickle hunts at the courthouse.'),
       ('With the grandparents and cousins', 'An evening skate at <a href="/christmas-events/douglas-on-ice-az">Douglas on Ice</a>, paid for with a new toy or canned food.'),
       ('Just the two of us', 'A <a href="/christmas-events/strolling-with-santa-and-christmas-twilight-tours-at-riordan-flagstaff-az">Christmas Twilight Tour</a> of the Riordan Mansion in Flagstaff.')]
HOW_H = 'How we&rsquo;d plan an Arizona Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town in the filters</a></strong>. Flagstaff is two hours north of Phoenix and often below freezing at night, while Cochise County sits about an hour and a half southeast of Tucson, so we would keep each day in one corner of the state.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Use the city and region guides.</strong> Phoenix, Scottsdale, Mesa and Tucson have their own guides, and so do the East Valley and the West Valley; this page carries the biggest of the Valley events.']
BIG_P = 'Twelve to build an Arizona December around, from Allen Street in Tombstone to the lake in Tempe. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Flagstaff, Cochise County, Safford and Casa Grande and the biggest events of our Valley guides'
DAYS_H = 'Our perfect Christmas day in Arizona, three ways'
DAYS_P = 'A Tombstone Saturday with our kids, a Douglas weekend night with the whole family, and a Flagstaff evening for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A Victorian Christmas, then the parade', lede='Saturday, December 12, Tombstone.',
      stops=[('9 am', 'victorian-christmas-at-tombstone-courthouse-state-historic-park-az', 'Victorian Christmas at the Tombstone Courthouse', 'Free all day, with a Christmas pickle hunt and kids&rsquo; crafts.'),
             ('6 pm', 'tombstone-annual-holiday-light-parade-az', 'Tombstone Holiday Light Parade', 'On Allen Street between 3rd and 6th Streets; claim a curb spot before 6.')],
      x=f'Closer to Safford? <a href="#{cid("country-financial-light-parade-christmas-in-toyland-safford-az")}" data-card="">Christmas in Toyland</a> has Santa photos from 4 pm and its parade at 6.'),
 dict(k='family', who='With the whole family', ti='Skating by donation', lede='Saturday, December 12, Douglas.',
      stops=[('4 pm', 'douglas-on-ice-az', 'Douglas on Ice', 'Raul Castro Park, 4 to 9 pm; bring a new toy, canned food or warm clothing. Skaters are 5 and up.')],
      x=f'In Benson instead? The free <a href="#{cid("old-frontier-christmas-light-tours-in-benson-az")}" data-card="">Old Frontier Christmas light tours</a> leave City Hall by bus at 6 pm; seats are capped at 56.'),
 dict(k='couple', who='Just the two of us', ti='A mansion by twilight', lede='Monday, December 21, Flagstaff. We&rsquo;d book the sitter early.',
      stops=[('5 pm', 'strolling-with-santa-and-christmas-twilight-tours-at-riordan-flagstaff-az', 'Christmas Twilight Tour at Riordan Mansion', 'Tours are $18 for adults; reserve ahead.')],
      x=f'In the Valley? <a href="#{cid("christmas-at-schnepf-farms-queen-creek-az")}" data-card="">Christmas at Schnepf Farms</a> in Queen Creek runs daily that week except Christmas Day.'),
]
TR_H = 'Christmas train rides in Arizona'
TR_P = 'Arizona&rsquo;s Santa trains run from Williams and Clarkdale in the north to Mesa and Scottsdale in the Valley and Yuma in the southwest. Each ride&rsquo;s page on our train guide has its dates and seats.'
TRAINS = trains('Santa trains across Arizona', ['williams', 'clarkdale', 'cottonwood', 'mesa', 'scottsdale', 'yuma'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Arizona with kids December 26 to 30, 2026'
BREAK_P = 'The rinks stay open after Christmas: Douglas on Ice skates December 26 and 27, and Sierra Vista&rsquo;s rink runs to January 10. Flagstaff&rsquo;s Noon Year&rsquo;s Eve is the morning of December 31.'
BREAK = auto_break(E)
CALM_P = 'The library hours in Sierra Vista, Douglas and Bisbee are short and small, and the Flagstaff winter movies start at 9:30 am, early enough for little ones.'
CALM = auto_calm(E) or [('Small and short', [('story-time-with-the-alpacas-sierra-vista-az', 'a free story time with alpacas at the mall.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Arizona',
            lede='Arizona&rsquo;s small towns keep their Christmas on their old main streets: Allen Street in Tombstone, Main Street in Safford, Railroad Park in Willcox and the historic downtown in Flagstaff.',
            steps=[('Tombstone', 'A Victorian Christmas', 'The courthouse museum dresses in vintage holiday style for a day of crafts and a Christmas pickle hunt, free.'),
                   ('29 years', 'Christmas in Toyland', 'The Safford Downtown Association&rsquo;s lighted parade travels Main Street from 8th Avenue to 2nd Avenue.'),
                   ('Douglas', 'Douglas on Ice', 'A rink at Raul Castro Park where admission is a donation for local families.'),
                   ('2026', 'This year', 'Tombstone holds three Christmas events on December 12: the courthouse&rsquo;s Victorian Christmas, Tuba Christmas and the light parade.')],
            today=[('Tombstone Holiday Light Parade', 'Saturday, December 12, 6 pm.'), ('Christmas in Toyland', 'Safford, Saturday, December 12, parade at 6 pm.'),
                   ('Douglas on Ice', 'Fridays to Sundays through December 27.'), ('Old Frontier Christmas light tours', 'Benson, December 11, 12, 18 and 19.'),
                   ('Noon Year&rsquo;s Eve', 'Flagstaff, Thursday, December 31, 10 am to 1 pm.')],
            kid='At the Tombstone Courthouse, look for the Christmas pickle hidden somewhere in the museum; finding it wins a prize.')
HIST_FAQ = [('When is the Tombstone Holiday Light Parade in 2026?', 'Saturday, December 12, 2026, starting at 6 pm on Allen Street, from 6th to 3rd Street. It is presented by the Tombstone Chamber of Commerce and the City of Tombstone.'),
            ('When is Douglas on Ice?', 'Fridays, Saturdays and Sundays in December 2026, 4 to 9 pm, at Raul Castro Park: December 11 to 13, 18 to 20 and 25 to 27. Admission is a donation of a new toy, canned food, cash or warm clothing; skaters must be 5 or older.'),
            ('Which areas does this guide cover?', 'Flagstaff, Sierra Vista, Tombstone, Bisbee, Benson, Douglas, Willcox, Sonoita, Safford, Thatcher, Casa Grande and Coolidge, plus the biggest events from our Phoenix, Scottsdale, Mesa, Tucson, East Valley and West Valley guides.'),
            ('Is there a Christmas train in Arizona?', 'Yes. The Grand Canyon Railway runs The Polar Express from Williams into January, the Verde Canyon Railroad runs a Christmas journey from Clarkdale to December 24, and the Mesa Santa Express rides Merry Main Street on December 11 to 13. Our Arizona train guide has every ride.')]
EXTRA_SQL = []
