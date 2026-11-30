from xml.sax.saxutils import escape as e
def build(j):
    lang = j.get('lang') or j['language']
    lang = lang.split(',')[0] or j['language']
    li = lambda xs: ''.join(f'<rdf:li>{e(x)}</rdf:li>' for x in xs)
    alt = lambda x: f'<rdf:Alt><rdf:li xml:lang="x-default">{e(x)}</rdf:li><rdf:li xml:lang="{e(lang)}">{e(x)}</rdf:li></rdf:Alt>'
    title = ' – '.join(x for x in [j['name'], j['place'], '2026'] if x)
    kws = [x for x in [j['city'], j['country'], 'Christmas events', 'Christmas 2026', 'things to do with kids', 'Rally Takes the Train'] if x]
    s = f'''<?xpacket begin="﻿" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
<rdf:Description rdf:about=""
 xmlns:dc="http://purl.org/dc/elements/1.1/"
 xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/"
 xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/"
 xmlns:Iptc4xmpCore="http://iptc.org/std/Iptc4xmpCore/1.0/xmlns/">
<dc:title>{alt(title)}</dc:title>
<dc:description>{alt(j['alt'])}</dc:description>
<dc:language><rdf:Bag><rdf:li>{e(lang)}</rdf:li></rdf:Bag></dc:language>
<dc:creator><rdf:Seq><rdf:li>Rally Takes the Train</rdf:li></rdf:Seq></dc:creator>
<dc:rights>{alt('© 2026 Rally Takes the Train. All rights reserved.')}</dc:rights>
<dc:subject><rdf:Bag>{li(kws)}</rdf:Bag></dc:subject>
<photoshop:Credit>Rally Takes the Train (rallytakesthetrain.com)</photoshop:Credit>
<photoshop:Headline>{e(j['name'])}</photoshop:Headline>
<photoshop:City>{e(j['city'])}</photoshop:City>
<photoshop:Country>{e(j['country'])}</photoshop:Country>
<photoshop:DateCreated>{e(j['start'] or '2026')}</photoshop:DateCreated>
<xmpRights:Marked>True</xmpRights:Marked>
<Iptc4xmpCore:CountryCode>{e(j['cc'])}</Iptc4xmpCore:CountryCode>
<Iptc4xmpCore:AltTextAccessibility>{alt(j['alt'])}</Iptc4xmpCore:AltTextAccessibility>
</rdf:Description></rdf:RDF></x:xmpmeta>
<?xpacket end="w"?>'''
    return s.encode('utf-8')
