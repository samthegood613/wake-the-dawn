"""The bookcase in shul, and the three books I can take down.   python3 tools/prep41.py"""
import json, os, numpy as np, cv2
from PIL import Image
m=json.load(open('art/meta.json'));a=np.array(Image.open('originals/shul-bookcase.png').convert('RGB')).astype(np.float32)
g=a[...,1]-np.maximum(a[...,0],a[...,2]);al=np.clip(1-(g-30)/60,0,1);al=cv2.erode(al,np.ones((3,3)));a[...,1]=np.minimum(a[...,1],np.maximum(a[...,0],a[...,2])+12)
al[200:1450,215:805]=1 # the green books inside the case stay
a[200:1450,215:805]=np.array(Image.open('originals/shul-bookcase.png').convert('RGB'))[200:1450,215:805]
q=Image.fromarray(np.dstack([a,al*255]).clip(0,255).astype('uint8'))
def save(n,i,w):
    i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS);i.save(f'art/{n}.webp',quality=82,method=6);m[n]=list(i.size);print(n,m[n],os.path.getsize(f'art/{n}.webp'))
save('shcase',q.crop((82,25,938,1508)),800)
for n,b in enumerate(((467,332,525,528),(522,615,577,801),(403,882,461,1071))):save(f'shbk{n}',q.crop(b),80)
json.dump(m,open('art/meta.json','w'))
