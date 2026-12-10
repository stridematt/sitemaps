"""Kentucky, Dec 10 2026: cards the importer did not make that belong on a guide (state-autopilot 3b), written to
events_extra.json.
- Southern Lights Holiday Festival (Lexington): its event page has no host link the importer reads, so it was skipped.
  Written from kyhorsepark.com/event/southern-lights-holiday-festival (read Dec 10 2026): nightly November 27 to
  December 31, 2026, closed Christmas Day, 5:30 to 10 pm, parkwide; $35 a carload online or at the booth; the Holiday
  Village with photos with Santa, Animal Land and model trains.
- The Louisville city guide's cards for Lights Under Louisville, Christmas at Kentucky Kingdom and the Kentucky Railway
  Museum's Santa Claus Express in New Haven, imported again from their event pages with no guides folder
  (/tmp/ky-work/reuse.json) so the state guide can carry them as lead cards (Washington and Maryland lessons). They stay
  on the Louisville guide too; the weekend pool keeps each event once.
Usage: python3 ev_extra.py <reuse.json>"""
import os, sys, json, datetime
H = os.path.dirname(os.path.abspath(__file__))
D = lambda a, b: [datetime.date.fromisoformat(a) + datetime.timedelta(n) for n in range((datetime.date.fromisoformat(b) - datetime.date.fromisoformat(a)).days + 1)]
sl = [[d.isoformat(), '17:30', '22:00', ''] for d in D('2026-12-10', '2026-12-31') if d.day != 25]
X = {
 '/kentucky-events/lexington/best-christmas-activities': [dict(
   slug='southern-lights-holiday-festival-lexington-ky', raw_name='Southern Lights Holiday Festival', n='Southern Lights Holiday Festival at the Kentucky Horse Park',
   town='Lexington', loc='Lexington', tag='Christmas lights', ty='lights', venue='Kentucky Horse Park', street='4089 Iron Works Pike', zip='40511', d=sl,
   when='Nightly through December 31, 2026 (closed Christmas Day), 5:30 to 10 pm', cost='$35 a carload, online or at the ticket booth', free=False, ages='All ages',
   body=['Southern Lights, now in its 33rd year at the Kentucky Horse Park, is a drive through light show of more than a million lights that families see from the car.',
         'The Holiday Village is back beside the drive, with photos with Santa, Animal Land and model trains. The price is the same online or at the booth, and it is by the car, so a full back seat costs no more than two adults.'],
   tip='Buy online to skip the line at the booth, then save the Holiday Village for the end so the little ones can stretch their legs before the drive home.',
   host=['Kentucky Horse Park', 'https://kyhorsepark.com/event/southern-lights-holiday-festival/'], checked='2026-12-10', ld_free=False,
   signup='Tickets on the Kentucky Horse Park&rsquo;s page', geo='4089 Iron Works Pike, Lexington, KY 40511', **{'from': '/christmas-events/lexington-ky'})],
}
reuse = json.load(open(sys.argv[1]))
X['/kentucky-events/best-christmas-activities'] = [e for e in reuse.get('/kentucky-events/best-christmas-activities', [])]
json.dump(X, open(os.path.join(H, 'events_extra.json'), 'w'), ensure_ascii=False, indent=1)
print({k: len(v) for k, v in X.items()})
