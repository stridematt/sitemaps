"""Indiana, Dec 10 2026: event pages the importer left out that belong on a guide (state-autopilot 3b), written from the
hosts' own pages (read Dec 10 2026). Appends them to events_extra.json (which also holds the Indianapolis and Louisville
guides' suburban cards, reused on the Hamilton County and Southern Indiana guides: Washington and Maryland lessons).
- Wild Lights at the Fort Wayne Zoo: its event page has no about text, so the importer skipped it. fwzoo.com/wild-lights:
  select nights 5:30 to 9 pm, November 13, 2026 to January 3, 2027; December 2 to 13 Wednesday to Sunday, December 16 to 31
  daily, closed December 24 and 25; $12 general admission in December, ages 1 and under free.
- Christmas at the Seiberling (Kokomo): its event page gives a range with no day list, so the importer called it over.
  visitkokomo.org: Tuesday to Sunday 1 to 4 pm through December 30, free sponsored evenings 4 to 8 pm on December 10, 11,
  17 and 18, candlelight tours December 19, 5 to 8 pm; $10 adults, $5 students 18 and under.
Usage: python3 ev_extra.py"""
import os, json, datetime
H = os.path.dirname(os.path.abspath(__file__))
D = lambda a, b: [datetime.date.fromisoformat(a) + datetime.timedelta(n) for n in range((datetime.date.fromisoformat(b) - datetime.date.fromisoformat(a)).days + 1)]
wl = [[d.isoformat(), '17:30', '21:00', ''] for d in D('2026-12-10', '2026-12-31')
      if (d.day <= 13 and d.weekday() in (2, 3, 4, 5, 6)) or (d.day >= 16 and d.day not in (24, 25))]
sb = [[d.isoformat(), '13:00', '16:00', ''] for d in D('2026-12-10', '2026-12-30') if d.weekday() != 0]
sb += [[x, '16:00', '20:00', ''] for x in ('2026-12-10', '2026-12-11', '2026-12-17', '2026-12-18')] + [['2026-12-19', '17:00', '20:00', '']]
sb.sort()
X = {
 '/indiana-events/fort-wayne/best-christmas-activities': [dict(
   slug='wild-lights-at-the-fort-wayne-zoo-in', raw_name='Wild Lights at the Fort Wayne Zoo', n='Wild Lights at the Fort Wayne Zoo', town='Fort Wayne', loc='Fort Wayne',
   tag='Christmas lights', ty='lights animals', venue='Fort Wayne Zoo', street='3411 Sherman Blvd', zip='46808', d=wl,
   when='Select nights through January 3, 2027, 5:30 to 9 pm: Wednesday to Sunday through December 13, then nightly December 16 to 31 (closed December 24 and 25)',
   cost='$12 general admission in December, $10 zoo members, ages 1 and under free', free=False, ages='All ages',
   body=['The Fort Wayne Zoo lights up after dark with more than a million lights, 300,000 of them new this year. Santa&rsquo;s elves host a dance party and a nightly tree lighting, and there are s&rsquo;mores to toast, sugar cookies to decorate and rides on the Z.O. &amp; O. Railroad.',
         'Parking is free at the main entrance and at the Zoo Education Center on Franke Park Drive. A Fort Wayne Light Fest combo ticket also covers Blue Jacket&rsquo;s Fantasy of Lights and the holiday lights at Parkview Field.'],
   tip='The zoo is not open every night until December 16, so check the night before you go; buying online and arriving at 5:30 gives little ones the most time before bed.',
   host=['Fort Wayne Zoo', 'https://fwzoo.com/wild-lights/'], checked='2026-12-10', ld_free=False, signup='Tickets on the zoo&rsquo;s page',
   geo='3411 Sherman Blvd, Fort Wayne, IN 46808', **{'from': '/christmas-events/fort-wayne-in'})],
 '/indiana-events/best-christmas-activities': [dict(
   slug='christmas-at-the-seiberling-kokomo-in', raw_name='Christmas at the Seiberling', n='Christmas at the Seiberling in Kokomo', town='Kokomo', loc='Kokomo',
   tag='Holiday house tour', ty='history', venue='Seiberling Mansion', street='1200 W Sycamore St', zip='46901', d=sb,
   when='Tuesday to Sunday through December 30, 2026, 1 to 4 pm; free evenings December 10, 11, 17 and 18, 4 to 8 pm; candlelight tours Saturday, December 19, 5 to 8 pm',
   cost='$10 adults, $5 students 18 and under; free on the sponsored evenings', free=False, ages='All ages',
   body=['The Howard County Historical Society fills the Seiberling Mansion with dozens of decorated trees in 20 rooms on all three floors, this year on a &ldquo;Starry Night&rdquo; theme. Visitors vote for their favorite room with donations.',
         'Sponsored evenings on December 10, 11, 17 and 18 are free from 4 to 8 pm, and on December 19 the house lights are lowered for candlelight tours.'],
   tip='The free Thursday and Friday evenings are the easy way in with kids; the candlelight night is the one we would save for two.',
   host=['Greater Kokomo Visitors Bureau', 'https://www.visitkokomo.org/christmas-at-the-seiberling-a-beloved-holiday-tradition'], checked='2026-12-10', ld_free=False,
   signup='Tickets at the door', geo='1200 W Sycamore St, Kokomo, IN 46901', **{'from': '/christmas-events/kokomo-in'})],
}
f = os.path.join(H, 'events_extra.json'); cur = json.load(open(f))
for g, xs in X.items():
    cur[g] = [e for e in cur.get(g, []) if e['slug'] not in {x['slug'] for x in xs}] + xs
json.dump(cur, open(f, 'w'), ensure_ascii=False, indent=1)
print({k: len(v) for k, v in cur.items()})
