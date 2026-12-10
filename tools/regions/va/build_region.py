"""Build a Virginia region flagship guide (stored post HTML) from verified events and region prose.
Usage: python3 build_region.py <region-module> <out.html>
The page anatomy (styles, filters, sign-up gate, book, scripts) comes from the Roanoke guide; every event card,
list, plan, FAQ and the structured data are rebuilt from the region's checked events (Dec 8 2026)."""
import json, re, sys, html as H, urllib.parse, datetime, importlib
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
RM = importlib.import_module(sys.argv[1]); R = RM.R; EV = RM.E
# Dec 9 2026: the skeleton (the Roanoke guide's post body) and the card template live in the repo (skeleton/)
_HERE = __import__('os').path.dirname(__import__('os').path.abspath(__file__))
SK = open(_HERE + '/skeleton/roanoke-guide-body.html').read()
TPL = open(_HERE + '/skeleton/card-template.html').read()
TODAY = R.get('today', '2026-12-09'); CHECKED = R.get('checked', '2026-12-08')   # Dec 9 2026: a state can set the day its hosts were checked
SITE = 'https://www.rallytakesthetrain.com'; PAGE = SITE + R['path']; NAME = R['name']; IN = R['in']   # IN: "in Roanoke and the Blue Ridge"
# Dec 9 2026 (Alabama): the state is read from the region module; every default is Virginia's, so the Virginia guides
# build byte-identical. st: postal code; state_name; state_hub: the "rest of the state" link for region guides;
# train: (path, label) of the state's train rides page; state_line: the state guide's rb-q line linking every guide;
# nav: region finder config for the state guide (regions_nav.apply; None skips it)
ST = R.get('st', 'VA'); SN = R.get('state_name', 'Virginia'); HUB = R.get('state_hub', '/christmas-events/virginia')
TZ = R.get('tz', 'America/New_York'); OFF = R.get('off', '-05:00')   # Alabama: America/Chicago, -06:00
TRAIN = R.get('train', ('/blog/christmas-train-ride-virginia', 'Virginia Christmas train rides'))
# Dec 9 2026 (North Alabama has one free event): 'A', 'A and B', 'A, B and C'
andlist = lambda xs: ', '.join(xs[:-1]) + (' and ' if len(xs) > 1 else '') + xs[-1]
MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
CHECKED_L = f'{MONL[int(CHECKED[5:7]) - 1]} {int(CHECKED[8:])}, {CHECKED[:4]}'
# Dec 9 2026 (Massachusetts, every event): a card built from an event page keeps the day that page was checked on the host
CL = lambda c: f'{MONL[int(c[5:7]) - 1]} {int(c[8:])}, {c[:4]}'
WD = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
a = lambda s: H.escape(H.unescape(s), quote=True)        # attribute (input may hold entities)
t = lambda s: H.escape(H.unescape(s), quote=False)       # text
plain = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
D = lambda s: datetime.date.fromisoformat(s)
slugify = lambda s: re.sub(r'[^a-z0-9]+', '-', plain(s).lower()).strip('-')

# ---------------------------------------------------------------- events
def last(e): return max((x[3] or x[0]) for x in e['d'])
def first_up(e):
    for x in sorted(e['d']):
        if (x[3] or x[0]) >= TODAY: return max(x[0], TODAY) if x[3] else x[0]
    return None
EV = [e for e in EV if last(e) >= TODAY]
ids = set()
for e in EV:
    key = slugify(e['n'])[:40].rstrip('-'); cid = 'ev-' + slugify(e['town']) + '-' + key
    while cid in ids: cid += '-2'
    ids.add(cid); e['id'] = cid
    e['addr'] = f"{e['venue']}, {e['street']}, {e['loc']}, {e.get('st', ST)} {e['zip']}"   # Dec 9 2026 (Tennessee): a card across a state line (Rock City, GA) keeps its own state
    e['maps'] = 'https://www.google.com/maps/search/?api=1&query=' + urllib.parse.quote(plain(e['addr']))
    e['next'] = first_up(e)
    wkend = any(D(x[0]).weekday() >= 5 for x in e['d']) or any(x[3] and (D(x[3]) - D(x[0])).days >= 6 for x in e['d'])
    little = bool(re.search(r'\b(2 to 6|under 5|2 to 5|toddler|ages 2)', e['ages'], re.I))
    indoor = bool(re.search(r'library|mall|church|center|museum|hall|square|civic|hotel', e['venue'], re.I)) and 'lights' not in e['ty'] and 'parade' not in e['ty']
    e['fl'] = ' '.join(x for x, on in [('free', e['free']), ('weekend', wkend), ('little', little), ('indoor', indoor)] if on)
EV.sort(key=lambda e: (e['next'], e['n']))
N = len(EV); FREE = [e for e in EV if e['free']]; PAID = [e for e in EV if not e['free']]
BY = {e['slug']: e for e in EV}
def C(slug):
    assert slug in BY, 'not on the page: ' + slug
    return BY[slug]

def tile(e):
    d0 = e['next']; y, m, dd = d0.split('-'); n_dates = len({x[0] for x in e['d'] if x[0] >= TODAY})
    run = [x for x in e['d'] if x[3]]
    # Dec 9 2026: an event with several runs and days (Valley View Mall's hours change mid-season) ends at its last date
    last_d = max((x[3] or x[0]) for x in e['d'])
    if run: sub = f'to {MON[int(last_d[5:7]) - 1]} {int(last_d[8:])}'
    elif n_dates > 1: sub = f'{n_dates} dates'
    else: sub = WD[D(d0).weekday()]
    return MON[int(m) - 1], int(dd), sub
def short_when(e):
    m, d, sub = tile(e); s = f'{m} {d}'
    return s + (f' {sub}' if sub.startswith('to ') else (f' ({sub})' if 'dates' in sub else ''))

SV = re.findall(r'<svg[\s\S]*?</svg>', TPL)   # when, where, cost, ages, alc, share
ICON = dict(When=SV[0], Where=SV[1], Cost=SV[2], Ages=SV[3]); ALC_SVG = SV[4]; SHC_SVG = SV[5]

# Dec 9 2026: the sign-up line on each card, in a few wordings so 55 cards don't repeat one sentence
ALC_LINES = ['We add Christmas events in and around {town} as hosts post them. Leave your email and we will send the new ones once a week.',
             'New things to do near {town} turn up every week. One email a week, with just the new ones.',
             'Hosts near {town} keep adding Christmas events. We check them and send one short email a week.',
             'Want the next one near {town}? We send one email a week with the new Christmas events we find.']
