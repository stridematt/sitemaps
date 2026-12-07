import re,sys
M={c+'-uk':f'/united-kingdom-events/{c}/best-christmas-activities' for c in ['london','belfast','glasgow','manchester','nottingham','sheffield','cardiff','exeter']}
for s in sys.argv[1:]:
    f=f'/home/claude/{s}/new_stored.html'; h=open(f).read(); n=0
    for k,v in M.items():
        h,c=re.subn(r'(href=")/christmas-events/'+k+r'(")',r'\g<1>'+v+r'\2',h); n+=c
    open(f,'w').write(h); print(s,'xlinks',n)
