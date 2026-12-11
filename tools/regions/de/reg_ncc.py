"""Wilmington and New Castle County (Delaware pass 2, Dec 10 2026; docs/delaware-regions.md "Pass 2").
Matt, Dec 10 4:42 pm: "make sure we didn't get lazy here". New Castle County (Wilmington, Winterthur, New Castle, Newark, Delaware
City, Odessa and Townsend) holds 15 of the state's 26 cards on December 12 and the Wilmington town page is the state's most
searched (739 impressions, 25 clicks in 28 days), so it gets a region guide; the state guide keeps Dover, Kent and Sussex."""
import re, html as _H
from ev_de_all import pick
from reg_de import DE, STATE

E = pick('ncc')
G = '/delaware-events/{}/best-christmas-activities'
WIL = G.format('wilmington')
_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 10 2026): the Wilmington town page had 739 impressions (25 clicks at 8.4), Newark and
# Middletown little; all three now point here. The area's queries are trains ("wilmington christmas train", "wilmington santa
# train"; the Santa Claus Express event page 1,089 impressions with 19 clicks at 7.5 and its ride page 650 with 12 at 6.9, so
# both stay with their pages, guideSkip) and parades already past ("wilmington christmas parade 2026" 313, "light up middletown"
# 1,109). The guide leads with Yuletide at Winterthur (no page of ours ranks for it), the weekend page with Noel at Nemours.
R = dict(DE, key='new-castle-county', lat=39.65, lng=-75.6, path=WIL, name='Wilmington and New Castle County',
         short='Wilmington', say='Wilmington and New Castle County', **{'in': 'in Wilmington and New Castle County'},
         h1='Christmas Events in Wilmington and New Castle County for Kids, Families and Couples (2026)',
         seo_title='Wilmington Christmas Events 2026: Winterthur, Nemours, Hagley',
         seo_desc='Christmas in Wilmington for kids: Yuletide at Winterthur, Holidays at Hagley, Riverbright on the riverwalk, zoo lights in Townsend and Old New Castle.',
         towns=['Wilmington', 'Winterthur', 'New Castle', 'Newark', 'Delaware City', 'Odessa', 'Townsend'],
         picks=['yuletide-at-winterthur-de', 'noel-at-nemours-wilmington-de', 'holidays-at-hagley-wilmington-de', 'holiday-magic-at-riverbright-wilmington-de',
                'holiday-nights-wilmington-de', 'zoo-lights-and-christmas-nights-townsend-de', 'the-nutcracker-wilmington-de', 'a-day-in-old-new-castle-at-historic-new-castle-de',
                'holiday-lights-express-wilmington-de', 'santa-claus-express-wilmington-de', 'an-american-colonial-revival-christmas-exhibit-odessa-de', 'winterfest-and-holiday-artisan-market-at-old-paper-mill-road-park-newark-de'],
         nb=[(STATE, 'Delaware'), ('/blog/christmas-train-ride-delaware', 'Delaware Christmas trains'), ('/pennsylvania-events/philadelphia-suburbs/best-christmas-activities', 'Philadelphia suburbs')],
         faq_events=['yuletide-at-winterthur-de', 'noel-at-nemours-wilmington-de', 'holidays-at-hagley-wilmington-de', 'holiday-magic-at-riverbright-wilmington-de',
                     'zoo-lights-and-christmas-nights-townsend-de', 'a-day-in-old-new-castle-at-historic-new-castle-de'],
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Every event we checked in Wilmington and New Castle County is below; '
                     'Dover&rsquo;s speedway lights and the rest of the state are in our <a href="' + STATE + '">Delaware Christmas events guide</a>.</p>'))

LEDE = ('Above Wilmington, the du Pont family left three great houses along the Brandywine, and each one dresses for Christmas. '
        'Yuletide at Winterthur runs to January 3 with Holiday Nights on Friday and Saturday evenings to December 19, Holidays at Hagley bakes gingerbread on a wood stove at the old powder works, and Noël at Nemours stays open late on December Saturdays. '
        'Downtown, Riverbright lights the Christina Riverwalk into the new year, and the Wilmington and Western&rsquo;s Santa and lights trains leave Greenbank Station. '
        'South of the canal, Historic Odessa dresses its houses for a Colonial Revival Christmas and 3 Palms Zoo in Townsend lights its paths on Friday and Saturday nights. We checked every event on its host&rsquo;s own page.')
