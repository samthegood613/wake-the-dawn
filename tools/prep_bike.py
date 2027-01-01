"""Daniel's bicycle, cut from originals/bicycle.png (the view from the side), and Daniel riding it.
There is no painting of him on it, so he is put together from his own walking pictures: the trunk and the near leg of m_a1, and the arm of m_a4,
each cut along its ink line and turned at the shoulder, hip and knee until the hand is on the grip and the shoe is on the pedal.
Painter's picture, when it comes, replaces m_bike (and its map of the shirt, mk_m_bike, from which src/items/clothes.js colours it), and nothing else changes. Run once, from the repository root."""
import sys;sys.path.insert(0,'tools')
import json,math
import numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageEnhance
import prep23
from prep23 import key,pieces,save
M=json.load(open('art/meta.json'));prep23.M=M
Z=3  # everything is put together at three times the size of his pictures
a=key('bicycle.png');b=max(pieces(a,20000),key=lambda q:q[2]-q[0]);bike=Image.fromarray(a).crop(b)
k=.62*Z;B=bike.resize((round(bike.width*k),round(bike.height*k)),Image.LANCZOS)
at=lambda x,y:((x-b[0])*k+OX,(y-b[1])*k+OY)  # a point of the sheet, on the canvas
W,H=1400,1800;OX=70;OY=H-20-B.height
def big(n):q=Image.open(f'art/{n}.webp').convert('RGBA');return q.resize((q.width*Z,q.height*Z),Image.LANCZOS)
A1,A4=big('m_a1'),big('m_a4')
def cut(im,poly):
    m=Image.new('L',im.size);ImageDraw.Draw(m).polygon(poly,fill=255);m=m.filter(ImageFilter.GaussianBlur(1))
    q=im.copy();q.putalpha(Image.fromarray(np.minimum(np.array(im)[...,3],np.array(m))));return q
def turn(im,piv,to,deg):
    """the piece, turned by deg (clockwise) about piv, which then lands on to"""
    t=math.radians(deg);c,s=math.cos(t),math.sin(t)
    return im.transform((W,H),Image.AFFINE,(c,s,piv[0]-c*to[0]-s*to[1],-s,c,piv[1]+s*to[0]-c*to[1]),Image.BICUBIC)
ang=lambda p,q:math.degrees(math.atan2(q[1]-p[1],q[0]-p[0]))
def knee(h,f,l1,l2):
    d=min(math.dist(h,f),l1+l2-1);t=math.atan2(f[1]-h[1],f[0]-h[0])-math.acos((l1*l1+d*d-l2*l2)/(2*l1*d));return(h[0]+l1*math.cos(t),h[1]+l1*math.sin(t))
# the pieces, in the walking pictures at three times their size
BACK=[(222,248),(210,272),(202,300),(197,335),(197,375),(201,420),(208,470),(214,520)]
trunk=cut(A1,[(260,0),(480,0),(480,250),(425,260),(433,500),(440,735),(330,735),(205,735),(214,520)]+BACK[::-1]+[(240,200)])
# his arm hangs in front of his back there, so the line of the back is inked again
ImageDraw.Draw(trunk).line(BACK[4:]+[(212,540)],fill=(34,32,36,255),width=5,joint='curve')
arm=cut(A4,[(292,300),(325,300),(362,345),(380,420),(402,508),(440,560),(480,610),(510,655),(580,700),(580,775),(505,770),(500,715),(470,692),(425,655),(372,628),(318,565),(288,480),(252,408),(248,345)])
thigh=cut(A1,[(238,742),(262,716),(330,704),(385,722),(422,738),(440,800),(478,930),(480,990),(440,1020),(385,1000),(330,905),(232,760)])
shin=cut(A1,[(395,930),(478,930),(500,1060),(560,1190),(690,1190),(690,1320),(470,1320),(440,1200),(380,1020),(372,975)])
SH,HAND=(305,335),(540,735)      # of the arm
HIP,KN,AN=(330,760),(428,972),(520,1225)  # of the leg
SHT=(262,335)                     # where the near shoulder is on the trunk
L1,L2=math.dist(HIP,KN),math.dist(KN,AN)
saddle=at(262,300);hip=(saddle[0]+4,saddle[1]-38);lean=9
def leg(pedal,hp,dark=0):
    f=(pedal[0]-38,pedal[1]-62);kn=knee(hp,f,L1,L2)
    c=Image.new('RGBA',(W,H));c.alpha_composite(turn(shin,KN,kn,ang(kn,f)-ang(KN,AN)));c.alpha_composite(turn(thigh,HIP,hp,ang(hp,kn)-ang(HIP,KN)))
    return shade(c,dark)