def card(e):
    cid = e['id']; key = cid[3:]; m, d, sub = tile(e)
    cal = {'n': plain(e['n']), 'l': plain(e['addr']), 'u': e['src'], 'm': e['maps'], 'd': [[x[0], x[1], x[2], x[3]] for x in e['d'] if (x[3] or x[0]) >= TODAY]}
    mapa = f'<a class="rtt-map" href="{a(e["maps"])}" target="_blank" rel="noopener" data-map data-ke-skip data-map-n="{a(e["n"])}">{t(e["addr"])}<span class="rtt-map__sr"> (opens in maps)</span></a>'
    li = lambda k, v: f'<li><span class="rtt-xc__i" title="{k}">{ICON[k]}</span><span class="rtt-xc__sr">{k}: </span><span class="rtt-xc__v">{v}</span></li>'
    facts = li('When', t(e['when'])) + li('Where', mapa) + li('Cost', t(e['cost'])) + li('Ages', t(e['ages']))
    body = ''.join(f'<p>{x}</p>' for x in e['body'])
    host, hurl = e['host']
    tip = (f'<details class="rtt-xd rtt-xd--tip"><summary><span class="rtt-xd__sp" aria-hidden="true">&#10022;</span><span>Expand to see the parent tip</span><span class="rtt-xd__sp rtt-xd__sp--2" aria-hidden="true">&#10022;</span></summary><div class="rtt-xd__b">'
           f'{body}<p class="rtt-ev__tip"><b>Parent tip:</b> {e["tip"]}</p><dl><dt>Host</dt><dd><a href="{a(e["src"])}" target="_blank" rel="noopener">{t(host)}<span class="rtt-sr"> (opens in a new tab)</span></a></dd>'
           f'<dt>Address</dt><dd>{mapa}</dd><dt>Sign-up</dt><dd>{t(e["signup"])}</dd><dt>Confirmed</dt><dd>On the host&rsquo;s page, checked <time datetime="{e.get('checked', CHECKED)}">{CL(e.get('checked', CHECKED))}</time></dd></dl></div></details>')
    nm = a(e['n'])
    tail = (f'<a class="rtt-pe-ride__book" href="/christmas-events/{e["slug"]}" data-rtt-evp="{e["slug"]}"><span class="rtt-xb"><span>See photos, dates and full details</span><small>Hours, prices and directions</small></span></a>\n'
            f'  <div class="rtt-alc" data-al-src="event_card" data-al-ev="{key}" data-al-name="{nm}"><div class="rtt-alc__p"><h4>{ALC_SVG}<span>New events near {t(e["town"])} every week</span></h4><p>{ALC_LINES[sum(map(ord, e["slug"])) % len(ALC_LINES)].format(town=t(e["town"]))}</p><form data-al novalidate><label class="sr" for="rtt-alc-{key}">Your email</label><input id="rtt-alc-{key}" type="email" autocomplete="email" placeholder="Your email" required><button type="submit">Get weekly updates</button></form><p class="rtt-alc__err" role="alert"></p><p class="rtt-alc__fine">Free. Unsubscribe anytime. <a href="/privacy" target="_blank" rel="noopener">Privacy policy<span class="sr"> (opens in a new tab)</span></a></p></div></div>'
            f'<button type="button" class="rtt-shc" aria-haspopup="dialog" data-ke-skip data-sh-ev="{key}" data-sh-name="{nm}"><span class="rtt-shc__i" aria-hidden="true">{SHC_SVG}</span><span class="rtt-shc__t"><b>Share {t(e["n"])}</b><small>Unlock a surprise in Rally&#x27;s Christmas Eve Express</small></span><span class="rtt-shc__sp" aria-hidden="true">&#10022;</span></button>\n</section>')
    free = '<span class="rtt-pe-tag">Free</span>' if e['free'] else ''
    return (f'<section class="rtt-pe-ride" id="{cid}" aria-labelledby="{cid}-h" data-xf-ty="{e["ty"]}" data-xf-fl="{e["fl"]}" data-xf-town="{a(e["town"])}" data-cal="{a(json.dumps(cal, ensure_ascii=False, separators=(",", ":")))}">\n'
            f'  <div class="rtt-xh"><div class="rtt-xt" aria-hidden="true"><span class="rtt-xt__m">{m}</span><span class="rtt-xt__d">{d}</span><span class="rtt-xt__s">{sub}</span></div><div><p class="rtt-pe-ride__op"><span class="rtt-pe-tag rtt-pe-tag--lic">{t(e["tag"])}</span>{free}</p>\n'
            f'  <h3 id="{cid}-h"><a class="rtt-evp-h" href="/christmas-events/{e["slug"]}" data-rtt-evp="{e["slug"]}">{t(e["n"])}</a></h3></div></div>\n'
            f'  <ul class="rtt-xc" role="list">{facts}</ul>\n  {tip}\n  {tail}')

def grouped(evs, pre='town-'):
    out = []; order = R['towns']
    for town in order + sorted({e['town'] for e in evs} - set(order)):
        g = [e for e in evs if e['town'] == town]
        if not g: continue
        # Dec 9 2026 (Matt): no "Christmas events in <town>" line above each town's cards; the towns are named in the
        # list notes, the "Also in this guide" links (to each town's first card) and the FAQ
        out += [card(e) + '\n' for e in g]
    return out

# ---------------------------------------------------------------- skeleton cuts
def cut(s, start_marker, end_marker, frm=0):
    i = s.index(start_marker, frm); j = s.index(end_marker, i); return i, j
def blk(s, start, tag):
    d = 0
    for m in re.finditer(r'<(/?)' + tag + r'\b', s[start:]):
        d += -1 if m.group(1) else 1
        if d == 0: return start + m.start() + s[start + m.start():].index('>') + 1
b = SK
p_post = b.index('<div class="rtt-post"'); p_meta = b.index('<p class="rtt-post__meta">', p_post)
p_lede_end = b.index('</p>', b.index('<p class="rtt-post__lede"', p_meta)) + 4
p_how = b.index('<section class="rtt-how'); p_big_end = b.index('</nav>', b.index('<nav id="rtt-big"')) + 6
p_days = b.index('<section class="h rtt-plan" id="rtt-days"'); p_vf = b.index('<style>aside.rtt-vf')
p_xf = b.index('<div class="rtt-xf" id="find"'); p_xf_end = b.index('</div>', b.index('<p class="rtt-xf__none"', p_xf)) + 6
p_free = b.index('<h2 id="city-roanoke"'); p_ulo = b.index('<section class="rtt-ul rtt-ul--open'); p_ulo_end = blk(b, p_ulo, 'section')
p_ulo_style_end = b.index('</style>', p_ulo_end) + 8
p_book = b.index('<section class="rtt-s1"'); p_paid = b.index('<h2 id="town-paid-events"'); p_paid_note_end = b.index('</p>', p_paid) + 4
p_fp = b.index('<script data-fp-v="2">'); p_break = b.index('<section class="h rtt-plan rtt-plan--break"')
p_xp = b.index('<details class="rtt-xp">'); p_xp_list = b.index('<ul class="rtt-plan__list"', p_xp); p_xp_list_end = b.index('</ul>', p_xp_list) + 5
p_xp_end = b.index('</details>', p_xp_list_end) + 10
p_hist = b.index('<section class="h rtt-hist"'); p_faq_style = b.rindex('<style>', 0, b.index('<h2 id="faq"'))
p_faq_end = blk(b, b.index('<div class="rtt-post__faq"', b.index('<h2 id="faq"')), 'div')
p_ld = b.index('<script type="application/ld+json">', p_faq_end); p_ld_end = b.index('</script>', p_ld) + 9
p_src = b.index('<details class="rtt-src"'); p_src_end = b.index('</details>', p_src) + 10
p_pl = b.index('<script type="application/ld+json" id="rtt-plan-ld">'); p_pl_end = b.index('</script>', p_pl) + 9

