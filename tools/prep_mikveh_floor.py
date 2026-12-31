"""More floor below the kelim mikveh, so that new dishes stand on stone above the buttons. New courses of stones, each
filled with watercolour taken from the painting's own stones, with ink joints. Run from the repo root: python3 tools/prep_mikveh_floor.py"""
import json,random
from PIL import Image,ImageDraw,ImageFilter
r=random.Random(7);a=Image.open('art/mikveh.webp').convert('RGB');W,H=a.size;TOP,HT,S=1384,300,3
# the insides of four stones at the front of the painting
P=[a.crop(b) for b in((466,1268,590,1292),(152,1295,232,1360),(455,1345,565,1388),(640,1300,718,1338),(285,1318,395,1346))]
o=Image.new('RGBA',(W*S,HT*S));d=ImageDraw.Draw(o);j=lambda v=3:r.uniform(-v,v)*S
y=0
for row,h in enumerate((92,104,112)):
    x=-r.randint(20,120)
    while x<W:
        w=r.randint(150,235);k=16  # the joints lean as the painting's do
        q=[(x*S+j(),y*S+j(1.5)),((x+w)*S+j(),y*S+j(1.5)),((x+w+k)*S+j(),(y+h)*S+j(1.5)),((x+k)*S+j(),(y+h)*S+j(1.5))]
        p=r.choice(P);p=p.transpose(Image.FLIP_LEFT_RIGHT) if r.random()<.5 else p
        fill=p.resize(((w+k+20)*S,(h+12)*S),Image.BICUBIC).filter(ImageFilter.GaussianBlur(1.5))
        m=Image.new('L',o.size);ImageDraw.Draw(m).polygon(q,fill=255)
        c=Image.new('RGB',o.size);c.paste(fill,((x-10)*S,(y-6)*S));o.paste(c,(0,0),m)
        d.line(q+q[:2],fill=(120,98,78,215),width=int(1.7*S),joint='curve');x+=w
    y+=h
o=o.resize((W,HT),Image.LANCZOS);o.save('art/mikveh_floor.webp',quality=82,method=6)
M=json.load(open('art/meta.json'));M['mikveh_floor']=list(o.size);json.dump(M,open('art/meta.json','w'))
