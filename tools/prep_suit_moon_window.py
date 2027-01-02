"""Painter's pictures of 1 January 2027, night: the clothes shop with its suits and coats, the jackets on the checking table, the shul porch at night with its
moons and its dancers, the window at three times of the evening, and the neighbour at her door with a candle. Run from the project folder."""
import json,sys
sys.path.insert(0,'tools')
import cv2
import numpy as np
from scipy import ndimage as nd
from PIL import Image,ImageDraw
from prep_meal import save,M
rd=lambda f:np.asarray(Image.open(f'originals/{f}.png').convert('RGB')).astype(float)
def key(f):
    """The background is the brightest green, and only what hangs together with it goes: a green coat stays. At the edge the green is taken out of the colour too."""
    a=rd(f);k=a[...,1]-np.maximum(a[...,0],a[...,2]);L,n=nd.label(k>150);z=nd.sum(np.ones(L.shape),L,range(1,n+1));bg=np.isin(L,1+np.flatnonzero(z>12))
    near=nd.binary_dilation(bg,iterations=3);al=np.where(near,np.clip(1-(k-38)/190,0,1),1);al[bg]=0
    c=(a-(1-al[...,None])*np.array([0,255,0]))/np.maximum(al[...,None],.15);c[...,1]=np.where(near,np.minimum(c[...,1],np.maximum(c[...,0],c[...,2])),c[...,1])
    return np.dstack([c,al*255]).clip(0,255)
def parts(f):
    g=key(f);L,n=nd.label(nd.binary_dilation(g[...,3]>90,iterations=3));o=[]
    for i,s in enumerate(nd.find_objects(L),1):
        h,w=s[0].stop-s[0].start,s[1].stop-s[1].start
        if h*w<4000:continue
        p=g[s].copy();p[...,3]*=L[s]==i;o.append(((s[1].start,s[0].start),p))
    return o
at=lambda P,x,y:next(p for (a,b),p in P if a<=x<a+p.shape[1] and b<=y<b+p.shape[0])
img=lambda p:Image.fromarray(np.asarray(p).clip(0,255).astype('uint8'))
def dye(p,to,light=1,hue=None):
    """The same garment in another colour. hue: which part of it is cloth. The hanger and the buttons keep theirs"""
    p=p.copy();h=cv2.cvtColor(p[...,:3].astype('uint8'),cv2.COLOR_RGB2HSV).astype(int);m=((h[...,0]>hue[0])&(h[...,0]<hue[1])) if hue else (h[...,1]<95)
    m=cv2.GaussianBlur(nd.binary_opening(m,iterations=1).astype(float),(0,0),1)[...,None];L=p[...,:3]@np.array([.3,.59,.11]);mid=np.median(L[(m[...,0]>.9)&(p[...,3]>200)&(L>25)])
    q=np.array(to)*((L/mid)**light)[...,None];p[...,:3]=p[...,:3]*(1-m)+q.clip(0,255)*m;return p
BROWN=(126,98,78);BLUE=(70,130)
# ---- the shop. Its floor is carried on below it, and a clean piece of wood is the counter when I look at one suit
a=rd('clothes-shop');a=np.vstack([a,a[-2:-252:-1]]);s=img(a);s.save('art/cs_shop.webp',quality=82,method=6);M['cs_shop']=list(s.size)
c=a[:110,40:330];c=np.hstack([c,c[:,::-1]]*2)[:,:900];c=np.vstack([c[::-1],c,c[::-1]])[30:];c[:,441:463]=a[0:2,441:463].mean(0);save('cs_ceil',img(c))
m=Image.new('L',(900,1600));ImageDraw.Draw(m).polygon([(742,706),(811,704),(812,684),(769,682),(782,624),(868,625),(852,685),(842,686),(846,704),(884,706),(884,742),(742,743)],fill=255)
t=s.convert('RGBA');t.putalpha(m);save('cs_till',t.crop((740,622,886,744)))
# ---- the clothes on their hangers
P=parts('suits-and-coats');S={'mix':at(P,288,300),'wool':at(P,606,300),'linen':at(P,925,300),'poly':at(P,1244,300)}
b=S['poly'];b[...,:3]=b[...,:3]*[.82,.86,.98];S['plain']=dye(S['wool'],BROWN,.9,BLUE)
for n,p in S.items():save('su_'+n,img(p))
C={'mix':at(P,438,800),'wool':at(P,765,800),'poly':at(P,1095,800)};C['plain']=dye(C['poly'],BROWN,.9,(55,100))
for n,p in C.items():save('co_'+n,img(p))
# ---- the same, open
P=parts('jacket-linings');J={'su_mix':at(P,286,250),'su_wool':at(P,768,250),'su_linen':at(P,1250,250),'su_poly':at(P,286,750),'co_wool':at(P,768,750),'co_poly':at(P,1250,750)}
J['co_mix']=J['su_mix'];J['su_plain']=dye(J['su_wool'],BROWN,.9,BLUE);J['co_plain']=dye(J['co_poly'],BROWN,.9,(55,100))
for n,p in J.items():
    if n!='co_mix':save('li_'+n,img(p))
