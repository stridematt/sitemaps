import re
def ids(t):
    t=t.replace('MD_ES_SPAIN','MD_PT_PORTUGAL').replace('MD_PAGES_ES','MD_PAGES_PT')
    t=re.sub(r'\bMD_ES\b','MD_PT',t)
    t=re.sub(r'\bES_(MO|MOL|WD|WDL|NOTE|DETAIL)\b',r'PT_\1',t)
    t=re.sub(r'\b(MD_\w+?)_ES\b',r'\1_PT',t)
    t=re.sub(r'\b(md\w+?|mdIs)Es\b',r'\1Pt',t)
    t=re.sub(r'\bes(Time|And|CleanText|MdJs|Rail|WkJs)\b',r'pt\1',t)
    t=t.replace('./es-client.js','./pt-client.js').replace('es-ES','pt-PT').replace('es_ES','pt_PT').replace('data-lang="es"','data-lang="pt"')
    t=t.replace('/^es/.test','/^pt/.test').replace('`es:1,','`pt:1,').replace('info.es?','info.pt?')
    t=re.sub(r'(\(|, )es\b(?= !==| :|\)|,)',r'\1pt',t)  # F param
    t=t.replace(', es)',', pt)').replace('? es :','? pt :')
    t=t.replace('navidad-con-ninos-espana','natal-com-criancas-portugal').replace('navidad-con-ninos-','natal-com-criancas-')
    t=t.replace('"ES/"','"PT/"')
    return t
