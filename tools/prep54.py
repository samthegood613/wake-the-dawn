"""The first pictures painted with Gemini: Daniel and Rachel covering their eyes for Shema (Sam showed the hand himself), the
photo of the first day of school that Mom sends, and chocolate gelt for the dreidel. Run once from the repository root."""
import sys;sys.path.insert(0,'tools')
import json,numpy as np
from PIL import Image
import prep23
from prep23 import key,pieces,save
M=json.load(open('art/meta.json'));prep23.M=M
def person(f,n,like):
    a=key(f);b=max(pieces(a,20000),key=lambda b:(b[2]-b[0])*(b[3]-b[1]));im=Image.fromarray(a).crop(b);H=M[like][1]
    save(im.resize((round(im.width*H/im.height),H),Image.LANCZOS),n)
person('shema-daniel.png','m_shema','m_stand');person('shema-rachel.png','w_shema','w_stand')
for w in 'mw':
    im=Image.open(f"originals/first-day-{'daniel' if w=='m' else 'rachel'}.png").convert('RGB');s=min(im.size);im=im.crop(((im.width-s)//2,(im.height-s)//2,(im.width+s)//2,(im.height+s)//2))
    if w=='w':im=im.crop((int(s*.035),int(s*.035),int(s*.965),int(s*.965)))   # her picture came with a white border
    save(im.resize((520,520),Image.LANCZOS),'kid_'+w,82)
a=key('gelt.png');im=Image.fromarray(a);b=im.getbbox();im=im.crop(b)
save(im.resize((round(im.width*300/im.height),300),Image.LANCZOS),'gelt')
# one coin alone, from the top of the heap
c=im.crop((0,0,im.width,round(im.height*.2)));c=c.crop(c.getbbox());save(c.resize((120,round(c.height*120/c.width)),Image.LANCZOS),'gelt1')
json.dump(M,open('art/meta.json','w'))
