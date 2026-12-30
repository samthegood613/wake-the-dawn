import numpy as np,cv2,json
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as nd
from prep import L,key,green
P=dict(
mlie=((720,980,1060,1200),[(170,75),(180,60),(205,48),(238,62),(254,95),(252,140),(242,165),(242,190),(285,201),(328,230),(338,255),(364,270),(374,300),(367,312),(250,300),(200,292),(150,302),(100,302),(32,308),(28,298),(45,272),(70,252),(95,213),(130,198),(180,190),(182,180),(170,150),(173,110),(166,90)]),
msit=((760,900,1030,1190),[(151,72),(158,50),(200,37),(247,43),(268,80),(264,110),(247,130),(242,155),(255,163),(322,188),(360,240),(354,250),(367,275),(367,308),(320,312),(205,320),(160,300),(110,307),(33,300),(33,275),(60,245),(56,230),(108,178),(165,163),(173,155),(160,130),(156,100)]),
wlie=((740,970,1030,1200),[(143,110),(158,62),(195,42),(237,57),(267,90),(277,140),(302,180),(292,195),(322,213),(343,245),(330,254),(240,234),(232,280),(140,287),(110,308),(50,307),(36,297),(58,253),(108,210),(98,185),(138,163),(148,130)]),
wsit=((700,860,1020,1220),[(178,80),(198,38),(240,24),(282,43),(303,90),(337,140),(343,150),(365,185),(368,265),(342,287),(310,307),(240,302),(120,302),(85,347),(38,347),(43,328),(88,308),(118,248),(148,183),(173,148),(188,130),(183,100)]))
bed=Image.open('art/bed_n.png').convert('RGB'); S=800/1932; meta={}
def web(im,n,q=80): im.save(f'art/{n}.webp',quality=q,method=6)
tests=[]
for k,((x0,y0,x1,y1),poly) in P.items():
    im=np.array(L(k,(1932,1932)))[y0:y1,x0:x1]; w,h=x1-x0,y1-y0
    big=cv2.resize(im,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC)
    m=Image.new('L',(w*2,h*2));ImageDraw.Draw(m).polygon([(x*w*2/400,y*h*2/360) for x,y in poly],fill=255);m=np.array(m)
    inner=cv2.erode(m,np.ones((15,15)));outer=cv2.dilate(m,np.ones((9,9)))
    gc=np.where(inner>0,1,np.where(m>0,3,np.where(outer>0,2,0))).astype('uint8')
    cv2.grabCut(cv2.cvtColor(big,cv2.COLOR_RGB2BGR),gc,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK)
    a=((gc==1)|(gc==3)).astype('uint8')*255
    a=cv2.morphologyEx(a,cv2.MORPH_OPEN,np.ones((5,5)));a=cv2.morphologyEx(a,cv2.MORPH_CLOSE,np.ones((9,9)))
    lab,n=nd.label(a>0);sz=nd.sum(a>0,lab,range(1,n+1));a=(lab==1+int(np.argmax(sz))).astype('uint8')*255
    a=nd.binary_fill_holes(a>0).astype('uint8')*255
    a=cv2.GaussianBlur(a,(0,0),1.3)
    r=Image.fromarray(np.dstack([(big*np.array([.84,.87,.97])).astype('uint8'),a]),'RGBA'); dx,dy=(22,-42)
    t=bed.copy();s=r.resize((w,h),Image.LANCZOS);t.paste(s,(x0+dx,y0+dy),s);tests.append(t.crop((480,800,1450,1400)))
    web(r,k,86);meta[k]=[round((x0+dx)*S,1),round((y0+dy)*S,1),round(w*S,1),round(h*S,1)]
# rooms with see-through panes
def room(im,n,w,h): 
    r=key(im,30,110);r=r.resize((w,h),Image.LANCZOS);web(r,n,80)
