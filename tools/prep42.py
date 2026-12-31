"""The men standing in shul without tefillin: art/km?l_x.webp and Daniel's three shirts. prep33.py did the same for the seated pictures.
Lines are placed by hand on a square crop of the head and shoulders, 790 wide.   python3 tools/prep42.py [out folder]"""
import sys,numpy as np,cv2
from PIL import Image,ImageDraw
OUT=sys.argv[1] if len(sys.argv)>1 else 'art'
F={0:dict(band=[(264,196),(300,228),(345,248),(385,252),(430,245),(470,225),(516,180)],knot=(385,252),
  st=[[(365,262),(330,310),(285,365),(256,418)],[(410,262),(440,310),(480,360),(520,418)]],pads=[[(215,434),(290,440)],[(500,434),(562,434)]],
  cut=[[(190,300),(290,300),(302,346),(280,405),(262,418),(214,436),(190,440)],[(499,300),(590,300),(590,440),(560,434),(508,408),(484,356),(496,340)]],
  ink=[[(303,350),(280,408),(262,420),(212,440)],[(483,354),(508,410),(562,436)]]),
 1:dict(band=[(280,152),(310,192),(355,210),(398,212),(440,208),(485,188),(516,150)],knot=(398,212),
  st=[[(385,222),(350,265),(310,305),(270,346)],[(415,222),(445,262),(480,300),(530,346)]],pads=[[(232,362),(275,355),(318,370)],[(475,368),(530,352),(562,362)]],
  cut=[[(190,250),(303,250),(312,284),(338,290),(300,322),(272,350),(228,362),(190,370)],[(488,250),(600,250),(600,368),(562,360),(528,348),(497,318),(458,290),(484,284)]],
  ink=[[(340,290),(300,324),(272,352),(228,366)],[(456,290),(497,320),(528,350),(566,365)]]),
 2:dict(band=[(248,216),(295,262),(340,282),(390,292),(440,285),(490,260),(542,196)],knot=(390,295),
  st=[[(370,305),(335,350),(290,405),(258,468)],[(412,305),(445,350),(490,405),(545,472)]],pads=[[(205,490),(288,500)],[(522,496),(586,490)]],
  cut=[[(180,320),(296,320),(308,396),(284,458),(262,472),(206,488),(180,492)],[(494,326),(620,326),(620,492),(584,486),(520,460),(487,396),(492,376)]],
  ink=[[(309,398),(284,462),(262,474),(202,494)],[(486,396),(520,463),(588,492)]]),
 3:dict(band=[(278,140),(310,185),(355,207),(398,212),(440,205),(485,182),(522,140)],knot=(400,212),
  st=[[(385,222),(350,262),(310,305),(262,348)],[(418,222),(450,262),(490,305),(540,348)]],pads=[[(258,353),(310,368),(368,382)],[(444,382),(500,362),(562,356)]],
  cut=[[(190,250),(303,250),(312,282),(336,290),(292,320),(262,350),(224,362),(190,368)],[(488,250),(610,250),(610,366),(564,358),(535,346),(500,318),(462,290),(484,282)]],
  ink=[[(338,290),(292,322),(262,352),(222,366)],[(460,290),(500,320),(535,348),(568,363)]])}
