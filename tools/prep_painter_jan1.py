"""Painter's pictures of 1 January 2027, evening: the shul on Simchat Torah, the shul before dawn, and four more fruits for Tu Bishvat.
Run from the project folder."""
import json,sys
sys.path.insert(0,'tools')
import cv2
import numpy as np
from scipy import ndimage as nd
from PIL import Image
from prep_meal import parts,at,save,M
P=parts('tu-bishvat-whole.png',1);k=1774/740
for n,x,y in(('peach',100,70),('plum',282,75),('mango',458,65),('melon',642,75)):save('fu_'+n,at(P,x*k,y*k),170)
i=Image.open('originals/simchat-torah-shul.png').convert('RGB');i.save('art/shul_simt.webp',quality=80,method=6);M['shul_simt']=list(i.size)
i=Image.open('originals/shul-before-dawn.png').convert('RGB')
# the tablets over the ark are plain, as in every picture of our shul: the lines come off
c=cv2.cvtColor(np.array(i),cv2.COLOR_RGB2BGR);m=np.zeros(c.shape[:2],np.uint8)
for x0,x1 in((463,505),(519,558)):
    g=cv2.cvtColor(c[704:762,x0:x1],cv2.COLOR_BGR2GRAY).astype(int);m[704:762,x0:x1]=cv2.dilate(((cv2.medianBlur(g.astype(np.uint8),31).astype(int)-g)>12).astype(np.uint8)*255,np.ones((5,5),np.uint8))
i=Image.fromarray(cv2.cvtColor(cv2.inpaint(c,m,4,cv2.INPAINT_TELEA),cv2.COLOR_BGR2RGB))
i.save('art/shul_dawn.webp',quality=80,method=6);M['shul_dawn']=list(i.size)
# the floorboards carried on below it, as in prep_shul_levels.py
a=np.array(i).astype(float);row=cv2.GaussianBlur(a[1529:1535].mean(0)[None],(3,1),0)[0];x=np.arange(1024);o=np.zeros((170,1024,3));g=cv2.GaussianBlur(np.random.default_rng(1).normal(0,1,(170,1024)).astype('float32'),(0,0),sigmaX=5,sigmaY=3)
for y in range(170):
    sx=512+(x-512)*(1533-640)/(1533+y-640)
    for k in range(3):o[y,:,k]=np.interp(sx,x,row[:,k])
save('fl_shul_dawn',Image.fromarray((o+g[...,None]*25).clip(0,255).astype('uint8')))
json.dump(M,open('art/meta.json','w'))
# the twins' things, and the three dayanim: listening, speaking and smiling
P=parts('twins-props.png',1)
for n,x,y,h in(('tw_pram',200,200,330),('tw_sb',650,250,210),('tw_sg',1100,250,210),('tw_bb',220,660,300),('tw_bg',660,660,300),('tw_pil',1100,660,220),('tw_eli',1540,650,430)):save(n,at(P,x,y),h)
P=parts('dayanim.png',1)
for r,t in enumerate(('','s','j')):
    for c,n in enumerate(('dy0','dy1','dy2')):save(n+t,at(P,210+c*415,230+r*412),330)
