"""The kiddush hall on Shabbat morning, full of people: ChatGPT's portrait painting, kept whole so it fills a phone from side to side."""
import json
from PIL import Image
M=json.load(open('art/meta.json'))
im=Image.open('originals/shabbat-kiddush-hall.png').convert('RGB')
im.save('art/kiddush.webp',quality=84,method=6);M['kiddush']=list(im.size);print('kiddush',im.size)
json.dump(M,open('art/meta.json','w'),separators=(',',':'))
