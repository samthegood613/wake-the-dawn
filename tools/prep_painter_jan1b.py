"""Painter's pictures of 1 January 2027, night: the week before Pesach close up (foil counters, the pot with the cutlery going in, my car's seat in
Daniel's red and Rachel's pink, the floorboards, the dishes), the garden of the shul with its children and the young fig, a grown fig tree,
and the man who blows the shofar on a weekday in Elul. Run from the project folder."""
import json,sys
sys.path.insert(0,'tools')
import cv2
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
M=json.load(open('art/meta.json'))
O=lambda f:np.array(Image.open(f'originals/{f}.png').convert('RGB'))
def put(a,n,w=None,q=80):
    i=a if isinstance(a,Image.Image) else Image.fromarray(np.clip(a,0,255).astype('uint8'))
    if w:i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS)
    i.save(f'art/{n}.webp',quality=q,method=6);M[n]=list(i.size);print(n,i.size)
def key(f):
    """the green taken out: how much of each pixel is paint, and the green that shone into it taken off"""
    a=O(f).astype(float);r,g,b=a[...,0],a[...,1],a[...,2];k=g-np.maximum(r,b)
    al=np.clip(1-(k-70)/120,0,1);e=nd.minimum_filter(al,7)<.99
    a[...,1]=np.where(e,np.minimum(g,np.maximum(r,b)*1.0+4),g)
    return np.dstack([a,al*255]),e
def soil(a,y0=0):
    """no green left in the soil"""
    b=a.copy();b[y0:,:,1]=np.minimum(b[y0:,:,1],b[y0:,:,0]*.78+4);b[y0:,:,:3]*=[.86,.8,.8];return b
def box(a,x0,y0,x1,y1,near=2):
    """the biggest thing inside this part of the sheet, and nothing of its neighbours"""
    c=a[y0:y1,x0:x1].copy();l,n=nd.label(nd.binary_dilation(c[...,3]>60,iterations=near) if near else c[...,3]>60);s=nd.sum(np.ones_like(l),l,range(1,n+1));k=l==1+int(np.argmax(s));c[...,3]*=k
    y,x=np.where(c[...,3]>60);return c[y.min():y.max()+1,x.min():x.max()+1]
def poly(shape,P,soft=0):
    m=Image.new('L',(shape[1],shape[0]));ImageDraw.Draw(m).polygon([tuple(p) for p in P],fill=255);m=np.array(m)/255.
    return cv2.GaussianBlur(m,(0,0),soft) if soft else m
# ---- the week before Pesach ----
put(O('chametz-floorboards'),'bp_floor',840)
# my car: only the green bodywork changes. The gardens in its windows stay as they are
c=O('chametz-car');h=cv2.cvtColor(c,cv2.COLOR_RGB2HSV).astype(int);g=(h[...,0]>25)&(h[...,0]<105)&(h[...,1]>24)
for P in([(86,0),(262,0),(205,96),(84,98)],[(402,150),(414,70),(452,8),(470,0),(742,0),(742,222),(450,212),(408,185)],[(764,0),(1064,0),(1162,140),(1168,178),(1118,212),(1030,432),(868,436),(832,292),(802,246),(764,232)],[(1112,0),(1254,0),(1254,160),(1214,160)]):g&=poly(c.shape,P)<.5
g[:,1172:]=0;g[560:,300:]=0
m=cv2.morphologyEx(g.astype('uint8'),cv2.MORPH_OPEN,np.ones((3,3)));m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((15,15)));m=cv2.GaussianBlur(m.astype(float),(0,0),1.2)[...,None]
L=c@np.array([.3,.59,.11])
for n,t in(('m',(176,50,40)),('w',(226,128,150))):
    q=np.clip(L/92,0,2.3)[...,None];v=np.array(t)*np.minimum(q,1)+(255-np.array(t))*np.clip((q-1)/1.6,0,1)*.75
    put(c*(1-m)+v*m,'bp_car_'+n,840)
