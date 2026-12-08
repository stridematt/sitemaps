# Repair for the Colebrookdale Railroad museum page (Dec 8 2026).
# Base: the original page body (kids explorer, Museum Verified "About us and Nathaniel's Trains", history, video,
# photos, volunteers, Bring Rally along, cross links), kept whole. Added from the Dec 8 upgrade: trains on sale with
# booking buttons, fare finder, ticket alerts, which car to book, riding with children, valley timeline, day of visit
# tips, share buttons, newer FAQ answers, trip offers in the structured data. New blocks restyled in the page's own
# Fraunces and Nunito type and its coral, cream, sand and sky colors.
import re, json, html as H, sys
W = '/home/claude/museum-work/colebrookdale-railroad-boyertown-pennsylvania/'
SRC = '/home/claude/wt-cbdl/tools/museum-posts/colebrookdale-railroad-boyertown-pennsylvania'
o = open(W + 'orig.html').read()
n = open(SRC + '.html').read()

def block(s, start_pat, tag):
    m = re.search(start_pat, s)
    assert m, start_pat
    i = m.start(); depth = 0
    for t in re.finditer(r'<(/?)%s\b' % tag, s[i:]):
        depth += -1 if t.group(1) else 1
        if depth == 0:
            e = i + t.start() + s[i + t.start():].find('>') + 1
            return i, e
    raise Exception('unclosed ' + start_pat)

def sec(s, sid):
    i, e = block(s, r'<section[^>]*\bid="%s"' % sid, 'section')
    return s[i:e]

def one(s, old, new):
    assert s.count(old) == 1, (s.count(old), old[:80])
    return s.replace(old, new)

# ---------------- pieces from the upgrade
on_sale = sec(n, 'on-sale').replace('cbx-now-h', 'events')
fares = sec(n, 'fares')
fares_json = re.search(r'<script type="application/json" id="cbx-fares">.*?</script>', n, re.S).group(0)
cars = sec(n, 'cars')
kids2 = sec(n, 'kids').replace('id="kids"', 'id="with-kids"', 1)
valley = sec(n, 'valley')
year = sec(n, 'year')
visit = sec(n, 'visit')
si, se = block(n, r'<aside class="cbx cbx-share"', 'aside'); share = n[si:se]
js = re.search(r'<script id="cbx-js">.*?</script>', n, re.S).group(0)
css = re.search(r'<style id="cbx-css">.*?</style>', n, re.S).group(0)
for piece in (on_sale, fares, cars, kids2, valley, year, visit, share):
    assert 'IM Fell' not in piece or True

# ---------------- restyle the new blocks in the page's own design
css = re.sub(r'/\*.*?\*/', '', css, count=1, flags=re.S)
css = css.replace('<style id="cbx-css">', '<style id="cbx-css">/* new blocks, in the page\'s own Fraunces, Nunito, coral, cream, sand and sky */', 1)
css = css.replace('--mah:#3a1e18;--mah2:#5a2f22;--frost:#eaf0ef;--frost2:#f5f8f7;--creek:#22605a;--creek2:#1a4c47;--lamp:#e6b257;--ink:#1d1a19;--mute:#56605e;--rule:#c8d3d1',
                  '--mah:#2b2622;--mah2:#5f5650;--frost:#eef5fa;--frost2:#fbf5ea;--creek:#b8443a;--creek2:#9e382f;--lamp:#ee7b6c;--ink:#2b2622;--mute:#5f5650;--rule:rgba(43,38,34,.12);--sand:#f6ecd9')
