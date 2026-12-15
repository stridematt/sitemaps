#!/usr/bin/env python3
"""Christmas trains: one dataset for every train page, count and image on the site.

Reads the 50 state guides (/blog/christmas-train-ride-<state>), whose ride cards (section.rtt-pe-ride) are the
researched source, and writes:

  tools/trains/trains.json   every ride: state, town, name, railroad, station, season, dated runs, prices, ages,
                             tickets, flags (licensed Polar Express, Santa, steam, evening, sold out), its event
                             page and railroad page on this site, coordinates; plus counts per state and in total.
  tools/trains/seed.sql      the same rows for D1 (rally-events, tables rtt_trains and rtt_train_runs).

The Worker (worker/src/trains.js) reads trains.json from GitHub every 5 minutes (bundled copy as fallback), and the
D1 tables when they exist, so every count a train page states comes from one source.

Run: python3 tools/trains/build_trains.py [--states new-york,alabama] [--no-pages]
"""
import concurrent.futures as cf
import datetime as dt
import html as H
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

SITE = 'https://www.rallytakesthetrain.com'
UA = 'rallytakesthetrain-trains/1.0 (hello@rallytakesthetrain.com)'
HERE = os.path.dirname(os.path.abspath(__file__))
SEASON = 2026
STATES = {
    'alabama': 'AL', 'alaska': 'AK', 'arizona': 'AZ', 'arkansas': 'AR', 'california': 'CA', 'colorado': 'CO',
    'connecticut': 'CT', 'delaware': 'DE', 'florida': 'FL', 'georgia': 'GA', 'hawaii': 'HI', 'idaho': 'ID',
    'illinois': 'IL', 'indiana': 'IN', 'iowa': 'IA', 'kansas': 'KS', 'kentucky': 'KY', 'louisiana': 'LA',
    'maine': 'ME', 'maryland': 'MD', 'massachusetts': 'MA', 'michigan': 'MI', 'minnesota': 'MN',
    'mississippi': 'MS', 'missouri': 'MO', 'montana': 'MT', 'nebraska': 'NE', 'nevada': 'NV',
    'new-hampshire': 'NH', 'new-jersey': 'NJ', 'new-mexico': 'NM', 'new-york': 'NY', 'north-carolina': 'NC',
    'north-dakota': 'ND', 'ohio': 'OH', 'oklahoma': 'OK', 'oregon': 'OR', 'pennsylvania': 'PA',
    'rhode-island': 'RI', 'south-carolina': 'SC', 'south-dakota': 'SD', 'tennessee': 'TN', 'texas': 'TX',
    'utah': 'UT', 'vermont': 'VT', 'virginia': 'VA', 'washington': 'WA', 'west-virginia': 'WV',
    'wisconsin': 'WI', 'wyoming': 'WY',
}
# Time zone per state for dated runs (the guide says "Central" etc. where it matters; this is the default).
TZ = {'AL': 'C', 'AK': 'AK', 'AZ': 'AZ', 'AR': 'C', 'CA': 'P', 'CO': 'M', 'CT': 'E', 'DE': 'E', 'FL': 'E', 'GA': 'E',
      'HI': 'HI', 'ID': 'M', 'IL': 'C', 'IN': 'E', 'IA': 'C', 'KS': 'C', 'KY': 'E', 'LA': 'C', 'ME': 'E', 'MD': 'E',
      'MA': 'E', 'MI': 'E', 'MN': 'C', 'MS': 'C', 'MO': 'C', 'MT': 'M', 'NE': 'C', 'NV': 'P', 'NH': 'E', 'NJ': 'E',
      'NM': 'M', 'NY': 'E', 'NC': 'E', 'ND': 'C', 'OH': 'E', 'OK': 'C', 'OR': 'P', 'PA': 'E', 'RI': 'E', 'SC': 'E',
      'SD': 'C', 'TN': 'C', 'TX': 'C', 'UT': 'M', 'VT': 'E', 'VA': 'E', 'WA': 'P', 'WV': 'E', 'WI': 'C', 'WY': 'M'}
OFFSET = {'E': '-05:00', 'C': '-06:00', 'M': '-07:00', 'P': '-08:00', 'AZ': '-07:00', 'AK': '-09:00', 'HI': '-10:00'}
ZONE_WORD = {'eastern': 'E', 'central': 'C', 'mountain': 'M', 'pacific': 'P'}
MONTHS = {m: i for i, m in enumerate(['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august',
                                      'september', 'october', 'november', 'december'], 1)}
MON_RE = r'(January|February|March|April|May|June|July|August|September|October|November|December|Nov|Dec|Jan)\.?'
WD = {'monday': 0, 'tuesday': 1, 'wednesday': 2, 'thursday': 3, 'friday': 4, 'saturday': 5, 'sunday': 6}


# Our own pipeline proves itself to Cloudflare with this header (GitHub secret RTT_BOT_KEY), so bot protection never challenges it.
HDR = {'User-Agent': UA, **({'x-rtt-key': os.environ['RTT_BOT_KEY']} if os.environ.get('RTT_BOT_KEY') else {})}


def get(url, tries=4):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=HDR if url.startswith(SITE) else {'User-Agent': UA}), timeout=60) as r:
                return r.status, r.read().decode('utf-8', 'replace')
        except urllib.error.HTTPError as e:
            if e.code in (404, 410):
                return e.code, ''
            time.sleep(2 + 3 * i)
        except Exception:
            time.sleep(2 + 3 * i)
    return 0, ''


def text(s):
    s = re.sub(r'<span class="rtt-sr">.*?</span>', '', s or '', flags=re.S)
    return re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', ' ', s))).strip().replace(' ,', ',').replace(' .', '.')


def slug(s):
    return re.sub(r'[^a-z0-9]+', '-', H.unescape(s).lower().replace('&', ' and ').replace("'", '').replace('’', '')).strip('-')


def mon(m):
    m = m.lower().rstrip('.')
    return {'nov': 11, 'dec': 12, 'jan': 1}.get(m, MONTHS.get(m))


def ymd(y, m, d):
    try:
        return dt.date(y, m, d)
    except ValueError:
        return None


def season_year(m):
    return SEASON + 1 if m in (1, 2) else SEASON


def parse_times(s):
    """Departure times in the season text -> ['17:00', ...]. A time without am/pm takes the next one in its clause."""
    out = []
    # a range keeps its start, and a start with no am/pm takes the range end's ("4:00 to 9:00 pm" is 4 pm, not 4 am)
    s = re.sub(r'(\d{1,2}(?::\d\d)?)\s*(a\.?m\.?|p\.?m\.?)?\s*(?:to|-|until)\s*\d{1,2}(?::\d\d)?\s*(a\.?m\.?|p\.?m\.?)',
               lambda m: m.group(1) + ' ' + (m.group(2) or m.group(3)), s, flags=re.I)
    for clause in re.split(r';|\.\s', s):
        toks = list(re.finditer(r'\b(noon|\d{1,2}:\d\d|\d{1,2}(?=\s*(?:a\.?m\.?|p\.?m\.?)))\s*(a\.?m\.?|p\.?m\.?)?', clause, re.I))
        mer = None
        for m in reversed(toks):
            t, mm = m.group(1), m.group(2)
            if mm:
                mer = mm.lower()[0]
            if t.lower() == 'noon':
                out.append('12:00')
                continue
            hh, mi = (t.split(':') + ['00'])[:2]
            hh = int(hh)
            if hh > 12 or hh == 0:
                continue
            md = mer
            if md is None:
                md = 'p' if hh < 9 else 'a'
            if md == 'p' and hh != 12:
                hh += 12
            if md == 'a' and hh == 12:
                hh = 0
            out.append(f'{hh:02d}:{mi}')
    return sorted(set(out))


