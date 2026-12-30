"""Correct the straps on Daniel's hand, on ChatGPT's painting, to match Sam's hand-1.jpg: one loop round the ring and
middle fingers together, and only one stroke across the knuckles. Run from the repository root."""
import cv2, numpy as np
src='originals/daniel-tefillin-review.png'; out='originals/daniel-tefillin-review-2.png'
a=cv2.imread(src); X,Y,W,H=640,760,105,120; K=10
c=a[Y:Y+H,X:X+W].copy()
def mask(pts,s=1):  # points are in tenths of a pixel of the painting, from (640,760)
    m=np.zeros((H*K,W*K),np.uint8); cv2.fillPoly(m,[np.array(pts,np.int32)],255,cv2.LINE_AA); return m if s==K else cv2.resize(m,(W,H),interpolation=cv2.INTER_AREA)
outer=[(330,372),(400,362),(470,368),(700,588),(738,655),(690,785),(668,745),(655,705),(580,612),(480,505)]
inner=[(292,372),(330,368),(480,498),(588,605),(604,680),(596,770),(570,830),(540,800),(505,700),(470,615),(395,515)]
gone=mask(inner); keep=mask(outer); m=((gone>15)|(cv2.dilate(keep,np.ones((3,3),np.uint8))>15)).astype(np.uint8)*255; m[:38]=0  # fill both strokes with skin, then lay the outer one back
c2=cv2.inpaint(c,m,4,cv2.INPAINT_TELEA)
big=cv2.resize(c2,None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC).astype(float); was=cv2.resize(c,None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC).astype(float)
def curve(p,n=60):
    p=np.array(p,float); t=np.linspace(0,1,n)[:,None]; return (1-t)**2*p[0]+2*t*(1-t)*p[1]+t**2*p[2]
# the gap between the middle and ring fingers, where the old stroke covered it
g=curve([(560,560),(585,650),(556,830)]).astype(np.int32); cv2.polylines(big,[g],False,(48,70,120),9,cv2.LINE_AA)
def band(top,bot):
    t,b=curve(top),curve(bot); poly=np.vstack([t,b[::-1]]).astype(np.int32); mm=np.zeros(big.shape[:2],np.uint8); cv2.fillPoly(mm,[poly],255,cv2.LINE_AA)
    xs=np.linspace(0,1,W*K); x0,x1=poly[:,0].min(),poly[:,0].max(); u=(np.arange(W*K)-x0)/(x1-x0); l=52+34*np.exp(-((u-.3)/.13)**2)+22*np.exp(-((u-.74)/.1)**2)
    n=cv2.GaussianBlur(np.random.default_rng(3).normal(0,1,big.shape[:2]),(0,0),14); n/=n.std(); col=np.stack([l*1.0,l*.97,l*1.0],-1)[None]+n[...,None]*2.5
    al=mm[...,None]/255.; big[:]=big*(1-al)+col*al; cv2.polylines(big,[poly],True,(16,15,18),11,cv2.LINE_AA)
# the end of the band on the middle finger, which the old stroke hid
e=np.array([(470,672),(520,684),(556,704),(556,806),(515,790),(470,776)],np.int32); em=np.zeros(big.shape[:2],np.uint8); cv2.fillPoly(em,[e],255,cv2.LINE_AA); al=em[...,None]/255.; big[:]=big*(1-al)+np.array((38,36,42))*al
cv2.polylines(big,[np.array([(470,776),(515,790),(556,806),(558,704)],np.int32)],False,(16,15,18),11,cv2.LINE_AA)
band([(392,588),(545,582),(728,672)],[(362,684),(530,676),(688,784)])
k=cv2.GaussianBlur(mask(outer,K),(0,0),3)[...,None]/255.; big=big*(1-k)+was*k
cv2.polylines(big,[np.array([(318,374),(480,503),(580,610),(655,703),(690,785)],np.int32)],False,(16,15,18),12,cv2.LINE_AA)
res=cv2.resize(np.clip(big,0,255).astype(np.uint8),(W,H),interpolation=cv2.INTER_AREA)
ch=cv2.dilate(mask([(280,360),(480,350),(750,600),(750,800),(560,850),(500,700),(350,700),(350,560),(400,520)]),np.ones((3,3),np.uint8)); f=(cv2.GaussianBlur(ch,(3,3),0)/255.)[...,None]
a[Y:Y+H,X:X+W]=(c*(1-f)+res*f).astype(np.uint8); cv2.imwrite(out,a); print(out)