def ROA(s):
    """template text: the Roanoke wording in the shared blocks becomes the region's, and no 'magical'/'magic'.
    Dec 9 2026: one pass (the old chain of replaces rewrote its own output into "Roanoke and Blue Ridge and the Blue
    Ridge and the Blue Ridge"), worded the way Matt and Kelsey say it: "in and around Roanoke"."""
    say = R.get('say', 'Roanoke')
    # Dec 9 2026 (Virginia state flagship): a state is "across Virginia", not "in and around Virginia"
    aro, adj = R.get('around', f'in and around {say}'), R.get('area', f'{say}-area')
    sub = {'events in Roanoke': f'events {aro}', 'in Roanoke': aro,
           'Roanoke Christmas events': f'{adj} Christmas events', 'Roanoke events': f'{adj} events'}
    s = re.sub(r'events in Roanoke\b|\bin Roanoke\b|\bRoanoke Christmas events\b|\bRoanoke events\b', lambda m: sub[m.group(0)], s)
    # the share captions carried the old Roanoke guide's counts
    s = re.sub(r'There are \d+ Christmas events', f'There are {N} Christmas events', s)
    s = re.sub(r', and \d+ of them are free', f', and {len(FREE)} of them are free', s)
    for x, y in [('Start your magical Christmas season now', 'Start your Christmas season now'), ('Your magical Christmas season starts now', 'Your Christmas season starts now'),
                 ('Unlock the magic', 'Unlock every event'), ('The Christmas magic awaits', 'Every event is waiting'), ('the Christmas magic is yours', 'every event is yours'),
                 ('We sent a magic link', 'We sent a link'), ('You’re in!', 'You’re in.'), ('Keep the Christmas magic going', 'Keep Christmas going'),
                 ('and your family has a magical Christmas', 'and your family spends Christmas at events that are ready for you')]:
        s = s.replace(x, y)
    return s

TYPES = [('santa', 'Santa'), ('story', 'Story time'), ('lights', 'Lights'), ('parade', 'Parades'), ('show', 'Shows'), ('crafts', 'Crafts'), ('market', 'Markets'), ('outing', 'Zoos and museums'), ('animals', 'Animals'), ('history', 'History'), ('food', 'Breakfast and treats'), ('trains', 'Trains')]
cnt = {k: sum(1 for e in EV if k in e['ty'].split()) for k, _ in TYPES}
def xf():
    chips = f'<button type="button" class="rtt-xf__chip" data-xf-type="" aria-pressed="true"><span>All</span><b>{N}</b></button>' + ''.join(
        f'<button type="button" class="rtt-xf__chip" data-xf-type="{k}" aria-pressed="false"><span>{l}</span><b>{cnt[k]}</b></button>' for k, l in TYPES if cnt[k])
    towns = [x for x in R['towns'] if any(e['town'] == x for e in EV)]
    x = b[p_xf:p_xf_end]
    x = re.sub(r'data-xf-total="\d+"', f'data-xf-total="{N}"', x)
    x = re.sub(r'(<div class="rtt-xf__chips"[^>]*>)[\s\S]*?(</div>)', lambda m: m.group(1) + chips + m.group(2), x, 1)
    x = re.sub(r'(<select data-xf-town><option value="">All towns</option>)[\s\S]*?(</select>)', lambda m: m.group(1) + ''.join(f'<option value="{a(v)}">{t(v)}</option>' for v in towns) + m.group(2), x)
    x = re.sub(r'All \d+ events', f'All {N} events', x)
    return x

def gate(s):
    """counts inside the sign-up gate blocks"""
    s = ROA(s)
    s = re.sub(r'&quot;t&quot;: \d+', f'&quot;t&quot;: {N}', s)
    s = re.sub(r'(<b data-ul-count>)\d+(</b>)', lambda m: f'{m.group(1)}{N - 1}{m.group(2)}', s)
    s = re.sub(r'(rtt-ul__one">)(\d+)( more)', lambda m: f'{m.group(1)}{N - 1}{m.group(3)}', s)
    s = re.sub(r'\+\d+ more', f'+{N - 4} more', s)
    s = re.sub(r'Unlock \d+ events', f'Unlock {N - 1} events', s)
    s = re.sub(r'(<b data-ul-n>)\d+(</b>)', lambda m: f'{m.group(1)}{N - 1}{m.group(2)}', s)
    s = re.sub(r'(<a href="#free-events" data-ke-skip>Free <b>)\d+', lambda m: f'{m.group(1)}{len(FREE)}', s)
    s = re.sub(r'(<a href="#paid-events" data-ke-skip>Ticketed and paid <b>)\d+', lambda m: f'{m.group(1)}{len(PAID)}', s)
    s = re.sub(r'details on \d+ Christmas events', f'details on {N - 1} Christmas events', s)
    def chips(m):
        parts = [(cnt['crafts'], 'Crafts'), (cnt['santa'], 'Santa'), (cnt['story'], 'Story time'), (cnt['show'], 'Shows'), (len(FREE), 'Free')]
        inner = m.group(0)
        for (n_old, lab), (n_new, _) in zip(re.findall(r'<b>(\d+)</b>\s*<span>([^<]+)</span>', inner), parts):
            pass
        return inner
    # the gate's little "waiting inside" counts: <b>18</b> Crafts style
    for lab, n in [('Crafts', cnt['crafts']), ('Santa', cnt['santa']), ('Story time', cnt['story']), ('Shows', cnt['show']), ('Free', len(FREE))]:
        s = re.sub(r'(<b>)\d+(</b>\s*(?:<span>)?' + re.escape(lab) + r'\b)', lambda m: f'{m.group(1)}{n}{m.group(2)}', s)
    # the stack of date tiles
    tiles = [tile(e) for e in EV[:3]]; it = iter(tiles)
    def tl(m):
        try: mo, d, sub = next(it)
        except StopIteration: return m.group(0)
        return f'<div class="rtt-xt" aria-hidden="true"><span class="rtt-xt__m">{mo}</span><span class="rtt-xt__d">{d}</span><span class="rtt-xt__s">{sub}</span></div>'
    s = re.sub(r'<div class="rtt-xt" aria-hidden="true"><span class="rtt-xt__m">\w+</span><span class="rtt-xt__d">\d+</span><span class="rtt-xt__s">[^<]*</span></div>', tl, s, 3)
    return s