# ---- on the checking table: the collar whole, the collar open with its canvas, and the canvas alone, in linen and in new white cotton
P=parts('jacket-collars');K={'su_wool':(at(P,326,300),at(P,930,300)),'co_wool':(at(P,326,900),at(P,930,900))};K['su_linen']=tuple(dye(p,(138,170,198),.5,BLUE) for p in K['su_wool'])
for n,(p,q) in K.items():save('cl_'+n+'0',img(p));save('cl_'+n+'1',img(q))
print('collars',[p.shape for p in K['su_wool']])
q=K['su_wool'][1];h=cv2.cvtColor(q[...,:3].astype('uint8'),cv2.COLOR_RGB2HSV).astype(int);m=(h[...,0]>8)&(h[...,0]<32)&(h[...,1]>25)&(h[...,2]>120);m[52:]=0;m[:,:168]=0;m[:,292:]=0
m=nd.binary_closing(m,iterations=2);L,n=nd.label(m);z=nd.sum(m,L,range(1,n+1));m=nd.binary_dilation(L==1+np.argmax(z),iterations=1);y,x=np.where(m);b=(slice(y.min(),y.max()+1),slice(x.min(),x.max()+1));print('canvas at',x.min(),y.min(),x.max(),y.max())
w=q[b].copy();w[...,3]=cv2.GaussianBlur(m[b].astype(float),(0,0),.7)*255;save('cl_lin',img(w));v=w.copy();g=w[...,:3].mean(2);v[...,:3]=(np.array([236,231,218])*((g/np.median(g))**.4)[...,None]).clip(0,255);save('cl_cot',img(v));v[...,:3]=np.array([24,26,36])*(.7+.3*(g/g.max()))[...,None];save('cl_gap',img(v))
# ---- the table itself, with its wood carried on above and below it
a=rd('checking-table');H,W=a.shape[:2];wood=a[6:226,362:575];wood=np.hstack([wood,wood[:,::-1]]*2)[:,:W]
def more(rows):r=np.vstack([wood,wood[::-1]]*3)[:rows];return r
up,dn=360,330;o=np.vstack([more(up)[::-1],a,more(dn)]);f=np.linspace(0,1,20)[:,None,None]
o[up-4:up+4]=cv2.GaussianBlur(o[up-4:up+4],(0,0),2);s=img(o);s.save('art/cs_lab.webp',quality=82,method=6);M['cs_lab']=list(s.size);s=img(more(400));s.save('art/cs_wood.webp',quality=82,method=6);M['cs_wood']=list(s.size)
# ---- the porch at night, in place of the yard
s=img(rd('shul-porch-night'));s.save('art/rc_porch.webp',quality=82,method=6);M['rc_porch']=list(s.size)
P=parts('moon-dance');save('rc_dance',img(max(P,key=lambda t:t[1].size)[1]),760)
# the moons: only what is lit. The dark side and its ink line melt into whatever sky is behind
P=parts('moon-props')
for n,x,y in(('rc_moon1',150,370),('rc_moon2',900,370)):
    p=at(P,x,y).copy();r=cv2.GaussianBlur(p[...,0],(0,0),.8);e=(r-48)/105;e=np.clip(e,0,1);e=e*e*(3-2*e);p[...,3]=np.minimum(p[...,3],e*255);p[...,:3]=(p[...,:3]-(1-e[...,None])*np.array([12,24,66]))/np.maximum(e[...,None],.2);save(n,img(p),400)
save('rc_cloud1',img(at(P,300,960)),240);p=at(P,900,960).copy();p[...,1]=np.minimum(p[...,1],p[...,0]*.5+p[...,2]*.5);save('rc_cloud2',img(p),200)
# ---- my window: sunset, dusk, stars
for n,f in(('win_sun','sunset'),('win_dusk','twilight'),('win_star','stars')):
    s=img(rd('window-'+f)).resize((900,900),Image.LANCZOS);s.save(f'art/{n}.webp',quality=82,method=6);M[n]=[900,900]
# ---- the neighbour at her door
p=max(parts('neighbour-candle'),key=lambda t:t[1].size)[1];
# hers is painted without a wall. It gets the wall, the climbing plant and the path of originals/ noadoor, made wider so that I can stand beside her
a=np.asarray(Image.open('art/noadoor.webp').convert('RGB')).astype(float)[:1575,14:886];a=np.hstack([a,a[:,::-1][:,:28]]);X,Y=330,250;o=np.zeros((1825,1230,3));m=lambda z:z[:,::-1]
side=a[:,:118];pl=a[20:236,150:750]
def mix(y,x,t,fx=40,fy=40,e='lrtb'):
    h,w=t.shape[:2];yy,xx=np.mgrid[0:h,0:w];f=np.minimum.reduce([(xx+1)/fx if 'l' in e else xx*0+1.,(w-xx)/fx if 'r' in e else xx*0+1.,(yy+1)/fy if 't' in e else xx*0+1.,(h-yy)/fy if 'b' in e else xx*0+1.]).clip(0,1)[...,None]
    o[y:y+h,x:x+w]=o[y:y+h,x:x+w]*(1-f)+t*f
wall=np.hstack([pl,m(pl),pl])[:,:1230];wall=np.vstack([wall,wall[::-1]]*5)[:1700];o[:1700]=wall
g=a[1330:];o[Y+1330:,X:X+900]=g;o[Y+1330:,:X]=m(g[:,:X])
mix(Y+700,X,a[700:1350,:118],30,160,'rt');mix(Y+700,X-118,m(a[700:1350,:118]),30,160,'lt');mix(Y+700,X+782,m(a[700:1350,:118]),30,160,'lt')
s=img(o).convert('RGBA');d=img(p).resize((656,round(656*p.shape[0]/p.shape[1])),Image.LANCZOS);print('door',d.size);s.alpha_composite(d,(X+122,Y+1348-d.height));s=s.convert('RGB').crop((0,100,1230,1825));v=np.asarray(s).astype(float);v=np.vstack([v,v[-2:-177:-1]]);s=img(np.hstack([v[:,1:201],m(v[:,1:201]),v,m(v[:,-111:-1]),v[:,-111:-1]]));s.save('art/nb_door.webp',quality=82,method=6);M['nb_door']=list(s.size)
json.dump(M,open('art/meta.json','w'))
