from ev_md_all import pick
from reg_md_base import MD, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('dc-suburbs'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): Montgomery and Prince George's counties are searched by their light shows
# and a few town names. The Bethesda town page had 493 impressions (19 clicks), Germantown 275, Gaithersburg 138 plus 257 on
# its weekend page, Bowie 153, Rockville 105 and College Park's weekend page 134. Event searches: Gaylord National's ICE
# (about 600 across "gaylord national harbor ice 2026", "national harbor ice 2026" and variants; its event page 2,467
# impressions, 15 clicks at 11.0), Brookside Gardens ("brookside gardens lights" 120; Garden of Lights' page 1,283 at 9.5 with
# 6 clicks; the Garden Railway's page 913 at 4.2 with 60 clicks), the Kensington temple lights (793 at 8.3, 7 clicks), the
# Wheaton parade (past), Germantown's tree lighting (past) and the Maryland Youth Ballet Nutcracker (390 at 6.8, 10 clicks).
# The title names Bethesda and Rockville; the guide leads with Brookside's Garden of Lights, the weekend page with Gaylord
# National's ICE. The Garden Railway, both Rockville Nutcrackers, Butler's Orchard and the trolley rides stay on their own
# pages (guideSkip in wk-cities/dc-suburbs-md.js).
R = dict(MD, key='dc-suburbs', lat=39.03, lng=-76.95, path=G.format('dc-suburbs'), name='Bethesda, Rockville and the DC Suburbs',
         short='DC Suburbs', say='the Maryland suburbs', **{'in': 'in Bethesda, Rockville and the DC suburbs'},
         h1='Christmas Events in Bethesda, Rockville and Bowie for Kids, Families and Couples (2026)',
         seo_title='Bethesda and Rockville Christmas Events for Kids 2026',
         seo_desc='Christmas events in Bethesda, Rockville, Gaithersburg, Bowie and National Harbor: Brookside&rsquo;s Garden of Lights, ICE at Gaylord and free temple lights.',
         towns=['Bethesda', 'Rockville', 'Gaithersburg', 'Germantown', 'Damascus', 'Kensington', 'Silver Spring', 'Wheaton', 'College Park', 'Hyattsville', 'Bowie', 'Glenn Dale', 'Laurel', 'National Harbor'],
         picks=['garden-of-lights-at-brookside-gardens-wheaton-md', 'christmas-at-gaylord-national-with-ice-national-harbor-md', 'festival-of-lights-kensington-md',
                'winter-lights-festival-gaithersburg-md', 'holiday-tree-lighting-and-fireworks-national-harbor-md', 'holiday-trains-and-planes-college-park-md',
                'magic-elf-hunt-bowie-md', 'rockville-civic-ballet-the-nutcracker-md', 'the-nutcracker-by-maryland-youth-ballet-rockville-md',
                'hyattsville-holiday-cookie-crawl-md', 'santa-visits-at-butlers-orchard-holiday-harvest-days-germantown-md', 'garden-railway-at-brookside-gardens-conservatory-wheaton-md'],
         nb=nb('dc-suburbs'),
         faq_events=['garden-of-lights-at-brookside-gardens-wheaton-md', 'christmas-at-gaylord-national-with-ice-national-harbor-md', 'festival-of-lights-kensington-md',
                     'winter-lights-festival-gaithersburg-md', 'holiday-trains-and-planes-college-park-md', 'the-nutcracker-by-maryland-youth-ballet-rockville-md'])

LEDE = ('The Maryland side of the Beltway has three big light shows within half an hour of each other. Brookside Gardens in Wheaton runs its Garden of Lights walk most nights to January 3, '
        'the temple grounds in Kensington put up more than 500,000 lights with free entry and a free timed parking pass, and Seneca Creek State Park in Gaithersburg turns into a 3.5 mile drive past 450 lit displays. '
        'Down at National Harbor, Gaylord National carves the Grinch in ice, and the waterfront tree lights up every Saturday with fireworks after the first show. '
        'Between them are smaller outings we would plan around too: a free model train weekend at the College Park Aviation Museum, an elf hunt at Belair Mansion in Bowie and two Nutcrackers in Rockville. '
        'We checked every listing on its host&rsquo;s own page, and the ones already over are off this page.')
