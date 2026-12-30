"""Rachel's feet in her flats: a tester noticed that her toes show. Bring the leather down over them, and cut the leg off straight.
Reads the first painting from git, so it can be run again."""
import io,subprocess,sys
import numpy as np
from PIL import Image
RIM={'flL1':[(24,185),(28,176),(30,165),(31,150),(33,140),(36,131),(40,123),(45,117),(50,112),(60,106),(70,102.5),(80,101),(90,100.5),(100,101.5),(110,105.5),(118,112),(125,121),(130,133),(133,146),(135,158),(138,174),(142,185)],
     'flR1':[(12,185),(17,176),(20,165),(21,148),(24,132),(28,122),(34,113),(40,108),(50,102.5),(60,101),(70,101),(80,102.5),(90,105.5),(100,111),(105,115.5),(112,123),(118,133),(122,143),(125,156),(127,172),(132,185)]}
DOWN=30
for k,P in RIM.items():
    im=Image.open(io.BytesIO(subprocess.check_output(['git','show',f'origin/main:art/{k}.webp']))).convert('RGBA')
    a=np.array(im).astype(float);h,w=a.shape[:2];o=a.copy();X,Y=zip(*P)
    for x in range(X[0],X[-1]+1):
        r=np.interp(x,X,Y);d=DOWN*min(1,(x-X[0])/7,(X[-1]-x)/7)
        if d<=0:continue
        TOP=min(int(r)-22,max(40,int(np.argmax(a[:,x,3]>200))+34)) # leave the sole and its stitches alone
        y=np.arange(TOP,int(r+d)+1);src=TOP+(y-TOP)*(r-TOP)/(r+d-TOP);i=np.floor(src).astype(int);f=(src-i)[:,None]
        o[y,x]=a[i,x]*(1-f)+a[i+1,x]*f
        for n,g in enumerate((.72,.8,.87,.93,.97)):o[int(r+d)+1+n,x,:3]*=g
    o[int(h*.915):,:,3]=0
    Image.fromarray(o.clip(0,255).astype('uint8')).save(f'art/{k}.webp',quality=90,method=6)
