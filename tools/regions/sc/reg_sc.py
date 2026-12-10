from ev_sc_all import pick
from reg_sc_base import SC, G, NAMES, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# The state guide: the Upstate (Greenville, Spartanburg, Anderson, Easley, Oconee County), York County and the Charlotte
# side (Rock Hill, Fort Mill, York, Lake Wylie, Indian Land), the Beaufort County coast (Hilton Head Island, Bluffton) and
# Aiken, none of them at the 15-event floor once the recheck and the past events were taken off (the Upstate 7, York
# County 6), plus the lead events of the three region guides (the same cards, the same checks) and the Magic of Lights at
# Hollywild, a new event page. Its title, H1 and weekend page count every guide in the state through the weekend pool.
E = pick('sc')
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the state's town pages outside the regions: Rock Hill 626 impressions,
# Greenville 602, Spartanburg 464 (33 clicks), Anderson 322, Westminster 134; /christmas-events/south-carolina 377 (15 clicks
# at 6.8). Statewide queries are Christmas trains ("polar express columbia sc", "christmas train ride south carolina"), which
# belong to the South Carolina train guide (6,197 impressions, 136 clicks). The parades people search here keep their own
# pages (guideSkip): the Rock Hill parade (2,033 impressions, 24 clicks at 6.6; past), Seneca (3,521, 113 clicks; past) and
# Easley (192, 2 clicks at 7.0; "easley christmas parade 2026" 162), as does every region guide's lead. The guide leads with
# the Magic of Lights at Hollywild (a new page, nothing of ours ranks for it); the weekend page with the Brattonsville
# Candlelight Tours.
NAV = dict(G=G, state='South Carolina',
           regions=[('lowcountry', NAMES['lowcountry'], 'Charleston, Mount Pleasant, North Charleston, Summerville, Goose Creek, Moncks Corner, Isle of Palms, Folly Beach and Edisto Beach', []),
                    ('grand-strand', NAMES['grand-strand'], 'Myrtle Beach, North Myrtle Beach, Little River, Conway and Murrells Inlet', []),
                    ('midlands', NAMES['midlands'], 'Columbia, West Columbia, Lexington and Sumter', [])],
           here=['Wellford', 'Spartanburg', 'Anderson', 'Easley', 'Rock Hill', 'Fort Mill', 'York', 'Lake Wylie', 'Hilton Head Island', 'Bluffton'],
           here_name='the Upstate, York County, Hilton Head and Bluffton',
           weekend='/south-carolina-events/best-christmas-activities/this-weekend',
           intro='Rally splits South Carolina into three region guides and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(SC, key='south-carolina', lat=33.85, lng=-80.9, path=STATE, name='South Carolina',
         short='South Carolina', say='South Carolina', around='across South Carolina', area='South Carolina', state=True, nav=NAV, **{'in': 'in South Carolina'},
         h1='Christmas Events in South Carolina for Kids, Families and Couples (2026)',
         seo_title='South Carolina Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across South Carolina: the Magic of Lights at Hollywild, the Brattonsville Candlelight Tours, Ice in the Park in Anderson and every region&rsquo;s biggest events.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our region guides have every event in '
                     + f'<a href="{G.format("lowcountry")}">Charleston and the Lowcountry</a>, <a href="{G.format("grand-strand")}">Myrtle Beach and the Grand Strand</a> '
                     + f'and <a href="{G.format("midlands")}">Columbia and the Midlands</a>.</p>'),
         towns=['Wellford', 'Spartanburg', 'Anderson', 'Easley', 'Salem', 'Rock Hill', 'McConnells', 'York', 'Fort Mill', 'Indian Land', 'Lake Wylie', 'Hilton Head Island', 'Bluffton',
                'Charleston', 'Mount Pleasant', 'Murrells Inlet', 'Little River', 'Columbia', 'Sumter'],
         picks=['magic-of-lights-at-hollywild-animal-preserve-wellford-sc', 'christmas-candlelight-tours-at-historic-brattonsville-mcconnells-sc', 'ice-in-the-park-anderson-sc',
                'lake-wylie-holiday-boat-parade-sc', 'indian-land-christmas-parade-and-tree-lighting-at-crossridge-center-sc', 'holiday-lights-and-tree-at-shelter-cove-towne-centre-hilton-head-island-sc',
                'holiday-festival-of-lights-charleston-sc', 'christmas-at-boone-hall-plantation-mount-pleasant-sc', 'nights-of-a-thousand-candles-at-brookgreen-gardens-murrells-inlet-sc',
                'the-great-christmas-light-show-little-river-sc', 'fireflies-holiday-lights-columbia-sc', 'swan-lake-fantasy-of-lights-sumter-sc'],
         nb=[(G.format(k), n) for k, n in NAMES.items()],
         faq_events=['magic-of-lights-at-hollywild-animal-preserve-wellford-sc', 'christmas-candlelight-tours-at-historic-brattonsville-mcconnells-sc', 'ice-in-the-park-anderson-sc',
                     'lake-wylie-holiday-boat-parade-sc', 'free-santa-night-in-the-park-anderson-sc', 'pictures-with-santa-bluffton-sc'])

