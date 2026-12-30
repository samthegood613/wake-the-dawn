import json,numpy as np,cv2
from PIL import Image
m=json.load(open('art/meta.json'));R=Image.new('RGB',(1900,240),(150,160,170))
for j,w in enumerate('mw'):
    x=0
    for n in('stand','a1','a2','a3','a4','a5'):
        i=Image.open(f'art/{w}_{n}.webp').convert('RGBA');h=70;i=i.crop((0,i.height-h,i.width,i.height));a=np.array(i);hv=cv2.cvtColor(a[...,:3],cv2.COLOR_RGB2HSV).astype(float);S,V=hv[...,1],hv[...,2];H=hv[...,0]
        if w=='m':k=(np.abs(cv2.GaussianBlur(a[...,2].astype('float32')-a[...,0].astype('float32'),(0,0),1.6))<11)&(V<190)&(a[...,3]>40)
        else:k=((H<24)&(S>75)&(V<205)&(V>45))&(a[...,3]>40)&(np.arange(h)[:,None]>3)
        k=cv2.morphologyEx(k.astype('uint8'),cv2.MORPH_OPEN,np.ones((3,3),'uint8'));c,lb,st,_=cv2.connectedComponentsWithStats(k)
        for q in range(1,c):
            if st[q,4]<(230 if w=='m' else 60):k[lb==q]=0
        k=cv2.GaussianBlur(k.astype('float32'),(0,0),.6)[...,None]
        t=np.array((222,214,200) if w=='m' else (246,196,158));f=np.clip((V-20)/85,0,1)*.34+.68 if w=='m' else np.clip((V-60)/110,0,1)*.24+.78
        a[...,:3]=(a[...,:3]*(1-k)+t*f[...,None].clip(0,1)*k).astype('uint8');o=Image.fromarray(a);o.save(f'art/{w}_ft_{n}.webp',quality=86,method=6);m[f'{w}_ft_{n}']=[o.width,h]
        R.paste(o.resize((round(o.width*1.2),84)),(x,j*110),o.resize((round(o.width*1.2),84)));x+=round(o.width*1.2)+8
json.dump(m,open('art/meta.json','w'));R.save('q2.png')
