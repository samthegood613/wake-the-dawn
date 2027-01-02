"""The fig tree by itself, bare and in leaf, and the orchard without it, out of Painter's four seasons (originals/fig-orchard-*.png): for the young tree of
src/items/tu-bishvat-trees.js. Run from the project folder, after prep_painter_jan2c.py."""
import json
import numpy as np, sys
from PIL import Image, ImageFilter
from scipy import ndimage as nd
A=[np.asarray(Image.open(f'originals/fig-orchard-{n}.png').convert('RGB')).astype(float) for n in('bare','first','full')]
Y,X=np.mgrid[:1024,:1024]
# the framing is the same: what differs between bare and full is the tree; bare tree = dark lines and bark inside that
d=np.abs(A[0]-A[2]).sum(2); diff=nd.binary_closing(d>60,iterations=3); L,n=nd.label(diff); s=nd.sum(diff,L,range(1,n+1)); hull=L==(1+np.argmax(s)); hull=nd.binary_fill_holes(nd.binary_dilation(hull,iterations=10))
b=A[0]; lum=b.mean(2)
import cv2
from PIL import ImageDraw
core=hull&(Y<700)&(((b[...,0]-b[...,1]>34)&(b[...,0]-b[...,2]>60)&(lum<185))|(lum<80))
# the trunk below the crown: inside a hand-drawn outline
t=Image.new('L',(1024,1024));ImageDraw.Draw(t).polygon([(440,600),(540,600),(560,700),(545,800),(560,880),(600,930),(590,955),(400,955),(395,930),(445,890),(458,800),(455,700)],fill=255);t=np.array(t)>0
g=np.full((1024,1024),cv2.GC_BGD,np.uint8);near=nd.binary_dilation(core,iterations=7)|nd.binary_dilation(t,iterations=8)
g[near]=cv2.GC_PR_BGD;g[core|t]=cv2.GC_PR_FGD;g[nd.binary_erosion(t,iterations=18)]=cv2.GC_FGD
im=b.astype('uint8')[...,::-1].copy();cv2.grabCut(im,g,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK)
f=(g==1)|(g==3);f|=nd.binary_dilation(f,iterations=2)&(lum<95)
L,n=nd.label(nd.binary_dilation(f,iterations=2));f&=L==(1+np.argmax(nd.sum(f,L,range(1,n+1))))
f&=~((Y>690)&(Y<800)&(X>535))
w=nd.binary_dilation(f,iterations=5);low=w&(Y>660);e=b.astype('uint8').copy();sh=np.roll(e,-150,1);e[low]=sh[low]
fill=(w&(Y<=664))|((Y>900)&(Y<950)&(X>380)&(X<450))
E=cv2.inpaint(e[...,::-1].copy(),(fill*255).astype('uint8'),7,cv2.INPAINT_TELEA)[...,::-1]
# in leaf: what isn't the empty orchard
c=A[2];d=np.abs(c-E).sum(2);h=nd.binary_erosion(hull,iterations=8)&(Y<730)
g=np.full((1024,1024),cv2.GC_BGD,np.uint8);g[h]=cv2.GC_PR_BGD;g[h&(d>110)]=cv2.GC_PR_FGD;g[f]=cv2.GC_FGD
cv2.grabCut(c.astype('uint8')[...,::-1].copy(),g,None,np.zeros((1,65)),np.zeros((1,65)),3,cv2.GC_INIT_WITH_MASK)
l=(g==1)|(g==3);l=nd.binary_closing(l,iterations=2);L,n=nd.label(l);l=L==(1+np.argmax(nd.sum(l,L,range(1,n+1))));l=nd.binary_opening(l,iterations=1)
M=json.load(open('art/meta.json'))
def put(n,i): i=i.resize((900,900),Image.LANCZOS); i.save(f'art/{n}.webp',quality=82,method=6); M[n]=[900,900]
def cutout(a,m): i=Image.fromarray(a.astype('uint8')).convert('RGBA'); i.putalpha(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8))); return i
put('fy_e',Image.fromarray(E)); put('fy_t',cutout(b,f)); put('fy_l',cutout(c,l|f))
json.dump(M,open('art/meta.json','w'))
# the grass goes on towards me, and the sky goes on up
from PIL import ImageOps
import importlib.util,re
src=open('tools/prep_floors.py').read(); ns={}; exec(src[:src.index("M=json.load")],ns)
g=ns['patch']('fy_e','yd',(.2,.74,.85,.97),.5); g.save('art/fl_fy.webp',quality=50,method=6); M['fl_fy']=list(g.size)
for k in ('fy_3',): M.pop(k,None)
json.dump(M,open('art/meta.json','w'))
