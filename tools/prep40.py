"""The Rabbi at his table: an empty table, and the six books cut out one by one.   python3 tools/prep40.py"""
import json, os, numpy as np, cv2
from PIL import Image
m=json.load(open('art/meta.json'));a=np.array(Image.open('originals/rabbi-six-books.png').convert('RGB')).astype(np.float32);H,W=a.shape[:2]
# the bare wood lower down, softened into the place where the books lie
t0,t1=822,1058;src=a[1062:1062+(t1-t0)].copy();e=a.copy()
want=np.linspace(0,1,t1-t0)[:,None,None];top=cv2.GaussianBlur(a[806:820].mean(0,keepdims=True),(0,0),40);bot=cv2.GaussianBlur(a[1060:1074].mean(0,keepdims=True),(0,0),40)
low=cv2.GaussianBlur(src,(0,0),30);fill=src-low+top*(1-want)+bot*want
al=np.ones((t1-t0,W),np.float32);al[:12]*=np.linspace(0,1,12)[:,None];al[-12:]*=np.linspace(1,0,12)[:,None];al=al[...,None]
e[t0:t1]=e[t0:t1]*(1-al)+fill*al
def save(n,q):Image.fromarray(np.clip(q,0,255).astype('uint8')).save(f'art/{n}.webp',quality=82,method=6);m[n]=[q.shape[1],q.shape[0]];print(n,m[n],os.path.getsize(f'art/{n}.webp'))
save('rabbi6',e)
# each book with a little of its own shadow, feathered at the edges
for i,(x0,x1,y0) in enumerate([(4,136,894),(134,282,876),(284,436,866),(446,612,856),(612,806,843),(798,1024,824)]):
    y1=1052;q=a[y0:y1,x0:x1];h,w=q.shape[:2];f=np.zeros((h,w),np.float32);r=9 if x1<W else 9;f[r:-r,r:(w if x1==W else w-r)]=1;f=cv2.GaussianBlur(f,(0,0),4)
    save(f'bk6_{i}',np.dstack([q,f*255]))
    print('   at',x0,y0)
json.dump(m,open('art/meta.json','w'),separators=(',',':'))
