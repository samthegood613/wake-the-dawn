import json,os,numpy as np,cv2
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as nd
from prep import key,U,L,feats
s=open('prep13.py').read();exec(s[s.index("exec(open"):s.index("P=cut(")])
O=lambda f:Image.open(U+f).convert('RGB') if '.' in f else Image.open(U+f+'-image.jpg').convert('RGB')
# pyjama walks
cut('a7ba98a9','m',['pa1','pa2','pa3',None,'pa5','pa4'],.28,.58);cut('ff2e4d44','w',['pa1','pa2','pa3',None,'pa5','pa4'],.29,0)
for w in 'mw':
    for i in range(1,6):
        for o in('_g','_p'):os.remove(f'art/{w}_pa{i}{o}.webp');m.pop(f'{w}_pa{i}{o}')
    for i in range(3):
        if os.path.exists(f'art/{w}_pw{i}.webp'):os.remove(f'art/{w}_pw{i}.webp')
    if os.path.exists(f'art/{w}_pwalk2.webp') and 1:os.rename(f'art/{w}_pwalk2.webp',f'old_{w}_pwalk2.webp')
# bread
k=key(O('a35f6609'),60,150)
for n,(a,b) in(('br0',(100,890)),('br1',(910,1700)),('br2',(1715,2505))):save(k.crop((a,270,b,840)).resize((560,404),Image.LANCZOS),n,86)
# pouring: line the four panels up on the hand that holds the cup
a=np.array(O('92c30c7c'));g=cv2.cvtColor(a,cv2.COLOR_RGB2GRAY);tx,ty=742,560;T=g[ty:ty+230,tx:tx+100];Z=[]
for i,x in enumerate((0,655,1300,1946)):
    r=cv2.matchTemplate(g[500:840,x:x+300],T,cv2.TM_CCOEFF_NORMED);_,v,_,l=cv2.minMaxLoc(r);X=x+l[0]-tx+667;Y=500+l[1]-ty+190;Z.append((X,Y));print('pour',i,round(v,3),X,Y)
for i,(X,Y) in enumerate(Z):
    X=max(X,[2,657,1302,1948][i]);p=Image.fromarray(a[Y:Y+742,X:X+598]);save(p.resize((640,794),Image.LANCZOS),f'po{i}',84)
A=[np.array(Image.open(f'art/po{i}.webp').convert('RGB')).astype('float32') for i in range(4)]
d=np.abs(A[2]-A[1]).max(-1);w=cv2.GaussianBlur((cv2.GaussianBlur(d,(0,0),4)>22).astype('float32'),(0,0),7);H,W=d.shape;yy,xx=np.mgrid[:H,:W].astype('float32');w*=1-cv2.GaussianBlur(((xx<.68*W)&(yy<.46*H)|(xx<.42*W)&(yy<.74*H)|(yy>.93*H)).astype('float32'),(0,0),9)
for n,ph in(('poa',0),('pob',2.6)):
    dx=w*(3.2*np.sin(yy/17+ph)+2*np.sin(yy/7+xx/31+ph*2));dy=w*3*np.sin(xx/19+yy/23+ph*1.7);save(Image.fromarray(cv2.remap(A[2],xx+dx,yy+dy,1,borderMode=cv2.BORDER_REPLICATE).clip(0,255).astype('uint8')),n,78)
# ark: crosses off the crowns
a=np.array(O('ff263c5f'));k=a.shape[1]/2352;mk=np.zeros(a.shape[:2],'uint8')
for x0,y0,x1,y1 in((1024,662,1052,690),(1163,649,1191,680),(1303,662,1331,690),(1033,808,1044,820),(1170,797,1184,811),(1312,807,1325,820)):mk[int(y0*k):int(y1*k),int(x0*k):int(x1*k)]=255
a=a.copy()
for x0,y0,x1,y1 in((1022,660,1054,688),(1161,647,1193,678),(1301,660,1333,688)):
    x0,y0,x1,y1=[int(v*k) for v in(x0,y0,x1,y1)];dx=int(36*k);f=cv2.GaussianBlur(np.pad(np.ones((y1-y0-4,x1-x0-6),'float32'),((4,0),(3,3))),(0,0),1.6)[...,None];f[-3:]=np.minimum(f[-3:]*1.6,1);A_=a[y0:y1,x0-dx:x1-dx].astype('float32');B_=a[y0:y1,x0+dx:x1+dx].astype('float32');t=np.linspace(0,1,x1-x0)[None,:,None];a[y0:y1,x0:x1]=(((A_*(1-t)+B_*t)*f+a[y0:y1,x0:x1]*(1-f))).astype('uint8')
mk[:int(760*k)]=0;a=cv2.inpaint(a,mk,4,cv2.INPAINT_TELEA);ark=Image.fromarray(a);save(ark.crop([int(v*k) for v in(590,130,1770,1500)]).resize((900,1045),Image.LANCZOS),'ark',82)
save(O('40a8ea02').resize((1200,800),Image.LANCZOS),'bimah',80)
# men standing: the strap across the back comes off, the ones over the shoulders stay
q=Image.open(U+'c45f183d-image.png').convert('RGB');a=np.array(q);v=a.max(-1)
for x0,y0,x1,y1 in((150,171,212,193),(480,206,540,228),(808,176,872,203),(1136,197,1197,220)):
    mk=np.zeros(a.shape[:2],'uint8');mk[y0:y1,x0:x1]=((v[y0:y1,x0:x1]<150)*255).astype('uint8');mk=cv2.dilate(mk,np.ones((3,3),'uint8'));a=cv2.inpaint(a,mk,4,cv2.INPAINT_TELEA)
