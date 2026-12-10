"""The New Mexico state guide (Dec 10 2026, state autopilot, one pass; docs/new-mexico-regions.md). Albuquerque is a city guide
and takes its suburbs (Belen, Bernalillo, Corrales, Rio Rancho, Los Lunas, Edgewood); this page takes Santa Fe, Las Cruces, Los
Alamos, Carlsbad, Farmington and Roswell, plus the biggest Santa Fe events of the Albuquerque guide and River of Lights (the same
events, rechecked). New Mexico is on Mountain Time (America/Denver)."""
import os, re, html as _H
from ev_nm_all import A, pick
NM = dict(st='NM', state_name='New Mexico', state_hub='/new-mexico-events/best-christmas-activities', folder='new-mexico-events',
          tz='America/Denver', off='-07:00', checked='2026-12-10', today='2026-12-11',
          train=('/blog/christmas-train-ride-new-mexico', 'New Mexico Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/new-mexico-events/{}/best-christmas-activities'
ABQ = G.format('albuquerque')
STATE = '/new-mexico-events/best-christmas-activities'
E = pick('nm')
_slug = lambda s: re.sub(r'[^a-z0-9]+', '-', _H.unescape(re.sub(r'<[^>]+>', '', s)).lower()).strip('-')
def cid(slug):
    e = next(x for x in E if x['slug'] == slug)
    return 'ev-' + _slug(e['town']) + '-' + _slug(e['n'])[:40].rstrip('-')

# Search Console (GW, sc-domain:rallytakesthetrain.com, STANDARD, 28 days to Dec 10 2026): the state's searches are mostly
# Albuquerque's (the Twinkle Light Parade page 2,391, the Albuquerque town page 1,892 with 55 clicks, River of Lights 959) and
# Christmas trains (the New Mexico train guide 3,683 with 96 clicks: "santa fe polar express", "polar express new mexico").
# For this page's towns: the Carlsbad town page 463 impressions (12 clicks at 8.2) and "christmas on the pecos 2026" (174 on the
# town page, 95 on the boat tours page at 8.5, no clicks), Las Cruces 367, Santa Fe 356 (13 clicks at 8.9), Los Lunas 571 (its
# parade, past), /christmas-events/new-mexico 76. No page of ours wins a Pecos query at 8 or better with clicks, so the guide
# leads with Christmas on the Pecos; the weekend page with Las Posadas on the Santa Fe Plaza (December 13). River of Lights,
# the Twinkle Light Parade and the Luminaria Tour are the Albuquerque guide's, and the trains the train guide's (guideSkip).
NAV = dict(G=G, state='New Mexico',
           regions=[('albuquerque', 'Albuquerque', 'Albuquerque, Rio Rancho, Corrales, Bernalillo, Los Lunas, Belen and Edgewood', [])],
           here=['Santa Fe', 'Las Cruces', 'Los Alamos', 'Carlsbad'],
           here_name='Santa Fe, Las Cruces, Los Alamos and Carlsbad',
           weekend=STATE + '/this-weekend',
           intro='Rally splits New Mexico into the Albuquerque guide and this page. Pick your part of the state: each guide has every event we checked there.',
           foot='')
R = dict(NM, key='new-mexico', lat=34.5, lng=-106.0, path=STATE, name='New Mexico',
         short='New Mexico', say='New Mexico', around='across New Mexico', area='New Mexico', state=True, nav=NAV, **{'in': 'in New Mexico'},
         h1='Christmas Events in New Mexico for Kids, Families and Couples (2026): Santa Fe, Las Cruces, Carlsbad and Every Region',
         seo_title='New Mexico Christmas Events for Kids 2026',
         seo_desc='Christmas events for kids across New Mexico: Christmas on the Pecos in Carlsbad, Las Posadas and La Luz de las Noches in Santa Fe, and the biggest of Albuquerque.',
         state_line=('<p class="rb-q">Looking for more Christmas things to do with kids? Our <a href="' + ABQ + '">Albuquerque guide</a> has every event in '
                     'Albuquerque, Rio Rancho, Corrales, Bernalillo, Los Lunas, Belen and Edgewood.</p>'),
         towns=['Santa Fe', 'Carlsbad', 'Las Cruces', 'Mesilla', 'Radium Springs', 'Los Alamos', 'Lamy', 'Albuquerque'],
         picks=['christmas-on-the-pecos-boat-tours-carlsbad-nm', 'pecos-express-holiday-train-carlsbad-nm', 'la-luz-de-las-noches-santa-fe-nm',
                '50th-annual-las-posadas-on-the-santa-fe-plaza-nm', 'christmas-eve-farolito-walk-on-canyon-road-santa-fe-nm',
                'christmas-carols-and-luminarias-on-the-plaza-in-old-mesilla-nm', 'fort-selden-noches-de-las-luminarias-radium-springs-nm',
                'skate-dona-ana-las-cruces-nm', 'luminaria-walk-at-north-mesa-stables-los-alamos-nm', 'home-alone-and-hot-chocolate-at-peec-nature-center-los-alamos-nm',
                'river-of-lights-albuquerque-nm', 'pablos-holiday-express-at-sky-railway-lamy-nm'],
         nb=[(ABQ, 'Albuquerque'), ('/texas-events/el-paso/best-christmas-activities', 'El Paso'), ('/arizona-events/tucson/best-christmas-activities', 'Tucson'),
             ('/colorado-events/best-christmas-activities', 'Colorado'), ('/arizona-events/best-christmas-activities', 'Arizona')],
         faq_events=['christmas-on-the-pecos-boat-tours-carlsbad-nm', 'la-luz-de-las-noches-santa-fe-nm', '50th-annual-las-posadas-on-the-santa-fe-plaza-nm',
                     'christmas-eve-farolito-walk-on-canyon-road-santa-fe-nm', 'skate-dona-ana-las-cruces-nm', 'luminaria-walk-at-north-mesa-stables-los-alamos-nm'])

LEDE = ('A New Mexico Christmas is lit by candles in paper bags as much as by strings of bulbs. Santa Fe walks Las Posadas around the Plaza on December 13 and lines Canyon Road with farolitos on Christmas Eve, Old Mesilla fills its plaza with luminarias and carols the same night, and Fort Selden near Las Cruces holds its own Noche de las Luminarias on December 19. '
        'Down in Carlsbad, Christmas on the Pecos sends boats and a new train past the lit riverfront every night but Christmas Eve, and La Luz de las Noches opens the Santa Fe Botanical Garden from December 17. '
        'Albuquerque has its own guide; its River of Lights is here too. Every listing was checked on the organizer&rsquo;s own site, and anything already over is off the page.')
WHO = [('With our kids', 'The 30-minute <a href="/christmas-events/pecos-express-holiday-train-carlsbad-nm">Pecos Express</a> through the Carlsbad lights, six departures a night.'),
       ('With the grandparents and cousins', 'Walking with the procession at <a href="/christmas-events/50th-annual-las-posadas-on-the-santa-fe-plaza-nm">Las Posadas</a> on the Santa Fe Plaza, then carols in the Palace courtyard.'),
       ('Just the two of us', 'A Christmas Eve stroll on the <a href="/christmas-events/christmas-eve-farolito-walk-on-canyon-road-santa-fe-nm">Canyon Road Farolito Walk</a>, from sundown.')]
HOW_H = 'How we&rsquo;d plan a New Mexico Christmas with this guide'
HOW = ['<strong><a href="#find">Pick a town in the filters</a></strong>. Santa Fe and Los Alamos are an hour or so north of Albuquerque, Las Cruces and Mesilla about three and a half hours south, and Carlsbad down in the southeast corner, so we would give each its own trip.',
       '<strong>Open an event</strong> for its hours, prices, ages, a map and our note for parents.',
       '<strong>Use the Albuquerque guide</strong> for the city and its towns, from Rio Rancho to Belen; this page carries River of Lights and the Santa Fe events it shares.']
BIG_P = 'Twelve to build a New Mexico December around, from the Pecos River in Carlsbad to the Santa Fe Plaza. Each one is confirmed with its organizer; open it for hours, prices and our advice.'
TRAIN_LINKS = [('/blog/christmas-train-ride-new-mexico', 'New Mexico Christmas train rides'),
               ('/christmas-train-rides/new-mexico/pablos-holiday-express-lamy', 'Pablo&rsquo;s Holiday Express, Lamy'),
               ('/christmas-train-rides/new-mexico/santas-holiday-express-chama', 'Santa&rsquo;s Holiday Express, Chama')]
EVE = ('Planning Christmas Eve? Follow <a href="/christmas-eve-tracker">Rally&rsquo;s Christmas Eve Express</a> live, and find service times near you with '
       'our <a href="/christmas-eve-services-near-me">Christmas Eve services search</a>.')
FOUND_WHERE = 'in Santa Fe, Las Cruces, Mesilla, Los Alamos and Carlsbad and the biggest events of our Albuquerque guide'
DAYS_H = 'Our perfect Christmas day in New Mexico, three ways'
DAYS_P = 'A Los Alamos Saturday with our kids, a Carlsbad evening with the whole family, and a Santa Fe night for two. The linked stops open their cards.'
DAYS = [
 dict(k='kids', who='With the kids', ti='A movie, then the luminarias', lede='Saturday, December 12, Los Alamos.',
      stops=[('4 pm', 'home-alone-and-hot-chocolate-at-peec-nature-center-los-alamos-nm', 'Home Alone and Hot Chocolate', 'The movie at the PEEC Nature Center, $10 adults and $8 children.'),
             ('6:45 pm', 'luminaria-walk-at-north-mesa-stables-los-alamos-nm', 'Luminaria Walk', 'North Mesa Stables until 8, free.')],
      x=f'In Santa Fe instead? The library&rsquo;s <a href="#{cid("kids-make-a-gingerbread-house-santa-fe-nm")}" data-card="">gingerbread house drop-in</a> runs 2 to 3:30 pm that day.'),
 dict(k='family', who='With the whole family', ti='Train and boat on the Pecos', lede='Any night but Christmas Eve, Carlsbad.',
      stops=[('6 pm', 'pecos-express-holiday-train-carlsbad-nm', 'Pecos Express', 'The first train of the night, about 30 minutes through the lights.'),
             ('7:30 pm', 'christmas-on-the-pecos-boat-tours-carlsbad-nm', 'Christmas on the Pecos boat tour', 'Noelle leaves at 7:30 from Pecos River Village; life vests for kids 12 and under.')],
      x=f'Down near Las Cruces? <a href="#{cid("skate-dona-ana-las-cruces-nm")}" data-card="">Skate Dona Ana</a> is a covered rink, $11 with skates.'),
 dict(k='couple', who='Just the two of us', ti='A garden of lights in Santa Fe', lede='An evening between December 17 and 31, Santa Fe. We&rsquo;d book the sitter early.',
      stops=[('4:30 pm', 'la-luz-de-las-noches-santa-fe-nm', 'La Luz de las Noches', 'The Santa Fe Botanical Garden on Museum Hill, lit until 7:30.')],
      x=f'On Christmas Eve, the <a href="#{cid("christmas-eve-farolito-walk-on-canyon-road-santa-fe-nm")}" data-card="">Canyon Road Farolito Walk</a> starts at sundown.'),
]
TR_H = 'Christmas train rides in New Mexico'
TR_P = 'New Mexico&rsquo;s Christmas trains run from Lamy near Santa Fe, on the Cumbres and Toltec line out of Chama, and at Christmas on the Pecos in Carlsbad. Each ride&rsquo;s page has its dates and seats.'
RIDE = [('/christmas-train-rides/new-mexico/pablos-holiday-express-lamy', 'Pablo&rsquo;s Holiday Express at Sky Railway', 'Lamy', 'A Christmas train from the Lamy depot near Santa Fe.'),
        ('/christmas-train-rides/new-mexico/santas-holiday-express-chama', 'Santa&rsquo;s Holiday Express', 'Chama', 'The Cumbres and Toltec Scenic Railroad&rsquo;s Santa train.')]
TRAINS = [dict(k='near', who='Christmas trains', ti='Santa trains across New Mexico', lede='Each ride&rsquo;s page has its dates, prices and seats.', rows=[('Dates on its page',) + r for r in RIDE])]
TR_X = 'Our <a href="/blog/christmas-train-ride-new-mexico">New Mexico Christmas train rides guide</a> lists every ride in the state, with dates and prices.'
BREAK_H = 'Things to do in New Mexico with kids December 26 to 30, 2026'
BREAK_P = 'Christmas on the Pecos runs every night to December 31, La Luz de las Noches to December 31, River of Lights to January 3, and Skate Dona Ana stays open into February.'
BREAK = [('December 26 to 30', [('christmas-on-the-pecos-boat-tours-carlsbad-nm', 'nightly to December 31, departures from 6 pm.'),
                                ('pecos-express-holiday-train-carlsbad-nm', 'nightly to December 31, six trains a night.'),
                                ('la-luz-de-las-noches-santa-fe-nm', 'nightly to December 31, 4:30 to 7:30 pm.'),
                                ('river-of-lights-albuquerque-nm', 'nightly to January 3 at the BioPark.'),
                                ('skate-dona-ana-las-cruces-nm', 'open through the break and on to February 15.')])]
CALM_P = 'For a calmer outing, the Santa Fe library&rsquo;s holiday storytime with a Santa Fe Symphony string quartet is an hour on December 21, and the Desert Chorale&rsquo;s pop-up carols on December 16 last thirty minutes.'
CALM = [('Small and short', [('santa-fe-symphony-string-quartet-holiday-storytime-nm', 'an hour of stories and live strings at the library.'),
                             ('santa-fe-desert-chorales-pop-up-carols-nm', 'thirty minutes of carols, 5:30 to 6 pm.')])]
NEAR = R['nb']
HIST = dict(h='The story of Christmas in New Mexico',
            lede='New Mexico keeps Christmas with candlelight: farolitos on Canyon Road, luminarias on the Old Mesilla plaza and at Fort Selden, and the Las Posadas procession around the Santa Fe Plaza.',
            steps=[('50 years', 'Las Posadas on the Plaza', 'The Santa Fe Fiesta Council&rsquo;s procession re-enacts Mary and Joseph&rsquo;s search for lodging and ends in the Palace of the Governors courtyard with carols.'),
                   ('Christmas Eve', 'Farolitos on Canyon Road', 'Thousands of farolitos line the gardens, courtyards and adobe walls of Santa Fe&rsquo;s gallery road from sundown.'),
                   ('Carlsbad', 'Christmas on the Pecos', 'Two boats, Rudolph and Noelle, and a new wheelchair-accessible train carry families past the riverfront lights.'),
                   ('2026', 'This year', 'River of Lights in Albuquerque opens its 29th season, and the Pecos Express train is new for Christmas on the Pecos.')],
            today=[('Christmas on the Pecos', 'Carlsbad, nightly to December 31 (closed December 24).'), ('La Luz de las Noches', 'Santa Fe, December 17 to 31.'),
                   ('Las Posadas', 'Santa Fe Plaza, December 13, 5:30 pm.'), ('Farolito Walk', 'Canyon Road, Christmas Eve.'),
                   ('River of Lights', 'Albuquerque, to January 3.')],
            kid='On Canyon Road, count the farolitos on one adobe wall, then guess how many line the whole road.')
HIST_FAQ = [('When is Christmas on the Pecos in 2026?', 'Every night from November 27 to December 31, 2026, except December 24, from Pecos River Village in Carlsbad. Boats leave every half hour from 6 to 9:30 pm ($20 ages 13 and up, $15 ages 3 to 12), and the Pecos Express train leaves six times from 6 to 9:45 pm ($15 and $10).'),
            ('When is Las Posadas on the Santa Fe Plaza?', 'Sunday, December 13, 2026, from 5:30 to 7 pm on the Santa Fe Plaza; this is the 50th annual procession.'),
            ('Which towns does this guide cover?', 'Santa Fe, Las Cruces and Mesilla, Los Alamos and Carlsbad, plus River of Lights and the Santa Fe events of our Albuquerque guide. Albuquerque, Rio Rancho, Corrales, Bernalillo, Los Lunas, Belen and Edgewood are on the Albuquerque guide.'),
            ('Is there a Christmas train in New Mexico?', 'Yes. Sky Railway runs Pablo&rsquo;s Holiday Express from Lamy, the Cumbres and Toltec Scenic Railroad runs Santa&rsquo;s Holiday Express from Chama, and the Pecos Express rides through the Christmas on the Pecos lights in Carlsbad. Our New Mexico train guide has every ride.')]
EXTRA_SQL = []
