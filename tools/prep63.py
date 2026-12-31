"""Friday's table and the open fridge, painted on white (originals/shabbat-table-props.png, originals/fridge-open.png).
The table things: two challot on their board, the challot under their cover, the cut challah, the Kiddush cup on its saucer, the wine, the salt,
the salad and the urn. The white is cut away from the edges inwards, so the white of the cover, the saucer and the salt stays; the edge is
feathered, and the white the painter's brush mixed into the edge is taken back out, so that nothing has a pale rim on a dark room.
The fridge: fr_open is the whole painting. fr_no_<food> is the place where that food stood, with the food painted out, to lay over it once it is taken.
Run once from the repository root: python3 tools/prep63.py"""
import json,os,numpy as np,cv2
from PIL import Image
M=json.load(open('art/meta.json'));tot=0
def save(im,n,q=84):
    global tot
    im.save(f'art/{n}.webp',quality=q,alpha_quality=92,method=6);M[n]=[im.width,im.height];tot+=os.path.getsize(f'art/{n}.webp')
def cut(a,pale=226):
    """white reached from the border goes; the edge is soft, and its colour is the paint's own, without the paper"""
    h,w=a.shape[:2];seen=(a.min(axis=2)>pale).astype(np.uint8);mask=np.zeros((h+2,w+2),np.uint8)
    for x in range(0,w,8):
        for y in(0,h-1):
            if seen[y,x]==1:cv2.floodFill(seen,mask,(x,y),2)
    for y in range(0,h,8):
        for x in(0,w-1):
            if seen[y,x]==1:cv2.floodFill(seen,mask,(x,y),2)
    hard=np.where(seen==2,0,255).astype(np.uint8)
    al=cv2.GaussianBlur(cv2.erode(hard,np.ones((3,3),np.uint8)),(0,0),1.0).astype(float)/255
    # un-mix the paper: a pixel is paint*k+white*(1-k), where k is how far it is from white
    f=a.astype(float);k=np.clip((255-f.min(axis=2))/60,0.05,1)[...,None];edge=(cv2.dilate(255-hard,np.ones((7,7),np.uint8))>0)[...,None]
    f=np.where(edge,255-(255-f)/k,f).clip(0,255);al=np.where(edge[...,0],al*np.clip(k[...,0]*1.6,0,1),al)
    return np.dstack([f,al*255]).astype(np.uint8)
def wide(im,w):return im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
def tall(im,h):return im.resize((round(im.width*h/im.height),h),Image.LANCZOS)
def trim(q):
    al=np.array(q)[...,3];ys=np.where((al>24).any(1))[0];xs=np.where((al>24).any(0))[0];return q.crop((xs[0],ys[0],xs[-1]+1,ys[-1]+1))
A=cut(np.array(Image.open('originals/shabbat-table-props.png').convert('RGB')))
# where each thing is on the sheet, with room round it
BOX={'sh_challot':(30,45,515,345),'sh_challot_cover':(510,55,950,335),'sh_kcup':(945,90,1160,305),'sh_challot_cut':(300,340,812,625),
 'sh_urn':(850,365,1170,850),'sh_wine':(85,390,232,860),'sh_salt':(322,660,434,845),'sh_salad':(502,655,812,850)}
COVS,COVAT,BACKAT=1.0,(56,44),(52,58)
SIZE={'sh_challot':400,'sh_challot_cover':360,'sh_challot_cut':360,'sh_kcup':200,'sh_urn':-360,'sh_wine':-360,'sh_salt':-160,'sh_salad':280}
for n,(x0,y0,x1,y1) in BOX.items():
    q=A[y0:y1,x0:x1].copy();c,l,s,_=cv2.connectedComponentsWithStats(cv2.morphologyEx((q[...,3]>40).astype('uint8'),cv2.MORPH_CLOSE,np.ones((25,25))))
    big=1+int(np.argmax(s[1:,4]));q[cv2.dilate((l==big).astype('uint8'),np.ones((5,5)))==0,3]=0   # only the thing itself, not its neighbour's edge
    q=trim(Image.fromarray(q));save(wide(q,SIZE[n]) if SIZE[n]>0 else tall(q,-SIZE[n]),n)
# under the cover the challot are still on their board: the covered challot are laid over the painting of the two on the board
def sheet(box):x0,y0,x1,y1=box;return Image.fromarray(A[y0:y1,x0:x1])
def poly(pts,box,blur=1.2):
    m=np.zeros(A.shape[:2],np.uint8);cv2.fillPoly(m,[np.array(pts,np.int32)],255);m=cv2.GaussianBlur(m,(0,0),blur).astype(float)/255
    q=A.copy();q[...,3]=(q[...,3]*m).astype(np.uint8);x0,y0,x1,y1=box;return Image.fromarray(q[y0:y1,x0:x1])
