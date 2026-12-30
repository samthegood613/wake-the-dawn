"""Washing: the resting picture keeps the grip of the pouring ones. The cup and the hand on its handle come from po1,
the dry hand below comes from the first painting. python3 tools/prep37.py"""
import subprocess,io,numpy as np,cv2
from PIL import Image,ImageDraw
rd=lambda n:np.array(Image.open(f'art/{n}.webp').convert('RGB')).astype('float32')
old=np.array(Image.open(io.BytesIO(subprocess.check_output(['git','show','origin/main:art/po0.webp']))).convert('RGB')).astype('float32')
P1=rd('po1');k=640/419
poly=[(214,262),(236,250),(256,242),(272,226),(286,206),(296,186),(419,186),(419,520),(196,520),(196,330)]
m=Image.new('L',(640,794));ImageDraw.Draw(m).polygon([(x*k,y*k) for x,y in poly],fill=255)
m=cv2.GaussianBlur(np.array(m).astype('float32')/255,(0,0),2.2)[...,None]
Image.fromarray((P1*(1-m)+old*m).clip(0,255).astype('uint8')).save('art/po0.webp',quality=84,method=6)
