"""The end of Sukkot, Tisha B'Av and the etrog stall, from Painter's pictures of 1 January 2027. Run from the repository root: python3 tools/prep_play5.py
When Painter repaints one of these under the same file name, run it again.
hos0-3, hob0-3  originals/hoshanot-walk.png: four men with a lulav, from the side and from behind
tf_m w e n, tfb_…  originals/tisha-floor.png: the four friends on the floor, from the front and from behind
bimf, bimo  originals/shul-bimah.png and shul-bimah-open.png: the floor of the shul, and only the open ark, which lies over it at BIMO
sef_r b g  originals/torah-scrolls.png: one scroll in its cover. Our shul has three, so the velvet is tinted blue and green for the other two
scr_l, scr_r, scr_m  the open scroll: its two rollers and the writing between them
stall  originals/sukkot-shop.png, with the painted etrogim taken out of their boxes, because the game puts its own in them
td_*, wst, kht, tbn  not yet: the dancers, the women's side, the children under the tallit and the shul at night are being repainted. See REPAINT below"""
import json,sys,os,numpy as np,cv2
from PIL import Image
sys.path.insert(0,'tools')
from prep23 import key,pieces
M=json.load(open('art/meta.json'))
def save(im,n,q=84):
    im.save(f'art/{n}.webp',quality=q,method=6);M[n]=list(im.size);print(n,im.size,os.path.getsize(f'art/{n}.webp')//1024,'kB')
def grid(f,names,rows,H):
    a=key(f);P=pieces(a,8000);P.sort(key=lambda b:(b[1]+b[3])/2);n=len(P)//rows;assert len(P)==len(names),(f,len(P))
    P=[b for r in range(rows) for b in sorted(P[r*n:(r+1)*n],key=lambda b:b[0])]
    for k,b in zip(names,P):
        p=Image.fromarray(a).crop((b[0]-2,b[1]-2,b[2]+2,b[3]+2));save(p.resize((round(p.width*H/p.height),H),Image.LANCZOS),k,86)
grid('hoshanot-walk.png',[f'hos{i}' for i in range(4)]+[f'hob{i}' for i in range(4)],2,300)
grid('tisha-floor.png',['tf_m','tf_w','tf_e','tf_n','tfb_m','tfb_w','tfb_e','tfb_n'],2,300)
# the floor of the shul, and the ark when it is open
A=Image.open('originals/shul-bimah.png').convert('RGB');B=Image.open('originals/shul-bimah-open.png').convert('RGB');s=1000/A.width
A=A.resize((1000,1000),Image.LANCZOS);B=B.resize((1000,1000),Image.LANCZOS);save(A,'bimf',80)
box=(376,30,632,256);save(B.crop(box),'bimo',82);print('BIMO',box)
# the scrolls
a=key('torah-scrolls.png');P=sorted(pieces(a,8000),key=lambda b:b[0]);b=P[0];p=Image.fromarray(a).crop(b);H=420;p=p.resize((round(p.width*H/p.height),H),Image.LANCZOS);save(p,'sef_r',86)
v=np.array(p);hsv=cv2.cvtColor(v[...,:3],cv2.COLOR_RGB2HSV);red=((hsv[...,0]<8)|(hsv[...,0]>165))&(hsv[...,1]>110)
for n,h,sat,val in(('sef_b',110,.82,1.05),('sef_v',74,.72,.95)):
    q=hsv.copy().astype(float);q[...,0]=np.where(red,h,q[...,0]);q[...,1]=np.where(red,q[...,1]*sat,q[...,1]);q[...,2]=np.where(red,np.clip(q[...,2]*val,0,255),q[...,2])
    o=v.copy();o[...,:3]=cv2.cvtColor(q.clip(0,255).astype('uint8'),cv2.COLOR_HSV2RGB);save(Image.fromarray(o),n,86)
b=P[1];c=a[b[1]:b[3],b[0]:b[2]];k=440/c.shape[0];c=Image.fromarray(c);c=c.resize((round(c.width*k),440),Image.LANCZOS);W=c.width;r=round(W*.168);save(c.crop((0,0,r,440)),'scr_l',86);save(c.crop((W-r,0,W,440)),'scr_r',86)
t=c.crop((r+8,100,W-r-8,338)).convert('RGB');save(t,'scr_m',82);print('scroll',W,r)
# the stall, with empty boxes
im=Image.open('originals/sukkot-shop.png').convert('RGB');g=np.array(im)
hv=cv2.cvtColor(g,cv2.COLOR_RGB2HSV);m=((hv[...,0]>14)&(hv[...,0]<34)&(hv[...,1]>120)).astype('uint8')
z=np.zeros_like(m);z[1030:1400,120:700]=1;m&=z
l,n,st,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((9,9),'uint8')))[1],0,*cv2.connectedComponentsWithStats(cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((9,9),'uint8')))[2:]
keep=[i for i in range(1,len(st)) if 3000<st[i,4]<20000 and 60<st[i,2]<160 and st[i,3]<170];print('etrogim',[list(map(int,st[i])) for i in keep])
mk=np.isin(l,keep).astype('uint8')
for i in keep:x,y,w,h=st[i][:4];mk[y-34:y+12,x+w//2-14:x+w//2+22]=1
mk=cv2.dilate(mk,np.ones((23,23),'uint8'))
g=cv2.inpaint(cv2.cvtColor(g,cv2.COLOR_RGB2BGR),mk,9,cv2.INPAINT_TELEA)[...,::-1];Image.fromarray(g).save(sys.argv[1]) if len(sys.argv)>1 else None
save(Image.fromarray(g.astype('uint8')).resize((900,1350),Image.LANCZOS),'stall',80)
# the same floor at night: the glass of the windows turned dark blue, and the sun taken off the floorboards
g=np.array(A);hv=cv2.cvtColor(g,cv2.COLOR_RGB2HSV).astype(int);h,sv,v=hv[...,0],hv[...,1],hv[...,2]
glass=(((h>20)&(h<40)&(sv>62)&(v>205))|((h>80)&(h<125)&(sv>25)&(v>150))).astype('uint8')
z=np.zeros_like(glass)
for P in([(165,0),(245,0),(245,152),(165,152)],[(270,0),(350,0),(350,152),(270,152)],[(645,0),(728,0),(728,152),(645,152)],[(748,0),(830,0),(830,152),(748,152)],[(0,20),(45,40),(45,280),(0,310)],[(52,0),(105,0),(108,200),(70,220)],[(108,0),(145,0),(142,140),(118,150)],[(855,0),(895,0),(885,155),(862,150)],[(895,0),(950,0),(935,230),(900,215)],[(945,0),(1000,0),(1000,330),(950,300)]):cv2.fillPoly(z,[np.array(P)],1)
glass=cv2.morphologyEx(cv2.medianBlur(glass*z,5),cv2.MORPH_CLOSE,np.ones((9,9),'uint8'))
_,l,st,_=cv2.connectedComponentsWithStats(z)   # each window: everything between its topmost and lowest glass, column by column
for i in range(1,len(st)):
    x,y,w,hh=st[i][:4];c=(glass*(l==i))[:,x:x+w]
    for j in range(w):
        r=np.where(c[:,j])[0]
        if len(r)>8:glass[r[0]:r[-1]+1,x+j]=1
glass=cv2.medianBlur(glass,9);al=cv2.GaussianBlur(glass.astype(float),(3,3),0)[...,None]
n=g.astype(float);y=np.arange(1000)[:,None,None]/320;lum=v[...,None]/255.;n=n*(1-al)+(np.array([26,36,92])*(1-.35*np.clip(y,0,1))*(.75+.35*lum))*al
fl=np.zeros((1000,1000),'uint8');cv2.fillPoly(fl,[np.array([(150,210),(840,210),(1000,890),(0,890),(0,760)])],255);fl=cv2.GaussianBlur(fl,(41,41),0)[...,None]/255.
L=n.mean(2,keepdims=True);base=cv2.GaussianBlur(L.astype('float32'),(0,0),60)[...,None] if L.ndim==3 else L
low=cv2.GaussianBlur(n.astype('float32'),(0,0),14);flat=cv2.GaussianBlur(n.astype('float32'),(0,0),110);dark=np.clip(low-flat,0,None)*.75;n=n-dark*fl*(1-al)
n*=np.array([.9,.86,.86]);save(Image.fromarray(n.clip(0,255).astype('uint8')),'bimn',80)
# the same men without the lulav, to carry a scroll: the leaves and the ink round them are taken off. From behind, the etrog in the left hand becomes a closed hand
for i in range(4):
    for a,b in(('hos','hod'),('hob','hoc')):
        g=np.array(Image.open(f'art/{a}{i}.webp').convert('RGBA'));h,s_,v=[cv2.cvtColor(g[...,:3],cv2.COLOR_RGB2HSV)[...,k].astype(int) for k in range(3)];Y,X=np.mgrid[:g.shape[0],:g.shape[1]]
        L=((h>19)&(h<95)&(s_>70)&(g[...,3]>60));z=(X>=104)&(Y<145) if a=='hos' else (X>=(84 if i==1 else 74))&(Y<108)
        if a=='hob':
            e=L&(X<34)&(Y>125)&(Y<190);g[e,:3]=(np.array([226,172,132])*(v[e][:,None]/250.)).clip(0,255)
        k=cv2.dilate((L&z).astype('uint8'),np.ones((9,9),'uint8'))*z;g[k>0,3]=0
        al=(g[...,3]>40).astype('uint8');_,l,st,_=cv2.connectedComponentsWithStats(al);g[l!=1+st[1:,4].argmax(),3]=0;save(Image.fromarray(g),f'{b}{i}')
json.dump(M,open('art/meta.json','w'),separators=(',',':'))
# josh_s, rach_s: Josh and Rachel as they sit at Painter's table in the sukkah (suk_fw), cut out above the table, for lunch on a middle day
def sitting(n,box,sure,no):
    import cv2,numpy as np
    im=np.array(Image.open('art/suk_fw.webp').convert('RGB'));x,y,x1,y1=box;c=im[y:y1,x:x1][:,:,::-1].copy();m=np.full(c.shape[:2],cv2.GC_PR_BGD,np.uint8)
    for a,b,p,q in sure:m[b-y:q-y,a-x:p-x]=cv2.GC_FGD
    m[:3]=m[:,:3]=m[:,-3:]=cv2.GC_BGD
    for a,b,p,q in no:m[b-y:q-y,a-x:p-x]=cv2.GC_BGD
    cv2.grabCut(c,m,None,np.zeros((1,65)),np.zeros((1,65)),8,cv2.GC_INIT_WITH_MASK)
    f=((m==1)|(m==3)).astype(np.uint8);k,l,s,_=cv2.connectedComponentsWithStats(f);f=(l==1+s[1:,4].argmax()).astype(np.uint8)*255
    f=cv2.GaussianBlur(f,(3,3),0);save(Image.fromarray(np.dstack([c[:,:,::-1],f])),n,86)
sitting('rach_s',(52,655,276,936),[(120,690,190,760),(150,810,190,900),(90,800,130,900),(200,850,240,870),(75,830,90,890),(205,725,214,770)],[(226,655,276,840),(52,655,90,690),(232,914,276,936),(226,842,236,853)])
sitting('josh_s',(752,645,992,912),[(810,690,880,760),(880,770,960,880),(790,870,850,895),(850,665,885,700),(880,690,892,735),(783,672,830,700),(790,700,810,730)],[(752,645,773,830),(925,645,992,730)])
json.dump(M,open('art/meta.json','w'),separators=(',',':'))
