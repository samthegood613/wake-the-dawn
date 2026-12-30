import numpy as np,json
from PIL import Image,ImageFilter
m=json.load(open('art/meta.json'));d='art/'
st=Image.open(d+'m_pstand.webp').convert('RGBA');sit=Image.open(d+'msit.webp').convert('RGBA')
print(st.size,sit.size,m['msit'],m['m_pstand'])
def grab(im):
    a=np.array(im).astype(int);h=a.shape[0];top=a[:int(h*.12)]
    blue=(top[...,2]>top[...,0]+4)&(top[...,3]>60);return a,blue
a,b=grab(st);ys,xs=np.where(b);print('kippah box',xs.min(),ys.min(),xs.max(),ys.max())
# shoes for the man, in the black his painted figure wears
for h in 'LR':
    for i in range(3):
        im=np.array(Image.open(f'{d}sh{h}{i}.webp').convert('RGBA')).astype(float);r,g,bl=im[...,0],im[...,1],im[...,2]
        br=np.clip((r-bl-14)/30,0,1)*(1-np.clip((np.mgrid[:420,:im.shape[1]][0]-262)/8,0,1)*0);l=.3*r+.59*g+.11*bl
        t=np.dstack([l*.40+10,l*.42+12,l*.50+18]);im[...,:3]=im[...,:3]*(1-br[...,None])+t*br[...,None]
        Image.fromarray(im.clip(0,255).astype('uint8')).save(f'{d}bk{h}{i}.webp',quality=86,method=6);m[f'bk{h}{i}']=m[f'sh{h}{i}']
json.dump(m,open(d+'meta.json','w'))
o=Image.new('RGB',(1500,620),(120,130,160))
q=st.crop((0,0,st.width,90)).resize((st.width*5,450));o.paste(q,(0,0),q);q=sit.crop((0,0,sit.width,sit.height));k=600/q.height;q=q.resize((int(q.width*k),600));o.paste(q,(560,0),q)
x=1100
for n in('bkL1','bkR2'):i=Image.open(d+n+'.webp');i=i.resize((i.width*3//4,i.height*3//4));o.paste(i,(x,100),i);x+=170
o.save('q.png')
