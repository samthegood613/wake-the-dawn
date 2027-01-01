"""Painter's second pictures of 1 January 2027 for Sukkot, Simchat Torah and Tisha B'Av. Run from the repository root: python3 tools/prep_play5b.py [yard above sechach wide kids night hallel tisha]
yd, ytr   originals/yard-places.png: the yard by day, with more sky and more lawn for a phone, and the tree by itself, which lies over a sukkah under it
ya, yat, yar   yard-above.png: the same yard from above, and from it the tree and the roof, which lie over the sukkah
ab_*      sechach-above.png: what can go on the roof, from above
bimw, bimwn, mech, mechn, pewb   the women's side of the shul, to the left of shul-bimah.png in the same perspective, the mechitza that runs from the front to the ark, and one pew.
          Painter is asked for one wide painting of it (simchat-torah-shul); it goes in as bimf and bimw
kd0-5, kht   children-tallit.png: the six children in front, one by one, and everybody under the tallit
tbn       tisha-shul-night.png, with more floor in front for me
sll, sllv shul-lulav.png: our shul on Sukkot, with more floor in front, and its lulavim by themselves, which shake on top of it
tb_*      tisha-objects.png"""
import sys,json,os,numpy as np,cv2
from PIL import Image
M=json.load(open('art/meta.json'));WANT=sys.argv[1:] or ['yard','above','sechach','wide','kids','night','hallel','tisha']
load=lambda f:np.array(Image.open(f'originals/{f}.png').convert('RGB'))
def save(a,n,q=82,w=0):
    i=a if isinstance(a,Image.Image) else Image.fromarray(a.clip(0,255).astype('uint8'))
    if w:i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS)
    i.save(f'art/{n}.webp',quality=q,method=6);M[n]=[i.width,i.height];print(n,i.size,os.path.getsize(f'art/{n}.webp')//1024,'kB')
def key(a):
    a=a.astype(float);s=a[...,1]-np.maximum(a[...,0],a[...,2]);al=np.clip(1-(s-95)/120,0,1);al[al<.08]=0
    e=(al<1)|(cv2.erode(al,np.ones((3,3)))<1);k=np.maximum(al,.25)[...,None];c=np.where(e[...,None],(a-(1-k)*np.array([0,255,0.]))/k,a).clip(0,255)
    g=np.maximum(c[...,0],c[...,2])+28;c[...,1]=np.where(e,np.minimum(c[...,1],g),c[...,1]);return np.dstack([c,al*255])
def crop(a,pad=2):
    y,x=np.where(a[...,3]>20);y0,x0=max(0,y.min()-pad),max(0,x.min()-pad);return a[y0:y.max()+pad+1,x0:x.max()+pad+1],x0,y0
def poly(sh,pts):
    m=np.zeros(sh[:2],'uint8');cv2.fillPoly(m,[np.array(pts,int)],1);return m
def soft(m,s=.7):return cv2.GaussianBlur(m.astype('float32'),(0,0),s)*255
def biggest(m):
    _,l,st,_=cv2.connectedComponentsWithStats(m.astype('uint8'));return (l==1+st[1:,4].argmax()).astype('uint8')
def grab(a,P,sure,it=6):
    """P: inside this nothing is certain; sure: [x0,y0,x1,y1] surely in it"""
    m=np.where(P>0,cv2.GC_PR_FGD,cv2.GC_BGD).astype('uint8')
    for x0,y0,x1,y1 in sure:m[y0:y1,x0:x1]=cv2.GC_FGD
    cv2.grabCut(a[...,::-1].copy(),m,None,np.zeros((1,65)),np.zeros((1,65)),it,cv2.GC_INIT_WITH_MASK);return biggest((m==1)|(m==3))

if 'yard' in WANT:
    W,UP,TOT=1370,500,2064;a=load('yard-places');rng=np.random.default_rng(3);h=round(1024*W/1536)
    p=np.array(Image.fromarray(a).resize((W,h),Image.LANCZOS)).astype(float);o=np.zeros((TOT,W,3));o[UP:UP+h]=p
    K=3;top=np.median(p[K:K+8,300:850],axis=(0,1));U=UP+K;y=np.arange(U)[:,None,None]/U;g=cv2.GaussianBlur(rng.normal(size=(U,W)),(0,0),1.2);o[:U]=top*(.86+.14*y)+(g/g.std()*2.2)[...,None]
    N=60;t=np.linspace(0,1,N)[:,None,None];q=p[K:K+N];blue=cv2.GaussianBlur((np.abs(q-top).sum(2)<60).astype(float),(0,0),1)[...,None];o[U:U+N]=q*(1-blue*(1-t))+top*blue*(1-t)
    # the top of the tree: its own leaves, turned over
    TX,H2=862,220;q=np.concatenate([p[K:K+H2,TX:][::-1],p[K:K+30,TX:]]);R,G,B=q[...,0],q[...,1],q[...,2];leaf=((G>B+14)&(G>=R-6)|(G>B+70)&(G>R-40)|(q.sum(2)<190)).astype('uint8')
    leaf=cv2.morphologyEx(cv2.morphologyEx(leaf,cv2.MORPH_CLOSE,np.ones((7,7))),cv2.MORPH_OPEN,np.ones((5,5)));yy,xx=np.mgrid[0:H2+30,0:W-TX]
    env=((xx-300)/300.)**2+(np.maximum(H2-yy,0)/175.)**2;n=cv2.GaussianBlur(rng.normal(size=env.shape),(0,0),13);env+=n/n.std()*.1;m=biggest(leaf&(env<1))
    ho=1-m;_,l,st,_=cv2.connectedComponentsWithStats(ho);m=m|((st[l,4]<600)&(ho>0));m=cv2.morphologyEx(m.astype('uint8'),cv2.MORPH_OPEN,np.ones((5,5)))
    edge=cv2.dilate(m,np.ones((3,3)))-cv2.erode(m,np.ones((3,3)));q[edge>0]*=.45;k=soft(m)[:H2,:,None]/255;o[U-H2:U,TX:]=o[U-H2:U,TX:]*(1-k)+q[:H2]*k
    # the lawn comes on towards me: its own rows, nearer
    src=p[640:900,330:1180];y=UP+h;i=0
    while y<TOT:
        z=(1.65,1.85,2)[min(i,2)];r=cv2.resize(src,None,fx=z,fy=z,interpolation=cv2.INTER_CUBIC);x=(0,r.shape[1]-W)[i%2];r=r[:,x:x+W]
        if i%2==0:r=r[:,::-1]
        F=90;y0=y-F;e=min(TOT,y0+r.shape[0]);t=np.ones((e-y0,1,1));t[:F,0,0]=np.linspace(0,1,F)
        if i==0:  # the paving, the flowers and the bins stay whole: the grass comes in under them
            keep=np.zeros((e-y0,W));keep[:F,:210]=1;keep[:F,1290:]=1;keep=cv2.GaussianBlur(keep,(0,0),12);keep[F:]=0;t=t*(1-keep[...,None])
        o[y0:e]=o[y0:e]*(1-t)+r[:e-y0]*t;y=e;i+=1
    save(o,'yd',60)
    # the tree by itself
    R,G,B=[a[...,i].astype(int) for i in range(3)];S_=R+G+B;g=(G>B+30)&(G>=R-8)|(G>B+70)&(G>R-40)|((R>G)&(R<190)&(S_<400))|(S_<170)
    TREE=[(955,0),(1535,0),(1535,400),(1470,375),(1400,420),(1345,360),(1290,335),(1240,330),(1215,402),(1150,390),(1060,395),(1030,310),(980,290),(955,215),(985,160),(1040,110),(990,60),(975,30)]
    t=biggest(cv2.morphologyEx((poly(a.shape,TREE)&cv2.morphologyEx(g.astype('uint8'),cv2.MORPH_CLOSE,np.ones((5,5)))),cv2.MORPH_OPEN,np.ones((3,3))));c,x,y=crop(np.dstack([a,soft(t)]));k=W/1536;print('ytr at',round(x*k,1),round(y*k+UP,1));save(c,'ytr',70,round(c.shape[1]*k))

if 'above' in WANT:
    a=load('yard-above');save(a,'ya',66)
    yy,xx=np.mgrid[:1024,:1536];P=((((xx-1305)/248.)**2+((yy-165)/222.)**2)<1).astype('uint8');P[380:]=0
    m=grab(a,P,[(1180,20,1460,280)],8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9)));m=1-cv2.morphologyEx(1-m,cv2.MORPH_OPEN,np.ones((9,9)));c,x,y=crop(np.dstack([a,soft(m)]));print('yat at',x,y);save(c,'yat',74)
    save(a[:,:187],'yar',72)

