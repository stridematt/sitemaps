from ev_co_all import pick
from reg_co_base import CO, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
E = pick('sm'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): the south metro is searched as Littleton: "littleton candlelight walk" and
# the candlelight walk event page (4,009 impressions, 24 clicks, past), "littleton christmas parade" (~900, past) and the
# Littleton town page (583). Castle Pines (229), Lone Tree (131), Parker (53) and Castle Rock (64) follow, with "reindeer
# games castle rock" (past). Trail of Lights at Chatfield and Hudson Holidays are Denver guide cards and keep their pages.
# "Littleton" leads the title; the guide leads with the Original Dickens Carolers and Santa on Main Street, the weekend
# page with Highlands Ranch Hometown Holiday (December 12).
R = dict(CO, key='south-metro', lat=39.5, lng=-104.9, path=G.format('south-metro'), name='Littleton and the South Metro',
         short='Littleton', say='Littleton and the South Metro', **{'in': 'in Littleton and the South Metro'},
         h1='Christmas Events in Littleton and the South Metro for Kids, Families and Couples (2026)',
         seo_title='Littleton and South Metro Christmas Events for Kids 2026',
         seo_desc='Christmas events in Littleton, Lone Tree, Highlands Ranch, Parker and Castle Rock: Dickens carolers on Main Street and Holiday&rsquo;s Evening, each checked.',
         towns=['Littleton', 'Highlands Ranch', 'Lone Tree', 'Parker', 'Castle Rock'],
         picks=['original-dickens-carolers-and-santa-on-main-street-littleton-co', 'highlands-ranch-hometown-holiday-co', 'hometown-holiday-experience-weekends-in-downtown-parker-co',
                'holidays-evening-at-littleton-museum-co', 'the-nutcracker-of-castle-rock-co', 'storytellers-and-smores-castle-rock-co',
                'visit-with-santa-at-the-castle-rock-museum-co', 'motones-vs-jerseys-holiday-hi-fi-lone-tree-co', 'symphony-of-the-rockies-presents-merry-and-bright-lone-tree-co',
                'milk-and-cookies-with-santa-at-parker-fieldhouse-co', 'voices-west-here-comes-santa-claus-littleton-co', 'the-nutcracker-parker-co'],
         nb=nb('south-metro'),
         faq_events=['original-dickens-carolers-and-santa-on-main-street-littleton-co', 'highlands-ranch-hometown-holiday-co', 'hometown-holiday-experience-weekends-in-downtown-parker-co',
                     'holidays-evening-at-littleton-museum-co', 'the-nutcracker-of-castle-rock-co', 'santa-cares-sensory-friendly-santa-at-outlets-at-castle-rock-co'])

LEDE = ('South of Denver, Christmas happens on the old main streets. The Original Dickens Carolers walk Downtown Littleton with Santa on December weekends, Parker dresses Mainstreet as Parker Through the Decades, '
        'and Highlands Ranch Town Center throws a free Hometown Holiday on December 12. The Littleton Museum&rsquo;s two living history farms go back to the 1890s for Holiday&rsquo;s Evening, and Castle Rock Dance Academy stages its Nutcracker for the 12th year. '
        'Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'Santa and the <a href="/christmas-events/original-dickens-carolers-and-santa-on-main-street-littleton-co">Dickens Carolers on Main Street in Littleton</a>, free.'),
       ('With the grandparents and cousins', 'Lantern-lit farms at <a href="/christmas-events/holidays-evening-at-littleton-museum-co">Holiday&rsquo;s Evening at the Littleton Museum</a>.'),
       ('Just the two of us', 'A night at the Lone Tree Arts Center for <a href="/christmas-events/motones-vs-jerseys-holiday-hi-fi-lone-tree-co">Motones vs. Jerseys: Holiday Hi-Fi</a>.')]
HOW_H = 'How we&rsquo;d plan a south metro Christmas with this guide'
HOW = ['<strong><a href="#find">Narrow it by town</a></strong>. Littleton and Highlands Ranch sit close together, Lone Tree and Parker are a short drive east, and Castle Rock is 20 minutes down I-25.',
       '<strong>Every card opens</strong> to its times, price, ages, a map and a line from us. A card says free only when its host does.',
       '<strong>Weekends are for the main streets.</strong> The Littleton carolers and the Parker weekends run Saturday and Sunday, and the Lone Tree Arts Center fills the weeknights.']
