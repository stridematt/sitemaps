from ev_ma_all import pick
from reg_ma_base import MA, G, nb, cid_for, EVE, TRAIN_LINKS, TRAINS_ALL, TR_X
E = pick('ss'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the South Shore's searches are Quincy's parade (~2,800 across its forms,
# past), Quincy's tree lighting (~600, past), Edaville (~1,300 across "edaville railroad tickets", "edaville winter
# wonderland"; its event page sits at position 8 to 11 with 37 clicks, and it is a Boston guide card), Duxbury's Holly
# Days (~460, past), the South Shore Celebration of Lights in Marshfield (~430 with "marshfield lights"; its event page at
# position 6 to 10 with 8 clicks), Plymouth's tree lighting (~250, past) and the Venetian in Weymouth (33). "Quincy" is the
# name searchers use for the area, so it leads the title even though Quincy's own events are past. The guide leads with the
# Marshfield lights, the weekend page with Edaville.
R = dict(MA, key='south-shore', lat=42.08, lng=-70.8, path=G.format('south-shore'), name='Quincy and the South Shore',
         short='the South Shore', say='Quincy and the South Shore', **{'in': 'on the South Shore'},
         h1='Christmas Events on the South Shore for Kids, Families and Couples (2026): Quincy to Plymouth',
         seo_title='Quincy and South Shore Christmas Events for Kids 2026',
         seo_desc='Christmas events on the South Shore: the Marshfield drive-through lights, Edaville in Carver, Plimoth Patuxet by firelight and the Daniel Webster Show House, each checked.',
         towns=['Marshfield', 'Carver', 'Plymouth', 'Weymouth', 'Scituate', 'Duxbury'],
         picks=['south-shore-celebration-of-lights-at-the-marshfield-fairgrounds-ma', 'edavilles-winter-wonderland-carver-ma', 'firelight-and-candlelight-winter-after-dark-at-plimoth-patuxet-plymouth-ma',
                'light-the-night-at-brewster-gardens-plymouth-ma', 'christmas-designer-show-house-at-the-daniel-webster-estate-marshfield-ma', 'santas-pj-party-drive-thru-at-the-daniel-webster-estate-marshfield-ma',
                'weymouth-festival-of-trees-at-weymouth-high-school-ma', 'south-shore-holiday-pops-at-scituate-performing-arts-center-ma', 'holidays-at-king-caesar-house-duxbury-ma',
                'elf-pajama-party-and-screening-at-plimoth-cinema-plymouth-ma', 'christmas-bell-concert-at-lawson-tower-scituate-ma'],
         nb=nb('south-shore'),
         faq_events=['south-shore-celebration-of-lights-at-the-marshfield-fairgrounds-ma', 'edavilles-winter-wonderland-carver-ma', 'firelight-and-candlelight-winter-after-dark-at-plimoth-patuxet-plymouth-ma',
                     'light-the-night-at-brewster-gardens-plymouth-ma', 'christmas-designer-show-house-at-the-daniel-webster-estate-marshfield-ma', 'south-shore-holiday-pops-at-scituate-performing-arts-center-ma'])

LEDE = ('The South Shore&rsquo;s Christmas runs from Weymouth down to Plymouth and Carver. Marshfield&rsquo;s fairgrounds become a mile of drive-through lights, Edaville runs its Holiday Express train every weekend, '
        'and Plimoth Patuxet opens its village by firelight for one night. Plymouth lights Brewster Gardens for free all month, the Daniel Webster Estate opens its Christmas Show House, and Scituate has the Holiday Pops and the Lawson Tower bells. '
        'We looked up every event on its organizer&rsquo;s site before adding it, and only what is still ahead made the list.')
WHO = [('With our kids', 'Unlimited train rides and Santa at <a href="/christmas-events/edavilles-winter-wonderland-carver-ma">Edaville&rsquo;s Winter Wonderland</a> on a Saturday afternoon.'),
       ('With the grandparents and cousins', 'One car through the <a href="/christmas-events/south-shore-celebration-of-lights-at-the-marshfield-fairgrounds-ma">South Shore Celebration of Lights</a>, priced by the car.'),
       ('Just the two of us', '<a href="/christmas-events/firelight-and-candlelight-winter-after-dark-at-plimoth-patuxet-plymouth-ma">Plimoth Patuxet by firelight</a> on Friday, December 11, then dinner in Plymouth.')]
HOW_H = 'How we&rsquo;d plan a South Shore Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. The South Shore is a long drive from Weymouth to Plymouth, so pick a town first; Weekend shows what runs on Saturday and Sunday.',
       '<strong>Open an event</strong>. A card opens to the schedule, prices, ages and directions, with our parent tip inside and a calendar button underneath.',
       '<strong>Mind the days.</strong> Edaville is open Fridays to Sundays only, Plimoth&rsquo;s firelight night is just December 11, and the Marshfield lights cost less online and on weeknights.']
BIG_P = 'The eleven we would build a South Shore December around, from Weymouth to Carver. Confirmed with each organizer; every card has hours, prices and a tip for parents.'
FOUND_WHERE = 'in Weymouth, Scituate, Marshfield, Duxbury, Plymouth and Carver'
DAYS_H = 'Our perfect Christmas day on the South Shore, three ways'
DAYS_P = 'A Saturday, a Sunday and a Friday night: Edaville and Plymouth with our kids, Marshfield with the whole family, and Plimoth Patuxet for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Edaville&rsquo;s train, then Plymouth&rsquo;s free lights', lede='Saturday, December 19, Carver and Plymouth.',
      stops=[('2 pm', 'edavilles-winter-wonderland-carver-ma', 'Edaville&rsquo;s Winter Wonderland', 'Ride the Holiday Express early, before the lines build after dark.'),
             ('After dinner', 'light-the-night-at-brewster-gardens-plymouth-ma', 'Light the Night at Brewster Gardens', 'Free, a short drive from Carver.')],
      x=f'A quieter morning first? The <a href="#{cid("christmas-designer-show-house-at-the-daniel-webster-estate-marshfield-ma")}" data-card="">Christmas Show House</a> opens at 11, and kids under 12 are free.'),
 dict(k='family', who='With the whole family', ti='Holiday Pops, then the Marshfield lights', lede='Sunday, December 13, Scituate and Marshfield.',
      stops=[('3 pm', 'south-shore-holiday-pops-at-scituate-performing-arts-center-ma', 'South Shore Holiday Pops', 'A sing-along and a guest from the North Pole.'),
             ('5:30 pm', 'santas-pj-party-drive-thru-at-the-daniel-webster-estate-marshfield-ma', 'Santa&rsquo;s PJ Party Drive-Thru', 'Pajamas on; bring food for the pantry drive.'),
             ('7 pm', 'south-shore-celebration-of-lights-at-the-marshfield-fairgrounds-ma', 'South Shore Celebration of Lights', 'Book the 7 to 8 slot, also in Marshfield.')],
      x=f'Fewer stops? The <a href="#{cid("weymouth-festival-of-trees-at-weymouth-high-school-ma")}" data-card="">Weymouth Festival of Trees</a> is open 10 to 4 that day.'),
 dict(k='couple', who='Just the two of us', ti='Plimoth Patuxet by firelight', lede='Friday, December 11. We&rsquo;d book the sitter for 3:30.',
      stops=[('4 pm', 'firelight-and-candlelight-winter-after-dark-at-plimoth-patuxet-plymouth-ma', 'Firelight and Candlelight at Plimoth Patuxet', 'Timed tours every 15 minutes until 8.'),
             ('After', '', 'Dinner in downtown Plymouth', 'Brewster Gardens&rsquo; lights are on the way.')],
      x=f'Another night? The <a href="#{cid("christmas-bell-concert-at-lawson-tower-scituate-ma")}" data-card="">Lawson Tower bells</a> ring on Sunday, December 20, at 6.'),
]
TR_H = 'Christmas train rides on the South Shore'
TR_P = 'Two Santa trains run south of Boston: Edaville&rsquo;s Holiday Express in Carver, and THE POLAR EXPRESS on the Cape Cod Central from Buzzards Bay.'
TRAINS = [TRAINS_ALL]
BREAK_H = 'Things to do on the South Shore with kids December 26 to 30, 2026'
BREAK_P = 'The lights and Edaville&rsquo;s last weekend carry on after Christmas.'
BREAK = [('Saturday and Sunday, December 26 and 27', [('edavilles-winter-wonderland-carver-ma', 'the last weekend of Edaville&rsquo;s season.')]),
         ('Every night through December 30', [('south-shore-celebration-of-lights-at-the-marshfield-fairgrounds-ma', 'the Marshfield drive-through, 5 to 9 pm.')]),
         ('Through December 31', [('light-the-night-at-brewster-gardens-plymouth-ma', 'Plymouth&rsquo;s free light trail, sunset to sunrise.')])]
