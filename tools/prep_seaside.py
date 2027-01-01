"""The road to the cottage by the sea, and what goes in the cool box. Run from the project folder."""
import sys,json
sys.path.insert(0,'tools')
import cv2
import numpy as np
from PIL import Image
from prep_meal import parts,at,save,M
for n,f in(('cst_road','coast-road'),('cst_cot','coast-road-cottage'),('cst_pump','petrol-station'),('cst_map','holiday-map')):
    i=Image.open(f'originals/{f}.png').convert('RGB');i.save(f'art/{n}.webp',quality=80,method=6);M[n]=list(i.size)
# the car from inside: the glass is cut out, and the green bodywork takes the red of our car
a=np.array(Image.open('originals/car-inside.png').convert('RGB'));f=a.astype(int)
g=((f[...,1]>150)&(f[...,0]<110)&(f[...,2]<110)).astype('uint8');g=cv2.morphologyEx(g,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8));g=cv2.dilate(g,np.ones((3,3),np.uint8))
h=cv2.cvtColor(a,cv2.COLOR_RGB2HSV).astype(int);b=cv2.GaussianBlur(f.astype('float32')*(g==0)[...,None],(0,0),2);body=(b[...,1]-b[...,0]>1)&(b[...,1]>b[...,2])&(g==0);hb=cv2.cvtColor(b.clip(0,255).astype('uint8'),cv2.COLOR_RGB2HSV).astype(int);yy,xx=np.mgrid[:1000,:900];body|=(hb[...,0]>=20)&(g==0)&(((yy>456)&(yy<560))|(((xx<82)|(xx>818))&(yy<840)&(yy>95)))&(hb[...,1]>35);body&=~(((xx<12)|(xx>888))&(yy>340)&(yy<500)&(b.min(2)>110));body=cv2.dilate(body.astype('uint8'),np.ones((3,3),np.uint8))>0
rim=cv2.dilate(g,np.ones((7,7),np.uint8))>0
m=cv2.GaussianBlur((body&~rim).astype('float32'),(0,0),.8)[...,None];v=h[...,2:3]/255.
red=np.concatenate([v*250+12,v*66,v*60],2).clip(0,255);o=f*(1-m)+red*m
o[...,1]=np.where(rim,np.minimum(o[...,1],np.maximum(o[...,0],o[...,2])),o[...,1])
al=255-cv2.GaussianBlur(g*255,(0,0),.8);i=Image.fromarray(np.dstack([o.clip(0,255).astype('uint8'),al]));save('car_in',i)
P=parts('holiday-cooler.png',1)
for n,x,y,H in(('cool_o',460,250,400),('cool_s',1210,330,270),('pl_red4',250,690,170),('meat_sl',780,690,200),('kn_brd',1420,690,200)):save(n,at(P,x,y),H)
# no green between the hinges
c=np.array(Image.open('art/cool_o.webp').convert('RGBA'));c[158:169,124:266,3]=0;save('cool_o',Image.fromarray(c))
json.dump(M,open('art/meta.json','w'));print({n:M[n] for n in('cool_o','cool_s','pl_red4','meat_sl','kn_brd','car_in')})
# the cottage's kitchen, as it is and with the hob lit and the oven hot, and what is in it
for n,f in(('cot_kit','cottage-kitchen'),('cot_lit','cottage-kitchen-lit')):
    i=Image.open(f'originals/{f}.png').convert('RGB');i.save(f'art/{n}.webp',quality=82,method=6);M[n]=list(i.size)
T=np.array(Image.open('originals/cottage-things.png').convert('RGB')).astype(int)
def cut(n,x0,y0,x1,y1,H,glass=0):
    t=T[y0:y1,x0:x1].copy();r,g,b=[t[...,k] for k in range(3)];k=g-np.maximum(r,b)
    bg=(g>150)&(r<110)&(b<110);a=255.*(~bg)
    # the steam comes off, because in the game it moves; and so does any crumb of the picture next to it
    yy,xx=np.mgrid[y0:y1,x0:x1];bg|=(n=='ct_ket')&(yy<176)&(xx<1108);bg|=(n=='ct_big')&(yy<543);a=255.*(~bg)
    _,l,st,_=cv2.connectedComponentsWithStats((~bg).astype('uint8'));w=x1-x0
    for q in range(1,len(st)):
        if q!=1+st[1:,4].argmax() and (st[q,0]<3 or st[q,0]+st[q,2]>w-3 or st[q,4]<12):a[l==q]=0
    near=cv2.dilate(bg.astype('uint8'),np.ones((7,7),np.uint8))>0
    t[...,1]=np.where(near|(k>25),np.minimum(g,np.maximum(r,b)+4),g)
    if glass:
        # what was green is glass: pale, and seen through
        o=cv2.morphologyEx((~bg).astype('uint8')*255,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8));f=o.copy();m=np.zeros((o.shape[0]+2,o.shape[1]+2),np.uint8);cv2.floodFill(f,m,(0,0),255);ins=(f==0);s=k>25
        t[ins|s]=(226,240,243);a=np.where(ins,70,np.where(s&~bg,110,a))
    a=cv2.GaussianBlur(a.astype('float32'),(0,0),.9);a[np.r_[0:2,-2:0]]=0
    i=Image.fromarray(np.dstack([t.clip(0,255),a]).astype('uint8'));save(n,i.crop(i.getbbox()),H)
for z in(('ct_pan',20,120,378,415,150),('ct_plate',375,115,712,432,170),('ct_glass',755,125,962,410,140,1),('ct_ket',1045,112,1332,412,200),('ct_pour',1362,90,1745,425,230),('ct_soap',25,578,298,772,110),('ct_cloth',325,548,668,790,150),('ct_match',675,520,980,785,190),('ct_foil',1000,550,1395,795,170),('ct_big',1388,536,1765,800,257)):cut(*z)
json.dump(M,open('art/meta.json','w'))
