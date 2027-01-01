"""The shul at four levels, and the people and places of Shabbat. ChatGPT painted them all (originals/, names below).
The four shuls are kept whole, and the Shabbat one is cut a second time with no tallitot (suits): weekday (12 men in tallit and tefillin), Shabbat, Yom Tov, Rosh Hashanah and Yom Kippur. Everybody in them faces the ark.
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

# ---- Shabbat again, with nobody in a tallit: Friday night, and Shabbat Mincha, when most of an Ashkenazi shul has none on. Every man in a tallit is painted out,
#      and one of the men in a suit from the same painting sits in his place, at the size of that row
def suits(a,chazan=False):
    def P(ox,oy,l):return np.array([(x/5+ox,y/5+oy) for x,y in l],np.float32)
    G1=(500,980);G2=(690,980)
    MEN={
    'navy':P(*G1,[(297,1033),(340,1043),(372,1070),(385,1105),(385,1145),(393,1155),(388,1185),(370,1210),(362,1222),(362,1245),(375,1270),(410,1300),(495,1343),(515,1360),(528,1400),(543,1452),(49,1452),(65,1400),(82,1355),(110,1335),(190,1305),(228,1265),(230,1222),(215,1205),(200,1170),(198,1145),(208,1140),(207,1105),(222,1070),(255,1043)]),
    'blue':P(*G2,[(368,368),(400,376),(425,400),(433,430),(436,460),(428,480),(414,495),(414,520),(430,545),(515,585),(535,610),(555,699),(198,699),(215,620),(235,590),(305,555),(325,525),(325,497),(312,480),(302,455),(303,425),(315,395),(340,375)]),
    'dark':P(*G2,[(620,150),(650,160),(670,190),(672,215),(670,235),(655,255),(655,275),(680,300),(735,325),(748,355),(758,398),(487,398),(498,345),(510,325),(570,300),(588,275),(588,255),(572,235),(566,215),(570,190),(590,160)]),
    'grey':P(*G2,[(905,785),(945,797),(972,825),(984,870),(992,900),(985,930),(965,950),(962,985),(985,1020),(1090,1065),(1105,1085),(1122,1140),(1095,1195),(1085,1226),(675,1226),(690,1150),(705,1090),(725,1070),(810,1030),(845,985),(840,955),(825,930),(812,890),(815,845),(840,805),(870,790)])}
    K=6
    def alpha(p,w,h,ox,oy,k=K):
        m=np.zeros((h*k,w*k),np.uint8);cv2.fillPoly(m,[np.round((p-[ox,oy])*k).astype(int)],255);return cv2.GaussianBlur(m,(0,0),k*.35)
    MEN['left']=P(*G1,[(590,643),(630,655),(658,690),(660,725),(662,750),(650,775),(640,785),(640,810),(660,830),(745,865),(765,895),(785,1029),(372,1029),(385,960),(405,895),(425,880),(520,835),(540,810),(540,780),(522,750),(520,720),(528,680),(550,655)])
    MEN['right']=P(*G2,[(58,156),(84,165),(103,190),(107,215),(103,240),(92,255),(92,275),(110,295),(165,320),(182,397),(-52,397),(-40,335),(-20,315),(5,300),(25,280),(25,260),(12,235),(8,210),(13,180),(33,160)])
    MEN['second']=P(*G1,[(258,288),(290,295),(311,322),(315,355),(312,385),(300,405),(300,430),(330,455),(375,480),(390,510),(399,548),(215,548),(215,595),(98,595),(115,520),(135,490),(200,460),(220,430),(215,400),(200,380),(195,350),(202,318),(225,296)])
    MEN['mid']=P(*G2,[(870,268),(905,280),(921,310),(929,340),(922,370),(910,385),(910,400),(935,420),(985,440),(992,470),(988,537),(723,537),(735,480),(755,455),(815,425),(838,400),(835,380),(818,355),(812,330),(818,292),(840,273)])
    a0=a.copy()
    # the end of a pew covers the blue man's left elbow: give him the right one, turned round
    b=a[1100:1120,729:745].copy();f=a[1100:1120,761:777][:,::-1];a[1100:1120,727:743]=f
    def cut(who,box,flip):
        p=MEN[who];x0,y0=np.floor(p.min(0)).astype(int);x1,y1=np.ceil(p.max(0)).astype(int)
        c=a[y0:y1,x0:x1];m=alpha(p,x1-x0,y1-y0,x0,y0)
        c=cv2.resize(c,None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC)
        if flip:c=c[:,::-1];m=m[:,::-1]
        X0,Y0,X1,Y1=box;W,H=X1-X0,Y1-Y0
        return cv2.resize(c,(W,H),interpolation=cv2.INTER_AREA),cv2.resize(m,(W,H),interpolation=cv2.INTER_AREA)[...,None]/255,(slice(Y0,Y1),slice(X0,X1))
    NEW=[('blue',(692,981,731,1016),0),('dark',(515,996,562,1039),1),('navy',(760,997,807,1039),0),('dark',(726,1014,775,1060),1),('blue',(571,1030,620,1076),0),('dark',(865,1061,941,1123),0),('blue',(573,1057,642,1118),1),('navy',(783,1081,862,1152),0),('dark',(518,1090,592,1153),0),('blue',(575,1150,666,1227),0),('navy',(906,1144,1007,1229),1)]
    # the men who were there are painted out first: a cream tallit, and a line round each new man
    M=np.zeros((1536,1024),np.uint8);q=a0.astype(int)
    for who,(X0,Y0,X1,Y1),f in NEW:
        m=cut(who,(X0,Y0,X1,Y1),f)[1][...,0]>.3;H=Y1-Y0;t=np.zeros_like(M);t[Y0:Y1,X0:X1]=m;t=cv2.dilate(t,np.ones((3,3) if Y0==1057 else (5,9) if Y0 in(981,1014,1030) else (7,7),np.uint8))
        w=slice(Y0+round(H*.42),Y1+1),slice(X0-1,X1+1);z=q[w]
        if Y0!=996:t[w]|=(((z[...,0]-z[...,2]<70)&(z[...,0]>110))|((z[...,2]>z[...,0]-8)&(z[...,0]>70))).astype(np.uint8)
        t[Y1+1:]=0;M|=t
    # and the pews carried on behind him: every row takes the colour beside it, never a neighbour's coat
    kept=np.zeros_like(M)
    for k in MEN:kept|=(alpha(MEN[k],1024,1536,0,0,1)>20).astype(np.uint8)
    busy=(M|cv2.dilate(kept,np.ones((5,9),np.uint8)))>0;im=a0.astype(float)
    for y in np.where(M.any(1))[0]:
        free=np.where(~busy[y])[0];xs=np.where(M[y])[0];i=np.clip(np.searchsorted(free,xs),1,len(free)-1);l,r=free[i-1],free[i];im[y,xs]=a0[y,np.where(xs-l<=r-xs,l,r)]
    # back to front. A name alone is a man who keeps his place
    for t in [NEW[0]]+([] if chazan else [NEW[1]])+[NEW[2]]+['right',NEW[3],'dark','blue',NEW[4],'second','mid']+NEW[5:7]+[NEW[7],'grey',NEW[8],'left',NEW[9],'navy',NEW[10]]:
        if isinstance(t,str):m=alpha(MEN[t],1024,1536,0,0,1)[...,None]/255;im=im*(1-m)+a0*m
        else:c,m,w=cut(*t);im[w]=im[w]*(1-m)+c*m
    # Mincha: the chazan stands at the front in a tallit, facing the ark, with the first pew in front of his legs. He is the man on the right of the last row,
    # who has a whole back to show, and his tallit hangs on down where a pew cut him off (Sam, 1 January: the chazan wears one, and nobody else)
    if chazan:
        p=P(*G2,[(1322,826),(1360,832),(1392,858),(1408,900),(1414,950),(1408,985),(1385,1005),(1385,1028),(1410,1042),(1425,1072),(1500,1110),(1545,1145),(1562,1190),(1578,1241),(1087,1241),(1102,1195),(1118,1150),(1150,1125),(1215,1085),(1230,1050),(1262,1030),(1250,990),(1232,965),(1230,920),(1236,875),(1262,842)])
        x0,y0,x1,y1=906,1144,1007,1228;c=a0[y0:y1,x0:x1];m=alpha(p,x1-x0,y1-y0,x0,y0);c=cv2.resize(c,None,fx=K,fy=K,interpolation=cv2.INTER_CUBIC)
        h=round(.72*len(c));W=46;H1=round(h*W/c.shape[1]);H2=34    # his head and shoulders keep their shape, and the cloth below them falls further
        f=lambda q:np.vstack([cv2.resize(q[:h],(W,H1),interpolation=cv2.INTER_AREA),cv2.resize(q[h:],(W,H2),interpolation=cv2.INTER_AREA)])
        c,m=f(c),f(m)[...,None]/255;y=1039-len(c);im[y:1039,515:515+W]=im[y:1039,515:515+W]*(1-m)+c*m
    return Image.fromarray(im.round().clip(0,255).astype(np.uint8))
def nightglass(a0):
    # night in the windows: each pane is found from points in it, up to its painted frame
    g=cv2.GaussianBlur(a0,(0,0),.6);W=np.zeros((1536,1024),np.uint8)
    for x0,x1,top,low in((42,85,347,440),(142,167,505,600),(205,221,620,690),(250,264,702,760),(304,356,722,780),(669,720,722,780),(760,773,702,760),(802,819,620,690),(856,885,505,600),(940,983,347,440)):
        w=np.zeros_like(W)
        for y in range(low,950,12):
            for x in range(x0+3,x1-2,2):
                if w[y,x]:continue
                m=np.zeros((1538,1026),np.uint8);cv2.floodFill(g,m,(x,y),0,(5,5,5),(5,5,5),4|(1<<8)|cv2.FLOODFILL_MASK_ONLY);m=m[1:-1,1:-1]
                if g[y,x].sum()>400:w|=m
        q=a0.astype(int)
        if not 300<x0<700:near=cv2.dilate(w,np.ones((61,23),np.uint8));w|=(near>0)&((q[...,2]>=q[...,0]-4)&(q.sum(2)>300)|(q[...,0]-q[...,2]>62)&(q[...,0]>225)&(q[...,1]>205)).astype(np.uint8)
        w[:top]=0;w[975:]=0;w[:,:x0]=0;w[:,x1:]=0
        rows=[np.where(q)[0] for q in w[low:950]];l,h=[int(np.median([f(q) for q in rows if len(q)])) for f in(np.min,np.max)];w[low:950,l:h+1]=1;w[low:950,:l]=0;w[low:950,h+1:]=0    # straight sides
        W|=cv2.morphologyEx(cv2.copyMakeBorder(w,9,9,9,9,cv2.BORDER_CONSTANT),cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))[9:-9,9:-9]
    # the stone beside the two nearest windows, and the sills
    W[340:396,:46]=0;W[340:403,978:]=0;W[500:524,881:900]=0;W[963:,200:822]=0
    L=a0.astype(float).mean(2);y=np.arange(1536)[:,None]
    sky=np.stack([np.interp(y,[340,980],[c0,c1])+(L-225)*.13 for c0,c1 in((20,46),(28,58),(74,106))],-1).clip(4,255)
    sky[L<130]*=.5
    al=cv2.GaussianBlur(W*255,(0,0),.7);N=Image.fromarray(np.dstack([sky,al]).astype(np.uint8))
    return N
def lamplit(im):
    # Friday night: the room is lit by its own three hanging lamps and not by the windows. Each lamp glows, throws a warm round on the ceiling above it, and a pool on
    # the pews and the front below it. Between the pools the room stays bright enough to read a siddur (Sam, 1 January: "More light, from lights not windows")
    a=np.array(im).astype(float)/255;y,x=np.mgrid[0:1536,0:1024].astype(float);g=lambda cx,cy,rx,ry:np.exp(-(((x-cx)/rx)**2+((y-cy)/ry)**2)/2)
    far=.73+.05*np.clip((y-900)/500,0,1);light=far[...,None]*np.array([.98,.96,1.0])
    for cx,cy,rx,ry,k in((512,250,300,190,.30),(512,560,230,150,.26),(512,1010,250,110,.34),(512,1230,520,190,.34),(512,860,150,130,.26)):light=light+k*g(cx,cy,rx,ry)[...,None]*np.array([1.06,.95,.74])
    o=1-(1-np.clip(a*light,0,1))**1.06
    for cx,cy,r in((512,318,46),(512,641,32),(512,752,20)):    # the glass bowls, and their shine in the air
        bowl=g(cx,cy,r*.62,r*.34);air=g(cx,cy,r*3.1,r*2.6);o=o+(.42*air+.55*bowl)[...,None]*np.array([1,.84,.5])*(1-o)
    return Image.fromarray((o*255).round().clip(0,255).astype(np.uint8))
fri=np.array(rgb('shul-shabbat'));save('shul_sf',lamplit(suits(fri.copy())),q=76);save('shul_sn',suits(fri.copy(),True),q=74);save('shul_sn_sky',nightglass(np.array(rgb('shul-shabbat'))),q=70)

# the floorboards carried on below each painting. They all run towards the ark, so each new row is the last one, spread from there
def floor(n,a):
    a=np.array(a).astype(float);row=cv2.GaussianBlur(a[1529:1535].mean(0)[None],(3,1),0)[0];x=np.arange(1024);o=np.zeros((170,1024,3));g=cv2.GaussianBlur(np.random.default_rng(1).normal(0,1,(170,1024)).astype('float32'),(0,0),sigmaX=5,sigmaY=3)
    for y in range(170):
        sx=(512+(x-512)*(1533-640)/(1533+y-640))
        for c in range(3):o[y,:,c]=np.interp(sx,x,row[:,c])
    save('fl_'+n,Image.fromarray((o+g[...,None]*25).clip(0,255).astype('uint8')),q=70)
for n in('shul_wd','shul_sh','shul_sf','shul_sn','shul_yt','shul_hh','shul3'):floor(n,Image.open(f'art/{n}.webp').convert('RGB'))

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
# not in the game (Sam, 1 January): the shiur with friends and the third meal in shul are in team/archive/pictures
#save('study',rgb('study-with-friends-empty-chair').resize((900,1350),Image.LANCZOS),q=80)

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
#save('third',hall(rgb('shabbat-third-meal-hall'),.8),q=76)
json.dump(M,open('art/meta.json','w'),separators=(',',':'));print(tot//1024,'KB')
