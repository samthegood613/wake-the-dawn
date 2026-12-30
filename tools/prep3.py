import numpy as np,cv2,json
from PIL import Image,ImageOps
from prep import key,U
Z=(2352,1568)
def L(f):return ImageOps.exif_transpose(Image.open(U+f)).convert('RGB').resize(Z,Image.LANCZOS)
men=np.array(L('ba80cbba-image.jpg'));women=L('2e8a9df7-image.jpg')
K=[(347,240,-47,29),(889,240,-42,41),(1432,246,-42,36),(1976,262,-41,44),(335,982,-50,26),(881,984,-42,37),(1416,985,-46,32),(1956,1002,-46,34)]
from scipy import ndimage as nd
rng=np.random.default_rng(1);lum0=men.max(-1).astype(int);H,W=lum0.shape
gr=men.astype(int);isg=(gr[...,1]-np.maximum(gr[...,0],gr[...,2]))>40
CUT=[63,62,64,50,63,60,62,53];strap=np.zeros((H,W),bool);lines=[]
for k,(x,y,l,r) in enumerate(K):
    for e,st in((l,.42),(r,.72)):
        c=x+e*st*.9;last=None
        for yy in range(y+CUT[k]-4,y+275):
            ci=int(round(c));d=lum0[yy,ci-20:ci+21]<118;runs=[];i=0
            while i<41:
                if d[i]:
                    j=i
                    while j<41 and d[j]:j+=1
                    runs.append((ci-20+i,ci-20+j));i=j
                else:i+=1
            runs=[q for q in runs if q[1]-q[0]>=4 and abs((q[0]+q[1])/2-c)<13]
            if not runs:
                if last and yy-last>4 and yy>y+215:break
                continue
            q=max(runs,key=lambda q:min(q[1]-q[0],20));mid=(q[0]+q[1])/2
            if q[1]-q[0]<=22:c=.55*c+.45*mid
            q=(max(q[0],int(c-12)),min(q[1],int(c+13)));last=yy
            if yy==y+CUT[k]:lines.append((q[0],q[1],yy))
            if yy>=y+CUT[k]:strap[yy,q[0]:q[1]]=1
strap=nd.binary_closing(np.pad(strap,20),np.ones((25,3)))[20:-20,20:-20];strap|=np.roll(strap,7,0)&(np.arange(H)[:,None]%742>300)
m=nd.binary_dilation(strap,np.ones((9,9)))
sh=np.zeros_like(m)
for d in range(1,15):sh|=np.roll(strap,d,1);
for d in range(1,8):sh|=np.roll(strap,-d,1)
m|=nd.binary_dilation(sh,np.ones((13,1)));lim=np.zeros_like(m)
for k,(x,y,l,r) in enumerate(K):lim[y+CUT[k]:y+290,x-110:x+110]=1
m&=lim;edge=nd.binary_dilation(isg,iterations=6);m&=~edge
# colour comes from the cloth around the gap, ignoring ink lines, then paper grain is put back
ink=(cv2.medianBlur(men,21).astype(int).sum(-1)-men.astype(int).sum(-1))>70
ok=(~m)&(~isg)&(~ink)&(~nd.binary_dilation(strap,np.ones((9,9))))&(lum0>150)
num=0;den=0
for sg,wt in((3,1),(7,.05),(16,.002)):
    g=lambda q:cv2.GaussianBlur(q,(0,0),sg)
    num=num+wt*g(men.astype(np.float32)*ok[...,None]);den=den+wt*g(ok.astype(np.float32))[...,None]
fill=num/np.maximum(den,1e-6)
fill=fill+cv2.GaussianBlur(rng.normal(0,4,(H,W,1)).astype(np.float32),(0,0),.8)[...,None]
al=cv2.GaussianBlur(m.astype(np.float32),(0,0),1.3)[...,None];al=np.maximum(al,nd.binary_dilation(strap,np.ones((5,5)))[...,None]&m[...,None])
al=al*lim[...,None]
fix=(men*(1-al)+fill*al).clip(0,255).astype('uint8')
for a0,a1,yy in lines:cv2.line(fix,(a0-2,yy),(a1+1,yy),(45,40,38),2,cv2.LINE_AA)
m=np.zeros(men.shape[:2],'uint8')
# the boy: long sleeves like the others
h=cv2.cvtColor(fix,cv2.COLOR_RGB2HSV)
sk=((h[...,0]<20)&(h[...,1]>36)&(h[...,2]>120)).astype('uint8')
arm=np.zeros_like(m)
for poly in([(1225,550),(1300,560),(1310,725),(1225,725)],[(1590,540),(1670,520),(1670,725),(1590,725)],[(1215,1290),(1290,1300),(1290,1470),(1215,1470)],[(1560,1010),(1590,985),(1725,1140),(1715,1230),(1620,1230),(1600,1130)]):cv2.fillPoly(arm,[np.int32(poly)],1)
a=cv2.GaussianBlur((sk*arm*255).astype('uint8'),(0,0),1.2)[...,None]/255.
lum=cv2.GaussianBlur(fix,(0,0),1).mean(-1,keepdims=True)/225.;sl=(np.array([236,238,250])*np.clip(.25+.85*lum,.3,1.03)).clip(0,255)
fix=(fix*(1-a)+sl*a).astype('uint8')
Image.fromarray(fix).save('art/men_fixed.png')
meta=json.load(open('art/meta.json'))
def cut(im,pre,xs,w,y,h,dy):
    k=key(im,60,150)
    for i,x in enumerate(xs):
        for j,s in enumerate('sc'):
            c=k.crop((x,y+j*dy,x+w,y+j*dy+h));f=430/h;c=c.resize((round(w*f),430),Image.LANCZOS);c.save(f'art/k{pre}{i}{s}.webp',quality=86,method=6);meta[f'k{pre}']=[round(w*f),430]
cut(Image.fromarray(fix),'m',[130,665,1205,1735],530,75,680,742)
cut(women,'w',[130,670,1235,1790],500,60,712,752)
sm=L('28e90675-image.jpg');sw=L('6395a3e9-image.jpg')
sm.resize((1800,1200),Image.LANCZOS).save('art/shul.webp',quality=78,method=6);sw.resize((1800,1200),Image.LANCZOS).save('art/shul_w.webp',quality=78,method=6)
sm.crop((1553,953,1837,1150)).save('art/pew.webp',quality=88)
json.dump(meta,open('art/meta.json','w'))
o=Image.new('RGB',(1840,1320))
for i,(x,y,_,_) in enumerate(K):o.paste(Image.fromarray(fix).crop((x-115,y-30,x+115,y+290)).resize((460,640)),(i%4*460,i//4*660))
o.save('z.png');Image.fromarray(fix[60:1500]).resize((1600,980)).save('c6.png')
