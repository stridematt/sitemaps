"""Rewrite conv_intl event JSON (German content, English template fields) into German page fields."""
import json, sys, glob, re, datetime
sys.path.insert(0, '/home/claude/fra')
from fcard import slugify
MOL = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember']
MO = ['Jan.','Feb.','März','Apr.','Mai','Juni','Juli','Aug.','Sept.','Okt.','Nov.','Dez.']
WD = ['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag']
SLUG = {o['key']: o['slug'] for o in json.load(open('/home/claude/fra/de_cards_new.json'))}
CID = {o['cid']: o['slug'] for o in json.load(open('/home/claude/fra/de_cards_new.json'))}
def D(s): return datetime.date.fromisoformat(s)
def dlong(s): d = D(s); return f'{WD[d.weekday()]}, {d.day}. {MOL[d.month-1]} {d.year}'
for f in glob.glob(sys.argv[1] + '/*.json'):
    j = json.load(open(f)); s = j['survey']; p = j['page']
    h1 = p['h1']; town = s['venue_city']; org = s['organizer_name']
    j['slug'] = CID[j['card_id']]; j['lang'] = 'de-DE'; s['languages'] = 'Deutsch'
    sd, ed = s['start_date'], s['end_date']
    ws = f'{D(sd).day}. {MO[D(sd).month-1]} bis {D(ed).day}. {MO[D(ed).month-1]}' if sd != ed else f'{D(sd).day}. {MO[D(sd).month-1]}'
    p['title'] = f'{h1} 2026' if len(h1) <= 50 else h1[:58]
    if len(p['title']) <= 50 and town not in p['title']: p['title'] += f' | {town}'
    p['description'] = (f'{h1} in {town}: {ws}. {p["cost_short"]}. Termine, Anfahrt und Tipps für Eltern.')[:158]
    p['when_short'] = ws
    p['eyebrow'] = f'{p["card"]["tag"]} · {town}'
    p['hero_chips'] = [ws] + ([p['cost_short']] if len(p['cost_short']) <= 28 else []) + ([p['ages_short']] if p['ages_short'] and len(p['ages_short']) <= 28 else []) + ['Beim Veranstalter geprüft']
    p['by'] = f'Veranstalter: {org}' + ('' if org.endswith('.') else '.')
    p['booking_line'] = f'Details und eine eventuelle Anmeldung gibt es beim Veranstalter ({org}).'
    p['schedule_note'] = f'Termine und Uhrzeiten stammen vom Veranstalter ({org}). Schaut vor dem Besuch bitte noch einmal dort nach, es kann sich kurzfristig etwas ändern.'
    p['price_note'] = f'Die Preise legt der Veranstalter ({org}) fest, sie können sich ändern. Rally Takes the Train verkauft keine Tickets.'
    p['price_rows'] = [['Eintritt', p['cost_short']]]
    p['register_label'] = 'Termine und Details'
    p['table'] = [['Veranstalter', org]] + [['Anmeldung', r[1]] for r in p['table'] if r[0] == 'Sign-up']
    p['dates_list'] = [[f'{dlong(sd)} bis {dlong(ed)}' if sd != ed else dlong(sd), 'Tage und Uhrzeiten beim Veranstalter']]
    p['facts2'] = [['when', p['when_long'], ''], ['where', p['locations'][0]['name'], ', '.join(x for x in [p['locations'][0]['street'], town] if x)],
                   ['cost', p['cost_short'], ''], ['ages', p['ages_short'], '']]
    for l in p['locations']:
        if l.get('note'): l['note'] = 'Genauer Ort auf der Seite des Veranstalters'
    loc = p['locations'][0]
    p['faq'] = [[f'Wann ist {h1} 2026?', p['when_long'] + '.'],
                [f'Wo findet {h1} statt?', ', '.join(x for x in [loc['name'], loc['street'], (loc['zip'] + ' ' + town).strip()] if x) + '.'],
                [f'Was kostet {h1}?', p['cost_short'].rstrip('.') + '.'],
                [f'Für welches Alter ist {h1}?', p['ages_short'].rstrip('.') + '.']]
    p['cities'] = [{'name': 'Frankfurt', 'url': '/weihnachten-mit-kindern/frankfurt', 'primary': True}]
    p['state'] = {'name': 'Deutschland', 'url': '/christmas-events/weihnachten-mit-kindern-deutschland'}
    p['intl']['lang'] = 'de'
    p['card']['when'] = p['when_long']; p['card']['link_small'] = 'Termine, Preise und Anfahrt'
    p['nearby_h'] = 'Weitere kostenlose Weihnachtstermine in Frankfurt'
    NB = [('/christmas-events/frankfurter-weihnachtsmarkt-de', 'Weihnachtsmarkt', 'Frankfurter Weihnachtsmarkt', '23. Nov. bis 22. Dez.'),
          ('/christmas-events/frankfurter-kinder-weihnachtsmarkt-de', 'Weihnachtsmarkt', 'Frankfurter Kinder-Weihnachtsmarkt', '23. Nov. bis 22. Dez.'),
          ('/christmas-events/nikolausbesuch-auf-der-buehne-roemerberg-frankfurt-de', 'Nikolaus', 'Nikolausbesuch auf der Bühne Römerberg', '6. Dez.')]
    p['nearby_events'] = [{'url': u, 'tag': t, 'name': n, 'when': w, 'where': 'Frankfurt', 'near': 'Kostenlos'} for u, t, n, w in NB if n != h1][:3]
    json.dump(j, open(f, 'w'), ensure_ascii=False, indent=1)
    print('de', j['slug'])
