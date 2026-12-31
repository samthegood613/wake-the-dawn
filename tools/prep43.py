"""Two banks of pews on each side, with a corridor between them, and the inner bank right up against the mechitza: art/shul3.webp from art/shul2.webp.
Sam, 31 December: "Should be two pews on each side with a corridor between and they go up right close to the mechitza."
The new pews are made of the painting's own nearest pew back, one behind another.   python3 tools/prep43.py [out]"""
import sys,numpy as np,cv2
from PIL import Image,ImageDraw,ImageFilter
OUT=sys.argv[1] if len(sys.argv)>1 else 'art/shul3.webp'
src=Image.open('art/shul2.webp').convert('RGB');K=2;im=src.resize((2048,3072),Image.LANCZOS);A=np.asarray(im)
# top of the back rail, and where the pew stands, for each row, near to far
ROWS=[(1268,1488),(1225,1392),(1187,1322),(1151,1272),(1120,1229),(1097,1193),(1079,1162),(1067,1137),(1055,1112),(1043,1093),(1033,1076),(1024,1062)]
VX,VY=512,842
def bank(x0,x1,top,bot):
    """a pew back from x0 to x1"""
    p=im.crop((900*K,1266*K,1022*K,1488*K));p2=Image.new('RGB',(p.width*2,p.height));p2.paste(p,(0,0));p2.paste(p.transpose(0),(p.width,0));w,h=int((x1-x0)*K),int((bot-top)*K)
    s=h/p.height;n=max(1,round(w/(p2.width*s)*2)/2);q=Image.new('RGB',(int(p2.width*np.ceil(n)),p2.height))
    for i in range(int(np.ceil(n))):q.paste(p2,(i*p2.width,0))
    return q.crop((0,0,int(p2.width*n),p2.height)).resize((max(w,2),max(h,2)),Image.LANCZOS)
def side(mirror):
    global im
    for top,bot in ROWS[::-1]:
        z=bot-VY
        if mirror:x1=436;x0=VX-.345*z-14
        else:x0=470+(1500-bot)*.078;x1=VX+.335*z
        if x1-x0<8:continue
        # the floor in shadow just in front of the pew
        sh=Image.new('L',im.size,0);d=ImageDraw.Draw(sh);d.polygon([(x0*K,(bot-4)*K),(x1*K,(bot-4)*K),((x1+z*.02)*K,(bot+z*.03)*K),(x0*K,(bot+z*.03)*K)],fill=105);sh=sh.filter(ImageFilter.GaussianBlur(z*.012*K))
        im.paste(Image.new('RGB',im.size,(70,34,12)),(0,0),sh)
        im.paste(bank(x0,x1,top,bot),(int(x0*K),int(top*K)))
        d=ImageDraw.Draw(im);t=max(2,int(z*.0045*K));ink=(66,32,12)
        d.line([(x0*K,top*K),(x1*K,top*K)],fill=ink,width=t);d.line([(x0*K,bot*K),(x1*K,bot*K)],fill=ink,width=t)
        # the end of the pew, on the corridor: a post with a rounded head
        pw=z*.05;px=(x0-pw*.25 if mirror else x1-pw*.75);hd=z*.035;W,H=max(3,int(pw*K)),max(3,int((bot-top+hd+2)*K))
        post=np.asarray(Image.fromarray(A[1300*K:1480*K,436*K:452*K]).resize((W,H),Image.LANCZOS)).astype(float)
        lit=1.32-.34*np.linspace(0,1,W)[None,:,None]+.22*np.clip(1-np.arange(H)[:,None,None]/(pw*K*.6),0,1);post=Image.fromarray(np.clip(post*lit,0,255).astype('uint8'))
        m=Image.new('L',post.size,0);ImageDraw.Draw(m).rounded_rectangle((0,0,W-1,H+90),radius=int(W*.42),fill=255)
        X,Y=int(px*K),int((top-hd)*K);im.paste(post,(X,Y),m);d.rounded_rectangle((X,Y,X+W,Y+H),radius=int(W*.42),outline=ink,width=t,corners=(True,True,False,False))
        f=int(z*.035*K);d.line([(X,Y+H-f),(X+W,Y+H-f)],fill=ink,width=max(1,t-1));d.line([(X+t,Y+int(z*.04*K)),(X+W-t,Y+int(z*.04*K))],fill=ink,width=max(1,t-1))
base=im.copy();side(False);side(True)
# the mechitza stands in front of both banks
m=Image.new('L',im.size,0);ImageDraw.Draw(m).polygon([(x*K,y*K) for x,y in((432,890),(462,890),(464,934),(512,958),(513,1012),(506,1060),(498,1160),(488,1290),(474,1420),(470,1486),(470,1532),(414,1532),(418,1486),(420,1250),(430,1238),(432,930))],fill=255)
im.paste(base,(0,0),m.filter(ImageFilter.GaussianBlur(1)))
im.resize((1024,1536),Image.LANCZOS).save(OUT,quality=88,method=6)
import json;m=json.load(open('art/meta.json'));m['shul3']=[1024,1536];json.dump(m,open('art/meta.json','w'),separators=(',',':'))
