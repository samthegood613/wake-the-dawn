"""The shul at four levels, and the people and places of Shabbat. ChatGPT painted them all (originals/, names below).
The four shuls are kept whole: weekday (12 men in tallit and tefillin), Shabbat, Yom Tov, Rosh Hashanah and Yom Kippur. Everybody in them faces the ark.
The figures stand on green. Green becomes clear, the green the brush mixed into an edge is taken back out, and the darker green of a shadow on the ground goes too.
Rachel's candle poses were painted in plum only, so the teal and the coral dress are coloured from it, as her three standing paintings are.
The hall was painted wide. Its ceiling is carried on upwards from the same hall's other painting (wedding-hall.png), so that it fills a phone from
side to side, and the two running children are painted out of it, because the Rabbi, my friends and I stand where they ran.
python3 tools/prep_shul_levels.py"""
import json,os,colorsys,numpy as np,cv2
from PIL import Image
M=json.load(open('art/meta.json'));tot=0
def save(n,im,q=86):
    global tot
    im.save(f'art/{n}.webp',quality=q,alpha_quality=92,method=6);M[n]=list(im.size);z=os.path.getsize(f'art/{n}.webp');tot+=z;print(n,im.size,z//1024,'KB')
def rgb(n):return Image.open(f'originals/{n}.png').convert('RGB')
def key(a):
    f=a.astype(float);r,g,b=f[...,0],f[...,1],f[...,2];d=g-np.maximum(r,b)
    al=1-np.clip((d-46)/(215-46),0,1)
    al[(d>70)&(r<75)&(b<75)&(g>120)]*=.0    # a shadow on the ground, or plain green
    solid=(d<40).astype('uint8');n,l,s,_=cv2.connectedComponentsWithStats(solid,connectivity=8)
    for i in range(1,n):
        if s[i,4]<60:solid[l==i]=0
    near=cv2.dilate(solid,np.ones((3,3),'uint8'))>0
    al=np.where(solid>0,1,np.where(near,al,0))
    edge=cv2.dilate((al<.98).astype('uint8'),np.ones((7,7),'uint8'))>0
    k=np.maximum(al,.06);g2=np.clip((g-(1-al)*255)/k,0,255);g2=np.where(edge,np.minimum(g2,np.maximum(r,b)*.97+2),g2)
    r2=np.clip(r/k,0,255);b2=np.clip(b/k,0,255)
    return np.dstack([np.where(al>0,r2,0),np.where(al>0,g2,0),np.where(al>0,b2,0),al*255]).astype('uint8')
def trim(g):
    ys,xs=np.where(g[...,3]>30);return g[ys.min():ys.max()+1,xs.min():xs.max()+1]
def one(a,box,big=1):
    """what stands in this box: only the largest thing, without its neighbour's edge"""
    x0,y0,x1,y1=box;g=key(a[y0:y1,x0:x1]);n,l,s,_=cv2.connectedComponentsWithStats((g[...,3]>60).astype('uint8'),connectivity=8);m=1+int(np.argmax(s[1:,4]));g[cv2.dilate((l==m).astype('uint8'),np.ones((3,3)))==0,3]=0;return trim(g)
def tall(g,h):
    im=Image.fromarray(g);p=im.convert('RGBa').resize((round(im.width*h/im.height),h),Image.LANCZOS);return p.convert('RGBA')
def dyed(g,to,hue=(.84,1.0),sat=.12):
    """plum cloth in another colour, with its own light and shade"""
    f=g.astype('uint8').copy();h=cv2.cvtColor(f[...,:3],cv2.COLOR_RGB2HSV).astype(float);H=h[...,0]/180;r,gg,b=[f[...,i].astype(float) for i in range(3)]
    m=((b>gg-3)&(r>gg+2)&(r<225)).astype('uint8');n,l,s,_=cv2.connectedComponentsWithStats(m,connectivity=8)
    for i in range(1,n):
        if s[i,4]<400:m[l==i]=0
    m=cv2.GaussianBlur(cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9),'uint8')).astype(float),(0,0),.8);m*=(f[...,3]>0)
    L=(r*.3+gg*.59+b*.11);avg=L[m>.9].mean();L=np.clip(L/avg,0,1.9)[...,None]
    out=f[...,:3]*(1-m[...,None])+np.clip(np.array(to)*L,0,255)*m[...,None];return np.dstack([out,f[...,3]]).astype('uint8')

# ---- the shul
def place(im):
    """on Yom Tov and the High Holidays the two places where Rachel and Daniel sit are taken. The pew is empty there on Shabbat, so it's painted in from that one"""
    a=np.array(im).astype(float);b=np.array(rgb('shul-shabbat')).astype(float);m=np.zeros(a.shape[:2],'float32');m[1231:1273,30:127]=1;m[1231:1273,928:1024]=1
    b[1225:1280]=cv2.resize(b[1225:1264],(1024,55))
    m=cv2.GaussianBlur(m,(0,0),1.2)[...,None];return Image.fromarray((a*(1-m)+b*m).astype('uint8'))
