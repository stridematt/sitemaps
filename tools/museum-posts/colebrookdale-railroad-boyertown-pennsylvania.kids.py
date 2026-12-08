# Colebrookdale v3: the Dec 8 agent page exactly as designed, plus the original kids version (toggle, Rally's Train
# Explorer, kids prompt, kids structured data). Matt, Dec 8 3:02 pm: "it was good but just needed kids section".
import re, json, sys
W = '/home/claude/museum-work/colebrookdale-railroad-boyertown-pennsylvania/'
o = open(W + 'orig.html').read()
n = open('/home/claude/wt-cbdl/tools/museum-posts/colebrookdale-railroad-boyertown-pennsylvania.html').read()
a = o.find('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">')
top = o[:a]
ks = top.find('</nav>') + len('</nav>')           # kids pieces start right after the breadcrumb
scripts = [m for m in re.finditer(r'<script>.*?</script>', top, re.S)]
kid_js = [m for m in scripts if "getElementById('rtt-kids')" in m.group(0)][0]
ke = kid_js.end()
kids = top[ks:ke]
assert kids.count('id="rtt-mode"') == 1 and kids.count('id="rtt-kids"') == 1 and 'rtt-mp-panel' not in kids and 'rtt-s1' not in kids, 'kids slice wrong'
cta = re.search(r'<div class="rtt-mp-kidcta">.*?</div>', o, re.S).group(0)

b = n
first = '<div class="rtt-post rtt-mu-page rtt-mp" id="rtt-mp-colebrookdale-railroad-boyertown-pennsylvania"'
assert b.count(first) == 1
b = b.replace(first, '<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-top" id="rtt-mp-colebrookdale-railroad-boyertown-pennsylvania"', 1)
ni = b.find('</nav>') + len('</nav>')
b = b[:ni] + kids + b[ni:]
assert b.count('<div class="rtt-post rtt-mu-page rtt-mp cbx-page">') == 1
b = b.replace('<div class="rtt-post rtt-mu-page rtt-mp cbx-page">', '<div class="rtt-post rtt-mu-page rtt-mp cbx-page rtt-mp-adult">', 1)
ti = b.find('</nav>', b.find('<nav class="rtt-post__toc"')) + len('</nav>')
b = b[:ti] + cta + b[ti:]

# kids structured data from the original page
og = json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', o, re.S).group(1))['@graph']
kid_nodes = [x for x in og if x.get('@id', '').split('#')[-1].startswith('kids')]
lm = re.search(r'<script type="application/ld\+json">(.*?)</script>', b, re.S)
g = json.loads(lm.group(1))
have = {x.get('@id') for x in g['@graph']}
g['@graph'] += [x for x in kid_nodes if x.get('@id') not in have]
assert not any(x.get('@type') == 'Event' for x in g['@graph'])
b = b[:lm.start(1)] + json.dumps(g, ensure_ascii=False).replace('</', '<\\/') + b[lm.end(1):]
open(W + 'v3.html', 'w').write(b)
print('ok', len(b), 'kids nodes', [x['@type'] for x in kid_nodes])
