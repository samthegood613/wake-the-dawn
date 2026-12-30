"""The breakfast foods, the chanukiah and its candles, the fire, the dreidel, Noa's rooms, the car, the bonfire and the
Purim table, cut from ChatGPT's paintings. Run once, from the repository root."""
import json, numpy as np
from PIL import Image
from scipy import ndimage as nd
M=json.load(open('art/meta.json'))
def key(f,magenta=False):
    a=np.array(Image.open('originals/'+f).convert('RGB')).astype(float);R,G,B=a[...,0],a[...,1],a[...,2]
    s=(np.minimum(R,B)-G) if magenta else (G-np.maximum(R,B))
    al=np.clip(1-(s-30)/110,0,1);al[al<.06]=0
    if magenta:
        k=np.minimum(R,B);lim=G+12;d=np.clip(k-lim,0,None);a[...,0]-=d;a[...,2]-=d
    else:a[...,1]=np.minimum(G,np.maximum(R,B)+10)
    return np.dstack([a,al*255]).clip(0,255).astype('uint8')
def pieces(a,least=3000):
    l,n=nd.label(nd.binary_dilation(a[...,3]>90,iterations=2));o=nd.find_objects(l);z=np.bincount(l.ravel())
    return [(o[i][1].start,o[i][0].start,o[i][1].stop,o[i][0].stop) for i in range(n) if z[i+1]>least]
def save(im,n,q=88):
    im.save(f'art/{n}.webp',quality=q,method=6);M[n]=list(im.size);print(n,im.size)
if __name__=='__main__':
    a=key('breakfast-banana-rusk-orange-juice.png');P=sorted(pieces(a),key=lambda b:((b[1]+b[3])//2//341,b[0]));print(P)
    for r,k in enumerate(('ba','ru','oj')):
        row=P[r*3:r*3+3];w=max(b[2]-b[0] for b in row)+8;h=max(b[3]-b[1] for b in row)+8;W=int(max(w,h*1.42));H=int(W*298/420)
        if H<h:H=h;W=int(H*420/298)
        for i,b in enumerate(row):
            im=Image.new('RGBA',(W,H),(0,0,0,0));p=Image.fromarray(a).crop(b);im.alpha_composite(p,((W-p.width)//2,H-4-p.height if k!='ba' else (H-p.height)//2));save(im.resize((420,298),Image.LANCZOS),k+str(i))
    a=key('chagim-objects.png');P=sorted(pieces(a,900),key=lambda b:(b[1]>480,b[0]));print(P)
    for n,b,w in zip(('hanuk','cand','flame','tin0','tin1','drei'),P,(760,34,30,240,240,200)):
        p=Image.fromarray(a).crop(b);w=min(w*2 if n in('cand','flame') else w,p.width);save(p.resize((w,round(p.height*w/p.width)),Image.LANCZOS),n)
    a=key('green-convertible-three-views.png',True);P=sorted(pieces(a),key=lambda b:b[0]);print(P)
    for n,b,w in zip(('car2_s','car2_f','car2_b'),P,(420,240,240)):
        p=Image.fromarray(a).crop(b);save(p.resize((w,round(p.height*w/p.width)),Image.LANCZOS),n)
    im=Image.open('originals/noa-three-interior-doorways.png').convert('RGB');print(im.size)
    for i,n in enumerate(('nr_bed','nr_kit','nr_open')):
        c=im.crop((i*im.width//3+4,4,(i+1)*im.width//3-4,im.height-4));save(c.resize((900,round(c.height*900/c.width)),Image.LANCZOS),n,78)
    im=Image.open('originals/lag-baomer-bonfire-source-sheet.png').convert('RGB');save(im.crop((im.width//2+6,8,im.width-8,im.height-8)).resize((620,round((im.height-16)*620/(im.width//2-14))),Image.LANCZOS),'bonf',78)
    im=Image.open('originals/noa-purim-table.png').convert('RGB');save(im.crop((6,6,im.width-6,im.height-6)).resize((900,1350),Image.LANCZOS),'purt',78)
    im=Image.open('originals/rabbi-teaching-at-shul.png').convert('RGB');save(im.crop((6,6,im.width-6,im.height-6)).resize((900,1350),Image.LANCZOS),'rabbi',78)
    import os
    for n in('arch','car_m','car_s'):  # replaced by nr_open and the new car
        if os.path.exists(f'art/{n}.webp'):os.remove(f'art/{n}.webp')
        M.pop(n,None)
    json.dump(M,open('art/meta.json','w'))
