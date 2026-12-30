import json,numpy as np
from PIL import Image
from scipy import ndimage as nd
from prep import key
U='/mnt/user-data/uploads/'
O=lambda f:Image.open(U+f+'-image.jpg').convert('RGB')
m=json.load(open('art/meta.json'))
def save(i,n,q=82):i.save(f'art/{n}.webp',quality=q,method=6);m[n]=list(i.size)
d=O('5a8216fa');print(d.size);W,H=d.size;k=W/2576
save(d.crop([int(v*k) for v in(0,0,1262,1449)]).resize((700,803),Image.LANCZOS),'dip0');save(d.crop([int(v*k) for v in(1310,0,2572,1449)]).resize((700,803),Image.LANCZOS),'dip1')
def blobs(f,n,minh=.15):
    g=key(O(f),60,150);a=np.array(g);al=a[...,3]>90;lb,_=nd.label(nd.binary_dilation(al,iterations=4));s=[x for x in nd.find_objects(lb) if (x[0].stop-x[0].start)>g.height*minh];print(f,len(s),g.size);return a,lb,s
a,lb,s=blobs('a24260d6',8)
s.sort(key=lambda x:(x[0].start>a.shape[0]*.45,x[1].start))
for x,n in zip(s,['k_bowl_s','k_pot_s','k_mug_s','k_spoon_s','k_bowl','k_pot','k_mug','k_spoon']):
    i=Image.fromarray(a[x]);i.thumbnail((360,360),Image.LANCZOS);save(i,n)
r=O('68c0bccf');save(r.resize((800,round(800*r.height/r.width)),Image.LANCZOS),'mikveh')
r=O('73e4cc7d');save(r.resize((900,round(900*r.height/r.width)),Image.LANCZOS),'noadoor')
c=O('c0739cf4');k=c.width/2576;g=np.array(key(c,60,150));
l=g[:,:int(1240*k)];ys,xs=np.where(l[...,3]>90);i=Image.fromarray(l[ys.min():ys.max()+1,xs.min():xs.max()+1]);i.thumbnail((520,520),Image.LANCZOS);save(i,'h_case')
q=g[:,int(1700*k*0+1625*k):].copy();ys,xs=np.where(q[...,3]>90);i=Image.fromarray(q[ys.min():ys.max()+1,xs.min():xs.max()+1]);i.thumbnail((520,520),Image.LANCZOS);save(i,'h_ham')
a,lb,s=blobs('55739535',3,.5);s.sort(key=lambda x:x[1].start)
for x,n in zip(s,['noa1','noa2','noa3']):
    b=a[x].copy();i=Image.fromarray(b);i=i.resize((round(620*i.width/i.height),620),Image.LANCZOS);save(i,n)
json.dump(m,open('art/meta.json','w'))
