"""For Wander: the map of the neighbourhood, the Judaica shop, and the silver cup lifted off its shelf. Run once, from the repository root."""
import json, cv2, numpy as np
from PIL import Image
M=json.load(open('art/meta.json'))
def save(i,n,q=80):
    i.save(f'art/{n}.webp',quality=q,method=6);M[n]=list(i.size);print(n,i.size)
for f,n in(('neighbourhood-map','town'),('judaica-shop','jshop')):
    save(Image.open(f'originals/{f}.png').convert('RGB').resize((900,1350),Image.LANCZOS),n)
i=cv2.imread('originals/judaica-shop.png');k=1024/900
x0,y0,x1,y1=[round(v*k) for v in(632,487,692,586)]
m=np.zeros(i.shape[:2],np.uint8);cv2.grabCut(i,m,(x0,y0,x1-x0,y1-y0),np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_RECT)
a=((m==1)|(m==3)).astype(np.uint8);n,l,s,_=cv2.connectedComponentsWithStats(a);a=(l==1+s[1:,4].argmax()).astype(np.uint8)
a=cv2.morphologyEx(a,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8));c=np.dstack([i[...,::-1],cv2.GaussianBlur(a.astype(np.float32),(0,0),.7)*255]).astype('uint8')
g=c[...,:3].astype(float)@[.3,.59,.11];c[...,:3]=np.clip(c[...,:3]*.18+(g[...,None]*1.12)*np.array([.97,.99,1.03])*.82,0,255);ys,xs=np.where(a);c=Image.fromarray(c,'RGBA').crop((xs.min()-1,ys.min()-1,xs.max()+2,ys.max()+2));save(c.resize((c.width*3,c.height*3),Image.LANCZOS),'jcup',88)
json.dump(M,open('art/meta.json','w'))
