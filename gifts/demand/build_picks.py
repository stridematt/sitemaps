import json,re,sys
src=open('demand/build_demand.py').read().split("raw = json.load")[0]
exec(src)
rows=json.load(open('demand/sheet_rows.json'))+json.load(open('demand/sheet_rows2.json'))
rules.setdefault('stocking',['stocking','stuffer'])
CAT={'Stocking stuffers':'stocking','LEGO':'lego','Dinosaurs':'dinosaur','Remote control':'rc','Building & magnets':'building','Science & STEM':'science','Games & puzzles':'cardgames','Art & crafts':'art','Outdoor & active':'outdoor','Mario':'mario','Barbie':'barbie','K-pop':'kpop','Squishy & plush':'squishy','Pets & plush animals':'pets','Music & instruments':'instruments','Jewelry & bracelets':'jewelry','Sensory & baby':'sensory','Superheroes':'spiderman','Vehicles':'vehicles','Pretend play':'pretend','Books':'books','Space':'space','Bath & water':'water','Minecraft':'minecraft','Dolls':'dolls'}
q=lambda v:'NULL' if v is None else (str(v) if isinstance(v,int) else "'"+str(v).replace("'","''")+"'")
sql=["CREATE TABLE IF NOT EXISTS gift_picks (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL UNIQUE, category TEXT, age_min INTEGER, age_max INTEGER, tags TEXT, source TEXT DEFAULT 'kelsey-approved', active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL DEFAULT (datetime('now')));"]
seen=set();n=0
for r in rows:
    name=re.sub(r'\s*\(and other[^)]*\)','',r[0]).strip()
    k=norm(name)
    if k in seen: continue
    seen.add(k)
    cat=r[1]; age=(r[2] or '').lstrip("'")
    m=re.match(r'(\d+)-(\d+)$',age)
    lo,hi=(int(m.group(1)),int(m.group(2))) if m else (None,None)
    tags=set(tags_for(name))
    if cat in CAT: tags.add(CAT[cat])
    sql.append("INSERT OR IGNORE INTO gift_picks (name,category,age_min,age_max,tags) VALUES (%s,%s,%s,%s,%s);"%(q(name),q(cat),q(lo),q(hi),q(json.dumps(sorted(tags)))))
    n+=1
open('demand/picks.sql','w').write('\n'.join(sql)+'\n')
print(n)
