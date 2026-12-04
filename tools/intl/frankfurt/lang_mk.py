import json
CSS = ('<style id="rtt-lang-css">'
 '.rtt-lang{display:inline-flex;align-items:center;gap:0;margin:0 0 0 6px;padding:3px;border:1px solid #e3d9cc;border-radius:999px;background:#fff;vertical-align:middle;font-size:14px;line-height:1}'
 '.rtt-lang a{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;text-decoration:none!important;color:#5b4f45!important;font-weight:600;white-space:nowrap}'
 '.rtt-lang a b{font-size:11px;letter-spacing:.06em;color:#9a8b7c;font-weight:700}'
 '.rtt-lang a[aria-current]{background:#1f4d3a;color:#fff!important;cursor:default}'
 '.rtt-lang a[aria-current] b{color:#cfe3d8}'
 '.rtt-lang a:not([aria-current]):hover,.rtt-lang a:not([aria-current]):focus-visible{background:#f4efe8}'
 '.rtt-langbar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:10px 0 14px;padding:12px 14px;border:1px solid #d8e6dd;border-radius:12px;background:#f3f8f5;font-size:15px}'
 '.rtt-langbar[hidden]{display:none}.rtt-langbar p{margin:0!important;flex:1 1 220px}'
 '.rtt-langbar a{display:inline-block;padding:9px 16px;border-radius:999px;background:#1f4d3a;color:#fff!important;font-weight:700;text-decoration:none!important}'
 '.rtt-langbar button{border:0;background:none;color:#7a6f63;font-size:14px;cursor:pointer;padding:6px;text-decoration:underline}'
 '</style>')
P = {'en': ('/germany-events/frankfurt/best-christmas-activities', 'English'), 'de': ('/weihnachten-mit-kindern/frankfurt', 'Deutsch')}
def nav(me):
    a = ''.join(f'<a href="{P[l][0]}" hreflang="{l}" lang="{l}" data-rtt-lang="{l}"' + (' aria-current="page"' if l == me else '') + f'><b>{l.upper()}</b>{P[l][1]}</a>' for l in ('en', 'de'))
    lab = 'Language' if me == 'en' else 'Sprache'
    return f'<span class="rtt-lang" role="group" aria-label="{lab}">{a}</span>'
def bar(me):
    other = 'de' if me == 'en' else 'en'
    if other == 'de':
        txt, btn, no = 'Diesen Ratgeber gibt es auch auf Deutsch.', 'Auf Deutsch lesen', 'Nein danke'
    else:
        txt, btn, no = 'This guide is also in English.', 'Read in English', 'No thanks'
    return (f'<div class="rtt-langbar" data-want="{other}" hidden lang="{other}"><p>{txt}</p><a href="{P[other][0]}" hreflang="{other}" data-rtt-lang="{other}">{btn}</a>'
            f'<button type="button" data-rtt-lang-no>{no}</button></div>')
JS = ("<script id=\"rtt-lang-js\">(function(){var K='rtt-lang',S=['find','rtt-days','rtt-trains','rtt-break','rtt-calm','faq','history-faq'];"
 "function sec(){var best='',top=-1e9,mid=innerHeight*0.4;for(var i=0;i<S.length;i++){var e=document.getElementById(S[i]);if(!e||!e.offsetParent)continue;var t=e.getBoundingClientRect().top;if(t<mid&&t>top){top=t;best=S[i]}}return scrollY>400?best:''}"
 "var pre={};function warm(h){if(pre[h])return;pre[h]=1;try{var l=document.createElement('link');l.rel='prefetch';l.href=h;document.head.appendChild(l)}catch(e){}}"
 "document.querySelectorAll('a[data-rtt-lang]').forEach(function(a){if(a.hasAttribute('aria-current')){a.addEventListener('click',function(e){e.preventDefault()});return}"
 "var base=a.getAttribute('href');['pointerenter','touchstart','focus'].forEach(function(ev){a.addEventListener(ev,function(){warm(base)},{passive:true})});"
 "a.addEventListener('click',function(){try{localStorage.setItem(K,a.getAttribute('data-rtt-lang'))}catch(e){}var s=sec();a.href=base+(s?'#'+s:'')})});"
 "var bar=document.querySelector('.rtt-langbar');if(!bar)return;var want=bar.getAttribute('data-want'),me=document.documentElement.lang||'';var saved='';try{saved=localStorage.getItem(K)||''}catch(e){}"
 "var langs=(navigator.languages||[navigator.language||'']).map(function(x){return String(x).slice(0,2).toLowerCase()});"
 "var mine=saved?saved:(langs[0]||'');if(mine===want){bar.hidden=false;warm(bar.querySelector('a').getAttribute('href'))}"
 "bar.querySelector('[data-rtt-lang-no]').addEventListener('click',function(){bar.hidden=true;try{localStorage.setItem(K,want==='de'?'en':'de')}catch(e){}})})();</script>")
for me in ('en', 'de'):
    meta_en = '<p class="rtt-post__meta"><span>12 min read</span> &middot; ' + nav('en') + '</p>'
    meta_fr = '<p class="rtt-post__meta"><span>12 Min. Lesezeit</span> &middot; ' + nav('de') + '</p>'
    json.dump({'meta': meta_en if me == 'en' else meta_fr, 'extra': CSS + bar(me) + JS}, open(f'{me}.json', 'w'), ensure_ascii=False)
print(len(CSS + bar('en') + JS))
