"""Per-language text for event images: locale resolution, date line, "Free", alt text, caption.

Dates, month names and country names come from Babel (Unicode CLDR). Only "Free" and the
image description sentence are hand-written here.
"""
import datetime as dt
import re
from babel import Locale
from babel.dates import format_interval, format_date

# "Free" as shown on the card, and the sentence describing the card for alt text.
STR = {
    'en': ('Free', 'Rally Takes the Train event card with Rally the corgi in a Christmas wreath.'),
    'de': ('Kostenlos', 'Veranstaltungskarte von Rally Takes the Train mit Rally, dem Corgi, in einem Weihnachtskranz.'),
    'fr': ('Gratuit', 'Carte d’événement Rally Takes the Train avec Rally le corgi dans une couronne de Noël.'),
    'es': ('Gratis', 'Tarjeta del evento de Rally Takes the Train con Rally, el corgi, en una corona navideña.'),
    'it': ('Gratis', 'Scheda evento di Rally Takes the Train con Rally il corgi in una ghirlanda natalizia.'),
    'pt': ('Grátis', 'Cartão do evento Rally Takes the Train com o corgi Rally numa coroa de Natal.'),
    'nl': ('Gratis', 'Evenementkaart van Rally Takes the Train met Rally de corgi in een kerstkrans.'),
    'da': ('Gratis', 'Begivenhedskort fra Rally Takes the Train med corgien Rally i en julekrans.'),
    'sv': ('Gratis', 'Evenemangskort från Rally Takes the Train med corgin Rally i en julkrans.'),
    'nb': ('Gratis', 'Arrangementskort fra Rally Takes the Train med corgien Rally i en julekrans.'),
    'fi': ('Maksuton', 'Rally Takes the Train -tapahtumakortti, jossa corgi Rally on joulukranssissa.'),
    'is': ('Ókeypis', 'Viðburðakort frá Rally Takes the Train með corgi-hundinum Rally í jólakransi.'),
    'pl': ('Bezpłatne', 'Karta wydarzenia Rally Takes the Train z corgi Rally w świątecznym wieńcu.'),
    'cs': ('Zdarma', 'Karta akce Rally Takes the Train s corgim Rallym ve vánočním věnci.'),
    'sk': ('Zadarmo', 'Karta podujatia Rally Takes the Train s corgim Rallym vo vianočnom venci.'),
    'sl': ('Brezplačno', 'Kartica dogodka Rally Takes the Train s korgijem Rallyjem v božičnem vencu.'),
    'hr': ('Besplatno', 'Kartica događaja Rally Takes the Train s corgijem Rallyjem u božićnom vijencu.'),
    'hu': ('Ingyenes', 'A Rally Takes the Train eseménykártyája, rajta Rally, a corgi egy karácsonyi koszorúban.'),
    'et': ('Tasuta', 'Rally Takes the Traini sündmusekaart, kus corgi Rally on jõulupärjas.'),
    'lv': ('Bez maksas', 'Rally Takes the Train pasākuma kartīte ar korgiju Rally Ziemassvētku vainagā.'),
    'lt': ('Nemokamai', 'Rally Takes the Train renginio kortelė su korgiu Rally kalėdiniame vainike.'),
    'tr': ('Ücretsiz', 'Noel çelengi içinde corgi Rally ile Rally Takes the Train etkinlik kartı.'),
    'el': ('Δωρεάν', 'Κάρτα εκδήλωσης Rally Takes the Train με τον Rally το κόργκι σε χριστουγεννιάτικο στεφάνι.'),
    'ru': ('Бесплатно', 'Карточка события Rally Takes the Train с корги Рэлли в рождественском венке.'),
    'ja': ('入場無料', 'クリスマスリースの中のコーギー「ラリー」が描かれた Rally Takes the Train のイベントカード。'),
    'th': ('ฟรี', 'การ์ดกิจกรรมของ Rally Takes the Train พร้อมคอร์กี้ชื่อแรลลี่ในพวงหรีดคริสต์มาส'),
    'ka': ('უფასო', 'Rally Takes the Train-ის ღონისძიების ბარათი კორგი რალით საშობაო გვირგვინში.'),
    'ar': ('مجاني', 'بطاقة فعالية من Rally Takes the Train مع الكلب كورجي رالي داخل إكليل عيد الميلاد.'),
    'lb': ('Gratis', 'Evenementskaart vu Rally Takes the Train mam Corgi Rally an engem Chrëschtkranz.'),
}

KIND_EN = {'santa': 'visit with Santa', 'nicholas': 'St. Nicholas event', 'market': 'Christmas market', 'show': 'Christmas show',
           'lights': 'Christmas lights display', 'parade': 'Christmas parade', 'nativity': 'nativity scene', 'rink': 'holiday ice skating event',
           'train': 'Christmas train ride', 'workshop': 'Christmas workshop', 'fireworks': 'holiday fireworks show', 'other': 'Christmas event'}

# Default region for language-only codes in the events DB.
DEFAULT_REGION = {'ru': 'RU', 'lv': 'LV', 'nb': 'NO', 'tr': 'TR', 'th': 'TH', 'ka': 'GE', 'lb': 'LU'}
MONTH_FIRST_EN = {'US', 'CA', 'PH'}  # English regions that write "Dec 5"


def detect_lang(text):
    try:
        from langdetect import detect, DetectorFactory
        DetectorFactory.seed = 0
        return detect(text)
    except Exception:
        return None


