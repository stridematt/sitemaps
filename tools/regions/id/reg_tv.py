"""Boise and the Treasure Valley (Idaho pass 2, Dec 10 2026; docs/idaho-regions.md "Pass 2").
Matt, Dec 10 4:42 pm: "why does Boise not have its own guide". Boise, Meridian, Nampa, Caldwell and Kuna held 20 of the Idaho
state guide's 34 cards and the Boise town page is the state's most searched (1,360 impressions, 45 clicks in 28 days), so the
valley gets a region guide of its own; the state guide keeps North Idaho and the east and reuses this guide's biggest events."""
import re, html as _H
from ev_id_all import pick
from reg_id import ID, G, STATE

E = pick('tv')
TV = G.format('boise')
_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, 28 days to Dec 10 2026): the Boise town page had 1,360 impressions (45 clicks at 9.0), Nampa 146,
# Meridian 43 and the Boise weekend page 19; all of them now point here. By query the valley is mostly past events (Boise's
# Festival of Trees about 600 impressions across its variants, "boise tree lighting 2026" 137) and names our own event pages
# already win: "santa at the village meridian" (113; its page 527 impressions, 8 clicks at 7.1) and the Village rink (291, 5
# clicks at 7.7) stay with their pages (guideSkip). "winter garden aglow" and its variants (about 35 by query; its page 279
# impressions, 5 clicks at 8.7) have no page of ours at 8 or better, so the guide leads with Winter Garden aGlow and the weekend
# page with Holidays on the Grove. "polar express boise" (44) has no Boise ride; the Idaho train guide keeps the train searches.
R = dict(ID, key='treasure-valley', lat=43.6, lng=-116.35, path=TV, name='Boise and the Treasure Valley',
         short='Boise', say='Boise and the Treasure Valley', **{'in': 'in Boise and the Treasure Valley'},
         h1='Christmas Events in Boise and the Treasure Valley for Kids, Families and Couples (2026)',
         seo_title='Boise Christmas Events 2026: Winter Garden aGlow, Meridian, Nampa',
         seo_desc='Christmas in Boise for kids: Winter Garden aGlow to December 30, the Caldwell ice ribbon, Ballet Idaho&rsquo;s Nutcracker and a free winterland in Meridian.',
         towns=['Boise', 'Meridian', 'Nampa', 'Caldwell', 'Kuna'],
         picks=['winter-garden-aglow-boise-id', 'holidays-on-the-grove-boise-id', 'holiday-skating-on-the-indian-creek-plaza-ice-ribbon-caldwell-id',
                'ballet-idaho-the-nutcracker-boise-id', 'childrens-winterland-festival-meridian-id', 'reindeer-games-caldwell-id',
                'boise-ballet-academys-the-nutcracker-nampa-id', 'mannheim-steamroller-christmas-nampa-id', '12th-annual-christmas-at-the-library-nampa-id',
                'the-ymca-christmas-run-1-mile-reindeer-dash-boise-id', 'kuna-new-year-gem-drop-id', 'story-time-winter-boise-id'],
         nb=[(STATE, 'Idaho'), ('/utah-events/salt-lake-city/best-christmas-activities', 'Salt Lake City'), ('/oregon-events/best-christmas-activities', 'Oregon')],
         faq_events=['winter-garden-aglow-boise-id', 'holidays-on-the-grove-boise-id', 'holiday-skating-on-the-indian-creek-plaza-ice-ribbon-caldwell-id',
                     'ballet-idaho-the-nutcracker-boise-id', 'childrens-winterland-festival-meridian-id', 'reindeer-games-caldwell-id'],
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Every event we checked in Boise, Meridian, Nampa, Caldwell and Kuna is below; '
                     'Coeur d&rsquo;Alene, Pocatello and Idaho Falls are in our <a href="' + STATE + '">Idaho Christmas events guide</a>.</p>'))

LEDE = ('Christmas in the Treasure Valley runs along I-84, from downtown Boise out through Meridian and Nampa to Caldwell. '
        'The Idaho Botanical Garden lights Winter Garden aGlow on most evenings to December 30, with a new Lake of Lights on Outlaw Field this year, and the Grove Plaza downtown turns into Holidays on the Grove on Friday and Saturday nights to December 19. '
        'Caldwell&rsquo;s Indian Creek Plaza keeps an ice ribbon open every day into February and holds Reindeer Games on December 19, and Ballet Idaho brings The Nutcracker to the Morrison Center the week before Christmas. '
        'The smaller days are the ones we would not skip: a free winterland of crafts in Meridian, Christmas at the Nampa library, a reindeer dash with Santa at the start line. Each one was checked on its organizer&rsquo;s own page.')
