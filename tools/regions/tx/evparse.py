"""Texas (Dec 9 2026): fixes to the event-page reader in tools/regions/ma/ev_import.py for the date lists the Texas event
pages use. Loaded by ev_import_state.py before it parses (it replaces ev_import.parse); the Massachusetts and California
runs are not touched.
- "November 27, 2026 to December 23, 2026" in a date row is a range (the Massachusetts reader only knew "through").
  A range that starts after the publish day is written as one row per day, never as a range row (state-build-guide 5).
- A row with no year ("Friday, November 20") takes 2026 for July to December and 2027 for January to June.
- When the page's own list has no upcoming day but its Event data ends on or after the publish day, the Event's start and
  end become one range row (Texas Christkindl Market: the list showed two Fridays, the Event runs to December 23).
- A start time inside the bold date ("Saturday, December 12, 2026, 7 pm") is kept from the original reader.
- A page with no date list but an Event with a start and end on different days gets a range row, as before."""
import re, json, datetime
import ev_import as I
_orig = I.parse
MONL = I.MONL

def _iso(s, default_year=True):
    m = re.search(r'([A-Z][a-z]+)\.? (\d{1,2})(?:,? (\d{4}))?', s)
    if not m or m.group(1) not in MONL: return None
    mo = MONL.index(m.group(1)) + 1
    y = m.group(3) or (('2026' if mo >= 7 else '2027') if default_year else None)
    return f'{y}-{mo:02d}-{int(m.group(2)):02d}' if y else None

def _days(a, b):
    d0, d1 = datetime.date.fromisoformat(a), datetime.date.fromisoformat(b)
    while d0 <= d1: yield d0.isoformat(); d0 += datetime.timedelta(days=1)

def _rows(t):
    dl = re.search(r'<ul class="rvx-dl"[\s\S]*?</ul>', t)
    if not dl: return None
    out = []
    for li in re.findall(r'<li>([\s\S]*?)</li>', dl.group(0)):
        b = I.sq(I.un((re.search(r'<b>([\s\S]*?)</b>', li) or [None, ''])[1]))
        sp = I.sq(I.un((re.search(r'<span>([\s\S]*?)</span>', li) or [None, ''])[1]))
        if not b: continue
        parts = re.split(r'\s+(?:to|through|until)\s+', b, maxsplit=1)
        a = _iso(parts[0]); e = _iso(parts[1]) if len(parts) > 1 and re.search(r'[A-Z][a-z]+ \d', parts[1]) else ''
        if not a: continue
        s0, s1 = I.times(sp.strip(' ,;')) if sp else ('', '')
        if e and e > a:
            if a > I.TODAY: out += [[x, s0, s1, ''] for x in _days(a, e)]
            else: out.append([a, s0, s1, e])
        else: out.append([a, s0, s1, ''])
    return out

def parse(t, slug):
    e, why = _orig(t, slug)
    # Dec 9 2026 (found on the California pass): a start time written inside the bold date ("Saturday, December 12, 2026,
    # 7 pm") is read by the original reader but not by _rows(); keep the original reader's times for the same day
    ot = {r[0]: (r[1], r[2]) for r in e['d'] if r[1]} if e else {}
    rows = _rows(t)
    ld = None
    for b in re.findall(r'<script[^>]*ld\+json[^>]*>([\s\S]*?)</script>', t):
        try: j = json.loads(b)
        except Exception: continue
        for x in (j if isinstance(j, list) else j.get('@graph', [j])):
            if isinstance(x, dict) and x.get('@type') == 'Event': ld = x
    if rows:
        up = [r for r in rows if (r[3] or r[0]) >= I.TODAY]
        if not up and ld and (ld.get('endDate') or '')[:10] >= I.TODAY and (ld.get('startDate') or '')[:10] <= I.TODAY:
            s, en = ld['startDate'][:10], ld['endDate'][:10]
            rows = [[s, ld['startDate'][11:16] if len(ld['startDate']) > 11 else '', '', en]]
        rows = sorted({tuple(r) for r in rows})
        if max((r[3] or r[0]) for r in rows) < I.TODAY: return None, 'over'
        if e is None and why == 'over':
            # the original reader called it over only because it misread the rows: read the rest from the page with a
            # fake "through" list, then put the real rows back
            fake = re.sub(r'<ul class="rvx-dl"[\s\S]*?</ul>', '<ul class="rvx-dl"><li><b>December 31, 2099</b></li></ul>', t, count=1)
            e, why = _orig(fake, slug)
            if not e: return None, why
        rows = [(r[0], *ot[r[0]], r[3]) if (not r[1] and not r[3] and r[0] in ot) else r for r in rows]
        if e: e['d'] = [list(r) for r in rows]
    return e, why
I.parse = parse
