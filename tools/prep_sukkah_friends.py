"""The table in the sukkah on the first night, with friends: Painter's two pictures (originals/sukkah-daniel.png and sukkah-rachel.png, Sam's yes on
1 January 2027), made tall for a phone. The white cloth is carried on towards me, and the roof goes up into the night. Run from the root."""
import json,numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
M=json.load(open('art/meta.json'));W,H,TOP=1000,1500,430
rng=np.random.default_rng(4);grain=np.asarray(Image.fromarray((rng.random((60,40))*255).astype('uint8')).resize((W,H),Image.BICUBIC))/255.
for w,f in(('m','sukkah-daniel'),('w','sukkah-rachel')):
    a=Image.open(f'originals/{f}.png').convert('RGB').resize((W,667),Image.LANCZOS);p=np.asarray(a).astype(float);o=np.zeros((H,W,3));o[TOP:TOP+667]=p
    # below: the last rows of the cloth, smoothed across and darker towards me
    b=nd.gaussian_filter1d(p[-10:].mean(0),2.5,axis=0);y=np.arange(H-TOP-667)[:,None,None]
    o[TOP+667:]=b[None]*(1.0-.25*y/y.max())*(1+.04*(grain[TOP+667:,:,None]-.5)*2)
    # above: open night sky, with the roof's first rows fading into it
    sky=np.array([20.,27.,66.])*(.8+.35*np.arange(TOP)[:,None,None]/TOP)*(1+.12*(grain[:TOP,:,None]-.5)*2);N=46;t=np.zeros((TOP,1,1));t[TOP-N:,0,0]=np.linspace(0,1,N)**1.4
    o[:TOP]=sky*(1-t)+p[:TOP][::-1]*t
    for _ in range(70):
        sx,sy,r=rng.integers(8,W-8),rng.integers(8,TOP-50),rng.choice([1,1.4,2.2]);yy,xx=np.ogrid[-6:7,-6:7];k=np.clip(r+.6-np.hypot(xx,yy),0,1)[...,None]*.85;o[sy-6:sy+7,sx-6:sx+7]=o[sy-6:sy+7,sx-6:sx+7]*(1-k)+np.array([255,246,214])*k
    i=Image.fromarray(np.clip(o,0,255).astype('uint8'));i.save(f'art/suk_f{w}.webp',quality=82,method=6);M['suk_f'+w]=[W,H]
json.dump(M,open('art/meta.json','w'))