def month_each_day(s):
    """Repeat the month before bare days that continue a list, so "November 21 and 22, 27 to 29" and
    "December 5 and 6, 12 and 13, and 18 to 20" read every day and range (the date regexes need a month on each)."""
    cur, out, i = None, [], 0
    for m in re.finditer(r'(' + MON_RE + r')\s+(?=\d)|((?:,|\band\b|&)\s*(?:and\s+)?)(\d{1,2})(?![\d:])(?!\s*(?:a\.?m|p\.?m|%|hours?|minutes?|mins?|years?|\$))|([;.]\s)', s, re.I):
        if m.group(1):
            cur = m.group(1)
        elif m.group(5):
            cur = None if m.group(5).startswith('.') else cur
        elif cur and 1 <= int(m.group(4)) <= 31:
            out.append(s[i:m.start(4)] + cur + ' ')
            i = m.start(4)
    out.append(s[i:])
    return ''.join(out)


def parse_dates(s):
    """Season text -> (sorted list of dates, weekday filter or None, ok flag)."""
    s = s.replace('–', ' to ').replace('—', ' to ').replace('&ndash;', ' to ')
    s = month_each_day(s)
    days = set()
    listed = set()
    ranged = False
    wd = set()
    lead = re.split(MON_RE, s, maxsplit=1)[0].lower()
    for w, i in WD.items():
        if w in lead or (w + 's') in lead:
            wd.add(i)
    if 'weekend' in lead:
        wd |= {5, 6}
    # ranges: "November 13 to December 20, 2026" / "November 21 to 23" / "Nov 28 - Dec 23"
    for m in re.finditer(MON_RE + r'\s+(\d{1,2})(?!\d)(?:st|nd|rd|th)?\s*(?:,\s*\d{4})?\s*(?:to|through|-|until)\s*' + r'(?:' + MON_RE + r'\s+)?(\d{1,2})(?!\d)', s):
        m1, d1, m2, d2 = mon(m.group(1)), int(m.group(2)), mon(m.group(3)) if m.group(3) else mon(m.group(1)), int(m.group(4))
        a, b = ymd(season_year(m1), m1, d1), ymd(season_year(m2), m2, d2)
        if a and b and a <= b and (b - a).days < 120:
            x = a
            while x <= b:
                if not wd or x.weekday() in wd or re.search(r'nightly|daily', s[m.start() - 12:m.start()], re.I):
                    days.add(x)
                x += dt.timedelta(days=1)
            ranged = True
    # lists: "December 5, 12 and 19" / "Dec 5 and 6" / "November 28"
    for m in re.finditer(MON_RE + r'\s+((?:\d{1,2}(?!\d)(?:st|nd|rd|th)?(?:\s*,\s*(?!\d{4})|\s+and\s+|\s*&\s*)?)+)', s):
        mo = mon(m.group(1))
        tail = s[m.end():m.end() + 12]
        if re.match(r'\s*(?:to|through|-|until)\b', tail):
            continue
        for d in re.findall(r'\d{1,2}', m.group(2)):
            d = int(d)
            if 1 <= d <= 31:
                x = ymd(season_year(mo), mo, d)
                if x:
                    days.add(x)
                    listed.add(x)
    ok = bool(days) and not re.search(r'not (?:yet )?posted|check schedule|see calendar|tba|to be announced|last (?:season|year)|in recent years', s, re.I)
    vague = bool(re.search(r'\b(?:late|mid|early)[- ](?:' + MON_RE + r')\s+(?:through|to|until)', s, re.I))
    # exact: every listed day is a real running day (a list of dates, a range with its weekdays, or "nightly/daily")
    exact = ok and not vague and (not ranged or bool(wd) or bool(re.search(r'\b(?:nightly|daily|every (?:day|night))\b', s, re.I))) \
        and not re.search(r'\b(?:on weekends|select|most|some|plus|except|various|then)\b', s, re.I) or (ok and not ranged and bool(listed))
    exact = bool(exact) and not vague and not re.search(r'\bthen\b', s, re.I)
    return sorted(days), sorted(wd) or None, ok, exact, vague


def price_range(s):
    nums = [float(x.replace(',', '')) for x in re.findall(r'\$\s?(\d[\d,]*(?:\.\d\d)?)', s or '')]
    nums = [n for n in nums if 0 < n < 1000]
    # a table, private car or group price is not a seat price
    group = [float(x.replace(',', '')) for x in re.findall(r'(?:table|private|car|caboose|suite|group|family of \w+|up to \w+)[^$;]{0,40}\$\s?(\d[\d,]*)', s or '', re.I)]
    group += [float(x.replace(',', '')) for x in re.findall(r'\$\s?(\d[\d,]*)[^;$]{0,30}(?:for up to|per (?:table|car|group)|private)', s or '', re.I)]
    seat = [n for n in nums if n not in group]
    nums = seat or nums
    # free only when the price says so up front ("Free", "Free admission"), not "children 2 and under free"
    free = bool(re.match(r'\s*free\b', s or '', re.I)) and not nums
    return (min(nums) if nums else (0 if free else None), max(nums) if nums else (0 if free else None), free)


def minutes(s):
    s = (s or '').lower()
    # Dec 3 2026: '80-minute round trip; boarding starts 30 minutes before' is an 80 minute ride, not 30
    hy = re.search(r'(\d+)-minute (?:round trip|ride|train ride|trip|excursion)', s)
    if hy and 'hour' not in s and not re.search(r'about \d+ min|in all|including', s):
        return int(hy.group(1))
    h = re.search(r'(\d+(?:\.\d+)?)\s*(?:to\s*(\d+(?:\.\d+)?)\s*)?hours?', s)
    m = re.search(r'(\d+)\s*(?:to\s*(\d+)\s*)?min', s)
    tot = 0
    if h:
        tot += float(h.group(1)) * 60
    if m and (not h or s.find(m.group(0)) > s.find(h.group(0))):
        tot += int(m.group(1)) if not h else int(m.group(1))
    if 'an hour' in s and not h:
        tot += 60
    return int(tot) or None


def ages(s):
    m = re.search(r'ages?\s+(\d{1,2})\s*(?:to|-|through)\s*(\d{1,2})', s or '', re.I)
    return (int(m.group(1)), int(m.group(2))) if m else None