BIG_P = 'Twelve to plan a south metro December around, from Main Street in Littleton to Castle Rock. Dates are the hosts&rsquo; own; tap a card for prices and our note.'
FOUND_WHERE = 'in Littleton, Highlands Ranch, Lone Tree, Parker and Castle Rock'
DAYS_H = 'Our perfect Christmas day in the south metro, three ways'
DAYS_P = 'Saturday in Castle Rock and Highlands Ranch with our kids, Sunday in Littleton and Parker with the whole family, and a Lone Tree night for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Santa at the museum, then Hometown Holiday', lede='Saturday, December 12, Castle Rock and Highlands Ranch.',
      stops=[('10 am', 'visit-with-santa-at-the-castle-rock-museum-co', 'Santa at the Castle Rock Museum', 'Free, 10 am to noon.'),
             ('Noon', 'highlands-ranch-hometown-holiday-co', 'Highlands Ranch Hometown Holiday', 'Free at Town Center, noon to 5 pm, with Santa photos and free parking.'),
             ('5 pm', 'storytellers-and-smores-castle-rock-co', 'Storytellers and S&rsquo;mores', 'Free in Festival Park, 5 to 7 pm, if the kids still have energy.')],
      x=f'Rather a concert? <a href="#{cid("voices-west-here-comes-santa-claus-littleton-co")}" data-card="">Voices West: Here Comes Santa Claus</a> is about 40 minutes and ends with Santa, at 1 pm.'),
 dict(k='family', who='With the whole family', ti='Main Street carolers, then the 1890s farms', lede='Sunday, December 13, Littleton.',
      stops=[('11 am', 'original-dickens-carolers-and-santa-on-main-street-littleton-co', 'Dickens Carolers and Santa on Main Street', 'Free; the carolers stroll Downtown Littleton with Santa.'),
             ('5 pm', 'holidays-evening-at-littleton-museum-co', 'Holiday&rsquo;s Evening at the Littleton Museum', 'Costumed interpreters on the living history farms, 5 to 8 pm; adults $15, kids 2 to 16 $7.')],
      x=f'In Parker instead? <a href="#{cid("milk-and-cookies-with-santa-at-parker-fieldhouse-co")}" data-card="">Milk and Cookies with Santa</a> has sessions at 12:45 and 2:15 pm.'),
 dict(k='couple', who='Just the two of us', ti='Dinner, then a show at the arts center', lede='Thursday, December 17 or Friday, December 18, Lone Tree. We&rsquo;d book the sitter early.',
      stops=[('Early evening', '', 'Dinner in Lone Tree', 'The arts center is at 10075 Commons Street, so dinner close by keeps the night short.'),
             ('7:30 pm', 'motones-vs-jerseys-holiday-hi-fi-lone-tree-co', 'Motones vs. Jerseys: Holiday Hi-Fi', 'Nine singers and a five-piece band; the Thursday and Friday shows are at 7:30 pm.')],
      x=f'Rather a ballet? <a href="#{cid("the-nutcracker-of-castle-rock-co")}" data-card="">The Nutcracker of Castle Rock</a> plays December 17 to 20.'),
]
TR_H = 'Christmas train rides near Littleton'
TR_P = 'The south metro has no Santa train of its own; the closest are west on I-70 at the Georgetown Loop and south in Ca&ntilde;on City, where the Royal Gorge Route runs its Santa Express into the gorge.'
TRAINS = trains('Santa trains within a drive', ['gtn-night', 'gtn-day', 'canon', 'golden'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Littleton and the south metro with kids December 26 to 30, 2026'
BREAK_P = 'Most south metro events end by Christmas; the mailbox for letters to Santa outside Timbuk Toys stays out through December 24, and the Denver guide&rsquo;s light shows run past it.'
BREAK = auto_break(E)
CALM_P = 'For a calmer Santa visit, Santa Cares at the Outlets at Castle Rock opens before the stores with the music turned down, and the library visits are short and small.'
CALM = auto_calm(E) or [('Quieter visits', [('santa-cares-sensory-friendly-santa-at-outlets-at-castle-rock-co', 'booked times before the outlets open, with the music down.')])]
NEAR = nb('south-metro')
HIST = dict(h='The story of Christmas in the south metro',
            lede='The south metro&rsquo;s Christmas has old roots. Littleton&rsquo;s museum farms show an 1890s holiday, and the Dickens carolers have sung on the Front Range for 40 years.',
            steps=[('1890s', 'Holiday&rsquo;s Evening', 'The Littleton Museum&rsquo;s living history farms show how early Littleton families lived and celebrated in winter.'),
                   ('40 years', 'The Original Dickens Carolers', 'The Victorian caroling company has 40 years of tradition on the Colorado Front Range.'),
                   ('12th year', 'The Nutcracker of Castle Rock', 'Castle Rock Dance Academy stages its Nutcracker for the 12th time.'),
                   ('2026', 'This year', 'Downtown Parker decorates around one theme, Parker Through the Decades.')],
            today=[('Dickens Carolers and Santa', 'weekends through December 20, Downtown Littleton.'), ('Highlands Ranch Hometown Holiday', 'Saturday, December 12, noon to 5 pm.'),
                   ('Parker&rsquo;s Hometown Holiday weekends', 'through December 20, free.'), ('Holiday&rsquo;s Evening', 'Sunday, December 13, 5 to 8 pm.'),
                   ('The Nutcracker of Castle Rock', 'December 17 to 20 at Castle View High School.')],
            kid='On the Littleton Museum&rsquo;s farms, ask the costumed interpreters what a Christmas present looked like in the 1890s.')
HIST_FAQ = [('When are the Dickens Carolers in Downtown Littleton?', 'The Original Dickens Carolers stroll Downtown Littleton with Santa on weekends from November 28 through December 20, 2026, and Downtown Littleton lists the visits as free.'),
            ('When is Highlands Ranch Hometown Holiday in 2026?', 'Saturday, December 12, 2026, from noon to 5 pm at Highlands Ranch Town Center, 9344 Dorchester Street. It is free, and so is the parking.'),
            ('Which towns does this guide cover?', 'Littleton, Highlands Ranch, Lone Tree, Castle Pines, Parker and Castle Rock. Denver, Aurora and Centennial are on the Denver and Aurora guides.'),
            ('Is there a sensory friendly Santa in the south metro?', 'Yes. Santa Cares at the Outlets at Castle Rock books calm visits before the center opens, with the music turned down, on Sunday, December 13, from 10 to 11 am.')]
EXTRA_SQL = []
