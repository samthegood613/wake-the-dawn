"""Daniel in his tallit, painted with Gemini and passed by Sam ("Tallit is good"). Only the standing one is in the game so far;
the walking and reading ones wait in originals/. Run once from the repository root."""
import sys;sys.path.insert(0,'tools')
import json
from PIL import Image
import prep23
from prep23 import key,pieces,save
M=json.load(open('art/meta.json'));prep23.M=M
a=key('daniel-tallit-stand.png');b=max(pieces(a,20000),key=lambda b:(b[2]-b[0])*(b[3]-b[1]));im=Image.fromarray(a).crop(b)
save(im.resize((round(im.width*470/im.height),470),Image.LANCZOS),'m_tal')
json.dump(M,open('art/meta.json','w'))
