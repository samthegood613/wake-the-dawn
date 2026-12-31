"""A car each: Daniel's red coupé and Rachel's pink one with roof bars, the two Sam's tester chose,, painted with Gemini on green, three views on a sheet (side, front, back).
Each view is fitted into a canvas the size of the old car's picture, standing on its bottom edge, so every place that draws the car needs no change.
Run once from the repository root."""
import sys;sys.path.insert(0,'tools')
import json
import numpy as np
from scipy import ndimage
from PIL import Image
import prep23
from prep23 import key,pieces,save
M=json.load(open('art/meta.json'));prep23.M=M
for who,f in (('m','car-daniel.png'),('w','car-rachel.png')):
    a=key(f);P=sorted(sorted(pieces(a,20000),key=lambda b:-(b[2]-b[0])*(b[3]-b[1]))[:3],key=lambda b:b[0])
    for b,(v,W,H) in zip(P,(('s',420,220),('f',240,182),('b',240,173))):
        lab,_=ndimage.label(a[...,3]>40);sub=lab[b[1]:b[3],b[0]:b[2]];big=np.bincount(sub.ravel())[1:].argmax()+1;c2=a.copy();c2[...,3][lab!=big]=0  # the views sit close together: keep only this one
        im=Image.fromarray(c2).crop(b);k=min(W/im.width,H/im.height);im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS)
        c=Image.new('RGBA',(W,H),(0,0,0,0));c.paste(im,((W-im.width)//2,H-im.height));save(c,f'car_{who}_{v}')
json.dump(M,open('art/meta.json','w'))
