"""Rhode Island (Dec 10 2026, docs/rhode-island-regions.md): the flagship events the state guide was missing, each a new
event page (noindex, RTT_NOINDEX), every fact read on the host's own page on Dec 10 2026: Holidays at the Newport Mansions
(newportmansions.org; The Breakers, Marble House and Chateau-sur-Mer, no page on the site) and Christmas at Blithewold in
Bristol (blithewold.org). Rows start December 10; past days are left off. The hosts print no daily opening hour for the
Newport houses, so those rows carry no start time. Nothing here is free."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'va'))
from ev_nova import days

NEW = [
 dict(g='ri', slug='holidays-at-the-newport-mansions-ri', new=True,
      n='Holidays at the Newport Mansions', town='Newport', tag='Holiday house tour', ty='history lights',
      venue='The Breakers', street='44 Ochre Point Ave', loc='Newport', zip='02840', lat=41.46977, lng=-71.29816,
      d=days('2026-12-10', '2027-01-03', lambda w, s: None if s == '2026-12-25' else ('', '')),
      when='Daily through January 3, 2027 at The Breakers and Marble House (Chateau-sur-Mer weekends only); closed December 25, early 2 pm close December 24',
      cost='Regular Breakers or One Property admission, the Access Pass or Preservation Society membership; Sparkling Lights evening tickets $18 to $45', free=False, ages='All ages',
      body=['The Preservation Society of Newport County dresses three of its Bellevue Avenue houses for the season: The Breakers, Marble House and Chateau-sur-Mer. Nearly 30 Christmas trees are decorated to suit each room, among them Mr. Vanderbilt&rsquo;s tree in The Breakers, hung with trains and top hats, and a 15-foot tree of 150 poinsettias stands in The Breakers&rsquo; Great Hall.',
            'The Breakers and Marble House are open daily to January 3, 2027, and Chateau-sur-Mer on Saturdays and Sundays. Daytime visits use regular admission; The Breakers needs a dated, timed ticket. On select evenings to December 27, Sparkling Lights at The Breakers lights the 13-acre grounds from 4 to 8 pm, tickets $18 to $45 with the decorated house included.'],
      tip='Book The Breakers ahead for a set entry time; Marble House needs no time slot, so we would do it second on the same day.',
      host=('The Preservation Society of Newport County', 'https://www.newportmansions.org/events/holidays-at-the-newport-mansions-2026/'),
      src='https://www.newportmansions.org/events/holidays-at-the-newport-mansions-2026/', signup='Tickets on the Preservation Society&rsquo;s page'),
 dict(g='ri', slug='christmas-at-blithewold-bristol-ri', new=True,
      n='Christmas at Blithewold in Bristol', town='Bristol', tag='Holiday house and lights', ty='lights history',
      venue='Blithewold Mansion, Gardens and Arboretum', street='101 Ferry Road', loc='Bristol', zip='02809', lat=41.65164, lng=-71.26426,
      d=days('2026-12-10', '2027-01-03', lambda w, s: None if w == 0 or s in ('2026-12-24', '2026-12-25') else ('11:00', '19:00')),
      when='Tuesday to Sunday through January 3, 2027, 11 am to 7 pm (last entry); Sparkle lights from 4 pm; closed December 24 and 25',
      cost='Daytime adults $22 (bought on site); Sparkle from 4 pm $27 adults, $8 ages 6 to 17, free 5 and under (members $15 and $5)', free=False, ages='All ages',
      body=['Blithewold&rsquo;s mansion on Bristol Harbor is decorated for Christmas from November 24, 2026 to January 3, 2027, this year on the theme Gifts of Nature, with birds, butterflies, woodland creatures and storybook scenes from room to room.',
            'From 4 pm the evening becomes Sparkle: the lights inside are dimmed so thousands of ornaments glow on dozens of trees, and the gardens are hung with handmade bamboo ornaments. Fire pits, cocoa and s&rsquo;mores are Friday and Saturday extras, and Santa may stop by.'],
      tip='Daytime guests who stay for the 4 pm lights pay only the difference, so we would arrive mid-afternoon and see both.',
      host=('Blithewold Mansion, Gardens and Arboretum', 'https://www.blithewold.org/programs-and-events/christmas-at-blithewold/'),
      src='https://www.blithewold.org/programs-and-events/christmas-at-blithewold/', signup='Sparkle tickets online; walk-ins welcome'),
]
for _e in NEW:
    _e.update(checked='2026-12-10', imported=False, geo=None)
