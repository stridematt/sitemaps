"""Render Rally Takes the Train event images from the Canva template art.

Sizes: social 1200x800 (matches Canva template), plus 16x9, 4x3, 1x1 for Google Event data.
Text is drawn per character so letter spacing and latin-ext fallback match Canva.
"""
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
import os, functools

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # pipeline/
FD = os.path.join(HERE, 'fonts')
FULL = os.path.join(FD, 'full')  # complete TTFs: see fetch_fonts.sh
import glob as _g
@functools.lru_cache(None)
def ff(name):
    return _g.glob(f'{FULL}/**/{name}.ttf', recursive=True)[0]
def fp(fam, sub, w):
    return f'{FD}/x_fontsource-{fam}-5.3.0/files/{fam}-{sub}-{w}-normal.woff'

LATIN = {
    'title': [fp('fraunces', 'latin', 700), fp('fraunces', 'latin-ext', 700)],
    'sub':   [fp('poppins', 'latin', 400), fp('poppins', 'latin-ext', 400)],
    'date':  [fp('poppins', 'latin', 700), fp('poppins', 'latin-ext', 700)],
}
SCRIPTS = {
    'LATIN':    LATIN,
    'CYRILLIC': {'title': ['NotoSerif_700Bold'], 'sub': ['NotoSans_400Regular'], 'date': ['NotoSans_700Bold']},
    'GREEK':    {'title': ['NotoSerif_700Bold'], 'sub': ['NotoSans_400Regular'], 'date': ['NotoSans_700Bold']},
    'CJK':      {'title': ['NotoSerifJP_700Bold'], 'sub': ['NotoSansJP_400Regular'], 'date': ['NotoSansJP_700Bold']},
    'THAI':     {'title': ['NotoSerifThai_700Bold'], 'sub': ['NotoSansThai_400Regular'], 'date': ['NotoSansThai_700Bold']},
    'GEORGIAN': {'title': ['NotoSerifGeorgian_700Bold'], 'sub': ['NotoSansGeorgian_400Regular'], 'date': ['NotoSansGeorgian_700Bold']},
    'ARABIC':   {'title': ['NotoNaskhArabic_700Bold'], 'sub': ['NotoSansArabic_400Regular'], 'date': ['NotoSansArabic_700Bold']},
}
SHAPED = {'THAI', 'ARABIC'}           # drawn as whole runs with text shaping
FALLBACK = {'title': ['NotoSerif_700Bold', 'NotoSerifJP_700Bold'], 'sub': ['NotoSans_400Regular', 'NotoSansJP_400Regular'],
            'date': ['NotoSans_700Bold', 'NotoSansJP_700Bold']}
STATE = {'script': 'LATIN'}

@functools.lru_cache(None)
def _paths_for(script, role):
    out = []
    for p in SCRIPTS[script][role] + FALLBACK[role]:
        out.append(p if p.startswith('/') else ff(p))
    return tuple(out)

def _paths(role):
    return _paths_for(STATE['script'], role)

class _Fonts(dict):
    def __getitem__(self, role):
        return _paths(role)
FONTS = _Fonts()

def use_script(script):
    STATE['script'] = script if script in SCRIPTS else 'LATIN'

RED, GRAY, GOLD = '#c0392b', '#4a4a4a', '#d4a437'
G0, G1 = (0xfd, 0xf8, 0xf1), (0xf7, 0xec, 0xe0)

@functools.lru_cache(None)
def cmap(path):
    return set(TTFont(path).getBestCmap().keys())

@functools.lru_cache(None)
def font(path, size):
    return ImageFont.truetype(path, size, layout_engine=ImageFont.Layout.RAQM)

def supported(role, text):
    allc = set().union(*[cmap(p) for p in FONTS[role]])
    return [c for c in text if ord(c) not in allc and not c.isspace()]

def pick(role, ch):
    for p in FONTS[role]:
        if ord(ch) in cmap(p):
            return p
    return FONTS[role][0]

def _shaped():
    return STATE['script'] in SHAPED

def _dir():
    return 'rtl' if STATE['script'] == 'ARABIC' else None

def text_width(role, text, size, track):
    if _shaped():
        return font(FONTS[role][0], size).getlength(text, direction=_dir())
    return sum(font(pick(role, c), size).getlength(c) + track for c in text) - (track if text else 0)