def parse_guide(state, html, raw=None):
    abbr = STATES[state]
    rides = []
    cards = re.findall(r'<section class="rtt-pe-ride[^"]*" id="([^"]+)"[^>]*>(.*?)</section>', raw or '', re.S)
    if not cards:
        cards = re.findall(r'<section class="rtt-pe-ride[^"]*" id="([^"]+)"[^>]*>(.*?)</section>', html, re.S)
    for sid, b in cards:
        h3 = text((re.search(r'<h3[^>]*>(.*?)</h3>', b, re.S) or [None, ''])[1])
        h3 = re.sub(r'\s*Museum Verified\s*$', '', h3)
        op = re.search(r'<p class="rtt-pe-ride__op">(.*?)</p>', b, re.S)
        tag = text((re.search(r'<span class="rtt-pe-tag[^"]*">(.*?)</span>', op.group(1), re.S) or [None, ''])[1]) if op else ''
        lic = bool(op and 'rtt-pe-tag--lic' in op.group(1))
        opline = text(re.sub(r'<span class="rtt-pe-tag[^"]*">.*?</span>', '', op.group(1), flags=re.S)) if op else ''
        dl = dict((text(k), v) for k, v in re.findall(r'<dt>(.*?)</dt>\s*<dd>(.*?)</dd>', b, re.S))
        opa = re.search(r'href="(https?://[^"]+)"', dl.get('Operator', ''))
        book = re.search(r'<a class="rtt-pe-ride__book" href="([^"]+)"', b)
        town = text(h3.split(':')[0]) if ':' in h3 else (opline.split('·')[-1].strip() if '·' in opline else '')
        railroad = text(dl.get('Operator', '')) or (opline.split('·')[0].strip() if opline else '')
        season = text(dl.get('Season', ''))
        days, wd, ok, exact, vague = parse_dates(season)
        zone = TZ[abbr]
        # a zone named after a clock time ("8:00 pm Central", "4:00 pm Central Time"), not a place (Stone Mountain was read as Mountain time)
        zw = re.search(r'\b[ap]m (Eastern|Central|Mountain|Pacific)\b', season)
        if zw:
            zone = ZONE_WORD[zw.group(1).lower()]
        price = text(dl.get('Price', ''))
        lo, hi, free = price_range(price)
        tickets = text(dl.get('Tickets', ''))
        inc = text(dl.get('What\'s included', '') or dl.get('What&#39;s included', ''))
        body = text(b)
        after = b.split('</dl>', 1)[1] if '</dl>' in b else ''
        about = [text(x) for x in re.findall(r'<p(?: [^>]*)?>(.*?)</p>', after, re.S)]
        about = [x for x in about if len(x) > 40]
        rides.append({
            'about': about,
            'id': f'{abbr.lower()}-{sid.replace("ride-", "")}',
            'anchor': sid,
            'state': state, 'st': abbr,
            'guide': f'/blog/christmas-train-ride-{state}',
            'headline': h3,
            'town': town,
            'tag': tag,
            'licensed': lic,
            'railroad': railroad,
            'railroad_url': opa.group(1) if opa else None,
            'station': text(dl.get('Boards at', '')),
            'season': season,
            'times': parse_times(season),
            'dates': [d.isoformat() for d in days] if exact else [],
            'exact': exact,
            'start': days[0].isoformat() if days and not vague else None,
            'end': days[-1].isoformat() if days else None,
            'dated': ok,
            'tz': OFFSET[zone],
            'length': text(dl.get('Ride length', '')),
            'minutes': minutes(dl.get('Ride length', '')),
            'included': inc,
            'price': price, 'price_low': lo, 'price_high': hi, 'free': free,
            'tickets': tickets,
            'sold_out': bool(re.search(r'\bsold out\b', tickets, re.I)) and not re.search(r'(?:seats|tickets) (?:left|remain)|(?<!un)available|on sale', tickets, re.I),
            'few_left': bool(re.search(r'few (?:seats|tickets)|selling fast|sells out fast|limited', tickets, re.I)),
            'best_ages': text(dl.get('Best ages', '')),
            'ages': ages(dl.get('Best ages', '')),
            'book': H.unescape(book.group(1)) if book else None,
            'santa': bool(re.search(r'\bsanta\b|st\.? nicholas|father christmas', body, re.I)) and not re.search(r'no santa|without santa|santa (?:is not|isn\'t) on', body, re.I),
            'steam': bool(re.search(r'\bsteam\b', tag + ' ' + h3 + ' ' + inc + ' ' + railroad, re.I)),
            'evening': any(t >= '16:30' for t in parse_times(season)),
            'dinner': bool(re.search(r'\bdinner\b|wine|dining car|\bbrunch\b', h3 + ' ' + tag + ' ' + inc, re.I)),
            'sensory': bool(re.search(r'sensory', body, re.I)),
            'museum_verified': 'Museum Verified' in (re.search(r'<h3[^>]*>(.*?)</h3>', b, re.S) or [None, ''])[1],
            'name': None, 'event': None, 'museum': None, 'lat': None, 'lng': None, 'image': None,
        })
    # the guide's own names for each ride (ItemList), and its title and description
    for m in re.finditer(r'<script type="application/ld\+json"[^>]*>(.*?)</script>', html, re.S):
        if '"ItemList"' not in m.group(1):
            continue
        try:
            j = json.loads(m.group(1))
        except Exception:
            continue
        for n in j.get('@graph', [j]):
            if n.get('@type') != 'ItemList':
                continue
            for li in n.get('itemListElement', []):
                ref = ((li.get('item') or {}).get('@id') or '').split('#event-')[-1]
                for r in rides:
                    if r['anchor'] == 'ride-' + ref:
                        r['name'] = H.unescape(li.get('name') or '')
    for r in rides:
        if not r['name']:
            r['name'] = r['headline'].split(':', 1)[-1].strip().rstrip('.')
        # Dec 9 2026 (Conway Scenic review): an operator written as '<the train> (on the <railroad>)' made the name
        # 'Journey to the North Pole at Journey to the North Pole (on the Conway Scenic Railroad)'; the railroad is the
        # one in brackets. The page address does not change (assign_pages drops the 'at <railroad>' part either way).
        m = re.match(r'^(.+?)\s*\(on (?:the )?(.+?)\)$', r['railroad'] or '')
        if m and slug(m.group(1)) in slug(r['name']):
            old_rr, r['railroad'] = r['railroad'], m.group(2).strip()
            r['name'] = r['name'].replace(' at ' + old_rr, ' at ' + r['railroad'])
    return rides


# ---- event pages and railroad pages on this site ----------------------------------------------------------
STOP = set('the a an at of in on and to for with christmas train trains ride rides railroad railway rail road express holiday santa '
           'event events museum society historical scenic company co inc ny nj pa'.split())


def toks(s):
    return {t for t in slug(s).split('-') if t and t not in STOP and not t.isdigit() and len(t) > 1}


def site_urls():
    """Event and railroad pages on the site: the sitemap job's saved list (tools/sitemap/seed.json.gz, refreshed every
    3 hours), plus the live sitemap when it answers in time."""
    import gzip
    urls = set()
    try:
        seed = json.load(gzip.open(os.path.join(HERE, '..', 'sitemap', 'seed.json.gz')))
        urls |= {u for u, v in seed.get('checks', {}).items() if (not isinstance(v, list) or v[0] == 200)}
        urls |= set(seed.get('added') or [])
    except Exception as e:
        print('seed list unavailable:', e, file=sys.stderr)
    if '--live-sitemap' in sys.argv:
        st, idx = get(SITE + '/sitemap.xml')
        files = re.findall(r'<loc>(https://www\.rallytakesthetrain\.com/sitemap[^<]*\.xml)</loc>', idx)
        with cf.ThreadPoolExecutor(4) as ex:
            for st, x in ex.map(get, files):
                urls |= set(re.findall(r'<loc>https://www\.rallytakesthetrain\.com(/(?:christmas-events|museums)/[a-z0-9-]+)</loc>', x))
    return {u for u in urls if isinstance(u, str) and re.match(r'^/(?:christmas-events|museums)/[a-z0-9-]+$', u)}


TRAINY = re.compile(r'train|express|railroad|railway|rail-road|trolley|polar|north-pole|caboose|depot|locomotive|steam|rr-|-rr\b')


SOFT = set('the a an at of in on and to for with co inc'.split())


def words(s):
    return {t for t in slug(s).split('-') if t and t not in SOFT and not t.isdigit() and len(t) > 1}


GENERIC = set('santa train trains express christmas holiday holidays rail railroad railway rr museum north pole the special specials '
              'ride rides trolley depot station night lights light polar claus mrs visit with'.split())


