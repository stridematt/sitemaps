"""Merge tools/trains/stories/*.json and state_notes.json into the committed trains.json without rebuilding it
from the guides (the upkeep job's full build calls the same apply_stories). Run: python3 tools/trains/merge_stories.py"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_trains import apply_stories, apply_status, apply_schedules, apply_stations, apply_extra_rides, assign_pages, HERE

p = os.path.join(HERE, 'trains.json')
d = json.load(open(p, encoding='utf-8'))
apply_extra_rides(d['trains'])
assign_pages(d['trains'])
apply_schedules(d['trains'])
apply_stations(d['trains'])
apply_status(d['trains'])
apply_stories(d['trains'], d.get('states'))
json.dump(d, open(p, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(sum(1 for t in d['trains'] if t.get('story')), 'rides with a story,', sum(1 for v in d.get('states', {}).values() if isinstance(v, dict) and v.get('note')), 'state notes')
