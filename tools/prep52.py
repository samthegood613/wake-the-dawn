"""For the hora: Ezra dancing in his suit and Noa in her dress as ChatGPT painted them, and wedding guests from the front,
each with a back that matches (the backs are dyed). Run once, after prep51.py, from the repository root."""
import sys;sys.path.insert(0,'tools')
import json,cv2,numpy as np
from prep23 import key,pieces,save
import prep23
from PIL import Image
M=json.load(open('art/meta.json'));prep23.M=M
def sheet(f):
    a=key(f);P=sorted(pieces(a,6000),key=lambda b:(b[1]>a.shape[0]*.4,b[0]));print(f,len(P));return Image.fromarray(a),P
def one(im,b,n,h):i=im.crop((b[0]-3,b[1]-3,b[2]+3,b[3]+3));save(i.resize((round(i.width*h/i.height),h),Image.LANCZOS),n)
im,P=sheet('wedding-friends-formal.png')
for n,k,h in(('noa_wd',0,620),('dn_e',2,520),('fm2',3,440),('fw2',5,440)):one(im,P[k],n,h)
im,P=sheet('wedding-party-formal.png')
q=np.array(im).astype(float);q[...,:3]*=[1.05,.91,.98];im=Image.fromarray(q.clip(0,255).astype('uint8'))  # this sheet was painted a little green
for n,k in(('fm0',0),('fw3',1),('fw0',2),('fm3',3),('fm1',4),('fw1',5)):one(im,P[k],n,440)
# the backs: same person, same colours
def back(src,n,rules):
    a=np.array(Image.open(f'art/{src}.webp').convert('RGBA')).astype(float);h=cv2.cvtColor(a[...,:3].astype(np.uint8),cv2.COLOR_RGB2HSV).astype(int);H,W=a.shape[:2];Y,X=np.mgrid[:H,:W]
    for t,c,ref in rules:
        m=cv2.GaussianBlur((t(h,Y,X)&(a[...,3]>90)).astype(np.float32),(0,0),.6)[...,None];v=(a[...,:3]@[.3,.59,.11]/ref)[...,None].clip(0,1.4);a[...,:3]=a[...,:3]*(1-m)+np.array(c)*v*m
    Image.fromarray(a.clip(0,255).astype('uint8')).save(f'art/{n}.webp',quality=88,method=6);M[n]=[W,H]
suit=lambda h,Y,X:(Y>62)&(h[...,0]>95)&(h[...,0]<135)&(h[...,1]>30)
back('gm0','bm0',[]);back('gm2','bm1',[]);back('gm1','bm2',[(lambda h,Y,X:(Y>62)&(Y<415)&(h[...,0]>8)&(h[...,0]<30)&(h[...,1]>50)&(h[...,1]<150)&~((Y>225)&(Y<285)&((X<28)|(X>W1-28))),(78,76,82),92)]) if (W1:=Image.open('art/gm1.webp').width) else 0
back('gm0','bm3',[(suit,(52,92,86),78)])
W2=Image.open('art/gw1.webp').width;back('gw2','bw0',[]);back('gw1','bw1',[(lambda h,Y,X:(h[...,0]>140)|(h[...,0]<13)&(h[...,1]<135)&(X>16)&(X<W2-16),(178,138,76),128)])
back('gw0','bw2',[(lambda h,Y,X:(Y>85)&(Y<246)&(h[...,0]>=17)&(h[...,0]<32)&(h[...,1]>60)&(h[...,2]>90),(150,142,140),185),(lambda h,Y,X:(Y>232)&(Y<390)&(h[...,0]>40)&(h[...,0]<95),(50,62,98),50)])
back('gw1','bw3',[])
json.dump(M,open('art/meta.json','w'))