WHO = [('With our kids', 'Zoo lights and Santa in the life-sized Gingerbread House at <a href="/christmas-events/zoo-lights-and-christmas-nights-townsend-de">3 Palms Zoo</a> in Townsend, $6 cash at the gate.'),
       ('With the grandparents and cousins', 'A morning in the dressed rooms of <a href="/christmas-events/yuletide-at-winterthur-de">Yuletide at Winterthur</a>, with the 18-room dollhouse for the kids.'),
       ('Just the two of us', 'A Saturday Late Night at <a href="/christmas-events/noel-at-nemours-wilmington-de">Noël at Nemours</a>, the mansion open until 8 pm.')]
HOW_H = 'How we&rsquo;d plan a Wilmington Christmas with this guide'
HOW = ['<strong><a href="#find">Use the town filter</a></strong>. Winterthur, Hagley and Nemours sit within a few miles of each other north of the city, the riverwalk is downtown, and Odessa and Townsend are about half an hour south past the canal.',
       '<strong>Pick one estate a day.</strong> Each house takes a morning or an evening on its own, and their tickets are separate; we would not try to fit two into an afternoon with small children.',
       '<strong>Book the trains and the ballet first.</strong> Several Santa Claus Express departures already have waitlists; the estates and the riverwalk need no planning beyond the day.']
BIG_P = 'Twelve we would plan a New Castle County December around, from the du Pont houses on the Brandywine to the zoo lights in Townsend. Each one is confirmed with its host; tap for hours, prices and our note.'
FOUND_WHERE = 'in Wilmington, Winterthur, New Castle, Newark, Delaware City, Odessa and Townsend'
DAYS_H = 'Our Christmas days around Wilmington, three ways'
DAYS_P = 'Old New Castle and the zoo lights with our kids, a Santa train and the riverwalk with the whole family, and two estates for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Old New Castle, then the zoo lights', lede='Saturday, December 12, New Castle and Townsend.',
      stops=[('Morning', 'a-day-in-old-new-castle-at-historic-new-castle-de', 'A Day in Old New Castle', 'House tours, Santa visits, carolers and hot cocoa through the old town; the host lists no start time, so we would go mid-morning.'),
             ('After dark', 'zoo-lights-and-christmas-nights-townsend-de', 'Zoo Lights and Christmas Nights', '3 Palms Zoo in Townsend, Friday and Saturday nights, $6 cash at the gate; Santa is in the Gingerbread House to December 19.')],
      x=f'Closer to Newark? The <a href="#{cid("winterfest-and-holiday-artisan-market-at-old-paper-mill-road-park-newark-de")}" data-card="">Winterfest market</a> at Old Paper Mill Road Park runs 11 am to 4 pm that day.'),
 dict(k='family', who='With the whole family', ti='Santa on the train, then the riverwalk lights', lede='Saturday, December 19, Wilmington.',
      stops=[('12:30 pm', 'santa-claus-express-wilmington-de', 'Santa Claus Express', 'From Greenbank Station; 1.5 hours to Ashland and back with Santa on board.'),
             ('5 pm', 'holiday-magic-at-riverbright-wilmington-de', 'Riverbright', 'The lit Christina Riverwalk; we would walk a short stretch with little ones.')],
      x=f'Rather stay in? <a href="#{cid("holiday-magic-brunch-with-santa-at-chase-center-on-the-riverfront-wilmington-de")}" data-card="">Brunch with Santa</a> at the Chase Center on the Riverfront has seatings at 10 am and 12:30 pm that morning.'),
 dict(k='couple', who='Just the two of us', ti='An estate by day, an estate by candlelight', lede='Saturday, December 12, the Brandywine Valley. We&rsquo;d book the sitter early.',
      stops=[('11 am', 'holidays-at-hagley-wilmington-de', 'Holidays at Hagley', 'Gingerbread on the wood stove and the du Pont mills by the Brandywine.'),
             ('5 pm', 'holiday-nights-wilmington-de', 'Holiday Nights at Winterthur', 'The Yuletide Tour after dark, with a Candlelight Concert that night.')],
      x=f'Prefer a show? <a href="#{cid("the-nutcracker-wilmington-de")}" data-card="">First State Ballet&rsquo;s Nutcracker</a> plays the Grand at 5 pm the same Saturday.'),
]
TR_H = 'Christmas train rides from Wilmington'
TR_P = 'The Wilmington and Western Railroad runs its Santa and lights trains from Greenbank Station, and Auburn Heights in Yorklyn has its own estate railroad. Each ride page on our train guide has the dates and seats.'
TRAINS = [dict(k='near', who='Christmas trains', ti='Santa and lights trains near Wilmington', lede='Each ride page has the dates, prices and seats.',
               rows=[('Dates on its page', '/christmas-train-rides/delaware/santa-claus-special-wilmington', 'Santa Claus Express', 'Wilmington', 'Santa rides the Wilmington and Western&rsquo;s coaches to Ashland and back.'),
                     ('Dates on its page', '/christmas-train-rides/delaware/holiday-lights-express-wilmington', 'Holiday Lights Express', 'Wilmington', 'An hour through the Red Clay Valley in coaches covered in lights.'),
                     ('Dates on its page', '/christmas-train-rides/delaware/holiday-trains-at-auburn-heights-yorklyn', 'Holiday Trains at Auburn Heights', 'Yorklyn', 'Rides on the Auburn Heights estate railroad.')])]