# ---------------------------------------------------------------- page sections from the region prose (RM)
P = RM
def big():
    pk = [C(x) for x in R['picks']]
    def li(e):
        m, d, sub = tile(e)
        return (f'<li><a href="#{e["id"]}"><span class="rb-d"><i>{m}</i><b>{d}</b><em>{sub}</em></span><span class="rb-t"><strong>{t(e["n"])}</strong><span class="rb-m"><span class="rb-k"><span aria-hidden="true">✓ </span>Confirmed</span>'
                f'{"<u>Free</u>" if e["free"] else ""}{t(e["tag"])}</span></span></a></li>')
    santa = [e for e in EV if 'santa' in e['ty'].split()][:4]; fr = FREE[:4]
    style = re.search(r'<nav id="rtt-big"[^>]*>(<style>[\s\S]*?</style>)', b).group(1)
    return (f'<nav id="rtt-big" aria-labelledby="rtt-big-h">{style}<p class="rb-e">Top picks for 2026</p><h2 id="rtt-big-h">Biggest Christmas events and activities for kids {t(IN)}</h2><p>{P.BIG_P}</p>'
            f'<ul>{"".join(li(e) for e in pk[:6])}</ul><details class="rb-more"><summary>Show all {len(pk)} picks, trains, Santa visits and free events</summary><ul>{"".join(li(e) for e in pk[6:])}</ul>'
            f'<h3>Christmas trains near {t(R["say"])}</h3><p class="rb-n rb-c">{"".join(f"<a href=\"{h}\">{t(x)}</a>" for h, x in P.TRAIN_LINKS)}</p>'
            f'<h3>Where to see Santa {t(IN)}</h3><p class="rb-n rb-c">{"".join(f"<a href=\"#{e["id"]}\">{t(e["n"])} · {short_when(e)}{" · Free" if e["free"] else ""}</a>" for e in santa)}</p>'
            f'<h3>Free Christmas events {t(IN)}</h3><p class="rb-n rb-c">{"".join(f"<a href=\"#{e["id"]}\">{t(e["n"])} · {short_when(e)}</a>" for e in fr)}<a href="#free-events">See all {len(FREE)} free events</a></p>'
            f'<dl><div><dt>What are the biggest Christmas events for kids {t(IN)} in 2026?</dt><dd>{t(pk[0]["n"])}, {t(pk[1]["n"])} and {t(pk[2]["n"])} lead the list above.</dd></div>'
            f'<div><dt>Are there free Christmas activities for kids {t(IN)}?</dt><dd>Yes. {len(FREE)} of the {N} events on this page are free, and they are listed first. <a href="#free-events">Jump to the free events</a>.</dd></div></dl>'
            + (R.get('state_line', f'<p class="rb-q">Looking for more Christmas things to do with kids? Our guides have every event in <a href="/virginia-events/northern-virginia/best-christmas-activities">Northern Virginia</a>, <a href="/virginia-events/richmond/best-christmas-activities">Richmond</a>, <a href="/virginia-events/hampton-roads/best-christmas-activities">Hampton Roads</a> and <a href="/virginia-events/roanoke-blue-ridge/best-christmas-activities">Roanoke and the Blue Ridge</a>, and our city guides cover <a href="/virginia-events/norfolk/best-christmas-activities">Norfolk</a> and <a href="/virginia-events/virginia-beach/best-christmas-activities">Virginia Beach</a>.</p>') if R.get('state') else
             f'<p class="rb-q">Looking for more Christmas things to do with kids? Every {t(R["say"])}-area event is below, and the rest of the state is in the <a href="{HUB}">{SN} Christmas events guide</a>.</p>') +
            f'<p class="rb-q">{P.EVE}</p><p class="rb-n"><b>Also in this guide:</b>{"".join(f"<a href=\"#{next(e['id'] for e in EV if e['town'] == x)}\" data-card=\"\">{t(x)}</a>" for x in R["towns"] if any(e["town"] == x for e in EV))}</p></details></nav>')

def plan_card(cid_or_text, label=None):
    return cid_or_text
def days():
    out = [f'<section class="h rtt-plan" id="rtt-days" aria-labelledby="rtt-days-h"><p class="rtt-plan__k">Plan your day</p><h2 id="rtt-days-h">{P.DAYS_H}</h2><p class="rtt-plan__lede">{P.DAYS_P}</p>']
    for i, pl in enumerate(P.DAYS):
        stops = ''.join(f'<li><span class="rtt-pl__t">{s[0]}</span><div><b>{(f"<a href=\"#{C(s[1])["id"]}\" data-card=\"\">{s[2]}</a>") if s[1] else s[2]}</b><p>{s[3]}</p></div></li>' for s in pl['stops'])
        out.append(f'<details class="rtt-pl__d" data-plan="{pl["k"]}"{" open" if i == 0 else ""}><summary><span class="rtt-pl__who">{pl["who"]}</span><span class="rtt-pl__ti">{pl["ti"]}</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b"><p class="rtt-pl__lede">{pl["lede"]}</p><ol class="rtt-pl__l">{stops}</ol>'
                   + (f'<p class="rtt-pl__x">{pl["x"]}</p>' if pl.get('x') else '') + '</div></details>')
    out.append('</section>')
    tr = [f'<section class="h rtt-plan rtt-plan--train" id="rtt-trains" aria-labelledby="rtt-trains-h"><p class="rtt-plan__k">Christmas trains</p><h2 id="rtt-trains-h">{P.TR_H}</h2><p class="rtt-plan__lede">{P.TR_P}</p>']
    for i, g in enumerate(P.TRAINS):
        rows = ''.join(f'<li><span class="rtt-pl__t">{r[0]}</span><div><b><a href="{r[1]}">{r[2]}</a></b><span class="rtt-tr__w">{r[3]}</span><p>{r[4]}</p></div></li>' for r in g['rows'])
        tr.append(f'<details class="rtt-pl__d" data-tr="{g["k"]}"{" open" if i == 0 else ""}><summary><span class="rtt-pl__who">{g["who"]}</span><span class="rtt-pl__ti">{g["ti"]}</span><span class="rtt-pl__go" aria-hidden="true"></span></summary><div class="rtt-pl__b"><p class="rtt-pl__lede">{g["lede"]}</p><ol class="rtt-pl__l rtt-tr__l">{rows}</ol></div></details>')
    tr.append(f'<p class="rtt-plan__x">{P.TR_X}</p></section>')
    santa = [e for e in EV if 'santa' in e['ty'].split()]; shows = cnt['show']; crafts = cnt['crafts']
    towns = sorted({e['town'] for e in EV} - {R['towns'][0]})
    first = min(EV, key=lambda e: e['d'][0][0]); lastev = max(EV, key=last)
    ml = lambda s: f'{MONL[int(s[5:7]) - 1]} {int(s[8:])}'
    tl = (f'<div class="rtt-post__tldr">\n    <p class="rtt-post__tldr-k">What Rally found {t(IN)}</p>\n    <ul>'
          f'<li><strong>{N} Christmas events for kids</strong> {t(P.FOUND_WHERE)}, across {len(towns) + 1} towns</li>'
          f'<li><a href="#free-events"><strong>{len(FREE)} free event{"s" if len(FREE) != 1 else ""}</strong></a>{", including " if len(FREE) > 1 else ": "}{andlist([t(e["n"]) for e in FREE[:3]])}</li>'
          + (f'<li><strong>Meet Santa:</strong> {len(santa)} chances, from {t(santa[0]["n"])} ({ml(santa[0]["next"])}) to {t(santa[-1]["n"])} ({ml(santa[-1]["next"])})</li>' if santa else '') +   # Dec 9 2026: MetroWest has no Santa card
          f''
          f'<li><strong>Also on the list:</strong> {shows} Christmas shows, {cnt["market"]} Christmas market{"s" if cnt["market"] != 1 else ""}, {cnt["parade"]} parades, {cnt["lights"]} light shows and {crafts} craft workshops</li>'
          f'<li><strong>Season:</strong> to {ml(last(lastev))}{", 2027" if last(lastev) > "2026-12-31" else ""} ({t(lastev["n"])})</li>'
          f'<li>Every date checked on the host&rsquo;s own site on {CHECKED_L}; past events come off the page</li></ul>\n  </div>')
    return ''.join(out) + ''.join(tr) + '\n' + tl