WHO = [('With our kids', 'Santa on a Saturday evening at <a href="/christmas-events/holidays-on-the-grove-boise-id">Holidays on the Grove</a>, after a morning at the free <a href="/christmas-events/childrens-winterland-festival-meridian-id">Children&rsquo;s Winterland Festival</a>.'),
       ('With the grandparents and cousins', 'A matinee of <a href="/christmas-events/ballet-idaho-the-nutcracker-boise-id">Ballet Idaho&rsquo;s Nutcracker</a> at the Morrison Center, eight performances from December 18 to 23.'),
       ('Just the two of us', 'A late slot at <a href="/christmas-events/winter-garden-aglow-boise-id">Winter Garden aGlow</a>, then a skate on the <a href="/christmas-events/holiday-skating-on-the-indian-creek-plaza-ice-ribbon-caldwell-id">Caldwell ice ribbon</a> another night.')]
HOW_H = 'How we&rsquo;d plan a Boise Christmas with this guide'
HOW = ['<strong><a href="#find">Use the town filter</a></strong>. Downtown Boise and the botanical garden are on the east end of the valley, Meridian is about 20 minutes west, and Nampa and Caldwell are 30 to 40 minutes out on I-84.',
       '<strong>Buy the timed nights early.</strong> Winter Garden aGlow sells tickets by arrival time and Ballet Idaho&rsquo;s Nutcracker has eight shows; both are the first things we would lock in.',
       '<strong>Leave room for the free mornings.</strong> Meridian&rsquo;s winterland, the WaterShed story time and the library days in Nampa are short and close to home, the kind of plan that survives a nap.']
BIG_P = 'Twelve we would plan a Treasure Valley December around, from the garden lights in Boise to the gem drop in Kuna. Each one is confirmed on its host&rsquo;s page; tap for hours, prices and our note.'
FOUND_WHERE = 'in Boise, Meridian, Nampa, Caldwell and Kuna'
DAYS_H = 'Our Christmas days around Boise, three ways'
DAYS_P = 'Meridian and downtown Boise with our kids, Caldwell with the whole family, and an evening at the garden for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A winterland morning, Santa on the Grove', lede='Saturday, December 12, Meridian and downtown Boise.',
      stops=[('10 am', 'childrens-winterland-festival-meridian-id', 'Children&rsquo;s Winterland Festival', 'Two rooms of Christmas crafts and games at Meridian Homecourt, 10 am to 2 pm, free.'),
             ('5 pm', 'holidays-on-the-grove-boise-id', 'Holidays on the Grove', 'The Grove Plaza is open 4 to 8 pm, and Santa is there on Saturdays from 5 to 7.')],
      x=f'Closer to Nampa? <a href="#{cid("12th-annual-christmas-at-the-library-nampa-id")}" data-card="">Christmas at the Library</a> has Santa and Mrs. Claus from noon to 2 pm.'),
 dict(k='family', who='With the whole family', ti='Reindeer Games and the ice ribbon', lede='Saturday, December 19, Caldwell.',
      stops=[('Noon', 'reindeer-games-caldwell-id', 'Reindeer Games at Indian Creek Plaza', 'Noon to 4 pm, with the sleigh parade at 1:30 and the races at 2.'),
             ('3 pm', 'holiday-skating-on-the-indian-creek-plaza-ice-ribbon-caldwell-id', 'A session on the ice ribbon', 'Skate rental is in the $17 ticket, and helmets are free for young skaters.')],
      x=f'A ballet family? <a href="#{cid("boise-ballet-academys-the-nutcracker-nampa-id")}" data-card="">Boise Ballet Academy&rsquo;s Nutcracker</a> plays the Nampa Civic Center at 11 am and 2 pm that day.'),
 dict(k='couple', who='Just the two of us', ti='The garden after dark', lede='Any weeknight before Christmas, Boise. We&rsquo;d book the sitter early.',
      stops=[('6 pm', 'winter-garden-aglow-boise-id', 'Winter Garden aGlow', 'Pick a timed arrival; adults are $20, and the garden is open until 9 on most nights.')],
      x=f'A show instead? <a href="#{cid("mannheim-steamroller-christmas-nampa-id")}" data-card="">Mannheim Steamroller Christmas</a> plays the Ford Idaho Center on Sunday, December 13 at 7 pm.'),
]
TR_H = 'Christmas train rides near Boise'
TR_P = 'The valley has no Santa train of its own this year. The closest rides are over the line in Washington and Oregon, and our Idaho train guide lists every one with its dates and prices.'
TRAINS = [dict(k='near', who='Christmas trains', ti='Santa trains near Idaho', lede='The ride page has the dates, prices and seats.',
               rows=[('Dates on its page', '/christmas-train-rides/idaho/santa-train-rides-just-over-the-line', 'Santa Train Rides', 'Reardan',
                      'The Inland Northwest Rail Museum&rsquo;s Santa rides on two December Saturdays, about 25 miles west of Spokane.')])]
