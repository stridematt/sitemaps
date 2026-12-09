# Alabama state guide: the towns outside the region and city guides (Dothan, Opelika, Auburn, Enterprise, Tuscaloosa),
# the biggest events of the Birmingham and Montgomery city guides (their live cards, host-checked when those guides were
# built, read from the live pages Dec 9 2026) and the top picks of the two region guides (same cards, same checks).
# Member-town events checked on their hosts' pages Dec 9 2026 (notes in al-notes.md).
# New (Matt: only big events that are missing): the Victorian Front Porch Christmas Tour in Opelika and Holidays on the
# Plaza in Tuscaloosa. Left off: Christmas at Westgate in Dothan (no 2026 page from the city), Hey Day Holiday in Auburn (the
# market's site is gone), the parades already past (Auburn Dec 5, Enterprise Dec 3, Opelika Dec 4, Tuscaloosa Dec 7) and
# Auburn's and Enterprise's other events, all past. Auburn and Enterprise have no upcoming event we could confirm.
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'va'))
from ev_nova import days
import ev_nal, ev_gc

ST = 'AL'
NPL = 'No price listed by the host'

def plaza(w, s):
    # Holidays on the Plaza 2026-2027 seasonal schedule (liveplaytuscaloosa.com); closed Mon Dec 14 and Dec 24 and 25
    H = {'2026-12-09': ('17:00', '21:00'), '2026-12-10': ('17:00', '21:00'), '2026-12-11': ('17:00', '22:00'), '2026-12-12': ('10:00', '22:00'), '2026-12-13': ('13:00', '17:00'),
         '2026-12-15': ('17:00', '21:00'), '2026-12-16': ('17:00', '21:00'), '2026-12-17': ('17:00', '21:00'), '2026-12-18': ('10:00', '22:00'), '2026-12-19': ('10:00', '22:00'),
         '2026-12-20': ('13:00', '20:00'), '2026-12-21': ('10:00', '21:00'), '2026-12-22': ('10:00', '21:00'), '2026-12-23': ('10:00', '21:00'), '2026-12-26': ('10:00', '22:00'),
         '2026-12-27': ('13:00', '20:00'), '2026-12-28': ('10:00', '21:00'), '2026-12-29': ('10:00', '21:00'), '2026-12-30': ('10:00', '21:00'), '2026-12-31': ('10:00', '18:00'),
         '2027-01-01': ('10:00', '22:00'), '2027-01-02': ('10:00', '22:00'), '2027-01-03': ('13:00', '20:00')}
    return H.get(s)

