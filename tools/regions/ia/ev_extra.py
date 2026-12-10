"""Iowa, Dec 10 2026: event pages the importer left out that belong on a guide (state-autopilot 3b), restored from the
event pages and the hosts' own pages. Writes events_extra.json.
- Christmas in His Light (Cedar Rapids): its page gives a nightly range with no day list, so the importer called it over.
  Cedar Rapids Tourism lists it nightly December 4 to 27, 2026, 5 to 9 pm, free, at King of Kings Lutheran Church.
- Letters to the North Pole (Davenport): the importer read it as a copy of another card with the same host page (Davenport
  Parks and Recreation's free family fun page); it is a different event.
- Superhero Christmas Rescue Mission (Dubuque, state guide): its page has no about paragraph the importer could read; the text
  below is from the page's own description of the morning. The Dec 10 recheck then dropped it (the cafe's page is gone).
Usage: python3 ev_extra.py"""
import os, sys, json, datetime
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, '..', 'ma')); sys.path.insert(0, os.path.join(H, '..'))
import ev_import as I
I.TODAY = '2026-12-11'
P = '/tmp/ia-pages/'
D = lambda a, b: [datetime.date.fromisoformat(a) + datetime.timedelta(n) for n in range((datetime.date.fromisoformat(b) - datetime.date.fromisoformat(a)).days + 1)]

def base(slug, **kw):
    e, why = I.parse(open(P + slug + '.html').read(), slug)
    e = dict(e) if e else {}
    e.update(kw); e['n'] = kw.get('n') or I.name(e)
    e.setdefault('ty', 'outing'); e['host'] = list(e['host']); e.setdefault('signup', 'Details on the host&rsquo;s page')
    e.setdefault('geo', f"{e['street']}, {e['loc']}, IA {e['zip']}")
    return e

X = {
 '/iowa-events/cedar-rapids-iowa-city/best-christmas-activities': [dict(
   slug='christmas-in-his-light-cedar-rapids-ia', raw_name='Christmas in His Light', n='Christmas in His Light', town='Cedar Rapids', loc='Cedar Rapids',
   tag='Christmas lights', ty='lights', venue='King of Kings Lutheran Church', street='3275 N Center Point Rd', zip='52411',
   d=[[d.isoformat(), '17:00', '21:00', ''] for d in D('2026-12-11', '2026-12-27')],
   when='Nightly through December 27, 2026, 5 to 9 pm', cost='Free', free=True, ages='All ages',
   body=['A drive-up light show set to music at King of Kings Lutheran Church on North Center Point Road. You watch from the car and tune the radio to the show&rsquo;s FM station for the soundtrack.',
         'Cedar Rapids Tourism lists it as free, nightly from 5 to 9 pm through December 27, and the church describes it as a celebration of the birth of Jesus.'],
   tip='Pajamas and a thermos in the car work well here: the show plays through your own radio, so nobody has to get out.',
   host=['Cedar Rapids Tourism', 'https://www.hellocedarrapids.com/events-calendar/christmas-in-his-light/'], checked='2026-11-17', ld_free=True,
   signup='No sign-up', geo='3275 N Center Point Rd, Cedar Rapids, IA 52411', **{'from': '/christmas-events/cedar-rapids-ia'})],
 '/iowa-events/quad-cities/best-christmas-activities': ['letters-to-the-north-pole-davenport-ia'],
}
X['/iowa-events/quad-cities/best-christmas-activities'] = [base('letters-to-the-north-pole-davenport-ia', ty='santa',
   body=['Davenport Parks and Recreation takes letters to Santa at three drop-off spots through Sunday, December 13: The River&rsquo;s Edge at 700 W. River Drive, the Fejervary Learning Center at 1800 W. 12th Street and the Vander Veer Conservatory at 215 W. Central Park Avenue.',
         'Kids of all ages can drop a letter, then watch the mailbox for a reply.'], **{'from': '/christmas-events/davenport-ia'})]
X['/iowa-events/best-christmas-activities'] = [base('superhero-christmas-rescue-mission-dubuque-ia', ty='outing', ages='Kids',
   body=['Goose and Giggles Play Cafe on Hillcrest Road runs a Superhero Christmas Rescue Mission on Sunday, December 13 from 9 to 11 am: a costumed superhero needs help saving Christmas, and the kids are the recruits.',
         'The morning runs as a story, from hero training and an obstacle course to tracking clues around the cafe, then a dance party, a themed activity, photos with the hero and a take-home surprise. Tickets are sold per child.'],
   **{'from': '/christmas-events/dubuque-ia'})]
json.dump(X, open(os.path.join(H, 'events_extra.json'), 'w'), indent=1, ensure_ascii=False)
print({k: [x['slug'] for x in v] for k, v in X.items()})