# the pot: the tongs with their fork by themselves, and the pot without them, so that the fork can go down into the water
p=O('pesach-cutlery').astype(float);H,W=p.shape[:2]
T=[(1024,-5),(1012,0),(945,65),(938,95),(850,145),(757,235),(735,262),(670,283),(600,343),(545,418),(527,470),(535,502),(553,507),(535,570),(485,660),(433,706),(404,760),(352,862),(358,870),(372,862),(378,882),(386,882),(400,874),(400,893),(425,900),(436,896),(497,790),(513,768),(521,740),(516,680),(566,570),(593,529),(610,534),(650,530),(716,480),(752,440),(806,360),(819,325),(950,185),(1030,96)]
hole=[(772,287),(925,140),(918,155),(795,290),(775,312)]
t=cv2.dilate(poly(p.shape,T),np.ones((9,9)))*(p[...,0]-p[...,2]<58);t=(poly(p.shape,T)*(1-poly(p.shape,hole))>.5)|(nd.binary_opening(t>.5,iterations=1)&(poly(p.shape,hole)<.5)&(np.arange(H)[:,None]<500));l,_=nd.label(nd.binary_opening(t,iterations=2));t=l==np.bincount(l.ravel())[1:].argmax()+1;a=cv2.GaussianBlur(t.astype(float),(0,0),.9)
put(np.dstack([p,a*255])[:,340:],'bp_tong',round(684*900/1024))
# the same fork by itself, upright
F=[(x+150,y) for x,y in((413,500),(425,470),(440,430),(465,375),(490,332),(518,314),(542,322),(551,345),(545,365),(528,385),(500,420),(480,450),(455,480),(443,505),(441,527),(415,570),(365,680),(370,740),(362,768),(345,790),(290,892),(250,892),(203,864),(255,760),(285,705),(335,660),(385,570))]
i=Image.fromarray(np.dstack([p,poly(p.shape,F,1)*255]).clip(0,255).astype('uint8')).rotate(25,Image.BICUBIC,expand=True);put(i.crop(i.getchannel('A').point(lambda v:255*(v>60)).getbbox()),'bp_fork',70,86)
sx=np.zeros((H,W),'float32');sy=np.tile(np.arange(H,dtype='float32')[:,None],(1,W));x=np.arange(W,dtype='float32')
sx[:]=np.where(x<502,x-222,np.where(x<724,x-444,280+(x-724)*222/200))   # the tiles: from farther left, whole tiles over
rim=1014-x   # the back of the pot: its other side, turned round
y0,y1=438,532
tile=cv2.remap(p.astype('float32'),np.clip(sx,0,W-1),sy,cv2.INTER_LINEAR);left=cv2.remap(p.astype('float32'),np.tile(rim,(H,1)),sy,cv2.INTER_LINEAR);wat=cv2.remap(p.astype('float32'),np.tile(x+185,(H,1)).astype('float32'),sy,cv2.INTER_LINEAR)
# where each one is used. The rim of the pot is a bow: above it are tiles
bow=414+45*(np.abs(x-507)/263)**2.6;up=(np.arange(H)[:,None]<bow[None]).astype(float);dn=(np.arange(H)[:,None]>np.where(x>545,604,y1)[None]).astype(float)
up=cv2.GaussianBlur(up,(0,0),1);dn=cv2.GaussianBlur(dn,(0,0),4)
low=lambda v,s:cv2.GaussianBlur(v.astype('float32'),(0,0),s)
k=cv2.dilate(poly(p.shape,T),np.ones((33,33)))
q=cv2.inpaint(cv2.resize(p.astype('uint8'),(W//4,H//4),interpolation=cv2.INTER_AREA),(cv2.resize(k,(W//4,H//4),interpolation=cv2.INTER_AREA)>.02).astype('uint8'),6,cv2.INPAINT_TELEA);q=low(cv2.resize(q,(W,H),interpolation=cv2.INTER_CUBIC),12)
tile=q+(tile-low(tile,12))
s=(tile*up[...,None]+left*(1-up[...,None]))*(1-dn[...,None])+wat*dn[...,None]
k=cv2.GaussianBlur(k,(0,0),3)[...,None];put(p*(1-k)+s*k,'bp_pot0',900)
# thick foil on the counter of the sink in bp_sink: the foil of the painting, laid in the same slant, and carried on to the left
f=O('pesach-foil-counters').astype('float32');y,x=np.mgrid[0:76,0:160];w=np.clip(np.minimum(np.minimum(x,159-x),75-y)/12,0,1)[...,None];f[660:736,420:580]=f[660:736,420:580]*(1-w)+f[660:736,600:760]*w
S=np.array(Image.open('art/bp_sink.webp').convert('RGB'));sh,sw=S.shape[:2];z=1100/660
A=np.array([[.74442,0,337.56],[0,.74442,0],[0,0,1]]);src=np.array([(948,322),(1231,322),(1272,500),(908,500)])-[660,0];dst=np.array([(250,322),(612,322),(654,537),(208,537)])
G=cv2.getPerspectiveTransform((src*z).astype('float32'),(dst*z).astype('float32'))@A
fo=cv2.warpPerspective(f,G,(sw,sh));Y=np.tile(np.arange(sh,dtype='float32')[:,None],(1,sw));Y=np.where(Y>540*z,540*z+(Y-540*z)*(585-540)/(603-540),Y).astype('float32');fo=cv2.remap(fo,np.tile(np.arange(sw,dtype='float32'),(sh,1)),Y,cv2.INTER_LINEAR);ok=cv2.warpPerspective(np.ones(f.shape[:2],'float32'),G,(sw,sh))
st=f[676:1172,0:104];st=np.hstack([st,st[:,::-1]]);top,bot=round(300*z),round(603*z);st=cv2.resize(st,(round(250*z),bot-top))
# the front edge of the foil runs on under the piece on the left too
L2=np.zeros_like(fo);L2[top:bot,:st.shape[1]]=st
e0=round(572*z);seg=fo[e0:bot,round(262*z):round(262*z)+250*2];L2[e0:bot,:st.shape[1]]=cv2.resize(np.hstack([seg,seg[:,::-1]])[:,:st.shape[1]],(st.shape[1],bot-e0))
w=np.clip((np.arange(sw)-round(212*z))/18,0,1)[None]*ok;w=cv2.GaussianBlur(w.astype('float32'),(0,0),3)[...,None];fo=fo*w+L2*(1-w)
m=poly(S.shape,[(0,round(300*z)),(sw,round(300*z)),(sw,round(603*z)),(0,round(603*z))])
rim=cv2.getPerspectiveTransform((src*z).astype('float32'),(dst*z).astype('float32'))
r=Image.new('L',(sw,sh));D=ImageDraw.Draw(r);D.polygon([(q*z,w*z) for q,w in((256,320),(606,320),(617,330),(656,522),(648,538),(214,538),(206,522),(244,332))],fill=255);D.ellipse([407*z,296*z,447*z,324*z],fill=255);D.rectangle([409*z,290*z,446*z,314*z],fill=255)
m=cv2.GaussianBlur(m*(1-np.array(r)/255.),(0,0),1);yy=slice(round(296*z),round(606*z));put(np.dstack([fo,m*255])[yy],'bp_foilc',None,82);print('foil at',yy)
# the dishes
a=key('chametz-dishes')[0];put(box(a,60,90,720,450),'bp_clay',360,84);put(box(a,840,20,1480,460),'bp_pan',380,84)
g=O('chametz-dishes').astype(float)[530:960,220:560];k=np.clip(g[...,1]-np.maximum(g[...,0],g[...,2]),0,255);al=np.clip(1-k/250,0,1);al[al<.06]=0
u=np.clip(al,.15,1)[...,None];v=np.clip((g-(1-al[...,None])*np.array([0,250,0]))/u,0,255);v[...,1]=np.minimum(v[...,1],np.maximum(v[...,0],v[...,2])+4)
al=np.where(nd.binary_fill_holes(al>.5),np.maximum(al,.3),al);v=np.where((al<.45)[...,None],v*.5+np.array([232,243,244])*.5,v);y,x=np.where(al>.25);put(np.dstack([v,al*255])[y.min():y.max()+1,x.min():x.max()+1],'bp_glass',220,86)
# ---- Tu Bishvat ----
put(O('shul-garden'),'tu_gard',900)
a=key('tu-bishvat-children')[0]
for n,b in(('tu_k0',(20,140,350,930)),('tu_k1',(280,90,612,900)),('tu_k2',(590,60,880,870)),('tu_k3',(900,110,1250,900)),('tu_k4',(1180,140,1536,930))):
    c=box(a,*b,near=0);put(c,n,round(c.shape[1]*400/c.shape[0]),84)
put(soil(box(a,560,1000-190,920,1000)),'tu_hole',300,84)
a=key('fig-sapling')[0];a[590:,560:]=soil(a[590:,560:])
b=box(a,40,30,520,710);put(b,'fs_ball',360,84);tip=np.where(a[30:710,40:520,3]>60)[0].min()+30
b=box(a,40,30,520,710);put(b[:524-tip],'fs_top',360,84);print('ball',b.shape,'stem at',282-(np.where(a[30:710,40:520,3]>60)[1].min()+40))
# a bit of string was left in the air beside the top leaf: the same leaf from the first one goes over it
q=cv2.matchTemplate(a[20:200,1340:1560,:3].astype('float32'),a[50:150,200:350,:3].astype('float32'),cv2.TM_SQDIFF);_,_,(dx,dy),_=cv2.minMaxLoc(q);dx+=1140;dy+=-30;print('leaf moved',dx,dy)
c=a[85-dy:168-dy,1535-dx:1590-dx].copy();a[85:168,1535:1590]=c
b=box(a,1225,20,1740,700);put(b,'fs_tied',360,84)
put(box(a,1860,20,2110,700),'fs_spade',130,84)
put(box(a,178,40,404,198,near=0),'fs_leaf',150,84)
# the heap of soil with nothing in it. And its front by itself, which goes before the stem
c=a[570:690,585:935].copy();h=poly(c.shape,[(160,-40),(236,-40),(222,30),(212,40),(172,40),(163,32)],1.2)[...,None]
q=c.copy();q[10:44,150:245]=c[46:80,150:245];q[:12,:,:3]=q[:12,:,:3]*.45;q[:8]=0;c=c*(1-h)+q*h;put(c,'fs_heap',None,86)
lip=c.copy();lip[...,3]*=poly(c.shape,[(-5,62),(120,45),(150,40),(163,34),(180,38),(192,35),(212,33),(232,36),(260,50),(360,70),(360,130),(-5,130)],1);put(lip,'fs_lip',None,86)
# a grown fig tree. Its three figs are left out, because in the game each fig comes in its own month: leaves of the same tree hang there
a=key('fig-tree')[0]
g=a*poly(a.shape,[(x/4+140,y/4+480) for x,y in((556,296),(612,296),(644,366),(704,438),(722,530),(694,624),(622,690),(545,709),(468,690),(400,624),(380,540),(395,468),(456,398),(526,348))],1)[...,None]**np.array([0,0,0,1]);put(box(g,200,520,360,680),'fu_green',110,86)
q=np.zeros(a.shape[:2],bool)
for Y,X in((slice(375,562),slice(570,730)),(slice(545,724),slice(878,1032)),(slice(545,660),slice(232,322))):
    v=a[Y,X,:3];q[Y,X]=(v[...,0]>v[...,1]-(30 if X.start==232 else 4))&(a[Y,X,3]>60)
q=nd.binary_closing(q,iterations=5);l=a[...,:3]@np.array([.3,.59,.11]);a[nd.binary_dilation(q,iterations=4)]=0
hang=a*poly(a.shape,[(764,806),(772,748),(812,732),(820,702),(848,694),(880,704),(905,738),(945,722),(962,722),(1012,752),(1026,780),(1020,838),(970,838),(962,886),(896,928),(856,892),(846,822),(778,850)],1)[...,None]**np.array([0,0,0,1]);hang=box(hang,740,680,1040,930)
t=Image.fromarray(a.clip(0,255).astype('uint8'));hi=Image.fromarray(hang.clip(0,255).astype('uint8'))
for x,y,r,w,fl in((628,395,-8,170,1),(540,360,6,205,0),(905,560,-10,170,0),(835,535,6,190,1),(212,520,6,140,0)):
    i=hi.resize((w,round(hi.height*w/hi.width)),Image.LANCZOS);i=i.transpose(Image.FLIP_LEFT_RIGHT) if fl else i;i=i.rotate(r,Image.BICUBIC,expand=True);t.alpha_composite(i,(x,y))
b=t.getbbox();print('tree',b);put(t.resize((900,900),Image.LANCZOS),'ft_tree',None,84)
k=np.array(t);k[:840,:,3]=0;k[:,:480,3]=0;k[:,720:,3]=0;k[:870,:545,3]=0;y,x=np.where(k[...,3]>60);put(k[y.min():y.max()+1,x.min():x.max()+1],'ft_trunk',180,86);print('trunk',x.min(),y.min(),x.max(),y.max())
# ---- Elul ----
a=key('shofar-bimah-b')[0];put(box(a,220,30,620,960),'sho_f',340,84);put(box(a,880,30,1360,960),'sho_s',410,84)
json.dump(M,open('art/meta.json','w'))
