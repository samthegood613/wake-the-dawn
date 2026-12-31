"""Shabbat day: the kitchen counter close up with the urn, the cups and the shelf, and the Havdalah drawer with what lies in it.
ChatGPT painted four sheets on white paper (originals/tea-things.png, havdalah-things.png, shabbat-table-props.png, kitchen-counter-close.png)
and the hands at the flame (havdalah-hands.png). Each thing is cut out by flooding the white paper from the edge of its box, so the white inside a
cup or a jug stays: the ink outline is the boundary. The four cups share one box, so one can stand exactly where another stood.
python3 tools/prep_shday.py            (writes art/sh_*.webp, art/tea_*.webp, art/hv_*.webp and their sizes in art/meta.json)"""
import json, numpy as np, cv2
from PIL import Image
M=json.load(open('art/meta.json'))
def sheet(n):return np.array(Image.open(f'originals/{n}.png').convert('RGB'))
def mask(a,T=236,T2=196,S=24):
    """what isn't paper: the light pixels joined to the edge of the box are paper, and so is the pale grey shadow painted under each thing"""
    mn=a.min(2).astype(int);mx=a.max(2).astype(int)
    light=((mn>T)|((mn>T2)&(mx-mn<S))).astype('uint8');light=np.pad(light,1,constant_values=1)
    n,l=cv2.connectedComponents(light,connectivity=4);bg=(l==l[0,0])[1:-1,1:-1]
    return ~bg
def cut(a,box,T=236,keep=150,er=1,whole=0):
    x0,y0,x1,y1=box;c=a[y0:y1,x0:x1];m=mask(c,T).astype('uint8')
    if whole:   # a cup of clear water has a rim too faint to hold the flood back: what the closed outline encloses is cup
        q=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(whole,whole)));cs,_=cv2.findContours(q,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);f=cv2.drawContours(np.zeros_like(m),[max(cs,key=cv2.contourArea)],-1,1,-1);m=m|(f&cv2.erode(q|f,np.ones((3,3),'uint8')))
    n,l,s,_=cv2.connectedComponentsWithStats(m,connectivity=8)
    for i in range(1,n):
        if s[i,4]<keep:m[l==i]=0
    if er:m=cv2.erode(m,np.ones((3,3),'uint8'),iterations=er)
    al=cv2.GaussianBlur(m.astype('float32')*255,(0,0),.8)
    return np.dstack([c,np.clip(al,0,255).astype('uint8')])
def trim(g):
    ys,xs=np.where(g[...,3]>8);return g[ys.min():ys.max()+1,xs.min():xs.max()+1]
def save(n,g,L=300,q=88):
    im=Image.fromarray(g);k=L/max(im.size)
    if k<1:im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS)
    im.save(f'art/{n}.webp',quality=q,alpha_quality=90,method=6);M[n]=list(im.size);print(n,im.size)

# ---- the urn, the wine bottle and the empty cup on its saucer
P=sheet('shabbat-table-props')
save('sh_urn',trim(cut(P,(850,365,1170,850))),L=420)
save('hv_wine',trim(cut(P,(85,390,230,850))))
# ---- the Havdalah things
H=sheet('havdalah-things')
for n,b in(('hv_candle0',(95,70,235,525)),('hv_candle1',(335,25,465,530)),('hv_match',(870,80,1115,275)),('hv_clove',(590,340,750,565)),
           ('hv_cinn',(840,345,1120,535)),('hv_box',(100,565,235,855)),('hv_mint',(330,610,590,835))):
    save(n,trim(cut(H,b)))
