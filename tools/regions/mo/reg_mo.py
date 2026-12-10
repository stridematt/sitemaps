from ev_mo_all import A, pick
from reg_mo_base import MO, G, STATE, CITY, REGIONS, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_calm
# The state guide: Branson, Joplin and Carthage, Columbia, Jefferson City, St. Joseph, the Lake of the Ozarks and Cape
# Girardeau (its own cards), plus three lead events of the Kansas City suburbs guide (the same cards, the same checks).
REUSE = ['39th-annual-christmas-in-the-park-lees-summit-mo', 'kearneys-magical-night-and-lighted-christmas-parade-mo', 'holly-jolly-lights-tour-on-the-excelsior-springs-trolley-mo']
E = pick('mo') + [e for s in REUSE for e in A if e['slug'] == s and e['g'] == 'kcs']
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): statewide searches are mostly trains ("polar express branson" and its variants,
# about 1,600 impressions on the Branson ride page at position 10, so the guide does not lead with it) and Carthage's Way of
# Salvation lights (807 on its event page, position 4, 42 clicks; "carthage christmas lights" 357). The town pages: Joplin
# 647, Columbia 469, St. Joseph 405, Hannibal 154, Jefferson City 150, Branson 109. Since Dec 9 every event page is noindex
# (PR #984). The state guide leads with the Trail of Lights at the Shepherd of the Hills in Branson, which only it carries (Silver
# Dollar City's card has no daily start time, so the Worker's picks skip it for the description); the weekend page leads with
# the Way of Salvation lights in Carthage.
NAV = dict(G=G, state='Missouri',
           regions=[('kansas-city', 'Kansas City', 'Kansas City, the Plaza, Crown Center, Union Station and the Northland', []),
                    ('kansas-city-suburbs', 'Lee&rsquo;s Summit and the Kansas City Suburbs', 'Lee&rsquo;s Summit, Independence, Blue Springs, Liberty, Kearney, Smithville and Excelsior Springs', []),
                    ('st-louis', 'St. Louis', 'St. Louis, St. Charles, O&rsquo;Fallon, Wentzville, Ballwin and Eureka', []),
                    ('springfield', 'Springfield', 'Springfield, Ozark, Nixa, Republic and Bolivar', [])],
           here=['Branson', 'Joplin', 'Carthage', 'Columbia'],
           here_name='Branson, Joplin, Columbia and the rest of the state',
           weekend='/missouri-events/best-christmas-activities/this-weekend',
           intro='Rally splits Missouri into three city guides, the Kansas City suburbs guide and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
GUIDES = [(k, n) for k, n in CITY] + [('kansas-city-suburbs', 'Lee&rsquo;s Summit and the Kansas City Suburbs')]
R = dict(MO, key='missouri', lat=38.4, lng=-92.5, path=STATE, name='Missouri',
         short='Missouri', say='Missouri', around='across Missouri', area='Missouri', state=True, nav=NAV, **{'in': 'in Missouri'},
         h1='Christmas Events in Missouri for Kids, Families and Couples (2026): Branson, Joplin, Columbia and Every Region',
         seo_title='Missouri Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Missouri: Silver Dollar City in Branson, the Way of Salvation lights in Carthage, Columbia&rsquo;s holiday show and every region.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in '
                     + ', '.join(f'<a href="{G.format(k)}">{n}</a>' for k, n in GUIDES[:-1]) + f' and <a href="{G.format(GUIDES[-1][0])}">{GUIDES[-1][1]}</a>.</p>'),
         towns=['Branson', 'Ridgedale', 'Joplin', 'Carthage', 'Webb City', 'Diamond', 'Monett', 'Columbia', 'Hartsburg', 'Jefferson City', 'St. Joseph', 'Osage Beach', 'Climax Springs', 'Cape Girardeau', 'Lee&rsquo;s Summit', 'Kearney', 'Excelsior Springs'],
         picks=['an-old-time-christmas-at-silver-dollar-city-branson-mo', 'the-way-of-salvation-christmas-light-display-in-carthage-mo', 'drive-through-christmas-lights-tour-at-big-cedar-lodge-ridgedale-mo',
                'trail-of-lights-at-the-shepherd-of-the-hills-branson-mo', 'lights-of-joy-christmas-drive-thru-branson-mo', 'let-there-be-lights-at-bransons-promised-land-zoo-mo',
                'branson-landing-christmas-fountain-show-mo', 'sparkle-in-the-park-at-central-park-in-carthage-mo', 'jolly-grove-christmas-at-diamond-grove-adventures-mo',
                'polar-bear-express-at-king-jack-park-in-webb-city-mo', 'merry-ol-missouri-a-family-christmas-spectacular-columbia-mo', '39th-annual-christmas-in-the-park-lees-summit-mo'],
         nb=[(G.format(k), n) for k, n in GUIDES],
         faq_events=['an-old-time-christmas-at-silver-dollar-city-branson-mo', 'the-way-of-salvation-christmas-light-display-in-carthage-mo', 'drive-through-christmas-lights-tour-at-big-cedar-lodge-ridgedale-mo',
                     'trail-of-lights-at-the-shepherd-of-the-hills-branson-mo', 'merry-ol-missouri-a-family-christmas-spectacular-columbia-mo', 'jolly-grove-christmas-at-diamond-grove-adventures-mo'])

LEDE = ('Missouri&rsquo;s Christmas is at its brightest in the Ozarks. Silver Dollar City lights its whole theme park outside Branson for An Old Time Christmas, and around it are four drive-through light shows, from Big Cedar Lodge on Table Rock Lake to the Shepherd of the Hills Homestead. '
        'Out west, the Way of Salvation display in Carthage is free every night to New Year&rsquo;s Day, and Diamond Grove runs ore cars through its lights. Columbia gets a family Christmas show at the Missouri Theatre. '
        'This page also carries the biggest nights from our Kansas City suburbs guide, and every event on it was confirmed with its organizer.')
WHO = [('With our kids', 'An ore car ride through the lights at <a href="/christmas-events/jolly-grove-christmas-at-diamond-grove-adventures-mo">Jolly Grove Christmas</a> in Diamond, then the free Way of Salvation drive-through in Carthage.'),
       ('With the grandparents and cousins', 'A day at <a href="/christmas-events/an-old-time-christmas-at-silver-dollar-city-branson-mo">An Old Time Christmas at Silver Dollar City</a>, staying for the lights after dark.'),
       ('Just the two of us', 'A Friday at the Missouri Theatre in Columbia for <a href="/christmas-events/merry-ol-missouri-a-family-christmas-spectacular-columbia-mo">Merry Ol&rsquo; Missouri</a>, with dinner downtown first.')]
HOW_H = 'How we&rsquo;d plan a Missouri Christmas with this guide'
HOW = ['<strong><a href="#find">Narrow it by town</a></strong>. Missouri is about five hours across, so pick the corner you are in; the Weekend filter keeps Saturday and Sunday.',
       '<strong>Open a card</strong> for its hours, prices, ages and map, our line of advice and a calendar link.',
       '<strong>Use the city guides for the big three.</strong> Kansas City, St. Louis and Springfield each have their own guide with every event we checked there; this page covers the rest of the state.']
BIG_P = 'The twelve we would plan a Missouri December around, most of them in the Ozarks and the southwest corner. The organizers set the dates; tap any one for prices and our advice.'
FOUND_WHERE = 'in Branson, Ridgedale, Joplin, Carthage, Webb City, Diamond, Columbia, Jefferson City, St. Joseph, Osage Beach and Cape Girardeau, and the biggest events of our Kansas City suburbs guide'
DAYS_H = 'Our perfect Christmas day in Missouri, three ways'
DAYS_P = 'A Saturday around Joplin and Carthage with our kids, a Branson day with the whole family, and a show night in Columbia for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Ore cars in Diamond, then Carthage&rsquo;s lights', lede='Saturday, December 12, Diamond and Carthage.',
      stops=[('4 pm', 'jolly-grove-christmas-at-diamond-grove-adventures-mo', 'Jolly Grove Christmas', 'Ore cars through the lights, Santa and cookies; $12.95 a person.'),
             ('After dark', 'the-way-of-salvation-christmas-light-display-in-carthage-mo', 'The Way of Salvation Christmas Light Display', 'Free, 6 to 10:30 pm, from the car.')],
      x=f'In Webb City instead? The <a href="#{cid("polar-bear-express-at-king-jack-park-in-webb-city-mo")}" data-card="">Polar Bear Express</a> at King Jack Park runs that night at 5:30 and 7:30, $5 a person.'),
 dict(k='family', who='With the whole family', ti='Silver Dollar City, then the Trail of Lights', lede='Saturday, December 19, Branson.',
      stops=[('Late morning', 'an-old-time-christmas-at-silver-dollar-city-branson-mo', 'An Old Time Christmas at Silver Dollar City', 'Park hours change by day; check the park calendar.'),
             ('Evening', 'trail-of-lights-at-the-shepherd-of-the-hills-branson-mo', 'Trail of Lights at the Shepherd of the Hills', 'One car for everyone, $30 to $35, open to 11 pm on Saturdays.')],
      x=f'Rather stay by the water? <a href="#{cid("branson-landing-christmas-fountain-show-mo")}" data-card="">Branson Landing&rsquo;s fountain show</a> plays every hour from noon.'),
 dict(k='couple', who='Just the two of us', ti='Merry Ol&rsquo; Missouri at the Missouri Theatre', lede='Friday, December 18, Columbia.',
      stops=[('6 pm', 'merry-ol-missouri-a-family-christmas-spectacular-columbia-mo', 'Doors open', 'An hour before the show.'),
             ('7 pm', 'merry-ol-missouri-a-family-christmas-spectacular-columbia-mo', 'Merry Ol&rsquo; Missouri: A Family Christmas Spectacular', 'About 80 minutes, no intermission.')],
      x=f'Down in Branson instead? <a href="#{cid("drive-through-christmas-lights-tour-at-big-cedar-lodge-ridgedale-mo")}" data-card="">Big Cedar Lodge&rsquo;s light tour</a> in Ridgedale is the drive we would pick for two, $35 a car.'),
]
TR_H = 'Christmas train rides in Missouri'
TR_P = 'THE POLAR EXPRESS leaves from Branson and from St. Louis Union Station, the Arkansas and Missouri Railroad runs a Holiday Express out of Monett, and Kansas City&rsquo;s Union Station has a small train inside Holiday Reflections.'
TRAINS = trains('Santa trains in Missouri', [TRAIN_ROWS['branson'], TRAIN_ROWS['stl'], TRAIN_ROWS['monett'], TRAIN_ROWS['kc']],
                'Two Polar Express rides, a Holiday Express in the southwest and a mini train in Kansas City.')
