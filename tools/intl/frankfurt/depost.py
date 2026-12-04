"""Translate the English template parts of a built event page into German (Frankfurt German pages).
usage: depost.py page.html   (in place). Strings match the live German event pages."""
import re, sys, json, html
f = sys.argv[1]; s = open(f, encoding='utf-8').read()
DEP = open('/home/claude/fra/deref/zoo_body.html', encoding='utf-8').read()
MO = {'Jan':'Jan.','Feb':'Feb.','Mar':'März','Apr':'Apr.','May':'Mai','Jun':'Juni','Jul':'Juli','Aug':'Aug.','Sep':'Sept.','Oct':'Okt.','Nov':'Nov.','Dec':'Dez.'}
WD = {'Mon':'Mo.','Tue':'Di.','Wed':'Mi.','Thu':'Do.','Fri':'Fr.','Sat':'Sa.','Sun':'So.'}
MONL = ['January','February','March','April','May','June','July','August','September','October','November','December']
DMONL = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember']
def rep(a, b):
    global s
    s = s.replace(a, b)
g = re.search(r'<section class="rvx-sec" aria-labelledby="h-gift">[\s\S]*?</section>', DEP).group(0)
s = re.sub(r'<section class="rvx-sec" aria-labelledby="h-gift">[\s\S]*?</section>', lambda m: g, s, count=1)
s = re.sub(r'<div class="rvx-date" aria-hidden="true"><span>(\w{3})</span><b>(\d+)</b><span>([^<]*)</span>',
           lambda m: f'<div class="rvx-date" aria-hidden="true"><span>{MO[m.group(1)]}</span><b>{m.group(2)}</b><span>' +
           (WD.get(m.group(3), m.group(3)) if not m.group(3).startswith('to ') else 'bis ' + (lambda p: f'{p[1]}. {MO.get(p[0], p[0])}' if len(p) == 2 else f'{p[0]}.')(m.group(3)[3:].split())) + '</span>', s)
def chk(m):
    return f'<dt>Geprüft</dt><dd>am <time datetime="{m.group(1)}">{m.group(3)}. {DMONL[MONL.index(m.group(2))]} {m.group(4)}</time> auf der Seite des Veranstalters</dd>'
s = re.sub(r'<dt>Confirmed</dt><dd>On the host\'s own site, checked <time datetime="([\d-]+)">(\w+) (\d+), (\d{4})</time></dd>', chk, s)
s = re.sub(r'<div><dt>(?:When|Where|How|Is|Do|Who|What)[^<]*</dt><dd>[\s\S]*?</dd></div>', '', s)
def ldfix(m):
    j = json.loads(m.group(1))
    for n in j.get('@graph', []):
        if n.get('@type') == 'FAQPage':
            n['mainEntity'] = [q for q in n['mainEntity'] if not re.match(r'(When|Where|How|Is|Do|Who|What)\b', q['name'])]
        if n.get('@type') == 'BreadcrumbList':
            n['itemListElement'][0]['name'] = 'Weihnachtstermine'
        if n.get('@type') == 'Event':
            offs = n.get('offers') or []
            for o in (offs if isinstance(offs, list) else [offs]):
                if isinstance(o, dict): o['name'] = 'Eintritt'
            if n.get('audience'): n['audience']['audienceType'] = 'Familien mit Kindern'
    return '<script type="application/ld+json">' + json.dumps(j, ensure_ascii=False) + '</script>'
