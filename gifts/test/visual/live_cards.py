"""Live Amazon details (Creators API) on the hub results, Kelsey's #1 row, an age guide and the gift list.

Run from the repo root (needs Playwright for Python and Pillow):
    python3 -I gifts/test/visual/live_cards.py
The gift API and Amazon's image host are stubbed: nothing reaches the live site or Amazon. Screenshots go to a temp
folder printed at the end.
"""
import os, io, json, tempfile, asyncio
from PIL import Image, ImageDraw
from playwright.async_api import async_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(tempfile.gettempdir(), 'gift-shots'); os.makedirs(OUT, exist_ok=True)
src = open(os.path.join(HERE, '../../public/inject.js')).read()

def png(color):
    im = Image.new('RGB', (500, 500), 'white'); d = ImageDraw.Draw(im)
    d.rounded_rectangle((90, 140, 410, 380), 30, fill=color); d.ellipse((150, 330, 230, 410), fill='#333'); d.ellipse((270, 330, 350, 410), fill='#333')
    b = io.BytesIO(); im.save(b, 'PNG'); return b.getvalue()
IMG = png('#c0392b')

def live(i, out=False, stars=True):
    d = {"image": f"https://m.media-amazon.com/images/I/p{i}.png", "thumb": f"https://m.media-amazon.com/images/I/p{i}.png",
         "livePrice": None if out else f"${19 + i * 7}.99", "amount": None if out else 19 + i * 7 + .99,
         "was": f"${29 + i * 7}.99" if i % 2 == 0 and not out else None, "savePct": 25 if i % 2 == 0 and not out else None,
         "stars": (4.8 - i * .1) if stars else None, "reviews": 1200 + i * 311 if stars else None, "inStock": not out,
         "asOf": "2026-12-14T17:07:00.000Z"}
    return d

# hub
G = [("1", "LEGO DUPLO Number Train", "Stack, count and pull", "B0AAAAAAA1"), ("2", "BRIO My First Railway Beginner Pack", "A first train set", "B0AAAAAAA2"),
     ("3", "Melissa & Doug Ice Cream Counter", "Pretend play", "B0AAAAAAA3"), ("4", "Story Time Chess", "Chess through stories", "B0AAAAAAA4"),
     ("5", "MAGNA-TILES Coral Reef 25-Piece Set", "Magnets and sea animals", "B0AAAAAAA5")]
rows = ''.join('<div class="rh-board__row"><span class="rh-board__age">%s</span><span class="rh-board__gift"><a href="https://www.amazon.com/dp/%s?tag=x">%s</a></span><span class="rh-board__why">%s</span></div>' % (a, asin, t, w) for a, t, w, asin in G)
hub = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:system-ui;margin:0;background:#fbf5ec}.rh-board__row{display:grid;grid-template-columns:50px 1fr 1fr;padding:8px}</style></head><body><nav class="rh-jump"><a href="#finder">Gift finder</a></nav><div id="sections"><section id="ages" style="padding:20px">' + rows + '</section></div><div style="height:600px"></div></body></html>'
T = ["Hot Wheels City Ultimate T-Rex Transporter with 2 Cars", "Primal Hatch Megalodon Hatching Shark Egg", "Monopoly Junior Dinosaur Edition Game",
     "National Geographic Light-Up Dinosaur Terrarium Kit", "Play-Doh Dino Starter Set", "VTech Chomp and Count Dino"]
items = [{"asin": "B0%08d" % i, "title": T[i], "category": "pretend", "ages": "5 to 9", "picked": i < 2, "href": "/go/B0%08d" % i, "price": "About $24",
          "kelsey": "A fun surprise." if i < 2 else None, **live(i, out=(i == 5))} for i in range(6)]
search = json.dumps({"results": items, "understood": {"age": 6, "interests": ["dinosaur"]}})

# age guide stand-in in the page's own card markup
cards = ''.join(f'<li class="gg2-item" id="p{i}"><div class="gg2-item__b"><p class="gg2-meta">LEGO · Train toy</p><h3>{t}</h3><p class="gg2-fit"><b>About $90</b> · Best for kids who love trains</p><p class="gg2-desc">A long description of why this is good for a seven year old.</p><div class="gg2-btns"><a href="https://www.amazon.com/dp/B0CCCCCCC{i}?tag=rallytakesthe-20">See it on Amazon</a></div></div></li>' for i, t in enumerate(["LEGO City Vintage Steam Train 60511", "Snap Circuits Jr.", "Kanoodle Extreme", "Crayola Light-Up Tracing Pad"]))
cards += '<li class="gg2-item" id="p9"><div class="gg2-item__b"><p class="gg2-meta">MAGNA-TILES</p><h3>MAGNA-TILES Pet Playhouse 50-Piece Set</h3><p class="gg2-fit"><b>About $70</b> · Best for animal lovers</p><div class="gg2-btns"><a href="https://www.amazon.com/s?k=MAGNA-TILES+Pet+Playhouse+50-Piece+Set&amp;tag=rallytakesthe-20">Check price on Amazon</a></div></div></li>'
age = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:system-ui;margin:0;background:#fbf5ec;padding:16px}</style></head><body><section class="gg2-quick" id="gg-quick"><ol role="list"><li><a href="#p0"><span class="gg2-q__l">Best overall</span><span class="gg2-q__n">LEGO City Vintage Steam Train</span><span class="gg2-q__p">About $90</span></a></li><li><a href="#p2"><span class="gg2-q__l">Best under $25</span><span class="gg2-q__n">Kanoodle Extreme</span><span class="gg2-q__p">About $20</span></a></li></ol></section><ol class="gg2-list">' + cards + '</ol><div style="height:400px"></div></body></html>'

