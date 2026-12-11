from ev_fin_all import pick
from reg_fin_base import FL, G, STATE, CITY, NAME, cid_for, EVE, TRAIN_LINKS, TR_X, trains
# Pensacola and the Emerald Coast (Florida pass 2, Dec 10 2026; docs/florida-regions.md "Pass 2"; Matt approved at 18:05):
# Pensacola, Gulf Breeze, Pace, Navarre, Fort Walton Beach, Miramar Beach (Sandestin) and Panama City. 17 cards, 7 free.
E = pick('pensacola-area'); cid = cid_for(E)
PNS = G.format('pensacola')

# Search Console (GW, 28 days to Dec 10 2026): the Pensacola town page had 802 impressions (21 clicks), Navarre and Fort Walton
# Beach little; all now point here. The area's searches are mostly past parades: the Elf Parade (about 900 across variants, its
# page wins at 6.3 to 6.9 with clicks) and the Navarre parade (its page at 3.7), so parades stay out of the description
# (guideSkip) except the Pensacola Christmas Parade on December 12 ("pensacola christmas parade" 116 at 9.0, no clicks), which
# leads the weekend page. The guide leads with the free Winterfest Christmas show (the state guide no longer does).
R = dict(FL, key='pensacola-area', lat=30.45, lng=-86.8, path=PNS, name='Pensacola and the Emerald Coast',
         short='Pensacola', say='Pensacola and the Emerald Coast', **{'in': 'in Pensacola and the Emerald Coast'},
         h1='Christmas Events in Pensacola and the Emerald Coast for Kids, Families and Couples (2026)',
         seo_title='Pensacola Christmas Events 2026: Winterfest, Parade, Emerald Coast',
         seo_desc='Christmas in Pensacola for kids: the free Winterfest show on Palafox, the December 12 parade, Santa on the beach in Fort Walton and Panama City&rsquo;s boats.',
         towns=['Pensacola', 'Gulf Breeze', 'Pace', 'Navarre', 'Fort Walton Beach', 'Miramar Beach', 'Panama City'],
         picks=['winterfest-christmas-special-stage-show-pensacola-fl', 'cox-pensacola-christmas-parade-fl', '40th-annual-boat-parade-of-lights-and-holiday-village-panama-city-fl',
                'a-beachy-little-christmas-at-the-island-fort-walton-beach-fl', 'ballet-pensacolas-the-nutcracker-fl', 'christmas-at-harders-park-panama-city-fl',
                'santas-workshop-childrens-market-pensacola-fl', 'gingerbread-house-competition-pensacola-fl', 'winterfest-photos-with-santa-pensacola-fl',
                'holiday-teas-at-ovide-miramar-beach-fl', 'emerald-coast-christmas-miracle-fiesta-fort-walton-beach-fl', 'santa-photos-at-the-sapp-house-panama-city-fl'],
         nb=[(STATE, 'Florida'), (G.format('tallahassee'), 'Tallahassee and the Big Bend'), ('/alabama-events/mobile-gulf-coast/best-christmas-activities', 'Mobile and the Alabama Gulf Coast')],
         faq_events=['winterfest-christmas-special-stage-show-pensacola-fl', 'cox-pensacola-christmas-parade-fl', '40th-annual-boat-parade-of-lights-and-holiday-village-panama-city-fl',
                     'a-beachy-little-christmas-at-the-island-fort-walton-beach-fl', 'ballet-pensacolas-the-nutcracker-fl', 'santas-workshop-childrens-market-pensacola-fl'],
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Every event we checked from Pensacola to Panama City is below; '
                     '<a href="' + G.format('tallahassee') + '">Tallahassee</a> has a guide of its own, and the rest of the state is in our '
                     '<a href="' + STATE + '">Florida Christmas events guide</a>.</p>'))

