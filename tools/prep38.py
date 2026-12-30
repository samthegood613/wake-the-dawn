"""Rachel's three painted outfits: city (_c), creative (_v) and smart (_b).
Nine poses are cut from ChatGPT's sheets and set exactly where the blue dress stands. Her back in shul and her face in the
mirror are coloured from the paintings already in the game, except the city face, which was painted.   python3 tools/prep38.py"""
import json, os, numpy as np, cv2
from PIL import Image
m=json.load(open('art/meta.json'));tot=0
P=['w_stand','w_a1','w_a2','w_a3','w_a4','w_a5','w_read','w_tch','w_kis']
def key(f):
    a=np.array(Image.open(f).convert('RGB')).astype(int);r,g,b=a[...,0],a[...,1],a[...,2];hi=np.maximum(r,b)
    al=np.clip(255-(g-hi-40)*2.6,0,255);al=np.where((g>120)&(g-hi>40),al,255)
    g=np.where((al<255)|(cv2.dilate((al<200).astype('uint8'),np.ones((5,5)))>0),np.minimum(g,hi+4),g)
    return np.dstack([r,g,b,al]).astype('uint8')
def save(n,a,q=82):
    global tot
    Image.fromarray(a).save(f'art/{n}.webp',quality=q,alpha_quality=80,method=6);m[n]=[a.shape[1],a.shape[0]];tot+=os.path.getsize(f'art/{n}.webp')
def figures(a):
    k=cv2.morphologyEx((a[...,3]>90).astype('uint8'),cv2.MORPH_CLOSE,np.ones((5,5)))
    c,l,s,ce=cv2.connectedComponentsWithStats(k);H,W=k.shape;B=[]
    for i in range(1,c):
        if s[i,4]>W*H*.008:
            q=a.copy();q[l!=i]=0;x,y,w,h=s[i,:4];B.append((round((y+h/2)/(H/3)-.5),x,q[y:y+h,x:x+w]))
    assert len(B)==9,len(B);return [b[2] for b in sorted(B,key=lambda b:b[:2])]
def headx(a):
    q=a[:int(a.shape[0]*.12),:,3]>90;x=np.where(q.any(0))[0];return (x[0]+x[-1])/2
for sheet,o in(('rachel-city-poses','_c'),('rachel-creative-poses','_v'),('rachel-smart-poses','_b')):
    for n,f in zip(P,figures(key(f'originals/{sheet}.png'))):
        old=np.array(Image.open(f'art/{n}.webp').convert('RGBA'));yy=np.where((old[...,3]>90).any(1))[0];top,h=yy[0],yy[-1]-yy[0]+1
        s=h/f.shape[0];g=np.array(Image.fromarray(f).resize((round(f.shape[1]*s),h),Image.LANCZOS));W,H=old.shape[1],old.shape[0]
        x=round(headx(old[top:top+h])-headx(g));c=np.zeros((H,W,4),'uint8');x0,x1=max(0,x),min(W,x+g.shape[1])
        lost=(g[...,3]>90)[:,:max(0,-x)].sum()+(g[...,3]>90)[:,x1-x:].sum()
        c[top:top+h,x0:x1]=g[:,x0-x:x1-x];save(n+o,c)
        if lost:print(n+o,'loses',lost,'pixels at the side')
