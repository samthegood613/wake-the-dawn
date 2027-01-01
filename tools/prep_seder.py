"""The seder in Ezra's home: the five paintings of the room, the table in front of my own chair, and each thing that is on it.
Cut from originals/seder-s1 to s6. Run from the project folder."""
import json
import cv2
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
import prep_meal as pm
M=pm.M;O='originals/seder-'
def save(n,i,h=None,q=84):
    if h:i=i.resize((round(i.width*h/i.height),h),Image.LANCZOS)
    i.save(f'art/{n}.webp',quality=q,method=6);M[n]=[i.width,i.height]
def rgb(f):return Image.open(O+f+'.png').convert('RGB')
def cut(i,pts,ell=None):
    """a piece of a painting along an outline of my own"""
    m=Image.new('L',i.size,0);d=ImageDraw.Draw(m)
    if ell:d.ellipse(ell,fill=255)
    if pts:d.polygon(pts,fill=255)
    m=m.filter(ImageFilter.GaussianBlur(.8));o=i.convert('RGBA');o.putalpha(m);return o.crop(m.getbbox())
def clear(i,holes,table,keep):
    """take things off the cloth: each hole is filled with the clean cloth in front, in the light of the place it goes to"""
    a=np.asarray(i).astype(float);H,W=a.shape[:2];m=np.zeros((H,W),np.uint8);T=m.copy()
    for h in holes:cv2.fillPoly(m,[np.array(h,np.int32)],255)
    m=cv2.dilate(m,np.ones((19,19)));[cv2.fillPoly(m,[np.array(k,np.int32)],0) for k in keep]
    cv2.fillPoly(T,[np.array(table,np.int32)],255);far=cv2.dilate(m,np.ones((7,7)))>0
    # the light on the cloth, as a smooth surface through the cloth that can be seen
    ok=(T>0)&~far&(a[...,0]>205)&(a[...,2]>135)&(a[...,0]-a[...,2]<95);y,x=np.nonzero(ok);f=lambda x,y:np.stack([np.ones_like(x),x,y,x*x,x*y,y*y],-1);X,Y=x/1000.,y/1000.
    yy,xx=np.mgrid[0:H,0:W]/1000.;low=np.stack([f(xx,yy)@np.linalg.lstsq(f(X,Y),a[y,x,c],rcond=None)[0] for c in range(3)],-1)
    p=a[1210:1380,110:800];g=cv2.GaussianBlur(p,(0,0),25);d=p-g;t=np.vstack([d,d[::-1]]);t=np.hstack([t,t[:,::-1]]);t=np.vstack([t]*3);hi=np.zeros_like(a);hi[700:700+min(t.shape[0],H-700)]=t[:H-700,:W]
    al=cv2.GaussianBlur(m,(0,0),3).astype(float)[...,None]/255
    return Image.fromarray((a*(1-al)+np.clip(low+hi,0,255)*al).clip(0,255).astype(np.uint8))
def green(i):
    a=np.asarray(i).copy();c=a.astype(int);bad=(c[...,0]>c[...,1]*1.04)|(a[...,3]<128);L,n=pm.nd.label(pm.nd.binary_opening(np.pad(bad,1,constant_values=True),iterations=1)|np.pad(a[...,3]<128,1,constant_values=True))
    out=pm.nd.binary_dilation(L==L[0,0],iterations=2)[1:-1,1:-1];a[...,3]=np.asarray(Image.fromarray(((~out)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1)));return Image.fromarray(a)
