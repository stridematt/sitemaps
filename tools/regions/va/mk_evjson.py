"""Event JSONs (listed-event format) for the new events of a Virginia region guide. Usage: python3 mk_evjson.py reg_br"""
import json, sys, re, html as H, datetime, importlib
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
RM = importlib.import_module(sys.argv[1]); R = RM.R
plain = lambda s: H.unescape(re.sub(r'<[^>]+>', '', s))
MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
MS = [m[:3] for m in MON]; WDL = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
D = datetime.date.fromisoformat
# Dec 9 2026 (Alabama): the state comes from the region module; defaults are Virginia's
ST = R.get('st', 'VA'); SN = R.get('state_name', 'Virginia'); HUB = R.get('state_hub', '/christmas-events/virginia'); TZ = R.get('tz', 'America/New_York')

# Dec 9 2026: titles and descriptions were cut mid-word ("... Wonder Lab 20"); now they drop whole parts or cut at a word
def cut(x, k):
    if len(x) <= k: return x
    y = x[:k]; i = y.rfind('. ')
    if i > 60: return y[:i + 1]
    return x[:k - 1].rsplit(' ', 1)[0].rstrip(',;:.') + '.'
def ttl(n, town):
    for t in (f'{n} 2026 | {town}, {ST}', f'{n} 2026, {town}', f'{n} 2026', n):
        if len(t) <= 60: return t
    return n[:60].rsplit(' ', 1)[0]
def tm(x):
    if not x: return ''
    h, m = map(int, x.split(':')); ap = 'am' if h < 12 else 'pm'; h = h % 12 or 12
    return f'{h}{":%02d" % m if m else ""} {ap}'
