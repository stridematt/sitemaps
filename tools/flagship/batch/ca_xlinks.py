import re,sys
M={'vancouver-bc':'/british-columbia-events/vancouver/best-christmas-activities','toronto-on':'/ontario-events/toronto/best-christmas-activities',
'kitchener-waterloo-on':'/ontario-events/kitchener-waterloo/best-christmas-activities','london-on':'/ontario-events/london/best-christmas-activities',
'edmonton-ab':'/alberta-events/edmonton/best-christmas-activities'}
for s in sys.argv[1:]:
    f=f'/home/claude/{s}/new_stored.html'; h=open(f).read(); n=0
    for k,v in M.items():
        h,c=re.subn(r'(href=")/christmas-events/'+k+r'(")',r'\g<1>'+v+r'\2',h); n+=c
    open(f,'w').write(h); print(s,'xlinks',n)
