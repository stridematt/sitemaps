from ev_md_all import pick
from reg_md_base import MD, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('annapolis-columbia'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Annapolis town page had 385 impressions (17 clicks) and 188 on its weekend
# page, Columbia 238, Severna Park 207, Pasadena 122 and Ellicott City 39. Event searches are the Annapolis boat parade
# ("annapolis boat parade 2026" 223, "annapolis christmas boat parade" 134 and variants; the Eastport Yacht Club Lights
# Parade's page had 1,919 impressions and 21 clicks at 7.8), Merriweather's Symphony of Lights (567 for the name and many
# variants; its page 4,205 at 7.6 with 16 clicks), the past Pasadena parade and Ellicott City's Midnight Madness (past), the
# North Pole Lights Walk in Severn (516 at 6.6, 10 clicks) and the Ellicott City train garden (its ride page). Those pages
# keep their searches (guideSkip); the parade and the Merriweather lights are on the Baltimore guide too, and are reused here
# as cards. The title names Annapolis and Columbia; the guide leads with Frosty Follies in Gambrills, the weekend page with
# Yuletide at Savage Mill.
R = dict(MD, key='annapolis-columbia', lat=39.10, lng=-76.68, path=G.format('annapolis-columbia'), name='Annapolis, Columbia and Central Maryland',
         short='Annapolis', say='Annapolis and Columbia', **{'in': 'in Annapolis and Columbia'},
         h1='Christmas Events in Annapolis, Columbia and Ellicott City for Kids, Families and Couples (2026)',
         seo_title='Annapolis and Columbia Christmas Events for Kids 2026',
         seo_desc='Christmas events in Annapolis, Severna Park, Glen Burnie, Columbia and Ellicott City: Santa at Savage Mill, the Annapolis boat parade and the Merriweather lights.',
         towns=['Annapolis', 'Crownsville', 'Severna Park', 'Severn', 'Glen Burnie', 'Hanover', 'Gambrills', 'Stevensville', 'Columbia', 'Savage', 'Ellicott City'],
         picks=['eastport-yacht-club-lights-parade-annapolis-md', 'merriweather-symphony-of-lights-columbia-md', 'yuletide-at-savage-mill-with-santa-and-mrs-claus-md',
                'north-pole-lights-walk-at-willow-oak-flower-and-herb-farm-severn-md', 'frosty-follies-holiday-spectacular-by-the-talent-machine-gambrills-md',
                'saturday-with-santa-at-st-stephens-church-in-crownsville-md', 'brunch-with-santa-at-kahler-hall-in-harpers-choice-columbia-md',
                'cookies-and-cocoa-with-santa-at-severna-park-community-center-md', 'long-reach-gingerbread-house-decorating-party-columbia-md',
                'climbing-with-santa-ellicott-city-md', 'swim-with-santa-glen-burnie-md', 'breakfast-with-santa-at-kent-island-resort-stevensville-md'],
         nb=nb('annapolis-columbia'),
         faq_events=['eastport-yacht-club-lights-parade-annapolis-md', 'merriweather-symphony-of-lights-columbia-md', 'yuletide-at-savage-mill-with-santa-and-mrs-claus-md',
                     'north-pole-lights-walk-at-willow-oak-flower-and-herb-farm-severn-md', 'frosty-follies-holiday-spectacular-by-the-talent-machine-gambrills-md',
                     'cookies-and-cocoa-with-santa-at-severna-park-community-center-md'])

LEDE = ('Between the Chesapeake and the Patuxent, Christmas here is half on the water and half in the villages. '
        'On Saturday, December 12 the Eastport Yacht Club sends its lit boats around Annapolis Harbor from 6 pm, the 44th parade since 1981, and in Columbia the Merriweather Post Pavilion grounds become a drive through lights until January 2. '
        'Santa and Mrs. Claus sit in the old cotton mill at Savage every weekend through December 20, free, and The Talent Machine stages Frosty Follies in Gambrills the weekend after. '
        'The rest is small and local: a timed Santa morning in Crownsville, cookies and cocoa in Severna Park, a gingerbread night in Long Reach. Every date came from the host&rsquo;s own page, and anything already over has been taken off.')
WHO = [('With our kids', 'A weekend afternoon at <a href="/christmas-events/yuletide-at-savage-mill-with-santa-and-mrs-claus-md">Yuletide at Savage Mill</a>; Santa and Mrs. Claus are in from 11 to 3, free.'),
       ('With the grandparents and cousins', 'A spot at City Dock for the <a href="/christmas-events/eastport-yacht-club-lights-parade-annapolis-md">Eastport Yacht Club Lights Parade</a>, where kids see each boat twice.'),
       ('Just the two of us', 'The <a href="/christmas-events/merriweather-symphony-of-lights-columbia-md">Merriweather Symphony of Lights</a> from the car, on a weeknight when the line is short.')]
HOW_H = 'How we&rsquo;d plan Annapolis and Columbia at Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a side of Route 32 first</a></strong>. Annapolis, Severna Park and Glen Burnie are one trip; Columbia, Savage and Ellicott City another, about 30 minutes west.',
       '<strong>Watch the weekend of December 12.</strong> The boat parade, two Santa mornings and the Kahler Hall brunch all fall on that Saturday, so we would choose one side of the county for the day.',
       '<strong>Open any card</strong> for times, the price (or free, when the host says so), ages, a map and our note for parents.']
