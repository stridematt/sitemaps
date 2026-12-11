"""South Dakota, Dec 10 2026: event pages the importer left out that belong on the guide (state-autopilot 3b). Winter
Wonderland at the Falls (the state's most searched event, Falls Park in Sioux Falls) has no about text and no host link
on its event page, so the card's text and host are written here from the City of Sioux Falls page, read today in our
browser tab. Writes events_extra.json in the events_import.json layout.
Usage: python3 ev_extra.py <event page dir> <split.json>"""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'ma')); sys.path.insert(0, os.path.join(H, '..'))
import ev_import as I
import evparse  # noqa: F401  (replaces I.parse with the long-run date reader)
I.TODAY = '2026-12-11'
pages, split = sys.argv[1:3]
S = json.load(open(split)); S.pop('_', None)
TOWN = {f'/christmas-events/{t}-sd': g for g, ts in S.items() for t in ts.split()}
FROM = {'winter-wonderland-at-the-falls-sioux-falls-sd': '/christmas-events/sioux-falls-sd'}
HOST = {'winter-wonderland-at-the-falls-sioux-falls-sd': ('City of Sioux Falls Parks and Recreation', 'https://www.siouxfalls.gov/activities-recreation/events-venues/community-events-performances/winter-wonderland')}
BODY = {
 'winter-wonderland-at-the-falls-sioux-falls-sd': [
   'Winter Wonderland at the Falls lights Falls Park in Sioux Falls every evening from 5 pm to midnight, through Sunday, January 3, 2027. This is its 23rd year, with more than 29 miles of lights, 280 decorated trees and holiday music.',
   'The city has moved its big holiday tree to Jacobson Plaza, where families can skate on the Skate Ribbon, and the show now reaches Levitt at the Falls. There is no cost to visit Falls Park, even during Winter Wonderland.'],
}
TIP = {'winter-wonderland-at-the-falls-sioux-falls-sd': 'Walk the lights first, then warm up at The Lodge by the plaza before the drive home.'}
out = {}
for s, cp in FROM.items():
    t = open(os.path.join(pages, s + '.html'), encoding='utf-8').read()
    # the event page has no host link: point it at the host's page before parsing
    t = t.replace('class="rvx-by">Hosted by Sioux Falls Parks and Recreation.</p>', f'class="rvx-by">Hosted by <a href="{HOST[s][1]}">Sioux Falls Parks and Recreation</a>.</p>')
    e, why = I.parse(t, s)
    assert e, (s, why)
    e['body'] = BODY[s]
    n = I.name(e)
    e['n'] = I.ent(I.voice(n, e['raw_name'])); e['ty'] = I.types(e)
    e['tip'] = TIP[s]
    e['d'] = [['2026-11-20', '17:00', '23:59', '2027-01-03']]
    e['when'] = 'Nightly through Sunday, January 3, 2027, 5 pm to midnight'
    e['cost'] = 'Free'; e['free'] = True; e['ages'] = I.ent(I.voice(e['ages'] or 'All ages'))
    e['host'] = HOST[s]
    e['signup'] = 'Free; details on the host&rsquo;s page'
    e['geo'] = ', '.join(x for x in [e['street'], e['town'], f"SD {e['zip']}"] if x.strip())
    e['from'] = cp
    out.setdefault(TOWN[cp], []).append(e)
json.dump(out, open(os.path.join(H, 'events_extra.json'), 'w'), ensure_ascii=False, indent=0)
print({k: len(v) for k, v in out.items()})