s = re.sub(r'<script type="application/ld\+json">([\s\S]*?)</script>', ldfix, s)
fq = re.findall(r'<details><summary>([^<]*\?)</summary><p>([\s\S]*?)</p></details>', s)
qa = ''.join(f'<div><dt>{q}</dt><dd>{a}</dd></div>' for q, a in fq[:4])
s = re.sub(r'(<h2 id="h-quick">)Quick answers(</h2><dl>)', r'\1Fragen und Antworten\2' + qa.replace('\\', '\\\\'), s)
P = [
 ('<button type="button" class="rvx-snow" aria-pressed="false">Pause the snow</button>', '<button type="button" class="rvx-snow" aria-pressed="false">Schneefall ausschalten</button>'),
 ("btn.textContent=run?'Pause the snow':'Play the snow'", "btn.textContent=run?'Schneefall ausschalten':'Schneefall einschalten'"),
 ('>Christmas Events</a>', '>Weihnachtstermine</a>'),
 ('<nav aria-label="Breadcrumb">', '<nav aria-label="Navigationspfad">'),
 ('<span class="sr"> (opens in a new tab)</span>', '<span class="sr"> (öffnet in einem neuen Tab)</span>'),
 ("Rally Takes the Train doesn't sell tickets or take a cut.", 'Rally Takes the Train verkauft keine Tickets und verdient nichts daran.'),
 ('<span class="rvx-pill paid">Free</span>', '<span class="rvx-pill paid">Kostenlos</span>'),
 ('<span class="rvx-pill paid">Paid</span>', '<span class="rvx-pill paid">Kostenpflichtig</span>'),
 ('<span class="rvx-pill">Confirmed</span>', '<span class="rvx-pill">Geprüft</span>'),
 ('<p class="rvx-about__h">About this event</p>', '<p class="rvx-about__h">Über diese Veranstaltung</p>'),
 ('<p class="rvx-tip"><b>Parent tip:</b>', '<p class="rvx-tip"><b>Tipp für Eltern:</b>'),
 ('>See dates and details<small>from ', '>Termine und Details<small>bei '),
 ('aria-expanded="false">Add to calendar</button>', 'aria-expanded="false">In den Kalender eintragen</button>'),
 ('<small>Send it to a friend with little ones</small>', '<small>An Freunde mit kleinen Kindern schicken</small>'),
 ('<h2 id="h-dates">Date</h2>', '<h2 id="h-dates">Termin</h2>'),
 ('<h2 id="h-dates">Dates</h2>', '<h2 id="h-dates">Termine</h2>'),
 ('<h2 id="h-cost">Prices</h2>', '<h2 id="h-cost">Preise</h2>'),
 ('<caption class="sr">Prices</caption>', '<caption class="sr">Preise</caption>'),
 ('<h2 id="h-where">Where it is</h2>', '<h2 id="h-where">So findet ihr hin</h2>'),
 ('<h2 id="h-faq">Questions</h2>', '<h2 id="h-faq">Fragen</h2>'),
 ('<h2 id="h-ver">Is this your event?</h2>', '<h2 id="h-ver">Ist das eure Veranstaltung?</h2>'),
 ('<p>Organize a Christmas event for kids? <a href="/verify-your-christmas-event">Verify it for free</a> and get the Verified badge on your page.</p>',
  '<p>Für Veranstalter von Weihnachtsangeboten für Kinder: <a href="/verify-your-christmas-event">Verifiziert euren Eintrag kostenlos</a> und bekommt das Verified-Abzeichen.</p>'),
 ('<li><a href="/coloring-pages">Christmas coloring pages<span>Free to print, starring Rally</span></a></li>', '<li><a href="/coloring-pages">Weihnachtliche Ausmalbilder<span>Kostenlos zum Ausdrucken, mit Rally</span></a></li>'),
 ('<span>Christmas events across the country</span>', '<span>Weihnachtstermine für Kinder im ganzen Land</span>'),
 ("toast('Calendar file downloaded')", "toast('Kalenderdatei heruntergeladen')"),
 ("toast('Link copied')", "toast('Link kopiert')"),
 ("lv.textContent=dd===1?'Starts tomorrow':'Starts in '+dd+' days'", "lv.textContent=dd===1?'Beginnt morgen':'Beginnt in '+dd+' Tagen'"),
 ("lv.textContent='Happening now: week '+wk", "lv.textContent='Läuft gerade: Woche '+wk"),
 ("lv.textContent='The '+ev.start.slice(0,4)+' session has ended'", "lv.textContent='Die Saison '+ev.start.slice(0,4)+' ist vorbei'"),
 ('aria-label="Close">&times;</button>', 'aria-label="Schließen">&times;</button>'),
 ("lb.setAttribute('aria-label','Photo viewer')", "lb.setAttribute('aria-label','Fotoansicht')"),
 ('data-ke-lang="en"', 'data-ke-lang="de"'),
]
for a, b in P: rep(a, b)
s = re.sub(r'<button type="button" class="rvx-share">Share ([^<]*)', r'<button type="button" class="rvx-share">„\1“ teilen', s)
s = re.sub(r'data-out="map">Directions<span class="sr"> to ([^<]*) \((?:öffnet in einem neuen Tab|opens in a new tab)\)</span>', r'data-out="map">Route planen<span class="sr">: \1 (öffnet in einem neuen Tab)</span>', s)
s = re.sub(r'<p>We listed ([^<]*?) from ([^<]*?) public website and checked the details on ([^<]*?)\. It is not verified by the organizer yet\. If you run it, <a href="/verify-your-christmas-event" data-out="verify">verify it for free</a>([^<]*)</p>',
           lambda m: f'<p>Wir haben die Angaben zur Veranstaltung „{m.group(1)}“ am 4. Dezember 2026 auf der Seite des Veranstalters geprüft und übernommen. Der Veranstalter hat den Eintrag noch nicht selbst bestätigt. Wenn ihr die Veranstaltung organisiert, könnt ihr sie <a href="/verify-your-christmas-event" data-out="verify">kostenlos verifizieren</a>: Ihr bestätigt die Angaben, bekommt Rallys Verified-Abzeichen und seht, wie viele Familien euren Eintrag aufrufen.</p>', s)
s = re.sub(r'<p>Free events in ([^<]*?) this season, from our <a href="([^"]+)">list of the best Christmas events for kids in [^<]*</a>\. Every date is checked on the host\'s own site\.</p>',
           r'<p>Kostenlose Termine in \1 in dieser Saison, aus unserer <a href="\2">Auswahl der schönsten Weihnachtstermine mit Kindern in \1</a>. Jeder Termin ist auf der Seite des Veranstalters geprüft.</p>', s)
s = re.sub(r'<h2 id="h-more">More near ([^<]*)</h2>', r'<h2 id="h-more">Mehr rund um \1</h2>', s)
s = re.sub(r'>Christmas events in ([^<]*)<span>Every event we found for kids in [^<]*</span>', r'>Weihnachten mit Kindern in \1<span>Alle Termine für Kinder in \1</span>', s)
s = re.sub(r'>All of ([^<]*)<span>', '>Ganz Deutschland<span>', s)
s = s.replace('<html lang="en">', '<html lang="de">').replace('<span class="rvx-nb__near">Free</span>', '<span class="rvx-nb__near">Kostenlos</span>')
vis = re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>|<svg[\s\S]*?</svg>', '', s)
vis = html.unescape(re.sub(r'<[^>]+>', '\n', vis))
left = [w for w in ['Pause the snow', 'opens in a new tab', 'Quick answers', 'Parent tip', 'About this event', 'Add to calendar', 'Send it to a friend', 'Prices', 'Where it is', 'Is this your event', 'More near', 'Christmas gift pick', 'Hosted by', 'Free events', 'See dates', 'Directions', 'Confirmed', 'Share ', 'What kids can do', 'Good to know', 'On site'] if w in vis]
open(f, 'w', encoding='utf-8').write(s)
print('depost', f.split('/')[-2], 'LEFT:' if left else 'ok', left)
