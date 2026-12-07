import subprocess,sys
o=subprocess.run(['python3','/home/claude/batch/nodes.py',sys.argv[1]],capture_output=True,text=True).stdout
sec=None
for l in o.split('\n'):
    if l.startswith('##'): sec=l.split()[1]; print(l); continue
    if sec in('how',) : continue
    t=l.split(':',1)[-1]
    if len(t)>=28 and not t.startswith('Rally’s page') and not t.startswith('Christmas train rides near') and not t.startswith('Things to do in') and not t.startswith('Sensory-friendly and calmer') and not t.startswith('The story of Christmas') and not t.startswith('Questions about'): print(l)
