"""Rewrite conv_intl event JSON (French content, English template fields) into French page fields."""
import json, sys, glob, re, datetime, unicodedata
MOL = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre']
MO = ['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.']
WD = ['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche']
def slugify(s):
    s = unicodedata.normalize('NFKD', s.replace('’', '').replace("'", '')).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'-+', '-', re.sub(r'[^a-z0-9]+', '-', s)).strip('-')
def D(s): return datetime.date.fromisoformat(s)
def dlong(s): d = D(s); return f'{WD[d.weekday()]} {d.day if d.day>1 else "1er"} {MOL[d.month-1]} {d.year}'
def de(org):  # "de Le X" -> "du X" etc.
    for a, b in (('Le ', 'du '), ('La ', 'de la '), ('Les ', 'des ')):
        if org.startswith(a): return b + org[len(a):]
    return ('d’' if org[:1].lower() in 'aeiouéèhâ' else 'de ') + org
def fr_time(t):
    h, m = t.split(':'); return f'{int(h)} h' + (f' {m}' if m != '00' else '')
for f in glob.glob(sys.argv[1] + '/*.json'):
    j = json.load(open(f)); s = j['survey']; p = j['page']
    h1 = p['h1']; town = s['venue_city']; org = s['organizer_name']
    slug = slugify(h1); ts = slugify(town)
    slug = slug if ts in slug else f'{slug}-{ts}'
    j['slug'] = slug; j['lang'] = 'fr-FR'; s['languages'] = 'Français'
    sd, ed = s['start_date'], s['end_date']
    ws = f'du {D(sd).day} {MO[D(sd).month-1]} au {D(ed).day} {MO[D(ed).month-1]}' if sd != ed else f'le {D(sd).day} {MO[D(sd).month-1]}'
    p['title'] = f'{h1} 2026' if len(h1) <= 50 else h1[:58]
    if len(p['title']) <= 52: p['title'] += f' | {town}'
    p['description'] = (f'{h1} à {town} : {ws}. {p["cost_short"]}. Dates, accès et conseils aux parents.')[:158]
    p['when_short'] = ws
    p['eyebrow'] = f'{p["card"]["tag"]} · {town}'
    p['hero_chips'] = [ws] + ([p['cost_short']] if len(p['cost_short']) <= 28 else []) + ([p['ages_short']] if p['ages_short'] and len(p['ages_short']) <= 28 else []) + ['Confirmé sur le site de l’organisateur']
    p['by'] = f'Organisé par {org}.'
    p['booking_line'] = f'Les détails et l’éventuelle inscription se font auprès {de(org)}.'
    p['schedule_note'] = f'Les dates et horaires proviennent du site {de(org)}. Vérifiez avant de partir, car les organisateurs modifient parfois leurs plans.'
    p['price_note'] = f'Les prix sont fixés par {org} et peuvent changer. Rally Takes the Train ne vend pas de billets.'
    p['price_rows'] = [['Entrée', p['cost_short']]]
    p['register_label'] = 'Voir les dates et les détails'
    p['table'] = [['Organisateur', org]] + [['Inscription', r[1]] for r in p['table'] if r[0] == 'Sign-up']
    rows = []
    for r in p['dates_list']:
        pass
    st, et = s.get('start_time'), s.get('end_time')
    hours = (f'de {fr_time(st)} à {fr_time(et)}' if st and et else '') if False else ''
    p['dates_list'] = [[f'Du {dlong(sd)} au {dlong(ed)}' if sd != ed else dlong(sd).capitalize(), 'Jours et horaires sur le site de l’organisateur']]
    p['facts2'] = [['when', p['when_long'], ''], ['where', p['locations'][0]['name'], ', '.join(x for x in [p['locations'][0]['street'], town] if x)],
                   ['cost', p['cost_short'], ''], ['ages', p['ages_short'], '']]
    for l in p['locations']:
        if l.get('note'): l['note'] = 'Voir le site de l’organisateur pour l’emplacement exact'
    p['faq'] = [[f'Quand a lieu {h1} en 2026 ?', p['when_long'] + '.'],
                [f'Où se déroule {h1} ?', ', '.join(x for x in [p['locations'][0]['name'], p['locations'][0]['street'], (p['locations'][0]['zip'] + ' ' + town).strip()] if x) + '.'],
                [f'Combien coûte {h1} ?', p['cost_short'].rstrip('.') + '.'],
                [f'Pour quel âge est {h1} ?', p['ages_short'].rstrip('.') + '.']]
    p['cities'] = [{'name': 'Paris', 'url': '/noel-avec-les-enfants/paris', 'primary': True}]
    p['state'] = {'name': 'France', 'url': '/christmas-events/noel-avec-les-enfants-france'}
    p['intl']['lang'] = 'fr'
    p['card']['when'] = p['when_long']; p['card']['link_small'] = 'dates, prix et itinéraire'
    p['nearby_h'] = 'D’autres sorties de Noël gratuites à Paris'
    NB = [('/christmas-events/marche-de-noel-des-tuileries-paris', 'Marché de Noël', 'Marché de Noël des Tuileries', 'du 14 nov. au 3 janv.'),
          ('/christmas-events/marche-de-noel-de-notre-dame-paris', 'Marché de Noël', 'Marché de Noël de Notre-Dame', 'du 26 nov. au 27 déc.'),
          ('/christmas-events/marche-de-noel-des-champs-elysees-paris', 'Marché de Noël', 'Marché de Noël des Champs-Élysées', 'du 22 nov. au 4 janv.'),
          ('/christmas-events/marche-de-noel-au-pied-de-la-tour-eiffel-paris', 'Marché de Noël', 'Marché de Noël au pied de la tour Eiffel', 'du 5 déc. au 3 janv.')]
    p['nearby_events'] = [{'url': u, 'tag': t, 'name': n, 'when': w, 'where': 'Paris', 'near': 'Gratuit'} for u, t, n, w in NB if n != h1][:3]
    json.dump(j, open(f, 'w'), ensure_ascii=False, indent=1)
    print('fr', slug)
