from ev_sc_all import pick
from reg_sc_base import SC, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('gs'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Myrtle Beach town page is the most searched in South Carolina (816
# impressions, 19 clicks at 10.9), with its weekend page at 394 and North Myrtle Beach's at 152; the Grand Strand has 13
# upcoming events, under the 15-event floor, and that demand is why it has a guide of its own. Its events' own pages rank:
# Rivertown Christmas and Living Windows in Conway (306 impressions, 9 clicks at 7.2), the Great Christmas Light Show in Little
# River (229, 5 clicks at 7.1), the Merry Myrtle Festival (74, 6 clicks at 5.4); they keep their searches (guideSkip). "conway
# christmas parade 2026" (89) and "north myrtle beach christmas parade 2026" (35) are small, and the second parade is over, so
# no parade word. "Myrtle Beach" leads the title; the guide leads with Nights of a Thousand Candles at Brookgreen Gardens (new
# page, nothing of ours ranks for it), the weekend page with Winter Wonderland at The Beach.
R = dict(SC, key='grand-strand', lat=33.75, lng=-78.85, path=G.format('grand-strand'), name='Myrtle Beach and the Grand Strand',
         short='Myrtle Beach', say='Myrtle Beach and the Grand Strand', **{'in': 'in Myrtle Beach and the Grand Strand'},
         h1='Christmas Events in Myrtle Beach and the Grand Strand for Kids, Families and Couples (2026)',
         seo_title='Myrtle Beach Christmas Events 2026: Lights, Shows and Santa',
         seo_desc='Christmas events in Myrtle Beach, North Myrtle Beach, Conway and Murrells Inlet: Nights of a Thousand Candles, Winter Wonderland at The Beach and Christmas shows, each checked.',
         towns=['Myrtle Beach', 'North Myrtle Beach', 'Little River', 'Conway', 'Murrells Inlet'],
         picks=['nights-of-a-thousand-candles-at-brookgreen-gardens-murrells-inlet-sc', 'winter-wonderland-at-the-beach-myrtle-beach-sc', 'the-great-christmas-light-show-little-river-sc',
                'merry-myrtle-festival-myrtle-beach-sc', 'conway-chamber-of-commerce-christmas-parade-sc', 'rivertown-christmas-celebration-and-living-windows-conway-sc',
                'the-carolina-opry-christmas-special-myrtle-beach-sc', 'christmas-at-pirates-voyage-dinner-and-show-myrtle-beach-sc', 'frosty-and-friends-kids-cruise-north-myrtle-beach-sc',
                'ripleys-festival-of-trees-myrtle-beach-sc', 'holiday-golf-cart-parade-at-barefoot-landing-north-myrtle-beach-sc', 'christmas-on-main-north-myrtle-beach-sc'],
         nb=nb('grand-strand'),
         faq_events=['nights-of-a-thousand-candles-at-brookgreen-gardens-murrells-inlet-sc', 'winter-wonderland-at-the-beach-myrtle-beach-sc', 'the-great-christmas-light-show-little-river-sc',
                     'merry-myrtle-festival-myrtle-beach-sc', 'conway-chamber-of-commerce-christmas-parade-sc', 'frosty-and-friends-kids-cruise-north-myrtle-beach-sc'])

LEDE = ('Christmas on the Grand Strand is a beach town in winter clothes. The Boardwalk lights up every night through January 2 for Winter Wonderland at The Beach, the Merry Myrtle Festival brings sleigh races and Santa&rsquo;s Workshop to Plyler Park on December 11 and 12, and the Conway Chamber of Commerce parade fills downtown Conway at 10 am on December 12. '
        'Down in Murrells Inlet, Brookgreen Gardens lights its paths for Nights of a Thousand Candles on select evenings into January, and up in Little River the Great Christmas Light Show runs two miles of displays with Santa&rsquo;s Village at the end. The theaters run Christmas shows most nights, and Ripley&rsquo;s Aquarium at Broadway at the Beach fills with decorated trees. '
        'Each one was confirmed on the host&rsquo;s own page, and events that are already over have been taken off.')
WHO = [('With our kids', 'The <a href="/christmas-events/the-great-christmas-light-show-little-river-sc">Great Christmas Light Show</a> from the car seat, then the boardwalk to Santa&rsquo;s Village for s&rsquo;mores.'),
       ('With the grandparents and cousins', 'The <a href="/christmas-events/the-carolina-opry-christmas-special-myrtle-beach-sc">Carolina Opry Christmas Special</a> at a 1 pm matinee, with the horse-drawn sleigh on stage.'),
       ('Just the two of us', 'A candlelit evening walk at <a href="/christmas-events/nights-of-a-thousand-candles-at-brookgreen-gardens-murrells-inlet-sc">Nights of a Thousand Candles</a> at Brookgreen Gardens.')]
HOW_H = 'How we&rsquo;d plan a Grand Strand Christmas with this guide'
HOW = ['<strong><a href="#find">Narrow it by town</a></strong>. Along US 17, Murrells Inlet and Brookgreen in the south, Myrtle Beach in the middle, North Myrtle Beach and Little River near the state line, and Conway inland on US 501.',
       '<strong>Open a card</strong> for its times, price, ages, a map and our parent note. We only say free when the host does; otherwise the card says no price was listed.',
       '<strong>Keep the shows for a rainy night.</strong> The theater shows and Ripley&rsquo;s Festival of Trees are indoors, so we would save them for a wet evening and spend the dry ones on the lights.']
BIG_P = 'Twelve we would build a Grand Strand December around, from the Boardwalk to the gardens at Murrells Inlet. Each host gave the dates; tap a card for the price and our note.'
FOUND_WHERE = 'in Myrtle Beach, North Myrtle Beach, Little River, Conway and Murrells Inlet'
DAYS_H = 'Our perfect Christmas day on the Grand Strand, three ways'
DAYS_P = 'A parade and the Boardwalk with our kids, the light show with the whole family, and the candlelit gardens for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A morning parade, an evening on the Boardwalk', lede='Saturday, December 12, Conway and Myrtle Beach.',
      stops=[('10 am', 'conway-chamber-of-commerce-christmas-parade-sc', 'Conway Christmas Parade', 'Free to watch downtown; a morning parade skips the cold of an evening one.'),
             ('5 pm', 'merry-myrtle-festival-myrtle-beach-sc', 'Merry Myrtle Festival', 'Free in Plyler Park, with sleigh races and Santa&rsquo;s Workshop on Saturday.')],
      x=f'On a weeknight instead? <a href="#{cid("winter-wonderland-at-the-beach-myrtle-beach-sc")}" data-card="">Winter Wonderland at The Beach</a> lights the Boardwalk from 5 to 9 pm every night.'),
 dict(k='family', who='With the whole family', ti='A riverboat morning, a night of lights', lede='Saturday, December 19, North Myrtle Beach and Little River.',
      stops=[('11:30 am', 'frosty-and-friends-kids-cruise-north-myrtle-beach-sc', 'Frosty and Friends Kids Cruise', 'On the Barefoot Queen riverboat on the Intracoastal Waterway; the two inside decks are heated.'),
             ('5:30 pm', 'the-great-christmas-light-show-little-river-sc', 'The Great Christmas Light Show', '$25 a car at the gate on village nights; park after the drive and walk to Santa&rsquo;s Village.')],
      x=f'Rainy? <a href="#{cid("ripleys-festival-of-trees-myrtle-beach-sc")}" data-card="">Ripley&rsquo;s Festival of Trees</a> is indoors at the aquarium, 9 am to 7 pm.'),
 dict(k='couple', who='Just the two of us', ti='Candles in the gardens', lede='Friday, December 18, Murrells Inlet. We&rsquo;d book the sitter early.',
      stops=[('4 pm', 'nights-of-a-thousand-candles-at-brookgreen-gardens-murrells-inlet-sc', 'Nights of a Thousand Candles', 'Timed tickets at Brookgreen Gardens, 4 to 9 pm, with food trucks on site.')],
      x=f'Rather a show? <a href="#{cid("the-carolina-opry-christmas-special-myrtle-beach-sc")}" data-card="">The Carolina Opry Christmas Special</a> starts at 7 pm on Kings Highway.'),
]
TR_H = 'Christmas train rides on the Grand Strand'
TR_P = 'The Santa Express is a small train at North Myrtle Beach&rsquo;s Santa&rsquo;s Village, beside the Great Christmas Light Show, $3 a rider on most nights to December 30. The South Carolina Railroad Museum&rsquo;s Santa trains in Winnsboro are a longer drive.'
TRAINS = trains('Santa trains near Myrtle Beach', ['nmb', 'npe', 'twi'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do on the Grand Strand with kids December 26 to 30, 2026'
BREAK_P = 'The week after Christmas is a good time here: the Boardwalk lights run to January 2, Brookgreen reopens its candle nights December 29 to January 3, and the light show in Little River goes to December 30.'
BREAK = auto_break(E)
CALM_P = 'For a quieter outing, the Frosty and Friends kids cruise on the Barefoot Queen sails at 11:30 am on heated decks, and Ripley&rsquo;s Festival of Trees is indoors.'
CALM = auto_calm(E) or [('Small and short', [('frosty-and-friends-kids-cruise-north-myrtle-beach-sc', 'a late morning kids cruise on a heated riverboat.'),
                                             ('ripleys-festival-of-trees-myrtle-beach-sc', 'decorated trees inside the aquarium, good on a cold day.')])]
NEAR = nb('grand-strand')
HIST = dict(h='The story of Christmas on the Grand Strand',
            lede='The Grand Strand turns its summer places into Christmas ones: the Boardwalk and Plyler Park, the theaters on Kings Highway, a sports complex in Little River and the gardens at Murrells Inlet.',
            steps=[('The Boardwalk', 'Winter Wonderland at The Beach', 'About six weeks of palm trees wrapped in snowflakes and lights from Ocean Boulevard to the pier, free to walk.'),
                   ('Little River', 'The Great Christmas Light Show', 'A two mile drive past more than 500 displays, some 55 feet tall, with Santa&rsquo;s Village at the end.'),
                   ('Murrells Inlet', 'Nights of a Thousand Candles', 'Brookgreen Gardens&rsquo; candlelit evenings among its sculpture and gardens.'),
                   ('2026', 'This year', 'The Merry Myrtle Festival returns to Plyler Park on December 11 and 12.')],
            today=[('Winter Wonderland at The Beach', 'Nightly to January 2, 5 to 9 pm.'), ('Merry Myrtle Festival', 'December 11 and 12, 5 to 8 pm.'),
                   ('Conway Christmas Parade', 'Saturday, December 12, 10 am.'), ('The Great Christmas Light Show', 'Nightly to December 30, closed Christmas Day.'),
                   ('Nights of a Thousand Candles', 'Select evenings to January 3, 4 to 9 pm.')],
            kid='On the light show drive, count the displays taller than your house; some of them are 55 feet high.')
HIST_FAQ = [('When are Nights of a Thousand Candles at Brookgreen Gardens in 2026?', 'Select evenings from 4 to 9 pm: December 11 to 13, 16 to 20 and 29 to 31, and January 1 to 3, 2027. Brookgreen lists adult tickets at $35 or $40 and children 4 to 12 at $15 or $20, depending on the night.'),
            ('When is the Great Christmas Light Show in Little River?', 'Nightly through December 30, 2026, closed Christmas Day. Standard vehicles pay $25 on Santa&rsquo;s Village nights at the gate; there are no online tickets.'),
            ('Which towns does this guide cover?', 'Myrtle Beach, North Myrtle Beach, Little River, Conway and Murrells Inlet. Charleston and Columbia have their own guides.'),
            ('Is there a Christmas train in Myrtle Beach?', 'Yes, a small one: the Santa Express Train Ride at North Myrtle Beach&rsquo;s Santa&rsquo;s Village, $3 a rider, on most nights to December 30. Our South Carolina train guide has it and the Winnsboro Santa trains.')]
EXTRA_SQL = []