E = [
 # ---------------------------------------------------------------- Opelika
 dict(slug='victorian-front-porch-christmas-tour-opelika-al', new=True, n='Victorian Front Porch Christmas Tour in Opelika', town='Opelika', tag='Christmas lights', ty='lights history',
      venue='Northside Historic District', street='Northside Historic District', loc='Opelika', zip='36801', lat=32.6496, lng=-85.38073,
      d=[['2026-12-09', '17:00', '21:00', ''], ['2026-12-10', '17:00', '21:00', ''], ['2026-12-11', '17:00', '21:00', ''], ['2026-12-12', '17:00', '21:00', ''], ['2026-12-13', '17:00', '21:00', '']],
      when='December 9 to 13, 2026: driving tour 5 to 9 pm each night; walking tour Saturday, December 12, 6 to 9 pm; rain or shine', cost=NPL, free=False, ages='All ages',
      body=['For five nights the porches of the historic homes in Opelika&rsquo;s Northside Historic District are dressed for an old-fashioned Christmas, and families drive slowly past them from 5 to 9 pm.',
            'On Saturday, December 12, the tour is on foot from 6 to 9 pm. The City of Opelika lists it as rain or shine.'],
      tip='Saturday is the walking night; on the other four nights you see it from the car.',
      host=('City of Opelika', 'https://www.opelika-al.gov/689/Opelikas-Very-Merry-Christmas'), src='https://www.opelika-al.gov/689/Opelikas-Very-Merry-Christmas', signup='No sign-up'),
 dict(slug='rocky-brook-rocket-reindeer-express-opelika-al', n='Rocky Brook Rocket Reindeer Express in Opelika', town='Opelika', tag='Holiday outing', ty='trains lights',
      venue='Opelika Municipal Park (Monkey Park)', street='1102 Denson Dr', loc='Opelika', zip='36801', lat=32.65852, lng=-85.38329,
      d=[['2026-12-11', '17:00', '21:00', ''], ['2026-12-12', '17:00', '21:00', '']],
      when='Friday and Saturday, December 11 and 12, 2026, 5 to 9 pm', cost=NPL, free=False, ages='All ages',
      body=['Opelika Parks and Recreation runs the Rocky Brook Rocket Reindeer Express at Opelika Municipal Park (Monkey Park) for two December evenings.',
            'It falls on the same weekend as the Victorian Front Porch Christmas Tour, a few minutes away.'],
      tip='Pair Saturday with the porch tour&rsquo;s walking night, 6 to 9 pm.',
      host=('City of Opelika', 'https://www.opelika-al.gov/689/Opelikas-Very-Merry-Christmas'), src='https://www.opelika-al.gov/689/Opelikas-Very-Merry-Christmas', signup='No sign-up'),
 # ---------------------------------------------------------------- Tuscaloosa
 dict(slug='holidays-on-the-plaza-tuscaloosa-al', new=True, n='Holidays on the Plaza Ice Rink in Tuscaloosa', town='Tuscaloosa', tag='Holiday outing', ty='outing santa',
      venue='Government Plaza', street='Almon Ave', loc='Tuscaloosa', zip='35401', lat=33.20929, lng=-87.5646,
      d=days('2026-12-09', '2027-01-03', plaza),
      when='Through January 3, 2027, hours by day; closed December 14, 24 and 25; Santa December 12, 19, 20 and 21, 3 to 7 pm',
      cost='$15 skate pass with skates for the day; $12 on Tuesdays and for military; $75 season pass; cashless', free=False, ages='All ages',
      body=['The City of Tuscaloosa puts an outdoor ice rink on Government Plaza downtown for the season, with the Tinsel Trail of decorated trees alongside it, supporting Tuscaloosa&rsquo;s One Place.',
            'A skate pass covers the rink for the whole day and the skate rental. Santa visits from 3 to 7 pm on December 12, 19, 20 and 21, and the rink is closed on December 14, 24 and 25.'],
      tip='Tuesdays are Family Skate Day, $12 a pass instead of $15.',
      host=('City of Tuscaloosa', 'https://liveplaytuscaloosa.com/city-events/holidays-on-the-plaza/'), src='https://liveplaytuscaloosa.com/city-events/holidays-on-the-plaza/', signup='Skate passes on site'),
 # ---------------------------------------------------------------- Dothan
 dict(slug='gardens-aglow-dothan-al', n='Gardens Aglow at Dothan Area Botanical Gardens', town='Dothan', tag='Christmas lights', ty='lights',
      venue='Dothan Area Botanical Gardens', street='5130 Headland Ave', loc='Dothan', zip='36303', lat=31.29547, lng=-85.37146,
      d=[[d, '17:00', '20:00', ''] for d in ('2026-12-11', '2026-12-12', '2026-12-18', '2026-12-19', '2026-12-21', '2026-12-22', '2026-12-23', '2026-12-26')],
      when='December 11, 12, 18, 19, 21, 22, 23 and 26, 2026, 5 to 8 pm',
      cost='Advance online: $10 adults, $8 garden members, $6 ages 4 to 15, ages 3 and under free; $2 more at the gate', free=False, ages='All ages',
      body=['The botanical garden&rsquo;s family Christmas night, with Christmas lights, holiday inflatables and animated displays along the garden paths.',
            'Tickets are for a date and a 30-minute arrival window, and once in you can stay until it closes. Gate tickets, when there are any, cost $2 more.'],
      tip='Buy online for the arrival window you want; gate tickets cost more and depend on the crowd.',
      host=('Dothan Area Botanical Gardens', 'https://dothanbotanicalgardens.com/upcoming-events/'), src='https://dothanbotanicalgardens.com/upcoming-events/', signup='Timed tickets'),
 dict(slug='north-pole-stroll-dothan-al', n='North Pole Stroll in Downtown Dothan', town='Dothan', tag='Santa visit', ty='santa market crafts',
      venue='Porter Park Events Plaza', street='125 N St Andrews St', loc='Dothan', zip='36303', lat=31.22445, lng=-85.39146,
      d=[['2026-12-12', '10:00', '14:00', '']],
      when='Saturday, December 12, 2026, 10 am to 2 pm', cost=NPL, free=False, ages='All ages',
      body=['Dothan Leisure Services fills Porter Park downtown with a kids&rsquo; activity zone with inflatables, photos with Santa, letter writing to the North Pole, face painting and holiday crafts.',
            'Food trucks and local artisan vendors with handmade gifts fill out the morning.'],
      tip='Write the letter to the North Pole there, then go and find Santa for the photo.',
      host=('City of Dothan Leisure Services', 'https://www.dothan.org/calendar.aspx'), src='https://www.dothan.org/calendar.aspx', signup='No sign-up'),
 # ---------------------------------------------------------------- Birmingham (the city guide's live cards)
 dict(slug='glow-wild-a-holiday-lantern-festival-for-everyone-birmingham-al', n='Glow Wild at the Birmingham Zoo', town='Birmingham', tag='Christmas lights', ty='lights animals santa',
      venue='Birmingham Zoo', street='2630 Cahaba Rd', loc='Birmingham', zip='35223', lat=33.48705, lng=-86.77953,
      d=[['2026-11-21', '17:00', '21:00', '2027-01-03']],
      when='Select nights through January 3, 2027, 5 to 9 pm', cost='Advance: $25 adults, $16 kids 2 to 12; members $19 and $12', free=False, ages='All ages',
      body=['A mile-long outdoor route at the Birmingham Zoo, lined with hundreds of handcrafted animal lanterns and more than a million lights, from deep sea creatures to soaring birds.',
            'A Holiday Village has carolers and photo spots, and Santa visits from 5:30 to 7:30 pm on December 12, 19, 20, 21, 22 and 23.'],
      tip='Pick a Santa night (December 12 or 19 to 23) and get there for 5:30.',
      host=('Birmingham Zoo', 'https://www.birminghamzoo.com/'), src='https://www.birminghamzoo.com/', signup='Advance tickets'),
 dict(slug='lights-of-noel-drive-thru-light-show-birmingham-al', n='Lights of Noel Drive-Thru Light Show', town='Birmingham', tag='Christmas lights', ty='lights',
      venue='Birmingham Race Course', street='Winners Way', loc='Birmingham', zip='35253', lat=33.5757, lng=-86.66061,
      d=days('2026-12-09', '2026-12-25', lambda w, s: ('17:30', '23:00')),
      when='Nightly through December 25, 2026, 5:30 to 11 pm', cost='$25 a car Monday to Thursday, $35 Friday to Sunday and on Christmas Eve and Day', free=False, ages='All ages',
      body=['Billed as Alabama&rsquo;s largest drive-through animated light show, at the Birmingham Race Course, with the lights dancing in time to Christmas music.',
            'You pay by the car or family van, less on weeknights.'],
      tip='Go Monday to Thursday for the lower price.',
      host=('Lights of Noel', 'https://www.lightsofnoel.com/'), src='https://www.lightsofnoel.com/', signup='Tickets by the car'),
 dict(slug='red-mountain-theatre-holiday-spectacular-birmingham-al', n='Red Mountain Theatre Holiday Spectacular', town='Birmingham', tag='Christmas show', ty='show',
      venue='Red Mountain Theatre', street='1600 3rd Ave S', loc='Birmingham', zip='35203', lat=33.50828, lng=-86.8082,
      d=[['2026-12-09', '19:30', '', ''], ['2026-12-10', '19:30', '', ''], ['2026-12-11', '19:30', '', ''], ['2026-12-12', '14:00', '', ''], ['2026-12-13', '14:00', '', ''],
         ['2026-12-16', '19:30', '', ''], ['2026-12-17', '19:30', '', ''], ['2026-12-18', '19:30', '', ''], ['2026-12-19', '14:00', '', ''], ['2026-12-20', '14:00', '', '']],
      when='Through December 20, 2026: 7:30 pm evening shows and 2 pm weekend matinees', cost='From $35; discounts for kids 2 to 12', free=False, ages='All ages',
      body=['Seventy-five young performers join Birmingham&rsquo;s best talent for carols, modern holiday hits, dance numbers and solos at Red Mountain Theatre&rsquo;s Cromwell Theatre.'],
      tip='Pick a 2 pm weekend matinee for younger kids.',
      host=('Red Mountain Theatre', 'https://redmountaintheatre.org/'), src='https://redmountaintheatre.org/', signup='Tickets'),
 dict(slug='holiday-family-films-at-the-alabama-theatre-birmingham-al', n='Holiday Family Films at the Alabama Theatre', town='Birmingham', tag='Christmas show', ty='show',
      venue='Alabama Theatre', street='1817 3rd Ave N', loc='Birmingham', zip='35203', lat=33.51486, lng=-86.80912,
      d=[['2026-12-13', '14:00', '', ''], ['2026-12-17', '19:00', '', '']],
      when='A Christmas Story on Sunday, December 13, at 2 pm; The Santa Clause on Thursday, December 17, at 7 pm', cost='Ticketed; under 2 free', free=False, ages='PG family films',
      body=['The historic Alabama Theatre downtown shows two holiday films, and each opens with a sing-along on the Mighty Wurlitzer organ.'],
      tip='Arrive when doors open; seating is first come.',
      host=('Alabama Theatre', 'https://alabamatheatre.com/'), src='https://alabamatheatre.com/', signup='Tickets'),
 # ---------------------------------------------------------------- Montgomery (the city guide's live cards)
 dict(slug='christmas-lights-festival-montgomery-al', n='Christmas Lights Festival at the Montgomery Zoo', town='Montgomery', tag='Christmas lights', ty='lights animals',
      venue='Montgomery Zoo and Mann Wildlife Learning Museum', street='2301 Coliseum Pkwy', loc='Montgomery', zip='36110', lat=32.42135, lng=-86.27755,
      d=days('2026-12-09', '2026-12-27', lambda w, s: ('17:00', '21:00')),
      when='Nightly through December 27, 2026, 5 to 9 pm', cost='$15 ages 3 and up, free for 2 and under and zoo members', free=False, ages='All ages',
      body=['The Montgomery Zoo turns its pathways into a nightly lights festival, with themed zones and a Christmas Tree Village of nearly 30 trees decorated by local groups inside the Mann Museum.',
            'Local school, church and dance groups perform along the way.'],
      tip='Children 2 and under and zoo members get in free.',
      host=('Montgomery Zoo', 'https://www.montgomeryzoo.com/'), src='https://www.montgomeryzoo.com/', signup='Tickets'),
 dict(slug='ballpark-lights-montgomery-al', n='Ballpark Lights at Riverwalk Stadium', town='Montgomery', tag='Christmas lights', ty='lights',
      venue='Montgomery Riverwalk Stadium (DABOS Park)', street='200 Coosa St', loc='Montgomery', zip='36104', lat=32.38239, lng=-86.3106,
      d=[['2026-11-27', '18:00', '', '2027-01-03']],
      when='Nightly through January 3, 2027, from 6 pm', cost='$9 children, $12 adults; under 3 free without a seat', free=False, ages='All ages',
      body=['The Biscuits&rsquo; ballpark downtown fills with more than 3 million lights and immersive displays every night of the season.'],
      tip='A clear bag policy applies, and tickets are non-refundable.',
      host=('Montgomery Biscuits', 'https://www.biscuitsbaseball.com/'), src='https://www.biscuitsbaseball.com/', signup='Tickets'),
 dict(slug='capital-city-christmas-parade-montgomery-al', n='Capital City Christmas Parade', town='Montgomery', tag='Christmas parade', ty='parade',
      venue='Dexter Avenue', street='Dexter Ave', loc='Montgomery', zip='36104', lat=32.37758, lng=-86.30499,
      d=[['2026-12-11', '18:00', '20:00', '']],
      when='Friday, December 11, 2026, 6 to 8 pm', cost='Free', free=True, ages='All ages',
      body=['Montgomery&rsquo;s Christmas parade rolls down Dexter Avenue on Friday evening, December 11.'],
      tip='Expect downtown road closures; arrive early to park.',
      host=('City of Montgomery', 'https://www.montgomeryal.gov/'), src='https://www.montgomeryal.gov/', signup='No sign-up'),
 dict(slug='governors-mansion-holiday-candlelight-tours-montgomery-al', n='Governor&rsquo;s Mansion Holiday Candlelight Tours', town='Montgomery', tag='Historic Christmas', ty='history',
      venue='Alabama Governor&rsquo;s Mansion', street='1142 S Perry St', loc='Montgomery', zip='36104', lat=32.36189, lng=-86.30741,
      d=[['2026-12-14', '17:30', '19:30', ''], ['2026-12-15', '17:30', '19:30', ''], ['2026-12-16', '17:30', '19:30', '']],
      when='Monday to Wednesday, December 14 to 16, 2026, 5:30 to 7:30 pm', cost='Free tickets', free=True, ages='All ages',
      body=['The Governor&rsquo;s Mansion opens its decorated rooms for candlelight tours on three evenings the week before Christmas.',
            'Tickets are free but needed; they are handed out at the Governor&rsquo;s Mansion Gift Shop on Finley Avenue and the Sweet Home Alabama gift shop.'],
      tip='Pick up the free tickets ahead at the Governor&rsquo;s Mansion Gift Shop, 30 Finley Avenue.',
      host=('Office of the Governor of Alabama', 'https://governor.alabama.gov/'), src='https://governor.alabama.gov/', signup='Free tickets'),
]
# ---------------------------------------------------------------- the region guides' top picks, same host-checked cards
REG = {'north-alabama': ev_nal.E, 'gulf-coast': ev_gc.E}
PICKS = {'north-alabama': ['galaxy-of-lights-huntsville-al', 'christmas-at-the-falls-gadsden-al', 'skating-in-the-park-huntsville-al', 'the-nutcracker-huntsville-ballet-al',
                           'tinsel-trail-huntsville-al', 'santa-and-holiday-light-shows-at-bridge-street-huntsville-al'],
         'gulf-coast': ['magic-christmas-in-lights-theodore-al', 'christmas-nights-in-lights-mobile-al', 'christmas-at-owa-foley-al', 'coastal-christmas-walk-daphne-al',
                        'mobile-ballet-presents-the-nutcracker-al', 'swing-into-the-holidays-mobile-al']}
for k, sl in PICKS.items():
    by = {e['slug']: e for e in REG[k]}
    for s in sl:
        e = dict(by[s]); e['new'] = False; e['region'] = k; E.append(e)
for _e in E: _e.setdefault('new', False)
