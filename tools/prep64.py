"""Chol HaMo’ed: the painted sukkah (originals/cape-town-sukkah.png), the same sukkah from my chair with its white cloth carried on towards me,
the pond (originals/shabbat-pond-park.png), and the two cars from the front. Run once from the repository root: python3 tools/prep64.py"""
import json,random
import sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as nd
sys.path.insert(0,'tools')
from prep23 import key,pieces
M=json.load(open('art/meta.json'))
def save(n,i,q=82):i.convert('RGB').save(f'art/{n}.webp',quality=q,method=6);M[n]=[i.width,i.height]
s=Image.open('originals/cape-town-sukkah.png').convert('RGB');save('sukday',s.resize((800,1200),Image.LANCZOS))
p=Image.open('originals/shabbat-pond-park.png').convert('RGB');save('pond',p.resize((1100,round(p.height*1100/p.width)),Image.LANCZOS))
# the sukkah from my chair: the painting, closer, with its white cloth carried on towards me
k=900/770;c=s.crop((130,397,900,1536)).resize((900,round(1139*k)),Image.LANCZOS);T=Image.new('RGB',(900,1350),(120,140,70));T.paste(c,(0,0))
cloth=np.array([240.,224.,203.])
rng=np.random.default_rng(3);n=Image.fromarray((rng.random((27,18))*255).astype('uint8')).resize((900,1350),Image.BICUBIC);n=np.asarray(n)/255.
y=np.arange(1350)[:,None];lit=1.0+.05*(n-.5)*2;g=np.clip((y-700)/500,0,1);a=(cloth*(1-.0)+np.array([14,13,16])*g[...,None])[...,:]*lit[...,None]
a=np.where((y>1215)[...,None],a*.9,a);a=np.clip(a,0,255).astype('uint8');C=Image.fromarray(a);d=ImageDraw.Draw(C)
# light through the roof, falling on the cloth
L=Image.new('L',(900,1350),0);dl=ImageDraw.Draw(L);random.seed(5)
for _ in range(34):
    x,yy=random.randint(-40,900),random.randint(715,1190);w=random.randint(50,150);dl.ellipse((x,yy,x+w,yy+w*.22),fill=random.randint(50,110))
C=Image.composite(Image.new('RGB',C.size,(255,240,200)),C,L.filter(ImageFilter.GaussianBlur(5)));d=ImageDraw.Draw(C)
d.line([(0,1215),(900,1215)],fill=(150,125,100),width=4)
for x in range(40,900,95):d.line([(x,1222),(x+random.randint(-14,14),1350)],fill=(196,180,160),width=3)
m=Image.new('L',(900,1350),0);P=[(122,699),(778,699),(905,800),(905,1352),(-5,1352),(-5,800)];ImageDraw.Draw(m).polygon(P,fill=255);T=Image.composite(C,T,m.filter(ImageFilter.GaussianBlur(.8)));d=ImageDraw.Draw(T)
d.line([P[5],P[0]],fill=(90,60,40),width=4);d.line([P[1],P[2]],fill=(90,60,40),width=4)
save('ml_suk',T,84)
# each of their cars from the front, large enough to wash the windscreen
for w,f in(('m','car-daniel.png'),('w','car-rachel.png')):
    a=key(f);b=sorted(pieces(a),key=lambda b:((b[2]-b[0])*(b[3]-b[1])<0.5*max((q[2]-q[0])*(q[3]-q[1]) for q in pieces(a)),b[1]+b[0]/9))[1];c=a[b[1]:b[3],b[0]:b[2]].copy();l,_=nd.label(c[...,3]>60);c[nd.binary_dilation((l>0)&(l!=np.bincount(l.ravel())[1:].argmax()+1),iterations=4)]=0;i=Image.fromarray(c);i=i.resize((520,round(i.height*520/i.width)),Image.LANCZOS);i.save(f'art/carbig_{w}.webp',quality=86,method=6);M['carbig_'+w]=[i.width,i.height]
json.dump(M,open('art/meta.json','w'))