# the cardigan (top) and the dress, found by colour, then coloured. The lace is smoothed away
def dyed(n,out,top,skirt,weave=0,belt=None):
    a=np.array(Image.open(f'art/{n}.webp').convert('RGBA'));al=a[...,3]>90;f=a[...,:3].astype(float);L=f@[.3,.59,.11]
    lab=cv2.cvtColor(a[...,:3],cv2.COLOR_RGB2HSV).astype(int);h,s,v=lab[...,0],lab[...,1],lab[...,2];H,W=al.shape
    sk=np.array(Image.open(f'art/mk_{n}.webp').convert('RGBA').resize((W,H)))[...,3]>110 if n!='card' else np.zeros((H,W),bool)
    lace=(al&~sk&(s<72)&(v>150)).astype('uint8');lace=cv2.morphologyEx(lace,cv2.MORPH_CLOSE,np.ones((13,13)))&al&~sk
    lace=cv2.morphologyEx(lace,cv2.MORPH_OPEN,np.ones((5,5)));c,l,st,_=cv2.connectedComponentsWithStats(lace);lace=np.isin(l,[i for i in range(1,c) if st[i,4]>st[1:,4].max()*.12])
    hair=(v<135)&(s>95)&(h<20);hair=cv2.morphologyEx(hair.astype('uint8'),cv2.MORPH_OPEN,np.ones((3,3)))>0
    if n=='card':hair[:]=0;lace=al
    elif n!='face_w':
        c,l,st,_=cv2.connectedComponentsWithStats((hair&al).astype('uint8'));hair=cv2.morphologyEx((l==(1+st[1:,4].argmax())).astype('uint8'),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(W//22|1,W//14|1)))>0
    if n[:2]=='kw':# out to the plait, the seams and under the arms, along each row, and never down on to the hands
        r=W//17;u=lace.astype('uint8');big=(cv2.dilate(u,np.ones((1,2*r+1)))>0)&((cv2.dilate(u,np.ones((r*2,7)),anchor=(3,0))>0)|(cv2.dilate(u,np.ones((1,2*r)),anchor=(0,0))&cv2.dilate(u,np.ones((1,2*r)),anchor=(2*r-1,0))>0)|((n=='kw3c')&(np.arange(W)[None]>W*.66)&(np.arange(H)[:,None]>H*.42)))
        lace=big&al&~sk;lace=cv2.morphologyEx(lace.astype('uint8'),cv2.MORPH_CLOSE,np.ones((5,5)))>0;lace&=al&~sk
    lace&=~hair;out_=f.copy();sig=max(5,W/60)
    w=lace.astype(np.float32);Ls=cv2.GaussianBlur((L*w).astype(np.float32),(0,0),sig)/(cv2.GaussianBlur(w,(0,0),sig)+1e-3);Ls/=np.median(Ls[lace])
    yy,xx=np.mgrid[:H,:W];edge=np.clip(cv2.distanceTransform(lace.astype('uint8'),cv2.DIST_L2,5)/(W/26),0,1);t=.74+.26*edge
    if weave:t=t*(1+weave*np.sin((xx+yy)*1.5))
    line=L<88
    A=cv2.GaussianBlur(lace.astype(np.float32),(0,0),.7)[...,None]
    new=np.clip(np.array(top)[None,None]*(np.clip(Ls,.75,1.15)*t)[...,None],0,255);new[line]*=.45;out_=out_*(1-A)+new*A
    B=cv2.GaussianBlur((sk&~lace).astype(np.float32),(0,0),.7)[...,None];r=(L/(np.median(L[sk]) if sk.any() else 1))[...,None];new=np.clip(np.array(skirt)*np.clip(r,.3,1.5),0,255);out_=out_*(1-B)+new*B
    save(n+out,np.dstack([np.clip(out_,0,255),a[...,3]]).astype('uint8'),80)
for p in 'sbcl':
    dyed('kw3'+p,'_c',(92,128,168),(190,84,48),.05);dyed('kw3'+p,'_v',(214,98,76),(44,76,92),.03);dyed('kw3'+p,'_b',(128,152,110),(124,66,92),.03)
dyed('face_w','_v',(214,98,76),(214,98,76),.03);dyed('face_w','_b',(128,152,110),(240,230,212),.03)
# the jersey and the blazer laid flat
a=key('originals/rachel-coral-and-sage.png')
for i,o in enumerate(('_v','_b')):
    q=a[:,i*887:(i+1)*887];ys,xs=np.where(q[...,3]>90);q=q[ys.min():ys.max()+1,xs.min():xs.max()+1];save('card'+o,np.array(Image.fromarray(q).resize((500,round(q.shape[0]*500/q.shape[1])),Image.LANCZOS)))
a=key('originals/rachel-denim-close-ups.png');q=a[:int(a.shape[0]*.5),:a.shape[1]//2];ys,xs=np.where(q[...,3]>90);q=q[ys.min():ys.max()+1,xs.min():xs.max()+1]
save('card_c',np.array(Image.fromarray(q).resize((Image.open('art/card.webp').width,round(q.shape[0]*Image.open('art/card.webp').width/q.shape[1])),Image.LANCZOS)))
# the bagel and the doughnut, in place of my own drawings
a=key('originals/bagel-doughnut.png');c,l,st,_=cv2.connectedComponentsWithStats((a[...,3]>90).astype('uint8'))
for n,i in zip(('bagel','dnut'),sorted([i for i in range(1,c) if st[i,4]>20000],key=lambda i:st[i,0])):
    x,y,w,h=st[i,:4];q=Image.fromarray(a[y:y+h,x:x+w]);save(n,np.array(q.resize((240,round(h*240/w)),Image.LANCZOS)))
# the shoes she puts on: trainers and plum heels, seen from above
for k in 'L0','R0','L1','R1':
    a=np.array(Image.open(f'art/fl{k}.webp').convert('RGBA'));f=a[...,:3].astype(float);L=f@[.3,.59,.11];hs=cv2.cvtColor(a[...,:3],cv2.COLOR_RGB2HSV)
    al=a[...,3]>60;q=cv2.morphologyEx((al&(hs[...,1]<138)&(L>105)).astype('uint8'),cv2.MORPH_OPEN,np.ones((9,9)));c,l,st,ce=cv2.connectedComponentsWithStats(q);b=max(range(1,c),key=lambda i:st[i,4]);q=cv2.morphologyEx((l==b).astype('uint8'),cv2.MORPH_CLOSE,np.ones((25,25)))
    w=al&(q==0)
    if k[1]=='0':# the whole opening: the round shape about the insole and the shadow at its top
        z=(al&((q>0)|((hs[...,1]<165)&(hs[...,0]>10)&(cv2.dilate(q,np.ones((31,31)))>0)))).astype('uint8');z=cv2.morphologyEx(z,cv2.MORPH_OPEN,np.ones((7,7)))
        w=al&(cv2.fillConvexPoly(np.zeros_like(z),cv2.convexHull(np.argwhere(z)[:,::-1].astype(np.int32)),1)==0)
    w=cv2.medianBlur(w.astype('uint8'),9);w=cv2.GaussianBlur(w.astype(np.float32),(0,0),1)[...,None]
    for o,c,g in(('_c',(232,228,218),.35),('_b',(118,70,84),1)):
        n=np.clip(np.array(c)*(np.clip(L/np.median(L[w[...,0]>.9]),.15,1.6)**g)[...,None],0,255);save('fl'+k+o,np.dstack([f*(1-w)+n*w,a[...,3]]).astype('uint8'),74)
# her face in the denim jacket: the painted close-up, at the size and place of the other
a=key('originals/rachel-denim-close-ups.png');H,W=a.shape[:2];q=a[int(H*.55):int(H*.985),:int(W*.47)].copy();q[...,3][q[...,3]<60]=0
ys,xs=np.where(q[...,3]>90);q=q[ys.min():ys.max()+1,xs.min():xs.max()+1]
old=np.array(Image.open('art/face_w.webp').convert('RGBA'));oy,ox=np.where(old[...,3]>90);h=oy.max()-oy.min()+1
s=h/q.shape[0];g=np.array(Image.fromarray(q).resize((round(q.shape[1]*s),h),Image.LANCZOS));c=np.zeros_like(old);x=max(0,round((ox.min()+ox.max())/2-g.shape[1]/2));w=min(g.shape[1],old.shape[1]-x)
c[oy.min():oy.min()+h,x:x+w]=g[:,:w];save('face_w_c',c)
json.dump(m,open('art/meta.json','w'),separators=(',',':'));print(tot,'bytes')