def resolve(lang, country, title):
    """-> (language, region, babel locale string) for a page."""
    lang = (lang or '').split(',')[0].strip()
    country = (country or '').upper() or None
    if not lang:
        guess = detect_lang(title) if title else None
        lang = guess if guess in STR else ('fr' if country == 'LU' else 'en')
    parts = lang.replace('_', '-').split('-')
    language = parts[0].lower()
    region = (parts[1].upper() if len(parts) > 1 else None) or country or DEFAULT_REGION.get(language)
    if language not in STR:
        language = 'en'
    for cand in (f'{language}_{region}' if region else None, language):
        if not cand:
            continue
        try:
            Locale.parse(cand)
            return language, region, cand
        except Exception:
            continue
    return language, region, 'en'


def upper(s, language):
    if language == 'tr':
        s = s.replace('i', 'İ').replace('ı', 'I')
    if language == 'el':  # Greek capitals drop the accent marks
        import unicodedata
        s = ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn')
        s = unicodedata.normalize('NFC', s)
    return s.upper()


def dates(start, end, language, region, loc):
    a = dt.date.fromisoformat(start) if start else None
    b = dt.date.fromisoformat(end) if end else None
    if not a:
        return '2026', '2026'
    if language == 'en':
        mon = lambda d: d.strftime('%b').upper()
        monl = lambda d: d.strftime('%B')
        if region in MONTH_FIRST_EN:
            if not b or b <= a: img = f'{mon(a)} {a.day}, {a.year}'
            elif a.year != b.year: img = f'{mon(a)} {a.day}, {a.year} – {mon(b)} {b.day}, {b.year}'
            elif a.month != b.month: img = f'{mon(a)} {a.day} – {mon(b)} {b.day}, {a.year}'
            else: img = f'{mon(a)} {a.day} – {b.day}, {a.year}'
            if not b or b <= a: lng = f'{monl(a)} {a.day}, {a.year}'
            elif a.year != b.year: lng = f'{monl(a)} {a.day}, {a.year} to {monl(b)} {b.day}, {b.year}'
            elif a.month != b.month: lng = f'{monl(a)} {a.day} to {monl(b)} {b.day}, {a.year}'
            else: lng = f'{monl(a)} {a.day} to {b.day}, {a.year}'
        else:
            if not b or b <= a: img = f'{a.day} {mon(a)} {a.year}'
            elif a.year != b.year: img = f'{a.day} {mon(a)} {a.year} – {b.day} {mon(b)} {b.year}'
            elif a.month != b.month: img = f'{a.day} {mon(a)} – {b.day} {mon(b)} {a.year}'
            else: img = f'{a.day} – {b.day} {mon(a)} {a.year}'
            if not b or b <= a: lng = f'{a.day} {monl(a)} {a.year}'
            elif a.year != b.year: lng = f'{a.day} {monl(a)} {a.year} to {b.day} {monl(b)} {b.year}'
            elif a.month != b.month: lng = f'{a.day} {monl(a)} to {b.day} {monl(b)} {a.year}'
            else: lng = f'{a.day} to {b.day} {monl(a)} {a.year}'
        return img, lng
    has_word = lambda x: bool(re.search(r'[^\W\d_]', x))
    def one(d, width):
        for f in (lambda: format_interval(d, d, 'yMMM' + width + 'd', locale=loc),
                  lambda: format_date(d, 'medium' if width == '' else 'long', locale=loc),
                  lambda: format_date(d, 'd MMM' + ('M' if width else '') + ' y', locale=loc)):
            x = f()
            if has_word(x):
                return x
        return x
    if language in ('fi', 'lv', 'pt'):
        pat = {'fi': 'd. MMMM y', 'lv': 'd. MMM y', 'pt': 'd MMM y'}[language]
        f1 = lambda d, p=pat: format_date(d, p, locale=loc)
        if not b or b <= a:
            img, lng = f1(a), (format_date(a, 'd. MMMM y', locale=loc) if language == 'fi' else f1(a))
        elif a.year == b.year and a.month == b.month:
            dot = '' if language == 'pt' else '.'
            img = f'{a.day}{dot}–' + f1(b)
            lng = f'{a.day}{dot}–' + (format_date(b, 'd. MMMM y', locale=loc) if language == 'fi' else f1(b))
        else:
            img = f'{f1(a)} – {f1(b)}'
            lng = f"{format_date(a, 'd. MMMM y', locale=loc)} – {format_date(b, 'd. MMMM y', locale=loc)}" if language == 'fi' else img
    elif not b or b <= a:
        img, lng = one(a, ''), one(a, 'M')
    else:
        img = format_interval(a, b, 'yMMMd', locale=loc)
        lng = format_interval(a, b, 'yMMMMd', locale=loc)
        if not has_word(img):
            img, lng = f'{one(a, "")} – {one(b, "")}', f'{one(a, "M")} – {one(b, "M")}'
    clean = lambda x: re.sub(r'\s+', ' ', x.replace('\u202f', ' ').replace('\xa0', ' ')).strip()
    img, lng = clean(img), clean(lng)
    if language == 'ru':
        img = re.sub(r'\s?г\.', '', img)
    return (img if language in ('ka', 'ja', 'th', 'ar') else upper(img, language)), lng


def country_name(region, loc):
    try:
        return Locale.parse(loc).territories.get(region) or ''
    except Exception:
        return ''
