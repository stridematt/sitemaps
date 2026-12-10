"""The autopilot gate (docs/state-autopilot.md section 5): every check Matt used to make by eye, over a state's built pages.
Usage: python3 tools/regions/gate.py <st>      (reads tools/regions/<st>/gate.json; exits 1 on any failure)

gate.json:
{
  "st": "ma", "state": "Massachusetts", "publish_day": "2026-12-10",
  "neighbors": ["New Hampshire", "Rhode Island", "Connecticut", "Vermont", "New York"],   # names allowed in copy
  "guides": {                                    # every guide this state's PR builds or changes
    "<key>": {"file": "pages/<key>-guide.html", "path": "/massachusetts-events/<x>/best-christmas-activities",
              "head": "christmas events cape cod", "wk_head": "christmas events this weekend cape cod",
              "h1": "<the post title, shown as the H1>"}
  },
  "existing_heads": {"<query>": "<our page that wins it today>"},   # from Supermetrics, section 4
  "new_events": ["<slug>", ...],                 # new event pages: must be in RTT_NOINDEX
  "towns": ["<town>", ...],                      # every live town page of the state (D1), without the "-ma"
  "merge": {"<guide path>": ["<town>", ...]},    # the same map as guardMerge in worker/src/index.js
  "compare_dirs": ["tools/regions/al/pages"],    # other guides the text must be 80% unique against
  "allow_magic": ["Magic Christmas in Lights"],  # proper names that contain a banned word
  "allow_names": ["Yes, Virginia, There Is a Santa Claus"]   # proper names that contain another state's name (Illinois, Dec 9 2026)
}
Optional: phone.json in the same folder, written from the phone check on the drafts: {"<path>": [{"cls":0,"wide":0,"small":[]}, ...]}."""
import json, re, sys, html, glob, os, subprocess, datetime, itertools, collections

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
STATES = {'AL': 'Alabama', 'AK': 'Alaska', 'AZ': 'Arizona', 'AR': 'Arkansas', 'CA': 'California', 'CO': 'Colorado', 'CT': 'Connecticut',
          'DE': 'Delaware', 'FL': 'Florida', 'GA': 'Georgia', 'HI': 'Hawaii', 'ID': 'Idaho', 'IL': 'Illinois', 'IN': 'Indiana', 'IA': 'Iowa',
          'KS': 'Kansas', 'KY': 'Kentucky', 'LA': 'Louisiana', 'ME': 'Maine', 'MD': 'Maryland', 'MA': 'Massachusetts', 'MI': 'Michigan',
          'MN': 'Minnesota', 'MS': 'Mississippi', 'MO': 'Missouri', 'MT': 'Montana', 'NE': 'Nebraska', 'NV': 'Nevada', 'NH': 'New Hampshire',
          'NJ': 'New Jersey', 'NM': 'New Mexico', 'NY': 'New York', 'NC': 'North Carolina', 'ND': 'North Dakota', 'OH': 'Ohio', 'OK': 'Oklahoma',
          'OR': 'Oregon', 'PA': 'Pennsylvania', 'RI': 'Rhode Island', 'SC': 'South Carolina', 'SD': 'South Dakota', 'TN': 'Tennessee',
          'TX': 'Texas', 'UT': 'Utah', 'VT': 'Vermont', 'VA': 'Virginia', 'WA': 'Washington', 'WV': 'West Virginia', 'WI': 'Wisconsin', 'WY': 'Wyoming'}
BANNED = ['magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of', 'whimsical', 'must-see', 'bustling', 'vibrant', 'delve']
VISIT = re.compile(r"\b(?:we|I|our kids|the kids) (?:went|visited|saw|loved|rode|tried|stopped by|have been)\b|\blast (?:year|christmas) we\b", re.I)

results = []
def check(name, ok, detail=''):
    results.append((name, ok, detail)); print(('PASS ' if ok else 'FAIL ') + name + (': ' + detail if detail else ''))

def visible(h):
    h = re.sub(r'<(script|style|svg)\b[\s\S]*?</\1>', ' ', h)
    return html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', h))).strip()
