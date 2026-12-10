from ev_in_all import pick
from reg_in_base import IN, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('hc'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): Hamilton County is searched town by town. The Fishers town page had 161
# impressions (9 clicks), Westfield 99 plus its weekend page, Zionsville 63, Carmel 46 plus its weekend page; "westfield tree
# lighting" (288 with 2026, 6 clicks) and "carmel tree lighting 2026" (38) are past. The Reindeer Express ride page ranks
# (981 impressions, 14 clicks at 8.8) and keeps the train (guideSkip), as do the Indianapolis guide's own leads. "Fishers"
# leads the title; the guide leads with the Carmel Christkindlmarkt, the weekend page with the Forest of Lights in Noblesville.
R = dict(IN, key='hamilton-county', lat=40.0, lng=-86.07, path=G.format('hamilton-county'), name='Carmel, Fishers and Hamilton County',
         short='Fishers', say='Carmel, Fishers and Hamilton County', **{'in': 'in Carmel, Fishers and Hamilton County'},
         h1='Christmas Events in Carmel, Fishers and Hamilton County for Kids, Families and Couples (2026)',
         seo_title='Fishers, Carmel and Noblesville Christmas Events 2026',
         seo_desc='Christmas events in Fishers, Carmel, Noblesville, Westfield and Zionsville: the Carmel Christkindlmarkt, the Forest of Lights and free Santa visits, each checked.',
         towns=['Carmel', 'Fishers', 'Noblesville', 'Westfield', 'Zionsville', 'Whitestown', 'McCordsville'],
         picks=['carmel-christkindlmarkt-at-carter-green-in', 'gaylor-electric-forest-of-lights-at-forest-park-noblesville-in', 'the-ice-ribbon-at-grand-junction-plaza-westfield-in',
                'santa-house-on-the-noblesville-square-in', 'reindeer-express-at-nickel-plate-express-noblesville-in', 'breakfast-with-santa-at-conner-prairie-fishers-in',
                'lights-over-seminary-at-seminary-park-noblesville-in', 'the-nutcracker-zionsville-in', 'santas-workshop-at-main-street-park-in-whitestown-in',
                'vip-christmas-celebration-for-families-with-special-needs-zionsville-in', 'sensory-santa-at-bierman-autism-centers-westfield-in',
                'santas-craft-workshop-at-parlor-doughnuts-fishers-in'],
         nb=nb('hamilton-county'),
         faq_events=['carmel-christkindlmarkt-at-carter-green-in', 'gaylor-electric-forest-of-lights-at-forest-park-noblesville-in', 'the-ice-ribbon-at-grand-junction-plaza-westfield-in',
                     'santa-house-on-the-noblesville-square-in', 'breakfast-with-santa-at-conner-prairie-fishers-in', 'sensory-santa-at-bierman-autism-centers-westfield-in'])

LEDE = ('North of Indianapolis, the Christmas season runs on squares and plazas. The Carmel Christkindlmarkt fills Carter Green with German market huts until Christmas Eve, the Ice Ribbon winds through Grand Junction Plaza in Westfield into January, and Santa keeps his 63rd season in the Old Sheriff&rsquo;s Residence on the Noblesville square. '
        'Noblesville also has two free light walks, the new Forest of Lights in Forest Park and Lights Over Seminary downtown, and the Reindeer Express leaves Forest Park by train. Conner Prairie in Fishers serves breakfast with Santa on December weekends. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'An evening walk through the free <a href="/christmas-events/gaylor-electric-forest-of-lights-at-forest-park-noblesville-in">Forest of Lights</a> in Noblesville.'),
       ('With the grandparents and cousins', 'A slow afternoon at the <a href="/christmas-events/carmel-christkindlmarkt-at-carter-green-in">Carmel Christkindlmarkt</a>, free to walk in, with the Ice Ribbon a short drive north.'),
       ('Just the two of us', 'A skate on the <a href="/christmas-events/the-ice-ribbon-at-grand-junction-plaza-westfield-in">Ice Ribbon</a> in Westfield, then dinner nearby.')]
HOW_H = 'How we&rsquo;d plan a Hamilton County Christmas with this guide'
HOW = ['<strong><a href="#find">Use the town filter</a></strong>. Carmel sits right above Indianapolis, Fishers is to its east, Westfield and Noblesville are a few miles farther north, and Zionsville and Whitestown are west across US 421.',
       '<strong>Open a card</strong> for its times, cost, ages, a map and our note. Free means the host says free; &ldquo;no price listed&rdquo; means the host did not say.',
       '<strong>Make Noblesville one evening.</strong> Santa House on the square, Lights Over Seminary a few blocks away and the Forest of Lights in Forest Park are all within a short drive of each other.']
