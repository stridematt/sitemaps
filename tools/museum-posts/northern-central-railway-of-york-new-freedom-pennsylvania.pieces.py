import re,json
W='/home/claude/museum-work/northern-central-railway-of-york-new-freedom-pennsylvania/'
s=open(W+'snap.html').read()
def dec(h):
    k=int(h[:2],16); return ''.join(chr(int(h[i:i+2],16)^k) for i in range(2,len(h),2))
def clean(x):
    x=re.sub(r'<script data-cfasync="false" src="/cdn-cgi/[^"]*"></script>','',x)
    x=re.sub(r' type="[0-9a-f]{24}-text/javascript"','',x)
    x=re.sub(r'<span class="__cf_email__" data-cfemail="([0-9a-f]+)">\[email&#160;protected\]</span>',lambda m:dec(m.group(1)),x)
    x=re.sub(r'href="/cdn-cgi/l/email-protection#([0-9a-f]+)"',lambda m:'href="mailto:'+dec(m.group(1)).replace('&','&amp;')+'"',x)
    assert 'cdn-cgi' not in x and '[email' not in x and 'cf-fonts' not in x, 'cf leftovers'
    return x
gal=clean(s[s.find('<section class="rtt-mp-sec rtt-rv" aria-labelledby="photos">'):s.find('<aside class="rtt-mp-unique')])
vid=clean(s[s.find('<section class="rtt-mp-sec rtt-rv" aria-labelledby="video">'):s.find('<section class="rtt-mp-sec rtt-rv" aria-labelledby="see">')])
kidcta=re.search(r'<div class="rtt-mp-kidcta">.*?</div>',s[120000:],re.S).group(0)
rally=s.find('<section class="rtt-mp-sec rtt-mp-rally rtt-rv"')
rally_sec=clean(s[rally:s.find('</section>',rally)+10])
more=clean(re.search(r'<div class="rtt-route-more">.*?</div>',s,re.S).group(0))
claim=clean(re.search(r'<div class="rtt-post__box rtt-post__box--sky rtt-mp-claim">.*?</p></div>',s,re.S).group(0))
ab=json.load(open(W+'abilene.json'))['item']['body']
a=ab.find('<div class="rtt-mp-adult"><!-- /rtt-post'); e=ab.find('<div class="rtt-post rtt-mu-page rtt-mp rtt-mp-adult"',a)
book=ab[a:e]
book=book.replace('Abilene &amp; Smoky Valley Railroad','Northern Central Railway of York').replace('Abilene','New Freedom')
og=json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>',s,re.S).group(1))['@graph']
video_node=[x for x in og if x.get('@id','').endswith('#video')][0]
