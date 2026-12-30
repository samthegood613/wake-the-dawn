"""The men in shul without tefillin, for Rosh Hashanah and for the evening: art/km?s_x.webp and Daniel's three shirts.
The straps are painted out of the pictures we have, from hand-placed lines. A box or strap outside the figure is cut away."""
import numpy as np,cv2,json
from PIL import Image,ImageDraw
F={0:dict(band=[(280,148),(297,162),(315,167),(340,162),(365,150),(390,126),(406,96),(411,64)],knot=(316,168),
  straps=[[(304,176),(296,195),(278,218),(270,240),(264,256)],[(326,174),(340,195),(352,213),(370,230),(396,247)]],pads=[[(238,258),(256,257),(277,266)],[(386,248),(402,256),(424,266)]],
  cut=[[(236,180),(286,180),(296,200),(299,217),(289,219),(280,243),(236,264)],[(388,237),(430,237),(430,266),(388,243)]],ink=[[(280,243),(262,252),(238,263)],[(388,243),(408,254),(430,266)]]),
 2:dict(band=[(277,153),(295,166),(318,172),(340,168),(365,157),(390,134),(402,114),(406,94)],knot=(317,174),
  straps=[[(305,182),(296,203),(278,225),(272,245),(264,262)],[(328,180),(340,200),(355,223),(375,240),(396,254)]],pads=[[(242,267),(260,264),(277,270)],[(388,254),(404,262),(424,270)]],
  cut=[[(236,188),(290,188),(297,205),(299,224),(290,227),(279,251),(236,272)],[(388,243),(430,243),(430,273),(388,250)]],ink=[[(279,251),(262,259),(238,271)],[(388,250),(408,261),(430,273)]]),
 1:dict(band=[(391,72),(398,95),(394,115),(378,138),(350,155),(322,160),(300,155),(283,146)],knot=(322,161),
  straps=[[(312,170),(305,185),(294,212)],[(332,170),(343,190),(364,214)]],pads=[],cut=[[(364,44),(410,44),(410,80),(400,80),(391,75),(384,67),(376,59),(364,58)],[(278,190),(297,186),(300,200),(301,207),(291,214),(278,220)]],ink=[[(376,59),(384,67),(391,75),(400,81)]]),
 3:dict(band=[(279,98),(281,118),(290,137),(310,155),(335,165),(356,169),(378,163),(396,151)],knot=(356,171),
  straps=[[(345,180),(330,195),(310,217)],[(366,180),(374,195),(383,212)]],pads=[],cut=[[(270,60),(312,60),(305,69),(296,79),(290,92),(284,103),(279,108),(270,108)]],ink=[[(296,79),(290,92),(284,103),(279,112)]])}
meta=json.load(open('art/meta.json'))
for i,o in F.items():
    for suf in(['','_g','_p'] if i==0 else['']):
        im=np.asarray(Image.open(f'art/km{i}s{suf}.webp').convert('RGBA')).copy();H,W=im.shape[:2]
        def stroke(L,w):
            m=Image.new('L',(W,H));d=ImageDraw.Draw(m)
            for l in L:
                d.line(l,fill=255,width=w,joint='curve')
                for x,y in l:d.ellipse([x-w/2,y-w/2,x+w/2,y+w/2],fill=255)
            return np.asarray(m)>0
        def poly(P):
            m=Image.new('L',(W,H));d=ImageDraw.Draw(m)
            for p in P:d.polygon(p,fill=255)
            return np.asarray(m)>0
        m=stroke([o['band']],18)|stroke(o['straps'],19)|(stroke(o['pads'],26) if o['pads'] else False)|stroke([[o['knot']]],27)
        out=poly(o['cut']);box=out&(m|(im[...,:3].max(-1)<110)|(i in(1,3)));a=im[...,3].copy();a[box]=0
        solid=im[...,3]>200;fill=m&~out;src=(~solid)|m|out
        rgb=cv2.inpaint(im[...,:3][...,::-1].copy(),(cv2.dilate(src.astype(np.uint8),np.ones((3,3)))*255),5,cv2.INPAINT_TELEA)[...,::-1].astype(np.float32)
        # hair and cloth aren't smooth: borrow the grain from just above
        g=im[...,:3].astype(np.float32);grain=g-cv2.GaussianBlur(g,(0,0),4);up=np.roll(grain,24,0);ok=~np.roll(src,24,0);rgb+=np.where((fill&ok)[...,None],np.clip(up,-26,26)*.7,0)
        w=cv2.GaussianBlur(fill.astype(np.float32),(0,0),1)[...,None];w=np.maximum(w,fill[...,None]);n=g*(1-w)+rgb*w
        im[...,:3]=np.clip(n,0,255);im[...,3]=a
        big=Image.fromarray(im).resize((W*3,H*3),Image.LANCZOS);d=ImageDraw.Draw(big)
        for l in o['ink']:d.line([(x*3,y*3) for x,y in l],fill=(66,58,52,255),width=6,joint='curve')
        big.resize((W,H),Image.LANCZOS).save(f'art/km{i}s{suf}x.webp' if suf else f'art/km{i}s_x.webp',quality=84,method=6)
