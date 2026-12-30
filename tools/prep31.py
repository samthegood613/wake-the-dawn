"""The search for chametz: a rusk without its plate, and the fire lifted off its tin so that it can move."""
import json
import numpy as np
from PIL import Image
from scipy import ndimage as N
from prep23 import save,M
def big(m):
    l,n=N.label(m);return N.binary_fill_holes(l==1+np.argmax(np.bincount(l.ravel())[1:]))
for s,d in(('ru0','rusk'),('ru1','rusk2')):
    a=np.array(Image.open(f'art/{s}.webp').convert('RGBA')).astype(int);m=big((a[...,0]-a[...,2]>75)&(a[...,3]>200));m=N.binary_dilation(m,iterations=2)
    a[...,3]=np.minimum(a[...,3],N.gaussian_filter(m.astype(float),.8)*255);i=Image.fromarray(a.astype('uint8'));save(i.crop(Image.fromarray((m*255).astype('uint8')).getbbox()),d,86)
a=np.array(Image.open('art/tin1.webp').convert('RGBA')).astype(int);y,x=np.mgrid[:a.shape[0],:a.shape[1]]
m=big((a[...,0]-a[...,2]>70)&(a[...,3]>120)&(y<194)&(abs(x-120)<np.where(y<152,60,50*np.sqrt(np.clip(1-((y-150)/45)**2,0,1)))));f=a.copy();f[...,3]=np.minimum(a[...,3],N.gaussian_filter(m.astype(float),1)*255)
save(Image.fromarray(f.astype('uint8')).crop((55,0,185,196)),'fire',88)
t=a.copy();t[:160][N.binary_dilation(m,iterations=3)[:160]]=0;t[:158]=0
e=((x-120)/96)**2+((y-178)/13.5)**2;k=np.clip((1-e)*6,0,1)[...,None];d=np.dstack([92-(y-165)*.9,52-(y-165)*.7,30-(y-165)*.4]).clip(18,255)
w=(a[...,0]-a[...,2]>70)&(y<176);t[w,:3]=[196,186,160]
t[...,:3]=(t[...,:3]*(1-k)+d*k).astype(int);t[...,3]=np.where(e<1,255,t[...,3])
save(Image.fromarray(t.clip(0,255).astype('uint8')).crop((0,156,240,392)),'tin2',88)
json.dump(M,open('art/meta.json','w'))