BIG_P = 'Twelve we would plan a December around, from the harbor in Annapolis to the mill in Savage. Each date matches the host&rsquo;s page; tap a card for prices and our note.'
FOUND_WHERE = 'in Annapolis, Crownsville, Severna Park, Severn, Glen Burnie, Hanover, Gambrills, Stevensville, Columbia, Savage and Ellicott City'
DAYS_H = 'Our perfect Christmas day around Annapolis and Columbia, three ways'
DAYS_P = 'Parade Saturday with our kids, a Sunday at the mill and a show with the whole family, and a quiet weeknight drive for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa in Crownsville, the boats in the harbor', lede='Saturday, December 12, Crownsville and Annapolis.',
      stops=[('9 am', 'saturday-with-santa-at-st-stephens-church-in-crownsville-md', 'Saturday with Santa at St. Stephen&rsquo;s', 'A booked 20 minute block with photos, crafts and a story from Mrs. Claus; $24 a child, $72 at most a family.'),
             ('Afternoon', '', 'A rest at home', 'The parade is an evening on the water, so we would plan a nap and warm layers.'),
             ('6 pm', 'eastport-yacht-club-lights-parade-annapolis-md', 'Eastport Yacht Club Lights Parade', 'Free from City Dock, where kids see each boat coming in and going back out.')],
      x=f'Closer to Columbia? <a href="#{cid("brunch-with-santa-at-kahler-hall-in-harpers-choice-columbia-md")}" data-card="">Brunch with Santa at Kahler Hall</a> is 11:30 to 1:30 the same day, $10.'),
 dict(k='family', who='With the whole family', ti='The mill at Savage, then Frosty Follies', lede='Sunday, December 20, Savage and Gambrills.',
      stops=[('11 am', 'frosty-follies-holiday-spectacular-by-the-talent-machine-gambrills-md', 'Frosty Follies', 'The Talent Machine&rsquo;s Sunday morning show at Arundel High School, $20.'),
             ('2 pm', 'yuletide-at-savage-mill-with-santa-and-mrs-claus-md', 'Yuletide at Savage Mill', 'Santa and Mrs. Claus&rsquo;s last day at the mill, until 3 pm; free.')],
      x=f'Rather start with breakfast? <a href="#{cid("breakfast-with-santa-at-kent-island-resort-stevensville-md")}" data-card="">Breakfast with Santa at Kent Island Resort</a> is 10 to noon that morning, across the Bay Bridge.'),
 dict(k='couple', who='Just the two of us', ti='A drive through the lights', lede='A weeknight in December, Columbia. We&rsquo;d book the sitter early.',
      stops=[('Early evening', '', 'Dinner in downtown Columbia', 'The pavilion grounds are a few minutes from the lakefront.'),
             ('After dinner', 'merriweather-symphony-of-lights-columbia-md', 'Merriweather Symphony of Lights', '$25 a car; the line starts at Hickory Ridge Road and Broken Land Parkway.')],
      x=f'Rather walk? The <a href="#{cid("north-pole-lights-walk-at-willow-oak-flower-and-herb-farm-severn-md")}" data-card="">North Pole Lights Walk</a> in Severn is on foot, on select nights to December 28.'),
]
TR_H = 'Christmas train rides near Annapolis and Columbia'
TR_P = 'Ellicott City&rsquo;s station museum has a holiday train garden into January, the B&amp;O&rsquo;s Polar Express runs in Baltimore about 30 minutes north, and Walkersville&rsquo;s Santa trains are an hour west.'
TRAINS = trains([TRAIN_ROWS['ellicott'], TRAIN_ROWS['baltimore'], TRAIN_ROWS['walkersville'], TRAIN_ROWS['trolley']],
                'Each ride page has its dates, prices and seats.', ti='Train gardens and Santa trains nearby')
