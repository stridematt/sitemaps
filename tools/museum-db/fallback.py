"""Writes worker/src/museum-index.js, the list the site search falls back to when the database does not answer."""
import sqlite3,json,os
H=os.path.dirname(os.path.abspath(__file__)); c=sqlite3.connect(':memory:'); c.executescript(open(os.path.join(H,'.state/work/museums.sql')).read())
R=c.execute("""SELECT slug,name,coalesce(town,''),state,round(lat,2),round(lng,2),
 CASE WHEN status NOT IN('closed','paused','no public hours') AND EXISTS(SELECT 1 FROM mu_features f WHERE f.slug=m.slug AND f.key IN('train_rides','trolley_ride') AND f.value<>'no') THEN 1 ELSE 0 END
 FROM mu_museums m WHERE status<>'closed' ORDER BY state,name""").fetchall()
with open(os.path.join(H,'../../worker/src/museum-index.js'),'w') as f:
    f.write('// The backup list of train museums for the site search (src/sitesearch.js, museumsFor), used only when the museum\n// database does not answer: slug under /museums/, name, town, state, lat, lng, 1 when visitors can ride a train there.\n// Built by tools/museum-db/run.sh from the database. Do not edit by hand.\nexport const MUSEUMS = [\n')
    f.write(',\n'.join(json.dumps(list(r),ensure_ascii=False,separators=(',',':')) for r in R)+'\n];\n')
print(len(R),'museums in the backup list')