def draw_line(d, role, text, size, track, cx, cy, fill, maxw=None):
    if STATE['script'] == 'CJK' and role in ('sub', 'date'):
        track = track * 0.25
    if maxw:
        w = text_width(role, text, size, track)
        if w > maxw:
            k = maxw / w; size = int(size * k); track = track * k
    if _shaped():
        f = font(FONTS[role][0], size)
        d.text((cx, cy), text, font=f, fill=fill, anchor='mm', direction=_dir())
        return
    x = cx - text_width(role, text, size, track) / 2
    for c in text:
        f = font(pick(role, c), size)
        d.text((x, cy), c, font=f, fill=fill, anchor='lm')
        x += f.getlength(c) + track

def wrap(role, text, size, track, maxw):
    words, sep = _tokens(text)
    lines, cur = [], ''
    for w in words:
        t = (cur + sep + w).strip() if cur else w
        if text_width(role, t, size, track) <= maxw or not cur:
            cur = t
        else:
            lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

def _tokens(text):
    if STATE['script'] == 'CJK' and len(text.split()) < 3:
        import re as _re
        toks = _re.findall(r'[A-Za-z0-9&.\'’-]+|.', text)
        return toks, ''
    out = []
    for w in text.split():
        # keep French-style spaced punctuation and closing quotes with the word before
        if out and (w in (':', ';', '!', '?', '»', '›', '–', '—', '-') or w[:1] in ':;!?»›'):
            out[-1] += ' ' + w
        elif out and out[-1] in ('«', '‹', '„', '“'):
            out[-1] += ' ' + w
        else:
            out.append(w)
    return out, ' '

def balanced(text, s, maxw, n):
    ws, sep = _tokens(text)
    if n == 1:
        return [text] if text_width('title', text, s, 0) <= maxw else None
    best = None
    import itertools
    combos = itertools.combinations(range(1, len(ws)), n - 1) if len(ws) < 40 or n < 3 else []
    for cuts in combos:
        idx = (0,) + cuts + (len(ws),)
        ls = [sep.join(ws[idx[i]:idx[i+1]]).strip() for i in range(n)]
        if any(l[:1] in '、。，」）・' for l in ls[1:]):
            continue
        m = max(text_width('title', l, s, 0) for l in ls)
        if m <= maxw and (best is None or m < best[0]): best = (m, ls)
    return best[1] if best else None

def smart_title(text, base, maxw, max_lines, cap, floor, one_line_min):
    """1 line at playbook size if it fits and is big enough; else the line count giving the largest size."""
    if base >= one_line_min and balanced(text, base, maxw, 1): return base, [text]
    best = None
    for n in range(2, max_lines + 1):
        s = cap
        while s >= floor:
            ls = balanced(text, s, maxw, n)
            if ls:
                if best is None or s > best[0] + 4: best = (s, ls)
                break
            s -= 2
    if best: return best
    if balanced(text, base, maxw, 1): return base, [text]
    return floor, wrap('title', text, floor, 0, maxw)

def fit_title(text, base, maxw, max_lines, min_size):
    """Largest size <= base where the title fits in max_lines lines, balanced."""
    s = base
    while s >= min_size:
        lines = wrap('title', text, s, 0, maxw)
        if len(lines) <= max_lines:
            if len(lines) == 2:  # balance two lines
                ws = text.split(); best = None
                for i in range(1, len(ws)):
                    a, b = ' '.join(ws[:i]), ' '.join(ws[i:])
                    m = max(text_width('title', a, s, 0), text_width('title', b, s, 0))
                    if m <= maxw and (best is None or m < best[0]): best = (m, [a, b])
                if best: lines = best[1]
            return s, lines
        s -= 2
    return min_size, wrap('title', text, min_size, 0, maxw)[:max_lines]

@functools.lru_cache(None)
def full_canvas():
    return Image.open(os.path.join(HERE, 'ref', 'wreath.png')).convert('RGBA')

@functools.lru_cache(None)
def wreath():
    im = Image.open(os.path.join(HERE, 'ref', 'wreath.png')).convert('RGBA')
    return im.crop(im.getbbox())

