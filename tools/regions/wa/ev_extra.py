"""Washington, Dec 9 2026: event pages the importer left out that belong on a guide.
- village-of-lights-christmastown-leavenworth-wa: Leavenworth's headline event; the importer's duplicate rule (same host
  link and first date) matched it to Christmastown at the Festhalle, a different event on the same Chamber page.
- Snowflake Lane, Garden d'Lights, Redmond Lights and the Bellevue Nutcracker: already cards on the Seattle city guide; the
  Eastside guide carries them too, as the state guide reuses region cards (the weekend pool keeps each event once).
- christmas-ships-parade-vancouver-wa and family-gingerbread-cookie-decorating-des-moines-wa: their event pages have no
  about paragraph, so the text below is written from the host's own listing (checked Dec 9 2026, recheck.json).
Writes events_extra.json in the events_import.json shape. Usage: python3 ev_extra.py <event page dir>"""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'ma'))
sys.path.insert(0, os.path.join(H, '..'))
import ev_import as I
import evparse  # the long-run date reader (ranges, rows with no year)
I.TODAY = '2026-12-10'
G = '/washington-events/{}/best-christmas-activities'
ES = G.format('eastside')
WANT = {'snowflake-lane-nightly-holiday-parade-bellevue-wa': (ES, None),         'redmond-lights-art-light-installations-wa': (ES, None), 'international-ballet-theatres-the-nutcracker-bellevue-wa': (ES, None),'village-of-lights-christmastown-leavenworth-wa': (G.format('central-washington'), None),
        'christmas-ships-parade-vancouver-wa': ('/washington-events/best-christmas-activities',
            ['Dozens of lighted boats sail the Columbia River past the Vancouver Waterfront every Tuesday to Saturday evening until December 18, a free tradition of nearly 70 years.',
             'Visit Vancouver WA says the boats show best from Vancouver Waterfront Park, Grant Street Pier and the Waterfront Renaissance Trail, between about 7 and 9 pm.']),
        'family-gingerbread-cookie-decorating-des-moines-wa': (G.format('south-king-county'),
            ['A family gingerbread cookie decorating hour at the King County Library System&rsquo;s Des Moines branch.',
             'The library&rsquo;s event page has the time, 3:30 to 4:30 pm, and says whether to register first.'])}
out = {}
for s, (g, body) in WANT.items():
    e, why = I.parse(open(os.path.join(sys.argv[1], s + '.html'), encoding='utf-8').read(), s)
    assert e, (s, why)
    if body: e['body'] = body
    if s == 'christmas-ships-parade-vancouver-wa':   # the host's schedule (Dec 9): Tuesday to Saturday until December 18, 7 to 10 pm
        e['d'] = [[d, '19:00', '22:00', ''] for d in ('2026-12-10', '2026-12-11', '2026-12-12', '2026-12-15', '2026-12-16', '2026-12-17', '2026-12-18')]
        e['when'] = 'Tuesdays to Saturdays through December 18, 2026, 7 to 10 pm'
        e['tip'] = 'The Waterfront Renaissance Trail gives the kids room to walk while you wait for the boats.'
        e['host'] = (e['host'][0], 'https://www.visitvancouverwa.com/series/christmas-ships-parade-2026/')
    n = I.name(e)
    e['n'] = I.ent(I.voice(n, e['raw_name'])); e['ty'] = I.types(e)
    e['body'] = [I.voice(x, e['raw_name']) if '&' in x else I.ent(I.voice(x, e['raw_name'])) for x in e['body']]
    e['tip'] = I.ent(I.voice(e['tip'] or 'Check the host’s page for the latest times before you go.', e['raw_name']))
    e['when'] = I.ent(I.voice(e['when'])); e['cost'] = I.ent(I.voice(e['cost'] or 'No price listed by the host')); e['ages'] = I.ent(I.voice(e['ages']))
    e['host'] = (I.ent(I.voice(e['host'][0] or e['venue'])), e['host'][1])
    e['signup'] = 'Free; details on the host&rsquo;s page' if e['free'] else 'Tickets and details on the host&rsquo;s page'
    e['geo'] = ', '.join(x for x in [e['street'], e['town'], f"WA {e['zip']}"] if x.strip())
    if not e['street']: e['street'] = e['town']
    if not e['venue']: e['venue'] = e['town']
    e['from'] = 'extra'
    out.setdefault(g, []).append(e)
# Garden d'Lights: its event page carries only its first night, so the card is written from the host's page (checked Dec 9).
out[ES].append(dict(slug='garden-dlights-bellevue-wa', raw_name="Garden d'Lights", n='Garden d&rsquo;Lights at Bellevue Botanical Garden', town='Bellevue', tag='Christmas lights', ty='lights',
    venue='Bellevue Botanical Garden', street='12001 Main Street', loc='Bellevue', zip='98005', geo='12001 Main Street, Bellevue, WA 98005',
    d=[['2026-11-28', '16:30', '21:30', '2027-01-03']],
    when='Nightly through January 3, 2027 (closed December 25); first entry 4:30 pm, last entry 9 pm, lights out 9:30 pm',
    cost='$10 ages 11 and up; kids 10 and under always free', free=False, ages='All ages; 10 and under free',
    body=['Bellevue Botanical Garden lights its paths for Garden d&rsquo;Lights every night from November 28 to January 3, including Christmas Eve, New Year&rsquo;s Eve and New Year&rsquo;s Day, and closes on Christmas Day.',
          'First entry is at 4:30 pm, last entry at 9 pm, and the lights go out at 9:30 pm. Tickets are $10 for ages 11 and up, and kids 10 and under are always free.'],
    tip='Kids 10 and under are free every night, so a family with young kids pays only for the grown ups.',
    host=('Bellevue Botanical Garden', 'https://bellevuebotanical.org/garden-dlights/'), checked='2026-12-09', signup='Tickets on the host&rsquo;s page', from_='extra'))
json.dump(out, open(os.path.join(H, 'events_extra.json'), 'w'), ensure_ascii=False, indent=0)
print({k: len(v) for k, v in out.items()})
