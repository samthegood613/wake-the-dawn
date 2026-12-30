"""The work meeting: ChatGPT's painting of the four colleagues."""
import json
from PIL import Image
from prep23 import save,M
im=Image.open('originals/work-meeting-colleagues.png').convert('RGB');print(im.size)
save(im.crop((8,8,im.width-8,im.height-8)).resize((900,1350),Image.LANCZOS),'work',80)
json.dump(M,open('art/meta.json','w'))
