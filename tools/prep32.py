"""The mechitza meets the ark in the middle. In the painting it ran past it, so the whole ark was on the women's side.
The post stays where it is. The rest of the mechitza is drawn closer to edge-on, so that its far end comes to the centre
of the curtain, and what was hidden behind it (curtain, steps, floor) is filled in from beside it.
Reads art/shul2.webp as prep25.py makes it. Run once, after prep25.py."""
import sys,numpy as np,cv2
from PIL import Image
src=sys.argv[1] if len(sys.argv)>1 else 'art/shul2.webp';out=sys.argv[2] if len(sys.argv)>2 else 'art/shul2.webp'
I=np.asarray(Image.open(src).convert('RGB')).astype(np.float32);H,W=I.shape[:2];X0,X1,C=463.,561.,513.;r=(C-X0)/(X1-X0)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
# the right-hand edge of the mechitza at floor level, row by row
xr=np.interp(np.arange(H),[1034,1040,1158,1258,1358,1462,1492],[561,560,538,518,499,479,475]).astype(np.float32)
# what the mechitza is, between the post and its far end: everything there that isn't the blue curtain
m=np.zeros((H,W),np.float32);a=I[925:1036,463:562];blue=(a[...,2]>a[...,0]*1.12);m[925:1036,463:562]=~blue
k=m[925:966].astype(np.uint8);n,lab,st,_=cv2.connectedComponentsWithStats(k);m[925:966]=np.where(st[lab,4]>60,k,0)
m[966:1036,463:561]=1
for y in range(1036,1500):m[y,463:int(round(xr[y]))+1]=1
# behind it
B=I.copy()
for y in range(926,1004):  # the folds of the curtain carry on down
    B[y,463:566]=I[924-((y-926)%44 if ((y-926)//44)%2==0 else 43-(y-926)%44),463:566]*(1-.12*(y-926)/78)
B[1003:1036,500:563]=I[1003:1036,563:626][:,::-1]  # the steps are level, so they carry on to the left
sx=xx.copy();e=X0+(xr-X0)*r
for y in range(1036,1500):
    s,t=e[y],xr[y]+np.interp(y,[1036,1080,1158],[56,74,130]);q=(xx[y]>=s)&(xx[y]<=t);sx[y,q]=xr[y]+1+(xx[y,q]-s)*(t-xr[y]-1)/(t-s)
F=cv2.remap(I,sx,yy,cv2.INTER_CUBIC);B[1036:1500]=F[1036:1500]
# the mechitza, closer to edge-on
mx=np.where(xx>X0,X0+(xx-X0)/r,xx);M=cv2.remap(I,mx,yy,cv2.INTER_AREA if 0 else cv2.INTER_LINEAR);A=cv2.remap(m,mx,yy,cv2.INTER_LINEAR);A[(xx<X0)|(xx>C+1)]=0
# above the far end nothing changes, and left of the post nothing changes
z=(xx>=X0)&(yy>=926)&(yy<1500);o=np.where(z[...,None],B*(1-A[...,None])+M*A[...,None],I)
Image.fromarray(np.clip(o,0,255).astype(np.uint8)).save(out,quality=86,method=6)
