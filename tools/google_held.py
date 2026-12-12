"""Pages held out of Google (Dec 11 2026, manual action follow-up), for the files this repo builds for Google.

The Worker (worker/src/index.js) serves these pages with `googlebot: noindex, follow`, or redirects them, and keeps
them out of the sitemaps Google reads. This is the same list for the files built here, so no sitemap submitted to
Google lists a held page. Keep it in step with the Worker: sectionNoGoogle and eventNoGoogle (/christmas-events/),
EVE_FOLDERS (the Christmas Eve directory), GUIDE_WEEKEND_PATH, isThinArchive (tag and category archives, the empty
-1 state copies, placeholder posts, Merry Christmas language pages, the Europe and UK train pages), isHistoryPath and
isBreedPath (redirected). To release a section, remove its pattern in both places.
"""
import re

EVE_FOLDERS = set('''
churches churches-australia churches-canada churches-ireland churches-new-zealand churches-uk eglises-france
eglises-quebec kerken-eglises-belgie kerken-nederland kirchen-in-deutschland kirchen-oesterreich kirchen-schweiz
kirker-danmark kirker-norge kirkot-suomi koscioly-polska kostely-cesko kyokai-nihon kyrkor-sverige iglesias-espana
chiese-italia biserici-romania christmas-eve-services christmas-eve-services-australia christmas-eve-services-canada
christmas-eve-services-in-ireland christmas-eve-services-nz christmas-eve-services-uk christmas-eve-services-near-me
add-christmas-eve-service christmas-eve-reihai-japan gottesdienste-heiligabend-deutschland
gottesdienste-heiligabend-schweiz gottesdienste-heiliger-abend-oesterreich gudstjanst-julafton-sverige
gudstjeneste-julaften-norge gudstjeneste-juleaften-danmark jouluaaton-jumalanpalvelukset-suomi
kerkdiensten-kerstavond-nederland kerstavond-noel-belgie-belgique bohosluzby-stedry-den-cesko
messe-vigilia-di-natale-italia messes-de-noel-france messes-de-noel-quebec-canada misa-de-nochebuena-mexico
misa-del-gallo-espana missa-do-galo-brasil pasterka-wigilia-polska slujbe-de-craciun-romania
'''.split())

_PATTERNS = [
    r'^/christmas-events(?:/.*)?$',                                                     # the manual action's section
    r'^/[a-z]+(?:-[a-z]+)*-events/(?:[a-z0-9-]+/)?best-christmas-activities/this-weekend/?$',  # guide weekend pages
    r'/(?:tag|category)/[^/]+/?$',                                                      # Squarespace archives
    r'^/[a-z]+(?:-[a-z]+)*-events-1/?$',                                                # empty -1 state copies
    r'/blog-post-title-[a-z0-9-]+/?$',                                                  # template placeholders
    r'^/merry-christmas(?:/[^/]+)?/?$',                                                 # Merry Christmas language pages
    r'^/(?:trains-de-noel-france|weihnachtszuege-deutschland|weihnachtszuege-oesterreich|weihnachtszuege-schweiz|treni-di-natale-italia)/?$',
    r'^/(?:trains-de-noel|weihnachtszuege|adventzuege|weihnachtszuege-ch|treni-di-natale|santa-trains)(?:/[^/]+)?/?$',
    r'^/christmas-history(?:-for-kids)?(?:/.*)?$',                                      # redirected
    r'^/blog/can-i-bring-my-[a-z0-9-]+-on-the-train/?$',                                # redirected
]
_RE = [re.compile(p) for p in _PATTERNS]


def path_of(url):
    p = re.sub(r'^https?://[^/]+', '', url).split('?')[0].split('#')[0]
    return p or '/'


def held(url):
    """True when Google must not be pointed at this page."""
    p = path_of(url)
    seg = p.split('/')[1] if p.count('/') else ''
    if re.sub(r'-\d+$', '', seg) in EVE_FOLDERS:
        return True
    return any(r.search(p) for r in _RE)
