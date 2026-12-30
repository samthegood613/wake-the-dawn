"""A real bookshelf: the painted bookcase from the living room, close up and emptied, with ChatGPT's painted spines and paper."""
import json
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as N
from prep23 import save,M
U=2.6 # pixels for each unit; units are the ones I measured the bookcase in
im=Image.open('originals/2dcbd20b-image.jpg').convert('RGB');k=im.width/1800
def box(x0,y0,x1,y1):return tuple(q*k for q in(330+x0/1.5,100+y0/1.5,330+x1/1.5,100+y1/1.5))
X0,Y0,X1,Y1=222,226,572,704
c=im.resize((round((X1-X0)*U),round((Y1-Y0)*U)),Image.LANCZOS,box=box(X0,Y0,X1,Y1)).filter(ImageFilter.UnsharpMask(2.2,60,2));a=np.array(c).astype(float)
px=lambda x:int((x-X0)*U);py=lambda y:int((y-Y0)*U)
grain=np.array(im.resize((a.shape[1],a.shape[0]),Image.LANCZOS,box=box(262,875,366,1035)).convert('L')).astype(float);grain-=N.gaussian_filter(grain,60)
# shelf: inside left, top, right, bottom; what to keep; a clean column to copy the wood from
for (l,t,r,b),keep,clean in(((238,268,566,375),(443,278,508,372),(428,438)),((236,404,566,522),(374,447,463,519),(462,470)),((236,548,566,671),(440,586,486,669),(424,436))):
    L,T,R,B=px(l),py(t),px(r),py(b);col=a[T:B,px(clean[0]):px(clean[1])].mean(1);col=N.gaussian_filter1d(col,14,axis=0)
    f=np.repeat(col[:,None],R-L,1)+grain[T:B,L:R,None]*.6
    y=np.linspace(0,1,B-T)[:,None,None];x=np.minimum(np.linspace(0,1,R-L),np.linspace(1,0,R-L))[None,:,None];f*=1-.22*np.exp(-y*7)-.13*np.exp(-x*22)
    m=np.ones((B-T,R-L));kx0,ky0,kx1,ky1=px(keep[0])-L,py(keep[1])-T,px(keep[2])-L,py(keep[3])-T;m[max(0,ky0):ky1,kx0:kx1]=0;m=N.gaussian_filter(m,5)[...,None]
    e=np.minimum.reduce([np.ones((B-T,R-L)),np.arange(R-L)[None,:]/3+0*m[...,0],np.arange(R-L)[None,::-1]/3+0*m[...,0],np.arange(B-T)[:,None]/10+0*m[...,0],np.arange(B-T)[::-1,None]/2+0*m[...,0]])[...,None];m=m*np.clip(e,0,1)
    a[T:B,L:R]=a[T:B,L:R]*(1-m)+f*m
save(Image.fromarray(a.clip(0,255).astype('uint8')),'case',78)
s=Image.open('originals/bookshelf-spines-and-open-book.png').convert('RGB');z=s.width/1400
for n,x in(('red',292),('green',523),('blue',753),('brown',985)):
    q=np.array(s.crop((int(x*z),int(22*z),int((x+122)*z),int(386*z)))).astype(int);g=(q[...,1]-np.maximum(q[...,0],q[...,2]))
    al=np.clip(1-(g-30)/60,0,1);al=N.grey_erosion(al,size=(3,3));q[...,1]=np.minimum(q[...,1],np.maximum(q[...,0],q[...,2])+12)
    o=Image.fromarray(np.dstack([q,al*255]).clip(0,255).astype('uint8'));o=o.crop(o.getchannel('A').point(lambda v:255*(v>90)).getbbox());save(o,'sp_'+n,86)
save(s.crop((int(715*z),int(470*z),int(1040*z),int(850*z))),'paper',76)
json.dump(M,open('art/meta.json','w'))