def match_pages(rides, urls):
    ev = [u for u in urls if u.startswith('/christmas-events/') and TRAINY.search(u)]
    mu = [u for u in urls if u.startswith('/museums/')]
    cand = []
    for i, r in enumerate(rides):
        st = r['st'].lower()
        town = words(r['town']) - {'to'} - set(r['state'].split('-')) - {'north', 'south', 'east', 'west', 'new', 'city', 'township', 'falls', 'beach', 'park', 'springs'}
        town = town or (words(r['town']) - {'to'})
        want = words(r['name'] + ' ' + r['railroad'] + ' ' + r['headline'])
        own = words(re.sub(r'\s+at\s+' + re.escape(r['railroad']) + r'.*$', '', r['name'])) - GENERIC - town
        for u in ev:
            s = u.rsplit('/', 1)[1]
            if not s.endswith('-' + st):
                continue
            ut = words(s[:-len(st) - 1])
            if not town or not (town & ut):
                continue
            pol = 'polar' in ut
            if pol != bool(r['licensed']):
                continue
            both = (want & ut) - town
            distinct = both - GENERIC
            sc = len(distinct) + 0.5 * len(both & GENERIC)
            if (distinct & own or not own) and distinct and sc >= 2 or (r['licensed'] and pol and sc >= 1):
                cand.append((sc, i, u))
    used, taken = set(), set()
    for sc, i, u in sorted(cand, reverse=True):
        if u in used or i in taken:
            continue
        used.add(u)
        taken.add(i)
        rides[i]['event'] = u
    for i, r in enumerate(rides):
        if i not in taken:
            r['event'] = None
        town = words(r['town']) - {'to'}
        # the railroad's page on this site: same railroad words, and its state or town in the address
        rt = toks(r['railroad'])
        state_w = r['state']
        best, bs = None, 0
        for u in mu:
            s = u.rsplit('/', 1)[1]
            ut = toks(s)
            if state_w not in s and not (town & ut):
                continue
            sc = len(rt & ut)
            if sc > bs and sc >= max(1, min(2, len(rt))):
                best, bs = u, sc
        r['museum'] = best


def enrich_from_event(r):
    """Dates, place and coordinates from the event page's own Event data (the events database)."""
    if not r['event']:
        return
    st, h = get(SITE + r['event'])
    if st != 200:
        r['event'] = None
        return
    for m in re.finditer(r'<script type="application/ld\+json"[^>]*>(.*?)</script>', h, re.S):
        try:
            j = json.loads(m.group(1))
        except Exception:
            continue
        for n in (j.get('@graph') if isinstance(j, dict) and '@graph' in j else [j] if isinstance(j, dict) else j):
            if not isinstance(n, dict) or n.get('@type') not in ('Event', ['Event']):
                continue
            loc = n.get('location') or {}
            if isinstance(loc, list):
                loc = loc[0] if loc else {}
            geo = loc.get('geo') or {}
            if geo.get('latitude'):
                r['lat'], r['lng'] = float(geo['latitude']), float(geo['longitude'])
            r['ev_name'] = n.get('name')
            r['ev_start'] = (n.get('startDate') or '')[:25] or None
            r['ev_end'] = (n.get('endDate') or '')[:25] or None
            addr = loc.get('address') or {}
            if isinstance(addr, dict):
                r['address'] = {k: addr.get(k) for k in ('streetAddress', 'addressLocality', 'addressRegion', 'postalCode', 'addressCountry') if addr.get(k)}
            if not r['station'] and loc.get('name'):
                r['station'] = loc['name']
            img = n.get('image')
            if isinstance(img, list) and img:
                img = img[-1]
            if isinstance(img, dict):
                img = img.get('url')
            r['image'] = img if isinstance(img, str) else None
            return


GAZ_URLS = {'/tmp/rtt_gaz_places.txt': 'https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2024_Gazetteer/2024_Gaz_place_national.zip',
            '/tmp/rtt_gaz_cousubs.txt': 'https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2024_Gazetteer/2024_Gaz_cousubs_national.zip',
            '/tmp/rtt_gaz_zcta.txt': 'https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2024_Gazetteer/2024_Gaz_zcta_national.zip'}
SUFFIX = re.compile(r'\s+(?:city and borough|consolidated government \(balance\)|metropolitan government \(balance\)|'
                    r'unified government \(balance\)|urban county|city|town|village|borough|CDP|municipality|township|plantation)$', re.I)


def gazetteer():
    """US Census place and town centroids: (state, town) -> (lat, lng). Cached in /tmp between runs."""
    import io
    import zipfile
    out = {}
    for cache, url in GAZ_URLS.items():
        if not os.path.exists(cache):
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=120) as r:
                z = zipfile.ZipFile(io.BytesIO(r.read()))
                open(cache, 'wb').write(z.read(z.namelist()[0]))
        rows = open(cache, encoding='utf-8', errors='replace').read().splitlines()
        head = [h.strip() for h in rows[0].split('\t')]
        if 'GEOID' in head and 'NAME' not in head:  # ZIP code centroids
            for line in rows[1:]:
                f = line.split('\t')
                out[('ZIP', f[0].strip())] = (round(float(f[-2]), 5), round(float(f[-1].strip()), 5))
            continue
        ni, la = head.index('NAME'), [i for i, h in enumerate(head) if h.strip() == 'INTPTLAT'][0]
        for line in rows[1:]:
            f = line.split('\t')
            if len(f) <= la + 1:
                continue
            full = f[ni].strip()
            name = re.sub(r'-davidson$|-jefferson$', '', slug(SUFFIX.sub('', re.sub(r'\s*\((?:balance)\)', '', full)))).replace('saint-', 'st-')
            ll = (round(float(f[la]), 5), round(float(f[la + 1].strip()), 5))
            for k in {name, slug(full).replace('saint-', 'st-')}:
                key = (f[0], k)
                if key not in out:
                    out[key] = ll
    return out


def museum_address(r):
    """Street address of the railroad from its page's map link (/museums/<railroad>)."""
    if not r['museum']:
        return
    st, h = get(SITE + r['museum'])
    q = pick_map_query(re.findall(r'maps/search/\?api=1&(?:amp;)?query=([^"&]+)', h), r['st'])
    if not q:
        return
    parts = [p.strip() for p in q.split(',')]
    z = re.search(r'\b([A-Z]{2})\s+(\d{5})\b', q)
    if z and z.group(1) != r['st'] and not r.get('museum_fixed'):
        # a railroad page in another state is the wrong railroad (Carson City's V&T once matched Virginia City, MT).
        # Dec 9 2026: not when the page was checked by hand (museum_fix.json): the A&M's Monett Holiday Express runs in
        # Missouri and its railroad's page is in Arkansas
        r['museum'] = None
        return
    if len(parts) >= 3 and z:
        r['museum_address'] = split_map_query(parts, z)


def pick_map_query(found, st):
    """Dec 9 2026: the rebuilt railroad pages carry several map links (nearby places, a bare street for directions)
    before the railroad's own 'Name, Street, Town, ST 12345' link, so the first link on the page is not the address.
    Prefer a link in the ride's state with a name before the street, then any link in the state, then the first."""
    qs = [urllib.parse.unquote(m).replace('+', ' ') for m in found]
    if not qs:
        return None

    def zst(q):
        z = re.search(r'\b([A-Z]{2})\s+(\d{5})\b', q)
        return z and z.group(1)
    home = [q for q in qs if zst(q) == st and len(q.split(',')) >= 3]
    named = [q for q in home if not re.match(r'\s*[NSEW]?\d', q)]
    return (named or home or qs)[0]


def split_map_query(parts, z):
    """'Name, Street, Town, ST 12345' from a map link. Dec 8 2026: a railroad name with a comma in it ('Wanamaker,
    Kempton & Southern Railroad, 42 Community Center Dr, Kempton, PA 19529') kept only 'Wanamaker' as the name and
    put the rest of the name in the street, so the street is always the part before the town."""
    if len(parts) == 3 and re.match(r'[NSEW]?\d', parts[0]):  # Dec 9 2026: 'Street, Town, ST 12345' has no name
        return {'name': None, 'streetAddress': parts[0], 'addressLocality': parts[1], 'addressRegion': z.group(1),
                'postalCode': z.group(2), 'addressCountry': 'US'}
    return {'name': ', '.join(parts[:-3]) if len(parts) > 3 else parts[0],
            'streetAddress': parts[-3] if len(parts) > 3 else None,
            'addressLocality': parts[-2], 'addressRegion': z.group(1), 'postalCode': z.group(2), 'addressCountry': 'US'}


