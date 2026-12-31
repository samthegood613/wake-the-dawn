"""Rachel with her hair covered, and the bedroom after the wedding.
Ten poses are cut from each of ChatGPT's three sheets (a hat, a scarf, a sheitel) and set exactly where her usual ones stand,
at the same size, so the game can show one in place of the other (src/items/married-morning.js). The back view (w_back) is new: she has none
without a covering, so it is cut whole, as tall as she stands.
The bedrooms are the same size as bed.   python3 tools/prep61.py"""
import json, os, numpy as np, cv2
from PIL import Image
m=json.load(open('art/meta.json'));tot=0
P=['w_stand','w_a1','w_a2','w_a3','w_a4','w_a5','w_read','w_tch','w_kis','w_back']
def key(f):
    a=np.array(Image.open(f).convert('RGB')).astype(int);r,g,b=a[...,0],a[...,1],a[...,2];hi=np.maximum(r,b)
    al=np.clip(255-(g-hi-40)*2.6,0,255);al=np.where((g>120)&(g-hi>40),al,255)
    g=np.where((al<255)|(cv2.dilate((al<200).astype('uint8'),np.ones((5,5)))>0),np.minimum(g,hi+4),g)
    return np.dstack([r,g,b,al]).astype('uint8')
def save(n,a,q=84):
    global tot
    Image.fromarray(a).save(f'art/{n}.webp',quality=q,alpha_quality=85,method=6);m[n]=[a.shape[1],a.shape[0]];tot+=os.path.getsize(f'art/{n}.webp')
def figures(a):
    k=cv2.morphologyEx((a[...,3]>90).astype('uint8'),cv2.MORPH_CLOSE,np.ones((5,5)))
    c,l,s,ce=cv2.connectedComponentsWithStats(k);H,W=k.shape;B=[]
    for i in range(1,c):
        if s[i,4]>W*H*.004:
            q=a.copy();q[l!=i]=0;x,y,w,h=s[i,:4];B.append((round((y+h/2)/(H/2)-.5),x,q[y:y+h,x:x+w]))
    assert len(B)==10,len(B);return [b[2] for b in sorted(B,key=lambda b:b[:2])]
# the middle of the body, where the head covering doesn't change it: the skirt for the walking views, the shoulders where an arm is raised
def midx(a,lo,hi):
    h=a.shape[0];q=a[int(h*lo):int(h*hi),:,3]>90;x=np.where(q.any(0))[0];return (x[0]+x[-1])/2
for sheet,o in(('rachel-married-hat','_hat'),('rachel-married-scarf','_scarf'),('rachel-married-sheitel','_sheitel')):
    for n,f in zip(P,figures(key(f'originals/{sheet}.png'))):
        if n=='w_back':
            h=m['w_stand'][1];g=np.array(Image.fromarray(f).resize((round(f.shape[1]*h/f.shape[0]),h),Image.LANCZOS));save(n+o,g);continue
        old=np.array(Image.open(f'art/{n}.webp').convert('RGBA'));yy=np.where((old[...,3]>90).any(1))[0];top,h=yy[0],yy[-1]-yy[0]+1
        s=h/f.shape[0];g=np.array(Image.fromarray(f).resize((round(f.shape[1]*s),h),Image.LANCZOS));W,H=old.shape[1],old.shape[0]
        lo,hi=(.2,.4) if n in('w_tch','w_kis','w_read') else (.55,.8)
        x=round(midx(old[top:top+h],lo,hi)-midx(g,lo,hi));c=np.zeros((H,W,4),'uint8');x0,x1=max(0,x),min(W,x+g.shape[1])
        lost=(g[...,3]>90)[:,:max(0,-x)].sum()+(g[...,3]>90)[:,x1-x:].sum()
        c[top:top+h,x0:x1]=g[:,x0-x:x1-x];save(n+o,c)
        if lost:print(n+o,'loses',lost,'pixels at the side')
# the bedroom: one bed, one bed with Rachel asleep in it, and two beds
def room(im,n):
    im.convert('RGB').resize((1300,1300),Image.LANCZOS).save(f'art/{n}.webp',quality=80,method=6);m[n]=[1300,1300]
room(Image.open('originals/married-bedroom-one-bed.png'),'bed_m1')
room(Image.open('originals/married-bedroom-asleep.png'),'bed_m1s')
two=Image.open('originals/married-bedroom.png');room(two.crop((two.width-two.height,0,two.width,two.height)),'bed_m2')
json.dump(m,open('art/meta.json','w'),separators=(',',':'));print(tot,'bytes')
