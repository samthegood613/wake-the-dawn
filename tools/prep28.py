"""The night of Shavuot: ChatGPT's painting of people learning in shul."""
import json
from PIL import Image
from prep23 import save,M
im=Image.open('originals/shavuot-night-learning.png').convert('RGB');print(im.size)
save(im.crop((8,8,im.width-8,im.height-8)).resize((900,1350),Image.LANCZOS),'shav',80)
json.dump(M,open('art/meta.json','w'))
