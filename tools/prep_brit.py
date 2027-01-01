"""The brit (Sam, 1 January 2027: "You get to choose the sandek, either father, a grandfather, the Rabbi or uncle Norman"). Everybody there wears what they wear
at the meal after it, which is in the hall of prep_sheva_hall.py. So they're cut whole from the same wedding sheets:
  bm_* bw_*  men and women standing, 640 high
  bs_*       the four who may be the sandek and aren't the Rabbi, sitting on a chair (drawn in the game), on the same scale. The Rabbi is art/rb_sit.webp, as he is everywhere
  sv_day     the windows of the hall by day, laid over sv_room
Two fathers, the grandfather and Uncle Norman were painted walking with a glass. Here they have the same suits, from men who stand with their hands together,
and their legs when they sit are Daniel's from the seder. Run from the project folder: python3 tools/prep_brit.py"""
import sys,json;sys.path.insert(0,'tools')
import numpy as np,cv2
from PIL import Image
import prep_sheva_hall as P
from prep_sheva_hall import cut,size,poly,save,M
T=640
def tall(im,h=T):return np.array(size(im,im.width*h/im.height,h)).astype(float)
def img(a):return Image.fromarray(a.clip(0,255).astype('uint8'))
def erase(a,pts,soft=.8):a=a.copy();a[...,3]*=1-poly(a.shape[:2],pts,soft);return a
def keep(a,pts,soft=.8):a=a.copy();a[...,3]*=poly(a.shape[:2],pts,soft);return a
def tint(a,rgb,mask,ref=None):
    """cloth of another colour, with the same folds and ink"""
    l=a[...,:3]@[.3,.59,.11];m=mask[...,None];ref=ref or np.median(l[(mask>.5)&(a[...,3]>200)]);f=(l/ref)[...,None]
    a=a.copy();a[...,:3]=a[...,:3]*(1-m)+np.clip(np.array(rgb)*f,0,255)*m;return a
def cloth(a,sat=.42,top=120):
    """the suit: dark and dull, so neither skin, shirt, tie nor shoe"""
    q=a[...,:3];hi,lo=q.max(2),q.min(2);m=((hi<top)&((hi-lo)/(hi+1)<sat)).astype('float32');return cv2.GaussianBlur(m,(0,0),.7)
def put(c,a,x,y):c.alpha_composite(img(a),(round(x),round(y)))
def scaled(a,k):i=img(a);return np.array(size(i,i.width*k,i.height*k)).astype(float)
B='wedding-bracha-guests'
w1=tall(cut('wedding-witnesses',(280,20,560,1010)));ch=tall(cut('wedding-witnesses',(906,33,1252,998)));f0=tall(cut('wedding-party-formal',(220,2,400,514)))
dadd,bow,norm=(tall(cut(B,b)) for b in((752,20,1072,709),(424,39,730,709),(1094,44,1411,709)))
dadr=tall(cut('chuppah-guests',(396,7,545,494)));dan=tall(cut('daniel-shabbat-clothes',(155,11,405,870)));seat=tall(cut('seder-daniel-rachel-seated',(270,10,690,870)))
def man(body,erasing,head,mask,k,x,y,after=None):
    c=Image.new('RGBA',(330,T+40),(0,0,0,0));put(c,erase(body,erasing),40,40)
    if after:after(c)
    put(c,scaled(keep(head,mask),k),40+x,40+y);return c
W1H=[(0,0),(200,0),(200,84),(106,90),(92,103),(80,104),(62,86),(0,80)]
DD=[(60,0),(200,0),(200,100),(180,122),(160,126),(140,118),(126,112),(108,104),(100,112),(84,100),(60,90)]
BW=[(70,0),(210,0),(210,100),(198,122),(178,130),(160,126),(134,110),(120,106),(108,98),(70,90)]
NM=[(60,0),(210,0),(210,105),(196,122),(170,126),(150,124),(128,112),(112,100),(96,96),(60,90)]
CHH=[(0,0),(200,0),(200,92),(140,98),(112,108),(100,100),(84,88),(64,80),(0,70)]
def bowtie(c):
    k=.84;p=keep(bow,[(150,112),(168,114),(208,128),(209,158),(190,160),(172,156),(152,146)],1);put(c,scaled(p,k),40-62,40-8)
def notie(a):
    a=a.copy();q=a[...,:3];m=(q[...,0]>q[...,1]*1.6)&(q[...,0]>60)&(np.arange(len(a))[:,None]<260)&(np.arange(len(a))[:,None]>100)&(q[...,0]<185);m=cv2.GaussianBlur(cv2.dilate(m.astype('float32'),np.ones((3,3))),(0,0),.7)[...,None];l=(q@[.3,.59,.11])[...,None]
    a[...,:3]=q*(1-m)+np.clip(np.array((236,222,200))*(l/90)**.15,0,238)*m;return a
