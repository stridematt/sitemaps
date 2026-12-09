# North Alabama: every event on the region guide, checked on the host's own page on Dec 9 2026 (notes in nal-notes.md).
# d: [[date, start, end, last_date_of_run]]; times as the host lists them, "" when the host gives none. Central time.
# Left off: 12 Nights of Santa at EarlyWorks (the museum's pages show no 2026 dates), Letters to Santa at Bridge Street
# (not on the centre's event list; its old site is parked), Little Sprouts "Reindeer" storytime (the library now lists
# that morning as Holiday Baking), the Athens Tinsel Trail and North Pole Stroll (the tourism and city sites show no
# 2026 details), Lawrence County Christmas on the Square and Arab's Christmas in the Park (only a tourism blog lists
# them), and the events whose dates have passed. The Trash Pandas light show at Toyota Field is not running in 2026.
# Free only where the host says free.
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'va'))
from ev_nova import days

ST = 'AL'
HMCPL = ('Huntsville-Madison County Public Library', 'https://events.hmcpl.org/events')
NO_FEE = 'No fee listed by the library'
NPL = 'No price listed by the host'

def skate_h(w, s):
    return ('16:00', '21:00') if w <= 3 else ('16:00', '22:00') if w == 4 else ('10:00', '22:00') if w == 5 else ('12:00', '20:00')