# the two cups share a box, lined up on the saucer, so the wine appears in the same cup
f=cut(H,(550,50,810,305));e=cut(P,(940,85,1165,295))
def base(g):ys,xs=np.where(g[...,3]>128);return xs.min(),xs.max(),ys.max()
fx0,fx1,fy=base(f);ex0,ex1,ey=base(e);k=(fx1-fx0)/(ex1-ex0)
e=np.array(Image.fromarray(e).resize((round(e.shape[1]*k),round(e.shape[0]*k)),Image.LANCZOS));ex0,ex1,ey=base(e)
c=np.zeros_like(f);dx,dy=fx0-ex0,fy-ey
ys,xs=np.where(e[...,3]>0);ok=(ys+dy>=0)&(ys+dy<f.shape[0])&(xs+dx>=0)&(xs+dx<f.shape[1]);c[ys[ok]+dy,xs[ok]+dx]=e[ys[ok],xs[ok]]
yy,xx=np.where((f[...,3]>8)|(c[...,3]>8));bx=(xx.min(),yy.min(),xx.max()+1,yy.max()+1)
save('hv_cup1',f[bx[1]:bx[3],bx[0]:bx[2]]);save('hv_cup0',c[bx[1]:bx[3],bx[0]:bx[2]])
# the drawer, pulled out and seen from above: the lining is stretched so that two rows of things can lie in it
d=trim(cut(H,(640,595,1145,865)));Dh,Dw=d.shape[:2];B0,C0,C1=8,52,134   # the back wall, and where the lining begins and ends
rs=lambda g,w,h:np.array(Image.fromarray(g).resize((w,h),Image.LANCZOS))
d=np.vstack([d[:B0],rs(d[B0:C0],Dw,26),rs(d[C0:C1],Dw,C1-C0+68),d[C1:]])
Image.fromarray(d).save('art/hv_drawer.webp',quality=86,alpha_quality=90,method=6);M['hv_drawer']=[d.shape[1],d.shape[0]];print('hv_drawer',d.shape)
# its front alone, for the drawer when it is shut
f=trim(cut(H,(640,595,1145,865)))[C1+2:];save('hv_front',trim(f),L=520)

# ---- the tea things
T=sheet('tea-things')
for n,b in(('tea_tin',(55,335,330,610)),('tea_jar',(395,335,560,605)),('tea_sugar',(640,370,860,600)),('tea_jug',(925,385,1150,600)),('tea_spoon',(655,705,1005,790))):
    save(n,trim(cut(T,b)))
# the four cups in one box: the left side of each and the foot of each are in the same place
C=[]
for b in((60,60,320,310),(345,5,610,310),(630,60,900,310),(915,60,1175,310)):
    g=cut(T,b,whole=13);m=g[...,3]>128;xs=np.where(m.any(0))[0];l=xs[0];by=np.where(m[:,l+60:l+120].any(1))[0][-1]
    c=np.zeros((300,250,4),'uint8');ys,xx=np.where(g[...,3]>0);Y=ys-by+262;X=xx-l+4;ok=(Y>=0)&(Y<300)&(X>=0)&(X<250);c[Y[ok],X[ok]]=g[ys[ok],xx[ok]];C.append(c)
# the steam is white on white paper: it is kept as white, as dark as the paint was grey
st=T[5:98,345:610].astype(int);g=255-st.min(2);sa=np.clip((g-8)*7,0,200).astype('uint8');sa=cv2.GaussianBlur(sa,(0,0),.7)
m1=C[1][...,3]>128;xs=np.where(m1.any(0))[0]
g1=cut(T,(345,5,610,310),whole=13);mm=g1[...,3]>128;l=np.where(mm.any(0))[0][0];by=np.where(mm[:,l+60:l+120].any(1))[0][-1]
for y in range(93):
    for x in range(265):
        Y,X=y-by+262,x-l+4
        if 0<=Y<300 and 0<=X<250 and C[1][Y,X,3]<sa[y,x]:C[1][Y,X]=(255,255,255,sa[y,x])
