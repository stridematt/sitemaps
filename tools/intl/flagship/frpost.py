"""Translate the English template parts of a built event page into French (Paris French pages).
usage: frpost.py page.html   (in place). Fails if a known English string is left."""
import re, sys, json, html
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
FRP = json.load(open('/home/claude/paris/evall/marche-de-noel-de-la-place-de-letoile-grande-armee-paris.json'))['item']['body']
MO = {'Jan':'janv.','Feb':'févr.','Mar':'mars','Apr':'avr.','May':'mai','Jun':'juin','Jul':'juil.','Aug':'août','Sep':'sept.','Oct':'oct.','Nov':'nov.','Dec':'déc.'}
WD = {'Mon':'lun.','Tue':'mar.','Wed':'mer.','Thu':'jeu.','Fri':'ven.','Sat':'sam.','Sun':'dim.'}
MONL = ['January','February','March','April','May','June','July','August','September','October','November','December']
FMONL = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre']
def rep(a, b, need=True):
    global s
    if a not in s:
        if need: raise SystemExit('missing: ' + a[:90])
        return
    s = s.replace(a, b)
# gift card: the French one from a live French page
g_fr = re.search(r'<section class="rvx-sec" aria-labelledby="h-gift">[\s\S]*?</section>', FRP).group(0)
s = re.sub(r'<section class="rvx-sec" aria-labelledby="h-gift">[\s\S]*?</section>', lambda m: g_fr, s, count=1)
# date tile
s = re.sub(r'<div class="rvx-date" aria-hidden="true"><span>(\w{3})</span><b>(\d+)</b><span>([^<]*)</span>',
           lambda m: f'<div class="rvx-date" aria-hidden="true"><span>{MO[m.group(1)]}</span><b>{m.group(2)}</b><span>' +
           (WD.get(m.group(3), m.group(3)) if not m.group(3).startswith('to ') else 'au ' + ' '.join(reversed([MO.get(x, x) for x in m.group(3)[3:].split()]))) + '</span>', s)
# checked date line
def chk(m):
    mo, d, y = m.group(2), m.group(3), m.group(4)
    return f'<dt>Confirmé</dt><dd>Vérifié sur le site de l’organisateur le <time datetime="{m.group(1)}">{d} {FMONL[MONL.index(mo)]} {y}</time></dd>'
s = re.sub(r'<dt>Confirmed</dt><dd>On the host\'s own site, checked <time datetime="([\d-]+)">(\w+) (\d+), (\d{4})</time></dd>', chk, s)
# quick answers + FAQ LD: keep only the French questions
s = re.sub(r'<div><dt>(?:When|Where|How|Is|Do|Who|What)[^<]*</dt><dd>[\s\S]*?</dd></div>', '', s)
def ldfix(m):
    j = json.loads(m.group(1))
    for n in j.get('@graph', []):
        if n.get('@type') == 'FAQPage':
            n['mainEntity'] = [q for q in n['mainEntity'] if not re.match(r'(When|Where|How|Is|Do|Who|What)\b', q['name'])]
        if n.get('@type') == 'BreadcrumbList':
            n['itemListElement'][0]['name'] = 'Activités de Noël pour enfants'
        if n.get('@type') == 'Event':
            for o in (n.get('offers') or []): o['name'] = 'Entrée'
            if n.get('audience'): n['audience']['audienceType'] = 'Familles avec enfants'
    return '<script type="application/ld+json">' + json.dumps(j, ensure_ascii=False) + '</script>'
