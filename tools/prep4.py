import numpy as np,json,sys
from PIL import Image,ImageOps
from scipy import ndimage as nd
from prep import key,U
def sheet(f,pre):
    im=ImageOps.exif_transpose(Image.open(U+f)).convert('RGB').resize((2352,1568),Image.LANCZOS)
    k=np.array(key(im,60,150));lb,n=nd.label(k[...,3]>60);sz=nd.sum(np.ones_like(lb),lb,range(1,n+1));big=[i+1 for i in np.argsort(-sz)[:12]]
    sl=nd.find_objects(lb);rows=sorted(big,key=lambda i:sl[i-1][0].start);W,H=560,470;f=430/460;out=(round(W*f),round(H*f))
    for r,p in enumerate('scb'):
        for c,i in enumerate(sorted(rows[r*4:r*4+4],key=lambda i:sl[i-1][1].start)):
            ys,xs=sl[i-1];y1=ys.stop;xx=np.where((lb[y1-90:y1-30]==i).any(0))[0];cx=int((xx[0]+xx[-1])/2)
            a=k.copy();a[...,3]=np.where(nd.binary_dilation(lb==i,iterations=2),a[...,3],0)
            q=Image.fromarray(a).crop((cx-W//2,y1-H,cx+W//2,y1)).resize(out,Image.LANCZOS);q.save(f'art/k{pre}{c}{p}.webp',quality=86,method=6);print(pre,c,p,cx,ys,xs)
    m=json.load(open('art/meta.json'));m['k'+pre]=list(out);json.dump(m,open('art/meta.json','w'))
sheet(sys.argv[1],sys.argv[2])
