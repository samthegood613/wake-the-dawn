"""The little round pictures on the phone, for the contacts who already have a painting: the face is cut from it.
The others are to be painted. Run once, from the repository root."""
import json
from PIL import Image
M=json.load(open('art/meta.json'))
for key,src,x,y,side in (('noa','noa1',128,82,128),('ezra','ez1',170,76,132),('rabbi','rabbi',433,452,210)):
    im=Image.open(f'art/{src}.webp').convert('RGBA').crop((x-side//2,y-side//2,x+side//2,y+side//2)).resize((96,96),Image.LANCZOS)
    im.save(f'art/av_{key}.webp',quality=90,method=6);M['av_'+key]=[96,96];print(key,im.size)
json.dump(M,open('art/meta.json','w'))