def shade(c,d):
    if not d:return c
    al=c.getchannel('A');q=ImageEnhance.Brightness(c.convert('RGB')).enhance(1-d).convert('RGBA');q.putalpha(al);return q
t=math.radians(lean);v=(SHT[0]-HIP[0],SHT[1]-HIP[1]);sh=(hip[0]+v[0]*math.cos(t)-v[1]*math.sin(t),hip[1]+v[0]*math.sin(t)+v[1]*math.cos(t))
def reach(s,g,dark=0):
    q=arm;f=math.dist(s,g)/math.dist(SH,HAND);w=q.resize((round(q.width*f),round(q.height*f)),Image.LANCZOS)
    print('arm',round(f,2));return shade(turn(w,(SH[0]*f,SH[1]*f),s,ang(s,g)-ang(SH,HAND)),dark)
grip=at(428,257)
# the spokes are too thin to come through the green, so they are drawn again
sp=Image.new('RGBA',(W,H));d=ImageDraw.Draw(sp)
for c,r in((at(160,515),118*k),(at(566,515),118*k)):
    for i in range(28):
        t=math.pi*2*i/28+.06;d.line([c,(c[0]+r*math.cos(t),c[1]+r*math.sin(t))],fill=(70,76,74,150),width=3)
wheel=Image.new('RGBA',(W,H));wheel.alpha_composite(sp);wheel.alpha_composite(B,(OX,OY));B=wheel.crop((OX,OY,OX+B.width,OY+B.height))
def whole():
    yield reach((sh[0]+20,sh[1]-4),(grip[0]+26,grip[1]-10),.14)
    yield leg(at(275,536),(hip[0]+8,hip[1]),.25)
    yield wheel
    yield leg(at(398,533),hip)
    yield turn(trunk,HIP,hip,lean)
    yield reach(sh,grip)
C=Image.new('RGBA',(W,H));L=list(whole())
for q in L:C.alpha_composite(q)
# the same again with the shirt's own map, each piece hiding what is behind it
PA=(trunk,arm,thigh,shin);MK={id(trunk):'m_a1',id(arm):'m_a4',id(thigh):'m_a1',id(shin):'m_a1'}
def mapped(im,n):
    m=np.array(big('mk_'+n))[...,3].astype(float)*np.array(im)[...,3]/255;q=im.copy();q.putalpha(Image.fromarray(m.astype('uint8')));return q
trunk,arm,thigh,shin=[mapped(q,MK[id(q)]) for q in PA]
S=np.zeros((H,W));wh=wheel;wheel=Image.new('RGBA',(W,H))
for full,q in zip(L,whole()):S=S*(1-np.array(full)[...,3]/255)+np.array(q)[...,3]
x0,y0,x1,y1=C.getbbox();box=(OX,y0,OX+B.width+4,y1);h=420;w=round((box[2]-box[0])*h/(box[3]-box[1]))
save(C.crop(box).resize((w,h),Image.LANCZOS),'m_bike')
mk=Image.new('RGBA',(W,H),(255,255,255,0));mk.putalpha(Image.fromarray(S.clip(0,255).astype('uint8')));save(mk.crop(box).resize((w,h),Image.LANCZOS),'mk_m_bike',60)
bw=round(B.width*h/(y1-y0));save(B.resize((bw,round(B.height*bw/B.width)),Image.LANCZOS),'bike')
json.dump(M,open('art/meta.json','w'))