if 'sechach' in WANT:
    k=key(load('sechach-above'));B={'palm':(15,95,505,275),'leaf':(520,95,1015,275),'pole':(1040,150,1522,215),'beam':(18,478,495,540),'plank':(522,445,1014,570),'tarp':(20,755,492,928),'iron':(530,750,1012,935)}
    for n,(x0,y0,x1,y1) in B.items():
        c,_,_=crop(k[y0:y1,x0:x1].copy());save(c,'ab_'+n,80)

if 'wide' in WANT:
    # the floor of the shul goes on to the left of the mechitza, as the same room seen from the same place: the floor is moved over by a whole room, and the wall behind with it
    OFF=1000;RAIL=[(155,0),(155,100),(134,100),(131,122),(0,438)]
    for s,d in(('bimf',''),('bimn','n')):
        a=np.array(Image.open(f'art/{s}.webp').convert('RGB'));f=a.copy()
        # no bimah on the women's side: the boards close over it
        def patch(x0,y0,x1,y1,new):
            k=np.zeros(a.shape[:2],'float32');k[y0:y1,x0:x1]=1;k=cv2.GaussianBlur(k,(0,0),9)[...,None];g=f.copy().astype(float);e=18
            n=cv2.resize(new,(x1-x0+2*e,y1-y0+2*e if y0>300 else y1-y0+e));t=y0-(e if y0>300 else 0);g[t:t+n.shape[0],x0-e:x1+e]=n;f[:]=(g*k+f*(1-k)).astype('uint8')
        patch(405,418,595,625,a[400:643,600:800][:,::-1]);patch(372,207,630,258,a[207:262,636:836])
        # back edge 155..845 at y 207, front edge at y 880
        ed=lambda y:(155-155*(y-207)/533.,845+155*(y-207)/533.)
        (bl,br),(fl,fr)=ed(207),ed(880);S=np.float32([(bl,207),(br,207),(fr,880),(fl,880)]);wb,wf=br-bl,fr-fl;D=np.float32([(bl-wb+OFF,207),(bl+OFF,207),(fl+OFF,880),(fl-wf+OFF,880)])
        H=cv2.getPerspectiveTransform(S,D);o=cv2.warpPerspective(f,H,(1155,1000),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT).astype(float)
        # the wall behind, with its windows: two bays, turned over and again
        bay=a[:207,160:376];wall=np.concatenate([bay[:,::-1],bay,bay[:,::-1],bay,bay[:,::-1],bay],1);x1=1155;wall=wall[:,-x1:];o[:207]=wall
        o[205:216]*=np.linspace(.8,1,11)[:,None,None]
        # the wall on the far left, which a wide screen can see: plaster, and panels along the floor
        L0=lambda y:bl-wb+OFF-(wf-wb)*(y-207)/673.-155*(y-207)/533.
        pl=np.median(a[20:140,150:180],axis=(0,1));pa=np.median(a[166:196,175:250],axis=(0,1));b0=(L0(207),207);b1=(L0(880),880)
        m=poly((1000,1155),[(b0[0],0),b0,b1,(-2000,880),(-2000,0)])[...,None];yy=np.arange(1000)[:,None,None];o=o*(1-m)+pl*(.9+.1*np.random.default_rng(1).normal(size=(1000,1155,1)).clip(-1,1)*.12)*m
        m=poly((1000,1155),[(b0[0],b0[1]-44),b0,b1,(b1[0],b1[1]-180)])[...,None];o=o*(1-m)+pa*.94*m
        im=o.astype('uint8').copy();P=lambda *v:np.array(v,int);cv2.line(im,tuple(P(b0[0],b0[1]-44)),tuple(P(b1[0],b1[1]-180)),(90,50,20),4,cv2.LINE_AA);cv2.line(im,tuple(P(*b0)),tuple(P(*b1)),(90,50,20),4,cv2.LINE_AA);o=im.astype(float)
        m=poly((1000,1155),[(0,0)]+[(x+OFF,y) for x,y in RAIL]+[(OFF+2,438),(OFF+2,999),(0,999)]);save(np.dstack([o,soft(m,.8)]),'bimw'+d,70)
        q=poly(a.shape,[(0,432),(44,328),(42,296),(53,284),(64,296),(66,302),(90,216),(86,178),(98,164),(110,178),(108,186),(128,122),(124,98),(138,84),(152,98),(150,112),(161,114),(161,228),(150,230),(0,748)]);b,x,y=crop(np.dstack([a,soft(q)]));print('mech at',x,y);save(b,'mech'+d,82)
        if not d:
            q=poly(a.shape,[(345,892),(362,890),(364,904),(636,904),(638,890),(655,893),(656,952),(345,952)]);b,x,y=crop(np.dstack([a,soft(q)]));save(b,'pewb',84)

