"""The television in the living room, and the puppet theatre for the show on Purim.   python3 tools/prep39.py"""
import json, os, sys, numpy as np, cv2
from PIL import Image
sys.argv=['x'];src=open('tools/prep38.py').read();ns={}
exec(src[:src.index('def figures')],ns);key,save,m=ns['key'],ns['save'],ns['m']
def parts(a,least):
    c,l,s,_=cv2.connectedComponentsWithStats((a[...,3]>90).astype('uint8'));B=[]
    for i in range(1,c):
        if s[i,4]>least:x,y,w,h=s[i,:4];q=a[y:y+h,x:x+w].copy();q[l[y:y+h,x:x+w]!=i]=0;B.append((y>a.shape[0]*.45,x,q))
    return [b[2] for b in sorted(B,key=lambda b:b[:2])]
big=lambda q,h:np.array(Image.fromarray(q).resize((round(q.shape[1]*h/q.shape[0]),h),Image.LANCZOS))
# the set stands where the footstool was, by day and by night. A clean copy of each room is kept in originals/
tv=max(parts(key('originals/television.png'),20000),key=lambda q:q.size)
for n in('living','living_n'):
    keep=f'originals/{n}-before-television.webp'
    if not os.path.exists(keep):open(keep,'wb').write(open(f'art/{n}.webp','rb').read())
    r=np.array(Image.open(keep).convert('RGBA'));d=np.array(Image.open('originals/living-before-television.webp').convert('RGBA'))
    W=340;q=np.array(Image.fromarray(tv).resize((W,round(tv.shape[0]*W/tv.shape[1])),Image.LANCZOS)).astype(float);H=q.shape[0];x,y=1155,872-H
    if n!='living':# as dark as the room is there
        s=lambda z:z[600:860,1000:1500,:3].reshape(-1,3).astype(float).mean(0)
        q[...,:3]*=s(r)/s(d)
    sh=np.zeros(r.shape[:2],np.float32);cv2.ellipse(sh,(x+W//2,868),(W//2+14,13),0,0,360,.42,-1);sh=cv2.GaussianBlur(sh,(0,0),7)[...,None];o=r[...,:3]*(1-sh)
    al=q[...,3:]/255;o[y:y+H,x:x+W]=o[y:y+H,x:x+W]*(1-al)+q[...,:3]*al
    Image.fromarray(np.dstack([np.clip(o,0,255),r[...,3]]).astype('uint8')).save(f'art/{n}.webp',quality=84,method=6);print(n,x,y,W,H,os.path.getsize(f'art/{n}.webp'))
t=key('originals/purim-puppet-theatre.png');q=parts(t,60000)[0];save('theatre',np.array(Image.fromarray(q).resize((1000,round(q.shape[0]*1000/q.shape[1])),Image.LANCZOS)),80);print('theatre',m['theatre'])
P=parts(key('originals/purim-paper-puppets.png'),4000);assert len(P)==6,len(P)
for n,q in zip(('pp_est','pp_queen','pp_mord','pp_haman','pp_king','pp_throne'),P):save(n,big(q,440),82);print(n,m[n])
# the Chanukah puppets, from left to right. foot: how much of the height is above the stick
a=key('originals/chanukah-paper-puppets.png');c,l,st,_=cv2.connectedComponentsWithStats((a[...,3]>90).astype('uint8'));I=sorted([i for i in range(1,c) if st[i,4]>4000],key=lambda i:st[i,0]);assert len(I)==6,len(I)
for n,i,h in zip(('pp_yeh','pp_mat','pp_greek','pp_sol','pp_jug','pp_men'),I,(440,440,440,440,260,440)):
    x,y,w,H=st[i,:4];q=a[y:y+H,x:x+w].copy();q[l[y:y+H,x:x+w]!=i]=0;wide=(q[...,3]>90).sum(1);foot=np.where(wide>30)[0].max()/H;save(n,big(q,h),82);print(n,m[n],'foot',round(foot,3))
# the Pesach puppets, in two rows of three
a=key('originals/pesach-paper-puppets.png');c,l,st,_=cv2.connectedComponentsWithStats((a[...,3]>90).astype('uint8'));I=sorted([i for i in range(1,c) if st[i,4]>4000],key=lambda i:(st[i,1]>a.shape[0]*.45,st[i,0]));assert len(I)==6,len(I)
for n,i,h in zip(('pp_mosh','pp_mir','pp_phar','pp_bas','pp_frog','pp_dough'),I,(440,400,440,320,300,300)):
    x,y,w,H=st[i,:4];q=a[y:y+H,x:x+w].copy();q[l[y:y+H,x:x+w]!=i]=0;wide=(q[...,3]>90).sum(1);foot=np.where(wide>45)[0].max()/H;save(n,big(q,h),82);print(n,m[n],'foot',round(foot,3))
json.dump(m,open('art/meta.json','w'),separators=(',',':'))
