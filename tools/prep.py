import numpy as np
from PIL import Image,ImageOps,ImageFilter
from scipy import ndimage as nd
U='/mnt/user-data/uploads/'
F=dict(bath='fb2a215e-image.jpg',living='2dcbd20b-image.jpg',shul='c822ca76-image.jpg',bedX_n='b4da5dbb-image.jpg',view_n='25cfb9fd-image.jpg',bath_n='ce88598b-image.jpg',man='a64b2579-image.jpg',woman='ea24827c-image.png',obj='afde0ddf-image.jpg',living_n='225c8ec7-image.jpg',msit='d9631b9e-image.jpg',mlie='7537c085-image.jpg',wlie='7f721ded-image.jpg',wsit='ff968b9d-image.png',bed='0bec2da9-image.jpg',view='84fbe2da-image.jpg')
def L(k,size=None):
    im=ImageOps.exif_transpose(Image.open(U+F[k])).convert('RGB')
    return im.resize(size,Image.LANCZOS) if size else im
def green(a):
    a=a.astype(int);return a[...,1]-np.maximum(a[...,0],a[...,2])
def key(im,lo=40,hi=130,despill=True):
    a=np.array(im).astype(float);g=green(a)
    al=np.clip(1-(g-lo)/(hi-lo),0,1)
    bright=a[...,1]>120; al=np.where(bright,al,1)
    if despill:
        near=nd.binary_dilation(al<.98,iterations=3); m=np.maximum(a[...,0],a[...,2]); a[...,1]=np.where(near,np.minimum(a[...,1],m),a[...,1])
    return Image.fromarray(np.dstack([a,al*255]).clip(0,255).astype('uint8'),'RGBA')
def feats(x):
    r,g,b=x[...,0],x[...,1],x[...,2];o=np.ones_like(r)
    return np.stack([o,r,g,b,r*r,g*g,b*b,r*g,r*b,g*b],-1)
if __name__=='__main__':
    for k in F: print(k,L(k).size)
    # learn day->night from the two rooms painted both ways, and apply it to the chosen bedroom
    X=[];Y=[]
    for a,b,s in(('living','living_n',(588,392)),('bath','bath_n',(392,588))):
        d=np.array(L(a,s).filter(ImageFilter.GaussianBlur(3)))/255.;n=np.array(L(b,s).filter(ImageFilter.GaussianBlur(3)))/255.
        ok=(green(d*255)<40); X.append(feats(d)[ok]);Y.append(n[ok])
    gmix=0
    M,_,_,_=np.linalg.lstsq(np.concatenate(X),np.concatenate(Y),rcond=None)
    bed=L('bed',(1932,1932));from scipy import ndimage as nd;d=np.array(bed)/255.
    sm=np.stack([nd.gaussian_filter(d[...,i],5) for i in range(3)],-1);n=(feats(sm)@M+(d-sm)*.8).clip(0,1); gm=np.clip((green(d*255)-40)/60.,0,1)[...,None]
    yy=np.linspace(0,1,1932)[:,None,None]
    n=n*(1-.0*yy)*(1-gm)+d*gm
    Image.fromarray((n*255).astype('uint8')).save('art/bed_n.png')
    # people in bed: difference from the empty bed, then laid over the chosen bed
    base=np.array(L('bedX_n',(1932,1932))).astype(int)
    boxes=dict(mlie=(720,980,1060,1200),msit=(760,900,1030,1190),wlie=(740,970,1030,1200),wsit=(700,860,1020,1220))
    for k,(x0,y0,x1,y1) in boxes.items():
        im=np.array(L(k,(1932,1932))); df=np.abs(im.astype(int)-base).max(-1)[y0:y1,x0:x1]
        Image.fromarray(im[y0:y1,x0:x1]).save(f'art/{k}_crop.png'); Image.fromarray((df>28).astype('uint8')*255).save(f'art/{k}_d.png')
    ims=[Image.open('art/bed_n.png').resize((900,900))]+[Image.open(f'art/{k}{s}.png').resize((400,360)) for k in boxes for s in('_crop','_d')]
    o=Image.new('RGB',(900+1600,900));o.paste(ims[0],(0,0))
    for i,m in enumerate(ims[1:]): o.paste(m.convert('RGB'),(900+(i//2)*400,(i%2)*370))
    o.save('c8.png')
