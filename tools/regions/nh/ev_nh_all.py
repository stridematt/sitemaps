"""New Hampshire: every card on the New Hampshire state guide (Dec 10 2026, state autopilot, one pass; docs/new-hampshire-regions.md).
Built from the event pages by tools/regions/ev_import_state.py (events_import.json) and the Dec 9 recheck of each host's
page (recheck.json): dropped events are left off, carried ones keep the day their event page was checked, the rest are
dated today. See docs/state-autopilot.md section 3b. reg_nh.py picks the cards with pick('nh'). Free only where the host says free."""
import os, json, re as _re
H = os.path.dirname(os.path.abspath(__file__))
ST = 'NH'
GK = {'/new-hampshire-events/best-christmas-activities': 'nh'}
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

# Dec 10 2026: the event pages cut the first sentence of several bodies; these are written again from the hosts' pages
# (read Dec 10 2026), and the dates follow the host where it differs (recheck.json "dates").
_BODY = {
 'cocoa-and-cookies-with-santa-north-conway-nh': [
   'Cranmore runs guests up the Skimobile Express chairlift from 4:30 pm to the Meister Hut at the summit, where Santa and Mrs. Claus pull up on a snowcat.',
   'Up top there is a cookie decorating station, hot cocoa and a holiday story from Santa. Festive outfits and ugly sweaters are welcome; tickets are sold through Cranmore&rsquo;s page.'],
 'inn-to-inn-cookie-tour-jackson-nh': [
   'Country inns across the Mount Washington Valley, from Jackson to Madison, open their doors for a weekend of holiday cookies on Saturday and Sunday, December 12 and 13, 2026, from 11 am to 3 pm.',
   'Ticket holders drive themselves from inn to inn, sample homemade cookies, collect the recipes and see each inn dressed for the holidays. Tickets are $35 a person, or part of a two-night package at a participating inn.'],
 'jingle-bell-chocolate-tour-jackson-nh': [
   'Horse-drawn sleighs carry families along Main Street in Jackson Village, stopping at the inns, where everyone collects chocolates without climbing out. Every ticket comes with a jingle bell and a bag for the chocolates.',
   'The tour runs Saturdays and Sundays through December 20, 2026, with sleighs leaving every 45 minutes from 11:30 am to the last tour at 3:15 pm. Tickets are $45 a person and not refundable; check in at the Snowflake Inn, 95 Main Street. Icy roads or snow plowing can cancel rides, which are then rescheduled.'],
 'family-polar-express-party-manchester-nh': [
   'The Manchester City Library throws a Polar Express party for the whole family on Saturday, December 12, 2026, from 10 to 11 am, with the story, holiday crafts and snacks.',
   'Aroma Joe&rsquo;s brings hot chocolate for everyone. Registration is required through the library&rsquo;s calendar, and seats are limited.'],
 'gift-of-lights-loudon-nh': [
   'Gift of Lights is a 2.5-mile drive-through light show on the grounds of New Hampshire Motor Speedway in Loudon, back for its 16th season with 39 nights from Thanksgiving to January 3, 2027.',
   'Gates open at 4:30 pm, until 9 pm Sunday to Thursday and 10 pm on Fridays, Saturdays and December 20 to 24 and 27; on Sunday, December 13 it opens at 6:30 pm after the Yule run. Enter at the speedway&rsquo;s South Entrance, 905 Route 106 North. Admission is by the car, and the show raises money for the local community.'],
 'labelle-lights-walk-through-light-show-derry-nh': [
   'LaBelle Winery in Derry turns a half-mile path into a walk-through light show from November 18, 2026 to January 10, 2027, Tuesday through Sunday from 4:30 to 9:30 pm. It is closed Mondays, Christmas Eve and Christmas Day.',
   'Tickets are timed by arrival hour; Twinkle Tuesday tickets are half price, and children 3 and under are free. Santa is there from 4:30 to 7:30 pm on December 16 and 23 for free photos you take yourself near the Snack Shack.'],
 'breakfast-with-santa-at-dave-and-busters-manchester-nh': [
   'Dave &amp; Buster&rsquo;s on South Willow Street hosts a breakfast banquet with Santa on Sunday, December 13, 2026, from 9 am, before the arcade opens to the public. Kids can write letters to Santa and decorate holiday crafts.',
   'Everyone 2 and up needs a ticket bought ahead, from $15 on the ticket listing. The Holly Jolly Breakfast covers the banquet and drinks; Santa&rsquo;s Ultimate Workshop adds a $10 game card with three hours of play and a personal Santa photo. Tickets are not refundable.'],
 'noon-years-eve-party-at-nashua-public-library-nh': [
   'The Nashua Public Library counts down to noon on Thursday, December 31, 2026, from 11:30 am to 12:30 pm in the Children&rsquo;s Room, for families with children of every age, babies and preschoolers included.',
   'Children make crafts, dance and have fizzy drinks and snacks before the countdown, an early way to ring in 2027 without staying up late.'],
 'meet-the-author-illustrator-matt-tavares-portsmouth-nh': [
   'Author and illustrator Matt Tavares visits the Portsmouth Public Library on Saturday, December 12, 2026, from 2 to 3:30 pm in the Levenson Room, with a story time and a book signing.',
   'He is marking a new edition of Dasher and its animated special, and will share how the film was made. The library presents the visit with G. Willikers Books and Toys, where his books can be ordered ahead; registration is required on the library&rsquo;s calendar.'],
}
_WHEN = {'cocoa-and-cookies-with-santa-north-conway-nh': 'Saturday, December 19, 2026, 4:30 to 6:30 pm',
         'family-polar-express-party-manchester-nh': 'Saturday, December 12, 2026, 10 to 11 am',
         'jingle-bell-chocolate-tour-jackson-nh': 'Saturdays and Sundays to December 20, 2026; sleighs every 45 minutes from 11:30 am to 3:15 pm',
         'gift-of-lights-loudon-nh': 'Nightly to January 3, 2027, from 4:30 pm; 9 pm close Sunday to Thursday, 10 pm Fridays and Saturdays',
         'labelle-lights-walk-through-light-show-derry-nh': 'Tuesday to Sunday to January 10, 2027, 4:30 to 9:30 pm; closed Mondays, December 24 and 25'}