if 'kids' in WANT:
    a=load('children-tallit');z=960/1440;T=lambda P:[(280+x*z,280+y*z) for x,y in P];k=key(a)
    # around each child; what is surely the child; what surely isn't (the floor between the legs, and the neighbours). In the crop I measured, 1440 wide
    K=[([(40,500),(60,370),(110,285),(190,262),(250,300),(292,430),(282,530),(262,560),(284,700),(240,718),(246,790),(292,800),(292,866),(104,872),(108,800),(122,715),(62,690),(66,620),(36,545)],[(150,300,230,380),(150,430,250,690),(125,808,180,856),(208,802,274,846),(134,720,162,800),(208,720,238,792)],[(173,718,198,796)]),
       ([(262,740),(268,690),(330,440),(304,350),(330,275),(420,262),(462,330),(450,410),(512,470),(534,690),(480,760),(478,790),(510,800),(508,866),(322,872),(326,760)],[(350,320,430,400),(360,450,500,700),(350,720,395,796),(420,720,462,796),(338,812,384,858),(422,806,494,846)],[(403,735,412,800),(255,590,287,650)]),
       ([(480,480),(520,290),(590,260),(660,285),(700,360),(726,440),(716,540),(744,672),(690,708),(690,790),(712,800),(712,868),(524,872),(528,800),(546,715),(522,660),(524,540),(486,530)],[(570,310,650,390),(560,430,690,680),(553,702,586,812),(630,700,664,812),(544,810,590,858),(628,806,696,852)],[(594,718,620,798),(484,548,521,700),(478,496,507,560),(716,540,740,620)]),
       ([(716,330),(760,268),(840,274),(868,340),(850,410),(915,480),(926,620),(912,668),(890,680),(886,790),(914,800),(914,864),(730,872),(734,668),(724,600),(742,440),(722,392)],[(770,310,850,390),(760,284,838,312),(726,322,770,386),(750,450,890,600),(765,620,870,780),(745,812,792,860),(824,806,900,850),(735,620,765,655),(886,620,910,655)],[(893,676,926,792),(726,676,742,800),(700,398,746,455)]),
       ([(884,440),(930,290),(1000,264),(1060,285),(1100,400),(1124,480),(1144,610),(1144,660),(1138,690),(1094,710),(1094,795),(1116,800),(1116,862),(932,872),(938,800),(950,712),(914,690),(916,560),(888,490)],[(970,310,1050,390),(960,430,1090,690),(958,700,992,800),(1036,700,1070,796),(948,812,994,858),(1034,806,1102,848)],[(1001,718,1028,798),(880,530,922,612)]),
       ([(1112,370),(1140,290),(1200,280),(1256,310),(1272,380),(1236,440),(1296,480),(1316,650),(1284,680),(1262,790),(1306,796),(1306,862),(1126,872),(1138,790),(1154,680),(1130,610),(1138,440)],[(1135,318,1176,362),(1190,310,1246,410),(1170,460,1280,580),(1172,600,1266,780),(1142,812,1192,860),(1218,802,1292,848)],[(1284,690,1320,786),(1246,275,1280,332)])]
    for i,(P,F,N) in enumerate(K):
        R=poly(a.shape,T(P));bx=lambda f:[round(280+v*z) for v in f]
        for f in N:x0,y0,x1,y1=bx(f);R[y0:y1,x0:x1]=0
        m=grab(a,R,[bx(f) for f in F],8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,3)))&R
        # the wooden floor that is left round the shoes
        hv=cv2.cvtColor(a,cv2.COLOR_RGB2HSV).astype(int);w=((hv[...,0]>7)&(hv[...,0]<18)&(hv[...,1]>118)&(hv[...,2]<218)).astype('uint8');w[:round(280+700*z)]=0
        if i==1:w[:round(280+800*z)]=0
        w=cv2.morphologyEx(w,cv2.MORPH_OPEN,np.ones((5,5)));m=m&(1-cv2.dilate(w,np.ones((3,3))) if i!=2 else 1);y7=round(280+(800 if i==1 else 706)*z);m[y7:]=cv2.morphologyEx(m[y7:],cv2.MORPH_OPEN,np.ones((8,8)) if i!=2 else np.ones((3,3)));_,l,st,_=cv2.connectedComponentsWithStats(m);m=(st[l,4]>300)&(m>0);c,_,_=crop(np.dstack([a,soft(m,.6)]));save(c,f'kd{i}',84)
    c,x,y=crop(k);print('kht at',x,y,c.shape);save(c,'kht',78,1100)