BREAK_H = 'Things to do around Annapolis and Columbia with kids December 26 to 30, 2026'
BREAK_P = 'The Merriweather lights run until January 2, and the North Pole Lights Walk in Severn has select nights to December 28. Most of the Santa mornings here end the weekend before Christmas.'
BREAK = auto_break(E)
CALM_P = 'For a quieter outing, the STEAM storytime at the Severna Park library is an hour for preschoolers, and the Crownsville Santa morning keeps each block to 10 families.'
CALM = auto_calm(E) or [('Quieter visits', [('saturday-with-santa-at-st-stephens-church-in-crownsville-md', 'no more than 10 families share a 20 minute block.')])]
NEAR = nb('annapolis-columbia')
HIST = dict(h='The story of Christmas around Annapolis and Columbia',
            lede='Anne Arundel and Howard counties keep two kinds of Christmas: a sailing town&rsquo;s, out on the harbor, and a planned town&rsquo;s, spread across its village centers.',
            steps=[('1981', 'The first lit boat', 'Eastport Yacht Club members Jim and Shirley Langer lit their boat on Spa Creek and cruised the harbor singing carols. The parade grew from there.'),
                   ('1947', 'A Christmas mill', 'Savage Mill ran as a year-round Christmas destination after 1947, and Yuletide at the mill recalls it.'),
                   ('Columbia', 'Village centers', 'Harper&rsquo;s Choice and Long Reach hold their own December parties, from a Santa brunch to a gingerbread night.'),
                   ('2026', 'This year', 'The EYC parade is its 44th, and part of the Merriweather lights&rsquo; proceeds goes to Howard County General Hospital.')],
            today=[('Eastport Yacht Club Lights Parade', 'Saturday, December 12, 6 pm, Annapolis Harbor.'), ('Merriweather Symphony of Lights', 'Columbia, to January 2.'),
                   ('Yuletide at Savage Mill', 'weekends to December 20, free.'), ('Frosty Follies', 'Gambrills, December 17 to 20.'),
                   ('North Pole Lights Walk', 'Severn, select nights to December 28.')],
            kid='At the Annapolis boat parade, count how many boats go by, then count again on the way back. From City Dock you see each one twice.')
HIST_FAQ = [('When is the Annapolis boat parade in 2026?', 'The Eastport Yacht Club Lights Parade is Saturday, December 12, 2026, starting at 6 pm, and runs about two hours around Spa Creek and Annapolis Harbor. It is free to watch from public spots in downtown Annapolis and Eastport.'),
            ('When is the Merriweather Symphony of Lights open in 2026?', 'From November 27, 2026 to January 2, 2027, most nights and every holiday, at Merriweather Post Pavilion in Columbia. The drive through is $25 a car, and there are walk-through nights too.'),
            ('Which towns does this guide cover?', 'Annapolis, Crownsville, Severna Park, Severn, Glen Burnie, Hanover, Gambrills and Stevensville in and near Anne Arundel County, and Columbia, Savage and Ellicott City in Howard County. Baltimore has its own guide.'),
            ('Is Santa at Savage Mill free?', 'Yes. Savage Mill lists the visits as free. Santa and Mrs. Claus are at the mill every Saturday and Sunday through December 20, 2026, from 11 am to 3 pm.')]
EXTRA_SQL = []