room(L('bed'),'bed',1300,1300)
b=bed.resize((2048,2048)) ;room(b,'bed_n',1300,1300)
room(L('living'),'living',1800,1200);room(L('living_n'),'living_n',1800,1200)
for k in('bath','bath_n'):web(L(k,(800,1200)),k,80)
web(L('shul',(1800,1200)),'shul',78)
v=L('view');web(v.resize((1500,1000),Image.LANCZOS),'view',78);web(L('view_n',(1500,1000)),'view_n',78)
# land mask: per column, the first strong edge below the sky that belongs to the ridge
g=cv2.GaussianBlur(cv2.cvtColor(np.array(L('view',(1500,1000))),cv2.COLOR_RGB2GRAY),(0,0),1.5).astype(float)
ridge=np.zeros(1500)
hi=[(0,655),(300,575),(500,520),(700,475),(850,400),(935,345),(1000,225),(1045,215),(1085,250),(1140,350),(1250,400),(1500,500)]
gx=np.interp(np.arange(1500),*zip(*hi))
for x in range(1500):
    y0=int(gx[x])-28;c=g[y0:y0+60,x];ridge[x]=y0+int(np.argmax(c[:-6]-c[6:]))+2
ridge=nd.median_filter(ridge,9)
mk=np.zeros((1000,1500,4),'uint8')
for x in range(1500):mk[int(ridge[x]):,x]=255
Image.fromarray(mk,'RGBA').resize((750,500),Image.LANCZOS).save('art/land.webp',lossless=True)
# sprites
def boxes(im,rows,cols,names,pre,h):
    k=key(im,60,150);a=np.array(k)[...,3]>40;W,H=k.size;out={}
    lab,n=nd.label(nd.binary_dilation(a,iterations=max(2,W//250)));cell={}
    for i,sl in enumerate(nd.find_objects(lab)):
        cy=(sl[0].start+sl[0].stop)/2;cx=(sl[1].start+sl[1].stop)/2
        if (a[sl]&(lab[sl]==i+1)).sum()<W*H*2e-5:continue
        q=(min(rows-1,int(cy/H*rows)),min(cols-1,int(cx/W*cols)));b=cell.get(q,[9e9,9e9,0,0])
        cell[q]=[min(b[0],sl[1].start),min(b[1],sl[0].start),max(b[2],sl[1].stop),max(b[3],sl[0].stop)]
    for j,nm in enumerate(names):out[nm]=(k.crop(tuple(int(v) for v in cell[divmod(j,cols)])),cell[divmod(j,cols)])
    return out
ppl={}
for w in('man','woman'):
    s=boxes(L(w),2,4,['pstand','pwalk1','pwalk2','pstretch','stand','walk1','walk2','read'],w,0);ppl[w]=s
    H=s['stand'][0].height;f=440/H
    for n,(c,b) in s.items():
        r=c.resize((round(c.width*f),round(c.height*f)),Image.LANCZOS);web(r,w[0]+'_'+n,88);meta[w[0]+'_'+n]=[r.width,r.height]
o=boxes(L('obj'),4,4,['natla','basin','kippah','scarf','tzitzit','shoes','siddur','bag','tallit','tefillin','keys','toast','lulav','shofar','gragger','clock'],'o',0)
for n,(c,b) in o.items():
    f=(420 if n in('tzitzit','shoes') else 240)/max(c.size);r=c.resize((round(c.width*f),round(c.height*f)),Image.LANCZOS);web(r,'o_'+n,86);meta['o_'+n]=[r.width,r.height]
json.dump(meta,open('art/meta.json','w'));print(meta)
import os;print(sum(os.path.getsize('art/'+f) for f in os.listdir('art') if f.endswith('webp')))
T=Image.new('RGB',(1940,2100),'#7a6')
for i,t in enumerate(tests):T.paste(t,((i%2)*970,(i//2)*600))
x=0
for w in('m','w'):
    for n in('pstand','pwalk1','pwalk2','pstretch','stand','walk1','walk2','read'):
        s=Image.open(f'art/{w}_{n}.webp').convert('RGBA').resize((int(meta[w+'_'+n][0]*.5),int(meta[w+'_'+n][1]*.5)));T.paste(s,(x,1210),s);x+=s.width+12
x=0
for n in o:
    s=Image.open(f'art/o_{n}.webp').convert('RGBA');s.thumbnail((115,130));T.paste(s,(x,1460),s);x+=121
v=Image.open('art/view.webp').convert('RGB').resize((750,500));l=Image.open('art/land.webp').convert('RGBA');q=Image.new('RGB',(750,500),'#f0f');q.paste(v,(0,0),l.split()[3]);T.paste(q,(0,1600))
r=Image.open('art/living_n.webp').convert('RGBA').resize((750,500));T.paste(r,(760,1600),r)
T.save('c9.png')
