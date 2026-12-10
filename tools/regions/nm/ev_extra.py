"""New Mexico, Dec 10 2026: event pages the importer left out that belong on a guide (state-autopilot 3b). Both Christmas on the Pecos pages (Carlsbad) have
a host link and dates, but the importer read no about text from them, so the body is written here from the event page
and rechecked on the host's page (recheck.json). Writes events_extra.json in the events_import.json layout.
Usage: python3 ev_extra.py <event page dir> <split.json>"""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'ma')); sys.path.insert(0, os.path.join(H, '..'))
import ev_import as I
import evparse  # noqa: F401  (replaces I.parse with the long-run date reader)
I.TODAY = '2026-12-11'
pages, split = sys.argv[1:3]
S = json.load(open(split)); S.pop('_', None)
TOWN = {f'/christmas-events/{t}-nm': g for g, ts in S.items() for t in ts.split()}
FROM = {'christmas-on-the-pecos-boat-tours-carlsbad-nm': '/christmas-events/carlsbad-nm', 'pecos-express-holiday-train-carlsbad-nm': '/christmas-events/carlsbad-nm'}
BODY = {
 'christmas-on-the-pecos-boat-tours-carlsbad-nm': [
   'Christmas on the Pecos takes families out on the Pecos River after dark to see the Christmas lights along the banks in Carlsbad, every night from November 27 to December 31, 2026, except Christmas Eve. Boats leave from Pecos River Village, 711 Muscatel Avenue.',
   'Two public boats run each night: Rudolph, seating up to 65, leaves at 6, 7, 8 and 9 pm, and Noelle, seating up to 50, at 6:30, 7:30, 8:30 and 9:30 pm. Tickets are $20 for ages 13 and up, $15 for ages 3 to 12 and $10 for active-duty or retired service members; children 2 and under ride free on a lap. Life vests are required for kids 12 and under.'],
 'pecos-express-holiday-train-carlsbad-nm': [
   'The Pecos Express is the train ride at Christmas on the Pecos in Carlsbad: about 30 minutes through the Christmas lights, every night from November 27 to December 31, 2026, except Christmas Eve, from Pecos River Village.',
   'The custom-built train is new this season, with larger cars and more seats, and it is wheelchair accessible. Trains leave at 6, 6:45, 7:30, 8:15, 9 and 9:45 pm. Tickets are $15 for ages 13 and up, $10 for ages 3 to 12 and for service members; children 2 and under ride free on a lap.'],
}
TIP = {'christmas-on-the-pecos-boat-tours-carlsbad-nm': 'Book online ahead for a weekend night, and pick an early departure with small kids: the river is cold after dark, so bring blankets.',
       'pecos-express-holiday-train-carlsbad-nm': 'The train and the boats leave from the same village, so a family can do both in one evening; book the later one with a gap of an hour.'}
out = {}
for s, cp in FROM.items():
    e, why = I.parse(open(os.path.join(pages, s + '.html'), encoding='utf-8').read(), s)
    assert e, (s, why)
    e['body'] = BODY[s]
    n = I.name(e)
    e['n'] = I.ent(I.voice(n, e['raw_name'])); e['ty'] = I.types(e)
    e['tip'] = TIP[s]
    e['when'] = I.ent(I.voice(e['when'])); e['cost'] = I.ent(I.voice(e['cost'] or 'No price listed by the host')); e['ages'] = I.ent(I.voice(e['ages']))
    e['host'] = (I.ent(I.voice(e['host'][0] or e['venue'])), e['host'][1])
    e['signup'] = 'Free; details on the host&rsquo;s page' if e['free'] else 'Tickets and details on the host&rsquo;s page'
    e['geo'] = ', '.join(x for x in [e['street'], e['town'], f"NM {e['zip']}"] if x.strip())
    e['from'] = cp
    out.setdefault(TOWN[cp], []).append(e)
json.dump(out, open(os.path.join(H, 'events_extra.json'), 'w'), ensure_ascii=False, indent=0)
print({k: len(v) for k, v in out.items()})
