import re, sys
# folder city-slug ST Title old-slug
CITIES = [l.split('|') for l in open('/home/claude/batch/batch4_done.txt').read().strip().splitlines()]
repo = '/home/claude/stridematt/sitemaps'
T = open(repo + '/tools/moves/batch2-az-pa-sd.sql').read()
blk = T[T.index('-- Phoenix'):T.index('-- Philadelphia')]
out = ['-- Dec 3 2026: batch 4 flagships move to their state collections (one run).',
       '-- Run once:  npx wrangler d1 execute rally-events --remote --file tools/moves/batch4.sql', '']
for folder, city, st, title, old in CITIES:
    b = blk.replace('-- Phoenix', '-- ' + title).replace('/christmas-events/phoenix-az', '/christmas-events/' + old)
    b = b.replace('arizona-events/phoenix', f'{folder}/{city}').replace("'arizona-events'", f"'{folder}'")
    b = b.replace("'Phoenix'", "'" + title.replace("'", "''") + "'").replace('US-AZ/phoenix', f'US-{st}/{city}')
    assert 'phoenix' not in b.lower() and 'arizona' not in b, b
    out.append(b.rstrip() + '\n\n')
open(repo + '/tools/moves/batch4.sql', 'w').write('\n'.join(out))
# EXT_PAGES
p = repo + '/worker/src/index.js'; s = open(p).read()
m = re.search(r'var EXT_PAGES = new Set\(\[(.*?)\]\);', s); cur = re.findall(r'"([^"]+)"', m.group(1))
for folder, city, *_ in CITIES:
    x = f'/{folder}/{city}/best-christmas-activities'
    if x not in cur: cur.append(x)
s = s[:m.start()] + 'var EXT_PAGES = new Set([' + ', '.join('"' + x + '"' for x in cur) + ']);' + s[m.end():]
open(p, 'w').write(s)
# images-worker routes
w = repo + '/images-worker/wrangler.toml'; t = open(w).read()
anchor = '  { pattern = "www.rallytakesthetrain.com/pennsylvania-events/*", zone_name = "rallytakesthetrain.com" },'
for folder in dict.fromkeys(c[0] for c in CITIES):
    line = f'  {{ pattern = "www.rallytakesthetrain.com/{folder}/*", zone_name = "rallytakesthetrain.com" }},'
    if f'/{folder}/*"' not in t: t = t.replace(anchor, anchor + '\n' + line); anchor = line
open(w, 'w').write(t)
print(len(CITIES), 'cities;', len(cur), 'EXT_PAGES')
