(function(){
  var P='/best-christmas-gifts-for-kids';
  if(top!==self)return;
  if(location.pathname.replace(/\/+$/,'')!==P)return;
  function mount(){
    if(document.getElementById('rgs'))return true;
    var first=document.querySelector('#sections > section, main section, main > *');
    if(!first)return false;
    var CSS='#rgs{--r:#b3261e;--g:#1d5a34;--ink:#1f2a24;background:linear-gradient(180deg,#fff7f4,#fff);padding:44px 18px 36px;font-family:inherit;color:var(--ink);border-bottom:1px solid #f0dcd6}'
    +'#rgs *{box-sizing:border-box}#rgs .in{max-width:1040px;margin:0 auto}'
    +'#rgs h2{margin:0 0 8px;font-size:clamp(1.7rem,4vw,2.5rem);line-height:1.1}'
    +'#rgs .sub{margin:0 0 20px;font-size:1.08rem;color:#4a5a50}'
    +'#rgs .row{display:flex;gap:8px;flex-wrap:wrap}'
    +'#rgs input[type=text]{flex:1 1 320px;padding:16px 18px;font-size:1.1rem;border:2px solid #d9c3bd;border-radius:12px;background:#fff}'
    +'#rgs input[type=text]:focus{outline:none;border-color:var(--r);box-shadow:0 0 0 3px #b3261e22}'
    +'#rgs button.go{padding:16px 28px;font-size:1.1rem;font-weight:800;color:#fff;background:var(--r);border:0;border-radius:12px;cursor:pointer}'
    +'#rgs button.go:hover{background:#8f1d17}'
    +'#rgs .lab{margin:16px 0 6px;font-size:.78rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#7a5a52}'
    +'#rgs .pills{display:flex;gap:6px;flex-wrap:wrap}'
    +'#rgs .pill{padding:8px 13px;font-size:.95rem;font-weight:600;background:#fff;border:1.5px solid #d9c3bd;border-radius:999px;cursor:pointer;color:var(--ink)}'
    +'#rgs .pill:hover{border-color:var(--r)}#rgs .pill.on{background:var(--r);border-color:var(--r);color:#fff}'
    +'#rgs .chips{display:flex;gap:8px;flex-wrap:wrap}'
    +'#rgs .chip{padding:8px 13px;font-size:.93rem;background:#fff;border:1px dashed #c9a79f;border-radius:999px;cursor:pointer;color:var(--ink)}'
    +'#rgs .chip:hover{background:#fdeeea}'
    +'#rgs .status{margin:22px 0 10px;font-weight:700;font-size:1.05rem;min-height:1.4em}'
    +'#rgs .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px}'
    +'#rgs .card{position:relative;display:flex;flex-direction:column;border:1px solid #e5d6d1;border-radius:16px;background:#fff;overflow:hidden;box-shadow:0 2px 10px #0000000d;transition:transform .15s,box-shadow .15s}'
    +'#rgs .card:hover{transform:translateY(-2px);box-shadow:0 8px 22px #00000016}'
    +'#rgs .card.pick{border-color:#b3261e66}'
    +'#rgs .img{aspect-ratio:4/3;background:linear-gradient(135deg,#fdeeea,#e8f3ec);display:flex;align-items:center;justify-content:center;font-size:3rem}'
    +'#rgs .img img{width:100%;height:100%;object-fit:contain;background:#fff}'
    +'#rgs .badge{position:absolute;top:10px;left:10px;font-size:.72rem;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:4px 9px;border-radius:7px;background:var(--r);color:#fff}'
    +'#rgs .badge.alt{background:#ffffffee;color:#555;border:1px solid #ddd}'
    +'#rgs .body{padding:14px;display:flex;flex-direction:column;gap:8px;flex:1}'
    +'#rgs h3{margin:0;font-size:1.05rem;line-height:1.3}'
    +'#rgs .meta{font-size:.9rem;color:#4a5a50}#rgs .meta b{color:var(--ink);font-size:1rem}'
    +'#rgs blockquote{margin:0;padding:9px 11px;border-left:3px solid var(--r);background:#fbf3f1;font-size:.92rem;line-height:1.45}'
    +'#rgs .know{font-size:.85rem;color:#4a5a50}'
    +'#rgs a.buy{margin-top:auto;display:block;text-align:center;padding:13px;font-weight:800;color:#fff;background:var(--g);border-radius:10px;text-decoration:none}'
    +'#rgs a.buy:hover{background:#154527}'
    +'#rgs .sk{height:330px;border-radius:16px;background:linear-gradient(90deg,#f3ebe8 25%,#fbf6f4 50%,#f3ebe8 75%);background-size:200% 100%;animation:rgsk 1.2s infinite}'
    +'@keyframes rgsk{to{background-position:-200% 0}}'
    +'#rgs .more{margin-top:20px;text-align:center}#rgs .more a{font-weight:800;color:var(--r)}'
    +'#rgs .fine{margin-top:16px;font-size:.8rem;color:#6a6a62}';
    var HTML='<div class="in"><h2>Tell us what they love. We’ll find the gift.</h2>'
    +'<p class="sub">Kelsey’s tested picks first, then more ideas that fit. Describe your kid in your own words.</p>'
    +'<form id="rgs-f" class="row" role="search"><input type="text" id="rgs-q" maxlength="200" autocomplete="off" aria-label="Describe who you are shopping for" placeholder="e.g. 6 year old who loves dinosaurs">'
    +'<button class="go" type="submit">Find gifts</button></form>'
    +'<div class="lab">Age</div><div class="pills" id="rgs-age"></div>'
    +'<div class="lab">Budget</div><div class="pills" id="rgs-bud"></div>'
    +'<div class="lab">Need ideas? Try one</div><div class="chips" id="rgs-ch"></div>'
    +'<div class="status" id="rgs-st" aria-live="polite"></div><div class="grid" id="rgs-g"></div>'
    +'<div class="more" id="rgs-more" hidden>Want the full list? <a href="#rgs-guide" id="rgs-guide-a">Browse all 120 picks by age ↓</a></div>'
    +'<p class="fine">As an Amazon Associate we earn from qualifying purchases. Prices and availability are set by Amazon and can change.</p></div>';
    var s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);
    var box=document.createElement('div');box.id='rgs';box.innerHTML=HTML;
    first.parentNode.insertBefore(box,first);
    first.id=first.id||'rgs-guide';
    document.getElementById('rgs-guide-a').setAttribute('href','#'+first.id);
    var $=function(i){return document.getElementById(i)},q=$('rgs-q'),g=$('rgs-g'),st=$('rgs-st'),age='',bud='';
    function ga(n,p){try{if(window.gtag)gtag('event',n,p)}catch(e){}}
    function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
    function pills(id,items,cb){var el=$(id);el.innerHTML=items.map(function(it){return '<button type="button" class="pill" data-v="'+esc(it[0])+'">'+esc(it[1])+'</button>'}).join('');
      el.addEventListener('click',function(e){var b=e.target.closest('.pill');if(!b)return;var on=b.classList.contains('on');
        [].forEach.call(el.children,function(c){c.classList.remove('on')});if(!on)b.classList.add('on');cb(on?'':b.getAttribute('data-v'));if(q.value.trim().length>1||age)run()})}
    var ages=[];for(var i=1;i<=10;i++)ages.push([i,i+(i==10?'+':'')]);
    pills('rgs-age',ages,function(v){age=v});
    pills('rgs-bud',[['under $15','Under $15'],['under $30','Under $30'],['under $50','Under $50'],['under $100','Under $100']],function(v){bud=v});
    ['3 year old who loves Bluey','6 year old into dinosaurs','8 year old loves science','train lover who is 2','stocking stuffers for a 5 year old','Lego for a 9 year old'].forEach(function(t){
      var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=t;$('rgs-ch').appendChild(b)});
    function card(r){
      var img=r.image?'<img loading="lazy" alt="'+esc(r.title)+'" src="'+esc(r.image)+'">':'🎁';
      return '<article class="card'+(r.picked?' pick':'')+'"><span class="badge'+(r.picked?'':' alt')+'">'+(r.picked?'Kelsey’s pick':'More ideas')+'</span><div class="img">'+img+'</div><div class="body">'
      +'<h3>'+esc(r.title)+'</h3><div class="meta">'+(r.price?'<b>'+esc(r.price)+'</b> &middot; ':'')+esc(r.brand||'')+(r.bestFor?'<br>'+esc(r.bestFor):'')+'</div>'
      +(r.kelsey?'<blockquote>'+esc(r.kelsey)+'</blockquote>':'')
      +(r.worthKnowing?'<div class="know"><strong>Worth knowing:</strong> '+esc(r.worthKnowing)+'</div>':'')
      +'<a class="buy" rel="sponsored nofollow noopener" target="_blank" href="'+esc(r.href)+'" data-asin="'+esc(r.asin)+'">See it on Amazon →</a></div></article>'}
    function run(){
      var t=q.value.trim();if(!t&&age)t='gifts';
      if(t.length<2){st.textContent='Tell us a little about who you are shopping for.';return}
      var full=t+(bud&&!/\$|under/i.test(t)?' '+bud:'');
      st.textContent='Looking through Kelsey’s list...';g.innerHTML='<div class="sk"></div><div class="sk"></div><div class="sk"></div>';$('rgs-more').hidden=true;
      fetch('/api/gifts/search?q='+encodeURIComponent(full)+(age?'&age='+age:'')).then(function(r){return r.json()}).then(function(j){
        if(j.error){st.textContent=j.error;g.innerHTML='';return}
        ga('gift_search',{search_term:full,results:j.results.length});
        $('rgs-more').hidden=false;
        if(!j.results.length){g.innerHTML='';st.textContent='No exact match yet, but Kelsey adds picks every week. Try a broader idea like "trains" or "art", or browse the full list below.';return}
        st.textContent=j.results.length+' gift ideas for you';g.innerHTML=j.results.map(card).join('');
        if(window.innerWidth<800)st.scrollIntoView({behavior:'smooth',block:'start'});
      }).catch(function(){g.innerHTML='';st.textContent='Search is taking a break. Please try again in a moment.'})}
    $('rgs-f').addEventListener('submit',function(e){e.preventDefault();run()});
    $('rgs-ch').addEventListener('click',function(e){if(e.target.classList.contains('chip')){q.value=e.target.textContent;ga('gift_chip',{chip:q.value});run()}});
    g.addEventListener('click',function(e){var a=e.target.closest('a.buy');if(a)ga('gift_click',{asin:a.getAttribute('data-asin'),search_term:q.value.trim()})});
    var m=location.search.match(/[?&]q=([^&]+)/);if(m){q.value=decodeURIComponent(m[1].replace(/\+/g,' '));run()}
    return true;
  }
  if(!mount()){var n=0,t=setInterval(function(){if(mount()||++n>40)clearInterval(t)},250)}
})();