for n,o in(('shul_wd','weekday'),('shul_sh','shabbat'),('shul_yt','yom-tov'),('shul_hh','high-holidays')):save(n,(place if n in('shul_yt','shul_hh') else lambda i:i)(rgb('shul-'+o)),q=74)

# the floorboards carried on below each painting. They all run towards the ark, so each new row is the last one, spread from there
def floor(n,a):
    a=np.array(a).astype(float);row=cv2.GaussianBlur(a[1529:1535].mean(0)[None],(3,1),0)[0];x=np.arange(1024);o=np.zeros((170,1024,3));g=cv2.GaussianBlur(np.random.default_rng(1).normal(0,1,(170,1024)).astype('float32'),(0,0),sigmaX=5,sigmaY=3)
    for y in range(170):
        sx=(512+(x-512)*(1533-640)/(1533+y-640))
        for c in range(3):o[y,:,c]=np.interp(sx,x,row[:,c])
    save('fl_'+n,Image.fromarray((o+g[...,None]*25).clip(0,255).astype('uint8')),q=70)
for n in('shul_wd','shul_sh','shul_yt','shul_hh','shul3'):floor(n,Image.open(f'art/{n}.webp').convert('RGB'))

# ---- Adon Olam
a=np.array(rgb('adon-olam-children'))
for i,(x0,x1) in enumerate(((220,520),(610,890),(970,1230),(1330,1590),(1680,1950))):
    g=one(a,(x0,0,x1,724));save(f'adon{i}',tall(g,round(g.shape[0]*.44)))

# ---- Shabbat clothes: pl, te, co and bl are plum, teal, coral and blue (a name that ends in _p or _g would be left out by build.sh)
a=np.array(rgb('daniel-shabbat-clothes'));H=620
for n,x0,x1 in(('m_shab',120,440),('m_shab_back',510,830),('m_shab_bl',930,1250),('m_shab_bl_back',1320,1640)):save(n,tall(one(a,(x0,0,x1,887)),H))
save('m_shab_tal',tall(one(np.array(rgb('daniel-walking-in-tallit')),(200,0,760,887)),H))
a=np.array(rgb('rachel-shabbat-clothes'))
for n,x0,x1 in(('w_shab_pl',270,500),('w_shab_te',650,880),('w_shab_co',1040,1260)):save(n,tall(one(a,(x0,0,x1,506)),H));save(n+'_back',tall(one(a,(x0,506,x1,1024)),H))
# ---- Rachel at the candles: her hair uncovered before the wedding, and a scarf after it
for t,o in(('','rachel-first-shabbat-candles'),('s','rachel-shabbat-candle-poses')):
    g=one(np.array(rgb(o)),(270,0,620,1024))
    for c,to in(('pl',None),('te',(36,110,100)),('co',(206,106,66))):save(f'w_eyes{t}_{c}',tall(g if to is None else dyed(g,to),H))
# after the wedding she wears her scarf, as in her other paintings, and the blue of the scarf and the dress becomes the colour she chose
for n,o in(('','stand'),('_back','back')):
    g=np.array(Image.open(f'art/w_{o}_scarf.webp').convert('RGBA'));h=cv2.cvtColor(g[...,:3],cv2.COLOR_RGB2HSV);m=((h[...,0]>92)&(h[...,0]<125)&(h[...,1]>60)).astype('uint8');m=cv2.GaussianBlur(cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,3),'uint8')).astype(float),(0,0),.7)
    f=g[...,:3].astype(float);L=f.mean(2);L=np.clip(L/L[m>.9].mean(),0,1.9)[...,None]
    for c,to in(('pl',(118,62,82)),('te',(36,110,100)),('co',(206,106,66))):save(f'w_shabs_{c}{n}',Image.fromarray(np.dstack([f*(1-m[...,None])+np.clip(np.array(to)*L,0,255)*m[...,None],g[...,3]]).astype('uint8')))
