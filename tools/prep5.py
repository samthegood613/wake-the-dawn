import numpy as np,json,cv2
from PIL import Image,ImageOps
from scipy import ndimage as nd
from prep import key,U
Z=(2352,1568)
def K(f):return np.array(key(ImageOps.exif_transpose(Image.open(U+f)).convert('RGB').resize(Z,Image.LANCZOS),60,150))
m=json.load(open('art/meta.json'))
def sv(a,box,h,n,q=88):
    im=Image.fromarray(a).crop(box);w=round((box[2]-box[0])*h/(box[3]-box[1]));im.resize((w,h),Image.LANCZOS).save(f'art/{n}.webp',quality=q,method=6);m[n]=[w,h]
# the women again, on one wide canvas: standing and covering from the first sheet, bowing from the new one
def comps(a,n):
    lb,_=nd.label(a[...,3]>60);sz=nd.sum(np.ones_like(lb),lb,range(1,lb.max()+1));big=[i+1 for i in np.argsort(-sz)[:n]];sl=nd.find_objects(lb)
    return lb,sl,sorted(big,key=lambda i:sl[i-1][0].start)
W=700;H=712
def ppl(a,rows,names,s=1):
    lb,sl,b=comps(a,len(rows)*0+(8 if len(names)==2 else 12))
    for r,p in zip(rows,names):
        for c,i in enumerate(sorted(b[r*4:r*4+4],key=lambda i:sl[i-1][1].start)):
            ys,xs=sl[i-1];y1=ys.stop;xx=np.where((lb[y1-90:y1-30]==i).any(0))[0];cx=int((xx[0]+xx[-1])/2)
            q=a.copy();q[...,3]=np.where(nd.binary_dilation(lb==i,iterations=2),q[...,3],0);w=W/s;h=H/s
            sv(q,(round(cx-w/2),round(y1-h),round(cx+w/2),y1),430,f'kw{c}{p}',86)
ppl(K('2e8a9df7-image.jpg'),[0,1],'sc');bw=K('b87bb56e-image.jpg');ppl(bw,[2],'b',1.32)
m['kw']=[round(W*430/H),430]
for c in range(4):
    for p in 'scb':m.pop(f'kw{c}{p}',None)
# hands, with a plain silhouette for the "not yet washed" shade
h=K('7e07ffd3-image.jpg')
for n,b in(('hL',(220,185,1090,1568)),('hR',(1262,185,2112,1568))):
    sv(h,b,460,n);s=h.copy();s[...,:3]=(42,47,110);yy=np.arange(1568)[:,None];s[...,3]=(s[...,3]*np.clip((1260-yy)/50.,0,1)).astype('uint8');sv(s,b,200,n+'_sh',70)
# shoes: off, on (with a sock in), tied
s=K('5a7948b2-image.jpg');yy,xx=np.mgrid[:1568,:2352]
src=s.copy()
# the inner laces cross between the shoes: take each from the matching clean outer lace of the other shoe
s[860:1240,532:624]=0
s[860:1200,532:627,:]=src[860:1200,532+371:627+371];s2=src.copy();s2[860:1240,532:626]=0;s2[860:1200,526:624]=src[860:1200,526-372:624-372]
sR=s2;Lm=(xx<628)&~((xx>578)&(yy<860));Rm=(xx<1100)&(xx>=524)&~((xx<578)&(yy<860))
def pic(mask):q=(sR if mask is Rm else s).copy();q[...,3]=np.where(mask,q[...,3],0);return q
def sock(q,cx,x0,x1):
    f=q.astype(float);hsv=cv2.cvtColor(q[...,:3],cv2.COLOR_RGB2HSV);poly=np.zeros(q.shape[:2],'uint8')
    cv2.fillPoly(poly,[np.int32([(x0,935),(cx,925),(x1,935),(x1+14,1010),(x1-6,1110),(cx+45,1205),(cx,1216),(cx-45,1205),(x0-2,1110),(x0-12,1010)])],255)
    a=cv2.GaussianBlur(poly,(0,0),4)[...,None]/255.;l=cv2.GaussianBlur(f[...,:3],(0,0),2).mean(-1,keepdims=True)/150.
    d=((xx-cx)/((x1-x0)/2.))[...,None];sh=1.12-.42*np.clip(np.abs(d),0,1)**2-.25*np.clip((960-yy)/40.,0,1)[...,None]
    c=np.array([92,104,140])*(.72+.28*l)*sh;rib=1+.05*np.sin(xx/4.2)[...,None];f[...,:3]=f[...,:3]*(1-a)+np.clip(c*rib,0,255)*a;return f.astype('uint8')
for n,mk,cx,x0,x1,ox in(('shL',Lm,396,300,486,0),('shR',Rm,768,672,860,0)):
    b=(cx-250,295,cx+250,1280);sv(pic(mk),b,420,n+'0');sv(sock(pic(mk),cx,x0,x1),b,420,n+'1')
for n,mk,cx,x0,x1 in(('shL',(xx>1100)&(xx<1776),1594,1498,1684),('shR',xx>=1776,1964,1868,2058)):
    b=(cx-250,295,cx+250,1280);sv(sock(pic(mk),cx,x0,x1),b,420,n+'2')
p=K('5776ab4d-image.jpg');sv(p,(320,260,850,1308),300,'phone');sv(p,(1180,258,2275,1310),480,'card')
json.dump(m,open('art/meta.json','w'))
o=Image.new('RGB',(1700,900),(120,130,160));x=0
for n in('hL','hR','hL_sh','shL0','shR0','shL1','shR1'):i=Image.open(f'art/{n}.webp');o.paste(i,(x,0),i);x+=i.width+6
x=0
for n in('shL2','shR2','kw0s','kw0b','kw2b','kw3b','card'):i=Image.open(f'art/{n}.webp');o.paste(i,(x,460),i);x+=min(i.width,300) if n[0]=='k' else i.width
o.save('q.png')
