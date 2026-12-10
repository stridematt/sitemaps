"""Texas finish (Dec 10 2026), copied from pass 1's reuse.py: the big events of the new guides that already have a card
on the Houston, Austin, San Antonio or Corpus Christi city guide (the importer skips them), reused as cards here too.
Writes fin/events_reuse.json. Pass 1's note follows.
Texas pass 1 (Dec 9 2026): the big events of each new region guide that already have a card on the Dallas, Fort Worth or
Plano city guide. The region guide carries them too (as the state guides carry their regions' lead events), read from
their own event pages like every imported card, so a family on the region guide sees them. Writes events_reuse.json."""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '..', '..', 'ma')); sys.path.insert(0, os.path.dirname(H))
import ev_import as I, evparse
I.TODAY = '2026-12-10'
REUSE = {'woodlands-katy': ['market-street-in-lights-the-woodlands-tx'],
         'galveston-pearland': ['holiday-in-the-gardens-galveston-tx', 'the-polar-express-train-ride-galveston-tx', 'christmas-boat-parade-on-clear-lake-kemah-tx'],
         'round-rock-georgetown': ['the-light-park-at-dell-diamond-round-rock-tx', 'hometown-holiday-lights-in-downtown-round-rock-tx'],
         'new-braunfels-san-marcos': ['santas-ranch-new-braunfels-tx', 'gruene-ice-rink-and-holiday-ice-park-in-gruene-new-braunfels-tx',
                                      'light-up-landa-lighted-train-rides-at-landa-park-new-braunfels-tx', 'sights-and-sounds-of-christmas-san-marcos-tx',
                                      'buda-holiday-lights-tx', 'helotes-hill-country-christmas-parade-tx'],
         # the Coastal Bend towns go to the state guide; their big events are Corpus Christi guide cards
         None: ['la-posada-de-kingsville-parade-of-lights-tx', 'breakfast-with-santa-at-ingleside-fire-department-tx', 'real-ice-skating-rink-at-fifth-and-elm-portland-tx',
                'santa-soiree-lighted-boat-parade-and-holiday-drone-show-port-aransas-tx', 'a-victorian-christmas-at-fulton-mansion-tx', 'christmas-on-the-beach-at-rockport-beach-tx']}
if __name__ == '__main__':
    pdir = sys.argv[1]; out = {}
    for g, ss in REUSE.items():
        for s in ss:
            t = open(os.path.join(pdir, s + '.html'), encoding='utf-8').read()
            e, why = I.parse(t, s)
            if not e: print('skip', s, why); continue
            if not e['body']:   # an older event page layout: its About text is the Event's description
                import re as _re
                for b in _re.findall(r'<script[^>]*ld\+json[^>]*>([\s\S]*?)</script>', t):
                    try: j = json.loads(b)
                    except Exception: continue
                    for x in (j if isinstance(j, list) else j.get('@graph', [j])):
                        if isinstance(x, dict) and x.get('@type') == 'Event' and x.get('description'): e['body'] = [x['description']]
            n = I.name(e)
            e['n'] = I.ent(I.voice(n, e['raw_name'])); e['ty'] = I.types(e)
            e['body'] = [I.ent(I.voice(x, e['raw_name'])) for x in e['body']]
            e['tip'] = I.ent(I.voice(e['tip'] or 'Check the host’s page for the latest times before you go.', e['raw_name']))
            e['when'] = I.ent(I.voice(e['when'])); e['cost'] = I.ent(I.voice(e['cost'] or 'No price listed by the host')); e['ages'] = I.ent(I.voice(e['ages']))
            e['host'] = (I.ent(I.voice(e['host'][0] or e['venue'])), e['host'][1])
            e['signup'] = 'Free; details on the host&rsquo;s page' if e['free'] else 'Tickets and details on the host&rsquo;s page'
            e['geo'] = ', '.join(x for x in [e['street'], e['town'], 'TX ' + e['zip']] if x.strip())
            if not e['street']: e['street'] = e['town']
            if not e['venue']: e['venue'] = e['town']
            e['reused'] = True
            out.setdefault(f'/texas-events/{g}/best-christmas-activities' if g else '/texas-events/best-christmas-activities', []).append(e)
            print(g, s, e['d'][:2], e['free'], e['host'][1][:60])
    json.dump(out, open(os.path.join(H, 'events_reuse.json'), 'w'), ensure_ascii=False, indent=0)
