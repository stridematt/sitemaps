"""Guide page with the finder under the hero (Dec 14 2026): edge layout (worker/src/giftperf.js) + widget.
Run from the repo root: python3 -I gifts/test/visual/guide_top.py   (needs node, Playwright for Python)
Composes a stand-in guide through giftPerf, loads the widget, and reports the slot height before and after the finder
builds (no jump means the reserved height fits), alignment with the hero, and sideways scroll. Screenshots in a temp folder."""
import os, json, subprocess, tempfile, asyncio
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
OUT = os.path.join(tempfile.gettempdir(), 'gift-shots'); os.makedirs(OUT, exist_ok=True)
src = open(os.path.join(ROOT, 'gifts/public/inject.js')).read()
BASE = ('.gg2{width:100vw;margin-left:calc(50% - 50vw);margin-right:calc(50% - 50vw);box-sizing:border-box;padding:8px 24px 40px;font-family:system-ui}'
        '@media (max-width:640px){.gg2{padding:4px 18px 32px}}'
        '.gg2-wrap{max-width:1140px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:72px;align-items:start}'
        '@media (max-width:980px){.gg2-wrap{grid-template-columns:minmax(0,1fr);gap:0}}'
        '.hero{width:min(1080px,calc(100vw - 48px));margin:20px auto;height:330px;border-radius:28px;background:#16203a;color:#fff;box-sizing:border-box;padding:40px}'
        '.gg2-intro p{font-size:18px;line-height:1.7}')
cards = ''.join(f'<li class="gg2-item" id="p{i}"><div class="gg2-item__b"><p class="gg2-meta">LEGO</p><h3>Gift {i}</h3><p class="gg2-fit"><b>About $30</b> · Best for builders</p><p class="gg2-desc">Why it works.</p><div class="gg2-btns"><a href="https://www.amazon.com/dp/B0CCCCCCC{i}?tag=rallytakesthe-20">See it on Amazon</a></div></div></li>' for i in range(4))
raw = ('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>' + BASE + '</style></head><body style="margin:0;background:#fffdf8">'
       '<header id="header" style="position:fixed;top:0;left:0;right:0;height:64px;background:#fff;z-index:10;border-bottom:1px solid #eee"></header><div style="height:64px"></div>'
       '<div class="hero"><h1>The Best Christmas Gifts for 6 Year Olds</h1></div>'
       '<div class="gg2 rtt-gg" id="rtt-gg-6"><div class="gg2-wrap"><div class="gg2-main"><div class="gg2-intro">' + '<p>Six is the first-grade year, and it shows in how kids play. A six year old can follow three steps in a row and finish something on their own.</p>' * 4 + '</div>'
       '<a class="rtt-bf-banner"></a><aside class="gg2-kelsey" aria-label="A note from Kelsey"><p>Picked by Kelsey</p></aside><ol class="gg2-list" style="padding-bottom:2400px">' + cards + '</ol></div><aside class="gg2-side">side</aside></div></div></body></html>')
js = "import('./worker/src/giftperf.js').then(m=>process.stdout.write(m.giftPerf(require('fs').readFileSync(0,'utf8'),'/gift-guides/best-christmas-gifts-for-6-year-olds')))"
html = subprocess.run(['node', '-e', js], input=raw, capture_output=True, text=True, cwd=ROOT).stdout
assert 'rgs-top' in html, 'edge did not insert the slot'
def items(url):
    q = url.split('asins=')[1].split('&')[0].split(',')
    return json.dumps({"items": {a: {"image": "https://m.media-amazon.com/x.png", "livePrice": "$29.99", "amount": 29.99, "inStock": True, "asOf": "2026-12-14T21:00:00Z"} for a in q}})
