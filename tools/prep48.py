"""The haircut: the shop, and each person overgrown and in three styles, all lined up so that one can be cut away to show the other.
Run once, from the repository root."""
import sys;sys.path.insert(0,'tools')
import json,numpy as np,cv2
from prep23 import key,save
import prep23
from PIL import Image
M=json.load(open('art/meta.json'));prep23.M=M
i=Image.open('originals/haircut-shop.png').convert('RGB');save(i.crop((6,6,i.width-6,i.height-6)).resize((900,1350),Image.LANCZOS),'hshop',78)
a=key('lag-baomer-haircuts.png');q=a.astype(float);t=np.clip(q[...,1]-np.maximum(q[...,0],q[...,2]),0,None);q[...,1]-=t;a=q.clip(0,255).astype('uint8')
W=a.shape[1];cw=W/4
def cell(c,r):x=round(c*cw)+40;y=(10,440)[r];return a[y:y+(420,437)[r],x:x+400].copy()
C=[[cell(c,r) for c in range(4)] for r in(0,1)]
def shift(b,dx,dy):return cv2.warpAffine(b,np.float32([[1,0,dx],[0,1,dy]]),(b.shape[1],b.shape[0]))
# line each style up with the first by the middle of the face, which is the same in all of them
for r in(0,1):
    y0,y1,x0,x1=((130,260,90,230) if r==0 else (130,270,80,230));T=cv2.cvtColor(C[r][0][y0:y1,x0:x1,:3],cv2.COLOR_RGB2GRAY)
    for c in(1,2,3):
        m=cv2.matchTemplate(cv2.cvtColor(C[r][c][...,:3],cv2.COLOR_RGB2GRAY),T,cv2.TM_CCOEFF_NORMED);_,v,_,(x,y)=cv2.minMaxLoc(m);print(r,c,round(v,3),x0-x,y0-y);C[r][c]=shift(C[r][c],x0-x,y0-y)
# weeks without a trim: his own beard, drawn longer, and ragged at the end
b=C[0][0];Y,X0,X1=250,98,238;src=b[Y:296,X0:X1].astype(np.float32);h=296-Y;L=100;w=X1-X0
v=src[...,:3].max(2);hair=((v<150)&(src[...,3]>200)).astype(np.uint8);hair=cv2.morphologyEx(hair,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))
lay=np.zeros((L,w,4),np.float32);mid=48
rng=np.random.default_rng(5);rag=cv2.GaussianBlur(rng.normal(0,1,(1,w)).astype(np.float32),(0,0),2.2)[0];rag=rag/abs(rag).max()*9
for x in range(w):
    for y in range(L):
        t=y/L;sx=mid+(x-mid)*(1+.55*t*t);sy=t*h*(1+rag[x]/60)
        if 0<=sx<w-1 and sy<h-1 and hair[int(sy),int(sx)]:lay[y,x]=src[int(sy),int(sx)]
al=cv2.GaussianBlur((lay[...,3]>0).astype(np.float32),(0,0),.7)[...,None];Q=b[Y:Y+L,X0:X1].astype(np.float32)
Q[...,:3]=Q[...,:3]*(1-al)+cv2.GaussianBlur(lay[...,:3],(0,0),.4)*al;Q[...,3]=np.maximum(Q[...,3],al[...,0]*255);b[Y:Y+L,X0:X1]=Q.clip(0,255).astype('uint8')
for r,w in((0,'m'),(1,'w')):
    for c in range(4):save(Image.fromarray(C[r][c]),f'h{w}{c}')
json.dump(M,open('art/meta.json','w'))
