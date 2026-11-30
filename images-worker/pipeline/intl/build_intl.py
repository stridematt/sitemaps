"""Build image jobs for non-US event pages (one per page, in the page's own language)."""
import json, re, unicodedata, collections, datetime as dt
import i18n as I

SEP = {'ja': '、', 'ar': '، '}
KIND_EN = I.KIND_EN


def script_of(text):
    c = collections.Counter()
    for ch in text:
        if not ch.isalpha():
            continue
        n = unicodedata.name(ch, '?').split()[0]
        n = {'KATAKANA': 'CJK', 'HIRAGANA': 'CJK', 'CJK': 'CJK', 'HANGUL': 'CJK'}.get(n, n)
        c[n] += 1
    if not c:
        return 'LATIN'
    s = c.most_common(1)[0][0]
    return s if s in ('LATIN', 'CYRILLIC', 'GREEK', 'CJK', 'THAI', 'GEORGIAN', 'ARABIC') else 'LATIN'


def date_slug(start, end):
    MON = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
    if not start:
        return '2026'
    a = dt.date.fromisoformat(start); b = dt.date.fromisoformat(end) if end else None
    s = f'{MON[a.month-1]}-{a.day}'
    if b and b > a:
        s += f'-to-{MON[b.month-1]}-{b.day}' if b.month != a.month else f'-{b.day}'
    return s + f'-{(b or a).year}'


def clean_title(t, place, language):
    t = re.sub(r'\s+', ' ', t or '').strip().replace('ʻ', '‘')
    if place and language == 'en':
        c = re.escape(place)
        t2 = re.sub(rf'(?:\s+in|\s*[,–—-]|\s*\()\s*{c}\)?\s*$', '', t, flags=re.I).strip()
        if len(t2) >= 6:
            t = t2
    return t


def short_title(t, limit=70):
    """Image text only: drop a bracketed translation, then the part after a colon or dash, if the name is very long."""
    if len(t) <= limit:
        return t
    t2 = re.sub(r'\s*[（(][^()（）]{6,}[)）]\s*$', '', t).strip()
    t2 = re.sub(r'\s*[（(][^()（）]{6,}[)）]', '', t2).strip() if len(t2) > limit else t2
    if len(t2) > limit:
        for sep in (': ', ' – ', ' — ', ' - ', ' | '):
            head = t2.split(sep)[0].strip()
            if 12 <= len(head) < len(t2):
                t2 = head
                break
    return t2 if len(t2) >= 12 else t


def job(r):
    language, region, loc = I.resolve(r['lang'], r['country'], r['title'])
    loc_ok = r['locality'] and not re.search(r'\d|\b(ул|улица|пр-т|проспект|д)\.|\b(str\.|straße|street|rue|calle|via)\b', r['locality'], re.I) and not re.fullmatch(r'(?i)(city ?cent(re|er)|centre|center|downtown|old town|centrum)', r['locality'].strip())
    place = ((r['locality'] if loc_ok else '') or r['city'] or r['region'] or '').strip()
    country = I.country_name(r['country'] or region, loc) if (r['country'] or region) else ''
    if country and place and country.lower() == place.lower():
        country = ''
    sep = SEP.get(language, ', ')
    where = sep.join(x for x in [place, country] if x)
    free = r['free'] == 1
    free_word, sentence = I.STR[language]
    title = clean_title(r['title'], place, language)
    img_date, long_date = I.dates(r['start'], r['end'], language, region, loc)
    sub = where + (f'  |  {free_word}' if free else '')
    if not sub:
        sub = free_word if free else ''
    script = {'ja': 'CJK', 'ru': 'CYRILLIC', 'el': 'GREEK', 'ar': 'ARABIC', 'th': 'THAI', 'ka': 'GEORGIAN'}.get(language) or script_of(title + place)
    if language == 'en':
        kind = KIND_EN.get(r['kind'] or 'other', 'Christmas event')
        when = ('from ' if ' to ' in long_date else 'on ') + long_date
        alt = f"{title}, {'a free ' if free else 'a '}{kind} in {where or 'its city'} {when}. {sentence}"
    else:
        alt = f"{title} – {where} – {long_date}" + (f' – {free_word}' if free else '')
        alt = alt.rstrip('.') + ('。' if language == 'ja' else '.') + f' {sentence}'
    caption = ' · '.join(x for x in [title, where, long_date, free_word if free else ''] if x)
    base = r['slug']
    if language == 'en' and 'christmas' not in base and 'xmas' not in base:
        base += '-christmas'
    fname = re.sub(r'-+', '-', f"{base}-{date_slug(r['start'], r['end'])}")[:150]
    return dict(slug=r['slug'], lang=r['lang'], language=language, region=region, locale=loc, script=script,
                title=short_title(title), full_title=title, sub=sub, date=img_date, file=fname, alt=alt, caption=caption, name=r['title'],
                place=where, city=place, country=country, cc=r['country'] or region or '', start=r['start'], end=r['end'],
                free=free, kind=r['kind'])


def load_rows():
    """intl_raw.json: output of export_intl.sql via `wrangler d1 execute --json`."""
    K = ['slug', 'lang', 'title', 'locality', 'city', 'region', 'country', 'start', 'end', 'free', 'kind']
    j = json.load(open('intl_raw.json'))
    res = j[0]['results'] if isinstance(j, list) else j['results']
    return [dict(zip(K, json.loads(r['r']))) for r in res]


if __name__ == '__main__':
    rows = load_rows()
    rows = [r for r in rows if not (r['lang'] in ('', None) and not r['country']) and r['lang'] not in ('en,sv', 'en,ru')]
    jobs = [job(r) for r in rows]
    with open('intl_jobs.jsonl', 'w') as f:
        for j in jobs:
            f.write(json.dumps(j, ensure_ascii=False) + '\n')
    print(len(jobs), 'jobs; unique files', len({j['file'] for j in jobs}))
    print(collections.Counter(j['language'] for j in jobs).most_common(40))
    print(collections.Counter(j['script'] for j in jobs))
