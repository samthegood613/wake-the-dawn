"""The Three Weeks: the wall of Jerusalem whole and broken through, the plate of guavas and the clothes rail, painted with Gemini.
The wall pictures are whole scenes. The plate and the rail were painted on white, which is cut away from the edges inwards.
Run once from the repository root."""
import sys;sys.path.insert(0,'tools')
import json,numpy as np,cv2
from PIL import Image
import prep23
from prep23 import save
M=json.load(open('art/meta.json'));prep23.M=M
for f,n in (('three-weeks-wall.png','tw_wall'),('three-weeks-wall-breached.png','tw_wall1')):
    save(Image.open('originals/'+f).convert('RGB').resize((600,894),Image.LANCZOS),n,82)
def cut(f):
    a=np.array(Image.open('originals/'+f).convert('RGB'));h,w=a.shape[:2]
    white=(a.min(axis=2)>232).astype(np.uint8);mask=np.zeros((h+2,w+2),np.uint8);seen=white.copy()
    for x,y in ((0,0),(w-1,0),(0,h-1),(w-1,h-1),(w//2,0),(w//2,h-1)):
        if seen[y,x]==1:cv2.floodFill(seen,mask,(x,y),2)
    al=cv2.GaussianBlur(np.where(seen==2,0,255).astype(np.uint8),(0,0),1.2)
    im=Image.fromarray(np.dstack([a,al]));return im.crop(im.getchannel('A').point(lambda v:255*(v>40)).getbbox())
g=cut('three-weeks-guavas.png');save(g.resize((420,round(g.height*420/g.width)),Image.LANCZOS),'tw_guavas')
r=cut('three-weeks-clothes-rail.png');save(r.resize((520,round(r.height*520/r.width)),Image.LANCZOS),'tw_rail')
json.dump(M,open('art/meta.json','w'))