def brk():
    g = ''.join(f'<div class="rtt-plan__g rtt-plan__g--day"><h3>{h}</h3><ul>{"".join(f"<li><a href=\"#{C(s)["id"]}\" data-card=\"\">{t(C(s)["n"])}</a> <span>{txt}</span></li>" for s, txt in items)}</ul></div>' for h, items in P.BREAK)
    c = ''.join(f'<div class="rtt-plan__g"><h3>{h}</h3><ul>{"".join(f"<li><a href=\"#{C(s)["id"]}\" data-card=\"\">{t(C(s)["n"])}</a> <span>{txt}</span></li>" for s, txt in items)}</ul></div>' for h, items in P.CALM)
    return (f'<section class="h rtt-plan rtt-plan--break" id="rtt-break" aria-labelledby="rtt-break-h"><p class="rtt-plan__k">Christmas break</p><h2 id="rtt-break-h">{P.BREAK_H}</h2><p class="rtt-plan__lede">{P.BREAK_P}</p><div class="rtt-plan__cols">{g}</div></section>'
            f'<section class="h rtt-plan rtt-plan--calm" id="rtt-calm" aria-labelledby="rtt-calm-h"><p class="rtt-plan__k">Sensory-friendly</p><h2 id="rtt-calm-h">Sensory-friendly and calmer Christmas events {t(IN)}</h2><p class="rtt-plan__lede">{P.CALM_P}</p><div class="rtt-plan__cols">{c}</div></section>'
            f'<section class="h"><h2>Christmas events near {t(R["say"])}</h2><p class="rb-n"><b>Nearby guides:</b> {", ".join(f"<a href=\"{h}\">{t(x)}</a>" for h, x in P.NEAR)}</p></section>'
            f'<p class="rtt-xafter">We check every event above on the host&rsquo;s own page for the date, time and cost, plus the things parents ask about, like sign-ups and ages. Looking for a Santa train instead? Those are on our <a href="{TRAIN[0]}">{TRAIN[1]}</a> page.</p>\n')

def xp():
    s0 = min(e['d'][0][0] for e in EV); s0 = min(s0, TODAY); e0 = max(last(e) for e in EV); e0 = max(e0, '2026-12-31')
    span = (D(e0) - D(s0)).days + 1; pct = lambda d: round(100 * (D(d) - D(s0)).days / span, 2)
    mo = [x for x in ['2026-12-01', '2027-01-01'] if s0 < x <= e0]
    rows = []
    for e in sorted(EV, key=lambda e: (e['d'][0][0], e['n'])):
        st = e['d'][0][0]; en = last(e); w = max(0.8, round(100 * ((D(en) - D(st)).days + 1) / span, 2))
        lic = ' rtt-plan__bar--lic' if set(e['ty'].split()) & {'santa', 'story'} else ''
        rng = short_when(e) if st == e['next'] else f'{MON[int(st[5:7]) - 1]} {int(st[8:])} to {MON[int(en[5:7]) - 1]} {int(en[8:])}'
        rows.append(f'<li class="rtt-plan__row"><span class="rtt-plan__name"><a href="#{e["id"]}">{t(e["n"])}</a><small>{t(e["town"])} &middot; {rng}</small></span><span class="rtt-plan__track" aria-hidden="true">'
                    + ''.join(f'<span class="rtt-plan__mo" style="left:{pct(x)}%"></span>' for x in mo) + f'<span class="rtt-plan__xmas" style="left:{pct("2026-12-25")}%"></span><span class="rtt-plan__bar{lic}" style="left:{pct(st)}%;width:{w}%"></span></span></li>')
    x = b[p_xp:p_xp_end]
    head = x[:x.index('<ul class="rtt-plan__list"')]
    head = re.sub(r'(<p class="rtt-plan__h"[^>]*>)[^<]*', lambda m: m.group(1) + f'When each Christmas event for kids {t(IN)} happens', head)
    head = re.sub(r'(<p class="rtt-plan__p">)[\s\S]*?(</p>)', lambda m: m.group(1) + 'Each bar spans an event&rsquo;s dates, not every hour in them, so check the event for times. Events that already happened are off the list.' + m.group(2), head)
    ticks = ''.join(f'<span style="left:{pct(x) if x > s0 else 0}%">{l}</span>' for x, l in [(s0, MON[int(s0[5:7]) - 1])] + [(x, MON[int(x[5:7]) - 1]) for x in mo])
    head = re.sub(r'<span class="rtt-plan__ticks">[\s\S]*?</span></div>', f'<span class="rtt-plan__ticks">{ticks}</span></div>', head)
    return head + '<ul class="rtt-plan__list" role="list">' + ''.join(rows) + '</ul>' + x[x.index('</ul>', x.index('<ul class="rtt-plan__list"')) + 5:]

def faq_html(qs):
    return ''.join(f'<details><summary>{q}</summary><p>{an}</p></details>' for q, an in qs)
def hist():
    h = P.HIST
    ys = ''.join(f'<span class="rtt-hist__y0">{y}</span>' for y, _, _ in h['steps'])
    go = re.search(r'<span class="rtt-hist__go">[\s\S]*?</svg></span>', b[p_hist:]).group(0)
    body = ''.join(f'<h3 data-y="{y}">{hh}</h3><p>{p}</p>' for y, hh, p in h['steps'])
    trad = '<ul>' + ''.join(f'<li><b>{k}:</b> {v}</li>' for k, v in h['today']) + '</ul>'
    fq_go = re.search(r'<span class="rtt-faqbox__go">[\s\S]*?</svg></span>', b).group(0)
    hq = P.HIST_FAQ
    return (f'<section class="h rtt-hist"><p class="rtt-hist__k">A little Christmas history</p><h2>{h["h"]}</h2><p class="rtt-hist__lede">{h["lede"]}</p><details class="rtt-hist__d" data-open-ad><summary>{ys}{go}</summary><div class="rtt-hist__body">{body}<h3>Traditions today</h3>{trad}<p class="rtt-hist__kid"><b>A fact for kids:</b> {h["kid"]}</p></div></details>'   # Dec 9 2026: no </section> here; the history FAQ box sits inside the section and the template's own </section> closes it (an extra one closed Squarespace's page section and pushed the FAQ and nearby cities out of the post)
            f'<h2 id="history-faq">Questions about Christmas {t(IN)}</h2><details class="rtt-faqbox" data-open-ad><summary><span class="rtt-faqbox__q">Looking for an answer?</span><span class="rtt-faqbox__n">{len(hq)} questions</span>{fq_go}</summary><div class="rtt-post__faq">{faq_html(hq)}</div></details>')

