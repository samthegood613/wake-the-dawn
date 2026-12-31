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
json.dump(M,open('art/meta.json','w'))
