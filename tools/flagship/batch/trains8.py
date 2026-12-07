import json,sys
t=json.load(open('/home/claude/stridematt/sitemaps/tools/trains/trains.json'))
by={x.get('id'):x for x in t['trains']}
for slug in sys.argv[1:]:
    print('==',slug)
    for tid,mi in t['city_near'].get('/christmas-events/'+slug,[]):
        x=by.get(tid,{})
        print(' ',mi,'mi |',tid,'|',x.get('name'),'|',x.get('town'),x.get('state'),'|',x.get('page'),'| sold_out:',x.get('sold_out'),'few:',x.get('few_left'),'|',x.get('dates') or x.get('season') or '','|',(x.get('price') or '')[:60] if isinstance(x.get('price'),str) else x.get('price'))
