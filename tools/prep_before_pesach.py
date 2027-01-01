"""The week before Pesach: the places to search, the foods, the fire, the closed cupboard and the kitchen, from Painter's thirteen pictures
(originals/chametz-*.png, pesach-*.png and kashering-things.png). Run from the root. Some of them are also needed in a second state, which is made
here out of the same painting: the hob without its grates, the oven with its door up, the cupboard empty, and its doors before the tape is on."""
import sys,json,numpy as np,cv2
from PIL import Image,ImageDraw
from scipy import ndimage as nd
sys.path.insert(0,'tools')
from prep23 import key
M=json.load(open('art/meta.json'));O=lambda n:np.array(Image.open(f'originals/{n}.png').convert('RGB'))
def put(i,n,w,q=78):
    i=i if isinstance(i,Image.Image) else Image.fromarray(i);i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS) if w<i.width else i
    i.save(f'art/{n}.webp',quality=q,method=6);M[n]=[i.width,i.height]
def grid(f,names,t):
    a=key(f+'.png');h,w=a.shape[:2];C=len(names[0]);R=len(names)
    l,_=nd.label(nd.binary_dilation(a[...,3]>90,iterations=5));sz=np.bincount(l.ravel());box=nd.find_objects(l);cells={}
    for i,b in enumerate(box):
        if sz[i+1]<60:continue
        c=((b[1].start+b[1].stop)//2*C//w,(b[0].start+b[0].stop)//2*R//h);cells.setdefault(c,[]).append(i+1)
    for (c,r),ids in cells.items():
        n=names[r][c]
        if not n:continue
        q=a.copy();q[~np.isin(l,ids)]=0;y,x=np.where(q[...,3]>20);i=Image.fromarray(q[y.min():y.max()+1,x.min():x.max()+1]);i.thumbnail((t,t),Image.LANCZOS);put(i,n,i.width,86)
# ----- the four places, and the fire
for n,k,c in(('coat','coat',(130,254,1130,1254)),('desk','desk',0),('window-seat','seat',0),('work-bag','bag',(120,180,1120,1180)),('fire','fire',0)):
    i=Image.fromarray(O('chametz-'+n));put(i.crop(c) if c else i,'bp_'+k,840,72)
def ext(a,n,w,rows=()):
    """more of the same wall to the left, n wide, out of the first w columns. rows: where the counter is, and the plain part of it to fill that with"""
    E=np.pad(a[:,:w],((0,0),(n,0),(0,0)),'reflect')[:,:n].copy()
    for top,bot,t0,t1 in rows:
        t=a[t0:t1,:];t=np.vstack([t,t[::-1]]);E[top:bot]=cv2.resize(t,(a.shape[1],bot-top))[:,:n]
    return np.hstack([E,a])
def both(a,n,rows):
    """the same on both sides, plain, from the right-hand edge, where there are no sunbeams"""
    e=np.repeat(np.median(a[:,-9:-1],1)[:,None],n,1).astype('uint8')
    for top,bot,t0,t1 in rows:
        t=a[t0:t1,:];t=np.vstack([t,t[::-1]]);e[top:bot]=cv2.resize(t,(a.shape[1],bot-top))[:,200:200+n]
    return np.hstack([e[:,::-1],a,e])
# the flames by themselves, to burn higher when something goes on
f=O('chametz-fire').astype(int);s=slice(430,660),slice(380,880);g=f[s];m=((g[...,0]>215)&(g[...,1]>95)&(g[...,2]<120)&(g[...,0]-g[...,2]>110)).astype('uint8')
yy,xx=np.mgrid[0:g.shape[0],0:g.shape[1]];m&=(((xx-200)/165.)**2+((yy-125)/110.)**2<1).astype('uint8')
al=cv2.GaussianBlur(cv2.dilate(m,np.ones((3,3)))*255.,(5,5),0);y,x=np.where(m);r=np.dstack([g,al]).clip(0,255).astype('uint8')[y.min()-3:y.max()+4,x.min()-3:x.max()+4];put(r,'bp_flame',300,86)
# ----- the foods, and what I kasher with. The candle, the feather and the spoon belong to the search, another chapter
grid('chametz-foods',[['bf_bread','','bf_bisc'],['bf_beer','bf_flakes','bf_flour'],['bf_rusk','bf_slice','bf_crumbs']],220)
grid('pesach-foods',[['bf_rice','bf_lentils','bf_tin','bf_matza','bf_eggs'],['bf_potato','','','','bf_sack']],220)
i=Image.open('art/bf_beer.webp');i=i.crop((0,0,round(i.width*.42),i.height));put(i,'bf_bottle',i.width,86)
P=[(169,199),(266,200),(263,216),(275,362),(268,370),(165,370),(159,360),(170,216)];t=Image.new('L',(2508,2508));ImageDraw.Draw(t).polygon([(a*3.344,b*3.344) for a,b in P],fill=255);t=t.resize((1254,1254),Image.LANCZOS)
i=Image.fromarray(O('pesach-cupboard-open')).convert('RGBA');i.putalpha(t);put(i.crop(t.getbbox()),'bf_pasta',150,86)
grid('kashering-things',[['','bk_foil','bk_kettle'],['','bk_pot',''],['bk_cloth','bk_spray','']],260)
# ----- the hob. The grates stand against the wall; the same wall without them; and the grates by themselves, black, in foil, and hot
h=O('pesach-hob');c=1024/372;R=[(int(v*c) for v in(264,474,459,472))];R=[tuple(q) for q in R];put(both(h,int(68*c),R),'bp_hob',900)
m=np.zeros(h.shape[:2],'uint8');x0,y0,x1,y1=118,232,915,738
b=h[y0:y1,x0:x1].astype(int);m[y0:y1,x0:x1]=(b.max(2)<125).astype('uint8');l,_=nd.label(m);z=np.bincount(l.ravel());m=(z[l]>2500)&(l>0)
gr=m.copy();A=cv2.GaussianBlur(cv2.dilate(gr.astype('uint8'),np.ones((3,3)))*255.,(3,3),0);y,x=np.where(gr);cut=(slice(y.min()-2,y.max()+3),slice(x.min()-2,x.max()+3))
put(np.dstack([h,A]).clip(0,255).astype('uint8')[cut],'bp_grate',560,86)
v=h.astype(float).mean(2)/255;hot=np.dstack([120+v*420,20+v*330,10+v*120]);put(np.dstack([hot,A]).clip(0,255).astype('uint8')[cut],'bp_gratehot',560,86)
a=key('kashering-things.png');a=a[:a.shape[0]//3,:a.shape[1]//3];y,x=np.where(a[...,3]>90);put(a[y.min():y.max()+1,x.min():x.max()+1],'bp_gratefoil',400,86)
y0,y1=int(70*c),int(265.5*c);bare=h.copy();side=np.hstack([h[y0:y1,4:112],h[y0:y1,-106:-4]]).astype(float);row=np.median(side,1);nz=cv2.GaussianBlur(np.random.default_rng(3).normal(0,26,(y1-y0,1024)),(0,0),7)*3
W_=row[:,None,:]+nz[...,None]
for x in range(70,1024,132):W_[:,x-2:x+3]=W_[:,x-2:x+3]*.5+np.array([246,232,208])*.5
bl=cv2.GaussianBlur(np.pad(np.ones((y1-y0,1024-230)),((0,0),(115,115))),(0,0),8)[...,None];bare[y0:y1]=(bl*W_+(1-bl)*h[y0:y1]).clip(0,255);put(both(bare,int(68*c),R),'bp_hob0',900)
# ----- the oven, open, with my old trays beside it; the trays by themselves; and the oven shut, with its own door stood up
o=O('pesach-oven');put(o,'bp_oven',800);k=1024/750
P=[(533,513),(541,500),(668,475),(684,484),(690,517),(704,523),(744,748),(738,762),(629,805),(612,802),(603,776),(571,756)]
t=Image.new('L',(o.shape[1]*2,o.shape[0]*2));ImageDraw.Draw(t).polygon([(a*k*2,b*k*2) for a,b in P],fill=255);t=t.resize((o.shape[1],o.shape[0]),Image.LANCZOS)
i=Image.fromarray(o).convert('RGBA');i.putalpha(t);put(i.crop(t.getbbox()),'bp_trays',230,86)
q=np.float32([(62,742),(470,692),(672,851),(166,971)])*k;L,R,T,B=46,497,326,735;d=np.float32([(L,B),(R,B),(R,T),(L,T)])*k
w=cv2.warpPerspective(o,cv2.getPerspectiveTransform(q,d),(o.shape[1],o.shape[0]),flags=cv2.INTER_AREA);S=o.copy();sl=slice(int(T*k),int(B*k)),slice(int(L*k),int(R*k));S[sl]=w[sl]
W=int(516*k);top=o[:int(196*k),:W][::-1];y=int(B*k);S[y:y+top.shape[0],:W]=top;y+=top.shape[0];fl=o[int(985*k):,:W];S[y:y+fl.shape[0],:W]=fl[:S.shape[0]-y];S=S[:min(S.shape[0],y+fl.shape[0]),:W]
i=Image.fromarray(S);D=ImageDraw.Draw(i);ink=(58,36,23);D.rectangle([L*k,T*k,R*k,B*k],outline=ink,width=3)
for a in(105,420):D.rounded_rectangle([a*k,352*k,(a+22)*k,384*k],6,fill=(150,138,126),outline=ink,width=3)
hy=int(372*k);D.rounded_rectangle([88*k,hy-13,456*k,hy+13],13,fill=(190,180,168),outline=ink,width=3);D.line([(96*k,hy-5),(448*k,hy-5)],fill=(232,226,216),width=5);put(i,'bp_oven1',520)
# ----- the sink, with more of the same counter to its left, so that there is a counter to pour on and to cover
s=O('pesach-sink');put(ext(s,int(165*c),int(168*c),[(int(247*c),int(478*c),int(446*c),int(466*c))]),'bp_sink',1100)
# ----- the cupboard: empty, shut, and the strip of tape
p=O('pesach-cupboard-open');t=O('pesach-cupboard-taped');k=1254/750
w=t[330:940,262:545].astype(float);w=np.hstack([w,w[:,::-1],w])
for (x0,y0,x1,y1) in((152,188,592,371),(152,402,592,597)):
    X0,Y0,X1,Y1=[int(v*k) for v in(x0,y0,x1,y1)];r=w[:Y1-Y0,:X1-X0];ref=p[int(180*k):int(194*k),X0:X1].reshape(-1,3).mean(0);r=r-r.mean((0,1))+ref
    r=r*(1-.16*np.exp(-np.minimum(np.arange(X1-X0),X1-X0-np.arange(X1-X0))/45.))[None,:,None]*(1-.14*np.exp(-np.arange(Y1-Y0)[::-1]/40.))[:,None,None];p[Y0:Y1,X0:X1]=r.clip(0,255)
put(p,'bp_cup',900)
put(t[484:534,552:703],'bp_tape',150,86)
for y0,y1,o_ in((470,546,-78),(697,772,80)):t[y0:y1,538:716]=t[y0+o_:y1+o_,538:716]
put(t,'bp_cupshut',900)
json.dump(M,open('art/meta.json','w'))
