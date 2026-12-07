"""Build a flagship city's new stored post HTML from its old stored HTML and sections_final.json.
usage: python3 assemble.py <old_stored.html> <sections_final.json> <old_path> <new_path> <City> <out.html> [today]"""
import json, re, sys, html as H
old_f, sec_f, OLD, NEW, CITY, out_f = sys.argv[1:7]
TODAY = sys.argv[7] if len(sys.argv) > 7 else None
h = open(old_f, encoding='utf-8').read()
S = json.load(open(sec_f, encoding='utf-8'))
CSS = open('/home/claude/batch/const_css.html', encoding='utf-8').read()
log = []
def need(cond, msg):
    if not cond: raise SystemExit('FAIL: ' + msg)
def sect_end(s, start):
    d = 0
    for m in re.finditer(r'<(/?)section\b', s[start:]):
        d += -1 if m.group(1) else 1
        if d == 0: return start + m.end() + 1 if s[start + m.end()] == '>' else s.index('>', start + m.end()) + 1
    return -1
def cut_tag(s, start, tag):
    d = 0
    for m in re.finditer(r'<(/?)' + tag + r'\b', s[start:]):
        d += -1 if m.group(1) else 1
        if d == 0: return s.index('>', start + m.start()) + 1
    return -1
n0 = len(re.findall(r'<section class="rtt-pe-ride', h))
# 1. lede + css + how
m = re.search(r'<p class="rtt-post__lede"[^>]*>[\s\S]*?</p>', h); need(m, 'lede')
h = h[:m.start()] + S['lede'] + CSS + S['how'] + h[m.end():]
# 2. days + trains after nav#rtt-big
i = h.find('<nav id="rtt-big"'); need(i > 0, 'rtt-big'); j = cut_tag(h, i, 'nav')
h = h[:j] + S['days'] + S['trains'] + h[j:]
# 3. drop host boxes, town labels, drive-home story, share image
h, k = re.subn(r'<aside class="rtt-host[\s\S]*?</aside>', '', h); log.append(f'host aside {k}')
i = h.find('<p class="rtt-hostline"')
if i > 0:
    j = h.find('</p>', i) + 4; h = h[:i] + h[j:]; log.append('hostline 1')
h, k = re.subn(r'\n?<p class="rtt-fp__town"[^>]*>[^<]*</p>', '', h); log.append(f'town labels {k}')
i = h.find('<h2 id="bring-it-home">')
if i > 0:
    j = min(x for x in [h.find('<div class="rtt-soon">', i), h.find('<section', i), h.find('<h2', i + 5), h.find('<style', i)] if x > 0)
    log.append(f'drive-home {j-i}'); h = h[:i] + h[j:]
h, k = re.subn(r'\n?<figure class="rtt-shareimg"[\s\S]*?</figure>', '', h); log.append(f'shareimg {k}')
# 4. break + calm before the near section; rename heading
m = re.search(r'<section class="h"><h2>Christmas events (?:in ' + re.escape(CITY) + r' suburbs|near ' + re.escape(CITY) + r')</h2>', h)
if m:
    h = h[:m.start()] + S['break'] + S['calm'] + h[m.start():]
    h = h.replace(f'<h2>Christmas events in {CITY} suburbs</h2>', f'<h2>Christmas events near {CITY}</h2>')
else:
    i = h.find('<p class="rtt-xafter"')
    if i < 0: i = h.find('<h2 id="more-cities">')
    need(i > 0, 'xafter')
    near = f'<section class="h"><h2>Christmas events near {CITY}</h2>{S["near_links"]}</section>'
    h = h[:i] + S['break'] + S['calm'] + near + h[i:]; log.append('made near section')
# 5. history: replace the old rtt-soon block
i = h.find('<div class="rtt-soon">'); need(i > 0, 'rtt-soon')
j = h.find('</section></div>', h.find('<h3>Sources</h3>', i)); need(j > 0, 'soon end')
old_hist = h[i:j + 16]
old_q = [H.unescape(re.sub('<[^>]+>', '', q)).strip() for q in re.findall(r'<summary[^>]*>([\s\S]*?)</summary>', old_hist)]
h = h[:i] + S['hist'] + h[j + 16:]
# 6. new cards in date order
def first_date(card):
    c = re.search(r'data-cal="([^"]*)"', card)
    try: return json.loads(H.unescape(c.group(1)))['d'][0][0]
    except Exception: return '9999'
