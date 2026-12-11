"""Rhode Island: every card on the Rhode Island state guide (Dec 10 2026, state autopilot, one pass; docs/rhode-island-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 9 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are
dated today. See docs/state-autopilot.md section 3b. reg_ri.py picks the cards with pick('ri'). ev_new.py adds the two flagship events the site was missing. Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'RI'
GK = {'/rhode-island-events/best-christmas-activities': 'ri'}
_RC = json.load(open(os.path.join(H, 'recheck.json'))) if os.path.exists(os.path.join(H, 'recheck.json')) else {'dropped': {}, 'carried': [], 'no_free': [], 'checked': '2026-12-10'}

def recheck(x):
    if x['slug'] in _RC['dropped']: return None
    x = dict(x)
    if x['slug'] not in _RC['carried']: x['checked'] = _RC['checked']
    fx = _RC.get('dates', {}).get(x['slug'])
    if fx: x['d'] = [r for r in x['d'] if r[0] not in fx['drop']]
    if x['slug'] in _RC['no_free']: x['free'] = False; x['cost'] = 'No price listed by the host'; x['signup'] = 'Details on the host&rsquo;s page'
    return x

_NOPRICE = _re.compile(r'^(not stated( on the (page|city listing))?|price not listed|no price listed on the organi[sz]er.?s? (page|site)|see the host page for prices|ticketed|check with .*|check the host.{1,12}s page|tickets required|general admission)\.?$', _re.I)
_DUP = set()
A = []
_IN = [json.load(open(os.path.join(H, f))) for f in ('events_import.json', 'events_extra.json') if os.path.exists(os.path.join(H, f))]
for _cp, _xs in [kv for d in _IN for kv in d.items()]:
    if _cp not in GK: continue
    for _x in filter(None, map(recheck, [x for x in _xs if x['slug'] not in _DUP])):
        A.append(dict(g=GK[_cp], slug=_x['slug'], n=_x['n'], town=_x['town'], tag=_x['tag'], ty=_x['ty'], venue=_x['venue'], street=_x['street'],
                      loc=_x['loc'], zip=_x['zip'], geo=_x['geo'], d=_x['d'], when=_x['when'], cost=_x['cost'], free=_x['free'], ages=_x['ages'],
                      body=_x['body'], tip=_x['tip'], host=tuple(_x['host']), signup=_x['signup'], checked=_x['checked'], imported=True,
                      new=False, src=_x['host'][1], lat=None, lng=None))
for _e in A:
    if _NOPRICE.match(_e['cost'].strip()) or _re.match(r'^No price listed on the organi[sz]er(&rsquo;|.)s (page|site)\.?$', _e['cost'].strip()) or _re.match(r'^Check the host(&rsquo;|.)s page\.?$', _e['cost'].strip()): _e['cost'] = 'No price listed by the host'
    if _e['town'].isupper(): _e['town'] = _e['town'].title(); _e['loc'] = _e['town']

# Dec 10 2026: bodies the event pages cut at the first sentence are written again from the hosts' pages (read Dec 10 2026).
# The Lewis Family show now links the family's own site (the event page linked a Go Providence roundup), with its nightly hours.
_BODY = {
 'lewis-family-christmas-light-show-warwick-ri': [
   'The Lewis family has lit their house at 12 Shenandoah Road in Warwick since 1996: 192 channels of computer-controlled lights synchronized to music you tune in on 106.9 FM from your car.',
   'The 2026 season runs November 27 to December 31. There are no tickets and no cost; families drive up, stay in the car and watch, and the show raises money for The Autism Project.'],
 'warwick-symphony-orchestra-diamond-jubilee-60th-anniversary-north-kingstown-ri': [
   'The Warwick Symphony Orchestra marks its 60th anniversary with a Diamond Jubilee holiday concert on Sunday, December 13, 2026, at 3 pm at St. Bernard Church in North Kingstown.',
   'The program includes Mother Ginger from The Nutcracker and A Basque Carol. Pre-sale tickets are $20, or $15 for seniors and students, and children under 12 are free.'],
 'christmas-pops-westerly-ri': [
   'The Chorus of Westerly sings its Christmas Pops, holiday favorites old and new, on Sunday, December 20, 2026, at 5:30 pm at the George Kent Performance Hall, 119 High Street.',
   'It is one of the chorus&rsquo;s long-running holiday traditions; tickets are sold on the chorus&rsquo;s page.'],
 'once-upon-a-story-hour-east-providence-ri': [
   'Once Upon a Story Hour visits the East Providence Public Library&rsquo;s Riverside branch on Wednesday, December 30, 2026, from 1 to 2 pm, with winter tales, a little sign language and a craft.',
   'It is for ages 3 and up, in the Riverside Program Room, and makes a quiet outing for the week after Christmas.'],
 'holiday-cards-and-ornaments-drop-in-lincoln-ri': [
   'Kids can come in with their caretakers any time from 10 am to 7 pm on Wednesday, December 23, 2026, to make holiday cards and ornaments at the Lincoln Public Library.',
   'The table runs while supplies last, so earlier in the day is safest, and no registration is needed.'],
 'the-snowy-day-painting-oaklawn-cranston-ri': [
   'Kids listen to a reading of The Snowy Day by Ezra Jack Keats at the Cranston library&rsquo;s Oaklawn branch, then paint their own snowy day picture on a canvas to take home.',
   'It runs Wednesday, December 16, 2026, from 4 to 4:45 pm for kindergarten through grade 5. Space is limited and registration is required; the branch closes at 5 pm.'],
}
_WHEN = {'christmas-pops-westerly-ri': 'Sunday, December 20, 2026, 5:30 pm',
         'lewis-family-christmas-light-show-warwick-ri': 'Nightly to December 31, 2026: Sunday 5 to 8:55 pm, Monday to Thursday 5:30 to 8:55 pm, Friday 5:30 to 9:25 pm, Saturday 5 to 9:25 pm'}
_TIP = {'once-upon-a-story-hour-east-providence-ri': 'It is an hour long, so it fits well after lunch on a slow day of the school break.'}
_HOST = {'lewis-family-christmas-light-show-warwick-ri': ('The Lewis Family', 'https://lewischristmas.com/')}
_COST = {'lewis-family-christmas-light-show-warwick-ri': 'Free'}
def _days(a, b, fn):
    import datetime as _d
    x, y, out = _d.date.fromisoformat(a), _d.date.fromisoformat(b), []
    while x <= y:
        r = fn(x)
        if r: out.append([x.isoformat(), r[0], r[1], ''])
        x += _d.timedelta(days=1)
    return out
_LH = {6: ('17:00', '20:55'), 0: ('17:30', '20:55'), 1: ('17:30', '20:55'), 2: ('17:30', '20:55'), 3: ('17:30', '20:55'), 4: ('17:30', '21:25'), 5: ('17:00', '21:25')}
_D = {'lewis-family-christmas-light-show-warwick-ri': _days('2026-12-10', '2026-12-31', lambda x: _LH[x.weekday()]),
      'christmas-pops-westerly-ri': [['2026-12-20', '17:30', '', '']]}
_AGES = {}
for _e in A:
    s = _e['slug']
    if s in _BODY: _e['body'] = _BODY[s]
    if s in _WHEN: _e['when'] = _WHEN[s]
    if s in _TIP: _e['tip'] = _TIP[s]
    if s in _D: _e['d'] = _D[s]
    if s in _AGES: _e['ages'] = _AGES[s]
    if s in _COST: _e['cost'] = _COST[s]
    if s in _HOST: _e['host'] = _HOST[s]; _e['src'] = _HOST[s][1]
# no_free library programs: their bodies must not call them free
_FREE_SENT = __import__('re').compile(r'(?:The (?:program|movie night) is free(?:,? and [^.]*)?\.|It is a handy, free stop)')
for _e in A:
    if _e['slug'] in _RC['no_free']:
        _e['body'] = [_FREE_SENT.sub('It is a handy stop', b) for b in _e['body']]

# Dec 9 2026: FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

from ev_new import NEW as _NEW
A += [dict(e) for e in _NEW]

def pick(g):
    return [e for e in A if e['g'] == g]
E = A   # dryrun_sql.py seeds every card
