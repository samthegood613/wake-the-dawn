"""The Three Weeks and Elul, played by hand: the clothes rail taken apart, so that the jersey and the socks can be carried to the till, and the open book.
From originals/bookshelf-spines-and-open-book.png and art/tw_rail.webp. Run once from the repository root."""
import json,numpy as np,cv2
from PIL import Image,ImageDraw
M=json.load(open('art/meta.json'))
def save(im,n):im.save(f'art/{n}.webp',quality=86,method=6);M[n]=list(im.size)
r=Image.open('art/tw_rail.webp').convert('RGBA');a=np.array(r);R,G,B=[a[...,i].astype(int) for i in range(3)]
# the bare rail: its own bar laid over the hooks, and the white between its posts cut out
b=r.copy();bar=r.crop((290,6,378,30))
for x in range(95,486,88):b.paste(bar.crop((0,0,min(88,486-x),24)),(x,6))
d=np.array(b);d[30:386,92:484]=0;white=(d[...,:3].min(axis=2)>236);d[white]=0;save(Image.fromarray(d),'tw_rail0')
def soft(mask):return cv2.GaussianBlur(mask.astype(np.uint8)*255,(0,0),.8)
def grab(mask,n,k=1):
    out=a.copy();out[...,3]=np.minimum(out[...,3],soft(mask));im=Image.fromarray(out);im=im.crop(im.getchannel('A').point(lambda v:255*(v>40)).getbbox());save(im,n)
# the jersey: what is green, its ink edge, and its hanger
g=((G>R+6)&(G>B+4)).astype(np.uint8);g[:,:104]=0;g[:,300:]=0
g=cv2.morphologyEx(g,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8));g=cv2.dilate(g,np.ones((5,5),np.uint8))
n,l,s,_=cv2.connectedComponentsWithStats(g);g=(l==1+s[1:,4].argmax())
h=Image.new('L',r.size,0);ImageDraw.Draw(h).polygon([(160,80),(164,72),(190,46),(186,40),(184,22),(188,14),(196,12),(202,20),(200,44),(226,70),(230,80),(195,86)],fill=1)
h=np.array(h).astype(bool)&(a[...,:3].min(axis=2)<232);grab(g|h,'tw_jersey')
# the socks, folded over the bar
w=np.zeros(a.shape[:2],bool);box=(slice(10,145),slice(366,472));sub=a[box][...,:3].astype(int)
grey=(sub.max(axis=2)-sub.min(axis=2)<22)&(sub.min(axis=2)<238);grey=cv2.morphologyEx(grey.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))
n,l,s,_=cv2.connectedComponentsWithStats(grey);keep=np.isin(l,[i for i in range(1,n) if s[i,4]>600]);w[box]=keep;grab(w,'tw_socks')
# the open book, on green
o=Image.open('originals/bookshelf-spines-and-open-book.png').convert('RGB').crop((300,440,1240,1010));o=np.array(o);hs=cv2.cvtColor(o,cv2.COLOR_RGB2HSV)
m=~((hs[...,0]>45)&(hs[...,0]<75)&(hs[...,1]>150));m=cv2.erode(m.astype(np.uint8),np.ones((3,3),np.uint8));n,l,s,_=cv2.connectedComponentsWithStats(m);m=l==1+s[1:,4].argmax()
im=Image.fromarray(np.dstack([o,soft(m)]));im=im.crop(im.getchannel('A').point(lambda v:255*(v>40)).getbbox());save(im.resize((720,round(im.height*720/im.width)),Image.LANCZOS),'sid_open')
# the shore at Sea Point, for Tashlich: it fills the phone as it is
save(Image.open('originals/elul-shore.png').convert('RGB'),'elul_shore')
json.dump(M,open('art/meta.json','w'),separators=(',',':'))
