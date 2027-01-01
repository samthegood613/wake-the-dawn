"""The sheva brachot meal: a hall in the evening with thirty people in it, put together from paintings we have (Sam, 1 January 2027: "Sheva Brachot we
need 10 men remember? Much bigger meal, like 20 people or more"). Nobody painted this room. It stands in until one is painted whole.
  sv_room    the hall of originals/shabbat-third-meal-hall.png, made wider and emptied: the wall under its windows comes from the same hall by day
  sv_table   one long table, from the cloth, the plates, the glasses and the flowers of originals/sheva-brachot-table.png
  sv_fl, sv_fr  the two round tables at the front, with a family at each, from the same hall
  sv_up_*    the six men who come forward with the cup for the sheva brachot, standing, 640 high
  sv_case    Uncle Norman's suitcase
  sv_*       22 people from the waist up, each in the clothes they wore at the wedding. All are 422 high: 66% of somebody 640 tall,
             so that they can sit behind the cloth or stand up behind it. The Rabbi is art/rb_*.webp, as he is everywhere
src/items/sheva-table.js puts them in their places. Run from the project folder, after prep.py and the rest: python3 tools/prep_sheva_hall.py"""
import sys,json;sys.path.insert(0,'tools')
import numpy as np,cv2
from PIL import Image
from prep23 import key
M=json.load(open('art/meta.json'));FULL,CUT=640,422;tot=0
def save(n,im,q=86):
    global tot
    import os
    im.save(f'art/{n}.webp',quality=q,alpha_quality=90,method=6);M[n]=list(im.size);z=os.path.getsize(f'art/{n}.webp');tot+=z;print(n,im.size,z//1024,'KB')
def rgb(n):return Image.open(f'originals/{n}.png').convert('RGB')
def size(im,w,h):return im.convert('RGBa').resize((round(w),round(h)),Image.LANCZOS).convert('RGBA')
SHEET={'chuppah-guests':[1.03,.95,1],'wedding-party-formal':[1.03,.95,1],'wedding-witnesses':[1.03,.95,1],'wedding-family-formal':[.95,1,1.07]}  # the sheets were painted a little green, and one a little red
def warm(a):   # the lamps of the evening hall on everybody alike
    f=a.astype(float);f[...,:3]*=[1.0,.96,.91];return f.clip(0,255).astype('uint8')
K={}
def cut(f,box,off=(),whole=0):
    """somebody from a green sheet. off: parts left out, in the sheet's own pixels (a pole, a cup's hand), always on the side where a neighbour sits in front"""
    if f not in K:K[f]=key(f+'.png')
    a=K[f].copy()
    for p in off:cv2.fillPoly(al:=a[...,3].copy(),[np.array(p)],0);a[...,3]=al
    x0,y0,x1,y1=box;c=a[y0:y1,x0:x1]
    n,l,s,_=cv2.connectedComponentsWithStats((c[...,3]>60).astype('uint8'),connectivity=8);k=1+int(np.argmax(s[1:,4]));c=c.copy();c[cv2.dilate((l==k).astype('uint8'),np.ones((3,3)))==0,3]=0;c[...,:3]=(c[...,:3]*np.array(SHEET.get(f,(1,1,1)))).clip(0,255)
    return Image.fromarray(c)
def person(n,im,tall=FULL,top=0):
    k=tall/im.height;i=size(im,im.width*k,tall);c=Image.new('RGBA',(i.width,CUT),(0,0,0,0));c.paste(i,(0,FULL-tall));save('sv_'+n,Image.fromarray(warm(np.array(c))),84)

def people():
    NO=lambda x:[[(x-95,100),(x,100),(x,724),(x-95,724)]]   # the arm with the glass, which the neighbour sits in front of
    G,B,F,P,R='chuppah-guests','wedding-bracha-guests','wedding-family-formal','wedding-friends-formal','wedding-party-formal'
    person('mumr',cut(G,(105,5,283,494)),625);person('dadr',cut(G,(396,7,545,494)))
    person('mumd',cut(G,(652,5,852,492)),625);person('dadd',cut(B,(752,20,1072,709),NO(836)))
    person('gran',cut(R,(1125,2,1303,516)),600);person('gold',cut(R,(1119,517,1299,1024)),612)
    person('teal',cut(R,(242,514,395,1024)))
    person('bro',cut(P,(174,518,344,1024)));person('leah',cut(P,(1156,522,1365,1020)),612);person('pink',cut(P,(660,522,863,1021)),612)
    person('noa',cut(P,(100,14,382,502),[[(100,0),(183,0),(183,112),(176,140),(178,175),(100,190)]]),620)
    person('ezra',cut(P,(677,10,843,503)))
    person('chaz',cut('wedding-witnesses',(906,33,1252,998)),632)
    person('old',cut(F,(222,7,418,722)),625);person('green',cut(F,(684,13,937,717)),618);person('card',cut(F,(1171,27,1426,719)),590)
    person('moust',cut(G,(1176,516,1382,1018),[[(1170,500),(1250,500),(1250,640),(1246,1024),(1170,1024)]]))
    person('norm',cut(B,(1094,44,1411,709),NO(1160)),625);person('bow',cut(B,(424,39,730,709),NO(504)),620)
    # the men who come forward with the cup, in their right hand, so they are never turned round. Rachel's dad has no painting with one, so his head is on a suit like his own
    for n,x in(('ezra',(1440,20,1775,709)),('chaz',(1795,28,2125,709)),('norm',(1094,44,1411,709)),('bow',(424,39,730,709)),('dadd',(752,20,1072,709))):c=cut(B,x);save('sv_up_'+n,Image.fromarray(warm(np.array(size(c,c.width*FULL/c.height,FULL)))),84)
    b=cut(B,(1440,20,1775,709));b=np.array(size(b,b.width*FULL/b.height,FULL));h=cut(G,(396,7,545,494));h=np.array(size(h,h.width*FULL/h.height,FULL))
    t=lambda q:[(x/3,y/3) for x,y in q];b[...,3]=(b[...,3]*(1-poly(b.shape[:2],t([(200,0),(700,0),(700,300),(505,335),(490,348),(471,381),(440,366),(357,316),(345,318),(335,318),(200,330)]),.6))).astype('uint8')
    h[...,3]=(h[...,3]*poly(h.shape[:2],t([(0,0),(600,0),(600,290),(376,312),(376,345),(345,378),(300,350),(236,315),(236,285),(0,300)]),.5)).astype('uint8');c=Image.new('RGBA',(b.shape[1],FULL),(0,0,0,0));c.alpha_composite(Image.fromarray(h),(42,6));c.alpha_composite(Image.fromarray(b));save('sv_up_dadr',Image.fromarray(warm(np.array(c))),84)
    bride();groom()
def poly(shape,pts,soft=.8):
    m=np.zeros(shape,'uint8');cv2.fillPoly(m,[np.array(pts,'int32')],255);return cv2.GaussianBlur(m,(0,0),soft)/255.
def bride():
    """her hair is covered now, and she has a dress for the week: the knitted hat of rachel-married-hat.png over the dress of rachel-shabbat-clothes.png"""
    d=np.array(cut('rachel-shabbat-clothes',(293,4,474,501))).astype(float);h=np.array(cut('rachel-married-hat',(186,8,307,386)))
    r,g,b=d[...,0],d[...,1],d[...,2];skin=((r>150)&(r-b>35)&(g>95)).astype('float32');skin=cv2.GaussianBlur(skin,(0,0),1)[...,None];d[...,:3]=np.where(skin>0,d[...,:3]*(1-skin)+np.clip(d[...,:3]*[1.0,1.06,.99],0,255)*skin,d[...,:3])
    d[...,3]*=1-poly(d.shape[:2],[(0,0),(181,0),(181,90),(126,96),(113,93),(104,84),(76,84),(69,94),(50,97),(0,90)],.7)
    k=1.07;h=np.array(size(Image.fromarray(h),h.shape[1]*k,h.shape[0]*k)).astype(float);h[...,3]*=poly(h.shape[:2],[(0,0),(130,0),(130,82),(74,82),(73,90),(70,99),(58,99),(52,90),(50,82),(0,82)],1.4)
    c=Image.new('RGBA',(181,497),(0,0,0,0));c.alpha_composite(Image.fromarray(d.clip(0,255).astype('uint8')));c.alpha_composite(Image.fromarray(h.astype('uint8')),(24,1));person('bride',c.crop((18,0,181,497)),640)
def groom():
    """he sat in the lifted chair with one hand on his kippah. That sleeve is turned over from the other side, and his face is from daniel-shabbat-clothes.png"""
    g=np.array(cut('wedding-chairs',(1276,11,1645,718)));h=np.array(cut('daniel-shabbat-clothes',(155,11,405,870)));X=201
    g[...,3]=(g[...,3]*(1-poly(g.shape[:2],[(345,150),(304,150),(312,200),(321,240),(325,300),(333,350),(341,400),(369,400),(369,150)],.6))*(1-poly(g.shape[:2],[(150,0),(369,0),(369,128),(230,128),(226,134),(214,143),(201,148),(150,148)],.6))).astype('uint8')
    R=g[:,X:X+168];L=R[:,::-1].copy();x0,x1,y0,y1=168-88,168-38,202,246;e=poly((y1-y0,x1-x0),[(4,4),(x1-x0-4,4),(x1-x0-4,y1-y0-4),(4,y1-y0-4)],2.5)[...,None]
    L[y0:y1,x0:x1,:3]=(L[y0:y1,x0:x1,:3]*(1-e)+L[y0+44:y1+44,x0:x1,:3]*e).astype('uint8');b=Image.fromarray(np.hstack([L,R]))
    k=1.06;h[...,3]=(h[...,3]*poly(h.shape[:2],[(0,0),(250,0),(250,132),(165,132),(146,136),(146,150),(108,150),(106,136),(86,132),(0,132)],.8)).astype('uint8');h=size(Image.fromarray(h),h.shape[1]*k,h.shape[0]*k)
    c=Image.new('RGBA',b.size,(0,0,0,0));c.alpha_composite(h,(168-round(126*k),0));a=np.array(b);c.alpha_composite(Image.fromarray(a));f=np.array(h);f[...,3]=(f[...,3]*poly(f.shape[:2],[(0,0),(265,0),(265,140),(175,138),(160,142),(147,149),(134,151),(120,149),(106,142),(92,138),(0,140)],.8)).astype('uint8');c.alpha_composite(Image.fromarray(f),(168-round(126*k),0))
    K=.69;c=size(c,c.width*K,c.height*K).crop((0,0,round(c.width*K),330));save('sv_groom',Image.fromarray(warm(np.array(c))),86)
W,H,UP,Q=2740,1690,200,1.35   # the scene, how much ceiling is added over the painting, and how big a pixel of the painting is in it
rg=np.random.default_rng(5)
def grain(h,w,sx,sy,k):g=cv2.GaussianBlur(rg.normal(0,1,(h,w)).astype('float32'),(0,0),sigmaX=sx,sigmaY=sy);return (g/g.std()*k)[...,None]
def tiled(a,h,w):
    """a patch, turned over and over, so that no edge shows"""
    a=np.hstack([a,a[:,::-1]]);a=np.hstack([a]*(w//a.shape[1]+1))[:,:w];a=np.vstack([a,a[::-1]]);return np.vstack([a]*(h//a.shape[0]+1))[:h]
def room():
    t=np.array(rgb('shabbat-third-meal-hall')).astype(float);d=np.array(rgb('shabbat-kiddush-hall')).astype(float);w0=1536
    # the wall and the windows go on down to the sill, behind where the people were
    hi=328;col=np.median(t[312:328],0);e=t.copy();wall=np.repeat(col[None],110,0)+grain(110,w0,1.6,1.6,2.4)
    tree=tiled(t[349:398,420:449],110,w0);glass=np.zeros(w0,bool)
    for x0,x1 in((69,137),(223,269),(350,467),(503,1034),(1070,1188),(1267,1313),(1399,1467)):glass[x0:x1]=1
    frame=cv2.dilate((col.max(1)<34).astype('uint8')[None],np.ones((1,1)))[0]>0
    low=np.where((glass&~frame)[None,:,None],tree,wall)
    y=np.arange(hi,hi+110);f=np.clip((y-hi)/5,0,1)[:,None,None];f=np.where(((np.arange(w0)>=503)&(np.arange(w0)<1034))[None,:,None],np.clip((y[:,None,None]-384)/12,0,1),f)
    e[hi:hi+110]=e[hi:hi+110]*(1-f)+low*f
    # the sill, the low wall and the skirting, from the same hall by day, in the evening's light
    e=e[:426]
    # a stretch of plain wall with one more lamp, at each side, so that the hall is as wide as the table is long
    add=round((W/Q-w0)/2);X=345;L=np.median(e[:,338:347],1);L[44:]=cv2.GaussianBlur(L[44:],(0,0),sigmaX=.1,sigmaY=14);P=np.repeat(L[:,None],add,1)+grain(426,add,1.6,1.6,2.6)
    lamp=e[:,285:346];m=np.ones(61);m[:14]=np.r_[np.zeros(6),np.linspace(0,1,8)];m[-12:]=np.linspace(1,0,12);m=m[None,:,None];c=(add-61)//2;P[:,c:c+61]=P[:,c:c+61]*(1-m)+lamp*m
    e=np.hstack([e[:,:X],P,e[:,X:w0-X],P[:,::-1],e[:,w0-X:]]);wd=e.shape[1]
    g=np.median(t[120:300,474:498],(0,1))/np.median(d[120:300,474:498],(0,1));sill=tiled(d[426:496,704:830],70,wd)*g;sill[11:]+=grain(59,wd,1.6,1.6,2)
    # the boards, the right way up in front of the table. Behind it they are turned over, and the cloth hides where the two meet
    n=round((H-UP)/Q)+1-496;b=t[806:1020,548:998];fl=tiled(b,214,wd);fl=np.vstack([fl[::-1]]*3+[fl])[-n:];fl*=np.linspace(.84,1,n)[:,None,None];fl[:10]*=np.linspace(.7,1,10)[:,None,None]
    e=np.vstack([e,sill,fl])
    # the ceiling, from the wedding hall
    up=round(UP/Q);k=e.shape[1]/1024;c=rgb('wedding-hall');c=np.array(c.resize((e.shape[1],round(1536*k)),Image.LANCZOS)).astype(float);r=round(264*k);c=c[r-up:r+14]*.8
    o=np.vstack([np.zeros((up,e.shape[1],3)),e]);a=np.ones(up+14);a[up-4:]=np.linspace(1,0,18);o[:up+14]=c*a[:,None,None]+o[:up+14]*(1-a[:,None,None])
    o=Image.fromarray(o.clip(0,255).astype('uint8')).crop((0,0,o.shape[1],round(H/Q)));save('sv_room',o.resize((1700,round(1700*H/W)),Image.LANCZOS),78)
def fronts():
    """the two front tables are the same in the hall by day and in the evening, so whatever is the same in both is them, and not what is behind them"""
    t=rgb('shabbat-third-meal-hall');d=np.array(rgb('shabbat-kiddush-hall')).astype(int);a=np.array(t).astype(int);df=cv2.GaussianBlur(np.abs(a-d).max(2).astype('float32'),(0,0),1)
    # touched up by hand, in the cut-out's own pixels: what is left of the men and the chairs behind, and what the cut took away that is theirs
    FIX={'fl':([[(0,0),(80,40),(72,66),(58,77),(50,92),(43,118),(43,148),(48,158),(30,168),(0,198)],[(437,252),(474,258),(471,288),(481,300),(470,314),(463,342),(452,305)]],[[(62,148),(118,196),(118,214),(54,166)]]),
     'fr':([[(416,222),(460,222),(460,342),(445,334),(437,292),(423,262)],[(640,40),(720,40),(720,168),(692,153),(673,147),(677,126),(680,108),(679,90),(669,68),(652,54)]],[[(408,372),(419,333),(450,322),(482,335),(486,362),(504,364),(500,380),(412,382)],[(592,163),(570,172),(530,189),(512,240),(507,304),(580,304)]])}
    for n,x0,x1,pts in(('fl',0,580,[(0,622),(20,548),(64,538),(122,560),(130,610),(106,660),(140,642),(190,655),(196,585),(240,570),(290,600),(285,655),(330,690),(345,650),(380,630),(440,655),(452,700),(505,715),(505,800),(590,806),(590,1030),(0,1030)]),
      ('fr',950,1536,[(1014,735),(1035,705),(1060,700),(1090,640),(1130,610),(1175,595),(1215,600),(1245,565),(1300,575),(1335,640),(1350,765),(1375,770),(1380,690),(1420,640),(1425,590),(1440,545),(1510,535),(1536,600),(1536,1030),(940,1030),(940,806),(1012,800)])):
        box=poly(df.shape,pts,1)>.5;fg=(df<20)&box;gc=np.where(~box,cv2.GC_BGD,np.where(cv2.erode(cv2.morphologyEx(fg.astype('uint8'),cv2.MORPH_OPEN,np.ones((5,5))),np.ones((5,5)))>0,cv2.GC_FGD,np.where(df>70,cv2.GC_PR_BGD,cv2.GC_PR_FGD))).astype('uint8')
        gc[790:][box[790:]]=cv2.GC_FGD;c=np.array(t)[:,:,::-1][500:1024,x0:x1].copy();g=gc[500:1024,x0:x1].copy();cv2.grabCut(c,g,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
        m=((g==1)|(g==3)).astype('uint8');m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3)));k,l,st,_=cv2.connectedComponentsWithStats(m);m=(l==1+np.argmax(st[1:,4])).astype('uint8')
        h,l,st,_=cv2.connectedComponentsWithStats(1-m);
        for i in range(1,h):
            if st[i,4]<500:m[l==i]=1
        for v,L in enumerate(FIX[n]):
            for q in L:cv2.fillPoly(m,[(np.array(q)/Q+(58 if n=='fr' else 0,0)).round().astype('int32')],v)
        al=cv2.GaussianBlur(m*255.,(0,0),.8);ys=np.arange(500,1024)[:,None];side=np.clip((x1-6-np.arange(x0,x1))/62,0,1) if x0==0 else np.clip((np.arange(x0,x1)-x0-6)/52,0,1);al=np.where(ys>790,al*side[None],al)
        i=Image.fromarray(np.dstack([np.array(t)[500:1024,x0:x1],al]).astype('uint8'));save('sv_'+n,size(i,i.width*Q,i.height*Q),84)
TX,TY,TW,TH,DEEP=0,1000,2740,440,125   # the long table in the scene, and how deep its top is
def thing(im,tol):
    """something that stands on the cloth, by its ink line: whatever isn't cloth colour, with its holes filled"""
    a=np.array(im).astype(int);e=a[a.min(2)>150];m=(np.abs(a-np.median(e,0)).max(2)>tol).astype('uint8')
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,3)));m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3)));k,l,st,_=cv2.connectedComponentsWithStats(m);m=(l==1+np.argmax(st[1:,4])).astype('uint8')
    k,l,st,_=cv2.connectedComponentsWithStats(1-m);o=set(np.r_[l[0],l[-1],l[:,0],l[:,-1]])-{0};m=1-np.isin(l,list(o)).astype('uint8')
    b=np.zeros_like(m);cv2.ellipse(b,(67,118),(36,34),0,0,360,1,-1);b[:92]=1;m=m*b;m|=(b>0)&(np.arange(m.shape[0])[:,None]>=98)   # below the flowers, the round vase
    return Image.fromarray(np.dstack([a,cv2.GaussianBlur(m*255.,(0,0),.7)]).astype('uint8'))
