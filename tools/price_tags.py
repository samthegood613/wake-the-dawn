"""Price tags for the four new dishes: white card, ink border, a price in rand and a small barcode, drawn over the clean paintings.
The _s paintings keep their blank labels (prep19 and prep34 still read them). Run from the repo root: python3 tools/price_tags.py"""
import json,random
from PIL import Image,ImageDraw,ImageFont
INK=(58,36,23,255);S=4;F='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def tag(price,w,h,seed):
    r=random.Random(seed);t=Image.new('RGBA',(w*S,h*S));d=ImageDraw.Draw(t);j=lambda:r.uniform(-1.3,1.3)*S
    q=[(3,3),(w/2,2),(w-3,3),(w-2,h/2),(w-3,h-3),(w/2,h-2),(3,h-3),(2,h/2)];q=[(x*S+j(),y*S+j()) for x,y in q]
    d.polygon(q,fill=(255,253,246,255));d.line(q+q[:2],fill=INK,width=4*S,joint='curve')
    f=ImageFont.truetype(F,int(h*.44*S))
    d.text((w*S/2,h*.32*S),price,font=f,fill=INK,anchor='mm')
    # the barcode: thick and thin bars, wide enough apart to stay bars on a phone
    x=w*.16
    while x<w*.82:
        b=r.choice((2.5,2.5,5));d.rectangle([x*S,h*.58*S,(x+b)*S,h*.86*S],fill=INK);x+=b+r.choice((3,4))
    return t
M=json.load(open('art/meta.json'))
# name, price, card size, centre on the painting, tilt
for n,price,w,h,cx,cy,a in (('bowl','R75',150,96,224,158,6),('pot','R189',152,96,107,162,3),('mug','R45',152,106,173,175,5),('spoon','R29',132,88,150,236,36)):
    i=Image.open(f'art/k_{n}_s.webp' if n in('mug','spoon') else f'art/k_{n}.webp').convert('RGBA')
    t=tag(price,w,h,n).rotate(a,Image.BICUBIC,expand=True);t=t.resize((round(t.width/S),round(t.height/S)),Image.LANCZOS)
    i.alpha_composite(t,(cx-t.width//2,cy-t.height//2));i.save(f'art/k_{n}_t.webp',quality=88,method=6);M[f'k_{n}_t']=list(i.size)
json.dump(M,open('art/meta.json','w'))
