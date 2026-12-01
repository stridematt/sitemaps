# F() call scanner used by fixF.py (from the Spain patch)
def scan(s):
    res=[]
    for m in re.finditer(r'(?<![\w.$])F\(',s):
        i=m.end();d=1;q=None;j=i;commas=[]
        while d and j<len(s):
            ch=s[j]
            if q:
                if ch=='\\': j+=2; continue
                if ch==q: q=None
                elif q=='`' and ch=='$' and s[j+1]=='{':
                    k=j+2;dd=1
                    while dd:
                        if s[k]=='{': dd+=1
                        elif s[k]=='}': dd-=1
                        k+=1
                    j=k; continue
            else:
                if ch in '"\'`': q=ch
                elif ch in '([{': d+=1
                elif ch in ')]}': d-=1
                elif ch==',' and d==1: commas.append(j)
            j+=1
        res.append((m.start(),j,commas))
    return res

edits=[]
