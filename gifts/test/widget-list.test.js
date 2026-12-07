// Gift widget tests (jsdom). Run from the repo root:
//   cd worker && npm ci && cd .. && node gifts/test/widget-list.test.js
// jsdom comes from worker/node_modules, so there is no second package.json to keep up.
const path=require('path');const fs=require('fs');
const {JSDOM}=require(require.resolve('jsdom',{paths:[path.join(__dirname,'../../worker')]}));
const src=fs.readFileSync(path.join(__dirname,'../public/inject.js'),'utf8');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ok=true;const chk=(n,c)=>{console.log((c?'PASS ':'FAIL ')+n);if(!c)ok=false};
function mk(url,store){
  const dom=new JSDOM('<body><div id="sections"><section id="ages">a</section></div></body>',{url,runScripts:'outside-only',pretendToBeVisual:true});
  const w=dom.window;w.top=w;if(store)w.localStorage.setItem('rgs_list_v1',store);
  w.fetch=(u)=>Promise.resolve({ok:true,json:()=>Promise.resolve(/box/.test(u)?{slots:[],books:0}:{results:[{asin:'B0AAAAAAAA',title:'Toy A',category:'stem',ages:'4 to 6',picked:true,href:'/go/B0AAAAAAAA'},{asin:'B0BBBBBBBB',title:'Toy B',category:'art',ages:'4 to 6',picked:true,href:'/go/B0BBBBBBBB'},{title:'Named Pick',category:'games',ages:'3 to 6',picked:true,href:'/go/pick/12'}],understood:{age:5,interests:[]}})});
  w.scrollTo=()=>{};w.Element.prototype.scrollIntoView=()=>{};w.gtag=(...a)=>{(w._ga=w._ga||[]).push(a)};
  w.eval(src);return w;
}
(async()=>{
 const w=mk('https://www.rallytakesthetrain.com/best-christmas-gifts-for-kids');await sleep(300);const d=w.document;
 d.querySelector('[data-w=age][data-v="5"]').click();d.querySelector('form.row input').value='toys';d.querySelector('form.row').dispatchEvent(new w.Event('submit',{cancelable:true}));await sleep(300);
 const hs=d.querySelectorAll('[data-heart]');chk('hearts rendered',hs.length>=3);
 hs[0].click();
 const t=d.getElementById('rgs-toast');chk('first save shows coach, not toast',t.hidden&&!d.getElementById('rgs-coach').hidden);
 chk('bar visible with count',!d.getElementById('rgs-bar').hidden&&d.querySelector('#rgs-bar .n').textContent==='1');
 hs[1].click();hs[2].click();chk('toast count 3',/3 on your list/.test(t.textContent));
 hs[2].click();chk('removing does not toast again but count 2',d.querySelector('#rgs-bar .n').textContent==='2');
 hs[2].click();
 t.click();const dr=d.getElementById('rgs-dr');chk('toast opens drawer',!dr.hidden&&t.hidden);
 const cart=dr.querySelector('a.cb');chk('cart button present',!!cart);
 const u=cart&&cart.getAttribute('href');
 chk('cart url has tag + 2 ASINs, picks excluded',u&&/AssociateTag=rallytakesthe-20/.test(u)&&/ASIN\.1=B0AAAAAAAA&Quantity\.1=1&ASIN\.2=B0BBBBBBBB&Quantity\.2=1/.test(u)&&!/ASIN\.3/.test(u));
 chk('mentions 1 idea without listing',/1 idea has no single listing/.test(dr.querySelector('.cart p').textContent));
 chk('header count',/3 gifts/.test(dr.querySelector('h3').textContent));
 chk('rows have check price + remove',dr.querySelectorAll('.ls li:not(.plr) .t').length===3&&dr.querySelectorAll('.ls .plr').length===1&&dr.querySelectorAll('.ls .rm').length===3&&dr.querySelectorAll('.ls .bk').length===3);
 cart.dispatchEvent(new w.MouseEvent('click',{bubbles:true,cancelable:true}));
 chk('ga gift_cart_click asins 2',(w._ga||[]).some(a=>a[1]==='gift_cart_click'&&a[2].asins===2));
 chk('footer has one share button',!!dr.querySelector('[data-a=sharemode]')&&!dr.querySelector('[data-a=sms]'));
 dr.querySelector('[data-a=sharemode]').click();
 {const fi=dr.querySelector('#rgs-for');fi.value='Emma<b>';fi.dispatchEvent(new (fi.ownerDocument.defaultView.Event)('input',{bubbles:true}));
 const body=decodeURIComponent(dr.querySelector('[data-a=sms]').getAttribute('href').slice(11));
 chk('share step: name cleaned and in text + link',fi.value==='Emmab'&&/wish list for Emmab/.test(body)&&/[&]for=Emmab#my-list/.test(body)&&/Emmab’s Christmas/.test(body)&&!!dr.querySelector('[data-a=copy]'));
 dr.querySelector('[data-a=back]').click();chk('back returns to list',!!dr.querySelector('[data-a=sharemode]')&&dr.querySelectorAll('.ls .rm').length>0);}
 // shared list view also gets cart
 const w2=mk('https://www.rallytakesthetrain.com/best-christmas-gifts-for-kids?list=');
 const shareCode=Buffer.from(JSON.stringify([['Shared Toy','B0CCCCCCCC']])).toString('base64').replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 const w3=mk('https://www.rallytakesthetrain.com/best-christmas-gifts-for-kids?list='+shareCode);await sleep(300);
 const dr3=w3.document.getElementById('rgs-dr');chk('shared list opens with cart',!dr3.hidden&&!!dr3.querySelector('a.cb')&&/A gift list for you/.test(dr3.querySelector('h3').textContent));
 chk('shared list offers save-all',!!dr3.querySelector('[data-a=addall]'));
 // empty state
 const w4=mk('https://www.rallytakesthetrain.com/best-christmas-gifts-for-kids');await sleep(200);
 chk('bar invites a list when empty',!w4.document.getElementById('rgs-bar').hidden&&/Start a gift list/.test(w4.document.getElementById('rgs-bar').textContent));
 // ESC closes
 dr.dispatchEvent(new w.Event('x'));w.document.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape'}));chk('escape closes',dr.hidden);
 console.log(ok?'ALL PASS':'FAILURES');process.exit(ok?0:1);
})();
