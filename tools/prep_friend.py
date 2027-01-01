"""A friend who converts: Leah and Josh from the front and from behind, and three men at a table.
All of them are cut from paintings already here: leah-and-josh-standing.png, wedding-witnesses.png and wedding-bracha-guests.png.
Two of the three held up a glass at the wedding. The arm with the glass is taken away and the edge of the jacket is inked again; one has other hair and a
plain kippah, so that nobody takes him for somebody's father. They looked up at a chuppah, so each is turned a little to look across a table.
python3 tools/prep_friend.py"""
import json,os,numpy as np,cv2
from PIL import Image
M=json.load(open('art/meta.json'))
src=open('tools/prep_shul_levels.py').read();ns={'json':json,'os':os,'np':np,'cv2':cv2,'Image':Image,'M':M}
exec(src[src.index('def rgb('):src.index('def dyed(')],ns);rgb,key,trim,one,tall=[ns[k] for k in('rgb','key','trim','one','tall')]
def save(n,im,q=86):
    im.save(f'art/{n}.webp',quality=q,alpha_quality=92,method=6);M[n]=list(im.size);print(n,im.size,os.path.getsize(f'art/{n}.webp')//1024,'KB')
a=np.array(rgb('leah-and-josh-standing'))
for n,b in(('leah_f',(200,30,520,870)),('leah_b',(560,30,850,870)),('josh_f',(900,5,1200,870)),('josh_b',(1270,5,1550,870))):save(n,tall(one(a,b),640))

def bust(g,turn,h,flip=0,cut=430):
    """down to the waist, leaning a little over the table"""
    H,W=g.shape[:2];p=max(40,W//4);g=cv2.copyMakeBorder(g,p,p,p,p,cv2.BORDER_CONSTANT,value=(0,0,0,0)).astype(float)
    g[...,:3]*=g[...,3:]/255;R=cv2.getRotationMatrix2D((g.shape[1]/2,cut+p),-turn,1);g=cv2.warpAffine(g,R,(g.shape[1],g.shape[0]),flags=cv2.INTER_CUBIC)
    al=np.clip(g[...,3:],1,255);g[...,:3]=np.clip(g[...,:3]*255/al,0,255);g[...,3]=np.clip(g[...,3],0,255);g=trim(g[:cut+p].astype('uint8'));g=g[:,::-1].copy() if flip else g
    return tall(g,h)
def noarm(g,line):
    """everything to the left of this line goes, and the line is inked"""
    m=np.zeros(g.shape[:2],'uint8');pts=[(0,line[0][1])]+line+[(0,line[-1][1])];cv2.fillPoly(m,[np.array(pts,np.int32)],255,cv2.LINE_AA)
    g[...,3]=(g[...,3].astype(float)*(1-m/255)).astype('uint8');t=g[...,:3].copy();al=(g[...,3]).copy();cv2.polylines(t,[np.array(line,np.int32)],False,(28,24,26),2,cv2.LINE_AA);g[...,:3]=t
    k=np.zeros(al.shape,'uint8');cv2.polylines(k,[np.array(line,np.int32)],False,255,2,cv2.LINE_AA);g[...,3]=np.maximum(al,k);return g
w=np.array(rgb('wedding-witnesses'));save('dy0',bust(one(w,(860,20,1300,1010)),9,420,0,452))
b=np.array(rgb('wedding-bracha-guests'))
g=noarm(one(b,(430,20,730,710)),[(123,110),(106,134),(100,165),(98,205),(93,235),(80,268),(66,330),(58,384)]);save('dy1',bust(g,11,420,0,330))
g=noarm(one(b,(760,10,1070,710)),[(119,110),(103,136),(97,170),(96,215),(91,248),(80,280),(66,340),(58,390)])
def other(g):
    """brown hair and a brown beard, a plain kippah, a green tie, and glasses"""
    f=g[...,:3].astype(float);h=cv2.cvtColor(g[...,:3],cv2.COLOR_RGB2HSV).astype(float);yy,xx=np.mgrid[:g.shape[0],:g.shape[1]];L=f@[.3,.59,.11]
    kip=np.zeros(L.shape,'uint8');cv2.fillPoly(kip,[np.array([(83,58),(84,35),(95,14),(115,3),(135,1),(150,5),(153,10),(128,18),(110,34),(98,60),(90,63)],np.int32)],1);kip=kip>0
    hair=(yy<116)&~kip&(h[...,1]<95)&(L<225);hair=cv2.GaussianBlur(cv2.morphologyEx(hair.astype('uint8'),cv2.MORPH_OPEN,np.ones((2,2)))*1.,(0,0),.8)[...,None]
    f=f*(1-hair)+np.clip(np.array((1.12,.74,.5))*L[...,None]*.92,0,255)*hair
    gold=kip&((L>62)|(h[...,0]<80)&(L>40));k=cv2.GaussianBlur(cv2.dilate(gold.astype('uint8'),np.ones((2,2)))*1.,(0,0),.7)[...,None]*kip[...,None];f=f*(1-k)+np.array((38,52,74))*k
    red=(yy>95)&(yy<215)&((h[...,0]<8)|(h[...,0]>168))&(h[...,1]>110);f[red]=np.array((.55,1.0,.72))*(L[red][:,None]*1.25)
    o=np.clip(f,0,255).astype('uint8').copy()
    S=4;big=cv2.resize(o,None,fx=S,fy=S,interpolation=cv2.INTER_CUBIC);ink=(70,48,34);P=lambda x,y:(int(x*S),int(y*S))
    cv2.ellipse(big,P(154,48),P(9.5,8.5),0,0,360,ink,5,cv2.LINE_AA);cv2.ellipse(big,P(173,46),P(4.5,8),0,0,360,ink,5,cv2.LINE_AA);cv2.line(big,P(163,46),P(168.5,45),ink,5,cv2.LINE_AA);cv2.line(big,P(145,49),P(124,63),ink,5,cv2.LINE_AA)
    g[...,:3]=cv2.resize(big,(o.shape[1],o.shape[0]),interpolation=cv2.INTER_AREA);return g
save('dy2',bust(other(g),11,420,1,330))
open('art/meta.json','w').write(json.dumps(M,separators=(',',':')))