CALM_P = 'None of the hosts here bill an event as sensory friendly. The Marshfield lights and Santa&rsquo;s PJ Party are seen from your own car, and the Lawson Tower bells last half an hour on a lawn.'
CALM = [('From the car', [('south-shore-celebration-of-lights-at-the-marshfield-fairgrounds-ma', 'a drive-through, so little ones stay buckled in.'),
                          ('santas-pj-party-drive-thru-at-the-daniel-webster-estate-marshfield-ma', 'a drive-up visit with Santa.')]),
        ('Short and outdoors', [('christmas-bell-concert-at-lawson-tower-scituate-ma', 'half an hour on a blanket, free.')])]
NEAR = nb('south-shore')
HIST = dict(h='The story of Christmas on the South Shore',
            lede='Some South Shore traditions have been running for decades. The Daniel Webster Estate&rsquo;s Christmas Designer Show House is in its 21st year.',
            steps=[('21 years', 'The Christmas Designer Show House', 'The Daniel Webster Estate has opened a decorated Christmas show house for 21 years.'),
                   ('Since 2020', 'Santa&rsquo;s PJ Party', 'Children have visited Santa on the estate&rsquo;s veranda in their pajamas every year since 2020, with a food drive for the Marshfield Food Pantry.'),
                   ('250 years', 'King Caesar House', 'For the 250th anniversary of independence, each room of the Duxbury house stands for one of the 13 colonies.'),
                   ('2026', 'This year', 'The Show House adds weekday hours and four evenings open until 9 pm.')],
            today=[('South Shore Celebration of Lights', 'every night through December 30.'), ('Edaville&rsquo;s Winter Wonderland', 'weekends through December 27.'),
                   ('Light the Night', 'free in Brewster Gardens through December 31.'), ('Christmas Designer Show House', 'December 10 to 20 in Marshfield.')],
            kid='At Santa&rsquo;s PJ Party, kids hand over their food drive bags in their pajamas before they visit Santa on the veranda.')
HIST_FAQ = [('When are the Marshfield Christmas lights open in 2026?', 'Every night through December 30, 2026, at the Marshfield Fairgrounds, with entry slots from 5 to 9 pm (last admission 8:15). Tickets are per car: $22.99 online Monday to Thursday and $26.99 online Friday to Sunday and on December 24 and 25.'),
            ('When is Edaville open for Christmas?', 'Weekends through December 27, 2026: Fridays 4 to 9 pm, Saturdays 2 to 9 pm and Sundays 3 to 7:30 pm, closed December 25. General admission is $38.15 a person, and kids under 2 are free.'),
            ('Which towns does this guide cover?', 'Quincy, Weymouth, Braintree, Hingham, Hull, Scituate, Marshfield, Duxbury and Plymouth, with Edaville in Carver. Brockton and Easton are in our Southeastern Massachusetts guide.'),
            ('Is Light the Night in Plymouth free?', 'Yes. The light trail in Brewster Gardens is free and lit from sunset to sunrise every night through December 31.')]
EXTRA_SQL = []
