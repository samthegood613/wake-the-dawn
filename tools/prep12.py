import json,numpy as np,cv2
from PIL import Image,ImageDraw
m=json.load(open('art/meta.json'))
def hs(a):return cv2.cvtColor(a[...,:3],cv2.COLOR_RGB2HSV)
def dress(im,shift,sat,val,box=None):
    a=np.array(im.convert('RGBA'));h=hs(a).astype(int);k=((h[...,0]>96)&(h[...,0]<128)&(h[...,1]>70)).astype('float32')
    if box is not None:
        q=Image.new('L',im.size);ImageDraw.Draw(q).polygon(box,fill=255);k[np.array(q)>0]=0
    k=cv2.GaussianBlur(k,(0,0),.7)[...,None];n=h.copy();n[...,0]=(h[...,0]+shift)%180;n[...,1]=np.clip(h[...,1]*sat,0,255);n[...,2]=np.clip(h[...,2]*val,0,255)
    r=cv2.cvtColor(n.astype('uint8'),cv2.COLOR_HSV2RGB);a[...,:3]=(a[...,:3]*(1-k)+r*k).astype('uint8');return Image.fromarray(a)
def shirt(im,t,y0,y1):
    a=np.array(im.convert('RGBA'));h=hs(a).astype(int);H=a.shape[0];y=np.arange(H)[:,None]/H
    k=((h[...,1]<50)&(h[...,2]>135)&(y>y0)&(y<y1)&(a[...,3]>100)).astype('uint8');lo=y1-.12;t2=cv2.morphologyEx(k,cv2.MORPH_OPEN,np.ones((13,13),'uint8'));k=np.where(y>lo,cv2.dilate(t2,np.ones((3,3),'uint8'))&k,k).astype('float32');k=cv2.GaussianBlur(k,(0,0),.7)[...,None]
    a[...,:3]=(a[...,:3]*(1-k)+a[...,:3]*np.array(t)*k).clip(0,255).astype('uint8');return Image.fromarray(a)
def sv(im,n,src):im.save(f'art/{n}.webp',quality=86,method=6);m[n]=m[src]
B=[(2268,440),(2303,366),(2378,392),(2420,354),(2436,368),(2400,474),(2350,484),(2262,458)];x0,y0,s=2079-3,121-3,None
D={'g':(-52,.75,.86),'p':(38,.62,.86)};T={'g':(.74,.87,1.),'p':(.84,.95,.82)}
S=[]
for n in('stand','walk1','walk2','read'):
    w=Image.open(f'art/w_{n}.webp');f=w.height/(1042-118);bx=[((x-x0)*f,(y-y0)*f) for x,y in B] if n=='read' else None;d=Image.open(f'art/m_{n}.webp')
    for o in 'gp':
        q=dress(w,*D[o],bx);sv(q,f'w_{n}_{o}',f'w_{n}');e=shirt(d,T[o],.13,.615);sv(e,f'm_{n}_{o}',f'm_{n}')
        if n in('stand','read'):S+=[q,e]
for o in 'gp':
    sv(dress(Image.open('art/face_w.webp'),*D[o]),f'face_w_{o}','face_w');sv(shirt(Image.open('art/face_m.webp'),T[o],.6,1.1),f'face_m_{o}','face_m')
json.dump(m,open('art/meta.json','w'))
r=Image.new('RGB',(1500,480),(150,165,170));x=0
for q in S:q=q.resize((round(q.width*460/q.height),460));r.paste(q,(x,10),q);x+=q.width+8
r.save('q.png')
