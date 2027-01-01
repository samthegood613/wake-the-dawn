"""The fruit of Tu Bishvat, cut from originals/tu-bishvat-fruit.png: dates, grapes, apples, a banana, olives and pomegranates, one whole fig, and a fig cut open.
Run from the project folder."""
import json,sys
sys.path.insert(0,'tools')
from PIL import Image,ImageDraw,ImageOps
from prep_meal import parts,at,save,M
P=parts('tu-bishvat-fruit.png',1)
for n,x,y in(('dates',220,250),('grapes',640,250),('apple',1540,260),('banana',300,660),('olives',840,680),('pom',1450,680)):save('fu_'+n,at(P,x,y),170)
full=Image.new('RGBA',(1774,887))
for p,i in P:full.alpha_composite(i,p)
k=443.5/900
def cut(poly):
    m=Image.new('L',(443*4,443*4));ImageDraw.Draw(m).polygon([(x*k*4,y*k*4) for x,y in poly],fill=255);m=m.resize((443,443),Image.LANCZOS)
    c=full.crop((851,0,851+443,443));a=Image.composite(c.getchannel('A'),Image.new('L',c.size),m);c.putalpha(a);return c.crop(c.getbbox())
save('fu_half',cut([(430,337),(462,327),(492,343),(488,405),(522,470),(562,530),(592,590),(608,650),(598,712),(562,767),(500,807),(430,820),(350,810),(280,782),(213,725),(183,660),(180,610),(198,553),(248,508),(308,468),(368,438),(413,408),(430,375)]),230)
# the fig on the right has its left side behind the open one, so its right side is used twice
r=cut([(683,200),(900,200),(900,760),(683,760)]);r=r.crop((3,0,r.width,r.height));w=Image.new('RGBA',(r.width*2-1,r.height));w.alpha_composite(ImageOps.mirror(r),(0,0));w.alpha_composite(r,(r.width-1,0));save('fu_fig',w,200)
json.dump(M,open('art/meta.json','w'))
