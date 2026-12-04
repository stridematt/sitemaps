// Live check of international pages. Run in a browser tab on https://www.rallytakesthetrain.com/
// (Claude in Chrome javascript tool, or DevTools). First set window.LIST to the output of live_list.py, then paste this.
// It runs in the background; read window.EU.i / EU.n / EU.fin, then the summary at the bottom.
window.EU={i:0,res:[],fin:false};(async()=>{const jobs=[];for(const [c,p,wk] of window.LIST){jobs.push([c,p]);if(wk)jobs.push([c,p+'/this-weekend']);}
EU.n=jobs.length;
const BAD=['this city','undefined','NaN','finales de noviembre','fim de novembro','fine novembre','folgen Ende November','volgen eind november'];
const chk=async([c,p])=>{let r={c,p};for(let t=0;t<3;t++){try{const x=await fetch(p+'?v='+Date.now(),{cache:'no-store'});r.st=x.status;if(x.status===429){await new Promise(z=>setTimeout(z,4000));continue}const h=await x.text();r.lang=(h.match(/<html[^>]*\blang="([^"]+)"/)||[])[1];r.md=/rtt-post__lede|data-md-agenda|rtt-ag/.test(h);r.wx=/class="rtt-wx"/.test(h);r.wxh=x.headers.get('x-rtt-wx');const b=h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g,'');r.bad=BAD.filter(w=>b.includes(w));let lde=0;for(const m of h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)){try{JSON.parse(m[1])}catch(e){lde++}}r.lde=lde;r.hl=(h.match(/hreflang=/g)||[]).length;break}catch(e){r.err=String(e)}}EU.res.push(r);EU.i++;};
const q=[...jobs];await Promise.all([1,2,3,4].map(async()=>{while(q.length)await chk(q.shift())}));EU.fin=true})();
// Summary (run when EU.fin is true):
// const R=EU.res,wk=r=>r.p.endsWith('/this-weekend');JSON.stringify({non200:R.filter(r=>r.st!==200).map(r=>[r.p,r.st]),noMd:R.filter(r=>r.st===200&&!r.md).map(r=>r.p),wkNoWx:R.filter(r=>wk(r)&&r.st===200&&!r.wx).map(r=>[r.p,r.wxh]),bad:R.filter(r=>r.bad&&r.bad.length).map(r=>[r.p,r.bad]),ldErr:R.filter(r=>r.lde).map(r=>r.p),langs:R.reduce((a,r)=>{a[r.c+':'+r.lang]=(a[r.c+':'+r.lang]||0)+1;return a},{})})
// A "bad" phrase can be a true fact ("the market opens at the end of November"): read its context before fixing.
