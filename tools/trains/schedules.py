"""Every departure of every Christmas train, from the railroads' own pages.

Reads the research batches in tools/trains/research/*.json (one object per ride id, gathered with Firecrawl from each
ride's official page) and the current trains.json, and writes:

  tools/trains/schedules.json   per ride: every departure (date and time), sold-out dates, ticket tiers, fees, length,
                                source page and when it was checked. build_trains.py reads it, so the schedules survive
                                the guide rebuild every three hours.
  tools/trains/schedule.sql     the same for D1 (rally-events): rtt_train_departures, rtt_train_offers, rtt_train_schedule.
                                One row per statement (D1 rejects statements over 100 KB).

Run:  python3 tools/trains/schedules.py
Then: npx wrangler d1 execute rally-events --remote --file tools/trains/schedule.sql

Rules (no guessing):
- A date is a departure only when the railroad's page lists it. A page that gives only a season ("Nov 27 to Dec 22")
  keeps the season span and no day-by-day rows.
- A run of 15 or more consecutive days with no times and no sold-out days is treated as a season span the reader
  filled in, not a list of departures, unless the ride already had exact dates.
- Times are 24-hour local; anything before 06:00 or not a time is dropped. Duplicates are dropped.
- When the research has nothing for a ride, the dates and times already in trains.json (from the state guides) stand.
"""
import datetime as dt
import glob
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
SEASON = 2026
NOW = dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%d')
ADDON = re.compile(r'parking|snack|add-on|fast-pass|carousel|souvenir|photo package|gift', re.I)


def ymd(md):
    m = re.match(r'^(\d{1,2})-(\d{1,2})$', str(md).strip())
    if not m:
        m2 = re.match(r'^(\d{4})-(\d{2})-(\d{2})$', str(md).strip())
        return md if m2 else None
    mo, d = int(m.group(1)), int(m.group(2))
    y = SEASON + 1 if mo <= 2 else SEASON
    try:
        return dt.date(y, mo, d).isoformat()
    except ValueError:
        return None


def hm(s):
    s = s.strip().lower().replace('.', '')
    m = re.match(r'^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$', s)
    if not m:
        return None
    h, mi, ap = int(m.group(1)), int(m.group(2) or 0), m.group(3)
    if ap == 'pm' and h < 12:
        h += 12
    if ap == 'am' and h == 12:
        h = 0
    if not (6 <= h <= 23 and 0 <= mi < 60):
        return None
    return f'{h:02d}:{mi:02d}'


def times(v):
    if isinstance(v, list):
        v = ' '.join(v)
    toks = re.findall(r'\d{1,2}(?::\d{2})?\s*(?:am|pm)?', str(v or ''), re.I)
    out = []
    for t in toks:
        x = hm(t)
        if x and x not in out:
            out.append(x)
    return sorted(out)


def research():
    R = {}
    for f in sorted(glob.glob(os.path.join(HERE, 'research', '*.json'))):
        for k, v in json.load(open(f)).items():
            R[k] = v
    return R


def contiguous_block(dates):
    if len(dates) < 15:
        return False
    ds = [dt.date.fromisoformat(d) for d in dates]
    return all((b - a).days == 1 for a, b in zip(ds, ds[1:]))


