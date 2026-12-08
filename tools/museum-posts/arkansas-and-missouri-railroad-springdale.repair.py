import re
D='/home/claude/museum-work/arkansas-and-missouri-railroad-springdale/'
O=open(D+'src_orig.html').read()   # true pre-upgrade body
C=open(D+'orig.html').read()       # current live body (A&M design)
def between(s,a,b,inc_b=True,start=0):
    i=s.index(a,start); j=s.index(b,i)+ (len(b) if inc_b else 0); return s[i:j]
def one(s,old,new):
    assert s.count(old)==1,(s.count(old),old[:80]); return s.replace(old,new)

# ---- pieces from the original
badges=between(O,'<p class="rtt-mu-badges">','</p>')
hl=between(O,'<ul class="rtt-mp-hl"','</ul>')
glance=between(O,'<div class="rtt-route-facts rtt-mp-glance">','</dl>')
glance_checked='<p class="rtt-mp-checked">Hours and prices as the museum posts them, checked October 19, 2026. Confirm before you go.</p></div>'
assert glance_checked in O
contact=between(O,'<div class="rtt-mp-contact" id="contact">','</div></div></div>')[:-len('</div></div>')]  # contact incl acts
prow=between(O,'<p class="rtt-mp-row">','</span></span></p>')
s1=between(O,'<section class="rtt-s1"','</section>')
font_s1=between(O,'<link href="https://fonts.googleapis.com/css2?family=Fraunces','rel="stylesheet">')
dm=between(O,'<div class="rtt-mp-dm">','</ol></div>')
only=between(O,'<aside class="rtt-mp-unique rtt-rv"','</aside>')
rally=between(O,'<section class="rtt-mp-sec rtt-mp-rally rtt-rv"','</section>')
more=between(O,'<div class="rtt-route-more">','</ul></div>')
claim=between(O,'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">','</p></div>')
xl_style=between(O,'<style>\n.rtt-xl{','</style>')
xl=between(O,'<section class="rtt-xl"','</section>')

# ---- current live sections
sec=lambda id_: between(C,f'<section class="rtt-mp-sec amx' if id_!='nearby' else '<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">', '</section>', start=C.index(f'id="{id_}"' if id_!='nearby' else 'aria-labelledby="nearby"')-120)
def getsec(marker):
    i=C.index(marker); i=C.rindex('<',0,i+1) if C[i]!='<' else i
    return between(C,C[i:i+40],'</section>',start=i)
S={}
for k,m in [('trips','<section class="rtt-mp-sec amx amx-trips" id="trips"'),('cars','<section class="rtt-mp-sec amx amx-cars" id="cars"'),('story','<section class="rtt-mp-sec amx" id="story"'),('kids','<section class="rtt-mp-sec amx" id="kids"'),('museum','<section class="rtt-mp-sec amx" id="museum"'),('year','<section class="rtt-mp-sec amx amx-year" id="year"'),('before','<section class="rtt-mp-sec amx" id="before"'),('nearby','<section class="rtt-mp-sec rtt-rv" aria-labelledby="nearby">')]:
    i=C.index(m); S[k]=C[i:C.index('</section>',i)+10]
share=between(C,'<aside class="amx amx-share"','</aside>')
toc=between(C,'<nav class="rtt-post__toc"','</nav>')
pre=C[:C.index('<div class="rtt-post rtt-mu-page rtt-mp amx-page">')]
src=between(C,'<details class="rtt-post__box rtt-mu-src">','</details>')
tail_i=C.index('<h2 id="faq">')
faq_to_end=C[tail_i:]   # faq, route-crumb, ld+json, </div>, font links, css, js
# sanity: everything between share and faq is just src
mid=C[C.index(share)+len(share):tail_i]
assert mid==src,(mid[:200])
order_c=C[C.index(toc)+len(toc):C.index(share)]
assert order_c==''.join(S[k] for k in ['trips','cars','story','kids','museum','year','before','nearby']),'unexpected order'

# ---- Christmas first: move the Holiday Express card out of the trips list
xli=between(S['trips'],'<li class="amx-trip amx-trip--xmas">','</li>\n')
trips=one(S['trips'],xli,'')
xmas=('<section class="rtt-mp-sec amx amx-trips amx-xmas" id="christmas" aria-labelledby="amx-xmas-h"><h2 id="amx-xmas-h">The A&amp;M Christmas train</h2>\n'
      '<ol class="amx-list" role="list">\n'+xli+'</ol></section>\n')

# ---- history: lost facts from the original page, plus "Only here"
story=S['story']
add=('<p>Freight is still the main business. Besides hauling cars, the A&amp;M sells transloading and logistics services to shippers across the region, '
     'and Arkansas tourism counts it among the few commercial lines in the United States still running both freight and passenger trains. '
     'A passenger train manager and staff handle bookings and private charters, and the railroad has offered a free Operation Lifesaver seminar on staying safe around tracks and trains. '
     'Some past itineraries even added a Fort Smith layover with time for trolley and carriage rides.</p>')
story=one(story,'</section>',add+'</section>')
only2=only.replace('class="rtt-mp-unique rtt-rv"','class="rtt-mp-unique amx-only"')
dm2='<aside class="amx amx-dm" aria-label="Don&rsquo;t miss on the A&amp;M">'+dm+'</aside>\n'

# ---- know before you go: the glance panel, contact and action buttons
glance2=('<div class="rtt-mp-panel amx-glance">'+glance+'<p class="rtt-mp-checked">Hours and prices as the museum posts them, checked December 8, 2026. Confirm before you go.</p>'
         +hl.replace('<li>Under 4 rides free</li>','<li>Under 3 ride on a lap</li>')+'</div>'+contact.replace('</ul><div class="rtt-mp-acts">','<li><span>Also</span><a href="tel:+14797507291">(479) 750-7291</a></li></ul><div class="rtt-mp-acts">',1)+'</div></div>')
assert '750-7291' in glance2
before=one(S['before'],'</section>',glance2+'</section>')

# ---- top: badges and passport row after the lede
top=one(pre,'</p></div>\n','</p>'+badges+prow+'</div>\n') if pre.endswith('</p></div>\n') else None
assert top, repr(pre[-60:])

newtoc='<nav class="rtt-post__toc" aria-label="On this page"><p>On this page</p><ol>'+''.join(f'<li><a href="#{a}">{b}</a></li>' for a,b in [
 ("christmas","The Christmas train"),("story","A freight railroad that takes passengers"),("museum","The depot museum and train show"),
 ("trips","Three ways to ride"),("cars","Pick your car and fares"),("year","The A&amp;M year and ticket alerts"),
 ("kids","Which trip for which kid"),("before","Know before you go"),("nearby","Nearby train museums"),("rally","A train book for the drive"),("faq","Questions riders ask")])+'</ol></nav>'

CSS=open(D+'repair.css').read()
NEW=(top+'<div class="rtt-post rtt-mu-page rtt-mp amx-page">'+newtoc+xmas+story+only2+S['museum']+dm2+trips+S['cars']+S['year']+S['kids']+before+S['nearby']+share+'</div>\n'
     +'<!-- flip book sits outside the article styles -->\n'+font_s1+'\n'+s1+'\n'
     +'<div class="rtt-post rtt-mu-page rtt-mp amx-page amx-tail">'+rally+more+claim+src+faq_to_end
     +'<style id="amx-repair-css">'+CSS+'</style>\n<!-- rtt-crosslinks -->\n'+xl_style+'\n'+xl+'\n<!-- /rtt-crosslinks -->\n')
open(D+'new.html','w').write(NEW)
print(len(C),len(NEW))
