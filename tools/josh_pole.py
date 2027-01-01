"""Josh holds the first pole of the chuppah, so that Ezra is free to be a witness and to say a bracha. Painter's Josh (josh_s) on the painted body of pl_0,
in a suit of his own. Writes art/pl_4.webp. python3 tools/josh_pole.py"""
import json
from PIL import Image,ImageDraw,ImageOps,ImageFilter
import numpy as np
K=5
a=Image.open('art/pl_0.webp').convert('RGBA');w,h=a.size;A=a.resize((w*K,h*K),Image.LANCZOS)
b=ImageOps.mirror(Image.open('art/josh_s.webp').convert('RGBA')).crop((60,0,240,160)).resize((900,800),Image.LANCZOS)
m=Image.new('L',b.size,0);ImageDraw.Draw(m).polygon([(176,212),(222,206),(300,110),(420,30),(560,45),(770,90),(800,260),(725,300),(730,490),(650,590),(645,655),(590,680),(520,660),(478,645),(470,690),(440,760),(330,760),(300,690),(215,560),(205,500),(170,300)],fill=255)
b.putalpha(Image.fromarray(np.minimum(np.array(b)[...,3],np.array(m.filter(ImageFilter.GaussianBlur(1.5))))))
s=.47;ear=(360,375);to=(446,240)
b=b.rotate(9,Image.BICUBIC,center=ear);b=b.resize((int(900*s),int(800*s)),Image.LANCZOS)
o=Image.new('RGBA',A.size,(0,0,0,0));o.alpha_composite(b,(int(to[0]-ear[0]*s),int(to[1]-ear[1]*s)))
n=np.array(A).astype(float);r,g,bl,al=[n[...,i] for i in range(4)];yy,xx=np.mgrid[:n.shape[0],:n.shape[1]]
cut=Image.new('L',A.size,0);ImageDraw.Draw(cut).polygon([(296,10),(640,10),(640,326),(566,330),(556,362),(516,392),(478,374),(440,346),(414,322),(380,318),(296,260)],fill=255)
al=np.minimum(al,255-np.array(cut.filter(ImageFilter.GaussianBlur(1.5))))
l=r*.3+g*.59+bl*.11;blue=(bl>r+4)&(bl>=g-2)
for c,k in((r,1.02),(g,1.1),(bl,.98)):c[blue]=np.clip(l[blue]*k*1.12+6,0,255)          # the suit: a grey-green
red=(r>g*1.7)&(r>bl*1.35)&(yy>380)&(yy<620)&(xx>480)&(xx<600)
for c,k in((r,.55),(g,1.35),(bl,1.9)):c[red]=np.clip(l[red]*k,0,255)                     # the tie: blue
o.alpha_composite(Image.fromarray(np.dstack([r,g,bl,al]).clip(0,255).astype('uint8')))
o=o.resize((w,h),Image.LANCZOS);o.save('art/pl_4.webp',quality=90)
M=json.load(open('art/meta.json'));M['pl_4']=[w,h];json.dump(M,open('art/meta.json','w'))
