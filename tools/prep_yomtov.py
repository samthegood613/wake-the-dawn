"""The Yom Tov kitchen: the hob from above with what stands on it, and the food on its plates. Cut from originals/yom-tov-hob.png and yom-tov-plates.png.
Run from the project folder."""
import json
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as nd
M=json.load(open('art/meta.json'));HOB,PL=[Image.open(f'originals/yom-tov-{n}.png').convert('RGB') for n in('hob','plates')]
K=1774/1200
def key(i,box,soft=0):
    """the green goes, and no green is left on the edges"""
    a=np.asarray(i.crop([round(v*K) for v in box])).astype(float);o=np.maximum(a[...,0],a[...,2]);g=a[...,1]-o
    al=1-np.clip(g/(200 if soft else 70),0,1)
    if not soft:
        L,n=nd.label(al>.4);al=np.where(L==1+np.argmax(nd.sum(al>.4,L,range(1,n+1))),al,0) if n else al
        h=nd.binary_fill_holes(al>.4)&(g<45);al=np.maximum(al,h)
    a[...,1]=np.where(al<1,np.minimum(a[...,1],o),a[...,1]);a=np.dstack([a,al*255]).clip(0,255).astype('uint8');r=Image.fromarray(a);b=r.getchannel('A').point(lambda v:255*(v>30)).getbbox();return r.crop(b)
def save(n,i,h,q=80):
    i=i.resize((round(i.width*h/i.height),h),Image.LANCZOS);i.save(f'art/{n}.webp',quality=q,method=6);M[n]=[i.width,i.height]
def disc(i,cx,cy,r):
    m=Image.new('L',i.size,0);ImageDraw.Draw(m).ellipse((cx-r,cy-r,cx+r,cy+r),fill=255);return m.filter(ImageFilter.GaussianBlur(1.5))
def dye(i,c,lo=.55,hi=1.35,blur=0):
    """the painted bubbles in another colour"""
    g=i.convert('L');g=g.filter(ImageFilter.GaussianBlur(blur)) if blur else g;v=np.asarray(g).astype(float);v=(v-v.min())/(np.ptp(v) or 1);v=lo+(hi-lo)*v
    return Image.fromarray((v[...,None]*np.array(c)).clip(0,255).astype('uint8')).convert('RGBA')
if __name__=='__main__':
    save('yt_hob',key(HOB,(30,28,292,282)),440,78)
    pot=key(HOB,(305,34,598,272));X=pot.width*.498;Y=pot.height*.522;R=pot.height*.425
    water=pot.crop((int(X-R),int(Y-R),int(X+R),int(Y+R)))
    pan=key(HOB,(615,15,905,272));px,py,pr=pan.width*.321,pan.height*.636,pan.height*.30
    metal=pan.crop((int(px-pr),int(py-pr),int(px+pr),int(py+pr))).resize(water.size,Image.LANCZOS)
    def fill(base,inner,cx,cy,r):
        o=base.copy();l=Image.new('RGBA',base.size);l.paste(inner.resize((int(2*r),int(2*r)),Image.LANCZOS),(int(cx-r),int(cy-r)));m=disc(base,cx,cy,r*.97);return Image.composite(l,o,m)
    save('yt_pot0',fill(pot,metal,X,Y,R),210);save('yt_soup0',fill(pot,dye(water,(222,140,62),.86,1.06,9),X,Y,R),210);save('yt_soup1',fill(pot,dye(water,(216,131,58)),X,Y,R),210);save('yt_stew',fill(pot,dye(water,(150,86,50)),X,Y,R),210)
    save('yt_sauce',fill(pan,dye(water,(196,62,52)),px,py,pr),260)
    save('yt_kettle',key(HOB,(912,48,1165,275)),180);save('yt_ring',key(HOB,(40,335,265,555),1),190,70)
    save('yt_candle',key(HOB,(392,300,510,578)),300);save('yt_taper0',key(HOB,(730,318,772,575)),230);save('yt_taper1',key(HOB,(1030,296,1072,575)),250)
    for n,b in(('yt_eggs',(12,85,250,270)),('yt_fish',(248,85,482,270)),('yt_rice',(482,85,716,270)),('yt_noodles',(716,85,950,270)),('yt_cake',(482,348,718,530))):save(n,key(PL,b),190)
    # the roll without its plate: it's the brown that touches the middle
    r=key(PL,(248,348,482,530));a=np.asarray(r).copy();c=a[...,:3].astype(int);s=nd.binary_opening((c[...,0]-c[...,2]>62)&(a[...,3]>200),iterations=2);L,n=nd.label(s);s=nd.binary_fill_holes(nd.binary_closing(L==L[a.shape[0]//2,a.shape[1]//2],iterations=5));s=nd.binary_dilation(s,iterations=2)
    a[...,3]=np.asarray(Image.fromarray((s*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1)));r=Image.fromarray(a);save('yt_bread',r.crop(r.getbbox()),150)
    json.dump(M,open('art/meta.json','w'),separators=(',',':'))
