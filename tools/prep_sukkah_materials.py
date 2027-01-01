"""What goes on the roof, and what hangs under it: Painter's twelve things on green (originals/sukkah-materials.png). Run from the root."""
import sys,json,numpy as np
from PIL import Image
from scipy import ndimage as nd
sys.path.insert(0,'tools')
from prep23 import key,pieces
M=json.load(open('art/meta.json'));a=key('sukkah-materials.png');h,w=a.shape[:2]
N=[['planks','palm','bamboo','plastic'],['iron','door','card','vine'],['chain','pics','fruit','lights']]
for r in range(3):
    for c in range(4):
        q=a[h*r//3:h*(r+1)//3,w*c//4:w*(c+1)//4];m=q[...,3]>90
        l,_=nd.label(nd.binary_dilation(m,iterations=3));m&=l==np.bincount(l[l>0]).argmax();q=q.copy();q[~nd.binary_dilation(m,iterations=2)]=0
        y,x=np.where(m);i=Image.fromarray(q[y.min():y.max()+1,x.min():x.max()+1]);i.thumbnail((200,150),Image.LANCZOS)
        n='sm_'+N[r][c];i.save(f'art/{n}.webp',quality=86,method=6);M[n]=[i.width,i.height]
json.dump(M,open('art/meta.json','w'))
