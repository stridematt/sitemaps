from ev_nc_all import pick
from reg_nc_base import NC, G, nb, cid_for, EVE, TRAIN_LINKS, TR_X, trains, TRAIN_ROWS, auto_break, auto_calm
E = pick('cln'); cid = cid_for(E)

# Search Console (GW, 28 days to Dec 9 2026): this area is searched by event: the Polar Express in Spencer (its event page
# has 7,022 impressions and 75 clicks at position 7.5, and the Charlotte guide leads with it, so it stays out of this
# guide's description), the Concord and Kannapolis parades (Concord's is past; Kannapolis on December 12 is still to come,
# its page at position 8.4 with no clicks), Birkdale Village (tree lighting past; Santa and the rink still on) and Christmas in
# Davidson (past). The guide leads with Speedway Christmas, the weekend page with the Kannapolis parade.
R = dict(NC, key='concord-lake-norman', lat=35.45, lng=-80.75, path=G.format('concord-lake-norman'), name='Concord and Lake Norman',
         short='Concord', say='Concord and Lake Norman', **{'in': 'in Concord and Lake Norman'},
         h1='Christmas Events in Concord, Kannapolis and Lake Norman for Kids, Families and Couples (2026)',
         seo_title='Concord and Lake Norman Christmas Events 2026 for Kids',
         seo_desc='Christmas in Concord, Kannapolis, Huntersville and Mooresville: Speedway Christmas, the free Kannapolis lights, Birkdale on Ice and a lighted boat parade.',
         towns=['Concord', 'Kannapolis', 'Huntersville', 'Cornelius', 'Mooresville', 'Spencer', 'China Grove'],
         picks=['speedway-christmas-concord-nc', 'celebration-of-lights-and-winterland-express-kannapolis-nc', 'the-polar-express-train-ride-spencer-nc',
                '8th-annual-lake-norman-lighted-christmas-boat-parade-huntersville-nc', 'birkdale-on-ice-at-birkdale-village-huntersville-nc', 'santa-at-birkdale-village-huntersville-nc',
                'kannapolis-christmas-parade-nc', 'snowland-at-great-wolf-lodge-concord-nc', 'a-christmas-carol-at-the-swanee-theatre-kannapolis-nc',
                'holiday-model-train-display-at-the-swanee-theatre-kannapolis-nc', 'a-classic-christmas-in-mooresville-nc', 'holiday-living-history-day-at-hugh-torance-house-and-store-huntersville-nc'],
         nb=nb('concord-lake-norman'),
         faq_events=['speedway-christmas-concord-nc', 'celebration-of-lights-and-winterland-express-kannapolis-nc', 'the-polar-express-train-ride-spencer-nc',
                     '8th-annual-lake-norman-lighted-christmas-boat-parade-huntersville-nc', 'birkdale-on-ice-at-birkdale-village-huntersville-nc', 'kannapolis-christmas-parade-nc'])

LEDE = ('North of Charlotte, Christmas runs from the racetrack to the lake. Speedway Christmas lights the track in Concord every night, Kannapolis keeps Village Park lit and free through December 30, '
        'and the Polar Express leaves from the transportation museum in Spencer. Around Lake Norman there is skating at Birkdale Village, Santa there Thursday to Sunday, and a lighted boat parade on December 19. '
        'Every event here was checked against its host&rsquo;s own listing, and the ones already over are off the page.')
WHO = [('With our kids', 'Free Santa photos and the lighted carousel at the <a href="/christmas-events/celebration-of-lights-and-winterland-express-kannapolis-nc">Kannapolis Celebration of Lights</a>.'),
       ('With the grandparents and cousins', 'One car through <a href="/christmas-events/speedway-christmas-concord-nc">Speedway Christmas</a>, with the music on 101.3 FM.'),
       ('Just the two of us', 'A skating session at <a href="/christmas-events/birkdale-on-ice-at-birkdale-village-huntersville-nc">Birkdale on Ice</a>, then dinner in the village.')]
HOW_H = 'How we&rsquo;d plan Christmas north of Charlotte with this guide'
HOW = ['<strong><a href="#find">Narrow it by town</a></strong>. Concord and Kannapolis are off I-85; Huntersville, Cornelius and Mooresville sit along I-77 by the lake; Spencer and China Grove are further up I-85.',
       '<strong>Open a card</strong> to see its times, price, ages and map, our note for parents, and a way to save it to your calendar.',
       '<strong>Go early in the week.</strong> Speedway Christmas says Friday and Saturday nights have the longest waits; it suggests Sunday or Thursday.']