def gen_faq():
    qs = []
    for s in R['faq_events']:
        e = C(s); qs.append((f'When is {t(e["n"])} in 2026?', f'{t(e["when"])}, at {t(e["venue"])} in {t(e["loc"])}. Cost: {t(e["cost"])[0].lower() + t(e["cost"])[1:] if not t(e["cost"]).startswith("$") else t(e["cost"])}. ' + t(e['tip']).split('. ')[0].rstrip('.') + '.'))   # Dec 9 2026: the event's own parent tip, not one stock line eight times
    santa = [e for e in EV if 'santa' in e['ty'].split()]
    # Dec 9 2026: "most of them free" only when the hosts say so (Northern Virginia's libraries do not state a fee)
    sfree = sum(1 for e in santa if e['free'])
    tail = ', most of them free at the libraries.' if sfree * 2 > len(santa) else f', {sfree} of them free.'
    qs.append((f'Where can kids see Santa {t(IN)} in 2026?', f'{", ".join(t(e["n"]) for e in santa[:4])} and {len(santa) - 4} more Santa visits are on this page{tail}'))
    qs.append((f'What are the free Christmas events {t(IN)}?', (f'{len(FREE)} of the {N} events here are free, including {andlist([t(e["n"]) for e in FREE[:3]])}. They are listed first.' if len(FREE) > 1 else f'One of the {N} events here is free: {t(FREE[0]["n"])}. It is listed first.')))
    return qs

def ld():
    ev_nodes = []
    for e in EV:
        dts = [x for x in e['d'] if (x[3] or x[0]) >= TODAY]; x0 = dts[0]
        sd = x0[0] if not x0[3] else max(x0[0], TODAY) if False else x0[0]
        def iso(day, tm): return f'{day}T{tm}:00{e.get("off", OFF)}' if tm else day   # Dec 10 2026 (Indiana): a card in another time zone keeps its own offset
        endd = dts[-1][3] or dts[-1][0]; endt = dts[-1][2] if not dts[-1][3] else (dts[-1][2] or '')
        n = {'@type': 'Event', '@id': f'{PAGE}#event-{e["id"][3:]}', 'name': f'{plain(e["n"])}, {e["town"]}, {ST}', 'alternateName': plain(e['n']),
             'description': plain(e['body'][0]), 'startDate': iso(x0[0], x0[1]), 'endDate': iso(endd, endt) if endt else endd,
             'eventStatus': 'https://schema.org/EventScheduled', 'eventAttendanceMode': 'https://schema.org/OfflineEventAttendanceMode',
             'location': {'@type': 'Place', 'name': plain(e['venue']), 'address': {'@type': 'PostalAddress', 'streetAddress': plain(e['street']), 'addressLocality': e['loc'], 'addressRegion': e.get('st', ST), 'postalCode': e['zip'], 'addressCountry': 'US'},
                          'geo': {'@type': 'GeoCoordinates', 'latitude': e['lat'], 'longitude': e['lng']}, 'hasMap': e['maps']},
             'organizer': {'@type': 'Organization', 'name': plain(e['host'][0]), 'url': e['host'][1]},
             'url': f'{SITE}/christmas-events/{e["slug"]}', 'sameAs': e['src'], 'inLanguage': 'en-US',
             'image': ['https://res.cloudinary.com/hxoymedx/image/upload/c_fill,ar_1:1,g_auto,w_1000/f_auto,q_auto/v1791955374/Rally_Takes_The_Christmas_Train.png'],
             'audience': {'@type': 'PeopleAudience', 'audienceType': 'Families with children'}}
        if len(dts) > 1: n['subEvent'] = [{'@type': 'Event', 'name': plain(e['n']), 'startDate': iso(x[0], x[1]), 'location': {'@id': f'{PAGE}#place-{e["id"][3:]}'}} for x in dts[1:]] and None
        n.pop('subEvent', None)
        if len(dts) > 1: n['eventSchedule'] = [{'@type': 'Schedule', 'startDate': x[0], 'endDate': x[3] or x[0], **({'startTime': x[1] + ':00'} if x[1] else {}), **({'endTime': x[2] + ':00'} if x[2] else {}), 'scheduleTimezone': e.get('tz', TZ)} for x in dts]
        if e['free']: n['isAccessibleForFree'] = True; n['offers'] = {'@type': 'Offer', 'price': 0, 'priceCurrency': 'USD', 'url': e['src'], 'availability': 'https://schema.org/InStock'}
        else:
            pr = re.findall(r'\$(\d+)', plain(e['cost']))
            if pr: n['offers'] = {'@type': 'AggregateOffer', 'lowPrice': min(map(int, pr)), 'highPrice': max(map(int, pr)), 'priceCurrency': 'USD', 'url': e['src']}
        ev_nodes.append(n)
    hq = P.HIST_FAQ + gen_faq()
    # Dec 9 2026 (California SEO check): Google reads at most 110 characters of an Article headline, and an Article
    # without an image or publisher is not eligible for its rich result; the Rally train image and the site's Organization
    _hl = R['h1'] if len(R['h1']) <= 110 else R['h1'][:R['h1'][:110].rfind(' ')].rstrip(' ,:(')
    g = [{'@type': 'BlogPosting', '@id': PAGE + '#post', 'headline': _hl, 'name': R['seo_title'],
          'image': {'@type': 'ImageObject', 'url': 'https://res.cloudinary.com/hxoymedx/image/upload/c_fill,ar_1:1,g_auto,w_1000/f_auto,q_auto/v1791955374/Rally_Takes_The_Christmas_Train.png', 'width': 1000, 'height': 1000},
          'publisher': {'@id': SITE + '/#org'}, 'description': R['seo_desc'], 'url': PAGE,
          'mainEntityOfPage': {'@type': 'WebPage', '@id': PAGE, 'url': PAGE, 'name': R['seo_title'], 'isPartOf': {'@id': SITE + '/#website'}, 'breadcrumb': {'@id': PAGE + '#breadcrumb'}},
          'datePublished': '2026-12-09', 'dateModified': '2026-12-09', 'inLanguage': 'en-US', 'author': {'@id': SITE + '/#matt-and-kelsey'},
          'about': [{'@type': 'Place', 'name': NAME, 'containedInPlace': {'@type': 'State', 'name': SN}}], 'mentions': [{'@id': n['@id']} for n in ev_nodes[:12]]},
         {'@type': 'BreadcrumbList', '@id': PAGE + '#breadcrumb', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': SITE + '/'}, {'@type': 'ListItem', 'position': 2, 'name': 'Christmas Events for Kids', 'item': SITE + '/christmas-events-for-kids'},
                                                                                     ] + ([] if R.get('state') else [{'@type': 'ListItem', 'position': 3, 'name': SN, 'item': SITE + HUB}]) + [{'@type': 'ListItem', 'position': 3 if R.get('state') else 4, 'name': NAME, 'item': PAGE}]},
         {'@type': 'ItemList', '@id': PAGE + '#events', 'name': f'Christmas events for kids {IN}, 2026', 'numberOfItems': N, 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'item': {'@id': n['@id']}, 'url': n['url']} for i, n in enumerate(ev_nodes)]},
         {'@type': 'FAQPage', '@id': PAGE + '#faq', 'mainEntity': [{'@type': 'Question', 'name': plain(q), 'acceptedAnswer': {'@type': 'Answer', 'text': plain(an)}} for q, an in hq]},
         {'@type': 'Person', '@id': SITE + '/#matt-and-kelsey', 'name': 'Matt and Kelsey Cecil', 'url': SITE + '/about'}] + ev_nodes
    return '<script type="application/ld+json">' + json.dumps({'@context': 'https://schema.org', '@graph': g}, ensure_ascii=False).replace('</', '<\\/') + '</script>'

