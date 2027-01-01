"""Daniel's left arm and his head with no tefillin on them yet, and the head tefillin as a thing to pick up.
From the picture Sam approved (originals/daniel-tefillin-review-2.png): the straps are painted out, and the game draws them (STRAP in src/items/tefillin.js).
t_bare is 210 by 540 of that painting, from (540,350), three times as large. Painter's own bare arm and head can replace t_bare and t_hbare at the same size."""
import json,sys,cv2,numpy as np
from PIL import Image,ImageFilter
sys.path.insert(0,'tools')
from prep23 import key,M
K=3;X0,Y0,X1,Y1=540,350,750,890
src=key('daniel-tefillin-review-2.png').astype(np.float32)
A=src[Y0:Y1,X0:X1];al=A[...,3]
up=lambda v:cv2.resize(v,None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC)
P=lambda pts:np.array([((x-X0)*K,(y-Y0)*K) for x,y in pts],np.int32)
rgb=np.clip(up(A[...,:3]),0,255);a=np.clip(up(al),0,255)
H,W=a.shape
def poly(*ps):
    m=np.zeros((H,W),np.uint8)
    for p in ps:cv2.fillPoly(m,[P(p)],255)
    return m
def smooth(pts,n=60):
    """a soft curve through the points"""
    p=np.array(pts,float);t=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]
    from scipy.interpolate import PchipInterpolator as C
    s=np.linspace(0,t[-1],n);return np.c_[C(t,p[:,0])(s),C(t,p[:,1])(s)]
def ink(pts,w=3.2,c=(48,28,20)):
    cv2.polylines(rgb,[((smooth(pts)-[X0,Y0])*K*16).astype(np.int32)],False,c,max(1,round(w)),cv2.LINE_AA,4)
def blend(fill,m,r=1.2):
    f=cv2.GaussianBlur((m>0).astype(np.float32),(0,0),r)[...,None];rgb[:]=rgb*(1-f)+fill*f
# the shirt: no strap hanging on it, and no corner of a box. Row by row, from the cloth on the left of the strap to the cloth on its right
def across(l,r):
    """l, r: the left and right edge of what goes, as points from top to bottom"""
    l,r=smooth(l,400),smooth(r,400)
    for y in range(int((l[0,1]-Y0)*K),int((l[-1,1]-Y0)*K)):
        q=y/K+Y0;i,j=[int((np.interp(q,e[:,1],e[:,0])-X0)*K) for e in(l,r)];i,j=max(i,0),min(j,W-1)
        c,d=rgb[y,max(0,i-4):i+1].mean(0),rgb[y,j:j+4].mean(0);rgb[y,i:j]=c+(d-c)*np.linspace(0,1,j-i)[:,None];a[y,i:j]=255
white=np.full_like(rgb,(246,240,234))
m=poly([(560,472),(592,455),(598,470),(590,530),(586,530),(566,516)]);blend(white,m,4);a[m>0]=255
across([(557,350),(563,410),(564,450),(564,520),(567,580),(573,680),(577,779)],[(575,350),(579,390),(580,450),(580,520),(584,580),(588,640),(592,700),(596,777)])
# trousers below the shirt: one strap's end
m=poly([(576,786),(597,779),(597,795),(594,830),(585,856),(576,846)]);blend(np.roll(rgb,-34*K,axis=0),m);blend(np.roll(np.roll(rgb,18*K,axis=1),-16*K,axis=0),m)
ink([(566,785),(574,784),(584,781),(597,776)],3)
# the arm, straightened row by row, so that the skin between two windings fills the winding
L=smooth([(586,461),(587,500),(589,525),(594,550),(600,580),(606,608),(613,633),(624,662),(638,692),(648,716),(655,735),(658,752)],400)
R=smooth([(639,461),(646,488),(650,508),(655,535),(661,555),(669,575),(675,594),(680,614),(683,637),(687,662),(691,687),(695,712),(700,737),(705,752)],400)
ys=np.arange((461-Y0)*K,(752-Y0)*K);lx=(np.interp(ys/K+Y0,L[:,1],L[:,0])-X0)*K;rx=(np.interp(ys/K+Y0,R[:,1],R[:,0])-X0)*K
U=160;u=np.linspace(.035,.965,U);mx=(lx[:,None]+(rx-lx)[:,None]*u).astype(np.float32);my=np.repeat(ys[:,None],U,1).astype(np.float32)
flat=cv2.remap(rgb,mx,my,cv2.INTER_LINEAR);hsv=flat.max(2);sat=flat[...,0]-flat[...,2]
dark=(hsv<165)|(sat<22);bx=(np.array([[x/K+X0,y/K+Y0] for x,y in zip(mx.ravel(),my.ravel())])).reshape(mx.shape+(2,))
dark|=(bx[...,0]<634)&(bx[...,1]<530)&(bx[...,1]<540-(bx[...,0]-588)*.55)|(bx[...,1]<468)
dark=cv2.dilate(dark.astype(np.uint8),np.ones((13,5),np.uint8))>0
fill=flat.copy();r=np.arange(len(ys))
for i in range(U):
    ok=~dark[:,i]
    for c in range(3):fill[:,i,c]=np.interp(r,r[ok],flat[ok,i,c])
