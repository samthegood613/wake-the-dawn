"""The faces Gemini painted for the phone, which Sam approved: nine portraits on one sheet (originals/phone-faces.png).
Each is cut to a head-and-shoulders square, 96 across, as art/av_<key>.webp. The dance teacher is cut to her head, above her straps.
Run once, from the repository root."""
import json
from PIL import Image
M=json.load(open('art/meta.json'));S=Image.open('originals/phone-faces.png').convert('RGB');k=S.width/900
for key,x,y,side in (('mom',165,250,250),('leah',460,270,250),('josh',755,255,250),('kim',170,850,250),('thandi',462,850,250),('studio',752,815,200),('riaan',168,1345,250),('abrahams',748,1360,250)):
    x,y,h=x*k,y*k,side*k/2;im=S.crop((int(x-h),int(y-h),int(x+h),int(y+h))).resize((96,96),Image.LANCZOS)
    im.save(f'art/av_{key}.webp',quality=90,method=6);M['av_'+key]=[96,96]
# Noa's table with Leah and Josh, for Daniel's visit: the same size as the table without them
im=Image.open('originals/noa-table-leah-josh.png').convert('RGB').resize(tuple(M['ntab']),Image.LANCZOS);im.save('art/ntab_g.webp',quality=84,method=6);M['ntab_g']=M['ntab']
json.dump(M,open('art/meta.json','w'))
