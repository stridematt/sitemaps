#!/usr/bin/env python3
"""Social and search images for every Christmas train page, in the event-card style (Canva template, corgi wreath).

Four sizes per page, like every event page: social 1200x800 (no suffix), -16x9, -4x3, -1x1, with IPTC/XMP metadata.
Pages: the hub, each state guide, each state's today-and-this-weekend page, and each ride page built by the Worker
(rides that have an event page already have their image set).

  cd images-worker/pipeline && ./fetch_fonts.sh        # once
  python3 tools/trains/images.py                         # renders into tools/trains/img/ and writes images.sql

Upload the files to R2 (bucket rally-event-images, folder events/), then run images.sql against D1 rally-events:
  npx wrangler d1 execute rally-events --remote --file tools/trains/images.sql
The Worker (worker/src/trains.js) finds each page's set by its rtt_event_images slug (trains/<state>, trains/<state>/
this-weekend, trains/hub, trains/ride/<train id>) and sets og:image, twitter:image and the structured-data images.
Images are cached for a year: a changed image needs a new file name.
"""
import json
import os
import sys
from multiprocessing import Pool

HERE = os.path.dirname(os.path.abspath(__file__))
PIPE = os.path.join(HERE, '..', '..', 'images-worker', 'pipeline')
sys.path.insert(0, PIPE)
import render as R  # noqa: E402
import xmp as X  # noqa: E402

OUT = os.path.join(HERE, 'img')
YEAR = 2026
SIZES = ['social', '16x9', '4x3', '1x1']
STATE = {'AL': 'Alabama', 'AK': 'Alaska', 'AZ': 'Arizona', 'AR': 'Arkansas', 'CA': 'California', 'CO': 'Colorado', 'CT': 'Connecticut', 'DE': 'Delaware', 'FL': 'Florida', 'GA': 'Georgia', 'HI': 'Hawaii', 'ID': 'Idaho', 'IL': 'Illinois', 'IN': 'Indiana', 'IA': 'Iowa', 'KS': 'Kansas', 'KY': 'Kentucky', 'LA': 'Louisiana', 'ME': 'Maine', 'MD': 'Maryland', 'MA': 'Massachusetts', 'MI': 'Michigan', 'MN': 'Minnesota', 'MS': 'Mississippi', 'MO': 'Missouri', 'MT': 'Montana', 'NE': 'Nebraska', 'NV': 'Nevada', 'NH': 'New Hampshire', 'NJ': 'New Jersey', 'NM': 'New Mexico', 'NY': 'New York', 'NC': 'North Carolina', 'ND': 'North Dakota', 'OH': 'Ohio', 'OK': 'Oklahoma', 'OR': 'Oregon', 'PA': 'Pennsylvania', 'RI': 'Rhode Island', 'SC': 'South Carolina', 'SD': 'South Dakota', 'TN': 'Tennessee', 'TX': 'Texas', 'UT': 'Utah', 'VT': 'Vermont', 'VA': 'Virginia', 'WA': 'Washington', 'WV': 'West Virginia', 'WI': 'Wisconsin', 'WY': 'Wyoming'}
MO3 = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']


def short(t):
    import re
    n = t['name'].replace('THE POLAR EXPRESS™', 'The Polar Express').replace('THE POLAR EXPRESS', 'The Polar Express')
    rr = re.sub(r'\s*\(.*?\)', '', t.get('railroad') or '').strip()
    if rr and len(n) > 30:
        i = n.lower().rfind(' at ' + rr.lower().split(' ')[0])
        if i > 8:
            n = n[:i]
    return n[0].upper() + n[1:]


def span(t):
    a, b = t.get('start'), t.get('end')
    f = lambda d: f"{MO3[int(d[5:7]) - 1]} {int(d[8:10])}"
    if a and b and a != b:
        return f"{f(a)} – {f(b)}, {YEAR}" if a[5:7] != b[5:7] else f"{f(a)} – {int(b[8:10])}, {YEAR}"
    if a or b:
        return f"{f(a or b)}, {YEAR}"
    return f'{YEAR} SEASON'