GREY,NAVY,BROWN=(74,71,62),(61,62,80),(104,74,52)
men={'dadd':man(tint(w1,GREY,cloth(w1)),W1H,dadd,DD,.86,-34,-4),
 'bow':man(tint(notie(w1),NAVY,cloth(w1)),W1H,bow,BW,.86,-46,-8,bowtie),
 'norm':man(tint(ch,BROWN,cloth(ch)),CHH,norm,NM,.9,-32,-10)}
c=Image.new('RGBA',(330,T+40),(0,0,0,0));put(c,dadr,40,40);men['dadr']=c
def trim(c,h=T):
    b=c.getbbox();return c.crop((b[0],0,b[2],c.height)).crop((0,b[1],b[2]-b[0],b[3]))
def std(n,c,h):
    """everybody 640 high on paper, and h of it is the person"""
    c=trim(c);c=size(c,c.width*h/c.height,h);o=Image.new('RGBA',(c.width+4,T),(0,0,0,0));o.alpha_composite(c,(2,T-h));save(n,o,86)
LEG=[(20,352),(60,360),(120,372),(170,388),(200,410),(230,398),(232,356),(290,350),(320,640),(0,640),(0,380)]
def sits(n,c,rgb,top,shift=0,k=.72):
    """top: where his collar is in the standing picture. His body to the lap, and then the legs over it"""
    s=keep(seat,LEG,.6);q=s[...,:3];yy=np.arange(len(s))[:,None];s[...,3]*=1-cv2.GaussianBlur(cv2.dilate(((q.max(2)>125)&(yy<412)&(np.arange(s.shape[1])[None]<160)).astype('float32'),np.ones((5,5))),(0,0),.7);blue=cv2.GaussianBlur(((q[...,2]>q[...,0]+4)&(q.max(2)<135)).astype('float32'),(0,0),.8);s=tint(s,rgb,blue)
    o=Image.new('RGBA',(330,T),(0,0,0,0));dy=276-40-top;L=T-round(T*k);b=np.array(c).astype(float)
    b=keep(b,[(0,0),(330,0),(330,470-dy),(150+shift,470-dy),(120+shift,496-dy),(0,496-dy)],.7)
    put(o,b[max(0,-round(dy)):],20+shift,max(0,dy));put(o,scaled(s,k),42,L);b=o.getbbox();o=o.crop((b[0]-2,0,b[2]+2,T));save('bs_'+n,o,86)
def neck(c):
    import PIL.ImageDraw as D
    l=Image.new('RGBA',(c.width*4,c.height*4),(0,0,0,0));d=D.Draw(l);z=lambda q:[((x+40)*4,(y+40)*4) for x,y in q]
    d.polygon(z([(91,101),(97,98),(146,112),(135,129),(120,122),(104,113)]),fill=(206,190,170,255))
    c.alpha_composite(l.resize(c.size,Image.LANCZOS))
