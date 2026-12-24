#!/usr/bin/env python3
"""Apply edit ops to a stored guide page (simulation of the in-browser __ops helper).

    python3 apply_ops.py q/<slug>.html ops/<slug>.json out/<slug>.html

ops is a JSON list. Each op is one of:
  {"find": "plain text", "replace": "plain text"}   replace in visible HTML (outside <script>) AND in every JSON-LD
                                                    string. "" drops it. Matching ignores tags between words and
                                                    treats ' ’ &#x27; alike. Every occurrence is replaced.
                                                    "min"/"max" (optional) bound the visible match count (default 1..99).
  {"dropLi": "plain text"}                          remove the <li> that holds this text (visible only)
  {"dropFaq": "question text"}                      remove the visible <details> with this summary AND the FAQPage question
  {"ldDropName": "text"}                            remove any JSON-LD array element whose name (or item.name) contains text
A visible replacement must not cut through a tag pair: such an op is refused (reported as "unbalanced").
Prints a JSON report: per op the visible and JSON-LD match counts, and errors."""
import html as H, json, re, sys

TAG = r'(?:<[^>]+>)*'
WS = r'(?:\s|&nbsp;|<[^>]+>)+'

def vpat(s):
    out = []
    for ch in s:
        if ch.isspace():
            if out and out[-1] == WS: continue
            out.append(WS); continue
        if ch in "'’‘": c = r"(?:'|’|‘|&#x27;|&#39;|&rsquo;|&lsquo;)"
        elif ch == '&': c = r'(?:&amp;|&)'
        elif ch in '"“”': c = r'(?:"|&quot;|“|”)'
        elif ch == '<': c = '&lt;'
        elif ch == '>': c = '&gt;'
        else: c = re.escape(ch)
        out.append(c + TAG)
    p = ''.join(out)
    if p.endswith(TAG): p = p[:-len(TAG)]
    return p

def jpat(s):
    out = []
    for ch in s:
        if ch.isspace():
            if out and out[-1] == r'\s+': continue
            out.append(r'\s+'); continue
        if ch in "'’‘": out.append(r"(?:'|’|‘)")
        elif ch in '"“”': out.append(r'(?:"|“|”)')
        else: out.append(re.escape(ch))
    return ''.join(out)

def esc(t): return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

def tidy_v(h):
    h = re.sub(r'[ \t]{2,}', ' ', h)
    h = re.sub(r' +([.,;:])', r'\1', h)
    return h

def tidy_j(s):
    s = re.sub(r'\s{2,}', ' ', s); s = re.sub(r' +([.,;:])', r'\1', s); return s.strip()

def balanced(frag):
    st = []
    for m in re.finditer(r'<(/?)([a-zA-Z0-9]+)\b[^>]*?(/?)>', frag):
        close, name, selfc = m.group(1), m.group(2).lower(), m.group(3)
        if selfc or name in ('br', 'img', 'hr', 'input', 'meta', 'link', 'wbr', 'source'): continue
        if close:
            if not st or st[-1] != name: return False
            st.pop()
        else: st.append(name)
    return not st

SCRIPT = re.compile(r'(<script\b[^>]*>)([\s\S]*?)(</script>)')

def split(h):
    """yield (is_script, text) chunks"""
    parts, i = [], 0
    for m in SCRIPT.finditer(h):
        parts.append([False, h[i:m.start()]]); parts.append([True, m.group(0)]); i = m.end()
    parts.append([False, h[i:]]); return parts

