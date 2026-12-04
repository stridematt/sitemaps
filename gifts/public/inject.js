(function(){
  var path=location.pathname.replace(/\/+$/,'');
  var HUB='/best-christmas-gifts-for-kids';
  var am=path.match(/^\/gift-guides\/best-christmas-([a-z-]+?)-for-(\d{1,2})-year-olds$/);
  var isHub=path===HUB, isAge=!!am;
  var isGG=/^\/gift-guides(\/|$)/.test(path), isBFPage=/black-friday|cyber/.test(path);
  if(top!==self)return;

  /* 1. Black Friday / Cyber Monday leftovers on Christmas pages: hide the banner right away, then remove it. */
  if((isGG||isHub)&&!isBFPage){
    var cs=document.createElement('style');cs.textContent='.rtt-bf-banner{display:none!important}';document.head.appendChild(cs);
    var clean=function(){[].forEach.call(document.querySelectorAll('.rtt-bf-banner'),function(n){n.remove()})};
    clean();document.addEventListener('DOMContentLoaded',clean);window.addEventListener('load',clean);
  }
  if(!isHub&&!isAge)return;

  var KIND={gifts:'',stocking:'stocking stuffers',games:'games',outdoor:'outdoor toys',art:'art gifts',stem:'STEM toys'};
  var kindKey=isAge?(am[1].indexOf('stocking')===0?'stocking':am[1].indexOf('games')===0?'games':am[1].indexOf('outdoor')===0?'outdoor':am[1].indexOf('art')===0?'art':am[1].indexOf('stem')===0?'stem':'gifts'):'gifts';
  var AGE=isAge?Math.min(10,Math.max(1,+am[2])):0;
  var CHIPS_HUB=['3 year old who loves Bluey','6 year old into dinosaurs','8 year old loves science','train lover who is 2','stocking stuffers for a 5 year old','Lego for a 9 year old'];
  var CHIPS_AGE={gifts:['dinosaurs','LEGO','trains','art','books','Bluey'],stocking:['small and cheap','candy-free','art supplies','trains','dinosaurs','Lego'],games:['card games','family game night','puzzles','strategy','dice','travel games'],outdoor:['bikes','scooters','water play','sports','rockets','sidewalk chalk'],art:['crayons','crafts','painting','bracelets','slime','sticker books'],stem:['coding','robots','magnets','science kits','building','space']};
  var CHIPS_BY_AGE={1:['first birthday','stacking and sorting','board books','trains','push toys','bath toys'],2:['trains','toddler art','Bluey','first puzzles','ride-on toys','play kitchen'],3:['Bluey','trains','pretend play','dinosaurs','art supplies','big floor puzzles'],4:['dinosaurs','Paw Patrol','Lego Duplo','trains','art and crafts','outdoor play'],5:['dinosaurs','Lego','art and crafts','first board games','scooters','stocking stuffers'],6:['dinosaurs','Lego','science kits','card games','bikes','chapter books'],7:['Lego','science','board games','art kits','sports','books'],8:['Lego Technic','science','strategy games','crafts','sports','books'],9:['Lego','coding and robots','strategy games','art','sports','books'],10:['Lego','robots and coding','strategy games','art','tech and gadgets','books']};
var EMO=[[/shark|megalodon|ocean|fish|dolphin|whale|sea\b/i,'🦈'],[/dino|jurassic|rex/i,'🦕'],[/train|railway|lionel|brio/i,'🚂'],[/lego|brick|build|magna|tile|block|magnet/i,'🧱'],[/book|story|reading/i,'📚'],[/art|craft|crayola|paint|sticker|bracelet|jewel|nail|draw/i,'🎨'],[/stem|science|coding|robot|snap circuits|microscope|crystal|geode/i,'🔬'],[/game|puzzle|card|catan|kanoodle|monopoly|chess/i,'🎲'],[/scooter|bike|outdoor|rocket|soccer|ball|sport|basketball|skate/i,'🛴'],[/plush|squish|stuffed|furby|doll|barbie|pets?\b/i,'🧸'],[/music|guitar|piano|instrument|karaoke/i,'🎵'],[/space|rocket|astronaut/i,'🚀'],[/remote|rc\b|race|car|truck|vehicle|hot wheels/i,'🚗'],[/stocking|stuffer/i,'🧦']];
  function emoji(r){var s=(r.category||'')+' '+(r.title||'');for(var i=0;i<EMO.length;i++)if(EMO[i][0].test(s))return EMO[i][1];return '🎁'}

  function css(){
    if(document.getElementById('rgs-css'))return;
    var s=document.createElement('style');s.id='rgs-css';s.textContent=
    '#rgs{--r:#b3261e;--g:#1d5a34;--ink:#1f2a24;background:linear-gradient(180deg,#fff7f4,#fff);padding:40px 18px 34px;font-family:inherit;color:var(--ink);border-top:1px solid #f0dcd6;border-bottom:1px solid #f0dcd6;scroll-margin-top:90px}'
    +'#rgs.compact{padding:26px 18px 24px;border-radius:18px;border:1px solid #efd9d2;margin:34px 0;background:#fffaf8}'
    +'#rgs *{box-sizing:border-box}#rgs .in{max-width:1040px;margin:0 auto}'
    +'#rgs h2{margin:0 0 6px;font-size:clamp(1.55rem,3.6vw,2.3rem);line-height:1.12}#rgs.compact h2{font-size:clamp(1.3rem,3vw,1.7rem)}'
    +'#rgs .sub{margin:0 0 18px;font-size:1.05rem;color:#4a5a50}'
    +'#rgs .row{display:flex;gap:8px;flex-wrap:wrap}'
    +'#rgs input[type=text]{flex:1 1 300px;min-height:54px;padding:14px 18px;font-size:1.08rem;border:2px solid #d9c3bd;border-radius:12px;background:#fff;color:var(--ink)}'
    +'#rgs input[type=text]:focus{outline:none;border-color:var(--r);box-shadow:0 0 0 3px #b3261e22}'
    +'#rgs button.go{min-height:54px;padding:14px 26px;font-size:1.08rem;font-weight:800;color:#fff;background:var(--r);border:0;border-radius:12px;cursor:pointer}'
    +'#rgs button.go:hover{background:#8f1d17}#rgs button:focus-visible,#rgs a:focus-visible{outline:3px solid #1d5a34;outline-offset:2px}'
    +'#rgs .lab{margin:14px 0 6px;font-size:.76rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#7a5a52}'
    +'#rgs .pills,#rgs .chips{display:flex;gap:6px;flex-wrap:wrap}'
    +'#rgs .pill,#rgs .chip{min-height:40px;padding:8px 14px;font-size:.95rem;background:#fff;border-radius:999px;cursor:pointer;color:var(--ink)}'
    +'#rgs .pill{font-weight:700;border:1.5px solid #d9c3bd}#rgs .chip{border:1px dashed #c9a79f}'
    +'#rgs .pill:hover{border-color:var(--r)}#rgs .pill.on{background:var(--r);border-color:var(--r);color:#fff}#rgs .chip:hover{background:#fdeeea}'
    +'#rgs .sum{margin:22px 0 4px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;scroll-margin-top:90px;min-height:1.6em}'
    +'#rgs .sum strong{font-size:1.1rem}#rgs .tag{font-size:.84rem;font-weight:700;padding:3px 10px;border-radius:999px;background:#eef5f0;color:#1d5a34}'
    +'#rgs .clr{font-size:.85rem;background:none;border:0;color:var(--r);text-decoration:underline;cursor:pointer;padding:6px}'
    +'#rgs .h4{margin:20px 0 10px;font-size:.95rem;font-weight:800;letter-spacing:.03em;color:#7a5a52;text-transform:uppercase}'
    +'#rgs .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}'
    +'#rgs .card{position:relative;display:flex;flex-direction:column;border:1px solid #b3261e55;border-radius:16px;background:#fff;overflow:hidden;box-shadow:0 2px 10px #0000000d}'
    +'#rgs .img{height:132px;background:linear-gradient(135deg,#fdeeea,#e8f3ec);display:flex;align-items:center;justify-content:center;font-size:2.6rem}'
    +'#rgs .img img{width:100%;height:100%;object-fit:contain;background:#fff}'
    +'#rgs .badge{position:absolute;top:10px;left:10px;font-size:.72rem;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:4px 9px;border-radius:7px;background:var(--r);color:#fff}'
    +'#rgs .body{padding:14px;display:flex;flex-direction:column;gap:8px;flex:1}'
    +'#rgs h3{margin:0;font-size:1.05rem;line-height:1.3}'
    +'#rgs .meta{font-size:.9rem;color:#4a5a50}#rgs .meta b{color:var(--ink);font-size:1rem}'
    +'#rgs blockquote{margin:0;padding:9px 11px;border-left:3px solid var(--r);background:#fbf3f1;font-size:.92rem;line-height:1.45}'
    +'#rgs .know{font-size:.85rem;color:#4a5a50}'
    +'#rgs a.buy{margin-top:auto;display:block;text-align:center;padding:13px;font-weight:800;color:#fff;background:var(--g);border-radius:10px;text-decoration:none}#rgs a.buy:hover{background:#154527}'
    +'#rgs ul.list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,430px),1fr));gap:10px}'
    +'#rgs ul.list li{display:flex;align-items:center;gap:12px;padding:10px 12px;background:#fff;border:1px solid #e5d6d1;border-radius:14px}'
    +'#rgs .ico{flex:none;width:46px;height:46px;border-radius:12px;background:linear-gradient(135deg,#fdeeea,#e8f3ec);display:flex;align-items:center;justify-content:center;font-size:1.5rem;overflow:hidden}'
    +'#rgs .ico img{width:100%;height:100%;object-fit:cover}'
    +'#rgs .txt{flex:1;min-width:0}#rgs .txt b{display:block;font-size:.98rem;line-height:1.3}#rgs .txt span{font-size:.82rem;color:#5a6a60}'
    +'#rgs a.go2{flex:none;padding:10px 12px;font-size:.88rem;font-weight:800;color:var(--g);border:2px solid var(--g);border-radius:10px;text-decoration:none;white-space:nowrap}#rgs a.go2:hover{background:var(--g);color:#fff}'
    +'#rgs .sk{height:150px;border-radius:16px;background:linear-gradient(90deg,#f3ebe8 25%,#fbf6f4 50%,#f3ebe8 75%);background-size:200% 100%;animation:rgsk 1.2s infinite}'
    +'@keyframes rgsk{to{background-position:-200% 0}}@media(prefers-reduced-motion:reduce){#rgs .sk{animation:none}}'
    +'#rgs .more{margin-top:20px;text-align:center;font-size:1.02rem}#rgs .more a{font-weight:800;color:var(--r)}'
    +'#rgs .empty{padding:18px;border:1px dashed #d9c3bd;border-radius:14px;background:#fff}'
    +'#rgs .fine{margin-top:16px;font-size:.8rem;color:#6a6a62}'
    +'@media(max-width:600px){#rgs{padding:26px 14px 24px}#rgs.compact{margin:24px 0;padding:20px 14px}#rgs button.go{width:100%}#rgs .grid{grid-template-columns:1fr}#rgs .img{height:96px}#rgs .pills,#rgs .chips{flex-wrap:nowrap;overflow-x:auto;margin:0 -14px;padding:2px 14px 6px;-webkit-overflow-scrolling:touch;scrollbar-width:none}#rgs .pills::-webkit-scrollbar,#rgs .chips::-webkit-scrollbar{display:none}#rgs .pill,#rgs .chip{flex:none;min-height:44px}#rgs .pill{min-width:44px}#rgs ul.list{grid-template-columns:1fr}#rgs ul.list li{flex-wrap:wrap}#rgs .txt{flex:1 1 calc(100% - 60px)}#rgs a.go2{flex:1 1 100%;text-align:center;padding:13px}#rgs a.buy{padding:15px;font-size:1.02rem}#rgs .sum{scroll-margin-top:70px}}';
    document.head.appendChild(s);
  }

  function build(box,compact){
    var ageNow=AGE||'',bud='',reqId=0,last='';
    var heading=compact?('Didn’t see the one? Search more '+(KIND[kindKey]?KIND[kindKey]+' for ':'gifts for ')+AGE+' year olds'):'Tell us what they love. We’ll find the gift.';
    var sub=compact?'Kelsey’s other picks first, then more ideas that fit. Add what they love, or tap an idea.':'Kelsey’s tested picks first, then more ideas that fit. Describe your kid in your own words.';
    box.className=compact?'compact':'';
    box.innerHTML='<div class="in"><h2>'+heading+'</h2><p class="sub">'+sub+'</p>'
      +'<form class="row" role="search"><input type="text" maxlength="200" autocomplete="off" enterkeyhint="search" aria-label="Describe who you are shopping for" placeholder="'+(compact?'e.g. loves dinosaurs and Bluey':'e.g. 6 year old who loves dinosaurs')+'">'
      +'<button class="go" type="submit">Find gifts</button></form>'
      +(compact?'':'<div class="lab">Age</div><div class="pills" data-k="age"></div>')
      +'<div class="lab">Budget</div><div class="pills" data-k="bud"></div>'
      +'<div class="lab chiplab">'+(compact?'Ideas to try':'Need ideas? Try one')+'</div><div class="chips"></div>'
      +'<div class="sum" role="status" aria-live="polite"></div><div class="res"></div>'
      +'<div class="more" hidden></div>'
      +'<p class="fine">As an Amazon Associate we earn from qualifying purchases. Tap “Check price” to see today’s price and availability on Amazon, since both change often.</p></div>';
    var $=function(sel){return box.querySelector(sel)},q=$('input'),sum=$('.sum'),res=$('.res'),more=$('.more');
    function ga(n,p){try{if(window.gtag)gtag('event',n,p)}catch(e){}}
    function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
    function norm(s){return String(s).toLowerCase().replace(/[^a-z0-9]/g,'')}
    function pills(k,items,cb,initial){var el=$('[data-k='+k+']');if(!el)return;
      el.innerHTML=items.map(function(it){return '<button type="button" class="pill'+(String(it[0])===String(initial)?' on':'')+'" aria-pressed="'+(String(it[0])===String(initial))+'" data-v="'+esc(it[0])+'">'+esc(it[1])+'</button>'}).join('');
      el.addEventListener('click',function(e){var b=e.target.closest('.pill');if(!b)return;var on=b.classList.contains('on');
        [].forEach.call(el.children,function(c){c.classList.remove('on');c.setAttribute('aria-pressed','false')});
        if(!on){b.classList.add('on');b.setAttribute('aria-pressed','true')}
        cb(on?'':b.getAttribute('data-v'));renderChips();if(q.value.trim().length>1||ageNow||bud)run()})}
    var ages=[];for(var i=1;i<=10;i++)ages.push([i,i+(i==10?'+':'')]);
    pills('age',ages,function(v){ageNow=v},ageNow);
    pills('bud',[['under $15','Under $15'],['under $30','Under $30'],['under $50','Under $50'],['under $100','Under $100']],function(v){bud=v},'');
    function renderChips(){
      var a=+ageNow,list=compact?CHIPS_AGE[kindKey]:(a&&CHIPS_BY_AGE[a]?CHIPS_BY_AGE[a]:CHIPS_HUB);
      var lab=$('.chiplab');if(lab)lab.textContent=compact?'Ideas to try':(a&&CHIPS_BY_AGE[a]?'Popular with '+a+' year olds':'Need ideas? Try one');
      $('.chips').innerHTML=list.map(function(t){return '<button type="button" class="chip">'+esc(t)+'</button>'}).join('')}
    renderChips();

    function row(r){
      var ico=r.image?'<img loading="lazy" alt="" src="'+esc(r.image)+'">':emoji(r);
      var ages=r.ages?'Ages '+esc(r.ages):'';
      var cat=r.category?esc(String(r.category).replace(/-/g,' ')):'';
      var meta=[cat,ages,r.price?esc(r.price):''].filter(Boolean).join(' · ');
      var isPick=/\/go\/pick\//.test(r.href);
      return '<li><span class="ico" aria-hidden="true">'+ico+'</span><span class="txt"><b>'+esc(r.title)+'</b>'+(meta?'<span>'+meta+'</span>':'')+'</span>'
        +'<a class="go2" rel="sponsored nofollow noopener" target="_blank" aria-label="Check the current price of '+esc(r.title)+' on Amazon" href="'+esc(r.href)+'" data-asin="'+esc(r.asin||'')+'">'+'Check price →</a></li>'}
    function card(r){
      var img=r.image?'<img loading="lazy" alt="'+esc(r.title)+'" src="'+esc(r.image)+'">':emoji(r);
      return '<article class="card"><span class="badge">Kelsey’s pick</span><div class="img" aria-hidden="'+(r.image?'false':'true')+'">'+img+'</div><div class="body">'
      +'<h3>'+esc(r.title)+'</h3><div class="meta">'+(r.price?'<b>'+esc(r.price)+'</b> &middot; ':'')+esc(r.brand||'')+(r.bestFor?'<br>'+esc(r.bestFor):'')+'</div>'
      +(r.kelsey?'<blockquote>'+esc(r.kelsey)+'</blockquote>':'')
      +(r.worthKnowing?'<div class="know"><strong>Worth knowing:</strong> '+esc(r.worthKnowing)+'</div>':'')
      +'<a class="buy" rel="sponsored nofollow noopener" target="_blank" aria-label="Check the current price of '+esc(r.title)+' on Amazon" href="'+esc(r.href)+'" data-asin="'+esc(r.asin||'')+'">Check price on Amazon →</a></div></article>'}
    function guideLink(a){a=Math.min(10,Math.max(1,+a));return '/gift-guides/best-christmas-gifts-for-'+a+'-year-olds'}
    function tags(j,full){var t=[];var u=j.understood||{};var a=u.age||ageNow;
      if(a)t.push('Age '+a);(u.interests||[]).forEach(function(i){t.push(i)});if(u.maxTier||bud)t.push(bud||'budget set');return t}
    function own(){ /* titles already on this guide page, so "more ideas" really are more */
      var s={};[].forEach.call(document.querySelectorAll('.gg2-item h3, .gg2-item .gg2-t, .gg2-q__l'),function(n){s[norm(n.textContent)]=1});return s}
    function run(){
      var t=q.value.trim();if(!t&&(ageNow||bud))t='gifts';
      if(t.length<2){sum.innerHTML='<strong>Tell us a little about who you are shopping for.</strong>';return}
      var full=t+(bud&&!/\$|under/i.test(t)?' '+bud:'');var id=++reqId;last=full;
      sum.innerHTML='<strong>Looking through Kelsey’s list...</strong>';
      res.innerHTML='<div class="grid"><div class="sk"></div><div class="sk"></div><div class="sk"></div></div>';more.hidden=true;
      fetch('/api/gifts/search?q='+encodeURIComponent(full)+(ageNow?'&age='+ageNow:'')).then(function(r){return r.json()}).then(function(j){
        if(id!==reqId)return;
        if(j.error){sum.innerHTML='<strong>'+esc(j.error)+'</strong>';res.innerHTML='';return}
        var seen=isAge?own():{};var items=(j.results||[]).filter(function(r){return !seen[norm(r.title)]});
        ga('gift_search',{search_term:full,results:items.length,age:ageNow||undefined,surface:isAge?'age_guide':'hub'});
        var a=(j.understood&&j.understood.age)||ageNow;
        if(!isAge&&j.understood&&j.understood.age&&String(j.understood.age)!==String(ageNow)){ageNow=String(Math.min(10,j.understood.age));
          [].forEach.call(box.querySelectorAll('[data-k=age] .pill'),function(p){var on=p.getAttribute('data-v')===ageNow;p.classList.toggle('on',on);p.setAttribute('aria-pressed',on)});renderChips()}
        if(!isAge&&history.replaceState){try{history.replaceState(null,'',location.pathname+'?q='+encodeURIComponent(t)+(ageNow?'&age='+ageNow:''))}catch(e){}}
        if(!items.length){
          sum.innerHTML='<strong>No exact match yet</strong>';
          res.innerHTML='<div class="empty">Kelsey adds picks every week. Try a broader idea like “trains” or “art”, tap one of the ideas above'+(a?', or <a href="'+guideLink(a)+'">see every gift for '+esc(a)+' year olds</a>':'')+'.</div>';
          more.hidden=true;return}
        var kel=items.filter(function(r){return r.picked}),oth=items.filter(function(r){return !r.picked});
        sum.innerHTML='<strong>'+items.length+' gift idea'+(items.length===1?'':'s')+'</strong>'+tags(j).map(function(x){return '<span class="tag">'+esc(x)+'</span>'}).join('')+'<button type="button" class="clr">Start over</button>';
        res.innerHTML=(kel.length?'<div class="h4">Kelsey’s picks</div><div class="grid">'+kel.map(card).join('')+'</div>':'')
          +(oth.length?'<div class="h4">'+(kel.length?'More ideas':'Ideas to explore')+'</div><ul class="list">'+oth.map(row).join('')+'</ul>':'');
        if(!isAge&&a){more.hidden=false;more.innerHTML='Want the whole list? <a href="'+guideLink(a)+'">See all the best gifts for '+esc(a)+' year olds →</a>'}
        else if(!isAge){more.hidden=false;more.innerHTML='Want the whole list? <a href="#ages">Browse every age ↓</a>'}
        var rect=sum.getBoundingClientRect();
        if(rect.top>innerHeight*.7||rect.top<0){var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;sum.scrollIntoView({behavior:rm?'auto':'smooth',block:'start'})}
      }).catch(function(){if(id!==reqId)return;res.innerHTML='';sum.innerHTML='<strong>Search is taking a break. Please try again in a moment.</strong>'})}
    box.querySelector('form').addEventListener('submit',function(e){e.preventDefault();run()});
    $('.chips').addEventListener('click',function(e){var c=e.target.closest('.chip');if(c){q.value=c.textContent;ga('gift_chip',{chip:q.value,surface:isAge?'age_guide':'hub'});run()}});
    sum.addEventListener('click',function(e){if(e.target.classList.contains('clr')){q.value='';bud='';ageNow=AGE||'';reqId++;renderChips();res.innerHTML='';more.hidden=true;sum.innerHTML='';
      [].forEach.call(box.querySelectorAll('.pill'),function(p){var on=!!AGE&&p.parentNode.getAttribute('data-k')==='age'&&p.getAttribute('data-v')===String(AGE);p.classList.toggle('on',on);p.setAttribute('aria-pressed',on)});
      if(!isAge&&history.replaceState)try{history.replaceState(null,'',location.pathname)}catch(x){};q.focus()}});
    res.addEventListener('click',function(e){var a=e.target.closest('a.buy,a.go2');if(a)ga('gift_click',{asin:a.getAttribute('data-asin')||undefined,href:a.getAttribute('href'),search_term:last,surface:isAge?'age_guide':'hub'})});
    return {q:q,run:run,setAge:function(v){ageNow=v;renderChips()}};
  }

  function mount(){
    if(document.getElementById('rgs'))return true;
    var anchor,mode;
    if(isHub){
      anchor=document.getElementById('ages');
      if(anchor){mode='before'}
      else{anchor=document.querySelector('#sections > section, main section, main > *');mode='before'}
    }else{
      var list=document.querySelector('.gg2-list');
      if(!list)return false;
      anchor=list;mode='after';
    }
    if(!anchor)return false;
    css();
    var box=document.createElement('div');box.id='rgs';
    if(mode==='before')anchor.parentNode.insertBefore(box,anchor);else anchor.parentNode.insertBefore(box,anchor.nextSibling);
    var ui=build(box,isAge);
    if(isHub){
      var jump=document.querySelector('.rh-jump a[href="#rgs"]');
      var m=location.search.match(/[?&]q=([^&]+)/),am2=location.search.match(/[?&]age=(\d{1,2})/);
      if(am2){var av=String(Math.min(10,Math.max(1,+am2[1])));ui.setAge(av);[].forEach.call(box.querySelectorAll('[data-k=age] .pill'),function(p){var on=p.getAttribute('data-v')===av;p.classList.toggle('on',on);p.setAttribute('aria-pressed',on)})}
      if(m){ui.q.value=decodeURIComponent(m[1].replace(/\+/g,' '));ui.run()}
    }
    return true;
  }
  if(!mount()){var n=0,t=setInterval(function(){if(mount()||++n>40)clearInterval(t)},250)}
})();
