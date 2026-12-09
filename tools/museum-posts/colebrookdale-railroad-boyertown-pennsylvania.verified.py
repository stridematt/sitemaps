import re, json, hashlib
cur = open('cur.html').read()
orig = open('/home/claude/museum-work/colebrookdale-railroad-boyertown-pennsylvania/orig.html').read()
tpl = open('template.html').read()
NAME = 'Colebrookdale Railroad'
vf = tpl.replace('{NAME}', NAME).replace('{INK}', 'DEC 8 2026').replace('{ISO}', '2026-12-08').replace('{DATE}', 'December 8, 2026')
assert '{' + 'NAME}' not in vf and vf.count('<aside class="rtt-vf"') == 1
b = cur
def once(s, old, new):
    assert s.count(old) == 1, (old[:80], s.count(old))
    return s.replace(old, new)
# 1. top panel badge
tag = '<a class="rtt-mu-tag rtt-mu-tag--vf" href="#verified"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.3l2.3 2.2L9.6 3.6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Museum verified</a>'
b = once(b, '<p class="rtt-mu-badges">', '<p class="rtt-mu-badges">' + tag)
# 2. certificate after the badges row, before highlights
i = b.find('<p class="rtt-mu-badges">'); j = b.find('</p>', i) + 4
assert b[j:j+len('<ul class="rtt-mp-hl"')] == '<ul class="rtt-mp-hl"', b[j:j+40]
b = b[:j] + vf + b[j:]
# 3. coloring book button (style + link) from the original, after the passport button
k = orig.find('id="coloringbooks"'); a = orig.rfind('<a', 0, k); st = orig.rfind('<style', 0, a); e = orig.find('</a>', k) + 4
cb = orig[st:e]
assert cb.count('<style') == 1 and 'rtt-mp-cb' in cb[:60] and cb.count('<a ') == 1
pas = '<span class="rtt-mu-pass__t">We&rsquo;ve been here</span></button>'
b = once(b, pas + '<span class="rtt-hx-share">', pas + cb + '<span class="rtt-hx-share">')
# 4. kids box: Rally's coloring book card, without the book pitch or Amazon button
ko = orig.find('<div class="kz-rally">'); ke = orig.find('<details class="kz-src">', ko)
kz = orig[ko:ke]
kz = once(kz, '<h2 data-say>I ride a train in my book, too!</h2>', '<h2 data-say>Color the Colebrookdale trains at home</h2>')
kz = re.sub(r'(<p data-say>).*?(</p>)', r'\1Here is a coloring book made just for the Colebrookdale Railroad. Print it out, grab your crayons and color the old cars rolling through the Secret Valley after your ride.\2', kz, count=1, flags=re.S)
kz = once(kz, '<a class="kz-btn kz-btn--ghost" href="https://www.amazon.com/dp/B0BLJG8VKL" target="_blank" rel="noopener">Get the book</a>', '')
assert 'amazon' not in kz.lower() and 'in my book' not in kz
b = once(b, '</section></div><details class="kz-src">', '</section></div>' + kz + '<details class="kz-src">')
# 5. JSON-LD: WebPage reviewed by the operator, per the verified standard
U = 'https://www.rallytakesthetrain.com/museums/colebrookdale-railroad-boyertown-pennsylvania'
assert ('"@id": "%s#operator"' % U) in b
b = once(b, '"dateModified": "2026-12-08", "lastReviewed": "2026-12-08", ', '"dateModified": "2026-12-08", "lastReviewed": "2026-12-08", "publishingPrinciples": "https://www.rallytakesthetrain.com/museums/museum-verified", "reviewedBy": {"@id": "%s#operator"}, ' % U)
for L in re.findall(r'<script type="application/ld\+json"[^>]*>(.*?)</script>', b, re.S): json.loads(L)
open('new.html', 'w').write(b)
print(len(cur), len(b), hashlib.sha256(b.encode()).hexdigest()[:16])
for w in ['rtt-s1', 'rtt-look-inside', 'amazon.com', 'barnesandnoble', 'Bring Rally along', 'in my book', '—', '–']:
    print(w, b.count(w))
print('exclam in added text:', '!' in kz.split('<p data-say>')[1].split('</p>')[0])
