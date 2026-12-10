"""South Carolina (Dec 10 2026, docs/south-carolina-regions.md): the flagship events the guides were missing, each a new event
page (noindex, RTT_NOINDEX), every fact read on the host's own page on Dec 10 2026 (notes in docs/south-carolina-regions.md).
Grand Strand: Nights of a Thousand Candles at Brookgreen Gardens (Murrells Inlet). State guide (the Upstate): the Magic of
Lights at Hollywild Animal Preserve (Wellford, near Spartanburg). Roper Mountain Holiday Lights in Greenville was left out: its
own site carries no 2026 schedule (old copy and unrelated spam). Rows start December 11; past nights are left off. Free only
where the host says free."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'va'))
from ev_nova import days

_BG = ['2026-12-11', '2026-12-12', '2026-12-13', '2026-12-16', '2026-12-17', '2026-12-18', '2026-12-19', '2026-12-20',
       '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02', '2027-01-03']
_LATE = {'2026-12-11', '2026-12-12'} | {f'2026-12-{d}' for d in range(18, 24)}
NEW = [
 dict(g='gs', slug='nights-of-a-thousand-candles-at-brookgreen-gardens-murrells-inlet-sc', new=True,
      n='Nights of a Thousand Candles at Brookgreen Gardens', town='Murrells Inlet', tag='Christmas lights', ty='lights outing',
      venue='Brookgreen Gardens', street='1931 Brookgreen Garden Dr', loc='Murrells Inlet', zip='29576', lat=33.52111, lng=-79.09216,
      d=[[x, '16:00', '21:00', ''] for x in _BG],
      when='Select evenings through January 3, 2027, 4 to 9 pm: December 11 to 13, 16 to 20 and 29 to 31, and January 1 to 3',
      cost='$35 adults and $15 children 4 to 12, or $40 and $20, by night (Brookgreen&rsquo;s ticket page)', free=False, ages='All ages',
      body=['Brookgreen Gardens in Murrells Inlet, south of Myrtle Beach, with its sculpture collection, botanical gardens and Lowcountry zoo, holds its candlelit Christmas evenings around the gardens and the Diana Pool. The gardens open from 4 to 9 pm on the event nights, with food trucks and entertainers listed on its events page.',
            'Brookgreen sells timed tickets for the evenings, at two price levels depending on the night, and posts a know-before-you-go page with its weather note.'],
      tip='Brookgreen&rsquo;s weather note is on its know-before-you-go page; we would read it on the day before driving down.',
      host=('Brookgreen Gardens', 'https://www.brookgreen.org/events/nights-thousand-candles'),
      src='https://www.brookgreen.org/events/nights-thousand-candles', signup='Tickets'),
 dict(g='sc', slug='magic-of-lights-at-hollywild-animal-preserve-wellford-sc', new=True,
      n='Magic of Lights at Hollywild Animal Preserve', town='Wellford', tag='Christmas lights', ty='lights animals santa',
      venue='Hollywild Animal Preserve', street='2325 Hampton Rd', loc='Wellford', zip='29385', lat=35.02431, lng=-82.14571,
      d=days('2026-12-11', '2027-01-02', lambda w, s: ('17:30', '22:00') if s in _LATE else ('17:30', '21:00')),
      when='Nightly through January 2, 2027, from 5:30 pm; to 10 pm December 11, 12 and 18 to 23, to 9 pm other nights',
      cost='Drive-through $10 a person, Deer Forest $10 a vehicle, Santa&rsquo;s Village $5 a person; ages 2 and under free', free=False, ages='All ages',
      body=['Hollywild Animal Preserve outside Spartanburg turns its grounds into three stops: nearly two miles of drive-through lights with its own radio station, a Deer Forest where deer, emus, zebra and donkeys come to the car to eat from your hand, and Santa&rsquo;s Village, where you park and walk.',
            'In the village kids can take selfies with Santa through Christmas Eve and with the Grinch, meet alpacas, goats and camels, roast marshmallows and sip cocoa by the fire. The village is cashless, Santa&rsquo;s Village tickets are sold only at the village, and dogs may ride in the car but not walk the village.'],
      tip='Online drive-through tickets work any night; buy Santa&rsquo;s Village at the gate, and bring a card, since the village takes no cash.',
      host=('Hollywild Animal Preserve', 'https://www.hollywild.org/the-magic-of-lights'),
      src='https://www.hollywild.org/the-magic-of-lights', signup='Tickets'),
]
for _e in NEW:
    _e.update(checked='2026-12-10', imported=False, geo=None)
