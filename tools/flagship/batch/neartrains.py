import json,sys,math
T=json.load(open('/home/claude/sitemaps/tools/trains/trains.json'))
by={t['id']:t for t in T['trains']}
s=sys.argv[1]
near=T['city_near'].get('/christmas-events/'+s,[])
for tid,mi in near[:int(sys.argv[2]) if len(sys.argv)>2 else 5]:
    t=by[tid]
    print(f"{mi}mi | {t['page']} | {t['name']} | {t['town']} {t['st']} | {t['start']}..{t['end']} | {t['season'][:120]} | {t['price'][:110]} | {t['length']} | museum={t['museum']} | sold_out={t['sold_out']} | {t['tickets'][:140]}")
print('guide', T['state_links'].get(by[near[0][0]]['state'],{}).get('events') if near else '')
