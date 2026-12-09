// Screenshots of a museum guide's sections at 390 and 1360px, folds open: s-<id>-<width>.png in the current folder.
// SLUG=<slug> IDS=christmas,story,trips node tools/museum/agent/shot.mjs <served page.html>
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const url='https://www.rallytakesthetrain.com/museums/'+process.env.SLUG, html=fs.readFileSync(process.argv[2],'utf8');
const b = await chromium.launch({ proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined });
for (const w of [390,1360]) {
  const ctx=await b.newContext({viewport:{width:w,height:1000},ignoreHTTPSErrors:true,isMobile:w<700}); await ctx.route(/googlesyndication|doubleclick|mediavine|fundingchoices|adtrafficquality|squarespace-cdn|images\.squarespace/,r=>r.abort());
  const p=await ctx.newPage(); await p.route(u=>u.href.split('?')[0]===url,r=>r.fulfill({status:200,contentType:'text/html; charset=utf-8',body:html}));
  await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000}); await p.waitForTimeout(4000);
  await p.evaluate(()=>{document.querySelectorAll('details.rtt-mf').forEach(d=>d.open=true);document.querySelectorAll('.sqs-cookie-banner-v2,[class*=cookie-banner],#rtt-cc').forEach(e=>e.remove())});
  for (const id of (process.env.IDS||'christmas,story,trips,rides').split(',')) { const el=p.locator('#'+id).first(); if(!(await el.count())) continue; await el.scrollIntoViewIfNeeded(); const bb=await el.boundingBox(); const sy=await p.evaluate(()=>scrollY); await p.screenshot({path:`s-${id}-${w}.png`,fullPage:true,clip:{x:0,y:Math.max(0,bb.y+sy),width:w,height:Math.min(bb.height,w<700?2600:1700)}}).catch(async e=>{await el.screenshot({path:`s-${id}-${w}.png`})}); }
  await ctx.close();
}
await b.close();
