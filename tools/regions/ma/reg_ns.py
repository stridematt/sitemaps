from ev_ma_all import pick
from reg_ma_base import MA, G, nb, cid_for, EVE, TRAIN_LINKS, TRAINS_ALL, TR_X
E = pick('ns'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the North Shore is searched by town and event: Beverly's Santa parade (~700
# impressions, past), Salem's tree lighting (~650, past), the Salem trolley's A Christmas Carol (~120), Castle Hill at the
# Crane Estate (~150; also a Boston guide card), the Marblehead Christmas Walk (24) and the Newburyport stroll (16). "Salem"
# is the name searchers use for the area, so it leads the title. Castle Hill's event page and the Boston guide already hold
# its name, so this guide leads with the Salem trolley instead.
R = dict(MA, key='north-shore', lat=42.6, lng=-70.85, path=G.format('north-shore'), name='Salem and the North Shore',
         short='the North Shore', say='Salem and the North Shore', **{'in': 'in Salem and the North Shore'},
         h1='Christmas Events in Salem and the North Shore for Kids, Families and Couples (2026)',
         seo_title='Salem and North Shore Christmas Events for Kids 2026',
         seo_desc='Christmas events in Salem and the North Shore: A Christmas Carol on the Salem Trolley, Castle Hill, the Port Gingerbread Festival and more, each checked.',
         towns=['Salem', 'Beverly', 'Peabody', 'Ipswich', 'Gloucester', 'Newburyport'],
         picks=['a-christmas-carol-on-the-salem-trolley-ma', 'an-artful-christmas-at-castle-hill-on-the-crane-estate-ipswich-ma', 'port-gingerbread-festival-at-central-congregational-church-newburyport-ma',
                'the-polar-express-with-santa-at-the-cabot-beverly-ma', 'a-christmas-carol-a-musical-ghost-story-beverly-ma', 'through-the-wardrobe-a-winter-wonderland-panto-at-the-firehouse-newburyport-ma',
                'deck-the-hulls-santas-port-of-call-at-the-custom-house-maritime-newburyport-ma', 'middle-street-walk-mrs-claus-and-horse-drawn-wagon-rides-at-sawyer-gloucester-ma',
                'paper-ornaments-drop-in-art-making-at-the-peabody-essex-museum-salem-ma', 'breakfast-at-the-north-pole-at-in-the-game-peabody-ma'],
         nb=nb('north-shore'),
         faq_events=['a-christmas-carol-on-the-salem-trolley-ma', 'an-artful-christmas-at-castle-hill-on-the-crane-estate-ipswich-ma', 'port-gingerbread-festival-at-central-congregational-church-newburyport-ma',
                     'the-polar-express-with-santa-at-the-cabot-beverly-ma', 'a-christmas-carol-a-musical-ghost-story-beverly-ma', 'deck-the-hulls-santas-port-of-call-at-the-custom-house-maritime-newburyport-ma'])

LEDE = ('The North Shore does Christmas in its old harbor towns. In Salem the trolley carries Scrooge through the city and the Peabody Essex Museum has the kids folding paper ornaments, '
        'Castle Hill in Ipswich dresses its Great House in Monet and Van Gogh, and Newburyport fills a church with gingerbread ships and lighthouses. Beverly has The Polar Express with Santa and a musical Christmas Carol. '
        'We checked every event here on its host&rsquo;s page, so this guide lists only what is still to come.')
WHO = [('With our kids', f'Free gingerbread at the <a href="/christmas-events/port-gingerbread-festival-at-central-congregational-church-newburyport-ma">Port Gingerbread Festival</a>, then Santa on Brown Square.'),
       ('With the grandparents and cousins', 'Pajamas and Santa at <a href="/christmas-events/the-polar-express-with-santa-at-the-cabot-beverly-ma">The Polar Express at The Cabot</a>.'),
       ('Just the two of us', 'An evening hour at <a href="/christmas-events/an-artful-christmas-at-castle-hill-on-the-crane-estate-ipswich-ma">An Artful Christmas at Castle Hill</a>, then dinner in Ipswich.')]
HOW_H = 'How we&rsquo;d plan a North Shore Christmas with this guide'
HOW = ['<strong><a href="#find">Sort with the filters</a></strong>. The North Shore runs from Peabody to Newburyport, so pick a town first; Weekend shows what runs on Saturday and Sunday.',
       '<strong>Open an event</strong> for times, prices, ages and a map. A short note for parents from us sits inside each one, with a calendar button below it.',
       '<strong>Book the shows early.</strong> The Salem trolley, The Polar Express at The Cabot and Castle Hill&rsquo;s timed entry all sell out, and Saturday, December 12 is the busiest day on the list.']
BIG_P = 'The ten we would build a North Shore December around, from Salem to Newburyport. Every date is confirmed on the host&rsquo;s own page. Tap one for times, cost and a parent tip.'
FOUND_WHERE = 'in Salem, Beverly, Peabody, Ipswich, Gloucester and Newburyport'
DAYS_H = 'Our perfect Christmas day on the North Shore, three ways'
DAYS_P = 'One Saturday and two Sundays: Newburyport and Gloucester with our kids, Beverly with the whole family, and Salem for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Gingerbread, a panto and Santa in Newburyport', lede='Saturday, December 12, Newburyport.',
      stops=[('11 am', 'port-gingerbread-festival-at-central-congregational-church-newburyport-ma', 'Port Gingerbread Festival', 'Free; vote for the People&rsquo;s Choice, then Santa on Brown Square until 2.'),
             ('3 pm', 'through-the-wardrobe-a-winter-wonderland-panto-at-the-firehouse-newburyport-ma', 'Through the Wardrobe at the Firehouse', 'The 3 pm panto at the Firehouse Center for the Arts.')],
      x=f'Rather ride a wagon? The <a href="#{cid("middle-street-walk-mrs-claus-and-horse-drawn-wagon-rides-at-sawyer-gloucester-ma")}" data-card="">Middle Street Walk</a> in Gloucester has free wagon rides that day.'),
 dict(k='family', who='With the whole family', ti='Breakfast with Santa, then The Polar Express', lede='Sunday, December 13, Peabody and Beverly.',
      stops=[('9:30 am', 'breakfast-at-the-north-pole-at-in-the-game-peabody-ma', 'Breakfast at the North Pole', 'Santa at In The Game Peabody until 11:30.'),
             ('Later', 'the-polar-express-with-santa-at-the-cabot-beverly-ma', 'The Polar Express at The Cabot', 'Pajamas, Santa, games and the film on the big screen.')],
      x=f'Older kids in the group? <a href="#{cid("a-christmas-carol-a-musical-ghost-story-beverly-ma")}" data-card="">A Christmas Carol at North Shore Music Theatre</a> plays through December 23.'),
 dict(k='couple', who='Just the two of us', ti='A Christmas Carol on the trolley and dinner in Salem', lede='Any evening through December 23. We&rsquo;d book the sitter early.',
      stops=[('Evening', 'a-christmas-carol-on-the-salem-trolley-ma', 'A Christmas Carol on the Salem Trolley', 'The 40th season of the trolley&rsquo;s Christmas Carol, from Wharf Street.'),
             ('After', '', 'Dinner in downtown Salem', 'Wharf Street is a short walk from the restaurants on Pickering Wharf.')],
      x=f'Rather see a house? <a href="#{cid("an-artful-christmas-at-castle-hill-on-the-crane-estate-ipswich-ma")}" data-card="">Castle Hill</a> has timed entry on Friday, December 11, from 4 to 6.'),
]
TR_H = 'Christmas train rides near the North Shore'
TR_P = 'There is no Christmas train on the North Shore itself. The closest are south of Boston, at Edaville in Carver and on the Cape Cod Central in Buzzards Bay.'
TRAINS = [TRAINS_ALL]
BREAK_H = 'Things to do on the North Shore with kids December 26 to 30, 2026'
BREAK_P = 'Most of the shows here end before Christmas, but a few things carry on into the week after.'
BREAK = [('Weekends through December 27', [('paper-ornaments-drop-in-art-making-at-the-peabody-essex-museum-salem-ma', 'drop-in art making at PEM, Fridays to Sundays, with museum admission.')]),
         ('Through December 30', [('an-artful-christmas-at-castle-hill-on-the-crane-estate-ipswich-ma', 'more dates on the Trustees&rsquo; page for the decorated Great House.')])]