LEDE = ('Christmas on the western Panhandle is a downtown, a beach and a bay, and a lot of it is free. '
        'In Pensacola, Winterfest stages its free Christmas Special on the steps of the Artel Gallery on Palafox Place on select nights to December 23, with Santa and the Grinch posing nearby, and the Pensacola Christmas Parade rolls down Palafox on Saturday, December 12. '
        'The same day, Santa comes to the beach at the Island Resort in Fort Walton Beach, Panama City holds its 40th Boat Parade of Lights on St. Andrews Bay, and Bay County Parks flies Santa into Harders Park by helicopter. '
        'Ballet Pensacola dances The Nutcracker at the Saenger Theatre the next weekend. We checked every event on its host&rsquo;s own page.')
WHO = [('With our kids', 'An evening at the free <a href="/christmas-events/winterfest-christmas-special-stage-show-pensacola-fl">Winterfest Christmas Special</a> on Palafox Place, a 30 minute show.'),
       ('With the grandparents and cousins', 'Santa and Mrs. Claus on the sand at <a href="/christmas-events/a-beachy-little-christmas-at-the-island-fort-walton-beach-fl">A Beachy Little Christmas</a> in Fort Walton Beach.'),
       ('Just the two of us', 'A matinee of <a href="/christmas-events/ballet-pensacolas-the-nutcracker-fl">Ballet Pensacola&rsquo;s Nutcracker</a> at the Saenger Theatre, then dinner downtown.')]
HOW_H = 'How we&rsquo;d plan a Pensacola Christmas with this guide'
HOW = ['<strong><a href="#find">Use the town filter</a></strong>. Gulf Breeze and Pace are just outside Pensacola, Navarre and Fort Walton Beach are 30 to 60 minutes east along the coast, and Panama City is a day of its own, about two hours east.',
       '<strong>Plan around Saturday, December 12.</strong> The Pensacola parade, the Fort Walton beach Santa, the Panama City boats and two Pensacola markets all fall on that one day; pick one end of the coast.',
       '<strong>Book the Winterfest photos ahead.</strong> The Santa and Grinch photo slots on Palafox are reserved online; the stage show beside them is free.']
