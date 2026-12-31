"""Two more milk spoons from the painted wooden one: k_spoon_m is steel (the grain smoothed away, the band and ink kept),
k_spoon_y is the wooden one with a little yoghurt in it. python3 tools/prep_spoons.py"""
import json,numpy as np
from PIL import Image,ImageDraw,ImageFilter
A='art/';i=Image.open(A+'k_spoon_b.webp').convert('RGBA');W,H=i.size;a=np.asarray(i).astype(float)
wood=(a[...,0]>a[...,2]+8)&(a[...,3]>40)
l=.45*a[...,0]+.4*a[...,1]+.15*a[...,2]
# smooth the light across the wood only, so that the grain goes and the ink outline stays
def blur(x,r):
    k=np.exp(-np.arange(-3*r,3*r+1)**2/(2*r*r));k/=k.sum();f=lambda v:np.convolve(v,k,'same')
    return np.apply_along_axis(f,0,np.apply_along_axis(f,1,x))
m=(wood&(l>50)).astype(float);sm=blur(l*m,7)/np.maximum(blur(m,7),.02)
t=np.clip((sm-95)/110,0,1);s=112+t**1.3*138
o=a.copy();inside=wood&(blur(m,2)>.35)
for k,c in enumerate((.955,.98,1.0)):o[...,k]=np.where(inside,s*c,np.where(wood,l*c*.8,a[...,k]))
im=Image.fromarray(np.clip(o,0,255).astype('uint8'),'RGBA')
g=Image.new('L',(W,H),0);d=ImageDraw.Draw(g);d.line([(W*.70,H*.27),(W*.76,H*.17),(W*.84,H*.12)],fill=235,width=int(W*.022),joint='curve');g=g.filter(ImageFilter.GaussianBlur(3))
im=Image.composite(Image.new('RGBA',(W,H),(255,255,255,255)),im,Image.fromarray((np.asarray(g)*(a[...,3]>200)).astype('uint8')));im.save(A+'k_spoon_m.webp',quality=90)
# yoghurt: an uneven patch in the bowl, with a soft shadow under its edge
y=Image.new('L',(W,H),0);d=ImageDraw.Draw(y)
for cx,cy,rx,ry in((.735,.235,.075,.062),(.79,.185,.06,.055),(.70,.285,.04,.032),(.80,.25,.035,.03)):d.ellipse([W*(cx-rx),H*(cy-ry),W*(cx+rx),H*(cy+ry)],fill=255)
y=y.filter(ImageFilter.GaussianBlur(2)).point(lambda v:0 if v<110 else 255).filter(ImageFilter.GaussianBlur(1.1))
sh=Image.new('L',(W,H),0);sh.paste(y,(3,5));sh=sh.filter(ImageFilter.GaussianBlur(2)).point(lambda v:int(v*.5))
j=i.copy();j=Image.composite(Image.new('RGBA',(W,H),(86,54,26,255)),j,sh);j=Image.composite(Image.new('RGBA',(W,H),(252,249,240,255)),j,y)
h=Image.new('L',(W,H),0);ImageDraw.Draw(h).arc([W*.69,H*.15,W*.84,H*.29],20,120,fill=150,width=4);h=h.filter(ImageFilter.GaussianBlur(2))
j=Image.composite(Image.new('RGBA',(W,H),(214,205,186,255)),j,h);j.putalpha(i.getchannel('A'));j.save(A+'k_spoon_y.webp',quality=90)
raw=open(A+'meta.json').read();M=json.loads(raw)
for n in('m','y'):M['k_spoon_'+n]=M['k_spoon_b']
json.dump(M,open(A+'meta.json','w'),separators=(',',':'))
