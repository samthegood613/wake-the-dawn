import numpy as np,cv2,json
from PIL import Image
from prep import L,key
sheet=L('man');S=np.array(sheet);st=Image.open('art/m_pstand.webp').convert('RGBA')
t=np.array(st)[0:80,36:112];best=None
for sc in np.arange(1.4,4.2,.05):
    w,h=int(76*sc),int(80*sc);tt=cv2.resize(t,(w,h),interpolation=cv2.INTER_CUBIC);ms=(tt[...,3]>200).astype('uint8')*255
    r=cv2.matchTemplate(S[::2,::2],cv2.resize(tt[...,:3],(w//2,h//2)),cv2.TM_SQDIFF_NORMED,mask=cv2.resize(ms,(w//2,h//2)));mn,_,loc,_=cv2.minMaxLoc(r)
    if best is None or mn<best[0]:best=(mn,sc,loc[0]*2,loc[1]*2)
print(sheet.size,best);_,sc,X,Y=best
# kippah outline in sprite pixels
P=np.array([(45.4,30.5),(45.8,24),(49,17.5),(55,10.5),(62,6.4),(70,4.6),(78,5.6),(84,8.2),(88,10.6),(80,12.8),(68,17),(57,23),(50,28)])
Q=((P-[36,0])*sc+[X,Y]);k=np.array(key(sheet,60,150));m=np.zeros(k.shape[:2],'uint8');cv2.fillPoly(m,[np.int32(Q*8)],255,cv2.LINE_AA,3)
m=cv2.GaussianBlur(cv2.dilate(m,np.ones((3,3))),(0,0),.9);k[...,3]=np.minimum(k[...,3],m)
x0,y0=np.int32(Q.min(0)-4);x1,y1=np.int32(Q.max(0)+4);kp=Image.fromarray(k[y0:y1,x0:x1]).transpose(Image.FLIP_LEFT_RIGHT)
a=np.array(kp).astype(float);a[...,:3]*=[.66,.7,.84];kp=Image.fromarray(a.clip(0,255).astype('uint8'))
sit=Image.open('art/msit.webp').convert('RGBA');w=112;kp=kp.resize((w,round(kp.height*w/kp.width)),Image.LANCZOS)
sit.alpha_composite(kp,(249,58));sit.save('art/msitk.webp',quality=88,method=6)
me=json.load(open('art/meta.json'));me['msitk']=me['msit'];json.dump(me,open('art/meta.json','w'))
o=Image.new('RGB',(700,600),(120,130,160));q=sit.crop((140,30,440,330)).resize((600,600));o.paste(q,(50,0),q);o.save('q.png')
