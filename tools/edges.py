"""The colour of the top and bottom edge of every large painting, so that on a tall phone the picture ends in its own colours and not in a dark strip.
Run it after new paintings: python3 tools/edges.py   It writes art/edges.json, which build.sh puts into the game as EDGE"""
import json,os
from PIL import Image
m=json.load(open('art/meta.json'));o={}
for f in sorted(os.listdir('art')):
    k=f[:-5]
    if not f.endswith('.webp') or k.endswith(('_g','_p')) or k not in m or m[k][0]<500:continue
    i=Image.open('art/'+f).convert('RGBA');w,h=i.size
    def edge(y):
        s=i.crop((0,y,w,y+max(2,h//60))).resize((1,1),Image.BOX).getpixel((0,0));return None if s[3]<235 else '#%02x%02x%02x'%s[:3]
    a,b=edge(0),edge(h-max(2,h//60))
    if a or b:o[k]=[a or 0,b or 0]
json.dump(o,open('art/edges.json','w'),separators=(',',':'),sort_keys=True);print(len(o))
