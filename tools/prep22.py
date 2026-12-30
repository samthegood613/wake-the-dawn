"""Cut the car out of the map and the street, and the yad out of the Torah picture, so that they can move.
The gap behind each is painted over from its surroundings. Run once, from the repository root."""
import json, subprocess, io
import cv2, numpy as np
from PIL import Image
A='art/'
def orig(n):  # always start from the picture before it was cut, so that running this again is safe
    return np.array(Image.open(io.BytesIO(subprocess.check_output(['git','show','c234b3a:art/'+n+'.webp']))).convert('RGB'))
def cut(n, box, sure, grow, r):
    a=orig(n); x,y,X,Y=box; c=a[y:Y,x:X].copy()
    m=np.full(c.shape[:2],cv2.GC_PR_BGD,np.uint8); m[:4]=m[-4:]=cv2.GC_BGD; m[:,:4]=m[:,-4:]=cv2.GC_BGD
    for p in sure[1]: cv2.fillPoly(m,[np.array(p)-[x,y]],cv2.GC_PR_FGD)
    for p in sure[0]: cv2.fillPoly(m,[np.array(p)-[x,y]],cv2.GC_FGD)
    cv2.grabCut(c[...,::-1],m,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
    k=((m==1)|(m==3)).astype(np.uint8)
    q,l,st,_=cv2.connectedComponentsWithStats(k); k=(l==1+st[1:,4].argmax()).astype(np.uint8)
    cs,_=cv2.findContours(k,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE); k[:]=0; cv2.drawContours(k,cs,-1,1,-1)
    al=cv2.GaussianBlur((k*255).astype(np.uint8),(3,3),0)
    ys,xs=np.where(k); q0=(xs.min()-2,ys.min()-2,xs.max()+3,ys.max()+3)
    im=Image.fromarray(np.dstack([c,al])).crop(q0)
    hole=np.zeros(a.shape[:2],np.uint8); hole[y:Y,x:X]=k; hole=cv2.dilate(hole,np.ones((grow,grow),np.uint8))
    return a,hole,im,(x+q0[0],y+q0[1])
def save(im,n,q=88): im.save(A+n+'.webp',quality=q,method=6); print(n,im.size)
def clone(a, hole, dx, dy):  # fill a gap with the same picture from (dx,dy) away, blended at the edge
    src=np.roll(a,(-dy,-dx),(0,1)); ys,xs=np.where(hole); c=((int(xs.min())+int(xs.max()))//2,(int(ys.min())+int(ys.max()))//2)
    x0,x1,y0,y1=xs.min()-1,xs.max()+2,ys.min()-1,ys.max()+2
    return cv2.seamlessClone(src[y0:y1,x0:x1].copy(),a,(hole[y0:y1,x0:x1]*255).astype(np.uint8),((x0+x1)//2,(y0+y1)//2),cv2.NORMAL_CLONE)
P=lambda pts,ox,oy,k:[(round(ox+x/k),round(oy+y/k)) for x,y in pts]
# the yad (points measured on the piece at 660,280, three times its size)
Y=P([(222,200),(240,198),(285,248),(345,262),(362,345),(384,360),(545,605),(572,628),(778,890),(782,950),(806,1010),(775,1042),(745,1015),(690,980),(515,700),(494,660),(345,400),(322,385),(245,300),(240,275)],660,280,3)
a,h,im,at=cut('bimah',(725,340,935,632),([],[Y]),3,3)
# the yad's own outline, not a guess: the points above follow it closely
sh=np.zeros(a.shape[:2],np.uint8); cv2.fillPoly(sh,[np.array(Y)],1); sh2=cv2.erode(sh,np.ones((3,3),np.uint8)); f=a.astype(int); sh2[(f[...,2]-f[...,0]>22)]=0; al=cv2.GaussianBlur((sh2*255).astype(np.uint8),(3,3),0)
ys,xs=np.where(sh); q=(xs.min()-1,ys.min()-1,xs.max()+2,ys.max()+2); save(Image.fromarray(np.dstack([a,al])).crop(q),'yad'); print('yad at',q)
hole=sh.copy(); cv2.fillPoly(hole,[np.array(P([(195,195),(250,190),(400,340),(590,610),(800,880),(830,1050),(740,1070),(640,1010),(560,850),(490,790),(400,600),(290,430),(210,340)],660,280,3))],1); hole=cv2.dilate(hole,np.ones((5,5),np.uint8))
save(Image.fromarray(clone(a,hole,-136,34)),'bimah')
# the car on the map (measured on the piece at 300,1400, four times its size)
C=P([(100,360),(130,290),(200,195),(320,150),(420,150),(530,190),(600,250),(720,360),(750,440),(745,470),(560,540),(520,580),(450,575),(420,520),(220,465),(160,470),(110,390)],300,1400,4)
K=P([(200,300),(420,200),(560,290),(700,400),(690,440),(520,480),(240,430),(150,340)],300,1400,4)
a,h,im,at=cut('map',(318,1430,496,1552),([K],[C]),7,3); save(im,'car_m'); print('car_m at',at)
cv2.fillPoly(h,[np.array(P([(100,440),(220,470),(440,560),(560,600),(790,520),(785,460),(700,430),(400,440)],300,1400,4))],1)
b=cv2.inpaint(a,h,5,cv2.INPAINT_TELEA)
def part(pts):
    m=np.zeros(h.shape,np.uint8); cv2.fillPoly(m,[np.array(P(pts,300,1400,4))],1); return m&h
road=part([(60,250),(110,275),(770,455),(800,700),(60,700)]); b=clone(b,road,-30,48)
wall=part([(150,100),(780,100),(780,352),(150,135)]); b=np.where(wall[...,None]>0,cv2.inpaint(b,wall,3,cv2.INPAINT_TELEA),b)
big=np.tile(np.random.default_rng(1).normal(0,2.2,(h.shape[0],h.shape[1],1)),(1,1,3)); pave=part([(150,135),(780,352),(770,440),(110,262)])
b=np.where(pave[...,None]>0,np.array((226,203,166))+big,b); b=np.where(wall[...,None]>0,b+big,b); b=np.clip(b,0,255).astype(np.uint8)
S4=16; ln=lambda p,q,c,w:cv2.line(b,tuple(int((o+v/4)*S4) for o,v in zip((300,1400),p)),tuple(int((o+v/4)*S4) for o,v in zip((300,1400),q)),c,w,cv2.LINE_AA,4)
ln((108,268),(775,455),(214,190,158),4); ln((108,256),(775,440),(110,84,66),1); ln((108,280),(775,470),(96,76,64),1); ln((160,136),(775,350),(98,74,58),1)
save(Image.fromarray(b),'map')
# the car in the street, seen from the side (measured on the piece at 190,650)
C=P([(18,140),(25,100),(60,60),(90,30),(160,22),(240,25),(275,60),(345,80),(375,120),(375,148),(340,185),(290,185),(270,165),(120,165),(105,188),(65,188),(50,150)],190,650,1)
K=P([(40,120),(90,50),(230,45),(270,80),(350,100),(360,140),(250,150),(60,140)],190,650,1)
a,h,im,at=cut('street',(196,662,580,850),([K],[C]),7,3); save(im,'car_s'); print('car_s at',at)
cv2.fillPoly(h,[np.array(P([(20,150),(375,140),(385,190),(330,200),(60,200),(25,190)],190,650,1))],1)
h=cv2.dilate(h,np.ones((9,9),np.uint8)); w=cv2.GaussianBlur(h.astype(np.float32),(7,7),0)[...,None]; b=(a*(1-w)+np.roll(a,-467,1)*w).astype(np.uint8); save(Image.fromarray(b),'street')
# the opening inside Noa's front door, for the photo that goes to the Rabbi
Image.fromarray(orig('noadoor')).crop((416,500,656,860)).save(A+'arch.webp',quality=86,method=6)