BIG_P = 'Twelve we would build a Hamilton County December around, from the market in Carmel to the lights and the train in Noblesville. Dates come from each host; tap a card for prices and our note.'
FOUND_WHERE = 'in Carmel, Fishers, Noblesville, Westfield and Zionsville'
DAYS_H = 'Our perfect Christmas day in Carmel, Fishers and Noblesville, three ways'
DAYS_P = 'A Santa and lights Saturday with our kids, a Sunday at the market with the whole family, and a skating night for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa on the square, lights in the park', lede='Saturday, December 12, Noblesville.',
      stops=[('Noon', 'santa-house-on-the-noblesville-square-in', 'Santa House on the Square', 'The Hamilton County Historical Society&rsquo;s Santa House in the Old Sheriff&rsquo;s Residence, noon to 5.'),
             ('5 pm', 'gaylor-electric-forest-of-lights-at-forest-park-noblesville-in', 'Forest of Lights', 'A free walking trail of lights in Forest Park, open nightly 5 to 9.')],
      x=f'Rather a breakfast? <a href="#{cid("breakfast-with-santa-at-conner-prairie-fishers-in")}" data-card="">Breakfast with Santa at Conner Prairie</a> has seatings at 8:30 and 11:30 that morning.'),
 dict(k='family', who='With the whole family', ti='A market afternoon in Carmel', lede='Sunday, December 13, Carmel and Fishers.',
      stops=[('10 am', 'santas-craft-workshop-at-parlor-doughnuts-fishers-in', 'Santa&rsquo;s Craft Workshop', 'A 30-minute craft and Santa photo slot at Parlor Doughnuts in Fishers.'),
             ('Afternoon', 'carmel-christkindlmarkt-at-carter-green-in', 'Carmel Christkindlmarkt', 'Free to walk in at Carter Green; the hours are on its card.')],
      x=f'Need a quiet visit? <a href="#{cid("sensory-santa-at-bierman-autism-centers-westfield-in")}" data-card="">Sensory Santa</a> in Westfield is free on Saturday morning, December 12.'),
 dict(k='couple', who='Just the two of us', ti='Skating and lights in Westfield and Noblesville', lede='Friday, December 11, Westfield and Noblesville. We&rsquo;d book the sitter early.',
      stops=[('Evening', 'the-ice-ribbon-at-grand-junction-plaza-westfield-in', 'The Ice Ribbon', '90-minute sessions with skates included, $10 a person plus fees.'),
             ('After', 'lights-over-seminary-at-seminary-park-noblesville-in', 'Lights Over Seminary', 'A short drive to Seminary Park; the lights stay on until 11.')],
      x=f'Rather ride a train? The <a href="#{cid("reindeer-express-at-nickel-plate-express-noblesville-in")}" data-card="">Reindeer Express</a> leaves Forest Park on select December dates.'),
]
TR_H = 'Christmas train rides near Carmel and Fishers'
TR_P = 'The Reindeer Express leaves Hobbs Station in Noblesville&rsquo;s Forest Park on select dates to December 23, and the Snowfall Express runs inside the Indiana State Museum downtown. Both are on our Indiana train guide.'
TRAINS = trains(['noblesville', 'snowfall', 'frenchlick', 'pleasantlake'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Carmel, Fishers and Noblesville with kids December 26 to 30, 2026'
BREAK_P = 'The Ice Ribbon stays open into January with longer winter break hours, and the light trails in Noblesville run through December 31.'
BREAK = auto_break(E)
CALM_P = 'For a calmer visit, Bierman Autism Centers in Westfield holds a free Sensory Santa on December 12, and the Zionsville library&rsquo;s VIP Christmas Celebration on December 11 is planned for families with special needs.'
CALM = auto_calm(E)
NEAR = nb('hamilton-county')
HIST = dict(h='The story of Christmas in Hamilton County',
            lede='Hamilton County&rsquo;s Christmas is built around its old courthouse squares and new plazas, from a Santa House in its 63rd season to a skating ribbon through Westfield&rsquo;s Grand Junction Plaza.',
            steps=[('63 seasons', 'Santa House on the Square', 'The Hamilton County Historical Society opens Santa&rsquo;s house in the Old Sheriff&rsquo;s Residence and Jail on the Noblesville square.'),
                   ('Carter Green', 'The Christkindlmarkt', 'Carmel&rsquo;s German style market sets up between The Tarkington and the Palladium through Christmas Eve.'),
                   ('Westfield', 'The Ice Ribbon', 'A skating ribbon through Grand Junction Plaza, open into January.'),
                   ('2026', 'This year', 'Noblesville opens its first Forest of Lights, a free walking trail in Forest Park.')],
            today=[('Carmel Christkindlmarkt', 'To December 24 at Carter Green.'), ('Forest of Lights', 'Nightly to December 31, 5 to 9 pm, free.'),
                   ('Santa House', 'Select days to December 24 on the Noblesville square.'), ('The Ice Ribbon', 'To January 2, 2027.'),
                   ('Lights Over Seminary', 'Nightly to December 31, 5 to 11 pm.')],
            kid='At the Santa House, ask Santa how long he has been visiting the old jail on the square.')
HIST_FAQ = [('When is the Carmel Christkindlmarkt in 2026?', 'From November 21 to December 24, 2026, at Carter Green. Admission is free; the market&rsquo;s hours are on its card.'),
            ('Where is the Forest of Lights in Noblesville?', 'In Forest Park. Noblesville Parks opens the free walking trail nightly from 5 to 9 pm, November 27 to December 31, 2026.'),
            ('Which towns does this guide cover?', 'Carmel, Fishers, Noblesville, Westfield, Zionsville, Whitestown and McCordsville. Indianapolis has its own guide.'),
            ('Is there a Christmas train near Carmel?', 'The Reindeer Express runs from Hobbs Station in Forest Park, Noblesville, on select dates to December 23. It is on our Indiana train guide.')]
EXTRA_SQL = []
