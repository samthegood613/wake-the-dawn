"""The ketubah as ChatGPT painted it: held in two hands, in the Rabbi's hands, and its lines of writing on the table. And seven
sprays of flowers for the edge of the chuppah. Sam: "drawn candles at the top to mark her progress around and a stick figure ketubah,
both of them must be replaced by art", and of the Rabbi reading: "forehead was too big". He has the head of his other pose now.
Run once, after prep50.py, from the repository root."""
import sys;sys.path.insert(0,'tools')
import json,numpy as np,cv2
from PIL import Image,ImageDraw,ImageFilter
import prep23
from prep23 import key,pieces,save
M=json.load(open('art/meta.json'));prep23.M=M
def poly(size,P,b=.8):
    m=Image.new('L',(size[0]*4,size[1]*4),0);ImageDraw.Draw(m).polygon([(x*4,y*4) for x,y in P],fill=255);return m.resize(size,Image.LANCZOS).filter(ImageFilter.GaussianBlur(b))
def cutout(im,m):
    a=np.asarray(im).astype(float).copy();a[...,3]*=np.asarray(m)/255;return Image.fromarray(a.round().astype('uint8'),'RGBA')
# the two ketubot
a=key('wedding-ketubah.png');P=sorted(pieces(a,6000),key=lambda b:b[0])[:2];im=Image.fromarray(a);print(P)
flat,held=[im.crop(b) for b in P]
save(held.resize((560,round(held.height*560/held.width)),Image.LANCZOS),'keth')
# the Rabbi
cup=Image.open('art/rb_cup.webp').convert('RGBA');rd=Image.open('art/rb_read.webp').convert('RGBA');W,H=rd.size;DX,DY=28,-4
gone=poly((W,H),[(-5,-5),(W+5,-5),(W+5,110),(176,115),(156,139),(140,148),(120,148),(106,147),(-5,147)],.4)
rd=cutout(rd,Image.fromarray(255-np.asarray(gone)))
n,lab,st,_=cv2.connectedComponentsWithStats((np.asarray(rd)[...,3]>8).astype('uint8'));keep=np.isin(lab,[i for i in range(1,n) if st[i,4]>2000]);rd=cutout(rd,Image.fromarray(keep.astype('uint8')*255))
top=cutout(cup,poly(cup.size,[(55,-5),(230,-5),(230,117),(150,119),(148,130),(127,170),(117,168),(103,168),(98,164),(95,150),(94,141),(74,141),(62,132)]))
lay=Image.new('RGBA',(W,H),(0,0,0,0));lay.paste(top,(DX,DY));rd.alpha_composite(lay)
# the ketubah over his sheet of paper, and never over his fingers
f=np.asarray(flat.convert('RGBA'));h,w=f.shape[:2];Q=np.float32([[12,175],[88,179],[114.5,274.5],[46,268]])
k=8;T=cv2.getPerspectiveTransform(np.float32([[0,0],[w,0],[w,h],[0,h]]),Q*k);big=cv2.warpPerspective(f,T,(W*k,H*k),flags=cv2.INTER_AREA)
ket=Image.fromarray(big,'RGBA').resize((W,H),Image.LANCZOS)
r=np.asarray(rd).astype(int);paper=(r[...,0]>205)&(r[...,1]>195)&(r[...,2]>165)&(r[...,0]-r[...,2]<62)
box=np.zeros((H,W),bool);box[172:278,8:118]=1;n,lab=cv2.connectedComponents((paper&box).astype('uint8'));paper=lab==lab[215,75]
pm=cv2.morphologyEx(paper.astype('uint8')*255,cv2.MORPH_CLOSE,np.ones((3,3)));ket=cutout(ket,Image.fromarray(pm).filter(ImageFilter.GaussianBlur(.5)));rd.alpha_composite(ket)
save(rd,'rb_ket')
# the writing alone, as ink, laid flat for the table
g=np.asarray(flat.convert('RGB')).astype(float).min(2);x0,x1,y0,y1=int(w*.24),int(w*.77),int(h*.2),int(h*.815);t=g[y0:y1,x0:x1];bg=np.percentile(t,85)
al=np.clip((bg-34-t)/60,0,1);n,lab,st,_=cv2.connectedComponentsWithStats((al>.05).astype('uint8'));al=al*np.isin(lab,[i for i in range(1,n) if 8<st[i,4]<900 and st[i,2]>5 and st[i,3]<22 and st[i,0]>2 and st[i,0]+st[i,2]<t.shape[1]-2 and st[i,1]>2])*255;ink=np.zeros(t.shape+(4,));ink[...,:3]=(74,58,60);ink[...,3]=al
rows=np.where((ink[...,3]>60).any(1))[0];ink=ink[rows[0]:]
lines=np.split(rows,np.where(np.diff(rows)>8)[0]+1);ink=ink[:lines[8][-1]-rows[0]+3].round().astype('uint8')   # nine lines, and room to sign
hh,ww=ink.shape[:2];X0,Y0,WW,HH,k=338,882,280,116,3;Q=np.float32([[378-X0,2],[572-X0,2],[606-X0,114],[344-X0,114]])*k
out=cv2.warpPerspective(ink,cv2.getPerspectiveTransform(np.float32([[0,0],[ww,0],[ww,hh],[0,hh]]),Q),(WW*k,HH*k),flags=cv2.INTER_AREA)
save(Image.fromarray(out,'RGBA'),'ketx')
save(flat.resize((180,round(flat.height*180/flat.width)),Image.LANCZOS),'ketf')
# the flowers: the three bunches from the bottom row
a=key('chuppah-flower-choices.png');b=sorted([q for q in pieces(a,4000) if q[1]>650],key=lambda q:q[0]);im=Image.fromarray(a);print(b)
for n,q in zip('prw',b):
    i=im.crop(q);save(i.resize((190,round(i.height*190/i.width)),Image.LANCZOS),'spray'+n)   # not spr_p: the build leaves out names that end in _p
json.dump(M,open('art/meta.json','w'))