def front(f,EX,base=(415,482),dark=.18,near=46):
    """EX more dots of floor in front of the last row: the boards between the people, drawn out towards me"""
    a=(load(f) if isinstance(f,str) else f).astype(float);o=np.zeros((1536+EX,1024,3));o[:1536]=a
    row=np.median(a[1526:1536],0);bad=np.zeros(1024,bool);bad[base[0]:base[1]]=1;x=np.arange(1024);lum=row.sum(1);med=np.median(row[~bad],0);g=np.repeat(med[None],1024,0)
    rng=np.random.default_rng(5);bo=np.cumsum(rng.integers(26,34,60))-300;yy=np.arange(EX)[:,None]
    f=np.repeat(g[None],EX,0)*(1-dark*yy[...,None]/EX);VX=512;n=rng.normal(size=(EX,1024));n=cv2.GaussianBlur(n,(0,0),sigmaX=1.2,sigmaY=9);f+=(n/n.std()*2.4)[...,None]
    for b in bo:
        for y in range(EX):
            xx=VX+(b+y*0-VX)*(1+(y/1000));i=int(round(xx))
            if 0<=i<1023:f[y,i]*=.72;f[y,i+1]*=.86
    o[1536:]=f;t=np.linspace(0,1,26)[:,None,None];p=o[1510:1536].copy();dark=(np.abs(p-med).sum(2)<near)[...,None];o[1510:1536]=np.where(dark,p*(1-t)+f[:26]*t,p)
    return o
