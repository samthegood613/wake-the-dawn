import numpy as np,json,cv2
from PIL import Image,ImageOps,ImageFilter
from scipy import ndimage as nd
from prep import L,key,green,feats,U
def O(f):return ImageOps.exif_transpose(Image.open(U+f+'-image.jpg')).convert('RGB')
X=[];Y=[]
for a,b,s in(('living','living_n',(588,392)),('bath','bath_n',(392,588))):
    d=np.array(L(a,s).filter(ImageFilter.GaussianBlur(3)))/255.;n=np.array(L(b,s).filter(ImageFilter.GaussianBlur(3)))/255.
    ok=green(d*255)<40;X.append(feats(d)[ok]);Y.append(n[ok])
M=np.linalg.lstsq(np.concatenate(X),np.concatenate(Y),rcond=None)[0]
def night(im):
    d=np.array(im)/255.;gm=np.clip((green(d*255)-60)/60.,0,1)[...,None];sm=np.stack([nd.gaussian_filter(d[...,i],4) for i in range(3)],-1)
    n=(feats(sm)@M+(d-sm)*.8).clip(0,1);n=n*(1-gm)+d*gm;return Image.fromarray((n*255).astype('uint8'))
b=O('f51525a6').resize((800,1200),Image.LANCZOS);b.save('art/bath.webp',quality=80,method=6);night(O('f51525a6').resize((1200,1800))).resize((800,1200),Image.LANCZOS).save('art/bath_n.webp',quality=80,method=6)
k=O('c49ecc38')
for im,n in((k,'kit'),(night(k),'kit_n')):key(im,60,130).resize((1800,1200),Image.LANCZOS).save(f'art/{n}.webp',quality=80,method=6)
o=O('c29e49c3');q=key(o,60,150);me=json.load(open('art/meta.json'))
def sv(im,box,w,n):
    c=im.crop(box);h=round(w*(box[3]-box[1])/(box[2]-box[0]));c.resize((w,h),Image.LANCZOS).save(f'art/{n}.webp',quality=88,method=6);me[n]=[w,h]
sv(q,(48,244,392,588),344,'btop');sv(q,(448,298,800,532),240,'o_kippah')
a=np.array(o.convert('RGBA'));m=np.zeros(a.shape[:2],'uint8');P=[(885,474),(890,464),(1036,336),(1048,329),(1146,353),(1157,364),(1156,376),(1022,518),(1008,527),(893,492),(886,486)]
cv2.fillPoly(m,[np.int32(P)],255,cv2.LINE_AA);a[...,3]=cv2.GaussianBlur(m,(0,0),.7);sv(Image.fromarray(a),(880,324,1162,532),200,'phone')
json.dump(me,open('art/meta.json','w'))
r=Image.new('RGB',(1500,820),(90,100,140))
for i,(n,s,p) in enumerate((('bath_n',(533,800),(0,0)),('kit_n',(960,640),(540,0)),('btop',(150,150),(560,660)),('phone',(200,148),(740,660)),('o_kippah',(200,133),(980,660)))):
    t=Image.open(f'art/{n}.webp').convert('RGBA').resize(s);r.paste(t,p,t)
r.save('q.png')