def build():
    data = json.load(open(os.path.join(HERE, 'trains.json')))
    R = research()
    out, stats = {}, {'rides': 0, 'researched': 0, 'from_research': 0, 'from_guides': 0, 'departures': 0}
    for t in data['trains']:
        if t.get('dup_of'):
            continue
        stats['rides'] += 1
        r = R.get(t['id']) or {}
        if r:
            stats['researched'] += 1
        sched, sold = {}, []
        rd = {ymd(k): times(v) for k, v in (r.get('d') or {}).items() if ymd(k)} if isinstance(r.get('d'), dict) else {}
        rd = {k: v for k, v in rd.items() if f'{SEASON}-10-15' <= k <= f'{SEASON + 1}-01-15'}
        xs = r.get('x') or []
        filled = rd and contiguous_block(sorted(rd)) and not any(rd.values()) and not xs
        if rd and not filled:
            sched = rd
            src = 'research'
            # the guide's times fill days the page listed without times, when the guide has one set of times
            if t.get('times') and not any(sched.values()):
                sched = {k: list(t['times']) for k in sched}
            if 'all' in xs:
                sold = sorted(sched)
            else:
                sold = sorted(d for d in (ymd(x) for x in xs) if d in sched)
            stats['from_research'] += 1
        elif t.get('exact') and t.get('dates'):
            sched = {d: list(t.get('times') or []) for d in t['dates']}
            src = 'guide'
            if 'all' in xs:
                sold = sorted(sched)
            stats['from_guides'] += 1
        else:
            src = 'season'
        tiers = []
        for p in r.get('p') or []:
            try:
                lab, price = str(p[0]).strip(), p[1]
                note = str(p[2]).strip() if len(p) > 2 and p[2] else ''
                if price is None or lab == '':
                    continue
                tiers.append([lab, float(price), note])
            except (IndexError, TypeError, ValueError):
                continue
        n = sum(max(1, len(v)) for v in sched.values())
        stats['departures'] += n
        out[t['id']] = {
            'sched': {k: sched[k] for k in sorted(sched)}, 'sold': sold, 'tiers': tiers,
            'fee': (r.get('f') or '').strip() or None, 'minutes': r.get('m') if isinstance(r.get('m'), (int, float)) and r.get('m') else None,
            'range': r.get('r') or None, 'boards': r.get('boards') or None,
            'source': r.get('src') or None, 'status': r.get('s') or None, 'from': src, 'checked': NOW if r else None,
            'departures': n,
        }
    return out, stats


def q(v):
    if v is None:
        return 'NULL'
    if isinstance(v, (int, float)):
        return repr(v)
    return "'" + str(v).replace("'", "''") + "'"


def sql(S):
    L = ['-- Generated by tools/trains/schedules.py. Run: npx wrangler d1 execute rally-events --remote --file tools/trains/schedule.sql',
         'CREATE TABLE IF NOT EXISTS rtt_train_departures (train_id TEXT NOT NULL, season INTEGER NOT NULL, run_date TEXT NOT NULL, run_time TEXT NOT NULL DEFAULT \'\', sold_out INTEGER DEFAULT 0, PRIMARY KEY (train_id, season, run_date, run_time));',
         'CREATE INDEX IF NOT EXISTS rtt_train_departures_day ON rtt_train_departures (season, run_date);',
         'CREATE TABLE IF NOT EXISTS rtt_train_offers (train_id TEXT NOT NULL, season INTEGER NOT NULL, ord INTEGER NOT NULL, label TEXT NOT NULL, price REAL, note TEXT, PRIMARY KEY (train_id, season, ord));',
         'CREATE TABLE IF NOT EXISTS rtt_train_schedule (train_id TEXT NOT NULL, season INTEGER NOT NULL, source TEXT, source_url TEXT, checked_at TEXT, fee_note TEXT, minutes INTEGER, season_range TEXT, boards_at TEXT, departures INTEGER, PRIMARY KEY (train_id, season));',
         f'DELETE FROM rtt_train_departures WHERE season={SEASON};', f'DELETE FROM rtt_train_offers WHERE season={SEASON};', f'DELETE FROM rtt_train_schedule WHERE season={SEASON};']
    for tid, s in S.items():
        L.append(f"INSERT INTO rtt_train_schedule (train_id, season, source, source_url, checked_at, fee_note, minutes, season_range, boards_at, departures) VALUES ({q(tid)},{SEASON},{q(s['from'])},{q(s['source'])},{q(s['checked'])},{q(s['fee'])},{q(int(s['minutes']) if s['minutes'] else None)},{q(s['range'])},{q(s['boards'])},{s['departures']});")
        for d, ts in s['sched'].items():
            so = 1 if d in s['sold'] else 0
            for tm in (ts or ['']):
                L.append(f"INSERT INTO rtt_train_departures (train_id, season, run_date, run_time, sold_out) VALUES ({q(tid)},{SEASON},{q(d)},{q(tm)},{so});")
        for i, (lab, price, note) in enumerate(s['tiers']):
            L.append(f"INSERT INTO rtt_train_offers (train_id, season, ord, label, price, note) VALUES ({q(tid)},{SEASON},{i},{q(lab)},{q(price)},{q(note or None)});")
    return '\n'.join(L) + '\n'


if __name__ == '__main__':
    S, st = build()
    json.dump({'season': SEASON, 'checked': NOW, 'stats': st, 'rides': S}, open(os.path.join(HERE, 'schedules.json'), 'w'), indent=0, ensure_ascii=False)
    open(os.path.join(HERE, 'schedule.sql'), 'w').write(sql(S))
    print(json.dumps(st))
