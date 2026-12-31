"""A car each: Daniel's blue one and Rachel's coral one, painted with Gemini on green, three views on a sheet (side, front, back).
Each view is fitted into a canvas the size of the old car's picture, standing on its bottom edge, so every place that draws the car needs no change.
Run once from the repository root."""
import sys;sys.path.insert(0,'tools')
import json
from PIL import Image
import prep23
from prep23 import key,pieces,save
M=json.load(open('art/meta.json'));prep23.M=M
for who,f in (('m','car-daniel.png'),('w','car-rachel.png')):
    a=key(f);P=sorted(sorted(pieces(a,20000),key=lambda b:-(b[2]-b[0])*(b[3]-b[1]))[:3],key=lambda b:b[0])
    for b,(v,W,H) in zip(P,(('s',420,220),('f',240,182),('b',240,173))):
        im=Image.fromarray(a).crop(b);k=min(W/im.width,H/im.height);im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS)
        c=Image.new('RGBA',(W,H),(0,0,0,0));c.paste(im,((W-im.width)//2,H-im.height));save(c,f'car_{who}_{v}')
json.dump(M,open('art/meta.json','w'))