def items_api(url):
    q = url.split('asins=')[1].split('&')[0].split(',')
    return json.dumps({"items": {a: live(int(a[-1]) % 5, stars=(a[-1] != '3')) for a in q}})

async def page(p, html, w, h, mob):
    b = await p.chromium.launch(); ctx = await b.new_context(viewport={'width': w, 'height': h}, has_touch=mob, is_mobile=mob); pg = await ctx.new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    calls = []
    async def route(r):
        u = r.request.url
        if r.request.resource_type == 'document': return await r.fulfill(status=200, content_type='text/html', body=html)
        if 'media-amazon.com' in u: return await r.fulfill(status=200, content_type='image/png', body=IMG)
        if '/api/gifts/items' in u: calls.append(u); return await r.fulfill(status=200, content_type='application/json', body=items_api(u))
        if '/api/gifts/search' in u: return await r.fulfill(status=200, content_type='application/json', body=search)
        return await r.abort()
    await pg.route('**/*', route)
    return b, pg, errs, calls

async def run(p, name, w, h, mob):
    U = 'https://www.rallytakesthetrain.com/best-christmas-gifts-for-kids'
    b, pg, errs, calls = await page(p, hub, w, h, mob)
    await pg.goto(U); await pg.add_script_tag(content=src); await pg.wait_for_timeout(700)
    st = await pg.evaluate("({img:document.querySelectorAll('#rgs .stl .lv-img.on img').length,pr:document.querySelectorAll('#rgs .stl .lv-pr.on').length})")
    await pg.evaluate("document.querySelector('#rgs .stx').scrollIntoView({block:'center'})"); await pg.screenshot(path=os.path.join(OUT, f'live_{name}_starter.png'))
    await pg.evaluate("document.querySelector('#rgs .stl [data-heart]').click();var c=document.querySelector('#rgs-coach [data-c=ok]');if(c)c.click()")
    await pg.fill('form.row input', 'dinosaurs'); await pg.press('form.row input', 'Enter'); await pg.wait_for_selector('#rgs .card'); await pg.wait_for_timeout(400)
    rs = await pg.evaluate("({ph:document.querySelectorAll('#rgs .card .ph img').length,price:[...document.querySelectorAll('#rgs .card .lv-p b')].map(e=>e.textContent),at:(document.querySelector('#rgs .card .lv-at')||{}).textContent,out:document.querySelectorAll('#rgs .lv-out').length,disc:(document.querySelector('#rgs .rdisc')||{}).textContent})")
    await pg.evaluate("document.querySelector('#rgs .card').scrollIntoView({block:'start'})"); await pg.wait_for_timeout(200); await pg.screenshot(path=os.path.join(OUT, f'live_{name}_results.png'))
    await pg.evaluate("document.querySelector('#rgs .card .save').click()")
    await pg.click('#rgs-bar'); await pg.wait_for_timeout(600)
    dr = await pg.evaluate("({thumbs:document.querySelectorAll('#rgs-dr .lv-img.on').length,tot:(document.querySelector('#rgs-dr .lv-tot')||{}).textContent,hidden:(document.querySelector('#rgs-dr .lv-tot')||{}).hidden,hscroll:document.documentElement.scrollWidth>innerWidth})")
    await pg.screenshot(path=os.path.join(OUT, f'live_{name}_drawer.png'))
    await b.close()
    b, pg, errs2, calls2 = await page(p, age, w, h, mob)
    await pg.goto('https://www.rallytakesthetrain.com/gift-guides/best-christmas-gifts-for-7-year-olds'); await pg.add_script_tag(content=src); await pg.wait_for_timeout(700)
    ag = await pg.evaluate("({find:[...document.querySelectorAll('#p9 button')].map(b=>b.textContent+'@'+b.getAttribute('data-p')),findCta:(document.querySelector('#p9 .gg2-btns a')||{}).textContent,quick:[...document.querySelectorAll('.gg2-quick .gg2-q__p')].map(e=>e.textContent),qimg:document.querySelectorAll('.gg2-quick .lv-img.on img').length,img:document.querySelectorAll('.gg2-list .lv-img.on img').length,pr:document.querySelectorAll('.gg2-list .lv-pr.on').length,hscroll:document.documentElement.scrollWidth>innerWidth})")
    await pg.evaluate("document.querySelector('.gg2-list').scrollIntoView({block:'start'})"); await pg.screenshot(path=os.path.join(OUT, f'live_{name}_age.png'))
    await b.close()
    print(name, 'starter', st, '\n  results', rs, '\n  drawer', dr, '\n  age', ag, '\n  api calls', len(calls), len(calls2), 'errors', (errs + errs2)[:3])

async def main():
    async with async_playwright() as p:
        await run(p, 'm', 390, 844, True); await run(p, 'd', 1280, 900, False)
asyncio.run(main())
print('screenshots in', OUT)