BIG_P = 'Twelve we would plan an Emerald Coast December around, from Palafox Place to St. Andrews Bay. Every date is the host&rsquo;s own; open a card for hours, prices and our note.'
FOUND_WHERE = 'in Pensacola, Gulf Breeze, Pace, Navarre, Fort Walton Beach, Miramar Beach and Panama City'
DAYS_H = 'Our Christmas days on the Emerald Coast, three ways'
DAYS_P = 'A Pensacola Saturday with our kids, a Panama City evening with the whole family, and the ballet for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A kids&rsquo; market, gingerbread, then the parade', lede='Saturday, December 12, Pensacola.',
      stops=[('9 am', 'santas-workshop-childrens-market-pensacola-fl', 'Santa&rsquo;s Workshop Children&rsquo;s Market', 'Kids shop for their parents with Santa Dollars; free.'),
             ('11 am', 'gingerbread-house-competition-pensacola-fl', 'Gingerbread House Competition', 'The Studer Community Institute on Garden Street, free, to 2 pm.'),
             ('5 pm', 'cox-pensacola-christmas-parade-fl', 'Pensacola Christmas Parade', 'Lit floats and bands down Palafox Street, Santa at the end.')],
      x=f'Across the bridge? <a href="#{cid("saturday-with-santa-gulf-breeze-fl")}" data-card="">Saturday with Santa</a> at the Gulf Breeze Library runs 10 to 11:30 that morning.'),
 dict(k='family', who='With the whole family', ti='Santa by helicopter, boats on the bay', lede='Saturday, December 12, Panama City.',
      stops=[('4 pm', 'christmas-at-harders-park-panama-city-fl', 'Christmas at Harders Park', 'Free; Santa arrives by helicopter at 4:30, weather permitting, with a snow area.'),
             ('5 pm', '40th-annual-boat-parade-of-lights-and-holiday-village-panama-city-fl', 'Boat Parade of Lights', 'Downtown Panama City Marina: a drone show at 5, then the boats on St. Andrews Bay.')],
      x=f'The next day? <a href="#{cid("santa-photos-at-the-sapp-house-panama-city-fl")}" data-card="">Santa Photos at the Sapp House</a> are free from noon to 2 pm.'),
 dict(k='couple', who='Just the two of us', ti='The Nutcracker at the Saenger', lede='Friday, December 18, Pensacola. We&rsquo;d book the sitter early.',
      stops=[('7 pm', 'ballet-pensacolas-the-nutcracker-fl', 'Ballet Pensacola&rsquo;s The Nutcracker', 'The Saenger Theatre downtown; matinees on Saturday and Sunday at 1:30.')],
      x=f'Before the show? The <a href="#{cid("winterfest-christmas-special-stage-show-pensacola-fl")}" data-card="">Winterfest Christmas Special</a> plays a few blocks away on its Friday nights.'),
]
TR_H = 'Christmas train rides near Pensacola'
TR_P = 'The West Florida Railroad Museum in Milton, about 25 minutes east of Pensacola, runs its Santa Express in December; the ride page has the dates and seats.'
TRAINS = trains('Santa trains near Pensacola', ['milton'], 'The ride page has the dates, prices and seats.')
BREAK_H = 'Things to do in Pensacola with kids December 26 to 30, 2026'
BREAK_P = 'Winterfest on Palafox Place ends on December 23, so after Christmas we would head for the beaches and the museums.'
BREAK = []
CALM_P = 'The Santa Rosa County libraries&rsquo; Saturdays with Santa are short and small, and the Fort Walton Christmas Fiesta keeps its first hour for families of children with special needs.'
CALM = [('Small and short', [('saturday-with-santa-gulf-breeze-fl', 'a story and a gift from Santa at the library.'),
                             ('saturday-with-santa-at-navarre-library-fl', 'the same Santa visit at the Navarre branch.'),
                             ('emerald-coast-christmas-miracle-fiesta-fort-walton-beach-fl', 'the first hour is for families of children with special needs.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas on the Emerald Coast',
            lede='The western Panhandle keeps Christmas on its main streets and its water, from Palafox Place to St. Andrews Bay.',
            steps=[('Palafox Place', 'Winterfest', 'Winterfest&rsquo;s Christmas Special plays on the front steps of the Artel Gallery at Winterfest Plaza.'),
                   ('40 years', 'Panama City&rsquo;s boats', 'Panama City holds its 40th annual Boat Parade of Lights on St. Andrews Bay this year.'),
                   ('Santa Rosa County', 'Santa at the libraries', 'Santa tours every Santa Rosa County library branch, sponsored by the Friends of the Library.'),
                   ('2026', 'This year', 'The Studer Community Institute holds its yearly Gingerbread House Competition on December 12.')],
            today=[('Winterfest Christmas Special', 'Pensacola, select nights to December 23.'), ('Pensacola Christmas Parade', 'Palafox Street, Saturday, December 12.'),
                   ('Boat Parade of Lights', 'Panama City, Saturday, December 12.'), ('A Beachy Little Christmas', 'Fort Walton Beach, Saturday, December 12.'),
                   ('The Nutcracker', 'Saenger Theatre, December 18 to 20.')],
            kid='At Santa&rsquo;s Workshop Children&rsquo;s Market, kids pay with Santa Dollars and pick presents for their own parents.')
HIST_FAQ = [('When is the Winterfest Christmas Special in Pensacola?', 'Select evenings from November 20 to December 23, 2026 at Winterfest Plaza, 223 S. Palafox Place. It is a free 30 minute show on the Artel Gallery steps; Santa and Grinch photos nearby are booked separately.'),
            ('When is the Pensacola Christmas Parade?', 'Saturday, December 12, 2026, 5 to 8 pm, on Palafox Street downtown.'),
            ('Which towns does this guide cover?', 'Pensacola, Gulf Breeze, Pace, Navarre, Fort Walton Beach, Miramar Beach and Panama City. Tallahassee has its own guide, and the rest of Florida is on our state guide.'),
            ('Is there a Christmas train near Pensacola?', 'Yes. The West Florida Railroad Museum in Milton runs its Santa Express in December; the ride page has the dates and seats.')]
EXTRA_SQL = []