if __name__=='__main__':
    for n,f in(('se_door','s1-welcome'),('se_lean','s3-leaning'),('se_story','s4-story'),('se_meal','s5-meal'),('se_table','s2-table')):save(n,rgb(f).resize((800,1200),Image.LANCZOS),q=80)
    # my place: the same table with nothing in front of me
    s2=rgb('s2-table');s2=rgb('s2-table');ring=lambda x,y,w,h:[(x+w*np.cos(t),y+h*np.sin(t)) for t in np.linspace(0,6.28,40)]
    save('se_mine',clear(s2,[[(66,1137),(66,1120),(104,1052),(150,1048),(246,1054),(246,1066),(236,1140)],
      [(170,972),(200,918),(262,920),(264,934),(292,934),(286,974),(252,980),(252,1060),(244,1066),(194,1064),(190,1050),(206,1020)],ring(274,1024,33,26),ring(318,1038,60,12),ring(262,1164,38,32),[(304,988),(340,945),(400,908),(450,906),(505,930),(550,980),(554,992),(535,1018),(430,1026),(325,1018)],
      ring(434,1114,142,100),ring(573,1025,31,25),[(588,958),(646,958),(646,975),(630,1020),(645,1062),(590,1064),(600,1020)],ring(620,1162,38,32),
      [(636,1062),(650,1058),(810,1072),(812,1142),(660,1146),(634,1085)],[(638,990),(720,979),(740,982),(795,1046),(788,1054),(672,1058)]],
      [(170,960),(260,900),(560,900),(700,960),(800,1060),(840,1200),(840,1380),(20,1380),(30,1230),(110,1050)],
      [[(262,840),(306,840),(300,905),(308,930),(266,930)],[(300,890),(352,890),(350,924),(318,930),(302,920)],[(490,890),(600,890),(570,905),(566,950),(545,932),(520,926)],[(700,950),(820,950),(820,1110),(806,1060),(790,1036),(765,1004),(728,982)],[(90,900),(150,950),(150,1000),(100,1040),(78,1100),(60,1090)]]),q=86)
    save('se_cush',cut(s2,[(816,1008),(905,981),(907,986),(903,1083),(898,1093),(818,1103),(814,1098),(813,1014)]),240)
    save('se_book',cut(s2,[(71,1131),(74,1122),(108,1058),(128,1054),(158,1053),(173,1059),(190,1055),(242,1061),(243,1069),(231,1135)]),190)
    s5=rgb('s5-meal');k5=lambda *q:[q[0],q[1]+640,q[2],q[3]+640]
    save('se_chick',cut(s5,[(262,1120),(498,1120),(490,1160),(455,1194),(415,1207),(345,1207),(300,1192),(270,1160)],k5(254,400,508,534)),300)
    save('se_salad',cut(s5,[(172,1290),(406,1290),(395,1322),(350,1352),(290,1366),(225,1352),(185,1326)],k5(166,566,410,706)),280)
    save('se_beans',cut(s5,[(446,1268),(668,1268),(650,1302),(600,1330),(555,1337),(500,1330),(462,1304)],k5(441,549,671,686)),280)
    P=pm.parts('seder-s6-props.png',1);k=Image.open(O+'s6-props.png').width/1536
    at=lambda x,y:pm.at(P,x*k,y*k)
    save('se_matzot',at(750,150),300);save('se_big',at(1180,150),260);save('se_small',at(1350,190),190)
    save('se_cup1',at(290,440),300);save('se_cup0',at(1246,440),300);save('se_salt',at(290,690),200);save('se_potato',at(758,690),200)
    save('se_korech',at(1230,690),220);save('se_afik',at(270,900),220)
    b=rgb('s6-plate-charoset');pl=pm.parts('seder-s6-plate-charoset.png',1)[0][1];save('se_plate',pl.resize((800,640),Image.LANCZOS))
    # a leaf of lettuce from that plate, one matzah from the stack, the cover, an empty dish, a small plate
    save('se_leaf',green(cut(b,[(577,735),(600,680),(638,652),(655,605),(700,569),(760,567),(800,578),(850,625),(888,658),(905,710),(898,790),(880,822),(850,851),(800,836),(740,835),(680,835),(660,822),(610,810)])),220)
    pr=rgb('s6-props').resize((1536,1024),Image.LANCZOS);save('se_matza',cut(pr,[(680,28),(894,51),(852,230),(581,184)]),200)
    save('se_cover',cut(s2,[(311,984),(345,945),(385,918),(430,911),(480,918),(520,945),(549,984),(540,998),(520,1012),(460,1016),(390,1014),(335,1004)]),150)
    d=at(758,690);a=np.asarray(d).copy();H,W=a.shape[:2];h=np.zeros((H,W),np.uint8);cv2.ellipse(h,(W//2+int(W*-.005),int(H*.47)),(int(W*.285),int(H*.33)),0,0,360,255,-1);yy,xx=np.mgrid[0:H,0:W];sh=(-.9*(yy/H-.47)-.35*(xx/W-.5))[...,None]*26;q=np.clip(np.array([240.,222,192])+sh,0,255);h=cv2.GaussianBlur(h,(0,0),4)[...,None]/255.;q=q*h+a[...,:3]*(1-h);a[...,:3]=q;save('se_dish',Image.fromarray(a),220)
    t=np.zeros((H,W),np.uint8);o=np.asarray(d).astype(int);t=(o[...,0]-o[...,2]>62)&(h[...,0]>.5);t=pm.nd.binary_fill_holes(pm.nd.binary_closing(pm.nd.binary_opening(t,iterations=2),iterations=8));e=d.copy();e.putalpha(Image.fromarray((t*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1)));save('se_spud',e.crop(e.getbbox()),140)
    save('se_sauc',cut(s5,None,k5(53,513,178,584)),90)
    # Daniel or Rachel, on the empty chair
    F=pm.parts('seder-daniel-rachel-seated.png',1);F.sort(key=lambda q:q[0][0]);save('se_m',F[0][1].transpose(Image.FLIP_LEFT_RIGHT),640);save('se_w',F[-1][1],640)
    json.dump(M,open('art/meta.json','w'));print({k:v for k,v in M.items() if k.startswith('se_')})
