from ev_fin_all import pick
from reg_fin_base import FL, G, STATE, CITY, NAME, cid_for, EVE, TRAIN_LINKS, TR_X, trains
# St. Augustine and Palm Coast (Florida pass 2, Dec 10 2026; docs/florida-regions.md "Pass 2"; Matt approved at 18:05):
# St. Augustine, St. Augustine Beach, Hastings, Palm Coast, Bunnell and East Palatka. 15 cards (Nights of Lights is the
# Jacksonville guide's card too, the same event page).
E = pick('st-augustine-area'); cid = cid_for(E)
STA = G.format('st-augustine')

# Search Console (GW, 28 days to Dec 10 2026): the St. Augustine town page is below our top 1,500 pages; the area's searches are
# the past Christmas parade (about 400 across variants), Nights of Lights (the Jacksonville guide's landmark, so it stays out of
# this guide's description, guideSkip) and the Palm Coast tree lighting (past). "st augustine christmas boat parade 2026" (20 at
# 10.5) has no page of ours winning it, so the weekend page leads with the Holiday Regatta of Lights; the guide with the Ancient
# City Farmstead Christmas Experience.
R = dict(FL, key='st-augustine-area', lat=29.75, lng=-81.3, path=STA, name='St. Augustine and Palm Coast',
         short='St. Augustine', say='St. Augustine and Palm Coast', **{'in': 'in St. Augustine and Palm Coast'},
         h1='Christmas Events in St. Augustine and Palm Coast for Kids, Families and Couples (2026)',
         seo_title='St. Augustine Christmas Events 2026: Regatta, Farmstead, Palm Coast',
         seo_desc='Christmas in St. Augustine for kids: the Holiday Regatta of Lights, the Ancient City Farmstead tree, Villa Zorayda by candlelight and Palm Coast&rsquo;s parade.',
         towns=['St. Augustine', 'Hastings', 'Palm Coast', 'Bunnell', 'East Palatka'],
         picks=['christmas-experience-at-ancient-city-farmstead-st-augustine-fl', 'holiday-regatta-of-lights-st-augustine-fl', 'st-augustine-nights-of-lights-fl',
                'the-christmas-market-st-augustine-fl', 'candlelight-tours-at-villa-zorayda-museum-st-augustine-fl', 'the-nutcracker-by-saint-augustine-ballet-st-augustine-fl',
                'una-noche-de-navidad-and-las-posadas-at-mission-nombre-de-dios-st-augustine-fl', 'starlight-parade-palm-coast-fl', 'holiday-market-at-st-augustine-beach-fl',
                'putnams-festival-of-lights-at-putnam-county-fairgrounds-east-palatka-fl', 'hastings-hometown-christmas-parade-fl', 'holiday-evening-tours-at-villa-zorayda-museum-st-augustine-fl'],
         nb=[(STATE, 'Florida'), (CITY['jacksonville'], NAME['jacksonville']), (CITY['port-orange'], NAME['port-orange']), (CITY['gainesville'], NAME['gainesville'])],
         faq_events=['christmas-experience-at-ancient-city-farmstead-st-augustine-fl', 'holiday-regatta-of-lights-st-augustine-fl', 'the-christmas-market-st-augustine-fl',
                     'candlelight-tours-at-villa-zorayda-museum-st-augustine-fl', 'starlight-parade-palm-coast-fl', 'the-nutcracker-by-saint-augustine-ballet-st-augustine-fl'],
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Every event we checked in St. Augustine, Palm Coast, Hastings and East Palatka is below; '
                     '<a href="' + CITY['jacksonville'] + '">Jacksonville</a> is about 45 minutes north, and the rest of the state is in our '
                     '<a href="' + STATE + '">Florida Christmas events guide</a>.</p>'))

LEDE = ('St. Augustine spends December under more than 3 million white lights: Nights of Lights fills the historic downtown every evening into January. '
        'Around it, the Colonial Quarter holds a Christmas Market nightly to Christmas Eve, Villa Zorayda opens for candlelight and evening tours, and on Saturday, December 12 the Holiday Regatta of Lights sails across Matanzas Bay while Mission Nombre de Dios keeps Las Posadas. '
        'Out on the farm, Ancient City Farmstead raises a tree over 50 feet tall for its third Christmas Experience, and down the coast Palm Coast&rsquo;s Starlight Parade steps off the same Saturday. We read every listing on its organizer&rsquo;s own page.')
