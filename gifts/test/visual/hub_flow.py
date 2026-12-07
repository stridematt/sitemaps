"""Hub flow at phone and desktop width: instant picks, a search, saving, the list as a checklist, welcome back.

Run from the repo root (needs Playwright for Python and its Chromium):
    python3 -I gifts/test/visual/hub_flow.py
Screenshots go to a temp folder that is printed at the end. The page is a small stand-in for the real one and the
gift API is stubbed, so nothing is sent to the live site and no search is logged.
"""
import os,tempfile
HERE=os.path.dirname(os.path.abspath(__file__));OUT=os.path.join(tempfile.gettempdir(),'gift-shots');os.makedirs(OUT,exist_ok=True)
import json,asyncio
from playwright.async_api import async_playwright
src=open(os.path.join(HERE,'../../public/inject.js')).read()
G=[("1","LEGO DUPLO Number Train","Stack, count and pull","B0AAAAAAA1"),("2","BRIO My First Railway Beginner Pack","A first train set that grows","B0AAAAAAA2"),("3","Melissa & Doug Ice Cream Counter","Pretend play that lasts for years","B0AAAAAAA3"),("4","Story Time Chess","Learn chess through stories","B0AAAAAAA4"),("5","MAGNA-TILES Coral Reef 25-Piece Set","Magnets, building and sea animals","B0AAAAAAA5"),("All","Rally Takes the Train","A hand-painted book every age can share","B0AAAAAAA6")]
rows=''.join('<div class="rh-board__row"><span class="rh-board__age">%s</span><span class="rh-board__gift"><a href="https://www.amazon.com/dp/%s?tag=x">%s</a></span><span class="rh-board__why">%s</span></div>'%(a,asin,t,w) for a,t,w,asin in G)
html='<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:system-ui;margin:0;background:#fbf5ec}.rh-board__row{display:grid;grid-template-columns:50px 1fr 1fr;padding:8px}</style></head><body><nav class="rh-jump"><a href="#finder">Gift finder</a></nav><div id="sections"><section id="ages" style="padding:20px">'+rows+'</section></div><div style="height:600px"></div></body></html>'
T=["Hot Wheels City Ultimate T-Rex Transporter with 2 Cars","Primal Hatch Megalodon Hatching Shark Egg","Monopoly Junior Dinosaur Edition Game","National Geographic Light-Up Dinosaur Terrarium Kit","Play-Doh Shapes & Colors Dino Starter Set","VTech Chomp and Count Dino"]
items=[{"asin":"B0%08d"%i,"title":T[i],"category":"pretend","ages":"5 to 9","picked":i<2,"href":"/go/B0%08d"%i,"price":"$24","kelsey":"A fun surprise." if i<2 else None} for i in range(6)]
res=json.dumps({"results":items,"understood":{"age":6,"interests":["dinosaur"]}})
async def run(p,name,w,h,mob):
    b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':w,'height':h},has_touch=mob,is_mobile=mob);pg=await ctx.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.route('**/*',lambda r:r.fulfill(status=200,content_type='text/html',body=html) if r.request.resource_type=='document' else (r.fulfill(status=200,content_type='application/json',body=res) if '/api/gifts' in r.request.url else r.abort()))
    U='https://www.rallytakesthetrain.com/best-christmas-gifts-for-kids'
    await pg.goto(U);await pg.add_script_tag(content=src);await pg.wait_for_timeout(500)
    r0=await pg.evaluate("({st:document.querySelectorAll('#rgs .stl li').length,wb:!document.querySelector('#rgs .wb0').hidden})")
    await pg.evaluate("document.querySelector('#rgs .stx').scrollIntoView({block:'center'})");await pg.screenshot(path=os.path.join(OUT,f'e_{name}_starter.png'))
    await pg.evaluate("document.querySelector('#rgs .stl [data-heart]').click();document.querySelector('#rgs-coach [data-c=ok]').click()")
    await pg.fill('form.row input','dinosaurs');await pg.press('form.row input','Enter');await pg.wait_for_selector('#rgs .card');await pg.wait_for_timeout(300)
    await pg.evaluate("document.querySelector('#rgs .card .save').click();document.querySelector('#rgs ul.list [data-heart]').click()")
    await pg.evaluate("document.querySelector('#rgs .nx').scrollIntoView({block:'center'})");await pg.screenshot(path=os.path.join(OUT,f'e_{name}_nx.png'))
    r1=await pg.evaluate("({stHidden:document.querySelector('#rgs .stx').hidden,rf:document.querySelectorAll('#rgs [data-rf]').length,nx:document.querySelectorAll('#rgs [data-nx]').length,list:localStorage.rgs_list_v1})")
    await pg.click('#rgs-bar');await pg.wait_for_timeout(300)
    await pg.evaluate("document.querySelector('#rgs-dr .bk').click()");await pg.wait_for_timeout(200)
    await pg.screenshot(path=os.path.join(OUT,f'e_{name}_drawer.png'))
    r2=await pg.evaluate("""()=>{const d=document.getElementById('rgs-dr');const sm=[...document.querySelectorAll('#rgs button,#rgs a.go2,#rgs-dr button,#rgs-dr a')].filter(e=>e.offsetHeight>0&&e.offsetHeight<40).map(e=>(e.className||e.textContent.slice(0,10))+':'+e.offsetHeight);return {h3:d.querySelector('h3').innerText,groups:[...d.querySelectorAll('.gh')].map(e=>e.innerText),cart:(d.querySelector('.cb')||{}).innerText,bought:d.querySelectorAll('.bt1').length,hscroll:document.documentElement.scrollWidth>innerWidth,small:sm.slice(0,8)}}""")
    await pg.goto(U);await pg.add_script_tag(content=src);await pg.wait_for_timeout(500)
    r3=await pg.evaluate("({wb:!document.querySelector('#rgs .wb0').hidden,txt:document.querySelector('#rgs .wb0').innerText.replace(/\\s+/g,' ')})")
    await pg.evaluate("window.scrollTo(0,document.querySelector('#rgs').offsetTop)");await pg.screenshot(path=os.path.join(OUT,f'e_{name}_wb.png'))
    await pg.evaluate("document.querySelector('#rgs [data-r=again]').click()");await pg.wait_for_selector('#rgs .card')
    print(name,r0,r1,r2,r3,errs[:3]);await b.close()
async def main():
    async with async_playwright() as p:
        await run(p,'m',390,800,True);await run(p,'d',1280,860,False)
asyncio.run(main())
print('screenshots in',OUT)
