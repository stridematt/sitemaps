(function(){
  var path=location.pathname.replace(/\/+$/,'');
  var HUB='/best-christmas-gifts-for-kids';
  var am=path.match(/^\/gift-guides\/best-christmas-([a-z-]+?)-for-(\d{1,2})-year-olds$/);
  var isHub=path===HUB, isAge=!!am;
  var isGG=/^\/gift-guides(\/|$)/.test(path), isBFPage=/black-friday|cyber/.test(path);
  if(top!==self)return;

  /* Black Friday / Cyber Monday leftovers on Christmas pages: hide the banner right away, then remove it. */
  if((isGG||isHub)&&!isBFPage){
    var cs=document.createElement('style');cs.textContent='.rtt-bf-banner{display:none!important}';document.head.appendChild(cs);
    var clean=function(){[].forEach.call(document.querySelectorAll('.rtt-bf-banner'),function(n){n.remove()})};
    clean();document.addEventListener('DOMContentLoaded',clean);window.addEventListener('load',clean);
  }
  /* Decoration guides (Dec 14 2026): every other /gift-guides/ page built on the guide cards (.gg2-list): live photos,
     prices, "Get it before Christmas", "+ Add to list", the gift list, and today's prices on the shop rows. No finder,
     which is for kids' ages. Black Friday and Cyber pages stay as they are. */
  var isDecor=isGG&&!isAge&&!isBFPage;
  if(!isHub&&!isAge&&!isDecor)return;

  /* The old "Find the perfect gift in 10 seconds" age+category form is replaced by this tool.
     Hide it at once, remove it when the page is ready, and keep #finder pointing at the new tool. */
  if(isHub){
    var os=document.createElement('style');os.textContent='section#finder.rh-band{display:none!important}';document.head.appendChild(os);
    var dropOld=function(){var f=document.getElementById('finder');if(f&&f.querySelector('#rgh-finder'))f.remove()};
    dropOld();document.addEventListener('DOMContentLoaded',dropOld);window.addEventListener('load',dropOld);
  }

  var TAG='rallytakesthe-20';
  /* Buy button: "Get it before Christmas" until Dec 21, then "Get it on Amazon" (no promise Amazon can't keep). */
  var GETIT=(function(){var d=new Date(),m=d.getMonth();return m<11||(m===11&&d.getDate()<=21)?'Get it before Christmas':'Get it on Amazon'})();
  var KIND={gifts:'',stocking:'stocking stuffers',games:'games',outdoor:'outdoor toys',art:'art gifts',stem:'STEM toys'};
  var kindKey=isAge?(am[1].indexOf('stocking')===0?'stocking':am[1].indexOf('games')===0?'games':am[1].indexOf('outdoor')===0?'outdoor':am[1].indexOf('art')===0?'art':am[1].indexOf('stem')===0?'stem':'gifts'):'gifts';
  var AGE=isAge?Math.min(10,Math.max(1,+am[2])):0;
  var CHIPS_HUB=['3 year old who loves Bluey','6 year old into dinosaurs','8 year old loves science','train lover who is 2','stocking stuffers for a 5 year old','Lego for a 9 year old'];
  var CHIPS_AGE={gifts:['dinosaurs','LEGO','trains','art','books','Bluey'],stocking:['small and cheap','candy-free','art supplies','trains','dinosaurs','Lego'],games:['card games','family game night','puzzles','strategy','dice','travel games'],outdoor:['bikes','scooters','water play','sports','rockets','sidewalk chalk'],art:['crayons','crafts','painting','bracelets','slime','sticker books'],stem:['coding','robots','magnets','science kits','building','space']};
  var CHIPS_BY_AGE={1:['first birthday','stacking and sorting','board books','trains','push toys','bath toys'],2:['trains','toddler art','Bluey','first puzzles','ride-on toys','play kitchen'],3:['Bluey','trains','pretend play','dinosaurs','art supplies','big floor puzzles'],4:['dinosaurs','Paw Patrol','Lego Duplo','trains','art and crafts','outdoor play'],5:['dinosaurs','Lego','art and crafts','first board games','scooters','stocking stuffers'],6:['dinosaurs','Lego','science kits','card games','bikes','chapter books'],7:['Lego','science','board games','art kits','sports','books'],8:['Lego Technic','science','strategy games','crafts','sports','books'],9:['Lego','coding and robots','strategy games','art','sports','books'],10:['Lego','robots and coding','strategy games','art','tech and gadgets','books']};
  /* emoji + accent colour per kind of gift; [regex, emoji, accent, tint] */
  /* ---------- icon set: hand-built 24px line icons, currentColor ---------- */
  var IC={
    gift:'<rect x="3.5" y="9.5" width="17" height="10.5" rx="2"/><path d="M12 9.5V20M3.5 13.5h17"/><path d="M12 9.5C9.2 9.500 7.600 8 8.300 6.500 9.100 5 11.600 5.400 12 9.500zM12 9.500c2.800 0 4.400-1.500 3.700-3C14.900 5 12.400 5.400 12 9.500z"/>',
    train:'<rect x="5.5" y="5.500" width="13" height="11.500" rx="3"/><path d="M5.500 12h13M9 5.500V3.500h6v2"/><circle cx="9" cy="14.500" r=".6" fill="currentColor"/><circle cx="15" cy="14.500" r=".6" fill="currentColor"/><path d="M8 20l1.500-3M16 20l-1.500-3"/>',
    puzzle:'<path d="M5 8h4V6.500a2 2 0 114 0V8h5v4h-1.500a2 2 0 100 4H18v4H5v-4h1.500a2 2 0 100-4H5z"/>',
    blocks:'<rect x="4" y="10.500" width="16" height="9" rx="1.800"/><path d="M7 10.500V8.500h3.500v2M13.500 10.500V8.500H17v2M7.500 15h9"/>',
    books:'<path d="M4.500 4.500h4.500v15H4.500zM9 6.500h4.500v13H9z"/><path d="M15 7.500l4.200-1 3 12.200-4.200 1z" transform="translate(-1.200 0)"/>',
    palette:'<path d="M12 3.500a8.500 8.500 0 100 17c1.300 0 1.900-1 1.400-2-.4-1 .2-2.100 1.400-2.100H17a3.500 3.500 0 003.500-3.500C20.500 7.300 16.700 3.500 12 3.500z"/><circle cx="8" cy="11" r="1" fill="currentColor" stroke="none"/><circle cx="11" cy="7.800" r="1" fill="currentColor" stroke="none"/><circle cx="15.200" cy="8.800" r="1" fill="currentColor" stroke="none"/>',
    flask:'<path d="M9.500 3.500h5M10.500 3.500v5.200l-5 8.800a2 2 0 001.700 3h9.600a2 2 0 001.700-3l-5-8.800V3.500M8 14.500h8"/>',
    dice:'<rect x="4" y="4" width="16" height="16" rx="3.800"/><g fill="currentColor" stroke="none"><circle cx="8.700" cy="8.700" r="1.200"/><circle cx="15.300" cy="8.700" r="1.200"/><circle cx="12" cy="12" r="1.200"/><circle cx="8.700" cy="15.300" r="1.200"/><circle cx="15.300" cy="15.300" r="1.200"/></g>',
    scooter:'<circle cx="6" cy="18" r="2.300"/><circle cx="18" cy="18" r="2.300"/><path d="M8.300 18h7.400M18 18L15.500 5.500M13.500 5.500h4.500"/>',
    pan:'<circle cx="9.500" cy="13.500" r="5.500"/><path d="M15 13.500h6.500M7 13.500a2.500 2.500 0 012.500-2.500M8 4c-.8 1 .8 1.500 0 2.500M12 4c-.8 1 .8 1.500 0 2.500"/>',
    bath:'<path d="M3.500 12h17v1.800a5 5 0 01-5 5h-7a5 5 0 01-5-5zM6.500 12V6.500a2.500 2.500 0 014.600-1.300M7.500 18.800L6.500 20.500M16.500 18.800l1 1.700"/>',
    teddy:'<circle cx="12" cy="13.500" r="6.200"/><circle cx="6.600" cy="6.800" r="2.200"/><circle cx="17.400" cy="6.800" r="2.200"/><ellipse cx="12" cy="15.500" rx="2" ry="1.500"/><circle cx="9.600" cy="12" r=".8" fill="currentColor" stroke="none"/><circle cx="14.400" cy="12" r=".8" fill="currentColor" stroke="none"/>',
    music:'<path d="M9 18V6l10.500-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17" cy="16" r="2.500"/>',
    rocket:'<path d="M12 3c3.600 2.600 5 6.200 4.500 10.500h-9C7 9.200 8.400 5.600 12 3z"/><circle cx="12" cy="9.500" r="1.700"/><path d="M7.500 12.500L4.500 16l3.700-.6M16.500 12.500l3 3.500-3.700-.6M10 17.500c.4 1.500 1 2.500 2 3.500 1-1 1.600-2 2-3.500"/>',
    car:'<path d="M4.500 15.500v-3l2-4.500h11l2 4.500v3z"/><path d="M4.500 12.500h15"/><circle cx="8" cy="17.500" r="1.800"/><circle cx="16" cy="17.500" r="1.800"/>',
    sock:'<path d="M9 3.500h7V12l-6.500 6.500a2.800 2.800 0 01-4-4L9 11zM9 7h7"/>',
    egg:'<path d="M12 3.500c3.500 0 6 5 6 9.500a6 6 0 01-12 0c0-4.500 2.500-9.500 6-9.500z"/><path d="M6.300 13l2.500 2 2.200-2.800 2 2.800 2.500-2"/>',
    wave:'<path d="M3 16c2 0 2.500-2 4.500-2s2.500 2 4.500 2 2.500-2 4.500-2 2.500 2 4.500 2M3 20c2 0 2.500-2 4.500-2s2.500 2 4.500 2 2.500-2 4.500-2 2.500 2 4.500 2"/><path d="M12.500 13c0-3.200 1.300-6 4-8.500.3 3.200 1 5.800 3.500 8.500"/>',
    paw:'<path d="M12 11.500c-2.600 0-5 2.400-5 4.800 0 1.800 1.500 2.700 3 2.400.7-.1 1.300-.4 2-.4s1.300.3 2 .4c1.500.3 3-.6 3-2.400 0-2.400-2.400-4.800-5-4.800z"/><circle cx="5.800" cy="10.500" r="1.700"/><circle cx="9.500" cy="6.300" r="1.700"/><circle cx="14.500" cy="6.300" r="1.700"/><circle cx="18.200" cy="10.500" r="1.700"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    heart:'<path d="M12 20.300s-7.500-4.500-7.500-10.200A4.300 4.300 0 0112 7.700a4.300 4.300 0 017.500 2.400c0 5.700-7.500 10.200-7.500 10.200z"/>',
    check:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',
    clock:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>',
    bolt:'<path d="M13 3L5.500 13.500H11L10 21l8-11h-5.500z"/>',
    truck:'<path d="M3 6.500h11v10H3zM14 10h4l3 3v3.500h-7"/><circle cx="7" cy="17.500" r="1.800"/><circle cx="17" cy="17.500" r="1.800"/>',
    phones:'<path d="M4.500 15v-3a7.500 7.500 0 0115 0v3"/><rect x="3.500" y="14" width="4" height="6.500" rx="1.600"/><rect x="16.500" y="14" width="4" height="6.500" rx="1.600"/>',
    phone:'<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M10.500 18.500h3"/>',
    ticket:'<path d="M3.500 8A1.500 1.500 0 015 6.500h14A1.500 1.500 0 0120.500 8v2a2 2 0 000 4v2a1.500 1.500 0 01-1.500 1.500H5A1.500 1.500 0 013.500 16v-2a2 2 0 000-4z"/><path d="M14.500 7v10" stroke-dasharray="1.600 2.200"/>',
    tree:'<path d="M12 3L7.500 9h3L6 14.500h4L5.800 19.500h12.400L14 14.500h4L13.500 9h3z"/><path d="M12 19.500V21.500"/>',
    cart:'<path d="M3 4h2.500l2 10.500h10l2-7.500H6.500"/><circle cx="9" cy="19" r="1.500"/><circle cx="17" cy="19" r="1.500"/>',
    shirt:'<path d="M8.500 4L3.500 7l2 4 2-1V20h9V10l2 1 2-4-5-3c-.5 1.500-1.800 2.500-3.500 2.500S9 5.500 8.500 4z"/>',
    book:'<path d="M12 6.500C10 5 7 4.500 4 5v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500v13"/>',
    cocoa:'<path d="M5 8.500h11v5.500a5 5 0 01-5 5h-1a5 5 0 01-5-5z"/><path d="M16 10h1.500a2.500 2.500 0 010 5H16M8 3.500c-.8 1 .8 1.500 0 2.500M12 3.500c-.8 1 .8 1.500 0 2.500"/>',
    film:'<rect x="3.500" y="9" width="17" height="11" rx="1.800"/><path d="M3.500 9l1.800-4.500 14.700 2.600.5 1.900M8 5.500l2 3.500M13 6.500l2 3.500"/>',
    spark:'<path d="M11 3.500l1.800 5.200 5.200 1.800-5.200 1.800L11 17.500l-1.800-5.200L4 10.500l5.200-1.800zM18.500 15.500l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    box:'<path d="M3.500 8L12 3.500 20.500 8v8.500L12 21l-8.500-4.500zM3.500 8L12 12.500 20.500 8M12 12.500V21"/>',
    star:'<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900L12 16.900l-5.200 2.800 1-5.900-4.300-4.100 5.900-.8z"/>'
  };
  function ic(n,fill){
    var d=IC[n]||IC.gift;
    return '<svg class="ic" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';
  }
  var EMO=[
    [/shark|megalodon|ocean|fish|dolphin|whale|sea\b/i,'wave','#1c6fa8','#e8f3fb'],
    [/bluey|paw patrol|dog|puppy|corgi/i,'paw','#b9651b','#fdf0e3'],
    [/dino|jurassic|rex/i,'egg','#2d7a4a','#e8f4ec'],
    [/train|railway|lionel|brio/i,'train','#2a5fa8','#e9f0fb'],
    [/puzzle/i,'puzzle','#7b4fb0','#f1ebf9'],
    [/lego|brick|build|magna|tile|block|magnet|duplo/i,'blocks','#c28a00','#fcf4d9'],
    [/book|story|reading/i,'books','#7b4fb0','#f1ebf9'],
    [/art|craft|crayola|paint|sticker|bracelet|jewel|nail|draw|crayon|slime/i,'palette','#c2306a','#fbeaf2'],
    [/stem|science|coding|robot|snap circuits|microscope|crystal|geode|tech/i,'flask','#0f8a8a','#e3f5f4'],
    [/game|card|catan|kanoodle|monopoly|chess|dice|strategy/i,'dice','#c2571b','#fdeee3'],
    [/scooter|bike|outdoor|rocket|soccer|ball|sport|basketball|skate|chalk|water/i,'scooter','#1f8aa8','#e5f4f9'],
    [/kitchen|pretend|cook/i,'pan','#c2571b','#fdeee3'],
    [/bath/i,'bath','#1f8aa8','#e5f4f9'],
    [/plush|squish|stuffed|furby|doll|barbie|pets?\b/i,'teddy','#b04f6a','#fbecf0'],
    [/music|guitar|piano|instrument|karaoke/i,'music','#7b4fb0','#f1ebf9'],
    [/space|astronaut/i,'rocket','#3b4fb0','#ebeefb'],
    [/remote|rc\b|race|car|truck|vehicle|hot wheels/i,'car','#b3261e','#fdecea'],
    [/stocking|stuffer|small and cheap|candy/i,'sock','#b3261e','#fdecea']
  ];
  function look(s){s=s||'';for(var i=0;i<EMO.length;i++)if(EMO[i][0].test(s))return EMO[i];return [0,'gift','#b3261e','#fdecea']}
  function lookR(r){var a=look(String(r.category||'').replace(/-/g,' '));return a[0]?a:look(r.title||'')}
  function emoji(r){return ic(lookR(r)[1])}

  function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function norm(s){return String(s).toLowerCase().replace(/[^a-z0-9]/g,'')}
  var FROM='';try{FROM=sessionStorage.getItem('rgs_from')||''}catch(e){}
  /* GA4 (Dec 14 2026): every gift event carries the page it came from (page_type, guide_type, page_age,
     guide_category) so reports can split hub and guides. If gtag has not loaded yet the event waits in dataLayer,
     which gtag reads when it starts, so early taps are not lost. */
  function ga(n,p){try{p=p||{};if(FROM)p.entry=FROM;
    p.page_type=isAge?'age_guide':isDecor?'decor_guide':'hub';p.guide_type=isAge||isDecor?'gift_guide':'gift_hub';
    if(isDecor)p.guide_category=path.replace(/^\/gift-guides\//,'');
    if(isAge){p.page_age=String(AGE);p.guide_category=am[1].replace(/-for$/,'')}
    if(window.gtag)gtag('event',n,p);else{window.dataLayer=window.dataLayer||[];(function(){window.dataLayer.push(arguments)})('event',n,p)}}catch(e){}}
  function az(q){return 'https://www.amazon.com/s?k='+encodeURIComponent(q)+'&tag='+TAG}

  /* ---------- live Amazon details (Creators API, through /api/gifts/items) ----------
     Photo, today's price, savings and stars for any ASIN. Slots are marked data-la="<ASIN>":
     .lv-img gets the photo, .lv-pr gets the price line. Nothing shows until Amazon answers, so a slow or
     failed call leaves the page as it was. Prices always carry the time they were checked. */
  var LIVE={},LIVEQ={};
  function la(p){var m=/^\/go\/([A-Z0-9]{10})$/.exec(p||'');return m?m[1]:''}
  function asOf(iso){try{var d=new Date(iso);if(isNaN(d))return '';return d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})}catch(e){return ''}}
  function starsHtml(x){if(!x||!x.stars)return '';var w=Math.round(x.stars/5*100);
    return '<span class="lv-st" aria-label="'+x.stars+' out of 5 stars'+(x.reviews?', '+x.reviews.toLocaleString()+' ratings':'')+'"><span class="lv-sb" aria-hidden="true"><i style="width:'+w+'%"></i></span>'+x.stars+(x.reviews?' <small>('+x.reviews.toLocaleString()+')</small>':'')+'</span>'}
  function priceHtml(x,fallback){
    if(x&&x.livePrice)return '<span class="lv-p"><b>'+esc(x.livePrice)+'</b>'+(x.was?'<s>'+esc(x.was)+'</s>':'')+(x.savePct?'<em>Save '+x.savePct+'%</em>':'')+'</span>'+starsHtml(x)+'<span class="lv-at">Amazon price as of '+esc(asOf(x.asOf))+'</span>';
    if(x&&x.inStock===false)return '<span class="lv-p lv-out">Check availability on Amazon</span>'+starsHtml(x);
    return fallback||'';
  }
  var LIVEW=[];
  function liveGet(asins,cb){
    var need=[];asins.forEach(function(a){if(a&&!(a in LIVE)&&!LIVEQ[a]&&need.indexOf(a)<0)need.push(a)});
    var wait=asins.filter(function(a){return LIVEQ[a]});
    if(!need.length&&!wait.length){cb();return}
    /* Products another part of the page already asked for: run cb once those answers are in. */
    LIVEW.push({a:asins,cb:cb});
    function flush(){LIVEW=LIVEW.filter(function(w){if(w.a.some(function(a){return LIVEQ[a]}))return true;w.cb();return false})}
    if(!need.length)return;
    need.forEach(function(a){LIVEQ[a]=1});
    var parts=[];for(var i=0;i<need.length;i+=40)parts.push(need.slice(i,i+40));
    parts.forEach(function(pt){
      fetch('/api/gifts/items?asins='+pt.join(',')).then(function(r){return r.ok?r.json():{items:{}}}).catch(function(){return {items:{}}}).then(function(j){
        pt.forEach(function(a){LIVE[a]=(j&&j.items||{})[a]||null;delete LIVEQ[a]});
        flush();
      });
    });
  }
  function paintLive(root){
    root=root||document;var asins=[];
    [].forEach.call(root.querySelectorAll('[data-la]'),function(n){asins.push(n.getAttribute('data-la'))});
    if(!asins.length)return;
    liveGet(asins,function(){
      [].forEach.call(root.querySelectorAll('[data-la]'),function(n){
        var x=LIVE[n.getAttribute('data-la')];if(!x||n.getAttribute('data-lv'))return;
        if(n.classList.contains('lv-img')){var src=n.classList.contains('lv-sm')?(x.thumb||x.image):(x.image||x.thumb);if(!src)return;
          n.innerHTML='<img loading="lazy" decoding="async" alt="'+esc(n.getAttribute('data-alt')||'')+'" src="'+esc(src)+'">';n.classList.add('on')}
        else if(n.classList.contains('lv-shp')){if(x.livePrice){n.innerHTML=esc(x.livePrice)+(x.savePct?' · <b>'+x.savePct+'% off</b>':'')}else{n.textContent=x.inStock===false?'Check availability on Amazon':'See price on Amazon'}n.classList.add('on')}
        else if(n.classList.contains('lv-qp')){if(!x.livePrice)return;n.textContent=x.livePrice+(x.savePct?' · Save '+x.savePct+'%':'');n.classList.add('on')}
        else if(n.classList.contains('lv-pr')){var h=priceHtml(x,'');if(!h)return;n.innerHTML=h;n.classList.add('on');
          var cli=n.closest('li.gg2-item');if(cli&&x.livePrice&&typeof x.amount==='number'){cli.setAttribute('data-price',x.amount.toFixed(2));if(x.savePct)cli.setAttribute('data-discount',String(x.savePct))}
          /* Age guides: today's price replaces Kelsey's "About $90" tier so the card never shows two prices. */
          var f=n.previousElementSibling;if(x.livePrice&&f&&f.classList.contains('gg2-fit')){var fb=f.firstElementChild;
            if(fb&&fb.tagName==='B'&&/^\s*(about|under|around)?\s*\$/i.test(fb.textContent)){var nx=fb.nextSibling;fb.remove();if(nx&&nx.nodeType===3)nx.textContent=nx.textContent.replace(/^\s*·\s*/,'')}}}
        n.setAttribute('data-lv','1');
      });
      liveTotals();
    });
  }
  /* affiliate_click for the widget's own Amazon links (Dec 14 2026). The site's page code already sends
     affiliate_click for every link that goes straight to amazon.com (guide cards, the cart button), but the widget's
     links go through /go/ (our redirect, for click counts), which that code takes for a page link. So one GA key event,
     affiliate_click, counts every trip to Amazon: same parameters as the page code, plus today's price as value. */
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest&&e.target.closest('a[href^="/go/"]');if(!a)return;
    var path=a.getAttribute('href').split('?')[0],asin=la(path),kind=asin?'':(path.indexOf('/go/pick/')===0?'pick':path.indexOf('/go/find/')===0?'search':'');
    var box=a.closest('li,article,.stl li,[data-t]'),nm='';
    var hb=box&&box.querySelector('[data-t]');nm=(hb&&hb.getAttribute('data-t'))||(a.getAttribute('aria-label')||'').replace(/^Buy\s+|\s+on Amazon$/g,'')||((box&&box.querySelector('h3,b,.t'))||{}).textContent||'';
    var sec=a.closest('#rgs-dr')?(a.closest('.shared')?'shared_list':'my_list'):a.closest('.stl')?'hub_starter':a.closest('.beyond')?'finder_beyond':a.closest('#rgs .res, #rgs .more')?'finder_results':a.closest('#rgs')?'finder':'widget';
    var d=asin&&LIVE[asin],pr=d&&typeof d.amount==='number'&&d.livePrice?d.amount:null;
    var p={asin:asin||(kind?kind:''),item_name:String(nm).replace(/\s+/g,' ').trim().slice(0,100),section:sec,link_text:a.textContent.replace(/\s+/g,' ').trim().slice(0,40)||(a.querySelector('img')?'photo':''),link_kind:asin?'product':kind||'other'};
    if(pr!==null){p.price=pr.toFixed(2);p.value=pr;p.currency='USD';if(d.savePct)p.discount=String(d.savePct)}
    ga('affiliate_click',p);
  },true);
  /* Running total of what is left to buy on the list, from today's Amazon prices. */
  function liveTotals(){
    var el=document.querySelector('#rgs-dr .lv-tot');if(!el)return;
    var items=[];try{items=JSON.parse(localStorage.getItem('rgs_list_v1')||'[]')}catch(e){}
    var sum=0,k=0,all=0;items.forEach(function(x){if(x.b)return;var a=la(x.p);if(!a)return;all++;var d=LIVE[a];if(d&&typeof d.amount==='number'&&d.livePrice){sum+=d.amount;k++}});
    if(!k){el.hidden=true;return}
    el.hidden=false;el.textContent='About $'+sum.toFixed(2)+' on Amazon today for '+(k===all?(k===1?'this gift':'these '+k+' gifts'):k+' of '+all+' gifts')+', before tax and shipping.';
  }
  function liveCss(){
    if(document.getElementById('rgs-lv-css'))return;
    var star="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 70 13'%3E%3Cg%3E%3Cpath id='s' d='M6.5 0l1.9 4.2 4.6.4-3.5 3 1 4.4-4-2.3-4 2.3 1-4.4L0 4.6l4.6-.4z'/%3E%3Cuse href='%23s' x='14'/%3E%3Cuse href='%23s' x='28'/%3E%3Cuse href='%23s' x='42'/%3E%3Cuse href='%23s' x='56'/%3E%3C/g%3E%3C/svg%3E\") center/70px 13px no-repeat";
    var s=document.createElement('style');s.id='rgs-lv-css';s.textContent=
    '.lv-p{display:inline-flex;align-items:baseline;flex-wrap:wrap;gap:6px;font-family:Nunito,-apple-system,system-ui,sans-serif}.lv-p b{font-size:1.15rem;font-weight:800;color:#1d5a34}.lv-p s{color:#8a7f78;font-size:.9rem}.lv-p em{font-style:normal;font-size:.78rem;font-weight:800;color:#fff;background:#b3261e;border-radius:999px;padding:2px 8px}.lv-out{color:#6b615b;font-weight:700;font-size:.92rem}'
    +'.lv-st{display:inline-flex;align-items:center;gap:5px;font-size:.88rem;font-weight:700;color:#4a3f3a;margin-left:8px}.lv-st small{font-weight:600;color:#8a7f78}'
    +'.lv-sb{position:relative;display:inline-block;width:70px;height:13px;background:#e6dcd2;-webkit-mask:'+star+';mask:'+star+'}.lv-sb i{position:absolute;left:0;top:0;bottom:0;background:#e3a21a}'
    +'.lv-at{display:block;width:100%;font-size:.74rem;color:#8a7f78;margin-top:2px}'
    +'.lv-img{display:none}.lv-img.on{display:block}.lv-img img{display:block;width:100%;height:100%;object-fit:contain;background:#fff}'
    +'#rgs .card .ph{display:block;margin:-4px -4px 12px;height:190px;border-radius:14px;background:#fff;border:1px solid #f0e6dc;overflow:hidden}#rgs .card .ph img{display:block;width:100%;height:100%;object-fit:contain;padding:10px;box-sizing:border-box}#rgs .card .lvb{margin:2px 0 10px}#rgs .lvr{color:#1d5a34}'
    +'.gg2-list.rgc .lv-img.rgc-ph.on{order:0;height:200px;margin:0 0 12px;border-radius:14px;border:1px solid var(--line,#ece1cf);overflow:hidden;background:#fff}.gg2-list.rgc .lv-img.rgc-ph img{padding:10px;box-sizing:border-box}.gg2-list.rgc .lv-pr.on{order:3;display:flex;flex-wrap:wrap;align-items:center;margin:-4px 0 12px}'
    +'#rgs .stl .lv-img.on{height:120px;margin:0 0 8px;border-radius:12px;overflow:hidden;background:#fff;border:1px solid #f0e6dc}#rgs .stl .lv-img img{padding:6px;box-sizing:border-box}#rgs .stl .lv-pr.on{display:block;margin:0 0 6px}#rgs .stl .lv-pr .lv-p{margin-right:8px}#rgs .stl .lv-pr .lv-st{margin-left:0}'
    +'#rgs-dr .lv-img.lv-sm.on{flex:none;width:44px;height:44px;border-radius:10px;overflow:hidden;border:1px solid #f0e6dc;background:#fff;margin-right:2px}#rgs-dr .lv-pr.on{display:block;font-size:.85rem;margin-top:2px}#rgs-dr .lv-pr .lv-p b{font-size:.95rem}#rgs-dr .lv-pr .lv-st,#rgs-dr .lv-pr .lv-at,#rgs-dr .lv-pr em{display:none}#rgs-dr .lv-tot{font-size:.9rem;font-weight:700;color:#1d5a34;margin:6px 0 0}'
    +'.gg2-quick a .lv-img.lv-q.on{float:right;width:44px;height:44px;margin:0 0 4px 8px;border-radius:10px;overflow:hidden;border:1px solid #f0e6dc;background:#fff}.gg2-quick a .lv-img.lv-q img{padding:3px;box-sizing:border-box}.gg2-quick .gg2-q__p.lv-qp.on{color:#1d5a34;font-weight:800}'
    /* the guides' finder under the hero */
    +'#rgs.compact.top{margin:0 auto 34px;max-width:1080px;padding:26px 28px 22px;border-radius:24px;background:#fffaf8;border:1px solid #efd9d2;box-shadow:0 6px 24px #3a201810}#rgs.top .in{max-width:none}#rgs.top .tey{margin:0 0 4px;font-size:.78rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#b8443a}#rgs.top h2{margin:0 0 6px;font-size:clamp(1.4rem,3.2vw,2rem);line-height:1.15}#rgs.top .sub{margin:0 0 14px}#rgs.top .ship{margin-top:14px}#rgs.top .fine{margin-top:10px}'
    +'#rgs-stk{position:fixed;left:50%;top:0;z-index:2147481200;width:min(760px,calc(100vw - 20px));transform:translate(-50%,-14px);opacity:0;pointer-events:none;transition:transform .22s ease,opacity .22s ease;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:8px;padding:8px;margin-top:8px;box-sizing:border-box;border-radius:18px;background:#fffaf8f2;border:1px solid #efd9d2;box-shadow:0 10px 28px #3a20182b;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font-family:Poppins,Nunito,system-ui,sans-serif}'
    +'#rgs-stk.on{transform:translate(-50%,0);opacity:1;pointer-events:auto}#rgs-stk.col{transform:translateY(-14px)}#rgs-stk.col.on{transform:none}#rgs-stk[hidden]{display:none}'
    +'#rgs-stk button{display:flex;align-items:center;gap:10px;min-height:52px;padding:8px 14px;border-radius:13px;cursor:pointer;text-align:left;font:inherit;min-width:0}'
    +'#rgs-stk .sm{background:#b8443a;color:#fff;border:0}#rgs-stk .sm:hover{background:#a33a31}#rgs-stk .sl{background:#fff;color:#b8443a;border:2px solid #ecd2cb}#rgs-stk .sl.has{border-color:#b8443a}'
    +'#rgs-stk svg{flex:none;width:22px;height:22px}#rgs-stk .tx{display:flex;flex-direction:column;min-width:0;line-height:1.2}#rgs-stk b{font-size:.98rem;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rgs-stk small{font-size:.78rem;opacity:.88;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    +'#rgs-stk .ar{margin-left:auto;font-weight:800;font-size:1.1rem}#rgs-stk .sn{margin-left:auto;min-width:26px;height:26px;padding:0 8px;border-radius:13px;background:#b8443a;color:#fff;font-weight:800;font-size:.85rem;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box}#rgs-stk .sn[hidden]{display:none}'
    +'html.rgs-stk-on #rgs-bar{opacity:0;pointer-events:none;transform:translateY(12px)}#rgs-bar{transition:opacity .2s ease,transform .2s ease}'
    +'@media (max-width:600px){#rgs-stk,#rgs-stk.on{left:8px;right:8px;width:auto;transform:translateY(-14px)}#rgs-stk.on{transform:none}#rgs-stk{margin-top:6px;padding:6px;gap:6px;border-radius:16px;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)}#rgs-stk button{min-height:48px;padding:6px 10px;gap:8px}#rgs-stk small{display:none}#rgs-stk b{font-size:.9rem}#rgs-stk .ar{display:none}#rgs-stk svg{width:20px;height:20px}}'
    +'@media (max-width:360px){#rgs-stk .sm b::after{content:""}#rgs-stk b{font-size:.84rem}}'
    +'@media (prefers-reduced-motion:reduce){#rgs-stk{transition:none}}'
    +'.gg2-shop.rgs-sh a{display:grid!important;grid-template-columns:46px minmax(0,1fr);column-gap:10px;align-items:center}.gg2-shop.rgs-sh a>.lv-shi{grid-row:1/3;grid-column:1}.gg2-shop.rgs-sh a>b,.gg2-shop.rgs-sh a>.lv-shp{grid-column:2}.gg2-shop.rgs-sh a>.lv-shi:not(.on){display:block;visibility:hidden;width:46px;height:46px}.gg2-shop.rgs-sh .lv-shp:not(.on){visibility:hidden}.gg2-shop .lv-shp.on b{color:#b3261e}'
    +'.gg2-shop .lv-img.lv-shi.on{flex:none;width:46px;height:46px;border-radius:10px;overflow:hidden;border:1px solid #f0e6dc;background:#fff;order:-1}.gg2-shop .lv-img.lv-shi img{padding:3px;box-sizing:border-box}'
    +'.rgs-again{margin:18px 0 26px}.rgs-again a{display:flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:12px 16px;border-radius:14px;border:2px solid #ecd2cb;background:#fff7f4;color:#b8443a;font-weight:800;text-decoration:none;text-align:center}'
    +'#rgs.top h2{margin:0 0 6px!important;padding:0!important;font-size:clamp(1.4rem,3.2vw,2rem)!important;line-height:1.15!important}#rgs.top .tey,#rgs.top .sub{margin-top:0!important}#rgs.top form.row .go{width:auto!important}#rgs.top form.row input{width:auto!important}#rgs.top .in:not(:has(.res > *)) .beyond{display:none}'
    +'#rgs.top .chips,#rgs.top .chiplab{display:none!important}#rgs.top .sum:empty{display:none}#rgs.compact.top{box-sizing:border-box;width:100%}#rgs.top .wg.bud{grid-template-columns:repeat(3,1fr)}#rgs.top .wb{min-height:50px;font-size:1rem}'
    /* computers: heading, search and shipping on the left, the 3 taps on the right, results across both */
    +'@media (min-width:901px){#rgs.top .in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);column-gap:36px;align-items:start}#rgs.top .in>*{grid-column:1}'
    +'#rgs.top .tey{grid-row:1}#rgs.top h2{grid-row:2}#rgs.top .sub{grid-row:3}#rgs.top .or{grid-row:4}#rgs.top form.row{grid-row:5}#rgs.top .ship{grid-row:6}#rgs.top .fast{grid-row:7}'
    +'#rgs.top .in{grid-template-rows:repeat(7,auto) 1fr}#rgs.top .wiz{grid-column:2;grid-row:1/9}#rgs.top .wb0{grid-column:2;grid-row:9}'
    +'#rgs.top .sum{grid-row:10;grid-column:1/-1}#rgs.top .beyond{grid-row:11;grid-column:1/-1}#rgs.top .res{grid-row:12;grid-column:1/-1}#rgs.top .more{grid-row:13;grid-column:1/-1}#rgs.top .fine{grid-row:14;grid-column:1/-1}#rgs.top .chips{grid-row:15}}'
    +'@media (max-width:600px){#rgs.compact.top{margin:0 0 26px;padding:18px 14px 16px;border-radius:20px}#rgs.top .sub{font-size:.95rem;margin-bottom:12px}#rgs.top .wiz{padding:12px 10px 12px}#rgs.top .wq{font-size:1.1rem;margin-bottom:8px}#rgs.top .wg{gap:8px}#rgs.top .wg.bud{grid-template-columns:repeat(2,1fr)}#rgs.top .wg.bud .wb:last-child{grid-column:1/-1}#rgs.top .wb{min-height:46px;font-size:.98rem;padding:8px 6px}#rgs.top .fine{font-size:.78rem}#rgs.top .or{margin:12px 0 6px}#rgs.top .ship{margin-top:12px;padding:10px 12px;display:flex;align-items:center;gap:10px}#rgs.top .ship .stx{display:none}#rgs.top .ship .st{flex:1;font-size:.95rem}#rgs.top .fastbtn{flex:none;min-height:44px}#rgs.top form.row{flex-direction:row;flex-wrap:nowrap}#rgs.top form.row input{min-width:0;flex:1}#rgs.top form.row .go{flex:none;padding-left:16px;padding-right:16px}}'
    +'@media (max-width:600px){#rgs .acts{flex-direction:column}#rgs .acts>*{flex:none;width:100%;box-sizing:border-box}#rgs-dr .lv-img.lv-sm.on{width:34px;height:34px;border-radius:8px}#rgs .card .ph{height:160px}.gg2-list.rgc .lv-img.rgc-ph.on{height:170px}.lv-st{margin-left:0}}';
    document.head.appendChild(s);
  }

  /* ---------- styles ---------- */
  function css(){
    if(document.getElementById('rgs-css'))return;
    var s=document.createElement('style');s.id='rgs-css';s.textContent=
    '#rgs{--r:#b3261e;--g:#1d5a34;--ink:#2b2622;background:linear-gradient(180deg,#fff7f4,#fff);padding:40px 18px 34px;font-family:Nunito,-apple-system,system-ui,sans-serif;color:var(--ink);border-top:1px solid #f0dcd6;border-bottom:1px solid #f0dcd6;scroll-margin-top:90px}'
    +'#rgs.hub{padding-top:28px;background:#fbf5ec;border-top:0;border-bottom:1px solid #eadfce}'
    +'#rgs .rg-hero.rg-solo{grid-template-columns:1fr;margin:0 0 20px}#rgs .rg-hero{display:grid;grid-template-columns:minmax(0,1fr) 200px;gap:clamp(18px,4vw,44px);align-items:center;margin:0 0 30px}'
    +'#rgs .rg-eye{margin:0 0 10px;font:italic 600 1.05rem/1.2 Fraunces,Georgia,serif;color:#d4543f;letter-spacing:.01em}'
    +'#rgs .rg-hero h2{font-family:Fraunces,Georgia,"Times New Roman",serif;font-weight:600;font-size:clamp(1.7rem,3.6vw,2.5rem);line-height:1.08;letter-spacing:-.015em;margin:0 0 14px;color:#1b1a17}'
    +'#rgs .rg-hero h2 em{font-weight:500;color:#d4543f}'
    +'#rgs .rg-hero .sub{font-size:1.1rem;line-height:1.5;max-width:34em;color:#4b463d;margin:0 0 16px}'
    +'#rgs .rg-by{margin:0;font-size:.95rem;color:#5b554a}#rgs .rg-by b{color:#1b1a17}'
    +'#rgs .rg-by:before{content:"";display:inline-block;width:34px;height:2px;background:#d4543f;border-radius:2px;vertical-align:middle;margin-right:10px}'
    +'#rgs .rg-ph{margin:0;position:relative;justify-self:end;width:200px}'
    +'#rgs .rg-ph:before{content:"";position:absolute;inset:-10px -12px -12px 10px;border-radius:30px;background:linear-gradient(135deg,#f6d9cc,#f3e6c8);transform:rotate(3deg);z-index:0}'
    +'#rgs .rg-ph img{position:relative;z-index:1;display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;object-position:50% 64%;border-radius:20px;border:5px solid #fff;box-shadow:0 14px 34px #4a2f1f2e}'
    +'#rgs .rg-ph figcaption{position:relative;z-index:1;margin:12px 4px 0;font:italic 500 .92rem/1.35 Fraunces,Georgia,serif;color:#5b554a;text-align:center}'
    +'#rgs .after{margin-top:22px}#rgs.compact{padding:26px 18px 24px;border-radius:18px;border:1px solid #efd9d2;margin:34px 0;background:#fffaf8}'
    +'#rgs *{box-sizing:border-box}#rgs .in{max-width:1040px;margin:0 auto}'
    +'#rgs h2{margin:0 0 6px;font-size:clamp(1.55rem,3.6vw,2.3rem);line-height:1.12}#rgs.compact h2{font-size:clamp(1.3rem,3vw,1.7rem)}'
    +'#rgs .sub{margin:0 0 16px;font-size:1.05rem;color:#4a5a50}'
    +'#rgs button,#rgs a.cb,#rgs a.go2,#rgs a.buy,#rgs .showmore{font-family:Poppins,Nunito,system-ui,sans-serif}#rgs h2,#rgs h3,#rgs h4,#rgs .card h3{font-family:Fraunces,Georgia,serif;font-weight:600;letter-spacing:-.005em}#rgs .hiw summary,#rgs .how b{font-family:Poppins,Nunito,system-ui,sans-serif}#rgs button:focus-visible,#rgs a:focus-visible,#rgs-dr button:focus-visible,#rgs-dr a:focus-visible,#rgs-bar:focus-visible{outline:3px solid #1d5a34;outline-offset:2px}'
    /* shipping strip */
    +'#rgs .ship{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;padding:12px 14px;margin:0 0 16px;border-radius:14px;background:#fff3d6;border:1px solid #f0d58a}'
    +'#rgs .ship .st{flex:1 1 260px;font-size:.95rem;line-height:1.4}#rgs .ship b{font-size:1.02rem}'
    +'#rgs .ship button{min-height:44px;padding:10px 16px;font-weight:800;font-size:.95rem;color:#5a3d00;background:#fff;border:2px solid #e0b64a;border-radius:999px;cursor:pointer}'
    +'#rgs .ship button[aria-expanded=true]{background:#5a3d00;color:#fff;border-color:#5a3d00}'
    +'#rgs .fast{margin:-6px 0 16px;padding:16px;border-radius:14px;background:#fffdf6;border:1px solid #f0d58a}'
    +'#rgs .fast h3{margin:0 0 4px;font-size:1.1rem}#rgs .fast p{margin:0 0 12px;font-size:.92rem;color:#4a5a50}'
    +'#rgs .fgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}'
    +'#rgs .fgrid a{display:flex;gap:10px;align-items:flex-start;padding:12px;border-radius:12px;background:#fff;border:1px solid #ecd9a0;text-decoration:none;color:var(--ink);min-height:64px}'
    +'#rgs .fgrid a:hover{border-color:#c79a1b}#rgs .fgrid .fe{font-size:1.4rem;line-height:1;width:44px;height:44px;border-radius:12px;background:#fbf0d4;color:#8a5a00;display:flex;align-items:center;justify-content:center;flex:none}'
    +'#rgs .fgrid b{display:block;font-size:.97rem;line-height:1.25}#rgs .fgrid span.fd{font-size:.84rem;color:#5a6a60;line-height:1.35}'
    +'#rgs .ftip{margin:12px 0 0;font-size:.88rem;color:#4a5a50}'
    /* wizard */
    +'#rgs .wiz{background:#fff;border:1px solid #efd9d2;border-radius:18px;padding:16px 16px 18px;box-shadow:0 2px 12px #00000008}'
    +'#rgs .wp{height:6px;border-radius:99px;background:#f3e4df;overflow:hidden}#rgs .wp i{display:block;height:100%;background:var(--r);border-radius:99px;transition:width .25s}'
    +'#rgs .wl{display:flex;justify-content:space-between;align-items:center;margin:8px 0 2px;font-size:.78rem;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#7a5a52;min-height:34px}'
    +'#rgs .lnk{background:none;border:0;color:var(--r);text-decoration:underline;font-size:.9rem;font-weight:700;cursor:pointer;padding:10px 8px;min-height:44px;min-width:44px}'
    +'#rgs .wq{margin:2px 0 12px;font-size:1.35rem;line-height:1.2}'
    +'#rgs .wg{display:grid;gap:10px}#rgs .wg.ages{grid-template-columns:repeat(5,1fr)}#rgs .wg.bud{grid-template-columns:repeat(2,1fr)}#rgs .wg.int{grid-template-columns:repeat(3,1fr)}'
    +'#rgs .wb{min-height:58px;padding:10px 8px;font-size:1.15rem;font-weight:800;color:var(--ink);background:#fff7f4;border:2px solid #ecd2cb;border-radius:14px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;line-height:1.15;text-align:center}'
    +'#rgs .wb:hover,#rgs .wb:active{border-color:var(--r);background:#fdeeea}#rgs .wb .we{font-size:1.4rem;line-height:1;width:44px;height:44px;border-radius:50%;background:#fdecea;color:var(--r);display:inline-flex;align-items:center;justify-content:center}#rgs .wb small{font-size:.82rem;font-weight:700}'
    +'#rgs .wb.on{background:var(--r);border-color:var(--r);color:#fff}'
    +'#rgs .wsum{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-weight:700}'
    /* typed search */
    +'#rgs .or{margin:16px 0 8px;font-size:.9rem;font-weight:800;color:#7a5a52}'
    +'#rgs .row{display:flex;gap:8px;flex-wrap:wrap}'
    +'#rgs input[type=text]{flex:1 1 300px;min-height:54px;padding:14px 18px;font-size:1.08rem;border:2px solid #d9c3bd;border-radius:12px;background:#fff;color:var(--ink)}'
    +'#rgs input[type=text]:focus{outline:none;border-color:var(--r);box-shadow:0 0 0 3px #b3261e22}'
    +'#rgs button.go{min-height:54px;padding:14px 26px;font-size:1.08rem;font-weight:800;color:#fff;background:var(--r);border:0;border-radius:12px;cursor:pointer}'
    +'#rgs button.go:hover{background:#8f1d17}'
    +'#rgs .lab{margin:14px 0 6px;font-size:.76rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#7a5a52}'
    +'#rgs .pills,#rgs .chips{display:flex;gap:6px;flex-wrap:wrap}'
    +'#rgs .pill,#rgs .chip{min-height:40px;padding:8px 14px;font-size:.95rem;background:#fff;border-radius:999px;cursor:pointer;color:var(--ink)}'
    +'#rgs .pill{font-weight:700;border:1.5px solid #d9c3bd}#rgs .chip{border:1px dashed #c9a79f}'
    +'#rgs .guides{margin:12px 0 0}#rgs .gchips{display:flex;gap:6px;flex-wrap:wrap}#rgs .gchips a{display:inline-flex;align-items:center;min-height:40px;padding:8px 14px;font-size:.92rem;font-weight:700;background:#fff;border:1.5px solid #d9c3bd;border-radius:999px;color:var(--ink);text-decoration:none}#rgs .gchips a:hover,#rgs .gchips a.on{border-color:var(--r);background:#fdeeea}#rgs .gchips a.on{box-shadow:inset 0 0 0 1px var(--r)}'
    +'#rgs .pill:hover{border-color:var(--r)}#rgs .pill.on{background:var(--r);border-color:var(--r);color:#fff}#rgs .chip:hover{background:#fdeeea}'
    /* results */
    +'#rgs .sum{margin:22px 0 4px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;scroll-margin-top:90px;min-height:1.6em}'
    +'#rgs .sum strong{font-size:1.1rem}#rgs .tag{font-size:.84rem;font-weight:700;padding:3px 10px;border-radius:999px;background:#eef5f0;color:#1d5a34}'
    +'#rgs .clr{font-size:.85rem;background:none;border:0;color:var(--r);text-decoration:underline;cursor:pointer;padding:12px 8px;min-height:44px}'
    +'#rgs .h4{margin:20px 0 10px;font-size:.95rem;font-weight:800;letter-spacing:.03em;color:#7a5a52;text-transform:uppercase}'
    +'#rgs .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:16px;align-items:start}'
    +'#rgs .card{position:relative;display:flex;flex-direction:column;gap:10px;padding:16px 16px 16px 20px;border:1px solid #ead9d4;border-radius:18px;background:#fff;overflow:hidden;box-shadow:0 2px 10px #0000000d}'
    +'#rgs .card:before{content:"";position:absolute;left:0;top:0;bottom:0;width:6px;background:var(--c,#b3261e)}'
    +'#rgs .ct{display:flex;align-items:center;gap:12px}'
    +'#rgs .em{flex:none;width:56px;height:56px;border-radius:16px;background:var(--t,#fdecea);display:flex;align-items:center;justify-content:center;font-size:1.9rem;color:var(--c,#b3261e);overflow:hidden}#rgs .em img{width:100%;height:100%;object-fit:contain;background:#fff}'
    +'#rgs .cl{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px;align-items:flex-start}'
    +'#rgs .cat{font-size:.76rem;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--c,#b3261e)}'
    +'#rgs .badge{font-size:.78rem;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:3px 9px;border-radius:7px;background:var(--r);color:#fff}#rgs .badge.alt{background:#eef5f0;color:#1d5a34}'
    +'#rgs h3{margin:0;font-size:1.12rem;line-height:1.28}'
    +'#rgs .facts{display:flex;flex-wrap:wrap;gap:6px}#rgs .fact{font-size:.84rem;font-weight:700;padding:4px 10px;border-radius:999px;background:#f6f1ee;color:#4a3f3a}#rgs .fact.pr{background:#eef5f0;color:#1d5a34}'
    +'#rgs .best{margin:0;font-size:.94rem;color:#4a5a50}#rgs .best b{color:var(--ink)}'
    +'#rgs blockquote{position:relative;margin:0;padding:11px 12px 11px 46px;border-radius:12px;background:#fbf5f2;font-size:.95rem;line-height:1.5}'
    +'#rgs blockquote .kav{position:absolute;left:10px;top:10px;width:28px;height:28px;border-radius:50%;background:var(--r);color:#fff;font-weight:800;font-size:.85rem;display:flex;align-items:center;justify-content:center}'
    +'#rgs .know{font-size:.86rem;color:#4a5a50;line-height:1.45}'
    +'#rgs a.buy{margin-top:auto;display:flex;align-items:center;justify-content:center;min-height:48px;padding:12px;font-weight:800;color:#fff;background:var(--g);border-radius:12px;text-decoration:none}#rgs a.buy:hover{background:#154527}'
    +'#rgs .heart{flex:none;width:44px;height:44px;border-radius:50%;border:2px solid #ead9d4;background:#fff;color:#b3261e;font-size:1.3rem;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center}'
    +'#rgs .heart[aria-pressed=true]{background:#b3261e;border-color:#b3261e;color:#fff}'
    +'#rgs ul.list .heart.sv{width:auto;height:auto;min-height:44px;padding:0 13px;border-radius:10px;gap:6px;font-size:.88rem;font-weight:800;white-space:nowrap}#rgs .heart.sv .ic{font-size:1.05rem}'
    +'#rgs .acts{margin-top:auto;display:flex;flex-direction:column;gap:8px}#rgs .acts a.buy{margin-top:0}#rgs .save .l2{display:none}#rgs .card .save{margin-top:0;display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:46px;padding:10px;border:2px solid #ead9d4;border-radius:12px;background:#fff;color:#b3261e;font-weight:800;font-size:.95rem;cursor:pointer}#rgs .card .save:hover{border-color:#b3261e}#rgs .card .save[aria-pressed=true]{background:#fdecea;border-color:#b3261e}'
    +'[data-heart].pop .ic{animation:rgsp .4s ease}@keyframes rgsp{0%{transform:scale(1)}45%{transform:scale(1.45)}100%{transform:scale(1)}}@media(prefers-reduced-motion:reduce){[data-heart].pop .ic{animation:none}}'
    +'#rgs .lc{display:flex;flex-wrap:wrap;align-items:center;gap:12px 14px;margin:0 0 14px;padding:14px 16px;border:1.5px dashed #e3b1ab;border-radius:16px;background:#fff}#rgs .lc.on{border-style:solid;border-color:#b3261e;background:#fff8f7}'
    +'#rgs .lci{flex:none;width:42px;height:42px;border-radius:50%;background:#fdecea;color:#b3261e;display:flex;align-items:center;justify-content:center;font-size:1.3rem}#rgs .lct{flex:1 1 300px;min-width:0}#rgs .lct>b{display:block;font-size:1.02rem;line-height:1.3;color:#1f2a24}#rgs .lct>span.lcm{display:none}#rgs .lct>span{display:block;font-size:.9rem;color:#4a5a50;line-height:1.45;margin-top:2px}'
    +'#rgs .lct ol{margin:8px 0 0;padding:0;list-style:none;counter-reset:lc;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}#rgs .lct li{counter-increment:lc;position:relative;padding:0 0 0 30px;font-size:.88rem;line-height:1.4;color:#33403a}#rgs .lct li:before{content:counter(lc);position:absolute;left:0;top:0;width:22px;height:22px;border-radius:50%;background:#b3261e;color:#fff;font-weight:800;font-size:.78rem;display:flex;align-items:center;justify-content:center}#rgs .lct em{font-style:normal;font-weight:800;color:#b3261e;white-space:nowrap}'
    +'#rgs .lca{display:flex;flex-wrap:wrap;gap:8px}#rgs .lcb,#rgs .lcs{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:10px 16px;border-radius:12px;font-weight:800;font-size:.92rem;cursor:pointer;text-decoration:none}#rgs .lcb{background:#b3261e;color:#fff;border:2px solid #b3261e}#rgs .lcs{background:#fff;color:#b3261e;border:2px solid #b3261e}'
    +'.rgb-save{display:inline-flex;align-items:center;gap:5px;margin-left:10px;min-height:32px;padding:4px 11px;border-radius:999px;border:1.5px solid #e3b1ab;background:#fff;color:#b3261e;font:800 12.5px/1 Poppins,Nunito,system-ui,sans-serif;cursor:pointer;vertical-align:middle;white-space:nowrap}.rgb-save[aria-pressed=true]{background:#b3261e;border-color:#b3261e;color:#fff}.rgb-save svg{width:14px;height:14px}'
    +'#rgs-jl{display:inline-flex;align-items:center;gap:6px;color:#b3261e!important;font-weight:800}#rgs-jl svg{width:1em;height:1em}'
    +'#rgs ul.list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,430px),1fr));gap:10px}'
    +'#rgs ul.list li{display:flex;align-items:center;gap:12px;padding:10px 12px;background:#fff;border:1px solid #e5d6d1;border-radius:14px}'
    +'#rgs .ic{display:inline-block;vertical-align:-.14em;flex:none}#rgs .ico{flex:none;width:46px;height:46px;border-radius:12px;background:var(--t,#fdecea);display:flex;align-items:center;justify-content:center;font-size:1.6rem;color:var(--c,#b3261e);overflow:hidden}'
    +'#rgs .txt{flex:1;min-width:0}#rgs .txt b{display:block;font-size:.98rem;line-height:1.3}#rgs .txt span{font-size:.82rem;color:#5a6a60}'
    +'#rgs a.go2{flex:none;padding:10px 12px;font-size:.88rem;font-weight:800;color:var(--g);border:2px solid var(--g);border-radius:10px;text-decoration:none;white-space:nowrap}#rgs a.go2:hover{background:var(--g);color:#fff}'
    +'#rgs ul.list .heart{width:44px;height:44px;font-size:1.15rem}'
    +'#rgs .rdisc{margin:0 0 12px;font-size:.84rem;line-height:1.45;color:#5b554a}#rgs .showmore{display:block;width:100%;margin:14px 0 0;min-height:50px;font-size:1rem;font-weight:800;color:var(--r);background:#fff;border:2px solid var(--r);border-radius:12px;cursor:pointer}'
    +'#rgs .sk{height:150px;border-radius:16px;background:linear-gradient(90deg,#f3ebe8 25%,#fbf6f4 50%,#f3ebe8 75%);background-size:200% 100%;animation:rgsk 1.2s infinite}'
    +'@keyframes rgsk{to{background-position:-200% 0}}@media(prefers-reduced-motion:reduce){#rgs .sk{animation:none}#rgs .wp i{transition:none}}'
    +'#rgs .more{margin-top:20px;text-align:center;font-size:1.02rem}#rgs .more a{font-weight:800;color:var(--r);display:inline-block;padding:12px 4px;min-height:44px;box-sizing:border-box}'
    +'#rgs .empty{padding:18px;border:1px dashed #d9c3bd;border-radius:14px;background:#fff}'
    +'#rgs .fine{margin-top:16px;font-size:.8rem;color:#6a6a62}'
    +'#rgs .beyond{margin:6px 0 4px}#rgs .bgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px}'
    +'#rgs .bt{display:flex;gap:12px;align-items:center;text-align:left;min-height:68px;padding:12px 14px;border:2px solid #ecd2cb;border-radius:14px;background:#fff;color:var(--ink);cursor:pointer;font-size:1rem}'
    +'#rgs .bt:hover,#rgs .bt[aria-expanded=true]{border-color:var(--r);background:#fdeeea}#rgs .bt .be{font-size:1.5rem;line-height:1;width:46px;height:46px;border-radius:12px;background:#e9f3ec;color:#1d5a34;display:inline-flex;align-items:center;justify-content:center;flex:none}'
    +'#rgs .bt b{display:block;font-size:1rem;line-height:1.25}#rgs .bt small{display:block;font-size:.84rem;color:#5a6a60;line-height:1.35;font-weight:500}'
    +'#rgs .bpanel{margin:12px 0 4px;padding:16px;border-radius:16px;background:#fff;border:1px solid #efd9d2;box-shadow:0 2px 12px #00000008}'
    +'#rgs .bpanel h3{margin:0 0 4px;font-size:1.25rem}#rgs .bpanel .bsub{margin:0 0 6px;font-size:.95rem;color:#4a5a50}'
    +'#rgs .bslot{margin:16px 0 0}#rgs .bslot h4{margin:0;font-size:1.02rem;display:flex;align-items:center;gap:8px}#rgs .bslot h4 .be{font-size:1.2rem;width:34px;height:34px;border-radius:10px}'
    +'#rgs .bslot p{margin:2px 0 8px;font-size:.88rem;color:#5a6a60}'
    +'#rgs .bfoot{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}#rgs .bfoot button{min-height:50px;padding:12px 18px;font-size:1rem;font-weight:800;border-radius:12px;cursor:pointer;font-family:inherit}'
    +'#rgs .bfoot .p{background:var(--r);color:#fff;border:0}#rgs .bfoot .s{background:#fff;color:var(--r);border:2px solid var(--r)}'
    +'#rgs .how{list-style:none;margin:14px 0 4px;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:10px}'
    +'#rgs .how li{display:flex;gap:10px;align-items:flex-start;padding:12px;border-radius:14px;background:#fff;border:1px solid #ead9d4;color:#1f2a24}'
    +'#rgs .how .hn{flex:none;width:28px;height:28px;border-radius:50%;background:var(--r,#b3261e);color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:.95rem}'
    +'#rgs .how b{display:block;font-size:1rem;margin-bottom:2px}#rgs .how .hd2{display:block;font-size:.88rem;line-height:1.4;color:#4a5a50}'
    +'#rgs details.hiw{margin:6px 0 2px}#rgs details.hiw summary{min-height:44px;display:flex;align-items:center;gap:6px;cursor:pointer;font-weight:700;color:#1d5a34;list-style:none}#rgs details.hiw summary::-webkit-details-marker{display:none}'
    +'#rgs details.hiw summary:before{content:"+";display:inline-flex;width:22px;height:22px;border-radius:50%;border:2px solid #1d5a34;align-items:center;justify-content:center;font-size:1rem;line-height:1}#rgs details.hiw[open] summary:before{content:"–"}'
    +'#rgs details.hiw ul{margin:4px 0 8px;padding:0 0 0 18px;font-size:.92rem;line-height:1.5;color:#33433a}#rgs details.hiw li{margin:4px 0}'
    /* list bar + drawer (outside #rgs) */
    +'#rgs-bar{position:fixed;right:14px;bottom:calc(14px + var(--rgs-lift,0px));z-index:2147482500;display:flex;align-items:center;gap:8px;min-height:52px;padding:10px 18px;border:0;border-radius:999px;background:#b3261e;color:#fff;font-weight:800;font-size:1rem;font-family:inherit;box-shadow:0 6px 20px #00000040;cursor:pointer}'
    +'#rgs-bar.empty{background:#fff;color:#b3261e;box-shadow:0 4px 16px #00000026,inset 0 0 0 2px #b3261e;min-height:48px;padding:8px 16px;font-size:.95rem}#rgs-bar.empty .n,#rgs-bar.empty .v{display:none!important}'
    +'#rgs-coach{position:fixed;right:14px;bottom:calc(80px + var(--rgs-lift,0px));z-index:2147482600;width:min(360px,calc(100vw - 20px));padding:16px 16px 14px;border-radius:16px;background:#1f2a24;color:#fff;box-shadow:0 10px 30px #00000055;font-family:Nunito,system-ui,sans-serif}#rgs-coach[hidden]{display:none}#rgs-coach:after{content:"";position:absolute;right:38px;bottom:-8px;width:16px;height:16px;background:#1f2a24;transform:rotate(45deg)}'
    +'#rgs-coach>b{display:flex;align-items:center;gap:8px;font-size:1.02rem;line-height:1.3;padding-right:28px}#rgs-coach>b .ic{color:#ff9d94;flex:none}#rgs-coach p{margin:6px 0 12px;font-size:.92rem;line-height:1.5;color:#dfe7e2}#rgs-coach em{font-style:normal;font-weight:800;color:#fff}#rgs-coach .ca{display:flex;gap:8px}#rgs-coach .ca button{flex:1;min-height:44px;border-radius:10px;font-weight:800;font-size:.92rem;font-family:inherit;cursor:pointer}#rgs-coach .c1{background:#fff;color:#1f2a24;border:0}#rgs-coach .c2{background:transparent;color:#fff;border:1.5px solid #ffffff80}#rgs-coach .cx{position:absolute;top:6px;right:6px;width:36px;height:36px;border:0;background:none;color:#fff;font-size:1.3rem;cursor:pointer}'
    +'#rgs-dr .em0{display:flex;flex-direction:column;align-items:center;gap:6px}#rgs-dr .em0>b{font:600 1.15rem/1.3 Fraunces,Georgia,serif;color:#1f2a24}#rgs-dr .em1{width:56px;height:56px;border-radius:50%;background:#fdecea;color:#b3261e;font-size:1.7rem;display:flex;align-items:center;justify-content:center}#rgs-dr .emst{list-style:none;margin:10px 0 14px;padding:0;text-align:left;display:grid;gap:10px;width:100%;max-width:380px}#rgs-dr .emst li{display:flex;gap:12px;align-items:flex-start;padding:0;border:0}#rgs-dr .emst li>span{flex:none;width:26px;height:26px;border-radius:50%;background:#b3261e;color:#fff;font-weight:800;font-size:.85rem;display:flex;align-items:center;justify-content:center}#rgs-dr .emst div{font-size:.92rem;line-height:1.45;color:#4a5a50}#rgs-dr .emst div b{display:block;color:#1f2a24}#rgs-dr .em2{min-height:48px;padding:10px 22px;border-radius:12px;border:0;background:#b3261e;color:#fff;font-weight:800;font-size:1rem;cursor:pointer}'
    +'#rgs .wb0{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;position:relative;margin:0 0 14px;padding:14px 44px 14px 16px;border-radius:16px;background:#16244a;color:#fff}#rgs .wb0[hidden]{display:none}#rgs .w0i{flex:none;width:40px;height:40px;border-radius:50%;background:#f2c14e;color:#16244a;display:flex;align-items:center;justify-content:center;font-size:1.25rem}#rgs .w0t{flex:1 1 240px;min-width:0}#rgs .w0t b{display:block;font-size:1.02rem}#rgs .w0t span{font-size:.9rem;line-height:1.45;color:#dfe5f3}#rgs .w0a{display:flex;flex-wrap:wrap;gap:8px}#rgs .w0a button{min-height:44px;padding:8px 16px;border-radius:999px;border:2px solid #f2c14e;background:#f2c14e;color:#16244a;font-weight:800;font-size:.92rem;cursor:pointer}#rgs .w0a button.alt{background:transparent;color:#fff;border-color:#ffffff80}#rgs .w0x{position:absolute;top:4px;right:4px;width:40px;height:40px;border:0;background:none;color:#fff;font-size:1.3rem;cursor:pointer}'
    +'#rgs .stx{margin:22px 0 4px}#rgs .stx[hidden]{display:none}#rgs .sth{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin:0 0 10px}#rgs .sth b{display:block;font:600 1.2rem/1.25 Fraunces,Georgia,serif;color:#1f2a24}#rgs .sth span{font-size:.9rem;color:#4a5a50}#rgs .stn{display:flex;gap:6px;flex:none}#rgs .stn button{width:44px;height:44px;border-radius:50%;border:2px solid #e5d6d1;background:#fff;color:#1f2a24;font-size:1.1rem;cursor:pointer}'
    +'#rgs .stl{list-style:none;margin:0;padding:2px 2px 10px;display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch;scrollbar-width:thin}#rgs .stl li{flex:0 0 250px;scroll-snap-align:start;display:flex;flex-direction:column;gap:6px;padding:14px;background:#fff;border:1px solid #e5d6d1;border-radius:16px}#rgs .stl .sa{align-self:flex-start;padding:3px 10px;border-radius:999px;background:#16244a;color:#f2c14e;font-weight:800;font-size:.78rem;letter-spacing:.04em;text-transform:uppercase}#rgs .stl b{font:600 1.02rem/1.3 Fraunces,Georgia,serif;color:#1f2a24}#rgs .stl .sw{font-size:.86rem;line-height:1.4;color:#4a5a50;flex:1}#rgs .stl .sb{display:flex;flex-direction:column-reverse;gap:8px;margin-top:6px}#rgs .stl .sb>*{width:100%;justify-content:center;box-sizing:border-box}#rgs .stl .sb .heart.sv{width:auto;height:auto;min-height:44px;padding:0 12px;border-radius:10px;gap:6px;font-size:.88rem;font-weight:800}#rgs .stl .sb a.go2{flex:1;display:flex;align-items:center;justify-content:center;min-height:44px;padding:0 10px}'
    +'#rgs .rf{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 12px}#rgs .rf>span{font-weight:800;font-size:.8rem;letter-spacing:.06em;text-transform:uppercase;color:#7a5a52}#rgs .rf .pill{min-height:40px}'
    +'#rgs .nx{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 18px;margin:18px 0 0;padding:16px;border-radius:16px;background:#16244a;color:#fff}#rgs .nx b{display:block;font:600 1.1rem/1.3 Fraunces,Georgia,serif}#rgs .nx span{font-size:.9rem;color:#dfe5f3}#rgs .nxa{display:flex;flex-wrap:wrap;gap:6px}#rgs .nxa button{width:44px;height:44px;border-radius:12px;border:2px solid #ffffff55;background:transparent;color:#fff;font-weight:800;font-size:1rem;cursor:pointer}#rgs .nxa button.on{background:#f2c14e;border-color:#f2c14e;color:#16244a}'
    +'#rgs-dr .ls .gh{padding:14px 2px 4px;border:0;font-weight:800;font-size:.78rem;letter-spacing:.06em;text-transform:uppercase;color:#b3261e}#rgs-dr .ls .bk{flex:none;width:44px;height:44px;margin-right:2px;border:0;background:none;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#fff;font-size:1rem}#rgs-dr .ls .bk:before{content:"";position:absolute}#rgs-dr .ls .bk{position:relative}#rgs-dr .ls .bk:after{content:"";position:absolute;inset:9px;border-radius:50%;border:2px solid #b9c4bd;background:#fff}#rgs-dr .ls .bk[aria-checked=true]:after{background:#1d5a34;border-color:#1d5a34}#rgs-dr .ls .bk .ic{position:relative;z-index:1}'
    +'#rgs-dr .ls .bt1 .t{color:#7c8a82;text-decoration:line-through}#rgs-dr .ls .bt1 .t small{display:inline-block;margin-left:8px;text-decoration:none;font-weight:800;font-size:.72rem;color:#1d5a34;text-transform:uppercase;letter-spacing:.05em}#rgs-dr .ls .tip{border:0;padding:12px 2px 4px;font-size:.84rem;color:#5a6a60}#rgs-dr .alld{margin:0 0 6px;padding:14px 16px;border-radius:14px;background:#eaf5ee;color:#1d5a34;font-size:.95rem;line-height:1.45}'
    +'#rgs-dr .shr{flex:1 1 100%;margin:0 0 4px;padding:14px;border-radius:14px;background:#fff8f7;border:1px solid #f0d5d1}#rgs-dr .shr label{display:block;font-weight:800;font-size:.95rem;color:#1f2a24;margin:0 0 6px}#rgs-dr .shr label span{font-weight:600;font-size:.8rem;color:#7c8a82;margin-left:6px}#rgs-dr .shr input{display:block;width:100%;box-sizing:border-box;min-height:48px;padding:10px 14px;border:2px solid #e3b1ab;border-radius:12px;background:#fff;color:#1f2a24;font-size:16px;font-family:inherit}#rgs-dr .shr input:focus{outline:0;border-color:#b3261e}'
    +'#rgs-dr .pvl{margin:12px 0 6px;font-weight:800;font-size:.72rem;letter-spacing:.06em;text-transform:uppercase;color:#7a5a52}#rgs-dr .cartbox .shr{margin:0 18px}#rgs-dr .bk2{flex:1 1 100%!important;min-height:44px!important;border:0;background:none;color:#4a5a50;font-weight:700!important;font-size:.92rem!important;text-decoration:underline}#rgs-dr .ft .shb{flex:1 1 100%;background:#b3261e;color:#fff;border-color:#b3261e}#rgs-dr .pv{max-height:min(230px,32vh);overflow:auto;padding:10px 14px;border-radius:16px 16px 16px 4px;background:#e9f0ff;color:#16244a;font-size:.88rem;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere}#rgs-dr .ft a[data-a=sms]{flex:1 1 100%;background:#b3261e;color:#fff;border-color:#b3261e;gap:8px}'
    +'#rgs-dr .ls .plr{margin:10px 0 0;padding:12px;border:1px solid #d9e6dd;border-radius:14px;background:#f3faf5;gap:10px}#rgs-dr .ls .pli{flex:none;width:38px;height:38px;border-radius:50%;background:#1d5a34;color:#fff;display:flex;align-items:center;justify-content:center;font-size:1.15rem}#rgs-dr .ls .plr .t{font-size:.86rem;line-height:1.4;color:#4a5a50;font-weight:400}#rgs-dr .ls .plr .t b{display:block;font-size:.95rem;color:#1f2a24}#rgs-dr .ls .plr .plb{flex:none;display:inline-flex;align-items:center;min-height:44px;padding:8px 14px;border-radius:10px;border:2px solid #1d5a34;background:#fff;color:#1d5a34;font-weight:800;font-size:.86rem;text-decoration:none;cursor:pointer;white-space:nowrap}'
    +'#rgs-bar[hidden]{display:none}#rgs-bar .v{display:none}#rgs-bar .n{min-width:24px;height:24px;padding:0 7px;border-radius:12px;background:#fff;color:#b3261e;font-size:.85rem;display:inline-flex;align-items:center;justify-content:center}'
    +'#rgs-bar.bump{animation:rgsb .45s ease}@keyframes rgsb{0%{transform:scale(1)}40%{transform:scale(1.12)}100%{transform:scale(1)}}'
    +'#rgs-toast{position:fixed;left:50%;bottom:calc(78px + var(--rgs-lift,0px));transform:translateX(-50%);z-index:2147482600;max-width:calc(100vw - 24px);display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:14px;background:#1f2a24;color:#fff;font:700 .95rem/1.3 inherit;font-family:inherit;box-shadow:0 8px 24px #00000050;border:0;cursor:pointer;white-space:nowrap}#rgs-toast[hidden]{display:none}#rgs-toast b{color:#ffd9d4;text-decoration:underline;white-space:nowrap}'
    +'@media(prefers-reduced-motion:reduce){#rgs-bar.bump{animation:none}}'
    +'#rgs-dr{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;background:#00000066}#rgs-dr[hidden]{display:none}'
    +'#rgs-dr *{box-sizing:border-box}'
    +'#rgs-dr .sh{width:100%;max-width:560px;max-height:90vh;max-height:90dvh;display:flex;flex-direction:column;background:#fff;border-radius:22px 22px 0 0;transition:transform .2s;color:#1f2a24;font-family:inherit;box-shadow:0 -8px 30px #0000003a}'
    +'#rgs-dr .gr{width:44px;height:5px;border-radius:3px;background:#d9cfca;margin:8px auto 0;flex:none}'
    +'#rgs-dr .hd{display:flex;align-items:center;justify-content:space-between;padding:10px 18px 4px;touch-action:none}#rgs-dr h3{margin:0;font-size:1.3rem}#rgs-dr h3 small{font-size:.9rem;font-weight:600;color:#4a5a50;margin-left:6px}'
    +'#rgs-dr .cart{margin:4px 14px 0;padding:12px 14px;border-radius:14px;background:#f3faf5;border:1px solid #cfe6d6}#rgs-dr .cart .cb{display:flex;align-items:center;justify-content:center;gap:8px;min-height:54px;padding:12px 14px;border-radius:12px;background:#b3261e;color:#fff;font-weight:800;font-size:1.05rem;text-decoration:none;text-align:center;box-shadow:0 3px 10px #b3261e55}#rgs-dr .cart p{margin:8px 2px 0;font-size:.84rem;line-height:1.4;color:#3d4d43}'
    +'#rgs-dr .prime{display:block;margin:10px 14px 0;padding:11px 14px;border-radius:12px;background:#fff7e0;border:1px solid #f0dca0;color:#5b4300;font-size:.88rem;line-height:1.35;text-decoration:none}#rgs-dr .prime b{color:#3d2c00}'
    +'#rgs-dr .x{width:44px;height:44px;border:0;border-radius:50%;background:#f6f1ee;font-size:1.5rem;cursor:pointer;line-height:1}'
    +'#rgs-dr .nt{margin:0;padding:0 18px 8px;font-size:.9rem;color:#4a5a50}'
    +'#rgs-dr .ls{list-style:none;margin:0;padding:0 14px;overflow-y:auto;flex:1}'
    +'#rgs-dr .ls li{display:flex;align-items:center;gap:10px;padding:10px 4px;border-bottom:1px solid #f0e6e2}'
    +'#rgs-dr .ls .t{flex:1;min-width:0;font-weight:700;font-size:.98rem;line-height:1.3}'
    +'#rgs-dr .ls a{flex:none;padding:10px 12px;font-size:.88rem;font-weight:800;color:#1d5a34;border:2px solid #1d5a34;border-radius:10px;text-decoration:none;white-space:nowrap}'
    +'#rgs-dr .ls .rm{flex:none;width:40px;height:40px;border:0;border-radius:50%;background:#f6f1ee;font-size:1.2rem;cursor:pointer}'
    +'#rgs-dr .ft{display:flex;flex-wrap:wrap;gap:8px;padding:14px 18px calc(16px + env(safe-area-inset-bottom,0px))}'
    +'#rgs-dr .ft a,#rgs-dr .ft button{flex:1 1 140px;min-height:50px;padding:12px;font-size:1rem;font-weight:800;border-radius:12px;cursor:pointer;text-align:center;text-decoration:none;font-family:inherit}'
    +'#rgs-dr .ft .p{background:#b3261e;color:#fff;border:0}#rgs-dr .ft .s{background:#fff;color:#b3261e;border:2px solid #b3261e}'
    +'#rgs-dr .em0{padding:24px 18px;text-align:center;color:#4a5a50}'
    +'@media(min-width:700px){#rgs-dr{align-items:center}#rgs-dr .sh{border-radius:22px}#rgs-dr .gr{display:none}}'
    +'@media(max-width:600px){'
    +'#rgs{padding:26px 14px 24px}#rgs.compact{margin:24px 0;padding:20px 14px}#rgs button.go{width:100%}'
    +'#rgs .wiz{padding:14px 12px 16px}#rgs .wg.ages{grid-template-columns:repeat(5,1fr);gap:8px}#rgs .wg.int{grid-template-columns:repeat(2,1fr)}'
    +'#rgs .wb{min-height:60px}#rgs .grid{grid-template-columns:1fr}'
    +'#rgs .gchips{flex-wrap:nowrap;overflow-x:auto;margin:0 -14px;padding:2px 14px 6px;scrollbar-width:none}#rgs .gchips::-webkit-scrollbar{display:none}#rgs .gchips a{flex:none;min-height:44px}#rgs .pills,#rgs .chips{flex-wrap:nowrap;overflow-x:auto;margin:0 -14px;padding:2px 14px 6px;-webkit-overflow-scrolling:touch;scrollbar-width:none}#rgs .pills::-webkit-scrollbar,#rgs .chips::-webkit-scrollbar{display:none}'
    +'#rgs .pill,#rgs .chip{flex:none;min-height:44px}#rgs .pill{min-width:44px}#rgs .bgrid{grid-template-columns:1fr}#rgs .bfoot button{flex:1 1 100%}'
    +'#rgs ul.list{grid-template-columns:1fr}#rgs ul.list li{flex-wrap:wrap}#rgs .txt{flex:1 1 calc(100% - 110px)}'
    +'#rgs a.go2{flex:1 1 100%;text-align:center;padding:13px}#rgs .sum{scroll-margin-top:70px}'
    +'#rgs .how{grid-template-columns:1fr;gap:8px}'
    +'#rgs .rg-hero{grid-template-columns:76px minmax(0,1fr);gap:14px;align-items:start;margin-bottom:12px}#rgs .rg-ph{order:-1;width:76px;justify-self:start}#rgs .rg-ph img{aspect-ratio:1/1;border-radius:50%;border-width:3px;object-position:50% 50%}#rgs .rg-ph:before,#rgs .rg-ph figcaption,#rgs .rg-by{display:none}#rgs .rg-hero h2{font-size:1.5rem}#rgs .rg-hero .sub{font-size:1rem;margin-bottom:0}#rgs .rg-eye{margin-bottom:6px}'
    +'#rgs-bar{left:10px;right:10px;justify-content:space-between;border-radius:16px;min-height:56px;padding:10px 16px 10px 16px;bottom:calc(10px + var(--rgs-lift,0px) + env(safe-area-inset-bottom,0px))}#rgs-bar .v{display:inline}#rgs-toast{bottom:calc(84px + var(--rgs-lift,0px))}'
    +'#rgs-dr .ls li{gap:8px;padding:8px 2px}#rgs-dr .ls .rm{width:44px;height:44px}#rgs-dr .ls a{display:inline-flex;align-items:center;min-height:44px;padding:8px 10px;font-size:.84rem}'
    +'#rgs-dr .ft{padding-top:10px;gap:8px}#rgs-dr .ft a,#rgs-dr .ft button{flex:1 1 40%;min-height:48px}#rgs-dr .ls{min-height:120px}'
    +'#rgs .heart{width:48px;height:48px}#rgs .lct ol{display:none}#rgs .lct>span.lcm{display:block}#rgs .lc{padding:12px 14px;gap:10px 12px;flex-wrap:nowrap;align-items:flex-start}#rgs .lc.on{flex-wrap:wrap}#rgs .lci{width:36px;height:36px;font-size:1.1rem}#rgs .lct{flex:1 1 0}#rgs .lct>b{font-size:.98rem}#rgs .lca{width:100%}#rgs .lca>*{flex:1 1 100%}'
    +'#rgs .acts{flex-direction:row}#rgs .acts a.buy{flex:1 1 0;min-width:0;padding:12px 8px;font-size:.9rem;white-space:nowrap}#rgs .card .save{width:auto;flex:none;padding:10px 14px;min-height:48px}#rgs .save .l1{display:none}#rgs .save .l2{display:inline}'
    +'#rgs .rf{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;margin:0 -14px 12px;padding:0 14px}#rgs .rf::-webkit-scrollbar{display:none}#rgs .rf .pill{flex:none;min-height:44px}#rgs .rdisc{font-size:.78rem;margin-bottom:10px}'
    +'#rgs-bar,#rgs-bar.empty{left:auto;right:10px;border-radius:999px;min-height:52px;padding:8px 16px;justify-content:center}#rgs-bar .v{display:none!important}'
    +'#rgs-dr .hd{order:0}#rgs-dr .nt{order:1}#rgs-dr .ls{order:2;min-height:96px}#rgs-dr .cartbox{order:3;border-top:1px solid #eee3df;padding-top:8px}#rgs-dr .ft{order:4}#rgs-dr .cart{margin:0 14px;padding:0;background:none;border:0}#rgs-dr .cart p{margin:6px 2px 0;font-size:.76rem;line-height:1.35}#rgs-dr .prime{margin:6px 14px 0;padding:8px 12px;font-size:.78rem;line-height:1.35}#rgs-dr .cartbox:empty{display:none}#rgs-dr .nt{font-size:.86rem}#rgs-dr .cartbox .shr{margin:0 14px;border-top:0}#rgs-dr .alld{margin:0 14px}'
    +'#rgs-bar.empty{min-height:48px}#rgs-coach{right:10px;left:10px;width:auto;bottom:calc(84px + var(--rgs-lift,0px) + env(safe-area-inset-bottom,0px))}.rgb-save{margin:6px 0 0;display:flex;width:max-content}}';
    document.head.appendChild(s);
  }

  /* ---------- saved list (hearts, drawer, share link) ---------- */
  var LKEY='rgs_list_v1',LIST=[],shared=null,listUI=null,saveAge='';
  function okItem(x){return x&&typeof x.t==='string'&&x.t&&/^\/go\/(pick\/\d{1,6}|[A-Z0-9]{10})$/.test(x.p||'')}
  function loadList(){try{var a=JSON.parse(localStorage.getItem(LKEY)||'[]');return Array.isArray(a)?a.filter(okItem).slice(0,40):[]}catch(e){return[]}}
  function saveList(){try{localStorage.setItem(LKEY,JSON.stringify(LIST))}catch(e){}}
  function pathOf(href){try{return new URL(href,location.origin).pathname}catch(e){return''}}
  function idx(p){for(var i=0;i<LIST.length;i++)if(LIST[i].p===p)return i;return -1}
  function enc(a){var j=JSON.stringify(a.map(function(x){var r=[x.t.slice(0,90),x.p.replace('/go/','')];if(x.a)r.push(+x.a);return r}));return btoa(unescape(encodeURIComponent(j))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
  function dec(s){try{s=String(s).replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';var a=JSON.parse(decodeURIComponent(escape(atob(s))));if(!Array.isArray(a))return[];return a.slice(0,40).map(function(x){var o={t:String(x[0]).slice(0,120),p:'/go/'+String(x[1])};if(+x[2]>=1&&+x[2]<=10)o.a=+x[2];return o}).filter(okItem)}catch(e){return[]}}
  /* Sharing: the sender can name who the list is for; the name travels in the link and warms up the text. */
  var FKEY='rgs_for_v1',FOR='',sharedFor='';
  function cleanName(v){return String(v||'').replace(/[^A-Za-z\u00C0-\u024F' .&-]/g,'').replace(/\s+/g,' ').replace(/^\s+/,'').slice(0,30)}
  function poss(n){return n+(/s$/i.test(n)?'’':'’s')}
  function shareItems(){var l=left(LIST);return l.length?l:LIST}
  function shareUrl(){var f=cleanName(FOR).trim();return location.origin+HUB+'?list='+enc(shareItems())+(f?'&for='+encodeURIComponent(f):'')+'#my-list'}
  function shareText(){var f=cleanName(FOR).trim(),it=shareItems(),one=it.length===1;
    return 'Hi! '+(f?'I put together a little Christmas wish list for '+f:'I put together a little Christmas gift list')+' \uD83C\uDF84\n\n'+it.map(function(x){return '• '+x.t}).join('\n')
      +'\n\nTap here to see '+(one?'it':'each one')+' with today’s price:\n'+shareUrl()
      +'\n\n'+(f?'Thank you for helping make '+poss(f)+' Christmas so special \u2764\uFE0F':'Thank you for helping make Christmas so special \u2764\uFE0F')}
  function shareTitle(){var f=cleanName(FOR).trim();return f?'Christmas wish list for '+f:'Christmas gift list'}
  function syncHearts(){
    [].forEach.call(document.querySelectorAll('[data-heart]'),function(b){var on=idx(b.getAttribute('data-p'))>=0,was=b.getAttribute('aria-pressed')==='true',lg=b.getAttribute('data-lbl')==='long';if(on&&!was&&b.innerHTML){b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}b.setAttribute('aria-pressed',on?'true':'false');b.innerHTML=(on?ic('check'):ic('plus'))+(b.hasAttribute('data-lbl')?'<span class="lb">'+(lg?'<span class="l1">'+(on?'Added to my list':'Add to my list')+'</span><span class="l2">'+(on?'Added':'Add to list')+'</span>':(on?'Added':'Add to list'))+'</span>':'');b.setAttribute('aria-label',(on?'Remove from my list: ':'Add to my list: ')+b.getAttribute('data-t'))});
    var bar=document.getElementById('rgs-bar');
    if(bar){var n=LIST.length;bar.hidden=false;bar.classList.toggle('empty',!n);bar.querySelector('.hi').innerHTML=ic('heart',!!n);bar.querySelector('.lb').textContent=n?'My gift list':'Start a gift list';bar.querySelector('.n').textContent=n;bar.setAttribute('aria-label',n?'Open my gift list, '+n+(n===1?' gift':' gifts')+' saved':'Start a gift list: see how it works');placeBar()}
    syncCoach();stkSync();
    var jl=document.getElementById('rgs-jl');if(jl)jl.innerHTML=ic('heart',!!LIST.length)+' My list'+(LIST.length?' ('+LIST.length+')':'');
    syncCards();
  }
  function placeBar(){
    var bar=document.getElementById('rgs-bar');if(!bar||bar.hidden)return;
    var b=document.querySelector('.rpl-bar'),off=14;
    if(b){var r=b.getBoundingClientRect();if(r.height>0&&getComputedStyle(b).display!=='none'&&r.top<innerHeight)off=Math.round(innerHeight-r.top)+10}
    bar.style.bottom=off+'px';
  }
  var ASINRE=/^\/go\/([A-Z0-9]{10})$/;
  function cartAsins(a){var o=[];a.forEach(function(x){var m=ASINRE.exec(x.p);if(m&&o.indexOf(m[1])<0)o.push(m[1])});return o}
  function cartUrl(asins){return 'https://www.amazon.com/gp/aws/cart/add.html?AssociateTag='+TAG+asins.map(function(a,i){return '&ASIN.'+(i+1)+'='+a+'&Quantity.'+(i+1)+'=1'}).join('')}
  var toastT=null;
  var CKEY='rgs_coach_v1';
  function coachSeen(){try{return !!localStorage.getItem(CKEY)}catch(e){return true}}
  function hideCoach(){var c=document.getElementById('rgs-coach');if(c)c.hidden=true}
  function showCoach(){
    var c=document.getElementById('rgs-coach');if(!c)return false;
    try{localStorage.setItem(CKEY,'1')}catch(e){}
    c.hidden=false;ga('gift_list_coach',{step:'first_save'});
    clearTimeout(toastT);toastT=setTimeout(hideCoach,14000);return true;
  }
  /* The list banner inside search results: explains Save before the first save, turns into buy/share once there is a list. */
  function coachHtml(){return '<div class="lc" data-lc></div>'}
  function syncCoach(){
    var els=document.querySelectorAll('[data-lc]');if(!els.length)return;
    var n=LIST.length,as=cartAsins(left(LIST)),h;
    if(n){h='<span class="lci" aria-hidden="true">'+ic('heart',true)+'</span><div class="lct"><b>'+n+(n===1?' gift':' gifts')+' on your list</b><span>Keep saving, or finish up: one tap puts '+(n===1?'it':'them all')+' in your Amazon cart.</span></div><div class="lca">'+(as.length?'<a class="lcb" rel="sponsored nofollow noopener" target="_blank" data-cart="'+as.length+'" href="'+esc(cartUrl(as))+'">'+ic('cart')+' Add '+(as.length===1?'it':'all '+as.length)+' to my Amazon cart</a>':'')+'<button type="button" class="lcs" data-lc-open>View or share my list</button></div>'}
    else{h='<span class="lci" aria-hidden="true">'+ic('heart')+'</span><div class="lct"><b>Buying more than one gift? Make a list as you go.</b><span class="lcm">Tap <em>'+ic('plus')+' Add to list</em> on gifts you like. Then buy them all in one tap, or text the list to family.</span><ol><li>Tap <em>'+ic('plus')+' Add to list</em> on any gift you like</li><li>Open <em>My gift list</em> when you are done</li><li>Add everything to your Amazon cart in one tap, or text the list to family</li></ol></div>'}
    [].forEach.call(els,function(e){e.className='lc'+(n?' on':'');e.innerHTML=h});
  }
  function flash(n){
    var t=document.getElementById('rgs-toast'),bar=document.getElementById('rgs-bar');if(!t)return;
    if(n===1&&!coachSeen()&&showCoach()){if(bar){bar.classList.remove('bump');void bar.offsetWidth;bar.classList.add('bump')}return}
    hideCoach();
    t.querySelector('.tx').innerHTML=ic('check')+' Added · '+n+' on your list';t.hidden=false;
    if(bar){bar.classList.remove('bump');void bar.offsetWidth;bar.classList.add('bump')}
    clearTimeout(toastT);toastT=setTimeout(function(){t.hidden=true},3200);
  }
  function left(a){return a.filter(function(x){return !x.b})}
  /* My Christmas plan (the site's outing planner keeps its plan in localStorage 'rtt-plan-v1'): link the two. */
  function planNext(){
    try{var pl=JSON.parse(localStorage.getItem('rtt-plan-v1')||'null');if(!pl||!pl.items)return null;
      var t=new Date(),td=t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2),best=null,n=0;
      Object.keys(pl.items).forEach(function(k){var it=pl.items[k];if(!it||!it.n)return;n++;var d=it.p||'';
        if(!d&&Array.isArray(it.d))it.d.forEach(function(r){var x=r&&r[0];if(x&&x>=td&&(!d||x<d))d=x});
        if(d&&d>=td&&(!best||d<best.d))best={n:String(it.n),d:d}});
      return n?{n:n,next:best}:null}catch(e){return null}
  }
  function planRow(){
    var pn=planNext();
    if(pn){var when='';if(pn.next){try{var q=pn.next.d.split('-');when=new Intl.DateTimeFormat('en-US',{weekday:'short',month:'short',day:'numeric'}).format(new Date(+q[0],+q[1]-1,+q[2]))}catch(e){}}
      return '<li class="plr"><span class="pli" aria-hidden="true">'+ic('train')+'</span><span class="t"><b>Your Christmas plan</b>'+(pn.next?'Next up: '+esc(pn.next.n)+(when?', '+esc(when):''):pn.n+(pn.n===1?' outing':' outings')+' planned')+'</span><button type="button" class="plb" data-a="plan">Open my plan</button></li>'}
    return '<li class="plr"><span class="pli" aria-hidden="true">'+ic('train')+'</span><span class="t"><b>Planning Christmas outings too?</b>Trains, lights and Santa visits near you, saved to one plan.</span><a class="plb" data-plan-link href="/christmas-events-for-kids">See events</a></li>';
  }
  function toggle(title,p,src,age){
    var i=idx(p);
    if(i>=0){LIST.splice(i,1);ga('gift_list_remove',{item:title,surface:src||undefined})}
    else{if(LIST.length>=40)return;var it={t:title,p:p},ag=+(age||saveAge||AGE||0);if(ag>=1&&ag<=10)it.a=ag;LIST.push(it);ga('gift_list_add',{item:title,count:LIST.length,surface:src||undefined});flash(LIST.length)}
    saveList();syncHearts();if(listUI&&!listUI.dr.hidden&&!shared)listUI.render();
  }
  /* The site shows a fixed "My Christmas plan" bar (.rpl-bar). Lift our floaters above it so they never overlap. */
  function lift(){
    try{
      var b=document.querySelector('.rpl-bar.is-on'),v=0;
      if(b&&b.offsetWidth){var r=b.getBoundingClientRect();if(r.top<window.innerHeight&&r.bottom>window.innerHeight-160&&(window.innerWidth<=600||r.right>window.innerWidth-340))v=Math.max(0,Math.round(window.innerHeight-r.top+8-14));}
      document.documentElement.style.setProperty('--rgs-lift',v+'px');
    }catch(e){}
  }
  function initList(){
    lift();setInterval(lift,1500);window.addEventListener('resize',lift);
    if(listUI)return;
    LIST=loadList();
    var bar=document.createElement('button');bar.id='rgs-bar';bar.type='button';bar.innerHTML='<span><span class="hi" aria-hidden="true">'+ic('heart')+'</span> <span class="lb">Start a gift list</span> <span class="n">0</span></span><span class="v">View →</span>';bar.className='empty';bar.setAttribute('aria-label','Open my gift list');
    var coach=document.createElement('div');coach.id='rgs-coach';coach.hidden=true;coach.setAttribute('role','status');
    coach.innerHTML='<button type="button" class="cx" aria-label="Close" data-c="ok">×</button><b>'+ic('check')+' Added. You just started a gift list.</b><p>It lives in the <em>My gift list</em> button below. Keep saving gifts, then add them all to your Amazon cart in one tap, or text the list to family.</p><div class="ca"><button type="button" class="c1" data-c="view">See my list</button><button type="button" class="c2" data-c="ok">Keep shopping</button></div>';
    document.body.appendChild(coach);
    coach.addEventListener('click',function(e){var b=e.target.closest('[data-c]');if(!b)return;hideCoach();if(b.getAttribute('data-c')==='view'){ga('gift_list_cta',{where:'coach'});open()}});
    document.addEventListener('click',function(e){
      var o=e.target.closest('[data-lc-open]');if(o){ga('gift_list_cta',{where:'results_banner'});open();return}
      var c=e.target.closest('.lc [data-cart]');if(c){ga('gift_cart_click',{count:LIST.length,asins:+c.getAttribute('data-cart'),surface:'results_banner'});return}
      var j=e.target.closest('#rgs-jl');if(j){e.preventDefault();ga('gift_list_cta',{where:'jump_nav'});open();return}
      var h=e.target.closest('.rgb-save');if(h){toggle(h.getAttribute('data-t'),h.getAttribute('data-p'),'hub_board',h.getAttribute('data-age'))}
    });
    var toast=document.createElement('button');toast.id='rgs-toast';toast.type='button';toast.hidden=true;toast.innerHTML='<span class="tx">Added to your list</span><b>View list</b>';document.body.appendChild(toast);
    var dr=document.createElement('div');dr.id='rgs-dr';dr.hidden=true;
    dr.innerHTML='<div class="sh" role="dialog" aria-modal="true" aria-labelledby="rgs-dt"><div class="gr" aria-hidden="true"></div><div class="hd"><h3 id="rgs-dt">My gift list</h3><button type="button" class="x" aria-label="Close">×</button></div><p class="nt"></p><div class="cartbox"></div><ul class="ls"></ul><div class="ft"></div></div>';
    document.body.appendChild(bar);document.body.appendChild(dr);
    var last=null,shareMode=false;
    function open(){hideCoach();last=document.activeElement;dr.hidden=false;document.documentElement.style.overflow='hidden';render();dr.querySelector('.x').focus()}
    function close(){shareMode=false;dr.hidden=true;document.documentElement.style.overflow='';shared=null;if(last&&last.focus)try{last.focus()}catch(e){}}
    function render(){
      dr.querySelector('.ls').style.display='';if(shared||!LIST.length)shareMode=false;
      var items=shared||LIST,ls=dr.querySelector('.ls'),ft=dr.querySelector('.ft'),nt=dr.querySelector('.nt');
      var cb=dr.querySelector('.cartbox'),n0=items.length;
      dr.querySelector('h3').innerHTML=(shared?(sharedFor?'Gift ideas for '+esc(sharedFor):'A gift list for you'):'My gift list')+(n0?'<small>'+n0+(n0===1?' gift':' gifts')+'</small>':'');
      nt.textContent=shared?(sharedFor?'Someone who loves '+sharedFor+' picked these out and shared them with you. Tap '+GETIT+' to see today’s price on Amazon.':'Someone shared these ideas with you. Tap '+GETIT+' to see today’s price on Amazon.'):(items.length?'Buy them in one go, or text the list to a spouse, grandparent or friend. Saved on this device, no account needed.':'');
      if(!items.length){cb.innerHTML='';ls.innerHTML='<li class="em0"><span class="em1" aria-hidden="true">'+ic('heart')+'</span><b>Your gift list is empty</b><ol class="emst"><li><span>1</span><div><b>Add</b>Tap '+ic('plus')+' Add to list on any gift you like.</div></li><li><span>2</span><div><b>Collect</b>Your picks wait here, on this device. No account needed.</div></li><li><span>3</span><div><b>Buy or share</b>Add them all to your Amazon cart in one tap, or text the list to family.</div></li></ol><button type="button" class="s em2" data-a="start">Find gifts to save</button></li>';ft.innerHTML='';return}
      var todo=left(items),nb=items.length-todo.length;
      if(!shared&&nb)dr.querySelector('h3').innerHTML='My gift list<small>'+nb+' of '+n0+' bought</small>';
      var as=cartAsins(todo),dl=daysLeft(),rest=todo.length-as.length;
      cb.innerHTML=(as.length?'<div class="cart"><a class="cb" rel="sponsored nofollow noopener" target="_blank" data-cart="'+as.length+'" href="'+esc(cartUrl(as))+'">'+ic('cart')+' Add '+(nb?(as.length===1?'the 1 gift left':'the '+as.length+' gifts left'):(as.length===1?'this gift':'all '+as.length+' gifts'))+' to my Amazon cart</a><p>Checks out once on Amazon. Look for the “Arrives by” date on each item'+(dl>0&&dl<=45?' ('+dl+(dl===1?' day':' days')+' until Christmas)':'')+'.'+(rest>0?' '+rest+(rest===1?' idea has':' ideas have')+' no single listing, so use the link below.':'')+'</p><p class="lv-tot" hidden></p></div>':'')
        +(dl>0&&dl<=30?'<a class="prime" rel="sponsored nofollow noopener" target="_blank" data-prime="1" href="https://www.amazon.com/prime?tag='+TAG+'">'+ic('truck')+' <b>Short on time?</b> New Prime members get free fast shipping, so a late order can still make it. Try Prime free →</a>':'');
      if(!shared&&nb&&nb===n0)cb.innerHTML='<div class="alld">'+ic('check')+' <b>All '+n0+' bought.</b> Nice work. Shopping for someone else? Keep adding gifts.</div>';
      var ages={},na=0;items.forEach(function(x){var k=x.a||0;if(!ages[k]){ages[k]=1;na++}});
      var ord=items.slice();if(na>1)ord.sort(function(x,y){return (x.a||99)-(y.a||99)});
      var lastA=-1;
      ls.innerHTML=ord.map(function(x){var hd='';if(na>1&&(x.a||0)!==lastA){lastA=x.a||0;hd='<li class="gh">'+(x.a?'For the '+x.a+' year old':'Other gifts')+'</li>'}
        return hd+'<li'+(x.b?' class="bt1"':'')+'>'+(shared?'':'<button type="button" class="bk" role="checkbox" aria-checked="'+(x.b?'true':'false')+'" aria-label="'+(x.b?'Bought: ':'Mark as bought: ')+esc(x.t)+'" data-p="'+esc(x.p)+'">'+(x.b?ic('check'):'')+'</button>')+(la(x.p)?'<span class="lv-img lv-sm" data-la="'+la(x.p)+'"></span>':'')+'<span class="t">'+esc(x.t)+(x.b?'<small>Bought</small>':'')+(la(x.p)&&!x.b?'<span class="lv-pr" data-la="'+la(x.p)+'"></span>':'')+'</span><a rel="sponsored nofollow noopener" target="_blank" aria-label="Buy '+esc(x.t)+' on Amazon" href="'+esc(x.p)+'?src=list" data-p="'+esc(x.p)+'" data-t="'+esc(x.t)+'">Get it →</a>'+(shared?'':'<button type="button" class="rm" aria-label="Remove '+esc(x.t)+'" data-p="'+esc(x.p)+'">×</button>')+'</li>'}).join('')+(shared||!items.length?'':planRow())+(shared||!items.length?'':'<li class="tip">Tap the circle when you have bought a gift. It stays on your list, checked off.</li>');
      paintLive(ls);liveTotals();
      if(shared){ft.innerHTML='<button type="button" class="s" data-a="addall">Add all to my list</button><button type="button" class="s" data-a="close">Close</button>'}
      else if(shareMode){
        dr.querySelector('h3').innerHTML='Share this list';nt.textContent='Add a name and we will write a warm note for you. You can edit it before you send.';
        cb.innerHTML='<div class="shr"><label for="rgs-for">Who is this list for? <span>Optional</span></label><input id="rgs-for" type="text" maxlength="30" autocomplete="off" autocapitalize="words" enterkeyhint="done" placeholder="e.g. Emma, or Emma &amp; Jack" value="'+esc(FOR)+'"><div class="pvl">What they will get</div><div class="pv" aria-live="polite"></div></div>';ls.innerHTML='';ls.style.display='none';
        ft.innerHTML='<a class="s" data-a="sms" href="sms:?&body='+encodeURIComponent(shareText())+'">'+ic('heart',true)+' Text this list</a>'+(navigator.share?'<button type="button" class="s" data-a="share">Share</button>':'')+'<button type="button" class="s" data-a="copy">Copy link</button>'+'<button type="button" class="bk2" data-a="back">← Back to my list</button>';paintShare()}
      else{ft.innerHTML='<button type="button" class="s shb" data-a="sharemode">'+ic('heart',true)+' Share this list with family</button>'}
    }
    function paintShare(){var pv=dr.querySelector('.pv'),sm=dr.querySelector('[data-a=sms]');if(pv)pv.textContent=shareText().replace(/https?:\/\/\S+/,'rallytakesthetrain.com/…');if(sm)sm.setAttribute('href','sms:?&body='+encodeURIComponent(shareText()))}
    dr.addEventListener('input',function(e){if(e.target.id!=='rgs-for')return;var v=cleanName(e.target.value);if(v!==e.target.value)e.target.value=v;FOR=v;try{localStorage.setItem(FKEY,v)}catch(x){}paintShare()});
    dr.addEventListener('keydown',function(e){if(e.target.id==='rgs-for'&&e.key==='Enter'){e.preventDefault();e.target.blur()}});
    bar.addEventListener('click',open);
    toast.addEventListener('click',function(){toast.hidden=true;open()});
    (function(){var sh=dr.querySelector('.sh'),y0=null,dy=0;
      var onS=function(e){if(!e.target.closest('.gr,.hd')||e.target.closest('.x'))return;y0=e.touches[0].clientY;dy=0};
      var onM=function(e){if(y0===null)return;dy=Math.max(0,e.touches[0].clientY-y0);sh.style.transition='none';sh.style.transform='translateY('+dy+'px)'};
      var onE=function(){if(y0===null)return;sh.style.transition='';sh.style.transform='';if(dy>90)close();y0=null;dy=0};
      sh.addEventListener('touchstart',onS,{passive:true});sh.addEventListener('touchmove',onM,{passive:true});sh.addEventListener('touchend',onE);sh.addEventListener('touchcancel',onE)})();
    dr.addEventListener('click',function(e){
      if(e.target===dr){close();return}
      if(e.target.closest('.x')){close();return}
      var rm=e.target.closest('.rm');if(rm){toggle('',rm.getAttribute('data-p'));return}
      var bk=e.target.closest('.bk');if(bk){var bi=idx(bk.getAttribute('data-p'));if(bi>=0){if(LIST[bi].b)delete LIST[bi].b;else LIST[bi].b=1;ga('gift_list_bought',{on:LIST[bi].b?1:0,count:LIST.length});saveList();syncHearts();render()}return}
      var a=e.target.closest('[data-a]');
      if(a){var k=a.getAttribute('data-a');
        if(k==='close')close();
        else if(k==='plan'){ga('gift_plan_click',{has_plan:1,count:LIST.length});close();try{if(window.RallyPlan&&RallyPlan.open)RallyPlan.open();else location.href='/christmas-events-for-kids'}catch(x){}}
        else if(k==='sharemode'){shareMode=true;ga('gift_list_share_open',{count:LIST.length});render();var fi=document.getElementById('rgs-for');if(fi&&!fi.value&&innerWidth>700)fi.focus()}
        else if(k==='back'){shareMode=false;render()}
        else if(k==='start'){close();var tg=document.querySelector('.gg2-list')||document.querySelector('#rgs .wiz')||document.getElementById('rgs');if(tg)tg.scrollIntoView({block:'start',behavior:'auto'})}
        else if(k==='addall'){(shared||[]).forEach(function(x){if(idx(x.p)<0&&LIST.length<40)LIST.push(x)});saveList();ga('gift_list_add_shared',{count:LIST.length});shared=null;syncHearts();render()}
        else if(k==='sms'){ga('gift_list_share',{method:'sms',count:LIST.length,named:FOR?1:0})}
        else if(k==='share'){ga('gift_list_share',{method:'native',count:LIST.length,named:FOR?1:0});navigator.share({title:shareTitle(),text:shareText().replace(/\n*Tap here[\s\S]*?\n(https?:\/\/\S+)/,''),url:shareUrl()}).catch(function(){})}
        else if(k==='copy'){ga('gift_list_share',{method:'copy',count:LIST.length,named:FOR?1:0});var u=shareUrl();var done=function(){a.innerHTML=ic('check')+' Link copied'};
          if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(done,function(){window.prompt('Copy this link',u)});else window.prompt('Copy this link',u)}
        return}
      var ca=e.target.closest('[data-cart]');if(ca){ga('gift_cart_click',{count:LIST.length,asins:+ca.getAttribute('data-cart'),surface:shared?'shared_list':'my_list'});return}
      if(e.target.closest('[data-plan-link]')){ga('gift_plan_click',{has_plan:0,count:LIST.length});return}
      var pr=e.target.closest('[data-prime]');if(pr){ga('gift_fast_click',{item:'prime',surface:'list'});return}
      var l=e.target.closest('.ls a');if(l)ga('gift_click',{href:l.getAttribute('data-p'),surface:shared?'shared_list':'my_list'});
    });
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!dr.hidden)close()});
    window.addEventListener('resize',placeBar);window.addEventListener('scroll',placeBar,{passive:true});
    listUI={dr:dr,open:open,render:render};
    syncHearts();
    try{FOR=cleanName(localStorage.getItem(FKEY)||'')}catch(x){}
    var fm=location.search.match(/[?&]for=([^&#]+)/);if(fm){try{sharedFor=cleanName(decodeURIComponent(fm[1])).trim()}catch(x){}}
    var m=location.search.match(/[?&]list=([^&]+)/);
    if(m){var d=dec(decodeURIComponent(m[1]));if(d.length){shared=d;ga('gift_list_open_shared',{count:d.length});open()}}
    else if(location.hash==='#my-list'&&LIST.length)open();
    window.addEventListener('hashchange',function(){if(location.hash==='#my-list'&&dr.hidden)open()});
    setInterval(placeBar,1500);
  }

  /* ---------- search UI ---------- */
  function daysLeft(){
    var n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate()),x=new Date(n.getFullYear(),11,25);
    return Math.round((x-t)/864e5);
  }
  function stripHTML(){
    var d=daysLeft();if(d<0||d>45)return '';
    var msg=d>1?'<b>'+d+' days until Christmas.</b><span class="stx"> Amazon shows an “Arrives before Christmas” date on every product, so check it before you buy.</span>':(d===1?'<b>Christmas is tomorrow.</b> Kindle books and audiobooks arrive in minutes.':'<b>Merry Christmas!</b> Kindle books and audiobooks arrive in minutes.');
    return '<div class="ship"><div class="st">'+ic('clock')+' '+msg+'</div><button type="button" class="fastbtn" aria-expanded="false">'+ic('bolt')+' Need it fast?</button></div>'
      +'<div class="fast" hidden><h3>Gifts that do not wait for a truck</h3><p>These arrive in minutes, or you pick them up yourself.</p><div class="fgrid">'
      +'<a rel="sponsored nofollow noopener" target="_blank" href="https://www.amazon.com/prime?tag='+TAG+'" data-f="prime"><span class="fe">'+ic('truck')+'</span><span><b>Try Prime free</b><span class="fd">New members get free fast shipping on eligible gifts, so a late order can still make it. Cancel anytime. We earn a small bonus if you join.</span></span></a>'
      +'<a rel="sponsored nofollow noopener" target="_blank" href="https://www.amazon.com/hz/audible/mlp?tag='+TAG+'" data-f="audible"><span class="fe">'+ic('phones')+'</span><span><b>Audiobooks, free trial</b><span class="fd">Kids’ stories that start playing tonight, with nothing to wrap. Free for new members. We earn a small bonus if you join.</span></span></a>'
      +'<a rel="sponsored nofollow noopener" target="_blank" href="'+az('kids picture books kindle').replace('&tag=','&i=digital-text&tag=')+'" data-f="kindle"><span class="fe">'+ic('phone')+'</span><span><b>Kids Kindle books</b><span class="fd">Read tonight on a tablet or phone. No wrapping, no waiting.</span></span></a>'
      +'<a rel="sponsored nofollow noopener" target="_blank" href="https://www.amazon.com/dp/B0BLJG8VKL?tag='+TAG+'" data-f="rally"><span class="fe">'+ic('train')+'</span><span><b>Rally Takes the Train</b><span class="fd">Kelsey’s own picture book, Kindle edition, delivered right away.</span></span></a>'
      +'<a href="/christmas-train-rides" data-f="trains"><span class="fe">'+ic('ticket')+'</span><span><b>Give a Christmas train ride</b><span class="fd">An experience they open on Christmas morning. Find a ride near you.</span></span></a>'
      +'<a href="/christmas-events-for-kids" data-f="events"><span class="fe">'+ic('tree')+'</span><span><b>Christmas events for kids</b><span class="fd">Tickets and outings you can book today, in your state.</span></span></a>'
      +'</div><p class="ftip"><b>Tip:</b> Many big stores let you order online and pick up the same day. Check your local store’s app for pickup times.</p></div>';
  }

  var PHOTO='https://www.rallytakesthetrain.com/img/events/gift-hub-family-';
  function shareImg(){
    try{
      var u=PHOTO+'wide.jpg';
      [['property','og:image'],['property','og:image:width','1320'],['property','og:image:height','693'],['name','twitter:image']].forEach(function(m){
        var sel='meta['+m[0]+'="'+m[1]+'"',el=document.head.querySelector(sel+']');
        if(!el){el=document.createElement('meta');el.setAttribute(m[0],m[1]);document.head.appendChild(el);}
        el.setAttribute('content',m[2]||u);
      });
    }catch(e){}
  }
  function heroHTML(){
    shareImg();
    return '<div class="rg-hero rg-solo"><div class="rg-copy"><p class="rg-eye">Christmas gift guide, 2026</p>'
      +'<h2>Find the perfect gift in <em>3 taps</em></h2>'
      +'<p class="sub">Tell us the age, your budget and what they love. Kelsey’s own picks come first, then more ideas that fit.</p>'
      +'</div>'
      +'</div>';
  }
  function howHTML(){
    return '<ol class="how" aria-label="How the gift finder works">'
      +'<li><span class="hn" aria-hidden="true">1</span><span><b>Tell us who it’s for</b><span class="hd2">Pick an age, a budget and what they love, or just type it.</span></span></li>'
      +'<li><span class="hn" aria-hidden="true">2</span><span><b>Get Kelsey’s picks first</b><span class="hd2">Gifts she chose and wrote about come first, then more ideas from our guides that fit.</span></span></li>'
      +'<li><span class="hn" aria-hidden="true">3</span><span><b>Add, share or buy</b><span class="hd2">Tap Add to list on gifts you like to build a list. Text it to family, or add it all to your Amazon cart in one tap.</span></span></li></ol>'
      +'<details class="hiw"><summary>Good to know</summary><ul>'
      +'<li><b>Prices.</b> Amazon changes prices and delivery dates all day, so we send you to Amazon to see today’s price, stock and “Arrives by” date.</li>'
      +'<li><b>Kelsey’s pick</b> means she chose the gift and wrote about it. <b>More ideas</b> are other gifts from our guides that fit your answers.</li>'
      +'<li><b>Full guides.</b> After you choose an age, the guide links open that age’s complete guide, with tips and the questions parents ask.</li>'
      +'<li><b>Your list</b> is saved on this device. Share it with a link or a text, and the same list can go straight into an Amazon cart.</li>'
      +'<li>We are an Amazon Associate and earn from qualifying purchases, at no extra cost to you.</li></ul></details>';
  }

  function build(box,compact){
    var ageNow=AGE||'',bud='',interest='',step=AGE?2:1,reqId=0,last='';
    /* top: the guides' gift finder under the hero (Dec 14 2026), the hub's 3-tap wizard with the page's age set */
    var top=compact&&box.getAttribute('data-top')==='1';
    var heading=top?('Find the perfect '+(KIND[kindKey]?KIND[kindKey].replace(/s$/,''):'gift')+' for '+(AGE===8?'an ':'a ')+AGE+' year old'):compact?('Didn’t see the one? Search more '+(KIND[kindKey]?KIND[kindKey]+' for ':'gifts for ')+AGE+' year olds'):'Find the perfect gift in 3 taps';
    var sub=top?'Pick a budget and what they love. Kelsey’s picks come first, with today’s Amazon prices.':compact?'Kelsey’s other picks first, then more ideas that fit. Add what they love, or tap an idea.':'Tell us the age, your budget and what they love. Kelsey’s picks come first.';
    box.className=top?'compact top':compact?'compact':'hub';
    box.innerHTML='<div class="in">'+(compact?'<p class="tey">'+(top?'Rally’s Gift Matcher':'')+'</p><h2>'+heading+'</h2><p class="sub">'+sub+'</p>':heroHTML())+(compact&&!top?stripHTML():'')
      +(!compact||top?'<div class="wb0" hidden></div><div class="wiz" aria-live="polite"></div><div class="or">Or just type it</div>':'')
      +'<form class="row" role="search"><input type="text" maxlength="200" autocomplete="off" enterkeyhint="search" aria-label="Describe who you are shopping for" placeholder="'+(compact?'e.g. loves dinosaurs and Bluey':'e.g. 6 year old who loves dinosaurs')+'">'
      +'<button class="go" type="submit">Find gifts</button></form>'
      +(compact&&!top?'<div class="lab">Budget</div><div class="pills" data-k="bud"></div>':'')
      +(top?'<div class="chips" hidden></div>':'<div class="lab chiplab">'+(compact?'Ideas to try':'Need ideas? Try one')+'</div><div class="chips"></div>')
      +(compact?'':'<div class="guides" hidden></div>')
      +'<div class="beyond" hidden></div><div class="sum" role="status" aria-live="polite"></div><div class="res"></div>'
      +'<div class="more" hidden></div>'+(top?stripHTML():compact?'':'<div class="after">'+stripHTML()+howHTML()+'</div>')
      +'<p class="fine">As an Amazon Associate we earn from qualifying purchases. Prices on this page update every hour. Amazon shows the final price and delivery date before you buy.</p></div>';
    var $=function(sel){return box.querySelector(sel)},q=$('input'),sum=$('.sum'),res=$('.res'),more=$('.more'),wizEl=$('.wiz');
    try{var seen=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){seen.disconnect();ga('gift_finder_view',{surface:top?'age_guide_top':compact?'age_guide':'hub'})}})},{threshold:.5});seen.observe(box)}catch(e){}

    /* shipping strip */
    var hw=$('details.hiw');if(hw)hw.addEventListener('toggle',function(){if(hw.open)ga('gift_howto_open',{surface:'hub'})});
    var fb=$('.fastbtn');
    if(fb){var fp=$('.fast');fb.addEventListener('click',function(){var o=fp.hidden;fp.hidden=!o;fb.setAttribute('aria-expanded',o?'true':'false');if(o)ga('gift_fast_open',{surface:isAge?'age_guide':'hub'})});
      fp.addEventListener('click',function(e){var a=e.target.closest('a');if(a)ga('gift_fast_click',{item:a.getAttribute('data-f'),surface:isAge?'age_guide':'hub'})})}

    /* budget pills (age pages) */
    function pills(k,items,cb,initial){var el=$('[data-k='+k+']');if(!el)return;
      el.innerHTML=items.map(function(it){return '<button type="button" class="pill" aria-pressed="false" data-v="'+esc(it[0])+'">'+esc(it[1])+'</button>'}).join('');
      el.addEventListener('click',function(e){var b=e.target.closest('.pill');if(!b)return;var on=b.classList.contains('on');
        [].forEach.call(el.children,function(c){c.classList.remove('on');c.setAttribute('aria-pressed','false')});
        if(!on){b.classList.add('on');b.setAttribute('aria-pressed','true')}
        cb(on?'':b.getAttribute('data-v'));if(q.value.trim().length>1||ageNow||bud)run({})})}
    pills('bud',[['under $15','Under $15'],['under $30','Under $30'],['under $50','Under $50'],['under $100','Under $100']],function(v){bud=v});

    function renderChips(){
      var a=+ageNow,list=compact?CHIPS_AGE[kindKey]:(a&&CHIPS_BY_AGE[a]?CHIPS_BY_AGE[a]:CHIPS_HUB);
      var lab=$('.chiplab');if(lab)lab.textContent=compact?'Ideas to try':(a&&CHIPS_BY_AGE[a]?'Popular with '+a+' year olds':'Need ideas? Try one');
      $('.chips').innerHTML=list.map(function(t){return '<button type="button" class="chip">'+esc(t)+'</button>'}).join('');renderGuides&&renderGuides()}
    renderChips();

    /* one tool: every result can be bought here, and every age/kind leads to its full guide page */
    var GUIDES=[['gifts','All gifts'],['stocking-stuffers','Stocking stuffers'],['games','Family games'],['books','Books'],['stem-toys','STEM and learning'],['art-gifts','Arts and crafts'],['outdoor-toys','Outdoor and active'],['train-gifts','Train gifts']];
    function guideUrl(kind,a){a=Math.min(10,Math.max(1,+a));return '/gift-guides/best-christmas-'+kind+'-for-'+a+'-year-olds'}
    function kindFor(t){t=(t||'').toLowerCase();
      if(/stocking/.test(t))return 'stocking-stuffers';if(/train|railway/.test(t))return 'train-gifts';
      if(/\bbook|read|stor(y|ies)/.test(t))return 'books';if(/stem|science|coding|robot|lego|magnet|build|space|experiment/.test(t))return 'stem-toys';
      if(/\bart|craft|draw|paint|slime|sticker|bracelet|color|crayon/.test(t))return 'art-gifts';if(/outdoor|bike|scooter|sport|water|ball|rocket|chalk/.test(t))return 'outdoor-toys';
      if(/game|puzzle|card|board|dice|strategy/.test(t))return 'games';return ''}
    function renderGuides(){var g=$('.guides');if(!g)return;var a=Math.min(10,Math.max(1,+ageNow||0));
      if(!ageNow){g.hidden=true;g.innerHTML='';return}
      var on=kindFor(q.value),list=GUIDES.slice();if(on){list.sort(function(x,y){return (y[0]===on)-(x[0]===on)})}
      g.innerHTML='<div class="lab">Or read the full guide for '+a+' year olds</div><div class="gchips">'+list.map(function(k){
        return '<a href="'+guideUrl(k[0],a)+'" data-k="'+k[0]+'"'+(k[0]===on?' class="on"':'')+'>'+k[1]+'</a>'}).join('')+'</div>';g.hidden=false}
    box.addEventListener('click',function(e){var a=e.target.closest('.gchips a');if(a)ga('gift_guide_click',{kind:a.getAttribute('data-k'),age:ageNow||undefined,surface:isAge?'age_guide':'hub'})});

    /* hub: welcome back + instant picks */
    var RKEY='rgs_last_v1',wb0=$('.wb0'),st=null;
    function remember(t){if(isAge)return;try{localStorage.setItem(RKEY,JSON.stringify({q:t,a:ageNow||'',b:bud||'',ts:Date.now()}))}catch(e){}}
    function recall(){try{var o=JSON.parse(localStorage.getItem(RKEY)||'null');return o&&o.q&&Date.now()-o.ts<30*864e5?o:null}catch(e){return null}}
    function paintResume(){
      if(!wb0)return;var o=recall(),n=LIST.length;
      if((!o&&!n)||/[?&](q|list)=/.test(location.search)){wb0.hidden=true;return}
      var what=o?[o.a?'age '+o.a:'',o.b?budLabel(o.b).toLowerCase():'',o.q&&o.q!=='gifts'?'“'+o.q+'”':''].filter(Boolean).join(', '):'';
      wb0.innerHTML='<span class="w0i" aria-hidden="true">'+ic('spark')+'</span><div class="w0t"><b>Welcome back</b><span>'+(o&&what?'Last time you looked for gifts for '+esc(what)+'.':'')+(n?' You have '+n+(n===1?' gift':' gifts')+' saved.':'')+'</span></div><div class="w0a">'+(o&&what?'<button type="button" data-r="again">Show those gifts</button>':'')+(n?'<button type="button" class="alt" data-r="list">Open my list</button>':'')+'</div><button type="button" class="w0x" aria-label="Dismiss" data-r="x">×</button>';
      wb0.hidden=false;
    }
    if(wb0)wb0.addEventListener('click',function(e){var b=e.target.closest('[data-r]');if(!b)return;var k=b.getAttribute('data-r');
      if(k==='x'){wb0.hidden=true;try{localStorage.removeItem(RKEY)}catch(x){}}
      else if(k==='list'){ga('gift_list_cta',{where:'welcome_back'});if(listUI)listUI.open()}
      else{var o=recall();if(!o)return;ga('gift_resume',{age:o.a||undefined});ageNow=o.a||'';bud=o.b||'';q.value=o.q==='gifts'?'':o.q;wb0.hidden=true;renderChips();run({})}});
    function paintStarter(){
      if(isAge||st)return;var rows=document.querySelectorAll('.rh-board__row'),cards=[],tail=[];
      [].forEach.call(rows,function(r){var c=r.querySelector('.rh-board__gift a[href*="amazon."]');if(!c)return;var m=ASININ.exec(c.getAttribute('href')||'');if(!m)return;
        var ag=(r.querySelector('.rh-board__age')||{}).textContent||'',why=(r.querySelector('.rh-board__why')||{}).textContent||'',t=c.textContent.replace(/\s+/g,' ').trim(),n=parseInt(ag,10);
        (n?cards:tail).push('<li><span class="lv-img" data-la="'+m[1]+'" data-alt="'+esc(t)+'"></span><span class="sa">'+(n?'Age '+n:'All ages')+'</span><b>'+esc(t)+'</b><span class="lv-pr" data-la="'+m[1]+'"></span><span class="sw">'+esc(why.trim())+'</span><div class="sb"><button type="button" class="heart sv" data-heart data-lbl="1" data-age="'+(n||'')+'" data-p="/go/'+m[1]+'" data-t="'+esc(t)+'" aria-pressed="false"></button><a class="go2" rel="sponsored nofollow noopener" target="_blank" data-asin="'+m[1]+'" href="/go/'+m[1]+'?src=starter" aria-label="Buy '+esc(t)+' on Amazon">'+GETIT+' →</a></div></li>')});
      cards=cards.concat(tail);if(cards.length<4)return;
      st=document.createElement('div');st.className='stx';st.innerHTML='<div class="sth"><div><b>In a hurry? Kelsey’s #1 pick for every age</b><span>Swipe to your kid’s age. Tap Add to list to start a list.</span></div><div class="stn"><button type="button" aria-label="Scroll back" data-s="-1">←</button><button type="button" aria-label="Scroll forward" data-s="1">→</button></div></div><ul class="stl" tabindex="0" aria-label="Number one pick for each age">'+cards.join('')+'</ul>';
      sum.parentNode.insertBefore(st,sum);
      st.addEventListener('click',function(e){
        var a=e.target.closest('[data-s]');if(a){var l=st.querySelector('.stl');l.scrollBy({left:+a.getAttribute('data-s')*Math.max(240,l.clientWidth*.8),behavior:'smooth'});return}
        var h=e.target.closest('[data-heart]');if(h){toggle(h.getAttribute('data-t'),h.getAttribute('data-p'),'hub_starter',h.getAttribute('data-age'));return}
        var g=e.target.closest('a.go2');if(g)ga('gift_click',{asin:g.getAttribute('data-asin'),href:g.getAttribute('href'),surface:'hub_starter'})});
      syncHearts();paintLive(st);
    }
    function stSync(){if(st)st.hidden=!!res.children.length}

    /* three-tap wizard */
    var BUD=[['under $15','Under $15'],['under $30','Under $30'],['under $50','Under $50'],['under $100','Under $100'],['','Any budget']];
    function budLabel(v){for(var i=0;i<BUD.length;i++)if(BUD[i][0]===v)return BUD[i][1];return ''}
    function wiz(){
      if(!wizEl)return;
      var h='';
      if(step>3){h='<div class="wsum"><span>'+esc([ageNow?'Age '+ageNow:'',bud?budLabel(bud):'',interest].filter(Boolean).join(' · ')||'Your answers')+'</span><button type="button" class="lnk" data-w="again">Change answers</button></div>'}
      else{
        h='<div class="wp" aria-hidden="true"><i style="width:'+Math.round(step*100/3)+'%"></i></div><div class="wl"><span>Step '+step+' of 3</span>'+(step>1?'<button type="button" class="lnk" data-w="back">← Back</button>':'')+'</div>';
        if(step===1){h+='<h3 class="wq">How old are they?</h3><div class="wg ages">'+[1,2,3,4,5,6,7,8,9,10].map(function(n){return '<button type="button" class="wb'+(String(n)===String(ageNow)?' on':'')+'" data-w="age" data-v="'+n+'">'+n+(n===10?'+':'')+'</button>'}).join('')+'</div>'}
        else if(step===2){h+='<h3 class="wq">What is your budget?</h3><div class="wg bud">'+BUD.map(function(b){return '<button type="button" class="wb'+(b[0]===bud?' on':'')+'" data-w="bud" data-v="'+esc(b[0])+'">'+esc(b[1])+'</button>'}).join('')+'</div>'}
        else{var list=(isAge&&kindKey!=='gifts'&&CHIPS_AGE[kindKey])||CHIPS_BY_AGE[+ageNow]||CHIPS_HUB.slice(0,6);h+='<h3 class="wq">What are they into?</h3><div class="wg int">'+list.map(function(t){return '<button type="button" class="wb" data-w="int" data-v="'+esc(t)+'"><span class="we">'+ic(look(t)[1])+'</span><small>'+esc(t)+'</small></button>'}).join('')+'<button type="button" class="wb" data-w="int" data-v=""><span class="we">'+ic('gift')+'</span><small>Surprise me</small></button></div>'}
      }
      wizEl.innerHTML=h}
    if(!isAge){setTimeout(function(){paintResume();paintStarter()},0)}
    if(wizEl){
      wiz();
      var wStarted=false;
      wizEl.addEventListener('click',function(e){
        var b=e.target.closest('[data-w]');if(!b)return;var k=b.getAttribute('data-w'),v=b.getAttribute('data-v');
        if(!wStarted&&k!=='back'&&k!=='again'){wStarted=true;ga('gift_wizard_start',{first_step:k,surface:top?'age_guide_top':'hub'})}
        if(k==='age'){ageNow=v;step=2;ga('gift_wizard_step',{step:1,value:v});renderChips()}
        else if(k==='bud'){bud=v;step=3;ga('gift_wizard_step',{step:2,value:v||'any'})}
        else if(k==='int'){interest=v;q.value=v;step=4;ga('gift_wizard_done',{age:ageNow,budget:bud||'any',interest:v||'surprise',surface:top?'age_guide_top':'hub'});wiz();run({top:true,wizard:true});return}
        else if(k==='back'){step=Math.max(1,step-1)}
        else if(k==='again'){step=1}
        wiz();
        var r=wizEl.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.5){wizEl.scrollIntoView({block:'start',behavior:'auto'})}
      })}

    /* result pieces */
    function acc(r){return lookR(r)}
    function ageText(r){return r.ages?(/\d\D+\d/.test(r.ages)?'Ages '+esc(r.ages):'Age '+esc(r.ages)+'+'):''}
    function heart(r,lg){var p=pathOf(r.href);return '<button type="button" class="'+(lg?'save':'heart sv')+'" data-heart data-lbl="'+(lg?'long':'1')+'" data-p="'+esc(p)+'" data-t="'+esc(r.title)+'" aria-pressed="false">'+ic('plus')+'<span class="lb">'+(lg?'Add to my list':'Add to list')+'</span></button>'}
    function pr(r){return esc(String(r.price).replace(/^about\s+/i,''))}
    function buyLink(r,cls){return '<a class="'+cls+'" rel="sponsored nofollow noopener" target="_blank" aria-label="Buy '+esc(r.title)+' on Amazon" href="'+esc(r.href)+'" data-asin="'+esc(r.asin||'')+'">'+(cls==='buy'?GETIT:'Get it')+' →'+'</a>'}
    function row(r){
      var a=acc(r),ico=(r.thumb||r.image)?'<img loading="lazy" alt="" src="'+esc(r.thumb||r.image)+'" style="width:100%;height:100%;object-fit:contain;background:#fff">':ic(r.emo||a[1]);
      var cat=r.category?esc(String(r.category).replace(/-/g,' ')):'';
      var meta=[cat,ageText(r),r.livePrice?'<b class="lvr">'+esc(r.livePrice)+'</b>'+(r.savePct?' (save '+r.savePct+'%)':''):r.price?'about '+pr(r):''].filter(Boolean).join(' · ');
      return '<li style="--t:'+a[3]+';--c:'+a[2]+'"><span class="ico" aria-hidden="true">'+ico+'</span><span class="txt"><b>'+esc(r.title)+'</b>'+(meta?'<span>'+meta+'</span>':'')+'</span>'+heart(r)+buyLink(r,'go2')+'</li>'}
    function card(r){
      var a=acc(r),pic=ic(a[1]);
      var cat=r.category?String(r.category).replace(/-/g,' '):'';
      var photo=r.image?'<a class="ph" rel="sponsored nofollow noopener" target="_blank" tabindex="-1" aria-hidden="true" href="'+esc(r.href)+'" data-asin="'+esc(r.asin||'')+'"><img loading="lazy" decoding="async" alt="" src="'+esc(r.image)+'"></a>':'';
      var live=(r.livePrice||r.inStock===false)?'<div class="lvb">'+priceHtml(r)+'</div>':'';
      var facts=[];if(r.price&&!r.livePrice)facts.push('<span class="fact pr" title="Approximate. Amazon shows today’s price.">about '+pr(r)+'</span>');if(ageText(r))facts.push('<span class="fact">'+ageText(r)+'</span>');if(r.brand)facts.push('<span class="fact">'+esc(r.brand)+'</span>');
      return '<article class="card'+(photo?' hasph':'')+'" style="--c:'+a[2]+';--t:'+a[3]+'">'+photo+'<div class="ct">'+(photo?'':'<span class="em" aria-hidden="true">'+pic+'</span>')+'<div class="cl">'+(cat?'<span class="cat">'+esc(cat)+'</span>':'')+'<span class="badge'+(r.picked?'':' alt')+'">'+(r.picked?'Kelsey’s pick':'Good fit')+'</span></div></div>'
      +'<h3>'+esc(r.title)+'</h3>'+live+(facts.length?'<div class="facts">'+facts.join('')+'</div>':'')
      +(r.bestFor?'<p class="best">'+(/^best for/i.test(r.bestFor)?'':'<b>Best for:</b> ')+esc(r.bestFor)+'</p>':'')
      +(r.kelsey?'<blockquote><span class="kav" aria-hidden="true">K</span>'+esc(r.kelsey)+'</blockquote>':'')
      +(r.worthKnowing?'<div class="know"><strong>Worth knowing:</strong> '+esc(r.worthKnowing)+'</div>':'')
      +'<div class="acts">'+buyLink(r,'buy')+heart(r,true)+'</div></article>'}
    function guideLink(a){a=Math.min(10,Math.max(1,+a));return '/gift-guides/best-christmas-gifts-for-'+a+'-year-olds'}
    function tags(j){var t=[];var u=j.understood||{};var a=u.age||ageNow;
      if(a)t.push('Age '+a);(u.interests||[]).forEach(function(i){t.push(i)});if(u.maxTier||bud)t.push(bud?budLabel(bud):'budget set');return t}
    function own(){var s={};[].forEach.call(document.querySelectorAll('.gg2-item h3, .gg2-item .gg2-t, .gg2-q__l'),function(n){s[norm(n.textContent)]=1});return s}

    function run(o){
      o=o||{};
      var t=q.value.trim();if(!t&&(ageNow||bud))t='gifts';
      if(t.length<2){sum.innerHTML='<strong>Tell us a little about who you are shopping for.</strong>';return}
      var full=t+(bud&&!/\$|under/i.test(t)?' '+bud:'');var id=++reqId;last=full;renderGuides();
      sum.innerHTML='<strong>Looking through Kelsey’s list...</strong>';
      res.innerHTML='<div class="grid"><div class="sk"></div><div class="sk"></div><div class="sk"></div></div>';more.hidden=true;
      fetch('/api/gifts/search?q='+encodeURIComponent(full)+(ageNow?'&age='+ageNow:'')).then(function(r){return r.json()}).then(function(j){
        if(id!==reqId)return;
        if(j.error){sum.innerHTML='<strong>'+esc(j.error)+'</strong>';res.innerHTML='';return}
        var seen=isAge?own():{};var items=(j.results||[]).filter(function(r){return !seen[norm(r.title)]});
        items.forEach(function(r){if(r&&r.asin&&!LIVE[r.asin]&&(r.livePrice||r.inStock===false))LIVE[r.asin]=r});
        ga('gift_search',{search_term:full,results:items.length,age:ageNow||undefined,surface:isAge?'age_guide':'hub',via:o.wizard?'wizard':'typed'});
        var a=(j.understood&&j.understood.age)||ageNow;
        if(!isAge&&j.understood&&j.understood.age&&String(j.understood.age)!==String(ageNow)){ageNow=String(Math.min(10,j.understood.age));renderChips()}
        if(!isAge){if(step<=3||!o.wizard){step=4}wiz()}
        saveAge=ageNow||'';remember(t);if(wb0)wb0.hidden=true;
        if(!isAge&&history.replaceState){try{history.replaceState(null,'',location.pathname+'?q='+encodeURIComponent(t)+(ageNow?'&age='+ageNow:''))}catch(e){}}
        if(!items.length){
          sum.innerHTML='<strong>No exact match yet</strong>';
          res.innerHTML='<div class="empty">Kelsey adds picks every week. Try a broader idea like “trains” or “art”, tap one of the ideas above'+(a?', or <a href="'+guideLink(a)+'">see every gift for '+esc(a)+' year olds</a>':'')+'.</div>';
          more.hidden=true;return}
        var kel=items.filter(function(r){return r.picked}),oth=items.filter(function(r){return !r.picked});
        sum.innerHTML='<strong>'+(o.top?'Our top picks':items.length+' gift idea'+(items.length===1?'':'s'))+'</strong>'+tags(j).map(function(x){return '<span class="tag">'+esc(x)+'</span>'}).join('')+'<button type="button" class="clr">Start over</button>';
        if(o.top){
          var ordered=kel.concat(oth),first=ordered.slice(0,3),rest=ordered.slice(3);
          res.innerHTML='<div class="grid">'+first.map(card).join('')+'</div>'+(rest.length?'<button type="button" class="showmore">Show '+rest.length+' more idea'+(rest.length===1?'':'s')+'</button><div class="restwrap" hidden><div class="h4">More ideas</div><ul class="list">'+rest.map(function(r){return r.picked?row(r):row(r)}).join('')+'</ul></div>':'');
        }else{
          res.innerHTML=(kel.length?'<div class="h4">Kelsey’s picks</div><div class="grid">'+kel.map(card).join('')+'</div>':'')
            +(oth.length?'<div class="h4">'+(kel.length?'More ideas':'Ideas to explore')+'</div><ul class="list">'+oth.map(row).join('')+'</ul>':'');
        }
        if(!res.querySelector('[data-lc]'))res.insertAdjacentHTML('afterbegin',coachHtml());
        if(!isAge){
          res.insertAdjacentHTML('afterbegin','<div class="rf"><span>Budget</span>'+BUD.map(function(b){return '<button type="button" class="pill'+(b[0]===bud?' on':'')+'" aria-pressed="'+(b[0]===bud?'true':'false')+'" data-rf="'+esc(b[0])+'">'+esc(b[1])+'</button>'}).join('')+'</div>');
          res.insertAdjacentHTML('beforeend','<div class="nx"><div><b>Shopping for another child?</b><span>Your saved gifts stay on your list, grouped by age.</span></div><div class="nxa">'+[1,2,3,4,5,6,7,8,9,10].map(function(n){return '<button type="button" data-nx="'+n+'"'+(String(n)===String(ageNow)?' class="on"':'')+' aria-label="Gifts for age '+n+'">'+n+'</button>'}).join('')+'</div></div>');
        }
        stSync();
        syncHearts();
        if(!res.querySelector('.rdisc'))res.insertAdjacentHTML('afterbegin','<p class="rdisc">Links go to Amazon. We earn a small commission on qualifying purchases at no extra cost to you. Prices and availability are shown as of the time listed and can change. The price on Amazon when you buy is the one that applies.</p>');
        if(!isAge&&a){more.hidden=false;more.innerHTML='Want the whole list? <a href="'+guideLink(a)+'">See all the best gifts for '+esc(a)+' year olds →</a>'}
        else if(!isAge){more.hidden=false;more.innerHTML='Want the whole list? <a href="#ages">Browse every age ↓</a>'}
        var rect=sum.getBoundingClientRect();
        if(rect.top>innerHeight*.7||rect.top<0){var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;sum.scrollIntoView({behavior:rm?'auto':'smooth',block:'start'})}
      }).catch(function(){if(id!==reqId)return;res.innerHTML='';sum.innerHTML='<strong>Search is taking a break. Please try again in a moment.</strong>'})}
    box.querySelector('form').addEventListener('submit',function(e){e.preventDefault();run({})});
    $('.chips').addEventListener('click',function(e){var c=e.target.closest('.chip');if(c){q.value=c.textContent;ga('gift_chip',{chip:q.value,surface:isAge?'age_guide':'hub'});run({})}});
    sum.addEventListener('click',function(e){if(e.target.classList.contains('clr')){q.value='';bud='';interest='';ageNow=AGE||'';step=AGE?2:1;reqId++;renderChips();res.innerHTML='';more.hidden=true;sum.innerHTML='';stSync();
      [].forEach.call(box.querySelectorAll('.pill'),function(p){p.classList.remove('on');p.setAttribute('aria-pressed','false')});
      wiz();if(!isAge&&history.replaceState)try{history.replaceState(null,'',location.pathname)}catch(x){};if(wizEl)wizEl.scrollIntoView({block:'center'});else q.focus()}});
    res.addEventListener('click',function(e){
      var rf=e.target.closest('[data-rf]');if(rf){bud=rf.getAttribute('data-rf');ga('gift_refine',{budget:bud||'any'});run({});return}
      var nx=e.target.closest('[data-nx]');if(nx){ageNow=nx.getAttribute('data-nx');interest='';q.value='';ga('gift_next_child',{age:ageNow});renderChips();run({top:true});return}
      var sm=e.target.closest('.showmore');if(sm){var w=res.querySelector('.restwrap');w.hidden=false;sm.hidden=true;ga('gift_show_more',{surface:isAge?'age_guide':'hub'});return}
      var h=e.target.closest('[data-heart]');if(h){toggle(h.getAttribute('data-t'),h.getAttribute('data-p'));return}
      var a=e.target.closest('a.buy,a.go2,a.ph');if(a)ga('gift_click',{asin:a.getAttribute('data-asin')||undefined,href:a.getAttribute('href'),search_term:last,surface:isAge?'age_guide':'hub',link:a.classList.contains('ph')?'photo':'button'})});

    /* more ways to give: Christmas Eve box + Christmas books (hidden until Kelsey's picks are live) */
    var SLOTEMO={pajamas:'shirt',book:'book',treats:'cocoa',activity:'puzzle',movie:'film',magic:'spark',gift:'gift'};
    var bey=$('.beyond'),bpanel=null,bopen='';
    function boxRow(it,emo){return row({title:it.title,href:it.href,ages:it.ages,category:'',emo:emo})}
    function paintBeyond(d){
      if(!bey||!d||(!(d.slots||[]).length&&!d.books))return;
      var t='';
      if((d.slots||[]).length>=3)t+='<button type="button" class="bt" data-b="box" aria-expanded="false"><span class="be" aria-hidden="true">'+ic('box')+'</span><span><b>Build a Christmas Eve box</b><small>Pajamas, a story, cocoa and more</small></span></button>';
      if(d.books>=3)t+='<button type="button" class="bt" data-b="books" aria-expanded="false"><span class="be" aria-hidden="true">'+ic('books')+'</span><span><b>Christmas books</b><small>Picture books and chapter books by age</small></span></button>';
      if(!t)return;
      bey.innerHTML='<div class="lab">More ways to give</div><div class="bgrid">'+t+'</div><div class="bpanel" hidden aria-live="polite"></div>';
      bey.hidden=false;bpanel=bey.querySelector('.bpanel');
      bey.addEventListener('click',function(e){
        var h=e.target.closest('[data-heart]');if(h){toggle(h.getAttribute('data-t'),h.getAttribute('data-p'));return}
        var l=e.target.closest('a.go2');if(l){ga('gift_click',{href:l.getAttribute('href'),surface:'beyond_'+bopen,item:bopen});return}
        var ad=e.target.closest('[data-bf=addbox]');if(ad){var n=0;(bpanel._first||[]).forEach(function(it){var p=pathOf(it.href);if(idx(p)<0&&LIST.length<40){LIST.push({t:it.title,p:p});n++}});saveList();syncHearts();ga('gift_box_add_all',{count:n});ad.innerHTML=ic('check')+' Added to my list';return}
        var b=e.target.closest('.bt');if(!b)return;var k=b.getAttribute('data-b');
        if(bopen===k){bpanel.hidden=true;bopen='';[].forEach.call(bey.querySelectorAll('.bt'),function(x){x.setAttribute('aria-expanded','false')});return}
        bopen=k;[].forEach.call(bey.querySelectorAll('.bt'),function(x){x.setAttribute('aria-expanded',x===b?'true':'false')});
        ga('gift_beyond_open',{kind:k,age:ageNow||undefined,surface:isAge?'age_guide':'hub'});
        bpanel.hidden=false;bpanel.innerHTML='<div class="sk"></div>';
        fetch('/api/gifts/box'+(ageNow?'?age='+ageNow:'')).then(function(r){return r.json()}).then(function(j){
          if(bopen!==k)return;var who=ageNow?' for a '+esc(ageNow)+' year old':'';
          if(k==='books'){
            bpanel.innerHTML='<h3>Christmas books'+who+'</h3><p class="bsub">Kelsey’s picks. Tap Add to list to add one to your list, or check today’s price on Amazon.</p><ul class="list">'+(j.bookList||[]).map(function(it){return boxRow(it,'book')}).join('')+'</ul>';
          }else{
            var first=[];
            bpanel.innerHTML='<h3>Build a Christmas Eve box'+who+'</h3><p class="bsub">A Christmas Eve box is a small box opened the night before. Pick one thing from each part, or skip any you do not need.</p>'
              +(j.slots||[]).map(function(s){if(s.items[0])first.push(s.items[0]);return '<div class="bslot"><h4><span class="be" aria-hidden="true">'+ic(SLOTEMO[s.key]||'gift')+'</span>'+esc(s.label)+'</h4><p>'+esc(s.blurb)+'</p><ul class="list">'+s.items.map(function(it){return boxRow(it,SLOTEMO[s.key])}).join('')+'</ul></div>'}).join('')
              +'<div class="bfoot"><button type="button" class="p" data-bf="addbox">Add a starter box to my list</button></div>';
            bpanel._first=first;
          }
          syncHearts();
          var r=bpanel.getBoundingClientRect();if(r.top>innerHeight*.75||r.top<0){bpanel.scrollIntoView({behavior:'auto',block:'start'})}
        }).catch(function(){bpanel.innerHTML='<p class="bsub">That list is taking a break. Please try again in a moment.</p>'});
      });
    }
    fetch('/api/gifts/box').then(function(r){return r.ok?r.json():null}).then(paintBeyond).catch(function(){});
    return {q:q,run:run,setAge:function(v){ageNow=v;if(step===1)step=2;wiz();renderChips()}};
  }


  /* ---------- age guides: uniform gift cards + gift-list calls to action ---------- */
  var ASININ=/\/(?:dp|gp\/product|d)\/([A-Z0-9]{10})(?=[\/?#]|$)/;
  function cardsCss(){
    if(document.getElementById('rgc-css'))return;
    var c='.gg2-list.rgc',B=c+' .gg2-item:not(.gg2-item--rally)';
    var r=[
      c+'{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:16px;margin:16px 0 0;padding:0;align-items:stretch}',
      c+'>li{margin:0}',
      c+'>li:not(.gg2-item),'+c+'>li.gg2-item--rally{grid-column:1/-1}',
      c+'>li.gg2-item:not(.gg2-item--rally){display:flex;flex-direction:column;position:relative;min-width:0;padding:18px 18px 16px;border:1px solid var(--line,#ece1cf);border-radius:18px;background:var(--paper,#fffdf8)}',
      B+' .gg2-num{position:absolute;top:12px;right:16px;font-size:30px;line-height:1;opacity:.85}',
      B+' .gg2-item__b{display:flex;flex-direction:column;flex:1;min-width:0}',
      c+' .gg2-meta{order:1;margin:2px 44px 6px 0!important}',
      c+' .gg2-item h3{order:2;font-size:20px!important;line-height:1.2!important;margin:0 0 8px!important;min-height:2.4em;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}',
      c+' .gg2-fit{order:3;font-size:14.5px!important;line-height:1.45!important;margin:0 0 12px!important;min-height:2.9em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
      c+' .gg2-fit b{display:inline-block;background:var(--cream,#fbf5ea);border-radius:999px;padding:1px 10px;margin-right:2px}',
      c+' .gg2-take{order:4;margin:0 0 6px;padding:12px;grid-template-columns:36px minmax(0,1fr);gap:10px}',
      c+' .gg2-take img{width:36px;height:36px}',
      c+' .gg2-take blockquote p{font-size:15px!important;line-height:1.5!important;margin:0 0 4px!important;min-height:6em;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}',
      c+' .rgc-open .gg2-take blockquote p{display:block;-webkit-line-clamp:unset;min-height:0}',
      c+' .gg2-desc.rgc-pv{order:4;font-size:14.5px!important;line-height:1.55!important;margin:0 0 6px!important;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}',
      c+' .rgc-tg{order:5;align-self:flex-start;display:inline-flex;align-items:center;gap:6px;min-height:44px;margin:0 0 4px;padding:0;background:none;border:0;color:var(--red,#b8443a);font:800 14px/1.2 Nunito,system-ui,sans-serif;cursor:pointer}',
      c+' .rgc-tg::after{content:"\\25BE"}',
      c+' .rgc-open .rgc-tg::after{content:"\\25B4"}',
      c+' .rgc-more{order:6;display:none}',
      c+' .rgc-open .rgc-more{display:block}',
      c+' .rgc-more .gg2-desc{margin:4px 0 8px!important;font-size:14.5px!important;line-height:1.55!important}',
      c+' .rgc-more .gg2-why{margin:0 0 10px!important;font-size:14.5px!important;line-height:1.55!important}',
      c+' .rgc-more .gg2-note{margin:4px 0 12px!important;padding:10px 12px;font-size:14px!important}',
      c+' .gg2-btns{order:8;margin-top:auto;padding-top:6px;display:flex;flex-wrap:wrap;gap:8px}'
      +c+' .gg2-item__b>p:not([class]){order:4}'
      +'@media (max-width:600px){'+c+' li:not(.rgc-open):has(.rgc-tg) .gg2-item__b>p:not([class]){display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}}'
      +'',
      c+' .gg2-btns .gg2-btn{flex:1 1 auto;width:auto;min-width:0;min-height:48px;padding:11px 14px;white-space:nowrap}',
      c+' .gg2-small{order:9;margin:10px 0 0!important;font-size:13.5px!important}',
      '.rgc-save{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:48px;padding:11px 14px;border-radius:999px;border:2px solid var(--ink,#2b2622);background:transparent;color:var(--ink,#2b2622);font:800 15px/1.2 Nunito,system-ui,sans-serif;cursor:pointer}',
      '.rgc-save svg{width:18px;height:18px;flex:none}',
      '.rgc-save[aria-pressed=true]{background:var(--red,#b8443a);border-color:var(--red,#b8443a);color:#fff}',
      '.rgc-top{margin:18px 0 0;padding:16px 18px;border-radius:18px;background:var(--cream,#fbf5ea);border:1.5px dashed #f0b2a7;display:flex;flex-wrap:wrap;gap:12px 18px;align-items:center;justify-content:space-between}',
      '.rgc-top .tx{flex:1 1 280px;min-width:0}',
      '.rgc-top .tx b{display:block;font:600 20px/1.2 Fraunces,Georgia,serif;color:var(--ink,#2b2622);margin:0 0 4px}',
      '.rgc-top .tx span{display:block;font:400 15px/1.5 Nunito,system-ui,sans-serif;color:var(--body,#4f4741)}',
      '.rgc-top .ac,.rgc-bot .ac{display:flex;flex-wrap:wrap;gap:8px}',
      '.rgc-pri,.rgc-sec,.rgc-cart{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:11px 20px;border-radius:999px;font:800 15px/1.2 Nunito,system-ui,sans-serif;cursor:pointer;text-decoration:none!important;box-sizing:border-box}',
      '.rgc-pri,.rgc-cart{background:var(--coral,#ee7b6c);border:2px solid var(--coral,#ee7b6c);color:var(--ink,#2b2622)!important}',
      '.rgc-pri:disabled{opacity:.7;cursor:default}',
      '.rgc-sec{background:transparent;border:2px solid var(--ink,#2b2622);color:var(--ink,#2b2622)!important}',
      '.rgc-pri svg,.rgc-sec svg,.rgc-cart svg{width:18px;height:18px;flex:none}',
      '.rgc-bot{margin:18px 0 0;padding:20px;border-radius:20px;background:var(--ink,#2b2622);color:#fbf5ea;display:flex;flex-wrap:wrap;gap:12px 18px;align-items:center;justify-content:space-between}',
      '.rgc-bot .tx{flex:1 1 280px;min-width:0}',
      '.rgc-bot .tx b{display:block;font:600 21px/1.2 Fraunces,Georgia,serif;color:#fbf5ea;margin:0 0 4px}',
      '.rgc-bot .tx span{display:block;font:400 15px/1.5 Nunito,system-ui,sans-serif;color:#e3d8c9}',
      '.rgc-bot .rgc-sec{border-color:#fbf5ea;color:#fbf5ea!important}',
      '.rgc-side{margin:0 0 22px;padding:16px 18px;border:1.5px solid var(--line,#ece1cf);border-radius:16px;background:var(--cream,#fbf5ea)}',
      '.rgc-side b{display:block;font:600 17px/1.25 Fraunces,Georgia,serif;color:var(--ink,#2b2622);margin:0 0 4px}',
      '.rgc-side span{display:block;font:400 14px/1.5 Nunito,system-ui,sans-serif;color:var(--body,#4f4741);margin:0 0 10px}',
      '.rgc-side .rgc-sec{width:100%;min-height:44px;padding:9px 14px}',
      '@media (max-width:640px){'+c+'{grid-template-columns:minmax(0,1fr);gap:12px}',
      c+'>li.gg2-item:not(.gg2-item--rally){padding:16px 16px 14px}',
      '.rgc-top .ac,.rgc-bot .ac{width:100%}.rgc-top .ac>*,.rgc-bot .ac>*{flex:1 1 100%}',
      c+' .gg2-btns .gg2-btn{white-space:nowrap}}'
    ];
    var s=document.createElement('style');s.id='rgc-css';s.textContent=r.join('\n');document.head.appendChild(s);
  }
  function cardItems(){
    var o=[];[].forEach.call(document.querySelectorAll('.gg2-list > li.gg2-item'),function(li){var b=li.querySelector('.rgc-save');if(b)o.push({t:b.getAttribute('data-t'),p:b.getAttribute('data-p')})});
    return o;
  }
  function syncCards(){
    var all=cardItems();if(!all.length)return;
    var n=LIST.length,saved=all.filter(function(x){return idx(x.p)>=0}).length;
    var top=document.getElementById('rgc-top');
    if(top){
      var sa=top.querySelector('.rgc-all'),op=top.querySelector('.rgc-open');
      if(saved>=all.length){sa.innerHTML=ic('check')+' All '+all.length+' saved';sa.disabled=true}
      else{sa.innerHTML=ic('plus')+' Add all '+all.length+' picks';sa.disabled=false}
      op.hidden=!n;op.innerHTML=ic('cart')+' My list ('+n+')';
    }
    var bot=document.getElementById('rgc-bot');
    if(bot){
      var as=cartAsins(left(LIST)),t=bot.querySelector('.tx'),ac=bot.querySelector('.ac');
      if(n){
        t.innerHTML='<b>You saved '+n+(n===1?' gift':' gifts')+'</b><span>Add them to your Amazon cart in one tap, or text the list to a spouse, grandparent or friend.</span>';
        ac.innerHTML=(as.length?'<a class="rgc-cart" rel="sponsored nofollow noopener" target="_blank" data-cart="'+as.length+'" href="'+esc(cartUrl(as))+'">'+ic('cart')+' Add '+(as.length===1?'this gift':'all '+as.length+' gifts')+' to my Amazon cart</a>':'')+'<button type="button" class="rgc-sec" data-rgc="open">View or share my list</button>';
      }else{
        t.innerHTML='<b>Not sure yet? Start a gift list</b><span>Tap Add to list on any gift above. Your list stays on this device, and you can add it all to your Amazon cart or text it to family.</span>';
        ac.innerHTML='<button type="button" class="rgc-pri" data-rgc="all">'+ic('plus')+' Add all '+all.length+' picks</button>';
      }
    }
    var sd=document.getElementById('rgc-side');
    if(sd){sd.querySelector('span').textContent=n?n+(n===1?' gift saved':' gifts saved')+'. Add them all to Amazon in one tap.':'Tap Add to list on any gift to build a list you can text to family or add to your Amazon cart.';sd.querySelector('button').innerHTML=n?ic('cart')+' View my list ('+n+')':ic('heart')+' See how it works'}
  }
  function enhanceCards(){
    /* Every card list on the page (Dec 14 2026: the decoration hubs have one list per section, not one per page). */
    var lists=[].slice.call(document.querySelectorAll('.gg2-list')),list=lists[0];if(!list||list.getAttribute('data-rgc'))return;
    lists.forEach(function(l){l.setAttribute('data-rgc','1');l.classList.add('rgc')});cardsCss();
    var k=0;
    lists.forEach(function(l){[].forEach.call(l.children,function(li){
      if(!/(^|\s)gg2-item(\s|$)/.test(li.className))return;
      var b=li.querySelector('.gg2-item__b'),btns=b&&b.querySelector('.gg2-btns'),a=btns&&btns.querySelector('a[href*="amazon."]'),h=b&&b.querySelector('h3');
      if(!b||!btns||!a||!h)return;
      var m=ASININ.exec(a.getAttribute('href')||''),title=h.textContent.replace(/\s+/g,' ').trim();
      if(/see it on amazon|check price/i.test(a.textContent)&&!/gg2-item--rally/.test(li.className)){a.textContent=GETIT+' →';a.setAttribute('aria-label','Buy '+title+' on Amazon')}
      h.setAttribute('title',title);
      /* A card that links to an Amazon search (no single listing) can still go on the list, through /go/find/. */
      var fp='';if(!m){try{var su=new URL(a.getAttribute('href'),location.href);var kq=/amazon\./.test(su.hostname)&&su.pathname==='/s'?su.searchParams.get('k'):'';if(kq)fp='/go/find/'+encodeURIComponent(kq.trim().replace(/\s+/g,'-'))}catch(e){}}
      if(!m&&fp&&!/gg2-item--rally/.test(li.className)){
        var sf=document.createElement('button');sf.type='button';sf.className='rgc-save';sf.setAttribute('data-heart','');sf.setAttribute('data-lbl','1');sf.setAttribute('data-p',fp);sf.setAttribute('data-t',title);sf.setAttribute('aria-pressed','false');
        sf.innerHTML=ic('plus')+'<span class="lb">Add to list</span>';btns.appendChild(sf);
      }
      if(m){
        var sv=document.createElement('button');sv.type='button';sv.className='rgc-save';sv.setAttribute('data-heart','');sv.setAttribute('data-lbl','1');sv.setAttribute('data-p','/go/'+m[1]);sv.setAttribute('data-t',title);sv.setAttribute('aria-pressed','false');
        btns.appendChild(sv);
        if(!/gg2-item--rally/.test(li.className)){
          var ph=document.createElement('span');ph.className='lv-img rgc-ph';ph.setAttribute('data-la',m[1]);ph.setAttribute('data-alt',title);b.insertBefore(ph,b.firstChild);
          var lp=document.createElement('span');lp.className='lv-pr';lp.setAttribute('data-la',m[1]);
          var fit=b.querySelector('.gg2-fit');if(fit&&fit.nextSibling)b.insertBefore(lp,fit.nextSibling);else b.insertBefore(lp,h.nextSibling);
        }
      }
      if(/gg2-item--rally/.test(li.className))return;
      var take=b.querySelector('.gg2-take'),desc=b.querySelector('.gg2-desc'),why=b.querySelector('.gg2-why'),note=b.querySelector('.gg2-note');
      var more=document.createElement('div');more.className='rgc-more';more.id='rgc-more-'+(++k);
      var inner=take?[desc,why,note]:[why,note];
      inner.forEach(function(n){if(n)more.appendChild(n)});
      if(!take&&desc)desc.classList.add('rgc-pv');
      if(more.children.length){
        var tg=document.createElement('button');tg.type='button';tg.className='rgc-tg';tg.setAttribute('aria-expanded','false');tg.setAttribute('aria-controls',more.id);tg.textContent=why?'Why kids love it':'Read more';tg.setAttribute('data-rgc','tg');tg.setAttribute('data-lbl0',tg.textContent);
        btns.parentNode.insertBefore(tg,btns);btns.parentNode.insertBefore(more,btns);
      }
    })});
    /* Quick picks box: today's price and a small photo for every pick that jumps to a gift card. */
    [].forEach.call(document.querySelectorAll('.gg2-quick a[href^="#"]'),function(q){
      if(q.querySelector('[data-la]'))return;
      var card=document.getElementById(q.getAttribute('href').slice(1));if(!card||/gg2-item--rally/.test(card.className))return;
      var slot=card.querySelector('.lv-img[data-la]');if(!slot)return;var asin=slot.getAttribute('data-la');
      var im=document.createElement('span');im.className='lv-img lv-sm lv-q';im.setAttribute('data-la',asin);q.insertBefore(im,q.firstChild);
      var p=q.querySelector('.gg2-q__p');if(p){p.classList.add('lv-qp');p.setAttribute('data-la',asin)}
    });
    lists.forEach(paintLive);paintLive(document.querySelector('.gg2-quick')||document.createElement('div'));
    var all=cardItems();if(!all.length)return;
    var top=document.createElement('div');top.id='rgc-top';top.className='rgc-top';
    top.innerHTML='<div class="tx"><b>Make a gift list in one tap</b><span>Tap Add to list on the gifts you like. Then add them all to your Amazon cart at once, or text the list to family.</span></div><div class="ac"><button type="button" class="rgc-pri rgc-all" data-rgc="all"></button><button type="button" class="rgc-sec rgc-open" data-rgc="open" hidden></button></div>';
    var at=lists.length>1?(document.getElementById('gg-list')||list.previousElementSibling&&list.previousElementSibling.previousElementSibling||list):list;at.parentNode.insertBefore(top,lists.length>1&&at.id==='gg-list'?at.nextSibling:at);
    var bot=document.createElement('div');bot.id='rgc-bot';bot.className='rgc-bot';bot.innerHTML='<div class="tx"></div><div class="ac"></div>';
    var last=lists[lists.length-1];last.parentNode.insertBefore(bot,last.nextSibling);
    var toc=document.querySelector('.gg2-side__in .gg2-toc');
    if(toc){var sd=document.createElement('div');sd.id='rgc-side';sd.className='rgc-side';sd.innerHTML='<b>My gift list</b><span></span><button type="button" class="rgc-sec" data-rgc="side"></button>';toc.parentNode.insertBefore(sd,toc.nextSibling)}
    function saveAll(where){
      var add=0;cardItems().forEach(function(x){if(idx(x.p)<0&&LIST.length<40){LIST.push(x);add++}});
      if(add){saveList();syncHearts();ga('gift_list_save_all',{count:add,surface:where})}
      if(listUI)listUI.open();
    }
    function onClick(e){
      var h=e.target.closest('[data-heart]');if(h&&list.contains(h)){toggle(h.getAttribute('data-t'),h.getAttribute('data-p'),'age_card');return}
      var t=e.target.closest('[data-rgc]');if(!t)return;
      var w=t.getAttribute('data-rgc');
      if(w==='tg'){var li=t.closest('li'),on=!li.classList.contains('rgc-open');li.classList.toggle('rgc-open',on);t.setAttribute('aria-expanded',on?'true':'false');t.textContent=on?'Show less':t.getAttribute('data-lbl0');return}
      if(w==='all'){saveAll(t.closest('#rgc-bot')?'age_bottom':'age_top');return}
      if(w==='open'||w==='side'){ga('gift_list_cta',{where:w==='side'?'age_side':(t.closest('#rgc-bot')?'age_bottom':'age_top')});if(listUI)listUI.open();return}
    }
    list.addEventListener('click',onClick);top.addEventListener('click',onClick);bot.addEventListener('click',onClick);
    bot.addEventListener('click',function(e){var c=e.target.closest('[data-cart]');if(c)ga('gift_cart_click',{count:LIST.length,asins:+c.getAttribute('data-cart'),surface:'age_bottom'})});
    var sd2=document.getElementById('rgc-side');if(sd2)sd2.addEventListener('click',onClick);
    syncHearts();
  }


  /* Hub page: Save on the "#1 for every age" board and a My list link in the jump nav. */
  function enhanceHub(){
    [].forEach.call(document.querySelectorAll('.rh-board__row'),function(r){
      var c=r.querySelector('.rh-board__gift'),a=c&&c.querySelector('a[href*="amazon."]');if(!a||c.querySelector('.rgb-save'))return;
      var m=ASININ.exec(a.getAttribute('href')||'');if(!m)return;
      var b=document.createElement('button');b.type='button';b.className='rgb-save';b.setAttribute('data-heart','');b.setAttribute('data-lbl','1');b.setAttribute('data-p','/go/'+m[1]);b.setAttribute('data-t',a.textContent.replace(/\s+/g,' ').trim());b.setAttribute('aria-pressed','false');
      var an=parseInt((r.querySelector('.rh-board__age')||{}).textContent,10);if(an)b.setAttribute('data-age',an);
      c.appendChild(b);
    });
    var nav=document.querySelector('nav.rh-jump');
    if(nav&&!document.getElementById('rgs-jl')){var j=document.createElement('a');j.id='rgs-jl';j.href='#my-list';nav.appendChild(j)}
    syncHearts();
  }

  /* Guides (Dec 14 2026): a two-sided bar under the site header once the Gift Matcher has scrolled away.
     Left: back to Rally's Gift Matcher. Right: the gift list (start one, or open it with its count). While it shows,
     the corner list button steps aside, so the screen carries one bar, not two. GA: gift_sticky_view, gift_sticky_click. */
  var stkSync=function(){};
  function stickyMatcher(box,cfg){
    if(document.getElementById('rgs-stk'))return;cfg=cfg||{};
    var st=document.createElement('div');st.id='rgs-stk';st.setAttribute('role','region');st.setAttribute('aria-label','Gift shortcuts');st.hidden=true;
    var who='a'+(AGE===8?'n ':' ')+AGE+' year old',NM=cfg.name||'Rally’s Gift Matcher',SUB=cfg.sub||'The perfect gift for '+who+' in 3 taps';
    st.innerHTML='<button type="button" class="sm">'+ic('gift')+'<span class="tx"><b>'+NM+'</b><small>'+SUB+'</small></span><span class="ar" aria-hidden="true">→</span></button>'
      +'<button type="button" class="sl">'+ic('heart')+'<span class="tx"><b class="slb">Start a gift list</b><small class="sls">Save gifts, share them</small></span><span class="sn" hidden></span></button>';
    document.body.appendChild(st);
    var hdr=document.querySelector('header#header')||document.querySelector('header'),shown=false,viewed=false,raf=0;
    function place(){raf=0;var hb=hdr?Math.max(0,Math.round(hdr.getBoundingClientRect().bottom)):0,r=box.getBoundingClientRect(),list=document.querySelector(cfg.end||'.gg2-list'),lb=list?list.getBoundingClientRect().bottom:1e9;
      var on=r.bottom<hb+8&&lb>hb+120;
      st.style.top=hb+'px';
      /* computers: over the guide's main column, so the sticky "On this page" sidebar stays clear */
      var mc=window.innerWidth>980&&document.querySelector('.gg2-main');
      if(mc){var mr=mc.getBoundingClientRect();st.classList.add('col');st.style.left=Math.round(mr.left)+'px';st.style.width=Math.round(mr.width)+'px'}
      else{st.classList.remove('col');st.style.left='';st.style.width=''}
      if(on!==shown){shown=on;st.hidden=false;st.classList.toggle('on',on);document.documentElement.classList.toggle('rgs-stk-on',on);if(!on)setTimeout(function(){if(!shown)st.hidden=true},260);
        if(on&&!viewed){viewed=true;ga('gift_sticky_view',{list_count:LIST.length})}}}
    function req(){if(!raf)raf=requestAnimationFrame(place)}
    window.addEventListener('scroll',req,{passive:true});window.addEventListener('resize',req);setTimeout(place,300);
    stkSync=function(){var n=LIST.length,sl=st.querySelector('.sl');st.querySelector('.slb').textContent=n?'My gift list':'Start a gift list';
      st.querySelector('.sls').textContent=n?'Open it, share it, or add all to Amazon':'Save gifts, share them';var sn=st.querySelector('.sn');sn.hidden=!n;sn.textContent=n;
      sl.querySelector('svg').outerHTML=ic('heart',!!n);sl.classList.toggle('has',!!n);sl.setAttribute('aria-label',n?'Open my gift list, '+n+(n===1?' gift':' gifts'):'Start a gift list');
      var res=box.querySelector(cfg.res||'.res');st.querySelector('.sm small').textContent=res&&res.children.length?'Back to your matches':SUB};
    stkSync();
    st.addEventListener('click',function(e){
      if(e.target.closest('.sm')){ga('gift_sticky_click',{side:'matcher',list_count:LIST.length});
        var hb=hdr?Math.max(0,hdr.getBoundingClientRect().bottom):0;window.scrollTo({top:window.scrollY+box.getBoundingClientRect().top-hb-12,behavior:'smooth'});
        var b=box.querySelector('.wiz .wb:not(.on), .rdx-ob:not(.on)')||box.querySelector('input');if(b)setTimeout(function(){try{b.focus({preventScroll:true})}catch(x){}},500);return}
      if(e.target.closest('.sl')){ga('gift_sticky_click',{side:'list',list_count:LIST.length});var bar=document.getElementById('rgs-bar');if(bar)bar.click()}
    });
  }
  /* Shop rows under each decoration card: a thumbnail and today's Amazon price and saving replace the price typed when
     the page was written. The typed price stays hidden once this runs, so it never flashes; with no live price the
     tile says "See price on Amazon". */
  function enhanceShops(){
    [].forEach.call(document.querySelectorAll('.gg2-shop'),function(sh){
      if(sh.classList.contains('rgs-sh'))return;sh.classList.add('rgs-sh');
      [].forEach.call(sh.querySelectorAll('a[data-asin]'),function(a){
        var asin=a.getAttribute('data-asin');if(!/^[A-Z0-9]{10}$/.test(asin))return;
        var im=document.createElement('span');im.className='lv-img lv-sm lv-shi';im.setAttribute('data-la',asin);a.insertBefore(im,a.firstChild);
        var sp=a.querySelector(':scope>span:not(.lv-img)');if(sp){sp.classList.add('lv-shp');sp.setAttribute('data-la',asin)}
        a.setAttribute('aria-label','Buy '+((a.querySelector('b')||{}).textContent||'this')+' on Amazon');
      });
    });
    var miss=function(){[].forEach.call(document.querySelectorAll('.gg2-shop .lv-shp:not(.on)'),function(n){if(n.getAttribute('data-la') in LIVE){n.textContent='See price on Amazon';n.classList.add('on')}})};
    paintLive(document.querySelector('.gg2-main')||document);setTimeout(miss,4000);setTimeout(miss,9000);
  }
  /* Decorations hub (Dec 14 2026, /gift-guides/best-christmas-decorations): Rally's Decoration Finder, list buttons and
     today's prices on the #1 pick tiles, the sticky Finder and list bar. The page carries its own catalog
     (#rdx-data: rooms, categories, [ASIN, name]) and its own CSS; without this code the finder is a set of room links. */
  function decorHub(){
    var root=document.getElementById('rdx');if(!root||root.getAttribute('data-on'))return;root.setAttribute('data-on','1');
    var data;try{data=JSON.parse(document.getElementById('rdx-data').textContent)}catch(e){return}
    var box=document.getElementById('rdx-fbox'),hdr=document.querySelector('header#header')||document.querySelector('header');
    function top(){var hb=hdr?Math.max(0,Math.round(hdr.getBoundingClientRect().bottom)):0;root.style.setProperty('--rdx-top',hb+'px')}top();window.addEventListener('resize',top);
    cardsCss();
    /* #1 pick tiles: a list button each, and today's price */
    [].forEach.call(root.querySelectorAll('.rdx-tile'),function(t){var a=t.getAttribute('data-asin'),h=t.querySelector('h3');if(!a||!h)return;
      var b=document.createElement('button');b.type='button';b.className='rgc-save rdx-save';b.setAttribute('data-heart','');b.setAttribute('data-lbl','1');b.setAttribute('data-p','/go/'+a);b.setAttribute('data-t',h.getAttribute('data-t')||h.textContent);b.setAttribute('aria-pressed','false');t.appendChild(b);
      var buy=t.querySelector('.rdx-tile__buy');if(buy)buy.textContent=GETIT});
    syncHearts();paintLive(root.querySelector('.rdx-tiles')||root);
    var miss=function(){[].forEach.call(root.querySelectorAll('.rdx-tile .lv-shp:not(.on)'),function(n){if(n.getAttribute('data-la') in LIVE){n.textContent='See price on Amazon';n.classList.add('on')}})};setTimeout(miss,5000);
    root.addEventListener('click',function(e){
      var h=e.target.closest('[data-heart]');if(h){e.preventDefault();toggle(h.getAttribute('data-t'),h.getAttribute('data-p'),'decor_hub');return}
      if(e.target.closest('[data-rdx="list"]')){e.preventDefault();var bar=document.getElementById('rgs-bar');if(bar)bar.click();return}
      var c=e.target.closest('.rdx-chips a');if(c){[].forEach.call(root.querySelectorAll('.rdx-chips a'),function(x){x.classList.toggle('on',x===c);if(x===c)x.setAttribute('aria-current','true');else x.removeAttribute('aria-current')})}
    });
    /* the finder */
    var BUD=[['25','Under $25',0,25],['50','$25 to $50',25,50],['100','$50 to $100',50,100],['any','Any budget',0,1e9]];
    var room=null,bud=null,cat='',shown=12,started=false,doneKey='';
    function rm(){return data.rooms.filter(function(r){return r.id===room})[0]||null}
    function count(r){return r.cats.reduce(function(u,c){return u+c.items.length},0)}
    function pool(){var rs=room==='all'?data.rooms:[rm()],cats=[];rs.forEach(function(r){if(r)r.cats.forEach(function(c){if(!cat||c.id===cat)cats.push(c)})});
      /* round robin across categories so the first screen shows variety */
      var out=[],i=0,more=true;while(more){more=false;cats.forEach(function(c){var it=c.items[i];if(it){more=true;out.push({a:it[0],n:it[1],c:c.name,s:c.slug})}});i++}return out}
    function opt(k,v,lab,on){return '<button type="button" class="rdx-ob'+(on?' on':'')+'" data-'+k+'="'+v+'" aria-pressed="'+(on?'true':'false')+'">'+lab+'</button>'}
    function render(){
      var h='<p class="rdx-q" id="rdx-q1">Which part of the house?</p><div class="rdx-opts" role="group" aria-labelledby="rdx-q1">'+data.rooms.map(function(r){return opt('room',r.id,esc(r.name)+' <small>'+count(r)+'</small>',room===r.id)}).join('')+opt('room','all','Everything <small>'+data.rooms.reduce(function(t,r){return t+count(r)},0)+'</small>',room==='all')+'</div>';
      if(room){h+='<p class="rdx-q" id="rdx-q2">Budget per decoration?</p><div class="rdx-opts rdx-opts--b" role="group" aria-labelledby="rdx-q2">'+BUD.map(function(b){return opt('bud',b[0],b[1],bud===b[0])}).join('')+'</div>'}
      if(room&&bud){var r=rm();
        h+='<div class="rdx-rh"><p class="rdx-rt">Finding the best rated picks…</p>'+(r?'<div class="rdx-cf" role="group" aria-label="Category"><button type="button" class="rdx-cb'+(cat?'':' on')+'" data-cat="" aria-pressed="'+(cat?'false':'true')+'">All</button>'+r.cats.map(function(c){return '<button type="button" class="rdx-cb'+(cat===c.id?' on':'')+'" data-cat="'+c.id+'" aria-pressed="'+(cat===c.id?'true':'false')+'">'+esc(c.name)+'</button>'}).join('')+'</div>':'')+'</div><ol class="rdx-res" role="list"></ol><div class="rdx-more"></div>';
      }
      box.innerHTML=h;
      if(room&&bud)results();
    }
    function results(){
      var items=pool(),b=BUD.filter(function(x){return x[0]===bud})[0];
      liveGet(items.map(function(x){return x.a}),function(){
        var keep=items.filter(function(x){var d=LIVE[x.a];if(!d||!d.livePrice||typeof d.amount!=='number')return bud==='any';return d.amount>=b[2]&&d.amount<b[3]});
        var list=box.querySelector('.rdx-res'),rt=box.querySelector('.rdx-rt'),mo=box.querySelector('.rdx-more');if(!list)return;
        var r=rm(),where=room==='all'?'the whole house':(r?r.name.toLowerCase():'');
        rt.innerHTML=keep.length?'<b>'+keep.length+'</b> '+(keep.length===1?'pick':'picks')+' for '+esc(where)+(bud==='any'?'':', '+esc(b[1].toLowerCase()))+'. All rated above 4 stars on Amazon.':'Nothing in that budget here yet. Try a higher budget or another room.';
        list.innerHTML=keep.slice(0,shown).map(function(x){var go='/go/'+x.a+'?src=hub';
          return '<li class="rdx-rc"><a class="rdx-rc__ph" href="'+go+'" target="_blank" rel="sponsored nofollow noopener" tabindex="-1" aria-hidden="true"><span class="lv-img" data-la="'+x.a+'" data-alt="'+esc(x.n)+'"></span></a>'
            +'<p class="rdx-rc__k"><a href="/gift-guides/'+x.s+'">'+esc(x.c)+'</a></p><b data-t="'+esc(x.n)+'">'+esc(x.n)+'</b><span class="lv-pr" data-la="'+x.a+'"></span>'
            +'<div class="rdx-rc__a"><a class="rdx-rc__buy" href="'+go+'" target="_blank" rel="sponsored nofollow noopener">'+GETIT+'</a><button type="button" class="rgc-save" data-heart data-lbl="1" data-p="/go/'+x.a+'" data-t="'+esc(x.n)+'" aria-pressed="false"></button></div></li>'}).join('');
        mo.innerHTML=(keep.length>shown?'<button type="button" class="rdx-ob rdx-sm" data-more="1">Show '+Math.min(12,keep.length-shown)+' more</button>':'')+(r?'<a class="rdx-hub" href="/gift-guides/'+r.hub+'">See the full '+esc(r.name.toLowerCase())+' guide →</a>':'');
        var lv=document.getElementById('rdx-live');if(lv)lv.textContent=rt.textContent;
        syncHearts();paintLive(list);stkSync();
        var k=room+'|'+bud+'|'+cat;if(k!==doneKey){doneKey=k;ga('gift_wizard_done',{surface:'decor_hub',room:room,budget:bud,category:cat||'all',result_count:keep.length})}
      });
    }
    box.addEventListener('click',function(e){
      var t=e.target.closest('[data-room],[data-bud],[data-cat],[data-more]');if(!t)return;
      if(t.hasAttribute('data-room')){room=t.getAttribute('data-room');cat='';shown=12;if(!started){started=true;ga('gift_wizard_start',{surface:'decor_hub',room:room})}}
      else if(t.hasAttribute('data-bud'))bud=t.getAttribute('data-bud');
      else if(t.hasAttribute('data-cat')){cat=t.getAttribute('data-cat');shown=12}
      else if(t.hasAttribute('data-more')){shown+=12;results();return}
      render();
      var r=box.querySelector(bud&&room?'.rdx-rh':'.rdx-opts--b');if(r&&window.innerWidth<820)setTimeout(function(){var hb=hdr?Math.max(0,hdr.getBoundingClientRect().bottom):0;window.scrollTo({top:window.scrollY+r.getBoundingClientRect().top-hb-70,behavior:'smooth'})},60);
    });
    render();
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es.some(function(x){return x.isIntersecting})){io.disconnect();ga('gift_finder_view',{surface:'decor_hub'})}},{threshold:.35});io.observe(box)}
    stickyMatcher(box,{name:'Rally’s Decoration Finder',sub:'Ideas for every room in 2 taps',end:'#faq',res:'.rdx-res'});
  }
  function mount(){
    if(isDecor&&document.getElementById('rdx')){css();liveCss();initList();decorHub();return true}
    if(isDecor){
      var dl=document.querySelector('.gg2-list');if(!dl)return false;if(dl.getAttribute('data-rgc'))return true;
      css();liveCss();initList();enhanceCards();enhanceShops();paintLive(document.querySelector('.gg2-quick')||document.createElement('div'));return true;
    }
    if(document.getElementById('rgs'))return true;
    var anchor,mode;
    if(isHub){
      anchor=document.getElementById('ages');
      if(anchor){mode='before'}
      else{anchor=document.querySelector('#sections > section, main section, main > *');mode='before'}
    }else{
      var list=document.querySelector('.gg2-list');
      if(!list)return false;
      /* the finder goes at the top, under the hero: in the slot the Worker reserves (#rgs-top), else first in the guide */
      anchor=document.getElementById('rgs-top');mode='slot';
      if(!anchor){var gg=document.querySelector('.gg2.rtt-gg');if(gg){anchor=gg.firstElementChild;mode='before'}else{anchor=list;mode='after'}}
    }
    if(!anchor)return false;
    css();liveCss();
    var box;
    if(mode==='slot'){box=anchor;box.id='rgs'}
    else{box=document.createElement('div');box.id='rgs';if(isAge&&mode==='before')box.setAttribute('data-top','1');
      if(mode==='before')anchor.parentNode.insertBefore(box,anchor);else anchor.parentNode.insertBefore(box,anchor.nextSibling)}
    if(isAge&&box.getAttribute('data-top')==='1')stickyMatcher(box);
    /* where the finder used to be, under the gifts: a line back up to it */
    if(isAge&&box.getAttribute('data-top')==='1'){var bk=document.createElement('p');bk.className='rgs-again';
      bk.innerHTML='<a href="#rgs">'+ic('spark')+' Didn’t see the one? Find more '+(KIND[kindKey]||'gifts')+' for '+AGE+' year olds</a>';
      list.parentNode.insertBefore(bk,list.nextSibling);bk.addEventListener('click',function(e){e.preventDefault();ga('gift_finder_jump',{surface:'age_guide'});try{box.scrollIntoView({block:'start',behavior:'smooth'})}catch(x){box.scrollIntoView()}var i=box.querySelector('.wb');if(i)setTimeout(function(){try{i.focus({preventScroll:true})}catch(x){}},400)})}
    var ui=build(box,isAge);
    initList();
    if(isAge)enhanceCards();
    if(isHub)enhanceHub();
    if(isHub){var fa=document.createElement('span');fa.id='finder';box.parentNode.insertBefore(fa,box)}
    if(isHub){
      var m=location.search.match(/[?&]q=([^&]+)/),am2=location.search.match(/[?&]age=(\d{1,2})/);
      if(am2){var av=String(Math.min(10,Math.max(1,+am2[1])));ui.setAge(av);if(/^#(rgs|finder)$/.test(location.hash)){setTimeout(function(){try{box.scrollIntoView({block:'start'})}catch(e){}},60)}}
      var cm=location.search.match(/[?&]cat=([a-z-]+)/),CATQ={'train-gifts':'trains','books':'books','stem-toys':'science kits','art-gifts':'art','outdoor-toys':'outdoor toys','games':'games','stocking-stuffers':'stocking stuffers'};
      if(m){ui.q.value=decodeURIComponent(m[1].replace(/\+/g,' '));ui.run({})}
      else if(am2&&cm&&CATQ[cm[1]]){ui.q.value=CATQ[cm[1]];ui.run({})}
    }
    return true;
  }
  /* Age guides: turn each ItemList entry into a Product (or Book) built from the gift's own card on the page.
     Name, brand, Kelsey's description and the cover image come straight from what a reader sees. No prices,
     ratings or reviews are added, because the page does not carry any it could honestly state. Runs once. */
  function enrichSchema(){
    var ok=false;
    [].forEach.call(document.querySelectorAll('script[type="application/ld+json"]'),function(sc){
      var j;try{j=JSON.parse(sc.textContent)}catch(e){return}
      var g=j['@graph']||[j],il=null;
      g.forEach(function(x){if(x&&x['@type']==='ItemList'&&x.itemListElement&&x.itemListElement.length>3)il=x});
      if(!il)return;
      var done=0,changed=false;
      il.itemListElement.forEach(function(li){
        if(li.item){done++;return}
        var id=String(li.url||'').split('#')[1],el=id&&document.getElementById(id);
        if(!el)return;
        var h=el.querySelector('h3'),name=h?h.textContent.replace(/\s+/g,' ').trim():li.name;
        if(!name)return;
        var item={'@type':'Product',name:name,url:li.url};
        var own=/gg2-item--rally/.test(el.className);
        if(own){item['@type']='Book';item.author={'@type':'Person',name:'Kelsey Lizee Cecil'}}
        else{
          var mt=el.querySelector('.gg2-meta'),parts=mt?mt.textContent.split('·'):[];
          if(parts.length>1&&parts[0].trim())item.brand={'@type':'Brand',name:parts[0].trim()};
        }
        var ps=el.querySelectorAll('.gg2-item__b > p'),d='';
        for(var i=0;i<ps.length;i++){if(!/gg2-(meta|fit|note)/.test(ps[i].className)&&ps[i].textContent.trim().length>40){d=ps[i].textContent.replace(/\s+/g,' ').trim();break}}
        if(d)item.description=d.length>300?d.slice(0,297).replace(/\s+\S*$/,'')+'...':d;
        var im=el.querySelector('img.gg2-cover');if(im&&im.src)item.image=im.src;
        li.item=item;delete li.name;delete li.url;changed=true;done++;
      });
      if(changed)sc.textContent=JSON.stringify(j);
      if(done)ok=true;
    });
    return ok;
  }
  if(isAge){var sn=0,st2=setInterval(function(){if(enrichSchema()||++sn>40)clearInterval(st2)},250)}
  if(!mount()){var n=0,t=setInterval(function(){if(mount()||++n>40)clearInterval(t)},250)}
})();