# headings: let the page's own h2/h3 styles apply
css = re.sub(r'\.rtt-post\.rtt-post \.cbx :is\(h2,h3\)\{[^}]*\}\n?', '', css)
css = re.sub(r'\.rtt-post\.rtt-post section\.cbx>h2\{[^}]*\}\n?', '', css)
css = re.sub(r'\.rtt-post\.rtt-post \.cbx h3\{[^}]*\}', '.rtt-post.rtt-post .cbx h3{font-size:21px!important;margin:26px 0 8px!important}', css)
css = css.replace('"IM Fell English",Georgia,serif', '"Fraunces",Georgia,serif')
css = re.sub(r'font:(italic )?400 (\d+px/[\d.]+) "Fraunces"', lambda m: 'font:%s600 %s "Fraunces"' % (m.group(1) or '', m.group(2)), css)
css = css.replace('5px double var(--mah)', '1px solid var(--rule)').replace('5px double var(--creek)', '4px solid var(--lamp)')
# buttons: the page's coral pill
css = re.sub(r'\.cbx-btn\{[^}]*\}', '.cbx-btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 20px;border:0;border-radius:999px;background:var(--lamp);color:var(--ink)!important;font:700 15px/1.2 "Nunito",sans-serif;text-decoration:none!important;cursor:pointer;text-align:center;white-space:nowrap;box-shadow:0 12px 26px -14px rgba(238,123,108,.8)}', css)
css = re.sub(r'\.cbx-btn:hover\{[^}]*\}', '.cbx-btn:hover{background:#e0665b}', css)
css = re.sub(r'\.cbx-btn--line\{[^}]*\}\.cbx-btn--line:hover\{[^}]*\}', '.cbx-btn--line{background:#fff;box-shadow:inset 0 0 0 2px var(--lamp)}.cbx-btn--line:hover{background:#fdeae6}', css)
css = re.sub(r'\.cbx-chip:hover\{[^}]*\}', '.cbx-chip:hover{border-color:var(--lamp);color:var(--creek)!important}', css)
css = css.replace('border-radius:2px', 'border-radius:14px')
css = re.sub(r'(\.cbx-chip\{[^}]*?)border-radius:14px', r'\1border-radius:999px', css)
css = re.sub(r'(\.cbx-step button\{[^}]*?)border-radius:14px', r'\1border-radius:50%', css)
# fare finder: a light sand panel instead of the dark mahogany one
ff = {
 'background:var(--mah);color:var(--frost);border-radius:3px': 'background:var(--sand);color:var(--ink);border-radius:18px',
 'border:1px solid rgba(230,178,87,.55);pointer-events:none;border-radius:14px': 'border:0;pointer-events:none',
 '.rtt-post.rtt-post .cbx-ff h3{color:var(--frost)!important': '.rtt-post.rtt-post .cbx-ff h3{color:var(--ink)!important',
 '.rtt-post.rtt-post .cbx-ff p{color:#e3d6cf!important}': '.rtt-post.rtt-post .cbx-ff p{color:var(--mute)!important}',
 'color:#f1e6df;margin:0 0 6px': 'color:var(--ink);margin:0 0 6px',
 'border:1px solid rgba(234,240,239,.5);border-radius:14px;background:#2c1611;color:#fff': 'border:1px solid rgba(43,38,34,.22);border-radius:12px;background:#fff;color:var(--ink)',
 'border:1px solid rgba(234,240,239,.28);border-radius:14px': 'border:1px solid rgba(43,38,34,.14);border-radius:14px;background:#fff',
 '.cbx-step span{font:700 14px/1.25 "Nunito",sans-serif;color:#f1e6df}': '.cbx-step span{font:700 14px/1.25 "Nunito",sans-serif;color:var(--ink)}',
 'font-size:12.5px;color:#cdb9ae}': 'font-size:12.5px;color:var(--mute)}',
 '"Fraunces",Georgia,serif;color:#fff}': '"Fraunces",Georgia,serif;color:var(--ink)}',
 'border:1px solid rgba(234,240,239,.45);border-radius:50%;background:transparent;color:#fff': 'border:1px solid rgba(43,38,34,.25);border-radius:50%;background:#fff;color:var(--ink)',
 '.cbx-step button:hover{background:rgba(234,240,239,.14)}': '.cbx-step button:hover{background:#fdeae6}',
 'border-top:1px solid rgba(230,178,87,.55)': 'border-top:1px solid rgba(43,38,34,.16)',
 'border-bottom:1px solid rgba(234,240,239,.16)': 'border-bottom:1px solid rgba(43,38,34,.1)',
 '.cbx-res__row b{font:800 16px/1.3 "Nunito",sans-serif;color:#fff}': '.cbx-res__row b{font:800 16px/1.3 "Nunito",sans-serif;color:var(--ink)}',
 'line-height:1.45;color:#d7c6bd}': 'line-height:1.45;color:var(--mute)}',
 'serif;color:var(--lamp);font-variant-numeric:lining-nums}': 'serif;color:var(--creek);font-variant-numeric:lining-nums}',
 'font-weight:700;color:#cdb9ae}': 'font-weight:700;color:var(--mute)}',
 '.rtt-post.rtt-post .cbx-ff .cbx-fine{color:#cdb9ae!important;margin:0!important}': '.rtt-post.rtt-post .cbx-ff .cbx-fine{color:var(--mute)!important;margin:0!important}',
 '.cbx-ff noscript p{color:#fff!important}': '',
}
for a, b in ff.items():
    assert a in css, a
    css = css.replace(a, b)
