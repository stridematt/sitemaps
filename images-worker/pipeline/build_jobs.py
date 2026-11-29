"""Build the US English image job list from the D1 export.

Each job: slug, image text (title/subtitle/date), SEO file names, alt text, caption.
"""
import json, re, datetime

MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
KIND = {'santa': 'visit with Santa', 'nicholas': 'St. Nicholas event', 'market': 'Christmas market', 'show': 'Christmas show',
        'lights': 'Christmas lights display', 'parade': 'Christmas parade', 'nativity': 'nativity scene', 'rink': 'holiday ice skating event',
        'train': 'Christmas train ride', 'workshop': 'Christmas workshop', 'fireworks': 'holiday fireworks show', 'other': 'Christmas event'}

def d(s):
    return datetime.date.fromisoformat(s) if s else None

def date_img(a, b):
    """DEC 5, 2026 / DEC 12 – 19, 2026 / NOV 27 – DEC 24, 2026 / NOV 13, 2026 – JAN 3, 2027"""
    if not a: return '2026 SEASON'
    if not b or b <= a: return f'{MON[a.month-1]} {a.day}, {a.year}'
    if a.year != b.year: return f'{MON[a.month-1]} {a.day}, {a.year} – {MON[b.month-1]} {b.day}, {b.year}'
    if a.month != b.month: return f'{MON[a.month-1]} {a.day} – {MON[b.month-1]} {b.day}, {a.year}'
    return f'{MON[a.month-1]} {a.day} – {b.day}, {a.year}'

def date_long(a, b):
    if not a: return 'the 2026 Christmas season'
    if not b or b <= a: return f'{MONL[a.month-1]} {a.day}, {a.year}'
    if a.year != b.year: return f'{MONL[a.month-1]} {a.day}, {a.year} to {MONL[b.month-1]} {b.day}, {b.year}'
    if a.month != b.month: return f'{MONL[a.month-1]} {a.day} to {MONL[b.month-1]} {b.day}, {a.year}'
    return f'{MONL[a.month-1]} {a.day} to {b.day}, {a.year}'

def date_slug(a, b):
    if not a: return '2026'
    s = f'{MON[a.month-1].lower()}-{a.day}'
    if b and b > a:
        s += f'-to-{MON[b.month-1].lower()}-{b.day}' if b.month != a.month else f'-{b.day}'
    return s + f'-{(b or a).year}'

def clean_title(t, city):
    t = re.sub(r'\s+', ' ', t).strip().replace('ʻ', '‘')
    if city:
        c = re.escape(city)
        t2 = re.sub(rf'(?:\s+in|\s*[,–—-]|\s*\()\s*{c}\)?\s*$', '', t, flags=re.I).strip()
        if len(t2) >= 6: t = t2
    return t

def slugify(s):
    s = s.lower().replace('&', 'and')
    s = re.sub(r'[^a-z0-9]+', '-', s)
    return s.strip('-')

def load_rows(path='rows.json'):
    """rows.json: the result of export_rows.sql, as saved by `wrangler d1 execute rally-events --remote --json --file export_rows.sql`."""
    j = json.load(open(path))
    res = j[0]['results'] if isinstance(j, list) else j['results']
    rows = []
    for r in res:
        p = r['r'].split('|')
        # title may contain "|": slug is first field, the last 6 are fixed
        rows.append(dict(slug=p[0], title='|'.join(p[1:-6]).replace(' | ', ': '), city=p[-6], st=p[-5],
                         start=p[-4], end=p[-3], free=p[-2], kind=p[-1]))
    return rows

def job(r):
    a, b = d(r['start']), d(r['end'])
    title = clean_title(r['title'], r['city'])
    place = ', '.join(x for x in [r['city'], r['st']] if x)
    free = r['free'] == '1'
    sub = place + ('  |  Free' if free else '')
    if not place: sub = 'Free' if free else 'Christmas 2026'
    kind = KIND.get(r['kind'] or 'other', 'Christmas event')
    dl = date_long(a, b)
    base = r['slug']
    if 'christmas' not in base and 'xmas' not in base:
        base += '-christmas'
    fname = f"{base}-{date_slug(a, b)}"
    fname = re.sub(r'-+', '-', fname)[:150]
    when = ('from ' if ' to ' in dl else 'on ') + dl if a else 'during ' + dl
    alt = f"{title}, {'a free ' if free else 'a '}{kind} in {place or 'the US'} {when}. Rally Takes the Train event card with Rally the corgi in a Christmas wreath."
    caption = f"{title} · {place} · {dl.replace(' to ', ' – ')}" + (' · Free' if free else '')
    return dict(slug=r['slug'], title=title, sub=sub, date=date_img(a, b), file=fname, alt=alt, caption=caption,
                name=r['title'], place=place, start=r['start'], end=r['end'], free=free, kind=r['kind'])

if __name__ == '__main__':
    rows = load_rows()
    jobs = [job(r) for r in rows]
    with open('us_jobs.jsonl', 'w') as f:
        for j in jobs: f.write(json.dumps(j, ensure_ascii=False) + '\n')
    print(len(jobs), 'jobs; unique files', len({j['file'] for j in jobs}))
    import random
    random.seed(4)
    for j in random.sample(jobs, 6):
        print(json.dumps({k: j[k] for k in ['title', 'sub', 'date', 'file', 'alt', 'caption']}, ensure_ascii=False))