for i,o in F.items():
    for suf in(['','_g','_p'] if i==0 else['']):
        src0=Image.open(f'art/km{i}l{suf}.webp').convert('RGBA');W0,H0=src0.size;K=4
        big=src0.resize((W0*K,H0*K),Image.LANCZOS);im=np.asarray(big).copy();H,W=im.shape[:2];q=W/790
        def draw(fn):
            m=Image.new('L',(W,H));fn(ImageDraw.Draw(m));return np.asarray(m)>0
        def stroke(L,w):
            def f(d):
                for l in L:
                    l=[(x*q,y*q) for x,y in l];d.line(l,fill=255,width=int(w*q),joint='curve')
                    for x,y in l:d.ellipse([x-w*q/2,y-w*q/2,x+w*q/2,y+w*q/2],fill=255)
            return draw(f)
        m=stroke([o['band']],34)|stroke(o['st'],36)|stroke(o['pads'],40)|stroke([[o['knot']]],58)
        out=draw(lambda d:[d.polygon([(x*q,y*q) for x,y in p],fill=255) for p in o['cut']])
        a=im[...,3].copy();a[out]=0;solid=im[...,3]>200;fill=m&~out&solid;bad=(~solid)|m|out
        small=cv2.resize(im[...,:3],(W//2,H//2),interpolation=cv2.INTER_AREA);bm=cv2.resize(bad.astype(np.uint8)*255,(W//2,H//2),interpolation=cv2.INTER_NEAREST)
        rgb=cv2.resize(cv2.inpaint(small,cv2.dilate(bm,np.ones((5,5))),7,cv2.INPAINT_TELEA),(W,H),interpolation=cv2.INTER_CUBIC).astype(np.float32)
        g=im[...,:3].astype(np.float32);grain=g-cv2.GaussianBlur(g,(0,0),14);dy=int(44*q);up=np.roll(grain,dy,0);ok=~np.roll(bad,dy,0)
        rgb+=np.where((fill&ok)[...,None],np.clip(up,-34,34)*.8,0)
        w=np.maximum(cv2.GaussianBlur(fill.astype(np.float32),(0,0),3),fill)[...,None]
        im[...,:3]=np.clip(g*(1-w)+rgb*w,0,255);im[...,3]=a
        # any green left at the edges from the painting's background
        c=im[...,:3].astype(int);gr=(c[...,1]>c[...,0]+14)&(c[...,1]>c[...,2]+14)&(suf!='_p' and suf!='_g');im[...,1][gr]=np.maximum(c[...,0],c[...,2])[gr]
        b=Image.fromarray(im);d=ImageDraw.Draw(b)
        for l in o['ink']:d.line([(x*q,y*q) for x,y in l],fill=(62,56,54,255),width=int(5*q),joint='curve')
        b.resize((W0,H0),Image.LANCZOS).save(f'{OUT}/km{i}l{suf}x.webp' if suf else f'{OUT}/km{i}l_x.webp',quality=88,method=6)
# where his shirt is, now that no strap crosses it, so the game can colour it (as in prep36.py)
if OUT=='art':
    import json,tempfile,os
    m=json.load(open('art/meta.json'))
    for p,g in(('km0l',OUT),('km0s','art')):
        b=np.array(Image.open(f'art/{p}_x.webp').convert('RGBA')).astype(int);d=0
        for o in 'gp':d=np.maximum(d,abs(np.array(Image.open(f'{g}/{p}_{o}x.webp').convert('RGBA')).astype(int)-b)[...,:3].max(-1))
        k=((d>16)&(b[...,3]>90)).astype('uint8');k=cv2.morphologyEx(k,cv2.MORPH_CLOSE,np.ones((9,9),'uint8'))&(b[...,3]>90);k=cv2.morphologyEx(k,cv2.MORPH_OPEN,np.ones((3,3),'uint8'))
        c,l,s,_=cv2.connectedComponentsWithStats(k);big=s[1:,4].max();k=np.isin(l,[i for i in range(1,c) if s[i,4]>big*.03]).astype('uint8')
        a=cv2.GaussianBlur(k*255,(0,0),.8);o=np.zeros(a.shape+(4,),'uint8');o[...,3]=a
        Image.fromarray(o).save(f'art/mk_{p}_x.webp',quality=1,alpha_quality=60,method=6);m[f'mk_{p}_x']=[a.shape[1],a.shape[0]]
    json.dump(m,open('art/meta.json','w'),separators=(',',':'))
    for o in 'gp':os.replace(f'art/km0l_{o}x.webp',os.path.join(tempfile.gettempdir(),f'km0l_{o}x.webp'))
