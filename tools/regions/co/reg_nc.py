from ev_co_all import pick
from reg_co_base import CO, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('nc'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): Northern Colorado is searched by town and by its parades: the Fort Collins
# town page (1,042 impressions, 47 clicks), Greeley (634), Loveland (592), "estes park parade of lights" and "catch the
# glow" (~600, past), "loveland festival of lights" (~140, past) and "windsor tree lighting" (~280, past). Pages of ours
# that already win with clicks keep their queries: Santa's Workshop in Old Town Square (5.6, 31 clicks), Santa's arrival,
# the Old Town Square rink (5.5, 10 clicks), TUBA Christmas (4.1) and the Snowman Scavenger Hunt (1.3 on its query), so the
# guide leaves them out of its description (guideSkip). "Fort Collins" leads the title; the guide leads with Garden of
# Lights at The Gardens on Spring Creek (its page sits at 10.2), the weekend page with Loveland's Christmas Walk in the
# Woods (it opens December 12).
R = dict(CO, key='northern-colorado', lat=40.45, lng=-105.0, path=G.format('northern-colorado'), name='Fort Collins and Northern Colorado',
         short='Fort Collins', say='Fort Collins and Northern Colorado', **{'in': 'in Fort Collins and Northern Colorado'},
         h1='Christmas Events in Fort Collins and Northern Colorado for Kids, Families and Couples (2026)',
         seo_title='Fort Collins and Northern Colorado Christmas Events 2026',
         seo_desc='Christmas events in Fort Collins, Loveland, Greeley and Estes Park: Garden of Lights, the Christmas Walk in the Woods and Bond Park&rsquo;s lit wildlife, each checked.',
         towns=['Fort Collins', 'Loveland', 'Greeley', 'Estes Park', 'Windsor', 'Johnstown', 'Milliken', 'Severance', 'Wellington', 'Bellvue'],
         picks=['garden-of-lights-fort-collins-co', 'christmas-walk-in-the-woods-loveland-co', 'noco-winter-wonderland-fort-collins-co',
                'estes-park-winter-lights-and-illuminated-wildlife-in-bond-park-co', 'all-is-bright-tour-at-centerra-loveland-co',
                '12-days-of-christmas-display-at-dwayne-webster-veterans-park-loveland-co', 'homesteaders-holiday-at-centennial-village-museum-greeley-co',
                'boulder-ballets-the-nutcracker-suite-at-the-stanley-hotel-estes-park-co', 'free-downtown-fort-collins-winter-lights-scavenger-hunt-co',
                'irving-berlins-holiday-inn-johnstown-co', 'visit-santas-reindeer-at-bath-garden-center-fort-collins-co', 'the-larimer-chorales-dickens-carolers-greeley-co'],
         nb=nb('northern-colorado'),
         faq_events=['garden-of-lights-fort-collins-co', 'christmas-walk-in-the-woods-loveland-co', 'noco-winter-wonderland-fort-collins-co',
                     'estes-park-winter-lights-and-illuminated-wildlife-in-bond-park-co', 'homesteaders-holiday-at-centennial-village-museum-greeley-co',
                     'all-is-bright-tour-at-centerra-loveland-co'])

LEDE = ('Northern Colorado has more lights to walk and drive than anywhere else on the Front Range. Garden of Lights winds half a mile through The Gardens on Spring Creek with Santa at Everitt Pavilion nightly through Christmas, '
        'Loveland opens its Christmas Walk in the Woods on December 12 and keeps the 12 Days of Christmas lit on Highway 34 into January, and NoCo Winter Wonderland is a 15-minute drive past dancing elves. '
        'Up the canyon, Bond Park in Estes Park glows with lit bears and elk every evening, free. Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'The free <a href="/christmas-events/estes-park-winter-lights-and-illuminated-wildlife-in-bond-park-co">lit wildlife in Bond Park</a>, then the snowman hunt downtown.'),
       ('With the grandparents and cousins', 'An evening on the path at <a href="/christmas-events/garden-of-lights-fort-collins-co">Garden of Lights</a>, where 2 and under are free.'),
       ('Just the two of us', 'Dinner and <a href="/christmas-events/irving-berlins-holiday-inn-johnstown-co">Irving Berlin&rsquo;s Holiday Inn</a> at Candlelight Dinner Theatre.')]
