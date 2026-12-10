"""Louisiana: every card on the Louisiana region and state guides, and the suburb cards for the New Orleans and Shreveport
city guides (Dec 10 2026, state autopilot, one pass; docs/louisiana-regions.md). Built from the event pages by
tools/regions/ev_import_state.py (events_import.json; events_extra.json holds two real events the importer's duplicate rule
dropped because they share a host page and first date with another card; events_reuse.json the city guides' lead events,
reused as cards on the state guide) and the Dec 10 recheck of each host's page (recheck.json, from host_fetch.py): dropped
events are left off, carried ones keep the day their event page was checked, the rest are dated Dec 10. ev_new.py adds the
two flagship events the site was missing. Each guide's module picks its cards with pick(g). Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'LA'
G = '/louisiana-events/{}/best-christmas-activities'
STATE = '/louisiana-events/best-christmas-activities'
GK = {G.format('new-orleans'): 'nola', G.format('shreveport'): 'shv', G.format('baton-rouge'): 'br',
      G.format('northshore'): 'ns', G.format('acadiana'): 'laf', STATE: 'la'}
_RC = json.load(open(os.path.join(H, 'recheck.json'))) if os.path.exists(os.path.join(H, 'recheck.json')) else {'dropped': {}, 'carried': [], 'no_free': [], 'checked': '2026-12-10'}

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    if x['slug'] in _RC['no_free']:
        x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
        # the host no longer says free: sentences that did are left out of the card (a library's own name keeps its word)
        _nf = lambda p: ' '.join(z for z in _re.split(r'(?<=[.;])\s+', p) if not _re.search(r'\bfree\b(?! public library)|no-cost|no cost|no charge', z, _re.I))
        x['body'] = [b for b in map(_nf, x['body']) if b.strip()] or ['Details and any costs are on the host&rsquo;s page.']
        if _re.search(r'\bfree\b', x['tip'], _re.I): x['tip'] = 'The host lists no price, so check its page before you go.'
    return x

_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|cost not listed|per vehicle|drop-in|ticketed(, see (website|host page))?|no registration listed|see the host page for prices|no price listed on the organi[sz]er(&rsquo;|.)?s? (page|site)|tickets required|ticket required for everyone|general admission|check the host(&rsquo;|.)s page|sign up in advance|activities priced separately)\.?$', _re.I)
A = []
_SRC = [(f, json.load(open(os.path.join(H, f)))) for f in ('events_import.json', 'events_extra.json', 'events_reuse.json') if os.path.exists(os.path.join(H, f))]
for _f, _d in _SRC:
    for _cp, _xs in _d.items():
        if _cp not in GK: continue
        for _x in filter(None, map(recheck, _xs)):
            A.append(dict(g='la' if _f == 'events_reuse.json' else GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                          loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                          body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                          new=False, src=_x['host'][1], lat=None, lng=None, reuse=_f == 'events_reuse.json'))
for _e in A:
    c = _e['cost'].strip()
    if _NOPRICE.match(c): _e['cost'] = 'No price listed by the host'
    elif c == 'No fee listed': _e['cost'] = 'No fee listed by the library'
    _e['n'] = _re.sub(r'\.:', ':', _e['n']).rstrip('.')
    if _e['town'].isupper(): _e['town'] = _e['town'].title(); _e['loc'] = _e['town']

# voice: a host's own wording repeated in a card body
_FIX = [('in the heart of ', 'in '), ('unforgettable ', ''), ('whimsical ', ''), ('nestled ', ''), ('must-see ', '')]
for _e in A:
    for _a, _b in _FIX:
        _e['body'] = [x.replace(_a, _b) for x in _e['body']]; _e['tip'] = _e['tip'].replace(_a, _b)

# Dec 10 2026: event pages whose about text starts mid-sentence (cut at "Mrs.", "St." or "Dr."; Maryland lesson); the first
# sentence is rewritten from the same event page's own facts, nothing added
_FIRST = {
 'a-candy-cane-celebration-destrehan-la': 'Destrehan Plantation holds A Candy Cane Celebration on Sunday, December 13, 2026, in two sessions, 10 am to noon and 1 to 3 pm, with crafts, reindeer games, a bounce house, Elf Bingo, a visit with Santa under the old oak tree and stories from Mrs. Claus. It ends with a candy cane hunt and party favors.',
 'harahan-tales-for-tots-the-night-before-christmas-santa-craft-la': 'The Harahan library&rsquo;s Tales for Tots reads The Night Before Christmas, the story of the visit from St. Nicholas.',
 'merry-grinchmas-main-library-lafayette-la': 'The Main Library in Lafayette reads How the Grinch Stole Christmas by Dr. Seuss in its Story Castle on Wednesday, December 23, 2026.',
 'santa-visit-haughton-la': 'Santa and Mrs. Claus are making a stop at the Haughton Library Branch to spread some festive joy.',
 'santa-photos-at-prien-lake-mall-lake-charles-la': 'Santa is at Prien Lake Mall in Lake Charles from Friday, November 20 through Thursday, December 24, 2026, with hours that vary by day. Visits and photos can be reserved online.',
}
_FIRST_CUT = {'merry-grinchmas-main-library-lafayette-la': 'When the book', 'santa-visit-haughton-la': 'The library invites'}
for _e in A:
    s = _e['slug']
    if s in _FIRST:
        b0 = _e['body'][0]
        if s in _FIRST_CUT and _FIRST_CUT[s] in b0: _e['body'] = [_FIRST[s] + ' ' + b0[b0.index(_FIRST_CUT[s]):]] + _e['body'][1:]
        elif s == 'harahan-tales-for-tots-the-night-before-christmas-santa-craft-la': _e['body'] = [_FIRST[s] + ' ' + b0[len('Nicholas. '):]] + _e['body'][1:]
        else: _e['body'] = [_FIRST[s]] + _e['body'][1:]

# Dec 10 2026: the importer reads only the event page's about text, which on many Louisiana pages continues the page's own
# opening line (rvx-sub, saved in subs.json): "Seven stickers fills the activity card", "It runs on Saturdays". That line is
# put back in front, unless the body already starts with it or the line itself was cut at an abbreviation (_FIRST above)
_SUB = json.load(open(os.path.join(H, 'subs.json')))
_nrm = lambda t: _re.sub(r'\s+', ' ', t.replace('&rsquo;', "'").replace('\u2019', "'").replace('&amp;', '&')).strip()
for _e in A:
    sub = _SUB.get(_e['slug'])
    if not sub or _e['slug'] in _FIRST or _re.search(r'\b(Mrs|Mr|Ms|Dr|St)\.$', sub): continue
    if _nrm(sub)[:40] in _nrm(_e['body'][0]): continue
    _e['body'] = [sub.replace("'", '&rsquo;').replace('\u2019', '&rsquo;').replace(' & ', ' &amp; ') + ' ' + _e['body'][0]] + _e['body'][1:]
for _e in A:
    _e['when'] = _re.sub(r'^2026: ', '', _e['when'])
    _e['body'] = [x.replace('in 1940s Indiana as he schemes', 'in the 1940s as he schemes') for x in _e['body']]

# Dec 10 2026 (Firecrawl read of the Visit The Northshore pages, which answer 403 to a plain fetch): Twinkle on the
# Tchefuncte has moved to Saturday, December 19 (its event page still says December 12), and Christmas in Covington runs 4 to
# 6 pm. Both are verified on Dec 10 (taken off the carried list in recheck.json).
_TW = 'merry-madisonville-twinkle-on-the-tchefuncte-lighted-boat-parade-la'
for _e in A:
    if _e['slug'] == _TW:
        _e['d'] = [['2026-12-19', '17:00', '20:00', '']]
        _e['when'] = 'Saturday, December 19, 2026, 5 to 8 pm (the boat parade begins at 6 pm)'
        _e['body'] = [x.replace('December 12', 'December 19') for x in _e['body']]
    if _e['slug'] == 'christmas-in-covington-and-tree-lighting-at-covington-trailhead-la':
        _e['when'] = 'Saturday, December 12, 2026, 3 to 6 pm (the Lollipop Marching Group parade is at 3 pm and the Trailhead event runs 4 to 6 pm)'
        _e['d'] = [['2026-12-12', '15:00', '18:00', '']]
        _e['body'] = [x.replace('from 4 to 6:30 pm', 'from 4 to 6 pm') for x in _e['body']]

# FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

from ev_new import NEW as _NEW
A += [dict(e) for e in _NEW]
FIRST_DAY = '2026-12-11'   # the guides publish on December 10 or 11: cards whose last date is December 10 are left off

def _live(e):
    return max((r[3] or r[0]) for r in e['d']) >= FIRST_DAY

# the region guides' and the city guides' suburban lead events, reused as cards on the state guide (the same event pages; the
# city guides' own lead events come in through events_reuse.json)
REUSE = ['noel-acadien-au-village-lafayette-la', 'golden-meadow-christmas-boat-parade-la', 'merry-madisonville-twinkle-on-the-tchefuncte-lighted-boat-parade-la',
         'christmas-past-festival-on-girod-street-in-old-mandeville-la', 'kenners-magical-christmas-village-la', 'reindeer-trails-christmas-light-park-in-greenwood-la']

def pick(g):
    out = [e for e in A if e['g'] == g and _live(e)]
    if g == 'la': out += [dict(e, g='la', new=False) for s in REUSE for e in A if e['slug'] == s and _live(e)]   # their pages are made by their own guide's SQL
    return out
E = [e for e in A if e['g'] in ('ns', 'laf', 'la') and not e.get('reuse')]   # dryrun_sql.py reads E (the city guides' suburb cards are listed by the merge)