WHO = [('With our kids', 'Santa&rsquo;s Workshop and the tall tree at the <a href="/christmas-events/christmas-experience-at-ancient-city-farmstead-st-augustine-fl">Ancient City Farmstead Christmas Experience</a>.'),
       ('With the grandparents and cousins', 'The <a href="/christmas-events/holiday-regatta-of-lights-st-augustine-fl">Holiday Regatta of Lights</a> from the bayfront, free, then the downtown lights.'),
       ('Just the two of us', 'An evening <a href="/christmas-events/candlelight-tours-at-villa-zorayda-museum-st-augustine-fl">candlelight tour of Villa Zorayda</a> on King Street.')]
HOW_H = 'How we&rsquo;d plan a St. Augustine Christmas with this guide'
HOW = ['<strong><a href="#find">Use the town filter</a></strong>. Downtown St. Augustine, the bayfront and Villa Zorayda are a walk apart, St. Augustine Beach is across the bridge, and Palm Coast is about 30 minutes south.',
       '<strong>Park once downtown.</strong> The lights, the Colonial Quarter market and the museum tours are all on foot; we would arrive before dusk on a weekend.',
       '<strong>Book the timed tickets.</strong> Villa Zorayda&rsquo;s tours, the Farmstead and the ballet sell by date and time; the regatta, the lights and the beach market are free.']
