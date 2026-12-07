import json, glob
R=[
("'December 1 deadline.',' Any event that has not verified by December 1 comes off this list.'","'Verification in progress.',' We are reaching out to every organizer on this list to verify their event.'"),
("'Fecha l\\u00edmite: 1 de diciembre.',' Todo plan que no se haya verificado el 1 de diciembre sale de esta lista.'","'Verificación en curso.',' Estamos contactando a cada organizador de esta lista para verificar su evento.'"),
("'Stichtag 1. Dezember.',' Jede Veranstaltung, die bis zum 1. Dezember nicht verifiziert ist, wird von dieser Liste entfernt.'","'Verifizierung läuft.',' Wir kontaktieren jeden Veranstalter auf dieser Liste, um seine Veranstaltung zu verifizieren.'"),
("'Date limite\\u00a0: le 1er d\\u00e9cembre.',' Toute activit\\u00e9 non v\\u00e9rifi\\u00e9e au 1er d\\u00e9cembre est retir\\u00e9e de cette liste.'","'Vérification en cours.',' Nous contactons chaque organisateur de cette liste pour vérifier son activité.'"),
("'Deadline: 1 december.',' Elke activiteit die op 1 december niet is bevestigd, verdwijnt van deze lijst.'","'Bevestiging loopt.',' We nemen contact op met elke organisator op deze lijst om de activiteit te laten bevestigen.'"),
("'Frist: 1. desember.',' Aktiviteter som ikke er bekreftet innen 1. desember, fjernes fra listen.'","'Bekreftelse pågår.',' Vi kontakter hver arrangør på denne listen for å bekrefte aktiviteten.'"),
("'Prazo: 1\\u00ba de dezembro.',' Todo programa n\\u00e3o verificado at\\u00e9 1\\u00ba de dezembro sai desta lista.'","'Verificação em andamento.',' Estamos contatando cada organizador desta lista para verificar o programa.'"),
("'\\u78ba\\u8a8d\\u671f\\u9650\\u306f12\\u67081\\u65e5\\u3067\\u3059\\u3002','12\\u67081\\u65e5\\u307e\\u3067\\u306b\\u78ba\\u8a8d\\u3055\\u308c\\u3066\\u3044\\u306a\\u3044\\u30a4\\u30d9\\u30f3\\u30c8\\u306f\\u3001\\u3053\\u306e\\u30ea\\u30b9\\u30c8\\u304b\\u3089\\u5916\\u308c\\u307e\\u3059\\u3002'","'確認を進めています。','このリストのすべての主催者に連絡し、イベントの確認をお願いしています。'"),
]
eye=[("Dla organizatorów · Weryfikacja do 1 grudnia","Dla organizatorów · Zweryfikuj wydarzenie"),
("For arrangører · Bekreft innen 1. desember","For arrangører · Bekreft arrangementet ditt"),
("For arrangører · Bekræft senest 1. december","For arrangører · Bekræft dit arrangement"),
("För arrangörer · Bekräfta senast 1 december","För arrangörer · Bekräfta ditt evenemang"),
("Für Veranstalter · Bestätigen bis 1. Dezember","Für Veranstalter · Veranstaltung bestätigen"),
("Järjestäjille · Vahvista viimeistään 1.12.","Järjestäjille · Vahvista tapahtumasi"),
("Para organizadores · Verifique antes del 1 de diciembre","Para organizadores · Verifique su evento"),
("Para organizadores · Verifique até 1º de dezembro","Para organizadores · Verifique seu evento"),
("Per gli organizzatori · Verifica entro il 1° dicembre","Per gli organizzatori · Verifica il tuo evento"),
("Szervezőknek · Ellenőrzés határideje: december 1.","Szervezőknek · Rendezvénye ellenőrzése"),
("Voor organisatoren · Bevestigen vóór 1 december","Voor organisatoren · Activiteit bevestigen"),
("Для організаторів · Підтвердіть до 1 грудня","Для організаторів · Підтвердіть свою подію"),
("主催者の皆さまへ · 12月1日までにご確認ください","主催者の皆さまへ · イベントをご確認ください"),
("행사 주최자용 · 12월 1일까지 확인해 주세요","행사 주최자용 · 행사를 확인해 주세요")]
chips=[("Bliver i guiden efter 1. december","Forældre stoler på bekræftede oplysninger"),
("Ligger kvar efter 1 december","Föräldrar litar på bekräftade uppgifter"),
("Blijft na 1 december in de gids","Ouders vertrouwen bevestigde gegevens"),
("Blir i guiden etter 1. desember","Foreldre stoler på bekreftede opplysninger"),
("A kalauzban marad december 1. után is","A szülők megbíznak az ellenőrzött adatokban"),
("Bleibt nach dem 1. Dezember im Führer","Eltern vertrauen bestätigten Angaben"),
("Pysyy oppaassa 1.12. jälkeen","Vanhemmat luottavat vahvistettuihin tietoihin"),
("Resta nella guida dopo il 1° dicembre","I genitori si fidano dei dati verificati"),
("Sigue en la guía después del 1 de diciembre","Los padres confían en los datos verificados"),
("Continua no guia depois de 1º de dezembro","Os pais confiam em dados verificados"),
("Zostaje w przewodniku po 1 grudnia","Rodzice ufają zweryfikowanym danym"),
("Залишається в путівнику після 1 грудня","Батьки довіряють підтвердженим даним"),
("12月1日以降もガイドに掲載","保護者が信頼できる確認済みの情報"),
("12월 1일 이후에도 가이드에 유지","부모님이 믿을 수 있는 확인된 정보")]
R+=[(f'"{a}"',f'"{b}"') for a,b in eye]+[(f'"{a}"',f'"{b}"') for a,b in chips]
R+=[("Unverified listings come off the guide on December 1.","We are reaching out to every organizer to verify their listing."),
("Organizers are asked to verify by December 1, 2026. Listings that are not verified by then are removed from the guide.","We are reaching out to every organizer to verify their listing. Until an organizer verifies, a listing shows the details we researched from the organizer’s own website, without the Verified badge."),
("Deadline and removals","Verification and removals"),
("Verified events stay in the guide after December 1, get the Verified badge,","Verified events get the Verified badge,"),
("What happens if I do not verify by December 1?","What happens if I do not verify?"),
("Your listing comes off the guide on December 1. If that happens, you can add your event again any time with the","Your listing stays in the guide with the details we researched from your own website, without the Verified badge. You can verify any time, or add another event with the")]
hs=''.join(open(f,errors='ignore').read() for f in glob.glob('/home/claude/dl/*.html'))
assert not [a for a,b in R if a not in hs]
json.dump(R,open('/tmp/deadline_pairs.json','w'),ensure_ascii=False); print(len(R))