BREAK_H = 'Things to do in Missouri with kids December 26 to 30, 2026'
BREAK_P = 'Branson&rsquo;s light shows and Silver Dollar City keep going into the new year, and both Carthage displays stay lit to January 1.'
BREAK = [('Every night into January', [('an-old-time-christmas-at-silver-dollar-city-branson-mo', 'through January 2; park hours change by day.'),
                                       ('lights-of-joy-christmas-drive-thru-branson-mo', 'nightly 5 to 11 pm through January 3.'),
                                       ('the-way-of-salvation-christmas-light-display-in-carthage-mo', 'free, 6 to 10:30 pm through January 1.'),
                                       ('sparkle-in-the-park-at-central-park-in-carthage-mo', 'nightly from 5 pm through January 1.')]),
         ('Indoors', [('christmas-under-the-sea-at-aquarium-at-the-boardwalk-branson-mo', 'the aquarium&rsquo;s Christmas runs to January 3.')])]
CALM_P = 'None of the hosts here bill an event as sensory friendly. The drive-through lights in Branson and Carthage are seen from your own car, and the Lake of the Ozarks library story times are under an hour.'
CALM = [('From the car', [('the-way-of-salvation-christmas-light-display-in-carthage-mo', 'free, and the host calls it a drive-thru.'),
                          ('lights-of-joy-christmas-drive-thru-branson-mo', 'music through your own car speakers.')])] + auto_calm(E)[1:]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Missouri',
            lede='Some of Missouri&rsquo;s biggest Christmas traditions are run by churches, parks and volunteers, and several have gone on for decades.',
            steps=[('Since 1983', 'The Way of Salvation', 'The Congregation of the Mother of the Redeemer in Carthage has put up its drive-thru display since 1983; this is its 43rd year.'),
                   ('35 years', 'The Trail of Lights', 'The Shepherd of the Hills Homestead in Branson says its drive-through has run for more than 35 years.'),
                   ('Handmade', 'Sparkle in the Park', 'Carthage Water and Electric Plant crews build the light displays in Central Park by hand.'),
                   ('2026', 'This year', 'Silver Dollar City lists more than 6.5 million lights for An Old Time Christmas, with an eight-story animated tree on Town Square.')],
            today=[('An Old Time Christmas', 'Silver Dollar City, through January 2.'), ('The Way of Salvation', 'Carthage, free, through January 1.'),
                   ('Big Cedar Lodge light tour', 'Ridgedale, through December 30.'), ('Jolly Grove Christmas', 'Diamond, Fridays and Saturdays to December 19.'),
                   ('Merry Ol&rsquo; Missouri', 'Columbia, December 17 to 19.')],
            kid='In Diamond, near Joplin, families ride mining-style ore cars on a half-mile loop through the woods to see the lights.')
HIST_FAQ = [('When is An Old Time Christmas at Silver Dollar City in 2026?', 'From November 27, 2026 through January 2, 2027. Park hours change by day, so check the park calendar; one-day tickets start at $79 plus tax on its deal days.'),
            ('Is the Way of Salvation light display in Carthage free?', 'Yes. The City of Carthage lists it as free. It runs nightly from November 27, 2026 to January 1, 2027, 6 to 10:30 pm, and you drive through.'),
            ('Which areas does this guide cover?', 'Branson and Table Rock Lake, Joplin, Carthage and the southwest, Columbia, Jefferson City, St. Joseph, the Lake of the Ozarks and Cape Girardeau, plus the biggest events from our Kansas City suburbs guide. Kansas City, St. Louis and Springfield have their own guides.'),
            ('Is there a Christmas train in Missouri?', 'Yes: THE POLAR EXPRESS runs from the Branson Scenic Railway and from St. Louis Union Station, and the Arkansas and Missouri Railroad runs the Monett Holiday Express. Dates and prices are on each ride&rsquo;s page.')]
EXTRA_SQL = []
