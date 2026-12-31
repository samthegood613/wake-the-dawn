"""ChatGPT's paintings of 31 December: the Noa Sam chose, in the three poses, the wedding dancing and the hall. Run once, from the repository root."""
import sys;sys.path.insert(0,'tools')
import json,numpy as np
from prep23 import key,pieces,save
import prep23
from PIL import Image
M=json.load(open('art/meta.json'));prep23.M=M
def cut(f,least=6000):
    a=key(f);q=np.array(a).astype(float);t=np.clip(q[...,1]-np.maximum(q[...,0],q[...,2]),0,None);w=(q[...,0]>150)&(q[...,2]>120);q[...,1]-=np.where(w,t,0)
    return Image.fromarray(q.clip(0,255).astype('uint8')),pieces(a,least)
im,P=cut('noa-poses.png');P=sorted(P,key=lambda b:b[0]);print(P);top=min(b[1] for b in P);bot=max(b[3] for b in P)
for n,b in zip(('noa1','noa2','noa3'),P):
    i=im.crop((b[0]-3,top,b[2]+3,bot));save(i.resize((round(i.width*620/i.height),620),Image.LANCZOS),n)
im,P=cut('wedding-dancing.png');P=sorted(P,key=lambda b:(b[1]>im.height*.45,b[0]));print(P)
for n,b in zip(('dn_w','dn_m','dn_n','dn_e'),P):save(im.crop((b[0]-3,b[1]-3,b[2]+3,b[3]+3)),n)
i=Image.open('originals/wedding-hall.png').convert('RGB');save(i.crop((6,6,i.width-6,i.height-6)).resize((900,1350),Image.LANCZOS),'hall',78)
json.dump(M,open('art/meta.json','w'))
# Sam as the Rabbi: with the cup, reading, sitting and laughing
M=json.load(open('art/meta.json'));prep23.M=M
im,P=cut('rabbi-poses.png');P=sorted(P,key=lambda b:b[0]);print(P);bot=max(b[3] for b in P);top=min(b[1] for b in P)
for n,b in zip(('rb_cup','rb_read','rb_sit','rb_laugh'),P):
    i=im.crop((b[0]-3,top,b[2]+3,bot+2));save(i.resize((round(i.width*700/i.height),700),Image.LANCZOS),n)
json.dump(M,open('art/meta.json','w'))
