import re,html,sys
h=open(f'/home/claude/{sys.argv[1]}/old_stored.html').read()
i=h.find('<div class="rtt-soon">'); j=h.find('Questions about Christmas',i)
t=re.sub(r'<[^>]+>',' ',h[i:j]); t=re.sub(r'\s+',' ',html.unescape(t)); print(t[:int(sys.argv[2]) if len(sys.argv)>2 else 2600])
