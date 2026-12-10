"""Texas finish (Dec 10 2026): event pages the importer left out but that are real, upcoming events (docs/state-autopilot.md,
learnings 10 and 14). Each is read from its own event page with the same reader; the date fix is what that page's facts line
says (the page has no date list, and its Event data carried only the first day or two):
- Department 56 Miniature Holiday Village (Brownsville): "Saturday, November 28, 2026 to Saturday, January 16, 2027, 10 am to 4 pm"
- Christmas Around the World (Port Arthur library gallery): "Saturday, December 5, 2026 to Friday, January 8, 2027"; hours on the host's site
- Concho Christmas Celebration (San Angelo): "Nightly, Saturday, December 5, 2026 to Thursday, December 31, 2026"; hours on the host's site
- Ewetide Christmas (San Angelo): shares its host page and first date with another downtown San Angelo card, a different event
- Christmas at the Farm (Denton Valley Farms, in Clyde near Abilene): on the Denton town page in pass 1 but in Clyde (LATER in ev_tx_all.py)
Usage: python3 ev_extra.py <event page dir>   (writes events_extra.json beside this file)"""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(os.path.dirname(H))
sys.path.insert(0, os.path.join(R, 'ma')); sys.path.insert(0, os.path.dirname(H))
import ev_import as I, evparse
I.TODAY = '2026-11-01'
STATE = '/texas-events/best-christmas-activities'
X = {'department-56-miniature-holiday-village-exhibit-brownsville-tx': [['2026-11-28', '10:00', '16:00', '2027-01-16']],
     'christmas-around-the-world-port-arthur-tx': [['2026-12-05', '', '', '2027-01-08']],
     'concho-christmas-celebration-tour-of-lights-san-angelo-tx': [['2026-12-05', '', '', '2026-12-31']],
     'ewetide-christmas-san-angelo-tx': None,
     'christmas-at-the-farm-denton-tx': None}
if __name__ == '__main__':
    pdir = sys.argv[1]; out = []
    for s, d in X.items():
        t = open(os.path.join(pdir, s + '.html'), encoding='utf-8').read()
        e, why = I.parse(t, s)
        if not e: print('skip', s, why); continue
        if d: e['d'] = d
        e['d'] = [x for x in e['d'] if (x[3] or x[0]) >= '2026-12-11']
        rows = []
        for x in e['d']:   # a range that starts after the publish day becomes one row per day (state-build-guide 5)
            if x[3] and x[0] > '2026-12-10':
                import datetime as _dt
                a, b = _dt.date.fromisoformat(x[0]), _dt.date.fromisoformat(x[3])
                while a <= b: rows.append([a.isoformat(), x[1], x[2], '']); a += _dt.timedelta(days=1)
            else: rows.append(x)
        e['d'] = rows
        if s == 'christmas-at-the-farm-denton-tx':   # the event page: "the farm is at 8750 County Road 224 in Clyde"
            e.update(town='Clyde', loc='Clyde', street='8750 County Road 224', zip='', venue='Denton Valley Farms')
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
        e['from'] = 'extra'
        out.append(e); print(s, e['town'], e['d'][:2], e['free'], e['host'][1][:60])
    json.dump({STATE: out}, open(os.path.join(H, 'events_extra.json'), 'w'), ensure_ascii=False, indent=0)
