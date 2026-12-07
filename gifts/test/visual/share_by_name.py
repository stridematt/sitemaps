"""Sharing a list by name: the share step, the text that is sent, and what the recipient sees.

Run from the repo root (needs Playwright for Python and its Chromium):
    python3 -I gifts/test/visual/share_by_name.py
Screenshots go to a temp folder that is printed at the end. The page is a small stand-in for the real one and the
gift API is stubbed, so nothing is sent to the live site and no search is logged.
"""
import os,tempfile
HERE=os.path.dirname(os.path.abspath(__file__));OUT=os.path.join(tempfile.gettempdir(),'gift-shots');os.makedirs(OUT,exist_ok=True)
import json,asyncio,urllib.parse
from playwright.async_api import async_playwright
src=open(os.path.join(HERE,'../../public/inject.js')).read()
html='<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:system-ui;margin:0;background:#fbf5ec}</style></head><body><div id="sections"><section id="ages" style="padding:20px">x</section></div><div style="height:600px"></div></body></html>'
L=json.dumps([{"t":"LEGO City Police Train Heist (60508)","p":"/go/B0FMYW8RXM","a":9},{"t":"Sphero Mini Soccer Coding Robot Ball","p":"/go/B0AAAAAAA2","a":9},{"t":"Story Time Chess","p":"/go/B0AAAAAAA4","a":4,"b":1}])
async def run(p,name,w,h,mob):
    b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':w,'height':h},has_touch=mob,is_mobile=mob);pg=await ctx.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.route('**/*',lambda r:r.fulfill(status=200,content_type='text/html',body=html) if r.request.resource_type=='document' else r.abort())
    U='https://www.rallytakesthetrain.com/best-christmas-gifts-for-kids'
    await pg.goto(U);await pg.evaluate("l=>localStorage.setItem('rgs_list_v1',l)",L)
    await pg.add_script_tag(content=src);await pg.wait_for_timeout(400)
    await pg.click('#rgs-bar');await pg.wait_for_timeout(200)
    await pg.screenshot(path=os.path.join(OUT,f's_{name}_list.png'));await pg.click('#rgs-dr [data-a=sharemode]');await pg.wait_for_timeout(200);await pg.fill('#rgs-for','James<script>');await pg.wait_for_timeout(100)
    r=await pg.evaluate("({val:document.getElementById('rgs-for').value,sms:decodeURIComponent(document.querySelector('#rgs-dr [data-a=sms]').getAttribute('href').slice(11)),small:[...document.querySelectorAll('#rgs-dr .ft a,#rgs-dr .ft button')].filter(e=>e.offsetHeight<44).length,fits:document.querySelector('#rgs-dr .sh').getBoundingClientRect().top>=0&&document.querySelector('#rgs-dr .ft').getBoundingClientRect().bottom<=innerHeight+1,hs:document.documentElement.scrollWidth>innerWidth,stored:localStorage.rgs_for_v1})")
    await pg.fill('#rgs-for','Emma & Jack');await pg.wait_for_timeout(100)
    await pg.screenshot(path=os.path.join(OUT,f's_{name}.png'))
    url=await pg.evaluate("decodeURIComponent(document.querySelector('#rgs-dr [data-a=sms]').getAttribute('href').slice(11)).match(/https?:\\/\\/\\S+/)[0]")
    pg2=await ctx.new_page();await pg2.route('**/*',lambda r:r.fulfill(status=200,content_type='text/html',body=html) if r.request.resource_type=='document' else r.abort())
    await pg2.goto(url);await pg2.evaluate("localStorage.removeItem('rgs_list_v1')");await pg2.add_script_tag(content=src);await pg2.wait_for_timeout(400)
    r2=await pg2.evaluate("({h3:document.querySelector('#rgs-dr h3').innerText,nt:document.querySelector('#rgs-dr .nt').innerText,n:document.querySelectorAll('#rgs-dr .ls li .t').length,open:!document.getElementById('rgs-dr').hidden})")
    await pg2.screenshot(path=os.path.join(OUT,f's_{name}_recv.png'))
    print(name,json.dumps(r,ensure_ascii=False),url[-40:],r2,errs[:2]);await b.close()
async def main():
    async with async_playwright() as p:
        await run(p,'m',390,760,True);await run(p,'d',1280,860,False)
asyncio.run(main())
print('screenshots in',OUT)
