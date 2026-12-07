import json,re
R='/home/claude/stridematt/sitemaps/'
def sl(c,i):
    C={x['id']:x for x in json.load(open(f'/home/claude/{c}-uk/cards.json'))}; return C[i]['slug']
H={
'london':("London does Christmas in every borough. There’s {a:%s|Hyde Park Winter Wonderland}, {a:%s|skating at Somerset House}, {a:%s|Christmas at Kew} and {a:%s|the Santa Steam Express} from Victoria.",['ev-london-hyde-park-winter-wonderland','ev-london-skate-at-somerset-house','ev-richmond-christmas-at-kew','ev-london-santa-steam-express'],
  [('ev-london-snowfall-on-the-piazza-covent','watch {a}','the Covent Garden snowfall'),('ev-london-nutcracker-english-national-ballet','see {a}','the ENB Nutcracker'),('ev-richmond-christmas-at-kew','walk {a}','Christmas at Kew')]),
'belfast':("Belfast keeps Christmas close to City Hall. There’s {a:%s|the Belfast Christmas Market}, {a:%s|Santa’s Post Office}, {a:%s|the Gruffalo’s Child trail at Hillsborough} and {a:%s|Christmas evenings at the Ulster Folk Museum}.",['ev-belfast-belfast-christmas-market','ev-belfast-santa-s-post-office','ev-royal-hillsborough-the-gruffalo-s-child-garden-trail','ev-holywood-christmas-evenings-at-the-ulster'],
  [('ev-holywood-christmas-evenings-at-the-ulster','spend an evening at {a}','the Ulster Folk Museum'),('ev-belfast-belfast-christmas-market','share a mulled drink at {a}','the Christmas Market'),('ev-lisburn-lisburn-light-trail-in-castle-gardens','walk {a}','the Lisburn light trail')]),
'glasgow':("Glasgow does Christmas on stage and on the Green. There’s {a:%s|Glasgow’s Winter Wonderland}, {a:%s|Aladdin at the King’s}, {a:%s|The Snaw Queen at the Tron} and {a:%s|Santa’s Galactic Grotto}.",['ev-glasgow-glasgow-s-winter-wonderland-on','ev-glasgow-aladdin','ev-glasgow-the-snaw-queen','ev-glasgow-santa-s-galactic-grotto'],
  [('ev-glasgow-the-snaw-queen','see {a}','The Snaw Queen'),('ev-glasgow-scrooge-the-musical','see {a}','Scrooge at the Armadillo'),('ev-glasgow-glasgow-s-winter-wonderland-on','skate at {a}','Winter Wonderland')]),
'manchester':("Manchester’s Christmas fills the city centre. There’s {a:%s|the Manchester Christmas Markets}, {a:%s|Skate Manchester}, {a:%s|Northern Lights at Heaton Park} and {a:%s|Santa Specials on the East Lancashire Railway}.",['ev-manchester-manchester-christmas-markets','ev-manchester-skate-manchester','ev-manchester-northern-lights-manchester-at-heaton-park','ev-bury-santa-specials'],
  [('ev-manchester-northern-lights-manchester-at-heaton-park','walk {a}','Northern Lights'),('ev-knutsford-yuletide-a-glittering-winter-garden-adventure','walk {a}','Yuletide at Tatton'),('ev-manchester-manchester-christmas-markets','share a drink at {a}','the Christmas Markets')]),
'nottingham':("Nottingham has put on a Christmas panto since 1865. There’s {a:%s|Winter Wonderland on Slab Square}, {a:%s|Jack and the Beanstalk at the Theatre Royal}, {a:%s|Santa at Nottingham Castle} and {a:%s|the Wollaton light trail}.",['ev-nottingham-nottingham-winter-wonderland','ev-nottingham-jack-and-the-beanstalk','ev-nottingham-santa-s-grotto-at-nottingham','ev-nottingham-wollaton-winter-light-trail'],
  [('ev-nottingham-wollaton-winter-light-trail','walk {a}','the Wollaton light trail'),('ev-nottingham-nottingham-winter-wonderland','have a drink at {a}','the Ice Bar'),('ev-nottingham-aladdin','see {a}','Aladdin at the Playhouse')]),
'sheffield':("Sheffield’s Christmas centres on its theatres. There’s {a:%s|the Sheffield Christmas Market}, {a:%s|the Tudor Square ice rink}, {a:%s|Stick Man} and {a:%s|Christmas at Chatsworth}.",['ev-sheffield-sheffield-christmas-market','ev-sheffield-tudor-square-ice-rink','ev-sheffield-stick-man','ev-bakewell-christmas-at-chatsworth-the-12'],
  [('ev-sheffield-singin-in-the-rain','see {a}','Singin’ in the Rain'),('ev-sheffield-sheffield-christmas-market','browse {a}','the Christmas Market'),('ev-sheffield-tudor-square-ice-rink','skate at {a}','Tudor Square')]),
'cardiff':("Cardiff keeps a Welsh Christmas. There’s {a:%s|the Mari Lwyd at St Fagans}, {a:%s|Cardiff’s Winter Wonderland}, {a:%s|Christmas at Bute Park} and {a:%s|Santa at the Castle}.",['ev-cardiff-christmas-traditions-the-mari-lwyd-and','ev-cardiff-cardiff-s-winter-wonderland','ev-cardiff-christmas-at-bute-park','ev-cardiff-visit-santa-at-the-castle'],
  [('ev-cardiff-christmas-at-bute-park','walk {a}','Bute Park'),('ev-cardiff-matilda-the-musical','see {a}','Matilda'),('ev-cardiff-cardiff-s-winter-wonderland','skate at {a}','the Castle rink')]),
'exeter':("Exeter’s Christmas is built around its cathedral. There’s {a:%s|the Cathedral Christmas Market}, {a:%s|Winter Wonderland}, {a:%s|Sleeping Beauty at the Northcott} and {a:%s|the Polar Express at Buckfastleigh}.",['ev-exeter-exeter-cathedral-christmas-market','ev-exeter-exeter-s-winter-wonderland','ev-exeter-sleeping-beauty','ev-buckfastleigh-the-polar-express-train-ride-at'],
  [('ev-farringdon-the-christmas-circus-the-great','see {a}','the Christmas Circus'),('ev-exeter-sleeping-beauty','see {a}','Sleeping Beauty'),('ev-exeter-exeter-s-winter-wonderland','skate at {a}','Winter Wonderland')]),
}
olds=[f'/christmas-events/{c}-uk' for c in H]; news=[f'/united-kingdom-events/{c}/best-christmas-activities' for c in H]
intro=''; coup=''
for c,(h,ids,cp) in H.items():
    hook=h%tuple(sl(c,i) for i in ids)
    for b in ['magic','unforgettable','nestled','boasts','!',' – ',' — ']: assert b not in hook.lower(), (c,b)
    intro+=f'  "/christmas-events/{c}-uk": {{\n    hook: "{hook}",\n  }},\n'
    coup+=f'  "/christmas-events/{c}-uk": [\n'+''.join(f'    ["{sl(c,i)}", "{v}", "{t}"],\n' for i,v,t in cp)+'  ],\n'
