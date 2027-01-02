"""The floors of our rooms, carried on towards me. On a tall phone a room is wide and low, and under it there used to be plain colour, or the last strip of the floor folded over and over.
Here the boards and the tiles run on from the same vanishing point. src/items/wood-grain.js puts art/fl_<room>.webp under the room. Run from the repository root after a room is repainted:
  python3 tools/prep_floors.py"""
import json,numpy as np
from PIL import Image
def floor(n,eye,strip,deep,W=900,mid=None):
    """eye: the horizon, as a part of the picture's height (RULER in sizes.js). strip: how much of the bottom is floor and nothing else. deep: how far on, in picture heights"""
    i=Image.open(f'art/{n}.webp').convert('RGB');w,h=i.size;a=np.array(i).astype(float);H=round(W*h/w*deep);y=np.arange(H)[:,None];x=np.arange(W)[None,:]
    r=h-1-strip*h*((y+.5)/H)**.8            # the further down, the further back up into the strip: one slow mirror
    f=(r-eye*h)/(h+y*w/W-eye*h);X=np.clip(w/2+(x*w/W-w/2)*f,0,w-1.01);
    if mid:                                   # only the middle of it, folded: what stands at the sides isn't ground
        l,m=mid[0]*w,(mid[1]-mid[0])*w;X=l+np.abs((X-l+m)%(2*m)-m)
    R=np.broadcast_to(np.clip(r,0,h-1.01),X.shape)
    x0=X.astype(int);y0=R.astype(int);dx=(X-x0)[...,None];dy=(R-y0)[...,None]
    o=(a[y0,x0]*(1-dx)+a[y0,x0+1]*dx)*(1-dy)+(a[y0+1,x0]*(1-dx)+a[y0+1,x0+1]*dx)*dy
    return Image.fromarray(o.astype('uint8'))
def patch(n,of,box,deep,mid=(.3,.7),W=900,sc=1.0,bl=60):
    """a patch of another painting, in the colour of this one's bottom edge: grass under a garden, paving before a gate"""
    i=Image.open(f'art/{n}.webp').convert('RGB');w,h=i.size;H=round(W*h/w*deep)
    p=Image.open(f'art/{of}.webp').convert('RGB');a,b,c,d=box;p=p.crop((int(a*p.width),int(b*p.height),int(c*p.width),int(d*p.height)));p=p.resize((int(W*sc),int(p.height*W*sc/p.width)))
    q=np.array(p).astype(float);ph,pw=q.shape[:2];fold=lambda v,m:np.where((v//m)%2,m-1-v%m,v%m)
    o=q[fold(np.arange(H),ph)[:,None],fold(np.arange(W)+(pw-W)//2+pw*2,pw)[None,:]]
    e=np.array(i.crop((int(mid[0]*w),int(h*.95),int(mid[1]*w),h))).astype(float).reshape(-1,3)
    o=(o-o.mean((0,1)))*min(1,e.std(0).mean()/o.std((0,1)).mean()*1.1)+e.mean(0)
    edge=np.array(i.crop((0,h-bl,w,h)).resize((W,bl)).transpose(1)).astype(float);t=np.linspace(0,1,bl)[:,None,None]**.7
    g=np.clip((edge-e.mean(0)),-60,60);o[:bl]=edge*(1-t)+o[:bl]*t
    return Image.fromarray(np.clip(o,0,255).astype('uint8'))
M=json.load(open('art/meta.json'))
for n,e,s,d in(('living',.484,.045,.9),('living_n',.484,.045,.9),('kit',.484,.03,.9),('kit_n',.484,.03,.9),('home2',.49,.03,.9),('bed',.444,.03,.6),('bed_n',.444,.03,.6),('bed_m1',.45,.03,.6),('bed_m2',.45,.03,.6),('bath',.46,.03,.45),('bath_n',.46,.03,.45)):
    f=floor(n,e,s,d);f.save(f'art/fl_{n}.webp',quality=55,method=6);M['fl_'+n]=list(f.size)
# my street, by day and at dusk, the road to the sea, and the way out of shul
for n,e,s,d in(('street',.5,.05,.7),('street_dusk',.5,.05,.7),('cst_road',.5,.05,.5),('yz_side',.35,.05,.4)):
    f=floor(n,e,s,d);f.save(f'art/fl_{n}.webp',quality=50,method=6);M['fl_'+n]=list(f.size)
for n in('pond','park'):
    f=floor(n,.5,.06,.8,mid=(.36,.72));f.save(f'art/fl_{n}.webp',quality=50,method=6);M['fl_'+n]=list(f.size)
for n,e in(('hs_wait',.29),('hs_nurs',.366),('sv_side',.6),('stp_n',.265),('stp_d',.265),('ruth',.3),('yich',.46),('shul_ds',.52)):
    f=floor(n,e,.04,.5 if n[:3]=='hs_' else .3);f.save(f'art/fl_{n}.webp',quality=50,method=6);M['fl_'+n]=list(f.size)
# grass, paving and boards from Painter's other pictures
LAWN=(.2,.74,.85,.97);PAVE=(.25,.68,.8,.92)
for n,f in(('sukday',patch('sukday','yd',LAWN,.4)),('chup',patch('chup','yd',LAWN,.4)),('out',patch('out','rc_porch',PAVE,.7,(.42,.58),bl=14)),('ezdoor',patch('ezdoor','rc_porch',PAVE,.4,(.1,.9),bl=20)),('noadoor',patch('noadoor','rc_porch',PAVE,.3,(.2,.8),bl=30)),('ez_lunch',patch('ez_lunch','fl_living',(0,.05,1,1),.6,(0,.14),bl=12)),('ml_many',patch('ml_many','fl_living',(0,.05,1,1),.35,(0,.14),bl=12)),('hall',patch('hall','cs_shop',(0,.75,.7,1),.4,(.35,.65),bl=30))):
    f.save(f'art/fl_{n}.webp',quality=50,method=6);M['fl_'+n]=list(f.size)
# the paving where the chametz burns
f=patch('bp_fire','bp_fire',(0,.56,.27,.995),.75,(0,1),sc=.34,bl=24);f.save('art/fl_bp_fire.webp',quality=50,method=6);M['fl_bp_fire']=list(f.size)
json.dump(M,open('art/meta.json','w'))
