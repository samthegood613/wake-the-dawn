"""The pot and its lid at the mikveh, seen as I hold them: above the water, the pot under, the lid under.
The same view as dip0 and dip1. Run from the repo root: python3 tools/prep_mikveh_pot.py"""
import json
from PIL import Image
M=json.load(open('art/meta.json'))
for n,f in (('dipp0','pot-above'),('dipp1','pot-under'),('dipl1','lid-under')):
    i=Image.open(f'originals/mikveh-{f}.png').convert('RGB');i=i.resize((700,round(700*i.height/i.width)),Image.LANCZOS).crop((0,0,700,803))  # the same shape as dip0, from the top
    i.save(f'art/{n}.webp',quality=82,method=6);M[n]=list(i.size)
json.dump(M,open('art/meta.json','w'))