_TIP = {'gift-of-lights-loudon-nh': 'Weeknights before December 20 close at 9 pm, so we would go right at 4:30 for the shortest line at the gate.',
        'family-polar-express-party-manchester-nh': 'Register on the library&rsquo;s calendar before you go; seats are limited.',
        'jingle-bell-chocolate-tour-jackson-nh': 'The sleighs are open to the weather and the only restroom is a portable toilet by the Snowflake Inn, so we would dress the kids in snow gear and stop for the bathroom first. The chocolates may have touched nuts.'}
_AGES = {'family-polar-express-party-manchester-nh': 'Families', 'slime-club-grinch-slime-manchester-nh': 'Grades 1 to 6'}
# LaBelle Lights runs Tuesday to Sunday (closed Mondays, Christmas Eve and Christmas Day); the Jingle Bell sleighs run on weekends only
def _days(a, b, fn):
    import datetime as _d
    x, y, out = _d.date.fromisoformat(a), _d.date.fromisoformat(b), []
    while x <= y:
        r = fn(x)
        if r: out.append([x.isoformat(), r[0], r[1], ''])
        x += _d.timedelta(days=1)
    return out
_D = {'labelle-lights-walk-through-light-show-derry-nh': _days('2026-12-10', '2027-01-10', lambda x: None if x.weekday() == 0 or x.isoformat()[5:] in ('12-24', '12-25') else ('16:30', '21:30')),
      'jingle-bell-chocolate-tour-jackson-nh': _days('2026-12-12', '2026-12-20', lambda x: ('11:30', '15:15') if x.weekday() >= 5 else None)}
for _e in A:
    s = _e['slug']
    if s in _BODY: _e['body'] = _BODY[s]
    if s in _WHEN: _e['when'] = _WHEN[s]
    if s in _TIP: _e['tip'] = _TIP[s]
    if s in _D: _e['d'] = _D[s]
    if s in _AGES: _e['ages'] = _AGES[s]

# Dec 9 2026: FareHarbor host links carry Rally's affiliate code (Matt's standing rule)
def _fh(u):
    if 'fareharbor.com' not in u or 'rallytakesthetrain-usd' in u: return u
    return u + ('&' if '?' in u else '?') + 'asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd'
for _e in A:
    _e['host'] = (_e['host'][0], _fh(_e['host'][1])); _e['src'] = _fh(_e['src'])

def pick(g):
    return [e for e in A if e['g'] == g]
E = A   # dryrun_sql.py seeds every card