BIG_P = 'Twelve we would plan a St. Augustine December around, from Matanzas Bay to the farm and Palm Coast. Every date is the host&rsquo;s own; open a card for hours, prices and our note.'
FOUND_WHERE = 'in St. Augustine, St. Augustine Beach, Hastings, Palm Coast, Bunnell and East Palatka'
DAYS_H = 'Our Christmas days around St. Augustine, three ways'
DAYS_P = 'The farm and the bay with our kids, a Palm Coast parade with the whole family, and a candlelit museum for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A farmstead, then boats on the bay', lede='Saturday, December 12, St. Augustine.',
      stops=[('4:30 pm', 'christmas-experience-at-ancient-city-farmstead-st-augustine-fl', 'Christmas Experience at Ancient City Farmstead', 'Santa&rsquo;s Workshop and the tree over 50 feet tall.'),
             ('6 pm', 'holiday-regatta-of-lights-st-augustine-fl', 'Holiday Regatta of Lights', 'Free, on Matanzas Bay, to 7:30.'),
             ('After', 'st-augustine-nights-of-lights-fl', 'Nights of Lights', 'Downtown&rsquo;s white lights, free, every evening.')],
      x=f'At the beach instead? The <a href="#{cid("holiday-market-at-st-augustine-beach-fl")}" data-card="">Holiday Market</a> at the St. Augustine Beach pier runs 3 to 7 pm, free.'),
 dict(k='family', who='With the whole family', ti='Santa&rsquo;s Village and the Starlight Parade', lede='Saturday, December 12, Palm Coast.',
      stops=[('4 pm', 'starlight-parade-palm-coast-fl', 'Santa&rsquo;s Village, then the Starlight Parade', 'Central Park in Town Center; Santa&rsquo;s Village 4 to 5, the parade at 6.')],
      x=f'A morning stop on the way? The <a href="#{cid("hastings-hometown-christmas-parade-fl")}" data-card="">Hastings Hometown Christmas Parade</a> steps off at 10 am, free.'),
 dict(k='couple', who='Just the two of us', ti='Villa Zorayda by candlelight', lede='An evening in late December, St. Augustine. We&rsquo;d book the sitter early.',
      stops=[('7 pm', 'candlelight-tours-at-villa-zorayda-museum-st-augustine-fl', 'Candlelight Tour at Villa Zorayda', 'An audio-guided hour on King Street, tours at 5:30 and 7 pm.'),
             ('After', 'the-christmas-market-st-augustine-fl', 'The Christmas Market', 'The Colonial Quarter on St. George Street, 5 to 10 pm, $5 admission.')],
      x=f'Rather a ballet? <a href="#{cid("the-nutcracker-by-saint-augustine-ballet-st-augustine-fl")}" data-card="">Saint Augustine Ballet&rsquo;s Nutcracker</a> plays Flagler College&rsquo;s Lewis Auditorium December 18 to 20.'),
]
TR_H = 'Christmas train rides near St. Augustine'
TR_P = 'There is no Santa train on the First Coast. The nearest rides are the Kirby Family Farm train in Williston and the North Pole Express in Parrish; each ride page has its dates and seats.'
TRAINS = trains('Santa trains in Florida', ['williston', 'parrish'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in St. Augustine with kids December 26 to 30, 2026'
BREAK_P = 'Nights of Lights stays on every evening to January 18, and Villa Zorayda has a Holiday Evening Tour on December 26 and candlelight tours to December 30.'
BREAK = [('December 26 to 30', [('st-augustine-nights-of-lights-fl', 'every evening to January 18.'),
                                 ('candlelight-tours-at-villa-zorayda-museum-st-augustine-fl', 'its last tours are December 30.'),
                                 ('holiday-evening-tours-at-villa-zorayda-museum-st-augustine-fl', 'Saturday, December 26.')])]
CALM_P = 'The Christ the King morning in Palm Coast is small and church-run, and Villa Zorayda&rsquo;s tours are an audio-guided hour at your own pace.'
CALM = [('Small and short', [('christmas-for-kids-at-christ-the-king-lutheran-church-in-palm-coast-fl', 'a morning of the Christmas story, crafts and snacks.'),
                             ('holiday-evening-tours-at-villa-zorayda-museum-st-augustine-fl', 'a self-paced evening visit.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in St. Augustine',
            lede='St. Augustine keeps its holiday traditions downtown, on its bayfront and at its mission.',
            steps=[('33 years', 'Nights of Lights', 'St. Augustine has lit its historic downtown with more than 3 million white lights for 33 seasons.'),
                   ('Mission Nombre de Dios', 'Las Posadas', 'The National Shrine of Our Lady of La Leche keeps Las Posadas on a December Saturday.'),
                   ('Matanzas Bay', 'The Regatta of Lights', 'The St. Augustine Yacht Club leads lit sailboats, powerboats and trawlers across the bay.'),
                   ('2026', 'This year', 'Ancient City Farmstead holds its third annual Christmas Experience, and Putnam&rsquo;s Festival of Lights returns for a second year in East Palatka.')],
            today=[('Nights of Lights', 'Downtown, every evening to January 18.'), ('The Christmas Market', 'Colonial Quarter, nightly to December 24.'),
                   ('Holiday Regatta of Lights', 'Matanzas Bay, Saturday, December 12.'), ('Christmas Experience', 'Ancient City Farmstead, December 12 to 22.'),
                   ('Starlight Parade', 'Palm Coast, Saturday, December 12.')],
            kid='At Ancient City Farmstead, stand at the foot of the tree and count how many of you it would take to reach the top of its 50 feet.')
HIST_FAQ = [('When is the Holiday Regatta of Lights in St. Augustine?', 'Saturday, December 12, 2026, from 6 to 7:30 pm on Matanzas Bay. The St. Augustine Yacht Club lists it as a free public parade.'),
            ('When is the Ancient City Farmstead Christmas Experience?', 'Seven dates from December 12 to December 22, 2026; tickets are $25 for ages 16 to 64. The farm lists Santa&rsquo;s Workshop and a tree over 50 feet tall.'),
            ('Which towns does this guide cover?', 'St. Augustine and St. Augustine Beach, Hastings, Palm Coast, Bunnell and East Palatka. Jacksonville has its own guide, about 45 minutes north.'),
            ('Is there a Christmas train near St. Augustine?', 'Not on the First Coast. The nearest Santa trains are the Kirby Family Farm train in Williston and the North Pole Express in Parrish.')]
EXTRA_SQL = []
