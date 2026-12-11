from ev_ar_all import pick
from reg_ar_base import AR, G, STATE, CITY, REGIONS, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_calm
# The state guide: Fort Smith and Van Buren, Hot Springs, Jonesboro and Paragould, Searcy, Marion and West Memphis (its own
# cards), plus the lead events of the Little Rock and Northwest Arkansas guides (their own event pages, read again on Dec 10).
# Its title, H1 and weekend page count every Arkansas guide through `pool` (wk-cities/arkansas-ar.js).
E = pick('ar'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the town pages this guide takes in are the most searched in Arkansas: Hot Springs
# (1,382 impressions, 43 clicks), Fort Smith (855, 27), Jonesboro (185), Searcy, Marion and West Memphis; /christmas-events/arkansas
# had 159 (8 clicks). Statewide searches are mostly Christmas trains ("van buren christmas train" 347 at 4.2 with 41 clicks,
# "christmas train arkansas" 138), which belong to the train guide and the ride pages. The Hot Springs parade, the Jonesboro
# parade and Lil Bit of Christmas are over. Garvan Woodland Gardens' Holiday Lights (585 on its event page, 17 clicks at 8.6) is
# the biggest event still ahead that no other guide leads with, so the guide leads with it; Little Rock leads with GloWild and
# Northwest Arkansas with the Lights of the Ozarks (guideSkip). The weekend page leads with the Van Buren Christmas Parade
# ("van buren christmas parade 2026" 106, December 12).
NAV = dict(G=G, state='Arkansas',
           regions=[('little-rock', 'Little Rock', 'Little Rock, North Little Rock, Sherwood, Jacksonville, Maumelle, Benton, Bryant and Conway', []),
                    ('northwest-arkansas', 'Fayetteville and Northwest Arkansas', 'Fayetteville, Springdale, Rogers and Bentonville', [])],
           here=['Fort Smith', 'Van Buren', 'Hot Springs', 'Jonesboro', 'Searcy', 'Judsonia', 'Marion', 'West Memphis'],
           here_name='Fort Smith, Hot Springs, Jonesboro and the rest of the state',
           weekend='/arkansas-events/best-christmas-activities/this-weekend',
           intro='Rally splits Arkansas into the Little Rock city guide, the Fayetteville and Northwest Arkansas guide, and this page for everywhere else. Pick your part of the state: each guide has every event we checked there.',
           foot='')
GUIDES = [(k, n) for k, n in CITY] + [(k, n) for k, n in REGIONS]
R = dict(AR, key='arkansas', lat=35.0, lng=-92.4, path=STATE, name='Arkansas',
         short='Arkansas', say='Arkansas', around='across Arkansas', area='Arkansas', state=True, nav=NAV, **{'in': 'in Arkansas'},
         h1='Christmas Events in Arkansas for Kids, Families and Couples (2026): Fort Smith, Hot Springs, Jonesboro and Every Region',
         seo_title='Arkansas Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Arkansas: Garvan Gardens Holiday Lights, the Van Buren parade, Christmas at the Park in Jonesboro and every region.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in '
                     + f'<a href="{G.format(GUIDES[0][0])}">{GUIDES[0][1]}</a> and <a href="{G.format(GUIDES[1][0])}">{GUIDES[1][1]}</a>.</p>'),
         towns=['Fort Smith', 'Van Buren', 'Hot Springs', 'Jonesboro', 'Searcy', 'Judsonia', 'Marion', 'West Memphis', 'Little Rock', 'Fayetteville', 'Bentonville'],
         picks=['holiday-lights-hot-springs-ar', 'van-buren-christmas-parade-ar', 'christmas-at-the-park-jonesboro-ar',
                'van-burens-christmas-at-the-parks-ar', 'holiday-express-train-at-creekmore-park-fort-smith-ar', 'light-the-night-drive-through-light-show-marion-ar',
                'glowild-little-rock-ar', 'the-nutcracker-spectacular-little-rock-ar', 'lights-of-the-ozarks-fayetteville-ar',
                'scrooge-the-musical-jonesboro-ar', 'west-memphis-christmas-parade-ar', 'zing-in-the-new-year-at-the-amazeum-bentonville-ar'],
         nb=[(G.format(k), n) for k, n in GUIDES] + [('/oklahoma-events/tulsa/best-christmas-activities', 'Tulsa'), ('/tennessee-events/memphis/best-christmas-activities', 'Memphis, Tennessee')],
         faq_events=['holiday-lights-hot-springs-ar', 'van-buren-christmas-parade-ar', 'christmas-at-the-park-jonesboro-ar',
                     'van-burens-christmas-at-the-parks-ar', 'holiday-express-train-at-creekmore-park-fort-smith-ar', 'light-the-night-drive-through-light-show-marion-ar'])

