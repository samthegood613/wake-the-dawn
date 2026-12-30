"""Where the clothes are in each painting of Daniel and Rachel, so that the game can colour them itself.
It finds them by comparing each painting with the green and purple copies made earlier.   python3 tools/prep36.py"""
import glob, json, numpy as np, cv2
from PIL import Image
m=json.load(open('art/meta.json'));t=0
for f in sorted(glob.glob('art/*_g.webp')):
    n=f[4:-7];b=np.array(Image.open(f'art/{n}.webp').convert('RGBA')).astype(int);d=0
    for o in 'gp':
        q=Image.open(f'art/{n}_{o}.webp').convert('RGBA').resize(b.shape[1::-1]);d=np.maximum(d,abs(np.array(q).astype(int)-b)[...,:3].max(-1))
    k=((d>16)&(b[...,3]>90)).astype('uint8');k=cv2.morphologyEx(k,cv2.MORPH_CLOSE,np.ones((9,9),'uint8'))&(b[...,3]>90);k=cv2.morphologyEx(k,cv2.MORPH_OPEN,np.ones((3,3),'uint8'))
    c,l,s,_=cv2.connectedComponentsWithStats(k);big=s[1:,4].max();k=np.isin(l,[i for i in range(1,c) if s[i,4]>big*(.06 if 'read' in n else .03)]).astype('uint8')
    a=cv2.GaussianBlur(k*255,(0,0),.8);o=np.zeros(a.shape+(4,),'uint8');o[...,3]=a
    Image.fromarray(o).save(f'art/mk_{n}.webp',quality=1,alpha_quality=60,method=6);m[f'mk_{n}']=[a.shape[1],a.shape[0]]
    import os;t+=os.path.getsize(f'art/mk_{n}.webp')
json.dump(m,open('art/meta.json','w'),separators=(',',':'));print(t,'bytes')
