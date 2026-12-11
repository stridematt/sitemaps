from ev_ky_all import A, pick
from reg_ky_base import KY, G, LOU, LEX, STATE, CIN, cid_for, EVE, TRAIN_LINKS, TR_X, trains, auto_break, auto_calm
# The state guide: Bowling Green, Owensboro, Hopkinsville, Henderson and Paducah (Central Time), Elizabethtown, Radcliff and
# Fort Knox, and Bardstown, plus lead cards from Louisville (Lights Under Louisville, Christmas at Kentucky Kingdom) and from
# the Lexington guide (Southern Lights, Lexington Ballet's Nutcracker). The Louisville city guide keeps its own cards; the
# weekend pool counts it. Bowling Green had 7 upcoming events after the recheck and Elizabethtown 3, under the 15 floor.
REUSE = ['southern-lights-holiday-festival-lexington-ky', 'the-nutcracker-by-lexington-ballet-ky',
         # Pass 3 (Dec 10 2026): Bowling Green has its own guide (reg_bg.py); its two longest-running leads stay here as reused cards
         'soky-ice-rink-bowling-green-ky', 'trees-of-christmas-bowling-green-ky']
E = pick('ky') + [e for s in REUSE for e in A if e['slug'] == s]
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 10 2026): statewide searches are Christmas trains (the Kentucky train guide 9,145
# impressions; "polar express kentucky" 119, "polar express bowling green ky" 97), which belong to the train guide and the ride
# pages. /christmas-events/kentucky had 504 impressions (20 clicks). Town pages: Bowling Green 453, Owensboro 277, Bardstown
# 244 (plus 49 on its weekend page), Henderson 59. Event pages that rank with clicks keep their names (guideSkip): Christmas in
# the Park at Freeman Lake (2,715 impressions, 16 clicks at 7.6; "christmas in the park elizabethtown ky" 427), Lights Under
# Louisville (8.4, 19 clicks; the Louisville guide's lead), Southern Lights (the Lexington guide's lead), Christmas at
# Kentucky Kingdom. The Bardstown, Bowling Green, Danville and Hopkinsville parade searches are mostly for parades already
# over. The guide leads with An Old Kentucky Christmas Carol at My Old Kentucky Home (its page 8.3, 4 clicks); the weekend
# page with the SoKY Ice Rink in Bowling Green.
# Pass 3 (Dec 10 2026): Bowling Green moved to its own guide (reg_bg.py), which takes the Bowling Green town page and leads with
# the SoKY Ice Rink; this page reuses the rink and Trees of Christmas, and its weekend page now leads with the Holly Jolly
# Christmas Experience in Elizabethtown.
NAV = dict(G=G, state='Kentucky',
           regions=[('louisville', 'Louisville', 'Louisville, Jeffersontown, St. Matthews, Crestwood, La Grange, Simpsonville, Shelbyville and Shepherdsville', []),
                    ('lexington', 'Lexington and the Bluegrass', 'Lexington, Nicholasville, Georgetown, Frankfort, Lawrenceburg, Versailles and Danville', []),
                    ('bowling-green', 'Bowling Green', 'Bowling Green, on I-65 in south central Kentucky', [])],
           here=['Elizabethtown', 'Bardstown', 'Owensboro', 'Hopkinsville', 'Paducah', 'Fort Knox'],
           here_name='Elizabethtown, Bardstown and Western Kentucky',
           weekend='/kentucky-events/best-christmas-activities/this-weekend',
           intro='Rally splits Kentucky into the Louisville city guide, the Lexington and Bluegrass and the Bowling Green guides, and this page. Pick your part of the state: each guide has every event we checked there. Northern Kentucky is on our Cincinnati guide.',
           foot='')
R = dict(KY, key='kentucky', lat=37.8, lng=-85.7, path=STATE, name='Kentucky',
         short='Kentucky', say='Kentucky', around='across Kentucky', area='Kentucky', state=True, nav=NAV, **{'in': 'in Kentucky'},
         h1='Christmas Events in Kentucky for Kids, Families and Couples (2026): Elizabethtown, Bardstown, Paducah and Every Region',
         seo_title='Kentucky Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across Kentucky: An Old Kentucky Christmas Carol in Bardstown, the Holly Jolly Christmas Experience in Elizabethtown and more.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="' + LOU + '">Louisville</a> and '
                     + f'<a href="{LEX}">Lexington and the Bluegrass</a> and <a href="{G.format("bowling-green")}">Bowling Green</a>, and Northern Kentucky&rsquo;s events are on our <a href="{CIN}">Cincinnati guide</a>.</p>'),
         towns=['Elizabethtown', 'Fort Knox', 'Bardstown', 'Owensboro', 'Hopkinsville', 'Paducah', 'Louisville', 'Lexington', 'Bowling Green'],
         picks=['an-old-kentucky-christmas-carol-bardstown-ky', 'soky-ice-rink-bowling-green-ky', 'christmas-in-the-park-elizabethtown-ky',
                'holly-jolly-christmas-experience-elizabethtown-ky', 'trees-of-christmas-bowling-green-ky', 'community-christmas-at-bobs-drive-in-in-paducah-ky',
                'brunch-with-santa-at-saber-and-quill-fort-knox-ky', 'hes-nighttime-christmas-parade-and-tree-lighting-hopkinsville-ky',
                'lights-under-louisville-ky', 'christmas-at-kentucky-kingdom-louisville-ky', 'southern-lights-holiday-festival-lexington-ky',
                'the-nutcracker-by-lexington-ballet-ky'],
         nb=[(LOU, 'Louisville'), (LEX, 'Lexington and the Bluegrass'), (G.format('bowling-green'), 'Bowling Green'), (CIN, 'Cincinnati and Northern Kentucky')],
         faq_events=['an-old-kentucky-christmas-carol-bardstown-ky', 'soky-ice-rink-bowling-green-ky', 'holly-jolly-christmas-experience-elizabethtown-ky',
                     'trees-of-christmas-bowling-green-ky', 'community-christmas-at-bobs-drive-in-in-paducah-ky', 'christmas-on-main-at-the-brown-pusey-house-elizabethtown-ky'])

