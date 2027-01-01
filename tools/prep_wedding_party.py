"""The wedding party, cut from Painter's green sheets, which were in originals/ and not yet in the game: the proposal, the two
witnesses, the parents, Gran on her chair, the four who hold the poles, the five who say the brachot, the walk up the aisle from
behind, the bride from four sides, the hora, and the two chairs held up. The Rabbi in wedding-bracha-guests.png is an old picture
of him and isn't cut. Run from the repository root."""
import sys;sys.path.insert(0,'tools')
import json,numpy as np
from prep23 import key,pieces
import prep23
from PIL import Image
M=json.load(open('art/meta.json'))
def cut(f,names,h,least=4000,rows=None):
    """names in reading order, '' for one that isn't wanted. rows: how many things stand in each row"""
    a=key(f+'.png');P=pieces(a,least)
    P.sort(key=lambda b:b[3]);rows=rows or [len(P)];Q=[]
    for n in rows:Q+=sorted(P[:n],key=lambda b:b[0]);P=P[n:]
    print(f,len(Q),'for',len(names))
    im=Image.fromarray(a)
    for n,b in zip(names,Q):
        if not n:continue
        i=im.crop((b[0]-2,b[1]-2,b[2]+2,b[3]+2));H=h if isinstance(h,int) else h[n]
        if H<i.height:i=i.resize((round(i.width*H/i.height),H),Image.LANCZOS)
        i.save(f'art/{n}.webp',quality=82,method=6);M[n]=list(i.size);print(' ',n,i.size)
cut('wedding-proposal',['kn_m','kn_w'],{'kn_m':400,'kn_w':470})
cut('wedding-witnesses',['wt_e','wt_c'],560)
cut('chuppah-guests',['pa_rm','pa_rf','pa_dm','pa_df','wgran','pl_0','pl_1','pl_2','pl_3'],440,4000,[5,4])
cut('wedding-parents',['']*12+['pc_rm','pc_rf','pc_dm','pc_df'],440,4000,[4,4,4,4])
cut('wedding-bracha-guests',['','sb_1','sb_2','sb_3','sb_4','sb_5'],460)
cut('wedding-aisle-rear',[f'bk_{k}{i}' for i in(0,1) for k in('m','w','rm','rf','dm','df')],420,4000,[6,6])
cut('wedding-bride-turning',['tr_f','tr_b','tr_r','tr_l'],480)
cut('wedding-hora-guests',[f'h{v}{k}{i}' for v in'fb' for k in'mw' for i in range(4)],330,3000,[8,8])
cut('wedding-lifted-chairs',['lf_w','lf_m'],680)
# the flat ketubah, big enough to read, and the burekas for the room afterwards
cut('wedding-ketubah',['ketp'],640,4000)
cut('wedding-food',['','ml_bur'],190,4000,[3,4])
json.dump(M,open('art/meta.json','w'),separators=(',',':'))
