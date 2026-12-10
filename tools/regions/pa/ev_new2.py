"""Pennsylvania pass 2 (Dec 10 2026, docs/pennsylvania-regions.md): the flagship events the state guide was missing, each a new
event page (noindex, RTT_NOINDEX), every fact read on the host's own page on Dec 10 2026 (notes in pa2-notes.md).
- Holiday Lights on the Lake at Lakemont Park, Altoona: Altoona's town page is the most searched Pennsylvania town page no
  guide reaches (1,371 impressions in 28 days) and "lights on the lake altoona" is searched by name; its old event page is gone.
- Koziar's Christmas Village, Bernville (Berks County, the Reading area): not on the site.
Left out: Hershey Sweet Lights (Hersheypark closed it; its displays were sold) and York's Christmas Magic at Rocky Ridge
(the county's page answered 503 and 404 and the ticket page prints no dates, hours or prices).
Rows start on the first publish day; past nights are left off. Free only where the host says free."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'va'))
from ev_nova import days

def _koziar(w, s):
    return ('17:00', '22:00') if w == 5 else (('17:00', '21:00') if w == 6 else ('18:00', '21:00'))

NEW = [
 dict(g='pa', slug='holiday-lights-on-the-lake-at-lakemont-park-altoona-pa', new=True, n='Holiday Lights on the Lake at Lakemont Park', town='Altoona',
      tag='Christmas lights', ty='lights santa', venue='Lakemont Park', street='700 Park Ave', loc='Altoona', zip='16602', lat=40.47064, lng=-78.39518,
      d=[['2026-11-13', '', '', '2027-01-03']],
      when='Every night from November 13, 2026 to January 3, 2027, holidays included; Santa nightly through December 23',
      cost='$18 for a standard car; Santa photos $15 for one, $25 for two', free=False, ages='All ages',
      body=['Lakemont Park in Altoona runs its 30th Holiday Lights on the Lake this year: a drive-through of more than 200 displays and about 1 million bulbs around the park, open every night from November 13 to January 3, holidays included.',
            'Santa is in Santa&rsquo;s Village for photos every night through December 23, at $15 for one photo or $25 for two. The park also takes bookings for walking tours of the lights.'],
      tip='Admission is by the car, so one $18 ticket covers the whole family in a standard car; the park does not print nightly hours, so go after dark.',
      host=('Lakemont Park', 'https://lakemontparkfun.com/'), src='https://lakemontparkfun.com/', signup='Pay by the car'),
 dict(g='pa', slug='koziars-christmas-village-bernville-pa', new=True, n='Koziar&rsquo;s Christmas Village', town='Bernville',
      tag='Christmas village', ty='lights santa trains', venue='Koziar&rsquo;s Christmas Village', street='782 Christmas Village Rd', loc='Bernville', zip='19506', lat=40.41847, lng=-76.14376,
      d=days('2026-12-11', '2027-01-02', _koziar),
      when='Every night through January 2, 2027, holidays included: Monday to Friday 6 to 9 pm, Saturday 5 to 10 pm, Sunday 5 to 9 pm',
      cost='Ages 3 and under free, 4 to 10 $12, 11 to 64 $14, seniors 65 and up and military $13; $5 more a ticket on Prime Nights (Friday to Sunday and Christmas week); pay at the gate',
      free=False, ages='All ages',
      body=['Koziar&rsquo;s Christmas Village in Bernville, northwest of Reading, is in its 79th season: a walk-through valley of more than a million vintage-style Christmas lights on the buildings, gift barns and grounds, with paved and lighted walkways.',
            'There is a large indoor train display, shopping and food, and Santa is on site every night for pictures through December 23. Tickets are bought at the gate and parking is free; it is open every night, Christmas Eve, Christmas and New Year&rsquo;s included, until January 2.'],
      tip='Monday to Thursday nights outside Christmas week skip the $5 Prime Night charge, and the village says it extends its hours on busy nights.',
      host=('Koziar&rsquo;s Christmas Village', 'https://koziarschristmasvillage.com/visit-koziars/'), src='https://koziarschristmasvillage.com/visit-koziars/', signup='Pay at the gate'),
]
for _e in NEW:
    _e.update(checked='2026-12-10', imported=False, geo=None)
