import numpy as np,json,cv2
from PIL import Image,ImageOps
from scipy import ndimage as nd
from prep import key,U
def O(f):return ImageOps.exif_transpose(Image.open(U+f+'-image.jpg')).convert('RGB')
m=json.load(open('art/meta.json'))
# ---- the men: remove the loop across the back of the two without a tallit
a=np.array(O('21c98337').resize((2352,1568),Image.LANCZOS))
P=[((742,302),(800,319),(892,300)),((1434,307),(1492,325),(1584,306)),((734,811),(790,829),(872,809)),((1426,817),(1480,834),(1566,813))]
o=a.copy()
for p,q,r in P:
    t=np.linspace(0,1,60)[:,None];p,q,r=map(np.array,(p,q,r));c=2*q-(p+r)/2;b=(1-t)**2*p+2*t*(1-t)*c+t*t*r
    band=np.zeros(a.shape[:2],'uint8');cv2.polylines(band,[np.int32(b)],False,255,34);band[:,:p[0]+8]=0;band[:,r[0]-8:]=0
    dk=(a.max(-1)<175).astype('uint8')*255;mk=cv2.dilate(band&dk,np.ones((7,7)))
    # leave the two straps that come down beside the neck
    o=cv2.inpaint(o,mk,5,cv2.INPAINT_TELEA)
s=Image.new('RGB',(1840,520))
for i,(p,_,_) in enumerate(P):s.paste(Image.fromarray(o).crop((p[0]-60,p[1]-150,p[0]+220,p[1]+160)).resize((455,504)),(i*460,0))
s.save('z.png')
W,H=720,512;f=430/460;out=(round(W*f),round(H*f))
def cut(im,cols,names):
    k=np.array(key(im,60,150));lb,_=nd.label(k[...,3]>60);sz=nd.sum(np.ones_like(lb),lb,range(1,lb.max()+1));big=[i+1 for i in np.argsort(-sz)[:3*cols]];sl=nd.find_objects(lb);rows=sorted(big,key=lambda i:sl[i-1][0].start)
    for r,p in enumerate('scb'):
        for c,i in enumerate(sorted(rows[r*cols:r*cols+cols],key=lambda i:sl[i-1][1].start)):
            y1=sl[i-1][0].stop;xx=np.where((lb[y1-90:y1-30]==i).any(0))[0];cx=int((xx[0]+xx[-1])/2);q=k.copy();q[...,3]=np.where(nd.binary_dilation(lb==i,iterations=2),q[...,3],0)
            Image.fromarray(q).crop((cx-W//2,y1-H,cx+W//2,y1)).resize(out,Image.LANCZOS).save(f'art/km{names[c]}{p}.webp',quality=86,method=6)
cut(O('ca40fd4a').resize((2352,1568),Image.LANCZOS),4,[0,1,2,3]);cut(Image.fromarray(o),2,[0,2]);m['km']=list(out)
# ---- Rachel dressed, no scarf: same height as her old figures
k=np.array(key(O('b96f28eb'),60,150));lb,_=nd.label(k[...,3]>60);sz=nd.sum(np.ones_like(lb),lb,range(1,lb.max()+1));sl=nd.find_objects(lb)
big=sorted([i+1 for i in np.argsort(-sz)[:4]],key=lambda i:sl[i-1][1].start);print(k.shape,[sl[i-1] for i in big],{n:m['w_'+n] for n in('pstand','stand','walk1','walk2','read')})
k[...,1]=np.minimum(k[...,1],np.maximum(k[...,0],k[...,2]));H0=m['w_stand'][1];fh=H0/(sl[big[0]-1][0].stop-sl[big[0]-1][0].start)
r=Image.new('RGB',(1500,480),(120,130,160));x=0
for n,i in zip(('stand','walk1','walk2','read'),big):
    ys,xs=sl[i-1];q=k.copy();q[...,3]=np.where(nd.binary_dilation(lb==i,iterations=2),q[...,3],0);c=Image.fromarray(q).crop((xs.start-3,ys.start-3,xs.stop+3,ys.stop));w,h=round(c.width*fh),round(c.height*fh);old=Image.open(f'art/w_{n}.webp').size;px=old[1]/m['w_'+n][1]
    c.resize((round(w*px),round(h*px)),Image.LANCZOS).save(f'art/w_{n}.webp',quality=88,method=6);m['w_'+n]=[w,h];r.paste(c.resize((w,h)),(x,20),c.resize((w,h)));x+=w+20
for n in('km0s','km0c','km0b'):i=Image.open(f'art/{n}.webp').resize((330,215));r.paste(i,(x,0 if n[-1]=='s' else 230),i);x+=200
r.save('q.png');json.dump(m,open('art/meta.json','w'))
