"""Cloth shoes for Yom Kippur: the same figures, with the leather shoes turned to pale canvas. Run from the project folder."""
import json
import numpy as np
from PIL import Image
M=json.load(open('art/meta.json'))
def canvas(a,top,skin=150,ink=34):
    """a: RGB(A) array. Below the row `top`, what is darker than `skin` becomes pale cloth, and the ink lines stay"""
    b=a.astype(float);L=b[...,:3]@[.3,.59,.11];row=np.arange(a.shape[0])[:,None]>=top
    m=row&(L<skin)&(L>ink)
    lo,hi=np.percentile(L[m],4),np.percentile(L[m],97);t=np.clip((L-lo)/(hi-lo),0,1)[...,None]**.55
    new=np.array([112,108,104])*(1-t)+np.array([236,231,222])*t
    b[...,:3]=np.where(m[...,None],new,b[...,:3]);return b.clip(0,255).astype('uint8')
for n,f,s in(('m_shab',.924,190),('m_shab_bl',.924,190),('fm2',.917,190),('fm3',.921,190),('fw2',.921,125),('fw3',.944,125),('km1l_x',.952,190),('kw0l',.964,150),*[(f'w_shab_{c}',.92,166) for c in('pl','te','co')],*[(f'w_shabs_{c}',.92,166) for c in('pl','te','co')]):
    i=Image.open(f'art/{n}.webp').convert('RGBA');a=canvas(np.array(i),int(i.height*f),s,22 if n[0]=='k' else 34)
    Image.fromarray(a).save(f'art/{n}_yk.webp',quality=90,method=6);M[n+'_yk']=list(i.size)
# the man at the end of the row in Painter's side aisle
i=Image.open('art/yz_side.webp').convert('RGB').crop((328,1184,384,1222));a=np.array(i);L=a@[.3,.59,.11];b=canvas(a,4,92);b[L>=92]=a[L>=92];b[:,:10]=a[:,:10];b[:,49:]=a[:,49:];b[35:]=a[35:]
Image.fromarray(b).save('art/yz_sh.webp',quality=92);M['yz_sh']=list(i.size)
# Tisha B'Av: only the shoes of the weekday figures, to lay over them, so that they fit every colour of clothes. Each is the bottom of its picture, cut at CUT of the height
CUT=.9
for n,f,s in(('m_stand',.908,150),('w_stand',.93,164)):
    i=Image.open(f'art/{n}.webp').convert('RGBA');a=np.array(i);o=a[...,:3].astype(int);b=canvas(a,int(i.height*f),s)
    b[...,3]=np.where((np.abs(o-b[...,:3]).sum(2)>0)&(o[...,2]<=o[...,0]+7),b[...,3],0);y=int(i.height*CUT);c=Image.fromarray(b).crop((0,y,i.width,i.height))
    c.save(f'art/{n[0]}_cv.webp',quality=92,method=6);M[n[0]+'_cv']=list(c.size)
json.dump(M,open('art/meta.json','w'))