TR_X = 'Our <a href="/blog/christmas-train-ride-delaware">Delaware Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
TRAIN_LINKS = [('/blog/christmas-train-ride-delaware', 'Delaware Christmas train rides'),
               ('/christmas-train-rides/delaware/santa-claus-special-wilmington', 'Santa Claus Express, Wilmington'),
               ('/christmas-train-rides/delaware/holiday-lights-express-wilmington', 'Holiday Lights Express, Wilmington')]
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
BREAK_H = 'Things to do in Wilmington with kids December 26 to 30, 2026'
BREAK_P = 'After Christmas, Winterthur, Hagley and Riverbright keep going into January, Nemours stays open to December 30, the Holiday Lights Express runs every evening December 26 to 31, and 3 Palms Zoo opens its lights once more on December 26.'
BREAK = [('December 26 to 30', [('holiday-lights-express-wilmington-de', 'trains every evening December 26 to 31.'),
                                 ('yuletide-at-winterthur-de', 'Tuesday to Sunday to January 3.'),
                                 ('holidays-at-hagley-wilmington-de', '10 am to 4 pm to January 3.'),
                                 ('noel-at-nemours-wilmington-de', 'to December 30.'),
                                 ('zoo-lights-and-christmas-nights-townsend-de', 'one last night on Saturday, December 26.')])]
CALM_P = 'Historic Odessa&rsquo;s story time and the Delaware City pajama story time are an hour or less, small and indoors.'
CALM = [('Small and short', [('storybook-time-at-historic-odessa-de', 'a free story hour; reserve a place.'),
                             ('pajama-storytime-the-night-before-christmas-delaware-city-de', 'Santa reads on December 22, then cocoa.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Wilmington and New Castle County',
            lede='Much of the county&rsquo;s Christmas lives in the houses the du Pont family left along the Brandywine, with a heritage railroad running through the valley beside them and colonial towns to the south.',
            steps=[('Winterthur', 'Yuletide', 'Henry Francis du Pont&rsquo;s house and museum dresses its rooms for the season, with an 18-room dollhouse and a toy train display on December 19 and 20.'),
                   ('Hagley', 'Holidays at Hagley', 'On the site of the first du Pont powder works, gingerbread is baked on a wood-burning stove and children make Victorian Christmas cards.'),
                   ('Greenbank', 'The Wilmington and Western', 'The railroad&rsquo;s 100-year-old coaches carry Santa to Ashland and back, and run evening lights trains through the Red Clay Valley.'),
                   ('2026', 'This year', 'Historic Odessa&rsquo;s holiday exhibit is An American Colonial Revival Christmas, open to December 31.')],
            today=[('Yuletide at Winterthur', 'Tuesday to Sunday to January 3, 2027.'), ('Holidays at Hagley', 'Daily to January 3, 2027.'),
                   ('Noël at Nemours', 'Tuesday to Sunday to December 30.'), ('Riverbright', 'The Christina Riverwalk to January 3, 2027.'),
                   ('Zoo Lights &amp; Christmas Nights', '3 Palms Zoo, Townsend, Friday and Saturday nights.')],
            kid='On the Holiday Lights Express, the families who live beside the tracks decorate their homes and yards just for the people riding the train.')
HIST_FAQ = [('When is Yuletide at Winterthur?', 'November 21, 2026 to January 3, 2027, Tuesday to Sunday from 10 am to 5 pm, with Holiday Nights until 8 pm on Fridays and Saturdays to December 19. Most activities are included with admission.'),
            ('When is Noël at Nemours?', 'November 24 to December 30, 2026, Tuesday to Sunday from 10 am to 5 pm, with Late Nights on December Saturdays. The Noël Day Pass is $25 for adults and $12 for children 6 to 16.'),
            ('Which towns does this guide cover?', 'Wilmington, Winterthur, New Castle, Newark and Delaware City in the north, and Odessa and Townsend near Middletown. Dover, Kent County and Sussex County are on our Delaware guide.'),
            ('Is there a Christmas train near Wilmington?', 'Yes. The Wilmington and Western Railroad runs the Santa Claus Express on December weekends and the Holiday Lights Express on most December evenings from Greenbank Station. Our Delaware train guide has every ride.')]
EXTRA_SQL = []
