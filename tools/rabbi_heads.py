"""The Rabbi's outfits with his approved head (team/rabbi/stage-2-body-c.png), unchanged, on each body. Only the kippah's colour differs.
python3 tools/rabbi_heads.py <folder with front.png and o1..o7.png>   writes team/rabbi/stage-5-*.png"""
import sys,cv2,numpy as np
from PIL import Image,ImageDraw
D=sys.argv[1]+'/';F=np.array(Image.open(D+'front.png').convert('RGB')).astype(np.float32)
green=lambda a:(a[...,1]>130)&(a[...,0]<a[...,1]*.72)&(a[...,2]<a[...,1]*.72)
H,W=F.shape[:2];m=Image.new('L',(W,H),0);d=ImageDraw.Draw(m)
d.polygon([(205,30),(390,30),(390,205),(366,212),(354,238),(330,256),(298,264),(266,256),(242,238),(228,212),(205,205)],fill=255)
mask=(np.array(m)>0)&~green(F)
lum=F.mean(2);yy,xx=np.mgrid[:H,:W]
kip=mask&(yy<92)&(lum<125)
n,lab,st,_=cv2.connectedComponentsWithStats(kip.astype('uint8'),8);kip=lab==(1+np.argmax(st[1:,4]))
kip=cv2.morphologyEx(kip.astype('uint8'),cv2.MORPH_CLOSE,np.ones((5,5)))>0;kip&=mask
ed=cv2.distanceTransform(kip.astype('uint8'),cv2.DIST_L2,5)
def head(k):
    a=F.copy()
    if k=='white':
        v=np.clip(222+.5*(lum-60),205,250);t=np.clip((ed-1.5)/1.5,0,1)[...,None]*kip[...,None];a=a*(1-t)+np.stack([v,v,v*.985],-1)*t
    if k=='knit':
        top=np.array([np.where(kip[:,x])[0].min() if kip[:,x].any() else 0 for x in range(W)]);bot=np.array([np.where(kip[:,x])[0].max() if kip[:,x].any() else 1 for x in range(W)])
        f=np.clip((yy-top[None])/np.maximum(bot-top,1)[None],0,1);c=np.zeros_like(a);c[:]=(120,28,48)
        for lo,hi,rgb in((.42,.52,(235,232,226)),(.52,.64,(120,146,190)),(.64,.74,(44,62,112)),(.74,.84,(235,232,226))):c[(f>=lo)&(f<hi)]=rgb
        c*=np.clip(.85+(lum-60)/250,.7,1.1)[...,None];t=np.clip((ed-1)/1.5,0,1)[...,None]*kip[...,None];a=a*(1-t)+c*t
    return a
N={'o1':('wedding','white'),'o2':('weekday-shul','knit'),'o3':('shabbat','white'),'o4':('yom-tov','white'),'o5':('sunday','grey'),'o7':('yom-kippur','white')}
for o,(name,k) in N.items():
    B=np.array(Image.open(D+o+'.png').convert('RGB')).astype(np.float32);nb=~green(B);r=np.where(nb.sum(1)>8)[0];t,b=r[0],r[-1];s=(b-t)/1463*1.07
    cx=np.where(nb[t+int((b-t)*.05)])[0].mean();h,w=B.shape[:2]
    bb=t+(264-46)*(b-t)/1463*1.07   # the bottom of the beard
    M=np.float32([[s,0,cx-297*s],[0,s,bb-264*s]])
    A=cv2.warpAffine(head(k),M,(w,h),flags=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC,borderValue=(0,255,0));K=cv2.warpAffine(mask.astype(np.float32),M,(w,h))
    lim=bb-.030*(b-t);Y=np.mgrid[:h,:w][0]
    B[(Y<lim)]=(0,255,0)            # the head Artist painted, out
    K=np.clip(cv2.GaussianBlur(K,(0,0),.7)*1.6-.45,0,1)[...,None];B=B*(1-K)+A*K
    Image.fromarray(np.clip(B,0,255).astype('uint8')).save(f'team/rabbi/stage-5-{name}.png')