async def run(p, name, w, h, mob):
    b = await p.chromium.launch(); ctx = await b.new_context(viewport={'width': w, 'height': h}, is_mobile=mob, has_touch=mob); pg = await ctx.new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    async def route(r):
        u = r.request.url
        if r.request.resource_type == 'document': return await r.fulfill(status=200, content_type='text/html', body=html)
        if '/api/gifts/items' in u: return await r.fulfill(status=200, content_type='application/json', body=items(u))
        if '/api/gifts/search' in u: return await r.fulfill(status=200, content_type='application/json', body=json.dumps({"results": [{"asin": "B0DDDDDDD1", "title": "Dino Dig Kit", "href": "/go/B0DDDDDDD1?src=search", "picked": True, "image": "https://m.media-amazon.com/x.png", "livePrice": "$24.99", "amount": 24.99, "inStock": True, "asOf": "2026-12-14T21:00:00Z"}]}))
        return await r.abort()
    await pg.route('**/*', route)
    await pg.add_init_script("window.__ga=[];window.gtag=function(){var a=[].slice.call(arguments);if(a[0]==='event')window.__ga.push([a[1],a[2]||{}])};document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(a)e.preventDefault()})")
    await pg.goto('https://www.rallytakesthetrain.com/gift-guides/best-christmas-gifts-for-6-year-olds')
    before = await pg.evaluate("Math.round(document.getElementById('rgs-top').getBoundingClientRect().height)")
    await pg.screenshot(path=os.path.join(OUT, f'top_{name}_before.png'))
    await pg.add_script_tag(content=src); await pg.wait_for_timeout(600)
    m = await pg.evaluate("""(()=>{const r=document.getElementById('rgs'),h=document.querySelector('.hero'),w=document.querySelector('.gg2-wrap'),L=e=>{const b=e.getBoundingClientRect();return Math.round(b.left)+'..'+Math.round(b.right)};
      return {inSlot:r&&r.getAttribute('data-top'),built:Math.round(r.getBoundingClientRect().height),hero:L(h),finder:L(r),wrap:L(w),again:!!document.querySelector('.rgs-again'),
      step:(r.querySelector('.wq')||{}).textContent,heading:(r.querySelector('h2')||{}).textContent,readMore:getComputedStyle(document.querySelector('.gg2-rm')).display,
      introH:Math.round(document.querySelector('.gg2-intro').getBoundingClientRect().height),hscroll:document.documentElement.scrollWidth>innerWidth}})()""")
    await pg.screenshot(path=os.path.join(OUT, f'top_{name}_after.png'))
    # 3 taps: budget then interest, results appear
    await pg.click('#rgs .wb'); await pg.wait_for_timeout(150)
    # the sticky bar: shows once the Matcher has scrolled away, the corner list button steps aside
    await pg.evaluate("window.scrollTo(0, document.getElementById('rgs').getBoundingClientRect().bottom + scrollY + 400)"); await pg.wait_for_timeout(500)
    stk = await pg.evaluate("(()=>{const s=document.getElementById('rgs-stk'),b=s.getBoundingClientRect(),bar=document.getElementById('rgs-bar');return {on:s.classList.contains('on'),top:Math.round(b.top),left:Math.round(b.left),right:Math.round(b.right),barHidden:getComputedStyle(bar).opacity==='0',left_txt:s.querySelector('.sm b').textContent,right_txt:s.querySelector('.slb').textContent,hscroll:document.documentElement.scrollWidth>innerWidth}})()")
    await pg.screenshot(path=os.path.join(OUT, f'top_{name}_sticky.png'))
    assert stk['on'] and stk['top'] >= 64 and stk['barHidden'] and not stk['hscroll'], stk
    await pg.click('#rgs-stk .sl'); await pg.wait_for_timeout(400)
    drawer = await pg.evaluate("!!document.getElementById('rgs-dr') && !document.getElementById('rgs-dr').hidden")
    await pg.keyboard.press('Escape'); await pg.evaluate("var d=document.getElementById('rgs-dr');if(d&&!d.hidden){var x=d.querySelector('[data-x],.x,button[aria-label*=lose]');if(x)x.click()}"); await pg.wait_for_timeout(300)
    await pg.click('#rgs-stk .sm'); await pg.wait_for_timeout(900)
    back = await pg.evaluate("(()=>{const r=document.getElementById('rgs').getBoundingClientRect();return {finderTop:Math.round(r.top),stickyOn:document.getElementById('rgs-stk').classList.contains('on')}})()")
    assert drawer and 60 <= back['finderTop'] <= 120 and not back['stickyOn'], (drawer, back)
    print(name, 'sticky ok:', stk, 'list opens:', drawer, 'back to matcher:', back)
    step3 = await pg.evaluate("(document.querySelector('#rgs .wq')||{}).textContent")
    # finish the wizard, click the result's Amazon button, add it to the list: the GA events a visit sends
    await pg.click('#rgs .wb'); await pg.wait_for_timeout(500)
    await pg.evaluate("var a=document.querySelector('#rgs .res a[href^=\"/go/\"]');if(a)a.click();var s=document.querySelector('#rgs .res [data-heart]');if(s)s.click()")
    await pg.wait_for_timeout(200)
    ev = await pg.evaluate("window.__ga.map(function(x){return x[0]})")
    aff = await pg.evaluate("(window.__ga.filter(function(x){return x[0]==='affiliate_click'})[0]||[0,{}])[1]")
    need = ['gift_finder_view', 'gift_wizard_start', 'gift_wizard_step', 'gift_wizard_done', 'gift_search', 'affiliate_click', 'gift_click', 'gift_list_add']
    missing = [n for n in need if n not in ev]
    assert not missing, ('GA events missing', missing, ev)
    assert aff.get('asin') == 'B0DDDDDDD1' and aff.get('value') == 24.99 and aff.get('currency') == 'USD' and aff.get('page_type') == 'age_guide' and aff.get('page_age') == '6' and aff.get('section') == 'finder_results', aff
    assert ev.count('affiliate_click') == 1, 'one affiliate_click per Amazon trip'
    print(name, 'GA ok:', ' > '.join(n for n in ev if n in need))
    await b.close()
    print(name, 'slot', before, '->', m, '| step after budget:', step3, '| errors', errs[:2])
async def main():
    async with async_playwright() as p:
        await run(p, 'm', 390, 844, True); await run(p, 'd', 1280, 900, False)
asyncio.run(main()); print('screenshots in', OUT)
