"""The Rabbi as Sam approved him, drawn like Daniel, in the light trousers: with the cup, reading, laughing and showing. Run once, from the repository root."""
import sys;sys.path.insert(0,'tools')
import json,numpy as np
from prep23 import key,pieces,save
import prep23
from PIL import Image
M=json.load(open('art/meta.json'));prep23.M=M
a=key('rabbi-poses-2.png');P=sorted(pieces(a,6000),key=lambda b:b[0]);im=Image.fromarray(a);print(P);bot=max(b[3] for b in P);top=min(b[1] for b in P)
for n,b in zip(('rb_cup','rb_read','rb_laugh','rb_show'),P):
    i=im.crop((b[0]-3,top,b[2]+3,bot+2));save(i.resize((round(i.width*700/i.height),700),Image.LANCZOS),n)
# Sam: "forehead was too big". In the reading pose it is drawn taller than in the other three, so that band is made shorter
import numpy as np
i=Image.open('art/rb_read.webp').convert('RGBA');a=np.asarray(i).astype(float);a[...,:3]*=a[...,3:]/255;t,b=18,62
band=np.asarray(Image.fromarray(a[t:b].round().astype('uint8'),'RGBA').resize((i.width,27),Image.LANCZOS)).astype(float)
n=np.concatenate([np.zeros((b-t-27,i.width,4)),a[:t],band,a[b:]]);n[...,:3]=np.clip(n[...,:3]/np.maximum(n[...,3:],1)*255,0,255)
save(Image.fromarray(n.round().astype('uint8'),'RGBA'),'rb_read')
json.dump(M,open('art/meta.json','w'))