# Dec 4 2026 (Matt): never post an organizer's phone number or email. The guide cards carried 23 of them; the sentence
# keeps its meaning ("book online or by phone") without the number. The Worker has the same rules (trScrub).
PH = r'(?:1-)?\(?\b\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}\b'
EM = r'[\w.+-]+@[\w-]+\.[a-z]{2,}'
SCRUB = [(r'\s*\((?:call )?' + PH + r'[^)]*\)', ''), (r'[^.;]*\b(?:line|number) is ' + PH + r'\.\s*', ''),
         (r'\b([Cc])all(ing)? ' + PH, r'\1all\2 the railroad'), (r',? at ' + PH, ''), (r'[:,] ' + PH, ''),
         (PH, "the railroad's phone line"), (EM, 'the railroad')]


def scrub(v):
    if isinstance(v, list):
        return [scrub(x) for x in v]
    if not isinstance(v, str):
        return v
    for a, b in SCRUB:
        v = re.sub(a, b, v)
    return re.sub(r'  +', ' ', v).strip()


def geocode_missing(rides):
    """Coordinates: the event page's own (events database) first, else the town's Census centroid."""
    try:
        gz = gazetteer()
    except Exception as e:
        print('gazetteer unavailable:', e, file=sys.stderr)
        gz = {}
    for r in rides:
        if r['lat']:
            r['geo_src'] = 'event'
            continue
        # the ride's own boarding town first; the railroad's office town only as a last resort (one railroad can run
        # rides from several stations: the Adirondack Railroad's office is in Utica, its Santa trains leave Thendara)
        towns = [r['town']] + re.split(r'\s+(?:to|and|&)\s+|/|,', r['town'] or '')
        st_town = re.split(r',', r['station'] or '')[-1].strip() if r['station'] else ''
        if st_town:
            towns.append(st_town)
        if r.get('museum_address'):
            towns.append(r['museum_address'].get('addressLocality') or '')
        for t in towns:
            base = slug(re.sub(r'\(.*?\)', '', t or '')).replace('saint-', 'st-')
            hit = next((gz[(r['st'], b)] for b in (base, re.sub(r'-(?:city|township|town)$', '', base), base + '-city')
                        if b and (r['st'], b) in gz), None)
            if hit:
                r['lat'], r['lng'], r['geo_src'] = hit[0], hit[1], 'town'
                break
        zp = (r.get('museum_address') or r.get('address') or {}).get('postalCode')
        if not r['lat'] and zp and ('ZIP', zp[:5]) in gz:
            r['lat'], r['lng'], r['geo_src'] = gz[('ZIP', zp[:5])][0], gz[('ZIP', zp[:5])][1], 'zip'


def assign_pages(rides):
    """Each ride's page is one the Worker builds at /christmas-train-rides/<state>/<ride>-<town>. Addresses are stable:
    the same ride keeps the same address. Since Dec 2 2026 (Matt) a ride with an event page gets its train page too, and
    the event page 301s to it (the Worker builds that redirect from r['event'] -> r['page'])."""
    used = set()
    for r in rides:
        nm = re.sub(r'\u2122|\(.*?\)', '', r['name'])
        if r['railroad'] and ' at ' in nm:
            rr = re.sub(r'\s*\(.*?\)', '', r['railroad'])
            nm = re.sub(r'\s+at\s+(?:the\s+)?' + re.escape(rr) + r'.*$', '', nm, flags=re.I)
        if ' at ' in nm and len(nm) > 40:
            nm = nm.rsplit(' at ', 1)[0]
        base = slug(nm)
        town = r.get('guide_town') or r['town']
        t = slug(re.sub(r'\(.*?\)', '', town.split(' to ')[0])) if town else ''
        if t and t not in base:
            base = f'{base}-{t}'
        base = re.sub(r'^the-', '', base)[:70].strip('-')
        p = f"/christmas-train-rides/{r['state']}/{base}"
        if p in used:
            p = f"{p}-{slug(r['railroad'])[:24]}".strip('-')
        used.add(p)
        r['page'] = p


def miles(a, b):
    import math
    r = math.pi / 180
    dl, dg = (b[0] - a[0]) * r, (b[1] - a[1]) * r
    x = math.sin(dl / 2) ** 2 + math.cos(a[0] * r) * math.cos(b[0] * r) * math.sin(dg / 2) ** 2
    return 2 * 3958.8 * math.asin(math.sqrt(x))


# Dec 3 2026 (Matt): internal links from each state guide and ride card to the site's own Christmas pages: the state's
# Christmas events guide and its biggest city guides near the trains, the state's train museum guide and the
# railroads' museum pages, and Christmas Live. Counts come from the counts job (tools/truth/live.json).
def state_links(rides, near, states):
    try:
        live = json.load(open(os.path.join(HERE, '..', 'truth', 'live.json')))
    except Exception as e:
        print('counts unavailable:', e, file=sys.stderr)
        return {}
    try:
        urls = site_urls()
    except Exception:
        urls = set()
    cities, sts = live.get('cities', {}), live.get('states', {})
    # every ride's closest city guides (the inverse of city_near), within 25 miles
    by_ride = {}
    for path, lst in near.items():
        for rid, d in lst:
            if d <= 25 and path in cities:
                by_ride.setdefault(rid, []).append((d, -cities[path][0], path))
    for r in rides:
        rid = r.get('dup_of') or r['id']
        best = sorted(by_ride.get(rid, []))[:1]
        if best:
            d, n, path = best[0]
            r['near_city'] = [path, cities[path][2], -n, d]
        else:
            r.pop('near_city', None)
    out = {}
    for s in states:
        g = f'/christmas-events/{s}'
        c = sts.get(g)
        mine = [r for r in rides if r['state'] == s]
        ids = {r.get('dup_of') or r['id'] for r in mine}
        # city guides in the state, those near a train first, then by events
        pool = {}
        for path, lst in near.items():
            v = cities.get(path)
            if not v or v[4] != g or not v[0]:
                continue
            dmin = min((d for rid, d in lst if rid in ids), default=999)
            pool[path] = (0 if dmin <= 25 else 1, -v[0], v[2], v[0])
        for path, v in cities.items():
            if isinstance(v, list) and len(v) > 4 and v[4] == g and v[0] and path not in pool:
                pool[path] = (2, -v[0], v[2], v[0])
        top = sorted(pool.items(), key=lambda kv: kv[1][:2])[:12]
        mus = []
        for r in mine:
            m = r.get('museum')
            if m and m not in [x[0] for x in mus]:
                mus.append([m, re.sub(r'\s*\(.*?\)', '', r['railroad'] or '').strip() or r['town']])
        mg = f'/museums/train-museums-{s}'
        out[s] = {
            'events': [g, c['events'], c['free'], c['cities_with_events']] if c else None,
            'cities': [[path, v[2], v[3]] for path, v in top],
            'museum_guide': mg if mg in urls else None,
            'museums': mus[:10],
            'museum_count': sum(1 for u in urls if u.startswith('/museums/') and u.endswith('-' + s) and not u.startswith('/museums/train-museums-')),
        }
    return out


def city_near(rides):
    """The three closest Christmas trains (within 120 miles) to every U.S. city guide the counts job knows
    (tools/truth/live.json), from Census coordinates: the "Christmas trains near <city>" block on each city page."""
    try:
        live = json.load(open(os.path.join(HERE, '..', 'truth', 'live.json')))
        gz = gazetteer()
    except Exception as e:
        print('city list unavailable:', e, file=sys.stderr)
        return {}
    ab = {v.lower(): v for v in STATES.values()}
    pts = [(r['id'], (r['lat'], r['lng'])) for r in rides if r['lat'] is not None and not r.get('dup_of')]
    out = {}
    for path in live.get('pages', {}):
        m = re.match(r'^/christmas-events/([a-z0-9-]+)-([a-z]{2})$', path)
        if not m or m.group(2) not in ab:
            continue
        st, name = ab[m.group(2)], m.group(1).replace('saint-', 'st-')
        ll = next((gz[(st, b)] for b in (name, re.sub(r'-(?:city|township|town)$', '', name), name + '-city') if (st, b) in gz), None)
        if not ll:
            continue
        lic = {r['id'] for r in rides if r['licensed']}
        near = sorted((round(miles(ll, p)), 0 if i in lic else 1, i) for i, p in pts)
        near = [(d, i) for d, _, i in near]
        near = [[i, d] for d, i in near if d <= 120][:3]
        if near:
            out[path] = near
    return out


