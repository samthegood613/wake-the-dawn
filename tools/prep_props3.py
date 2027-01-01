"""The sky at the end of Shabbat with its three stars, and the pot that stands by the kelim mikveh.
ChatGPT painted originals/evening-sky.png (the bay and the mountain at dusk, inside a drawn border), originals/three-stars.png (three stars on
black) and originals/mikveh-pot-two-handles.png (the pot with two side handles that the dipping paintings show, twice on white paper: with its
lid on and its price tag, and open with the lid leaning on it).
The sky: the border is cropped off, and the top of the sky too, so that the painting fills a phone from side to side.
The stars: black is nothing and white is star, so the brightness is the alpha and the soft glow stays.
The pot: the paper is flooded away from the edge of each view and from inside the loops of the side handles, up to the ink outline, and the
paper the brush mixed into that edge is taken back out, so that no pale rim shows on a dark floor. Both views are at one scale, so the open
pot stands exactly where the shut one stood.
python3 tools/prep_props3.py      (writes art/sky3.webp, art/star0..2.webp, art/k_pot.webp, art/k_pot_t.webp and their sizes in art/meta.json)"""
import json, numpy as np, cv2
from PIL import Image
M=json.load(open('art/meta.json'))
def save(n,im,q=86):
    im.save(f'art/{n}.webp',quality=q,alpha_quality=92,method=6);M[n]=list(im.size);print(n,im.size)

# ---- the sky
s=Image.open('originals/evening-sky.png').convert('RGB').crop((44,256,804,1220))
save('sky3',s,q=84)

# ---- the three stars, each in its own box
t=np.array(Image.open('originals/three-stars.png').convert('RGB')).astype(float)
for i,(x0,y0,x1,y1) in enumerate(((90,300,450,660),(640,50,990,390),(1020,390,1310,680))):
    c=t[y0:y1,x0:x1];a=np.clip((c.max(2)-10)/235,0,1)
    yy,xx=np.mgrid[:c.shape[0],:c.shape[1]];r=np.hypot(xx-c.shape[1]/2,yy-c.shape[0]/2)/(min(c.shape[:2])/2);a*=np.clip((1-r)*6,0,1)   # nothing at the edge of the box
    rgb=np.clip(c/np.maximum(a,.04)[...,None],0,255)
    g=Image.fromarray(np.dstack([rgb,a*255]).astype('uint8'));g=g.resize((round(g.width*.6),round(g.height*.6)),Image.LANCZOS);save(f'star{i}',g,q=90)

# ---- the pot
p=np.array(Image.open('originals/mikveh-pot-two-handles.png').convert('RGB'))
def cut(a,holes):
    h,w=a.shape[:2];seen=(a.min(2)>200).astype('uint8');mk=np.zeros((h+2,w+2),'uint8')
    for x in range(0,w,6):
        for y in(0,h-1):
            if seen[y,x]==1:cv2.floodFill(seen,mk,(x,y),2)
    for y in range(0,h,6):
        for x in(0,w-1):
            if seen[y,x]==1:cv2.floodFill(seen,mk,(x,y),2)
    for q in holes:
        assert seen[q[1],q[0]]==1,q;cv2.floodFill(seen,mk,q,2)
    hard=np.where(seen==2,0,255).astype('uint8')
    n,l,st,_=cv2.connectedComponentsWithStats(hard,connectivity=8)
    for i in range(1,n):
        if st[i,4]<400:hard[l==i]=0
    al=cv2.GaussianBlur(cv2.erode(hard,np.ones((3,3),'uint8'),iterations=2),(0,0),.9).astype(float)/255
    # un-mix the paper at the edge: a pixel there is paint*k+white*(1-k)
    f=a.astype(float);k=np.clip((255-f.min(2))/70,.05,1)[...,None];edge=(cv2.dilate(255-hard,np.ones((7,7),'uint8'))>0)[...,None]
    f=np.where(edge,255-(255-f)/k,f).clip(0,255);al=np.where(edge[...,0],al*np.clip(k[...,0]*1.6,0,1),al)
    return np.dstack([f,al*255]).astype('uint8')
def trim(g):
    ys,xs=np.where(g[...,3]>24);return g[ys.min():ys.max()+1,xs.min():xs.max()+1]
X0,Y0=30,230
shut=trim(cut(p[Y0:680,X0:580],[(100-X0,372-Y0),(513-X0,371-Y0)]));opn=trim(cut(p[Y0:680,580:1180],[(646-580,373-Y0)]))
k=300/shut.shape[1]
for n,g in(('k_pot_t',shut),('k_pot',opn)):
    im=Image.fromarray(g);save(n,im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS),q=88)
json.dump(M,open('art/meta.json','w'),separators=(',',':'))
