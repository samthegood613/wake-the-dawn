"""The things on the table for a meal, cut out of the paintings in originals/: the challot, the salt, a salad, soup and chicken,
and two tables to sit at. Run from the project folder."""
import json
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
M=json.load(open('art/meta.json'))
def save(n,i,h=None):
    if h:i=i.resize((round(i.width*h/i.height),h),Image.LANCZOS)
    i.save(f'art/{n}.webp',quality=86,method=6);M[n]=[i.width,i.height]
def parts(f,green):
    a=np.asarray(Image.open('originals/'+f.strip('#')).convert('RGB')).astype(int);h,w,_=a.shape
    bg=(a[...,1]>150)&(a[...,0]<110)&(a[...,2]<110) if green else (a.min(2)>(236 if f.endswith('#') else 196))&(a.max(2)-a.min(2)<14)
    lab,n=nd.label(bg);edge=set(np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]))-{0}
    solid=~np.isin(lab,list(edge)) if not green else ~bg
    solid=nd.binary_opening(solid,iterations=1)
    L,n=nd.label(nd.binary_dilation(solid,iterations=4));out=[]
    for k,s in enumerate(nd.find_objects(L),1):
        if (s[0].stop-s[0].start)*(s[1].stop-s[1].start)<4000:continue
        m=(L==k)&solid;m=nd.binary_erosion(m,iterations=1)
        rgb=a.copy()
        if green:
            e=nd.binary_dilation(~m,iterations=4);rgb[...,1]=np.where(e,np.minimum(rgb[...,1],np.maximum(rgb[...,0],rgb[...,2])+10),rgb[...,1])
        al=Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8))
        i=Image.fromarray(rgb.astype('uint8')).convert('RGBA');i.putalpha(al);out.append(((s[1].start,s[0].start),i.crop((s[1].start,s[0].start,s[1].stop,s[0].stop))))
    return out
def at(L,x,y):return next(i for (a,b),i in L if a<=x<=a+i.width and b<=y<=b+i.height)
if __name__=='__main__':
    P=parts('shabbat-table-props.png',0)
    save('ml_two',at(P,270,200),260);save('ml_cov',at(parts('shabbat-table-props.png#',0),730,190),250);save('ml_cut',at(P,560,470),250);save('ml_salt',at(P,384,750),190);save('ml_salad',at(P,656,750),200)
    F=parts('wedding-food.png',1);k=1536/500
    save('ml_soup',at(F,62*k,243*k),220);save('ml_chick',at(F,192*k,243*k),230)
    for n,f in(('ml_many','sheva-brachot-table'),('ml_home','kitchen-counter-close')):
        i=Image.open(f'originals/{f}.png').convert('RGB');i=i.resize((900,round(i.height*900/i.width)),Image.LANCZOS);save(n,i)
    json.dump(M,open('art/meta.json','w'))
    print({k:v for k,v in M.items() if k.startswith('ml_')})