def us_city_pages():
    """Every U.S. city guide the counts job knows (tools/truth/live.json): the Worker links a city only if it is here."""
    try:
        live = json.load(open(os.path.join(HERE, '..', 'truth', 'live.json')))
    except Exception:
        return []
    ab = {v.lower() for v in STATES.values()}
    return sorted(p.rsplit('/', 1)[1] for p in live.get('pages', {}) if re.match(r'^/christmas-events/[a-z0-9-]+-([a-z]{2})$', p) and p[-2:] in ab)


def sql_str(v):
    if v is None:
        return 'NULL'
    if isinstance(v, bool):
        return '1' if v else '0'
    if isinstance(v, (int, float)):
        return repr(v)
    return "'" + str(v).replace("'", "''") + "'"


def write_sql(rides):
    cols = ['train_id', 'season', 'state', 'state_slug', 'guide_path', 'anchor', 'name', 'headline', 'town', 'railroad',
            'railroad_url', 'museum_path', 'page_path', 'event_slug', 'station', 'lat', 'lng', 'licensed', 'santa', 'steam', 'evening',
            'dinner', 'sensory', 'free', 'price_low', 'price_high', 'minutes', 'age_min', 'age_max', 'start_date',
            'end_date', 'dated', 'sold_out', 'few_left', 'ticket_url', 'season_text', 'price_text', 'tickets_text',
            'tz', 'status', 'dup_of']
    lines = ['-- Generated by tools/trains/build_trains.py. Run: npx wrangler d1 execute rally-events --remote --file tools/trains/seed.sql',
             f'DELETE FROM rtt_train_runs WHERE season={SEASON};', f'DELETE FROM rtt_trains WHERE season={SEASON};']
    for r in rides:
        v = [r['id'], SEASON, r['st'], r['state'], r['guide'], r['anchor'], r['name'], r['headline'], r['town'], r['railroad'],
             r['railroad_url'], r['museum'], r['page'], (r['event'] or '').replace('/christmas-events/', '') or None, r['station'], r['lat'],
             r['lng'], r['licensed'], r['santa'], r['steam'], r['evening'], r['dinner'], r['sensory'], r['free'], r['price_low'],
             r['price_high'], r['minutes'], (r['ages'] or [None, None])[0], (r['ages'] or [None, None])[1], r['start'], r['end'],
             r['dated'], r['sold_out'], r['few_left'], r['book'], r['season'], r['price'], r['tickets'], r['tz'], r.get('status') or 'live', r.get('dup_of')]
        lines.append(f"INSERT INTO rtt_trains ({','.join(cols)}) VALUES ({','.join(sql_str(x) for x in v)});")
        for d in r['dates']:
            for t in (r['times'] or [None]):
                lines.append(f"INSERT INTO rtt_train_runs (train_id, season, run_date, run_time, tz) VALUES ({sql_str(r['id'])},{SEASON},{sql_str(d)},{sql_str(t)},{sql_str(r['tz'])});")
    open(os.path.join(HERE, 'seed.sql'), 'w').write('\n'.join(lines) + '\n')


# Dec 3 2026: short, checkable notes for the state guides' comparison table, read from each ride's own story. Only
# the parts about the ride itself are read: sections and questions about other rides ("Other choices", "If it is gone")
# are skipped, and a note whose yes and no forms both match is dropped rather than guessed.
OTHER_RIDE = re.compile(r'other|instead|nearby|alternative|if (?:you miss|it is gone|every train)|want (?:a|santa)|without santa|is santa on|lights instead|evening option|daytime option|a longer|shorter, cheaper|choice|still running|still to come|for next year|giving back|around the ride', re.I)
# (key, label, a sentence must match, the same sentence must not match)
NOTE_RULES = [
    ('restroom_no', 'No restroom on the train', r'\bno (?:working )?(?:restrooms?|bathrooms?|toilets?)\b[^.]*\b(?:train|board)|(?:restrooms?|bathrooms?) on (?:the )?train (?:are|is) closed|onboard restrooms are closed', r'accessible|caboose|emergenc'),
    ('restroom_yes', 'Restroom on board', r'restrooms? (?:are |is )?(?:available )?on board|toilets are available on board|restroom in each car|there are (?:several |five )?restrooms on (?:board|the train)|restrooms on the train', r'\bno\b|\bnot\b|emergenc|table cars'),
    ('stroller_no', 'No strollers on board', r'strollers? (?:are|is) not (?:allowed|permitted)|leave (?:the |your )?strollers?|strollers stay|car seats and strollers are not allowed', None),
    ('no_refund', 'No refunds', r'non-refundable|no refunds|all sales are final|sales are final', None),
    ('santa_seat', 'Santa visits each family', r'santa (?:walks through|visits each|visits every|comes through|takes time to visit each|spends time with each|greets each|talks to every|calls each child|will be on every)|visit from santa at your seat|santa (?:on|at) (?:every|your) (?:ride|seat)', r'\bbook\b'),
    ('no_santa', 'No Santa on this train', r'santa is not on this train|santa will not be on this train|does not feature a visit from santa|santa rides only|no santa on', None),
]


def ride_notes(st):
    parts = [st.get('lede', '')]
    for sec in st.get('sections') or []:
        if not OTHER_RIDE.search(sec.get('h', '')):
            parts += sec.get('p') or []
    for q, a in st.get('qa') or []:
        if not re.search(r'another|other|instead|near|alternative', q, re.I):
            parts.append(a)
    sents = [x for p in parts for x in re.split(r'(?<=[.;])\s+', p)]
    hit = {k: any(re.search(yes, x, re.I) and not (no and re.search(no, x, re.I)) for x in sents) for k, _, yes, no in NOTE_RULES}
    for a, b in (('restroom_no', 'restroom_yes'), ('santa_seat', 'no_santa')):
        if hit[a] and hit[b]:
            hit[a] = hit[b] = False
    return [[k, label] for k, label, _, _ in NOTE_RULES if hit[k]]


