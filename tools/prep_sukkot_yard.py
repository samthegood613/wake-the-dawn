"""Sukkot, painted: the yard by day and night, the sukkah in layers, the etrogim and the lulav in six directions, from Painter's
originals/sukkot-yard-*.png, sukkah-walls.png, sukkah-roof.png, sukkah-pieces.png, etrogim.png and lulav-six-directions.png.
Run from the root. Parts: python3 tools/prep_sukkot_yard.py yard sukkah etrog lulav   (no words: all of them)"""
import sys,json,numpy as np
from PIL import Image
from scipy import ndimage as nd
M=json.load(open('art/meta.json'));WANT=sys.argv[1:] or ['yard','sukkah','etrog','lulav']
load=lambda f:np.asarray(Image.open(f'originals/{f}.png').convert('RGB')).astype(float)
def save(a,n,q=82,w=0):
    i=Image.fromarray(a.clip(0,255).astype('uint8'))
    if w:i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS)
    i.save(f'art/{n}.webp',quality=q,method=6);M[n]=[i.width,i.height]
    import os;print(n,i.size,os.path.getsize(f'art/{n}.webp')//1024,'KB')
def key(a,lo=95,hi=215):
    """Green out. The leaves are green too, so only what is much greener than a leaf goes, and the edge loses the green it was mixed with."""
    s=a[...,1]-np.maximum(a[...,0],a[...,2]);al=np.clip(1-(s-lo)/(hi-lo),0,1);al[al<.08]=0
    e=(al<1)|(nd.minimum_filter(al,3)<1)
    c=a.copy();k=np.maximum(al,.25)[...,None];c=np.where(e[...,None],(a-(1-k)*np.array([0,255,0.]))/k,a).clip(0,255)
    g=np.maximum(c[...,0],c[...,2])+28;c[...,1]=np.where(e,np.minimum(c[...,1],g),c[...,1])
    return np.dstack([c,al*255])
def crop(a,pad=2):
    y,x=np.where(a[...,3]>20);y0,x0=max(0,y.min()-pad),max(0,x.min()-pad);return a[y0:y.max()+pad+1,x0:x.max()+pad+1],x0,y0
def poly(shape,pts,soft=0):
    from PIL import ImageDraw
    m=Image.new('L',(shape[1]*3,shape[0]*3));ImageDraw.Draw(m).polygon([(x*3,y*3) for x,y in pts],fill=255)
    m=np.asarray(m.resize((shape[1],shape[0]),Image.BOX)).astype(float)/255
    return nd.gaussian_filter(m,soft) if soft else m
def coeffs(src,dst,persp=True):
    """PIL wants the way back: where in the source each output point comes from"""
    A=[];B=[]
    for (X,Y),(x,y) in zip(src,dst):
        if persp:A+=[[x,y,1,0,0,0,-X*x,-X*y],[0,0,0,x,y,1,-Y*x,-Y*y]]
        else:A+=[[x,y,1,0,0,0],[0,0,0,x,y,1]]
        B+=[X,Y]
    return np.linalg.lstsq(np.array(A,float),np.array(B,float),rcond=None)[0]
def warp(a,src,dst,size,persp=True):
    p=a.copy();p[...,:3]*=p[...,3:]/255;f=Image.PERSPECTIVE if persp else Image.AFFINE;c=coeffs(src,dst,persp)
    o=np.dstack([np.asarray(Image.fromarray(p[...,i].astype('float32')).transform(size,f,c,Image.BICUBIC)) for i in range(4)]).clip(0,255)
    o[...,:3]=np.where(o[...,3:]>1,o[...,:3]*255/np.maximum(o[...,3:],1),0);return o.clip(0,255)
def over(b,t):
    ta,ba=t[...,3:]/255,b[...,3:]/255;oa=ta+ba*(1-ta);c=(t[...,:3]*ta+b[...,:3]*ba*(1-ta))/np.maximum(oa,1e-3);return np.dstack([c,oa*255])

# ---- the yard. The painting is wide and a phone is tall, so the sky goes on up, the tree grows its top, and the lawn comes on towards me ----
X0,X1,UP,DOWN=86,1456,420,620
def lineMask(shape):
    """the washing line: its hook, rope, pegs and post"""
    from PIL import ImageDraw
    m=Image.new('L',(shape[1],shape[0]));d=ImageDraw.Draw(m);P=lambda *q:[(262+x/5,350+y/5) for x,y in q]
    d.line(P((130,160),(250,225),(388,281),(550,335),(700,368),(790,375),(920,375),(1090,350),(1250,290),(1400,212)),fill=255,width=6,joint='curve')
    d.polygon(P((58,78),(112,78),(165,130),(162,190),(114,212),(60,210)),fill=255)
    for a,b,c,e in((773,303,820,476),(882,306,928,470),(1085,270,1152,445),(1355,185,1457,275),(1376,56,1443,1128)):d.rectangle(P((a,b),(c,e)),fill=255)
    return np.asarray(m)>0
def yard(f,n):
    import cv2
    a=load(f);h=a.shape[0];rng=np.random.default_rng(3);L=lineMask(a.shape);night=n=='yn'
    save(np.dstack([a,nd.gaussian_filter(L.astype(float),.6)*255])[356:580,268:560],'yl'+n[1],84)
    # it comes off the far wall, and is hung again, nearer, in the game
    b=a.copy();g=nd.binary_dilation(L,iterations=3);b[500:584,530:556]=a[500:584,558:584];g[504:]=0;g[362:376,529:556]=1
    b=cv2.inpaint(b.astype('uint8'),(g*255).astype('uint8'),5,cv2.INPAINT_TELEA).astype(float);b[360:378,529:557]=a[360:378,500:528]
    a=b;W=X1-X0;o=np.zeros((UP+h+DOWN,W,3));o[UP:UP+h]=a[:,X0:X1]
    # sky
    K=4;top=np.median(a[K:K+10,480:900],axis=(0,1));U=UP+K;y=np.arange(U)[:,None,None]/U;g=nd.gaussian_filter(rng.normal(size=(U,W)),1.2)
    sky=top*(.86+.14*y)+(g/g.std()*2.2)[...,None];o[:U]=sky
    if night:
        for _ in range(46):
            sx,sy,r=rng.integers(20,850),rng.integers(20,UP-10),rng.choice([1,1.5,2.1]);yy,xx=np.ogrid[-6:7,-6:7];k=np.clip(r+.6-np.hypot(xx,yy),0,1)[...,None]*.9;o[sy-6:sy+7,sx-6:sx+7]=o[sy-6:sy+7,sx-6:sx+7]*(1-k)+np.array([255,246,214])*k
    # the painting's first rows of sky come in slowly
    N=70;t=np.linspace(0,1,N)[:,None,None];p=a[K:K+N,X0:X1];blue=nd.gaussian_filter((np.abs(p-top).sum(2)<(60 if not night else 40)).astype(float),1)[...,None]
    o[U:U+N]=p*(1-blue*(1-t))+top*blue*(1-t)
    # the roof of the house goes on up, along its own slope
    dx,dy=58,57
    for r in range(dy):
        q=a[K+r,X0+dx:X0+dx+70];sky_=q[:,2]>q[:,0]-5;e=int(np.argmax(sky_)) if sky_.any() else len(q);o[U-dy+r,:e]=q[:e]
    # the top of the tree: its own leaves, turned over
    H2=250;TX=930;p=np.concatenate([a[K:K+H2,TX:X1][::-1],a[K:K+30,TX:X1]]);R,G,B=p[...,0],p[...,1],p[...,2]
    if not night:
        leaf=(G>B+14)&(G>=R-6)|(G>B+70)&(G>R-40)|(p.sum(2)<190);leaf=nd.binary_opening(nd.binary_closing(leaf,iterations=3),iterations=2)
        yy,xx=np.mgrid[0:H2+30,0:X1-TX];env=((xx-330)/330.)**2+(np.maximum(H2-yy,0)/205.)**2;q=nd.gaussian_filter(rng.normal(size=env.shape),14);env+=q/q.std()*.1
        m=leaf&(env<1);l,_=nd.label(m);z=np.bincount(l.ravel());z[0]=0;m=l==z.argmax()
        ho=nd.binary_fill_holes(m)&~m;l,_=nd.label(ho);z=np.bincount(l.ravel());global TOP;TOP=nd.binary_opening(m|(ho&(z[l]<500)),iterations=2)
    m=nd.gaussian_filter(TOP.astype(float),.7);edge=nd.binary_dilation(TOP)&~nd.binary_erosion(TOP)
    q=p.copy();q[edge]*=.45;m,q=m[:H2],q[:H2];s=slice(TX-X0,None);o[U-H2:U,s]=o[U-H2:U,s]*(1-m[...,None])+q*m[...,None]
    # the lawn: its own rows again, nearer, so larger
    src=a[800:1016,215:X1];y=UP+h;flip=1;F=70;i=0
    while y<o.shape[0]:
        z=(1.5,1.7,1.9)[min(i,2)];im=Image.fromarray(src.clip(0,255).astype('uint8'));im=im.resize((round(im.width*z),round(im.height*z)),Image.LANCZOS);p=np.asarray(im).astype(float)
        x=[p.shape[1]-W,0,200][i%3];p=p[:,x:x+W]
        if night:
            g=nd.gaussian_filter(p,(40,60,0));k=np.array([22.,46,48])/np.maximum(g,1);p=p*(k*.75+.25*np.array([.5,.6,.9]))
        elif flip:p=p[:,::-1]
        y0=y-(F if not night else 170);f_=y-y0;e=min(o.shape[0],y0+p.shape[0]);t=np.ones((e-y0,1,1));t[:f_,0,0]=np.linspace(0,1,f_);o[y0:e]=o[y0:e]*(1-t)+p[:e-y0]*t;y=e;flip^=1;i+=1
    save(o,n,58)
    if not night:
        # what goes over the sukkah in the two wrong places: the roof of the house, and the tree
        R,G,B=a[...,0],a[...,1],a[...,2];m=(poly(a.shape,ROOF)>.5)&~nd.binary_opening((B>R-5)&(a.sum(2)>380),iterations=1);c,x,y=crop(np.dstack([a,nd.gaussian_filter(m.astype(float),.7)*255]));save(c,'yrf',84);print('roof at',x-X0,y+UP)
        g=(G>B+30)&(G>=R-8)|(G>B+70)&(G>R-40)|((R>G)&(R<190)&(a.sum(2)<400))|(a.sum(2)<170);t=(poly(a.shape,TREEP)>.5)&nd.binary_closing(g,iterations=2);t=nd.binary_opening(t,iterations=1);l,_=nd.label(t);z=np.bincount(l.ravel());z[0]=0;t=nd.binary_fill_holes(l==z.argmax())
        c,x,y=crop(np.dstack([a,nd.gaussian_filter(t.astype(float),.7)*255]));save(c,'ytr',68);print('tree at',x-X0,y+UP)
ROOF=[(86,0),(112,0),(150,38),(215,98),(300,178),(372,250),(416,292),(417,313),(395,316),(396,328),(340,326),(310,306),(274,283),(231,257),(183,229),(119,194),(86,172)]
TREEP=[(965,0),(1455,0),(1455,420),(1385,420),(1330,345),(1240,330),(1200,375),(1150,350),(1090,345),(1060,300),(1000,285),(955,215),(990,160),(1040,110),(1000,60),(965,40)]
if 'yard' in WANT:yard('sukkot-yard-day','yd');yard('sukkot-yard-night','yn')

# ---- the sukkah. Everything stands in one box, 660 by 510; the frame's own painting is the measure ----
BW,BH,BX,BY=660,510,150,-20
POST=[(196,67),(562,30),(673,90),(340,118)]
box=lambda p:[(x-BX,y-BY) for x,y in p]
if 'sukkah' in WANT:
    w=load('sukkah-walls');kw=key(w);Z=(BH,BW)
    def setin(x0,y0,tops,base):  # the cloth ones are painted a little taller: same width, and the height brought down
        src=[(196,tops[0]),(562,tops[1]),(196,base[0]),(562,base[1])];src=[(x+x0,y) for x,y in src];return src
    def place(ox,oy,sy):
        """a picture whose frame starts at (ox,oy) from the first one, and is sy times as tall"""
        o=warp(kw,[(ox+150,oy),(ox+750,oy),(ox+150,oy+400*sy)],[(0,20),(600,20),(0,420)],(BW,BH),False);return o
    fr=place(0,0,1);wood=place(659,2,1);cloth=place(0,478,480/450);sheet=place(664,478,480/450)
    for a,(x0,x1) in((fr,(560,660)),(wood,(560,660)),(cloth,(560,660)),):a[:,x1:]=0
    fr[500:]=0;wood[500:]=0
    for a in(cloth,sheet):a[:26]=0
    for a in(fr,wood,cloth,sheet):a[...,1]=np.minimum(a[...,1],np.maximum(a[...,0]*.97,a[...,2]))  # no green left in wood and cloth
    # the open right side: between the near post and the far one, under the beam
    R=poly(Z,box([(581,70),(657,110),(657,385),(667,392),(667,425),(581,474)]))
    def cut(a,m):o=a.copy();o[...,3]*=m;return o
    out={}
    # the far wall goes on behind the open side, so with two walls it can be seen there
    BK=poly(Z,box([(576,106),(662,98),(662,392),(576,386)]))
    def far(a,dx,dy):
        s=np.roll(np.roll(a,dx,1),dy,0);return cut(s,BK)
    for n,a,d in(('w',wood,(120,-14)),('c',cloth,(118,-12)),('s',sheet,None)):
        b=cut(a,1-R)
        if d:b=over(far(a,*d),b)
        if n=='s':
            b=sheet.copy();b[:,box([(579,0)])[0][0]:]=0;b=over(cut(fr,1-poly(Z,box([(150,-20),(545,-20),(545,500),(150,500)]))),b)
            r=sheet.copy();r[:,:box([(579,0)])[0][0]]=0;m=r[...,:3].max(2)-r[...,:3].min(2)<75;m&=r[...,3]>60;m=nd.binary_opening(m,iterations=2);l,_=nd.label(m);z=np.bincount(l.ravel());z[0]=0;m=nd.binary_dilation(l==z.argmax(),iterations=2);r[...,3]*=nd.gaussian_filter(m.astype(float),.5)
        else:r=cut(a,R)
        if d:q=poly(Z,box([(657,100),(695,84),(695,420),(657,420)]))[...,None];b=b*(1-q)+fr*q  # the far post, whole
        out[n]=(b,r)
    # the front, with a way in: a panel each side of it
    pc=key(load('sukkah-pieces'));pan=pc[138:590,24:544]
    FL=box([(212,103),(312,93),(312,447),(212,441)]);FR=box([(438,80),(545,69),(545,461),(438,455)])
    def front(t,src):
        o=np.zeros((BH,BW,4))
        for d in(FL,FR):o=over(o,cut(warp(t,src,d,(BW,BH)),poly(Z,d)))
        return o
    fw=front(pan,[(0,0),(178,0),(178,452),(0,452)]);cb=[(210+150-8+0,0)]
    ct=cloth.copy();cq=box([(354,128),(540,112),(540,412),(354,408)]);fc=front(ct,cq)
    sq=box([(346,112),(535,98),(535,300),(346,330)]);fs=front(sheet,sq)
    def tint(a):o=a.copy();s=(a[...,:3].max(2)-a[...,:3].min(2)<62)[...,None];k=nd.gaussian_filter(s.astype(float),(.7,.7,0));o[...,:3]=a[...,:3]*(1-k)+a[...,:3]*np.array([1.0,.91,.73])*k;return o
    b,r=out['s'];out['l']=(tint(b),tint(r))
    save(fr,'sf_0',70)
    for n,f in(('w',fw),('c',fc),('s',fs),('l',tint(fs))):
        save(out[n][0],'sf_'+n,72)
        r,x,y=crop(out[n][1]);save(r,'sr_'+n,82);print('  side at',x,y)
        r,x,y=crop(f);save(r,'sd_'+n,72);print('  front at',x,y)
    # the roof: the leaves of each painted thickness, without the poles under them
    ro=load('sukkah-roof');kr=key(ro,40,130)
    AT=[[(564,90),(891,44),(980,96),(679,135)],[(1076,89),(1404,43),(1491,96),(1191,137)],[(221,580),(585,537),(685,595),(351,638)],[(848,583),(1213,548),(1314,603),(983,639)]]
    for i,p in enumerate(AT):
        a=warp(kr,p,box(POST),(BW,BH),False);r,g=a[...,0],a[...,1]
        m=(a[...,3]>60)&(g>r*.94)&(a[...,2]<118);m=nd.binary_closing(m,iterations=2);l,_=nd.label(m);z=np.bincount(l.ravel());z[0]=0;m=nd.binary_opening(z[l]>60,iterations=1);l,_=nd.label(nd.binary_dilation(m,iterations=2));z=np.bincount((l*m).ravel());z[0]=0;m=(z[l]>220)&nd.binary_dilation(m,iterations=1)
        m[190:]=0;a[...,3]*=nd.gaussian_filter(m.astype(float),.6);c,x,y=crop(a);save(c,f'sl_{i+1}',74);print('  leaves at',x,y)
    # one pole, laid flat
    a=kr[88:134,612:876];p=warp(a,[(3,24),(262,-3),(262,18),(3,45)],[(0,0),(300,0),(300,22),(0,22)],(300,22));save(p,'s_pole',84)

if 'etrog' in WANT:
    k=key(load('etrogim'));C={'fine':(20,0,310,505),'scab':(535,0,825,505),'spot':(1048,0,1338,505),'broken':(20,525,310,1020),'never':(535,550,825,1020),'small':(1038,720,1186,980),'egg':(1190,745,1360,985)}
    for n,(x0,y0,x1,y1) in C.items():
        q=k[y0:y1,x0:x1].copy();l,_=nd.label(q[...,3]>60);z=np.bincount(l.ravel());z[0]=0;q[~nd.binary_dilation(l==z.argmax(),iterations=2)]=0;c,_,_=crop(q);save(c,'et_'+n,72)

# ---- the lulav. Painter's order: forward, right, towards me, left, up, down. All six are right: the spine faces me, the myrtle is on my right
# and the willow on my left. One willow branch showed clearly, so its own second one is put behind it, and the same for the myrtle ----
if 'lulav' in WANT:
    a=load('lulav-six-directions');k=key(a,62,150);C=[k[(i//3)*512+(3 if i>2 else 0):(i//3)*512+(501 if i>2 else 498),(i%3)*512:(i%3+1)*512] for i in range(6)]
    DY=[0,0,0,3,3,3];z=lambda q:[(x/4+76,y/4) for x,y in q]
    tip=[(347,13),(412,13),(260,11),(216,3),(265,2),(242,3)];top=[(291,243),(364,267),(266,272),(195,253),(264,180),(243,308)]
    def sprig(p):o=C[2].copy();o[...,3]*=poly(o.shape,z(p));return o
    WIL=sprig([(480,455),(668,455),(678,700),(686,1078),(655,1078),(480,800)]);MYR=sprig([(803,180),(1000,180),(1000,800),(860,1078),(812,1078),(800,800)])
    def behind(src,i,base,deg,sc):
        """a sprig of picture 3, put where it belongs in picture i, turned about its base"""
        v=lambda j:np.array(tip[j],float)-np.array(top[j]);a3,ai=v(2),v(i);rot=np.arctan2(ai[1],ai[0])-np.arctan2(a3[1],a3[0]);S_=np.hypot(*ai)/np.hypot(*a3)
        R=lambda t,s:np.array([[np.cos(t),-np.sin(t)],[np.sin(t),np.cos(t)]])*s
        b=np.array(base);bi=np.array(top[i])+R(rot,S_)@(b-np.array(top[2]));m=R(rot+np.radians(deg),S_*sc);pts=[b,b+[100,0],b+[0,100]]
        return warp(src,pts,[tuple(bi+m@(q-b)) for q in pts],(512,src.shape[0]),False)
    EXT=800
    def sleeves(c,short=0):
        """the arms come on towards me, past the edge of the painting"""
        h=c.shape[0];PW=130;o=np.zeros((h+EXT,512+2*PW,4));o[:h,PW:-PW]=c  # 130 spare at each side, for the arms to run into
        al=c[h-4,:,3]>120;l,n=nd.label(al)
        for j in range(1,n+1):
            x=np.where(l==j)[0]
            if len(x)<40:continue
            e=lambda row:(lambda q:(q.min(),q.max()))(np.where((c[row,:,3]>120)&(np.abs(np.arange(512)-x.mean())<len(x)*.75+8))[0])
            (l1,r1),(l0,r0)=e(h-4),e(h-34);sl,sr=np.clip([(l1-l0)/30,(r1-r0)/30],-1.1,1.1);mid=(l1+r1)/2
            # the cloth itself comes from the long sleeves of the first picture; where only a cuff is painted, so does the slope of the arm
            left=x.mean()<(265 if not short else short)
            if short:sl,sr=(-1.0,-.42) if left else (.42,1.0)
            D=C[0];
            def e1(row):
                q=np.where(D[row,:,3]>120)[0];q=q[q<280] if left else q[q>=280];return q.min(),q.max()
            for y in range(h-4,h+EXT):
                d=y-(h-4);L,R_=l1+sl*d,r1+sr*d;sy=494-(d%50 if d//50%2==0 else 50-d%50);sl0,sr0=e1(sy);xs=np.arange(max(-PW,int(np.ceil(L))),min(511+PW,int(R_))+1);u=(xs-L)/max(1,R_-L);sx=(sl0+u*(sr0-sl0)).round().astype(int).clip(0,511);o[y,xs+PW]=D[sy,sx]
        return o
    PIT=[(260,243,257),(842-512,258,274),(1249-1024,263,282),(160,760-515,776-515),(745-512,688-515,704-515),(1234-1024,817-515,833-515)]
    def tipless(c,i):
        x,y0,y1=PIT[i];o=c.copy();r=o[y0-4:y1,x-9:x+10];r[...,3]=0;q=o[y1:y1+2,x-7:x+8];q[...,:3]=q[...,:3]*.3+np.array([90,60,20])*.35;return o
    P3=C[2];x,y0,y1=PIT[2];t=P3[y0-3:y1+3,x-9:x+10].copy();save(t,'lv_tip',90)
    SC=key(load('etrogim'))[330:456,690:798].copy();r,g,b=SC[...,0],SC[...,1],SC[...,2];m=nd.binary_closing((b>r*.3)|(r<120),iterations=2);l,_=nd.label(m);zz=np.bincount(l.ravel());zz[0]=0;m=nd.binary_fill_holes(l==zz.argmax());SC[...,3]=nd.gaussian_filter(m.astype(float),.8)*255;SC,_,_=crop(SC);save(SC,'lv_scab',84,60)
    full=[]
    for i,c in enumerate(C):
        c=over(behind(WIL,i,(248.5,269),-15,.88),over(behind(MYR,i,(279,267),9,.88),c));full.append(c);save(sleeves(tipless(c,i),{2:265,5:245}.get(i,0)),f'lv_{i+1}',72)
    # apart: the etrog's hand, and the lulav's hand
    c=full[2];LP=poly(c.shape,z([(-300,1180),(560,1030),(630,1030),(716,1290),(688,1345),(678,1400),(690,1470),(676,1490),(690,1560),(672,1600),(678,1640),(672,1700),(600,2030),(-300,2030)]))
    R_=c.copy();R_[...,3]*=1-LP;r,g,b=c[...,0],c[...,1],c[...,2];yel=(r>120)&(g>r*.67)&(b<r*.42)&(c[...,3]>90)&(np.arange(c.shape[0])[:,None]>255)&(np.arange(512)[None]<z([(716,0)])[0][0])
    R_[...,3]*=~(nd.binary_dilation(yel,iterations=1)&(np.arange(512)[None]<z([(690,0)])[0][0]));R_[:,:int(662/4+76)]*=(np.arange(c.shape[0])<268)[:,None,None]
    def rim(a,x0,y0,x1,y1):
        m=a[...,3]>120;e=m&~nd.binary_erosion(m);b=np.zeros_like(e);b[y0:y1,x0:x1]=1;a[e&b,:3]=[96,54,30];return a
    R_=rim(R_,240,295,262,424);save(sleeves(R_,265),'lv_r',74)
    L_=c.copy();L_[...,3]*=LP;ye=nd.binary_dilation(nd.binary_fill_holes(nd.binary_opening(yel&(LP>.5),iterations=1)),iterations=2)
    yy,xx=np.mgrid[0:c.shape[0],0:512];(x1,y1),(x2,y2)=z([(450,1262),(690,1655)]);hand=(yy-y1)*(x2-x1)>(xx-x1)*(y2-y1)
    L_[ye&~hand,3]=0;q=ye&hand&(L_[...,3]>50);L_[q,:3]=[222,158,120];xp,a0,a1=PIT[2];L_[a0-5:a1+4,xp-10:xp+11,3]=0
    l,_=nd.label(L_[...,3]>40);zz=np.bincount(l.ravel());zz[0]=0;L_[~nd.binary_dilation(l==zz.argmax())]=0
    L_=rim(L_,225,395,256,440);save(sleeves(L_,265),'lv_l',82)
    # the bound lulav by itself: the plait carried on where the hand was
    B=R_.copy();B[311:,:,3]=0;s0,s1=417,438
    for y in range(308,416):
        t=(y*4-1150)/510;L0=(683+t*44)/4+76;R0=(845+t*23)/4+76;q=(y-308)%(2*(s1-s0));sy=s0+(q if q<s1-s0 else 2*(s1-s0)-1-q);tt=(sy*4-1660)/110;a0=(729+tt*0)/4+76;a1=(869)/4+76
        xs=np.arange(int(L0),int(R0)+1);u=(xs-L0)/(R0-L0);sx=(a0+u*(a1-a0)).round().astype(int);B[y,xs]=c[sy,sx]
    B[416:]=c[416:];B[416:,:int(724/4+76),3]=0;B[416:,int(872/4+76):,3]=0
    B,_,_=crop(B);save(B,'lv_b',84)
    g=Image.open('art/shul3.webp').convert('RGB').resize((160,240),Image.LANCZOS);from PIL import ImageFilter;g=np.asarray(g.filter(ImageFilter.GaussianBlur(3.2))).astype(float);save(g*.72+np.array([250,238,214])*.28,'lv_bg',60)
json.dump(M,open('art/meta.json','w'))