def table():
    t=np.array(rgb('sheva-brachot-table')).astype(float);o=lambda x0,y0,x1,y1:t[480+y0:480+y1,150+x0:150+x1]
    top=np.array(Image.fromarray(tiled(o(260,414,640,531),117,TW).astype('uint8')).resize((TW,DEEP))).astype(float)
    drop=tiled(o(250,531,670,822),291,TW);drop=np.array(Image.fromarray(drop.astype('uint8')).resize((TW,round(291*.97)))).astype(float)
    c=np.vstack([top,drop]);h=c.shape[0];r,g,b=c[...,0],c[...,1],c[...,2];floor=((r-b>58)|(r<120)).astype('uint8');floor[:DEEP+190]=0
    # the hem: in each column, the first row that is floor
    hem=np.where(floor.any(0),floor.argmax(0),h);hem=cv2.medianBlur(hem.astype('float32')[None],5)[0];al=(np.arange(h)[:,None]<hem[None]).astype(float)
    x=np.arange(TW);y=np.arange(h)[:,None];al=cv2.GaussianBlur(al.astype('float32'),(0,0),.8)
    ink=al-cv2.erode(al,np.ones((3,3)));c=c*(1-.55*ink[...,None])*[1,.945,.85];c[:5]*=np.linspace(.72,1,5)[:,None,None]
    i=Image.fromarray(np.dstack([c.clip(0,255),al*255]).astype('uint8'));C=Image.new('RGBA',(TW,TH+110),(0,0,0,0));U=110;C.alpha_composite(i,(0,U))
    warmed=lambda im:Image.fromarray(warm(np.array(im)))
    vase=warmed(thing(Image.fromarray(o(388,254,537,408).astype('uint8')),30));pl=o(560,196,604,236).copy();pl=np.hstack([pl,pl[:,::-1]])
    pl=np.dstack([pl,poly(pl.shape[:2],[(44+41*np.cos(q),20+17*np.sin(q)) for q in np.linspace(0,6.283,60)],.8)*255]).astype('uint8');pl=warmed(Image.fromarray(pl))
    gl=o(534,240,590,314);gl=warmed(Image.fromarray(np.dstack([gl,poly(gl.shape[:2],[(6,12),(27,6),(49,12),(51,40),(44,68),(27,71),(12,68),(5,40)],.8)*255]).astype('uint8')))
    def on(im,x,y,w,shade=1):
        h=im.height*w/im.width;e=Image.fromarray(np.zeros((1,1,4),'uint8'))
        if shade:s=np.zeros((60,round(w*1.3),4),'uint8');s[...,:3]=(58,32,16);m=np.zeros(s.shape[:2],'uint8');cv2.ellipse(m,(s.shape[1]//2,30),(round(w*.46),round(max(5,w*.09))),0,0,360,80,-1);s[...,3]=cv2.GaussianBlur(m,(0,0),3);C.alpha_composite(Image.fromarray(s),(round(x-s.shape[1]/2),round(U+y-36)))
        C.alpha_composite(size(im,w,h),(round(x-w/2),round(U+y-h)))
    for x in SEATS:on(pl,x-TX,47,92,0)
    for x in SEATS:on(gl,x-TX+50,52,40)
    A=lambda n:Image.open(f'art/{n}.webp').convert('RGBA');F=lambda b:warmed(cut('wedding-food',b))
    chal,past,sush,sal=F((824,598,1209,885)),F((603,113,990,436)),F((113,116,514,449)),A('ml_salad')
    for x,im,w in((330,past,120),(545,sal,118),(790,chal,140),(906,sush,118),(1790,sal,118),(2045,past,120),(2378,chal,140),(2500,sush,118)):on(im,x-TX,112,w)
    for x in(215,670,1012,1690,2150):on(vase,x-TX,104,112)
    save('sv_table',C,82);save('sv_past',size(past,240,240*past.height/past.width),84)
    k=np.array(rgb('sheva-brachot-table'))[884:1206,78:262]
    al=poly(k.shape[:2],[(12,66),(18,48),(64,42),(70,20),(82,8),(128,8),(142,18),(148,48),(172,54),(177,64),(171,72),(157,110),(143,170),(132,235),(121,300),(112,312),(20,280),(10,268)],.8)*(1-poly(k.shape[:2],[(86,28),(126,24),(130,42),(84,44)],.8));save('sv_case',Image.fromarray(warm(np.dstack([k,al*255]).astype('uint8'))),86)
GAP,STEP=146,116
SEATS=[W/2+(-1 if i<11 else 1)*(GAP/2+STEP*((10-i) if i<11 else i-11)) for i in range(22)]
if __name__=='__main__':
    room();people();fronts();table();json.dump(M,open('art/meta.json','w'),separators=(',',':'));print(tot//1024,'KB')