def apply_stories(rides, states=None):
    """Hand-written ride stories (tools/trains/stories/<state>.json, keyed by ride id) and state weekend notes
    (tools/trains/state_notes.json, keyed by state slug). Rides without a story keep the guide card text."""
    S = {}
    import glob
    for f in sorted(glob.glob(os.path.join(HERE, 'stories', '*.json'))):
        try:
            S.update(json.load(open(f, encoding='utf-8')))
        except Exception as e:
            print(f'skipping {f}: {e}', file=sys.stderr)
    # Dec 15 2026 (Matt): Santa's pick for the check popup, one small file for every ride (tools/trains/picks.json,
    # keyed by ride id: name and why, from the railroad's own booking listing)
    try:
        PK = json.load(open(os.path.join(HERE, 'picks.json'), encoding='utf-8'))
    except Exception:
        PK = {}
    # Dec 15 2026 (Matt: "make sure they are 100% accurate and match the fareharbor page"): the address in the popup's
    # Text a friend message, read from each ride's FareHarbor meeting point (tools/trains/addresses.json)
    try:
        AD = json.load(open(os.path.join(HERE, 'addresses.json'), encoding='utf-8'))
    except Exception:
        AD = {}
    for r in rides:
        if AD.get(r['id']):
            r['cp_addr'] = AD[r['id']]
        else:
            r.pop('cp_addr', None)
        if PK.get(r['id']):
            r['cp_rec'] = PK[r['id']]
        else:
            r.pop('cp_rec', None)
        st = S.get(r['id'])
        if st:
            r['story'] = st
            r['notes'] = ride_notes(st)
            if st.get('book'):  # the operator moved its booking page; the story's link was checked on the same day
                r['book'] = st['book']
            ph = (st.get('media') or {}).get('photos') or []
            if ph:  # the ride's own hero photo, at the size that exists, is its image everywhere (Event schema, cards)
                r['image'] = 'https://www.rallytakesthetrain.com/christmas-train-rides/photos/%s-%d.jpg' % (ph[0]['file'], ph[0].get('max') or 1280)
        else:
            r.pop('story', None)
            r.pop('notes', None)
    if states is not None:
        try:
            N = json.load(open(os.path.join(HERE, 'state_notes.json'), encoding='utf-8'))
        except Exception:
            N = {}
        for k, v in states.items():
            if isinstance(v, dict):
                if N.get(k):
                    v['note'] = N[k]
                else:
                    v.pop('note', None)


def apply_status(rides):
    """Rides that are not running this season (status.json, keyed by ride id, written from the operator's own page).
    A postponed ride keeps its page, loses its departures, and keeps the announced dates as orig_start/orig_end so
    the Event schema can say EventPostponed instead of listing trains that will not run."""
    try:
        S = json.load(open(os.path.join(HERE, 'status.json'), encoding='utf-8'))
    except Exception:
        return
    for r in rides:
        s = S.get(r.get('dup_of') or r['id'])
        if s and s.get('status') in ('soldout', 'update'):
            apply_update(r, s)
            continue
        if not s or s.get('status') not in ('postponed', 'cancelled'):
            continue
        r['status'] = s['status']
        r['status_note'], r['status_source'], r['status_checked'] = s.get('note'), s.get('source'), s.get('checked')
        r['orig_start'], r['orig_end'] = r.get('orig_start') or r.get('start'), r.get('orig_end') or r.get('end')  # safe to run twice
        r.update({'dates': [], 'times': [], 'sched': {}, 'exact': False, 'dated': False, 'start': None, 'end': None,
                  'departures': 0, 'sold_out': False, 'few_left': False, 'tiers': []})
        r.pop('sold_dates', None)
        r.pop('sched_checked', None)
        if s.get('season'):
            r['season'] = s['season']
        if s.get('tickets'):
            r['tickets'] = s['tickets']


def apply_update(r, s):
    """Dec 3 2026: a ride that still runs but whose guide text is out of date (status.json "soldout" or "update",
    checked on the operator's own page). "soldout" marks every departure sold out; either kind can correct the
    dropped dates, the departure times, the ticket tiers and the tickets / season / price lines."""
    for d in s.get('drop_dates') or []:
        (r.get('sched') or {}).pop(d, None)
    if s.get('times'):
        r['sched'] = {d: list(s['times']) for d in (r.get('sched') or {d: [] for d in r.get('dates') or []})}
        r['times'] = list(s['times'])
    if r.get('sched') is not None and (s.get('drop_dates') or s.get('times')):
        r['dates'] = sorted(r['sched'])
        if r['dates']:
            r['start'], r['end'] = r['dates'][0], r['dates'][-1]
        r['departures'] = sum(max(1, len(v)) for v in r['sched'].values())
    if s.get('tiers'):
        r['tiers'] = s['tiers']
    # Dec 8 2026: 'minutes' and 'steam' too (Kempton's Santa ride is 40 minutes, not 15; the Durango & Silverton's Polar
    # Express is a steam train, though its guide card never says so)
    # Dec 9 2026: 'tz' (Chattanooga and Milton keep their own time zone, not the state's), 'tag' (a diesel ride loses
    # "Santa steam train"), 'evening' and 'museum_verified' (Cooperstown & Charlotte Valley, verified Nov 2) too
    for k in ('price', 'price_low', 'price_high', 'tickets', 'season', 'length', 'minutes', 'steam', 'tz', 'tag', 'evening',
              'museum_verified'):
        if s.get(k) is not None:
            r[k] = s[k]
    # Dec 4 2026: a ride whose state guide card has the boarding place wrong (the Carolina Christmas Train boards in
    # Star, not Aberdeen) is corrected here; the page address stays the same (assign_pages runs before this)
    if s.get('town') and s['town'] != r.get('town'):
        r.setdefault('guide_town', r.get('town'))  # assign_pages keeps building the address from the guide's town
    for k in ('town', 'station', 'headline', 'lat', 'lng', 'geo_src', 'included', 'about', 'santa'):
        if s.get(k) is not None:
            r[k] = s[k]
    if s.get('tickets') and s.get('status') == 'update':
        # Dec 4 2026: the checked ticket line replaces the guide's, so the sold-out and few-left flags follow it too (the
        # guide's "Sold out at 4:00 pm on December 13..." had marked Bellefonte's whole season sold out)
        tk = s['tickets']
        r['sold_out'] = bool(re.search(r'\bsold out\b|over for \d{4}|sales are closed', tk, re.I)) and not re.search(r'(?:seats|tickets) (?:left|remain)|(?<!un)available|on sale|seats on', tk, re.I)
        r['few_left'] = bool(s.get('few_left')) or bool(re.search(r'few (?:seats|tickets)|selling fast|sells out fast|limited|nearly sold out|almost sold out', tk, re.I))
    if s.get('status') == 'soldout':
        r['sold_out'], r['few_left'] = True, False
        r['sold_dates'] = sorted(r.get('sched') or r.get('dates') or [])
    elif s.get('few_left'):  # Dec 3 2026: still on sale, but only a few seats or trains left
        r['sold_out'], r['few_left'] = False, True
    if s.get('sold_dates') is not None and s.get('status') != 'soldout':
        r['sold_dates'] = sorted(s['sold_dates'])
    r['status_note'], r['status_source'], r['status_checked'] = s.get('note'), s.get('source'), s.get('checked')


def apply_stations(rides):
    """Boarding addresses checked on the railroads' own pages (stations.json). The railroad's office or museum
    address is often in another town (Cape Cod Central's office is in Hyannis, its Polar Express boards in Buzzards
    Bay), so the station address is kept apart and wins in the structured data."""
    try:
        S = json.load(open(os.path.join(HERE, 'stations.json')))['rides']
    except Exception:
        return
    for r in rides:
        s = S.get(r.get('dup_of') or r['id'])
        if s and s.get('address'):
            r['station_address'] = {**s['address'], 'addressRegion': r['st'], 'addressCountry': 'US'}
            if s.get('source'):
                r['station_address_src'] = s['source']


# Dec 3 2026 (Matt): a ride a state guide lists as the nearest option across the line is the same train as the one
# in its home state. The guide card stays, but the ride is counted once and its page 301s to the home-state page.
# The automatic match in main() misses these because the neighbour's card names a direction, not the town.
CROSS_STATE = {
    'id-reardan': 'wa-reardan',  # Inland Northwest Rail Museum is in Reardan, Washington
    'nd-duluth': 'mn-duluth',    # North Shore Scenic Railroad is in Duluth, Minnesota
}


def apply_cross_state(rides):
    byid = {r['id']: r for r in rides}
    for dup, home in CROSS_STATE.items():
        r, h = byid.get(dup), byid.get(home)
        if not r or not h or r.get('dup_of'):
            continue
        r['dup_of'], r['also_in'] = home, h['state']
        r['tz'] = h.get('tz') or r.get('tz')  # Dec 3 2026: a listing across the state line keeps its home ride's time zone (Reardan is Pacific)
        if r['state'] not in h.setdefault('also_listed', []):
            h['also_listed'].append(r['state'])


