// Gift widget tests (jsdom). Run from the repo root:
//   cd worker && npm ci && cd .. && node gifts/test/widget-hub.test.js
// jsdom comes from worker/node_modules, so there is no second package.json to keep up.
const path=require('path');const fs=require('fs');
const {JSDOM}=require(require.resolve('jsdom',{paths:[path.join(__dirname,'../../worker')]}));
const src=fs.readFileSync(path.join(__dirname,'../public/inject.js'),'utf8');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const U='https://www.rallytakesthetrain.com/gift-guides/best-christmas-gifts-for-4-year-olds';
const ld={"@context":"https://schema.org","@graph":[{"@type":"Article","@id":U+"#article","headline":"x","dateModified":"2026-11-03T08:00:00-08:00"},{"@type":"ItemList","itemListElement":[
 {"@type":"ListItem","position":1,"name":"Rally Takes the Train","url":U+"#gg-rally"},
 {"@type":"ListItem","position":2,"name":"World Space Station Set","url":U+"#p1"},
 {"@type":"ListItem","position":3,"name":"Missing Item","url":U+"#nope"},
 {"@type":"ListItem","position":4,"name":"Wooden Blocks","url":U+"#p3"}]},{"@type":"FAQPage","mainEntity":[]}]};
const long='A Good Housekeeping 2026 Toy Award winner. Four year olds want a story behind their trains, and a space station railway with a launch theme gives them one. Forty pieces is enough for a real layout and it connects to any BRIO track you already own, which is why it works.';
const html='<script type="application/ld+json">'+JSON.stringify(ld)+'</script><ul class="gg2-list">'
 +'<li class="gg2-item gg2-item--rally" id="gg-rally"><div class="gg2-item__b"><img class="gg2-cover" src="https://x.test/c.jpg" alt="c"><p class="gg2-meta">Our own book · Picture book</p><h3>Rally Takes the Train</h3><p class="gg2-fit"><b>Ages 0 to 8</b></p><p>'+long+'</p></div></li>'
 +'<li class="gg2-item" id="p1"><div class="gg2-item__b"><p class="gg2-meta">BRIO · Train toy</p><h3>World Space Station Set, 40-Piece Wooden Railway</h3><p class="gg2-fit"><b>About $140</b> · Best for fans</p><p>'+long+'</p><p class="gg2-note"><b>Worth knowing</b> small parts</p></div></li>'
 +'<li class="gg2-item" id="p3"><div class="gg2-item__b"><p class="gg2-meta">Train toy</p><h3>Wooden Blocks</h3><p class="gg2-fit">About $20</p><p>Short.</p></div></li></ul>';
let ok=true;const chk=(n,c)=>{console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false};
(async()=>{
 const dom=new JSDOM('<body><div id="sections"><section id="ages"></section>'+html+'</div></body>',{url:U,runScripts:'outside-only',pretendToBeVisual:true});
 const w=dom.window;w.top=w;w.fetch=()=>Promise.resolve({ok:true,json:()=>Promise.resolve({results:[],slots:[]})});w.scrollTo=()=>{};w.Element.prototype.scrollIntoView=()=>{};
 w.eval(src);await sleep(700);
 const j=JSON.parse(w.document.querySelector('script[type="application/ld+json"]').textContent);
 const il=j['@graph'].find(x=>x['@type']==='ItemList').itemListElement;
 chk('article untouched',j['@graph'][0].dateModified==='2026-11-03T08:00:00-08:00');
 chk('rally item is a Book with author',il[0].item['@type']==='Book'&&il[0].item.author.name==='Kelsey Lizee Cecil'&&il[0].item.image==='https://x.test/c.jpg');
 chk('gift is a Product with brand',il[1].item['@type']==='Product'&&il[1].item.brand.name==='BRIO'&&il[1].item.name.indexOf('World Space')===0);
 chk('description is the body paragraph, trimmed to 300',il[1].item.description.indexOf('A Good Housekeeping')===0&&il[1].item.description.length<=303);
 chk('url kept inside item',il[1].item.url===U+'#p1');
 chk('missing anchor left as it was',!il[2].item&&il[2].url===U+'#nope');
 chk('no brand when meta has no separator',!il[3].item.brand);
 chk('no price, rating or review fields',!JSON.stringify(il).match(/offers|price|aggregateRating|reviewRating|"review"/));
 chk('position kept',il[1].position===2);
 const once=w.document.querySelector('script[type="application/ld+json"]').textContent;await sleep(600);
 chk('idempotent',w.document.querySelector('script[type="application/ld+json"]').textContent===once);
 console.log(ok?'ALL PASS':'FAILURES');process.exit(ok?0:1);
})();