def plan_ld():
    g = []
    for pl in P.DAYS:
        its = [C(s[1]) for s in pl['stops'] if s[1]]
        g.append({'@type': 'TouristTrip', '@id': f'{PAGE}#trip-{pl["k"]}', 'name': plain(pl['ti']), 'description': plain(pl['lede']), 'touristType': 'Families with children',
                  'itinerary': {'@type': 'ItemList', 'numberOfItems': len(its), 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'item': {'@id': f'{PAGE}#event-{e["id"][3:]}'}} for i, e in enumerate(its)]}})
    return '<script type="application/ld+json" id="rtt-plan-ld">' + json.dumps({'@context': 'https://schema.org', '@graph': g}, ensure_ascii=False).replace('</', '<\\/') + '</script>'

def src():
    seen = []; [seen.append((e['src'], plain(e['host'][0]))) for e in EV if e['src'] not in [x[0] for x in seen]]
    x = b[p_src:p_src_end]; ol = re.search(r'<ol[^>]*>', x).group(0)
    return x[:x.index('<ol')] + ol + ''.join(f'<li><a href="{a(u)}" target="_blank" rel="noopener" style="color:#7a6f63">{t(n)}</a>, {urllib.parse.urlparse(u).netloc.replace("www.", "")}</li>' for u, n in seen) + '</ol></details>'

def towns_line(evs):
    tw = [x for x in R['towns'] if any(e['town'] == x for e in evs)]
    return '' if len(tw) < 2 else f"These are in {', '.join(t(x) for x in tw[:-1])} and {t(tw[-1])}."
# ---------------------------------------------------------------- assemble
free_cards = grouped(FREE); paid_cards = grouped(PAID, 'paid-town-')
first_free = free_cards[0]   # the first card sits before the open gate
how = (f'<section class="rtt-how rtt-how--own" data-own aria-labelledby="rtt-how-h"><ul class="rtt-how__who">{"".join(f"<li><strong>{k}:</strong> {v}</li>" for k, v in P.WHO)}</ul>'
       f'<h2 class="rtt-how__h" id="rtt-how-h">{P.HOW_H}</h2><ol class="rtt-how__steps">{"".join(f"<li{(" class=\"rtt-how__f\"" if i == 0 else "")}>{s}</li>" for i, s in enumerate(P.HOW))}</ol><p class="rtt-how__more">Written by Matt and Kelsey Cecil, the husband and wife behind Rally Takes the Train.</p></section>\n\n  ')
meta = f'<p class="rtt-post__meta"><span>Updated <time datetime="2026-12-09T08:00:00{OFF}">December 9, 2026</time></span><span aria-hidden="true"> &middot; </span><span>{{MIN}} min read</span></p>\n  <p class="rtt-post__lede" data-own>{P.LEDE}</p>'
post_open = b[p_post:p_meta].replace('id="rtt-post-christmas-events-roanoke-va"', f'id="rtt-post-{R["key"]}"')
out = (b[:p_post] + post_open + meta + b[p_lede_end:p_how] + how + big() + b[p_big_end:p_days] + days() + ROA(b[p_vf:p_xf]) + xf() + gate(b[p_xf_end:p_free])
       + f'<h2 id="free-h" class=""rtt-fp__h rtt-fp__h--first rtt-fp__h--free" data-n="{len(FREE)}"><span class="rtt-fp__k rtt-fp__k--in rtt-fp__k--free">Free</span> Christmas events for kids {t(IN)}</h2>\n<p class="rtt-fp__note">Free to attend, as the host lists it. {towns_line(FREE)}</p>\n\n'
       + first_free + ('' if R.get('state') else gate(b[p_ulo:p_ulo_style_end])) + '\n' + ''.join(free_cards[1:]) + ROA(b[p_book:p_paid])
       + f'<h2 id="town-paid-events" class="rtt-fp__h rtt-fp__h--paid" data-n="{len(PAID)}"><span class="rtt-fp__k rtt-fp__k--in rtt-fp__k--paid">Ticketed and paid</span> Christmas events for kids {t(IN)}</h2>\n<p class="rtt-fp__note">Admission, tickets or a fee apply. Where a host has not posted a price yet, the listing says so. {towns_line(PAID)}</p>\n\n'
       + ''.join(paid_cards) + b[p_fp:p_break] + brk() + b[b.index('<style', p_break) if False else p_xp - 0:p_xp] + xp() + b[p_xp_end:p_hist] + hist() + ROA(b[blk(b, b.index('<details class="rtt-faqbox"'), 'details'):p_faq_style])
       + b[p_faq_style:b.index('<h2 id="faq"')] + f'<h2 id="faq">{t(R["say"])}-area Christmas events for kids: <em>questions parents ask</em></h2><div class="rtt-post__faq">{faq_html(gen_faq())}</div>'
       + ROA(b[p_faq_end:p_ld]) + ld() + ROA(b[p_ld_end:p_src]) + src() + ROA(b[p_src_end:p_pl]) + plan_ld() + b[p_pl_end:])
# Dec 9 2026 (Northern Virginia): the skeleton's promise box heading, shop keepsake line and nearby-cities strip were Roanoke's
SAY = R.get('say', 'Roanoke')
out = out.replace('Every Roanoke event has to earn', f'Every {SAY} event has to earn').replace('your Roanoke Christmas outing', f'your {SAY} Christmas outing')
out = out.replace('gift-christmas-events-roanoke-va', f'gift-{R["key"]}')
if R.get('nb'):
    out = re.sub(r'(<nav class="rtt-nb"[^>]*>\s*<p class="rtt-nb__k">[^<]*</p>\s*<ul>)[\s\S]*?(</ul>\s*</nav>)',
                 lambda m: m.group(1) + ''.join(f'<li><a href="{a(u)}">Christmas Events for Kids in {t(n)}</a></li>' for u, n in R['nb']) + m.group(2), out, count=1)
