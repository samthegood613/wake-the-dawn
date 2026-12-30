import json,os
from PIL import Image
from prep import key,U
k=key(Image.open(U+'99621ef4-image.jpg').convert('RGB').resize((2496,1664),Image.LANCZOS),60,150);m=json.load(open('art/meta.json'))
for n,x0,x1 in(('flL0',105,328),('flR0',334,557),('flL1',682,911),('flR1',917,1150)):
    c=k.crop((x0*2,240,x1*2,1500));w=round(c.width*420/c.height);c.resize((w,420),Image.LANCZOS).save(f'art/{n}.webp',quality=88,method=6);m[n]=[w,420]
c=k.crop((200,240,1110,1430));c.resize((round(c.width*300/c.height),300),Image.LANCZOS).save('art/o_flats.webp',quality=86,method=6);m['o_flats']=[round(c.width*300/c.height),300]
for n in('hL_sh','hR_sh','shL0','shL1','shL2','shR0','shR1','shR2'):
    m.pop(n,None);os.path.exists(f'art/{n}.webp') and os.remove(f'art/{n}.webp')
json.dump(m,open('art/meta.json','w'))
