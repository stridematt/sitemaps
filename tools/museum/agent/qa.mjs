// Layout and accessibility check of a museum guide at 320 to 1360px, every fold open.
// SLUG=<slug> OUT=qa.json node tools/museum/agent/qa.mjs <served page.html>   (axe from tools/ce/audit/node_modules, or AXE=<path>)
import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const axe = fs.readFileSync(process.env.AXE||[new URL('../../ce/audit/node_modules/axe-core/axe.min.js', import.meta.url).pathname,'/home/claude/sitemaps/tools/ce/audit/node_modules/axe-core/axe.min.js'].find(f=>fs.existsSync(f)),'utf8');
const url='https://www.rallytakesthetrain.com/museums/'+process.env.SLUG, html=fs.readFileSync(process.argv[2]||'q.html','utf8');
const b = await chromium.launch({ proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined });
const out={};
for (const w of [320,375,390,768,1024,1360]) {
  const ctx=await b.newContext({viewport:{width:w,height:900},ignoreHTTPSErrors:true,isMobile:w<700,hasTouch:w<700}); await ctx.route(/googlesyndication|doubleclick|mediavine|fundingchoices|adtrafficquality/,r=>r.abort());
  const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message.slice(0,120)));
  await p.route(u=>u.href.split('?')[0]===url,r=>r.fulfill({status:200,contentType:'text/html; charset=utf-8',body:html}));
  await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000}); await p.waitForTimeout(5000);
  await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true)); await p.waitForTimeout(600);
  const m=await p.evaluate(()=>{
    const root=[...document.querySelectorAll('.rtt-mh,.rtt-post,#rtt-mu-stay,.rtt-xl,.rtt-nx2')];
    const inRoot=e=>root.some(r=>r.contains(e));
    const vis=e=>{const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&cs.display!=='none'};
    const over=[...document.querySelectorAll('body *')].filter(e=>inRoot(e)&&vis(e)&&e.getBoundingClientRect().right>innerWidth+1).map(e=>e.tagName+'.'+(e.className||'').toString().slice(0,40));
    const small=[...document.querySelectorAll('a,button,summary,[role=button],input,select')].filter(e=>inRoot(e)&&vis(e)).filter(e=>{const r=e.getBoundingClientRect();const inline=getComputedStyle(e).display==='inline'&&e.closest('p,li,dd,td');return !inline&&(r.height<24||r.width<24)}).map(e=>e.tagName+'.'+(e.className||'').toString().slice(0,30)+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)+' "'+(e.textContent||'').trim().slice(0,30)+'"');
    const tiny=[...document.querySelectorAll('body *')].filter(e=>inRoot(e)&&vis(e)&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&parseFloat(getComputedStyle(e).fontSize)<12).map(e=>e.tagName+'.'+(e.className||'').toString().slice(0,30)+' '+getComputedStyle(e).fontSize+' "'+e.textContent.trim().slice(0,30)+'"');
    return {docOver:document.documentElement.scrollWidth-innerWidth, over:[...new Set(over)].slice(0,8), small:[...new Set(small)].slice(0,15), tiny:[...new Set(tiny)].slice(0,12)};
  });
  out[w]={...m,errs:errs.slice(0,3)};
  if (w===390||w===1360){ await p.addScriptTag({content:axe});
    out[w].axe=await p.evaluate(async()=>(await axe.run({include:[['.rtt-mh'],['.rtt-post'],['#rtt-mu-stay'],['.rtt-xl'],['.rtt-nx2']]},{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']})).violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,ex:v.nodes.slice(0,4).map(n=>n.target.join(' ').slice(0,90)+' :: '+((n.failureSummary||'').split('\n')[1]||'').slice(0,120))})));}
  await ctx.close();
}
fs.writeFileSync(process.env.OUT||'qa.json',JSON.stringify(out,null,1)); await b.close();
