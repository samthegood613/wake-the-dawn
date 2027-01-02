"""The floors of our rooms, carried on towards me. On a tall phone a room is wide and low, and under it there used to be plain colour, or the last strip of the floor folded over and over.
Here the boards and the tiles run on from the same vanishing point. src/items/wood-grain.js puts art/fl_<room>.webp under the room. Run from the repository root after a room is repainted:
  python3 tools/prep_floors.py"""
import json,numpy as np
from PIL import Image
def floor(n,eye,strip,deep,W=900):
    """eye: the horizon, as a part of the picture's height (RULER in sizes.js). strip: how much of the bottom is floor and nothing else. deep: how far on, in picture heights"""
    i=Image.open(f'art/{n}.webp').convert('RGB');w,h=i.size;a=np.array(i).astype(float);H=round(W*h/w*deep);y=np.arange(H)[:,None];x=np.arange(W)[None,:]
    r=h-1-strip*h*((y+.5)/H)**.8            # the further down, the further back up into the strip: one slow mirror
    f=(r-eye*h)/(h+y*w/W-eye*h);X=np.clip(w/2+(x*w/W-w/2)*f,0,w-1.01);R=np.broadcast_to(np.clip(r,0,h-1.01),X.shape)
    x0=X.astype(int);y0=R.astype(int);dx=(X-x0)[...,None];dy=(R-y0)[...,None]
    o=(a[y0,x0]*(1-dx)+a[y0,x0+1]*dx)*(1-dy)+(a[y0+1,x0]*(1-dx)+a[y0+1,x0+1]*dx)*dy
    return Image.fromarray(o.astype('uint8'))
M=json.load(open('art/meta.json'))
for n,e,s,d in(('living',.484,.045,.9),('living_n',.484,.045,.9),('kit',.484,.03,.9),('kit_n',.484,.03,.9),('home2',.49,.03,.9),('bed',.444,.03,.6),('bed_n',.444,.03,.6),('bed_m1',.45,.03,.6),('bed_m2',.45,.03,.6),('bath',.46,.03,.45),('bath_n',.46,.03,.45)):
    f=floor(n,e,s,d);f.save(f'art/fl_{n}.webp',quality=55,method=6);M['fl_'+n]=list(f.size)
json.dump(M,open('art/meta.json','w'))
