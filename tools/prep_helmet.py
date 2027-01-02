"""Daniel riding with a helmet over his kippah (Sam: "Yes, use it", 2 January 2027). Cuts the side view from originals/daniel-helmet.png
into m_bike, and makes mk_m_bike, the map of his white shirt. Replaces what tools/prep_bike.py made of him; the empty bicycle stays. Run from the repository root."""
import sys;sys.path.insert(0,'tools')
import json
import numpy as np
from PIL import Image
from scipy import ndimage as N
import prep23
from prep23 import key,pieces,save
M=json.load(open('art/meta.json'));prep23.M=M
a=np.array(key('daniel-helmet.png'));b=min(pieces(a,20000),key=lambda q:q[0]);im=Image.fromarray(a).crop(b)
im=im.resize((round(im.width*420/im.height),420),Image.LANCZOS)
p=np.array(im).astype(float);r,g,bl,al=[p[...,i] for i in range(4)];H,W=al.shape
white=(np.minimum(np.minimum(r,g),bl)>150)&(np.abs(r-bl)<46)&(al>120)
y,x=np.mgrid[:H,:W];white&=(y>H*.12)&(y<H*.56)&(x<W*.72)
L,n=N.label(N.binary_closing(white,iterations=3));big=L==1+np.argmax(N.sum(white,L,range(1,n+1)))
s=N.gaussian_filter(N.binary_fill_holes(big).astype(float),.8)*255
save(im,'m_bike');mk=Image.new('RGBA',(W,H),(255,255,255,0));mk.putalpha(Image.fromarray(s.clip(0,255).astype('uint8')));save(mk,'mk_m_bike',60)
json.dump(M,open('art/meta.json','w'))
v=Image.new('RGB',(W*2,H),'#8cb');v.paste(im,(0,0),im);v.paste(Image.new('RGB',(W,H),'#c03'),(W,0),mk);v.resize((W*4,H*2)).save(sys.argv[1]) if len(sys.argv)>1 else 0;print(W,H)