free_sec = h.find('rtt-fp__h--free'); paid = h.find('id="paid-events"')
for cid, card in S['newcards'].items():
    need(f'id="{cid}"' not in h, 'dup card ' + cid)
    fl = (re.search(r'data-xf-fl="([^"]*)"', card) or [None, ''])[1]
    is_free = bool(re.search(r'\bfree\b', fl)); d0 = first_date(card)
    free_sec = h.find('rtt-fp__h--free'); paid = h.find('id="paid-events"')
    lo, hi = (free_sec, paid if paid > 0 else len(h)) if is_free and free_sec > 0 else (paid if paid > 0 else free_sec, len(h))
    at = -1; last = -1
    for mm in re.finditer(r'<section class="rtt-pe-ride[^"]*" id="([^"]+)"[^>]*>', h[lo:hi]):
        p = lo + mm.start(); last = p
        if first_date(mm.group(0)) > d0: at = p; break
    if at < 0: at = sect_end(h, last)
    h = h[:at] + '\n\n' + card + '\n\n' + h[at:]
# 7. move: rewrite own path (not the today page)
h = re.sub(re.escape(OLD) + r'(?![a-z0-9/-])', NEW, h)
# 8. JSON-LD: new Event nodes, #events list, history FAQ, dates
def ld_fix(body):
    j = json.loads(body); g = j['@graph']
    ids = {x.get('@id') for x in g}
    for n in S.get('newld', []):
        if n['@id'] in ids:
            g[:] = [x for x in g if x.get('@id') != n['@id']]; log.append('replaced node ' + n['@id'].split('#')[1])
        g.append(n)
    for x in g:
        if x.get('@id', '').endswith('#events') and isinstance(x.get('itemListElement'), list):
            L = x['itemListElement']
            have = {(li.get('item') or {}).get('@id') for li in L}
            for n in S.get('newld', []):
                if n['@id'] not in have: L.append({'@type': 'ListItem', 'position': len(L) + 1, 'item': {'@id': n['@id']}, 'url': n['url']})
            if 'numberOfItems' in x: x['numberOfItems'] = len(L)
        if x.get('@type') == 'FAQPage':
            keep = [q for q in x['mainEntity'] if H.unescape(q.get('name', '')).strip() not in old_q]
            log.append(f'faq: removed {len(x["mainEntity"]) - len(keep)} old history q, added {len(S["histfaq_ld"])}')
            x['mainEntity'] = S['histfaq_ld'] + keep
        if TODAY and x.get('@type') == 'BlogPosting':
            x['datePublished'] = TODAY; x['dateModified'] = TODAY
    return json.dumps(j, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
done = [0]
def rep(mm):
    if done[0]: return mm.group(0)
    try: json.loads(mm.group(2))
    except Exception: return mm.group(0)
    if '"BlogPosting"' not in mm.group(2): return mm.group(0)
    done[0] = 1; return mm.group(1) + ld_fix(mm.group(2)) + mm.group(3)
h = re.sub(r'(<script type="application/ld\+json">)([\s\S]*?)(</script>)', rep, h)
need(done[0], 'main LD')
# 9. sources + planning LD at the end
h = h + S['src'] + S['planld']
# checks
for b in re.findall(r'<script type="application/ld\+json"[^>]*>([\s\S]*?)</script>', h): json.loads(b)
n1 = len(re.findall(r'<section class="rtt-pe-ride', h))
need(n1 == n0 + len(S['newcards']), f'cards {n0}+{len(S["newcards"])} != {n1}')
need(OLD + '"' not in h and OLD + '#' not in h, 'old path left')
for a in set(re.findall(r'href="#(ev-[^"]+)"', h)):
    if f'id="{a}"' not in h: log.append('dangling #' + a)
open(out_f, 'w', encoding='utf-8').write(h)
print(f'ok {len(h)} bytes, cards {n0}->{n1}; ' + '; '.join(log))