i=Image.open('originals/sheva-brachot-hall.png').convert('RGB');i.save('art/sv_wide.webp',quality=80,method=6);M['sv_wide']=list(i.size)
# the Beth Din's room. The table is made a little deeper, so that what we talk about has room on it. And the two of them, from behind, in their chairs
i=Image.open('originals/beth-din-room.png').convert('RGB');o=Image.new('RGB',(1024,1616));o.paste(i.crop((0,0,1024,1015)),(0,0));o.paste(i.crop((0,1015,1024,1065)).resize((1024,130),Image.LANCZOS),(0,1015));o.paste(i.crop((0,1065,1024,1536)),(0,1145))
o.save('art/bd_room.webp',quality=82,method=6);M['bd_room']=list(o.size)
P=parts('leah-josh-seated.png',1)
for n,x,y in(('leah_sb',570,300),('leah_sbs',1250,300),('josh_sb',560,800),('josh_sbs',1250,800)):save(n,at(P,x,y),468)
i=Image.open('originals/kiddush-sponsored.png').convert('RGB');i.save('art/kid_sp.webp',quality=80,method=6);M['kid_sp']=list(i.size)
# the kitchen at Chol Hamoed: mended, and two soft-edged patches from the leaking one laid over it (the tap with its water, and the thirsty mint)
B=Image.open('originals/kitchen-repaired.png').convert('RGB');L=Image.open('originals/kitchen-leak.png').convert('RGB')
B.crop((0,0,1620,960)).save('art/ch_kit.webp',quality=80,method=6);M['ch_kit']=[1620,960]
for n,b,r in(('ch_leak',(440,568,1180,960),(1,1,0,1)),('ch_mint',(628,516,742,628),(1,1,1,1))):
    w,h=b[2]-b[0],b[3]-b[1];y,x=np.mgrid[0:h,0:w];f=np.minimum(1,np.minimum.reduce([x/12+.02 if r[0] else x*0+1,y/12+.02 if r[1] else x*0+1,(w-1-x)/12+.02 if r[3] else x*0+1,(h-1-y)/12+.02 if r[2] else x*0+1]))
    i=L.crop(b).convert('RGBA');i.putalpha(Image.fromarray((f*255).astype('uint8')));i.save(f'art/{n}.webp',quality=82,method=6);M[n]=[w,h]
# things lost in the street, the korech in its charoset, and the small things that came with them
P=parts('lost-and-korech.png',1)
save('lo_gls',at(P,150,250),110);save('lo_toy',at(P,620,200),220);save('lo_apl',at(P,1560,200),300);save('se_kor2',at(P,650,700),220);save('lo_dat',at(P,1550,670),190)
p=at(P,1050,200);a=np.array(p);l,_=nd.label(nd.binary_erosion(a[...,3]>128,iterations=3));q=np.bincount(l.ravel());q[0]=0;m=nd.binary_dilation(l==q.argmax(),iterations=4);save('lo_prs2',p,200)
a[...,3]=np.where(m,a[...,3],0);p=Image.fromarray(a);save('lo_prs',p.crop(p.getbbox()),170)
# my Omer board, with its rows drawn a little closer together so that it sits above my siddur on a phone
P=parts('omer-board.png',1);i=at(P,400,400);i=i.resize((i.width,round(i.height*.813)),Image.LANCZOS);print('board',next(p for p,q in P if q.width>600),i.size);save('om_brd',i)
# Rachel at the candles after the wedding, in the clothes of her other paintings: her scarf and her dress in the three colours she can choose
g=np.array(max(parts('rachel-candles-side.png',1),key=lambda t:t[1].width)[1]);h=cv2.cvtColor(g[...,:3],cv2.COLOR_RGB2HSV).astype(int);f=g[...,:3].astype(float);r,gg,b=[f[...,k] for k in range(3)];yy=np.arange(len(g))[:,None]
blue=(h[...,0]>90)&(h[...,0]<126)&(h[...,1]>50)&(yy<420);plum=(b>gg-3)&(r>gg+14)&(h[...,1]>70)&(yy>300)
for c,to in(('pl',None),('te',(36,110,100)),('co',(206,106,66))):
    o=f.copy()
    for m,t in((blue,to or (118,62,82)),(plum,to)):
        if t is None:continue
        m=m.astype('uint8');n,l,st,_=cv2.connectedComponentsWithStats(m,connectivity=8);m=np.isin(l,[k for k in range(1,n) if st[k,4]>150]).astype('uint8')
        m=cv2.GaussianBlur(cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,3),'uint8')).astype(float),(0,0),.8)[...,None];L=f@np.array([.3,.59,.11]);L=np.clip(L/L[m[...,0]>.9].mean(),0,1.9)[...,None]
        o=o*(1-m)+np.clip(np.array(t)*L,0,255)*m
    save('w_eyess_'+c,Image.fromarray(np.dstack([o,g[...,3]]).clip(0,255).astype('uint8')),900)
