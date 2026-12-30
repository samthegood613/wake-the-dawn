import json,numpy as np,cv2
from PIL import Image,ImageDraw,ImageFilter
U='/mnt/user-data/uploads/';m=json.load(open('art/meta.json'))
def save(i,n,q=86):i.save(f'art/{n}.webp',quality=q,method=6);m[n]=list(i.size)
c=Image.open('q.png').convert('RGB') if 0 else None
k=Image.open(U+'c49ecc38-image.jpg').convert('RGB');s=k.width/1200;c=k.crop([int(v*s) for v in(975,440,1110,520)]).resize((1080,640),Image.LANCZOS)
P=[(253,292),(262,248),(300,205),(350,172),(420,146),(490,136),(527,157),(580,150),(650,164),(705,192),(750,228),(782,270),(793,310),(778,345),(735,370),(660,387),(580,394),(480,388),(380,364),(300,336),(262,314)]
def spl(P,n=600):
    p=np.array(P,float);q=np.concatenate([p,p[:3]]);out=[]
    for i in range(len(P)):
        a,b,d,e=p[i-1],p[i],q[i+1],q[i+2] if i+2<len(q) else p[(i+2)%len(p)]
        for t in np.linspace(0,1,20,False):out.append(tuple(.5*((2*b)+(-a+d)*t+(2*a-5*b+4*d-e)*t*t+(-a+3*b-3*d+e)*t**3)))
    return out
mk=Image.new('L',c.size);ImageDraw.Draw(mk).polygon(spl(P),fill=255);mk=mk.filter(ImageFilter.GaussianBlur(1));L=c.convert('RGBA');L.putalpha(mk);box=(235,120,810,410)
save(L.crop(box),'br0')
def cutat(x,top,bot):
    o=L.copy();a=np.array(o);a[:,x:,3]=0;o=Image.fromarray(a);d=ImageDraw.Draw(o);w=46
    d.ellipse((x-w,top,x+w,bot),fill=(150,92,44,255),outline=(45,28,18,255),width=5);d.ellipse((x-w+11,top+13,x+w-11,bot-13),fill=(250,232,196,255))
    r=np.random.default_rng(3)
    for _ in range(26):
        t=r.uniform(0,6.28);q=r.uniform(0,.75);X=x+q*(w-14)*np.cos(t);Y=(top+bot)/2+q*((bot-top)/2-18)*np.sin(t);z=r.uniform(2,5);d.ellipse((X-z,Y-z,X+z,Y+z),fill=(232,205,158,255))
    return o
save(cutat(610,150,396).crop(box),'br1');save(cutat(420,146,378).crop(box),'br2')
# water that moves: two gently bent copies of the pouring picture
a=np.array(Image.open('art/po0.webp').convert('RGB')).astype('float32');b=np.array(Image.open('art/po1.webp').convert('RGB')).astype('float32')
d=np.abs(a-b).max(-1);w=cv2.GaussianBlur((cv2.GaussianBlur(d,(0,0),4)>22).astype('float32'),(0,0),7)
H,W=d.shape;yy,xx=np.mgrid[:H,:W].astype('float32');w*=1-cv2.GaussianBlur(((xx<.62*W)&(yy<.47*H)|(xx<.44*W)&(yy<.78*H)|(d<14)&(yy>.86*H)).astype('float32'),(0,0),9)
for n,ph in(('po2',0),('po3',2.6)):
    dx=w*(3.4*np.sin(yy/17+ph)+2*np.sin(yy/7+xx/31+ph*2));dy=w*3.2*np.sin(xx/19+yy/23+ph*1.7)
    save(Image.fromarray(cv2.remap(b,xx+dx,yy+dy,1,borderMode=cv2.BORDER_REPLICATE).clip(0,255).astype('uint8')),n,80)
json.dump(m,open('art/meta.json','w'))
o=Image.new('RGB',(1750,800),(27,34,80));x=0
for n in('br0','br1','br2'):
    i=Image.open(f'art/{n}.webp');o.paste(i,(x,0),i);x+=580
o.paste(Image.open('art/po2.webp').resize((450,495)),(0,300));o.save('q.png')
