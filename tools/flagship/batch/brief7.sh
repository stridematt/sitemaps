#!/bin/bash
python3 /home/claude/batch/show.py $1 | sed -n '1,/--- SOON/p' | cut -c1-330
python3 /home/claude/batch/show.py $1 | sed -n '/--- SOON/,$p' | cut -c1-2600 | head -3
python3 /home/claude/batch/show.py $1 | grep -- '--- NEAR'
python3 /home/claude/batch/neartrains.py $1 5 | cut -c1-420
python3 - $1 <<'PY'
import re,sys
h=open(f'/home/claude/{sys.argv[1]}/origin.html').read()
i=[m.start() for m in re.finditer(r'story of Christmas in',h)][-1]
print('SRC:',re.findall(r'href="(https?://[^"]+)"',h[i:i+80000])[:14])
PY
