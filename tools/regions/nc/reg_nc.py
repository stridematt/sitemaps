from ev_nc_all import A, pick
from reg_nc_base import NC, G, STATE, CITY, REGIONS, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break
# The state guide: Asheville and the mountains, Wilmington and the coast, Fayetteville, Rocky Mount and Greenville (its own
# cards) and a few of the biggest events the other guides carry (cards from mk_reuse.py and the region guides, same checks).
REUSE = ['speedway-christmas-concord-nc', 'nc-chinese-lantern-festival-cary-nc', 'celebration-of-lights-and-winterland-express-kannapolis-nc']
E = pick('nc') + [next(e for e in A if e['slug'] == s) for s in REUSE]
cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): statewide searches are trains (the North Carolina train guide has 7,322
# impressions) and events by name. The Polar Express in Spencer, Tanglewood, the FestiBull and Pullen Park already rank on
# their own pages and lead the Charlotte, Winston-Salem, Durham and Raleigh guides, so they stay out of this description.
# Asheville and Wilmington town pages had 596 and 1,009 impressions; Carolina Beach's parade and flotilla are past. This
# guide leads with Biltmore's Candlelight Christmas Evenings (only it carries them); the weekend page with Winter Lights.
NAV = dict(G=G, state='North Carolina',
           regions=[('raleigh', 'Raleigh', 'Raleigh, Wendell and Pullen Park', []),
                    ('wake-county', 'Cary and Wake County', 'Cary, Apex, Holly Springs, Fuquay-Varina, Wake Forest, Clayton and Smithfield', []),
                    ('durham', 'Durham', 'Durham, Chapel Hill, Carrboro, Hillsborough and Pittsboro', []),
                    ('charlotte', 'Charlotte', 'Charlotte, Matthews, Mint Hill, Waxhaw, Gastonia and McAdenville', []),
                    ('concord-lake-norman', 'Concord and Lake Norman', 'Concord, Kannapolis, Spencer, Huntersville, Cornelius and Mooresville', []),
                    ('greensboro', 'Greensboro', 'Greensboro, High Point, Burlington, Graham, Thomasville and Asheboro', []),
                    ('winston-salem', 'Winston-Salem', 'Winston-Salem, Clemmons and Kernersville', [])],
           here=['Asheville', 'Wilmington', 'Fayetteville', 'Blowing Rock'],
           here_name='Asheville, Wilmington and the rest of the state',
           weekend=STATE + '/this-weekend',
           intro='Rally splits North Carolina into five city guides, two region guides and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
_ALL = [(G.format(k), n) for k, n in CITY + REGIONS]
R = dict(NC, key='north-carolina', lat=35.55, lng=-79.4, path=STATE, name='North Carolina',
         short='North Carolina', say='North Carolina', around='across North Carolina', area='North Carolina', state=True, nav=NAV, **{'in': 'in North Carolina'},
         h1='North Carolina Christmas Events for Kids, Families and Couples (2026): Asheville, Wilmington and Every Region',
         seo_title='North Carolina Christmas Events 2026 for Kids and Families',
         seo_desc='Christmas events across North Carolina: Candlelight Christmas Evenings at Biltmore, Winter Lights in Asheville, Tweetsie Christmas and Wilmington by the sea.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in '
                     + ', '.join(f'<a href="{p}">{n}</a>' for p, n in _ALL[:-1]) + f' and <a href="{_ALL[-1][0]}">{_ALL[-1][1]}</a>.</p>'),
         towns=['Asheville', 'Brevard', 'Blowing Rock', 'Wilmington', 'Leland', 'Kure Beach', 'Fayetteville', 'Rocky Mount', 'Greenville', 'Tarboro', 'Mount Airy'],
         picks=['candlelight-christmas-evenings-asheville-nc', 'winter-lights-asheville-nc', 'tweetsie-christmas-at-tweetsie-railroad-blowing-rock-nc',
                'speedway-christmas-concord-nc', 'nc-chinese-lantern-festival-cary-nc', 'celebration-of-lights-and-winterland-express-kannapolis-nc',
                'leland-in-lights-nc', 'holiday-train-and-light-spectacular-at-wilmington-railroad-museum-nc', 'merry-and-bright-holiday-of-lights-at-poplar-grove-wilmington-nc',
                'festival-of-lights-brevard-nc', 'festival-of-lights-at-sweet-valley-ranch-fayetteville-nc', 'christmas-town-u-s-a-mcadenville-nc'],
         nb=_ALL,
         faq_events=['candlelight-christmas-evenings-asheville-nc', 'winter-lights-asheville-nc', 'tweetsie-christmas-at-tweetsie-railroad-blowing-rock-nc',
                     'leland-in-lights-nc', 'holiday-train-and-light-spectacular-at-wilmington-railroad-museum-nc', 'christmas-town-u-s-a-mcadenville-nc'])

LEDE = ('North Carolina does Christmas from the Blue Ridge to the beaches. Biltmore lights the house for Candlelight Christmas Evenings, the NC Arboretum in Asheville runs Winter Lights into January, '
        'and Tweetsie Railroad near Blowing Rock puts a steam train through its Christmas lights. On the coast, Leland in Lights and the Wilmington Railroad Museum&rsquo;s train show carry the season to the sea. '
        'The biggest events from our city and region guides are here too, and every listing was confirmed with its host.')
WHO = [('With our kids', 'An evening walk through <a href="/christmas-events/winter-lights-asheville-nc">Winter Lights at the NC Arboretum</a>, one price for the car.'),
       ('With the grandparents and cousins', 'The steam train and rides at <a href="/christmas-events/tweetsie-christmas-at-tweetsie-railroad-blowing-rock-nc">Tweetsie Christmas</a>; under 3 ride free.'),
       ('Just the two of us', '<a href="/christmas-events/candlelight-christmas-evenings-asheville-nc">Candlelight Christmas Evenings at Biltmore</a>, with dinner booked on the estate.')]
HOW_H = 'How we&rsquo;d plan a North Carolina Christmas with this guide'
HOW = ['<strong><a href="#find">Start with a town</a></strong>. The state is eight hours from Murphy to Manteo, so filter to the mountains, the Triangle, the Triad, Charlotte or the coast.',
       '<strong>Open a card</strong> and you get hours, prices, ages and the address, plus a note from us and a calendar button.',
       '<strong>Lean on the city and region guides.</strong> Raleigh, Charlotte, Durham, Greensboro and Winston-Salem each have a full guide; this page holds the rest of the state and the headliners.']
BIG_P = 'Twelve worth planning a North Carolina December around, mountains to coast. Every date matches its organizer; open a card for prices and our note.'
FOUND_WHERE = 'in Asheville, Wilmington, Fayetteville, Rocky Mount and Blowing Rock, and the biggest events of our city and region guides'
DAYS_H = 'Our perfect Christmas day in North Carolina, three ways'
DAYS_P = 'A mountain Saturday with our kids, a coast day with the whole family, and an evening at Biltmore for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Breakfast with Santa, then Winter Lights', lede='Saturday, December 12, Asheville.',
      stops=[('9 am', 'breakfast-with-santa-at-hometrust-park-asheville-nc', 'Breakfast with Santa at HomeTrust Park', '$31.50 adults, $21.50 children.'),
             ('Evening', 'winter-lights-asheville-nc', 'Winter Lights at the NC Arboretum', 'One ticket a car; plan on at least an hour.')],
      x=f'Further south? The <a href="#{cid("festival-of-lights-brevard-nc")}" data-card="">Brevard Festival of Lights</a> is $8 a person that weekend.'),
 dict(k='family', who='With the whole family', ti='A drone show, then the railroad lights', lede='Saturday, December 19, Wilmington.',
      stops=[('Afternoon', 'home-alone-in-concert-wilmington-nc', 'Home Alone in Concert', 'At the Wilson Center.'),
             ('5 pm', 'holidays-on-water-drone-show-and-santa-wilmington-nc', 'Holidays on Water Drone Show and Santa', 'Free, 5 to 8 pm.'),
             ('Later', 'holiday-train-and-light-spectacular-at-wilmington-railroad-museum-nc', 'Holiday Train and Light Spectacular', '$5 a person; under 2 free.')],
      x=f'Rather stay in Leland? <a href="#{cid("leland-in-lights-nc")}" data-card="">Leland in Lights</a> runs the Leland Express on weekend nights.'),
 dict(k='couple', who='Just the two of us', ti='Candlelight at Biltmore', lede='Any evening into January. We&rsquo;d book the sitter early.',
      stops=[('Afternoon', 'candlelight-christmas-evenings-asheville-nc', 'Biltmore estate grounds', 'Every Candlelight ticket includes daytime admission to the grounds.'),
             ('Evening', 'candlelight-christmas-evenings-asheville-nc', 'Candlelight Christmas Evenings', 'Reserve an estate restaurant ahead.')],
      x=f'Closer to the coast? <a href="#{cid("merry-and-bright-holiday-of-lights-at-poplar-grove-wilmington-nc")}" data-card="">Merry and Bright at Poplar Grove</a> is $10 a person.'),
]
TR_H = 'Christmas train rides in North Carolina'
TR_P = 'Santa trains run across the state: Tweetsie in Blowing Rock, the Polar Express in Spencer and Bryson City, the Country Christmas Train in Denton and the Santa Express in New Hill.'
TRAINS = trains('Santa trains across North Carolina', [TRAIN_ROWS['tweetsie'], TRAIN_ROWS['bryson'], TRAIN_ROWS['spencer'], TRAIN_ROWS['denton'], TRAIN_ROWS['newhill'], TRAIN_ROWS['aberdeen']],
                'Mountain, Piedmont and Sandhills rides; the ride pages have the dates.')