def jobs(data):
    out = []
    n = data['total']['trains']
    out.append({'slug': 'trains/hub', 'file': f'christmas-train-rides-near-me-{YEAR}', 'title': 'Christmas Train Rides Near You',
                'sub': f'{n} Rides in Every State', 'date': f'{YEAR} SEASON GUIDE', 'name': 'Christmas Train Rides Near You',
                'place': '', 'kind': 'train', 'free': 0, 'start': '',
                'alt': f'Christmas Train Rides Near You: {n} Christmas train rides across the United States for {YEAR}. Rally Takes the Train card with Rally the corgi in a Christmas wreath.'})
    for st, v in data['states'].items():
        if not v['trains']:
            continue
        nm = STATE[v['st']]
        out.append({'slug': f'trains/{st}', 'file': f'christmas-train-rides-{st}-{YEAR}', 'title': f'Christmas Train Rides in {nm}',
                    'sub': 'Kids, Families & Couples', 'date': f'{YEAR} SEASON GUIDE', 'name': f'Christmas Train Rides in {nm}', 'place': f', {v["st"]}',
                    'kind': 'train', 'free': 0, 'start': '',
                    'alt': f'Christmas Train Rides in {nm}, {YEAR}: {v["trains"]} rides for kids, families and couples. Rally Takes the Train card with Rally the corgi in a Christmas wreath.'})
        out.append({'slug': f'trains/{st}/this-weekend', 'file': f'christmas-trains-{st}-today-this-weekend-{YEAR}', 'title': 'Christmas Trains Today & This Weekend',
                    'sub': nm, 'date': 'UPDATED EVERY DAY', 'name': f'Christmas Trains in {nm} Today and This Weekend', 'place': f', {v["st"]}',
                    'kind': 'train', 'free': 0, 'start': '',
                    'alt': f'Christmas trains in {nm} today and this weekend, updated every day. Rally Takes the Train card with Rally the corgi in a Christmas wreath.'})
    for t in data['trains']:
        if t.get('event') or not t['page'].startswith('/christmas-train-rides/'):
            continue
        town = (t.get('town') or '').split(' to ')[0]
        out.append({'slug': f"trains/ride/{t['id']}", 'file': f"{t['page'].rsplit('/', 1)[1]}-{t['st'].lower()}-christmas-train-{YEAR}",
                    'title': short(t), 'sub': f"{town}, {t['st']}" if town else STATE[t['st']], 'date': span(t),
                    'name': short(t), 'place': f"{town}, {t['st']}", 'kind': 'train', 'free': 1 if t.get('free') else 0, 'start': t.get('start') or '',
                    'alt': f"{short(t)}, a Christmas train ride in {town + ', ' if town else ''}{STATE[t['st']]} ({span(t).title()}). Rally Takes the Train card with Rally the corgi in a Christmas wreath."})
    return out


def one(j):
    for k in SIZES:
        p = f"{OUT}/{j['file']}{'' if k == 'social' else '-' + k}.jpg"
        if os.path.exists(p):
            continue
        im = R.render(k, j['title'], j['sub'], j['date'])
        im.convert('RGB').save(p + '.tmp', 'JPEG', quality=86, optimize=True, progressive=True, xmp=X.build(j, k))
        os.replace(p + '.tmp', p)
    return j['slug']


def sql(js):
    q = lambda v: 'NULL' if v is None else "'" + str(v).replace("'", "''") + "'"
    rows = [f"({q(j['slug'])},{q(j['file'])},{q(j['alt'])},{q(j['alt'].split('. Rally')[0])},{q(j['title'] + (' ' + j['place'].strip(', ') if j['place'] else ''))},{j['free'] if j['slug'].startswith('trains/ride/') else 'NULL'},'en-US','USD')" for j in js]
    return ('-- Generated by tools/trains/images.py: one image record per Christmas train page.\n'
            ''.join('INSERT OR REPLACE INTO rtt_event_images (slug, file, alt, caption, title, free, lang, cur) VALUES ' + r + ';\n' for r in rows))  # one row per statement: D1 rejects statements over 100 KB (SQLITE_TOOBIG)


if __name__ == '__main__':
    data = json.load(open(os.path.join(HERE, 'trains.json')))
    js = jobs(data)
    os.makedirs(OUT, exist_ok=True)
    only = sys.argv[1:]  # optional slugs
    todo = [j for j in js if not only or j['slug'] in only]
    with Pool(4) as p:
        for i, _ in enumerate(p.imap_unordered(one, todo, chunksize=4), 1):
            if i % 50 == 0:
                print(i, flush=True)
    open(os.path.join(HERE, 'images.sql'), 'w').write(sql(js))
    print('pages', len(js), 'files', len(js) * 4)