LEDE = ('Outside Little Rock and the I-49 corridor, Arkansas Christmas happens in parks and on old main streets. Garvan Woodland Gardens in Hot Springs opens only after dark until New Year&rsquo;s Eve, Jonesboro drives (or walks) a half mile of lights at Christmas at the Park, and Marion has a 300-foot drive-through tunnel. '
        'Van Buren turns Main Street into Whoville and parades down it on December 12, across the river Fort Smith&rsquo;s parks department runs a little train around Creekmore Park, and West Memphis parades in the morning before Santa flies in to the airport. '
        'This page also carries the headline nights from our Little Rock and Northwest Arkansas guides, and every event here was checked with its host.')
WHO = [('With our kids', 'An evening ride on the <a href="/christmas-events/holiday-express-train-at-creekmore-park-fort-smith-ar">Holiday Express at Creekmore Park</a> in Fort Smith, Monday to Saturday from 5:30.'),
       ('With the grandparents and cousins', 'A night at <a href="/christmas-events/christmas-at-the-park-jonesboro-ar">Christmas at the Park</a> in Jonesboro, on one of its Santa&rsquo;s Village nights.'),
       ('Just the two of us', 'A timed entry at <a href="/christmas-events/holiday-lights-hot-springs-ar">Garvan Woodland Gardens&rsquo; Holiday Lights</a>, then dinner on Central Avenue in Hot Springs.')]
HOW_H = 'How we&rsquo;d plan an Arkansas Christmas with this guide'
HOW = ['<strong><a href="#find">Find your corner of the state</a></strong>. Fort Smith and Van Buren sit on the Oklahoma line, Hot Springs is an hour southwest of Little Rock, and Jonesboro, Marion and West Memphis are in the Delta toward Memphis; the Weekend filter keeps Saturday and Sunday.',
       '<strong>Open a card</strong> for its hours, prices, ages and map, our note for parents and a calendar link.',
       '<strong>Use the Little Rock and Northwest Arkansas guides for those cities.</strong> Each has every event we checked there; this page covers the rest of Arkansas plus their biggest nights.']
BIG_P = 'The twelve we would plan an Arkansas December around, from the Garvan gardens to the Delta. The hosts set the dates; open any card for prices and our note.'
FOUND_WHERE = 'in Fort Smith, Van Buren, Hot Springs, Jonesboro, Searcy, Marion and West Memphis, and the biggest events of our Little Rock and Northwest Arkansas guides'
DAYS_H = 'Our perfect Christmas day in Arkansas, three ways'
DAYS_P = 'A Van Buren Saturday with our kids, a Jonesboro night with the whole family, and the Garvan gardens for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Whoville on Main Street, a park train and a parade', lede='Saturday, December 12, Van Buren and Fort Smith.',
      stops=[('10 am', 'holiday-in-whoville-van-buren-ar', 'Holiday in Whoville', 'Main Street in Van Buren, 10 am to 3 pm.'),
             ('5:30 pm', 'holiday-express-train-at-creekmore-park-fort-smith-ar', 'Holiday Express at Creekmore Park', 'A short train loop past the park&rsquo;s lights in Fort Smith.'),
             ('6 pm', 'van-buren-christmas-parade-ar', 'Van Buren Christmas Parade', 'Back on Main Street; the street is closed to cars.')],
      x=f'In the Delta that day? The <a href="#{cid("west-memphis-christmas-parade-ar")}" data-card="">West Memphis parade</a> is at 10:30 am, and Santa flies in to the airport at 1.'),
 dict(k='family', who='With the whole family', ti='A symphony matinee, then a half mile of lights', lede='Sunday, December 13, Jonesboro.',
      stops=[('3 pm', 'delta-symphony-orchestra-jonesboros-sounds-of-christmas-ar', 'Jonesboro&rsquo;s Sounds of Christmas', 'The Delta Symphony at the Fowler Center, Arkansas State.'),
             ('5:30 pm', 'christmas-at-the-park-jonesboro-ar', 'Christmas at the Park', 'Joe Mack Campbell Park; check which nights have Santa&rsquo;s Village.')],
      x=f'Near Marion instead? <a href="#{cid("light-the-night-drive-through-light-show-marion-ar")}" data-card="">Light the Night</a> is a 300-foot drive-through, every day to December 25.'),
 dict(k='couple', who='Just the two of us', ti='The gardens after dark', lede='Friday, December 18, Hot Springs.',
      stops=[('6 pm', 'holiday-lights-hot-springs-ar', 'Holiday Lights at Garvan Woodland Gardens', 'Timed entry; last admission 9 pm, with hot chocolate on the paths.')],
      x=f'Rather a show? <a href="#{cid("scrooge-the-musical-jonesboro-ar")}" data-card="">Scrooge the Musical</a> opens at The Forum in Jonesboro that night at 7.'),
]
TR_H = 'Christmas train rides in Arkansas'
TR_P = 'The Arkansas and Missouri Railroad runs its Holiday Express from Springdale through December 19 (its Van Buren week was early December), the Eureka Springs and North Arkansas Railway has one Christmas Express afternoon, and Fort Smith Parks runs a small train around Creekmore Park.'
TRAINS = trains('Santa trains in Arkansas', [TRAIN_ROWS['springdale'], TRAIN_ROWS['eureka']], 'A pajama train from Springdale and one Christmas afternoon in Eureka Springs.')
BREAK_H = 'Things to do in Arkansas with kids December 26 to 30, 2026'
BREAK_P = 'After Christmas the Garvan gardens stay lit to December 31, Van Buren&rsquo;s parks to January 1, and the Creekmore Park train makes one last run on December 26.'
BREAK = [('Lights and a train after Christmas', [('holiday-lights-hot-springs-ar', 'nightly to December 31, closed Christmas Day.'),
                                              ('van-burens-christmas-at-the-parks-ar', 'Freedom Park and Peer Park to January 1.'),
                                              ('holiday-express-train-at-creekmore-park-fort-smith-ar', 'December 26 is the last night.'),
                                              ('lights-of-the-ozarks-fayetteville-ar', 'on the Fayetteville Square to January 1.')])]