# Dec 9 2026 (Matt): the state guide's region finder sits under the lede, and the regions are regions, not "towns near
# Virginia" (regions_nav.py; it also drops the old nearby strip and renames the foot strip)
if R.get('state') and R.get('nav', 'va') is not None:
    import regions_nav
    out = regions_nav.apply(out, R.get('nav') if isinstance(R.get('nav'), dict) else None)
# Dec 9 2026 (Hampton Roads QA): the share popup's per-event data (D.ev: when, town, free) and hashtag were still the
# Roanoke guide's, and the filter gate said "the perfect Roanoke Christmas outing". Rebuilt from this page's cards.
def _shw(e):
    m, d, sub = tile(e)
    return (f'runs {m} {d} {sub}' if sub.startswith('to ') else f'is on {m} {d}' if e['next'] > TODAY else f'is on today')
_dev = {e['id'][3:]: {'w': _shw(e), 'c': plain(e['town']), 'f': 1 if e['free'] else 0} for e in EV}
out = re.sub(r'D=\{"ev": \{[\s\S]*?\}\}, "img"', lambda m: 'D={"ev": ' + json.dumps(_dev) + ', "img"', out, count=1)
_tag = '#' + re.sub(r'[^A-Za-z]', '', R['name'].title()) + 'Christmas'
# Dec 9 2026 (Alabama): the skeleton's back link is Virginia's; another state's region guide goes back to its own hub
# and the "Looking further afield" list, the keep-exploring line and the town search id were Virginia's too
if ST != 'VA':
    out = re.sub(r'<p>Looking further afield\? Our <a href="/christmas-events/virginia">[\s\S]*?</p>', lambda m: R.get('afield', f'<p>Looking further afield? Our <a href="{HUB}">{SN} Christmas events for kids guide</a> lists every confirmed event in the state. The <a href="/christmas-events-for-kids">national search</a> sorts every event by distance from your town.</p>'), out, count=1)
    out = out.replace('<a href="/christmas-events/virginia">every Virginia city</a>', f'<a href="{HUB}">every {SN} city</a>').replace('xs-q-roanoke-va', f'xs-q-{R["key"]}')
if ST != 'VA': out = out.replace('<a href="/christmas-events/virginia"><span aria-hidden="true">&larr;</span> Christmas events for kids in Virginia</a>', f'<a href="{HUB}"><span aria-hidden="true">&larr;</span> Christmas events for kids in {SN}</a>')
if R.get('state'): out = out.replace(f'<a href="{HUB}"><span aria-hidden="true">&larr;</span> Christmas events for kids in {SN}</a>', '<a href="/christmas-events-for-kids"><span aria-hidden="true">&larr;</span> Christmas events for kids across the US</a>')
# Dec 9 2026 (Matt): the state guide drops the December calendar, the town search and the "Looking further afield" list
if R.get('state'):
    i = out.index('<details class="rtt-xp">'); k = out.index('<p>Looking further afield?', i); j = out.index('</p>', k) + 4
    out = out[:i] + out[j:]
if R.get('around'): out = out.replace(f'in and around {R["say"]}', R['around'])
if R.get('area'): out = out.replace(f'{R["say"]}-area', R['area'])
out = out.replace('#RoanokeChristmas', _tag).replace('placeholder="Your town, like Roanoke"', f'placeholder="Your town, like {R["towns"][0]}"')
out = out.replace('find the perfect Roanoke Christmas outing in one tap', f'find a {R.get("say", "Roanoke")} Christmas outing in one tap')
for x, y in [('"Adding this to our Christmas list! ', '"Adding this to our Christmas list. '), ('is officially planned! ', 'is officially planned. '),
             ('"Caption copied!"', '"Caption copied."'), ('"Link copied!"', '"Link copied."'), ('"Unlock the Christmas magic"', '"Unlock every filter"'),
             ('"Filters unlocked! Check', '"Filters unlocked. Check'), ('"Your map is ready!"', '"Your map is ready."'), ('"You\'re on the nice list!"', '"You\'re on the nice list."'),
             ('Post it anywhere!"', 'Post it anywhere."'), ('"Share the Christmas magic"', '"Share with a friend"'), ('when you post!"', 'when you post."'),
             ('"The elves are on it!"', '"The elves are on it."'), ('just sent a magic link to', 'just sent a link to'), ('"You unlocked a bonus door!"', '"You unlocked a bonus door."'),
             ('"Ho ho ho!"', '"Ho ho ho."')]:
    out = out.replace(x, y)
# Dec 9 2026 (Gulf Coast): the planner's heading id said -va in every state; other states get their own code (Virginia unchanged)
if ST != 'VA': out = out.replace('plan-h-va', 'plan-h-' + ST.lower())
# leftovers between the old faq box and the parents' faq: keep only what is not Roanoke content
assert 'city-roanoke' not in out, 'old anchor left'
vis = re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', out[out.index('<div class="rtt-post"'):])
words = len(H.unescape(re.sub(r'<[^>]+>', ' ', vis)).split())
out = out.replace('{MIN}', str(max(5, round(words / 230))))
open(sys.argv[2], 'w').write(out)
txt = H.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<(script|style)\b[\s\S]*?</\1>', ' ', out)))
print(f'{NAME}: {N} events ({len(FREE)} free, {len(PAID)} paid), {words} words, {len(out)//1024} KB')
bad = [w for w in ['—', '–', 'magical', 'Magical'] if w in txt] + (['magic'] if re.search(r'\bmagic\b', txt, re.I) else [])
left = re.findall(r'[^.]{0,60}\bRoanoke\b[^.]{0,40}', txt) if R['short'] != 'Roanoke' else []
print('voice issues:', bad, '| exclamations:', len(re.findall(r'[a-z]!\s', txt)))
print('Roanoke mentions (check):', len(left))

# Dec 9 2026: the block stored in the Squarespace post (sys.argv[3], optional): the sign-up gate wrapper through its own
# closing </div>. Refuses to write it unless every div, section, details and list tag balances, since a stray closing tag
# escapes the post's code block and breaks the page layout (it did: the history section closed twice).
if len(sys.argv) > 3:
    mark = '\n  \n  \n\n\n\n</div>\n\n<style class="transform-vars">'
    st = out.index('<div class="ke-gated"'); en = out.index(mark)
    blk = out[st:en].rstrip() + '\n</div>'
    bare = re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>|<!--[\s\S]*?-->', '', blk)
    off = {tg: len(re.findall(r'<%s\b' % tg, bare)) - len(re.findall(r'</%s>' % tg, bare)) for tg in ('div', 'section', 'details', 'ul', 'ol', 'li', 'nav')}
    off = {k: v for k, v in off.items() if v}
    if off: sys.exit(f'stored block not balanced: {off}')
    open(sys.argv[3], 'w').write(blk); print('stored block', sys.argv[3], len(blk))
