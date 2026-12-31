"""Friday's props, painted by ChatGPT on white: the Shabbat candlesticks on their tray (unlit and lit), the box of tissues, the television
and the Shabbat belt, whose key is a link in it. The white is cut away from the edges inwards, and from inside the belt's loop.
sh_beltw is the front half of the belt, for when it is worn. Two patches come from the rooms themselves: the front room's table with nothing
on it (sh_tab, sh_tab_n), so that it can be laid, and the bathroom wall with no roll on the holder (sh_noroll).
Run once from the repository root: python3 tools/prep62.py"""
import json,os,numpy as np,cv2
from PIL import Image
M=json.load(open('art/meta.json'));tot=0
def save(im,n,q=84):
    global tot
    im.save(f'art/{n}.webp',quality=q,alpha_quality=90,method=6);M[n]=[im.width,im.height];tot+=os.path.getsize(f'art/{n}.webp')
def cut(a,inside=0,pale=236):
    h,w=a.shape[:2];white=(a.min(axis=2)>pale).astype(np.uint8);mask=np.zeros((h+2,w+2),np.uint8);seen=white.copy()
    for x,y in ((0,0),(w-1,0),(0,h-1),(w-1,h-1),(w//2,0),(w//2,h-1)):
        if seen[y,x]==1:cv2.floodFill(seen,mask,(x,y),2)
    if inside:
        c,l,s,_=cv2.connectedComponentsWithStats((seen==1).astype(np.uint8))
        for i in range(1,c):
            if s[i,4]>inside:seen[l==i]=2
    al=cv2.GaussianBlur(np.where(seen==2,0,255).astype(np.uint8),(0,0),1.1)
    return np.dstack([a,al])
def things(a,least):
    k=cv2.morphologyEx((a[...,3]>60).astype('uint8'),cv2.MORPH_CLOSE,np.ones((9,9)));c,l,s,_=cv2.connectedComponentsWithStats(k);B=[]
    for i in range(1,c):
        if s[i,4]>least:x,y,w,h=s[i,:4];q=a.copy();q[l!=i,3]=0;B.append((round(y/a.shape[0]),x,Image.fromarray(q[y:y+h,x:x+w])))
    return [b[2] for b in sorted(B,key=lambda b:b[:2])]
def wide(im,w):return im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
c0,c1,_belt,tis,tv=things(cut(np.array(Image.open('originals/friday-props.png').convert('RGB'))),6000)
save(wide(c0,360),'sh_candles0');save(wide(c1,360),'sh_candles1');save(wide(tis,260),'sh_tissues');save(wide(tv,420),'sh_tv')
# the belt: its pale shadow goes too. sh_belt0 is the belt before the key is clipped in, with the key and its ring taken out
B=cut(np.array(Image.open('originals/shabbat-belt.png').convert('RGB')),600,214)
def belt(a,n,half=0):
    b=things(a,6000);assert len(b)==1;b=wide(b[0],520);save(b,n)
    if half:save(b.crop((0,round(b.height*.47),b.width,b.height)),n+'w')
belt(B,'sh_belt',1);B0=B.copy();B0[525:700,462:770,3]=0;k=things(B0,6000);assert len(k)==1
x0=np.where((B[...,3]>60).any(0))[0][0];y0=np.where((B[...,3]>60).any(1))[0][0];f=520/(np.where((B[...,3]>60).any(0))[0][-1]+1-x0)
B0[:y0+2,:,3]=0;B0[:,:x0+2,3]=0  # keep the same place as sh_belt
c=B0[y0:,x0:];c=Image.fromarray(c[:round(M['sh_belt'][1]/f),:round(520/f)]).resize(tuple(M['sh_belt']),Image.LANCZOS);save(c,'sh_belt0')
# the front room's table without the kettle, by day and by night: the wall is carried across each row, and the table top is copied from beside it
def room(n):return np.array(Image.open(f'art/{n}.webp').convert('RGB')).astype(float)
def patch(a,box,n):
    x0,y0,x1,y1=[round(v*1.5) for v in box];save(Image.fromarray(a[y0:y1,x0:x1].clip(0,255).astype('uint8')),n,88)
for n in('','_n'):
    a=room('living'+n)
    for y in range(round(418*1.5),round(486*1.5)):
        Y=y/1.5;e=478-20*(1-min(1,((660-597)/135)**2))**.5
        xl=round((650 if Y<428 else 629 if Y<443 else 640 if Y<461 else 641)*1.5);xr=round(694*1.5)
        if Y<461:
            r=a[y,xr:xr+6].mean(0);l=a[y,xl-6:xl].mean(0) if Y<443 else r;t=np.linspace(0,1,xr-xl)[:,None];a[y,xl:xr]=l*(1-t)+r*t
        else:
            src=a[y,xr+2:xr+26];a[y,xl:xr]=np.resize(np.concatenate([src,src[::-1]]),(xr-xl,3))[::-1]
    reg=a[round(414*1.5):round(490*1.5),round(643*1.5):round(700*1.5)];reg[:]=cv2.GaussianBlur(reg,(0,0),1.1)
    ink=a[round(459*1.5),round(700*1.5)]*.0+np.array([74,52,34])*(1 if not n else .55)
    pts=np.array([[x*1.5,(478-20*(1-((x-597)/135)**2)**.5)*1.5-1] for x in np.arange(638,700,.5)],np.int32)
    b=a.clip(0,255).astype('uint8').copy();cv2.polylines(b,[pts],False,[int(v) for v in ink],2,cv2.LINE_AA);a=b.astype(float)
    patch(a,(620,412,702,492),'sh_tab'+n)
    # the foot of the vase, to stand on the cloth once the cloth is over the table
    v=room('living'+n);x0,y0,x1,y1=[round(k*1.5) for k in(578,448,622,480)];al=np.zeros(v.shape[:2],'uint8')
    cv2.fillPoly(al,[(np.array([[581,448],[581,462],[585,471],[592,477],[600,478.5],[608,477],[615,471],[619,462],[619,448]])*1.5).astype(np.int32)],255)
    al=cv2.GaussianBlur(al,(0,0),.8);save(Image.fromarray(np.dstack([v.astype('uint8'),al])[y0:y1,x0:x1]),'sh_vase'+n,90)
# the bathroom wall with nothing on the holder: each column is carried down from above the roll to below it
a=room('bath')
for x in range(round(410*1.5),round(447*1.5)):
    X=x/1.5;yt=round((477 if X<421 else 484)*1.5);yb=round(523*1.5);t=np.linspace(0,1,yb-yt)[:,None]
    top=a[yt-5:yt,x].mean(0) if X<421 else a[yb:yb+5,x].mean(0);a[yt:yb,x]=top*(1-t)+a[yb:yb+5,x].mean(0)*t
reg=a[round(476*1.5):round(525*1.5),round(409*1.5):round(447*1.5)];reg[:]=cv2.GaussianBlur(reg,(0,0),1.2)
patch(a,(408,474,448,526),'sh_noroll')
json.dump(M,open('art/meta.json','w'),separators=(',',':'));print(tot,'bytes',{k:M[k] for k in M if k.startswith('sh_')})