def longd(d): x = D(d); return f'{WDL[x.weekday()]}, {MON[x.month - 1]} {x.day}, {x.year}'
def shortd(d): x = D(d); return f'{MS[x.month - 1]} {x.day}'
TODAY = '2026-12-09'
ALL = [e for e in RM.E if max((x[3] or x[0]) for x in e['d']) >= TODAY]
for e in ALL:
    if not e.get('new'): continue
    n = plain(e['n']); host, hurl = e['host']; d0 = e['d'][0]; dl = e['d'][-1]
    start, end = d0[0], (dl[3] or dl[0])
    when_short = shortd(start) + (f' to {shortd(end)}' if end != start else '')
    if 1 < len({x[0] for x in e['d']}) <= 7 and not d0[3]: when_short = shortd(start) + f' ({len({x[0] for x in e["d"]})} dates)'
    free = e['free']; cost = plain(e['cost'])
    rows = []
    for x in e['d']:
        if x[3]: rows.append([f'{MON[D(x[0]).month - 1]} {D(x[0]).day}, {x[0][:4]} to {MON[D(x[3]).month - 1]} {D(x[3]).day}, {x[3][:4]}', (f'From {tm(x[1])}' + (f' to {tm(x[2])}' if x[2] else '')) if x[1] else "Days and hours are on the host's site"])
        else: rows.append([longd(x[0]), (tm(x[1]) + (f' to {tm(x[2])}' if x[2] else '')) if x[1] else "Time is on the host's site"])
    reg = 'required' in e['signup'].lower() or 'ticket' in e['signup'].lower() or 'reserve' in e['signup'].lower()
    signup = 'Required ahead of time' if reg else ('Not needed' if e['signup'] == 'No sign-up' else 'Check the host&rsquo;s page')
    others = [x for x in ALL if x is not e and x['town'] == e['town']][:3] or [x for x in ALL if x is not e][:3]
    near = [{'url': f'/christmas-events/{x["slug"]}', 'tag': x['tag'], 'name': plain(x['n']), 'when': shortd(max(x['d'][0][0], TODAY) if x['d'][0][3] else x['d'][0][0]), 'where': x['town'], 'near': 'Free' if x['free'] else 'Tickets'} for x in others]
    about = [plain(p) for p in e['body']]
    faq = [[f'When is {n} in 2026?', plain(e['when']) + '.'], [f'Where is {n}?', f'{plain(e["venue"])}, {plain(e["street"])}, {e["loc"]}, {ST} {e["zip"]}.'],
           [f'How much does {n} cost?', cost + '.'], [f'What ages is {n} for?', plain(e['ages']) + '.'],
           [f'Do you need to sign up for {n}?', f'Sign-up: {plain(signup).lower()}. Details are on {plain(host)}&rsquo;s page, linked on this page.']]
    j = {'slug': e['slug'], 'status': 'listed', 'plan': 'free', 'checked': '2026-12-08', 'published': '2026-12-09', 'lang': 'en-US', 'source_card': e.get('id', ''),
         'survey': {'event_name': n, 'start_date': start, 'end_date': end, 'start_time': d0[1], 'end_time': d0[2], 'timezone': TZ, 'website': hurl, 'ticket_link': e['src'],
                    'venue_name': plain(e['venue']), 'venue_city': e['loc'], 'venue_state': ST, 'venue_country': 'United States', 'cost': 'Free' if free else ('Paid' if re.search(r'\$\d', cost) else ''),   # Dec 9 2026: no Paid pill or free=false where the host lists no price
                    'currency': 'USD',
                    'availability': 'Available', 'audience': 'Families with kids', 'languages': 'English', 'organizer_name': plain(host), 'public_contact': '', 'phone': ''},
         'page': {'h1': n, 'title': ttl(n, e['town']), 'description': cut(f'{n}: {when_short}, {plain(e["venue"])}, {e["loc"]}, {ST}. {cost}.', 155),
                  'where_short': f'{plain(e["venue"])}, {e["loc"]}', 'when_long': plain(e['when']), 'when_short': when_short, 'cost_short': cost, 'ages_short': plain(e['ages']),
                  'about': about, 'ld_description': ' '.join(about), 'schedule_note': f'Dates and times come from {plain(host)}&rsquo;s own page, checked December 8, 2026. Check there before you go, since hosts sometimes change plans.'.replace('&rsquo;', "'"),
                  'price_rows': [['Admission', cost]], 'price_note': f"Prices are set by {plain(host)} and can change. Rally Takes the Train doesn't sell tickets.",
                  'locations': [{'area': plain(e['venue']), 'name': plain(e['venue']), 'street': plain(e['street']), 'city': e['loc'], 'zip': e['zip'], 'geo': [e['lat'], e['lng']]}], 'locations_note': '',
                  'tip': plain(e['tip']), 'faq': [[a, b.replace('&rsquo;', "'")] for a, b in faq],
                  'cities': [{'name': R['name'], 'url': R['path'], 'primary': True}], 'state': {'name': SN, 'url': HUB},
                  'filter': {'ty': e['ty'], 'fl': e.get('fl', 'free' if free else ''), 'town': e['town']}, 'hero_sub': about[0].split('. ')[0] + '.',
                  'card': {'tag': e['tag'], 'date_badge': [MS[D(start).month - 1], str(D(start).day), (f'to {shortd(end)}' if end != start else WDL[D(start).weekday()][:3])],
                           'when': plain(e['when']), 'where': f'{plain(e["venue"])}, {e["loc"]}', 'cost': cost, 'ages': plain(e['ages']), 'link_small': 'dates, prices and directions'},
                  'eyebrow': f'Christmas event · {e["town"]}, {ST}', 'hero_chips': [when_short, "Confirmed on the host's site"], 'by': f'Hosted by {plain(host)}.', 'card_pills': [e['tag']],
                  'facts2': [['when', plain(e['when']), f'{len(rows)} dates listed below' if len(rows) > 1 else ''], ['where', plain(e['venue']), f'{plain(e["street"])}, {e["loc"]}'], ['cost', cost, ''], ['ages', plain(e['ages']), '']],
                  'table': [['Host', plain(host)], ['Sign-up', plain(signup)]], 'register_label': 'See dates and details', 'booking_line': f'Details and any sign-up are with {plain(host)}.',
                  'organizer_url': hurl, 'dates_list': rows, 'kids_do': [], 'on_site': [], 'nearby_events': near, 'nearby_h': f'More Christmas events {R["in"]}',
                  'quick': [[a, b.replace('&rsquo;', "'")] for a, b in faq] + [[f'Who runs {n}?', f"{n} is hosted by {plain(host)}. Rally Takes the Train checked these details on the host's own page on December 8, 2026."]],
                  'quick_missing': ['parking'],
                  'ld_extra': {**({'isAccessibleForFree': True, 'offers': {'@type': 'Offer', 'price': 0, 'priceCurrency': 'USD', 'url': e['src'], 'availability': 'https://schema.org/InStock'}} if free else {}),
                               'sameAs': e['src'], 'location': None} }}
    j['page']['ld_extra'].pop('location')
    pr = re.findall(r'\$(\d+)', cost)
    if not free and pr: j['page']['ld_extra']['offers'] = {'@type': 'AggregateOffer', 'lowPrice': min(map(int, pr)), 'highPrice': max(map(int, pr)), 'priceCurrency': 'USD', 'url': e['src'], 'availability': 'https://schema.org/InStock'}
    json.dump(j, open(__import__('os').path.join(R.get('evdir') or __import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)), 'events'), e['slug'] + '.json'), 'w'), indent=1, ensure_ascii=False)   # evdir: another state's folder
    print(e['slug'])
