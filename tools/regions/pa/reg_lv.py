from ev_pa_all import pick
from reg_pa_base import PA, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('lv'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the Lehigh Gorge Santa trains lead ("lehigh gorge scenic railway tickets"
# 2,823 impressions, "jim thorpe christmas train" 495); their event page wins at position 7 to 9, and Illumination at
# Coca-Cola Park wins its own name at position 6 to 7 with clicks, so both stayed out of the description until #984 took every event page out of Google (Dec 9); now Illumination leads it, and only the train (its ride page) and past tree lightings are skipped.
# "bethlehem christmas market" (326, position 12, no clicks) has no page of ours that wins it, but Christkindlmarkt is
# also on the Philadelphia and Lancaster guides, so the Worker's lead (landmark) is Lights in the Parkway. The weekend page leads with the free Easton Winter Village. Past tree lightings (Bethlehem 587,
# Easton candle 350) are not leads.
R = dict(PA, key='lehigh-valley', lat=40.62, lng=-75.45, path=G.format('lehigh-valley'), name='Allentown and the Lehigh Valley',
         short='Lehigh Valley', say='Allentown and the Lehigh Valley', **{'in': 'in Allentown and the Lehigh Valley'},
         h1='Christmas Events in Allentown and the Lehigh Valley for Kids, Families and Couples (2026)',
         seo_title='Lehigh Valley Christmas Events 2026: Allentown, Bethlehem, Easton',
         seo_desc='Christmas in the Lehigh Valley: Coca-Cola Park Illumination, Christkindlmarkt in Bethlehem, Lights in the Parkway and the free Easton Winter Village.',
         towns=['Allentown', 'Bethlehem', 'Easton', 'Jim Thorpe', 'Schnecksville'],
         picks=['christkindlmarkt-bethlehem-pa', 'easton-winter-village-pa', 'lights-in-the-parkway-allentown-pa', 'illumination-at-coca-cola-park-allentown-pa',
                'santa-claus-specials-on-the-lehigh-gorge-scenic-railway-jim-thorpe-pa', 'winter-light-spectacular-schnecksville-pa', 'trees-of-historic-bethlehem-pa',
                'historic-bethlehem-live-advent-calendar-pa', 'colorful-christmas-at-crayola-experience-easton-pa', 'jim-thorpes-olde-time-christmas-pa',
                'breakfast-with-st-nick-bethlehem-pa', 'very-merry-cookie-party-allentown-pa'],
         nb=nb('lehigh-valley'),
         faq_events=['christkindlmarkt-bethlehem-pa', 'easton-winter-village-pa', 'lights-in-the-parkway-allentown-pa', 'illumination-at-coca-cola-park-allentown-pa',
                     'santa-claus-specials-on-the-lehigh-gorge-scenic-railway-jim-thorpe-pa', 'historic-bethlehem-live-advent-calendar-pa'])

LEDE = ('December in the Lehigh Valley centers on Bethlehem, where Christkindlmarkt fills the plaza at SteelStacks Thursdays to Sundays through December 20, '
        'Easton&rsquo;s Winter Village is free on weekends, and Allentown has two big light shows, Lights in the Parkway and Illumination at Coca-Cola Park. '
        'Up the river in Jim Thorpe the Santa trains leave from the old station, and the Lehigh Valley Zoo in Schnecksville lights up 37 nights. '
        'We read each listing on the organizer&rsquo;s own page on December 9; sold out and finished events are not here.')
WHO = [('With our kids', 'Cookie decorating at the <a href="/christmas-events/very-merry-cookie-party-allentown-pa">Very Merry Cookie Party</a> at the Da Vinci Science Center, then the free Live Advent Calendar in Bethlehem at 5:30.'),
       ('With the grandparents and cousins', 'A ride on the <a href="/christmas-events/santa-claus-specials-on-the-lehigh-gorge-scenic-railway-jim-thorpe-pa">Lehigh Gorge Santa Claus Specials</a>, then the shops in Jim Thorpe.'),
       ('Just the two of us', 'A Friday night at <a href="/christmas-events/christkindlmarkt-bethlehem-pa">Christkindlmarkt</a>, open until 8, with the Trees of Historic Bethlehem nearby.')]
HOW_H = 'How we&rsquo;d use this guide for a Lehigh Valley Christmas'
HOW = ['<strong><a href="#find">Pick a city</a></strong>. Allentown has the light shows, Bethlehem the market and the historic district, Easton the Winter Village and Crayola, and Jim Thorpe sits up the river to the north.',
       '<strong>Tap a card</strong> to see hours, prices, ages and a map, along with our tip and an add to calendar button.',
       '<strong>Save Fridays for Bethlehem.</strong> Christkindlmarkt stays open until 8 on Fridays and Saturdays, and the Live Advent Calendar opens a door every night at 5:30 until December 23.']
BIG_P = 'Twelve picks for a Lehigh Valley December, from the Bethlehem market to the Jim Thorpe trains. We matched every date to the host&rsquo;s page; open a card for prices and our note.'
FOUND_WHERE = 'in Allentown, Bethlehem, Easton, Jim Thorpe and Schnecksville'
DAYS_H = 'Our perfect Christmas day in the Lehigh Valley, three ways'
DAYS_P = 'A Saturday across three cities with our kids, a train day in Jim Thorpe with the family, and a market night for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Breakfast, cookies and a winter village', lede='Saturday, December 12, Bethlehem, Allentown and Easton.',
      stops=[('9 am', 'breakfast-with-st-nick-bethlehem-pa', 'Breakfast with St. Nick', 'At Christkindlmarkt; book ahead on the ArtsQuest page.'),
             ('Noon', 'very-merry-cookie-party-allentown-pa', 'Very Merry Cookie Party', 'Da Vinci Science Center, noon to 2 pm.'),
             ('Afternoon', 'easton-winter-village-pa', 'Easton Winter Village', 'Free; Saturdays noon to 8 pm.')],
      x=f'Out after dark? The <a href="#{cid("historic-bethlehem-live-advent-calendar-pa")}" data-card="">Live Advent Calendar</a> in Bethlehem is free at 5:30 every night.'),
 dict(k='family', who='With the whole family', ti='A Santa train and an old town Christmas', lede='Saturday, December 19, Jim Thorpe.',
      stops=[('10:30 am', 'santa-claus-specials-on-the-lehigh-gorge-scenic-railway-jim-thorpe-pa', 'Santa Claus Specials', 'Standard coach $25 adults, $9 ages 3 to 12; 2 and under free.'),
             ('Afternoon', 'jim-thorpes-olde-time-christmas-pa', 'Jim Thorpe&rsquo;s Olde Time Christmas', 'Weekend events in town through December 20.')],
      x=f'Back in the valley by dark? The <a href="#{cid("winter-light-spectacular-schnecksville-pa")}" data-card="">Winter Light Spectacular</a> at the Lehigh Valley Zoo runs select nights.'),
 dict(k='couple', who='Just the two of us', ti='The market by night and the trees', lede='A Friday evening through December 18. We&rsquo;d book the sitter early.',
      stops=[('Afternoon', 'trees-of-historic-bethlehem-pa', 'Trees of Historic Bethlehem', 'Adults $25; select dates on the ticket calendar.'),
             ('Evening', 'christkindlmarkt-bethlehem-pa', 'Christkindlmarkt Bethlehem', 'Fridays and Saturdays until 8 pm.')],
      x=f'Prefer a drive? <a href="#{cid("lights-in-the-parkway-allentown-pa")}" data-card="">Lights in the Parkway</a> in Allentown runs to January 6.'),
]
TR_H = 'Christmas train rides near the Lehigh Valley'
TR_P = 'The Lehigh Gorge Scenic Railway runs its Santa Claus Specials from Jim Thorpe, and two small Berks County railroads run Santa trains from Kutztown and Kempton, west of Allentown.'
TRAINS = trains('Santa trains near the Lehigh Valley', [TRAIN_ROWS['jimthorpe'], TRAIN_ROWS['kutztown'], TRAIN_ROWS['kempton']],
                'Jim Thorpe, Kutztown and Kempton, each with Santa on the train.')
