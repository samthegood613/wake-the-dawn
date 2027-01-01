"""The wall and the cabinet where the television stands in the living room, without it: art/notv.webp and art/notv_n.webp (the night).
For src/items/payday.js, when I have sold it. Run once, from the repository root. The cut is 1175,588 to 1462,756 in the 1800 by 1200 painting."""
import json
import numpy as np
from PIL import Image,ImageFilter,ImageDraw
M=json.load(open('art/meta.json'));X0,Y0,X1,Y1=1175,588,1462,756
def wall(n):
    im=Image.open(f'art/{n}.webp').convert('RGB');a=np.asarray(im).astype(float);o=a.copy()
    near=lambda x,y:a[max(600,y-14):min(y+15,728),x-5:x+4].mean((0,1))
    # the wall: from the colour on its left to the colour on its right, with the grain of a clean piece of the same wall
    g=a[262:372,992:1162];g=g-np.asarray(Image.fromarray(g.astype('uint8')).filter(ImageFilter.GaussianBlur(14))).astype(float)
    g=np.concatenate([g,g[::-1]]);g=np.concatenate([g,g[:,::-1]],1)
    for y in range(592,734):
        yy=min(y,730);l=near(1188,yy) if yy<725 else near(1186,722);r=near(1458,yy)
        for x in range(1194,1456):
            t=(x-1194)/262;t=t*t*(3-2*t);o[y,x]=l*(1-t)+r*t+g[(y-592)%220,(x-1194)%340]*.8
    # under the picture frame it grows out of the wall that is there
    top=np.asarray(Image.fromarray(a[583:591].mean(0,keepdims=True).astype('uint8')).filter(ImageFilter.BoxBlur(0))).astype(float)[0]
    for y in range(586,632):
        t=(y-586)/46;t=t*t*(3-2*t)
        for x in range(1180,1462):o[y,x]=top[max(0,x-6):x+7].mean(0)*(1-t)+o[y,x]*t if y>=591 or x<1194 else a[y,x]
    # the back of the cabinet, and its top where the feet stood
    b=a[737:742,1192:1196].mean((0,1))
    for y in range(734,744):
        for x in range(1186,1446):o[y,x]=b+g[(y*3)%220,(x-1186)%340]*.5
    for l,r in((1208,1240),(1408,1438)):
        for y in range(742,753):
            p,q=a[y,l-3:l].mean(0),a[y,r:r+3].mean(0)
            for x in range(l,r):t=(x-l)/(r-l);o[y,x]=p*(1-t)+q*t
    z=Image.fromarray(np.clip(o,0,255).astype('uint8'));d=ImageDraw.Draw(z);k=(74,52,36) if n=='living' else (38,32,42)
    d.line([(1188,734),(1300,733),(1432,735)],fill=k,width=1);d.line([(1447,590),(1447,736)],fill=k,width=1);d.line([(1186,743),(1446,743)],fill=k,width=1)
    return z.crop((X0,Y0,X1,Y1))
for n,k in(('living','notv'),('living_n','notv_n')):
    im=wall(n).convert('RGBA');m=Image.new('L',im.size,0);ImageDraw.Draw(m).rectangle((15,2,im.width-5,im.height-5),fill=255);im.putalpha(m.filter(ImageFilter.GaussianBlur(1.5)))
    im.save(f'art/{k}.webp',quality=88,method=6);M[k]=[X1-X0,Y1-Y0]
json.dump(M,open('art/meta.json','w'),separators=(',',':'))
