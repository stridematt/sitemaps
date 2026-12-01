"""List every international city page the Worker formats, with whether it has a /this-weekend page.
Writes live_list.json for live_sweep.js. Usage: python3 tools/intl/live_list.py > /tmp/live_list.json"""
import re, json, os
REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
s = open(os.path.join(REPO, 'worker/src/index.js')).read()
lists = {}
for m in re.finditer(r'var (MD_PAGES_[A-Z_]+) = (?:new Set\()?(\[[^\]]*\])', s):
    lists[m.group(1)[9:]] = json.loads(m.group(2))
nowk = set()
for m in re.finditer(r'for \(const p of (\[[^\]]*\])\) MD_NO_WK\.add\(p\);', s): nowk |= set(json.loads(m.group(1)))
for m in re.finditer(r'MD_NO_WK\.add\("([^"]+)"\)', s): nowk.add(m.group(1))
for m in re.finditer(r'for \(const p of (\[[^\]]*\])\) MD_PAGES\.add\(p\);', s):
    try: arr = json.loads(m.group(1))
    except ValueError: continue   # a variable, not a literal list
    for p in arr:
        if not any(p in v for v in lists.values()): lists.setdefault('EXTRA', []).append(p)
print(json.dumps([[c, p, p not in nowk] for c, v in lists.items() for p in v]))