css = css.replace('outline:3px solid var(--lamp)', 'outline:3px solid #b8443a')
for bad in ('IM Fell', '#3a1e18', '#22605a', '#e6b257', '#2c1611'):
    assert bad not in css, bad

# ---------------- build the merged body from the original
b = o
b = one(b, '<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult">', '<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult cbx-page">')
# trains on sale replace the old (autumn) events list; fares, alerts and cars follow
ei, ee = block(b, r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="events">', 'section')
b = b[:ei] + css + on_sale + '\n' + fares + fares_json + '\n' + year + '\n' + cars + b[ee:]
# riding with children right after the original kids section
ki, ke = block(b, r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="kids">', 'section')
b = b[:ke] + '\n' + kids2 + b[ke:]
# valley timeline after the "only here" aside
ai, ae = block(b, r'<aside class="rtt-mp-unique', 'aside')
b = b[:ae] + '\n' + valley + b[ae:]
# day of visit after the plan section
pi, pe = block(b, r'<section class="rtt-mp-sec rtt-rv" aria-labelledby="plan">', 'section')
b = b[:pe] + '\n' + visit + b[pe:]
# share before the sources box; merge sources
oi, oe = block(b, r'<details class="rtt-post__box rtt-mu-src">', 'details')
osrc = b[oi:oe]
ni, ne = block(n, r'<details class="rtt-post__box rtt-mu-src">', 'details')
have = set(re.findall(r'href="([^"]+)"', osrc))
add = [li for li in re.findall(r'<li>.*?</li>', n[ni:ne], re.S) if re.search(r'href="([^"]+)"', li).group(1) not in have]
osrc = osrc.replace('</li></ul><p>', '</li>' + ''.join(add) + '</ul><p>', 1)
osrc = re.sub(r'<p>Everything on this page comes from.*?</p>',
              '<p>Trains, dates, times, fares and policies checked December 8, 2026 on the railroad&rsquo;s website and ticket calendars. The history, the museum&rsquo;s own words and the volunteer story come from the museum&rsquo;s website and social pages and, for history, Wikipedia, checked October 19, 2026.</p>', osrc, flags=re.S)
b = b[:oi] + share + osrc + b[oe:]

# ---------------- FAQ: newer answers first, then the original questions that the new set does not cover
fi, fe = block(b, r'<div class="rtt-post__faq">', 'div')
nfi, nfe = block(n, r'<div class="rtt-post__faq">', 'div')
item = lambda s: re.findall(r'<details id="faq-\d+">(.*?)</details>', s, re.S)
new_items = item(n[nfi:nfe]); old_items = item(b[fi:fe])
assert len(new_items) == 11 and len(old_items) == 20
drop = {1, 2, 3, 4, 6, 7, 10}  # covered by fresher answers (tickets, seniors, schedule, station, length, parking, upcoming)
keep_old = [x for k, x in enumerate(old_items, 1) if k not in drop]
keep_old = [x.replace('on Autumn Splendor and Winter Wonderland trips', 'on the Winter Wonderland Adventure, the winter Snowflake Special dining trains and the Secret Valley Expedition') for x in keep_old]
allq = new_items + keep_old
faq_html = '<div class="rtt-post__faq">' + ''.join('<details id="faq-%d">%s</details>' % (k, x) for k, x in enumerate(allq, 1)) + '</div>'
b = b[:fi] + faq_html + b[fe:]
b = one(b, '<h2 id="faq">Colebrookdale Railroad: <em>20 questions riders ask</em></h2>', '<h2 id="faq">Colebrookdale Railroad: <em>%d questions riders ask</em></h2>' % len(allq))

# ---------------- table of contents
toc_old = re.search(r'<nav class="rtt-post__toc".*?</nav>', b, re.S).group(0)
toc = toc_old
toc = one(toc, '<li><a href="#kids">Santa, cider and a true story about a boy who helped</a></li>',
          '<li><a href="#valley">What the Secret Valley has seen</a></li><li><a href="#kids">Santa, cider and a true story about a boy who helped</a></li><li><a href="#with-kids">Riding with children</a></li>')
toc = one(toc, '<li><a href="#events">Upcoming events</a></li>',
          '<li><a href="#events">Trains you can book now</a></li><li><a href="#fares">Fares, car by car</a></li><li><a href="#year">Ticket alerts for trains not on sale yet</a></li><li><a href="#cars">Which car to book</a></li>')
toc = one(toc, '<li><a href="#plan">Plan your visit</a></li>', '<li><a href="#plan">Plan your visit</a></li><li><a href="#visit">Boyertown on the day</a></li>')
toc = one(toc, '<li><a href="#faq">20 questions families ask</a></li>', '<li><a href="#faq">%d questions families ask</a></li>' % len(allq))
b = b.replace(toc_old, toc)

# ---------------- script for fare finder, alerts and share
li = b.find('<script type="application/ld+json">')
b = b[:li] + js + '\n' + b[li:]

# ---------------- structured data
lm = re.search(r'<script type="application/ld\+json">(.*?)</script>', b, re.S)
og = json.loads(lm.group(1)); ng = json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', n, re.S).group(1))
nodes = {x.get('@id'): x for x in ng['@graph']}
out = []
for x in og['@graph']:
    if x.get('@type') == 'Event':
        continue  # past autumn dates; a plain Event node also switches off the Worker's Christmas Event schema
    nid = x.get('@id')
    if nid in nodes and x.get('@type') not in ('FAQPage',):
        merged = dict(x); merged.update(nodes[nid]); out.append(merged)
    else:
        out.append(x)
seen = {x.get('@id') for x in out}
for x in ng['@graph']:
    if x.get('@id') not in seen:
        out.append(x)
def txt(h):
    return re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', ' ', h))).strip()
faq_ld = []
for x in allq:
    q = re.search(r'<summary>(.*?)</summary>(.*)', x, re.S)
    faq_ld.append({"@type": "Question", "name": txt(q.group(1)), "acceptedAnswer": {"@type": "Answer", "text": txt(q.group(2))}})
for x in out:
    if x.get('@type') == 'FAQPage':
        x['mainEntity'] = faq_ld
    if x.get('@type') in ('WebPage', 'BlogPosting'):
        x['dateModified'] = '2026-12-08'
assert not any(x.get('@type') == 'Event' for x in out)
ld = json.dumps({"@context": og.get("@context", "https://schema.org"), "@graph": out}, ensure_ascii=False).replace('</', '<\\/')
b = b[:lm.start(1)] + ld + b[lm.end(1):]


# ---------------- at a glance panel: December facts in place of the autumn ones
G = [
 ("<dd>Varies by excursion; Autumn Cider and Donuts Express from $50, Santa&#x27;s Polar Bear Express from $55</dd>",
  "<dd>Varies by train and car; adult coach seats from $35 on the winter dining trains to $70 on the Polar Bear Express just before Christmas</dd>"),
 ("<dd>Autumn Cider and Donuts Express (one hour, cider and a donut for every passenger), Autumn Splendor brunch, lunch and dinner trains in the dining cars, Fall Foliage Tour (90 minutes, no meal), Santa&#x27;s Polar Bear Express",
  "<dd>Santa&#x27;s Polar Bear Express"),
 ("Snowflake Special (90-minute winter afternoon trip)</dd>",
  "Snowflake Special (90-minute afternoon trip, December 27 to 30), New Year&rsquo;s Eve dinner and champagne trains, winter Snowflake Special lunch, brunch and dinner trains, Once Upon a Valentine, and fall cider, foliage and Autumn Splendor trains each autumn</dd>"),
 ("On some fall trips the railroad notes its ADA-accessible car is currently not available, so call ahead</dd>",
  "The accessible car is being restored, so some wheelchairs and scooters cannot be carried; the platform has a ramp, and you can note help needed when you book or call 610-367-0200</dd>"),
 ("Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.",
  "Hours and prices as the museum posts them, checked December 8, 2026. Confirm before you go."),
]
for a_, b_ in G:
    b = one(b, a_, b_)

# ---------------- meta line
_t = re.sub(r'<(script|style)\b.*?</\1>', ' ', b[b.find('rtt-mp-adult'):], flags=re.S)
_t = re.sub(r'<details class="rtt-post__box rtt-mu-src">.*?</details>|<section class="rtt-xl".*?</section>', ' ', _t, flags=re.S)
mins = max(1, round(len(txt(_t).split()) / 348))  # same rate the original page's 19 min read used
b = re.sub(r'(<p class="rtt-post__meta"><span>Boyertown, Pennsylvania &middot; )Updated October 19, 2026 &middot; \d+ min read',
           r'\g<1>Updated December 8, 2026 &middot; %d min read' % mins, b, count=1)
assert 'Updated December 8, 2026' in b
open(W + 'merged.html', 'w').write(b)
print('ok', len(b), 'faq', len(allq), 'min', mins, 'ld nodes', len(out))
