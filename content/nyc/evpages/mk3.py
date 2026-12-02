import json, re, copy, sys
sys.path.insert(0,'/home/claude/nyc')
src=open('/home/claude/nyc/plan_build.py').read()
# pull the three card dicts by exec'ing CARDS
ns={}; exec(src.split('def ev_url')[0], ns)
C={c['slug']:c for c in ns['CARDS']}
T=json.load(open('events/lightscape-brooklyn-ny.json'))
NYC={"name":"New York City","url":"/new-york-events/new-york-city/best-christmas-activities","primary":True}
MON=["January","February","March","April","May","June","July","August","September","October","November","December"]
def nd(s): y,m,d=map(int,s.split('-')); return f"{MON[m-1]} {d}, {y}"
NEAR=[{"url":"/christmas-events/the-origami-holiday-tree-new-york-ny","tag":"Holiday event","name":"The Origami Holiday Tree","when":"Nov 23 to Jan 15","where":"New York","near":"Free"},
      {"url":"/christmas-events/lightscape-brooklyn-ny","tag":"Holiday lights","name":"Lightscape","when":"Nov 20 to Jan 3","where":"Brooklyn","near":"Ticketed"},
      {"url":"/christmas-events/dyker-heights-christmas-lights-tour-brooklyn-ny","tag":"Holiday lights","name":"Dyker Heights Christmas Lights","when":"Dec","where":"Brooklyn","near":"Free"}]
SPEC={
 'union-square-holiday-market':dict(slug='union-square-holiday-market-new-york-ny',when_short='Nov 12 to Dec 24',street='Broadway and E 14th St',
   hours='Sunday to Wednesday 11 am to 8 pm, Thursday and Friday 11 am to 9 pm, Saturday 10 am to 9 pm',ty='market food',
   title='Union Square Holiday Market 2026 | NYC',desc='Union Square Holiday Market 2026: Nov 12 to Dec 24, Union Square Park, Manhattan. Free to walk, about 200 vendors.'),
 'columbus-circle-holiday-market':dict(slug='columbus-circle-holiday-market-new-york-ny',when_short='Dec 1 to Dec 31',street='Central Park West and W 59th St',
   hours='Monday to Thursday 11 am to 7 pm, Friday to Sunday 10 am to 8 pm',ty='market food',
   title='Columbus Circle Holiday Market 2026 | NYC',desc='Columbus Circle Holiday Market 2026: Dec 1 to 31 at the southwest corner of Central Park. Free to walk, gifts and food.'),
 'saks-fifth-avenue-holiday-light-show-and-windows':dict(slug='saks-fifth-avenue-holiday-light-show-and-windows-new-york-ny',when_short='Nightly from Nov 23',street='611 Fifth Ave',
   hours='Nightly after dark; Saks hasn’t published this season’s showtimes',ty='lights',
   title='Saks Fifth Avenue Light Show and Windows 2026 | NYC',desc='Saks Fifth Avenue holiday light show and windows 2026: nightly from Nov 23 at 611 Fifth Ave, across from Rockefeller Center. Free.'),
}
for k,s in SPEC.items():
    c=C[k]; e=copy.deepcopy(T); p=e['page']; sv=e['survey']
    st,en=c['cal'][0][0],c['cal'][0][3] or c['cal'][0][0]
    e.update(slug=s['slug'],checked='2026-12-02',published='2026-12-02',source_card='ev-new-york-'+k)
    sv.update(event_name=c['name'],start_date=st,end_date=en,website=c['host'][1],ticket_link=c['host'][1],venue_name=c['place'],venue_city='New York',cost='Free',organizer_name=c['host'][0])
    where_short=f"{c['place']}, Manhattan"
    p.update(h1=c['name'],title=s['title'],description=s['desc'],where_short=where_short,when_long=c['when'],when_short=s['when_short'],
      cost_short='Free',ages_short='All ages',about=c['paras'],ld_description=' '.join(c['paras']),
      schedule_note=f"Dates and times come from {c['host'][0]}'s own site. Check there before you go, since hosts sometimes change plans.",
      price_rows=[['Admission',c['cost']]],price_note=f"Rally Takes the Train doesn't sell tickets.",
      locations=[{"area":c['place'],"name":c['place'],"street":s['street'],"city":"New York","zip":c['postal']}],
      tip=c['tip'],
      faq=[[f"When is {c['name']} in 2026?",c['when']+'.'],[f"Where is {c['name']}?",c['where']+'.'],[f"How much does {c['name']} cost?",c['cost']+'.']],
      cities=[NYC],filter={"ty":s['ty'],"fl":c['fl'],"town":"New York"},hero_sub=c['paras'][0].split('. ')[0]+'.',
      eyebrow='Christmas event · New York, NY',hero_chips=[s['when_short'],'Free','Confirmed on the host\'s site'],by=f"Hosted by {c['host'][0]}.",
      card_pills=[c['tag']],
      facts2=[["when",c['when'].split(';')[0],s['hours']],["where",c['place'],f"{s['street']}, New York"],["cost","Free",c['cost']]],
      table=[["Host",c['host'][0]]],booking_line=f"Details are with {c['host'][0]}.",organizer_url=c['host'][1],
      dates_list=[[f"{nd(st)} to {nd(en)}",s['hours']]],nearby_events=NEAR,nearby_h="More free Christmas events around New York City",
      quick=[[f"When is {c['name']} in 2026?",f"{c['name']} runs {c['when']}."],
             [f"Where is {c['name']}?",f"{c['name']} is at {c['where']}."],
             [f"How much does {c['name']} cost?",c['cost']+". Rally Takes the Train doesn't sell tickets."],
             [f"Is {c['name']} good for kids?",f"Yes. {c['name']} is for all ages. "+c['tip']],
             [f"Who runs {c['name']}?",f"{c['name']} is run by {c['host'][0]}. Rally Takes the Train checked these details on {c['host'][0]}'s own website on December 2, 2026. Check there before you go, since hosts sometimes change plans."]],
      ld_extra={"sameAs":c['host'][1],"offers":{"@type":"Offer","url":c['host'][1],"price":0,"priceCurrency":"USD","availability":"https://schema.org/InStock"},"isAccessibleForFree":True})
    p['card'].update(tag=c['tag'],date_badge=list(c['xt']),when=c['when'],where=where_short,cost='Free',ages='All ages')
    p['state']={"name":"New York","url":"/christmas-events/new-york"}
    json.dump(e,open(f"events/{s['slug']}.json",'w'),ensure_ascii=False,indent=1)
    print(s['slug'])