BREAK_H = 'Things to do in the Lehigh Valley with kids December 26 to 30, 2026'
BREAK_P = 'The light shows, Crayola and the Bethlehem trees stay open into the week after Christmas.'
BREAK = auto_break(E)
CALM_P = 'For a quieter hour, the Bethlehem Area Public Library runs a holiday sing-along on December 19 and a reindeer ornament craft on December 21.'
CALM = auto_calm(E)
NEAR = nb('lehigh-valley')
HIST = dict(h='The story of Christmas in the Lehigh Valley',
            lede='Bethlehem&rsquo;s market, Allentown&rsquo;s parkway and Jim Thorpe&rsquo;s railroad each carry a long December tradition.',
            steps=[('SteelStacks', 'Christkindlmarkt', 'ArtsQuest runs its Christmas market on the plaza at SteelStacks in Bethlehem.'),
                   ('Historic Bethlehem', 'Trees and an advent calendar', 'Historic Bethlehem decorates its trees, and a live advent calendar opens a window every evening.'),
                   ('The parkway', 'Lights in the Parkway', 'Allentown&rsquo;s parks department lights the Lehigh Parkway from November 27 to January 6.'),
                   ('2026', 'This year', 'Illumination at Coca-Cola Park runs 41 nights, from November 13 to January 2.')],
            today=[('Christkindlmarkt Bethlehem', 'Thursdays to Sundays through December 20.'), ('Easton Winter Village', 'free on weekends to December 20.'),
                   ('Lights in the Parkway', 'Allentown, to January 6.'), ('Santa Claus Specials', 'Jim Thorpe, to December 24.'),
                   ('Winter Light Spectacular', 'Lehigh Valley Zoo, select nights.')],
            kid='In Bethlehem a new door of the Live Advent Calendar opens each night at 5:30, through December 23.')
HIST_FAQ = [('When is Christkindlmarkt in Bethlehem in 2026?', 'Thursdays to Sundays from Friday, November 13 to Sunday, December 20, 2026. Thursdays and Sundays run 10 am to 6 pm, Fridays and Saturdays 10 am to 8 pm.'),
            ('When do the Lehigh Gorge Santa trains run?', 'November 27 to 30 and December 4 to 6, 11 to 13 and 18 to 24, 2026, with departures at 10:30 am, 1 pm and 3:30 pm from Jim Thorpe. Standard coach is $25 for adults and $9 for ages 3 to 12.'),
            ('Which towns does this guide cover?', 'Allentown, Bethlehem and Easton, plus Jim Thorpe and Schnecksville. Philadelphia and the Philadelphia suburbs have their own guides.'),
            ('What is free at Christmas in the Lehigh Valley?', 'Easton Winter Village is free on weekends through December 20, and the Live Advent Calendar in Bethlehem is free every night at 5:30 through December 23.')]
EXTRA_SQL = []
