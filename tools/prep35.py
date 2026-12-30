"""A bagel and a doughnut for the search for chametz, cut from the crust of the painted loaf (art/br0.webp), until ChatGPT paints them.
python3 tools/prep35.py"""
import json, math, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
R=random.Random(4);loaf=Image.open('art/br0.webp').convert('RGB').crop((40,215,340,365)).resize((520,300));meta=json.load(open('art/meta.json'))
def ring(rx,ry,hx,hy,dy):
    m=Image.new('L',(520,400),0);d=ImageDraw.Draw(m);d.ellipse((260-rx,200-ry,260+rx,200+ry),fill=255);d.ellipse((260-hx,200-hy-dy,260+hx,200+hy-dy),fill=0);return m
def body(m,tint,amt):
    t=Image.new('RGB',(520,400));t.paste(loaf.resize((520,400)).filter(ImageFilter.GaussianBlur(3)));a=np.array(t).astype(float)
    a=a*(1-amt)+np.array(tint)*amt
    e=np.array(m.filter(ImageFilter.GaussianBlur(26))).astype(float)/255;y=np.linspace(1.12,.8,400)[:,None]
    a=a*(.62+.45*e)[...,None]*y[...,None];return Image.fromarray(a.clip(0,255).astype('uint8'))
def ink(o,m,w=7):
    e=np.array(m.filter(ImageFilter.MaxFilter(w))).astype(int)-np.array(m.filter(ImageFilter.MinFilter(w))).astype(int)
    o.paste((74,42,22),(0,0),Image.fromarray(e.clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.1)))
def save(o,m,n):
    o=o.convert('RGBA');o.putalpha(m.filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(.8)));o=o.crop(o.getbbox());o.thumbnail((230,230));o.save(f'art/{n}.webp',quality=86,method=6);meta[n]=list(o.size)
m=ring(235,150,62,34,18);o=body(m,(214,150,82),.35);d=ImageDraw.Draw(o)
for _ in range(90):# sesame seeds
    t=R.random()*2*math.pi;k=.42+R.random()*.42;x,y=260+235*k*math.cos(t),188+150*k*math.sin(t);s=Image.new('L',(26,26),0);ImageDraw.Draw(s).ellipse((5,9,21,17),fill=255,outline=255);s=s.rotate(R.random()*180);o.paste((120,78,40),(int(x)-12,int(y)-11),s);o.paste((250,232,196),(int(x)-13,int(y)-13),s)
ink(o,m);save(o,m,'bagel')
m=ring(225,150,56,32,22);o=body(m,(206,140,70),.45);g=Image.new('L',(520,400),0);d=ImageDraw.Draw(g)
d.polygon([(260+(196+12*math.sin(t*7)+8*math.sin(t*4+1))*math.cos(t),184+(112+12*math.sin(t*6+2))*math.sin(t)) for t in [i/90*2*math.pi for i in range(90)]],fill=255);d.ellipse((260-72,178-44,260+72,178+44),fill=0)
c=np.zeros((400,520,3));n=np.array(Image.fromarray(np.random.default_rng(3).integers(0,255,(40,52),'uint8')).resize((520,400),3))/255
c[:]=(231,140,158);c+=(n[...,None]-.5)*34;c*=np.linspace(1.12,.88,400)[:,None,None];o.paste(Image.fromarray(c.clip(0,255).astype('uint8')),(0,0),g);ink(o,g,5)
d=ImageDraw.Draw(o)
for i in range(44):
    t=R.random()*2*math.pi;k=.5+R.random()*.34;x,y=260+215*k*math.cos(t),182+126*k*math.sin(t);q=R.random()*3.14;col=[(255,236,170),(120,170,200),(255,255,250),(150,190,120)][i%4]
    if g.getpixel((int(x),int(y)))<200:continue
    d.line((x,y,x+15*math.cos(q),y+15*math.sin(q)),fill=(110,60,60),width=9);d.line((x,y,x+15*math.cos(q),y+15*math.sin(q)),fill=col,width=6)
ink(o,m);save(o,m,'dnut')
json.dump(meta,open('art/meta.json','w'),separators=(',',':'))
