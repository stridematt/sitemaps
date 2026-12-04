import fs from 'fs';
const REPO=process.env.REPO||new URL('../..', import.meta.url).pathname.replace(/\/$/,'');
const M=await import(''+REPO+'/worker/src/index.js');
const live=JSON.parse(fs.readFileSync(REPO+'/tools/truth/live.json','utf8'));
const sv=JSON.parse(fs.readFileSync(REPO+'/tools/services/live_services.json','utf8'));
const DAY=process.argv[2]||'2026-12-01';
const RAW=process.env.RAW||'/tmp/intl/raw', OUT=process.env.OUT||'/tmp/intl/out', LANG=new RegExp(process.env.LANG_RE||'^de-DE$');fs.mkdirSync(OUT,{recursive:true});
const R=JSON.parse(fs.readFileSync(process.env.PAGES,'utf8')).filter(r=>r.n>0);const rows=[];
const segs=(h)=>h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g,'').replace(/<[^>]+>/g,'\n').split('\n').map(x=>x.replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&#x27;|&#39;/g,"'").trim()).filter(Boolean);
const EN=/\b(the|and|events?|Today|Tomorrow|Free|Watch|See|Open|weekend|Confirmed|Updated|more|Next|Last|day|days|Through|From|All day|Calendar|Show|Hide|with|your|you|Previous)\b/;
for(const r of R){const p=r.p,s=p.split('/').pop();const raw=fs.readFileSync(`${RAW}/${s}.html`,'utf8');
 let o=null;try{o=M.runHealer('city',raw,live,p,DAY,null)}catch(e){console.log('ERR',s,e.stack.slice(0,400))}
 const healed=!!o;o=M.mdRobots(o||raw)||o||raw;fs.writeFileSync(`${OUT}/${s}.html`,o);
 let wk=null;if(M.mdHasWk(p)){try{wk=M.mdWeekendPage(o,p,sv,null)}catch(e){wk='ERR '+e.stack}if(wk&&!String(wk).startsWith('ERR'))fs.writeFileSync(`${OUT}/${s}-wk.html`,wk)}
 const head=o.slice(0,o.indexOf('</head>'));const un=(x)=>x.replace(/&amp;/g,'&').replace(/&#x27;|&#39;/g,"'").replace(/&quot;/g,'"');
 const b=o.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g,'');
 const Rs=new Set(segs(raw));const added=segs(o).filter(x=>!Rs.has(x));
 const leak=[...new Set(added.filter(x=>EN.test(x)))];
 const wkleak=wk&&!String(wk).startsWith('ERR')?[...new Set(segs(wk).filter(x=>!Rs.has(x)&&EN.test(x)))]:[];
 rows.push({s,healed,md:o.includes('rtt-md-js'),title:un((head.match(/<title>([^<]*)<\/title>/)||[])[1]||''),desc:un((head.match(/<meta name="description" content="([^"]*)"/)||[])[1]||''),
  lang:(o.match(/<html\b[^>]*\blang="([^"]*)"/)||[])[1],h1:(b.match(/<h1\b/g)||[]).length,h1t:((b.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)||[])[1]||'').replace(/<[^>]+>/g,''),lede:(b.match(/<p class="rtt-post__lede">([\s\S]*?)<\/p>/)||[])[1]?.replace(/<[^>]+>/g,'').slice(0,300)||'',
  wk:M.mdHasWk(p),wkErr:wk&&String(wk).startsWith('ERR')?String(wk).slice(0,300):'',wklinks:(o.match(/\/this-weekend"/g)||[]).length,undef:/undefined|\bNaN\b|this city/.test(b),
  ld:[...o.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].every(m=>{try{JSON.parse(m[1]);return true}catch(e){return false}}),leak,wkleak});}
fs.writeFileSync(OUT+'/report.json',JSON.stringify(rows,null,1));
const bad=rows.filter(r=>!r.md||r.title.length>65||r.desc.length>160||r.h1!==1||!r.ld||r.undef||r.wkErr||(!r.wk&&r.wklinks)||!LANG.test(r.lang));
console.log(rows.length,'md',rows.filter(r=>r.md).length,'bad',bad.length);for(const r of bad.slice(0,12))console.log(JSON.stringify({s:r.s,md:r.md,t:r.title,tl:r.title.length,dl:r.desc.length,h1:r.h1,ld:r.ld,undef:r.undef,lang:r.lang,wkErr:r.wkErr.slice(0,200),wkl:r.wklinks}));
const L=rows.filter(r=>r.leak.length||r.wkleak.length);console.log('leak pages',L.length);const all={};for(const r of L)for(const x of [...r.leak,...r.wkleak])all[x.replace(/\d+/g,'N')]=(all[x.replace(/\d+/g,'N')]||0)+1;console.log(Object.entries(all).sort((a,b)=>b[1]-a[1]).slice(0,50).map(x=>x[1]+'  '+x[0].slice(0,140)).join('\n'));
