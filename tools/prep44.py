"""Maps of what each person in the shul pews is wearing, so that the game can dress every one of them differently (src/items/crowd.js): art/cm_*.webp.
Red is the top, or a tallit's stripes. Green is what's on the head. Blue is hair. Red and blue together is a skirt.   python3 tools/prep44.py [out folder]"""
import sys,json,os,numpy as np,cv2
from PIL import Image
OUT=sys.argv[1] if len(sys.argv)>1 else 'art'
rd=lambda n:np.array(Image.open(f'art/{n}.webp').convert('RGBA')).astype(int)
meta=json.load(open('art/meta.json'));tot=0
def tidy(m,close=5,small=.02,open_=0):
    m=m.astype('uint8')
    if open_:m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((open_,open_),'uint8'))
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((close,close),'uint8'));c,l,s,_=cv2.connectedComponentsWithStats(m)
    if c<2:return m>0
    big=s[1:,4].max();return np.isin(l,[i for i in range(1,c) if s[i,4]>big*small])
def fill(m):
    m=m.astype('uint8');H=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0];o=np.zeros_like(m);cv2.drawContours(o,H,-1,1,-1);return o>0
# for each picture: how far down the head covering can go, where the neck ends, and where the top ends, as parts of the height
Y={'km0l':(.10,.150,.60),'km1l':(.09,.138,.80),'km2l':(.10,.155,.60),'km3l':(.09,.132,.80),'km0s':(.36,.475,1),'km1s':(.36,.44,1),'km2s':(.34,.47,1),'km3s':(.36,.435,1),
   'kw0l':(.27,.19,.51),'kw1l':(.27,.19,.51),'kw2l':(.14,.18,.53),'kw3l':(.14,.18,.52),'kw0s':(.60,.40,1),'kw1s':(.60,.40,1),'kw2s':(.42,.40,1),'kw3s':(.42,.40,1)}
for n,(yh,yn,yt) in Y.items():
    man=n[1]=='m';src=n+'_x' if man else n;a=rd(src);H,W=a.shape[:2];r,g,b,al=[a[...,i] for i in range(4)];lum=.3*r+.59*g+.11*b;sat=a[...,:3].max(-1)-a[...,:3].min(-1)
    ys=np.arange(H)[:,None]/H*np.ones((1,W));on=al>100;skin=on&(r>150)&(r-b>42)&(r>g+14)&(lum>105);i=int(n[2])
    head=top=hair=skirt=np.zeros((H,W),bool)
    if man:
        head=fill(tidy(on&(ys<yh)&((b>r+6)|((lum<62)&(sat<26)))&(lum<150),7,.3,3))
        hair=on&(ys<yn)&~head&~skin&~cv2.dilate(head.astype('uint8'),np.ones((3,3),'uint8')).astype(bool)
        if i in(0,2):top=tidy(on&(ys>yn-.03)&(ys<yt)&~skin&~hair&(lum>95)&(sat<46),7,.05)
        else:
            cloth=fill(tidy(on&(ys>yn-.02)&(ys<yt)&(lum>150)&(sat<60)&~hair,9,.1));top=cloth&(lum<125)&(b>r-2)&(ys>yn+.02);top=tidy(top,2,.001)
    else:
        if i in(0,1):
            o=rd('kw'+('1' if i==0 else '0')+n[3]);d=abs(a[...,:3]-o[...,:3]).max(-1);blue=(a if i==0 else o);t=(blue[...,2]>blue[...,0]+18);top=tidy(on&t&(d>18)&(ys>yn-.03)&(ys<yt),7,.05);head=fill(tidy(on&(d>9)&(ys<yh)&~top,7,.25))&~top
        elif i==2:
            top=tidy(on&(g>r+3)&(g>b+3)&(ys>yn-.03)&(ys<yt),7,.05);head=fill(tidy(on&(ys<yh)&(r>b+16)&(lum<190)&~top,5,.4,5))
            if n[3]=='l':head&=ys<.128
            else:head&=ys<.36
        else:
            m=np.array(Image.open(f'art/mk_{n}.webp').convert('RGBA'))[...,3]>128;hair=on&(ys<.45 if n[3]=='l' else ys<1)&(r>b+8)&(lum<125)&(r<175)&~skin;hair=tidy(hair&(ys<(.33 if n[3]=='l' else 1)),3,.05);top=tidy(on&(ys>yn-.02)&(ys<yt)&~skin&~m&~hair,5,.05)&~hair;skirt=tidy(m&(ys>yt-.12),3,.1) if n[3]=='l' else skirt
        if i<3:hair=on&(ys<yn)&~head&~skin&(lum<120)
        if n[3]=='l' and i<3:skirt=tidy(on&(ys>yt-.04)&(ys<.905)&~skin&~top&(r>b),5,.3)
    for suf in(['_x',''] if man else['']):
        M=[top,head,hair,skirt]
        if man and suf=='':
            same=abs(rd(n)[...,:3]-a[...,:3]).max(-1)<26;same=cv2.erode(same.astype('uint8'),np.ones((3,3),'uint8')).astype(bool);M=[q&same for q in M]
        soft=lambda q:cv2.GaussianBlur(q.astype('uint8')*255,(0,0),.7)
        T,Hd,Hr,Sk=map(soft,M);o=np.dstack([np.maximum(T,Sk),Hd,np.maximum(Hr,Sk)]);f=f'{OUT}/cm_{n}{suf}.webp'
        Image.fromarray(o).save(f,quality=70,method=6);tot+=os.path.getsize(f);meta[f'cm_{n}{suf}']=[W,H]
if OUT=='art':json.dump(meta,open('art/meta.json','w'),separators=(',',':'))
print(tot,'bytes')