LEDE = ('Away from the coast, a South Carolina Christmas is small downtowns and big light shows. Near Spartanburg, Hollywild Animal Preserve runs the Magic of Lights every night to January 2, with deer and zebra at the car window and Santa&rsquo;s Village at the end; Anderson skates at Ice in the Park on Carolina Wren Park, and Easley&rsquo;s City Green has Santa on Friday and Saturday nights. '
        'On the Charlotte side, Saturday, December 12 brings the Indian Land parade at 4 pm and the Lake Wylie boat parade at 6:30, and Historic Brattonsville holds its Christmas Candlelight Tours that weekend. On the southern coast, Shelter Cove on Hilton Head Island keeps its lights on into January. '
        'The biggest events from our Charleston, Myrtle Beach and Columbia guides are here too. Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'An evening at the <a href="/christmas-events/magic-of-lights-at-hollywild-animal-preserve-wellford-sc">Magic of Lights at Hollywild</a>, feeding the deer from the car and roasting marshmallows in Santa&rsquo;s Village.'),
       ('With the grandparents and cousins', 'A skate at <a href="/christmas-events/ice-in-the-park-anderson-sc">Ice in the Park</a> in Anderson, $5 with skates and free for anyone 5 and under.'),
       ('Just the two of us', 'A timed <a href="/christmas-events/christmas-candlelight-tours-at-historic-brattonsville-mcconnells-sc">Christmas Candlelight Tour</a> at Historic Brattonsville, with a brass band and hand-dipped candles.')]
HOW_H = 'How we&rsquo;d plan a South Carolina Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. The Upstate (Greenville, Spartanburg, Anderson) and York County (Rock Hill, Fort Mill) are about an hour and a half apart along I-85, and Hilton Head and Bluffton are at the other end of the state, so we would keep each day in one corner.',
       '<strong>Open any card</strong> for its hours, cost, ages, a map and our parent note. We call an event free only when its host does.',
       '<strong>Use the region guides.</strong> Charleston, Myrtle Beach and Columbia have guides of their own with every event there; this page carries the biggest of them.']