def apply_extra_rides(rides):
    """Christmas trains with an event page but no card in their state guide (extra_rides.json): each gets a train page
    like every other ride, and its event page 301s there. A ride already in the list (same id) is left alone."""
    try:
        X = json.load(open(os.path.join(HERE, 'extra_rides.json')))['rides']
    except Exception:
        return
    have = {r['id'] for r in rides}
    for x in X:
        if x['id'] in have:
            continue
        r = {k: v for k, v in x.items() if k not in ('sources', 'checked')}
        r.setdefault('image', None)
        r['extra_src'], r['extra_checked'] = x.get('sources'), x.get('checked')
        rides.append(r)


def apply_schedules(rides):
    """Every departure, price tier and sold-out date from the railroads' pages (schedules.json, built by schedules.py
    from the Firecrawl research). The guide's own dates stand where the research found none."""
    try:
        S = json.load(open(os.path.join(HERE, 'schedules.json')))['rides']
    except Exception:
        return
    for r in rides:
        s = S.get(r.get('dup_of') or r['id'])
        if not s:
            continue
        sched = s.get('sched') or {}
        if sched and any(sched.values()):  # days listed without times are days nothing runs
            sched = {d: v for d, v in sched.items() if v}
        if sched:
            r['sched'] = sched
            r['dates'] = sorted(sched)
            ts = sorted({t for v in sched.values() for t in v})
            r['times'] = ts if ts else r.get('times') or []
            r['exact'] = True
            r['dated'] = True
            r['start'], r['end'] = r['dates'][0], r['dates'][-1]
        if s.get('sold'):
            r['sold_dates'] = s['sold']
            if sched and set(s['sold']) >= set(sched):
                r['sold_out'] = True
        # Dec 7 2026: single departures that are full while the day still has others ({day: [times]}). A day whose
        # every listed time is full is a sold day.
        st = {d: sorted(set(v)) for d, v in (s.get('sold_times') or {}).items() if v and d in (sched or {d: 1})}
        if st:
            r['sold_times'] = st
            full = [d for d, v in st.items() if sched.get(d) and set(sched[d]) <= set(v)]
            if full:
                r['sold_dates'] = sorted(set(r.get('sold_dates') or []) | set(full))
        if s.get('tiers'):
            r['tiers'] = s['tiers']
        for k, v in (('fee_note', s.get('fee')), ('sched_src', s.get('source')), ('sched_checked', s.get('checked'))):
            if v:
                r[k] = v
        if s.get('minutes') and not r.get('minutes'):
            r['minutes'] = int(s['minutes'])
        r['departures'] = s.get('departures') or 0


def main():
    only = None
    if '--states' in sys.argv:
        only = sys.argv[sys.argv.index('--states') + 1].split(',')
    states = [s for s in STATES if not only or s in only]
    pages = {}
    with cf.ThreadPoolExecutor(8) as ex:
        for s, (st, h) in zip(states, ex.map(lambda s: get(f'{SITE}/blog/christmas-train-ride-{s}'), states)):
            pages[s] = h if st == 200 else ''
        # The served guide is rewritten by the rtt-hreflang Worker (since Dec 1 2026 only ride pages link out, so the
        # Operator link and the book button are gone from it). Read the ride cards from the guide as written in
        # Squarespace (?format=json item body) so the railroad and ticket links are never lost; the served page is
        # still used for its title and ItemList.
        raws = {}
        for s, (st, h) in zip(states, ex.map(lambda s: get(f'{SITE}/blog/christmas-train-ride-{s}?format=json'), states)):
            try:
                raws[s] = (json.loads(h).get('item') or {}).get('body') or '' if st == 200 else ''
            except Exception:
                raws[s] = ''
    rides, guides = [], {}
    for s in states:
        rs = parse_guide(s, pages[s], raws.get(s)) if pages[s] else []
        if not rs:
            print('no rides parsed:', s, file=sys.stderr)
        t = re.search(r'<title>(.*?)</title>', pages[s], re.S)
        guides[s] = {'st': STATES[s], 'path': f'/blog/christmas-train-ride-{s}', 'title': H.unescape(t.group(1)) if t else None}
        rides += rs
    # one ride listed in two neighbouring states' guides (Reardan WA/ID, Duluth MN/ND) is one train, counted once
    seen = {}
    for r in rides:
        k = (slug(r['name']), slug(r['town']), slug(r['railroad']))
        if k in seen:
            r['also_in'] = seen[k]['state']
            r['dup_of'] = seen[k]['id']
            seen[k].setdefault('also_listed', []).append(r['state'])
        else:
            seen[k] = r
    if '--no-pages' not in sys.argv:
        match_pages(rides, site_urls())
        # railroad pages checked by hand (museum_fix.json) win over the name matcher
        fix = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'museum_fix.json')))
        for r in rides:
            if r['id'] in fix:
                r['museum'] = fix[r['id']]
                r['museum_fixed'] = True
        with cf.ThreadPoolExecutor(8) as ex:
            list(ex.map(enrich_from_event, rides))
            list(ex.map(museum_address, rides))
        for r in rides:
            r.pop('museum_fixed', None)
    for r in rides:
        for k in ('about', 'tickets', 'price', 'season', 'included', 'station', 'best_ages', 'length'):
            r[k] = scrub(r.get(k))
    apply_extra_rides(rides)
    apply_cross_state(rides)
    geocode_missing(rides)
    assign_pages(rides)
    apply_schedules(rides)
    apply_stations(rides)
    apply_status(rides)
    uniq = [r for r in rides if not r.get('also_in')]
    by_state = {}
    for s in states:
        rs = [r for r in rides if r['state'] == s]
        by_state[s] = {'st': STATES[s], 'trains': len(rs), 'licensed': sum(r['licensed'] for r in rs),
                       'santa': sum(r['santa'] for r in rs), 'steam': sum(r['steam'] for r in rs),
                       'evening': sum(r['evening'] for r in rs), 'free': sum(r['free'] for r in rs),
                       'first': min((r['start'] for r in rs if r['start']), default=None),
                       'last': max((r['end'] for r in rs if r['end']), default=None),
                       'low': min((r['price_low'] for r in rs if r['price_low'] is not None), default=None),
                       'title': guides[s]['title']}
    apply_stories(rides, by_state)
    out = {
        'generated': dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%dT%H:%MZ'), 'season': SEASON,
        'total': {'trains': len(uniq), 'states': sum(1 for v in by_state.values() if v['trains']),
                  'licensed': sum(r['licensed'] for r in uniq), 'santa': sum(r['santa'] for r in uniq),
                  'steam': sum(r['steam'] for r in uniq), 'with_event_page': sum(1 for r in uniq if r['event']),
                  'dated': sum(1 for r in uniq if r['dated']),
                  'departures': sum(r.get('departures') or 0 for r in uniq)},
        'states': by_state,
        'trains': rides,
        'city_near': city_near(rides),
        'state_links': None,
        'city_pages': us_city_pages(),
    }
    out['state_links'] = state_links(rides, out['city_near'], states)
    if only:
        print(json.dumps(out['total']), file=sys.stderr)
        json.dump(out, open(os.path.join(HERE, 'trains.partial.json'), 'w'), indent=1, ensure_ascii=False)
        return
    old = None
    try:
        old = json.load(open(os.path.join(HERE, 'trains.json')))
    except Exception:
        pass
    if old and out['total']['trains'] < 0.9 * old['total']['trains']:
        sys.exit(f"refusing to write: {out['total']['trains']} trains vs {old['total']['trains']} last time")
    json.dump(out, open(os.path.join(HERE, 'trains.json'), 'w'), indent=1, ensure_ascii=False)
    write_sql(rides)
    print(json.dumps(out['total']))


if __name__ == '__main__':
    main()
