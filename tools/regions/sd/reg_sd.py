from ev_sd_all import A
from reg_sd_base import SD, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break
# One state guide takes every South Dakota town page (no cluster has a guide of its own: Sioux Falls has 13 cards after the
# recheck, the Black Hills 7). Its weekend page is a plain one (no other South Dakota guide to pool).
E = A
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): statewide searches are Christmas trains (the South Dakota train guide, 2,316
# impressions, 51 clicks). Town pages: Rapid City 571 (14 clicks), Sioux Falls 456 (17), Pierre 112, Aberdeen 38;
# /christmas-events/south-dakota 70. Event pages: the Sioux Falls Parade of Lights (5,093, past), the Rapid City parade
# (1,132, past), the Empire Mall Santa Photo Experience (677, 130 clicks at 4.5) and the 1880 Train Holiday Express (554, 9 clicks
# at 7.1), Christmas Trains at the Dell Rapids Museum (110, 10 clicks at 6.9) and Homes That Shine (36, 8 at 5.1) keep their
# own pages (guideSkip). Winter Wonderland at the Falls (573, 4 clicks at 9.0) may be led: the guide leads with it, the weekend
# page with Storybook Island's Christmas Nights of Lights in Rapid City.
R = dict(SD, key='south-dakota', lat=44.3, lng=-100.0, path=STATE, name='South Dakota',
         short='South Dakota', say='South Dakota', around='across South Dakota', area='South Dakota', state=True, nav=None, **{'in': 'in South Dakota'},
         h1='Christmas Events in South Dakota for Kids, Families and Couples (2026): Sioux Falls, Rapid City and the Black Hills',
         seo_title='South Dakota Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across South Dakota: Winter Wonderland at the Falls in Sioux Falls, Storybook Island in Rapid City and the Black Hills, each checked.',
         state_line=('<p class="rb-q">Looking for a Santa train? Our <a href="/blog/christmas-train-ride-south-dakota">South Dakota Christmas train rides</a> guide has the 1880 Train&rsquo;s Holiday Express and every other ride near the state.</p>'),
         towns=['Sioux Falls', 'Dell Rapids', 'Rapid City', 'Box Elder', 'Hill City', 'Deadwood', 'Brookings', 'Mitchell'],
         picks=['winter-wonderland-at-the-falls-sioux-falls-sd', 'storybook-islands-christmas-nights-of-lights-rapid-city-sd', '1880-train-holiday-express-hill-city-sd',
                'elf-the-musical-sioux-falls-sd', 'christmas-with-the-symphony-tis-the-season-sioux-falls-sd', 'a-christmas-story-the-musical-sioux-falls-sd',
                'candlelight-christmas-tours-of-the-historic-adams-house-deadwood-sd', 'parade-of-trees-box-elder-sd', 'christmas-at-watiki-rapid-city-sd',
                'pancakes-with-santa-mitchell-sd', 'santa-visits-the-museum-brookings-sd', 'mannheim-steamroller-christmas-sioux-falls-sd'],
         nb=[('/minnesota-events/best-christmas-activities', 'Minnesota'), ('/nebraska-events/omaha/best-christmas-activities', 'Omaha'), ('/iowa-events/des-moines/best-christmas-activities', 'Des Moines')],
         faq_events=['winter-wonderland-at-the-falls-sioux-falls-sd', 'storybook-islands-christmas-nights-of-lights-rapid-city-sd', '1880-train-holiday-express-hill-city-sd',
                     'cookies-with-santa-sioux-falls-sd', 'pancakes-with-santa-mitchell-sd', 'candlelight-christmas-tours-of-the-historic-adams-house-deadwood-sd'])

LEDE = ('South Dakota&rsquo;s Christmas sits at its two ends. In Sioux Falls, Falls Park lights up for Winter Wonderland every night to January 3 with no charge, and the Washington Pavilion carries the shows: Elf this weekend, the symphony&rsquo;s &rsquo;Tis the Season on December 12 and 13, and A Christmas Story a week later. '
        'Out west, Storybook Island in Rapid City opens its Nights of Lights on select evenings, the 1880 Train runs its Holiday Express from Hill City to the North Pole, and the Adams House in Deadwood gives candlelight tours. '
        'Brookings and Mitchell each have a Santa morning too. Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'A free evening walk through <a href="/christmas-events/winter-wonderland-at-the-falls-sioux-falls-sd">Winter Wonderland at the Falls</a>, then skating at Jacobson Plaza.'),
       ('With the grandparents and cousins', 'The <a href="/christmas-events/1880-train-holiday-express-hill-city-sd">1880 Train Holiday Express</a>, with Santa and Mrs. Claus on the way back.'),
       ('Just the two of us', '<a href="/christmas-events/christmas-with-the-symphony-tis-the-season-sioux-falls-sd">Christmas with the Symphony</a> on a Saturday night at the Pavilion.')]
HOW_H = 'How we&rsquo;d plan a South Dakota Christmas with this guide'
HOW = ['<strong><a href="#find">Pick your end of the state</a></strong>. Sioux Falls, Dell Rapids and Brookings are a short drive apart in the east; Rapid City, Hill City and Deadwood sit together in the Black Hills, about five and a half hours west on I-90.',
       '<strong>Open a card</strong> for its hours, prices, ages, a map and our note. Free means the organizer says free.',
       '<strong>Book the train and the shows first.</strong> The Holiday Express runs set departures, and the Pavilion shows have fixed seats; the lights in Falls Park need no ticket at all.']
BIG_P = 'Twelve to build a South Dakota December around, from the lit falls in Sioux Falls to a Santa train in the Black Hills. Each date comes from its organizer; open a card for prices and our note.'
FOUND_WHERE = 'in Sioux Falls, Dell Rapids, Brookings, Mitchell, Rapid City, Box Elder, Hill City and Deadwood'
DAYS_H = 'Our perfect Christmas day in South Dakota, three ways'
DAYS_P = 'A Sioux Falls Saturday with our kids, a Black Hills day with the whole family, and a symphony night for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Cookies with Santa, then the falls', lede='Saturday, December 12, Sioux Falls.',
      stops=[('11 am', 'cookies-with-santa-sioux-falls-sd', 'Cookies with Santa', 'Free in Center Court at The Empire Mall until 1 pm, with crafts and games.'),
             ('5 pm', 'winter-wonderland-at-the-falls-sioux-falls-sd', 'Winter Wonderland at the Falls', 'The lights come on at 5; walk the park, then skate at Jacobson Plaza.')],
      x=f'Rather a show? <a href="#{cid("elf-the-musical-sioux-falls-sd")}" data-card="">Elf: The Musical</a> has a 2 pm matinee at the Washington Pavilion the same day.'),
 dict(k='family', who='With the whole family', ti='A Santa train and a park of lights', lede='Saturday, December 19, Hill City and Rapid City.',
      stops=[('Midday', '1880-train-holiday-express-hill-city-sd', '1880 Train Holiday Express', 'An hour to the North Pole and back; check which departures run that day.'),
             ('5:30 pm', 'storybook-islands-christmas-nights-of-lights-rapid-city-sd', 'Storybook Island Nights of Lights', 'Eight acres of lights in Rapid City, $5 a person, 1 and under free.')],
      x=f'Older kids along? The <a href="#{cid("candlelight-christmas-tours-of-the-historic-adams-house-deadwood-sd")}" data-card="">Adams House candlelight tours</a> in Deadwood run the same weekend.'),
 dict(k='couple', who='Just the two of us', ti='The symphony, then the lights', lede='Saturday, December 12, Sioux Falls. We&rsquo;d book the sitter early.',
      stops=[('7:30 pm', 'christmas-with-the-symphony-tis-the-season-sioux-falls-sd', 'Christmas with the Symphony', 'The South Dakota Symphony in Sommervold Hall at the Washington Pavilion.'),
             ('After', 'winter-wonderland-at-the-falls-sioux-falls-sd', 'Winter Wonderland at the Falls', 'Falls Park is a few minutes north and stays lit until midnight.')],
      x=f'The week after Christmas? <a href="#{cid("mannheim-steamroller-christmas-sioux-falls-sd")}" data-card="">Mannheim Steamroller</a> plays the Pavilion on December 29.'),
]
TR_H = 'Christmas train rides in South Dakota'
TR_P = 'South Dakota&rsquo;s Santa train is the 1880 Train&rsquo;s Holiday Express from Hill City in the Black Hills, and the Dell Rapids Museum keeps a free miniature train display near Sioux Falls.'
TRAINS = trains('Santa trains in South Dakota', 'The ride pages have the dates, prices and seats.')
BREAK_H = 'Things to do in South Dakota with kids December 26 to 30, 2026'
BREAK_P = 'Winter Wonderland stays lit in Falls Park to January 3, the 1880 Train runs into January, the Dell Rapids trains reopen December 26 and 27, and Mannheim Steamroller plays Sioux Falls on December 29.'
BREAK = auto_break(E)
CALM_P = 'For a calmer outing, Santa&rsquo;s evening at the Children&rsquo;s Museum of South Dakota in Brookings is short and free, and the Old Courthouse Museum story time runs in half-hour turns.'
CALM = [('Small and short', [('santa-visits-the-museum-brookings-sd', 'an hour and a half with Santa, at no cost.'),
                             ('storytime-with-santa-and-mrs-claus-sioux-falls-sd', 'stories every half hour, 1 to 3 pm.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in South Dakota',
            lede='South Dakota keeps two Christmases: the falls of the Big Sioux in Sioux Falls, lit every winter, and the Black Hills, where an old steam railroad runs to the North Pole.',
            steps=[('23 years', 'Winter Wonderland', 'What began as a few strands of lights and a single reindeer in Falls Park now runs more than 29 miles of lights.'),
                   ('The Black Hills', 'The 1880 Train', 'The Black Hills Central Railroad runs its Holiday Express out of Hill City every December.'),
                   ('Rapid City', 'Storybook Island', 'The children&rsquo;s theme park turns into Christmas Nights of Lights on select evenings.'),
                   ('2026', 'This year', 'Sioux Falls moves its big holiday tree to Jacobson Plaza and extends the lights to Levitt at the Falls.')],
            today=[('Winter Wonderland at the Falls', 'Sioux Falls, nightly to January 3, free.'), ('Storybook Island Nights of Lights', 'Rapid City, select nights to December 20.'),
                   ('1880 Train Holiday Express', 'Hill City, select dates to January 2.'), ('Elf: The Musical', 'Sioux Falls, to December 13.'),
                   ('A Christmas Story, The Musical', 'Sioux Falls, December 18 to 20.')],
            kid='At Falls Park, find the big holiday tree on Jacobson Plaza, then listen for the falls under the lights.')
HIST_FAQ = [('When is Winter Wonderland at the Falls in 2026?', 'Every evening from 5 pm to midnight through Sunday, January 3, 2027, in Falls Park, Sioux Falls. There is no cost to visit.'),
            ('When does the 1880 Train Holiday Express run?', 'On select dates from November 25, 2026 to January 2, 2027, from the Hill City depot, with departures at 11 am, 12:45, 2:30 and 4:15 pm (not every time runs every day). Adults are $50, children 2 to 12 are $33, and ages 1 and under ride free.'),
            ('Which areas does this guide cover?', 'All of South Dakota: Sioux Falls, Dell Rapids, Brookings and Mitchell in the east, and Rapid City, Box Elder, Hill City and Deadwood in the Black Hills.'),
            ('Is there a Christmas train in South Dakota?', 'Yes. The 1880 Train runs the Holiday Express from Hill City, and our South Dakota train guide lists every ride in and near the state.')]
EXTRA_SQL = []
