#!/bin/bash
# mk.sh <worker/src dir> <name>: an instrumented copy of the Worker at $WK_PROF/<name>/worker/src (buildWeekend and
# healed0 time each step into globalThis.__WKT; drive.mjs prints them)
set -e
REPO=$(cd "$(dirname "$0")/../../.." && pwd); ROOT=${WK_PROF:-/home/claude/wkprof}; N=$ROOT/$2
mkdir -p $N/worker $ROOT/data
python3 "$(dirname "$0")/instr.py" $1 $N/worker/src
cp $REPO/worker/package.json $N/worker/
ln -sfn $REPO/worker/node_modules $N/worker/node_modules
ln -sfn $REPO/tools $N/tools
