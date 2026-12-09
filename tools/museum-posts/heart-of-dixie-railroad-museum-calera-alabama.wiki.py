# Wikipedia cleanup (Matt, Dec 9 2026, 10:21: cut Wikipedia as a source from every museum guide; board
# /home/claude/museum-wiki/board.md, cleanup agent B). Every edit is a find and replace on the stored post body as it
# was published (<slug>.prev-wiki.html, equal to the public ?format=json item.body stored part on Dec 9 2026) and must
# match exactly as many times as given. Structured data sameAs links to Wikipedia stay (entity links, not sources).
# The publish date stays as it is.
# Run: python3 tools/museum-posts/<slug>.wiki.py            (writes <slug>.html beside it)
#      python3 tools/museum-posts/<slug>.wiki.py IN OUT     (applies the same edits, every occurrence, to a saved
#                                                            served page, for audit_page.py)
import hashlib, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
SLUG = 'heart-of-dixie-railroad-museum-calera-alabama'
BASE_SHA = '6c1144e5028e2ef5f5cc3d73fdfc679cd8084f6eadf9e0b3eefb4b82bdc8e0fa'
# Checked Dec 9 2026 (Firecrawl) against hodrrm.org: Our History, Collections, Steam Locomotives, Baldwin 2-8-0,
# Davenport 0-4-0 fireless, Diesel Locomotives, Specialty Equipment, Guard Cars, Buildings, Wilton Depot, Passenger
# Equipment, Frisco Coach No. 1062, Birthday Parties, Calera & Shelby Train Ride, Christmas at the Station; and the
# Encyclopedia of Alabama. Kept, now on those pages: the 1890 to 2005 collection, the dome car, diner, RPOs, sleeper,
# cranes, derricks, handcars and velocipede, the four steam builders, the 1953 fireless switcher and its four hours on a
# charge, the Woodward Iron Baldwin, the Frisco coach of 1910, the 1891 Alabama Mineral line, the one mile of track left
# and the five relaid to Springs Junction, the zoo train's half-mile loop. Cut, found only on Wikipedia: the Baldwin's
# open cab with wooden stairs; "cosmetically restored"; the signal garden; "more than forty pieces"; three operating and
# six static diesels; the depot's lanterns, headlights, rail sections and dining car china; "Peacekeeper missile train
# cars" (the museum's own page: World War II Army kitchen cars rebuilt as guard cars for classified shipments); the
# line's purpose and its Coosa River bridge; the Shelby & Southern's 2002 opening, two-foot gauge, Tweetsie overhaul,
# propane Crown Metal 4-4-0, station and shed; birthday parties "in a restored dining car next to the visitor center"
# (the museum's page: a stationary party car for up to 25).
H = 'https://www.hodrrm.org/'
SR = '<span class="rtt-sr"> (opens in a new tab)</span>'
NEW_SOURCES = ''.join(f'<li><a href="{H}{p}" target="_blank" rel="noopener">Heart of Dixie Railroad Museum: {n}{SR}</a></li>' for p, n in [
    ('collections', 'Collections'), ('baldwin-280', 'Baldwin 2-8-0'), ('davenport-040-fireless', 'Davenport 0-4-0 fireless'),
    ('guard-cars', 'Guard Cars'), ('wilton-depot', 'Wilton Depot'), ('frisco-coach-no1062', 'Frisco Coach No. 1062'),
    ('birthday-parties', 'Birthday Parties')])
