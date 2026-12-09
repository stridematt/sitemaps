"""Region finder for the Virginia state flagship guide (Dec 9 2026, Matt: "the state page should not reference the other
flagship region pages as towns, it should reference them as regions, and it should be closer to the top of the page ...
a user could navigate and find every Christmas event in Virginia from this page").

Virginia is split the way docs/virginia-regions.md records Matt's decisions: three region guides (Northern Virginia,
Hampton Roads, Roanoke and the Blue Ridge), three city guides (Richmond, Norfolk, Virginia Beach; the last two sit inside
Hampton Roads) and the state page itself, which holds Central Virginia, the Shenandoah Valley, Fredericksburg and
Southside. The finder sits right under the lede, before anything else, and replaces the old "Christmas events near
Virginia" strip at the foot of the page (the Worker folded that strip as "Towns near Virginia").

build_region.py calls apply() for the state guide; it can also be run on a stored block:
    python3 regions_nav.py <stored-block.html>      (rewrites the file in place)
Town lists come from each guide's own "Also in this guide" list and its events' addresses (checked Dec 9 2026)."""
import re, sys, html as H

G = '/virginia-events/{}/best-christmas-activities'
# (key, name, towns line, city guides inside the region)
REGIONS = [
    ('northern-virginia', 'Northern Virginia', 'Alexandria, Arlington, Fairfax, Vienna, Reston, Herndon, Centreville, Manassas, Woodbridge, Stafford, Sterling, Middleburg, Warrenton and more', []),
    ('richmond', 'Richmond', 'Richmond, Henrico, Chesterfield and Petersburg', []),
    ('hampton-roads', 'Hampton Roads', 'Williamsburg, Yorktown, Newport News, Hampton, Chesapeake, Portsmouth, Suffolk, Smithfield and Franklin',
     [('norfolk', 'Norfolk'), ('virginia-beach', 'Virginia Beach')]),
    ('roanoke-blue-ridge', 'Roanoke and the Blue Ridge', 'Roanoke, Salem, Vinton, Rocky Mount, Blacksburg, Christiansburg, Lynchburg, Forest, Bedford and Appomattox', []),
]
# the state page's own part of Virginia: towns whose cards are on this page, in the order a reader scans the map
HERE = ['Ashland', 'Powhatan', 'Fredericksburg', 'Spotsylvania', 'Charlottesville', 'Harrisonburg', 'Waynesboro', 'Culpeper', 'Danville']

CSS = ('<style>#rtt-regions{margin:22px 0 30px;padding:22px 20px 16px;border:1px solid rgba(43,38,34,.12);border-radius:20px;background:#fff;color:#2b2622;box-shadow:0 24px 48px -40px rgba(43,38,34,.5)}'
       '#rtt-regions h2{margin:0 0 6px!important;font-size:clamp(22px,3.4vw,28px)!important;line-height:1.15!important}'
       '#rtt-regions .rg-p{margin:0 0 14px;font-size:16px;line-height:1.5;color:#4a423c}'
       '#rtt-regions ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}'
       '#rtt-regions li{margin:0;padding:14px 14px 12px;border:1px solid #e2d9cc;border-radius:14px;background:#fbf8f3;display:flex;flex-direction:column;gap:4px}'
       '#rtt-regions li.rg-here{grid-column:1/-1;background:#f3f6f1;border-color:#cfdac9}'
       '#rtt-regions .rg-n{font-size:18px;font-weight:800;line-height:1.25;color:#8c1005;text-decoration:underline;text-underline-offset:3px}'
       '#rtt-regions .rg-t{margin:0!important;font-size:15px!important;line-height:1.45!important;color:#4a423c}'
       '#rtt-regions .rg-go{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:4px;font-size:14.5px}'
       '#rtt-regions .rg-go a,#rtt-regions .rg-c a{display:inline-block;min-height:24px;line-height:24px;color:#1f3326;font-weight:700}'
       '#rtt-regions .rg-c{display:flex;flex-wrap:wrap;gap:4px 12px;margin:2px 0 0;font-size:14.5px}'
       '#rtt-regions .rg-dc{margin:12px 0 0;font-size:14.5px;color:#4a423c}'
       '@media (max-width:640px){#rtt-regions{padding:18px 14px 12px}#rtt-regions ul{grid-template-columns:1fr}#rtt-regions .rg-t{font-size:14px!important}}</style>')
