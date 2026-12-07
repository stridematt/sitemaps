"""The My Christmas plan row inside the gift list, with and without a saved plan.

Run from the repo root (needs Playwright for Python and its Chromium):
    python3 -I gifts/test/visual/plan_row.py
Screenshots go to a temp folder that is printed at the end. The page is a small stand-in for the real one and the
gift API is stubbed, so nothing is sent to the live site and no search is logged.
"""
import os,tempfile
HERE=os.path.dirname(os.path.abspath(__file__));OUT=os.path.join(tempfile.gettempdir(),'gift-shots');os.makedirs(OUT,exist_ok=True)
import json,asyncio
from playwright.async_api import async_playwright
src=open(os.path.join(HERE,'../../public/inject.js')).read()
html='<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:system-ui;margin:0;background:#fbf5ec}</style></head><body><div id="sections"><section id="ages" style="padding:20px">x</section></div><div style="height:600px"></div></body></html>'
L=json.dumps([{"t":"LEGO City Police Train Heist (60508)","p":"/go/B0FMYW8RXM","a":9},{"t":"Sphero Mini Soccer Coding Robot Ball","p":"/go/B0AAAAAAA2","a":9}])
P=json.dumps({"items":{"/christmas-train-rides/california/north-pole-limited-campo":{"k":"/x","n":"North Pole Limited","d":[["2099-12-06","17:00","",""]],"p":"2099-12-06","ty":"trains"}}})
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.route('**/*',lambda r:r.fulfill(status=200,content_type='text/html',body=html) if r.request.resource_type=='document' else r.abort())
        await pg.goto('https://www.rallytakesthetrain.com/best-christmas-gifts-for-kids')
        await pg.evaluate("([l,p])=>{localStorage.setItem('rgs_list_v1',l);localStorage.setItem('rtt-plan-v1',p);sessionStorage.setItem('rgs_from','plan');window.__ev=[];window.gtag=(...a)=>__ev.push(a);window.RallyPlan={open(){window.__opened=1}}}",[L,P])
        await pg.add_script_tag(content=src);await pg.wait_for_timeout(400)
        await pg.evaluate("location.hash='#my-list'");await pg.wait_for_timeout(300)
        r=await pg.evaluate("({open:!document.getElementById('rgs-dr').hidden,row:(document.querySelector('#rgs-dr .plr')||{}).innerText,h:document.querySelector('#rgs-dr .plb').offsetHeight})")
        await pg.screenshot(path=os.path.join(OUT,'p_row.png'))
        await pg.click('#rgs-dr [data-a=plan]');await pg.wait_for_timeout(200)
        r2=await pg.evaluate("({opened:window.__opened,closed:document.getElementById('rgs-dr').hidden,ev:__ev.filter(a=>a[1]=='gift_plan_click').map(a=>a[2])})")
        await pg.evaluate("localStorage.removeItem('rtt-plan-v1');document.getElementById('rgs-bar').click()");await pg.wait_for_timeout(200)
        r3=await pg.evaluate("(document.querySelector('#rgs-dr .plr')||{}).innerText")
        print(r,r2,repr(r3),errs[:2]);await b.close()
asyncio.run(main())
print('screenshots in',OUT)
