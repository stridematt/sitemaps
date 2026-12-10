"""Pennsylvania pass 2 cards for the SQL dry run (tools/regions/va/dryrun_sql.py reads E): every pass 2 card plus the pass 1
lead cards the state guide reuses."""
from ev_pa_all import A2, pick2
ST = 'PA'
E = A2 + [e for e in pick2('pa') if e['slug'] not in {x['slug'] for x in A2}]
