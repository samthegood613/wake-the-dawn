"""Painter's wood from above (art/cs_wood.webp) as a grain without a colour of its own: the dark lines are dark brown and see-through, the light ones pale.
src/items/wood-grain.js lays it over every table, board and floor that is drawn in one plain brown. Run once, from the repository root."""
import json,numpy as np
from PIL import Image,ImageFilter
i=Image.open('art/cs_wood.webp').convert('RGB');L=np.array(i.convert('L')).astype(float)
soft=np.array(i.convert('L').filter(ImageFilter.GaussianBlur(40))).astype(float)
# the slow changes from light to dark are kept at half their strength, so that the same patch isn't seen again and again
d=(L-soft)+(soft-soft.mean())*.5
a=np.clip(np.abs(d)*2.7,0,130)
o=np.zeros(L.shape+(4,),'uint8');dark=d<0
o[dark]=[70,34,10,0];o[~dark]=[255,232,190,0];o[...,3]=np.where(dark,a,a*.7)
Image.fromarray(o).save('art/grain.webp',quality=40,alpha_quality=35,method=6)
M=json.load(open('art/meta.json'));M['grain']=[800,400];json.dump(M,open('art/meta.json','w'))