LEDE = ('Beyond Louisville and Lexington, a Kentucky Christmas is a courthouse town with one big night and a lot of small ones. In Bardstown, An Old Kentucky Christmas Carol plays inside the mansion at My Old Kentucky Home on December 11, 12, 18 and 19; Elizabethtown lights the road around Freeman Lake every night and runs a Holly Jolly shuttle to Santa; and downtown Bowling Green skates on the SoKY Ice Rink into January (the rest of the city is on its own guide). '
        'Out west, Paducah&rsquo;s Community Christmas at Bob&rsquo;s Drive-In is free all day on December 12, and Hopkinsville&rsquo;s nighttime parade ends at the tree in Little River Park. The biggest events from our Louisville, Lexington and Bowling Green guides are here too. '
        'Each listing was checked on its organizer&rsquo;s own page, and anything sold out or over is off the page.')
WHO = [('With our kids', 'A slow drive through <a href="/christmas-events/christmas-in-the-park-elizabethtown-ky">Christmas in the Park</a> at Freeman Lake, free every night from 6.'),
       ('With the grandparents and cousins', '<a href="/christmas-events/trees-of-christmas-bowling-green-ky">Trees of Christmas</a> at the Houchens Center in Bowling Green, more than 30 trees and a vote for the best.'),
       ('Just the two of us', '<a href="/christmas-events/an-old-kentucky-christmas-carol-bardstown-ky">An Old Kentucky Christmas Carol</a> in the mansion at My Old Kentucky Home, at 6 pm on a Friday.')]