TR_X = 'Our <a href="/blog/christmas-train-ride-idaho">Idaho Christmas train rides guide</a> lists every ride in and near the state, and train fans can read up on the historic Boise Depot.'
TRAIN_LINKS = [('/blog/christmas-train-ride-idaho', 'Idaho Christmas train rides'),
               ('/museums/boise-depot-idaho', 'Boise Depot'),
               ('/christmas-train-rides/idaho/santa-train-rides-just-over-the-line', 'Santa Train Rides, just over the line')]
EVE = ('Planning Christmas Eve in Boise? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times with '
       'our <a href="/christmas-eve-services/boise-id">Boise Christmas Eve services</a> list.')
BREAK_H = 'Things to do in Boise with kids December 26 to 30, 2026'
BREAK_P = 'Winter Garden aGlow stays open to December 30, the Caldwell ice ribbon and the Village rink in Meridian skate into the new year, and Kuna drops its gem at midnight on New Year&rsquo;s Eve.'
BREAK = [('December 26 to 31', [('winter-garden-aglow-boise-id', 'open most evenings to December 30.'),
                                 ('holiday-skating-on-the-indian-creek-plaza-ice-ribbon-caldwell-id', 'open daily into February.'),
                                 ('winter-skate-at-the-village-rink-meridian-id', 'open into January.'),
                                 ('kuna-new-year-gem-drop-id', 'Thursday, December 31, 8 pm to 1 am.')])]
CALM_P = 'The WaterShed&rsquo;s story time in Boise and the library programs in Nampa run an hour or less, indoors, for small groups.'
CALM = [('Small and short', [('story-time-winter-boise-id', 'an hour of stories, for ages 2 to 5; register first.'),
                             ('the-nutcracker-a-music-adventure-with-paige-moore-nampa-id', 'a 45-minute music storytime at the library.'),
                             ('literature-in-the-garden-nature-ornaments-nampa-id', 'an hour of ornament making at the library.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in the Treasure Valley',
            lede='The valley&rsquo;s Christmas gathers in a few public places: the Grove Plaza downtown, the Idaho Botanical Garden on the east side of town, and a plaza on Indian Creek in Caldwell.',
            steps=[('Boise', 'Winter Garden aGlow', 'The Idaho Botanical Garden lights its grounds for timed evening visits from late November to December 30; this year it adds a Lake of Lights on Outlaw Field.'),
                   ('Downtown', 'Holidays on the Grove', 'The City of Boise and the Capital City Development Corporation fill the Grove Plaza on Friday and Saturday evenings, with Santa on Saturdays.'),
                   ('Caldwell', 'The ice ribbon', 'Indian Creek Plaza&rsquo;s skating ribbon opens in November and runs daily into February.'),
                   ('2026', 'This year', 'Ballet Idaho dances The Nutcracker eight times at the Morrison Center from December 18 to 23, and Boise Ballet Academy takes its own to the Nampa Civic Center.')],
            today=[('Winter Garden aGlow', 'Boise, most evenings to December 30.'), ('Holidays on the Grove', 'Boise, Fridays and Saturdays to December 19.'),
                   ('Indian Creek Plaza ice ribbon', 'Caldwell, daily into February.'), ('Ballet Idaho&rsquo;s The Nutcracker', 'Morrison Center, December 18 to 23.'),
                   ('Kuna New Year Gem Drop', 'Bernie Fisher Park, December 31.')],
            kid='At the Kuna Gem Drop, a crane lowers a giant gem at midnight, so this is the one night we would let the kids stay up for it.')
HIST_FAQ = [('When is Winter Garden aGlow in Boise?', 'Most evenings from November 27 to December 30, 2026 at the Idaho Botanical Garden, usually 6 to 9 pm (5 to 8 pm on some Sundays and Wednesdays), with some nights closed, including Christmas Day. Timed tickets are $20 for adults and $16 for youth, $16 and $11 on discount days; children under 3 are free.'),
            ('When is Holidays on the Grove?', 'Fridays and Saturdays from November 27 to December 19, 2026 on the Grove Plaza in downtown Boise, 4 to 8 pm, with Santa on Saturdays from 5 to 7 pm. The City of Boise lists no price.'),
            ('Which towns does this guide cover?', 'Boise, Meridian, Nampa, Caldwell and Kuna. Coeur d&rsquo;Alene, Pocatello, Lava Hot Springs and Idaho Falls are on our Idaho state guide.'),
            ('Is there a Christmas train near Boise?', 'Not in the valley this year. The closest Santa rides are out of state, such as the Inland Northwest Rail Museum&rsquo;s Santa Train in Reardan, Washington; our Idaho train guide lists every ride in and near the state.')]
EXTRA_SQL = []