# ---- Ari and Leah
a=np.array(rgb('ari-and-leah-shabbat-poses'))
save('ari_sh',tall(one(a,(190,0,400,505)),H));save('leah_sh',tall(one(a,(190,508,400,1024)),H))
# ---- Pretzel: sitting, and leaning on somebody. The trouser leg he was painted against is left out, because the leg is mine
a=np.array(rgb('pretzel-park-poses'));save('dog0',tall(one(a,(40,40,660,940)),420))
g=key(a[40:940,660:1500]);m=np.zeros(g.shape[:2],'uint8')
P=[(0,95),(600,95),(634,121),(660,126),(673,150),(675,185),(668,215),(645,245),(620,262),(604,300),(592,350),(586,378),(588,400),(584,440),(578,470),(572,500),(570,540),(562,590),(550,640),(530,700),(496,760),(470,800),(477,835),(470,870),(460,900),(0,900)]
cv2.fillPoly(m,[np.array(P)],255);m=cv2.GaussianBlur(m,(0,0),.8);g[...,3]=(g[...,3]*(m/255.)).astype('uint8');save('dog1',tall(trim(g),round(420*(trim(g).shape[0]/840))))

# ---- the places
save('park',rgb('shabbat-pond-park').resize((1320,880),Image.LANCZOS),q=80)
# Rachel's third meal at home with Noa, laid for two at dusk, and the small meal after Shabbat, laid for one
save('meal3',rgb('rachel-third-meal').resize((1320,880),Image.LANCZOS),q=80);save('melaveh',rgb('melaveh-malkah').resize((1320,880),Image.LANCZOS),q=80)
d=rgb('daniel-lights-shabbat-candles');save('dlight',d.crop((420,0,1536,1024)),q=80)
# the blue shirt, to lie over the white one
c=np.array(d)[350:600,840:1080];f=c.astype(float);m=np.zeros(c.shape[:2],'uint8')
cv2.fillPoly(m,[np.array([(180,18),(196,26),(212,48),(222,80),(224,130),(218,206),(172,206),(168,200),(140,196),(136,150),(132,128),(128,172),(98,176),(92,150),(96,138),(138,98),(140,60)])],1)
m=(m>0)&(f.min(2)>95)&(f[...,0]-f[...,2]<85);m=cv2.GaussianBlur(m.astype('float32'),(0,0),.9);q=np.clip(f*np.array([.74,.87,1.12]),0,255)
save('dlight_bl',Image.fromarray(np.dstack([q,m*255]).astype('uint8')))
save('study',rgb('study-with-friends-empty-chair').resize((900,1350),Image.LANCZOS),q=80)

# ---- the hall, by day and at dusk
w=rgb('wedding-hall');k=515/290.;w=w.resize((round(1024*k),round(1536*k)),Image.LANCZOS)
E=470
def hall(im,dark):
    W,Hh=im.size;up=w.crop(((w.width-W)//2,0,(w.width-W)//2+W,E+40));up=Image.eval(up,lambda v:round(v*dark))
    c=np.zeros((E+Hh,W,3),float);c[E:]=np.array(im);u=np.array(up).astype(float);t=np.ones(E+40);t[E-4:E+14]=np.linspace(1,0,18);t[E+14:]=0
    c[:E+40]=u*t[:,None,None]+c[:E+40]*(1-t[:,None,None]);return Image.fromarray(c.astype('uint8')).resize((1300,round((E+Hh)*1300/W)),Image.LANCZOS)
k0=np.array(rgb('shabbat-kiddush-hall')).astype(float)
m=np.zeros(k0.shape[:2],'float32')
cv2.fillPoly(m,[np.array([(694,490),(756,494),(763,560),(763,885),(586,885),(584,690),(586,640),(640,640),(640,590),(650,566),(692,552)])],1)
cv2.fillPoly(m,[np.array([(822,545),(850,528),(905,526),(922,548),(926,606),(950,620),(950,885),(788,885),(788,690),(815,640)])],1)
rg=np.random.default_rng(3);x=np.arange(k0.shape[1]);fill=k0.copy()
for y in range(486,892):   # the boards as they are on the left, between the two children, and on the right
    M1=np.median(k0[y,766:786],0);L=np.median(k0[y,566:582],0) if y>600 else M1;R=np.median(k0[y,948:962],0) if y>625 else M1
    for ch in range(3):fill[y,:,ch]=np.interp(x,[575,776,955],[L[ch],M1[ch],R[ch]])
fill+=cv2.GaussianBlur(rg.normal(0,1,k0.shape[:2]).astype('float32'),(0,0),sigmaX=7,sigmaY=.7)[...,None]*16
yy=np.arange(1024)[:,None,None];e=np.where(yy<580,m[...,None],np.where(yy<800,cv2.GaussianBlur(m,(0,0),3)[...,None],cv2.GaussianBlur(m,(0,0),12)[...,None]));k0=k0*(1-e)+fill*e
save('kiddush',hall(Image.fromarray(k0.clip(0,255).astype('uint8')),1),q=78)
save('third',hall(rgb('shabbat-third-meal-hall'),.8),q=76)
json.dump(M,open('art/meta.json','w'),separators=(',',':'));print(tot//1024,'KB')