BIG_P = 'The twelve we would plan a Concord and Lake Norman December around, from the speedway to the lake. Dates match each host&rsquo;s page; open a card for prices and our note.'
FOUND_WHERE = 'in Concord, Kannapolis, Huntersville, Cornelius, Mooresville, Spencer and China Grove'
DAYS_H = 'Our perfect Christmas day around Concord and Lake Norman, three ways'
DAYS_P = 'A Kannapolis Saturday with our kids, the lake with the whole family, and a weeknight drive for the two of us. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='Trains, a parade and the park lights', lede='Saturday, December 12, Kannapolis.',
      stops=[('10 am', 'cookies-and-cocoa-with-santa-at-the-message-community-church-kannapolis-nc', 'Cookies and Cocoa with Santa', 'Free, 10 am to noon.'),
             ('Afternoon', 'holiday-model-train-display-at-the-swanee-theatre-kannapolis-nc', 'Holiday Model Train Display', 'Free at the Swanee Theatre.'),
             ('6 pm', 'kannapolis-christmas-parade-nc', 'Kannapolis Christmas Parade', 'Free, then walk over to the Village Park lights.')],
      x=f'In Spencer instead? <a href="#{cid("cookies-cocoa-and-christmas-with-mrs-claus-at-the-nc-museum-of-dolls-spencer-nc")}" data-card="">Cookies and cocoa with Mrs. Claus</a> at the NC Museum of Dolls is 1 to 3 pm, $20.'),
 dict(k='family', who='With the whole family', ti='Birkdale, then the boat parade', lede='Saturday, December 19, Huntersville.',
      stops=[('Afternoon', 'birkdale-on-ice-at-birkdale-village-huntersville-nc', 'Birkdale on Ice', '$18 for a 75 minute session.'),
             ('5 pm', '8th-annual-lake-norman-lighted-christmas-boat-parade-huntersville-nc', 'Lake Norman Lighted Christmas Boat Parade', 'Boats pass Blythe Landing and Ramsey Creek Park.')],
      x=f'Rather shop? The <a href="#{cid("lkn-holiday-mega-market-at-charles-mack-citizen-center-mooresville-nc")}" data-card="">LKN Holiday Mega Market</a> in Mooresville is free that weekend.'),
 dict(k='couple', who='Just the two of us', ti='A show, then the speedway lights', lede='Friday, December 18. We&rsquo;d book the sitter early.',
      stops=[('7 pm', 'a-christmas-carol-at-the-swanee-theatre-kannapolis-nc', 'A Christmas Carol at the Swanee Theatre', '$25 a person.'),
             ('After', 'speedway-christmas-concord-nc', 'Speedway Christmas', 'Open until 10 pm.')],
      x=f'Rather stay in? <a href="#{cid("snowland-at-great-wolf-lodge-concord-nc")}" data-card="">Snowland at Great Wolf Lodge</a> comes with a stay at the lodge.'),
]
TR_H = 'Christmas train rides near Concord and Lake Norman'
TR_P = 'The Polar Express runs from the North Carolina Transportation Museum in Spencer through December 23, and the Winterland Express rides through the Kannapolis lights.'
TRAINS = trains('Santa trains near Concord', [TRAIN_ROWS['spencer'], TRAIN_ROWS['denton'], TRAIN_ROWS['tweetsie']],
                'The Polar Express in Spencer, the Country Christmas Train in Denton and Tweetsie Christmas in Blowing Rock.')
BREAK_H = 'Things to do around Concord and Lake Norman with kids December 26 to 30, 2026'
BREAK_P = 'The speedway, the Kannapolis lights and the Birkdale rink keep going after Christmas.'
BREAK = auto_break(E)
CALM_P = 'For a quieter outing, the Hugh Torance House holiday day is free and small, and the libraries in Huntersville run a letters to Santa group and a gingerbread contest.'
CALM = auto_calm(E)
NEAR = nb('concord-lake-norman')
HIST = dict(h='The story of Christmas around Concord and Lake Norman',
            lede='The Lake Norman boat parade is in its 8th year, the Polar Express departs from the state&rsquo;s transportation museum, and Kannapolis lights Village Park every year.',
            steps=[('8 years', 'The Lake Norman Lighted Christmas Boat Parade', 'Decorated boats finish at the Duke Energy Explorium; spectators bring toys for Toys for Little Smiles.'),
                   ('Rail history', 'The Polar Express in Spencer', 'The North Carolina Transportation Museum runs the train from its grounds in Spencer.'),
                   ('Track lights', 'Speedway Christmas', 'Charlotte Motor Speedway lights its grounds for a drive-through set to music on the radio.'),
                   ('2026', 'This year', 'Kannapolis opened its Celebration of Lights on November 13; it runs nightly to December 30.')],
            today=[('Speedway Christmas', 'Concord, nightly into January.'), ('Celebration of Lights', 'Kannapolis, free, through December 30.'),
                   ('The Polar Express', 'Spencer, through December 23.'), ('Lake Norman boat parade', 'December 19.'), ('Birkdale on Ice', 'Huntersville, into January.')],
            kid='At the Hugh Torance House in Huntersville, the holiday living history day on December 13 is free from 1 to 4 pm.')
HIST_FAQ = [('When is Speedway Christmas open in 2026?', 'Nightly from November 20 to December 23 and again December 25 to January 3, 6 to 10 pm, at Charlotte Motor Speedway in Concord. Value Nights cost less than Village Nights, which add the Christmas Village.'),
            ('Is the Kannapolis Celebration of Lights free?', 'Yes. The city lists free admission and free Santa photos at Village Park, open nightly through December 30, 5:30 to 9 pm Sunday to Thursday and to 10 pm Friday and Saturday.'),
            ('Which towns does this guide cover?', 'Concord, Kannapolis, Harrisburg, Salisbury and Spencer, and the Lake Norman towns of Huntersville, Cornelius, Davidson and Mooresville. Charlotte has its own guide.'),
            ('When is the Lake Norman boat parade?', 'Saturday, December 19, 2026, from 5 to 7:30 pm, passing Blythe Landing, Ramsey Creek Park and The Peninsula Yacht Club before the finale at the Duke Energy Explorium.')]
EXTRA_SQL = []
