import json,numpy as np
from PIL import Image
from scipy import ndimage as nd
from prep import key,L,U
m=json.load(open('art/meta.json'))
def figs(im):
    k=key(im.convert('RGB'),60,150);a=np.array(k)[...,3]>60;lb,_=nd.label(nd.binary_dilation(a,iterations=2));sl=nd.find_objects(lb);big=sorted([s for s in sl if (s[0].stop-s[0].start)>im.height*.3],key=lambda s:(round(s[0].start/im.height*2.2),s[1].start));return k,big
def face(im,i,n):
    k,b=figs(im);ys,xs=b[i];h=ys.stop-ys.start;s=int(h*.30);prof=np.array(k)[ys.start:ys.start+int(h*.12),xs.start:xs.stop,3].sum(0);cx=xs.start+int((prof*np.arange(len(prof))).sum()/prof.sum())
    c=k.crop((cx-s//2,ys.start-int(s*.1),cx+s-s//2,ys.start+int(s*.9))).transpose(Image.FLIP_LEFT_RIGHT).resize((340,340),Image.LANCZOS);c.save(f'art/{n}.webp',quality=88,method=6);m[n]=[340,340];return c
man=L('man');wom=L('woman');new=Image.open(U+'b96f28eb-image.jpg')
F=[face(man,0,'face_mp'),face(man,4,'face_m'),face(wom,0,'face_wp'),face(new,0,'face_w')]
t=Image.open(U+'f51525a6-image.jpg').convert('RGB');t=t.crop((20,1080,320,1600)).resize((300,520),Image.LANCZOS);t.save('art/towel.webp',quality=84,method=6);m['towel']=[300,520]
json.dump(m,open('art/meta.json','w'))
o=Image.new('RGB',(1700,540),(150,170,175))
for i,f in enumerate(F):o.paste(f,(i*345,0),f)
o.paste(t,(1385,0));o.save('q.png')