E = [
 # ---------------------------------------------------------------- the big ones
 dict(slug='galaxy-of-lights-huntsville-al', n='Galaxy of Lights at Huntsville Botanical Garden', town='Huntsville', tag='Christmas lights', ty='lights outing animals',
      venue='Huntsville Botanical Garden', street='4747 Bob Wallace Ave SW', loc='Huntsville', zip='35805', lat=34.70809, lng=-86.63527,
      d=[['2026-11-13', '16:30', '', '2026-12-31']],
      when='Through December 31, 2026; walking nights take timed entry from 4:30 to 8:45 pm, driving nights from 5:30 pm with cars in line by 9 pm',
      cost='Walking nights $17 to $24 adults and $10 to $16 ages 3 to 15 by night, plus tax ($25 and $16 at the gate); driving nights $40 a vehicle', free=False, ages='All ages',
      body=['The garden&rsquo;s 31st Galaxy of Lights runs in two ways. On walking nights you follow 1.75 miles of lights on foot with a timed ticket; on driving nights the family stays in the car and rolls through.',
            'Some walking nights add the Evergreen Express, a 50-minute guided tram ride through the lights, and six are dog nights. Sensory hours start at 4:30 pm for a quieter walk. The garden&rsquo;s calendar marks which nights are which and what each costs.'],
      tip='Non-peak walking nights are the cheapest at $17 an adult and $10 a child; the gate price is $25, so buy ahead.',
      host=('Huntsville Botanical Garden', 'https://hsvbg.org/visit/exhibits/galaxy-of-lights/'), src='https://hsvbg.org/visit/exhibits/galaxy-of-lights/', signup='Timed tickets'),
 dict(slug='skating-in-the-park-huntsville-al', n='Skating in the Park at the Huntsville Museum of Art', town='Huntsville', tag='Holiday outing', ty='outing',
      venue='Huntsville Museum of Art', street='300 Church St S', loc='Huntsville', zip='35801', lat=34.72713, lng=-86.58724,
      d=days('2026-12-09', '2027-01-03', skate_h),
      when='Every day through January 3, 2027: Monday to Thursday 4 to 9 pm, Friday 4 to 10 pm, Saturday 10 am to 10 pm, Sunday noon to 8 pm',
      cost='$5 ages 9 and under, $15 ages 10 and up; skate or scooter rental $5', free=False, ages='All ages',
      body=['The outdoor rink by the Huntsville Museum of Art is back for its 15th season, with tickets sold at the entrance.',
            'Little skaters can rent a scooter for $5 to hold on to. Family Night is December 15 from 4 to 9 pm, and the rink posts any change of hours on its social pages, @skatinginthepark.'],
      tip='Saturday opens at 10 am, the only morning session of the week.',
      host=('Huntsville Museum of Art', 'https://hsvmuseum.org/events/skating-in-the-park/'), src='https://hsvmuseum.org/events/skating-in-the-park/', signup='Tickets at the entrance'),
 dict(slug='the-nutcracker-huntsville-ballet-al', n='The Nutcracker by Huntsville Ballet', town='Huntsville', tag='Holiday concert', ty='show',
      venue='Mark C. Smith Concert Hall, Von Braun Center', street='700 Monroe St SW', loc='Huntsville', zip='35801', lat=34.72691, lng=-86.59102,
      d=[['2026-12-11', '', '', ''], ['2026-12-12', '14:00', '', ''], ['2026-12-13', '13:00', '', '']],
      when='December 11 to 13, 2026, including Saturday at 2 pm and Sunday at 1 pm',
      cost='Tickets through Huntsville Ballet; prices on its ticket page', free=False, ages='All ages',
      body=['Huntsville Ballet&rsquo;s 56th annual Nutcracker plays the Mark C. Smith Concert Hall with the Huntsville Symphony Orchestra in the pit.',
            'Clara, her Prince, the snowflakes, Mother Ginger and the Sugar Plum Fairy all come out over three days of shows.'],
      tip='The Saturday 2 pm and Sunday 1 pm shows are matinees, the easier pick with young children.',
      host=('Huntsville Ballet', 'https://huntsvilleballet.org/tickets/'), src='https://huntsvilleballet.org/tickets/', signup='Tickets'),
 dict(slug='tinsel-trail-huntsville-al', n='Tinsel Trail in Big Spring Park', town='Huntsville', tag='Christmas lights', ty='lights outing',
      venue='Big Spring Park', street='200 Church St NW', loc='Huntsville', zip='35801', lat=34.72736, lng=-86.58791,
      d=[['2026-11-27', '', '', '2026-12-31']],
      when='Through December 31, 2026', cost=NPL, free=False, ages='All ages',
      body=['Tinsel Trail fills Big Spring Park in downtown Huntsville with Christmas trees, each one decorated by a local family, school, club or business.',
            'It opened on November 27 with the lighting of the Rocket City Tree and stays up through the end of December.'],
      tip='The park sits next to the Museum of Art, so the trees and the skating rink make one downtown outing.',
      host=('Tinsel Trail', 'https://www.tinseltrail.org/'), src='https://www.tinseltrail.org/', signup='No sign-up'),
 dict(slug='santa-and-holiday-light-shows-at-bridge-street-huntsville-al', new=True, n='Santa and the Holiday Light Shows at Bridge Street Town Centre', town='Huntsville', tag='Santa visit', ty='santa lights',
      venue='Bridge Street Town Centre', street='365 The Bridge St NW', loc='Huntsville', zip='35806', lat=34.71586, lng=-86.67328,
      d=[['2026-12-10', '13:00', '15:00', ''], ['2026-12-12', '12:00', '16:00', ''], ['2026-12-13', '17:00', '19:00', ''], ['2026-12-18', '12:00', '14:30', ''],
         ['2026-12-19', '13:00', '16:00', ''], ['2026-12-20', '13:00', '16:00', ''], ['2026-12-21', '16:00', '19:00', ''], ['2026-12-22', '12:00', '16:00', ''], ['2026-12-23', '12:00', '15:30', '']],
      when='Santa on set days through December 23, 2026; light and music shows on the tree every hour from 4 to 9 pm through January 3, 2027',
      cost='Meeting Santa: no price listed; carousel rides with Santa have a fee', free=False, ages='All ages',
      body=['Bridge Street&rsquo;s Christmas tree puts on a light and music show every day on the hour from 4 to 9 pm, each one 6 to 10 minutes long, through January 3.',
            'Santa keeps a set schedule through December 23: meet and greets on the green (December 10, 13, 18, 20, 21, 22 and 23), carousel rides with Santa on some evenings (a fee applies), and visits at Belk on December 12 and 19.'],
      tip='Time a Santa visit to end just before the hour after 4 pm and the tree show follows.',
      host=('Tanger Bridge Street Town Centre', 'https://www.tanger.com/bridgestreet/events'), src='https://www.tanger.com/bridgestreet/event/bridge-street-santa-schedule', signup='No sign-up'),
 # ---------------------------------------------------------------- Gadsden and Albertville
 dict(slug='christmas-at-the-falls-gadsden-al', n='Christmas at the Falls at Noccalula Falls Park', town='Gadsden', tag='Christmas lights', ty='lights outing',
      venue='Noccalula Falls Park', street='1500 Noccalula Rd', loc='Gadsden', zip='35904', lat=34.03573, lng=-86.03046,
      d=days('2026-12-09', '2027-01-02', lambda w, s: ('16:00', ''), skip=('2026-12-24', '2026-12-25')),
      when='Nightly through January 2, 2027, closed December 24 and 25; timed entry from 4 to 8 pm', cost='Tickets by entry time; children 3 and under free', free=False, ages='All ages',
      body=['Millions of lights line the paths of Noccalula Falls Park for Christmas at the Falls, one of the park&rsquo;s biggest events of the year.',
            'Tickets are for an entry time, on the hour from 4 to 8 pm, and children 3 and under get in free. The park is closed on Christmas Eve and Christmas Day.'],
      tip='The 4 pm entry is the earliest of the night, the easier pick with little ones.',
      host=('Noccalula Falls Park', 'https://noccalulafallspark.com/events/christmas-at-the-falls-4/'), src='https://noccalulafallspark.com/events/christmas-at-the-falls-4/', signup='Timed tickets'),
 dict(slug='christmas-on-the-coosa-gadsden-al', n='Christmas on the Coosa in Downtown Gadsden', town='Gadsden', tag='Holiday outing', ty='lights outing food',
      venue='Coosa Riverfront', street='Downtown Gadsden', loc='Gadsden', zip='35901', lat=34.01359, lng=-86.00475,
      d=[['2026-11-19', '', '', '2027-01-05']],
      when='Through January 5, 2027', cost='Tickets on the host&rsquo;s page', free=False, ages='All ages',
      body=['Christmas on the Coosa turns the riverfront in downtown Gadsden into a winter setting with lights, ice skating and ice bumper cars.',
            'Music, holiday treats and shopping fill in around the rink. It runs from mid November into January.'],
      tip='Pair it with Christmas at the Falls, a short drive up the road, for a full Gadsden evening.',
      host=('Noccalula Falls Park', 'https://noccalulafallspark.com/events/christmas-on-the-coosa-2/'), src='https://noccalulafallspark.com/events/christmas-on-the-coosa-2/', signup='Tickets'),
 dict(slug='elf-jr-albertville-al', n='Elf, Jr. at The Lighthouse Theatre Company', town='Albertville', tag='Christmas show', ty='show',
      venue='The Lighthouse Theatre Company', street='2155 Section Line Rd', loc='Albertville', zip='35950', lat=34.25835, lng=-86.25262,
      d=[['2026-12-10', '19:00', '', ''], ['2026-12-11', '', '', ''], ['2026-12-12', '', '', '']],
      when='December 10 to 12, 2026, starting Thursday at 7 pm', cost=NPL, free=False, ages='All ages',
      body=['The Lighthouse Theatre Company puts on Elf, Jr. for its 18th season, and the December 10 to 12 run is its mainstage production.',
            'The cast is children and teens, kindergarten through 12th grade, open to anyone who wanted to take part.'],
      tip='The theatre posts show details on its Facebook event; check there for the Friday and Saturday times.',
      host=('The Lighthouse Theatre Company', 'https://www.facebook.com/LighthouseTheatreCompany'), src='https://www.facebook.com/events/922735190767637/', signup='Check the host&rsquo;s page'),
 dict(slug='gingerbread-day-at-the-albertville-museum-al', n='Gingerbread Day at the Albertville Museum', town='Albertville', tag='Holiday crafts', ty='crafts history',
      venue='Albertville Museum', street='101 W Main St', loc='Albertville', zip='35950', lat=34.26804, lng=-86.20887,
      d=[['2026-12-19', '10:00', '14:00', '']],
      when='Saturday, December 19, 2026, 10 am to 2 pm', cost=NPL, free=False, ages='All ages',
      body=['The Albertville Museum holds Gingerbread Day on the Saturday before Christmas, from 10 am to 2 pm.',
            'The museum is on West Main Street in downtown Albertville.'],
      tip='The museum posts the day&rsquo;s plans on its Facebook page.',
      host=('Albertville Museum', 'https://www.facebook.com/AlbertvilleMuseum'), src='https://www.facebook.com/events/2334715287349103/', signup='Check the host&rsquo;s page'),
 # ---------------------------------------------------------------- Decatur and Athens
 dict(slug='historic-decatur-christmas-tour-of-homes-al', n='Historic Decatur Christmas Tour', town='Decatur', tag='Historic Christmas', ty='history santa',
      venue='First United Methodist Church (tour headquarters)', street='805 Canal St NE', loc='Decatur', zip='35601', lat=34.61232, lng=-86.98375,
      d=[['2026-12-12', '15:00', '19:00', '']],
      when='Saturday, December 12, 2026; homes and churches open 3 to 7 pm, tickets at headquarters from noon', cost='Tickets required; prices with the Historic Decatur Association', free=False, ages='All ages',
      body=['On the second Saturday of December the Historic Decatur Association opens a set of the city&rsquo;s historic homes and churches, decorated for Christmas, from 3 to 7 pm.',
            'Ticket holders get free carriage rides from headquarters (weather permitting). A children&rsquo;s choir and refreshments run 3 to 6 pm at Decatur Methodist Church, and Santa is at the Girl Scout House.'],
      tip='Headquarters opens at noon for tickets; luminaries light the tour sites once it gets dark.',
      host=('Historic Decatur Association', 'https://decaturchristmastour.com/'), src='https://decaturchristmastour.com/2026-itinerary/', signup='Tickets'),
 dict(slug='sippin-cider-festival-athens-al', n='Sippin&rsquo; Cider Festival in Downtown Athens', town='Athens', tag='Christmas market', ty='market food',
      venue='Downtown Athens', street='Downtown', loc='Athens', zip='35611', lat=34.80199, lng=-86.96982,
      d=[['2026-12-12', '', '', '']],
      when='Saturday, December 12, 2026', cost='Free', free=True, ages='All ages',
      body=['Athens Main Street holds its 16th annual Sippin&rsquo; Cider in downtown Athens on December 12.',
            'Athens Main Street lists it as a free event.'],
      tip='Athens Main Street posts the day&rsquo;s times on its site closer to the date.',
      host=('Athens Main Street', 'https://athensmainstreet.org/'), src='https://athensmainstreet.org/sippin-cider/', signup='No sign-up'),
 # ---------------------------------------------------------------- libraries
 dict(slug='the-island-of-misfit-toys-adoption-event-huntsville-al', n='The Island of Misfit Toys Adoption Event', town='Huntsville', tag='Holiday crafts', ty='crafts',
      venue='South Huntsville Public Library', street='7901 Bailey Cove Rd', loc='Huntsville', zip='35802', lat=34.66127, lng=-86.53821,
      d=[['2026-12-18', '11:00', '', '']],
      when='Friday, December 18, 2026, at 11 am', cost=NO_FEE, free=False, ages='Ages 0 to 18',
      body=['The South Huntsville library&rsquo;s makerspace has printed a batch of one-of-a-kind toys on its 3D printers, and children can come and give one a home for the holidays.',
            'It is in the South Makerspace Studio, for young children, school-age kids and teens.'],
      tip='It is a weekday morning, so it suits little ones and kids already out for the break.',
      host=HMCPL, src='https://events.hmcpl.org/events', signup='Check the host&rsquo;s page'),
 dict(slug='noon-years-eve-party-madison-al', n='Noon Year&rsquo;s Eve Party at Madison Public Library', town='Madison', tag='Holiday party', ty='crafts',
      venue='Madison Public Library', street='142 Plaza Blvd', loc='Madison', zip='35758', lat=34.71081, lng=-86.74413,
      d=[['2026-12-31', '10:30', '', '']],
      when='Thursday, December 31, 2026, at 10:30 am', cost=NO_FEE, free=False, ages='All ages',
      body=['Madison&rsquo;s library rings in the new year at noon, with a Rhinestone Rodeo theme this year.',
            'It is for young children and school-age kids, so the countdown comes well before bedtime.'],
      tip='A noon countdown is the easy way to do New Year&rsquo;s Eve with kids who will not make it to midnight.',
      host=HMCPL, src='https://events.hmcpl.org/events', signup='Check the host&rsquo;s page'),
]
for _e in E: _e.setdefault('new', False)