HOW_H = 'How we&rsquo;d plan a Kentucky Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town in the filters</a></strong>. Elizabethtown and Bardstown are under an hour south of Louisville, Bowling Green has a guide of its own now, and Owensboro, Hopkinsville and Paducah are in the west, an hour behind on Central Time.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Use the Louisville, Lexington and Bowling Green guides.</strong> Each has every event we checked there; this page carries the biggest of them, and Northern Kentucky is on our Cincinnati guide.']
BIG_P = 'Twelve to build a Kentucky December around, from a Christmas Carol in Stephen Foster&rsquo;s old home to the lights at the Horse Park. Each one is confirmed with its organizer; tap for hours, prices and our advice.'
FOUND_WHERE = 'in Elizabethtown, Bardstown, Fort Knox, Owensboro, Hopkinsville and Paducah and the biggest events of our Louisville, Lexington and Bowling Green guides'
DAYS_H = 'Our perfect Christmas day in Kentucky, three ways'
DAYS_P = 'A Paducah Saturday with our kids, an Elizabethtown evening with the whole family, and a Bardstown night for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A free drive-in Christmas, then a parade', lede='Saturday, December 12, western Kentucky.',
      stops=[('11 am', 'community-christmas-at-bobs-drive-in-in-paducah-ky', 'Community Christmas at Bob&rsquo;s Drive-In', 'Free all day in Paducah: Santa with a gift for every child, crafts, face painting and pony rides.'),
             ('5:15 pm', 'hes-nighttime-christmas-parade-and-tree-lighting-hopkinsville-ky', 'HES Nighttime Christmas Parade', 'Down Main Street in Hopkinsville, with the tree lighting right after.')],
      x=f'Near Fort Knox the next morning? <a href="#{cid("brunch-with-santa-at-saber-and-quill-fort-knox-ky")}" data-card="">Brunch with Santa at Saber and Quill</a> is by reservation, 10 to 2.'),
 dict(k='family', who='With the whole family', ti='A shuttle to Santa, then the lake lights', lede='Friday, December 11, Elizabethtown.',
      stops=[('6 pm', 'holly-jolly-christmas-experience-elizabethtown-ky', 'Holly Jolly Christmas Experience', '$15 each, a shuttle through more than 100 lit scenes to Santa; book a session ahead.'),
             ('After', 'christmas-in-the-park-elizabethtown-ky', 'Christmas in the Park', 'Free, the road around Freeman Lake, open until 11.')],
      x=f'Downtown, <a href="#{cid("christmas-on-main-at-the-brown-pusey-house-elizabethtown-ky")}" data-card="">Christmas on Main at the Brown-Pusey House</a> is free every night from 5.'),
 dict(k='couple', who='Just the two of us', ti='A Christmas Carol in the mansion', lede='Saturday, December 12, Bardstown. We&rsquo;d book the sitter early.',
      stops=[('6 pm', 'an-old-kentucky-christmas-carol-bardstown-ky', 'An Old Kentucky Christmas Carol', 'The musical plays inside the mansion at My Old Kentucky Home State Park.')],
      x=f'In Bowling Green that night? Our <a href="{G.format("bowling-green")}">Bowling Green guide</a> has Orchestra Kentucky&rsquo;s Christmas Spectacular at SKyPAC and the rest of the city.'),
]
TR_H = 'Christmas train rides in Kentucky'
TR_P = 'Most of Kentucky&rsquo;s Santa trains filled early this year: the New Haven, Versailles and Bardstown rides are sold out. The Polar Express at Stearns and the Kentucky Railway Museum&rsquo;s Brunch with Santa still had seats when we checked.'
TRAINS = trains(['stearns', 'brunch'], ['newhaven', 'versailles', 'bardstown'], 'Each ride&rsquo;s page has its dates, prices and seats.')
BREAK_H = 'Things to do in Kentucky with kids December 26 to 30, 2026'
BREAK_P = 'Christmas in the Park in Elizabethtown runs to January 1, the SoKY Ice Rink reopens December 26, and the Louisville cavern lights and Kentucky Kingdom go on into January.'
BREAK = auto_break(E)
CALM_P = 'The Daviess County library in Owensboro has a Mrs. Claus story time and a drop-in Santa afternoon, and Elizabethtown&rsquo;s Christmas on Main at the Brown-Pusey House is a quiet, free walk any evening.'
CALM = auto_calm(E, 'short, small and indoors.')
NEAR = R['nb']
HIST = dict(h='The story of Christmas in Kentucky',
            lede='Kentucky&rsquo;s Christmas is small towns keeping their own traditions: a mansion that inspired a state song, a lake ringed with lights, and a downtown ice rink that has just turned ten.',
            steps=[('Bardstown', 'My Old Kentucky Home', 'The mansion at the state park stages An Old Kentucky Christmas Carol on December weekends.'),
                   ('48 years', 'Trees of Christmas', 'The Houchens Center in Bowling Green has decorated its trees for 48 Decembers, this year on Christmas songs.'),
                   ('10 years', 'SoKY Ice Rink', 'Downtown Bowling Green&rsquo;s outdoor rink is in its tenth season.'),
                   ('2026', 'This year', 'Paducah&rsquo;s Community Christmas at Bob&rsquo;s Drive-In is in its fifth year, free, with a gift for every child.')],
            today=[('An Old Kentucky Christmas Carol', 'Bardstown, December 11, 12, 18 and 19.'), ('Christmas in the Park', 'Elizabethtown, nightly to January 1.'),
                   ('SoKY Ice Rink', 'Bowling Green, Thursday to Sunday to January 30.'), ('Holly Jolly Christmas Experience', 'Elizabethtown, December 11, 12, 18 and 19.'),
                   ('Trees of Christmas', 'Bowling Green, to December 23.')],
            kid='At Trees of Christmas, guess which Christmas song each tree is about before you read its sign.')
HIST_FAQ = [('When is Christmas in the Park in Elizabethtown?', 'Nightly from November 25, 2026 to January 1, 2027, 6 to 11 pm, on the road around Freeman Lake Park. The city says it is free and open to the public.'),
            ('When is the SoKY Ice Rink open?', 'Thursday to Sunday, 1 to 9 pm, from November 20 to December 20, then December 26 to 31 and January 1 to 30, 2027, with extra holiday days December 21 to 24. Adults $12, children under 12 $10, ages 4 and under free.'),
            ('Which areas does this guide cover?', 'Elizabethtown, Radcliff and Fort Knox, Bardstown, Owensboro, Hopkinsville, Henderson and Paducah, plus the biggest events from our Louisville, Lexington and Bowling Green guides. Northern Kentucky is on our Cincinnati guide.'),
            ('Is there a Christmas train in Kentucky?', 'Yes, though most are sold out for 2026. The Polar Express runs from Stearns to December 22, and the Kentucky Railway Museum in New Haven has Brunch with Santa on December 13 and 20. Our Kentucky train guide has every ride.')]
EXTRA_SQL = []