# town links are resolved in the page: the Worker rewrites #ev- links to event pages and drops cards whose dates have
# passed, so once the page has loaded each town link finds its first card still on the page, and a town with none left comes off the list.
# the cards below render lazily (content-visibility), so a plain #anchor jump lands short while the page above grows;
# the jump is corrected until the card stays put, and stops as soon as the reader scrolls
JS = ('<script data-cfasync="false">(function(){var n=document.getElementById("rtt-regions");if(!n)return;'
      'var fix=function(){[].forEach.call(n.querySelectorAll("a[data-rg-town]"),function(a){var c=document.querySelector(\'section.rtt-pe-ride[id^="\'+a.getAttribute("data-rg-town")+\'"]\');if(c)a.setAttribute("href","#"+c.id);else a.parentNode.removeChild(a)})};'
      'if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fix);else fix();'
      'n.addEventListener("click",function(e){'
      'var a=e.target.closest&&e.target.closest(\'a[href^="#"]\');if(!a)return;var id=a.getAttribute("href").slice(1),t=document.getElementById(id);if(!t)return;e.preventDefault();'
      'var u=0,st=function(){u=1};addEventListener("wheel",st,{once:true,passive:true});addEventListener("touchstart",st,{once:true,passive:true});'
      'var go=function(){if(u)return;var y=t.getBoundingClientRect().top;if(Math.abs(y-90)>40)scrollTo(0,scrollY+y-90)};go();[250,600,1100,1800,2800].forEach(function(ms){setTimeout(go,ms)});'
      'try{history.replaceState(null,"","#"+id)}catch(x){}try{window.gtag&&gtag("event","region_finder",{target:id})}catch(x){}});'
      '[].forEach.call(n.querySelectorAll("a[href^=\'/\']"),function(a){a.addEventListener("click",function(){try{window.gtag&&gtag("event","region_finder",{target:a.getAttribute("href")})}catch(x){}})})})();</script>')


def pre(tn):
    return 'ev-' + re.sub(r'[^a-z0-9]+', '-', tn.lower()) + '-'


# Dec 9 2026 (Alabama): every state-specific piece is in one config; VA is the default, so Virginia builds unchanged.
# Another state passes its own dict as R['nav'] in its state region module.
VA = dict(G=G, regions=REGIONS, here=HERE, state='Virginia',
          here_name='Central Virginia, the Shenandoah Valley and Southside',
          weekend='/virginia-events/best-christmas-activities/this-weekend',
          intro='Rally splits Virginia into four region guides and this page. Pick your part of the state: each guide has every '
                'event we have checked there, and its weekend page shows what is on this Saturday and Sunday.',
          foot='<p class="rg-dc">Near the Potomac? <a href="/christmas-events/washington-dc">Washington, DC</a> has its own guide.</p>')


def nav(card_ids, cfg=None):
    """card_ids: kept for build_region.py; the town links resolve against the cards in the browser"""
    c = cfg or VA; G = c['G']
    li = []
    for key, name, towns, cities in c['regions']:
        g = G.format(key)
        sub = ''.join(f'<a href="{G.format(k)}">{n} guide</a>' for k, n in cities)
        li.append(f'<li><a class="rg-n" href="{g}">{name}</a><p class="rg-t">{towns}.</p>'
                  f'<span class="rg-go"><a href="{g}/this-weekend">{name} this weekend</a>{sub}</span></li>')
    li.append(f'<li class="rg-here"><a class="rg-n" href="#free-events">{c["here_name"]}</a>'
              '<p class="rg-t">On this page, with the biggest events from every region. Jump to a town:</p>'
              f'<span class="rg-c">{"".join(f"<a href=\"#free-events\" data-rg-town=\"{pre(tn)}\">{tn}</a>" for tn in c["here"])}</span>'
              f'<span class="rg-go"><a href="{c["weekend"]}">{c["state"]} this weekend</a></span></li>')
    return (f'<nav id="rtt-regions" aria-labelledby="rtt-regions-h">{CSS}<h2 id="rtt-regions-h">Find Christmas events by region</h2>'
            f'<p class="rg-p">{c["intro"]}</p>'
            f'<ul role="list">{"".join(li)}</ul>'
            + c.get('foot', '') + JS + '</nav>')


NEAR = re.compile(r'<section class="h"><h2>Christmas events near Virginia</h2><p class="rb-n"><b>Nearby guides:</b>[\s\S]*?</p></section>')
LEDE = re.compile(r'(<p class="rtt-post__lede" data-own>[\s\S]*?</p>)')


def apply(html, cfg=None):
    c = cfg or VA
    if 'id="rtt-regions"' in html:
        html = re.sub(r'<nav id="rtt-regions"[\s\S]*?</script></nav>', '', html, count=1)
    ids = re.findall(r'<section class="rtt-pe-ride" id="(ev-[^"]+)"', html)
    out, n = LEDE.subn(lambda m: m.group(1) + nav(ids, c), html, count=1)
    assert n == 1, 'lede not found'
    # the skeleton's strip is "Christmas events near Virginia"; a region module may have renamed it to its own state
    out = NEAR.sub('', out, count=1)
    out = re.sub(r'<section class="h"><h2>Christmas events near ' + re.escape(c['state']) + r'</h2><p class="rb-n"><b>Nearby guides:</b>[\s\S]*?</p></section>', '', out, count=1)
    # the cross-link strip at the foot: these are regions and city guides, not nearby cities
    out = out.replace('<nav class="rtt-nb" aria-label="Christmas events for kids in nearby cities"><p class="rtt-nb__k">Christmas events for kids in nearby cities</p>',
                      '<nav class="rtt-nb" aria-label="Christmas events for kids in {0}&rsquo;s regions and cities"><p class="rtt-nb__k">Christmas events for kids in {0}&rsquo;s regions and cities</p>'.format(c['state']), 1)
    return out


if __name__ == '__main__':
    p = sys.argv[1]
    s = open(p, encoding='utf-8').read()
    o = apply(s)
    open(p, 'w', encoding='utf-8').write(o)
    print('regions nav:', 'rtt-regions' in o, '| old near strip left:', 'Christmas events near Virginia' in o, '| bytes', len(s), '->', len(o))
