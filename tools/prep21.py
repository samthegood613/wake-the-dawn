# In shul, the outfit chosen that morning: Rachel's skirt (kw3) in green and plum, Daniel's shirt (km0) in blue and green
import numpy as np
from PIL import Image
from scipy import ndimage as nd
def load(n):
    a=np.array(Image.open(f'art/{n}.webp').convert('RGBA')).astype(float);return a,a[...,:3]/255
def save(a,c,m,rgb,o):
    m=np.clip(nd.gaussian_filter(m.astype(float),.7),0,1)[...,None];a=a.copy();a[...,:3]=np.clip(c*(1-m)+rgb*m,0,1)*255;Image.fromarray(a.astype('uint8'),'RGBA').save(f'art/{o}.webp',quality=88,method=6)
for p in 'scbl':
    a,c=load('kw3'+p);b=(c[...,2]-c[...,0]>.05)&(c[...,2]>c[...,1]-.02);yy=np.arange(len(a))[:,None]/len(a);m=b&(yy>(.45 if p=='l' else .8))
    l=(c@[.3,.59,.11])[...,None]
    save(a,c,m,l*np.array((.72,1.12,.66)),'kw3'+p+'_g');save(a,c,m,l*np.array((1.02,.72,1.16)),'kw3'+p+'_p')
    # the shirt: pale, hardly any colour, and joined up. Skin, straps, tzitzit and trousers are left out
    a,c=load('km0'+p);hi,lo=c.max(-1),c.min(-1);H=len(a);m=(a[...,3]>60)&(lo>.5)&(hi-lo<.17);lb,_=nd.label(m);sz=np.bincount(lb.ravel());sz[0]=0;m=np.isin(lb,np.where(sz>max(350,sz.max()*.03))[0]);m=nd.binary_closing(m,iterations=2)&(hi-lo<.2)
    save(a,c,m,c*np.array((.74,.88,1.03)),'km0'+p+'_g');save(a,c,m,c*np.array((.80,1.0,.84)),'km0'+p+'_p')
