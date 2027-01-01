"""Painter's pictures of 1 January 2027, evening: the shul on Simchat Torah, the shul before dawn, and four more fruits for Tu Bishvat.
Run from the project folder."""
import json,sys
sys.path.insert(0,'tools')
import cv2
import numpy as np
from PIL import Image
from prep_meal import parts,at,save,M
P=parts('tu-bishvat-whole.png',1);k=1774/740
for n,x,y in(('peach',100,70),('plum',282,75),('mango',458,65),('melon',642,75)):save('fu_'+n,at(P,x*k,y*k),170)
i=Image.open('originals/simchat-torah-shul.png').convert('RGB');i.save('art/shul_simt.webp',quality=80,method=6);M['shul_simt']=list(i.size)
i=Image.open('originals/shul-before-dawn.png').convert('RGB')
# the tablets over the ark are plain, as in every picture of our shul: the lines come off
c=cv2.cvtColor(np.array(i),cv2.COLOR_RGB2BGR);m=np.zeros(c.shape[:2],np.uint8)
for x0,x1 in((463,505),(519,558)):
    g=cv2.cvtColor(c[704:762,x0:x1],cv2.COLOR_BGR2GRAY).astype(int);m[704:762,x0:x1]=cv2.dilate(((cv2.medianBlur(g.astype(np.uint8),31).astype(int)-g)>12).astype(np.uint8)*255,np.ones((5,5),np.uint8))
i=Image.fromarray(cv2.cvtColor(cv2.inpaint(c,m,4,cv2.INPAINT_TELEA),cv2.COLOR_BGR2RGB))
i.save('art/shul_dawn.webp',quality=80,method=6);M['shul_dawn']=list(i.size)
json.dump(M,open('art/meta.json','w'))
