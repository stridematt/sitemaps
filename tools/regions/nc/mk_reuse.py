"""North Carolina (Dec 9 2026): the lead events a new guide shares with a city guide that already carries them (the Raleigh
guide has Cary's lantern festival, the Charlotte guide has the Polar Express in Spencer and Speedway Christmas). Each new
guide gets its own card for them, read from the event page the same way as the import (ev_import_state.py), so the state
pool counts them once. Usage: python3 nc/mk_reuse.py <event page dir>  -> nc/events_reuse.json"""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '..', 'ma')); sys.path.insert(0, os.path.join(H, '..'))
import ev_import as I
import evparse
I.TODAY = '2026-12-10'
REUSE = {'wc': ['nc-chinese-lantern-festival-cary-nc', 'skate-the-square-at-fenton-cary-nc', 'lights-on-the-neuse-christmas-hayride-at-boyette-family-farms-clayton-nc',
                'evening-holiday-walk-at-joyner-park-wake-forest-nc'],
         'cln': ['the-polar-express-train-ride-spencer-nc', 'speedway-christmas-concord-nc', 'santa-at-birkdale-village-huntersville-nc',
                 'wintersville-and-sundays-with-santa-at-discovery-place-kids-huntersville-nc'],
         'nc': ['tanglewood-festival-of-lights-clemmons-nc', 'christmas-town-u-s-a-mcadenville-nc', 'festibull-of-lights-durham-nc',
                'kersey-valley-christmas-at-kersey-valley-attractions-archdale-nc']}
out = {}
for g, slugs in REUSE.items():
    for s in slugs:
        e, why = I.parse(open(os.path.join(sys.argv[1], s + '.html'), encoding='utf-8').read(), s)
        if not e: print('skip', s, why); continue
        n = I.name(e)
        e['n'] = I.ent(I.voice(n, e['raw_name'])); e['ty'] = I.types(e)
        e['body'] = [I.ent(I.voice(x, e['raw_name'])) for x in e['body']]
        e['tip'] = I.ent(I.voice(e['tip'] or 'Check the host’s page for the latest times before you go.', e['raw_name']))
        e['when'] = I.ent(I.voice(e['when'])); e['cost'] = I.ent(I.voice(e['cost'] or 'No price listed by the host')); e['ages'] = I.ent(I.voice(e['ages']))
        e['host'] = (I.ent(I.voice(e['host'][0] or e['venue'])), e['host'][1])
        e['signup'] = 'Free; details on the host&rsquo;s page' if e['free'] else 'Tickets and details on the host&rsquo;s page'
        e['geo'] = ', '.join(x for x in [e['street'], e['town'], f"NC {e['zip']}"] if x.strip())
        if not e['street']: e['street'] = e['town']
        if not e['venue']: e['venue'] = e['town']
        out.setdefault(g, []).append(e)
json.dump(out, open(os.path.join(H, 'events_reuse.json'), 'w'), ensure_ascii=False, indent=0)
for g, xs in out.items(): print(g, [(x['slug'][:30], x['d'][:1], x['host'][1][:60]) for x in xs])