fill=np.where(dark[...,None],cv2.GaussianBlur(fill,(0,0),3),flat)
# back to where it was
yy,xx=np.mgrid[0:H,0:W].astype(np.float32);ri=yy-ys[0];l2=np.interp(yy[:,0],ys,lx)[:,None];r2=np.interp(yy[:,0],ys,rx)[:,None];uu=(xx-l2)/(r2-l2)
arm=((yy>=ys[0])&(yy<ys[-1])&(uu>=0)&(uu<=1))
back=cv2.remap(fill,np.clip((uu-.035)/.93*(U-1),0,U-1).astype(np.float32),np.clip(ri,0,len(ys)-1).astype(np.float32),cv2.INTER_LINEAR)
band=((yy>=ys[0])&(yy<ys[-1])&(uu>-.3)&(uu<1.25)&(xx/K+X0>np.interp(yy/K+Y0,[530,560,575,590,610,630,660,700],[591,593.5,596,599,601,603,608,616]))&(yy/K+Y0>530))|((yy>=ys[0])&(yy<ys[-1])&(uu>1)&(uu<1.25))
a[band&~arm]=0
armf=cv2.GaussianBlur(arm.astype(np.float32),(0,0),.9)[...,None];rgb[:]=rgb*(1-armf)+back*armf;a[arm]=255
# the hand
inside=poly([(658,750),(704,744),(706,753),(711,773),(717,792),(718,812),(712,834),(706,850),(696,862),(676,852),(672,846),(674,826),(664,800),(656,796),(652,785)])
hm=poly([(654,744),(712,736),(726,790),(724,812),(712,838),(700,838),(698,852),(690,856),(671,851),(672,818),(662,802),(655,797),(652,782),(654,770)])
skin=(rgb.max(2)>175)&(rgb[...,0]-rgb[...,2]>35)&(a>200);hole=((hm>0)&~skin).astype(np.uint8);hole=cv2.dilate(hole,np.ones((13,13),np.uint8))*(hm>0)*(inside>0)
small=lambda v:cv2.resize(v,(W//K,H//K),interpolation=cv2.INTER_AREA)
sm=((small((hole*255).astype(np.uint8))>10)*255).astype(np.uint8);out_=(small(a)<200)|(small(((inside>0)*255).astype(np.uint8))<128)
base=small(rgb).clip(0,255).astype(np.uint8);base[out_&(sm==0)]=(236,168,132);ip=cv2.inpaint(base,sm,6,cv2.INPAINT_TELEA)
ip=cv2.resize(cv2.GaussianBlur(ip,(0,0),2),(W,H),interpolation=cv2.INTER_CUBIC).astype(np.float32)
f=cv2.GaussianBlur(hole.astype(np.float32),(0,0),2)[...,None];rgb[:]=rgb*(1-f)+ip*f
a[(hm>0)&(inside==0)&(xx/K+X0>704.5)&(yy/K+Y0>738)]=0;a[(hm>0)&(inside>0)]=255
# the ink again
ink([(587,522),(589,528),(594,550),(600,580),(606,608),(613,633),(624,662),(638,692),(648,716),(655,735),(658,752)]);ink([(641,464),(646,488),(650,508),(655,535),(661,555),(669,575),(675,594),(680,614),(683,637),(687,662),(691,687),(695,712),(700,737),(705,752),(711,773),(717,792),(718,812),(713,830),(711,838)])
ink([(588,460),(600,462),(615,463),(640,460)],4);ink([(588,460),(586,480),(586,505),(587,524)],2.6)
ink([(657,808),(658,796),(656,786)],2.4);ink([(679,818),(676,830),(673,846)],2.4);ink([(697,826),(697,840),(695,852)],2);ink([(708,832),(707,842)],1.8)
out=np.dstack([rgb,a]).clip(0,255).astype(np.uint8)
def save(im,n,q=84):im.save(f'art/{n}.webp',quality=q,method=6);M[n]=list(im.size);print(n,im.size)
save(Image.fromarray(out),'t_bare')
# the two boxes, each by itself
def cut(n,p,x0,y0,x1,y1,k=4):
    c=src[y0:y1,x0:x1,:3];im=cv2.resize(c,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC).clip(0,255);im=np.repeat(im.min(2)[...,None],3,2)
    m=np.zeros(im.shape[:2],np.uint8);q=np.array([((x-x0)*k,(y-y0)*k) for x,y in p],np.int32);cv2.fillPoly(m,[q],255,cv2.LINE_AA);cv2.polylines(im,[q],True,(14,12,14),5,cv2.LINE_AA);cv2.polylines(m,[q],True,255,4,cv2.LINE_AA)
    save(Image.fromarray(np.dstack([im,m]).clip(0,255).astype(np.uint8)),n,86)
cut('t_boxa',[(574,470),(603,458),(625,473),(625,484),(633,503),(630,510),(593,526),(570,511),(569,481),(575,480)],566,455,636,529)
cut('t_boxh',[(532,75),(558,72),(576,83),(572,110),(577,117),(576,122),(546,126),(516,110),(516,102),(527,101)],513,69,580,129)
# his head, with the hair under the box and the strap. The box's place is filled from the hair below it, and the strap's from the hair beside it
HX,HY,HK=395,55,640/215
T=np.array(Image.open('art/t_head.webp').convert('RGB')).astype(np.float32);hh,hw=T.shape[:2];OY=1100-round(267*HK)+12
q=lambda pts:np.array([((x-HX)*HK-10,(y-HY)*HK+OY) for x,y in pts],np.int32)
def hp(pts,g=0):
    m=np.zeros((hh,hw),np.uint8);cv2.fillPoly(m,[q(pts)],255);return cv2.dilate(m,np.ones((g,g),np.uint8)) if g else m
def hb(fill,m,r=2):
    f=cv2.GaussianBlur((m>0).astype(np.float32),(0,0),r)[...,None];T[:]=T*(1-f)+fill*f
sh=lambda dx,dy:np.roll(np.roll(T,-round(dy*HK),axis=0),-round(dx*HK),axis=1)
for dy in(0,-4):
    strap=hp([(524,113+dy),(500,119+dy),(470,131+dy),(446,148+dy),(430+dy,172),(422+dy,196),(432,201),(440,180),(455,159),(478,143),(505,129),(530,122)],5);hb(sh(5,14),strap)
box=hp([(528,70),(560,67),(580,80),(578,126),(545,130),(511,112),(512,99),(526,98)],5)
hair=hp([(508,97),(524,97),(542,98),(560,101),(574,106),(582,116),(582,130),(545,132),(508,116)])
# above the hair: what is behind him, which is out of focus
b=Image.open('art/shul2.webp').convert('RGB').crop((560,620,1000,1280)).resize((600,1100),Image.LANCZOS).filter(ImageFilter.GaussianBlur(9));b=np.array(Image.blend(b,Image.new('RGB',(600,1100),(250,240,220)),.45)).astype(np.float32)
air=((box>0)&(hair==0)).astype(np.uint8)*255;hb(b,air,1.5)
low=hp([(505,118),(590,118),(590,136),(505,136)]);hb(sh(2,13),((box>0)&(hair>0)&(low>0)).astype(np.uint8)*255,3);hb(sh(3,20),((box>0)&(hair>0)&(low==0)).astype(np.uint8)*255,3)
cv2.polylines(T,[q(smooth([(517,97),(530,97),(545,98),(560,101),(572,106),(580,110)]))],False,(48,30,20),4,cv2.LINE_AA)
# only him, without the room
from scipy import ndimage as nd
d=(np.abs(T-b).max(2)>16);d=nd.binary_closing(np.pad(d,20),iterations=7)[20:-20,20:-20];d[-6:]=d[-12:-6];e=np.vstack([d,np.ones((1,hw),bool)&(np.arange(hw)>np.flatnonzero(d[-1]).min())&(np.arange(hw)<np.flatnonzero(d[-1]).max())])
e=nd.binary_fill_holes(e)[:-1];lb,_=nd.label(e);e=lb==np.argmax(np.bincount(lb.ravel())[1:])+1;e=nd.binary_opening(e,iterations=4)
z=np.zeros((hh,hw),np.uint8);cv2.fillPoly(z,[np.array([(0,640),(41,640),(43,700),(56,760),(88,840),(128,892),(182,935),(182,1000),(190,1100),(0,1100)])],1);e&=z==0
ah=cv2.GaussianBlur((e*255).astype(np.uint8),(0,0),1.2)
save(Image.fromarray(np.dstack([T,ah]).clip(0,255).astype(np.uint8)),'t_hbare',84)
# the shul behind, out of focus
save(Image.fromarray(b.clip(0,255).astype(np.uint8)).resize((120,220),Image.LANCZOS),'t_bg',74)
json.dump(M,open('art/meta.json','w'),separators=(',',':'))
