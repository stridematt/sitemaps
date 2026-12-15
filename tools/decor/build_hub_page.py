"""The decorations hub page, /gift-guides/best-christmas-decorations (Dec 14 2026, Matt: "optimize this so it actually
feels like a huge [hub], like christmas gifts for kids").

Builds one code block in the gifts hub's style: a hero card with stats, chip navigation, Rally's Decoration Finder
(filled in by the gift widget from the catalog embedded below; without the widget it is a set of room links), the
five rooms, the #1 pick in every category, every guide, tips, the book and the FAQ, with one JSON-LD graph.
Photos in the hero, the rooms and the top picks are Amazon images from the Creators API (gift_api_cache), so the
page looks finished before the widget runs; the widget adds today's prices and the gift list.

  python3 tools/decor/build_hub_page.py   ->  tools/decor/hub-page.html
"""
import json, os, html

D = os.path.dirname(os.path.abspath(__file__))
spec = lambda s: json.load(open(os.path.join(D, 'specs', s + '.json')))
hubspec = lambda s: json.load(open(os.path.join(D, 'hubs', s + '.json')))
E = lambda s: html.escape(str(s), quote=True)
SITE = 'https://www.rallytakesthetrain.com'
IMG = lambda i: f'https://m.media-amazon.com/images/I/{i}._SL200_.jpg'
SRC = lambda i, sizes: f'src="https://m.media-amazon.com/images/I/{i}._SL200_.jpg" srcset="https://m.media-amazon.com/images/I/{i}._SL200_.jpg 200w, https://m.media-amazon.com/images/I/{i}._SL400_.jpg 400w" sizes="{sizes}"'
UPDATED = 'December 15, 2026'

# Amazon image ids from the Creators API cache (gift_api_cache, Dec 14 2026)
IMGS = {
    'B00486GE48': '41osLatDcqL', 'B0H2HFYD23': '517U5T6HpVL', 'B0GH6VJST2': '51YKF8NdFRL', 'B0HQ168DXP': '51Jhz3zrwYL',
    'B07G43KS2G': '51LW3VeKT1L', 'B07T4XSKB9': '41oRD4L28xL', 'B0BY7YJCCQ': '516LGqQuLvL', 'B00EJ2DAX4': '51Aerf3xWVL',
    'B0DG59YPDB': '41W3VQDUqvL', 'B00EJ2E1HI': '41omsDd4AEL', 'B0CNCVYMR4': '41iPYzPHC6L', 'B07XW83ZG4': '61H-+XdG4GL',
    'B07G5L1L8V': '31dpyjZFTOL', 'B08MFMCR7G': '510knQ6EnqL', 'B00164M9XA': '313-tmS7C0L', 'B01N3ZCC5I': '51FczRVZXuL',
    'B0FG7MYRYT': '51as-uxolTL', 'B087TQC21Y': '51Pb9XGa0TL', 'B0GJ9V42V9': '51ehS5KI3PL', 'B07XQDBDLP': '516m1bfi1jL',
    # Dec 15 2026: first choices of the 16 new guides
    'B01KKNFTPC': '41D8TW3i+iL',
    'B07JKXPKJY': '31gLT-U8j-L',
    'B07Q21ZRMQ': '31XWxOYJxTL',
    'B07R6XLKYW': '41FDRvsecWL',
    'B08HCVH772': '51UuiXm6reL',
    'B09CKQ2BGX': '51ehD94niVL',
    'B0CBM63K77': '51hRliqtNwL',
    'B0CSHNRB37': '51eYy+eGyLL',
    'B0D7X6Q3TR': '51N68d1wQaL',
    'B0DDSVGJ4W': '51Ca1sTChKL',
    'B0DHCBKJ73': '61qaH-FX6jL',
    'B0FFN1BSSS': '51BMmiBg+2L',
    'B0GTM1WF8G': '51NFQ1zh3hL',
    'B0H33LJW89': '41IMnvUUPNL',
    'B0HF8PMMXB': '51eOGx5Wk8L',
    'B0HK61TM8S': '51ng893e+LL',
}

