from ev_ky_all import pick
from reg_ky_base import KY, G, LOU, LEX, STATE, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('lex'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): the Lexington town page is the most searched Kentucky town page (1,685
# impressions, 50 clicks at 10.2, plus 114 on its weekend page); Frankfort's had 466 (28 clicks) and Danville's almost none.
# Southern Lights is the area's one big search: "southern lights lexington ky" 553, "southern lights kentucky horse park" 230,
# "southern lights holiday festival tickets" 184 and more, all at position 8 to 12 with almost no clicks; its event page has
# 3,709 impressions and 16 clicks at 9.3, so the guide may lead with it. The Lexington, Frankfort, Georgetown and Lawrenceburg
# parades ("lexington ky christmas parade 2026" 217) are over for 2026. "Lexington" leads the title; the weekend page leads
# with Lexington Ballet's Nutcracker. 13 cards after the recheck, under the 15 floor: the town page's demand justifies the guide
# (docs/kentucky-regions.md).
R = dict(KY, key='lexington-area', lat=38.1, lng=-84.6, path=LEX, name='Lexington and the Bluegrass',
         short='Lexington', say='Lexington and the Bluegrass', **{'in': 'in Lexington and the Bluegrass'},
         h1='Christmas Events in Lexington and the Bluegrass for Kids, Families and Couples (2026)',
         seo_title='Lexington, KY Christmas Events 2026: Southern Lights and More',
         seo_desc='Christmas events in Lexington, Frankfort, Georgetown, Nicholasville and Danville: Southern Lights at the Kentucky Horse Park, the Nutcracker and free library parties.',
         towns=['Lexington', 'Nicholasville', 'Georgetown', 'Frankfort', 'Lawrenceburg', 'Danville'],
         picks=['southern-lights-holiday-festival-lexington-ky', 'the-nutcracker-by-lexington-ballet-ky', 'holiday-tea-at-liberty-hall-frankfort-ky',
                'santas-workshop-at-fayette-mall-lexington-ky', 'flannel-and-frost-georgetown-ky', 'lawrenceburg-christmas-market-ky',
                'storytime-with-santa-at-fireside-reads-bookshop-nicholasville-ky', 'i-want-a-hippopotamus-for-christmas-danville-ky',
                'christmas-bird-count-and-craft-frankfort-ky', 'holiday-hootenanny-lexington-ky',
                'natl-ugly-christmas-sweater-day-ugly-sweater-crafts-families-georgetown-ky', 'winter-wonderland-dance-party-lexington-ky'],
         nb=[(LOU, 'Louisville'), (STATE, 'Kentucky'), ('/ohio-events/cincinnati/best-christmas-activities', 'Cincinnati')],
         faq_events=['southern-lights-holiday-festival-lexington-ky', 'the-nutcracker-by-lexington-ballet-ky', 'holiday-tea-at-liberty-hall-frankfort-ky',
                     'santas-workshop-at-fayette-mall-lexington-ky', 'flannel-and-frost-georgetown-ky', 'i-want-a-hippopotamus-for-christmas-danville-ky'])

LEDE = ('Lexington&rsquo;s December runs on horse country. Southern Lights turns the Kentucky Horse Park into a drive of more than a million lights every night but Christmas, with Santa photos and model trains in the Holiday Village at the end, and Lexington Ballet brings The Nutcracker to the Opera House for nine shows from December 12 to 20. '
        'Out in the Bluegrass, Liberty Hall in Frankfort serves a holiday tea in the decorated house, Lawrenceburg holds its Christmas market, and Georgetown&rsquo;s farmers market pavilion fills with flannel and music on December 19. '
        'We checked each listing on its organizer&rsquo;s own page this week; anything sold out or already over is left off.')
WHO = [('With our kids', 'A night at <a href="/christmas-events/southern-lights-holiday-festival-lexington-ky">Southern Lights</a>, slow through the lights in the car and then out to the Holiday Village for Santa and the model trains.'),
       ('With the grandparents and cousins', 'A 2 pm matinee of <a href="/christmas-events/the-nutcracker-by-lexington-ballet-ky">Lexington Ballet&rsquo;s Nutcracker</a> at the Opera House, home before dark.'),
       ('Just the two of us', '<a href="/christmas-events/holiday-tea-at-liberty-hall-frankfort-ky">Holiday Tea at Liberty Hall</a> in Frankfort, $45 each, in a house dressed the way the Browns kept Christmas.')]
HOW_H = 'How we&rsquo;d plan a Lexington Christmas with this guide'
HOW = ['<strong><a href="#find">Filter by town</a></strong>. Nicholasville is 20 minutes south of downtown Lexington on US 27, Georgetown 20 minutes north on I-75, Frankfort and Lawrenceburg about half an hour west, and Danville closer to an hour south.',
       '<strong>Open a card</strong> for the hours, the cost, the ages and our note. Free means the host says free; &ldquo;no price listed&rdquo; means the host did not say either way.',
       '<strong>Save Southern Lights for a weeknight.</strong> It runs every night but Christmas Day, the price is per car, and the Friday and Saturday line at the Horse Park is the longest of the week.']
BIG_P = 'Twelve to build a Bluegrass December around, from a million lights at the Horse Park to a Danville stage show about a baby hippo. Each host&rsquo;s page has the final word on dates; tap a card for prices and our note.'
FOUND_WHERE = 'in Lexington, Nicholasville, Georgetown, Frankfort, Lawrenceburg and Danville'
DAYS_H = 'Our perfect Christmas day around Lexington, three ways'
DAYS_P = 'A Saturday of shopping and lights with our kids, a ballet Sunday with the whole family, and a Frankfort afternoon for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A market, then the Horse Park lights', lede='Saturday, December 12, Lawrenceburg and Lexington.',
      stops=[('11 am', 'lawrenceburg-christmas-market-ky', 'Lawrenceburg Christmas Market', 'Crafts, games and contests at American Legion Post 34, 11 am to 5 pm.'),
             ('5:30 pm', 'southern-lights-holiday-festival-lexington-ky', 'Southern Lights', 'Gates open at 5:30; $35 a carload, and the Holiday Village has Santa photos.')],
      x=f'Closer to home? <a href="#{cid("santas-workshop-at-fayette-mall-lexington-ky")}" data-card="">Santa&rsquo;s Workshop at Fayette Mall</a> takes photos through Christmas Eve.'),
 dict(k='family', who='With the whole family', ti='A Nutcracker matinee', lede='Sunday, December 13, downtown Lexington.',
      stops=[('2 pm', 'the-nutcracker-by-lexington-ballet-ky', 'The Nutcracker by Lexington Ballet', 'The first matinee of the run at the Lexington Opera House.'),
             ('After dark', 'southern-lights-holiday-festival-lexington-ky', 'Southern Lights', 'A Sunday drive is shorter than the Saturday one; the lights stay on until 10.')],
      x=f'Little ones not ready for a ballet? The <a href="#{cid("winter-wonderland-dance-party-lexington-ky")}" data-card="">Winter Wonderland Dance Party</a> at the Beaumont library on Friday, December 18 is free for ages 5 and under.'),
 dict(k='couple', who='Just the two of us', ti='Tea at Liberty Hall', lede='Saturday, December 12, Frankfort. We&rsquo;d book the sitter early.',
      stops=[('12:30 pm', 'holiday-tea-at-liberty-hall-frankfort-ky', 'Holiday Tea at Liberty Hall', '$45 each, registration and payment ahead; seats are limited.'),
             ('7 pm', 'the-nutcracker-by-lexington-ballet-ky', 'The Nutcracker', 'Opening night at the Lexington Opera House, half an hour back east.')],
      x=f'A week later instead? <a href="#{cid("flannel-and-frost-georgetown-ky")}" data-card="">Flannel and Frost</a> fills the Georgetown pavilion with music on Saturday, December 19.'),
]
TR_H = 'Christmas train rides near Lexington'
TR_P = 'The Bluegrass Railroad Museum&rsquo;s Santa train in Versailles, 15 miles west, is sold out this year. The Polar Express at Stearns, about two hours south, and the Kentucky Railway Museum&rsquo;s Brunch with Santa in New Haven still had seats when we checked their calendars.'
TRAINS = trains(['stearns', 'brunch'], ['versailles'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Lexington with kids December 26 to 30, 2026'
BREAK_P = 'Southern Lights keeps going nightly to December 31, so the week after Christmas is the easiest time to see it without a long line.'
BREAK = auto_break(E)
CALM_P = 'For a short, small outing, the Lexington and Scott County libraries hold a preschool dance party, a book club for early readers and a sing-along, all free and about an hour.'
CALM = auto_calm(E, 'a free library hour, small and short.')
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Lexington and the Bluegrass',
            lede='The Bluegrass keeps Christmas in old houses and on horse farms: a Federal house in Frankfort set for the holidays, a drive of lights where the horses graze, and a ballet that has played the Opera House for decades.',
            steps=[('1796', 'Liberty Hall', 'The Brown family&rsquo;s house in Frankfort, now a historic site that dresses its rooms for a holiday tea.'),
                   ('Horse Park', 'Southern Lights', 'A drive through the Kentucky Horse Park, now in its 33rd year, with the Holiday Village beside it.'),
                   ('Opera House', 'The Nutcracker', 'Lexington Ballet&rsquo;s run at the Lexington Opera House, this year with a fresh look from Kevin Jenkins.'),
                   ('2026', 'This year', 'Georgetown&rsquo;s Flannel and Frost and the Scott County library&rsquo;s ugly sweater weekend are both on December 18 to 20.')],
            today=[('Southern Lights', 'Nightly to December 31, closed Christmas Day.'), ('The Nutcracker', 'Lexington Opera House, December 12 to 20.'),
                   ('Holiday Tea at Liberty Hall', 'Saturday, December 12, 12:30 pm, Frankfort.'), ('Santa&rsquo;s Workshop', 'Fayette Mall, to December 24.'),
                   ('I Want A Hippopotamus For Christmas', 'Monday, December 21, Danville.')],
            kid='At Southern Lights, keep count of the horses you spot in the light displays, then see who in the car counted the most.')
HIST_FAQ = [('When is Southern Lights at the Kentucky Horse Park in 2026?', 'Every night from November 27 to December 31, 2026, 5:30 to 10 pm, closed Christmas Day. It is $35 a carload, online or at the ticket booth, and the Holiday Village has photos with Santa, Animal Land and model trains.'),
            ('When is The Nutcracker in Lexington?', 'Lexington Ballet plays nine shows at the Lexington Opera House from December 12 to 20, 2026: 7 pm on December 12, 16 and 18, and 2 and 7 pm on December 13, 19 and 20.'),
            ('Which towns does this guide cover?', 'Lexington, Nicholasville, Georgetown, Frankfort, Lawrenceburg, Versailles and Danville. Louisville has its own guide, and the rest of Kentucky is on our state guide.'),
            ('Is there a Christmas train near Lexington?', 'Santa&rsquo;s Holiday Express from Versailles is sold out for 2026. The Polar Express at Stearns and the Kentucky Railway Museum&rsquo;s Brunch with Santa in New Haven are the nearest with seats; our Kentucky train guide has both.')]
EXTRA_SQL = []