def ld_blocks(h): return re.findall(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', h)
def ld_strings(o):
    if isinstance(o, str): yield o
    elif isinstance(o, dict):
        for v in o.values(): yield from ld_strings(v)
    elif isinstance(o, list):
        for v in o: yield from ld_strings(v)
def cards(h):
    out = []
    for m in re.finditer(r'<section class="rtt-pe-ride[^"]*" id="([^"]+)"', h):
        i = m.start(); d = 0
        for mm in re.finditer(r'<(/?)section\b', h[i:]):
            d += -1 if mm.group(1) else 1
            if d == 0: out.append((m.group(1), h[i:i + mm.end() + 1])); break
    return out
def shingles(t, n=5):
    w = re.findall(r"[a-z0-9']+", t.lower()); return {' '.join(w[i:i + n]) for i in range(len(w) - n + 1)}

st = sys.argv[1].lower(); D = os.path.join(ROOT, 'tools/regions', st)
C = json.load(open(os.path.join(D, 'gate.json')))
ST, SN = C['st'].upper(), C['state']; day = C['publish_day']
pages = {k: open(os.path.join(D, g['file']), encoding='utf-8').read() for k, g in C['guides'].items()}
texts = {k: visible(h) for k, h in pages.items()}

# 1. voice
bad = []
for k, h in pages.items():
    t = texts[k] + ' ' + ' '.join(s for b in ld_blocks(h) for s in ld_strings(json.loads(b)) if ' ' in s and not s.startswith('http'))
    for a in C.get('allow_magic', []): t = t.replace(a, '')
    if re.search('[–—]', t): bad.append(f'{k}: dash')
    if '!' in re.sub(r'https?://\S+', '', t): bad.append(f'{k}: exclamation mark')
    for w in BANNED:
        if re.search(r'\b' + re.escape(w) + r'\b', t, re.I): bad.append(f'{k}: "{w}"')
    m = VISIT.search(t)
    if m: bad.append(f'{k}: visit claim "{m.group(0)}"')
    if re.search(r'\b(?:our|my) (?:son|daughter|kids?)\b[^.]{0,30}\b(?:named|age[sd]?|years? old|\d+-year-old)\b', t, re.I): bad.append(f'{k}: kids named or aged')
check('voice', not bad, '; '.join(bad[:12]))

# 2. leaks: another state's name, ", XX" or "-xx" link
allow = set(C.get('neighbors', [])) | {SN}
bad = []
for k, h in pages.items():
    t = texts[k]
    for a in C.get('allow_names', []): t = t.replace(a, '')
    for ab, nm in STATES.items():
        if nm in allow or ab == ST: continue
        if nm == 'Washington' and re.search(r'Washington (?:Street|St\b|Square|Avenue|Ave\b)', t): continue
        # Dec 9 2026 (Texas, Washington): a street named for a state (Tennessee St in McKinney, E Indiana Ave in Liberty Lake) is an address, not a leak
        ts = re.sub(r'\b' + re.escape(nm) + r' (?:Streets?|St\b|Square|Avenue|Ave\b|Road|Rd\b|Boulevard|Blvd\b|Way|Drive|Dr\b)', '', t)
        if re.search(r'\b' + re.escape(nm) + r'\b', ts) and not (nm == 'Virginia' and 'West Virginia' in allow): bad.append(f'{k}: "{nm}"')
        if re.search(r',\s' + ab + r'\b', t): bad.append(f'{k}: ", {ab}"')
    for u in re.findall(r'href="(/christmas-events/[^"#?]+)"', h):
        m = re.search(r'-([a-z]{2})$', u)
        if m and m.group(1) != st and m.group(1).upper() in STATES and STATES[m.group(1).upper()] not in allow: bad.append(f'{k}: link {u}')
check('no leaks', not bad, '; '.join(sorted(set(bad))[:12]))

# 3. no past events, 4. host facts
past, host = [], []
CARRIED = set(x for f in ([C['recheck']] if isinstance(C.get('recheck'), str) else C.get('recheck', [])) for x in json.load(open(os.path.join(D, f)))['carried'])   # Dec 10 2026 (Michigan pass 2): one file or a list, one per pass
d0 = datetime.date.fromisoformat(day)
for k, h in pages.items():
    for cid, c in cards(h):
        cal = re.search(r'data-cal="([^"]*)"', c)
        if cal:
            dd = json.loads(html.unescape(cal.group(1)))['d']
            end = max((x[3] or x[0]) for x in dd)
            if end < day: past.append(f'{k}: {cid} ends {end}')
        if not re.search(r'<dt>Host</dt><dd><a href="https?://', c): host.append(f'{k}: {cid} no host link')
        t = re.search(r'checked <time datetime="(\d{4}-\d\d-\d\d)"', c)
        # Dec 9 2026: a card whose host page a browser script cannot read (C['carried'], listed with the reason in the
        # state's recheck file) may keep its event page's check, up to 30 days old
        slug_m = re.search(r'data-rtt-evp="([^"]+)"', c); lim = 30 if slug_m and slug_m.group(1) in CARRIED else 7
        if not t or (d0 - datetime.date.fromisoformat(t.group(1))).days > lim: host.append(f'{k}: {cid} checked {t.group(1) if t else "never"}')
check('no past events', not past, '; '.join(past[:12]))
check('host facts', not host, '; '.join(host[:12]))

# 5. data
bad = []
for k, h in pages.items():
    n_ev = 0
    for b in ld_blocks(h):
        try: o = json.loads(b)
        except Exception as e: bad.append(f'{k}: JSON-LD does not parse'); continue
        for x in (o.get('@graph', [o]) if isinstance(o, dict) else o):
            if isinstance(x, dict) and x.get('@type') == 'Event': n_ev += 1
    nc = len(cards(h))
    if n_ev < nc: bad.append(f'{k}: {n_ev} Event nodes for {nc} cards')
    if '"BreadcrumbList"' not in h: bad.append(f'{k}: no BreadcrumbList')
check('data', not bad, '; '.join(bad[:12]))

# 6. FareHarbor affiliate code
bad = [f'{k}: {u[:80]}' for k, h in pages.items() for u in re.findall(r'href="(https?://fareharbor\.com/[^"]+)"', h) if 'rallytakesthetrain-usd' not in u]
check('FareHarbor code', not bad, '; '.join(bad[:8]))

# 7. uniqueness: 5-word phrases, template phrases (in every page) left out
def prose(h):
    for _, c in cards(h): h = h.replace(c, ' ')
    return visible(h)
own = {k: shingles(prose(h)) for k, h in pages.items()}
other = {}
for d in C.get('compare_dirs', []):
    for f in glob.glob(os.path.join(ROOT, d, '*-guide.html')):
        # Dec 10 2026 (Wisconsin pass 2): a later pass compares with the state's own earlier guides, in the same folder as its own
        if os.path.abspath(f) in {os.path.abspath(os.path.join(D, g['file'])) for g in C['guides'].values()}: continue
        other[os.path.relpath(f, ROOT)] = shingles(prose(open(f, encoding='utf-8').read()))
allsets = list(own.values()) + list(other.values())
tpl = set.intersection(*allsets) if len(allsets) > 1 else set()
low = []
for (a, sa), (b, sb) in itertools.combinations(list(own.items()) + list(other.items()), 2):
    if a not in own and b not in own: continue
    x, y = sa - tpl, sb - tpl
    if not x or not y: continue
    u = 100 - 100 * len(x & y) / min(len(x), len(y))
    if u < 80: low.append(f'{a} vs {b}: {u:.1f}%')
check('uniqueness 80%', not low, '; '.join(low[:10]))

# 8. SEO table: one head term per page, none taken from a page that already wins it, served titles distinct
heads = collections.Counter()
for g in C['guides'].values(): heads[g['head'].lower()] += 1; heads[g['wk_head'].lower()] += 1
bad = [f'"{h}" used {n} times' for h, n in heads.items() if n > 1]
bad += [f'"{h}" already won by {C["existing_heads"][h]}' for h in heads if h in C.get('existing_heads', {})]
seo = {}
js = os.path.join('/tmp', f'gate_seo_{st}.mjs')   # Dec 9 2026 (Michigan): one file per state, so gates run at once by several agents do not overwrite each other's script
open(js, 'w').write('''import { readFileSync } from "node:fs";
import { loadAllMoves, freezeClock } from "%s/worker/test/lib/wkfixture.mjs";
const M = await import("%s/worker/src/index.js");
await loadAllMoves(); freezeClock();
const out = {};
for (const [k, f, path] of JSON.parse(process.argv[2])) {
  const U = "https://www.rallytakesthetrain.com" + path;
  const g = M.guideSeo(`<!DOCTYPE html><html lang="en-US"><head><title>x</title><meta name="description" content="x"><link rel="canonical" href="${U}"></head><body>${readFileSync(f, "utf8")}</body></html>`);
  out[k] = { title: (g.match(/<title>([^<]*)/) || [])[1], desc: (g.match(/<meta name="description" content="([^"]*)"/) || [])[1], h1: ((g.match(/<h1\\b[^>]*>([\\s\\S]*?)<\\/h1>/) || [])[1] || "").replace(/<[^>]+>/g, "") };
}
console.log(JSON.stringify(out));''' % (ROOT, ROOT))
try:
    arg = json.dumps([[k, os.path.join(D, g['file']), g['path']] for k, g in C['guides'].items()])
    seo = json.loads(subprocess.run(['node', js, arg], capture_output=True, text=True, timeout=180, cwd=os.path.join(ROOT, 'worker')).stdout.strip().splitlines()[-1])
except Exception as e: bad.append(f'could not run guideSeo: {e}')
first5 = collections.Counter()
for k, s in seo.items():
    t = html.unescape(s.get('title') or ''); h1 = C['guides'][k].get('h1') or html.unescape(s.get('h1') or '')
    if not h1: bad.append(f'{k}: no h1 in gate.json')
    if not 30 <= len(t) <= 70: bad.append(f'{k}: title length {len(t)}')
    place = C['guides'][k]['head'].lower().replace('christmas events', '').replace('things to do', '').strip()
    if place and place not in t.lower(): bad.append(f'{k}: title lacks "{place}"')
    first5[' '.join(h1.lower().split()[:5])] += 1
    if t and h1 and t.strip() == h1.strip(): bad.append(f'{k}: H1 equals title')
bad += [f'H1 opening "{f}" on {n} pages' for f, n in first5.items() if f and n > 1]
check('SEO table', not bad, '; '.join(bad[:12]))
for k, s in seo.items(): print(f'     {k}: {html.unescape(s.get("title") or "")} | H1 {C["guides"][k].get("h1", "")}')

# 9. indexing: new event pages noindexed, guides in no hold list
src = open(os.path.join(ROOT, 'worker/src/index.js'), encoding='utf-8').read()
noidx = re.search(r'var RTT_NOINDEX = new Set\(\[([\s\S]*?)\]\)', src); hold = re.search(r'var FLAGSHIP_HOLD = new Set\(\[([\s\S]*?)\]\)', src)
noidx = noidx.group(1) if noidx else ''; hold = hold.group(1) if hold else ''
bad = [f'{s} not in RTT_NOINDEX' for s in C.get('new_events', []) if s not in noidx]
bad += [f'{g["path"]} is held' for g in C['guides'].values() if g['path'] + '"' in noidx or g['path'] + '"' in hold]
check('indexing', not bad, '; '.join(bad[:8]))

# 10. merge map: every live town page in exactly one guide, and the Worker has the same map
seen = collections.Counter(t for ts in C.get('merge', {}).values() for t in ts)
bad = [f'{t} in {n} guides' for t, n in seen.items() if n > 1] + [f'{t} in no guide' for t in C.get('towns', []) if t not in seen]
bad += [f'{t} is not a live town page' for t in seen if t not in C.get('towns', [])]
for g, ts in C.get('merge', {}).items():
    for t in ts:
        if not re.search(r'["\']' + re.escape(t) + r'["\']', src): bad.append(f'{t} missing from the Worker map')
check('merge map', not bad, '; '.join(bad[:12]))

# 11. phone check on the drafts (written after the drafts exist)
pf = os.path.join(D, 'phone.json')
if os.path.exists(pf):
    P = json.load(open(pf)); bad = []
    for p, runs in P.items():
        for r in runs:
            if r.get('cls', 1) >= 0.1 or r.get('wide', 1) or r.get('small'): bad.append(f'{p}: {r}')
    want = [g['path'] for g in C['guides'].values()]
    bad += [f'{p} not measured' for p in want if p not in P]
    check('phone', not bad, '; '.join(bad[:8]))
else:
    check('phone', False, 'phone.json missing (run the phone check on the drafts)')

n = sum(1 for _, ok, _ in results if not ok)
print(f'\n{len(results) - n} of {len(results)} checks pass')
sys.exit(1 if n else 0)