WHO = [('With our kids', 'A free morning at <a href="/christmas-events/holiday-trains-and-planes-college-park-md">Holiday Trains and Planes</a> at the College Park Aviation Museum, model trains under the airplanes.'),
       ('With the grandparents and cousins', 'An evening walk through <a href="/christmas-events/garden-of-lights-at-brookside-gardens-wheaton-md">Garden of Lights at Brookside Gardens</a>; the path works for strollers and wheelchairs.'),
       ('Just the two of us', 'The free <a href="/christmas-events/festival-of-lights-kensington-md">Festival of Lights in Kensington</a>, a 20 minute walk and live music most evenings.')]
HOW_H = 'How we&rsquo;d plan the Maryland suburbs at Christmas with this guide'
HOW = ['<strong><a href="#find">Start with the town filter</a></strong>. Montgomery County (Bethesda, Rockville, Gaithersburg, Wheaton) and Prince George&rsquo;s (College Park, Hyattsville, Bowie, National Harbor) are each their own afternoon, and the Beltway between them is slow on December weekends.',
       '<strong>Book the light shows by date.</strong> Brookside sells timed tickets online only, Seneca Creek sells cars by the night, and Kensington needs a free parking pass. None of the three sells at the gate.',
       '<strong>Open a card for the details</strong>: times, the price or the word free when the host says so, the ages, a map, and our note for parents.']
BIG_P = 'The twelve we would build a December around between Bethesda and National Harbor, three light shows first. Every date is the one the host posted; tap a card for prices and our note.'
FOUND_WHERE = 'in Bethesda, Rockville, Gaithersburg, Germantown, Kensington, Silver Spring, Wheaton, College Park, Hyattsville, Bowie, Laurel and National Harbor'
DAYS_H = 'Our perfect Christmas day in the Maryland suburbs, three ways'
DAYS_P = 'The weekend of December 12 and 13 has the most going on: model trains and an elf hunt with our kids, Santa on a farm and a Nutcracker matinee with the whole family, and National Harbor for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Trains under the airplanes, then the garden lights', lede='Saturday, December 12, College Park, Bowie and Wheaton.',
      stops=[('10 am', 'holiday-trains-and-planes-college-park-md', 'Holiday Trains and Planes', 'Free model train layouts at the College Park Aviation Museum, with a craft table; no registration.'),
             ('Noon', 'magic-elf-hunt-bowie-md', 'Wonder Elf Hunt at Belair Mansion', 'A free scavenger hunt in Bowie, noon to 4 pm.'),
             ('5 pm', 'garden-of-lights-at-brookside-gardens-wheaton-md', 'Garden of Lights at Brookside Gardens', 'Timed tickets online only, $16.99 on Saturdays; 4 and under free.')],
      x=f'Rather stay in Hyattsville? The free <a href="#{cid("hyattsville-holiday-cookie-crawl-md")}" data-card="">Holiday Cookie Crawl</a> runs 11 am to 4 pm the same day.'),
 dict(k='family', who='With the whole family', ti='Santa on the farm, a Nutcracker matinee, lights from the car', lede='Sunday, December 13, Germantown, Rockville and Gaithersburg.',
      stops=[('11 am', 'santa-visits-at-butlers-orchard-holiday-harvest-days-germantown-md', 'Santa at Butler&rsquo;s Orchard', 'His last Sunday on the farm, 11 am to 3 pm; $5 a car.'),
             ('2 pm', 'rockville-civic-ballet-the-nutcracker-md', 'Rockville Civic Ballet: The Nutcracker', 'The closing matinee at the F. Scott Fitzgerald Theatre; $13 for children 12 and under.'),
             ('6 pm', 'winter-lights-festival-gaithersburg-md', 'Winter Lights Festival at Seneca Creek', 'A 3.5 mile drive; weekend cars are $25, bought ahead for the date.')],
      x=f'Little ones with a movie in them? <a href="#{cid("santa-and-a-movie-the-grinch-at-the-publick-playhouse-hyattsville-md")}" data-card="">Santa and a Movie</a> opens its doors at 1 pm at the Publick Playhouse.'),
 dict(k='couple', who='Just the two of us', ti='The tree, the fireworks and the Grinch in ice', lede='Saturday, December 19, National Harbor. We&rsquo;d book the sitter early.',
      stops=[('5:30 pm', 'holiday-tree-lighting-and-fireworks-national-harbor-md', 'Tree light show and fireworks', 'Free on the waterfront; the fireworks follow the first show.'),
             ('Evening', 'christmas-at-gaylord-national-with-ice-national-harbor-md', 'Christmas at Gaylord National', 'ICE and the atrium are next door; experiences are ticketed separately, so book ahead.')],
      x=f'Closer to home? The <a href="#{cid("festival-of-lights-kensington-md")}" data-card="">Festival of Lights in Kensington</a> is free, with live music in the auditorium most evenings.'),
]
TR_H = 'Christmas train rides near Bethesda and Rockville'
TR_P = 'The closest is the National Capital Trolley Museum in Colesville, with streetcar rides on December weekends. Walkersville&rsquo;s Santa trains are about 45 minutes north, and the B&amp;O&rsquo;s Polar Express in Baltimore about an hour.'
TRAINS = trains([TRAIN_ROWS['trolley'], TRAIN_ROWS['walkersville'], TRAIN_ROWS['walkersville-lights'], TRAIN_ROWS['baltimore'], TRAIN_ROWS['ellicott']],
                'Each ride page has its dates, prices and seats.', ti='Trolleys and Santa trains within an hour')