CAT = {  # section id -> (guide slug, label)
    'trees': ('best-artificial-christmas-trees', 'Artificial trees'), 'lights': ('best-christmas-tree-lights', 'Tree lights'),
    'ornaments': ('best-christmas-ornaments', 'Ornaments'), 'tree-toppers': ('best-christmas-tree-toppers', 'Tree toppers'),
    'tree-skirts': ('best-christmas-tree-skirts-and-collars', 'Tree skirts and collars'), 'ribbon': ('best-christmas-ribbon-and-bows', 'Ribbon and bows'),
    'outdoor-lights': ('best-outdoor-christmas-lights', 'Outdoor lights'), 'wreaths': ('best-christmas-wreaths', 'Wreaths'),
    'outdoor': ('best-outdoor-christmas-decorations', 'Yard decorations'), 'garlands': ('best-christmas-garlands', 'Garlands'),
    'stockings': ('best-christmas-stockings', 'Stockings'), 'pillows': ('best-christmas-pillows-and-blankets', 'Pillows and throws'),
    'candles': ('best-christmas-window-candles', 'Window candles'), 'nutcrackers': ('best-christmas-nutcrackers', 'Nutcrackers'),
    'table': ('best-christmas-table-decorations', 'Table decorations'), 'villages': ('best-christmas-village-sets', 'Christmas villages'),
    'nativity': ('best-nativity-sets', 'Nativity sets'), 'trains': ('best-christmas-train-sets', 'Train sets'),
    'advent': ('best-advent-calendars', 'Advent calendars'), 'kids': ('best-christmas-decorations-for-kids', 'Decorations for kids'),
    # Dec 15 2026: 16 new guides
    'tree-stands': ('best-christmas-tree-stands', 'Tree stands'), 'tree-storage': ('best-christmas-tree-storage', 'Tree storage bags'),
    'ornament-storage': ('best-ornament-storage', 'Ornament storage'), 'inflatables': ('best-christmas-inflatables', 'Inflatables'),
    'projectors': ('best-christmas-light-projectors', 'Light projectors'), 'door-mats': ('best-christmas-door-mats', 'Door mats'),
    'led-candles': ('best-led-christmas-candles', 'Flameless candles'), 'lanterns': ('best-christmas-lanterns', 'Lanterns'),
    'snow-globes': ('best-christmas-snow-globes', 'Snow globes'), 'music-boxes': ('best-christmas-music-boxes', 'Music boxes'),
    'centerpieces': ('best-christmas-centerpieces', 'Centerpieces'), 'tablecloths': ('best-christmas-tablecloths', 'Tablecloths and runners'),
    'kitchen': ('best-christmas-kitchen-decor', 'Kitchen decor'), 'gingerbread': ('best-gingerbread-house-kits', 'Gingerbread house kits'),
    'elf': ('best-elf-on-the-shelf-accessories', 'Elf on the Shelf'), 'eve-box': ('best-christmas-eve-box-ideas', 'Christmas Eve boxes'),
}
ROOMS = [
    ('tree', 'The tree', 'christmas-decorations-for-the-tree', ['trees', 'tree-stands', 'lights', 'ornaments', 'tree-toppers', 'tree-skirts', 'ribbon', 'tree-storage', 'ornament-storage'],
     'From the tree itself to the last bow: lights, ornaments, a topper and a skirt, in the order you hang them.', 'B00486GE48'),
    ('outside', 'Outside and the front door', 'christmas-decorations-outdoor', ['outdoor-lights', 'projectors', 'wreaths', 'door-mats', 'outdoor', 'inflatables'],
     'The roofline, the door and one standout in the yard: the three things that make a house look ready from the street.', 'B0BY7YJCCQ'),
    ('living', 'Mantel and living room', 'christmas-decorations-mantel-and-living-room', ['garlands', 'stockings', 'pillows', 'candles', 'led-candles', 'lanterns', 'nutcrackers', 'snow-globes', 'music-boxes'],
     'Garland and stockings on the fireplace, a cozy throw on the couch and a candle glowing in every front window.', 'B00EJ2E1HI'),
    ('display', 'Tables and displays', 'christmas-decorations-table-and-displays', ['table', 'centerpieces', 'tablecloths', 'kitchen', 'villages', 'nativity'],
     'A dinner table that survives the cookie decorating, a village that grows each year and a nativity for the shelf.', 'B01N3ZCC5I'),
    ('kids', 'Kids and traditions', 'christmas-decorations-kids-and-traditions', ['trains', 'advent', 'kids', 'gingerbread', 'elf', 'eve-box'],
     'A train circling the tree, a countdown to open each morning and decorations small hands are allowed to touch.', 'B087TQC21Y'),
]

