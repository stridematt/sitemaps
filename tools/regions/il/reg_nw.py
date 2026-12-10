from ev_il_all import pick
from reg_il_base import IL, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('nw'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the northwest suburbs are searched for tree lightings and parades that are
# already over (Palatine 447 + 312, Elk Grove Village, Bartlett, Arlington Heights, Long Grove). What is still to come and
# searched by name: Santa at Cabela's in Hoffman Estates ("cabela's santa", "cabelas hoffman estates santa", about 170).
# Schaumburg's town page has 452 impressions, the most of any town here, so the title names Schaumburg.
R = dict(IL, key='northwest-suburbs', lat=42.06, lng=-88.05, path=G.format('northwest-suburbs'), name='Schaumburg and the Northwest Suburbs',
         short='Schaumburg', say='the northwest suburbs', **{'in': 'in Schaumburg and the northwest suburbs'},
         h1='Christmas Events in Schaumburg and the Northwest Suburbs for Kids, Families and Couples (2026)',
         seo_title='Schaumburg Christmas Events 2026 and the Northwest Suburbs',
         seo_desc='Christmas around Schaumburg: free Santa photos at Cabela&rsquo;s, The Christmas Schooner in Arlington Heights, the LEGOLAND Holiday Workshop and more.',
         towns=['Schaumburg', 'Arlington Heights', 'Hoffman Estates', 'South Barrington', 'Wheeling', 'Prospect Heights', 'Buffalo Grove', 'Mount Prospect',
                'Bartlett', 'Hanover Park', 'Streamwood', 'Elk Grove Village', 'Lake Zurich'],
         picks=['santas-wonderland-at-cabelas-hoffman-estates-il', 'the-christmas-schooner-arlington-heights-il',
                'the-holiday-workshop-at-legoland-discovery-center-chicago-schaumburg-il', 'a-christmas-carol-arlington-heights-il',
                'lollipop-lane-wheeling-il', 'frostival-at-the-arlington-heights-historical-museum-il',
                'merry-and-bright-cocoa-crawl-bartlett-il', 'the-real-story-of-christmas-pageant-at-quentin-road-lake-zurich-il',
                'free-photos-with-santa-at-the-arboretum-south-barrington-il', 'holiday-trolley-express-prospect-heights-il',
                'skate-with-santa-at-triphahn-center-hoffman-estates-il', 'winter-around-the-world-at-the-raupp-museum-buffalo-grove-il'],
         nb=nb('northwest-suburbs'),
         faq_events=['santas-wonderland-at-cabelas-hoffman-estates-il', 'the-christmas-schooner-arlington-heights-il',
                     'the-holiday-workshop-at-legoland-discovery-center-chicago-schaumburg-il', 'lollipop-lane-wheeling-il',
                     'merry-and-bright-cocoa-crawl-bartlett-il', 'holiday-trolley-express-prospect-heights-il'])

LEDE = ('The northwest suburbs do a lot of Christmas indoors, which helps in a Chicago December. Santa takes free photos every day at Cabela&rsquo;s in Hoffman Estates, the LEGOLAND Discovery Center in Schaumburg '
        'runs a Holiday Workshop through Christmas Eve, and Metropolis in Arlington Heights stages The Christmas Schooner into January. Outside there is Lollipop Lane in Wheeling, a cocoa crawl in Bartlett '
        'and a lights trolley in Prospect Heights. Every listing was checked with its host, and past events are off the page.')
WHO = [('With our kids', f'An afternoon in Wheeling at <a href="/christmas-events/lollipop-lane-wheeling-il">Lollipop Lane</a>, where the Santa photo is free, then skating with Santa in Hoffman Estates on Sunday.'),
       ('With the grandparents and cousins', 'A matinee of <a href="/christmas-events/the-christmas-schooner-arlington-heights-il">The Christmas Schooner</a> at Metropolis in Arlington Heights, a short walk from the Metra.'),
       ('Just the two of us', 'The <a href="/christmas-events/merry-and-bright-cocoa-crawl-bartlett-il">Merry and Bright Cocoa Crawl</a> through downtown Bartlett on December 12, then dinner nearby.')]
HOW_H = 'How we&rsquo;d use this guide around Schaumburg'
HOW = ['<strong><a href="#find">Pick your town</a></strong>. Schaumburg, Hoffman Estates and South Barrington cluster along I-90; Arlington Heights, Wheeling and Prospect Heights sit to the northeast; Bartlett, Hanover Park and Streamwood to the southwest.',
       '<strong>Tap an event</strong> to see hours, prices, ages and a map, plus a note from us and a calendar button.',
       '<strong>Keep a warm plan.</strong> Cabela&rsquo;s, LEGOLAND and Metropolis are all indoors, so a cold or snowy day still works.']
BIG_P = 'Our twelve for a December around Schaumburg, from Santa at Cabela&rsquo;s to the Schooner on stage. The dates match each organizer&rsquo;s page; open a card for prices and our tip.'
FOUND_WHERE = 'in Schaumburg, Arlington Heights, Hoffman Estates, South Barrington, Wheeling, Prospect Heights, Buffalo Grove, Bartlett and Lake Zurich'
DAYS_H = 'Our perfect Christmas day around Schaumburg, three ways'
DAYS_P = 'A Saturday with our kids, a Sunday with the whole family, and a cozy afternoon for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A museum morning, then Santa in Wheeling', lede='Saturday, December 12, Arlington Heights and Wheeling.',
      stops=[('10 am', 'frostival-at-the-arlington-heights-historical-museum-il', 'Frostival at the Historical Museum', 'Free, 10 am to 12:30 pm.'),
             ('2 pm', 'lollipop-lane-wheeling-il', 'Lollipop Lane', 'A free photo with Santa at Chamber Park, 2 to 5 pm.')],
      x=f'Rather stay near Schaumburg? <a href="#{cid("free-photos-with-santa-at-the-arboretum-south-barrington-il")}" data-card="">Free photos with Santa at The Arboretum</a> in South Barrington run that morning too.'),
 dict(k='family', who='With the whole family', ti='Skating with Santa, then Cabela&rsquo;s', lede='Sunday, December 13, Hoffman Estates.',
      stops=[('11:30 am', 'skate-with-santa-at-triphahn-center-hoffman-estates-il', 'Skate with Santa at Triphahn Center', '$7 a person.'),
             ('Afternoon', 'santas-wonderland-at-cabelas-hoffman-estates-il', 'Santa&rsquo;s Wonderland at Cabela&rsquo;s', 'A free photo with Santa; reserve up to seven days ahead.')],
      x=f'Rather sing? The <a href="#{cid("holiday-sing-along-concert-at-saint-mary-parish-buffalo-grove-il")}" data-card="">Holiday Sing-Along Concert</a> at Saint Mary Parish in Buffalo Grove is free at 3 pm.'),
 dict(k='couple', who='Just the two of us', ti='Cocoa in Bartlett, a show in Arlington Heights', lede='Saturday, December 12, Bartlett, then any Schooner night after.',
      stops=[('11 am', 'merry-and-bright-cocoa-crawl-bartlett-il', 'Merry and Bright Cocoa Crawl', '$10 a ticket with a souvenir mug.'),
             ('Evening', 'the-christmas-schooner-arlington-heights-il', 'The Christmas Schooner', 'Select dates; $49 regular tickets at Metropolis.')],
      x=f'Rather a different stage? <a href="#{cid("the-real-story-of-christmas-pageant-at-quentin-road-lake-zurich-il")}" data-card="">The Real Story of Christmas</a> plays Lake Zurich December 16 to 20.'),
]
TR_H = 'Christmas train rides near Schaumburg'
TR_P = 'The Illinois Railway Museum&rsquo;s Happy Holiday Railway in Union and the Fox River Trolley Museum in South Elgin are both within about 40 minutes west.'
TRAINS = trains('Santa trains near Schaumburg', [TRAIN_ROWS['union'], TRAIN_ROWS['elgin'], TRAIN_ROWS['wheaton']],
                'The Illinois Railway Museum in Union, the trolley in South Elgin and the Metra Santa Express from Wheaton.')
