"""The Rabbi redone, drawn like everyone else: Sam approved the new sheet ("Proportions and style are right"). Five poses on green:
standing, explaining, walking, from behind and sitting. Each cut-out keeps its old name, its height of 700 and its feet at 697, so
the scenes need no change for it. The walking and back views aren't used by any scene yet. The cup, the ketubah, the paper and the
clapping were painted afterwards from the same sheet (rabbi-new-poses.png). Run once, from the repository root, after prep50, 53 and 57."""
import sys;sys.path.insert(0,'tools')
import json,numpy as np
from scipy import ndimage as nd
from PIL import Image
import prep23
from prep23 import key,pieces,save
M=json.load(open('art/meta.json'));prep23.M=M
def figures(src,n,fix=None):
    a=key(src)
    if fix:fix(a)
    lab,_=nd.label(a[...,3]>40);size=np.bincount(lab.ravel());size[0]=0
    ids=np.argsort(size)[::-1][:n];box=nd.find_objects(lab)
    ids=sorted(ids,key=lambda i:box[i-1][1].start)   # left to right: the figures, and nothing else
    def figure(i):
        c=a.copy();c[...,3][~nd.binary_dilation(lab==ids[i],iterations=2)|((lab>0)&(lab!=ids[i]))]=0   # keep only this one, with its soft edge
        part=c[...,3]<250;c[...,1][part]=np.minimum(c[...,1],np.maximum(c[...,0],c[...,2]))[part]   # no green left in the edge
        im=Image.fromarray(c);return im.crop(im.getchannel('A').point(lambda v:255 if v>40 else 0).getbbox())
    return [figure(i) for i in range(n)]
def apart(a):a[755:800,861:863,3]=0   # the back view's shoe touches the sitting man's trouser leg: cut them apart
F=figures('rabbi-new-sheet.png',5,apart)
k=694/F[0].height   # one scale for every pose, so he is one man, sitting or standing
def put(n,i):
    im=F[i].resize((round(F[i].width*k),min(697,round(F[i].height*k))),Image.LANCZOS)
    c=Image.new('RGBA',(im.width+8,700),(0,0,0,0));c.paste(im,(4,697-im.height));save(c,n)
for n,i in (('rb_show',1),('rb_sit',4)):put(n,i)
F1=F;F=figures('rabbi-new-poses.png',4);k=694/F[0].height   # cup, paper, ketubah, clapping
for n,i in (('rb_cup',0),('rb_read',1),('rb_ket',2),('rb_laugh',3)):put(n,i)
F=F1
# his face on the phone, on a clear ground like Noa's and Ezra's
f=F[0];s=f.width;al=np.asarray(f)[...,3];side=round(f.height*.23)
cx=int(np.median(np.where(al[:side//2]>128)[1]))
av=f.crop((cx-side//2,-round(side*.05),cx-side//2+side,side-round(side*.05))).resize((96,96),Image.LANCZOS)
av.save('art/av_rabbi.webp',quality=90,method=6);M['av_rabbi']=[96,96]
json.dump(M,open('art/meta.json','w'))
