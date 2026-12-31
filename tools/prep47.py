"""ChatGPT's second batch of 31 December: the chairs, Noa dressed for a wedding, the guests from behind, the shiur, and Noa's table.
Run once, from the repository root, and then tools/prep40.py for the Rabbi's table."""
import sys;sys.path.insert(0,'tools')
import json,numpy as np
from prep23 import key,pieces,save
import prep23
from PIL import Image
M=json.load(open('art/meta.json'));prep23.M=M
def cut(f,least=6000):
    a=key(f);q=np.array(a).astype(float);t=np.clip(q[...,1]-np.maximum(q[...,0],q[...,2]),0,None);w=(q[...,0]>150)&(q[...,2]>120);q[...,1]-=np.where(w,t,0)
    return Image.fromarray(q.clip(0,255).astype('uint8')),pieces(a,least)
def one(im,b,n,h):i=im.crop((b[0]-3,b[1]-3,b[2]+3,b[3]+3));save(i.resize((round(i.width*h/i.height),h),Image.LANCZOS),n)
im,P=cut('wedding-chairs.png');P=sorted(P,key=lambda b:b[0]);print(P)
for n,b in zip(('ch_w','ch_m'),P):one(im,b,n,660)
im,P=cut('noa-wedding.png');print(P);one(im,max(P,key=lambda b:b[2]-b[0]),'dn_n',507)
im,P=cut('shul-wedding-crowd-backs.png',3000);P=sorted(P,key=lambda b:(b[1]>im.height*.4,b[0]));print(P)
for n,b in zip(('gm0','gm1','gm2','gm3','gw0','gw1','gw2','gw3'),P):one(im,b,n,440)
for f,n in(('rabbi-shiur','rabbi'),('noa-tu-bishvat-table','ntab'),('noa-pours-tea','npour')):
    i=Image.open(f'originals/{f}.png').convert('RGB');save(i.crop((6,6,i.width-6,i.height-6)).resize((900,1350),Image.LANCZOS),n,78)
json.dump(M,open('art/meta.json','w'))