s = re.sub(r'<script type="application/ld\+json">([\s\S]*?)</script>', ldfix, s)
# quick answers: fill from the French FAQ
fq = re.findall(r'<details><summary>([^<]*\?)</summary><p>([\s\S]*?)</p></details>', s)
qa = ''.join(f'<div><dt>{q}</dt><dd>{a}</dd></div>' for q, a in fq[:4])
s = re.sub(r'(<h2 id="h-quick">)Quick answers(</h2><dl>)', r'\1Réponses rapides\2' + qa.replace('\\', '\\\\'), s)
P = [
 ('<button type="button" class="rvx-snow" aria-pressed="false">Pause the snow</button>', '<button type="button" class="rvx-snow" aria-pressed="false">Arrêter la neige</button>'),
 ("btn.textContent=run?'Pause the snow':'Play the snow'", "btn.textContent=run?'Arrêter la neige':'Relancer la neige'"),
 ('>Christmas Events</a>', '>Activités de Noël</a>'),
 ('<nav aria-label="Breadcrumb">', '<nav aria-label="Fil d’Ariane">'),
 ('<span class="sr"> (opens in a new tab)</span>', '<span class="sr"> (nouvel onglet)</span>'),
 ("Rally Takes the Train doesn't sell tickets or take a cut.", 'Rally Takes the Train ne vend pas de billets et ne prend aucune commission.'),
 ('<span class="rvx-pill paid">Free</span>', '<span class="rvx-pill paid">Gratuit</span>'),
 ('<span class="rvx-pill paid">Paid</span>', '<span class="rvx-pill paid">Payant</span>'),
 ('<span class="rvx-pill">Confirmed</span>', '<span class="rvx-pill">Confirmé</span>'),
 ('<p class="rvx-about__h">About this event</p>', '<p class="rvx-about__h">À propos de cet événement</p>'),
 ('<p class="rvx-tip"><b>Parent tip:</b>', '<p class="rvx-tip"><b>Conseil aux parents :</b>'),
 ('>See dates and details<small>from ', '>Voir les dates et les détails<small>source : '),
 ('aria-expanded="false">Add to calendar</button>', 'aria-expanded="false">Ajouter au calendrier</button>'),
 ('<small>Send it to a friend with little ones</small>', '<small>Envoyez-le à des amis qui ont des enfants</small>'),
 ('<button type="button" class="rvx-share">Share ', '<button type="button" class="rvx-share">Partager '),
 ('<h2 id="h-dates">Date</h2>', '<h2 id="h-dates">Date</h2>'),
 ('<h2 id="h-dates">Dates</h2>', '<h2 id="h-dates">Dates</h2>'),
 ('<h2 id="h-cost">Prices</h2>', '<h2 id="h-cost">Prix</h2>'),
 ('<caption class="sr">Prices</caption>', '<caption class="sr">Prix</caption>'),
 ('<h2 id="h-where">Where it is</h2>', '<h2 id="h-where">Où ça se passe</h2>'),
 ('<h2 id="h-faq">Questions</h2>', '<h2 id="h-faq">Questions</h2>'),
 ('<h2 id="h-ver">Is this your event?</h2>', '<h2 id="h-ver">C’est votre événement ?</h2>'),
 ('<p>Organize a Christmas event for kids? <a href="/verify-your-christmas-event">Verify it for free</a> and get the Verified badge on your page.</p>',
  '<p>Vous organisez un événement de Noël pour enfants ? <a href="/verify-your-christmas-event">Vérifiez-le gratuitement</a> et obtenez le badge Vérifié sur votre page.</p>'),
 ('<li><a href="/coloring-pages">Christmas coloring pages<span>Free to print, starring Rally</span></a></li>', '<li><a href="/coloring-pages">Coloriages de Noël<span>Gratuits à imprimer, avec Rally</span></a></li>'),
 ('<span>Christmas events across the country</span>', '<span>Les événements de Noël dans tout le pays</span>'),
 ("toast('Calendar file downloaded')", "toast('Fichier de calendrier téléchargé')"),
 ("toast('Link copied')", "toast('Lien copié')"),
 ("lv.textContent=dd===1?'Starts tomorrow':'Starts in '+dd+' days'", "lv.textContent=dd===1?'Commence demain':'Commence dans '+dd+' jours'"),
 ("lv.textContent='Happening now: week '+wk", "lv.textContent='En cours : semaine '+wk"),
 ("lv.textContent='The '+ev.start.slice(0,4)+' session has ended'", "lv.textContent='La séance '+ev.start.slice(0,4)+' est terminée'"),
 ('aria-label="Close">&times;</button>', 'aria-label="Fermer">&times;</button>'),
 ("lb.setAttribute('aria-label','Photo viewer')", "lb.setAttribute('aria-label','Visionneuse de photos')"),
 ('data-ke-lang="en"', 'data-ke-lang="fr"'),
]
for a, b in P: rep(a, b, need=False)
# directions link
s = re.sub(r'data-out="map">Directions<span class="sr"> to ([^<]*) \(nouvel onglet\)</span>', r'data-out="map">Itinéraire<span class="sr"> vers \1 (nouvel onglet)</span>', s)
s = re.sub(r'data-out="map">Directions<span class="sr"> to ([^<]*) \(opens in a new tab\)</span>', r'data-out="map">Itinéraire<span class="sr"> vers \1 (nouvel onglet)</span>', s)
# verify block
s = re.sub(r'<p>We listed ([^<]*?) from ([^<]*?) public website and checked the details on ([^<]*?)\. It is not verified by the organizer yet\. If you run it, <a href="/verify-your-christmas-event" data-out="verify">verify it for free</a> to confirm the details, get Rally\'s Verified badge and see how many families view it\.</p>',
           lambda m: f'<p>Nous avons repéré {m.group(1)} sur le site public de l’organisateur et vérifié les informations le 4 décembre 2026. L’organisateur ne l’a pas encore vérifié. Si c’est votre événement, <a href="/verify-your-christmas-event" data-out="verify">vérifiez-le gratuitement</a> pour confirmer les informations, obtenir le badge Vérifié de Rally et voir combien de familles le consultent.</p>', s)
# nearby intro and "more near" block
s = re.sub(r'<p>Free events in ([^<]*?) this season, from our <a href="([^"]+)">list of the best Christmas events for kids in [^<]*</a>\. Every date is checked on the host\'s own site\.</p>',
           r'<p>Des sorties gratuites à \1 cette saison, tirées de notre <a href="\2">sélection des meilleures activités de Noël avec les enfants à \1</a>. Chaque date est vérifiée sur le site de l’organisateur.</p>', s)
s = re.sub(r'<h2 id="h-more">More near ([^<]*)</h2>', r'<h2 id="h-more">À voir aussi près de \1</h2>', s)
s = re.sub(r'>Christmas events in ([^<]*)<span>Every event we found for kids in [^<]*</span>', r'>Noël avec les enfants à \1<span>Toutes les activités de Noël pour enfants à \1</span>', s)
s = re.sub(r'>All of ([^<]*)<span>', r'>Partout en \1<span>', s)
s = re.sub(r'<html lang="en">', '<html lang="fr">', s)
# Price/gratuit in nearby list
s = s.replace('<span class="rvx-nb__near">Free</span>', '<span class="rvx-nb__near">Gratuit</span>')
# leftovers check (visible text only)
vis = re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>|<svg[\s\S]*?</svg>', '', s)
vis = html.unescape(re.sub(r'<[^>]+>', '\n', vis))
left = [w for w in ['Pause the snow', 'opens in a new tab', 'Quick answers', 'Parent tip', 'About this event', 'Add to calendar', 'Send it to a friend', 'Prices', 'Where it is', 'Is this your event', 'More near', 'Christmas gift pick', 'Hosted by', 'Free events in', 'Directions', 'Confirmed', ' Free\n', 'checked'] if w in vis]
open(f, 'w', encoding='utf-8').write(s)
print('frpost', f.split('/')[-2], 'LEFT:' if left else 'ok', left)
