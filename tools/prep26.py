"""Tefillin: three close-ups and Daniel carrying the Torah, all from the picture Sam approved."""
import json,cv2,numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as nd
from prep23 import key,save,M
A=key('daniel-tefillin-review-2.png');a=Image.fromarray(A)
bg=Image.open('art/shul2.webp').convert('RGB').crop((560,620,1000,1280)).resize((600,1100),Image.LANCZOS).filter(ImageFilter.GaussianBlur(9));bg=Image.blend(bg,Image.new('RGB',(600,1100),(250,240,220)),.45)
def up(rgb,al,box,w):
    """enlarge one part of the painting, with a smooth edge a little inside the old one"""
    s=w/(box[2]-box[0]);h=round((box[3]-box[1])*s)
    f=lambda v:cv2.resize(v[box[1]:box[3],box[0]:box[2]],(w,h),interpolation=cv2.INTER_CUBIC)
    c=np.clip(f(rgb.astype(np.float32)),0,255);c[...,1]=np.minimum(c[...,1],np.maximum(c[...,0],c[...,2])+3)
    m=np.clip((cv2.GaussianBlur(f(al.astype(np.float32)),(0,0),s*.8)/255-.62)/.25,0,1)
    return Image.fromarray(np.dstack([c,m*255]).astype('uint8'))
def card(n,p,at):
    c=Image.new('RGBA',(600,1100));c.paste(p,at);o=bg.convert('RGBA');o.alpha_composite(c);save(o.convert('RGB'),n,84)
RGB,AL=A[...,:3].copy(),A[...,3].copy()
# the arm: take the head strap off the shirt, which isn't on yet at this point
k=290/900;P=lambda pts:np.array([(540+x*k,370+y*k) for x,y in pts],np.int32)
m=np.zeros(AL.shape,np.uint8);cv2.fillPoly(m,[P([(48,-260),(118,-260),(118,284),(96,340),(82,345),(62,345)])],255);cv2.fillPoly(m,[P([(66,345),(84,345),(84,474),(132,492),(172,1260),(98,1260),(70,470)])],255)
m=cv2.dilate(m,np.ones((3,3),np.uint8));box=np.zeros_like(m);cv2.fillPoly(box,[P([(90,345),(108,338),(108,300),(180,276),(265,320),(290,400),(170,488),(90,455)])],255);m[box>0]=0
R1=RGB.copy();but=np.zeros_like(m);[cv2.circle(but,tuple(int(v) for v in P([c])[0]),6,255,-1) for c in((12,432),(32,620),(50,812),(0,250),(-12,60))];sh=np.roll(cv2.inpaint(RGB,but,3,cv2.INPAINT_TELEA),24,axis=1);f=cv2.GaussianBlur((m>0).astype(np.float32),(0,0),.7)[...,None];f[box>0]=0;R1=(RGB*(1-f)+sh*f).astype(np.uint8);R1[340:374,540:566]=R1[374:408,540:566][::-1];R1[340:376,540:568]=cv2.GaussianBlur(R1[340:376,540:568],(0,0),1.2);A1=AL.copy();A1[340:374,540:566]=255;A1[m>0]=255
card('t_arm',up(R1,A1,(548,350,748,717),600),(0,0))
# the head: finish the hair and neck where the Torah's crown covered them
k=265/900;P=lambda pts:np.array([(395+x*k,55+y*k) for x,y in pts],np.int32)
R2=RGB.copy();A2=np.zeros_like(AL);keep=np.zeros_like(AL)
cv2.fillPoly(keep,[P([(30,0),(730,0),(730,905),(262,905),(236,790),(222,690),(160,585),(142,470),(100,455),(52,440),(40,300)])],255);A2=(AL.astype(int)*keep//255).astype(np.uint8)
hair=np.zeros_like(AL);cv2.fillPoly(hair,[P([(56,400),(62,470),(88,545),(125,610),(170,665),(216,705),(240,600),(180,440),(100,400)])],255);hair[A2>120]=0
x0,y0=P([(172,385)])[0];t=RGB[y0:y0+24,x0:x0+24];t=np.vstack([np.hstack([t,t[:,::-1]]),np.hstack([t[::-1],t[::-1,::-1]])]);t=np.tile(t,(RGB.shape[0]//48+1,RGB.shape[1]//48+1,1))[:RGB.shape[0],:RGB.shape[1]];R2[hair>0]=(t[hair>0]*.88).astype(np.uint8);R2=np.where((cv2.dilate(hair,np.ones((3,3),np.uint8))>0)[...,None],cv2.GaussianBlur(R2,(3,3),0),R2);A2=np.maximum(A2,hair)
e=P([(54,392),(60,470),(86,547),(123,612),(168,667),(220,705),(238,790),(262,905)]);cv2.polylines(R2,[e],False,(40,26,20),1,cv2.LINE_AA)
p=up(R2,A2,(395,55,610,322),640);card('t_head',p,(-10,1100-p.height+12))
lb,_=nd.label(AL[660:890,610:740]>100);big=np.argmax(np.bincount(lb.ravel())[1:])+1;H=AL.copy();H[660:890,610:740]*=nd.binary_dilation(lb==big,iterations=1).astype(np.uint8)
p=up(RGB,H,(610,660,740,890),500);card('t_hand',p,(40,0))
b=a.getbbox();p=a.crop(b);save(p.resize((round(p.width*900/p.height),900),Image.LANCZOS),'t_carry',86)
json.dump(M,open('art/meta.json','w'))
