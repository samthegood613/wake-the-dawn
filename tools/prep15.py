import json,numpy as np,cv2
from PIL import Image
from scipy import ndimage as nd
m=json.load(open('art/meta.json'));sh=[]
for w,hem,py in(('m',226,232),('w',238,244)):
    i=Image.open(f'art/{w}_pwalk2.webp').convert('RGBA');a=np.array(i);H,W=a.shape[:2];al=a[...,3]>60;hv=cv2.cvtColor(a[...,:3],cv2.COLOR_RGB2HSV).astype(int);yy,xx=np.mgrid[:H,:W]
    skin=(hv[...,0]<20)&(hv[...,1]>45)&(hv[...,2]>150)&(yy>=hem-8)&(yy<hem+52);lb,n=nd.label(nd.binary_opening(skin,iterations=1));hand=np.zeros_like(skin)
    for q in range(1,n+1):
        if (lb==q).sum()>90:hand|=lb==q
    hand=nd.binary_dilation(hand,iterations=4)&al
    up=(yy<hem+(4 if w=='m' else 0))|hand;legs=al&~up;lb,n=nd.label(legs);legs=lb==(np.bincount(lb[lb>0]).argmax())
    # the left edge of the front leg, from the rows where there is a gap between the legs
    P=[]
    for y in range(hem+50,H-40):
        r=np.where(legs[y])[0]
        if len(r)<5:continue
        g=np.where(np.diff(r)>6)[0]
        if len(g):P.append((y,r[g[-1]+1]))
    P=np.array(P);k,c=np.polyfit(P[:,0],P[:,1],1);edge=k*yy+c;front=legs&(xx>=edge-2);fy=P[:,0].max()
    front|=legs&(yy>fy)&(xx>k*fy+c-14);back=legs&~front;hx=float(np.where(legs[hem+6])[0].mean());print(w,k,c,hx)
    def lay(mk):b=a.copy();b[~mk]=0;return Image.fromarray(b)
    U,F,B=lay(up&al),lay(front),lay(back);pel=lay(legs&(yy<hem+34)&(yy>=hem))
    Fw=Image.new('RGBA',(W+60,H));
    for j,(t,lift) in enumerate(((0,0),(.36,7),(.68,8))):
        A=40;D=14;Z=(W+40,H+30)
        def z(im,ang,dy=0):
            c=Image.new('RGBA',Z);c.paste(im,(20,D));return c.rotate(ang,Image.BICUBIC,center=(hx+20,py+D),translate=(0,dy))
        bk=np.array(z(B,A*t,-lift));pl=np.array(z(pel,0))
        if j:
            pt=np.argwhere((pl[...,3]>120));q=np.argwhere(bk[...,3]>120);q=q[(q[:,0]<hem+D+(62 if j==2 else 40))];hull=cv2.convexHull(np.concatenate([pt,q])[:,::-1].astype('int32'));mk=np.zeros(bk.shape[:2],'uint8');cv2.fillConvexPoly(mk,hull,255)
            bk=np.where((bk[...,3:]<120)&(pl[...,3:]>=120),pl,bk);miss=(mk>0)&(bk[...,3]<200);ok=(bk[...,3]>=200)&(bk[...,:3].min(-1)>(60 if w=='m' else 130));idx=nd.distance_transform_edt(~ok,return_distances=False,return_indices=True);f=bk[idx[0],idx[1]];f[...,:3]=cv2.GaussianBlur(f[...,:3],(0,0),1.5);bk[miss]=f[miss]
        o=Image.fromarray(bk)
        for im in(z(F,-A*t),z(U,0)):o.alpha_composite(im)
        b=np.where(np.array(o)[...,3].max(1)>100)[0].max();n_=Image.new('RGBA',(W+40,H+10));n_.paste(o.crop((0,b+1-H-10,W+40,b+1)),(0,0));o=n_
        o.save(f'art/{w}_pw{j}.webp',quality=86,method=6);m[f'{w}_pw{j}']=[W+40,H+10];sh.append(o)
json.dump(m,open('art/meta.json','w'))
r=Image.new('RGB',(1500,450),(150,160,170));x=0
for o in sh:r.paste(o,(x,0),o);x+=o.width+5
r.save('q.png')