# tea with the bag taken out: the black coffee, in the colour of the tea
lum=lambda g:g[...,:3].astype(int).sum(2)/3
t2=C[2];tm=(t2[...,3]>200)&(t2[...,0]>110)&(t2[...,0]-t2[...,2]>60)&(lum(t2)<150);tea=t2[tm][:,:3].mean(0)
c4=C[3].copy();L=lum(c4);r,g_,b_=[c4[...,i].astype(int) for i in range(3)]
liq=(c4[...,3]>200)&(L<125)&(b_-r<12);liq[150:]=False;liq=cv2.morphologyEx(liq.astype('uint8'),cv2.MORPH_OPEN,np.ones((3,3),'uint8')).astype(bool)
k=np.clip(.8+L/260,0,1.12)[...,None];c4[...,:3]=np.where(liq[...,None],np.clip(tea*k,0,255),c4[...,:3]).astype('uint8')
# a tea bag in a dry cup: the bag, its string and its tag from the cup of tea, on the empty cup
c5=C[0].copy();poly=lambda p:cv2.fillPoly(np.zeros((300,250),'uint8'),[np.array(p,'int32')],1).astype(bool)
g2=cut(T,(630,60,900,310));mm=g2[...,3]>128;l2=np.where(mm.any(0))[0][0];b2=np.where(mm[:,l2+60:l2+120].any(1))[0][-1]
P2=lambda pts:[(x-630-l2+4,y-60-b2+262) for x,y in pts]
bag=poly(P2([(731,149),(746,128),(757,119),(779,124),(797,140),(781,146)]))
strg=poly(P2([(770,125),(784,100),(797,102),(796,148),(799,215),(806,256),(798,258),(790,215),(788,150),(790,112),(778,128)]))&(lum(t2)<214)
tag=poly(P2([(788,254),(812,245),(852,272),(824,296),(792,272)]))
for mk in(bag,strg,tag):c5[mk&(t2[...,3]>100)]=t2[mk&(t2[...,3]>100)]
ys,xs=np.where(np.any([c[...,3]>8 for c in C],0));bx=(xs.min(),ys.min(),xs.max()+1,ys.max()+1);print('cups',bx,'foot at',262-bx[1])
for i,c in enumerate(C+[c4,c5]):save(f'tea_cup{i}',c[bx[1]:bx[3],bx[0]:bx[2]])

# ---- the saucer: as painted, with the spoon and the used bag; without the bag; and empty
sb=(185,635,585,850);s3=cut(T,sb,keep=60);Hh,Ww=s3.shape[:2];r,g_,b_=[s3[...,i].astype(int) for i in range(3)]
blue=(b_-r>22)&(s3[...,3]>200);pts=np.argwhere(blue)[:,::-1].astype('float32');(cx,cy),(ea,eb),ang=cv2.fitEllipse(pts);ea,eb=max(ea,eb),min(ea,eb);print('saucer',cx,cy,ea,eb,ang)
yy,xx=np.mgrid[:Hh,:Ww];rad=np.hypot((xx-cx)/(ea/2),(yy-cy)/(eb/2))
P3=lambda pts:poly_s([(x-sb[0],y-sb[1]) for x,y in pts]);poly_s=lambda p:cv2.fillPoly(np.zeros((Hh,Ww),'uint8'),[np.array(p,'int32')],1).astype(bool)
hy=lambda x:756+(x-342)*.293      # the middle of the spoon's handle
mbag=P3([(352,742),(405,660),(436,643),(470,638),(505,648),(524,690),(532,745),(530,hy(530)-13),(440,hy(440)-11),(400,hy(400)-9)])
msp=P3([(238,745),(250,718),(290,706),(335,716),(352,738),(545,hy(545)-14),(556,hy(556)+16),(350,hy(350)+26),(300,784),(255,772)])
rw=np.where(s3[int(cy)-12,:,3]>128)[0];mx_=(rw[0]+rw[-1])/2;print('middle',cx,mx_)
def empty(g,m):
    """the plate under whatever is in m: its inside is the wash of the plate round about, and its rim is the other side's rim, turned over"""
    m=cv2.dilate(m.astype('uint8'),np.ones((7,7),'uint8')).astype(bool);ok=((g[...,3]>250)&~m&(rad<.8)&(g[...,:3].min(2)>185)).astype('float32')
    num=cv2.GaussianBlur(g[...,:3].astype('float32')*ok[...,None],(0,0),30);den=cv2.GaussianBlur(ok,(0,0),30)[...,None]+1e-6
    o=g.copy();o[m,:3]=np.clip(num/den,0,255)[m];o[m,3]=255
    mx=np.clip(np.round(2*mx_-xx).astype(int),0,Ww-1);mir=g[yy,mx];rim=m&(rad>.8);o[rim]=mir[rim]
    f=cv2.GaussianBlur(m.astype('float32'),(0,0),2.5)[...,None];o[...,:3]=(o[...,:3]*f+g[...,:3]*(1-f)).astype('uint8');o[~m]=g[~m];return o
