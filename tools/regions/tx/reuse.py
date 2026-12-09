"""Texas pass 1 (Dec 9 2026): the big events of each new region guide that already have a card on the Dallas, Fort Worth or
Plano city guide. The region guide carries them too (as the state guides carry their regions' lead events), read from
their own event pages like every imported card, so a family on the region guide sees them. Writes events_reuse.json."""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '..', 'ma')); sys.path.insert(0, H)
import ev_import as I, evparse
I.TODAY = '2026-12-10'
REUSE = {'mid-cities': ['christmas-at-gaylord-texan-grapevine-tx', 'prairie-lights-grand-prairie-tx', 'santas-north-pole-express-grapevine-tx',
                        'texas-christkindl-market-arlington-tx'],
         'frisco-mckinney': ['the-light-park-at-riders-field-frisco-tx', 'holidays-at-universal-kids-resort-frisco-tx', 'skate-the-square-outdoor-ice-rink-at-frisco-square-tx',
                             'holidays-at-the-heard-mckinney-tx', 'santa-on-the-square-in-historic-downtown-mckinney-tx', 'merry-main-street-frisco-tx'],
         'denton-lewisville': ['vitruvian-lights-at-vitruvian-park-addison-tx', 'the-colony-christmas-spectacular-tx'],
         'rockwall-garland': []}   # Santa's Village at Huffhines Park ends December 10 (recheck.json)}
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
            out.setdefault(f'/texas-events/{g}/best-christmas-activities', []).append(e)
            print(g, s, e['d'][:2], e['free'], e['host'][1][:60])
    json.dump(out, open(os.path.join(H, 'events_reuse.json'), 'w'), ensure_ascii=False, indent=0)
