# The meat pot and the milk spoon: the shop labels on two paintings become coloured bands. Run from the repo root.
import json,numpy as np
from PIL import Image
from scipy import ndimage as nd
def label(n):
    a=np.array(Image.open(f'art/{n}.webp').convert('RGBA')).astype(float);r,g,b,al=[a[...,i] for i in range(4)]
    m=(al>200)&(np.minimum(np.minimum(r,g),b)>196)&(a[...,:3].max(2)-a[...,:3].min(2)<26)
    m=nd.binary_opening(m,iterations=2);l,k=nd.label(m);s=nd.sum(m,l,range(1,k+1));return a,nd.binary_fill_holes(l==1+int(np.argmax(s)))
def tint(a,m,c):
    m=nd.gaussian_filter(nd.binary_dilation(m,iterations=2).astype(float),.8)[...,None];v=a[...,:3].mean(2,keepdims=True)/245
    a[...,:3]=a[...,:3]*(1-m)+np.clip(np.array(c)*v,0,255)*m;return a
def save(a,n):
    im=Image.fromarray(a.clip(0,255).astype('uint8'));im.save(f'art/{n}.webp',quality=88,method=6);M=json.load(open('art/meta.json'));M[n]=list(im.size);json.dump(M,open('art/meta.json','w'))
if __name__=='__main__':
    a,m=label('k_pot_s');save(tint(a,m,(196,62,52)),'k_pot_r')
    # the spoon's label is a flag: keep the part wrapped round the handle, and cut the rest away
    a,m=label('k_spoon_s');Y,X=np.mgrid[:a.shape[0],:a.shape[1]]
    # the handle runs from its hole (29,322) to the neck (178,150): u is along it, v is across it
    p=np.array([29.,322.]);d=np.array([178.,150.])-p;d/=np.hypot(*d);u=(X-p[0])*d[0]+(Y-p[1])*d[1];v=-(X-p[0])*d[1]+(Y-p[1])*d[0]
    e=30.5-(u-20)*.037;near=(u>84)&(u<178)
    c=a[...,:3];pale=near&(v<=e)&(c.min(2)>120)&(c.max(2)-c.min(2)<34)&nd.binary_dilation(m,iterations=16)
    a=tint(a,(m|pale)&(v<=e),(62,112,186));k=np.clip(e-v+.5,0,1);a[...,3]=np.where(near,a[...,3]*k,a[...,3])
    ink=np.where(near,np.clip(2.6-np.abs(e-v-1.2),0,1),0)[...,None];a[...,:3]=a[...,:3]*(1-ink)+np.array((58,36,23))*ink;save(a,'k_spoon_b')
