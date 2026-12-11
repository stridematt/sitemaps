"""Vermont (Dec 10 2026, docs/vermont-regions.md): the flagship events the state guide was missing, each a new event page
(noindex, RTT_NOINDEX), every fact read on the host's own page on Dec 10 2026: Woodstock's Wassail Weekend (woodstockvt.com,
the Woodstock Area Chamber's page; its 42nd year) and Winter Celebration on the Farm at Billings Farm and Museum
(billingsfarm.org). Neither page says free: the Wassail events list no single price, and the farm is included with admission."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'va'))
from ev_nova import days

NEW = [
 dict(g='vt', slug='woodstock-wassail-weekend-vt', new=True,
      n='Woodstock Wassail Weekend', town='Woodstock', tag='Holiday festival', ty='parade market lights',
      venue='Woodstock Village Green', street='The Green', loc='Woodstock', zip='05091', lat=43.62426, lng=-72.51888,
      d=[['2026-12-11', '', '', ''], ['2026-12-12', '10:00', '', ''], ['2026-12-13', '', '', '']],
      when='Friday to Sunday, December 11 to 13, 2026; horse parade Saturday at 2 pm, Yule log bonfire at 3 pm, luminaries at 4 pm',
      cost='No single price; most events on the Green list none, and Billings Farm&rsquo;s program is included with its admission', free=False, ages='All ages',
      body=['Woodstock&rsquo;s Wassail Weekend, in its 42nd year, fills the village from December 11 to 13, 2026, with light displays, decorated historic homes and holiday music. The Wassail Artisan Market is on the Village Green on Friday and Saturday, and a holiday craft fair of more than 25 artisans fills the Masonic Hall on Saturday and Sunday.',
            'Saturday is the big day: Wassail punch (with and without alcohol) on the Green from 10 am to 3 pm, the horse parade with carriages and live music at 2 pm, the Memory Tree lighting and Yule log bonfire at 3, and hundreds of luminaries lit at 4. Billings Farm and Museum holds its own Wassail program all three days, 10 am to 4 pm, with sleigh or wagon rides on select days.'],
      tip='We would be on the Green by 1:30 pm on Saturday for a curb spot for the 2 pm horse parade, then stay for the bonfire and the luminaries.',
      host=('Woodstock Area Chamber of Commerce', 'https://www.woodstockvt.com/woodstock-wassail-weekend/'),
      src='https://www.woodstockvt.com/woodstock-wassail-weekend/', signup='Schedule and tickets for ticketed events on the chamber&rsquo;s page'),
 dict(g='vt', slug='winter-celebration-on-the-farm-billings-farm-woodstock-vt', new=True,
      n='Winter Celebration on the Farm at Billings Farm', town='Woodstock', tag='Victorian Christmas', ty='history outing',
      venue='Billings Farm and Museum', street='69 Old River Road', loc='Woodstock', zip='05091', lat=43.62982, lng=-72.51324,
      d=days('2026-12-19', '2027-01-03', lambda w, s: None if s in ('2026-12-24', '2026-12-25') else ('10:00', '16:00')),
      when='Daily December 19, 2026 to January 3, 2027, 10 am to 4 pm; closed December 24 and 25',
      cost='Included with Billings Farm admission (buy ahead or on site); members free', free=False, ages='All ages',
      body=['Billings Farm and Museum in Woodstock dresses its farm for a Victorian Christmas from December 19, 2026 to January 3, 2027, open daily from 10 am to 4 pm except December 24 and 25. The 19th-century farmhouse is trimmed for the holidays, with interpreters telling the stories of Christmas past.',
            'Children can dip candles, help make butter and taste apples, and horse-drawn wagon or sleigh rides go around the pasture on select days. Cocoa and hot cider are sold by the fire pits. It is included with admission.'],
      tip='The sleigh and wagon rides run on select days only, so we would check the farm&rsquo;s page the morning we go.',
      host=('Billings Farm and Museum', 'https://billingsfarm.org/event/winter-celebration-on-the-farm-2/'),
      src='https://billingsfarm.org/event/winter-celebration-on-the-farm-2/', signup='Admission online or on site'),
]
for _e in NEW:
    _e.update(checked='2026-12-10', imported=False, geo=None)