# the candles on their table by the window at dusk, and the box of wedding presents
for n,o in(('dusk','candles-dusk'),('wd_box','wedding-presents')):
    i=Image.open(f'originals/{o}.png').convert('RGB');i.save(f'art/{n}.webp',quality=80,method=6);M[n]=list(i.size)
# enamel pins: green for both of them, blue for Daniel, pink for Rachel. And an empty green one, for a picture that isn't painted yet
P=parts('enamel-pins.png',1);pin=lambda c,r:at(P,133+c*249,138+r*246)
for n,c,r in(('sukkah',0,0),('orchim',1,0),('tefillin',2,1),('prayer',3,2),('torah',4,0),('honest',5,0),('aveidah',6,0),('lulav',7,0)):save('pn_'+n,pin(c,r).crop(pin(c,r).getbbox()),220)
p=pin(5,0);p=p.crop(p.getbbox()).resize((220,220),Image.LANCZOS);a=np.array(p).astype(float);y,x=np.mgrid[0:220,0:220];R=np.hypot(x-110,y-110);ring=(R>88)&(R<96)&(a[...,0]<70);mid=R<93
g=cv2.GaussianBlur(np.random.default_rng(2).normal(0,1,(220,220)),(0,0),1.2);a[mid,:3]=(a[ring][:,:3].mean(0)+g[...,None]*[9,14,9])[mid];save('pn_none',Image.fromarray(a.clip(0,255).astype('uint8')))
# breakfast cereal: full, half eaten, a little milk left. Each on its own 3 by 2 field, as the drawn bowls were
P=parts('cereal-bowls.png',1)
for r,n in enumerate(('ce_gran','ce_corn','ce_rice')):
    for c in range(3):b=at(P,350+c*545,215+r*375);o=Image.new('RGBA',(600,400));o.paste(b,((600-b.width)//2,(400-b.height)//2+14));save(f'{n}{c}',o,270)
# jobs at Chol Hamoed: the computer, and the shirt or blouse with its button off and on again
P=parts('chol-hamoed-props.png',1)
for n,x,y,h in(('ch_lap1',300,300,300),('ch_lap0',900,350,160),('ch_sh0',300,800,320),('ch_sh1',900,800,270),('ch_bl0',1500,800,320),('ch_bl1',2100,800,270)):save(n,at(P,x,y),h)
i=Image.open('originals/west-coast-lagoon.png').convert('RGB');i.resize((420,420),Image.LANCZOS).save('art/lagoon.webp',quality=80,method=6);M['lagoon']=[420,420]
# breakfast: the boxes, the cupboard, the rice pot, an empty bowl; the wine glass for Purim, and a teaspoon for the eggs
import cv2,numpy as np
P=parts('cereal-boxes.png',1)
for n,x in(('gran',150),('corn',390),('rice',630)):save('ce_box_'+n,at(P,x,190),300)
P=parts('cupboard-empty.png',1);save('ce_cup',at(P,250,200),400)
def fill(img,m,r=7):return Image.fromarray(cv2.inpaint(np.array(img.convert('RGB')),m.astype('uint8')*255,r,cv2.INPAINT_TELEA))
def scene7(n,i):i.convert('RGB').save(f'art/{n}.webp',quality=82,method=6);M[n]=list(i.size)
a=Image.open('originals/rice-pot-raw.png').convert('RGB');scene7('ce_pot1',a);scene7('ce_pot2',Image.open('originals/rice-pot-cooked.png'))
m=np.zeros((500,600),'uint8');cv2.ellipse(m,(292,222),(118,60),0,0,360,1,-1);b=np.array(a).astype(float);g=np.array(a.resize((60,50)).resize((600,500),Image.BICUBIC)).astype(float)
yy=np.linspace(0,1,500)[:,None,None];flat=np.array([246,239,224])*(1-yy*.05)+np.zeros((500,600,3));w=cv2.GaussianBlur(m.astype(float),(31,31),0)[...,None];scene7('ce_pot0',Image.fromarray((b*(1-w)+flat*w).clip(0,255).astype('uint8')))
e=Image.open('art/ce_gran2.webp').convert('RGBA');m=np.zeros((270,405),'uint8');cv2.ellipse(m,(202,178),(90,36),0,0,360,1,-1);m[184:]=0
v=np.array(e).astype(float);w=cv2.GaussianBlur(m.astype(float),(13,13),0)[...,None];w[186:]=0;v[...,:3]=v[...,:3]*(1-w)+np.array([222,212,196])*w;save('ce_empty',Image.fromarray(v.astype('uint8')),270)
P=parts('wine-glasses-teaspoons.png',1)
for n,x in(('wg0',125),('wg1',375),('wg2',625)):save(n,at(P,x,220),420)
save('tspoon',at(P,810,220),330)
# the new front of the shul takes the place of the old one everywhere; the side door, for Yizkor
Image.open('originals/shul-exterior.png').convert('RGB').resize((1200,800),Image.LANCZOS).save('art/out.webp',quality=82,method=6)
scene7('yz_side',Image.open('originals/shul-side-door.png'))
# the yard at night for Kiddush Levana, the third meal, the leaf of the wall calendar, and the jug with its broken seal
# (the yard at night has since made way for the porch: prep_suit_moon_window.py)
scene7('third',Image.open('originals/shul-third-meal-round-tables.png'))
c=Image.open('originals/blank-calendar.png').convert('RGB');scene7('lu_cal',c.resize((820,1230),Image.LANCZOS))
scene7('ti_day',Image.open('originals/tisha-shul-day.png'))
# the washing at Chol Hamoed. The machine with its door shut is made from the open one: the left side is the right side turned round, and the door is drawn in chol-hamoed.js
for n,f in(('ch_wm0','washing-machine-empty'),('ch_wm1','washing-machine-loaded')):scene7(n,Image.open(f'originals/{f}.png'))
a=Image.open('originals/washing-machine-loaded.png').convert('RGB');b=a.copy();b.paste(a.crop((518,250,700,690)).transpose(Image.FLIP_LEFT_RIGHT),(48,250));b.paste(b.crop((48,250,96,690)).transpose(Image.FLIP_LEFT_RIGHT),(0,250));scene7('ch_wm2',b)
P=parts('laundry-folded.png',1)
for n,x,y in(('wa_sh0',185,310),('wa_sh1',545,310),('wa_bl0',900,315),('wa_bl1',1260,315),('wa_tr',185,755),('wa_sk',545,755),('wa_so',890,760),('wa_to',1255,765)):save(n,at(P,x,y),240)
json.dump(M,open('art/meta.json','w'))
# the jug with its seal broken, the same size as the sealed one
a=np.array(Image.open('originals/oil-jug-broken.png').convert('RGB')).astype(int);r,g,b=a[...,0],a[...,1],a[...,2];k=g-np.maximum(r,b)
al=np.clip(1-(k-25)/90,0,1);a[...,1]=np.where(k>0,np.maximum(r,b)+np.minimum(k,8),g)
o=Image.fromarray(np.dstack([a,al*255]).clip(0,255).astype('uint8'),'RGBA');o=o.crop(o.getchannel('A').point(lambda v:255*(v>40)).getbbox()).resize(tuple(M['pp_jug']),Image.LANCZOS)
o.save('art/pp_jugb.webp',quality=90,method=6);M['pp_jugb']=list(o.size);json.dump(M,open('art/meta.json','w'))