EDITS = [
    # Christmas at the Station: the museum says narrow gauge, not two-foot
    ('the Shelby &amp; Southern, the museum&rsquo;s two-foot narrow gauge steam train,',
     'the Shelby &amp; Southern, the museum&rsquo;s narrow gauge steam train,', 1),
    # history: the museum's Our History and Calera & Shelby pages
    ('an L&amp;N line built in 1891 to gather the raw materials for Birmingham&rsquo;s ironworks. The line had been abandoned when a hydroelectric project on the Coosa River meant its river bridge had to come out, and its rails were pulled up: when the museum bought it, one mile of track was left, from Calera to Highway 301.',
     'an L&amp;N line established in 1891. When the museum bought it, only one mile of track was left, from Calera to Highway 301.', 1),
    ('In 2002 the museum opened a second, much smaller railroad, the two-foot gauge Shelby &amp; Southern, using the former park train of the Birmingham Zoo: members built a station and maintenance shed, sandblasted and repainted the cars, and sent the propane-fired Crown Metal Products 4-4-0 to the Tweetsie Railroad for refurbishment. It loops half a mile through the woods.',
     'The museum also brought in a second, much smaller railroad, the narrow gauge Shelby &amp; Southern: the former park train of the Birmingham Zoo, which loops half a mile through the woods.', 1),
    # Only here
    ('its yard holds both a fireless steam switcher and Cold War missile train cars.',
     'its yard holds both a fireless steam switcher and Army guard cars that once escorted classified rail shipments.', 1),
    # the museum section: Collections, Buildings and Wilton Depot pages
    ('data-teaser="A century-old depot full of lanterns and dining car china, a signal garden, and more than forty pieces of rolling stock outside."',
     'data-teaser="A century-old depot with benches and train boards from Birmingham&rsquo;s Terminal Station, a second depot that holds the library, and a yard of cars from 1890 to 2005."', 1),
    ('<h2 id="hod-see-h">Two depots, a signal garden and a yard full of rolling stock</h2>',
     '<h2 id="hod-see-h">Two depots, a library and a yard full of rolling stock</h2>', 1),
    ('It sells tickets and holds the indoor exhibits on Alabama railroading: lanterns, locomotive headlights, rail cross sections, and the china and silverware once used in dining cars. Between the depot and the visitor center, a signal garden of working crossing signals and a semaphore is still growing.</p><p>Outside, the museum shows more than forty pieces of rolling stock. Three first-generation diesels pull the excursions and switch the shop, six more diesels and two electric shop engines sit on display, and four steam locomotives represent Baldwin, Alco, Lima and Davenport.',
     'It sells tickets and holds the displays and artifacts on Alabama railroading, among them wooden benches and arrival and departure boards from Birmingham&rsquo;s Terminal Station.</p><p>Outside is the rest of the collection. Diesels from Alco, Baldwin, EMD and Fairbanks-Morse pull the excursions or stand on display beside two early General Electric electric switchers, and four steam locomotives represent Baldwin, Alco, Lima and Davenport.', 1),
    # Don't miss
    ('<span>This steam locomotive no longer runs, but its cab is open to visitors and has wooden stairs so you can climb up and look inside.</span>',
     '<span>Built by Baldwin in 1924 for a Mississippi lumber company, it worked for the Woodward Iron Company as No. 38 and became the club&rsquo;s first steam locomotive.</span>', 1),
    ('<span>A cosmetically restored switcher with no firebox at all.',
     '<span>A Davenport switcher with no firebox at all, built to haul coal at an Alabama Power plant.', 1),
    ('<li><b>Peacekeeper missile train cars</b><span>Railcars built for the Air Force Strategic Air Command, meant for a plan to base intercontinental ballistic missiles on trains.</span></li>',
     '<li><b>Army guard cars</b><span>World War II troop kitchen cars that the Army rebuilt as rolling guardhouses to escort classified rail shipments.</span></li>', 1),
    # rides and ages
    ('itself. Back on the ground, children can climb the wooden stairs into the 1924 Baldwin&rsquo;s cab and watch the crossing signals in the signal garden. The yard',
     'itself. The yard', 1),
    ('and it holds birthday parties in a restored dining car next to the visitor center.',
     'and it holds birthday parties in a stationary party car on the grounds that seats up to 25.', 1),
    # FAQ and the FAQ structured data (both copies)
    ('the depot exhibits, the signal garden and the outdoor collection', 'the depot exhibits and the outdoor collection', 2),
    ('The cab of the 1924 Woodward Iron Baldwin 2-8-0 steam locomotive is open to visitors and has wooden stairs for climbing up. ', '', 2),
    ('and parties are held in a restored dining car next to the visitor center.',
     'and the largest option is a private stationary party car for up to 25 guests.', 2),
    ('The collection spans 1890 to 2005 and includes more than forty pieces of rolling stock: ', 'The collection spans 1890 to 2005: ', 2),
    ('It also has cranes, handcars, a velocipede and Air Force Peacekeeper missile train cars.',
     'It also has cranes, derricks, handcars, a velocipede and World War II Army kitchen cars rebuilt as guard cars.', 2),
    # Sources and note
    ('<li><a href="https://en.wikipedia.org/wiki/Heart_of_Dixie_Railroad_Museum" target="_blank" rel="noopener">Heart of Dixie Railroad Museum on Wikipedia<span class="rtt-sr"> (opens in a new tab)</span></a></li>', '', 1),
    ('Heart of Dixie Railroad Museum: Museum Policies<span class="rtt-sr"> (opens in a new tab)</span></a></li>',
     'Heart of Dixie Railroad Museum: Museum Policies<span class="rtt-sr"> (opens in a new tab)</span></a></li>' + NEW_SOURCES, 1),
    ('history from the museum&rsquo;s history page and the Encyclopedia of Alabama.',
     'history and the collection from the museum&rsquo;s history and collection pages, read December 9, 2026, and the Encyclopedia of Alabama.', 1),
]

BANNED = ['—', '–', '!', 'magical', 'magic', 'unforgettable', 'nestled', 'boasts', 'in the heart of']

def visible(x):
    x = re.sub(r'<script\b[^>]*application/ld\+json[^>]*>[\s\S]*?</script>', ' ', x)
    return x

if len(sys.argv) > 2:   # served-page mode: replace every occurrence, report misses
    t = open(sys.argv[1], encoding='utf-8').read()
    for old, new, n in EDITS:
        c = t.count(old)
        if c == 0: print('not in served page:', old[:90])
        t = t.replace(old, new)
    open(sys.argv[2], 'w', encoding='utf-8').write(t)
    sys.exit(0)

prev = os.path.join(here, SLUG + '.prev-wiki.html')
out = os.path.join(here, SLUG + '.html')
if not os.path.exists(prev):
    base = open(out, encoding='utf-8').read()
    assert hashlib.sha256(base.encode()).hexdigest() == BASE_SHA, 'stored body changed: stop'
    open(prev, 'w', encoding='utf-8').write(base)
s = open(prev, encoding='utf-8').read()
assert hashlib.sha256(s.encode()).hexdigest() == BASE_SHA, 'prev-wiki is not the stored body'
for old, new, n in EDITS:
    c = s.count(old)
    assert c == n, (c, n, old[:120])
    for w in BANNED:
        assert w not in new.lower(), ('voice', w, new[:120])
    s = s.replace(old, new)
v = visible(s)
assert 'wikipedia' not in v.lower(), 'a visible Wikipedia mention is left'
assert 'en.wikipedia.org' not in re.sub(r'"sameAs":\s*\[[^\]]*\]', '', s), 'Wikipedia outside sameAs'
open(out, 'w', encoding='utf-8').write(s)
print(SLUG, 'prev-wiki', BASE_SHA)
print(SLUG, 'new      ', hashlib.sha256(s.encode()).hexdigest())