f=R+'worker/src/index.js'; s=open(f).read()
a='"/alberta-events/edmonton/best-christmas-activities"]);'; assert s.count(a)==1
s=s.replace(a,'"/alberta-events/edmonton/best-christmas-activities", '+', '.join(json.dumps(n) for n in news)+']);')
a='for (const p of MD_PAGES_CA) MD_PAGES.add(p);\n'; assert s.count(a)==1
s=s.replace(a,a+'/* Dec 6 2026: UK flagships 1 (moved to the united-kingdom-events collection) get the New York format under their old addresses. */\nvar MD_PAGES_UK = '+json.dumps(olds).replace('","','", "')+';\nfor (const p of MD_PAGES_UK) MD_PAGES.add(p);\n')
a='  "/christmas-events/naperville-il": {\n    hook:'; assert s.count(a)==1; s=s.replace(a,intro+a)
a='  "/christmas-events/naperville-il": [\n'; assert s.count(a)==1; s=s.replace(a,coup+a)
open(f,'w').write(s)
w=R+'images-worker/wrangler.toml'; t=open(w).read(); a='  { pattern = "www.rallytakesthetrain.com/alberta-events/*", zone_name = "rallytakesthetrain.com" },\n'
assert t.count(a)==1; t=t.replace(a,a+a.replace('alberta-events','united-kingdom-events')); open(w,'w').write(t)
# SQL
ca=open(R+'tools/moves/canada-1.sql').read()
blk=ca[ca.index('-- Vancouver'):ca.index('-- Toronto')]
out='-- Dec 6 2026: UK flagships 1 move to the united-kingdom-events collection (one run).\n-- Run once, from the repo root:  npx wrangler d1 execute rally-events --remote --file tools/moves/uk-1.sql\n-- Same conflict-safe order as canada-1.sql (Paris pattern). A conflict leaves the old page live and the new row pending.\n\n'
for c in H:
    b=blk.replace('-- Vancouver','-- '+c.title()).replace("'Vancouver'","'"+c.title()+"'")
    b=b.replace('british-columbia-events/vancouver/best-christmas-activities',f'united-kingdom-events/{c}/best-christmas-activities').replace("'british-columbia-events'","'united-kingdom-events'").replace('/christmas-events/vancouver-bc',f'/christmas-events/{c}-uk')
    assert 'vancouver' not in b.lower() and 'british' not in b.lower(); out+=b
tail=ca[ca.index('SELECT',ca.rindex('-- ')):] if 'SELECT path' in ca[ca.rindex('-- '):] else ''
print(repr(ca[-700:]))
open(R+'tools/moves/uk-1.sql','w').write(out)
