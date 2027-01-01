"""The view from the window at midday, from Painter's sunrise (art/view.webp): the same hill and houses, with a blue sky. Writes art/view_d.webp."""
import json
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
a=np.asarray(Image.open('art/view.webp').convert('RGB')).astype(float);H,W,_=a.shape
s=nd.gaussian_filter(a,(2,2,0));lum=s@[.3,.59,.11];yy=np.arange(H)[:,None]/H
g=nd.gaussian_gradient_magnitude(lum,1.6)
m=(lum>172)&(yy<.64)&(g<7)
l,n=nd.label(m);keep=np.unique(l[2,:]);m=np.isin(l,keep[keep>0]);m=nd.binary_closing(m,iterations=4);m=nd.binary_fill_holes(m);m=nd.binary_dilation(m,iterations=5)&(lum>150)
# the top of the hill, by hand, where its grass is as light as the sky
R=[(0,650),(70,632),(112,616),(190,610),(260,604),(340,566),(400,549),(480,538),(590,521),(680,488),(760,456),(850,410),(925,358),(950,330)]
x=np.arange(W);r=np.interp(x,*zip(*R),right=9999);q=np.interp(x,[1369,1370,1435,1499],[9999,452,436,458]);m&=(np.arange(H)[:,None]<np.minimum(r,q)-1)
m=np.asarray(Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(2.2)))/255.
top=np.array([150,196,232.]);low=np.array([222,238,246.]);t=np.clip(yy/.5,0,1)[...,None]
L=a@[.3,.59,.11];tex=(L-nd.gaussian_filter(L,60))[...,None]
sky=np.clip(top*(1-t)+low*t+tex*1.1,0,255)
land=a*np.array([.97,1.01,1.05])+3
o=sky*m[...,None]+land*(1-m[...,None])
Image.fromarray(np.clip(o,0,255).astype('uint8')).save('art/view_d.webp',quality=86)
M=json.load(open('art/meta.json'));M['view_d']=[W,H];json.dump(M,open('art/meta.json','w'))