s2=empty(s3,mbag);s1=empty(s2,msp)
ys,xs=np.where(s3[...,3]>8);bx=(xs.min(),ys.min(),xs.max()+1,ys.max()+1)
for n,g in(('tea_saucer0',s1),('tea_saucer1',s2),('tea_saucer2',s3)):save(n,g[bx[1]:bx[3],bx[0]:bx[2]])
# the used bag by itself, for the moment it is lifted out of the cup
q=s3[...,:3].copy();q[~mbag]=255;bm=mask(q,236,150,22).astype('uint8');bm=cv2.morphologyEx(bm,cv2.MORPH_OPEN,np.ones((2,2),'uint8'))
n_,l_,s_,_c=cv2.connectedComponentsWithStats(bm,connectivity=8)
for i in range(1,n_):
    if s_[i,4]<400:bm[l_==i]=0
bg=s3.copy();bg[...,3]=cv2.GaussianBlur(bm.astype('float32')*255,(0,0),.7).astype('uint8');save('tea_bag',trim(bg),L=200)

# ---- the kitchen counter, close up: the wall and the shelf, one row of tiles, and the worktop
K=sheet('kitchen-counter-close');k=np.vstack([K[60:432],K[845:1264]])
Image.fromarray(k).save('art/sh_counter.webp',quality=82,method=6);M['sh_counter']=[k.shape[1],k.shape[0]];print('sh_counter',k.shape)
# ---- the sideboard for Havdalah: the wall, its wooden top, and its front, which is the same wood in shadow
w=cv2.resize(K[860:1130],(848,430),interpolation=cv2.INTER_LANCZOS4)[::-1];w=(w*np.array([.70,.60,.50])).astype('uint8')
b=np.vstack([K[0:205],K[935:1208],w]);Image.fromarray(b).save('art/hv_board.webp',quality=82,method=6);M['hv_board']=[b.shape[1],b.shape[0]];print('hv_board',b.shape)
# ---- my hands at the flame, whole. The spice box ChatGPT painted is painted out, row by row from the table to the right of it,
# because the game stands whichever spice I chose there
h=np.array(Image.open('originals/havdalah-hands.png').convert('RGB'));Hh,Ww=h.shape[:2]
pm=cv2.fillPoly(np.zeros((Hh,Ww),'uint8'),[np.array([(659,662),(668,632),(700,618),(701,600),(717,592),(734,601),(735,622),(768,643),(792,652),(790,750),(800,768),(796,786),(776,786),(752,828),(722,826),(719,796),(706,790),(701,753),(682,707),(662,673)],'int32')],1)
ys,xs=np.where(pm>0);t=(802-xs)%88;src=802+np.where(t<44,t,88-t);f=h.copy();f[ys,xs]=h[ys,src]
a=cv2.GaussianBlur(pm.astype('float32'),(0,0),1.2)[...,None];h=(f*a+h*(1-a)).astype('uint8')
Image.fromarray(h).save('art/hv_hands.webp',quality=84,method=6);M['hv_hands']=[Ww,Hh]
json.dump(M,open('art/meta.json','w'),separators=(',',':'))
