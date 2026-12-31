"""The Rabbi's icon on the phone: his face from the painting of the shiur, which Sam likes best. python3 tools/prep_rabbi_icon.py"""
import json
from PIL import Image
i=Image.open('originals/rabbi-shiur.png').convert('RGB');W,H=i.size;s=int(.27*W);x=int(.48*W-s/2);y=int(.24*H)
i.crop((x,y,x+s,y+s)).resize((160,160),Image.LANCZOS).save('art/av_rabbi.webp',quality=90,method=6)
M=json.load(open('art/meta.json'));M['av_rabbi']=[160,160];json.dump(M,open('art/meta.json','w'),separators=(',',':'))