base=Image.new('RGBA',(560,330));base.alpha_composite(trim(sheet(BOX['sh_challot'])),(40,60))
cv=trim(sheet(BOX['sh_challot_cover']));cv=cv.resize((round(cv.width*COVS),round(cv.height*COVS)),Image.LANCZOS);base.alpha_composite(cv,COVAT)
save(wide(trim(base),400),'sh_challot_cover')
# after Hamotzi there are still two: the whole one lies behind the one that is cut. It is the further loaf of the two on the board
g1=lambda p:[(x/2+20,y/2+30) for x,y in p];g2=lambda p:[((x+560)/2+20,(y+600)/2+30) for x,y in p]
back=trim(poly(g1([(165,300),(175,230),(240,180),(290,130),(400,100),(440,65),(560,60),(650,80),(668,125),(640,150),(560,175),(540,215),(470,225),(440,270),(380,300),(360,340),(350,378),(250,382),(190,365)]),(0,0,600,400)))
front=poly(g2([(160,130),(200,85),(260,50),(340,45),(400,60),(470,65),(520,100),(570,95),(640,125),(662,170),(660,215),(700,190),(770,178),(805,205),(805,235),(850,222),(878,250),(878,290),(870,340),(840,385),(780,420),(690,430),(660,400),(600,418),(545,400),(530,370),(470,368),(420,365),(370,340),(300,325),(260,290),(200,270),(165,200)]),BOX['sh_challot_cut'])
c=Image.new('RGBA',(560,400));c.alpha_composite(sheet(BOX['sh_challot_cut']),(20,90));c.alpha_composite(back,BACKAT);c.alpha_composite(front,(20,90))
save(wide(trim(c),400),'sh_challot_cut')
# the urn with its lid off, for filling at the tap, and the lid by itself to lie beside it
u=Image.open('art/sh_urn.webp').convert('RGBA');w,h=u.size;LID=round(h*.185)
l=np.array(u.crop((0,0,w,LID)));l[-5:,:,3]=0;l[:,:round(w*.1),3]=0;l[:,round(w*.86):,3]=0;save(trim(Image.fromarray(l)),'sh_urn_lid');b=np.array(u);b[:LID-6,:,3]=0
cv2.ellipse(b,(w//2-2,LID+2),(round(w*.335),round(h*.022)),0,0,360,(58,62,70,255),-1,cv2.LINE_AA);cv2.ellipse(b,(w//2-2,LID+2),(round(w*.335),round(h*.022)),0,0,360,(74,48,24,255),2,cv2.LINE_AA)
save(trim(Image.fromarray(b)),'sh_urn_open')
# the fridge
F=np.array(Image.open('originals/fridge-open.png').convert('RGB'));save(Image.fromarray(cut(F,238)),'fr_open',82)
FOOD={'juice':(272,240,384,458),'milk':(462,240,564,458),'yog':(272,560,382,678),'cheese':(418,578,597,686),'salad':(249,774,413,898),'pot':(421,746,618,898),'apples':(432,936,620,1074)}
# each food is painted out row by row, from clean wall and glass beside it, so the shelves' lines go on. FROM is the column the rows are taken from
# on the left and on the right; where only one side is clean, the row is that one colour
FROM={'juice':(267,384),'milk':(457,564),'yog':(267,382),'cheese':(411,411),'salad':(415,415),'pot':(415,415),'apples':(425,425)}
E=F.astype(float)
for k,(x0,y0,x1,y1) in FOOD.items():
    a,b=FROM[k];t=np.linspace(0,1,x1-x0)[None,:,None];l=F[y0:y1,a:a+5].astype(float).mean(1)[:,None];r=F[y0:y1,b:b+5].astype(float).mean(1)[:,None];E[y0:y1,x0:x1]=l*(1-t)+r*t
    E[y0:y1,x0:x1]=cv2.GaussianBlur(E[y0:y1,x0:x1],(0,0),.7)
E=E.clip(0,255).astype(np.uint8)
for k,(x0,y0,x1,y1) in FOOD.items():
    p=6;al=np.zeros(F.shape[:2],np.uint8);al[y0-2:y1+2,x0-2:x1+2]=255;al=cv2.GaussianBlur(al,(0,0),2)
    save(Image.fromarray(np.dstack([E,al])[y0-p:y1+p,x0-p:x1+p]),'fr_no_'+k,86);M['fr_no_'+k]+= [x0-p,y0-p]
json.dump(M,open('art/meta.json','w'),separators=(',',':'));print(tot,'bytes',{k:M[k] for k in M if k.startswith(('sh_ch','sh_k','sh_u','sh_w','sh_sa','fr_'))})
