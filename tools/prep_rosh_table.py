"""Painter's pictures of 1 January 2027, night: round challot, honey and apple for Rosh Hashanah; the two friends across the table in the sukkah at night; and a front
door from inside. Run from the project folder."""
import json,sys
sys.path.insert(0,'tools')
import cv2
import numpy as np
from PIL import Image,ImageFilter
from prep_meal import parts,at,save,M
# ---- the challot, the honey and the apple
P=parts('round-challot.png',1);sesame,plain,cut,honey,apple=[at(P,*q) for q in((300,300),(920,300),(230,900),(640,950),(1020,900))]
def fit(i,w,sq=1):return i.resize((round(w),round(i.height*w/i.width*sq)),Image.LANCZOS)
def put(W,H,*L):
    o=Image.new('RGBA',(W,H))
    for i,x,y in L:
        # a little shade under each, on what it stands against
        s=Image.new('RGBA',(W,H));e=Image.new('L',(W,H));e.paste(i.getchannel('A'),(x+5,y+7));s.putalpha(e.filter(ImageFilter.GaussianBlur(5)).point(lambda v:int(v*.32)));s2=Image.new('RGBA',(W,H),(58,32,16,0));s2.putalpha(s.getchannel('A'));o=Image.alpha_composite(o,s2)
        t=Image.new('RGBA',(W,H));t.paste(i,(x,y));o=Image.alpha_composite(o,t)
    return o.crop(o.getbbox())
S=.8 # seen from my seat, and not from above
save('rh_two',put(460,290,(fit(sesame,248,S),12,8),(fit(plain,262,S),186,70)),240)
save('rh_cut',put(470,300,(fit(plain,236,S),214,6),(fit(cut,272,.86),10,38)),250)
# the same cloth as on Shabbat, over two round ones
c=Image.open('art/ml_cov.webp').convert('RGBA');a=np.asarray(c).astype(int);r,b=a[...,0],a[...,2];m=((a[...,3]>40)&(r-b<34)).astype(np.uint8)
m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((2,2),np.uint8));n,L,st,_=cv2.connectedComponentsWithStats(m);k=1+st[1:,4].argmax();m=np.where(L==k,1,0).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))
m[120:,262:]=0;m[152:,224:]=0
al=(cv2.GaussianBlur(m.astype(np.float32),(0,0),.7)*a[...,3]).clip(0,255).astype(np.uint8);cl=c.copy();cl.putalpha(Image.fromarray(al))
save('rh_cov',put(460,300,(fit(sesame,190,S),12,2),(fit(plain,200,S),196,64),(cl,8,6)),250)
save('rh_honey',honey,200);save('rh_apple',fit(apple,300,.74))
# ---- in the sukkah. The light that lies across the boards looks like the sun's: at night it is taken down
FR=[(75,0,180,268),(222,0,342,292),(380,0,514,284),(548,0,668,286),(698,0,834,284)]
for n,HEAD in(('ezra',(312,268,504,490)),('noa',(290,262,545,620))):
    im=Image.open(f'originals/sukkah-{n}.png').convert('RGB');p=np.asarray(im).astype(np.float32);h,w,_=p.shape
    ok=np.zeros((h,w),np.float32);ok[232:690,64:832]=1
    for x0,y0,x1,y1 in FR:ok[y0:y1,x0:x1]=0
    R,G,B=p[...,0]+1,p[...,1],p[...,2];lit=np.clip((R-182)/34,0,1)*(G/R<.69)*(B/R<.42)*ok
    # only the boards: what is joined to the head, the arms, the chair and the lights stays
    hx0,hy0,hx1,hy1=HEAD;lit[hy0:hy1,hx0:hx1]=0;lit[486:,:]=0
    for lx,ly in((346,238),(390,240),(504,240),(542,226),(684,216),(202,210)):cv2.circle(lit,(lx,ly),26,0,-1)
    w8=cv2.GaussianBlur(cv2.dilate(lit,np.ones((3,3),np.uint8)),(0,0),2.2)[...,None].clip(0,1)
    base=np.array([158,88,40],np.float32);lo=cv2.GaussianBlur(p,(0,0),7)
    p=p*(1-w8)+(p/np.maximum(lo,1)*(lo*.25+base*.75)).clip(0,255)*w8
    # for a tall phone: 150 more of the roof, going up into the night, and the front of the cloth comes further down
    up=p[:150][::-1];t=np.linspace(0,1,150)[:,None,None]**.6;up=up*t+np.array([11,18,58],np.float32)*(1-t);dn=cv2.resize(p[1246:],(w,234))
    p=np.concatenate([up,p[:1246],dn])
    i=Image.fromarray(p.clip(0,255).astype('uint8'));i.save(f'art/suk_n{n[0]}.webp',quality=82,method=6);M['suk_n'+n[0]]=list(i.size)
# ---- a front door from inside, shut and open, cut out with its frame: it stands in the wall of the home where the door is opened (second-seder.js).
# The small mezuzah beside it is left behind, because nobody sees one there from inside. The door itself is that home's colour
TEAL=np.array([64,122,136],np.float32)
for n,f in((0,'inside'),(1,'open')):
    p=np.asarray(Image.open(f'originals/ezra-door-{f}.png').convert('RGB')).astype(np.float32).copy()
    # the lamp hangs in front of the frame: the moulding is carried on behind it
    q=p[190:240,548:618].copy();w=176;p[190:240,366:366+w]=np.concatenate([q[:,::-1],q,q[:,::-1]],1)[:,-w:]
    m=np.zeros(p.shape[:2],np.uint8);cv2.rectangle(m,(229,195),(672,1051),255,-1);d=np.zeros_like(m)
    p[412:500,229:258]=p[560:648,229:258] if not n else p[412:500,229:258]
    if n:
        p[416:496,214:229]=p[520:600,214:229]
        leaf=np.array([(218,304),(229,304),(230,295),(248,295),(331,368),(331,1010),(248,1123),(230,1123),(229,1051),(218,1051)]);cv2.fillPoly(m,[leaf],255);cv2.fillPoly(d,[leaf],255)
    else:cv2.rectangle(d,(267,335),(634,1038),255,-1)
    g=p.mean(2);brass=(p[...,1]>118)&(p[...,0]>150)&(p[...,0]-p[...,2]>70);brass=cv2.dilate(cv2.morphologyEx(brass.astype(np.uint8),cv2.MORPH_OPEN,np.ones((4,4),np.uint8)),np.ones((7,7),np.uint8));brass[:,:226]=0;d[brass>0]=0
    d=cv2.GaussianBlur(d,(0,0),.8)[...,None]/255.;lo=np.median(g[600:640,290:320]);p=p*(1-d)+(TEAL*(g/lo)[...,None]**.9).clip(0,255)*d
    i=Image.fromarray(p.clip(0,255).astype('uint8')).convert('RGBA');i.putalpha(Image.fromarray(cv2.GaussianBlur(m,(0,0),.7)));save(f'dr_in{n}',i.crop((210,186,682,1132)))
json.dump(M,open('art/meta.json','w'))