BREAK_H = 'Things to do in the Maryland suburbs with kids December 26 to 30, 2026'
BREAK_P = 'All three light shows keep going after Christmas, the Maryland Youth Ballet Nutcracker has shows on December 26 and 27, and the Garden Railway at Brookside is open by day into January.'
BREAK = auto_break(E)
CALM_P = 'For a quieter outing, the library hours in Gaithersburg, Damascus and Aspen Hill are short and small, and the Garden Railway at Brookside is calm on a weekday morning.'
CALM = auto_calm(E) or [('Quieter visits', [('garden-railway-at-brookside-gardens-conservatory-wheaton-md', 'a daytime visit indoors, free.')])]
NEAR = nb('dc-suburbs')
HIST = dict(h='The story of Christmas in the Maryland suburbs',
            lede='Montgomery and Prince George&rsquo;s counties grew up around the capital, and their Christmas traditions are mostly about light: a public garden, a temple hill, a state park and a river harbor.',
            steps=[('Wheaton', 'Garden of Lights', 'Brookside Gardens, a Montgomery Parks garden, lights its paths every winter and sells the evening walk by timed ticket.'),
                   ('Kensington', 'Festival of Lights', 'The temple visitors&rsquo; center calls 2026 its 49th annual show, with more than 100 cr&egrave;ches from around the world inside.'),
                   ('Gaithersburg', 'Winter Lights', 'Seneca Creek State Park becomes a 3.5 mile drive with more than 450 lit displays.'),
                   ('2026', 'This year', 'Gaylord National carves Dr. Seuss&rsquo; How the Grinch Stole Christmas in ice for ICE at National Harbor.')],
            today=[('Garden of Lights', 'Wheaton, most nights to January 3.'), ('Festival of Lights', 'Kensington, nightly to January 1, free.'),
                   ('Winter Lights Festival', 'Gaithersburg, nightly to December 31 (closed Christmas Day).'), ('Christmas at Gaylord National', 'National Harbor, daily to January 3.'),
                   ('Holiday Trains and Planes', 'College Park, December 11 to 13, free.')],
            kid='At the Kensington Festival of Lights, see how many of the cr&egrave;ches from other countries you can find, and which one has the most animals.')
HIST_FAQ = [('When is Garden of Lights at Brookside Gardens in 2026?', 'From November 20, 2026 to January 3, 2027, from 5 pm, closed November 23 to 26, December 24 and 25 and January 1. Timed tickets are sold online only: $13.99 Sunday to Thursday and $16.99 Friday and Saturday, with children 4 and under free.'),
            ('Is the Kensington Festival of Lights free?', 'Yes. The Festival of Lights in Kensington is free, nightly from December 2, 2026 to January 1, 2027, 4:30 to 8:45 pm, but each car needs a free timed parking pass after 4:30 pm.'),
            ('Which towns does this guide cover?', 'Bethesda, Rockville, Gaithersburg, Germantown, Damascus, Kensington, Silver Spring, Wheaton, College Park, Hyattsville, Bowie, Glenn Dale, Laurel and National Harbor. Baltimore and Annapolis have their own guides.'),
            ('Is there a Christmas train near Bethesda?', 'The National Capital Trolley Museum in Colesville runs Holly TrolleyFest on December weekends, and Walkersville Southern Railroad runs Santa trains about 45 minutes north. Our Maryland train guide has every ride.')]
EXTRA_SQL = []