BREAK_H = 'Things to do around Schaumburg with kids December 26 to 30, 2026'
BREAK_P = 'The Christmas Schooner plays into January, and the Raupp Museum in Buffalo Grove opens Winter Around the World over the break.'
BREAK = auto_break(E)
CALM_P = 'Library storytimes in Streamwood and the craft hours at the Raupp Museum are short and small, a good fit for kids who need a quieter outing.'
CALM = auto_calm(E)
NEAR = nb('northwest-suburbs')
HIST = dict(h='The story of Christmas in the northwest suburbs',
            lede='The best-known Christmas story told here is a Chicago one: the schooners that once sailed Christmas trees across Lake Michigan to the city.',
            steps=[('Lake Michigan', 'The Christmas tree ships', 'The Christmas Schooner draws on the real sailors who carried trees to Chicago families each December.'),
                   ('Arlington Heights', 'Metropolis Performing Arts Centre', 'The theater stages the Schooner and A Christmas Carol a short walk from the Metra.'),
                   ('Wheeling', 'Lollipop Lane', 'The historical society and park district put Santa in Chamber Park for free photos over two weekends.'),
                   ('2026', 'This year', 'Cabela&rsquo;s in Hoffman Estates gives a free photo with Santa every day through Christmas Eve.')],
            today=[('Santa&rsquo;s Wonderland at Cabela&rsquo;s', 'daily to December 24.'), ('The Christmas Schooner', 'to January 3.'),
                   ('LEGOLAND Holiday Workshop', 'Schaumburg, to December 24.'), ('Lollipop Lane', 'Wheeling, December 11 to 13.'),
                   ('Holiday Trolley Express', 'Prospect Heights, December 17 and 18.')],
            kid='In Prospect Heights, kids can drop letters in Santa&rsquo;s mailbox at the Gary Morava Recreation Center through December 18.')
HIST_FAQ = [('Is Santa at Cabela&rsquo;s in Hoffman Estates free?', 'Yes. Through December 24 families get a free 4x6 photo with Santa and a free video. Reservations open up to seven days ahead, and walk-ins are welcome when there is room.'),
            ('When is The Christmas Schooner in Arlington Heights?', 'November 24, 2026 to January 3, 2027 at Metropolis Performing Arts Centre. Regular tickets are $49 and student tickets $25.'),
            ('Which towns does this guide cover?', 'Schaumburg, Arlington Heights, Hoffman Estates, South Barrington, Palatine, Wheeling, Prospect Heights, Buffalo Grove, Mount Prospect, Bartlett, Hanover Park, Streamwood, Elk Grove Village and Lake Zurich.'),
            ('What is free at Christmas around Schaumburg?', 'Santa photos at Cabela&rsquo;s and at The Arboretum in South Barrington, Lollipop Lane in Wheeling, Frostival in Arlington Heights and the Holiday Express in Hanover Park are free.')]
EXTRA_SQL = []