def build():
    guides = {cid: spec(slug) for cid, (slug, _) in CAT.items()}
    total = sum(len(g['items']) for g in guides.values())
    first = {cid: next(i for i in g['items'] if i['asin'] == g['quick'][0]['asin']) for cid, g in guides.items()}
    tag = 'rallytakesthe-20'

    # catalog for the finder: room -> categories -> [asin, short name]
    catalog = {'rooms': [{'id': r[0], 'name': r[1], 'hub': r[2], 'cats': [{'id': c, 'name': CAT[c][1], 'slug': CAT[c][0],
                'items': [[i['asin'], i.get('short', i['name'])] for i in guides[c]['items']]} for c in r[3]]} for r in ROOMS]}

    css = open(os.path.join(D, 'hub-page.css')).read()
    o = [f'<style id="rdx-css">{css}</style>', '<div class="rdx" id="rdx">']

    # hero
    mosaic = ''.join(f'<img {SRC(IMGS[a], "(min-width:900px) 190px, 22vw")} alt="{E(first_name)}" width="200" height="200" decoding="async">'
                     for k, (a, first_name) in enumerate([('B00486GE48', 'Artificial Christmas tree'), ('B00EJ2DAX4', 'Prelit Christmas wreath'),
                                                          ('B00EJ2E1HI', 'Prelit Christmas garland'), ('B0CNCVYMR4', 'Embroidered Christmas stocking')]))
    o.append(f'''<section class="rdx-hero" aria-label="Christmas decorations for every room"><div class="rdx-card"><div class="rdx-copy">
<p class="rdx-eyebrow">Christmas decorating guide · {len(ROOMS)} rooms · {len(CAT)} guides</p>
<p class="rdx-lead">Decorating the whole house for Christmas? Start with a room. I sorted {total} highly rated decorations into {len(CAT)} guides, from the tree and the front door to the mantel, the table and the kids’ traditions, with today’s Amazon price on every one.</p>
<div class="rdx-btns"><a class="rdx-btn" href="#rdx-find">Find decorations for my home</a><a class="rdx-btn rdx-btn--ghost" href="#rooms">Browse by room</a></div>
<ul class="rdx-trust">
<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>Every pick is rated above 4 stars by Amazon shoppers and ranks among its best sellers</li>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>Today’s Amazon price on every product, checked every hour</li>
<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>Chosen with kids, pets and busy December evenings in mind</li>
</ul>
<p class="rdx-by"><span class="rdx-dot" aria-hidden="true">K</span><span><b>Kelsey Lizee Cecil</b>, mom and author of Rally Takes the Train<br>Updated {UPDATED}</span></p>
<p class="rdx-disc">As an Amazon Associate we earn from qualifying purchases.</p>
</div><figure class="rdx-mos">{mosaic}<figcaption>First choices from the tree, door, mantel and stocking guides</figcaption></figure>
<ul class="rdx-stats"><li><b>{len(CAT)}</b><span>decorating guides</span></li><li><b>{total}</b><span>rated picks</span></li><li><b>{len(ROOMS)}</b><span>rooms covered</span></li><li><b>Dec 15</b><span>last updated, 2026</span></li></ul>
</div></section>''')

    # chips
    o.append('<nav class="rdx-chips" aria-label="On this page"><a class="on" aria-current="true" href="#rdx-find">Decoration finder</a><a href="#rooms">By room</a>'
             '<a href="#top-picks">#1 in every category</a><a href="#guides">All ' + str(len(CAT)) + ' guides</a><a href="#how">How to decorate</a>'
             '<a href="#faq">Questions</a><a class="rdx-ml" href="#rdx-find" data-rdx="list" role="button">My gift list</a></nav>')

    # finder (the widget replaces the inside of .rdx-fbox; the links are the no-script version)
    fb = ''.join(f'<a class="rdx-fl" href="/gift-guides/{r[2]}">{E(r[1])}</a>' for r in ROOMS)
    o.append(f'''<section class="rdx-band rdx-band--cream" id="rdx-find" aria-labelledby="rdx-find-h"><div class="rdx-in"><div class="rdx-head">
<p class="rdx-k">Rally’s Decoration Finder</p><h2 id="rdx-find-h">Find decorations for your home in 2 taps</h2>
<p class="rdx-sub">Pick a part of the house and a budget. You get the best rated picks with today’s price, ready to add to your list.</p></div>
<div class="rdx-fbox" id="rdx-fbox" data-ga-view="decor_finder"><p class="rdx-q" id="rdx-q1">Which part of the house?</p><div class="rdx-opts" role="group" aria-labelledby="rdx-q1">{fb}</div></div>
<p class="rdx-sr" id="rdx-live" role="status" aria-live="polite"></p>
</div></section>''')

    # rooms
    cards = []
    for rid, name, hub, cats, blurb, img in ROOMS:
        n = sum(len(guides[c]['items']) for c in cats)
        links = ''.join(f'<a href="/gift-guides/{CAT[c][0]}">{E(CAT[c][1])}</a>' for c in cats)
        cards.append(f'''<li class="rdx-room"><a class="rdx-room__img" href="/gift-guides/{hub}" tabindex="-1" aria-hidden="true"><img {SRC(IMGS[img], "(min-width:900px) 130px, 88px")} alt="" width="200" height="200" loading="lazy" decoding="async"></a>
<div class="rdx-room__b"><h3><a href="/gift-guides/{hub}">{E(name)}</a></h3><p>{E(blurb)}</p><p class="rdx-room__c">{links}</p>
<a class="rdx-room__go" href="/gift-guides/{hub}">Shop {E(name[0].lower() + name[1:])} · {n} picks <span aria-hidden="true">→</span></a></div></li>''')
    o.append(f'''<section class="rdx-band" id="rooms" aria-labelledby="rooms-h"><div class="rdx-in"><div class="rdx-head"><p class="rdx-k">Room by room</p>
<h2 id="rooms-h">Christmas decorations by room</h2><p class="rdx-sub">Five rooms, each with a first choice in every category and a link to the full guide.</p></div>
<ol class="rdx-rooms" role="list">{"".join(cards)}</ol></div></section>''')

    # #1 in every category
    tiles = []
    for rid, name, hub, cats, blurb, img in ROOMS:
        for c in cats:
            it = first[c]
            tiles.append(f'''<li class="rdx-tile" data-asin="{it['asin']}"><a class="rdx-tile__img" href="/go/{it['asin']}?src=hub" rel="sponsored nofollow noopener" target="_blank" tabindex="-1" aria-hidden="true"><img {SRC(IMGS[it['asin']], "(min-width:900px) 200px, (min-width:600px) 30vw, 45vw")} alt="" width="200" height="200" loading="lazy" decoding="async"></a>
<p class="rdx-tile__k"><a href="/gift-guides/{CAT[c][0]}">{E(CAT[c][1])}</a></p><h3 data-t="{E(it['name'])}">{E(it.get('short', it['name']))}</h3><span class="rdx-tile__p lv-shp" data-la="{it['asin']}"></span>
<a class="rdx-tile__buy" href="/go/{it['asin']}?src=hub" rel="sponsored nofollow noopener" target="_blank">Get it before Christmas</a></li>''')
    o.append(f'''<section class="rdx-band rdx-band--cream" id="top-picks" aria-labelledby="top-h"><div class="rdx-in"><div class="rdx-head"><p class="rdx-k">Start here</p>
<h2 id="top-h">The #1 pick in every category</h2><p class="rdx-sub">One first choice from each of the {len(CAT)} guides. Tap a category name to see all its picks.</p></div>
<ol class="rdx-tiles" role="list">{"".join(tiles)}</ol></div></section>''')

    # all guides
    cols = []
    for rid, name, hub, cats, blurb, img in ROOMS:
        lis = ''.join(f'<li><a href="/gift-guides/{CAT[c][0]}">{E(CAT[c][1])}<span class="rdx-sr">, {len(guides[c]["items"])} picks</span></a><span aria-hidden="true">{len(guides[c]["items"])} picks</span></li>' for c in cats)
        cols.append(f'<div class="rdx-gcol"><h3><a href="/gift-guides/{hub}">{E(name)}</a></h3><ul role="list">{lis}</ul></div>')
    o.append(f'''<section class="rdx-band" id="guides" aria-labelledby="guides-h"><div class="rdx-in"><div class="rdx-head"><p class="rdx-k">Every guide</p>
<h2 id="guides-h">All {len(CAT)} Christmas decoration guides</h2><p class="rdx-sub">Each guide has 12 to 15 picks, a budget table, buying tips and answers to the questions parents ask.</p></div>
<div class="rdx-gcols">{"".join(cols)}</div></div></section>''')

    # how to decorate
    tips = [
        ('Start where everyone looks', 'The tree and the front door get seen every single day of December. Finish those two first, then add a room at a time as the weekends allow.'),
        ('Choose two or three colors', 'Red and green, white and gold, or plaid and natural wood. Repeating a short palette from the porch to the mantel makes a house feel decorated on purpose.'),
        ('Plan the light before the stuff', 'Count your outlets inside and out, then lean on battery lights with timers. A house that switches itself on at dusk feels festive every evening with no chores.'),
        ('Give kids their own corner', 'A felt tree, a window they can cling decorate or a tabletop tree that is theirs keeps the fragile pieces safe and gives little helpers a real job.'),
        ('Buy once, keep for years', 'Spend more on the things you use every Christmas, like the tree, the wreath and the stockings. Save on ribbon, linens and ornaments that come and go.'),
        ('Pack it by room in January', 'Label one box per room as you take things down. Next year the whole house goes up in an afternoon instead of a weekend.'),
    ]
    tl = ''.join(f'<li><b>{E(t)}</b><p>{E(p)}</p></li>' for t, p in tips)
    o.append(f'''<section class="rdx-band rdx-band--cream" id="how" aria-labelledby="how-h"><div class="rdx-in"><div class="rdx-head"><p class="rdx-k">Plan it</p>
<h2 id="how-h">How to decorate for Christmas without the overwhelm</h2></div><ol class="rdx-how" role="list">{tl}</ol></div></section>''')

    # the book
    o.append(f'''<section class="rdx-band" id="story" aria-labelledby="story-h"><div class="rdx-in rdx-story"><div><p class="rdx-k">Our own Christmas train story</p>
<h2 id="story-h">Rally Takes the Train</h2><p>Kelsey’s hand painted, rhyming picture book follows Rally the corgi on a cozy train ride. It is a sweet story to read under the tree and an easy gift to tuck beside the decorations.</p>
<div class="rdx-btns"><a class="rdx-btn" href="https://www.amazon.com/dp/B0BLJG8VKL?tag={tag}" rel="sponsored noopener" target="_blank" data-aff="amazon" data-book="Rally Takes the Train">Paperback on Amazon</a><a class="rdx-btn rdx-btn--line" href="/our-story">Read our story</a></div></div></div></section>''')

    # FAQ
    faq = [
        ('What Christmas decorations should I buy first?', 'Start with the decorations everyone sees every day: the tree with its lights and the front door wreath. Then add garland and stockings for the mantel, and outdoor lights if you have time.'),
        ('How many Christmas decorations do I need for a whole house?', 'Fewer than you think. A tree, a wreath, mantel garland with stockings, one yard focal point and a candle in the front windows covers most homes. Add rooms as traditions grow.'),
        ('Are artificial Christmas decorations worth buying?', 'For the pieces you use every year, yes. A good artificial tree, prelit wreath and garland last many seasons and need no watering or cleanup.'),
        ('How do I choose Christmas decorations that are safe with kids and pets?', 'Use shatterproof ornaments on the lower branches, battery lights instead of cords in reach, a tree collar around the stand and soft or felt decorations for little ones.'),
        ('How are the decorations on this page chosen?', f'Every product passes Amazon’s above 4 star rating filter and ranks among Amazon’s better sellers, so each rating has many shoppers behind it. Each of the {len(CAT)} guides has 12 to 15 picks.'),
        ('Will decorations ordered today arrive before Christmas?', 'Many do. Each product page on Amazon shows the delivery date for your address before you buy, so check it there, and order personalized items like stockings first since they take longer.'),
    ]
    fl = ''.join(f'<details><summary>{E(q)}</summary><p>{E(a)}</p></details>' for q, a in faq)
    o.append(f'''<section class="rdx-band rdx-band--cream" id="faq" aria-labelledby="faq-h"><div class="rdx-in rdx-narrow"><div class="rdx-head"><p class="rdx-k">Good questions</p>
<h2 id="faq-h">Christmas decorating questions parents ask</h2></div><div class="rdx-faq">{fl}</div></div></section>''')

    o.append(f'<script type="application/json" id="rdx-data">{json.dumps(catalog, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")}</script>')
    o.append('</div>')

    page = SITE + '/gift-guides/best-christmas-decorations'
    ld = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'CollectionPage', '@id': page + '#page', 'url': page, 'name': 'The Best Christmas Decorations for 2026',
         'description': f'{total} highly rated Christmas decorations in {len(CAT)} guides for every room: the tree, outside, the mantel and living room, tables and displays, and kids.',
         'dateModified': '2026-12-15', 'inLanguage': 'en-US', 'mainEntity': {'@id': page + '#guides'}},
        {'@type': 'ItemList', '@id': page + '#guides', 'name': 'Christmas decoration guides', 'numberOfItems': len(CAT),
         'itemListElement': [{'@type': 'ListItem', 'position': k + 1, 'name': CAT[c][1], 'url': SITE + '/gift-guides/' + CAT[c][0]}
                             for k, c in enumerate([c for r in ROOMS for c in r[3]])]},
        {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': SITE + '/'},
                                                         {'@type': 'ListItem', 'position': 2, 'name': 'Christmas decorations', 'item': page}]},
        {'@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in faq]},
    ]}
    o.append(f'<script type="application/ld+json" id="rdx-ld">{json.dumps(ld, ensure_ascii=False, separators=(",", ":"))}</script>')
    out = '\n'.join(o)
    open(os.path.join(D, 'hub-page.html'), 'w').write(out)
    print(len(out), 'bytes,', total, 'picks')

if __name__ == '__main__':
    build()