BIG_P = 'Twelve to build a South Carolina December around, from the Upstate to Hilton Head, with the headline events of every region. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in the Upstate, York County, Hilton Head and Bluffton, and the biggest events of our region guides'
DAYS_H = 'Our perfect Christmas day in South Carolina, three ways'
DAYS_P = 'Santa and the lights near Spartanburg with our kids, a lake parade with the whole family, and a candlelit plantation for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa in the park, then the lights', lede='Saturday, December 12, Anderson and Wellford.',
      stops=[('4 pm', 'free-santa-night-in-the-park-anderson-sc', 'Free Santa Night in the Park', 'Free photos with Santa on your own phone; the Grinch and Buddy the Elf are there until 5:30.'),
             ('After dark', 'magic-of-lights-at-hollywild-animal-preserve-wellford-sc', 'Magic of Lights at Hollywild', 'Open to 10 pm that night; the drive-through is $10 a person and Santa&rsquo;s Village $5.')],
      x=f'Closer to Easley? <a href="#{cid("pictures-with-santa-on-the-easley-city-green-sc")}" data-card="">Santa on the City Green</a> is back on December 18 and 19, 6 to 8 pm.'),
 dict(k='family', who='With the whole family', ti='A parade, then boats on the lake', lede='Saturday, December 12, Indian Land and Lake Wylie.',
      stops=[('4 pm', 'indian-land-christmas-parade-and-tree-lighting-at-crossridge-center-sc', 'Indian Land Christmas Parade', 'At the CrossRidge Center, with the tree lighting at 5:30; the Christmas Village opens at 10 am.'),
             ('6:30 pm', 'lake-wylie-holiday-boat-parade-sc', 'Lake Wylie Holiday Boat Parade', 'About 30 minutes of lighted boats from Papa Doc&rsquo;s Shore Club around the Buster Boyd Bridge.')],
      x=f'In Fort Mill that morning? The <a href="#{cid("fort-mill-cookie-crawl-sc")}" data-card="">Fort Mill Cookie Crawl</a> runs 10 am to 2 pm for registered families.'),
 dict(k='couple', who='Just the two of us', ti='Candlelight at Brattonsville', lede='Sunday, December 13, McConnells. We&rsquo;d book the sitter early.',
      stops=[('3 pm', 'christmas-candlelight-tours-at-historic-brattonsville-mcconnells-sc', 'Christmas Candlelight Tours', 'Timed tickets, $15; check in 30 minutes early and allow for the road detour.')],
      x=f'On the coast instead? <a href="#{cid("christmas-at-boone-hall-plantation-mount-pleasant-sc")}" data-card="">Christmas at Boone Hall</a> in Mount Pleasant is open daily except Christmas Day.'),
]
TR_H = 'Christmas train rides in South Carolina'
TR_P = 'South Carolina&rsquo;s Santa trains run from the South Carolina Railroad Museum in Winnsboro, by day and by twilight, and at North Myrtle Beach&rsquo;s Santa&rsquo;s Village. Each ride&rsquo;s page on our train guide has its dates and seats.'
TRAINS = trains('Santa trains across South Carolina', ['npe', 'twi', 'nmb'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in South Carolina with kids December 26 to 30, 2026'
BREAK_P = 'Ice in the Park in Anderson opens at 1 pm on weekdays after December 21, the Magic of Lights runs to January 2, and the Shelter Cove lights on Hilton Head stay up to January 7.'
BREAK = auto_break(E)
CALM_P = 'For a calmer visit, the Magic of Lights is seen from the car until you choose to stop at the village, and the library Santa hours in Lake Wylie are small and short.'
CALM = auto_calm(E) or [('Small and short', [('visit-from-santa-at-lake-wylie-library-sc', 'a library storytime with Santa, two hours, registration required.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in South Carolina',
            lede='South Carolina&rsquo;s Christmas runs from historic sites and small downtowns in the Upstate to lighted beaches and harbors on the coast.',
            steps=[('McConnells', 'Historic Brattonsville', 'Candlelight tours through eighty years of the Brattonsville community&rsquo;s history, with Father Christmas and a brass band.'),
                   ('Wellford', 'The Magic of Lights', 'Hollywild Animal Preserve&rsquo;s drive-through lights, Deer Forest and Santa&rsquo;s Village.'),
                   ('Anderson', 'Ice in the Park', 'A downtown rink on Carolina Wren Park, with more than 100,000 lights along Main Street.'),
                   ('2026', 'This year', 'The Indian Land Christmas Parade moves to the new CrossRidge Center, with a 50 foot tree.')],
            today=[('Magic of Lights at Hollywild', 'Nightly to January 2, from 5:30 pm.'), ('Christmas Candlelight Tours', 'December 12 and 13, 3 to 9 pm.'),
                   ('Lake Wylie Holiday Boat Parade', 'Saturday, December 12, 6:30 pm.'), ('Ice in the Park', 'To January 3; closed Christmas Eve, Christmas Day and New Year&rsquo;s Day.'),
                   ('Shelter Cove holiday lights', 'Daily to January 7, Hilton Head Island.')],
            kid='At Hollywild, look for the baby kangaroos in Santa&rsquo;s Village.')
HIST_FAQ = [('When is the Magic of Lights at Hollywild in 2026?', 'Nightly from November 20, 2026 to January 2, 2027, from 5:30 pm, to 9 pm most nights and 10 pm on December 11, 12 and 18 to 23. The drive-through is $10 a person, the Deer Forest $10 a vehicle and Santa&rsquo;s Village $5 a person.'),
            ('When are the Christmas Candlelight Tours at Historic Brattonsville?', 'Saturday, December 12 and Sunday, December 13, 2026, 3 to 9 pm, with a members-only night on Friday, December 11. Timed tickets are $15 for adults, seniors and youth 4 to 17.'),
            ('Which areas does this guide cover?', 'Greenville, Spartanburg, Anderson, Easley and Oconee County in the Upstate; Rock Hill, Fort Mill, York, Lake Wylie and Indian Land; Hilton Head Island, Bluffton and Aiken; plus the biggest events from our Charleston, Myrtle Beach and Columbia guides.'),
            ('Is there a Christmas train in South Carolina?', 'Yes. The South Carolina Railroad Museum in Winnsboro runs Santa&rsquo;s North Pole Express and Santa&rsquo;s Twilight Express, and North Myrtle Beach runs a small Santa Express at its Santa&rsquo;s Village. Our South Carolina train guide has every ride.')]
EXTRA_SQL = []
