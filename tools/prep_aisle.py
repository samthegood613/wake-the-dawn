"""The front of the painted shul with its aisle clear and the curtain closed, for the Rabbi's Havdalah after Yom Kippur: art/shul_aisle.webp, from art/shul2.webp.
   python3 tools/prep_aisle.py"""
import json
from PIL import Image
i=Image.open('art/shul2.webp').convert('RGB').crop((0,480,1024,1536));i.save('art/shul_aisle.webp',quality=72,method=6)
m=json.load(open('art/meta.json'));m['shul_aisle']=list(i.size);json.dump(m,open('art/meta.json','w'),**({'separators':(',',':')} if ', ' not in open('art/meta.json').read()[:200] else {}))
