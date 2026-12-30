"""Noa's teacup: the painted mug with its shop label painted out, from art/k_mug_s.webp. python3 tools/prep34.py"""
import numpy as np, json
from PIL import Image, ImageDraw, ImageFilter
i=Image.open('art/k_mug_s.webp').convert('RGBA');a=np.array(i).astype(float);W,H=i.size
P=[(114,146),(231,127),(236,198),(121,224)]
m=Image.new('L',i.size);ImageDraw.Draw(m).polygon(P,fill=255);hard=np.array(m)>0
for x in range(W):
    y=np.where(hard[:,x])[0]
    if len(y)==0:continue
    t,b=y[0],y[-1];top=a[t-6:t,x,:3].mean(0);bot=a[b+1:b+7,x,:3].mean(0);k=(np.arange(t,b+1)-t)/(b-t+1)
    a[t:b+1,x,:3]=top+(bot-top)*k[:,None]+np.random.default_rng(x).normal(0,1.2,(b-t+1,1))
o=Image.fromarray(a.clip(0,255).astype('uint8'));s=o.filter(ImageFilter.GaussianBlur(2.2));o.paste(s,(0,0),m.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1.5)))
o.putalpha(i.getchannel('A'));o.save('art/k_mug.webp',quality=88,method=6)
j=json.load(open('art/meta.json'));j['k_mug']=[W,H];json.dump(j,open('art/meta.json','w'),separators=(',',':'))
