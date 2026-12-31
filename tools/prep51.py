"""Ezra and Noa dressed for the wedding, the same in every scene. Ezra: his jacket is off, with a waistcoat, a tie and dark trousers.
Noa: the dark green dress of her dancing picture, from the front and from behind. Run once after tools/prep46.py and prep47.py, from the repository root."""
import json,cv2,numpy as np
from PIL import Image,ImageDraw
M=json.load(open('art/meta.json'))
load=lambda n:np.array(Image.open(f'art/{n}.webp').convert('RGBA')).astype(float)
def save(a,n):
    Image.fromarray(a.clip(0,255).astype('uint8')).save(f'art/{n}.webp',quality=90,method=6);M[n]=[a.shape[1],a.shape[0]];print(n,M[n])
def poly(a,*P):
    m=Image.new('L',(a.shape[1]*4,a.shape[0]*4));d=ImageDraw.Draw(m)
    for p in P:d.polygon([(x*4,y*4) for x,y in p],fill=255)
    return np.array(m.resize((a.shape[1],a.shape[0]),Image.LANCZOS)).astype(float)/255
def dye(a,m,c,ref,g=1.0):
    """keep the shading and the ink; ref is how light the cloth is now"""
    v=(a[...,:3]@[.3,.59,.11]/ref)[...,None];a[...,:3]=a[...,:3]*(1-m[...,None])+np.array(c)*(v.clip(0,1.35)**g)*m[...,None]
def soft(m):return cv2.GaussianBlur(m.astype(np.float32),(0,0),.6)
hsv=lambda a:cv2.cvtColor(a[...,:3].clip(0,255).astype(np.uint8),cv2.COLOR_RGB2HSV).astype(int)
# Ezra
a=load('dn_e');Y,X=np.mgrid[:a.shape[0],:a.shape[1]];h=hsv(a)
tr=(Y>203)&(h[...,0]>20)&(h[...,0]<48)&(h[...,1]>60)&(a[...,3]>90);dye(a,soft(tr),(52,60,84),105,.9)
vest=poly(a,[(105,81),(99,92),(98,104),(96,114),(91,123),(85,130),(79,130),(79,158),(72,175),(62,190),(63,199),(80,206),(110,213),(118,219),(127,214),(134,220),(148,218),(152,212),(152,200),(162,185),(174,166),(183,149),(191,132),(196,117),(196,111),(187,105),(178,101),(178,113),(172,121),(160,138),(147,156),(134,136),(124,118),(121,103),(120,83)])
vest=vest*(a[...,3]>60)*(h[...,1]<150);line=cv2.morphologyEx((vest>.5).astype(np.uint8),cv2.MORPH_GRADIENT,np.ones((3,3),np.uint8));dye(a,vest,(60,69,96),226,1.7)
a[...,:3]=a[...,:3]*(1-soft(line)[...,None]*.75)+np.array([30,28,40])*soft(line)[...,None]*.75
tie=poly(a,[(146,121),(157,121),(155,130),(156,144),(147,158),(143,150),(148,130)]);knot=poly(a,[(145,119),(158,119),(155,130),(148,130)])
e=cv2.morphologyEx((np.maximum(tie,knot)>.4).astype(np.uint8),cv2.MORPH_GRADIENT,np.ones((3,3),np.uint8))
a[...,:3]=a[...,:3]*(1-tie[...,None])+np.array([146,44,52])*tie[...,None];a[...,:3]=a[...,:3]*(1-knot[...,None])+np.array([120,32,42])*knot[...,None]
a[...,:3]=a[...,:3]*(1-soft(e)[...,None]*.7)+np.array([48,18,24])*soft(e)[...,None]*.7
for x,y in((139,168),(134,184),(130,200)):a[...,:3]=np.where(((X-x)**2+(Y-y)**2<4)[...,None],np.array([24,24,36]),a[...,:3])
save(a,'dn_e')
# Noa from behind, and from the front
G=(40,60,46)
a=load('gw0');h=hsv(a);Y=np.mgrid[:a.shape[0],:a.shape[1]][0];sk=(Y>232)&(Y<390)&(h[...,0]>28)&(h[...,0]<95)&(h[...,1]>18)&(a[...,3]>90);dye(a,soft(cv2.morphologyEx(sk.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))),G,118);top=(Y>85)&(Y<246)&(h[...,0]>=17)&(h[...,0]<30)&(h[...,1]>60)&(h[...,2]>90)&(a[...,3]>90);t=soft(top)[...,None];a[...,:3]*=1-t+np.array([1,.93,.55])*t;save(a,'gw0')
a=load('noa1');h=hsv(a);H=a.shape[0];Y,X=np.mgrid[:H,:a.shape[1]]
sk=(Y>H*.37)&(h[...,0]>28)&(h[...,0]<95)&(h[...,1]>18)&(a[...,3]>90);bl=(Y>H*.18)&(Y<H*.42)&(h[...,1]<72)&(h[...,2]>165)&(a[...,3]>90)|(Y>H*.215)&(Y<H*.4)&(X>80)&(X<146)&(h[...,1]<118)&(h[...,2]>95)&~sk
dye(a,soft(cv2.morphologyEx(sk.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))),G,118);dye(a,soft(cv2.morphologyEx(bl.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))),G,232,1.6);save(a,'noa_wd')
json.dump(M,open('art/meta.json','w'))