HOW_H = 'How we&rsquo;d plan a Northern Colorado Christmas with this guide'
HOW = ['<strong><a href="#find">Start with the town filter</a></strong>. Fort Collins, Loveland and Greeley are 20 to 30 minutes apart and Estes Park is an hour up the canyon, so we would keep each day to one or two towns.',
       '<strong>Open a card</strong> for its hours, price, ages, map and our note. Free is only marked where the host says free.',
       '<strong>Book the light walks by night.</strong> Garden of Lights and NoCo Winter Wonderland sell timed entries, and Christmas Walk in the Woods runs every night from December 12 except Christmas Eve and Christmas Day.']
BIG_P = 'The twelve we would build a Northern Colorado December around, from Old Town Fort Collins to Estes Park. Dates match the organizers&rsquo; pages; tap a card for prices and our note.'
FOUND_WHERE = 'in Fort Collins, Loveland, Greeley, Estes Park, Windsor, Johnstown, Milliken, Severance, Wellington and Bellvue'
DAYS_H = 'Our perfect Christmas day in Northern Colorado, three ways'
DAYS_P = 'A Saturday in Greeley and Loveland with our kids, a Sunday in Estes Park with the whole family, and an evening in Fort Collins for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A homestead Christmas, then a walk in the woods', lede='Saturday, December 12, Greeley and Loveland.',
      stops=[('Noon', 'homesteaders-holiday-at-centennial-village-museum-greeley-co', 'Homesteader&rsquo;s Holiday at Centennial Village', 'Historic homes decked out, noon to 6 pm; kids 6 and under free.'),
             ('5 pm', 'christmas-walk-in-the-woods-loveland-co', 'Christmas Walk in the Woods', 'Opening night of the lighted trail through Savage Woods, $7 a person.')],
      x=f'Rather stay in Fort Collins? <a href="#{cid("tuba-christmas-at-oak-street-plaza-fort-collins-co")}" data-card="">TUBA Christmas</a> plays Oak Street Plaza at 2 pm, free.'),
 dict(k='family', who='With the whole family', ti='Estes Park for the day', lede='Sunday, December 13, Estes Park.',
      stops=[('Morning', 'snowman-scavenger-hunt-in-estes-park-co', 'Snowman Scavenger Hunt', 'Free punch cards at the visitor center; stamps from shops downtown.'),
             ('Afternoon', 'estes-park-quota-festival-of-trees-at-the-estes-park-resort-co', 'Estes Park Quota Festival of Trees', 'Free; its last day at The Estes Park Resort.'),
             ('After dark', 'estes-park-winter-lights-and-illuminated-wildlife-in-bond-park-co', 'Winter Lights in Bond Park', 'Free, 5 to 9 pm.')],
      x=f'With older kids? <a href="#{cid("boulder-ballets-the-nutcracker-suite-at-the-stanley-hotel-estes-park-co")}" data-card="">Boulder Ballet&rsquo;s Nutcracker Suite</a> is at The Stanley Hotel that weekend.'),
 dict(k='couple', who='Just the two of us', ti='Old Town, then the garden lights', lede='Any evening through December 26. We&rsquo;d book the sitter early.',
      stops=[('Evening', 'free-downtown-fort-collins-winter-lights-scavenger-hunt-co', 'The downtown lights', 'More than 65,000 white lights in Old Town&rsquo;s trees, with 12 colored bulbs hidden among them.'),
             ('After', 'garden-of-lights-fort-collins-co', 'Garden of Lights', 'A half-mile path at The Gardens on Spring Creek; book a timed entry.')],
      x=f'Rather a show? <a href="#{cid("irving-berlins-holiday-inn-johnstown-co")}" data-card="">Holiday Inn</a> plays Candlelight Dinner Theatre into January.'),
]
TR_H = 'Christmas train rides near Fort Collins'
TR_P = 'Northern Colorado has no Santa train of its own this year, so the closest rides are a drive: the Georgetown Loop west of Denver and the Holiday Express in Leadville. For the youngest, Milliken&rsquo;s library holds a Polar Express story hour.'
TRAINS = trains('Santa trains within a drive', ['gtn-night', 'gtn-day', 'leadville', 'granby'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Northern Colorado with kids December 26 to 30, 2026'
BREAK_P = 'The light displays keep going after Christmas: Garden of Lights on December 26, the Christmas Walk in the Woods through December 31, and the Loveland and Estes Park lights into the new year.'
BREAK = auto_break(E)
CALM_P = 'For a quieter start, the library story hours in Greeley and Milliken are short and small, and the drive-by displays let a tired toddler watch from the car seat.'
CALM = auto_calm(E) or [('Quieter visits', [('12-days-of-christmas-display-at-dwayne-webster-veterans-park-loveland-co', 'a drive-by display you can see from the car.')])]
NEAR = nb('northern-colorado')
HIST = dict(h='The story of Christmas in Northern Colorado',
            lede='Northern Colorado&rsquo;s Christmas mixes farm-town traditions with big light shows. Greeley dresses its pioneer homes, Loveland lights a carol, and Fort Collins hides colored bulbs in Old Town.',
            steps=[('Centennial Village', 'Homesteader&rsquo;s Holiday', 'Greeley&rsquo;s Centennial Village Museum decorates its historical homes and paths for one Saturday in December.'),
                   ('Highway 34', 'The 12 Days of Christmas', 'Loveland&rsquo;s lighted carol spent years at the Outlets of Loveland before moving to Dwayne Webster Veterans Park.'),
                   ('21 years', 'TUBA Christmas', 'Fort Collins holds its twenty first TUBA Christmas on Oak Street Plaza in 2026.'),
                   ('2026', 'This year', 'Garden of Lights adds a rivers of light display, and Bond Park in Estes Park has 11 new lit wildlife figures.')],
            today=[('Garden of Lights', 'nightly through December 26, Santa at Everitt Pavilion 5 to 8 pm.'), ('Christmas Walk in the Woods', 'nightly December 12 to 31, closed December 24 and 25.'),
                   ('NoCo Winter Wonderland', 'select nights through December 18, from $25 a car.'), ('Winter Lights in Bond Park', 'free, 5 to 9 pm through December 31.'),
                   ('Homesteader&rsquo;s Holiday', 'Saturday, December 12, noon to 6 pm.')],
            kid='In Bond Park in Estes Park, count the lit animals: bears, elk, foxes, owls, rabbits and squirrels, plus a few giant pine cones.')
HIST_FAQ = [('When is Garden of Lights in Fort Collins in 2026?', 'Garden of Lights at The Gardens on Spring Creek runs on its listed nights through December 26, 2026. Children 3 to 17 pay $8 to $12, adults $12 to $16, and ages 2 and under are free.'),
            ('When does the Christmas Walk in the Woods open in Loveland?', 'Saturday, December 12, 2026. It is open nightly from 5 to 8 pm through December 31, except Christmas Eve and Christmas Day, and costs $7 a person.'),
            ('Which towns does this guide cover?', 'Fort Collins, Loveland, Greeley, Estes Park, Windsor, Johnstown, Milliken, Severance and Wellington. Boulder and Longmont have their own guide.'),
            ('Are the Estes Park lights free?', 'Yes. Visit Estes Park lists the Bond Park display as free, every evening from 5 to 9 pm through December 31, 2026.')]
EXTRA_SQL = []
