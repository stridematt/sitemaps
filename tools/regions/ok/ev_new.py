"""Oklahoma (Dec 10 2026, docs/oklahoma-regions.md): the flagship events the guides were missing, each a new event page
(noindex, RTT_NOINDEX), every fact read on the host's own page on Dec 10 2026. Tulsa guide: Rhema Christmas Lights in
Broken Arrow (rhemalights.org; almost half a million visitors a year by the church's count, no page on the site). State guide: the
Chickasha Festival of Light (chickashafestivaloflight.org). The Santa Shuttle on the Chickasha page still carries 2025
dates, so it is left out. Rows start December 11; past nights are left off. Free only where the host says free."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'va'))
from ev_nova import days

NEW = [
 dict(g='tulsa', slug='rhema-christmas-lights-broken-arrow-ok', new=True,
      n='Rhema Christmas Lights in Broken Arrow', town='Broken Arrow', tag='Christmas lights', ty='lights trains',
      venue='Rhema Bible Church', street='1025 W Kenosha St', loc='Broken Arrow', zip='74012', lat=36.05964, lng=-95.80358,
      d=days('2026-12-11', '2027-01-01', lambda w, s: ('17:30', '23:30')),
      when='Nightly through January 1, 2027, 5:30 to 11:30 pm',
      cost='Free admission and free parking; the Rhema Express train is $5 for kids 4 to 12 and $10 for 13 and up, free for 3 and under', free=True, ages='All ages',
      body=['Rhema Bible Church lights its 110-acre campus in Broken Arrow every night of the season, a tradition since 1982 that the church says draws almost half a million visitors. You walk through the park and around the grounds past a gingerbread family among lollipops and gumdrops, a 50-figure nativity, and trees and snowflakes set to music.',
            'The Rhema Express train runs every night through the lights, first come, first served, from across the street from Rhema Park; it takes cards or cash. There is hot chocolate and popcorn for sale, and pets are not allowed on campus (service dogs only).'],
      tip='The NRC lot fills first; the church points drivers to the free parking on the green spaces instead.',
      host=('Rhema Bible Church', 'https://www.rhemalights.org/'),
      src='https://www.rhemalights.org/', signup='Free; no reservation'),
 dict(g='ok', slug='chickasha-festival-of-light-ok', new=True,
      n='Chickasha Festival of Light', town='Chickasha', tag='Christmas lights', ty='lights',
      venue='Shannon Springs Park', street='', loc='Chickasha', zip='73018', lat=35.0248, lng=-97.94584,
      d=days('2026-12-11', '2026-12-31', lambda w, s: ('18:00', '23:00') if w in (4, 5) else ('18:00', '22:00')),
      when='Nightly through December 31, 2026: Sunday to Thursday 6 to 10 pm, Friday and Saturday 6 to 11 pm',
      cost='Free entry; donations appreciated', free=True, ages='All ages',
      body=['For more than 30 years, volunteers have turned the 43 acres of Shannon Springs Park in Chickasha into a light display the organizers say draws visitors from across the United States. The festival is run entirely by volunteers, from the gate greeters to the lighting crews.',
            'Entry is free, with donations appreciated, every night from November 20 to December 31. The park is open 6 to 10 pm Sunday to Thursday and until 11 pm on Friday and Saturday.'],
      tip='Weeknights close an hour earlier than Friday and Saturday, so we would plan a weeknight visit for a 6 pm start.',
      host=('Festival of Light, Inc.', 'https://www.chickashafestivaloflight.org/'),
      src='https://www.chickashafestivaloflight.org/', signup='Free; donations appreciated'),
]
for _e in NEW:
    _e.update(checked='2026-12-10', imported=False, geo=None)
