"""Apply a seat re-check of the ride booking calendars (docs/ride-seat-recheck.md).

Input: a JSON file written during the re-check, read from each ride's booking calendar in a browser (never an API):
  {"checked": "2026-12-09",
   "rides": {"<ride id>": {"open": ["2026-12-12", ...],          # days with at least one bookable departure
                           "full": ["2026-12-13", ...],          # days shown but with nothing bookable
                           "full_times": {"2026-12-12": ["11:00"]},  # single full departures on open days
                           "few": true,                         # optional: only a seat or two left
                           "skip": "why, if the calendar could not be read"}}}
A ride whose calendar does not show every remaining day of the calendar data is not changed; it is listed for review
(trains may have been added or dropped, which needs a person to look).

Writes schedules.json (sold, sold_times, checked), status.json (sold_dates, tickets, few_left, checked) and the same
fields in trains.json, then prints what changed. Usage: python3 tools/trains/apply_recheck.py results.json
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November',
       'December']


def dl(d):
    return f"{MON[int(d[5:7]) - 1]} {int(d[8:10])}"


def dlist(ds):
    ds = [dl(d) for d in sorted(ds)]
    return ds[0] if len(ds) == 1 else ', '.join(ds[:-1]) + ' and ' + ds[-1]


def load(p):
    raw = open(p, encoding='utf-8').read()
    return json.loads(raw), raw.endswith('\n')


def main(path):
    R = json.load(open(path, encoding='utf-8'))
    when = R['checked']
    sp, ss = os.path.join(HERE, 'status.json'), os.path.join(HERE, 'schedules.json')
    tp = os.path.join(HERE, 'trains.json')
    S, s_nl = load(sp)
    SJ, j_nl = load(ss)
    T = json.load(open(tp, encoding='utf-8'))
    byid = {t['id']: t for t in T['trains']}
    report = []
    for rid, x in R['rides'].items():
        if x.get('skip'):
            report.append(f"{rid}: skipped ({x['skip']})")
            continue
        r = SJ['rides'].get(rid)
        sched = (r or {}).get('sched') or (byid.get(rid) or {}).get('sched') or {}
        left = sorted(d for d, v in sched.items() if d >= when and (v or not any(sched.values())))
        if not left:
            report.append(f"{rid}: no days left in the calendar data")
            continue
        open_, full = set(x.get('open') or []), set(x.get('full') or [])
        ft = {d: sorted(set(v)) for d, v in (x.get('full_times') or {}).items() if d in open_ and v}
        # a day whose every listed time is full is a full day
        for d, v in list(ft.items()):
            if sched.get(d) and set(sched[d]) <= set(v):
                full.add(d); open_.discard(d); ft.pop(d)
        unseen = [d for d in left if d not in open_ and d not in full]
        if unseen:
            report.append(f"{rid}: REVIEW, not changed: the re-check did not cover {dlist(unseen)}")
            continue
        old = set((r or {}).get('sold') or (S.get(rid) or {}).get('sold_dates') or [])
        sold = sorted({d for d in old if d < when} | (full & set(left)) | {d for d in old if d in unseen})
        n_open = len([d for d in left if d in open_])
        rem = [d for d in left]
        if n_open == 0:
            tk = f"Sold out: every remaining day, {dl(rem[0])}{' to ' + dl(rem[-1]) if len(rem) > 1 else ''}, was full on the booking calendar (checked {dl(when)}, {when[:4]})"
        elif not (full & set(left)) and not ft:
            tk = f"On sale: every remaining day{', ' + dl(rem[0]) + ' to ' + dl(rem[-1]) + ',' if len(rem) > 1 else ''} had seats on the booking calendar (checked {dl(when)}, {when[:4]})"
        else:
            parts = []
            if full & set(left):
                parts.append(f"{dlist(full & set(left))} {'was' if len(full & set(left)) == 1 else 'were'} full")
            if ft:
                parts.append('some single departures were full on ' + dlist(ft))
            tk = f"On sale: seats on {n_open} of the {len(rem)} remaining days; " + ' and '.join(parts) + f" (checked {dl(when)}, {when[:4]})"
        few = 0 < n_open and (bool(x.get('few')) or n_open <= max(1, len(rem) // 4))
        if few:
            tk = 'Nearly sold out: ' + tk.split(': ', 1)[1]
        if r is not None:
            r['sold'] = sold
            r['checked'] = when
            if ft:
                r['sold_times'] = ft
            else:
                r.pop('sold_times', None)
        e = S.setdefault(rid, {})
        before = (e.get('tickets'), e.get('sold_dates'))
        e['sold_dates'], e['tickets'], e['checked'], e['few_left'] = sold, tk, when, True if few else None
        t = byid.get(rid)
        if t:
            t['sold_dates'], t['tickets'], t['few_left'] = sold, tk, few
            t['sold_out'] = n_open == 0
            t['status_checked'] = t['sched_checked'] = when
            if ft:
                t['sold_times'] = ft
            else:
                t.pop('sold_times', None)
        if before != (tk, sold):
            report.append(f"{rid}: {tk}" + (f" [not on the calendar: {dlist(unseen)}]" if unseen else ''))
    open(sp, 'w', encoding='utf-8').write(json.dumps(S, indent=1, ensure_ascii=False) + ('\n' if s_nl else ''))
    open(ss, 'w', encoding='utf-8').write(json.dumps(SJ, indent=0, ensure_ascii=False) + ('\n' if j_nl else ''))
    json.dump(T, open(tp, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    print('\n'.join(report) or 'no changes')


if __name__ == '__main__':
    main(sys.argv[1])
