"""The side-by-side shul, and the Rabbi's scene with the taller mechitza."""
import json,os
from PIL import Image
M=json.load(open('art/meta.json'))
def save(im,n,q):
    im.save(f'art/{n}.webp',quality=q,method=6);M[n]=list(im.size);print(n,im.size,os.path.getsize(f'art/{n}.webp'))
im=Image.open('originals/shul-side-by-side.png').convert('RGB').crop((8,8,1016,1520));save(im.resize((1024,1536),Image.LANCZOS),'shul2',84)
im=Image.open('originals/rabbi-head-height-mechitza.png').convert('RGB');save(im.crop((6,6,im.width-6,im.height-6)).resize((900,1350),Image.LANCZOS),'rabbi',78)
from prep23 import key,pieces
a=key("breakfast-rusk-jar.png");b=pieces(a)[0];p=Image.fromarray(a).crop(b);save(p.resize((110,round(p.height*110/p.width)),Image.LANCZOS),"rjar",88)
json.dump(M,open('art/meta.json','w'))
