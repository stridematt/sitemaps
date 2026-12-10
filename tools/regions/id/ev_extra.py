"""Idaho, Dec 10 2026: event pages the importer left out that belong on the guide (state-autopilot 3b; the Colorado lesson).
- Photos with Santa at The Village at Meridian (527 impressions on its page): the importer found no about text (the page's
  paragraphs sit outside the part it reads), so the body below is the event page's own about text, shortened.
Left out on purpose: ballet-idahos-the-nutcracker-boise-id, a second page for Ballet Idaho's Nutcracker (the other page is a card).
Usage: python3 ev_extra.py <event page dir> <split.json>"""
import sys, os, json
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'ma')); sys.path.insert(0, os.path.join(H, '..'))
import ev_import as I
import evparse  # noqa: F401
I.TODAY = '2026-12-10'
pages, split = sys.argv[1:3]
S = json.load(open(split)); S.pop('_', None)
TOWN = {f'/christmas-events/{t}-id': g for g, ts in S.items() for t in ts.split()}
FROM = {'photos-with-santa-at-the-village-at-meridian-id': '/christmas-events/nampa-id'}
BODY = {'photos-with-santa-at-the-village-at-meridian-id': [
    'Photos with Santa at The Village at Meridian runs from Friday, November 20 through Thursday, December 24, 2026. Santa sits for photos at the Santa House in Fountain Square, the park area in the middle of The Village at Meridian, an open-air shopping and dining center in the Boise area.',
    'All photos are printed instantly and handed to you during your visit. Appointments are booked online through the SP Photo Station link on the Village event page, and Santa&rsquo;s mailbox sits by his cottage in Fountain Square, so children can drop off a letter on the same trip. Photo package prices are set by the host; open the booking link for current options.']}
TIP = {'photos-with-santa-at-the-village-at-meridian-id': 'Book your appointment online before you go, and bring a letter for Santa&rsquo;s mailbox by his cottage in Fountain Square.'}
out = {}
for s, cp in FROM.items():
    e, why = I.parse(open(os.path.join(pages, s + '.html'), encoding='utf-8').read(), s)
    assert e, (s, why)
    e['body'] = BODY[s]
    n = I.name(e)
    e['n'] = I.ent(I.voice(n, e['raw_name'])); e['ty'] = I.types(e)
    e['tip'] = TIP[s]
    e['when'] = I.ent(I.voice(e['when'])); e['cost'] = 'Photo packages priced on the host&rsquo;s booking page'; e['ages'] = I.ent(I.voice(e['ages']))
    e['host'] = (I.ent(I.voice(e['host'][0] or e['venue'])), e['host'][1])
    e['signup'] = 'Book a time on the host&rsquo;s page'
    e['geo'] = ', '.join(x for x in [e['street'], e['town'], f"ID {e['zip']}"] if x.strip())
    e['from'] = cp
    out.setdefault(TOWN[cp], []).append(e)
json.dump(out, open(os.path.join(H, 'events_extra.json'), 'w'), ensure_ascii=False, indent=0)
print({k: len(v) for k, v in out.items()})