if 'night' in WANT:save(front('tisha-shul-night',330),'tbn',74)
if 'hallel' in WANT:
    a=load('shul-lulav');h=cv2.cvtColor(a,cv2.COLOR_RGB2HSV).astype(int);H,Sa,V=h[...,0],h[...,1],h[...,2]
    # leaves are yellow-green; the coats and scarves are bluer, the windows yellower
    R,G,B=[a[...,i].astype(int) for i in range(3)];leaf=((G>R-2)&(G>B+34)&(H>25)&(H<52)&(Sa>70)).astype('uint8');leaf[:870]=0
    near=cv2.dilate(cv2.morphologyEx(leaf,cv2.MORPH_OPEN,np.ones((3,2))),np.ones((9,13)));leaf|=(near&(G>B+28)&(G>R-22)&(V>90)).astype('uint8')
    leaf=cv2.morphologyEx(leaf,cv2.MORPH_CLOSE,np.ones((9,7)));c,l,st,_=cv2.connectedComponentsWithStats(leaf);m=np.zeros_like(leaf)
    for i in range(1,c):
        if st[i][4]>60:m[l==i]=1
    m=cv2.dilate(m,np.ones((5,5)));y0=870;save(np.dstack([a,soft(m,.8)])[y0:1260],'sllv',78);print('sllv at 0',y0)
    # the floor in front of the last row: its boards, drawn out towards me from where they meet
    EX=430;HZ=1010;o=np.zeros((1536+EX,1024,3));o[:1536]=a;r=a[1534].astype(float);r[404:476]=np.linspace(r[398],r[482],72);r=cv2.GaussianBlur(r[None],(0,0),.8)[0];x=np.arange(1024)
    rng=np.random.default_rng(5);n=cv2.GaussianBlur(rng.normal(size=(EX,1024)),(0,0),sigmaX=1.2,sigmaY=7);n/=n.std()
    for d in range(EX):
        k=(1535-HZ)/(1536+d-HZ)
        for q in range(3):o[1536+d,:,q]=np.interp(512+(x-512)*k,x,r[:,q])*(1-.16*d/EX)+n[d]*2
    o[1536:1542,410:468]=[70,38,16];save(o,'sll',72)
if 'tisha' in WANT:
    a=load('tisha-objects');G=[['plate','egg','lentils','bread'],['apple','cushion','book','torch'],['leather','canvas','rubber']]
    for r,row in enumerate(G):
        y0,y1=[(40,345),(345,655),(655,1000)][r]
        for i,k in enumerate(row):
            x0,x1=([(30,425),(460,700),(755,1105),(1105,1500)],[(60,355),(395,740),(745,1125),(1130,1510)],[(30,490),(515,970),(1005,1500)])[r][i];c=key(a[y0:y1,x0:x1])
            if k=='lentils': # glass: the green behind it is the table
                R,Gr,B=c[...,0],c[...,1],c[...,2];g=Gr-np.maximum(R,B)>10;v=np.minimum(R,B)+18;c[...,:3]=np.where(g[...,None],np.stack([v,v+4,v+2],-1),c[...,:3]);c[...,3]=np.where(g&(c[...,3]>0),np.maximum(150,c[...,3]*.6),c[...,3])
            q,_,_=crop(c);save(q,'tb_'+k,82,min(230,q.shape[1]) if k not in('plate','cushion') else 330)
json.dump(M,open('art/meta.json','w'),separators=(',',':'))
