"""Painter's pictures of 1 January 2027, evening: the shul on Simchat Torah, the shul before dawn, and four more fruits for Tu Bishvat.
Run from the project folder."""
import json,sys
sys.path.insert(0,'tools')
import cv2
import numpy as np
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
json.dump(M,open('art/meta.json','w'))
