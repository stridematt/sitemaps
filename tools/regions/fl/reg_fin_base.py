"""Shared settings for the Florida finish guides (Dec 10 2026, state autopilot: Fort Lauderdale and Broward, Lakeland and Polk
County, Spring Hill and the Nature Coast, and the Florida state guide; docs/florida-regions.md). Pass 1's base is reg_fl_base.py."""
import os, re
from reg_fl_base import cid_for, EVE, auto_break, auto_calm, TR_X
FL = dict(st='FL', state_name='Florida', state_hub='/florida-events/best-christmas-activities', folder='florida-events',
          tz='America/New_York', off='-05:00', checked='2026-12-10', today='2026-12-11',
          train=('/blog/christmas-train-ride-florida', 'Florida Christmas train rides'),
          evdir=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'events'))
G = '/florida-events/{}/best-christmas-activities'
STATE = '/florida-events/best-christmas-activities'
CITY = {k: G.format(k) for k in ('orlando', 'jacksonville', 'miami', 'tampa', 'st-petersburg', 'fort-myers', 'west-palm-beach', 'sarasota',
                                  'gainesville', 'port-saint-lucie', 'port-orange', 'sanford', 'lake-county', 'space-coast', 'fort-lauderdale', 'lakeland', 'spring-hill')}
NAME = {'orlando': 'Orlando', 'jacksonville': 'Jacksonville', 'miami': 'Miami', 'tampa': 'Tampa', 'st-petersburg': 'St. Petersburg', 'fort-myers': 'Fort Myers',
        'west-palm-beach': 'West Palm Beach', 'sarasota': 'Sarasota', 'gainesville': 'Gainesville', 'port-saint-lucie': 'Port Saint Lucie', 'port-orange': 'Port Orange and Daytona',
        'sanford': 'Sanford and Seminole County', 'lake-county': 'Clermont and Lake County', 'space-coast': 'Melbourne and the Space Coast',
        'fort-lauderdale': 'Fort Lauderdale and Broward County', 'lakeland': 'Lakeland and Polk County', 'spring-hill': 'Spring Hill and the Nature Coast'}
def nb(keys):
    return [(CITY[k], NAME[k]) for k in keys] + [(STATE, 'Florida')]

TP = '/christmas-train-rides/florida/'
TRAIN_LINKS = [('/blog/christmas-train-ride-florida', 'Florida Christmas train rides'), (TP + 'north-pole-express-parrish', 'North Pole Express, Parrish'),
               (TP + 'santa-express-sebring', 'Santa Express, Sebring'), (TP + 'santa-express-milton', 'Santa Express, Milton'),
               ('/museums/train-museums-florida', 'Train museums in Florida')]
RIDE = {'parrish': (TP + 'north-pole-express-parrish', 'North Pole Express', 'Parrish', 'At the Florida Railroad Museum in Manatee County.'),
        'sebring': (TP + 'santa-express-sebring', 'Santa Express', 'Sebring', 'In Highlands County, south of Lake Wales.'),
        'clewiston': (TP + 'santa-express-clewiston', 'Santa Express on the Sugar Express', 'Clewiston', 'On the south shore of Lake Okeechobee.'),
        'milton': (TP + 'santa-express-milton', 'Santa Express', 'Milton', 'From the West Florida Railroad Museum, east of Pensacola.'),
        'williston': (TP + 'christmas-train-williston', 'The Christmas Train at Kirby Family Farm', 'Williston', 'A farm train southwest of Gainesville.'),
        'goldcoast': ('/museums/gold-coast-railroad-museum-miami-florida', 'Gold Coast Railroad Museum', 'Miami', 'A railroad museum by Zoo Miami.'),
        'plantcity': ('/museums/robert-w-willaford-railroad-museum-at-the-plant-city-union-depot-florida', 'Robert W. Willaford Railroad Museum', 'Plant City', 'In the Plant City Union Depot.')}
def trains(ti, keys, lede):
    return [dict(k='near', who='Christmas trains', ti=ti, lede=lede, rows=[('Dates on its page',) + RIDE[k][0:4] for k in keys])]
