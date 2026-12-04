"""Import every product that appears on the site's own gift pages into gift_items.

Inputs : page_items.psv, page_items_2.psv   asin|name|age_lo|age_hi|section   (scraped from the live pages, Dec 4 2026)
Output : page_items.sql  (INSERT OR IGNORE, so Kelsey's curated rows are never touched)

Rules
- curated=0: these are products that already sit on our pages, but Kelsey has not written about them.
  Search ranks curated rows first and only curated rows get the "Kelsey's pick" badge.
- No price is stored. Sale prices on the Black Friday pages are stale and Amazon limits stored price data.
- Home decor (trees, lights, wreaths...) is stored with ages 18 to 99 so it never shows up in a kid's age search.
- Advent calendars and kid-sized trees/train sets are stored as category 'advent', ages 3 to 10.
"""
import json, re, sys, os
here = os.path.dirname(os.path.abspath(__file__))
V = json.load(open(os.path.join(here, 'tag_vocab.json')))
SKIP = re.compile(r'cards against humanity', re.I)

def q(s): return "NULL" if s is None else "'" + str(s).replace("'", "''") + "'"

KEYS = [  # (regex on title + section, normalized category)
 (r'advent|felt christmas tree|train set', 'advent'),
 (r'\bbook|story|reader|little golden|dog man|mad libs|bob books|box set|collection', 'books'),
 (r'train|railway|brio|thomas', 'trains'),
 (r'snap circuits|chemistry|science|stem|coding|botley|microscope|gravitrax|marble run|rock tumbler|crystal|dig kit|geosafari|kidnocular|terrarium|magic kit|leapfrog|vtech|learning resources', 'stem'),
 (r'crayola|play-?doh|craft|paint|art |easel|sticker|kinetic sand|scribble|foil|sculpt|bead kit|jewelry|sewing|spirograph|watercolor|water wow|color wonder|doodle', 'art'),
 (r'scooter|trike|ride-on|push car|water table|splash|rocket|dart|blaster|stomp|popdarts|outdoor|roller coaster|hopper|stepping stones|bug catching|camping|nerf|go-kart', 'outdoor'),
 (r'game|uno|catan|monopoly|clue|candy land|chutes|yahtzee|connect 4|twister|scrabble|battleship|sorry|trouble|dice|cards?\b|bananagrams|kanoodle|dutch blitz|sequence|puzzle|jigsaw|ravensburger|eye found it', 'games'),
 (r'plush|squishmallow|furby|stuffed|bumbumz|care bears|pillow pets|gund|snackles|fuggler|micromallows', 'plush'),
 (r'doll|barbie|american girl|lol surprise|pretend|kitchen|oven|dishwasher|play food|market set|playset|dress-up|tea party|monster high|rainbow high|moana|princess', 'pretend'),
 (r'lego|magna|picasso|mega bloks|building|blocks|tiles|playmobil|gears', 'building'),
 (r'music|guitar|yoto|toniebox|tunes|piano', 'music'),
 (r'truck|\bcars?\b|vehicle|transformers|tricycle|\bsuv\b|hot wheels|bulldozer|plane', 'vehicles'),
 (r'action figure|figure|spidey|star wars|tamagotchi|my little pony|buzz lightyear|villainous|bluey', 'characters'),
 (r'knife set|gardening|fine motor|green toys|bathtub|car wash|farm', 'pretend'),
 (r'herd mentality|gravity maze|prisoner of azkaban', 'games'),
]
def cat_for(title, sec):
    s = sec.strip().lower()
    if s == 'decor': return 'decor'
    if s == 'advent': return 'advent'
    if s in ('books', 'stocking', 'games', 'outdoor', 'art', 'stem', 'trains'):
        return {'stocking': 'stocking'}.get(s, s)
    t = (title + ' ' + sec).lower()
    for rx, c in KEYS:
        if re.search(rx, t): return c
    return None

def ages(lo, hi, sec):
    if lo and hi: return int(lo), int(hi)
    m = re.search(r'ages? (\d+) and (\d+)', sec)
    if m: return max(1, int(m.group(1)) - 0), min(10, int(m.group(2)) + 0)
    return 2, 8   # "Just added" items carry no age on the page

def tags(title, cat):
    txt = (title + ' ' + (cat or '')).lower(); out = {}
    for tag, words in V.items():
        w = 0
        for word in words:
            c = len(re.findall(r'(?<![a-z])' + re.escape(word) + r'(?![a-z])', txt))
            if c: w += min(c, 3)
        if w: out[tag] = round(min(w, 6) / 2, 1)
    if cat and cat not in ('decor',): out[cat] = max(out.get(cat, 0), 2.5)
    return out

rows, seen = [], set()
for f in ('page_items.psv', 'page_items_2.psv'):
    for line in open(os.path.join(here, f), encoding='utf-8'):
        line = line.rstrip('\n')
        if not line: continue
        asin, name, lo, hi, sec = (line.split('|') + [''] * 5)[:5]
        if asin in seen or SKIP.search(name): continue
        seen.add(asin)
        cat = cat_for(name, sec)
        if cat == 'decor': a, b = 18, 99
        elif cat == 'advent' and not (lo and hi): a, b = 3, 10
        else: a, b = ages(lo, hi, sec)
        rows.append((asin, name.strip(), cat, a, b))

out = ["-- Products found on the site's own gift pages that were not in gift_items. curated=0, no prices."]
asins = ",".join(q(r[0]) for r in rows)
out.append("DELETE FROM gift_fts WHERE asin IN (%s) AND asin NOT IN (SELECT asin FROM gift_items WHERE curated=1);" % asins)
for asin, name, cat, a, b in rows:
    out.append("INSERT OR IGNORE INTO gift_items(asin,title,category,age_min,age_max,curated,active) VALUES(%s,%s,%s,%d,%d,0,1);" % (q(asin), q(name), q(cat), a, b))
    for t, w in tags(name, cat).items():
        out.append("INSERT OR IGNORE INTO gift_tags(asin,tag,weight) VALUES(%s,%s,%s);" % (q(asin), q(t), w))
    out.append("INSERT INTO gift_fts(asin,title,brand,best_for,description,kelsey_take) SELECT %s,%s,NULL,NULL,NULL,NULL WHERE EXISTS (SELECT 1 FROM gift_items WHERE asin=%s AND curated=0);" % (q(asin), q(name), q(asin)))
open(os.path.join(here, 'page_items.sql'), 'w', encoding='utf-8').write("\n".join(out) + "\n")
from collections import Counter
print(len(rows), 'products;', Counter(r[2] for r in rows).most_common())