CALM_P = 'None of the hosts here bill an event as sensory friendly. The drop-in programs let you come and go, and the gingerbread exhibit is quiet in the morning.'
CALM = [('Come and go', [('deck-the-hulls-santas-port-of-call-at-the-custom-house-maritime-newburyport-ma', 'a free drop-in afternoon, no fixed start.'),
                         ('paper-ornaments-drop-in-art-making-at-the-peabody-essex-museum-salem-ma', 'two hours of drop-in crafts on Saturday.')]),
        ('Quiet hours', [('port-gingerbread-festival-at-central-congregational-church-newburyport-ma', 'Saturday from 11 am, before the afternoon crowd.')])]
NEAR = nb('north-shore')
HIST = dict(h='The story of Christmas on the North Shore',
            lede='Some North Shore traditions are older than the parents who bring their kids. The Salem trolley&rsquo;s Christmas Carol is in its 40th season, and Gloucester&rsquo;s Middle Street Walk in its 28th year.',
            steps=[('40 seasons', 'A Christmas Carol on the Salem Trolley', 'The Salem Trolley has told Dickens&rsquo; story on board, with Scrooge along for the ride, for 40 seasons.'),
                   ('28 years', 'The Middle Street Walk', 'Gloucester celebrates historic Middle Street, &ldquo;Where the Past is Present,&rdquo; every December, with free horse drawn wagon rides.'),
                   ('Tradition', 'Christmas at Castle Hill', 'The Trustees call a Christmas visit to Castle Hill a time-honored tradition; this year the rooms follow great painters.'),
                   ('2026', 'This year', 'The Port Gingerbread Festival raises money for Nourishing the North Shore, and The Cabot&rsquo;s Polar Express supports the Isabella Marino Charitable Fund.')],
            today=[('A Christmas Carol on the Salem Trolley', 'Dickens on wheels through December 23.'), ('An Artful Christmas at Castle Hill', 'the Great House decorated in the style of famous painters.'),
                   ('Port Gingerbread Festival', 'a free gingerbread exhibit in Newburyport, December 11 to 13.'), ('The Polar Express at The Cabot', 'Santa, pajamas and the film, December 13.')],
            kid='At the Custom House in Newburyport, kids can mail their wish list straight to the North Pole from the museum.')
HIST_FAQ = [('When is A Christmas Carol on the Salem Trolley in 2026?', 'Through December 23, 2026, leaving from Timeless Life Treasures at 68 Wharf Street in Salem. Tickets are $36 and shows sell out, so the trolley company asks riders to book ahead and arrive 15 minutes early.'),
            ('Is the Port Gingerbread Festival free?', 'Yes. Admission is free, with donations to Nourishing the North Shore. It is open December 11 (4 to 7 pm), 12 (11 am to 6 pm) and 13 (noon to 4 pm) at Central Congregational Church in Newburyport.'),
            ('Which towns does this guide cover?', 'Salem, Beverly, Peabody, Lynn, Swampscott, Marblehead, Danvers, Gloucester, Rockport, Ipswich, Newburyport and the towns around them. Boston and the Merrimack Valley have their own guides.'),
            ('Is there a Christmas train near Salem?', 'Not on the North Shore. The closest are Edaville&rsquo;s Winter Wonderland in Carver and THE POLAR EXPRESS on the Cape Cod Central in Buzzards Bay, both south of Boston.')]
EXTRA_SQL = []