BREAK_H = 'Things to do in North Carolina with kids December 26 to 30, 2026'
BREAK_P = 'The big light shows run past Christmas, several into January.'
BREAK = auto_break(E)
CALM_P = 'Leland plans sensory friendly Santa visits on December 12, and the Wilmington and Rocky Mount libraries have short, free storytimes and crafts.'
CALM = [('Sensory friendly', [('sensory-friendly-santa-visits-leland-nc', 'the town plans a calmer Santa visit, noon to 3 pm.')]),
        ('Small and short', [('winter-wonderland-holiday-storytime-wilmington-nc', 'a half hour outdoor storytime.'),
                             ('santa-comes-to-the-library-rocky-mount-nc', 'an hour with Santa at the library.')])]
NEAR = _ALL
HIST = dict(h='The story of Christmas in North Carolina',
            lede='Biltmore&rsquo;s candlelight evenings, McAdenville&rsquo;s Christmas Town U.S.A. and the Polar Express in Spencer are the traditions families travel for.',
            steps=[('Estate', 'Candlelight Christmas Evenings at Biltmore', 'A Norway spruce and luminaries light the way to the house, November 3 to January 9.'),
                   ('Town lights', 'Christmas Town U.S.A.', 'McAdenville lights its downtown every night, December 1 to 26.'),
                   ('Mountain rail', 'Tweetsie Christmas', 'A historic steam locomotive pulls an open-air Christmas train near Blowing Rock.'),
                   ('2026', 'This year', 'Winter Lights at the NC Arboretum adds mushroom, lily pad and dragonfly displays.')],
            today=[('Candlelight Christmas Evenings', 'Biltmore, into January.'), ('Winter Lights', 'Asheville, through January 3.'),
                   ('Tweetsie Christmas', 'Blowing Rock, select evenings to December 23.'), ('Leland in Lights', 'nightly through January 3.'),
                   ('Christmas Town U.S.A.', 'McAdenville, to December 26.')],
            kid='At Tweetsie Railroad, children 2 and under ride the Christmas train free.')
HIST_FAQ = [('When are Candlelight Christmas Evenings at Biltmore in 2026?', 'Evenings from November 3, 2026 to January 9, 2027. The price depends on the ticket type, and every Candlelight ticket includes daytime admission to the grounds and Antler Hill Village.'),
            ('When is Winter Lights at the NC Arboretum?', 'Nightly from November 13, 2026 to January 3, 2027, in Asheville. Tickets are sold by the car in Value, Standard and Peak tiers; gate tickets cost extra.'),
            ('Which areas does this guide cover?', 'Asheville and the mountains, Blowing Rock, Wilmington and the coast, Fayetteville, Rocky Mount, Greenville and Mount Airy, plus the biggest events of our Raleigh, Charlotte, Durham, Greensboro, Winston-Salem, Cary and Wake County, and Concord and Lake Norman guides.'),
            ('Is there a Christmas train in North Carolina?', 'Yes: Tweetsie Christmas in Blowing Rock, the Polar Express in Spencer and Bryson City, the Country Christmas Train at Denton FarmPark, the Santa Express in New Hill and the Wilmington Railroad Museum&rsquo;s holiday train.')]
EXTRA_SQL = []