def background(W, H):
    g = Image.new('RGB', (W, 1))
    for x in range(W):
        t = x / (W - 1)
        g.putpixel((x, 0), tuple(round(G0[i] + (G1[i] - G0[i]) * t) for i in range(3)))
    im = g.resize((W, H))
    d = ImageDraw.Draw(im)
    k = W / 1200 if W / H >= 1.2 else H / 800
    o, i = round(34 * k), round(46 * k)
    d.rectangle([o, o, W - 1 - o, H - 1 - o], outline=GOLD, width=max(2, round(2 * k)))
    d.rectangle([i, i, W - 1 - i, H - 1 - i], outline=GOLD, width=1)
    return im, d

# Layout per size: wreath box (cx, top, height), title zone, sizes
LAYOUTS = {
    'social': dict(W=1200, H=800, ttop=536, tmax=1036),
    '16x9':   dict(W=1200, H=675, u=0.86, tmax=1036, lines=2, whmax=380),
    '4x3':    dict(W=1200, H=900, u=1.04, tmax=1036, lines=2, whmax=480),
    '1x1':    dict(W=1200, H=1200, u=1.3, tmax=980, lines=3, whmax=640),
}

def playbook_size(title):
    n = len(title)
    return 56 if n <= 22 else 52 if n <= 30 else 46 if n <= 36 else 40 if n <= 46 else 34

def render(kind, title, subtitle, date):
    L = LAYOUTS[kind]
    W, H = L['W'], L['H']
    im, d = background(W, H)
    if kind == 'social':
        full = full_canvas().resize((1200, 800), Image.LANCZOS)
        im.paste(full, (0, 0), full)
        base = playbook_size(title)
        size, lines = smart_title(title, base, L['tmax'], 2, 46, 30, 40)
        lh = size * 1.2
        first_cy = L['ttop'] + size * 0.7 - 3 - (len(lines) - 1) * lh
        for n, ln in enumerate(lines):
            draw_line(d, 'title', ln, size, 0, W / 2, first_cy + n * lh, RED)
        divy = max(L['ttop'] + size * 1.58, L['ttop'] + 86) + 1
        d.rectangle([W / 2 - 90, divy, W / 2 + 90, divy + 6], fill=GOLD)
        subcy = divy + 46
        draw_line(d, 'sub', subtitle, 43, 5.75, W / 2, subcy, GRAY, W - 220)
        draw_line(d, 'date', date, 32, 12, W / 2, subcy + 59, GOLD, W - 220)
        return im
    u = L['u']
    base = round(playbook_size(title) * u)
    size, lines = smart_title(title, base, L['tmax'], L['lines'], round(50 * u), round(30 * u), round(40 * u))
    lh = size * 1.2
    stack = (94 + 54 + 46 + 59 + 16) * u + (len(lines) - 1) * lh
    inner = H - 2 * 46
    pad = 30 * u
    wh = int(min(L['whmax'], max(200, inner - stack - 2 * pad)))
    top = 46 + (inner - (wh + stack)) / 2
    wr = wreath()
    wb = wr.resize((round(wr.width * wh / wr.height), wh), Image.LANCZOS)
    im.paste(wb, ((W - wb.width) // 2, round(top)), wb)
    cy = top + wh + 94 * u
    for n, ln in enumerate(lines):
        draw_line(d, 'title', ln, size, 0, W / 2, cy + n * lh, RED)
    divy = cy + (len(lines) - 1) * lh + 54 * u
    dw = 180 * u
    d.rectangle([W / 2 - dw / 2, divy, W / 2 + dw / 2, divy + round(7 * u) - 1], fill=GOLD)
    subcy = divy + 46 * u
    draw_line(d, 'sub', subtitle, round(43 * u), 5.75 * u, W / 2, subcy, GRAY, W - 220)
    draw_line(d, 'date', date, round(32 * u), 12 * u, W / 2, subcy + 59 * u, GOLD, W - 220)
    return im

if __name__ == '__main__':
    import sys
    os.makedirs('out', exist_ok=True)
    for k in LAYOUTS:
        render(k, '46th Annual Christmas Stroll', 'Bozeman, MT  |  Free', 'DEC 5, 2026').save(f'out/test_{k}.png')