CALM_P = 'Fort Smith&rsquo;s Central Mall sets aside an hour for a sensory-friendly Santa, the Garland County Library&rsquo;s preschool storytimes are short and small, and two of the light shows are seen from your own car.'
CALM = [('Sensory friendly', [('santa-cares-sensory-friendly-santa-visit-fort-smith-ar', 'the mall plans it for guests of all ages and abilities.')]),
        ('From the car', [('light-the-night-drive-through-light-show-marion-ar', 'a drive-through tunnel of lights.'),
                          ('christmas-spectacular-light-show-at-rock-creek-little-rock-ar', 'drive-through, with the Christmas story along the way.')]),
        ('Small and short', [('preschool-storytime-reindeer-hot-springs-ar', 'an hour of stories and a craft for ages 0 to 5.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Arkansas',
            lede='Outside the two big metros, Arkansas Christmas is run by parks departments, gardens, merchants and chambers, and some of it goes back generations.',
            steps=[('Van Buren', 'Christmas at the Parks', 'The display carries on Richard Hodo&rsquo;s Christmas lights, which he donated to the city.'),
                   ('West Memphis', 'The Christmas Parade', 'The chamber&rsquo;s 2026 parade along Broadway is its 74th.'),
                   ('Hot Springs', 'Holiday Lights', 'Garvan Woodland Gardens opens only at night from late November to New Year&rsquo;s Eve.'),
                   ('2026', 'This year', 'Van Buren&rsquo;s merchants theme the parade and Main Street around Whoville.')],
            today=[('Holiday Lights at Garvan Woodland Gardens', 'Nightly to December 31.'), ('Christmas at the Park', 'Jonesboro, nightly to December 24.'),
                   ('Van Buren Christmas Parade', 'December 12, 6 pm.'), ('Light the Night', 'Marion, to December 25.'),
                   ('Holiday Express at Creekmore Park', 'Fort Smith, Monday to Saturday to December 26.')],
            kid='At Garvan Woodland Gardens the paths go through a real forest, so the lights hang in trees that are taller than a house.')
HIST_FAQ = [('When are the Garvan Woodland Gardens Holiday Lights in 2026?', 'Nightly from November 21 to December 31, 2026, 5 to 9:30 pm (last admission 9 pm), closed Thanksgiving and Christmas Day. Tickets are for a set date and entry time, at 550 Arkridge Road in Hot Springs.'),
            ('When is the Van Buren Christmas Parade?', 'Saturday, December 12, 2026, at 6 pm on historic Main Street. Holiday in Whoville fills Main Street the same day from 10 am to 3 pm.'),
            ('Which areas does this guide cover?', 'Fort Smith and Van Buren, Hot Springs, Jonesboro and Paragould, Searcy, Marion and West Memphis, plus the biggest events from our Little Rock and Northwest Arkansas guides. Those two have every event we checked in their areas.'),
            ('Is there a Christmas train in Arkansas?', 'Yes: the Arkansas and Missouri Railroad&rsquo;s Holiday Express runs from Springdale through December 19, and Fort Smith Parks runs a small train around Creekmore Park to December 26. Our Arkansas train guide has the dates.')]
EXTRA_SQL = []