def ld_apply(h, fn):
    def sub(m):
        o, body, c = m.groups()
        if 'ld+json' not in o: return m.group(0)
        try: J = json.loads(body)
        except Exception: return m.group(0)
        before = json.dumps(J, ensure_ascii=False, sort_keys=True)
        fn(J)
        if json.dumps(J, ensure_ascii=False, sort_keys=True) == before: return m.group(0)
        return o + json.dumps(J, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c') + c
    return SCRIPT.sub(sub, h)

def walk_strings(o, f):
    if isinstance(o, list):
        for i, x in enumerate(o):
            if isinstance(x, str): o[i] = f(x)
            else: walk_strings(x, f)
    elif isinstance(o, dict):
        for k, x in list(o.items()):
            if isinstance(x, str) and k not in ('@id', '@type', 'url', 'sameAs', 'image', '@context'): o[k] = f(x)
            else: walk_strings(x, f)

def apply(h, ops):
    rep = []
    for op in ops:
        r = {'op': op}
        if 'find' in op:
            P = re.compile(vpat(op['find'])); new = esc(op.get('replace', ''))
            parts = split(h); n = 0; bad = 0
            for p in parts:
                if p[0]: continue
                def s(m):
                    nonlocal n, bad
                    if not balanced(m.group(0)): bad += 1; return m.group(0)
                    n += 1; return new
                p[1] = P.sub(s, p[1])
            cnt = [0]
            JP = re.compile(jpat(op['find']))
            def jf(x):
                y, k = JP.subn(op.get('replace', ''), x)
                if k: cnt[0] += k; y = tidy_j(y)
                return y
            h2 = ''.join(x[1] for x in parts)
            h2 = ld_apply(h2, lambda J: walk_strings(J, jf))
            r.update(vis=n, ld=cnt[0])
            if bad: r['unbalanced'] = bad
            mn, mx = op.get('min', 1), op.get('max', 99)
            if not (mn <= n <= mx) and not (n == 0 and cnt[0] and op.get('ldOnly')):
                if not (n == 0 and cnt[0] > 0 and mn <= 1): r['err'] = f'visible matches {n}'
            if n == 0 and cnt[0] == 0: r['err'] = 'no match'
            h = tidy_v(h2) if (n or cnt[0]) else h
        elif 'dropLi' in op:
            P = re.compile(vpat(op['dropLi'])); parts = split(h); n = 0
            for p in parts:
                if p[0]: continue
                while True:
                    m = P.search(p[1])
                    if not m: break
                    t = p[1]; a = t.rfind('<li', 0, m.start())
                    while a >= 0 and not re.match(r'<li[\s>]', t[a:a+4]): a = t.rfind('<li', 0, a)
                    e = t.find('</li>', m.end())
                    if a < 0 or e < 0 or not balanced(t[a:e+5]): r['err'] = 'li not found or unbalanced'; break
                    p[1] = t[:a] + t[e+5:]; n += 1
            h = ''.join(x[1] for x in parts); r['vis'] = n
            if not n: r['err'] = r.get('err', 'no match')
        elif 'dropFaq' in op:
            q = op['dropFaq']; P = re.compile(r'<details\b[^>]*>\s*<summary\b[^>]*>\s*' + vpat(q) + r'\s*</summary>[\s\S]*?</details>')
            parts = split(h); n = 0
            for p in parts:
                if not p[0]: p[1], k = P.subn('', p[1]); n += k
            h = ''.join(x[1] for x in parts); cnt = [0]; JP = re.compile('^' + jpat(q) + '$')
            def f(J):
                def w(o):
                    if isinstance(o, list): [w(x) for x in o]
                    elif isinstance(o, dict):
                        if o.get('@type') == 'FAQPage' and isinstance(o.get('mainEntity'), list):
                            k = len(o['mainEntity']); o['mainEntity'] = [x for x in o['mainEntity'] if not (isinstance(x, dict) and JP.match((x.get('name') or '').strip()))]; cnt[0] += k - len(o['mainEntity'])
                        for x in o.values(): w(x)
                w(J)
            h = ld_apply(h, f); r.update(vis=n, ld=cnt[0])
            if not n and not cnt[0]: r['err'] = 'no match'
        elif 'ldDropName' in op:
            t = op['ldDropName']; JP = re.compile(jpat(t)); cnt = [0]
            def nm(x):
                if not isinstance(x, dict): return ''
                s = x.get('name') or ''
                if isinstance(x.get('item'), dict): s += ' ' + (x['item'].get('name') or '')
                return s
            def f(J):
                def w(o):
                    if isinstance(o, list):
                        k = len(o); o[:] = [x for x in o if not JP.search(nm(x))]; cnt[0] += k - len(o)
                        if o and all(isinstance(x, dict) and x.get('@type') == 'ListItem' for x in o):
                            for i, x in enumerate(o): x['position'] = i + 1
                        for x in o: w(x)
                    elif isinstance(o, dict):
                        for x in o.values(): w(x)
                        if isinstance(o.get('itemListElement'), list) and isinstance(o.get('numberOfItems'), int): o['numberOfItems'] = len(o['itemListElement'])
                w(J)
            h = ld_apply(h, f); r['ld'] = cnt[0]
            if not cnt[0]: r['err'] = 'no match'
        else: r['err'] = 'unknown op'
        rep.append(r)
    # empty containers left behind
    empties = re.findall(r'<(p|li|dd|span|strong)\b[^>]*>\s*</\1>', h)
    return h, rep, empties

if __name__ == '__main__':
    h = open(sys.argv[1], encoding='utf8').read(); ops = json.load(open(sys.argv[2], encoding='utf8'))
    h0 = h
    e0 = len(re.findall(r'<(p|li|dd|span|strong)\b[^>]*>\s*</\1>', h0))
    h, rep, empties = apply(h, ops)
    open(sys.argv[3], 'w', encoding='utf8').write(h)
    print(json.dumps({'errors': [r for r in rep if 'err' in r or 'unbalanced' in r], 'applied': len(rep), 'new_empty_elements': len(empties) - e0}, ensure_ascii=False, indent=1))
