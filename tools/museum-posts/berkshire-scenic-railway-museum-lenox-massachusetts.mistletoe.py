"""Dec 9 2026 (Matt: use the train's FareHarbor name): 'Mistletoe cabaret train' becomes 'Mistletoe Magic' everywhere on the
Berkshire Scenic guide. Reads <slug>.html (the published body), keeps <slug>.prev-mistletoe.html, writes <slug>.html."""
import hashlib, os, re, shutil
here = os.path.dirname(os.path.abspath(__file__)); slug = 'berkshire-scenic-railway-museum-lenox-massachusetts'
p = os.path.join(here, slug + '.html'); shutil.copyfile(p, os.path.join(here, slug + '.prev-mistletoe.html'))
s = src = open(p).read()
def rep(old, new, count=1):
    global s
    n = s.count(old); assert n == count, (n, old[:100]); s = s.replace(old, new)
rep('>The Mistletoe cabaret train on FareHarbor', '>Mistletoe Magic on FareHarbor')
rep('The Mistletoe cabaret train has vocalists', 'Mistletoe Magic has vocalists')
rep('What are the Mistletoe cabaret train and Silent Night on the R', 'What are Mistletoe Magic and Silent Night on the R', 2)
rep('"name": "Mistletoe Magic cabaret train', '"name": "Mistletoe Magic')
rep('mistletoe-magic-adams">Mistletoe cabaret train in Adams: our full guide', 'mistletoe-magic-adams">Mistletoe Magic in Adams: our full guide')
rep('mistletoe-magic-adams">Mistletoe cabaret train', 'mistletoe-magic-adams">Mistletoe Magic', 4)
rep('<h3>Mistletoe cabaret train', '<h3>Mistletoe Magic')
assert not re.search(r'Mistletoe [Cc]abaret', s), re.findall(r'.{40}Mistletoe [Cc]abaret.{20}', s)
for m in re.finditer(r'<script type="application/ld\+json">([\s\S]*?)</script>', s):
    __import__('json').loads(m.group(1))
open(p, 'w').write(s)
print('prev', hashlib.sha256(src.encode()).hexdigest(), 'new', hashlib.sha256(s.encode()).hexdigest())
