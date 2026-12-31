"""The wedding: the bride, the groom, the chuppah, the ketubah, the rings and the glass, cut from ChatGPT's paintings.
Run once, from the repository root."""
import sys;sys.path.insert(0,'tools')
from prep23 import key,pieces,save,M
from PIL import Image
import json
def cut(f,least=3000):
    a=key(f);return Image.fromarray(a),sorted(pieces(a,least),key=lambda b:(b[1]>600,b[0]))
im,P=cut('wedding-characters.png');print(P)
# the veil is see-through, and lets the green background in: take the tint out, and let the light areas show what is behind
import numpy as np
q=np.array(im).astype(float);R,G,B=q[...,0],q[...,1],q[...,2];t=np.clip(G-(R+B)/2,0,None);q[...,1]=G-t;q[...,3]=np.where(t>4,q[...,3]*np.clip(1-t/60,.55,1),q[...,3]);im=Image.fromarray(q.clip(0,255).astype('uint8'))
top=min(b[1] for b in P);bot=max(b[3] for b in P)
for n,b in zip(('wd_w','wd_wv','wd_m','wd_mw'),P):save(im.crop((b[0]-4,top,b[2]+4,bot)),n)
im,P=cut('four-rings.png');print(P)
for n,b in zip(('rg_plain','rg_stone','rg_leaf','rg_stones'),P):save(im.crop(b).resize((260,round((b[3]-b[1])*260/(b[2]-b[0]))),Image.LANCZOS),n)
im,P=cut('wedding-glass.png');print(P)
for n,b in zip(('gls0','gls1'),P):save(im.crop(b).resize((420,round((b[3]-b[1])*420/(b[2]-b[0]))),Image.LANCZOS),n)
for f,n in(('empty-chuppah','chup'),('ketubah-table','ketu'),('jewellers-counter','jewel')):
    i=Image.open(f'originals/{f}.png').convert('RGB');save(i.crop((6,6,i.width-6,i.height-6)).resize((900,1350),Image.LANCZOS),n,78)
json.dump(M,open('art/meta.json','w'))
M=json.load(open('art/meta.json'))
im,P=cut('ezra-three-poses.png');print(P)
top=min(b[1] for b in P);bot=max(b[3] for b in P)
import prep23;prep23.M=M
for n,b in zip(('ez1','ez2','ez3'),P):save(im.crop((b[0]-4,top,b[2]+4,bot)),n)
i=Image.open('originals/married-living-room.png').convert('RGB');save(i.resize((1200,800),Image.LANCZOS),'home2',76)
json.dump(M,open('art/meta.json','w'))
# Sam: "Give the dude a pocket square"
from PIL import ImageDraw
for n,(x0,x1,y) in(('wd_m',(80,101,203)),('wd_mw',(193,214,206))):
    i=Image.open(f'art/{n}.webp').convert('RGBA');z=8;l=Image.new('RGBA',(i.width*z,i.height*z),(0,0,0,0));d=ImageDraw.Draw(l);w=x1-x0
    q=[(x0+1,y+1),(x0+w*.12,y-8),(x0+w*.34,y-13),(x0+w*.5,y-7),(x0+w*.7,y-12),(x0+w*.93,y-6),(x1-1,y+1)];Q=[(a*z,b*z) for a,b in q]
    d.polygon(Q,fill=(250,247,240,255));d.line(Q,fill=(38,34,44,255),width=int(1.5*z),joint='curve')
    for a,b in((1,2),(2,3),(3,4),(4,5)):d.line([(q[a][0]*z,(q[a][1]+2.6)*z),(q[b][0]*z,(q[b][1]+2.6)*z)],fill=(66,112,170,255),width=int(1.3*z))
    d.line([((x0+w*.5)*z,(y-6)*z),((x0+w*.42)*z,y*z)],fill=(150,148,150,255),width=z)
    i.alpha_composite(l.resize(i.size,Image.LANCZOS));i.save(f'art/{n}.webp',quality=90,method=6)
