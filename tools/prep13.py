import json,os,numpy as np,cv2
from PIL import Image
from scipy import ndimage as nd
from prep import key,U
exec(open('prep12.py').read().split('def sv(')[0])
m=json.load(open('art/meta.json'));O=lambda f:Image.open(U+f+'-image.jpg').convert('RGB')
D={'g':(-52,.75,.86),'p':(38,.62,.86)};T={'g':(.74,.87,1.),'p':(.84,.95,.82)}
def save(im,n,q=84):im.save(f'art/{n}.webp',quality=q,method=6);m[n]=list(im.size)
def cut(f,who,names,half,yb):
    k=key(O(f),60,150);a=np.array(k);al=a[...,3]>70;lb,_=nd.label(nd.binary_dilation(al,iterations=3));sl=sorted([s for s in nd.find_objects(lb) if s[0].stop-s[0].start>k.height*.5],key=lambda s:s[1].start);print(f,len(sl))
    base=max(s[0].stop for s in sl);top=min(s[0].start for s in sl);H=base-top;out=[]
    lab=lambda s:lb[s][lb[s]>0]
    for s,n in zip(sl,names):
        ident=np.bincount(lab(s)).argmax();b=a.copy();b[lb!=ident]=0
        hd=(b[s[0].start:s[0].start+int(H*.13),:,3]>70).sum(0);cx=int((hd*np.arange(len(hd))).sum()/hd.sum());w=int(H*half)
        pad=np.zeros((H,2*w,4),'uint8');x0=max(0,cx-w);x1=min(b.shape[1],cx+w);pad[:,x0-(cx-w):x0-(cx-w)+x1-x0]=b[top:base,x0:x1]
        im=Image.fromarray(pad).resize((round(440*2*half),440),Image.LANCZOS)
        if n is None:continue
        v={'':im}
        for o in 'gp':v['_'+o]=dress(im,*D[o]) if who=='w' else shirt(im,T[o],.13,yb)
        for o,q in v.items():save(q,f'{who}_{n}{o}',82);out.append(q) if o in('','_g') else 0
    return out
P=cut('37fa2fda','w',['a1','a2','a3',None,'a5','a4'],.29,0)+cut('715b0e61','m',['a1','a2','a3',None,'a5','a4'],.28,.58)+cut('0e4a5a35','w',['tch','kis',None],.33,0)+cut('a34539d6','m',['tch','kis',None],.33,.545)
for w in 'wm':
    for n in('walk1','walk2'):
        for o in('','_g','_p'):
            f=f'art/{w}_{n}{o}.webp'
            if os.path.exists(f):os.remove(f)
# food
k=key(O('119aa763'),60,150);W,H=k.size
for i,r in enumerate((['ap0','ap1','ap2'],['yo0','yo1','yo2'],['jug',None,None])):
    for j,n in enumerate(r):
        if n:c=k.crop((j*W//3,int(H*(0,.355,.695)[i]),(j+1)*W//3,int(H*(.355,.695,1)[i])));c=c.resize((420,round(420*c.height/c.width)),Image.LANCZOS);save(c,n)
for n,j in(('gl1',1),('gl0',2)):
    c=k.crop((j*W//3,int(H*.695),(j+1)*W//3,H));c=c.resize((420,round(420*c.height/c.width)),Image.LANCZOS);save(c,n)
c=key(O('3e1de60e'),60,150);c=c.crop(c.getbbox());b=np.array(c)[...,3]>80;ys,xs=np.where(b);c=c.crop((xs.min(),ys.min(),xs.max(),ys.max())).resize((66,360),Image.LANCZOS);save(c,'mez')
p=O('accabc8c')
for n,x in(('po0',0),('po1',1311)):save(p.crop((x,60,x+1262,1449)).resize((720,792),Image.LANCZOS),n)
save(O('6dd0bf36').resize((840,560),Image.LANCZOS),'dry');save(O('4ac1fc24').crop((330,0,2250,1449)).resize((1190,898),Image.LANCZOS),'street')
s=O('9dce83c6').resize((1200,800),Image.LANCZOS);save(s,'out')
g=np.array(O('41c8d28e'));mk=np.zeros(g.shape[:2],'uint8');mk[1537:1580,384:417]=255;mk[1577:,:]=0
q=cv2.inpaint(g,mk,5,cv2.INPAINT_TELEA);src=g[1552:1577,425:452];w_=cv2.GaussianBlur(np.pad(np.ones((17,17),'float32'),((4,4),(5,5))),(0,0),2.5)[...,None]*.8;q[1550:1575,390:417]=(src*w_+q[1550:1575,390:417]*(1-w_)).astype('uint8')
q=Image.fromarray(q);q.crop((330,1500,480,1690)).resize((450,570)).save('x.png');save(q.resize((900,1600),Image.LANCZOS),'map')
json.dump(m,open('art/meta.json','w'))
r=Image.new('RGB',(2300,1060),(150,165,170));x=y=0
for i in P:
    if x+i.width>2300:x=0;y+=450
    r.paste(i.resize((i.width*2//3,i.height*2//3)),(x,y*2//3),i.resize((i.width*2//3,i.height*2//3)));x+=i.width*2//3
x=0
for n in('ap0','ap1','yo0','yo2','gl1','mez'):
    i=Image.open(f'art/{n}.webp');r.paste(i,(x,680),i);x+=i.width*0+300
r.paste(Image.open('x.png'),(1800,490));r.save('q.png')
os.system('du -ch art/*.webp | tail -1')
