# The approved pictures of 30 December: Rachel's three poses in shul (kw3), and the women standing at full length (kw1l, kw2l, kw3l)
import sys,json,numpy as np;sys.path.insert(0,'tools')
from PIL import Image
from scipy import ndimage as nd
from prep import key
m=json.load(open('art/meta.json'));W,H=m['kw']
def parts(f,n):
    a=np.array(key(Image.open('originals/'+f+'.png').convert('RGB'),40,120));lb,_=nd.label(a[...,3]>90);sz=np.bincount(lb.ravel());sz[0]=0;out=[]
    for i in sorted(np.argsort(-sz)[:n],key=lambda i:np.where(lb==i)[1].min()):
        q=a.copy();q[...,3]=np.where(nd.binary_dilation(lb==i,iterations=2),a[...,3],0);ys,xs=np.where(q[...,3]>40);out.append(q[ys.min():ys.max()+1,xs.min():xs.max()+1])
    return out
def body(q):# middle and width of the shoulders, from the lower half, without the raised arm
    r=np.where((q[int(len(q)*.62):int(len(q)*.8),:,3]>90).mean(0)>.5)[0];return(r[0]+r[-1])/2,r[-1]-r[0]
R=parts('rachel-three-prayer-poses',3);s=(H-18)/len(R[0])# as tall as the others when sitting
for q,p in zip(R,'scb'):
    c,_=body(q);im=Image.fromarray(q);im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS);o=Image.new('RGBA',(W,H));o.paste(im,(round(W/2-c*s),H-im.height),im);o.save(f'art/kw3{p}.webp',quality=88,method=6)
sh=lambda q:np.ptp(np.where((np.array(q)[...,3]>90).sum(0)>60)[0])
for q,n in zip(parts('women-standing-in-shul',4),(3,1,2,None)):
    if n is None:continue# the woman in grey has no sitting picture yet
    im=Image.fromarray(q);h=660;im=im.resize((round(im.width*h/im.height),h),Image.LANCZOS);im.save(f'art/kw{n}l.webp',quality=88,method=6);m[f'kw{n}l']=[im.width,h]
# a fourth woman, so everyone can stand: the one in rust, in a blue blouse and a pink scarf
def recolour(n,o):
    a=np.array(Image.open(f'art/{n}.webp').convert('RGBA')).astype(float);c=a[...,:3]/255;hi,lo=c.max(-1),c.min(-1);d=hi-lo+1e-6;r,g,b=c[...,0],c[...,1],c[...,2]
    hue=np.where(hi==r,((g-b)/d)%6,np.where(hi==g,(b-r)/d+2,(r-g)/d+4))*60;sat=d/(hi+1e-6)
    yy=np.arange(len(a))[:,None]/len(a);tall=len(a)>H
    soft=lambda q:np.clip(nd.gaussian_filter(q,.8),0,1)
    xx=np.arange(a.shape[1])[None,:]/a.shape[1];where=((yy>.175)&(yy<.505)) if tall else (yy>(.45 if n.endswith('b') else .385))&~((xx>.62)&(yy<.435)&n.endswith('c'))&~((xx>.7)&(xx<.87)&(yy<.585)&n.endswith('b'))
    red=soft(np.clip((31-np.where(hue>300,hue-360,hue))/5,0,1)*np.clip((sat-.2)/.1,0,1)*where);lum=(c@[.3,.59,.11])[...,None]
    c=c*(1-red[...,None])+np.clip(lum*np.array((.62,.92,1.12))+np.array((.02,.04,.07)),0,1)*red[...,None]
    olive=soft(np.clip((hue-38)/5,0,1)*np.clip((95-hue)/10,0,1)*np.clip((sat-.12)/.08,0,1)*(yy<(.27 if tall else .58)))*(1-red);lum=(c@[.3,.59,.11])[...,None]
    c=c*(1-olive[...,None])+np.clip(lum*np.array((1.22,.86,.9))+np.array((.06,.02,.03)),0,1)*olive[...,None]
    a[...,:3]=c*255;Image.fromarray(a.clip(0,255).astype('uint8'),'RGBA').save(f'art/{o}.webp',quality=88,method=6)
for p in 'scbl':recolour('kw1'+p,'kw0'+p)
m['kw0l']=m['kw1l']
wide=lambda n:np.ptp(np.where((np.array(Image.open(f'art/{n}.webp').convert('RGBA'))[...,3]>90).sum(0)>60)[0])
for i in range(4):m[f'kwk{i}']=round(float(wide(f'kw{i}s'))/m[f'kw{i}l'][0],3)
m['kwk3']=1.25
print([m[f'kwk{i}'] for i in range(4)])
json.dump(m,open('art/meta.json','w'))
