"""The Omer, done with my hands: Noa's living room on Yom HaShoah (originals/zikaron-basalon.png) and the same candle before it is lit,
the three pages of her album (originals/zikaron-album-pages.png), Josh standing (originals/leah-and-josh-standing.png) and the flags (originals/atzmaut-shul-flags.png).
Run once from the repository root: python3 tools/prep_omer_hands.py"""
import json,sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter
sys.path.insert(0,'tools')
from prep23 import key,pieces
M=json.load(open('art/meta.json'))
def save(n,i,q=80):i.save(f'art/{n}.webp',quality=q,method=6);M[n]=[i.width,i.height]
s=Image.open('originals/zikaron-basalon.png').convert('RGB');save('zik',s.resize((768,1152),Image.LANCZOS))
# before it is lit: the green of her skirt from beside the glass is laid over the flame, then the glass and the top of the candle are drawn again, with a wick
k=4;c=(440,930,570,1104);u=s.crop(c);g=s.crop((366,930,496,1104))
m=Image.new('L',u.size,0);ImageDraw.Draw(m).rounded_rectangle((25,10,103,114),14,fill=255);u=Image.composite(g,u,m.filter(ImageFilter.GaussianBlur(3)))
b=Image.new('L',u.size,0);ImageDraw.Draw(b).rectangle((43,92,87,142),fill=255);o=s.crop(c);a=np.asarray(o).astype(float)*np.array([.84,.84,.88]);u=Image.composite(Image.fromarray(a.clip(0,255).astype('uint8')),u,b.filter(ImageFilter.GaussianBlur(1)))
v=u.resize((u.width*k,u.height*k),Image.LANCZOS);L=Image.new('RGBA',v.size,(0,0,0,0));d=ImageDraw.Draw(L);q=lambda *t:tuple(z*k for z in t)
d.rectangle(q(31,60,100,112),fill=(225,225,200,26));d.ellipse(q(42,82,88,98),fill=(222,212,184,255),outline=(120,96,60,255),width=5);d.line(q(65,90,66,78),fill=(50,38,30,255),width=8)
for x in (31,100):d.line(q(x,62,x,118),fill=(206,200,170,230),width=7)
d.ellipse(q(31,53,100,71),outline=(214,208,178,240),width=7);v.paste(L,(0,0),L);v=v.resize(u.size,Image.LANCZOS)
m=Image.new('L',u.size,0);ImageDraw.Draw(m).rectangle((10,10,119,160),fill=255);v=Image.composite(v,s.crop(c),m.filter(ImageFilter.GaussianBlur(4)))
save('zik_out',v.resize((98,130),Image.LANCZOS),90)
al=Image.open('originals/zikaron-album-pages.png').convert('RGB');w=al.width/3
for i in range(3):save(f'zik_p{i+1}',al.crop((round(i*w)+8,6,round((i+1)*w)-8,718)).resize((560,568),Image.LANCZOS))
def cut(f,n,h=0,w=0):
    k=key(f);B=sorted([b for b in pieces(k) if (b[2]-b[0])*(b[3]-b[1])>9000],key=lambda b:(b[1]//200,b[0]));return k,B
k,B=cut('leah-and-josh-standing.png','josh');B.sort(key=lambda b:b[0]);b=B[2];i=Image.fromarray(k[b[1]:b[3],b[0]:b[2]]);save('josh_st',i.resize((round(i.width*620/i.height),620),Image.LANCZOS),84)
k,B=cut('atzmaut-shul-flags.png','flags');b=min(B,key=lambda b:b[1]);i=Image.fromarray(k[b[1]:b[3],b[0]:b[2]]);save('flags',i.resize((620,round(i.height*620/i.width)),Image.LANCZOS),84)
json.dump(M,open('art/meta.json','w'))
