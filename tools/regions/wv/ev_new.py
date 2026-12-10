"""West Virginia (Dec 10 2026, docs/west-virginia-regions.md): the flagship event the state guide was missing, a new event
page (noindex, RTT_NOINDEX), every fact read on the host's own page on Dec 10 2026: Oglebay's Festival of Lights in Wheeling
(oglebay.com; a drive-through show across Oglebay Park, no page on the site). The host prints no price and no opening hour
beyond "dusk", so the card says so and its rows carry no start time. Rows start December 10."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'va'))
from ev_nova import days

NEW = [
 dict(g='wv', slug='oglebay-festival-of-lights-wheeling-wv', new=True,
      n='Oglebay Festival of Lights in Wheeling', town='Wheeling', tag='Christmas lights', ty='lights',
      venue='Oglebay Park', street='465 Lodge Drive', loc='Wheeling', zip='26003', lat=40.09617, lng=-80.66143,
      d=days('2026-12-10', '2027-01-03', lambda w, s: ('', '')),
      when='Nightly through January 3, 2027, dusk to midnight, holidays included',
      cost='No price listed by the host', free=False, ages='All ages',
      body=['Oglebay Park in Wheeling becomes a drive-through show of millions of lights every night through January 3, 2027, from dusk to midnight, holidays included. Oglebay&rsquo;s page suggests Monday to Wednesday for shorter waits, and arriving early, between 5 and 6 pm.',
            'Up on the hilltop there is a lit walking path with the Welcome Tree, a light show on the mansion and the Gardens of Light. Santa&rsquo;s Village has ice skating and train rides, and the Good Zoo runs Christmas at the Zoo with its own lights, a holiday laser show and an Arctic Express train.'],
      tip='We would come on a Monday, Tuesday or Wednesday around 5 pm, when Oglebay says the line of cars is shortest.',
      host=('Oglebay', 'https://oglebay.com/calendar/event-calendar/festival-of-lights/'),
      src='https://oglebay.com/calendar/event-calendar/festival-of-lights/', signup='Details on Oglebay&rsquo;s page'),
]
for _e in NEW:
    _e.update(checked='2026-12-10', imported=False, geo=None)