def day():
    """the same hall was painted by day in shabbat-kiddush-hall.png. Its sky, mountain and trees go into the windows of sv_room"""
    a=np.array(Image.open('art/sv_room.webp').convert('RGB')).astype(float);b=np.array(Image.open('originals/shabbat-kiddush-hall.png').convert('RGB'));k=1700/1400;j=1536/1350
    out=np.zeros((*a.shape[:2],4),'uint8');tr=b[round((1160-864)*j):round((1243-864)*j),round(608*j):round(742*j)]
    tr=cv2.inpaint(tr.copy(),np.repeat(cv2.dilate((np.median(tr@[.3,.59,.11],0)<80)[None].astype('uint8'),np.ones((1,9),'uint8')),len(tr),0)*255,4,cv2.INPAINT_TELEA)
    W=[((408,178,497,399),(316,112,407)),((514,124,886,399),(454,40,900)),((903,178,996,399),(946,112,1037)),((44,154,98,399),(68,76,118)),((150,200,190,399),(200,130,234)),((1211,200,1251,399),(1119,130,1154)),((1302,154,1356,399),(1239,76,1288))]
    for (x0,y0,x1,y1),(u0,v0,u1) in W:
        x0,y0,x1,y1=(round(q*k) for q in(x0,y0,x1,y1));r=a[y0:y1,x0:x1];wall=((r[...,0]>150)&(r[...,1]>150)&(r[...,2]<r[...,0]*.82)).astype('uint8')
        g=cv2.morphologyEx(1-wall,cv2.MORPH_OPEN,np.ones((5,5),'uint8'));g=cv2.morphologyEx(g,cv2.MORPH_CLOSE,np.ones((9,9),'uint8'));n,l,st,_=cv2.connectedComponentsWithStats(g);g=(l==1+st[1:,4].argmax()).astype('uint8')

        if y0>200 and x1-x0>90 or x1-x0>400:
            L,R=x0+10 if x1-x0<400 else 634,x1-10 if x1-x0<400 else 1066;q=[(634,213),(849,157),(1066,213),(1066,483),(634,483)] if x1-x0>400 else [(L-4,225),(R+4,225),(R+4,483),(L-4,483)]
            g=(poly(g.shape,[(u-x0,v-y0) for u,v in q],.5)>.5).astype('uint8')
        ys,xs=np.where(g);X0,X1,Y0,Y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;w,h=X1-X0,Y1-Y0
        v=b[round(v0*j):round((1160-864)*j),round(u0*j):round(u1*j)].copy();dk=(np.median(v@[.3,.59,.11],0)<75);dk=cv2.dilate(dk[None].astype('uint8'),np.ones((1,7),'uint8'));v=cv2.inpaint(v,np.repeat(dk,len(v),0)*255,4,cv2.INPAINT_TELEA);hh=round(h*(1160-864-v0)/(1243-864-v0));d=np.zeros((h,w,3),'uint8');d[:hh]=cv2.resize(v,(w,hh),interpolation=cv2.INTER_AREA)
        t=cv2.resize(tr,(round(tr.shape[1]*(h-hh)/tr.shape[0]),h-hh),interpolation=cv2.INTER_AREA);t=np.hstack([t if i%2 else t[:,::-1] for i in range(w//t.shape[1]+2)])[:,:w];d[hh:]=t
        lum=r[Y0:Y1,X0:X1]@[.3,.59,.11];col=np.array([np.median(lum[g[Y0:Y1,X0+i]>0,i]) if g[Y0:Y1,X0+i].any() else 255 for i in range(w)]);bar=(col<30).astype('float32');bar=cv2.dilate(bar[None],np.ones((1,3)))[0]
        m=cv2.GaussianBlur(cv2.erode(g[Y0:Y1,X0:X1],np.ones((7,7),'uint8'),borderValue=0).astype('float32'),(0,0),.7)*(1-bar)
        o=out[y0+Y0:y0+Y1,x0+X0:x0+X1];o[...,:3]=d;o[...,3]=m*255
    print('top',133);save('sv_day',Image.fromarray(out[133:486]),80)
if __name__=='__main__':
    day()
    for n,h in(('dadd',640),('dadr',640),('bow',622),('norm',628)):std('bm_'+n,men[n],h)
    sits('dadd',men['dadd'],GREY,95);sits('dadr',men['dadr'],NAVY,104);sits('bow',men['bow'],NAVY,95);sits('norm',men['norm'],BROWN,88,-22)
    G,F,R,Q='chuppah-guests','wedding-family-formal','wedding-party-formal','wedding-friends-formal'
    for n,f,b,h in(('bw_mumd',G,(652,5,852,492),596),('bw_mumr',G,(105,5,283,494),596),('bw_gran',R,(1125,2,1303,516),575),('bm_ezra',Q,(677,10,843,503),640),('bm_bro',Q,(174,518,344,1024),636),('bm_chaz','wedding-witnesses',(906,33,1252,998),632)):std(n,cut(f,b),h)
    got=[];old=P.person;P.person=lambda n,im,*a:got.append(im);P.bride();P.person=old;std('bw_bride',got[0],590)
    tie=f0.copy();m=poly(f0.shape[:2],[(112,112),(140,122),(152,180),(168,250),(150,250),(128,160)],1);q=f0[...,:3];m=m*((q.max(2)-q.min(2)<60)&(q.max(2)>110));tie=tint(f0,(62,128,168),cv2.GaussianBlur(m.astype('float32'),(0,0),.8),150)
    std('bm_groom',man(tie,[(0,0),(200,0),(200,116),(148,116),(143,113),(134,128),(120,121),(104,112),(90,102),(0,100)],dan,[(0,0),(200,0),(200,88),(122,90),(112,97),(112,108),(106,124),(95,134),(84,122),(76,112),(76,97),(68,88),(0,88)],1.08,20,4,neck),640)
    # Rachel with her hands over her eyes, in the same dress: her cardigan and her scarf take its colour
    e=np.array(Image.open('art/w_eyess_pl.webp').convert('RGBA')).astype(float);h,w=e.shape[:2];q=e[...,:3];hi,lo=q.max(2),q.min(2);yy,xx=np.mgrid[:h,:w]/h;sk=(q[...,0]>150)&(q[...,0]-q[...,2]>58)&(hi-lo>62)
    car=((yy>.2)&(yy<.52)&(hi-lo<70)&(hi>60)&(q[...,1]>=q[...,2]-3)&~(sk&(hi>185))).astype('float32');car=cv2.GaussianBlur(cv2.morphologyEx(car,cv2.MORPH_CLOSE,np.ones((5,5))),(0,0),.7);dr=(((q[...,0]-q[...,1])>18)&(q[...,2]>q[...,1]+4)).astype('float32');dr=cv2.GaussianBlur(dr,(0,0),.7)*(1-car)
    e=tint(e,(112,58,70),dr);e=tint(e,(112,58,70),car,188);std('bw_eyes',img(e),596)
    json.dump(M,open('art/meta.json','w'),separators=(',',':'));print(P.tot//1024,'KB')
