"""The supermarket: ChatGPT's aisle and four of its products. Prints where each blank label is."""
import json,numpy as np
from PIL import Image
from prep23 import key,pieces,save,M
import os
a=key('supermarket-products.png');P=sorted(pieces(a),key=lambda b:((b[1]+b[3])//2>a.shape[0]//2,b[0]));print(P)
for n,b in zip(('p_crack','p_chee','p_tuna','p_juice','p_sweet','p_rice','p_oliv','p_bread'),P):
    if n in('p_tuna','p_rice','p_oliv','p_bread'):continue
    p=Image.fromarray(a).crop(b);q=np.array(p).astype(int);w=(q[...,:3].min(-1)>232)&(q[...,3]>200)
    from scipy import ndimage as nd
    l,_=nd.label(nd.binary_opening(w,iterations=4));z=np.bincount(l.ravel());z[0]=0;o=nd.find_objects(l)[z.argmax()-1];h,W=w.shape
    print(n,'label %',[round(100*v,1) for v in(o[1].start/W,o[0].start/h,(o[1].stop-o[1].start)/W,(o[0].stop-o[0].start)/h)])
    H=300;save(p.resize((round(p.width*H/p.height),H),Image.LANCZOS),n)
im=Image.open('originals/supermarket-aisle.png').convert('RGB');save(im.crop((6,6,im.width-6,im.height-6)).resize((900,1350),Image.LANCZOS),'aisle',78)
# the wires of the basket alone, to lay over the shopping. Only the two near sides
from PIL import ImageDraw
A=Image.open('art/aisle.webp').convert('RGB').crop((250,790,630,1070));q=np.array(A).astype(float);lum=q.mean(-1);al=np.clip((186-lum)/26,0,1)
m=Image.new('L',A.size,0);ImageDraw.Draw(m).polygon([(x-250,y-790) for x,y in[(262,800),(480,812),(486,880),(612,842),(606,985),(505,1045),(320,1030),(290,860)]],fill=255)
al=nd.gaussian_filter(al,.5)*(np.array(m)/255);save(Image.fromarray(np.dstack([q,al*255]).astype('uint8')),'trol')
if os.path.exists('art/carton.webp'):os.remove('art/carton.webp')
M.pop('carton',None);json.dump(M,open('art/meta.json','w'))
