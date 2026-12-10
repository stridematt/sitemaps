"""Ohio pass 2 (Dec 10 2026, docs/ohio-regions.md): the flagship events the Dayton and Toledo region guides were missing, each a
new event page (noindex, RTT_NOINDEX), every fact read on the host's own page on Dec 10 2026 (notes in oh2-notes.md).
Dayton: A Carillon Christmas (Dayton History), the Legendary Lights of Historic Clifton Mill, the Dayton Holiday Festival's
Santa Saturdays and Rike's Holiday Windows (Downtown Dayton Partnership; the Grande Illumination on December 4 is over).
Toledo: Holidays at the Manor House (Metroparks Toledo) and Merry and Bright Holiday Nights at Sauder Village (Archbold).
Rows start today; past nights are left off. Free only where the host says free."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'va'))
from ev_nova import days

NEW = [
 dict(g='dayton', slug='a-carillon-christmas-dayton-oh', new=True, n='A Carillon Christmas at Carillon Historical Park', town='Dayton', tag='Christmas lights', ty='lights santa trains history',
      venue='Carillon Historical Park', street='1000 Carillon Blvd', loc='Dayton', zip='45409', lat=39.72886, lng=-84.19819,
      d=days('2026-12-10', '2026-12-30', lambda w, s: ('17:00', '22:00') if w in (4, 5) else ('17:00', '21:00'), skip=('2026-12-24', '2026-12-25')),
      when='Nightly through December 30, 2026, 5 to 9 pm Sunday to Thursday and 5 to 10 pm Friday and Saturday; closed December 24 and 25',
      cost='$14 adults (18 to 59), $12 seniors, $10 children 3 to 17; children 2 and under and Dayton History members free', free=False, ages='All ages',
      body=['Dayton History lights its 65-acre Carillon Historical Park for a month of Christmas evenings. Santa sits in the Heritage Center through December 23, in front of a collection of toys made in Dayton, once a center of American toy making, and kids can write letters to Santa in the 1796 Newcom Tavern, Dayton&rsquo;s oldest building and first post office.',
            'From 6 to 9 pm the Carillon Park Railroad runs a narrated ride of nearly a mile on a replica of an 1851 train ($5 a ride), and the small-scale trains run too. New this year: a 12 Days of Christmas scavenger hunt with Orville Wright&rsquo;s St. Bernard, Scipio ($10 a map), roaming Victorian carolers and a Frozen in Time ice garden. The 1905 Wright Flyer III is in the museum.'],
      tip='The Tailor of Gloucester puppet show starts at 5:30 pm and repeats every half hour; parking is free.',
      host=('Dayton History', 'https://daytonhistory.org/events/special-events/a-carillon-christmas/'), src='https://daytonhistory.org/events/special-events/a-carillon-christmas/', signup='Tickets'),
 dict(g='dayton', slug='legendary-lights-of-historic-clifton-mill-clifton-oh', new=True, n='Legendary Lights of Historic Clifton Mill', town='Clifton', tag='Christmas lights', ty='lights santa',
      venue='Historic Clifton Mill', street='75 Water St', loc='Clifton', zip='45316', lat=39.79420, lng=-83.82595,
      d=days('2026-12-10', '2026-12-30', lambda w, s: ('18:00', '20:00') if s in ('2026-12-24', '2026-12-25') else ('18:00', '21:00')),
      when='Nightly through December 30, 2026; gates open at 5 pm, lights 6 to 9 pm (to 8 pm on December 24 and 25)',
      cost='$15 a person age 4 and up; children 3 and under free; free parking', free=False, ages='All ages',
      body=['For 39 years Historic Clifton Mill, about 30 miles east of Dayton, has lit its mill, the gorge, the riverbanks and the bridges, now with more than 5 million lights and a 100-foot waterfall of lights. There is a miniature village, a Santa Claus museum and a toy collection, and new this year a 20-foot tree of 7,000 lights beside the water wheel.',
            'Every hour on the hour all the lights go out and the old covered bridge plays a light and music show. Until the night before Christmas Eve, Santa works in his workshop and goes up the chimney about every 15 minutes; he does not sit for photos.'],
      tip='The mill says Monday to Thursday is much less crowded and Saturday is the busiest; cash gets you through the gate faster.',
      host=('Historic Clifton Mill', 'https://cliftonmill.com/christmas-lights/'), src='https://cliftonmill.com/christmas-lights/', signup='Pay at the gate'),
 dict(g='dayton', slug='dayton-holiday-festival-santa-saturdays-dayton-oh', new=True, n='Dayton Holiday Festival Santa Saturdays at the Dayton Arcade', town='Dayton', tag='Santa visit', ty='santa outing',
      venue='Dayton Arcade', street='35 W Fourth St', loc='Dayton', zip='45402', lat=39.75882, lng=-84.19264,
      d=[['2026-12-12', '10:00', '12:00', ''], ['2026-12-19', '10:00', '12:00', '']],
      when='Saturdays, December 12 and 19, 2026, 10 am to noon; Rike&rsquo;s Holiday Windows through January 3, 2027',
      cost='Free photos with Santa; the windows are free', free=True, ages='All ages',
      body=['The Dayton Holiday Festival was started by Virginia Kettering in 1972 so every child could enjoy the season, and it still runs on free attractions downtown. On Santa Saturdays families get a free photo with Santa at the Dayton Arcade while browsing the North Arcade shops.',
            'A block away, Rike&rsquo;s Holiday Windows in the Schuster Center Wintergarden at Second and Main bring back the old Rike&rsquo;s department store windows (free; closed Christmas Eve, Christmas Day, New Year&rsquo;s Eve and New Year&rsquo;s Day). The same Saturdays, THE NEON shows a family film at 11 am: Miracle on 34th Street on December 12 and Rudolph the Red-Nosed Reindeer on December 19, free for kids 12 and under and $2 for adults.'],
      tip='The gingerbread house contest entries stay in the Arcade windows at Main and Fourth through December 19, so look on the way in.',
      host=('Downtown Dayton Partnership', 'https://downtowndayton.org/things-to-do/holiday-festival/'), src='https://downtowndayton.org/things-to-do/holiday-festival/', signup='No sign-up'),
 dict(g='toledo', slug='holidays-at-the-manor-house-toledo-oh', new=True, n='Holidays at the Manor House at Wildwood Preserve', town='Toledo', tag='Holiday house tour', ty='history outing',
      venue='Wildwood Preserve Metropark', street='5100 W Central Ave', loc='Toledo', zip='43615', lat=41.68320, lng=-83.67133,
      d=days('2026-12-10', '2026-12-13', lambda w, s: ('10:00', '20:00')),
      when='Through Sunday, December 13, 2026, 10 am to 8 pm', cost='Free; no reservations', free=True, ages='All ages',
      body=['For 50 years volunteers have decorated the Manor House at Wildwood Preserve as a holiday gift to Toledo: more than 30 areas of the 30,000-square-foot mansion, across three floors. Admission is free and no reservations are needed.',
            'Metroparks Hall has the Swanton Area Railroad and Model Club&rsquo;s model trains on the same days and hours, with a limit on how many people go in at once, and on Saturday and Sunday there are free s&rsquo;mores at the Manor House from noon to 8 pm while supplies last.'],
      tip='Strollers are not allowed inside the house, so bring a carrier for little ones; the house has an elevator to all three decorated floors.',
      host=('Metroparks Toledo', 'https://metroparkstoledo.com/learn-and-play/special-events-and-programs/holidays-at-the-manor-house/'),
      src='https://metroparkstoledo.com/learn-and-play/special-events-and-programs/holidays-at-the-manor-house/', signup='No reservations'),
 dict(g='toledo', slug='merry-and-bright-holiday-nights-at-sauder-village-archbold-oh', new=True, n='Merry and Bright Holiday Nights at Sauder Village', town='Archbold', tag='Christmas village', ty='history trains santa',
      venue='Sauder Village', street='22611 State Route 2', loc='Archbold', zip='43502', lat=41.54045, lng=-84.29869,
      d=[['2026-12-12', '18:00', '21:00', '']],
      when='Saturday, December 12, 2026, 6 to 9 pm (the last night this year)',
      cost='$18 adults, $13 students 4 to 17 ($16 and $11 for members); children 3 and under free', free=False, ages='All ages',
      body=['Sauder Village, the living history village in Archbold, west of Toledo, decorates its 1920s Main Street for an evening of Christmas past. Historic homes show the Christmas traditions of their era, the Soda Fountain is open for a treat, and a holiday train gives rides around the village.',
            'St. Nicholas visits through the evening, and the Speakeasy and a cash bar are open for guests 21 and older.'],
      tip='Presale tickets close at 5 pm the night before; after that, tickets are sold at the door.',
      host=('Sauder Village', 'https://saudervillage.org/event/merry-and-bright-holiday-nights-4/'), src='https://saudervillage.org/event/merry-and-bright-holiday-nights-4/', signup='Tickets'),
]
for _e in NEW:
    _e.update(checked='2026-12-10', imported=False, geo=None)