kk=key(Image.fromarray(a),60,150);B=np.array(kk);S=[]
for n,x0,x1 in((0,40,330),(2,380,640),(1,690,990),(3,1010,1320)):
    b=B[:,x0:x1];ys,xs=np.where(b[...,3]>90);c=Image.fromarray(b[ys.min():ys.max()+1,xs.min():xs.max()+1]);save(c,f'km{n}l',88);S.append(c)
# the unmade bed, on our own bed
bed=np.array(Image.open('art/bed.webp').convert('RGB'));N=bed.shape[0];new=np.array(O('61d34363').resize((1932,1932),Image.LANCZOS))
PL=[(748,1012),(1008,978),(1022,1034),(1078,1034),(1078,978),(1332,1014),(1322,1142),(1424,1172),(1492,1262),(1520,1342),(1558,1432),(1538,1540),(1440,1500),(1380,1490),(1376,1560),(1442,1596),(1300,1640),(1180,1590),(1120,1512),(1122,1452),(700,1466),(640,1500),(572,1544),(552,1410),(610,1296),(574,1296),(582,1262),(640,1196),(742,1144)]
pm=Image.new('L',(1932,1932));ImageDraw.Draw(pm).polygon(PL,fill=1);pm=np.array(pm);r=cv2.dilate(pm,np.ones((25,25),'uint8'));inn=cv2.erode(pm,np.ones((25,25),'uint8'))
gc=np.where(inn>0,cv2.GC_FGD,np.where(r>0,cv2.GC_PR_FGD,cv2.GC_BGD)).astype('uint8');gc[(r>0)&(pm==0)]=cv2.GC_PR_BGD
hv=cv2.cvtColor(new,cv2.COLOR_RGB2HSV);rust=(hv[...,0]<11)&(hv[...,1]>120)&(hv[...,2]<190)&~((np.mgrid[:1932,:1932][0]>1050)&(np.mgrid[:1932,:1932][0]<1150)&(np.mgrid[:1932,:1932][1]>970)&(np.mgrid[:1932,:1932][1]<1150));gc[rust&(inn==0)]=cv2.GC_BGD
cv2.grabCut(new[:,:,::-1].copy(),gc,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK);M=((gc==1)|(gc==3)).astype('uint8');M=cv2.morphologyEx(M,cv2.MORPH_OPEN,np.ones((5,5),'uint8'));lb,n=nd.label(M);M=(lb==np.bincount(lb[lb>0]).argmax());M=nd.binary_fill_holes(M)
al=cv2.GaussianBlur(M.astype('float32'),(0,0),1);c=(new.astype('float32')*np.array((1.14,1.075,1.02))+np.array((8,4,4))).clip(0,255)
f=N/1932;sx,sy=.985*f,.965*f;mat=np.array([[sx,0,(56)*f],[0,sy,(12)*f]],'float32')
c2=cv2.warpAffine(c,mat,(N,N),flags=cv2.INTER_AREA);al2=cv2.warpAffine(al,mat,(N,N),flags=cv2.INTER_AREA)[...,None]
day=(bed*(1-al2)+c2*al2).clip(0,255).astype('uint8')
bn=np.array(Image.open('art/bed_n.webp').convert('RGB'));ok=(np.mgrid[:N,:N][0]>N*.45)&(np.mgrid[:N,:N][0]<N*.85)&(np.mgrid[:N,:N][1]>N*.2)&(np.mgrid[:N,:N][1]<N*.85)
wh=ok&(bed.min(-1)>205);gn=bn[wh].mean(0)/bed[wh].mean(0);print('night gain',gn.round(2));ng=c2*gn
ys,xs=np.where(al2[...,0]>.02);bx=(xs.min(),ys.min(),xs.max()+1,ys.max()+1);print('bed box',N,bx)
for n,z in(('unm',c2),('unm_n',ng)):save(Image.fromarray(np.dstack([z,al2*255]).clip(0,255).astype('uint8'),'RGBA').crop(bx),n,84)
m['unm_box']=[round(v*m['bed'][0]/N if 'bed' in m else v*800/N,1) for v in bx]
bw=lambda n:np.ptp(np.where((np.array(Image.open(f'art/{n}.webp').convert('RGBA'))[...,3]>90).sum(0)>60)[0])
for i in range(4):m[f'kmk{i}']=round(float(bw(f'km{i}s'))/float(m[f'km{i}l'][0])*(1.0 if i in(0,2) else 1.12),3)
print([m[f'kmk{i}'] for i in range(4)],m['unm_box'])
json.dump(m,open('art/meta.json','w'))
o=Image.new('RGB',(2000,1500),(150,160,170));o.paste(Image.fromarray(day).resize((760,760)),(0,0));o.paste(Image.open('art/ark.webp').resize((620,720)),(770,0));x=0
for i in range(4):o.paste(Image.open(f'art/po{i}.webp').resize((150,186)),(1400+x%450,(x//450)*190));x+=155
x=0
for i in S:o.paste(i,(x,770),i);x+=i.width+20
for w in 'mw':
    for i in range(1,6):q=Image.open(f'art/{w}_pa{i}.webp').resize((123,220));o.paste(q,(1250+(i-1)*140,770 if w=='m' else 1000),q)
x=1250
for n in('br0','br1','br2'):q=Image.open(f'art/{n}.webp').resize((240,173));o.paste(q,(x,1260),q);x+=245
o.save('q.png')
